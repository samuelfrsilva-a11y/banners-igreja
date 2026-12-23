/* Só existe na prévia do Claude, não faz parte do projeto.
   A página da prévia não pode baixar arquivos sozinha: o download passa por uma confirmação do Claude. */
(function () {
  try { Object.defineProperty(navigator, 'canShare', { value: () => false, configurable: true }); } catch (e) { /* segue sem compartilhar */ }
  const blobs = new Map(), cria = URL.createObjectURL.bind(URL), clica = HTMLAnchorElement.prototype.click;
  URL.createObjectURL = (b) => { const u = cria(b); if (b instanceof Blob) blobs.set(u, b); return u; };
  HTMLAnchorElement.prototype.click = function () {
    const data = blobs.get(this.href), filename = this.download;
    if (!filename || !data || !(window.claude && window.claude.use)) { clica.call(this); return; }
    (async () => {
      let ok = false;
      try { const d = await window.claude.use('downloads'); if (d) { await d.save({ filename, data }); ok = true; } } catch (e) { /* recusado ou indisponível */ }
      if (ok) return;
      document.getElementById('dlgProntoT').textContent = 'Banner pronto';
      document.getElementById('prontoP').textContent = 'O arquivo não foi salvo neste aparelho. Toque e segure a imagem para salvar, ou abra a prévia no computador.';
    })();
  };
})();
