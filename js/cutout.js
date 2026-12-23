/* Recorte de fundo no próprio aparelho (modelo open source @imgly/background-removal, roda no navegador) */
(function () {
  const FONTE = new URL('recorte/bg.mjs', document.baseURI).href; // na prévia, o programa e o modelo vêm junto com a página
  let lib = null, falhas = 0;
  /* se a internet cair no meio, a próxima tentativa baixa de novo em vez de repetir o erro */
  function load() {
    if (!lib) lib = import(FONTE + (falhas ? '?v=' + falhas : '')).catch((e) => { lib = null; falhas++; throw e; });
    return lib;
  }

  /* devolve um canvas com a pessoa recortada (fundo transparente), já aparado nas bordas.
     aoAndar(fase, parte): 'baixa' = programa e modelo (só na primeira vez); 'recorta' = trabalhando na foto */
  async function removeBg(canvas, aoAndar) {
    const mod = await load();
    const fn = mod.removeBackground || (mod.default && mod.default.removeBackground) || mod.default;
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
    let modelo = 0, motor = 0;
    const out = await fn(blob, {
      publicPath: new URL('recorte/', document.baseURI).href,
      model: 'isnet_quint8',
      output: { format: 'image/png' },
      // aberto com dois cliques (file://), o navegador não deixa trabalhar em segundo plano: faz na própria página
      proxyToWorker: location.protocol !== 'file:',
      progress: (chave, feito, total) => {
        if (!aoAndar || !total) return;
        if (!/^fetch/.test(chave)) { aoAndar('recorta', feito / total); return; }
        if (/models/.test(chave)) modelo = feito / total; else motor = feito / total;
        aoAndar('baixa', modelo * 0.8 + motor * 0.2);
      },
    });
    const bmp = await createImageBitmap(out);
    const c = Engine.mk(bmp.width, bmp.height);
    c.getContext('2d').drawImage(bmp, 0, 0);
    return Engine.trimCanvas(c, 24);
  }

  /* carrega a foto respeitando a rotação do celular e reduz para um tamanho seguro */
  async function loadPhoto(file, maxSide) {
    maxSide = maxSide || 1800;
    let bmp;
    try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) {
      bmp = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = URL.createObjectURL(file); });
    }
    const w = bmp.width, h = bmp.height, k = Math.min(1, maxSide / Math.max(w, h));
    const c = Engine.mk(w * k, h * k);
    const g = c.getContext('2d');
    g.imageSmoothingQuality = 'high';
    g.drawImage(bmp, 0, 0, c.width, c.height);
    return c;
  }

  window.Cutout = { removeBg, loadPhoto };
})();
