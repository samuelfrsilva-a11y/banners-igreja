/* Peças dos modelos com foto: marca da igreja, bússola, chama, seta e etiquetas. */
(function () {
  const R = Engine.R, lim = (v, a, b) => Math.max(a, Math.min(b, v));

  R.prototype.bloco2 = function (str, o) { return this.bloco(str, o.cx, o); };
  R.prototype.circleE = function (fill, x, y, rx, ry, st) { const g = this.ctx; g.save(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.3); if (fill) { g.fillStyle = fill; g.fill(); } if (st) { g.strokeStyle = st.c; g.lineWidth = st.w; g.stroke(); } g.restore(); };

  /* ---------- nome da igreja; sem a logo no canto, vem com a Bíblia aberta e a chama ao lado ---------- */
  function simbolo(r, x, y, h, cor) { // x, y: centro
    const g = r.ctx, S = D.SIMB, p = (d, cx, cy, w) => { g.save(); g.translate(cx, cy); g.scale(w / 100, w / 100); g.translate(-50, -50); g.fill(d, 'evenodd'); g.restore(); };
    g.save(); g.fillStyle = cor; p(S.livro.p, x, y + h * 0.215, h * 0.98); p(S.chama.p, x + h * 0.005, y - h * 0.235, h * 0.56); g.restore();
  }
  /* "Igreja Evangélica Assembleia de Deus" vira uma linha pequena e o nome em destaque */
  function parteNome(n) {
    let m = /^(igreja evang[ée]lica|igreja|comunidade evang[ée]lica|comunidade|minist[ée]rio|congrega[çc][ãa]o)\s+(.{3,})$/i.exec(n);
    if (m) { const a = /^(assembleia de deus)\s+(?:em |de |do |da |[-–] ?)?(.{3,})$/i.exec(m[2]); return a ? [/evang/i.test(m[1]) ? m[1] + ' ' + a[1] : a[1], a[2]] : [m[1], m[2]]; }
    m = /^(assembleia de deus)\s+(?:em |[-–] ?)?(.{3,})$/i.exec(n);
    return m ? [m[1], m[2]] : ['', n];
  }
  const emDuas = (t) => t.replace(/\s+(?=assembleia)/i, '\n');
  R.prototype.marca = function (o) {
    if (this.nomeAoLado(o)) return;
    const r = this, nome = r.v('igreja'), cor = o.cor || '#fff', h = o.h, al = o.align || 'center', fonte = o.nome || 'Montserrat', peso = fonte === 'Cinzel' ? 600 : 800;
    const tem = !o.soNome && !r.temSelo() && r.st.simbolo !== false; // com o selo no canto, aqui entra só o nome
    const [peq, gr] = parteNome(nome), op = { font: fonte, weight: peso, upper: true, color: cor, ls: 0 };
    const pinta = (cx, cy, hh) => simbolo(r, cx, cy, hh, o.corSim || cor);
    const largSim = (hh) => hh * 0.98;
    if (o.layout === 'sim') { const w = largSim(h); if (tem) pinta(o.x + (al === 'left' ? w / 2 : al === 'right' ? -w / 2 : 0), o.y, h); return; }
    if (o.layout === 'stack') {
      const hs = nome ? h * 0.6 : h, y0 = o.y - h / 2; if (tem) pinta(o.x, y0 + hs / 2, hs);
      if (!nome) return;
      const tam = Math.min(h * 0.17, (h * 0.17 * o.w) / r.measure(gr.toUpperCase(), Object.assign({}, op, { size: h * 0.17 })));
      const y1 = tem ? y0 + hs + h * 0.1 : o.y - h * 0.1;
      const duas = peq && r.measure(peq.toUpperCase(), { font: fonte, weight: 600, size: h * 0.082, ls: h * 0.026 }) > o.w;
      if (peq) r.text(duas ? emDuas(peq) : peq, Object.assign({}, op, { x: o.x, y: y1 - (duas ? h * 0.05 : 0), w: o.w, lines: duas ? 2 : 1, lh: 1.2, size: h * 0.082, ls: h * 0.026, weight: fonte === 'Cinzel' ? 600 : 600, field: 'igreja' }));
      r.text(gr, Object.assign({}, op, { x: o.x, y: y1 + (peq ? h * 0.135 : h * 0.05), w: o.w, size: Math.max(tam, h * 0.11), lines: 2, lh: 1.05, field: 'igreja', cresce: 'baixo' })); return;
    }
    const ws = tem ? largSim(h) : 0, vao = tem && nome ? h * 0.2 : 0, wt = o.w - ws - vao;
    let lin = [gr], s1 = h * (tem ? 0.34 : 0.38);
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
    let lp = [peq]; const lh1 = s1 * 0.98, sp = peq ? Math.max(25, h * 0.16, Math.min(s1 * 0.6, h * 0.2)) : 0;
    const mp = (t) => r.measure(t.toUpperCase(), { font: fonte, weight: 600, size: sp, ls: sp * 0.07 });
    if (peq && mp(peq) > wt * 1.02) lp = emDuas(peq).split('\n');
    const wp = peq ? Math.max(...lp.map(mp)) : 0, larg = nome ? Math.min(wt, Math.max(...lin.map((t) => mede(t, s1)), wp)) : 0, total = ws + vao + larg;
    const x0 = al === 'left' ? o.x : al === 'right' ? o.x - total : o.x - total / 2;
    if (tem) pinta(x0 + ws / 2, o.y, h);
    if (!nome) return;
    const eixo = tem ? 'left' : al, tx = tem || al === 'left' ? x0 + ws + vao : o.x, alt = lin.length * lh1 + (peq ? sp * 1.35 * lp.length : 0); let y = o.y - alt / 2;
    if (peq) lp.forEach((linha) => { r.text(linha, Object.assign({}, op, { x: tx, y: y + sp * 0.6, w: wt, align: eixo, weight: 600, size: sp, ls: sp * 0.07, field: 'igreja', quebra: false })); y += sp * 1.35; });
    lin.forEach((t, i) => r.text(t, Object.assign({}, op, { x: tx, y: y + (i + 0.5) * lh1, align: eixo, size: s1, ls: -0.01 * s1, field: 'igreja', quebra: false, min: 8 })));
  };

  /* assinatura sem símbolo: só o nome da igreja, alinhado com o resto do texto.
     tam: tamanho do nome; em cima, a primeira parte ("Igreja Evangélica") sai menor */
  R.prototype.assina = function (o) {
    const r = this, nome = r.v('igreja'), cor = o.cor || '#fff', al = o.align || 'center', t = o.tam || 34;
    if (!nome || r.nomeAoLado(o)) return;
    const [peq, gr] = parteNome(nome), b = { x: o.x, w: o.w, align: al, upper: true, color: cor, field: 'igreja', shadow: o.shadow };
    if (peq) { // o espaço entre as letras cede antes do tamanho: a linha pequena continua legível
      const s = Math.max(26, t * 0.62), ls = lim((o.w - r.measure(peq.toUpperCase(), { font: 'Montserrat', weight: 600, size: s, ls: 0 })) / peq.length - 0.2, 0.2, t * 0.07);
      r.text(peq, Object.assign({}, b, { y: o.y - t * 0.68, size: s, weight: 600, ls, quebra: false }));
    }
    r.text(gr, Object.assign({}, b, { y: o.y + (peq ? t * 0.36 : 0), size: t, weight: 800, ls: 0, lines: 2, lh: 1.05, cresce: 'baixo' }));
  };

  /* no alto do banner, o nome vai ao lado do selo, na mesma altura */
  R.prototype.nomeAoLado = function (o) {
    if (this.zn !== 'topo' || !this.temSelo() || o.align === 'right') return false;
    const nome = this.v('igreja'); if (!nome) return true;
    const p = this.aoLado(), k = p.k, [peq, gr] = parteNome(nome), f = this.H > 1500 ? 1 : 0.88, t = (46 * f) / k;
    const b = { x: p.x, w: (1036 - p.real) / k, align: 'left', upper: true, color: o.cor || '#fff', field: 'igreja', shadow: o.shadow, font: o.nome || 'Montserrat' };
    if (peq) this.text(peq, Object.assign({}, b, { y: p.y - t * 0.6, size: t * 0.56, weight: 600, ls: t * 0.02, quebra: false }));
    this.text(gr, Object.assign({}, b, { y: p.y + (peq ? t * 0.4 : 0), size: t, weight: o.nome === 'Cinzel' ? 600 : 800, ls: 0, lines: 2, lh: 1.05 }));
    return true;
  };

  /* função (e nome, se ligado) em letra estreita, centralizada */
  H.quem = function (r, id, x, y, w, size, cor) {
    const n = r.v(id + '_name'), f = r.v(id + '_role'), op = { font: 'Barlow Condensed', weight: 700, x, w, color: cor || '#fff' };
    if (n) { r.text(n, Object.assign({}, op, { y: y - size * 0.5, size: size * 1.08, field: id + '_name' })); r.text(f, Object.assign({}, op, { y: y + size * 0.62, size: size * 0.82, upper: true, field: id + '_role' })); } else r.text(f.replace(/\s+/, '\n'), Object.assign({}, op, { y, size, upper: true, lines: 2, lh: 1.08, field: id + '_role' }));
  };
  /* função com linha embaixo para o nome */
  H.rotuloLinha = function (r, id, x, y, w, tam) {
    const n = r.v(id + '_name'), f = r.v(id + '_role');
    if (f) r.text(f, { x: x, y, w, align: 'left', size: (tam || 25) * 1.32, font: 'Barlow Condensed', weight: 700, ls: 0.6, upper: true, color: '#fff', field: id + '_role', min: 18 });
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
    g.font = `600 ${R0 * 0.26}px "Cinzel"`; g.textAlign = 'center'; g.textBaseline = 'middle'; r.fontes.add('normal 600 48px "Cinzel"'); [['N', 0, -1.4], ['L', 1.4, 0.02], ['S', 0, 1.42], ['O', -1.42, 0.02]].forEach(([t, a, b]) => Engine.escreve(g, 'fill', t, a * R0, b * R0)); g.restore();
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
})();
