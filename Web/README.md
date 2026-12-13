# iCarus Assist for iPhone
Run `python Web/build_iphone.py` from the repository root with Python and Pillow after changes to the shared catalog. It generates `docs/iphone` from an explicit runtime allowlist. GitHub Pages serves `master:/docs`. Android source, signing, release number and OTA are not affected.

The catalogue works offline after the first connected launch. Manufacturer PDFs open in the browser online. The web edition analyzes pasted nameplate text offline and does not request the camera or load a remote OCR script. The existing native OCR remains in the Android app. Use Safari → Share → Add to Home Screen.
