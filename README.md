# iCarus Assist — Android

App Android standalone di **iCarus Assist**, basata su Flutter + WebView.

Incorpora il sito completo nella cartella `assets/carm-assist/` (dati, normative,
scanner, guasti e codici errore) e funziona **offline** per tutte le funzioni che
non richiedono Internet.

## Funzioni
- Tutte le 39 marche, 240 modelli e 758 codici errore.
- Loghi ufficiali delle marche nelle schede.
- Normative con riassunti e date.
- Scanner targhetta con fotocamera (OCR Tesseract da CDN, richiede Internet).
- PDF dei manuali aperti **dentro l'app** tramite visualizzatore Google Docs.
- Link esterni (siti costruttori, ricerche) aperti nel browser di sistema.
- Navigazione indietro con il tasto Android.

## Aggiornare il contenuto del sito
Dopo aver modificato `../carm-assist/`, ricopiare i file:

```powershell
$src = "..\carm-assist"
$dst = "assets\carm-assist"
Copy-Item "$src\index.html" "$dst\index.html" -Force
Copy-Item "$src\css\*" "$dst\css\" -Recurse -Force
Copy-Item "$src\js\*" "$dst\js\" -Recurse -Force
Copy-Item "$src\assets\*" "$dst\assets\" -Recurse -Force
```

## Build APK
Da `engine/`:

```bat
build_carm_apk.bat
```

Oppure manualmente:

```bat
set ANDROID_HOME=C:\Users\dona7\AppData\Local\Android\Sdk
set ANDROID_SDK_ROOT=%ANDROID_HOME%
set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.20.101-hotspot
set PATH=%JAVA_HOME%\bin;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\cmdline-tools\latest\bin;%PATH%

C:\Users\dona7\OneDrive\Documenti\Flutter\flutter\bin\flutter.bat pub get
C:\Users\dona7\OneDrive\Documenti\Flutter\flutter\bin\flutter.bat build apk --release
```

APK generato in:

```
build\app\outputs\flutter-apk\app-release.apk
```

e copiato in `engine/CarmAssist-android.apk`.

## Note
- Pacchetto: `it.carmassist.carm_assist`
- minSdk 24 · targetSdk 36
- Permessi: Internet, Fotocamera
- L’anteprima PDF integrata usa il visualizzatore Google Docs, quindi richiede
  connessione; in alternativa il pulsante in alto apre il PDF nel browser/app
  di sistema.
