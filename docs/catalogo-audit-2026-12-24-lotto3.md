# Audit catalogo — Lotto 3 (24/12/2026)

Approfondimento Interventi con fonti Service verificate. Tutto locale, **nessun commit/push** senza approvazione esplicita di Dona.

## 1. Ambito

45 schede approfondite (campo `soluzione`/Intervento), tutte con fonte Service esatta:

- **Weishaupt WTC 15-A-S / WTC 25-A-S** (manuale 83296208): 8 codici — F13, F15, F24, F30 (p.84) e W14, W22, W34, W42 (p.82).
- **ELM Leblanc NGVA24-3R** (manuale 6720611688, Tab.9 p.40): 17 codici — A8, AC, b1, CC, d3, E2, EA, FA, Fd, C1, C4, C6, A7, AA, C7, CA, E4.
- **ELM Leblanc serie NGVA/NGLA/NGVS/NGLS24-3H** (manuale 6720611689, Tab.17 pp.50–51): 20 codici su 5 blocchi di modelli, secondo le marche di applicabilità GVA/GLA/GVS/GLS della tabella.

Codici E9, F0, F7 di entrambi i manuali ELM erano già stati approfonditi nel lotto 2: non ripetuti qui.

## 2. Fonti (versione/lingua/mercato, pagina Service esatta)

1. **Weishaupt 83296208** — WTC 15/25-A-S, edizione 2015 (file `83296208_03_15.pdf`), lingua IT, mercato IT. Capitolo «10.3 Rimozione dell'errore»: Tab. 10.3.1 avvisi W (p.82), Tab. 10.3.2 errori F (p.84). URL: https://www.weishaupt.it/uploads/tx_weishaupt_documents/documents/83296208_03_15.pdf#page=82 e #page=84.
2. **ELM Leblanc 6720611688** — «NGVA24-3R — installazione 6720611688 (IT, 2007)», lingua IT, mercato IT. Tab.9 «Codici di errore / Intervento», p.40. URL: https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720611688#page=40.
3. **ELM Leblanc 6720611689** — «NGVA/NGLA/NGVS/NGLS24-3H — installazione 6720611689 (IT, 2001)», lingua IT, mercato IT; nota edizione presente nel catalogo: 6720611689-4 I (06.01). Tab.17 «Codici di errore», pp.50–51, con colonne di applicabilità GVA/GLA/GVS/GLS. URL: https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720611689#page=50.

Testi parafrasi dalla tabella esatta di ciascun manuale; nessuna causa, valore o procedura inventata. Le tabelle dei due manuali ELM differiscono leggermente (es. C4 nel 6720611689 cita anche i condotti di aspirazione/scarico): ogni testo segue la tabella del manuale corretto per quel blocco di modelli.

## 3. Metodo e vincoli rispettati

