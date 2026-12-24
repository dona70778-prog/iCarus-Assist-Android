# Audit lotto 2 — approfondimento Interventi con fonti Service (24/12/2026)

Secondo lotto di approfondimento degli Interventi, successivo a [interventi 3.4.129](catalogo-interventi-2026-12-24.md). Punto di partenza: le «prime evidenze del 24/12/2026» di AGENTS.md (Baxi Luna Duo-tec E Mago, ELM Leblanc NGVA/NGLA/NGVS/NGLS, Weishaupt WTC).

**Risultato: 19 schede approfondite con fonte Service esatta (pagina verificata sul PDF del costruttore); 0 schede solo orientative in questo lotto.** Ogni nuova formulazione parafrasa la tabella/sezione Service del manuale collegato; nessun valore, causa o procedura inventata. Le verifiche interne, gas, fumi ed elettriche restano riservate al personale abilitato; nessuna esclusione di pressostati o sicurezze.

File toccato in questo lotto: `assets/carm-assist/js/extra-data.js` (nessun altro file di dati modificato). Backup pre-lotto: `_hp_scratch/extra-data.js.pre-lotto2.bak`. Delta completo: `_hp_scratch/diff_lotto2.txt`.

## Fonti verificate

| Marca/modelli | Documento | Edizione/lingua/mercato | Pagine Service |
|---|---|---|---|
| Baxi Luna Duo-tec E Mago (24/33) | 7721105 — https://techarea.baxi.it/ws/manual/sku/7720031 | italiano, mercato IT | §15 «INDIVIDUAZIONE E RISOLUZIONE ANOMALIE SERVICE», pagine 16–17 |
| ELM Leblanc NGVA24-3R | 6720611688 — https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720611688#page=40 | italiano, mercato IT | Tab. 9, pagina 40 |
| ELM Leblanc NGVA/NGLA/NGVS/NGLS24-3H | 6720611689 — https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720611689#page=50 | italiano, mercato IT | Tab. 17, pagina 51 |
| Weishaupt WTC 15/25-A-S | 83296208 — https://www.weishaupt.it/uploads/tx_weishaupt_documents/documents/83296208_03_15.pdf | • 1/2015-03, italiano | pp. 82 (avvisi W) e 84 (blocchi F) |

Nota Baxi: la tabella Service del manuale 7721105 è alle pagine 16–17; le referenze pagina precedenti (6–7) erano errate e sono state corrette nel campo pagina delle righe. I valori documentati sono utilizzabili **solo** per questi modelli/documento: (*) ≈ 1 kΩ, (**) ≈ 10 kΩ, (***) ≈ 20 kΩ a 25 °C (note a piè di pagina della tabella).

## Schede approfondite (stato: documentato dal costruttore)

### Baxi Luna Duo-tec E Mago — manuale 7721105, pp. 16–17

- **E10** (pagina 6 → 16). Prima: «Sul Mago E10 indica la sonda esterna, non la pressione. Il tecnico verifichi sensore, continuità e risposta elettrica secondo il manuale 7721105, sezione installatore.» Nuova: «Sul Mago E10 indica la sonda esterna, non la pressione. Il tecnico verifichi il sensore: il manuale 7721105 (p.16) riporta una resistenza a freddo di circa 1 kΩ a 25°C, decrescente all’aumentare della temperatura; controlli continuità del cablaggio e collegamenti.» Regressione preservata: E10 = sonda esterna (non pressione).
- **E20** (pagina 6 → 16). Prima: confronto temperatura di mandata con misura indipendente, NTC/connettore/cablaggio «rispetto alla tabella del costruttore». Nuova: NTC di mandata con valore documentato circa 10 kΩ a 25 °C a freddo, continuità cablaggio sonda e assenza di cortocircuito (p.16).
- **E40** (pagina 6 → 16). Prima: confronto temperatura di ritorno, NTC/collegamenti/curva resistenza-temperatura. Nuova: come E20, la tabella p.16 rimanda a E20: circa 10 kΩ a 25 °C a freddo, continuità e assenza di cortocircuito.
- **E117** (pagina 6 → 16). Prima: pressione sopra 2,7 bar, confronto manometro e cause del sovrariempimento. Nuova: pressione oltre 2,7 bar; verificare la pressione prescritta e intervenire secondo il paragrafo RIEMPIMENTO IMPIANTO (p.16).
- **E118** (pagina 6 → 16). Prima: pressione a freddo, pressostato idraulico, perdite. Nuova: pressione sotto limite; sotto 0,5 bar riempire (paragrafo RIEMPIMENTO IMPIANTO); verificare il funzionamento del pressostato idraulico (p.16). Regressione preservata: E118 = pressione bassa, non scambiarla con altre gamme Baxi.
- **E129** (pagina 6 → 17). Prima: perdita fiamma in accensione, elettrodo di rilevazione, possibile ricircolo fumi «sezione installatore». Nuova: integrità e posizione dell’elettrodo di rilevazione (MANUTENZIONE ANNUALE – POSIZIONAMENTO ELETTRODI), continuità del cavetto, contatto con elettrodo di rilevazione e accenditore, ricircoli dei fumi (p.17).
- **E133** (pagina 6 → 17). Prima: evitare nuovi tentativi dopo 5 accensioni fallite, alimentazione gas/accensione/rilevazione. Nuova: blocco dopo 5 tentativi, attendere 15 minuti prima del riarmo; valvola gas aperta e assenza d’aria nel circuito, pressione di alimentazione gas, continuità cavetto e contatto elettrodi, funzionamento dello scarico condensa (p.17).
- **E160** (pagina 7 → 17). Prima: risposta ventilatore, segnale comando/feedback, connettori, impedimenti aria/fumi. Nuova: verificare il funzionamento del ventilatore e che il cablaggio di alimentazione sia connesso alla scheda elettronica (p.17).

