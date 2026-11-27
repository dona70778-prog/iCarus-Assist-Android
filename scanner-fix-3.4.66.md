# Scanner iCarus Assist 3.4.66+66

Intervento del 16 novembre 2026: su alcune targhette la data viene stampata in
formato mese/anno («09/2016», «05.2019») e il parser leggeva il mese come se fosse
l'anno, restituendo un anno errato o vuoto. La correzione fa sì che il mese non
venga più confuso con l'anno: viene restituito l'anno della data, anche se
l'etichetta e la data sono su righe diverse.

## Cosa cambia in `analyzer.js`

### 1. Data mese/anno letta come anno

Quando la targhetta riporta una data nel formato `MM/YYYY` (con barra o punto)
o `YYYY-MM`, il parser estrae l'anno e ignora il mese. Prima il token a due
cifre (es. «09») poteva essere scambiato per un anno, producendo un valore
errato o vuoto.

- `09/2016` → 2016
- `05.2019` → 2019
- `2019-05` → 2019

### 2. Etichetta e data su righe diverse

Se l'etichetta (`ANNO`, `DATA`, `FABBRICATO`, …) è su una riga e la data sulla
riga successiva (o viceversa), il parser collega le due righe e restituisce
l'anno corretto. Prima questo caso non era gestito quando la data era in formato
mese/anno.

## Verifiche eseguite

- `node tools/test_merge.js`: dati OK, build più recente v3.4.66.
- `node tools/check_dedup.js`: OK.
- `node --check carm-assist/js/analyzer.js`: sintassi OK.
- `tools/verify_sync.ps1`: sito e asset Android identici.
- `engine/build_icarus_apk.bat`: build release riuscita.
- `tools/verify_apk.ps1`: OK (struttura, viewer PDF, scanner OCR, changelog
  v3.4.66 presente).
- Release non offuscata: nessun `mapping.txt`, classi ML Kit originali in
  `classes2.dex`.

## APK

`C:\Users\dona7\OneDrive\Desktop\iCarusAssist-Android-v3.4.66.apk`

- versione 3.4.66 (versionCode 66), 60,9 MB
- SHA-256 `29A73157B97B7967D79BB0442EAE66A6AD2C8DAD5B02056EBFA8BFDCD6511133`

## Da verificare sul dispositivo

Installare la 3.4.66 e rifare le targhette con data in formato mese/anno. Cosa
aspettarsi:

- `09/2016`, `05.2019` → anno corretto (2016, 2019);
- etichetta su una riga e data sulla successiva → anno compilato;
- targhette già corrette nelle versioni precedenti → nessun cambiamento.
