---
name: carm-aggiornamenti
description: "Cerca aggiornamenti ufficiali di manuali, modelli e codici per la banca dati Carm Assist; applica le integrazioni quando richieste. Non e una skill per aggiornare dipendenze del portale."
---

# carm-aggiornamenti

Segui AGENTS.md: backup esterno, UTF-8, fonti verificate, letture mirate. Individua i percorsi reali; non presumere che gli script del workspace originario siano presenti.

## Procedura
Leggi le strutture effettive di carm-assist/js/data.js e carm-assist/js/extra-data.js e confronta il contenuto unito, non solo gli updates. Segui la marca o il modello richiesto; senza perimetro parti da Bosch ed ELM Leblanc e rendi esplicita la copertura.
Usa fonti ufficiali del costruttore e apri i documenti: un risultato di ricerca non prova il contenuto. Registra titolo, modello/variante, revisione o data se presenti, lingua, URL e pagina della prova. Segnala documenti non accessibili e dati non verificati.
Per Bosch usa boschhc-documents.com; i token pubblici possono scadere, quindi non fissarli nella skill. Accetta art1, art2, art20; scarta art4/art19. Preferisci italiano; indica la lingua nel titolo per gli altri documenti. Non estendere dati fra modelli simili senza una conferma nel manuale.

Confronta revisioni e contenuto dei manuali, non solo URL e titolo. Distingui nuove voci, estensioni e correzioni. Per ogni proposta indica fonte, prova e blocco da cambiare. Non inventare codici, cause o soluzioni.
Nel merge updates[] vince il primo codice: estendi il blocco gia presente in data.js o negli updates invece di aggiungere duplicati. Controlla lo schema prima di compilare campi o gravita; non dedurre informazioni assenti dai manuali.
Restituisci novita verificate, fonti, eventuali elementi non verificabili e, se richiesta, integrazione con risultati dei test. Se non trovi novita, specifica cosa hai controllato.

## Modifiche autorizzate
Per test, changelog, sync e artefatti consulta docs/context/build.md dalla radice del progetto. Nessuna build per modifiche ai soli profili. Riporta controlli falliti o assenti.
