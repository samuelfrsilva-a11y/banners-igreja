/* Modelos com foto, 21 a 30. Medidas dos exemplos referencias/21.jpeg a 30.jpeg. */
(function () {
  const P = (id, label, name, role, fx) => ({ id, label, name, role, fx: fx || {} });
  const LARGA = { font: 'Montserrat', weight: 800 }, FORTE = 'Anton', ESTREITA = 'Barlow Condensed', sombra = (a, b, y) => ({ c: `rgba(0,0,0,${a})`, b, y: y || 0 });

  /* 21 — Santa Ceia Roxa */
  T({
    id: 'ceia-roxa', name: 'Santa Ceia Vinho', livre: true, cat: ['Santa Ceia'], color: '#8f1d3a', antes: { color: ['#6a2fb0', '#7b3fe0'] }, cena: 'f-ceia-roxa', gente: 'g-ceia-roxa', base: '#3f0b1a',
    z: { topo: [66, 152], titulo: [830, 1625], pe: [1672, 1788] },
    fields: [F.txt('titulo1', 'Primeira linha', 'Santa', 12), F.txt('titulo2', 'Segunda linha', 'Ceia', 12), F.txt('frase1', 'Frase (linha 1)', 'Quem é salvo,', 30), F.txt('frase2', 'Frase (linha 2)', 'não perde a última ceia do ano', 44), F.txt('modo', 'Modalidade', 'Presencial & online', 28), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Ministro (esquerda)', 'Pr. Ricardo', '', { luz: { c: '#d9526e', a: 0.3 } }), P('p2', 'Ministra (direita)', 'Pra. Débora', '', { luz: { c: '#d9526e', a: 0.3 } })],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const pt = r.cor('#3d0716'), pp = '#faf5ee';
      r.fundo({ ay: 0.1 });
      r.zona('topo', () => r.marca({ x: 66, y: 108, h: 88, w: 600, align: 'left', cor: '#fff' }));
      r.zona('gente', () => r.gente(['p1', 'p2']));
      r.rect(r.lin(0, r.H * 0.42, 0, r.H, [U.rgba(r.cor('#25050f'), 0), U.rgba(r.cor('#25050f'), 0.55)]), 0, r.H * 0.42, 1080, r.H * 0.58);
      r.zona('titulo', () => {
        const papel = (pts) => { const g = r.ctx; g.save(); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 20 * r.s; g.shadowOffsetY = 7 * r.s; r.poly(pp, pts); g.restore(); };
        papel([[96, 838], [984, 826], [992, 1108], [88, 1116]]);
        papel([[96, 1132], [992, 1124], [984, 1430], [88, 1422]]);
        r.bloco(r.v('titulo1'), [150, 878, 930, 1066], { font: 'DM Serif Display', color: pt, field: 'titulo1', rot: -0.6 });
        r.bloco(r.v('titulo2'), [150, 1172, 930, 1384], { font: 'DM Serif Display', color: pt, field: 'titulo2', rot: 0.2 });
        const f = { size: 32, weight: 600, ls: 7, upper: true, color: '#fff', fill: pt, padX: 26, h: 50, maxW: 960 };
        r.tag(r.v('frase1'), Object.assign({ x: 540, y: 1520, field: 'frase1' }, f)); r.tag(r.v('frase2'), Object.assign({ x: 540, y: 1586, field: 'frase2' }, f));
      });
      r.zona('pe', () => {
        r.tag(`${r.d.dd} ${r.d.month}`, Object.assign({}, LARGA, { x: 112, y: 1730, align: 'left', size: 50, upper: true, color: '#fff', fill: pt, padX: 24, h: 92, maxW: 500, field: 'data' }));
        const m = [r.time(1), r.v('modo')].filter(Boolean).join('\n');
        r.text(m, { x: 640, y: 1730, w: 400, align: 'left', lines: 2, size: 36, font: ESTREITA, weight: 700, ls: 3, lh: 1.2, upper: true, color: '#fff', field: r.v('modo') ? 'modo' : 'hora' });
      });
    },
  });

  /* 22 — Família Laranja */
  T({
    id: 'familia-laranja', name: 'Família Laranja', livre: true, cat: ['Família', 'Cultos'], color: '#e4541b', antes: { color: '#f26a1b' }, cena: 'f-familia-laranja', gente: 'g-familia-laranja', base: '#3a1a10',
    z: { topo: [198, 288], titulo: [1010, 1470], pe: [1505, 1610], sobe: 0, alto: 330 },
    fields: [F.txt('palavra', 'Palavra do fundo', 'Domingo', 10), F.txt('titulo0', 'Início do título', 'Culto da', 14), F.txt('titulo', 'Palavra principal', 'Família', 10), F.txt('rotulo', 'Rótulo', 'Pastores presidentes', 28), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pastor', 'Pr. Wellington', null, { some: [1080, 1240] }), P('p2', 'Pastora', 'Pra. Tatiane', null, { some: [1080, 1240] })],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const lar = r.cor('#ee5a1d');
      r.fundo({ ay: 0.3 });
      r.zona('topo', () => D.fila(r, [{ t: `${r.d.dd}.`, f: 'data' }, { t: r.d.mon, f: 'data', color: lar }, { t: `.${r.time(1)}`, f: 'hora' }], { x: 545, y: 245, w: 700, size: 84, font: FORTE, weight: 400, color: '#fff', gap: 0 }));
      r.zona('gente', () => {
        [338, 590, 842].forEach((y, i) => r.folha([40, y - 60, 1060, y + 260], () => r.bloco(r.v('palavra'), [90, y, 990, y + 226], { font: FORTE, color: '#fff', field: 'palavra', deco: i > 0 }), { alpha: [0.96, 0.5, 0.22][i] }));
        r.gente(['p2', 'p1']);
      });
      r.rect(r.lin(0, r.H * 0.46, 0, r.H * 0.64, [U.rgba(r.cor('#1d0c07'), 0), U.rgba(r.cor('#1d0c07'), 0.72)]), 0, r.H * 0.46, 1080, r.H * 0.54);
      r.zona('titulo', () => {
        r.bloco(r.v('titulo0'), [240, 1026, 840, 1114], { font: FORTE, color: lar, field: 'titulo0' });
        r.bloco(r.v('titulo'), [120, 1184, 960, 1400], { font: FORTE, color: '#fff', field: 'titulo' });
        const nomes = [r.v('p1_name'), r.v('p2_name')].filter(Boolean).join(' e ');
        r.text(nomes || r.v('rotulo'), { x: 540, y: 1450, w: 760, size: 44, font: ESTREITA, weight: 700, ls: 1.5, upper: true, color: '#fff', field: nomes ? 'p1_name' : 'rotulo' });
      });
      r.zona('pe', () => {
        const e = r.v('endereco');
        r.marca({ x: e ? 84 : 540, y: 1558, h: 100, w: e ? 420 : 800, cor: '#fff', align: e ? 'left' : 'center' });
        if (e) { r.rect('#ffffff', 540, 1526, 2.5, 64); H.pino(r, 580, 1558, 17, '#fff'); r.text(e, { x: 612, y: 1559, w: 400, align: 'left', size: 32, font: ESTREITA, weight: 700, ls: 0.6, upper: true, lines: 2, lh: 1.15, color: '#fff', field: 'endereco' }); }
      });
    },
  });

  /* ano em areia dourada, para a virada */
  function areia(r, b, fn) {
    r.folha(b, fn, { depois: (g) => {
      g.globalCompositeOperation = 'source-atop';
      g.fillStyle = r.lin(b[0], b[1], b[2], b[3], [r.cor('#5e4320'), r.cor('#a87d40'), r.cor('#4d3618'), r.cor('#8f6b34')]); g.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
      const rnd = U.rng(77), cs = ['#f5dca4', '#d9b06a', '#5a3a17', '#fff2cf', '#3a2410'], n = Math.min(26000, ((b[2] - b[0]) * (b[3] - b[1])) / 26);
      for (let i = 0; i < n; i++) { g.globalAlpha = 0.25 + rnd() * 0.6; g.fillStyle = r.cor(cs[i % 5]); const q = 0.7 + rnd() * 1.7; g.fillRect(b[0] + rnd() * (b[2] - b[0]), b[1] + rnd() * (b[3] - b[1]), q, q); }
    } });
  }

  /* 23 — Virada Dourada */
  T({
    id: 'virada-ouro', name: 'Virada Dourada', livre: true, quando: 'virada', hora: '22:00', cat: ['Virada do ano'], color: '#c79a4d', antes: { color: '#d9a640' }, cena: 'f-virada-ouro', gente: 'g-virada-ouro', base: '#0d0a08',
    z: { titulo: [925, 1330], pe: [1520, 1670], sobe: 0, feed: { k: 0.86 }, square: { k: 0.72, gente: [0.68, 0, -78] } },
    fields: [F.txt('ano', 'Ano', '2027', 4), F.txt('titulo0', 'Palavra em cursiva', 'Culto da', 14), F.txt('titulo', 'Palavra principal', 'Virada', 10), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Pessoa 1 (atrás, esquerda)', 'Jorge', ''), P('p2', 'Pessoa 2 (atrás, direita)', 'Mirela', ''), P('p3', 'Pessoa 3 (esquerda)', 'Pr. Dalmo', '', { some: [830, 950] }), P('p4', 'Pessoa 4 (centro)', 'Célia', '', { some: [840, 960] }), P('p5', 'Pessoa 5 (direita)', 'Tiago', '', { some: [840, 960] })],
    oculto: ['p1_name', 'p2_name', 'p3_name', 'p4_name', 'p5_name'],
    draw(r) {
      const cr = r.cor('#f3e2c8'), a = r.v('ano'), H2 = r.H;
      r.bg(r.lin(0, 0, 0, H2, ['#14100c', '#0c0907', '#080605'])); r.glow(540, H2 * 0.3, 700, r.cor('#4a3315'), 0.55); r.noise(0.07, 'overlay');
      const y2 = 1380;
      const st = H2 > 1500, xa = r.temSelo() ? r.aoLado().x : 60; areia(r, [0, 0, 1080, 640], () => r.bloco(st ? a.slice(0, 2) : a, [xa, st ? 70 : 44, 1020, st ? 560 : 410], { font: 'Gloock', color: '#fff', field: 'ano', deco: true, apoio: 'topo' }));
      if (st) areia(r, [300, y2 - 10, 1080, H2], () => r.bloco(a.slice(2), [340, y2 + 40, 1020, H2 - 60], { font: 'Gloock', color: '#fff', align: 'right', field: 'ano', deco: true }));
      r.zona('gente', () => r.gente(['p2', 'p1', 'p3', 'p5', 'p4']));
      r.rect(r.lin(0, H2 * 0.4, 0, H2 * 0.52, ['rgba(12,9,7,0)', 'rgba(12,9,7,.86)']), 0, H2 * 0.4, 1080, H2 * 0.3 - H2 * 0.18 + 1);
      r.rect(r.lin(0, H2 * 0.52, 0, H2 * 0.74, ['rgba(12,9,7,.86)', 'rgba(12,9,7,0)']), 0, H2 * 0.52, 1080, H2 * 0.22);
      r.zona('titulo', () => {
        r.text(a, { x: 84, y: 1016, w: 130, align: 'left', size: 42, font: 'Barlow', weight: 800, color: cr, field: 'ano' });
        const m = r.text(r.v('titulo0'), { x: 640, y: 1000, w: 420, size: 170, font: 'Allura', weight: 400, color: cr, line: { c: cr, w: 2 }, field: 'titulo0', min: 70 });
        const x0 = m ? m.x - m.w / 2 - 24 : 0, x1 = m ? m.x + m.w / 2 + 24 : 0;
        if (m) { if (x0 > 240) r.rect(cr, 206, 1015, x0 - 206, 3); if (x1 < 985) r.rect(cr, x1, 1015, 992 - x1, 3); }
        r.bloco(r.v('titulo'), [82, 1076, 1002, 1262], { font: 'Montserrat', weight: 800, color: cr, field: 'titulo' });
        H.dh(r, 'text', `${r.d.d} de ${r.d.month}`, ', ', r.time(1), { x: 540, y: 1316, w: 920, size: 36, weight: 600, ls: 9, upper: true, color: cr, field: 'data' });
        H.names(r, ['p1', 'p2', 'p3', 'p4', 'p5'], { y: 1372, w: 900, size: 26, ls: 0, color: cr });
      });
      r.zona('pe', () => { const lado = st && r.temSelo(); r.marca({ x: lado ? 84 : 540, y: 1592, h: 122, w: lado ? 340 : 760, align: lado ? 'left' : 'center', cor: '#fff', corSim: r.cor('#e7a53c') }); }); // no status, à esquerda do "27"
    },
  });

  /* 24 — Virada Geométrica */
  T({
    id: 'virada-geo', name: 'Virada Geométrica', livre: true, quando: 'virada', hora: '22:00', cat: ['Virada do ano'], color: '#d9643a', antes: { color: '#e8742a' }, cena: 'f-virada-geo', gente: 'g-virada-geo', base: '#c65a36',
    z: { topo: [84, 332], titulo: [1255, 1670], pe: [1735, 1885], sobe: 0 },
    fields: [F.txt('ano', 'Ano', '2027', 4), F.txt('lema1', 'Lema (esquerda)', 'Novo tempo', 20), F.txt('lema2', 'Lema (direita)', 'Ano de santidade', 24), F.txt('tipo', 'Tipo do evento', 'Culto da virada', 22), F.txt('titulo', 'Palavra principal', 'Virada', 10), F.txt('frase1', 'Frase 1', 'Ano novo', 16), F.txt('frase2', 'Frase 2', 'Vida nova', 16), Object.assign({}, F.ref, { def: 'Isaías 43:19' }), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Pessoa (esquerda)', 'Rute', ''), P('p2', 'Pessoa (direita)', 'Pr. Samuel', '')],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const cr = '#fdeeda', a2 = r.v('ano').slice(-2);
      r.fundo({ ay: 0.2, grao: 0.07 });
      [[0, 0.3], [1, 0.72]].forEach(([a, b]) => r.rect(r.lin(0, a * r.H, 0, b * r.H, [U.rgba(r.cor('#5a1c0c'), 0.62), U.rgba(r.cor('#5a1c0c'), 0)]), 0, Math.min(a, b) * r.H, 1080, Math.abs(b - a) * r.H));
      r.zona('topo', () => {
        const l = { y: 104, w: 330, size: 32, font: 'League Gothic', weight: 400, skew: 10, upper: true, color: cr };
        r.text(r.v('lema1'), Object.assign({ x: r.temSelo() ? r.aoLado().x : 82, align: 'left', field: 'lema1' }, l)); r.text(r.v('lema2'), Object.assign({ x: 1000, align: 'right', field: 'lema2' }, l));
        const t = { y: 213, size: 78, font: 'League Gothic', weight: 400, color: cr, ls: 2 };
        r.text(r.d.dd, Object.assign({ x: 320, w: 160, field: 'data' }, t)); r.text(r.d.mon, Object.assign({ x: 540, w: 200, field: 'data' }, t)); r.text(r.time(1), Object.assign({ x: 756, w: 220, field: 'hora' }, t));
        r.tag(r.v('tipo'), { x: 540, y: 301, size: 30, weight: 600, ls: 5, upper: true, color: cr, stroke: { c: cr, w: 2.5 }, h: 54, r: 27, padX: 34, minW: 470, maxW: 760, field: 'tipo' });
      });
      /* as pessoas terminam na linha do título, em qualquer formato */
      const pt = r.plano && r.plano.titulo, g = r.ctx; g.save(); g.beginPath(); g.rect(0, 0, 1080, pt ? 1240 * pt.k + pt.dy : 1240); g.clip();
      r.zona('gente', () => {
        r.bloco(a2, [60, 392, 1010, 1220], { font: 'Urbanist', weight: 300, noFill: true, line: { c: cr, w: 11 }, field: 'ano', deco: true });
        r.gente(['p2', 'p1']);
      });
      g.restore();
      r.zona('titulo', () => {
        const t = r.v('titulo');
        r.rect(cr, -400, 1236, 1280, 6);
        r.bloco(t, [84, 1306, 730, 1530], { font: FORTE, color: cr, align: 'left', field: 'titulo' });
        r.folha([700, 1262, 1070, 1570], () => r.bloco(a2, [760, 1306, 1004, 1530], { font: FORTE, line: { c: cr, w: 9 }, color: r.cor('#8d3418'), align: 'right', field: 'ano' }), { depois: (g) => { g.globalCompositeOperation = 'source-atop'; g.fillStyle = r.lin(700, 1262, 1070, 1570, [U.rgba(r.cor('#f08a3c'), 0.75), U.rgba(r.cor('#f08a3c'), 0)]); g.globalAlpha = 0.5; g.fillRect(700, 1262, 370, 308); } });
        const w = (s) => { const p = s.split(/\s+/); return [p[0], p.slice(1).join(' ')]; };
        [['frase1', 365], ['frase2', 745]].forEach(([id, x]) => { const [a, b] = w(r.v(id)); D.fila(r, [{ t: a.toUpperCase(), f: id, size: 88 }, { t: b.toUpperCase(), f: id, size: 58, dy: 12 }], { x, y: 1622, w: 340, size: 88, font: 'League Gothic', weight: 400, color: cr, gap: 14 }); });
      });
      r.zona('pe', () => {
        r.text(r.v('ref'), { x: 1010, y: 1810, w: 360, align: 'right', size: 24, weight: 600, upper: true, color: cr, field: 'ref' });
        H.names(r, ['p1', 'p2'], { x: 540, y: 1734, w: 900, size: 26, ls: 0, color: cr });
        r.marca({ x: 70, y: 1812, h: 118, w: 560, align: 'left', cor: cr });
      });
    },
  });

  /* 25 — Virada 2027 (foto do louvor no palco) */
  T({
    id: 'virada-degrade', name: 'Virada no Palco', livre: true, quando: 'virada', hora: '22:00', cat: ['Virada do ano'], color: '#7a4fd0', antes: { color: '#7a3fd0' }, cena: 'f-virada-degrade', gente: 'g-virada-degrade', base: '#1c1420',
    z: { titulo: [858, 1540], pe: [1560, 1832], feed: { k: 0.76, gente: [1, 0, -170] }, square: { k: 0.62, gente: [1, 0, -230] } },
    fields: [F.txt('ano', 'Ano', '2027', 4), F.txt('titulo0', 'Início do título', 'Culto da', 14), F.txt('titulo', 'Palavra principal', 'Virada', 12), F.txt('chamada', 'Chamada', 'Celebre o novo ano conosco!', 40), Object.assign({}, F.verso, { def: 'Consagre ao Senhor tudo o que você faz, e os seus planos serão bem-sucedidos.' }), Object.assign({}, F.ref, { def: 'Provérbios 16:3' }), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Foto do louvor ou do coral', null, null, { grupo: true, some: [760, 985], foto: { fadeB: 0.78, clip: true } })],
    draw(r) {
      const cr = '#fbeee4';
      r.fundo({ ay: 0 });
      r.zona('gente', () => r.person('p1'));
      r.zona('titulo', () => {
        const a = r.v('ano'), b = [18, 872, 1062, 1352], n = [...a].length;
        const cores = [[0, r.cor('#f7a65f')], [0.17, r.cor('#f3c08a')], [0.3, r.cor('#a479e6')], [0.42, r.cor('#f08aa0')], [0.55, r.cor('#f7a96a')], [0.72, r.cor('#ef8fb0')], [0.86, r.cor('#f6b06c')], [1, r.cor('#8f6bf0')]];
        r.folha([0, 820, 1080, 1460], () => {
          /* algarismos grandes, um encostando no outro, com o segundo mais baixo */
          const w = (b[2] - b[0]) / n * 1.1;
          [...a].forEach((ch, i) => { const x = b[0] + i * ((b[2] - b[0] - w) / Math.max(1, n - 1)), d = i % 4 === 1 ? 88 : i % 4 === 3 ? 82 : 0; r.bloco(ch, [x, b[1] + d + (i % 4 === 1 ? 10 : 0), x + w, b[3] - 68 + d], { font: 'Urbanist', weight: 700, color: '#fff', field: 'ano' }); });
        }, { depois: (g) => { g.globalCompositeOperation = 'source-atop'; g.fillStyle = r.lin(0, 1160, 1080, 1010, cores); g.fillRect(0, 820, 1080, 640); g.fillStyle = r.lin(0, 1040, 0, 1420, ['rgba(255,255,255,0)', 'rgba(120,70,180,.28)']); g.fillRect(0, 820, 1080, 640); } });
        r.text(`${r.d.dd}.${r.d.mon}`, { x: 505, y: 890, w: 260, align: 'right', size: 64, font: 'Inter Tight', weight: 600, ls: -1, color: cr, field: 'data', shadow: sombra(0.5, 12) });
        r.text(r.time(1), { x: 520, y: 948, w: 200, align: 'right', size: 36, font: 'Inter Tight', weight: 500, color: cr, field: 'hora', shadow: sombra(0.5, 12) });
        r.text(r.v('chamada'), { x: 392, y: 1130, w: 215, lines: 4, size: 31, font: 'Inter Tight', weight: 500, lh: 1.12, upper: true, color: '#fff', field: 'chamada', shadow: { c: 'rgba(60,20,60,.55)', b: 10 } });
        const w0 = r.v('titulo0').split(/\s+/), l1 = w0.slice(0, -1).join(' ') || w0[0] || '', l2 = w0.length > 1 ? w0[w0.length - 1] : '';
        r.text(l1, { x: 520, y: 1405, w: 500, align: 'left', size: 92, font: 'Inter Tight', weight: 600, ls: -3, upper: true, color: cr, field: 'titulo0' });
        D.fila(r, [{ t: l2.toLowerCase(), f: 'titulo0', size: 54, weight: 400 }, { t: r.v('titulo').toUpperCase(), f: 'titulo', size: 92, weight: 600 }], { x: 505, y: 1487, w: 540, align: 'left', size: 92, font: 'Inter Tight', ls: -3, color: cr, gap: 6 });
      });
      r.zona('pe', () => {
        r.text(r.v('verso'), { x: 150, y: 1636, w: 460, h: 150, align: 'left', lines: 5, size: 29, font: 'Inter Tight', weight: 500, lh: 1.16, upper: true, color: cr, field: 'verso', min: 20 });
        r.text(r.v('ref'), { x: 640, y: 1692, w: 300, align: 'left', size: 24, font: 'Inter Tight', weight: 500, color: cr, field: 'ref' });
        r.marca({ x: 150, y: 1785, h: 96, w: 640, align: 'left', cor: '#fff', corSim: r.cor('#f7a65f') });
      });
    },
  });

  /* 26 — Santa Ceia Verde */
  T({
    id: 'ceia-verde', name: 'Santa Ceia Verde', livre: true, cat: ['Santa Ceia', 'Cultos'], color: '#6d8a1f', antes: { color: '#4b9a2a', palavra: 'Domingo' }, cena: 'f-ceia-verde', extra: 'rasgo', gente: 'g-ceia-verde', base: '#f8f3e2',
    z: { feed: { k: 0.7, topo: [1, 0, 0], gente: [0.8, 40, -210], titulo: [0.8, 0, -138] }, square: { k: 0.6, topo: [0.8, 0, -14], gente: [0.7, 90, -232], titulo: [0.7, 0, -223] }, titulo: [1590, 1850] },
    fields: [F.txt('palavra', 'Linha de cima', 'Domingo de', 16), F.txt('titulo', 'Título', 'Santa Ceia', 16), F.data, F.hora, F.hora2, F.igreja],
    photos: [P('p1', 'Pessoa (esquerda)', 'Pra. Silvia', ''), P('p2', 'Pessoa (direita)', 'Pr. Edson', '')],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const vd = r.cor('#6f8c1e', '#f8f3e2', 3), cr = '#fbf7e8';
      r.fundo({ ay: 1, grao: 0.03 });
      r.zona('topo', () => {
        /* bloco de cor inteiro, com o título completo dentro dele */
        const st = r.H > 1500, s = r.temSelo(), x = 84, L = s ? r.aoLado() : { x, y: 138 }, d = s && st ? 50 : 0;
        r.poly(vd, [[-900, -400], [1980, -400], [1980, st ? 742 + d * 0.4 : 344], [-900, st ? 842 + d * 0.4 : 426]]);
        r.text(r.v('palavra'), { x: L.x, y: st ? L.y : 84, w: s ? 420 : 620, align: 'left', size: st ? 58 : 48, weight: 800, upper: true, ls: 2, color: cr, field: 'palavra' });
        const w = r.v('titulo').trim().split(/\s+/), m = Math.ceil(w.length / 2);
        if (st) [[w.slice(0, m).join(' '), 204 + d * 1.18, 442 + d * 0.72], [w.slice(m).join(' '), 486 + d * 0.62, 724 + d * 0.34]].forEach(([t, a, b]) => r.bloco(t, [x, a, x + (a > 300 && r.time(1) ? 560 : 900), b], { font: FORTE, color: cr, align: 'left', field: 'titulo' }));
        else r.bloco(w.join(' '), [L.x, 138, 996, 340], { font: FORTE, color: cr, align: 'left', field: 'titulo', apoio: 'topo' });
        const hs = [r.time(1), r.mostra('hora2') ? r.time(2) : ''].filter(Boolean).join(st ? '\n' : ' | ');
        r.text(hs, { x: 996, y: st ? 650 : 84, w: 340, align: 'right', lines: st ? 2 : 1, size: st ? 82 : 48, weight: 800, ls: st ? -1.5 : 0, lh: 1.04, color: cr, field: 'hora' });
      });
      r.zona('gente', () => r.gente(['p1', 'p2']));
      if (r.H > 1500) r.rect(r.lin(0, 1430, 0, 1720, ['rgba(34,25,17,0)', 'rgba(34,25,17,.72)']), 0, 1430, 1080, 490);
      const im = r.imagemCena('rasgo'), st = r.H > 1500, alto = st ? 324 : r.H > 1200 ? 365 : 330, borda = st ? 326 : 152, larg = st ? 1600 : 1296, x0 = st ? -300 : -108;
      if (im) { // no feed e no quadrado a faixa de papel é mais alta e recebe a data
        const g = r.ctx, fim = Engine.mk(24, 1), h = fim.getContext('2d'); h.imageSmoothingQuality = 'high'; h.drawImage(im, im.width * 0.55, im.height - 5, im.width * 0.4, 4, 0, 0, 24, 1);
        g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(im, x0, r.H - alto, larg, borda); if (!st) g.drawImage(fim, x0, r.H - alto + borda - 2, larg, alto - borda + 4); g.restore();
      }
      if (r.outraCor()) r.banho(r.cor('#d9501f'), 1 - (r.H > 1500 ? 150 : r.H > 1200 ? 260 : 210) / r.H, 1.1, 0.8);
      r.zona('titulo', () => {
        H.names(r, ['p1', 'p2'], { x: 556, y: 1548, w: 700, size: 30, ls: 0, color: '#fff' });
        r.bloco(`${r.d.dd} ${r.d.month}`, [130, r.H > 1500 ? 1572 : 1604, 950, r.H > 1500 ? 1688 : 1726], { font: FORTE, color: '#fff', field: 'data', shadow: sombra(0.45, 18) });
        r.marca({ x: 545, y: r.H > 1500 ? 1742 : 1790, h: 80, w: 620, cor: '#fff' });
      });
    },
  });

  /* 27 — Santa Ceia Vermelha */
  T({
    id: 'ceia-vermelha', name: 'Santa Ceia Vermelha', livre: true, cat: ['Santa Ceia'], color: '#c9151b', antes: { color: '#e0161b' }, cena: 'f-ceia-vermelha', gente: 'g-ceia-vermelha', base: '#efeeec',
    z: { titulo: [1125, 1735], pe: [1760, 1900], sobe: 60, quem: ['p1', 'p2'] },
    fields: [F.txt('chamada', 'Chamada', 'Última do ano', 24), F.txt('titulo1', 'Primeira linha', 'Santa', 12), F.txt('titulo2', 'Segunda linha', 'Ceia', 10), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Ministro (esquerda)', 'Pr. Mauro', '', { bw: { contrast: 1.15, bright: 1.05 }, outline: { c: '#ffffff', w: 13 }, some: [1085, 1222] }), P('p2', 'Ministro (direita)', 'Pr. Fabiano', '', { bw: { contrast: 1.15, bright: 1.05 }, outline: { c: '#ffffff', w: 13 }, some: [1085, 1222] })],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const v = r.cor('#d3141b'), pt = '#121214';
      r.fundo({ ay: 0.4, grao: 0.03 });
      const st = r.H > 1500, m = r.d.month, xm = r.temSelo() ? r.aoLado(20).x : 54;
      (st ? [60, 322, 584] : r.H > 1200 ? [40, 296] : [32, 270]).forEach((y, i) => r.folha([0, y - 30, 1080, y + 270], () => r.bloco(m, [xm, y, xm > 54 ? 1050 : 1026, y + 232], { font: FORTE, color: v, field: 'data', deco: true }), { alpha: (r.H < 1200 ? [0.5, 0.24] : [1, 0.55, 0.22])[i] }));
      r.zona('gente', () => {
        r.gente(['p2', 'p1']); r.gente(['p2', 'p1'], { outline: null }); // um contorno só em volta dos dois
      });
      r.rect(r.lin(0, r.H * 0.52, 0, r.H * 0.86, [[0, 'rgba(240,239,237,0)'], [0.34, 'rgba(240,239,237,.9)'], [0.6, 'rgba(240,239,237,.7)'], [1, 'rgba(240,239,237,0)']]), 0, r.H * 0.52, 1080, r.H * 0.34);
      r.zona('titulo', () => {
        if (r.H < 1900) r.rect(r.lin(0, 1030, 0, 1620, [[0, 'rgba(238,237,235,0)'], [0.25, 'rgba(238,237,235,.94)'], [0.55, 'rgba(238,237,235,.8)'], [1, 'rgba(238,237,235,0)']]), -400, 1030, 1880, 590);
        const g = r.ctx; g.save(); g.translate(540, 1440); g.rotate((-4.6 * Math.PI) / 180); g.translate(-540, -1440);
        r.text(r.v('chamada'), { x: 545, y: 1172, w: 800, size: 50, weight: 600, ls: 9, upper: true, color: pt, field: 'chamada' });
        r.rect(v, 150, 1222, 780, 262);
        r.bloco(r.v('titulo1'), [190, 1262, 890, 1446], { font: 'Montserrat', weight: 900, color: '#fff', field: 'titulo1' });
        r.bloco(r.v('titulo2'), [170, 1510, 910, 1696], { font: 'Montserrat', weight: 900, color: pt, field: 'titulo2' });
        g.restore();
      });
      r.zona('pe', () => {
        r.marca({ x: 540, y: 1808, h: 106, w: 700, cor: pt, corSim: v });
        H.dh(r, 'text', `${r.d.dd} de ${r.d.month}`, '  •  ', r.time(1), { x: 540, y: 1884, w: 860, size: 32, weight: 600, ls: 6, upper: true, color: pt, field: 'data' });
      });
    },
  });

  /* 28 — Série de Mensagens */
  T({
    id: 'serie', name: 'Série de Mensagens', livre: true, quando: 'qua', cat: ['Congressos', 'Cultos'], color: '#ee4a16', antes: { color: '#f2531d' }, cena: 'f-serie', gente: 'g-serie', base: '#f1efed',
    z: { topo: [152, 214], titulo: [815, 1425], pe: [1445, 1700], quem: ['p1', 'p2', 'p3', 'p4'], sobe: 0 },
    fields: [F.txt('tipo', 'Chamada', 'Série', 12), F.txt('titulo', 'Título da série', 'Renúncia', 12), F.txt('lema', 'Lema', 'Renunciar para seguir', 36), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Pregador 1', 'Pr. Adilson', '', { some: [770, 870] }), P('p2', 'Pregador 2', 'Pr. Vanderlei', '', { some: [770, 870] }), P('p3', 'Pregador 3', 'Pr. Renato', '', { some: [770, 870] }), P('p4', 'Pregador 4', 'Pr. Josemar', '', { some: [770, 870] }), P('p5', 'Pastores (foto do casal)', null, null, { grupo: true, some: [1330, 1430] })],
    oculto: ['p1_name', 'p2_name', 'p3_name', 'p4_name'],
    draw(r) {
      const v = [r.cor('#f4581c'), r.cor('#d9220f')], pt = '#17181a';
      r.fundo({ ay: 0.2, grao: 0.03 });
      r.zona('topo', () => D.fila(r, [{ t: `${r.d.wd}, ${r.d.dd} de ${r.d.month}`.toUpperCase(), f: 'data', weight: 500 }, { t: r.time(1), f: 'hora', weight: 800 }], { x: 550, y: 182, w: 900, size: 42, color: r.cor('#4a130a'), gap: 12, sep: (x) => r.rect(r.cor('#4a130a'), x - 8, 181, 16, 3.5) }));
      r.zona('gente', () => {
        /* faixa de cor inteira atrás dos pregadores */
        const p = r.plano || {}, z = p.gente, y0 = z ? (p.topo.k * 236 + p.topo.dy - z.dy) / z.k : 300, y1 = z ? (p.titulo.k * 806 + p.titulo.dy - z.dy) / z.k : 786, g = r.ctx;
        r.rect(r.lin(0, y0, 1080, y1, v), -600, y0, 2280, y1 - y0);
        g.save(); g.beginPath(); g.rect(-600, -600, 2280, y1 + 600); g.clip(); r.gente(['p2', 'p4', 'p1', 'p3']); g.restore();
      });
      r.zona('titulo', () => {
        H.names(r, ['p1', 'p2', 'p3', 'p4'], { y: 762, w: 940, size: 26, ls: 0, color: '#fff', shadow: sombra(0.7, 12) });
        r.text(r.v('tipo'), { x: 540, y: 828, w: 800, size: 38, weight: 700, ls: 14, upper: true, color: pt, field: 'tipo' });
        r.bloco(r.v('titulo'), [110, 900, 970, 1070], { font: FORTE, color: v[1], field: 'titulo' });
        r.person('p5');
      });
      r.zona('pe', () => {
        r.marca({ x: 540, y: 1532, h: 158, w: 780, cor: pt, corSim: v[0] });
        r.text(r.v('lema'), { x: 540, y: 1664, w: 860, size: 40, weight: 800, upper: true, color: pt, field: 'lema' });
      });
    },
  });

  /* 29 — Oficina de Homens */
  T({
    id: 'oficina', name: 'Oficina', livre: true, quando: 'sab', cat: ['Congressos', 'Família'], color: '#e0301e', antes: { color: '#e5231b' }, cena: 'f-oficina', gente: 'g-oficina', base: '#efeeec',
    z: { topo: [285, 415], titulo: [1005, 1510], pe: [1505, 1630], sobe: 100, feed: { k: 0.88 }, square: { k: 0.74, topo: [0.74, -72, -171] } },
    fields: [F.txt('titulo0', 'Início do título', 'Oficina de', 16), F.txt('titulo', 'Palavra principal', 'Homens', 10), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Participante (esquerda)', 'Mateus', '', { bw: { contrast: 1.25, bright: 1.0 }, some: [990, 1120] }), P('p2', 'Pregador (direita)', 'Pr. Osvaldo', '', { bw: { contrast: 1.25, bright: 1.0 }, some: [990, 1120] })],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const v = [r.cor('#f4562a'), r.cor('#d81f1a')];
      r.fundo({ ay: r.H < 1200 ? 0.27 : 0.4 });
      r.zona('topo', () => {
        const m = { x: 104, w: 380, align: 'left', font: 'Montserrat', weight: 900, ls: -1.5 }, s = r.temSelo() && r.aoLado(), z = r.zt || { k: 1, x: 0 };
        if (s) { const xd = (1080 - r.areaSelo().x - 12 - z.x) / z.k; r.text(`${r.d.dd} ${r.d.month}`, Object.assign({}, m, { x: xd, y: s.y - 62 / z.k, w: 330, align: 'right', size: 42, color: r.cor('#c21a15'), field: 'data' })); r.text(r.time(1), Object.assign({}, m, { x: xd, y: s.y - 62 / z.k + 54, align: 'right', size: 60, color: v[1], field: 'hora' })); return; }
        r.text(`${r.d.dd} ${r.d.month}`, Object.assign({}, m, { x: 92, y: 324, w: 318, size: 42, color: r.cor('#c21a15'), field: 'data' }));
        r.text(r.time(1), Object.assign({}, m, { y: 382, size: 66, color: v[1], field: 'hora' }));
      });
      r.zona('gente', () => r.gente(['p1', 'p2']));
      r.zona('titulo', () => {
        H.names(r, ['p1', 'p2'], { y: 1032, w: 760, size: 26, ls: 0, color: '#fff', shadow: sombra(0.8, 10) });
        const g = r.ctx; g.save(); g.translate(540, 1260); g.rotate((-2.4 * Math.PI) / 180);
        r.bloco(r.v('titulo0'), [-300, -168, 300, -64], { font: FORTE, color: '#fff', field: 'titulo0', shadow: sombra(0.5, 12, 3) });
        r.bloco(r.v('titulo'), [-420, -26, 420, 214], { font: FORTE, grad: v, field: 'titulo', shadow: sombra(0.45, 14, 3) });
        g.restore();
      });
      r.zona('pe', () => { r.rect('#121214', 306, 1504, 478, 128); r.marca({ x: 545, y: 1568, h: 92, w: 430, cor: '#fff', corSim: v[0] }); });
    },
  });

  /* 30 — Domingo na Catedral */
  T({
    id: 'catedral', name: 'Domingo no Templo', livre: true, cat: ['Cultos'], color: '#17a65c', antes: { color: '#1fc46c' }, cena: 'f-catedral', gente: 'g-catedral', base: '#0c1712',
    z: { titulo: [1075, 1455], pe: [1525, 1835], alto: 215 },
    fields: [F.txt('titulo', 'Palavra principal', 'Domingo', 10), F.txt('palavra', 'Palavra gigante do fundo', 'Domingo', 10), F.data, F.hora, F.hora2, F.hora3, F.igreja],
    photos: [P('p1', 'Pessoa (esquerda)', 'Pr. Fernando', '', { bw: { contrast: 1.15, bright: 1.0 }, some: [900, 1010] }), P('p2', 'Pessoa (direita)', 'Priscila', '', { bw: { contrast: 1.15, bright: 1.0 }, some: [930, 1070] })],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const vd = r.cor('#2fe07f'), cr = '#f6efe6';
      r.fundo({ ay: 0 });
      r.zona('gente', () => {
        r.curva(r.v('palavra'), { x0: 110, x1: 970, topo: (t) => 226 + 22 * Math.sin(Math.PI * t) - 8 * t, base: (t) => 456, font: FORTE, color: cr, field: 'palavra' });
        r.gente(['p1', 'p2']);
      });
      r.rect(r.lin(0, r.H * 0.42, 0, r.H * 0.56, [U.rgba(r.cor('#07120c'), 0), U.rgba(r.cor('#07120c'), 0.5)]), 0, r.H * 0.42, 1080, r.H * 0.58);
      r.zona('titulo', () => {
        r.bloco(r.v('titulo'), [100, 1100, 980, 1290], { font: 'DM Serif Display', ls: 0.03, color: cr, field: 'titulo' });
        r.rect(vd, 500, 1348, 80, 5);
        const txt = `${r.d.dd} ${r.d.month}`;
        r.text(txt, { x: 540, y: 1424, w: 800, size: 46, weight: 600, ls: 5, upper: true, color: cr, field: 'data' });
      });
      r.zona('pe', () => {
        const hs = [['hora', 1], ['hora2', 2], ['hora3', 3]].filter(([id]) => r.mostra(id)).map(([id, i]) => ({ t: r.time(i), f: id }));
        if (hs.length) { const w = hs.length * 150 + 30; r.rrect(null, 540 - w / 2, 1534, w, 88, 22, { c: cr, w: 2.5 }); D.fila(r, hs, { x: 540, y: 1578, w: w - 40, size: 42, weight: 500, color: cr, gap: 20, sep: D.traco(r, 1578, vd, 40, 2.5) }); }
        H.names(r, ['p1', 'p2'], { y: 1656, w: 800, size: 28, ls: 0, color: cr });
        r.marca({ x: 540, y: 1760, h: 148, w: 760, cor: cr });
      });
    },
  });
})();
