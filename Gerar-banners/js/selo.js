/* Selo da igreja: a logo redonda no canto de cima, à esquerda, em todos os banners.
   Depois de desenhar, o motor confere se algum texto ou rosto ficou embaixo do selo. Se ficou, desce o bloco do alto
   (ou diminui um pouco o grupo de pessoas) e desenha de novo. Assim a regra vale também para os textos que a pessoa escrever. */
(function () {
  const R = Engine.R, LADO = { story: [56, 180], feed: [46, 160], square: [40, 146] }, RESPIRO = 20;
  const formato = (r) => (r.H > 1500 ? 'story' : r.H < 1200 ? 'square' : 'feed');

  R.prototype.temSelo = function () { return !!this.st.logo && !this.off.has('logo'); };
  R.prototype.areaSelo = function () { const [m, d] = LADO[formato(this)], q = this.tpl.selo || m; return { x: q, y: q, d }; }; // tpl.selo: distância da borda, quando o modelo tem moldura
  /* ponto logo à direita do selo, nas medidas da parte que está sendo desenhada */
  R.prototype.aoLado = function (vao) {
    const { x, y, d } = this.areaSelo(), z = this.zt || { k: 1, x: 0, y: 0 }, real = x + d + (vao == null ? 28 : vao);
    return { x: (real - z.x) / z.k, y: (y + d / 2 - z.y) / z.k, k: z.k, real };
  };
  /* A logo entra solta, sem disco atrás. As letras do anel saem brancas ou azul-escuras, a cor que aparecer melhor no fundo daquele canto */
  R.prototype.selo = function () {
    if (!this.temSelo()) return;
    const { x, y, d } = this.areaSelo(), g = this.ctx, L = this.st.logo, f = daIgreja(L.img) ? fundoDoAnel(this, x, y, d) : null, escura = !!f && f.escura;
    g.save();
    /* fundo claro e escuro ao mesmo tempo: um halo leve, da cor contrária, segura a leitura */
    if (f && f.pior < 5) { g.shadowColor = escura ? 'rgba(255,255,255,.75)' : 'rgba(0,0,0,.6)'; g.shadowBlur = 9 * this.s; }
    g.imageSmoothingQuality = 'high'; g.drawImage(reduzida(L, Engine.logoNaCor(L, escura), Math.round(d * this.s), escura), x, y, d, d);
    g.restore();
  };
  const TINTA = '#121e3a', daIgreja = (im) => im.src === window.SELO_PADRAO;
  Engine.logoNaCor = function (L, escura) {
    if (!escura || !daIgreja(L.img)) return L.img;
    if (L.escura) return L.escura;
    const w = L.img.width, c = Engine.mk(w, w), g = c.getContext('2d'), [cx, cy, r] = window.SELO_DISCO;
    g.drawImage(L.img, 0, 0, w, w); g.globalCompositeOperation = 'source-atop'; g.fillStyle = TINTA;
    g.beginPath(); g.rect(0, 0, w, w); g.arc(cx * w, cy * w, r * w, 0, Math.PI * 2, true); g.fill('evenodd');
    return (L.escura = c);
  };
  /* olha o banner já pronto embaixo das letras e compara o contraste do branco com o do azul-escuro */
  const lin = (v) => (v /= 255) <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  const luz = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b), TL = luz(18, 30, 58);
  let sonda = null;
  function fundoDoAnel(r, x, y, d) {
    const N = 40, s = r.s; sonda = sonda || Engine.mk(N, N);
    const g = sonda.getContext('2d', { willReadFrequently: true }); g.clearRect(0, 0, N, N); g.imageSmoothingQuality = 'high';
    let p; try { g.drawImage(r.ctx.canvas, x * s, y * s, d * s, d * s, 0, 0, N, N); p = g.getImageData(0, 0, N, N).data; } catch (e) { return { escura: false, pior: 1 }; }
    const br = [], es = [], [DX, DY, DR] = window.SELO_DISCO;
    for (let i = 0; i < N * N; i++) {
      const px = ((i % N) + 0.5) / N, py = (Math.floor(i / N) + 0.5) / N; if (Math.hypot(px - DX, py - DY) < DR || Math.hypot(px - 0.5, py - 0.5) > 0.5) continue;
      const l = luz(p[i * 4], p[i * 4 + 1], p[i * 4 + 2]); br.push(1.05 / (l + 0.05)); es.push((Math.max(l, TL) + 0.05) / (Math.min(l, TL) + 0.05));
    }
    const baixo = (v) => v.sort((a, b) => a - b)[Math.floor(v.length * 0.12)], a = baixo(br), b = baixo(es);
    return { escura: b > a, pior: Math.max(a, b) };
  }
  /* reduzir aos poucos mantém as letras pequenas do anel lisas */
  function reduzida(L, c, alvo, escura) {
    const chave = alvo + (escura ? 'e' : ''); L.mini = L.mini || {};
    if (L.mini[chave]) return L.mini[chave];
    let a = c;
    while (a.width / 2 >= alvo) { const b = Engine.mk(Math.round(a.width / 2), Math.round(a.height / 2)), g = b.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(a, 0, 0, b.width, b.height); a = b; }
    const f = Engine.mk(alvo, alvo), g = f.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(a, 0, 0, alvo, alvo);
    return (L.mini[chave] = f);
  }

  /* quanto falta descer para sair de baixo do selo; null: não falta nada */
  R.prototype.batidas = function () {
    if (!this.temSelo()) return null;
    const { x, y, d } = this.areaSelo(), cx = x + d / 2, cy = y + d / 2, raio = d / 2 + RESPIRO; let topo = 0, gente = null;
    const falta = (b) => { const px = Math.max(b.x0, Math.min(cx, b.x1)), dx = Math.abs(px - cx); if (dx >= raio || b.y1 <= y - RESPIRO) return 0; return cy + Math.sqrt(raio * raio - dx * dx) - b.y0; };
    const vaiGente = (b) => { const f = falta(b); if (f > 1 && (!gente || f > gente.f)) gente = { f, y: b.y0 }; };
    this.trects.forEach((b) => { if (b.y0 > this.H * 0.5) return; if (b.z === 'gente') vaiGente(b); else if (b.f !== 'selo') topo = Math.max(topo, falta(b)); });
    this.faces.forEach((c) => vaiGente({ x0: c.x + c.w * 0.08, x1: c.x + c.w * 0.92, y0: c.y - c.h * 0.12, y1: c.y + c.h }));
    return topo > 1 || gente ? { topo: topo > 1 ? topo : 0, gente } : null;
  };

/* medidas prontas por modelo e formato: [quanto o bloco do alto desce, tamanho do grupo de pessoas]. Evitam desenhar duas vezes; sem elas, o motor calcula sozinho */
  Engine.FOLGAS = {"batismo-testemunho":{"story":[146,1],"feed":[0,1,[0.86,74,1006,232,126]],"square":[0,1,[0.74,74,1006,212,113]]},
    "batismo-novos":{"story":[13,1],"feed":[0,1,[0.86,74,1006,232,126]],"square":[0,1,[0.74,74,1006,212,113]]},
    "ebd-professora":{"story":[137,1],"feed":[169,1],"square":[162,1]},
    "ebd-leitor":{"story":[141,1],"feed":[0,1,[0.86,74,1006,232,126]],"square":[0,1,[0.74,74,1006,212,113]]},
    "aviso-horario":{"story":[145,1],"feed":[170,1],"square":[163,1]},
    "natal-familia":{"story":[140,1],"feed":[0,1,[0.86,167,913,232,126]]},
    "familia-pai":{"story":[123,1],"feed":[0,1,[0.86,74,1006,232,126]],"square":[0,1,[0.74,74,1006,212,113]]},
    "familia-geracoes":{"square":[0,0.897]},
    "ceia-comunhao":{"story":[127,1],"feed":[0,1,[0.86,74,1006,232,126]],"square":[0,1,[0.74,74,1006,212,113]]},
    "bussola":{"feed":[0,1,[0.86,94,986,232,126]]},
    "milagre":{"square":[0,0.961]},
    "clamor":{"square":[0,0.91]},
    "natalino":{"story":[0,0.761]},
    "jovens-cursivo":{"feed":[0,1,[0.78,96,964,232,126]]},
    "start":{"story":[60,1]},
    "transborde":{"feed":[150,1]},
    "familia-azul":{"square":[0,0.847]},
    "adoracao":{"story":[54,1],"feed":[0,1,[0.86,144,946,232,126]]},
    "ceia-roxa":{"story":[0,0.906],"square":[0,0.84]},
    "familia-laranja":{"feed":[0,0.89],"square":[0,0.844]},
    "serie":{"story":[0,1,[1,167,933,262,146]],"feed":[0,1,[0.86,167,933,232,126]]},
    "catedral":{"story":[0,0.91],"feed":[0,0.803],"square":[0,0.609]},
    "batismo-corrente":{"story":[94,1],"feed":[139,1],"square":[72,1]},
    "natal-noite":{"story":[3,1],"feed":[36,1]},
    "familia-mesa":{"feed":[74,1],"square":[14,1]},
    "virada-amanhecer":{"story":[23,1]},
    "aviso-igreja":{"story":[66,1],"feed":[126,1],"square":[138,1]},
    "globo":{"story":[7,1],"feed":[78,1],"square":[74,1]},
    "porta":{"story":[106,1],"feed":[8,1]},
    "aguas":{"story":[56,1],"feed":[106,1]},
    "pulpito":{"story":[121,1],"square":[159,1]},
    "mosaico":{"story":[94,1],"feed":[86,1]},
    "montes":{"story":[85,1]},
    "papel":{"story":[57,1]},
    "casa":{"story":[133,1],"feed":[160,1],"square":[159,1]},
    "escola":{"story":[114,1],"feed":[151,1]},
    "candeia":{"story":[85,1],"feed":[133,1],"square":[138,1]},
    "fita":{"story":[62,1]}};
  Engine.folgaSelo = function (tpl, st, fmt) {
    if (!st.logo || (st.oculto || []).includes('logo')) return null;
    const a = (Engine.FOLGAS[tpl.id] || {})[fmt || 'story'];
    return a ? { topo: a[0], gente: a[1], lado: a[2] ? { k: a[2][0], x0: a[2][1], x1: a[2][2], ini: a[2][3], meio: a[2][4] } : null, pronto: !!a[2] } : { topo: 0, gente: 1, lado: null };
  };
  function cabeAoLado(r) {
    const z = r.tpl.z, f = formato(r); if (!z || !z.topo || z.selo === 'desce' || Array.isArray((z[f] || {}).topo)) return null;
    if (f === 'story' && z.topo[1] - z.topo[0] > 90) return null; // no status há altura de sobra: o título desce e continua grande
    const t = r.trects.filter((b) => b.z === 'topo'), q = r.plano && r.plano.topo; if (!t.length) return null;
    const kk = q ? q.k : 1, ox = q ? 540 * (1 - q.k) + q.dx : 0, x0 = (Math.min(...t.map((b) => b.x0)) - ox) / kk - 6, x1 = (Math.max(...t.map((b) => b.x1)) - ox) / kk + 6, { x, d } = r.areaSelo(), ini = x + d + 26;
    const k = Math.min(kk, (1080 - 40 - ini) / (x1 - x0)); if (k < kk * 0.8) return null;
    return { k, x0, x1, ini, meio: x + d / 2 };
  }
  Engine.abreEspaco = function (r, as) {
    let b = r.batidas();
    if (as && as.pronto && (b ? b.topo : r.trects.some((t) => t.z === 'topo' && t.x1 > 1054))) { const l = cabeAoLado(r); return l ? { topo: 0, gente: as.gente, lado: l } : { topo: 0, gente: as.gente, lado: null, semLado: true }; } // o texto mudou de tamanho: refaz a conta
    if (!b || !as) return null;
    /* primeira tentativa: passar o bloco do alto para o lado do selo, sem descer nada */
    if (b.topo && !as.lado && !as.semLado) { const l = cabeAoLado(r); if (l) return { topo: 0, gente: as.gente, lado: l }; as = Object.assign({ semLado: true }, as); }
    const n = { topo: Math.min(320, as.topo + Math.ceil(b.topo)), gente: as.gente, lado: as.lado, semLado: as.semLado };
    if (b.gente) { const c = Math.max(...r.faces.map((f) => f.y + f.h), b.gente.y + b.gente.f + 200); n.gente = Math.max(0.6, as.gente * (1 - b.gente.f / (c - b.gente.y)) - 0.004); }
    return n.topo - as.topo < 1 && as.gente - n.gente < 0.003 ? null : n;
  };

  /* logo enviada pela pessoa: também vira um círculo. Já redonda, fica como está; quadrada ou retangular, entra inteira num disco */
  Engine.fazSelo = function (im) {
    const L = 720, c = Engine.mk(L, L), g = c.getContext('2d'), base = Engine.trimCanvas ? Engine.trimCanvas(copia(im), 12) : copia(im), t = base.c || base, w = t.width, h = t.height;
    const p = t.getContext('2d').getImageData(0, 0, w, h).data, em = (x, y) => (Math.min(h - 1, Math.round(y)) * w + Math.min(w - 1, Math.round(x))) * 4;
    let fora = 0, n = 0, luz = 0, op = 0; const passo = Math.max(1, Math.floor(Math.max(w, h) / 160));
    for (let y = 0; y < h; y += passo) for (let x = 0; x < w; x += passo) { const i = em(x, y), a = p[i + 3]; if (a > 60) { op++; luz += (p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11); } if (Math.hypot((x + 0.5) / w - 0.5, (y + 0.5) / h - 0.5) > 0.515) { n++; if (a > 60) fora++; } }
    const quadrada = Math.max(w / h, h / w) < 1.06, redonda = quadrada && fora / Math.max(1, n) < 0.04, opaca = [em(0, 0), em(w - 1, 0), em(0, h - 1), em(w - 1, h - 1)].every((i) => p[i + 3] > 200);
    g.imageSmoothingQuality = 'high';
    g.beginPath(); g.arc(L / 2, L / 2, L / 2 - 1, 0, 6.3); g.clip();
    if (redonda) { g.drawImage(t, 0, 0, L, L); return c; }
    const i0 = em(2, 2); g.fillStyle = opaca ? `rgb(${p[i0]},${p[i0 + 1]},${p[i0 + 2]})` : luz / Math.max(1, op) > 150 ? '#121e3a' : '#ffffff'; g.fillRect(0, 0, L, L);
    const k = (L * 0.92) / Math.hypot(w, h); g.drawImage(t, (L - w * k) / 2, (L - h * k) / 2, w * k, h * k);
    return c;
  };
  function copia(im) { const c = Engine.mk(im.width, im.height); c.getContext('2d').drawImage(im, 0, 0); return c; }
})();