- Backup pre-edit: `_hp_scratch/extra-data.js.pre-lotto3.bak` (673722 char, 346 apostrofi curvi).
- Script `_hp_scratch/apply_lotto3.py` a doppio passaggio: PASS A verifica che ogni pattern `(codice, pagina)` sia unico nel file (45/45, 1 match ciascuno, nessuna collisione con altre marche), PASS B applica le sostituzioni.
- Delta completo vecchio/nuovo: `_hp_scratch/lotto3_delta.txt`.
- Solo campo soluzione/intervento modificato: descrizioni, gravità, pagina PDF, associazioni, documenti e loghi intatti. Nessun codice aggiunto o rimosso.
- Testi inseriti senza `"` né `\`, apostrofi curvi U+2019, righe a fine-linea LF preservate (`newline=''`).

## 4. Record delle 45 schede

### 4.1 Weishaupt WTC 15-A-S / WTC 25-A-S — manuale 83296208

**F13 — Temperatura fumi eccessiva — Service p.84 (Tab. 10.3.2)**
- Prima: «Non insistere con i riarmi: il tecnico accerti se la temperatura dei fumi è reale, verificando sonda, scambio termico e impianto di scarico secondo manuale.»
- Dopo: «Temperatura fumi troppo elevata (il manuale rimanda al parametro 33): il tecnico controlli lo scambiatore di calore; verifichi la sonda fumi ed eventualmente la sostituisca. Evitare riarmi ripetuti. Manuale 83296208, p.84.»
- Stato: documentato dal costruttore (fonte esatta p.84).

**F15 — Differenza eccessiva temperatura mandata-fumi — Service p.84 (Tab. 10.3.2)**
- Prima: «Il tecnico verifichi portata acqua, risposta del circolatore e coerenza delle temperature mandata/fumi; controlli l'efficienza dello scambio termico.»
- Dopo: «Differenza eccessiva tra temperatura di mandata e temperatura fumi (il manuale rimanda anche all'avviso W15): il tecnico verifichi la portata d'acqua e, se necessario, la aumenti. Manuale 83296208, p.84.»
- Stato: documentato dal costruttore (fonte esatta p.84). Nota: l'avviso W15 è citato dal manuale ma non è ancora in catalogo (vedi §7).

**F24 — Arresto di emergenza per ingresso H2 chiuso — Service p.84 (Tab. 10.3.2)**
- Prima: «Il tecnico verifichi quale dispositivo è collegato all'ingresso H2, lo stato del consenso di sicurezza e il relativo cablaggio nel manuale WTC. Non ponticellare l'ingresso.»
- Dopo: «Arresto d'emergenza: ingresso H2 chiuso (parametro 17 = 3). Il tecnico controlli i componenti collegati all'ingresso H2 (cap.6.10 del manuale); non ponticellare l'ingresso. Manuale 83296208, p.84.»
- Stato: documentato dal costruttore (fonte esatta p.84).

**F30 — Sonda mandata difettosa — Service p.84 (Tab. 10.3.2)**
- Prima: «Il tecnico confronti la temperatura di mandata visualizzata con una misura indipendente; controlli NTC di mandata, connettore e cablaggio rispetto alla tabella del costruttore.»
- Dopo: «Sonda di mandata difettosa: il tecnico controlli la sonda e il cavo ed eventualmente li sostituisca. Manuale 83296208, p.84.»
- Stato: documentato dal costruttore (fonte esatta p.84).

**W14 — Aumento temperatura di mandata troppo rapido — Service p.82 (Tab. 10.3.1)**
- Prima: «Registrare l'aumento di temperatura segnalato. Il tecnico verifichi presenza d'acqua, portata, circolatore e aria nel circuito; confronti la lettura della sonda con un riferimento attendibile.»
- Dopo: «La temperatura di mandata aumenta troppo rapidamente (gradiente): il tecnico verifichi la portata d'acqua e il funzionamento della pompa, sfiati l'apparecchio sul lato acqua, verifichi che la pressione dell'impianto non sia troppo bassa e controlli la sonda di mandata, sostituendola se necessario. Manuale 83296208, p.82.»
- Stato: documentato dal costruttore (fonte esatta p.82).

**W22 — Perdita fiamma in esercizio — Service p.82 (Tab. 10.3.1)**
- Prima: «Annotare quando avviene lo spegnimento in servizio. Il tecnico verifichi stabilità del segnale di fiamma, alimentazione gas e condizioni di aspirazione/scarico con procedura ufficiale.»
- Dopo: «Caduta di fiamma durante l'esercizio (dopo un avvio non riuscito l'impianto va in blocco con F21): il tecnico verifichi la pressione di allacciamento del gas (è intervenuto il convogliatore di sicurezza flusso), lo stato dell'elettrodo di ionizzazione (cap.9.5), la superficie del bruciatore da pulire o sostituire (cap.9.4) ed eventuale cortocircuito dell'elettrodo sulla superficie bruciatore; in esercizio con aria esterna esegua la prova di tenuta dello scarico fumi (cap.7.4). Evitare riarmi ripetuti. Manuale 83296208, p.82.»
- Stato: documentato dal costruttore (fonte esatta p.82).

**W34 — Anomalia sonda sanitaria — Service p.82 (Tab. 10.3.1)**
- Prima: «Il tecnico confronti la temperatura ACS indicata con quella effettiva durante un prelievo normale, se sicuro; controlli NTC sanitaria e cablaggio.»
- Dopo: «Sonda ACS (B3) difettosa: il tecnico controlli la sonda e il cavo ed eventualmente li sostituisca. Manuale 83296208, p.82.»
- Stato: documentato dal costruttore (fonte esatta p.82).

**W42 — Segnale pompa di circolazione assente — Service p.82 (Tab. 10.3.1)**
- Prima: «Il tecnico verifichi risposta del circolatore alla richiesta controllando portata, aria, segnalazioni e collegamento elettrico secondo il libretto; non forzare il rotore.»
- Dopo: «Nessun segnale di comando dalla pompa di circolazione: il tecnico controlli la connessione e il funzionamento della pompa di circolazione. Manuale 83296208, p.82.»
- Stato: documentato dal costruttore (fonte esatta p.82).

### 4.2 ELM Leblanc NGVA24-3R — manuale 6720611688, Tab.9 p.40 (17 schede)

**A8 — p.40**
- Prima: «Controllare se il modulo risulta alimentato e riconosciuto; il tecnico verifichi connessioni e cablaggio del bus secondo lo schema, senza ponticellare.»
- Dopo: «Comunicazione con il modulo CAN-BUS assente: il tecnico verifichi il cablaggio di collegamento. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**AC — p.40**
- Prima: «Controllare presenza e risposta della centralina climatica. Il tecnico verifichi il collegamento al modulo bus e alla scheda e la compatibilità della regolazione.»
- Dopo: «Collegamento elettrico non presente tra la centralina climatica TA 211E/TA 270 (con eventuale modulo BUS) e la scheda elettronica: il tecnico controlli il collegamento elettrico. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**b1 — p.40**
- Prima: «Il tecnico verifichi innesto e compatibilità della chiave di codifica; confronti il valore elettrico con la tabella del modello prima di valutare una sostituzione.»
- Dopo: «Chiave di codifica non riconosciuta dall'elettronica: il tecnico verifichi l'esatto inserimento della chiave di codifica e il suo valore in ohm; eventualmente la sostituisca. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**CC — p.40**
- Prima: «Confrontare la temperatura esterna visualizzata con quella reale. Il tecnico controlli sonda esterna, connessioni e cablaggio e verifichi il sensore secondo la sua curva caratteristica.»
- Dopo: «Interruzione del sensore esterno TA 211E: il tecnico verifichi il collegamento elettrico ed il sensore. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**d3 — p.40**
- Prima: «Il tecnico verifichi il dispositivo sui morsetti 8-9, stato del contatto e continuità del collegamento tramite lo schema specifico. Non escludere alcuna sicurezza.»
- Dopo: «Contatto 8-9 aperto: il tecnico controlli la presenza del ponticello 8-9 o del termostato vi collegato; non escluda il dispositivo. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**E2 — p.40**
- Prima: «Il tecnico confronti la lettura del sensore di riscaldamento con la temperatura effettiva; controlli NTC, connettore, cablaggio e curva resistenza/temperatura del modello.»
- Dopo: «NTC riscaldamento in corto o interrotta: il tecnico verifichi il collegamento elettrico ed il sensore NTC. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**EA — p.40**
- Prima: «Registrare se il blocco avviene all'accensione o in esercizio. Il tecnico verifichi disponibilità gas, circuito di accensione/rilevazione, elettrodo e collegamenti; evitare riarmi ripetuti.»
- Dopo: «Corrente di ionizzazione assente: il tecnico verifichi che il rubinetto del gas sia aperto, il valore della pressione di adduzione del gas, gli elettrodi di accensione e di ionizzazione e i relativi cavi di collegamento; evitare riarmi ripetuti. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**FA — p.40**
- Prima: «Mettere fuori servizio senza nuovi tentativi: il tecnico accerti il segnale di ionizzazione in assenza di fiamma, integrità di elettrodo/cablaggio e sicurezza del sistema gas.»
- Dopo: «Corrente di ionizzazione presente anche dopo lo spegnimento del bruciatore: mettere fuori servizio senza nuovi tentativi; il tecnico verifichi il cablaggio del gruppo gas e il gruppo gas stesso. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**Fd — p.40**
- Prima: «Rilasciare il comando di sblocco e annotare se ricompare. Il tecnico verifichi il pulsante e il circuito di comando; evitare riarmi ripetuti.»
- Dopo: «Spia di blocco accesa perché premuto erroneamente il tasto di sblocco, senza una disfunzione precedente: premere il tasto di sblocco fino allo spegnimento della sua spia luminosa; se il blocco ricompare, fare eseguire le verifiche da personale abilitato. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**C1 — p.40**
- Prima: «Lasciare fuori servizio: il tecnico verifichi pressostato dell'estrattore, ventilatore, tubazioni di misura e percorso aria/fumi; non escludere il pressostato.»
- Dopo: «Contatto del pressostato dell'estrattore che si apre durante il funzionamento: lasciare fuori servizio; il tecnico controlli il pressostato, l'estrattore e i loro tubicini di collegamento, i condotti di aspirazione/scarico e l'apparato di modulazione dell'estrattore; non escluda il pressostato. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**C4 — p.40**
- Prima: «Il tecnico accerti perché il contatto del pressostato dell'estrattore resta chiuso quando dovrebbe aprirsi, verificando anche collegamenti; non ponticellare.»
- Dopo: «Contatto del pressostato dell'estrattore che non si apre: il tecnico controlli il pressostato; non ponticelli il contatto. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**C6 — p.40**
- Prima: «Il tecnico accerti il mancato consenso del pressostato aria: verificare ventilatore, tubazioni di misura, pressostato e percorso aria/fumi prima del ripristino.»
- Dopo: «Contatto del pressostato non chiuso: il tecnico verifichi il mancato consenso e controlli il pressostato, l'estrattore e i loro tubicini di collegamento, l'apparato di modulazione dell'estrattore e il condotto di aspirazione/scarico; non escluda il pressostato. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**A7 — p.40**
- Prima: «Il tecnico confronti la temperatura ACS indicata con quella effettiva durante un prelievo normale, se sicuro; controlli NTC sanitaria e cablaggio.»
- Dopo: «NTC acqua calda sanitaria interrotta o in corto circuito: il tecnico verifichi la funzionalità della NTC sanitaria e il suo cablaggio di collegamento. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**AA — p.40**
- Prima: «Il tecnico confronti mandata e acqua calda, controlli entrambe le NTC e verifichi scambio termico e possibili incrostazioni dello scambiatore sanitario.»
- Dopo: «Troppa differenza di temperatura tra mandata riscaldamento ed uscita acqua calda sanitaria: il tecnico controlli lo stato delle NTC sanitaria e riscaldamento e che lo scambiatore sanitario a piastre non presenti incrostazioni interne o ostruzioni dovute al calcare. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**C7 — p.40**
- Prima: «Il tecnico verifichi risposta del ventilatore e segnale di comando/feedback, connettori e cablaggio e accerti l'assenza di impedimenti nel circuito aria/fumi.»
- Dopo: «L'apparato di modulazione dell'estrattore non invia il segnale di funzionamento: il tecnico verifichi i connettori dell'apparato, l'estrattore ed il relativo cablaggio e, se necessario, li sostituisca. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**CA — p.40**
- Prima: «Registrare portata e temperatura durante il normale prelievo. Il tecnico verifichi lettura del flussostato sanitario e relativa connessione confrontandola con la portata effettiva.»
- Dopo: «Numero di giri del flussostato sanitario a turbina troppo alto: il tecnico controlli il flussostato sanitario a turbina. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

**E4 — p.40**
- Prima: «Il tecnico accerti se è prevista la sonda opzionale di ingresso acqua fredda; verifichi collegamento e risposta elettrica NTC secondo il manuale.»
- Dopo: «Sensore NTC di entrata acqua fredda in corto o interrotto (opzionale): il tecnico accerti se è prevista la sonda opzionale; verifichi il collegamento elettrico ed il sensore NTC. Manuale 6720611688, p.40.»
- Stato: documentato dal costruttore.

### 4.3 ELM Leblanc serie 24-3H — manuale 6720611689, Tab.17 pp.50–51 (20 schede)

Blocchi e modelli (secondo le marche di applicabilità GVA/GLA/GVS/GLS della Tab.17):
- Blocco 2 — NGVA24-3H, NGLA24-3H, NGVS24-3H, NGLS24-3H: A8, AC, b1, Ad (p.50); CC, d3, E2, EA, FA, Fd (p.51).
- Blocco 3 — NGVA24-3H, NGVS24-3H (solo GVA/GVS): C1, C4, C6 (p.50); C7 (p.51).
- Blocco 4 — NGLA24-3H, NGLS24-3H (solo GLA/GLS): A3, A4 (p.50).
- Blocco 5 — NGVA24-3H, NGLA24-3H (GVA/GLA): A7, AA (p.50); CA, E4 (p.51).

**A8 — p.50**
- Prima: «Controllare se il modulo risulta alimentato e riconosciuto; il tecnico verifichi connessioni e cablaggio del bus secondo lo schema, senza ponticellare.»
- Dopo: «Comunicazione con il modulo CAN-BUS assente: il tecnico verifichi il cablaggio di collegamento. Manuale 6720611689, p.50.»
- Stato: documentato dal costruttore.

**AC — p.50**
- Prima: «Controllare presenza e risposta della centralina climatica. Il tecnico verifichi il collegamento al modulo bus e alla scheda e la compatibilità della regolazione.»
- Dopo: «Collegamento elettrico non presente tra la centralina climatica TA 211E/TA 270 (con eventuale modulo BUS) e la scheda elettronica: il tecnico controlli il collegamento elettrico. Manuale 6720611689, p.50.»
- Stato: documentato dal costruttore.

**b1 — p.50**
- Prima: «Il tecnico verifichi innesto e compatibilità della chiave di codifica; confronti il valore elettrico con la tabella del modello prima di valutare una sostituzione.»
- Dopo: «Chiave di codifica non riconosciuta dall'elettronica: il tecnico verifichi l'esatto inserimento della chiave di codifica e il suo valore in ohm; eventualmente la sostituisca. Manuale 6720611689, p.50.»
- Stato: documentato dal costruttore.

**Ad — p.50**
- Prima: «Il tecnico confronti la temperatura dell'accumulo/bollitore letta con quella reale; controlli sonda e collegamenti prima di valutare la sostituzione.»
- Dopo: «NTC accumulo in corto o interrotto: il tecnico sostituisca l'NTC e ne controlli il cablaggio. Manuale 6720611689, p.50.»
- Stato: documentato dal costruttore.

**CC — p.51**
- Prima: «Confrontare la temperatura esterna visualizzata con quella reale. Il tecnico controlli sonda esterna, connessioni e cablaggio e verifichi il sensore secondo la sua curva caratteristica.»
- Dopo: «Interruzione del sensore esterno TA 211E: il tecnico verifichi il collegamento elettrico ed il sensore. Manuale 6720611689, p.51.»
- Stato: documentato dal costruttore.

**d3 — p.51**
- Prima: «Il tecnico verifichi il dispositivo sui morsetti 8-9, stato del contatto e continuità del collegamento tramite lo schema specifico. Non escludere alcuna sicurezza.»
- Dopo: «Contatto 8-9 aperto: il tecnico controlli la presenza del ponticello 8-9 o del termostato vi collegato; non escluda il dispositivo. Manuale 6720611689, p.51.»
- Stato: documentato dal costruttore.

**E2 — p.51**
- Prima: «Il tecnico confronti la lettura del sensore di riscaldamento con la temperatura effettiva; controlli NTC, connettore, cablaggio e curva resistenza/temperatura del modello.»
- Dopo: «NTC riscaldamento in corto o interrotta: il tecnico verifichi il collegamento elettrico ed il sensore NTC. Manuale 6720611689, p.51.»
- Stato: documentato dal costruttore.

**EA — p.51**
- Prima: «Registrare se il blocco avviene all'accensione o in esercizio. Il tecnico verifichi disponibilità gas, circuito di accensione/rilevazione, elettrodo e collegamenti; evitare riarmi ripetuti.»
- Dopo: «Corrente di ionizzazione assente: il tecnico verifichi che il rubinetto del gas sia aperto, il valore della pressione di adduzione del gas, gli elettrodi di accensione e di ionizzazione e i relativi cavi di collegamento; evitare riarmi ripetuti. Manuale 6720611689, p.51.»
- Stato: documentato dal costruttore.

**FA — p.51**
- Prima: «Mettere fuori servizio senza nuovi tentativi: il tecnico accerti il segnale di ionizzazione in assenza di fiamma, integrità di elettrodo/cablaggio e sicurezza del sistema gas.»
- Dopo: «Corrente di ionizzazione presente anche dopo lo spegnimento del bruciatore: mettere fuori servizio senza nuovi tentativi; il tecnico verifichi il cablaggio del gruppo gas e il gruppo gas stesso. Manuale 6720611689, p.51.»
- Stato: documentato dal costruttore.

**Fd — p.51**
- Prima: «Rilasciare il comando di sblocco e annotare se ricompare. Il tecnico verifichi il pulsante e il circuito di comando; evitare riarmi ripetuti.»
- Dopo: «Spia di blocco accesa perché premuto erroneamente il tasto di sblocco, senza una disfunzione precedente: premere il tasto di sblocco fino allo spegnimento della sua spia luminosa; se il blocco ricompare, fare eseguire le verifiche da personale abilitato. Manuale 6720611689, p.51.»
- Stato: documentato dal costruttore.

**C1 — p.50**
- Prima: «Lasciare fuori servizio: il tecnico verifichi pressostato dell'estrattore, ventilatore, tubazioni di misura e percorso aria/fumi; non escludere il pressostato.»
- Dopo: «Contatto del pressostato dell'estrattore che si apre durante il funzionamento: lasciare fuori servizio; il tecnico controlli il pressostato, l'estrattore e i loro tubicini di collegamento, i condotti di aspirazione/scarico e l'apparato di modulazione dell'estrattore; non escluda il pressostato. Manuale 6720611689, p.50.»
- Stato: documentato dal costruttore.

**C4 — p.50**
- Prima: «Il tecnico accerti perché il contatto del pressostato dell'estrattore resta chiuso quando dovrebbe aprirsi, verificando anche collegamenti; non ponticellare.»
- Dopo: «Contatto del pressostato dell'estrattore che non si apre: il tecnico controlli il pressostato e i condotti di aspirazione/scarico; non ponticelli il contatto. Manuale 6720611689, p.50.»
- Stato: documentato dal costruttore. (Il manuale 6720611689 per C4 cita anche i condotti di aspirazione/scarico, diversamente dal 6720611688.)

**C6 — p.50**
- Prima: «Il tecnico accerti il mancato consenso del pressostato aria: verificare ventilatore, tubazioni di misura, pressostato e percorso aria/fumi prima del ripristino.»
- Dopo: «Contatto del pressostato non chiuso: il tecnico verifichi il mancato consenso e controlli il pressostato, l'estrattore e i loro tubicini di collegamento, i condotti di aspirazione/scarico e l'apparato di modulazione dell'estrattore; non escluda il pressostato. Manuale 6720611689, p.50.»
- Stato: documentato dal costruttore.

**C7 — p.51**
- Prima: «Il tecnico verifichi risposta del ventilatore e segnale di comando/feedback, connettori e cablaggio e accerti l'assenza di impedimenti nel circuito aria/fumi.»
- Dopo: «L'apparato di modulazione dell'estrattore non invia il segnale di funzionamento: il tecnico verifichi i connettori dell'apparato, l'estrattore ed il relativo cablaggio e, se necessario, li sostituisca. Manuale 6720611689, p.51.»
- Stato: documentato dal costruttore.

**A3 — p.50**
- Prima: «Lasciare fuori servizio. Il tecnico verifichi sonda di controllo fumi sul rompitiraggio e cablaggio, oltre alla corretta evacuazione dei fumi; non escludere la protezione.»
- Dopo: «Interruzione o corto circuito del sensore di controllo dei gas combusti presso il rompi tiraggio: lasciare fuori servizio; il tecnico controlli il sensore di controllo dei gas combusti ed il suo cablaggio elettrico; non escluda la protezione. Manuale 6720611689, p.50.»
- Stato: documentato dal costruttore.

**A4 — p.50**
- Prima: «Mettere fuori servizio. In presenza di fumi, odore o sospetto CO allontanarsi e chiedere assistenza urgente. Il tecnico verifichi tiraggio, ventilazione e percorso fumi prima della rimessa in servizio.»
- Dopo: «Fuoriuscita di gas combusti presso il rompi tiraggio: mettere fuori servizio; in presenza di fumi, odore o sospetto CO allontanarsi e chiedere assistenza urgente. Il tecnico verifichi l'intero tratto del condotto fumario (dalla sommità dell'apparecchio fino al comignolo) e il corretto fissaggio del sensore di controllo dei gas combusti. Manuale 6720611689, p.50.»
- Stato: documentato dal costruttore.

**A7 — p.50**
- Prima: «Il tecnico confronti la temperatura ACS indicata con quella effettiva durante un prelievo normale, se sicuro; controlli NTC sanitaria e cablaggio.»
- Dopo: «NTC acqua calda sanitaria interrotta o in corto circuito: il tecnico verifichi la funzionalità della NTC sanitaria e il suo cablaggio di collegamento. Manuale 6720611689, p.50.»
- Stato: documentato dal costruttore.

**AA — p.50**
- Prima: «Il tecnico confronti mandata e acqua calda, controlli entrambe le NTC e verifichi scambio termico e possibili incrostazioni dello scambiatore sanitario.»
- Dopo: «Troppa differenza di temperatura tra mandata riscaldamento ed uscita acqua calda sanitaria: il tecnico controlli lo stato delle NTC sanitaria e riscaldamento e che lo scambiatore sanitario a piastre non presenti incrostazioni interne o ostruzioni dovute al calcare. Manuale 6720611689, p.50.»
- Stato: documentato dal costruttore.

**CA — p.51**
- Prima: «Registrare portata e temperatura durante il normale prelievo. Il tecnico verifichi lettura del flussostato sanitario e relativa connessione confrontandola con la portata effettiva.»
- Dopo: «Numero di giri del flussostato sanitario a turbina troppo alto: il tecnico controlli il flussostato sanitario a turbina. Manuale 6720611689, p.51.»
- Stato: documentato dal costruttore.

**E4 — p.51**
- Prima: «Il tecnico accerti se è prevista la sonda opzionale di ingresso acqua fredda; verifichi collegamento e risposta elettrica NTC secondo il manuale.»
- Dopo: «Sensore NTC di entrata acqua fredda in corto o interrotto (opzionale): il tecnico accerti se è prevista la sonda opzionale; verifichi il collegamento elettrico ed il sensore NTC. Manuale 6720611689, p.51.»
- Stato: documentato dal costruttore.

## 5. Clausole di sicurezza aggiunte (non testo del manuale)

Le seguenti clausole, presenti nei nuovi testi, sono **regole prudenziali AGENTS**, non frasi dei manuali: «non escluda il pressostato» (C1, C6), «non ponticelli il contatto» (C4), «non escluda il dispositivo» (d3), «non escluda la protezione» (A3), «evitare riarmi ripetuti» (EA, FA, F13, W22), «mettere fuori servizio / lasciare fuori servizio» (FA, C1, A3, A4), «in presenza di fumi, odore o sospetto CO allontanarsi e chiedere assistenza urgente» (A4), «non ponticellare l'ingresso» (F24), «fare eseguire le verifiche da personale abilitato» (Fd). Derivano dalle direttive di sicurezza (nessun bypass di pressostati/sicurezze; controlli gas/fumi/elettrici riservati a personale abilitato) e sono state aggiunte sopra la parafrasi del manuale.

## 6. File toccati e artefatti

- **File modificato (unico per il lotto 3):** `assets/carm-assist/js/extra-data.js` — 673722 → 676037 char (+2315); apostrofi curvi U+2019: 346 → 375. 45 soluzioni sostituite (ELM688 = 17 righe, ELM689 = 20 righe, Weishaupt = 8 schede object-style).
- Backup: `_hp_scratch/extra-data.js.pre-lotto3.bak`.
- Script: `_hp_scratch/apply_lotto3.py` (doppio passaggio PASS A conteggio/unicità, PASS B apply).
- Delta: `_hp_scratch/lotto3_delta.txt` (45 coppie VECCHIO/NUOVO).
- Verifica mirata dati: `_hp_scratch/check_lotto3.js` — esito 45/45 (ogni scheda ha Intervento non vuoto con fonte citata).
- Estratti fonti: `_hp_scratch/weishaupt_83296208_p84.txt`, `_p82.txt`, `elm_6720611688_p40.txt`, `elm_6720611689_p50.txt`, `_p51.txt`.

## 7. Verifiche (esito)

| Verifica | Esito |
|---|---|
| `node --check assets/carm-assist/js/extra-data.js` | PASS |
| `node tools/check_data.js` | PASS — 53 marche, 470 modelli, 2991 codici, 0 duplicati identici, 247 gruppi varianti (conteggi invariati: solo approfondimento, nessun codice aggiunto/rimosso) |
| `node --test test/regression.cjs test/interventi.cjs` | PASS 13/13 |
| `flutter test --no-pub` | PASS 22/22 («All tests passed!») |
| Verifica mirata dati (45 schede, Intervento + fonte) | PASS 45/45 |
| Ricerche reali in browser a 390/1360 px | **NON ESEGUITO** — il browser di anteprima apre `index.html` ma l'app non renderizza (richiede il bridge WebView Flutter); sostituito dalla verifica mirata a livello dati 45/45 |
| Installazione fisica Galaxy A16 | NON ESEGUITA (non pertinente a questo lotto) |

## 8. Lacune e candidati per lotti futuri

- Codici Weishaupt documentati nelle fonti ma **assenti dal catalogo**: p.84 — F31, F38, F39, F41, F43, F44; p.82 — W15, W16, W80, W81, W82. Possibile lotto 4. Nota: W15 è citato dal testo di F15 ma non è ancora in catalogo.
- Il checkout locale è indietro rispetto a `github/master`; nessuna pubblicazione eseguita.

## 9. Passaggio di consegne

- Versione: nessuna nuova release preparata (solo dati catalogo). `pubspec.yaml` e `versioni[]` non toccati.
- Cosa manca: approvazione esplicita di Dona per qualsiasi commit/push/release; verifica UI in browser reale (bridge Flutter) e test fisico non eseguiti in questo lotto.
- Risultati salvati in: questo audit, `_hp_scratch/` (backup, script, delta, verifica mirata, estratti fonti).