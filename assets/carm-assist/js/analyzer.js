/*
 * Analizzatore targhetta di costruzione / seriale (porting web di TarghettaAnalyzer).
 * Estrae marca, numero seriale, modello, potenza e anno da un testo OCR o digitato.
 * La marca restituita usa il nome canonico della banca dati (window.CARM_ASSIST),
 * così lo scanner può collegare direttamente la scheda della marca.
 */
(function () {
  "use strict";

  /*
   * [alias riconosciuto nel testo, nome canonico della banca dati].
   * Il matching avviene in ordine di lunghezza decrescente: gli alias
   * più lunghi (es. "hermann saunier duval") devono vincere sui corti
   * (es. "hermann") per non fermarsi alla prima parola.
   */
  var ALIAS_MARCHE = [
    ["hermann saunier duval", "Hermann Saunier Duval"],
    ["hermannsaunierduval", "Hermann Saunier Duval"],
    ["hermann saunierduval", "Hermann Saunier Duval"],
    ["hermann", "Hermann Saunier Duval"],
    ["saunier duval", "Saunier Duval"],
    ["saunierduval", "Saunier Duval"],
    ["saunier", "Saunier Duval"],
    ["buderus", "Buderus"],
    ["remeha", "Remeha"],
    ["pacific", "Pacific"],
    ["htw", "Pacific"],
    ["vaillant", "Vaillant"],
    ["wolf", "WOLF"],
    ["olimpia splendid", "Olimpia Splendid"],
    ["baxi", "Baxi"],
    ["immergas", "Immergas"],
    ["ariston", "Ariston"],
    ["beretta", "Beretta"],
    ["ferroli", "Ferroli"],
    ["junkers", "Junkers"],
    ["bosch", "Bosch"],
    ["viessmann", "Viessmann"],
    ["riello", "Riello"],
    ["lamborghini", "Lamborghini"],
    ["sylber", "Sylber"],
    ["chaffoteaux", "Chaffoteaux"],
    ["fondital", "Fondital"],
    ["radiant", "Radiant"],
    ["unical", "Unical"],
    ["italtherm", "Italtherm"],
    ["sime", "Sime"],
    ["cointra", "Cointra"],
    ["tesy", "Tesy"],
    ["cosmogas", "Cosmogas"],
    ["biasi", "Biasi"],
    ["savio", "Savio"],
    ["baltur", "Baltur"],
    ["bongioanni", "Bongioanni"],
    ["elco", "Elco"],
    ["westen", "Westen"],
    ["buderus", "Buderus"],
    ["elm leblanc", "ELM Leblanc"],
    ["elmleblanc", "ELM Leblanc"],
    ["leblanc", "ELM Leblanc"],
    ["de dietrich", "De Dietrich"],
    ["dedietrich", "De Dietrich"],
    ["de-dietrich", "De Dietrich"],
    ["remeha", "Remeha"],
    ["thermital", "Thermital"],
    ["geminox", "Geminox"],
    ["emmeti", "Emmeti"],
    ["rinnai", "Rinnai"],
    ["navien", "Navien"],
    ["ar-therm", "Ar-Therm"],
    ["artherm", "Ar-Therm"],
    ["ar therm", "Ar-Therm"]
  ];

  // Completa gli alias con tutte le marche della banca dati (data.js precede analyzer.js).
  var dbMarche = (window.CARM_ASSIST && window.CARM_ASSIST.marche) || [];
  dbMarche.forEach(function (m) {
    var nome = String(m.nome || "").trim();
    if (!nome) return;
    var basso = nome.toLowerCase();
    if (!ALIAS_MARCHE.some(function (a) { return a[0] === basso; })) {
      ALIAS_MARCHE.push([basso, nome]);
    }
  });

  function normalizza(s) {
    s = String(s || "").toLowerCase();
    if (s.normalize) s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return s.replace(/\+/g, " plus ").replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
  }
  function compatto(s) { return normalizza(s).replace(/[^a-z0-9]/g, ""); }
  function escapeRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  /* ---------- Confronto modello letto / modelli in banca dati ---------- */

  function tokenizzaModello(s) {
    var t = normalizza(s).replace(/[^a-z0-9]+/g, " ").trim();
    return t ? t.split(" ") : [];
  }

  /*
   * Chiave tollerante alle confusioni tipiche dell'OCR:
   * O/0, I-L/1, S/5, B/8, Z/2, G/6, Q/9, A/4, T/7.
   * Serve solo per confrontare i token, non per visualizzare il modello.
   */
  function canonicoToken(t) {
    return String(t || "").toLowerCase()
      .replace(/o/g, "0")
      .replace(/[il]/g, "1")
      .replace(/s/g, "5")
      .replace(/b/g, "8")
      .replace(/z/g, "2")
      .replace(/g/g, "6")
      .replace(/q/g, "9")
      .replace(/a/g, "4")
      .replace(/t/g, "7");
  }

  function isTokenNumerico(t) { return /^\d+$/.test(t); }

  /*
   * Confusioni fra lettere e cifre: O/0, I-L/1, S/5, B/8, Z/2, G/6, Q/9, A/4,
   * T/7. Servono per i numeri di serie, che sono quasi sempre solo cifre.
   */
  var CONFUSIONI_A_CIFRA = {
    o: "0", i: "1", l: "1", s: "5", b: "8", z: "2", g: "6", q: "9", a: "4", t: "7"
  };

  /*
   * Corregge un numero di serie letto dall'OCR. La conversione avviene solo se
   * il token è prevalentemente numerico: "12O4567" diventa "1204567", mentre
   * seriali davvero alfanumerici ("HD12345678", "AB123") restano intatti.
   */
  function correggiSeriale(tok) {
    var s = String(tok || "").toUpperCase();
    if (s.length < 5) return s;
    var cifre = 0, ambigue = 0, altre = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i).toLowerCase();
      if (/[0-9]/.test(c)) cifre++;
      else if (CONFUSIONI_A_CIFRA[c]) ambigue++;
      else if (/[a-z]/.test(c)) altre++;
    }
    if (!cifre || altre || ambigue > Math.max(1, Math.floor(cifre / 2))) return s;
    var out = "";
    for (var k = 0; k < s.length; k++) {
      var ch = s.charAt(k).toLowerCase();
      out += CONFUSIONI_A_CIFRA[ch] || ch;
    }
    return out;
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    var prev = new Array(n + 1), cur = new Array(n + 1);
    for (var j = 0; j <= n; j++) prev[j] = j;
    for (var i = 1; i <= m; i++) {
      cur[0] = i;
      for (var k = 1; k <= n; k++) {
        var costo = a.charAt(i - 1) === b.charAt(k - 1) ? 0 : 1;
        cur[k] = Math.min(cur[k - 1] + 1, prev[k] + 1, prev[k - 1] + costo);
      }
      var tmp = prev; prev = cur; cur = tmp;
    }
    return prev[n];
  }

  function similaritaToken(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;
    if (canonicoToken(a) === canonicoToken(b)) return 0.95;
    if (isTokenNumerico(a) || isTokenNumerico(b)) return 0;
    if (a.length >= 4 && b.length >= 4) {
      var d = levenshtein(a, b);
      var max = Math.max(a.length, b.length);
      if (d === 1) return 0.82;
      if (d === 2 && max >= 7) return 0.66;
    }
    return 0;
  }

  /*
   * Punteggio 0..1 tra il modello letto e un modello della banca dati.
   * I numeri (24, 30, 240/5-5…) pesano di più e devono coincidere: senza
   * questo controllo "Genus One 24" finirebbe su "Genus One 30".
   */
  function similaritaModello(letto, nomeDb) {
    var ta = tokenizzaModello(letto);
    var tb = tokenizzaModello(nomeDb);
    if (!ta.length || !tb.length) return 0;

    var numeriDb = [];
    tb.forEach(function (t) {
      var runs = t.match(/\d+/g) || [];
      runs.forEach(function (r) { numeriDb.push(r); });
    });
    var numeriLetto = [];
    ta.forEach(function (t) {
      var runs = t.match(/\d+/g) || [];
      runs.forEach(function (r) { numeriLetto.push(r); });
    });
    if (numeriDb.length) {
      var principale = numeriDb.slice().sort(function (a, b) { return b.length - a.length; })[0];
      var trovato = numeriLetto.some(function (r) {
        return r === principale || canonicoToken(r) === canonicoToken(principale);
      });
      // Recover OCR digits only against a whole numeric token in this candidate.
      // Keep at least one real digit and compare the entire token: 2A -> 24,
      // 23OO -> 2300, but never B2A/2AX -> 24 or arbitrary letter-only words.
      if (!trovato && tb.indexOf(principale) >= 0) {
        trovato = ta.some(function (t) {
          return /\d/.test(t) && canonicoToken(t) === principale;
        });
      }
      if (!trovato) return 0;
    }

    var usati = [];
    var punteggio = 0;
    var peso = 0;
    for (var i = 0; i < tb.length; i++) {
      var tokenDb = tb[i];
      var w = isTokenNumerico(tokenDb) ? 2.4 : 1;
      peso += w;
      var migliore = 0, indice = -1;
      for (var j = 0; j < ta.length; j++) {
        if (usati[j]) continue;
        var s = similaritaToken(ta[j], tokenDb);
        if (s > migliore) { migliore = s; indice = j; }
      }
      if (migliore >= 0.75 && indice >= 0) {
        usati[indice] = true;
        punteggio += w * migliore;
      }
    }

    // Penalizza le parole lette in più (es. "Luna" in "Luna Duo-tec 24"
    // non deve far sembrare perfetto il modello "Duo 24").
    var extra = 0;
    for (var k = 0; k < ta.length; k++) {
      if (!usati[k]) extra += (isTokenNumerico(ta[k]) ? 2.4 : 1) * 0.6;
    }

    var tokenScore = peso + extra ? punteggio / (peso + extra) : 0;
    var ca = compatto(letto), cb = compatto(nomeDb);
    var maxLen = Math.max(ca.length, cb.length, 1);
    var compactScore = 1 - levenshtein(ca, cb) / maxLen;
    var score = Math.max(tokenScore, compactScore * 0.96);
    if (ca === cb) score = 1;
    return score;
  }

  function modelloNome(mod) {
    return typeof mod === "string" ? mod : String((mod && mod.nome) || "");
  }

  /*
   * Cerca il modello letto nella banca dati. Restituisce i migliori
   * candidati con marca e dati del modello. `marcaPreferita` dà un piccolo
   * vantaggio alla marca già riconosciuta dalla targhetta.
   */
  function trovaModello(letto, marche, marcaPreferita, limite) {
    if (!letto || !marche || !marche.length) return [];
    var preferita = normalizza(marcaPreferita || "");
    var out = [];
    marche.forEach(function (m) {
      (m.modelli || []).forEach(function (mod) {
        var nome = modelloNome(mod);
        if (!nome) return;
        var score = similaritaModello(letto, nome);
        if (preferita && normalizza(m.nome) === preferita) score = Math.min(1, score + 0.04);
        if (score >= 0.75) {
          out.push({
            marca: m.nome,
            marcaId: m.id,
            nome: nome,
            modello: mod,
            punteggio: score
          });
        }
      });
    });
    out.sort(function (a, b) {
      return b.punteggio - a.punteggio || a.nome.length - b.nome.length;
    });
    var visti = {}, res = [];
    out.forEach(function (x) {
      var k = x.marcaId + "|" + x.nome.toLowerCase();
      if (!visti[k]) { visti[k] = 1; res.push(x); }
    });
    return res.slice(0, limite || 5);
  }

  /*
   * Ripiego: cerca il nome di un modello dentro tutto il testo OCR
   * (utile quando il parser non è riuscito a isolare la riga del modello).
   */
  function trovaModelloNelTesto(testo, marche, marcaPreferita, limite) {
    if (!testo || !marche || !marche.length) return [];
    var tc = compatto(testo);
    if (tc.length < 5) return [];
    var preferita = normalizza(marcaPreferita || "");
    var tcCanonico = null;
    var out = [];
    marche.forEach(function (m) {
      (m.modelli || []).forEach(function (mod) {
        var nome = modelloNome(mod);
        var nc = compatto(nome);
        if (!nome || nc.length < 6) return;
        // Prima il confronto esatto; poi, solo se il nome contiene cifre,
        // la forma canonica tollera O/0, I/1, S/5, B/8, Z/2, G/6, Q/9, A/4, T/7
        // ("GENUS 0NE 24" -> "GENUS ONE 24"). Le cifre devono comunque combaciare,
        // quindi il ripiego non inventa modelli.
        var esatto = tc.indexOf(nc) >= 0;
        if (!esatto) {
          if (!/\d/.test(nc)) return;
          if (tcCanonico === null) tcCanonico = canonicoToken(tc);
          if (tcCanonico.indexOf(canonicoToken(nc)) < 0) return;
        }
        var score = preferita && normalizza(m.nome) === preferita ? 0.96 : 0.92;
        if (!esatto) score -= 0.04;
        out.push({
          marca: m.nome,
          marcaId: m.id,
          nome: nome,
          modello: mod,
          punteggio: score
        });
      });
    });
    out.sort(function (a, b) {
      return b.punteggio - a.punteggio || b.nome.length - a.nome.length;
    });
    var visti = {}, res = [];
    out.forEach(function (x) {
      var k = x.marcaId + "|" + x.nome.toLowerCase();
      if (!visti[k]) { visti[k] = 1; res.push(x); }
    });
    return res.slice(0, limite || 5);
  }

  var MARCHE = [];
  var ALIAS_ORDINATI = [];
  ALIAS_MARCHE.forEach(function (a) {
    var nome = a[1];
    if (MARCHE.indexOf(nome) < 0) MARCHE.push(nome);
    var varianti = [[normalizza(a[0]), false]];
    var c = compatto(a[0]);
    if (c.length >= 4 && c !== varianti[0][0]) varianti.push([c, true]);
    varianti.forEach(function (v) {
      if (!v[0]) return;
      var dup = ALIAS_ORDINATI.some(function (x) { return x[0] === v[0] && x[1] === nome; });
      if (!dup) ALIAS_ORDINATI.push([v[0], nome, v[1]]);
    });
  });
  ALIAS_ORDINATI.sort(function (a, b) { return b[0].length - a[0].length; });

  var SERIALE = /\b(?:s\s*\/?\s*n|sn|serial(?:\s*(?:no|number|nr))?|seriale|matricola|matr\.?|n[.Â°Âº]|n\s*[:#])\s*[:.#-]?\s*([A-Z0-9][A-Z0-9./-]{4,24})/i;
  var SERIALE_FALLBACK = /\b([A-Z0-9]{3,}[-/][A-Z0-9\-/]{3,})\b/i;
  var POTENZA = /\b(\d{1,3}(?:[.,]\d{1,2})?)(?:\s*[-–—]\s*(\d{1,3}(?:[.,]\d{1,2})?))?\s*k\s*w\b/ig;
  var POTENZA_UTILE = /^(?:p\s*n(?:om|c)?\b|potenza (?:termica(?:\s+(?:utile|nominale|nom\.))?|utile|nominale)\b|(?:rated (?:heat )?)?output\b|puissance (?:utile|nominale)\b)/i;
  var PORTATA_TERMICA = /^(?:q\s*n(?:om|w)?\b|portata termica\b|heat input\b|débit calorifique\b)/i;
  var ETICHETTA_ANNO = /\b(?:fab(?=[.\s:])|fabbricat[oa]|costruit[oa]|anno(?:\s+(?:di\s+)?(?:costruzione|produzione|fabbricazione))?|produzione|data|año|(?:manufacture|manufacturing|production)\s+(?:year|date)|year(?:\s+of\s+(?:construction|manufacture|production))?|(?:mfg|mfd)\.?|manufactured|built|produced|data\s+(?:di\s+)?(?:costruzione|produzione|fabbricazione)|ann[ée]e(?:\s+de\s+fab(?:rication|ric\.?))?|date\s+de\s+fabrication|baujahr|herstelljahr)\b/i;
  var ETICHETTA_ANNO_FORTE = /\b(?:fabbricat[oa]|costruit[oa]|anno\s+(?:di\s+)?(?:costruzione|fabbricazione)|(?:manufacture|manufacturing|production)\s+(?:year|date)|year\s+of\s+(?:construction|manufacture|production)|(?:mfg|mfd|manufactured|built|produced|baujahr|herstelljahr))\b/i;
  var DATA_SU_RIGA_SEPARATA = /^(?:(?:0?[1-9]|[1-4]\d|5[0-3])\s*[/.-]\s*)?((?:19|20)\d{2})$/;
  var ETICHETTA_MESE_ANNO = /(?:(?:0?[1-9]|[12]\d|3[01])[/.-])?(19|20)\d{2}/g;
  var SEMIA_MATRICOLA = /(?:^|\D)(\d{2})(\d{2})(\d{2})(001001608[1245]|0010019940)\d{4,}(?!\d)/g;
  var ACLEIS_METANO = /\b7716[ \t]*705[ \t]*036\b/;
  var ACLEIS_MODELLO = /\bacleis\s+n\s+gvm\s*23(?:\s*[-–]?\s*3\s*h[n]?)?\b/i;
  var ACLEIS_RIGA_CODICI = /^[ \t]*((?:19|20)\d{2})(\d{2})[ \t]+\d{6}[ \t]+7716[ \t]*705[ \t]*036[ \t]*$/m;
  var MODELLO_CHIAVE = /^(?:modello|model|tipo|type)\s*[:.\-]?\s*(.+)$/i;
  var RIGHE_DA_SALTARE = /^(?:s\s*\/?\s*n|serial(?:e|\s*(?:no|number|nr))?|matricola|matr\.?|anno|year|data|potenza|power|pin|ce|ip|categoria|category|classe|class|cod(?:ice)?|code|p\.?\s*i\.?|p\.?\s*n\.?|part\s*(?:no|number)|rif\.?|art\.?)\b/i;
  var GENERICI = /^(?:caldaia|scaldacqua|murale|a gas|gas|acqua calda|solo riscaldamento|riscaldamento)$/i;

  function trovaMarca(testo) {
    var t = normalizza(testo);
    var tc = t.replace(/[^a-z0-9]/g, "");
    for (var i = 0; i < ALIAS_ORDINATI.length; i++) {
      var a = ALIAS_ORDINATI[i];
      var trovato = a[2] ? tc.indexOf(a[0]) >= 0 : t.indexOf(a[0]) >= 0;
      if (trovato) return { nome: a[1], alias: a[0] };
    }
    return trovaMarcaLocale(t);
  }

  /*
   * Ripiego per le lettere sbagliate dall'OCR nella marca ("B0SCH", "BOSSH",
   * "VAILANT"). Prima cerca la forma canonica (confusioni lettera/cifra),
   * poi tollera una o due lettere diverse sulle parole intere. Il ritorno ha
   * la stessa forma di trovaMarca, quindi `alias` resta utilizzabile per
   * togliere la marca dalla riga del modello.
   */
  function trovaMarcaLocale(t) {
    var tc = t.replace(/[^a-z0-9]/g, "");
    if (tc.length < 5) return null;
    var canonicoTesto = null;
    var migliore = null;
    function considera(alias, punteggio) {
      var chiave = String(alias[0]).replace(/[^a-z0-9]/g, "");
      if (chiave.length < 5) return;
      if (!migliore || punteggio > migliore.punteggio ||
          (punteggio === migliore.punteggio && chiave.length > migliore.chiave.length)) {
        migliore = { nome: alias[1], alias: alias[0], chiave: chiave, punteggio: punteggio };
      }
    }
    for (var i = 0; i < ALIAS_ORDINATI.length; i++) {
      var chiave = String(ALIAS_ORDINATI[i][0]).replace(/[^a-z0-9]/g, "");
      if (chiave.length < 5) continue;
      if (canonicoTesto === null) canonicoTesto = canonicoToken(tc);
      if (canonicoTesto.indexOf(canonicoToken(chiave)) >= 0) {
        considera(ALIAS_ORDINATI[i], 0.99);
      }
    }
    var parole = t.split(/[^a-z0-9]+/).filter(function (p) { return /[a-z]/.test(p); });
    for (var j = 0; j < ALIAS_ORDINATI.length; j++) {
      var alias = ALIAS_ORDINATI[j];
      var ac = String(alias[0]).replace(/[^a-z0-9]/g, "");
      if (ac.length < 5) continue;
      for (var k = 0; k < parole.length; k++) {
        var parola = parole[k];
        if (Math.abs(parola.length - ac.length) > 2) continue;
        var d = levenshtein(parola, ac);
        // Su 5 lettere una sola differenza è accettabile solo se la lettera
        // iniziale coincide ("BOSSH" -> "bosch"), per non confondere parole
        // comuni con marche corte.
        if (d === 1 && (ac.length >= 6 || parola.charAt(0) === ac.charAt(0))) considera(alias, 0.9);
        else if (d === 2 && ac.length >= 9) considera(alias, 0.82);
      }
    }
    return migliore ? { nome: migliore.nome, alias: migliore.alias } : null;
  }

  /*
   * Chiavi compatte di tutte le grafie note di una marca, usate per togliere
   * la marca dalla riga del modello anche quando l'OCR l'ha letta male.
   */
  function chiaviMarca(nomeMarca) {
    var n = normalizza(nomeMarca || "");
    var out = [];
    if (!n) return out;
    ALIAS_ORDINATI.forEach(function (a) {
      if (normalizza(a[1]) !== n) return;
      var k = String(a[0]).replace(/[^a-z0-9]/g, "");
      if (k.length >= 4 && out.indexOf(k) < 0) out.push(k);
    });
    return out;
  }

  function parolaPareMarca(parola, chiavi) {
    var p = String(parola || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    if (!p) return false;
    for (var i = 0; i < chiavi.length; i++) {
      var k = chiavi[i];
      if (p === k) return true;
      if (p.length !== k.length || p.length < 5) continue;
      if (canonicoToken(p) === canonicoToken(k)) return true;
      if (p.charAt(0) === k.charAt(0) && levenshtein(p, k) === 1) return true;
    }
    return false;
  }

  /*
   * Correzioni puntuali dei modelli noti in cui l'OCR sbaglia sempre le stesse
   * lettere. Oggi riguarda la famiglia Bosch Acleis: la targhetta riporta
   * "ACLEIS N GVM 23-3 HN", ma ML Kit legge "ACLRIS" e "NGY23"/"NGYM23".
   * Le sigle vengono ricomposte solo quando il contesto è riconoscibile; il
   * resto del testo resta com'è stato letto.
   */
  function correggiModello(s) {
    return String(s || "")
      .replace(/\bA[.\s]*C[.\s]*L[.\s]*[ER][.\s]*[I1L][.\s]*S\b/gi, "ACLEIS")
      .replace(/\bN[.\s]*G[.\s]*[VY][.\s]*M?[.\s]*2[.\s]*3\b/gi, "N GVM 23");
  }

  function pulisciModello(s) {
    s = String(s || "")
      .replace(/^[\s:;.,\-–—|/]+/, "")
      .replace(/[\s:;.,\-–—|/]+$/, "")
      .replace(/\s+/g, " ");
    if (s.length < 3 || s.length > 60) return null;
    if (!/[a-z]/i.test(s) || !/\d/.test(s)) return null;
    return s;
  }

  function estraiModello(righe, marca) {
    var candidati = [];
    for (var j = 0; j < righe.length; j++) {
      var riga = righe[j];
      if (riga.length < 3 || RIGHE_DA_SALTARE.test(riga)) continue;
      if (/\b(?:via|viale|piazza|strada|tel|fax|www|e-?mail)\b/i.test(riga)) continue;

      var esplicito = MODELLO_CHIAVE.exec(riga);
      if (esplicito) {
        var valore = pulisciModello(esplicito[1]);
        if (valore && !GENERICI.test(valore)) return correggiModello(valore);
        continue;
      }

      var senzaMarca = riga
        .replace(/\b\d{1,3}(?:[.,]\d{1,2})?\s*k\s*w\b/ig, " ")
        .replace(/\b\d{2,3}\s*(?:v|hz)\b/ig, " ")
        .replace(/\b\d+(?:[.,]\d+)?\s*(?:bar|mbar|mpa|kg|mm|cm|rpm|db)\b/ig, " ");
      if (marca && marca.alias) {
        var parole = marca.alias.split(/\s+/).filter(Boolean).map(escapeRe);
        if (parole.length) {
          senzaMarca = senzaMarca.replace(new RegExp(parole.join("[^A-Za-z0-9]+"), "i"), " ");
        }
      }
      // La marca può essere stata letta male ("B0SCH", "BOSSH"): togli comunque
      // le parole che le somigliano, così non finiscono nel campo modello.
      if (marca && marca.nome) {
        var chiavi = chiaviMarca(marca.nome);
        if (chiavi.length) {
          senzaMarca = senzaMarca.split(/[ \t]+/).filter(function (w) {
            return w && !parolaPareMarca(w, chiavi);
          }).join(" ");
        }
      }
      var modello = pulisciModello(senzaMarca);
      if (modello && !GENERICI.test(modello)) candidati.push(correggiModello(modello));
    }
    return candidati.length ? candidati[0] : null;
  }

  function leggiPotenza(righe) {
    var utili = new Set();
    var generiche = new Set();
    var unitaPrima = /\bk\s*w\s*\)?\s*[:=]?\s*((?:\d{1,3}(?:[.,]\d{1,2})?)(?:\s*[-–—]\s*\d{1,3}(?:[.,]\d{1,2})?)?)(?![\d.,])/ig;
    righe.forEach(function (riga, indice) {
      if (/^p\s*min\b/i.test(riga) || PORTATA_TERMICA.test(riga) || /^(?:q\s*(?:max|min|n\s*w)?\s*[:(\d]|modello\b|model\b)/i.test(riga)) return;
      var utile = POTENZA_UTILE.test(riga);
      var tabella = utile && /\b(\d{1,3}(?:[.,]\d{1,2})?)[ \t]+(\d{1,3}(?:[.,]\d{1,2})?)\s*k\s*w\b/i.exec(riga);
      if (tabella) {
        var estremi = [tabella[1], tabella[2]].map(function (n) { return Number(n.replace(",", ".")); });
        utili.add(Math.min.apply(null, estremi) + "–" + Math.max.apply(null, estremi));
        return;
      }
      var misure = Array.from(riga.matchAll(POTENZA));
      if (utile && !misure.length && /^\d/.test(righe[indice + 1] || "")) {
        misure = Array.from(righe[indice + 1].matchAll(POTENZA));
      }
      if (utile && !misure.length) {
        Array.from(riga.matchAll(unitaPrima)).forEach(function (misura) {
          utili.add(misura[1].replace(/,/g, ".").replace(/\s*[-–—]\s*/g, "–"));
        });
      }
      misure.forEach(function (misura) {
        var valore = misura[1].replace(",", ".");
        if (misura[2]) valore += "–" + misura[2].replace(",", ".");
        (utile ? utili : generiche).add(valore);
      });
    });
    var valori = utili.size ? utili : generiche;
    return valori.size === 1 ? Array.from(valori)[0] : null;
  }

  /*
   * Un anno può arrivare dall'OCR con una lettera al posto di una cifra
   * ("2O18", "20l9", "S019"). Il token viene accettato solo se ha almeno due
   * cifre reali e, dopo le confusioni note, forma un 19xx/20xx plausibile.
   */
  function annoDaQuattroCaratteri(tok) {
    var t = String(tok || "");
    if (t.length !== 4) return null;
    if (/^(?:19|20)\d{2}$/.test(t)) return t;
    if ((t.match(/\d/g) || []).length < 2) return null;
    var conv = "";
    for (var i = 0; i < t.length; i++) {
      var c = t.charAt(i).toLowerCase();
      conv += CONFUSIONI_A_CIFRA[c] || c;
    }
    return /^(?:19|20)\d{2}$/.test(conv) ? conv : null;
  }

  /*
   * Gestisce anni letti con sole due cifre ("23" â†’ 2023).
   * Accetta il token se, dopo le confusioni note, forma un 19xx/20xx plausibile
   * e l'anno non supera l'anno corrente.
   */
  function annoDueCifre(tok) {
    var t = String(tok || "");
    if (!/^\d{2}$/.test(t)) return null;
    var anno = 2000 + Number(t);
    var oggi = new Date().getFullYear();
    return anno <= oggi ? String(anno) : null;
  }

  function anniInRiga(s) {
    var out = [];
    // Token di 4 caratteri (già gestiti da annoDaQuattroCaratteri)
    var token4 = String(s || "").match(/\b[A-Za-z0-9]{4}\b/g) || [];
    token4.forEach(function (t) {
      var anno = annoDaQuattroCaratteri(t);
      if (anno) out.push(anno);
    });
    // Token di 2 sole cifre (es. "23", "67") â†’ anno stimato
    var token2 = String(s || "").match(/\b\d{2}\b/g) || [];
    token2.forEach(function (t) {
      // ignora se il token è la parte mese di una data (09/2016, 05.2019)
      if (new RegExp("\\b" + t + "[/.-]\\s*(?:19|20)\\d{2}\\b").test(s)) return;
      var anno = annoDueCifre(t);
      if (anno && !out.includes(anno)) out.push(anno);
    });
    return out;
  }

  function anniDaTarghetta(righe, marca, testo, oggi) {
    var anni = new Set();
    var forti = new Set();
    function aggiungi(anno, forte) {
      if (Number(anno) > oggi) return;
      anni.add(anno);
      if (forte) forti.add(anno);
    }
    righe.forEach(function (riga, i) {
      var etichetta = ETICHETTA_ANNO.exec(riga);
      if (!etichetta) return;
      var forte = ETICHETTA_ANNO_FORTE.test(etichetta[0]);
      var valori = anniInRiga(riga);
      // Cerca anche pattern mese/anno ovunque nella riga (es. "03/2019", "05.2019")
      var meseAnno = riga.match(ETICHETTA_MESE_ANNO);
      if (meseAnno) {
        meseAnno.forEach(function (m) {
          var annom = m.match(/((?:19|20)\d{2})/);
          if (annom && !valori.includes(annom[1])) valori.push(annom[1]);
        });
      }
      if (!valori.length) valori = anniInRiga(righe[i + 1] || "");
      if (!valori.length) valori = anniInRiga(righe[i - 1] || "");
      if (!valori.length) {
        var data = DATA_SU_RIGA_SEPARATA.exec(righe[i + 1] || "");
        if (data) valori = [data[1]];
      }
      valori.forEach(function (anno) { aggiungi(anno, forte); });
    });
    if (marca === "Unical") {
      var unical = /\b(?:s\s*\.?\s*n\s*[.Â°Âº]*|matricola)\s*[:#]?\s*[A-Z0-9]{6,20}[ \t]*\/[ \t]*((?:19|20)\d{2})\b/i.exec(testo);
      if (unical) aggiungi(unical[1], true);
    }
    if (marca === "Baltur" && /\bgenio\s+tecnic\s+ts\s*20b\b/i.test(testo)) {
      righe.forEach(function (riga) {
        var baltur = /^\d{7}\s+((?:19|20)\d{2})$/.exec(riga);
        if (baltur) aggiungi(baltur[1], true);
      });
    }
    return forti.size === 1 ? forti : anni;
  }

  function annoDaSerialeBosch(testo, oggi) {
    var etichettaBosch = /\b(?:bosch|junkers|leblanc)\b/i.test(testo);
    var axelis = /\bax[eé]lis\s+condens\b/i.test(testo) && /\b7716010240\b/.test(testo);
    if (!etichettaBosch && !axelis) return null;

    // Bosch Home Comfort, Serial Number Locations, 06/2023, p. 5.
    var formato = /\b\d{4}[ \t]*[-.][ \t]*(\d)(\d{2})[ \t]*[-.][ \t]*\d{6}[ \t]*[-.][ \t]*7\d{9}\b/g;
    var anni = new Set();
    for (var codice of testo.matchAll(formato)) {
      var cifra = Number(codice[1]);
      var mese = Number(codice[2]);
      var anno = null;
      if (mese >= 1 && mese <= 12 && cifra <= 3) anno = 2010 + cifra;
      else if (((mese >= 17 && mese <= 20) || (mese >= 53 && mese <= 60)) && cifra >= 4) anno = 2010 + cifra;
      else if ((mese >= 37 && mese <= 40) || (mese >= 73 && mese <= 80)) anno = 2020 + cifra;
      if (anno !== null && anno <= oggi) anni.add(String(anno));
    }

    // Formato storico con FD esplicito sulla serie e.l.m. leblanc GVM.
    if (/\bleblanc\b/i.test(testo) && /\bgvm\s*24\s*[-–]\s*1\s*\/\s*3\b/i.test(testo)) {
      var fd = /\b829\s+fd\s*(\d)(?:8[1-9]|9[0-2])\s+\d{5}\b/i.exec(testo);
      if (fd) anni.add(String(2000 + Number(fd[1])));
    }
    return anni.size === 1 ? Array.from(anni)[0] : null;
  }

  function annoDaCodiceJunkers(testo) {
    if (!/\bjunkers\b/i.test(testo) || !/\bwt\s*14\s*am\s*1\b/i.test(testo)) return null;
    // Junkers Kundendienst, Datumskennzahlen: 2000–2009 usano i mesi 81–92.
    var fd = /\bfd\s*[:.-]?\s*(\d)(8[1-9]|9[0-2])\b/i.exec(testo);
    if (!fd) return null;
    // Su questa targhetta il prefisso CE aiuta a distinguere i cicli FD.
    var ce = /\bce\s+(0\d)[ \t]*[-–][ \t]*0464\b/i.exec(testo);
    return ce && Number(ce[1]) === Number(fd[1]) ? String(2000 + Number(fd[1])) : null;
  }

  function annoDaMatricolaSemia(testo, marca) {
    if (marca !== "Saunier Duval" || !/\bsemia(?:fast)?\s+condens\b/i.test(testo)) return null;
    // Saunier Duval, manuale 0020234458_03, Â§Â§ 2.3 e 3.2.
    var oggi = new Date().getFullYear();
    var anni = new Set();
    Array.from(testo.matchAll(SEMIA_MATRICOLA)).forEach(function (m) {
      var anno = 2000 + Number(m[2]);
      var settimana = Number(m[3]);
      if (anno <= oggi && settimana >= 1 && settimana <= 53) anni.add(String(anno));
    });
    return anni.size === 1 ? Array.from(anni)[0] : null;
  }

  function interpreta(testo) {
    testo = String(testo || "").trim();
    var marca = trovaMarca(testo);
    var nomeMarca = marca ? marca.nome : null;

    var seriale = null;
    var mSeriale = SERIALE.exec(testo);
    if (mSeriale) seriale = mSeriale[1].replace(/[.,;:]+$/, "");
    else {
      var mFallback = SERIALE_FALLBACK.exec(testo);
      if (mFallback) seriale = mFallback[1];
    }
    // Le targhette hanno seriali quasi sempre numerici: recupera le cifre
    // lette come lettere simili (O/0, I/1, S/5, B/8, Z/2, G/6, Q/9, A/4, T/7).
    if (seriale) seriale = correggiSeriale(seriale);
    if (seriale && /^(?:19|20)\d{2}$/.test(seriale)) seriale = null;

    var righe = testo.split(/\r?\n/).map(function (r) { return r.trim(); }).filter(function (r) { return r.length >= 3; });
    var modello = estraiModello(righe, marca);

    // Bosch, catalogo "Passione per servizio e comfort", pp. 44–45.
    // Il confronto avviene sul testo con le sigle note già ricomposte, così
    // anche "ACLRIS N GY23" viene ricondotto alla famiglia Acleis.
    var testoModelli = correggiModello(testo);
    var acleis = ACLEIS_METANO.test(testo) || ACLEIS_MODELLO.test(testoModelli);
    var potenza = leggiPotenza(righe);
    var potenzaDaCatalogo = !potenza && acleis;
    if (potenzaDaCatalogo) potenza = "23";

    var oggi = new Date().getFullYear();
    var anni = anniDaTarghetta(righe, nomeMarca, testo, oggi);
    var anno = anni.size === 1 ? Array.from(anni)[0] : null;
    var annoDaMatricola = anni.size === 0 &&
      (annoDaMatricolaSemia(testo, nomeMarca) || annoDaSerialeBosch(testo, oggi) || annoDaCodiceJunkers(testo));
    if (annoDaMatricola) anno = annoDaMatricola;
    var annoStimato = false;
    if (anni.size === 0 && !anno && ACLEIS_MODELLO.test(testoModelli)) {
      // Il formato AAAASS è un'ipotesi per questa targhetta.
      var dataAcleis = ACLEIS_RIGA_CODICI.exec(testo);
      if (dataAcleis && Number(dataAcleis[2]) >= 1 && Number(dataAcleis[2]) <= 53) {
        anno = dataAcleis[1];
        annoStimato = true;
      }
    }

    // A single isolated year is useful only alongside an identified model.
    // Treat it as an estimate because the plate supplies no date label.
    // A single unambiguous year anywhere on the plate is useful only alongside
    // an identified model. It is an estimate because no date label applies.
    if (anni.size === 0 && !anno && nomeMarca && modello) {
      var fortiSenzaEtichetta = new Set(); // solo anni completi a 4 cifre
      var deboliSenzaEtichetta = new Set(); // candidati a 2 cifre e altri
      righe.forEach(function (riga) {
        if (/\b(?:via|viale|piazza|strada|tel|fax|www|e-?mail)\b/i.test(riga)) return;
        if (modello && riga.indexOf(modello.split(" ")[0]) >= 0) return;
        // le righe di potenza (NN kW) non sono anni
        if (/\bkW\b/i.test(riga)) return;
        // candidati forti: token a 4 caratteri che formano un anno plausibile
        var t4 = Array.from(riga.matchAll(/\b[A-Za-z0-9]{4}\b/g));
        t4.forEach(function (m) {
          var v = annoDaQuattroCaratteri(m[0]);
          if (v && Number(v) <= oggi) fortiSenzaEtichetta.add(v);
        });
        // candidati deboli: tutto ciò che anniInRiga estrae
        anniInRiga(riga).forEach(function (annoRiga) {
          if (Number(annoRiga) <= oggi) deboliSenzaEtichetta.add(annoRiga);
        });
      });
      // preferenza: un solo anno completo a 4 cifre vince su tutto il resto
      if (fortiSenzaEtichetta.size === 1) {
        anno = Array.from(fortiSenzaEtichetta)[0];
        annoStimato = true;
      } else if (deboliSenzaEtichetta.size === 1) {
        anno = Array.from(deboliSenzaEtichetta)[0];
        annoStimato = true;
      }
    }

    return {
      testoCompleto: testo,
      marcaRiconosciuta: nomeMarca,
      seriale: seriale,
      modello: modello,
      potenzaKw: potenza,
      potenzaDaCatalogo: potenzaDaCatalogo,
      anno: anno,
      annoStimato: annoStimato,
      annoDaMatricola: Boolean(annoDaMatricola)
    };
  }

  window.CarmAnalyzer = {
    interpreta: interpreta,
    trovaModello: trovaModello,
    trovaModelloNelTesto: trovaModelloNelTesto,
    marche: MARCHE
  };
})();

