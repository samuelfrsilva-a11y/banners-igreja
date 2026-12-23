/* Modelos com foto, 21 a 30. Medidas dos exemplos referencias/21.jpeg a 30.jpeg. */
(function () {
  const P = (id, label, name, role, fx) => ({ id, label, name, role, fx: fx || {} });
  const LARGA = { font: 'AD Larga', weight: 400 }, sombra = (a, b, y) => ({ c: `rgba(0,0,0,${a})`, b, y: y || 0 });

  /* 21 — Santa Ceia Roxa */
  T({
    id: 'ceia-roxa', name: 'Santa Ceia Roxa', livre: true, cat: ['Santa Ceia'], color: '#6a2fb0', antes: { color: '#7b3fe0' }, cena: 'f-ceia-roxa', gente: 'g-ceia-roxa', base: '#3a1668',
    z: { topo: [66, 152], titulo: [830, 1625], pe: [1672, 1788] },
    fields: [F.txt('titulo1', 'Primeira linha', 'Santa', 12), F.txt('titulo2', 'Segunda linha', 'Ceia', 12), F.txt('frase1', 'Frase (linha 1)', 'Quem é salvo,', 30), F.txt('frase2', 'Frase (linha 2)', 'não perde a última ceia do ano', 44), F.txt('modo', 'Modalidade', 'Presencial & online', 28), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Ministro (esquerda)', 'Pr. Ricardo', '', { luz: { c: '#a04bff', a: 0.45 } }), P('p2', 'Ministra (direita)', 'Pra. Débora', '', { luz: { c: '#a04bff', a: 0.45 } })],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const pt = '#0c0a10', pp = '#f7f5f2';
      r.fundo({ ay: 0.1 });
      r.zona('topo', () => r.marca({ x: 66, y: 108, h: 88, w: 600, align: 'left', cor: '#fff' }));
      r.zona('gente', () => r.gente(['p1', 'p2']));
      r.rect(r.lin(0, r.H * 0.42, 0, r.H, [U.rgba(r.cor('#1c0838'), 0), U.rgba(r.cor('#1c0838'), 0.5)]), 0, r.H * 0.42, 1080, r.H * 0.58);
      r.zona('titulo', () => {
        const papel = (pts) => { const g = r.ctx; g.save(); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 20 * r.s; g.shadowOffsetY = 7 * r.s; r.poly(pp, pts); g.restore(); };
        papel([[150, 846], [902, 828], [912, 1082], [142, 1106]]);
        papel([[84, 1118], [1006, 1096], [996, 1436], [70, 1420]]);
        H.misto(r, r.v('titulo1'), [156, 862, 896, 1074], { font: 'AD Alta', color: pt, field: 'titulo1', rot: -1.4, max: 1.4 }, { letra: 0, font: 'AD Especial', tam: 1.12 });
        H.misto(r, r.v('titulo2'), [96, 1142, 984, 1402], { font: 'AD Cheia', color: pt, field: 'titulo2', rot: -1, max: 1.5, min: 0.7 }, { letra: -1, font: 'Shrikhand', tam: 1.28, dy: 0.06, folga: 0.92 });
        const f = { size: 32, weight: 600, ls: 7, upper: true, color: '#fff', fill: pt, padX: 26, h: 50, maxW: 960 };
        r.tag(r.v('frase1'), Object.assign({ x: 540, y: 1520, field: 'frase1' }, f)); r.tag(r.v('frase2'), Object.assign({ x: 540, y: 1586, field: 'frase2' }, f));
      });
      r.zona('pe', () => {
        r.tag(`${r.d.dd} ${r.d.month}`, Object.assign({}, LARGA, { x: 112, y: 1730, align: 'left', size: 50, upper: true, color: '#fff', fill: pt, padX: 24, h: 92, maxW: 500, field: 'data' }));
        const m = [r.time(1), r.v('modo')].filter(Boolean).join('\n');
        r.text(m, { x: 640, y: 1730, w: 400, align: 'left', lines: 2, size: 32, weight: 500, ls: 7, lh: 1.25, upper: true, color: '#fff', field: r.v('modo') ? 'modo' : 'hora' });
      });
    },
  });

  /* 22 — Família Laranja */
  T({
    id: 'familia-laranja', name: 'Família Laranja', livre: true, cat: ['Família', 'Cultos'], color: '#e4541b', antes: { color: '#f26a1b' }, cena: 'f-familia-laranja', gente: 'g-familia-laranja', base: '#3a1a10',
    z: { topo: [198, 288], titulo: [1025, 1465], pe: [1505, 1610], sobe: 0, alto: 330 },
    fields: [F.txt('palavra', 'Palavra do fundo', 'Domingo', 10), F.txt('titulo0', 'Início do título', 'Culto da', 14), F.txt('titulo', 'Palavra principal', 'Família', 10), F.txt('rotulo', 'Rótulo', 'Pastores presidentes', 28), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pastor', 'Pr. Wellington', null, { some: [1080, 1240] }), P('p2', 'Pastora', 'Pra. Tatiane', null, { some: [1080, 1240] })],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const lar = r.cor('#ee5a1d');
      r.fundo({ ay: 0.3 });
      r.zona('topo', () => D.fila(r, [{ t: `${r.d.dd}.`, f: 'data' }, { t: r.d.mon, f: 'data', color: lar }, { t: `.${r.time(1)}`, f: 'hora' }], { x: 545, y: 245, w: 700, size: 92, font: 'AD Estreita', weight: 400, color: '#fff', gap: 0 }));
      r.zona('gente', () => {
        const pal = r.v('palavra'), fim = pal.length - 1, cur = /[oO]$/.test(pal);
        [348, 572, 796].forEach((y, i) => {
          const b = [106, y, cur ? 742 : 960, y + 178];
          r.folha([40, y - 60, 1060, y + 240], () => {
            r.bloco(cur ? pal.slice(0, fim) : pal, b, { font: 'AD Alta', align: 'left', color: '#fff', field: 'palavra', max: 1.4, deco: i > 0 });
            if (cur) r.text('O', { x: 872, y: y + 82, size: 310, font: 'Great Vibes', weight: 400, color: lar, line: { c: lar, w: 13 }, deco: true });
          }, { blur: 2 + i * 1.2, alpha: 1 - i * 0.26 });
        });
        r.gente(['p2', 'p1']);
      });
      r.rect(r.lin(0, r.H * 0.46, 0, r.H * 0.64, [U.rgba(r.cor('#1d0c07'), 0), U.rgba(r.cor('#1d0c07'), 0.72)]), 0, r.H * 0.46, 1080, r.H * 0.54);
      r.zona('titulo', () => {
        r.bloco(r.v('titulo0'), [156, 1034, 446, 1104], { font: 'AD Estreita', color: '#fff', align: 'left', field: 'titulo0', max: 1.2 });
        const t = r.v('titulo'), k = t.length > 2 ? 1 : 0;
        H.comCursiva(r, t, [156, 1168, 946, 1378], { font: 'AD Alta', color: '#fff', field: 'titulo', max: 1.5, gasto: 0.35 }, { letra: k, font: 'Shrikhand', color: lar, tam: 1.12, minuscula: true, folga: 0.94, dy: 0.05 });
        const nomes = [r.v('p1_name'), r.v('p2_name')].filter(Boolean).join(' e ');
        r.text(nomes || r.v('rotulo'), { x: 540, y: 1438, w: 760, size: 42, font: 'AD Estreita', weight: 400, upper: true, color: '#fff', field: nomes ? 'p1_name' : 'rotulo' });
      });
      r.zona('pe', () => {
        const e = r.v('endereco');
        r.marca({ x: e ? 84 : 540, y: 1558, h: 100, w: e ? 420 : 800, cor: '#fff', align: e ? 'left' : 'center' });
        if (e) { r.rect('#ffffff', 540, 1526, 2.5, 64); H.pino(r, 580, 1558, 17, '#fff'); r.text(e, { x: 612, y: 1559, w: 400, align: 'left', size: 28, font: 'AD Estreita', weight: 400, ls: 0.6, upper: true, lines: 2, lh: 1.15, color: '#fff', field: 'endereco' }); }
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
      const g = r.ctx, y2 = H2 > 1500 ? 1380 : H2 - 330;
      areia(r, [0, 0, 1080, 600], () => r.bloco(a.slice(0, 2), [-30, -90, 1010, 560], { font: 'Gloock', color: '#fff', field: 'ano', max: 1.5, deco: true }));
      areia(r, [300, y2 - 10, 1080, H2], () => r.bloco(a.slice(2), [350, y2 + 10, 1130, Math.max(y2 + 330, H2 + 40)], { font: 'Gloock', color: '#fff', field: 'ano', max: 1.5, deco: true }));
      void g;
      r.zona('gente', () => r.gente(['p2', 'p1', 'p3', 'p5', 'p4']));
      r.rect(r.lin(0, H2 * 0.4, 0, H2 * 0.52, ['rgba(12,9,7,0)', 'rgba(12,9,7,.86)']), 0, H2 * 0.4, 1080, H2 * 0.3 - H2 * 0.18 + 1);
      r.rect(r.lin(0, H2 * 0.52, 0, H2 * 0.74, ['rgba(12,9,7,.86)', 'rgba(12,9,7,0)']), 0, H2 * 0.52, 1080, H2 * 0.22);
      r.zona('titulo', () => {
        r.text(a, { x: 84, y: 1016, w: 130, align: 'left', size: 42, font: 'Barlow', weight: 800, color: cr, field: 'ano' });
        const m = r.text(r.v('titulo0'), { x: 640, y: 1000, w: 420, size: 170, font: 'Allura', weight: 400, color: cr, line: { c: cr, w: 2 }, field: 'titulo0', min: 70 });
        const x0 = m ? m.x - m.w / 2 - 24 : 0, x1 = m ? m.x + m.w / 2 + 24 : 0;
        if (m) { if (x0 > 240) r.rect(cr, 206, 1015, x0 - 206, 3); if (x1 < 985) r.rect(cr, x1, 1015, 992 - x1, 3); }
        r.folha([40, 1040, 1040, 1290], () => r.bloco(r.v('titulo'), [82, 1076, 1002, 1262], { font: 'Montserrat', weight: 800, color: cr, field: 'titulo', max: 1.3 }), { depois: (q) => r.desgaste(q, [40, 1040, 1040, 1290], 0.55, 1.1) });
        H.dh(r, 'text', `${r.d.d} de ${r.d.month}`, ', ', r.time(1), { x: 540, y: 1316, w: 920, size: 36, weight: 600, ls: 9, upper: true, color: cr, field: 'data' });
        H.names(r, ['p1', 'p2', 'p3', 'p4', 'p5'], { y: 1372, w: 900, size: 26, ls: 0, color: cr });
      });
      r.zona('pe', () => r.marca({ x: 540, y: 1592, h: 122, w: 760, cor: '#fff', corSim: r.cor('#e7a53c') }));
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
      r.zona('topo', () => {
        const l = { y: 104, w: 330, size: 32, font: 'League Gothic', weight: 400, skew: 10, upper: true, color: cr };
        r.text(r.v('lema1'), Object.assign({ x: 82, align: 'left', field: 'lema1' }, l)); r.text(r.v('lema2'), Object.assign({ x: 1000, align: 'right', field: 'lema2' }, l));
        const t = { y: 213, size: 78, font: 'League Gothic', weight: 400, color: cr, ls: 2 };
        r.text(r.d.dd, Object.assign({ x: 320, w: 160, field: 'data' }, t)); r.text(r.d.mon, Object.assign({ x: 540, w: 200, field: 'data' }, t)); r.text(r.time(1), Object.assign({ x: 756, w: 220, field: 'hora' }, t));
        r.tag(r.v('tipo'), { x: 540, y: 301, size: 30, weight: 600, ls: 5, upper: true, color: cr, stroke: { c: cr, w: 2.5 }, h: 54, r: 27, padX: 34, minW: 470, maxW: 760, field: 'tipo' });
      });
      /* as pessoas terminam na linha do título, em qualquer formato */
      const pt = r.plano && r.plano.titulo, g = r.ctx; g.save(); g.beginPath(); g.rect(0, 0, 1080, pt ? 1240 * pt.k + pt.dy : 1240); g.clip();
      r.zona('gente', () => {
        r.bloco(a2, [60, 392, 1010, 1220], { font: 'Urbanist', weight: 300, noFill: true, line: { c: cr, w: 13 }, field: 'ano', deco: true, max: 1.6 });
        r.gente(['p2', 'p1']);
      });
      g.restore();
      r.zona('titulo', () => {
        const t = r.v('titulo');
        r.rect(cr, -400, 1236, 1280, 6);
        r.bloco(t, [84, 1292, 700, 1540], { font: 'League Gothic', color: cr, align: 'left', line: { c: cr, w: 5 }, field: 'titulo', max: 1.35 });
        r.folha([700, 1262, 1070, 1570], () => r.bloco(a2, [722, 1292, 1008, 1540], { font: 'AD Alta', line: { c: cr, w: 11 }, color: r.cor('#8d3418'), field: 'ano', max: 1.35 }), { depois: (g) => { g.globalCompositeOperation = 'source-atop'; g.fillStyle = r.lin(700, 1262, 1070, 1570, [U.rgba(r.cor('#f08a3c'), 0.75), U.rgba(r.cor('#f08a3c'), 0)]); g.globalAlpha = 0.5; g.fillRect(700, 1262, 370, 308); } });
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
          [...a].forEach((ch, i) => { const x = b[0] + i * ((b[2] - b[0] - w) / Math.max(1, n - 1)), d = i % 4 === 1 ? 88 : i % 4 === 3 ? 82 : 0; r.bloco(ch, [x, b[1] + d + (i % 4 === 1 ? 10 : 0), x + w, b[3] - 68 + d], { font: 'Urbanist', weight: 700, color: '#fff', field: 'ano', max: 1.5 }); });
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
    id: 'ceia-verde', name: 'Santa Ceia Verde', livre: true, cat: ['Santa Ceia', 'Cultos'], color: '#6d8a1f', antes: { color: '#4b9a2a' }, cena: 'f-ceia-verde', extra: 'rasgo', gente: 'g-ceia-verde', base: '#f8f3e2',
    z: { feed: { k: 0.7, topo: [0.86, 0, -150], gente: [0.8, 40, -210], titulo: [0.8, 0, -138] }, square: { k: 0.6, topo: [0.86, 0, -262], gente: [0.7, 90, -232], titulo: [0.7, 0, -223] }, titulo: [1590, 1850] },
    fields: [F.txt('palavra', 'Palavra em destaque', 'Domingo', 10), F.txt('titulo', 'Faixa repetida', 'Santa Ceia', 16), F.data, F.hora, F.hora2, F.igreja],
    photos: [P('p1', 'Pessoa (esquerda)', 'Pra. Silvia', ''), P('p2', 'Pessoa (direita)', 'Pr. Edson', '')],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const vd = r.cor('#6f8c1e', '#f8f3e2', 3), cr = '#fbf7e8', g = r.ctx, pt = '#1d2110';
      r.fundo({ ay: 1, grao: 0.03 });
      r.zona('topo', () => {
        g.save(); g.translate(540, 300); g.rotate((12 * Math.PI) / 180);
        r.rect(vd, -900, -900, 1800, 1140);
        [-560, -245, 0].forEach((y, i) => { if (i < 2) r.bloco(r.v('palavra'), [-640, y - (i ? 0 : 20), 640, y + (i ? 440 : 275)], { font: 'AD Compacta', color: cr, skew: 8, field: 'palavra', max: 1.35, deco: i === 0 }); });
        const f = r.v('titulo'); if (f) r.text(`${f} ${f} ${f} ${f}`, { x: 0, y: 296, size: 92, font: 'AD Cheia', weight: 400, skew: 8, upper: true, color: vd, field: 'titulo', min: 92, quebra: false, deco: false });
        g.restore();
        const hs = [r.time(1), r.mostra('hora2') ? r.time(2) : ''].filter(Boolean).join('\n');
        r.text(hs, { x: 62, y: 812, w: 260, align: 'left', lines: 2, size: 92, font: 'Montserrat', weight: 800, ls: -2, lh: 0.98, color: pt, field: 'hora' });
      });
      r.zona('gente', () => r.gente(['p1', 'p2']));
      if (r.H > 1500) r.rect(r.lin(0, 1430, 0, 1720, ['rgba(34,25,17,0)', 'rgba(34,25,17,.66)']), 0, 1430, 1080, 490);
      const im = r.imagemCena('rasgo'), alto = r.H > 1500 ? 0 : r.H > 1200 ? 365 : 330;
      if (!alto) r.recorte('rasgo', -108, r.H - 264, 1296);
      else if (im) { // no feed e no quadrado a faixa de papel é mais alta e recebe a data
        const g = r.ctx, fim = Engine.mk(24, 1), h = fim.getContext('2d'); h.imageSmoothingQuality = 'high'; h.drawImage(im, im.width * 0.55, im.height - 5, im.width * 0.4, 4, 0, 0, 24, 1);
        g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(im, -108, r.H - alto, 1296, 152); g.drawImage(fim, -108, r.H - alto + 150, 1296, alto - 148); g.restore();
      }
      if (r.outraCor()) r.banho(r.cor('#d9501f'), 1 - (r.H > 1500 ? 150 : r.H > 1200 ? 260 : 210) / r.H, 1.1, 0.8);
      r.zona('titulo', () => {
        H.names(r, ['p1', 'p2'], { x: 556, y: 1580, w: 700, size: 30, ls: 0, color: '#fff' });
        r.bloco(`${r.d.dd} ${r.d.month}`, [170, 1604, 940, 1734], { font: 'AD Alta', color: '#fff', field: 'data', max: 1.35, shadow: sombra(0.45, 18) });
        r.marca({ x: 545, y: 1790, h: 80, w: 620, cor: '#fff' });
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
      r.zona('gente', () => {
        const m = r.d.month;
        r.bloco(m, [-30, -40, 1110, 505], { font: 'AD Compacta', color: v, field: 'data', deco: true, max: 1.5, min: 0.5 });
        r.folha([0, 530, 1080, 1100], () => r.bloco(m, [-30, 545, 1110, 1090], { font: 'AD Compacta', color: v, deco: true, max: 1.5, min: 0.5 }), { alpha: 0.62, depois: (g) => { g.globalCompositeOperation = 'destination-out'; g.fillStyle = r.lin(0, 700, 0, 1060, ['rgba(0,0,0,0)', '#000']); g.fillRect(0, 530, 1080, 570); } });
        r.gente(['p2', 'p1']); r.gente(['p2', 'p1'], { outline: null }); // um contorno só em volta dos dois
      });
      r.rect(r.lin(0, r.H * 0.52, 0, r.H * 0.64, ['rgba(240,239,237,0)', 'rgba(240,239,237,.92)']), 0, r.H * 0.52, 1080, r.H * 0.12);
      r.zona('titulo', () => {
        if (r.H < 1900) r.rect(r.lin(0, 1030, 0, 1175, ['rgba(238,237,235,0)', 'rgba(238,237,235,.94)']), -400, 1030, 1880, 260);
        const g = r.ctx; g.save(); g.translate(540, 1440); g.rotate((-4.6 * Math.PI) / 180); g.translate(-540, -1440);
        r.text(r.v('chamada'), { x: 545, y: 1172, w: 800, size: 54, font: 'Poppins', weight: 600, ls: 9, upper: true, color: pt, field: 'chamada' });
        r.rect(v, 150, 1222, 780, 262);
        H.misto(r, r.v('titulo1'), [176, 1248, 904, 1460], { font: 'AD Alta', color: '#fff', field: 'titulo1', max: 1.4 }, { letra: 0, font: 'AD Especial', tam: 1.05 });
        H.misto(r, r.v('titulo2'), [188, 1512, 900, 1716], { font: 'AD Cheia', color: pt, field: 'titulo2', max: 1.5, min: 0.7 }, { letra: -1, font: 'Shrikhand', tam: 1.42, minuscula: true, dy: -0.06 });
        g.restore();
      });
      r.zona('pe', () => {
        r.marca({ x: 540, y: 1804, h: 112, w: 700, cor: pt, corSim: v });
        H.dh(r, 'text', `${r.d.dd} de ${r.d.month}`, '  •  ', r.time(1), { x: 540, y: 1884, w: 860, size: 32, weight: 600, ls: 6, upper: true, color: pt, field: 'data' });
      });
    },
  });

  /* 28 — Série de Mensagens */
  T({
    id: 'serie', name: 'Série de Mensagens', livre: true, quando: 'qua', cat: ['Congressos', 'Cultos'], color: '#ee4a16', antes: { color: '#f2531d' }, cena: 'f-serie', gente: 'g-serie', base: '#f1efed',
    z: { topo: [152, 214], titulo: [825, 1425], pe: [1445, 1700], quem: ['p1', 'p2', 'p3', 'p4'], sobe: 0 },
    fields: [F.txt('tipo', 'Chamada', 'Série', 12), F.txt('titulo', 'Título da série', 'Renúncia', 12), F.txt('lema', 'Lema', 'Renunciar para seguir', 36), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Pregador 1', 'Pr. Adilson', '', { some: [770, 870] }), P('p2', 'Pregador 2', 'Pr. Vanderlei', '', { some: [770, 870] }), P('p3', 'Pregador 3', 'Pr. Renato', '', { some: [770, 870] }), P('p4', 'Pregador 4', 'Pr. Josemar', '', { some: [770, 870] }), P('p5', 'Pastores (foto do casal)', null, null, { grupo: true, some: [1330, 1430] })],
    oculto: ['p1_name', 'p2_name', 'p3_name', 'p4_name'],
    draw(r) {
      const v = [r.cor('#f4581c'), r.cor('#d9220f')], pt = '#17181a';
      r.fundo({ ay: 0.2, grao: 0.03 });
      r.zona('topo', () => D.fila(r, [{ t: `${r.d.wd}, ${r.d.dd} de ${r.d.month}`.toUpperCase(), f: 'data', weight: 500 }, { t: r.time(1), f: 'hora', weight: 800 }], { x: 550, y: 182, w: 900, size: 42, color: r.cor('#4a130a'), gap: 12, sep: (x) => r.rect(r.cor('#4a130a'), x - 8, 181, 16, 3.5) }));
      const liso = r.v('titulo').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      r.zona('gente', () => { r.bloco(liso, [-70, r.H < 1200 ? 345 : 236, 1150, 640], { font: 'AD Marcador', color: r.cor('#f2541b'), skew: 3, field: 'titulo', deco: true, max: 1.6, min: 0.6 }); r.gente(['p2', 'p4', 'p1', 'p3']); });
      if (r.H > 1500) r.bloco(liso, [-90, r.H - 170, 1170, r.H + 190], { font: 'AD Marcador', color: r.cor('#f2541b'), skew: 3, field: 'titulo', deco: true, max: 1.6, min: 0.6 });
      r.zona('titulo', () => {
        H.names(r, ['p1', 'p2', 'p3', 'p4'], { y: 812, w: 940, size: 25, ls: 0, color: pt });
        r.bloco(r.v('tipo'), [232, 836, 394, 908], { font: 'AD Alta', color: pt, rot: -4, skew: 6, field: 'tipo', max: 1.4 });
        const g = r.ctx; g.save(); g.translate(540, 1050); g.rotate((-5.5 * Math.PI) / 180);
        r.bloco(r.v('titulo'), [-435, -118, 435, 130], { font: 'AD Pincel', grad: v, skew: 13, line: { c: v[1], w: 13 }, field: 'titulo', max: 1.5, min: 0.7 });
        r.respingos(-440, -140, 880, 300, v[1], 42);
        g.restore();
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
        const m = { x: 104, w: 380, align: 'left', font: 'Montserrat', weight: 900, ls: -1.5 };
        r.text(`${r.d.dd} ${r.d.month}`, Object.assign({}, m, { x: 92, y: 324, w: 318, size: 42, color: v[1], field: 'data' }));
        r.text(r.time(1), Object.assign({}, m, { y: 382, size: 66, color: v[0], field: 'hora' }));
      });
      r.zona('gente', () => r.gente(['p1', 'p2']));
      r.zona('titulo', () => {
        H.names(r, ['p1', 'p2'], { y: 1032, w: 760, size: 26, ls: 0, color: '#fff', shadow: sombra(0.8, 10) });
        const g = r.ctx; g.save(); g.translate(540, 1260); g.rotate((-2.4 * Math.PI) / 180);
        r.bloco(r.v('titulo0'), [-290, -182, 310, -52], { font: 'Sedgwick Ave Display', weight: 400, color: '#fff', line: { c: '#fff', w: 8 }, field: 'titulo0', max: 1.3, shadow: sombra(0.5, 12, 3) });
        r.bloco(r.v('titulo'), [-420, -26, 420, 204], { font: 'Sedgwick Ave Display', weight: 400, grad: v, line: { c: v[1], w: 9 }, field: 'titulo', max: 1.4, shadow: sombra(0.45, 14, 3) });
        r.bloco(r.v('titulo'), [-420, -26, 420, 204], { font: 'Sedgwick Ave Display', weight: 400, grad: v, line: { c: v[0], w: 3 }, max: 1.4, deco: true });
        g.restore();
      });
      r.zona('pe', () => { r.rect('#121214', 306, 1512, 478, 112); r.marca({ x: 545, y: 1568, h: 92, w: 430, cor: '#fff', corSim: v[0] }); });
    },
  });

  /* 30 — Domingo na Catedral */
  T({
    id: 'catedral', name: 'Domingo no Templo', livre: true, cat: ['Cultos'], color: '#17a65c', antes: { color: '#1fc46c' }, cena: 'f-catedral', gente: 'g-catedral', base: '#0c1712',
    z: { titulo: [940, 1500], pe: [1525, 1835], alto: 232 },
    fields: [F.txt('titulo', 'Palavra principal', 'Domingo', 10), F.txt('palavra', 'Palavra gigante do fundo', 'Domingo', 10), F.data, F.hora, F.hora2, F.hora3, F.igreja],
    photos: [P('p1', 'Pessoa (esquerda)', 'Pr. Fernando', '', { bw: { contrast: 1.15, bright: 1.0 }, some: [900, 1010] }), P('p2', 'Pessoa (direita)', 'Priscila', '', { bw: { contrast: 1.15, bright: 1.0 }, some: [930, 1070] })],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const vd = r.cor('#2fe07f'), cr = '#f6efe6';
      r.fundo({ ay: 0 });
      r.zona('gente', () => {
        r.curva(r.v('palavra'), { x0: 205, x1: 985, topo: (t) => 246 + 26 * Math.sin(Math.PI * t) - 10 * t, base: (t) => 560 - 0 * t, font: 'AD Alta', max: 1.5, color: cr, field: 'palavra' });
        r.gente(['p1', 'p2']);
      });
      r.rect(r.lin(0, r.H * 0.42, 0, r.H * 0.56, [U.rgba(r.cor('#07120c'), 0), U.rgba(r.cor('#07120c'), 0.5)]), 0, r.H * 0.42, 1080, r.H * 0.58);
      r.zona('titulo', () => {
        const t = r.v('titulo').toUpperCase(), m = t.length > 5 ? Math.ceil((t.length - 1) * 0.6) : t.length, a = t.slice(1, 1 + (t.length > 5 ? m : t.length)), b = t.length > 5 ? t.slice(1 + m) : '';
        r.text(t.slice(0, 1), { x: 275, y: 1110, w: 560, size: 440, font: 'Great Vibes', weight: 400, color: vd, line: { c: vd, w: 2 }, field: 'titulo', shadow: { c: U.rgba(vd, 0.35), b: 24 } });
        r.bloco(a, [428, 1048, 916, 1212], { font: 'Gloock', color: cr, align: 'left', field: 'titulo', max: 1.3 });
        r.bloco(b, [340, 1238, 772, 1424], { font: 'Gloock', color: cr, align: 'left', field: 'titulo', max: 1.5 });
        const txt = `${r.d.dd} ${r.d.month}`;
        const q = r.text(txt, { x: 130, y: 1470, w: 500, align: 'left', size: 40, weight: 500, ls: 4, upper: true, color: cr, field: 'data' });
        if (q) r.rect(cr, 130 + q.w + 24, 1469, Math.max(0, 860 - (130 + q.w + 24)), 2.5);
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
