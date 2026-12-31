/* Registro dos modelos, campos padrão e estado inicial */
(function () {
  window.TEMPLATES = [];

  /* campos reutilizáveis (shared = lembrados ao trocar de modelo) */
  const F = {
    igreja: { id: 'igreja', label: 'Nome da igreja', def: 'Igreja Evangélica Assembleia de Deus Maravilha SC', max: 60, shared: true },
    endereco: { id: 'endereco', label: 'Endereço ou local', def: 'Rua da Promessa, 000 - Centro', max: 52, shared: true },
    data: { id: 'data', label: 'Data do evento', type: 'date', def: U.nextSunday(), shared: true },
    hora: { id: 'hora', label: 'Horário', type: 'time', def: '19:30', shared: true },
    hora2: { id: 'hora2', label: '2º horário', type: 'time', def: '20:00', shared: true },
    hora3: { id: 'hora3', label: '3º horário', type: 'time', def: '21:00', shared: true },
    ref: { id: 'ref', label: 'Livro, capítulo e versículo', def: 'Mateus 20:28', max: 34 },
    verso: { id: 'verso', label: 'Texto bíblico', type: 'area', def: 'Bem como o Filho do homem não veio para ser servido, mas para servir, e para dar a sua vida em resgate de muitos.', max: 180 },
    txt: (id, label, def, max, extra) => Object.assign({ id, label, def, max: max || 30 }, extra || {}),
  };

  /* quando: dia em que o culto costuma acontecer ('dom', 'qua', 'natal'...) — define a data sugerida */
  function T(def) {
    def.quando = def.quando || 'dom';
    def.photos = def.photos || [];
    const molde = (window.MOLDES || {})[def.id];
    def.photos.forEach((p) => { p.fx = p.fx || {}; if (molde && molde.p[p.id]) { const [x, y, w, h] = molde.p[p.id].b; p.box = { x, y, w, h }; } });
    def.fields = def.fields || [];
    TEMPLATES.push(def);
  }

  function allFields(tpl) {
    const list = tpl.fields.slice();
    tpl.photos.forEach((p) => {
      if (p.name != null) list.push({ id: p.id + '_name', label: 'Nome de ' + p.label, curto: 'Nome', def: p.name, max: 30, slot: p.id });
      if (p.role != null) list.push({ id: p.id + '_role', label: 'Função de ' + p.label, curto: 'Função', def: p.role, max: 32, slot: p.id });
    });
    return list;
  }

  let phCount = 0;
  function makeState(tpl) {
    const vals = {};
    allFields(tpl).forEach((f) => { vals[f.id] = f.def; });
    if ('data' in vals) vals.data = U.proxima(tpl.quando);
    if ('hora' in vals && tpl.hora) vals.hora = tpl.hora;
    const photos = {};
    tpl.photos.forEach((p) => {
      photos[p.id] = { ver: 1, zoom: 1, dx: 0, dy: 0, flip: false, mode: 'cut', cut: null, full: null, orig: null, hasPhoto: false, busy: false };
    });
    return { vals, color: tpl.color, photos, letra: '', logo: null, oculto: (tpl.oculto || []).slice(), extras: [], cache: new Map() };
  }

  /* ---- ajudantes de desenho usados por vários modelos ---- */

  /* "TEXTO ——— TEXTO" com a linha ocupando o espaço entre os dois */
  function dateRow(r, o) {
    const semL = !o.left || r.off.has(o.fieldL || 'data'), semR = !o.right || r.off.has(o.fieldR || 'hora');
    const base = { font: o.font || 'Anton', weight: o.weight || 400, size: o.size || 70, color: o.color || '#fff', ls: o.ls || 0 };
    const lw = r.measure(o.left, Object.assign({}, base)) + 4;
    const rw = r.measure(o.right, Object.assign({}, base)) + 4;
    const maxL = (o.x1 - o.x0) * 0.6;
    r.text(o.left, Object.assign({}, base, { x: o.x0, y: o.y, w: Math.min(lw, maxL), align: 'left', field: o.fieldL || 'data' }));
    r.text(o.right, Object.assign({}, base, { x: o.x1, y: o.y, w: Math.min(rw, maxL), align: 'right', field: o.fieldR || 'hora' }));
    const a = o.x0 + Math.min(lw, maxL) + 26, b = o.x1 - Math.min(rw, maxL) - 26;
    if (b > a + 20 && !semL && !semR) r.line(o.line || base.color, a, o.y, b, o.y, o.lineW || 3);
  }

  function compass(r, x, y, R, col, a) {
    const g = r.ctx;
    g.save(); g.globalAlpha = a == null ? 1 : a; g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2.5;
    [1, 0.88, 0.62].forEach((k) => { g.beginPath(); g.arc(x, y, R * k, 0, 6.3); g.stroke(); });
    for (let i = 0; i < 72; i++) {
      const an = (i / 72) * 6.2832, l = i % 6 === 0 ? 0.1 : 0.05;
      g.beginPath(); g.moveTo(x + Math.cos(an) * R * 0.88, y + Math.sin(an) * R * 0.88);
      g.lineTo(x + Math.cos(an) * R * (0.88 + l), y + Math.sin(an) * R * (0.88 + l)); g.stroke();
    }
    for (let i = 0; i < 8; i++) {
      const an = (i / 8) * 6.2832 - 1.5708, len = i % 2 === 0 ? 1.12 : 0.62, w = i % 2 === 0 ? 0.1 : 0.07;
      g.beginPath();
      g.moveTo(x + Math.cos(an) * R * len, y + Math.sin(an) * R * len);
      g.lineTo(x + Math.cos(an + 1.5708) * R * w, y + Math.sin(an + 1.5708) * R * w);
      g.lineTo(x, y);
      g.lineTo(x + Math.cos(an - 1.5708) * R * w, y + Math.sin(an - 1.5708) * R * w);
      g.closePath(); g.globalAlpha = (a == null ? 1 : a) * (i % 2 === 0 ? 1 : 0.55); g.fill();
    }
    g.globalAlpha = a == null ? 1 : a;
    g.font = `700 ${R * 0.28}px "Cinzel", serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    Engine.escreve(g, 'fill', 'N', x, y - R * 1.3);
    g.restore();
  }

  /* data e hora na mesma frase: se uma sair do banner, a outra fica sozinha e sem separador sobrando */
  function dh(r, como, data, sep, hora, o) {
    const d = r.off.has('data') ? '' : data, h = hora.replace(/^ E /, '').trim();
    return r[como](d && h ? d + sep + h : d || h, Object.assign({}, o, { field: !d ? (h ? 'hora' : 'data') : !h ? 'data' : o.field }));
  }
  /* "Fulano e Fulana" */
  function casal(r, a, b, o) { r.text([r.v(a), r.v(b)].filter(Boolean).join(' e '), Object.assign({}, o, { field: r.v(a) ? a : b })); }

  const CHROME = [[0, '#ffffff'], [0.34, '#a9bdd6'], [0.5, '#1d2f4e'], [0.52, '#6f8fb8'], [0.78, '#dbe8fa'], [1, '#8fa8c9']];

  /* palavra enorme atrás das pessoas (repetida e recortada pelas bordas) */
  function bigWord(r, word, o) {
    for (let i = 0; i < (o.n || 1); i++) {
      r.text(word, Object.assign({ x: 540, w: o.w || 1200, align: 'center', upper: true, font: o.font || 'Anton', size: o.size, color: o.color, alpha: o.alpha == null ? 1 : o.alpha * (1 - i * 0.45), y: o.y + i * o.size * (o.step || 0.86), min: o.size * 0.5, ls: o.ls || 0, field: o.field }, o.extra || {}));
    }
  }


  /* palavra letra por letra: cada letra pode ter tamanho, fonte, cor e deslocamento próprios */
  function letters(r, word, o, styleFn) {
    word = o.upper === false ? String(word) : String(word).toUpperCase();
    const m = r.text(word, Object.assign({}, o, { dry: true }));
    if (!m) return null;
    let size = m.size;
    const chars = [...word];
    const st = chars.map((ch, i) => Object.assign({ size, font: o.font, weight: o.weight }, styleFn ? styleFn(ch, i, size) || {} : {}));
    const meas = () => chars.map((ch, i) => r.measure(ch, { font: st[i].font, weight: st[i].weight, size: st[i].size, ls: o.ls || 0 }));
    let ws = meas();
    let total = ws.reduce((a, b) => a + b, 0);
    if (o.w && total > o.w) {
      const k = o.w / total;
      st.forEach((s2) => { s2.size *= k; if (s2.dy) s2.dy *= k; });
      size *= k; ws = meas(); total = ws.reduce((a, b) => a + b, 0);
      r.confere(o, size);
    }
    let x = o.align === 'left' ? o.x : o.align === 'right' ? o.x - total : o.x - total / 2;
    const pos = [];
    chars.forEach((ch, i) => { pos.push({ x: x, w: ws[i], cx: x + ws[i] / 2, ch }); x += ws[i]; });
    const draw = (i) => {
      const s2 = st[i];
      if (ch_skip(s2) || chars[i] === ' ') return;
      r.text(chars[i], Object.assign({}, o, s2, { x: pos[i].cx + (s2.dx || 0), y: o.y + (s2.dy || 0), w: undefined, h: undefined, min: s2.size, align: 'center', lines: 1, upper: false, grad: s2.grad, field: undefined, hit: o.field }));
    };
    function ch_skip(s2) { return s2.skip; }
    if (o.grad) {
      const plain = chars.map((c, i) => i).filter((i) => !st[i].color && !st[i].grad);
      r.layer({ x: pos[0].x - 60, y: o.y - size, w: total + 120, h: size * 2 }, () => { plain.forEach((i) => { const s2 = st[i]; if (s2.skip || chars[i] === ' ') return; r.text(chars[i], Object.assign({}, o, s2, { color: '#fff', grad: null, x: pos[i].cx + (s2.dx || 0), y: o.y + (s2.dy || 0), w: undefined, h: undefined, min: s2.size, align: 'center', lines: 1, upper: false, shadow: null, stroke: null, field: undefined, hit: o.field })); }); },
        (g) => { g.globalCompositeOperation = 'source-atop'; g.fillStyle = r.lin(0, o.y - size * 0.5, 0, o.y + size * 0.5, o.grad); g.fillRect(pos[0].x - 60, o.y - size, total + 120, size * 2); });
      chars.forEach((c, i) => { if (!plain.includes(i)) draw(i); });
    } else chars.forEach((c, i) => draw(i));
    return { size, total, pos, x0: pos[0].x };
  }

  function arch(r, x, y, w, h, fill, stroke) {
    const g = r.ctx, rad = w / 2;
    g.save(); g.beginPath();
    g.moveTo(x, y + h); g.lineTo(x, y + rad); g.arc(x + rad, y + rad, rad, Math.PI, 0); g.lineTo(x + w, y + h); g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke.c; g.lineWidth = stroke.w; g.stroke(); }
    g.restore();
  }

  function pin(r, x, y, s, col, hole) {
    const g = r.ctx;
    g.save(); g.fillStyle = col; g.beginPath();
    g.moveTo(x, y + s); g.bezierCurveTo(x - s * 0.9, y - s * 0.1, x - s * 0.55, y - s, x, y - s);
    g.bezierCurveTo(x + s * 0.55, y - s, x + s * 0.9, y - s * 0.1, x, y + s); g.fill();
    g.fillStyle = hole || '#000'; g.beginPath(); g.arc(x, y - s * 0.3, s * 0.28, 0, 6.3); g.fill(); g.restore();
  }

  /* linha com os nomes das pessoas (só aparece se o modelo não tiver outro lugar para eles) */
  /* lista de nomes separados por ponto: usa uma linha e, se a letra encolher demais, reparte em duas ou três parecidas */
  function names(r, ids, o) {
    const list = ids.map((id) => r.v(id + '_name')).filter(Boolean);
    if (!list.length) return;
    const op = Object.assign({ x: 540, w: 940, size: 26, weight: 700, upper: true, ls: 3, color: '#fff', field: ids[0] + '_name', min: 14 }, o);
    const larg = list.map((n) => r.measure(n, op)), sep = r.measure('  •  ', op);
    const soma = (a, b) => larg.slice(a, b).reduce((x, y) => x + y, 0) + sep * (b - a - 1);
    const reparte = (k) => { // melhor divisão em k linhas: a mais larga fica a menor possível
      let melhor = null;
      const tenta = (ini, falta, cortes) => {
        if (falta === 1) { const c = cortes.concat(list.length), m = Math.max(...c.map((f, i) => soma(i ? c[i - 1] : 0, f))); if (!melhor || m < melhor.m) melhor = { m, c }; return; }
        for (let f = ini + 1; f <= list.length - falta + 1; f++) tenta(f, falta - 1, cortes.concat(f));
      };
      tenta(0, k, []);
      return melhor;
    };
    let uso = null;
    for (let k = 1; k <= Math.min(3, list.length); k++) {
      const p = reparte(k), sz = Math.min(op.size * (k === 3 ? 0.9 : 1), (op.size * op.w) / p.m);
      if (!uso || sz > uso.sz + 1) uso = { sz, c: p.c, k };
      if (uso.sz >= op.size * 0.85) break;
    }
    const linhas = uso.c.map((f, i) => list.slice(i ? uso.c[i - 1] : 0, f).join('  •  '));
    r.text(linhas.join('\n'), Object.assign(op, uso.k > 1 ? { lines: uso.k, lh: op.lh || 1.25, size: Math.ceil(uso.sz), min: 14 } : { lines: 1 }));
  }

  /* trechos de cores diferentes na mesma linha */
  function multi(r, parts, o) {
    let size = o.size;
    parts = parts.map((p) => Object.assign({}, p, { t: p.t.trim() })).filter((p) => p.t && !r.off.has(p.field || o.field));
    if (!parts.length) return;
    const gapW = (sz) => r.measure('i', Object.assign({}, o, { size: sz }));
    const meas = (sz) => parts.map((p) => r.measure(p.t, Object.assign({}, o, { size: sz }))).reduce((a, b) => a + b, 0) + gapW(sz) * (parts.length - 1);
    let total = meas(size);
    if (o.w && total > o.w) { size = Math.max(10, Math.floor(size * (o.w / total))); total = meas(size); r.confere(o, size); }
    let x = o.align === 'left' ? o.x : o.align === 'right' ? o.x - total : o.x - total / 2;
    parts.forEach((p) => {
      const w = r.measure(p.t, Object.assign({}, o, { size }));
      r.text(p.t, Object.assign({}, o, { x, y: o.y, size, align: 'left', w: undefined, min: size, color: p.color || o.color, field: undefined, hit: p.field || o.field }));
      x += w + gapW(size);
    });
  }

  window.F = F;
  window.T = T;
  window.allFields = allFields;
  window.makeState = makeState;
  window.H = { dh, casal, dateRow, compass, CHROME, bigWord, letters, arch, pin, multi, names };
})();
