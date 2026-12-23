/* Modelos com foto, 1 a 10. As medidas seguem os exemplos do projeto (referencias/1.jpeg a 10.jpeg). */
(function () {
  const P = (id, label, name, role, fx) => ({ id, label, name, role, fx: fx || {} });
  const LARGA = { font: 'AD Larga', weight: 400 }, sombra = (a, b, y) => ({ c: `rgba(0,0,0,${a})`, b, y: y || 0 });
  const duas = (s) => { const w = s.split(/\s+/); return w.length > 1 && s.length > 11 ? w.slice(0, Math.ceil(w.length / 2)).join(' ') + '\n' + w.slice(Math.ceil(w.length / 2)).join(' ') : s; };

  /* 1 — Bússola */
  T({
    id: 'bussola', name: 'Bússola', livre: true, cat: ['Missões'], color: '#d8443e', antes: { color: '#e0584a' }, cena: 'f-bussola', extra: 'bussola', gente: 'g-bussola', base: '#e2675c',
    z: { topo: [172, 830], pe: [1425, 1740], sobe: 190, folga: { feed: 326, square: 236 } },
    fields: [F.txt('titulo1', 'Início do título', 'Culto de', 16), F.txt('titulo2', 'Título principal', 'Missões', 14), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Missionário(a)', 'Maria Souza', 'Testemunho / Missionário', { some: [1330, 1440], shadow: { c: 'rgba(70,5,5,.28)', b: 26, y: 8 } })],
    oculto: ['p1_name'],
    draw(r) {
      r.fundo({ ay: 0.05 });
      r.zona('topo', () => {
        H.ultimaTorta(r, r.v('titulo1'), [130, 312, 574, 492], { font: 'AD Compacta', color: r.cor('#b91f27', '#ee9c92', 2.6), field: 'titulo1' });
        r.folha([606, 170, 936, 520], () => r.recorte('bussola', 612, 176, 318), { depois: (g) => { g.globalCompositeOperation = 'source-in'; g.fillStyle = r.cor('#33100e'); g.fillRect(600, 160, 360, 380); } });
        r.bloco(r.v('titulo2'), [128, 508, 888, 826], { font: 'AD Fina', color: r.cor('#331211'), field: 'titulo2', max: 1.25 });
      });
      r.zona('gente', () => {
        r.person('p1');
        const role = r.v('p1_role').split('/').map((s) => s.trim()).filter(Boolean);
        role.forEach((t, i) => r.text(t + (i < role.length - 1 ? ' /' : ''), { x: 60, y: 1042 + i * 40, w: 250, align: 'left', size: 34, weight: i ? 800 : 500, color: '#fff', field: 'p1_role' }));
        r.text(r.v('p1_name'), { x: 60, y: 1042 + role.length * 40 + 6, w: 240, align: 'left', size: 32, weight: 700, color: '#fff', field: 'p1_name', cresce: 'baixo' });
      });
      r.zona('pe', () => {
        H.dateRow(r, { y: 1460, x0: 62, x1: 1018, left: `${r.d.d} ${r.d.month}`, right: r.time(1), size: 58, font: 'Montserrat', weight: 800, color: '#fff', lineW: 4 });
        r.marca({ x: 540, y: 1640, h: 150, w: 900, cor: '#fff' });
      });
    },
  });

  /* 2 — Chamados para servir */
  T({
    id: 'servir', name: 'Chamados', livre: true, cat: ['Cultos', 'Congressos'], color: '#1c8a3c', antes: { color: '#1e9a4b' }, cena: 'f-servir', gente: 'g-servir', base: '#f1f1f0',
    z: { topo: [246, 306], titulo: [940, 1470], pe: [1500, 1800] },
    fields: [F.txt('titulo1', 'Início do título', 'Chamados para', 18), F.txt('titulo2', 'Palavra de destaque', 'Servir', 10), F.verso, F.ref, F.data, F.hora, F.igreja],
    photos: [P('p1', 'Pregador', 'Pr. Carlos Almeida', '', { some: [850, 1010] })],
    oculto: ['p1_name'],
    draw(r) {
      const v1 = r.cor('#1f9a3e', '#f4f4f3', 3.2), v2 = r.cor('#0b3d1a', '#f4f4f3', 7);
      r.fundo({ ay: 0.2, grao: 0.03 });
      r.zona('topo', () => H.dh(r, 'tag', `${r.d.dd}/${r.d.mm} ${r.d.wd}`, '  /  ', r.time(1).replace(/H$/, ' horas'), { x: 540, y: 276, size: 32, weight: 700, upper: true, ls: 2.5, color: '#fff', fill: r.cor('#23893d', '#ffffff', 4.6), padX: 30, h: 56, maxW: 900, field: 'data' }));
      r.zona('gente', () => {
        r.person('p1');
        r.text(r.v('p1_name'), { x: 540, y: 925, w: 700, size: 30, weight: 700, color: v2, ls: 1.5, field: 'p1_name' });
      });
      r.zona('titulo', () => {
        const tomba = (t) => 1085 + 62 * Math.sin(Math.PI * t) * (1 - t) - 40 * t;
        r.curva(r.v('titulo1'), { x0: 176, x1: 962, topo: (t) => 945 + 26 * Math.sin(Math.PI * t * 1.1) - 22 * t, base: tomba, font: 'AD Fina', max: 1.35, grad: [v1, v2], gradDir: 'h', field: 'titulo1' });
        r.curva(r.v('titulo2'), { x0: 180, x1: 965, topo: (t) => tomba(t) + 34 + 34 * Math.sin(Math.PI * t), base: (t) => 1478 - 44 * Math.sin(Math.PI * t) - 34 * t, font: 'AD Alta', max: 1.6, grad: [v1, v2, v1], gradDir: 'h', field: 'titulo2' });
      });
      r.zona('pe', () => {
        const v = r.v('verso'), ref = r.v('ref');
        r.text((v ? `“${v}” ` : '') + ref, { x: 540, y: 1562, w: 740, lines: 3, size: 30, weight: 700, color: '#1d211e', lh: 1.24, field: 'verso', min: 22 });
        r.marca({ x: 540, y: 1720, h: 132, w: 760, cor: '#16201a', corSim: v1 });
      });
    },
  });

  /* 3 — Nações */
  T({
    id: 'nacoes', name: 'Nações', livre: true, cat: ['Missões'], color: '#d8281f', cena: 'f-nacoes', gente: 'g-nacoes', base: '#7a1712',
    z: { titulo: [842, 1505], pe: [1515, 1715] },
    fields: [F.txt('titulo1', 'Início do título', 'Culto de', 14), F.txt('titulo2', 'Título principal', 'Missões', 12), F.txt('info1', 'Programação (linha 1)', 'Palavra e oração', 24), F.txt('info2', 'Programação (linha 2)', 'Louvor coral misto', 24), Object.assign({}, F.ref, { def: 'Marcos 16:15' }), Object.assign({}, F.verso, { def: 'Ide por todo o mundo, pregai o evangelho a toda criatura.' }), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Pregador', 'Pr. Daniel Costa', '', { some: [1330, 1560] })],
    oculto: ['p1_name'],
    draw(r) {
      const g1 = [r.cor('#ffb21e'), r.cor('#f7941d')], g2 = [r.cor('#ff9a1a'), r.cor('#f4511e'), r.cor('#e01818')];
      r.fundo({ ay: 0 });
      r.zona('gente', () => {
        r.person('p1');
        r.bloco(`${r.d.dd}.${r.d.mon}`, [708, 512, 938, 636], { font: 'AD Compacta', color: '#fff4e2', align: 'right', field: 'data', max: 1.2 });
        r.bloco(r.time(1), [708, 650, 938, 768], { font: 'AD Compacta', color: '#fff4e2', align: 'right', field: 'hora', max: 1.2 });
      });
      r.rect(r.lin(0, r.H * 0.52, 0, r.H, ['rgba(20,3,3,0)', 'rgba(20,3,3,.62)']), 0, r.H * 0.52, 1080, r.H * 0.48);
      r.zona('titulo', () => {
        r.text(duas(r.v('info1')), Object.assign({}, LARGA, { x: 962, y: 912, w: 250, align: 'right', size: 24, color: '#fff', upper: true, lines: 2, lh: 1.12, field: 'info1' }));
        r.text(duas(r.v('info2')), Object.assign({}, LARGA, { x: 962, y: 988, w: 250, align: 'right', size: 24, color: '#fff', upper: true, lines: 2, lh: 1.12, field: 'info2' }));
        r.bloco(r.v('titulo1'), [140, 860, 540, 1076], { font: 'AD Compacta', align: 'left', grad: g1, field: 'titulo1', max: 1.15 });
        r.bloco(r.v('titulo2'), [140, 1092, 944, 1500], { font: 'AD Compacta', grad: g2, field: 'titulo2', max: 1.25 });
      });
      r.zona('pe', () => {
        const v = [r.v('ref'), r.v('verso')].filter(Boolean).join(': ');
        r.text(v, Object.assign({}, LARGA, { x: 540, y: 1546, w: 720, size: 21, color: '#fff', upper: true, lines: 2, lh: 1.25, field: 'verso', min: 17 }));
        r.text(r.v('p1_name'), { x: 540, y: 1600, w: 700, size: 30, weight: 700, color: '#ffe6c2', field: 'p1_name' });
        r.marca({ x: 540, y: 1658, h: 112, w: 700, cor: '#fff4e2' });
      });
    },
  });

  /* 4 — Aliança */
  T({
    id: 'alianca', name: 'Aliança', livre: true, quando: 'qua', cat: ['Cultos', 'Círculo de Oração'], color: '#1d5fae', antes: { color: '#2a6fd9' }, cena: 'f-alianca', gente: 'g-alianca', base: '#10335f',
    z: { topo: [186, 262], titulo: [866, 1430], pe: [1450, 1885], quem: ['p1', 'p2', 'p3'], feed: { casal: [0.86, 75.6, -321] }, square: { casal: [0.74, 140.4, -355] } },
    fields: [F.txt('titulo1', 'Início do título', 'Quarta', 12), F.txt('titulo2', 'Título principal', 'Profética', 12), F.txt('titulo3', 'Palavra em letra cursiva', 'fé', 8), F.txt('rotulo', 'Rótulo do casal', 'Pastores locais', 20), F.data, F.hora, F.igreja, F.endereco],
    photos: [
      P('p1', 'Preletor', 'Pr. Anderson Lima', 'Preletor', { some: [860, 1010] }), P('p2', 'Direção (esquerda)', 'Rafael Nunes', 'Direção', { some: [860, 1010] }),
      P('p3', 'Direção (direita)', 'Camila Duarte', 'Direção', { some: [860, 1010] }), P('p4', 'Pastores locais (foto do casal)', null, null, { grupo: true, some: [1560, 1690] }),
    ],
    oculto: ['p1_name', 'p2_name', 'p3_name'],
    draw(r) {
      r.fundo({ ay: 0.1 });
      const g0 = r.ctx; g0.save(); g0.globalCompositeOperation = 'multiply'; g0.fillStyle = r.lin(0, r.H * 0.3, 0, r.H, [[0, '#ffffff'], [0.25, r.cor('#5f93bd')], [0.75, r.cor('#4f86b3')], [1, r.cor('#7fb0d6')]]); g0.fillRect(0, r.H * 0.3, 1080, r.H); g0.restore();
      r.zona('topo', () => {
        const az = { fill: 'rgba(8,24,58,.86)', size: 34, weight: 700, ls: 4, h: 62, r: 31, color: '#fff', y: 224, upper: true };
        r.tag(r.d.wd, Object.assign({ x: 317, minW: 372, maxW: 440, field: 'data' }, az)); r.tag(r.time(1) ? `às ${r.time(1)}` : '', Object.assign({ x: 760, minW: 372, maxW: 440, field: 'hora' }, az));
      });
      r.zona('gente', () => r.gente(['p2', 'p3', 'p1']));
      r.zona('titulo', () => { const az = r.cor('#04152c'); r.rect(r.lin(0, 740, 0, 1640, [[0, U.rgba(az, 0)], [0.18, U.rgba(az, 0.72)], [0.62, U.rgba(az, 0.66)], [1, U.rgba(az, 0)]]), -400, 740, 1880, 900); });
      r.zona('gente', () => {
        [['p2', 176, 200], ['p1', 543, 260], ['p3', 908, 210]].forEach(([id, x, w]) => {
          const s = sombra(0.7, 14, 1), p = r.plano || {}, k = p.gente ? 0.8 / p.gente.k : 1, y = p.gente ? (870 * p.titulo.k + p.titulo.dy - 14 - p.gente.dy) / p.gente.k : 806;
          r.text(r.v(id + '_name'), { x, y: y - 62 * k, w: w * (k > 1 ? 1.25 : 1), size: 27 * k, weight: 700, color: '#fff', field: id + '_name', shadow: s, cresce: 'cima' });
          r.text(r.v(id + '_role'), { x, y: y - 26 * k, w: w * (k > 1 ? 1.25 : 1), size: 27 * k, weight: 700, upper: true, color: '#fff', field: id + '_role', shadow: s });
          if (r.v(id + '_role')) r.rrect(r.cor('#6db6ff'), x - 34, y, 68, 5, 2);
        });
      });
      r.zona('titulo', () => {
        const metal = [[0, '#dfe8ee'], [0.06, r.cor('#7f97a8')], [0.26, r.cor('#93a9b8')], [0.44, '#e9eef2'], [0.54, '#d3dce3'], [0.7, r.cor('#7e98ab')], [0.86, r.cor('#a9c3d2')], [1, r.cor('#e2f3fa')]];
        r.bloco(r.v('titulo1'), [225, 870, 850, 972], { font: 'AD Cheia', grad: metal, field: 'titulo1', max: 1.1, shadow: { c: 'rgba(1,8,20,.8)', b: 16, y: 5 } });
        r.bloco(r.v('titulo2'), [112, 1002, 1000, 1342], { font: 'AD Compacta', grad: metal, line: { c: 'rgba(214,232,242,.75)', w: 2 }, field: 'titulo2', max: 1.3, shadow: { c: 'rgba(1,8,20,.85)', b: 26, y: 8 } });
        r.text(r.v('titulo3'), { x: 455, y: 1176, w: 760, size: 570, font: 'Great Vibes', weight: 400, color: '#f6f9fb', field: 'titulo3', min: 200, shadow: { c: 'rgba(1,8,20,.75)', b: 18, y: 6 } });
      });
      r.zona('casal', () => r.person('p4'));
      r.zona('pe', () => {
        r.text(r.v('rotulo').replace(/\s+/, '\n'), { x: r.H > 1500 ? 700 : 716, y: 1428, w: 190, lines: 2, size: 26, weight: 700, upper: true, color: '#fff', field: 'rotulo', shadow: sombra(0.6, 10) });
        r.marca({ x: 510, y: 1655, h: 270, w: 640, cor: '#fff', corSim: '#ffffff', layout: 'stack', nome: 'Cinzel' });
        r.text(r.v('endereco'), { x: 510, y: 1852, w: 700, size: 30, weight: 700, upper: true, color: '#fff', field: 'endereco', shadow: sombra(0.5, 10) });
      });
    },
  });

  /* 5 — Milagre */
  T({
    id: 'milagre', name: 'Milagre', livre: true, quando: 'qua', cat: ['Cultos', 'Círculo de Oração'], color: '#17d8c0', antes: { color: '#10b8a6' }, cena: 'f-milagre', gente: 'g-milagre', base: '#053b33',
    z: { titulo: [952, 1745], pe: [1770, 1880], topo: [44, 110], sobe: 40 },
    fields: [F.txt('titulo1', 'Primeira linha do título', 'Quarta', 12), F.txt('titulo3', 'Palavra em cursiva', 'do', 6), F.txt('titulo2', 'Segunda linha do título', 'Milagre', 12), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pregador', 'Pr. Rodrigo Ferraz', '', { some: [880, 1010] }), P('p2', 'Convidado (esquerda)', 'Pr. Josué', '', { some: [850, 1000] }), P('p3', 'Convidado (direita)', 'Pr. Natan', '', { some: [820, 960] })],
    oculto: ['p1_name', 'p2_name', 'p3_name', 'endereco'],
    draw(r) {
      const agua = r.cor('#20ecd2');
      r.fundo({ ay: 0 });
      r.zona('gente', () => { r.gente(['p2', 'p3', 'p1']); });
      r.zona('topo', () => H.dh(r, 'tag', `${r.d.dd} ${r.d.month}`, ' - ', r.time(1), { x: 540, y: 78, size: 46, font: 'AD Larga', weight: 400, color: r.cor('#04251f'), fill: agua, padX: 30, h: 70, maxW: 930, field: 'data' }));
      r.rect(r.lin(0, r.H * 0.44, 0, r.H * 0.7, [U.rgba(r.cor('#021a16'), 0), U.rgba(r.cor('#021a16'), 0.55)]), 0, r.H * 0.44, 1080, r.H * 0.56);
      r.zona('titulo', () => {
        H.names(r, ['p2', 'p1', 'p3'], { y: 935, size: 27, w: 900 });
        r.curva(r.v('titulo1'), { x0: 118, x1: 948, topo: (t) => 966 + 46 * Math.sin(Math.PI * t) - 6 * t, base: (t) => 1352 - 8 * Math.sin(Math.PI * t) + 10 * t, font: 'AD Serifa', max: 1.5, color: '#fff', field: 'titulo1' });
        r.curva(r.v('titulo2'), { x0: 100, x1: 1000, topo: (t) => 1392 + 14 * Math.sin(Math.PI * t), base: (t) => 1742 - 64 * Math.sin(Math.PI * t) + 6 * t, font: 'AD Serifa', max: 1.5, color: agua, field: 'titulo2', sombra: { c: U.rgba(agua, 0.35), b: 30 } });
        r.text(r.v('titulo3'), { x: 540, y: 1330, w: 260, size: 150, font: 'Yellowtail', weight: 400, color: agua, stroke: { c: r.cor('#032620'), w: 5 }, field: 'titulo3', min: 60 });
      });
      r.zona('pe', () => {
        r.marca({ x: 540, y: 1812, h: 96, w: 760, cor: '#fff' });
        r.text(r.v('endereco'), { x: 540, y: 1876, w: 760, size: 24, weight: 600, color: '#d7fff8', field: 'endereco' });
      });
    },
  });

  /* 6 — Noite de Clamor */
  T({
    id: 'clamor', name: 'Noite de Clamor', livre: true, cat: ['Missões', 'Círculo de Oração'], color: '#2c7a56', antes: { color: '#27895a' }, cena: 'f-clamor', gente: 'g-clamor', base: '#3f7a55',
    z: { topo: [318, 424], titulo: [1008, 1505], pe: [1535, 1690], alto: 428, folga: { feed: 150, square: 110 } },
    fields: [F.txt('palavra', 'Palavra grande do fundo', 'Domingo', 10), F.txt('tema', 'Chamada lateral', 'Noite de clamor', 20), F.txt('titulo1', 'Início do título', 'Culto de', 14), F.txt('titulo2', 'Título principal', 'Missões', 12), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Pregador', 'Pr. Wesley Amaral', '', { some: [1030, 1140] })],
    oculto: ['p1_name'],
    draw(r) {
      r.fundo({ ay: 0.35 });
      r.zona('topo', () => {
        H.dh(r, 'text', `${r.d.dd} ${r.d.mon}`, ' - ', r.time(1).replace('H', 'h'), { x: 560, y: 352, w: 700, size: 60, font: 'Barlow Condensed', weight: 700, color: '#f6f7ec', ls: 1, field: 'data' });
        r.rect('#f6f7ec', 192, 408, 730, 4);
      });
      r.zona('gente', () => {
        [432, 750].forEach((y, i) => r.folha([80, y - 10, 1020, y + 330], () => r.bloco(r.v('palavra'), [135, y, 975, y + 300], { font: 'AD Compacta', color: '#ffffff', skew: 6, field: 'palavra', max: 1.35, deco: !!i }), { alpha: i ? 0.42 : 0.96, depois: i ? (g) => { g.globalCompositeOperation = 'destination-out'; g.fillStyle = r.lin(0, y + 40, 0, y + 310, ['rgba(0,0,0,0)', '#000']); g.fillRect(80, y - 10, 940, 340); } : null }));
        r.person('p1');
        r.text(duas(r.v('tema')), Object.assign({ x: 122, y: 797, w: 300, align: 'left', size: 46, weight: 800, upper: true, lines: 2, lh: 1.02, color: '#fff', field: 'tema', shadow: sombra(0.25, 10) }));
      });
      r.zona('titulo', () => {
        const w = r.v('titulo1').split(/\s+/), a = w.slice(0, -1).join(' ') || w[0] || '', b = w.length > 1 ? w[w.length - 1] : '';
        r.text(a, { x: 240, y: 1036, w: 300, align: 'left', size: 50, weight: 700, upper: true, color: '#fff', field: 'titulo1', shadow: sombra(0.3, 10) });
        r.text(b, { x: 240, y: 1086, w: 300, align: 'left', size: 50, weight: 500, upper: true, color: '#fff', field: 'titulo1', shadow: sombra(0.3, 10) });
        r.bloco(r.v('titulo2'), [122, 1120, 988, 1500], { font: 'AD Compacta', color: r.cor('#e6e2b8'), field: 'titulo2', max: 1.3 });
      });
      r.zona('pe', () => {
        r.text(r.v('p1_name'), { x: 540, y: 1532, w: 800, size: 30, weight: 700, color: '#f6f7ec', field: 'p1_name' });
        r.marca({ x: 560, y: 1610, h: 128, w: 720, cor: '#f6f7ec' });
      });
    },
  });

  /* 7 — Natal Especial */
  T({
    id: 'natal', name: 'Natal Especial', livre: true, quando: 'natal', cat: ['Natal'], color: '#b0141a', antes: { color: '#c4161c' }, cena: 'f-natal', gente: 'g-natal', base: '#8d0b12',
    z: { topo: [150, 385], titulo: [1028, 1480], pe: [1535, 1830], sobe: 0 },
    fields: [F.txt('titulo0', 'Chamada do título', 'Culto', 12), F.txt('titulo1', 'Título em destaque', 'Especial', 12), F.txt('titulo2', 'Palavra em cursiva', 'Natal', 10), F.txt('de', 'Ligação', 'de', 5), F.txt('rotulo', 'Rótulo dos pastores', 'Pastores:', 18), F.data, F.hora, F.hora2, F.igreja, F.endereco],
    photos: [P('p1', 'Preletor convidado (centro)', 'Pr. Samuel Reis', 'Preletor convidado', { some: [950, 1090] }), P('p2', 'Pastor presidente (esquerda)', 'Pr. Elias Prado', 'Pastor presidente', { some: [930, 1080] }), P('p3', 'Louvor (direita)', 'Davi Moraes', 'Ministração de louvor', { some: [960, 1090] })],
    oculto: ['hora2', 'p1_name', 'p2_name', 'p3_name'],
    draw(r) {
      const ouro = [r.cor('#f06a22'), r.cor('#ffb53a'), r.cor('#f7941d')];
      r.fundo({ ay: 0.05 });
      r.zona('topo', () => r.marca({ x: 540, y: 268, h: 230, w: 620, cor: r.cor('#ffd9a0'), layout: 'stack', nome: 'Cinzel' }));
      r.zona('gente', () => r.gente(['p2', 'p3', 'p1']));
      r.zona('titulo', () => {
        r.text(r.v('titulo0'), Object.assign({}, LARGA, { x: 540, y: 1050, w: 900, size: 42, ls: 44, upper: true, color: '#fff', field: 'titulo0' }));
        r.bloco(r.v('titulo1'), [150, 1090, 935, 1270], { font: 'AD Especial', grad: ouro, gradDir: 'h', field: 'titulo1', max: 1.35 });
        r.bloco(r.v('de'), [172, 1296, 272, 1374], { font: 'AD Especial', color: '#fff', field: 'de', max: 1.2 });
        r.text(r.v('titulo2'), { x: 612, y: 1352, w: 600, size: 306, font: 'Great Vibes', weight: 400, color: '#fff', line: { c: '#fff', w: 5 }, field: 'titulo2', min: 150, shadow: sombra(0.22, 12, 3) });
      });
      r.zona('pe', () => {
        r.text(r.v('rotulo'), Object.assign({}, LARGA, { x: 540, y: 1552, w: 700, size: 23, ls: 11, upper: true, color: '#fff', field: 'rotulo' }));
        [['p2', 285], ['p1', 540], ['p3', 795]].forEach(([id, x]) => H.quem(r, id, x, 1628, 244, 35));
        r.text(`${r.d.dd}.${r.d.mon}\n${r.d.wd}`, { x: 114, y: 1757, w: 260, align: 'left', lines: 2, size: 27, weight: 600, ls: 4, lh: 1.32, color: '#fff', field: 'data' });
        const hs = [r.time(1), r.mostra('hora2') ? r.time(2) : ''].filter(Boolean).join(' E ');
        r.text(hs, { x: 114, y: 1812, w: 260, align: 'left', size: 27, weight: 600, ls: 4, color: '#fff', field: 'hora' });
        [0, 1, 2, 3].forEach((i) => r.circleE(i ? null : ouro[1], 445 + i * 58, 1770, 40, 22, { c: '#ffd9a0', w: 2 }));
        r.text(r.v('endereco'), { x: 1005, y: 1776, w: 290, align: 'right', lines: 3, size: 26, weight: 600, ls: 3, lh: 1.3, upper: true, color: '#fff', field: 'endereco' });
      });
    },
  });

  /* 8 — Natalino */
  T({
    id: 'natalino', name: 'Natalino', livre: true, quando: 'natal', cat: ['Natal'], color: '#6d2136', antes: { color: '#8a1f33' }, cena: 'f-natalino', gente: 'g-natalino', base: '#2d1019',
    z: { titulo: [946, 1385], pe: [1420, 1850], quem: ['p1', 'p2'], solto: true, feed: { k: 0.78, gente: [0.76, 60, 0], titulo: [0.74, -110, -150], pe: [0.74, -110, -75] }, square: { k: 0.62, gente: [0.62, 120, 0], titulo: [0.6, -196, -120], pe: [0.6, -196, -60] } },
    fields: [F.txt('titulo0', 'Chamada do título', 'Culto', 12), F.txt('titulo', 'Título', 'Natalino', 14), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Ministro (alto, esquerda)', 'Pr. Osias', '', { some: [820, 905] }), P('p2', 'Pregador (centro)', 'Pr. Gabriel', '', { some: [900, 1000] }), P('p3', 'Louvor (direita)', 'Helena', '', { some: [1500, 1620] })],
    oculto: ['p1_name', 'p2_name', 'p3_name'],
    draw(r) {
      const ouro = r.cor('#e0b27a');
      r.fundo({ ay: 0 });
      r.banho(r.cor('#4a2028'), 0.1, 1, 0.62);
      r.rect(r.lin(0, r.H * 0.42, 0, r.H * 0.72, ['rgba(28,12,16,0)', 'rgba(28,12,16,.55)']), 0, r.H * 0.42, 1080, r.H * 0.58);
      r.zona('gente', () => {
        const g = r.ctx, corta = (pts, id) => { g.save(); g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.clip(); r.person(id); g.restore(); };
        corta([[0, 0], [600, 0], [480, 330], [0, 905]], 'p1');
        r.person('p2');
        r.person('p3');
      });
      r.zona('titulo', () => {
        const t = r.v('titulo').toUpperCase(), m = t.length > 6 ? Math.ceil(t.length / 2) : t.length, a = t.slice(0, m), b = t.slice(m);
        r.text(r.v('titulo0'), { x: 58, y: 975, w: 520, align: 'left', size: 74, font: 'Barlow', weight: 300, upper: true, color: '#f4e6d8', field: 'titulo0' });
        r.bloco(a, [56, 1024, 588, 1184], { font: 'Barlow', weight: 800, align: 'left', color: ouro, field: 'titulo', max: 1.25 });
        r.bloco(b, [56, 1218, 530, 1378], { font: 'Barlow', weight: 800, align: 'left', color: ouro, field: 'titulo', max: 1.25 });
      });
      r.zona('pe', () => {
        const c = '#f4e6d8';
        H.dateRow(r, { y: 1448, x0: 58, x1: 588, left: r.time(1), right: `${r.d.dd}.${r.d.mon}`, fieldL: 'hora', fieldR: 'data', size: 46, font: 'Barlow', weight: 300, color: c, lineW: 2 });
        if (r.v('endereco')) H.pino(r, 72, 1530, 17, c);
        r.text(r.v('endereco'), { x: 112, y: 1530, w: 470, align: 'left', size: 24, weight: 500, ls: 5, lines: 2, lh: 1.3, upper: true, color: c, field: 'endereco' });
        H.names(r, ['p1', 'p2', 'p3'], { x: 320, y: 1580, w: 520, size: 24, ls: 1, color: c });
        r.marca({ x: 205, y: 1725, h: 235, w: 330, cor: ouro, layout: 'stack', nome: 'Cinzel' });
      });
    },
  });

  /* 9 — Aviva-nos */
  T({
    id: 'aviva', name: 'Aviva-nos', livre: true, cat: ['Congressos', 'Cultos'], color: '#ee7a24', antes: { color: '#f07a1c' }, cena: 'f-aviva', gente: 'g-aviva', base: '#f7d9bf',
    z: { topo: [30, 262], titulo: [1285, 1640], pe: [1668, 1892], sobe: 0, folga: { feed: 120, square: 84 } },
    fields: [F.txt('tipo', 'Tipo do evento', 'Conferência', 20), F.txt('titulo', 'Título', 'Aviva-nos', 14), F.txt('nota', 'Frase final', 'Vagas limitadas', 30), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa 1 (alto, esquerda)', 'Marcos', 'Pastor presidente'), P('p2', 'Pessoa 2 (alto, direita)', 'Bianca', 'Ministra de louvor'), P('p3', 'Pessoa 3 (esquerda)', 'Pr. Saulo', 'Pregador convidado', { some: [1080, 1220] }), P('p4', 'Pessoa 4 (centro)', 'Eduardo', 'Banda louvor', { some: [1180, 1300] }), P('p5', 'Pessoa 5 (direita)', 'Pr. Otávio', 'Ministração especial', { some: [1090, 1230] })],
    oculto: ['p1_name', 'p2_name', 'p3_name', 'p4_name', 'p5_name'],
    draw(r) {
      const preto = r.cor('#1d1712'), lar = r.cor('#ee7a24');
      r.fundo({ ay: 0.35, grao: 0.03 });
      r.banho(r.cor('#f0a468'), 0.52, 0.8, 0.8);
      r.zona('topo', () => {
        r.marca({ x: 540, y: 100, h: 118, w: 640, cor: preto, corSim: lar });
        r.text(r.v('tipo'), { x: 540, y: 246, w: 760, size: 34, font: 'AD Serifa', weight: 400, ls: 34, upper: true, color: preto, field: 'tipo' });
      });
      r.zona('gente', () => r.gente(['p1', 'p2', 'p3', 'p5', 'p4']));
      r.zona('titulo', () => {
        const cx = [94, 1298, 1006, 1488], t = r.v('titulo'), op = { font: 'AD Contraste', color: '#14100d', line: { c: '#14100d', w: 7 }, field: 'titulo', max: 1.5, min: 0.6 };
        /* as pontas do título saem desfocadas, como no exemplo */
        r.folha([20, 1250, 1070, 1530], () => r.bloco(t, cx, op), { blur: 7, alpha: 0.95, depois: (g) => { g.globalCompositeOperation = 'destination-in'; g.fillStyle = r.lin(20, 0, 1070, 0, [[0, '#000'], [0.2, '#000'], [0.36, 'rgba(0,0,0,0)'], [0.78, 'rgba(0,0,0,0)'], [0.95, '#000']]); g.fillRect(20, 1250, 1050, 280); } });
        r.folha([20, 1250, 1070, 1530], () => r.bloco(t, cx, Object.assign({}, op, { deco: true })), { depois: (g) => { g.globalCompositeOperation = 'destination-in'; g.fillStyle = r.lin(20, 0, 1070, 0, [[0, 'rgba(0,0,0,0)'], [0.16, 'rgba(0,0,0,0)'], [0.32, '#000'], [0.82, '#000'], [0.97, 'rgba(0,0,0,0)']]); g.fillRect(20, 1250, 1050, 280); } });
        D.fila(r, [{ t: r.d.wd, f: 'data' }, { t: `${r.d.d} ${r.d.month}`, f: 'data' }, { t: r.time(1), f: 'hora' }], { x: 540, y: 1606, w: 930, size: 44, font: 'AD Larga', weight: 400, color: '#14100d', gap: 25, sep: (x) => r.circle('#14100d', x, 1606, 7) });
      });
      r.zona('pe', () => {
        const l = ['p1', 'p2', 'p3', 'p4', 'p5'].filter((id) => r.v(id + '_role') || r.v(id + '_name'));
        l.forEach((id, i) => H.quem(r, id, 540 + (i - (l.length - 1) / 2) * 186, 1712, 180, 28, preto));
        r.text(r.v('endereco'), { x: 540, y: 1813, w: 800, size: 25, weight: 600, ls: 5, upper: true, color: preto, field: 'endereco' });
        r.text(r.v('nota'), Object.assign({}, LARGA, { x: 540, y: 1868, w: 800, size: 28, upper: true, color: '#14100d', field: 'nota' }));
      });
    },
  });

  /* 10 — Quarta de Fogo */
  T({
    id: 'fogo', name: 'Quarta de Fogo', livre: true, quando: 'qua', cat: ['Cultos', 'Círculo de Oração'], color: '#c9261a', antes: { color: '#e0391f' }, cena: 'f-fogo', gente: 'g-fogo', base: '#5c0d08',
    z: { topo: [190, 276], titulo: [985, 1595], pe: [1630, 1800] },
    fields: [F.txt('titulo1', 'Primeira linha', 'Quarta', 12), F.txt('titulo2', 'Segunda linha', 'Profética', 12), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pregador', 'Pr. Josias Meireles', '', { some: [960, 1080] })],
    oculto: ['p1_name'],
    draw(r) {
      const cr = '#fff1dc', g = [r.cor('#f26a1c'), r.cor('#fbb02a'), r.cor('#ffd65a')];
      r.fundo({ ay: 0.1 });
      r.zona('topo', () => {
        r.rrect(null, 272, 192, 536, 80, 40, { c: cr, w: 3 });
        D.fila(r, [{ t: r.d.wd, f: 'data', weight: 800 }, { t: r.time(1), f: 'hora', weight: 500 }], { x: 540, y: 232, w: 480, size: 44, color: cr, gap: 16, sep: D.traco(r, 232, cr, 44, 3) });
      });
      r.zona('gente', () => { r.person('p1'); r.text(r.v('p1_name'), { x: 800, y: 965, w: 420, size: 30, weight: 700, color: cr, field: 'p1_name', shadow: sombra(0.7, 12) }); });
      r.rect(r.lin(0, r.H * 0.45, 0, r.H * 0.62, ['rgba(16,2,1,0)', 'rgba(16,2,1,.5)']), 0, r.H * 0.45, 1080, r.H * 0.55);
      r.zona('titulo', () => {
        const op = { font: 'Manufacturing Consent', weight: 400, grad: g, gradDir: 'h', shadow: { c: 'rgba(0,0,0,.55)', b: 22, y: 6 }, upper: false };
        r.bloco(r.v('titulo1'), [150, 1002, 830, 1212], Object.assign({ field: 'titulo1', line: { c: r.cor('#f9a62a'), w: 6 }, max: 1.35 }, op));
        r.bloco(r.v('titulo2'), [138, 1256, 958, 1466], Object.assign({ field: 'titulo2', line: { c: r.cor('#f9a62a'), w: 6 }, max: 1.35 }, op));
        const d = `${r.d.dd} de ${r.d.month}`;
        r.tag(d, { x: 540, y: 1556, size: 44, weight: 700, upper: true, color: cr, stroke: { c: cr, w: 3 }, h: 76, r: 38, padX: 52, minW: 560, maxW: 800, field: 'data' });
      });
      r.zona('pe', () => {
        const e = r.v('endereco'), tem = !!e;
        r.text(e, { x: 258, y: 1720, w: 330, size: 33, weight: 600, upper: true, lines: 3, lh: 1.12, color: cr, field: 'endereco' });
        if (tem) r.rect(cr, 446, 1668, 3, 108);
        r.marca({ x: tem ? 720 : 540, y: 1720, h: 140, w: tem ? 500 : 800, cor: cr });
      });
    },
  });
})();
