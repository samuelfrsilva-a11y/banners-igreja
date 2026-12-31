/* Motor de renderização: cada banner é desenhado em camadas, na ordem em que o modelo pede.
   Tudo é feito em coordenadas de projeto 1080 x 1920 e escalado na hora de desenhar/exportar. */
(function () {
  const BW = 1080, BH = 1920;

  const prazo = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
  /* as letras ficam em assets/fontes e são ligadas pela própria página (assets/fontes/fontes.css) */
  const loadSheet = () => Promise.resolve();

  /* descobre que letras e campos um modelo usa, desenhando uma vez em tamanho mínimo */
  const sondas = new Map();
  function sondar(tpl) {
    if (!sondas.has(tpl.id)) {
      const r = renderTemplate(mk(1, 1), tpl, makeState(tpl), 0.03);
      sondas.set(tpl.id, { usados: r.used, fontes: Array.from(r.fontes) });
    }
    return sondas.get(tpl.id);
  }
  /* carrega só as letras daquele modelo: os primeiros banners aparecem sem esperar todas as famílias */
  async function fontesProntas(tpl) {
    const cena = Engine.cenaPequena(tpl);
    await loadSheet();
    const fs = sondar(tpl).fontes;
    await prazo(Promise.all(fs.map((f) => document.fonts.load(f, 'AaÁÇÃõ1').catch(() => null)).concat(cena)), 8000);
  }
  function mk(w, h) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.ceil(w));
    c.height = Math.max(1, Math.ceil(h));
    return c;
  }

  function blurCanvas(src, k) {
    if (k < 1.5) return src;
    const f = Math.max(2, Math.round(k / 1.1));
    let cur = src;
    let div = 1;
    while (div < f) {
      div *= 2;
      const n = mk(Math.max(1, src.width / div), Math.max(1, src.height / div));
      const g = n.getContext('2d');
      g.imageSmoothingQuality = 'high';
      g.drawImage(cur, 0, 0, n.width, n.height);
      cur = n;
    }
    while (div > 1) {
      div /= 2;
      const n = mk(src.width / div, src.height / div);
      const g = n.getContext('2d');
      g.imageSmoothingQuality = 'high';
      g.drawImage(cur, 0, 0, n.width, n.height);
      cur = n;
    }
    return cur;
  }

  function trimCanvas(c, thr) {
    thr = thr == null ? 20 : thr;
    const g = c.getContext('2d');
    const w = c.width, h = c.height;
    const d = g.getImageData(0, 0, w, h).data;
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (d[(y * w + x) * 4 + 3] > thr) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
      }
    }
    if (x1 < 0) return c;
    const out = mk(x1 - x0 + 1, y1 - y0 + 1);
    out.getContext('2d').drawImage(c, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
    return out;
  }

  /* estima onde fica a cabeça no recorte (largura e centro), para nunca cortar ou esconder o rosto */
  function headMetrics(c) {
    if (c._hm) return c._hm;
    const k = Math.min(1, 160 / c.width), w = Math.max(8, Math.round(c.width * k)), h = Math.max(8, Math.round(c.height * k));
    const t = mk(w, h), g = t.getContext('2d');
    g.drawImage(c, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data;
    let best = 0, bcx = 0.5;
    for (let y = Math.floor(h * 0.1); y < Math.floor(h * 0.38); y++) {
      let a = -1, b = -1;
      for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 100) { if (a < 0) a = x; b = x; }
      if (a >= 0 && b - a > best) { best = b - a; bcx = (a + b) / 2 / w; }
    }
    const reto = (x) => { let n = 0; for (let y = 0; y < h; y++) if (d[(y * w + x) * 4 + 3] > 100) n++; return n / h; };
    c._hm = { w: Math.max(0.2, best / w), cx: bcx, e: Math.min(reto(0), reto(1)) > 0.1, d: Math.min(reto(w - 1), reto(w - 2)) > 0.1 };
    return c._hm;
  }

  /* ---------- renderizador ---------- */
  let NOISE = null;
  function noisePattern(g) {
    if (!NOISE) {
      const n = mk(256, 256);
      const ng = n.getContext('2d');
      const id = ng.createImageData(256, 256);
      const rnd = U.rng(7);
      for (let i = 0; i < id.data.length; i += 4) {
        const v = rnd() * 255;
        id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
        id.data[i + 3] = 255;
      }
      ng.putImageData(id, 0, 0);
      NOISE = n;
    }
    return g.createPattern(NOISE, 'repeat');
  }

  function rrPath(g, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function grayscale(c, contrast, bright) {
    const g = c.getContext('2d');
    const id = g.getImageData(0, 0, c.width, c.height);
    const d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      let v = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
      v = ((v - 128) * contrast + 128) * bright;
      d[i] = d[i + 1] = d[i + 2] = v < 0 ? 0 : v > 255 ? 255 : v;
    }
    g.putImageData(id, 0, 0);
  }

  function duotone(c, c1, c2, contrast) {
    const A = U.hex2rgb(c1), B = U.hex2rgb(c2);
    const g = c.getContext('2d');
    const id = g.getImageData(0, 0, c.width, c.height);
    const d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      let v = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255;
      v = Math.max(0, Math.min(1, (v - 0.5) * (contrast || 1.1) + 0.5));
      d[i] = A[0] + (B[0] - A[0]) * v;
      d[i + 1] = A[1] + (B[1] - A[1]) * v;
      d[i + 2] = A[2] + (B[2] - A[2]) * v;
    }
    g.putImageData(id, 0, 0);
  }

  /* curva de esmaecimento sem borda visível */
  function suave(gr) {
    for (let i = 0; i <= 8; i++) { const t = i / 8; gr.addColorStop(t, `rgba(0,0,0,${(t * t * (3 - 2 * t)).toFixed(3)})`); }
  }

  /* ---------- letras lisas em qualquer computador ----------
     Em alguns computadores a suavização de letras do Windows está desligada, e o navegador desenha o texto com degraus,
     tanto na tela quanto no arquivo baixado. Nesse caso o texto é desenhado maior e reduzido, o que devolve a borda lisa. */
  let LISA = null;
  function letraLisa() {
    if (LISA != null) return LISA;
    try {
      const c = mk(64, 48), g = c.getContext('2d', { willReadFrequently: true }); g.font = '700 36px sans-serif'; g.fillText('SOe', 2, 38);
      const d = g.getImageData(0, 0, 64, 48).data; let meio = 0, tinta = 0;
      for (let i = 3; i < d.length; i += 4) if (d[i]) { tinta++; if (d[i] > 12 && d[i] < 243) meio++; }
      LISA = !tinta || meio / tinta > 0.04;
    } catch (e) { LISA = true; }
    return LISA;
  }
  function escreve(g, modo, txt, x, y) {
    const M = g.getTransform(), e = Math.max(Math.hypot(M.a, M.b), Math.hypot(M.c, M.d)), tam = parseFloat((/([\d.]+)px/.exec(g.font) || [0, 40])[1]), z = letraLisa() ? 1 : tam * e > 160 ? 3 : 4;
    if (z <= 1 || !txt) { g[modo + 'Text'](txt, x, y); return; }
    const m = g.measureText(txt), f = (modo === 'stroke' ? g.lineWidth : 0) + tam * 0.12, a = m.actualBoundingBoxLeft + f, b = m.actualBoundingBoxRight + f, c = m.actualBoundingBoxAscent + f, d = m.actualBoundingBoxDescent + f;
    const k = Math.min(e * z, 12000 / (a + b), Math.sqrt(24e6 / ((a + b) * (c + d)))), T = mk((a + b) * k, (c + d) * k), q = T.getContext('2d');
    q.setTransform(T.width / (a + b), 0, 0, T.height / (c + d), 0, 0); q.translate(a - x, c - y);
    q.font = g.font; q.textAlign = g.textAlign; q.textBaseline = g.textBaseline; q.lineJoin = g.lineJoin; q.miterLimit = g.miterLimit; q.lineWidth = g.lineWidth; q.fillStyle = g.fillStyle; q.strokeStyle = g.strokeStyle;
    try { q.letterSpacing = g.letterSpacing; q.fontKerning = g.fontKerning; q.textRendering = g.textRendering; } catch (er) { /* sem suporte */ }
    q[modo + 'Text'](txt, x, y);
    g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(T, x - a, y - c, a + b, c + d); g.restore();
  }

  class R {
    constructor(ctx, tpl, st, s, alt) {
      this.ctx = ctx; this.tpl = tpl; this.st = st; this.s = s;
      this.W = BW; this.H = alt || BH;
      this.off = new Set(st.oculto || []); // campos que a pessoa escondeu
      this.itens = [];
      this.c = U.pal(st.color || tpl.color);
      this._d = U.dateInfo(st.vals.data);
      this.used = new Set();
      this.fontes = new Set();
      this.oob = [];
      this.warn = new Set();
      this.hits = [];
      this.trects = [];
      this.faces = [];
      this.seq = 0;
      this.zt = null; // ajuste da parte do banner que está sendo desenhada (feed e quadrado)
      this.base = ctx;
      this.U = U;
    }

    get d() { this.used.add('data'); return this._d; }
    v(id) {
      this.used.add(id);
      if (this.off.has(id)) return '';
      const x = this.st.vals[id];
      return x == null ? '' : String(x).trim();
    }
    time(i) { const id = i > 1 ? 'hora' + i : 'hora'; this.used.add(id); return this.off.has(id) ? '' : U.timeFmt(this.st.vals[id]); }
    /* o campo está ligado e preenchido? */
    mostra(id) { this.used.add(id); return !this.off.has(id) && !!this.st.vals[id]; }
    has(id) { return !!this.v(id); }

    /* ----- gradientes e preenchimentos ----- */
    lin(x0, y0, x1, y1, stops) {
      const g = this.ctx.createLinearGradient(x0, y0, x1, y1);
      stops.forEach((s, i) => {
        if (Array.isArray(s)) g.addColorStop(s[0], s[1]);
        else g.addColorStop(stops.length === 1 ? 0 : i / (stops.length - 1), s);
      });
      return g;
    }
    rad(x, y, r0, r1, stops) {
      const g = this.ctx.createRadialGradient(x, y, r0, x, y, r1);
      stops.forEach((s, i) => {
        if (Array.isArray(s)) g.addColorStop(s[0], s[1]);
        else g.addColorStop(stops.length === 1 ? 0 : i / (stops.length - 1), s);
      });
      return g;
    }
    rect(fill, x, y, w, h) {
      const g = this.ctx;
      g.save(); g.fillStyle = fill; g.fillRect(x, y, w, h); g.restore();
    }
    bg(fill) { this.rect(fill, 0, 0, BW, this.H); }
    rrect(fill, x, y, w, h, rad, stroke) {
      const g = this.ctx;
      g.save();
      rrPath(g, x, y, w, h, rad);
      if (fill) { g.fillStyle = fill; g.fill(); }
      if (stroke) { g.strokeStyle = stroke.c; g.lineWidth = stroke.w; g.stroke(); }
      g.restore();
    }
    circle(fill, x, y, rad, stroke) {
      const g = this.ctx;
      g.save(); g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2);
      if (fill) { g.fillStyle = fill; g.fill(); }
      if (stroke) { g.strokeStyle = stroke.c; g.lineWidth = stroke.w; g.stroke(); }
      g.restore();
    }
    poly(fill, pts, stroke) {
      const g = this.ctx;
      g.save(); g.beginPath();
      pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
      g.closePath();
      if (fill) { g.fillStyle = fill; g.fill(); }
      if (stroke) { g.strokeStyle = stroke.c; g.lineWidth = stroke.w; g.lineJoin = 'round'; g.stroke(); }
      g.restore();
    }
    line(c, x0, y0, x1, y1, w, cap) {
      const g = this.ctx;
      g.save(); g.strokeStyle = c; g.lineWidth = w; g.lineCap = cap || 'butt';
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.restore();
    }

    /* ----- texturas e efeitos de fundo ----- */
    noise(a, blend) {
      const g = this.ctx;
      g.save(); g.globalAlpha = a == null ? 0.06 : a;
      if (blend) g.globalCompositeOperation = blend;
      g.fillStyle = noisePattern(g);
      g.fillRect(0, 0, BW, this.H);
      g.restore();
    }
    paper(base, a) {
      const g = this.ctx;
      this.bg(base);
      const rnd = U.rng(42);
      for (let i = 0; i < 16; i++) {
        const x = rnd() * BW, y = rnd() * this.H, r = 160 + rnd() * 380;
        g.save(); g.globalAlpha = 0.05 + rnd() * 0.05;
        g.fillStyle = this.rad(x, y, 0, r, [[0, rnd() > 0.5 ? '#ffffff' : '#8a7a60'], [1, 'rgba(255,255,255,0)']]);
        g.fillRect(x - r, y - r, r * 2, r * 2); g.restore();
      }
      g.save(); g.globalAlpha = 0.05; g.strokeStyle = '#6b5b45'; g.lineWidth = 1.2;
      for (let i = 0; i < 260; i++) {
        const x = rnd() * BW, y = rnd() * this.H, l = 14 + rnd() * 50, an = rnd() * 6.28;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * l, y + Math.sin(an) * l); g.stroke();
      }
      g.restore();
      this.noise(a == null ? 0.09 : a, 'multiply');
    }
    glow(x, y, rad, color, a) {
      const g = this.ctx;
      g.save(); g.globalAlpha = a == null ? 1 : a;
      g.fillStyle = this.rad(x, y, 0, rad, [[0, color], [1, U.rgba(color.length === 7 ? color : '#000000', 0)]]);
      g.fillRect(x - rad, y - rad, rad * 2, rad * 2); g.restore();
    }
    vignette(color, a, inner) {
      const g = this.ctx;
      g.save(); g.globalAlpha = a == null ? 0.6 : a;
      g.fillStyle = this.rad(BW / 2, this.H / 2, this.H * (inner || 0.28), this.H * 0.78, [[0, U.rgba(color, 0)], [1, color]]);
      g.fillRect(0, 0, BW, this.H); g.restore();
    }
    rays(cx, cy, n, len, color, a, rot, spread) {
      const g = this.ctx;
      g.save(); g.globalAlpha = a == null ? 0.12 : a; g.fillStyle = color;
      for (let i = 0; i < n; i++) {
        const an = (rot || 0) + (i / n) * Math.PI * 2;
        const w = (Math.PI / n) * (spread || 0.5);
        g.beginPath(); g.moveTo(cx, cy);
        g.lineTo(cx + Math.cos(an - w) * len, cy + Math.sin(an - w) * len);
        g.lineTo(cx + Math.cos(an + w) * len, cy + Math.sin(an + w) * len);
        g.closePath(); g.fill();
      }
      g.restore();
    }
    bokeh(seed, n, color, o) {
      o = o || {};
      const g = this.ctx, rnd = U.rng(seed);
      const ar = o.area || { x: 0, y: 0, w: BW, h: this.H };
      g.save();
      for (let i = 0; i < n; i++) {
        const x = ar.x + rnd() * ar.w, y = ar.y + rnd() * ar.h;
        const r = (o.min || 6) + rnd() * ((o.max || 40) - (o.min || 6));
        g.globalAlpha = (o.a0 || 0.15) + rnd() * ((o.a1 || 0.6) - (o.a0 || 0.15));
        g.fillStyle = this.rad(x, y, r * 0.2, r, [[0, color], [0.7, color], [1, U.rgba(color.length === 7 ? color : '#ffffff', 0)]]);
        g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill();
      }
      g.restore();
    }
    beam(x, y, tx, ty, w0, w1, color, a) {
      const g = this.ctx;
      const dx = tx - x, dy = ty - y, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
      g.save();
      g.fillStyle = this.lin(x, y, tx, ty, [[0, U.rgba(color, a == null ? 0.5 : a)], [1, U.rgba(color, 0)]]);
      g.beginPath();
      g.moveTo(x + nx * w0, y + ny * w0); g.lineTo(x - nx * w0, y - ny * w0);
      g.lineTo(tx - nx * w1, ty - ny * w1); g.lineTo(tx + nx * w1, ty + ny * w1);
      g.closePath(); g.fill(); g.restore();
    }
    sparkle(x, y, r, color, a) {
      const g = this.ctx;
      g.save(); g.globalAlpha = a == null ? 1 : a; g.fillStyle = color;
      g.beginPath();
      g.moveTo(x, y - r); g.quadraticCurveTo(x, y, x + r, y); g.quadraticCurveTo(x, y, x, y + r);
      g.quadraticCurveTo(x, y, x - r, y); g.quadraticCurveTo(x, y, x, y - r);
      g.fill(); g.restore();
    }
    flame(cx, by, w, h, c1, c2, a) {
      const g = this.ctx;
      g.save(); g.globalAlpha = a == null ? 1 : a;
      g.fillStyle = this.lin(cx, by - h, cx, by, [c1, c2]);
      g.beginPath(); g.moveTo(cx, by);
      g.bezierCurveTo(cx - w * 0.62, by - h * 0.25, cx - w * 0.32, by - h * 0.62, cx + w * 0.04, by - h);
      g.bezierCurveTo(cx + w * 0.02, by - h * 0.62, cx + w * 0.62, by - h * 0.55, cx + w * 0.46, by - h * 0.2);
      g.bezierCurveTo(cx + w * 0.4, by - h * 0.04, cx + w * 0.16, by, cx, by);
      g.fill(); g.restore();
    }
    cross(x, y, s, color, w) {
      const g = this.ctx;
      g.save(); g.strokeStyle = color; g.lineWidth = w || s * 0.22; g.lineCap = 'butt';
      g.beginPath(); g.moveTo(x, y - s * 0.5); g.lineTo(x, y + s * 0.5); g.moveTo(x - s * 0.32, y - s * 0.2); g.lineTo(x + s * 0.32, y - s * 0.2); g.stroke(); g.restore();
    }
    crowd(y, seed, color, o) {
      o = o || {};
      const g = this.ctx, rnd = U.rng(seed);
      g.save(); g.fillStyle = color; g.strokeStyle = color;
      const rows = o.rows || 3, n = o.n || 16;
      for (let r = rows - 1; r >= 0; r--) {
        const sc = 1 - r * 0.2, base = y + r * (o.gap || 46) * 1.0;
        for (let i = 0; i < n; i++) {
          const x = ((i + 0.3 + rnd() * 0.4) / n) * (BW + 120) - 60 + (r % 2) * 20;
          const hr = (o.size || 34) * sc * (0.9 + rnd() * 0.25);
          const hy = base + rnd() * 18;
          g.beginPath(); g.arc(x, hy, hr, 0, 6.3); g.fill();
          rrPath(g, x - hr * 1.7, hy + hr * 1.05, hr * 3.4, hr * 4.5, hr * 1.2); g.fill();
          if (rnd() < (o.hands == null ? 0.22 : o.hands)) {
            g.lineWidth = hr * 0.55; g.lineCap = 'round';
            const side = rnd() > 0.5 ? 1 : -1;
            g.beginPath(); g.moveTo(x + side * hr * 1.4, hy + hr * 2);
            g.lineTo(x + side * hr * 2.1, hy - hr * 1.2); g.stroke();
          }
        }
      }
      g.restore();
    }
    grid(color, a, step) {
      const g = this.ctx;
      g.save(); g.globalAlpha = a || 0.1; g.strokeStyle = color; g.lineWidth = 2;
      for (let x = 0; x <= BW; x += step) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, this.H); g.stroke(); }
      for (let y = 0; y <= this.H; y += step) { g.beginPath(); g.moveTo(0, y); g.lineTo(BW, y); g.stroke(); }
      g.restore();
    }

    /* ----- camada temporária (texto com textura, desfoque etc.) ----- */
    layer(b, fn, after, o) {
      o = o || {};
      const s = this.s, pad = o.blur ? Math.ceil(o.blur * 2) : 0;
      const x = b.x - pad, y = b.y - pad, w = b.w + pad * 2, h = b.h + pad * 2;
      const L = mk(w * s, h * s);
      const lg = L.getContext('2d');
      lg.scale(s, s); lg.translate(-x, -y);
      const prev = this.ctx, pox = this.ox, poy = this.oy;
      this.ctx = lg; this.ox = x; this.oy = y;
      try { fn(lg); if (after) { lg.save(); after(lg); lg.restore(); } } finally { this.ctx = prev; this.ox = pox; this.oy = poy; }
      const out = o.blur ? blurCanvas(L, o.blur * s) : L;
      prev.save();
      if (o.alpha != null) prev.globalAlpha *= o.alpha;
      if (o.comp) prev.globalCompositeOperation = o.comp;
      prev.drawImage(out, x, y, w, h);
      prev.restore();
    }
    glitter(b, seed, n, colors) {
      const g = this.ctx, rnd = U.rng(seed);
      g.save();
      for (let i = 0; i < n; i++) {
        g.globalAlpha = 0.25 + rnd() * 0.75;
        g.fillStyle = colors[Math.floor(rnd() * colors.length)];
        const r = 0.7 + rnd() * 2.2;
        g.beginPath(); g.arc(b.x + rnd() * b.w, b.y + rnd() * b.h, r, 0, 6.3); g.fill();
      }
      g.restore();
    }

    /* ----- texto ----- */
    measure(str, o) {
      const g = this.ctx;
      this.fontes.add(`${o.style || 'normal'} ${o.weight || 700} 48px "${o.font || 'Montserrat'}"`);
      g.save();
      g.font = `${o.style || 'normal'} ${o.weight || 700} ${o.size}px "${o.font || 'Montserrat'}", sans-serif`;
      try { g.textRendering = 'geometricPrecision'; g.letterSpacing = (o.ls || 0) + 'px'; } catch (e) { /* sem suporte */ }
      const w = g.measureText(o.upper ? String(str).toUpperCase() : String(str)).width;
      g.restore();
      return w;
    }

    text(str, o) {
      if (str == null || str === '') return null;
      if (!o.dry && this.off.size && this.off.has(o.field || o.hit)) return null;
      const g = this.ctx;
      str = String(str);
      if (o.upper) str = str.toUpperCase();
      if (o.lower) str = str.toLowerCase();
      const fam = o.font || 'Montserrat', wt = o.weight || 700, sty = o.style || 'normal';
      this.fontes.add(`${sty} ${wt} 48px "${fam}"`);
      const ls = o.ls || 0, maxL = o.lines || 1, W = o.w || 1e9, H = o.h || 1e9;
      let lh = o.lh || 1.05;
      g.save();
      const setF = (sz) => {
        g.font = `${sty} ${wt} ${sz}px "${fam}", sans-serif`;
        try { g.textRendering = 'geometricPrecision'; g.letterSpacing = (ls * sz) / o.size + 'px'; } catch (e) { /* sem suporte */ }
      };
      const wrap = (sz, max) => {
        setF(sz);
        const lines = [];
        for (const p of str.split('\n')) {
          const words = p.split(/\s+/).filter(Boolean);
          let cur = '';
          for (const w of words) {
            const t = cur ? cur + ' ' + w : w;
            if (!cur || g.measureText(t).width <= W) cur = t;
            else { lines.push(cur); cur = w; }
          }
          lines.push(cur);
        }
        const ok = lines.length <= (max || maxL) && lines.every((l) => g.measureText(l).width <= W + 0.5) && lines.length * sz * lh <= H + 0.5;
        return { lines, ok };
      };
      let size = o.size;
      const min = o.min || size * 0.55;
      let res = wrap(size);
      while (!res.ok && size > min) { size -= 2; res = wrap(size); }
      while (!res.ok && size > 10) { size -= 2; res = wrap(size); }
      /* nome ou endereço comprido: antes de ficar ilegível, passa para duas ou três linhas */
      let extra = false;
      if (maxL === 1 && o.size <= 64 && o.quebra !== false && size < Math.min(30, o.size * 0.82) && /\S\s+\S/.test(str)) {
        for (const n of [2, 3]) {
          let z = Math.floor(o.size * (n === 2 ? 0.9 : 0.82)), r2 = wrap(z, n);
          while (!r2.ok && z > 10) { z -= 1; r2 = wrap(z, n); }
          if (r2.ok && z > size + 1) { size = z; res = r2; extra = r2.lines.length > 1; }
          if (size >= Math.min(26, o.size * 0.8)) break;
        }
        if (extra) lh = Math.max(lh, 1.1);
      }
      this.confere(o, size);
      let lines = res.lines;
      setF(size);
      /* equilibra as linhas para não sobrar uma palavra sozinha embaixo */
      if (lines.length > 1 && !str.includes('\n') && o.balance !== false) {
        const cabe = (larg) => {
          const out = []; let cur = '';
          for (const w of str.split(/\s+/).filter(Boolean)) {
            const t = cur ? cur + ' ' + w : w;
            if (!cur || g.measureText(t).width <= larg) cur = t; else { out.push(cur); cur = w; }
          }
          out.push(cur); return out;
        };
        let lo = 0, hi = Math.min(W, Math.max(...lines.map((l) => g.measureText(l).width)));
        for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; if (cabe(m).length <= lines.length) hi = m; else lo = m; }
        const b = cabe(hi + 0.5);
        if (b.length === lines.length && b.every((l) => g.measureText(l).width <= W + 0.5)) lines = b;
      }
      if (o.dry) {
        let wm = 0;
        lines.forEach((l) => { wm = Math.max(wm, g.measureText(l).width); });
        g.restore();
        return { size, w: wm, lines: lines.length };
      }
      g.translate(o.x, o.y);
      if (o.rot) g.rotate((o.rot * Math.PI) / 180);
      if (o.skew) g.transform(1, 0, -Math.tan((o.skew * Math.PI) / 180), 1, 0, 0);
      if (o.alpha != null) g.globalAlpha *= o.alpha;
      const al = o.align || 'center';
      g.textAlign = al; g.textBaseline = 'alphabetic';
      const capH = g.measureText('H').actualBoundingBoxAscent || size * 0.72;
      const n = lines.length, bh = n * size * lh;
      const an = o.anchor || 'mid';
      let top = an === 'top' ? 0 : an === 'bot' ? -bh : -bh / 2;
      // 'cima' e 'baixo': as linhas a mais crescem para o lado que está livre
      if (n > 1 && an === 'mid' && o.cresce) top = o.cresce === 'cima' ? -(n - 0.5) * size * lh : -0.5 * size * lh;
      let wmax = 0;
      lines.forEach((l) => { wmax = Math.max(wmax, g.measureText(l).width); });
      const bx = al === 'left' ? 0 : al === 'right' ? -wmax : -wmax / 2;
      let fill = o.fillStyle || o.color || '#fff';
      if (o.grad) {
        const stops = o.grad;
        const vertical = o.gradDir !== 'h';
        const gg = vertical ? g.createLinearGradient(0, top, 0, top + bh) : g.createLinearGradient(bx, 0, bx + wmax, 0);
        stops.forEach((s, i) => {
          if (Array.isArray(s)) gg.addColorStop(s[0], s[1]);
          else gg.addColorStop(stops.length === 1 ? 0 : i / (stops.length - 1), s);
        });
        fill = gg;
      }
      {
        const hh = (n - 1) * size * lh + capH, y0 = top + (size * lh) / 2 - capH / 2;
        /* posição real no banner, mesmo com texto girado ou dentro de camada */
        const M = g.getTransform(), kx = this.ox || 0, ky = this.oy || 0;
        let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9;
        [[bx, y0], [bx + wmax, y0], [bx, y0 + hh], [bx + wmax, y0 + hh]].forEach(([px, py]) => {
          let X = (M.a * px + M.c * py + M.e) / this.s + kx, Y = (M.b * px + M.d * py + M.f) / this.s + ky;
          if (this.zt && g !== this.base) { X = X * this.zt.k + this.zt.x; Y = Y * this.zt.k + this.zt.y; }
          mnx = Math.min(mnx, X); mxx = Math.max(mxx, X); mny = Math.min(mny, Y); mxy = Math.max(mxy, Y);
        });
        if ((!o.noFill || o.line) && !o.deco) this.trects.push({ x0: mnx, y0: mny, x1: mxx, y1: mxy, f: o.field || o.hit || null, txt: str, size, z: this.zn || null, seq: this.seq++ });
        if (mnx < -1 || mxx > BW + 1 || mny < -1 || mxy > this.H + 1) this.oob.push(`${o.field || lines[0].slice(0, 18)} [${Math.round(mnx)},${Math.round(mny)} - ${Math.round(mxx)},${Math.round(mxy)}]`);
      }
      const dx = al === 'center' ? ls / 2 : al === 'right' ? ls : 0;
      lines.forEach((l, i) => {
        const ly = top + (i + 0.5) * size * lh + capH / 2;
        if (o.shadow) {
          g.save();
          g.shadowColor = o.shadow.c; g.shadowBlur = (o.shadow.b || 0) * this.s;
          g.shadowOffsetX = (o.shadow.x || 0) * this.s; g.shadowOffsetY = (o.shadow.y || 0) * this.s;
          g.fillStyle = o.shadow.c;
          escreve(g, 'fill', l, dx, ly);
          g.restore();
        }
        if (o.stroke) {
          g.save();
          g.lineJoin = 'round'; g.miterLimit = 2;
          g.lineWidth = o.stroke.w * 2; g.strokeStyle = o.stroke.c;
          escreve(g, 'stroke', l, dx, ly);
          g.restore();
        }
        if (o.line) {
          g.save();
          g.lineJoin = 'round'; g.lineWidth = o.line.w; g.strokeStyle = o.line.c;
          escreve(g, 'stroke', l, dx, ly);
          g.restore();
        }
        if (!o.noFill) { g.fillStyle = fill; escreve(g, 'fill', l, dx, ly); }
      });
      g.restore();
      return { x: o.x, y: o.y, w: wmax, h: bh, size, lines: n };
    }

    /* barra/etiqueta com texto que ajusta a largura ao conteúdo */
    tag(str, o) {
      if (!str || (this.off.size && this.off.has(o.field || o.hit))) return null;
      const pad = o.padX == null ? 40 : o.padX, w0 = this.measure(str, o) + pad * 2;
      let w = Math.min(o.maxW || 1e9, Math.max(o.minW || 0, w0)), h = o.h || o.size * 1.7;
      if (w0 > w + 1) { // não coube em uma linha: a etiqueta acompanha o texto quebrado
        const d = this.text(str, Object.assign({}, o, { x: 0, y: 0, w: w - pad * 2 + 2, rot: 0, dry: true })), h0 = h;
        if (d.lines > 1) { h = Math.max(h, d.lines * d.size * 1.1 + d.size * 0.9); w = Math.max(o.minW || 0, Math.min(w, d.w + pad * 2)); }
        if (o.cresce) o = Object.assign({}, o, { y: o.y + ((h - h0) / 2) * (o.cresce === 'cima' ? -1 : 1), cresce: null });
      }
      const x = o.align === 'left' ? o.x : o.align === 'right' ? o.x - w : o.x - w / 2;
      const g = this.ctx;
      g.save();
      if (o.rot) { g.translate(o.x, o.y); g.rotate((o.rot * Math.PI) / 180); g.translate(-o.x, -o.y); }
      if (o.skewX) { g.translate(o.x, o.y); g.transform(1, 0, -Math.tan((o.skewX * Math.PI) / 180), 1, 0, 0); g.translate(-o.x, -o.y); }
      if (o.fill || o.stroke) this.rrect(o.fill, x, o.y - h / 2, w, h, o.r == null ? 0 : o.r, o.stroke);
      this.text(str, Object.assign({}, o, { stroke: o.tstroke, fill: undefined, align: 'center', x: x + w / 2, y: o.y + (o.dy || 0), w: w - pad * 2 + 2, rot: 0 }));
      g.restore();
      return { x, y: o.y - h / 2, w, h };
    }

    /* ----- marca da igreja: logo enviada + nome ----- */
    logoCanvas(mono) {
      const L = this.st.logo;
      if (!L) return null;
      if (!L.img.getContext && !L.img.width) return null;
      const key = mono || 'orig';
      L.cache = L.cache || {};
      if (L.cache[key]) return L.cache[key];
      const img = L.img;
      const c = mk(img.width, img.height);
      const g = c.getContext('2d');
      g.drawImage(img, 0, 0);
      if (mono) {
        g.globalCompositeOperation = 'source-in';
        g.fillStyle = mono; g.fillRect(0, 0, c.width, c.height);
      }
      L.cache[key] = c;
      return c;
    }
    /* o: x,y centro do bloco; w máx; lh altura do logo; layout 'row'|'stack'; mono cor (se logo em uma cor) */
    brand(o) {
      const name = this.v('igreja');
      const L = this.st.logo;
      const mono = L && L.mono ? o.mono || '#ffffff' : null;
      const lc = L ? this.logoCanvas(mono) : null;
      const lh = o.lh || 120, nameO = Object.assign({ font: 'Montserrat', weight: 800, color: '#fff', field: 'igreja' }, o.name || {});
      /* prefere o nome em uma linha só; quebra em duas apenas quando ficaria pequeno demais */
      const linhas = (w) => {
        const t = this.text(name, Object.assign({ x: 0, y: 0, w, lines: 1, upper: true }, nameO, { dry: true, field: undefined, min: 10 }));
        return t && t.size >= (nameO.size || 40) * 0.7 ? 1 : 2;
      };
      if (!lc) {
        if (!name) return;
        this.text(name, Object.assign({ x: o.x, y: o.y, w: o.w, align: o.align || 'center', lines: linhas(o.w), upper: true }, nameO));
        return;
      }
      const lw = Math.min(lh * (lc.width / lc.height), o.maxLogoW || lh * 2.2);
      const lhh = lw * (lc.height / lc.width);
      const g = this.ctx;
      if ((o.layout || 'stack') === 'stack') {
        const total = lhh + (name ? (nameO.size || 40) * 1.5 + 8 : 0);
        const top = o.y - total / 2;
        g.drawImage(lc, o.x - lw / 2, top, lw, lhh);
        if (name) this.text(name, Object.assign({ x: o.x, y: top + lhh + 8 + (nameO.size || 40) * 0.75, w: o.w, align: 'center', lines: 1, upper: true }, nameO));
      } else {
        const gap = 22;
        const tw = name ? Math.min(o.w - lw - gap, this.measure(name, Object.assign({ upper: true }, nameO)) + 4) : 0;
        const total = lw + (name ? gap + tw : 0);
        const x0 = o.align === 'left' ? o.x : o.align === 'right' ? o.x - total : o.x - total / 2;
        g.drawImage(lc, x0, o.y - lhh / 2, lw, lhh);
        if (name) this.text(name, Object.assign({ x: x0 + lw + gap, y: o.y, w: o.w - lw - gap, align: 'left', lines: linhas(o.w - lw - gap), upper: true }, nameO));
      }
    }

    /* avisa quando o texto encolheu a ponto de ficar difícil de ler no celular */
    confere(o, size) { if (o.field && size < Math.min(30, o.size * 0.85)) this.warn.add(o.field); }

    /* ----- fotos ----- */
    slot(id) { return this.tpl.photos.find((p) => p.id === id); }

    person(id, o) {
      o = o || {};
      const slot = this.slot(id);
      const ph = this.st.photos[id];
      if (!slot || !ph) return;
      const box = Object.assign({}, slot.box, o.box);
      const fx = Object.assign({}, slot.fx, o.fx);
      const molde = window.MOLDES && MOLDES[this.tpl.id] && MOLDES[this.tpl.id].p[id];
      if (molde) { this.encaixa(id, molde, fx); return; }
      const emptyHide = !ph.hasPhoto && this.st.hidePlaceholders;
      if (emptyHide) return;
      const src = ph.mode === 'cut' && ph.cut ? ph.cut : ph.full || ph.cut;
      if (!src) return;
      const cut = src === ph.cut;
      const key = [id, JSON.stringify(box), JSON.stringify(fx), ph.ver, ph.zoom, ph.dx, ph.dy, ph.flip ? 1 : 0, ph.mode, this.s].join('|');
      const cache = this.st.cache || (this.st.cache = new Map());
      let P = cache.get(key);
      if (!P) {
        P = this._buildPerson(src, cut, box, fx, ph);
        if (cache.size > 60) cache.clear();
        cache.set(key, P);
      }
      this.ctx.drawImage(P.c, box.x - P.m, box.y - P.m, P.c.width / this.s, P.c.height / this.s);
      this.hits.push({ id, box });
      if (P.head) this.faces.push(Object.assign({ id, seq: this.seq++ }, P.head));
    }

    _buildPerson(src, cut, box, fx, ph) {
      const s = this.s;
      const m = Math.ceil((fx.outline ? fx.outline.w + 3 : 0) + (fx.glow ? fx.glow.b * 1.6 : 0) +
        (fx.shadow ? (fx.shadow.b || 20) * 1.6 + Math.abs(fx.shadow.y || 0) + Math.abs(fx.shadow.x || 0) : 0) + 4 + (cut ? box.w * 0.22 : 0));
      const Wp = Math.ceil((box.w + 2 * m) * s), Hp = Math.ceil((box.h + 2 * m) * s);
      const T = mk(Wp, Hp);
      const g = T.getContext('2d');
      g.scale(s, s); g.translate(m, m);
      const iw = src.width, ih = src.height;
      let sc;
      const hm = cut ? headMetrics(src) : null;
      // foto com fundo em um lugar pensado para pessoa recortada: borda suave no lugar do retângulo duro
      const solta = !cut && !fx.shape && !fx.feather && fx.clip !== false;
      if (cut) {
        sc = Math.max(box.w / iw, box.h / ih);
        sc = Math.min(sc, (1.3 * box.w) / iw, (0.5 * box.w) / (hm.w * iw));
      } else sc = fx.fit !== 'contain' ? Math.max(box.w / iw, box.h / ih) : Math.min(box.w / iw, box.h / ih);
      sc *= ph.zoom * (fx.zoom || 1);
      const dw = iw * sc, dh = ih * sc;
      let x = (box.w - dw) / 2 + ph.dx * box.w + (fx.ox || 0);
      let y;
      if (cut) {
        x = box.w / 2 - hm.cx * dw + ph.dx * box.w;
        y = (fx.pad != null ? fx.pad : 0.03) * box.h;
        if (fx.desce) y += Math.max(0, box.h - (y + dh)) * fx.desce;
        y += ph.dy * box.h;
      } else y = (box.h - dh) * (fx.ay != null ? fx.ay : 0.2) + ph.dy * box.h;
      const effBottom = cut ? Math.min(box.h, y + dh) : box.h;
      const gap = box.h - effBottom;
      let head = null;
      if (cut) {
        const hw = hm.w * dw * 0.9;
        head = { x: box.x + x + (hm.cx - hm.w * 0.45) * dw, y: box.y + y + 0.02 * dh, w: hw, h: hw * 1.2, bx: box.x + x, bw: dw, bb: box.y + effBottom };
      }
      g.save();
      g.beginPath();
      if (cut && !fx.shape) g.rect(-m, -m, box.w + 2 * m, box.h + m);
      else if (fx.clip !== false) {
        const sh = fx.shape || 'rect';
        if (sh === 'circle') g.ellipse(box.w / 2, box.h / 2, box.w / 2, box.h / 2, 0, 0, 6.3);
        else if (sh === 'arch') {
          const r = box.w / 2;
          g.moveTo(0, box.h); g.lineTo(0, r); g.arc(r, r, r, Math.PI, 0); g.lineTo(box.w, box.h); g.closePath();
        } else if (sh === 'round') rrPath(g, 0, 0, box.w, box.h, fx.r || 40);
        else if (solta && fx.outline) rrPath(g, 0, 0, box.w, box.h, Math.min(box.w, box.h) / 2);
        else g.rect(0, 0, box.w, box.h);
      } else g.rect(-m, -m, box.w + 2 * m, box.h + 2 * m);
      g.clip();
      if (ph.flip) { g.translate(x + dw / 2, 0); g.scale(-1, 1); g.translate(-(x + dw / 2), 0); }
      g.imageSmoothingQuality = 'high';
      g.drawImage(src, x, y, dw, dh);
      g.restore();

      // tratamentos de cor
      if (fx.bw) grayscale(T, fx.bw.contrast || 1.15, fx.bw.bright || 1.02);
      if (fx.duo) duotone(T, fx.duo[0], fx.duo[1], fx.duoContrast);
      if (fx.tone) {
        g.save(); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = fx.tone.a;
        g.fillStyle = fx.tone.c; g.fillRect(-m, -m, box.w + 2 * m, box.h + 2 * m); g.restore();
      }
      if (fx.light) { // luz lateral colorida
        g.save(); g.globalCompositeOperation = 'source-atop';
        const L = fx.light;
        g.fillStyle = this.lin(L.side === 'r' ? box.w : 0, 0, L.side === 'r' ? box.w * 0.35 : box.w * 0.65, 0, [[0, U.rgba(L.c, L.a)], [1, U.rgba(L.c, 0)]]);
        g.fillRect(0, 0, box.w, box.h); g.restore();
      }
      if (solta && !fx.outline) {
        g.save();
        g.setTransform((s * box.w) / 2, 0, 0, (s * box.h) / 2, (m + box.w / 2) * s, (m + box.h / 2) * s);
        g.globalCompositeOperation = 'destination-in';
        const v = g.createRadialGradient(0, 0, 0, 0, 0, 1);
        [[0, 1], [0.7, 1], [0.8, 0.82], [0.9, 0.32], [0.96, 0.08], [1, 0]].forEach(([p, a]) => v.addColorStop(p, `rgba(0,0,0,${a})`));
        g.fillStyle = v; g.fillRect(-9, -9, 18, 18);
        g.restore();
      }
      // desvanecimentos (em pixels do dispositivo)
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalCompositeOperation = 'destination-out';
      if (fx.fadeB != null || gap > 1) {
        const fb = fx.fadeB != null ? Math.max(0, (box.h * fx.fadeB - gap)) : effBottom - Math.min(0.26 * dh, effBottom * 0.5);
        const y0 = (m + fb) * s, y1 = (m + (fx.fadeB != null && fx.fadeB2 != null ? Math.min(box.h * fx.fadeB2, effBottom) : effBottom)) * s;
        const gr = g.createLinearGradient(0, y0, 0, y1);
        suave(gr);
        g.fillStyle = gr; g.fillRect(0, y0, Wp, Hp - y0);
      }
      if (cut && !fx.shape && !fx.outline && (hm.e || hm.d)) {
        const faixa = dw * 0.12, bordas = ph.flip ? [hm.d, hm.e] : [hm.e, hm.d];
        bordas.forEach((tem, i) => {
          if (!tem) return;
          const a = (m + (i ? x + dw - faixa : x + faixa)) * s, b = (m + (i ? x + dw : x)) * s;
          const gr = g.createLinearGradient(a, 0, b, 0);
          suave(gr);
          g.fillStyle = gr;
          if (i) g.fillRect(a, 0, Wp - a, Hp); else g.fillRect(0, 0, a, Hp);
        });
      }
      if (fx.fadeT != null) {
        const y1 = (m + box.h * fx.fadeT) * s, y0 = m * s;
        const gr = g.createLinearGradient(0, y0, 0, y1);
        gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = gr; g.fillRect(0, 0, Wp, y1);
      }
      if (fx.feather) {
        const f = fx.feather * s, x0 = m * s, y0 = m * s, x1 = (m + box.w) * s, y1 = (m + box.h) * s;
        const edge = (ax, ay2, bx, by, rx, ry, rw, rh) => {
          const gr = g.createLinearGradient(ax, ay2, bx, by);
          gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = gr; g.fillRect(rx, ry, rw, rh);
        };
        edge(x0, 0, x0 + f, 0, 0, 0, x0 + f, Hp);
        edge(x1, 0, x1 - f, 0, x1 - f, 0, Wp - x1 + f, Hp);
        edge(0, y0, 0, y0 + f, 0, 0, Wp, y0 + f);
        edge(0, y1, 0, y1 - f, 0, y1 - f, Wp, Hp - y1 + f);
      }
      g.globalCompositeOperation = 'source-over';

      // contorno, brilho e sombra
      const O = mk(Wp, Hp);
      const h = O.getContext('2d');
      if (fx.shadow) {
        h.save();
        h.shadowColor = fx.shadow.c; h.shadowBlur = (fx.shadow.b || 20) * s;
        h.shadowOffsetX = (fx.shadow.x || 0) * s; h.shadowOffsetY = (fx.shadow.y || 0) * s;
        h.drawImage(T, 0, 0); h.restore();
      }
      if (fx.outline) {
        let sil = mk(Wp, Hp);
        const sg = sil.getContext('2d');
        sg.drawImage(T, 0, 0);
        sg.globalCompositeOperation = 'source-in';
        sg.fillStyle = fx.outline.c; sg.fillRect(0, 0, Wp, Hp);
        // alarga a silhueta em poucas passadas, cada uma girada em relação à anterior: fica redondo e é rápido em alta resolução
        const R = fx.outline.w * s, voltas = R < 6 ? 1 : R < 15 ? 2 : 3, lados = voltas === 1 ? 12 : 8;
        for (let v = 0; v < voltas; v++) {
          const n = mk(Wp, Hp), ng = n.getContext('2d');
          ng.drawImage(sil, 0, 0);
          for (let k = 0; k < lados; k++) { const a = ((k + v / voltas) / lados) * Math.PI * 2; ng.drawImage(sil, (Math.cos(a) * R) / voltas, (Math.sin(a) * R) / voltas); }
          sil = n;
        }
        h.drawImage(sil, 0, 0);
      }
      if (fx.glow) {
        h.save(); h.shadowColor = fx.glow.c; h.shadowBlur = fx.glow.b * s;
        h.drawImage(T, 0, 0); h.drawImage(T, 0, 0); h.restore();
      }
      h.drawImage(T, 0, 0);
      return { c: O, m, head };
    }
  }

  /* os modelos marcados com 'livre' se redesenham no tamanho de cada formato; os outros usam sempre 9:16 */
  const alturaDe = (tpl, fmt) => (tpl.livre && FORMATS[fmt] ? FORMATS[fmt].h : BH);
  function renderTemplate(canvas, tpl, st, s, fmt) {
    const alt = alturaDe(tpl, fmt);
    canvas.width = Math.round(BW * s);
    canvas.height = Math.round(alt * s);
    const g = canvas.getContext('2d');
    /* desenha; se algum texto ou rosto ficou embaixo do selo da igreja, abre espaço e desenha de novo (ver selo.js) */
    let r, ajuste = Engine.folgaSelo ? Engine.folgaSelo(tpl, st, fmt) : null;
    for (let vez = 0; vez < 5; vez++) {
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height);
      g.setTransform(s, 0, 0, s, 0, 0);
      r = new R(g, tpl, st, s, alt); r.folgaSelo = ajuste;
      g.save();
      g.beginPath(); g.rect(0, 0, BW, alt); g.clip();
      tpl.draw(r);
      g.restore();
      const outro = Engine.abreEspaco ? Engine.abreEspaco(r, ajuste) : null;
      if (!outro) break;
      ajuste = outro;
    }
    if (r.selo) r.selo();
    if (st.extras && st.extras.length && window.D) st.extras.forEach((e) => { g.save(); D.extra(r, e); g.restore(); });
    return r;
  }
  /* a arte pronta no formato pedido */
  function arte(tpl, st, s, fmt) {
    const c = mk(1, 1);
    renderTemplate(c, tpl, st, s, fmt);
    return tpl.livre ? c : compose(c, fmt);
  }

  /* monta a proporção escolhida a partir da arte 9:16 (fundo desfocado quando não é 9:16) */
  const FORMATS = {
    story: { label: 'Story / Status (9:16)', nome: 'Status', onde: '9:16', w: 1080, h: 1920 },
    feed: { label: 'Feed retrato (4:5)', nome: 'Feed', onde: '4:5', w: 1080, h: 1350 },
    square: { label: 'Quadrado (1:1)', nome: 'Quadrado', onde: '1:1', w: 1080, h: 1080 },
  };
  function compose(art, fmt) {
    const f = FORMATS[fmt] || FORMATS.story;
    if (fmt === 'story' || !FORMATS[fmt]) return art;
    const k = art.width / BW;
    const W = Math.round(f.w * k), H = Math.round(f.h * k);
    const out = mk(W, H), g = out.getContext('2d');
    const cover = Math.max(W / art.width, H / art.height);
    const bgc = mk(W, H);
    bgc.getContext('2d').drawImage(art, (W - art.width * cover) / 2, (H - art.height * cover) / 2, art.width * cover, art.height * cover);
    g.drawImage(blurCanvas(bgc, 40 * k), 0, 0);
    g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(0, 0, W, H);
    const fit = H / art.height;
    g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 46 * k; g.fillStyle = '#000'; g.fillRect((W - art.width * fit) / 2, 0, art.width * fit, H); g.restore();
    g.drawImage(art, (W - art.width * fit) / 2, 0, art.width * fit, H);
    return out;
  }

  window.Engine = { R, escreve, letraLisa, headMetrics, BW, BH, FORMATS, alturaDe, renderTemplate, arte, compose, loadSheet, sondar, fontesProntas, trimCanvas, mk, blurCanvas, rrPath, grayscale, duotone };
})();
