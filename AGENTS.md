# Carm Assist Android — contesto essenziale

Wrapper Flutter + WebView. Codice nativo in `lib/`, sito embedded in `assets/carm-assist/` (dati, PDF.js, UI). Repo **git locale** (baseline `v3.4.106`): `git` NON è in PATH, usa `C:\Users\dona7\OneDrive\Documenti\Flutter\flutter\bin\mingit\cmd\git.exe`. `.gitignore` esclude `build/`, `*.apk`, `backups/`, dump/scratch: non forzare l'aggiunta di questi file.

## Questo workspace è autonomo (importante)
La cartella è una copia standalone, NON il workspace "engine" citato in `docs/context/*` e nel README.
Qui **mancano** `../carm-assist/`, `engine/`, `build_icarus_apk.bat`, `build_carm_apk.bat`, `tools/verify_sync.ps1`, `tools/verify_apk.ps1`, `tools/test_merge.js`, `tools/check_dedup.js`, `tools/test_analyzer.js`, `tools/smoke_web.js`.
Quei comandi nei doc appartengono al workspace originario: non dichiarare test/build passati senza eseguirli qui.
Conseguenza pratica: il sito si modifica **direttamente in `assets/carm-assist/`** (non c'è un sorgente `../carm-assist/` da sincronizzare).

## Build APK (comando verificato qui)
Script unico (consigliato):
```
powershell -ExecutionPolicy Bypass -File tools\build_release.ps1
```
Esegue: check dati → `flutter clean` → `flutter build apk --release` → copia sul Desktop come `iCarusAssist-Android-v{version}.apk` → verifica `versionCode`/`versionName` con aapt. Opzioni: `-SkipChecks`, `-NoClean`, `-OutDir <cartella>`.

Comando manuale equivalente (Flutter NON è in PATH, usa il percorso assoluto):
```
& "C:\Users\dona7\OneDrive\Documenti\Flutter\flutter\bin\flutter.bat" build apk --release
```
Output: `build\app\outputs\flutter-apk\app-release.apk` (~61 MB).
- Cambi asset/dati → esegui prima `flutter ... clean` (asset stale) poi build.
- **NON usare `build_apk.ps1`**: ha `$PROJECT_DIR` hardcoded verso `...\Opencode\opencode-portal-main\engine\...`, quindi builda il progetto sbagliato.
- `setup_flutter.bat` serve solo a `flutter doctor`.

## Rilascio (bump versione)
1. `node tools/bump_version.js` → patch+build+1 (`--minor`, `--major`, `--set X.Y.Z+B`, `--dry-run` disponibili). Aggiorna solo `pubspec.yaml`.
2. Aggiungi in **testa** a `versioni[]` (`data.js`) la voce con lo stesso `build` (es. `v3.4.107+107`) e tipo `nuovo|dati|modifica|correzione`. `currentBuild()` in `app.js` legge `versioni[0].build`: deve coincidere con `pubspec.yaml`.
3. `node tools/check_data.js` → `flutter clean` + build → copia l'APK sul Desktop come `iCarusAssist-Android-v{version}.apk`.
4. Commit (`git` bundled, non in PATH).
5. **Pubblicazione su GitHub obbligatoria per ogni release** (regola dell'utente): push di `master` su `github` e release con tag `v<version>+<build>` e l'APK allegato, altrimenti l'OTA resta indietro. Comandi e verifica in `docs/RELEASE-OTA.md`.

## Test esistenti
- Dart: `flutter test test/pdf_cache_test.dart` (idem `pdf_document_test.dart`, `plate_ocr_test.dart`).
- Ponte PDF: `node --test test/regression.cjs`.
- JS: dopo ogni modifica `node --check assets/carm-assist/js/<file>.js`; prima di ogni build `node tools/check_data.js` (sintassi di tutti i JS caricati + esecuzione sandbox contro ReferenceError/global undefined + conteggi e duplicati **classificati**: identici = da unire, varianti = legittime). `tools/test.js` è uno stub; gli altri `tools/*.js` sono script d'analisi, non suite di test.
- `node tools/report_duplicates.js [Bosch]` elenca i gruppi di codici ripetuti e li classifica IDENTICI/VARIANTI. `data.js` unisce a runtime solo gli IDENTICI (stessi descrizione/causa/soluzione/gravita/fonte, modelli fusi); le varianti restano separate.
- `assets/carm-assist/index.html` registra `window.onerror`/`unhandledrejection` con overlay `__carmShowFatal` ("Ricarica"): un errore JS mostra un avviso, non deve chiudere l'app.

## Mappa file chiave
- `lib/main.dart` — WebView, canale `CarmAndroid`, carica `assets/carm-assist/index.html`.
- `lib/pdf_viewer.dart` — schermata PDF, ponte `pdfFetch`/`pdfRange`, messaggi `pdfRendered`/`pdfError`.
- `lib/pdf_document.dart`, `lib/pdf_cache.dart` — fetch Range e cache disco (LRU ~300 MB).
- `lib/scan_camera.dart`, `lib/plate_ocr.dart`, `lib/scan_history.dart` — fotocamera guidata e OCR offline ML Kit.
- `assets/carm-assist/js/data.js` — banca dati principale + array `versioni` (changelog).
- `assets/carm-assist/js/extra-data.js` — `updates[]` aggiuntivi.
- `assets/carm-assist/js/app.js` — router, rendering, ricerca, scanner.
- `assets/carm-assist/js/analyzer.js` — interpretazione testo targhetta.

## Vincoli non negoziabili
- Release **non offuscata** (`isMinifyEnabled=false`, `isShrinkResources=false`): R8 rinomina le classi ML Kit e ogni scansione fallisce a runtime. Non riattivare l'offuscamento senza regole keep testate su device.
- APK **solo ARM** (x86_64 escluso): gli emulatori x86_64 non possono installarlo. Firma con chiavi debug: non pubblicabile su Play Store.
- Mantieni OCR offline ML Kit, pdf.js **3.11.174** e il ponte CARM. Non aggiornare dipendenze (Flutter, pdf.js) senza richiesta esplicita.
- `pubspec.yaml` dichiara gli asset **per sottocartella**: ogni nuova sottocartella sotto `assets/carm-assist/` va aggiunta esplicitamente, altrimenti la build la esclude e l'APK rompe a runtime senza errori di compilazione.
- Un errore JS nel sito embedded fa crashare la WebView/app: verifica `node --check` su `data.js`/`app.js` prima di buildare (variabili globali undefined = crash all'avvio).
- PDF: non scansionare mai tutte le pagine in anticipo; ogni `getPage()` forza il download e riproduce il bug del file completo. Gli aspect ratio si aggiornano al render.

## Dati e manuali
- Codici errore SOLO da manuali ufficiali verificati, con fonte (e pagina); mai inventare o dedurre.
- `updates[]` deduplica per codice: **vince il primo**. Estendi il blocco esistente, niente duplicati.
- Documenti non in italiano: indica la lingua nel titolo.
- Apparecchi senza display / manuali senza codici: non aggiungerne.

## Abitudini di lavoro
- Cerca prima file e simboli (rg), poi leggi solo blocchi pertinenti (~80 righe). Non leggere interi `data.js`/`extra-data.js` né bundle PDF.
- Rispetta `.ignore`/`opencode.json` per escludere `build/`, `_old/`, `_verify/`, `*.apk`, `*.log`, `*.bak`, `opencode-audit-*` dalle ricerche generiche (restano leggibili per percorso esplicito).
- Backup fuori dal progetto prima di modificare un file. Scrivi UTF-8.
- PowerShell: NON riscrivere UTF-8 con `Get-Content`/`Set-Content` senza `-Encoding` (mojibake `Ã©`). Usa l'edit tool o script Node con UTF-8 esplicito; evita apostrofi/accenti nelle stringhe di comando.
- Una modifica circoscritta alla volta; niente subagenti paralleli salvo richiesta. Riassumi esito, file cambiati, test eseguiti e prossimo passo.
- `/audit`, `/novita`, `/release` sono di sola lettura. Non cancellare lavoro dell'utente; non riscrivere `data.js` in massa senza test.

## Approfondimenti (leggi solo se pertinenti)
`docs/context/build.md`, `pdf.md`, `scanner.md`, `dati.md`, `note.md` (contengono regole utili ma anche riferimenti al workspace originario: verifica i percorsi).
