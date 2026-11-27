---
name: carm-release
description: "Verifica in sola lettura la completezza della release Carm Assist, inclusi changelog, sincronizzazione, APK e ZIP web, indicando i passaggi mancanti senza eseguire build."
---

# carm-release

Segui AGENTS.md: backup esterno, UTF-8, fonti verificate, letture mirate. Individua i percorsi reali; non presumere che gli script del workspace originario siano presenti.

## Verifica release in sola lettura
Non modificare, copiare, sincronizzare o costruire artefatti. Leggi gli script prima di lanciarli; esegui solo verifiche compatibili con la sola lettura.
Esegui test_merge.js, check_dedup.js, test_analyzer.js, verify_sync.ps1, verify_apk.ps1 e smoke_web.js se disponibili e applicabili. Controlla sintassi dei JS coinvolti e riporta output ed exit code.
Verifica che versioni[0] sia coerente con la modifica, non duplicata e di tipo nuovo|dati|modifica|correzione. Confronta il changelog sorgente con quello embedded e negli artefatti: una voce aggiunta dopo la build richiede rigenerazione.
Controlla flutter clean nella build ufficiale, tutte le sottocartelle pdf.js in pubspec.yaml, patch viewer e ponte, scanner OCR e packaging solo ARM. Non proporre un emulatore x86_64 per provare questo APK.
Confronta APK in engine e Desktop tramite hash. Per lo ZIP controlla index.html alla radice, contenuto del sito e corrispondenza ai sorgenti. Non assumere limiti dimensionali del vecchio viewer leggero; misura il contenuto reale.
Produci una tabella controllo/esito/prova e comandi mancanti, senza eseguirli. Se mancano dati o controlli bloccanti non passano, dichiara DA COMPLETARE; usa PRONTA soltanto per il perimetro effettivamente verificato, indicando separatamente eventuali prove su dispositivo assenti.
Per i comandi di ripristino segui il rito dell'AGENTS.md e prevedi il changelog prima della sincronizzazione/build, o una nuova build se e stato modificato dopo.

