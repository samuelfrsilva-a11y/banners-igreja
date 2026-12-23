/* Modelos 21 a 30 */
(function () {
  const person = (id, label, name, role, box, fx) => ({ id, label, name, role, box, fx: fx || {} });
  const FULL = { x: 0, y: 0, w: 1080, h: 1920 };

  /* 21 — Santa Ceia roxa (faixas brancas inclinadas) */
  T({
    id: 'ceia-roxa', name: 'Santa Ceia Roxa', cat: ['Ceia'], color: '#7b3fe0',
    fields: [F.txt('titulo1', 'Primeira linha', 'Santa', 12), F.txt('titulo2', 'Segunda linha', 'Ceia', 12), F.txt('frase1', 'Frase (linha 1)', 'Quem é salvo,', 30), F.txt('frase2', 'Frase (linha 2)', 'não perde a última ceia do ano', 44), F.txt('modo', 'Modalidade', 'Presencial & online', 28), F.data, F.hora, F.igreja],
    photos: [
      person('p1', 'Ministro (esquerda)', 'Pr. Ricardo', '', { x: 10, y: 250, w: 580, h: 780 }, { fadeB: 0.86, tone: { c: '#7b3fe0', a: 0.18 } }),
      person('p2', 'Ministra (direita)', 'Pra. Débora', '', { x: 460, y: 290, w: 620, h: 740 }, { fadeB: 0.86, tone: { c: '#7b3fe0', a: 0.18 } }),
    ],
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 0, 1920, [c.hsl(0, 70, 30), c.hsl(0, 75, 17), c.hsl(0, 80, 10)]));
      [[120, 120, 90], [560, 80, 70], [900, 120, 90]].forEach(([x, y, k]) => { r.beam(x, y, x + 60, 800, 20, k * 2.6, '#c9a6ff', 0.3); r.glow(x, y, k, '#e4d2ff', 0.9); });
      r.bokeh(14, 26, '#c9a6ff', { a0: 0.1, a1: 0.4, min: 8, max: 40, area: { x: 0, y: 0, w: 1080, h: 600 } });
      r.crowd(1830, 5, 'rgba(14,4,36,.7)', { rows: 2, n: 16, gap: 52, size: 36, hands: 0.25 });
      r.line('rgba(255,255,255,.35)', 700, 1920, 1080, 1760, 4); r.line('rgba(255,255,255,.25)', 780, 1920, 1080, 1810, 4);
      r.brand({ x: 540, y: 150, w: 800, lh: 100, layout: 'row', align: 'center', mono: '#fff', name: { size: 46, weight: 800, color: '#fff' } });
      r.person('p1'); r.person('p2');
      const band = (y, h, rot) => { const g = r.ctx; g.save(); g.translate(540, y + h / 2); g.rotate((rot * Math.PI) / 180); g.fillStyle = '#fff'; g.fillRect(-470, -h / 2, 940, h); g.restore(); };
      band(1050, 230, -1.2); band(1290, 300, 1.2);
      r.text(r.v('titulo1'), { x: 540, y: 1175, w: 800, size: 230, font: 'Bodoni Moda', weight: 900, upper: true, color: '#0d0d0d', field: 'titulo1', min: 100, rot: -1.2 });
      H.letters(r, r.v('titulo2'), { x: 540, y: 1440, w: 800, size: 300, font: 'Montserrat', weight: 900, color: '#0d0d0d', field: 'titulo2', min: 120 },
        (ch, i, sz) => (i === r.v('titulo2').length - 1 ? { font: 'Great Vibes', weight: 400, size: sz * 1.5, dy: 0 } : null));
      r.tag(r.v('frase1'), { x: 540, y: 1640, size: 36, weight: 600, ls: 14, upper: true, color: '#fff', fill: '#0d0d0d', padX: 24, h: 56, maxW: 1000, quebra: false, field: 'frase1' });
      r.tag(r.v('frase2'), { x: 540, y: 1710, size: 34, weight: 600, ls: 8, upper: true, color: '#fff', fill: '#0d0d0d', padX: 24, h: 56, maxW: 1000, quebra: false, field: 'frase2' });
      r.tag(`${r.d.dd} ${r.d.month}, ${r.time(1)}`, { x: 56, y: 1826, align: 'left', size: 48, weight: 900, upper: true, color: '#0d0d0d', fill: '#fff', padX: 24, h: 92, maxW: 640, field: 'data', min: 30 });
      r.text(r.v('modo'), { x: 1030, y: 1826, w: 320, align: 'right', size: 28, weight: 700, ls: 3, upper: true, color: '#fff', lines: 2, lh: 1.25, field: 'modo', min: 16 });
      H.names(r, ['p1', 'p2'], { x: 540, y: 1000, w: 900, size: 32, ls: 1, color: '#fff', cresce: 'cima' });
    },
  });

  /* 22 — Família laranja (marrom escuro) */
  T({
    id: 'familia-laranja', name: 'Família Laranja', cat: ['Família', 'Domingo'], color: '#f26a1b',
    fields: [F.txt('palavra', 'Palavra do fundo', 'Domingo', 10), F.txt('titulo0', 'Início do título', 'Culto da', 14), F.txt('titulo', 'Palavra principal', 'Família', 10), F.txt('rotulo', 'Rótulo', 'Pastores presidentes', 28), F.data, F.hora, F.igreja, F.endereco],
    photos: [
      person('p1', 'Pastor', 'Pr. Wellington', 'Pastores presidentes', { x: 10, y: 520, w: 540, h: 780 }, { fadeB: 0.88 }),
      person('p2', 'Pastora', 'Pra. Tatiane', '', { x: 430, y: 560, w: 560, h: 740 }, { fadeB: 0.88 }),
    ],
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 1080, 1920, ['#2a1410', '#1b0d0a', '#2b0f08']));
      r.glow(1000, 1100, 760, c.hsl(0, 95, 40), 0.55);
      r.layer({ x: 0, y: 380, w: 1080, h: 700 }, () => { for (let i = 0; i < 3; i++) r.text(r.v('palavra'), { x: 60, y: 460 + i * 150, w: 900, align: 'left', size: 190, font: 'Anton', upper: true, color: '#fff', min: 120 }); }, null, { blur: 5, alpha: 0.9 });
      r.text(r.d.d, { x: 850, y: 520, size: 440, font: 'Great Vibes', weight: 400, color: c.main, alpha: 0.95, w: 400, min: 200, deco: true });
      H.multi(r, [{ t: r.d.dd + '.', color: '#fff' }, { t: r.d.mon, color: c.main }, { t: '.' + r.time(1), color: '#fff' }], { x: 540, y: 290, w: 700, size: 90, font: 'Anton', weight: 400, field: 'data' });
      r.person('p1'); r.person('p2');
      r.text(r.v('titulo0'), { x: 70, y: 1390, w: 600, align: 'left', size: 120, font: 'Anton', upper: true, color: '#fff', field: 'titulo0', min: 60 });
      H.letters(r, r.v('titulo'), { x: 540, y: 1560, w: 900, size: 230, font: 'Anton', weight: 400, color: '#f4efe8', field: 'titulo', min: 100 },
        (ch, i, sz) => (i === 1 ? { font: 'Great Vibes', weight: 400, color: c.main, size: sz * 1.5, dy: 4 } : null));
      r.text(r.v('rotulo'), { x: 1010, y: 1712, w: 460, align: 'right', size: 28, weight: 700, color: U.ajusta(c.main, '#2a1410', 5.5), field: 'rotulo' });
      r.brand({ x: 290, y: 1846, w: 460, lh: 84, layout: 'row', mono: '#fff', name: { size: 36, weight: 800, color: '#fff' } });
      r.line('rgba(255,255,255,.5)', 560, 1810, 560, 1882, 3);
      H.pin(r, 606, 1846, 22, '#fff', '#1b0d0a');
      r.text(r.v('endereco'), { x: 640, y: 1846, w: 400, align: 'left', size: 30, weight: 700, upper: true, lines: 2, lh: 1.1, color: '#fff', field: 'endereco', min: 18 });
      H.names(r, ['p1', 'p2'], { x: 1010, y: 1754, w: 700, align: 'right', size: 32, ls: 0, color: '#fff', cresce: 'baixo' });
    },
  });

  /* 23 — Virada preto e ouro (5 pessoas) */
  T({
    id: 'virada-ouro', name: 'Virada Dourada', quando: 'virada', hora: '22:00', cat: ['Virada'], color: '#d9a640',
    fields: [F.txt('ano', 'Ano', '2027', 4), F.txt('titulo0', 'Palavra em cursiva', 'Culto da', 14), F.txt('titulo', 'Palavra principal', 'Virada', 10), F.data, F.hora, F.igreja],
    photos: [
      person('p1', 'Pessoa 1 (atrás, esquerda)', 'Jorge', '', { x: 190, y: 290, w: 380, h: 470 }, { fadeB: 0.92, ay: 0 }),
      person('p2', 'Pessoa 2 (atrás, direita)', 'Mirela', '', { x: 520, y: 290, w: 400, h: 470 }, { fadeB: 0.92, ay: 0 }),
      person('p3', 'Pessoa 3 (frente, esquerda)', 'Antônio', '', { x: -20, y: 470, w: 390, h: 500 }, { fadeB: 0.9 }),
      person('p4', 'Pessoa 4 (frente, centro)', 'Rosana', '', { x: 290, y: 520, w: 400, h: 480 }, { fadeB: 0.9 }),
      person('p5', 'Pessoa 5 (frente, direita)', 'Leandro', '', { x: 640, y: 500, w: 440, h: 500 }, { fadeB: 0.9 }),
    ],
    draw(r) {
      const c = r.c, yy = r.v('ano'), a = yy.slice(0, 2) || '20', b = yy.slice(2) || '27';
      r.bg(r.lin(0, 0, 0, 1920, ['#0a0806', '#050403', '#0b0806']));
      r.glow(560, 600, 620, '#5a3d10', 0.5);
      r.layer(FULL, () => {
        r.text(a, { x: 340, y: 240, w: 560, size: 420, font: 'Poppins', weight: 600, color: '#fff', min: 400 });
        r.text(b, { x: 740, y: 1640, w: 640, size: 520, font: 'Poppins', weight: 600, color: '#fff', min: 400 });
      }, (g) => {
        g.globalCompositeOperation = 'source-atop';
        g.fillStyle = r.lin(0, 0, 1080, 1920, ['#7a5316', '#e9c46a', '#8a5f1a', '#f6dc95', '#7a5316']); g.fillRect(0, 0, 1080, 1920);
        r.glitter(FULL, 4, 4200, ['#fff2c4', '#ffd96a', '#b37d22']);
      });
      r.person('p1'); r.person('p2'); r.person('p3'); r.person('p4'); r.person('p5');
      r.text(r.v('ano'), { x: 60, y: 870, w: 180, align: 'left', size: 38, weight: 600, ls: 3, color: '#f3ead6', field: 'ano' });
      r.line('rgba(243,234,214,.7)', 250, 870, 330, 870, 3);
      r.line('rgba(243,234,214,.7)', 900, 870, 1010, 870, 3);
      r.text(r.v('titulo0'), { x: 620, y: 880, w: 560, size: 130, font: 'Great Vibes', weight: 400, color: '#f3ead6', field: 'titulo0', min: 60 });
      r.text(r.v('titulo'), { x: 540, y: 1030, w: 980, size: 240, font: 'Montserrat', weight: 800, upper: true, grad: ['#f8f0dc', '#cbbd9f'], field: 'titulo', min: 100, ls: -2 });
      r.text(`${r.d.d} DE ${r.d.month}, ${r.time(1)}`, { x: 540, y: 1180, w: 900, size: 48, weight: 700, upper: true, ls: 6, color: '#f3ead6', field: 'data', min: 26 });
      r.brand({ x: 230, y: 1660, w: 360, lh: 110, layout: 'stack', mono: '#f2b24a', name: { size: 38, weight: 700, color: '#f3ead6' } });
      H.names(r, ['p1', 'p2', 'p3', 'p4', 'p5'], { y: 1266, size: 30, w: 1000, ls: 1, color: '#e9c46a', min: 20, cresce: 'baixo' });
    },
  });

  /* 24 — Virada geométrica (laranja e marrom) */
  T({
    id: 'virada-geo', name: 'Virada Geométrica', quando: 'virada', hora: '22:00', cat: ['Virada'], color: '#e8742a',
    fields: [F.txt('ano', 'Ano', '2027', 4), F.txt('lema1', 'Lema (esquerda)', 'Novo tempo', 20), F.txt('lema2', 'Lema (direita)', 'Ano de santidade', 24), F.txt('tipo', 'Tipo do evento', 'Culto da virada', 22), F.txt('titulo', 'Palavra principal', 'Virada', 10), F.txt('frase1', 'Frase 1', 'Ano novo', 16), F.txt('frase2', 'Frase 2', 'Vida nova', 16), F.ref, F.data, F.hora, F.igreja],
    photos: [
      person('p1', 'Pessoa (esquerda)', 'Rute', '', { x: 20, y: 440, w: 480, h: 580 }, { ay: 0 }),
      person('p2', 'Pessoa (direita)', 'Pr. Samuel', '', { x: 380, y: 400, w: 540, h: 620 }, { ay: 0 }),
    ],
    draw(r) {
      const c = r.c;
      const cr = '#fff6ea';
      r.bg(U.ajusta(c.hsl(-4, 80, 52), cr, 3.1));
      r.poly(c.hsl(0, 40, 22), [[0, 0], [820, 0], [300, 620], [0, 520]]);
      r.poly(U.ajusta(c.hsl(0, 70, 36), cr, 5.6), [[820, 0], [1080, 0], [1080, 500], [560, 560]]);
      r.circle(c.hsl(10, 90, 58), 120, 760, 300); r.circle(U.ajusta(c.hsl(0, 60, 38), cr, 4.8), 900, 1400, 520);
      r.poly(c.hsl(0, 50, 28), [[0, 1000], [1080, 1250], [1080, 1920], [0, 1920]]);
      r.circle(U.ajusta(c.hsl(-6, 82, 38), cr, 5), 640, 1450, 420);
      r.text(r.v('lema1'), { x: 60, y: 160, w: 400, align: 'left', size: 40, font: 'Barlow Condensed', weight: 700, style: 'italic', upper: true, color: '#f7e7d3', field: 'lema1' });
      r.text(r.v('lema2'), { x: 1020, y: 160, w: 440, align: 'right', size: 40, font: 'Barlow Condensed', weight: 700, style: 'italic', upper: true, color: '#f7e7d3', field: 'lema2' });
      r.text(`${r.d.dd}      ${r.d.mon}      ${r.time(1)}`, { x: 540, y: 276, w: 900, size: 104, font: 'Barlow Condensed', weight: 700, color: '#f7e7d3', field: 'data', min: 40 });
      r.tag(r.v('tipo'), { x: 540, y: 380, size: 34, weight: 600, ls: 6, upper: true, color: '#f7e7d3', stroke: { c: '#f7e7d3', w: 3 }, r: 40, h: 62, padX: 36, minW: 520, field: 'tipo' });
      r.rect('rgba(0,0,0,0.08)', 60, 440, 960, 600);
      r.person('p1'); r.person('p2');
      r.rrect(null, 40, 420, 1000, 640, 0, { c: '#f7e7d3', w: 6 });
      H.letters(r, r.v('titulo'), { x: 48, y: 1196, w: 650, align: 'left', size: 220, font: 'Italiana', weight: 400, upper: true, color: '#fff6ea', field: 'titulo', min: 100 });
      r.text(r.v('ano').slice(-2) || '27', { x: 1036, y: 1196, w: 330, align: 'right', size: 270, font: 'Poppins', weight: 700, color: '#ffc98f', min: 120, field: 'ano' });
      // primeira palavra grande e o resto menor, centralizados juntos em cada metade
      ['frase1', 'frase2'].forEach((f, i) => {
        const [a, ...rest] = String(r.v(f)).split(' '), b = rest.join(' ');
        const letra = { font: 'Barlow Condensed', weight: 700, upper: true, align: 'left' };
        const g1 = Object.assign({ size: 84, color: '#f7e7d3' }, letra), g2 = Object.assign({ size: 62, color: '#fff6ea' }, letra);
        const w1 = r.measure(a, g1), w2 = b ? r.measure(b, g2) + 16 : 0, k = Math.min(1, 440 / (w1 + w2 || 1)), x0 = (i ? 780 : 300) - ((w1 + w2) * k) / 2;
        r.text(a, Object.assign(g1, { x: x0, y: 1370, w: w1 * k + 6, size: 84 * k, field: f, min: 30 }));
        if (b) r.text(b, Object.assign(g2, { x: x0 + (w1 + 16) * k, y: 1370 + 9 * k, w: w2 * k + 6, size: 62 * k, hit: f, min: 26 }));
      });
      r.brand({ x: 60, y: 1760, w: 500, lh: 110, layout: 'row', align: 'left', mono: '#f7e7d3', name: { size: 50, font: 'Barlow Condensed', weight: 700, color: '#fff6ea' } });
      r.text(r.v('ref'), { x: 1020, y: 1762, w: 420, align: 'right', size: 34, weight: 600, upper: true, color: '#f7e7d3', field: 'ref', lines: 2, lh: 1.1, min: 18 });
      H.names(r, ['p1', 'p2'], { y: 1540, size: 34, color: '#fff6ea' });
    },
  });

  /* 25 — Virada com numerais em degradê (roxo) */
  T({
    id: 'virada-degrade', name: 'Virada 2027', quando: 'virada', hora: '22:00', cat: ['Virada'], color: '#7a3fd0',
    fields: [F.txt('ano', 'Ano', '2027', 4), F.txt('titulo0', 'Início do título', 'Culto da', 14), F.txt('titulo', 'Palavra principal', 'Virada', 12), F.txt('chamada', 'Chamada', 'Celebre o novo ano conosco!', 40), F.verso, F.ref, F.data, F.hora, F.igreja],
    photos: [
      person('p1', 'Atrás 1', 'Ana', '', { x: 0, y: 330, w: 250, h: 360 }, { fadeB: 0.9, ay: 0 }),
      person('p2', 'Atrás 2', 'Paulo', '', { x: 220, y: 300, w: 250, h: 360 }, { fadeB: 0.9, ay: 0 }),
      person('p3', 'Atrás 3', 'Lia', '', { x: 560, y: 320, w: 260, h: 360 }, { fadeB: 0.9, ay: 0 }),
      person('p4', 'Atrás 4', 'Davi', '', { x: 790, y: 320, w: 290, h: 380 }, { fadeB: 0.9, ay: 0 }),
      person('p5', 'Frente 1', 'Léo', '', { x: 90, y: 540, w: 330, h: 430 }, { fadeB: 0.92 }),
      person('p6', 'Frente 2 (centro)', 'Pr. Josué', '', { x: 380, y: 480, w: 440, h: 520 }, { fadeB: 0.92 }),
    ],
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 0, 1920, [c.hsl(0, 70, 14), c.hsl(0, 70, 9), c.hsl(0, 60, 12)]));
      [[150, 130], [570, 120], [880, 250]].forEach(([x, y]) => { r.glow(x, y, 120, '#b69cff', 0.9); r.circle('#fff', x, y, 12); });
      r.beam(880, 250, 700, 800, 14, 120, '#9a6bff', 0.5);
      r.bokeh(2, 20, '#8a63ff', { a0: 0.1, a1: 0.35, min: 6, max: 22, area: { x: 0, y: 0, w: 1080, h: 500 } });
      r.person('p1'); r.person('p2'); r.person('p3'); r.person('p4'); r.person('p5'); r.person('p6');
      r.text(`${r.d.dd} DE ${r.d.month}, ${r.time(1)}`, { x: 540, y: 1008, w: 980, size: 58, weight: 800, color: '#fff', field: 'data', min: 32 });
      r.text(r.v('ano'), { x: 540, y: 1232, w: 1020, size: 560, font: 'Poppins', weight: 600, gradDir: 'h', grad: ['#ffb45a', '#ff6fa8', '#9a5cff'], field: 'ano', min: 220, ls: -8 });
      r.text(r.v('chamada'), { x: 70, y: 1560, w: 440, align: 'left', size: 38, weight: 800, upper: true, lines: 2, lh: 1.15, color: '#fff', field: 'chamada', min: 20 });
      r.text(r.v('titulo0'), { x: 1012, y: 1548, w: 440, align: 'right', size: 66, font: 'Montserrat', weight: 500, color: '#fff', field: 'titulo0', min: 36 });
      r.text(r.v('titulo'), { x: 1016, y: 1632, w: 470, align: 'right', size: 116, font: 'Montserrat', weight: 800, upper: true, color: '#fff', field: 'titulo', min: 60, ls: -1 });
      const v = r.v('verso');
      r.text(`${v}${r.v('ref') ? '  ' + r.v('ref') : ''}`, { x: 70, y: 1706, w: 480, align: 'left', size: 29, weight: 500, lines: 5, lh: 1.25, color: '#efe8ff', field: 'verso', min: 20 });
      r.brand({ x: 1012, y: 1812, w: 480, lh: 84, layout: 'row', align: 'right', mono: '#ffb45a', name: { size: 36, weight: 800, color: '#fff' } });
      H.names(r, ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'], { x: 540, y: 1462, w: 960, size: 32, ls: 0, color: '#d9c8ff', min: 22 });
    },
  });

  /* 26 — Santa Ceia verde (faixas inclinadas) */
  T({
    id: 'ceia-verde', name: 'Santa Ceia Verde', cat: ['Ceia', 'Domingo'], color: '#4b9a2a',
    fields: [F.txt('palavra', 'Palavra em destaque', 'Domingo', 10), F.txt('titulo', 'Faixa repetida', 'Santa Ceia', 16), F.data, F.hora, F.hora2, F.igreja],
    photos: [
      person('p1', 'Pessoa (esquerda)', 'Pra. Silvia', '', { x: -50, y: 800, w: 600, h: 960 }, { desce: 1 }),
      person('p2', 'Pessoa (direita)', 'Pr. Edson', '', { x: 330, y: 780, w: 760, h: 980 }, { desce: 1 }),
    ],
    draw(r) {
      const c = r.c, g = r.ctx;
      r.paper('#f6f3ea', 0.07);
      g.save(); g.translate(540, 430); g.rotate(-0.16);
      g.fillStyle = r.lin(0, -300, 0, 300, [U.ajusta(c.hsl(0, 55, 36), '#ffffff', 4), c.hsl(0, 62, 20)]); g.fillRect(-900, -300, 1800, 600);
      g.restore();
      g.save(); g.translate(540, 430); g.rotate(-0.16); g.beginPath(); g.rect(-900, -300, 1800, 600); g.clip(); g.rotate(0.16); g.translate(-540, -430);
      for (let i = 0; i < 1; i++) r.text(r.v('palavra'), { x: 540, y: 372 + i * 350, w: 960, size: 330, font: 'Anton', upper: true, color: '#fff', min: 300, rot: -9.2, field: 'palavra' });
      g.restore();
      g.save(); g.translate(540, 632); g.rotate(-0.16);
      r.text(`${r.v('titulo')}  •  ${r.v('titulo')}`, { x: 0, y: 0, w: 1000, size: 92, font: 'Anton', upper: true, color: '#fff', field: 'titulo', min: 40, ls: 3 });
      g.restore();
      r.brand({ x: 60, y: 92, w: 470, lh: 84, layout: 'row', align: 'left', mono: '#1b1b1b', name: { size: 36, weight: 800, color: '#1b1b1b' } });
      r.person('p1'); r.person('p2');
      r.poly('#f26a21', [[0, 1640], [120, 1672], [260, 1632], [420, 1668], [600, 1636], [800, 1672], [1000, 1632], [1080, 1656], [1080, 1920], [0, 1920]]);
      r.text(`${r.d.dd} ${r.d.mon} • ${r.time(1)}${r.time(2) ? ' E ' + r.time(2) : ''}`, { x: 540, y: 1756, w: 960, size: 134, font: 'Anton', upper: true, color: '#1b1b1b', field: 'data', min: 70 });
      H.names(r, ['p1', 'p2'], { y: 1868, w: 960, size: 36, weight: 800, color: '#1b1b1b', ls: 1 });
    },
  });

  /* 27 — Santa Ceia vermelha e branca */
  T({
    id: 'ceia-vermelha', name: 'Santa Ceia Vermelha', cat: ['Ceia'], color: '#e0161b',
    fields: [F.txt('chamada', 'Chamada', 'Última do ano', 24), F.txt('titulo1', 'Primeira linha', 'Santa', 12), F.txt('titulo2', 'Segunda linha', 'Ceia', 10), F.data, F.hora, F.igreja],
    photos: [
      person('p1', 'Ministro (esquerda)', 'Pr. Mauro', '', { x: -20, y: 470, w: 620, h: 860 }, { bw: { contrast: 1.2, bright: 1.03 }, outline: { c: '#ffffff', w: 14 }, shadow: { c: 'rgba(0,0,0,.35)', b: 18, y: 4 }, desce: 0.95 }),
      person('p2', 'Ministro (direita)', 'Pr. Fabiano', '', { x: 500, y: 450, w: 580, h: 880 }, { bw: { contrast: 1.2, bright: 1.03 }, outline: { c: '#ffffff', w: 14 }, shadow: { c: 'rgba(0,0,0,.35)', b: 18, y: 4 }, desce: 0.95 }),
    ],
    draw(r) {
      const c = r.c;
      r.bg(r.lin(0, 0, 0, 1920, ['#efefef', '#e6e6e6', '#dcdcdc']));
      r.noise(0.05, 'multiply');
      r.text(`${r.d.wd}, ${r.d.dd} DE ${r.d.month} • ${r.time(1)}`, { x: 540, y: 120, w: 980, size: 46, weight: 800, color: '#111', field: 'data', min: 28 });
      for (let i = 0; i < 2; i++) r.text(r.d.month, { x: 540, y: 340 + i * 270, w: 1000, size: 420, font: 'Anton', upper: true, color: U.ajusta(c.main, '#e6e6e6', 3.4), alpha: i ? 0.28 : 1, min: 200, field: i ? undefined : 'data', deco: !!i });
      r.person('p1'); r.person('p2');
      r.text(r.v('chamada'), { x: 540, y: 1382, w: 900, size: 52, weight: 700, upper: true, ls: 10, color: '#111', field: 'chamada', min: 26 });
      r.rect(U.ajusta(c.main, '#ffffff', 3.6), 70, 1430, 940, 200);
      r.text(r.v('titulo1'), { x: 540, y: 1530, w: 840, size: 200, font: 'Bodoni Moda', weight: 900, upper: true, color: '#fff', field: 'titulo1', min: 100 });
      H.letters(r, r.v('titulo2'), { x: 540, y: 1745, w: 760, size: 250, font: 'Montserrat', weight: 900, color: '#111', field: 'titulo2', min: 110 },
        (ch, i, sz) => (i === r.v('titulo2').length - 1 ? { font: 'Great Vibes', weight: 400, size: sz * 1.4, dy: -20 } : null));
      r.brand({ x: 70, y: 1876, w: 580, lh: 54, layout: 'row', align: 'left', mono: c.main, name: { size: 38, weight: 800, color: '#111' } });
      H.names(r, ['p1', 'p2'], { y: 1322, size: 32, color: '#222', cresce: 'cima' });
    },
  });

  /* 28 — Série (branco, laranja, pincelada) */
  T({
    id: 'serie', name: 'Série de Mensagens', quando: 'qua', cat: ['Série', 'Quarta'], color: '#f2531d',
    fields: [F.txt('tipo', 'Chamada', 'Série', 12), F.txt('titulo', 'Título da série', 'Renúncia', 12), F.txt('lema', 'Lema', 'Renunciar para seguir', 36), F.data, F.hora, F.igreja],
    photos: [
      person('p1', 'Pregador 1', 'Pr. Adilson', '', { x: -30, y: 380, w: 340, h: 470 }, { fadeB: 0.96, ay: 0 }),
      person('p2', 'Pregador 2', 'Pr. Vanderlei', '', { x: 240, y: 370, w: 330, h: 470 }, { fadeB: 0.96, ay: 0 }),
      person('p3', 'Pregador 3', 'Pr. Cláudio', '', { x: 490, y: 360, w: 340, h: 470 }, { fadeB: 0.96, ay: 0 }),
      person('p4', 'Pregador 4', 'Pr. Wagner', '', { x: 760, y: 380, w: 340, h: 470 }, { fadeB: 0.96, ay: 0 }),
      person('p5', 'Pastora', 'Pra. Eliane', '', { x: 190, y: 1130, w: 380, h: 400 }, { fadeB: 0.9 }),
      person('p6', 'Pastor', 'Pr. Edvaldo', '', { x: 420, y: 1110, w: 440, h: 420 }, { fadeB: 0.9 }),
    ],
    draw(r) {
      const c = r.c, tx = U.contraste(r.c.main, '#141414') >= 4.6 ? '#141414' : '#ffffff';
      r.paper('#f4f2ee', 0.08);
      r.layer(FULL, () => { [[60, 540, 160, 480, 0.1], [380, 520, 170, 500, -0.05], [700, 500, 150, 500, 0.08], [1000, 520, 140, 470, 0.1]].forEach(([x, y, w, h, a]) => { const g = r.ctx; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c.main; g.beginPath(); g.moveTo(-w / 2, h / 2); g.lineTo(-w * 0.35, -h / 2); g.lineTo(w * 0.45, -h / 2 + 20); g.lineTo(w / 2, h / 2); g.closePath(); g.fill(); g.restore(); }); r.poly(c.main, [[0, 1716], [220, 1700], [480, 1722], [760, 1698], [1080, 1716], [1080, 1920], [0, 1920]]); }, null, { alpha: 0.98 });
      r.text(`${r.d.wd}S - ${r.d.month} - ${r.time(1)}`, { x: 540, y: 170, w: 940, size: 56, weight: 800, upper: true, color: '#1a1a1a', field: 'data', min: 30 });
      r.person('p4'); r.person('p3'); r.person('p2'); r.person('p1');
      r.text(r.v('tipo'), { x: 70, y: 905, w: 380, align: 'left', size: 70, font: 'Anton', upper: true, color: '#1a1a1a', field: 'tipo', min: 36 });
      r.text(r.v('titulo'), { x: 540, y: 1030, w: 1000, size: 260, font: 'Permanent Marker', weight: 400, upper: true, color: U.ajusta(c.main, '#f4f2ee', 3.4), field: 'titulo', min: 110, rot: -3 });
      r.person('p5'); r.person('p6');
      r.text(r.v('lema'), { x: 540, y: 1772, w: 940, size: 64, font: 'Anton', upper: true, ls: 2, color: tx, field: 'lema', min: 30 });
      r.brand({ x: 540, y: 1856, w: 860, lh: 80, layout: 'row', mono: tx, name: { size: 42, weight: 800, color: tx } });
      H.names(r, ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'], { y: 1616, size: 30, w: 940, ls: 0, color: '#1a1a1a', lines: 2, lh: 1.25 });
    },
  });

  /* 29 — Oficina de Homens (preto, vermelho, papel) */
  T({
    id: 'oficina', name: 'Oficina', quando: 'sab', cat: ['Série', 'Família'], color: '#e5231b',
    fields: [F.txt('palavra', 'Palavra gigante do topo', 'Homens', 10), F.txt('titulo0', 'Início do título', 'Oficina de', 16), F.txt('titulo', 'Palavra principal', 'Homens', 10), F.data, F.hora, F.igreja],
    photos: [
      person('p1', 'Participante (esquerda)', 'Mateus', '', { x: -30, y: 400, w: 560, h: 840 }, { bw: { contrast: 1.25, bright: 1.0 }, fadeB: 0.9 }),
      person('p2', 'Pregador (direita)', 'Pr. Osvaldo', '', { x: 420, y: 360, w: 680, h: 880 }, { bw: { contrast: 1.25, bright: 1.0 }, fadeB: 0.9 }),
    ],
    draw(r) {
      const c = r.c, g = r.ctx, forte = U.ajusta(r.c.main, '#ecebe7', 3.6);
      r.paper('#ecebe7', 0.1);
      r.text(r.v('palavra'), { x: 540, y: 190, w: 1000, size: 420, font: 'Permanent Marker', weight: 400, upper: true, color: forte, min: 160, field: 'palavra' });
      r.poly('#151515', [[500, 300], [680, 300], [680, 620], [500, 620]]);
      r.poly('#151515', [[0, 640], [200, 440], [400, 640], [200, 840]]);
      r.poly('#151515', [[760, 440], [960, 640], [760, 840], [560, 640]]);
      r.poly('#151515', [[0, 1180], [200, 980], [400, 1180], [200, 1380]]);
      r.poly('#151515', [[760, 980], [960, 1180], [760, 1380], [560, 1180]]);
      r.rect('#151515', 560, 860, 120, 600);
      r.person('p1'); r.person('p2');
      r.text(r.v('titulo0'), { x: 540, y: 1330, w: 760, size: 200, font: 'Permanent Marker', weight: 400, upper: true, color: '#fff', stroke: { c: '#151515', w: 16 }, field: 'titulo0', min: 90, rot: -2 });
      r.text(r.v('titulo'), { x: 540, y: 1560, w: 960, size: 330, font: 'Permanent Marker', weight: 400, upper: true, color: forte, stroke: { c: '#fff', w: 4 }, field: 'titulo', min: 130, rot: -2, shadow: { c: 'rgba(0,0,0,.25)', b: 8, y: 6 } });
      H.names(r, ['p1', 'p2'], { y: 1688, size: 32, color: '#151515', lh: 1.08 });
      r.rrect('#151515', 130, 1724, 820, 104, 6);
      r.text(`${r.d.dd} DE ${r.d.month}, ${r.time(1)}`, { x: 540, y: 1777, w: 770, size: 74, font: 'Anton', weight: 400, color: '#fff', field: 'data', min: 40 });
      r.brand({ x: 540, y: 1872, w: 900, lh: 70, layout: 'row', mono: '#151515', name: { size: 40, weight: 800, color: '#151515' } });
    },
  });

  /* 30 — Catedral (preto e branco com verde) */
  T({
    id: 'catedral', name: 'Domingo na Catedral', cat: ['Domingo'], color: '#1fc46c',
    fields: [F.txt('titulo', 'Palavra principal', 'Domingo', 10), F.txt('palavra', 'Palavra gigante do fundo', 'Domingo', 10), F.data, F.hora, F.hora2, F.hora3, F.igreja],
    photos: [
      person('p1', 'Pessoa (esquerda)', 'Pr. Fernando', '', { x: -30, y: 430, w: 600, h: 840 }, { bw: { contrast: 1.2, bright: 1.0 }, fadeB: 0.88 }),
      person('p2', 'Pessoa (direita)', 'Priscila', '', { x: 420, y: 450, w: 680, h: 840 }, { bw: { contrast: 1.2, bright: 1.0 }, fadeB: 0.88 }),
    ],
    draw(r) {
      const c = r.c, g = r.ctx;
      r.bg(r.lin(0, 0, 0, 1920, ['#2b2b2b', '#161616', '#070d09']));
      g.save(); g.fillStyle = 'rgba(255,255,255,.07)';
      [[40, 0], [250, 0], [760, 0], [970, 0]].forEach(([x]) => { g.beginPath(); g.moveTo(x - 60, 760); g.lineTo(x - 60, 150); g.arc(x, 150, 60, Math.PI, 0); g.lineTo(x + 60, 760); g.closePath(); g.fill(); });
      g.restore();
      r.beam(540, 190, 540, 900, 150, 520, '#ffffff', 0.26);
      
      r.bokeh(8, 30, '#ffffff', { a0: 0.1, a1: 0.35, min: 3, max: 10, area: { x: 0, y: 400, w: 1080, h: 400 } });
      r.text(r.v('palavra'), { x: 540, y: 520, w: 1000, size: 480, font: 'Anton', upper: true, grad: ['#f4efe4', 'rgba(244,239,228,.2)'], min: 260, field: 'palavra', ls: -4 });
      r.person('p1'); r.person('p2');
      r.glow(300, 1700, 800, c.main, 0.35);
      const t = r.v('titulo').toUpperCase(), n = Math.min(5, t.length);
      H.letters(r, t.slice(0, n), { x: 590, y: 1300, w: 800, size: 300, font: 'Italiana', weight: 400, color: '#f4efe4', field: 'titulo', min: 120 },
        (ch, i, sz) => (i === 0 ? { font: 'Great Vibes', weight: 400, color: U.ajusta(c.main, '#0d1410', 5), size: sz * 1.8, dy: 4 } : null));
      if (t.length > n) r.text(t.slice(n), { x: 560, y: 1480, w: 520, size: 300, font: 'Italiana', color: '#f4efe4', min: 120 });
      r.text(`${r.d.wd}, ${r.d.dd} DE ${r.d.month}`, { x: 540, y: 1650, w: 900, size: 44, weight: 700, ls: 2, color: '#f4efe4', field: 'data', min: 28 });
      const times = [r.time(1), r.time(2), r.time(3)].filter(Boolean).join('  |  ');
      r.tag(times, { x: 540, y: 1735, size: 46, weight: 600, color: '#f4efe4', stroke: { c: 'rgba(244,239,228,.7)', w: 3 }, r: 34, h: 80, padX: 50, minW: 460, field: 'hora' });
      r.brand({ x: 540, y: 1850, w: 700, lh: 90, layout: 'row', mono: '#f4efe4', name: { size: 40, weight: 800, color: '#f4efe4' } });
      H.names(r, ['p1', 'p2'], { y: 120, size: 34, color: '#fff' });
    },
  });
})();
