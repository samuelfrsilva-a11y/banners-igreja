/* Peças dos modelos com foto: marca da igreja, letra cursiva no meio da palavra, bússola, chama, seta e etiquetas. */
(function () {
  const R = Engine.R, lim = (v, a, b) => Math.max(a, Math.min(b, v));

  R.prototype.bloco2 = function (str, o) { return this.bloco(str, o.cx, o); };
  R.prototype.circleE = function (fill, x, y, rx, ry, st) { const g = this.ctx; g.save(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.3); if (fill) { g.fillStyle = fill; g.fill(); } if (st) { g.strokeStyle = st.c; g.lineWidth = st.w; g.stroke(); } g.restore(); };

  /* ---------- marca da igreja: logo enviado ou, sem ele, a Bíblia aberta com a chama ---------- */
  function simbolo(r, x, y, h, cor) { // x, y: centro
    const g = r.ctx, S = D.SIMB, p = (d, cx, cy, w) => { g.save(); g.translate(cx, cy); g.scale(w / 100, w / 100); g.translate(-50, -50); g.fill(d, 'evenodd'); g.restore(); };
    g.save(); g.fillStyle = cor; p(S.livro.p, x, y + h * 0.215, h * 0.98); p(S.chama.p, x + h * 0.005, y - h * 0.235, h * 0.56); g.restore();
  }
  /* "Igreja Evangélica Assembleia de Deus" vira uma linha pequena e o nome em destaque */
  function parteNome(n) {
    let m = /^(igreja evang[ée]lica|igreja|comunidade evang[ée]lica|comunidade|minist[ée]rio|congrega[çc][ãa]o)\s+(.{3,})$/i.exec(n);
    if (m) { const a = /^(assembleia de deus)\s+(?:em |de |do |da |[-–] ?)?(.{3,})$/i.exec(m[2]); return a ? [a[1], a[2]] : [m[1], m[2]]; }
    m = /^(assembleia de deus)\s+(?:em |[-–] ?)?(.{3,})$/i.exec(n);
    return m ? [m[1], m[2]] : ['', n];
  }
  R.prototype.marca = function (o) {
    const r = this, nome = r.v('igreja'), L = r.st.logo, cor = o.cor || '#fff', h = o.h, al = o.align || 'center', fonte = o.nome || 'Montserrat', peso = fonte === 'Cinzel' ? 600 : 800;
    const lc = L ? r.logoCanvas(L.mono ? cor : null) : null, tem = !o.soNome && (lc || r.st.simbolo !== false);
    const [peq, gr] = parteNome(nome), op = { font: fonte, weight: peso, upper: true, color: cor, ls: 0 };
    const pinta = (cx, cy, hh) => { if (lc) { const k = Math.min(hh / lc.height, (hh * 1.9) / lc.width), w = lc.width * k, a = lc.height * k; r.ctx.drawImage(lc, cx - w / 2, cy - a / 2, w, a); } else simbolo(r, cx, cy, hh, o.corSim || cor); };
    const largSim = (hh) => (lc ? Math.min(hh * 1.9, (hh / lc.height) * lc.width) : hh * 0.98);
    if (o.layout === 'sim') { const w = largSim(h); if (tem) pinta(o.x + (al === 'left' ? w / 2 : al === 'right' ? -w / 2 : 0), o.y, h); return; }
    if (o.layout === 'stack') {
      const hs = nome ? h * 0.6 : h, y0 = o.y - h / 2; if (tem) pinta(o.x, y0 + hs / 2, hs);
      if (!nome) return;
      const tam = Math.min(h * 0.17, (h * 0.17 * o.w) / r.measure(gr.toUpperCase(), Object.assign({}, op, { size: h * 0.17 })));
      const y1 = tem ? y0 + hs + h * 0.1 : o.y - h * 0.1;
      if (peq) r.text(peq, Object.assign({}, op, { x: o.x, y: y1, w: o.w, size: h * 0.082, ls: h * 0.026, weight: fonte === 'Cinzel' ? 600 : 600, field: 'igreja' }));
      r.text(gr, Object.assign({}, op, { x: o.x, y: y1 + (peq ? h * 0.135 : h * 0.05), w: o.w, size: Math.max(tam, h * 0.11), lines: 2, lh: 1.05, field: 'igreja', cresce: 'baixo' })); return;
    }
    const ws = tem ? largSim(h) : 0, vao = tem && nome ? h * 0.2 : 0, wt = o.w - ws - vao;
    let lin = [gr], s1 = h * 0.34;
    const mede = (t, s) => r.measure(t.toUpperCase(), Object.assign({}, op, { size: s, ls: -0.01 * s }));
    if (nome) {
      let k = Math.min(1, wt / mede(gr, s1));
      const w = gr.split(/\s+/);
      if (w.length > 1) { // duas linhas parecidas quando ficam maiores que uma só
        let melhor = null;
        for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(' '), b = w.slice(i).join(' '), m = Math.max(mede(a, s1), mede(b, s1)); if (!melhor || m < melhor.m) melhor = { m, l: [a, b] }; }
        const k2 = Math.min(peq ? 0.86 : 1, wt / melhor.m); if (k2 > k * 1.12) { lin = melhor.l; k = k2; }
      }
      s1 *= k;
    }
    const lh1 = s1 * 0.98, sp = peq ? Math.max(20, h * 0.14, Math.min(s1 * 0.5, h * 0.17)) : 0;
    const wp = peq ? r.measure(peq.toUpperCase(), { font: fonte, weight: 600, size: sp, ls: sp * 0.22 }) : 0, larg = nome ? Math.min(wt, Math.max(...lin.map((t) => mede(t, s1)), wp)) : 0, total = ws + vao + larg;
    const x0 = al === 'left' ? o.x : al === 'right' ? o.x - total : o.x - total / 2;
    if (tem) pinta(x0 + ws / 2, o.y, h);
    if (!nome) return;
    const tx = x0 + ws + vao, alt = lin.length * lh1 + (peq ? sp * 1.35 : 0); let y = o.y - alt / 2;
    if (peq) { r.text(peq, Object.assign({}, op, { x: tx, y: y + sp * 0.6, w: wt, align: 'left', weight: 600, size: sp, ls: sp * 0.22, field: 'igreja', quebra: false })); y += sp * 1.35; }
    lin.forEach((t, i) => r.text(t, Object.assign({}, op, { x: tx, y: y + (i + 0.5) * lh1, align: 'left', size: s1, ls: -0.01 * s1, field: 'igreja', quebra: false, min: 8 })));
  };

  /* ---------- palavra com uma letra em outra fonte (cursiva, itálica ou de traço contrastado) ----------
     cx: caixa [x0, topo, x1, base]; e: { letra, font, color, tam (altura em relação à palavra), folga (espaço que ela ocupa), dy } */
  function comOutra(r, str, cx, o, e) {
    str = String(str || '').toUpperCase(); if (!str) return null;
    const g = r.ctx, n = str.length, i = lim(e.letra < 0 ? n + e.letra : e.letra, 0, n - 1);
    const [x0, y0, x1, y1] = cx, W = x1 - x0, h0 = y1 - y0, peso = o.weight || 400;
    g.save(); g.font = `${peso} 200px "${o.font}"`; const cap = (g.measureText('H').actualBoundingBoxAscent || 140) / 200;
    const ch = e.minuscula ? str[i].toLowerCase() : str[i]; g.font = `400 200px "${e.font}"`; const m = g.measureText(ch); g.restore();
    const gb = { a: m.actualBoundingBoxAscent / 200, d: m.actualBoundingBoxDescent / 200, l: m.actualBoundingBoxLeft / 200, r: m.actualBoundingBoxRight / 200 }, galt = gb.a + gb.d || 0.7, glarg = gb.l + gb.r || 0.5;
    const A = str.slice(0, i), B = str.slice(i + 1), med = (t, s) => (t ? r.measure(t, { font: o.font, weight: peso, size: s }) : 0);
    let s = h0 / cap; const sl = (h) => ((e.tam || 1.4) * h) / galt, folga = e.folga == null ? 0.74 : e.folga, wl = (h) => glarg * sl(h) * folga;
    let nat = med(A, s) + med(B, s), kx = (W - wl(h0)) / Math.max(1, nat), h = h0;
    if (nat && kx < (o.min || 0.78)) { const k = W / (wl(h0) + nat * (o.min || 0.78)); h = h0 * k; s *= k; nat *= k; kx = o.min || 0.78; }
    kx = nat ? Math.min(kx, o.max || 1.2) : 1;
    const wA = med(A, s) * kx, wB = med(B, s) * kx, tot = wA + wl(h) + wB, X = o.align === 'left' ? x0 : o.align === 'right' ? x1 - tot : (x0 + x1 - tot) / 2, Y = o.align === 'mid' ? (y0 + y1) / 2 : y1 - h / 2;
    const base = Object.assign({}, o, { size: s, min: s, weight: peso, upper: false, align: 'left', x: 0, y: 0, w: undefined, h: undefined, rot: 0, max: undefined, gasto: undefined });
    g.save();
    if (o.rot) { g.translate((x0 + x1) / 2, (y0 + y1) / 2); g.rotate((o.rot * Math.PI) / 180); g.translate(-(x0 + x1) / 2, -(y0 + y1) / 2); }
    const reta = () => { [[A, X], [B, X + wA + wl(h)]].forEach(([t, x]) => { if (!t) return; r.ctx.save(); r.ctx.translate(x, Y); r.ctx.scale(kx, 1); r.text(t, base); r.ctx.restore(); }); };
    if (o.gasto && !o.rot) r.folha([x0 - 60, y0 - h0 * 0.5, x1 + 60, y1 + h0 * 0.4], reta, { depois: (q) => r.desgaste(q, [x0 - 60, y0 - h0 * 0.5, x1 + 60, y1 + h0 * 0.4], o.gasto, 1.6) }); else reta();
    const sz = sl(h), cxl = X + wA + wl(h) / 2, cor = e.color || o.color, by = Y + (e.dy || 0) * h + ((gb.a - gb.d) / 2) * sz;
    const pinta = () => { const q = r.ctx; q.save(); q.font = `400 ${sz}px "${e.font}"`; q.textAlign = 'left'; q.textBaseline = 'alphabetic'; q.lineJoin = 'round'; const px = cxl - (glarg * sz) / 2 + gb.l * sz; if (e.borda) { q.strokeStyle = e.borda.c; q.lineWidth = e.borda.w * 2 + (e.line || 0); q.strokeText(ch, px, by); } q.fillStyle = cor; if (e.line) { q.strokeStyle = cor; q.lineWidth = e.line; q.strokeText(ch, px, by); } q.fillText(ch, px, by); q.restore(); };
    r.fontes.add(`normal 400 48px "${e.font}"`);
    if (!(r.off.size && r.off.has(o.field))) pinta();
    g.restore();
    const c = r.real({ x: cxl - (glarg * sz) / 2, y: Y - (galt * sz) / 2, w: glarg * sz, h: galt * sz });
    if (!o.deco && !(r.off.size && r.off.has(o.field))) r.trects.push({ x0: c.x, y0: c.y + c.h * 0.12, x1: c.x + c.w, y1: c.y + c.h * 0.88, f: o.field || null, txt: ch, size: sz * 0.6, seq: r.seq++ });
    return { x0: X, x1: X + tot, h };
  }
  H.comCursiva = comOutra; H.misto = comOutra;

  /* título em que a última palavra sai inclinada */
  H.ultimaTorta = function (r, str, cx, o) {
    const w = String(str || '').trim().split(/\s+/); if (w.length < 2) { r.bloco(str, cx, Object.assign({ align: 'left' }, o)); return; }
    const a = w.slice(0, -1).join(' '), b = w[w.length - 1], m = (t) => r.measure(t.toUpperCase(), { font: o.font, weight: 400, size: 200 }), W = cx[2] - cx[0], va = m('N') * 0.2, t = m(a) + va + m(b), xa = cx[0] + (W * m(a)) / t;
    r.bloco(a, [cx[0], cx[1], xa, cx[3]], Object.assign({ align: 'left' }, o)); r.bloco(b, [cx[2] - (W * m(b)) / t, cx[1], cx[2], cx[3]], Object.assign({ align: 'left' }, o, { skew: 11 }));
  };
  /* função (e nome, se ligado) em letra estreita, centralizada */
  H.quem = function (r, id, x, y, w, size, cor) {
    const n = r.v(id + '_name'), f = r.v(id + '_role'), op = { font: 'Barlow Condensed', weight: 700, x, w, color: cor || '#fff' };
    if (n) { r.text(n, Object.assign({}, op, { y: y - size * 0.5, size: size * 1.08, field: id + '_name' })); r.text(f, Object.assign({}, op, { y: y + size * 0.62, size: size * 0.82, upper: true, field: id + '_role' })); } else r.text(f.replace(/\s+/, '\n'), Object.assign({}, op, { y, size, upper: true, lines: 2, lh: 1.08, field: id + '_role' }));
  };
  /* função com linha embaixo para o nome */
  H.rotuloLinha = function (r, id, x, y, w, tam) {
    const n = r.v(id + '_name'), f = r.v(id + '_role');
    if (f) r.text(f, { x: x, y, w, align: 'left', size: tam || 25, weight: 700, upper: true, color: '#fff', field: id + '_role', min: 16 });
    if (n) r.text(n, { x: x, y: y + 32, w, align: 'left', size: 26, weight: 600, color: '#fff', field: id + '_name' }); else if (f) r.rect('rgba(255,255,255,.85)', x, y + 24, w * 0.8, 3);
  };
  H.pino = (r, x, y, s, cor) => { const g = r.ctx; g.save(); g.fillStyle = cor; g.beginPath(); g.moveTo(x, y + s * 1.15); g.bezierCurveTo(x - s * 0.35, y + s * 0.6, x - s * 0.82, y + s * 0.15, x - s * 0.82, y - s * 0.32); g.arc(x, y - s * 0.32, s * 0.82, Math.PI, 0); g.bezierCurveTo(x + s * 0.82, y + s * 0.15, x + s * 0.35, y + s * 0.6, x, y + s * 1.15); g.moveTo(x + s * 0.32, y - s * 0.32); g.arc(x, y - s * 0.32, s * 0.32, 0, 6.3, true); g.fill('evenodd'); g.restore(); };

  H.bussola = function (r, x, y, R0, cor) {
    const g = r.ctx, P2 = Math.PI * 2; g.save(); g.translate(x, y); g.strokeStyle = cor; g.fillStyle = cor;
    [[1, 3], [0.94, 1.4], [0.74, 2], [0.5, 1.4]].forEach(([k, w]) => { g.lineWidth = w; g.beginPath(); g.arc(0, 0, R0 * k, 0, P2); g.stroke(); });
    for (let i = 0; i < 120; i++) { const a = (i / 120) * P2, b = i % 10 === 0 ? 0.8 : i % 5 === 0 ? 0.85 : 0.885; g.lineWidth = i % 10 === 0 ? 2.4 : 1.2; g.beginPath(); g.moveTo(Math.cos(a) * R0 * b, Math.sin(a) * R0 * b); g.lineTo(Math.cos(a) * R0 * 0.94, Math.sin(a) * R0 * 0.94); g.stroke(); }
    const ponta = (a, c, w, cheio) => { [-1, 1].forEach((l) => { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * R0 * c, Math.sin(a) * R0 * c); g.lineTo(Math.cos(a + (l * Math.PI) / 4) * R0 * w, Math.sin(a + (l * Math.PI) / 4) * R0 * w); g.closePath(); g.globalAlpha = l > 0 || cheio ? 1 : 0.28; g.fill(); g.globalAlpha = 1; g.lineWidth = 1.3; g.stroke(); }); };
    for (let i = 0; i < 8; i++) ponta((i / 8) * P2 + P2 / 16, 0.46, 0.09); for (let i = 0; i < 4; i++) ponta((i / 4) * P2 + P2 / 8, 0.72, 0.13); for (let i = 0; i < 4; i++) ponta((i / 4) * P2, 1.24, 0.2);
    g.fillStyle = cor; g.beginPath(); g.arc(0, 0, R0 * 0.05, 0, P2); g.fill();
    g.font = `600 ${R0 * 0.26}px "Cinzel"`; g.textAlign = 'center'; g.textBaseline = 'middle'; r.fontes.add('normal 600 48px "Cinzel"'); [['N', 0, -1.4], ['L', 1.4, 0.02], ['S', 0, 1.42], ['O', -1.42, 0.02]].forEach(([t, a, b]) => g.fillText(t, a * R0, b * R0)); g.restore();
  };

  H.seta = function (r, x, y, k, cor) {
    const g = r.ctx, p = [[92, -98], [104, -48], [38, -4], [66, 22], [-30, 76], [-4, 102], [-104, 98], [-94, 4], [-66, 30], [0, -14], [-28, -40]];
    const des = (dx, dy, f) => { g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(x + q[0] * k + dx, y + q[1] * k + dy) : g.moveTo(x + q[0] * k + dx, y + q[1] * k + dy))); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 9 * k; g.strokeStyle = cor; g.fillStyle = f; g.fill(); g.stroke(); };
    g.save(); des(10 * k, 11 * k, cor); des(0, 0, '#f6f5f3'); g.restore();
  };

  /* chama cheia, com luz de baixo para cima */
  R.prototype.chama = function (x, base, w, h, a) {
    const g = this.ctx, X = (v) => x + v * w, Y = (v) => base - v * h; g.save(); g.globalAlpha = a == null ? 1 : a;
    g.fillStyle = this.lin(x, base - h, x, base, [this.cor('#fbbd6a'), this.cor('#f3953f'), this.cor('#ee7f2b')]);
    g.beginPath(); g.moveTo(X(-0.05), Y(0)); g.bezierCurveTo(X(-0.42), Y(0.1), X(-0.52), Y(0.36), X(-0.34), Y(0.56)); g.bezierCurveTo(X(-0.3), Y(0.44), X(-0.22), Y(0.4), X(-0.16), Y(0.42)); g.bezierCurveTo(X(-0.3), Y(0.66), X(-0.1), Y(0.86), X(0.02), Y(1)); g.bezierCurveTo(X(0.04), Y(0.82), X(0.22), Y(0.72), X(0.3), Y(0.56)); g.bezierCurveTo(X(0.34), Y(0.62), X(0.34), Y(0.7), X(0.32), Y(0.77)); g.bezierCurveTo(X(0.58), Y(0.52), X(0.5), Y(0.14), X(0.12), Y(0.0)); g.bezierCurveTo(X(0.26), Y(0.16), X(0.2), Y(0.32), X(0.06), Y(0.42)); g.bezierCurveTo(X(0.08), Y(0.28), X(-0.1), Y(0.2), X(-0.05), Y(0)); g.fill(); g.restore();
  };
  R.prototype.respingos = function (x, y, w, h, cor, n) {
    const g = this.ctx, rnd = U.rng(313); g.save(); g.fillStyle = cor;
    for (let i = 0; i < (n || 40); i++) { const perto = rnd(), px = x + rnd() * w, py = perto < 0.5 ? y + rnd() * h * 0.2 : y + h * (0.78 + rnd() * 0.26), q = rnd() < 0.8 ? 1 + rnd() * 2.6 : 3 + rnd() * 4; g.globalAlpha = 0.6 + rnd() * 0.4; g.beginPath(); g.ellipse(px, py, q, q * (0.6 + rnd() * 0.7), rnd() * 3, 0, 6.3); g.fill(); }
    g.restore();
  };

  /* título com um "O" largo que guarda outro texto dentro */
  H.jovens = function (r, str, cx, c1, c2, c3, dentro) {
    str = String(str || '').toUpperCase(); if (!str) return;
    const [x0, y0, x1, y1] = cx, i = str.indexOf('O'), W = x1 - x0, h = y1 - y0, cores = [[0, c1], [0.18, c2], [0.42, c1], [0.62, c3], [0.78, c2], [1, c1]];
    const pinta = (g) => { g.globalCompositeOperation = 'source-atop'; g.fillStyle = r.lin(x0, 0, x1, 0, cores); g.fillRect(x0 - 40, y0 - 90, W + 80, h + 140); g.fillStyle = 'rgba(40,0,0,.16)'; for (let y = y0; y < y1; y += 5) g.fillRect(x0 - 40, y, W + 80, 1.4); };
    if (i < 0 || r.off.has('titulo0') || !dentro) { r.folha([x0 - 40, y0 - 90, x1 + 40, y1 + 40], () => r.bloco(str, cx, { font: 'AD Alta', color: '#fff', field: 'palavra', max: 1.5 }), { depois: pinta }); return; }
    const A = str.slice(0, i), B = str.slice(i + 1), ow = W * 0.33, est = { font: 'AD Alta', color: '#fff', field: 'palavra', max: 1.5, min: 0.5 }, cap = 0.7, med = (t) => (t ? r.measure(t, { font: 'AD Alta', weight: 400, size: h / cap }) : 0), wa = med(A), wb = med(B), sobra = W - ow - 16, ka = sobra / Math.max(1, wa + wb), wA = wa * ka;
    const ox = x0 + wA + (A ? 8 : 0);
    r.folha([x0 - 40, y0 - 90, x1 + 40, y1 + 40], () => {
      if (A) r.bloco(A, [x0, y0, x0 + wA, y1], est); if (B) r.bloco(B, [ox + ow + 8, y0, x1, y1], est);
      const g = r.ctx; g.fillStyle = '#fff'; g.beginPath(); const rr = (x, y, w, hh, q) => { g.moveTo(x + q, y); g.arcTo(x + w, y, x + w, y + hh, q); g.arcTo(x + w, y + hh, x, y + hh, q); g.arcTo(x, y + hh, x, y, q); g.arcTo(x, y, x + w, y, q); g.closePath(); };
      rr(ox, y0, ow, h, 104); rr(ox + 30, y0 + 56, ow - 60, h - 112, 60); g.fill('evenodd');
    }, { depois: pinta });
    r.bloco(dentro, [ox + 46, y0 + 86, ox + ow - 46, y1 - 86], { font: 'AD Estreita', color: c1, field: 'titulo0', max: 1.35, min: 0.7, apoio: 'meio' });
  };
})();
