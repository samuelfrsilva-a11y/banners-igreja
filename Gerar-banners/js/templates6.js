/* Modelos sem pessoas, parte 3: fotografia de paisagem e de ambiente ocupando o banner inteiro, com letra por cima. */
(function () {
  const por = porFormato, U_ = (f) => por(f, 1, 0.78, 0.655);
  const igreja = (r, o) => { // nome da igreja (ou a logo enviada) e endereço, sem símbolo desenhado
    const f = forma(r), x = o.x == null ? 540 : o.x, al = o.align || 'center', yb = r.H - por(f, 128, 56, 42);
    r.assina({ x, y: yb - por(f, 70, 58, 53), w: 920, tam: por(f, 38, 33, 30), align: al, cor: o.cor || '#fff' });
    r.text(r.v('endereco'), { x, y: yb, w: 920, size: por(f, 30, 28, 27), weight: 500, align: al, color: o.cor2 || o.cor || '#fff', field: 'endereco' });
  };
  const base = [F.data, F.hora, F.igreja, F.endereco];

  /* ================= CORRENTE (Batismo) ================= */
  T({
    id: 'batismo-corrente', cena: 'f-batismo-corrente', name: 'Rio de manhã', cat: ['Batismo'], color: '#3f7a4a', livre: true,
    fields: [F.txt('titulo', 'Título', 'Batismo', 14), F.txt('frase', 'Frase', 'Eis aqui água; que impede que eu seja batizado?', 60), F.txt('ref', 'Referência', 'Atos 8:36', 34), ...base],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#f3ecc4');
      r.fundo({ ay: por(f, 0, 0.5, 0.46), grao: 0.02 });
      r.sombra(0.56, 0.06, 0.84, r.outraCor() ? r.escuro(9) : '#0f2d1e'); r.sombra(0.62, 0.94, 0.9, r.outraCor() ? r.escuro(6) : '#07191a');
      const K = r.kit({ w: 940 });
      K.pilha([K.titulo('titulo', 236 * u, { voz: 'forte' }), K.texto('frase', 44 * u, { gap: 58 * u, linhas: 2, w: 780, peso: 600 }), K.texto('ref', 34 * u, { gap: 34 * u, peso: 600 })], { y: H * por(f, 0.085, 0.065, 0.06), h: H * por(f, 0.3, 0.36, 0.38) });
      const B = r.kit({ w: 940 });
      B.pilha([B.quando(50 * u, { cor })], { y: H - por(f, 304, 214, 176), ancora: 'bot' });
      igreja(r, {});
    },
  });

  /* ================= IGREJA À NOITE (Natal) ================= */
  T({
    id: 'natal-noite', cena: 'f-natal-noite', name: 'Noite de paz', cat: ['Natal'], quando: 'natal', color: '#2a4a7c', livre: true,
    fields: [F.txt('titulo0', 'Linha de cima', 'Culto de', 14), F.txt('titulo', 'Título', 'Natal', 14), F.txt('frase', 'Frase', 'E o Verbo se fez carne, e habitou entre nós.', 60), F.txt('ref', 'Referência', 'João 1:14', 34), ...base],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#ffdc9a');
      r.fundo({ ay: por(f, 0, 0.6, 0.55), grao: 0.02 });
      r.sombra(0.52, 0.0, 0.5, r.outraCor() ? r.escuro(8) : '#050b1c'); r.sombra(0.58, 0.9, 0.94, r.outraCor() ? r.escuro(5) : '#060a14');
      const K = r.kit({ w: 940 });
      K.pilha([K.texto('titulo0', 56 * u, { cor, peso: 600 }), K.titulo('titulo', 246 * u, { voz: 'elegante', gap: 52 * u }), K.texto('frase', 42 * u, { gap: 60 * u, linhas: 2, w: 760, peso: 500 }), K.texto('ref', 32 * u, { gap: 32 * u, cor, peso: 500 })], { y: H * por(f, 0.085, 0.06, 0.055), h: H * por(f, 0.34, 0.4, 0.42) });
      const B = r.kit({ w: 940 });
      B.pilha([B.quando(50 * u, { cor })], { y: H - por(f, 304, 214, 176), ancora: 'bot' });
      igreja(r, {});
    },
  });

  /* ================= MESA DA MANHÃ (Família) ================= */
  T({
    id: 'familia-mesa', cena: 'f-familia-mesa', name: 'Mesa da família', cat: ['Família'], color: '#8a5a32', livre: true,
    fields: [F.txt('titulo0', 'Linha de cima', 'Culto da', 16), F.txt('titulo', 'Título', 'Família', 14), F.txt('frase', 'Frase', 'Bem-aventurado aquele que teme ao Senhor', 50), F.txt('ref', 'Referência', 'Salmos 128:1', 34), ...base],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, t = r.outraCor() ? r.escuro(16) : '#3a2214', cor = r.outraCor() ? U.ajusta(r.c.hsl(0, 60, 34), '#e6d6bd', 5) : '#74390f';
      r.fundo({ ay: por(f, 0, 0.66, 0.68), grao: 0.02 });
      r.sombra(0.5, 0.0, 0.62, '#f6ecdc'); r.sombra(0.66, 0.95, 0.92, r.outraCor() ? r.escuro(6) : '#1f1109');
      const K = r.kit({ w: 940, cor: t, sombra: null });
      K.pilha([K.texto('titulo0', 60 * u, { cor, peso: 700 }), K.titulo('titulo', 210 * u, { voz: 'elegante', gap: 50 * u, cor: t }), K.texto('frase', 42 * u, { gap: 60 * u, linhas: 2, w: 720, peso: 600 }), K.texto('ref', 32 * u, { gap: 32 * u, cor, peso: 600 })], { y: H * por(f, 0.085, 0.06, 0.055), h: H * por(f, 0.32, 0.38, 0.4) });
      const B = r.kit({ w: 940 });
      B.pilha([B.quando(50 * u, { cor: r.realce('#ffdba6') })], { y: H - por(f, 304, 214, 176), ancora: 'bot' });
      igreja(r, {});
    },
  });

  /* ================= PRIMEIRO SOL (Virada) ================= */
  T({
    id: 'virada-amanhecer', cena: 'f-virada-amanhecer', name: 'Primeiro sol', cat: ['Virada do ano'], quando: 'virada', hora: '22:00', color: '#c8823c', livre: true,
    fields: [F.txt('titulo0', 'Linha de cima', 'Culto da virada', 30), F.txt('ano', 'Ano novo', '2027', 4), F.txt('frase', 'Frase', 'As suas misericórdias não têm fim. Novas são cada manhã.', 70), F.txt('ref', 'Referência', 'Lamentações 3:22-23', 34), ...base],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, cor = r.realce('#ffe2a8');
      r.fundo({ ay: por(f, 0, 0.26, 0.24), grao: 0.02 });
      r.sombra(0.54, 0.25, por(f, 0.88, 0.92, 0.92), r.outraCor() ? r.escuro(12) : '#1a2440'); r.sombra(0.7, 0.96, 0.88, r.outraCor() ? r.escuro(6) : '#140c0c');
      const K = r.kit({ w: 960 });
      K.pilha([K.texto('titulo0', 56 * u, { peso: 600 }), K.titulo('ano', 270 * u, { voz: 'moderna', gap: 52 * u }), K.texto('frase', 44 * u, { gap: 60 * u, linhas: 2, w: 760, peso: 600 }), K.texto('ref', 32 * u, { gap: 32 * u, peso: 600 })], { y: H * por(f, 0.075, 0.055, 0.05), h: H * por(f, 0.31, 0.38, 0.4) });
      const B = r.kit({ w: 940 });
      B.pilha([B.quando(50 * u, { cor })], { y: H - por(f, 304, 214, 176), ancora: 'bot' });
      igreja(r, {});
    },
  });

  /* ================= COMUNICADO (Avisos) ================= */
  T({
    id: 'aviso-igreja', cena: 'f-aviso-igreja', name: 'Comunicado', cat: ['Avisos'], color: '#6f5a40', livre: true,
    fields: [F.txt('titulo', 'Título', 'Comunicado', 16), F.txt('texto', 'Texto do aviso', 'Nesta semana não haverá culto de ensino. Voltamos na próxima quarta, às 19h30.', 150, { type: 'area' }), F.txt('ass', 'Assinatura', 'A direção', 30), F.igreja, F.endereco],
    draw(r) {
      const f = forma(r), u = U_(f), H = f.H, t = r.outraCor() ? r.escuro(14) : '#2c2115', cor = r.outraCor() ? U.ajusta(r.c.hsl(0, 60, 34), '#f1ece2', 5) : '#7a5226';
      r.fundo({ ay: por(f, 0, r.temSelo() ? 0.5 : 0.65, r.temSelo() ? 0.45 : 0.75), grao: 0.02 });
      r.sombra(0.62, 0.12, 0.88, '#f8f4ec'); r.sombra(0.68, 0.95, 0.9, r.outraCor() ? r.escuro(6) : '#17100a');
      const K = r.kit({ x: 80, w: 920, align: 'left', cor: t, sombra: null });
      K.pilha([K.titulo('titulo', 150 * u, { voz: 'elegante', cor: t }), K.texto('texto', 54 * u, { gap: 76 * u, linhas: 6, w: 900, peso: 500, lh: 1.32 }), K.texto('ass', 42 * u, { gap: 60 * u, cor, peso: 700 })], { y: H * por(f, 0.1, 0.075, 0.065), h: H * por(f, 0.42, 0.52, 0.54) });
      igreja(r, { x: 80, align: 'left' });
    },
  });
})();
