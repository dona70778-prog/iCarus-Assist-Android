---
description: Audit completo di Carm Assist: sintassi, dati, sync Android, ponte PDF, APK, Novità e aggiornamenti dipendenze (solo report)
agent: bug-hunter
subagent: true
---

Esegui l'audit completo del progetto Carm Assist partendo da `AGENTS.md`.

Usa gli script in `tools/` e controlla almeno: sintassi JS, merge e dedup dei dati, sincronizzazione sito → `carm_assist_android/assets/carm-assist/`, coerenza del ponte PDF tra `main.dart` e `pdfjs/web/viewer.js`, contenuto dell'APK sul Desktop, pagina Novità (filtri e categorie), link ufficiali (campione), pulizia codice e aggiornamenti delle dipendenze.

Riporta SOLO problemi reali con gravità (Bloccante/Alto/Medio/Basso), posizione `file:riga`, prova e correzione proposta. Non modificare alcun file e non lanciare build.
