# iCarus Assist

Sito web **statico** dedicato al mondo delle **caldaie murali** e degli **scaldacqua**
(a gas ed elettrici). È il porting web dell'app Android `carmassist` presente nella
stessa cartella di progetto.

## Caratteristiche

  (Vaillant, Baxi, Immergas, Ariston, Beretta, Cosmogas, Chaffoteaux, Riello,
  Biasi, Savio, Sylber, Bosch, Junkers, Baltur, Bongioanni, Elco, ELM Leblanc,
  Ferroli, Fondital, Hermann Saunier Duval, Italtherm, Lamborghini, Radiant,
  Saunier Duval, Unical, Viessmann, Sime, Cointra, Tesy, Ar-Therm, Westen,
  Buderus, De Dietrich, Remeha, Thermital, Geminox, Emmeti, Rinnai, Navien)
  con **363 modelli principali**, **inclusi gli scaldacqua a gas e i modelli storici**.
- **Navigazione rapida** con Home, Codici, Manuali, Scanner e Altro; su telefono
  la barra resta in basso. La pagina Altro raggruppa marche e modelli, pompe di
  calore, guasti comuni, normative e aggiornamenti.
- **Home compatta** con ricerca dei codici, quattro strumenti rapidi e collegamenti
  ai cataloghi, senza lunghi elenchi da scorrere.
- **Oltre 840 codici errore** documentati, con ricerca globale o per marca,
  filtro per modello, gravità (lieve / media / bloccante) e testo libero.
- **28 guasti comuni** trasversali con diagnosi, soluzione/riparazione e ricambi necessari.
- **Sezione «Novità»**: cronologia delle build e degli aggiornamenti applicati
  (nuove funzioni, dati, modifiche e correzioni). Ogni aggiornamento futuro va
  aggiunto in testa all'array `versioni` in `data.js` e compare automaticamente
  nella pagina `#/aggiornamenti` del sito e dell'app.
- **Loghi ufficiali delle 39 marche** nelle schede e nel dettaglio marca.
- **Normative e riferimenti** con menu a tendina per ambito e ricerca rapida
  per parola chiave (libretto, gas, condensa, Ecobonus, APE…). Ogni scheda
  include un **riassunto operativo** dei punti chiave, con **data di emanazione/edizione
  e di entrata in vigore**, consultabile senza aprire il web.
- **Documenti** rintracciabili dal web: link diretti ai PDF ufficiali in italiano
  (o in inglese quando la versione italiana non è disponibile), aperti nel
  **visualizzatore PDF integrato** del sito, con ricerca web di riserva.
- **Riconoscimento targhetta** tramite fotocamera o foto caricata, con estrazione
  di marca, modello, seriale, potenza e anno, oppure tramite testo incollato.
  Il modello letto viene confrontato con la banca dati (tollerando gli errori
  OCR più comuni) e collegato ai suoi codici errore e ai manuali della marca.
  Nell'app Android la foto si scatta con la **fotocamera interna guidata**
  (cornice, torcia, zoom; ripiego sulla fotocamera di sistema) e l'OCR multi-passaggio
  (ML Kit) gira **sul telefono, anche offline**; sul web si usa Tesseract.js.

## Avvio

Non richiede server né build. Basta aprire `index.html` con un browser:

- doppio clic su `index.html`, oppure
- `start index.html` da terminale.

Sul **web** la scansione tramite fotocamera e l'OCR richiedono una **connessione
internet** (Tesseract.js caricato da CDN). Nell'app Android l'OCR è locale e
funziona anche senza rete. Il resto del sito (banche dati, ricerca, guasti,
navigazione) funziona interamente offline, anche da chiavetta USB.

### Visualizzatore PDF integrato

I pulsanti "Apri PDF" si comportano così a seconda di come il sito è servito:

- **file://** (doppio clic su `index.html`): il PDF si apre in una nuova scheda
  del browser, direttamente dalla fonte ufficiale.
- **Servito dal portale Opencode** (`dashboard/server.mjs`, porta 3000): il PDF
  si apre nel **visualizzatore integrato** tramite il proxy `/api/pdf`, che
  aggira le restrizioni `X-Frame-Options` di molti siti dei costruttori.
- **Altri server statici** (es. GitHub Pages): apre comunque nel viewer
  con fallback al pulsante "Apri originale ↗" nella barra del visualizzatore.

Il visualizzatore integrato (`pdfjs/web/`) è quello **classico ufficiale di pdf.js**:
barra strumenti completa, miniature delle pagine, indice, zoom percentuale,
scorrimento continuo e **ricerca rapida** con la lente «Trova nel documento»
(evidenziazione di tutte le occorrenze e navigazione tra i risultati).
Nell'app Android il visualizzatore locale sostituisce quello di sistema: il PDF
resta sul server e viene letto **a intervalli** man mano che pdf.js li chiede
(protocollo Range: si aprono subito anche i manuali da 60 MB, senza aspettare il
download completo, con un pre-caricamento in background per lo scorrimento fluido),
quindi la ricerca funziona per **tutti** i manuali; sul web i
documenti `boschhc-documents.com` si aprono direttamente nel visualizzatore, gli
altri tramite il proxy `/api/pdf`.

Nell'app Android ogni manuale letto finisce nella **cache su disco**
(limite ~300 MB, i meno recenti si eliminano da soli): riaprendo lo stesso
manuale il file parte **subito, anche senza rete**, con il badge
«Disponibile offline» nel visualizzatore e accanto ai manuali negli elenchi.
Se il server pubblica una versione nuova, la copia salvata scade da sola.

## Struttura

```
carm-assist/
├── index.html            shell dell'app (carica JS/CSS)
├── css/style.css         stile e navigazione responsive
├── pdfjs/                visualizzatore PDF con ricerca integrata (pdf.js)
└── js/
    ├── extra-data.js     marche modelli/codici/documenti aggiuntivi
    ├── data.js           banca dati principale (marche/modelli/codici/guasti/documenti)
    ├── analyzer.js       analisi del testo targhetta (seriale/modello/potenza/anno)
    └── app.js            router, rendering, ricerca, scanner
```

## Versione Android

È disponibile una app Android standalone che incorpora questo sito:

- sorgente Flutter: `../carm_assist_android/`
- APK pronto: `../CarmAssist-android.apk`
- build: `../build_carm_apk.bat`

L'app funziona offline per dati, codici, normative, guasti e scanner targhetta
(fotocamera di sistema + OCR ML Kit sul telefono). I manuali PDF richiedono
Internet perché restano sui server dei costruttori e vengono letti a intervalli.

## Nota sui dati

I codici errore provengono dalla documentazione tecnica pubblica dei costruttori e
vanno **sempre verificati sul manuale dello specifico modello** prima dell'intervento.
Gli interventi su apparecchi a gas devono essere eseguiti da personale abilitato
ai sensi del **DM 37/08**.
