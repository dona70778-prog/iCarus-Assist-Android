---
name: carm-audit
description: "Esegue un audit in sola lettura di Carm Assist su dati, JavaScript, sincronizzazione, PDF, scanner e artefatti; produce rilievi verificabili senza correggere o costruire."
---

# carm-audit

Segui AGENTS.md: backup esterno, UTF-8, fonti verificate, letture mirate. Individua i percorsi reali; non presumere che gli script del workspace originario siano presenti.

## Audit in sola lettura
Non modificare sorgenti, non sincronizzare, non lanciare build e non rigenerare archivi. Leggi gli script prima di eseguirli per conoscerne gli effetti; usa solo verifiche compatibili con questo perimetro.
Controlla sintassi JS, test_merge.js, check_dedup.js, test_analyzer.js, verify_sync.ps1, verify_apk.ps1 e smoke_web.js se applicabili. Non scaricare o aggiornare dipendenze per completare un audit.
Esamina fonti dei codici, conflitti updates[], duplicati, changelog versioni[0], tipi consentiti e filtri della pagina aggiornamenti. Per anomalie di caricamento controlla .reveal con threshold 0 e rete di sicurezza.
Verifica patch pdf.js (defaultUrl vuoto e ponte CARM), caricamento a range senza scansione preventiva di tutte le pagine, cache offline e dichiarazioni asset. Controlla scanner nativo, fallback fotocamera e corrispondenza numerica dei modelli.
Confronta sorgenti, copia embedded, APK e ZIP con contenuti/hash; LastWriteTime e solo un indizio. Non usare le vecchie dimensioni del viewer leggero come criterio per il viewer ufficiale attuale.
Riporta rilievi ordinati per impatto con file/linea, prova, effetto e correzione consigliata. Separa errori confermati, sospetti e controlli non eseguiti. Non affermare che un controllo statico prova il funzionamento su Android.

