# Report Settimanale - iCarus Assist

**Data:** 2 dicembre 2026  
**Versione corrente:** 3.4.112+112

---

## Lavoro finito

- Analisi della struttura del progetto iCarus Assist in base a AGENTS.md
- Verifica sincrax dei file JavaScript con `node --check` - tutti 6 file OK
- Esecuzione di `node tools/check_data.js`: **51 marche / 428 modelli / 2604 codici**, 0 duplicati identici, 81 varianti legittime
- Esecuzione test regressione `node --test test/regression.cjs`: 6 pass, 3 fail (i 3 fallimenti sono per PDF.js mancante, non regressori di codice)
- Verifica della gestione errori `window.onerror` in assets/carm-assist/index.html
- Controllo coerenza versioni tra pubspec.yaml, data.js e file APK
- Conferma risoluzione issue PATH Node.js da parte del Boss

---

## Problemi aperti

- **Flutter/Dart/Java/Android SDK non installati localmente** - impossibile compilare APK in locale
- APK viene costruito su PC di Vile700 e posizionato nella cartella condivisa
- **3 test di regressione falliti** per dipendenza PDF.js mancante (non è un problema di codice)

---

## Prossimi passi

1. Preparare e inviare questo report settimanale al Boss
2. Eseguire la checklist di rilascio a 10 punti (non ancora avviata)
3. Continuare con eventuali aggiornamenti dati in base alle richieste

---

**Stato attuale:** Versioni coerenti, ambiente di test configurato, pronto per rilascio quando gli strumenti di build saranno disponibili.