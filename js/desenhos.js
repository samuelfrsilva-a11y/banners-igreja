/* Peças usadas por vários modelos: linha de data e hora, símbolos e os itens que a pessoa adiciona ao banner. */
(function () {
  const D = {};

  /* ---------- símbolos em uma cor (caixa de 100 por 100) ---------- */
  const SIMB = {
    cruz: { nome: 'Cruz', d: 'M41 4h18v25h24v18H59v49H41V47H17V29h24z' },
    pomba: { nome: 'Pomba', d: 'M97 37c-4-5-9-8-15-8-7 0-12 4-14 10-5-13-17-27-36-33 2 7 4 12 7 16C29 18 18 17 8 20c5 5 9 8 14 11-5 0-10 1-14 4 5 4 10 6 16 8-4 1-7 3-10 6 8 5 18 7 27 5 1 3 3 6 5 8-13 3-27 9-42 22 10 2 19 1 27-2-2 4-3 7-3 11 14-3 25-11 33-22 17-2 27-13 27-27 0-2 0-3-.4-4.600z' },
    chama: { nome: 'Chama', d: 'M53 3c4 17 28 29 28 57 0 20-14 36-31 36S19 82 19 62c0-13 7-22 14-31 1 7 4 11 9 14-3-14 1-30 11-42zM51 56c-7 8-13 13-13 21 0 7 5 12 12 12s13-5 13-13c0-9-9-12-12-20z' },
    coracao: { nome: 'Coração', d: 'M50 92C20 68 7 52 7 34 7 19 18 9 31 9c9 0 16 5 19 12C53 14 60 9 69 9c13 0 24 10 24 25 0 18-13 34-43 58z' },
    livro: { nome: 'Bíblia', d: 'M47 28C36 19 21 16 5 19v61c16-3 31 0 42 9zM53 28c11-9 26-12 42-9v61c-16-3-31 0-42 9z' },
    calice: { nome: 'Cálice', d: 'M17 7h66c1 31-9 48-27 52v22h18v12H26V81h18V59C26 55 16 38 17 7z' },
    nota: { nome: 'Nota', d: 'M34 18 88 7v63c0 9-7 15-16 15s-15-5-15-12 7-13 16-13c2 0 3 0 5 1V31L44 38v42c0 9-7 15-16 15s-15-5-15-12 7-13 16-13c2 0 3 0 5 1z' },
    estrela: { nome: 'Brilho', d: 'M50 2c3 32 16 45 48 48-32 3-45 16-48 48-3-32-16-45-48-48 32-3 45-16 48-48z' },
    folhas: { nome: 'Ramo', d: 'M48 98c-2-30 0-58 6-94 M50 4c9 8 12 17 6 28-9-7-11-17-6-28zM54 36c8-10 18-14 30-11-4 13-16 18-30 11zM51 60c9-10 20-13 32-9-5 12-18 17-32 9zM50 48c-10-9-21-12-33-7 6 12 19 16 33 7zM48 74c-11-9-22-11-34-6 7 12 20 15 34 6zM47 98c0-20 1-40 4-62l3 1c-3 20-4 41-3 61z' },
  };
  Object.keys(SIMB).forEach((k) => { SIMB[k].p = new Path2D(SIMB[k].d); });
  D.SIMB = SIMB;
  D.simbolo = (r, id, x, y, tam, cor, rot) => {
    const g = r.ctx, k = tam / 100;
    g.save(); g.translate(x, y); if (rot) g.rotate((rot * Math.PI) / 180); g.scale(k, k); g.translate(-50, -50);
    g.fillStyle = cor; g.fill(SIMB[id].p, 'evenodd'); g.restore();
  };

  /* ---------- textos em linha: partes com estilos próprios; o que estiver vazio ou escondido some junto com o separador ---------- */
  D.fila = (r, partes, o) => {
    partes = partes.filter((p) => p && p.t && !(p.f && r.off.has(p.f)));
    if (!partes.length) return null;
    const gap = o.gap == null ? 24 : o.gap, ps = o.sep ? gap * 2 : gap;
    const est = (p, k) => Object.assign({}, o, p, { size: (p.size || o.size) * k, ls: (p.ls == null ? o.ls || 0 : p.ls) * k });
    const mede = (k) => partes.map((p) => r.measure(p.t, est(p, k)));
    let k = 1, w = mede(1), total = w.reduce((a, b) => a + b, 0) + ps * (partes.length - 1);
    if (o.w && total > o.w) { k = o.w / total; w = mede(k); total = w.reduce((a, b) => a + b, 0) + ps * k * (partes.length - 1); partes.forEach((p) => p.f && r.confere({ field: p.f, size: p.size || o.size }, (p.size || o.size) * k)); }
    let x = o.align === 'left' ? o.x : o.align === 'right' ? o.x - total : o.x - total / 2;
    const x0 = x;
    partes.forEach((p, i) => {
      if (i && o.sep) o.sep(x - ps * k / 2, k);
      const e = est(p, k);
      r.text(p.t, Object.assign(e, { x, y: o.y + (p.dy || 0) * k, align: 'left', w: undefined, h: undefined, lines: 1, min: e.size, field: p.f, quebra: false, sep: undefined }));
      x += w[i] + ps * k;
    });
    return { x0, x1: x0 + total, k };
  };
  D.traco = (r, y, cor, h, w) => (x, k) => r.line(cor, x, y - (h * k) / 2, x, y + (h * k) / 2, w || 3);
  D.dia = (r) => U.cap(r.d.wd);
  D.dataLonga = (r) => `${r.d.d} de ${r.d.month.toLowerCase()}`;
  D.hora = (r, i) => r.time(i).toLowerCase();

  /* ---------- o que a pessoa adiciona: frase, selo ou símbolo ---------- */
  D.extra = (r, e) => {
    const x = e.x, y = e.y * r.H, n = r.trects.length, g = r.ctx;
    let cx = null;
    if (e.tipo === 'simbolo') { D.simbolo(r, e.sim, x, y, e.tam, e.cor, e.rot); const m = e.tam * 0.52; cx = { x0: x - m, y0: y - m, x1: x + m, y1: y + m }; }
    else if (e.txt) {
      g.save(); g.translate(x, y); g.rotate(((e.rot || 0) * Math.PI) / 180);
      const claro = U.lum(e.cor) > 0.36, op = { x: 0, y: 0, w: 1000, size: e.tam, weight: 800, lh: 1.15, min: 18, quebra: false };
      if (e.tipo === 'selo') r.tag(e.txt, Object.assign(op, { fill: e.cor, color: claro ? '#14201b' : '#ffffff', padX: e.tam * 0.62, h: e.tam * 1.85, r: e.tam, maxW: 1020 }));
      else r.text(e.txt, Object.assign(op, { color: e.cor, lines: 3 }));
      g.restore();
      const t = r.trects.slice(n), f = e.tipo === 'selo' ? e.tam * 0.62 : 0, h = e.tipo === 'selo' ? e.tam * 0.55 : e.tam * 0.12;
      if (t.length) cx = { x0: Math.min(...t.map((k) => k.x0)) - f, y0: Math.min(...t.map((k) => k.y0)) - h, x1: Math.max(...t.map((k) => k.x1)) + f, y1: Math.max(...t.map((k) => k.y1)) + h };
      t.forEach((k) => { k.extra = true; });
    }
    if (cx) r.itens.push(Object.assign({ id: e.id }, cx));
  };

  window.D = D;
})();
