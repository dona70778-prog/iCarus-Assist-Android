# Dettagli dati (consultare solo se pertinenti)

Note preesistenti: verificare percorsi e comportamento nel codice; eventuali nomi di build o dettagli discordanti non sono prova dello stato attuale.

## Regole dati (inderogabili)

- Codici errore SOLO da manuali ufficiali verificati. Mai inventare.
- Bosch: portali `boschhc-documents.com` (token pubblici, possono scadere). Doctype validi: `art1` montaggio/manutenzione, `art2` uso, `art20` installazione e uso; scartare `art4`/`art19`.
- Se un documento non è in italiano, segnalare la lingua nel titolo.
- Merge: `updates[]` in `extra-data.js` deduplica per codice (vince il primo). Per estendere un codice esistente modificare il blocco in `data.js` o il blocco `updates` già presente, senza duplicarlo.
- Apparecchi a batteria senza display (es. Therm 4000 T): se il manuale non ha codici, non aggiungerne.

