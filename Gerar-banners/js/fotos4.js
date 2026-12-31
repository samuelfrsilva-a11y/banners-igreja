/* Modelos com foto, 31 a 55: Batismo, Escola Bíblica, Avisos, Natal, Família, Santa Ceia, Virada, Missões e Congressos.
   Sem desenho, ícone ou enfeite: só fotografia, luz e letra. O nome da igreja entra escrito; se a igreja enviar a logo, ela aparece no lugar. */
(function () {
  const P = (id, label, name, fx, role) => ({ id, label, name, role: role == null ? null : role, fx: fx || {} });
  const FORTE = 'Anton', FINA = 'Barlow Condensed', SERIFA = 'Gloock', CHEIA = 'DM Serif Display', LIMPA = 'Montserrat';
  const ref = (def) => Object.assign({}, F.ref, { def });
  const som = (a, b, y) => ({ c: `rgba(0,0,0,${a})`, b, y: y || 0 });

  /* o corpo some antes de a foto de exemplo acabar */
  const T = (def) => {
    const M = (window.MOLDES[def.id] || {}).p || {};
    def.photos.forEach((p) => { const m = M[p.id], s = p.fx.some; if (m && s && m.b[1] + m.b[3] < s[1]) { const fim = m.b[1] + m.b[3] - 4; p.fx.some = [Math.min(s[0], fim - 200), fim]; } });
    /* no feed e no quadrado: quando o título fica embaixo, ele encolhe um pouco mais para a pessoa aparecer; a cabeça usa a medida real do recorte */
    const z = def.z, baixo = !!z.titulo && !(z.topo && z.topo[1] > 300), ys = def.photos.map((p) => M[p.id] && M[p.id].b[1]).filter(Boolean);
    z.feed = Object.assign({ k: baixo ? 0.8 : 0.86 }, z.feed); z.square = Object.assign({ k: baixo ? 0.68 : 0.74 }, z.square);
    if (baixo && !z.folga) z.folga = { feed: 150, square: 96 };
    if (!z.alto && ys.length) z.alto = Math.min(...ys) + 4;
    window.T(def);
  };

  /* posição de uma medida do 9:16 no formato atual */
  const yz = (r, zona, y) => { if (!r.plano) r.zona('inicio', () => {}); const z = r.plano[zona]; return z ? y * z.k + z.dy : y; };
  /* o fundo fecha na cor c, de y0 a y1 (medidas da parte indicada), e segue assim até a borda de baixo */
  const fecha = (r, c, zona, y0, y1, f) => r.sombra(yz(r, zona, y0) / r.H, yz(r, zona, y1) / r.H, f == null ? 1 : f, c);
  /* o mesmo a partir de cima */
  const teto = (r, c, zona, y0, y1, f) => r.sombra(yz(r, zona, y1) / r.H, yz(r, zona, y0) / r.H, f == null ? 1 : f, c);
  const quando = (r, o) => D.fila(r, [{ t: `${D.dia(r)}, ${D.dataLonga(r)}`, f: 'data' }, { t: D.hora(r), f: 'hora' }], Object.assign({ x: 540, w: 920, weight: 700, gap: o.size * 0.5, sep: D.traco(r, o.y, o.color, o.size * 0.76, 2.5) }, o));
  const claro = (r, hex, fundo) => (r.outraCor() ? r.realce(hex, fundo) : r.cor(hex, fundo));
  const igreja = (r, o) => r.assina(Object.assign({ x: 540, w: 860 }, o, { tam: (o.h || 96) * 0.415 }));
  const local = (r, o) => r.text(r.v('endereco'), Object.assign({ x: 540, w: 860, size: 29, weight: 500, color: '#fff', field: 'endereco' }, o));
  const nomes = (r, o) => H.names(r, r.tpl.photos.map((p) => p.id), Object.assign({ x: 540, w: 900, size: 27, ls: 0.5, upper: false, weight: 600 }, o));
  const ocultos = (...ids) => ids.map((i) => i + '_name');

  /* ================= BATISMO ================= */
  T({
    id: 'batismo-testemunho', name: 'Eu decidi', livre: true, cat: ['Batismo'], color: '#0f7486', cena: 'f-batismo-testemunho', gente: 'g-batismo-testemunho', base: '#0b4450',
    z: { topo: [104, 470], titulo: [1452, 1664], pe: [1716, 1812], folga: { feed: 300, square: 215 } },
    fields: [F.txt('titulo0', 'Linha de cima', 'Culto de', 22), F.txt('titulo', 'Título', 'Batismo', 12), F.txt('frase', 'Frase', 'Quem crer e for batizado será salvo.', 70), ref('Marcos 16:16'), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa', 'Lucas', { some: [1330, 1560] })], oculto: ocultos('p1'),
    draw(r) {
      const f = r.cor('#073a45');
      r.fundo({ ay: 0, grao: 0.03 });
      teto(r, r.cor('#052b35'), 'topo', 120, 860, 0.84);
      r.zona('topo', () => {
        r.text(r.v('titulo0'), { x: 84, y: 130, w: 900, align: 'left', size: 54, weight: 600, color: '#fff', field: 'titulo0', shadow: som(0.25, 22) });
        r.bloco(r.v('titulo'), [80, 196, 1000, 456], { font: FORTE, color: '#fff', field: 'titulo', shadow: som(0.22, 40, 6) });
      });
      r.zona('gente', () => r.gente());
      fecha(r, f, 'titulo', 1180, 1500);
      r.zona('titulo', () => {
        nomes(r, { y: 1416, color: '#cdeef2' });
        r.text(r.v('frase'), { x: 540, y: 1500, w: 860, lines: 2, lh: 1.2, size: 46, weight: 600, color: '#fff', field: 'frase' });
        r.text(r.v('ref'), { x: 540, y: 1582, w: 700, size: 31, weight: 500, color: claro(r, '#9fdce4', '#073a45'), field: 'ref' });
        quando(r, { y: 1646, size: 44, color: '#fff' });
      });
      r.zona('pe', () => { igreja(r, { y: 1742, h: 92 }); local(r, { y: 1806, color: claro(r, '#c3e6ea', '#073a45') }); });
    },
  });

  T({
    id: 'batismo-rio', name: 'No rio', livre: true, cat: ['Batismo'], color: '#a8662f', cena: 'f-batismo-rio', gente: 'g-batismo-rio', base: '#2a170c',
    z: { topo: [96, 176], titulo: [1206, 1584], pe: [1676, 1800] },
    fields: [F.txt('titulo0', 'Linha de cima', 'Culto de', 22), F.txt('titulo', 'Título', 'Batismo', 12), F.txt('frase', 'Frase', 'Descendo às águas com Cristo', 48), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Ministro (esquerda)', 'Pr. Álvaro', { some: [1130, 1330] }), P('p2', 'Candidato (direita)', 'Mateus', { some: [1130, 1330] })], oculto: ocultos('p1', 'p2'),
    draw(r) {
      const f = r.cor('#241107'), cr = claro(r, '#fbe6c8');
      r.fundo({ ay: 0.1, grao: 0.03 });
      teto(r, r.cor('#3a1c0a'), 'topo', 60, r.H > 1500 ? 470 : 560, r.H > 1500 ? 0.86 : 1);
      r.zona('gente', () => r.gente(['p2', 'p1']));
      fecha(r, f, 'titulo', 900, 1330);
      r.zona('topo', () => igreja(r, { y: 136, h: 96 }));
      r.zona('titulo', () => {
        nomes(r, { y: 1176, color: cr });
        r.text(r.v('titulo0'), { x: 540, y: 1236, w: 900, size: 52, weight: 600, color: cr, field: 'titulo0' });
        r.bloco(r.v('titulo'), [90, 1290, 990, 1490], { font: SERIFA, upper: false, color: '#fff', field: 'titulo' });
        r.text(r.v('frase'), { x: 540, y: 1560, w: 880, size: 42, weight: 500, color: cr, field: 'frase' });
      });
      r.zona('pe', () => { quando(r, { y: 1704, size: 50, color: '#fff' }); local(r, { y: 1780, color: cr }); });
    },
  });

  T({
    id: 'batismo-novos', name: 'Nova vida', livre: true, cat: ['Batismo'], color: '#1f6f9c', cena: 'f-batismo-novos', gente: 'g-batismo-novos', base: '#dfeef4',
    z: { topo: [110, 560], titulo: [1440, 1640], pe: [1700, 1810], folga: { feed: 210, square: 150 } },
    fields: [F.txt('titulo0', 'Linha de cima', 'Culto de batismo', 30), F.txt('titulo', 'Título', 'Nova vida', 14), F.txt('titulo2', 'Complemento', 'em Cristo', 18), F.txt('frase', 'Frase', 'Se alguém está em Cristo, nova criatura é.', 70), ref('2 Coríntios 5:17'), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa (esquerda)', 'Ivone', { some: [1270, 1440] }), P('p2', 'Pessoa (centro)', 'Caio', { some: [1270, 1440] }), P('p3', 'Pessoa (direita)', 'Renan', { some: [1270, 1440] })], oculto: ocultos('p1', 'p2', 'p3'),
    draw(r) {
      const t = r.cor('#0c3a56', '#eef6f9'), d = r.cor('#104f73', '#e0eef6', 5.8);
      r.fundo({ ay: 0, grao: 0.02 });
      r.zona('topo', () => {
        r.text(r.v('titulo0'), { x: 540, y: 134, w: 900, size: 42, weight: 600, color: d, field: 'titulo0' });
        r.bloco(r.v('titulo'), [80, 196, 1000, 416], { font: FINA, weight: 800, color: t, field: 'titulo' });
        r.text(r.v('titulo2'), { x: 540, y: 500, w: 900, size: 108, font: SERIFA, weight: 400, color: d, field: 'titulo2' });
      });
      r.zona('gente', () => r.gente(['p1', 'p3', 'p2']));
      fecha(r, '#f4f9fb', 'titulo', 1120, 1430);
      r.zona('titulo', () => {
        nomes(r, { y: 1408, color: d });
        r.text(r.v('frase'), { x: 540, y: 1490, w: 840, lines: 2, lh: 1.2, size: 44, weight: 600, color: t, field: 'frase' });
        r.text(r.v('ref'), { x: 540, y: 1570, w: 700, size: 31, weight: 500, color: d, field: 'ref' });
        quando(r, { y: 1630, size: 44, color: t });
      });
      r.zona('pe', () => { igreja(r, { y: 1734, h: 92, cor: t }); local(r, { y: 1800, color: d }); });
    },
  });

  T({
    id: 'batismo-ela', name: 'Água clara', livre: true, cat: ['Batismo'], color: '#1f7fae', cena: 'f-batismo-ela', gente: 'g-batismo-ela', base: '#0b3d5c',
    z: { esq: 80, titulo: [1190, 1628], pe: [1678, 1812] },
    fields: [F.txt('titulo', 'Título, linha 1', 'Batismo', 14), F.txt('titulo2', 'Título, linha 2', 'nas águas', 14), F.txt('frase', 'Frase', 'Sepultados com Ele, para andar em novidade de vida', 70), ref('Romanos 6:4'), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa', 'Bianca', { some: [1180, 1420] })], oculto: ocultos('p1'),
    draw(r) {
      const f = r.cor('#072c45'), cl = claro(r, '#bfe3f2', '#072c45');
      r.fundo({ ay: 0.2, grao: 0.02 });
      r.zona('gente', () => r.gente());
      fecha(r, f, 'titulo', 860, 1290);
      r.zona('titulo', () => {
        r.bloco(r.v('titulo'), [80, 1200, 1000, 1350], { font: SERIFA, upper: false, align: 'left', color: '#fff', field: 'titulo' });
        r.bloco(r.v('titulo2'), [80, 1410, 1000, 1500], { font: SERIFA, upper: false, align: 'left', color: cl, field: 'titulo2' });
        r.text(r.v('frase'), { x: 80, y: 1580, w: 780, align: 'left', lines: 2, lh: 1.22, size: 36, weight: 500, color: '#fff', field: 'frase' });
      });
      r.zona('pe', () => {
        quando(r, { x: 80, align: 'left', y: 1700, size: 44, color: cl });
        igreja(r, { x: 80, align: 'left', y: 1784, h: 88, w: 560 });
        r.text(r.v('ref'), { x: 1000, y: 1796, w: 300, align: 'right', size: 31, weight: 500, color: cl, field: 'ref' });
      });
    },
  });

  T({
    id: 'batismo-casal', name: 'Juntos nas águas', livre: true, selo: 86, cat: ['Batismo'], color: '#2f6a55', cena: 'f-batismo-casal', gente: 'g-batismo-casal', base: '#12332a',
    z: { esq: 60, titulo: [1236, 1610], pe: [1676, 1812], folga: { feed: 235, square: 165 } },
    fields: [F.txt('titulo', 'Título, linha 1', 'Decidimos', 16), F.txt('titulo2', 'Título, linha 2', 'seguir a Cristo', 20), F.txt('frase', 'Frase', 'Culto de batismo nas águas', 48), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa (esquerda)', 'Felipe'), P('p2', 'Pessoa (direita)', 'Sara')], oculto: ocultos('p1', 'p2'),
    draw(r) {
      const f = r.cor('#10302a'), cl = claro(r, '#f0e6d2'), g = r.ctx, m = 60, y1 = yz(r, 'titulo', 1170);
      r.bg(f);
      /* a foto fica em uma janela; as pessoas terminam na borda de baixo dela */
      g.save(); g.beginPath(); g.rect(m, m, 1080 - 2 * m, y1 - m); g.clip();
      r.fundo({ ay: 0.25, grao: 0 }); r.zona('gente', () => r.gente(['p2', 'p1'])); g.restore();
      r.zona('titulo', () => {
        r.bloco(r.v('titulo'), [60, 1236, 1020, 1396], { font: FORTE, color: '#fff', align: 'left', field: 'titulo' });
        r.bloco(r.v('titulo2'), [60, 1430, 1020, 1530], { font: FORTE, color: claro(r, '#d8b56a', '#10302a'), align: 'left', field: 'titulo2' });
        r.text(r.v('frase'), { x: 60, y: 1590, w: 960, align: 'left', size: 40, weight: 500, color: cl, field: 'frase' });
      });
      r.zona('pe', () => {
        quando(r, { x: 60, align: 'left', y: 1700, size: 44, color: '#fff' });
        igreja(r, { x: 60, align: 'left', y: 1784, h: 88, w: 620, cor: cl });
      });
    },
  });

  /* ================= ESCOLA BÍBLICA ================= */
  T({
    id: 'ebd-professora', name: 'Sala de aula', livre: true, quando: 'dom', hora: '09:00', cat: ['EBD'], color: '#24507a', cena: 'f-ebd-professora', gente: 'g-ebd-professora', base: '#efe9df',
    z: { esq: 80, selo: 'desce', topo: [112, 610], pe: [1556, 1800], feed: { gente: [1, 92, -330] }, square: { gente: [0.85, 170, -292] } },
    fields: [F.txt('titulo', 'Título, linha 1', 'Escola', 12), F.txt('titulo2', 'Título, linha 2', 'Bíblica', 12), F.txt('titulo3', 'Título, linha 3', 'Dominical', 12), F.txt('frase', 'Frase', 'Venha aprender a Palavra com a gente', 50), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Professora ou professor', 'Profa. Helena', { some: [1420, 1600] })], oculto: ocultos('p1'),
    draw(r) {
      const t = r.cor('#15365a', '#f3eee6'), f = r.cor('#15365a');
      r.fundo({ ay: 0.2, grao: 0.02 });
      r.sombra(0.62, 0.04, 0.9, '#f6f1e8');
      r.zona('gente', () => r.gente());
      r.zona('topo', () => {
        const o = { font: FORTE, color: t, align: 'left' };
        r.bloco(r.v('titulo'), [80, 120, 760, 242], Object.assign({ field: 'titulo' }, o));
        r.bloco(r.v('titulo2'), [80, 302, 760, 424], Object.assign({ field: 'titulo2' }, o));
        r.bloco(r.v('titulo3'), [80, 484, 760, 606], Object.assign({ field: 'titulo3' }, o));
      });
      fecha(r, f, 'pe', 1330, 1600);
      r.zona('pe', () => {
        nomes(r, { x: 80, align: 'left', y: 1512, color: '#fff' });
        r.text(r.v('frase'), { x: 80, y: 1580, w: 900, align: 'left', size: 44, weight: 600, color: '#fff', field: 'frase' });
        quando(r, { x: 80, align: 'left', y: 1654, size: 46, color: claro(r, '#ffd98f', '#15365a') });
        igreja(r, { x: 80, align: 'left', y: 1756, h: 92, w: 900 });
      });
    },
  });

  T({
    id: 'ebd-mestres', name: 'Novo trimestre', livre: true, quando: 'dom', hora: '09:00', cat: ['EBD'], color: '#d29a34', cena: 'f-ebd-mestres', gente: 'g-ebd-mestres', base: '#d9a441',
    z: { topo: [110, 560], pe: [1500, 1800], folga: { feed: 240, square: 136 } },
    fields: [F.txt('titulo0', 'Linha de cima', 'Escola Bíblica Dominical', 34), F.txt('titulo', 'Título, linha 1', 'Novo', 12), F.txt('titulo2', 'Título, linha 2', 'trimestre', 14), F.txt('tema', 'Tema das lições', 'Tema: escreva aqui o tema das lições', 60), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Professor (esquerda)', 'Prof. Osvaldo'), P('p2', 'Professora (direita)', 'Profa. Lívia')], oculto: ocultos('p1', 'p2'),
    draw(r) {
      const t = r.cor('#2b1a08', '#d9a441'), f = r.cor('#2b1a08'), y1 = yz(r, 'pe', 1440), g = r.ctx;
      r.fundo({ ay: 0, grao: 0.03 });
      r.zona('topo', () => {
        r.text(r.v('titulo0'), { x: 540, y: 134, w: 900, size: 42, weight: 700, color: t, field: 'titulo0' });
        r.bloco(r.v('titulo'), [90, 196, 990, 346], { font: SERIFA, upper: false, color: t, field: 'titulo' });
        r.bloco(r.v('titulo2'), [90, 400, 990, 540], { font: SERIFA, upper: false, color: t, field: 'titulo2' });
      });
      g.save(); g.beginPath(); g.rect(0, 0, 1080, y1 + 1); g.clip(); r.zona('gente', () => r.gente(['p2', 'p1'])); g.restore();
      r.rect(f, 0, y1, 1080, r.H - y1);
      r.zona('pe', () => {
        nomes(r, { y: 1482, color: claro(r, '#f0cf8e', '#2b1a08') });
        r.text(r.v('tema'), { x: 540, y: 1546, w: 900, lines: 2, lh: 1.2, size: 44, weight: 600, color: '#fff', field: 'tema' });
        quando(r, { y: 1642, size: 46, color: claro(r, '#ffcf70', '#2b1a08') });
        igreja(r, { y: 1754, h: 92 });
      });
    },
  });

  T({
    id: 'ebd-turma', name: 'Vem pra EBD', livre: true, quando: 'dom', hora: '09:00', cat: ['EBD'], color: '#b4502c', cena: 'f-ebd-turma', gente: 'g-ebd-turma', base: '#efe6da',
    z: { topo: [110, 616], pe: [1500, 1800], folga: { feed: 200, square: 100 } },
    fields: [F.txt('titulo', 'Título, linha 1', 'Vem pra', 14), F.txt('titulo2', 'Título, linha 2', 'EBD', 12), F.txt('frase', 'Frase', 'Uma turma para cada idade, um lugar para você', 60), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa (esquerda)', 'Yasmin'), P('p2', 'Pessoa (centro)', 'Prof. André'), P('p3', 'Pessoa (direita)', 'Rosana')], oculto: ocultos('p1', 'p2', 'p3'),
    draw(r) {
      const c = r.cor('#a8431f', '#efe6da'), f = r.cor('#a8431f', '#ffffff', 5), y1 = yz(r, 'pe', 1440), g = r.ctx;
      r.fundo({ ay: 0, grao: 0.03, tom: 0.3 });
      r.zona('topo', () => {
        r.text(r.v('titulo'), { x: 540, y: 176, w: 900, size: 138, font: FINA, weight: 700, color: r.cor('#3c1c10', '#efe6da'), field: 'titulo' });
        r.bloco(r.v('titulo2'), [130, 270, 950, 606], { font: LIMPA, weight: 900, color: c, ls: -0.03, field: 'titulo2' });
      });
      g.save(); g.beginPath(); g.rect(0, 0, 1080, y1 + 1); g.clip(); r.zona('gente', () => r.gente(['p1', 'p3', 'p2'])); g.restore();
      r.rect(f, 0, y1, 1080, r.H - y1);
      r.zona('pe', () => {
        nomes(r, { y: 1482, color: '#ffe3d6' });
        r.text(r.v('frase'), { x: 540, y: 1550, w: 860, lines: 2, lh: 1.2, size: 44, weight: 600, color: '#fff', field: 'frase' });
        quando(r, { y: 1648, size: 46, color: '#fff' });
        igreja(r, { y: 1754, h: 92 });
      });
    },
  });

  T({
    id: 'ebd-leitor', name: 'Meditai', livre: true, quando: 'dom', hora: '09:00', cat: ['EBD'], color: '#2f5a45', cena: 'f-ebd-leitor', gente: 'g-ebd-leitor', base: '#1d3a2d',
    z: { esq: 80, topo: [110, 480], pe: [1540, 1806], folga: { feed: 320, square: 225 } },
    fields: [F.txt('titulo', 'Título, linha 1', 'Dia de', 14), F.txt('titulo2', 'Título, linha 2', 'aprender', 14), F.txt('frase', 'Frase', 'Tem o seu prazer na lei do Senhor.', 50), ref('Salmos 1:2'), F.txt('nome', 'Nome do encontro', 'Escola Bíblica Dominical', 34), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa', 'Daniel', { some: [1400, 1600] })], oculto: ocultos('p1'),
    draw(r) {
      const f = r.cor('#11261d'), cl = claro(r, '#efe3c4', '#1d3a2d');
      r.fundo({ ay: 0, grao: 0.03 });
      r.zona('topo', () => {
        r.bloco(r.v('titulo'), [80, 116, 1000, 246], { font: CHEIA, upper: false, color: '#fff', align: 'left', field: 'titulo' });
        r.bloco(r.v('titulo2'), [80, 306, 1000, 452], { font: CHEIA, upper: false, color: cl, align: 'left', field: 'titulo2' });
      });
      r.zona('gente', () => r.gente());
      fecha(r, f, 'pe', 1280, 1600);
      r.zona('pe', () => {
        nomes(r, { x: 80, align: 'left', y: 1500, color: cl });
        r.text([r.v('frase'), r.v('ref')].filter(Boolean).join(' '), { x: 80, y: 1562, w: 920, align: 'left', lines: 2, lh: 1.25, size: 36, weight: 500, color: '#fff', field: r.v('frase') ? 'frase' : 'ref' });
        r.text(r.v('nome'), { x: 80, y: 1636, w: 920, align: 'left', size: 46, weight: 700, color: cl, field: 'nome' });
        quando(r, { x: 80, align: 'left', y: 1706, size: 44, color: '#fff' });
        igreja(r, { x: 80, align: 'left', y: 1796, h: 86, w: 900 });
      });
    },
  });

  T({
    id: 'ebd-geracoes', name: 'Todas as idades', livre: true, quando: 'dom', hora: '09:00', cat: ['EBD'], color: '#8a5528', cena: 'f-ebd-geracoes', gente: 'g-ebd-geracoes', base: '#2b190d',
    z: { titulo: [1206, 1620], pe: [1674, 1812] },
    fields: [F.txt('nome', 'Nome do encontro', 'Escola Bíblica Dominical', 34), F.txt('titulo', 'Título', 'Todas as idades', 22), F.txt('frase', 'Frase', 'Instrui o menino no caminho em que deve andar', 60), ref('Provérbios 22:6'), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa (esquerda)', 'Dona Lourdes', { some: [1130, 1340] }), P('p2', 'Pessoa (direita)', 'Davi', { some: [1130, 1340] })], oculto: ocultos('p1', 'p2'),
    draw(r) {
      const f = r.cor('#1f1007'), cl = claro(r, '#ffdca6', '#1f1007');
      r.fundo({ ay: 0.15, grao: 0.03 });
      r.zona('gente', () => r.gente(['p2', 'p1']));
      fecha(r, f, 'titulo', 900, 1280);
      r.zona('titulo', () => {
        r.text(r.v('nome'), { x: 540, y: 1226, w: 900, size: 40, weight: 600, color: cl, field: 'nome' });
        r.bloco(r.v('titulo'), [80, 1312, 1000, 1424], { font: CHEIA, upper: false, color: '#fff', field: 'titulo' });
        r.text(r.v('frase'), { x: 540, y: 1526, w: 860, lines: 2, lh: 1.22, size: 40, weight: 500, color: '#fff', field: 'frase' });
        r.text(r.v('ref'), { x: 540, y: 1602, w: 600, size: 31, weight: 500, color: cl, field: 'ref' });
      });
      r.zona('pe', () => { quando(r, { y: 1698, size: 46, color: cl }); igreja(r, { y: 1784, h: 88 }); });
    },
  });

  /* ================= AVISOS ================= */
  T({
    id: 'aviso-horario', name: 'Novo horário', livre: true, cat: ['Avisos'], color: '#d79a1f', cena: 'f-aviso-horario', gente: 'g-aviso-horario', base: '#f2ede3',
    z: { esq: 80, selo: 'desce', topo: [106, 544], pe: [1446, 1806], feed: { gente: [1, 80, -136] }, square: { gente: [0.8, 150, -204] } },
    fields: [F.txt('titulo', 'Título, linha 1', 'Novo', 12), F.txt('titulo2', 'Título, linha 2', 'horário', 12), F.txt('qual', 'Qual encontro mudou', 'Culto de domingo', 34), F.txt('frase', 'Frase', 'A partir do próximo domingo', 44), F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa', 'Naiara')], oculto: ocultos('p1'),
    draw(r) {
      const t = r.outraCor() ? r.escuro(11) : '#1c2430', c = r.cor('#e3a62b'), y1 = yz(r, 'pe', 1410), g = r.ctx;
      r.fundo({ ay: 0, grao: 0.02, tom: 0.3 });
      g.save(); g.beginPath(); g.rect(0, 0, 1080, y1 + 1); g.clip(); r.zona('gente', () => r.gente()); g.restore();
      r.zona('topo', () => {
        r.bloco(r.v('titulo'), [80, 112, 1000, 286], { font: FORTE, color: t, align: 'left', field: 'titulo' });
        r.bloco(r.v('titulo2'), [80, 366, 1000, 540], { font: FORTE, color: t, align: 'left', field: 'titulo2' });
      });
      r.rect(c, 0, y1, 1080, r.H - y1);
      r.zona('pe', () => {
        r.text(r.v('qual'), { x: 80, y: 1470, w: 920, align: 'left', size: 50, weight: 700, color: t, field: 'qual' });
        r.bloco(r.time(1), [80, 1520, 700, 1656], { font: FORTE, color: t, align: 'left', field: 'hora' });
        r.text(r.v('frase'), { x: 80, y: 1706, w: 920, align: 'left', size: 38, weight: 600, color: t, field: 'frase' });
        igreja(r, { x: 80, align: 'left', y: 1800, h: 84, w: 900, cor: t });
        nomes(r, { x: 1000, align: 'right', w: 360, y: 1800, color: t });
      });
    },
  });

  T({
    id: 'aviso-boasvindas', name: 'Seja bem-vindo', livre: true, cat: ['Avisos'], color: '#c0513a', cena: 'f-aviso-boasvindas', gente: 'g-aviso-boasvindas', base: '#2c140d',
    z: { titulo: [1146, 1390], pe: [1456, 1812] },
    fields: [F.txt('titulo', 'Título, linha 1', 'Seja', 12), F.txt('titulo2', 'Título, linha 2', 'bem-vindo', 14), F.txt('dia1', 'Encontro 1', 'Domingo: Escola Bíblica, 9h', 44), F.txt('dia2', 'Encontro 2', 'Domingo: Culto da Família, 18h30', 44), F.txt('dia3', 'Encontro 3', 'Quarta: Culto de Ensino, 19h30', 44), F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa (esquerda)', 'Edson', { some: [1080, 1290] }), P('p2', 'Pessoa (direita)', 'Vanessa', { some: [1080, 1290] })], oculto: ocultos('p1', 'p2'),
    draw(r) {
      const f = r.cor('#24100a'), cl = claro(r, '#ffd9c4', '#24100a');
      r.fundo({ ay: 0.15, grao: 0.02 });
      r.zona('gente', () => r.gente(['p1', 'p2']));
      fecha(r, f, 'titulo', 860, 1230);
      r.zona('titulo', () => {
        nomes(r, { y: 1128, color: cl });
        r.text(r.v('titulo'), { x: 540, y: 1180, w: 900, size: 74, font: LIMPA, weight: 600, color: cl, field: 'titulo' });
        r.bloco(r.v('titulo2'), [70, 1240, 1010, 1384], { font: FORTE, color: '#fff', field: 'titulo2' });
      });
      r.zona('pe', () => {
        ['dia1', 'dia2', 'dia3'].forEach((id, i) => {
          const [a, ...b] = r.v(id).split(':'), y = 1480 + i * 72, o = { y, size: 38, field: id };
          if (b.length) { r.text(a.trim(), Object.assign({ x: 100, w: 250, align: 'left', weight: 700, color: cl }, o)); r.text(b.join(':').trim(), Object.assign({ x: 980, w: 600, align: 'right', weight: 500, color: '#fff' }, o)); } else r.text(a, Object.assign({ x: 540, w: 880, weight: 600, color: '#fff' }, o));
          if (i < 2 && r.v(id) && r.v('dia' + (i + 2))) r.rect('rgba(255,255,255,.18)', 100, y + 35, 880, 2);
        });
        igreja(r, { y: 1734, h: 88 }); local(r, { y: 1798, color: cl });
      });
    },
  });

  T({
    id: 'aviso-mutirao', name: 'Mutirão', livre: true, quando: 'sab', hora: '08:00', cat: ['Avisos'], color: '#2f7d4a', cena: 'f-aviso-mutirao', gente: 'g-aviso-mutirao', base: '#10341f',
    z: { titulo: [1150, 1514], pe: [1560, 1812] },
    fields: [F.txt('titulo', 'Título', 'Mutirão', 14), F.txt('frase', 'Frase', 'Vamos cuidar juntos da casa do Senhor', 50), F.txt('traga', 'O que levar', 'Traga luvas, balde, vassoura e disposição', 60), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa (esquerda)', 'Rafael', { some: [1070, 1270] }), P('p2', 'Pessoa (centro)', 'Cláudia', { some: [1070, 1270] }), P('p3', 'Pessoa (direita)', 'Sérgio', { some: [1070, 1270] })], oculto: ocultos('p1', 'p2', 'p3'),
    draw(r) {
      const f = r.cor('#0c2a19'), cl = claro(r, '#d6f0c4', '#0c2a19');
      r.fundo({ ay: 0.2, grao: 0.02 });
      r.zona('gente', () => r.gente(['p1', 'p3', 'p2']));
      fecha(r, f, 'titulo', 850, 1210);
      r.zona('titulo', () => {
        nomes(r, { y: 1120, color: cl });
        r.bloco(r.v('titulo'), [80, 1190, 1000, 1420], { font: FINA, weight: 800, color: '#fff', field: 'titulo' });
        r.text(r.v('frase'), { x: 540, y: 1490, w: 900, size: 44, weight: 600, color: '#fff', field: 'frase' });
      });
      r.zona('pe', () => {
        r.text(r.v('traga'), { x: 540, y: 1584, w: 860, lines: 2, lh: 1.2, size: 36, weight: 500, color: cl, field: 'traga' });
        quando(r, { y: 1664, size: 46, color: '#fff' });
        igreja(r, { y: 1752, h: 88 }); local(r, { y: 1806, size: 27, color: cl });
      });
    },
  });

  T({
    id: 'aviso-oracao', name: 'Pedidos de oração', livre: true, cat: ['Avisos'], color: '#7a5a3c', cena: 'f-aviso-oracao', gente: 'g-aviso-oracao', base: '#1a120b',
    z: { esq: 80, titulo: [1200, 1652], pe: [1678, 1806] },
    fields: [F.txt('titulo', 'Título, linha 1', 'Pedidos', 14), F.txt('titulo2', 'Título, linha 2', 'de oração', 14), F.txt('frase', 'Frase', 'Envie o seu nome e o motivo. A igreja vai orar por você.', 80), F.txt('contato', 'Contato', '(00) 00000-0000', 34), F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa', 'Ir. Geraldo', { some: [1190, 1420] })], oculto: ocultos('p1'),
    draw(r) {
      const f = r.cor('#140d07'), cl = claro(r, '#e9cfa8', '#140d07');
      r.fundo({ ay: 0.1, grao: 0.04 });
      r.zona('gente', () => r.gente());
      fecha(r, f, 'titulo', 900, 1290);
      r.zona('titulo', () => {
        nomes(r, { x: 80, align: 'left', y: 1160, color: cl });
        r.bloco(r.v('titulo'), [80, 1210, 1000, 1340], { font: SERIFA, upper: false, align: 'left', color: '#fff', field: 'titulo' });
        r.bloco(r.v('titulo2'), [80, 1394, 1000, 1514], { font: SERIFA, upper: false, align: 'left', color: '#fff', field: 'titulo2' });
        r.text(r.v('frase'), { x: 80, y: 1604, w: 800, align: 'left', lines: 2, lh: 1.28, size: 38, weight: 500, color: '#fff', field: 'frase' });
      });
      r.zona('pe', () => {
        r.text(r.v('contato'), { x: 80, y: 1706, w: 900, align: 'left', size: 56, weight: 700, color: cl, field: 'contato' });
        igreja(r, { x: 80, align: 'left', y: 1790, h: 84, w: 900 });
      });
    },
  });

  /* ================= NATAL ================= */
  T({
    id: 'natal-cantata', name: 'Cantata de Natal', livre: true, quando: 'natal', cat: ['Natal'], color: '#8a2a35', cena: 'f-natal-cantata', gente: 'g-natal-cantata', base: '#0f1c14',
    z: { titulo: [1190, 1602], pe: [1646, 1812] },
    fields: [F.txt('titulo', 'Título, linha 1', 'Cantata', 14), F.txt('titulo2', 'Título, linha 2', 'de Natal', 14), F.txt('frase', 'Frase', 'Vinde, adoremos o Senhor', 44), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Cantora ou cantor', 'Marina', { some: [1170, 1400] })], oculto: ocultos('p1'),
    draw(r) {
      const f = r.cor('#160708'), cl = claro(r, '#f3d49a', '#160708');
      r.fundo({ ay: 0.1, grao: 0.03 });
      r.zona('gente', () => r.gente());
      fecha(r, f, 'titulo', 900, 1270);
      r.zona('titulo', () => {
        nomes(r, { y: 1150, color: cl });
        r.bloco(r.v('titulo'), [80, 1200, 1000, 1360], { font: SERIFA, upper: false, color: '#fff', field: 'titulo' });
        r.bloco(r.v('titulo2'), [80, 1420, 1000, 1500], { font: SERIFA, upper: false, color: cl, field: 'titulo2' });
        r.text(r.v('frase'), { x: 540, y: 1578, w: 880, size: 40, weight: 500, color: '#fff', field: 'frase' });
      });
      r.zona('pe', () => { quando(r, { y: 1670, size: 48, color: cl }); igreja(r, { y: 1756, h: 88 }); local(r, { y: 1808, size: 27, color: '#f0dfd2' }); });
    },
  });

  T({
    id: 'natal-familia', name: 'Natal em família', livre: true, quando: 'natal', cat: ['Natal'], color: '#9a4a24', cena: 'f-natal-familia', gente: 'g-natal-familia', base: '#2a120b',
    z: { topo: [110, 480], pe: [1520, 1806], folga: { feed: 260, square: 185 } },
    fields: [F.txt('titulo', 'Título, linha 1', 'Natal', 12), F.txt('titulo2', 'Título, linha 2', 'em família', 14), F.txt('frase', 'Frase', 'O povo que andava em trevas viu uma grande luz.', 70), ref('Isaías 9:2'), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa (esquerda)', 'Anderson', { some: [1330, 1540] }), P('p2', 'Pessoa (direita)', 'Priscila', { some: [1330, 1540] })], oculto: ocultos('p1', 'p2'),
    draw(r) {
      const f = r.cor('#1f0b06'), cl = claro(r, '#ffd9a0', '#1f0b06');
      r.fundo({ ay: 0.1, grao: 0.03 });
      teto(r, f, 'topo', 60, 760, 0.86);
      r.zona('topo', () => {
        r.bloco(r.v('titulo'), [80, 116, 1000, 316], { font: CHEIA, upper: false, color: '#fff', field: 'titulo' });
        r.bloco(r.v('titulo2'), [80, 380, 1000, 470], { font: CHEIA, upper: false, color: cl, field: 'titulo2' });
      });
      r.zona('gente', () => r.gente(['p1', 'p2']));
      fecha(r, f, 'pe', 1250, 1540);
      r.zona('pe', () => {
        nomes(r, { y: 1482, color: cl });
        r.text(r.v('frase'), { x: 540, y: 1556, w: 860, lines: 2, lh: 1.22, size: 40, weight: 500, color: '#fff', field: 'frase' });
        r.text(r.v('ref'), { x: 540, y: 1628, w: 600, size: 31, weight: 500, color: cl, field: 'ref' });
        quando(r, { y: 1692, size: 46, color: cl });
        igreja(r, { y: 1776, h: 88 });
      });
    },
  });

  /* ================= FAMÍLIA ================= */
  T({
    id: 'familia-pai', name: 'Minha casa', livre: true, cat: ['Família'], color: '#a56a3a', cena: 'f-familia-pai', gente: 'g-familia-pai', base: '#e6d3bb',
    z: { esq: 80, topo: [130, 640], pe: [1590, 1806], folga: { feed: 310, square: 215 } },
    fields: [F.txt('titulo', 'Título, linha 1', 'Eu e a', 14), F.txt('titulo2', 'Título, linha 2', 'minha casa', 14), F.txt('titulo3', 'Título, linha 3', 'serviremos ao Senhor', 24), ref('Josué 24:15'), F.txt('nome', 'Nome do encontro', 'Culto da Família', 30), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa', 'Marcos', { some: [1430, 1620] })], oculto: ocultos('p1'),
    draw(r) {
      const t = r.cor('#3c2110', '#e9d9c3'), f = r.cor('#33190b'), cl = claro(r, '#ffdcb0', '#33190b');
      r.fundo({ ay: 0, grao: 0.02, tom: 0.5 });
      teto(r, r.outraCor() ? U.hsl(r.c.h, 30, 88) : '#f1e2cc', 'topo', 420, 1050, 0.82);
      r.zona('topo', () => {
        const o = { font: SERIFA, upper: false, color: t, align: 'left' };
        r.bloco(r.v('titulo'), [80, 134, 1000, 254], Object.assign({ field: 'titulo' }, o));
        r.bloco(r.v('titulo2'), [80, 310, 1000, 440], Object.assign({ field: 'titulo2' }, o));
        r.bloco(r.v('titulo3'), [80, 500, 1000, 566], Object.assign({ field: 'titulo3' }, o));
        r.text(r.v('ref'), { x: 82, y: 626, w: 600, align: 'left', size: 34, weight: 600, color: r.cor('#4e290d', '#d0ba9b'), field: 'ref' });
      });
      r.zona('gente', () => r.gente());
      fecha(r, f, 'pe', 1330, 1610);
      r.zona('pe', () => {
        nomes(r, { x: 80, align: 'left', y: 1556, color: cl });
        r.text(r.v('nome'), { x: 80, y: 1618, w: 920, align: 'left', size: 52, weight: 700, color: '#fff', field: 'nome' });
        quando(r, { x: 80, align: 'left', y: 1694, size: 46, color: cl });
        igreja(r, { x: 80, align: 'left', y: 1788, h: 86, w: 900 });
      });
    },
  });

  T({
    id: 'familia-geracoes', name: 'Campo da família', livre: true, cat: ['Família'], color: '#c07a26', cena: 'f-familia-geracoes', gente: 'g-familia-geracoes', base: '#341b0a',
    z: { topo: [90, 176], titulo: [1194, 1616], pe: [1664, 1790] },
    fields: [F.txt('titulo0', 'Linha de cima', 'Culto da', 18), F.txt('titulo', 'Título', 'Família', 12), F.txt('frase', 'Frase', 'Crê no Senhor Jesus Cristo, e serás salvo, tu e a tua casa.', 80), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pai', 'Gustavo', { some: [1110, 1310] }), P('p2', 'Filha ou filho', 'Alice', { some: [1110, 1310] }), P('p3', 'Mãe', 'Juliana', { some: [1110, 1310] })], oculto: ocultos('p1', 'p2', 'p3'),
    draw(r) {
      const f = r.cor('#2a1406'), cl = claro(r, '#ffdf9f', '#2a1406');
      r.fundo({ ay: 0.15, grao: 0.03 });
      r.zona('gente', () => r.gente(['p1', 'p3', 'p2']));
      fecha(r, f, 'titulo', 880, 1260);
      r.zona('topo', () => igreja(r, { y: 134, h: 96, cor: r.cor('#4a250c', '#f3dcb8') }));
      r.zona('titulo', () => {
        nomes(r, { y: 1164, color: cl });
        r.text(r.v('titulo0'), { x: 540, y: 1222, w: 900, size: 58, weight: 700, color: cl, field: 'titulo0' });
        r.bloco(r.v('titulo'), [90, 1290, 990, 1490], { font: LIMPA, weight: 900, color: '#fff', ls: -0.03, field: 'titulo' });
        r.text(r.v('frase'), { x: 540, y: 1570, w: 860, lines: 2, lh: 1.22, size: 38, weight: 500, color: '#fff', field: 'frase' });
      });
      r.zona('pe', () => { quando(r, { y: 1688, size: 50, color: cl }); local(r, { y: 1770 }); });
    },
  });

  /* ================= SANTA CEIA ================= */
  T({
    id: 'ceia-gratidao', name: 'Em memória', livre: true, cat: ['Santa Ceia'], color: '#8a5a34', cena: 'f-ceia-gratidao', gente: 'g-ceia-gratidao', base: '#1b0f08',
    z: { titulo: [1200, 1572], pe: [1650, 1806] },
    fields: [F.txt('titulo', 'Título', 'Santa Ceia', 20), F.txt('frase', 'Frase', 'Fazei isto em memória de mim', 44), ref('Lucas 22:19'), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Ministro', 'Pr. Antônio', { some: [1170, 1400] })], oculto: ocultos('p1'),
    draw(r) {
      const f = r.cor('#130a05'), cl = claro(r, '#f0d0a2', '#130a05');
      r.fundo({ ay: 0.05, grao: 0.04 });
      r.zona('gente', () => r.gente());
      fecha(r, f, 'titulo', 880, 1250);
      r.zona('titulo', () => {
        nomes(r, { y: 1120, color: cl });
        r.bloco(r.v('titulo'), [70, 1210, 1010, 1390], { font: SERIFA, upper: false, color: '#fff', field: 'titulo' });
        r.text(r.v('frase'), { x: 540, y: 1486, w: 900, size: 46, weight: 500, color: '#fff', field: 'frase' });
        r.text(r.v('ref'), { x: 540, y: 1552, w: 600, size: 31, weight: 500, color: cl, field: 'ref' });
      });
      r.zona('pe', () => { quando(r, { y: 1674, size: 50, color: cl }); igreja(r, { y: 1770, h: 92 }); });
    },
  });

  T({
    id: 'ceia-comunhao', name: 'Comunhão', livre: true, cat: ['Santa Ceia'], color: '#7c2333', cena: 'f-ceia-comunhao', extra: 'm-ceia-comunhao', gente: 'g-ceia-comunhao', base: '#2a0b10',
    z: { topo: [112, 440], pe: [1640, 1812], folga: { feed: 470, square: 330 } },
    fields: [F.txt('titulo', 'Título', 'Santa Ceia', 20), F.txt('frase', 'Frase', 'Um só pão, um só corpo', 40), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa (esquerda)', 'Ir. Neide'), P('p2', 'Ministro (centro)', 'Pr. Josias'), P('p3', 'Pessoa (direita)', 'Tomás')], oculto: ocultos('p1', 'p2', 'p3'),
    draw(r) {
      const f = r.cor('#1d060a'), cl = claro(r, '#f3cfae', '#1d060a');
      const ay = porFormato(forma(r), 0, 0.55, 0.58);
      r.fundo({ ay, grao: 0.03 });
      teto(r, f, 'topo', 0, 620, 0.7);
      r.zona('topo', () => {
        r.bloco(r.v('titulo'), [80, 130, 1000, 320], { font: FORTE, color: '#fff', field: 'titulo' });
        r.text(r.v('frase'), { x: 540, y: 410, w: 900, size: 52, weight: 500, color: cl, field: 'frase' });
      });
      r.zona('gente', () => r.gente(['p1', 'p3', 'p2']));
      r.frente(ay);
      fecha(r, f, 'pe', 1400, 1640, 0.92);
      r.zona('pe', () => {
        nomes(r, { y: 1600, color: cl });
        quando(r, { y: 1666, size: 50, color: '#fff' });
        igreja(r, { y: 1752, h: 88 }); local(r, { y: 1808, size: 27, color: cl });
      });
    },
  });
  /* o que está na frente das pessoas: a mesa, recortada da própria foto do fundo e colocada no mesmo lugar. Mantém a cor real */
  Engine.R.prototype.frente = function (ay) {
    const g = this.ctx, im = this.imagemCena(this.tpl.extra); if (!im) return;
    const ih = (im.height * Engine.BW) / im.width; g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, this.H >= ih ? 0 : (this.H - ih) * ay, Engine.BW, ih); g.restore();
  };

  /* ================= VIRADA ================= */
  T({
    id: 'virada-gratidao', name: 'Louvor na virada', livre: true, quando: 'virada', hora: '22:00', cat: ['Virada do ano'], color: '#b98a3a', cena: 'f-virada-gratidao', gente: 'g-virada-gratidao', base: '#0a0d16',
    z: { titulo: [1190, 1630], pe: [1670, 1806], folga: { feed: 120, square: 70 } },
    fields: [F.txt('titulo0', 'Linha de cima', 'Culto da virada', 30), F.txt('ano', 'Ano novo', '2027', 4), F.txt('frase', 'Frase', 'Até aqui nos ajudou o Senhor.', 50), ref('1 Samuel 7:12'), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa', 'Keila', { some: [1150, 1370] })], oculto: ocultos('p1'),
    draw(r) {
      const f = r.cor('#080a12'), cl = claro(r, '#f4d28e', '#080a12');
      r.fundo({ ay: 0, grao: 0.03 });
      r.zona('gente', () => r.gente());
      fecha(r, f, 'titulo', 860, 1240);
      r.zona('titulo', () => {
        nomes(r, { y: 1156, color: cl });
        r.text(r.v('titulo0'), { x: 540, y: 1220, w: 900, size: 54, weight: 600, color: '#fff', field: 'titulo0' });
        r.bloco(r.v('ano'), [80, 1280, 1000, 1486], { font: LIMPA, weight: 800, grad: [r.cor('#fff0c9'), r.cor('#e9bd6a')], ls: -0.03, field: 'ano' });
        r.text(r.v('frase'), { x: 540, y: 1556, w: 880, size: 42, weight: 500, color: '#fff', field: 'frase' });
        r.text(r.v('ref'), { x: 540, y: 1612, w: 600, size: 31, weight: 500, color: cl, field: 'ref' });
      });
      r.zona('pe', () => { quando(r, { y: 1694, size: 48, color: cl }); igreja(r, { y: 1780, h: 88 }); });
    },
  });

  /* ================= MISSÕES ================= */
  T({
    id: 'missoes-campo', name: 'Ribeirinhos', livre: true, cat: ['Missões'], color: '#b5651f', cena: 'f-missoes-campo', gente: 'g-missoes-campo', base: '#2b1407',
    z: { esq: 80, titulo: [1160, 1606], pe: [1666, 1806] },
    fields: [F.txt('titulo0', 'Linha de cima', 'Culto de', 18), F.txt('titulo', 'Título', 'Missões', 14), F.txt('frase', 'Frase', 'Ide por todo o mundo, pregai o evangelho a toda criatura.', 80), ref('Marcos 16:15'), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Missionário (esquerda)', 'Miss. Elias', { some: [1100, 1300] }), P('p2', 'Missionária (direita)', 'Miss. Rebeca', { some: [1100, 1300] })], oculto: ocultos('p1', 'p2'),
    draw(r) {
      const f = r.cor('#1f0d04'), cl = claro(r, '#ffd393', '#1f0d04');
      r.fundo({ ay: 0.1, grao: 0.03 });
      r.zona('gente', () => r.gente(['p2', 'p1']));
      fecha(r, f, 'titulo', 850, 1220);
      r.zona('titulo', () => {
        nomes(r, { y: 1120, color: cl });
        r.text(r.v('titulo0'), { x: 80, y: 1190, w: 900, align: 'left', size: 78, font: FINA, weight: 700, color: cl, upper: true, field: 'titulo0' });
        r.bloco(r.v('titulo'), [80, 1262, 1000, 1476], { font: FINA, weight: 800, color: '#fff', field: 'titulo' });
        r.text(r.v('frase'), { x: 80, y: 1560, w: 900, align: 'left', lines: 2, lh: 1.22, size: 38, weight: 500, color: '#fff', field: 'frase' });
      });
      r.zona('pe', () => {
        quando(r, { x: 80, align: 'left', y: 1690, size: 46, color: cl });
        igreja(r, { x: 80, align: 'left', y: 1780, h: 88, w: 600 });
        r.text(r.v('ref'), { x: 1000, y: 1792, w: 280, align: 'right', size: 31, weight: 500, color: cl, field: 'ref' });
      });
    },
  });

  T({
    id: 'missoes-povos', name: 'Todos os povos', livre: true, cat: ['Missões'], color: '#c4602a', cena: 'f-missoes-povos', gente: 'g-missoes-povos', base: '#3a1a0c',
    z: { topo: [110, 540], pe: [1530, 1806], folga: { feed: 210, square: 150 } },
    fields: [F.txt('titulo', 'Título, linha 1', 'Todos', 14), F.txt('titulo2', 'Título, linha 2', 'os povos', 14), F.txt('frase', 'Frase', 'Louvai ao Senhor, todas as nações.', 50), ref('Salmos 117:1'), F.txt('nome', 'Nome do encontro', 'Culto de Missões', 30), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Pessoa (esquerda)', 'Amara', { some: [1330, 1540] }), P('p2', 'Pessoa (centro)', 'Ubirajara', { some: [1330, 1540] }), P('p3', 'Pessoa (direita)', 'Arjun', { some: [1330, 1540] })], oculto: ocultos('p1', 'p2', 'p3'),
    draw(r) {
      const f = r.cor('#2a1006'), cl = claro(r, '#ffd9ac', '#2a1006');
      r.fundo({ ay: 0.1, grao: 0.03 });
      teto(r, r.cor('#8c3712'), 'topo', 200, 960, 0.92);
      r.zona('topo', () => {
        r.bloco(r.v('titulo'), [80, 116, 1000, 306], { font: FORTE, color: '#fff', field: 'titulo' });
        r.bloco(r.v('titulo2'), [80, 346, 1000, 536], { font: FORTE, color: '#fff', field: 'titulo2' });
      });
      r.zona('gente', () => r.gente(['p1', 'p3', 'p2']));
      fecha(r, f, 'pe', 1240, 1540);
      r.zona('pe', () => {
        nomes(r, { y: 1490, color: cl });
        r.text(r.v('nome'), { x: 540, y: 1552, w: 900, size: 50, weight: 700, color: '#fff', field: 'nome' });
        r.text([r.v('frase'), r.v('ref')].filter(Boolean).join(' '), { x: 540, y: 1620, w: 900, lines: 2, lh: 1.22, size: 34, weight: 500, color: '#fff', field: r.v('frase') ? 'frase' : 'ref' });
        quando(r, { y: 1692, size: 46, color: cl });
        igreja(r, { y: 1778, h: 88 });
      });
    },
  });

  T({
    id: 'missoes-envio', name: 'Eis-me aqui', livre: true, cat: ['Missões'], color: '#5f6b32', cena: 'f-missoes-envio', gente: 'g-missoes-envio', base: '#1d200e',
    z: { esq: 80, titulo: [1180, 1596], pe: [1652, 1806] },
    fields: [F.txt('titulo', 'Título', 'Eis-me aqui', 20), F.txt('frase', 'Frase', 'Envia-me a mim.', 40), ref('Isaías 6:8'), F.txt('nome', 'Nome do encontro', 'Culto de Missões', 30), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Missionária ou missionário', 'Miss. Joana', { some: [1160, 1390] })], oculto: ocultos('p1'),
    draw(r) {
      const f = r.cor('#15180a'), cl = claro(r, '#e9e2a6', '#15180a');
      r.fundo({ ay: 0.1, grao: 0.03 });
      r.zona('gente', () => r.gente());
      fecha(r, f, 'titulo', 880, 1250);
      r.zona('titulo', () => {
        nomes(r, { x: 80, align: 'left', y: 1126, color: cl });
        r.bloco(r.v('titulo'), [80, 1190, 1000, 1396], { font: FORTE, color: '#fff', align: 'left', field: 'titulo' });
        r.text([r.v('frase'), r.v('ref')].filter(Boolean).join(' '), { x: 80, y: 1472, w: 920, align: 'left', size: 46, weight: 500, color: cl, field: r.v('frase') ? 'frase' : 'ref' });
        r.text(r.v('nome'), { x: 80, y: 1568, w: 920, align: 'left', size: 52, weight: 700, color: '#fff', field: 'nome' });
      });
      r.zona('pe', () => { quando(r, { x: 80, align: 'left', y: 1676, size: 46, color: cl }); igreja(r, { x: 80, align: 'left', y: 1772, h: 88, w: 900 }); });
    },
  });

  /* ================= CONGRESSOS ================= */
  T({
    id: 'congresso-mulheres', name: 'Mulheres', livre: true, quando: 'sab', cat: ['Congressos'], color: '#1f7a5a', cena: 'f-congresso-mulheres', gente: 'g-congresso-mulheres', base: '#08241a',
    z: { topo: [96, 176], titulo: [1186, 1598], pe: [1674, 1800] },
    fields: [F.txt('titulo0', 'Linha de cima', 'Congresso de', 22), F.txt('titulo', 'Título', 'Mulheres', 14), F.txt('tema', 'Tema', 'Edificadas na Palavra', 40), F.data, F.hora, F.igreja, F.endereco],
    photos: [P('p1', 'Preletora', 'Miss. Raquel', { some: [1150, 1370] })], oculto: ocultos('p1'),
    draw(r) {
      const f = r.cor('#061c14'), cl = claro(r, '#f2d79a', '#061c14');
      r.fundo({ ay: 0.2, grao: 0.03 });
      teto(r, f, 'topo', 0, 360, 0.5);
      r.zona('gente', () => r.gente());
      fecha(r, f, 'titulo', 860, 1240);
      r.zona('topo', () => igreja(r, { y: 136, h: 96 }));
      r.zona('titulo', () => {
        nomes(r, { y: 1150, color: cl });
        r.text(r.v('titulo0'), { x: 540, y: 1214, w: 900, size: 62, weight: 600, color: cl, field: 'titulo0' });
        r.bloco(r.v('titulo'), [80, 1284, 1000, 1474], { font: SERIFA, upper: false, color: '#fff', field: 'titulo' });
        r.text(r.v('tema'), { x: 540, y: 1574, w: 900, size: 48, weight: 600, color: '#fff', field: 'tema' });
      });
      r.zona('pe', () => { quando(r, { y: 1700, size: 50, color: cl }); local(r, { y: 1780 }); });
    },
  });
})();
