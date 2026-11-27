---
name: carm-pdf
description: "Trova e verifica manuali PDF ufficiali di Carm Assist oppure diagnostica e corregge il viewer pdf.js, il ponte Android e la cache PDF."
---

# carm-pdf

Segui AGENTS.md: backup esterno, UTF-8, fonti verificate, letture mirate. Individua i percorsi reali; non presumere che gli script del workspace originario siano presenti.

## Ricerca di manuali
Usa fonti ufficiali del costruttore e apri i documenti: un risultato di ricerca non prova il contenuto. Registra titolo, modello/variante, revisione o data se presenti, lingua, URL e pagina della prova. Segnala documenti non accessibili e dati non verificati.
Per Bosch usa boschhc-documents.com; i token pubblici possono scadere, quindi non fissarli nella skill. Accetta art1, art2, art20; scarta art4/art19. Preferisci italiano; indica la lingua nel titolo per gli altri documenti. Non estendere dati fra modelli simili senza una conferma nel manuale.

Verifica che il collegamento restituisca un PDF del modello corretto, non una pagina di login. Per estrazioni/anteprime verifica gli strumenti disponibili; pdfjs-dist puo essere presente in %TEMP%/opencode/node_modules. Se la tabella e un'immagine, controllala visivamente: non trattare un OCR incerto come fonte verificata.

## Problemi del visualizzatore
Leggi app.js, pdfjs/web/viewer.js, lib/main.dart, lib/pdf_document.dart, lib/pdf_cache.dart e pubspec.yaml secondo il problema. Riproduci distinguendo web, Android, rete e cache.
Preserva pdf.js classico 3.11.174, defaultUrl vuoto e blocco CARM in coda a viewer.js. Il ponte e pdfjsStart -> pdfFetch -> pdfjsBridgeReady -> PDFDataRangeTransport -> pdfRange -> pdfjsBridgeRange; errori via pdfjsBridgeError. Conserva verifica Content-Range, limite 100 MB e dimensione dei messaggi verificata nel codice.
Non chiamare getPage su tutte le pagine in anticipo: annulla i benefici del caricamento a finestre. Sul web verifica parametro file, CORS effettivo e proxy /api/pdf soltanto se disponibile, con ripiego in nuova scheda.
Verifica cache LRU 300 MB, chiavi FNV-1a, impronta length/etag/lastModified, presenza o assenza della ri-validazione HEAD verificata nel codice e disponibilita offline. Controlla cacheQuery/carmCacheResult e badge. In pubspec.yaml ogni sottocartella asset deve essere dichiarata.
Per correzioni verifica il caso interessato (PDF grande, riapertura offline, errore di rete o invalidazione cache) e distingui prove su dispositivo da sola ispezione statica.

## Modifiche autorizzate
Per test, changelog, sync e artefatti consulta docs/context/build.md dalla radice del progetto. Nessuna build per modifiche ai soli profili. Riporta controlli falliti o assenti.
