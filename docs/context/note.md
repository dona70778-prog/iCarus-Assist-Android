# Dettagli note (consultare solo se pertinenti)

Note preesistenti: verificare percorsi e comportamento nel codice; eventuali nomi di build o dettagli discordanti non sono prova dello stato attuale.

## Trappole note

- Flutter asset stale: dopo cancellazioni/cambi di cartelle serve `flutter clean` (la build lo fa già).
- Viewer PDF: non scandire mai tutte le pagine in anticipo (es. per gli aspect ratio): ogni `getPage()` costringe pdf.js a scaricare le parti del file e riporta il problema del download completo. Gli aspetti si aggiornano al momento del render.
- Animazioni `.reveal`: usare `threshold: 0`. Con una soglia percentuale, un blocco più alto di ~12 volte il viewport (es. cronologia build o griglia marche) non la raggiunge all'apertura e resta a `opacity: 0` finché non si scorre: sembra "lento a caricarsi" ma è invisibile. `initReveal()` ha anche una rete di sicurezza a 900 ms.
- PowerShell: evitare apostrofi/accenti nelle stringhe di comando (encoding); per script complessi usare file `.ps1`/`.js`. NON riscrivere file UTF-8 con `Get-Content`/`Set-Content` senza `-Encoding`: si ricodificano male gli accenti (mojibake `Ã©`); per modifiche mirate usare l'edit tool o script Node che leggano e scrivano esplicitamente UTF-8.
- PDF grandi: l'installatore Condens 1200 W pesa ~65 MB; il limite nativo è 100 MB.
- Nessun repository git: per capire cosa è cambiato usare `LastWriteTime`.
- Le anteprime/estrazioni PDF richiedono `pdfjs-dist` in `%TEMP%\opencode\node_modules`.


## Cosa NON fare

- Non inventare o dedurre codici errore non stampati nei manuali.
- Non aggiornare dipendenze (Flutter, pdf.js) senza richiesta esplicita: solo segnalare.
- Non cancellare lavoro dell'utente; non riscrivere `data.js` in massa senza i test.
