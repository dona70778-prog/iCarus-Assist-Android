---
description: Verifica la release (sync, changelog, APK, ZIP web) e indica i comandi per completarla
agent: release-guard
subagent: true
---

Verifica che la release corrente di Carm Assist sia coerente e pronta: sincronizzazione sito → asset Android, test dati, changelog in `versioni[]`, APK sul Desktop (struttura e data), ZIP web e numeri del README.

Non modificare file e non lanciare build. Riporta una tabella `Controllo | Esito | Dettaglio`, l'elenco "Da fare prima di pubblicare" con i comandi esatti e l'esito finale PRONTA / DA COMPLETARE.
