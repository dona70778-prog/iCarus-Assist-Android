---
name: carm-guasti
description: "Ricerca codici errore e sintomi di guasto per modelli Carm Assist, verifica cause e rimedi nei manuali ufficiali e corregge i dati quando richiesto."
---

# carm-guasti

Segui AGENTS.md: backup esterno, UTF-8, fonti verificate, letture mirate. Individua i percorsi reali; non presumere che gli script del workspace originario siano presenti.

## Procedura
Identifica marca, modello/variante e codice esatto. Conserva zeri iniziali, lettere, sottocodici e differenza fra codice visualizzato e sintomo senza codice. Se l'identificazione e ambigua, non scegliere arbitrariamente una tabella.
Usa fonti ufficiali del costruttore e apri i documenti: un risultato di ricerca non prova il contenuto. Registra titolo, modello/variante, revisione o data se presenti, lingua, URL e pagina della prova. Segnala documenti non accessibili e dati non verificati.
Per Bosch usa boschhc-documents.com; i token pubblici possono scadere, quindi non fissarli nella skill. Accetta art1, art2, art20; scarta art4/art19. Preferisci italiano; indica la lingua nel titolo per gli altri documenti. Non estendere dati fra modelli simili senza una conferma nel manuale.

Cerca il codice nella tabella anomalie del manuale applicabile e nel catalogo locale. Riporta significato, cause e azioni soltanto se documentati, con pagina e URL. Distingui un elenco di cause possibili da una diagnosi accertata.
Per apparecchi senza display o senza tabella codici, descrivi i sintomi documentati senza creare codici. Non dedurre gravita o rimedi per riempire campi obbligatori: segnala la lacuna.
Distingui controlli utente previsti dal manuale e interventi riservati a tecnici qualificati. Non proporre bypass di protezioni o operazioni improvvisate su gas e parti elettriche.
Per integrazioni autorizzate, aggiorna il blocco esistente: updates[] deduplica per codice e vince il primo. Mantieni la fonte ufficiale e la corrispondenza esatta dei modelli.

## Modifiche autorizzate
Per test, changelog, sync e artefatti consulta docs/context/build.md dalla radice del progetto. Nessuna build per modifiche ai soli profili. Riporta controlli falliti o assenti.
