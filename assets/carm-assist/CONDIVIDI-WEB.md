# iCarus Assist — versione web condivisibile

Questa cartella è una **web app statica**: non serve installare nulla.
Puoi condividerla in tre modi:

## 1. Link pubblico (consigliato) — hosting gratuito in 2 minuti

**Opzione A — Netlify Drop** (più semplice)
1. Vai su https://app.netlify.com/drop
2. Trascina la cartella `carm-assist` nella pagina (serve solo la cartella,
   non lo zip)
3. Ottieni subito un link tipo `https://qualcosa.netlify.app` da condividere

**Opzione B — tiiny.host**
1. Comprimi `carm-assist` in uno zip
2. Vai su https://tiiny.host e carica lo zip
3. Ottieni un link corto da condividere

**Opzione C — GitHub Pages** (se hai un account GitHub)
1. Crea una repository e carica il contenuto di `carm-assist`
2. Settings → Pages → deploy from branch
3. Link tipo `https://tuonome.github.io/nome-repo/`

## 2. Inviare i file direttamente

Chi riceve lo zip può:
- **Windows**: estrarre e fare doppio clic su `index.html` (si apre nel browser)
- **Telefono**: aprire `index.html` da qualsiasi file manager

## 3. Versione locale col proxy (PDF integrati al 100%)

Il portale principale (`START.bat` nella cartella del progetto) serve il sito
su `http://localhost:3000` con il proxy `/api/pdf`.

## Note sui PDF nella versione web

| PDF | Comportamento |
|---|---|
| Documenti `boschhc-documents.com` (Bosch, ELM, Junkers) | Si aprono nel **visualizzatore integrato con ricerca** |
| Altri host (media pool Bosch, siti costruttori) | Su hosting statico si aprono in una **nuova scheda** col visualizzatore del browser (che ha comunque la ricerca Ctrl+F); col portale locale si aprono nel viewer integrato tramite proxy |

La **ricerca rapida** nel visualizzatore integrato resta disponibile (barra
«Cerca nel documento» in alto).
