# Rilascio OTA iCarus Assist: procedura verificata

Ultima verifica: **10/12/2026**, release `v3.4.123+123` installata e avviata sul telefono.
Usare questo file per ogni nuova versione: contiene i valori fissi, i comandi esatti e gli errori già incontrati.

> **Regola fissa:** ogni aggiornamento release va sempre pubblicato su GitHub (push del sorgente + release con l'APK allegato). Una build solo locale o solo sul Desktop non è una release: il tasto "Aggiorna" dell'app legge solo GitHub.

## Come funziona

Il sito embedded chiede l'aggiornamento, l'app legge l'ultima release GitHub, scarica l'APK e apre l'installer Android.

```mermaid
flowchart LR
  A[Tasto Aggiorna nel sito] --> B[App: releases/latest]
  B --> C{Tag più nuovo?}
  C -- no --> D[Nessuna azione]
  C -- sì --> E[Download APK con barra]
  E --> F[Installer Android]
  F --> G[App aggiornata, dati intatti]
```

Codice: `lib/update_service.dart` (`owner`, `repoName`, `fetchLatestRelease`, `downloadApk`). Bridge nativo: `CarmAndroid`.

## Valori fissi

| Voce | Valore |
|---|---|
| Repo GitHub | `dona70778-prog/iCarus-Assist-Android` (pubblico, obbligatorio) |
| Endpoint letto dall'app | `https://api.github.com/repos/dona70778-prog/iCarus-Assist-Android/releases/latest` |
| Tag release | `v<versionName>+<versionCode>` es. `v3.4.124+124` |
| Nome asset APK | `iCarusAssist-Android-v<versionName>+<versionCode>.apk` (l'app prende il primo asset `.apk`) |
| Flutter | `C:\Users\dona7\OneDrive\Documenti\Flutter\flutter\bin\flutter.bat` (non è nel PATH) |
| adb | `%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe` |
| aapt | `%LOCALAPPDATA%\Android\Sdk\build-tools\36.0.0\aapt.exe` |
| Firma | keystore debug del PC (`CN=Android Debug`). Stessa chiave per tutte le versioni, altrimenti l'OTA non si installa sopra |
| gh CLI | non installata: le release si creano via API REST |

## Procedura

### 0. Controlli prima della build

1. `git status --short` deve essere vuoto. In particolare le icone `android/app/src/main/res/mipmap-*/` devono esistere: se risultano cancellate, `git checkout -- android/app/src/main/res`.
2. `android/app/src/main/AndroidManifest.xml` deve contenere, dentro `MainActivity`, sia l'azione sia la categoria:
   ```xml
   <intent-filter>
     <action android:name="android.intent.action.MAIN" />
     <category android:name="android.intent.category.LAUNCHER" />
   </intent-filter>
   ```
3. Alzare la versione in **due punti**: `pubspec.yaml` (`version: 3.4.X+Y`) e la prima voce di `versioni[]` in `assets/carm-assist/js/data.js`.
4. `node --check` sui JS modificati.

### 1. Build

```powershell
cd C:\Users\dona7\OneDrive\Desktop\carm_assist_android
$flutter = "C:\Users\dona7\OneDrive\Documenti\Flutter\flutter\bin\flutter.bat"
& $flutter clean
& $flutter build apk --release
```

Output atteso: `build\app\outputs\flutter-apk\app-release.apk` (~62 MB).
Nota: PowerShell può riportare `exit code 1` per un `NativeCommandError` dovuto all'output di avanzamento di Flutter su stderr. Controllare che nel log ci sia `assembleRelease` completata prima di considerarla fallita.

### 2. Verifica APK

```powershell
& "$env:LOCALAPPDATA\Android\Sdk\build-tools\36.0.0\aapt.exe" dump badging build\app\outputs\flutter-apk\app-release.apk |
  Select-String "versionName|versionCode|launchable-activity"
```

Attesi: `versionName='3.4.X'`, `versionCode='Y'` e **`launchable-activity` presente**. Se `launchable-activity` manca, l'app non avrà il pulsante "Apri": fermarsi e correggere il manifest.

### 3. Copia sul Desktop

```powershell
Copy-Item build\app\outputs\flutter-apk\app-release.apk `
  "C:\Users\dona7\OneDrive\Desktop\iCarusAssist-Android-v3.4.X+Y.apk" -Force
```

### 4. Commit e push

```powershell
git add -A
git commit -m "release: v3.4.X OTA update (<titolo>)"
git push github master
```

Le credenziali GitHub sono già in Windows Credential Manager; se il push chiede un token, usare un PAT e non scriverlo in nessun file.

### 5. Pubblicare la release

Il token viene letto dal Credential Manager e resta solo in memoria nella sessione PowerShell:

```powershell
$in  = "protocol=https`nhost=github.com`n`n"
$out = @($in | & "C:/Program Files/Git/ucrt64/libexec/git-core/git-credential-wincred.exe" get 2>$null)
$tok = (($out | Where-Object { $_ -like 'password=*' }) -replace '^password=','')
$h = @{ Authorization = "token $tok"; 'User-Agent' = 'OpenBot'; Accept = 'application/vnd.github+json' }

$tag = "v3.4.X+Y"
$apk = "C:\Users\dona7\OneDrive\Desktop\iCarusAssist-Android-$tag.apk"
$body = @{ tag_name = $tag; name = $tag; target_commitish = "master"; body = "Note della versione" } | ConvertTo-Json

$rel = Invoke-RestMethod -Method Post -Headers $h -ContentType "application/json" `
  -Uri "https://api.github.com/repos/dona70778-prog/iCarus-Assist-Android/releases" -Body $body

$name = [uri]::EscapeDataString("iCarusAssist-Android-$tag.apk")
Invoke-RestMethod -Method Post -Headers $h -ContentType "application/vnd.android.package-archive" `
  -Uri (($rel.upload_url -replace '\{.*$','') + "?name=$name") -InFile $apk
```

Se la release esiste già: `PATCH .../releases/tags/<tag>` per aggiornare il testo, oppure `DELETE .../releases/assets/<id>` e ricaricare l'APK.

### 6. Verifica end-to-end

```powershell
$api = "https://api.github.com/repos/dona70778-prog/iCarus-Assist-Android/releases/latest"
$j = Invoke-RestMethod -Headers @{ 'User-Agent' = 'OpenBot' } -Uri $api
$j.tag_name
$j.assets | Select-Object name, size, browser_download_url
```

Il tag deve essere quello nuovo e il download dell'asset deve rispondere `200` con la dimensione attesa. Questa è la stessa chiamata che fa l'app, senza login.

### 7. Prova sul telefono

```powershell
$adb = "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe"
& $adb install -r "C:\Users\dona7\OneDrive\Desktop\iCarusAssist-Android-v3.4.X+Y.apk"
& $adb shell am start -n it.carmassist.carm_assist/.MainActivity
& $adb shell dumpsys package it.carmassist.carm_assist | Select-String "versionName|versionCode"
```

Atteso: `Status: ok` all'avvio e versione corretta. Poi provare il tasto **Aggiorna** dalla versione precedente per confermare l'OTA.

## Errori già incontrati

| Sintomo | Causa | Rimedio |
|---|---|---|
| App installata ma nessun pulsante "Apri", icona che non apre | azione `android.intent.action.MAIN` rimossa dal manifest (v3.4.121/122) | ripristinare l'`intent-filter`, alzare versione, ripubblicare |
| Icone launcher mancanti / build strana | `mipmap-*/ic_launcher.png` cancellati nel working tree | `git checkout -- android/app/src/main/res` prima della build |
| `pdf.js` assente nel repo | `assets/carm-assist/pdfjs/build/` è escluso da git | normale: l'APK locale la include. Non committarla, non cancellarla in locale |
| OTA non trova aggiornamenti | repo inesistente/privato (404) o release "latest" non aggiornata | ricreare il repo pubblico, ricreare la release con tag più alto |
| Installazione OTA rifiutata | APK firmato con chiave diversa | usare sempre lo stesso keystore debug di questo PC, altrimenti disinstallare prima |
| `exit code 1` dopo la build | errore PowerShell sullo stderr di Flutter | verificare `assembleRelease` nel log |

## Riferimenti

- Versione e changelog: `pubspec.yaml`, `assets/carm-assist/js/data.js` (`versioni[]`)
- Build finita: `build\app\outputs\flutter-apk\app-release.apk`
- APK per l'utente: `C:\Users\dona7\OneDrive\Desktop\iCarusAssist-Android-v<versione>.apk`
- Casella di scambio Boss: `\\STEFANIA\OpenBotScambio\per-Boss` (scrivere solo con approvazione dell'utente)
