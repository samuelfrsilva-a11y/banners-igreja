/* Modelos com foto: encaixe das pessoas, fundo, letras de título e ajuste para cada formato.
   MOLDES (js/moldes.js) guarda a medida exata de cada lugar: caixa do corpo, rosto e até onde a pessoa aparece. */
(function () {
  const R = Engine.R, BW = Engine.BW, mk = Engine.mk;
  window.MOLDES = window.MOLDES || {};
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- pessoa de exemplo (só na prévia): recorte guardado junto com o modelo ---------- */
  const recortes = new Map();
  Engine.exemplo = function (tpl, id) {
    const M = MOLDES[tpl.id], im = tpl.gente && R.prototype.imagemCena(tpl.gente);
    if (!M || !M.p[id] || !im) return null;
    const k = im.width / M.w, key = tpl.id + id + im.width;
    if (!recortes.has(key)) {
      const [ax, ay, aw, ah] = M.p[id].a, c = mk(aw * k, ah * k);
      c.getContext('2d').drawImage(im, ax * k, ay * k, aw * k, ah * k, 0, 0, c.width, c.height);
      if (recortes.size > 160) recortes.clear();
      recortes.set(key, c);
    }
    return recortes.get(key);
  };

  /* ---------- cores: seguem a cor escolhida, guardando a luz e a força da cor original ---------- */
  R.prototype.cor = function (hex, fundo, alvo) {
    if (this.outraCor()) {
      const [h, s, l] = U.rgb2hsl(...U.hex2rgb(hex)), t = U.rgb2hsl(...U.hex2rgb(this.tpl.color)), c = this.c;
      if (s >= 9) hex = U.hsl(h - t[0] + c.h, s * lim(c.s / Math.max(12, t[1]), 0, 1.25), l);
    }
    return fundo ? U.ajusta(hex, fundo, alvo || 4.5) : hex;
  };
  /* fundo em foto, cobrindo o banner em qualquer formato. ay: parte da imagem que fica visível (0 = topo, 1 = base) */
  R.prototype.fundo = function (o) {
    o = o || {};
    const g = this.ctx, im = this.imagemCena(this.tpl.cena), H = this.H;
    if (!im) this.bg(this.cor(this.tpl.base || '#333333'));
    else {
      const k = BW / im.width, ih = im.height * k, y = H >= ih ? 0 : (H - ih) * (o.ay == null ? 0.3 : o.ay);
      g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, y, BW, Math.max(ih, H)); g.restore();
    }
    if (this.outraCor()) this.tinge(o.tom == null ? 0.9 : o.tom);
    if (o.grao !== 0) this.noise(o.grao || 0.055, 'overlay');
  };

  /* banho de cor suave em uma faixa do fundo (a e b em fração da altura): iguala o tom sem apagar a textura */
  R.prototype.banho = function (cor, a, b, forca) {
    const g = this.ctx, H = this.H, m = (b - a) * 0.28; g.save(); g.globalCompositeOperation = 'color';
    g.fillStyle = this.lin(0, a * H, 0, b * H, [[0, U.rgba(cor, 0)], [m / (b - a), U.rgba(cor, forca)], [1 - m / (b - a), U.rgba(cor, forca)], [1, U.rgba(cor, 0)]]); g.fillRect(0, a * H, BW, (b - a) * H); g.restore();
  };

  /* ---------- partes do banner em cada formato ----------
     tpl.z = { topo:[y0,y1], titulo:[y0,y1], pe:[y0,y1] } no 9:16. No feed e no quadrado, o título e o rodapé encolhem e descem,
     o topo sobe e as pessoas se ajustam ao espaço que sobra, sem cobrir nenhum rosto. */
  const MARGEM = { feed: [52, 50], square: [40, 40] };
  function planeja(r) {
    const tpl = r.tpl, fmt = r.H > 1500 ? 'story' : r.H < 1200 ? 'square' : 'feed';
    const as = r.folgaSelo; // espaço aberto para o selo da igreja: topo desce, grupo de pessoas diminui
    if (fmt === 'story' || !tpl.z) return as ? planejaSelo(r, tpl.z || {}, as) : {};
    const z = tpl.z, sl = r.temSelo && r.temSelo() && (tpl.selos || {})[fmt], [m0, mb] = MARGEM[fmt], mt = m0 + (as && z.topo ? as.topo : 0), fixo = Object.assign({}, z[fmt], sl), kt = fixo.k || (fmt === 'feed' ? 0.86 : 0.74), H = r.H, out = {};
    const tam = (n) => (z[n] ? (z[n][1] - z[n][0]) * kt : 0), vao = fmt === 'feed' ? 26 : 18;
    let base = H - mb;
    ['pe', 'titulo'].forEach((n) => { if (!z[n]) return; const y0 = base - tam(n); out[n] = { k: kt, dx: 0, dy: y0 - z[n][0] * kt }; base = y0 - (n === 'pe' && z.titulo ? Math.min(vao, z.pe[0] - z.titulo[1]) : 0); });
    let teto = mt;
    if (z.topo) { out.topo = { k: kt, dx: 0, dy: mt - z.topo[0] * kt }; teto = mt + tam('topo') + 8; }
    if (as && as.lado) { out.topo = passaAoLado(z, as.lado, mt); teto = out.topo.dy + z.topo[1] * as.lado.k + 8; }
    const M = MOLDES[tpl.id];
    if (M) {
      const f = (z.quem || Object.keys(M.p)).map((id) => M.p[id].f), alto = z.alto || Math.min(...f.map((q) => q[1] - q[2] * 0.92)), queixo = Math.max(...f.map((q) => q[1] + q[2] * 0.66));
      const livre = base - teto, folga = z.folga ? z.folga[fmt] : Math.min(z.titulo ? z.titulo[0] - queixo : 60, fmt === 'feed' ? 70 : 34), sobe = (z.sobe || 0) * kt;
      const k = lim((livre - folga + sobe) / (queixo - alto), 0.5, 1), dy = base - folga - queixo * k;
      out.gente = as && as.gente < 1 ? encolhe({ k, dx: 0, dy }, queixo, as.gente) : { k, dx: 0, dy };
    }
    if (as && as.topo && z.selo === 'desce') { const k = kt * 0.81; out.topo = { k, dx: 0, dy: mt - z.topo[0] * k }; } // título à esquerda e pessoa à direita: menor, para um não entrar no outro
    /* texto alinhado à esquerda: a margem continua a mesma depois de encolher */
    if (z.esq) ['topo', 'titulo', 'pe'].forEach((n) => { const q = out[n]; if (q && !(n === 'topo' && as && as.lado)) q.dx = z.esq - (BW / 2 * (1 - q.k) + z.esq * q.k); });
    /* o corpo some na mesma distância do título que no 9:16 */
    const passo = (n) => fixo[n] && Array.isArray(fixo[n]) ? { k: fixo[n][0], dx: fixo[n][1], dy: fixo[n][2] } : out[n];
    const tt = z.titulo && passo('titulo'), gg = passo('gente');
    if (tt && gg && !z.solto) { const y = (z.titulo[0] * tt.k + tt.dy - gg.dy) / gg.k; out.some = { de: z.titulo[0], para: y, k: tt.k / gg.k }; }
    Object.keys(fixo).forEach((n) => { if (Array.isArray(fixo[n])) out[n] = { k: fixo[n][0], dx: fixo[n][1], dy: fixo[n][2] + (n === 'topo' && as ? as.topo : 0) }; });
    if (as && as.gente < 1 && fixo.gente && M) out.gente = encolhe(out.gente, Math.max(...Object.values(M.p).map((q) => q.f[1] + q.f[2] * 0.66)), as.gente);
    return out;
  }
  /* diminui o grupo sem tirar o queixo do lugar: as cabeças descem e o corpo continua encostado no título */
  function encolhe(q, queixo, kg) { q = q || { k: 1, dx: 0, dy: 0 }; const c = queixo * q.k + q.dy; return { k: q.k * kg, dx: q.dx, dy: c - queixo * q.k * kg }; }
  /* bloco do alto ao lado do selo; se for mais baixo que ele, fica na altura do centro */
  function passaAoLado(z, l, y) {
    const w = (l.x1 - l.x0) * l.k, x = Math.max(l.ini, z.esq ? 0 : 540 - w / 2), alt = (z.topo[1] - z.topo[0]) * l.k;
    return { k: l.k, dx: x - l.x0 * l.k - (BW / 2) * (1 - l.k), dy: Math.max(y == null ? 0 : y, l.meio - alt / 2) - z.topo[0] * l.k };
  }
  function planejaSelo(r, z, as) {
    const M = MOLDES[r.tpl.id], out = {}, sl = ((r.tpl.selos || {}).story || {}).gente; let kg = as.gente;
    if (z.topo) out.topo = as.lado ? passaAoLado(z, as.lado) : { k: 1, dx: 0, dy: as.topo };
    if (M) {
      const f = (z.quem || Object.keys(M.p)).map((id) => M.p[id].f), alto = z.alto || Math.min(...f.map((q) => q[1] - q[2] * 0.92)), queixo = Math.max(...f.map((q) => q[1] + q[2] * 0.66));
      /* com o título embaixo, o queixo fica no lugar; com o título em cima, quem fica no lugar é a base do corpo */
      const pino = z.titulo || !z.pe ? queixo : z.pe[0];
      if (z.topo) kg = Math.min(kg, 1 - Math.max(0, as.topo - Math.max(0, alto - z.topo[1] - 16)) / (pino - alto));
      kg = lim(kg, 0.6, 1);
      if (sl) out.gente = { k: sl[0], dx: sl[1], dy: sl[2] };
      else if (kg < 1) { out.gente = encolhe(null, pino, kg); if (z.titulo && !z.solto) out.some = { de: z.titulo[0], para: (z.titulo[0] - out.gente.dy) / kg, k: 1 / kg }; }
    }
    if (out.gente) ['topo', 'titulo', 'pe'].forEach((n) => { if (z[n] && !out[n]) out[n] = { k: 1, dx: 0, dy: 0 }; });
    return out;
  }
  R.prototype.zona = function (nome, fn) {
    if (!this.plano) this.plano = planeja(this);
    const z = this.plano[nome], zn = this.zn;
    this.zn = nome;
    if (!z) { try { return fn(); } finally { this.zn = zn; } }
    const g = this.ctx, antes = this.zt;
    g.save(); g.transform(z.k, 0, 0, z.k, BW / 2 * (1 - z.k) + z.dx, z.dy);
    this.zt = { nome, k: z.k, x: BW / 2 * (1 - z.k) + z.dx, y: z.dy };
    try { fn(); } finally { this.zt = antes; this.zn = zn; g.restore(); }
  };
  /* leva uma medida da parte para a posição real no banner */
  R.prototype.real = function (b) { const z = this.zt; return z ? { x: b.x * z.k + z.x, y: b.y * z.k + z.y, w: b.w * z.k, h: b.h * z.k } : b; };

  /* ---------- pessoa no lugar exato: o rosto da foto enviada cai no mesmo ponto e no mesmo tamanho do molde ---------- */
  R.prototype.encaixa = function (id, M, fx) {
    const sm = this.zt && this.zt.nome === 'gente' && this.plano.some;
    if (sm && fx.some) { // nunca começa a sumir antes do queixo
      const l = fx.some.map((v) => sm.para + (v - sm.de) * sm.k), min = M.f[1] + M.f[2] * 0.78; fx = Object.assign({}, fx, { some: [Math.max(l[0], min), Math.max(l[1], min + 60)] });
    }
    const ph = this.st.photos[id], ex = !ph.hasPhoto;
    if (ex && this.st.hidePlaceholders) return;
    const src = ex ? Engine.exemplo(this.tpl, id) : ph.mode === 'cut' && ph.cut ? ph.cut : ph.full || ph.cut;
    if (!src) return;
    const [bx, by, bw, bh] = M.b, box = { x: bx, y: by, w: bw, h: bh }, cut = ex || src === ph.cut;
    const kz = this.zt ? this.zt.k : 1, key = [id, 'm', JSON.stringify(fx), ph.ver, ph.zoom, ph.dx, ph.dy, ph.flip ? 1 : 0, ph.mode, src.width, this.s, kz.toFixed(3)].join('|');
    const cache = this.st.cache || (this.st.cache = new Map());
    let P = cache.get(key);
    if (!P) {
      if (cache.size > 60) cache.clear();
      P = cut ? monta(this, src, M, fx, ph, ex, kz) : null;
      if (!P) { const q = this._buildPerson(src, false, box, Object.assign({}, fx.foto || {}, fx), ph); P = { c: q.c, x: bx - q.m, y: by - q.m, k: 1 / this.s, face: null }; }
      cache.set(key, P);
    }
    this.ctx.drawImage(P.c, P.x, P.y, P.c.width * P.k, P.c.height * P.k);
    this.hits.push({ id, box: this.real(box) });
    const f = P.face || { x: M.f[0] - M.f[2] / 2, y: M.f[1] - M.f[2] / 2, w: M.f[2], h: M.f[2] };
    this.faces.push(Object.assign({ id, seq: this.seq++ }, this.real(f)));
  };
  function monta(r, src, M, fx, ph, ex, kz) {
    const s = r.s * Math.min(1, Math.max(0.6, kz)), [bx, by, bw, bh] = M.b, iw = src.width, ih = src.height, pe = Math.min(M.e || by + bh, kz !== 1 && fx.some ? fx.some[1] : 1e9);
    let x, y, sc, ro = null;
    if (ex) { sc = (bw / iw) * ph.zoom; x = bx + (bw - iw * sc) / 2 + ph.dx * bw; y = by + ph.dy * bh; }
    else if (fx.grupo) { // foto de casal ou de equipe: ocupa o lugar do grupo inteiro, sem cortar ninguém
      sc = Math.min(bw / iw, (bh * 1.12) / ih); sc = Math.max(sc, Math.min((bw * 1.3) / iw, (bh * 0.86) / ih)) * ph.zoom;
      x = bx + (bw - iw * sc) / 2 + ph.dx * bw; y = Math.min(by + bh, fx.some ? fx.some[0] * 0.3 + fx.some[1] * 0.7 : 1e9) - ih * sc + ph.dy * bh;
    } else {
      ro = Rosto.acha(src);
      sc = M.f[2] / (ro.s * iw);
      const pos = () => { x = M.f[0] - (ph.flip ? 1 - ro.x : ro.x) * iw * sc; y = M.f[1] - ro.y * ih * sc; };
      pos();
      /* foto cortada curta: cresce um pouco antes de deixar o corpo acabar no meio do banner */
      const falta = (pe - y) / (ih * sc);
      if (falta > 1) { sc *= Math.min(1.2, falta); pos(); }
      sc *= ph.zoom; pos();
      x += ph.dx * bw; y += ph.dy * bh;
    }
    const dw = iw * sc, dh = ih * sc, fim = Math.min(pe, y + dh);
    const m = Math.ceil((fx.outline ? fx.outline.w + 3 : 0) + (fx.glow ? fx.glow.b * 1.6 : 0) + (fx.shadow ? (fx.shadow.b || 20) * 1.6 + Math.abs(fx.shadow.y || 0) + Math.abs(fx.shadow.x || 0) : 0) + 3);
    const ax = Math.max(-m, x) - m, ay = Math.max(-m - 60, y) - m, W = Math.min(BW + m, x + dw) + m - ax, H = fim + m - ay;
    if (W < 4 || H < 4) return null;
    const T = mk(W * s, H * s), g = T.getContext('2d');
    g.setTransform(s, 0, 0, s, -ax * s, -ay * s); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.save(); g.beginPath(); g.rect(ax, ay, W, fim - ay); g.clip();
    if (ph.flip) { g.translate(x + dw / 2, 0); g.scale(-1, 1); g.translate(-(x + dw / 2), 0); }
    g.drawImage(src, x, y, dw, dh); g.restore();
    /* cor: as pessoas do modelo já vêm com a luz certa; a foto enviada recebe o mesmo tratamento */
    if (!ex) {
      if (fx.bw) Engine.grayscale(T, fx.bw.contrast || 1.12, fx.bw.bright || 1.02);
      if (fx.duo) Engine.duotone(T, fx.duo[0], fx.duo[1], fx.duoContrast);
      if (fx.tone) { g.save(); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = fx.tone.a; g.fillStyle = fx.tone.c; g.fillRect(ax, ay, W, H); g.restore(); }
      if (fx.luz) { g.save(); g.globalCompositeOperation = 'soft-light'; const q = mk(T.width, T.height), h = q.getContext('2d'); h.drawImage(T, 0, 0); h.globalCompositeOperation = 'source-in'; h.fillStyle = fx.luz.c; h.fillRect(0, 0, q.width, q.height); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = fx.luz.a; g.drawImage(q, 0, 0); g.restore(); }
    }
    const some = (a, b, vert) => { // apaga de a (inteiro) até b (invisível)
      const gr = vert ? g.createLinearGradient(0, a, 0, b) : g.createLinearGradient(a, 0, b, 0);
      for (let i = 0; i <= 10; i++) { const t = i / 10; gr.addColorStop(t, `rgba(0,0,0,${(t * t * (3 - 2 * t)).toFixed(3)})`); }
      g.fillStyle = gr;
      if (vert) g.fillRect(ax, Math.min(a, b), W, ay + H - Math.min(a, b)); else if (b > a) g.fillRect(a, ay, ax + W - a, H); else g.fillRect(ax, ay, a - ax, H);
    };
    g.save(); g.globalCompositeOperation = 'destination-out';
    const curta = !ex && y + dh < pe - 1;
    if (fx.some && !curta) some(fx.some[0], fx.some[1], true);
    else if (curta) some(fim - Math.min(0.3 * dh, 260), fim, true);
    if (!ex && !fx.outline) { // foto cortada reta na lateral
      const hm = Engine.headMetrics(src), l = [hm.e, hm.d]; if (ph.flip) l.reverse();
      if (l[0] && x > 6) some(x + dw * 0.13, x, false);
      if (l[1] && x + dw < BW - 6) some(x + dw * 0.87, x + dw, false);
    }
    if (kz < 0.995) { // no feed e no quadrado, quem encostava na borda some aos poucos em vez de ficar cortado reto
      const z = r.zt, e = Math.max(0, x) * z.k + z.x, d = Math.min(BW, x + dw) * z.k + z.x;
      if (x <= 8 && e > 3) some(130, Math.max(0, x), false);
      if (x + dw >= BW - 8 && d < BW - 3) some(BW - 130, Math.min(BW, x + dw), false);
    }
    g.restore();
    let O = T;
    if (fx.outline || fx.shadow || fx.glow) {
      O = mk(T.width, T.height); const h = O.getContext('2d');
      if (fx.shadow) { h.save(); h.shadowColor = fx.shadow.c; h.shadowBlur = (fx.shadow.b || 20) * s; h.shadowOffsetX = (fx.shadow.x || 0) * s; h.shadowOffsetY = (fx.shadow.y || 0) * s; h.drawImage(T, 0, 0); h.restore(); }
      if (fx.outline) {
        let sil = mk(T.width, T.height); const q = sil.getContext('2d'); q.drawImage(T, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = fx.outline.c; q.fillRect(0, 0, sil.width, sil.height);
        const Rr = fx.outline.w * s, voltas = Rr < 6 ? 1 : Rr < 15 ? 2 : 3, lados = voltas === 1 ? 12 : 8;
        for (let v = 0; v < voltas; v++) { const n = mk(T.width, T.height), ng = n.getContext('2d'); ng.drawImage(sil, 0, 0); for (let k = 0; k < lados; k++) { const a = ((k + v / voltas) / lados) * Math.PI * 2; ng.drawImage(sil, (Math.cos(a) * Rr) / voltas, (Math.sin(a) * Rr) / voltas); } sil = n; }
        h.drawImage(sil, 0, 0);
      }
      if (fx.glow) { h.save(); h.shadowColor = fx.glow.c; h.shadowBlur = fx.glow.b * s; h.drawImage(T, 0, 0); h.drawImage(T, 0, 0); h.restore(); }
      h.drawImage(T, 0, 0);
    }
    const face = ro ? { x: x + ((ph.flip ? 1 - ro.x : ro.x) - ro.s * 0.5) * dw, y: y + ro.y * dh - ro.s * dw * 0.5, w: ro.s * dw, h: ro.s * dw } : null;
    return { c: O, x: ax, y: ay, k: 1 / s, face };
  }
  /* todas as pessoas do modelo, na ordem da frente para trás invertida (de trás para a frente) */
  R.prototype.gente = function (ids, fx) { (ids || this.tpl.photos.map((p) => p.id)).forEach((id) => this.person(id, fx ? { fx } : undefined)); };

  /* ---------- letras de título ---------- */
  const altura = new Map();
  function capDe(r, font, weight) { // altura real da maiúscula em relação ao tamanho
    const k = font + weight;
    if (altura.has(k)) return altura.get(k);
    const g = r.ctx; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.font = `${weight} 200px "${font}"`; const a = g.measureText('H').actualBoundingBoxAscent / 200; g.restore();
    /* só guarda a medida depois que a letra chegou; antes disso o navegador mede uma letra provisória */
    let veio = false; document.fonts.forEach((f) => { if (f.status === 'loaded' && f.family.replace(/["']/g, '') === font) veio = true; });
    if (veio) altura.set(k, a || 0.7);
    return a || 0.7;
  }
  R.prototype.capDe = function (font, weight) { return capDe(this, font, weight || 400); };
  /* preenche uma caixa com o texto: [x0, y0 (topo da maiúscula), x1, y1 (base)].
     A largura se ajusta dentro do limite; texto comprido demais diminui por igual, sem deformar */
  R.prototype.bloco = function (str, cx, o) {
    if (!str) return null;
    str = o.upper === false ? String(str) : String(str).toUpperCase();
    const g = this.ctx, [x0, y0, x1, y1] = cx, w = x1 - x0, h = y1 - y0, wt = o.weight || 400, cap = capDe(this, o.font, wt), al = o.align || 'center';
    let size = h / cap; const nat = this.measure(str, { font: o.font, weight: wt, size, ls: (o.ls || 0) * size, upper: false });
    let kx = w / nat; const mn = 0.95, mx = 1.05; /* a letra fica na proporção em que foi desenhada: no máximo 5% de ajuste */
    if (kx > mx) kx = mx; else if (kx < mn) { size *= kx / mn; kx = mn; }
    const hh = size * cap, larg = this.measure(str, { font: o.font, weight: wt, size, ls: (o.ls || 0) * size, upper: false }) * kx;
    const X = al === 'left' ? x0 : al === 'right' ? x1 : (x0 + x1) / 2, Y = o.apoio === 'topo' ? y0 + hh / 2 : o.apoio === 'meio' ? (y0 + y1) / 2 : y1 - hh / 2;
    g.save(); g.translate(X, Y); if (o.rot) g.rotate((o.rot * Math.PI) / 180); g.scale(kx, 1);
    const p = Object.assign({}, o, { x: 0, y: 0, size, ls: (o.ls || 0) * size, upper: false, align: al, rot: 0, w: undefined, h: undefined, min: size, weight: wt, lh: Math.max(1, cap * 1.04) });
    if (o.grad && !o.gradLivre) { const a = 0.5 - cap / 2 / p.lh, b = 0.5 + cap / 2 / p.lh; p.grad = o.grad.map((c, i) => (Array.isArray(c) ? [a + (b - a) * c[0], c[1]] : [a + (b - a) * (i / Math.max(1, o.grad.length - 1)), c])); if (o.gradDir === 'h') p.grad = o.grad; }
    this.text(str, p); g.restore();
    if (o.field) this.confere(o, size * cap * 1.35);
    return { size, x0: al === 'left' ? x0 : al === 'right' ? x1 - larg : X - larg / 2, x1: al === 'left' ? x0 + larg : al === 'right' ? x1 : X + larg / 2, y0: Y - hh / 2, y1: Y + hh / 2, kx, w: larg, h: hh };
  };
  /* desenha em uma camada do tamanho da tela da parte atual, para aplicar textura, desfoque ou recorte */
  R.prototype.folha = function (b, fn, o) { this.layer({ x: b[0], y: b[1], w: b[2] - b[0], h: b[3] - b[1] }, fn, (o || {}).depois, o); };
  /* texto entre duas curvas: topo(t) e base(t), com t de 0 a 1 da esquerda para a direita */
  R.prototype.curva = function (str, o) {
    if (!str || (this.off.size && this.off.has(o.field))) return;
    const g = this.ctx, k = this.s * (this.zt ? this.zt.k : 1), W = o.x1 - o.x0, N = 60; let mx = 0, mnY = 1e9, mxY = -1e9;
    for (let i = 0; i <= N; i++) { const a = o.topo(i / N), b = o.base(i / N); mx = Math.max(mx, b - a); mnY = Math.min(mnY, a); mxY = Math.max(mxY, b); }
    const sobra = mx * 0.34, baixo = mx * 0.06, L = mk(W * k, (mx + sobra + baixo) * k), pg = this.ctx, zt = this.zt, ox = this.ox, oy = this.oy; let m;
    this.ctx = L.getContext('2d'); this.ctx.setTransform(k, 0, 0, k, 0, sobra * k); this.zt = null; const n = this.trects.length, oo = this.oob.length;
    try { m = this.bloco(str, [0, 0, W, mx], o); } finally { this.ctx = pg; this.zt = zt; this.ox = ox; this.oy = oy; }
    this.trects.length = n; this.oob.length = oo;
    const cima = mk(W * k, (mxY - mnY + sobra * 1.2 + baixo * 1.2) * k), q = cima.getContext('2d'), dy0 = mnY - sobra * 1.1; q.imageSmoothingQuality = 'high';
    for (let i = 0; i < cima.width; i++) { const t = (i + 0.5) / cima.width, a = o.topo(t), b = o.base(t), e = (b - a) / mx; q.drawImage(L, i, 0, 1, L.height, i, (a - sobra * e - dy0) * k, 1, L.height * e); }
    if (o.depois) { q.save(); q.setTransform(k, 0, 0, k, -o.x0 * k, -dy0 * k); o.depois(q); q.restore(); }
    g.save(); if (o.sombra) { g.shadowColor = o.sombra.c; g.shadowBlur = o.sombra.b * this.s; g.shadowOffsetY = (o.sombra.y || 0) * this.s; } g.drawImage(cima, o.x0, dy0, cima.width / k, cima.height / k); g.restore();
    const c = this.real({ x: m.x0 + o.x0, y: mnY, w: m.w, h: mxY - mnY });
    if (!o.deco) this.trects.push({ x0: c.x, y0: c.y, x1: c.x + c.w, y1: c.y + c.h, f: o.field || null, txt: str, size: m.size * 0.7, z: this.zn || null, seq: this.seq++ });
    return m;
  };
  /* desgaste de impressão: tira pontinhos e manchas da tinta */
  let GASTO = null;
  R.prototype.desgaste = function (g, b, forca, tam) {
    if (!GASTO) {
      GASTO = mk(512, 512); const q = GASTO.getContext('2d'), rnd = U.rng(91);
      for (let i = 0; i < 2600; i++) { q.globalAlpha = 0.25 + rnd() * 0.75; const r = rnd() < 0.93 ? 0.4 + rnd() * 0.9 : 1.2 + rnd() * 2.2; q.beginPath(); q.ellipse(rnd() * 512, rnd() * 512, r, r * (0.5 + rnd() * 0.8), rnd() * 3, 0, 6.3); q.fill(); }
    }
    g.save(); g.globalCompositeOperation = 'destination-out'; g.globalAlpha = forca == null ? 0.6 : forca; const k = tam || 1.2; g.scale(k, k); g.fillStyle = g.createPattern(GASTO, 'repeat'); g.fillRect(b[0] / k, b[1] / k, (b[2] - b[0]) / k, (b[3] - b[1]) / k); g.restore();
  };
})();
