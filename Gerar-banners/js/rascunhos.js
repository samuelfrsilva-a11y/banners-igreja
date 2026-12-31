/* Rascunhos: guarda textos, cor e fotos de cada banner no próprio aparelho (IndexedDB).
   Se o navegador não permitir, tudo continua funcionando só enquanto a página estiver aberta. */
(function () {
  const BANCO = 'painel-banners', LOJA = 'rascunhos';
  let aberto = null;
  const memoria = new Map();

  function abrir() {
    if (!aberto) {
      aberto = new Promise((res) => {
        try {
          const p = indexedDB.open(BANCO, 1);
          p.onupgradeneeded = () => p.result.createObjectStore(LOJA, { keyPath: 'id' });
          p.onsuccess = () => res(p.result);
          p.onerror = p.onblocked = () => res(null);
          setTimeout(() => res(null), 2500);
        } catch (e) { res(null); }
      });
    }
    return aberto;
  }
  async function loja(modo, fn) {
    const db = await abrir();
    if (!db) return undefined;
    return new Promise((res) => {
      try {
        const t = db.transaction(LOJA, modo), r = fn(t.objectStore(LOJA));
        t.oncomplete = () => res(r && r.result); t.onerror = t.onabort = () => res(undefined);
      } catch (e) { res(undefined); }
    });
  }

  const paraBlob = (c, tipo) => new Promise((r) => c.toBlob(r, tipo, 0.92));
  async function paraCanvas(blob) {
    const url = URL.createObjectURL(blob);
    try {
      const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
      const c = Engine.mk(im.width, im.height); c.getContext('2d').drawImage(im, 0, 0);
      return c;
    } finally { URL.revokeObjectURL(url); }
  }

  /* as fotos só são convertidas uma vez; depois reaproveita */
  const blobs = new WeakMap();
  async function blobDe(canvas, tipo) {
    if (!canvas) return null;
    if (!blobs.has(canvas)) blobs.set(canvas, await paraBlob(canvas, tipo));
    return blobs.get(canvas);
  }

  async function salvar(id, st) {
    const fotos = {};
    for (const [pid, p] of Object.entries(st.photos)) {
      fotos[pid] = { zoom: p.zoom, dx: p.dx, dy: p.dy, flip: p.flip, mode: p.mode, cutFail: !!p.cutFail, hasPhoto: p.hasPhoto };
      if (p.hasPhoto) { fotos[pid].orig = await blobDe(p.orig, 'image/jpeg'); if (p.cut) fotos[pid].cut = await blobDe(p.cut, 'image/png'); }
    }
    const reg = { id, v: 5, vals: Object.assign({}, st.vals), color: st.color, letra: st.letra || '', oculto: st.oculto.slice(), extras: st.extras.map((e) => Object.assign({}, e)), fotos, quando: Date.now() };
    memoria.set(id, reg);
    const ok = await loja('readwrite', (l) => l.put(reg));
    return ok !== undefined;
  }

  /* devolve os dados do rascunho aplicados sobre um estado novo */
  async function aplicar(id, st) {
    const reg = memoria.get(id) || (await loja('readonly', (l) => l.get(id)));
    if (!reg) return false;
    Object.keys(st.vals).forEach((k) => { if (reg.vals[k] != null) st.vals[k] = reg.vals[k]; });
    const tpl = TEMPLATES.find((t) => t.id === id) || {}, antes = tpl.antes || {}; // o que era padrão na versão anterior do modelo não conta como escolha da pessoa
    Object.entries(antes).forEach(([k, v]) => { if (k !== 'color' && reg.vals[k] === v) st.vals[k] = tpl.fields.find((f) => f.id === k).def; });
    if (reg.vals.igreja === 'Comunidade Rocha Viva') st.vals.igreja = F.igreja.def; // nome de exemplo da versão anterior
    if (reg.color && ![].concat(antes.color).includes(reg.color)) st.color = reg.color;
    if (reg.letra) st.letra = reg.letra;
    if (reg.oculto) st.oculto = reg.oculto.slice();
    if (reg.extras) st.extras = reg.extras.map((e) => Object.assign({}, e));
    for (const [pid, f] of Object.entries(reg.fotos || {})) {
      const p = st.photos[pid];
      if (!p) continue;
      Object.assign(p, reg.v === 5 ? { zoom: f.zoom, dx: f.dx, dy: f.dy, flip: f.flip } : { flip: f.flip }); // o lugar das pessoas mudou: foto antiga recomeça no lugar certo
      if (!f.hasPhoto || !f.orig) continue;
      try {
        p.orig = p.full = await paraCanvas(f.orig); blobs.set(p.orig, f.orig);
        p.cut = f.cut ? await paraCanvas(f.cut) : null; if (p.cut) blobs.set(p.cut, f.cut);
        p.hasPhoto = true; p.mode = p.cut ? f.mode : 'full'; p.cutFail = f.cutFail; p.ver++;
      } catch (e) { p.hasPhoto = false; }
    }
    return true;
  }

  async function lista() {
    const chaves = (await loja('readonly', (l) => l.getAll())) || [];
    const m = new Map(chaves.map((r) => [r.id, r.quando]));
    memoria.forEach((r, k) => m.set(k, r.quando));
    return Array.from(m, ([id, quando]) => ({ id, quando })).sort((a, b) => b.quando - a.quando);
  }
  async function apagar(id) { memoria.delete(id); await loja('readwrite', (l) => l.delete(id)); }

  window.Rascunhos = { salvar, aplicar, lista, apagar };
})();
