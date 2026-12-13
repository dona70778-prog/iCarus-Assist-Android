# iCarus Assist Android

**Italiano** · [English](README.en.md)

**iCarus Assist** è un’app Android in italiano per consultare codici di errore, manuali e riferimenti tecnici di caldaie, scaldacqua e alcune gamme di pompe di calore. Pensata per chi fa assistenza e manutenzione, parte da un’esigenza pratica: quando sul display compare un codice, trovare il suo significato per il modello esatto senza sfogliare il manuale sbagliato.

**[Apri iCarus Assist su iPhone](https://dona70778-prog.github.io/iCarus-Assist-Android/iphone/)** · In Safari scegli **Condividi → Aggiungi alla schermata Home**. Al primo avvio, apri «iPhone · installazione e offline» e attendi che il catalogo sia pronto anche senza rete. I PDF si aprono nel browser online; su iPhone puoi incollare il testo della targhetta, mentre lo scanner fotografico nativo resta nell'app Android.

**[Scarica l’APK per Android](https://github.com/dona70778-prog/iCarus-Assist-Android/releases/latest)** · [Cronologia dei rilasci](https://github.com/dona70778-prog/iCarus-Assist-Android/releases) · [Audit del catalogo](docs/catalogo-audit-2026-12-10.md)

**English overview.** iCarus Assist is an Android app for service technicians. Look up fault codes by brand and model, scan equipment nameplates on-device, and find manufacturer manuals for boilers, water heaters, and selected heat pumps. [Read the full English guide](README.en.md).

## Dentro l’app

| Home e ricerca | Scanner targhetta | Manuali tecnici |
| :---: | :---: | :---: |
| <img src="docs/schermate/home.png" width="220" alt="Home di iCarus Assist con la ricerca per codice e gli strumenti rapidi"> | <img src="docs/schermate/targhetta.png" width="220" alt="Scanner targhetta con guida e pulsanti Scatta foto e Galleria"> | <img src="docs/schermate/manuali.png" width="220" alt="Catalogo manuali con schede tecniche e link alle fonti ufficiali"> |

*Anteprime dell’interfaccia 3.4.127, senza foto di targhette reali.*

## Cosa puoi fare

| Funzione | Come si usa |
| --- | --- |
| **Ricerca per marca, modello e codice** | Parti dal nome del produttore o dal codice mostrato sul display. Quando il modello è noto, filtra per la variante esatta: lo stesso codice può avere significati diversi su apparecchi diversi. |
| **Scanner della targhetta** | Scatta una foto o scegline una dalla galleria. Il riconoscimento del testo cerca la sigla del modello sul dispositivo, senza inviare la foto a un servizio OCR. Confronta il risultato con la targhetta prima di usarlo per la ricerca. |
| **Manuali e schede tecniche** | Apri i PDF dal catalogo senza lasciare l’app. I documenti disponibili nella cache possono essere riaperti offline; il primo download di un PDF remoto richiede Internet. |
| **Guasti comuni, regolazioni e normative** | Consulta le schede disponibili, le regolazioni documentate per marca e modello e i riferimenti normativi raccolti nell’app. Per verificare applicabilità e aggiornamenti consulta le fonti originali. |
| **Aggiornamenti dall’app** | Il pulsante **Aggiorna** controlla GitHub Releases. Se c’è una versione più recente, scarica l’APK e apre l’installer Android, dove confermi l’installazione. |

Il **catalogo** e lo **scanner della targhetta** sono inclusi nell’app. La consultazione dei dati locali e il riconoscimento della targhetta funzionano senza connessione. I link esterni, gli aggiornamenti e i manuali non ancora scaricati richiedono Internet.

## Catalogo e fonti

Nella versione **3.4.125** il catalogo comprende **51 marche, 432 modelli e 2.784 voci di codice**. Le voci di codice possono includere varianti legittime per più gamme o modelli. Questi totali descrivono la copertura del catalogo, non il numero di voci già verificate su un manuale.

Gli aggiornamenti verificati riportano il produttore, il modello o la variante, il documento ufficiale e la pagina. L’[audit del catalogo](docs/catalogo-audit-2026-12-10.md) elenca le fonti controllate e le voci a cui manca ancora un abbinamento preciso o un riferimento. Se non trovi una corrispondenza esatta, verifica la sigla completa sul manuale del tuo apparecchio.

**Sicurezza:** il significato di un codice aiuta a orientarsi, ma da solo non identifica il guasto o il componente da sostituire. Per gli interventi segui le indicazioni del costruttore e rivolgiti a personale abilitato.

## Installazione su Android

1. Dal telefono, apri [l’ultima release su GitHub](https://github.com/dona70778-prog/iCarus-Assist-Android/releases/latest) e scarica il file `.apk` nella sezione **Assets**.
2. Apri il file scaricato e conferma l’installazione o l’aggiornamento. Se Android lo richiede, autorizza l’installazione da quella sorgente.
3. Se iCarus Assist è già installata e la firma coincide, installa sopra la versione esistente: **non disinstallarla prima**.

Per passare alla **3.4.125** da una versione in cui **Aggiorna** resta allo **0%**, scarica l’APK dal browser del telefono. La 3.4.125 corregge la barra di avanzamento e il passaggio dell’APK all’installer.

## Come è fatto il progetto

- **Flutter e Android:** il codice [Dart](lib/) ospita l’interfaccia in una WebView e gestisce fotocamera, PDF e aggiornamenti. Il bridge nativo apre l’installer Android.
- **Interfaccia e catalogo integrati:** [assets/carm-assist/](assets/carm-assist/) contiene HTML, CSS, JavaScript e banca dati. Questo repository è autonomo: non serve un sito esterno per consultare il catalogo.
- **OCR locale:** [ML Kit](lib/plate_ocr.dart) estrae il testo dalla targhetta; l’app prova ad associarlo ai modelli disponibili.
- **PDF:** il [lettore integrato](lib/pdf_viewer.dart) usa PDF.js e una cache su disco. Dove il server lo consente, il lettore può richiedere porzioni del documento.
- **Rilasci OTA:** il [servizio di aggiornamento](lib/update_service.dart) confronta la versione installata con l’ultima release pubblica. L’APK già compilato è disponibile in GitHub Releases.

Per lavorare sul catalogo, i file principali sono [data.js](assets/carm-assist/js/data.js) ed [extra-data.js](assets/carm-assist/js/extra-data.js). Dalla radice del progetto:

```sh
node tools/check_data.js
node --test test/regression.cjs
flutter test
```

La build richiede Flutter, l’SDK Android e gli asset locali dichiarati in [pubspec.yaml](pubspec.yaml), inclusi i file di distribuzione di PDF.js non tracciati da Git. Il checkout di manutenzione Windows usa [tools/build_release.ps1](tools/build_release.ps1); i passaggi e le verifiche di pubblicazione sono nella [guida al rilascio OTA](docs/RELEASE-OTA.md).

## Segnalare una correzione

Nelle [segnalazioni GitHub](https://github.com/dona70778-prog/iCarus-Assist-Android/issues) indica marca, modello completo, codice visualizzato e, se possibile, link e pagina del manuale ufficiale. Per un problema dell’app aggiungi versione di iCarus Assist, versione Android e passaggi per riprodurlo. Oscura numeri di serie e dati personali nelle foto o negli screenshot.
