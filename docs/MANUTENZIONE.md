# iCarus Assist Android — manutenzione e collaudo

Base pubblica verificata 24/12/2026: 3.4.129+129, commit `1590923`, package `it.carmassist.carm_assist`. Leggi prima [AGENTS.md](../AGENTS.md). Confronta sempre repo e feed effettivi; questa data non è una garanzia che la release sia ancora l'ultima.

## Mappa del progetto

| Lavoro | File di partenza |
| --- | --- |
| Home, menu, ricerca e viste | `assets/carm-assist/index.html`, `js/app.js`, `css/style.css`, `js/language.js` |
| Catalogo, fonti, interventi, versioni | `assets/carm-assist/js/data.js`, `js/extra-data.js` (righe verifiedCatalog con quinto campo Intervento) |
| WebView e passaggio dati Android/JS | `lib/main.dart`, canale `CarmAndroid` |
| Scanner targhetta / storia | `lib/plate_ocr.dart`, `lib/scan_camera.dart`, `lib/scan_history.dart`, `assets/carm-assist/js/analyzer.js` |
| PDF/cache/OCR PDF | `lib/pdf_viewer.dart`, `lib/pdf_document.dart`, `lib/pdf_cache.dart`, `lib/pdf_ocr.dart`, `assets/carm-assist/pdfjs/web/` |
| OTA e installazione | `lib/update_service.dart`, `lib/main.dart`, manifest e codice sotto `android/app/src/main/` |

Flutter/Dart e WebView autonoma; niente framework JS né passaggio npm. Kotlin/Gradle: AGP 9.1.1 necessario per Android SDK 37.0 ufficiale, wrapper 9.3.1, Kotlin 2.4.0, JBR Android Studio. Flutter 3.47.8 e Dart 3.13.7 erano la base di lavoro; verificare `flutter --version` sul computer effettivo. Non aggiornare dipendenze senza motivo.

PDF.js 3.11.174: `pdfjs/build/pdf.js` e `pdfjs/build/pdf.worker.js` sono presenti nel checkout Windows funzionante ma ignorati da Git. Verifica prima di eseguire il test PDF su un clone nuovo; registra esplicitamente le mancanze. Non sostituire il viewer stock o alterare il bridge. Mantieni rendering progressivo, Range e cache. OCR targhetta separato da OCR PDF. Non attivare minify/R8/shrink.

## Stato locale e build

Non assumere che `master` locale sia allineato al remoto. Sul PC fisso dopo le release 3.4.128/129 il checkout ha conservato cambi preesistenti; il ramo pubblico include anche la PWA iPhone. Non resettare il checkout; usare un worktree isolato dal ramo remoto per il commit della versione, soltanto dopo approvazione. Non trascinare file sperimentali, dati clienti, vecchi APK o backup. Il progetto non dipende da una cartella `engine`.

PowerShell dalla root effettiva:

```powershell
$flutter = Join-Path $env:USERPROFILE 'OneDrive\Documenti\Flutter\flutter\bin\flutter.bat'
# Su un altro PC, usare il Flutter realmente installato (Get-Command flutter).
& $flutter --version
& $flutter pub get --offline
node --check assets/carm-assist/js/data.js
node --check assets/carm-assist/js/extra-data.js
node --check assets/carm-assist/js/app.js
node tools/check_data.js
node --test test/regression.cjs test/interventi.cjs
& $flutter test --no-pub
& $flutter build apk --release --no-pub
```

Controllare l'esito di ciascun comando e fermarsi ai test bloccanti. Non usare `build_apk.ps1`: punta a un vecchio checkout. Non fare `flutter clean` indiscriminatamente; solo se necessario dopo aver verificato asset e build. Usare SDK 37.0 con AGP 9.1.1; il precedente 9.1.0 non risolveva target `android-37` sul PC. Su una macchina nuova valutare le dipendenze mancanti; non modificare l'app per aggirare un ambiente non pronto.

APK locale: `build/app/outputs/flutter-apk/app-release.apk`. Conservare il candidato con nome e hash distinto, non sovrascrivere le release vecchie. Verifica l'APK con aapt, apksigner e confronto tra asset incorporati e sorgente. I file in `release/` sono copie verificate di APK pubblici, non un backup di dati utente. Consulta [RELEASE-OTA.md](RELEASE-OTA.md) prima di pubblicare.

## Collaudo minimo del catalogo

- `node tools/check_data.js` verifica sintassi, esecuzione sandbox, conteggi, duplicati. `test/interventi.cjs` verifica soluzione pertinente e preserva casi campione. Registra eventuali varianti legittime: il 24/12 erano 247 gruppi, nessun duplicato identico; non appiattirli.
- Confrontare prima/dopo le tuple marca/modello/codice/descrizione/gravità/fonte e preservare le soluzioni esistenti non pertinenti. Testare almeno le nuove marche/loghi, ricerca per modello, tab PDF, spie e Intervento; viewport 390 e 1360 px; se possibile Galaxy reale senza toccare archivio.
- Le 35 prove automatiche e 5 ricerche 390/1360 px della 3.4.129 sono verificate sul PC. Non equivalgono a prova del telefono o validazione tecnica di ogni possibile guasto. Link ufficiale e pagina puntuale sono obbligatori; non dichiarare ogni fonte convalidata se non controllata.
