# Dettagli build (consultare solo se pertinenti)

Note preesistenti: verificare percorsi e comportamento nel codice; eventuali nomi di build o dettagli discordanti non sono prova dello stato attuale.

## Build
- Flutter NON è in PATH: sta in `C:\Users\dona7\OneDrive\Documenti\Flutter\flutter`. Per comandi manuali usare il percorso assoluto (es. `& "C:\Users\dona7\OneDrive\Documenti\Flutter\flutter\bin\flutter.bat" test`).
- Build ufficiale: da `engine/` lanciare `cmd /c build_icarus_apk.bat`. Fa già `flutter clean` (obbligatorio contro asset stale) e copia l'APK sul Desktop come `iCarusAssist-Android-v{version}.apk` (versione letta da `pubspec.yaml`).
- La `build_apk.ps1` locale è un'alternativa non ufficiale (nome vecchio `CarmAssist-Android-...`): non usarla per le release.
- Il README cita flussi obsoleti (OCR "Tesseract da CDN", script `build_carm_assist.bat`, contatori 39/240/758): il reale è OCR offline ML Kit + `engine/build_icarus_apk.bat`. Non copiarlo alla cecità.
- Lo script fissa JDK 17 (Adoptium) in `C:\Program Files\Eclipse Adoptium\...`, SDK in `%LOCALAPPDATA%\Android\Sdk` e `PUB_CACHE=%LOCALAPPDATA%\.pub-cache`: se un build fallisce per ambiente, parta da lì.


## Gradle / release — non modificare senza motivo
- Release NON offuscata (`isMinifyEnabled = false`, `isShrinkResources = false` in `android/app/build.gradle.kts`): AGP 9 attiva R8 anche senza richiesta esplicita e l'offuscamento rinomina le classi ML Kit (es. `TextRecognizerOptions -> x31`) → ogni scansione fallisce a runtime con null-object reference. Non riattivare l'offuscamento senza regole keep testate su dispositivo.
- APK solo ARM: `packaging.jniLibs.excludes += setOf("**/x86_64/**")` (~29 MB risparmiati; gli split ABI non filtrano i jniLibs degli AAR). Gli emulatori x86_64 NON possono installarlo.
- La firma release usa le chiavi debug (`signingConfig = "debug"`): l'APK non è installabile su Play Store.


## Asset embedded
- `assets/carm-assist/` è la copia del sito: dopo modifiche in `../carm-assist/`, ricopiare i file (per `pdfjs/` tutta la cartella) e verificare con `powershell tools/verify_sync.ps1` (MD5 identici) prima di buildare.
- `pubspec.yaml` dichiara gli asset per sottocartella (es. `assets/carm-assist/pdfjs/web/cmaps/`): ogni nuova sottocartella va dichiarata esplicitamente, altrimenti la build la esclude e l'APK rompe a runtime senza errori di compilazione.


## Test
- Dart: `flutter test test/<file>.dart` (i file sono `pdf_cache_test.dart`, `pdf_document_test.dart`, `plate_ocr_test.dart`, più `regression.cjs` per il ponte). L'elenco completo dei controlli è in `../AGENTS.md`.

## Rito di ogni modifica (obbligatorio)

1. `node --check` sui JS modificati.
2. `node tools/test_merge.js`, `node tools/check_dedup.js` e `node tools/test_analyzer.js`.
3. Sincronizzare il sito in `carm_assist_android/assets/carm-assist/` (copia i file; per `pdfjs/` ricopiare l'intera cartella).
4. `powershell -ExecutionPolicy Bypass -File tools/verify_sync.ps1` → MD5 identici.
5. `cmd /c build_carm_apk.bat` (contiene già `flutter clean`: obbligatorio contro gli asset stale).
6. L'APK viene scritto direttamente dal build script sul Desktop con nome `CarmAssist-Android-v{version}.apk` (versione letta da pubspec.yaml).
7. `powershell -ExecutionPolicy Bypass -File tools/verify_apk.ps1` → pdfjs, ponte, scanner OCR, changelog.
8. Rigenerare `C:\Users\dona7\OneDrive\Desktop\CarmAssist-web.zip` dal contenuto di `carm-assist\*` e lanciare `node tools/smoke_web.js`.
9. Aggiungere in testa a `versioni[]` (`data.js`) la voce della build appena pubblicata, con tipo `nuovo|dati|modifica|correzione`.


## Changelog

- `versioni[0]` è la build più recente; niente build duplicate.
- Tipi ammessi: `nuovo`, `dati`, `modifica`, `correzione` (badge `tv-*` in `style.css`).
- La pagina `#/aggiornamenti` ha filtri per categoria con conteggi (`.agg-filtri`).

