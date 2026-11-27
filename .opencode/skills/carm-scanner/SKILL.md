---
name: carm-scanner
description: "Diagnostica e corregge il riconoscimento targhette, la fotocamera e l'OCR offline Android o web di Carm Assist."
---

# carm-scanner

Segui AGENTS.md: backup esterno, UTF-8, fonti verificate, letture mirate. Individua i percorsi reali; non presumere che gli script del workspace originario siano presenti.

## Procedura
Leggi lib/scan_camera.dart, lib/main.dart, analyzer.js, app.js e tools/test_analyzer.js. Individua se il problema riguarda acquisizione, OCR, interpretazione o collegamento al catalogo.
Android usa scanCamera/scanGallery sul canale CarmAndroid e fotocamera interna; se inizializzazione fallisce, preserva useSystemCamera e image_picker. Conserva OCR offline multi-passaggio, elaborazione immagini in isolate e scelta del testo con _scorePlateText.
Non sostituire OCR nativo con getUserMedia su file:///android_asset o con un CDN. Il percorso web puo usare getUserMedia/Tesseract.js con ripiego su foto o inserimento manuale.
Preserva carmScanText, carmScanError e carmScanStatus, e i -dontwarn degli script ML Kit non inclusi per la release R8.
Nel confronto modelli gestisci O/0, I-L/1, S/5, B/8, Z/2, G/6, Q/9, A/4, T/7 senza far coincidere numeri diversi. Usa esempi reali o sintetici dichiarati, senza inventare modelli nel catalogo. Se correggi un bug, aggiungi un caso di regressione significativo al test analyzer.
Verifica link della scheda riconosciuta verso #/codici?marca=...&modello=... e #/marca/... ?tab=documenti (senza spazio nell'URL). Segnala se fotocamera e OCR nativo non sono stati provati su dispositivo.

## Modifiche autorizzate
Per test, changelog, sync e artefatti consulta docs/context/build.md dalla radice del progetto. Nessuna build per modifiche ai soli profili. Riporta controlli falliti o assenti.
