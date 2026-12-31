/* Modelos sem pessoas, parte 1: cenas realistas com texto por cima. Cada um parte de um modelo com fotos (base)
   e se redesenha no tamanho de cada formato (livre). As medidas são as do status; u reduz para feed e quadrado. */
(function () {
  const por = porFormato, U_ = (f) => por(f, 1, 0.78, 0.655);
  const MARFIM = '#f7f1e6', OURO = '#e9c27a';

  /* ================= ATÉ OS CONFINS (de Nações) ================= */
  T({
    id: 'globo', base: 'nacoes', cena: 'terra', name: 'Até os confins', cat: ['Missões', 'Cultos'], color: '#2f6fae', livre: true, antes: { color: '#14606b' },
    fields: [F.txt('titulo', 'Título', 'Até os confins da terra', 34), F.txt('sub', 'Tipo de culto', 'Culto de Missões', 30), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#8fc4f2');
      r.cena('terra', { dy: por(f, 0.13, 0.15, 0.16), zoom: 1.06, tom: 0.55 });
      r.sombra(0.62, 0.96, 0.86, '#02050b');
      const K = r.kit({ w: 940 });
      K.pilha([K.texto('sub', 40 * u, { cor, peso: 700 }), K.titulo('titulo', 150 * u, { voz: 'forte', linhas: 3, gap: 36 * u, mais: { h: H * 0.32 } })], { y: H * por(f, 0.075, 0.055, 0.05), h: H * 0.33 });
      const B = r.kit({ w: 940 });
      B.pilha([B.quando(50 * u)], { y: H - por(f, 322, 224, 184), ancora: 'bot' });
      r.rodape({ cor2: '#cfdcea' });
    },
  });

  /* ================= CRUZ DE LUZ (de Série de Mensagens) ================= */
  T({
    id: 'papel', base: 'serie', cena: 'cruz', name: 'Cruz de luz', cat: ['Congressos', 'Cultos'], color: '#5d6b80', livre: true, antes: { color: '#c8553d' },
    fields: [F.txt('tipo', 'Tipo', 'Série de mensagens', 26), F.txt('titulo', 'Título', 'Renúncia', 20), F.txt('lema', 'Frase', 'Tome a sua cruz e siga-me', 40), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#f3dcb4');
      r.cena('cruz', { dy: por(f, 0.055, 0.075, 0.085), tom: 0.85, guarda: [0.5, 0.5, 0.1, 0.24] });
      r.sombra(0.4, 0.04, 0.5); r.sombra(0.8, 0.985, 0.86);
      const K = r.kit({ w: 940 });
      K.pilha([K.texto('tipo', 38 * u, { cor, peso: 600 }), K.titulo('titulo', 128 * u, { voz: 'elegante', gap: 40 * u, cor: MARFIM }), K.texto('lema', 40 * u, { gap: 42 * u, peso: 500 }), K.quando(46 * u, { cor, gap: 44 * u })], { y: H * por(f, 0.07, 0.05, 0.045), h: H * por(f, 0.31, 0.33, 0.345) });
      r.rodape({ cor2: '#d9dee6' });
    },
  });

  /* ================= PORTA ABERTA (de Milagre) ================= */
  T({
    id: 'porta', base: 'milagre', cena: 'porta', name: 'Porta aberta', cat: ['Cultos', 'Círculo de Oração'], quando: 'qua', color: '#b98a4e', livre: true, antes: { color: '#1b5e7a' },
    fields: [F.txt('titulo1', 'Título, linha 1', 'Quarta do', 18), F.txt('titulo2', 'Título, linha 2', 'Milagre', 16), F.txt('ref', 'Frase curta', 'Eis que diante de ti pus uma porta aberta', 48), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#f6cf8f');
      r.cena('porta', { dx: por(f, 0.035, 0.03, 0.03), dy: por(f, 0.05, 0.06, 0.07) + (r.temSelo() && f.alto ? 0.035 : 0), tom: 0.8, guarda: [0.45, 0.54, 0.2, 0.27] });
      r.sombra(0.42, 0.03, 0.6); r.sombra(0.68, 0.85, 0.92);
      const K = r.kit({ w: 940 });
      K.pilha([K.titulo('titulo1', 62 * u, { voz: 'cursiva', cor }), K.titulo('titulo2', 196 * u, { voz: 'forte', gap: 34 * u }), K.texto('ref', 38 * u, { linhas: 2, w: 720, gap: 40 * u, peso: 500 })], { y: H * por(f, 0.065, 0.045, 0.04), h: H * por(f, 0.3, 0.315, 0.325) });
      const B = r.kit({ w: 940 });
      B.pilha([B.quando(52 * u, { cor, curta: true })], { y: H - por(f, 322, 224, 184), ancora: 'bot' });
      r.rodape({ cor2: '#eadcc7' });
    },
  });

  /* ================= PÚLPITO (de Domingo no Templo) ================= */
  T({
    id: 'pulpito', base: 'catedral', cena: 'pulpito', name: 'Púlpito', cat: ['Cultos', 'EBD'], color: '#a8763f', livre: true,
    fields: [F.txt('titulo', 'Título', 'Culto de Ensino', 24), F.txt('sub', 'Frase', 'a Palavra no centro', 30), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#f6d39a');
      r.cena('pulpito', { dy: por(f, -0.1, -0.12, -0.13), zoom: por(f, 1, 1.02, 1.04), tom: 0.8 });
      r.sombra(0.52, 0.0, 0.94, '#120b06'); r.sombra(0.72, 0.9, 0.94, '#120b06');
      const K = r.kit({ w: 940 });
      K.pilha([K.titulo('titulo', 168 * u, { voz: 'forte', linhas: 2, cor: MARFIM, mais: { h: H * 0.3 } }), K.titulo('sub', 50 * u, { voz: 'cursiva', cor, gap: 36 * u })], { y: H * por(f, 0.07, 0.05, 0.045), h: H * por(f, 0.33, 0.35, 0.36) });
      const B = r.kit({ w: 940 });
      B.pilha([B.quando(50 * u, { cor })], { y: H - por(f, 322, 224, 184), ancora: 'bot' });
      r.rodape({ cor2: '#eadcc7' });
    },
  });

  /* ================= MESA DA CEIA (de Santa Ceia Verde) ================= */
  T({
    id: 'mosaico', base: 'ceia-verde', cena: 'ceia', name: 'Mesa da Ceia', cat: ['Santa Ceia', 'Cultos'], color: '#8a5a33', livre: true, antes: { color: '#2f6b52' },
    fields: [F.txt('titulo', 'Título', 'Santa Ceia', 22), F.txt('frase', 'Frase', 'Fazei isto em memória de mim', 40), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce(OURO);
      r.cena('ceia', { dy: por(f, 0, 0.01, 0.015), tom: 0.8, guarda: [0.49, 0.66, 0.27, 0.32] });
      r.sombra(0.42, 0.05, 0.42); r.sombra(0.8, 0.97, 0.88);
      const K = r.kit({ w: 920 });
      K.pilha([K.titulo('titulo', 118 * u, { voz: 'elegante', linhas: 2, cor: MARFIM, mais: { h: H * 0.26 } }), K.fio(96 * u, cor, 44 * u, 3), K.texto('frase', 40 * u, { gap: 40 * u, peso: 500 }), K.quando(48 * u, { cor, gap: 46 * u })], { y: H * por(f, 0.085, 0.055, 0.05), h: H * por(f, 0.29, 0.31, 0.32) });
      r.rodape({ cor2: '#e6d8c6' });
    },
  });

  /* ================= MEIA-NOITE (de Virada Dourada) ================= */
  T({
    id: 'meia-noite', base: 'virada-ouro', cena: 'relogio', name: 'Meia-noite', cat: ['Virada do ano'], quando: 'virada', hora: '22:00', color: '#c8973f', livre: true, antes: { color: '#dcaa4a' },
    fields: [F.txt('ano', 'Ano novo', '2027', 4), F.txt('titulo', 'Título', 'Culto da Virada', 24), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, ouro = r.realce('#edc274'), claro = r.outraCor() ? r.c.hsl(0, 60, 88) : '#fbe8c0', esc = r.outraCor() ? r.c.hsl(0, 62, 56) : '#c48f3c';
      const s = r.temSelo(); // com o selo no canto, o relógio fica um pouco menor e mais baixo
      r.cena('relogio', { zoom: s ? por(f, 0.93, 0.92, 0.92) : 1, dy: por(f, -0.055, -0.07, -0.08) + (s ? 0.008 : 0), tom: 0.78, guarda: [0.5, 0.375, 0.29, 0.3] });
      r.sombra(0.52, 0.72, 0.82, '#04050b');
      const K = r.kit({ w: 940 });
      K.pilha([K.titulo('ano', 178 * u, { voz: 'elegante', grad: [claro, ouro, esc] }), K.titulo('titulo', 58 * u, { voz: 'elegante', gap: 44 * u }), K.quando(46 * u, { cor: ouro, gap: 50 * u })], { y: H * por(f, 0.63, 0.61, 0.592), h: H * por(f, 0.225, 0.22, 0.225) });
      r.rodape({ cor2: '#dcdce4' });
    },
  });

  /* ================= PALCO (de Aviva-nos) ================= */
  T({
    id: 'eco', base: 'aviva', cena: 'palco', name: 'Palco', cat: ['Congressos', 'Cultos'], color: '#c8641e', livre: true, antes: { color: '#e4572e' },
    fields: [F.txt('titulo', 'Título', 'Aviva-nos', 14), F.txt('tipo', 'Tipo', 'Congresso', 24), F.txt('nota', 'Frase', 'Aviva, ó Senhor, a tua obra', 40), F.data, F.hora, F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#ffb45c');
      r.cena('palco', { dy: por(f, -0.17, -0.18, -0.185), tom: 0.92 });
      r.sombra(0.5, 0.63, 0.8, '#050302');
      const K = r.kit({ w: 950 });
      K.pilha([K.texto('tipo', 46 * u, { cor, peso: 700 }), K.titulo('titulo', 236 * u, { voz: 'forte', gap: 38 * u }), K.texto('nota', 40 * u, { gap: 42 * u, peso: 500 }), K.quando(50 * u, { cor, gap: 46 * u })], { y: H * por(f, 0.55, 0.54, 0.53), h: H * por(f, 0.29, 0.275, 0.275) });
      r.rodape({ cor2: '#e8d9cb' });
    },
  });
})();
