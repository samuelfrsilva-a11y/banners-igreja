/* Modelos sem pessoas, parte 2: cenas realistas com texto por cima. */
(function () {
  const por = porFormato, U_ = (f) => por(f, 1, 0.78, 0.655);
  const MARFIM = '#f7f1e6';

  /* ================= COPOS DA CEIA (de Santa Ceia Vermelha) ================= */
  T({
    id: 'copos', base: 'ceia-vermelha', cena: 'copos', name: 'Copos da Ceia', cat: ['Santa Ceia'], color: '#8c2f3f', livre: true,
    fields: [F.txt('titulo1', 'Título, linha 1', 'Santa', 14), F.txt('titulo2', 'Título, linha 2', 'Ceia', 14), F.txt('chamada', 'Frase', 'Em memória de Cristo', 34), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#f0c987');
      r.cena('copos', { dy: por(f, -0.17, -0.2, -0.215), zoom: por(f, 1.12, 1.16, 1.2), tom: 0.85, guarda: [0.5, 0.6, 0.27, 0.24] });
      r.sombra(0.56, 0.76, 0.8);
      const K = r.kit({ w: 940 }), junto = [r.v('titulo1'), r.v('titulo2')].filter(Boolean).join(' ');
      K.pilha([K.titulo(junto, 142 * u, { voz: 'elegante', cor: MARFIM, campo: r.off.has('titulo2') ? 'titulo1' : 'titulo2' }), K.texto('chamada', 42 * u, { cor, gap: 46 * u, peso: 500 }), K.quando(48 * u, { gap: 48 * u })], { y: H * por(f, 0.67, 0.655, 0.645), h: H * por(f, 0.195, 0.19, 0.195) });
      /* as duas palavras são campos diferentes: cada metade abre o seu */
      const t = r.trects.find((k) => k.f === 'titulo2');
      if (t && r.v('titulo1') && r.v('titulo2')) { const m = t.x0 + ((t.x1 - t.x0) * r.v('titulo1').length) / junto.length; r.trects.push(Object.assign({}, t, { x1: m, f: 'titulo1', seq: r.seq++ })); t.x0 = m; }
      r.rodape({ cor2: '#ecd9d4' });
    },
  });

  /* ================= FOGUEIRA (de Fogo) ================= */
  T({
    id: 'chama', base: 'fogo', cena: 'chama', name: 'Fogueira', cat: ['Cultos', 'Círculo de Oração'], quando: 'qua', color: '#c65a1e', livre: true, antes: { color: '#c9412c' },
    fields: [F.txt('titulo1', 'Título, linha 1', 'Quarta', 14), F.txt('titulo2', 'Título, linha 2', 'Profética', 14), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#ffb765');
      r.cena('chama', { dy: por(f, 0.015, 0.03, 0.035), tom: 0.75, guarda: [0.5, 0.62, 0.22, 0.42] });
      r.sombra(0.34, 0.02, 0.5); r.sombra(0.84, 0.97, 0.9);
      const K = r.kit({ w: 940 });
      K.pilha([K.titulo('titulo1', 74 * u, { voz: 'cursiva', cor }), K.titulo('titulo2', 188 * u, { voz: 'forte', gap: 36 * u }), K.quando(50 * u, { gap: 48 * u })], { y: H * por(f, 0.075, 0.05, 0.045), h: H * por(f, 0.25, 0.26, 0.27) });
      r.rodape({ cor2: '#ecdccb' });
    },
  });

  /* ================= CANDEIA (de Noite de Clamor) ================= */
  T({
    id: 'candeia', base: 'clamor', cena: 'candeia', name: 'Candeia', cat: ['Círculo de Oração'], quando: 'sex', hora: '22:00', color: '#7a5230', livre: true, antes: { color: '#3d4a8f' },
    fields: [F.txt('tema', 'Título', 'Noite de clamor', 26), F.txt('frase', 'Frase', 'Vigiai e orai', 34), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#f4c078');
      r.cena('candeia', { dy: por(f, 0.02, 0.06, 0.07), dx: por(f, 0.02, 0.01, 0), tom: 0.8, guarda: [0.52, 0.62, 0.25, 0.2] });
      r.sombra(0.82, 0.96, 0.85);
      const K = r.kit({ x: 76, w: 860, align: 'left' });
      K.pilha([K.titulo('tema', 134 * u, { voz: 'elegante', linhas: 2, cor: MARFIM, mais: { h: H * 0.26 } }), K.texto('frase', 46 * u, { cor, gap: 62 * u, peso: 500 }), K.quando(46 * u, { gap: 48 * u })], { y: H * por(f, 0.09, 0.07, 0.065), h: H * por(f, 0.33, 0.35, 0.36) });
      r.rodape({ x: 76, align: 'left', w: 930, cor2: '#e2d5c8' });
    },
  });

  /* ================= MONTES (de Domingo de Adoração) ================= */
  T({
    id: 'montes', base: 'adoracao', cena: 'montes', name: 'Montes', cat: ['Cultos'], color: '#8a6272', livre: true, antes: { color: '#2b7a72' },
    fields: [F.txt('titulo', 'Título', 'Domingo', 14), F.txt('sub', 'Complemento', 'de adoração', 22), F.txt('frase', 'Frase', 'Elevo os meus olhos para os montes', 44), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#ffe0a6');
      r.cena('montes', { dy: por(f, 0.03, 0.05, 0.05), tom: 0.52 });
      r.sombra(0.54, 0.2, 0.84, r.outraCor() ? r.escuro(12) : '#26294a'); r.sombra(0.7, 0.93, 0.82, r.outraCor() ? r.escuro(6) : '#160b10');
      const K = r.kit({ w: 940 });
      K.pilha([K.titulo('titulo', 176 * u, { voz: 'forte' }), K.titulo('sub', 54 * u, { voz: 'cursiva', cor, gap: 36 * u }), K.texto('frase', 40 * u, { gap: 48 * u, linhas: 2, w: 760, peso: 500 })], { y: H * por(f, 0.09, 0.07, 0.06), h: H * por(f, 0.26, 0.27, 0.28) });
      const B = r.kit({ w: 940 });
      B.pilha([B.quando(50 * u, { cor })], { y: H - por(f, 322, 224, 184), ancora: 'bot' });
      r.rodape({ cor2: '#eee4d6' });
    },
  });

  /* ================= NOITE EM BELÉM (de Natal) ================= */
  T({
    id: 'belem', base: 'natal', cena: 'belem', name: 'Noite em Belém', cat: ['Natal'], quando: 'natal', color: '#28467c', livre: true, antes: { color: '#28518c' },
    fields: [F.txt('titulo0', 'Linha de cima', 'Culto de', 14), F.txt('titulo2', 'Título', 'Natal', 14), F.txt('frase', 'Frase', 'Nasceu o Salvador', 34), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#f7d793');
      r.cena('belem', { dy: por(f, 0.015, 0.03, 0.035), tom: 0.6 });
      r.sombra(0.76, 0.93, 0.8);
      const K = r.kit({ x: 76, w: por(f, 560, 600, 620), align: 'left' });
      K.pilha([K.titulo('titulo0', 46 * u, { voz: 'cursiva', cor }), K.titulo('titulo2', 138 * u, { voz: 'elegante', gap: 36 * u }), K.texto('frase', 42 * u, { gap: 44 * u, peso: 500 })], { y: H * por(f, 0.33, 0.33, 0.33), ancora: 'mid', h: H * 0.3 });
      const B = r.kit({ x: 76, w: 930, align: 'left' });
      B.pilha([B.quando(48 * u, { cor })], { y: H - por(f, 326, 228, 188), ancora: 'bot' });
      r.rodape({ x: 76, align: 'left', w: 930, cor2: '#d3dcec' });
    },
  });

  /* ================= GUIRLANDA (de Culto Natalino) ================= */
  T({
    id: 'guirlanda', base: 'natalino', cena: 'guirlanda', name: 'Guirlanda', cat: ['Natal'], quando: 'natal', color: '#5a4030', livre: true, antes: { color: '#2f6147' },
    fields: [F.txt('titulo0', 'Linha de cima', 'Culto', 12), F.txt('titulo', 'Título', 'Natalino', 14), F.txt('frase', 'Frase', 'Glória a Deus nas alturas', 34), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#f6d28c');
      const z = por(f, 0.86, 1.02, 1.0), dy = por(f, -0.05, -0.055, -0.06);
      r.cena('guirlanda', { zoom: z, dy, tom: 0.75, guarda: [0.5, 0.49, 0.36, 0.36] });
      r.sombra(0.76, 0.97, 0.82); r.sombra(0.16, 0.0, 0.5);
      const [cx, cy] = r.naCena(0.5, 0.49), raio = 0.168 * r.ladoCena;
      const K = r.kit({ x: cx, w: raio * 1.74 });
      K.pilha([K.titulo('titulo0', 46 * u, { voz: 'cursiva', cor }), K.titulo('titulo', 96 * u, { voz: 'elegante', gap: 32 * u }), K.texto(D.dataLonga(r), 40 * u, { campo: 'data', gap: 40 * u, peso: 700, mais: { min: 24 } }), K.texto(D.hora(r), 40 * u, { campo: 'hora', gap: 24 * u, peso: 700, cor })], { y: cy, ancora: 'mid', h: raio * 1.5 });
      const B = r.kit({ w: 940 });
      B.pilha([B.titulo('frase', 38 * u, { voz: 'classica', cor: MARFIM })], { y: H - por(f, 326, 228, 188), ancora: 'bot' });
      r.rodape({ cor2: '#e6dacd' });
    },
  });

  /* ================= CONTADOR (de Virada Geométrica) ================= */
  T({
    id: 'contador', base: 'virada-geo', cena: 'contador', name: 'Contador', cat: ['Virada do ano'], quando: 'virada', hora: '22:00', color: '#6b6f78', livre: true, antes: { color: '#d9622b' },
    fields: [F.txt('ano', 'Ano novo', '2027', 4), F.txt('titulo', 'Título', 'Virada', 14), F.txt('frase1', 'Frase', 'Ano novo, vida nova em Cristo', 36), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, g = r.ctx, cor = r.realce('#ffc46a');
      const z = por(f, 1, 1.24, 1.42);
      r.cena('contador', { zoom: z, dy: por(f, -0.045, -0.05, -0.05), tom: 0.8 });
      r.sombra(0.4, 0.0, 0.42); r.sombra(0.62, 0.95, 0.62);
      /* números nas plaquetas: metade de cima e de baixo, com a sombra da dobra e um dígito ainda virando */
      const L = r.ladoCena, w = 0.1103 * L, h2 = 0.0823 * L, dig = [...(r.v('ano') || '    ')].slice(0, 4), por1 = 1 / 2.13;
      dig.forEach((d, i) => {
        const [cx, cy] = r.naCena(0.5 + (i - 1.5) * 0.25 * por1, 0.5);
        g.save(); g.beginPath(); g.rect(cx - w / 2, cy - h2, w, h2 * 2); g.clip();
        r.text(d, { x: cx, y: cy, w: w * 0.96, size: h2 * 2 * 0.86 / 0.859, font: 'Anton', weight: 400, color: '#f3efe6', hit: 'ano', min: 40 });
        /* luz que cai de cima: a aba de baixo recebe a sombra da de cima */
        g.fillStyle = r.lin(0, cy - h2, 0, cy, ['rgba(0,0,0,.42)', 'rgba(0,0,0,.06)']); g.fillRect(cx - w / 2, cy - h2, w, h2);
        g.fillStyle = r.lin(0, cy, 0, cy + h2, ['rgba(0,0,0,.40)', 'rgba(0,0,0,.10)', 'rgba(0,0,0,.22)']); g.fillRect(cx - w / 2, cy, w, h2);
        g.fillStyle = 'rgba(0,0,0,.9)'; g.fillRect(cx - w / 2, cy - 0.0011 * L, w, 0.0024 * L);
        g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(cx - w / 2, cy + 0.0014 * L, w, 0.0009 * L);
        g.restore();
      });
      const K = r.kit({ w: 940 }), topo = r.naCena(0.5, 0.39)[1], pe = r.naCena(0.5, 0.612)[1];
      K.pilha([K.titulo('titulo', 176 * u, { voz: 'forte' })], { y: topo - 74 * u, ancora: 'bot', h: r.temSelo() ? Math.min(topo * 0.66, Math.max(56, topo - 74 * u - (r.v('titulo').length > 9 ? r.areaSelo().y + r.areaSelo().d + 22 : 0))) : topo * 0.66 });
      K.pilha([K.texto('frase1', 46 * u, { peso: 600 }), K.quando(50 * u, { cor, gap: 48 * u })], { y: pe + 84 * u, h: H * 0.16 });
      r.rodape({ cor2: '#dadde3' });
    },
  });

  /* ================= ÁGUAS (de Transborde) ================= */
  T({
    id: 'aguas', base: 'transborde', cena: 'aguas', name: 'Águas', cat: ['Batismo', 'Cultos'], color: '#3f7098', livre: true, antes: { color: '#1f7fa6' },
    fields: [F.txt('titulo', 'Título', 'Batismo', 12), F.txt('sub', 'Complemento', 'nas águas', 22), F.txt('frase', 'Frase', 'Sepultados com Ele, vivos para Deus', 44), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#ffe6b3');
      r.cena('aguas', { dy: por(f, 0.02, 0.03, 0.03), tom: 0.55 });
      r.sombra(0.5, 0.12, 0.8, r.outraCor() ? r.escuro(12) : '#12263a'); r.sombra(0.58, 0.76, 0.74, r.escuro(6));
      const K = r.kit({ w: 940 });
      K.pilha([K.titulo('titulo', 214 * u, { voz: 'forte' }), K.titulo('sub', 60 * u, { voz: 'cursiva', cor: r.outraCor() ? r.c.hsl(0, 60, 91) : '#fff0cc', gap: 38 * u })], { y: H * por(f, 0.105, 0.08, 0.075), h: H * 0.25 });
      const B = r.kit({ w: 900 });
      B.pilha([B.texto('frase', 42 * u, { linhas: 2, peso: 600 }), B.quando(52 * u, { cor, gap: 52 * u })], { y: H * por(f, 0.735, 0.715, 0.7), h: H * 0.145 });
      r.rodape({ cor2: '#dbe6ef' });
    },
  });

  /* ================= MURO (de Jovens Branco): a palavra pintada nos tijolos ================= */
  T({
    id: 'letras', base: 'jovens-branco', cena: 'tijolo', extra: 'tijolo-relevo', name: 'Muro', cat: ['Mocidade'], quando: 'sab', color: '#9c4a2c', livre: true, antes: { color: '#e2533f' },
    fields: [F.txt('palavra', 'Título', 'Jovens', 8), F.txt('titulo0', 'Tipo de culto', 'Culto da mocidade', 26), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#ffc56e');
      r.cena('tijolo', { tom: 0.85 });
      r.sombra(0.7, 0.93, 0.9);
      const p = [...r.v('palavra').toUpperCase().replace(/\s+/g, '')], v = r.voz('moderna'), peso = v.font === 'Montserrat' ? 900 : v.weight;
      if (p.length) {
        /* status: duas letras por linha; feed e quadrado: metade em cada linha */
        const col = por(f, p.length <= 3 ? 1 : 2, Math.max(2, Math.ceil(p.length / 2)), Math.max(2, Math.ceil(p.length / 2))), lin = [];
        for (let i = 0; i < p.length; i += col) lin.push(p.slice(i, i + col).join(''));
        const y0 = Math.max(H * por(f, 0.055, 0.06, 0.055), r.temSelo() ? r.areaSelo().y + r.areaSelo().d + 28 : 0), y1 = H * por(f, 0.735, 0.7, 0.68), gap = 40 * u, larg = Math.max(...lin.map((l) => r.measure(l, { font: v.font, weight: peso, size: 300 }))), alt = Math.min((y1 - y0 - gap * (lin.length - 1)) / lin.length, (952 / larg) * 300 * v.cap * 1.25), base = { font: v.font, weight: peso, size: 300 };
        const pinta = (cc) => lin.forEach((l, i) => {
          const g = r.ctx, w = r.measure(l, base), sy = alt / (300 * v.cap), sx = Math.min(952 / w, sy * 1.12), y = y0 + (y1 - y0 - (alt * lin.length + gap * (lin.length - 1))) / 2 + i * (alt + gap) + alt / 2;
          g.save(); g.translate(540, y); g.scale(sx, sy); r.text(l, Object.assign({ x: 0, y: 0, color: cc, lh: 1, quebra: false, balance: false, hit: 'palavra' }, base)); g.restore();
        });
        /* a tinta acompanha o relevo: o desenho dos tijolos aparece por dentro da letra */
        const cx = { x: 0, y: 0, w: 1080, h: H }, rel = r.imagemCena('tijolo-relevo');
        r.layer(cx, () => { pinta(r.outraCor() ? U.mix(cor, '#ffffff', 0.35) : '#f6efe2'); }, (g) => {
          if (!rel) return; const L = r.ladoCena, [ax, ay] = r.naCena(0, 0), t = r.trects.length;
          g.globalCompositeOperation = 'multiply'; g.drawImage(rel, ax, ay, L, L);
          g.globalCompositeOperation = 'destination-in'; const M = Engine.mk(1080 * r.s, H * r.s), q = M.getContext('2d'), antes = r.ctx; q.scale(r.s, r.s); r.ctx = q; try { pinta('#000000'); } finally { r.ctx = antes; r.trects.length = t; } g.drawImage(M, 0, 0, 1080, H);
        }, { alpha: 0.95 });
      }
      const K = r.kit({ w: 940 });
      K.pilha([K.texto('titulo0', 48 * u, { cor, peso: 700 }), K.quando(50 * u, { gap: 42 * u })], { y: H - por(f, 326, 228, 188), ancora: 'bot' });
      r.rodape({ cor2: '#ead9ce' });
    },
  });

  /* ================= MICROFONE (de Holofotes) ================= */
  T({
    id: 'fita', base: 'holofotes', cena: 'microfone', name: 'Microfone', cat: ['Mocidade'], quando: 'sab', color: '#b06a2a', livre: true, antes: { color: '#3a7d7c', lado: 'Só as que a gente canta junto' },
    fields: [F.txt('titulo1', 'Título, linha 1', 'Noite de', 14), F.txt('titulo2', 'Título, linha 2', 'Louvor', 14), F.txt('lado', 'Frase', 'Tudo o que tem fôlego louve ao Senhor', 44), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#ffbf73');
      r.cena('microfone', { dy: por(f, 0.02, 0.05, 0.06), dx: por(f, 0.02, 0.02, 0.02), tom: 0.8 });
      r.sombra(0.44, 0.04, 0.66, '#050508'); r.sombra(0.72, 0.93, 0.86, '#050508');
      const K = r.kit({ w: 940 });
      K.pilha([K.titulo('titulo1', 72 * u, { voz: 'cursiva', cor }), K.titulo('titulo2', 226 * u, { voz: 'forte', gap: 38 * u })], { y: H * por(f, 0.075, 0.05, 0.045), h: H * por(f, 0.245, 0.26, 0.27) });
      const B = r.kit({ w: 900 });
      B.pilha([B.texto('lado', 40 * u, { linhas: 2, peso: 500 }), B.quando(50 * u, { cor, gap: 44 * u })], { y: H - por(f, 326, 228, 188), ancora: 'bot', h: H * 0.16 });
      r.rodape({ cor2: '#dedee4' });
    },
  });

  /* ================= CASA ACESA (de Família Azul) ================= */
  T({
    id: 'casa', base: 'familia-azul', cena: 'casa', name: 'Casa acesa', cat: ['Família', 'Cultos'], color: '#7b4a3a', livre: true, antes: { color: '#33608f' },
    fields: [F.txt('titulo0', 'Linha de cima', 'Culto da', 14), F.txt('titulo', 'Título', 'Família', 14), F.txt('frase', 'Frase', 'Eu e a minha casa serviremos ao Senhor', 48), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#ffd091');
      r.cena('casa', { dy: por(f, -0.02, -0.02, -0.02), tom: 0.62, guarda: [0.6, 0.62, 0.44, 0.42] });
      r.sombra(0.46, 0.08, 0.66, r.outraCor() ? r.escuro(6) : '#120a0c'); r.sombra(0.8, 0.96, 0.88);
      const K = r.kit({ x: 76, w: 900, align: 'left' });
      K.pilha([K.titulo('titulo0', 64 * u, { voz: 'cursiva', cor }), K.titulo('titulo', 158 * u, { voz: 'elegante', gap: 34 * u }), K.texto('frase', 40 * u, { linhas: 2, w: 640, gap: 52 * u, peso: 500 }), K.quando(46 * u, { cor, gap: 46 * u })], { y: H * por(f, 0.065, 0.05, 0.045), h: H * por(f, 0.31, 0.33, 0.35) });
      r.rodape({ x: 76, align: 'left', w: 930, cor2: '#ead8ce' });
    },
  });

  /* ================= ESCOLA BÍBLICA ================= */
  T({
    id: 'escola', cena: 'biblia', name: 'Escola Bíblica', cat: ['EBD', 'Cultos'], hora: '09:00', color: '#94603a', livre: true, antes: { color: '#d98a2b' },
    fields: [F.txt('titulo', 'Título', 'Escola Bíblica Dominical', 32), F.txt('frase', 'Frase', 'Lâmpada para os meus pés é a tua palavra', 48), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#ffdca4');
      r.cena('biblia', { dy: por(f, 0.05, 0.075, 0.085), dx: por(f, 0.012, 0, 0), tom: 0.7, guarda: [0.53, 0.56, 0.3, 0.22] });
      r.sombra(0.5, 0.06, 0.72, r.outraCor() ? r.escuro(6) : '#1a0e07'); r.sombra(0.8, 0.96, 0.88, r.outraCor() ? r.escuro(5) : '#140b05');
      const K = r.kit({ w: 940 });
      K.pilha([K.titulo('titulo', 112 * u, { voz: 'elegante', linhas: 3, mais: { h: H * 0.27 } }), K.texto('frase', 40 * u, { linhas: 2, w: 700, gap: 50 * u, peso: 500, cor })], { y: H * por(f, 0.075, 0.055, 0.05), h: H * por(f, 0.32, 0.335, 0.345) });
      const B = r.kit({ w: 940 });
      B.pilha([B.quando(50 * u, { cor })], { y: H - por(f, 322, 224, 184), ancora: 'bot' });
      r.rodape({ cor2: '#eedfcf' });
    },
  });

  /* ================= ROSAS (de Aliança) ================= */
  T({
    id: 'flores', base: 'alianca', cena: 'rosas', name: 'Rosas', cat: ['Círculo de Oração'], quando: 'sab', color: '#b0697a', livre: true, antes: { color: '#b5486a' },
    fields: [F.txt('titulo0', 'Linha de cima', 'Círculo de', 14), F.txt('titulo', 'Título', 'Oração', 14), F.txt('frase', 'Frase', 'Força e dignidade são os seus vestidos', 48), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, tinta = r.outraCor() ? r.c.hsl(0, Math.min(60, r.c.s), 17) : '#46121f', forte = r.outraCor() ? r.c.hsl(0, Math.min(66, r.c.s), 21) : '#701c30';
      r.cena('rosas', { dy: por(f, 0, 0, -0.02), tom: 0.48, guarda: [0.5, 0.2, 0.6, 0.27] });
      r.sombra(por(f, 0.5, 0.48, 0.42), por(f, 0.6, 0.56, 0.5), 0.42, r.outraCor() ? r.c.hsl(0, 40, 90) : '#f6e2dc');
      const K = r.kit({ w: 940, cor: tinta, sombra: null });
      K.pilha([K.titulo('titulo0', 58 * u, { voz: 'cursiva', cor: forte }), K.titulo('titulo', 152 * u, { voz: 'elegante', gap: 32 * u }), K.texto('frase', 40 * u, { linhas: 2, w: 640, gap: 56 * u, peso: 600 }), K.quando(48 * u, { cor: forte, gap: 52 * u, peso: 800 })], { y: H * por(f, 0.515, 0.505, 0.475), h: H * por(f, 0.32, 0.335, 0.36) });
      r.rodape({ cor: tinta, sombra: false });
    },
  });

  /* ================= AGENDA DA SEMANA ================= */
  T({
    id: 'agenda', cena: 'mesa', name: 'Agenda da semana', cat: ['Avisos'], color: '#5b4632', livre: true, antes: { color: '#2f7f8c' },
    fields: [F.txt('titulo', 'Título', 'Nossa semana', 20),
      F.txt('d1', 'Culto 1: dia e hora', 'Domingo, 9h', 18), F.txt('c1', 'Culto 1: nome', 'Escola Dominical', 24), F.txt('d2', 'Culto 2: dia e hora', 'Domingo, 18h30', 18), F.txt('c2', 'Culto 2: nome', 'Culto da Família', 24),
      F.txt('d3', 'Culto 3: dia e hora', 'Quarta, 19h30', 18), F.txt('c3', 'Culto 3: nome', 'Culto de Ensino', 24), F.txt('d4', 'Culto 4: dia e hora', 'Sábado, 19h', 18), F.txt('c4', 'Culto 4: nome', 'Culto da Mocidade', 24), F.txt('d5', 'Culto 5: dia e hora', '', 18), F.txt('c5', 'Culto 5: nome', '', 24), F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#f0c585'), x = 76;
      r.cena('mesa', { dy: por(f, 0, -0.045, -0.075), tom: 0.75, guarda: [0.52, 0.15, 0.32, 0.2] });
      r.sombra(0.28, 0.5, 0.62, r.outraCor() ? r.escuro(6) : '#0d0905');
      const lista = [1, 2, 3, 4, 5].map((i) => [r.v('d' + i), r.v('c' + i), i]).filter(([a, b]) => a || b), n = Math.max(1, lista.length);
      const K = r.kit({ x, w: 930, align: 'left' });
      const t = K.pilha([K.titulo('titulo', 92 * u, { voz: 'forte' })], { y: H * por(f, 0.365, 0.335, 0.31) });
      const topo = t.y1 + 48 * u, pe = H - por(f, 288, 200, 160), h = Math.min((pe - topo) / n, 210 * u);
      lista.forEach(([dia, nome, id], i) => {
        const y = topo + i * h, s = Math.min(54 * u, h * 0.36), sd = Math.min(36 * u, h * 0.25), junta = dia && nome;
        r.rect('rgba(255,255,255,.24)', x, y, 928, 2);
        r.text(dia, { x, y: y + h * (junta ? 0.31 : 0.5), w: 900, size: Math.max(27, sd), weight: 600, align: 'left', color: cor, field: 'd' + id, shadow: { c: 'rgba(0,0,0,.5)', b: 14, y: 2 } });
        r.text(nome, { x, y: y + h * (junta ? 0.68 : 0.5), w: 928, size: s, weight: 700, align: 'left', color: '#ffffff', field: 'c' + id, shadow: { c: 'rgba(0,0,0,.5)', b: 14, y: 2 } });
      });
      r.rodape({ x, align: 'left', w: 930, cor2: '#e4d9cb' });
    },
  });

  /* ================= VERSÍCULO ================= */
  T({
    id: 'versiculo', cena: 'folhas', name: 'Versículo', cat: ['Avisos'], color: '#8c8468', livre: true, antes: { color: '#5b7a4a' },
    fields: [F.txt('verso', 'Texto bíblico', 'O Senhor é o meu pastor, nada me faltará.', 150, { type: 'area' }), F.txt('ref', 'Livro, capítulo e versículo', 'Salmos 23:1', 34), F.igreja],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, tinta = r.outraCor() ? r.c.hsl(0, Math.min(45, r.c.s), 15) : '#2b2a1f', forte = r.outraCor() ? r.c.hsl(0, Math.min(60, r.c.s), 21) : '#4a3b18', v = r.voz('elegante');
      r.cena('folhas', { dy: 0, tom: 0.42 });
      r.sombra(0.3, 0.5, 0.3, r.outraCor() ? r.c.hsl(0, 30, 92) : '#f4ecdf');
      const K = r.kit({ x: 84, w: 880, align: 'left', cor: tinta, sombra: null });
      const s = v.upper ? 92 : 122;
      K.pilha([K.titulo('verso', s * 0.7 * u, { voz: 'elegante', linhas: 9, mais: { h: H * por(f, 0.42, 0.44, 0.44), lh: 1.16 } }), K.fio(90 * u, forte, 54 * u, 4), K.texto('ref', 46 * u, { cor: forte, gap: 44 * u, peso: 700 })], { y: H * por(f, 0.61, 0.6, 0.59), ancora: 'mid', h: H * por(f, 0.52, 0.54, 0.56) });
      r.marca({ x: 84, y: H - por(f, 150, 84, 66), w: 900, h: por(f, 108, 80, 70), align: 'left', cor: tinta });
    },
  });

  /* ordem na galeria: alterna cenas claras e escuras */
  const ordem = ['globo', 'flores', 'porta', 'aguas', 'pulpito', 'mosaico', 'montes', 'papel', 'chama', 'versiculo', 'belem', 'casa', 'escola', 'eco', 'copos', 'candeia', 'letras', 'fita', 'guirlanda', 'meia-noite', 'contador', 'agenda'], lugar = (t) => ordem.indexOf(t.id);
  TEMPLATES.sort((a, b) => lugar(a) - lugar(b)); // os modelos com fotos (-1) ficam como estavam, na frente
})();
