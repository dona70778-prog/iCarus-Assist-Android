/* Carm Assist reading lifecycle. PDF.js remains responsible for rendering,
   selection, search, accessibility and visible-page scheduling. */
(async function () {
  'use strict';
  const app = window.PDFViewerApplication;
  await app.initializedPromise;
  const loading = document.getElementById('carmLoading');
  let rendered = false;
  const slow = setTimeout(() => {
    if (!rendered && !loading.hidden) loading.textContent = 'Il server sta ancora preparando il manuale…';
  }, 15000);
  function send(message) {
    if (window.CarmAndroid) window.CarmAndroid.postMessage(JSON.stringify(message));
  }
  app.eventBus.on('pagerendered', function (event) {
    if (event.error) {
      window.pdfjsBridgeError('Impossibile visualizzare questa pagina.');
      return;
    }
    if (rendered || event.cssTransform) return;
    rendered = true;
    clearTimeout(slow);
    loading.hidden = true;
    send({ action: 'pdfRendered' });
  });
  app.eventBus.on('documenterror', function (event) {
    clearTimeout(slow);
    window.pdfjsBridgeError(event.message || 'Impossibile aprire il manuale.');
  });
  window.addEventListener('pagehide', () => clearTimeout(slow), { once: true });
})();
