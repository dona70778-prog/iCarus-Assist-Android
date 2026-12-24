# Rilascio OTA iCarus Assist Android

Ultimo rilascio controllato il 24/12/2026: [3.4.130+130](https://github.com/dona70778-prog/iCarus-Assist-Android/releases/tag/v3.4.130%2B130), commit `7529d1f`. Feed pubblico e download effettivo da `releases/latest` verificati; firmatario identico a 3.4.129. SHA-256 APK pubblico: `d25634e5a4ee7618867dfcf034fe708fe05cf6537adde709b6193ba974c3b860`. Installazione sul telefono non verificata in questa sessione.

## Come funziona

Il pulsante **Aggiorna** usa il ponte `CarmAndroid`. `lib/update_service.dart` consulta `https://api.github.com/repos/dona70778-prog/iCarus-Assist-Android/releases/latest`, legge tag e primo asset APK, scarica e consegna il pacchetto all'installer Android. Una bozza/prerelease non sostituisce la release stabile. APK locale non equivale a OTA.

## Procedura per la singola release esplicitamente approvata

1. Verificare checkout, eventuali modifiche concorrenti e branch remoto `github/master`; `pubspec.yaml` e prima voce di `versioni[]` in `assets/carm-assist/js/data.js` devono concordare e avere versionCode maggiore dell'ultimo pubblico. `tools/bump_version.js` modifica solo pubspec. Non fare bump per sola documentazione o preparazione dati non destinata a rilascio.
2. Collaudare come in [MANUTENZIONE.md](MANUTENZIONE.md). Controllare con `aapt dump badging` package `it.carmassist.carm_assist`, versionName, versionCode, attività avvio e ABI ARM. Con `apksigner verify --print-certs` confrontare il digest del certificato con l'ultima release ufficiale. Controllare gli asset incorporati byte per byte e SHA-256. Conservare candidato separato e hash.
3. Per non pubblicare file eterogenei, usare worktree pulito dal master remoto e copiare solo file pertinenti al candidato. Verificare diff e test, preservando PWA e documentazione remota. Non usare `git add -A`, reset o push forzato. Repository `dona70778-prog/iCarus-Assist-Android`, remoto `github`. GitHub autorizzato mediante sessione/gestore credenziali esistente; non esporre token o chiavi.
4. Creare release in bozza sul commit verificato con tag `v<versionName>+<versionCode>`. Allegare **un solo** APK ufficiale `iCarusAssist-Android-v<versionName>+<versionCode>.apk`. Note IT/EN con delta reale e limiti dei test. Verificare dimensione e digest GitHub uguali al file candidato prima di rendere stabile/latest. Se uno dei controlli fallisce, mantenere la bozza non pubblicata e riferire il blocco.
5. Interrogare il feed pubblico usato dall'app, accertare tag, asset e stato stabile; scaricare realmente l'APK HTTPS e ricontrollare SHA-256 con versione firmata. Solo a quel punto comunicare che Aggiorna può rilevarla. Conservare copia pubblica in `release/` e aggiungere il digest al manifesto `SHA256.txt` senza rimuovere i precedenti.
6. Separare le prove: aggiornamento/installazione fisica Galaxy, OCR e uso reale dei manuali restano collaudi distinti. Non disinstallare app in uso o cancellare archivio per aggirare errori; fermarsi su firma diversa. Le autorizzazioni ad una specifica versione non si estendono a versioni successive, iPhone, altri progetti o altri remoti.

Senza conferma di Dona lasciare solo candidato locale e report; non pubblicare nemmeno una bozza GitHub. Un aggiornamento solo documentale appartiene al repository, non richiede un APK nuovo, ma necessita comunque dell'autorizzazione al push prevista da AGENTS.md.
