# Fix compilazione `lib/pdf_ocr.dart` (punto 1)

Data: 01/12/2026 · Intervento minimale, sola compilazione, nessun cambio di logica OCR.

## Perché

`lib/pdf_ocr.dart` era nuovo (non tracciato) e non compilava:

1. `required this._recognize` usato come **parametro nominato**. In Dart i parametri
   nominati non possono iniziare con `_`: errore di compilazione in `PdfOcr` e in
   `DocumentOcr`.
2. `num.clamp()` restituisce `num`, non `double`: assegnarlo a `pageWidthPx` /
   `pageHeightPx` (dichiarate `double`) e sommarlo a `score` (double) era un errore
   di tipo.
3. Campo `_sharedRecognizer` dichiarato ma **mai assegnato**: `close()` era un
   no-op con un ramo morto. Rimosso; `close()` resta per compatibilità con
   `main.dart` (`pdfOcr.close()`), ora vuoto.

## File toccati

Solo `lib/pdf_ocr.dart` (da 477 a 470 righe). `lib/main.dart` **non** è stato
modificato: la chiamata esistente (`PdfOcr(recognize: recognizeFile, config: ...)`,
riga ~594) corrisponde già al costruttore corretto.

## Modifiche puntuali

| Righe (dopo la modifica) | Prima | Dopo |
|---|---|---|
| 60-65 | `PdfOcr({required this._recognize, this.config = ...});` | `PdfOcr({required Future<String> Function(String) recognize, this.config = ...}) : _recognize = recognize;` |
| 252-256 | `DocumentOcr({required this._recognize, this.maxVariants = 4});` | `DocumentOcr({required Future<String> Function(String) recognize, this.maxVariants = 4}) : _recognize = recognize;` |
| 141-146 | `.clamp(1, config.maxPageDimension.toDouble())` assegnato a `double` | stessa espressione + `.toDouble()` finale |
| 231 | `score += (text.length / 1000).clamp(0.0, 0.5);` | `... .clamp(0.0, 0.5).toDouble();` |
| 236 | `return score.clamp(0.0, 1.0);` | `return score.clamp(0.0, 1.0).toDouble();` |
| 1-7 | import `dart:async`, `plate_ocr.dart`, `google_mlkit_text_recognition` | rimossi: non più usati (il recognizer arriva come callback dal chiamante) |
| 239-241 | `close()` che leggeva `_sharedRecognizer` | `Future<void> close() async {}` con commento |

Nota: le righe 400-401 e 467 usano già `int.clamp(...).toInt()` / `round()`, quindi
erano corrette e sono rimaste invariate.

## Cosa resta da verificare con Flutter (altro PC)

1. `flutter pub get` (la dipendenza `pdf_render: ^1.4.0` è nuova in `pubspec.yaml`;
   `pubspec.lock` è già aggiornato a 1.4.12).
2. `flutter analyze lib/`: attesi 0 error. Possibili soli hint/warning:
   - `unnecessary_cast` su `pageImage.pixels.buffer as ByteBuffer` (riga ~161);
   - campi di `PdfOcrConfig` non usati (`parallelWorkers`, `minConfidence`) — sono
     configurazione pubblica, lasciati.
3. Verifica a runtime non coperta da analyze:
   - `pdf_render` restituisce pixel **RGBA**: l'immagine è costruita con
     `numChannels: 4, order: rgba` (righe ~160-168). Da confermare su un device con
     un PDF reale che il testo estratto non sia "sporco" (canali invertiti).
   - `page.width/height` sono in punti (72 dpi) e il rendering usa `dpi = 144`
     con tetto `maxPageDimension`: controllare che le pagine non risultino
     sfocate o enormi su PDF in formato A4/A3.

## Non toccato

- `assets/carm-assist/js/data.js` e `extra-data.js` (nessuna modifica).
- `lib/main.dart`, `lib/plate_ocr.dart`, build, pubblicazione.
- Il percorso OCR PDF resta **non cablato lato sito** (nessuna chiamata `ocrPdf`,
  nessuna funzione `carmPdfOcr*` in `assets/`): problema del punto 2, non di
  compilazione.
