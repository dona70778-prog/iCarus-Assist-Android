# Dettagli pdf (consultare solo se pertinenti)

Note preesistenti: verificare percorsi e comportamento nel codice; eventuali nomi di build o dettagli discordanti non sono prova dello stato attuale.

## Viewer PDF (architettura attuale)

- Aggiornamento v3.4.18: la schermata PDF è in `lib/pdf_viewer.dart`, separata da `main.dart`. Gestisce realmente `pdfFetch`/`pdfRange`, cache e messaggi `pdfRendered`/`pdfError`. `main.dart` gestisce `cacheQuery` per i badge.
- `pdf_document.dart` avvia il riscaldamento solo su `warm()` dopo la prima pagina, serializza le letture remote e attende la chiusura del writer prima di consegnare il file alla cache. La cache attuale riusa i file locali; non esegue HEAD di rivalidazione.
- `viewer.css` deve provenire dalla distribuzione ufficiale **3.11.174**: non copiare il sorgente master, che importa file assenti ed è incompatibile con questo HTML. Personalizzazioni isolate in `carm-reader.{js,css}`. Il motore resta alla versione già installata.
- Verifiche aggiuntive: `node tools/test_pdf_bridge.cjs`, `node --test carm_assist_android/test/regression.cjs`, `flutter test test/pdf_cache_test.dart`, `dart test/pdf_document_test.dart`. Rapporti dell'audit in `audit-20261108/`.

- Visualizzatore **classico ufficiale pdf.js 3.11.174** (`web/viewer.{html,js,css}` + `web/{cmaps,images,locale,standard_fonts}` + `build/{pdf.js,pdf.worker.js}`): barra strumenti, miniature, indice, zoom, ricerca nel documento.
- App Android: `main.dart` carica `assets/carm-assist/pdfjs/web/viewer.html`; canale `CarmAndroid`:
  `pdfjsStart(url)` → `{action:'pdfFetch',url}` → `PdfDocument` (cache su disco o richieste `Content-Range`, max 100 MB) → `pdfjsBridgeReady(length[, fromCache])` → `PDFDataRangeTransport` → `{action:'pdfRange',begin,end}` → `pdfjsBridgeRange(begin,end,offset,b64)` in messaggi da 64 KB; il riscaldamento parte su `pdfRendered`. Errori nativi mostrati con Riprova; errori JS inoltrati con `pdfError`.
- Web: `openPdfViewer` in `app.js` → `pdfjs/web/viewer.html?file=...` (il viewer ufficiale apre il parametro `file`); Bosch ha CORS aperto; altri host via proxy `/api/pdf` se disponibile, altrimenti nuova scheda.
- Cache PDF su disco (`lib/pdf_cache.dart`, cartella `pdf_cache/` nei documenti dell'app): i download completati sono salvati alla chiusura del lettore (limite LRU 300 MB, FNV-1a dell'URL come chiave, metadati `{length, etag, lastModified}`). Alla riapertura `pdfjsBridgeReady(length, true)` serve il file locale con badge offline. La rivalidazione HEAD non è implementata. `app.js` chiede lo stato con `{action:'cacheQuery',urls}` → `window.carmCacheResult(json)`.
- Patch obbligatorie sul viewer ufficiale: `defaultUrl` impostato a `""` (altrimenti apre il PDF di esempio mancante) e blocco ponte CARM in coda a `viewer.js`. Non aggiornare pdf.js senza adattare queste patch.
- `pubspec.yaml`: le voci directory includono solo i file diretti → ogni sottocartella (cmaps/images/locale/it/standard_fonts) va dichiarata esplicitamente.
- APK solo ARM: in `android/app/build.gradle.kts` il packaging esclude le librerie x86_64 (`packaging { jniLibs { excludes += setOf("**/x86_64/**") } }`, ~29 MB risparmiati: solo emulatori). Né `ndk.abiFilters` né gli split ABI filtrano i jniLibs precompilati degli AAR nell'APK universale. Gli emulatori x86_64 non potranno installare l'APK di release.

