/* Modelos com foto, 11 a 20. Medidas dos exemplos referencias/11.jpeg a 20.jpeg. */
(function () {
  const P = (id, label, name, role, fx) => ({ id, label, name, role, fx: fx || {} });
  const LARGA = { font: 'AD Larga', weight: 400 }, sombra = (a, b, y) => ({ c: `rgba(0,0,0,${a})`, b, y: y || 0 });

  /* 11 — Quinta Profética */
  T({
    id: 'quinta', name: 'Quinta Profética', livre: true, quando: 'qui', cat: ['Cultos', 'Círculo de Oração'], color: '#b5651d', antes: { color: '#e07a22' }, cena: 'f-quinta', gente: 'g-quinta', base: '#3a2414',
    z: { feed: { k: 0.8, topo: [0.8, 40, -40], gente: [0.86, -76, -130], titulo: [0.76, 40, -70], pe: [0.8, -100, -190] }, square: { k: 0.66, topo: [0.66, 60, -36], gente: [0.74, -141, -120], titulo: [0.62, 60, -70], pe: [0.68, -172, -200] }, topo: [105, 245] },
    fields: [F.txt('titulo1', 'Título (vertical)', 'Quinta', 10), F.txt('titulo2', 'Subtítulo (vertical)', 'profética', 14), F.txt('conv', 'Texto antes do convidado', 'Com', 10), F.verso, F.data, F.hora, F.igreja],
    photos: [P('p1', 'Pregador', 'Pr. Elias Moura', 'Pastor convidado', { some: [1330, 1500], luz: { c: '#e08a3c', a: 0.4 } })],
    oculto: ['verso', 'p1_name'],
    draw(r) {
      const cr = '#f6e4d0';
      r.fundo({ ay: 0.4 });
      r.zona('topo', () => r.marca({ x: 1012, y: 172, h: 122, w: 420, align: 'right', cor: '#fff' }));
      r.zona('gente', () => r.person('p1'));
      r.zona('titulo', () => {
        const g = r.ctx;
        g.save(); g.translate(792, 1100); g.rotate(-Math.PI / 2);
        r.bloco(r.v('titulo1'), [-505, -122, 495, 122], { font: 'Urbanist', weight: 300, ls: -0.035, color: cr, line: { c: cr, w: 5 }, field: 'titulo1', max: 1.3, min: 0.6 });
        g.restore();
        g.save(); g.translate(1008, 1110); g.rotate(-Math.PI / 2);
        r.text(r.v('titulo2'), { x: 0, y: 0, w: 460, size: 112, font: 'Urbanist', weight: 700, ls: -7, color: cr, field: 'titulo2', min: 50 });
        g.restore();
        g.save(); g.translate(1010, 690); g.rotate(-Math.PI / 2);
        r.text(`${r.v('titulo1')} ${r.v('titulo2')}`, { x: 0, y: 0, w: 380, size: 20, weight: 500, ls: 7, upper: true, color: cr, alpha: 0.8, field: 'titulo2', deco: true, quebra: false });
        g.restore();
      });
      r.zona('pe', () => {
        const op = { x: 160, align: 'left', w: 330, color: cr, font: 'Urbanist', shadow: sombra(0.35, 10) };
        r.text(r.v('conv'), Object.assign({}, op, { y: 1130, size: 34, weight: 300, upper: true, field: 'conv' }));
        const nome = r.v('p1_name');
        r.text((nome || r.v('p1_role')).split(' ').join('\n').replace(/^(Pr\.|Pra\.|Ev\.|Pb\.)\n/, '$1 '), Object.assign({}, op, { y: 1200, size: 50, weight: 300, upper: true, lines: 3, lh: 1.02, field: nome ? 'p1_name' : 'p1_role' }));
        r.text(`${r.d.dd} ${r.d.mon}`, Object.assign({}, op, { y: 1340, size: 60, weight: 300, ls: -1, field: 'data' }));
        if (r.mostra('hora')) { const w = r.measure(r.time(1), { font: 'Urbanist', weight: 300, size: 40 }); r.rrect(null, 152, 1385, w + 44, 58, 29, { c: cr, w: 2.5 }); }
        r.text(r.time(1), Object.assign({}, op, { x: 174, y: 1415, size: 40, weight: 300, field: 'hora' }));
        const v = r.v('verso');
        if (v) r.text(v, { x: 780, y: 1790, w: 430, lines: 5, size: 25, weight: 500, lh: 1.35, color: cr, field: 'verso', shadow: sombra(0.8, 14) });
      });
    },
  });

  /* 12 — Jovens Cursivo */
  T({
    id: 'jovens-cursivo', name: 'Jovens Cursivo', livre: true, quando: 'sab', cat: ['Mocidade'], color: '#4a3a33', antes: { color: '#5a4034' }, cena: 'f-jovens-cursivo', gente: 'g-jovens-cursivo', base: '#d9cfc6',
    z: { topo: [190, 700], pe: [1455, 1785], sobe: 70, folga: { feed: 345, square: 262 }, feed: { k: 0.78 }, square: { k: 0.62 } },
    fields: [F.txt('titulo1', 'Início do título', 'culto com', 14), F.txt('titulo2', 'Palavra principal', 'Jovens', 12), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pregador (centro)', 'Pr. Mateus Lima', 'Pregador', { some: [1190, 1330] }), P('p2', 'Louvor (esquerda)', 'Larissa', 'Louvor', { some: [1130, 1260] }), P('p3', 'Louvor (direita)', 'Caio', 'Louvor', { some: [1130, 1260] })],
    oculto: ['p1_name', 'p2_name', 'p3_name'],
    draw(r) {
      const c = r.cor('#453832', '#e4dcd4', 7);
      r.fundo({ ay: 0.5, grao: 0.04 });
      r.zona('topo', () => {
        const t = r.v('titulo2'), ini = t.slice(0, 1), rest = t.slice(1);
        const m = r.text(ini, { x: 0, y: 0, size: 590, font: 'Yellowtail', weight: 400, dry: true });
        const esp = m ? m.w : 0;
        r.text(ini, { x: 268, y: 452, size: 590, font: 'Yellowtail', weight: 400, color: c, field: 'titulo2', min: 400 });
        r.text(rest, { x: 272 + esp * 0.24, y: 482, w: 1010 - (272 + esp * 0.24), align: 'left', size: 340, font: 'Yellowtail', weight: 400, color: c, field: 'titulo2', min: 90 });
        r.text(r.v('titulo1'), { x: 800, y: 322, w: 440, size: 122, font: 'Yellowtail', weight: 400, color: c, field: 'titulo1', min: 56 });
      });
      r.zona('gente', () => {
        r.gente(['p2', 'p3', 'p1']);
        [['p2', 266, 1248], ['p1', 560, 1310], ['p3', 872, 1248]].forEach(([id, x, y]) => {
          r.tag(r.v(id + '_role'), { x, y, size: 34, weight: 700, upper: true, color: '#fff', fill: c, padX: 30, h: 58, maxW: 330, field: id + '_role' });
          r.text(r.v(id + '_name'), { x, y: y + 52, w: 300, size: 28, weight: 700, color: c, field: id + '_name' });
        });
      });
      r.zona('pe', () => {
        H.dh(r, 'tag', `${r.d.wd}, ${r.d.d} de ${r.d.month}`, ' - ', r.time(1), { x: 540, y: 1496, size: 38, weight: 700, upper: true, color: '#fff', fill: c, padX: 44, h: 68, minW: 784, maxW: 940, field: 'data' });
        r.marca({ x: 540, y: 1645, h: 140, w: 720, cor: c, corSim: c });
        r.text(r.v('endereco'), { x: 540, y: 1764, w: 760, size: 29, weight: 600, upper: true, color: c, field: 'endereco' });
      });
    },
  });

  /* 13 — Holofotes */
  T({
    id: 'holofotes', name: 'Holofotes', livre: true, quando: 'sab', cat: ['Mocidade'], color: '#f07c10', cena: 'f-holofotes', gente: 'g-holofotes', base: '#1b1b1c',
    z: { topo: [325, 582], titulo: [1070, 1490], pe: [1510, 1700], sobe: 0 },
    fields: [F.txt('titulo1', 'Início do título', 'Culto dos', 14), F.txt('titulo2', 'Palavra principal', 'Jovens', 12), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pregador', 'Pr. André Dias', 'Pregação', { some: [1090, 1230] }), P('p2', 'Louvor', 'Juliana', 'Louvor', { some: [1090, 1240] })],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const lar = r.cor('#f58213'), cr = '#fbeedd';
      r.fundo({ ay: 0.25, grao: 0.03 });
      r.zona('topo', () => {
        H.dh(r, 'tag', `${r.d.dd}.${r.d.mm} | ${r.d.wd}`, ' - ', r.time(1), { x: 540, y: 355, size: 38, font: 'AD Estreita', weight: 400, color: lar, fill: 'rgba(24,24,25,.82)', padX: 44, h: 54, minW: 520, maxW: 760, field: 'data' });
        const l = [['p1', lar], ['p2', cr]].map(([id, c]) => ({ t: r.v(id + '_name') || r.v(id + '_role'), f: r.v(id + '_name') ? id + '_name' : id + '_role', color: c })).filter((p) => p.t);
        if (l.length) { r.rrect('rgba(24,24,25,.86)', 528, 524, 384, 52, 4); D.fila(r, l, { x: 720, y: 550, w: 350, size: 36, font: 'AD Estreita', weight: 400, upper: true, gap: 34 }); }
      });
      r.zona('gente', () => {
        const t = r.v('titulo2');
        r.folha([160, 530, 720, 1110], () => { for (let i = 0; i < 5; i++) r.bloco(t, [190, 552 + i * 108, 474, 552 + i * 108 + 96], { font: 'AD Alta', align: 'left', color: '#ffffff', deco: true, max: 1.1, alpha: 1 - i * 0.16 }); }, { alpha: 0.3 });
        r.gente(['p2', 'p1']);
      });
      r.rect(r.lin(0, r.H * 0.5, 0, r.H * 0.68, ['rgba(16,16,17,0)', 'rgba(16,16,17,.55)']), 0, r.H * 0.5, 1080, r.H * 0.5);
      r.zona('titulo', () => {
        r.bloco(r.v('titulo1'), [280, 1078, 806, 1196], { font: 'AD Alta', color: cr, field: 'titulo1', max: 1.35 });
        H.comCursiva(r, r.v('titulo2'), [188, 1222, 912, 1464], { font: 'AD Alta', color: lar, field: 'titulo2', max: 1.35 }, { letra: 1, font: 'Great Vibes', color: cr, tam: 1.24, line: 5, dy: 0.03, folga: 0.62, borda: { c: '#171718', w: 9 } });
      });
      r.zona('pe', () => {
        r.marca({ x: 540, y: 1572, h: 122, w: 700, cor: '#fff', corSim: lar });
        r.text(r.v('endereco'), { x: 540, y: 1674, w: 760, size: 28, weight: 600, upper: true, color: '#fff', field: 'endereco' });
      });
    },
  });

  /* 14 — Start */
  T({
    id: 'start', name: 'Start', livre: true, quando: 'sab', cat: ['Mocidade'], color: '#f0a81c', antes: { color: '#f5b11b' }, cena: 'f-start', gente: 'g-start', base: '#efeeec',
    z: { topo: [140, 712], feed: { k: 0.8, topo: [0.8, 0, -52], gente: [1, 0, -205], esq: [0.86, -46, -170], dir: [0.86, 48, -170] }, square: { k: 0.62, topo: [0.62, 0, -30], gente: [0.999, 0, -290], esq: [0.86, -46, -250], dir: [0.86, 48, -250] } },
    fields: [F.txt('titulo', 'Título', 'Start', 8), F.txt('tipo', 'Tipo do evento', 'Culto jovem', 18), F.txt('rotulo', 'Rótulo do convidado', 'Palavra', 14), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Pregador', 'Pr. Thiago Nascimento', 'Pastor convidado', { bw: { contrast: 1.2, bright: 1.02 }, outline: { c: '#f0a81c', w: 24 } })],
    oculto: ['p1_name'],
    draw(r) {
      const am = r.cor('#f0a81c'), pt = '#111214';
      r.fundo({ ay: 0.1, grao: 0.04 });
      r.zona('topo', () => {
        const t = r.v('titulo').toUpperCase(), n = t.length;
        /* letras gordas de tamanhos diferentes, a última na cor do modelo */
        const est = [[1.42, 0.02], [0.92, 0.14], [0.7, 0.21], [0.96, 0.12], [1.18, -0.06], [0.9, 0.12], [1.05, 0.04], [1.2, -0.04]];
        H.letters(r, t, { x: 540, y: 520, w: 1040, size: 400, font: 'Bagel Fat One', weight: 400, color: pt, field: 'titulo', ls: -10, min: 120 }, (ch, i, sz) => ({ size: sz * est[i % 8][0], dy: sz * est[i % 8][1] * 0.9, color: i === n - 1 && n > 1 ? am : pt }));
        r.text(r.v('tipo'), { x: 560, y: 336, w: 420, size: 48, font: 'AD Estreita', weight: 400, upper: true, ls: 3, color: pt, field: 'tipo' });
        r.marca({ x: 1046, y: 205, h: 120, w: 420, align: 'right', cor: pt });
      });
      r.zona('gente', () => r.person('p1', { fx: { outline: { c: am, w: 24 } } }));
      r.zona('esq', () => {
        r.bloco(`${r.d.dd}/${r.d.mm}`, [40, 856, 236, 926], { font: 'AD Compacta', align: 'left', color: pt, field: 'data', max: 1.6 });
        if (r.mostra('hora')) r.rrect(pt, 40, 944, 190, 88, 12);
        r.bloco(r.time(1), [58, 958, 212, 1018], { font: 'AD Compacta', color: '#fff', field: 'hora', max: 1.6 });
      });
      r.zona('dir', () => {
        H.seta(r, 880, 872, 1, pt);
        r.text(r.v('rotulo'), { x: 774, y: 1056, w: 280, align: 'left', size: 50, font: 'League Gothic', weight: 400, upper: true, color: pt, field: 'rotulo' });
        const nm = r.v('p1_name') || r.v('p1_role');
        r.text(nm, { x: 770, y: 1142, w: 290, align: 'left', size: 58, font: 'AD Estreita', weight: 400, upper: true, lines: 2, lh: 1.02, color: pt, field: r.v('p1_name') ? 'p1_name' : 'p1_role', min: 34 });
      });
    },
  });

  /* 15 — Chamas */
  T({
    id: 'chamas', name: 'Chamas', livre: true, quando: 'sab', cat: ['Mocidade'], color: '#128a7f', antes: { color: '#16988a' }, cena: 'f-chamas', gente: 'g-chamas', base: '#138378',
    z: { topo: [218, 356], titulo: [1030, 1512], pe: [1550, 1795] },
    fields: [F.txt('titulo1', 'Etiqueta vertical', 'Culto de', 12), F.txt('titulo2', 'Palavra principal', 'Jovens', 10), F.txt('palavra', 'Palavra na borda', 'Mocidade', 14), F.txt('tema', 'Tema', 'Além da aparência, profundidade.', 60), Object.assign({}, F.ref, { def: 'Mateus 7:24-27' }), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Preletor (alto, esquerda)', 'Pr. Lucas', 'Preletor'), P('p2', 'Cantora (alto, direita)', 'Bruna', 'Cantora'), P('p3', 'Dirigente (1º)', 'Aline', 'Dirigentes', { some: [960, 1070] }), P('p4', 'Dirigente (2º)', 'Jonas', '', { some: [960, 1070] }), P('p5', 'Coordenação (3º)', 'Vitor', 'Coordenação', { some: [960, 1070] }), P('p6', 'Coordenação (4º)', 'Marina', '', { some: [960, 1070] })],
    oculto: ['p1_name', 'p2_name', 'p3_name', 'p4_name', 'p5_name', 'p6_name'],
    draw(r) {
      const lar = r.cor('#f2933c'), g = r.ctx;
      r.fundo({ ay: 0.2 });
      const pal = r.v('palavra');
      [[52, -1], [1028, 1]].forEach(([x, s], i) => { g.save(); g.translate(x, r.H * 0.44); g.rotate((s * Math.PI) / 2); r.bloco(pal, [-r.H * 0.36, -50, r.H * 0.36, 62], { font: 'AD Larga', color: r.cor('#5fe0cf'), alpha: 0.5, field: 'palavra', deco: !!i, max: 1.25 }); g.restore(); });
      r.zona('topo', () => H.dh(r, 'tag', `${r.d.d} ${r.d.mon}.`, ' - ', r.time(1), { x: 542, y: 286, rot: -4, size: 78, font: 'AD Cheia', weight: 400, color: '#fff', fill: lar, padX: 34, h: 104, maxW: 760, field: 'data' }));
      r.zona('gente', () => {
        r.gente(['p2', 'p1', 'p3', 'p6', 'p4', 'p5']);
        [['p1', 886, 436, 'left'], ['p2', 886, 528, 'left']].forEach(([id, x, y]) => H.rotuloLinha(r, id, x, y, 170));
      });
      r.zona('titulo', () => {
        r.rect(lar, 272, 1044, 60, 292);
        g.save(); g.translate(302, 1190); g.rotate(-Math.PI / 2); r.bloco(r.v('titulo1'), [-132, -18, 132, 18], { font: 'AD Cheia', color: '#fff', field: 'titulo1', max: 1.2 }); g.restore();
        const t = r.v('titulo2').toUpperCase(), m = t.length > 5 ? Math.ceil(t.length / 2) : t.length, a = t.slice(0, m), b = t.slice(m);
        r.chama(596, 1366, 330, 460, 0.95);
        r.bloco(a, [350, 1050, 846, 1178], { font: 'AD Larga', color: '#fff', field: 'titulo2', max: 1.4 });
        r.bloco(b, [350, 1204, 846, 1332], { font: 'AD Larga', color: '#fff', field: 'titulo2', max: 1.4 });
        [['p3', 1110], ['p5', 1204]].forEach(([id, y]) => H.rotuloLinha(r, id, 112, y, 156, 23));
        const tem = r.v('tema'), ref = r.v('ref');
        if (tem) r.text('Tema:', { x: 540, y: 1386, w: 400, size: 25, weight: 600, ls: 16, upper: true, color: '#fff', field: 'tema' });
        if (tem || ref) { g.save(); g.translate(540, 1456); g.rotate((-1.5 * Math.PI) / 180); r.rect(lar, -372, -52, 744, 104); r.text([tem, ref].filter(Boolean).join('\n'), { x: 0, y: 0, w: 700, h: 92, size: 33, font: 'AD Cheia', weight: 400, upper: true, lines: 3, lh: 1.16, color: '#fff', field: 'tema', min: 20 }); g.restore(); }
      });
      r.zona('pe', () => {
        r.marca({ x: 540, y: 1640, h: 150, w: 760, cor: '#fff', corSim: '#fff' });
        r.text(r.v('endereco'), { x: 540, y: 1766, w: 800, size: 32, weight: 800, upper: true, color: '#fff', field: 'endereco' });
      });
    },
  });

  /* 16 — Transborde */
  T({
    id: 'transborde', name: 'Transborde', livre: true, cat: ['Cultos', 'Círculo de Oração'], color: '#0f56d8', antes: { color: '#1f5ae0' }, cena: 'f-transborde', gente: 'g-transborde', base: '#0b3fae',
    z: { titulo: [950, 1505], pe: [1530, 1760], feed: { topo: [0.86, 0, -186] }, square: { topo: [0.74, -20, -180] } },
    fields: [F.txt('titulo1', 'Primeira linha', 'Domingo', 10), F.txt('titulo2', 'Segunda linha', 'Profético', 12), F.txt('frase', 'Frase em letra cursiva', 'Você vai transbordar!', 34), F.txt('rotulo', 'Rótulo do pregador', 'Pregação', 14), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pregador / ministrante', 'Pr. Henrique Salles', '', { some: [850, 1000], luz: { c: '#2f78ff', a: 0.4 } })],
    oculto: ['p1_name'],
    draw(r) {
      const esc = r.cor('#07133f');
      r.fundo({ ay: 0.1 });
      r.zona('gente', () => r.person('p1'));
      r.zona('topo', () => {
        r.bloco(`${r.d.dd}/${r.d.mm}`, [150, 282, 308, 350], { font: 'AD Compacta', align: 'left', color: '#fff', field: 'data', max: 1.6 });
        r.bloco(r.time(1).replace('H', 'h'), [150, 368, 308, 430], { font: 'AD Compacta', align: 'left', color: r.cor('#a9cbff'), field: 'hora', max: 1.6, upper: false });
      });
      r.zona('titulo', () => {
        r.text(r.v('p1_name') || r.v('rotulo'), { x: 990, y: 884, w: 440, align: 'right', size: 38, weight: 800, upper: true, color: '#fff', field: r.v('p1_name') ? 'p1_name' : 'rotulo', shadow: sombra(0.35, 12) });
        const luz = { c: r.cor('#58a6ff'), b: 46 };
        [['titulo1', 960, 1218], ['titulo2', 1252, 1500]].forEach(([id, a, b]) => { r.bloco(r.v(id), [140, a, 966, b], { font: 'AD Compacta', color: '#fff', field: id, max: 1.4, shadow: luz }); r.bloco(r.v(id), [140, a, 966, b], { font: 'AD Compacta', color: '#fff', field: id, max: 1.4, deco: true }); });
        const p = r.v('frase').split(/\s+/), m = Math.max(1, p.length - 1), a = p.slice(0, m).join(' '), b = p.slice(m).join(' ');
        const op = { size: 184, font: 'Oooh Baby', weight: 400, color: esc, line: { c: esc, w: 4 }, field: 'frase', min: 80 };
        r.text(a, Object.assign({}, op, { x: 600, y: 1100, w: 520 })); r.text(b, Object.assign({}, op, { x: 566, y: 1392, w: 660 }));
      });
      r.zona('pe', () => {
        r.marca({ x: 540, y: 1596, h: 140, w: 760, cor: '#fff' });
        r.text(r.v('endereco'), { x: 540, y: 1727, w: 860, size: 36, weight: 500, upper: true, color: '#fff', field: 'endereco' });
      });
    },
  });

  /* 17 — Família Azul */
  T({
    id: 'familia-azul', name: 'Família Azul', livre: true, cat: ['Família', 'Cultos'], color: '#2b7de9', antes: { color: '#2f7df0' }, cena: 'f-familia-azul', gente: 'g-familia-azul', base: '#0c1424',
    z: { topo: [225, 330], titulo: [1045, 1520], pe: [1540, 1660], sobe: 0, alto: 426 },
    fields: [F.txt('palavra', 'Palavra grande do fundo', 'Domingo', 10), F.txt('titulo0', 'Início do título', 'Culto da', 14), F.txt('titulo', 'Palavra principal', 'Família', 10), F.txt('rotulo', 'Rótulo', 'Pastores presidentes', 28), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pastora', 'Pra. Ester', null, { some: [1010, 1160] }), P('p2', 'Pastor', 'Pr. Isaías', null, { some: [1010, 1160] })],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const az = r.cor('#1f8bff');
      r.fundo({ ay: 0.3 });
      r.zona('topo', () => {
        D.fila(r, [{ t: `${r.d.d} DE`, f: 'data' }, { t: r.d.month, f: 'data', color: r.cor('#3f9bff') }, { t: r.time(1), f: 'hora' }], { x: 540, y: 252, w: 860, size: 54, weight: 700, color: '#fff', gap: 14 });
        const nomes = [r.v('p1_name'), r.v('p2_name')].filter(Boolean).join(' e ');
        r.text(nomes || r.v('rotulo'), { x: 540, y: 308, w: 800, size: 26, weight: 500, ls: 6, upper: true, color: '#fff', field: nomes ? 'p1_name' : 'rotulo' });
      });
      r.zona('gente', () => {
        const pal = r.v('palavra');
        r.glow(560, 600, 520, r.cor('#1f6dff'), 0.5);
        r.bloco(pal, [205, 438, 882, 690], { font: 'AD Alta', color: '#fff', field: 'palavra', max: 1.45, shadow: { c: az, b: 44 } });
        r.folha([170, 400, 920, 730], () => r.bloco(pal, [205, 438, 882, 690], { font: 'AD Alta', color: '#fff', deco: true, max: 1.45 }), { depois: (g) => r.desgaste(g, [170, 400, 920, 730], 0.5, 1.5) });
        r.gente(['p1', 'p2']);
      });
      r.rect(r.lin(0, r.H * 0.46, 0, r.H * 0.66, [U.rgba(r.cor('#070d1a'), 0), U.rgba(r.cor('#070d1a'), 0.72)]), 0, r.H * 0.46, 1080, r.H * 0.54);
      r.zona('titulo', () => {
        const w = r.v('titulo0').trim().split(/\s+/), a = w[0] || '', b = w.slice(1).join(' ');
        H.comCursiva(r, a, [255, 1052, b ? 690 : 850, 1232], { font: 'AD Alta', color: '#fff', field: 'titulo0', align: 'left', max: 1.4 }, { letra: -1, font: 'Great Vibes', color: az, tam: 1.3, line: 4, dy: 0.04, borda: { c: r.cor('#0a1222'), w: 6 }, folga: 0.72 });
        r.bloco(b, [716, 1052, 846, 1232], { font: 'AD Alta', color: az, field: 'titulo0', align: 'right', max: 1.4 });
        const t = r.v('titulo');
        r.folha([330, 1200, 880, 1510], () => r.bloco(t.slice(1), [386, 1268, 846, 1488], { font: 'AD Alta', color: '#fff', field: 'titulo', align: 'left', max: 1.4 }), { depois: (g) => r.desgaste(g, [330, 1200, 880, 1510], 0.4, 1.6) });
        r.text(t.slice(0, 1), { x: 322, y: 1392, w: 400, size: 280, font: 'Great Vibes', weight: 400, color: az, line: { c: az, w: 11 }, field: 'titulo' });
      });
      r.zona('pe', () => {
        const e = r.v('endereco');
        r.marca({ x: e ? 90 : 540, y: 1602, h: 104, w: e ? 430 : 800, cor: '#fff', align: e ? 'left' : 'center' });
        if (e) { r.rect('#ffffff', 556, 1570, 2.5, 64); H.pino(r, 594, 1602, 17, '#fff'); r.text(e, { x: 626, y: 1603, w: 400, align: 'left', size: 26, font: 'AD Estreita', weight: 400, ls: 0.6, upper: true, lines: 2, lh: 1.15, color: '#fff', field: 'endereco' }); }
      });
    },
  });

  /* 18 — Jovens Branco */
  T({
    id: 'jovens-branco', name: 'Jovens Branco', livre: true, quando: 'sab', cat: ['Mocidade'], color: '#c91f16', antes: { color: '#d42b2b' }, cena: 'f-jovens-branco', gente: 'g-jovens-branco', base: '#ffffff',
    z: { topo: [198, 278], titulo: [1000, 1290], pe: [1320, 1870], quem: ['p1', 'p2'], alto: 330, folga: { feed: 250, square: 210 }, feed: { k: 0.72 }, square: { k: 0.57 } },
    fields: [F.txt('rotulo0', 'Chamada do topo', 'Hoje às', 12), F.txt('palavra', 'Palavra principal', 'Jovens', 10), F.txt('titulo0', 'Texto dentro do "O"', 'Culto de', 9), F.txt('rotulo', 'Rótulo dos pastores', 'Pastores presidentes', 26), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Preletor (esquerda)', 'Pr. Rodrigo', 'Preletor', { some: [900, 1005] }), P('p2', 'Direção (direita)', 'Felipe', 'Direção', { some: [900, 1005] }), P('p3', 'Pastores (foto do casal)', null, null, { grupo: true, some: [1770, 1870] })],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const v = r.cor('#a5160f', '#ffffff', 6), esc = r.cor('#5e0806');
      r.fundo({ ay: 0.2, grao: 0.025 });
      r.zona('topo', () => { const h = r.time(1), t = [h ? r.v('rotulo0') : r.v('rotulo0').replace(/\s+(às|as|a partir das)$/i, ''), h].filter(Boolean).join(' '); r.tag(t, { x: 547, y: 239, size: 52, font: 'AD Estreita', weight: 400, upper: true, color: v, stroke: { c: v, w: 5 }, padX: 22, h: 70, maxW: 760, field: r.v('rotulo0') ? 'rotulo0' : 'hora' }); });
      r.zona('gente', () => {
        r.bloco(r.v('palavra'), [122, 318, 932, 960], { font: 'AD Compacta', noFill: true, line: { c: r.cor('#f08f9b'), w: 8 }, field: 'palavra', max: 1.2, deco: true });
        r.gente(['p2', 'p1']);
        const op = { size: 37, font: 'AD Estreita', weight: 400, upper: true, color: v, y: 931 };
        ['p1', 'p2'].forEach((id, i) => { const n = r.v(id + '_name'); const t = n || r.v(id + '_role'), x = i ? 760 : 386; if (!t) return; const w = Math.min(300, r.measure(t.toUpperCase(), op) + 4), m = w / 2 + 24; r.poly('#ffffff', [[x - m + 5, 904], [x + m + 5, 904], [x + m - 5, 958], [x - m - 5, 958]]); r.text(t, Object.assign({ x, w, field: n ? id + '_name' : id + '_role' }, op)); });
      });
      r.zona('titulo', () => H.jovens(r, r.v('palavra'), [116, 1026, 996, 1272], esc, v, r.cor('#ee6a24'), r.v('titulo0')));
      r.zona('pe', () => {
        r.person('p3');
        r.text(r.v('rotulo'), { x: 56, y: 1347, w: 420, align: 'left', size: 34, font: 'AD Estreita', weight: 400, upper: true, color: v, field: 'rotulo' });
        r.marca({ x: 690, y: 1480, h: 190, w: 660, cor: r.cor('#3b0a08'), corSim: v });
        r.text(r.v('endereco'), { x: 690, y: 1652, w: 620, size: 36, font: 'AD Estreita', weight: 400, upper: true, ls: 0.6, color: v, field: 'endereco' });
        r.text(`${r.d.wd}, ${r.d.dd}/${r.d.mm}`, { x: 690, y: 1712, w: 620, size: 34, font: 'AD Estreita', weight: 400, upper: true, ls: 0.6, color: v, field: 'data' });
      });
    },
  });

  /* 19 — Domingo de Adoração */
  T({
    id: 'adoracao', name: 'Domingo de Adoração', livre: true, cat: ['Cultos'], color: '#1c7f6c', antes: { color: '#1d9686' }, cena: 'f-adoracao', gente: 'g-adoracao', base: '#12584b',
    z: { topo: [180, 385], titulo: [850, 1420], pe: [1450, 1600], sobe: 0 },
    fields: [F.txt('titulo', 'Palavra principal', 'Domingo', 10), F.txt('sub', 'Frase em cursiva', 'de adoração', 22), F.txt('rotulo', 'Frase final', 'com a família', 24), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pregador (centro)', 'Pr. Gustavo', 'Pregador', { some: [870, 1010] }), P('p2', 'Cantora (esquerda)', 'Sara', 'Cantora', { some: [860, 1000] }), P('p3', 'Pastor (direita)', 'Pr. Marcelo', 'Pastor', { some: [860, 1000] })],
    oculto: ['p1_name', 'p2_name', 'p3_name'],
    draw(r) {
      const cr = '#fbf3cf', ouro = r.cor('#e8ae2f');
      r.fundo({ ay: 0.2 });
      r.zona('topo', () => {
        H.dh(r, 'bloco2', `${r.d.wd} / ${r.d.dd} ${r.d.mon}`, ' - ', r.time(1).replace('H', 'h'), { cx: [205, 190, 884, 280], font: 'AD Fina', color: cr, field: 'data', max: 1.3, upper: false });
        [['p2', 278, 366], ['p1', 560, 360], ['p3', 838, 364]].forEach(([id, x, y]) => { const n = r.v(id + '_name'); r.text(n || r.v(id + '_role'), { x, y, w: 270, size: 36, weight: 800, color: '#fff', field: n ? id + '_name' : id + '_role' }); });
      });
      r.zona('gente', () => r.gente(['p2', 'p3', 'p1']));
      r.zona('titulo', () => {
        const t = r.v('titulo'), i = Math.floor((t.length - 1) / 2);
        const pos = H.comCursiva(r, t, [142, 912, 950, 1196], { font: 'AD Alta', color: cr, field: 'titulo', max: 1.45 }, { letra: t.length > 4 ? i - 1 : 0, font: 'Mr Dafoe', color: ouro, tam: 1.5, dy: -0.08, folga: 0.5, line: 4 });
        void pos;
        r.text(r.v('sub'), { x: 545, y: 1284, w: 820, size: 180, font: 'Oooh Baby', weight: 400, rot: -2, color: cr, line: { c: cr, w: 7 }, field: 'sub', min: 90 });
        r.text(r.v('rotulo'), { x: 545, y: 1392, w: 800, size: 36, weight: 600, ls: 17, upper: true, color: '#fff', field: 'rotulo' });
      });
      r.zona('pe', () => {
        const e = r.v('endereco');
        if (e) { H.pino(r, 110, 1526, 22, '#fff'); r.text(e, { x: 152, y: 1527, w: 340, align: 'left', size: 28, weight: 700, upper: true, lines: 2, lh: 1.2, color: '#fff', field: 'endereco' }); }
        r.marca({ x: e ? 1000 : 540, y: 1526, h: 116, w: e ? 480 : 800, align: e ? 'right' : 'center', cor: '#fff', corSim: '#fff' });
      });
    },
  });

  /* 20 — Ceia Marrom */
  T({
    id: 'ceia-pao', name: 'Ceia Marrom', livre: true, cat: ['Santa Ceia'], color: '#7a3326', antes: { color: '#8a3b2a' }, cena: 'f-ceia-pao', gente: 'g-ceia-pao', base: '#3a1a10',
    z: { feed: { k: 0.72, gente: [0.72, 60, -70], titulo: [0.76, -60, -190] }, square: { k: 0.58, gente: [0.58, 150, -60], titulo: [0.62, -160, -170] }, titulo: [680, 1880] },
    fields: [F.txt('titulo', 'Título', 'Ceia', 8), F.txt('chamada', 'Chamada 1', 'Última do ano', 22), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Ministro (alto, direita)', 'Pr. Alexandre', '', { some: [1150, 1310] }), P('p2', 'Ministra (embaixo)', 'Pra. Renata', '')],
    oculto: ['p1_name', 'p2_name'],
    draw(r) {
      const cr = '#fdf1e2';
      r.fundo({ ay: 0.1 });
      r.zona('gente', () => { r.person('p1'); });
      r.zona('titulo', () => {
        r.bloco(r.v('titulo'), [54, 742, 556, 1042], { font: 'AD Alta', color: cr, align: 'left', field: 'titulo', max: 1.35, min: 0.7 });
      });
      r.zona('gente', () => { r.person('p2'); });
      r.zona('titulo', () => {
        const n = r.v('igreja');
        r.text(n, { x: 58, y: 704, w: 480, align: 'left', size: 25, weight: 500, ls: 5, upper: true, color: cr, field: 'igreja' });
        const op = { align: 'left', x: 50, size: 34, weight: 700, upper: true, color: cr, stroke: { c: cr, w: 3 }, h: 62, r: 31, padX: 26, maxW: 420 };
        r.tag(r.v('chamada'), Object.assign({ y: 1128, field: 'chamada' }, op));
        H.dh(r, 'tag', `${r.d.dd} ${r.d.mon}`, ' - ', r.time(1), Object.assign({ y: 1218, field: 'data' }, op));
        H.names(r, ['p1', 'p2'], { x: 230, y: 1300, w: 340, size: 26, ls: 0, color: cr });
        r.marca({ x: 56, y: 1830, h: 96, w: 420, align: 'left', cor: '#fff', layout: 'sim' });
      });
    },
  });
})();
