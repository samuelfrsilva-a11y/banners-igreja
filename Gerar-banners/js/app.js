/* Interface: vitrine 3D -> modelos -> fotos -> textos -> letra, cor e formato -> baixar */
(function () {
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const reduz = matchMedia('(prefers-reduced-motion: reduce)');
  const pequeno = matchMedia('(max-width: 999px)');
  const ic = (n) => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const limita = (v, a, b) => Math.max(a, Math.min(b, v));
  const novo = (tag, classe, conteudo) => { const e = document.createElement(tag); if (classe) e.className = classe; if (conteudo != null) e.innerHTML = conteudo; return e; };
  if (!Engine.letraLisa()) document.documentElement.classList.add('sem-suave');
  const tem = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const guarda = {
    ler(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } },
  };
  const CORES = ['#d24646', '#f07a1c', '#fad21e', '#2fa35b', '#14a39a', '#0a86d2', '#6b3fd1', '#c43d8e', '#7a4a30', '#2b2f38'];
  const SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
  const SEMANA_CURTA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const SEMANA_NOME = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const dataDe = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };

  /* ---------------- o que fica lembrado neste aparelho ---------------- */
  let compart = guarda.ler('gb.shared', {});
  let horas = guarda.ler('gb.horas', {});
  let logoDados = guarda.ler('gb.selo', SELO_PADRAO), logoImg = null, logoPronta = null, comSimbolo = guarda.ler('gb.simbolo', true);
  let favoritos = guarda.ler('gb.fav', []), recentes = guarda.ler('gb.recent', []);
  let rascunhos = new Set();

  /* ---------------- avisos ---------------- */
  function aviso(txt, acao, ms) {
    const a = $('#aviso'), b = $('#avisoBt');
    $('#avisoTxt').textContent = txt;
    b.hidden = !acao; b.textContent = acao ? acao.rotulo : ''; b.onclick = () => { a.classList.remove('vem'); if (acao) acao.fn(); };
    a.classList.add('vem');
    clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('vem'), ms || (acao ? 7000 : 3800));
  }
  function esperar(txt) { $('#espera').hidden = !txt; if (txt) $('#esperaTxt').textContent = txt; }
  function abrirJanela(d) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
  function fecharJanela(d) { if (d.close) d.close(); else d.removeAttribute('open'); }

  /* ---------------- fila: um desenho por vez, sem travar a página ---------------- */
  const fila = [];
  let rodando = false, pronto = false; // só começa quando as fotos de exemplo e as letras chegam
  const respiro = () => new Promise((r) => ('requestIdleCallback' in window ? requestIdleCallback(r, { timeout: 40 }) : setTimeout(r, 12)));
  /* ordem menor passa na frente: banner do centro, vizinhos, miniaturas visíveis, resto da vitrine */
  function enfileirar(fn, ordem, tpl) {
    let i = fila.length;
    while (i && fila[i - 1].ordem > ordem) i--;
    fila.splice(i, 0, { fn, ordem, tpl });
    rodarFila();
  }
  async function rodarFila() {
    if (rodando || !pronto) return;
    rodando = true;
    while (fila.length) {
      fila.slice(0, 4).forEach((x) => x.tpl && Engine.fontesProntas(x.tpl)); // já vai buscando as letras dos próximos
      const { fn } = fila.shift();
      await respiro();
      try { await fn(); } catch (e) { console.error(e); }
    }
    rodando = false;
  }
  const amostra = Engine.mk(9, 16).getContext('2d', { willReadFrequently: true });
  function corMedia(c) {
    amostra.drawImage(c, 0, 0, 9, 16);
    const d = amostra.getImageData(0, 0, 9, 16).data, m = [0, 0, 0];
    for (let i = 0; i < d.length; i += 4) { m[0] += d[i]; m[1] += d[i + 1]; m[2] += d[i + 2]; }
    return m.map((v) => v / 144);
  }
  function corViva([r, g, b]) { const [h, s, l] = U.rgb2hsl(r, g, b); return U.hsl(h, Math.max(s, s < 6 ? s : 40), limita(l, 34, 58)); }

  /* ---------------- estado de um banner ---------------- */
  function diaCombina(iso, quando) {
    const d = dataDe(iso);
    if (!d || d < U.hoje()) return false;
    if (quando === 'natal') return d.getMonth() === 11 && d.getDate() >= 18 && d.getDate() <= 26;
    if (quando === 'virada') return d.getMonth() === 11 && d.getDate() === 31;
    return SEMANA[d.getDay()] === quando;
  }
  function novoEstado(tpl) {
    const st = porIgreja(makeState(tpl));
    if ('data' in st.vals && diaCombina(compart.data, tpl.quando)) st.vals.data = compart.data;
    if ('hora' in st.vals && horas[tpl.quando]) st.vals.hora = horas[tpl.quando];
    return st;
  }
  /* nome, endereço e logo valem para todos os modelos, inclusive para um rascunho antigo */
  function porIgreja(st) {
    ['igreja', 'endereco'].forEach((k) => { if (k in st.vals && tem(compart, k)) st.vals[k] = compart[k]; });
    st.logo = logoImg ? logoPronta : null; st.simbolo = comSimbolo;
    return st;
  }

  /* ====================================================================
     MODELOS
     ==================================================================== */
  const TERMOS = {
    Cultos: 'domingo quarta quinta celebracao noite ensino doutrina adoracao libertacao', 'Santa Ceia': 'ceia do senhor pao vinho suco comunhao', Mocidade: 'jovens juventude adolescentes', Natal: 'natalino nascimento de jesus cantata',
    'Virada do ano': 'virada ano novo reveillon vigilia passagem de ano', 'Missões': 'missionario missionaria evangelismo nacoes', 'Família': 'casais casal pais maes lar',
    'Círculo de Oração': 'oracao vigilia campanha profetico profecia milagre cura clamor vitoria madrugada irmas mulheres senhoras', Congressos: 'conferencia serie seminario simposio festividade aniversario estudo tema mensagem palavra pregacao varoes homens',
    EBD: 'escola biblica dominical estudo biblia manha licao', Batismo: 'batismo nas aguas', Avisos: 'agenda programacao semana versiculo do dia palavra do dia',
  };
  const EXTRA = { oficina: 'homens varoes masculino', clamor: 'vigilia', bussola: 'testemunho', serie: 'pastores', aviva: 'avivamento', eco: 'avivamento show luzes', flores: 'rosa', fita: 'louvor adoracao musica', candeia: 'vigilia vela lamparina', contador: 'reveillon', agenda: 'horarios', 'virada-degrade': 'coral orquestra louvor' };
  const vista = { modo: 'inicio', cat: 'Todos', fotos: -1, tudo: false }; // fotos: -1 todos, 0 sem pessoas, 1, 2, 3 ou mais
  const cartoes = [], pares = [];
  let epocaAtual = null, versao = 0;

  /* sugere o que combina com a data de hoje */
  function epoca() {
    const h = U.hoje(), m = h.getMonth() + 1, d = h.getDate(), s = h.getDay();
    const por = (...c) => { // de cada tipo, um com foto e um sem pessoas, alternando
      const filas = c.flatMap((x) => [1, 0].map((f) => TEMPLATES.filter((t) => t.cat.includes(x) && !!t.photos.length === !!f).sort((a, b) => (b.cat[0] === x) - (a.cat[0] === x)).map((t) => t.id))), l = [];
      if (c.length > 1) filas.splice(1, 2, filas[2], filas[1]);
      for (let i = 0; i < 4; i++) filas.forEach((q) => { if (q[i] && !l.includes(q[i])) l.push(q[i]); });
      return l.slice(0, 4);
    };
    if ((m === 11 && d >= 20) || (m === 12 && d <= 25)) return { titulo: 'Natal e virada', ocasiao: 'Tempo de Natal', cats: ['Natal', 'Virada do ano'], ids: por('Natal', 'Virada do ano') };
    if (m === 12) return { titulo: 'Culto da virada', ocasiao: 'Virada do ano', cats: ['Virada do ano'], ids: por('Virada do ano', 'Santa Ceia') };
    if (d >= 26 || d <= 6) return { titulo: 'Santa Ceia do mês', ocasiao: 'Semana de Santa Ceia', ids: por('Santa Ceia') };
    if (s >= 1 && s <= 3) return { titulo: 'Culto da semana', ocasiao: 'Culto no meio da semana', ids: por('Círculo de Oração') };
    return { titulo: 'Culto de domingo', ocasiao: 'Culto de domingo', ids: por('Cultos') };
  }

  const quantasFotos = (n) => (n ? `${n} ${n === 1 ? 'foto' : 'fotos'}` : 'sem pessoas');
  function criarCartao(tpl) {
    const n = tpl.photos.length;
    const el = novo('article', 'modelo', `
      <button type="button" class="abrir" aria-label="Usar o modelo ${esc(tpl.name)}: ${esc(tpl.cat[0])}, ${quantasFotos(n)}">
        <span class="arte"><img alt="" decoding="async"></span>
        <span class="nome-l"><span class="nome-m">${esc(tpl.name)}</span><span class="det-m">${esc(tpl.cat[0])}</span></span>
      </button>
      <button type="button" class="fav" aria-label="Favoritar ${esc(tpl.name)}" aria-pressed="${favoritos.includes(tpl.id)}">${ic('coracao')}</button>`);
    el.dataset.id = tpl.id;
    const c = { el, tpl, n, feita: -1, vendo: false, busca: norm([tpl.name, ...tpl.cat, ...tpl.cat.map((x) => TERMOS[x] || ''), EXTRA[tpl.id] || '', n ? '' : 'sem foto sem pessoas so arte cena realista', ...tpl.fields.filter((f) => !f.shared && !f.type).map((f) => f.def)].join(' ')) };
    $('.abrir', el).onclick = () => abrirModelo(tpl, $('.arte', el));
    $('.fav', el).onclick = (e) => {
      const b = e.currentTarget, liga = !favoritos.includes(tpl.id);
      favoritos = liga ? favoritos.concat(tpl.id) : favoritos.filter((x) => x !== tpl.id);
      guarda.gravar('gb.fav', favoritos);
      b.setAttribute('aria-pressed', liga);
      if (liga) { b.classList.remove('pulsa'); void b.offsetWidth; b.classList.add('pulsa'); }
      contarMenu();
      if (vista.modo === 'favoritos') filtrar();
    };
    return c;
  }
  /* cartão largo: o mesmo banner no status, no feed e no quadrado */
  function criarPar(tpl) {
    const el = novo('button', 'par', `<span class="par-arte"><img alt="" decoding="async"><img alt="" decoding="async"><img alt="" decoding="async"></span><span class="par-pe"><b>${esc(tpl.name)}</b><span>${esc(tpl.cat[0])}, ${quantasFotos(tpl.photos.length)}</span></span>`);
    el.type = 'button'; el.setAttribute('aria-label', `Usar o modelo ${tpl.name}`); el.onclick = () => abrirModelo(tpl, null);
    return { el, tpl, par: true, feita: -1, vendo: false };
  }

  async function miniatura(c) {
    const v = versao;
    if (c.feita === v) return;
    await Engine.fontesProntas(c.tpl);
    const st = novoEstado(c.tpl), dpr = Math.min(2.5, window.devicePixelRatio || 1), poe = (img, tela) => { img.onload = () => img.classList.add('pronta'); img.src = tela.toDataURL('image/jpeg', 0.88); };
    // toDataURL em vez de toBlob: o navegador adia o toBlob enquanto a vitrine está se mexendo
    if (c.par) {
      const imgs = $$('img', c.el), L = $('.par-arte', c.el).clientWidth || 600;
      for (const [i, f] of ['story', 'feed', 'square'].entries()) {
        const o = Engine.arte(c.tpl, st, limita(((i ? L * 0.33 : L * 0.38) * dpr) / 1080, 0.2, 0.6), f);
        if (!i) c.el.style.setProperty('--cor', corViva(corMedia(o)));
        poe(imgs[i], o); await respiro();
      }
    } else {
      const tela = Engine.mk(1, 1);
      Engine.renderTemplate(tela, c.tpl, st, limita((($('.arte', c.el).clientWidth || 200) * dpr) / 1080, 0.24, 0.55));
      c.el.style.setProperty('--cor', corViva(corMedia(tela)));
      poe($('img', c.el), tela);
    }
    c.feita = v;
  }
  function pedirMiniatura(c) {
    if (c.pedida === versao) return;
    c.pedida = versao;
    enfileirar(() => { if (c.vendo || c.feita < 0) return miniatura(c); c.pedida = -1; return null; }, 2, c.tpl);
  }
  /* mudou o nome ou a logo da igreja: refaz primeiro o que está na tela */
  function refazerMiniaturas() { versao++; cartoes.concat(pares).filter((c) => c.vendo).forEach(pedirMiniatura); if (palco) vestirPalco(); }

  function contarMenu() {
    [['favoritos', favoritos.length], ['recentes', recentes.length]].forEach(([k, n]) => $$(`[data-ir=${k}] .qtd`).forEach((e) => { e.hidden = !n; e.textContent = n; }));
  }

  /* a página começa com algumas linhas de modelos e um botão que abre o resto */
  const colunasGrade = () => Math.max(2, getComputedStyle($('#grade')).gridTemplateColumns.split(' ').length);
  const NOME_FOTOS = { 0: 'sem pessoas', 1: 'com 1 foto', 2: 'com 2 fotos', 3: 'com 3 fotos ou mais' };

  function filtrar(animar) {
    const texto = $('#q').value.trim(), q = norm(texto), palavras = q.split(/\s+/).filter(Boolean);
    const inteiro = vista.modo === 'inicio' && vista.cat === 'Todos' && vista.fotos < 0 && !q;
    const antes = new Map();
    if (animar !== false && !reduz.matches) cartoes.forEach((c) => { if (!c.el.classList.contains('saiu')) antes.set(c, c.el.getBoundingClientRect()); });
    const passa = (c) => {
      const id = c.tpl.id;
      if (vista.modo === 'favoritos' && !favoritos.includes(id)) return false;
      if (vista.modo === 'recentes' && !recentes.includes(id)) return false;
      if (vista.cat !== 'Todos' && !c.tpl.cat.includes(vista.cat)) return false;
      if (vista.fotos >= 0 && (vista.fotos === 3 ? c.n < 3 : c.n !== vista.fotos)) return false;
      return palavras.every((p) => c.busca.includes(p));
    };
    let visiveis = cartoes.filter(passa);
    if (vista.modo === 'recentes') visiveis.sort((a, b) => recentes.indexOf(a.tpl.id) - recentes.indexOf(b.tpl.id));
    const n = visiveis.length, cabe = colunasGrade() * (pequeno.matches ? 5 : 3), dobra = inteiro && !vista.tudo && n > cabe + 2;
    if (dobra) visiveis = visiveis.slice(0, cabe);
    cartoes.forEach((c) => c.el.classList.toggle('saiu', !visiveis.includes(c)));
    $('#grade').append(...visiveis.map((c) => c.el));
    $('#mais').hidden = !dobra; $('#verMais').textContent = `Ver os ${n} modelos`;

    const nome = vista.modo === 'favoritos' ? 'Favoritos' : vista.modo === 'recentes' ? 'Recentes' : q ? texto : vista.cat !== 'Todos' ? vista.cat : 'Modelos';
    $('#modelos').textContent = nome;
    const f = vista.fotos >= 0 ? ' ' + NOME_FOTOS[vista.fotos] : '';
    $('#contagem').textContent = !n ? '' : `${n} ${n === 1 ? 'modelo' : 'modelos'}${f}`;
    $('#limpaBusca').hidden = !q;
    $$('#chips button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === vista.cat));
    $$('#porFotos button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.f === vista.fotos));
    $$('#menu button, #flutua button').forEach((b) => { if (b.dataset.ir === vista.modo) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    /* favoritos e recentes são uma tela só com os cartões */
    ['#palco', '#blocoEpoca', '#blocoTipos', '#blocoIgreja'].forEach((s) => { $(s).hidden = vista.modo !== 'inicio'; });
    if (!$('#palco').hidden && palco) palco.redimensionar();
    mostrarVazio(n, q);
    if (antes.size) mover(antes, visiveis);
  }

  function mostrarVazio(n, q) {
    const v = $('#vazio');
    v.hidden = n > 0;
    if (n) return;
    const outros = vista.cat !== 'Todos' || vista.fotos >= 0;
    let t = 'Nenhum modelo assim por aqui', p = 'Tente outra palavra, como ceia, mocidade ou missões.', b = 'Ver todos os modelos';
    if (vista.modo === 'favoritos' && !q && !outros) { t = 'Guarde aqui os modelos que você mais usa'; p = 'Toque no coração de um modelo e ele aparece nesta tela.'; b = 'Escolher modelos'; }
    else if (vista.modo === 'recentes' && !q && !outros) { t = 'Você ainda não abriu nenhum modelo'; p = 'Os que você abrir ficam aqui, com o que já foi preenchido.'; b = 'Escolher modelos'; }
    else if (!q) p = 'Nenhum modelo junta esses filtros. Tire um deles e tente de novo.';
    v.innerHTML = `<b>${t}</b><p>${p}</p><button type="button" class="bt verde">${b}</button>`;
    $('button', v).onclick = () => { limparFiltros(); vista.modo = 'inicio'; filtrar(); irParaModelos(true); };
  }
  function limparFiltros() { $('#q').value = ''; vista.cat = 'Todos'; vista.fotos = -1; }

  /* os cartões que ficam deslizam para o lugar novo; os que entram aparecem */
  function mover(antes, visiveis) {
    const alt = innerHeight;
    visiveis.forEach((c) => {
      const b = c.el.getBoundingClientRect(), a = antes.get(c);
      if (b.top > alt + 150 || b.bottom < -150) return;
      const passos = a ? [{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }] : [{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }];
      if (a && Math.abs(a.left - b.left) + Math.abs(a.top - b.top) < 2) return;
      c.el.animate(passos, { duration: a ? 420 : 280, easing: 'cubic-bezier(.2,.85,.25,1)' });
    });
  }
  /* filtrou com a página rolada: volta para o começo dos cartões, com os filtros à vista */
  function subirParaGrade() {
    const y = $('#modelos').getBoundingClientRect().bottom + scrollY - 6;
    if (scrollY > y) scrollTo({ top: y, behavior: 'instant' });
  }
  function irParaModelos(ja) { const y = $('.escolha .abre').getBoundingClientRect().top + scrollY - 26; if (Math.abs(scrollY - y) > 40) scrollTo({ top: y, behavior: ja || reduz.matches ? 'auto' : 'smooth' }); }

  function irMenu(qual) {
    if (qual === 'igreja') { abrirIgreja(); return; }
    if (qual === 'topo') { qual = 'inicio'; }
    const mudou = qual !== vista.modo; if (mudou) limparFiltros();
    vista.modo = qual;
    filtrar();
    if (qual === 'inicio' && !mudou) return;
    scrollTo({ top: 0, behavior: 'auto' });
  }

  function montarGaleria() {
    epocaAtual = epoca();
    const h = U.hoje();
    $('#metaDia').textContent = U.cap(SEMANA_NOME[h.getDay()]); $('#metaData').textContent = `${h.getDate()} ${['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'][h.getMonth()]}`; $('#metaOcasiao').textContent = epocaAtual.ocasiao;
    const conta = {};
    TEMPLATES.forEach((t) => t.cat.forEach((c) => { conta[c] = (conta[c] || 0) + 1; }));
    const ordem = ['Cultos', 'Santa Ceia', 'Círculo de Oração', 'Mocidade', 'Família', 'Missões', 'EBD', 'Congressos', 'Batismo', 'Natal', 'Virada do ano', 'Avisos'];
    ordem.unshift(...(epocaAtual.cats || [])); // na época, o tipo sobe para o começo da lista
    const cats = Object.keys(conta).sort((a, b) => (ordem.indexOf(a) + 99) % 99 - (ordem.indexOf(b) + 99) % 99);
    $('#chips').innerHTML = [['Todos', TEMPLATES.length]].concat(cats.map((c) => [c, conta[c]])).map(([c, n]) => `<button type="button" data-cat="${esc(c)}" aria-pressed="false">${esc(c)}<i>${n}</i></button>`).join('');
    $('#chips').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; vista.cat = b.dataset.cat; filtrar(); subirParaGrade(); if (pequeno.matches) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); };
    $('#porFotos').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; vista.fotos = +b.dataset.f; filtrar(); subirParaGrade(); };
    let buscando = 0;
    $('#q').addEventListener('input', () => { if (vista.modo !== 'inicio') vista.modo = 'inicio'; filtrar(); clearTimeout(buscando); buscando = setTimeout(() => { if ($('#q').value.trim()) irParaModelos(true); }, 260); });
    $('#q').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); irParaModelos(true); } });
    $('#limpaBusca').onclick = () => { $('#q').value = ''; filtrar(); $('#q').focus({ preventScroll: true }); };
    $('#verMais').onclick = () => { const i = cartoes.findIndex((c) => c.el.classList.contains('saiu')); vista.tudo = true; filtrar(false); if (i >= 0) $('.abrir', cartoes[i].el).focus({ preventScroll: true }); };
    $$('[data-ir]').forEach((b) => { b.addEventListener('click', () => { const q = b.dataset.ir, ja = q === 'inicio' && vista.modo === 'inicio'; irMenu(q); if (q === 'topo') scrollTo({ top: 0, behavior: reduz.matches ? 'auto' : 'smooth' }); else if (ja) irParaModelos(); }); });
    $('#marca').onclick = (e) => { e.preventDefault(); irMenu('inicio'); scrollTo({ top: 0, behavior: reduz.matches ? 'auto' : 'smooth' }); };

    TEMPLATES.slice().sort((a, b) => !!b.photos.length - !!a.photos.length).forEach((t) => cartoes.push(criarCartao(t)));
    /* para agora */
    $('#tituloEpoca').textContent = epocaAtual.titulo;
    epocaAtual.ids.forEach((id) => { const p = criarPar(TEMPLATES.find((t) => t.id === id)); pares.push(p); $('#fileira').append(p.el); });
    /* cultos em lista, com uma espiada no banner */
    $('#listaTipos').innerHTML = cats.map((c) => `<button type="button" data-cat="${esc(c)}"><b>${esc(c)}</b><span>${conta[c]} ${conta[c] === 1 ? 'modelo' : 'modelos'}</span></button>`).join('');
    $('#listaTipos').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; limparFiltros(); vista.cat = b.dataset.cat; filtrar(false); irParaModelos(); };
    ligarEspia();
    filtrar(false);
    contarMenu();

    const io = new IntersectionObserver((l) => l.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left).forEach((x) => { const c = cartoes.concat(pares).find((k) => k.el === x.target); c.vendo = x.isIntersecting; if (c.vendo) pedirMiniatura(c); }), { rootMargin: '500px 200px' });
    cartoes.concat(pares).forEach((c) => io.observe(c.el));

    /* inclinação em 3D, seguindo o mouse */
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let dentro = null;
      const zera = () => { if (dentro) { dentro.style.setProperty('--gx', '0deg'); dentro.style.setProperty('--gy', '0deg'); dentro = null; } };
      $('.escolha').addEventListener('pointermove', (e) => {
        const a = !reduz.matches && e.target.closest('.abrir'), arte = a && $('.arte', a);
        if (dentro && dentro !== arte) zera();
        if (!arte) return;
        dentro = arte;
        const r = a.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = limita((e.clientY - r.top) / (r.width * 16 / 9), 0, 1) - 0.5;
        arte.style.setProperty('--gy', `${(x * 11).toFixed(1)}deg`); arte.style.setProperty('--gx', `${(-y * 8).toFixed(1)}deg`);
      });
      $('.escolha').addEventListener('pointerleave', zera);
    }
    const f = $('#filtros'), barra = $('.barra', f), fl = $('#flutua');
    const rola = () => { f.classList.toggle('colado', (f.getClientRects().length ? f : barra).getBoundingClientRect().top <= 0 && scrollY > 40); fl.classList.toggle('vem', scrollY > innerHeight * 0.7 || vista.modo !== 'inicio'); };
    addEventListener('scroll', rola, { passive: true });
  }
  /* o banner que acompanha o mouse na lista de cultos */
  function ligarEspia() {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const e = $('#espia'), img = $('img', e), prontas = new Map(); let quer = null;
    $('#listaTipos').addEventListener('pointermove', (ev) => {
      const b = ev.target.closest('button'); if (!b) { e.classList.remove('vem'); quer = null; return; }
      e.style.setProperty('--x', `${Math.min(innerWidth - 220, ev.clientX + 28)}px`); e.style.setProperty('--y', `${limita(ev.clientY - 170, 12, innerHeight - 350)}px`);
      const cat = b.dataset.cat; if (cat === quer) return; quer = cat;
      const poe = (u) => { if (quer === cat) { img.src = u; e.classList.add('vem'); } };
      if (prontas.has(cat)) { poe(prontas.get(cat)); return; }
      e.classList.remove('vem');
      const tpl = TEMPLATES.filter((t) => t.cat.includes(cat)).sort((x, y) => (y.cat[0] === cat) - (x.cat[0] === cat) || y.photos.length - x.photos.length)[0];
      enfileirar(async () => { await Engine.fontesProntas(tpl); const o = Engine.mk(1, 1); Engine.renderTemplate(o, tpl, novoEstado(tpl), 0.36); prontas.set(cat, o.toDataURL('image/jpeg', 0.86)); poe(prontas.get(cat)); }, 0, tpl);
    });
    $('#listaTipos').addEventListener('pointerleave', () => { e.classList.remove('vem'); quer = null; });
  }

  /* ====================================================================
     VITRINE 3D
     ==================================================================== */
  let palco = null, noPalco = [], pausado = false, relogio = 0;
  function escolhidos() {
    const variados = ['alianca', 'nacoes', 'adoracao', 'ceia-roxa', 'transborde', 'servir', 'virada-ouro', 'aviva'], mist = [epocaAtual.ids[0], 'alianca', epocaAtual.ids[1]].concat(variados);
    return Array.from(new Set(mist)).filter((id) => TEMPLATES.some((t) => t.id === id)).slice(0, pequeno.matches ? 5 : 7).map((id) => TEMPLATES.find((t) => t.id === id));
  }
  function quadroPalco() { return pequeno.matches ? { foco: 0, dist: 8.3, mira: -0.16, dprMax: 2 } : { foco: 0, dist: 7.7, mira: -0.17, dprMax: 2 }; }
  function vestirPalco() {
    const n = noPalco.length, centro = palco.atual();
    // só o tamanho que o banner ocupa na vitrine deste aparelho
    const escala = limita(($('#cena').clientHeight * 1.05 * Math.min(2, window.devicePixelRatio || 1)) / 1920, 0.36, 0.72);
    noPalco.forEach((tpl, i) => {
      const longe = Math.min((i - centro + n) % n, (centro - i + n) % n);
      enfileirar(async () => {
        await Engine.fontesProntas(tpl);
        const c = Engine.mk(1, 1);
        Engine.renderTemplate(c, tpl, novoEstado(tpl), escala);
        palco.textura(i, c, corMedia(c).map((v) => Math.pow(v / 255, 1.3)));
      }, longe > 1 ? 3 : longe, tpl);
    });
  }
  function nomeDoCentro(i) { $('#nomeCentro').textContent = noPalco[i].name; $('#usarCentro').setAttribute('aria-label', `Usar o modelo ${noPalco[i].name}`); }
  function pausar(p) {
    pausado = p;
    $('#cenaPausa').innerHTML = ic(p ? 'tocar' : 'pausa');
    $('#cenaPausa').setAttribute('aria-label', p ? 'Girar a vitrine sozinha' : 'Pausar a vitrine');
  }
  function montarPalco() {
    noPalco = escolhidos();
    nomeDoCentro(0);
    palco = Palco.criar($('#cena'), Object.assign({ n: noPalco.length, quieto: reduz.matches, aoMudar: nomeDoCentro, aoMexer: () => pausar(true), aoEscolher: usarDoCentro, aoPerder: semPalco }, quadroPalco()));
    if (!palco) { semPalco(); return; }
    vestirPalco();
    if (reduz.matches) pausar(true);
    $('#cenaAnt').onclick = () => { pausar(true); palco.passo(-1); };
    $('#cenaProx').onclick = () => { pausar(true); palco.passo(1); };
    $('#cenaPausa').onclick = () => { pausar(!pausado); if (!pausado) palco.passo(1); };
    $('#usarCentro').onclick = () => usarDoCentro(palco.atual());
    $('.vitrine-pe').addEventListener('focusin', () => pausar(true));
    relogio = setInterval(() => {
      if (pausado || document.hidden || ativo || $('#palco').hidden || scrollY > $('#palco').offsetHeight || $('dialog[open]')) return;
      palco.passo(1);
    }, 5200);
    addEventListener('resize', () => palco && palco.ajustar(quadroPalco()));
  }
  async function usarDoCentro(i) {
    if (palco && !reduz.matches) await palco.entrar();
    await abrirModelo(noPalco[i], null);
  }
  /* aparelho sem WebGL2: três banners em perspectiva, só com CSS */
  function semPalco() {
    palco = null; clearInterval(relogio);
    $('#cena').hidden = true; $('#simples').hidden = false; ['#cenaAnt', '#cenaProx', '#cenaPausa'].forEach((s) => { $(s).hidden = true; });
    $('#usarCentro').onclick = () => abrirModelo(noPalco[0], null);
    $('#simples').innerHTML = [1, 2, 0].map((i) => { const d = [0, 1, -1][i]; return `<img alt="" data-i="${i}" style="--d:${d};--a:${Math.abs(d)}">`; }).join('');
    [0, 1, 2].forEach((i) => enfileirar(async () => {
      const tpl = noPalco[i]; await Engine.fontesProntas(tpl);
      const c = Engine.mk(1, 1); Engine.renderTemplate(c, tpl, novoEstado(tpl), 0.4); $(`#simples [data-i="${i}"]`).src = c.toDataURL('image/jpeg', 0.86);
    }, 1, noPalco[i]));
  }

  /* ====================================================================
     MINHA IGREJA
     ==================================================================== */
  const temIgreja = () => !!(compart.igreja && compart.igreja !== F.igreja.def);
  function mostrarIgreja() {
    const nome = temIgreja() ? compart.igreja : '';
    $('#igrejaNome').textContent = nome || 'Minha igreja';
    $('#tituloIgreja').textContent = logoDados ? 'A logo da igreja em todos os banners' : 'O nome da igreja em todos os banners';
    $('#igrejaSelo').classList.toggle('redondo', !!logoDados); $('#igrejaSelo').innerHTML = logoDados ? `<img alt="" src="${logoDados}">` : ic('igreja');
  }
  function desenharLogo(tela, dados) {
    const g = tela.getContext('2d'), W = tela.width, H = tela.height;
    g.clearRect(0, 0, W, H); tela.classList.toggle('sem', !dados);
    if (!dados) return;
    const im = new Image();
    im.onload = () => { const k = Math.min(W / im.width, H / im.height); g.clearRect(0, 0, W, H); g.drawImage(Engine.logoNaCor({ img: im }, true), (W - im.width * k) / 2, (H - im.height * k) / 2, im.width * k, im.height * k); };
    im.src = dados;
  }
  function carregarLogo() {
    if (!logoDados) { logoImg = logoPronta = null; return Promise.resolve(); }
    return new Promise((res) => { const im = new Image(); im.onload = () => { logoImg = im; logoPronta = { img: im, cache: {} }; res(); }; im.onerror = () => { logoImg = logoPronta = null; res(); }; im.src = logoDados; });
  }
  let logoNova = null;
  const logoPadrao = () => logoNova === SELO_PADRAO;
  function pintarLogoJanela() {
    desenharLogo($('#igLogo'), logoNova);
    $('#igTira').hidden = !logoNova; $('#igVolta').hidden = logoPadrao(); $('#igSimboloL').hidden = !!logoNova;
    $('#igLogoEst').textContent = logoNova ? 'Aparece em círculo, no canto de cima de cada banner.' : 'Os banners saem sem logo.';
  }
  function abrirIgreja() {
    $('#igNome').value = compart.igreja || F.igreja.def;
    $('#igEnd').value = compart.endereco && compart.endereco !== F.endereco.def ? compart.endereco : '';
    $('#igSimbolo').checked = comSimbolo;
    logoNova = logoDados; pintarLogoJanela();
    abrirJanela($('#dlgIgreja'));
    $('#igNome').focus();
  }
  async function salvarIgreja() {
    const nome = $('#igNome').value.trim(), end = $('#igEnd').value.trim();
    if (nome && nome !== F.igreja.def) compart.igreja = nome; else delete compart.igreja;
    if (end) compart.endereco = end; else if (nome) compart.endereco = ''; else delete compart.endereco;
    guarda.gravar('gb.shared', compart);
    logoDados = logoNova; guarda.gravar('gb.selo', logoPadrao() ? null : logoDados || '');
    comSimbolo = $('#igSimbolo').checked; guarda.gravar('gb.simbolo', comSimbolo);
    await carregarLogo();
    mostrarIgreja();
    if (ativo) aplicarIgrejaNoAtivo();
    refazerMiniaturas();
    if (nome) aviso(ativo ? 'Pronto, já está neste banner' : `Pronto! Os ${TEMPLATES.length} modelos já estão com os dados da igreja`);
  }
  function aplicarIgrejaNoAtivo() {
    porIgreja(ativo.st).cache.clear(); montarTextos(); mudou();
  }
  function ligarIgreja() {
    $('#formIgreja').addEventListener('submit', (e) => { e.preventDefault(); fecharJanela($('#dlgIgreja')); salvarIgreja(); });
    $('#igArquivo').onchange = async (e) => {
      const f = e.target.files[0]; e.target.value = '';
      if (!f) return;
      try { logoNova = Engine.fazSelo(await Cutout.loadPhoto(f, 1200)).toDataURL('image/png'); pintarLogoJanela(); } catch (err) { $('#igLogoEst').textContent = 'Não consegui abrir esse arquivo. Tente uma imagem PNG ou JPG.'; }
    };
    $('#igTira').onclick = () => { logoNova = null; pintarLogoJanela(); };
    $('#igVolta').onclick = () => { logoNova = SELO_PADRAO; pintarLogoJanela(); };
  }

  /* ====================================================================
     EDIÇÃO
     ==================================================================== */
  let ativo = null, ultimo = null, quadroPedido = 0, rolagem = 0, zoomTexto = 1;
  const campoDe = (id) => ativo && allFields(ativo.tpl).find((f) => f.id === id);

  async function abrirModelo(tpl, origem, op) {
    op = op || {};
    const st = novoEstado(tpl);
    const continua = await Rascunhos.aplicar(tpl.id, st);
    let dataNova = '';
    if (continua) {
      porIgreja(st);
      const d = dataDe(st.vals.data);
      if (d && d < U.hoje()) { // o banner da semana passada volta com a data da próxima
        st.vals.data = U.proxima(/natal|virada/.test(tpl.quando) ? tpl.quando : SEMANA[d.getDay()]);
        const n = dataDe(st.vals.data); dataNova = `. A data mudou para ${n.getDate()}/${n.getMonth() + 1}`;
      }
    }
    if (!continua && op.leva) Object.assign(st.vals, op.leva);
    const redesenha = () => { if (ativo && ativo.tpl === tpl) desenhar(); };
    Engine.fontesProntas(tpl).then(() => { redesenha(); if (ativo && ativo.tpl === tpl) tpl.photos.forEach((p) => pintarVaga(p.id)); }); Engine.letraPronta(st).then(redesenha);
    Engine.cenaGrande(tpl).then(redesenha); // a galeria usa a imagem pequena; aqui entra a grande
    recentes = [tpl.id].concat(recentes.filter((x) => x !== tpl.id)).slice(0, 10);
    guarda.gravar('gb.recent', recentes); contarMenu();

    const trocar = () => {
      rolagem = ativo ? rolagem : scrollY;
      saida.formato = 'story';
      ativo = { tpl, st, passo: 0, item: null, sel: tpl.photos[0] && tpl.photos[0].id, usados: Engine.sondar(tpl).usados, origem };
      $('#casca').hidden = true; $('#editor').hidden = false; document.body.classList.add('editando');
      $('#edNome').textContent = tpl.name; $('#edSalvo').textContent = continua ? 'Rascunho salvo neste aparelho' : '';
      document.title = `${tpl.name} | Painel de Banners`;
      verNoCelular(false);
      montarFotos(); montarTextos(); montarFinal();
      irPasso(passos()[0], true);
      desenharJa();
    };
    if (document.startViewTransition && !reduz.matches && !op.semPassagem) {
      const quadro = $('#quadro');
      if (origem) origem.style.viewTransitionName = 'banner';
      const t = document.startViewTransition(() => { if (origem) origem.style.viewTransitionName = ''; quadro.style.viewTransitionName = 'banner'; trocar(); });
      t.finished.catch(() => {}).then(() => { quadro.style.viewTransitionName = ''; });
      t.ready.catch(() => {}); await t.updateCallbackDone;
    } else trocar();
    if (palco) palco.voltar();
    $('#edNome').focus({ preventScroll: true });
    if (!op.semHistorico) empilhar(tpl.id);
    if (op.leva) { ativo.mexeu = true; salvarJa(); }
    if (continua) aviso('Continuando de onde você parou' + dataNova, { rotulo: 'Começar de novo', fn: recomecar }, dataNova ? 9000 : 0);
    else dicaInicial();
  }
  async function recomecar() {
    if (!ativo) return;
    const { tpl, st: velho } = ativo;
    clearTimeout(mudou.t);
    velho.descartado = true; // se uma foto antiga ainda estiver na fila, não traz o rascunho de volta
    usarEstado(novoEstado(tpl)); $('#edSalvo').textContent = '';
    rascunhos.delete(tpl.id); await Rascunhos.apagar(tpl.id); montarFotos();
    aviso('Banner zerado', { rotulo: 'Desfazer', fn: () => { if (!ativo || ativo.tpl !== tpl) return; velho.descartado = false; usarEstado(velho); mudou(); } });
  }
  function usarEstado(st) { ativo.st = st; ativo.mexeu = false; ativo.item = null; montarFotos(); montarTextos(); montarFinal(); irPasso(passos()[0]); desenhar(); }
  /* o mesmo tema em outra versão: com ou sem fotos de pessoas. Leva junto os textos que a pessoa já mudou */
  const versaoDe = (tpl) => TEMPLATES.find((x) => x.base === tpl.id) || (tpl.base && TEMPLATES.find((x) => x.id === tpl.base));
  function trocarVersao(para) {
    const { tpl, st } = ativo, leva = {};
    tpl.fields.forEach((f) => { if (st.vals[f.id] !== f.def && !f.shared && para.fields.some((x) => x.id === f.id)) leva[f.id] = st.vals[f.id]; });
    salvarJa();
    abrirModelo(para, null, { leva: Object.keys(leva).length ? leva : null });
  }
  function convite(para) {
    const semFoto = !para.photos.length, b = novo('button', 'convite', `<canvas aria-hidden="true"></canvas><span><b>${semFoto ? 'Sem foto por enquanto?' : 'Quer colocar fotos?'}</b><span>${semFoto ? 'Use a versão sem pessoas' : 'Abra o modelo com fotos'}: ${esc(para.name)}</span></span>${ic('dir')}`);
    b.type = 'button'; b.onclick = () => trocarVersao(para);
    Engine.fontesProntas(para).then(() => { if (b.isConnected) Engine.renderTemplate($('canvas', b), para, novoEstado(para), 0.13); });
    return b;
  }
  function dicaInicial() {
    if (guarda.ler('gb.dica', false) || !pequeno.matches) return;
    guarda.gravar('gb.dica', true);
    setTimeout(() => { if (ativo) aviso('Toque em qualquer parte do banner para editar'); }, 900);
  }

  function fecharEditor() {
    if (!ativo) return;
    salvarJa();
    const { tpl } = ativo, cartao = cartoes.find((c) => c.tpl === tpl);
    const trocar = () => {
      ativo = null; ultimo = null;
      $('#editor').hidden = true; $('#casca').hidden = false; document.body.classList.remove('editando');
      document.title = 'Painel de Banners para igrejas';
      marcarRascunhos(); filtrar(false);
      scrollTo({ top: rolagem, behavior: 'instant' });
      if (palco) palco.redimensionar();
    };
    const visivel = () => { const r = cartao.el.getBoundingClientRect(); return r.width && r.bottom > 60 && r.top < innerHeight - 60; };
    if (document.startViewTransition && !reduz.matches) {
      const arte = $('.arte', cartao.el);
      $('#quadro').style.viewTransitionName = 'banner';
      const t = document.startViewTransition(() => { $('#quadro').style.viewTransitionName = ''; trocar(); if (visivel()) arte.style.viewTransitionName = 'banner'; });
      t.finished.catch(() => {}).then(() => { arte.style.viewTransitionName = ''; });
      t.ready.catch(() => {});
    } else trocar();
    setTimeout(() => { if (!ativo && cartao.el.isConnected) $('.abrir', cartao.el).focus({ preventScroll: true }); }, 60);
  }

  /* botão voltar do celular volta para os modelos, em vez de sair do site */
  let empilhado = false;
  function empilhar(id) {
    const est = { m: id };
    try { history[empilhado ? 'replaceState' : 'pushState'](est, '', '?modelo=' + id); } catch (e) { try { history[empilhado ? 'replaceState' : 'pushState'](est, ''); } catch (e2) { return; } }
    empilhado = true;
  }
  function sair() { if (empilhado) history.back(); else fecharEditor(); }
  addEventListener('popstate', (e) => {
    $$('dialog[open]').forEach(fecharJanela);
    const id = e.state && e.state.m, tpl = id && TEMPLATES.find((t) => t.id === id);
    empilhado = !!tpl;
    if (tpl) { if (!ativo || ativo.tpl !== tpl) abrirModelo(tpl, null, { semHistorico: true }); } else fecharEditor();
  });

  /* ---------------- rascunho ---------------- */
  function mudou() { if (!ativo) return; ativo.mexeu = true; desenhar(); clearTimeout(mudou.t); mudou.t = setTimeout(salvarJa, 900); }
  async function salvarJa() {
    clearTimeout(mudou.t);
    if (!ativo || !ativo.mexeu) return;
    const { tpl, st } = ativo, a = ativo;
    a.mexeu = false; rascunhos.add(tpl.id); if ($('.zerar')) $('.zerar').hidden = false;
    const ok = await Rascunhos.salvar(tpl.id, st);
    if (ativo === a) $('#edSalvo').textContent = ok ? 'Rascunho salvo neste aparelho' : '';
  }
  addEventListener('pagehide', salvarJa);
  document.addEventListener('visibilitychange', () => { if (document.hidden) salvarJa(); });
  function marcarRascunhos() {
    cartoes.forEach((c) => {
      const e = $('.etq', c.el), t = rascunhos.has(c.tpl.id);
      if (t && !e) c.el.append(novo('span', 'etq', 'Rascunho')); else if (!t && e) e.remove();
    });
    const ult = recentes.find((id) => rascunhos.has(id)), b = $('#continuar'), tpl = ult && TEMPLATES.find((x) => x.id === ult);
    b.hidden = !tpl;
    if (tpl) { b.innerHTML = `<span>Você parou em <b>${esc(tpl.name)}</b></span>${ic('dir')}`; b.onclick = () => abrirModelo(tpl, null); }
  }

  /* ---------------- desenho da prévia ---------------- */
  function desenhar() { cancelAnimationFrame(quadroPedido); quadroPedido = requestAnimationFrame(desenharJa); }
  /* os modelos sem pessoas aparecem já no formato escolhido; os com foto, sempre em 9:16 */
  const formatoPrevia = () => (ativo.tpl.livre && $('#celular').hidden ? saida.formato : 'story');
  function desenharJa() {
    if (!ativo) return;
    const tela = $('#previa'), fmt = formatoPrevia(), H = Engine.alturaDe(ativo.tpl, fmt);
    $('#quadro').style.setProperty('--p', (1080 / H).toFixed(5));
    const alt = $('#quadro').clientHeight || 560;
    const s = limita((alt * zoomTexto * Math.min(2, window.devicePixelRatio || 1)) / H, 0.3, 0.85);
    try { ultimo = Engine.renderTemplate(tela, ativo.tpl, ativo.st, s, fmt); } catch (e) { console.error(e); return; }
    $('#estudio').style.setProperty('--luz', corViva(corMedia(tela)));
    tela.setAttribute('aria-label', `Prévia do banner ${ativo.tpl.name}. Use as setas para mover a foto ou o item escolhido e as teclas mais e menos para o tamanho.`);
    if (!$('#celular').hidden) copiarCelular();
    remarcar(); conferirCampos(); atualizarFinal(); posicionarVarredura();
  }

  /* ---------------- etapas ---------------- */
  const passos = () => (ativo.tpl.photos.length ? [1, 2, 3] : [2, 3]);
  function irPasso(n, primeira) {
    const lista = passos(), de = ativo.passo;
    if (!lista.includes(n)) n = lista[0];
    ativo.passo = n;
    [1, 2, 3].forEach((k) => {
      const aba = $('#aba' + k), f = $('#folha' + k);
      aba.hidden = !lista.includes(k); aba.setAttribute('aria-selected', k === n); aba.tabIndex = k === n ? 0 : -1;
      f.hidden = k !== n; f.classList.toggle('tras', n < de);
    });
    if (primeira || de !== n) $('#folhas').scrollTop = 0;
    $('#passos').classList.toggle('dois', lista.length === 2);
    $('#anterior').hidden = n === lista[0];
    $('#seguinte').innerHTML = n === 3 ? `${ic('baixar')}Baixar banner` : n === 1 ? 'Continuar para os textos' : 'Continuar para o estilo';
    $('#compartilhar').hidden = n !== 3 || !podeCompartilhar();
    pintarAbas();
    if (n === 3) atualizarFinal(true);
    desmarcar();
  }
  function pintarAbas() {
    if (!ativo) return;
    const falta = ativo.tpl.photos.some((p) => !ativo.st.photos[p.id].hasPhoto);
    [1, 2, 3].forEach((k) => {
      const b = $('#aba' + k), feito = k < ativo.passo, pende = k === 1 && ativo.passo > 1 && falta;
      b.classList.toggle('feito', feito && !pende); b.classList.toggle('pende', pende);
      $('i', b).innerHTML = pende ? '!' : feito ? ic('certo') : passos().indexOf(k) + 1;
    });
  }

  /* ---------------- etapa 1: fotos ---------------- */
  function montarFotos() {
    const { tpl } = ativo, f = $('#folha1');
    f.innerHTML = '';
    if (tpl.photos.length > 1) {
      const b = novo('label', 'bt claro todas', `${ic('fotos')}<span>Escolher as ${tpl.photos.length} fotos de uma vez</span><input type="file" accept="image/*" multiple class="oculto">`);
      $('input', b).onchange = (e) => { const l = Array.from(e.target.files); e.target.value = ''; receberVarias(l); };
      f.append(b);
    }
    const irmao = tpl.photos.length && versaoDe(tpl);
    if (irmao) f.append(convite(irmao));
    tpl.photos.forEach((p) => f.append(vaga(p)));
    if (tpl.photos.length) f.append(botaoZerar());
  }
  function botaoZerar() {
    const z = novo('button', 'bt fio curto zerar', `${ic('lixo')}Apagar tudo e começar de novo`);
    z.type = 'button'; z.hidden = !rascunhos.has(ativo.tpl.id); z.onclick = recomecar;
    return z;
  }
  function vaga(slot) {
    const [, quem, lugar] = slot.label.match(/^(.*?)\s*\((.+)\)$/) || [0, slot.label, ''];
    const el = novo('section', ativo.tpl.photos.length > 1 ? 'vaga junto' : 'vaga', `
      <div class="vaga-topo"><canvas width="144" height="144" aria-hidden="true"></canvas><div><h2>${esc(quem)}${lugar ? `<small>${esc(lugar[0].toUpperCase() + lugar.slice(1))}</small>` : ''}</h2><p class="est" role="status"></p></div></div>
      <label class="soltar">${ic('foto')}<span><b>Escolher<i> foto</i></b><span>ou arraste para cá</span></span><input type="file" accept="image/*" class="oculto" aria-label="Escolher a foto de ${esc(slot.label)}"></label>
      <div class="barra-p" hidden><u></u></div>
      <div class="ajustes" hidden>
        <div class="linha"><label class="bt claro curto">Trocar foto<input type="file" accept="image/*" class="oculto" aria-label="Trocar a foto de ${esc(slot.label)}"></label><button type="button" class="bt fio curto" data-a="tirar">Remover</button></div>
        <label class="chave"><input type="checkbox" data-a="fundo"><span>Tirar o fundo da foto</span></label>
        <details><summary>Ajustar tamanho e posição</summary>
          <label class="regua"><span>Tamanho</span><input type="range" data-k="zoom" min="0.5" max="2.5" step="0.01"></label>
          <label class="regua"><span>Para os lados</span><input type="range" data-k="dx" min="-0.6" max="0.6" step="0.005"></label>
          <label class="regua"><span>Altura</span><input type="range" data-k="dy" min="-0.6" max="0.6" step="0.005"></label>
          <label class="chave"><input type="checkbox" data-a="espelho"><span>Espelhar a foto</span></label>
          <button type="button" class="bt fio curto" data-a="centro">Voltar ao enquadramento inicial</button>
        </details>
      </div>
      <div class="dupla"></div>`);
    el.dataset.vaga = slot.id;
    const ph = () => ativo.st.photos[slot.id];
    allFields(ativo.tpl).filter((f) => f.slot === slot.id && ativo.usados.has(f.id)).forEach((f) => $('.dupla', el).append(campo(f)));
    if ($('.dupla', el).children.length === 1) $('.dupla', el).style.gridTemplateColumns = '1fr';
    $$('input[type=file]', el).forEach((i) => { i.onchange = (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) receberFoto(slot.id, f); }; });
    $('[data-a=tirar]', el).onclick = () => tirarFoto(slot.id);
    $('[data-a=fundo]', el).onchange = (e) => ligarFundo(slot.id, e.target.checked);
    $('[data-a=espelho]', el).onchange = (e) => { ph().flip = e.target.checked; ph().ver++; mudou(); };
    $('[data-a=centro]', el).onclick = () => { Object.assign(ph(), { zoom: 1, dx: 0, dy: 0 }); pintarVaga(slot.id); mudou(); };
    $$('input[type=range]', el).forEach((r) => { r.oninput = () => { ph()[r.dataset.k] = +r.value; ativo.sel = slot.id; mudou(); }; });
    ['dragover', 'dragleave', 'drop'].forEach((t) => el.addEventListener(t, (e) => { e.preventDefault(); el.classList.toggle('sobre', t === 'dragover'); if (t === 'drop' && e.dataTransfer.files[0]) receberFoto(slot.id, e.dataTransfer.files[0]); }));
    pintarVaga(slot.id, el);
    return el;
  }
  function pintarVaga(id, el) {
    el = el || $(`.vaga[data-vaga="${id}"]`);
    if (!el || !ativo) return;
    const p = ativo.st.photos[id], est = p.busy ? 'ocupada' : p.hasPhoto ? 'pronta' : 'vazia';
    el.dataset.estado = est;
    $('.est', el).textContent = p.busy ? p.msg || 'Preparando a foto' : !p.hasPhoto ? 'Foto de exemplo' : p.cutFail ? 'Não deu para tirar o fundo. Usei a foto inteira.' : p.mode === 'cut' ? 'Foto pronta, sem o fundo' : 'Foto pronta, com o fundo';
    $('.soltar', el).hidden = est !== 'vazia'; $('.ajustes', el).hidden = est !== 'pronta'; $('.barra-p', el).hidden = est !== 'ocupada';
    const barra = $('.barra-p u', el);
    barra.style.setProperty('--p', p.prog || 0.02); barra.style.transitionDuration = `${p.dur == null ? 300 : p.dur}ms`;
    $('[data-a=fundo]', el).checked = p.mode === 'cut'; $('[data-a=espelho]', el).checked = p.flip;
    $$('input[type=range]', el).forEach((r) => { r.value = p[r.dataset.k]; });
    const t = $('canvas', el), g = t.getContext('2d'), tpl = ativo.tpl, src = !p.hasPhoto ? Engine.exemplo(tpl, id) : p.mode === 'cut' && p.cut ? p.cut : p.full || p.cut;
    g.clearRect(0, 0, 144, 144);
    if (src) { // a miniatura enquadra o rosto
      const M = !p.hasPhoto && MOLDES[tpl.id].p[id], ro = M ? { x: (M.f[0] - M.b[0]) / M.b[2], y: (M.f[1] - M.b[1]) / M.b[3], s: M.f[2] / M.b[2] } : p.mode === 'cut' ? Rosto.acha(src) : null;
      const k = ro ? limita(66 / (ro.s * src.width), 144 / Math.max(src.width, src.height), 6) : Math.max(144 / src.width, 144 / src.height);
      g.imageSmoothingQuality = 'high'; g.drawImage(src, ro ? 72 - ro.x * src.width * k : (144 - src.width * k) / 2, ro ? 70 - ro.y * src.height * k : 0, src.width * k, src.height * k);
    }
    pintarAbas();
  }

  let filaRecorte = Promise.resolve(), baixado = false, tempoRecorte = guarda.ler('gb.tempo', 8000);
  /* lê o arquivo e já mostra a foto no banner; devolve false se não der para abrir */
  async function abrirFoto(id, file, st) {
    const p = st.photos[id], aqui = () => ativo && ativo.st === st;
    p.busy = true; p.msg = 'Abrindo a foto'; p.prog = 0.04; if (aqui()) pintarVaga(id);
    try {
      const o = await Cutout.loadPhoto(file);
      Object.assign(p, { orig: o, full: o, cut: null, hasPhoto: true, mode: 'full', cutFail: false, zoom: 1, dx: 0, dy: 0 }); p.ver++; st.cache.clear();
      if (aqui()) { ativo.sel = id; mudou(); }
      return true;
    } catch (e) {
      p.busy = false; if (aqui()) pintarVaga(id);
      aviso('Não consegui abrir essa foto. Tente outra, em JPG ou PNG.');
      return false;
    }
  }
  async function receberFoto(id, file) {
    const { st, tpl } = ativo;
    if (!st.photos[id].busy && await abrirFoto(id, file, st)) await recortar(id, st, tpl);
  }
  /* várias fotos: todas aparecem no banner primeiro; o fundo sai uma por uma, na ordem */
  async function receberVarias(lista) {
    if (!lista.length) return;
    const { st, tpl } = ativo, ids = tpl.photos.map((p) => p.id);
    const vagas = ids.filter((i) => !st.photos[i].hasPhoto && !st.photos[i].busy).concat(ids.filter((i) => st.photos[i].hasPhoto && !st.photos[i].busy));
    if (lista.length > vagas.length) aviso(`Este modelo usa ${ids.length} fotos. Peguei as ${vagas.length} primeiras.`);
    const abertas = [];
    for (const [i, f] of lista.slice(0, vagas.length).entries()) if (await abrirFoto(vagas[i], f, st)) abertas.push(vagas[i]);
    await Promise.all(abertas.map((id) => recortar(id, st, tpl)));
  }
  function recortar(id, st, tpl) {
    const p = st.photos[id];
    p.busy = true; p.prog = 0.02; p.dur = 0; p.msg = 'Na fila para tirar o fundo';
    const aqui = () => ativo && ativo.st === st;
    if (aqui()) { pintarVaga(id); posicionarVarredura(); }
    filaRecorte = filaRecorte.then(async () => {
      p.msg = 'Tirando o fundo'; p.agora = true;
      if (aqui()) { pintarVaga(id); posicionarVarredura(); }
      let inicio = 0;
      const mostra = (o) => { Object.assign(p, o); if (aqui()) pintarVaga(id); };
      try {
        p.cut = await Cutout.removeBg(p.orig, (fase, v) => {
          if (fase === 'baixa') { if (!baixado && !inicio) mostra({ msg: `Baixando o programa que tira o fundo, ${Math.floor(v * 20) * 5}%. É só na primeira vez.`, prog: 0.04 + v * 0.96, dur: 300 }); return; }
          if (inicio) return;
          // o recorte não informa o andamento: a barra avança no tempo que a foto anterior levou
          inicio = performance.now(); baixado = true;
          mostra({ msg: 'Tirando o fundo', prog: 0.02, dur: 0 });
          setTimeout(() => { if (p.busy) mostra({ prog: 0.95, dur: tempoRecorte }); }, 60);
        });
        p.mode = 'cut'; p.cutFail = false;
        if (inicio) { tempoRecorte = limita(performance.now() - inicio, 1200, 60000); guarda.gravar('gb.tempo', Math.round(tempoRecorte)); }
      } catch (e) {
        console.error(e); p.mode = 'full'; p.cutFail = true;
        if (aqui()) aviso('Não deu para tirar o fundo desta foto. Usei a foto inteira.', null, 5000);
      } finally {
        p.busy = false; p.agora = false; p.ver++; st.cache.clear();
        if (aqui()) { pintarVaga(id); mudou(); } else if (!st.descartado) { rascunhos.add(tpl.id); Rascunhos.salvar(tpl.id, st); }
      }
    });
    return filaRecorte;
  }
  function ligarFundo(id, liga) {
    const p = ativo.st.photos[id];
    if (!p.hasPhoto || p.busy) return;
    if (liga && !p.cut) { recortar(id, ativo.st, ativo.tpl); return; }
    p.mode = liga ? 'cut' : 'full'; p.ver++; ativo.st.cache.clear(); pintarVaga(id); mudou();
  }
  function tirarFoto(id) {
    const { st, tpl } = ativo, p = st.photos[id], antes = Object.assign({}, p);
    Object.assign(p, { orig: null, full: null, hasPhoto: false, cutFail: false, mode: 'cut', zoom: 1, dx: 0, dy: 0, flip: false, cut: null }); p.ver++;
    st.cache.clear(); pintarVaga(id); mudou();
    aviso('Foto removida', { rotulo: 'Desfazer', fn: () => { Object.assign(p, antes); p.ver = (p.ver || 0) + 1000; st.cache.clear(); if (ativo && ativo.st === st) { pintarVaga(id); mudou(); } } });
  }
  /* faixa de luz passando sobre a pessoa enquanto o fundo é retirado */
  function posicionarVarredura() {
    const v = $('#varredura'), id = ativo && ativo.tpl.photos.map((p) => p.id).find((i) => ativo.st.photos[i].agora), h = id && ultimo && ultimo.hits.find((x) => x.id === id);
    v.hidden = !h;
    if (h) { const b = caixaNaTela({ x0: h.box.x, y0: h.box.y, x1: h.box.x + h.box.w, y1: h.box.y + h.box.h }); Object.assign(v.style, b); }
  }

  /* ---------------- etapa 2: textos ---------------- */
  function campo(f) {
    const id = 'c-' + f.id, tipo = f.type || 'text';
    const el = novo('div', 'campo', `<div class="campo-topo"><label for="${id}">${esc(f.curto || f.label)}</label><button type="button" class="olho"></button></div>${tipo === 'area' ? `<textarea id="${id}" rows="3"></textarea>` : `<input id="${id}" type="${tipo}">`}<p class="ajuda" id="${id}-a" hidden></p>`);
    el.dataset.campo = f.id;
    const i = $('#' + id, el) || $('input,textarea', el);
    if (f.max && tipo !== 'date' && tipo !== 'time') i.maxLength = f.max;
    i.autocomplete = 'off'; i.setAttribute('aria-describedby', id + '-a');
    i.value = ativo.st.vals[f.id] == null ? '' : ativo.st.vals[f.id];
    i.addEventListener('input', () => gravarCampo(f, i.value));
    i.addEventListener('focus', () => { marcar(f.id); aproximar(f.id); if (i.value === f.def && !f.shared && tipo !== 'date' && tipo !== 'time') i.select(); });
    i.addEventListener('blur', () => { desmarcar(); afastar(); });
    if (tipo === 'date') el.append(atalhosData(f, i)); else if (tipo === 'time') el.append(atalhosHora(f, i));
    $('.olho', el).onclick = () => mostrarCampo(f.id, ativo.st.oculto.includes(f.id));
    pintarOlho(f, el);
    return el;
  }
  /* tira o texto do banner sem apagar o que foi escrito */
  function pintarOlho(f, el) {
    const fora = ativo.st.oculto.includes(f.id), b = $('.olho', el), nome = f.curto ? f.label : f.label.replace(/:.*$/, '');
    el.classList.toggle('fora', fora);
    b.innerHTML = fora ? `${ic('mais')}Colocar` : ic('olho-fora');
    b.setAttribute('aria-label', fora ? `Colocar no banner: ${nome}` : `Tirar do banner: ${nome}`); b.title = fora ? '' : 'Tirar do banner';
  }
  function mostrarCampo(id, liga, calado) {
    const { st } = ativo, f = campoDe(id);
    st.oculto = liga ? st.oculto.filter((x) => x !== id) : st.oculto.concat(id);
    const el = $(`.campo[data-campo="${id}"]`); if (el) pintarOlho(f, el);
    if (!liga) { if (marcado === id) desmarcar(); if (!calado) aviso(`Tirei do banner: ${f.label}`, { rotulo: 'Desfazer', fn: () => { if (ativo && ativo.st === st) mostrarCampo(id, true); } }); }
    mudou();
    if (liga) piscar(id);
  }
  function gravarCampo(f, v) {
    const { st } = ativo;
    st.vals[f.id] = v;
    if (f.id === 'igreja' || f.id === 'endereco') { compart[f.id] = v; guarda.gravar('gb.shared', compart); versao++; clearTimeout(gravarCampo.t); gravarCampo.t = setTimeout(() => { mostrarIgreja(); if (palco) vestirPalco(); }, 1200); }
    if (f.id === 'data' && v) { compart.data = v; guarda.gravar('gb.shared', compart); }
    if (f.id === 'hora' && v) { const d = dataDe(st.vals.data); horas[ativo.tpl.quando === 'natal' || ativo.tpl.quando === 'virada' || !d ? ativo.tpl.quando : SEMANA[d.getDay()]] = v; guarda.gravar('gb.horas', horas); }
    $$(`[data-atalho="${f.id}"] button`).forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v));
    mudou();
  }
  function atalhos(f, i, lista) {
    const d = novo('div', 'atalhos', lista.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${i.value === v}">${t}</button>`).join(''));
    d.dataset.atalho = f.id; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Escolha rápida');
    d.onclick = (e) => { const b = e.target.closest('button'); if (b) { i.value = b.dataset.v; gravarCampo(f, b.dataset.v); piscar(f.id); } };
    return d;
  }
  function atalhosData(f, i) {
    const q = ativo.tpl.quando, l = [], p = (d) => [U.iso(d), `${SEMANA_CURTA[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}`];
    const d0 = dataDe(U.proxima(q));
    if (q === 'virada') l.push(p(d0));
    else if (q === 'natal') [24, 25].forEach((n) => l.push(p(new Date(d0.getFullYear(), 11, n))));
    else for (let k = 0; k < 3; k++) l.push(p(new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + 7 * k)));
    return atalhos(f, i, l);
  }
  function atalhosHora(f, i) {
    const l = ativo.tpl.quando === 'virada' ? ['21:00', '22:00', '22:30'] : f.id === 'hora' ? ['18:00', '19:00', '19:30', '20:00'] : ['19:00', '20:00', '21:00'];
    const box = atalhos(f, i, l.map((v) => [v, U.timeFmt(v).toLowerCase()]));
    if (f.id !== 'hora') box.insertAdjacentHTML('beforeend', `<button type="button" data-v="" aria-pressed="${!i.value}">Não usar</button>`);
    return box;
  }
  function montarTextos() {
    const { tpl, usados } = ativo, f = $('#folha2');
    const lista = tpl.fields.filter((x) => usados.has(x.id)), ehTempo = (x) => /^(data|hora\d?)$/.test(x.id), ehIgreja = (x) => x.id === 'igreja' || x.id === 'endereco';
    f.innerHTML = '';
    const grupo = (t, sub) => { const g = novo('section', 'grupo', `<h2>${t}</h2>${sub ? `<p>${sub}</p>` : ''}`); f.append(g); return g; };
    const tit = lista.filter((x) => !ehTempo(x) && !ehIgreja(x));
    if (tit.length) { const g = grupo('Título e frases'); tit.forEach((x) => g.append(campo(x))); }
    const ga = grupo('Adicionar ao banner'); ga.id = 'adicionar'; montarItens(ga);
    const tempo = lista.filter(ehTempo);
    if (tempo.length) { const g = grupo('Dia e horário'); tempo.forEach((x) => g.append(campo(x))); }
    const g = grupo('Igreja', 'O que você colocar aqui vale para todos os modelos.');
    lista.filter(ehIgreja).forEach((x) => g.append(campo(x)));
    const l = novo('div', 'logo-linha', `<canvas width="144" height="144" aria-hidden="true"></canvas><div><b>Logo</b><small>${logoDados ? 'Em círculo, no canto de cima do banner.' : 'Os banners estão saindo sem logo.'}</small><button type="button" class="bt claro curto">${logoDados ? 'Trocar logo' : 'Colocar logo'}</button></div>`);
    $('button', l).onclick = abrirIgreja; desenharLogo($('canvas', l), logoDados); g.append(l);
    if (logoDados) { const c = novo('label', 'chave', `<input type="checkbox" id="logoAqui"${ativo.st.oculto.includes('logo') ? '' : ' checked'}><span>Mostrar a logo neste banner</span>`); $('input', c).onchange = (e) => { const { st } = ativo; st.oculto = st.oculto.filter((x) => x !== 'logo').concat(e.target.checked ? [] : ['logo']); mudou(); }; g.append(c); }
    if (!tpl.photos.length) { const irmao = versaoDe(tpl); if (irmao) f.append(convite(irmao)); f.append(botaoZerar()); }
  }

  /* ---------------- o que a pessoa acrescenta: frase, selo ou símbolo ---------------- */
  const itemDe = (id) => ativo && ativo.st.extras.find((e) => e.id === id);
  const CORES_ITEM = () => ['#ffffff', '#14201b', ativo.st.color, '#fad21e', '#d24646', '#0a86d2', '#2fa35b'].filter((c, i, a) => a.findIndex((x) => x.toLowerCase() === c.toLowerCase()) === i);
  /* faixa mais livre do banner, longe dos textos e dos rostos */
  function lugarLivre() {
    /* pouco desenho naquela faixa e nenhum texto, rosto ou item por perto */
    const w = 40, h = 80, a = Engine.mk(w, h), g = a.getContext('2d'), cinza = []; g.drawImage($('#previa'), 0, 0, w, h);
    const px = g.getImageData(0, 0, w, h).data; for (let i = 0; i < w * h; i++) cinza.push(px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11);
    const mexido = (y) => { let n = 0, s1 = 0, s2 = 0; for (let j = Math.max(0, Math.round(y * h) - 3); j <= Math.min(h - 1, Math.round(y * h) + 3); j++) for (let i = 9; i < 31; i++) { const v = cinza[j * w + i]; n++; s1 += v; s2 += v * v; } return Math.sqrt(Math.max(0, s2 / n - (s1 / n) ** 2)); };
    const ocupado = ultimo.trects.concat(ultimo.itens, ultimo.faces.map((c) => ({ y0: c.y, y1: c.y + c.h })), ultimo.temSelo() ? [{ y0: 0, y1: ultimo.areaSelo().y + ultimo.areaSelo().d }] : []);
    let melhor = { y: 0.5, d: -1e9 };
    for (let y = 0.1; y <= 0.92; y += 0.02) {
      const Y = y * ultimo.H, vao = Math.min(...ocupado.map((r) => Math.max(r.y0 - Y, Y - r.y1, 0)), Y, ultimo.H - Y), d = Math.min(vao, 110) - mexido(y) * 2.2;
      if (d > melhor.d) melhor = { y, d, vao };
    }
    return melhor;
  }
  function novoItem(tipo) {
    desenharJa(); // o lugar livre conta também o item que acabou de entrar
    const { y, vao } = lugarLivre(), c = $('#previa'), w = Math.round(c.width * 0.5), h = Math.round(c.height * 0.05) || 1;
    const a = Engine.mk(1, 1), g = a.getContext('2d'); g.drawImage(c, (c.width - w) / 2, limita(c.height * y - h / 2, 0, c.height - h), w, h, 0, 0, 1, 1);
    const claro = U.lum(U.rgb2hex(...g.getImageData(0, 0, 1, 1).data)) > 0.32;
    const e = { id: 'x' + Date.now().toString(36), tipo, x: 540, y, rot: 0, cor: claro ? '#14201b' : '#ffffff' };
    if (tipo === 'simbolo') Object.assign(e, { sim: 'cruz', tam: Math.round(limita(vao * 1.7, 70, 150)) }); else Object.assign(e, { txt: tipo === 'selo' ? 'Entrada livre' : 'Sua frase aqui', tam: tipo === 'selo' ? 40 : 56 });
    ativo.st.extras.push(e); ativo.item = e.id;
    montarItens(); mudou();
    const el = $(`.item[data-item="${e.id}"]`), i = $('input[type=text]', el);
    el.scrollIntoView({ block: 'nearest', behavior: reduz.matches ? 'auto' : 'smooth' });
    if (i && !pequeno.matches) { i.focus({ preventScroll: true }); i.select(); }
  }
  function montarItens(g) {
    g = g || $('#adicionar');
    if (!g) return;
    $$('.item, .juntar', g).forEach((x) => x.remove());
    ativo.st.extras.forEach((e) => g.append(cartaoItem(e)));
    const b = novo('div', 'juntar', [['texto', 'Frase'], ['selo', 'Selo'], ['simbolo', 'Símbolo']].map(([t, n]) => `<button type="button" data-tipo="${t}">${ic(t)}${n}</button>`).join(''));
    b.onclick = (ev) => { const x = ev.target.closest('button'); if (x) novoItem(x.dataset.tipo); };
    if (ativo.st.extras.length >= 8) b.hidden = true;
    g.append(b);
    if (ativo.st.extras.length) g.append(novo('p', 'nota juntar', 'Arraste no banner para mudar de lugar.'));
  }
  function cartaoItem(e) {
    const nome = { texto: 'Frase', selo: 'Selo', simbolo: 'Símbolo' }[e.tipo], max = e.tipo === 'simbolo' ? [50, 700] : e.tipo === 'selo' ? [24, 90] : [24, 200];
    const el = novo('section', 'item', `
      <div class="item-topo"><h3>${nome}</h3><button type="button" class="mini-bt" aria-label="Remover ${nome.toLowerCase()} do banner" title="Remover">${ic('lixo')}</button></div>
      ${e.tipo === 'simbolo' ? `<div class="simbolos" role="group" aria-label="Qual símbolo">${Object.entries(D.SIMB).map(([k, x]) => `<button type="button" data-s="${k}" aria-label="${x.nome}" title="${x.nome}"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${x.d}" fill="currentColor" fill-rule="evenodd"/></svg></button>`).join('')}</div>`
        : `<input type="text" maxlength="${e.tipo === 'selo' ? 32 : 70}" autocomplete="off" aria-label="O que vai escrito">`}
      <div class="cores" role="group" aria-label="Cor">${CORES_ITEM().map((c) => `<button type="button" data-c="${c}" style="--c:${c}" aria-label="Cor ${c}"></button>`).join('')}<label title="Outra cor">${ic('mais')}<input type="color" class="oculto" value="${e.cor}" aria-label="Escolher outra cor"></label></div>
      <label class="regua"><span>Tamanho</span><input type="range" data-k="tam" min="${max[0]}" max="${max[1]}" step="1"></label>
      <label class="regua"><span>Girar</span><input type="range" data-k="rot" min="-45" max="45" step="1"></label>`);
    el.dataset.item = e.id;
    const pinta = () => {
      $$('.cores button', el).forEach((b) => b.setAttribute('aria-pressed', b.dataset.c.toLowerCase() === e.cor.toLowerCase()));
      $$('.simbolos button', el).forEach((b) => b.setAttribute('aria-pressed', b.dataset.s === e.sim));
      $$('input[type=range]', el).forEach((r) => { r.value = e[r.dataset.k]; });
    };
    el.repinta = pinta;
    const muda = (o) => { Object.assign(e, o); escolherItem(e.id); pinta(); mudou(); };
    const i = $('input[type=text]', el);
    if (i) { i.value = e.txt; i.oninput = () => muda({ txt: i.value }); }
    $('.mini-bt', el).onclick = () => tirarItem(e.id);
    $('.cores', el).onclick = (ev) => { const b = ev.target.closest('button'); if (b) muda({ cor: b.dataset.c }); };
    $('input[type=color]', el).oninput = (ev) => muda({ cor: ev.target.value });
    if (e.tipo === 'simbolo') $('.simbolos', el).onclick = (ev) => { const b = ev.target.closest('button'); if (b) muda({ sim: b.dataset.s }); };
    $$('input[type=range]', el).forEach((r) => { r.oninput = () => muda({ [r.dataset.k]: +r.value }); });
    el.addEventListener('focusin', () => escolherItem(e.id));
    pinta();
    return el;
  }
  function escolherItem(id) { if (ativo.item !== id) { ativo.item = id; remarcar(); } }
  function tirarItem(id) {
    const { st } = ativo, n = st.extras.findIndex((e) => e.id === id), e = st.extras[n];
    if (!e) return;
    st.extras.splice(n, 1); ativo.item = null; montarItens(); mudou();
    aviso('Removido do banner', { rotulo: 'Desfazer', fn: () => { st.extras.splice(n, 0, e); if (ativo && ativo.st === st) { montarItens(); mudou(); } } });
  }
  function editarItem(id) {
    irPasso(2); ativo.item = id; remarcar();
    const el = $(`.item[data-item="${id}"]`);
    if (el) el.scrollIntoView({ block: 'center', behavior: reduz.matches ? 'auto' : 'smooth' });
  }
  function levarItem(e, dx, dy) { e.x = limita(e.x + dx, 0, 1080); e.y = limita(e.y + dy / ultimo.H, 0, 1); mudou(); }
  function crescerItem(e, k) { e.tam = limita(e.tam * k, 24, 700); const el = $(`.item[data-item="${e.id}"]`); if (el) el.repinta(); mudou(); }
  /* avisa embaixo do campo quando o texto ficou grande ou está no limite */
  function conferirCampos() {
    $$('.campo[data-campo]', $('#folhas')).forEach((el) => {
      const f = campoDe(el.dataset.campo), i = $('input,textarea', el), a = $('.ajuda', el);
      if (!f) return;
      const aperta = ultimo.warn.has(f.id), sobra = f.max && i.maxLength > 0 ? f.max - i.value.length : 99;
      el.classList.toggle('aperta', aperta);
      const t = aperta ? 'Ficou pequeno no banner. Encurte um pouco.' : sobra <= 5 && document.activeElement === i ? (sobra ? `Cabem mais ${sobra} ${sobra === 1 ? 'letra' : 'letras'}` : 'Chegou no limite deste campo') : '';
      a.hidden = !t; if (a.textContent !== t) a.textContent = t;
    });
  }

  /* ---------------- marcas sobre a prévia ---------------- */
  const caixaNaTela = (r) => ({ left: `${(r.x0 / Engine.BW) * 100}%`, top: `${(r.y0 / ultimo.H) * 100}%`, width: `${((r.x1 - r.x0) / Engine.BW) * 100}%`, height: `${((r.y1 - r.y0) / ultimo.H) * 100}%` });
  let marcado = null, passando = null, noMeio = false;
  function areaDe(fid) {
    const l = ultimo ? ultimo.trects.filter((t) => t.f === fid) : [];
    if (!l.length) return null;
    const m = 12, fim = ultimo.H - 4;
    return { x0: limita(Math.min(...l.map((t) => t.x0)) - m, 4, 1076), y0: limita(Math.min(...l.map((t) => t.y0)) - m, 4, fim), x1: limita(Math.max(...l.map((t) => t.x1)) + m, 4, 1076), y1: limita(Math.max(...l.map((t) => t.y1)) + m, 4, fim) };
  }
  function por(r, classe, rotulo) {
    const i = novo('i', `${classe || ''}${r.y0 < 90 ? ' baixo' : ''}${r.x0 > 640 ? ' dir' : ''}`, rotulo ? `<span>${esc(rotulo)}</span>` : '');
    Object.assign(i.style, caixaNaTela(r)); $('#marcas').append(i);
  }
  function remarcar() {
    $('#marcas').innerHTML = '';
    if (marcado) { const r = areaDe(marcado); if (r) por(r); }
    const it = ativo && ativo.passo === 2 && ativo.item && ultimo && ultimo.itens.find((k) => k.id === ativo.item);
    if (it) por(it, 'escolhido');
    if (noMeio) $('#marcas').append(novo('i', 'guia'));
    if (passando && passando.chave !== marcado && !(it && passando.chave === 'item:' + it.id)) por(passando.r, 'passa', passando.rotulo);
  }
  function marcar(fid) { marcado = fid; ativo.item = null; remarcar(); }
  function desmarcar() { marcado = null; remarcar(); }
  function piscar(fid) { if (marcado) return; marcado = fid; remarcar(); setTimeout(() => { if (marcado === fid) desmarcar(); }, 1100); }

  /* no celular, a prévia chega perto do texto enquanto a pessoa digita */
  function aproximar(fid) {
    if (!pequeno.matches) return;
    clearTimeout(afastar.t);
    if (!$('#editor').classList.contains('digitando')) { $('#editor').classList.add('digitando'); $('#aviso').classList.remove('vem'); }
    setTimeout(() => {
      const cx0 = $(`.campo[data-campo="${fid}"]`); if (cx0) cx0.scrollIntoView({ block: 'nearest' });
      const r = areaDe(fid), q = $('#quadro'), m = $('#mesa');
      if (!r || !ativo) return;
      const lq = q.clientWidth, aq = q.clientHeight, lm = m.clientWidth, am = m.clientHeight, k = lq / Engine.BW;
      const z = limita(Math.min((lm * 0.9) / ((r.x1 - r.x0) * k), (am * 0.62) / ((r.y1 - r.y0) * k)), 1, 3.1);
      const cx = ((r.x0 + r.x1) / 2) * k, cy = ((r.y0 + r.y1) / 2) * k;
      const ox = q.offsetLeft, oy = q.offsetTop;
      let tx = lm / 2 - ox - cx * z, ty = am / 2 - oy - cy * z;
      tx = lq * z > lm ? limita(tx, lm - ox - lq * z, -ox) : (lm - lq * z) / 2 - ox; ty = limita(ty, am - oy - aq * z, -oy);
      q.style.transform = `translate(${tx}px, ${ty}px) scale(${z})`; zoomTexto = Math.min(z, 2); desenhar();
    }, 60);
  }
  function afastar() {
    if (!$('#editor').classList.contains('digitando')) return;
    afastar.t = setTimeout(() => { $('#editor').classList.remove('digitando'); $('#quadro').style.transform = ''; zoomTexto = 1; desenhar(); }, 140);
  }

  /* toque no banner: texto abre o campo, pessoa abre a foto; arrastar move a foto */
  function alvoEm(x, y) {
    if (!ultimo) return null;
    const it = ultimo.itens.slice().reverse().find((k) => x >= k.x0 - 12 && x <= k.x1 + 12 && y >= k.y0 - 12 && y <= k.y1 + 12);
    if (it) return { item: it.id, r: it };
    const t = ultimo.trects.filter((r) => r.f && campoDe(r.f) && x >= r.x0 - 14 && x <= r.x1 + 14 && y >= r.y0 - 14 && y <= r.y1 + 14).sort((a, b) => (a.x1 - a.x0) * (a.y1 - a.y0) - (b.x1 - b.x0) * (b.y1 - b.y0))[0];
    const rosto = ultimo.faces.slice().reverse().find((c) => x > c.x && x < c.x + c.w && y > c.y && y < c.y + c.h);
    if (rosto) return { foto: rosto.id, box: ultimo.hits.find((k) => k.id === rosto.id).box };
    if (t) return { campo: t.f };
    const h = ultimo.hits.slice().reverse().find((k) => x >= k.box.x && x <= k.box.x + k.box.w && y >= k.box.y && y <= k.box.y + Math.min(k.box.h, k.box.w * 1.15));
    return h ? { foto: h.id, box: h.box } : null;
  }
  function editarCampo(fid) {
    const f = campoDe(fid);
    irPasso(f.slot ? 1 : 2);
    const i = $('#c-' + fid);
    if (!i) return;
    i.focus({ preventScroll: true });
    i.closest('.campo').scrollIntoView({ block: 'center', behavior: reduz.matches ? 'auto' : 'smooth' });
  }
  function editarFoto(id) {
    ativo.sel = id; irPasso(1);
    const v = $(`.vaga[data-vaga="${id}"]`);
    v.scrollIntoView({ block: 'start', behavior: reduz.matches ? 'auto' : 'smooth' });
    if (!reduz.matches) v.animate([{ backgroundColor: '#fff4d6' }, { backgroundColor: 'transparent' }], { duration: 1100 });
  }
  function ligarPrevia() {
    const tela = $('#previa'), dedos = new Map();
    let pega = null, pinca = null;
    const ponto = (e) => { const r = tela.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * Engine.BW, y: ((e.clientY - r.top) / r.height) * (ultimo ? ultimo.H : 1920), k: Engine.BW / r.width }; };
    const rotuloDe = (a) => (a.item ? 'Arraste para mover' : a.campo ? campoDe(a.campo).label : ativo.tpl.photos.find((p) => p.id === a.foto).label);
    tela.addEventListener('pointerdown', (e) => {
      if (!ativo || !ultimo) return;
      if (document.activeElement && document.activeElement !== tela && document.activeElement.blur && pequeno.matches) document.activeElement.blur();
      dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (dedos.size === 1) { const p = ponto(e), a = alvoEm(p.x, p.y), h = ultimo.hits.slice().reverse().find((k) => p.x >= k.box.x && p.x <= k.box.x + k.box.w && p.y >= k.box.y && p.y <= k.box.y + k.box.h); pega = { a, item: a && a.item, id: a && a.item ? null : a && a.foto ? a.foto : h && h.id, box: a && a.box ? a.box : h && h.box, x: e.clientX, y: e.clientY, k: p.k, andou: 0 }; }
      else if (dedos.size === 2) { const [a, b] = Array.from(dedos.values()), item = (pega && pega.item) || (ativo.passo === 2 && ativo.item), id = (pega && pega.id) || ativo.sel; pinca = item || id ? { id, item, d: Math.hypot(a.x - b.x, a.y - b.y) } : null; pega = null; }
      try { tela.setPointerCapture(e.pointerId); } catch (x) { /* ignora */ }
    });
    tela.addEventListener('pointermove', (e) => {
      if (!ativo || !ultimo) return;
      if (!dedos.has(e.pointerId)) {
        const p = ponto(e), a = alvoEm(p.x, p.y);
        const chave = a ? a.campo || (a.item ? 'item:' + a.item : 'foto:' + a.foto) : null;
        if (chave !== (passando && passando.chave)) { passando = a ? { chave, rotulo: rotuloDe(a), r: a.item ? a.r : a.campo ? areaDe(a.campo) : { x0: Math.max(4, a.box.x), y0: Math.max(4, a.box.y), x1: Math.min(1076, a.box.x + a.box.w), y1: Math.min(ultimo.H - 4, a.box.y + Math.min(a.box.h, a.box.w * 1.15)) } } : null; remarcar(); tela.style.cursor = !a ? 'default' : a.item ? 'grab' : 'pointer'; }
        return;
      }
      dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinca && dedos.size === 2) { const [a, b] = Array.from(dedos.values()), d = Math.hypot(a.x - b.x, a.y - b.y); const e2 = pinca.item && itemDe(pinca.item); if (e2) crescerItem(e2, d / pinca.d); else aumentar(pinca.id, d / pinca.d); pinca.d = d; return; }
      if (!pega) return;
      pega.andou = Math.max(pega.andou, Math.hypot(e.clientX - pega.x, e.clientY - pega.y));
      if (pega.item && (pega.vai || pega.andou >= 6)) {
        const it = itemDe(pega.item);
        if (!it) return;
        if (!pega.vai) { pega.vai = true; pega.x0 = it.x; pega.y0 = it.y; ativo.item = it.id; passando = null; tela.style.cursor = 'grabbing'; }
        let nx = pega.x0 + (e.clientX - pega.x) * pega.k;
        noMeio = Math.abs(nx - 540) < 16; if (noMeio) nx = 540; // gruda no meio
        it.x = limita(nx, 0, 1080); it.y = limita(pega.y0 + ((e.clientY - pega.y) * pega.k) / ultimo.H, 0, 1); mudou();
        return;
      }
      if (!pega.id || (pega.andou < 6 && !pega.vai)) return;
      if (!pega.vai) { pega.vai = true; pega.ux = e.clientX; pega.uy = e.clientY; ativo.sel = pega.id; passando = null; tela.style.cursor = 'grabbing'; }
      const p = ativo.st.photos[pega.id];
      p.dx = limita(p.dx + ((e.clientX - pega.ux) * pega.k) / pega.box.w, -0.6, 0.6); p.dy = limita(p.dy + ((e.clientY - pega.uy) * pega.k) / pega.box.h, -0.6, 0.6);
      pega.ux = e.clientX; pega.uy = e.clientY; pintarVaga(pega.id); mudou();
    });
    const solta = (e) => {
      dedos.delete(e.pointerId);
      if (dedos.size < 2) pinca = null;
      if (pega && !dedos.size) {
        const p = pega; pega = null; tela.style.cursor = 'pointer'; if (noMeio) { noMeio = false; remarcar(); }
        if (e.type === 'pointerup' && !p.vai && p.andou < 8 && p.a) { passando = null; if (p.a.item) editarItem(p.a.item); else if (p.a.campo) editarCampo(p.a.campo); else editarFoto(p.a.foto); }
      }
    };
    tela.addEventListener('pointerup', solta); tela.addEventListener('pointercancel', solta);
    tela.addEventListener('pointerleave', () => { if (passando) { passando = null; remarcar(); } });
    tela.addEventListener('wheel', (e) => { const it = ativo && ativo.passo === 2 && itemDe(ativo.item); if (!ativo || !(ativo.sel || it) || !(e.ctrlKey || e.metaKey)) return; e.preventDefault(); const k = e.deltaY < 0 ? 1.05 : 0.95; if (it) crescerItem(it, k); else aumentar(ativo.sel, k); }, { passive: false });
    tela.addEventListener('keydown', (e) => {
      const it = ativo && ativo.passo === 2 && itemDe(ativo.item), p = ativo && ativo.sel && ativo.st.photos[ativo.sel], m = { ArrowLeft: [-0.02, 0], ArrowRight: [0.02, 0], ArrowUp: [0, -0.02], ArrowDown: [0, 0.02] }[e.key];
      if (it) {
        if (m) { e.preventDefault(); levarItem(it, m[0] * 500, m[1] * 500); } else if (/^[+=-]$/.test(e.key)) { e.preventDefault(); crescerItem(it, e.key === '-' ? 0.95 : 1.05); } else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); tirarItem(it.id); }
        return;
      }
      if (!p) return;
      if (m) { e.preventDefault(); p.dx = limita(p.dx + m[0], -0.6, 0.6); p.dy = limita(p.dy + m[1], -0.6, 0.6); pintarVaga(ativo.sel); mudou(); }
      else if (e.key === '+' || e.key === '=' || e.key === '-') { e.preventDefault(); aumentar(ativo.sel, e.key === '-' ? 0.95 : 1.05); }
    });
    ['dragover', 'drop'].forEach((t) => $('#mesa').addEventListener(t, (e) => {
      e.preventDefault();
      if (t !== 'drop' || !e.dataTransfer.files[0] || !ativo) return;
      if (!ativo.tpl.photos.length) { aviso('Este modelo não usa foto', versaoDe(ativo.tpl) ? { rotulo: 'Abrir com fotos', fn: () => trocarVersao(versaoDe(ativo.tpl)) } : null); return; }
      const p = ponto(e), a = alvoEm(p.x, p.y);
      if (e.dataTransfer.files.length > 1) receberVarias(Array.from(e.dataTransfer.files)); else receberFoto((a && a.foto) || ativo.sel, e.dataTransfer.files[0]);
      irPasso(1);
    }));
    addEventListener('paste', (e) => {
      const f = ativo && Array.from((e.clipboardData && e.clipboardData.files) || []).find((x) => /^image\//.test(x.type));
      if (!f || $('dialog[open]') || !ativo.tpl.photos.length) return;
      const id = ativo.tpl.photos.map((p) => p.id).find((i) => !ativo.st.photos[i].hasPhoto) || ativo.sel;
      e.preventDefault(); irPasso(1); receberFoto(id, f);
    });
  }
  function aumentar(id, k) { const p = ativo.st.photos[id]; p.zoom = limita(p.zoom * k, 0.5, 2.5); pintarVaga(id); mudou(); }

  /* ---------------- ver no celular (3D) ---------------- */
  function copiarCelular() {
    const o = $('#previa'), d = $('#previaCel');
    d.width = o.width; d.height = o.height; d.getContext('2d').drawImage(o, 0, 0);
  }
  function verNoCelular(liga) {
    const c = $('#celular'), b = $('#verCelular');
    c.hidden = !liga; $('#quadro').style.visibility = liga ? 'hidden' : ''; $('#editor').classList.toggle('vendo', liga);
    $('use', b).setAttribute('href', liga ? '#i-fechar' : '#i-celular');
    b.setAttribute('aria-pressed', liga); $('span', b).textContent = liga ? 'Voltar a editar' : 'Ver no celular'; b.setAttribute('aria-label', liga ? 'Voltar a editar o banner' : 'Ver o banner em um celular');
    $('#dica').textContent = liga ? 'Assim fica no status de quem abrir pelo celular' : 'Toque em qualquer parte do banner para editar';
    if (ativo) desenhar();
    if (!liga) return;
    $('#celNome').textContent = ativo.st.vals.igreja || compart.igreja || 'Sua igreja';
    $('#celSelo').innerHTML = logoDados ? `<img alt="" src="${logoDados}">` : esc(($('#celNome').textContent[0] || 'I').toUpperCase());
    copiarCelular();
  }
  function ligarCelular() {
    $('#verCelular').onclick = () => verNoCelular($('#celular').hidden);
    $('#mesa').addEventListener('pointermove', (e) => {
      const c = $('#celular');
      if (c.hidden || reduz.matches) return;
      const r = $('#mesa').getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.setProperty('--cy', `${(x * 52).toFixed(1)}deg`); c.style.setProperty('--cx', `${(-y * 22).toFixed(1)}deg`);
    });
    $('#mesa').addEventListener('pointerleave', () => { $('#celular').style.removeProperty('--cy'); $('#celular').style.removeProperty('--cx'); });
  }

  /* ---------------- etapa 3: cor, formato, conferência ---------------- */
  const saida = { formato: 'story', tipo: guarda.ler('gb.tipo', 'png') };
  function montarFinal() {
    const { tpl, st } = ativo, f = $('#folha3');
    f.innerHTML = `
      <section class="grupo"><h2>Confira antes de baixar</h2><ul class="pendencias" id="pend"></ul></section>
      ${!tpl.photos.length ? '<section class="grupo"><h2 id="tLet">Letra do título</h2><div class="letras" id="letras" role="group" aria-labelledby="tLet"></div></section>' : ''}
      <section class="grupo"><h2 id="tCor">Cor principal</h2><div class="cores" id="cores" role="group" aria-labelledby="tCor"></div></section>
      <section class="grupo"><h2 id="tFor">Formato</h2><div class="formatos" id="formatos" role="group" aria-labelledby="tFor"></div><p class="nota">${tpl.livre ? 'Este modelo se ajusta sozinho a cada formato.' : 'No feed e no quadrado, a arte fica no centro e o fundo completa as bordas.'}</p></section>
      <section class="grupo"><h2 id="tArq">Arquivo</h2><div class="segmento" id="tipos" role="group" aria-labelledby="tArq" style="width:max-content">
        <button type="button" data-t="png">PNG, mais qualidade</button><button type="button" data-t="jpg">JPG, mais leve</button></div></section>`;
    const c = $('#cores');
    [tpl.color].concat(CORES.filter((x) => x.toLowerCase() !== tpl.color.toLowerCase())).forEach((cor, i) => {
      const b = novo('button'); b.type = 'button'; b.style.setProperty('--c', cor); b.dataset.c = cor;
      b.setAttribute('aria-label', i ? `Cor ${i}` : 'Cor original do modelo'); b.title = i ? '' : 'Cor original';
      b.onclick = () => pintarCor(cor); c.append(b);
    });
    const l = novo('label', '', `${ic('mais')}<input type="color" class="oculto" value="${st.color}" aria-label="Escolher outra cor">`); l.title = 'Outra cor';
    $('input', l).oninput = (e) => pintarCor(e.target.value); c.append(l);
    if (!tpl.photos.length) {
      const propria = Engine.sondar(tpl).fontes.map((x) => /^\S+ (\d+) \S+ "(.+)"$/.exec(x)).find((m) => m && !/Montserrat|Allura|Cinzel/.test(m[2])) || ['', 800, 'Montserrat'];
      [['', { nome: 'Do modelo', font: propria[2], weight: propria[1] }]].concat(Object.entries(Engine.VOZES)).forEach(([k, x]) => {
        const b = novo('button', '', `<i aria-hidden="true" style="font-family:'${x.font}';font-weight:${x.weight}">Aa</i><span>${x.nome}</span>`); b.type = 'button'; b.dataset.l = k;
        b.onclick = () => { st.letra = k; marcarLetra(); Engine.letraPronta(st).then(mudou); }; $('#letras').append(b);
      });
      marcarLetra();
    }
    Object.entries(Engine.FORMATS).forEach(([k, x]) => {
      const b = novo('button', '', `<canvas aria-hidden="true"></canvas><span>${x.nome}<small>${x.onde}</small></span>`); b.type = 'button'; b.dataset.k = k;
      b.onclick = () => { saida.formato = k; pintarSaida(); if (tpl.livre) desenhar(); }; $('#formatos').append(b);
    });
    $('#tipos').onclick = (e) => { const b = e.target.closest('button'); if (b) { saida.tipo = b.dataset.t; guarda.gravar('gb.tipo', saida.tipo); pintarSaida(); } };
    pintarSaida(); marcarCor();
  }
  function pintarSaida() {
    $$('#formatos button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === saida.formato));
    $$('#tipos button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.t === saida.tipo));
  }
  function marcarLetra() { $$('#letras button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === (ativo.st.letra || ''))); }
  function marcarCor() { $$('#cores button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.c.toLowerCase() === ativo.st.color.toLowerCase())); }
  function pintarCor(c) { ativo.st.color = c; $('#cores input').value = c; marcarCor(); mudou(); }

  /* tudo o que vale conferir, cada item com o botão que resolve */
  function pendencias() {
    const { tpl, st } = ativo, l = [], v = st.vals, usados = new Set(Array.from(ativo.usados).filter((x) => !st.oculto.includes(x)));
    const falta = tpl.photos.filter((p) => !st.photos[p.id].hasPhoto);
    if (falta.length) l.push({ grave: 1, t: falta.length === 1 ? `Falta a foto: ${falta[0].label}. O espaço sai vazio no arquivo.` : `Faltam ${falta.length} fotos. Os espaços saem vazios no arquivo.`, b: falta.length === 1 ? 'Colocar foto' : 'Colocar fotos', fn: () => editarFoto(falta[0].id) });
    const aperta = ultimo ? Array.from(ultimo.warn).filter(campoDe) : [];
    aperta.forEach((id) => l.push({ grave: 1, t: `“${campoDe(id).label}” ficou pequeno demais no banner.`, b: 'Encurtar', fn: () => editarCampo(id) }));
    const d = usados.has('data') && dataDe(v.data);
    if (d) {
      const dia = d.getDay(), n = `${d.getDate()}/${d.getMonth() + 1}`;
      if (d < U.hoje()) l.push({ t: `A data ${n} já passou.`, b: 'Mudar data', fn: () => editarCampo('data') });
      const frase = norm(tpl.fields.filter((f) => !f.shared && usados.has(f.id)).map((f) => v[f.id] || '').join(' '));
      const dito = SEMANA_NOME.findIndex((s) => new RegExp(`\\b${norm(s)}\\b`).test(frase));
      if (dito >= 0 && dito !== dia) l.push({ t: `O título diz ${SEMANA_NOME[dito]}, mas ${n} cai ${dia === 0 || dia === 6 ? 'num' : 'numa'} ${SEMANA_NOME[dia]}.`, b: 'Corrigir', fn: () => editarCampo('data') });
    }
    if (usados.has('endereco') && v.endereco === F.endereco.def) l.push({ t: 'O endereço ainda é o de exemplo.', b: 'Preencher', fn: () => editarCampo('endereco') });
    const nomes = tpl.photos.filter((p) => p.name && usados.has(p.id + '_name') && st.photos[p.id].hasPhoto && v[p.id + '_name'] === p.name);
    if (nomes.length) l.push({ t: nomes.length === 1 ? `Confira o nome de quem está na foto: ${nomes[0].label}.` : `Confira ${nomes.length} nomes que ainda são de exemplo.`, b: 'Conferir', fn: () => editarCampo(nomes[0].id + '_name') });
    return l;
  }
  let formatosT = 0;
  function atualizarFinal(ja) {
    const p = $('#pend');
    if (!p || !ativo || ativo.passo !== 3) return;
    const l = pendencias(), chave = JSON.stringify(l.map((x) => x.t));
    if (p.dataset.c !== chave) {
      p.dataset.c = chave; p.innerHTML = '';
      l.forEach((x) => { const li = novo('li', x.grave ? 'falta' : '', `${ic('atencao')}<p>${esc(x.t)}</p><button type="button">${x.b}</button>`); $('button', li).onclick = x.fn; p.append(li); });
      if (!l.length) p.append(novo('li', 'certo', `${ic('certo')}<p>Tudo certo. Pode baixar.</p>`));
    }
    clearTimeout(formatosT); formatosT = setTimeout(pintarFormatos, ja ? 30 : 220);
  }
  function pintarFormatos() {
    if (!ativo || ativo.passo !== 3) return;
    $$('#formatos button').forEach((b) => { const o = Engine.arte(ativo.tpl, ativo.st, 0.14, b.dataset.k), c = $('canvas', b); c.width = o.width; c.height = o.height; c.getContext('2d').drawImage(o, 0, 0); });
  }

  /* ---------------- baixar e compartilhar ---------------- */
  const podeCompartilhar = () => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File([''], 'a.png', { type: 'image/png' })] })); } catch (e) { return false; } };
  function pedirSaida(enviar) {
    const graves = pendencias().filter((x) => x.grave);
    if (!graves.length) { gerar(enviar); return; }
    const { tpl, st } = ativo, falta = tpl.photos.filter((p) => !st.photos[p.id].hasPhoto);
    $('#dlgFaltamT').textContent = falta.length ? (falta.length === 1 ? 'Falta 1 foto' : `Faltam ${falta.length} fotos`) : 'Tem texto pequeno demais';
    $('#dlgFaltamP').textContent = falta.length ? 'As pessoas de exemplo não vão para o arquivo. Sem as fotos, o espaço delas sai vazio.' : 'Quem abrir no celular pode não conseguir ler.';
    $('#dlgFaltamL').innerHTML = (falta.length ? falta.map((p) => [p.label, 'foto']) : Array.from(ultimo.warn).filter(campoDe).map((id) => [campoDe(id).label, 'atencao'])).map(([t, i]) => `<li>${ic(i)}${esc(t)}</li>`).join('');
    $('#irCorrigir').textContent = graves[0].b;
    $('#irCorrigir').onclick = () => { fecharJanela($('#dlgFaltam')); graves[0].fn(); };
    $('#baixarAssim').textContent = enviar ? 'Compartilhar mesmo assim' : 'Baixar mesmo assim';
    $('#baixarAssim').onclick = () => { fecharJanela($('#dlgFaltam')); gerar(enviar); };
    abrirJanela($('#dlgFaltam'));
  }
  async function gerar(enviar) {
    const { tpl, st } = ativo, mime = saida.tipo === 'jpg' ? 'image/jpeg' : 'image/png';
    esperar('Gerando em alta resolução');
    const [, , cena] = await Promise.all([Engine.fontesProntas(tpl), Engine.letraPronta(st), Engine.cenaGrande(tpl)]); await new Promise((r) => setTimeout(r, 60));
    if (cena.includes(false)) { esperar(''); aviso('A imagem deste modelo não carregou. Confira a internet e tente de novo.', null, 6000); return; }
    let blob = null, larg = 0;
    st.hidePlaceholders = true;
    for (const s of [2, 1.5, 1]) {
      try {
        const o = Engine.arte(tpl, st, s, saida.formato); larg = o.width;
        blob = await new Promise((r) => o.toBlob(r, mime, 0.97));
        o.width = 1;
        if (blob) break;
      } catch (e) { console.error(e); }
    }
    st.hidePlaceholders = false; st.cache.clear();
    esperar(''); desenhar();
    if (!blob) { aviso('Este aparelho não conseguiu gerar o arquivo. Feche outros aplicativos e tente de novo.', null, 6000); return; }
    const alt = Math.round((larg * Engine.FORMATS[saida.formato].h) / 1080);
    const nome = `${tpl.id}-${saida.formato === 'story' ? 'status' : saida.formato === 'feed' ? 'feed' : 'quadrado'}.${saida.tipo}`, arq = new File([blob], nome, { type: mime });
    if (enviar && await mandar(arq)) return;
    const url = URL.createObjectURL(blob), a = novo('a');
    a.href = url; a.download = nome; document.body.append(a); a.click(); a.remove();
    mostrarPronto(arq, url, `${Engine.FORMATS[saida.formato].nome}, ${larg} por ${alt} pixels. Procure em Downloads: ${nome}`);
  }
  async function mandar(arq) {
    try { if (navigator.canShare && navigator.canShare({ files: [arq] })) { await navigator.share({ files: [arq] }); return true; } } catch (e) { return e && e.name === 'AbortError'; }
    return false;
  }
  function mostrarPronto(arq, url, txt) {
    const ant = $('#prontoImg').dataset.url; if (ant) URL.revokeObjectURL(ant);
    $('#prontoImg').src = url; $('#prontoImg').dataset.url = url; $('#prontoP').textContent = txt;
    $('#prontoEnviar').hidden = !podeCompartilhar(); $('#prontoEnviar').onclick = () => mandar(arq);
    const prox = saida.formato === 'story' ? 'feed' : 'story';
    $('#prontoOutro').textContent = `Baixar também para ${prox === 'feed' ? 'o feed (4:5)' : 'o status (9:16)'}`;
    $('#prontoOutro').onclick = () => { fecharJanela($('#dlgPronto')); saida.formato = prox; pintarSaida(); desenhar(); gerar(false); };
    $('#prontoNovo').onclick = () => { fecharJanela($('#dlgPronto')); sair(); };
    abrirJanela($('#dlgPronto'));
  }

  function ligarEdicao() {
    $('#voltar').onclick = sair;
    $('#anterior').onclick = () => irPasso(ativo.passo - 1);
    $('#seguinte').onclick = () => (ativo.passo === 3 ? pedirSaida(false) : irPasso(ativo.passo + 1));
    $('#compartilhar').onclick = () => pedirSaida(true);
    $$('#passos button').forEach((b) => {
      b.onclick = () => irPasso(+b.dataset.passo);
      b.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const abas = $$('#passos button:not([hidden])'), p = abas[(abas.indexOf(b) + d + abas.length) % abas.length]; irPasso(+p.dataset.passo); p.focus(); } };
    });
    $$('[data-fecha]').forEach((b) => { b.onclick = () => fecharJanela(b.closest('dialog')); });
    $$('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) fecharJanela(d); } }));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && ativo && !$('dialog[open]') && !$('#celular').hidden) verNoCelular(false); });
    let colunas = 0;
    addEventListener('resize', () => { if (ativo) { desenhar(); return; } const n = colunasGrade(); if (n !== colunas) { colunas = n; filtrar(false); } });
    ligarPrevia(); ligarCelular(); ligarIgreja();
    /* teclado do celular aberto: a edição encolhe para caber na parte livre da tela */
    const vv = window.visualViewport;
    if (vv) ['resize', 'scroll'].forEach((t) => vv.addEventListener(t, () => {
      const e = $('#editor'), teclado = !!ativo && pequeno.matches && vv.scale < 1.05 && innerHeight - vv.height > 120;
      Object.assign(e.style, teclado ? { height: vv.height + 'px', top: vv.offsetTop + 'px', bottom: 'auto' } : { height: '', top: '', bottom: '' });
      if (t === 'resize' && marcado && e.classList.contains('digitando')) aproximar(marcado);
    }));
  }

  /* ---------------- início: a página aparece na hora; os banners entram conforme ficam prontos ---------------- */
  async function iniciar() {
    mostrarIgreja();
    ligarEdicao();
    montarGaleria();
    await carregarLogo();
    pronto = true;
    montarPalco();
    rodarFila();
    Rascunhos.lista().then((l) => { rascunhos = new Set(l.map((x) => x.id)); marcarRascunhos(); });
    const q = new URLSearchParams(location.search).get('modelo'), t = q && TEMPLATES.find((x) => x.id === q);
    if (t) abrirModelo(t, null, { semPassagem: true });
  }
  window.__app = { abrirModelo, novoItem, mostrarCampo, trocarVersao, saida, receberFoto, irPasso, gerar, pendencias, desenharJa, filtrar, vista, get ativo() { return ativo; }, get ultimo() { return ultimo; }, get palco() { return palco; }, get fila() { return fila.length + (rodando ? 1 : 0); } };
  iniciar();
})();
