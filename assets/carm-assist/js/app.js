/*
 * iCarus Assist — router, rendering, ricerca, scanner.
 * Sito statico: funziona anche da file:// senza server.
 */
(function () {
  "use strict";

  var DB = window.CARM_ASSIST;
  var analyzer = window.CarmAnalyzer;

  var app = document.getElementById("app");

  /* ---------- Utility ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function gravitaInfo(g) {
    if (g === 3) return { label: "Bloccante", cls: "bloccante" };
    if (g === 2) return { label: "Media", cls: "media" };
    return { label: "Lieve", cls: "lieve" };
  }
  function cercaMarca(id) {
    return DB.marche.find(function (x) { return x.id === id; });
  }
  function letterOf(name) { return (name || "?").charAt(0).toUpperCase(); }
  function searchUrl(marca, doc) {
    var q = marca.nome + " " + doc.titolo + " manuale istruzioni italiano PDF";
    return "https://www.google.com/search?q=" + encodeURIComponent(q);
  }
  function modelloKey(s) {
    return String(s == null ? "" : s).toLowerCase().replace(/\+/g, "plus").replace(/[^a-z0-9]+/g, "");
  }
  function codiciPerModello(marcaId, nome) {
    var m = cercaMarca(marcaId);
    if (!m) return 0;
    var key = modelloKey(nome);
    return m.codici.filter(function (c) {
      return (c.modelli || []).some(function (x) { return modelloKey(x) === key; });
    }).length;
  }
  function modelloMeta(mod) {
    if (!mod || typeof mod === "string") return "";
    return [mod.tipo, mod.combustibile, mod.potenza ? mod.potenza + " kW" : "", mod.note]
      .filter(function (x) { return x; }).join(" · ");
  }
  function modelMatchHtml(matches, marcaRiconosciuta) {
    if (!matches || !matches.length) {
      var brand = marcaRiconosciuta
        ? DB.marche.find(function (m) { return m.nome.toLowerCase() === marcaRiconosciuta.toLowerCase(); })
        : null;
      return '<div class="model-match none">' +
        '<div class="mm-title">Modello</div>' +
        '<p class="small muted">Il modello letto non corrisponde a un modello archiviato. Verifica la targhetta o cerca nella scheda della marca.</p>' +
        (brand ? '<a class="btn small ghost" href="#/marca/' + esc(brand.id) + '">Apri scheda ' + esc(brand.nome) + '</a>' : '') +
        '</div>';
    }
    var best = matches[0];
    var certo = best.punteggio >= 0.86 &&
      (matches.length === 1 || best.punteggio - matches[1].punteggio >= 0.06);
    var lista = certo ? [best] : matches.slice(0, 3);
    var html = '<div class="model-match">' +
      '<div class="mm-title">' + (certo ? "Modello riconosciuto" : "Possibili modelli") + '</div>';
    lista.forEach(function (x, i) {
      var nCodici = codiciPerModello(x.marcaId, x.nome);
      var meta = modelloMeta(x.modello);
      var pc = x.modello && isPompaDiCalore(x.modello.tipo);
      var azioni = nCodici
        ? '<a class="btn small" href="#/codici?marca=' + encodeURIComponent(x.marcaId) + '&modello=' + encodeURIComponent(x.nome) + '">Codici errore (' + nCodici + ')</a>'
        : '<a class="btn small" href="#/codici?marca=' + encodeURIComponent(x.marcaId) + '">Codici della marca</a>';
      azioni += '<a class="btn small ghost" href="#/marca/' + encodeURIComponent(x.marcaId) + '?tab=documenti' + (pc ? '&tipo=pompa' : '') + '">Manuali</a>' +
        '<a class="btn small ghost" href="#/marca/' + encodeURIComponent(x.marcaId) + (pc ? '?tipo=pompa' : '') + '">Scheda marca</a>';
      html += '<div class="mm-item' + (i === 0 ? ' best' : '') + '">' +
        '<div class="mm-name">' + esc(x.nome) + ' <span class="mm-brand">' + esc(x.marca) + '</span></div>' +
        (meta ? '<div class="mm-meta">' + esc(meta) + '</div>' : '') +
        '<div class="mm-actions">' + azioni + '</div>' +
        '</div>';
    });
    return html + '</div>';
  }

  /* ---------- Router ---------- */
  function parseRoute() {
    var h = (location.hash || "#/").replace(/^#/, "");
    var qIndex = h.indexOf("?");
    var query = qIndex >= 0 ? h.slice(qIndex + 1) : "";
    var path = qIndex >= 0 ? h.slice(0, qIndex) : h;
    var parts = path.split("/").filter(Boolean);
    return { parts: parts, query: query };
  }

  function render() {
    var r = parseRoute();
    closePdfViewer();
    window.scrollTo(0, 0);
    if (r.parts.length === 0 || r.parts[0] === "home") renderHome();
    else if (r.parts[0] === "altro") renderAltro();
    else if (r.parts[0] === "marche") renderMarche();
    else if (r.parts[0] === "marca" && r.parts[1]) renderMarca(r.parts[1]);
    else if (r.parts[0] === "codici") renderCodici();
    else if (r.parts[0] === "guasti") renderGuasti();
    else if (r.parts[0] === "regolazioni") renderRegolazioni();
    else if (r.parts[0] === "documenti") renderDocumenti();
    else if (r.parts[0] === "normative") renderNormative();
    else if (r.parts[0] === "scanner") renderScanner();
    else if (r.parts[0] === "pompe-di-calore") renderPompeDiCalore();
    else if (r.parts[0] === "aggiornamenti") renderAggiornamenti();
    else renderHome();
    updateActiveNav();
    initReveal();
  }

  /* ---------- Comparsa morbida allo scroll ---------- */
  // Le bande header/nav sono in-flow: scorrono via da sole, quindi non le
  // collassiamo più allo scroll (il collapse causava reflow + salto di pagina).
  var revealObserver = null;
  var revealTimer = null;
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    if (revealTimer) clearTimeout(revealTimer);
    // threshold 0: basta un pixel visibile. Con blocchi alti (es. la cronologia
    // build o la griglia marche) una soglia percentuale non viene mai raggiunta
    // all'apertura e il contenuto resta invisibile finché non si scorre.
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { revealObserver.observe(el); });
    // Rete di sicurezza: su WebView datati l'observer può non aggiornarsi.
    // Rivela solo ciò che è già nel viewport, senza togliere l'effetto allo scroll.
    revealTimer = setTimeout(function () {
      var h = window.innerHeight || 800;
      els.forEach(function (el) {
        if (el.classList.contains("in")) return;
        var r = el.getBoundingClientRect();
        if (r.top < h && r.bottom > 0) el.classList.add("in");
      });
    }, 900);
  }

  /* ---------- Navigazione principale ---------- */
  function navKey() {
    if (document.getElementById("home-title")) return "home";
    var key = parseRoute().parts[0] || "home";
    return ["home", "codici", "documenti", "scanner"].indexOf(key) >= 0 ? key : "altro";
  }

  function updateActiveNav() {
    var key = navKey();
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      var active = a.getAttribute("data-nav") === key;
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function bindNav() { updateActiveNav(); }

  function uiIcon(name) {
    var paths = {
      home: '<path d="m3 10 9-7 9 7v10H15v-6H9v6H3z"/>',
      codici: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/>',
      documenti: '<path d="M14 3H5v18h14V8zM14 3v5h5M8 12h8m-8 4h6"/>',
      scanner: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M7 8h10v8H7z"/>',
      altro: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
      guasti: '<path d="m4 20 7-7a6 6 0 0 0 8-8l-4 4-3-3 4-4a6 6 0 0 0-8 8l-7 7z"/>',
      marche: '<path d="M3 21V7l9-4v18M12 10l9-3v14M2 21h20M6 8h3M6 12h3M6 16h3m6-4h3m-3 4h3"/>',
      pompe: '<circle cx="12" cy="12" r="3"/><path d="M12 9c-8-8-10 2-3 3m3 3c8 8 10-2 3-3m-3 0c8-8-2-10-3-3m3 3c-8 8 2 10 3 3"/>',
      normative: '<path d="M5 3h14v18H5zM8 7h8m-8 5h8m-8 5h5"/>',
      aggiornamenti: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
    };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
  }

  function currentBuild() {
    var v = DB.versioni && DB.versioni[0];
    return (v && v.build) ? esc(v.build) : "";
  }

  function primaryLinks() {
    return [["home", "Home", "#/"], ["codici", "Codici", "#/codici"],
      ["documenti", "Manuali", "#/documenti"], ["scanner", "Scanner", "#/scanner"],
      ["altro", "Altro", "#/altro"]].map(function (item) {
        return '<a href="' + item[2] + '" data-nav="' + item[0] + '">' + uiIcon(item[0]) + '<span>' + item[1] + '</span></a>';
      }).join("");
  }

  function headerHtml() {
    return '<header class="site-header"><div class="container header-inner">' +
      '<a class="brand-logo" href="#/" aria-label="iCarus Assist, home"><img src="assets/icarus-brand.png" alt="" width="214" height="58"></a>' +
      '<nav class="nav desktop-nav" aria-label="Navigazione principale">' + primaryLinks() + '</nav>' +
      window.CarusLanguage.selectorHtml() +
      '<a class="build-badge-top" href="#/aggiornamenti" aria-label="Novità della versione ' + currentBuild() + '">' + currentBuild() + '</a>' +
      updateButtonHtml() +
      '</div></header><nav class="mobile-nav" aria-label="Navigazione principale">' + primaryLinks() + '</nav>';
  }

  /* ---------- Pulsante "Aggiorna app" (solo Android) ---------- */
  // Visibile solo quando il bridge nativo CarmAndroid è presente: nel browser
  // (o su altri sistemi) non ha un'azione e quindi non viene mostrato.
  function updateButtonHtml() {
    if (!(window.CarmAndroid && window.CarmAndroid.postMessage)) return "";
    return '<button type="button" data-action="checkUpdate" class="update-chip" ' +
      'aria-label="Aggiorna l\'app dalla release più recente" title="Aggiorna">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 16V8m0 0l-3.5 3.5M12 8l3.5 3.5"></path><circle cx="12" cy="19" r="1" fill="currentColor"></circle></svg>' +
      '<span>Aggiorna</span></button>';
  }

  function taskCard(icon, title, description, href) {
    return '<a class="task-card" href="' + href + '"><span class="task-icon">' + uiIcon(icon) + '</span>' +
      '<h3>' + title + '</h3><p>' + description + '</p><span class="task-arrow" aria-hidden="true">↗</span></a>';
  }

  function resourceLink(icon, title, description, href) {
    return '<a class="resource-link" href="' + href + '"><span class="resource-icon">' + uiIcon(icon) + '</span>' +
      '<span><strong>' + title + '</strong><small>' + description + '</small></span><span class="resource-arrow" aria-hidden="true">›</span></a>';
  }

  /* ---------- Home operativa ---------- */
  function renderHome() {
    app.innerHTML = headerHtml() + '<main class="workspace-home container">' +
      '<section class="home-search-panel" aria-labelledby="home-title">' +
      '<h1 id="home-title">Da dove iniziamo?</h1><p>Cerca un codice oppure scegli uno strumento.</p>' +
      '<form class="home-search" id="homeSearchForm" role="search"><label class="visually-hidden" for="heroSearch">Cerca nei codici errore</label>' +
      '<input type="search" id="heroSearch" placeholder="Es. F.28, E01" autocomplete="off" enterkeyhint="search">' +
      '<button class="btn" type="submit" id="heroSearchBtn">Cerca</button></form>' +
      '<a class="home-search-help" href="#/codici">Filtra per marca e modello <span aria-hidden="true">→</span></a></section>' +
      '<section class="home-tools" aria-labelledby="tools-title"><h2 id="tools-title">Strumenti rapidi</h2><div class="task-grid">' +
      taskCard("codici", "Codici errore", "Trova il significato di un codice.", "#/codici") +
      taskCard("guasti", "Guasti comuni", "Parti dal problema riscontrato.", "#/guasti") +
      taskCard("documenti", "Manuali", "Consulta i documenti del costruttore.", "#/documenti") +
      taskCard("scanner", "Scansiona targhetta", "Identifica il modello da una foto.", "#/scanner") +
      '</div></section><section class="home-catalog" aria-labelledby="catalog-title"><h2 id="catalog-title">Catalogo apparecchi</h2><div class="resource-list">' +
      resourceLink("marche", "Marche e modelli", DB.marche.length + " marche · caldaie e scaldacqua", "#/marche") +
      resourceLink("pompe", "Pompe di calore", "Modelli, codici e documentazione", "#/pompe-di-calore") +
      '</div></section></main>' + footerHtml();
    bindNav();
    var searchInput = document.getElementById("heroSearch");
    document.getElementById("homeSearchForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var q = searchInput.value.trim();
      if (!q) return;
      location.hash = "#/codici?q=" + encodeURIComponent(q);
    });
    // Invio dalla tastiera: avvia la ricerca senza cliccare il pulsante.
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        var q = searchInput.value.trim();
        if (!q) return;
        location.hash = "#/codici?q=" + encodeURIComponent(q);
      }
    });
  }

  function renderAltro() {
    app.innerHTML = headerHtml() + '<main class="container more-page"><h1>Altro</h1><p class="muted">Cataloghi, supporto e informazioni.</p>' +
      '<section aria-labelledby="more-catalog"><h2 id="more-catalog">Cataloghi</h2><div class="resource-list">' +
      resourceLink("marche", "Marche e modelli", "Consulta tutte le schede dei costruttori", "#/marche") +
      resourceLink("pompe", "Pompe di calore", "Esplora i generatori a pompa di calore", "#/pompe-di-calore") +
      '</div></section><section aria-labelledby="more-support"><h2 id="more-support">Supporto tecnico</h2><div class="resource-list">' +
      resourceLink("guasti", "Guasti comuni", "Sintomi, diagnosi e soluzioni", "#/guasti") +
      resourceLink("marche", "Regolazioni centralina", "Parametri e impostazioni per marca e modello", "#/regolazioni") +
      resourceLink("normative", "Normative", "Riferimenti e riassunti per ambito", "#/normative") +
      '</div></section><section aria-labelledby="more-app"><h2 id="more-app">Applicazione</h2><div class="resource-list">' +
      resourceLink("aggiornamenti", "Novità e aggiornamenti", "Versione " + currentBuild(), "#/aggiornamenti") +
      '</div></section></main>' + footerHtml();
    bindNav();
  }

  function renderRegolazioni() {
    const query = new URLSearchParams(parseRoute().query);
    app.innerHTML = headerHtml() +
      '<main class="container more-page"><h1>Regolazioni centralina</h1>' +
      '<p class="muted">Scegli marca e modello per consultare le regolazioni documentate.</p>' +
      '<div class="search-bar"><label><span>Marca</span> <select id="settingsBrand"></select></label>' +
      '<label><span>Modello</span> <select id="settingsModel"></select></label></div>' +
      '<div id="settingsResults" aria-live="polite"></div></main>' + footerHtml();
    bindNav();

    const brandPicker = document.getElementById("settingsBrand");
    const modelPicker = document.getElementById("settingsModel");
    const results = document.getElementById("settingsResults");
    brandPicker.add(new Option("Seleziona marca", ""));
    DB.marche.forEach(brand => brandPicker.add(new Option(brand.nome, brand.id)));
    brandPicker.value = cercaMarca(query.get("marca"))?.id || "";

    function setModels(selected) {
      const brand = cercaMarca(brandPicker.value);
      modelPicker.replaceChildren(new Option("Seleziona modello", ""));
      if (brand) brand.modelli.forEach(model => modelPicker.add(new Option(model.nome, model.nome)));
      modelPicker.disabled = !brand;
      modelPicker.value = brand?.modelli.some(model => model.nome === selected) ? selected : "";
    }

    function showSettings() {
      const brand = cercaMarca(brandPicker.value);
      const model = modelPicker.value;
      const state = new URLSearchParams();
      if (brand) state.set("marca", brand.id);
      if (model) state.set("modello", model);
      const url = new URL(location.href);
      url.hash = "/regolazioni" + (state.size ? "?" + state : "");
      if (url.href !== location.href) history.replaceState(null, "", url.href);
      results.innerHTML = "";
      if (!brand || !model) return;
      const group = [].concat(DB.regolazioni[brand.id] || []).find(entry => entry.models.includes(model));
      if (!group) {
        const equipment = brand.modelli.find(item => item.nome === model);
        const type = equipment.tipo.toLowerCase();
        const family = isPompaDiCalore(type) ? "pompa"
          : /scaldacqua|bollitore/.test(type) ? "sanitario"
          : /caldaia/.test(type) ? "caldaia" : "altro";
        const manualSearch = new URLSearchParams({ q: brand.nome + " " + model + " manuale ufficiale installazione PDF" });
        results.innerHTML = '<section class="card mb"><h2>Voci da cercare nel manuale</h2>' +
          '<p class="muted">Guida per tipo di apparecchio. La presenza delle funzioni e i codici centralina di questo modello sono da verificare sul manuale.</p><ul>' +
          DB.guidaRegolazioni[family].map(label => '<li>' + esc(label) + '</li>').join("") + '</ul>' +
          '<div class="flex mt"><a class="btn small" href="https://www.google.com/search?' + esc(manualSearch.toString()) + '" target="_blank" rel="noopener">Cerca il manuale del modello</a> ' +
          '<a class="btn small ghost" href="#/marca/' + encodeURIComponent(brand.id) + '?tab=documenti">Manuali della marca</a></div></section>';
        return;
      }
      results.innerHTML = '<p class="muted">Verifica la revisione della centralina e il manuale del modello. Le modifiche al menu tecnico sono riservate al personale abilitato.</p>' +
        group.rows.map(([code, title, path, detail, page]) =>
          '<article class="card mb"><h3>' + (code ? '<code>' + esc(code) + '</code> ' : '') +
          '<span>' + esc(title) + '</span></h3><p class="muted">' + esc(path) + '</p><p>' + esc(detail) + '</p>' +
          '<a href="' + esc(group.manual + (page ? "#page=" + page : "")) + '" target="_blank" rel="noopener">' +
          (page ? "Pagina del manuale" : "Fonte tecnica") + '</a></article>'
        ).join("");
    }

    brandPicker.addEventListener("change", () => { setModels(""); showSettings(); });
    modelPicker.addEventListener("change", showSettings);
    setModels(query.get("modello"));
    showSettings();
  }

  function brandCardsHtml() {
    return DB.marche.map(function (m) {
      var media = m.logo
        ? '<div class="brand-logo-box"><img class="brand-logo-img' + (m.logoDark ? ' logo-dark' : '') + '" src="' + esc(m.logo) + '" alt="Logo ' + esc(m.nome) + '" loading="lazy"></div>'
        : '<div class="letter">' + letterOf(m.nome) + '</div>';
      return '<a class="card brand-card" href="#/marca/' + esc(m.id) + '">' +
        '<span class="brand-arrow" aria-hidden="true">→</span>' +
        media +
        '<h3>' + esc(m.nome) + '</h3>' +
        '<div class="country">' + esc(m.paese) + '</div>' +
        '<div class="meta"><span><b>' + m.modelli.length + '</b> modelli</span><span><b>' + m.codici.length + '</b> codici</span></div>' +
      '</a>';
    }).join("");
  }

  // Categorie nette: una "pompa di calore" è un generatore per riscaldamento/ACS.
  // Gli scaldacqua (anche a pompa di calore) restano nella categoria scaldacqua,
  // così un modello non compare in due sezioni diverse.
  function isPompaDiCalore(tipo) {
    var t = String(tipo || "").toLowerCase();
    return t.indexOf("pompa di calore") >= 0 && t.indexOf("scaldacqua") < 0;
  }

  function pcModelsOf(m) {
    return m.modelli.filter(function (x) { return isPompaDiCalore(x.tipo); });
  }

  function pcCodesOf(m) {
    var nomi = {};
    pcModelsOf(m).forEach(function (x) { nomi[String(x.nome).toLowerCase()] = 1; });
    if (!Object.keys(nomi).length) return [];
    return m.codici.filter(function (c) {
      return (c.modelli || []).some(function (n) { return nomi[String(n).toLowerCase()]; });
    });
  }

  function pompeDiCaloreCardsHtml() {
    var pompe = DB.marche.filter(function (m) { return pcModelsOf(m).length > 0; });
    return pompe.map(function (m) {
      var media = m.logo
        ? '<div class="brand-logo-box"><img class="brand-logo-img' + (m.logoDark ? ' logo-dark' : '') + '" src="' + esc(m.logo) + '" alt="Logo ' + esc(m.nome) + '" loading="lazy"></div>'
        : '<div class="letter">' + letterOf(m.nome) + '</div>';
      var nPompe = pcModelsOf(m).length;
      var nCodici = pcCodesOf(m).length;
      return '<a class="card brand-card" href="#/marca/' + esc(m.id) + '?tipo=pompa">' +
        '<span class="brand-arrow" aria-hidden="true">→</span>' +
        media +
        '<h3>' + esc(m.nome) + '</h3>' +
        '<div class="country">' + esc(m.paese) + '</div>' +
        '<div class="meta"><span><b>' + nPompe + '</b> pompe</span><span><b>' + nCodici + '</b> codici</span></div>' +
      '</a>';
    }).join("");
  }

  /* ---------- Elenco marche ---------- */
  function renderMarche() {
    app.innerHTML = headerHtml() +
      '<section class="section"><div class="container">' +
        '<div class="section-head reveal"><h2>Tutte le marche</h2><span class="sub">' + DB.marche.length + ' costruttori</span></div>' +
        '<div class="grid brands reveal">' + brandCardsHtml() + '</div>' +
      '</div></section>' + footerHtml();
    bindNav();
  }

  /* ---------- Sezione Pompe di Calore ---------- */
  function renderPompeDiCalore() {
    var pompe = DB.marche.filter(function (m) { return pcModelsOf(m).length > 0; });
    var totPompe = pompe.reduce(function (s, m) { return s + pcModelsOf(m).length; }, 0);
    var totCodici = pompe.reduce(function (s, m) { return s + pcCodesOf(m).length; }, 0);
    app.innerHTML = headerHtml() +
      '<section class="section"><div class="container">' +
        '<div class="section-head reveal"><h2>Pompe di Calore</h2><span class="sub">' + pompe.length + ' marche · ' +
        totPompe + ' modelli · ' + totCodici + ' codici</span></div>' +
        '<p class="muted pc-intro">Qui trovi solo generatori a pompa di calore. Caldaie e scaldacqua, compresi gli scaldacqua con pompa di calore, restano nella sezione Marche: un modello non compare in due categorie.</p>' +
        '<div class="grid marcas reveal">' + pompeDiCaloreCardsHtml() + '</div>' +
        (pompe.length ? "" : '<p class="muted">Nessuna pompa di calore archiviata.</p>') +
      '</div></section>' + footerHtml();
    bindNav();
  }

  /* ---------- Dettaglio marca ---------- */
  function renderMarca(id) {
    var m = cercaMarca(id);
    if (!m) { renderHome(); return; }
    var params = new URLSearchParams(parseRoute().query);
    var tab = params.get("tab") || "modelli";
    if (["modelli", "codici", "documenti"].indexOf(tab) < 0) tab = "modelli";
    var soloPompe = params.get("tipo") === "pompa" && pcModelsOf(m).length > 0;
    var modelliVista = soloPompe ? pcModelsOf(m) : m.modelli;
    var codiciVista = soloPompe ? pcCodesOf(m) : m.codici;
    var documentiVista = soloPompe ? m.documenti.filter(isDocPompaCalore) : m.documenti;
    var gasModelli = modelliVista.filter(function (x) { return x.tipo.toLowerCase().indexOf("scaldacqua a gas") >= 0; });
    function tabBtn(name, label) {
      return '<button class="' + (tab === name ? "active" : "") + '" data-tab="' + name + '">' + label + '</button>';
    }
    function tabPanel(name, content) {
      return '<div class="tab-panel' + (tab === name ? " active" : "") + '" data-panel="' + name + '">' + content + '</div>';
    }
    app.innerHTML = headerHtml() +
      '<section class="section"><div class="container">' +
        (soloPompe
          ? '<a class="back-link" href="#/pompe-di-calore">← Pompe di calore</a>'
          : '<a class="back-link" href="#/marche">← Tutte le marche</a>') +
        '<div class="brand-header">' +
          (m.logo
            ? '<div class="brand-logo-box brand-logo-hero"><img class="brand-logo-img' + (m.logoDark ? ' logo-dark' : '') + '" src="' + esc(m.logo) + '" alt="Logo ' + esc(m.nome) + '"></div>'
            : '<div class="letter">' + letterOf(m.nome) + '</div>') +
          '<div><h1>' + esc(m.nome) + '</h1>' +
          '<div class="sub">' + esc(m.paese) + ' · <a href="' + esc(m.sito) + '" target="_blank" rel="noopener">' + esc(m.sito) + '</a></div></div>' +
        '</div>' +
        '<p class="muted">' + esc(m.note) + '</p>' +
        '<p><a class="btn small ghost" href="#/regolazioni?marca=' + encodeURIComponent(m.id) + '">Regolazioni centralina</a></p>' +
        (soloPompe
          ? '<div class="filter-note">Stai vedendo solo le <b>pompe di calore</b> di ' + esc(m.nome) +
            '. <a href="#/marca/' + esc(m.id) + '">Mostra anche caldaie e scaldacqua</a></div>'
          : (pcModelsOf(m).length
            ? '<div class="filter-note">Questa marca ha anche <a href="#/marca/' + esc(m.id) + '?tipo=pompa">' +
              pcModelsOf(m).length + ' pompe di calore</a>.</div>'
            : "")) +
        '<div class="tabs">' +
          tabBtn("modelli", 'Modelli (' + modelliVista.length + ')') +
          tabBtn("codici", 'Codici errore (' + codiciVista.length + ')') +
          tabBtn("documenti", 'Documenti (' + documentiVista.length + ')') +
        '</div>' +
        tabPanel("modelli",
          (modelliVista.length
            ? '<div class="model-table-wrap">' +
              '<table><thead><tr><th>Modello</th><th>Tipo</th><th>Combustibile</th><th>Potenza</th><th>Note</th><th>Azioni</th></tr></thead><tbody>' +
              modelliVista.map(function (mo) {
                var nCod = codiciPerModello(m.id, mo.nome);
                var tipoClean = esc(mo.tipo);
                var badge = mo.tipo.toLowerCase().indexOf("scaldacqua a gas") >= 0
                  ? ' <span class="gravita lieve">scaldacqua a gas</span>' : "";
                var azioni = '';
                if (nCod > 0) {
                  azioni += '<a class="btn tiny" href="#/codici?marca=' + encodeURIComponent(m.id) + '&modello=' + encodeURIComponent(mo.nome) + '">Errori (' + nCod + ')</a>';
                }
                azioni += ' <a class="btn tiny ghost" href="#/marca/' + encodeURIComponent(m.id) + '?tab=documenti">PDF</a>';
                var nameHref = nCod > 0
                  ? '<a href="#/codici?marca=' + encodeURIComponent(m.id) + '&modello=' + encodeURIComponent(mo.nome) + '" class="model-name-link">' + esc(mo.nome) + '</a>'
                  : '<span class="model-name">' + esc(mo.nome) + '</span>';
                return '<tr class="model-row"><td>' + nameHref + '</td><td>' + tipoClean + badge + '</td>' +
                  '<td>' + esc(mo.combustibile) + '</td><td>' + (mo.potenza ? esc(mo.potenza) + ' kW' : '—') + '</td><td class="note-cell">' + esc(mo.note || '—') + '</td><td class="model-actions">' + azioni + '</td></tr>';
              }).join("") +
              '</tbody></table>' +
            '</div>'
            : '<p class="muted">Nessun modello pompa di calore archiviato per questa marca.</p>') +
          (gasModelli.length ? '<p class="small muted mt">Questa marca include scaldacqua a gas.</p>' : "")
        ) +
        tabPanel("codici", soloPompe && !codiciVista.length
          ? '<p class="muted">Nessun codice errore specifico delle pompe di calore archiviato per questa marca. I codici disponibili riguardano altri prodotti.</p>'
          : codiciListaHtml(codiciVista)) +
        tabPanel("documenti", soloPompe && !documentiVista.length
          ? '<p class="muted">Nessun manuale di pompa di calore archiviato per questa marca. <a href="#/marca/' + esc(m.id) + '?tab=documenti">Vedi tutti i documenti della marca</a>.</p>'
          : documentiMarcaHtml(m, documentiVista)) +
        '<div class="disclaimer-box">' + esc(DB.disclaimer) + '</div>' +
      '</div></section>' + footerHtml();

    bindNav();
    bindTabs();
    queryCacheBadges();
  }

  // Un documento è pertinente alle pompe di calore se il titolo cita le serie PC.
  function isDocPompaCalore(doc) {
    return /compress|climate|arotherm|aquarea|ecodan|altherma|pompa di calore/i.test(String(doc.titolo || ""));
  }

  function bindTabs() {
    var tabs = document.querySelectorAll(".tabs button");
    tabs.forEach(function (b) {
      b.addEventListener("click", function () {
        tabs.forEach(function (x) { x.classList.remove("active"); });
        document.querySelectorAll(".tab-panel").forEach(function (p) { p.classList.remove("active"); });
        b.classList.add("active");
        document.querySelector('[data-panel="' + b.getAttribute("data-tab") + '"]').classList.add("active");
      });
    });
  }

  function codiciListaHtml(codici) {
    if (!codici.length) return '<p class="muted">Nessun codice archiviato.</p>';
    return codici.map(function (c) {
      var g = gravitaInfo(c.gravita);
      var modelli = c.modelli || [];
      return '<div class="code-item">' +
        '<div class="code-head"><span class="code-badge">' + esc(c.codice) + '</span>' +
        '<h4>' + esc(c.descrizione) + '</h4><span class="gravita ' + g.cls + '">' + g.label + '</span></div>' +
        (modelli.length ? '<div class="field code-models"><b>Modelli:</b> ' +
          modelli.map(function (mo) { return '<span class="model-pill">' + esc(mo) + '</span>'; }).join(" ") + '</div>' : '') +
        '<div class="field"><b>Causa probabile:</b> ' + esc(c.causa) + '</div>' +
        '<div class="field"><b>Intervento:</b> ' + esc(c.soluzione) + '</div>' +
        (c.fonte ? '<div class="field code-source"><a href="' + esc(c.fonte) + '" target="_blank" rel="noopener">Fonte ufficiale ↗</a></div>' : '') +
      '</div>';
    }).join("");
  }

  function documentiMarcaHtml(m, docs) {
    docs = docs || m.documenti;
    if (!docs.length) return '<p class="muted">Nessun documento collegato.</p>';
    return docs.map(function (doc) {
      var hasPdf = !!doc.pdf;
      var primary = hasPdf
        ? '<button type="button" class="btn small" data-pdf="' + esc(doc.pdf) + '" data-pdf-title="' + esc(doc.titolo) + '">Apri PDF</button>'
        : '<a class="btn small" href="' + esc(searchUrl(m, doc)) + '" target="_blank" rel="noopener">Cerca PDF ↗</a>';
      var searchFallback = hasPdf
        ? '<a class="btn small ghost" href="' + esc(searchUrl(m, doc)) + '" target="_blank" rel="noopener">Cerca</a>'
        : "";
      return '<div class="doc-item">' +
        '<div class="pdf-ico' + (hasPdf ? ' is-official' : '') + '">PDF</div>' +
        '<div class="info"><h4>' + esc(doc.titolo) + '</h4><div class="tipo">' + esc(doc.tipo) + ' · <span>' + (/\bEN\b/i.test(doc.tipo + ' ' + doc.titolo) ? 'Inglese' : 'Italiano') + '</span>' +
          (hasPdf ? ' · <span class="fonte-ufficiale">fonte ufficiale</span>' +
            '<span class="offline-badge" data-offline-for="' + esc(doc.pdf) + '" style="display:none">Disponibile offline</span>' : '') +
          '</div></div>' +
        '<div class="actions">' +
          primary +
          '<a class="btn small ghost" href="' + esc(m.sito) + '" target="_blank" rel="noopener">Sito ufficiale</a>' +
          searchFallback +
        '</div></div>';
    }).join("");
  }

  /* ---------- Cache manuali (indicatore "disponibile offline") ---------- */
  var cacheState = {};

  function applyCacheBadges() {
    var els = document.querySelectorAll("[data-offline-for]");
    for (var i = 0; i < els.length; i++) {
      var u = els[i].getAttribute("data-offline-for");
      els[i].style.display = cacheState[u] && cacheState[u].cached ? "" : "none";
    }
  }

  function queryCacheBadges() {
    applyCacheBadges();
    if (!window.CarmAndroid || !window.CarmAndroid.postMessage) return;
    var urls = [], seen = {};
    var els = document.querySelectorAll("[data-offline-for]");
    for (var i = 0; i < els.length; i++) {
      var u = els[i].getAttribute("data-offline-for");
      if (u && !seen[u]) { seen[u] = 1; urls.push(u); }
    }
    if (!urls.length) return;
    window.CarmAndroid.postMessage(JSON.stringify({ action: "cacheQuery", urls: urls }));
  }

  window.carmCacheResult = function (json) {
    try {
      var data = typeof json === "string" ? JSON.parse(json) : json;
      if (data && typeof data === "object") {
        for (var k in data) {
          if (data[k] && data[k].cached) cacheState[k] = data[k];
        }
      }
    } catch (e) { /* Risposta cache non valida: ignora. */ }
    applyCacheBadges();
  };

  /* ---------- Ricerca codici errore ---------- */
  function flatCodici() {
    var out = [];
    DB.marche.forEach(function (m) {
      m.codici.forEach(function (c) {
        out.push({ marca: m, codice: c });
      });
    });
    return out;
  }

  function renderCodici() {
    var params = new URLSearchParams(parseRoute().query);
    var q = params.get("q") || "";
    var marcaSel = params.get("marca") || "";
    var modelloSel = params.get("modello") || "";
    app.innerHTML = headerHtml() +
      '<section class="section"><div class="container">' +
        '<div class="section-head reveal"><h2>Ricerca codici errore</h2><span class="sub">Per codice, descrizione, causa o sintomo</span></div>' +
        '<div class="search-bar">' +
          '<input type="text" id="q" placeholder="Es. F.28, E01, 501, pressione, accensione…" value="' + esc(q) + '">' +
          '<select id="fMarca"><option value="">Tutte le marche</option>' +
            DB.marche.map(function (m) { return '<option value="' + esc(m.id) + '">' + esc(m.nome) + '</option>'; }).join("") +
          '</select>' +
          '<select id="fModello" disabled><option value="">Tutti i modelli</option></select>' +
          '<select id="fGravita"><option value="">Qualsiasi gravità</option>' +
            '<option value="3">Bloccante</option><option value="2">Media</option><option value="1">Lieve</option>' +
          '</select>' +
          '<button class="btn" id="reset">Cerca</button>' +
        '</div>' +
        '<div id="results"></div>' +
        '<div class="disclaimer-box">' + esc(DB.disclaimer) + '</div>' +
      '</div></section>' + footerHtml();

    bindNav();
    var qEl = document.getElementById("q"), fM = document.getElementById("fMarca"), fG = document.getElementById("fGravita");
    var fMo = document.getElementById("fModello");

    function updateModelli() {
      var m = fM.value ? cercaMarca(fM.value) : null;
      var modelli = [], seen = Object.create(null);
      if (m) {
        m.modelli.forEach(function (model) { seen[modelloKey(model.nome)] = 1; modelli.push(model.nome); });
        m.codici.forEach(function (c) {
          (c.modelli || []).forEach(function (nome) {
            var k = modelloKey(nome);
            if (!seen[k]) { seen[k] = 1; modelli.push(String(nome)); }
          });
        });
      }
      modelli.sort(function (a, b) { return a.localeCompare(b, "it"); });
      fMo.innerHTML = '<option value="">Tutti i modelli</option>' +
        modelli.map(function (nome) { return '<option value="' + esc(nome) + '">' + esc(nome) + '</option>'; }).join("");
      fMo.disabled = !modelli.length;
      if (!modelli.length) fMo.value = "";
    }

    function apply() {
      var query = qEl.value.trim().toLowerCase();
      var marcaId = fM.value;
      var grav = fG.value;
      var modello = fMo.value;
      var target = modelloKey(modello);
      var lista = flatCodici().filter(function (entry) {
        if (marcaId && entry.marca.id !== marcaId) return false;
        if (grav && String(entry.codice.gravita) !== grav) return false;
        if (modello) {
          var ms = entry.codice.modelli || [];
          if (!ms.length || !ms.some(function (x) {
            return modelloKey(x) === target;
          })) return false;
        }
        if (query) {
          var hay = window.CarusLanguage.searchText([entry.codice.codice, entry.codice.descrizione, entry.codice.causa, entry.codice.soluzione, ...(entry.codice.modelli || []), entry.marca.nome]);
          if (hay.indexOf(query) < 0) return false;
        }
        return true;
      });
      var box = document.getElementById("results");
      box.innerHTML = '<div class="count-note">' + lista.length + ' risultato/i' + (modello ? ' per ' + esc(modello) : '') + '</div>' + lista.map(function (entry) {
        var g = gravitaInfo(entry.codice.gravita);
        var modelli = entry.codice.modelli || [];
        return '<div class="code-item">' +
          '<div class="code-head"><span class="code-badge">' + esc(entry.codice.codice) + '</span>' +
          '<h4>' + esc(entry.codice.descrizione) + '</h4>' +
          '<a class="small" href="#/marca/' + esc(entry.marca.id) + '">' + esc(entry.marca.nome) + '</a>' +
          '<span class="gravita ' + g.cls + '">' + g.label + '</span></div>' +
          (modelli.length ? '<div class="field code-models"><b>Modelli:</b> ' +
            modelli.map(function (mo) { return '<span class="model-pill">' + esc(mo) + '</span>'; }).join(" ") + '</div>' : '') +
          '<div class="field"><b>Causa:</b> ' + esc(entry.codice.causa) + '</div>' +
          '<div class="field"><b>Intervento:</b> ' + esc(entry.codice.soluzione) + '</div>' +
          (entry.codice.fonte ? '<div class="field code-source"><a href="' + esc(entry.codice.fonte) + '" target="_blank" rel="noopener">Fonte ufficiale ↗</a></div>' : '') +
        '</div>';
      }).join("");
    }
    qEl.addEventListener("input", apply);
    fM.addEventListener("change", function () { updateModelli(); apply(); });
    fMo.addEventListener("change", apply);
    fG.addEventListener("change", apply);
    document.getElementById("reset").addEventListener("click", apply);
    updateModelli();
    if (marcaSel) {
      fM.value = marcaSel;
      updateModelli();
      if (modelloSel) {
        var opt = Array.prototype.slice.call(fMo.options).find(function (o) {
          return modelloKey(o.value) === modelloKey(modelloSel);
        });
        if (opt) fMo.value = opt.value;
      }
    }
    apply();
  }

  /* ---------- Guasti comuni ---------- */
  function guastiHtml(lista) {
    return lista.map(function (g) {
      return '<details class="guasto card">' +
        '<summary><span class="cat">' + esc(g.categoria) + '</span>' + esc(g.sintomo) + '</summary>' +
        '<div class="body">' +
          '<div class="lbl">Diagnosi</div><div>' + esc(g.diagnosi) + '</div>' +
          '<div class="lbl">Soluzione / riparazione</div><div>' + esc(g.soluzione) + '</div>' +
          '<div class="lbl">Ricambi necessari</div><div class="ricambi">' + esc(g.ricambi) + '</div>' +
        '</div></details>';
    }).join("");
  }

  function renderGuasti() {
    var categorie = [];
    DB.guasti.forEach(function (g) { if (categorie.indexOf(g.categoria) < 0) categorie.push(g.categoria); });
    app.innerHTML = headerHtml() +
      '<section class="section"><div class="container">' +
        '<div class="section-head reveal"><h2>Guasti comuni</h2><span class="sub">Diagnosi, soluzione e ricambi per i problemi più frequenti</span></div>' +
        '<div class="chips" id="catChips">' +
          '<button class="chip active" data-cat="">Tutti</button>' +
          categorie.map(function (c) { return '<button class="chip" data-cat="' + esc(c) + '">' + esc(c) + '</button>'; }).join("") +
        '</div>' +
        '<div id="guastiList">' + guastiHtml(DB.guasti) + '</div>' +
      '</div></section>' + footerHtml();

    bindNav();
    document.getElementById("catChips").addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn) return;
      document.querySelectorAll("#catChips .chip").forEach(function (c) { c.classList.remove("active"); });
      btn.classList.add("active");
      var cat = btn.getAttribute("data-cat");
      var lista = cat ? DB.guasti.filter(function (g) { return g.categoria === cat; }) : DB.guasti;
      document.getElementById("guastiList").innerHTML = guastiHtml(lista);
    });
  }

  /* ---------- Novità (cronologia build) ---------- */
  var TIPI_VOCE = { nuovo: "Nuovo", dati: "Dati", modifica: "Modifica", correzione: "Fix" };
  function vociHtml(voci) {
    return '<ul class="build-list">' + voci.map(function (v) {
      var t = TIPI_VOCE[v.tipo] || "Aggiornamento";
      return '<li><span class="voc-badge tv-' + esc(v.tipo || "modifica") + '">' + t + '</span><span>' + esc(v.testo) + '</span></li>';
    }).join("") + '</ul>';
  }

  var aggFilter = "tutte";
  function filtraBuild(tutte, filtro) {
    if (filtro === "tutte") return tutte;
    return tutte.filter(function (v) {
      return (v.voci || []).some(function (voce) {
        return (voce.tipo || "modifica") === filtro;
      });
    });
  }
  function buildCardsHtml(lista) {
    return lista.map(function (v) {
      return '<article class="build-card">' +
        '<div class="build-head">' +
          '<span class="build-badge">' + esc(v.build) + '</span>' +
          '<h3 class="build-name">' + esc(v.titolo) + '</h3>' +
          '<span class="build-date">' + esc(v.data) + '</span>' +
        '</div>' + vociHtml(v.voci || []) +
      '</article>';
    }).join("") +
    '<p class="disclaimer-box">Le build vengono aggiunte in testa alla lista: pagina sempre aggiornata con le modifiche più recenti prima di ogni nuovo APK.</p>';
  }
  function renderAggiornamenti() {
    var labels = { nuovo: "Nuovo", dati: "Dati", modifica: "Modifica", correzione: "Fix" };
    var tipi = ["tutte", "nuovo", "dati", "modifica", "correzione"];
    var counts = { tutte: 0, nuovo: 0, dati: 0, modifica: 0, correzione: 0 };
    var tutte = (DB.versioni || []).slice();
    tutte.forEach(function (v) {
      var voci = v.voci || [];
      if (!voci.length) { counts.modifica++; counts.tutte++; return; }
      voci.forEach(function (voce) {
        var t = voce.tipo || "modifica";
        if (counts[t] !== undefined) { counts[t]++; counts.tutte++; }
        else { counts.modifica++; counts.tutte++; }
      });
    });
    var chipsHtml = '<div class="agg-filtri">' + tipi.map(function (t) {
      return '<button class="agg-chip' + (aggFilter === t ? " on" : "") + '" data-tip="' + t + '" type="button">' +
        (t === "tutte" ? "Tutte" : labels[t]) + ' <span>' + counts[t] + '</span></button>';
    }).join("") + '</div>';
    var mostra = filtraBuild(tutte, aggFilter);
    if (!mostra.length) mostra = tutte;
    app.innerHTML = headerHtml() +
      '<section class="section"><div class="container">' +
        '<div class="section-head reveal"><h2>Novità e build</h2><span class="sub">Cronologia degli aggiornamenti applicati al sito e all\'app — filtro per categoria</span></div>' +
        chipsHtml +
        '<div class="changelog" id="aggLista">' + buildCardsHtml(mostra) + '</div>' +
      '</div></section>' + footerHtml();
    bindNav();
    var chipsEl = app.querySelectorAll(".agg-filtri .agg-chip");
    for (var i = 0; i < chipsEl.length; i++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          aggFilter = btn.getAttribute("data-tip") || "tutte";
          for (var k = 0; k < chipsEl.length; k++) {
            chipsEl[k].classList.toggle("on", chipsEl[k].getAttribute("data-tip") === aggFilter);
          }
          var box = document.getElementById("aggLista");
          var lista = filtraBuild(tutte, aggFilter);
          if (!lista.length) lista = tutte;
          if (box) box.innerHTML = buildCardsHtml(lista);
        });
      })(chipsEl[i]);
    }
  }

  /* ---------- Documenti ---------- */
  function renderDocumenti() {
    var nPdf = 0, nDocs = 0;
    DB.marche.forEach(function (m) {
      m.documenti.forEach(function (x) { nDocs++; if (x.pdf) nPdf++; });
    });
    var html = DB.marche.map(function (m) {
      if (!m.documenti.length) return "";
      return '<div class="mb"><h3>' + esc(m.nome) + '</h3>' + documentiMarcaHtml(m) + '</div>';
    }).join("");
    app.innerHTML = headerHtml() +
      '<section class="section"><div class="container">' +
        '<div class="section-head reveal"><h2>Documenti e manuali</h2>' +
        '<span class="sub">' + nPdf + ' PDF ufficiali su ' + nDocs + ' documenti · manuali tecnici dei costruttori</span></div>' +
        '<p class="muted small mb">I pulsanti "Apri PDF" aprono il manuale ufficiale in italiano (o in inglese quando la versione italiana non è disponibile) direttamente nel <b>visualizzatore integrato</b> del sito; puoi comunque aprire l’originale o cercare il manuale sul web. Verifica sempre la fonte ufficiale prima di scaricare.</p>' +
        html +
      '</div></section>' + footerHtml();
    bindNav();
    queryCacheBadges();
  }

  /* ---------- Normative ---------- */
  function normCardHtml(n) {
    return '<article class="norm-card">' +
      '<div class="norm-top"><span class="norm-code">' + esc(n.codice) + '</span>' +
        '<span class="norm-cat">' + esc(n.categoria) + '</span></div>' +
      '<h3>' + esc(n.titolo) + '</h3>' +
      '<p>' + esc(n.descrizione) + '</p>' +
      (n.riassunto && n.riassunto.length ? '<div class="norm-summary"><div class="norm-summary-title">In sintesi' +
        (n.data ? ' <span class="norm-date">· ' + esc(n.data) + '</span>' : '') + '</div>' +
        (n.inVigore ? '<div class="norm-inforce"><span>In vigore</span> <span>' + esc(n.inVigore) + '</span></div>' : '') + '<ul>' +
        n.riassunto.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") + '</ul></div>' : '') +
      '<div class="norm-keys">' + (n.parole || []).map(function (p) {
        return '<span class="model-pill">' + esc(p) + '</span>';
      }).join("") + '</div>' +
      '<div class="norm-actions">' +
        '<a class="btn small" href="' + esc(n.link) + '" target="_blank" rel="noopener">' + esc(n.linkLabel || "Apri") + ' ↗</a>' +
        '<a class="btn small ghost" href="https://www.google.com/search?q=' + encodeURIComponent(n.codice + " " + n.titolo) + '" target="_blank" rel="noopener">Cerca web</a>' +
      '</div>' +
    '</article>';
  }

  function renderNormative() {
    var qs = new URLSearchParams(parseRoute().query);
    var initialCat = qs.get("cat") || "";
    var initialQ = qs.get("q") || "";
    var cats = [];
    DB.normative.forEach(function (n) { if (cats.indexOf(n.categoria) < 0) cats.push(n.categoria); });
    var quickWords = ["libretto", "gas", "GPL", "condensa", "Ecobonus", "manutenzione", "APE", "anticalcare", "canna fumaria"];

    app.innerHTML = headerHtml() +
      '<section class="section"><div class="container">' +
        '<div class="section-head reveal"><h2>Normative e riferimenti</h2>' +
        '<span class="sub">' + DB.normative.length + ' riferimenti per caldaie, gas e impianti termici</span></div>' +
        '<div class="search-bar">' +
          '<input type="text" id="nq" placeholder="Cerca per parola: libretto, UNI 7129, gas, condensa, Ecobonus…" value="' + esc(initialQ) + '">' +
          '<button class="btn" id="nreset">Cerca</button>' +
        '</div>' +
        '<div class="norm-quick"><span>Cerca:</span>' + quickWords.map(function (w) {
          return '<button class="ex-chip" data-word="' + esc(w) + '">' + esc(w) + '</button>';
        }).join("") + '</div>' +
        '<div class="chips" id="nCats">' +
          '<button class="chip' + (initialCat ? "" : " active") + '" data-cat="">Tutte</button>' +
          cats.map(function (c) {
            return '<button class="chip' + (initialCat === c ? " active" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
          }).join("") +
        '</div>' +
        '<div id="nResults"></div>' +
        '<div class="disclaimer-box">⚠️ Le norme UNI sono protette da copyright e si acquistano presso UNI o gli enti autorizzati. Le informazioni qui riportate sono indicative: fare sempre riferimento al testo vigente.</div>' +
      '</div></section>' + footerHtml();

    bindNav();
    var qEl = document.getElementById("nq");
    var activeCat = initialCat;

    function apply() {
      var q = qEl.value.trim().toLowerCase();
      var list = DB.normative.filter(function (n) {
        if (activeCat && n.categoria !== activeCat) return false;
        if (!q) return true;
        var hay = window.CarusLanguage.searchText([n.codice, n.titolo, n.categoria, n.descrizione, ...(n.parole || [])]);
        return hay.indexOf(q) >= 0;
      });
      var box = document.getElementById("nResults");
      box.innerHTML = '<div class="count-note">' + list.length + ' normativa/e' +
        (q ? ' per “' + esc(qEl.value.trim()) + '”' : '') + '</div>' +
        (list.length ? '<div class="norm-grid">' + list.map(normCardHtml).join("") + '</div>' : '<p class="muted">Nessun risultato. Prova con “libretto”, “gas”, “UNI” o “Ecobonus”.</p>');
    }

    qEl.addEventListener("input", apply);
    document.getElementById("nCats").addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn) return;
      activeCat = btn.getAttribute("data-cat");
      document.querySelectorAll("#nCats .chip").forEach(function (c) { c.classList.remove("active"); });
      btn.classList.add("active");
      apply();
    });
    document.querySelectorAll(".norm-quick .ex-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        qEl.value = b.getAttribute("data-word");
        apply();
        qEl.focus();
      });
    });
    document.getElementById("nreset").addEventListener("click", apply);
    apply();
  }

  /* ---------- Scanner targhetta ---------- */
  var tesseractReady = false;
  var tesseractLoading = false;
  var tesseractCallbacks = [];
  function ensureTesseract(cb) {
    if (window.Tesseract) { tesseractReady = true; cb(); return; }
    tesseractCallbacks.push(cb);
    if (tesseractLoading) return;
    tesseractLoading = true;
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
    s.onload = function () {
      tesseractReady = true;
      tesseractLoading = false;
      var cbs = tesseractCallbacks; tesseractCallbacks = [];
      cbs.forEach(function (f) { f(); });
    };
    s.onerror = function () {
      tesseractReady = false;
      tesseractLoading = false;
      var cbs = tesseractCallbacks; tesseractCallbacks = [];
      cbs.forEach(function (f) { f(); });
    };
    document.head.appendChild(s);
  }

  function renderScanner() {
    app.innerHTML = headerHtml() +
      '<section class="section"><div class="container">' +
        '<div class="section-head reveal"><h2>Riconoscimento targhetta</h2>' +
        '<span class="sub">Inquadra la targhetta di costruzione o il seriale per riconoscere marca, modello, potenza e anno</span></div>' +
        '<div class="scanner-grid">' +
          '<div class="card">' +
            '<div class="scan-guide">' +
              '<div class="scan-guide-frame"><span>MODELLO<br>S/N 12345678<br>24 kW</span></div>' +
              '<div><b>Come inquadrare</b><p class="small muted">Riempi la cornice con la targhetta, evita riflessi e mantieni il telefono parallelo.</p></div>' +
            '</div>' +
            '<div class="video-wrap" id="videoWrap">' +
              '<video id="video" autoplay playsinline muted style="display:none"></video>' +
              '<div class="placeholder" id="ph">Inquadra la targhetta<br>o carica una foto</div>' +
            '</div>' +
            '<div class="scan-controls">' +
              '<button class="btn" id="startCam">Avvia fotocamera</button>' +
              '<button class="btn ghost" id="capture" disabled>Scansiona</button>' +
              '<label class="btn ghost" id="fileLabel" style="cursor:pointer">Carica foto<input type="file" id="file" accept="image/*" capture="environment" hidden></label>' +
              '<button class="btn ghost" id="pickGallery" type="button" style="display:none">Galleria</button>' +
            '</div>' +
            '<div class="hint" id="scanStatus"></div>' +
          '</div>' +
          '<div class="card" id="ocrEditPanel" style="display:none; border-color: #1F6FEB;">' +
            '<h3>📝 Testo riconosciuto (modifica se necessario)</h3>' +
            '<textarea id="ocrEditText" rows="6" placeholder="Testo dalla fotocamera…"></textarea>' +
            '<div class="flex mt" style="gap:8px;">' +
              '<button class="btn" id="analyzeOcrBtn">Analizza testo corretto</button>' +
              '<button class="btn ghost" id="copyOcrBtn">Copia testo</button>' +
            '</div>' +
          '</div>' +
          '<div class="card">' +
            '<h3>Testo manuale (alternativa)</h3>' +
            '<textarea id="manualText" rows="5" placeholder="Incolla o digita qui il testo della targhetta…"></textarea>' +
            '<div class="flex mt"><button class="btn" id="analyzeManual">Analizza testo</button></div>' +
            '<div class="scan-result" id="ocrRaw" style="display:none"></div>' +
          '</div>' +
        '</div>' +
        '<div class="card mt" id="resultCard" style="display:none"></div>' +
        '<div class="disclaimer-box">Il riconoscimento è indicativo: verifica sempre i dati sul manuale e sulla targhetta originale.</div>' +
      '</div></section>' + footerHtml();

    bindNav();

    var video = document.getElementById("video");
    var rawBox = document.getElementById("ocrRaw");
    var statusBox = document.getElementById("scanStatus");
    var resultCard = document.getElementById("resultCard");
    var startButton = document.getElementById("startCam");
    var isAndroid = !!(window.CarmAndroid && window.CarmAndroid.postMessage);
    function active() { return document.getElementById("video") === video; }

    if (isAndroid) {
      // Nell'app la fotocamera è nativa e l'OCR è offline (ML Kit).
      startButton.textContent = "Scatta foto";
      document.getElementById("capture").style.display = "none";
      document.getElementById("fileLabel").style.display = "none";
      document.getElementById("pickGallery").style.display = "";
      document.getElementById("ph").innerHTML = "Scatta una foto della targhetta<br>o scegli dalla galleria";
      statusBox.textContent = "La fotocamera mostra una cornice guida: riempi la cornice con la targhetta. Il riconoscimento avviene sul telefono, anche senza internet.";
    } else {
      statusBox.textContent = "L'OCR richiede una connessione internet (Tesseract.js). Puoi comunque incollare il testo della targhetta qui sotto.";
    }

    function showRaw(text) {
      rawBox.style.display = "block";
      rawBox.textContent = "Testo riconosciuto:\n" + text;
      // Aggiungi bottone copia subito dopo il box risultato.
      var oldCopy = rawBox.parentNode.querySelector(".scan-copy-btn");
      if (oldCopy) oldCopy.remove();
      {
        var copyBtn = document.createElement("button");
        copyBtn.className = "btn ghost scan-copy-btn";
        copyBtn.type = "button";
        copyBtn.textContent = "Copia testo";
        copyBtn.addEventListener("click", function () {
          Promise.resolve().then(function () {
            return navigator.clipboard.writeText(text);
          }).then(function () {
            copyBtn.textContent = "Copiato ✓";
            setTimeout(function () { copyBtn.textContent = "Copia testo"; }, 1500);
          }).catch(function () {
            // Fallback per ambienti che non supportano clipboard API.
            var ta = document.createElement("textarea");
            ta.value = text;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand("copy"); copyBtn.textContent = "Copiato ✓"; }
            catch (_) { copyBtn.textContent = "Copia manuale"; }
            setTimeout(function () { copyBtn.textContent = "Copia testo"; }, 1500);
            document.body.removeChild(ta);
          });
        });
        rawBox.parentNode.insertBefore(copyBtn, rawBox.nextSibling);
      }
    }
    // Icona rotante per lo stato di riconoscimento in corso.
    var spinnerHtml = '<span class="scan-spinner" aria-hidden="true"></span>';
    function setStatus(txt) {
      // In Android non usare active(): la fotocamera nativa non usa <video>,
      // quindi active() tornerebbe false bloccando il flusso di status OCR.
      if (!active() && !isAndroid) return;
      if (txt.indexOf("in corso") >= 0 || txt.indexOf("Riconoscimento…") >= 0 || txt.indexOf("Analisi…") >= 0) {
        statusBox.innerHTML = spinnerHtml + ' ' + esc(txt);
      } else {
        statusBox.textContent = txt;
      }
    }

    function showResults(res) {
      // In Android non usare active(): la fotocamera nativa non usa <video>.
      if (!active() && !isAndroid) return;
      var card = resultCard;
      card.style.display = "block";
      var marcaLink = "";
      if (res.marcaRiconosciuta) {
        var found = DB.marche.find(function (m) { return m.nome.toLowerCase() === res.marcaRiconosciuta.toLowerCase(); });
        if (found) marcaLink = ' <a class="btn small" href="#/marca/' + esc(found.id) + '">Apri scheda ' + esc(found.nome) + '</a>';
      }
      var matches = res.modello
        ? analyzer.trovaModello(res.modello, DB.marche, res.marcaRiconosciuta, 5)
        : [];
      if ((!matches.length || matches[0].punteggio < 0.86) && res.testoCompleto) {
        var daTesto = analyzer.trovaModelloNelTesto(res.testoCompleto, DB.marche, res.marcaRiconosciuta, 5);
        if (daTesto.length) matches = daTesto;
      }
      // Hero: link diretto alla scheda marca se il modello è confermato (>= 86%).
      var best = matches[0] || null;
      var heroHtml = "";
      if (best && best.punteggio >= 0.86 && best.marca) {
        heroHtml = '<div class="result-hero">' +
          '<a href="#/marca/' + esc(best.marcaId) + '?tab=codici" class="result-hero-link">' +
          '<span class="result-hero-icon" aria-hidden="true">→</span>' +
          '<span class="result-hero-brand">' + esc(best.marca) + '</span>' +
          '<span class="result-hero-model">' + esc(best.nome) + '</span>' +
          '</a><p class="result-hero-note">Tocca per vedere codici errore e manuali.</p></div>';
      } else if (res.marcaRiconosciuta) {
        var foundBrand = DB.marche.find(function (m) { return m.nome.toLowerCase() === res.marcaRiconosciuta.toLowerCase(); });
        if (foundBrand) {
          heroHtml = '<div class="result-hero">' +
            '<a href="#/marca/' + esc(foundBrand.id) + '" class="result-hero-link">' +
            '<span class="result-hero-icon" aria-hidden="true">→</span>' +
            '<span class="result-hero-brand">' + esc(foundBrand.nome) + '</span>' +
            '<span class="result-hero-model">' + esc(res.modello || "marca") + '</span>' +
            '</a><p class="result-hero-note">Tocca per vedere tutti i modelli, codici e manuali.</p></div>';
        }
      }
      card.innerHTML = heroHtml +
        '<h3>Dati riconosciuti</h3>' +
        row("Marca", res.marcaRiconosciuta || "non rilevata") + marcaLink +
        row("Modello", res.modello) +
        row("Numero seriale", res.seriale) +
        row(res.potenzaDaCatalogo ? "Potenza nominale da catalogo" : "Potenza", res.potenzaKw ? res.potenzaKw + " kW" : "Non rilevata") +
        row(res.annoDaMatricola ? "Anno di costruzione da matricola" : "Anno di costruzione", res.anno ? res.anno + (res.annoStimato ? " (stima da verificare)" : "") : "Non rilevato") +
        ((matches.length || res.modello) ? modelMatchHtml(matches, res.marcaRiconosciuta) : "");
    }
    function row(k, v) {
      return '<div class="result-field"><span class="k">' + esc(k) + '</span><span class="v">' + esc(v || "—") + '</span></div>';
    }

    function analyzeText(text) {
      if (!text.trim()) { setStatus("Nessun testo da analizzare."); return null; }
      var res = analyzer.interpreta(text);
      showRaw(text);
      showResults(res);
      if (!res.marcaRiconosciuta && !res.modello && !res.seriale && !res.potenzaKw && !res.anno) {
        setStatus("Testo letto, ma nessun dato riconosciuto: controlla il testo qui sotto o inseriscilo a mano.");
      } else {
        setStatus("Analisi completata. Puoi correggere il testo e analizzarlo di nuovo.");
      }
      return res;
    }

    // Risposte del ponte Android: OCR nativo già eseguito sul telefono.
    window.carmScanStatus = function (msg) { setStatus(String(msg || "")); };
    window.carmScanText = function (text) {
      // In Android non usare active(): la fotocamera nativa non usa <video>.
      if (!active() && !isAndroid) {
        return;
      }
      var recognized = String(text || "").trim();
      if (!recognized) {
        window.carmScanError("Nessun testo rilevato. Riprova o usa il campo Testo manuale.");
        return;
      }
      var editPanel = document.getElementById("ocrEditPanel");
      var editTextarea = document.getElementById("ocrEditText");
      if (!editPanel) {
        console.error('[carmScanText] ocrEditPanel not found!');
        window.carmScanError("Elemento ocrEditPanel non trovato.");
        return;
      }
      if (!editTextarea) {
        console.error('[carmScanText] ocrEditText not found!');
        window.carmScanError("Elemento ocrEditText non trovato.");
        return;
      }
      editPanel.style.display = "block";
      editTextarea.value = recognized;
      try {
        analyzeText(recognized);
      } catch (e) {
        console.error('[carmScanText] Error in analyzeText:', e);
        window.carmScanError("Errore durante l'analisi: " + e.message);
      }
      resultCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    window.carmScanError = function (msg) {
      setStatus(String(msg || "Impossibile analizzare la foto. Riprova."));
    };

    // Analizza testo da OCR modificabile
    var analyzeOcrBtn = document.getElementById("analyzeOcrBtn");
    if (analyzeOcrBtn) {
      analyzeOcrBtn.addEventListener("click", function () {
        var text = document.getElementById("ocrEditText")?.value || "";
        if (!text.trim()) { setStatus("❌ Nessun testo da analizzare. Controlla il campo editor."); return; }
        analyzeText(text);
      });
    } else {
      console.error('[Scanner JS] analyzeOcrBtn not found!');
    }

    // Copia testo OCR modificato
    document.getElementById("copyOcrBtn")?.addEventListener("click", function () {
      var text = document.getElementById("ocrEditText")?.value || "";
      if (!text) return;
      navigator.clipboard.writeText(text).then(function () {
        var btn = document.getElementById("copyOcrBtn");
        if (btn) { btn.textContent = "Copiato ✓"; setTimeout(function () { btn.textContent = "Copia testo"; }, 1500); }
      }).catch(function () {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (_) {}
        document.body.removeChild(ta);
      });
    });

    // Analizza testo manuale (funziona anche offline)
    document.getElementById("analyzeManual").addEventListener("click", function () {
      analyzeText(document.getElementById("manualText").value);
    });

    // Avvio fotocamera
    document.getElementById("startCam").addEventListener("click", function () {
      if (isAndroid) {
        setStatus("Apertura fotocamera…");
        window.CarmAndroid.postMessage(JSON.stringify({ action: "scanCamera" }));
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setStatus("Fotocamera non disponibile in questo browser. Carica una foto o usa il testo manuale.");
        return;
      }
      if (startButton.disabled) return;
      startButton.disabled = true;
      navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false })
        .then(function (s) {
          if (!active()) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
          cameraStream = s;
          video.srcObject = s;
          video.style.display = "block";
          document.getElementById("ph").style.display = "none";
          document.getElementById("capture").disabled = false;
          setStatus("Fotocamera attiva. Inquadra la targhetta e premi Scansiona.");
        })
        .catch(function (err) {
          startButton.disabled = false;
          var name = err && err.name;
          if (name === "NotAllowedError" || name === "SecurityError") {
            setStatus("Permesso fotocamera negato. Puoi caricare una foto o usare il testo manuale.");
          } else if (name === "NotFoundError" || name === "OverconstrainedError") {
            setStatus("Nessuna fotocamera disponibile. Carica una foto o usa il testo manuale.");
          } else {
            setStatus("Fotocamera non avviata. Carica una foto o usa il testo manuale.");
          }
        });
    });

    // Galleria nativa (solo app Android)
    document.getElementById("pickGallery").addEventListener("click", function () {
      if (!isAndroid) return;
      setStatus("Apertura galleria…");
      window.CarmAndroid.postMessage(JSON.stringify({ action: "scanGallery" }));
    });

    function runOcr(imageSrc) {
      if (!active()) return;
      setStatus("Riconoscimento in corso…");
      ensureTesseract(function () {
        if (!active()) return;
        if (!tesseractReady) {
          setStatus("OCR non disponibile (nessuna connessione). Incolla il testo della targhetta nel riquadro manuale.");
          return;
        }
        Tesseract.recognize(imageSrc, "ita", { logger: function () {} })
          .then(function (r) {
            setStatus("Riconoscimento completato.");
            analyzeText(r.data.text || "");
          })
          .catch(function () {
            setStatus("Errore durante l'OCR. Riprova o usa il testo manuale.");
          });
      });
    }

    // Scansiona dal video (ridimensionato: OCR più rapido e più preciso)
    document.getElementById("capture").addEventListener("click", function () {
      var w = video.videoWidth, h = video.videoHeight;
      if (!w || !h) { setStatus("Nessun fotogramma disponibile."); return; }
      var scale = Math.min(1, 2000 / Math.max(w, h));
      var canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
      runOcr(canvas.toDataURL("image/jpeg", 0.92));
    });

    // Carica foto
    document.getElementById("file").addEventListener("change", function (e) {
      var f = e.target.files[0];
      if (!f) return;
      var img = new Image();
      var url = URL.createObjectURL(f);
      img.onload = function () {
        var canvas = document.createElement("canvas");
        var scale = Math.min(1, 2200 / Math.max(img.width, img.height));
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        runOcr(canvas.toDataURL("image/jpeg", 0.92));
      };
      img.onerror = function () { URL.revokeObjectURL(url); setStatus("Immagine non valida. Scegli un’altra foto."); };
      img.src = url;
    });

    // La fotocamera viene fermata dal listener globale sull'hashchange
    // (registrato una sola volta all'avvio).
  }

  /* ---------- Footer ---------- */
  function footerHtml() {
    return '<footer class="site-footer">' +
      '<div class="container footer-grid">' +
        '<div class="footer-brand">' +
          '<img class="brand-logo-foot" src="assets/logo.png" alt="iCarus Assist" width="44" height="44">' +
          '<div><b>iCarus Assist</b>' +
          '<p>Banca dati per tecnici, installatori e manutentori di caldaie murali e scaldacqua. I dati sono a scopo informativo e vanno sempre verificati sui manuali originali dei costruttori.</p></div>' +
        '</div>' +
        '<div class="footer-col"><h4>Esplora</h4>' +
          '<a href="#/marche">Marche</a>' +
          '<a href="#/codici">Codici errore</a>' +
          '<a href="#/guasti">Guasti comuni</a>' +
          '<a href="#/documenti">Documenti</a>' +
          '<a href="#/normative">Normative</a>' +
          '<a href="#/aggiornamenti">Novità e build</a>' +
        '</div>' +
        '<div class="footer-col"><h4>Strumenti</h4>' +
          '<a href="#/scanner">Scanner targhetta</a>' +
          '<a href="#/codici?q=pressione">Ricerca rapida</a>' +
          '<a href="#/marche">Tutte le marche</a>' +
        '</div>' +
      '</div>' +
      '<div class="container footer-bottom">' +
        '<span class="machine-translation-note">Traduzione automatica</span>' +
        '<span>' + DB.marche.length + ' marche · ' + DB.guasti.length + ' guasti comuni · interventi su apparecchi a gas solo da personale abilitato (DM 37/08) · loghi dei rispettivi proprietari</span>' +
        '<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '</div>' +
    '</footer>';
  }

  /* ---------- Visualizzatore PDF integrato ---------- */
  var PROXY_PDF_OK = null;
  (function probePdfProxy() {
    try {
      fetch("/api/pdf?url=about:blank", { method: "HEAD" }).then(function (r) {
        PROXY_PDF_OK = r.ok;
      }).catch(function () { PROXY_PDF_OK = false; });
    } catch (e) { PROXY_PDF_OK = false; }
  })();

  function openPdfViewer(url, title) {
    if (!url) return;
    if (window.CarmAndroid && window.CarmAndroid.postMessage) {
      window.CarmAndroid.postMessage(JSON.stringify({ action: "openPdf", url: url, title: window.CarusLanguage.translate(title || ""), language: window.CarusLanguage.current() }));
      return;
    }
    const language = window.CarusLanguage.current();
    if (language !== "it") {
      const viewer = "pdfjs/web/viewer.html?file=&lang=" + language + "&sourcePdf=" + encodeURIComponent(url) +
        "&sourceLang=" + (/\bEN\b/i.test(title || "") ? "en" : "it");
      window.open(viewer, "_blank", "noopener");
      return;
    }
    if (location.protocol === "file:") { window.open(url, "_blank", "noopener"); return; }
    var host = String(url).replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
    var usePdfjs = /(^|\.)boschhc-documents\.com$/.test(host);
    // Su hosting statico senza proxy /api/pdf: apri il PDF nella scheda del browser.
    if (!usePdfjs && PROXY_PDF_OK === false) { window.open(url, "_blank", "noopener"); return; }
    closePdfViewer();
    var wrap = document.createElement("div");
    wrap.className = "pdf-modal";
    wrap.id = "pdfModal";
    var frameSrc = usePdfjs
      ? "pdfjs/web/viewer.html?file=" + encodeURIComponent(url)
      : "pdfjs/web/viewer.html?file=" + encodeURIComponent("/api/pdf?url=" + encodeURIComponent(url));
    wrap.innerHTML =
      '<div class="pdf-modal-bar">' +
        '<div class="pdf-modal-title">' + esc(title || "Documento PDF") + '</div>' +
        '<div class="pdf-modal-actions">' +
          '<a class="btn small ghost" href="' + esc(url) + '" target="_blank" rel="noopener">Apri originale ↗</a>' +
          '<button type="button" class="pdf-modal-close" aria-label="Chiudi">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="pdf-modal-body">' +
        '<div class="pdf-spinner" id="pdfSpinner">Caricamento PDF…</div>' +
        '<iframe id="pdfFrame" title="Anteprima PDF" src="' + frameSrc + '"></iframe>' +
      '</div>' +
      '<div class="pdf-modal-foot">Usa la lente per cercare nel manuale e il numero di pagina per spostarti.</div>';
    document.body.appendChild(wrap);
    document.body.classList.add("pdf-open");
    var frame = wrap.querySelector("#pdfFrame");
    var spinner = wrap.querySelector("#pdfSpinner");
    frame.addEventListener("load", function () { if (spinner) spinner.style.display = "none"; });
    wrap.querySelector(".pdf-modal-close").addEventListener("click", closePdfViewer);
    wrap.addEventListener("click", function (e) { if (e.target === wrap) closePdfViewer(); });
    setTimeout(function () { if (spinner) spinner.style.display = "none"; }, 8000);
  }

  function closePdfViewer() {
    var m = document.getElementById("pdfModal");
    if (m) m.remove();
    document.body.classList.remove("pdf-open");
  }

  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePdfViewer(); });
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-pdf]");
    if (!btn) return;
    e.preventDefault();
    openPdfViewer(btn.getAttribute("data-pdf"), btn.getAttribute("data-pdf-title"));
  });

  // Tasto "Aggiorna": chiede al ponte nativo di verificare e scaricare la nuova release.
  document.addEventListener("click", function (e) {
    var btn = e.target.closest('[data-action="checkUpdate"]');
    if (!btn || !window.CarmAndroid || !window.CarmAndroid.postMessage) return;
    btn.disabled = true;
    try { window.CarmAndroid.postMessage(JSON.stringify({ action: "checkUpdate" })); } catch (err) { btn.disabled = false; }
  });

  // Su Android le pagine esterne si aprono nel browser/app di sistema.
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[target="_blank"]');
    if (!a) return;
    if (window.CarmAndroid && window.CarmAndroid.postMessage && /^https?:/i.test(a.href)) {
      e.preventDefault();
      window.CarmAndroid.postMessage(JSON.stringify({ action: "openExternal", url: a.href }));
    }
  });


  // Fotocamera dello scanner: stream condiviso e ferma con un listener unico,
  // invece di un listener nuovo ad ogni visita alla pagina scanner.
  var cameraStream = null;
  window.addEventListener("hashchange", function () {
    if (cameraStream) {
      cameraStream.getTracks().forEach(function (t) { t.stop(); });
      cameraStream = null;
    }
  });

  /* ---------- Avvio ---------- */
  window.addEventListener("hashchange", render);
  render();
})();
