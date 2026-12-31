/* Cenas: as imagens realistas que servem de fundo aos modelos sem pessoas.
   Cada cena é quadrada e tem duas versões em assets/cenas: a pequena ("-p"), para a galeria, e a grande, para o editor e o arquivo final. */
(function () {
  const R = Engine.R, prontas = {}, espera = {};
  const local = location.protocol === 'file:'; // aberto com dois cliques: o navegador só deixa usar a cópia em .js
  window.CENAS = window.CENAS || {};

  function carregar(nome) {
    if (!nome) return Promise.resolve(true);
    if (espera[nome]) return espera[nome];
    const copia = !local ? Promise.resolve() : new Promise((res) => {
      const s = document.createElement('script'); s.src = `assets/cenas/${nome}.js`; s.onload = res; s.onerror = res; document.head.appendChild(s);
    });
    espera[nome] = copia.then(() => new Promise((res) => {
      const im = new Image();
      im.onload = () => { prontas[nome] = im; delete window.CENAS[nome]; res(true); };
      im.onerror = () => { delete espera[nome]; res(false); };
      im.src = window.CENAS[nome] || `assets/cenas/${nome}.webp`;
    }));
    return espera[nome];
  }
  const cenasDe = (tpl) => [tpl.cena, tpl.extra, tpl.gente].filter(Boolean);
  Engine.cenaPequena = (tpl) => Promise.all(cenasDe(tpl).map((n) => prontas[n] || carregar(n + '-p')));
  Engine.cenaGrande = (tpl) => Promise.all(cenasDe(tpl).map(carregar));
  R.prototype.imagemCena = function (nome) { return prontas[nome] || prontas[nome + '-p'] || null; };

  /* a pessoa trocou a cor do modelo? */
  R.prototype.outraCor = function () { return !!this.st.color && this.st.color.toLowerCase() !== this.tpl.color.toLowerCase(); };
  /* cor de destaque: a original da cena ou, se a pessoa escolheu outra, um tom claro dela */
  R.prototype.realce = function (original, fundo) { return this.outraCor() ? U.ajusta(this.c.hsl(0, Math.max(this.c.s < 12 ? 0 : 55, Math.min(85, this.c.s)), 70), fundo || '#141414', 9.5) : original; };
  R.prototype.escuro = function (l) { return U.hsl(this.c.h, Math.min(this.c.s, 40) * 0.8, l == null ? 5 : l); };

  /* desenha a cena cobrindo o banner. dx, dy: desloca (1 = altura do banner); zoom: aproxima.
     Onde a imagem acaba, ela continua espelhada. tom: força da cor escolhida; guarda: [x, y, rx, ry] do objeto que mantém a cor real */
  R.prototype.cena = function (nome, o) {
    o = o || {};
    const g = this.ctx, H = this.H, W = Engine.BW, L = H * (o.zoom || 1), im = this.imagemCena(nome);
    const x0 = W / 2 + (o.dx || 0) * H - L / 2, y0 = H / 2 + (o.dy || 0) * H - L / 2;
    this.naCena = (fx, fy) => [x0 + fx * L, y0 + fy * L]; this.ladoCena = L;
    if (!im) { this.bg(this.lin(0, 0, 0, H, [this.escuro(16), this.escuro(8)])); return; }
    g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    for (let j = Math.floor(-y0 / L); j <= Math.floor((H - y0 - 0.5) / L); j++) for (let i = Math.floor(-x0 / L); i <= Math.floor((W - x0 - 0.5) / L); i++) {
      g.save(); g.translate(x0 + (i + 0.5) * L, y0 + (j + 0.5) * L); g.scale(i % 2 ? -1 : 1, j % 2 ? -1 : 1);
      g.drawImage(im, -L / 2 - 0.4, -L / 2 - 0.4, L + 0.8, L + 0.8); g.restore();
    }
    g.restore();
    if (this.outraCor()) this.tinge(o.tom == null ? 0.8 : o.tom, o.guarda);
  };
  R.prototype.tinge = function (forca, guarda) {
    const g = this.ctx, e = 0.12, c = Engine.mk(Engine.BW * e, this.H * e), q = c.getContext('2d');
    q.scale(e, e); q.globalAlpha = forca; q.fillStyle = U.hsl(this.c.h, this.c.s < 12 ? 0 : Math.max(34, Math.min(64, this.c.s)), 50); q.fillRect(0, 0, Engine.BW, this.H);
    if (guarda) {
      const [x, y] = this.naCena(guarda[0], guarda[1]), L = this.ladoCena;
      q.globalAlpha = 1; q.globalCompositeOperation = 'destination-out'; q.translate(x, y); q.scale(guarda[2] * L, guarda[3] * L);
      const v = q.createRadialGradient(0, 0, 0, 0, 0, 1); [[0, 0.94], [0.45, 0.9], [0.62, 0.72], [0.78, 0.42], [0.9, 0.15], [1, 0]].forEach(([p, a]) => v.addColorStop(p, `rgba(0,0,0,${a})`)); q.fillStyle = v; q.fillRect(-1, -1, 2, 2);
    }
    g.save(); g.globalCompositeOperation = 'color'; g.imageSmoothingEnabled = true; g.drawImage(c, 0, 0, Engine.BW, this.H); g.restore();
  };
  /* objeto realista recortado (com transparência) por cima do fundo: x, y é o canto de cima à esquerda */
  R.prototype.recorte = function (nome, x, y, w, o) {
    o = o || {};
    const g = this.ctx, im = this.imagemCena(nome); if (!im) return;
    const h = (w * im.height) / im.width;
    g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.translate(x + w / 2, y + h / 2); if (o.giro) g.rotate((o.giro * Math.PI) / 180); if (o.espelha) g.scale(-1, 1);
    if (o.sombra) { g.shadowColor = o.sombra.c; g.shadowBlur = o.sombra.b * this.s; g.shadowOffsetX = (o.sombra.x || 0) * this.s; g.shadowOffsetY = (o.sombra.y || 0) * this.s; }
    g.drawImage(im, -w / 2, -h / 2, w, h); g.restore();
  };
  /* escurece (ou clareia) do ponto a ao ponto b, em fração da altura, sem borda visível */
  R.prototype.sombra = function (a, b, forca, cor) {
    const as = this.folgaSelo; if (as && as.topo && b < a && !this.tpl.z) { const d = as.topo / this.H; a = Math.min(0.78, a + d * 0.9); b = Math.min(0.5, b + d); } // o texto desceu por causa do selo: a sombra desce junto
    const H = this.H, c = cor || this.escuro(4), ps = [];
    for (let i = 0; i <= 10; i++) { const t = i / 10; ps.push([t, U.rgba(c, forca * (t * t * (3 - 2 * t)))]); }
    /* um retângulo só: depois de b o gradiente continua na força máxima até a borda */
    this.rect(this.lin(0, a * H, 0, b * H, ps), 0, b > a ? a * H : 0, Engine.BW, b > a ? H - a * H : a * H);
  };

  /* ---------- letras do título: quatro vozes, a pessoa pode trocar no editor ---------- */
  const VOZES = {
    forte: { nome: 'Forte', font: 'Anton', weight: 400, upper: true, cap: 0.862, lh: 0.96, k: 1.14, ls: 0.004 },
    elegante: { nome: 'Elegante', font: 'Gloock', weight: 400, upper: false, cap: 0.75, lh: 1.02, k: 1.1, ls: -0.012 },
    classica: { nome: 'Clássica', font: 'Cinzel', weight: 600, upper: true, cap: 0.7, lh: 1.04, k: 0.9, ls: 0.01 },
    moderna: { nome: 'Moderna', font: 'Montserrat', weight: 800, upper: true, cap: 0.7, lh: 1.0, k: 0.86, ls: -0.03 },
  };
  /* linha de apoio em letra de mão ("Culto de", "Noite de"): acompanha o título em qualquer letra */
  const CURSIVA = { font: 'Allura', weight: 400, upper: false, cap: 0.589, lh: 1, k: 1.75, ls: 0 };
  Engine.VOZES = VOZES;
  Engine.letraPronta = async (st) => { const v = VOZES[st.letra]; if (v) { await Engine.loadSheet(); await Promise.race([document.fonts.load(`${v.weight} 48px "${v.font}"`, 'AaÁÇÃõ1').catch(() => null), new Promise((r) => setTimeout(r, 6000))]); } };
  R.prototype.voz = function (padrao) { return padrao === 'cursiva' ? CURSIVA : VOZES[this.st.letra] || VOZES[padrao] || VOZES.forte; };

  /* ---------- pilha: textos um embaixo do outro, com o respiro medido pela altura real das letras ---------- */
  R.prototype.kit = function (base) {
    const r = this, f = forma(r), B = Object.assign({ x: 540, w: 920, align: 'center', cor: '#ffffff', sombra: { c: 'rgba(0,0,0,.5)', b: 26, y: 3 } }, base);
    const some = (id) => id && r.off.has(id), val = (id) => (r.tpl.fields.some((f) => f.id === id) ? r.v(id) : id);
    const txt = (str, id, est, gap) => ({
      gap, mede(k) {
        this.o = Object.assign({ align: B.align, w: B.w, color: B.cor, shadow: B.sombra || undefined }, est(k));
        if (!str || some(id)) return 0;
        const d = r.text(str, Object.assign({}, this.o, { x: 0, y: 0, dry: true, field: undefined }));
        this.alt = (this.o.cap || 0.7) * d.size + (d.lines - 1) * d.size * Math.max(this.o.lh || 1.05, this.o.size <= 64 && !this.o.lines ? 1.1 : 0); return this.alt;
      },
      pinta(y) { r.text(str, Object.assign(this.o, { x: B.x, y: y + this.alt / 2, field: id || undefined })); },
    });
    const K = {
      titulo(id, alt, o) {
        o = o || {}; const v = r.voz(o.voz), str = val(id), s = v.upper ? str.toUpperCase() : str, acento = /\s\S*[ÁÉÍÓÚÂÊÔÃÕ]/.test(s) ? (v.font === 'Anton' ? 0.17 : 0.1) : 0;
        const sobe = v.upper && /^\S*[ÁÉÍÓÚÂÊÔÃÕ]/.test(s) ? 0.2 * alt : 0;
        return txt(str, o.campo || id, (k) => { const size = (alt * v.k * k) / v.cap; return Object.assign({ font: v.font, weight: v.weight, upper: v.upper, cap: v.cap, lh: v.lh + acento, size, ls: v.ls * size, lines: 1, min: size * 0.4 }, o.linhas ? { lines: o.linhas } : {}, o.cor ? { color: o.cor } : {}, o.grad ? { grad: o.grad } : {}, o.w ? { w: o.w } : {}, o.mais || {}); }, (o.gap == null ? 40 : o.gap) + sobe);
      },
      texto(id, size, o) {
        o = o || {};
        const str = val(id), campo = str === id ? null : id;
        return txt(o.troca ? o.troca(str) : str, o.campo || campo || (r.tpl.fields.some((f) => f.id === id) ? id : null), (k) => Object.assign({ size: Math.max(size, porFormato(f, 0, 33, 30)) * k, weight: o.peso || 600, upper: !!o.upper, ls: (o.ls || 0) * size * k, lh: o.lh || 1.25 }, o.linhas ? { lines: o.linhas } : {}, o.cor ? { color: o.cor } : {}, o.w ? { w: o.w } : {}, o.mais || {}), o.gap == null ? 30 : o.gap);
      },
      quando(size, o) {
        o = o || {}; size = Math.max(size, porFormato(f, 0, 39, 35));
        return {
          gap: o.gap == null ? 40 : o.gap,
          mede(k) { this.k = k; const d = !some('data') && r._d, h = r.mostra('hora'); return d || h ? 0.7 * size * k : 0; },
          pinta(y) {
            const s = size * this.k, yy = y + 0.35 * s, cor = o.cor || B.cor;
            D.fila(r, [{ t: o.curta ? `${D.dia(r)}, ${r.d.dd}/${r.d.mm}` : `${D.dia(r)}, ${D.dataLonga(r)}`, f: 'data' }, { t: D.hora(r), f: 'hora' }], { x: B.x, y: yy, w: B.w, align: B.align, size: s, weight: o.peso || 700, color: cor, gap: 0.46 * s, sep: D.traco(r, yy, o.sep || cor, s * 0.78, Math.max(2, s * 0.06)), shadow: B.sombra || undefined });
          },
        };
      },
      fio(w, cor, gap, h) { return { gap: gap == null ? 34 : gap, mede(k) { this.k = k; return h || 3; }, pinta(y) { const x = B.align === 'left' ? B.x : B.x - w / 2; r.rect(cor, x, y, w, h || 3); } }; },
    };
    /* o: y (px), ancora 'top' | 'mid' | 'bot', h: altura máxima (encolhe tudo por igual se passar) */
    K.pilha = (itens, o) => {
      const as = r.folgaSelo; if (as && as.topo && !o.ancora && o.y < r.H * 0.2) o = Object.assign({}, o, { y: o.y + as.topo, h: o.h && Math.max(o.h * 0.76, o.h - as.topo) }); // abre espaço para o selo da igreja
      let k = 1, l, total;
      for (let i = 0; i < 6; i++) {
        l = itens.filter(Boolean).map((it) => ({ it, a: it.mede(k) })).filter((e) => e.a > 0);
        total = l.reduce((s, e, j) => s + e.a + (j ? e.it.gap * k : 0), 0);
        if (!o.h || total <= o.h * 1.005) break; k *= Math.max(0.6, o.h / total);
      }
      let y = o.ancora === 'bot' ? o.y - total : o.ancora === 'mid' ? o.y - total / 2 : o.y;
      const ini = y;
      l.forEach((e, j) => { if (j) y += e.it.gap * k; e.it.pinta(y); y += e.a; });
      return { y0: ini, y1: y, k, n: l.length };
    };
    return K;
  };

  /* rodapé: igreja (com logo, se tiver) e endereço */
  R.prototype.rodape = function (o) {
    o = o || {};
    const f = forma(this), por = porFormato, x = o.x == null ? 540 : o.x, al = o.align || 'center', w = o.w || 920, cor = o.cor || '#ffffff', s = o.sombra === false ? undefined : { c: 'rgba(0,0,0,.55)', b: 20, y: 2 }, yb = this.H - por(f, 132, 58, 42) + (o.dy || 0);
    this.marca({ x, y: yb - por(f, 90, 74, 68), w, h: por(f, 104, 86, 80), align: al, cor });
    this.text(this.v('endereco'), { x, y: yb, w, size: por(f, 30, 28, 27), weight: 500, align: al, color: o.cor2 || cor, field: 'endereco', shadow: s });
  };
  window.forma = (r) => ({ H: r.H, alto: r.H > 1500, quad: r.H < 1200 });
  window.porFormato = (f, a, b, c) => (f.alto ? a : f.quad ? c : b); // valor para status, feed, quadrado
})();
