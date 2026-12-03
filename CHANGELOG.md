# Changelog

## v3.4.114 (2026-12-03)

### Fix de datos
- **Olimpia Splendid**: Se separó el bloque mixto en tres llamadas `updates.push()` independientes (Olimpia, De Dietrich, Rinnai) para evitar contaminación de marcas. Sin pérdidas de codigos — 694 codigos preservados.

### Mejoras OCR (Jack)
- Limpieza de `lib/pdf_ocr.dart`: se removieron imports no usados (`dart:typed_data`, `plate_ocr`), type narrowing corregido (`endPage!`→`endPage`), cast `as ByteBuffer` removido, catch vacío comentado.

### Build
- Lint fix en `lib/main.dart`: `localPdfPath!` → `localPdfPath`.
- Actualización config `opencode.json`: mayor capacidad de output y compaction.

---

## v3.4.113 (2026-12-02)

### Codici errore aggiunti
- **Olimpia Splendid**: +39 codici ufficiali (Sherpa S4 P)
- **De Dietrich**: +68 codici (Vivadens, Naneo, AMC, MCA)
- **Rinnai**: +31 codici (INFINITY 28i, Enjin)

**Totale**: 758 codici errore tra 39 marche e 240 modelli

### Build
- Risolto conflitto `pdf_render` compileSdk 36 (richiesto da androidx.fragment 1.7.1)
- Risolto errore BOM UTF-8 nel plugin
- APK build: ~61 MB

### Altro
- Aggiornamento dati sincronizzazione Desktop → app