<#
.SYNOPSIS
  Build di release unico per iCarus Assist: check dati -> clean -> build APK -> copia sul Desktop.

.DESCRIPTION
  Sostituisce i comandi sparsi. Legge la versione da pubspec.yaml, verifica l'APK
  con aapt (se disponibile) e lo copia come iCarusAssist-Android-v{version}.apk.
  Flutter NON e' in PATH: usa il percorso assoluto qui sotto.

.PARAMETER SkipChecks
  Salta node tools/check_data.js (sconsigliato).

.PARAMETER NoClean
  Salta flutter clean (piu' veloce, ma gli asset modificati possono restare stale).

.PARAMETER OutDir
  Cartella di destinazione dell'APK. Default: Desktop.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File tools\build_release.ps1

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File tools\build_release.ps1 -NoClean
#>
[CmdletBinding()]
param(
  [switch]$SkipChecks,
  [switch]$NoClean,
  [string]$OutDir = (Join-Path $env:USERPROFILE 'OneDrive\Desktop')
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

$flutter = 'C:\Users\dona7\OneDrive\Documenti\Flutter\flutter\bin\flutter.bat'
if (-not (Test-Path $flutter)) { throw "Flutter non trovato: $flutter" }

# --- Versione da pubspec.yaml ---
$pubspec = Join-Path $root 'pubspec.yaml'
$m = Select-String -Path $pubspec -Pattern '^version:\s*(\S+)\s*$' | Select-Object -First 1
if (-not $m) { throw 'Riga "version:" non trovata in pubspec.yaml.' }
$full = $m.Matches[0].Groups[1].Value.Trim()
$name = ($full -split '\+')[0]
$code = ''
if ($full -match '\+(\d+)') { $code = $Matches[1] }
Write-Host "== Versione: $full ==" -ForegroundColor Cyan

# --- Controlli pre-build ---
if (-not $SkipChecks) {
  Write-Host '== Check dati ==' -ForegroundColor Cyan
  & node (Join-Path $root 'tools\check_data.js')
  if ($LASTEXITCODE -ne 0) { throw 'check_data.js fallito: build annullata.' }
} else {
  Write-Host '== Check dati saltato (-SkipChecks) ==' -ForegroundColor Yellow
}

# --- Pulizia ---
if (-not $NoClean) {
  Write-Host '== flutter clean ==' -ForegroundColor Cyan
  & $flutter clean
  if ($LASTEXITCODE -ne 0) { throw 'flutter clean fallito.' }
}

# --- Build ---
Write-Host '== flutter build apk --release ==' -ForegroundColor Cyan
& $flutter build apk --release
if ($LASTEXITCODE -ne 0) { throw 'Build APK fallita.' }

$apk = Join-Path $root 'build\app\outputs\flutter-apk\app-release.apk'
if (-not (Test-Path $apk)) { throw "APK non trovato: $apk" }

# --- Copia output ---
if (-not (Test-Path $OutDir)) { New-Item -ItemType Directory -Path $OutDir | Out-Null }
$dest = Join-Path $OutDir "iCarusAssist-Android-v$name.apk"
Copy-Item -LiteralPath $apk -Destination $dest -Force
$mb = [math]::Round((Get-Item -LiteralPath $dest).Length / 1MB, 1)
Write-Host "== APK: $dest ($mb MB) ==" -ForegroundColor Green

# --- Verifica aapt (opzionale) ---
$buildTools = Join-Path $env:LOCALAPPDATA 'Android\Sdk\build-tools'
$aapt = $null
if (Test-Path $buildTools) {
  $aapt = Get-ChildItem $buildTools -Recurse -Filter aapt.exe -ErrorAction SilentlyContinue |
    Sort-Object FullName -Descending | Select-Object -First 1
}
if ($aapt) {
  $badging = & $aapt.FullName dump badging $dest 2>$null
  $pkg = $badging | Select-String 'package: name=' | Select-Object -First 1
  if ($pkg) {
    Write-Host $pkg.Line.Trim()
    if ($code -and $pkg.Line -notmatch "versionCode='$code'") {
      Write-Warning "versionCode dell'APK non coincide con pubspec (+$code)."
    }
    if ($pkg.Line -notmatch "versionName='$([regex]::Escape($name))'") {
      Write-Warning "versionName dell'APK non coincide con pubspec ($name)."
    }
  }
} else {
  Write-Host 'aapt non trovato: verifica manuale della versione consigliata.' -ForegroundColor Yellow
}
