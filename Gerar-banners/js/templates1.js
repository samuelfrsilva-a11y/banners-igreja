/* Modelos 1 a 10 */
(function () {
  const person = (id, label, name, role, box, fx) => ({ id, label, name, role, box, fx: fx || {} });

  /* 1 — Bússola (missões, terracota) */
  T({
    id: 'bussola', name: 'Bússola', cat: ['Missões'], color: '#e0584a',
    fields: [F.txt('titulo1', 'Início do título', 'Culto de', 16), F.txt('titulo2', 'Título principal', 'Missões', 14), F.data, F.hora, F.igreja],
    photos: [person('p1', 'Missionário(a)', 'Maria Souza', 'Testemunho / Missionário', { x: 190, y: 800, w: 700, h: 800 }, { fadeB: 0.8, shadow: { c: 'rgba(60,0,0,.35)', b: 30, y: 14 } })],
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 0, 1920, [c.hsl(-4, 78, 70), c.main, c.hsl(0, 72, 34)]));
      r.glow(260, 300, 700, '#ffffff', 0.28); r.glow(900, 1100, 560, c.hsl(0, 85, 28), 0.3); r.glow(120, 1180, 560, c.hsl(0, 80, 16), 0.8);
      [250, 340, 450].forEach((k) => r.circle(null, 560, 360, k, { c: 'rgba(255,255,255,.16)', w: 4 }));
      r.rect(r.lin(0, 1380, 0, 1920, ['rgba(0,0,0,0)', U.rgba(c.deep, 0.6)]), 0, 1380, 1080, 540);
      r.noise(0.05, 'overlay');
      H.compass(r, 850, 430, 100, c.hsl(0, 60, 20), 0.95);
      r.text(r.v('titulo1'), { x: 70, y: 395, w: 560, align: 'left', size: 150, font: 'Anton', upper: true, color: c.hsl(0, 70, 30), field: 'titulo1', min: 90 });
      r.text(r.v('titulo2'), { x: 540, y: 655, w: 950, size: 300, font: 'Anton', upper: true, color: U.lum(c.main) < 0.12 ? '#fff' : c.hsl(0, 35, 13), field: 'titulo2', min: 120 });
      r.person('p1');
      const role = r.v('p1_role').split('/').map((s) => s.trim()).filter(Boolean);
      role.forEach((t, i) => r.text(t + (i < role.length - 1 ? ' /' : ''), { x: 60, y: 1140 + i * 54, w: 300, align: 'left', size: 46, weight: i ? 800 : 500, color: '#fff', field: 'p1_role' }));
      r.text(r.v('p1_name'), { x: 60, y: 1140 + role.length * 54 + 14, w: 300, align: 'left', size: 36, weight: 700, color: '#fff', field: 'p1_name', cresce: 'baixo' });
      H.dateRow(r, { y: 1620, x0: 60, x1: 1020, left: r.d.d + ' ' + r.d.month, right: r.time(1), size: 78, color: '#fff' });
      r.brand({ x: 540, y: 1770, w: 880, lh: 125, layout: 'row', name: { size: 54, weight: 800 } });
    },
  });

  /* 2 — Servir (papel claro, verde) */
  T({
    id: 'servir', name: 'Chamados', cat: ['Domingo', 'Conferências e séries'], color: '#1e9a4b',
    fields: [F.txt('titulo1', 'Início do título', 'Chamados para', 18), F.txt('titulo2', 'Palavra de destaque', 'Servir', 10), F.verso, F.ref, F.data, F.hora, F.igreja],
    photos: [person('p1', 'Pregador', 'Pr. Carlos Almeida', '', { x: 140, y: 250, w: 800, h: 900 }, { fadeB: 0.86, desce: 0.7 })],
    draw(r) {
      const c = r.c;
      r.paper('#f4f3f0', 0.07);
      r.glow(540, 1650, 700, c.main, 0.12);
      H.dh(r, 'tag', `${r.d.dd}/${r.d.mm}  ${r.d.wd}`, '  /  ', r.time(1), { x: 540, y: 175, size: 38, weight: 800, ls: 3, color: '#fff', fill: U.ajusta(c.base, '#ffffff', 4.8), padX: 34, h: 66, maxW: 960, field: 'data' });
      r.person('p1');
      r.text(r.v('p1_name'), { x: 540, y: 1170, w: 700, size: 32, weight: 700, color: c.dark, ls: 2, upper: true, field: 'p1_name' });
      r.text(r.v('titulo1'), { x: 540, y: 1280, w: 900, size: 150, font: 'Anton', upper: true, grad: [U.ajusta(c.base, '#f4f3f0', 5), c.dark], field: 'titulo1', min: 90 });
      r.text(r.v('titulo2'), { x: 540, y: 1488, w: 940, size: 330, font: 'Anton', upper: true, grad: [U.ajusta(c.base, '#f4f3f0', 3.2), U.ajusta(c.mid, '#f4f3f0', 6.5)], field: 'titulo2', min: 140 });
      const v = r.v('verso'), ref = r.v('ref');
      r.text((v ? `“${v}” ` : '') + ref, { x: 540, y: 1730, w: 860, lines: 3, size: 32, weight: 600, color: '#2c2c2c', lh: 1.25, field: 'verso', min: 24 });
      r.brand({ x: 540, y: 1852, w: 760, lh: 74, layout: 'row', mono: c.dark, name: { size: 44, weight: 800, color: c.dark } });
    },
  });

  /* 3 — Nações (missões, bandeiras desfocadas) */
  T({
    id: 'nacoes', name: 'Nações', cat: ['Missões'], color: '#d8281f',
    fields: [F.txt('titulo1', 'Início do título', 'Culto de', 14), F.txt('titulo2', 'Título principal', 'Missões', 12), F.txt('info1', 'Programação (linha 1)', 'Palavra e oração', 24), F.txt('info2', 'Programação (linha 2)', 'Louvor: coral misto', 24), Object.assign({}, F.ref, { def: 'Marcos 16:15' }), Object.assign({}, F.verso, { def: 'Ide por todo o mundo e pregai o evangelho.' }), F.data, F.hora, F.igreja],
    photos: [person('p1', 'Pregador', 'Pr. Daniel Costa', '', { x: 50, y: 300, w: 740, h: 960 }, { fadeB: 0.8 })],
    oculto: ['info1', 'info2'], // começa fora do banner; a pessoa liga se quiser
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 0, 1920, [c.hsl(0, 70, 26), c.hsl(0, 78, 16), c.hsl(0, 70, 9)]));
      const cols = ['#e63946', '#ffffff', '#1d4ed8', '#f4c20d', '#16a34a', '#ff7a18', '#b91c1c', '#ffffff'];
      r.layer({ x: 0, y: 0, w: 1080, h: 1920 }, () => {
        const g = r.ctx, rnd = U.rng(5);
        for (let i = 0; i < 56; i++) {
          const a = rnd() * 6.28, rad = 470 + rnd() * 190;
          const bot = i > 40;
          const x = bot ? rnd() * 1080 : 540 + Math.cos(a) * rad * 1.05, y = bot ? 1560 + rnd() * 380 : 770 + Math.sin(a) * rad * 1.1;
          g.save(); g.translate(x, y); g.rotate(a + 1.57 + rnd() - 0.5); g.fillStyle = cols[i % cols.length]; g.globalAlpha = 0.8; g.fillRect(-76, -52, 152, 104); g.restore();
        }
      }, null, { blur: 38, alpha: 0.85 });
      r.glow(540, 800, 600, '#2a0505', 0.78); r.glow(540, 1280, 600, U.ajusta(c.hsl(10, 95, 40), '#ffb82a', 4), 0.25);
      r.vignette('#1a0202', 0.7, 0.35);
      r.bokeh(11, 22, '#ffb347', { a0: 0.1, a1: 0.35, min: 14, max: 60, area: { x: 0, y: 0, w: 1080, h: 1000 } });
      r.person('p1');
      r.text(`${r.d.dd}.${r.d.mon}`, { x: 1040, y: 640, w: 300, align: 'right', size: 124, font: 'Anton', color: '#fff6e8', field: 'data' });
      r.text(r.time(1), { x: 1040, y: 770, w: 300, align: 'right', size: 124, font: 'Anton', color: '#fff6e8', field: 'hora' });
      r.text(r.v('info1'), { x: 1040, y: 920, w: 290, align: 'right', size: 32, weight: 700, color: '#fff', upper: true, lines: 2, field: 'info1' });
      r.text(r.v('info2'), { x: 1040, y: 1010, w: 290, align: 'right', size: 32, weight: 700, color: '#fff', upper: true, lines: 2, field: 'info2' });
      r.text(r.v('p1_name'), { x: 540, y: 1500, w: 800, align: 'center', size: 32, weight: 700, color: '#ffe0b0', upper: true, ls: 3, field: 'p1_name' });
      r.text(r.v('titulo1'), { x: 70, y: 1050, w: 700, align: 'left', size: 150, font: 'Anton', upper: true, grad: ['#ffd23f', '#ff9a1f'], field: 'titulo1', min: 90 });
      r.text(r.v('titulo2'), { x: 540, y: 1310, w: 950, size: 330, font: 'Anton', upper: true, grad: ['#ffb82a', '#f8641f', '#e5301f'], field: 'titulo2', min: 150, shadow: { c: 'rgba(0,0,0,.35)', b: 20, y: 10 } });
      const v = r.v('verso'), ref = r.v('ref');
      r.text(`${ref ? ref + ' ' : ''}${v}`, { x: 540, y: 1554, anchor: 'top', w: 860, lines: 5, size: 30, weight: 600, color: '#ffe6c4', upper: true, ls: 1, lh: 1.2, h: 158, field: 'verso', min: 22 });
      r.brand({ x: 540, y: 1750, w: 760, lh: 110, layout: 'row', name: { size: 46, weight: 800, color: '#fff' } });
    },
  });

  /* 4 — Aliança (azul, cromado, 3 + 2 pessoas) */
  T({
    id: 'alianca', name: 'Aliança', quando: 'qua', cat: ['Oração e vigília', 'Quarta e quinta'], color: '#2a6fd9',
    fields: [F.txt('titulo1', 'Início do título', 'Quarta', 12), F.txt('titulo2', 'Título principal', 'Profética', 12), F.txt('titulo3', 'Palavra em letra cursiva', 'Fé', 8), F.data, F.hora, F.igreja, F.endereco],
    photos: [
      person('p1', 'Preletor', 'Pr. Anderson Lima', 'Preletor', { x: 290, y: 215, w: 500, h: 640 }, { fadeB: 0.86 }),
      person('p2', 'Direção (esquerda)', 'Rafael Nunes', 'Direção', { x: -30, y: 285, w: 420, h: 570 }, { fadeB: 0.8 }),
      person('p3', 'Direção (direita)', 'Camila Rocha', 'Direção', { x: 690, y: 285, w: 420, h: 570 }, { fadeB: 0.8 }),
      person('p4', 'Pastora local', 'Pra. Lúcia', 'Pastores locais', { x: 570, y: 1372, w: 270, h: 350 }, { fadeB: 0.88 }),
      person('p5', 'Pastor local', 'Pr. Marcos', '', { x: 770, y: 1372, w: 280, h: 350 }, { fadeB: 0.88 }),
    ],
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 0, 1920, [c.hsl(0, 70, 22), c.hsl(0, 75, 12), c.hsl(0, 70, 8)]));
      r.layer({ x: 0, y: 0, w: 1080, h: 1920 }, () => {
        const g = r.ctx, rnd = U.rng(9);
        for (let i = 0; i < 34; i++) {
          const x = rnd() * 1080, y = i < 14 ? rnd() * 380 : 700 + rnd() * 1200, rx = 120 + rnd() * 240, ry = 50 + rnd() * 110;
          g.fillStyle = `rgba(190,215,255,${0.12 + rnd() * 0.16})`; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.3); g.fill();
        }
      }, null, { blur: 46 });
      r.beam(540, -60, 540, 1000, 18, 560, '#cfe6ff', 0.5);
      r.glow(540, 520, 520, c.hsl(0, 100, 62), 0.28);
      r.tag(`${r.d.wd} ${r.d.dd}/${r.d.mm}`, { x: 290, y: 120, size: 42, ls: 4, field: 'data', color: '#fff', fill: 'rgba(5,25,70,.6)', stroke: { c: c.hsl(0, 70, 55), w: 3 }, r: 36, h: 78, minW: 330, font: 'Montserrat', weight: 800 });
      r.tag('ÀS ' + r.time(1), { x: 820, y: 120, size: 42, ls: 4, field: 'hora', color: '#fff', fill: 'rgba(5,25,70,.6)', stroke: { c: c.hsl(0, 70, 55), w: 3 }, r: 36, h: 78, minW: 330, font: 'Montserrat', weight: 800 });
      r.person('p2'); r.person('p3'); r.person('p1');
      [['p2', 200], ['p1', 540], ['p3', 880]].forEach(([id, x]) => {
        r.text(r.v(id + '_name'), { x, y: 868, w: 340, size: 36, weight: 800, color: '#fff', field: id + '_name', cresce: 'cima', shadow: { c: 'rgba(0,0,0,.6)', b: 8, y: 2 } });
        const f = r.text(r.v(id + '_role'), { x, y: 912, w: 320, size: 27, weight: 700, color: '#fff', upper: true, ls: 3, field: id + '_role', cresce: 'baixo' });
        if (f && f.lines === 1) r.rect(c.vivid, x - 36, 940, 72, 5);
      });
      r.text(r.v('titulo1'), { x: 62, y: 1008, w: 600, align: 'left', size: 114, font: 'Montserrat', weight: 800, upper: true, ls: 4, color: '#fff', field: 'titulo1', min: 70 });
      r.layer({ x: 30, y: 1060, w: 1020, h: 360 }, () => {
        r.text(r.v('titulo2'), { x: 540, y: 1250, w: 1000, size: 300, font: 'Anton', upper: true, color: '#fff', field: 'titulo2', min: 130 });
      }, (g) => { g.globalCompositeOperation = 'source-atop'; g.fillStyle = r.lin(0, 1150, 0, 1360, [[0, '#ffffff'], [0.48, '#c4d6f0'], [0.52, '#8fb0de'], [1, '#eef5ff']]); g.fillRect(0, 1060, 1080, 360); }, null);
      r.text(r.v('titulo3'), { x: 868, y: 1000, w: 330, size: 150, font: 'Great Vibes', weight: 400, color: '#fff', field: 'titulo3', rot: -8, min: 100, shadow: { c: c.hsl(0, 100, 60), b: 24 } });
      r.person('p4'); r.person('p5');
      r.rect(r.lin(0, 1560, 0, 1740, ['rgba(4,14,40,0)', 'rgba(4,14,40,.85)']), 0, 1560, 1080, 360);
      H.casal(r, 'p4_name', 'p5_name', { x: 810, y: 1690, w: 480, size: 34, weight: 800, color: '#fff', field: 'p4_name', cresce: 'cima' });
      r.text(r.v('p4_role'), { x: 810, y: 1734, w: 460, size: 27, weight: 700, color: '#fff', upper: true, ls: 3, field: 'p4_role' });
      r.brand({ x: 300, y: 1590, w: 480, lh: 210, layout: 'stack', name: { size: 56, font: 'Playfair Display', weight: 700, color: '#fff', upper: false }, mono: '#ffd45a' });
      r.line('#e8b923', 200, 1650, 400, 1650, 5);
      r.text(r.v('endereco'), { x: 540, y: 1840, w: 960, size: 36, weight: 700, color: '#fff', upper: true, ls: 2, field: 'endereco' });
    },
  });

  /* 5 — Milagre (verde-água, serifada alta) */
  T({
    id: 'milagre', name: 'Milagre', quando: 'qua', cat: ['Quarta e quinta', 'Oração e vigília'], color: '#10b8a6',
    fields: [F.txt('titulo1', 'Primeira linha do título', 'Quarta', 12), F.txt('titulo3', 'Palavra em cursiva', 'do', 6), F.txt('titulo2', 'Segunda linha do título', 'Milagre', 12), F.data, F.hora, F.igreja, F.endereco],
    photos: [
      person('p1', 'Pregador', 'Pr. Rodrigo Ferraz', '', { x: 190, y: 190, w: 700, h: 860 }, { fadeB: 0.8 }),
      person('p2', 'Convidado (esquerda)', 'Pr. Josué', '', { x: -70, y: 250, w: 520, h: 700 }, { fadeB: 0.8 }),
      person('p3', 'Convidado (direita)', 'Pr. Tiago', '', { x: 630, y: 250, w: 520, h: 700 }, { fadeB: 0.8 }),
    ],
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 0, 1920, [c.hsl(0, 70, 22), c.hsl(0, 80, 12), c.hsl(0, 85, 6)]));
      r.glow(200, 300, 520, c.hsl(0, 90, 40), 0.35); r.glow(950, 700, 460, c.hsl(10, 90, 35), 0.3);
      r.circle(r.rad(540, 560, 0, 430, ['#ffffff', 'rgba(255,255,255,.92)', U.rgba(c.pale, 0)]), 540, 560, 430);
      if (r.mostra('data') || r.mostra('hora')) { r.rect(c.vivid, 0, 0, 1080, 150); r.rect(r.lin(0, 0, 0, 150, ['rgba(255,255,255,.35)', 'rgba(255,255,255,0)']), 0, 0, 1080, 150); }
      H.dh(r, 'text', `${r.d.dd} ${r.d.month}`, ' - ', r.time(1), { x: 540, y: 78, w: 980, size: 78, font: 'Anton', color: c.deep, field: 'data', min: 40 });
      r.person('p2'); r.person('p3'); r.person('p1');
      r.text(r.v('titulo1'), { x: 540, y: 1100, w: 940, size: 300, font: 'Bodoni Moda', weight: 700, upper: true, color: '#fff', field: 'titulo1', min: 120, shadow: { c: 'rgba(0,0,0,.35)', b: 16, y: 6 } });
      r.text(r.v('titulo2'), { x: 540, y: 1340, w: 940, size: 300, font: 'Bodoni Moda', weight: 700, upper: true, grad: [c.vivid, c.soft], field: 'titulo2', min: 120, shadow: { c: U.rgba(c.main, 0.6), b: 24 } });
      r.text(r.v('titulo3'), { x: 440, y: 1170, w: 260, size: 150, font: 'Great Vibes', weight: 400, color: c.vivid, field: 'titulo3', rot: -6, shadow: { c: 'rgba(0,0,0,.4)', b: 10 } });
      H.names(r, ['p1', 'p2', 'p3'], { y: 1520, size: 32, color: '#e2f6f3', ls: 1 });
      r.brand({ x: 540, y: 1660, w: 760, lh: 120, layout: 'row', name: { size: 50, weight: 800 }, mono: '#fff' });
      r.text(r.v('endereco'), { x: 540, y: 1810, w: 940, size: 34, weight: 600, color: '#e2f6f3', upper: true, ls: 2, field: 'endereco' });
    },
  });

  /* 6 — Clamor (verde, palavra enorme atrás) */
  T({
    id: 'clamor', name: 'Noite de Clamor', cat: ['Missões', 'Oração e vigília'], color: '#27895a',
    fields: [F.txt('palavra', 'Palavra grande do fundo', 'Domingo', 10), F.txt('tema', 'Chamada lateral', 'Noite de clamor', 20), F.txt('titulo1', 'Início do título', 'Culto de', 14), F.txt('titulo2', 'Título principal', 'Missões', 12), F.data, F.hora, F.igreja],
    photos: [person('p1', 'Pregador', 'Pr. Wesley Amaral', '', { x: 170, y: 500, w: 740, h: 900 }, { fadeB: 0.78 })],
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 0, 1920, [c.hsl(2, 42, 52), c.hsl(0, 55, 33), c.hsl(0, 70, 16)]));
      r.layer({ x: 0, y: 0, w: 1080, h: 700 }, () => { r.poly('rgba(255,255,255,.22)', [[600, 0], [1080, 0], [1080, 380], [800, 300]]); r.poly('rgba(255,255,255,.14)', [[0, 150], [500, 0], [620, 80], [0, 460]]); }, null, { blur: 26 });
      r.glow(540, 700, 520, '#ffffff', 0.12);
      r.noise(0.06, 'overlay');
      H.dh(r, 'text', `${r.d.dd} ${r.d.mon}`, ' - ', r.time(1), { x: 540, y: 196, w: 820, size: 76, weight: 800, color: c.deep, field: 'data', min: 36 });
      if (r.mostra('data') || r.mostra('hora')) r.rect(c.deep, 130, 262, 820, 6);
      H.bigWord(r, r.v('palavra'), { y: 460, size: 330, color: '#f2f0e6', field: 'palavra', w: 1020, alpha: 0.96 });
      r.person('p1');
      r.rect(r.lin(0, 1180, 0, 1500, ['rgba(0,0,0,0)', U.rgba(c.dark, 0.9)]), 0, 1180, 1080, 740);
      r.tag(r.v('tema'), { x: 70, y: 860, align: 'left', size: 42, font: 'Anton', weight: 400, color: '#fff', fill: U.rgba(c.deep, 0.88), upper: true, padX: 22, h: 70, maxW: 330, ls: 1, field: 'tema', min: 24 });
      r.tag(r.v('titulo1'), { x: 70, y: 956, align: 'left', size: 60, font: 'Anton', weight: 400, color: c.deep, fill: '#f1ead0', upper: true, padX: 24, h: 92, maxW: 420, ls: 1, field: 'titulo1', min: 24 });
      r.text(r.v('titulo2'), { x: 540, y: 1135, w: 940, size: 330, font: 'Anton', upper: true, color: '#f1ead0', field: 'titulo2', min: 150, shadow: { c: 'rgba(0,0,0,.25)', b: 20, y: 8 } });
      r.text(r.v('p1_name'), { x: 540, y: 1330, w: 820, size: 36, weight: 700, color: '#f1ead0', ls: 4, upper: true, field: 'p1_name' });
      r.brand({ x: 540, y: 1590, w: 860, lh: 130, layout: 'row', name: { size: 56, weight: 700, color: '#fff', upper: false }, mono: '#fff' });
    },
  });

  /* 7 — Natal (vermelho festivo, 3 pessoas) */
  T({
    id: 'natal', cena: 'galho', name: 'Natal Especial', quando: 'natal', cat: ['Natal'], color: '#c4161c',
    fields: [F.txt('titulo0', 'Chamada do título', 'Culto', 12), F.txt('titulo1', 'Título em destaque', 'Especial', 12), F.txt('titulo2', 'Palavra em cursiva', 'Natal', 10), F.txt('de', 'Ligação', 'de', 5), F.txt('rotulo', 'Rótulo dos pastores', 'Pastores:', 18), F.data, F.hora, F.hora2, F.igreja, F.endereco],
    photos: [
      person('p1', 'Pastor presidente (centro)', 'Pr. Samuel Reis', 'Pastor presidente', { x: 290, y: 410, w: 500, h: 650 }, { fadeB: 0.82 }),
      person('p2', 'Convidado (esquerda)', 'Pr. Elias Prado', 'Preletor convidado', { x: 20, y: 450, w: 440, h: 600 }, { fadeB: 0.8 }),
      person('p3', 'Louvor (direita)', 'Lucas Brandão', 'Ministração de louvor', { x: 620, y: 450, w: 440, h: 600 }, { fadeB: 0.8 }),
    ],
    oculto: ['rotulo'], // começa fora do banner; a pessoa liga se quiser
    draw(r) {
      const c = r.c;
      r.bg(r.rad(540, 700, 80, 1500, [U.ajusta(c.hsl(0, 85, 38), '#ffffff', 6.5), U.ajusta(c.hsl(0, 85, 24), '#ffffff', 10), c.hsl(0, 80, 10)]));
      r.bokeh(21, 22, '#ffd27a', { a0: 0.08, a1: 0.42, min: 6, max: 36, area: { x: 0, y: 0, w: 1080, h: 960 } });
      const sg = { c: 'rgba(0,0,0,.45)', b: 34, x: 10, y: 22 };
      r.recorte('galho', -46, -34, 660, { sombra: sg }); r.recorte('galho', 560, -60, 580, { espelha: true, sombra: sg });
      r.brand({ x: 540, y: 250, w: 520, lh: 120, layout: 'stack', name: { size: 50, font: 'Playfair Display', weight: 700, color: '#ffd9a0', upper: false }, mono: '#ffd9a0' });
      r.person('p2'); r.person('p3'); r.person('p1');
      r.text(r.v('titulo0'), { x: 540, y: 1000, w: 600, size: 58, weight: 700, upper: true, ls: 40, color: '#fff', field: 'titulo0' });
      r.text(r.v('titulo1'), { x: 540, y: 1140, w: 960, size: 230, font: 'Yeseva One', upper: true, grad: ['#ffc247', '#f08a1e', '#e0561b'], field: 'titulo1', min: 100, shadow: { c: 'rgba(0,0,0,.35)', b: 14, y: 6 } });
      r.text(r.v('de'), { x: 190, y: 1330, w: 200, size: 130, font: 'Playfair Display', weight: 700, upper: true, color: '#fff', field: 'de' });
      r.text(r.v('titulo2'), { x: 640, y: 1320, w: 680, size: 340, font: 'Great Vibes', weight: 400, color: '#fff', field: 'titulo2', min: 120, shadow: { c: 'rgba(0,0,0,.4)', b: 14, y: 4 } });
      r.text(r.v('rotulo'), { x: 540, y: 1528, w: 600, size: 30, weight: 700, upper: true, ls: 14, color: '#ffd9a0', field: 'rotulo' });
      [['p2', 190], ['p1', 540], ['p3', 890]].forEach(([id, x]) => {
        r.text(r.v(id + '_name'), { x: x, y: 1586, w: 330, size: 32, weight: 700, color: '#ffd9a0', field: id + '_name', cresce: 'cima' });
        r.text(r.v(id + '_role'), { x: x, y: 1642, w: 320, size: 30, weight: 800, color: '#fff', upper: true, lines: 2, lh: 1.05, field: id + '_role', min: 22 });
      });
      r.rect('rgba(255,217,160,.55)', 70, 1712, 940, 3);
      r.text(`${r.d.dd} DE ${r.d.month}`, { x: 70, y: 1770, w: 560, align: 'left', size: 58, weight: 800, color: '#fff', field: 'data', min: 34 });
      H.dh(r, 'text', `${r.d.wd}`, ', ', `${r.time(1)}${r.time(2) ? ' E ' + r.time(2) : ''}`, { x: 70, y: 1834, w: 560, align: 'left', size: 38, weight: 700, color: '#ffd9a0', field: 'hora', min: 26 });
      r.text(r.v('endereco'), { x: 1010, y: 1800, w: 340, align: 'right', size: 30, weight: 600, ls: 1, color: '#fff', upper: true, lines: 3, lh: 1.2, field: 'endereco', min: 22 });
    },
  });

  /* 8 — Natalino (faixas diagonais, vinho e dourado) */
  T({
    id: 'natalino', cena: 'galho', name: 'Natalino', quando: 'natal', cat: ['Natal'], color: '#8a1f33',
    fields: [F.txt('titulo0', 'Chamada do título', 'Culto', 12), F.txt('titulo', 'Título', 'Natalino', 14), F.data, F.hora, F.igreja, F.endereco],
    photos: [
      person('p1', 'Ministro (alto, esquerda)', 'Pr. Osias', '', { x: -30, y: 40, w: 640, h: 760 }, { fadeB: 0.9, ay: 0 }),
      person('p2', 'Pregador (centro)', 'Pr. Gabriel', '', { x: 250, y: 440, w: 720, h: 840 }, { fadeB: 0.78 }),
      person('p3', 'Cantora (embaixo, direita)', 'Priscila', '', { x: 610, y: 1250, w: 500, h: 680 }, { fadeB: 0.96 }),
    ],
    draw(r) {
      const c = r.c, g = r.ctx;
      r.bg(r.lin(0, 0, 1080, 1920, [c.hsl(0, 60, 22), c.hsl(0, 55, 12), c.hsl(0, 60, 7)]));
      const strip = (poly, fill, fn) => { g.save(); g.beginPath(); poly.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.clip(); if (fill) { g.fillStyle = fill; g.fillRect(0, 0, 1080, 1920); } fn && fn(); g.restore(); };
      const A = [[0, 0], [900, 0], [0, 900]], B = [[960, 0], [1080, 0], [1080, 1010], [0, 1920 - 340], [0, 960]], C = [[1080, 1110], [1080, 1920], [200, 1920]];
      strip(A, r.lin(0, 0, 700, 700, [c.hsl(15, 70, 30), c.hsl(0, 50, 15)]), () => { r.glow(150, 250, 460, '#ffb066', 0.4); r.person('p1'); });
      strip([[920, 0], [1080, 0], [1080, 1020], [0, 1920 - 440], [0, 1000]], r.lin(0, 0, 1080, 1100, [c.hsl(0, 45, 22), c.hsl(0, 55, 14)]), () => { r.glow(700, 700, 520, c.hsl(0, 90, 40), 0.35); r.person('p2'); });
      strip(C.concat([[1080, 1110]]), r.lin(1080, 1100, 400, 1920, [c.hsl(0, 55, 18), c.hsl(0, 55, 10)]), () => { r.glow(900, 1400, 420, '#d69a6a', 0.35); });
      r.line('rgba(224,184,110,.8)', 910, 0, 0, 910, 3); r.line('rgba(224,184,110,.8)', 1080, 1020, 0, 1480 + 0, 3);
      r.recorte('galho', 440, -40, 690, { espelha: true, sombra: { c: 'rgba(0,0,0,.5)', b: 36, x: -8, y: 24 } });
      r.person('p3');
      r.bokeh(3, 14, '#ffdc9a', { a0: 0.08, a1: 0.4, min: 8, max: 28, area: { x: 520, y: 0, w: 560, h: 800 } });
      r.text(r.v('titulo0'), { x: 60, y: 1050, w: 400, align: 'left', size: 64, weight: 500, color: '#f4e3c0', upper: true, ls: 6, field: 'titulo0' });
      const t = r.v('titulo').toUpperCase(), half = Math.ceil(t.length / 2);
      r.text(t.slice(0, half), { x: 60, y: 1235, w: 560, align: 'left', size: 250, font: 'Anton', grad: ['#f3d796', '#d9a85c'], field: 'titulo', min: 100 });
      r.text(t.slice(half), { x: 60, y: 1465, w: 560, align: 'left', size: 250, font: 'Anton', grad: ['#f3d796', '#d9a85c'], field: 'titulo', min: 100 });
      H.dateRow(r, { y: 1648, x0: 60, x1: 560, left: `${r.d.dd}.${r.d.mon}`, right: r.time(1), size: 76, font: 'Anton', color: '#f4e3c0' });
      r.text(r.v('endereco'), { x: 60, y: 1800, w: 540, align: 'left', size: 28, weight: 600, ls: 1, color: '#f4e3c0', upper: true, field: 'endereco', min: 22, cresce: 'baixo' });
      r.brand({ x: 60, y: 1868, w: 560, lh: 70, layout: 'row', align: 'left', name: { size: 42, font: 'Playfair Display', weight: 700, color: '#f4e3c0', upper: false }, mono: '#f4e3c0' });
      H.names(r, ['p1', 'p2', 'p3'], { x: 60, y: 1734, w: 540, align: 'left', size: 28, ls: 0, lh: 1.15, color: '#f0cf90', min: 20 });
    },
  });

  /* 9 — Aviva-nos (creme e laranja, 5 pessoas) */
  T({
    id: 'aviva', name: 'Aviva-nos', cat: ['Conferências e séries', 'Domingo'], color: '#f07a1c',
    fields: [F.txt('tipo', 'Tipo do evento', 'Conferência', 20), F.txt('titulo', 'Título', 'Aviva-nos', 14), F.txt('nota', 'Frase final', 'Vagas limitadas', 30), F.data, F.hora, F.igreja, F.endereco],
    photos: [
      person('p1', 'Pessoa 1 (alto, esquerda)', 'Marcos', 'Pastor presidente', { x: 60, y: 360, w: 500, h: 640 }, { fadeB: 0.96, ay: 0 }),
      person('p2', 'Pessoa 2 (alto, direita)', 'Bianca', 'Ministra de louvor', { x: 520, y: 360, w: 500, h: 640 }, { fadeB: 0.96, ay: 0 }),
      person('p3', 'Pessoa 3 (embaixo, esquerda)', 'Carlos', 'Pregador convidado', { x: 10, y: 690, w: 390, h: 600 }, { fadeB: 0.78 }),
      person('p4', 'Pessoa 4 (embaixo, centro)', 'Rafael', 'Banda louvor', { x: 300, y: 650, w: 480, h: 640 }, { fadeB: 0.76 }),
      person('p5', 'Pessoa 5 (embaixo, direita)', 'Jonas', 'Ministração especial', { x: 680, y: 690, w: 390, h: 600 }, { fadeB: 0.78 }),
    ],
    oculto: ['nota'], // começa fora do banner; a pessoa liga se quiser
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 0, 1920, ['#fbf3ea', '#fbece0', U.mix('#fbe3cf', c.main, 0.3)]));
      r.circle(r.rad(540, 940, 80, 520, [c.hsl(0, 95, 66), c.main, U.rgba(c.main, 0.0)]), 540, 940, 520);
      r.rect(r.lin(0, 1250, 0, 1920, [U.rgba(c.main, 0), U.rgba(c.hsl(0, 90, 70), 0.35)]), 0, 1250, 1080, 670);
      r.brand({ x: 540, y: 150, w: 600, lh: 130, layout: 'row', name: { size: 44, weight: 800, color: '#2b2118' }, mono: c.dark });
      r.text(r.v('tipo'), { x: 540, y: 285, w: 900, size: 34, weight: 600, ls: 36, color: '#3a2e24', upper: true, field: 'tipo', min: 20 });
      r.person('p1'); r.person('p2'); r.person('p3'); r.person('p5'); r.person('p4');
      r.text(r.v('titulo'), { x: 540, y: 1355, w: 1000, size: 280, font: 'Bodoni Moda', weight: 900, upper: true, color: '#17120d', field: 'titulo', min: 110, ls: -2 });
      H.dh(r, 'text', `${r.d.wd} • ${r.d.d} ${r.d.month}`, ' • ', r.time(1), { x: 540, y: 1522, w: 1000, size: 46, weight: 800, ls: 2, color: '#17120d', field: 'data', min: 26 });
      ['p1', 'p2', 'p3', 'p4', 'p5'].forEach((id, i) => {
        const x = 124 + i * 208;
        r.text(r.v(id + '_name'), { x, y: 1622, w: 200, size: 30, weight: 800, color: '#17120d', upper: true, field: id + '_name', min: 16, cresce: 'cima' });
        r.text(r.v(id + '_role'), { x, y: 1676, w: 202, size: 26, weight: 600, color: '#3a2e24', upper: true, lines: 3, lh: 1.1, field: id + '_role', min: 18 });
      });
      r.text(r.v('endereco'), { x: 540, y: 1776, w: 960, size: 32, weight: 600, ls: 3, color: '#3a2e24', upper: true, field: 'endereco' });
      r.text(r.v('nota'), { x: 540, y: 1846, w: 900, size: 36, weight: 800, ls: 3, color: '#17120d', upper: true, field: 'nota' });
    },
  });

  /* 10 — Fogo (vermelho/laranja, letra gótica) */
  T({
    id: 'fogo', name: 'Quarta de Fogo', quando: 'qua', cat: ['Oração e vigília', 'Quarta e quinta'], color: '#e0391f',
    fields: [F.txt('titulo1', 'Primeira linha', 'Quarta', 12), F.txt('titulo2', 'Segunda linha', 'Profética', 12), F.txt('fundo', 'Palavra gigante do fundo', 'Profecia', 10), F.data, F.hora, F.igreja, F.endereco],
    photos: [person('p1', 'Pregador', 'Pr. Josias Meireles', '', { x: -10, y: 240, w: 1100, h: 1130 }, { fadeB: 0.82 })],
    oculto: ['fundo'], // começa fora do banner; a pessoa liga se quiser
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 0, 1920, [c.hsl(-6, 90, 46), c.hsl(0, 90, 32), c.hsl(0, 80, 12)]));
      r.layer({ x: 0, y: 0, w: 1080, h: 1920 }, () => {
        const g = r.ctx, rnd = U.rng(77);
        for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${rnd() > 0.5 ? '255,160,70' : '30,0,0'},${0.18 + rnd() * 0.2})`; g.beginPath(); g.ellipse(rnd() * 1080, rnd() < 0.5 ? rnd() * 500 : 1450 + rnd() * 450, 140 + rnd() * 260, 60 + rnd() * 120, 0, 0, 6.3); g.fill(); }
      }, null, { blur: 34 });
      r.text(r.v('fundo'), { x: 540, y: 560, w: 1020, size: 420, font: 'UnifrakturCook', weight: 700, color: c.hsl(20, 90, 70), alpha: 0.28, field: 'fundo', min: 300 });
      r.noise(0.06, 'overlay');
      r.rect(r.lin(0, 0, 0, 460, ['rgba(70,4,0,.72)', 'rgba(70,4,0,0)']), 0, 0, 1080, 460);
      H.dh(r, 'tag', `${r.d.wd}`, ' | ', r.time(1), { x: 540, y: 150, field: 'hora', size: 48, weight: 700, color: '#fff', stroke: { c: '#ffd0a0', w: 3 }, fill: 'rgba(80,0,0,.35)', r: 44, h: 84, minW: 440, padX: 46 });
      r.person('p1');
      r.rect(r.lin(0, 1150, 0, 1480, ['rgba(20,0,0,0)', 'rgba(20,0,0,.95)']), 0, 1150, 1080, 770);
      r.text(r.v('titulo1'), { x: 540, y: 1330, w: 780, size: 250, font: 'UnifrakturCook', weight: 700, grad: ['#ffb338', '#e8621a'], field: 'titulo1', min: 100, shadow: { c: 'rgba(0,0,0,.5)', b: 14, y: 6 } });
      r.text(r.v('titulo2'), { x: 540, y: 1530, w: 900, size: 250, font: 'UnifrakturCook', weight: 700, grad: ['#ffe27a', '#ff9d24'], field: 'titulo2', min: 100, shadow: { c: 'rgba(0,0,0,.5)', b: 14, y: 6 } });
      r.tag(`${r.d.dd} DE ${r.d.month}`, { x: 540, y: 1690, field: 'data', size: 46, weight: 800, color: '#fff', stroke: { c: '#ffb36b', w: 3 }, r: 44, h: 84, minW: 520, padX: 50 });
      r.text(r.v('endereco'), { x: 70, y: 1822, w: 420, align: 'left', size: 30, weight: 600, color: '#fff', upper: true, lines: 2, lh: 1.15, field: 'endereco', min: 22 });
      if (r.mostra('endereco')) r.line('rgba(255,255,255,.5)', 520, 1782, 520, 1862, 3);
      r.brand({ x: 555, y: 1822, w: 470, lh: 80, layout: 'row', align: 'left', name: { size: 36, weight: 800, color: '#fff' }, mono: '#fff' });
      H.names(r, ['p1'], { y: 236, w: 760, size: 32, color: '#fff' });
    },
  });
})();
