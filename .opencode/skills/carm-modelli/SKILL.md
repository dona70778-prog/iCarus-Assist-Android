---
name: carm-modelli
description: "Ricerca e identifica modelli e varianti di apparecchi per Carm Assist, verifica caratteristiche ufficiali e integra la banca dati quando richiesto."
---

# carm-modelli

Segui AGENTS.md: backup esterno, UTF-8, fonti verificate, letture mirate. Individua i percorsi reali; non presumere che gli script del workspace originario siano presenti.

## Procedura
Confronta marca, modello completo, variante, potenza e combustibile con data.js ed extra-data.js. Se parti da una targhetta, separa testo letto, normalizzazione OCR e identificazione verificata.
Usa fonti ufficiali del costruttore e apri i documenti: un risultato di ricerca non prova il contenuto. Registra titolo, modello/variante, revisione o data se presenti, lingua, URL e pagina della prova. Segnala documenti non accessibili e dati non verificati.
Per Bosch usa boschhc-documents.com; i token pubblici possono scadere, quindi non fissarli nella skill. Accetta art1, art2, art20; scarta art4/art19. Preferisci italiano; indica la lingua nel titolo per gli altri documenti. Non estendere dati fra modelli simili senza una conferma nel manuale.

Non assimilare modelli con potenze o numeri diversi (24 non e 30). Non trasferire codici tra famiglie per somiglianza del nome. Ricava caratteristiche e compatibilita dai documenti relativi alla variante; lascia non verificati i campi mancanti.
Presenta modello canonico, eventuali alias documentati, caratteristiche con fonte, documenti disponibili e presenza nel catalogo. Se restano piu candidati, indica la differenza e chiedi solo il dato che risolve l'ambiguita.
Se e richiesta l'integrazione, conserva lo schema esistente e i riferimenti usati da app.js e analyzer.js; evita marche/modelli duplicati e verifica il riconoscimento senza introdurre associazioni numeriche scorrette.

## Modifiche autorizzate
Per test, changelog, sync e artefatti consulta docs/context/build.md dalla radice del progetto. Nessuna build per modifiche ai soli profili. Riporta controlli falliti o assenti.
