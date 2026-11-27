# ============================================================
# build_apk.ps1 — Installa Flutter (se manca) e lancia il build APK
# Progettato per: iCarusAssist Android v3.4.66
# Esecuzione:  powershell -ExecutionPolicy Bypass -File .\build_apk.ps1
# ============================================================

$ErrorActionPreference = 'Stop'

# --- 1. Percorsi noti ---
$FLUTTER_HOME   = 'C:\Users\dona7\OneDrive\Documenti\Flutter\flutter'
$ANDROID_SDK   = 'C:\Users\dona7\AppData\Local\Android\Sdk'
$JAVA_HOME     = 'C:\Program Files\Eclipse Adoptium\jdk-17.0.20.101-hotspot'
$PROJECT_DIR  = 'C:\Users\dona7\OneDrive\Desktop\Opencode\opencode-portal-main\engine\carm_assist_android'

# --- 2. Verifica / installa Flutter ---
if (Test-Path "$FLUTTER_HOME\bin\flutter.bat") {
    Write-Host "[OK] Flutter gia' presente in: $FLUTTER_HOME" -ForegroundColor Green
} else {
    Write-Host "[..] Flutter non trovato, scarico da GitHub..." -ForegroundColor Yellow
    $zipUrl = 'https://storage.googleapis.com/flutter_infra_release/stable/flutter_windows_3.32.0-stable.zip'
    $zipPath = "$env:TEMP\flutter_stable.zip"
    Write-Host "  Download: $zipUrl"
    Invoke-WebRequest -Uri $zipUrl -OutFile $zipPath -UseBasicParsing
    Expand-Archive -Path $zipPath -DestinationPath $FLUTTER_HOME -Force
    Remove-Item $zipPath -Force
    Write-Host "[OK] Flutter installato in: $FLUTTER_HOME" -ForegroundColor Green
}

# --- 3. Verifica Android SDK e JDK ---
if (-not (Test-Path "$ANDROID_SDK\platform-tools")) {
    throw "Android SDK non trovato in: $ANDROID_SDK"
}
if (-not (Test-Path "$JAVA_HOME\bin\java.exe")) {
    throw "JDK 17 non trovato in: $JAVA_HOME"
}

# --- 4. Variabili d'ambiente (solo per questa sessione) ---
$env:ANDROID_HOME   = $ANDROID_SDK
$env:ANDROID_SDK_ROOT = $ANDROID_SDK
$env:JAVA_HOME      = $JAVA_HOME
$env:LOCALAPPDATA   = 'C:\Users\dona7\AppData\Local'
# PUB_CACHE NON settare: Flutter la deduce da %LOCALAPPDATA%\pub-cache
$env:PATH          = "$JAVA_HOME\bin;$ANDROID_SDK\platform-tools;$ANDROID_SDK\cmdline-tools\latest\bin;" +
                     "$FLUTTER_HOME\bin\mingit\cmd;$FLUTTER_HOME\bin;$env:PATH"

# --- 5. Pulizia e build ---
Set-Location $PROJECT_DIR
Write-Host "" 
Write-Host "=== flutter clean ===" -ForegroundColor Cyan
& "$FLUTTER_HOME\bin\flutter.bat" clean

Write-Host "=== flutter pub get ===" -ForegroundColor Cyan
& "$FLUTTER_HOME\bin\flutter.bat" pub get

Write-Host "=== flutter build apk --release ===" -ForegroundColor Cyan
& "$FLUTTER_HOME\bin\flutter.bat" build apk --release

# --- 6. Risultato + copia su Desktop ---
$apk = Get-ChildItem -Path 'build\app\outputs\flutter-apk' -Filter '*.apk' | Select-Object -First 1
if (-not $apk) {
    throw "Build completato ma nessun .apk trovato in build/app/outputs/flutter-apk"
}
Write-Host "" 
Write-Host "[OK] APK generato: $($apk.FullName)" -ForegroundColor Green
Write-Host "     Peso: $([math]::Round($apk.Length/1MB,2)) MB" -ForegroundColor Green

# Versione da pubspec.yaml (es. 3.4.66+66 -> 3.4.66)
$pub = Get-Content "$PROJECT_DIR\pubspec.yaml" | Select-String '^version:\s*(.+)$' | ForEach-Object { $_.Matches[0].Groups[1].Value }
$ver = ($pub -split '\+')[0]
$desktop = 'C:\Users\dona7\OneDrive\Desktop'
$dest  = Join-Path $desktop "CarmAssist-Android-v${ver}.apk"
Copy-Item $apk.FullName $dest -Force
Write-Host "[OK] Copiato su Desktop: $dest" -ForegroundColor Green

Write-Host "" 
Write-Host "Fatto. Buon lavoro!" -ForegroundColor DarkGreen
