# iCarus Assist Android

[Italiano](README.md) · **English**

**iCarus Assist** is an Italian-language Android app for looking up fault codes, manuals, and technical references for boilers, water heaters, and selected heat pump ranges. It is designed for service and maintenance work: when a code appears on the display, you can look up what it means for that exact model without searching through the wrong manual.

**[Open iCarus Assist on iPhone](https://dona70778-prog.github.io/iCarus-Assist-Android/iphone/)** · In Safari, choose **Share → Add to Home Screen**. On first launch, open “iPhone · installation and offline use” and wait for the offline catalogue. PDFs open in the browser online. On iPhone you can paste nameplate text; native photo scanning remains in the Android app.

**[Download the Android APK](https://github.com/dona70778-prog/iCarus-Assist-Android/releases/latest)** · [Release history](https://github.com/dona70778-prog/iCarus-Assist-Android/releases) · [Catalog audit (Italian)](docs/catalogo-audit-2026-12-10.md)

## A look inside the app

| Home and search | Nameplate scanner | Technical manuals |
| :---: | :---: | :---: |
| <img src="docs/schermate/home.png" width="220" alt="iCarus Assist home screen with fault-code search and shortcuts"> | <img src="docs/schermate/targhetta.png" width="220" alt="Nameplate scanner with framing guide and camera and gallery buttons"> | <img src="docs/schermate/manuali.png" width="220" alt="Manuals catalog with data sheets and links to official sources"> |

*Previews of the 3.4.127 interface in Italian, with no real nameplate photos.*

## What you can do

| Feature | How it works |
| --- | --- |
| **Look up faults by brand, model, and code** | Start with the manufacturer or the code shown on the display. If you know the model, filter by the exact variant: the same code can mean different things on different appliances. |
| **Scan the appliance nameplate** | Take a photo or choose one from your gallery. On-device text recognition looks for the model designation without sending the photo to an OCR service. Check the result against the nameplate before using it to search. |
| **Open manuals and technical data sheets** | Read PDFs from the catalog without leaving the app. Cached documents can be reopened offline; the first download of a remote PDF requires an internet connection. |
| **Consult common faults, settings, and regulations** | Browse fault guides, documented settings by brand and model, and regulatory references. Check the original sources for applicability and updates. |
| **Update from within the app** | The **Aggiorna** (Update) button checks GitHub Releases. If a newer version is available, the app downloads the APK and opens the Android installer for you to confirm. |

The **catalog** and **nameplate scanner** are built into the app. Looking up local data and recognizing nameplate text work offline. External links, updates, and manuals that have not yet been downloaded require an internet connection.

## Catalog and sources

In **version 3.4.125**, the catalog contains **51 brands, 432 models, and 2,784 fault-code entries**. Some codes have separate entries for different product ranges or models. These figures describe the size of the catalog, not how many entries have already been checked against a manual.

Verified updates identify the manufacturer, exact model or variant, official document, and page. The [catalog audit (Italian)](docs/catalogo-audit-2026-12-10.md) lists the sources checked and the entries that still lack an exact model match or a reference. If you cannot find an exact match, check the full model designation against your appliance’s manual.

**Safety:** a fault code is a starting point. On its own, it does not identify the underlying fault or tell you which part to replace. Follow the manufacturer’s instructions and use a qualified technician for servicing.

## Install on Android

1. On your phone, open the [latest GitHub release](https://github.com/dona70778-prog/iCarus-Assist-Android/releases/latest) and download the `.apk` file under **Assets**.
2. Open the downloaded file and confirm the installation or update. If Android asks, allow installation from that source.
3. If iCarus Assist is already installed and the signatures match, install over the existing version. **Do not uninstall it first.**

If you are upgrading to **3.4.125** from a version where **Aggiorna** stays at **0%**, download the APK using your phone’s browser. Version 3.4.125 fixes the progress bar and the handoff to the Android installer.

## Project structure

- **Flutter and Android:** the [Dart code](lib/) hosts the interface in a WebView and handles the camera, PDFs, and updates. The native bridge opens the Android installer.
- **Bundled interface and catalog:** [assets/carm-assist/](assets/carm-assist/) contains the HTML, CSS, JavaScript, and data. The catalog does not depend on an external website.
- **On-device OCR:** [ML Kit](lib/plate_ocr.dart) extracts text from the nameplate, and the app attempts to match it to the models in the catalog.
- **PDFs:** the [built-in viewer](lib/pdf_viewer.dart) uses PDF.js and a disk cache. Where the server supports it, the viewer can request parts of a document instead of fetching it all at once.
- **Over-the-air releases:** the [update service](lib/update_service.dart) compares the installed version with the latest public release. The compiled APK is available on GitHub Releases.

The main catalog files are [data.js](assets/carm-assist/js/data.js) and [extra-data.js](assets/carm-assist/js/extra-data.js). Run these checks from the repository root:

```sh
node tools/check_data.js
node --test test/regression.cjs
flutter test
```

Building requires Flutter, the Android SDK, and the local assets declared in [pubspec.yaml](pubspec.yaml), including the PDF.js distribution files that are not tracked in Git. The Windows maintenance checkout uses [tools/build_release.ps1](tools/build_release.ps1); the [OTA release guide (Italian)](docs/RELEASE-OTA.md) covers the publishing and verification steps.

## Report a correction

In [GitHub Issues](https://github.com/dona70778-prog/iCarus-Assist-Android/issues), include the brand, full model designation, fault code as displayed, and, if possible, a link to the relevant page in the official manual. For an app bug, add the iCarus Assist version, Android version, and steps to reproduce it. Cover serial numbers and personal information in photos or screenshots.