### ELM Leblanc — NGVA24-3R (6720611688, p.40) e NGVA/NGLA/NGVS/NGLS24-3H (6720611689, p.51)

Le pagine erano già corrette; è stato approfondito solo il campo Intervento, con formulazioni distinte per i due documenti (Tab.9 e Tab.17).

- **E9** (entrambi i documenti). Prima: «Lasciare raffreddare l’apparecchio e rilevare la pressione a freddo…» (generica circolazione/pompa/sonde). Nuova: protezione di limite temperatura intervenuta — NTC di riscaldamento, circolatore, fusibile della scheda elettronica, spurgo aria; non escludere la protezione. (6720611688 p.40; 6720611689 p.51.)
- **F0** (entrambi i documenti). Prima: «Annotare gli altri codici presenti… prima di dichiarare guasta la scheda.» Nuova: anomalia del circuito stampato — stabilità dei contatti a innesto della scheda elettronica e del modulo BUS; se necessario sostituzione del circuito stampato o del modulo BUS. (p.40; p.51.)
- **F7** (entrambi i documenti). Prima: elettrodo di ionizzazione, collegamenti, qualità del segnale, combustione. Nuova: corrente di ionizzazione insufficiente — stato dell’elettrodo e cablaggio, assenza di tracce di umidità lungo il cablaggio all’interno della centralina Heatronic. (p.40; p.51.)

### Weishaupt WTC 15/25-A-S — manuale 83296208, pp. 82 (W) / 84 (F)

Le fonti erano già alle pagine corrette (#page=84 per F, #page=82 per W); approfondite solo le soluzioni, distinguendo avvisi W da blocchi F.

- **F11** (p.84). Prima: pressione e circuiti aperti, circolatore, aria, filtri. Nuova: temperatura alla sonda di mandata oltre 105 °C — portata d’acqua, funzionamento pompa, pressione acqua (rabbocco se necessario), sfiato lato acqua.
- **F21** (p.84). Prima: registrazione del blocco al primo avvio, alimentazione gas, sequenza, elettrodi. Nuova: nessuna formazione di fiamma all’avvio — aria comburente libera da sostanze aggressive/sporcizia, pressione di allacciamento gas (convogliatore di sicurezza flusso), elettrodo di ionizzazione (cap.9.5), superficie bruciatore (cap.9.4) ed eventuale cortocircuito dell’elettrodo, tenuta scarico fumi con aria esterna (cap.7.4), dispositivo di accensione, valvola gas combinata e cavo; se il tempo di formazione fiamma supera 1,7 s, aumento graduale del parametro P35; serranda fumi; evitare riarmi ripetuti.
- **F23** (p.84). Prima: fuori servizio senza nuovi tentativi, segnale ionizzazione, integrità elettrodo/cablaggio, sicurezza gas. Nuova: simulazione di fiamma — mettere fuori servizio senza nuovi tentativi; controlli sulla messa a terra, filtro di rete; se l’errore persiste dopo lo sblocco, sostituire la WCM-CPU.
- **W12** (p.82). Prima: raffreddare, pressione a freddo, circolazione/pompa/sonde/termostato limite. Nuova: avviso temperatura mandata oltre 95 °C — lasciare raffreddare; portata d’acqua, pompa, pressione acqua (rabbocco se necessario), sfiato lato acqua.
- **W33** (p.82). Prima: confronto temperatura esterna con la reale, sonda/connessioni/curva caratteristica. Nuova: sonda esterna difettosa — con sonda difettosa la temperatura esterna viene posta a 0 °C; confrontare la temperatura visualizzata con quella reale; controlli e sostituzione di sonda e cavo se necessario.

## Verifiche di regressione e test

- `node tools/check_data.js`: **PASS** — 53 marche, 470 modelli, 2.991 codici; 0 duplicati identici; 247 gruppi di varianti legittime invariati.
- `node --test test/regression.cjs test/interventi.cjs`: **PASS** — 13/13, incluse le regressioni «Baxi Mago distingue sonda esterna, pressione e fiamma» e «Spie Biasi, ELM, Weishaupt e Nova Florida».
- `flutter test --no-pub`: **PASS** — 22/22.
- Ricerche reali in browser a 390 e 1360 px sulla resa del campo Intervento: **NON ESEGUITO** in questo lotto (solo modifiche dati; da eseguire alla verifica UI prima di un’eventuale release).
- Build APK e pubblicazione: **NON ESEGUITE** — modifiche solo locali, in attesa dell’approvazione esplicita di Dona.

## Stato repository

Modifiche locali non committate. HEAD locale `d21ce29`, 7 commit dietro `github/master` (checkout divergente: prima di un’eventuale release creare un worktree pulito da `github/master`). Nessun commit, push, tag o pubblicazione eseguiti.

## Da approfondire nel prossimo lotto

- Weishaupt WTC (stesso manuale 83296208): **F13, F15, F24, F30, W14, W22, W34, W42** — tabelle pp.82–84 già individuate, schede ancora con formulazioni precedenti da confrontare con la fonte.
- ELM Leblanc: altri codici delle due serie con fonti già note, da confrontare con Tab.9/Tab.17.
- Baxi: tutti gli 8 codici del blocco Mago sono stati approfonditi in questo lotto; restano le altre gamme Baxi con manuali da verificare.
- Periodicamente: link non raggiungibili, differenze di edizione/mercato, schede storiche con Intervento generico (lotti 1 e 3 di AGENTS.md).