/* Modelos com foto, 1 a 10. As medidas seguem os exemplos do projeto (referencias/1.jpeg a 10.jpeg). */
(function () {
  const P = (id, label, name, role, fx) => ({ id, label, name, role, fx: fx || {} });
  const LARGA = { font: 'Montserrat', weight: 800 }, FORTE = 'Anton', sombra = (a, b, y) => ({ c: `rgba(0,0,0,${a})`, b, y: y || 0 });
  const duas = (s) => { const w = s.split(/\s+/); return w.length > 1 && s.length > 11 ? w.slice(0, Math.ceil(w.length / 2)).join(' ') + '\n' + w.slice(Math.ceil(w.length / 2)).join(' ') : s; };

  /* 1 — Bússola */
  T({
    id: 'bussola', name: 'Bússola', livre: true, cat: ['Missões'], color: '#d8443e', antes: { color: '#e0584a' }, cena: 'f-bussola', extra: 'bussola', gente: 'g-bussola', base: '#e2675c',
    z: { topo: [146, 726], pe: [1425, 1740], sobe: 120, folga: { feed: 326, square: 236 } },
    fields: [F.txt('titulo1', 'Início do título', 'Culto de', 16), F.txt('titulo2', 'Título principal', 'Missões', 14), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Missionário(a)', 'Maria Souza', 'Testemunho / Missionário', { some: [1330, 1440], shadow: { c: 'rgba(70,5,5,.28)', b: 26, y: 8 } })],
    oculto: ['p1_name'],
    draw(r) {
      r.fundo({ ay: 0.05 });
      const y0 = r.H * (r.H > 1500 ? 0.62 : 0.52); r.rect(r.lin(0, y0, 0, r.H, [[0, U.rgba(r.cor('#7d120f'), 0)], [0.45, U.rgba(r.cor('#7d120f'), 0.62)], [1, U.rgba(r.cor('#7d120f'), 0.8)]]), 0, y0, 1080, r.H - y0);
      r.zona('topo', () => {
        r.bloco(r.v('titulo1'), [100, 286, 600, 404], { font: FORTE, align: 'left', color: r.cor('#b91f27', '#ee9c92', 2.6), field: 'titulo1' });
        r.folha([630, 140, 930, 430], () => r.recorte('bussola', 640, 146, 274), { depois: (g) => { g.globalCompositeOperation = 'source-in'; g.fillStyle = r.cor('#33100e'); g.fillRect(600, 120, 360, 340); } });
        r.bloco(r.v('titulo2'), [100, 484, 980, 722], { font: FORTE, align: 'left', color: r.cor('#331211'), field: 'titulo2' });
      });
      r.zona('gente', () => {
        r.person('p1');
        const role = r.v('p1_role').split('/').map((s) => s.trim()).filter(Boolean);
        role.forEach((t, i) => r.text(t + (i < role.length - 1 ? ' /' : ''), { x: 60, y: 1042 + i * 40, w: 250, align: 'left', size: 34, weight: i ? 800 : 600, color: r.cor('#5a1512'), field: 'p1_role' }));
        r.text(r.v('p1_name'), { x: 60, y: 1042 + role.length * 40 + 6, w: 240, align: 'left', size: 32, weight: 700, color: r.cor('#5a1512'), field: 'p1_name', cresce: 'baixo' });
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
        const tomba = (t) => 1096 + 40 * Math.sin(Math.PI * t) * (1 - t) - 26 * t;
        r.curva(r.v('titulo1'), { x0: 150, x1: 950, topo: (t) => 972 + 24 * Math.sin(Math.PI * t * 1.1) - 22 * t, base: tomba, font: FORTE, grad: [v1, v2], gradDir: 'h', field: 'titulo1' });
        r.curva(r.v('titulo2'), { x0: 150, x1: 950, topo: (t) => tomba(t) + 40 + 22 * Math.sin(Math.PI * t), base: (t) => 1452 - 26 * Math.sin(Math.PI * t) - 22 * t, font: FORTE, grad: [v1, v2, v1], gradDir: 'h', field: 'titulo2' });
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
    z: { titulo: [1050, 1490], pe: [1515, 1715] },
    fields: [F.txt('titulo1', 'Início do título', 'Culto de', 14), F.txt('titulo2', 'Título principal', 'Missões', 12), F.txt('info1', 'Programação (linha 1)', 'Palavra e oração', 24), F.txt('info2', 'Programação (linha 2)', 'Louvor coral misto', 24), Object.assign({}, F.ref, { def: 'Marcos 16:15' }), Object.assign({}, F.verso, { def: 'Ide por todo o mundo, pregai o evangelho a toda criatura.' }), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Pregador', 'Pr. Daniel Costa', '', { some: [1330, 1560] })],
    oculto: ['p1_name'],
    draw(r) {
      const g1 = [r.cor('#ffb21e'), r.cor('#f7941d')], g2 = [r.cor('#ff9a1a'), r.cor('#f4511e'), r.cor('#e01818')];
      r.fundo({ ay: 0 });
      r.zona('gente', () => {
        r.person('p1');
        r.bloco(`${r.d.dd}.${r.d.mon}`, [700, 536, 950, 630], { font: FORTE, color: '#fff4e2', align: 'right', field: 'data' });
        r.bloco(r.time(1), [700, 654, 950, 748], { font: FORTE, color: '#fff4e2', align: 'right', field: 'hora' });
      });
      const ys = r.H * (r.H > 1500 ? 0.5 : 0.36); r.rect(r.lin(0, ys, 0, r.H * 0.86, ['rgba(20,3,3,0)', 'rgba(20,3,3,.72)']), 0, ys, 1080, r.H - ys);
      r.zona('titulo', () => {
        r.text(duas(r.v('info1')), Object.assign({}, LARGA, { x: 978, y: 1088, w: 280, align: 'right', size: 24, color: '#fff', upper: true, lines: 2, lh: 1.12, field: 'info1' }));
        r.text(duas(r.v('info2')), Object.assign({}, LARGA, { x: 978, y: 1156, w: 280, align: 'right', size: 24, color: '#fff', upper: true, lines: 2, lh: 1.12, field: 'info2' }));
        r.bloco(r.v('titulo1'), [102, 1060, 640, 1184], { font: FORTE, align: 'left', grad: g1, field: 'titulo1' });
        r.bloco(r.v('titulo2'), [102, 1250, 978, 1486], { font: FORTE, align: 'left', grad: g2, field: 'titulo2' });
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
    z: { topo: [186, 262], titulo: [846, 1290], pe: [1450, 1885], quem: ['p1', 'p2', 'p3'], feed: { titulo: [0.8, 0, -156], casal: [0.72, 151, -85] }, square: { titulo: [0.68, 0, -160], casal: [0.62, 205, -152] } },
    fields: [F.txt('titulo1', 'Início do título', 'Quarta', 12), F.txt('titulo2', 'Título principal', 'Profética', 12), F.txt('rotulo', 'Rótulo do casal', 'Pastores locais', 20), F.data, F.hora, F.igreja, F.endereco],
    photos: [
      P('p1', 'Preletor', 'Pr. Anderson Lima', 'Preletor', { some: [860, 1010] }), P('p2', 'Direção (esquerda)', 'Rafael Nunes', 'Direção', { some: [860, 1010] }),
      P('p3', 'Direção (direita)', 'Camila Duarte', 'Direção', { some: [860, 1010] }), P('p4', 'Pastores locais (foto do casal)', null, null, { grupo: true, some: [1560, 1690] }),
    ],
    oculto: ['p1_name', 'p2_name', 'p3_name'],
    draw(r) {
      r.fundo({ ay: 0.1 });
      const g0 = r.ctx; g0.save(); g0.globalCompositeOperation = 'multiply'; g0.fillStyle = r.lin(0, r.H * 0.3, 0, r.H, [[0, '#ffffff'], [0.25, r.cor('#5f93bd')], [0.75, r.cor('#4f86b3')], [1, r.cor('#7fb0d6')]]); g0.fillRect(0, r.H * 0.3, 1080, r.H); g0.restore();
      r.zona('topo', () => {
        const az = { fill: 'rgba(8,24,58,.86)', size: 34, weight: 700, ls: 4, h: 62, r: 31, color: '#fff', y: 224, upper: true }, s = r.temSelo(), L = s ? 350 : 372, y = !s ? 224 : r.H > 1500 ? r.aoLado().y : (r.areaSelo().y + 28 - (r.zt || { y: 0 }).y) / (r.zt || { k: 1 }).k;
        r.tag(r.d.wd, Object.assign({}, az, { x: s ? 486 : 317, y, minW: L, maxW: s ? L : 440, field: 'data' })); r.tag(r.time(1) ? `às ${r.time(1)}` : '', Object.assign({}, az, { x: s ? 856 : 760, y, minW: L, maxW: s ? L : 440, field: 'hora' }));
      });
      r.zona('gente', () => r.gente(['p2', 'p3', 'p1']));
      r.zona('titulo', () => { const az = r.cor('#04152c'); r.rect(r.lin(0, 740, 0, 1640, [[0, U.rgba(az, 0)], [0.06, U.rgba(az, 0.4)], [0.16, U.rgba(az, 0.74)], [0.62, U.rgba(az, 0.66)], [1, U.rgba(az, 0)]]), -400, 740, 1880, 900); });
      r.zona('gente', () => {
        [['p2', 176, 200], ['p1', 543, 260], ['p3', 908, 210]].forEach(([id, x, w]) => {
          const s = sombra(0.7, 14, 1), p = r.plano || {}, st = r.H > 1500, k = p.gente ? (st ? 1 : 0.8) / p.gente.k : 1, y = p.gente ? ((st ? 806 : 846 * p.titulo.k + p.titulo.dy - 22) - p.gente.dy) / p.gente.k : 806;
          r.text(r.v(id + '_name'), { x, y: y - 62 * k, w: w * (k > 1 ? 1.25 : 1), size: 27 * k, weight: 700, color: '#fff', field: id + '_name', shadow: s, cresce: 'cima' });
          r.text(r.v(id + '_role'), { x, y: y - 26 * k, w: w * (k > 1 ? 1.25 : 1), size: 27 * k, weight: 700, upper: true, color: '#fff', field: id + '_role', shadow: s });
          if (r.v(id + '_role')) r.rrect(r.cor('#6db6ff'), x - 34, y, 68, 5, 2);
        });
      });
      r.zona('titulo', () => {
        const metal = [[0, '#ffffff'], [0.45, '#f3f8fc'], [1, r.cor('#a9cdea')]];
        r.bloco(r.v('titulo1'), [180, 846, 900, 990], { font: FORTE, grad: metal, field: 'titulo1', shadow: { c: 'rgba(1,8,20,.7)', b: 20, y: 5 } });
        r.bloco(r.v('titulo2'), [90, 1056, 990, 1272], { font: FORTE, grad: metal, field: 'titulo2', shadow: { c: 'rgba(1,8,20,.75)', b: 26, y: 7 } });
      });
      r.zona('casal', () => r.person('p4'));
      r.zona('pe', () => {
        r.text(r.v('rotulo').replace(/\s+/, '\n'), { x: r.H > 1500 ? 700 : r.H > 1200 ? 801 : 885, y: r.H > 1500 ? 1428 : r.H > 1200 ? 1500 : 1548, w: 190, lines: 2, size: 26, weight: 700, upper: true, color: '#fff', field: 'rotulo', shadow: sombra(0.6, 10) });
        r.marca({ x: 510, y: 1655, h: 270, w: 640, cor: '#fff', corSim: '#ffffff', layout: 'stack', nome: 'Cinzel' });
        r.text(r.v('endereco'), { x: 510, y: 1852, w: 700, size: 30, weight: 700, upper: true, color: '#fff', field: 'endereco', shadow: sombra(0.5, 10) });
      });
    },
  });

  /* 5 — Milagre */
  T({
    id: 'milagre', name: 'Milagre', livre: true, selos: { story: { gente: [1, 0, 60] } }, quando: 'qua', cat: ['Cultos', 'Círculo de Oração'], color: '#17d8c0', antes: { color: '#10b8a6' }, cena: 'f-milagre', gente: 'g-milagre', base: '#053b33',
    z: { titulo: [1010, 1560], pe: [1600, 1740], topo: [44, 110], sobe: 40 },
    fields: [F.txt('titulo1', 'Primeira linha do título', 'Quarta', 12), F.txt('titulo3', 'Palavra em cursiva', 'do', 6), F.txt('titulo2', 'Segunda linha do título', 'Milagre', 12), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pregador', 'Pr. Rodrigo Ferraz', '', { some: [880, 1010] }), P('p2', 'Convidado (esquerda)', 'Pr. Josué', '', { some: [850, 1000] }), P('p3', 'Convidado (direita)', 'Pr. Natan', '', { some: [820, 960] })],
    oculto: ['p1_name', 'p2_name', 'p3_name', 'endereco'],
    draw(r) {
      const agua = r.cor('#20ecd2');
      r.fundo({ ay: 0 });
      r.zona('gente', () => { r.gente(['p2', 'p3', 'p1']); });
      r.zona('topo', () => H.dh(r, 'tag', `${r.d.dd} ${r.d.month}`, ' - ', r.time(1), { x: r.temSelo() ? 574 : 540, y: 78, size: 44, weight: 800, color: r.cor('#04251f'), fill: agua, padX: 30, h: 70, maxW: 930, field: 'data' }));
      const m0 = r.H > 1500 ? 0.44 : 0.3; r.rect(r.lin(0, r.H * m0, 0, r.H * (m0 + 0.24), [U.rgba(r.cor('#021a16'), 0), U.rgba(r.cor('#021a16'), m0 > 0.4 ? 0.55 : 0.74)]), 0, r.H * m0, 1080, r.H * (1 - m0));
      r.zona('titulo', () => {
        H.names(r, ['p2', 'p1', 'p3'], { y: 935, size: 27, w: 900 });
        r.curva(r.v('titulo1'), { x0: 130, x1: 950, topo: (t) => 1034 + 26 * Math.sin(Math.PI * t), base: (t) => 1216 - 4 * Math.sin(Math.PI * t), font: 'DM Serif Display', color: '#fff', field: 'titulo1' });
        r.text(r.v('titulo3'), { x: 540, y: 1276, w: 300, size: 118, font: 'Playball', weight: 400, color: agua, field: 'titulo3', min: 60 });
        r.curva(r.v('titulo2'), { x0: 92, x1: 988, topo: (t) => 1370 - 6 * Math.sin(Math.PI * t), base: (t) => 1552 - 26 * Math.sin(Math.PI * t), font: 'DM Serif Display', color: agua, field: 'titulo2', sombra: { c: U.rgba(agua, 0.3), b: 26 } });
      });
      r.zona('pe', () => {
        r.marca({ x: 540, y: 1660, h: 112, w: 760, cor: '#fff' });
        r.text(r.v('endereco'), { x: 540, y: 1742, w: 760, size: 28, weight: 600, color: '#d7fff8', field: 'endereco' });
      });
    },
  });

  /* 6 — Noite de Clamor */
  T({
    id: 'clamor', name: 'Noite de Clamor', livre: true, cat: ['Missões', 'Círculo de Oração'], color: '#2c7a56', antes: { color: '#27895a' }, cena: 'f-clamor', gente: 'g-clamor', base: '#3f7a55',
    z: { topo: [318, 424], titulo: [1120, 1480], pe: [1535, 1690], alto: 428, folga: { feed: 150, square: 110 } },
    fields: [F.txt('palavra', 'Palavra grande do fundo', 'Domingo', 10), F.txt('tema', 'Chamada lateral', 'Noite de clamor', 20), F.txt('titulo1', 'Início do título', 'Culto de', 14), F.txt('titulo2', 'Título principal', 'Missões', 12), F.data, F.hora, F.igreja],
    photos: [P('p1', 'Pregador', 'Pr. Wesley Amaral', '', { some: [1030, 1140] })],
    oculto: ['p1_name'],
    draw(r) {
      r.fundo({ ay: 0.35 });
      r.rect(r.lin(0, 0, 0, r.H * 0.42, [U.rgba(r.cor('#173f2a'), 0.62), U.rgba(r.cor('#173f2a'), 0)]), 0, 0, 1080, r.H * 0.42);
      r.zona('topo', () => {
        H.dh(r, 'text', `${r.d.dd} ${r.d.mon}`, ' - ', r.time(1).replace('H', 'h'), { x: 560, y: 352, w: 700, size: 60, font: 'Barlow Condensed', weight: 700, color: '#f6f7ec', ls: 1, field: 'data' });
        r.rect('#f6f7ec', 192, 408, 730, 4);
      });
      r.zona('gente', () => {
        [446, 706].forEach((y, i) => r.folha([40, y - 10, 1050, y + 330], () => r.bloco(r.v('palavra'), [110, y, 980, y + 232], { font: FORTE, color: '#ffffff', skew: 6, field: 'palavra', deco: !!i }), { alpha: i ? 0.42 : 0.96, depois: i ? (g) => { g.globalCompositeOperation = 'destination-out'; g.fillStyle = r.lin(0, y + 40, 0, y + 250, ['rgba(0,0,0,0)', '#000']); g.fillRect(40, y - 10, 1010, 340); } : null }));
        r.person('p1');
      });
      r.zona('titulo', () => {
        r.text(r.v('titulo1'), { x: 104, y: 1172, w: 620, align: 'left', size: 62, weight: 800, upper: true, color: '#fff', field: 'titulo1', shadow: sombra(0.3, 10) });
        r.text(duas(r.v('tema')), { x: 978, y: 1162, w: 320, align: 'right', size: 34, weight: 700, upper: true, lines: 2, lh: 1.08, color: '#fff', field: 'tema', shadow: sombra(0.25, 10) });
        r.bloco(r.v('titulo2'), [102, 1242, 978, 1476], { font: FORTE, align: 'left', color: r.cor('#e6e2b8'), field: 'titulo2' });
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
        r.text(r.v('titulo0'), Object.assign({}, LARGA, { x: 540, y: 1050, w: 900, size: 44, ls: 34, upper: true, color: '#fff', field: 'titulo0' }));
        r.bloco(r.v('titulo1'), [120, 1100, 960, 1262], { font: 'DM Serif Display', grad: ouro, gradDir: 'h', field: 'titulo1' });
        r.bloco(r.v('de'), [172, 1306, 292, 1378], { font: 'DM Serif Display', color: '#fff', field: 'de' });
        r.text(r.v('titulo2'), { x: 612, y: 1364, w: 600, size: 306, font: 'Great Vibes', weight: 400, color: '#fff', line: { c: '#fff', w: 3 }, field: 'titulo2', min: 150, shadow: sombra(0.22, 12, 3) });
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
        /* com o grupo menor, a borda da foto não encosta mais na borda do banner: ela some aos poucos */
        const solta = r.zt && r.zt.k < 0.999, tela = { x: -400, y: -400, w: 1880, h: 2800 }, some = (id, fn) => {
          if (!solta) return fn();
          const b = MOLDES.natalino.p[id].b, v = Math.min(150, b[2] * 0.3);
          r.layer(tela, fn, (q) => { q.globalCompositeOperation = 'destination-in'; q.fillStyle = r.lin(b[0], 0, b[0] + v, 0, ['rgba(0,0,0,0)', 'rgba(0,0,0,1)']); q.fillRect(-400, -400, 1880, 2800); });
        };
        some('p1', () => corta([[0, 0], [600, 0], [480, 330], [0, 905]], 'p1'));
        r.person('p2');
        some('p3', () => r.person('p3'));
      });
      r.zona('titulo', () => {
        const t = r.v('titulo').toUpperCase(), m = t.length > 6 ? Math.ceil(t.length / 2) : t.length, a = t.slice(0, m), b = t.slice(m);
        r.text(r.v('titulo0'), { x: 58, y: 975, w: 520, align: 'left', size: 74, font: 'Barlow', weight: 300, upper: true, color: '#f4e6d8', field: 'titulo0' });
        r.bloco(a, [56, 1024, 588, 1184], { font: 'Barlow', weight: 800, align: 'left', color: ouro, field: 'titulo' });
        r.bloco(b, [56, 1218, 530, 1378], { font: 'Barlow', weight: 800, align: 'left', color: ouro, field: 'titulo' });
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
        r.text(r.v('tipo'), { x: 540, y: 246, w: 760, size: 36, weight: 600, ls: 24, upper: true, color: preto, field: 'tipo' });
      });
      r.zona('gente', () => r.gente(['p1', 'p2', 'p3', 'p5', 'p4']));
      r.zona('titulo', () => {
        r.bloco(r.v('titulo'), [80, 1290, 1000, 1506], { font: FORTE, color: '#14100d', field: 'titulo' });
        D.fila(r, [{ t: r.d.wd, f: 'data' }, { t: `${r.d.d} ${r.d.month}`, f: 'data' }, { t: r.time(1), f: 'hora' }], { x: 540, y: 1606, w: 930, size: 42, weight: 800, color: '#14100d', gap: 25, sep: (x) => r.circle('#14100d', x, 1606, 7) });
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
        const x = r.temSelo() && r.H > 1500 ? 560 : 540;
        r.rrect(null, x - 268, 192, 536, 80, 40, { c: cr, w: 3 });
        D.fila(r, [{ t: r.d.wd, f: 'data', weight: 800 }, { t: r.time(1), f: 'hora', weight: 500 }], { x, y: 232, w: 480, size: 44, color: cr, gap: 16, sep: D.traco(r, 232, cr, 44, 3) });
      });
      r.zona('gente', () => { r.person('p1'); r.text(r.v('p1_name'), { x: 800, y: 965, w: 420, size: 30, weight: 700, color: cr, field: 'p1_name', shadow: sombra(0.7, 12) }); });
      const f0 = r.H > 1500 ? 0.45 : 0.32; r.rect(r.lin(0, r.H * f0, 0, r.H * (f0 + 0.17), ['rgba(16,2,1,0)', `rgba(16,2,1,${f0 > 0.4 ? 0.5 : 0.7})`]), 0, r.H * f0, 1080, r.H * (1 - f0));
      r.zona('titulo', () => {
        const op = { font: 'Gloock', weight: 400, grad: g, gradDir: 'h', shadow: { c: 'rgba(0,0,0,.55)', b: 22, y: 6 }, upper: false };
        r.bloco(r.v('titulo1'), [130, 1010, 950, 1186], Object.assign({ field: 'titulo1' }, op));
        r.bloco(r.v('titulo2'), [90, 1284, 990, 1450], Object.assign({ field: 'titulo2' }, op));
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
