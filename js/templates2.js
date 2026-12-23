/* Modelos 11 a 20 */
(function () {
  const person = (id, label, name, role, box, fx) => ({ id, label, name, role, box, fx: fx || {} });

  /* 11 — Quinta Profética (marrom e laranja, arcos) */
  T({
    id: 'quinta', name: 'Quinta Profética', quando: 'qui', cat: ['Profético', 'Quinta'], color: '#e07a22',
    fields: [F.txt('titulo1', 'Título (vertical)', 'Quinta', 10), F.txt('titulo2', 'Subtítulo (vertical)', 'profética', 14), F.txt('conv', 'Texto antes do convidado', 'Com', 10), F.verso, F.data, F.hora, F.igreja],
    photos: [person('p1', 'Pregador', 'Pr. Elias Moura', 'Pastor convidado', { x: -50, y: 250, w: 780, h: 1030 }, { fadeB: 0.86, light: { c: '#ff9b3d', a: 0.35, side: 'r' } })],
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 0, 1920, [c.hsl(-5, 45, 16), c.hsl(0, 50, 10), c.hsl(0, 55, 6)]));
      r.glow(820, 300, 760, U.ajusta(c.hsl(8, 100, 45), '#fff6ec', 3), 0.42); r.glow(500, 1500, 760, c.hsl(10, 100, 48), 0.5);
      H.arch(r, 340, 300, 420, 820, r.lin(0, 300, 0, 1120, [U.ajusta(c.hsl(10, 90, 52), '#fff6ec', 2.4), c.hsl(0, 80, 26)]));
      H.arch(r, 420, 330, 540, 860, null, { c: 'rgba(255,200,150,.35)', w: 3 });
      H.arch(r, 900, 420, 160, 760, U.ajusta(c.hsl(5, 85, 34), '#ffffff', 4.8));
      r.noise(0.05, 'overlay');
      r.person('p1');
      H.arch(r, 30, 1000, 420, 490, c.hsl(-2, 72, 20), { c: c.hsl(10, 88, 52), w: 5 });
      r.text(r.v('titulo1'), { x: 640, y: 800, rot: -90, w: 1000, size: 260, font: 'Montserrat', weight: 600, upper: true, color: '#f3e4d6', field: 'titulo1', min: 120 });
      r.text(r.v('titulo2'), { x: 800, y: 800, rot: -90, w: 760, size: 140, font: 'Poppins', weight: 600, color: '#f3e4d6', field: 'titulo2', min: 70 });
      r.text(`${r.v('titulo1')} ${r.v('titulo2')}`, { x: 980, y: 800, rot: -90, w: 640, size: 30, weight: 700, upper: true, ls: 10, color: '#fff', deco: true });
      r.text(r.v('conv'), { x: 240, y: 1090, w: 300, size: 32, weight: 500, upper: true, color: '#f3e4d6', field: 'conv' });
      r.text(r.v('p1_role'), { x: 240, y: 1175, w: 340, size: 52, weight: 700, upper: true, lines: 2, lh: 1.05, color: '#fff', field: 'p1_role', min: 30 });
      r.text(r.v('p1_name'), { x: 240, y: 1282, w: 350, size: 34, weight: 600, color: '#ffd9b0', field: 'p1_name' });
      r.text(`${r.d.dd} ${r.d.mon}`, { x: 240, y: 1352, w: 330, size: 80, weight: 700, color: '#fff', field: 'data' });
      r.tag(r.time(1), { x: 240, y: 1432, field: 'hora', size: 42, weight: 700, color: '#fff', stroke: { c: '#fff', w: 3 }, r: 36, h: 66, minW: 140, padX: 30 });
      r.glow(540, 1560, 600, c.hsl(10, 100, 50), 0.45);
      r.crowd(1760, 4, 'rgba(12,4,0,.94)', { rows: 3, n: 15, gap: 54, size: 40, hands: 0.3 });
      const v = r.v('verso');
      if (v) { r.glow(760, 1590, 460, '#1a0b02', 0.72); r.text(v, { x: 760, y: 1590, w: 560, size: 32, weight: 600, lines: 5, lh: 1.3, color: '#fff6ec', field: 'verso', min: 22 }); }
      r.brand({ x: 810, y: 190, w: 440, lh: 110, layout: 'row', name: { size: 36, weight: 800, color: '#fff' }, mono: '#fff' });
    },
  });

  /* 12 — Jovens em letra cursiva (bege) */
  T({
    id: 'jovens-cursivo', name: 'Jovens Cursivo', quando: 'sab', cat: ['Jovens'], color: '#5a4034',
    fields: [F.txt('titulo1', 'Início do título', 'culto com', 14), F.txt('titulo2', 'Palavra principal', 'Jovens', 12), F.data, F.hora, F.igreja, F.endereco],
    photos: [
      person('p1', 'Pregador (centro)', 'Pr. Mateus Lima', 'Pregador', { x: 270, y: 700, w: 550, h: 700 }, { fadeB: 0.86 }),
      person('p2', 'Louvor (esquerda)', 'Larissa', 'Louvor', { x: -40, y: 750, w: 470, h: 640 }, { fadeB: 0.86 }),
      person('p3', 'Louvor (direita)', 'Davi', 'Louvor', { x: 660, y: 750, w: 470, h: 640 }, { fadeB: 0.86 }),
    ],
    draw(r) {
      const c = r.c, tom = U.ajusta(r.c.main, '#cfc1b3', 5);
      r.bg(r.lin(0, 0, 0, 1920, ['#e9e0d4', '#dcd0c3', '#cfc1b3']));
      r.bokeh(5, 26, '#ffffff', { a0: 0.12, a1: 0.4, min: 40, max: 130, area: { x: 0, y: 0, w: 1080, h: 700 } });
      r.bokeh(8, 14, '#b9a590', { a0: 0.15, a1: 0.35, min: 50, max: 140, area: { x: 0, y: 1300, w: 1080, h: 620 } });
      r.noise(0.05, 'multiply');
      r.text(r.v('titulo1'), { x: 700, y: 360, w: 520, size: 170, font: 'Great Vibes', weight: 400, color: tom, field: 'titulo1', min: 90 });
      r.text(r.v('titulo2'), { x: 470, y: 560, w: 940, size: 460, font: 'Great Vibes', weight: 400, color: tom, field: 'titulo2', min: 160 });
      r.person('p2'); r.person('p3'); r.person('p1');
      [['p2', 190, 1250], ['p3', 890, 1250], ['p1', 545, 1310]].forEach(([id, x, y]) => {
        const f = r.tag(r.v(id + '_role'), { x, y, size: 34, weight: 800, upper: true, color: '#f2e9dd', fill: tom, padX: 26, h: 62, minW: 190, maxW: 336, ls: 1, field: id + '_role', cresce: 'baixo' });
        r.text(r.v(id + '_name'), { x, y: (f ? f.y + f.h : y) + 29, w: 336, size: 34, weight: 700, color: tom, field: id + '_name', cresce: 'baixo' });
      });
      r.tag(`${r.d.wdFull}, ${r.d.d} DE ${r.d.month} - ${r.time(1)}`, { x: 540, y: 1510, size: 40, weight: 800, color: '#f2e9dd', fill: tom, padX: 34, h: 82, maxW: 960, ls: 1, field: 'data' });
      r.brand({ x: 540, y: 1680, w: 760, lh: 120, layout: 'row', mono: tom, name: { size: 52, weight: 800, color: tom } });
      r.text(r.v('endereco'), { x: 540, y: 1820, w: 940, size: 32, weight: 600, ls: 3, upper: true, color: tom, field: 'endereco' });
    },
  });

  /* 13 — Holofotes (preto, cinza e laranja) */
  T({
    id: 'holofotes', name: 'Holofotes', quando: 'sab', cat: ['Jovens'], color: '#f07c10',
    fields: [F.txt('titulo1', 'Início do título', 'Culto dos', 14), F.txt('titulo2', 'Palavra principal', 'Jovens', 12), F.data, F.hora, F.igreja, F.endereco],
    photos: [
      person('p1', 'Pregador', 'Pr. André Dias', 'Pregação', { x: 30, y: 600, w: 600, h: 790 }, { fadeB: 0.86 }),
      person('p2', 'Louvor', 'Juliana', 'Louvor', { x: 430, y: 540, w: 640, h: 870 }, { fadeB: 0.86 }),
    ],
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 0, 1920, ['#141414', '#3a3a3a', '#161616']));
      [[150, 300, 300], [430, 280, 540], [700, 300, 760], [960, 290, 880]].forEach(([x, y, tx]) => r.beam(x, y, tx, 1100, 24, 220, '#ffffff', 0.34));
      [[150, 300], [430, 280], [700, 300], [960, 290]].forEach(([x, y]) => { r.glow(x, y, 90, '#ffffff', 0.95); r.circle('#fff', x, y, 20); });
      r.rrect('rgba(255,255,255,.08)', 60, 560, 600, 800, 50);
      r.ctx.save(); r.ctx.beginPath(); r.ctx.rect(60, 560, 600, 800); r.ctx.clip();
      for (let i = 0; i < 5; i++) r.text(r.v('titulo2'), { x: 95, y: 640 + i * 150, w: 520, align: 'left', size: 150, font: 'Anton', upper: true, color: 'rgba(255,255,255,' + (0.2 - i * 0.03) + ')', min: 100, deco: true });
      r.ctx.restore();
      r.tag(`${r.d.dd}.${r.d.mm} | ${r.d.wd} - ${r.time(1)}`, { x: 540, y: 400, size: 50, font: 'Anton', weight: 400, color: U.ajusta(c.main, '#28221c', 5), fill: 'rgba(40,34,28,.96)', padX: 40, h: 78, maxW: 880, ls: 1, field: 'data' });
      r.person('p1'); r.person('p2');
      r.tag(r.v('p1_role'), { x: 330, y: 516, size: 32, weight: 800, upper: true, color: U.ajusta(c.main, '#1e1e1e', 5), fill: 'rgba(30,30,30,.94)', padX: 26, h: 58, minW: 220, maxW: 420, cresce: 'cima', field: 'p1_role' });
      r.tag(r.v('p2_role'), { x: 770, y: 516, size: 32, weight: 800, upper: true, color: U.ajusta(c.main, '#1e1e1e', 5), fill: 'rgba(30,30,30,.94)', padX: 26, h: 58, minW: 190, maxW: 420, cresce: 'cima', field: 'p2_role' });
      r.rect(r.lin(0, 1180, 0, 1420, ['rgba(20,20,20,0)', 'rgba(20,20,20,.95)']), 0, 1180, 1080, 740);
      H.names(r, ['p1', 'p2'], { y: 1736, size: 34, ls: 1 });
      r.text(r.v('titulo1'), { x: 540, y: 1360, w: 800, size: 160, font: 'Anton', upper: true, color: '#f5ead8', field: 'titulo1', min: 80 });
      H.letters(r, r.v('titulo2'), { x: 540, y: 1550, w: 900, size: 270, font: 'Anton', weight: 400, grad: [c.hsl(4, 98, 62), U.ajusta(c.main, '#161616', 5)], field: 'titulo2', min: 120 },
        (ch, i, sz) => (i === 1 ? { font: 'Great Vibes', weight: 400, color: '#f5ead8', size: sz * 1.25, dy: 4 } : null));
      r.brand({ x: 540, y: 1804, w: 760, lh: 74, layout: 'row', mono: '#fff', name: { size: 40, weight: 800, color: '#f5ead8' } });
      r.text(r.v('endereco'), { x: 540, y: 1866, w: 940, size: 30, weight: 600, upper: true, ls: 3, color: '#cfc8be', field: 'endereco' });
    },
  });

  /* 14 — Start (papel, amarelo e preto) */
  T({
    id: 'start', name: 'Start', quando: 'sab', cat: ['Jovens'], color: '#f5b11b',
    fields: [F.txt('titulo', 'Título', 'Start', 8), F.txt('tipo', 'Tipo do evento', 'Culto jovem', 18), F.txt('rotulo', 'Rótulo do convidado', 'Palavra', 14), F.data, F.hora, F.igreja],
    photos: [person('p1', 'Pregador', 'Pr. Thiago Nascimento', 'Pastor convidado', { x: 30, y: 740, w: 1020, h: 1300 }, { bw: { contrast: 1.25, bright: 1.02 }, outline: { c: '#f5b11b', w: 24 }, ay: 0, pad: 0.02 })],
    draw(r) {
      const c = r.c, g = r.ctx;
      r.paper('#efece4', 0.1);
      r.poly('#141414', [[0, 0], [1080, 0], [1080, 170], [940, 150], [800, 188], [610, 160], [420, 190], [250, 158], [90, 186], [0, 165]]);
      g.save(); g.fillStyle = c.main; g.globalAlpha = 0.95;
      [[160, 40, 260, 70, -8], [640, 20, 300, 60, 6], [880, 90, 200, 40, -12]].forEach(([x, y, w, h, a]) => { g.save(); g.translate(x + w / 2, y + h / 2); g.rotate((a * Math.PI) / 180); g.beginPath(); g.ellipse(0, 0, w / 2, h / 2, 0, 0, 6.3); g.fill(); g.restore(); });
      g.restore();
      r.poly('rgba(255,255,255,.35)', [[300, 30], [520, 10], [540, 70], [320, 90]]);
      r.brand({ x: 1030, y: 262, w: 520, lh: 74, layout: 'row', align: 'right', mono: '#141414', name: { size: 34, weight: 800, color: '#141414' } });
      r.text(r.v('tipo'), { x: 300, y: 365, w: 400, size: 38, weight: 800, ls: 6, upper: true, color: '#141414', field: 'tipo' });
      H.letters(r, r.v('titulo'), { x: 540, y: 620, w: 850, size: 330, font: 'Titan One', weight: 400, color: '#141414', field: 'titulo', min: 140 },
        (ch, i, sz) => {
          const n = r.v('titulo').length;
          if (i === 0) return { size: sz * 1.3, dy: -26 };
          if (i === n - 1 && n > 2) return { color: c.main, size: sz * 1.18, dy: -14 };
          return { size: sz * 0.92, dy: 24 };
        });
      g.save(); g.fillStyle = '#141414';
      [[30, 1290, 48, 190, 0.12], [1050, 1330, 48, 170, -0.15]].forEach(([x, y, rx, ry, a]) => { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 6.3); g.fill(); });
      g.restore();
      r.person('p1');
      r.text(`${r.d.dd}/${r.d.mm}`, { x: 40, y: 960, w: 280, align: 'left', size: 120, font: 'Anton', color: '#141414', field: 'data', min: 70, stroke: { c: '#efece4', w: 7 } });
      r.text(r.time(1), { x: 40, y: 1085, w: 280, align: 'left', size: 120, font: 'Anton', color: '#141414', field: 'hora', min: 70, stroke: { c: '#efece4', w: 7 } });
      r.text(r.v('rotulo'), { x: 1040, y: 1010, w: 330, align: 'right', size: 38, weight: 500, upper: true, color: '#141414', stroke: { c: '#efece4', w: 5 }, field: 'rotulo' });
      r.text(r.v('p1_role'), { x: 1040, y: 1100, w: 330, align: 'right', size: 56, weight: 800, upper: true, lines: 2, lh: 1.0, color: '#141414', stroke: { c: '#efece4', w: 6 }, field: 'p1_role', min: 28 });
      r.text(r.v('p1_name'), { x: 1040, y: 1206, w: 360, align: 'right', size: 32, weight: 800, color: '#141414', stroke: { c: '#efece4', w: 6 }, field: 'p1_name', lines: 2, min: 24 });
      g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
      const path = [[960, 700], [880, 780], [925, 800], [830, 890]];
      [['#141414', 30], ['#ffffff', 14]].forEach(([col, w]) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); path.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); });
      r.poly('#ffffff', [[770, 935], [880, 880], [815, 835]], { c: '#141414', w: 12 });
      g.restore();
    },
  });

  /* 15 — Chamas (verde-água e laranja, 6 pessoas) */
  T({
    id: 'chamas', name: 'Chamas', quando: 'sab', cat: ['Jovens'], color: '#16988a',
    fields: [F.txt('titulo1', 'Etiqueta vertical', 'Culto de', 12), F.txt('titulo2', 'Palavra principal', 'Jovens', 10), F.txt('palavra', 'Palavra vertical das bordas', 'Comunidade', 14), F.txt('tema', 'Tema', 'Além da aparência, profundidade.', 60), F.ref, F.data, F.hora, F.igreja, F.endereco],
    photos: [
      person('p1', 'Preletor (alto, esquerda)', 'Pr. Lucas', 'Preletor', { x: 130, y: 300, w: 450, h: 560 }, { fadeB: 0.9, ay: 0 }),
      person('p2', 'Cantora (alto, direita)', 'Bruna', 'Cantora', { x: 430, y: 330, w: 450, h: 560 }, { fadeB: 0.9, ay: 0 }),
      person('p3', 'Dirigente', 'Ana', 'Dirigentes', { x: 20, y: 600, w: 360, h: 480 }, { fadeB: 0.8 }),
      person('p4', 'Presidente', 'Pedro', 'Presidentes', { x: 270, y: 600, w: 360, h: 480 }, { fadeB: 0.8 }),
      person('p5', 'Coordenador', 'João', 'Coordenação', { x: 520, y: 600, w: 360, h: 480 }, { fadeB: 0.8 }),
      person('p6', 'Coordenadora', 'Marta', '', { x: 730, y: 600, w: 350, h: 480 }, { fadeB: 0.8 }),
    ],
    draw(r) {
      const c = r.c, org = '#f7943a', esc = c.hsl(0, 85, 9);
      r.bg(r.lin(0, 0, 0, 1920, [c.hsl(0, 70, 30), c.hsl(0, 75, 22), c.hsl(0, 70, 14)]));
      r.glow(540, 700, 700, c.hsl(0, 80, 45), 0.35);
      r.layer({ x: 0, y: 0, w: 1080, h: 1920 }, () => { r.flame(70, 700, 280, 560, '#ffb347', org); r.flame(1040, 1700, 300, 640, '#ffb347', org); r.flame(1010, 330, 200, 360, '#ffb347', org); r.flame(40, 1500, 200, 380, '#ffb347', org); }, null, { blur: 14, alpha: 0.9 });
      r.text(r.v('palavra'), { x: 62, y: 760, rot: -90, w: 700, size: 120, font: 'Anton', upper: true, color: 'rgba(255,255,255,.14)', field: 'palavra', min: 70 });
      r.text(r.v('palavra'), { x: 1018, y: 840, rot: 90, w: 600, size: 120, font: 'Anton', upper: true, color: 'rgba(255,255,255,.14)', min: 70, deco: true });
      r.tag(`${r.d.dd} ${r.d.mon}. - ${r.time(1)}`, { x: 440, y: 190, size: 84, font: 'Anton', weight: 400, color: esc, fill: org, padX: 44, h: 116, maxW: 800, rot: -3, field: 'data', skewX: -10 });
      r.person('p1'); r.person('p2');
      r.person('p3'); r.person('p4'); r.person('p5'); r.person('p6');
      [['p1', 410], ['p2', 480]].forEach(([id, y]) => {
        r.text(r.v(id + '_role'), { x: 1040, y, w: 250, align: 'right', size: 30, weight: 700, upper: true, ls: 3, color: '#fff', field: id + '_role', cresce: 'cima' });
        r.line('#fff', 790, y + 26, 1040, y + 26, 3);
      });
      [['p3', 1232], ['p4', 1302], ['p5', 1372]].forEach(([id, y]) => {
        r.text(r.v(id + '_role'), { x: 40, y, w: 226, align: 'left', size: 26, weight: 700, upper: true, color: '#fff', field: id + '_role', min: 20, cresce: 'cima' });
        r.line('rgba(255,255,255,.6)', 40, y + 30, 250, y + 30, 3);
      });
      r.flame(740, 1500, 300, 520, c.hsl(0, 70, 40), c.hsl(0, 75, 24), 0.9);
      r.rect(org, 272, 1160, 72, 340);
      r.text(r.v('titulo1'), { x: 308, y: 1330, rot: -90, w: 300, size: 56, font: 'Anton', upper: true, color: esc, field: 'titulo1', min: 30 });
      r.text(r.v('titulo2'), { x: 720, y: 1330, w: 690, size: 270, font: 'Anton', upper: true, color: '#fff', field: 'titulo2', min: 110, shadow: { c: 'rgba(0,0,0,.25)', b: 14, y: 6 } });
      r.text('TEMA', { x: 540, y: 1526, w: 400, size: 30, weight: 700, color: '#fff', ls: 12, deco: true });
      r.poly(org, [[110, 1560], [1010, 1560], [980, 1690], [80, 1690]]);
      r.text(`${r.v('tema')}${r.v('ref') ? ' ' + r.v('ref') : ''}`, { x: 545, y: 1625, w: 800, lines: 2, size: 42, weight: 800, upper: true, color: esc, lh: 1.1, field: 'tema', min: 24 });
      r.brand({ x: 540, y: 1770, w: 800, lh: 100, layout: 'row', mono: '#fff', name: { size: 50, weight: 800, color: '#fff' } });
      r.text(r.v('endereco'), { x: 540, y: 1868, w: 940, size: 32, weight: 700, upper: true, ls: 2, color: '#fff', field: 'endereco' });
      H.names(r, ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'], { y: 1118, size: 32, w: 1000, ls: 0, color: '#fff', min: 22, cresce: 'cima' });
    },
  });

  /* 16 — Transborde (azul elétrico) */
  T({
    id: 'transborde', name: 'Transborde', cat: ['Domingo', 'Profético'], color: '#1f5ae0',
    fields: [F.txt('titulo1', 'Primeira linha', 'Domingo', 10), F.txt('titulo2', 'Segunda linha', 'Profético', 12), F.txt('frase', 'Frase em letra cursiva', 'Você vai transbordar!', 34), F.txt('rotulo', 'Rótulo do pregador', 'Pregação', 14), F.data, F.hora, F.igreja, F.endereco],
    photos: [person('p1', 'Pregador / ministrante', 'Pr. Henrique Salles', '', { x: 70, y: 240, w: 940, h: 1040 }, { fadeB: 0.8, glow: { c: 'rgba(120,200,255,.55)', b: 26 } })],
    draw(r) {
      const c = r.c, g = r.ctx;
      r.bg(r.lin(0, 0, 0, 1920, [U.ajusta(c.hsl(0, 90, 46), '#ffffff', 5), U.ajusta(c.main, '#ffffff', 5.4), c.hsl(0, 95, 22)]));
      r.glow(780, 560, 700, c.hsl(0, 100, 70), 0.22);
      g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 10;
      g.beginPath(); g.moveTo(560, 80); g.bezierCurveTo(700, 20, 760, 220, 900, 150); g.bezierCurveTo(1000, 100, 1040, 180, 1100, 140); g.stroke();
      g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.arc(820, 620, 330, 0, 6.3); g.stroke(); g.beginPath(); g.arc(820, 620, 400, 0, 6.3); g.stroke(); g.restore();
      for (let i = 0; i < 26; i++) r.circle('rgba(255,255,255,.7)', 40, 560 + i * 24, 4);
      r.person('p1');
      r.text(`${r.d.dd}/${r.d.mm}`, { x: 60, y: 430, w: 300, align: 'left', size: 120, font: 'Anton', color: '#fff', field: 'data', shadow: { c: 'rgba(0,0,40,.4)', b: 10 } });
      r.text(r.time(1).toLowerCase(), { x: 60, y: 560, w: 300, align: 'left', size: 120, font: 'Anton', color: c.pale, field: 'hora', shadow: { c: 'rgba(0,0,40,.4)', b: 10 } });
      r.text(r.v('rotulo'), { x: 1020, y: 1112, w: 300, align: 'right', size: 36, weight: 800, upper: true, color: '#fff', ls: 2, field: 'rotulo' });
      r.text(r.v('p1_name'), { x: 1020, y: 1160, w: 460, align: 'right', size: 34, weight: 700, color: '#fff', field: 'p1_name' });
      r.text(r.v('titulo1'), { x: 540, y: 1300, w: 940, size: 250, font: 'Anton', upper: true, color: '#fff', field: 'titulo1', min: 120, shadow: { c: 'rgba(150,210,255,.6)', b: 34 } });
      const fr = r.v('frase').replace(/\s*\n\s*/g, ' ');
      if (fr) {
        const m = r.text(fr, { x: 0, y: 0, w: 820, size: 102, font: 'Dancing Script', weight: 700, dry: true, min: 40 });
        g.save(); g.translate(540, 1458); g.rotate(-0.045);
        r.rrect(c.hsl(0, 95, 16), -m.w / 2 - 46, -60, m.w + 92, 116, 58);
        r.text(fr, { x: 0, y: -6, w: 824, size: 102, font: 'Dancing Script', weight: 700, color: '#fff', field: 'frase', min: 60 });
        g.restore();
      }
      r.text(r.v('titulo2'), { x: 540, y: 1624, w: 940, size: 224, font: 'Anton', upper: true, color: '#fff', field: 'titulo2', min: 110, shadow: { c: 'rgba(150,210,255,.6)', b: 34 } });
      r.brand({ x: 540, y: 1772, w: 800, lh: 90, layout: 'row', mono: '#fff', name: { size: 46, weight: 800, color: '#fff' } });
      r.rect('rgba(5,15,70,.6)', 0, 1832, 1080, 88);
      r.text(r.v('endereco'), { x: 540, y: 1876, w: 940, size: 32, weight: 600, upper: true, ls: 2, color: '#fff', field: 'endereco' });
    },
  });

  /* 17 — Culto da Família (azul-marinho) */
  T({
    id: 'familia-azul', name: 'Família Azul', cat: ['Família', 'Domingo'], color: '#2f7df0',
    fields: [F.txt('palavra', 'Palavra grande do fundo', 'Domingo', 10), F.txt('titulo0', 'Início do título', 'Culto da', 14), F.txt('titulo', 'Palavra principal', 'Família', 10), F.txt('rotulo', 'Rótulo', 'Pastores presidentes', 28), F.data, F.hora, F.igreja, F.endereco],
    photos: [
      person('p1', 'Pastora', 'Pra. Ester', 'Pastores presidentes', { x: 10, y: 510, w: 570, h: 770 }, { fadeB: 0.86, light: { c: '#5aa0ff', a: 0.25, side: 'r' } }),
      person('p2', 'Pastor', 'Pr. Isaías', '', { x: 420, y: 450, w: 620, h: 840 }, { fadeB: 0.86, light: { c: '#5aa0ff', a: 0.3, side: 'l' } }),
    ],
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 0, 1920, [c.hsl(0, 75, 12), c.hsl(0, 80, 7), c.hsl(0, 85, 4)]));
      r.glow(540, 760, 700, c.hsl(0, 95, 45), 0.55);
      for (let i = 0; i < 6; i++) r.rect(`rgba(120,170,255,${0.05 + (i % 3) * 0.03})`, 150 + i * 150, 0, 3, 1500);
      H.multi(r, [{ t: `${r.d.dd} DE `, color: '#fff' }, { t: r.d.month, color: c.vivid }, { t: ` ${r.time(1)}`, color: '#fff' }], { x: 540, y: 215, w: 940, size: 66, font: 'Montserrat', weight: 800, field: 'data' });
      r.text(r.v('rotulo'), { x: 540, y: 300, w: 800, size: 30, weight: 700, ls: 10, upper: true, color: '#cfe0ff', field: 'rotulo' });
      r.sparkle(110, 300, 20, c.vivid); r.sparkle(980, 560, 16, c.vivid);
      r.text(r.v('palavra'), { x: 540, y: 560, w: 940, size: 330, font: 'Anton', upper: true, color: '#fff', field: 'palavra', min: 140, shadow: { c: c.vivid, b: 40 } });
      r.person('p1'); r.person('p2');
      H.letters(r, r.v('titulo0'), { x: 540, y: 1390, w: 700, size: 150, font: 'Anton', weight: 400, color: '#fff', field: 'titulo0', min: 70 },
        (ch, i, sz) => (ch === 'O' && i === r.v('titulo0').length - 4 ? { font: 'Great Vibes', weight: 400, color: c.vivid, size: sz * 1.7, dy: 6 } : null));
      H.letters(r, r.v('titulo'), { x: 540, y: 1580, w: 760, size: 230, font: 'Anton', weight: 400, color: '#fff', field: 'titulo', min: 100 },
        (ch, i, sz) => (i === 0 ? { font: 'Great Vibes', weight: 400, color: c.vivid, size: sz * 1.6, dy: -10 } : null));
      r.brand({ x: 290, y: 1832, w: 460, lh: 90, layout: 'row', mono: '#fff', name: { size: 38, weight: 800, color: '#fff' } });
      r.line('rgba(255,255,255,.5)', 560, 1792, 560, 1872, 3);
      H.pin(r, 606, 1834, 22, '#fff', c.hsl(0, 80, 7));
      r.text(r.v('endereco'), { x: 642, y: 1834, w: 400, align: 'left', size: 30, weight: 700, upper: true, lines: 2, lh: 1.1, color: '#fff', field: 'endereco', min: 18 });
      H.names(r, ['p1', 'p2'], { y: 1742, size: 32, color: '#cfe0ff', lh: 1.15 });
    },
  });

  /* 18 — Jovens Branco (branco, vermelho e rosa) */
  T({
    id: 'jovens-branco', name: 'Jovens Branco', quando: 'sab', cat: ['Jovens'], color: '#d42b2b',
    fields: [F.txt('rotulo0', 'Chamada do topo', 'Hoje às', 12), F.txt('palavra', 'Palavra principal', 'Jovens', 10), F.txt('titulo0', 'Texto dentro do "O"', 'Culto de', 9), F.txt('rotulo', 'Rótulo dos pastores', 'Pastores presidentes', 26), F.data, F.hora, F.igreja, F.endereco],
    photos: [
      person('p1', 'Preletor (esquerda)', 'Pr. Rodrigo', 'Preletor', { x: 10, y: 440, w: 560, h: 740 }, { fadeB: 0.84 }),
      person('p2', 'Direção (direita)', 'Felipe', 'Direção', { x: 470, y: 420, w: 590, h: 760 }, { fadeB: 0.84 }),
      person('p3', 'Pastor presidente', 'Pr. Bruno', '', { x: 20, y: 1540, w: 230, h: 300 }, { fadeB: 0.86 }),
      person('p4', 'Pastora presidente', 'Pra. Carol', '', { x: 180, y: 1548, w: 240, h: 292 }, { fadeB: 0.86 }),
    ],
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 0, 1920, ['#ffffff', '#fbf7f7', '#f6eeee']));
      r.flame(1050, 560, 190, 440, '#ff9fb0', '#d42b2b', 0.85); r.flame(20, 1020, 170, 360, '#ffb3c2', '#e04b5c', 0.7);
      r.tag(`${r.v('rotulo0')} ${r.time(1)}`, { x: 540, y: 210, size: 64, font: 'Anton', weight: 400, upper: true, color: U.ajusta(c.main, '#ffffff', 4), stroke: { c: U.ajusta(c.main, '#ffffff', 4), w: 5 }, r: 4, h: 100, padX: 44, minW: 520, field: 'hora' });
      r.text(r.v('palavra'), { x: 540, y: 620, w: 1000, size: 520, font: 'Anton', upper: true, noFill: true, line: { c: '#f4a4b6', w: 10 }, color: 'rgba(0,0,0,0)', field: 'palavra', min: 200 });
      r.person('p1'); r.person('p2');
      [['p1', 270], ['p2', 810]].forEach(([id, x]) => {
        r.tag(r.v(id + '_role'), { x, y: 1115, size: 36, weight: 800, upper: true, color: U.ajusta(c.main, '#ffffff', 4.6), fill: '#ffffff', stroke: { c: 'rgba(0,0,0,.18)', w: 2 }, padX: 30, h: 62, minW: 230, maxW: 480, cresce: 'cima', skewX: -10, field: id + '_role' });
        r.text(r.v(id + '_name'), { x, y: 1174, w: 500, size: 32, weight: 700, color: '#2a2a2a', field: id + '_name' });
      });
      const L = H.letters(r, r.v('palavra'), { x: 540, y: 1380, w: 1000, size: 320, font: 'Anton', weight: 400, grad: [U.ajusta(c.base, '#ffffff', 3.4), U.ajusta(c.mid, '#ffffff', 7)], field: 'palavra', min: 140 }, (ch, i) => (i === 1 ? { skip: true } : null));
      if (L && r.v('palavra').length > 1) {
        const p = L.pos[1], w = p.w * 1.08, h = L.size * 0.8;
        r.rrect('#ffffff', p.cx - w / 2, 1380 - h / 2, w, h, h * 0.3, { c: c.main, w: 10 });
        r.text(r.v('titulo0'), { x: p.cx, y: 1380, w: w - 40, size: L.size * 0.26, font: 'Anton', upper: true, color: U.ajusta(c.mid, '#ffffff', 7), field: 'titulo0', min: 24 });
      }
      r.person('p3'); r.person('p4');
      r.text(`${r.v('p3_name')} e ${r.v('p4_name')}`, { x: 220, y: 1836, w: 400, size: 30, weight: 800, color: '#2a2a2a', field: 'p3_name', cresce: 'cima' });
      r.text(r.v('rotulo'), { x: 220, y: 1874, w: 400, size: 26, weight: 700, color: U.ajusta(c.main, '#f6eeee', 4.6), field: 'rotulo', min: 18 });
      r.brand({ x: 750, y: 1620, w: 560, lh: 170, layout: 'stack', mono: '#1c7f74', name: { size: 54, weight: 800, color: '#2a2a2a' } });
      r.text(r.v('endereco'), { x: 750, y: 1716, w: 560, size: 34, weight: 800, upper: true, color: U.ajusta(c.mid, '#f6eeee', 6), lines: 2, lh: 1.1, field: 'endereco', min: 20 });
    },
  });

  /* 19 — Domingo de Adoração (verde-água e dourado) */
  T({
    id: 'adoracao', name: 'Domingo de Adoração', cat: ['Domingo'], color: '#1d9686',
    fields: [F.txt('titulo', 'Palavra principal', 'Domingo', 10), F.txt('sub', 'Frase em cursiva', 'de adoração', 22), F.txt('rotulo', 'Frase final', 'com a família', 24), F.data, F.hora, F.igreja, F.endereco],
    photos: [
      person('p1', 'Pregador (centro)', 'Pr. Gustavo', 'Pregador', { x: 290, y: 450, w: 500, h: 640 }, { fadeB: 0.86 }),
      person('p2', 'Cantora (esquerda)', 'Sara', 'Cantora', { x: -30, y: 480, w: 430, h: 560 }, { fadeB: 0.86 }),
      person('p3', 'Pastor (direita)', 'Pr. Nelson', 'Pastor', { x: 680, y: 480, w: 430, h: 560 }, { fadeB: 0.86 }),
    ],
    draw(r) {
      const c = r.c, gold = '#ffdc8c';
      r.bg(r.lin(0, 0, 0, 1920, [c.hsl(0, 62, 23), c.hsl(0, 72, 17), c.hsl(0, 80, 8)]));
      r.beam(150, -40, 420, 1100, 20, 300, '#d6fff6', 0.13); r.beam(700, -40, 620, 1100, 20, 260, '#d6fff6', 0.1);
      r.noise(0.05, 'overlay');
      r.text(`${r.d.wd} / ${r.d.d} ${r.d.mon} - ${r.time(1)}`, { x: 540, y: 190, w: 900, size: 130, font: 'League Gothic', weight: 400, upper: true, color: '#f6efd6', ls: 2, field: 'data', min: 60 });
      r.person('p2'); r.person('p3'); r.person('p1');
      [['p2', 190], ['p1', 540], ['p3', 890]].forEach(([id, x]) => {
        r.text(r.v(id + '_role'), { x, y: 350, w: 330, size: 36, weight: 800, color: '#f6efd6', field: id + '_role', cresce: 'cima' });
        r.text(r.v(id + '_name'), { x, y: 400, w: 330, size: 32, weight: 600, color: gold, field: id + '_name', cresce: 'baixo' });
      });
      r.crowd(1740, 12, 'rgba(2,24,22,.82)', { rows: 3, n: 14, gap: 70, size: 44, hands: 0.3 });
      H.letters(r, r.v('titulo'), { x: 540, y: 1230, w: 920, size: 290, font: 'Anton', weight: 400, color: '#f6efd6', field: 'titulo', min: 120 },
        (ch, i, sz) => (i === 2 ? { font: 'Great Vibes', weight: 400, color: gold, size: sz * 1.7, dy: 10 } : null));
      r.text(r.v('sub'), { x: 540, y: 1450, w: 900, size: 170, font: 'Dancing Script', weight: 700, color: '#f6efd6', rot: -3, field: 'sub', min: 80 });
      r.text(r.v('rotulo'), { x: 540, y: 1580, w: 800, size: 42, weight: 700, upper: true, ls: 26, color: '#f6efd6', field: 'rotulo', min: 22 });
      H.pin(r, 90, 1790, 24, '#f6efd6', '#04201d');
      r.text(r.v('endereco'), { x: 130, y: 1792, w: 400, align: 'left', size: 30, weight: 700, upper: true, lines: 2, lh: 1.1, color: '#f6efd6', field: 'endereco', min: 18 });
      r.brand({ x: 810, y: 1790, w: 480, lh: 100, layout: 'row', mono: '#f6efd6', name: { size: 36, weight: 800, color: '#f6efd6' } });
    },
  });

  /* 20 — Ceia (marrom, pão e uvas) */
  T({
    id: 'ceia-pao', name: 'Ceia Marrom', cat: ['Ceia'], color: '#8a3b2a',
    fields: [F.txt('titulo', 'Título', 'Ceia', 8), F.txt('chamada', 'Chamada 1', 'Última do ano', 22), F.data, F.hora, F.igreja],
    photos: [
      person('p1', 'Ministro (alto, direita)', 'Pr. Alexandre', '', { x: 500, y: 300, w: 580, h: 900 }, { fadeB: 0.8 }),
      person('p2', 'Ministra (embaixo, esquerda)', 'Pra. Renata', '', { x: 330, y: 1010, w: 760, h: 910 }, { fadeB: 0.97 }),
    ],
    draw(r) {
      const c = r.c, g = r.ctx;
      r.bg(r.lin(0, 0, 0, 1920, [c.hsl(0, 42, 24), c.hsl(0, 42, 16), c.hsl(0, 40, 10)]));
      r.glow(300, 500, 600, c.hsl(15, 80, 40), 0.35); r.glow(900, 300, 500, c.hsl(0, 60, 28), 0.3);
      r.text(r.v('titulo'), { x: 540, y: 330, w: 1040, size: 640, font: 'Anton', upper: true, noFill: true, line: { c: 'rgba(255,235,215,.2)', w: 3 }, color: 'rgba(0,0,0,0)', deco: true, min: 260 });
      H.uvas(r, 640, 90, 1);
      H.pao(r, 300, 430, 1);
      r.person('p1');
      r.person('p2');
      r.text(r.v('titulo'), { x: 60, y: 790, w: 500, align: 'left', size: 470, font: 'Anton', upper: true, color: '#f3ece2', field: 'titulo', min: 180 });
      r.tag(r.v('chamada'), { x: 60, y: 1054, align: 'left', size: 34, weight: 700, upper: true, color: '#f3ece2', stroke: { c: '#f3ece2', w: 3 }, r: 40, h: 74, padX: 30, maxW: 500, field: 'chamada' });
      r.text(`${r.d.dd} ${r.d.mon}`, { x: 60, y: 1186, w: 420, align: 'left', size: 118, font: 'Anton', weight: 400, color: '#f3ece2', field: 'data', min: 60 });
      r.text(`${r.d.wd}, ${r.time(1)}`, { x: 60, y: 1290, w: 420, align: 'left', size: 42, weight: 700, color: '#ffcf9a', field: 'hora', min: 26 });
      r.rect(r.lin(0, 1560, 0, 1790, [U.rgba(c.hsl(0, 40, 10), 0), c.hsl(0, 40, 9)]), 0, 1560, 1080, 360);
      H.names(r, ['p1', 'p2'], { x: 60, y: 1766, w: 960, align: 'left', size: 32, ls: 0, color: '#ffcf9a', cresce: 'cima' });
      r.brand({ x: 60, y: 1836, w: 900, lh: 90, layout: 'row', align: 'left', mono: '#f3ece2', name: { size: 46, weight: 800, color: '#f3ece2' } });
    },
  });
})();
