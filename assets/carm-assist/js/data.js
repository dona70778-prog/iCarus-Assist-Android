/*
 * Carm Assist — Banca dati marche, modelli, codici errore, guasti comuni.
 * I codici riportati sono quelli più diffusi nella documentazione tecnica pubblica
 * dei costruttori: vanno SEMPRE verificati sul manuale dello specifico modello
 * prima di qualsiasi intervento. Gli interventi su apparecchi a gas vanno eseguiti
 * da personale abilitato ai sensi del DM 37/08.
 */
(function () {
  "use strict";

  function slug(s) {
    return s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  // m(nome, tipo, combustibile, potenza, note)
  function m(nome, tipo, combustibile, potenza, note) {
    return { nome: nome, tipo: tipo, combustibile: combustibile, potenza: potenza, note: note };
  }
  // c(codice, descrizione, causa, soluzione, gravita, modelli, fonte)
  function c(codice, descrizione, causa, soluzione, gravita, modelli, fonte) {
    return { codice: codice, descrizione: descrizione, causa: causa, soluzione: soluzione, gravita: gravita, modelli: modelli || [], fonte: fonte || "" };
  }
  // d(titolo, tipo, pdf)  pdf: URL diretto al PDF ufficiale (opzionale)
  function d(titolo, tipo, pdf) {
    return { titolo: titolo, tipo: tipo, pdf: pdf || "" };
  }
  function marca(nome, paese, sito, note, modelli, codici, documenti, logo) {
    return { id: slug(nome), nome: nome, paese: paese, sito: sito, note: note, modelli: modelli, codici: codici, documenti: documenti, logo: logo };
  }

  const MAN_BOSCH_7000I = "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720882407";
  const BOSCH_7000I_MODELS = ["Condens 7000i W 24", "Condens 7000i W 30"];
  const BOSCH_7000I_5000 = ["Condens 7000i W 24", "Condens 7000i W 30", "Condens 5000 W 30"];
  const MAN_BOSCH_CURRENT = "https://bosch-it-it-b.boschhc-documents.com/download/file/file/6720878837.pdf";
  const BOSCH_CURRENT_MODELS = [
    "Condens 5700i W 24", "Condens 5700i W 35",
    "Condens 4300i W 24", "Condens 4300i W 30",
    "Condens 2300 W 24", "Condens 2300 W 30",
    "Condens 2300 W Balcony 24", "Condens 5700i WT 24",
    "Condens 5300i WT 24", "Condens 5700i WT 24/42 S"
  ];
  const MAN_BOSCH_1200 = "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721859790";
  const MAN_BOSCH_5300WT = "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805081";
  const MAN_BOSCH_4600 = "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720820661";
  const MAN_BOSCH_5000 = "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720882974";
  const BOSCH_1200_MODELS = [
    "Condens 1200 W 24", "Condens 1200 W 32",
    "Condens 2300 W 24", "Condens 2300 W 30", "Condens 2300 W Balcony 24",
    "Condens 5700i WT 24"
  ];
  const BOSCH_1200_5300 = [
    "Condens 1200 W 24", "Condens 1200 W 32",
    "Condens 2300 W 24", "Condens 2300 W 30", "Condens 2300 W Balcony 24",
    "Condens 5300i WT 24", "Condens 5700i WT 24"
  ];
  const BOSCH_5300WT_MODELS = ["Condens 5300i WT 24", "Condens 5700i WT 24", "Condens 5300i WM 24/210", "Condens 5300i WM 24/100 S"];
  const BOSCH_4600_MODELS = ["Therm 4600 S 12", "Therm 4600 S 15", "Therm 4600 S 18"];
  const BOSCH_5000_MODELS = ["Condens 5000 W 30", "Condens 5000 W 21/27"];
  const BOSCH_5000_2127 = ["Condens 5000 W 21/27"];
  const MAN_BOSCH_9000I = "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720889283";
  const BOSCH_9000I_MODELS = ["Condens 9000iW 20 E 23", "Condens 9000iW 30 E 23"];
  const BOSCH_6600_MODELS = ["Therm 6600 S 12", "Therm 6600 S 15", "Therm 6600 S 17"];
  const BOSCH_4600_6600 = [
    "Therm 4600 S 12", "Therm 4600 S 15", "Therm 4600 S 18",
    "Therm 6600 S 12", "Therm 6600 S 15", "Therm 6600 S 17"
  ];
  const BOSCH_7000I_5000_S = [
    "Condens 7000i W 24", "Condens 7000i W 30", "Condens 5000 W 30",
    "Therm 4600 S 12", "Therm 4600 S 15", "Therm 4600 S 18",
    "Therm 6600 S 12", "Therm 6600 S 15", "Therm 6600 S 17"
  ];
  const BOSCH_7000I_5000_4600 = [
    "Condens 7000i W 24", "Condens 7000i W 30", "Condens 5000 W 30",
    "Therm 4600 S 12", "Therm 4600 S 15", "Therm 4600 S 18"
  ];
  const MAN_BOSCH_6600 = "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721116157";
  const MAN_BOSCH_CLIMATE = "https://www.bosch-homecomfort.com/us/media/country_pool/documents/climate5000g2_ductless_ac-hp_odu_service_manual_05.2025.pdf";
  const BOSCH_CLIMATE_MODELS = ["Compress 2000 AWF", "Compress 5800i AW", "Compress 7000 AW", "Compress 4000 DW"];
  const MAN_BOSCH_COMPRESS = "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721859588.pdf";
  const BOSCH_COMPRESS_MODELS = ["Compress 2000 AWF"];
  const MAN_BOSCH_COMPRESS_2026 = "https://www.bosch-homecomfort.com/us/media/country_pool/documents/climate5000g2_ductless_ac-hp_odu_service_manual_05.2025.pdf";
  const BOSCH_COMPRESS_2026_MODELS = ["Compress 5800i AW", "Compress 7000 AW", "Compress 4000 DW"];
const MAN_BOSCH_GAZ = "https://www.bosch-homecomfort.com/web-etk/documents/doc?id=173510";
const BOSCH_GAZ_MODELS = ["Gaz 6000 W 24", "Gaz 4000 W 24"];
const BOSCH_GAZ_CODES = [
  c("A4", "Fuoriuscita fumi sul dispositivo di sicurezza del flusso. Sensore temperatura fumi non riconosciuto.", "Sensore temperatura fumi scollegato o cavo interrotto; condotto fumi ostruito.", "Verificare il sensore di temperatura fumi e il cavo di collegamento; controllare il convogliamento dei fumi.", 3, BOSCH_GAZ_MODELS, MAN_BOSCH_GAZ),
  c("A6", "Fuoriuscita fumi dalla camera di combustione. Sensore temperatura camera non riconosciuto.", "Sensore temperatura camera di combustione scollegato o cavo interrotto; condotto fumi ostruito o scambiatore sporco.", "Verificare il condotto fumi, pulire lo scambiatore, controllare il sensore di temperatura della camera e il cavo.", 3, BOSCH_GAZ_MODELS, MAN_BOSCH_GAZ),
  c("A7", "Sonda temperatura acqua calda sanitaria difettosa (ZWA).", "Sonda ACS interrotta o in cortocircuito.", "Verificare la sonda e il cavo di collegamento; sostituire se necessario.", 2, BOSCH_GAZ_MODELS, MAN_BOSCH_GAZ),
  c("Ad", "Sonda temperatura bollitore non riconosciuta (ZSA).", "Sonda bollitore o cavo di collegamento difettosi.", "Verificare la sonda e il cavo di collegamento; sostituire se necessario.", 2, BOSCH_GAZ_MODELS, MAN_BOSCH_GAZ),
  c("b1", "Impostazione errata dei DIP-switch.", "Le impostazioni dei DIP-switch non corrispondono al tipo di apparecchio o al tipo di gas.", "Riconfigurare i DIP-switch secondo il manuale di servizio.", 3, BOSCH_GAZ_MODELS, MAN_BOSCH_GAZ),
  c("CE", "Aumento troppo rapido della temperatura di mandata (controllo gradiente).", "Pressione impianto insufficiente, pompa bloccata o circolazione assente.", "Verificare la pressione dell'impianto, rabboccare se necessario; sbloccare la pompa.", 2, BOSCH_GAZ_MODELS, MAN_BOSCH_GAZ),
  c("E2", "Sonda temperatura di mandata difettosa.", "Sonda NTC di mandata interrotta o in cortocircuito.", "Verificare la sonda e il cavo di collegamento; sostituire se necessario.", 2, BOSCH_GAZ_MODELS, MAN_BOSCH_GAZ),
  c("E9", "Intervento del limitatore di temperatura dello scambiatore.", "Sovratemperatura per pressione insufficiente o circolazione scarsa.", "Verificare la pressione dell'impianto, la pompa e le valvole; spurgo aria; reset dopo raffreddamento.", 3, BOSCH_GAZ_MODELS, MAN_BOSCH_GAZ),
  c("EA", "Fiamma non riconosciuta.", "Rubinetto gas chiuso, pressione gas insufficiente, elettrodi o ionizzazione difettosi.", "Aprire il rubinetto gas, verificare la pressione, gli elettrodi e la ionizzazione; eseguire il reset.", 3, BOSCH_GAZ_MODELS, MAN_BOSCH_GAZ),
];
const MAN_BOSCH_CONDENS2500 = "https://bosch-ru-ru-b.boschhc-documents.com/download/pdf/file/6720866193";
const BOSCH_CONDENS2500_MODELS = ["Condens 2500 W 24"];
const BOSCH_CONDENS2500_CODES = [
  c("A7", "Sonda temperatura acqua calda sanitaria difettosa.", "Sonda ACS interrotta o in cortocircuito.", "Verificare la sonda e il cavo di collegamento; sostituire se necessario.", 2, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("A8", "Comunicazione BUS interrotta", "Cavo di collegamento dell'utenza BUS difettoso o scollegato.", "Controllare il cavo di collegamento dell'utenza BUS e sostituirlo se necessario.", 2, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("Ad", "Sonda temperatura bollitore non riconosciuta (WBC…DE).", "Sonda bollitore o cavo di collegamento difettosi.", "Verificare la sonda e il cavo di collegamento; sostituire se necessario.", 2, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("b2", "Errore dati interno.", "Dati corrotti nella scheda elettronica.", "Ripristinare l'elettronica alle impostazioni di fabbrica (funzione di servizio).", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("b3", "Errore dati interno.", "Dati corrotti nella scheda elettronica.", "Ripristinare l'elettronica alle impostazioni di fabbrica (funzione di servizio).", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("b4", "Errore dati interno.", "Dati corrotti nella scheda elettronica.", "Ripristinare l'elettronica alle impostazioni di fabbrica (funzione di servizio).", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("b5", "Errore dati interno.", "Dati corrotti nella scheda elettronica.", "Ripristinare l'elettronica alle impostazioni di fabbrica (funzione di servizio).", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("b6", "Errore dati interno.", "Dati corrotti nella scheda elettronica.", "Ripristinare l'elettronica alle impostazioni di fabbrica (funzione di servizio).", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("b7", "Errore dati interno.", "Dati corrotti nella scheda elettronica.", "Ripristinare l'elettronica alle impostazioni di fabbrica (funzione di servizio).", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("C4", "Arresto di sicurezza dopo 24 ore di funzionamento continuo", "Bruciatore e ventilatore rimasti in funzione ininterrottamente per 24 ore.", "Nessun intervento: l'apparecchio riprende automaticamente.", 1, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("C6", "Ventilatore non funzionante.", "Ventilatore, connettore/cavo difettoso.", "Controllare e sostituire il cavo del ventilatore con il connettore e il ventilatore se necessario.", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("CC", "Sensore temperatura esterna non riconosciuto.", "Sensore esterno scollegato o cavo interrotto.", "Verificare il sensore esterno e il cavo di collegamento; collegare correttamente ai morsetti A e F.", 2, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("CE", "Pressione di riempimento troppo bassa.", "Impianto sotto 0,5 bar.", "Rabboccare fino a 1-1,5 bar.", 2, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("d3", "Contatto di commutazione esterno intervenuto.", "Contatto esterno scollegato o ponticello mancante.", "Verificare il contatto esterno e il cavo; montare il ponticello.", 2, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("E2", "Sonda temperatura di mandata difettosa.", "Sonda NTC di mandata interrotta o in cortocircuito.", "Verificare la sonda e il cavo di collegamento; sostituire se necessario.", 2, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("E9", "Intervento del limitatore di temperatura dello scambiatore o dei fumi.", "Sovratemperatura per circolazione scarsa, pressione insufficiente o condotto fumi ostruito.", "Verificare pressione, pompa, valvole, limitatore e condotto fumi; spurgo aria; reset dopo raffreddamento.", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("EA", "Fiamma non riconosciuta.", "Rubinetto gas chiuso, pressione gas insufficiente, elettrodi o ionizzazione difettosi.", "Aprire il rubinetto gas, verificare pressione, elettrodi, ionizzazione e condotto fumi; eseguire il reset.", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("F0", "Disfunzione interna.", "Guasto della scheda elettronica.", "Reset di almeno 5 s; verificare connettori e cablaggi; sostituire la scheda se necessario.", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("F1", "Errore dati interno.", "Dati corrotti nella scheda elettronica.", "Ripristinare l'elettronica alle impostazioni di fabbrica (funzione di servizio).", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("F7", "Fiamma rilevata a bruciatore spento.", "Elettrodi sporchi, umidità sulla scheda, sistema aria/fumi non corretto.", "Pulire o sostituire gli elettrodi; asciugare la scheda; verificare il sistema aria/fumi.", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("FA", "Fiamma rilevata dopo lo spegnimento del gas.", "Valvola gas che non chiude, elettrodi o cavi difettosi, sifone condensa ostruito.", "Controllare e sostituire la valvola gas; pulire il sifone; verificare elettrodi e cablaggi.", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("Fd", "Reset prolungato (≥5 s) o cavo STB/valvola gas in corto.", "Pulsante OK tenuto premuto troppo a lungo o cavo in cortocircuito.", "Premere nuovamente il pulsante OK; verificare il cablaggio della STB e della valvola gas.", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
  c("P", "Tipo di apparecchio non definito.", "Configurazione del tipo di apparecchio mancante.", "Impostare il tipo di apparecchio (funzione di servizio E.1).", 3, BOSCH_CONDENS2500_MODELS, MAN_BOSCH_CONDENS2500),
];
const MAN_BOSCH_THERM4000S = "https://www.bosch-homecomfort.com/web-etk/documents/doc?id=265245";
const BOSCH_THERM4000S_MODELS = ["Therm 4000 S 11", "Therm 4000 S 14"];
const BOSCH_THERM4000S_CODES = [
  c("A0", "Sensore temperatura ingresso/uscita acqua danneggiato.", "Sensore di temperatura o connessioni difettosi.", "Verificare il sensore di temperatura e le connessioni; rivolgersi al tecnico autorizzato.", 2, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("A1", "Temperatura eccessiva nel corpo (esterno troppo caldo, calcare).", "Alta temperatura esterna o calcificazione del corpo interno.", "L'apparecchio regola automaticamente la potenza per evitare il surriscaldamento.", 2, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("A4", "Sensore temperatura aria nel corpo difettoso.", "Sensore di temperatura aria scollegato o difettoso.", "Verificare il sensore di temperatura e le connessioni.", 2, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("A7", "Sensore temperatura acqua calda difettoso.", "Sonda ACS interrotta o in cortocircuito.", "Verificare il sensore di temperatura e le connessioni.", 2, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("A9", "Sensore temperatura acqua calda montato male. Bassa pressione gas.", "Montaggio errato del sensore o pressione gas insufficiente.", "Verificare il montaggio e la pressione di alimentazione gas.", 3, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("C7", "Ventilatore non funzionante.", "Ventilatore o connessioni difettosi.", "Verificare le connessioni del ventilatore; chiudere e riaprire il rubinetto acqua calda.", 3, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("SC", "Portata acqua superiore al limite massimo.", "Flusso d'acqua eccessivo.", "Verificare il filtro/limitatore di portata.", 2, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("CF", "Collegamento fumi ostruito. Aria insufficiente.", "Ostruzione nel condotto fumi o aria insufficiente.", "Rimuovere ostruzioni dal condotto di aspirazione/fumi; premere il reset.", 3, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("E0", "Disfunzione del blocco elettronico.", "Guasto della scheda elettronica.", "Premere il reset; se persiste rivolgersi al tecnico autorizzato.", 3, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("E1", "Sensore temperatura acqua calda segnala surriscaldamento.", "Surriscaldamento della sonda ACS.", "Lasciare raffreddare l'apparecchio e riprovare.", 2, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("E2", "Sensore temperatura acqua fredda difettoso.", "Sonda acqua fredda interrotta o in cortocircuito.", "Verificare il sensore e le connessioni.", 2, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("E4", "Sensore temperatura aria segnala surriscaldamento (fuga fumi).", "Fuga di prodotti di combustione nella camera.", "Spegnere l'apparecchio; rivolgersi al tecnico autorizzato.", 3, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("E9", "Fusibile termico / limitatore di temperatura.", "Intervento del limitatore termico.", "Rivolgersi al tecnico autorizzato.", 3, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("EA", "Nessuna fiamma rilevata.", "Rubinetto gas chiuso, pressione gas insufficiente, elettrodi difettosi.", "Verificare pressione gas, alimentazione, elettrodi; premere il reset.", 3, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("EC", "Caduta di ionizzazione durante il funzionamento.", "Tipo di gas errato, pressione gas, installazione accensione, evacuazione fumi.", "Verificare tipo gas, pressione gas, accensione e convogliamento fumi.", 3, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("EE", "Elettrovalvola modulante non collegata.", "Collegamenti alla valvola o al blocco di controllo difettosi.", "Verificare i collegamenti alla valvola e al blocco di controllo.", 3, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("EF", "Apparecchio per gas naturale collegato a GPL.", "Tipo di gas non corrispondente.", "Rivolgersi al tecnico autorizzato.", 3, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("F7", "Fiamma rilevata con apparecchio scollegato.", "Elettrodi o cavi difettosi, condotto fumi ostruito.", "Verificare elettrodi, cavi, condotto fumi; premere il reset.", 3, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("F9", "Elettrovalvola di sicurezza non collegata.", "Collegamenti alle valvole o al blocco di controllo difettosi.", "Verificare le 3 connessioni alle valvole e al blocco di controllo.", 3, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("FA", "Valvola gas difettosa.", "Guasto della valvola gas.", "Rivolgersi al tecnico autorizzato.", 3, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
  c("FC", "Tasto premuto per oltre 30 secondi.", "Pulsante tenuto premuto troppo a lungo.", "Rilasciare il tasto.", 1, BOSCH_THERM4000S_MODELS, MAN_BOSCH_THERM4000S),
];
  const BOSCH_CURRENT_CODES = [
    c("207", "Pressione d'esercizio insufficiente", "Impianto scarico, perdita nel circuito o sensore di pressione difettoso.", "Riempire e sfiatare l'impianto; se il valore resta errato sostituire il sensore di pressione.", 2, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("212", "Aumento di temperatura troppo rapido sulla sonda di sicurezza o di mandata", "Valvole di intercettazione chiuse o circolazione assente nel circuito primario.", "Aprire le valvole di intercettazione, verificare il circolatore e la circolazione dell'impianto.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("214", "Ventilatore spento durante il tempo di sicurezza", "Ventilatore, connettore/cavo difettoso o tensione di rete non corretta.", "Controllare e sostituire il ventilatore se necessario; verificare cablaggio e tensione di rete.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("215", "Ventilatore troppo veloce", "Ventilatore difettoso o tensione di alimentazione non conforme.", "Sostituire il ventilatore e verificare che la tensione di rete corrisponda al valore previsto.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("224", "Intervento del limitatore di sicurezza fumi o del limitatore di temperatura dello scambiatore primario", "Valvola del circuito di riscaldamento chiusa, pressione acqua insufficiente, circolazione assente o limitatore/cablaggio difettoso.", "Aprire la valvola del circuito, rabboccare l'impianto, verificare limitatore e cablaggio, disaerare con la funzione di servizio.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("227", "Fiamma non riconosciuta dopo i tentativi di accensione", "Rubinetto gas chiuso, pressione gas errata, elettrodi o ionizzazione difettosi, scarico fumi o rapporto gas/aria non corretti, valvola gas guasta.", "Verificare rubinetto e pressione gas, segnale di ionizzazione, elettrodi e cablaggi, sistema aria/fumi, rapporto gas/aria, pulizia scambiatore e valvola gas; eseguire il reset.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("228", "Segnale di fiamma presente con bruciatore spento", "Elettrodi o cavo di collegamento difettosi, valvola gas che non chiude o elettronica guasta.", "Verificare l'eventuale presenza di fiamma, controllare e sostituire elettrodi, cavo, valvola gas ed elettronica.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("229", "Fiamma spenta durante il funzionamento del bruciatore", "Rubinetto gas chiuso, pressione gas insufficiente, ionizzazione/elettrodi, messa a terra, valvola gas, aria comburente o scambiatore sporco.", "Aprire il gas, misurare la pressione di collegamento, controllare ionizzazione, elettrodi e messa a terra, valvola gas, condotti aria/fumi e pulizia scambiatore.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("232", "Generatore bloccato da contatto di commutazione esterno", "Spina del contatto esterno scollegata, ponticello mancante, pompa scarico condensa o controllo di temperatura esterna difettosi.", "Inserire la spina, montare il ponticello, controllare la pompa condensa e il controllo di temperatura esterna.", 2, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("233", "Disfunzione della chiave di codifica o dell'elettronica dell'apparecchio", "Chiave di codifica assente o errata, oppure elettronica dell'apparecchio difettosa.", "Controllare la presenza e il tipo di chiave di codifica; eventualmente sostituire elettronica o chiave.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("234", "Disfunzione elettrica della valvola del gas", "Cavo di collegamento o valvola del gas difettosi.", "Controllare e sostituire il cavo di collegamento o la valvola del gas.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("238", "Elettronica dell'apparecchio difettosa", "Guasto interno dell'elettronica di controllo.", "Sostituire l'elettronica dell'apparecchio.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("264", "Convogliamento dell'aria assente durante il funzionamento", "Ventilatore, pressostato aria, flessibile pressione o condotti di aspirazione/scarico ostruiti o scollegati.", "Controllare ventilatore e pressostato aria, ricollegare i flessibili e rimuovere le ostruzioni nei condotti.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("269", "Controllo di fiamma", "Elettronica di rilevazione fiamma difettosa.", "Resettare l'elettronica; se l'anomalia persiste sostituirla.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("273", "Controllo di sicurezza dopo 24 ore di funzionamento continuo", "Bruciatore e ventilatore sono rimasti accesi ininterrottamente per 24 ore; l'apparecchio esegue un controllo di sicurezza.", "Nessun intervento: l'apparecchio riprende automaticamente.", 1, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("281", "Circolatore bloccato o funzionamento a secco", "Blocco meccanico del circolatore o assenza d'acqua nel circuito.", "Sostituire il circolatore se bloccato e sfiatare l'impianto.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("306", "Fiamma rilevata dopo lo spegnimento del gas", "Valvola gas che non chiude, elettrodi/cavo difettosi o elettronica guasta.", "Controllare e sostituire valvola gas, elettrodi, cavo ed elettronica.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("328", "Tensione di rete temporaneamente interrotta", "Interruzione o calo dell'alimentazione elettrica domestica.", "Verificare che l'alimentazione elettrica del generatore non subisca interruzioni.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("341", "Aumento della temperatura del generatore troppo veloce in riscaldamento", "Rubinetti di manutenzione chiusi, circolatore scollegato o curve caratteristiche non adatte all'impianto.", "Aprire i rubinetti, collegare o sostituire il circolatore e adattare le curve al sistema.", 2, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("350", "Cortocircuito della sonda di temperatura di mandata", "Sonda di mandata, cavo di collegamento o dispositivo di controllo difettosi.", "Sostituire la sonda di mandata, il relativo cavo o il dispositivo di controllo.", 2, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("351", "Interruzione della sonda di temperatura di mandata", "Spina scollegata, sonda o cavo di collegamento interrotti.", "Inserire la spina e sostituire sonda o cavo se necessario.", 2, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("356", "Tensione di alimentazione del generatore insufficiente", "Tensione di rete inferiore a circa 196 VAC.", "Garantire una tensione di alimentazione di almeno 196 VAC.", 2, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("360", "Chiave di codifica errata", "Chiave di codifica non corretta per l'apparecchio.", "Controllare la chiave di codifica e sostituirla se necessario.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("365", "Elettrovalvola EV1 non a tenuta", "Valvola del gas, elettrodi/cavo o elettronica difettosi.", "Controllare e sostituire valvola gas, elettrodi, cavo ed elettronica.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("604", "Disfunzione dell'automatismo di combustione", "Guasto del sistema di controllo combustione.", "Resettare l'apparecchio; se l'anomalia persiste sostituire l'automatismo di combustione.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("815", "Sonda di temperatura del compensatore idraulico difettosa", "Configurazione idraulica errata o sonda in cortocircuito/interrotta.", "Controllare la configurazione idraulica e la sonda; sostituirla se difettosa.", 2, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("1013", "Tempo massimo di durata di combustione raggiunto", "È stata raggiunta la durata massima di funzionamento prima della manutenzione.", "Eseguire la manutenzione e ripristinare l'avviso.", 1, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("1017", "Pressione dell'acqua troppo bassa", "Impianto scarico, perdite o sensore di pressione difettoso.", "Rabboccare e sfiatare l'impianto; controllare e sostituire il sensore di pressione se necessario.", 2, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("1018", "Intervallo di manutenzione scaduto", "È stato raggiunto l'intervallo di manutenzione programmato.", "Eseguire la manutenzione e ripristinare l'avviso.", 1, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("1021", "Sonda di temperatura dell'accumulo o dell'acqua calda sanitaria difettosa", "Spina scollegata, sonda mal posizionata o cavo difettoso.", "Inserire correttamente le spine, verificare posizione e funzionamento della sonda e del cavo.", 2, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("1037", "Sonda di temperatura esterna difettosa con funzionamento sostitutivo attivo", "Sonda esterna scollegata, cablaggio interrotto, morsetti corrosi o sonda guasta.", "Ripristinare il cablaggio, pulire i morsetti e sostituire la sonda o il termoregolatore se necessario.", 1, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("1065", "Sonda della pressione dell'acqua difettosa o non collegata", "Spina scollegata, cavo difettoso o sensore di pressione guasto.", "Inserire la spina, controllare il cavo e sostituire il sensore se necessario.", 2, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("2085", "Errore interno", "Guasto interno dell'automatismo di combustione.", "Riarmare, togliere tensione per 30 secondi; se persiste sostituire l'automatismo.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("2910", "Disfunzione del sistema di aspirazione aria/evacuazione fumi", "Condotti ostruiti o non corretti, ventilatore difettoso.", "Controllare condotti e ventilatore, rimuovere i depositi e ripristinare il condotto.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("2910", "Disfunzione del sistema di aspirazione aria/evacuazione fumi", "Condotti ostruiti o non corretti, ventilatore difettoso.", "Controllare condotti e ventilatore, rimuovere i depositi e ripristinare il condotto.", 3, BOSCH_7000I_5000_S, MAN_BOSCH_CURRENT),
    c("2946", "Chiave di codifica errata", "Chiave di codifica non riconosciuta o non corretta.", "Sostituire il modulo di identificazione/chiave di codifica.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("2950", "Nessun segnale di fiamma dopo la fase di avvio", "Rapporto gas/aria non corretto.", "Impostare correttamente il rapporto gas/aria.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("2951", "Troppe interruzioni di fiamma", "Gas, ionizzazione, elettrodi, messa a terra, valvola gas, aria comburente o scambiatore.", "Verificare alimentazione gas, ionizzazione, elettrodi, valvola gas, condotti aria/fumi e pulizia scambiatore.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("2963", "Sonda di temperatura di mandata/scambiatore fuori dal campo ammesso", "Spina scollegata, sonda mal posizionata o difettosa, cavo interrotto.", "Inserire la spina, verificare posizione e funzionamento della sonda e del cavo.", 2, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("2965", "Temperatura di mandata troppo elevata", "Circolazione insufficiente, impostazione del circolatore non corretta o sonda difettosa.", "Garantire la circolazione, correggere l'impostazione del circolatore e verificare la sonda di mandata.", 3, BOSCH_CURRENT_MODELS, MAN_BOSCH_CURRENT),
    c("200", "Generatore di calore in modo riscaldamento", "Stato normale", "Nessun intervento", 1, ["Condens 5700i WT 24"], "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805079"),
    c("201", "Generatore di calore in funzione ACS", "Stato normale", "Nessun intervento", 1, ["Condens 5700i WT 24"], "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805079"),
    c("202", "Apparecchio in programma di ottimizzazione commutazione", "Stato normale", "Nessun intervento", 1, ["Condens 5700i WT 24"], "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805079"),
    c("203", "Apparecchio pronto, nessun fabbisogno", "Stato normale", "Nessun intervento", 1, ["Condens 5700i WT 24"], "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805079"),
    c("204", "Temperatura di mandata superiore al nominale", "Stato normale", "Nessun intervento", 1, ["Condens 5700i WT 24"], "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805079"),
    c("208", "Richiesta calore prova combustione", "Stato normale", "Nessun intervento", 1, ["Condens 5700i WT 24"], "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805079"),
    c("235", "Conflitto versione elettronica/modulo identificazione", "Modulo identificazione errato o non valido", "Controllare il modulo di identificazione/chiave di codifica; montare la combinazione valida dal dispositivo di controllo", 3, ["Condens 5700i WT 24"], "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805079"),
    c("268", "Test componente attivato", "Stato di test", "Nessun intervento", 1, ["Condens 5700i WT 24"], "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805079"),
    c("1032", "Sonda temperatura acqua fredda sanitaria difettosa", "Spina scollegata, sonda mal posizionata, cavo difettoso", "Inserire correttamente la spina sulla sonda; controllare e sostituire la sonda e il cavo", 2, ["Condens 5700i WT 24"], "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805079"),
    c("2968", "L'acqua di riscaldamento viene rabboccata", "Stato normale", "Nessun intervento", 1, ["Condens 5700i WT 24"], "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805079"),
    c("2969", "Numero massimo procedure di rabbocco raggiunto", "Stato normale", "Nessun intervento", 1, ["Condens 5700i WT 24"], "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805079"),
    c("2970", "Perdita di pressione troppo rapida nell'impianto di riscaldamento", "Perdite nell'impianto", "Controllare la tenuta ermetica dell'impianto di riscaldamento", 2, ["Condens 5700i WT 24"], "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805079"),
    c("3071", "Comunicazione con telecomando assente", "Configurazione errata o cablaggio difettoso", "Controllare la configurazione; controllare il cablaggio", 2, ["Condens 5700i WT 24"], "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805079")


  ];

  const marche = [
    marca("Ar-Therm", "Italia", "https://www.ar-therm.it",
      "Caldaie murali e a basamento per uso residenziale.",
      [
        m("Miny 24", "Caldaia murale", "Metano", "24", "Camera stagna"),
        m("Elite Cond 25", "Caldaia murale", "Metano/GPL", "25", "Condensazione"),
        m("Murena 28 K", "Caldaia murale", "Metano", "28", "Condensazione con sanitario istantaneo")
      ],
      [
        c("E1", "Mancata accensione", "Gas o elettrodi", "Verificare gas ed elettrodi. Reset.", 3),
        c("E4", "Bassa pressione", "Impianto scarico", "Ripristinare la pressione a 1-1,5 bar.", 2),
        c("E2", "Sovratemperatura", "Circolazione assente", "Controllare pompa e valvole.", 3),
        c("E3", "Errore ventilatore/pressostato", "Ventilatore fermo o tubetto staccato", "Verificare ventilatore e tubetto del pressostato fumi.", 3),
        c("E5", "Sonda mandata guasta", "NTC fuori range", "Misurare e sostituire la sonda.", 2)
      ],
      [
        d("Elite Cond - Manuale utente (IT)", "Manuale uso")
      ]
    ),

    marca("Ariston", "Italia", "https://www.ariston.com",
      "Genus, Clas e Cares; scaldacqua elettrici Velis/Lydos/Andris e a gas Next Evo/Fast Evo.",
      [
        m("Genus One 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione con connettività"),
        m("Genus One 30", "Caldaia murale", "Metano", "30", "Condensazione, abitazioni grandi"),
        m("Clas One 30", "Caldaia murale", "Metano", "30", "Condensazione compatta"),
        m("Cares X 24 FF", "Caldaia murale", "Metano", "24", "Camera stagna, tradizionale"),
        m("Velis Evo 80", "Scaldacqua elettrico", "Elettrico", "1,5", "Doppio serbatoio, Wi-Fi"),
        m("Lydos Hybrid 80", "Scaldacqua elettrico", "Elettrico", "1,5", "Pompa di calore integrata"),
        m("Next Evo X 11", "Scaldacqua a gas", "Metano", "11", "Istantaneo, display touch"),
        m("Fast Evo ONT 11", "Scaldacqua a gas", "Metano", "11", "Camera aperta economico"),
        m("Genus One 35", "Caldaia murale", "Metano/GPL", "35", "Condensazione, camera stagna"),
        m("Genus One Net 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione con connettività Wi-Fi"),
        m("Genus One Net 30", "Caldaia murale", "Metano/GPL", "30", "Condensazione con connettività Wi-Fi"),
        m("Genus One Net 35", "Caldaia murale", "Metano/GPL", "35", "Condensazione con connettività Wi-Fi")
      ],
      [
        c("101", "Sovratemperatura riscaldamento", "Termostato di sicurezza, circolazione scarsa", "Verificare pompa e valvole di zona; riarmare a caldaia fredda.", 3),
        c("103", "Circolazione insufficiente", "Pompa, filtri, valvole chiuse", "Pulire il filtro sul ritorno, sbloccare la pompa, aprire le valvole.", 2),
        c("104", "Sonda sanitario aperta", "NTC ACS interrotta o scollegata", "Controllare connettore e resistenza, sostituire la sonda.", 2),
        c("105", "Sonda riscaldamento aperta", "NTC mandata interrotta", "Misurare e sostituire la sonda di mandata.", 2),
        c("106", "Sonda sanitario cortocircuito", "NTC ACS in corto", "Sostituire la sonda sanitario.", 2),
        c("108", "Pressione circuito insufficiente", "Pressione sotto 0,6 bar", "Riempire a 1,2 bar dal rubinetto di carico.", 2),
        c("109", "Sovrapressione impianto", "Vaso espansione o carico aperto", "Verificare vaso di espansione e chiusura rubinetto di carico.", 2),
        c("110", "Sovratemperatura circuito primario", "Circolazione nulla o scambiatore ostruito", "Verificare pompa e pulire lo scambiatore. Riarmo dopo raffreddamento.", 3),
        c("201", "Sonda sanitaria in cortocircuito", "NTC ACS guasta", "Misurare e sostituire la sonda sanitario.", 2),
        c("205", "Sonda fumi / sicurezza", "NTC scarico fumi fuori range", "Verificare condotto fumi e sonda di scarico.", 3),
        c("301", "Errore di configurazione scheda", "Scheda non configurata", "Controllare parametri da menu tecnico.", 2),
        c("305", "Errore scheda elettronica", "Guasto interno scheda", "Togliere alimentazione 1 minuto; se torna, sostituire la scheda.", 3),
        c("501", "Mancata accensione", "Gas, elettrodo o scheda accensione", "Verificare gas ed elettrodo di accensione/rivelazione. Reset. Controllare la terra.", 3),
        c("502", "Fiamma parassita", "Rilevazione fiamma a bruciatore spento", "Verificare elettrodo e scheda; asciugare eventuale umidità.", 3),
        c("107", "Circolazione insufficiente", "Circolazione insufficiente nel circuito primario.", "Verificare pompa e valvole di zona.", 2),
        c("112", "Circuito aperto o cortocircuito sonda ritorno", "Sonda ritorno riscaldamento.", "Verificare la sonda e il cablaggio.", 2),
        c("114", "Circuito aperto o cortocircuito sonda esterna", "Sonda esterna.", "Verificare la sonda e il cablaggio.", 2),
        c("116", "Termostato pavimento aperto", "Termostato pavimento.", "Verificare il termostato pavimento.", 2),
        c("118", "Problema alle sonde circuito primario", "Sonde circuito primario.", "Verificare le sonde del circuito primario.", 2),
        c("203", "Circuito aperto o cortocircuito sonda bollitore (SYSTEM)", "Sonda bollitore.", "Verificare la sonda e il cablaggio.", 2),
        c("208", "Sovratemperatura bollitore (SYSTEM)", "Sovratemperatura bollitore.", "Verificare la circolazione e il bollitore.", 3),
        c("302", "Errore di comunicazione", "Comunicazione interna.", "Togliere alimentazione 1 minuto; se persiste sostituire la scheda.", 3),
        c("303", "Errore scheda principale", "Guasto scheda principale.", "Togliere alimentazione 1 minuto; se persiste sostituire la scheda.", 3),
        c("304", "Troppi tentativi di RESET", "Numero massimo di reset raggiunto.", "Attendere prima di riprovare il reset.", 2),
        c("306", "Errore scheda principale", "Guasto scheda principale.", "Togliere alimentazione 1 minuto; se persiste sostituire la scheda.", 3),
        c("307", "Errore scheda principale", "Guasto scheda principale.", "Togliere alimentazione 1 minuto; se persiste sostituire la scheda.", 3),
        c("313", "Tensione di alimentazione inferiore al valore limite", "Tensione insufficiente.", "Verificare l'alimentazione elettrica.", 3),
        c("411", "Circuito aperto o cortocircuito sonda ambiente Zona 1", "Sonda ambiente Zona 1.", "Verificare la sonda e il cablaggio.", 2),
        c("412", "Circuito aperto o cortocircuito sonda ambiente Zona 2", "Sonda ambiente Zona 2.", "Verificare la sonda e il cablaggio.", 2),
        c("413", "Circuito aperto o cortocircuito sonda ambiente Zona 3", "Sonda ambiente Zona 3.", "Verificare la sonda e il cablaggio.", 2),
        c("503", "Rilevamento fiamma con valvola gas chiusa (dopo 20 s con errore 502)", "Fiamma parassita persistente.", "Verificare elettrodo e scheda; asciugare eventuale umidità.", 3),
        c("504", "Distacco fiamma (dopo 6 volte 5P3)", "Distacco fiamma ripetuto.", "Verificare elettrodi, valvola gas e condotto fumi.", 3),
        c("5P5", "Pressione alimentazione gas bassa", "Pressione gas insufficiente.", "Verificare la pressione di alimentazione gas.", 3),
        c("5P6", "Accensione fallita", "Accensione non riuscita.", "Verificare gas, elettrodi e valvola gas; eseguire il reset.", 3),
        c("611", "Warning ventilatore - anomalia ingresso aria/evacuazione fumi", "Anomalia su ingresso aria o evacuazione fumi.", "Verificare condotti e ventilatore; la caldaia si spegne per 20 minuti.", 3),
        c("612", "Velocità ventilatore insufficiente", "Velocità ventilatore.", "Verificare il ventilatore e i condotti.", 3),
      ],
      [
        d("Genus One - Manuale utente (IT)", "Manuale uso"),
        d("Genus One - Manuale installatore (IT)", "Manuale tecnico"),
        d("Next Evo X - Manuale installazione (IT)", "Manuale tecnico"),
        d("CARES PREMIUM IN - Manuale installazione e manutenzione (IT)", "Manuale installazione e manutenzione", "https://www.ariston.com/content/dam/ariston/it/products/boilers/condensation/cares-premium-in/manuale-installazione-e-manutenzione-cares-premium-in.pdf"),
        d("Genus One Net - Libretto installatore (IT)", "Manuale installatore (IT)", "https://www.ariston.com/content/dam/ariston/it/products/boilers/condensation/genus-one-net-it/libretto-installatore-genus-one-2b-net.pdf")
      ]
    ),

    marca("Baltur", "Italia", "https://www.baltur.it",
      "Storico specialista di bruciatori; caldaie a condensazione e a basamento.",
      [
        m("Super Eco 24 K", "Caldaia murale", "Metano/GPL", "24", "Condensazione"),
        m("Perfecta ECO PLUS 25 SK", "Caldaia murale", "Metano", "25", "Condensazione H2 Ready 20%, camera stagna"),
        m("Perfecta ECO PLUS 35 SK", "Caldaia murale", "Metano", "35", "Condensazione H2 Ready 20%, camera stagna"),
        m("Tbn 24", "Caldaia murale", "Metano", "24", "Camera stagna"),
        m("Bruciatore TBG 45", "Bruciatore", "Metano", "45-90", "Bruciatore monostadio"),
        m("Bruciatore TBL 85", "Bruciatore", "Gasolio", "85-200", "Bruciatore bistadio")
      ],
      [
        c("01", "Blocco bruciatore", "Mancata accensione del bruciatore", "Premere lo sblocco sulla centralina. Verificare gas ed elettrodi.", 3),
        c("02", "Fotocellula fiamma", "Fotocellula sporca o guasta", "Pulire la fotocellula e verificarne il segnale; sostituirla se necessaria.", 3),
        c("03", "Pressostato aria", "Pressione aria insufficiente o tubetto staccato", "Verificare il ventilatore e il tubetto del pressostato.", 3),
        c("04", "Valvola gas / pressione", "Pressione gas fuori range o valvola guasta", "Misurare la pressione gas e controllare le bobine della valvola.", 3),
        c("05", "Sovratemperatura", "Termostato di sicurezza intervenuto", "Controllare circolazione e riarmare il termostato.", 3),
        c("06", "Mancanza tensione rete", "Alimentazione assente", "Verificare fusibili e interruttore generale.", 2),
        c("10", "Sensore sonda esterna guasto", "Sonda esterna.", "Controllare il sensore.", 2),
        c("12", "Mancata commutazione pressostato differenziale", "Pressostato differenziale.", "Controllare il pressostato.", 3),
        c("13", "Contatti incollati pressostato differenziale", "Pressostato differenziale.", "Vedere interventi E12.", 3),
        c("15", "Errore comando valvola gas", "Valvola gas.", "Verificare collegamenti.", 3),
        c("18", "Riempimento automatico in corso", "Riempimento.", "Attendere fine ciclo.", 1),
        c("19", "Anomalia fase riempimento", "Riempimento.", "Controllare rubinetto.", 2),
        c("20", "Sensore NTC mandata guasto", "Sonda mandata.", "Controllare sonda e cablaggio.", 2),
        c("28", "Sensore NTC fumi guasto", "Sonda fumi.", "Controllare sonda NTC fumi.", 3),
        c("40", "Sensore NTC ritorno guasto", "Sonda ritorno.", "Vedere interventi E20.", 2),
        c("50", "Sensore NTC sanitario guasto", "Sonda sanitario.", "Vedere interventi E20.", 2),
        c("53", "Condotto fumi ostruito", "Scarico fumi.", "Togliere alimentazione; se persiste contattare assistenza.", 3),
        c("55", "Scheda elettronica non tarata", "Scheda.", "Attivare calibrazione automatica.", 3),
        c("92", "Anomalia fumi durante calibrazione", "Ricircolo fumi.", "Controllare ricircoli fumi.", 3),
        c("109", "Presenza d'aria nel circuito", "Aria nel circuito.", "Verificare pompa e cablaggio.", 2),
        c("110", "Intervento termostato sicurezza per sovratemperatura", "Termostato sicurezza.", "Verificare pompa e cablaggio.", 3),
        c("117", "Pressione circuito troppo alta (>2,7 bar)", "Pressione eccessiva.", "Verificare pressione.", 2),
        c("118", "Pressione circuito troppo bassa", "Pressione insufficiente.", "Riempire; verificare pressostato.", 2),
        c("125", "Intervento sicurezza per mancanza circolazione", "Mancanza circolazione.", "Vedere interventi E109.", 3),
        c("128", "Perdita di fiamma", "Perdita di fiamma.", "Controllare elettrodo e cablaggio.", 3),
        c("129", "Perdita di fiamma in accensione", "Perdita di fiamma.", "Controllare elettrodi e ricircoli.", 3),
        c("130", "Intervento sonda NTC fumi per sovratemperatura", "Sonda fumi.", "Verificare scambio termico.", 3),
        c("133", "Mancata accensione (5 tentativi)", "Mancata accensione.", "Verificare gas, elettrodi, scarico condensa.", 3),
        c("134", "Valvola gas bloccata", "Valvola gas.", "Verificare pressione gas e elettrodi.", 3),
        c("135", "Errore interno scheda / collegamento valvola gas", "Scheda o valvola gas.", "Verificare collegamenti.", 3),
        c("154", "Test di controllo sonda mandata/ritorno", "Test sonde.", "Vedere interventi E109.", 2),
        c("160", "Anomalia funzionamento ventilatore", "Ventilatore.", "Verificare ventilatore e cablaggio.", 3),
        c("178", "Intervento termostato sicurezza per sovratemperatura su impianto bassa temperatura", "Termostato sicurezza.", "Verificare pompa e circolazione.", 3),
        c("270", "Surriscaldamento scambiatore", "Scambiatore.", "Contattare assistenza.", 3),
        c("317", "Frequenza alimentazione elettrica errata", "Frequenza.", "Verificare alimentazione.", 3),
        c("384", "Fiamma parassita", "Fiamma parassita.", "Controllare valvola gas.", 3),
        c("385", "Tensione di alimentazione troppo bassa", "Tensione.", "Verificare tensione (>175V).", 3),
        c("431", "Sensore scambiatore guasto", "Sensore scambiatore.", "Contattare assistenza.", 2),
      ],
      [
        d("TBG - Manuale bruciatore (IT)", "Manuale tecnico"),
        d("TBL - Manuale bruciatore gasolio (IT)", "Manuale tecnico")
      ]
    ),

    marca("Baxi", "Italia", "https://www.baxi.it",
      "Gamma Luna, Duo-tec e Nuvola; produzione italiana.",
      [
        m("Luna Duo-tec 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione con scambiatore inox"),
        m("Luna Duo-tec 33", "Caldaia murale", "Metano", "33", "Per abitazioni di grande metratura"),
        m("Luna Duo-tec E 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione camera stagna; ACS 24 kW"),
        m("Luna Duo-tec E 28", "Caldaia murale", "Metano/GPL", "28", "Condensazione camera stagna; ACS 28 kW"),
        m("Luna Duo-tec E 33", "Caldaia murale", "Metano/GPL", "33", "Condensazione camera stagna; ACS 33 kW"),
        m("Luna Duo-tec E 40", "Caldaia murale", "Metano/GPL", "40", "Condensazione camera stagna; ACS 40 kW"),
        m("Nuvola Duo-tec+ 24", "Caldaia murale", "Metano", "24", "Con accumulo integrato 40 litri"),
        m("Luna Platinum 1.24", "Caldaia murale", "Metano/GPL", "24", "Condensazione con sonda di sistema"),
        m("Luna 3 Comfort 240 Fi", "Caldaia murale", "Metano", "24", "Camera stagna, alta efficienza"),
        m("Sagitta 24", "Caldaia murale", "Metano", "24", "Camera aperta, economica")
      ],
      [
        c("E01", "Blocco mancata accensione", "Gas assente, elettrodo, scheda di accensione", "Verificare alimentazione gas. Pulire elettrodi. Reset; se persiste controllare la valvola gas.", 3),
        c("E02", "Intervento termostato di sicurezza", "Sovratemperatura per circolazione assente", "Verificare pompa e valvole di zona. Riarmo manuale sul termostato.", 3),
        c("E03", "Errore pressostato fumi (camera stagna)", "Ventilatore o pressostato fumi", "Controllare ventilatore e tubetto del pressostato.", 3),
        c("E04", "Errore pressostato fumi (camera aperta)", "Ventilatore o tubo di ventilazione", "Verificare ventilatore e tubo di aspirazione aria.", 3),
        c("E05", "Sensore NTC sanitario", "Sonda ACS fuori range", "Misurare e sostituire la sonda sanitario.", 2),
        c("E06", "Sensore NTC riscaldamento", "Sonda mandata fuori range", "Misurare e sostituire la sonda di mandata.", 2),
        c("E07", "Sensore fumi", "NTC scarico fumi fuori range", "Verificare sonda fumi e condotto di scarico.", 3),
        c("E10", "Pressione impianto bassa", "Pressione sotto 0,5 bar", "Caricare a 1,5 bar. Cercare perdite e verificare il vaso.", 2),
        c("E20", "Errore fiamma parassita", "Fiamma rilevata a bruciatore spento", "Verificare elettrodo, scheda ed eventuale umidità.", 3),
        c("E25", "Intervento sicurezza sovratemperatura fumi", "Scambiatore intasato o scarico ostruito", "Pulizia scambiatore primario e verifica condotto fumi.", 3),
        c("E35", "Errore fiamma parassita", "Umidità su elettrodo o scheda", "Asciugare/sostituire elettrodo e candeletta. Verificare la scheda.", 3),
        c("E40", "Errore pompa / circolazione", "Pompa bloccata o by-pass chiuso", "Sbloccare la pompa e verificare il by-pass.", 2),
        c("E50", "Sensore NTC sanitario guasto", "Sonda interrotta o in corto", "Misurare la resistenza (10 kOhm a 25 °C) e sostituire se fuori range.", 2),
        c("E78", "Errore scheda / comunicazione", "Scheda guasta o conflitto", "Togliere tensione 1 minuto; se persiste sostituire la scheda.", 3),
        c("10", "Sensore sonda esterna guasto", "Sonda esterna difettosa.", "Chiamare il centro assistenza tecnica autorizzato.", 2),
        c("12", "Mancata commutazione pressostato differenziale idraulico", "Pressostato differenziale idraulico.", "Chiamare il centro assistenza tecnica autorizzato.", 3),
        c("13", "Contatti incollati pressostato differenziale idraulico", "Pressostato differenziale idraulico.", "Vedere interventi riportati in E12.", 3),
        c("15", "Errore comando valvola gas", "Collegamento valvola gas.", "Verificare i collegamenti della valvola gas con la scheda elettronica.", 3),
        c("18", "Riempimento automatico circuito idraulico in corso", "Riempimento impianto in corso.", "Attendere la fine del ciclo di riempimento.", 1),
        c("19", "Anomalia nella fase riempimento impianto", "Fase di riempimento.", "Controllare il rubinetto di riempimento.", 2),
        c("20", "Sensore NTC di mandata guasto", "Sonda NTC mandata.", "Controllare il sensore e il cablaggio.", 2),
        c("28", "Sensore NTC fumi guasto", "Sonda NTC fumi.", "Controllare la sonda NTC fumi e il cablaggio.", 3),
        c("40", "Sensore NTC di ritorno guasto", "Sonda NTC ritorno.", "Vedere interventi riportati in E20.", 2),
        c("50", "Sensore NTC sanitario guasto", "Sonda NTC sanitario.", "Vedere interventi riportati in E20.", 2),
        c("53", "Condotto fumi ostruito", "Ostruzione scarico fumi.", "Togliere alimentazione elettrica; se persiste chiamare assistenza.", 3),
        c("55", "Scheda elettronica non tarata", "Scheda non calibrata.", "Attivare la funzione calibrazione automatica.", 3),
        c("92", "Anomalia fumi durante la fase di calibrazione", "Probabile ricircolo fumi.", "Controllare ricircoli fumi; attivare calibrazione automatica.", 3),
        c("109", "Presenza d'aria nel circuito di caldaia", "Aria nel circuito.", "Verificare funzionamento pompa e cablaggio.", 2),
        c("110", "Intervento termostato di sicurezza per sovratemperatura", "Pompa bloccata o aria nel circuito.", "Verificare pompa, termostato limite e cablaggio.", 3),
        c("117", "Pressione circuito idraulico troppo alta (>2,7 bar)", "Pressione eccessiva.", "Verificare la pressione dell'impianto.", 2),
        c("118", "Pressione circuito idraulico troppo bassa", "Pressione insufficiente.", "Effettuare il riempimento; verificare il pressostato idraulico.", 2),
        c("125", "Intervento di sicurezza per mancanza di circolazione", "Mancanza circolazione.", "Vedere interventi riportati in E109.", 3),
        c("128", "Perdita di fiamma", "Perdita di fiamma.", "Controllare elettrodo di rilevazione e cablaggio.", 3),
        c("129", "Perdita di fiamma in accensione", "Perdita di fiamma in accensione.", "Controllare elettrodi, cablaggio e ricircoli fumi.", 3),
        c("130", "Intervento sonda NTC fumi per sovratemperatura", "Sonda NTC fumi.", "Verificare scambio termico scambiatore; controllare sonda NTC fumi.", 3),
        c("133", "Mancata accensione (5 tentativi)", "Mancata accensione.", "Verificare valvola gas, pressione gas, elettrodi e scarico condensa.", 3),
        c("134", "Valvola gas bloccata", "Valvola gas.", "Verificare pressione gas, elettrodi e cablaggio.", 3),
        c("135", "Errore interno di scheda / collegamento valvola gas", "Scheda o valvola gas.", "Verificare i collegamenti della valvola gas con la scheda.", 3),
        c("154", "Test di controllo sonda mandata/ritorno", "Test sonde.", "Vedere interventi riportati in E109.", 2),
        c("160", "Anomalia funzionamento ventilatore", "Ventilatore.", "Verificare il corretto funzionamento del ventilatore e il cablaggio.", 3),
        c("178", "Intervento termostato di sicurezza per sovratemperatura su impianto bassa temperatura", "Termostato sicurezza.", "Verificare pompa e circolazione acqua nell'impianto a bassa temperatura.", 3),
        c("270", "Surriscaldamento scambiatore", "Scambiatore.", "Chiamare il centro assistenza tecnica autorizzato.", 3),
        c("317", "Frequenza di alimentazione elettrica errata", "Frequenza alimentazione.", "Verificare la frequenza di alimentazione elettrica.", 3),
        c("384", "Fiamma parassita (anomalia interna)", "Fiamma parassita.", "Controllare il corretto funzionamento della valvola gas.", 3),
        c("385", "Tensione di alimentazione troppo bassa", "Tensione insufficiente.", "Verificare la tensione di alimentazione (>175V).", 3),
        c("431", "Sensore scambiatore guasto", "Sensore scambiatore.", "Chiamare il centro assistenza tecnica autorizzato.", 2),
      ],
      [
        d("Luna Duo-tec - Manuale d'uso (IT)", "Manuale uso"),
        d("Luna Duo-tec - Manuale installatore (IT)", "Manuale tecnico"),
        d("Luna Duo-tec - Tabella codici (IT)", "Manuale tecnico", "https://www.baxiboilers.com/sites/default/files/240012485%20IOM%20REV%20C%20BAXI%201.48-60%20GA%20Coil%20Bound.pdf")
      ]
    ),

    marca("Beretta", "Italia", "https://www.berettacaldaie.it",
      "Exclusive, Mynute e Ciao; scaldacqua a gas Idrabagno. Gruppo Carrier.",
      [
        m("Exclusive Green 25", "Caldaia murale", "Metano/GPL", "25", "Condensazione con recuperatore"),
        m("Exclusive Green 30", "Caldaia murale", "Metano", "30", "Condensazione ad alta potenza"),
        m("Exclusive Green E 25 C.S.I.", "Caldaia murale", "Metano/GPL", "25", "Condensazione camera stagna; P nom. 20 kW"),
        m("Exclusive Green E 30 C.S.I.", "Caldaia murale", "Metano/GPL", "30", "Condensazione camera stagna; P nom. 25 kW"),
        m("Exclusive Green E 35 C.S.I.", "Caldaia murale", "Metano/GPL", "35", "Condensazione camera stagna; P nom. 29 kW"),
        m("Mynute X 25C", "Caldaia murale", "Metano", "25", "Condensazione compatta"),
        m("Ciao Green 25 CSI", "Caldaia murale", "Metano", "25", "Camera stagna, qualità/prezzo"),
        m("Idrabagno 11 ESI", "Scaldacqua a gas", "Metano", "11", "Istantaneo a camera aperta"),
        m("Idrabagno 13 ESI", "Scaldacqua a gas", "Metano", "13", "Portata maggiorata")
      ],
      [
        c("01", "Mancata accensione", "Assenza fiamma dopo i tentativi previsti", "Controllare gas ed elettrodi. Reset.", 3),
        c("02", "Termostato di sicurezza", "Sovratemperatura", "Verificare circolazione e riarmare.", 3),
        c("03", "Errore pressostato fumi", "Ventilatore o pressostato", "Controllare ventilatore e tubetto del pressostato.", 3),
        c("04", "Termostato fumi", "Scarico ostruito o scambiatore sporco", "Pulizia e verifica condotto fumi.", 3),
        c("06", "Sonda sanitario guasta", "NTC ACS fuori range", "Sostituire la sonda sanitario.", 2),
        c("10", "Mancata accensione", "Gas, elettrodi, distanza errata", "Controllare gas, elettrodi e distanza (3-4 mm). Reset.", 3),
        c("20", "Termostato limite intervenuto", "Sovratemperatura primario", "Verificare circolazione e by-pass. Riarmo manuale.", 3),
        c("40", "Pressione acqua bassa", "Pressostato acqua aperto", "Caricare a 1-1,5 bar.", 2),
        c("60", "Errore scheda elettronica", "Guasto interno scheda", "Togliere tensione; se persiste sostituire la scheda.", 3),
        c("71", "Sonda mandata guasta", "Valore sonda fuori range", "Controllare connettore e sostituire la sonda NTC.", 2),
        c("77", "Termostato fumi intervenuto", "Scarico ostruito o scambiatore sporco", "Pulizia bruciatore e scambiatore, verifica condotto.", 3),
        c("11", "Fiamma parassita (temporanea)", "Fiamma rilevata a bruciatore spento.", "Verificare elettrodo e scheda.", 2),
        c("12", "Ritentativo in atto (temporanea)", "Ritentativo di accensione in corso.", "Attendere il completamento del ciclo.", 1),
        c("13", "Pressione minima ingresso gas (temporanea)", "Pressione gas in ingresso troppo bassa.", "Verificare la pressione di alimentazione gas.", 3),
        c("14", "Pressione minima ingresso gas (definitiva)", "Pressione gas in ingresso troppo bassa.", "Verificare la pressione di alimentazione gas; intervento tecnico.", 3),
        c("15", "Fiamma presente in stand-by (definitiva)", "Fiamma rilevata a bruciatore spento.", "Verificare elettrodo e scheda; asciugare eventuale umidità.", 3),
        c("21", "Sonda fumi corto circuito (definitiva)", "Sonda fumi in corto circuito.", "Verificare e sostituire la sonda fumi.", 3),
        c("22", "Sonda fumi massima temperatura (definitiva)", "Sonda fumi fuori range.", "Verificare e sostituire la sonda fumi.", 3),
        c("24", "Sonda mandata temperatura limite (definitiva)", "Sonda mandata fuori range.", "Verificare e sostituire la sonda mandata.", 2),
        c("25", "Sonda mandata temperatura limite (temporanea)", "Sonda mandata fuori range.", "Verificare la sonda mandata.", 2),
        c("26", "Sonda ritorno temperatura limite (definitiva)", "Sonda ritorno fuori range.", "Verificare e sostituire la sonda ritorno.", 2),
        c("27", "Sonda ritorno temperatura limite (temporanea)", "Sonda ritorno fuori range.", "Verificare la sonda ritorno.", 2),
        c("28", "Differenziale sonda ritorno-mandata (definitiva)", "Differenziale sonde anomalo.", "Verificare le sonde mandata e ritorno.", 2),
        c("29", "Sonda fumi sovratemperatura (definitiva)", "Sonda fumi fuori range.", "Verificare e sostituire la sonda fumi.", 3),
        c("30", "Scarico fumi o pressostato aria (inizio ciclo, definitiva)", "Scarico fumi o pressostato aria.", "Verificare condotto fumi e pressostato aria.", 3),
        c("31", "Scarico fumi o pressostato aria (inizio ciclo, temporanea)", "Scarico fumi o pressostato aria.", "Verificare condotto fumi e pressostato aria.", 3),
        c("33", "Ventilatore in ciclo (basso n° giri, definitiva)", "Ventilatore.", "Verificare il ventilatore.", 3),
        c("34", "Ventilatore (inizio ciclo, definitiva)", "Ventilatore.", "Verificare il ventilatore.", 3),
        c("35", "Ventilatore (fine ciclo, temporanea)", "Ventilatore.", "Verificare il ventilatore.", 3),
        c("36", "Scarico fumi o pressostato aria (in ciclo, temporanea)", "Scarico fumi o pressostato aria.", "Verificare condotto fumi e pressostato aria.", 3),
        c("37", "Ventilatore in ciclo (alto n° giri, definitiva)", "Ventilatore.", "Verificare il ventilatore.", 3),
        c("38", "Scarico fumi o pressostato aria (in ciclo, definitiva)", "Scarico fumi o pressostato aria.", "Verificare condotto fumi e pressostato aria.", 3),
        c("41", "Pressione impianto insufficiente (temporanea)", "Pressione impianto bassa.", "Caricare a 1-1,5 bar.", 2),
        c("42", "Trasduttore pressione acqua (definitiva)", "Trasduttore pressione.", "Verificare il trasduttore di pressione.", 2),
        c("70", "Sonda primario corto circuito/aperta (definitiva)", "Sonda mandata.", "Verificare la sonda mandata.", 2),
        c("72", "Sonda ritorno corto circuito/aperta (definitiva)", "Sonda ritorno.", "Verificare la sonda ritorno.", 2),
        c("74", "Surriscaldamento/mancanza circolazione acqua (definitiva)", "Circolazione insufficiente.", "Verificare la circolazione.", 3),
        c("78", "Differenziale mandata/ritorno (temporanea)", "Differenziale sonde.", "Verificare le sonde.", 2),
        c("79", "Differenziale mandata/ritorno (definitiva)", "Differenziale sonde.", "Verificare le sonde.", 2),
        c("80", "Anomalia di sistema (definitiva)", "Anomalia di sistema.", "Verificare il sistema.", 3),
        c("81", "Anomalia di sistema (temporanea)", "Anomalia di sistema.", "Verificare il sistema.", 3),
        c("82", "Anomalia di sistema (definitiva)", "Anomalia di sistema.", "Verificare il sistema.", 3),
        c("83", "Anomalia di sistema (temporanea)", "Anomalia di sistema.", "Verificare il sistema.", 3),
        c("89", "Segnale di stop inviato ai dispositivi OpenTherm", "Segnale stop.", "Verificare i dispositivi OpenTherm.", 1),
        c("91", "Pulizia scambiatore primario richiesta", "Scambiatore da pulire.", "Pulire lo scambiatore primario.", 2),
        c("92", "Condensa o sensore di condensa (definitiva)", "Sensore condensa.", "Verificare il sensore di condensa.", 2),
        c("93", "Condensa o sensore di condensa (temporanea)", "Sensore condensa.", "Verificare il sensore di condensa.", 2),
        c("94", "Sensore di condensa o circuito aperto (definitiva)", "Sensore condensa.", "Verificare il sensore di condensa.", 3),
        c("95", "Sensore di condensa o circuito aperto (temporanea)", "Sensore condensa.", "Verificare il sensore di condensa.", 3),
      ],
      [
        d("Exclusive Green - Manuale utente (IT)", "Manuale uso", "https://www.berettaheating.com/international/products/residential-boiler?action=download&id=20031609-524166b3693eab3a0075409bdf9c24c4"),
        d("Exclusive Green - Manuale installatore (IT)", "Manuale tecnico", "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"),
        d("Idrabagno - Manuale installazione (IT)", "Manuale tecnico")
      ]
    ),

    marca("Biasi", "Italia", "https://www.biasi.it",
      "Rinnova, Garda e Parva; caldaie a condensazione veronesi.",
      [
        m("Rinnova ADAPTIVE 25C", "Caldaia murale", "Metano/GPL", "25", "Condensazione, regolazione adattativa"),
        m("Rinnova ADAPTIVE 30C", "Caldaia murale", "Metano", "30", "Condensazione ad alta potenza"),
        m("Rinnova ADAPTIVE 25S", "Caldaia murale", "Metano/GPL", "25", "Condensazione camera stagna; risc. 20,7 kW"),
        m("Rinnova ADAPTIVE 30S", "Caldaia murale", "Metano/GPL", "30", "Condensazione camera stagna; risc. 25,6 kW"),
        m("Rinnova ADAPTIVE 35S", "Caldaia murale", "Metano/GPL", "35", "Condensazione camera stagna; risc. 30,6 kW"),
        m("Garda M90F.24", "Caldaia murale", "Metano", "24", "Camera stagna, compatto"),
        m("Parva 24", "Caldaia murale", "Metano", "24", "Camera aperta economico")
      ],
      [
        c("01", "Blocco mancata accensione", "Gas assente o elettrodo di rilevazione", "Verificare gas, pulire l'elettrodo e premere Reset.", 3),
        c("02", "Intervento termostato di sicurezza", "Sovratemperatura primario", "Controllare pompa e circolazione, riarmare il termostato.", 3),
        c("03", "Pressione impianto bassa", "Impianto sotto soglia", "Caricare a 1-1,5 bar.", 2),
        c("04", "Sonda mandata guasta", "NTC mandata fuori range", "Misurare e sostituire la sonda di mandata.", 2),
        c("05", "Sonda sanitario guasta", "NTC ACS fuori range", "Controllare la sonda sanitario e il suo connettore.", 2),
        c("06", "Errore termostato fumi", "Scarico ostruito o scambiatore sporco", "Verifica condotto fumi e pulizia scambiatore.", 3),
        c("07", "Errore pressostato aria/fumi", "Ventilatore o pressostato", "Controllare ventilatore e tubetto del pressostato.", 3),
        c("08", "Errore scheda elettronica", "Guasto interno scheda", "Togliere tensione 1 minuto; se persiste sostituire la scheda.", 3),
        c("E01", "Blocco di sicurezza per mancata accensione", "Mancata accensione.", "Verificare gas ed elettrodo. Reset.", 3),
        c("E02", "Blocco per intervento termostato di sicurezza", "Sovratemperatura.", "Verificare circolazione e riarmare.", 3),
        c("E03", "Errore EEPROM", "EEPROM corrotta.", "Togliere tensione; se persiste sostituire scheda.", 3),
        c("E04", "Mancanza circolazione pompa o pressione insufficiente", "Pompa o pressione.", "Verificare circolazione e pressione.", 2),
        c("E05", "Anomalia controllo ventilatore o pressostato fumi", "Ventilatore o pressostato.", "Verificare ventilatore e tubetto.", 3),
        c("E06", "Guasto sonda NTC riscaldamento", "Sonda mandata.", "Verificare e sostituire la sonda.", 2),
        c("E07", "Guasto sonda NTC sanitario", "Sonda sanitario.", "Verificare e sostituire la sonda.", 2),
        c("E08", "Guasto sonda NTC esterna", "Sonda esterna.", "Verificare e sostituire la sonda.", 2),
        c("E09", "Guasto sonda NTC fumi (interruzione)", "Sonda fumi.", "Verificare e sostituire la sonda.", 3),
        c("E10", "Blocco sonda fumi per intervento", "Sonda fumi.", "Verificare la sonda fumi.", 3),
        c("E11", "Fiamma parassita", "Fiamma parassita.", "Verificare elettrodo e scheda.", 3),
        c("E12", "Guasto sonda NTC ritorno", "Sonda ritorno.", "Verificare e sostituire la sonda.", 2),
        c("E14", "Mancanza di circolazione da gradiente temperatura (>2K/s)", "Circolazione.", "Verificare pompa e circolazione.", 3),
        c("E16", "Ostruzione camino anomala", "Camino.", "Verificare il condotto fumi.", 3),
        c("E19", "Guasto sonda sanitaria ingresso", "Sonda sanitario ingresso.", "Verificare la sonda.", 2),
        c("E22", "Temperatura mandata riscaldamento tra 90-100°C", "Sovratemperatura.", "Verificare circolazione.", 3),
        c("E23", "Guasto pressostato fumi", "Pressostato fumi.", "Verificare il pressostato.", 3),
        c("E25", "Caldaia in antigelo", "Antigelo.", "Segnalazione.", 1),
        c("E26", "Guasto valvola gas", "Valvola gas.", "Verificare la valvola gas.", 3),
        c("E28", "Guasto sonda NTC bollitore", "Sonda bollitore.", "Verificare e sostituire la sonda.", 2),
        c("E35", "Mancanza sensore velocità ventilatore", "Sensore ventilatore.", "Verificare il sensore.", 3),
        c("E50", "Perdita comunicazione con comando remoto", "Comunicazione remoto.", "Verificare il collegamento.", 3),
        c("E52", "Massimi tentativi di sblocco da remoto", "Reset esauriti.", "Contattare assistenza.", 2),
        c("E55", "Caldaia non configurata correttamente", "Configurazione.", "Verificare la configurazione.", 3),
        c("E68", "Anomalia modulatore valvola gas", "Modulatore valvola gas.", "Verificare il modulatore.", 3),
        c("E69", "Combustione anomala", "Combustione.", "Verificare la combustione.", 3),
        c("E77", "Anomalia scheda co-mando", "Scheda.", "Verificare la scheda.", 3),
        c("E91", "Blocco totale: limite tentativi di ripristino superati", "Reset esauriti.", "Togliere alimentazione; premere pulsanti 11, 12, 13.", 3),
        c("E96", "Errore sincronismo frequenza rete elettrica", "Frequenza rete.", "Verificare la rete elettrica.", 3),
        c("E97", "Tensione elettrica troppo bassa", "Tensione.", "Verificare la tensione.", 3),
        c("E98", "Anomalia generica scheda solare", "Scheda solare.", "Verificare la scheda.", 3),
        c("E99", "Scheda non configurata", "Configurazione.", "Impostare parametro P01.", 3),
        c("L1", "Limitazione NTC primario in sanitario", "Limitazione.", "Segnalazione.", 1),
        c("Lc26", "Anomalia combustione (condotti ostruiti)", "Combustione.", "Contattare assistenza.", 3),
      ],
      [
        d("Rinnova ADAPTIVE - Manuale utente (IT)", "Manuale uso"),
        d("Rinnova ADAPTIVE - Manuale installatore (IT)", "Manuale tecnico")
      ]
    ),

    marca("Bongioanni", "Italia", "https://www.bongioannicaldaie.it",
      "Caldaie a basamento e murali in ghisa/acciaio.",
      [
        m("Bigi 24 K", "Caldaia murale", "Metano/GPL", "24", "Condensazione"),
        m("Multidea Evo 2.35", "Caldaia murale", "Metano/GPL", "35", "Condensazione Low NOx; portata termica 34,8 kW"),
        m("Multidea Evo 2.45", "Caldaia murale", "Metano/GPL", "45", "Condensazione Low NOx; portata termica 45 kW"),
        m("Multidea Evo 2.70", "Caldaia murale", "Metano/GPL", "70", "Condensazione Low NOx; portata termica 69,9 kW"),
        m("Janus 25", "Caldaia murale", "Metano", "25", "Camera stagna"),
        m("Duo 30", "Caldaia murale", "Metano", "30", "Sanitario istantaneo")
      ],
      [
        c("01", "Blocco mancata accensione", "Gas o elettrodi", "Verificare gas ed elettrodi, poi Reset.", 3),
        c("02", "Intervento termostato di sicurezza", "Sovratemperatura", "Controllare circolazione e riarmare.", 3),
        c("03", "Pressione impianto bassa", "Impianto scarico", "Caricare a 1-1,5 bar.", 2),
        c("04", "Sonda mandata guasta", "NTC fuori range", "Sostituire la sonda di mandata.", 2),
        c("05", "Sonda sanitario guasta", "NTC ACS fuori range", "Sostituire la sonda sanitario.", 2),
        c("06", "Errore ventilatore/pressostato", "Ventilatore fermo", "Verificare ventilatore e pressostato fumi.", 3)
      ],
      [
        d("Bigi - Manuale d'uso (IT)", "Manuale uso")
      ]
    ),

    marca("Bosch", "Germania", "https://www.bosch-homecomfort.it",
      "Condens 5700i, 5300i, 4300i, 2300 e 1200, Gaz 6000/4000 e scaldacqua Therm/Tronic.",
      [
        m("Condens 7000i W 24", "Caldaia murale", "Metano", "24", "Condensazione con app Bosch"),
        m("Condens 7000i W 30", "Caldaia murale", "Metano", "30", "Condensazione alta potenza"),
        m("Condens 2500 W 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione essenziale"),
        m("Condens 5000 W 30", "Caldaia murale", "Metano", "30", "Condensazione ad alta potenza"),
        m("Condens 5000 W 21/27", "Caldaia murale", "Metano/GPL", "21/27", "GC5000 W 21/27 R (cod. 7 716 704 722): 20,2 kW riscaldamento, 26,5 kW ACS, G20 o GPL"),
        m("Condens 5700i W 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione connessa, predisposta idrogeno 20%"),
        m("Condens 5700i W 35", "Caldaia murale", "Metano", "35", "Condensazione connessa alta potenza"),
        m("Condens 4300i W 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione connessa"),
        m("Condens 4300i W 30", "Caldaia murale", "Metano", "30", "Condensazione connessa alta potenza"),
        m("Condens 2300 W 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione combinata"),
        m("Condens 2300 W 30", "Caldaia murale", "Metano/GPL", "30", "Condensazione combinata alta potenza"),
        m("Condens 2300 W Balcony 24", "Caldaia murale", "Metano/GPL", "24", "Da esterno per balconi"),
        m("Condens 1200 W 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione entry level"),
        m("Condens 1200 W 32", "Caldaia murale", "Metano", "32", "Condensazione entry level alta potenza"),
        m("Condens 5700i WT 24", "Caldaia murale", "Metano/GPL", "24", "Bollitore stratificato integrato 42 litri"),
        m("Condens 5300i WT 24", "Caldaia murale", "Metano/GPL", "24", "Bollitore integrato 48 litri"),
        m("Condens 5300i WM 24/210", "Caldaia a basamento", "Metano/GPL", "24", "Basamento con bollitore 100/210 litri"),
        m("Condens 5300i WM 24/100 S", "Caldaia a basamento", "Metano/GPL", "24", "Centrale compatta GC5300iWM (6721827400): Pn 23,8 kW, Qnw 30,0 kW, bollitore 100 l, G20/G230/G31"),
        m("Condens 5700i WT 24/42 S", "Caldaia murale", "Metano/GPL", "24", "Bollitore integrato 42 litri"),
        m("Compress AWMHi", "Pompa di calore aria/acqua", "Elettrica", "4-13", "Nuova gamma 2026"),
        m("Compress AWMi", "Pompa di calore aria/acqua", "Elettrica", "2-6", "Gamma compatta 2026"),
        m("Compress AWEi / AWEiD", "Pompa di calore aria/acqua", "Elettrica", "6-17", "Gamma 2026"),
        m("Compress AWMMBi / AWMMBiD", "Pompa di calore aria/acqua", "Elettrica", "6-17", "Bollitore integrato"),
        m("Condens 7000 WP 50-100", "Caldaia murale", "Metano/GPL", "50-100", "Commerciale"),
        m("Condens 7000 WP 115-150", "Caldaia murale", "Metano/GPL", "115-150", "Commerciale"),
        m("Condens 7000 F 350-620", "Caldaia a basamento", "Metano/GPL", "350-620", "Commerciale"),
        m("Gaz 6000 W 24", "Caldaia murale", "Metano/GPL", "24", "Camera stagna convenzionale"),

        m("Gaz 4000 W 24", "Caldaia murale", "Metano/GPL", "24", "Convenzionale camera aperta"),
        m("Therm 4000 S 11", "Scaldacqua a gas", "Metano", "11", "Istantaneo a camera stagna"),
        m("Therm 4000 S 14", "Scaldacqua a gas", "Metano", "14", "Istantaneo a camera stagna alta portata"),
        m("Therm 4600 S 12", "Scaldacqua a gas", "Metano/GPL", "20,8", "Portata 12 l/min a ΔT 25 °C"),
        m("Therm 4600 S 15", "Scaldacqua a gas", "Metano/GPL", "25,4", "Portata 15 l/min a ΔT 25 °C"),
        m("Therm 4600 S 18", "Scaldacqua a gas", "Metano/GPL", "31,6", "Portata 18 l/min a ΔT 25 °C"),
        m("Therm 6600 S 12", "Scaldacqua a gas", "Metano/GPL", "20,2", "Portata 12 l/min a ΔT 25 °C"),
        m("Therm 6600 S 15", "Scaldacqua a gas", "Metano/GPL", "26", "Portata 15 l/min a ΔT 25 °C"),
        m("Therm 6600 S 17", "Scaldacqua a gas", "Metano/GPL", "29,5", "Portata 17 l/min a ΔT 25 °C"),
        m("Tronic 5000T 80", "Scaldacqua elettrico", "Elettrico", "1,5", "Accumulo elettrico 80 litri"),
        m("Tronic 6000T 80", "Scaldacqua elettrico", "Elettrico", "2", "Accumulo elettrico connesso"),
        m("Tronic 6000T 100", "Scaldacqua elettrico", "Elettrico", "2", "Accumulo elettrico connesso 100 litri"),
        m("Compress 2000 AWF", "Pompa di calore aria/acqua", "Elettrica", "2", "Pompa di calore aria/acqua Bosch Climate Compress, 2 kW, riscaldamento e ACS."),
        m("Compress 5800i AW", "Pompa di calore aria/acqua", "Elettrica", "5,8", "Pompa di calore aria/acqua Bosch Climate Compress, 5,8 kW, riscaldamento e ACS."),
        m("Compress 7000 AW", "Pompa di calore aria/acqua", "Elettrica", "7", "Pompa di calore aria/acqua Bosch Climate Compress, 7 kW, riscaldamento e ACS."),
        m("Compress 4000 DW", "Pompa di calore aria/acqua", "Elettrica", "4", "Pompa di calore aria/acqua Bosch Climate Compress, 4 kW, riscaldamento e ACS."),
        m("Condens 9000iW 20 E 23", "Caldaia murale", "Metano/GPL", "20", "GC9000iW 20 E 23 (7736701290): Pn 18,6 kW 80/60, 20 kW 50/30, ACS 19,3 kW; variante 20 EB 23 (7736701292)"),
        m("Condens 9000iW 30 E 23", "Caldaia murale", "Metano/GPL", "30", "GC9000iW 30 E 23 (7736701291): Pn 29,2 kW 80/60, 31 kW 50/30, ACS 30,2 kW; variante 30 EB 23 (7736701293)")
      ],
      [
        ...BOSCH_CURRENT_CODES,
         ...BOSCH_GAZ_CODES,
         ...BOSCH_CONDENS2500_CODES,
         ...BOSCH_THERM4000S_CODES,
        c("0Y", "Temperatura di mandata superiore a 95 °C", "Chiusura improvvisa di tutte le valvole termostatiche, pressione impianto bassa, rubinetti di manutenzione chiusi o circolatore non funzionante.", "Controllare la pressione dell'impianto, aprire i rubinetti di manutenzione, controllare il circolatore e il suo campo di lavoro; avviarlo o sostituirlo se necessario.", 2, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("9A", "Chiave di codifica errata", "Chiave di codifica non corretta o inserita in modo errato.", "Controllare la chiave di codifica e sostituirla se necessario.", 3, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("9U", "Chiave di codifica non riconosciuta", "Chiave di codifica inserita in modo errato o difettosa.", "Inserire correttamente la chiave di codifica, eventualmente sostituirla.", 3, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("A1", "Il circolatore riscaldamento non genera pressione", "Pressione dell'impianto insufficiente, rubinetti di manutenzione chiusi, aria nel circolatore o circolatore bloccato.", "Controllare la pressione dell'impianto, aprire i rubinetti di manutenzione, disaerare l'apparecchio con la funzione di servizio 2.2C, avviare o sostituire il circolatore.", 2, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("A8", "Comunicazione BUS interrotta", "Cavo di collegamento dell'utenza BUS difettoso o scollegato.", "Controllare il cavo di collegamento dell'utenza BUS e sostituirlo se necessario.", 2, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("C1", "Ventilatore bloccato", "Ventilatore sporco o bloccato, cavo con connettore difettoso.", "Controllare e sostituire se necessario il cavo del ventilatore con il connettore; verificare che il ventilatore non sia sporco o bloccato e sostituirlo se guasto.", 3, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("C4", "Arresto di sicurezza dopo 24 ore di funzionamento continuo", "Bruciatore e ventilatore sono rimasti in funzione ininterrottamente per 24 ore; l'apparecchio li spegne brevemente per un controllo di sicurezza.", "Nessun intervento: l'apparecchio riprende automaticamente il funzionamento dopo la breve pausa di sicurezza.", 1, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("C6", "Ventilatore troppo veloce o troppo lento", "Sistema di aspirazione/scarico fumi ostruito o non corretto, ventilatore sporco o bloccato, cavo/connettore del ventilatore difettoso.", "Verificare e pulire il sistema di aspirazione aria/evacuazione fumi; controllare cavo, connettore e ventilatore, sostituendoli se necessario.", 3, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("C7", "Ventilatore spento o non funzionante durante il tempo di sicurezza", "Cavo/connettore del ventilatore difettoso, ventilatore sporco o bloccato.", "Controllare e sostituire il cavo del ventilatore con il connettore; verificare che il ventilatore non sia sporco o bloccato e sostituirlo se guasto.", 3, BOSCH_7000I_5000_S, MAN_BOSCH_7000I),
        c("D3", "Intervento o difetto del controllo di temperatura TB1, limitatore temperatura o pompa scarico condensa", "Controllo esterno TB1 intervenuto, ponticello sui morsetti assente, limitatore di temperatura bloccato o pompa/tubo di scarico condensa ostruiti.", "Verificare impostazione del controllo TB1 e presenza del ponticello; sbloccare il limitatore di temperatura; controllare il tubo di scarico della condensa e sostituire la pompa se necessaria.", 2, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("D4", "Limitazione del gradiente: aumento troppo rapido della temperatura in riscaldamento", "Pressione dell'impianto insufficiente, rubinetti di manutenzione chiusi, circolatore non funzionante o campo di lavoro errato.", "Controllare la pressione e i rubinetti di manutenzione, verificare il circolatore e il suo campo di lavoro, avviarlo o sostituirlo se necessario.", 2, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("D5", "Sonda temperatura di mandata esterna difettosa (compensatore idraulico)", "Sonda di temperatura o cavo di collegamento in cortocircuito o interrotto.", "Verificare che sonda e cavo non presentino cortocircuito o interruzione; sostituirli se necessario.", 2, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("E2", "Sonda temperatura di mandata difettosa (cortocircuito o interruzione)", "Sonda NTC di mandata o cavo di collegamento in cortocircuito o interrotto.", "Verificare che sonda e cavo di collegamento non presentino cortocircuito o interruzione; sostituirli se necessario.", 2, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("E9", "Intervento del limitatore temperatura scambiatore primario, limitatore fumi o pressostato differenziale", "Sovratemperatura per circolazione insufficiente, condotto fumi ostruito, pressostato differenziale o sonda/limitatore difettosi, impianto in pressione insufficiente.", "Verificare limitatori e cablaggi, sistema di aspirazione/scarico fumi e tubo del pressostato differenziale; controllare pressione impianto, disaerare, verificare circolatore e scambiatore primario lato acqua.", 3, BOSCH_7000I_5000_S, MAN_BOSCH_7000I),
        c("EA", "Fiamma non riconosciuta / nessun segnale di ionizzazione / errore tempo di sicurezza", "Rubinetto gas chiuso, pressione gas insufficiente, elettrodi o cavi difettosi, rapporto gas/aria errato, valvola gas guasta, scarico condensa o fumi ostruito.", "Verificare rubinetto e pressione gas, elettrodi e cablaggi, sistema aspirazione/scarico fumi, rapporto gas/aria e valvola gas; pulire sifone condensa e scambiatore primario; eseguire il reset.", 3, BOSCH_7000I_5000_S, MAN_BOSCH_7000I),
        c("EH", "Disfunzione del dispositivo di controllo o della chiave di codifica", "Disfunzione del dispositivo di controllo o della chiave di codifica.", "Resettare l'unità di comando, ricollegare correttamente i collegamenti elettrici al dispositivo di controllo, sostituire l'unità di comando.", 3, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("F0", "Disfunzione interna, valvola gas o cablaggio", "Cavo di collegamento della valvola gas, valvola gas o unità di comando difettosi; timeout durante il riavvio.", "Controllare e sostituire il cablaggio, controllare la valvola gas, sostituire l'unità di comando; tenere premuto Reset se richiesto.", 3, BOSCH_7000I_5000, MAN_BOSCH_7000I),
        c("F7", "Fiamma rilevata a bruciatore spento", "Elettrodi sporchi, umidità sulla scheda di controllo, sistema di aspirazione/scarico fumi non corretto.", "Verificare e pulire o sostituire gli elettrodi; asciugare l'eventuale umidità sulla scheda; verificare e pulire il sistema di aspirazione/scarico fumi.", 3, BOSCH_7000I_5000_4600, MAN_BOSCH_7000I),
        c("FA", "Fiamma rilevata dopo lo spegnimento del gas", "Valvola del gas che non chiude, elettrodi o cavi difettosi, sifone condensa ostruito, scarico fumi non corretto.", "Controllare e sostituire la valvola del gas; pulire lo scarico del sifone condensa; controllare elettrodi e cablaggi; verificare il sistema di aspirazione/scarico fumi.", 3, BOSCH_7000I_5000_4600, MAN_BOSCH_7000I),
        c("Fb", "Fiamma rilevata dopo lo spegnimento del gas (codice 365)", "Valvola gas che non chiude, elettrodi sporchi o cablaggio difettoso, sifone condensa o scarico fumi ostruito.", "Controllare e sostituire la valvola gas; pulire il sifone; verificare elettrodi e cablaggi; controllare il sistema di aspirazione/scarico fumi.", 3, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("Fd", "Tensione di rete interrotta o troppo bassa", "Tensione di rete assente, interrotta o inferiore ai limiti di funzionamento.", "Controllare la tensione di rete e l'alimentazione elettrica dell'apparecchio.", 3, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("H11", "Sonda temperatura acqua calda sanitaria difettosa", "Sonda ACS o cavo di collegamento interrotto o in cortocircuito.", "Staccare il cavo dalla sonda, controllare e sostituire la sonda se necessaria; verificare interruzioni o cortocircuiti del cavo.", 2, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("H12", "Sonda temperatura bollitore difettosa", "Sonda del bollitore o cavo di collegamento interrotto o in cortocircuito.", "Controllare e sostituire la sonda del bollitore; verificare interruzioni o cortocircuiti del cavo.", 2, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("H13", "Intervallo di ispezione raggiunto", "È stato raggiunto l'intervallo di manutenzione programmato.", "Eseguire l'ispezione e resettare la segnalazione.", 1, BOSCH_7000I_MODELS, MAN_BOSCH_7000I),
        c("213", "La differenza di temperatura tra mandata e ritorno è troppo elevata", "Valvole d'intercettazione chiuse, pressione sotto 1 bar, valvole termostatiche tutte chiuse, sonde di mandata/ritorno o circolatore difettosi.", "Aprire le valvole d'intercettazione; riportare la pressione ad almeno 1 bar; tenere almeno una valvola termostatica aperta; controllare le sonde di mandata e ritorno e il circolatore.", 2, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("219", "Acqua di mandata o di ritorno troppo calda", "Sonde o cablaggio di mandata/ritorno difettosi.", "Controllare i cavi delle sonde di mandata e di ritorno.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("222", "Interruzione del cablaggio NTC (sonda di mandata)", "Cablaggio della sonda di mandata interrotto.", "Controllare il cablaggio della sonda di mandata riscaldamento.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("241", "Interruzione del cablaggio NTC (sonda di ritorno)", "Cablaggio della sonda di ritorno interrotto.", "Controllare il cablaggio della sonda di ritorno.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("249", "Errore di sistema della scheda elettronica", "Difetto della scheda elettronica dell'apparecchio.", "Resettare l'elettronica dell'apparecchio; controllare le connessioni elettriche; sostituire la scheda se necessario.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("250", "Errore di sistema della scheda elettronica", "Difetto della scheda elettronica dell'apparecchio.", "Resettare l'elettronica dell'apparecchio; controllare le connessioni elettriche; sostituire la scheda se necessario.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("251", "Errore di sistema della scheda elettronica", "Difetto della scheda elettronica dell'apparecchio.", "Resettare l'elettronica dell'apparecchio; controllare le connessioni elettriche; sostituire la scheda se necessario.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("252", "Errore di sistema della scheda elettronica", "Difetto della scheda elettronica dell'apparecchio.", "Resettare l'elettronica dell'apparecchio; controllare le connessioni elettriche; sostituire la scheda se necessario.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("253", "Errore di sistema della scheda elettronica", "Difetto della scheda elettronica dell'apparecchio.", "Resettare l'elettronica dell'apparecchio; controllare le connessioni elettriche; sostituire la scheda se necessario.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("254", "Errore di sistema della scheda elettronica", "Difetto della scheda elettronica dell'apparecchio.", "Resettare l'elettronica dell'apparecchio; controllare le connessioni elettriche; sostituire la scheda se necessario.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("262", "Errore di sistema della scheda elettronica", "Difetto della scheda elettronica dell'apparecchio.", "Resettare l'elettronica dell'apparecchio; controllare le connessioni elettriche; sostituire la scheda se necessario.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("263", "Errore di sistema della scheda elettronica", "Difetto della scheda elettronica dell'apparecchio.", "Resettare l'elettronica dell'apparecchio; controllare le connessioni elettriche; sostituire la scheda se necessario.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2908", "Errore interno nel computer del bruciatore", "Computer del bruciatore difettoso.", "Resettare l'apparecchio; se la disfunzione permane sostituire il computer del bruciatore.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2912", "Nessun segnale presenza fiamma durante la calibrazione", "Componenti del bruciatore o elettrodi difettosi.", "Sostituire i componenti difettosi.", 2, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2915", "Errore di sistema della scheda elettronica", "Computer del bruciatore difettoso.", "Resettare l'apparecchio; se la disfunzione permane sostituire il computer del bruciatore.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2916", "Errore di sistema dell'elettronica dell'apparecchio", "Dispositivo di comando bruciatore difettoso.", "Resettare l'apparecchio, avviare e terminare una richiesta di calore; se l'errore si ripresenta sostituire il dispositivo di comando bruciatore.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2923", "Errore di sistema della scheda elettronica (rubinetto gas)", "Cablaggio o collegamenti del rubinetto gas difettosi.", "Resettare l'apparecchio; controllare il cablaggio e i collegamenti del rubinetto gas; se persiste sostituire l'elettronica.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2924", "Errore di sistema della scheda elettronica (rubinetto gas)", "Cablaggio o collegamenti del rubinetto gas difettosi.", "Resettare l'apparecchio; controllare il cablaggio e i collegamenti del rubinetto gas; se persiste sostituire l'elettronica.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2925", "Errore di sistema della scheda elettronica (rubinetto gas)", "Rubinetto gas o elettronica difettosi.", "Controllare il rubinetto gas e l'elettronica dell'apparecchio, sostituirli se difettosi.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2926", "Errore di sistema della scheda elettronica (rubinetto gas)", "Rubinetto gas o elettronica difettosi.", "Controllare il rubinetto gas e l'elettronica dell'apparecchio, sostituirli se difettosi.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2928", "Errore interno nel computer del bruciatore", "Computer del bruciatore difettoso.", "Resettare l'apparecchio; se la disfunzione permane sostituire il computer del bruciatore.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2930", "Errore interno nel computer del bruciatore", "Computer del bruciatore difettoso.", "Resettare l'apparecchio; se la disfunzione permane sostituire il computer del bruciatore.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2931", "Errore interno nel computer del bruciatore", "Computer del bruciatore difettoso.", "Resettare l'apparecchio; se la disfunzione permane sostituire il computer del bruciatore.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2940", "Errore interno nel computer del bruciatore", "Computer del bruciatore difettoso.", "Resettare l'apparecchio; se la disfunzione permane sostituire il computer del bruciatore.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2944", "Pressostato aria aperto", "Sifone condensa ostruito, sistema aria/fumi ostruito, pressostato aria o flessibile pressione scollegati o difettosi.", "Pulire il sifone condensa interno; rimuovere le ostruzioni nei condotti aria/fumi; ricollegare o sostituire il pressostato aria e il flessibile pressione.", 2, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2949", "Nessun segnale presenza fiamma a potenza elevata", "Guarnizioni del bruciatore usurate o potenza troppo elevata.", "Il bruciatore si riavvia automaticamente dopo il lavaggio; controllare le guarnizioni del bruciatore ed eventualmente ridurre la capacità.", 2, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2952", "Errore interno durante il test del segnale di ionizzazione", "Dispositivo di comando bruciatore difettoso.", "Resettare il dispositivo di comando bruciatore; sostituirlo se necessario.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2955", "Configurazione idraulica non supportata dal generatore", "Parametri di configurazione idraulica errati.", "Controllare ed eventualmente correggere la configurazione idraulica.", 2, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2957", "Errore di sistema della scheda elettronica", "Difetto della scheda elettronica dell'apparecchio.", "Resettare l'elettronica dell'apparecchio; controllare le connessioni elettriche; sostituire la scheda se necessario.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2958", "Errore di sistema della scheda elettronica", "Difetto della scheda elettronica dell'apparecchio.", "Resettare l'elettronica dell'apparecchio; controllare le connessioni elettriche; sostituire la scheda se necessario.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2959", "Errore di sistema della scheda elettronica", "Chiave di codifica non aggiornata.", "Aggiornare la chiave di codifica.", 2, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2960", "Errore di sistema della scheda elettronica", "Chiave di codifica non aggiornata.", "Aggiornare la chiave di codifica.", 2, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2961", "Nessun segnale dal ventilatore", "Ventilatore difettoso o tensione di rete non corretta.", "Controllare il ventilatore ed eventualmente sostituirlo; verificare la tensione elettrica di rete.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2962", "Nessun segnale dal ventilatore", "Ventilatore difettoso o tensione di rete non corretta.", "Controllare il ventilatore ed eventualmente sostituirlo; verificare la tensione elettrica di rete.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2964", "Portata nel dissipatore di calore insufficiente", "Sonda di mandata montata male, pressione bassa, circolatore fermo o valvole chiuse.", "Controllare la posizione della sonda di mandata, la pressione dell'acqua, il circolatore e le valvole del circuito.", 2, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2966", "La temperatura di mandata nel dissipatore di calore sale troppo rapidamente", "Pressione bassa, circolatore fermo o valvole chiuse.", "Controllare la pressione dell'acqua, il circolatore e le valvole del circuito di riscaldamento.", 2, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2967", "Differenza eccessiva tra sonda di mandata e limitatore del dissipatore", "Sonda di mandata montata male, pressione bassa, circolatore fermo o valvole chiuse.", "Controllare la posizione della sonda, la pressione dell'acqua, il circolatore e le valvole del circuito.", 2, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2971", "Pressione di lavoro insufficiente", "Impianto con aria, pressione acqua bassa o sensore di pressione difettoso.", "Disareare l'impianto di riscaldamento; rabboccare l'acqua; controllare il sensore di pressione.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2972", "Tensione di rete troppo bassa", "Alimentazione elettrica insufficiente.", "Garantire l'alimentazione elettrica necessaria.", 3, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2980", "L'apparecchio è stato resettato 6 volte in 15 minuti", "Ripetuti tentativi di reset senza risolvere la disfunzione di fondo.", "Attendere prima di un nuovo reset; se la disfunzione persiste rivolgersi al servizio di assistenza.", 1, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2981", "L'apparecchio è stato resettato 6 volte in 15 minuti", "Ripetuti tentativi di reset senza risolvere la disfunzione di fondo.", "Attendere prima di un nuovo reset; se la disfunzione persiste rivolgersi al servizio di assistenza.", 1, BOSCH_1200_MODELS, MAN_BOSCH_1200),
        c("2920", "Disfunzione del controllo di fiamma", "Elettrodi, cavi di collegamento o elettronica difettosi.", "Controllare elettrodi e cavi di collegamento, eventualmente sostituirli; controllare l'elettronica dell'apparecchio.", 3, BOSCH_1200_5300, MAN_BOSCH_1200),
        c("2927", "Durante l'accensione non viene rilevata la fiamma", "Gas chiuso, pressione gas errata, elettrodi/ionizzazione difettosi, rapporto gas/aria errato, scambiatore sporco.", "Aprire il gas e verificare la pressione di collegamento; controllare elettrodi di accensione e ionizzazione, valvola gas, bruciatore e sistema aria/fumi; pulire lo scambiatore.", 2, BOSCH_1200_5300, MAN_BOSCH_1200),
        c("2948", "Nessun segnale presenza fiamma a bassa potenza", "Taratura CO2 non corretta.", "Il bruciatore si riavvia automaticamente dopo il lavaggio; se il problema è frequente controllare le impostazioni CO2.", 2, BOSCH_1200_5300, MAN_BOSCH_1200),
        c("362", "Modulo di identificazione caldaia o elettronica dell'apparecchio difettosi", "Modulo di identificazione caldaia/chiave di codifica difettosi.", "Sostituire il modulo di identificazione caldaia o la chiave di codifica; contattare il servizio assistenza Bosch.", 3, BOSCH_5300WT_MODELS, MAN_BOSCH_5300WT),
        c("811", "Problema di esecuzione dell'ultima disinfezione termica", "Prelievi di acqua calda continui, sonda del bollitore mal posizionata, aria nel circuito del bollitore, scambiatore a piastre calcificato.", "Impedire i prelievi costanti; posizionare correttamente le sonde; sfiatare il circuito del bollitore; controllare la calcificazione dello scambiatore a piastre.", 1, BOSCH_5300WT_MODELS, MAN_BOSCH_5300WT),
        c("1010", "Nessuna comunicazione nel collegamento BUS EMS", "Cablaggio BUS difettoso o utenze EMS guaste.", "Eliminare l'errore di cablaggio; riparare o sostituire il cavo BUS; sostituire le utenze EMS difettose.", 2, BOSCH_5300WT_MODELS, MAN_BOSCH_5300WT),
        c("1019", "Rilevato un segnale circolatore non plausibile", "Cablaggio del circolatore o tipo di circolatore non corretto.", "Controllare il cablaggio del circolatore; verificare che il circolatore sia del tipo giusto, sostituirlo se necessario.", 2, BOSCH_5300WT_MODELS, MAN_BOSCH_5300WT),
        c("1022", "Sonda temperatura bollitore: problema di contatto o difettosa", "Spina di collegamento scollegata o sonda difettosa.", "Inserire correttamente le spine di collegamento; controllare sonda e cavo, sostituire la sonda se difettosa.", 2, BOSCH_5300WT_MODELS, MAN_BOSCH_5300WT),
        c("1025", "Disfunzione del sensore di ritorno dell'accumulatore", "Spina di collegamento scollegata o sonda difettosa.", "Inserire correttamente le spine di collegamento; controllare sonda e cavo, sostituire la sonda se difettosa.", 2, BOSCH_5300WT_MODELS, MAN_BOSCH_5300WT),
        c("1068", "Segnale non plausibile della sonda esterna", "Problema di contatto o sonda esterna difettosa.", "Inserire correttamente le spine; applicare correttamente la sonda; controllare cavo e sonda, sostituirli se necessario.", 2, BOSCH_5300WT_MODELS, MAN_BOSCH_5300WT),
        c("1073", "Cortocircuito sonda temperatura di mandata riscaldamento", "Sonda o cavo di collegamento in cortocircuito.", "Inserire correttamente la spina; controllare sonda e cavo, sostituirli se necessario.", 2, BOSCH_5300WT_MODELS, MAN_BOSCH_5300WT),
        c("1074", "Nessun segnale dalla sonda temperatura di mandata riscaldamento", "Sonda o cavo di collegamento interrotti.", "Inserire correttamente la spina; controllare sonda e cavo, sostituirli se necessario.", 2, BOSCH_5300WT_MODELS, MAN_BOSCH_5300WT),
        c("1075", "Cortocircuito sonda di temperatura sullo scambiatore primario", "Sonda o cavo di collegamento in cortocircuito.", "Inserire correttamente la spina; controllare sonda e cavo, sostituirli se necessario.", 2, BOSCH_5300WT_MODELS, MAN_BOSCH_5300WT),
        c("1076", "Nessun segnale dalla sonda di temperatura sullo scambiatore primario", "Sonda o cavo di collegamento interrotti.", "Inserire correttamente la spina; controllare sonda e cavo, sostituirli se necessario.", 2, BOSCH_5300WT_MODELS, MAN_BOSCH_5300WT),
        c("A0", "Sensori della temperatura di ingresso e uscita danneggiati", "Sensori di temperatura o relativi collegamenti difettosi.", "Verificare i sensori di temperatura e i relativi collegamenti; chiamare un tecnico qualificato.", 2, BOSCH_4600_6600, MAN_BOSCH_4600),
        c("A4", "Guasto del sensore di temperatura dell'aria nella cassa", "Sensore di temperatura dell'aria o collegamenti difettosi.", "Verificare il sensore e i relativi collegamenti; chiamare un tecnico qualificato.", 2, BOSCH_4600_6600, MAN_BOSCH_4600),
        c("A9", "Il sensore di temperatura dell'acqua in uscita non è montato correttamente", "Sensore montato male o pressione gas in ingresso bassa.", "Verificare il montaggio del sensore e la pressione di ingresso del gas.", 2, BOSCH_4600_MODELS, MAN_BOSCH_4600),
        c("CA", "Portata dell'acqua superiore al valore massimo impostato", "Portata d'acqua eccessiva rispetto alla taratura.", "Verificare il filtro di mandata dell'acqua; se la pressione è troppo alta installare un riduttore di pressione.", 1, BOSCH_4600_6600, MAN_BOSCH_4600),
        c("CF", "Blocco dell'uscita dei prodotti della combustione", "Portata d'aria insufficiente per l'accensione, condotto aria/fumi ostruito.", "Rimuovere sporcizia o impedimenti dal condotto di aspirazione aria/evacuazione dei prodotti della combustione; premere il tasto di riarmo.", 3, BOSCH_4600_6600, MAN_BOSCH_4600),
        c("E0", "Avaria al pannello di comando", "Guasto del pannello di comando o del dispositivo di controllo.", "Premere il tasto di riarmo; se persiste chiamare un tecnico qualificato.", 3, BOSCH_4600_6600, MAN_BOSCH_4600),
        c("E1", "Il sensore della temperatura dell'acqua in uscita rileva surriscaldamento", "Surriscaldamento dell'acqua in uscita.", "Raffreddare l'apparecchio e riprovare; se persiste chiamare un tecnico qualificato.", 3, BOSCH_4600_6600, MAN_BOSCH_4600),
        c("EE", "Valvola gas di modulazione non collegata", "Connessione alla valvola o al pannello comandi assente.", "Verificare la connessione alla valvola e al pannello comandi; chiamare un tecnico qualificato.", 3, BOSCH_4600_6600, MAN_BOSCH_4600),
        c("EF", "Versione a metano collegata al GPL", "Apparecchio a metano alimentato con gas GPL.", "Chiamare un tecnico qualificato e abilitato.", 3, BOSCH_4600_MODELS, MAN_BOSCH_4600),
        c("F9", "Valvola gas di sicurezza non collegata", "Connessioni alla valvola o al pannello comandi assenti.", "Verificare le tre connessioni alla valvola e al pannello comandi.", 3, BOSCH_4600_MODELS, MAN_BOSCH_4600),
        c("FC", "Tasto premuto per più di 30 secondi", "Tasto tenuto premuto troppo a lungo.", "Rilasciare il tasto.", 1, BOSCH_4600_6600, MAN_BOSCH_4600),
        c("F1", "Errore dati interno", "Dati interni dell'elettronica corrotti.", "Resettare l'apparecchio sull'impostazione di fabbrica con la funzione di servizio 8.E.", 3, BOSCH_5000_MODELS, MAN_BOSCH_5000),
        c("Fd", "Il tasto reset è stato premuto per errore", "Il tasto reset è stato premuto per errore, senza una disfunzione presente.", "Premere nuovamente il tasto reset.", 1, BOSCH_5000_MODELS, MAN_BOSCH_5000),
        c("E9", "Limitatore di temperatura scambiatore primario o gas combusti azionato", "Limitatore o cavo di collegamento difettosi, pressione d'esercizio insufficiente, circolatore fermo, fusibile della scheda elettronica, aria nell'apparecchio, scambiatore primario lato acqua difettoso o deviatori di fiamma non correttamente installati.", "Controllare limitatori e cablaggi e sostituirli se difettosi; verificare la pressione d'esercizio; controllare circolatore e fusibile; sfiatare l'apparecchio; controllare lo scambiatore primario lato acqua e la posizione dei deviatori di fiamma.", 3, BOSCH_5000_2127, MAN_BOSCH_5000),
        c("EA", "La fiamma non viene riconosciuta", "Rubinetto del gas chiuso, pressione di collegamento errata, alimentazione elettrica, elettrodi o cavo difettosi, sistema di aspirazione/scarico fumi da pulire, rapporto gas/aria errato.", "Aprire il rubinetto del gas; controllare la pressione di collegamento e il collegamento elettrico; controllare gli elettrodi con cavo; verificare e pulire il sistema di aspirazione/scarico fumi; verificare e correggere il rapporto gas/aria.", 3, BOSCH_5000_2127, MAN_BOSCH_5000),
        c("F0", "Disfunzione interna", "Contatti elettrici o cavi di accensione difettosi, scheda elettronica difettosa o rapporto gas/aria fuori specifica.", "Verificare contatti elettrici e cavi di accensione, sostituire la scheda elettronica se difettosa; verificare e correggere il rapporto gas/aria.", 3, BOSCH_5000_2127, MAN_BOSCH_5000),
        c("F7", "Anche a bruciatore spento viene ancora rilevata una fiamma", "Elettrodi sporchi o difettosi, sistema di aspirazione/scarico fumi da pulire.", "Controllare e sostituire gli elettrodi se difettosi; verificare e pulire il sistema di aspirazione/scarico fumi.", 3, BOSCH_5000_2127, MAN_BOSCH_5000),
        c("FA", "Dopo lo spegnimento del gas viene rilevata la fiamma", "Valvola del gas che non chiude, sifone della condensa da pulire, elettrodi o cavo di collegamento difettosi, sistema di aspirazione/scarico fumi da pulire.", "Controllare e sostituire la valvola del gas se difettosa; pulire il sifone della condensa; controllare elettrodi e cavo di collegamento; verificare e pulire il sistema di aspirazione/scarico fumi.", 3, BOSCH_5000_2127, MAN_BOSCH_5000),
        c("216", "Il ventilatore ruota troppo lentamente", "Cavo del ventilatore con connettore difettoso, ventilatore sporco o bloccato.", "Controllare ed eventualmente sostituire il cavo del ventilatore con il connettore; controllare che il ventilatore non sia sporco o bloccato, eventualmente sostituirlo.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("217", "Il ventilatore funziona irregolarmente durante la fase di messa a regime", "Cablaggio o collegamenti ad innesto del ventilatore difettosi, automatismo del bruciatore difettoso.", "Verificare cablaggio e collegamenti ad innesto del ventilatore; verificare il funzionamento sostituendo il ventilatore o l'automatismo del bruciatore.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("218", "La sonda di temperatura di mandata misura oltre 105 °C", "Pressione di esercizio insufficiente, aria nell'impianto, portata d'acqua insufficiente, pompa o sonda di mandata difettose.", "Verificare la pressione di esercizio e sfiatare impianto e apparecchio; verificare la portata d'acqua; verificare pompa e sonda di mandata, eventualmente sostituirle.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("220", "Cortocircuito della sonda di sicurezza della temperatura o temperatura dell'acqua oltre 130 °C", "Sonda di sicurezza della temperatura difettosa.", "Sostituire la sonda di sicurezza della temperatura.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("221", "I contatti della sonda di sicurezza della temperatura sono interrotti", "Connettore o sonda di sicurezza della temperatura difettosi.", "Verificare il connettore della sonda; sostituire la sonda di sicurezza e verificare il funzionamento dell'apparecchio.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("231", "Interruzione della tensione di rete durante una disfunzione di blocco con obbligo di riarmo", "Mancanza della tensione di rete.", "Riavviare l'apparecchio (reset).", 2, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("237", "L'automatismo del bruciatore o il modulo HCM è difettoso", "Cablaggio o collegamenti dell'automatismo del bruciatore difettosi.", "Controllare cablaggio e collegamenti dell'automatismo; sostituire l'automatismo del bruciatore e verificare il funzionamento.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("239", "L'automatismo del bruciatore o il modulo HCM è difettoso", "Modulo HCM o unità di comando difettosi.", "Sostituire la chiave di codifica (modulo HCM); sostituire l'unità di comando.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("240", "L'automatismo del bruciatore o il modulo HCM è difettoso (codici da 240 a 259)", "Cablaggio o collegamenti dell'automatismo del bruciatore difettosi.", "Controllare cablaggio e collegamenti dell'automatismo; sostituire l'automatismo del bruciatore e verificare il funzionamento.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("259", "L'automatismo del bruciatore o il modulo HCM è difettoso (codici da 240 a 259)", "Cablaggio o collegamenti dell'automatismo del bruciatore difettosi.", "Controllare cablaggio e collegamenti dell'automatismo; sostituire l'automatismo del bruciatore e verificare il funzionamento.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("260", "La sonda di temperatura di mandata non misura alcun aumento dopo l'avvio del bruciatore", "Pressione di esercizio insufficiente, aria nell'impianto, portata d'acqua insufficiente, cablaggio o pompa o sonda di mandata difettosi.", "Verificare la pressione e sfiatare impianto e apparecchio; verificare la portata d'acqua; verificare cablaggio e funzionamento di pompa e sonda di mandata, eventualmente sostituirli.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("261", "L'automatismo del bruciatore è difettoso", "Automatismo del bruciatore difettoso o cablaggio difettoso.", "Controllare cablaggio e collegamenti dell'automatismo; sostituire l'automatismo del bruciatore.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("272", "L'automatismo del bruciatore o il modulo HCM è difettoso", "Cablaggio o collegamenti dell'automatismo del bruciatore difettosi.", "Controllare cablaggio e collegamenti dell'automatismo; sostituire l'automatismo del bruciatore e verificare il funzionamento.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("280", "L'automatismo del bruciatore è difettoso", "Automatismo del bruciatore difettoso.", "Controllare cablaggio e collegamenti; sostituire l'automatismo del bruciatore e verificare il funzionamento.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("290", "L'automatismo del bruciatore o il modulo HCM è difettoso", "Cablaggio o collegamenti dell'automatismo del bruciatore difettosi.", "Controllare cablaggio e collegamenti dell'automatismo; sostituire l'automatismo del bruciatore e verificare il funzionamento.", 2, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("323", "Comunicazione BUS interrotta", "Cavo di collegamento dell'utenza BUS difettoso o scollegato.", "Controllare il cavo di collegamento dell'utenza BUS, eventualmente sostituirlo.", 2, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("330", "Sonda di temperatura di mandata esterna difettosa (compensatore idraulico): cortocircuito", "Sonda di temperatura o cavo di collegamento in cortocircuito.", "Verificare che sonda e cavo non presentino cortocircuito, eventualmente sostituirli.", 2, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("331", "Sonda di temperatura di mandata esterna difettosa (compensatore idraulico): interruzione", "Sonda di temperatura o cavo di collegamento interrotti.", "Verificare eventuali interruzioni di sonda e cavo, eventualmente sostituirli.", 2, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("342", "La temperatura misurata dalla sonda di mandata sale troppo rapidamente", "Pressione acqua insufficiente, portata insufficiente nell'impianto, circolatore o sonde difettosi.", "Controllare la pressione dell'acqua e sfiatare; verificare la portata nell'impianto; verificare funzionamento e cablaggio di circolatore e sonde, eventualmente sostituirli.", 2, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("361", "L'automatismo del bruciatore collegato non corrisponde al modulo HCM", "Modulo HCM non abbinato all'automatismo del bruciatore.", "Controllare i numeri sull'automatismo del bruciatore; applicare il modulo HCM con il numero corretto.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("364", "La valvola del gas non si chiude correttamente", "Connettore o cablaggio della valvola del gas difettosi, valvola del gas difettosa.", "Controllare connettore e cablaggio della valvola del gas; controllare il funzionamento sostituendo la valvola del gas.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("390", "L'automatismo del bruciatore fornisce un valore non corretto nel modulo HCM", "Modulo HCM difettoso.", "Controllare il funzionamento dell'apparecchio sostituendo il modulo HCM.", 3, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("1011", "La temperatura misurata dalla sonda dei gas combusti è troppo alta", "Sonda di temperatura dei gas combusti o cablaggio difettosi.", "Staccare il cavo dalla sonda; controllare la sonda, eventualmente sostituirla; verificare interruzioni o cortocircuiti del cavo, eventualmente sostituirlo.", 1, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("1012", "Il ventilatore funziona irregolarmente", "Cablaggio o collegamenti ad innesto del ventilatore o dell'automatismo difettosi, ventilatore o automatismo difettosi.", "Verificare cablaggio e connessioni del ventilatore; provare la sostituzione del ventilatore; controllare i collegamenti dell'automatismo ed eventualmente sostituirlo.", 1, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("1023", "Tempo di manutenzione impostato superato", "Manutenzione programmata dovuta.", "Effettuare la manutenzione dell'apparecchio.", 1, BOSCH_9000I_MODELS, MAN_BOSCH_9000I),
        c("A1", "Aumento significativo della temperatura nell'involucro", "Temperatura esterna troppo elevata o calcare nel blocco di riscaldamento.", "L'apparecchio regola automaticamente la potenza per evitare il surriscaldamento; verificare la ventilazione e l'eventuale calcare nello scambiatore.", 2, BOSCH_4600_6600, MAN_BOSCH_6600),
        c("A6", "Sensore della temperatura dell'acqua in entrata difettoso", "Sensore di temperatura o relativi collegamenti difettosi.", "Controllare il sensore e i relativi collegamenti; se il problema persiste sostituire il sensore.", 2, BOSCH_6600_MODELS, MAN_BOSCH_6600),
        c("AC", "Cortocircuito tra i sensori di temperatura", "Cortocircuito tra le sonde di temperatura.", "Resettare l'apparecchio; se il problema persiste chiamare un tecnico specializzato.", 2, BOSCH_6600_MODELS, MAN_BOSCH_6600),
        c("C2", "Mancato raggiungimento del punto di combustione desiderato", "Pressione di ingresso del gas errata o tipo di gas non corrispondente alla targhetta.", "Controllare la pressione di ingresso del gas e il tipo di gas; resettare l'apparecchio; se persiste contattare l'assistenza.", 3, BOSCH_6600_MODELS, MAN_BOSCH_6600),
        c("C9", "Il sensore barometrico è difettoso o fuori dai limiti", "Sensore barometrico difettoso o valori fuori campo.", "Resettare l'apparecchio; se il problema persiste contattare l'assistenza tecnica.", 3, BOSCH_6600_MODELS, MAN_BOSCH_6600),
        c("CC", "Sensore di pressione dell'aria di combustione scollegato o difettoso", "Sensore scollegato dalla centralina, tubo di collegamento al ventilatore scollegato o con perdite, aspirazione eccessiva nel condotto fumi.", "Controllare il sensore di pressione dell'aria, i collegamenti e il tubo verso il ventilatore; verificare le condizioni di pressione in canna fumaria.", 3, BOSCH_6600_MODELS, MAN_BOSCH_6600),
        c("CE", "Mancata autocalibrazione della combustione o guasto al sensore di pressione", "Tipo di gas non corrispondente alla targhetta o sensore di pressione difettoso.", "Verificare il tipo di gas; resettare l'apparecchio; se persiste contattare l'assistenza tecnica.", 3, BOSCH_6600_MODELS, MAN_BOSCH_6600),
        c("E7", "Errore interno al dispositivo di controllo", "Guasto interno dell'unità di controllo.", "Resettare l'apparecchio; se il problema persiste chiamare un tecnico specializzato e qualificato.", 3, BOSCH_6600_MODELS, MAN_BOSCH_6600),
        c("E8", "La sonda di temperatura dell'acqua in uscita rileva un surriscaldamento", "Surriscaldamento dell'acqua in uscita.", "Far raffreddare l'apparecchio e riprovare; se il problema persiste contattare l'assistenza tecnica.", 3, BOSCH_6600_MODELS, MAN_BOSCH_6600),
        c("CO", "Diverse unità configurate come Master nella rete Master-Slave", "Indirizzamento errato in cascata: più unità impostate come Master.", "Configurare una sola unità come Master nella rete.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("E0", "Errore del pressostato differenziale (visualizzato dopo 3 errori E8)", "Pressostato differenziale guasto, cablaggio aperto/in corto, portata insufficiente o perdite di carico eccessive.", "Controllare cablaggio e portata; sostituire il pressostato se apre/chiude in continuazione; rivedere le perdite di carico dell impianto.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("E1", "Errore di sequenza di fase (solo unità trifase)", "Cavi di rete allentati o sequenza delle fasi errata.", "Serrare i cavi e invertire la sequenza di una coppia di fasi.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("E2", "Errore di comunicazione tra interfaccia utente e scheda di comando principale del modulo idraulico", "Comando cablato scollegato, sequenza dei cavi errata o interferenze elettromagnetiche.", "Collegare/riordinare i cavi di comunicazione; allontanare o schermare l unità da forti interferenze.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("E3", "Errore della sonda di temperatura dell uscita dello scambiatore della resistenza di riserva T1", "Raccordo della sonda T1 allentato, bagnato o sonda guasta.", "Ricollegare/asciugare il raccordo e applicare colla impermeabile; sostituire la sonda se guasta.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("E4", "Errore della sonda di temperatura dell ACS T5", "Raccordo della sonda T5 allentato, bagnato o sonda guasta.", "Ricollegare/asciugare il raccordo e applicare colla impermeabile; sostituire la sonda se guasta.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("E5", "Errore della sonda di temperatura del refrigerante in uscita T3 della bobina alettata in raffrescamento", "Raccordo della sonda T3 allentato, bagnato o sonda guasta.", "Ricollegare/asciugare il raccordo e applicare colla impermeabile; sostituire la sonda se guasta.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("E6", "Errore della sonda di temperatura ambiente T4", "Raccordo della sonda T4 allentato, bagnato o sonda guasta.", "Ricollegare/asciugare il raccordo e applicare colla impermeabile; sostituire la sonda se guasta.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("E7", "Errore della sonda Tbt1", "Raccordo della sonda Tbt1 allentato, bagnato o sonda guasta.", "Ricollegare/asciugare il raccordo e applicare colla impermeabile; sostituire la sonda se guasta.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("E8", "Errore di portata acqua", "Valvole chiuse, filtro sporco, aria nell impianto, pressione bassa, pompa non al massimo o vaso di espansione scarico.", "Aprire le valvole, pulire il filtro, sfogare l impianto, ripristinare la pressione > 1 bar e portare la pompa al massimo; verificare il vaso di espansione.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("E9", "Errore della sonda del tubo di aspirazione Th", "Raccordo della sonda Th allentato, bagnato o sonda guasta.", "Ricollegare/asciugare il raccordo e applicare colla impermeabile; sostituire la sonda se guasta.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("EA", "Errore della sonda di temperatura di scarico Tp", "Raccordo della sonda Tp allentato, bagnato o sonda guasta.", "Ricollegare/asciugare il raccordo e applicare colla impermeabile; sostituire la sonda se guasta.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("Eb", "Errore della sonda del pannello solare Tsolar", "Raccordo della sonda solare allentato, bagnato o sonda guasta.", "Ricollegare/asciugare il raccordo e applicare colla impermeabile; sostituire la sonda se guasta.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("Ed", "Errore della sonda di temperatura dell acqua in ingresso Tw_in", "Raccordo della sonda Tw_in allentato, bagnato o sonda guasta.", "Ricollegare/asciugare il raccordo e applicare colla impermeabile; sostituire la sonda se guasta.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("EE", "Guasto della scheda di comando EEPROM del modulo idraulico principale", "Parametri EEPROM corrotti o chip/scheda guasti.", "Riscrivere i dati EEPROM; se persiste sostituire il chip o la scheda di comando.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("bH", "Guasto della scheda PED", "Scheda PED o modulo IPM difettosi.", "Spegnere e riaccendere dopo 5 minuti; se persiste sostituire la scheda o il modulo IPM.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("H0", "Errore di comunicazione tra scheda madre B e scheda di comando principale del modulo idraulico", "Cavo scollegato, sequenza errata o forti interferenze.", "Collegare/riordinare i cavi; schermare o spostare l unità in caso di interferenze.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("H1", "Errore di comunicazione tra convertitore di frequenza A e scheda madre B del modulo idraulico", "Alimentazione o collegamenti tra le schede difettosi.", "Verificare alimentazione e collegamenti; sostituire le schede se necessario.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("H2", "Errore della sonda T2 all ingresso dello scambiatore a piastre lato refrigerante in raffrescamento", "Raccordo della sonda T2 allentato, bagnato o sonda guasta.", "Ricollegare/asciugare il raccordo; sostituire la sonda se guasta.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("H3", "Errore della sonda T2B all uscita dello scambiatore lato refrigerante in raffrescamento", "Raccordo della sonda T2B allentato, bagnato o sonda guasta.", "Ricollegare/asciugare il raccordo; sostituire la sonda se guasta.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("H4", "Tre attivazioni consecutive della protezione P6", "Protezione modulo P6 intervenuta tre volte.", "Consultare la voce P6 e rimuovere la causa prima di resettare.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("H5", "Errore della sonda di temperatura interna Ta", "Sonda Ta non configurata o guasta.", "Configurare la sonda Ta sull interfaccia; sostituire sonda o interfaccia se guasta.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("H6", "Errore ventola in corrente continua", "Forte vento contrario o motore della ventola guasto.", "Proteggere l unità dal vento o sostituire il motore della ventola.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("H7", "Guasto di tensione del circuito principale", "Tensione fuori intervallo, accensioni ravvicinate o circuito guasto sulla scheda.", "Verificare la tensione di rete, attendere 3 minuti tra le accensioni e sostituire la scheda se guasta.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("H8", "Errore del sensore di pressione", "Raccordo del sensore allentato o sensore guasto.", "Ricollegare il raccordo; sostituire il sensore se guasto.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("H9", "Errore della sonda Tw2", "Raccordo della sonda allentato, bagnato o sonda guasta.", "Ricollegare/asciugare il raccordo; sostituire la sonda se guasta.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("HA", "Errore della sonda TW_out dell acqua in uscita dallo scambiatore a piastre", "Raccordo della sonda TW_out allentato, bagnato o sonda guasta.", "Ricollegare/asciugare il raccordo; sostituire la sonda se guasta.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("Hb", "Protezione PP attivata 3 volte con TW_out < 7 °C", "Bassa pressione ripetuta con acqua in uscita sotto 7 °C.", "Consultare la voce PP/P0 e rimuovere la causa prima di resettare.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("Hd", "Errore di comunicazione tra unità Master e Slave", "Indirizzo o cablaggio errato, fusibile della scheda o collegamento H1-H2.", "Correggere indirizzo e cablaggio; verificare il fusibile della scheda e il collegamento H1-H2.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("HE", "Errore di comunicazione tra scheda madre e termostato (temperatura esterna > 30 °C in riscaldamento)", "Riscaldamento attivo con temperatura esterna molto alta.", "Disattivare il riscaldamento quando la temperatura supera i 30 °C.", 2, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("HF", "Errore EEPROM del convertitore di frequenza", "Parametri EEPROM errati, chip o modulo principale guasti.", "Riscrivere i dati EEPROM; sostituire chip o modulo se guasto.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("HH", "Errore H6 visualizzato 10 volte in 2 ore", "Errore ventola H6 ripetuto.", "Consultare la voce H6 e rimuovere la causa prima di resettare.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("HL", "Guasto del modulo PFC", "Modulo PFC difettoso.", "Contattare il distributore o l assistenza.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("HP", "Protezione di bassa pressione (Pe < 0,6 MPa) attivata 3 volte in un ora", "Bassa pressione ripetuta nel circuito refrigerante.", "Consultare la voce P0 e rimuovere la causa prima di resettare.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("P0", "Protezione di bassa pressione", "Refrigerante assente, scambiatore esterno sporco/ostruito, portata acqua bassa o valvola di espansione bloccata.", "Rabboccare il refrigerante, pulire lo scambiatore, verificare la portata acqua e la valvola di espansione.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("P1", "Protezione di alta pressione", "Portata acqua bassa con acqua calda, pressione impianto sotto 0,1 MPa, refrigerante scarso o valvola di espansione bloccata.", "Sfogare l impianto, ripristinare la pressione a 0,15-0,18 MPa, rabboccare il refrigerante e verificare la valvola di espansione.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("P3", "Protezione da sovracorrente del compressore", "Sovracorrente del compressore o tensione di alimentazione bassa.", "Vedere P1 e verificare/aumentare la tensione di alimentazione.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("P4", "Protezione da alta temperatura di scarico", "Refrigerante insufficiente o sonde TW_out/T1/T5 allentate.", "Vedere P1, rabboccare il refrigerante e ricollegare le sonde.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("P5", "Protezione per differenza elevata di temperatura tra acqua in ingresso e uscita dello scambiatore a piastre", "Valvole chiuse, filtro sporco, aria, pressione bassa, pompa non al massimo, vaso scarico o circuito troppo resistente.", "Aprire le valvole, pulire il filtro, sfogare, ripristinare la pressione, portare la pompa al massimo e verificare il vaso e le perdite di carico.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("P6", "Protezione modulo", "Tensione bassa, spazio insufficiente, scambiatore sporco, ventola ferma, refrigerante scarso, portata acqua bassa, sonde allentate o scheda guasta.", "Verificare tensione, spazi e ventilazione, pulire lo scambiatore, rabboccare il refrigerante, sfogare l impianto, serrare i cavi e sostituire la scheda se guasta.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("P9", "Protezione della ventola", "Ventola bloccata o motore difettoso.", "Contattare il distributore o l assistenza.", 3, BOSCH_COMPRESS_MODELS, MAN_BOSCH_COMPRESS),
        c("1001", "Nessuna comunicazione tra controller e telecomando", "Cattiva connessione EMS tra display e Installer Board.", "Verificare entrambi i capi del cablaggio EMS tra le schede.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("1010", "Nessuna comunicazione bus EMS", "Cattiva connessione cavo EMS; cablaggio bus EMS difettoso.", "Verificare collegamento cavi EMS; scollegare moduli extension e riavviare.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("1017", "Pressione esercizio troppo bassa (info)", "Impianto scaricato senza riempimento; vaso espansione senza pressione; vaso troppo piccolo; valvola limitazione perdite; impianto perdite.", "Riempire impianto; verificare vaso espansione; sostituire valvola; cercare perdite.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("1018", "Tempo manutenzione scaduto", "Modello svedese: necessaria manutenzione ogni 3/5 anni.", "Prenotare intervento manutenzione.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("1037", "Sonda esterna difettosa, riscaldamento in sostituzione", "Sensori T1 e TL2 difettosi; cavi rotti/cortocircuitati; connessioni xCU difettose.", "Verificare sensori T1/TL2, cablaggi e schede xCU-THH/xCU-SRH.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("1041", "Mancanza tensione durante asciugatura massetto", "Perdita alimentazione.", "Verificare fusibili e collegamenti.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("1081", "Due unità master nel sistema", "Più di una unità display nell'unità interna.", "Rimuovere unità display in eccesso.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("1082", "Due unità master nel sistema", "Più di una unità display nel sistema.", "Rimuovere unità display in eccesso.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("1201", "Connessione radio Comfort-Key/sensori interrotta", "Batteria scarica o disturbo radio.", "Sostituire batteria; verificare posizione sensori.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3021", "Sonda mandata HK1 difettosa, sostituzione attiva", "Cattiva connessione sonda mandata.", "Verificare cablaggio sonda.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3022", "Sonda mandata HK2 difettosa, sostituzione attiva", "Cattiva connessione sonda mandata.", "Verificare cablaggio sonda.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3023", "Sonda mandata HK3 difettosa, sostituzione attiva", "Cattiva connessione sonda mandata.", "Verificare cablaggio sonda.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3024", "Sonda mandata HK4 difettosa, sostituzione attiva", "Cattiva connessione sonda mandata.", "Verificare cablaggio sonda.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3061", "Nessuna comunicazione modulo miscelatore HK1", "Cattiva connessione EMS tra xCU-THH e modulo miscelatore.", "Verificare cablaggio EMS.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3062", "Nessuna comunicazione modulo miscelatore HK2", "Cattiva connessione EMS tra xCU-THH e modulo miscelatore.", "Verificare cablaggio EMS.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3063", "Nessuna comunicazione modulo miscelatore HK3", "Cattiva connessione EMS tra xCU-THH e modulo miscelatore.", "Verificare cablaggio EMS.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3064", "Nessuna comunicazione modulo miscelatore HK4", "Cattiva connessione EMS tra xCU-THH e modulo miscelatore.", "Verificare cablaggio EMS.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3071", "Nessuna comunicazione telecomando HK1", "Cattiva connessione EMS tra xCU-THH e sensore ambiente.", "Verificare cablaggio EMS.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3072", "Nessuna comunicazione telecomando HK2", "Cattiva connessione EMS tra xCU-THH e sensore ambiente.", "Verificare cablaggio EMS.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3073", "Nessuna comunicazione telecomando HK3", "Cattiva connessione EMS tra xCU-THH e sensore ambiente.", "Verificare cablaggio EMS.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3074", "Nessuna comunicazione telecomando HK4", "Cattiva connessione EMS tra xCU-THH e sensore ambiente.", "Verificare cablaggio EMS.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3081", "Errore config: telecomando HK1 non usato", "Sensore ambiente su circuito 1 non definito.", "Verificare assegnazione sensore al circuito corretto.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3082", "Errore config: telecomando HK2 non usato", "Sensore ambiente su circuito 2 non definito.", "Verificare assegnazione sensore al circuito corretto.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3083", "Errore config: telecomando HK3 non usato", "Sensore ambiente su circuito 3 non definito.", "Verificare assegnazione sensore al circuito corretto.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3084", "Errore config: telecomando HK4 non usato", "Sensore ambiente su circuito 4 non definito.", "Verificare assegnazione sensore al circuito corretto.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3091", "Sonda ambiente HK1 difettosa", "Configurazione errata sensore esterno; sensore rotto.", "Verificare impostazioni Service/Sistema/Analisi; sostituire sensore.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3092", "Sonda ambiente HK2 difettosa", "Configurazione errata sensore esterno; sensore rotto.", "Verificare impostazioni Service/Sistema/Analisi; sostituire sensore.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3093", "Sonda ambiente HK3 difettosa", "Configurazione errata sensore esterno; sensore rotto.", "Verificare impostazioni Service/Sistema/Analisi; sostituire sensore.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3094", "Sonda ambiente HK4 difettosa", "Configurazione errata sensore esterno; sensore rotto.", "Verificare impostazioni Service/Sistema/Analisi; sostituire sensore.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3102", "Nessuna comunicazione unità/modulo miscelatore", "Pairing errato sensore-modulo; connessione EMS difettosa.", "Verificare indirizzi modulo e controllo; verificare EMS.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3111", "Errore config: telecomando tipo errato HK1", "Sensore sostituito con tipo diverso (igrometro).", "Verificare Service/Impostazioni/Sistema/Analisi; avviare auto-identificazione.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3112", "Errore config: telecomando tipo errato HK2", "Sensore sostituito con tipo diverso (igrometro).", "Verificare Service/Impostazioni/Sistema/Analisi; avviare auto-identificazione.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3113", "Errore config: telecomando tipo errato HK3", "Sensore sostituito con tipo diverso (igrometro).", "Verificare Service/Impostazioni/Sistema/Analisi; avviare auto-identificazione.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3114", "Errore config: telecomando tipo errato HK4", "Sensore sostituito con tipo diverso (igrometro).", "Verificare Service/Impostazioni/Sistema/Analisi; avviare auto-identificazione.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3121", "Limitazione temperatura attivata HK1", "Alta temperatura; cablaggio intermittente termostato-MC1.", "Verificare valvola/modulo miscelatore; soglia termostato; continuità cablaggio.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3122", "Limitazione temperatura attivata HK2", "Alta temperatura; cablaggio intermittente termostato-MC1.", "Verificare valvola/modulo miscelatore; soglia termostato; continuità cablaggio.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3123", "Limitazione temperatura attivata HK3", "Alta temperatura; cablaggio intermittente termostato-MC1.", "Verificare valvola/modulo miscelatore; soglia termostato; continuità cablaggio.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3124", "Limitazione temperatura attivata HK4", "Alta temperatura; cablaggio intermittente termostato-MC1.", "Verificare valvola/modulo miscelatore; soglia termostato; continuità cablaggio.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3141", "Sonda umidità HK1 difettosa", "Sensore umidità rotto nel sensore ambiente.", "Sostituire sensore ambiente.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3142", "Sonda umidità HK2 difettosa", "Sensore umidità rotto nel sensore ambiente.", "Sostituire sensore ambiente.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3143", "Sonda umidità HK3 difettosa", "Sensore umidità rotto nel sensore ambiente.", "Sostituire sensore ambiente.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3144", "Sonda umidità HK4 difettosa", "Sensore umidità rotto nel sensore ambiente.", "Sostituire sensore ambiente.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3161", "Batteria scarica HK1", "Basso livello batteria sensore radio.", "Sostituire batteria.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3162", "Batteria scarica HK2", "Basso livello batteria sensore radio.", "Sostituire batteria.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3163", "Batteria scarica HK3", "Basso livello batteria sensore radio.", "Sostituire batteria.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3164", "Batteria scarica HK4", "Basso livello batteria sensore radio.", "Sostituire batteria.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3181", "Radio: sensore ambiente HK1 senza segnale", "Batteria scarica sensore radio.", "Sostituire batteria.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3182", "Radio: sensore ambiente HK2 senza segnale", "Batteria scarica sensore radio.", "Sostituire batteria.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3183", "Radio: sensore ambiente HK3 senza segnale", "Batteria scarica sensore radio.", "Sostituire batteria.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("3184", "Radio: sensore ambiente HK4 senza segnale", "Batteria scarica sensore radio.", "Sostituire batteria.", 2, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5102", "Pressione alta sensore JR1 (info)", "JR1 > temp. max condensazione per >2s con compressore attivo.", "Pulire filtro SC1; verificare circolazione; spurgare aria; aggiornare SW xCU-SRH v9.12+.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5103", "Pressione alta JR1 ripetuta (allarme)", "Codice 5102/5152 >2 volte in 3h o >15min continui; blocco WP.", "Pulire filtro SC1; verificare circolazione; spurgare aria; reset manuale.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5104", "Temp. alta gas caldo TR6 (info)", "TR6 >110°C per 5s; blocco WP temporaneo.", "Verificare lettura TR6; pulire scambiatore; verificare refrigerante.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5105", "Temp. alta TR6 ripetuta (allarme)", "Codice 5104 >2 volte in 3h o >15min; blocco WP.", "Verificare flusso aria; connessione segnale EEV-VR1; rabboccare refrigerante; reset manuale.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5106", "Segnale TL2 fuori range (info)", "TL2 > T1+3K per >2min con ventola ferma; usa T1 come placeholder.", "Verificare sensore TL2 e cablaggio; auto-risoluzione quando TL2<T1+2K.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5108", "Segnale TR1 compressore fuori range (info)", "TR1 > T1+15K per >2min o < T1-15K; invalida TR1.", "Verificare TR1 e cablaggio; auto-risoluzione quando valido.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5109", "Segnale TR1 ripetuto (allarme)", "Codice 5108 >2 volte in 3h o >15min; blocco WP.", "Verificare TR1; sostituire se difettoso; reset manuale.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5115", "Segnale JR0 bassa pressione fuori range (info)", "Segnale JR0 <0.5V o >4.5V DC; blocco WP temporaneo.", "Verificare JR0 e cablaggio; SW v9.12+ riduce occorrenze.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5116", "Segnale JR0 ripetuto (allarme)", "Codice 5115 >2 volte in 3h o >15min; blocco WP.", "Verificare JR0; sostituire sensore o scheda xCU-SRH; reset manuale.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5117", "Segnale JR1 alta pressione fuori range (info)", "Segnale JR1 <0.5V o >4.5V DC; blocco WP temporaneo.", "Verificare JR1 e cablaggio; se persistente -> 5118.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5118", "Segnale JR1 ripetuto (allarme)", "Codice 5117 >2 volte in 3h o >15min; blocco WP.", "Sostituire scheda xCU-SRH o sensore JR1; reset manuale.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5119", "Sovracorrente inverter (info)", "Inverter rileva >27A (chassis piccolo) o >25A (grande); blocco WP temporaneo.", "Verificare cablaggio inverter-compressore; compressore bloccato; contropressione alta; equalizzare pressione e riavviare.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5120", "Sovracorrente inverter ripetuta (allarme)", "Codice 5119 >10 volte in 3h o >15min; blocco WP.", "Verificare cablaggio, resistenza compressore-massa (>10kOhm), resistenze avvolgimenti (0.502 Ohm a 20°C); sostituire compressore o inverter.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5121", "Errore controllo compressore (info)", "Guasto azionamento compressore (rotor bloccato); blocco WP temporaneo.", "Riavviare apparecchio; se ricorrente vedi 5122.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5122", "Guasto controllo compressore (allarme)", "Codice 5121 >2 volte in 3h o >15min; blocco WP.", "Verificare connessione inverter-compressore; resistenza avvolgimento-massa; sostituire compressore o inverter; reset manuale.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5123", "Assorbimento compressore alto (info)", "Sovracorrente compressore (rotor bloccato); blocco WP temporaneo.", "Riavviare; se ricorrente vedi 5124.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5124", "Assorbimento compressore alto ripetuto (allarme)", "Codice 5123 >2 volte in 3h o >15min; blocco WP.", "Verificare resistenza avvolgimento-massa (<10kOhm -> sostituire compressore); sostituire inverter; reset manuale.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5125", "Sovracorrente inverter (info, v2)", "Sovraccarico temporaneo o errore monitoraggio inverter; alimentazione difettosa.", "Ciclo alimentazione e riavvio; verificare cablaggio alimentazione inverter.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5126", "Sovracorrente inverter ripetuta (allarme)", "Codice 5125 >2 volte in 3h o >15min; blocco WP.", "Verificare alimentazione rete inverter; sostituire inverter; reset manuale.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5127", "Temp. inverter alta (info)", "Inverter sovratemperatura; ventola avviata per raffreddamento; compressore bloccato.", "Verificare flusso aria ODU; pulire dissipatore inverter.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5128", "Temp. inverter alta ripetuta (allarme)", "Codice 5127 >2 volte in 3h o >15min; blocco WP.", "Verificare flusso aria, ventola, dissipatore, cablaggio; test ventola manuale; sostituire inverter; reset manuale.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5129", "Parametrizzazione inverter errata (allarme)", "xCU-SRH richiede set parametri non compatibile con compressore; SW errata o inverter sbagliato.", "Installare SW xCU-SRH corretta per modello; verificare inverter e compressore corretti.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5130", "Catena sicurezza inverter interrotta (info)", "Termostato FE3 o pressostato MR1 scollegati/difettosi; flusso insufficiente; TR6 errato.", "Verificare FE3, MR1, flusso scambiatore, TR6; se rotor bloccato sostituire compressore.", 1, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5131", "Catena sicurezza inverter interrotta ripetuta (allarme)", "Codice 5130 >2 volte in 3h o >15min; blocco WP; errore interno inverter (STO).", "Verificare FE3, MR1, flusso, TR6; sostituire inverter se errore STO interno; reset manuale.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5132", "Errore interno inverter (allarme)", "Errore generico inverter (IPM, DC-bus, AC-input, DSP/PFC, sensore dissipatore, MCU, fasi); blocco WP.", "SW xCU-SRH <v9.12: anche sovratensione AC; aggiornare SW o sostituire inverter.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5134", "Errore comunicazione inverter (allarme)", "Nessuna comunicazione Modbus xCU-SRH-inverter; blocco WP.", "Aggiornare SW xCU-SRH v9.10+; verificare connettori e cavo Modbus; sostituire scheda o cavo.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5135", "Sottotensione alimentazione inverter (allarme)", "Collegamento alimentazione difettoso; ciclo ON/OFF troppo rapido; tensione rete bassa.", "Verificare collegamento; attendere 1min tra cicli; contattare fornitore energia; reset manuale.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026),
        c("5136", "Sovratensione alimentazione inverter (allarme)", "Inverter rileva tensione ingresso alta; blocco WP; SW <v9.12 mappa anche DC-bus/AC-sottotensione.", "Se con 5132 -> verifica 5132; se con 5135 -> verifica 5135; aggiornare SW; contattare fornitore energia; reset manuale.", 3, BOSCH_COMPRESS_2026_MODELS, MAN_BOSCH_COMPRESS_2026)
      ],
      [
        d("Condens 7000i - Manuale utente (IT)", "Manuale uso"),
        d("Condens 7000i - Manuale installatore (IT)", "Manuale tecnico"),
        d("Condens 1200 W - Manuale utente (IT)", "Manuale uso"),
        d("Condens 1200 W - Manuale installatore (IT)", "Manuale tecnico"),
        d("Condens 1200 W 32/35 - Manuale installatore (IT)", "Manuale tecnico", "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721110213"),
        d("Condens 2300 W - Manuale utente (IT)", "Manuale uso"),
        d("Condens 2300 W - Manuale installatore (IT)", "Manuale tecnico"),
        d("Condens 4300i W C - Manuale utente (IT)", "Manuale uso"),
        d("Condens 4300i W C - Manuale installatore (IT)", "Manuale tecnico"),
        d("Condens 4300i W P - Manuale utente (IT)", "Manuale uso"),
        d("Condens 4300i W P - Manuale installatore (IT)", "Manuale tecnico"),
        d("Condens 5000 W 21/27 - Manuale installatore (IT)", "Manuale tecnico"),
        d("Condens 9000i W - Manuale installatore e manutenzione (IT)", "Manuale tecnico"),
        d("Condens 9000i W - Manuale uso (IT)", "Manuale uso"),
        d("Condens 5300i WM 24/100 S - Manuale installatore (IT)", "Manuale tecnico"),
        d("Condens 5300i WT - Manuale installatore (IT)", "Manuale tecnico"),
        d("Condens 5300i WM 24/100 - Manuale utente (IT)", "Manuale uso"),
        d("Condens 5300i WM 24/100 - Manuale installatore (IT)", "Manuale tecnico"),
        d("Condens 5300i WM 24/210 - Manuale utente (IT)", "Manuale uso"),
        d("Condens 5700i W - Manuale utente (IT)", "Manuale uso"),
        d("Condens 5700i W ComSys C6 - Manuale installatore (IT)", "Manuale tecnico"),
        d("Condens 5700i W ComSys C5 - Manuale installatore (IT)", "Manuale tecnico"),
        d("Condens 5700i WT - Manuale installatore (IT)", "Manuale tecnico"),
        d("Therm 4600 S - Manuale installazione e uso (IT)", "Manuale tecnico"),
        d("Therm 6600 S - Manuale installazione e uso (IT)", "Manuale tecnico", MAN_BOSCH_6600),
        d("Therm 4600 SO - Manuale installazione e uso (IT)", "Manuale tecnico"),
        d("Therm 4000 T - Manuale installazione e uso (IT)", "Manuale tecnico"),
        d("Gaz 6000 W - Manuale installatore (EN)", "Manuale tecnico"),
        d("Compress 2000 AWF - Installazione e istruzioni per l'uso (IT)", "Manuale tecnico"),
        d("Compress 5800i/6800i AW - Service Manual (DE/EN)", "Manuale tecnico", "MAN_BOSCH_COMPRESS_2026")
      ]
    ),

    marca("Chaffoteaux", "Francia", "https://www.chaffoteaux.it",
      "Pigma e Alixia; scaldacqua a gas Celt Star. Gruppo Ariston.",
      [
        m("Pigma Advance 25", "Caldaia murale", "Metano/GPL", "25", "Condensazione compatta"),
        m("Pigma Advance 30", "Caldaia murale", "Metano", "30", "Condensazione ad alta potenza"),
        m("Pigma Advance EXT 25", "Caldaia murale", "Metano/GPL", "25", "Condensazione, installabile anche all'esterno"),
        m("Alixia 24 FF", "Caldaia murale", "Metano", "24", "Camera stagna"),
        m("Celt Star 11 FF", "Scaldacqua a gas", "Metano", "11", "Camera stagna, storico scaldacqua")
      ],
      [
        c("501", "Mancata accensione", "Gas o elettrodo", "Controllare gas ed elettrodo di rilevazione. Reset.", 3),
        c("502", "Fiamma parassita", "Rilevazione fiamma anomala", "Verificare elettrodo e scheda.", 3),
        c("108", "Pressione bassa", "Impianto scarico", "Rabboccare a 1,2 bar.", 2),
        c("103", "Circolazione insufficiente", "Pompa o filtro", "Pulire filtro e verificare pompa.", 2),
        c("105", "Sonda riscaldamento guasta", "NTC mandata fuori range", "Sostituire la sonda.", 2),
        c("106", "Sonda sanitario guasta", "NTC ACS fuori range", "Sostituire la sonda.", 2),
        c("110", "Sovratemperatura primario", "Scambiatore ostruito", "Pulizia scambiatore e verifica pompa.", 3),
        c("101", "Sovratemperatura", "Termostato di sicurezza.", "Verificare circolazione e riarmare.", 3),
        c("104", "Circolazione insufficiente", "Pompa o filtro.", "Pulire filtro e verificare pompa.", 2),
        c("107", "Circolazione insufficiente", "Pompa o filtro.", "Pulire filtro e verificare pompa.", 2),
        c("109", "Pressione impianto > 3 bar", "Pressione eccessiva.", "Verificare la pressione dell'impianto.", 2),
        c("112", "Circuito aperto o cortocircuito sonda ritorno", "Sonda ritorno.", "Verificare la sonda e il cablaggio.", 2),
        c("114", "Circuito aperto o cortocircuito sonda esterna", "Sonda esterna.", "Verificare la sonda e il cablaggio.", 2),
        c("116", "Termostato pavimento aperto", "Termostato pavimento.", "Verificare il termostato pavimento.", 2),
        c("118", "Problema alle sonde circuito primario", "Sonde primario.", "Verificare le sonde del circuito primario.", 2),
        c("203", "Circuito aperto o cortocircuito sonda bollitore", "Sonda bollitore.", "Verificare la sonda e il cablaggio.", 2),
        c("205", "Sonda sanitario difettosa (kit solare)", "Sonda sanitario.", "Verificare la sonda.", 2),
        c("208", "Sovratemperatura bollitore", "Sovratemperatura bollitore.", "Verificare la circolazione e il bollitore.", 3),
        c("301", "Errore EEPROM", "EEPROM corrotta.", "Togliere alimentazione; se persiste sostituire la scheda.", 3),
        c("302", "Errore di comunicazione", "Comunicazione interna.", "Togliere alimentazione; se persiste sostituire la scheda.", 3),
        c("303", "Errore scheda principale", "Scheda principale.", "Togliere alimentazione; se persiste sostituire la scheda.", 3),
        c("304", "Troppi sblocchi (>5 in 15 min)", "Numero massimo di reset.", "Attendere prima di riprovare.", 2),
        c("306", "Errore scheda principale", "Scheda principale.", "Togliere alimentazione; se persiste sostituire la scheda.", 3),
        c("307", "Errore scheda principale", "Scheda principale.", "Togliere alimentazione; se persiste sostituire la scheda.", 3),
        c("313", "Tensione di alimentazione inferiore al limite", "Tensione insufficiente.", "Verificare l'alimentazione elettrica.", 3),
        c("411", "Circuito aperto o cortocircuito sonda ambiente Zona 1", "Sonda ambiente Zona 1.", "Verificare la sonda e il cablaggio.", 2),
        c("412", "Circuito aperto o cortocircuito sonda ambiente Zona 2", "Sonda ambiente Zona 2.", "Verificare la sonda e il cablaggio.", 2),
        c("413", "Circuito aperto o cortocircuito sonda ambiente Zona 3", "Sonda ambiente Zona 3.", "Verificare la sonda e il cablaggio.", 2),
        c("503", "Rilevamento fiamma con valvola gas chiusa (dopo 20 s)", "Fiamma parassita persistente.", "Verificare elettrodo e scheda.", 3),
        c("504", "Distacco fiamma (dopo 6 volte 5P3)", "Distacco fiamma ripetuto.", "Verificare elettrodi e condotto fumi.", 3),
        c("610", "Sonda scambiatore aperta", "Sonda scambiatore.", "Verificare e sostituire la sonda.", 2),
        c("612", "Velocità ventilatore insufficiente", "Ventilatore.", "Verificare il ventilatore.", 3),
      ],
      [
        d("Pigma Advance - Manuale utente (IT)", "Manuale uso"),
        d("Celt Star - Manuale installazione (IT)", "Manuale tecnico")
      ]
    ),

    marca("Cointra", "Spagna", "https://www.cointra.it",
      "Caldaie Supreme e scaldacqua TNC/Aral; gruppo Ferroli.",
      [
        m("Supreme 25 C", "Caldaia murale", "Metano/GPL", "25", "Condensazione"),
        m("Supreme 30 C", "Caldaia murale", "Metano", "30", "Condensazione ad alta potenza"),
        m("Superlative Supra 24 C", "Caldaia murale", "Metano/GPL", "24", "Condensazione con microaccumulo, H2 Ready 20%"),
        m("Superlative Supra 28 C", "Caldaia murale", "Metano/GPL", "28", "Condensazione con microaccumulo, H2 Ready 20%"),
        m("Superlative Supra 34 C", "Caldaia murale", "Metano/GPL", "34", "Condensazione con microaccumulo, H2 Ready 20%"),
        m("Aral TB-80", "Scaldacqua elettrico", "Elettrico", "1,5", "Accumulo 80 litri"),
        m("TNC 11", "Scaldacqua a gas", "Metano", "11", "Istantaneo a camera aperta")
      ],
      [
        c("A01", "Accensione fallita", "Gas o elettrodo", "Controllare gas ed elettrodo. Reset.", 3),
        c("A02", "Fiamma parassita", "Rilevazione fiamma anomala", "Verificare elettrodo e scheda.", 3),
        c("A03", "Sovratemperatura", "Pompa ferma", "Sbloccare la pompa.", 3),
        c("A04", "Errore pressostato fumi", "Ventilatore o pressostato", "Verificare ventilatore e tubetto del pressostato.", 3),
        c("F37", "Pressione bassa", "Impianto scarico", "Caricare a 1,2 bar.", 2),
        c("F07", "Temperatura fumi elevata", "Scambiatore sporco", "Pulizia scambiatore. Tecnico abilitato.", 3),
        c("E1", "Termostato di sicurezza scaldacqua", "Resistenza o termostato guasto", "Verificare il termostato a riarmo manuale e la resistenza.", 2),
        c("A05", "Intervento protezione ventilatore", "Anomalia F15 generata per 1 ora consecutiva.", "Vedi anomalia F15.", 3),
        c("A06", "No hay llama tras la fase de encendido", "Anomalia elettrodo, fiamma instabile, offset, condotti ostruiti, sifone.", "Controllare elettrodo, bruciatore, offset, condotti, sifone.", 3),
        c("F10", "Anomalia sensor de ida 1", "Sensore averiado, cableado.", "Controlar cableado o cambiar sensor.", 2),
        c("F11", "Anomalia sensor de ACS", "Sensore averiado, cableado.", "Controlar cableado o cambiar sensor.", 2),
        c("F12", "Anomalia sensor de ida 2", "Sensore averiado, cableado.", "Controlar cableado o cambiar sensor.", 2),
        c("F13", "Anomalía sonda de humos", "Sonda averiada, cableado.", "Controlar cableado o sustituir sonda.", 3),
        c("F14", "Anomalía sensor de ida 2", "Sensore averiado, cableado.", "Controlar cableado o cambiar sensor.", 2),
        c("F15", "Anomalía del ventilador", "Falta tensión 230V, señal taquimétrica, ventilador averiado.", "Controlar cableado conector 3/5 polos y ventilador.", 3),
        c("F34", "Tensión de alimentación inferior a 170V", "Problemas red eléctrica.", "Controlar instalación eléctrica.", 3),
        c("F39", "Anomalía sonda exterior", "Sonda averiada o cableado.", "Controlar cableado o cambiar sensor.", 2),
        c("F41", "Actuación protección DELTA T máximo", "Sensor calefacción/retorno averiado, no circula agua, aire.", "Controlar sensores, circulador, purgar aire.", 3),
        c("F42", "Anomalía sensor de calefacción", "Sensor averiado.", "Cambiar sensor.", 2),
        c("F43", "Actuación protección intercambiador", "No circula agua, aire en instalación.", "Controlar circulador, purgar aire.", 3),
        c("F50", "Anomalía válvula del gas", "Cableado actuador modulante, válvula averiada.", "Controlar cableado y válvula.", 3),
        c("F51", "Calibración incorrecta", "Parámetros incorrectos.", "Controlar parámetros y hacer Calibración 100%.", 3),
        c("F52", "Anomalía sensor de calefacción", "Sensor averiado.", "Cambiar sensor.", 2),
        c("F53", "Frecuencia de red anómala", "Problemas red eléctrica.", "Controlar instalación eléctrica.", 3),
        c("F56", "Calibración incorrecta", "Parámetros incorrectos.", "Controlar parámetros.", 3),
        c("A54", "Anomalía centralita AGC01", "Error interno.", "Desconectar 10s, conectar, cambiar centralita.", 3),
        c("A55", "Anomalía centralita AGC01", "Error interno.", "Desconectar 10s, conectar, cambiar centralita.", 3),
        c("A61", "Anomalía centralita AGC01", "Error interno.", "Controlar conexión tierra, cambiar centralita.", 3),
        c("A62", "No hay comunicación centralita/válvula gas", "Centralita desconectada, válvula averiada.", "Conectar centralita, controlar cableado.", 3),
        c("A63", "Anomalía centralita AGC01", "Error interno.", "Desconectar 10s, conectar, cambiar centralita.", 3),
        c("F64", "Anomalía centralita AGC01", "Error interno.", "Desconectar 10s, conectar, cambiar centralita.", 3),
        c("A65", "Anomalía centralita AGC01", "Error interno.", "Desconectar 10s, conectar, cambiar centralita.", 3),
        c("F66", "Carga firmware no terminada", "Firmware.", "Recargar firmware o cambiar tarjeta.", 3),
        c("A23", "Anomalía parámetros tarjeta", "Parámetro mal configurado.", "Controlar parámetro tarjeta.", 3),
        c("A24", "Anomalía parámetros tarjeta", "Parámetro mal configurado.", "Controlar parámetro tarjeta.", 3),
        c("F20", "Anomalía parámetros tarjeta", "Parámetro mal configurado.", "Controlar parámetro tarjeta.", 3),
        c("F21", "Anomalía parámetros tarjeta", "Parámetro mal configurado.", "Controlar parámetro tarjeta.", 3),
        c("F40", "Anomalía sensor de retorno", "Sensor averiado.", "Controlar cableado o cambiar sensor.", 2),
        c("F47", "Anomalía sensor de calefacción", "Sensor averiado.", "Cambiar sensor.", 2),
        c("F67", "Error BCC Service key", "BCC Service key.", "Quitar dispositivo BCC Service key.", 3),
        c("F68", "Error BCC Service key", "Carga archivo BCC.", "Repetir procedimiento.", 3),
        c("A68", "Error BCC Service key", "Carga archivo BCC.", "Repetir procedimiento.", 3),
        c("A64", "Superado número máximo Reset", "Reset esauridos.", "Desconectar 60s.", 2),
        c("F07", "Anomalía parámetros tarjeta", "Parámetro mal configurado.", "Controlar parámetro tarjeta.", 3),
      ],
      [
        d("Supreme - Manuale d'uso (IT)", "Manuale uso")
      ]
    ),

    marca("Cosmogas", "Italia", "https://www.cosmogas.com",
      "Ametis, Formentera e Bluenergy; produttore marchigiano.",
      [
        m("Ametis 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione compatta"),
        m("Ametis 28", "Caldaia murale", "Metano", "28", "Condensazione"),
        m("NOVAplus 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione a bruciatore premiscelato"),
        m("NOVAplus 34", "Caldaia murale", "Metano/GPL", "34", "Condensazione a bruciatore premiscelato"),
        m("Formentera 25 K", "Caldaia murale", "Metano", "25", "Condensazione con sanitario istantaneo"),
        m("Bluenergy 28", "Caldaia murale", "Metano", "28", "Condensazione ad alta modulazione")
      ],
      [
        c("01", "Blocco mancata accensione", "Assenza fiamma, gas o elettrodo", "Verificare alimentazione gas e pulire l'elettrodo. Reset.", 3),
        c("02", "Intervento termostato di sicurezza", "Sovratemperatura primario", "Controllare pompa e circolazione, poi riarmare.", 3),
        c("03", "Pressione impianto bassa", "Impianto sotto 0,5 bar", "Caricare a 1-1,5 bar e verificare perdite e vaso.", 2),
        c("04", "Anomalia ventilatore o pressostato fumi", "Ventilatore fermo o tubetto del pressostato", "Verificare che il ventilatore giri all'avvio e il tubetto sia libero.", 3),
        c("05", "Sonda mandata guasta", "NTC mandata interrotta o fuori range", "Misurare la resistenza e sostituire la sonda.", 2),
        c("06", "Sonda sanitario guasta", "NTC ACS fuori range", "Controllare connettore e sostituire la sonda sanitario.", 2),
        c("07", "Errore termostato fumi", "Scarico ostruito o scambiatore sporco", "Pulizia e verifica condotto fumi.", 3),
        c("08", "Errore scheda elettronica", "Guasto interno scheda", "Togliere tensione; se persiste sostituire la scheda.", 3),
        c("Loc 0", "Errore memoria E2prom", "Memoria E2prom interna scheda.", "Sostituire la scheda di comando.", 3),
        c("Loc 1", "Mancata rilevazione fiamma", "Pressione gas insufficiente, elettrodi sporchi, sensore ionizzazione.", "Verificare pressione gas e elettrodi. Sostituire scheda se necessario.", 3),
        c("Loc 2", "Guasto relè comando valvola gas", "Relè valvola gas.", "Sostituire la scheda di comando.", 3),
        c("Loc 3", "Temperatura massima raggiunta", "Pompa o sensori elettrici.", "Ripristinare circolazione; sostituire sensori/fusibili.", 3),
        c("Loc 4", "Apparecchio in errore da più di 20 ore", "Ultimo errore visualizzato a param. 1052.", "Operare secondo l'errore visualizzato.", 2),
        c("Loc 5", "Ventilatore fermo per più di 60 s", "Ventilatore non alimentato a 230V.", "Sostituire ventilatore o scheda.", 3),
        c("Loc 6", "Ventilatore a velocità troppo bassa per più di 60 s", "Ventilatore.", "Sostituire ventilatore o scheda.", 3),
        c("Loc 7", "Ventilatore a velocità troppo alta per più di 60 s", "Ventilatore.", "Sostituire ventilatore o scheda.", 3),
        c("Loc 8", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 9", "Memoria E2prom non aggiornata", "Memoria E2prom.", "Sostituire la scheda di comando.", 3),
        c("Loc 10", "Parametri interni memoria E2prom sbagliati", "Memoria.", "Sostituire la scheda di comando.", 3),
        c("Loc 11", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 12", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 13", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 14", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 15", "Fusibile fumi bruciato", "Fusibile protezione temperatura fumi.", "Sostituire il fusibile di protezione fumi.", 3),
        c("Loc 16", "Superamento massima temperatura fumi", "Circuito riscaldamento, blocchi d'aria.", "Sfiatare l'aria, controllare pompa.", 3),
        c("Loc 17", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 18", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 19", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 20", "Fiamma presente 10 s dopo chiusura valvola gas", "Valvola gas.", "Sostituire valvola gas o scheda.", 3),
        c("Loc 21", "Fiamma presente prima dell'accensione", "Valvola gas.", "Sostituire valvola gas o scheda.", 3),
        c("Loc 22", "Perdita fiamma per 3 volte consecutive", "Corrente ionizzazione, CO2.", "Sostituire candeletta ionizzazione o scheda.", 3),
        c("Loc 23", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 24", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 25", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 26", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 27", "Troppi carichi di impianto in un'ora", "Pressostato.", "Sostituire pressostato se non tarato.", 2),
        c("Loc 28", "Tempo di riempimento impianto troppo elevato", "Pressostato.", "Sostituire pressostato se non tarato.", 2),
        c("Loc 29", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 30", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 31", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 32", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 33", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 34", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 35", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 36", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 37", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 38", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
        c("Loc 39", "Errore software interno scheda", "Scheda di comando.", "Sostituire la scheda di comando.", 3),
      ],
      [
        d("Ametis - Manuale d'uso (IT)", "Manuale uso"),
        d("Ametis - Manuale installatore (IT)", "Manuale tecnico")
      ]
    ),

    marca("Elco", "Italia", "https://www.elco.it",
      "Logon e Trigon; gruppo Ariston. Storica gamma residenziale.",
      [
        m("Logon 25", "Caldaia murale", "Metano/GPL", "25", "Condensazione"),
        m("Logon 30", "Caldaia murale", "Metano", "30", "Condensazione ad alta potenza"),
        m("Thision S Plus", "Caldaia murale", "Metano/GPL", "13-54", "Condensazione; taglie da 13 a 54 kW"),
        m("Thision S Plus Duo", "Caldaia murale", "Metano/GPL", "15-24", "Condensazione con accumulo ACS integrato"),
        m("Thision S Plus Combi", "Caldaia murale", "Metano/GPL", "24-34", "Condensazione con accumulo integrato 25 l"),
        m("Thision S Plus Compact", "Caldaia a basamento", "Metano", "13-24", "Condensazione con bollitore 100 l"),
        m("Thision S Plus Solar", "Caldaia a basamento", "Metano/GPL", "2,0-18,2", "Condensazione con bollitore 380 l; combustibile da confermare su scheda ErP"),
        m("Trigon 24", "Caldaia murale", "Metano", "24", "Camera stagna")
      ],
      [
        c("108", "Pressione circuito insufficiente", "Impianto sotto 0,6 bar", "Riempire a 1,2 bar.", 2),
        c("103", "Circolazione insufficiente", "Pompa o filtro", "Pulire filtro e verificare pompa.", 2),
        c("110", "Sovratemperatura primario", "Circolazione nulla", "Verificare pompa e riarmare dopo raffreddamento.", 3),
        c("105", "Sonda riscaldamento guasta", "NTC mandata fuori range", "Sostituire la sonda.", 2),
        c("106", "Sonda sanitario guasta", "NTC ACS fuori range", "Sostituire la sonda.", 2),
        c("305", "Errore scheda elettronica", "Guasto interno scheda", "Togliere tensione; se persiste sostituire la scheda.", 3),
        c("10", "Errore sensore esterno", "Sensore esterno.", "Controllare il sensore esterno.", 2),
        c("20", "Errore sensore di mandata", "Sensore mandata.", "Controllare il sensore di mandata.", 2),
        c("40", "Errore sensore di ritorno", "Sensore ritorno.", "Controllare il sensore di ritorno.", 2),
        c("50", "Errore sensore T3 (ACS)", "Sensore ACS.", "Controllare il sensore ACS.", 2),
        c("61", "Errore comunicazione bus", "Comunicazione bus.", "Controllare il collegamento bus.", 3),
        c("78", "Pressione acqua fuori range", "Pressostato.", "Verificare pressione e pressostato.", 2),
        c("101", "Sovratemperatura", "Sovratemperatura.", "Reset con tasto RESET.", 3),
        c("102", "Errore sensore pressione", "Sensore pressione.", "Reset con tasto RESET.", 3),
        c("104", "Circolazione insufficiente", "Circolazione.", "Reset con tasto RESET.", 3),
        c("109", "Pressione oltre il massimo consentito", "Pressione eccessiva.", "Reset con tasto RESET.", 3),
        c("111", "Temperatura massima superata", "Temperatura massima.", "Intervento tecnico.", 3),
        c("112", "Sonda di ritorno difettosa", "Sonda ritorno.", "Intervento tecnico.", 2),
        c("114", "Sonda esterna non disponibile", "Sonda esterna.", "Verificare il collegamento della sonda.", 2),
        c("117", "Pressione troppo alta (>3 bar)", "Pressione eccessiva.", "Ridurre la pressione.", 2),
        c("118", "Pressione troppo bassa (<1 bar)", "Pressione insufficiente.", "Reintegrare l'acqua.", 2),
        c("119", "Collegamento X2 pos. 4-5 mancante", "Collegamento X2.", "Verificare il collegamento.", 3),
        c("129", "Errore ventilatore", "Ventilatore.", "Intervento tecnico.", 3),
        c("133", "Fiamma assente dopo 5 tentativi", "Fiamma.", "Intervento tecnico.", 3),
        c("140", "Circolatore non rilevato / pressione dinamica", "Circolatore.", "Sblocco manuale del circolatore.", 3),
        c("151", "Errore ventilatore (controllo velocità)", "Ventilatore.", "Intervento tecnico.", 3),
        c("154", "Incremento mandata troppo veloce / ΔT eccessivo", "Circolazione.", "Intervento tecnico.", 3),
        c("180", "Nessun errore (spazzacamino)", "Spazzacamino.", "Segnalazione.", 1),
        c("181", "Nessun errore (messa in servizio)", "Messa in servizio.", "Segnalazione.", 1),
        c("197", "Contatto di sicurezza esterno aperto", "Termostato sicurezza pavimento.", "Intervento tecnico.", 3),
        c("201", "Sonda acqua calda difettosa (combi)", "Sonda ACS.", "Intervento tecnico.", 2),
        c("203", "Sonda accumulo difettosa", "Sonda accumulo.", "Intervento tecnico.", 2),
        c("303", "Errore scheda elettronica", "Scheda.", "Intervento tecnico.", 3),
        c("304", "Troppi sblocchi", "Reset esauriti.", "Intervento tecnico.", 3),
        c("306", "Errore scheda elettronica", "Scheda.", "Intervento tecnico.", 3),
        c("307", "Errore scheda elettronica", "Scheda.", "Intervento tecnico.", 3),
        c("309", "Gas relais check fallito", "Valvola gas.", "Intervento tecnico.", 3),
        c("407", "Sensore esterno cortocircuito", "Sensore esterno.", "Controllare il sensore.", 2),
        c("501", "Mancanza di fiamma", "Gas o elettrodo.", "Intervento tecnico.", 3),
        c("601", "Errore ventilatore (non parte)", "Ventilatore.", "Intervento tecnico.", 3),
        c("612", "Errore ventilatore (non parte)", "Ventilatore.", "Intervento tecnico.", 3),
      ],
      [
        d("Logon - Manuale utente (IT)", "Manuale uso")
      ]
    ),

    marca("ELM Leblanc", "Francia", "https://www.bosch-homecomfort.com/it/it/residenziale/informazioni/prodotti-e.l.m.-leblanc",
      "Storico marchio e.l.m. leblanc, oggi parte di Bosch Home Comfort. Gamma a condensazione Axélis, Odéalis, Mégalis e Stellis.",
      [
        m("Axélis CONDENS 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione compatta, predisposta solare"),
        m("Axélis CONDENS 28", "Caldaia murale", "Metano/GPL", "28", "Condensazione compatta ad alta potenza"),
        m("Odéalis CONDENS 24", "Caldaia murale", "Metano/GPL", "24", "Accumulo stratificato integrato da 42 litri"),
        m("Odéalis CONDENS 28", "Caldaia murale", "Metano/GPL", "28", "Accumulo 42 litri, alta potenza"),
        m("Mégalis CONDENS 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione combinata"),
        m("Mégalis CONDENS 30", "Caldaia murale", "Metano", "30", "Condensazione combinata"),
        m("Mégalis CONDENS 35", "Caldaia murale", "Metano", "35", "Condensazione alta potenza"),
        m("Mégalis CONDENS BALCONY 24", "Caldaia murale", "Metano/GPL", "24", "Da esterno, installazione su balcone"),
        m("Mégalis CONDENS INCASSO 24", "Caldaia murale", "Metano/GPL", "24", "Ad incasso, sostituzione caldaie esistenti"),
        m("Stellis SVB C 26", "Caldaia a basamento", "Gas", "", "Famiglia a condensazione SVB C 26"),
        m("Stellis SVB C 22/75 S", "Caldaia a basamento", "Gas", "", "Caldaia a condensazione con accumulo"),
        m("Stellis SVB C 30", "Caldaia a basamento", "Gas", "", "Famiglia a condensazione SVB C 30"),
        m("Ondéa Hydropower LC 9", "Scaldacqua a gas", "Gas", "15,7", "Portata nominale 9 l/min"),
        m("Stellis modulCONDENS SVB 30-100", "Caldaia a basamento", "Metano/GPL", "30-100", "Modulante a condensazione"),
        m("Stellis modulCONDENS SOLAR SVB 210", "Caldaia a basamento", "Metano/GPL", "24", "Con accumulo stratificato 210 litri"),
        m("GVS C 14-3C", "Caldaia murale", "Metano/GPL", "14", "Condensazione, solo riscaldamento"),
        m("GVS C 22-3C", "Caldaia murale", "Metano/GPL", "22", "Condensazione, solo riscaldamento"),
        m("GVM C 24-3C", "Caldaia murale", "Metano/GPL", "24", "Condensazione combinata; sanitario 24 kW"),
        m("GVM C 28-3C", "Caldaia murale", "Metano/GPL", "28", "Condensazione combinata; sanitario 27,4 kW")
      ],
      [
        c("EA", "Fiamma non riconosciuta", "Gas assente, elettrodo, valvola gas", "Aprire il gas, pulire gli elettrodi, premere Reset. Verificare la ionizzazione.", 3),
        c("CE", "Pressione di riempimento troppo bassa", "Impianto sotto 0,5 bar", "Rabboccare fino a 1-1,5 bar.", 2),
        c("CF", "Pressione troppo alta", "Carico eccessivo o vaso scarico", "Scaricare a 1,5 bar e verificare il vaso di espansione.", 2),
        c("C6", "Ventilatore non a regime", "Ventilatore, tubo Pitot o scarico ostruito", "Controllare ventilatore e pulizia condotto fumi.", 3),
        c("C4", "Ventilatore spento / velocità", "Ventilatore fermo", "Verificare ventilatore e cablaggio.", 3),
        c("E2", "Sensore temperatura mandata difettoso", "NTC interrotta", "Misurare e sostituire la sonda di mandata.", 2),
        c("E9", "Limitatore temperatura scambiatore", "Sovratemperatura o circolazione scarsa", "Spurgo aria, verifica pompa e valvole. Reset dopo raffreddamento.", 3),
        c("E1", "Sensore mandata cortocircuito", "NTC in corto", "Sostituire la sonda di mandata.", 2),
        c("F0", "Errore interno scheda", "Guasto scheda elettronica", "Togliere tensione; se persiste sostituire la scheda.", 3),
        c("C7", "Ventilatore bloccato", "Ventilatore sporco o bloccato, cavo con connettore difettoso.", "Controllare e sostituire se necessario il cavo del ventilatore con il connettore; verificare che il ventilatore non sia sporco o bloccato e sostituirlo se guasto.", 3, ["Stellis modulCONDENS", "Stellis SVB C"], "https://www.bosch-homecomfort.com/it/it/residenziale/informazioni/prodotti-e.l.m.-leblanc"),
        c("A5", "Sonda temperatura esterna difettosa", "Sonda esterna scollegata o cablaggio interrotto.", "Ripristinare il cablaggio, pulire i morsetti e sostituire la sonda esterna o il termoregolatore se necessario.", 2, ["Stellis modulCONDENS", "Stellis SVB C"], "https://www.bosch-homecomfort.com/it/it/residenziale/informazioni/prodotti-e.l.m.-leblanc"),
        c("d1", "Problema ionizzazione", "Cattura ionizzazione scarsa, elettrodo sporco o valvola gas.", "Pulire gli elettrodi, verificare la combustione e le impostazioni della valvola gas; sostituire l'elettrodo se necessario.", 3, ["Stellis SVB C"], "https://www.bosch-homecomfort.com/it/it/residenziale/informazioni/prodotti-e.l.m.-leblanc"),
        c("d5", "Sovratemperatura ACS", "Sonda ACS fuori range o circolazione insufficiente.", "Verificare circolazione, pompa e valvole; spurgo aria; sostituire la sonda ACS se guasta.", 3, ["Stellis SVB C Solar"], "https://www.bosch-homecomfort.com/it/it/residenziale/informazioni/prodotti-e.l.m.-leblanc")
      ],
      [
        d("Axélis CONDENS - Manuale utente (IT)", "Manuale uso"),
        d("Axélis CONDENS - Manuale installatore (IT)", "Manuale tecnico"),
        d("Axélis CONDENS - Addendum istruzioni installazione (IT)", "Manuale tecnico"),
        d("Odéalis CONDENS - Manuale utente (IT)", "Manuale uso"),
        d("Odéalis CONDENS - Manuale installatore (IT)", "Manuale tecnico"),
        d("Mégalis CONDENS - Manuale utente (IT)", "Manuale uso"),
        d("Mégalis CONDENS - Manuale installatore (IT)", "Manuale tecnico"),
        d("Mégalis CONDENS BALCONY - Manuale utente (IT)", "Manuale uso"),
        d("Mégalis CONDENS INCASSO - Manuale installazione (IT)", "Manuale tecnico"),
        d("Stellis modulCONDENS - Manuale utente (IT)", "Manuale uso"),
        d("Stellis modulCONDENS - Manuale installazione (IT)", "Manuale tecnico"),
        d("Stellis SVB C - Manuale installatore (IT)", "Manuale tecnico"),
        d("Stellis SVB C Solar - Manuale installatore (IT)", "Manuale tecnico"),
        d("Stellis SVB C 22/75 S - Manuale installatore (IT)", "Manuale tecnico"),
        d("Stellis SVB C 14/30 Solar - Manuale installatore (IT)", "Manuale tecnico"),
        d("Stellis SVB C 14/22/30 - Manuale installatore (IT)", "Manuale tecnico"),
        d("Stellis SVB C 30 - Manuale installatore (IT)", "Manuale tecnico"),
        d("Mégalis 400 - Manuale installatore (FR)", "Manuale tecnico"),
        d("Mégalis 400 R - Manuale installatore (FR)", "Manuale tecnico"),
        d("Mégalis NGVA - Manuale installatore (FR)", "Manuale tecnico"),
        d("Mégalis NGLA - Manuale installatore (FR)", "Manuale tecnico"),
        d("Mégalis / Mégalia / Égalis - Manuale installatore (FR)", "Manuale tecnico"),
        d("Mégalis iCondens - Manuale installatore (FR)", "Manuale tecnico"),
        d("Stellis GVSC 28 / GVAC 35 - Manuale installatore (FR)", "Manuale tecnico"),
        d("Stellis SVB C 26-1 HN - Manuale installatore (FR)", "Manuale tecnico"),
        d("Ondéa Hydropower LC 10/13/16 - Manuale installatore (FR)", "Manuale tecnico"),
        d("Ondéa Hydropower Bas NOx LC 9 - Manuale installazione e uso (FR)", "Manuale tecnico"),
        d("Ondéa Hydropower Bas NOx LC 10/14 - Manuale installazione e uso (FR)", "Manuale tecnico"),
        d("Scaldacqua WR10 G - Manuale installatore (FR)", "Manuale tecnico"),
        d("Scaldacqua WR8 G - Manuale installatore (FR)", "Manuale tecnico")
      ]
    ),

    marca("Ferroli", "Italia", "https://www.ferroli.com",
      "Bluehelix a condensazione e scaldacqua Sky/Titano.",
      [
        m("Bluehelix Tech RRT 24C", "Caldaia murale", "Metano/GPL", "24", "Condensazione, display touch"),
        m("Bluehelix Tech RRT 24 H", "Caldaia murale", "Metano/GPL", "24", "Condensazione con ACS, predisposta bollitore esterno"),
        m("Bluehelix Tech RRT 24 +", "Caldaia murale", "Metano/GPL", "24", "Versione ES/EN del 24 H (stesso apparecchio)"),
        m("Bluehelix Tech RRT 34C", "Caldaia murale", "Metano", "34", "Condensazione alta potenza"),
        m("Bluehelix Maxima 28C", "Caldaia murale", "Metano", "28", "Alto range di modulazione"),
        m("Titano Twin 80", "Scaldacqua elettrico", "Elettrico", "1,5", "Doppio serbatoio"),
        m("Sky 80", "Scaldacqua elettrico", "Elettrico", "1,5", "Accumulo 80 litri")
      ],
      [
        c("A01", "Mancata accensione del bruciatore", "Gas, elettrodo, valvola gas", "Verificare gas e pulire l'elettrodo. Reset. Controllare la valvola gas.", 3),
        c("A02", "Fiamma parassita", "Rilevazione fiamma a bruciatore spento", "Verificare elettrodo e scheda.", 3),
        c("A03", "Intervento protezione sovratemperatura", "Circolazione assente", "Sbloccare la pompa, verificare valvole e filtri. Reset a freddo.", 3),
        c("A04", "Errore pressostato fumi", "Ventilatore o pressostato", "Verificare ventilatore e tubetto del pressostato.", 3),
        c("A06", "Mancanza fiamma dopo accensione", "Fiamma instabile, elettrodo rilevazione", "Pulire elettrodo di ionizzazione e controllare la terra.", 2),
        c("A08", "Anomalia condensa / sifone", "Sifone condensa ostruito", "Smontare e pulire il sifone della condensa.", 2),
        c("F05", "Anomalia ventilatore", "Ventilatore fermo o pressostato fumi", "Verificare che il ventilatore giri all'avvio.", 3),
        c("F07", "Temperatura fumi elevata", "Scambiatore sporco", "Pulizia scambiatore primario. Tecnico abilitato.", 3),
        c("F10", "Sonda mandata cortocircuito", "NTC mandata in corto", "Sostituire la sonda di mandata.", 2),
        c("F14", "Sonda mandata aperta", "NTC mandata interrotta", "Sostituire la sonda di mandata.", 2),
        c("F37", "Pressione impianto insufficiente", "Pressione sotto la soglia", "Ripristinare 1-1,5 bar. Controllare perdite e vaso.", 2),
        c("F39", "Sonda esterna guasta", "Sonda esterna fuori range", "Verificare o sostituire la sonda esterna.", 2),
        c("F47", "Sonda pressione acqua", "Sensore pressione fuori range", "Verificare il sensore di pressione e il cablaggio.", 2),
        c("A05", "Intervento protezione ventilatore", "Anomalia F15 generata per 1 ora consecutiva.", "Vedi anomalia F15.", 3),
        c("F11", "Anomalia sensore ritorno", "Sensore danneggiato, cablaggio in corto o interrotto.", "Verificare il cablaggio o sostituire il sensore.", 2),
        c("F12", "Anomalia sensore sanitario", "Sensore danneggiato, cablaggio in corto o interrotto.", "Verificare il cablaggio o sostituire il sensore.", 2),
        c("F13", "Anomalia sonda fumi", "Sonda danneggiata, cablaggio in corto o interrotto.", "Verificare il cablaggio o sostituire la sonda fumi.", 3),
        c("F15", "Anomalia ventilatore", "Mancanza tensione 230V, segnale tachimetrico interrotto, ventilatore danneggiato.", "Verificare il cablaggio del connettore 8 poli e il ventilatore.", 3),
        c("F34", "Tensione di alimentazione inferiore a 170V", "Problemi alla rete elettrica.", "Verificare l'impianto elettrico.", 3),
        c("F35", "Frequenza di rete anomala", "Problemi alla rete elettrica.", "Verificare l'impianto elettrico.", 3),
        c("A41", "Posizionamento sensore", "Sensore riscaldamento staccato dal tubo.", "Controllare il corretto posizionamento e funzionamento del sensore.", 2),
        c("A42", "Anomalia sensore riscaldamento", "Sensore danneggiato.", "Sostituire il sensore.", 2),
        c("F43", "Intervento protezione scambiatore", "Mancanza di circolazione H2O, aria nell'impianto.", "Verificare il circolatore; sfiatare l'impianto.", 3),
        c("F52", "Anomalia sensore riscaldamento", "Sensore danneggiato.", "Sostituire il sensore.", 2),
        c("A61", "Anomalia centralina", "Errore interno della centralina.", "Controllare la connessione di terra; eventualmente sostituire la centralina.", 3),
        c("A62", "Mancanza di comunicazione tra centralina e valvola gas", "Centralina non connessa o valvola danneggiata.", "Connettere la centralina alla valvola gas; sostituire la valvola.", 3),
        c("A63", "Anomalia centralina", "Errore interno della centralina.", "Controllare la connessione di terra; eventualmente sostituire la centralina.", 3),
        c("F64", "Anomalia centralina", "Errore interno della centralina.", "Controllare la connessione di terra; eventualmente sostituire la centralina.", 3),
        c("A65", "Anomalia centralina", "Errore interno della centralina.", "Controllare la connessione di terra; eventualmente sostituire la centralina.", 3),
        c("F66", "Anomalia centralina", "Errore interno della centralina.", "Controllare la connessione di terra; eventualmente sostituire la centralina.", 3),
        c("A23", "Anomalia parametri scheda", "Errata impostazione parametro scheda.", "Verificare ed eventualmente modificare il parametro scheda.", 3),
        c("A24", "Anomalia parametri scheda", "Errata impostazione parametro scheda.", "Verificare ed eventualmente modificare il parametro scheda.", 3),
        c("F20", "Anomalia parametri scheda", "Errata impostazione parametro scheda.", "Verificare ed eventualmente modificare il parametro scheda.", 3),
        c("F21", "Anomalia parametri scheda", "Errata impostazione parametro scheda.", "Verificare ed eventualmente modificare il parametro scheda.", 3),
        c("A26", "Anomalia parametri scheda", "Errata impostazione parametro scheda.", "Verificare ed eventualmente modificare il parametro scheda.", 3),
        c("F40", "Anomalia parametri scheda", "Errata impostazione parametro scheda.", "Verificare ed eventualmente modificare il parametro scheda.", 3),
      ],
      [
        d("Bluehelix Tech - Manuale d'uso (IT)", "Manuale uso"),
        d("Bluehelix Tech - Manuale installatore (IT)", "Manuale tecnico")
      ]
    ),

    marca("Fondital", "Italia", "https://www.fondital.com",
      "Antea, Itaca e Delfis; produttore bresciano.",
      [
        m("Antea Condensing KC 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione, scambiatore monotubo"),
        m("Antea Condensing KC 28", "Caldaia murale", "Metano", "28", "Condensazione"),
        m("Itaca KC 28", "Caldaia murale", "Metano", "28", "Condensazione con bollitore"),
        m("Delfis KC 24", "Caldaia murale", "Metano", "24", "Camera stagna")
      ],
      [
        c("E01", "Blocco accensione", "Mancata rilevazione fiamma", "Verificare gas ed elettrodi. Reset.", 3),
        c("E02", "Intervento termostato di sicurezza", "Circolazione assente", "Controllare pompa e valvole, poi riarmare.", 3),
        c("E03", "Errore pressostato fumi", "Ventilatore o pressostato", "Verificare ventilatore e tubetto.", 3),
        c("E04", "Pressione impianto bassa", "Sotto 0,5 bar", "Caricare a 1-1,2 bar.", 2),
        c("E05", "Sonda mandata guasta", "NTC fuori range", "Sostituire la sonda.", 2),
        c("E06", "Sonda sanitario guasta", "NTC ACS fuori range", "Sostituire la sonda.", 2),
        c("E40", "Errore ventilatore", "Ventilatore o pressostato fumi", "Verificare ventilatore e tubetto siliconico del pressostato.", 3),
        c("E07", "Guasto sonda fumi", "Sonda fumi.", "Contattare assistenza.", 2),
        c("E14", "Guasto sonda disgiuntore", "Sonda disgiuntore.", "Contattare assistenza.", 2),
        c("E15", "Guasto sonda ritorno", "Sonda ritorno.", "Contattare assistenza.", 2),
        c("E24", "Guasto sonda collettore solare (SCS)", "Sonda solare.", "Contattare assistenza.", 2),
        c("E28", "Guasto sonda bollitore solare (SBS)", "Sonda bollitore solare.", "Contattare assistenza.", 2),
        c("E31", "Guasto collegamento Comando Remoto", "Comando Remoto.", "Contattare assistenza.", 3),
        c("E35", "Intervento termostato sicurezza bassa temperatura", "Termostato sicurezza bassa temperatura.", "Contattare assistenza.", 3),
        c("E36", "Guasto sonda mandata zona miscelata 2", "Sonda mandata zona 2.", "Contattare assistenza.", 2),
        c("E37", "Guasto sonda mandata zona miscelata 3", "Sonda mandata zona 3.", "Contattare assistenza.", 2),
        c("E38", "Intervento termostato sicurezza bassa temperatura zona 2", "Termostato sicurezza zona 2.", "Contattare assistenza.", 3),
        c("E39", "Intervento termostato sicurezza bassa temperatura zona 3", "Termostato sicurezza zona 3.", "Contattare assistenza.", 3),
        c("E41", "Mancata comunicazione scheda/dispositivi periferici", "Comunicazione scheda.", "Contattare assistenza.", 3),
        c("E43", "Errore di configurazione ingressi", "Configurazione ingressi.", "Contattare assistenza.", 3),
        c("E44", "Sonda ambiente non funziona", "Sonda ambiente.", "Contattare assistenza.", 2),
        c("E47", "Sonda esterna non funziona", "Sonda esterna.", "Contattare assistenza.", 2),
        c("E61", "Sonda ambiente zona 1 guasta", "Sonda ambiente zona 1.", "Contattare assistenza.", 2),
        c("E62", "Sonda ambiente zona 2 guasta", "Sonda ambiente zona 2.", "Contattare assistenza.", 2),
        c("E63", "Sonda ambiente zona 3 guasta", "Sonda ambiente zona 3.", "Contattare assistenza.", 2),
        c("E78", "Derivata di mandata troppo alta", "Circolazione.", "Contattare assistenza.", 3),
        c("E85", "Sonda di ritorno > 105°C", "Sonda ritorno.", "Contattare assistenza.", 3),
        c("E88", "Riduzione potenza per temperatura fumi elevata", "Temperatura fumi.", "Contattare assistenza.", 3),
        c("E99", "Raggiunto numero massimo di sblocchi da Comando Remoto", "Reset esauriti.", "Scollegare e ricollegare l'alimentazione.", 2),
        c("E151", "Valvola gas scollegata o scheda guasta", "Valvola gas o scheda.", "Contattare assistenza.", 3),
        c("E158", "APS_LOCKOUT", "Ventilatore.", "Contattare assistenza.", 3),
        c("E160", "MAX_TRIALS_LOCKOUT", "Vedi E01.", "Contattare assistenza.", 3),
        c("E162", "Sonda di mandata > 95°C", "Sonda mandata o circolatore.", "Contattare assistenza.", 3),
      ],
      [
        d("Antea Condensing - Manuale d'uso (IT)", "Manuale uso", "https://www.fondital.com/downloads/10553/6155/IST-ISCHIA-CONDENSING-NEXT-ERP-GAR-AEE-Uso-IT.pdf"),
        d("Antea Condensing - Manuale installatore (IT)", "Manuale tecnico", "https://www.fondital.com/downloads/10554/6156/IST-ISCHIA-CONDENSING-NEXT-GRUNDFOS-ERP-GAR-AEE-Installaz-Manut-IT.pdf"),
        d("Antea Condensing KC 12/24/28 - Installazione, uso e manutenzione (EN)", "Manuale tecnico")
      ]
    ),

    marca("Hermann Saunier Duval", "Francia", "https://www.hermann-saunierduval.it",
      "Thematek, Semiatek e Isofast; gruppo Vaillant.",
      [
        m("Thematek Condensing 25", "Caldaia murale", "Metano/GPL", "25", "Condensazione compatta"),
        m("Thematek Condensing 30", "Caldaia murale", "Metano", "30", "Condensazione"),
        m("Isofast Condens 35", "Caldaia murale", "Metano", "35", "Microaccumulo per ACS stabile")
      ],
      [
        c("F22", "Pressione acqua bassa", "Impianto scarico", "Caricare a 1,2-1,5 bar.", 2),
        c("F28", "Blocco accensione", "Mancata rilevazione fiamma all'avvio", "Verificare gas ed elettrodi, poi reset. Controllare la valvola gas.", 3),
        c("F29", "Spegnimento fiamma in funzionamento", "Ricircolo fumi o elettrodo", "Pulire elettrodo di ionizzazione e verificare il terminale.", 3),
        c("F61", "Errore valvola gas", "Cablaggio o valvola gas", "Controllare connettori e sostituire la valvola se necessaria.", 3),
        c("F75", "Errore pompa o sensore pressione", "Pompa bloccata o sensore", "Sbloccare il rotore della pompa e verificare il sensore.", 2),
        c("F83", "Variazione temperatura insufficiente", "Circolazione scarsa, aria", "Spurgare i radiatori e verificare la pompa.", 2),
        c("S53", "Attesa per circolazione", "Delta di temperatura anomalo", "Aprire le zone e pulire il filtro. Ripristino automatico.", 1),
        c("F1", "Guasto accensione", "Gas non arriva o flusso insufficiente.", "Spegnere, attendere 5 s, riaccendere; se persiste contattare tecnico.", 3),
        c("F2", "Mancata estrazione o aspirazione dell'aria", "Sistema di sicurezza blocca il funzionamento.", "Contattare un tecnico qualificato.", 3),
        c("F4", "Guasto accensione", "Gas o alimentazione elettrica interrotta.", "Verificare rubinetto gas e alimentazione; spegnere e riaccendere.", 3),
        c("F5", "Difetto di surriscaldamento", "Surriscaldamento.", "Contattare un tecnico.", 3),
        c("F6", "Difetto sensore temperatura riscaldamento", "Cavi sensore difettosi.", "Verificare i collegamenti del sensore.", 2),
        c("F7", "Difetto sensore temperatura sanitaria", "Cavi sensore difettosi.", "Verificare i collegamenti del sensore.", 2),
        c("F9", "Difetto sensore pressione circuito riscaldamento", "Sensore pressione.", "Verificare i collegamenti del sensore.", 2),
        c("F10", "Difetto sensore ritorno riscaldamento", "Cavi sensore difettosi.", "Verificare i collegamenti del sensore.", 2),
        c("F11", "Errore comunicazione interfaccia utente", "Comunicazione scheda/interfaccia.", "Verificare il collegamento tra scheda e interfaccia.", 3),
        c("F13", "Difetto scheda principale", "Scheda difettosa.", "Verificare i collegamenti della scheda principale.", 3),
        c("F16", "Assenza di fiamma", "Meccanismo gas difettoso.", "Verificare il meccanismo di gas.", 3),
        c("F18", "Difetto interfaccia utente", "Scheda difettosa.", "Verificare l'interfaccia utente.", 3),
        c("F19", "Difetto sensore temperatura mandata ACS circuito riscaldamento", "Cavi sensore difettosi.", "Verificare i collegamenti del sensore.", 2),
        c("F20", "Interfaccia utente incompatibile con scheda principale", "Componenti incompatibili.", "Verificare la compatibilità.", 3),
        c("F23", "Assenza di circolazione dell'acqua", "Pompa.", "Verificare la pompa.", 3),
        c("F26", "Scarto di temperatura massimo raggiunto tra mandata e ritorno", "Circolazione insufficiente.", "Verificare il collegamento dei sensori.", 2),
      ],
      [
        d("Thematek Condensing - Manuale utente (IT)", "Manuale uso")
      ]
    ),

    marca("Immergas", "Italia", "https://www.immergas.com",
      "Victrix a condensazione e scaldacqua a gas Caesar/Rapax.",
      [
        m("Victrix Tera 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione compatta"),
        m("Victrix Tera 28", "Caldaia murale", "Metano", "28", "Condensazione"),
        m("Victrix Zeus 25", "Caldaia murale", "Metano", "25", "Con bollitore inox integrato"),
        m("Victrix Pro 32", "Caldaia murale", "Metano", "32", "Condensazione professionale"),
        m("Caesar Eco 11", "Scaldacqua a gas", "Metano", "11", "Istantaneo a camera stagna"),
        m("Rapax 11", "Scaldacqua a gas", "Metano", "11", "Camera aperta, compatto")
      ],
      [
        c("01", "Blocco mancata accensione", "Assenza gas o elettrodo di rilevazione", "Controllare il gas, pulire l'elettrodo, premere Reset.", 3),
        c("02", "Blocco termostato sicurezza", "Circolazione insufficiente, sonda mandata", "Controllare pompa e by-pass. Riarmo con Reset.", 3),
        c("03", "Errore pressostato/ventilatore", "Ventilatore o pressostato fumi", "Verificare ventilatore e tubetto del pressostato.", 3),
        c("06", "Anomalia sonda mandata", "NTC mandata fuori range", "Misurare e sostituire la sonda di mandata.", 2),
        c("07", "Anomalia sonda sanitario", "NTC ACS fuori range", "Misurare e sostituire la sonda sanitario.", 2),
        c("10", "Pressione impianto insufficiente", "Pressione sotto soglia del pressostato", "Caricare a 1-1,2 bar. Verificare vaso e perdite.", 2),
        c("12", "Anomalia sonda mandata", "NTC mandata interrotta o scollegata", "Controllare cablaggio e resistenza della sonda.", 2),
        c("20", "Blocco fiamma parassita", "Rilevazione fiamma con valvola gas chiusa", "Verificare elettrodo e ceramica; sostituire scheda se persiste.", 3),
        c("27", "Circolazione insufficiente", "Delta T elevato, pompa o filtro", "Spurgare, pulire filtro e verificare pompa.", 2),
        c("28", "Sonda mandata/ritorno invertite", "Sonde montate invertite", "Verificare il posizionamento delle sonde.", 2),
        c("31", "Scheda non compatibile o guasta", "Errore di comunicazione interno", "Spegnere 30 secondi. Se persiste, sostituzione scheda.", 3),
        c("37", "Pressione impianto bassa", "Pressostato bassa pressione", "Caricare l'impianto a 1-1,2 bar.", 2),
        c("98", "Norma installazione termostato", "Requisiti di installazione termostato", "Installazione secondo norme UNI EN 14545: posizionamento a parete, altezza 1,5m, distanza da fonti di calore, collegamento al circuito idraulico con valvole di isolamento.", 2),
        c("04", "Blocco resistenza contatti", "Anomalia sull'alimentazione della valvola gas rilevata dalla scheda.", "Premere il pulsante di Reset.", 3),
        c("05", "Anomalia sonda mandata", "Anomalia sulla sonda NTC di mandata.", "La caldaia non parte.", 2),
        c("08", "Numero massimo di reset raggiunto", "Tentativi di reset esauriti.", "Attendere almeno un'ora per recuperare un tentativo; togliendo e riapplicando l'alimentazione si riacquistano 5 tentativi.", 2),
        c("15", "Errore configurazione", "Anomalia o incongruenza sul cablaggio elettrico di caldaia.", "Verificare che la caldaia sia configurata correttamente; in caso di ripristino riparte senza reset.", 3),
        c("16", "Anomalia ventilatore", "Guasto meccanico o elettronico del ventilatore.", "Premere il pulsante di Reset.", 3),
        c("23", "Anomalia sonda ritorno", "Anomalia sulla sonda NTC di ritorno.", "La caldaia non parte.", 2),
        c("24", "Anomalia pulsantiera", "Anomalia sulla pulsantiera.", "In caso di ripristino delle condizioni normali la caldaia riparte senza reset.", 2),
        c("29", "Anomalia sonda fumi", "Anomalia sulla sonda fumi.", "La caldaia non parte.", 2),
        c("38", "Perdita segnale di fiamma", "Spegnimento inaspettato della fiamma del bruciatore con caldaia accesa.", "In caso di ripristino delle condizioni normali la caldaia riparte senza reset.", 2),
        c("43", "Blocco per perdita segnale di fiamma", "Perdita segnale di fiamma ripetuta nell'arco di un tempo prestabilito.", "Premere il pulsante di Reset; la caldaia effettua un ciclo di postventilazione prima di ripartire.", 3),
        c("45", "Delta T elevato", "Innalzamento improvviso e non previsto del delta T tra sonda mandata e ritorno.", "Viene limitata la potenza del bruciatore; verificare circolazione, circolatore e sonda di ritorno.", 2),
        c("47", "Limitazione potenza bruciatore", "Elevata temperatura fumi rilevata.", "La caldaia riduce la potenza erogata per non danneggiarsi.", 2),
        c("51", "Caduta comunicazione con CAR Wireless", "Caduta di comunicazione tra caldaia e comando remoto wireless.", "Verificare il funzionamento del CAR Wireless e la carica delle batterie.", 2),
        c("60", "Anomalia circolatore bloccato", "Circolatore fermo per girante bloccata o guasto elettrico.", "Provare lo sblocco del circolatore; in caso di ripristino la caldaia riparte senza reset.", 3),
        c("61", "Presenza aria nel circolatore", "Aria rilevata all'interno del circolatore.", "Effettuare lo sfiato del circolatore e del circuito di riscaldamento.", 2),
        c("70", "Scambio sonda mandata/ritorno", "Errore nel collegamento del cablaggio di caldaia.", "La caldaia non parte.", 3),
        c("75", "Malfunzionamento sonda mandata e/o ritorno", "Possibile rottura di una o entrambe le sonde di mandata e ritorno.", "La caldaia non parte.", 2),
        c("76", "Deriva temperature sonde mandata e/o ritorno", "Malfunzionamento di una o entrambe le sonde di mandata e ritorno.", "La caldaia non parte.", 2),
      ],
      [
        d("Victrix Tera - Libretto istruzioni (IT)", "Manuale uso"),
        d("Victrix - Codici anomalia (IT)", "Manuale tecnico")
      ]
    ),

    marca("Italtherm", "Italia", "https://www.italtherm.it",
      "City Class e Time, produzione di Vellezzo Bellini.",
      [
        m("City Class 25 K", "Caldaia murale", "Metano/GPL", "25", "Condensazione"),
        m("City Class 30 K", "Caldaia murale", "Metano", "30", "Condensazione alta potenza"),
        m("City Class 24 C NOx", "Caldaia murale", "Metano/GPL", "24", "Mista camera aperta, non a condensazione"),
        m("City Class 28 C NOx", "Caldaia murale", "Metano/GPL", "28", "Mista camera aperta; P nom. ErP 27 kW"),
        m("Time 35 K", "Caldaia murale", "Metano", "35", "Condensazione con microaccumulo")
      ],
      [
        c("E01", "Mancata accensione", "Assenza fiamma", "Verificare gas ed elettrodi, poi reset.", 3),
        c("E02", "Termostato sicurezza", "Sovratemperatura", "Controllare la circolazione e riarmare.", 3),
        c("E03", "Errore pressostato fumi", "Ventilatore o pressostato", "Verificare ventilatore e tubetto del pressostato.", 3),
        c("E05", "Sonda mandata guasta", "NTC interrotta", "Sostituire la sonda di mandata.", 2),
        c("E06", "Sonda sanitario guasta", "NTC ACS fuori range", "Sostituire la sonda sanitario.", 2),
        c("E10", "Bassa pressione", "Impianto sotto soglia", "Caricare a 1,2 bar.", 2),
        c("E12", "Sonda mandata cortocircuito", "NTC in corto", "Sostituire la sonda.", 2),
        c("E04", "Anomalia controllo combustione: valvola gas alimentata ma fiamma assente", "Valvola gas.", "Verificare la valvola gas.", 3),
        c("E07", "Raggiunto numero massimo di blocchi/reset", "Reset esauriti.", "Contattare assistenza.", 2),
        c("E08", "Fiamma persa 6 volte dopo rilevazione", "Mancata fiamma.", "Contattare assistenza.", 3),
        c("E09", "Manutenzione periodica richiesta", "Manutenzione.", "Segnalazione.", 1),
        c("E11", "Pressostato aria/fumi in posizione di lavoro a ventilatore spento", "Pressostato.", "Verificare il pressostato.", 3),
        c("E13", "Modulatore valvola gas non alimentato", "Modulatore.", "Verificare il modulatore.", 3),
        c("E15", "Guasto sonda di ritorno riscaldamento", "Sonda ritorno.", "Contattare assistenza.", 2),
        c("E16", "Ventilatore guasto", "Ventilatore.", "Contattare assistenza.", 3),
        c("E17", "Anomalia pulsanti (tasto premuto >30s)", "Pulsanti.", "Verificare i pulsanti.", 2),
        c("E22", "Dati in memoria non coerenti", "Software.", "Togliere alimentazione 30s.", 3),
        c("E23", "Frequenza rete elettrica non corretta (50 Hz)", "Frequenza rete.", "Verificare la rete.", 3),
        c("E24", "Intervento termostato sicurezza impianto a pavimento", "Termostato pavimento.", "Contattare assistenza.", 3),
        c("E25", "Calibrazione automatica combustione necessaria", "Calibrazione.", "Eseguire calibrazione.", 2),
        c("E29", "Condotti fumi chiusi/ostruiti", "Scarico fumi.", "Verificare il condotto fumi.", 3),
        c("E31", "Errore comunicazione caldaia/comando remoto", "Comunicazione.", "Verificare il collegamento.", 3),
        c("E35", "Fiamma parassita", "Fiamma parassita.", "Verificare elettrodo e scheda.", 3),
        c("E38", "Guasto sonda esterna", "Sonda esterna.", "Verificare la sonda.", 2),
        c("E39", "Sospetto congelamento", "Congelamento.", "Contattare assistenza.", 3),
        c("E42", "Errore di sistema", "Dispositivi interni.", "Contattare assistenza.", 3),
        c("E43", "Sovratemperatura acqua ritorno impianto", "Sovratemperatura.", "Contattare assistenza.", 3),
        c("E44", "Circolazione anomala (mandata sale troppo rapidamente)", "Circolazione.", "Contattare assistenza.", 3),
        c("E45", "Sonde mandata/ritorno invertite", "Sonde invertite.", "Verificare il posizionamento sonde.", 2),
        c("E50", "Tensione alimentazione non corretta", "Tensione.", "Verificare la rete.", 3),
        c("E74", "Funzione antilegionella non completata", "Antilegionella.", "Segnalazione.", 1),
      ],
      [
        d("City Class - Manuale utente (IT)", "Manuale uso"),
        d("City Class - Manuale installatore (IT)", "Manuale tecnico")
      ]
    ),

    marca("Junkers", "Germania", "https://www.bosch-homecomfort.it",
      "Cerapur e scaldacqua a gas HydroPower/Therm. Marchio storico ora Bosch.",
      [
        m("Cerapur Compact ZWB 24", "Caldaia murale", "Metano/GPL", "24", "Profondità ridotta"),
        m("Cerapur ZSB 14-3 A", "Caldaia murale", "Metano/GPL", "14", "Solo riscaldamento con bollitore"),
        m("Cerapur ZSB 22-3 A", "Caldaia murale", "Metano/GPL", "22", "Solo riscaldamento con bollitore"),
        m("Cerapur ZSB 28-3 A", "Caldaia murale", "Metano/GPL", "28", "Solo riscaldamento con bollitore"),
        m("Cerapur ZWB 24-3 A", "Caldaia murale", "Metano/GPL", "24", "Combinata; sanitario 24,3 kW"),
        m("Cerapur ZWB 28-3 A", "Caldaia murale", "Metano/GPL", "28", "Combinata"),
        m("Cerapur ZWB 35-3 A", "Caldaia murale", "Metano/GPL", "35", "Combinata; 34,2 kW utili"),
        m("Cerapur Smart 24", "Caldaia murale", "Metano", "24", "Condensazione essenziale"),
        m("Cerapur Excellence 30", "Caldaia murale", "Metano", "30", "Condensazione ad alta potenza"),
        m("HydroPower 11", "Scaldacqua a gas", "Metano", "11", "Idraulico, senza elettricità"),
        m("Therm 4000 S 11", "Scaldacqua a gas", "Metano", "11", "Camera stagna modulante")
      ],
      [
        c("EA", "Fiamma non riconosciuta", "Gas assente, elettrodo, valvola gas", "Aprire il gas, pulire gli elettrodi, premere Reset. Verificare la ionizzazione.", 3),
        c("CE", "Pressione di riempimento troppo bassa", "Impianto sotto 0,5 bar", "Rabboccare fino a 1-1,5 bar.", 2),
        c("CF", "Pressione troppo alta", "Carico eccessivo o vaso", "Scaricare a 1,5 bar e verificare il vaso.", 2),
        c("C6", "Ventilatore non a regime", "Ventilatore o scarico ostruito", "Controllare ventilatore e condotto fumi.", 3),
        c("E9", "Limitatore temperatura scambiatore", "Sovratemperatura o circolazione scarsa", "Spurgo aria e verifica pompa. Reset dopo raffreddamento.", 3),
        c("E2", "Sensore mandata difettoso", "NTC interrotta", "Misurare e sostituire la sonda.", 2),
        c("E1", "Sensore mandata cortocircuito", "NTC in corto", "Sostituire la sonda.", 2),
        c("EC", "Sonda bollitore difettosa", "NTC accumulo guasta", "Verificare la sonda del bollitore.", 2),
        c("A7", "Sonda bollitore cortocircuito", "NTC accumulo in corto", "Sostituire la sonda del bollitore.", 2),
        c("A8", "Sonda bollitore aperta", "NTC accumulo interrotta", "Sostituire la sonda del bollitore.", 2),
        c("F0", "Errore interno scheda", "Guasto scheda elettronica", "Togliere tensione; se persiste sostituire la scheda.", 3),
        c("A2", "Fuoriuscita fumi dalla camera di combustione", "Sensore temperatura camera.", "Verificare il condotto fumi e il sensore.", 3),
        c("A3", "Sensore fumi (NTC) interrotto o in corto", "Sensore fumi.", "Verificare il collegamento e il sensore.", 2),
        c("A4", "Intervento sensore fumi", "Sensore fumi.", "Sostituire l'NTC e controllare il cablaggio.", 3),
        c("A5", "NTC accumulatore difettoso", "Sensore accumulatore.", "Verificare il sensore accumulatore.", 2),
        c("Ad", "Sonda temperatura bollitore non riconosciuta", "Sonda bollitore.", "Verificare la sonda e il cablaggio.", 2),
        c("b1", "Chiave di codifica non riconosciuta", "Chiave di codifica.", "Inserire correttamente la chiave di codifica.", 3),
        c("b2", "Errore dati interno", "Dati corrotti.", "Ripristinare Heatronic sulle impostazioni di base.", 3),
        c("C1", "Regime di rivoluzioni ventilatore troppo basso", "Ventilatore.", "Verificare il ventilatore.", 3),
        c("C4", "Cortocircuito sensore temperatura mandata circuito 3", "Sensore mandata circuito 3.", "Verificare il sensore.", 2),
        c("CC", "Sensore temperatura esterna non rilevato", "Sensore esterno.", "Verificare il sensore e il cablaggio.", 2),
        c("d1", "Nessuna tensione di ritorno dal modulo LSM 5", "Modulo LSM 5.", "Controllare il collegamento elettrico.", 3),
        c("d3", "Termostato esterno di sicurezza bloccato", "Termostato esterno.", "Controllare termostato e cablaggio; riarmare.", 3),
        c("d5", "Sonda temperatura mandata esterna difettosa", "Sonda mandata esterna.", "Verificare il sensore e il cablaggio.", 2),
        c("F1", "Errore interno dati", "Dati corrotti.", "Ripristinare Heatronic sulle impostazioni di base.", 3),
        c("F7", "Valore corrente di ionizzazione errato", "Elettrodo di ionizzazione.", "Verificare l'elettrodo e il cablaggio.", 3),
        c("FA", "Presenza corrente di ionizzazione allo spegnimento", "Gruppo gas.", "Verificare il gruppo gas.", 3),
        c("Fd", "Tasto reset premuto per errore", "Reset accidentale.", "Premere nuovamente il tasto reset.", 1),
        c("89", "Incremento troppo veloce della temperatura", "Circolazione insufficiente.", "Aprire rubinetti, collegare circolatore, avviare pompa.", 2),
        c("AC", "Collegamento elettrico centralina climatica TA 211 E assente", "Centralina TA 211E.", "Controllare il collegamento elettrico del modulo.", 3),
      ],
      [
        d("Cerapur - Manuale utente (IT)", "Manuale uso"),
        d("HydroPower - Manuale installazione (IT)", "Manuale tecnico")
      ]
    ),

    marca("Lamborghini", "Italia", "https://www.lamborghinicalor.it",
      "Taura, Xioma e Ninfa; gruppo Ferroli.",
      [
        m("Taura D 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione"),
        m("Taura D 30", "Caldaia murale", "Metano", "30", "Condensazione alta potenza"),
        m("Alhena Tech H", "Caldaia murale", "Metano/GPL", "28-45", "Monotermica solo riscaldamento, condensazione"),
        m("Xioma 26 C", "Caldaia murale", "Metano", "26", "Condensazione con preriscaldo ACS")
      ],
      [
        c("A01", "Mancata accensione", "Gas, elettrodo, valvola gas", "Verificare gas ed elettrodo. Reset.", 3),
        c("A02", "Fiamma parassita", "Rilevazione fiamma anomala", "Verificare elettrodo e scheda.", 3),
        c("A03", "Sovratemperatura", "Mancata circolazione", "Controllare pompa e valvole.", 3),
        c("A04", "Errore pressostato fumi", "Ventilatore o pressostato", "Verificare ventilatore e tubetto.", 3),
        c("F05", "Anomalia ventilatore", "Ventilatore fermo", "Verificare che il ventilatore giri all'avvio.", 3),
        c("F07", "Temperatura fumi elevata", "Scambiatore sporco", "Pulizia scambiatore primario. Tecnico abilitato.", 3),
        c("F37", "Pressione acqua bassa", "Impianto scarico", "Ripristinare 1-1,5 bar.", 2),
        c("F10", "Sonda mandata cortocircuito", "NTC in corto", "Sostituire la sonda.", 2),
        c("01", "Mancata accensione del bruciatore", "Mancanza di gas, elettrodo, valvola gas, pressione gas insufficiente, sifone ostruito.", "Controllare gas, elettrodo, valvola gas, pressione gas, sifone.", 3),
        c("02", "Segnale fiamma presente con bruciatore spento", "Anomalia elettrodo o scheda.", "Verificare elettrodo e scheda.", 3),
        c("03", "Intervento protezione sovratemperatura", "Sensore riscaldamento danneggiato, mancanza circolazione, aria nell'impianto.", "Controllare sensore, circolatore, sfiatare.", 3),
        c("05", "Intervento protezione ventilatore", "Anomalia F15 generata per 1 ora consecutiva.", "Vedi anomalia F15.", 3),
        c("06", "Mancanza fiamma dopo fase di accensione", "Elettrodo, fiamma instabile, offset valvola gas, condotti ostruiti, sifone ostruito.", "Controllare elettrodo, bruciatore, offset, condotti, sifone.", 3),
        c("07", "Temperatura fumi elevata", "Scambiatore sporco o deteriorato, sensore non corretto.", "Pulire o sostituire scambiatore; verificare sensore fumi.", 3),
        c("08", "Sovratemperatura sensore riscaldamento 1 (mandata)", "Circolazione insufficiente.", "Verificare circolazione acqua.", 2),
        c("09", "Sovratemperatura sensore ritorno", "Circolazione insufficiente.", "Verificare circolazione acqua.", 2),
        c("10", "Anomalia sensore di mandata 1", "Sensore danneggiato, cablaggio in corto o interrotto.", "Verificare cablaggio o sostituire sensore.", 2),
        c("11", "Anomalia sensore ritorno", "Sensore danneggiato, cablaggio in corto o interrotto.", "Verificare cablaggio o sostituire sensore.", 2),
        c("12", "Anomalia sensore sanitario", "Sensore danneggiato, cablaggio in corto o interrotto.", "Verificare cablaggio o sostituire sensore.", 2),
        c("13", "Anomalia sensore fumi / parametri scheda", "Errata impostazione parametro b12 o sensore danneggiato.", "Verificare parametro b12 e cablaggio.", 3),
        c("14", "Anomalia sensore di mandata 2", "Sensore danneggiato, cablaggio in corto o interrotto.", "Verificare cablaggio o sostituire sensore.", 2),
        c("15", "Anomalia ventilatore", "Mancanza tensione 230V, segnale tachimetrico interrotto, ventilatore danneggiato.", "Verificare cablaggio connettore e ventilatore.", 3),
        c("26", "Anomalia tasto RESET sulla centralina valvola gas", "Tasto RESET bloccato o difettoso.", "Controllare tasto RESET; eventualmente sostituire centralina valvola gas.", 3),
        c("34", "Tensione di alimentazione inferiore a 170V", "Problemi alla rete elettrica.", "Verificare l'impianto elettrico.", 3),
        c("35", "Frequenza di rete anomala", "Problemi alla rete elettrica.", "Verificare l'impianto elettrico.", 3),
        c("39", "Anomalia sonda esterna", "Sonda danneggiata o corto circuito.", "Verificare cablaggio o sostituire sensore.", 2),
        c("41", "Posizionamento sensori", "Sensore mandata staccato dal tubo.", "Controllare posizionamento e funzionamento sensore.", 2),
        c("42", "Anomalia sensore riscaldamento", "Sensore danneggiato.", "Sostituire il sensore.", 2),
        c("50", "Anomalia sensore temperatura cascata", "Sensore danneggiato, cablaggio.", "Verificare cablaggio o sostituire sensore.", 2),
        c("52", "Anomalia sensore riscaldamento", "Sensore danneggiato.", "Sostituire il sensore.", 2),
        c("56", "Anomalia parametro b12", "Errata configurazione parametro b12.", "Verificare parametro b12.", 3),
        c("61", "Anomalia centralina", "Errore interno centralina.", "Controllare connessione di terra; sostituire centralina.", 3),
        c("62", "Mancanza comunicazione centralina/valvola gas", "Centralina non connessa o valvola danneggiata.", "Connettere centralina; sostituire valvola.", 3),
        c("63", "Anomalia centralina", "Errore interno centralina.", "Controllare connessione di terra; sostituire centralina.", 3),
        c("64", "Anomalia centralina", "Errore interno centralina.", "Controllare connessione di terra; sostituire centralina.", 3),
        c("65", "Anomalia centralina", "Errore interno centralina.", "Controllare connessione di terra; sostituire centralina.", 3),
        c("66", "Anomalia centralina", "Errore interno centralina.", "Controllare connessione di terra; sostituire centralina.", 3),
        c("99", "Mancanza comunicazione centralina/display", "Cablaggio interrotto.", "Verificare cablaggio dei 6 cavi.", 3),
        c("F04", "Intervento termostato fumi", "Termostato fumi.", "Verificare termostato, cablaggio, canna fumaria.", 3),
        c("F11", "Anomalia sensore sanitario", "Sensore danneggiato, cablaggio.", "Verificare cablaggio o sostituire sensore.", 2),
        c("F14", "Anomalia sensore di mandata 2", "Sensore danneggiato, cablaggio.", "Verificare cablaggio o sostituire sensore.", 2),
        c("F20", "Anomalia parametri scheda", "Errata impostazione parametro scheda.", "Verificare e modificare parametro scheda.", 3),
        c("F34", "Tensione di alimentazione inferiore a 180V", "Problemi rete elettrica.", "Verificare l'impianto elettrico.", 3),
        c("F35", "Frequenza di rete anomala", "Problemi rete elettrica.", "Verificare l'impianto elettrico.", 3),
        c("F39", "Anomalia sonda esterna", "Sonda danneggiata o corto circuito.", "Verificare cablaggio o sostituire sensore.", 2),
        c("F42", "Anomalia sensore riscaldamento", "Sensore danneggiato.", "Sostituire il sensore.", 2),
        c("F43", "Intervento protezione scambiatore", "Mancanza circolazione, aria nell'impianto.", "Verificare circolatore; sfiatare.", 3),
        c("F50", "Anomalia sensore temperatura cascata", "Sensore danneggiato, cablaggio.", "Verificare cablaggio o sostituire sensore.", 2),
      ],
      [
        d("Taura D - Manuale utente (IT)", "Manuale uso", "https://bff-web.s3.eu-west-1.amazonaws.com/wp-content/uploads/20210309110858/lamborghini-boiler-taura-24-mcs.pdf")
      ]
    ),

    marca("Radiant", "Italia", "https://www.radiant.it",
      "R1K e R2K a condensazione.",
      [
        m("R2K 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione, due scambiatori"),
        m("R2K 28", "Caldaia murale", "Metano/GPL", "28", "Condensazione combinata; 27,3 kW utili"),
        m("R2K 34", "Caldaia murale", "Metano", "34", "Condensazione alta potenza"),
        m("R1K 34", "Caldaia murale", "Metano", "34", "Alta potenza")
      ],
      [
        c("E01", "Mancata accensione", "Gas o elettrodi", "Verificare gas, pulire elettrodi, reset.", 3),
        c("E02", "Blocco sovratemperatura", "Pompa ferma", "Sbloccare la pompa e spurgare.", 3),
        c("E03", "Errore pressostato fumi", "Ventilatore o pressostato", "Verificare ventilatore e tubetto.", 3),
        c("E04", "Pressione acqua insufficiente", "Impianto scarico", "Ripristinare 1,2 bar.", 2),
        c("E05", "Sonda sanitario guasta", "NTC ACS fuori range", "Sostituire la sonda.", 2),
        c("E14", "Sonda mandata guasta", "NTC fuori range", "Sostituire la sonda.", 2),
        c("E06", "Sonda sanitario guasta", "NTC ACS fuori range", "Sostituire la sonda.", 2),
        c("E15", "Sonda ritorno guasta", "NTC ritorno fuori range", "Sostituire la sonda.", 2),
        c("E16", "Elettroventilatore guasto", "Ventilatore.", "Sostituire il ventilatore.", 3),
        c("E18", "Circolazione insufficiente", "Circolazione.", "Verificare circolazione.", 3),
        c("E21", "Errore generico interno scheda", "Scheda.", "Togliere alimentazione; se persiste sostituire scheda.", 3),
        c("E22", "Richiesta programmazione parametri", "Parametri.", "Riprogrammare i parametri.", 2),
        c("E35", "Fiamma parassita", "Fiamma parassita.", "Verificare elettrodo e scheda.", 3),
        c("E40", "Tensione di alimentazione fuori range", "Tensione.", "Verificare la rete elettrica.", 3),
        c("F08", "Funzione antigelo riscaldamento attiva", "Antigelo.", "Attendere completamento.", 1),
        c("F09", "Funzione antigelo sanitario attiva", "Antigelo.", "Attendere completamento.", 1),
        c("F28", "Funzione antilegionella attiva", "Antilegionella.", "Attendere completamento.", 1),
        c("F33", "Funzione ciclo sfiato impianto in corso", "Sfiato.", "Attendere completamento.", 1),
      ],
      [
        d("R2K - Manuale utente (IT)", "Manuale uso"),
        d("R2K - Manuale installatore (IT)", "Manuale tecnico")
      ]
    ),

    marca("Riello", "Italia", "https://www.riello.it",
      "Family e Start; scaldacqua a gas Onda. Storico costruttore di bruciatori.",
      [
        m("Family Condens 2.5 KIS", "Caldaia murale", "Metano/GPL", "25", "Condensazione con accumulo"),
        m("Family Condens 2.5 KIS E", "Caldaia murale", "Metano/GPL", "25", "Condensazione combinata (revisione ErP)"),
        m("Family Condens 3.0 KIS", "Caldaia murale", "Metano", "30", "Condensazione alta potenza"),
        m("Family Condens 3.0 KIS E", "Caldaia murale", "Metano/GPL", "30", "Condensazione combinata (revisione ErP)"),
        m("Family Condens 3.5 KIS E", "Caldaia murale", "Metano/GPL", "35", "Condensazione combinata (revisione ErP)"),
        m("Start Condens 25 KIS", "Caldaia murale", "Metano", "25", "Condensazione essenziale"),
        m("Onda 11", "Scaldacqua a gas", "Metano", "11", "Istantaneo compatto")
      ],
      [
        c("10", "Blocco mancata accensione", "Gas o elettrodi", "Controllare il gas, pulire gli elettrodi, premere Reset.", 3),
        c("20", "Intervento termostato limite", "Sovratemperatura", "Verificare circolazione e pompa. Riarmo del termostato limite.", 3),
        c("30", "Errore pressostato fumi", "Ventilatore o pressostato", "Verificare ventilatore e tubetto del pressostato.", 3),
        c("40", "Pressione impianto bassa", "Pressostato acqua", "Caricare a 1-1,5 bar.", 2),
        c("50", "Errore sonda sanitaria", "NTC ACS fuori range", "Sostituire la sonda sanitario.", 2),
        c("60", "Errore sonda mandata", "NTC mandata fuori range", "Sostituire la sonda di mandata.", 2),
        c("70", "Errore scheda elettronica", "Guasto interno scheda", "Togliere tensione; se persiste sostituire la scheda.", 3),
        c("11", "Fiamma parassita", "Fiamma parassita.", "Verificare elettrodo e scheda.", 3),
        c("13", "Pressione minima ingresso gas", "Pressione gas bassa.", "Verificare pressione gas.", 3),
        c("14", "Pressione minima ingresso gas (definitiva)", "Pressione gas bassa.", "Verificare pressione gas; intervento tecnico.", 3),
        c("21", "Sonda fumi corto circuito", "Sonda fumi.", "Verificare la sonda fumi.", 3),
        c("24", "Sonda mandata temperatura limite (definitiva)", "Sonda mandata.", "Verificare la sonda mandata.", 2),
        c("25", "Sonda mandata temperatura limite (temporanea)", "Sonda mandata.", "Verificare la sonda mandata.", 2),
        c("26", "Sonda ritorno temperatura limite (definitiva)", "Sonda ritorno.", "Verificare la sonda ritorno.", 2),
        c("27", "Sonda ritorno temperatura limite (temporanea)", "Sonda ritorno.", "Verificare la sonda ritorno.", 2),
        c("28", "Differenziale sonda ritorno-mandata (definitiva)", "Differenziale sonde.", "Verificare le sonde.", 2),
        c("29", "Sonda fumi sovratemperatura (definitiva)", "Sonda fumi.", "Verificare la sonda fumi.", 3),
        c("34", "Ventilatore (inizio ciclo, definitiva)", "Ventilatore.", "Verificare il ventilatore.", 3),
        c("37", "Ventilatore in ciclo (alto n° giri, definitiva)", "Ventilatore.", "Verificare il ventilatore.", 3),
        c("41", "Pressione impianto insufficiente (temporanea)", "Pressione impianto bassa.", "Caricare a 1-1,5 bar.", 2),
        c("42", "Trasduttore pressione acqua (definitiva)", "Trasduttore pressione.", "Verificare il trasduttore.", 2),
        c("50", "Scheda elettronica (definitiva)", "Scheda elettronica.", "Verificare la scheda.", 3),
        c("51", "Scheda elettronica (definitiva)", "Scheda elettronica.", "Verificare la scheda.", 3),
        c("52", "Scheda elettronica (definitiva)", "Scheda elettronica.", "Verificare la scheda.", 3),
        c("53", "Scheda elettronica (definitiva)", "Scheda elettronica.", "Verificare la scheda.", 3),
        c("54", "Scheda elettronica (definitiva)", "Scheda elettronica.", "Verificare la scheda.", 3),
        c("55", "Scheda elettronica (definitiva)", "Scheda elettronica.", "Verificare la scheda.", 3),
        c("56", "Scheda elettronica (definitiva)", "Scheda elettronica.", "Verificare la scheda.", 3),
        c("57", "Scheda elettronica (definitiva)", "Scheda elettronica.", "Verificare la scheda.", 3),
        c("58", "Scheda elettronica (definitiva)", "Scheda elettronica.", "Verificare la scheda.", 3),
        c("59", "Scheda elettronica (definitiva)", "Scheda elettronica.", "Verificare la scheda.", 3),
        c("60", "Sonda sanitario (temporanea)", "Sonda sanitario.", "Verificare la sonda.", 2),
        c("71", "Sonda mandata sovratemperatura (temporanea)", "Sonda mandata.", "Verificare la sonda.", 2),
        c("72", "Sonda ritorno corto circuito/aperta (definitiva)", "Sonda ritorno.", "Verificare la sonda.", 2),
        c("74", "Surriscaldamento/mancanza circolazione (definitiva)", "Circolazione.", "Verificare la circolazione.", 3),
        c("77", "Termostato bassa temperatura (temporanea)", "Termostato bassa temperatura.", "Verificare il termostato.", 2),
        c("78", "Differenziale mandata/ritorno (temporanea)", "Differenziale sonde.", "Verificare le sonde.", 2),
        c("79", "Differenziale mandata/ritorno (definitiva)", "Differenziale sonde.", "Verificare le sonde.", 2),
        c("80", "Anomalia di sistema (definitiva)", "Sistema.", "Verificare il sistema.", 3),
        c("81", "Anomalia di sistema (temporanea)", "Sistema.", "Verificare il sistema.", 3),
        c("82", "Anomalia di sistema (definitiva)", "Sistema.", "Verificare il sistema.", 3),
        c("83", "Anomalia di sistema (temporanea)", "Sistema.", "Verificare il sistema.", 3),
        c("91", "Pulizia scambiatore primario richiesta", "Scambiatore.", "Pulire lo scambiatore.", 2),
        c("92", "Condensa o sensore di condensa (definitiva)", "Sensore condensa.", "Verificare il sensore.", 2),
        c("93", "Condensa o sensore di condensa (temporanea)", "Sensore condensa.", "Verificare il sensore.", 2),
        c("94", "Sensore di condensa o circuito aperto (definitiva)", "Sensore condensa.", "Verificare il sensore.", 3),
        c("95", "Sensore di condensa o circuito aperto (temporanea)", "Sensore condensa.", "Verificare il sensore.", 3),
      ],
      [
        d("Family Condens - Manuale d'uso (IT)", "Manuale uso"),
        d("Family Condens - Manuale installatore (IT)", "Manuale tecnico")
      ]
    ),

    marca("Saunier Duval", "Francia", "https://www.saunierduval.it",
      "Thema e Isotwin; scaldacqua a gas Opalia. Gruppo Vaillant.",
      [
        m("ThemaFast Condens 25", "Caldaia murale", "Metano/GPL", "25", "Condensazione compatta"),
        m("ThemaFast Condens 30", "Caldaia murale", "Metano", "30", "Condensazione"),
        m("ThemaFast Condens 35", "Caldaia murale", "Metano/GPL", "35", "Condensazione; ACS 34,8 kW"),
        m("ThemaFast Condens 40", "Caldaia murale", "Metano/GPL", "40", "Condensazione alta potenza, ACS 38 kW"),
        m("IsoTwin Condens 24", "Caldaia murale", "Metano", "24", "Condensazione con microaccumulo"),
        m("Opalia F 11", "Scaldacqua a gas", "Metano", "11", "Istantaneo a camera stagna"),
        m("Opalia F 15", "Scaldacqua a gas", "Metano", "15", "Istantaneo a camera aperta"),
        m("Thematek F 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione compatta, riscaldamento e ACS"),
        m("Thematek F 30", "Caldaia murale", "Metano", "30", "Condensazione con ACS 30 kW"),
        m("Isotwin Compact 30", "Caldaia murale", "Metano", "30", "Condensazione con accumulo compatto")
      ],
      [
        c("F22", "Pressione acqua bassa", "Impianto scarico", "Caricare a 1,2-1,5 bar.", 2),
        c("F28", "Blocco accensione", "Mancata rilevazione fiamma", "Verificare gas ed elettrodi, poi reset.", 3),
        c("F29", "Spegnimento fiamma in funzionamento", "Ricircolo fumi o elettrodo", "Pulire elettrodo di ionizzazione e verificare il terminale.", 3),
        c("F61", "Errore valvola gas", "Cablaggio o valvola gas", "Controllare connettori e sostituire la valvola se necessaria.", 3),
        c("F75", "Errore pompa o sensore pressione", "Pompa bloccata o sensore", "Sbloccare la pompa e verificare il sensore.", 2),
        c("S53", "Attesa per circolazione", "Delta di temperatura anomalo", "Aprire le zone e pulire il filtro. Ripristino automatico.", 1),
        c("F1", "Guasto accensione", "Gas non arriva o flusso insufficiente.", "Spegnere, attendere 5 s, riaccendere; se persiste contattare tecnico.", 3),
        c("F2", "Mancata estrazione o aspirazione dell'aria", "Sistema di sicurezza blocca il funzionamento.", "Contattare un tecnico qualificato.", 3),
        c("F4", "Guasto accensione", "Gas o alimentazione elettrica interrotta.", "Verificare rubinetto gas e alimentazione; spegnere e riaccendere.", 3),
        c("F5", "Difetto di surriscaldamento", "Surriscaldamento.", "Contattare un tecnico.", 3),
        c("F6", "Difetto sensore temperatura riscaldamento", "Cavi sensore difettosi.", "Verificare i collegamenti del sensore.", 2),
        c("F7", "Difetto sensore temperatura sanitaria", "Cavi sensore difettosi.", "Verificare i collegamenti del sensore.", 2),
        c("F9", "Difetto sensore pressione circuito riscaldamento", "Sensore pressione.", "Verificare i collegamenti del sensore.", 2),
        c("F10", "Difetto sensore ritorno riscaldamento", "Cavi sensore difettosi.", "Verificare i collegamenti del sensore.", 2),
        c("F11", "Errore comunicazione interfaccia utente", "Comunicazione scheda/interfaccia.", "Verificare il collegamento tra scheda e interfaccia.", 3),
        c("F13", "Difetto scheda principale", "Scheda difettosa.", "Verificare i collegamenti della scheda principale.", 3),
        c("F16", "Assenza di fiamma", "Meccanismo gas difettoso.", "Verificare il meccanismo di gas.", 3),
        c("F18", "Difetto interfaccia utente", "Scheda difettosa.", "Verificare l'interfaccia utente.", 3),
        c("F19", "Difetto sensore temperatura mandata ACS circuito riscaldamento", "Cavi sensore difettosi.", "Verificare i collegamenti del sensore.", 2),
        c("F20", "Interfaccia utente incompatibile con scheda principale", "Componenti incompatibili.", "Verificare la compatibilità.", 3),
        c("F23", "Assenza di circolazione dell'acqua", "Pompa.", "Verificare la pompa.", 3),
        c("F26", "Scarto di temperatura massimo raggiunto tra mandata e ritorno", "Circolazione insufficiente.", "Verificare il collegamento dei sensori.", 2),
        c("F38", "Sonda temperatura mandata aperta", "NTC mandata interrotta", "Sostituire la sonda temperatura mandata.", 2),
        c("F66", "Perdita di pressione rapida", "Perdite nell'impianto", "Controllare la tenuta ermetica e i collegamenti.", 2),
        c("F71", "Sonda sanitario aperta", "NTC ACS interrotta", "Controllare connettore e resistenza, sostituire la sonda.", 2),
        c("F85", "Errore sonda temperatura ambiente", "Sonda fuori range o non collegata", "Verificare e sostituire la sonda ambiente.", 2),
        c("F86", "Blocco per pressione gas", "Pressione gas non conforme", "Verificare erogatore e regolatore gas.", 3),
        c("F1", "Guasto accensione", "Gas non arriva o flusso insufficiente, elettrodo difettoso, accenditore.", "Mettere la caldaia fuori servizio, attendere 5 secondi, rimettere in servizio; se persiste contattare un tecnico.", 3),
        c("F2", "Mancata estrazione o aspirazione dell'aria", "Sistema di sicurezza blocca il funzionamento.", "Contattare un tecnico qualificato.", 3),
        c("F4", "Guasto accensione", "Gas o alimentazione elettrica interrotta.", "Verificare rubinetto gas e alimentazione; spegnere e riaccendere.", 3),
        c("F5", "Difetto di surriscaldamento", "Surriscaldamento.", "Contattare un tecnico.", 3),
        c("F6", "Difetto sensore temperatura riscaldamento", "Cavi sensore difettosi o sensore scollegato.", "Verificare i collegamenti del sensore.", 2),
        c("F7", "Difetto sensore temperatura sanitaria", "Cavi sensore difettosi o sensore scollegato.", "Verificare i collegamenti del sensore.", 2),
        c("F9", "Difetto sensore pressione circuito riscaldamento", "Sensore pressione.", "Verificare i collegamenti del sensore.", 2),
        c("F10", "Difetto sensore ritorno riscaldamento", "Cavi sensore difettosi o sensore scollegato.", "Verificare i collegamenti del sensore.", 2),
        c("F11", "Errore comunicazione interfaccia utente", "Comunicazione scheda principale/interfaccia.", "Verificare il collegamento tra scheda principale e interfaccia utente.", 3),
        c("F13", "Difetto scheda principale", "Scheda difettosa.", "Verificare l'insieme dei collegamenti della scheda principale.", 3),
        c("F16", "Assenza di fiamma", "Meccanismo gas difettoso.", "Verificare il meccanismo di gas.", 3),
        c("F18", "Difetto interfaccia utente", "Scheda difettosa.", "Verificare l'interfaccia utente.", 3),
        c("F19", "Difetto sensore temperatura mandata acqua calda circuito riscaldamento", "Cavi sensore difettosi o sensore scollegato.", "Verificare i collegamenti del sensore.", 2),
        c("F20", "Interfaccia utente incompatibile con scheda principale", "Quadro interfaccia o quadro principale erronei, codice prodotto sbagliato.", "Verificare la compatibilità dei componenti.", 3),
        c("F23", "Assenza di circolazione dell'acqua", "Cattivo funzionamento della pompa.", "Verificare la pompa.", 3),
        c("F26", "Scarto di temperatura massimo raggiunto tra mandata e ritorno", "Problema di circolazione dell'acqua.", "Verificare il collegamento dei sensori di mandata e ritorno.", 2),
        c("F01", "Errore surriscaldamento (scaldacqua)", "Surriscaldamento scambiatore.", "Contattare il centro di assistenza autorizzato.", 3),
        c("F02", "Errore sonda NTC (scaldacqua)", "Sonda NTC.", "Contattare il centro di assistenza autorizzato.", 2),
        c("F04", "Errore ionizzazione (scaldacqua)", "Ionizzazione.", "Contattare il centro di assistenza autorizzato.", 3),
        c("F05", "Errore pressostato aria (scaldacqua)", "Pressostato aria.", "Contattare il centro di assistenza autorizzato.", 3),
        c("F06", "Errore voltaggio (scaldacqua)", "Tensione insufficiente (<165V).", "Attendere il ritorno della tensione (>175V).", 2),
        c("F07", "Errore valvola gas (scaldacqua)", "Valvola gas.", "Reset; se persiste contattare assistenza.", 3),
        c("F09", "Pressostato in corto circuito (scaldacqua)", "Pressostato intervenuto.", "Contattare il centro di assistenza autorizzato.", 3),
      ],
      [
        d("ThemaFast Condens - Manuale utente (IT)", "Manuale uso"),
        d("Opalia F - Manuale installazione (IT)", "Manuale tecnico")
      ]
    ),

    marca("Savio", "Italia", "https://www.savio.com",
      "Xenia, Blue e Duo; caldaie murali piemontesi.",
      [
        m("Xenia 25 K", "Caldaia murale", "Metano/GPL", "25", "Condensazione compatta"),
        m("Xenia 30 K", "Caldaia murale", "Metano", "30", "Condensazione alta potenza"),
        m("Inoxdens E 25S", "Caldaia murale", "Metano/GPL", "25", "Condensazione camera stagna, scambiatore inox"),
        m("Inoxdens E 35S", "Caldaia murale", "Metano/GPL", "35", "Condensazione camera stagna, scambiatore inox"),
        m("Blue 24", "Caldaia murale", "Metano", "24", "Camera stagna"),
        m("Duo 24", "Caldaia murale", "Metano", "24", "Camera aperta, sanitario istantaneo")
      ],
      [
        c("E01", "Blocco mancata accensione", "Gas o elettrodi", "Verificare gas ed elettrodo, poi Reset.", 3),
        c("E02", "Intervento termostato di sicurezza", "Sovratemperatura", "Controllare circolazione e pompa, riarmare.", 3),
        c("E03", "Errore pressostato fumi", "Ventilatore o pressostato", "Verificare ventilatore e tubetto.", 3),
        c("E05", "Sonda mandata guasta", "NTC fuori range", "Sostituire la sonda di mandata.", 2),
        c("E06", "Sonda sanitario guasta", "NTC ACS fuori range", "Sostituire la sonda sanitario.", 2),
        c("E10", "Pressione impianto bassa", "Impianto scarico", "Caricare a 1,2 bar.", 2),
        c("E04", "Mancanza circolazione pompa o pressione insufficiente", "Pompa o pressione.", "Verificare circolazione e pressione.", 2),
        c("E07", "Guasto sonda NTC sanitario", "Sonda sanitario.", "Verificare e sostituire la sonda.", 2),
        c("E08", "Guasto sonda NTC esterna", "Sonda esterna.", "Verificare e sostituire la sonda.", 2),
        c("E09", "Guasto sonda NTC fumi (interruzione)", "Sonda fumi.", "Verificare e sostituire la sonda.", 3),
        c("E11", "Fiamma parassita", "Fiamma parassita.", "Verificare elettrodo e scheda.", 3),
        c("E14", "Mancanza di circolazione da gradiente temperatura (>2K/s)", "Circolazione insufficiente.", "Verificare pompa e circolazione.", 3),
        c("E16", "Ostruzione camino anomala", "Camino.", "Verificare il condotto fumi.", 3),
        c("E22", "Temperatura mandata riscaldamento tra 90-100°C", "Sovratemperatura.", "Verificare circolazione.", 3),
        c("E23", "Guasto pressostato fumi", "Pressostato fumi.", "Verificare il pressostato.", 3),
        c("E25", "Caldaia in antigelo", "Antigelo.", "Segnalazione.", 1),
        c("E26", "Guasto valvola gas", "Valvola gas.", "Verificare la valvola gas.", 3),
        c("E28", "Guasto sonda NTC bollitore", "Sonda bollitore.", "Verificare e sostituire la sonda.", 2),
        c("E35", "Mancanza sensore velocità ventilatore", "Sensore ventilatore.", "Verificare il sensore.", 3),
        c("E50", "Perdita comunicazione con comando remoto", "Comunicazione remoto.", "Verificare il collegamento.", 3),
        c("E52", "Massimi tentativi di sblocco da remoto", "Reset esauriti.", "Contattare assistenza.", 2),
        c("E55", "Caldaia non configurata correttamente", "Configurazione.", "Verificare la configurazione.", 3),
      ],
      [
        d("Xenia - Manuale d'uso (IT)", "Manuale uso")
      ]
    ),

    marca("Sime", "Italia", "https://www.sime.it",
      "Murelle e Brava a condensazione.",
      [
        m("Murelle EV 25", "Caldaia murale", "Metano/GPL", "25", "Condensazione"),
        m("Murelle EV 30", "Caldaia murale", "Metano", "30", "Condensazione alta potenza"),
        m("Brava One 25 BF", "Caldaia murale", "Metano", "25", "Basso NOx")
      ],
      [
        c("ALL 01", "Mancata accensione", "Gas o elettrodo", "Verificare gas ed elettrodo di rilevazione. Reset.", 3),
        c("ALL 02", "Bassa pressione acqua", "Pressione sotto 0,6 bar", "Caricare l'impianto a 1,2 bar.", 2),
        c("ALL 03", "Termostato fumi", "Scarico o scambiatore", "Pulizia e verifica condotto fumi.", 3),
        c("ALL 04", "Sonda mandata aperta", "NTC mandata interrotta", "Sostituire la sonda di mandata.", 2),
        c("ALL 05", "Sonda sanitario guasta", "NTC ACS fuori range", "Sostituire la sonda sanitario.", 2),
        c("ALL 06", "Mancata rilevazione fiamma", "Gas o elettrodo", "Verificare gas ed elettrodo. Reset.", 3),
        c("ALL 07", "Errore ventilatore/pressostato", "Ventilatore o pressostato fumi", "Verificare ventilatore e tubetto.", 3),
        c("ALL 09", "Intervento termostato fumi", "Scarico o scambiatore", "Pulizia e verifica condotto fumi.", 3),
        c("ALL 10", "Guasto sonda mandata", "NTC fuori range", "Sostituire la sonda.", 2),
        c("AL 02", "Bassa pressione acqua", "Pressione sotto 0,6 bar.", "Caricare a 1-1,2 bar.", 2),
        c("AL 03", "Alta pressione acqua", "Pressione superiore a 2,8 bar.", "Regolare pressione a 1-1,2 bar.", 2),
        c("AL 04", "Anomalia sonda sanitario", "Sonda sanitario.", "Verificare collegamenti; sostituire sonda.", 2),
        c("AL 05", "Anomalia sonda di mandata", "Sonda mandata.", "Verificare collegamenti; sostituire sonda.", 2),
        c("AL 06", "Mancata rilevazione fiamma", "Gas o elettrodo.", "Verificare gas ed elettrodo. Reset.", 3),
        c("AL 07", "Intervento termostato di sicurezza", "Termostato sicurezza.", "Verificare circolazione e riarmare.", 3),
        c("AL 08", "Anomalia circuito rilevazione fiamma", "Circuito rilevazione.", "Verificare integrità elettrodo e scheda.", 3),
        c("AL 09", "Mancanza circolazione acqua", "Circolazione insufficiente.", "Verificare pompa e collegamenti.", 3),
        c("AL 10", "Anomalia sonda ausiliaria", "Sonda ausiliaria.", "Verificare collegamento elettrico.", 2),
        c("AL 11", "Modulatore valvola gas scollegato", "Modulatore scollegato.", "Verificare collegamento elettrico.", 3),
        c("AL 12", "Errata configurazione camera stagna/aperta", "Configurazione errata.", "Impostare parametro tS 0.4 a 0.", 3),
        c("AL 13", "Intervento sonda fumi", "Sonda fumi.", "Sostituire sonda fumi.", 3),
        c("AL 14", "Anomalia sonda fumi", "Sonda fumi.", "Verificare collegamento; sostituire sonda.", 3),
        c("AL 15", "Cavo controllo ventilatore scollegato", "Ventilatore.", "Verificare cavi ventilatore/scheda.", 3),
        c("AL 18", "Anomalia livello condensa", "Condensa.", "Verificare tubo condensa e sifone.", 2),
        c("AL 28", "Numero massimo sblocchi consecutivi", "Reset esauriti.", "Contattare assistenza.", 2),
        c("AL 37", "Anomalia per basso valore tensione di rete", "Tensione rete.", "Verificare rete elettrica.", 3),
        c("AL 40", "Rilevazione errata frequenza di rete", "Frequenza rete.", "Contattare gestore energia.", 3),
        c("AL 41", "Perdita fiamma per più di 6 volte consecutive", "Perdita fiamma.", "Verificare elettrodo, gas, pressione gas.", 3),
        c("AL 42", "Anomalia pulsanti", "Pulsanti.", "Verificare funzionalità pulsanti.", 2),
        c("AL 43", "Anomalia comunicazione Open Therm", "Comunicazione comando remoto.", "Verificare connessione elettrica.", 3),
        c("AL 62", "Necessità di eseguire autocalibrazione", "Autocalibrazione.", "Eseguire procedura autocalibrazione.", 2),
        c("AL 72", "Errato posizionamento sonda di mandata", "Sonda mandata.", "Verificare posizionamento sonda.", 2),
        c("AL 81", "Blocco per problema di combustione all'avvio", "Combustione.", "Verificare occlusioni camino; sfiatare aria gas.", 3),
        c("AL 83", "Combustione non regolare (errore temporaneo)", "Combustione.", "Verificare occlusioni camino.", 3),
        c("AL 96", "Blocco per ostruzione scarico fumi", "Scarico fumi.", "Verificare occlusioni camino.", 3),
      ],
      [
        d("Murelle EV - Manuale d'uso (IT)", "Manuale uso"),
        d("Murelle EV - Manuale installatore (IT)", "Manuale tecnico")
      ]
    ),

    marca("Sylber", "Italia", "https://www.sylber.it",
      "Style e Quadra; gruppo Riello.",
      [
        m("Style 25 K", "Caldaia murale", "Metano/GPL", "25", "Condensazione"),
        m("Style 30 K", "Caldaia murale", "Metano", "30", "Condensazione alta potenza"),
        m("Style 25C", "Caldaia murale", "Metano/GPL", "25", "Condensazione combinata; H2-ready 20%"),
        m("Style 30C", "Caldaia murale", "Metano/GPL", "30", "Condensazione combinata; H2-ready 20%"),
        m("Quadra 24", "Caldaia murale", "Metano", "24", "Camera aperta, impianti tradizionali")
      ],
      [
        c("E01", "Mancata accensione", "Assenza fiamma", "Verificare gas ed elettrodi, poi reset.", 3),
        c("E02", "Termostato di sicurezza", "Sovratemperatura primario", "Verificare circolazione e riarmare.", 3),
        c("E03", "Errore pressostato fumi", "Ventilatore o pressostato", "Verificare ventilatore e tubetto.", 3),
        c("E05", "Sonda mandata guasta", "NTC fuori range", "Sostituire la sonda.", 2),
        c("E06", "Sonda sanitario guasta", "NTC ACS fuori range", "Sostituire la sonda.", 2),
        c("E10", "Pressione insufficiente", "Impianto sotto soglia", "Caricare a 1,2 bar.", 2),
        c("E35", "Fiamma parassita", "Umidità su elettrodo", "Asciugare o sostituire l'elettrodo.", 3),
        c("A01", "Blocco guasto elettronica ACF", "Guasto elettronica.", "Spegnere, attendere 5-6 s, riaccendere. Se persiste contattare assistenza.", 3),
        c("A02", "Allarme termostato limite", "Sovratemperatura.", "Contattare assistenza.", 3),
        c("A03", "Allarme tacho ventilatore", "Ventilatore.", "Contattare assistenza.", 3),
        c("A04", "Allarme pressostato acqua", "Pressostato acqua.", "Verificare pressione impianto (1-1,5 bar).", 2),
        c("A06", "Guasto NTC bollitore", "Sonda bollitore.", "Contattare assistenza.", 2),
        c("A07", "Guasto NTC mandata riscaldamento", "Sonda mandata.", "Contattare assistenza.", 2),
        c("A08", "Guasto NTC ritorno riscaldamento", "Sonda ritorno.", "Contattare assistenza.", 2),
        c("A09", "Pulizia scambiatore primario richiesta", "Scambiatore.", "Contattare assistenza tecnica.", 2),
        c("A11", "Fiamma parassita", "Fiamma parassita.", "Contattare assistenza.", 3),
        c("A77", "Allarme termostato impianti bassa temperatura", "Termostato bassa temperatura.", "Autoripristinante.", 2),
        c("A99", "Superato numero massimo reset", "Reset da comando a distanza.", "Reset solo da pannello caldaia.", 2),
        c("ADJ", "Taratura service", "Taratura.", "Segnalazione.", 1),
        c("ACO", "Spazzacamino", "Spazzacamino.", "Segnalazione.", 1),
        c("E83", "Mancanza comunicazione OT Bus", "Comunicazione BeSMART/caldaia.", "Verificare comunicazione.", 3),
        c("E84", "Errore hardware BeSMART", "Hardware BeSMART.", "Non riparabile.", 3),
      ],
      [
        d("Style 25 K - Manuale d'uso (IT)", "Manuale uso")
      ]
    ),

    marca("Tesy", "Bulgaria", "https://www.tesy.com",
      "Scaldacqua elettrici ModEco, Anticalc e BelliSlimo.",
      [
        m("ModEco 80", "Scaldacqua elettrico", "Elettrico", "1,6", "Serpentino per solare/caldaia"),
        m("BelliSlimo 50", "Scaldacqua elettrico", "Elettrico", "1,5", "Piatto, doppio serbatoio"),
        m("Anticalc 100", "Scaldacqua elettrico", "Elettrico", "2", "Con anodo elettronico"),
        m("HPWH 2.1 200 U02", "Scaldacqua a pompa di calore", "Elettrico", "1,1", "Bollitore 202 L, resistenza di supporto, classe A+"),
        m("HPWH 2.1 260 U02", "Scaldacqua a pompa di calore", "Elettrico", "1,2", "Bollitore 260 L, resistenza di supporto, classe A+"),
        m("HPWH 2.1 200 U02 S", "Scaldacqua a pompa di calore", "Elettrico", "1,1", "Con serpentino per solare/caldaia"),
        m("HPWH 2.1 260 U02 S", "Scaldacqua a pompa di calore", "Elettrico", "1,2", "Con serpentino per solare/caldaia")
      ],
      [
        c("Nessuna spia", "Assenza di alimentazione", "Cavo, interruttore differenziale, termostato di sicurezza", "Verificare l'alimentazione 230 V e riarmare il termostato sotto il coperchio.", 2),
        c("Spia accesa, acqua fredda", "Resistenza interrotta", "Resistenza bruciata o anodo esaurito", "Misurare la resistenza (circa 30-35 Ohm) e sostituirla. Controllare l'anodo.", 2),
        c("Acqua poco calda", "Termostato starato o calcare", "Sonda termostato o incrostazioni", "Verificare la taratura e decalcificare il serbatoio.", 1),
        c("Perdita dal gruppo di sicurezza", "Sovrapressione in riscaldamento", "Assenza vaso di espansione o gruppo starato", "Normale gocciolamento in riscaldamento; se continuo, installare vaso o sostituire il gruppo.", 1),
        c("P1", "Guasto sensore temp. acqua bollore (basso)", "Sensore in apertura/cortocircuito o scheda PCB", "Verificare collegamento sensore; sostituire sensore o scheda.", 2, ["HPWH 2.1 200 U02", "HPWH 2.1 260 U02", "HPWH 2.1 200 U02 S", "HPWH 2.1 260 U02 S"]),
        c("P2", "Guasto sensore temp. acqua bollore (alto)", "Sensore in apertura/cortocircuito o scheda PCB", "Verificare collegamento sensore; sostituire sensore o scheda.", 2, ["HPWH 2.1 200 U02", "HPWH 2.1 260 U02", "HPWH 2.1 200 U02 S", "HPWH 2.1 260 U02 S"]),
        c("P3", "Guasto sensore temp. serpentina", "Sensore in apertura/cortocircuito o scheda PCB", "Verificare collegamento sensore; sostituire sensore o scheda.", 2, ["HPWH 2.1 200 U02", "HPWH 2.1 260 U02", "HPWH 2.1 200 U02 S", "HPWH 2.1 260 U02 S"]),
        c("P4", "Guasto sensore temp. gas di ritorno", "Sensore in apertura/cortocircuito o scheda PCB", "Verificare collegamento sensore; sostituire sensore o scheda.", 2, ["HPWH 2.1 200 U02", "HPWH 2.1 260 U02", "HPWH 2.1 200 U02 S", "HPWH 2.1 260 U02 S"]),
        c("P5", "Guasto sensore temp. ambiente", "Sensore in apertura/cortocircuito o scheda PCB", "Verificare collegamento sensore; sostituire sensore o scheda.", 2, ["HPWH 2.1 200 U02", "HPWH 2.1 260 U02", "HPWH 2.1 200 U02 S", "HPWH 2.1 260 U02 S"]),
        c("P6", "Guasto sensore temp. solare", "Sensore in apertura/cortocircuito o scheda PCB", "Verificare collegamento sensore; sostituire sensore o scheda.", 2, ["HPWH 2.1 200 U02 S", "HPWH 2.1 260 U02 S"]),
        c("P8", "Protezione sovratemperatura T6", "Temp. T6 >125°C o sensore T6 difettoso", "Verificare e sostituire il sensore T6 se necessario.", 3, ["HPWH 2.1 200 U02", "HPWH 2.1 260 U02", "HPWH 2.1 200 U02 S", "HPWH 2.1 260 U02 S"]),
        c("E1", "Protezione alta pressione (HP Switch)", "Temp. aspirazione aria troppo alta; poca acqua nel bollitore; valvola a espansione elettronica bloccata; eccesso di refrigerante; pressostato difettoso; gas non compresso nel circuito; scheda PCB guasta", "Verificare temp. ingresso aria e livello acqua; sostituire valvola a espansione, pressostato; ricaricare refrigerante; sostituire scheda.", 3, ["HPWH 2.1 200 U02", "HPWH 2.1 260 U02", "HPWH 2.1 200 U02 S", "HPWH 2.1 260 U02 S"]),
        c("E2", "Protezione bassa pressione (LP Switch)", "Temp. aspirazione aria troppo bassa; valvola a espansione bloccata; refrigerante insufficiente; pressostato difettoso; ventilatore fermo; scheda PCB guasta", "Verificare temp. ingresso aria; sostituire valvola a espansione, ricaricare refrigerante, verificare ventilatore e scheda.", 3, ["HPWH 2.1 200 U02", "HPWH 2.1 260 U02", "HPWH 2.1 200 U02 S", "HPWH 2.1 260 U02 S"]),
        c("E3", "Protezione sovratemperazione (HTP Switch)", "Temp. acqua bollitore >85°C; pressostato difettoso; scheda PCB guasta", "Aspettare che l'acqua si raffreddi; sostituire pressostato o scheda.", 3, ["HPWH 2.1 200 U02", "HPWH 2.1 260 U02", "HPWH 2.1 200 U02 S", "HPWH 2.1 260 U02 S"]),
        c("E4", "Protezione alta temp. circuito solare", "Portata molto bassa o assente nel circuito solare; cablaggio staccato; pompa guasta; scheda PCB guasta", "Verificare circolazione del circuito solare, ricablare collegamenti, sostituire pompa o scheda.", 3, ["HPWH 2.1 200 U02 S", "HPWH 2.1 260 U02 S"]),
        c("E5", "Mancanza flusso acqua (circuito solare)", "Portata molto bassa o assente; cablaggio staccato; pompa o pressostato di flusso guasti; scheda PCB guasta", "Verificare flusso del circuito solare, ricablare collegamenti, sostituire pompa, pressostato di flusso o scheda.", 3, ["HPWH 2.1 200 U02 S", "HPWH 2.1 260 U02 S"]),
        c("EC", "Emergenza: circuito interrotto", "Cablaggio staccato o scheda PCB guasta", "Verificare il cablaggio e sostituire la scheda PCB.", 3, ["HPWH 2.1 200 U02", "HPWH 2.1 260 U02", "HPWH 2.1 200 U02 S", "HPWH 2.1 260 U02 S"]),
        c("E8", "Errore comunicazione", "Comunicazione tra scheda e comando difettosa", "Verificare collegamenti; contattare assistenza.", 3, ["HPWH 2.1 200 U02", "HPWH 2.1 260 U02", "HPWH 2.1 200 U02 S", "HPWH 2.1 260 U02 S"])
      ],
      [
        d("ModEco - Manuale d'uso (IT)", "Manuale uso")
      ]
    ),

    marca("Unical", "Italia", "https://www.unical.eu",
      "Kone e Alkon a condensazione.",
      [
        m("Kone 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione compatta"),
        m("Kone R 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione, solo riscaldamento (a libretto: KONe R 24)"),
        m("Kone C 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione, combinata (a libretto: KONe C 24)"),
        m("Kone 30", "Caldaia murale", "Metano", "30", "Condensazione alta potenza"),
        m("Alkon 35", "Caldaia murale", "Metano", "35", "Condensazione ad alta modulazione")
      ],
      [
        c("E01", "Accensione fallita", "Gas, elettrodo, valvola gas", "Controllare gas ed elettrodo. Reset.", 3),
        c("E02", "Termostato di sicurezza", "Sovratemperatura", "Controllare circolazione e riarmare.", 3),
        c("E03", "Errore pressostato fumi", "Ventilatore o pressostato", "Verificare ventilatore e tubetto.", 3),
        c("E05", "Sonda mandata guasta", "NTC fuori range", "Sostituire la sonda.", 2),
        c("E06", "Sonda sanitario guasta", "NTC ACS fuori range", "Sostituire la sonda.", 2),
        c("E10", "Pressione bassa", "Perdita impianto", "Caricare e cercare la perdita.", 2),
        c("E20", "Sovratemperatura", "Circolazione insufficiente", "Verificare pompa e radiatori.", 3),
        c("E77", "Errore pressostato fumi", "Scarico ostruito", "Controllare il condotto di scarico.", 3),
        c("E08", "Guasto sonda NTC esterna", "Sonda esterna.", "Controllare il cablaggio e sostituire la sonda.", 2),
        c("E09", "Guasto sonda NTC fumi (interruzione)", "Sonda fumi.", "Controllare il cablaggio e sostituire la sonda.", 3),
        c("E12", "Guasto sonda NTC riscaldamento", "Sonda riscaldamento.", "Controllare il cablaggio e sostituire la sonda.", 2),
        c("E13", "Guasto sonda NTC sanitaria", "Sonda sanitaria.", "Controllare il cablaggio e sostituire la sonda.", 2),
        c("E15", "Guasto sonda ritorno", "Sonda ritorno.", "Controllare il cablaggio e sostituire la sonda.", 2),
        c("E16", "Congelamento scambiatore", "Scambiatore congelato.", "Scongelare lo scambiatore.", 3),
        c("E17", "Guasto sonda fumi", "Sonda fumi.", "Contattare assistenza.", 3),
        c("E18", "Guasto hardware scheda (evento elettrico)", "Scheda.", "Contattare assistenza.", 3),
        c("E19", "Sovratemperatura mandata", "Sovratemperatura.", "Controllare circolazione.", 3),
        c("E21", "Mancanza aria in accensione", "Ventilatore.", "Verificare il ventilatore.", 3),
        c("E22", "Sovratemperatura circ. riscaldamento", "Sovratemperatura.", "Controllare circolazione.", 3),
        c("E23", "Guasto sonda fumi", "Sonda fumi.", "Contattare assistenza.", 3),
        c("E24", "Guasto sonda collettore solare", "Sonda solare.", "Contattare assistenza.", 2),
        c("E26", "Sonda riscaldamento > 95°C", "Sonda mandata.", "Contattare assistenza.", 3),
        c("E27", "Gradiente mandata troppo alto", "Gradiente.", "Controllare circolazione.", 3),
        c("E28", "Guasto sonda bollitore solare", "Sonda bollitore solare.", "Contattare assistenza.", 2),
        c("E30", "Parametri di fabbrica alterati", "Parametri.", "Contattare assistenza.", 3),
        c("E32", "Tensione di rete sotto il limite", "Tensione rete.", "Verificare alimentazione.", 3),
        c("E37", "Memoria parametri difettosa", "Memoria.", "Contattare assistenza.", 3),
        c("E38", "Parametri di fabbrica corrotti", "Parametri.", "Contattare assistenza.", 3),
        c("E40", "Guasto ventilatore", "Ventilatore.", "Contattare assistenza.", 3),
        c("E41", "Mancata comunicazione scheda/dispositivi", "Comunicazione.", "Contattare assistenza.", 3),
        c("E43", "Errore di configurazione ingressi", "Configurazione.", "Contattare assistenza.", 3),
        c("E44", "Sonda ambiente non funziona", "Sonda ambiente.", "Contattare assistenza.", 2),
        c("E47", "Sonda esterna non funziona", "Sonda esterna.", "Contattare assistenza.", 2),
        c("E50", "Collegamento termostato ON/OFF a contatto modulante", "Configurazione.", "Contattare assistenza.", 3),
        c("E53", "Mancanza taratura", "Taratura.", "Contattare assistenza.", 3),
        c("E55", "Caldaia non configurata correttamente", "Configurazione.", "Contattare assistenza.", 3),
        c("E56", "Sonda ambiente zona 1 guasta", "Sonda zona 1.", "Contattare assistenza.", 2),
        c("E57", "Sonda ambiente zona 2 guasta", "Sonda zona 2.", "Contattare assistenza.", 2),
        c("E58", "Sonda ambiente zona 3 guasta", "Sonda zona 3.", "Contattare assistenza.", 2),
        c("E60", "Guasto sequenza inserimento modulo valvola gas", "Valvola gas.", "Contattare assistenza.", 3),
        c("E61", "Valvola gas non collegata", "Valvola gas.", "Contattare assistenza.", 3),
        c("E62", "Guasto generico modulo valvola gas", "Valvola gas.", "Contattare assistenza.", 3),
        c("E63", "Guasto modulo valvola gas", "Valvola gas.", "Contattare assistenza.", 3),
        c("E70", "Guasto NTC bollitore", "Sonda bollitore.", "Contattare assistenza.", 2),
        c("E78", "Derivata di mandata troppo alta", "Circolazione.", "Contattare assistenza.", 3),
        c("E85", "Sonda ritorno > 105°C", "Sonda ritorno.", "Contattare assistenza.", 3),
        c("E88", "Riduzione potenza per temperatura fumi elevata", "Temperatura fumi.", "Contattare assistenza.", 3),
        c("E93", "Intervento sicurezze ISPESL", "Sicurezze.", "Contattare assistenza.", 3),
        c("E97", "Chiavetta Eeprom mancante o danneggiata", "Eeprom.", "Contattare assistenza.", 3),
        c("E98", "Eeprom in scheda danneggiata", "Eeprom.", "Contattare assistenza.", 3),
        c("E99", "Raggiunto numero massimo di sblocchi", "Reset esauriti.", "Scollegare e ricollegare l'alimentazione.", 2),
        c("E151", "Valvola gas scollegata o scheda guasta", "Valvola gas o scheda.", "Contattare assistenza.", 3),
        c("E158", "APS_LOCKOUT", "Ventilatore.", "Contattare assistenza.", 3),
        c("E160", "MAX_TRIALS_LOCKOUT", "Vedi E01.", "Contattare assistenza.", 3),
        c("E162", "Sonda mandata > 95°C", "Sonda mandata o circolatore.", "Contattare assistenza.", 3),
      ],
      [
        d("Kone - Manuale d'uso (IT)", "Manuale uso"),
        d("Kone - Manuale installatore (IT)", "Manuale tecnico")
      ]
    ),

    marca("Vaillant", "Germania", "https://www.vaillant.it",
      "Caldaie a condensazione ecoTEC e scaldacqua a gas atmoMAG/turboMAG.",
      [
        m("ecoTEC plus VMW 246", "Caldaia murale", "Metano", "24", "Condensazione, produzione ACS istantanea"),
        m("ecoTEC exclusive VMW 306", "Caldaia murale", "Metano", "30", "Condensazione ad alta efficienza"),
        m("ecoTEC pro VMW 236", "Caldaia murale", "Metano/GPL", "23", "Condensazione entry level"),
        m("ecoTEC pure VMW 256", "Caldaia murale", "Metano", "25", "Condensazione compatta"),
        m("ecoTEC plus VMW IT 256/5-5 H", "Caldaia murale", "Metano/GPL", "25", "Condensazione, ACS 25 kW; tarata in fabbrica a metano"),
        m("ecoTEC plus VMW IT 306/5-5 H", "Caldaia murale", "Metano/GPL", "30", "Condensazione, ACS 30 kW; tarata in fabbrica a metano"),
        m("ecoTEC plus VMW IT 306/5-5 P", "Caldaia murale", "Metano/GPL", "30", "Condensazione, ACS 30 kW; tarata in fabbrica a GPL"),
        m("ecoTEC plus VMW IT 346/5-5 H", "Caldaia murale", "Metano/GPL", "34", "Condensazione, ACS 34 kW; tarata in fabbrica a metano"),
        m("ecoTEC plus VMW IT 346/5-5 P", "Caldaia murale", "Metano/GPL", "34", "Condensazione, ACS 34 kW; tarata in fabbrica a GPL"),
        m("atmoMAG 11-0/0 XZ", "Scaldacqua a gas", "Metano", "11", "Camera aperta, accensione piezoelettrica"),
        m("turboMAG 11-2/0 XZ", "Scaldacqua a gas", "Metano", "11", "Camera stagna, modulante"),
        m("ecoTEC plus VMW 286", "Caldaia murale", "Metano", "28", "Condensazione media potenza, produzione ACS"),
        m("ecoTEC exclusive VMW 356", "Caldaia murale", "Metano", "35", "Condensazione alta efficienza, ACS 35 kW")
      ],
      [
        c("F.00", "Sonda mandata interrotta", "NTC mandata scollegata o guasta", "Controllare connettore e sostituire la sonda di mandata.", 2),
        c("F.10", "Sonda mandata cortocircuito", "NTC mandata in corto", "Sostituire la sonda di mandata.", 2),
        c("F.20", "Sonda sicurezza sovratemperatura", "Sovratemperatura o sonda guasta", "Verificare circolazione e sostituire la sonda di sicurezza.", 3),
        c("F.22", "Pressione acqua insufficiente", "Pressione sotto 0,5 bar, perdita o vaso scarico", "Ripristinare 1,2-1,5 bar. Verificare perdite e precarica vaso (0,8-1 bar).", 2),
        c("F.28", "Mancata accensione", "Assenza gas, elettrodo sporco o valvola gas", "Verificare gas, pulire/sostituire elettrodo, misurare valvola gas. Dopo 3 tentativi serve reset.", 3),
        c("F.29", "Spegnimento fiamma in funzionamento", "Ricircolo fumi, elettrodo rilevazione, terra", "Controllare scarico/aspirazione, pulire elettrodo di ionizzazione, verificare terra.", 3),
        c("F.32", "Ventilatore / pressostato fumi", "Ventilatore fermo o tubetto staccato", "Verificare ventilatore e tubetto del pressostato.", 3),
        c("F.33", "Ventilatore non attivo", "Ventilatore o pressostato fumi", "Controllare ventilatore e pressostato.", 3),
        c("F.38", "Comando di arresto valvola gas", "Valvola gas non si disattiva o cablaggio difettoso", "Verificare cablaggio e attuatore della valvola gas; se persiste, intervento tecnico.", 3),
        c("F.54", "Errore scheda elettronica", "Guasto scheda di comando o firmware corrotto", "Riavviare la caldaia (spegnere/accendere); se l'errore ricorre, sostituire la scheda.", 3),
        c("F.61", "Errore valvola gas", "Cablaggio o attuatore valvola gas difettoso", "Controllare connettori e sostituire la valvola se le bobine sono interrotte.", 3),
        c("F.62", "Comando blocco valvola gas non eseguito", "Valvola gas non risponde al comando di chiusura o sensore guasto", "Verificare connettore e cablaggio della valvola gas; controllare il bruciatore (sporco); intervento tecnico.", 3),
        c("F.75", "Mancato rilevamento variazione pressione all'avvio pompa", "Pompa bloccata, sensore pressione, filtro intasato", "Sbloccare la pompa, pulire il filtro, verificare il sensore di pressione.", 2),
        c("F.83", "Variazione temperatura mandata/ritorno insufficiente", "Circolazione scarsa, aria nell'impianto", "Spurgare i radiatori, verificare la pompa e il filtro.", 2),
        c("F.84", "Differenza temperatura mandata/ritorno errata", "Sonde o circolazione", "Verificare sonde di mandata/ritorno e circolazione.", 2),
        c("S.53", "Tempo di attesa per delta T eccessivo", "Circolazione scarsa, valvole chiuse, filtro sporco", "Aprire i radiatori, spurgo aria, pulizia filtro. La caldaia riparte da sola.", 1),
        c("F.90", "Errore sonda esterna", "Sonda temperatura esterna guasta o fuori range", "Sostituire la sonda esterna o verificare il cablaggio.", 2),
        c("F.91", "Blocco per temperatura acqua troppo alta", "Sonda ACS o mandata fuori range massimo", "Verificare impostazioni temperatura e circolazione.", 3),
        c("F.92", "Perdita serbatoio espansione", "Vaso espansione scarico o carico improprio", "Ripristinare pressione vaso e controllare perdite.", 2),
        c("F.93", "Sonda fumi cortocircuito", "NTC fumi in corto", "Controllare e sostituire la sonda fumi.", 2),
        c("F.01", "Sonda ritorno interrotta", "NTC ritorno scollegata o guasta", "Controllare connettore e sostituire la sonda di ritorno.", 2),
        c("F.11", "Sonda ritorno cortocircuito", "NTC ritorno in corto", "Sostituire la sonda di ritorno.", 2),
        c("F.13", "Sonda bollitore cortocircuito", "NTC bollitore in corto", "Sostituire la sonda del bollitore.", 2),
        c("F.23", "Spegnimento di sicurezza differenza temperatura eccessiva", "Differenza temperatura eccessiva.", "Verificare circolazione e sonde.", 3),
        c("F.24", "Spegnimento di sicurezza aumento temperatura troppo rapido", "Aumento temperatura troppo rapido.", "Verificare circolazione e valvole.", 3),
        c("F.25", "Spegnimento di sicurezza temperatura fumi eccessiva", "Temperatura fumi eccessiva.", "Verificare scarico fumi e scambiatore.", 3),
        c("F.27", "Spegnimento di sicurezza simulazione fiamma", "Simulazione fiamma.", "Verificare elettrodi e scheda.", 3),
        c("F.46", "Cortocircuito sensore acqua fredda", "Sensore acqua fredda.", "Verificare e sostituire il sensore.", 2),
        c("F.49", "Errore eBUS", "Comunicazione eBUS.", "Verificare la comunicazione eBUS.", 3),
        c("F.63", "Errore EEPROM", "EEPROM corrotta.", "Riavviare la caldaia; se persiste sostituire la scheda.", 3),
        c("F.64", "Errore elettronica/sonde", "Elettronica o sonde.", "Verificare elettronica e sonde.", 3),
        c("F.65", "Errore temperatura scheda elettronica", "Temperatura elettronica.", "Verificare la ventilazione della scheda.", 3),
        c("F.67", "Errore elettronica/fiamma", "Elettronica o fiamma.", "Verificare elettronica e ionizzazione.", 3),
        c("F.68", "Errore segnale fiamma instabile", "Segnale fiamma instabile.", "Verificare elettrodi e ionizzazione.", 3),
        c("F.70", "Codice apparecchio non valido (DSN)", "Codice DSN errato.", "Verificare il codice apparecchio.", 3),
        c("F.71", "Errore sonda mandata", "Sonda mandata.", "Verificare e sostituire la sonda mandata.", 2),
        c("F.72", "Errore sonda mandata/ritorno", "Sonde mandata/ritorno.", "Verificare le sonde.", 2),
        c("F.73", "Errore sonda pressione acqua (segnale troppo basso)", "Sonda pressione.", "Verificare la sonda di pressione.", 2),
        c("F.74", "Errore sonda pressione acqua (segnale troppo alto)", "Sonda pressione.", "Verificare la sonda di pressione.", 2),
        c("F.76", "Errore dispositivo termico di intercettazione", "Dispositivo termico.", "Verificare il dispositivo termico.", 3),
        c("F.77", "Errore serranda fumi / pompa condensa", "Serranda fumi o pompa condensa.", "Verificare serranda e pompa condensa.", 3),
        c("F.78", "Interruzione sonda uscita ACS a centrale esterna", "Sonda ACS esterna.", "Verificare la sonda ACS esterna.", 2),
        c("F.85", "Errore NTC installazione errata", "Sonde montate invertite.", "Verificare il posizionamento delle sonde.", 2),
        c("F.86", "Spegnimento di sicurezza esterno", "Arresto esterno.", "Verificare l'arresto esterno.", 3),
        c("F.87", "Errore elettrodo di accensione", "Elettrodo di accensione.", "Verificare l'elettrodo di accensione.", 3),
        c("F.88", "Errore valvola gas", "Valvola gas.", "Verificare la valvola gas.", 3),
        c("F.89", "Errore pompa", "Pompa.", "Verificare la pompa.", 3),
        c("F.97", "Autotest scheda elettronica principale fallito", "Autotest scheda.", "Riavviare la caldaia; se persiste sostituire la scheda.", 3),
      ],
      [
        d("ecoTEC plus - Manuale d'uso (IT)", "Manuale uso"),
        d("ecoTEC - Codici di stato e diagnosi (IT)", "Manuale tecnico", "https://www.vaillant.it/api/download/document/it/1496446.pdf"),
        d("atmoMAG / turboMAG - Manuale installazione (IT)", "Manuale tecnico")
      ]
    ),

    marca("Viessmann", "Germania", "https://www.viessmann.it",
      "Vitodens serie 100 e 200, riferimento per la condensazione.",
      [
        m("Vitodens 100-W B1HF 25", "Caldaia murale", "Metano/GPL", "25", "Condensazione, bruciatore MatriX cilindrico"),
        m("Vitodens 100-W B1HF 32", "Caldaia murale", "Metano", "32", "Condensazione alta potenza"),
        m("Vitodens 200-W B2HF 32", "Caldaia murale", "Metano", "32", "Scambiatore Inox-Radial, connettività"),
        m("Vitodens 050-W B0KA 25", "Caldaia murale", "Metano/GPL", "25", "Condensazione entry level")
      ],
      [
        c("A0", "Pressione impianto troppo bassa", "Perdita o vaso scarico", "Ripristinare la pressione. Verificare il vaso di espansione.", 2),
        c("F2", "Limitatore di temperatura intervenuto", "Circolazione insufficiente", "Controllare pompa, valvole e aria. Sbloccare con reset.", 3),
        c("F3", "Fiamma non rilevata", "Gas o elettrodo", "Verificare gas ed elettrodo di ionizzazione. Reset.", 3),
        c("F4", "Mancanza fiamma in funzionamento", "Alimentazione gas irregolare o elettrodo", "Verificare pressione gas e pulire l'elettrodo. Reset.", 3),
        c("F5", "Pressostato fumi", "Scarico ostruito o pressostato", "Verificare condotto fumi e pressostato.", 3),
        c("F6", "Ventilatore fumi", "Ventilatore fermo", "Verificare ventilatore e cablaggio.", 3),
        c("F30", "Sonda temperatura caldaia in cortocircuito", "NTC guasta", "Sostituire la sonda temperatura caldaia.", 2),
        c("F38", "Sonda temperatura caldaia aperta", "NTC interrotta", "Sostituire la sonda temperatura caldaia.", 2),
        c("F51", "Sonda fumi guasta", "NTC fumi fuori range", "Verificare e sostituire la sonda fumi.", 2),
        c("F52", "Sonda accumulo guasta", "NTC accumulo fuori range", "Sostituire la sonda dell'accumulo.", 2),
        c("E4", "Sonda fumi cortocircuito", "NTC fumi in corto", "Sostituire la sonda fumi.", 2),
        c("EE", "Errore di comunicazione modulo", "Cablaggio bus o modulo guasto", "Controllare i collegamenti del cavo bus tra scheda e moduli.", 3),
        c("10", "Cortocircuito sensore temperatura esterna", "Sensore temperatura esterna.", "Controllare il sensore temperatura esterna.", 2),
        c("18", "Interruzione sensore temperatura esterna", "Sensore temperatura esterna.", "Controllare il sensore temperatura esterna.", 2),
        c("19", "Interruzione comunicazione sensore temperatura esterna RF", "Comunicazione radio.", "Controllare il collegamento radio e il KM-BUS.", 2),
        c("20", "Cortocircuito sensore temperatura di mandata impianto", "Sensore compensatore idraulico.", "Controllare il sensore del compensatore idraulico.", 2),
        c("28", "Interruzione sensore temperatura di mandata impianto", "Sensore compensatore idraulico.", "Controllare il sensore del compensatore idraulico.", 2),
        c("30", "Bruciatore bloccato - cortocircuito sensore temperatura caldaia", "Sensore temperatura caldaia.", "Controllare i sensori di temperatura della caldaia.", 3),
        c("38", "Bruciatore bloccato - interruzione sensore temperatura caldaia", "Sensore temperatura caldaia.", "Controllare i sensori di temperatura della caldaia.", 3),
        c("40", "Chiusura miscelatore - cortocircuito sensore temperatura mandata circuito 2", "Sensore temperatura mandata circuito 2.", "Controllare il sensore della temperatura di mandata.", 2),
        c("50", "Nessuna produzione ACS - cortocircuito sensore temperatura accumulatore", "Sensore temperatura accumulatore.", "Controllare il sensore di temperatura dell'accumulatore.", 2),
        c("58", "Nessuna produzione ACS - interruzione sensore temperatura accumulatore", "Sensore temperatura accumulatore.", "Controllare il sensore di temperatura dell'accumulatore.", 2),
        c("90", "Funzionamento regolare - cortocircuito sensore temperatura modulo solare", "Sensore modulo solare.", "Controllare il sensore sul modulo di controllo solare.", 2),
        c("98", "Funzionamento regolare - interruzione sensore temperatura modulo solare", "Sensore modulo solare.", "Controllare il sensore sul modulo di controllo solare.", 2),
        c("9E", "Funzionamento regolare - flusso volumetrico troppo basso nel circuito solare", "Flusso solare.", "Controllare la pompa e il circuito solare.", 2),
        c("9F", "Funzionamento regolare - errore modulo di controllo solare", "Modulo solare.", "Sostituire il modulo di controllo solare.", 3),
        c("A3", "Bruciatore bloccato - sensore temperatura gas di scarico non posizionato", "Sensore temperatura gas di scarico.", "Installare correttamente il sensore.", 3),
        c("A4", "Funzionamento regolare - max pressione impianto superata", "Pressione impianto.", "Controllare la pressione dell'impianto (max 6 bar).", 2),
        c("A7", "Funzionamento regolare - elemento di comando guasto", "Elemento di comando.", "Sostituire l'elemento di comando.", 3),
        c("b0", "Bruciatore bloccato - cortocircuito sensore temperatura gas di scarico", "Sensore temperatura gas di scarico.", "Controllare il sensore di temperatura dei gas di scarico.", 3),
        c("b1", "Funzionamento regolare - errore comunicazione unità di comando", "Comunicazione unità di comando.", "Controllare i collegamenti.", 3),
        c("b5", "Funzionamento regolare - errore interno", "Errore interno.", "Sostituire l'unità di controllo.", 3),
        c("b7", "Bruciatore bloccato - errore connettore di codifica caldaia", "Connettore di codifica.", "Inserire o sostituire il connettore di codifica.", 3),
        c("b8", "Bruciatore bloccato - interruzione sensore temperatura gas di scarico", "Sensore temperatura gas di scarico.", "Controllare il sensore di temperatura dei gas di scarico.", 3),
        c("bC", "Funzionamento regolare - errore comunicazione telecomando Vitotrol circuito 1", "Comunicazione telecomando.", "Controllare i collegamenti e il telecomando.", 2),
        c("bF", "Funzionamento regolare - modulo comunicazione LON errato", "Modulo LON.", "Sostituire il modulo di comunicazione LON.", 3),
        c("C1", "Funzionamento regolare - errore comunicazione estensione EA1", "Estensione EA1.", "Controllare i collegamenti.", 2),
        c("C2", "Funzionamento regolare - errore comunicazione modulo controllo solare", "Modulo solare.", "Controllare il modulo di controllo solare.", 2),
        c("C3", "Funzionamento regolare - errore comunicazione estensione AM1", "Estensione AM1.", "Controllare i collegamenti.", 2),
        c("C4", "Funzionamento regolare - errore comunicazione estensione OpenTherm", "Estensione OpenTherm.", "Controllare l'estensione OpenTherm.", 2),
        c("C5", "Funzionamento regolare - errore comunicazione pompa a numero di giri", "Pompa.", "Controllare il KM-BUS pompa.", 2),
        c("Cd", "Funzionamento regolare - errore comunicazione Vitocom 100", "Vitocom 100.", "Controllare i collegamenti e il Vitocom 100.", 2),
        c("CF", "Funzionamento regolare - errore comunicazione modulo LON", "Modulo LON.", "Sostituire il modulo di comunicazione LON.", 3),
        c("d6", "Funzionamento regolare - ingresso DE1 segnala guasto", "Ingresso DE1.", "Eliminare il guasto dal dispositivo interessato.", 2),
        c("d7", "Funzionamento regolare - ingresso DE2 segnala guasto", "Ingresso DE2.", "Eliminare il guasto dal dispositivo interessato.", 2),
        c("d8", "Funzionamento regolare - ingresso DE3 segnala guasto", "Ingresso DE3.", "Eliminare il guasto dal dispositivo interessato.", 2),
        c("dA", "Funzionamento regolare - cortocircuito sensore temperatura ambiente circuito 1", "Sensore temperatura ambiente circuito 1.", "Controllare il sensore temperatura ambiente.", 2),
        c("dd", "Funzionamento regolare - interruzione sensore temperatura ambiente circuito 1", "Sensore temperatura ambiente circuito 1.", "Controllare il sensore e il telecomando.", 2),
        c("E0", "Funzionamento regolare - errore utenza LON esterna", "Utenza LON.", "Controllare i collegamenti e l'utenza LON.", 2),
        c("E3", "Bruciatore in anomalia - prelievo di calore troppo ridotto", "Prelievo di calore.", "Provvedere a un prelievo di calore sufficiente.", 3),
        c("E4", "Bruciatore bloccato - errore tensione di alimentazione 24V", "Tensione 24V.", "Sostituire l'unità di controllo.", 3),
        c("E5", "Bruciatore bloccato - errore amplificatore di fiamma", "Amplificatore di fiamma.", "Sostituire l'unità di controllo.", 3),
        c("Eb", "Bruciatore in anomalia - perdita ripetuta di fiamma durante la calibrazione", "Fiamma.", "Controllare elettrodo e sistema di scarico fumi.", 3),
        c("EC", "Bruciatore in anomalia - errore di parametro durante la calibrazione", "Parametro calibrazione.", "Premere il pulsante di sblocco R.", 3),
        c("Ed", "Bruciatore in anomalia - errore interno", "Errore interno.", "Sostituire l'unità di controllo.", 3),
        c("F0", "Bruciatore bloccato - errore interno", "Errore interno.", "Sostituire l'unità di controllo.", 3),
        c("F1", "Bruciatore in anomalia - temperatura gas di scarico superata", "Temperatura gas di scarico.", "Controllare il livello di riempimento e sfiatare.", 3),
        c("F2", "Bruciatore in anomalia - sensore temperatura caldaia attivato", "Sensore temperatura caldaia.", "Controllare riempimento, pompa e sensore.", 3),
        c("F6", "Bruciatore in anomalia - valori temperatura troppo discordanti", "Sensori temperatura.", "Sostituire i sensori di temperatura della caldaia.", 3),
        c("F8", "Bruciatore in anomalia - valvola combustibile si chiude in ritardo", "Valvola combustibile.", "Controllare il regolatore gas combinato.", 3),
        c("FF", "Bruciatore bloccato o in anomalia - errore interno o pulsante sblocco R bloccato", "Errore interno.", "Riaccendere l'apparecchio; se non si riavvia, sostituire l'unità di controllo.", 3),
      ],
      [
        d("Vitodens 100-W - Istruzioni d'uso (IT)", "Manuale uso"),
        d("Vitodens 100-W - Manuale assistenza (IT)", "Manuale tecnico")
      ]
    ),

    marca("Westen", "Italia", "https://www.westen.it",
      "Quasar, Pulsar e Star; gruppo Ariston.",
      [
        m("Quasar 24", "Caldaia murale", "Metano/GPL", "24", "Condensazione"),
        m("Pulsar D 25", "Caldaia murale", "Metano", "25", "Condensazione"),
        m("Star 24 FF", "Caldaia murale", "Metano", "24", "Camera stagna")
      ],
      [
        c("501", "Mancata accensione", "Gas o elettrodo", "Verificare gas ed elettrodo di rilevazione. Reset.", 3),
        c("502", "Fiamma parassita", "Rilevazione fiamma anomala", "Verificare elettrodo e scheda.", 3),
        c("108", "Pressione circuito insufficiente", "Impianto sotto 0,6 bar", "Riempire a 1,2 bar.", 2),
        c("103", "Circolazione insufficiente", "Pompa o filtro", "Pulire filtro e verificare pompa.", 2),
        c("105", "Sonda riscaldamento guasta", "NTC mandata fuori range", "Sostituire la sonda.", 2),
        c("110", "Sovratemperatura primario", "Circolazione nulla", "Verificare pompa e riarmare dopo raffreddamento.", 3),
        c("10", "Sensore sonda esterna guasto", "Sonda esterna.", "Controllare il sensore.", 2),
        c("12", "Mancata commutazione pressostato differenziale", "Pressostato differenziale.", "Controllare il pressostato.", 3),
        c("13", "Contatti incollati pressostato differenziale", "Pressostato differenziale.", "Vedere interventi E12.", 3),
        c("15", "Errore comando valvola gas", "Valvola gas.", "Verificare collegamenti valvola gas/scheda.", 3),
        c("18", "Riempimento automatico circuito in corso", "Riempimento.", "Attendere fine ciclo.", 1),
        c("19", "Anomalia fase riempimento impianto", "Riempimento.", "Controllare rubinetto riempimento.", 2),
        c("20", "Sensore NTC mandata guasto", "Sonda mandata.", "Controllare sonda e cablaggio.", 2),
        c("28", "Sensore NTC fumi guasto", "Sonda fumi.", "Controllare sonda NTC fumi.", 3),
        c("40", "Sensore NTC ritorno guasto", "Sonda ritorno.", "Vedere interventi E20.", 2),
        c("50", "Sensore NTC sanitario guasto", "Sonda sanitario.", "Vedere interventi E20.", 2),
        c("53", "Condotto fumi ostruito", "Scarico fumi.", "Togliere alimentazione; se persiste contattare assistenza.", 3),
        c("55", "Scheda elettronica non tarata", "Scheda.", "Attivare calibrazione automatica.", 3),
        c("92", "Anomalia fumi durante calibrazione", "Ricircolo fumi.", "Controllare ricircoli fumi.", 3),
        c("109", "Presenza d'aria nel circuito", "Aria nel circuito.", "Verificare pompa e cablaggio.", 2),
        c("117", "Pressione circuito troppo alta (>2,7 bar)", "Pressione eccessiva.", "Verificare pressione impianto.", 2),
        c("118", "Pressione circuito troppo bassa", "Pressione insufficiente.", "Riempire impianto; verificare pressostato.", 2),
        c("125", "Intervento sicurezza per mancanza circolazione", "Mancanza circolazione.", "Vedere interventi E109.", 3),
        c("128", "Perdita di fiamma", "Perdita di fiamma.", "Controllare elettrodo e cablaggio.", 3),
        c("129", "Perdita di fiamma in accensione", "Perdita di fiamma.", "Controllare elettrodi e ricircoli fumi.", 3),
        c("130", "Intervento sonda NTC fumi per sovratemperatura", "Sonda fumi.", "Verificare scambio termico.", 3),
        c("133", "Mancata accensione (5 tentativi)", "Mancata accensione.", "Verificare gas, elettrodi, scarico condensa.", 3),
        c("134", "Valvola gas bloccata", "Valvola gas.", "Verificare pressione gas e elettrodi.", 3),
        c("135", "Errore interno scheda / collegamento valvola gas", "Scheda o valvola gas.", "Verificare collegamenti.", 3),
        c("154", "Test di controllo sonda mandata/ritorno", "Test sonde.", "Vedere interventi E109.", 2),
        c("160", "Anomalia funzionamento ventilatore", "Ventilatore.", "Verificare ventilatore e cablaggio.", 3),
        c("178", "Intervento termostato sicurezza per sovratemperatura su impianto bassa temperatura", "Termostato sicurezza.", "Verificare pompa e circolazione.", 3),
        c("270", "Surriscaldamento scambiatore", "Scambiatore.", "Contattare assistenza.", 3),
        c("317", "Frequenza alimentazione elettrica errata", "Frequenza.", "Verificare alimentazione.", 3),
        c("384", "Fiamma parassita", "Fiamma parassita.", "Controllare valvola gas.", 3),
        c("385", "Tensione di alimentazione troppo bassa", "Tensione.", "Verificare tensione (>175V).", 3),
        c("431", "Sensore scambiatore guasto", "Sensore scambiatore.", "Contattare assistenza.", 2),
        c("E01", "Blocco mancata accensione", "Mancata accensione.", "Premere per almeno 2 s il tasto R.", 3),
        c("E02", "Blocco intervento termostato sicurezza", "Termostato sicurezza.", "Premere per almeno 2 s il tasto R.", 3),
        c("E03", "Errore configurazione scheda", "Configurazione.", "Contattare assistenza.", 3),
        c("E04", "Errore sicurezza per mancata accensione/perdite fiamma", "Sicurezza.", "Premere per almeno 2 s il tasto R.", 3),
        c("E05", "Guasto sonda mandata", "Sonda mandata.", "Contattare assistenza.", 2),
        c("E06", "Guasto sonda sanitario", "Sonda sanitario.", "Contattare assistenza.", 2),
        c("E07", "Guasto sonda NTC fumi", "Sonda fumi.", "Premere per almeno 2 s il tasto R.", 3),
        c("E08", "Errore circuito amplificazione fiamma", "Circuito fiamma.", "Contattare assistenza.", 3),
        c("E09", "Errore circuito sicurezza valvola gas", "Valvola gas.", "Contattare assistenza.", 3),
        c("E10", "Mancato consenso pressostato idraulico", "Pressostato.", "Verificare pressione impianto.", 2),
        c("E22", "Spegnimento dovuto a cali d'alimentazione", "Alimentazione.", "Segnalazione.", 2),
        c("E26", "Intervento di sicurezza", "Sicurezza.", "Contattare assistenza.", 3),
      ],
      [
        d("Quasar - Manuale utente (IT)", "Manuale uso")
      ]
    )
  ];

  // ─── Dati aggiuntivi: nuove marche, modelli e codici ───────
  var EXTRA_DATA = window.CARM_EXTRA || { brands: [], updates: [] };

  (EXTRA_DATA.brands || []).forEach(function (b) {
    if (!b || !b.nome) return;
    if (marche.some(function (x) { return x.nome.toLowerCase() === b.nome.toLowerCase(); })) return;
    marche.push(marca(
      b.nome, b.paese || "", b.sito || "", b.note || "",
      (b.models || []).map(function (x) { return m(x.nome, x.tipo, x.combustibile, x.potenza, x.note); }),
      (b.codes || []).map(function (x) { return c(x.codice, x.descrizione, x.causa, x.soluzione, x.gravita, x.modelli, x.fonte); }),
      (b.documents || []).map(function (x) { return d(x.titolo, x.tipo, x.pdf); }),
      b.logo || null
    ));
  });

  (EXTRA_DATA.updates || []).forEach(function (u) {
    if (!u || !u.brand) return;
    var target = marche.find(function (x) { return x.nome.toLowerCase() === u.brand.toLowerCase(); });
    if (!target) return;
    var modelNames = {};
    target.modelli.forEach(function (x) { modelNames[String(x.nome).toLowerCase()] = true; });
    (u.models || []).forEach(function (x) {
      if (!x || !x.nome || modelNames[String(x.nome).toLowerCase()]) return;
      target.modelli.push(m(x.nome, x.tipo, x.combustibile, x.potenza, x.note));
      modelNames[String(x.nome).toLowerCase()] = true;
    });
    var codeNames = {};
    target.codici.forEach(function (x) { codeNames[String(x.codice).toLowerCase()] = true; });
    (u.codes || []).forEach(function (x) {
      if (!x || !x.codice || codeNames[String(x.codice).toLowerCase()]) return;
      target.codici.push(c(x.codice, x.descrizione, x.causa, x.soluzione, x.gravita, x.modelli, x.fonte));
      codeNames[String(x.codice).toLowerCase()] = true;
    });
    // Anche i documenti degli aggiornamenti vanno uniti, senza duplicare lo stesso PDF.
    var docKeys = {};
    target.documenti.forEach(function (x) { docKeys[String(x.pdf || x.titolo).toLowerCase()] = true; });
    (u.documents || []).forEach(function (x) {
      if (!x || !x.titolo) return;
      var key = String(x.pdf || x.titolo).toLowerCase();
      if (docKeys[key]) return;
      target.documenti.push(d(x.titolo, x.tipo, x.pdf));
      docKeys[key] = true;
    });
  });

  marche.sort(function (a, b) { return a.nome.localeCompare(b.nome, "it"); });

  // Deduplica SOLO le voci identiche (stessi descrizione/causa/soluzione/gravita/fonte):
  // unisce gli elenchi modelli e tiene una sola voce. Le varianti con lo stesso codice
  // ma significato diverso (altre gamme/manuali) restano separate: non vanno assimilate.
  marche.forEach(function (b) {
    if (!Array.isArray(b.codici)) return;
    var seen = Object.create(null);
    var out = [];
    b.codici.forEach(function (cd) {
      if (!cd) { out.push(cd); return; }
      var k = String(cd.codice == null ? "" : cd.codice).trim().toUpperCase();
      if (!k) { out.push(cd); return; }
      var sig = [cd.descrizione, cd.causa, cd.soluzione, cd.gravita, cd.fonte]
        .map(function (v) { return String(v == null ? "" : v).trim(); })
        .join("\u0001");
      var key = k + "\u0001" + sig;
      var prev = seen[key];
      if (prev) {
        var dest = Array.isArray(prev.modelli) ? prev.modelli : (prev.modelli = []);
        (Array.isArray(cd.modelli) ? cd.modelli : []).forEach(function (mm) {
          if (dest.indexOf(mm) < 0) dest.push(mm);
        });
        return;
      }
      seen[key] = cd;
      out.push(cd);
    });
    b.codici = out;
  });

  // Loghi ufficiali delle marche (file locali in assets/brand-logos).
  var BRAND_LOGOS = {
    "ar-therm": "ar-therm.svg", "ariston": "ariston.svg", "baltur": "baltur.png",
    "baxi": "baxi.svg", "beretta": "beretta.png", "biasi": "biasi.png",
    "bongioanni": "bongioanni.png", "bosch": "bosch.svg", "buderus": "buderus.svg",
    "chaffoteaux": "chaffoteaux.png", "cointra": "cointra.jpg", "cosmogas": "cosmogas.png",
    "daikin": "daikin.svg",
    "de-dietrich": "de-dietrich.png", "elco": "elco.png", "elm-leblanc": "elm-leblanc.svg",
    "emmeti": "emmeti.png", "ferroli": "ferroli.svg", "fondital": "fondital.svg",
    "geminox": "geminox.png", "hermann-saunier-duval": "hermann-saunier-duval.png",
    "immergas": "immergas.svg", "italtherm": "italtherm.png", "junkers": "junkers.svg",
    "lamborghini": "lamborghini.png", "mitsubishi-electric": "mitsubishi-electric.svg", "navien": "navien.svg",
    "panasonic": "panasonic.svg", "radiant": "radiant.svg",
    "remeha": "remeha.png", "riello": "riello.png", "rinnai": "rinnai.svg",
    "robur": "robur.svg", "aermec": "aermec.svg", "haier": "haier.svg", "olimpia-splendid": "olimpia-splendid.svg",
    "saunier-duval": "saunier-duval.png", "savio": "savio.png", "sime": "sime.svg",
    "sylber": "sylber.jpg", "tesy": "tesy.svg", "thermital": "thermital.png",
    "unical": "unical.svg", "vaillant": "vaillant.svg", "viessmann": "viessmann.svg",
    "westen": "westen.png"
  };
  var BRAND_LOGO_DARK = { "de-dietrich": true, "thermital": true, "westen": true };

  marche.forEach(function (m) {
    if (!m.logo) {
      var f = BRAND_LOGOS[m.id];
      if (f) m.logo = "assets/brand-logos/" + f;
    }
    if (BRAND_LOGO_DARK[m.id] || m.logoDark) m.logoDark = true;
  });

  const guasti = [
    { sintomo: "La caldaia non parte e il display è spento", categoria: "Accensione",
      diagnosi: "Manca l'alimentazione elettrica: interruttore spento, fusibile da 3,15 A bruciato sulla scheda, oppure cavo di linea interrotto.",
      soluzione: "Verificare l'interruttore bipolare a monte della caldaia e il salvavita del quadro. Sostituire il fusibile di scheda solo con uno identico. Se la scheda resta spenta, misurare i 230 V in ingresso: se presenti, la scheda è guasta.",
      ricambi: "Fusibile 3,15 A rapido, scheda elettronica" },
    { sintomo: "Blocco per mancata accensione (fiamma non rilevata)", categoria: "Accensione",
      diagnosi: "Rubinetto gas chiuso, aria nella tubazione dopo lavori, elettrodo di accensione sporco o con ceramica incrinata, distanza elettrodo-bruciatore errata, valvola gas che non apre.",
      soluzione: "Aprire gas e contatore e fare alcuni tentativi per spurgare l'aria. Pulire l'elettrodo con tela fine e verificarne la distanza (3-5 mm). Misurare la corrente di ionizzazione in modalità spazzacamino: sotto 1-2 microampere sostituire l'elettrodo. Se non si sente lo scatto della valvola gas, controllare le bobine.",
      ricambi: "Elettrodo accensione/rilevazione, valvola gas" },
    { sintomo: "La caldaia segnala pressione bassa", categoria: "Impianto idraulico",
      diagnosi: "Pressione sotto 0,5-0,6 bar per perdita sulla rete radiatori, valvola di sfogo, rubinetto di carico non chiuso bene, oppure vaso di espansione con membrana rotta.",
      soluzione: "Rabboccare dal rubinetto di carico fino a 1,2-1,5 bar a freddo e richiuderlo. Controllare che la pressione non crolli in pochi minuti (perdita) né salga oltre 2,5 bar a caldo (vaso). Verificare la precarica del vaso: 0,8-1 bar a impianto scarico.",
      ricambi: "Vaso di espansione, rubinetto di carico, valvola di sicurezza 3 bar" },
    { sintomo: "La pressione sale oltre 2,5 bar a caldo", categoria: "Impianto idraulico",
      diagnosi: "Vaso di espansione con membrana rotta o precarica insufficiente, rubinetto di carico lasciato aperto, oppure valvola di sicurezza da 3 bar che non interviene.",
      soluzione: "A impianto freddo e scarico, misurare la precarica del vaso (0,8-1 bar) e rabboccarla con azoto/aria se necessaria. Se dal portagomma esce acqua, la membrana è rotta: sostituire il vaso. Verificare la chiusura del rubinetto di carico e il funzionamento della valvola di sicurezza.",
      ricambi: "Vaso di espansione, valvola di sicurezza 3 bar" },
    { sintomo: "Acqua calda sanitaria tiepida o che oscilla", categoria: "Sanitario",
      diagnosi: "Scambiatore secondario incrostato di calcare, flussostato sanitario sporco, sonda NTC starata, portata eccessiva rispetto alla potenza, oppure miscelazione con ricircolo.",
      soluzione: "Pulire il filtro in ingresso sanitario. Decalcificare o sostituire lo scambiatore a piastre. Verificare la sonda NTC sanitaria (10 kOhm a 25 °C). Ridurre la portata: una 24 kW eroga circa 11-13 l/min con salto di 25 °C.",
      ricambi: "Scambiatore a piastre, flussostato, sonda NTC sanitaria" },
    { sintomo: "Solo riscaldamento ma niente acqua calda (o viceversa)", categoria: "Sanitario",
      diagnosi: "Valvola a 3 vie bloccata su una posizione, flussostato sanitario che non rileva la portata, o scheda che non commuta.",
      soluzione: "Aprire un rubinetto dell'acqua calda e verificare il movimento dell'asta della valvola a 3 vie: se non si muove, sostituire il gruppo valvola o il motorino. Pulire la girante del flussostato sanitario. Verificare che la portata minima venga rilevata.",
      ricambi: "Valvola a 3 vie, flussostato sanitario" },
    { sintomo: "Radiatori caldi solo per metà o impianto rumoroso", categoria: "Impianto idraulico",
      diagnosi: "Aria nell'impianto, fanghi nel circuito, pompa modulante impostata troppo bassa, valvole termostatiche bloccate o filtro defangatore magnetico saturo.",
      soluzione: "Spurgare tutti i radiatori partendo dal più basso. Pulire il filtro a Y e il defangatore. Impostare la pompa in modalità prevalenza proporzionale. Eseguire un lavaggio dell'impianto con pompa esterna se i fanghi sono evidenti.",
      ricambi: "Defangatore magnetico, valvola termostatica, pompa modulante" },
    { sintomo: "La caldaia va in blocco per sovratemperatura", categoria: "Impianto idraulico",
      diagnosi: "Circolazione nulla: pompa bloccata (rotore incollato dopo l'estate), tutte le valvole di zona chiuse senza by-pass, scambiatore primario ostruito.",
      soluzione: "A caldaia fredda e senza tensione, svitare il tappo della pompa e ruotare il rotore con un cacciavite. Verificare che almeno un radiatore resti sempre aperto. Pulire lo scambiatore primario se la portata misurata è bassa.",
      ricambi: "Pompa di circolazione, scambiatore primario" },
    { sintomo: "Pompa di circolazione rumorosa o che non gira", categoria: "Impianto idraulico",
      diagnosi: "Aria nel circolatore, rotore incollato, condensatore di spunto esaurito o pompa elettricamente guasta.",
      soluzione: "Spurgare l'aria dal tappo della pompa. Ruotare manualmente il rotore. Verificare la tensione di alimentazione della pompa (230 V in richiesta) e la capacità del condensatore. Se non parte, sostituire il circolatore.",
      ricambi: "Pompa di circolazione, condensatore di spunto" },
    { sintomo: "Rumore metallico / ebollizione (kettling) nel riscaldamento", categoria: "Impianto idraulico",
      diagnosi: "Scambiatore primario incrostato di calcare con surriscaldamento locale, o pompa impostata troppo bassa con delta T eccessivo.",
      soluzione: "Eseguire un lavaggio chimico dello scambiatore primario con disincrostante idoneo. Aumentare la velocità della pompa. Verificare la portata dell'impianto.",
      ricambi: "Scambiatore primario, additivo disincrostante" },
    { sintomo: "Condensa che fuoriesce o scarico fumi gocciolante in casa", categoria: "Fumi e condensa",
      diagnosi: "Sifone della condensa ostruito, scarico condensa gelato, pendenza del condotto fumi invertita, guarnizioni dei raccordi coassiali usurate.",
      soluzione: "Smontare e lavare il sifone della condensa, ripristinando il battente d'acqua. Verificare la pendenza verso la caldaia (almeno 3%). Sostituire le guarnizioni dei raccordi fumari. Coibentare il tratto esterno di scarico condensa.",
      ricambi: "Sifone condensa, kit guarnizioni fumisteria" },
    { sintomo: "Errore ventilatore o pressostato fumi", categoria: "Fumi e condensa",
      diagnosi: "Ventilatore rumoroso o fermo, tubetto in silicone del pressostato fumi staccato o pieno di condensa, terminale di scarico ostruito da nidi o ghiaccio.",
      soluzione: "Controllare che il ventilatore parta all'accensione. Scollegare e soffiare nel tubetto del pressostato. Ispezionare il terminale esterno. Se il ventilatore stride, i cuscinetti sono usurati: va sostituito.",
      ricambi: "Ventilatore fumi, pressostato differenziale" },
    { sintomo: "Bruciatore che modula in continuazione o caldaia che va e viene", categoria: "Accensione",
      diagnosi: "Potenza minima troppo alta, sonda temperatura starata, termostato ambiente con isteresi stretta, o impianto con poca inerzia termica.",
      soluzione: "Verificare la taratura del minimo nel menu tecnico. Controllare la sonda di mandata. Regolare l'isteresi del termostato ambiente o valutare una termoregolazione modulante.",
      ricambi: "Sonda di mandata, termostato ambiente" },
    { sintomo: "Scaldacqua elettrico: acqua fredda con spia accesa", categoria: "Scaldacqua",
      diagnosi: "Resistenza corazzata interrotta, anodo di magnesio consumato che ha provocato corrosione, oppure termostato che non chiude il contatto.",
      soluzione: "Togliere tensione, svuotare il serbatoio e misurare la resistenza tra i morsetti: valore infinito = resistenza da sostituire. Sostituire contestualmente l'anodo di magnesio (ogni 18-24 mesi). Verificare il termostato a riarmo manuale.",
      ricambi: "Resistenza corazzata, anodo di magnesio, termostato" },
    { sintomo: "Scaldacqua: poca acqua calda disponibile", categoria: "Scaldacqua",
      diagnosi: "Calcare depositato sul fondo che riduce il volume utile, termostato tarato basso, tubo di prelievo corroso, resistenza incrostata.",
      soluzione: "Svuotare e rimuovere i depositi dal fondo del serbatoio. Alzare il termostato a 60 °C (sopra si accelera il calcare, sotto prolifera la legionella). Valutare un addolcitore o un dosatore di polifosfati sull'ingresso.",
      ricambi: "Anodo di magnesio, resistenza, gruppo di sicurezza" },
    { sintomo: "Scaldacqua a gas: non si accende o fiamma debole", categoria: "Scaldacqua",
      diagnosi: "Pila o accensione piezoelettrica esaurita, membrana del gruppo acqua con foro, termocoppia ossidata, o valvola gas bloccata.",
      soluzione: "Controllare pila/piezo e termocoppia (riscaldata deve dare qualche mV). Sostituire la membrana del gruppo acqua se non commuta. Verificare la pressione gas e pulire il bruciatore pilota.",
      ricambi: "Membrana gruppo acqua, termocoppia, pila/piezo" },
    { sintomo: "Scaldacqua a gas: accende ma acqua tiepida o che oscilla", categoria: "Scaldacqua",
      diagnosi: "Scambiatore termico incrostato di calcare, membrana/gruppo acqua con foro, valvola gas modulante sporca, portata eccessiva rispetto alla potenza.",
      soluzione: "Sostituire il gruppo acqua o la membrana. Decalcificare lo scambiatore con disincrostante idoneo. Ridurre la portata al rubinetto: uno scaldacqua da 11 l/min eroga la portata nominale con salto di 25 °C.",
      ricambi: "Membrana gruppo acqua, scambiatore termico, gruppo acqua" },
    { sintomo: "La caldaia parte ma si spegne dopo pochi secondi", categoria: "Accensione",
      diagnosi: "Elettrodo di rilevazione ossidato, messa a terra assente o con resistenza elevata, condensa sull'elettrodo, potenza minima troppo bassa.",
      soluzione: "Pulire o sostituire l'elettrodo di ionizzazione. Misurare la terra: deve essere sotto pochi ohm. Verificare che lo scarico condensa non soffi fumi in contropressione. Controllare la taratura del minimo sul menu tecnico.",
      ricambi: "Elettrodo di ionizzazione, cavo di terra" },
    { sintomo: "Il display mostra simboli ma non parte il riscaldamento", categoria: "Accensione",
      diagnosi: "Termostato ambiente che non chiude il contatto, cavo eBUS interrotto (modelli con bus), parametri di temperatura impostati troppo bassi, o sonda esterna che segnala temperatura elevata.",
      soluzione: "Collegare in corto i morsetti del termostato per escluderlo. Verificare il cavo bus tra caldaia e comandi. Controllare i parametri di curva climatica e la sonda esterna.",
      ricambi: "Termostato ambiente, sonda esterna, cavo eBUS" },
    { sintomo: "Odore di gas in prossimità della caldaia", categoria: "Sicurezza",
      diagnosi: "Possibile perdita su raccordi gas, guarnizione del bruciatore o rubinetto. Situazione di pericolo immediato.",
      soluzione: "NON azionare interruttori. Chiudere subito il rubinetto del gas del contatore, arieggiare spalancando le finestre e uscire. Chiamare il pronto intervento gas del distributore (numero in bolletta) dall'esterno. Non rimettere in servizio prima del controllo di un tecnico abilitato.",
      ricambi: "Guarnizioni gas, rubinetto di intercettazione omologato" },
    { sintomo: "Fiamma gialla o fumi scuri dal camino", categoria: "Fumi e condensa",
      diagnosi: "Combustione incompleta: bruciatore e galleria fumi sporchi, scambiatore incrostato, mancanza d'aria comburente (griglie di ventilazione chiuse o troppo piccole), copertura della fiamma difettosa o pressione gas errata.",
      soluzione: "Smontare e pulire bruciatore, galleria fumi e scambiatore con spazzola idonea. Verificare l'apertura della presa comburente e le fessure di ventilazione del locale (non otturabili). Controllare la copertura della fiamma e la pressione gas; completare la taratura con analizzatore di combustione.",
      ricambi: "Bruciatore, galleria fumi, copertura fiamma" },
    { sintomo: "Perdita d'acqua sotto la caldaia", categoria: "Impianto idraulico",
      diagnosi: "La valvola di sicurezza 3 bar che scarica per vaso di espansione scarico, raccordi idraulici con guarnizioni usurate, scambiatore primario o secondario forato per corrosione, oppure vaso/scarico condensa che gocciola dal sifone.",
      soluzione: "Asciugare e individuare il punto di fuoriuscita. Dal portagomma della valvola = problema vaso di espansione o valvola di sicurezza; dai raccordi = riserrare o sostituire le guarnizioni; una bava dal corpo dello scambiatore indica il componente da sostituire. Controllare anche il sifone condensa per non confondere la condensa con l'acqua dell'impianto.",
      ricambi: "Guarnizioni idrauliche, valvola di sicurezza 3 bar, vaso di espansione, scambiatore primario" },
    { sintomo: "Il differenziale (salvavita) scatta quando entra la caldaia", categoria: "Elettrico",
      diagnosi: "Fuga di terra su pompa di circolazione, ventilatore fumi o scheda elettronica con isolamento degradato (umidità nel pacco elettrico, condensa), oppure dispersione tra Neutro e Terra nell'impianto elettrico.",
      soluzione: "Escludere in sequenza pompa e ventilatore dalla scheda (a caldaia privata di tensione): se il differenziale smette di scattare, il componente escluso è responsabile. Controllare l'umidità nel pacco elettrico di caldaia e la tenuta dei passacavo. Se il salvavita scatta anche a caldaia totalmente staccata, l'anomalia è nell'impianto elettrico: far controllare l'installazione da un elettricista.",
      ricambi: "Pompa di circolazione, ventilatore fumi, scheda elettronica" },
    { sintomo: "Il termostato ambiente non comanda la caldaia", categoria: "Regolazione",
      diagnosi: "Pila scariche o contatti sporchi nei modelli con contatto secco a fili, cavo interrotto tra caldaia e termostato, abbinamento bus mancante sui modelli eBUS, oppure ingresso termostato disabilitato in menu tecnico.",
      soluzione: "Fare un ponte tra i due morsetti del termostato sulla caldaia: se la caldaia parte, il difetto è nel termostato o nel cavo; misurare la continuità e sostituire il componente che non passa. Per i comandi bus verificare l'abbinamento e l'alimentazione (pile, 230 V). Controllare nel menu tecnico che l'ingresso non sia impostato su sonda ambiente.",
      ricambi: "Termostato ambiente, cavo di collegamento, pilette" },
    { sintomo: "Scaldacqua elettrico: acqua troppo calda o va in blocco termico", categoria: "Scaldacqua",
      diagnosi: "Termostato che non stacca più il contatto (contatti saldati), sonda di temperatura difettosa, o blocco termico scattato per surriscaldo dovuto a calcare che isola la resistenza.",
      soluzione: "Togliere tensione e verificare il termostato analogico o digitale: se non apre alla temperatura impostata va sostituito. Rearmare il blocco termico solo dopo aver individuato e risolto il surriscaldo. Pulire o sostituire la resistenza incrostata e rimontare con anodo nuovo.",
      ricambi: "Termostato, resistenza corazzata, anodo di magnesio" },
    { sintomo: "Scaldacqua a gas: la fiamma si spegne ripetutamente dopo l'avvio", categoria: "Scaldacqua",
      diagnosi: "Termocoppia invecchiata che non tiene più aperta la valvola gas dopo l'azzeramento della spinta di accensione, tiraggio insufficiente con fumi che rientrano (ventilazione locale assente o camino ostruito), oppure bruciatore pilota sporco.",
      soluzione: "Verificare la termocoppia: riscaldata dalla fiamma pilota deve restituire qualche mV, altrimenti va sostituita. Controllare il tiraggio e la griglia di ventilazione del locale; pulire il camino se ostruito. Pulire il bruciatore pilota e verificare la tenuta delle connessioni del gruppo gas.",
      ricambi: "Termocoppia, valvola gas, bruciatore pilota" },
    { sintomo: "Scaldacqua: il gruppo di sicurezza gocciola in continuazione", categoria: "Scaldacqua",
      diagnosi: "Una goccia durante il riscaldamento è normale (dilatazione dell'acqua); se lo scarico è invece continuo: pressione della rete sopra i 5 bar senza riduttore, membrana del gruppo di sicurezza consumata o serbatoio danneggiato.",
      soluzione: "Se gocciola solo a caldo e si ferma a freddo è funzionamento normale. Se è continuo, misurare la pressione della rete: sopra i 5 bar installare un riduttore di pressione. Se con pressione normale continua a scaricare, sostituire il gruppo di sicurezza. Verificare la presenza del sifone o dell'imbuto di scarico.",
      ricambi: "Gruppo di sicurezza, riduttore di pressione" },
    { sintomo: "Acqua calda colorata o dal cattivo odore", categoria: "Scaldacqua",
      diagnosi: "Anodo di magnesio esaurito o mai sostituito in tempo, sedimenti nel serbatoio con proliferazione batterica (temperatura di accumulo troppo bassa), o corrosione interna del serbatoio.",
      soluzione: "Sostituire l'anodo di magnesio (ogni 18-24 mesi) e svuotare/risciacquare il serbatoio rimuovendo i sedimenti. Portare il termostato a 60 °C e far scorrere l'acqua calda per una disinfezione termica, da ripetere periodicamente. Se il serbatoio è perforato, sostituire lo scaldacqua.",
      ricambi: "Anodo di magnesio, resistenza, termostato" },
    { sintomo: "Pompa di calore: non produce né riscaldamento né acqua calda", categoria: "Pompa di calore",
      diagnosi: "Manca il consenso di riscaldamento (termostato o cronotermostato), setpoint troppo basso, errore memorizzato sulla centralina, oppure unità esterna senza alimentazione. Nelle configurazioni con integrazione, la resistenza o la caldaia di backup possono essere escluse da un parametro.",
      soluzione: "Leggere il codice sul display della centralina e consultare la tabella del manuale del modello. Verificare alimentazione e magnetotermico delle due unità, consenso del termostato e temperature impostate. Controllare che la funzione di backup (resistenza/caldaia) sia abilitata e che non ci siano blocchi antigelo o vacanza attivi.",
      ricambi: "Termostato ambiente, sonda di mandata, fusibile di scheda" },
    { sintomo: "Pompa di calore: unità esterna ghiacciata o sbrinamento continuo", categoria: "Pompa di calore",
      diagnosi: "Ciclo di sbrinamento impostato male o sonda esterna/defrost difettosa, batteria esterna sporca o ostruita (foglie, neve, siepi troppo vicine), ventilatore lento, oppure carica di refrigerante non corretta.",
      soluzione: "Liberare l'area intorno all'unità esterna e pulire la batteria con acqua a bassa pressione. Verificare che il ventilatore giri liberamente e che le sonde esterna e di batteria siano integre. Controllare i parametri di sbrinamento sul manuale. Se il ghiaccio non si scioglie o compaiono errori di pressione, affidare il circuito frigorifero a un tecnico F-Gas.",
      ricambi: "Sonda esterna, sonda batteria, filtro aria" },
    { sintomo: "Perdita d'acqua sotto il modulo idronico o la pompa di calore", categoria: "Pompa di calore",
      diagnosi: "Raccordi idraulici allentati o guarnizioni usurate, vaso di espansione scarico con valvola di sicurezza che gocciola, scarico condensa ostruito o sifone del modulo interno svuotato. Non confondere la condensa con una perdita dell'impianto.",
      soluzione: "Asciugare e individuare il punto di fuoriuscita. Serrare o sostituire le guarnizioni dei raccordi. Se gocciola dal portagomma della valvola di sicurezza, controllare la precarica del vaso (0,8-1 bar) e ripristinarla. Pulire lo scarico condensa e riempire il sifone. Se la perdita proviene dallo scambiatore, chiamare il CAT.",
      ricambi: "Guarnizioni idrauliche, vaso di espansione, valvola di sicurezza, sifone condensa" },
    { sintomo: "Pompa di calore: il compressore non parte o va in protezione", categoria: "Pompa di calore",
      diagnosi: "Protezione termica del compressore intervenuta, tensione di alimentazione bassa o squilibrata, condensatore/unità esterna sporca con alta pressione, oppure bassa pressione per perdita di refrigerante. Un blocco ripetuto non va forzato con reset continui.",
      soluzione: "Togliere tensione, pulire la batteria esterna e verificare che il ventilatore giri. Misurare la tensione di rete e controllare che il magnetotermico sia dimensionato correttamente. Lasciare raffreddare il compressore e riprovare una sola volta. Se il blocco ritorna o compare un errore di pressione, fermare l'apparecchio e chiamare un tecnico F-Gas: la diagnosi del circuito frigorifero richiede manometri e attrezzatura specifica.",
      ricambi: "Condensatore di spunto (se presente), sonda di pressione, filtro esterno" },
    { sintomo: "Riscaldamento insufficiente con pompa di calore in funzione", categoria: "Pompa di calore",
      diagnosi: "Curva climatica o temperatura di mandata troppo basse, radiatori sottodimensionati per bassa temperatura, aria nell'impianto o filtro a Y sporco, valvole di zona chiuse, oppure ciclo di sbrinamento frequente che riduce la resa.",
      soluzione: "Sfogare l'impianto e pulire il filtro a Y. Verificare che tutte le valvole di zona siano aperte e che la pompa di circolazione sia in funzione. Alzare la curva climatica o la mandata secondo il manuale e dare tempo all'impianto di raggiungere il regime. Se la mandata resta bassa con compressore attivo, verificare la resa dell'unità esterna e la carica di refrigerante con un tecnico F-Gas.",
      ricambi: "Filtro a Y, pompa di circolazione, valvola di zona, sonda di mandata" }
  ];

  // ─── Normative e riferimenti per caldaie e impianti ────────
  const normative = [
    { codice: "DM 37/08", titolo: "Sicurezza degli impianti all'interno degli edifici", categoria: "Sicurezza impianti",
      descrizione: "Obblighi per installazione, dichiarazione di conformità, manutenzione e verifiche degli impianti termici e gas.",
      parole: ["dichiarazione di conformità", "installatore", "impianti", "allegato", "37/08"],
      link: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.ministriale:2008-01-22;37", linkLabel: "Testo ufficiale" },
    { codice: "DPR 74/2013", titolo: "Libretto di impianto e manutenzione caldaie", categoria: "Manutenzione",
      descrizione: "Libretto di impianto per la climatizzazione, controlli di efficienza energetica e rapporto tecnico di manutenzione.",
      parole: ["libretto", "bollino", "controllo efficienza", "manutenzione", "caldaia", "rapporto tecnico"],
      link: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:2013-04-16;74", linkLabel: "Testo ufficiale" },
    { codice: "UNI 7129-1", titolo: "Impianti a gas domestici: progettazione e installazione", categoria: "Progettazione",
      descrizione: "Requisiti per impianti di adduzione gas, ventilazione, canne fumarie e installazione degli apparecchi (parti 1-5).",
      parole: ["gas", "canna fumaria", "ventilazione", "adduzione", "impianto interno", "scarico fumi"],
      link: "https://store.uni.com/catalogsearch/result/?q=UNI%207129", linkLabel: "Cerca norma UNI" },
    { codice: "UNI 7131", titolo: "Impianti a GPL: progettazione e manutenzione", categoria: "Progettazione",
      descrizione: "Requisiti per impianti alimentati a GPL, bombole, serbatoi, riduttori e ventilazione dei locali.",
      parole: ["gpl", "bombole", "serbatoio", "riduttore", "propano", "butano"],
      link: "https://store.uni.com/catalogsearch/result/?q=UNI%207131", linkLabel: "Cerca norma UNI" },
    { codice: "UNI 11528", titolo: "Impianti gas con portata termica superiore a 35 kW", categoria: "Progettazione",
      descrizione: "Requisiti per impianti gas di potenza superiore a 35 kW, inclusi impianti centralizzati e commerciali.",
      parole: ["35 kW", "centralizzato", "commerciale", "gas", "cascata"],
      link: "https://store.uni.com/catalogsearch/result/?q=UNI%2011528", linkLabel: "Cerca norma UNI" },
    { codice: "UNI 10738", titolo: "Verifica e manutenzione degli impianti a gas", categoria: "Manutenzione",
      descrizione: "Procedure per la verifica di funzionalità e tenuta degli impianti gas esistenti.",
      parole: ["verifica", "manutenzione", "tenuta", "gas", "controllo"],
      link: "https://store.uni.com/catalogsearch/result/?q=UNI%2010738", linkLabel: "Cerca norma UNI" },
    { codice: "UNI 8065", titolo: "Trattamento dell'acqua negli impianti termici", categoria: "Progettazione",
      descrizione: "Requisiti per il trattamento dell'acqua di riempimento e reintegro, prevenzione di calcare e corrosione. Per l'acqua calda sanitaria l'addolcitore è obbligatorio da 25 °F di durezza; sotto quella soglia può bastare un dosatore di polifosfati sull'ingresso freddo della caldaia murale. Per il riscaldamento i criteri dipendono da potenza, volume specifico e durezza.",
      parole: ["acqua", "calcare", "anticalcare", "filtro", "addolcitore", "corrosione", "riempimento", "durezza", "polifosfati", "25 °F"],
      link: "https://store.uni.com/catalogsearch/result/?q=UNI%208065", linkLabel: "Cerca norma UNI" },
    { codice: "UNI 8364", titolo: "Manutenzione degli impianti di riscaldamento", categoria: "Manutenzione",
      descrizione: "Criteri e frequenze per la manutenzione degli impianti di riscaldamento e dei generatori di calore.",
      parole: ["manutenzione", "riscaldamento", "controlli", "generatore"],
      link: "https://store.uni.com/catalogsearch/result/?q=UNI%208364", linkLabel: "Cerca norma UNI" },
    { codice: "UNI EN 15502-1", titolo: "Caldaie a gas: requisiti generali e prove", categoria: "Prodotti e prestazioni",
      descrizione: "Requisiti generali di sicurezza, costruzione e prove per caldaie a gas.",
      parole: ["caldaia", "gas", "prove", "sicurezza", "marcatura CE"],
      link: "https://store.uni.com/catalogsearch/result/?q=UNI%20EN%2015502-1", linkLabel: "Cerca norma UNI" },
    { codice: "UNI EN 15502-2-1", titolo: "Caldaie a gas: requisiti specifici per apparecchi B e C", categoria: "Prodotti e prestazioni",
      descrizione: "Requisiti specifici per caldaie a camera aperta e camera stagna, incluse le caldaie a condensazione.",
      parole: ["caldaia", "camera stagna", "camera aperta", "condensazione", "fumi"],
      link: "https://store.uni.com/catalogsearch/result/?q=UNI%20EN%2015502-2-1", linkLabel: "Cerca norma UNI" },
    { codice: "UNI EN 13203-1", titolo: "Prestazioni ACS degli apparecchi a gas", categoria: "Prodotti e prestazioni",
      descrizione: "Metodi di valutazione delle prestazioni di produzione di acqua calda sanitaria degli apparecchi a gas.",
      parole: ["acqua calda", "ACS", "comfort", "prestazioni", "litri"],
      link: "https://store.uni.com/catalogsearch/result/?q=UNI%20EN%2013203-1", linkLabel: "Cerca norma UNI" },
    { codice: "UNI EN 13203-2", titolo: "Consumo energetico per ACS degli apparecchi a gas", categoria: "Prodotti e prestazioni",
      descrizione: "Valutazione del consumo energetico per la produzione di acqua calda sanitaria e profili di prelievo.",
      parole: ["ACS", "consumo", "efficienza", "profilo di prelievo"],
      link: "https://store.uni.com/catalogsearch/result/?q=UNI%20EN%2013203-2", linkLabel: "Cerca norma UNI" },
    { codice: "UNI/TS 11300-1", titolo: "Prestazioni energetiche degli edifici: fabbisogno termico", categoria: "Efficienza energetica",
      descrizione: "Metodologie per determinare il fabbisogno di energia termica dell'edificio per riscaldamento e raffrescamento.",
      parole: ["APE", "fabbisogno", "dispersioni", "energia", "edificio"],
      link: "https://store.uni.com/catalogsearch/result/?q=UNI%2FTS%2011300-1", linkLabel: "Cerca norma UNI" },
    { codice: "UNI/TS 11300-2", titolo: "Prestazioni energetiche: rendimenti degli impianti", categoria: "Efficienza energetica",
      descrizione: "Determinazione dei rendimenti degli impianti di riscaldamento, produzione ACS e ventilazione.",
      parole: ["rendimento", "impianto", "APE", "efficienza", "ACS"],
      link: "https://store.uni.com/catalogsearch/result/?q=UNI%2FTS%2011300-2", linkLabel: "Cerca norma UNI" },
    { codice: "UNI EN 12831", titolo: "Calcolo del carico termico di progetto", categoria: "Progettazione",
      descrizione: "Metodo per il calcolo del carico termico di progetto degli edifici e dimensionamento degli impianti.",
      parole: ["carico termico", "potenza", "dimensionamento", "radiatori", "progetto"],
      link: "https://store.uni.com/catalogsearch/result/?q=UNI%20EN%2012831", linkLabel: "Cerca norma UNI" },
    { codice: "Legge 10/91", titolo: "Risparmio energetico e progettazione degli impianti", categoria: "Efficienza energetica",
      descrizione: "Norme per il contenimento dei consumi energetici, relazione tecnica e requisiti degli impianti.",
      parole: ["legge 10", "relazione tecnica", "risparmio", "progetto", "impianti"],
      link: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1991-01-09;10", linkLabel: "Testo ufficiale" },
    { codice: "D.Lgs. 192/2005", titolo: "Rendimento energetico degli edifici", categoria: "Efficienza energetica",
      descrizione: "Attuazione della direttiva europea sulla prestazione energetica degli edifici e certificazione APE.",
      parole: ["APE", "certificazione", "edificio", "prestazione energetica"],
      link: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-08-19;192", linkLabel: "Testo ufficiale" },
    { codice: "DPR 59/2009", titolo: "Attuazione della direttiva sul rendimento energetico", categoria: "Efficienza energetica",
      descrizione: "Requisiti minimi di prestazione energetica degli edifici e degli impianti. L'art. 4 c. 14 prescrive il trattamento dell'acqua per i nuovi impianti e le sostituzioni di generatori sotto i 350 kW: condizionamento chimico fino a 100 kW e addolcimento tra 100 e 350 kW, con durezza temporanea ≥ 25 °F (senza ACS) o > 15 °F (con ACS).",
      parole: ["APE", "requisiti minimi", "impianti", "edifici", "prestazione", "anticalcare", "acqua", "calcare", "durezza", "addolcimento"],
      link: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:2009-06-02;59", linkLabel: "Testo ufficiale" },
    { codice: "DM 26/06/2015", titolo: "Requisiti minimi degli edifici (Decreto Requisiti Minimi)", categoria: "Efficienza energetica",
      descrizione: "Requisiti minimi di prestazione energetica di edifici e impianti. All. 1 punto 2.3 c. 5: il condizionamento chimico dell'acqua è sempre obbligatorio negli impianti di climatizzazione invernale (con o senza ACS), con rinvio alla UNI 8065; l'addolcimento è obbligatorio oltre 100 kW di potenza al focolare con durezza totale oltre 15 °F.",
      parole: ["anticalcare", "acqua", "calcare", "durezza", "addolcimento", "condizionamento chimico", "trattamento acqua", "requisiti minimi", "UNI 8065"],
      link: "https://www.gazzettaufficiale.it/eli/id/2015/07/15/15A05198/sg", linkLabel: "Gazzetta Ufficiale" },
    { codice: "DM 28/10/2025", titolo: "Aggiornamento del Decreto Requisiti Minimi", categoria: "Efficienza energetica",
      descrizione: "Aggiorna il DM 26/06/2015 (in vigore dal 3/6/2026). Il condizionamento chimico resta obbligatorio sul circuito di riscaldamento se separato strutturalmente dalla rete ACS; il trattamento chimico dell'ACS non è più un obbligo autonomo e resta possibile solo se garantisce la potabilità ai punti d'uso (D.Lgs. 18/2023). Non ripropone la soglia 100 kW/15 °F: vale il rinvio alla UNI 8065:2019.",
      parole: ["anticalcare", "acqua", "durezza", "addolcimento", "condizionamento chimico", "trattamento acqua", "requisiti minimi", "UNI 8065", "potabilità"],
      link: "https://www.gazzettaufficiale.it/eli/id/2025/12/05/25A06487/sg", linkLabel: "Gazzetta Ufficiale" },
    { codice: "D.Lgs. 28/2011", titolo: "Fonti rinnovabili e obblighi di integrazione", categoria: "Efficienza energetica",
      descrizione: "Obblighi di integrazione delle fonti rinnovabili negli edifici nuovi e ristrutturati.",
      parole: ["rinnovabili", "solare", "obblighi", "impianti", "edifici"],
      link: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2011-03-03;28", linkLabel: "Testo ufficiale" },
    { codice: "D.Lgs. 102/2014", titolo: "Efficienza energetica e diagnosi energetiche", categoria: "Efficienza energetica",
      descrizione: "Promozione dell'efficienza energetica, diagnosi energetiche e obblighi per le imprese. Include (art. 9) misurazione e contabilizzazione dei consumi e, in edifici con impianto termico centralizzato, l'installazione di sistemi di termoregolazione e contabilizzazione del calore individuali (anche cronotermostati/controlli ambiente) quando i sotto-contatori non sono tecnicamente possibili o efficienti in termini di costi.",
      parole: ["efficienza", "diagnosi", "audit", "energia", "termoregolazione", "cronotermostato", "contabilizzazione calore", "art. 9", "impianto centralizzato"],
      link: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2014-07-04;102", linkLabel: "Testo ufficiale" },
    { codice: "DM 16/02/2016", titolo: "Conto Termico 2.0", categoria: "Efficienza energetica",
      descrizione: "Incentivi per la riqualificazione energetica degli edifici e la sostituzione di impianti di riscaldamento.",
      parole: ["conto termico", "incentivi", "bonus", "caldaia", "pompa di calore"],
      link: "https://www.google.com/search?q=DM+16+febbraio+2016+Conto+Termico+2.0+testo", linkLabel: "Cerca testo" },
    { codice: "Legge 296/2006", titolo: "Detrazioni fiscali per riqualificazione energetica (Ecobonus)", categoria: "Efficienza energetica",
      descrizione: "Detrazioni IRPEF per interventi di efficienza energetica, sostituzione di caldaie e schermature solari.",
      parole: ["ecobonus", "detrazione", "65%", "50%", "bonus caldaia"],
      link: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2006-12-27;296", linkLabel: "Testo ufficiale" },
    { codice: "UNI EN 14336", titolo: "Messa in servizio degli impianti di riscaldamento", categoria: "Progettazione",
      descrizione: "Procedure di collaudo, messa in servizio e bilanciamento degli impianti di riscaldamento ad acqua.",
      parole: ["collaudo", "messa in servizio", "impianto", "bilanciamento"],
      link: "https://store.uni.com/catalogsearch/result/?q=UNI%20EN%2014336", linkLabel: "Cerca norma UNI" },
    { codice: "D.Lgs. 81/08", titolo: "Tutela della salute e sicurezza nei luoghi di lavoro", categoria: "Sicurezza sul lavoro",
      descrizione: "Obblighi di sicurezza per gli interventi tecnici, valutazione dei rischi e dispositivi di protezione.",
      parole: ["sicurezza", "DVR", "tecnico", "rischio", "lavoro", "DPI"],
      link: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2008-04-09;81", linkLabel: "Testo ufficiale" }
  ];

  // Riassunti operativi delle normative (punti chiave, senza riprodurre il testo).
  const NORMATIVE_SUMMARY = {
    "DM 37/08": [
      "Installazione, trasformazione e manutenzione degli impianti termici e gas solo da imprese abilitate.",
      "Al termine dei lavori va rilasciata la dichiarazione di conformità con gli allegati obbligatori.",
      "Per impianti complessi o oltre soglia è richiesto il progetto firmato da un professionista abilitato.",
      "Il proprietario deve conservare la documentazione e far eseguire le verifiche periodiche."
    ],
    "DPR 74/2013": [
      "Istituisce il libretto di impianto per gli impianti di climatizzazione (riscaldamento, ACS, ventilazione).",
      "Il libretto raccoglie dati tecnici, interventi e controlli e va aggiornato dal tecnico manutentore.",
      "Il rapporto di controllo di efficienza energetica va redatto alle scadenze dell'Allegato II, che dipendono da tipo e potenza dell'impianto.",
      "Il libretto accompagna l'impianto e va consegnato al proprietario o all'occupante."
    ],
    "UNI 7129-1": [
      "Si applica agli impianti gas domestici alimentati da rete o GPL, fino a 35 kW.",
      "Regola adduzione gas, ventilazione e aerazione dei locali, scarico fumi e canne fumarie.",
      "Definisce materiali, distanze, prove di tenuta e messa in servizio.",
      "Include prescrizioni per installazione e manutenzione degli apparecchi."
    ],
    "UNI 7131": [
      "Riguarda gli impianti GPL domestici e assimilati, con bombole o serbatoi.",
      "Fissa requisiti per locali, ventilazione, distanze di sicurezza e riduttori di pressione.",
      "Richiede prove di tenuta e collaudo prima della messa in servizio.",
      "Prevede manutenzione periodica e controllo delle perdite."
    ],
    "UNI 11528": [
      "Si applica agli impianti gas con portata termica superiore a 35 kW (centralizzati, commerciali, industriali).",
      "Definisce requisiti di progetto, ventilazione, canne fumarie e apparecchi.",
      "Progettazione e direzione lavori devono essere affidate a un professionista abilitato.",
      "Richiede verifiche e manutenzione periodica documentata."
    ],
    "UNI 10738": [
      "Regola la verifica degli impianti gas esistenti, anche dopo interventi o manutenzioni.",
      "Controlla tenuta, ventilazione, scarico fumi e corretta installazione degli apparecchi.",
      "Definisce l'esito della verifica e gli interventi necessari in caso di anomalie.",
      "È utile per la messa in sicurezza e la manutenzione programmata."
    ],
    "UNI 8065": [
      "Tratta il trattamento dell'acqua di riempimento e reintegro negli impianti termici.",
      "Serve a prevenire calcare, corrosione, muffe e batteri.",
      "Per l'ACS l'addolcitore è obbligatorio da 25 °F di durezza; sotto quella soglia può bastare un dosatore di polifosfati.",
      "Definisce requisiti per filtri, addolcitori, dosaggi e controllo qualità dell'acqua.",
      "Migliora efficienza e durata di scambiatori, caldaie e circuiti."
    ],
    "UNI 8364": [
      "Riguarda la manutenzione degli impianti di riscaldamento e dei generatori di calore.",
      "Definisce attività e frequenze dei controlli.",
      "Include verifiche di sicurezza, rendimento e pulizia.",
      "Supporta la compilazione del libretto di impianto e dei rapporti tecnici."
    ],
    "UNI EN 15502-1": [
      "Norma armonizzata per le caldaie a gas.",
      "Fissa requisiti generali di sicurezza, costruzione, materiali e prove.",
      "È la base per la marcatura CE e la dichiarazione di conformità.",
      "Copre anche dispositivi di sicurezza e controllo della combustione."
    ],
    "UNI EN 15502-2-1": [
      "Requisiti specifici per caldaie a gas di tipo B (camera aperta) e C (camera stagna).",
      "Si applica a caldaie tradizionali e a condensazione.",
      "Copre prove di combustione, tenuta, scarico fumi e sicurezza.",
      "Integra i requisiti generali della parte 1."
    ],
    "UNI EN 13203-1": [
      "Valuta le prestazioni di produzione di acqua calda sanitaria degli apparecchi a gas.",
      "Definisce profili di prelievo e criteri di comfort.",
      "Confronta portata e temperature dell'acqua erogata.",
      "Aiuta a scegliere la caldaia in base alle esigenze dell'utenza."
    ],
    "UNI EN 13203-2": [
      "Valuta il consumo energetico per la produzione di ACS degli apparecchi a gas.",
      "Usa profili di prelievo per stimare energia e rendimento.",
      "Serve per l'etichetta energetica e il confronto tra modelli.",
      "Considera anche perdite e consumi in stand-by."
    ],
    "UNI/TS 11300-1": [
      "Calcola il fabbisogno termico degli edifici per riscaldamento e raffrescamento.",
      "Considera dispersioni, apporti interni e apporti solari.",
      "È una base per l'APE e per il dimensionamento degli impianti.",
      "Si integra con le altre parti della serie UNI/TS 11300."
    ],
    "UNI/TS 11300-2": [
      "Calcola rendimenti e consumi degli impianti di riscaldamento, ACS e ventilazione.",
      "Considera generatori, distribuzione, emissione e regolazione.",
      "Serve per l'APE e per le diagnosi energetiche.",
      "Permette di valutare l'effetto di interventi di efficienza."
    ],
    "UNI EN 12831": [
      "Calcola il carico termico di progetto degli edifici.",
      "Determina la potenza necessaria per il riscaldamento.",
      "Considera trasmittanze, ventilazione e temperature di progetto.",
      "È la base per dimensionare caldaie, radiatori e tubazioni."
    ],
    "Legge 10/91": [
      "Fissa obblighi di progettazione energetica per edifici e impianti.",
      "Richiede la relazione tecnica e il rispetto dei requisiti di risparmio energetico.",
      "Si applica a nuovi edifici e ristrutturazioni rilevanti.",
      "Va coordinata con D.Lgs. 192/2005 e DPR 59/2009."
    ],
    "D.Lgs. 192/2005": [
      "Recepisce la direttiva europea sulla prestazione energetica degli edifici.",
      "Introduce l'APE e i requisiti minimi di prestazione.",
      "Regola involucro, impianti e integrazione delle rinnovabili.",
      "È stato aggiornato nel tempo da diversi decreti attuativi."
    ],
    "DPR 59/2009": [
      "Attua il D.Lgs. 192/2005 per edifici nuovi e ristrutturati.",
      "Fissa requisiti minimi di prestazione e rendimento degli impianti.",
      "Art. 4 c. 14: per i nuovi impianti e le sostituzioni sotto i 350 kW prescrive il trattamento dell'acqua — condizionamento chimico fino a 100 kW, addolcimento tra 100 e 350 kW.",
      "Soglie di durezza: 25 °F senza ACS, 15 °F con produzione di ACS.",
      "È collegato all'APE e alla relazione tecnica."
    ],
    "DM 26/06/2015": [
      "Aggiorna i requisiti minimi di prestazione energetica di edifici e impianti (Decreto Requisiti Minimi).",
      "All. 1 punto 2.3 c. 5: il condizionamento chimico dell'acqua è sempre obbligatorio negli impianti di climatizzazione invernale, con o senza ACS.",
      "L'addolcimento è obbligatorio oltre 100 kW di potenza al focolare con durezza totale oltre 15 °F.",
      "Rinvia alla norma tecnica UNI 8065 per i criteri di trattamento."
    ],
    "DM 28/10/2025": [
      "Aggiorna il DM 26/06/2015 sui requisiti minimi; in vigore dal 3 giugno 2026.",
      "Il condizionamento chimico resta obbligatorio sul circuito di riscaldamento, se separato strutturalmente dalla rete ACS.",
      "Il trattamento chimico dell'ACS non è più un obbligo autonomo: resta possibile solo se garantisce la potabilità ai punti d'uso (D.Lgs. 18/2023).",
      "Non ripropone la soglia 100 kW/15 °F: vale il rinvio alla UNI 8065:2019, con addolcitore obbligatorio per l'ACS da 25 °F."
    ],
    "D.Lgs. 28/2011": [
      "Promuove l'uso delle fonti rinnovabili.",
      "Prevede obblighi di integrazione per nuovi edifici e ristrutturazioni.",
      "Definisce criteri per solare termico, pompe di calore e biomasse.",
      "Stabilisce deroghe e sanzioni."
    ],
    "D.Lgs. 102/2014": [
      "Recepisce la direttiva europea sull'efficienza energetica (entrata in vigore: 19 luglio 2014).",
      "Prevede diagnosi energetiche obbligatorie per le grandi imprese ogni 4 anni.",
      "Promuove interventi di efficienza e contabilizzazione dei consumi.",
      "Art. 9: disciplina misurazione e fatturazione; in condomini ed edifici polifunzionali con fonte di riscaldamento/raffreddamento centralizzata prevede, ove tecnicamente possibile ed efficiente, la contabilizzazione e, quando i sotto-contatori non sono tecnicamente possibili o efficienti/proporzionati, l'installazione di sistemi di termoregolazione e contabilizzazione del calore individuali (es. regolazione/cronotermostato ambiente).",
      "Istituisce meccanismi di incentivazione."
    ],
    "DM 16/02/2016": [
      "Istituisce il Conto Termico 2.0.",
      "Incentiva la riqualificazione energetica e le rinnovabili termiche.",
      "Prevede contributi per sostituzione caldaie, pompe di calore e solare.",
      "La domanda si presenta tramite il portale GSE."
    ],
    "Legge 296/2006": [
      "Introduce le detrazioni fiscali per la riqualificazione energetica (Ecobonus).",
      "Percentuali e massimali variano per tipo di intervento (50%, 65%).",
      "La detrazione è ripartita in 10 quote annuali.",
      "Richiede requisiti tecnici e documentazione specifica."
    ],
    "UNI EN 14336": [
      "Riguarda la messa in servizio degli impianti di riscaldamento ad acqua.",
      "Definisce procedure di collaudo, lavaggio, riempimento e bilanciamento.",
      "Verifica sicurezza e funzionalità dell'impianto.",
      "Prevede la documentazione finale per il committente."
    ],
    "D.Lgs. 81/08": [
      "Tutela la salute e la sicurezza nei luoghi di lavoro.",
      "Prevede valutazione dei rischi, DVR e formazione.",
      "Impone dispositivi di protezione e procedure per i lavori sugli impianti.",
      "Stabilisce sanzioni in caso di inosservanza."
    ]
  };

  const NORMATIVE_DATES = {
    "DM 37/08": "22 gennaio 2008",
    "DPR 74/2013": "16 aprile 2013",
    "UNI 7129-1": "edizione 2015",
    "UNI 7131": "edizione 2023",
    "UNI 11528": "edizione 2014",
    "UNI 10738": "edizione 2012",
    "UNI 8065": "edizione 2019",
    "UNI 8364": "edizione 2007 (UNI 8364-3)",
    "UNI EN 15502-1": "edizione 2022",
    "UNI EN 15502-2-1": "edizione 2024",
    "UNI EN 13203-1": "edizione 2015",
    "UNI EN 13203-2": "edizione 2022",
    "UNI/TS 11300-1": "edizione 2014",
    "UNI/TS 11300-2": "edizione 2019",
    "UNI EN 12831": "edizione 2018",
    "Legge 10/91": "9 gennaio 1991",
    "D.Lgs. 192/2005": "19 agosto 2005",
    "DPR 59/2009": "2 giugno 2009",
    "DM 26/06/2015": "26 giugno 2015",
    "DM 28/10/2025": "28 ottobre 2025",
    "D.Lgs. 28/2011": "3 marzo 2011",
    "D.Lgs. 102/2014": "4 luglio 2014",
    "DM 16/02/2016": "16 febbraio 2016",
    "Legge 296/2006": "27 dicembre 2006",
    "UNI EN 14336": "edizione 2025",
    "D.Lgs. 81/08": "9 aprile 2008"
  };

  const NORMATIVE_INFORCE = {
    "DM 37/08": "dal 27 marzo 2008",
    "DPR 74/2013": "dal 12 luglio 2013",
    "UNI 7129-1": "dal 1° dicembre 2015",
    "UNI 7131": "dal 27 luglio 2023",
    "UNI 11528": "dal 20 febbraio 2014",
    "UNI 10738": "dal 20 settembre 2012",
    "UNI 8065": "dal 18 luglio 2019",
    "UNI 8364": "dal 24 maggio 2007 (UNI 8364-3)",
    "UNI EN 15502-1": "dal 13 gennaio 2022",
    "UNI EN 15502-2-1": "dal 25 gennaio 2024",
    "UNI EN 13203-1": "dal 22 ottobre 2015",
    "UNI EN 13203-2": "dal 4 novembre 2022",
    "UNI/TS 11300-1": "dal 2 ottobre 2014",
    "UNI/TS 11300-2": "dal 7 febbraio 2019",
    "UNI EN 12831": "dall'8 marzo 2018",
    "Legge 10/91": "dal 31 gennaio 1991",
    "D.Lgs. 192/2005": "dall'8 ottobre 2005",
    "DPR 59/2009": "dal 25 giugno 2009",
    "DM 26/06/2015": "dal 1° ottobre 2015",
    "DM 28/10/2025": "dal 3 giugno 2026",
    "D.Lgs. 28/2011": "dal 29 marzo 2011",
    "D.Lgs. 102/2014": "dal 19 luglio 2014",
    "DM 16/02/2016": "dal 31 maggio 2016",
    "Legge 296/2006": "dal 1° gennaio 2007",
    "UNI EN 14336": "dal 24 luglio 2025",
    "D.Lgs. 81/08": "dal 15 maggio 2008"
  };

  normative.forEach(function (n) {
    n.riassunto = NORMATIVE_SUMMARY[n.codice] || [];
    n.data = NORMATIVE_DATES[n.codice] || "";
    n.inVigore = NORMATIVE_INFORCE[n.codice] || "";
  });

  // Codici aggiuntivi verificati sulla documentazione ufficiale dei costruttori.
  // Chiave: nome marca. Vengono uniti ai codici già presenti, senza duplicati.
  var EXTRA_CODES = {
  "ELM Leblanc": [
    {
      "codice": "A7",
      "descrizione": "Sensore NTC di temperatura dell'acqua calda sanitaria difettoso (GVM)",
      "causa": "Sonda di temperatura ACS o cavo di collegamento interrotto o in cortocircuito",
      "soluzione": "Verificare che sonda e cavo non presentino interruzione o cortocircuito; sostituirli se necessario",
      "gravita": 2,
      "modelli": [
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "A8",
      "descrizione": "Manca il collegamento elettrico con il modulo/i a sistema BUS",
      "causa": "Cablaggio di collegamento BUS interrotto o non corretto",
      "soluzione": "Verificare il cablaggio di collegamento BUS",
      "gravita": 2,
      "modelli": [
        "GVS C 14-3C",
        "GVS C 22-3C",
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "Ad",
      "descrizione": "Sonda NTC 1 del bollitore ad accumulo interrotta o in cortocircuito",
      "causa": "Sonda NTC del bollitore o relativo cablaggio difettoso",
      "soluzione": "Verificare il funzionamento della NTC 1 e il suo cablaggio elettrico; sostituirla se necessaria",
      "gravita": 2,
      "modelli": [
        "GVS C 14-3C",
        "GVS C 22-3C",
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "b1",
      "descrizione": "Chiave di codifica non riconosciuta dall'elettronica",
      "causa": "Chiave di codifica inserita in modo errato o con valore in ohm non corretto",
      "soluzione": "Verificare l'esatto inserimento della chiave di codifica e il suo valore in ohm; eventualmente sostituirla",
      "gravita": 2,
      "modelli": [
        "GVS C 14-3C",
        "GVS C 22-3C",
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "b2",
      "descrizione": "Errore dati interno",
      "causa": "Errore interno della scheda elettronica",
      "soluzione": "Consultare il manuale e.l.m. leblanc di ricerca guasti e diagnosi anomalie; ripristinare le impostazioni di base della centralina",
      "gravita": 3,
      "modelli": [
        "GVS C 14-3C",
        "GVS C 22-3C",
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "C6",
      "descrizione": "Il ventilatore è fermo",
      "causa": "Ventilatore bloccato o guasto, connettore o cablaggio difettoso",
      "soluzione": "Verificare il ventilatore, il connettore e il cablaggio; sostituirli se necessario",
      "gravita": 3,
      "modelli": [
        "GVS C 14-3C",
        "GVS C 22-3C",
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "CC",
      "descrizione": "Sensore della temperatura esterna interrotto o non riconosciuto dall'elettronica",
      "causa": "Sensore esterno, cablaggio o modulo BUS difettoso",
      "soluzione": "Verificare il cablaggio, il sensore e il modulo BUS; sostituirli se necessario",
      "gravita": 2,
      "modelli": [
        "GVS C 14-3C",
        "GVS C 22-3C",
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "d3",
      "descrizione": "Il controllo esterno si è attivato (dispositivo TB1)",
      "causa": "Dispositivo di controllo della temperatura TB1 intervenuto, ponte 8-9 o ponte PR-P0 mancante",
      "soluzione": "Verificare il dispositivo TB1 e la presenza dei ponti 8-9 e PR-P0; ripristinare il collegamento",
      "gravita": 2,
      "modelli": [
        "GVS C 14-3C",
        "GVS C 22-3C",
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "E2",
      "descrizione": "Sensore NTC di temperatura mandata riscaldamento difettoso",
      "causa": "Sensore di temperatura o cavo di collegamento difettoso",
      "soluzione": "Verificare e sostituire se necessario il sensore di temperatura e il cavo di collegamento",
      "gravita": 2,
      "modelli": [
        "GVS C 14-3C",
        "GVS C 22-3C",
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "E9",
      "descrizione": "Intervento del limitatore di temperatura",
      "causa": "Pressione di esercizio insufficiente, circolatore non funzionante, aria nell'impianto, fusibile del circuito stampato o scambiatore lato acqua ostruito",
      "soluzione": "Verificare pressione di esercizio, limitatore di temperatura, funzionamento del circolatore e fusibile sul circuito stampato; sfiatare l'apparecchio e controllare lo scambiatore lato acqua",
      "gravita": 3,
      "modelli": [
        "GVS C 14-3C",
        "GVS C 22-3C",
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "EA",
      "descrizione": "Fiamma non riconosciuta (manca ionizzazione)",
      "causa": "Assenza di gas, elettrodi di accensione o ionizzazione o relativi cavi difettosi, scarico fumi non corretto",
      "soluzione": "Verificare la presenza di gas, gli elettrodi di accensione e ionizzazione e i relativi cavi, controllare le tubazioni di scarico fumi; eseguire il reset",
      "gravita": 3,
      "modelli": [
        "GVS C 14-3C",
        "GVS C 22-3C",
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "F0",
      "descrizione": "Disfunzione presso il circuito stampato",
      "causa": "Contatti elettrici o cavi di accensione instabili, rapporto aria/gas non corretto o scheda guasta",
      "soluzione": "Controllare la stabilità dei contatti elettrici e dei cavi di accensione; sostituire il circuito stampato se necessario; controllare il rapporto aria/gas",
      "gravita": 3,
      "modelli": [
        "GVS C 14-3C",
        "GVS C 22-3C",
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "F7",
      "descrizione": "Corrente di ionizzazione errata",
      "causa": "Elettrodo di ionizzazione sporco o difettoso, cablaggio difettoso o umidità nella centralina Heatronic",
      "soluzione": "Controllare lo stato dell'elettrodo di ionizzazione e il relativo cablaggio; verificare che non vi siano tracce di umidità nel cablaggio e nella centralina",
      "gravita": 3,
      "modelli": [
        "GVS C 14-3C",
        "GVS C 22-3C",
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "FA",
      "descrizione": "Presenza della corrente di ionizzazione anche allo spegnimento del bruciatore",
      "causa": "Gruppo gas che non chiude, sifone di scarico condensa ostruito, elettrodi o condotto fumi non corretti",
      "soluzione": "Verificare il gruppo del gas; pulire il sifone interno di scarico condensa e gli elettrodi; controllare il condotto dei prodotti della combustione",
      "gravita": 3,
      "modelli": [
        "GVS C 14-3C",
        "GVS C 22-3C",
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "Fd",
      "descrizione": "Tasto di sblocco reset premuto erroneamente",
      "causa": "Reset premuto senza che l'apparecchio presentasse una disfunzione",
      "soluzione": "Premere nuovamente il tasto di sblocco reset",
      "gravita": 1,
      "modelli": [
        "GVS C 14-3C",
        "GVS C 22-3C",
        "GVM C 24-3C",
        "GVM C 28-3C"
      ],
      "fonte": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf"
    },
    {
      "codice": "A5",
      "descrizione": "Sensore temperatura NTC 2 del serbatoio, difettoso",
      "causa": "Rottura o cortocircuito del sensore o del cavo di collegamento",
      "soluzione": "Controllare rotture o cortocircuiti del sensore della temperatura e del cavo di collegamento, eventualmente sostituirli",
      "gravita": 2,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "d1",
      "descrizione": "Sonda della temperatura di ritorno difettosa",
      "causa": "NTC di ritorno o cablaggio elettrico difettosi",
      "soluzione": "Verificare la funzionalità della NTC e controllare il cablaggio elettrico",
      "gravita": 2,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "d5",
      "descrizione": "Sonda NTC del separatore idraulico interrotta o in corto circuito",
      "causa": "NTC del separatore difettosa, doppia sonda collegata o configurazione non corretta",
      "soluzione": "Verificare la funzionalità della NTC e il cablaggio; rimuovere l'eventuale seconda sonda; ripristinare Heatronic 3 sulle impostazioni di base e ripetere la configurazione del sistema",
      "gravita": 2,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "F1",
      "descrizione": "Errore dati interno",
      "causa": "Dati dell'elettronica corrotti o incoerenti",
      "soluzione": "Ripristinare Heatronic 3 all'impostazione di base con la funzione di servizio 8.E",
      "gravita": 3,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "E9",
      "descrizione": "Intervento del limitatore di temperatura",
      "causa": "Pressione d'esercizio insufficiente, circolatore non funzionante, aria nell'impianto, fusibile del circuito stampato o scambiatore lato acqua ostruito",
      "soluzione": "Controllare limitatori di temperatura dello scambiatore primario e dei fumi, pressione d'esercizio, circolatore e fusibile; sfiatare l'apparecchio e controllare lo scambiatore primario",
      "gravita": 3,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "EA",
      "descrizione": "Fiamma non riconosciuta (manca ionizzazione)",
      "causa": "Gas chiuso o pressione errata, elettrodi o cavi difettosi, rapporto gas/aria non corretto, sifone condensa o scambiatore sporchi",
      "soluzione": "Controllare rubinetto e pressione gas, elettrodi e cavi, sistema aspirazione/scarico e rapporto gas/aria; pulire sifone condensa e scambiatore primario; controllare la valvola gas",
      "gravita": 3,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "F0",
      "descrizione": "Disfunzione presso il circuito stampato",
      "causa": "Contatti elettrici o cavi di accensione instabili, rapporto aria/gas non corretto o scheda guasta",
      "soluzione": "Premere il tasto reset per 3 secondi; controllare gli elettrodi di accensione e il cablaggio; controllare il rapporto gas/aria; sostituire il circuito stampato se necessario",
      "gravita": 3,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "E2",
      "descrizione": "Sensore NTC di temperatura mandata riscaldamento difettoso",
      "causa": "NTC di mandata o cablaggio elettrico difettosi",
      "soluzione": "Verificare la funzionalità della NTC e controllare il cablaggio elettrico",
      "gravita": 2,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "C6",
      "descrizione": "Il ventilatore è fermo",
      "causa": "Ventilatore, connettore o cablaggio difettosi",
      "soluzione": "Verificare il ventilatore, il suo connettore ed il cablaggio, se necessario sostituirli",
      "gravita": 3,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "F7",
      "descrizione": "Corrente di ionizzazione errata",
      "causa": "Elettrodo di ionizzazione sporco o difettoso, cablaggio difettoso o umidità nella centralina Heatronic",
      "soluzione": "Controllare gli elettrodi e il cablaggio; controllare il sistema di aspirazione/scarico; verificare che non vi sia umidità sul circuito stampato",
      "gravita": 3,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "FA",
      "descrizione": "Presenza della corrente di ionizzazione anche allo spegnimento del bruciatore",
      "causa": "Gruppo gas che non chiude, sifone di scarico condensa ostruito, elettrodi o condotto fumi non corretti",
      "soluzione": "Verificare il gruppo del gas; pulire il sifone interno di scarico condensa e gli elettrodi; controllare il condotto dei prodotti della combustione",
      "gravita": 3,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "Fd",
      "descrizione": "Tasto di sblocco reset premuto erroneamente",
      "causa": "Reset premuto senza che l'apparecchio presentasse una disfunzione",
      "soluzione": "Premere nuovamente il tasto di sblocco reset",
      "gravita": 1,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "Ad",
      "descrizione": "Sensore temperatura NTC 1 del serbatoio, difettoso",
      "causa": "Rottura o cortocircuito del sensore o del cavo di collegamento",
      "soluzione": "Controllare rotture o cortocircuiti del sensore della temperatura e del cavo di collegamento, eventualmente sostituirli",
      "gravita": 2,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "b1",
      "descrizione": "Chiave di codifica non riconosciuta dall'elettronica",
      "causa": "Chiave di codifica inserita in modo errato o difettosa",
      "soluzione": "Inserire correttamente la chiave di codifica, eventualmente sostituirla",
      "gravita": 2,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "b2",
      "descrizione": "Errore dati interno",
      "causa": "Dati dell'elettronica corrotti o incoerenti",
      "soluzione": "Ripristinare Heatronic 3 all'impostazione di base con la funzione di servizio 8.E",
      "gravita": 3,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "CC",
      "descrizione": "Sensore della temperatura esterna interrotto o non riconosciuto",
      "causa": "Cablaggio, sensore o modulo BUS difettosi",
      "soluzione": "Verificare il cablaggio, il sensore ed il modulo BUS, se necessario sostituirli; collegare correttamente la sonda sui morsetti A e F",
      "gravita": 2,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "d3",
      "descrizione": "Termostato di sicurezza TB1 difettoso o controllo esterno attivato",
      "causa": "Termostato di sicurezza in blocco, controllo esterno TB1 attivato o ponticello mancante",
      "soluzione": "Verificare la funzionalità del termostato e il cablaggio; controllare il ponticello 8-9 o PR-P0; riarmare il termostato di sicurezza",
      "gravita": 3,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "A7",
      "descrizione": "Sensore NTC di temperatura dell'acqua calda sanitaria difettoso",
      "causa": "Rottura o cortocircuito del sensore o del cavo di collegamento",
      "soluzione": "Controllare rotture o cortocircuiti del sensore della temperatura e del cavo di collegamento, eventualmente sostituirli",
      "gravita": 2,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "A8",
      "descrizione": "Manca il collegamento elettrico con il/i modulo/i a sistema BUS",
      "causa": "Cablaggio di collegamento BUS interrotto o non corretto",
      "soluzione": "Verificare il cablaggio di collegamento BUS",
      "gravita": 2,
      "modelli": [
        "Stellis SVB C 26",
        "Stellis SVB C 22/75 S",
        "Stellis SVB C 30"
      ],
      "fonte": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817"
    },
    {
      "codice": "E9",
      "descrizione": "Il limitatore di temperatura o il dispositivo di controllo dello stato della fiamma del bruciatore è intervenuto",
      "causa": "Sovratemperatura o anomalia del controllo di fiamma",
      "soluzione": "Riavviare l'apparecchio dopo 10 minuti; se il problema persiste contattare un tecnico qualificato",
      "gravita": 3,
      "modelli": [
        "Ondéa Hydropower LC 9"
      ],
      "fonte": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720870424"
    },
    {
      "codice": "EA",
      "descrizione": "Fiamma non rilevata",
      "causa": "Pressione di alimentazione del gas insufficiente, collegamento alla rete assente, elettrodi di accensione o di controllo difettosi",
      "soluzione": "Controllare la pressione del gas, il collegamento alla rete elettrica, l'elettrodo di accensione e l'elettrodo di controllo",
      "gravita": 3,
      "modelli": [
        "Ondéa Hydropower LC 9"
      ],
      "fonte": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720870424"
    },
    {
      "codice": "F0",
      "descrizione": "L'apparecchio è stato collegato alla rete elettrica con il rubinetto dell'acqua aperto",
      "causa": "Accensione con rubinetto dell'acqua aperto",
      "soluzione": "Chiudere e riaprire il rubinetto dell'acqua; se il problema persiste contattare un tecnico qualificato",
      "gravita": 2,
      "modelli": [
        "Ondéa Hydropower LC 9"
      ],
      "fonte": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720870424"
    },
    {
      "codice": "F7",
      "descrizione": "Fiamma rilevata con alimentazione elettrica interrotta",
      "causa": "Cavi o elettrodi difettosi, condotto fumi o circuito stampato non corretti",
      "soluzione": "Controllare cavi ed elettrodi; controllare il condotto di evacuazione dei fumi e il circuito stampato",
      "gravita": 3,
      "modelli": [
        "Ondéa Hydropower LC 9"
      ],
      "fonte": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720870424"
    },
    {
      "codice": "A4",
      "descrizione": "Dispositivo di controllo anti-trabocco attivato",
      "causa": "Scarico fumi ostruito o sporcizia nell'alimentazione aria",
      "soluzione": "Controllare l'evacuazione fumi; rimuovere sporco o cause di ostruzione; riarmare l'apparecchio dopo 10 minuti; se persiste contattare un tecnico qualificato",
      "gravita": 3,
      "modelli": [
        "Ondéa Hydropower LC 9"
      ],
      "fonte": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720870424"
    },
    {
      "codice": "AE",
      "descrizione": "Funzionamento continuo troppo lungo (circa 40 minuti)",
      "causa": "Uso prolungato senza interruzione",
      "soluzione": "Chiudere e riaprire il rubinetto dell'acqua",
      "gravita": 1,
      "modelli": [
        "Ondéa Hydropower LC 9"
      ],
      "fonte": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720870424"
    },
    {
      "codice": "E0",
      "descrizione": "Guasto interno sull'unità di accensione",
      "causa": "Difetto elettronico dell'unità di accensione",
      "soluzione": "Spegnere e riaccendere l'apparecchio; se il problema persiste contattare un tecnico qualificato",
      "gravita": 3,
      "modelli": [
        "Ondéa Hydropower LC 9"
      ],
      "fonte": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720870424"
    },
    {
      "codice": "E1",
      "descrizione": "La sonda di temperatura ACS segnala surriscaldamento",
      "causa": "Surriscaldamento dell'acqua in uscita",
      "soluzione": "Spegnere e riaccendere l'apparecchio; se il problema persiste contattare un tecnico qualificato",
      "gravita": 3,
      "modelli": [
        "Ondéa Hydropower LC 9"
      ],
      "fonte": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720870424"
    },
    {
      "codice": "E4",
      "descrizione": "Dispositivo di controllo camera combustione attivato",
      "causa": "Scarico fumi ostruito o sporcizia nell'alimentazione",
      "soluzione": "Controllare l'evacuazione fumi; rimuovere sporco o cause di ostruzione; riarmare l'apparecchio dopo 10 minuti; se persiste contattare un tecnico qualificato",
      "gravita": 3,
      "modelli": [
        "Ondéa Hydropower LC 9"
      ],
      "fonte": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720870424"
    },
    {
      "codice": "E7",
      "descrizione": "Guasto interno",
      "causa": "Difetto elettronico interno",
      "soluzione": "Chiudere e riaprire il rubinetto dell'acqua; se il problema persiste contattare un tecnico qualificato",
      "gravita": 3,
      "modelli": [
        "Ondéa Hydropower LC 9"
      ],
      "fonte": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720870424"
    },
    {
      "codice": "A7",
      "descrizione": "Sonda di temperatura dell'acqua calda sanitaria difettosa",
      "causa": "Sonda di temperatura o collegamenti difettosi",
      "soluzione": "Controllare le sonde di temperatura e i relativi collegamenti",
      "gravita": 2,
      "modelli": [
        "Ondéa Hydropower LC 9"
      ],
      "fonte": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720870424"
    }
  ],
  "Junkers": [
    {
      "codice": "A7",
      "descrizione": "Sonda di temperatura acqua calda difettosa (ZWB)",
      "causa": "Sonda di temperatura ACS o cavo di collegamento interrotto o in cortocircuito; chiave di codifica errata",
      "soluzione": "Controllare rotture o cortocircuiti della sonda e del cavo; inserire correttamente o sostituire la chiave di codifica",
      "gravita": 2,
      "modelli": [
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    },
    {
      "codice": "A8",
      "descrizione": "Comunicazione interrotta",
      "causa": "Cavo di collegamento BUS al termoregolatore ambiente difettoso o termoregolatore guasto",
      "soluzione": "Controllare il cavo BUS al termoregolatore ambiente e sostituirlo se necessario; controllare o sostituire il termoregolatore",
      "gravita": 2,
      "modelli": [
        "Cerapur ZSB 14-3 A",
        "Cerapur ZSB 22-3 A",
        "Cerapur ZSB 28-3 A",
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    },
    {
      "codice": "Ad",
      "descrizione": "Sonda temperatura bollitore non riconosciuta",
      "causa": "Sonda di temperatura del bollitore staccata o difettosa, rilevata come utenza BUS",
      "soluzione": "Controllare la sonda e il cavo di collegamento, sostituirli se necessario; azzerare Heatronic alle impostazioni di base e ripetere la configurazione",
      "gravita": 2,
      "modelli": [
        "Cerapur ZSB 14-3 A",
        "Cerapur ZSB 22-3 A",
        "Cerapur ZSB 28-3 A",
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    },
    {
      "codice": "b1",
      "descrizione": "Chiave di codifica non riconosciuta",
      "causa": "Chiave di codifica inserita in modo errato o difettosa",
      "soluzione": "Inserire correttamente la chiave di codifica, eventualmente sostituirla",
      "gravita": 2,
      "modelli": [
        "Cerapur ZSB 14-3 A",
        "Cerapur ZSB 22-3 A",
        "Cerapur ZSB 28-3 A",
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    },
    {
      "codice": "C6",
      "descrizione": "Il ventilatore non gira",
      "causa": "Ventilatore bloccato o guasto, cavo con connettore difettoso",
      "soluzione": "Controllare il cavo del ventilatore con connettore e il ventilatore; sostituirli se necessario",
      "gravita": 3,
      "modelli": [
        "Cerapur ZSB 14-3 A",
        "Cerapur ZSB 22-3 A",
        "Cerapur ZSB 28-3 A",
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    },
    {
      "codice": "CC",
      "descrizione": "Sensore temperatura esterna non rilevato",
      "causa": "Rottura del sensore di temperatura esterna o del cavo di collegamento, o collegamento ai morsetti A e F non corretto",
      "soluzione": "Controllare sensore e cavo, sostituirli se necessario; collegare correttamente la sonda esterna sui morsetti A e F",
      "gravita": 2,
      "modelli": [
        "Cerapur ZSB 14-3 A",
        "Cerapur ZSB 22-3 A",
        "Cerapur ZSB 28-3 A",
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    },
    {
      "codice": "d3",
      "descrizione": "Termostato di sicurezza esterno bloccato",
      "causa": "Contatto del termostato TB1 aperto, ponte 8-9 o ponte PR-P0 mancante, termostato o cavo in cortocircuito",
      "soluzione": "Controllare rotture o cortocircuiti del termostato e del cavo; verificare i ponti 8-9 e PR-P0; riarmare il termostato di sicurezza esterno",
      "gravita": 2,
      "modelli": [
        "Cerapur ZSB 14-3 A",
        "Cerapur ZSB 22-3 A",
        "Cerapur ZSB 28-3 A",
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    },
    {
      "codice": "d5",
      "descrizione": "Sonda temperatura mandata esterna difettosa (compensatore idraulico)",
      "causa": "Sonda o cavo di collegamento in cortocircuito o interrotto, oppure sonda rilevata come utenza BUS e poi staccata",
      "soluzione": "Controllare sonda e cavo e sostituirli se necessario; verificare che sia collegata una sola sonda; azzerare Heatronic alle impostazioni di base",
      "gravita": 2,
      "modelli": [
        "Cerapur ZSB 14-3 A",
        "Cerapur ZSB 22-3 A",
        "Cerapur ZSB 28-3 A",
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    },
    {
      "codice": "E2",
      "descrizione": "Sonda NTC di mandata difettosa",
      "causa": "Sonda di temperatura o cavo di collegamento interrotto o in cortocircuito",
      "soluzione": "Controllare rotture o cortocircuiti della sonda di temperatura e del cavo di collegamento; sostituirli se necessario",
      "gravita": 2,
      "modelli": [
        "Cerapur ZSB 14-3 A",
        "Cerapur ZSB 22-3 A",
        "Cerapur ZSB 28-3 A",
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    },
    {
      "codice": "E9",
      "descrizione": "Intervento del limitatore di temperatura sullo scambiatore primario o del limitatore di temperatura gas combusti",
      "causa": "Sovratemperatura per pressione d'esercizio insufficiente, circolatore non funzionante, aria nell'impianto, fusibile scheda o scambiatore lato acqua ostruito",
      "soluzione": "Controllare limitatori e cablaggi, pressione d'esercizio, funzionamento del circolatore e fusibili sul circuito stampato; sfiatare l'apparecchio e controllare lo scambiatore primario lato acqua",
      "gravita": 3,
      "modelli": [
        "Cerapur ZSB 14-3 A",
        "Cerapur ZSB 22-3 A",
        "Cerapur ZSB 28-3 A",
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    },
    {
      "codice": "EA",
      "descrizione": "La fiamma non viene rilevata",
      "causa": "Rubinetto del gas chiuso, pressione di flusso gas errata, elettrodi o cavi difettosi, scarico fumi ostruito, rapporto gas/aria errato, valvola gas guasta",
      "soluzione": "Controllare collegamento di terra, apertura rubinetto gas e pressione di flusso; verificare elettrodi e cavi, sistema di aspirazione/scarico, rapporto gas/aria e valvola gas; pulire sifone condensa e scambiatore primario; reset",
      "gravita": 3,
      "modelli": [
        "Cerapur ZSB 14-3 A",
        "Cerapur ZSB 22-3 A",
        "Cerapur ZSB 28-3 A",
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    },
    {
      "codice": "F0",
      "descrizione": "Errore interno",
      "causa": "Elettrodi di accensione o cablaggio difettosi, rapporto gas/aria errato o circuito stampato guasto",
      "soluzione": "Premere il tasto reset per 3 secondi e rilasciarlo per riavviare l'apparecchio; controllare elettrodi e cablaggio, rapporto gas/aria e sostituire il circuito stampato se necessario",
      "gravita": 3,
      "modelli": [
        "Cerapur ZSB 14-3 A",
        "Cerapur ZSB 22-3 A",
        "Cerapur ZSB 28-3 A",
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    },
    {
      "codice": "F7",
      "descrizione": "Fiamma rilevata sebbene il bruciatore sia spento",
      "causa": "Elettrodi sporchi, umidità sul circuito stampato, sistema di aspirazione/scarico non corretto",
      "soluzione": "Controllare e sostituire gli elettrodi; verificare e pulire il sistema di aspirazione/scarico; asciugare l'eventuale umidità sul circuito stampato",
      "gravita": 3,
      "modelli": [
        "Cerapur ZSB 14-3 A",
        "Cerapur ZSB 22-3 A",
        "Cerapur ZSB 28-3 A",
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    },
    {
      "codice": "FA",
      "descrizione": "Fiamma rilevata sebbene il gruppo gas sia chiuso",
      "causa": "Gruppo gas che non chiude, sifone condensa interno ostruito, elettrodi o condotto fumi non corretti",
      "soluzione": "Controllare e sostituire il gruppo gas; pulire il sifone della condensa interno; controllare elettrodi e cavi; verificare il sistema di aspirazione/scarico",
      "gravita": 3,
      "modelli": [
        "Cerapur ZSB 14-3 A",
        "Cerapur ZSB 22-3 A",
        "Cerapur ZSB 28-3 A",
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    },
    {
      "codice": "Fd",
      "descrizione": "Tasto reset premuto per errore",
      "causa": "Reset premuto senza una disfunzione presente, o collegamento a massa del cablaggio su STB o valvola gas non corretto",
      "soluzione": "Premere nuovamente il tasto reset; controllare il collegamento a massa del fascio di cablaggio su STB e della valvola gas",
      "gravita": 1,
      "modelli": [
        "Cerapur ZSB 14-3 A",
        "Cerapur ZSB 22-3 A",
        "Cerapur ZSB 28-3 A",
        "Cerapur ZWB 24-3 A",
        "Cerapur ZWB 28-3 A",
        "Cerapur ZWB 35-3 A"
      ],
      "fonte": "https://junkers-it-it-b.boschhc-documents.com/download/pdf/file/6720642579"
    }
  ],
  "Ariston": [
    {
      "codice": "101",
      "descrizione": "Sovratemperatura",
      "causa": "Circolazione insufficiente, pompa bloccata o valvole di zona chiuse",
      "soluzione": "Verificare pompa e valvole, sfiatare l'impianto e riarmare a caldaia fredda",
      "gravita": 3,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "103",
      "descrizione": "Circolazione insufficiente",
      "causa": "Pompa bloccata, filtro sul ritorno sporco o valvole chiuse",
      "soluzione": "Pulire il filtro, sbloccare la pompa e aprire le valvole di zona",
      "gravita": 2,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "108",
      "descrizione": "Mancanza acqua (richiesto riempimento)",
      "causa": "Pressione impianto sotto la soglia minima o perdita",
      "soluzione": "Riempire a 1,2 bar, verificare perdite e vaso di espansione",
      "gravita": 2,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "110",
      "descrizione": "Circuito aperto o cortocircuito sonda mandata riscaldamento",
      "causa": "Sonda NTC di mandata scollegata, interrotta o in corto",
      "soluzione": "Controllare connettore e cablaggio, misurare la resistenza e sostituire la sonda",
      "gravita": 2,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "112",
      "descrizione": "Circuito aperto o cortocircuito sonda ritorno riscaldamento",
      "causa": "Sonda NTC di ritorno scollegata, interrotta o in corto",
      "soluzione": "Controllare connettore e cablaggio, misurare la resistenza e sostituire la sonda",
      "gravita": 2,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "114",
      "descrizione": "Circuito aperto o cortocircuito sonda esterna",
      "causa": "Sonda esterna non collegata o cablaggio interrotto/in corto",
      "soluzione": "Verificare il cablaggio; se la sonda non è usata, disattivarla nei parametri",
      "gravita": 2,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "116",
      "descrizione": "Termostato pavimento aperto",
      "causa": "Contatto del termostato di sicurezza del pavimento aperto",
      "soluzione": "Verificare il termostato e il suo cablaggio; il ripristino è automatico al raffreddamento",
      "gravita": 3,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "118",
      "descrizione": "Problema alle sonde circuito primario",
      "causa": "Sonde di mandata/ritorno fuori range o valori incoerenti",
      "soluzione": "Controllare cablaggi e resistenze delle sonde NTC e sostituire quella difettosa",
      "gravita": 2,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "301",
      "descrizione": "Errore EEPROM",
      "causa": "Dati di configurazione corrotti o guasto della memoria della scheda",
      "soluzione": "Togliere tensione per un minuto e riprovare; se persiste sostituire la scheda",
      "gravita": 3,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "303",
      "descrizione": "Errore scheda principale",
      "causa": "Guasto elettronico della scheda o disturbo sulla rilevazione fiamma",
      "soluzione": "Togliere tensione, controllare cablaggi ed elettrodi; se persiste sostituire la scheda",
      "gravita": 3,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "304",
      "descrizione": "Troppi tentativi di RESET",
      "causa": "Superato il numero massimo di reset consecutivi",
      "soluzione": "Attendere il raffreddamento, eliminare la causa del blocco e togliere tensione prima di riarmare",
      "gravita": 3,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "305",
      "descrizione": "Errore scheda principale",
      "causa": "Guasto interno della scheda elettronica",
      "soluzione": "Togliere tensione per un minuto; se l'errore ritorna sostituire la scheda",
      "gravita": 3,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "501",
      "descrizione": "Mancanza fiamma",
      "causa": "Gas assente, elettrodo di accensione/rilevazione sporco o valvola gas",
      "soluzione": "Verificare l'apertura del gas, pulire l'elettrodo e premere Reset; controllare la valvola gas",
      "gravita": 3,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "502",
      "descrizione": "Rilevamento fiamma con valvola gas chiusa",
      "causa": "Elettrodo di rilevazione umido/sporco, isolamento difettoso o scheda",
      "soluzione": "Asciugare e pulire l'elettrodo, controllare il cablaggio e la scheda",
      "gravita": 3,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "612",
      "descrizione": "Velocità ventilatore insufficiente",
      "causa": "Ventilatore bloccato o guasto, condotti aria/fumi ostruiti",
      "soluzione": "Verificare il ventilatore e la libera evacuazione dei condotti fumi",
      "gravita": 3,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "107",
      "descrizione": "Circolazione insufficiente",
      "causa": "Pompa bloccata, filtro sul ritorno sporco o valvole chiuse",
      "soluzione": "Pulire il filtro, sbloccare la pompa e aprire le valvole di zona",
      "gravita": 2,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "601",
      "descrizione": "Arresto temporaneo impianto per anomalia evacuazione fumi",
      "causa": "Blocco di sicurezza temporaneo per anomalia di evacuazione fumi",
      "soluzione": "Attendere alcuni minuti e riprovare; se persiste contattare il centro assistenza",
      "gravita": 2,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "307",
      "descrizione": "Errore scheda principale",
      "causa": "Guasto elettronico della scheda o disturbo sulla rilevazione fiamma",
      "soluzione": "Togliere tensione, controllare cablaggi ed elettrodi; se persiste sostituire la scheda",
      "gravita": 3,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "611",
      "descrizione": "Velocità ventilatore insufficiente",
      "causa": "Ventilatore bloccato o guasto, condotti aria/fumi ostruiti",
      "soluzione": "Verificare il ventilatore e la libera evacuazione dei condotti fumi",
      "gravita": 3,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    },
    {
      "codice": "802",
      "descrizione": "Taratura automatica combustione non riuscita",
      "causa": "Condizioni di combustione non raggiungibili automaticamente",
      "soluzione": "Intervento tecnico per taratura manuale della combustione",
      "gravita": 3,
      "modelli": [
        "Genus One 24",
        "Genus One 30",
        "Genus One 35",
        "Genus One Net 24",
        "Genus One Net 30",
        "Genus One Net 35"
      ],
      "fonte": "https://www.ariston.com/cms/s3downloader?sku=genus_one_net&locale=it-it&file=Manuale%20installazione%20e%20manutenzione%20GENUS%20ONE%20NET.pdf"
    }
  ],
  "Chaffoteaux": [
    {
      "codice": "101",
      "descrizione": "Sovratemperatura",
      "causa": "Circolazione insufficiente, pompa bloccata o valvole di zona chiuse",
      "soluzione": "Verificare pompa e valvole, sfiatare l'impianto e riarmare a caldaia fredda",
      "gravita": 3,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    },
    {
      "codice": "103",
      "descrizione": "Circolazione insufficiente",
      "causa": "Pompa bloccata, filtro sporco o valvole chiuse",
      "soluzione": "Pulire il filtro, sbloccare la pompa e aprire le valvole di zona",
      "gravita": 2,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    },
    {
      "codice": "108",
      "descrizione": "Mancanza acqua (richiesto riempimento)",
      "causa": "Pressione impianto insufficiente o perdita",
      "soluzione": "Riempire a 1,2 bar, verificare perdite e vaso di espansione",
      "gravita": 2,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    },
    {
      "codice": "109",
      "descrizione": "Pressione impianto > 3 bar",
      "causa": "Rubinetto di carico aperto o vaso di espansione scarico",
      "soluzione": "Chiudere il rubinetto di carico, scaricare a 1,2-1,5 bar e verificare il vaso",
      "gravita": 2,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    },
    {
      "codice": "110",
      "descrizione": "Circuito aperto o cortocircuito sonda mandata riscaldamento",
      "causa": "Sonda NTC di mandata scollegata, interrotta o in corto",
      "soluzione": "Controllare connettore e cablaggio, misurare la resistenza e sostituire la sonda",
      "gravita": 2,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    },
    {
      "codice": "112",
      "descrizione": "Circuito aperto o cortocircuito sonda ritorno riscaldamento",
      "causa": "Sonda NTC di ritorno scollegata, interrotta o in corto",
      "soluzione": "Controllare connettore e cablaggio, misurare la resistenza e sostituire la sonda",
      "gravita": 2,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    },
    {
      "codice": "116",
      "descrizione": "Termostato pavimento aperto",
      "causa": "Contatto del termostato di sicurezza del pavimento aperto",
      "soluzione": "Verificare il termostato e il suo cablaggio; il ripristino è automatico al raffreddamento",
      "gravita": 3,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    },
    {
      "codice": "301",
      "descrizione": "Errore EEPROM",
      "causa": "Dati di configurazione corrotti o guasto della memoria della scheda",
      "soluzione": "Togliere tensione per un minuto e riprovare; se persiste sostituire la scheda",
      "gravita": 3,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    },
    {
      "codice": "303",
      "descrizione": "Errore scheda principale - Rilevazione fiamma dopo chiusura valvola gas",
      "causa": "Guasto della scheda o rilevazione anomala della fiamma",
      "soluzione": "Togliere tensione, controllare elettrodo e valvola gas; se persiste sostituire la scheda",
      "gravita": 3,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    },
    {
      "codice": "304",
      "descrizione": "Troppi sblocchi (>5 in 15 minuti)",
      "causa": "Più di cinque reset in 15 minuti",
      "soluzione": "Attendere, eliminare la causa del blocco e togliere l'alimentazione elettrica",
      "gravita": 3,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    },
    {
      "codice": "305",
      "descrizione": "Errore scheda principale",
      "causa": "Guasto interno della scheda elettronica",
      "soluzione": "Togliere tensione per un minuto; se l'errore ritorna sostituire la scheda",
      "gravita": 3,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    },
    {
      "codice": "501",
      "descrizione": "Mancanza fiamma",
      "causa": "Gas assente, elettrodo di accensione/rilevazione sporco o valvola gas",
      "soluzione": "Verificare l'apertura del gas, pulire l'elettrodo e premere ESC; controllare la valvola gas",
      "gravita": 3,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    },
    {
      "codice": "502",
      "descrizione": "Rilevamento fiamma con valvola gas chiusa",
      "causa": "Elettrodo di rilevazione umido/sporco, isolamento difettoso o scheda",
      "soluzione": "Asciugare e pulire l'elettrodo, controllare il cablaggio e la scheda",
      "gravita": 3,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    },
    {
      "codice": "504",
      "descrizione": "Distacco fiamma",
      "causa": "Pressione gas instabile, elettrodo di rilevazione o ricircolo dei fumi",
      "soluzione": "Verificare pressione gas, elettrodo e condotti di aspirazione/scarico fumi",
      "gravita": 3,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    },
    {
      "codice": "612",
      "descrizione": "Velocità ventilatore insufficiente",
      "causa": "Ventilatore bloccato o guasto, condotti aria/fumi ostruiti",
      "soluzione": "Verificare il ventilatore e la libera evacuazione dei condotti fumi",
      "gravita": 3,
      "modelli": [
        "Pigma Advance EXT 25"
      ],
      "fonte": "https://www.chaffoteaux.it/themes/file_product/pdf16199-20240306115909.pdf"
    }
  ],
  "Elco": [
    {
      "codice": "10",
      "descrizione": "Errore sonda esterna",
      "causa": "Sonda esterna scollegata, cablaggio interrotto o in cortocircuito",
      "soluzione": "Controllare cablaggio e sonda; se non utilizzata, disattivare la sonda esterna",
      "gravita": 2,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    },
    {
      "codice": "20",
      "descrizione": "Temperatura caldaia 1 - Errore sonda",
      "causa": "Sonda NTC della caldaia scollegata, interrotta o fuori range",
      "soluzione": "Controllare connettore e resistenza della sonda e sostituirla se difettosa",
      "gravita": 2,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    },
    {
      "codice": "40",
      "descrizione": "Temperatura di ritorno 1 - Errore sonda",
      "causa": "Sonda NTC di ritorno scollegata, interrotta o in cortocircuito",
      "soluzione": "Controllare connettore e cablaggio, misurare la resistenza e sostituire la sonda",
      "gravita": 2,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    },
    {
      "codice": "50",
      "descrizione": "Errore sonda temperatura ACS / termostato 1",
      "causa": "Sonda NTC ACS o termostato ACS scollegato o difettoso",
      "soluzione": "Controllare sonda e cablaggio ACS e sostituire il componente difettoso",
      "gravita": 2,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    },
    {
      "codice": "78",
      "descrizione": "Errore sonda pressione acqua",
      "causa": "Sensore di pressione acqua scollegato, guasto o cablaggio difettoso",
      "soluzione": "Controllare connettore e cablaggio del sensore e sostituirlo se difettoso",
      "gravita": 2,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    },
    {
      "codice": "110",
      "descrizione": "Blocco limitatore",
      "causa": "Termostato limite di sicurezza intervenuto o difettoso, circolazione insufficiente",
      "soluzione": "Verificare la circolazione, lasciar raffreddare e riarmare il limitatore; sostituirlo se difettoso",
      "gravita": 3,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    },
    {
      "codice": "117",
      "descrizione": "Pressione acqua eccessiva",
      "causa": "Rubinetto di carico aperto o vaso di espansione scarico",
      "soluzione": "Chiudere il rubinetto di carico, scaricare a 1,2-1,5 bar e verificare il vaso",
      "gravita": 2,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    },
    {
      "codice": "118",
      "descrizione": "Pressione acqua insufficiente",
      "causa": "Impianto scarico o perdita",
      "soluzione": "Rabboccare a 1-1,5 bar e cercare eventuali perdite",
      "gravita": 2,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    },
    {
      "codice": "119",
      "descrizione": "Intervento pressostato acqua",
      "causa": "Pressione impianto insufficiente o pressostato acqua difettoso",
      "soluzione": "Verificare la pressione dell'impianto e il funzionamento del pressostato",
      "gravita": 3,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    },
    {
      "codice": "128",
      "descrizione": "Spegnimento fiamma",
      "causa": "Mancata rilevazione fiamma durante il funzionamento: gas, elettrodo o scarico fumi",
      "soluzione": "Controllare pressione gas, elettrodo di ionizzazione e condotti fumi; premere Reset",
      "gravita": 3,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    },
    {
      "codice": "132",
      "descrizione": "Blocco di sicurezza da termostato fumi o pressostato gas",
      "causa": "Intervento del termostato fumi o del pressostato gas",
      "soluzione": "Verificare condotto fumi e pressione gas; controllare il termostato e il pressostato",
      "gravita": 3,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    },
    {
      "codice": "133",
      "descrizione": "Superamento tempo di sicurezza per formazione fiamma",
      "causa": "Mancata accensione entro il tempo di sicurezza: gas, elettrodo o valvola gas",
      "soluzione": "Verificare alimentazione gas, elettrodo di accensione e valvola gas; premere Reset",
      "gravita": 3,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    },
    {
      "codice": "151",
      "descrizione": "LMS14 - Errore interno",
      "causa": "Guasto interno del sistema di controllo o della scheda elettronica",
      "soluzione": "Togliere tensione per un minuto; se persiste sostituire la scheda di regolazione",
      "gravita": 3,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    },
    {
      "codice": "160",
      "descrizione": "Soglia regime ventilatore non raggiunta",
      "causa": "Ventilatore bloccato, condotti ostruiti o pressostato aria difettoso",
      "soluzione": "Verificare ventilatore, condotti aria/fumi e pressostato aria",
      "gravita": 3,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    },
    {
      "codice": "161",
      "descrizione": "Superamento regime massimo ventilatore",
      "causa": "Ventilatore guasto o ostruzione nei condotti di aspirazione/scarico",
      "soluzione": "Verificare il ventilatore e la libera evacuazione dei condotti",
      "gravita": 3,
      "modelli": [
        "Thision S Plus",
        "Thision S Plus Duo",
        "Thision S Plus Combi",
        "Thision S Plus Compact",
        "Thision S Plus Solar"
      ],
      "fonte": "https://www.elco.ch/content/dam/ariston-group/finished-goods/elco/gas/thision/thision-s-plus/documents/public/BDAL_THISION%20S%20PLUS_3905092A%20_03-2019_de_fr_it_nl_en.pdf"
    }
  ],
  "Cointra": [
    {
      "codice": "A01",
      "descrizione": "Il bruciatore non si accende",
      "causa": "Assenza gas, elettrodo di accensione/rilevazione, bassa pressione gas, sifone o scarico fumi ostruiti, valvola gas",
      "soluzione": "Controllare gas ed elettrodo, pulire sifone e condotti fumi, verificare la valvola gas; reset",
      "gravita": 3,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    },
    {
      "codice": "A02",
      "descrizione": "Segnale di fiamma presente con bruciatore spento",
      "causa": "Elettrodo di ionizzazione sporco o collegato male, massa difettosa o scheda",
      "soluzione": "Controllare cablaggio e stato dell'elettrodo, la massa e la scheda",
      "gravita": 3,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    },
    {
      "codice": "A06",
      "descrizione": "Nessuna fiamma dopo la fase di accensione",
      "causa": "Elettrodo di ionizzazione, fiamma instabile, condotti fumi o sifone ostruiti, calibrazione errata",
      "soluzione": "Controllare e pulire l'elettrodo, il bruciatore, i condotti fumi e il sifone; eseguire la calibrazione",
      "gravita": 3,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    },
    {
      "codice": "A07/F15",
      "descrizione": "Alta temperatura dei fumi",
      "causa": "Temperatura fumi eccessiva: scambiatore ostruito, sonda fumi difettosa, parametro materiale camino errato",
      "soluzione": "Controllare scambiatore e sonda fumi, verificare il parametro del materiale camino",
      "gravita": 3,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    },
    {
      "codice": "A08",
      "descrizione": "Intervento della protezione contro le sovratemperature",
      "causa": "Sonda di mandata mal posizionata o guasta, mancata circolazione, aria nell'impianto",
      "soluzione": "Controllare posizione e funzionamento della sonda, la pompa e sfiatare l'impianto",
      "gravita": 3,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    },
    {
      "codice": "A09",
      "descrizione": "Intervento della protezione dello scambiatore",
      "causa": "Mancata circolazione, circolazione scarsa o scambiatore ostruito",
      "soluzione": "Controllare pompa e impianto, sfiatare e verificare lo scambiatore",
      "gravita": 3,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    },
    {
      "codice": "A14",
      "descrizione": "Intervento del dispositivo di sicurezza dello scarico fumi",
      "causa": "Anomalia A07 generata tre volte nelle ultime 24 ore",
      "soluzione": "Verificare e risolvere la causa dell'alta temperatura fumi; controllare scambiatore, sonda e condotti",
      "gravita": 3,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    },
    {
      "codice": "A64",
      "descrizione": "Superato il numero massimo di reset consecutivi",
      "causa": "Troppi reset consecutivi senza eliminare la causa del blocco",
      "soluzione": "Togliere l'alimentazione per 60 secondi, eliminare la causa e riaccendere",
      "gravita": 3,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    },
    {
      "codice": "F05",
      "descrizione": "Anomalia del ventilatore",
      "causa": "Assenza alimentazione 230 V, segnale tachimetrico interrotto o ventilatore guasto",
      "soluzione": "Controllare il connettore a 5 poli, il segnale tachimetrico e sostituire il ventilatore se necessario",
      "gravita": 3,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    },
    {
      "codice": "F09",
      "descrizione": "Intervento della protezione contro le sovratemperature",
      "causa": "Sonda di mandata guasta, mancata circolazione o aria nell'impianto",
      "soluzione": "Controllare la sonda di mandata, la pompa e sfiatare l'impianto",
      "gravita": 3,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    },
    {
      "codice": "F10",
      "descrizione": "Anomalia della sonda di mandata",
      "causa": "Sonda guasta, cablaggio in cortocircuito o interrotto",
      "soluzione": "Controllare cablaggio e resistenza della sonda e sostituirla se difettosa",
      "gravita": 2,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    },
    {
      "codice": "F11",
      "descrizione": "Anomalia della sonda di ritorno",
      "causa": "Sonda guasta, cablaggio in cortocircuito o interrotto",
      "soluzione": "Controllare cablaggio e resistenza della sonda e sostituirla se difettosa",
      "gravita": 2,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    },
    {
      "codice": "F12",
      "descrizione": "Anomalia della sonda ACS",
      "causa": "Sonda ACS guasta, cablaggio in cortocircuito o interrotto",
      "soluzione": "Controllare cablaggio e resistenza della sonda ACS e sostituirla se difettosa",
      "gravita": 2,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    },
    {
      "codice": "F13",
      "descrizione": "Anomalia della sonda fumi",
      "causa": "Sonda fumi guasta, cablaggio in cortocircuito o interrotto",
      "soluzione": "Controllare cablaggio e resistenza della sonda fumi e sostituirla se difettosa",
      "gravita": 3,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    },
    {
      "codice": "F37",
      "descrizione": "Pressione dell'acqua dell'impianto errata",
      "causa": "Pressione troppo bassa, pressostato acqua scollegato o difettoso",
      "soluzione": "Caricare l'impianto e controllare il pressostato acqua",
      "gravita": 2,
      "modelli": [
        "Superlative Supra 24 C",
        "Superlative Supra 28 C",
        "Superlative Supra 34 C"
      ],
      "fonte": "https://www.cointra.es/wp-content/uploads/2022/04/manual-instrucciones-superlative-supra-cointra.pdf"
    }
  ],
  "Vaillant": [
    {
      "codice": "F.00",
      "descrizione": "Interruzione sonda di mandata",
      "causa": "Sensore della temperatura di mandata non collegato o difettoso; connettore o cablaggio interrotti.",
      "soluzione": "Controllare sensore di mandata, connettore, cablaggio e scheda elettronica; sostituire il sensore se fuori tolleranza.",
      "gravita": 2,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    },
    {
      "codice": "F.10",
      "descrizione": "Cortocircuito sonda di mandata",
      "causa": "Sonda della temperatura di mandata difettosa o in cortocircuito; connettore, cablaggio o mantello in corto.",
      "soluzione": "Controllare connettore NTC, cablaggio, cavi/mantello, scheda elettronica e sonda; sostituire la sonda di mandata.",
      "gravita": 2,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    },
    {
      "codice": "F.20",
      "descrizione": "Spegnimento di sicurezza limitatore temperatura",
      "causa": "Temperatura massima sulla sonda di mandata/ritorno troppo alta con limitatore di sicurezza NTC intervenuto.",
      "soluzione": "Controllare il corretto contatto termico del sensore di mandata, il cablaggio e lo spurgo dell'impianto; riarmare dopo raffreddamento.",
      "gravita": 3,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    },
    {
      "codice": "F.22",
      "descrizione": "Spegnimento di sicurezza scarsezza acqua",
      "causa": "Acqua mancante o insufficiente nel prodotto oppure pressione acqua insufficiente; sensore di pressione o pompa difettosi.",
      "soluzione": "Ripristinare 1,2-1,5 bar e verificare perdite; controllare sensore di pressione, pompa e connettori; attivare il programma P.0 per spurgare.",
      "gravita": 2,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    },
    {
      "codice": "F.23",
      "descrizione": "Spegnimento di sicurezza differenza temperatura troppo alta",
      "causa": "Differenza di temperatura eccessiva; ricircolo acqua insufficiente, pompa o filtro, sonde mandate/ritorno scambiate o aria.",
      "soluzione": "Controllare pompa, sensore di pressione, filtro, presenza d'aria e montaggio delle sonde; attivare P.0.",
      "gravita": 3,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    },
    {
      "codice": "F.24",
      "descrizione": "Spegnimento di sicurezza aumento temperatura troppo rapido",
      "causa": "Aumento di temperatura troppo rapido; pompa insufficiente, aria o poca acqua nel circuito, valvola di non ritorno.",
      "soluzione": "Verificare pompa, disaeratore, pressione impianto, presenza d'aria e valvola di non ritorno; attivare P.0.",
      "gravita": 3,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    },
    {
      "codice": "F.25",
      "descrizione": "Spegnimento di sicurezza temperatura fumi troppo alta",
      "causa": "Temperatura fumi troppo alta; condotto fumi ostruito, limitatore di temperatura fumi intervenuto, poca acqua o pompa insufficiente.",
      "soluzione": "Controllare condotto fumi, sensore/limitatore di temperatura fumi, pompa e livello acqua; attivare P.0.",
      "gravita": 3,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    },
    {
      "codice": "F.27",
      "descrizione": "Spegnimento di sicurezza simulazione fiamma",
      "causa": "L'elettrodo di controllo segnala fiamma difettosa o non desiderata.",
      "soluzione": "Controllare pressione gas, elettrodo di controllo, scheda elettronica e tenuta della valvola gas.",
      "gravita": 3,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    },
    {
      "codice": "F.28",
      "descrizione": "Errore in avviamento: accensione mancata",
      "causa": "Accensione non riuscita: gas assente o pressione bassa, elettrodi, valvola gas, scarico condensa, messa a terra o elettronica.",
      "soluzione": "Controllare rubinetto e pressione gas, valvola gas, tubo di aspirazione, scarico condensa, elettrodi, trasformatore, messa a terra e CO2; resettare.",
      "gravita": 3,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    },
    {
      "codice": "F.29",
      "descrizione": "Errore in servizio: accensione mancata",
      "causa": "Alimentazione di gas parzialmente interrotta; riaccensione non riuscita, ricircolo fumi, messa a terra o elettrodo.",
      "soluzione": "Controllare alimentazione gas, ritorno fumi, scarico condensa, messa a terra e cablaggio valvola gas/elettrodo.",
      "gravita": 3,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    },
    {
      "codice": "F.32",
      "descrizione": "Errore ventilatore",
      "causa": "Ventilatore difettoso o non collegato; girante bloccata, sensore di Hall o condotto fumi ostruito.",
      "soluzione": "Controllare connettore, cablaggio, libertà e numero di giri del ventilatore, sensore di Hall, scheda elettronica e condotto fumi.",
      "gravita": 3,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    },
    {
      "codice": "F.61",
      "descrizione": "Errore comando valvola gas",
      "causa": "Impossibile attivare la valvola del gas: cablaggio, connettore, bobine o scheda elettronica difettosi.",
      "soluzione": "Controllare cablaggio e connettori della valvola gas, resistenza delle bobine e scheda; sostituire la valvola se necessario.",
      "gravita": 3,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    },
    {
      "codice": "F.75",
      "descrizione": "Errore pompa/scarsezza acqua",
      "causa": "All'avviamento della pompa non viene riconosciuto un salto di pressione sufficiente; pompa bloccata, aria, sensore o by-pass.",
      "soluzione": "Verificare sensore di pressione, pompa, presenza d'aria, by-pass e vaso di espansione; attivare P.0.",
      "gravita": 2,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    },
    {
      "codice": "F.83",
      "descrizione": "Errore NTC: modifica temperatura",
      "causa": "Differenza di temperatura mandata/ritorno troppo bassa; portata d'acqua o scambio insufficienti.",
      "soluzione": "Controllare sonde di mandata/ritorno, contatto termico e portata d'acqua.",
      "gravita": 2,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    },
    {
      "codice": "F.84",
      "descrizione": "Errore NTC: differenza temperatura non plausibile",
      "causa": "Differenza di temperatura tra mandata e ritorno non plausibile; sonde invertite o montate male.",
      "soluzione": "Verificare montaggio e collegamento delle sonde di mandata e ritorno; invertirle se scambiate.",
      "gravita": 2,
      "modelli": [
        "ecoTEC plus VMW IT 256/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 H",
        "ecoTEC plus VMW IT 306/5-5 P",
        "ecoTEC plus VMW IT 346/5-5 H",
        "ecoTEC plus VMW IT 346/5-5 P"
      ],
      "fonte": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/murali-condensing-4/istruzioni-installazione-ecotec-plus-2020-1752517.pdf"
    }
  ],
  "Hermann Saunier Duval": [
    {
      "codice": "F.00",
      "descrizione": "Guasto sensore temperatura di mandata",
      "causa": "Connettore NTC non inserito o staccato, connettore multiplo scheda non inserito, interruzione nel fascio cavi o sensore NTC difettoso.",
      "soluzione": "Controllare connettore e cablaggio del sensore di mandata; sostituire il sensore NTC se difettoso.",
      "gravita": 2,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    },
    {
      "codice": "F.10",
      "descrizione": "Cortocircuito sensore temperatura di mandata",
      "causa": "Sensore NTC guasto, cortocircuito nel fascio cavi o nel cavo/mantello.",
      "soluzione": "Controllare cablaggio e connettore; sostituire la sonda di mandata se in corto.",
      "gravita": 2,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    },
    {
      "codice": "F.20",
      "descrizione": "Spegnimento di sicurezza: temperatura di surriscaldamento raggiunta",
      "causa": "Collegamento di massa non corretto, NTC di mandata/ritorno difettoso o con contatto allentato, scarica attraverso cavo, connettore o elettrodo di accensione.",
      "soluzione": "Verificare collegamento di massa, sonde NTC e relativi contatti; controllare cavo, connettore ed elettrodo di accensione.",
      "gravita": 3,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    },
    {
      "codice": "F.22",
      "descrizione": "Spegnimento di sicurezza: scarsità d'acqua",
      "causa": "Poca o nessuna acqua nell'apparecchio, sensore di pressione difettoso, cavo della pompa o del sensore staccato/difettoso.",
      "soluzione": "Rabboccare l'impianto e cercare perdite; controllare sensore di pressione, pompa e relativi cablaggi.",
      "gravita": 2,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    },
    {
      "codice": "F.23",
      "descrizione": "Spegnimento di sicurezza: differenza di temperatura eccessiva (NTC1/NTC2)",
      "causa": "Pompa bloccata o con scarsa potenza, aria nel prodotto, sonde di mandata e ritorno scambiate.",
      "soluzione": "Sbloccare e verificare la pompa, sfiatare l'impianto e controllare il montaggio delle sonde.",
      "gravita": 3,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    },
    {
      "codice": "F.24",
      "descrizione": "Spegnimento di sicurezza: aumento di temperatura troppo rapido",
      "causa": "Pompa bloccata o con scarsa potenza, aria nel prodotto, pressione impianto troppo bassa, valvola di non ritorno bloccata o montata male.",
      "soluzione": "Verificare pompa, pressione impianto e presenza d'aria; controllare la valvola di non ritorno.",
      "gravita": 3,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    },
    {
      "codice": "F.25",
      "descrizione": "Spegnimento di sicurezza: temperatura fumi eccessiva",
      "causa": "Limitatore di temperatura fumi di sicurezza (STB) opzionale scollegato oppure interruzione nel fascio cavi.",
      "soluzione": "Controllare il collegamento del limitatore di temperatura fumi e il cablaggio; verificare il condotto fumi.",
      "gravita": 3,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    },
    {
      "codice": "F.27",
      "descrizione": "Spegnimento di sicurezza: errore nel riconoscimento fiamma",
      "causa": "Umidità nell'elettronica, elettronica o indicatore di combustione difettoso, valvola elettromagnetica del gas non a tenuta.",
      "soluzione": "Asciugare e verificare l'elettronica, controllare l'elettrodo di rilevazione e la tenuta della valvola gas; sostituire i componenti difettosi.",
      "gravita": 3,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    },
    {
      "codice": "F.28",
      "descrizione": "Errore: accensione all'avvio non riuscita",
      "causa": "Gas assente o pressione bassa, aria nel gas, pressostato gas o dispositivo di intercettazione termico intervenuto, ugello o valvola gas errati, elettrodi/trasformatore, messa a terra o elettronica.",
      "soluzione": "Controllare rubinetto e pressione gas, valvola e ugello gas, elettrodi, trasformatore di accensione, messa a terra e scheda elettronica; resettare.",
      "gravita": 3,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    },
    {
      "codice": "F.29",
      "descrizione": "Errore: mancanza fiamma",
      "causa": "Alimentazione di gas temporaneamente interrotta, ritorno gas combusti, messa a terra non corretta, trasformatore di accensione instabile.",
      "soluzione": "Verificare alimentazione gas, percorso fumi, messa a terra e funzionamento del trasformatore di accensione.",
      "gravita": 3,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    },
    {
      "codice": "F.32",
      "descrizione": "Ventilatore fuori tolleranza (funzione antigelo attiva)",
      "causa": "Connettore ventilatore o connettore multiplo non inserito, interruzione nel fascio cavi, sensore di Hall bloccato, elettronica difettosa.",
      "soluzione": "Controllare connettori e cablaggio, libertà di rotazione e sensore di Hall del ventilatore; sostituire ventilatore o scheda se necessario.",
      "gravita": 3,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    },
    {
      "codice": "F.61",
      "descrizione": "Errore comando valvola gas",
      "causa": "Cortocircuito o collegamento a massa nel fascio cavi verso la valvola gas, bobine collegate a massa, elettronica difettosa.",
      "soluzione": "Controllare cablaggio e connettore della valvola gas, resistenza delle bobine e scheda; sostituire la valvola se difettosa.",
      "gravita": 3,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    },
    {
      "codice": "F.75",
      "descrizione": "Errore sensore di pressione",
      "causa": "Sensore di pressione o pompa difettosi oppure mancanza d'acqua.",
      "soluzione": "Verificare pressione impianto, sensore di pressione e pompa; sostituire il componente difettoso.",
      "gravita": 2,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    },
    {
      "codice": "F.83",
      "descrizione": "Errore: combustione a secco",
      "causa": "All'avvio del bruciatore non si registra aumento di temperatura: poca acqua nel prodotto o sensore di mandata/ritorno non posizionato correttamente.",
      "soluzione": "Verificare pressione e presenza d'acqua, posizionamento e contatto dei sensori di mandata e ritorno.",
      "gravita": 3,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    },
    {
      "codice": "F.84",
      "descrizione": "Errore sensore temperatura mandata/ritorno",
      "causa": "Sonde di mandata e ritorno scambiate o montate in modo errato; differenza di temperatura inferiore a -6 K.",
      "soluzione": "Verificare montaggio e posizione delle sonde di mandata e ritorno; scambiarle se invertite.",
      "gravita": 2,
      "modelli": [
        "Thematek Condensing 25"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/caldaie-condensing/semiatek-4-condensing-istruzioni-per-linstallazione-0020199148-05-1815728.pdf"
    }
  ],
  "Saunier Duval": [
    {
      "codice": "F.000",
      "descrizione": "Segnale sensore temperatura di mandata interrotto",
      "causa": "Errore nel collegamento elettrico del sensore di mandata o sensore difettoso.",
      "soluzione": "Controllare e sostituire se necessario cablaggio, connettori e sensore di temperatura di mandata.",
      "gravita": 2,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    },
    {
      "codice": "F.010",
      "descrizione": "Sensore temperatura di mandata in cortocircuito",
      "causa": "Collegamento elettrico in cortocircuito o sensore di temperatura di mandata difettoso.",
      "soluzione": "Controllare cablaggio e connettori; sostituire il sensore di temperatura di mandata.",
      "gravita": 2,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    },
    {
      "codice": "F.020",
      "descrizione": "Limitatore di sicurezza (STB) intervenuto",
      "causa": "Acqua insufficiente, sensore di mandata/ritorno difettoso, pompa o valvola a 3 vie, sensore di pressione o di portata, scarica dall'elettrodo di accensione.",
      "soluzione": "Rabboccare e verificare perdite; controllare sonde, pompa, valvola a 3 vie, sensori di pressione/portata e elettrodo di accensione.",
      "gravita": 3,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    },
    {
      "codice": "F.022",
      "descrizione": "Acqua mancante o insufficiente / pressione acqua insufficiente",
      "causa": "Poca acqua, sensore di pressione o cablaggio difettoso, pompa, dispositivo di riempimento automatico o vaso di espansione.",
      "soluzione": "Ripristinare la pressione e verificare perdite; controllare sensore e cablaggio, pompa, gruppo di riempimento e vaso di espansione.",
      "gravita": 2,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    },
    {
      "codice": "F.023",
      "descrizione": "Differenza di temperatura mandata/ritorno eccessiva",
      "causa": "Aria nel prodotto, sonde o cablaggi difettosi, pompa bloccata o al minimo, valvola a 3 vie o vaso di espansione.",
      "soluzione": "Sfiatare l'impianto; controllare sonde e cablaggi, pompa, valvola a 3 vie e vaso di espansione.",
      "gravita": 3,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    },
    {
      "codice": "F.024",
      "descrizione": "Aumento di temperatura troppo rapido",
      "causa": "Aria nel prodotto, pressione impianto bassa, sonde o cablaggi difettosi, pompa bloccata o al minimo, valvola a 3 vie o vaso.",
      "soluzione": "Sfiatare e controllare la pressione; verificare sonde, pompa, valvola a 3 vie e vaso di espansione.",
      "gravita": 3,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    },
    {
      "codice": "F.025",
      "descrizione": "Temperatura fumi troppo alta",
      "causa": "Cablaggio difettoso oppure termocontatto fumi intervenuto.",
      "soluzione": "Controllare o sostituire il cablaggio (connettore X20, contatti 14/15) e il termocontatto fumi.",
      "gravita": 3,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    },
    {
      "codice": "F.027",
      "descrizione": "Fiamma rilevata a bruciatore spento",
      "causa": "Valvola elettromagnetica del gas non a tenuta oppure circuito stampato guasto.",
      "soluzione": "Controllare la tenuta della valvola gas e sostituirla se necessario; sostituire il circuito stampato se difettoso.",
      "gravita": 3,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    },
    {
      "codice": "F.028",
      "descrizione": "Fiamma non riconosciuta in accensione",
      "causa": "Gas chiuso o pressione bassa, aria nel gas, tipo gas o offset errati, elettrodi/trasformatore, valvola gas, scarico condensa o messa a terra.",
      "soluzione": "Controllare rubinetto e pressione gas, tipo gas e offset, elettrodi, trasformatore, valvola gas, scarico condensa e messa a terra; resettare.",
      "gravita": 3,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    },
    {
      "codice": "F.029",
      "descrizione": "Accensione non riuscita dopo mancanza fiamma in funzionamento",
      "causa": "Alimentazione gas interrotta, ricircolo o blocco fumi, messa a terra, tubo aria, elettrodi, valvola gas o condensa.",
      "soluzione": "Verificare alimentazione gas, percorso fumi, messa a terra, aspirazione aria, elettrodi, valvola gas e scarico condensa.",
      "gravita": 3,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    },
    {
      "codice": "F.032",
      "descrizione": "Numero di giri ventilatore fuori tolleranza",
      "causa": "Cablaggio o connettore ventilatore, ventilatore bloccato o difettoso, percorso fumi o scheda elettronica.",
      "soluzione": "Controllare cablaggio e connettori, funzionamento e giri del ventilatore, percorso fumi e scheda elettronica.",
      "gravita": 3,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    },
    {
      "codice": "F.035",
      "descrizione": "Condotto aria-fumi bloccato",
      "causa": "Aspirazione aria o percorso fumi ostruiti, condensa, pressione gas bassa, elettrodo, bruciatore o valvola gas.",
      "soluzione": "Verificare aspirazione e percorso fumi, pulire lo scarico condensa, controllare pressione gas ed elettrodo; sostituire i componenti difettosi.",
      "gravita": 3,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    },
    {
      "codice": "F.061",
      "descrizione": "ASIC/µController non funzionanti nei tempi prescritti",
      "causa": "Cablaggio della valvola gas difettoso oppure circuito stampato guasto.",
      "soluzione": "Controllare o sostituire il cablaggio della valvola gas; sostituire la scheda elettronica se guasta.",
      "gravita": 3,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    },
    {
      "codice": "F.075",
      "descrizione": "Salto di pressione insufficiente all'avviamento pompa",
      "causa": "Sensore di pressione, pompa, pressione impianto bassa, vaso di espansione, acqua/aria o cablaggio.",
      "soluzione": "Controllare pressione e presenza d'acqua, sensore di pressione, pompa, vaso, spurgo e cablaggi.",
      "gravita": 2,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    },
    {
      "codice": "F.083",
      "descrizione": "Combustione a secco",
      "causa": "Pressione bassa o poca acqua, sensore di mandata/ritorno senza contatto o cablaggio difettoso.",
      "soluzione": "Verificare pressione e perdite, contatto e posizionamento dei sensori di mandata/ritorno e relativi cablaggi.",
      "gravita": 3,
      "modelli": [
        "ThemaFast Condens 25",
        "ThemaFast Condens 30",
        "ThemaFast Condens 35"
      ],
      "fonte": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292727-07-2972149.pdf"
    }
  ],
  "Westen": [
    {
      "codice": "E01",
      "descrizione": "Blocco mancata accensione",
      "causa": "Assenza di fiamma dopo i tentativi di accensione: gas assente, aria nella tubazione, elettrodo o valvola gas.",
      "soluzione": "Verificare rubinetto e pressione del gas, elettrodo di accensione e valvola gas; premere R per almeno 2 secondi.",
      "gravita": 3,
      "modelli": [],
      "fonte": "https://www.westen.hu/wp-content/uploads/2021/09/13-710729002-Quasar-D-it-en-es-ru-hu-ro-el.pdf"
    },
    {
      "codice": "E02",
      "descrizione": "Blocco per intervento termostato di sicurezza",
      "causa": "Surriscaldamento del circuito primario per circolazione insufficiente o pompa ferma.",
      "soluzione": "Verificare pompa e circolazione, rimuovere la causa e riarmare con R dopo raffreddamento.",
      "gravita": 3,
      "modelli": [],
      "fonte": "https://www.westen.hu/wp-content/uploads/2021/09/13-710729002-Quasar-D-it-en-es-ru-hu-ro-el.pdf"
    },
    {
      "codice": "E03",
      "descrizione": "Intervento termostato fumi / pressostato fumi",
      "causa": "Terminale o venturi ostruiti, ventilatore bloccato, tubo venturi-pressostato interrotto, camino ostruito o mancanza di tiraggio.",
      "soluzione": "Controllare terminale, venturi, ventilatore e tubetto del pressostato; riarmare con R solo dopo aver rimosso la causa.",
      "gravita": 3,
      "modelli": [],
      "fonte": "https://www.westen.hu/wp-content/uploads/2021/09/13-710729002-Quasar-D-it-en-es-ru-hu-ro-el.pdf"
    },
    {
      "codice": "E05",
      "descrizione": "Guasto sonda mandata",
      "causa": "Sonda NTC di mandata guasta o cablaggio interrotto.",
      "soluzione": "Controllare connettore e cablaggio; sostituire la sonda di mandata.",
      "gravita": 2,
      "modelli": [],
      "fonte": "https://www.westen.hu/wp-content/uploads/2021/09/13-710729002-Quasar-D-it-en-es-ru-hu-ro-el.pdf"
    },
    {
      "codice": "E06",
      "descrizione": "Guasto sonda sanitario",
      "causa": "Sonda NTC sanitaria guasta o cablaggio interrotto.",
      "soluzione": "Controllare connettore e cablaggio; sostituire la sonda sanitaria.",
      "gravita": 2,
      "modelli": [],
      "fonte": "https://www.westen.hu/wp-content/uploads/2021/09/13-710729002-Quasar-D-it-en-es-ru-hu-ro-el.pdf"
    },
    {
      "codice": "E10",
      "descrizione": "Mancato consenso del pressostato idraulico",
      "causa": "Pressione impianto inferiore a 0,5 bar oppure pressostato o cablaggio difettoso.",
      "soluzione": "Ripristinare la pressione prescritta; se l'anomalia persiste controllare pressostato idraulico e cablaggio.",
      "gravita": 2,
      "modelli": [],
      "fonte": "https://www.westen.hu/wp-content/uploads/2021/09/13-710729002-Quasar-D-it-en-es-ru-hu-ro-el.pdf"
    },
    {
      "codice": "E25/26",
      "descrizione": "Intervento di sicurezza per mancanza circolazione acqua (probabile pompa bloccata)",
      "causa": "Pompa bloccata o circolazione assente/insufficiente nel circuito primario.",
      "soluzione": "Sbloccare e verificare la pompa e la circolazione; se l'anomalia persiste contattare il centro assistenza.",
      "gravita": 3,
      "modelli": [],
      "fonte": "https://www.westen.hu/wp-content/uploads/2021/09/13-710729002-Quasar-D-it-en-es-ru-hu-ro-el.pdf"
    },
    {
      "codice": "E27",
      "descrizione": "Posizione errata della sonda sanitaria",
      "causa": "Sonda NTC sanitaria non montata correttamente o non a contatto.",
      "soluzione": "Verificare posizione e fissaggio della sonda sanitaria; resettare con R.",
      "gravita": 2,
      "modelli": [],
      "fonte": "https://www.westen.hu/wp-content/uploads/2021/09/13-710729002-Quasar-D-it-en-es-ru-hu-ro-el.pdf"
    },
    {
      "codice": "E32",
      "descrizione": "Presenza calcare",
      "causa": "Incrostazioni di calcare nello scambiatore sanitario.",
      "soluzione": "Contattare il centro assistenza per decalcificare o sostituire lo scambiatore sanitario.",
      "gravita": 2,
      "modelli": [],
      "fonte": "https://www.westen.hu/wp-content/uploads/2021/09/13-710729002-Quasar-D-it-en-es-ru-hu-ro-el.pdf"
    },
    {
      "codice": "E35",
      "descrizione": "Fiamma parassita (errore fiamma)",
      "causa": "Segnale di fiamma rilevato a bruciatore spento: elettrodo di rilevazione, valvola gas non a tenuta o scheda.",
      "soluzione": "Controllare elettrodo e valvola gas; resettare con R e, se persiste, sostituire i componenti difettosi.",
      "gravita": 3,
      "modelli": [],
      "fonte": "https://www.westen.hu/wp-content/uploads/2021/09/13-710729002-Quasar-D-it-en-es-ru-hu-ro-el.pdf"
    },
    {
      "codice": "E96",
      "descrizione": "Spegnimento dovuto a cali d'alimentazione",
      "causa": "Calo o interruzione della tensione di alimentazione elettrica.",
      "soluzione": "Verificare la stabilità dell'alimentazione elettrica; il reset è automatico.",
      "gravita": 1,
      "modelli": [],
      "fonte": "https://www.westen.hu/wp-content/uploads/2021/09/13-710729002-Quasar-D-it-en-es-ru-hu-ro-el.pdf"
    }
  ],
  "Immergas": [
    {
      "codice": "01",
      "descrizione": "Blocco mancata accensione",
      "causa": "Mancanza di gas, elettrodo di accensione/rivelazione sporco o mal posizionato, valvola gas o pressione di rete insufficiente.",
      "soluzione": "Verificare l'apertura del rubinetto gas e la pressione di rete, pulire e controllare l'elettrodo, quindi premere Reset. Se il blocco persiste chiamare il CAT.",
      "gravita": 3,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    },
    {
      "codice": "02",
      "descrizione": "Blocco termostato di sicurezza (sovratemperatura)",
      "causa": "Surriscaldamento interno per circolazione insufficiente: pompa bloccata, valvole di zona chiuse o aria nell'impianto.",
      "soluzione": "Verificare pompa e valvole, sfiatare l'impianto e premere Reset a caldaia fredda.",
      "gravita": 3,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    },
    {
      "codice": "03",
      "descrizione": "Blocco termostato fumi",
      "causa": "Surriscaldamento dei fumi per scambiatore sporco o condotto di scarico ostruito.",
      "soluzione": "Verificare e pulire scambiatore e condotto fumi, quindi premere Reset.",
      "gravita": 3,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    },
    {
      "codice": "04",
      "descrizione": "Blocco resistenza contatti / hardware scheda danneggiato",
      "causa": "Anomalia nell'alimentazione della valvola gas o guasto della scheda elettronica.",
      "soluzione": "Controllare il collegamento della valvola gas; se l'anomalia non scompare dopo Reset sostituire la scheda.",
      "gravita": 3,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    },
    {
      "codice": "05",
      "descrizione": "Anomalia sonda mandata",
      "causa": "Sonda NTC di mandata interrotta, in corto o fuori range.",
      "soluzione": "Controllare cablaggio e connettore, misurare la resistenza e sostituire la sonda.",
      "gravita": 2,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    },
    {
      "codice": "06",
      "descrizione": "Anomalia sonda sanitario",
      "causa": "Sonda NTC sanitario guasta; viene inibita anche la funzione antigelo.",
      "soluzione": "Controllare cablaggio e connettore e sostituire la sonda sanitario.",
      "gravita": 2,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    },
    {
      "codice": "10",
      "descrizione": "Pressione impianto insufficiente",
      "causa": "Pressione dell'acqua nel circuito di riscaldamento sotto il valore minimo (1-1,2 bar).",
      "soluzione": "Ripristinare la pressione a 1-1,2 bar dal rubinetto di carico e verificare eventuali perdite.",
      "gravita": 2,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    },
    {
      "codice": "15",
      "descrizione": "Errore configurazione",
      "causa": "Incongruenza nel cablaggio elettrico o nella configurazione della scheda.",
      "soluzione": "Verificare il cablaggio e la corretta configurazione dell'apparecchio; l'anomalia rientra al ripristino delle condizioni.",
      "gravita": 3,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    },
    {
      "codice": "16",
      "descrizione": "Anomalia ventilatore",
      "causa": "Guasto meccanico o elettronico del ventilatore.",
      "soluzione": "Verificare il ventilatore e il relativo cablaggio, quindi premere Reset.",
      "gravita": 3,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    },
    {
      "codice": "20",
      "descrizione": "Blocco fiamma parassita",
      "causa": "Dispersione nel circuito di rilevazione o anomalia nel controllo fiamma.",
      "soluzione": "Verificare elettrodo, ceramica e cablaggi; premere Reset e sostituire la scheda se l'anomalia persiste.",
      "gravita": 3,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    },
    {
      "codice": "29",
      "descrizione": "Anomalia sonda fumi",
      "causa": "Sonda fumi guasta o fuori range.",
      "soluzione": "Verificare cablaggio e sonda fumi; l'apparecchio non parte finché l'anomalia persiste.",
      "gravita": 3,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    },
    {
      "codice": "37",
      "descrizione": "Basso valore di tensione alimentazione",
      "causa": "Tensione di rete inferiore ai limiti di corretto funzionamento dell'apparecchio.",
      "soluzione": "Verificare la tensione di alimentazione e la linea elettrica; l'apparecchio riparte al ripristino.",
      "gravita": 2,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    },
    {
      "codice": "43",
      "descrizione": "Blocco per perdita segnale di fiamma",
      "causa": "Ripetute perdite del segnale di fiamma in un tempo prestabilito (errori 38 ripetuti).",
      "soluzione": "Verificare elettrodo di rilevazione, alimentazione gas e condotti fumi; premere Reset (esegue un ciclo di postventilazione).",
      "gravita": 3,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    },
    {
      "codice": "49",
      "descrizione": "Blocco temperatura elevata su sonda ritorno",
      "causa": "Temperatura misurata dalla sonda di ritorno superiore a 90 °C per circolazione insufficiente.",
      "soluzione": "Verificare circolazione, pompa e valvola tre vie; il blocco è a riarmo manuale e rientra sotto 70 °C, poi premere Reset.",
      "gravita": 3,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    },
    {
      "codice": "60",
      "descrizione": "Anomalia circolatore bloccato",
      "causa": "Girante del circolatore bloccata o guasto elettrico.",
      "soluzione": "Eseguire lo sblocco del circolatore e verificare l'alimentazione; l'apparecchio riparte al ripristino.",
      "gravita": 3,
      "modelli": [
        "Victrix Tera 24",
        "Victrix Tera 28"
      ],
      "fonte": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf"
    }
  ],
  "Ferroli": [
    {
      "codice": "A01",
      "descrizione": "Mancata accensione del bruciatore",
      "causa": "Mancanza di gas, elettrodo di accensione/rivelazione difettoso, valvola gas guasta, pressione gas insufficiente, sifone o condotti aria/fumi ostruiti.",
      "soluzione": "Controllare afflusso e pressione del gas, pulire e posizionare l'elettrodo, verificare valvola gas, sifone e condotti fumi; premere Reset.",
      "gravita": 3,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    },
    {
      "codice": "A02",
      "descrizione": "Segnale fiamma presente con bruciatore spento",
      "causa": "Elettrodo di ionizzazione o relativo cablaggio in dispersione, elettrodo a massa o scheda guasta.",
      "soluzione": "Verificare cablaggio e integrità dell'elettrodo di ionizzazione, il collegamento a massa e la scheda.",
      "gravita": 3,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    },
    {
      "codice": "A05",
      "descrizione": "Anomalia ventilatore",
      "causa": "Mancanza di tensione di alimentazione 230 V, segnale tachimetrico interrotto o ventilatore danneggiato.",
      "soluzione": "Verificare il connettore a 5 poli, il segnale tachimetrico e il ventilatore.",
      "gravita": 3,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    },
    {
      "codice": "A06",
      "descrizione": "Mancanza fiamma dopo la fase di accensione",
      "causa": "Elettrodo di ionizzazione mal posizionato, fiamma instabile, condotti aria/fumi ostruiti o sifone ostruito.",
      "soluzione": "Controllare posizione e integrità dell'elettrodo, il bruciatore, i condotti fumi e il sifone.",
      "gravita": 3,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    },
    {
      "codice": "A08",
      "descrizione": "Intervento protezione sovratemperatura (sensore riscaldamento)",
      "causa": "Sensore di riscaldamento danneggiato, mancanza di circolazione d'acqua o presenza di aria nell'impianto.",
      "soluzione": "Verificare posizionamento e funzionamento del sensore, il circolatore e sfiatare l'impianto.",
      "gravita": 3,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    },
    {
      "codice": "A09",
      "descrizione": "Intervento protezione sovratemperatura (sensore ritorno)",
      "causa": "Sensore di ritorno danneggiato, mancanza di circolazione d'acqua o presenza di aria nell'impianto.",
      "soluzione": "Verificare posizionamento e funzionamento del sensore di ritorno, il circolatore e sfiatare l'impianto.",
      "gravita": 3,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    },
    {
      "codice": "A14",
      "descrizione": "Intervento sicurezza condotto evacuazione fumi",
      "causa": "Anomalia F07 generata 3 volte nelle ultime 24 ore.",
      "soluzione": "Verificare il condotto di evacuazione fumi e lo scambiatore, quindi riarmare l'apparecchio.",
      "gravita": 3,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    },
    {
      "codice": "F07",
      "descrizione": "Temperatura fumi elevata",
      "causa": "La sonda fumi rileva una temperatura eccessiva per scambiatore sporco o scarsa circolazione.",
      "soluzione": "Controllare e pulire lo scambiatore e verificare la sonda fumi.",
      "gravita": 3,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    },
    {
      "codice": "F10",
      "descrizione": "Anomalia sensore di mandata",
      "causa": "Sensore danneggiato oppure cablaggio in corto circuito o interrotto.",
      "soluzione": "Verificare il cablaggio o sostituire il sensore di mandata.",
      "gravita": 2,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    },
    {
      "codice": "F11",
      "descrizione": "Anomalia sensore di ritorno",
      "causa": "Sensore danneggiato oppure cablaggio in corto circuito o interrotto.",
      "soluzione": "Verificare il cablaggio o sostituire il sensore di ritorno.",
      "gravita": 2,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    },
    {
      "codice": "F12",
      "descrizione": "Anomalia sensore sanitario",
      "causa": "Sensore sanitario danneggiato oppure cablaggio in corto circuito o interrotto.",
      "soluzione": "Verificare il cablaggio o sostituire il sensore sanitario.",
      "gravita": 2,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    },
    {
      "codice": "F13",
      "descrizione": "Anomalia sonda fumi",
      "causa": "Sonda fumi danneggiata oppure cablaggio in corto circuito o interrotto.",
      "soluzione": "Verificare il cablaggio o sostituire la sonda fumi.",
      "gravita": 2,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    },
    {
      "codice": "F34",
      "descrizione": "Tensione di alimentazione inferiore a 170 V",
      "causa": "Problemi alla rete elettrica.",
      "soluzione": "Verificare l'impianto elettrico e la tensione di rete.",
      "gravita": 2,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    },
    {
      "codice": "F37",
      "descrizione": "Pressione acqua impianto non corretta",
      "causa": "Pressione troppo bassa oppure pressostato acqua non collegato o danneggiato.",
      "soluzione": "Caricare l'impianto e verificare il pressostato acqua.",
      "gravita": 2,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    },
    {
      "codice": "F41",
      "descrizione": "Intervento protezione massimo delta T",
      "causa": "Sensore di mandata o di ritorno danneggiato, mancanza di circolazione d'acqua o aria nell'impianto.",
      "soluzione": "Verificare i sensori, il circolatore e sfiatare l'impianto.",
      "gravita": 3,
      "modelli": [
        "Bluehelix Tech RRT 24 H",
        "Bluehelix Tech RRT 24 +"
      ],
      "fonte": "https://ferroli.lv/download/BLUEHELIX%20TECH%20RRT%2024.pdf"
    }
  ],
  "Beretta": [
    {
      "codice": "10",
      "descrizione": "Blocco mancanza fiamma (D)",
      "causa": "Assenza di fiamma dopo i tentativi di accensione: gas assente, elettrodo di accensione/rivelazione o valvola gas.",
      "soluzione": "Verificare alimentazione gas ed elettrodi, premere Reset; se persiste controllare la valvola gas.",
      "gravita": 3,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    },
    {
      "codice": "11",
      "descrizione": "Fiamma parassita (T)",
      "causa": "Segnale di fiamma rilevato a bruciatore spento per elettrodo, cablaggio o scheda.",
      "soluzione": "Verificare elettrodo, cablaggio e scheda; asciugare eventuale umidità.",
      "gravita": 3,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    },
    {
      "codice": "14",
      "descrizione": "Pressione minima ingresso gas (D)",
      "causa": "Pressione del gas in ingresso insufficiente o pressostato gas intervenuto.",
      "soluzione": "Verificare la pressione di rete e il pressostato gas, quindi riarmare.",
      "gravita": 3,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    },
    {
      "codice": "20",
      "descrizione": "Termostato limite",
      "causa": "Intervento del termostato limite per sovratemperatura, con pompa bloccata o circolazione insufficiente.",
      "soluzione": "Verificare pompa, valvole e circolazione, quindi riarmare il termostato.",
      "gravita": 3,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    },
    {
      "codice": "21",
      "descrizione": "Sonda fumi corto circuito (D)",
      "causa": "Sonda fumi in corto circuito o cablaggio danneggiato.",
      "soluzione": "Verificare il cablaggio e sostituire la sonda fumi.",
      "gravita": 3,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    },
    {
      "codice": "24",
      "descrizione": "Sonda mandata temperatura limite (D)",
      "causa": "Sonda di mandata oltre il limite di temperatura o sonda guasta.",
      "soluzione": "Verificare sonda e connettore; sostituire la sonda se fuori range.",
      "gravita": 3,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    },
    {
      "codice": "28",
      "descrizione": "Differenziale sonda ritorno-mandata (D)",
      "causa": "Delta di temperatura tra mandata e ritorno troppo elevato per scarsa circolazione.",
      "soluzione": "Verificare pompa e valvole, sfiatare l'impianto.",
      "gravita": 3,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    },
    {
      "codice": "29",
      "descrizione": "Sonda fumi sovratemperatura (D)",
      "causa": "Temperatura fumi troppo alta per scambiatore sporco o condotto ostruito.",
      "soluzione": "Pulire lo scambiatore e verificare il condotto fumi.",
      "gravita": 3,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    },
    {
      "codice": "34",
      "descrizione": "Ventilatore (inizio ciclo) / allarme pressostato aria (D)",
      "causa": "Ventilatore che non parte o pressostato aria che non commuta.",
      "soluzione": "Verificare ventilatore, pressostato aria e relativi tubetti.",
      "gravita": 3,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    },
    {
      "codice": "37",
      "descrizione": "Ventilatore in ciclo (alto numero di giri) (D)",
      "causa": "Ventilatore a giri troppo alti o condotto fumi ostruito.",
      "soluzione": "Verificare il ventilatore e pulire il condotto fumi.",
      "gravita": 3,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    },
    {
      "codice": "40",
      "descrizione": "Pressione impianto insufficiente (D)",
      "causa": "Pressione impianto sotto 0,4 bar; se la pressione è sufficiente il guasto è dovuto a mancanza di circolazione.",
      "soluzione": "Caricare a 1-1,5 bar; se il codice resta con pressione corretta verificare la circolazione.",
      "gravita": 2,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    },
    {
      "codice": "42",
      "descrizione": "Trasduttore pressione acqua (D)",
      "causa": "Trasduttore di pressione guasto o cablaggio difettoso.",
      "soluzione": "Verificare il cablaggio e sostituire il trasduttore di pressione.",
      "gravita": 2,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    },
    {
      "codice": "70",
      "descrizione": "Sonda primario corto circuito/aperta (D)",
      "causa": "Sonda del circuito primario interrotta o in corto circuito.",
      "soluzione": "Verificare il cablaggio e sostituire la sonda del primario.",
      "gravita": 3,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    },
    {
      "codice": "72",
      "descrizione": "Sonda ritorno corto circuito/aperta (D)",
      "causa": "Sonda di ritorno interrotta o in corto circuito.",
      "soluzione": "Verificare il cablaggio e sostituire la sonda di ritorno.",
      "gravita": 3,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    },
    {
      "codice": "91",
      "descrizione": "Pulizia scambiatore primario",
      "causa": "Scambiatore primario sporco o incrostato; manutenzione richiesta.",
      "soluzione": "Eseguire la pulizia dello scambiatore primario e la manutenzione dell'apparecchio.",
      "gravita": 2,
      "modelli": [
        "Exclusive Green E 25 C.S.I.",
        "Exclusive Green E 30 C.S.I.",
        "Exclusive Green E 35 C.S.I."
      ],
      "fonte": "https://www.berettaservice.it/istruzioni-e-manuali?action=download&key=Generic+Document%7CDoc-0097784%7C0&name=DOCUMENTS%2Ff2%2Fc6%2Ff2c6yss2ivzcvvd-hjmgk_dqfalzce35vtlujdgebsj.jxv"
    }
  ],
  "Baxi": [
    {
      "codice": "E109",
      "descrizione": "Presenza d'aria nel circuito di caldaia (anomalia temporanea)",
      "causa": "Aria nel circuito di caldaia o pompa non funzionante.",
      "soluzione": "Verificare il funzionamento e il cablaggio di alimentazione della pompa, sfiatare l'impianto.",
      "gravita": 2,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    },
    {
      "codice": "E110",
      "descrizione": "Intervento termostato di sicurezza per sovratemperatura",
      "causa": "Pompa bloccata, aria nel circuito di riscaldamento o termostato limite guasto.",
      "soluzione": "Verificare pompa e relativo cablaggio, integrità e continuità del termostato limite; riarmare.",
      "gravita": 3,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    },
    {
      "codice": "E117",
      "descrizione": "Pressione circuito idraulico troppo alta (> 2,7 bar)",
      "causa": "Pressione di carico eccessiva o vaso di espansione scarico.",
      "soluzione": "Verificare la pressione dell'impianto, scaricare fino al valore prescritto e controllare il vaso di espansione.",
      "gravita": 2,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    },
    {
      "codice": "E118",
      "descrizione": "Pressione circuito idraulico troppo bassa",
      "causa": "Pressione del circuito inferiore a 0,5 bar o pressostato idraulico difettoso.",
      "soluzione": "Riempire l'impianto fino alla pressione prescritta e verificare il pressostato idraulico.",
      "gravita": 2,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    },
    {
      "codice": "E125",
      "descrizione": "Intervento di sicurezza per mancanza di circolazione",
      "causa": "Circolazione insufficiente rilevata dalle sonde di temperatura (pompa bloccata o aria nel circuito).",
      "soluzione": "Verificare pompa e cablaggio di alimentazione, sfiatare l'impianto.",
      "gravita": 3,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    },
    {
      "codice": "E128",
      "descrizione": "Perdita di fiamma",
      "causa": "Elettrodo di rilevazione sporco o mal posizionato, cablaggio difettoso o ricircolo dei fumi.",
      "soluzione": "Verificare integrità e posizione dell'elettrodo, continuità del cavetto e controllare i ricircoli dei fumi.",
      "gravita": 3,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    },
    {
      "codice": "E129",
      "descrizione": "Perdita di fiamma in accensione",
      "causa": "Elettrodo di rilevazione o accensione difettoso, contatti o ricircolo dei fumi.",
      "soluzione": "Verificare integrità e posizione degli elettrodi, continuità dei cablaggi e controllare i ricircoli dei fumi.",
      "gravita": 3,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    },
    {
      "codice": "E130",
      "descrizione": "Intervento sonda NTC fumi per sovratemperatura",
      "causa": "Scarso scambio termico dello scambiatore acqua/fumi per calcare o scarsa circolazione.",
      "soluzione": "Verificare lo scambio termico e la circolazione, controllare la sonda NTC fumi.",
      "gravita": 3,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    },
    {
      "codice": "E133",
      "descrizione": "Mancata accensione (N° 5 tentativi)",
      "causa": "Rubinetto gas chiuso, aria nella linea gas, pressione insufficiente, elettrodi difettosi o scarico condensa ostruito.",
      "soluzione": "Verificare apertura del gas e pressione di alimentazione, elettrodi e scarico condensa; premere Reset.",
      "gravita": 3,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    },
    {
      "codice": "E134",
      "descrizione": "Valvola gas bloccata",
      "causa": "Pressione di alimentazione gas insufficiente, elettrodi di rilevazione/accensione o scheda elettronica.",
      "soluzione": "Verificare la pressione del gas e gli elettrodi; se necessario sostituire la scheda elettronica.",
      "gravita": 3,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    },
    {
      "codice": "E135",
      "descrizione": "Errore interno di scheda / collegamento valvola gas",
      "causa": "Collegamento della valvola gas alla scheda elettronica interrotto o scheda guasta.",
      "soluzione": "Verificare i collegamenti della valvola gas con la scheda; sostituire la scheda se necessario.",
      "gravita": 3,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    },
    {
      "codice": "E160",
      "descrizione": "Anomalia funzionamento ventilatore",
      "causa": "Ventilatore guasto o cablaggio di alimentazione scollegato dalla scheda.",
      "soluzione": "Verificare il funzionamento del ventilatore e il cablaggio di alimentazione verso la scheda elettronica.",
      "gravita": 3,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    },
    {
      "codice": "E317",
      "descrizione": "Frequenza di alimentazione elettrica errata",
      "causa": "Frequenza di rete anomala per cause esterne alla caldaia.",
      "soluzione": "Verificare la rete elettrica e contattare il fornitore di energia se l'anomalia è esterna.",
      "gravita": 2,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    },
    {
      "codice": "E384",
      "descrizione": "Fiamma parassita (anomalia interna)",
      "causa": "Segnale di fiamma rilevato a bruciatore spento per anomalia della valvola gas o della scheda.",
      "soluzione": "Controllare il corretto funzionamento della valvola gas e della scheda elettronica.",
      "gravita": 3,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    },
    {
      "codice": "E385",
      "descrizione": "Tensione di alimentazione troppo bassa",
      "causa": "Tensione di alimentazione inferiore a 175 V.",
      "soluzione": "Verificare la tensione di rete e contattare il fornitore di energia se il calo è dovuto a cause esterne.",
      "gravita": 2,
      "modelli": [
        "Luna Duo-tec E 24",
        "Luna Duo-tec E 28",
        "Luna Duo-tec E 33",
        "Luna Duo-tec E 40"
      ],
      "fonte": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf"
    }
  ],
  "Fondital": [
    {
      "codice": "E01",
      "descrizione": "Mancata accensione del bruciatore (blocco)",
      "causa": "Assenza di gas in rete o rubinetto chiuso; valvola gas scollegata o guasta; elettrodo o trasformatore di accensione guasti; scheda elettronica guasta.",
      "soluzione": "Verificare l'apertura del rubinetto gas e la presenza di gas; premere RESET. Se il blocco si ripete, controllare valvola gas, elettrodo di accensione/rilevazione e scheda elettronica.",
      "gravita": 3,
      "modelli": [
        "Antea Condensing KC 24",
        "Antea Condensing KC 28",
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    },
    {
      "codice": "E02",
      "descrizione": "Temperatura di mandata superiore al valore massimo ammissibile",
      "causa": "Pompa di circolazione guasta o bloccata; termostato fumi intervenuto per scarso tiraggio, condotto ostruito o termostato guasto.",
      "soluzione": "Verificare la pompa e la circolazione; controllare camino, griglie di aerazione e condotti fumi; sostituire pompa o termostato fumi se guasti.",
      "gravita": 3,
      "modelli": [
        "Antea Condensing KC 24",
        "Antea Condensing KC 28",
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    },
    {
      "codice": "E03",
      "descrizione": "Pressostato fumi senza consenso",
      "causa": "Pressostato fumi guasto; tubi in silicone scollegati o danneggiati; aspirazione aria o scarico fumi insufficienti; ventilatore scollegato o guasto; scheda elettronica guasta.",
      "soluzione": "Verificare pressostato e tubi in silicone, pulire o sostituire i condotti aria/fumi, controllare ventilatore e scheda.",
      "gravita": 3,
      "modelli": [
        "Antea Condensing KC 24",
        "Antea Condensing KC 28",
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    },
    {
      "codice": "E04",
      "descrizione": "Pressione dell'acqua nell'impianto di riscaldamento insufficiente",
      "causa": "Impianto recentemente sfiatato o con perdite; trasduttore di pressione scollegato o guasto.",
      "soluzione": "Riempire l'impianto a 1-1,3 bar a freddo dal rubinetto di carico e richiuderlo. Se l'errore si ripete, cercare perdite e verificare il trasduttore.",
      "gravita": 2,
      "modelli": [
        "Antea Condensing KC 24",
        "Antea Condensing KC 28",
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    },
    {
      "codice": "E05",
      "descrizione": "Guasto sonda di mandata",
      "causa": "Sonda di mandata scollegata elettricamente o guasta.",
      "soluzione": "Verificare il cablaggio e ricollegare la sonda; se fuori tolleranza sostituirla.",
      "gravita": 2,
      "modelli": [
        "Antea Condensing KC 24",
        "Antea Condensing KC 28",
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    },
    {
      "codice": "E06",
      "descrizione": "Guasto sonda sanitario (modelli KC)",
      "causa": "Sonda sanitario scollegata elettricamente o guasta.",
      "soluzione": "Verificare il cablaggio e ricollegare la sonda; sostituirla se guasta.",
      "gravita": 2,
      "modelli": [
        "Antea Condensing KC 24",
        "Antea Condensing KC 28",
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    },
    {
      "codice": "E07",
      "descrizione": "Guasto sonda fumi",
      "causa": "Sonda fumi scollegata elettricamente o guasta.",
      "soluzione": "Verificare il cablaggio e ricollegare la sonda; sostituirla se guasta.",
      "gravita": 2,
      "modelli": [
        "Antea Condensing KC 24",
        "Antea Condensing KC 28",
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    },
    {
      "codice": "E09",
      "descrizione": "Pressione impianto troppo vicina al limite massimo",
      "causa": "Durante un caricamento manuale è stata ripristinata una pressione troppo vicina al valore di scarico della valvola di sicurezza.",
      "soluzione": "Svuotare progressivamente l'impianto fino alla scomparsa del simbolo di errore.",
      "gravita": 2,
      "modelli": [
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    },
    {
      "codice": "E15",
      "descrizione": "Guasto sonda di ritorno",
      "causa": "Sonda di ritorno scollegata o guasta.",
      "soluzione": "Verificare il cablaggio e ricollegare la sonda; sostituirla se guasta.",
      "gravita": 2,
      "modelli": [
        "Antea Condensing KC 24",
        "Antea Condensing KC 28",
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    },
    {
      "codice": "E40",
      "descrizione": "Guasto ventilatore",
      "causa": "Ventilatore scollegato o guasto.",
      "soluzione": "Verificare il cablaggio e ricollegare il ventilatore; sostituirlo se guasto.",
      "gravita": 3,
      "modelli": [
        "Antea Condensing KC 24",
        "Antea Condensing KC 28",
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    },
    {
      "codice": "E80",
      "descrizione": "Delta T tra mandata e ritorno fuori dai limiti",
      "causa": "Sonde di mandata e/o ritorno guaste; tubo di by-pass ostruito; valvola di by-pass non montata o montata male; circuito primario dello scambiatore ostruito.",
      "soluzione": "Verificare e sostituire le sonde; liberare o sostituire il tubo di by-pass; ripristinare la valvola di by-pass; pulire o sostituire lo scambiatore.",
      "gravita": 2,
      "modelli": [
        "Antea Condensing KC 24",
        "Antea Condensing KC 28",
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    },
    {
      "codice": "E86",
      "descrizione": "Temperatura di mandata in aumento troppo rapido",
      "causa": "Pompa bloccata o guasta; aria presente nell'impianto di riscaldamento.",
      "soluzione": "Sbloccare o sostituire la pompa; sfiatare caldaia e impianto aprendo gli sfiati su scambiatore e pompa.",
      "gravita": 3,
      "modelli": [
        "Antea Condensing KC 24",
        "Antea Condensing KC 28",
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    },
    {
      "codice": "E87",
      "descrizione": "Temperatura di ritorno in aumento troppo rapido",
      "causa": "Circolazione di acqua estranea in caldaia; aria nell'impianto; pompa bloccata o guasta; scarico condensa intasato; sonda fumi difettosa.",
      "soluzione": "Verificare assenza di altre fonti di calore in cascata; sfiatare l'impianto; sbloccare o sostituire la pompa; liberare lo scarico condensa; sostituire la sonda fumi.",
      "gravita": 3,
      "modelli": [
        "Antea Condensing KC 24",
        "Antea Condensing KC 28",
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    },
    {
      "codice": "E98",
      "descrizione": "Raggiunto il numero massimo di sblocchi dall'interfaccia della caldaia",
      "causa": "L'utente ha raggiunto il numero massimo di errori resettabili dalla caldaia.",
      "soluzione": "Resettare l'interfaccia disinserendo la caldaia dall'alimentazione elettrica.",
      "gravita": 2,
      "modelli": [
        "Antea Condensing KC 24",
        "Antea Condensing KC 28",
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    },
    {
      "codice": "E99",
      "descrizione": "Raggiunto il numero massimo di sblocchi da Comando Remoto",
      "causa": "L'utente ha raggiunto il numero massimo di tentativi di reset da Comando Remoto.",
      "soluzione": "Resettare l'interfaccia disinserendo la caldaia dall'alimentazione elettrica.",
      "gravita": 2,
      "modelli": [
        "Antea Condensing KC 24",
        "Antea Condensing KC 28",
        "Itaca KC 28"
      ],
      "fonte": "https://www.fondital.com/downloads/3876/4521/IST_ITACA_CONDENSING_ERP_GAR_PARA_AEE_IT.pdf"
    }
  ],
  "Biasi": [
    {
      "codice": "E01",
      "descrizione": "Blocco di sicurezza per mancata accensione",
      "causa": "Assenza di gas, elettrodo di accensione/rilevazione sporco o guasto, valvola gas che non apre, scheda di accensione guasta.",
      "soluzione": "Verificare l'apertura del rubinetto gas e la presenza di gas; pulire l'elettrodo e verificarne la distanza; premere il tasto di ripristino. Se il blocco persiste, controllare valvola gas e scheda.",
      "gravita": 3,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    },
    {
      "codice": "E02",
      "descrizione": "Blocco per intervento termostato di sicurezza",
      "causa": "Sovratemperatura del circuito primario per circolazione insufficiente, pompa ferma o valvole chiuse; termostato di sicurezza intervenuto.",
      "soluzione": "Verificare pompa, circolazione e valvole di zona; attendere il raffreddamento e riarmare il termostato, poi premere il tasto di ripristino.",
      "gravita": 3,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    },
    {
      "codice": "E03",
      "descrizione": "Blocco generico",
      "causa": "Anomalia non catalogata o guasto interno della scheda elettronica.",
      "soluzione": "Premere il tasto di ripristino; se il blocco si ripete, togliere tensione per un minuto e verificare la scheda elettronica.",
      "gravita": 3,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    },
    {
      "codice": "E04",
      "descrizione": "Mancanza circolazione pompa, pressione impianto insufficiente o superiore a 3 bar, sensore pressione acqua non collegato",
      "causa": "Impianto scarico o perdita; pompa bloccata; pressione superiore a 3 bar; sensore di pressione scollegato o guasto.",
      "soluzione": "Ripristinare la pressione a 1-1,5 bar a freddo; sbloccare la pompa; verificare il sensore di pressione e il suo cablaggio; controllare il vaso di espansione se la pressione sale.",
      "gravita": 2,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    },
    {
      "codice": "E05",
      "descrizione": "Anomalia controllo ventilatore",
      "causa": "Ventilatore fermo o non a regime, tubetti del pressostato fumi staccati o ostruiti, pressostato guasto.",
      "soluzione": "Verificare che il ventilatore giri all'avvio, controllare i tubetti in silicone e il pressostato fumi.",
      "gravita": 2,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    },
    {
      "codice": "E06",
      "descrizione": "Guasto sonda NTC mandata riscaldamento",
      "causa": "Sonda NTC di mandata interrotta, in corto o fuori tolleranza; connettore scollegato.",
      "soluzione": "Verificare il cablaggio e la resistenza della sonda; sostituirla se fuori tolleranza.",
      "gravita": 2,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    },
    {
      "codice": "E07",
      "descrizione": "Guasto sonda NTC sanitario / guasto sonda bollitore",
      "causa": "Sonda sanitaria o sonda bollitore interrotta, in corto o fuori tolleranza.",
      "soluzione": "Verificare cablaggio e resistenza della sonda; sostituirla se guasta.",
      "gravita": 2,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    },
    {
      "codice": "E08",
      "descrizione": "Guasto sonda NTC esterna",
      "causa": "Sonda esterna installata scollegata o guasta.",
      "soluzione": "Verificare il cablaggio della sonda esterna e sostituirla se guasta.",
      "gravita": 1,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    },
    {
      "codice": "E10",
      "descrizione": "Blocco per intervento sonda e termofusibile fumi",
      "causa": "Sovratemperatura dei fumi per scambiatore sporco, condotto di scarico ostruito o sonda fumi guasta.",
      "soluzione": "Verificare e pulire scambiatore e condotto fumi; sostituire la sonda fumi se guasta.",
      "gravita": 3,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    },
    {
      "codice": "E11",
      "descrizione": "Presenza fiamma parassita",
      "causa": "Rilevazione di fiamma a bruciatore spento: elettrodo umido o ossidato, valvola gas che non chiude, scheda guasta.",
      "soluzione": "Asciugare o sostituire l'elettrodo, verificare la tenuta della valvola gas e la scheda di rilevazione fiamma.",
      "gravita": 3,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    },
    {
      "codice": "E12",
      "descrizione": "Guasto sonda NTC ritorno",
      "causa": "Sonda NTC di ritorno interrotta, in corto o fuori tolleranza.",
      "soluzione": "Verificare il cablaggio e la resistenza della sonda di ritorno; sostituirla se guasta.",
      "gravita": 2,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    },
    {
      "codice": "E14",
      "descrizione": "Pompa in avaria o temperatura primario oltre 105 °C / mancanza di circolazione da gradiente di temperatura (>2 K/s)",
      "causa": "Pompa bloccata o guasta, circolazione assente, impianto chiuso o aria nel circuito primario.",
      "soluzione": "Sbloccare o sostituire la pompa, aprire le valvole di zona, sfiatare l'impianto e verificare la circolazione.",
      "gravita": 3,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    },
    {
      "codice": "E16",
      "descrizione": "Intervento per sovratemperatura fumi letta da NTC",
      "causa": "Temperatura fumi troppo elevata per scambiatore incrostato, condotto ostruito o combustione non corretta.",
      "soluzione": "Pulire scambiatore e bruciatore, verificare il condotto fumi e la regolazione della combustione.",
      "gravita": 3,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    },
    {
      "codice": "E18",
      "descrizione": "Non sopraggiunto delta T riscaldamento all'accensione",
      "causa": "All'accensione non si verifica l'incremento di temperatura atteso: circolazione assente, pompa inefficiente o sonde non corrette.",
      "soluzione": "Verificare pompa, circolazione e sonde di mandata/ritorno; premere il tasto di ripristino.",
      "gravita": 3,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    },
    {
      "codice": "E25",
      "descrizione": "Perdita fiamma per più di 6 volte consecutive",
      "causa": "Perdite di fiamma ripetute per pressione gas irregolare, elettrodo di rilevazione inefficiente, ricircolo fumi o combustione non corretta.",
      "soluzione": "Verificare pressione gas, pulire/sostituire l'elettrodo di rilevazione, controllare scarico fumi e combustione; premere il ripristino.",
      "gravita": 3,
      "modelli": [
        "Rinnova ADAPTIVE 25S",
        "Rinnova ADAPTIVE 30S",
        "Rinnova ADAPTIVE 35S"
      ],
      "fonte": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf"
    }
  ],
  "Sime": [
    {
      "codice": "ALL 01",
      "descrizione": "Anomalia scarico fumi",
      "causa": "Camera aperta: intervento del termostato fumi. Camera stagna: intervento del pressostato fumi. Causati da scarico o aspirazione ostruita, scarsa ventilazione o pressostato/termostato guasto.",
      "soluzione": "Verificare canna fumaria, condotto di scarico, aperture di aerazione e dispositivo di controllo evacuazione fumi; la caldaia ritenta l'accensione dopo un fermo forzato.",
      "gravita": 3,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    },
    {
      "codice": "ALL 02",
      "descrizione": "Anomalia bassa pressione acqua",
      "causa": "Pressione rilevata dal trasduttore inferiore a 0,5 bar: impianto scarico o perdita.",
      "soluzione": "Aprire la manopola di carico telescopica e portare la pressione a 1-1,5 bar, poi richiuderla. Se il caricamento va ripetuto, verificare la tenuta dell'impianto.",
      "gravita": 2,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    },
    {
      "codice": "ALL 03",
      "descrizione": "Anomalia alta pressione acqua",
      "causa": "Pressione rilevata dal trasduttore superiore a 2,8 bar: vaso di espansione scarico, rubinetto di carico aperto o surriscaldamento.",
      "soluzione": "Verificare vaso di espansione e chiusura del rubinetto di carico; scaricare l'impianto al valore corretto.",
      "gravita": 2,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    },
    {
      "codice": "ALL 04",
      "descrizione": "Anomalia sonda sanitario",
      "causa": "Sonda sanitario aperta o cortocircuitata.",
      "soluzione": "La caldaia funziona ma non modula in sanitario: verificare cablaggio e resistenza della sonda e sostituirla se guasta.",
      "gravita": 2,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    },
    {
      "codice": "ALL 05",
      "descrizione": "Anomalia sonda riscaldamento",
      "causa": "Sonda riscaldamento (SM) aperta o cortocircuitata.",
      "soluzione": "La caldaia si ferma: verificare cablaggio e resistenza della sonda di riscaldamento e sostituirla se guasta.",
      "gravita": 3,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    },
    {
      "codice": "ALL 06",
      "descrizione": "Blocco fiamma",
      "causa": "Il controllo fiamma non ha rilevato fiamma al termine della sequenza di accensione o ha perso la visibilità della fiamma.",
      "soluzione": "Premere il tasto dei comandi per far ripartire la caldaia; se il blocco si ripete, verificare gas, elettrodo di rilevazione e combustione.",
      "gravita": 3,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    },
    {
      "codice": "ALL 07",
      "descrizione": "Anomalia termostato sicurezza",
      "causa": "Apertura della linea di collegamento del termostato di sicurezza per sovratemperatura del primario.",
      "soluzione": "La pompa resta forzata per un minuto; se il termostato non si richiude la caldaia si ferma. Premere il tasto dei comandi e verificare termostato e circolazione.",
      "gravita": 3,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    },
    {
      "codice": "ALL 08",
      "descrizione": "Anomalia fiamma parassita",
      "causa": "Il circuito di rilevazione riconosce fiamma in fasi in cui non dovrebbe essere presente: guasto del circuito di rilevazione, elettrodo o scheda.",
      "soluzione": "Verificare elettrodo, cablaggio e scheda di controllo fiamma; sostituire i componenti guasti.",
      "gravita": 3,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    },
    {
      "codice": "ALL 09",
      "descrizione": "Anomalia circolazione acqua",
      "causa": "Mancanza di circolazione nel circuito primario rilevata dal flussostato; pompa ferma, impianto chiuso o ostruito.",
      "soluzione": "Se l'anomalia persiste un minuto la caldaia esegue un fermo di sei minuti. Verificare pompa, valvole e ostruzioni dell'impianto.",
      "gravita": 2,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    },
    {
      "codice": "ALL 10",
      "descrizione": "Anomalia sonda ausiliaria",
      "causa": "Sonda bollitore, sonda antigelo o sonda ingresso sanitario aperta o cortocircuitata, secondo la configurazione.",
      "soluzione": "Verificare cablaggio e resistenza della sonda interessata e sostituirla se guasta.",
      "gravita": 2,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    },
    {
      "codice": "ALL 11",
      "descrizione": "Anomalia modulatore",
      "causa": "Modulatore della valvola gas scollegato: corrente al modulatore nulla durante il funzionamento.",
      "soluzione": "La caldaia funziona alla minima potenza; ricollegare il modulatore. L'anomalia si disattiva al ricollegamento o allo spegnimento del bruciatore.",
      "gravita": 2,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    },
    {
      "codice": "ALL 12",
      "descrizione": "Anomalia configurazione stagna/aperta",
      "causa": "Incongruenza tra il valore impostato dall'installatore nel parametro PAR 1 e l'autoriconoscimento effettuato dalla scheda.",
      "soluzione": "Riconfigurare il PAR 1 in base al tipo di camera; la caldaia non funziona finché l'anomalia non viene disattivata.",
      "gravita": 3,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    },
    {
      "codice": "ALL 20",
      "descrizione": "Intervento termostato sicurezza prima zona miscelata",
      "causa": "Intervento del termostato di sicurezza della zona 1 miscelata con schedino ZONA MIX installato.",
      "soluzione": "La caldaia continua il funzionamento; verificare il termostato di sicurezza e la valvola miscelatrice della zona.",
      "gravita": 2,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    },
    {
      "codice": "ALL 21",
      "descrizione": "Guasto sonda mandata prima zona miscelata",
      "causa": "Sonda di mandata della zona 1 miscelata aperta o cortocircuitata.",
      "soluzione": "La caldaia continua il funzionamento; verificare cablaggio e sonda di mandata della zona e sostituirla se guasta.",
      "gravita": 2,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    },
    {
      "codice": "ALL 23",
      "descrizione": "Guasto sonda mandata seconda zona miscelata",
      "causa": "Sonda di mandata della zona 2 miscelata aperta o cortocircuitata.",
      "soluzione": "La caldaia continua il funzionamento; verificare cablaggio e sonda di mandata della zona e sostituirla se guasta.",
      "gravita": 2,
      "modelli": [
        "Murelle EV 25",
        "Murelle EV 30"
      ],
      "fonte": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT"
    }
  ],
  "Unical": [
    {
      "codice": "F1",
      "descrizione": "Termostato di sicurezza intervenuto",
      "causa": "Intervento del termostato di sicurezza per sovratemperatura del circuito primario.",
      "soluzione": "Premere il pulsante di sblocco sul pannello e verificare che termostato e collegamenti non siano interrotti.",
      "gravita": 3,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    },
    {
      "codice": "F4",
      "descrizione": "Blocco per mancanza gas o mancata accensione del bruciatore",
      "causa": "Assenza di gas o elettrodo di accensione/rilevazione inefficiente.",
      "soluzione": "Verificare l'alimentazione del gas e il buon funzionamento dell'elettrodo di accensione/rilevazione; premere il pulsante di sblocco.",
      "gravita": 3,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    },
    {
      "codice": "F6",
      "descrizione": "Alta temperatura",
      "causa": "Temperatura di caldaia troppo elevata per circolatore inefficiente o scambiatore ostruito.",
      "soluzione": "Verificare il funzionamento del circolatore ed eventualmente pulire lo scambiatore.",
      "gravita": 3,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    },
    {
      "codice": "F8",
      "descrizione": "Mancanza acqua",
      "causa": "Pressione acqua insufficiente con intervento del pressostato di minima pressione.",
      "soluzione": "Riempire il circuito di riscaldamento a 1-1,3 bar e attendere il rientro nei limiti; controllare collegamenti e pressostato di minima.",
      "gravita": 3,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    },
    {
      "codice": "F09",
      "descrizione": "Sonda esterna interrotta",
      "causa": "Sonda esterna scollegata o guasta (se installata).",
      "soluzione": "Verificare il cablaggio e sostituire la sonda esterna se guasta.",
      "gravita": 1,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    },
    {
      "codice": "F12",
      "descrizione": "Sensore riscaldamento in avaria",
      "causa": "Sonda di riscaldamento guasta o collegamenti difettosi.",
      "soluzione": "Verificare l'efficienza della sonda con la tabella resistenza/temperatura e i collegamenti; sostituirla se fuori tolleranza.",
      "gravita": 3,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    },
    {
      "codice": "F13",
      "descrizione": "Sensore sanitario in avaria",
      "causa": "Sonda sanitaria guasta o collegamenti difettosi.",
      "soluzione": "Verificare l'efficienza della sonda con la tabella resistenza/temperatura e i collegamenti; sostituirla se fuori tolleranza.",
      "gravita": 2,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    },
    {
      "codice": "F14",
      "descrizione": "Sonda di ritorno ausiliaria interrotta (SRR)",
      "causa": "Sensore ausiliario di ritorno scollegato o guasto.",
      "soluzione": "Verificare il cablaggio e sostituire il sensore ausiliario se guasto.",
      "gravita": 2,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    },
    {
      "codice": "F15",
      "descrizione": "Circolazione acqua insufficiente (delta T > 35 °C)",
      "causa": "Circolatore inefficiente, ostruzioni dell'impianto di riscaldamento o scambiatore sanitario incrostato.",
      "soluzione": "Verificare il circolatore e la sua velocità, rimuovere le ostruzioni dell'impianto e pulire lo scambiatore sanitario.",
      "gravita": 2,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    },
    {
      "codice": "F16",
      "descrizione": "Congelamento scambiatore",
      "causa": "Sensore riscaldamento con temperatura inferiore a 2 °C: rischio di congelamento dello scambiatore.",
      "soluzione": "Togliere tensione, chiudere il rubinetto del gas e scongelare con cautela lo scambiatore; l'accensione resta inibita fino a 5 °C.",
      "gravita": 3,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    },
    {
      "codice": "F21",
      "descrizione": "Scarsa circolazione acqua",
      "causa": "Circolatore fermo o a velocità insufficiente, ostruzioni o impianto chiuso.",
      "soluzione": "Verificare funzionamento e velocità del circolatore, eliminare ostruzioni e verificare l'apertura dell'impianto.",
      "gravita": 2,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    },
    {
      "codice": "F22",
      "descrizione": "Errato posizionamento sensori",
      "causa": "Sensori di mandata e ritorno invertiti.",
      "soluzione": "Verificare i cablaggi dei sensori di mandata e ritorno e ripristinare il collegamento corretto.",
      "gravita": 2,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    },
    {
      "codice": "F24",
      "descrizione": "Velocità fuori controllo: velocità ventilatore non raggiunta",
      "causa": "Ventilatore guasto o connessioni elettriche difettose.",
      "soluzione": "Verificare il funzionamento del ventilatore e le connessioni.",
      "gravita": 3,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    },
    {
      "codice": "F44",
      "descrizione": "Pressione acqua anomala (lettura trasduttore)",
      "causa": "Trasduttore di pressione guasto o valore fuori dai limiti standard.",
      "soluzione": "Attendere il rientro dei valori nei limiti o sostituire il trasduttore di pressione.",
      "gravita": 2,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    },
    {
      "codice": "F45",
      "descrizione": "Sovrapressione acqua",
      "causa": "Pressione impianto superiore a 2,5 bar per vaso di espansione scarico, rubinetto di carico aperto o lettura errata del trasduttore.",
      "soluzione": "Attendere il rientro sotto 2 bar (reset automatico); verificare vaso di espansione e rubinetto di carico; sostituire il trasduttore se il valore è errato.",
      "gravita": 2,
      "modelli": [
        "Kone R 24",
        "Kone C 24"
      ],
      "fonte": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf"
    }
  ],
  "Italtherm": [
    {
      "codice": "E01",
      "descrizione": "Mancata accensione: fiamma spenta o non accesa",
      "causa": "Caldaia appena installata con gas misto ad aria, oppure fiamma spenta/non accesa per problemi di combustione o bruciatore.",
      "soluzione": "Ripetere l'accensione premendo il tasto reset (max 5 tentativi in 24 ore; togliere tensione 30 secondi per altri 5). In caso di blocchi frequenti verificare combustione e pulizia del bruciatore.",
      "gravita": 3,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    },
    {
      "codice": "E02",
      "descrizione": "Intervento del termostato di sicurezza per surriscaldamento",
      "causa": "Caldaia surriscaldata: insufficiente circolazione nel circuito primario o potenza massima di riscaldamento eccessiva per l'impianto.",
      "soluzione": "Premere il tasto reset; se il blocco si ripete attendere 20-30 minuti di raffreddamento e ritentare. Verificare termostato di sicurezza, circolazione e potenza massima.",
      "gravita": 3,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    },
    {
      "codice": "E03",
      "descrizione": "Incorretto deflusso dei fumi",
      "causa": "Deflusso fumi non corretto anche momentaneo: canna fumaria, condotto di scarico o aperture di aerazione inefficienti, dispositivo di controllo evacuazione fumi intervenuto.",
      "soluzione": "Premere il tasto reset; se il blocco persiste verificare canna fumaria, condotto di scarico, aperture di aerazione e dispositivo di controllo fumi.",
      "gravita": 3,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    },
    {
      "codice": "E05",
      "descrizione": "Guasto sonda temperatura mandata impianto",
      "causa": "Sonda di mandata guasta o cablaggio difettoso.",
      "soluzione": "Verificare i cablaggi della sonda di mandata e sostituire la sonda.",
      "gravita": 2,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    },
    {
      "codice": "E06",
      "descrizione": "Guasto sonda temperatura sanitario",
      "causa": "Sonda sanitario guasta o cablaggio difettoso.",
      "soluzione": "Verificare i cablaggi della sonda sanitario e sostituire la sonda.",
      "gravita": 2,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    },
    {
      "codice": "E08",
      "descrizione": "Raggiunto il numero massimo di blocchi per perdita fiamma",
      "causa": "Problema ricorrente di combustione o al bruciatore: rilevamento fiamma perso più volte consecutive.",
      "soluzione": "Premere il tasto reset; se il blocco si ripete contattare il Servizio Assistenza.",
      "gravita": 3,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    },
    {
      "codice": "E09",
      "descrizione": "Richiesta di manutenzione periodica",
      "causa": "È giunto il momento della manutenzione ordinaria della caldaia.",
      "soluzione": "Contattare il Servizio Assistenza. Il segnale è un promemoria e la caldaia resta operativa; può essere nascosto per alcuni giorni (max 3 volte).",
      "gravita": 1,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    },
    {
      "codice": "E10",
      "descrizione": "Pressione impianto insufficiente (intervento pressostato di minima)",
      "causa": "Pressione dell'impianto troppo bassa, spesso per perdite o dopo lo spurgo dei radiatori.",
      "soluzione": "Ripristinare la pressione corretta a 1-1,5 bar. Se la pressione a freddo diminuisce nel tempo, cercare una perdita nell'impianto.",
      "gravita": 2,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    },
    {
      "codice": "E15",
      "descrizione": "Errore impostazione parametro 33",
      "causa": "Il parametro 33 è impostato su un valore che prevede la sonda di ritorno impianto, non implementata su questo modello.",
      "soluzione": "Impostare il parametro 33 ad un valore consentito.",
      "gravita": 1,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    },
    {
      "codice": "E17",
      "descrizione": "Anomalia pulsanti",
      "causa": "L'elettronica ha rilevato la pressione di un pulsante per più di 30 secondi (pulsante incastrato o tastiera sporca).",
      "soluzione": "Controllare eventuali pulsanti incastrati, togliere e ridare alimentazione dopo alcuni minuti; pulire tastiera in gomma e contatti della scheda.",
      "gravita": 2,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    },
    {
      "codice": "E22",
      "descrizione": "Dati memorizzati non coerenti",
      "causa": "Dati in memoria non coerenti: anomalia ai dispositivi interni o alimentazione elettrica fuori tolleranza.",
      "soluzione": "Togliere e ridare alimentazione dopo alcuni minuti; se il blocco persiste rifare le regolazioni della caldaia o sostituire la scheda di gestione.",
      "gravita": 2,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    },
    {
      "codice": "E31",
      "descrizione": "Errore di comunicazione tra Comando Remoto e caldaia",
      "causa": "Dati scambiati non conformi al protocollo: linea elettrica del Comando Remoto disturbata, connessione difettosa o cavo oltre 50 metri.",
      "soluzione": "Togliere e ridare alimentazione dopo 30 secondi e verificare il modo Estate; controllare il cablaggio del Comando Remoto.",
      "gravita": 2,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    },
    {
      "codice": "E35",
      "descrizione": "Fiamma parassita",
      "causa": "L'elettronica ha rilevato fiamma nel bruciatore in un momento in cui non è prevista: valvola gas che non chiude o elettronica di controllo fiamma guasta.",
      "soluzione": "Attendere il ripristino automatico (5 minuti) o premere reset; se persiste verificare valvola gas e sezione controllo fiamma.",
      "gravita": 3,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    },
    {
      "codice": "E39",
      "descrizione": "Sospetto congelamento",
      "causa": "Dopo una mancanza di energia la caldaia ha rilevato temperature delle sonde riscaldamento e sanitario uguali o inferiori a 0 °C.",
      "soluzione": "La caldaia inibisce l'accensione e attiva il circolatore; se le temperature risalgono oltre +1 °C l'allarme scompare. Altrimenti individuare e sostituire le parti danneggiate dal gelo.",
      "gravita": 3,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    },
    {
      "codice": "E42",
      "descrizione": "Errore di sistema",
      "causa": "Anomalia ai dispositivi interni della caldaia o alimentazione elettrica di rete fuori tolleranza.",
      "soluzione": "Indagare il guasto secondo la documentazione tecnica riservata ai centri di assistenza; verificare la tensione di alimentazione.",
      "gravita": 3,
      "modelli": [
        "City Class 24 C NOx",
        "City Class 28 C NOx"
      ],
      "fonte": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf"
    }
  ],
  "Riello": [
    {
      "codice": "10",
      "descrizione": "Blocco per mancanza fiamma",
      "causa": "Mancanza o insufficienza di gas, elettrodo di accensione/rilevazione sporco o guasto, valvola gas che non apre.",
      "soluzione": "Verificare rubinetto e pressione del gas, pulire o sostituire l'elettrodo e premere Reset; se il blocco persiste richiedere l'intervento del tecnico.",
      "gravita": 3,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    },
    {
      "codice": "11",
      "descrizione": "Fiamma parassita",
      "causa": "Segnale di fiamma presente a bruciatore spento: elettrodo umido o sporco, valvola gas che non chiude, scheda elettronica.",
      "soluzione": "Asciugare e pulire l'elettrodo, verificare la tenuta della valvola gas e la scheda, quindi premere Reset.",
      "gravita": 3,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    },
    {
      "codice": "14",
      "descrizione": "Pressione minima ingresso gas (allarme definitivo)",
      "causa": "Pressione del gas inferiore al minimo ammesso dalla caldaia.",
      "soluzione": "Verificare la pressione dinamica di rete e il rubinetto del gas; se insufficiente contattare il distributore o il tecnico.",
      "gravita": 3,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    },
    {
      "codice": "20",
      "descrizione": "Intervento termostato limite",
      "causa": "Sovratemperatura del circuito primario per circolazione insufficiente, pompa bloccata, aria nell'impianto o valvole chiuse.",
      "soluzione": "Verificare circolatore e valvole, sfiatare l'impianto e riarmare il termostato a caldaia fredda.",
      "gravita": 3,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    },
    {
      "codice": "21",
      "descrizione": "Sonda fumi in cortocircuito",
      "causa": "Sonda fumi o relativo cablaggio in cortocircuito.",
      "soluzione": "Verificare il cablaggio e sostituire la sonda fumi.",
      "gravita": 3,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    },
    {
      "codice": "28",
      "descrizione": "Differenziale sonde ritorno-mandata",
      "causa": "Differenza di temperatura tra mandata e ritorno troppo elevata per scarsa circolazione, pompa o scambiatore ostruito.",
      "soluzione": "Verificare pompa, filtri e scambiatore; sfiatare l'impianto.",
      "gravita": 3,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    },
    {
      "codice": "29",
      "descrizione": "Sonda fumi in sovratemperatura",
      "causa": "Temperatura fumi eccessiva per scambiatore sporco, condotto fumi ostruito o sonda difettosa.",
      "soluzione": "Pulire scambiatore e condotti fumi e verificare la sonda fumi.",
      "gravita": 3,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    },
    {
      "codice": "34",
      "descrizione": "Ventilatore non rilevato all'avvio del ciclo",
      "causa": "Ventilatore bloccato o guasto, cablaggio o segnale tachimetrico interrotto.",
      "soluzione": "Verificare ventilatore, connettori e segnale tachimetrico; sostituire il ventilatore se guasto.",
      "gravita": 3,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    },
    {
      "codice": "37",
      "descrizione": "Ventilatore in ciclo ad alto numero di giri",
      "causa": "Ventilatore guasto o ostruito, segnale tachimetrico anomalo.",
      "soluzione": "Pulire e verificare il ventilatore e il relativo cablaggio.",
      "gravita": 3,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    },
    {
      "codice": "40",
      "descrizione": "Pressione impianto insufficiente (allarme definitivo)",
      "causa": "Pressione dell'impianto sotto il minimo (circa 0,4 bar), perdite o vaso di espansione scarico.",
      "soluzione": "Caricare l'impianto a 1-1,5 bar; se la pressione cala ripetutamente cercare perdite e verificare il vaso di espansione.",
      "gravita": 2,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    },
    {
      "codice": "42",
      "descrizione": "Trasduttore pressione acqua",
      "causa": "Trasduttore di pressione guasto o cablaggio interrotto.",
      "soluzione": "Verificare connettore e cablaggio e sostituire il trasduttore.",
      "gravita": 3,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    },
    {
      "codice": "50",
      "descrizione": "Errore scheda elettronica",
      "causa": "Guasto interno della scheda elettronica.",
      "soluzione": "Togliere e ridare alimentazione dopo un minuto; se l'errore persiste sostituire la scheda.",
      "gravita": 3,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    },
    {
      "codice": "60",
      "descrizione": "Anomalia sonda sanitario",
      "causa": "Sonda NTC sanitaria guasta o cablaggio difettoso.",
      "soluzione": "Verificare il cablaggio e sostituire la sonda sanitaria.",
      "gravita": 2,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    },
    {
      "codice": "70",
      "descrizione": "Sonda primario in cortocircuito o aperta",
      "causa": "Sonda NTC del circuito primario guasta o collegamento interrotto.",
      "soluzione": "Verificare il cablaggio e sostituire la sonda.",
      "gravita": 3,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    },
    {
      "codice": "91",
      "descrizione": "Pulizia scambiatore primario",
      "causa": "Il contatore delle ore di funzionamento segnala la necessità di pulizia dello scambiatore primario.",
      "soluzione": "Pulire lo scambiatore con l'apposito kit e azzerare il contatore secondo la procedura del manuale.",
      "gravita": 2,
      "modelli": [
        "Family Condens 2.5 KIS E",
        "Family Condens 3.0 KIS E",
        "Family Condens 3.5 KIS E"
      ],
      "fonte": "https://www.schede-tecniche.it/schede-tecniche-caldaie/RIELLO-caldaia-a-gas-a-condensazione-FAMILY-CONDENS-KIS-E.pdf"
    }
  ],
  "Lamborghini": [
    {
      "codice": "A01",
      "descrizione": "Mancata accensione del bruciatore",
      "causa": "Mancanza di gas, elettrodo di rivelazione/accensione sporco o mal posizionato, pressione gas insufficiente, sifone o condotti aria/fumi ostruiti, valvola gas difettosa.",
      "soluzione": "Controllare l'afflusso di gas ed eliminare l'aria dalle tubazioni; verificare cablaggio e posizione dell'elettrodo; pulire il sifone e liberare i condotti; verificare la pressione di rete; sostituire elettrodo o valvola gas se necessario ed eseguire l'AUTO SETUP.",
      "gravita": 3,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    },
    {
      "codice": "A02",
      "descrizione": "Segnale fiamma presente con bruciatore spento",
      "causa": "Anomalia dell'elettrodo di ionizzazione o del cablaggio, elettrodo a massa, scheda elettronica.",
      "soluzione": "Verificare cablaggio e integrità dell'elettrodo, pulire il sifone e verificare la scheda.",
      "gravita": 3,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    },
    {
      "codice": "A06",
      "descrizione": "Mancanza fiamma dopo la fase di accensione",
      "causa": "Elettrodo di ionizzazione sporco o mal posizionato, fiamma instabile, condotti aria/fumi o sifone ostruiti, errata taratura, pressione gas insufficiente.",
      "soluzione": "Controllare posizione e pulizia dell'elettrodo, bruciatore, condotti e sifone; verificare la pressione del gas; eseguire l'AUTO SETUP.",
      "gravita": 3,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    },
    {
      "codice": "A08",
      "descrizione": "Intervento protezione sovratemperatura",
      "causa": "Sensori di mandata o ritorno mal posizionati o danneggiati, mancanza di circolazione d'acqua, aria nell'impianto.",
      "soluzione": "Controllare il posizionamento e il funzionamento dei sensori, verificare il circolatore e sfiatare l'impianto.",
      "gravita": 3,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    },
    {
      "codice": "A09",
      "descrizione": "Intervento protezione scambiatore",
      "causa": "Mancanza di circolazione d'acqua, scarsa circolazione con incremento anomalo della temperatura di mandata, scambiatore ostruito.",
      "soluzione": "Verificare circolatore e impianto di riscaldamento, sfiatare l'impianto e controllare lo scambiatore.",
      "gravita": 3,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    },
    {
      "codice": "A11",
      "descrizione": "Connessione valvola gas",
      "causa": "Connettore della valvola gas non inserito, connessione elettrica tra centralina e valvola interrotta, valvola gas danneggiata.",
      "soluzione": "Inserire il connettore, verificare il cablaggio e sostituire la valvola gas se guasta.",
      "gravita": 3,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    },
    {
      "codice": "A14",
      "descrizione": "Intervento sicurezza condotto evacuazione fumi",
      "causa": "Anomalia A07 generata tre volte nelle ultime 24 ore.",
      "soluzione": "Controllare lo scambiatore, la sonda fumi e il parametro del materiale del camino come indicato per l'anomalia A07.",
      "gravita": 3,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    },
    {
      "codice": "A80",
      "descrizione": "Segnale fiamma parassita dopo chiusura valvola",
      "causa": "Problema all'elettrodo, alla valvola gas o alla scheda elettronica.",
      "soluzione": "Verificare posizione e stato dell'elettrodo, la scheda elettronica e la valvola gas, sostituendola se necessario.",
      "gravita": 3,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    },
    {
      "codice": "A99",
      "descrizione": "Errore generico",
      "causa": "Errore hardware o software della scheda elettronica.",
      "soluzione": "Resettare l'anomalia, verificare la corretta accensione ed eseguire l'AUTO SETUP; sostituire la scheda se il problema persiste.",
      "gravita": 3,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    },
    {
      "codice": "F05",
      "descrizione": "Anomalia ventilatore",
      "causa": "Mancanza di tensione 230 V al ventilatore, segnale tachimetrico interrotto, ventilatore danneggiato.",
      "soluzione": "Verificare il cablaggio del connettore a 5 poli e il segnale tachimetrico; sostituire il ventilatore se guasto.",
      "gravita": 3,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    },
    {
      "codice": "F10",
      "descrizione": "Anomalia sensore di mandata",
      "causa": "Sensore danneggiato, cablaggio in cortocircuito o interrotto.",
      "soluzione": "Verificare il cablaggio o sostituire il sensore di mandata.",
      "gravita": 2,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    },
    {
      "codice": "F12",
      "descrizione": "Anomalia sensore sanitario",
      "causa": "Sensore danneggiato, cablaggio in cortocircuito o interrotto.",
      "soluzione": "Verificare il cablaggio o sostituire il sensore sanitario.",
      "gravita": 2,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    },
    {
      "codice": "F15 - A07",
      "descrizione": "Temperatura fumi elevata",
      "causa": "La sonda fumi rileva una temperatura eccessiva per scambiatore sporco, sonda guasta o parametro del materiale del camino errato.",
      "soluzione": "Controllare lo scambiatore, verificare la sonda fumi e il parametro del materiale del camino.",
      "gravita": 3,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    },
    {
      "codice": "F37",
      "descrizione": "Pressione acqua impianto non corretta",
      "causa": "Pressione troppo bassa oppure trasduttore di pressione non collegato o danneggiato.",
      "soluzione": "Caricare l'impianto e verificare il trasduttore di pressione.",
      "gravita": 2,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    },
    {
      "codice": "F40",
      "descrizione": "Anomalia sensore pressione",
      "causa": "Pressione dell'acqua troppo alta con parametro P58 non impostato a default, oppure vaso di espansione scarico o danneggiato.",
      "soluzione": "Scaricare parzialmente l'impianto fino a 1-1,5 bar e caricare o sostituire il vaso di espansione.",
      "gravita": 2,
      "modelli": [
        "Alhena Tech H"
      ],
      "fonte": "https://www.lamborghinicalor.it/media/3541V622%20-%20REV%2002%20-%200124_A5.pdf"
    }
  ],
  "Radiant": [
    {
      "codice": "E01",
      "descrizione": "Blocco fiamma",
      "causa": "Rubinetti del gas chiusi, mancanza di gas, elettrodo di accensione/rilevazione sporco o difettoso, valvola gas.",
      "soluzione": "Controllare che i rubinetti gas della caldaia e del contatore siano aperti, premere Reset; se il blocco persiste chiamare il centro di assistenza.",
      "gravita": 3,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    },
    {
      "codice": "E02",
      "descrizione": "Termostato di sicurezza (95 °C)",
      "causa": "Sovratemperatura del circuito primario per circolatore bloccato, aria nell'impianto o valvole chiuse.",
      "soluzione": "Chiamare il centro di assistenza tecnica; verificare circolazione, pompa e sfiatare l'impianto.",
      "gravita": 3,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    },
    {
      "codice": "E03",
      "descrizione": "Termofusibile di sicurezza fumi (102 °C)",
      "causa": "Temperatura dei fumi troppo elevata per scambiatore sporco, condotto fumi ostruito o termofusibile difettoso.",
      "soluzione": "Chiamare il centro di assistenza tecnica; pulire scambiatore e condotti fumi e verificare il termofusibile.",
      "gravita": 3,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    },
    {
      "codice": "E04",
      "descrizione": "Mancanza acqua nell'impianto",
      "causa": "Pressione dell'impianto inferiore a 1,2 bar per perdite, vaso di espansione scarico o rubinetto di carico chiuso.",
      "soluzione": "Se la pressione è inferiore a 1,2 bar riempire l'impianto come descritto nel manuale; se il blocco persiste chiamare l'assistenza.",
      "gravita": 2,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    },
    {
      "codice": "E05",
      "descrizione": "Sonda riscaldamento",
      "causa": "Sonda NTC di mandata guasta o cablaggio interrotto/in cortocircuito.",
      "soluzione": "Chiamare il centro di assistenza tecnica; verificare cablaggio e sostituire la sonda.",
      "gravita": 2,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    },
    {
      "codice": "E06",
      "descrizione": "Sonda sanitario",
      "causa": "Sonda NTC sanitaria guasta o cablaggio difettoso.",
      "soluzione": "Chiamare il centro di assistenza tecnica; verificare cablaggio e sostituire la sonda sanitaria.",
      "gravita": 2,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    },
    {
      "codice": "E10",
      "descrizione": "Scarsa portata",
      "causa": "Portata d'acqua sanitaria insufficiente, filtro o flussostato ostruito, rubinetto di utenza parzialmente chiuso.",
      "soluzione": "Chiamare il centro di assistenza tecnica; verificare filtro, flussostato e portata dell'acqua.",
      "gravita": 2,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    },
    {
      "codice": "E14",
      "descrizione": "Pressostato aria",
      "causa": "Ventilatore fermo, pressostato aria guasto o tubetto del pressostato staccato/ostruito.",
      "soluzione": "Chiamare il centro di assistenza tecnica; verificare ventilatore, pressostato e tubetto.",
      "gravita": 3,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    },
    {
      "codice": "E15",
      "descrizione": "Sonda ritorno",
      "causa": "Sonda NTC di ritorno guasta o cablaggio difettoso.",
      "soluzione": "Chiamare il centro di assistenza tecnica; verificare cablaggio e sostituire la sonda di ritorno.",
      "gravita": 2,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    },
    {
      "codice": "E16",
      "descrizione": "Elettroventilatore",
      "causa": "Elettroventilatore bloccato o guasto, cablaggio o alimentazione del ventilatore.",
      "soluzione": "Chiamare il centro di assistenza tecnica; verificare e sostituire il ventilatore se guasto.",
      "gravita": 3,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    },
    {
      "codice": "E18",
      "descrizione": "Circolazione insufficiente",
      "causa": "Pompa bloccata, aria nell'impianto, valvole chiuse o scambiatore ostruito.",
      "soluzione": "Chiamare il centro di assistenza tecnica; verifica pompa, valvole e sfogo aria.",
      "gravita": 3,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    },
    {
      "codice": "E35",
      "descrizione": "Fiamma parassita",
      "causa": "Elettrodo umido o sporco, valvola gas che non chiude, scheda elettronica.",
      "soluzione": "Premere Reset; se l'anomalia persiste chiamare il centro di assistenza tecnica.",
      "gravita": 3,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    },
    {
      "codice": "E44",
      "descrizione": "Errore sonda limite di temperatura fumi",
      "causa": "Sonda limite fumi guasta o temperatura dei fumi eccessiva.",
      "soluzione": "Chiamare il centro di assistenza tecnica; verificare sonda e condotto fumi.",
      "gravita": 3,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    },
    {
      "codice": "E49",
      "descrizione": "Errore sonde di mandata riscaldamento",
      "causa": "Sonde di mandata guaste o cablaggio difettoso.",
      "soluzione": "Chiamare il centro di assistenza tecnica; verificare cablaggio e sostituire le sonde.",
      "gravita": 3,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    },
    {
      "codice": "E98",
      "descrizione": "Tensione di alimentazione",
      "causa": "Tensione di alimentazione fuori dai limiti ammessi o cablaggio elettrico difettoso.",
      "soluzione": "Chiamare il centro di assistenza tecnica; verificare la rete elettrica e i collegamenti.",
      "gravita": 2,
      "modelli": [
        "R2K 24",
        "R2K 28",
        "R2K 34"
      ],
      "fonte": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf"
    }
  ],
  "Savio": [
    {
      "codice": "Er 01",
      "descrizione": "Blocco di sicurezza per mancata accensione",
      "causa": "Mancanza di gas, elettrodo di accensione/rilevazione sporco o guasto, valvola gas.",
      "soluzione": "Verificare il rubinetto e la pressione del gas, pulire l'elettrodo e premere Reset; se il blocco persiste chiamare il Centro di Assistenza.",
      "gravita": 3,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    },
    {
      "codice": "Er 02",
      "descrizione": "Blocco per intervento termostato di sicurezza",
      "causa": "Sovratemperatura del circuito primario per circolazione insufficiente, pompa bloccata o aria nell'impianto.",
      "soluzione": "Verificare circolazione e pompa, sfiatare l'impianto e riarmare il termostato a caldaia fredda.",
      "gravita": 3,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    },
    {
      "codice": "Er 03",
      "descrizione": "Blocco generico",
      "causa": "Guasto generico non identificato dalla scheda, spesso riconducibile all'elettronica o al cablaggio.",
      "soluzione": "Premere Reset; se il blocco si ripete richiedere l'intervento del Centro di Assistenza.",
      "gravita": 3,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    },
    {
      "codice": "Er 04",
      "descrizione": "Mancanza di circolazione, pompa o pressione impianto insufficiente",
      "causa": "Pressione dell'impianto troppo bassa, pompa bloccata o guasta, aria nel circuito.",
      "soluzione": "Ripristinare la pressione a 1-1,5 bar, sbloccare la pompa e sfiatare l'impianto.",
      "gravita": 2,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    },
    {
      "codice": "Er 05",
      "descrizione": "Anomalia controllo ventilatore",
      "causa": "Ventilatore bloccato o guasto, cablaggio o segnale tachimetrico interrotto.",
      "soluzione": "Verificare ventilatore, connettori e segnale tachimetrico; sostituire se guasto.",
      "gravita": 3,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    },
    {
      "codice": "Er 06",
      "descrizione": "Guasto sonda NTC riscaldamento",
      "causa": "Sonda NTC di mandata guasta o cablaggio interrotto/in cortocircuito.",
      "soluzione": "Verificare il cablaggio e sostituire la sonda NTC di riscaldamento.",
      "gravita": 2,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    },
    {
      "codice": "Er 07",
      "descrizione": "Guasto sonda NTC sanitario",
      "causa": "Sonda NTC sanitaria guasta o cablaggio difettoso.",
      "soluzione": "Verificare il cablaggio e sostituire la sonda NTC sanitaria.",
      "gravita": 2,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    },
    {
      "codice": "Er 08",
      "descrizione": "Guasto sonda NTC esterna",
      "causa": "Sonda esterna guasta, scollegata o cablaggio difettoso.",
      "soluzione": "Verificare il collegamento o sostituire la sonda esterna.",
      "gravita": 1,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    },
    {
      "codice": "Er 09",
      "descrizione": "Guasto sonda NTC fumi (interruzione)",
      "causa": "Sonda fumi interrotta o cablaggio scollegato.",
      "soluzione": "Verificare il cablaggio e sostituire la sonda fumi.",
      "gravita": 3,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    },
    {
      "codice": "Er 10",
      "descrizione": "Blocco per intervento sonda fumi",
      "causa": "Temperatura fumi eccessiva per scambiatore sporco, condotto fumi ostruito o sonda difettosa.",
      "soluzione": "Pulire scambiatore e condotti fumi e verificare la sonda fumi; resettare dopo il raffreddamento.",
      "gravita": 3,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    },
    {
      "codice": "Er 12",
      "descrizione": "Guasto sonda NTC ritorno",
      "causa": "Sonda NTC di ritorno guasta o cablaggio difettoso.",
      "soluzione": "Verificare il cablaggio e sostituire la sonda NTC di ritorno.",
      "gravita": 2,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    },
    {
      "codice": "Er 13",
      "descrizione": "Differenziale mandata-ritorno superiore a 40 K",
      "causa": "Scarsa circolazione dell'acqua per pompa inefficiente, valvole chiuse, aria o scambiatore ostruito.",
      "soluzione": "Verificare pompa, valvole e filtri; sfiatare l'impianto e controllare lo scambiatore.",
      "gravita": 3,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    },
    {
      "codice": "Er 14",
      "descrizione": "Pompa in avaria o temperatura primario oltre 105 °C, mancanza di circolazione da gradiente maggiore di 2 K/s",
      "causa": "Pompa bloccata o guasta, aria nell'impianto, scambiatore ostruito o circolazione assente.",
      "soluzione": "Verificare e sbloccare la pompa, sfiatare l'impianto e controllare lo scambiatore.",
      "gravita": 3,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    },
    {
      "codice": "Er 19",
      "descrizione": "Guasto sonda sanitaria di ingresso",
      "causa": "Sonda sanitaria di ingresso guasta o cablaggio difettoso, se presente sul modello.",
      "soluzione": "Verificare il cablaggio e sostituire la sonda sanitaria di ingresso.",
      "gravita": 2,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    },
    {
      "codice": "Er 69",
      "descrizione": "Blocco per errore cablaggio",
      "causa": "Cablaggio o connettore errato, interrotto o non inserito correttamente.",
      "soluzione": "Verificare cablaggi e connettori, quindi resettare e richiedere il controllo del Centro di Assistenza.",
      "gravita": 3,
      "modelli": [
        "Inoxdens E 25S",
        "Inoxdens E 35S"
      ],
      "fonte": "https://www.saviocaldaie.it/images/pdf/libretti-istruzioni/Libretto_isrtuzioni_Inoxdens_E.pdf"
    }
  ],
  "Sylber": [
    {
      "codice": "A10",
      "descrizione": "Blocco fiamma",
      "causa": "Occlusione dello scarico condensa, scarico fumi o aspirazione aria ostruiti, mancanza di gas, elettrodo o valvola gas.",
      "soluzione": "Verificare l'afflusso di gas, pulire elettrodo e sifone, liberare i condotti fumi/aria e premere Reset; se persiste chiamare il Service.",
      "gravita": 3,
      "modelli": [
        "Style 25C",
        "Style 30C"
      ],
      "fonte": "https://www.sylber.it/prodotti/caldaie-residenziali?action=download&id=20188341-8306b1c26e3f6d141a5019b78a2a0f16"
    },
    {
      "codice": "A11",
      "descrizione": "Fiamma parassita",
      "causa": "Elettrodo umido o sporco, valvola gas che non chiude, scheda elettronica.",
      "soluzione": "Asciugare e pulire l'elettrodo, verificare la valvola gas e la scheda, quindi resettare.",
      "gravita": 3,
      "modelli": [
        "Style 25C",
        "Style 30C"
      ],
      "fonte": "https://www.sylber.it/prodotti/caldaie-residenziali?action=download&id=20188341-8306b1c26e3f6d141a5019b78a2a0f16"
    },
    {
      "codice": "A20",
      "descrizione": "Termostato limite",
      "causa": "Sovratemperatura del circuito primario per circolazione insufficiente, pompa bloccata o aria nell'impianto.",
      "soluzione": "Verificare circolazione e pompa, sfiatare l'impianto e riarmare il termostato a caldaia fredda.",
      "gravita": 3,
      "modelli": [
        "Style 25C",
        "Style 30C"
      ],
      "fonte": "https://www.sylber.it/prodotti/caldaie-residenziali?action=download&id=20188341-8306b1c26e3f6d141a5019b78a2a0f16"
    },
    {
      "codice": "A30",
      "descrizione": "Anomalia ventilatore definitiva",
      "causa": "Ventilatore bloccato o guasto, cablaggio o segnale tachimetrico interrotto.",
      "soluzione": "Verificare ventilatore, connettori e segnale tachimetrico; sostituire se guasto.",
      "gravita": 3,
      "modelli": [
        "Style 25C",
        "Style 30C"
      ],
      "fonte": "https://www.sylber.it/prodotti/caldaie-residenziali?action=download&id=20188341-8306b1c26e3f6d141a5019b78a2a0f16"
    },
    {
      "codice": "A40",
      "descrizione": "Caricare impianto (definitivo)",
      "causa": "Pressione dell'impianto scesa sotto il valore di sicurezza di 0,3 bar per perdite o vaso di espansione scarico.",
      "soluzione": "Caricare l'impianto a 1-1,5 bar; se la pressione cala ripetutamente cercare perdite e verificare il vaso.",
      "gravita": 2,
      "modelli": [
        "Style 25C",
        "Style 30C"
      ],
      "fonte": "https://www.sylber.it/prodotti/caldaie-residenziali?action=download&id=20188341-8306b1c26e3f6d141a5019b78a2a0f16"
    },
    {
      "codice": "A41",
      "descrizione": "Caricare impianto (transitorio)",
      "causa": "Pressione dell'impianto scesa sotto 0,3 bar ma per un tempo inferiore a 10 minuti.",
      "soluzione": "Ripristinare la pressione a 1-1,5 bar tramite il rubinetto di carico.",
      "gravita": 2,
      "modelli": [
        "Style 25C",
        "Style 30C"
      ],
      "fonte": "https://www.sylber.it/prodotti/caldaie-residenziali?action=download&id=20188341-8306b1c26e3f6d141a5019b78a2a0f16"
    },
    {
      "codice": "A42",
      "descrizione": "Anomalia trasduttore pressione definitiva",
      "causa": "Trasduttore di pressione guasto o cablaggio difettoso.",
      "soluzione": "Verificare connettore e cablaggio e sostituire il trasduttore di pressione.",
      "gravita": 3,
      "modelli": [
        "Style 25C",
        "Style 30C"
      ],
      "fonte": "https://www.sylber.it/prodotti/caldaie-residenziali?action=download&id=20188341-8306b1c26e3f6d141a5019b78a2a0f16"
    },
    {
      "codice": "A58",
      "descrizione": "Anomalia tensione di rete bassa (transitoria)",
      "causa": "Tensione di alimentazione inferiore ai limiti ammessi.",
      "soluzione": "Verificare la rete elettrica e l'impianto di alimentazione; l'anomalia rientra automaticamente al ripristino della tensione.",
      "gravita": 2,
      "modelli": [
        "Style 25C",
        "Style 30C"
      ],
      "fonte": "https://www.sylber.it/prodotti/caldaie-residenziali?action=download&id=20188341-8306b1c26e3f6d141a5019b78a2a0f16"
    },
    {
      "codice": "A59",
      "descrizione": "Anomalia tensione di rete alta (transitoria)",
      "causa": "Tensione di alimentazione superiore ai limiti ammessi.",
      "soluzione": "Verificare la rete elettrica e l'impianto di alimentazione; l'anomalia rientra automaticamente al ripristino della tensione.",
      "gravita": 2,
      "modelli": [
        "Style 25C",
        "Style 30C"
      ],
      "fonte": "https://www.sylber.it/prodotti/caldaie-residenziali?action=download&id=20188341-8306b1c26e3f6d141a5019b78a2a0f16"
    },
    {
      "codice": "A60",
      "descrizione": "Anomalia sonda sanitario (transitoria)",
      "causa": "Sonda NTC sanitaria guasta o cablaggio difettoso; la caldaia funziona ma l'acqua calda resta instabile intorno a 50 °C.",
      "soluzione": "Richiedere l'intervento del Centro di Assistenza Tecnica; verificare e sostituire la sonda sanitaria.",
      "gravita": 2,
      "modelli": [
        "Style 25C",
        "Style 30C"
      ],
      "fonte": "https://www.sylber.it/prodotti/caldaie-residenziali?action=download&id=20188341-8306b1c26e3f6d141a5019b78a2a0f16"
    },
    {
      "codice": "A70",
      "descrizione": "Anomalia sonda mandata / sovratemperatura sonda mandata / differenziale mandata-ritorno",
      "causa": "Sonda di mandata guasta, sovratemperatura o differenza di temperatura mandata-ritorno troppo elevata per scarsa circolazione.",
      "soluzione": "Richiedere l'intervento del Centro di Assistenza Tecnica; verificare sonda, circolazione e pompa.",
      "gravita": 3,
      "modelli": [
        "Style 25C",
        "Style 30C"
      ],
      "fonte": "https://www.sylber.it/prodotti/caldaie-residenziali?action=download&id=20188341-8306b1c26e3f6d141a5019b78a2a0f16"
    },
    {
      "codice": "A80",
      "descrizione": "Anomalia sonda ritorno / sovratemperatura sonda ritorno / differenziale ritorno-mandata",
      "causa": "Sonda di ritorno guasta, sovratemperatura o differenziale di temperatura anomalo per scarsa circolazione.",
      "soluzione": "Richiedere l'intervento del Centro di Assistenza Tecnica; verificare sonda, circolazione e pompa.",
      "gravita": 3,
      "modelli": [
        "Style 25C",
        "Style 30C"
      ],
      "fonte": "https://www.sylber.it/prodotti/caldaie-residenziali?action=download&id=20188341-8306b1c26e3f6d141a5019b78a2a0f16"
    },
    {
      "codice": "A90",
      "descrizione": "Anomalia sonda fumi (transitoria)",
      "causa": "Sonda fumi guasta, cablaggio difettoso o condotto fumi ostruito.",
      "soluzione": "Verificare sonda e condotto fumi; se l'anomalia persiste richiedere l'intervento del Centro di Assistenza.",
      "gravita": 2,
      "modelli": [
        "Style 25C",
        "Style 30C"
      ],
      "fonte": "https://www.sylber.it/prodotti/caldaie-residenziali?action=download&id=20188341-8306b1c26e3f6d141a5019b78a2a0f16"
    },
    {
      "codice": "A91",
      "descrizione": "Pulizia scambiatore primario",
      "causa": "Il contatore ore di funzionamento segnala la necessità di pulizia dello scambiatore primario.",
      "soluzione": "Pulire lo scambiatore primario e azzerare il contatore ore secondo la procedura del manuale.",
      "gravita": 2,
      "modelli": [
        "Style 25C",
        "Style 30C"
      ],
      "fonte": "https://www.sylber.it/prodotti/caldaie-residenziali?action=download&id=20188341-8306b1c26e3f6d141a5019b78a2a0f16"
    }
  ],
  "Baltur": [
    {
      "codice": "E01",
      "descrizione": "Mancata accensione o fiamma spenta",
      "causa": "Aria nel gas, rubinetto gas chiuso, elettrodo di accensione o rilevazione sporco, condensa nella camera di combustione o combustione errata",
      "soluzione": "Ripetere il ripristino (max 5 tentativi in 24 ore); verificare apertura del gas, elettrodi e scarico condensa; se persiste controllare combustione e fumisteria",
      "gravita": 3,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    },
    {
      "codice": "E02",
      "descrizione": "Surriscaldamento: intervento del termostato di sicurezza",
      "causa": "Circolazione insufficiente nel circuito primario, pompa ferma, valvole chiuse o potenza massima troppo alta per l'impianto",
      "soluzione": "Attendere 20-30 minuti, ripristinare; verificare pompa, valvole e circolazione; se il blocco si ripete chiamare l'assistenza",
      "gravita": 3,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    },
    {
      "codice": "E03",
      "descrizione": "Intervento del fusibile termico fumi",
      "causa": "Fumi in uscita troppo caldi per scarico ostruito, scambiatore sporco o combustione errata",
      "soluzione": "Eliminare la causa della sovratemperatura dei fumi e sostituire il fusibile termico; intervento riservato al tecnico",
      "gravita": 3,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    },
    {
      "codice": "E04",
      "descrizione": "Anomalia controllo combustione: valvola gas alimentata senza fiamma",
      "causa": "Valvola gas che non chiude o guasto al circuito elettronico di rilevazione fiamma",
      "soluzione": "Eseguire un solo ripristino; se il blocco si ripete chiamare il servizio assistenza per verificare valvola gas ed elettronica",
      "gravita": 3,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    },
    {
      "codice": "E05",
      "descrizione": "Guasto sonda temperatura mandata impianto",
      "causa": "Sonda NTC guasta, cablaggio interrotto o connettore allentato",
      "soluzione": "Verificare cablaggio e resistenza della sonda; sostituire la sonda di mandata",
      "gravita": 2,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    },
    {
      "codice": "E06",
      "descrizione": "Guasto sonda temperatura sanitario",
      "causa": "Sonda NTC del sanitario guasta o cablaggio difettoso",
      "soluzione": "Verificare cablaggio e resistenza della sonda; sostituire la sonda sanitario",
      "gravita": 2,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    },
    {
      "codice": "E07",
      "descrizione": "Raggiunto il numero massimo di blocchi o allarmi",
      "causa": "Blocchi ripetuti e ripristini multipli per un guasto non risolto",
      "soluzione": "Togliere tensione per alcuni minuti; se il blocco si ripresenta chiamare il servizio assistenza",
      "gravita": 3,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    },
    {
      "codice": "E10",
      "descrizione": "Pressione impianto insufficiente o errore impostazione parametri 36 e 37",
      "causa": "Pressione sotto il minimo, perdita nell'impianto o parametri di pressione mal impostati",
      "soluzione": "Verificare i parametri 36 e 37 e riportare la pressione a 1-1,5 bar; cercare eventuali perdite",
      "gravita": 2,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    },
    {
      "codice": "E16",
      "descrizione": "Problema al ventilatore",
      "causa": "Ventilatore fermo, velocità errata, cablaggio difettoso o condotti ostruiti",
      "soluzione": "Ripristinare; verificare funzionamento e collegamento del ventilatore e lo stato dei condotti; sostituire il ventilatore se guasto",
      "gravita": 3,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    },
    {
      "codice": "E21",
      "descrizione": "Pressione impianto insufficiente dopo il numero massimo di caricamenti automatici",
      "causa": "Perdita nell'impianto di riscaldamento o aria residua dopo l'installazione",
      "soluzione": "Togliere e ridare tensione; ripristinare la pressione e cercare la perdita",
      "gravita": 2,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    },
    {
      "codice": "E25",
      "descrizione": "Calibrazione automatica necessaria",
      "causa": "L'elettronica richiede la calibrazione della combustione",
      "soluzione": "Chiamare il centro assistenza per eseguire la calibrazione richiesta",
      "gravita": 2,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    },
    {
      "codice": "E26",
      "descrizione": "Mancata apertura della valvola gas",
      "causa": "Valvola gas bloccata, bobina o cablaggio difettoso",
      "soluzione": "Intervento tecnico: verificare collegamenti e valvola gas, sostituirla se necessario",
      "gravita": 3,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    },
    {
      "codice": "E29",
      "descrizione": "Possibile ostruzione del sistema scarico e aspirazione",
      "causa": "Condotti fumi o aria ostruiti, troppo lunghi o con perdite; pressione gas errata",
      "soluzione": "Verificare pulizia, tenuta e dimensionamento dei condotti e la pressione del gas",
      "gravita": 3,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    },
    {
      "codice": "E35",
      "descrizione": "Fiamma parassita",
      "causa": "Valvola gas che non chiude oppure elettronica che rileva fiamma in assenza della stessa",
      "soluzione": "Attendere il ripristino automatico dopo 5 minuti o premere reset; se persiste chiamare l'assistenza per valvola gas ed elettronica",
      "gravita": 3,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    },
    {
      "codice": "E43",
      "descrizione": "Sovratemperatura del ritorno, circa 90 °C rilevati dalla sonda di ritorno",
      "causa": "Circolazione insufficiente o temperatura di ritorno troppo elevata",
      "soluzione": "Eseguire un solo ripristino; se il blocco si ripete chiamare il servizio assistenza",
      "gravita": 3,
      "modelli": [
        "Perfecta ECO PLUS 25 SK",
        "Perfecta ECO PLUS 35 SK"
      ],
      "fonte": "https://www.baltur.com/it/balturdocuments-download/F522822E4352454F919F29F3FED53AB0?document=2230D967A67645E5A2458AB5367C05A4"
    }
  ],
  "Bongioanni": [
    {
      "codice": "Errore 1",
      "descrizione": "Mancata accensione",
      "causa": "Fiamma non rilevata entro il tempo di sicurezza per tre tentativi consecutivi: gas assente, elettrodi o valvola gas",
      "soluzione": "Verificare alimentazione gas, elettrodi e valvola gas; riarmare l'apparecchio. Se persiste chiamare l'assistenza",
      "gravita": 3,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    },
    {
      "codice": "Errore 2",
      "descrizione": "Fiamma parassita",
      "causa": "Falsa rilevazione di fiamma a bruciatore spento per elettrodo sporco, umidità o guasto della scheda",
      "soluzione": "Verificare e pulire l'elettrodo di rilevazione, asciugare eventuale umidità e controllare la scheda",
      "gravita": 3,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    },
    {
      "codice": "Errore 3",
      "descrizione": "Alta temperatura",
      "causa": "Intervento del termostato di sicurezza dell'apparecchio per surriscaldamento, spesso per circolazione insufficiente",
      "soluzione": "Verificare pompa, valvole e circolazione; riarmare dopo il raffreddamento",
      "gravita": 3,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    },
    {
      "codice": "Errore 4",
      "descrizione": "Intervento APS",
      "causa": "Il pressostato aria non si apre o non si chiude entro 50 secondi: ventilatore, tubetto o condotti",
      "soluzione": "Verificare ventilatore, tubetto del pressostato e condotti di aspirazione e scarico; sostituire l'APS se guasto",
      "gravita": 3,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    },
    {
      "codice": "Errore 5",
      "descrizione": "Velocità del ventilatore",
      "causa": "La velocità del ventilatore non viene rilevata per ventilatore o cablaggio difettoso",
      "soluzione": "Verificare collegamento e funzionamento del ventilatore; sostituirlo se necessario",
      "gravita": 3,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    },
    {
      "codice": "Errore 6",
      "descrizione": "Errore APS",
      "causa": "Errore 4 ripetuto per cinque volte consecutive",
      "soluzione": "Verificare pressostato aria, ventilatore e condotti; sostituire il pressostato se necessario",
      "gravita": 3,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    },
    {
      "codice": "Errore 7",
      "descrizione": "Temperatura fumi oltre il limite",
      "causa": "Scambiatore sporco, scarico ostruito o combustione errata",
      "soluzione": "Pulire scambiatore e condotti fumi e verificare la combustione",
      "gravita": 3,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    },
    {
      "codice": "Errore 9",
      "descrizione": "Valvola gas",
      "causa": "Guasto al circuito elettrico o alla valvola gas",
      "soluzione": "Verificare cablaggio e valvola gas; sostituire la valvola se difettosa",
      "gravita": 3,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    },
    {
      "codice": "Errore 11",
      "descrizione": "Delta T mandata/ritorno alto",
      "causa": "Differenza tra mandata e ritorno superiore a 5 °C per almeno 5 secondi in stand-by, per circolazione insufficiente o sonde",
      "soluzione": "Verificare circolatore, presenza di aria nell'impianto e corretto funzionamento delle sonde",
      "gravita": 2,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    },
    {
      "codice": "Errore 13",
      "descrizione": "Errori ripetuti: superati 5 reset manuali in meno di 15 minuti",
      "causa": "Guasto persistente non risolto dai ripristini",
      "soluzione": "Togliere e ridare tensione all'apparecchio; chiamare l'assistenza se il guasto persiste",
      "gravita": 3,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    },
    {
      "codice": "Errore 30",
      "descrizione": "Sonda mandata in corto",
      "causa": "Sonda di mandata in cortocircuito o con temperatura fuori dal range ammesso",
      "soluzione": "Verificare cablaggio e resistenza della sonda; sostituire la sonda di mandata",
      "gravita": 2,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    },
    {
      "codice": "Errore 31",
      "descrizione": "Sonda mandata aperta",
      "causa": "Sonda di mandata interrotta o con temperatura fuori dal range ammesso",
      "soluzione": "Verificare cablaggio e resistenza della sonda; sostituire la sonda di mandata",
      "gravita": 2,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    },
    {
      "codice": "Errore 33",
      "descrizione": "Sonda ACS aperta",
      "causa": "Sonda sanitaria interrotta o con temperatura fuori dal range ammesso",
      "soluzione": "Verificare cablaggio e resistenza della sonda; sostituire la sonda ACS",
      "gravita": 2,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    },
    {
      "codice": "Errore 37",
      "descrizione": "Bassa pressione acqua",
      "causa": "Il pressostato acqua rileva pressione insufficiente nell'impianto: perdita o vaso di espansione scarico",
      "soluzione": "Ripristinare la pressione a 1-1,5 bar, verificare perdite e stato del vaso di espansione",
      "gravita": 2,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    },
    {
      "codice": "Errore 77",
      "descrizione": "Errore sifone",
      "causa": "Il pressostato rileva pressione troppo elevata per riempimento anomalo del sifone o pressione elevata in camera di combustione",
      "soluzione": "Verificare sifone, scarico condensa e condotti fumi; ripristinare il corretto scarico",
      "gravita": 3,
      "modelli": [
        "Multidea Evo 2.35",
        "Multidea Evo 2.45",
        "Multidea Evo 2.70"
      ],
      "fonte": "https://www.bongioanniclima.it/doc/libretti/115_lib_02_008274423_Installazione%20Manutenzione_DUEDI.pdf"
    }
  ],
  "Cosmogas": [
    {
      "codice": "Err 112",
      "descrizione": "Pressione impianto sotto il valore minimo previsto",
      "causa": "Pressione dell'impianto troppo bassa o perdita nel circuito",
      "soluzione": "Ripristinare la corretta pressione dell'impianto e verificare eventuali perdite",
      "gravita": 2,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    },
    {
      "codice": "Err 119",
      "descrizione": "Rilevata possibile ostruzione dei condotti di scarico e aspirazione",
      "causa": "Condotti di scarico o aspirazione ostruiti o non correttamente dimensionati",
      "soluzione": "Verificare e pulire i condotti di scarico e aspirazione",
      "gravita": 3,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    },
    {
      "codice": "Loc 01",
      "descrizione": "Segnale di fiamma rilevato durante la preventilazione",
      "causa": "Residui nella camera di combustione, elettrodo di rilevazione difettoso, scintilla in cortocircuito o valvola gas che perde",
      "soluzione": "Pulire la camera di combustione, verificare l'elettrodo e la tenuta della valvola gas",
      "gravita": 3,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    },
    {
      "codice": "Loc 05",
      "descrizione": "Surriscaldamento della mandata",
      "causa": "Circolatore non funzionante o presenza di aria nel circuito primario",
      "soluzione": "Verificare il circolatore e spurgare l'aria dal circuito primario",
      "gravita": 3,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    },
    {
      "codice": "Loc 06",
      "descrizione": "Surriscaldamento dei fumi",
      "causa": "Residui nella camera di combustione o scambiatore primario sporco",
      "soluzione": "Pulire camera di combustione e scambiatore; sostituire lo scambiatore primario se il problema persiste",
      "gravita": 3,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    },
    {
      "codice": "Loc 07",
      "descrizione": "Eccessivi tentativi di accensione falliti",
      "causa": "Rubinetto gas chiuso o pressione errata, elettrodi o generatore di scintilla difettosi, residui sullo scambiatore",
      "soluzione": "Verificare apertura gas e pressione, elettrodi, scintilla e pulizia dello scambiatore; riarmare",
      "gravita": 3,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    },
    {
      "codice": "Loc 08",
      "descrizione": "Eccessivi tentativi di riempimento",
      "causa": "Perdite nell'impianto o nell'apparecchio, vaso di espansione scarico o gruppo di carico automatico difettoso",
      "soluzione": "Verificare perdite, vaso di espansione, gruppo di carico e pressione di alimentazione",
      "gravita": 2,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    },
    {
      "codice": "Loc 09",
      "descrizione": "Bassa pressione acqua riscaldamento",
      "causa": "Perdite nell'impianto o nell'apparecchio, vaso di espansione scarico o gruppo di carico difettoso",
      "soluzione": "Ripristinare la pressione, verificare perdite e vaso di espansione",
      "gravita": 2,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    },
    {
      "codice": "Loc 16",
      "descrizione": "Malfunzionamento del modulatore valvola gas",
      "causa": "Collegamento o valvola gas difettosi",
      "soluzione": "Verificare il collegamento e lo stato della valvola gas; sostituire la scheda di comando se il problema persiste",
      "gravita": 3,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    },
    {
      "codice": "Loc 17",
      "descrizione": "Malfunzionamento del ventilatore",
      "causa": "Ventilatore, collegamento o condotti di scarico e aspirazione difettosi",
      "soluzione": "Verificare collegamento e condotti; sostituire il ventilatore o la scheda se necessario",
      "gravita": 3,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    },
    {
      "codice": "Loc 18",
      "descrizione": "Bassa portata nel circuito di riscaldamento",
      "causa": "Aria nel circuito, circolatore fermo o ostruzioni nell'impianto",
      "soluzione": "Spurgare l'aria, verificare il circolatore e cercare ostruzioni nel circuito",
      "gravita": 2,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    },
    {
      "codice": "Loc 31",
      "descrizione": "Segnale di fiamma rilevato durante la postventilazione",
      "causa": "Residui nella camera di combustione, elettrodo difettoso, scintilla in corto o valvola gas che perde",
      "soluzione": "Pulire la camera, verificare elettrodo e tenuta della valvola gas",
      "gravita": 3,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    },
    {
      "codice": "Loc 35",
      "descrizione": "Canna fumaria ostruita",
      "causa": "Ostruzione nella canna fumaria, condotti non conformi o scambiatore primario sporco",
      "soluzione": "Verificare e pulire canna fumaria e scambiatore; controllare la conformità dei condotti",
      "gravita": 3,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    },
    {
      "codice": "Loc 38",
      "descrizione": "Ripetute perdite di fiamma dopo l'accensione",
      "causa": "Pressione gas errata, gas non compatibile, ricircolo dei fumi, condotti o valore di CO2 errati",
      "soluzione": "Verificare pressione e tipo di gas, tenuta dei condotti, ricircoli e valore di CO2",
      "gravita": 3,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    },
    {
      "codice": "Loc 39",
      "descrizione": "Temperatura fumi troppo alta con riduzione di potenza",
      "causa": "Aria nel circuito primario, portata acqua insufficiente o residui nella camera di combustione",
      "soluzione": "Spurgare l'aria, verificare la portata dell'acqua e pulire la camera di combustione",
      "gravita": 3,
      "modelli": [
        "NOVAplus 24",
        "NOVAplus 34"
      ],
      "fonte": "https://static.cosmogas.com/6f9e0e65-0377-4462-9118-1eccf9fb3b1f/revisions/4/NOVAPLUS_ITA_62403857-R01-2024-02-16.pdf?p=0543b62380ad07dfc9dc5a43d82ab641395a4877011543ded79535590db58d62"
    }
  ],
  "Tesy": [
    {
      "codice": "E1",
      "descrizione": "Protezione da alta pressione del circuito frigorifero",
      "causa": "Intervento del pressostato di alta pressione per condensatore sporco, ventilatore fermo o carica del refrigerante non corretta",
      "soluzione": "Pulire la batteria e verificare il ventilatore; dopo il raffreddamento ripristinare l'apparecchio e chiamare un tecnico frigorista",
      "gravita": 3,
      "modelli": [
        "HPWH 2.1 200 U02",
        "HPWH 2.1 260 U02",
        "HPWH 2.1 200 U02 S",
        "HPWH 2.1 260 U02 S"
      ],
      "fonte": "https://tesy.com/web/files/products/546/product_files/User-manual-AquaThermica.pdf"
    },
    {
      "codice": "E2",
      "descrizione": "Protezione da bassa pressione",
      "causa": "Intervento del pressostato di bassa pressione per carica del refrigerante insufficiente, perdita o evaporatore ghiacciato",
      "soluzione": "Verificare carica e tenuta del circuito frigorifero e lo stato dell'evaporatore; intervento di un tecnico frigorista",
      "gravita": 3,
      "modelli": [
        "HPWH 2.1 200 U02",
        "HPWH 2.1 260 U02",
        "HPWH 2.1 200 U02 S",
        "HPWH 2.1 260 U02 S"
      ],
      "fonte": "https://tesy.com/web/files/products/546/product_files/User-manual-AquaThermica.pdf"
    },
    {
      "codice": "E3",
      "descrizione": "Protezione da surriscaldamento",
      "causa": "Intervento dell'interruttore di surriscaldamento per resistenza o flusso d'aria insufficiente",
      "soluzione": "Verificare resistenza, ventilatore e scambiatori; ripristinare dopo il raffreddamento",
      "gravita": 3,
      "modelli": [
        "HPWH 2.1 200 U02",
        "HPWH 2.1 260 U02",
        "HPWH 2.1 200 U02 S",
        "HPWH 2.1 260 U02 S"
      ],
      "fonte": "https://tesy.com/web/files/products/546/product_files/User-manual-AquaThermica.pdf"
    },
    {
      "codice": "E8",
      "descrizione": "Malfunzionamento del collegamento",
      "causa": "Comunicazione tra display e scheda di controllo o cablaggio difettoso",
      "soluzione": "Verificare connessioni e cablaggi tra pannello e scheda; chiamare l'assistenza se il guasto persiste",
      "gravita": 3,
      "modelli": [
        "HPWH 2.1 200 U02",
        "HPWH 2.1 260 U02",
        "HPWH 2.1 200 U02 S",
        "HPWH 2.1 260 U02 S"
      ],
      "fonte": "https://tesy.com/web/files/products/546/product_files/User-manual-AquaThermica.pdf"
    },
    {
      "codice": "P1",
      "descrizione": "Danneggiamento del sensore di temperatura dell'acqua nella parte inferiore del serbatoio",
      "causa": "Sensore o cablaggio difettoso",
      "soluzione": "Verificare il collegamento e sostituire il sensore di temperatura inferiore",
      "gravita": 2,
      "modelli": [
        "HPWH 2.1 200 U02",
        "HPWH 2.1 260 U02",
        "HPWH 2.1 200 U02 S",
        "HPWH 2.1 260 U02 S"
      ],
      "fonte": "https://tesy.com/web/files/products/546/product_files/User-manual-AquaThermica.pdf"
    },
    {
      "codice": "P2",
      "descrizione": "Danneggiamento del sensore di temperatura dell'acqua nella parte superiore del serbatoio",
      "causa": "Sensore o cablaggio difettoso",
      "soluzione": "Verificare il collegamento e sostituire il sensore di temperatura superiore",
      "gravita": 2,
      "modelli": [
        "HPWH 2.1 200 U02",
        "HPWH 2.1 260 U02",
        "HPWH 2.1 200 U02 S",
        "HPWH 2.1 260 U02 S"
      ],
      "fonte": "https://tesy.com/web/files/products/546/product_files/User-manual-AquaThermica.pdf"
    },
    {
      "codice": "P3",
      "descrizione": "Danneggiamento del sensore di temperatura dell'evaporatore",
      "causa": "Sensore dell'evaporatore o relativo cablaggio difettoso",
      "soluzione": "Verificare il collegamento e sostituire il sensore dell'evaporatore",
      "gravita": 2,
      "modelli": [
        "HPWH 2.1 200 U02",
        "HPWH 2.1 260 U02",
        "HPWH 2.1 200 U02 S",
        "HPWH 2.1 260 U02 S"
      ],
      "fonte": "https://tesy.com/web/files/products/546/product_files/User-manual-AquaThermica.pdf"
    },
    {
      "codice": "P4",
      "descrizione": "Danneggiamento del sensore di temperatura dell'aria ambiente",
      "causa": "Sensore dell'aria ambiente o relativo cablaggio difettoso",
      "soluzione": "Verificare il collegamento e sostituire il sensore dell'aria ambiente",
      "gravita": 2,
      "modelli": [
        "HPWH 2.1 200 U02",
        "HPWH 2.1 260 U02",
        "HPWH 2.1 200 U02 S",
        "HPWH 2.1 260 U02 S"
      ],
      "fonte": "https://tesy.com/web/files/products/546/product_files/User-manual-AquaThermica.pdf"
    }
  ],
  "Viessmann": [
    {
      "codice": "62",
      "descrizione": "Intervento del limitatore di sicurezza di massima temperatura",
      "causa": "Sovratemperatura per circolazione insufficiente, impianto scarico o valvola a tre vie.",
      "soluzione": "Verificare riempimento, precarica del vaso, portata della pompa e valvola a tre vie; sfiatare. Reset.",
      "gravita": 3,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    },
    {
      "codice": "63",
      "descrizione": "Intervento del limitatore di temperatura fumi",
      "causa": "Surriscaldamento dei fumi per circolazione insufficiente, impianto scarico o scambiatore sporco.",
      "soluzione": "Verificare riempimento, precarica del vaso, portata della pompa e valvola a tre vie; sfiatare. Ripristinare il guasto solo a camino raffreddato.",
      "gravita": 3,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    },
    {
      "codice": "74",
      "descrizione": "Pressione impianto troppo bassa",
      "causa": "Impianto non caricato, perdita nel circuito o vaso di espansione scarico.",
      "soluzione": "Rabboccare l'impianto e sfiatare. Se il guasto si ripete, controllare il sensore di pressione con un manometro esterno, la precarica del vaso di espansione e i valori di pressione impostati.",
      "gravita": 2,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    },
    {
      "codice": "75",
      "descrizione": "Portata assente",
      "causa": "Assenza di circolazione: impianto scarico o con aria, valvole BDF chiuse, sensore di portata o pompa guasti.",
      "soluzione": "Rabboccare e sfiatare. Se il guasto si ripete, aprire/controllare le valvole BDF, il sensore di portata (se presente) e la pompa di circolazione.",
      "gravita": 2,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    },
    {
      "codice": "87",
      "descrizione": "Pressione impianto troppo alta",
      "causa": "Sovrappressione dell'impianto, vaso di espansione scarico o difettoso, valvole BDF chiuse o sensore di pressione errato.",
      "soluzione": "Correggere la pressione dell'impianto. Controllare la precarica del vaso di espansione, l'apertura delle valvole BDF e il sensore di pressione con manometro esterno.",
      "gravita": 2,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    },
    {
      "codice": "89",
      "descrizione": "Pompa di circolazione interna bloccata",
      "causa": "Pompa bloccata da detriti o calcare oppure guasta.",
      "soluzione": "Controllare la pompa di circolazione e sostituirla se bloccata o guasta.",
      "gravita": 2,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    },
    {
      "codice": "176",
      "descrizione": "Ristagno di condensa nel corpo caldaia",
      "causa": "Scarico condensa ostruito o gelato, sifone intasato.",
      "soluzione": "Eliminare il ristagno di condensa, pulire sifone e scarico; sostituire isolanti, elettrodi e retina del bruciatore. Smontare il ventilatore prima di aprire il bruciatore.",
      "gravita": 3,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    },
    {
      "codice": "345",
      "descrizione": "Intervento del limitatore di temperatura",
      "causa": "Scambio termico insufficiente per impianto scarico o con aria, vaso scarico, portata bassa o valvola a tre vie; scambiatore sanitario incrostato.",
      "soluzione": "Verificare il riempimento dell'impianto e la precarica del vaso, la portata della pompa e la valvola a tre vie; sfiatare. Se il guasto avviene in sanitario, controllare e decarbonizzare bollitore o scambiatore a piastre.",
      "gravita": 3,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    },
    {
      "codice": "347",
      "descrizione": "Ricircolo dei fumi",
      "causa": "Perdite, contropressione o ostruzioni nel condotto fumi, pendenza insufficiente.",
      "soluzione": "Verificare tenuta, pendenza, ostruzioni e contropressione del condotto fumi; ripristinare il camino. Reset.",
      "gravita": 3,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    },
    {
      "codice": "349",
      "descrizione": "Portata massica d'aria non rilevata correttamente nel gruppo ventilatore",
      "causa": "Polvere nell'aria di aspirazione, retina del bruciatore sporca o ventilatore guasto.",
      "soluzione": "Controllare la polvere nell'aria di aspirazione e la pulizia della retina del bruciatore; reset. Se il guasto si ripete, sostituire il gruppo ventilatore.",
      "gravita": 3,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    },
    {
      "codice": "357",
      "descrizione": "Alimentazione gas insufficiente",
      "causa": "Rubinetti gas chiusi, pressione statica o di esercizio insufficiente, linea gas o pressostato gas non idonei, perdita nel regolatore di pressione.",
      "soluzione": "Aprire il rubinetto principale del gas e quello di intercettazione; misurare pressione statica e di esercizio; verificare dimensionamento della linea gas e del pressostato gas; controllare la resistenza della bobina della valvola gas (circa 4 kΩ) e l'isolamento dell'elettrodo di accensione. Reset.",
      "gravita": 3,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    },
    {
      "codice": "359",
      "descrizione": "Nessuna scintilla di accensione",
      "causa": "Elettrodo di accensione con isolamento danneggiato, modulo di accensione o HBMU guasto, cablaggi interrotti.",
      "soluzione": "Verificare l'isolamento dell'elettrodo di accensione; misurare 230 V~ al modulo di accensione durante la fase di accensione; controllare cablaggi e connessioni; sostituire modulo di accensione o HBMU se necessario. Reset.",
      "gravita": 3,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    },
    {
      "codice": "361",
      "descrizione": "Segnale di fiamma assente o insufficiente all'accensione",
      "causa": "Elettrodo di ionizzazione sporco o distanza errata, connessioni allentate, aria comburente contaminata.",
      "soluzione": "Controllare l'elettrodo di ionizzazione, il cavo e i connettori; eliminare eventuali depositi. Verificare l'aria comburente e il condotto fumi. Reset.",
      "gravita": 3,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    },
    {
      "codice": "369",
      "descrizione": "Fiamma persa subito dopo la formazione, durante il tempo di sicurezza",
      "causa": "Pressione gas insufficiente, ricircolo dei fumi, elettrodo di ionizzazione sporco o distanza errata.",
      "soluzione": "Verificare l'alimentazione gas (pressione e pressostato di flusso), il ricircolo dei fumi nel condotto e la distanza/pulizia dell'elettrodo di ionizzazione. Reset.",
      "gravita": 3,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    },
    {
      "codice": "372",
      "descrizione": "Perdite di fiamma ripetute durante la calibrazione",
      "causa": "Elettrodo o cablaggio difettoso, ricircolo fumi, ristagno di condensa, filtro della valvola gas sporco.",
      "soluzione": "Controllare elettrodo di ionizzazione e cablaggio, condotto fumi, scarico condensa e filtro della valvola gas. Reset.",
      "gravita": 3,
      "modelli": [
        "Vitodens 100-W B1HF 25",
        "Vitodens 100-W B1HF 32"
      ],
      "fonte": "https://www.viessmann.co.uk/content/dam/public-brands/gb/pdf/instructions/Vitodens%20100-W%20installation%20instructions.pdf"
    }
  ]
};

  marche.forEach(function (m) {
    if (m.nome === "Bosch") return; // codici gestiti direttamente dal manuale Condens 7000iW
    var extra = EXTRA_CODES[m.nome];
    if (!extra || !extra.length) return;
    var byCode = {};
    m.codici.forEach(function (x) { byCode[String(x.codice).toLowerCase()] = x; });
    extra.forEach(function (x) {
      if (!x || !x.codice) return;
      var key = String(x.codice).toLowerCase();
      var existing = byCode[key];
      if (existing) {
        if (x.descrizione) existing.descrizione = x.descrizione;
        if (x.causa) existing.causa = x.causa;
        if (x.soluzione) existing.soluzione = x.soluzione;
        if ([1, 2, 3].indexOf(Number(x.gravita)) >= 0) existing.gravita = Number(x.gravita);
        if (x.modelli && x.modelli.length) {
          existing.modelli = existing.modelli || [];
          var set = {};
          existing.modelli.forEach(function (v) { set[String(v).toLowerCase()] = true; });
          x.modelli.forEach(function (v) {
            if (!set[String(v).toLowerCase()]) { existing.modelli.push(String(v)); set[String(v).toLowerCase()] = true; }
          });
        }
        if (!existing.fonte && x.fonte) existing.fonte = x.fonte;
      } else {
        m.codici.push({
          codice: String(x.codice), descrizione: x.descrizione || "", causa: x.causa || "",
          soluzione: x.soluzione || "", gravita: Number(x.gravita) || 2,
          modelli: x.modelli || [], fonte: x.fonte || ""
        });
        byCode[key] = m.codici[m.codici.length - 1];
      }
    });
  });

  // Link diretti ai PDF ufficiali verificati.
  // Chiave: "marca||titolo documento". Se assente, il sito usa la ricerca web.
  var PDF_LINKS = {
    "Ariston||Genus One - Manuale utente (IT)": "https://www.ariston.com/content/dam/ariston/it/products/boilers/condensation/genus-one-net/manuale-uso-genus-one-net.pdf",
    "Ariston||Genus One - Manuale installatore (IT)": "https://www.ariston.com/content/dam/ariston/it/products/boilers/condensation/genus-one-net/manuale-installazione-e-manutenzione-genus-one-net.pdf",
    "Ariston||CARES PREMIUM IN - Manuale installazione e manutenzione (IT)": "https://www.ariston.com/content/dam/ariston/it/products/boilers/condensation/cares-premium-in/manuale-installazione-e-manutenzione-cares-premium-in.pdf",
    "Ariston||Genus One Net - Libretto installatore (IT)": "https://www.ariston.com/content/dam/ariston/it/products/boilers/condensation/genus-one-net-it/libretto-installatore-genus-one-2b-net.pdf",
    "Ariston||Next Evo X - Manuale installazione (IT)": "https://www.ariston.com/content/dam/ariston/it/products/water-heater/gas/next-evo-x/manuale-uso-e-installazione-next-evo-x.pdf",
    "Baltur||TBG - Manuale bruciatore (IT)": "https://www.baltur.com/it/balturdocuments-download/20C04F94175842D8AA19F255E70DCC04?document=B381091ECC614B42A6E9D917DA4492B3",
    "Baltur||TBL - Manuale bruciatore gasolio (IT)": "https://www.baltur.com/it/balturdocuments-download/3088C8B059CA475BA49CFC37DDE08189?document=F57DB7231A0E44CCAC1D077025F5B3E7",
    "Baxi||Luna Duo-tec - Manuale d'uso (IT)": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf",
    "Baxi||Luna Duo-tec - Manuale installatore (IT)": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf",
    "Beretta||Idrabagno - Manuale installazione (IT)": "https://www.berettaclima.it/ricerca-documentazione?action=download&id=20143031-fe0830cb01fe256fe0afa929969c0a06",
    "Biasi||Rinnova ADAPTIVE - Manuale utente (IT)": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf",
    "Biasi||Rinnova ADAPTIVE - Manuale installatore (IT)": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf",
    "Bosch||Condens 7000i - Manuale utente (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720882555",
    "Bosch||Condens 7000i - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720882407",
    "Bosch||Condens 1200 W - Manuale utente (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721859791",
    "Bosch||Condens 1200 W - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721859790",
    "Bosch||Condens 1200 W 32/35 - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721110213",
    "Bosch||Condens 2300 W - Manuale utente (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720878839",
    "Bosch||Condens 2300 W - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720878837",
    "Bosch||Condens 4300i W C - Manuale utente (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720891326",
    "Bosch||Condens 4300i W C - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720891208",
    "Bosch||Condens 4300i W P - Manuale utente (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720891327",
    "Bosch||Condens 4300i W P - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720891209",
    "Bosch||Condens 5000 W 21/27 - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720882974",
    "Bosch||Condens 9000i W - Manuale installatore e manutenzione (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720889283",
    "Bosch||Condens 9000i W - Manuale uso (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720819835",
    "Bosch||Condens 5300i WM 24/100 S - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721827400",
    "Bosch||Condens 5300i WT - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805081",
    "Bosch||Condens 5300i WM 24/100 - Manuale utente (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721827401",
    "Bosch||Condens 5300i WM 24/100 - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721827400",
    "Bosch||Condens 5300i WM 24/210 - Manuale utente (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721827404",
    "Bosch||Condens 5700i W - Manuale utente (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721852664",
    "Bosch||Condens 5700i W ComSys C6 - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721852646",
    "Bosch||Condens 5700i W ComSys C5 - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721852598",
    "Bosch||Condens 5700i WT - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721805079",
    "Bosch||Therm 4600 S - Manuale installazione e uso (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720820661",
    "Bosch||Therm 4600 SO - Manuale installazione e uso (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720820660",
    "Bosch||Therm 4000 T - Manuale installazione e uso (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721861473",
    "Bosch||Gaz 6000 W - Manuale installatore (EN)": "https://www.bosch-homecomfort.com/ocsmedia/optimized/full/o330653v52_6720866247.pdf",
    "Bosch||Compress 2000 AWF - Installazione e istruzioni per l'uso (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721859588.pdf",
    "Chaffoteaux||Pigma Advance - Manuale utente (IT)": "https://www.chaffoteaux.it/themes/file_product/pdf3812-20181121190248.pdf",
    "Ferroli||Bluehelix Tech - Manuale d'uso (IT)": "https://cms.ferroli.com/sites/default/files/import/document/BLUEHELIX%20TECH%20C.pdf",
    "Fondital||Antea Condensing KC 12/24/28 - Installazione, uso e manutenzione (EN)": "https://www.fondital.com/downloads/3861/243/IST-ANTEA-CONDENSING-GRUNDFOS-ERP-GAR-AEE-H2-EN.pdf",
    "Ferroli||Bluehelix Tech - Manuale installatore (IT)": "https://cms.ferroli.com/sites/default/files/import/document/BLUEHELIX%20TECH%20C.pdf",
    "Hermann Saunier Duval||Thematek Condensing - Manuale utente (IT)": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292726-05-2972161.pdf",
    "Immergas||Victrix Tera - Libretto istruzioni (IT)": "https://www.immergas.com/media/Documentale/640ad8aa4a017f30786c1647/Victrix-Tera-24-28-V2.pdf",
    "Italtherm||City Class - Manuale utente (IT)": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf",
    "Italtherm||City Class - Manuale installatore (IT)": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_C_NOx_1855.pdf",
    "Junkers||Cerapur - Manuale utente (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720612689",
    "Junkers||HydroPower - Manuale installazione (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720606712",
    "Radiant||R2K - Manuale utente (IT)": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf",
    "Radiant||R2K - Manuale installatore (IT)": "https://www.radiant.it/pacchetti/manuali-r2k_24/?wpdmdl=8514&refresh=6ae90293391bb1793655443&ind=b3704d4f4c0a708416989b1ab6a4f5f8&filename=A011A372V101-R2K_24-RAD-ITA-Manuale-2504.1_BCS30_firm.H218C25(SAF)_SKB1.3_ST_GPA_II2HMY203P_A5.pdf",
    "Saunier Duval||ThemaFast Condens - Manuale utente (IT)": "https://www.hermann-saunierduval.it/downloads/documentazione-1/ag24/0020292728-05-2972150.pdf",
    "Saunier Duval||Opalia F - Manuale installazione (IT)": "https://www.hermann-saunierduval.it/downloads/documentazione-1/manuali-d-installazione/scadabagni/opalia-manuale-installazione-v2-420061.pdf",
    "Sime||Murelle EV - Manuale d'uso (IT)": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT",
    "Sime||Murelle EV - Manuale installatore (IT)": "https://doc.sime.it/SimeWSPortale/DownloadPdf?docId=1d3bac03-820a-4831-b79c-c6c67f09b1b8&fileName=6316110%20-Murelle%20EV%20-IT.pdf&lingua=IT",
    "Tesy||ModEco - Manuale d'uso (IT)": "https://tesy.com/web/files/products/4/line_files/204075_004_106079_001_Manual.pdf",
    "Unical||Kone - Manuale d'uso (IT)": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_UTENTE1-1X_00334660.pdf",
    "Unical||Kone - Manuale installatore (IT)": "https://www.unicalag.it/upload/blocchi/X776allegatoMANUALE_INSTALLAZIONE1-1X_00334659.pdf",
    "Vaillant||ecoTEC plus - Manuale d'uso (IT)": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-uso/murali-condensing-5/istruzioni-uso-ecotec-plus-2020-1752509.pdf",
    "Vaillant||atmoMAG / turboMAG - Manuale installazione (IT)": "https://supporto.vaillant.it/downloads/vgoa-vaillant-it-doc/istruzioni-installazione/scaldabagni-2/scaldabagni-2015/installazione-atmomag-xz-2015-517780.pdf",
    "Viessmann||Vitodens 100-W - Istruzioni d'uso (IT)": "https://static.viessmann-climatesolutions.com/resources/technical_documents/IT/it/VBA/6135867VBA00011_1.pdf",
    "Westen||Quasar - Manuale utente (IT)": "https://www.westen.hu/wp-content/uploads/2021/09/13-710729002-Quasar-D-it-en-es-ru-hu-ro-el.pdf",
    "ELM Leblanc||Axélis CONDENS - Manuale utente (IT)": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/uso_axelis_condens_gvs_c_14_22-3c___gvm_c_24_28-3_c__ottobre_2010.pdf",
    "ELM Leblanc||Axélis CONDENS - Manuale installatore (IT)": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf",
    "ELM Leblanc||Odéalis CONDENS - Manuale utente (IT)": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/uso_odealis_24_28.pdf",
    "ELM Leblanc||Odéalis CONDENS - Manuale installatore (IT)": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/istallazione_odealis_24_28.pdf",
    "ELM Leblanc||Mégalis CONDENS - Manuale utente (IT)": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/istruzioni_uso_megalis_tutte.pdf",
    "ELM Leblanc||Mégalis CONDENS - Manuale installatore (IT)": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/istruzioni_installazione_megalis_tutte.pdf",
    "ELM Leblanc||Mégalis CONDENS BALCONY - Manuale utente (IT)": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/uso_megalis_condens_balcony_incasso_gvm_c_24_28-1_eb_gvm_c_24_28-1_ei.pdf",
    "ELM Leblanc||Mégalis CONDENS INCASSO - Manuale installazione (IT)": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/installazione_megalis_condens_balcony_incasso_gvm_c_24_28-1_eb_gvm_c_24_28-1_ei.pdf",
    "ELM Leblanc||Stellis modulCONDENS - Manuale utente (IT)": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/uso_modulcondens.pdf",
    "ELM Leblanc||Stellis modulCONDENS - Manuale installazione (IT)": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/installazione_stelli_modulcondens_svb_c_30_100-4_m.pdf",
    "ELM Leblanc||Axélis CONDENS - Addendum istruzioni installazione (IT)": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/addendum_istruzioni_inst_axelis_.pdf",
    "ELM Leblanc||Stellis SVB C - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720613915",
    "ELM Leblanc||Stellis SVB C Solar - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720613922",
    "ELM Leblanc||Stellis SVB C 22/75 S - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720645569",
    "ELM Leblanc||Stellis SVB C 14/30 Solar - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648814",
    "ELM Leblanc||Stellis SVB C 14/22/30 - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720648817",
    "ELM Leblanc||Stellis SVB C 30 - Manuale installatore (IT)": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720811335",
    "ELM Leblanc||Mégalis 400 - Manuale installatore (FR)": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720612304",
    "ELM Leblanc||Mégalis 400 R - Manuale installatore (FR)": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720616907",
    "ELM Leblanc||Mégalis NGVA - Manuale installatore (FR)": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720610309",
    "ELM Leblanc||Mégalis NGLA - Manuale installatore (FR)": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720610310",
    "ELM Leblanc||Mégalis / Mégalia / Égalis - Manuale installatore (FR)": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720616899",
    "ELM Leblanc||Mégalis iCondens - Manuale installatore (FR)": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6721826519",
    "ELM Leblanc||Stellis GVSC 28 / GVAC 35 - Manuale installatore (FR)": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720615795",
    "ELM Leblanc||Stellis SVB C 26-1 HN - Manuale installatore (FR)": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720611313",
    "ELM Leblanc||Ondéa Hydropower LC 10/13/16 - Manuale installatore (FR)": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720606818",
    "ELM Leblanc||Ondéa Hydropower Bas NOx LC 9 - Manuale installazione e uso (FR)": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720870424",
    "ELM Leblanc||Ondéa Hydropower Bas NOx LC 10/14 - Manuale installazione e uso (FR)": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720870425",
    "ELM Leblanc||Scaldacqua WR10 G - Manuale installatore (FR)": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720607261",
    "ELM Leblanc||Scaldacqua WR8 G - Manuale installatore (FR)": "https://bosch-fr-fr-b.boschhc-documents.com/download/pdf/file/6720607272"
  };

  marche.forEach(function (m) {
    m.documenti.forEach(function (doc) {
      var link = PDF_LINKS[m.nome + "||" + doc.titolo];
      if (link) doc.pdf = link;
    });
  });

  // Verificato il 04/11/2026: listino ufficiale Buderus 2025, capitolo caldaie murali.
  var buderus = marche.find(function (brand) { return brand.nome === "Buderus"; });
  if (buderus) {
    [["GB182i.2-24 KW H", "24", "Combinata: 24 kW in riscaldamento (80/60 °C), 25,5 kW portata termica ACS."],
     ["GB182i.2-24 KDW H", "24", "Combinata: 24 kW in riscaldamento (80/60 °C), 30,5 kW portata termica ACS."],
     ["GB182i.2-35 KW H", "33,6", "Combinata: 33,6 kW in riscaldamento (80/60 °C), 34,4 kW portata termica ACS."]].forEach(function (item) {
      buderus.modelli.push(m("Logamax plus " + item[0], "Caldaia murale a condensazione", "Metano/GPL (con trasformazione)", item[1], item[2]));
    });
    buderus.documenti.push(d("Listino Buderus 2025 - dati tecnici caldaie murali (IT)", "Catalogo", "https://www.buderus.com/it/media/country_pool/documents/listino-2025/capitolo_2_caldaie_murali.pdf"));
  }

  // ─── Cronologia delle build e degli aggiornamenti applicati ──
  // Ogni nuova build/applicazione di modifiche va aggiunta qui IN TESTA
  // (ordine cronologico inverso): build, data, titolo e voci con tipo
  // "nuovo" | "dati" | "modifica" | "correzione". La pagina #/aggiornamenti
  // del sito e dell'app le mostra automaticamente.
  const versioni = [
    { build: "v3.4.108+108", data: "27/11/2026", titolo: "Prestazioni: scroll più fluido e dati senza duplicati", voci: [
      { tipo: "modifica", testo: "Le liste lunghe di codici errore ora vengono disegnate solo per la parte visibile (content-visibility): scorrimento più rapido nelle marche con molti codici." },
      { tipo: "dati", testo: "Unite 7 voci identiche (stesso codice e stesso contenuto) che comparivano due volte. Le varianti legittime con lo stesso codice ma contenuto diverso restano separate." }
    ]},
    { build: "v3.4.107+107", data: "27/11/2026", titolo: "Stabilità e scorrimento: guardia errori JS e fix scroll", voci: [
      { tipo: "correzione", testo: "Aggiunta una guardia globale (window.onerror/unhandledrejection): un errore JavaScript non chiude più l'app ma mostra un avviso con pulsante Ricarica." },
      { tipo: "modifica", testo: "Rimosso il collasso animato di header e barra di navigazione allo scroll: causava reflow e salti di pagina. Ora scorrono via naturalmente, con scorrimento più fluido." }
    ]},
    { build: "v3.4.106+106", data: "26/11/2026", titolo: "Chiusura catalogo v3.4.x: 27 marche completate, 1.081 codici integrati", voci: [
      { tipo: "dati", testo: "Catalogo caldaie v3.4.x completato: 27 marche integrate con codici da manuali ufficiali (Bosch, Junkers, Lamborghini, Riello, Fondital, Cosmogas, Sylber, Sime, Elco, Savio, Westen, Unical, Biasi, Baltur, Italtherm, Cointra, Radiant, Tesy, Immergas, Baxi, Ferroli, Ariston, Beretta, Vaillant, Viessmann, Chaffoteaux, Saunier Duval, Hermann). Totale ~1.081 nuovi codici errore verificati. Marche con modelli non allineati ai manuali trovati (Bongioanni Bigi/Multidea/Janus/Duo, Ar-Therm Miny/Elite/Murena, ELM Leblanc): mantenuti codici esistenti (6 Bongioanni, 5 Ar-Therm) senza integrazioni non verificate." }
    ]},
    { build: "v3.4.105+105", data: "26/11/2026", titolo: "Bosch Compress 2026: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 90 codici errore (1001, 1010, 1017, 1018, 1037, 1041, 1081, 1082, 1201, 3021-3024, 3061-3064, 3071-3074, 3081-3084, 3091-3094, 3102, 3111-3114, 3121-3124, 3141-3144, 3161-3164, 3181-3184, 5102-5136) per Bosch Compress 5800i/6800i AW, AWMHi, AWMi, AWEi/D, AWMMBi/D (gamma 2026), da service manual ufficiale tedesco/inglese (Compress 5800i/6800i AW Logatherm WLW176i/186i AirX 500, rev. 13.04.2026)." }
    ]},
    { build: "v3.4.104+104", data: "26/11/2026", titolo: "Tesy: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 14 codici errore (P1, P2, P3, P4, P5, P6, P8, E1, E2, E3, E4, E5, EC, E8) per Tesy HPWH 2.1 (pompe di calore per ACS), da manuale ufficiale inglese (AquaThermica HPWH 2.1 User/Installation Manual)." }
    ]},
    { build: "v3.4.103+103", data: "26/11/2026", titolo: "Radiant: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 13 codici errore (E06, E15, E16, E18, E21, E22, E35, E40, F08, F09, F28, F33) per Radiant R2K/RKA, da manuale ufficiale italiano (R2K 24/28/34)." }
    ]},
    { build: "v3.4.102+102", data: "26/11/2026", titolo: "Cointra: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 38 codici errore (A05, A06, F10, F11, F12, F13, F14, F15, F34, F39, F41, F42, F43, F50, F51, F52, F53, F56, A54, A55, A61, A62, A63, F64, A65, F66, A23, A24, F20, F21, F40, F47, F67, F68, A68, A64, F66) per Cointra Superlative Plus (gruppo Ferroli), da manuale ufficiale spagnolo (Superlative Plus 24C/28C)." }
    ]},
    { build: "v3.4.101+101", data: "26/11/2026", titolo: "Italtherm: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 25 codici errore (E04, E07, E08, E09, E11, E13, E15, E16, E17, E22, E23, E24, E25, E29, E31, E35, E38, E39, E42, E43, E44, E45, E50, E74) per Italtherm City Class, da manuale ufficiale italiano (LIBRETTO_CITY_CLASS_2478)." }
    ]},
    { build: "v3.4.100+100", data: "26/11/2026", titolo: "Baltur: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 32 codici errore (10, 12, 13, 15, 18, 19, 20, 28, 40, 50, 53, 55, 92, 109, 110, 117, 118, 125, 128, 129, 130, 133, 134, 135, 154, 160, 178, 270, 317, 384, 385, 431) per Baltur Gioia Kondensing, da manuale ufficiale italiano." }
    ]},
    { build: "v3.4.99+99", data: "26/11/2026", titolo: "Biasi: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 35 codici errore (E01-E12, E14, E16, E19, E22, E23, E25, E26, E28, E35, E50, E52, E55, E68, E69, E77, E91, E96, E97, E98, E99, L1, Lc26) per Biasi Basica Cond/Recupera, da manuale ufficiale italiano (BASICA DGT R NOx)." }
    ]},
    { build: "v3.4.98+98", data: "26/11/2026", titolo: "Unical: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 47 codici errore (E08, E09, E12, E13, E15, E16, E17, E18, E19, E21, E22, E23, E24, E26, E27, E28, E30, E32, E37, E38, E40, E41, E43, E44, E47, E50, E53, E55, E56, E57, E58, E60, E61, E62, E63, E70, E78, E85, E88, E93, E97, E98, E99, E151, E158, E160, E162) per Unical Kone/Alkon, da manuale ufficiale italiano." }
    ]},
    { build: "v3.4.97+97", data: "26/11/2026", titolo: "Westen: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 43 codici errore (10, 12, 13, 15, 18, 19, 20, 28, 40, 50, 53, 55, 92, 109, 117, 118, 125, 128, 129, 130, 133, 134, 135, 154, 160, 178, 270, 317, 384, 385, 431, E01-E10, E22, E26) per Westen Quasar/Pulsar, da manuale ufficiale italiano (Boyler Condens / Quasar E)." }
    ]},
    { build: "v3.4.96+96", data: "26/11/2026", titolo: "Fondital: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 27 codici errore (E07, E14, E15, E24, E28, E31, E35, E36, E37, E38, E39, E41, E43, E44, E47, E61, E62, E63, E78, E85, E88, E99, E151, E158, E160, E162) per Fondital ISCHIA CONDENSING, da manuale ufficiale italiano (IST-ISCHIA-CONDENSING-NEXT)." }
    ]},
    { build: "v3.4.95+95", data: "26/11/2026", titolo: "Riello Family Condens: codici anomalia ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 41 codici anomalia (11, 13, 14, 21, 24, 25, 26, 27, 28, 29, 34, 37, 41, 42, 50-59, 60, 71, 72, 74, 77, 78, 79, 80-83, 91-95) per Riello Family Condens, da manuale ufficiale italiano (Family Condens rev04)." }
    ]},
    { build: "v3.4.94+94", data: "26/11/2026", titolo: "Savio: codici anomalia ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 17 codici anomalia (E04, E07, E08, E09, E11, E14, E16, E22, E23, E25, E26, E28, E35, E50, E52, E55) per Savio Acta R NOx/Inoxdens, da manuale ufficiale italiano." }
    ]},
    { build: "v3.4.93+93", data: "26/11/2026", titolo: "Elco: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 35 codici errore (10, 20, 40, 50, 61, 78, 101, 102, 104, 109, 111, 112, 114, 117, 118, 119, 129, 133, 140, 151, 154, 180, 181, 197, 201, 203, 303, 304, 306, 307, 309, 407, 601, 612) per Elco Thision XS Plus 3, da manuale ufficiale italiano." }
    ]},
    { build: "v3.4.92+92", data: "26/11/2026", titolo: "Sime: codici anomalia ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 27 codici anomalia (AL 02-15, 18, 28, 37, 40-43, 62, 72, 81, 83, 96) per Sime Praktika HE, da manuale ufficiale italiano." }
    ]},
    { build: "v3.4.90+90", data: "26/11/2026", titolo: "Cosmogas: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 40 codici Loc (Loc 0-39) per Cosmogas Q30/BMS-BS, da manuale ufficiale italiano." }
    ]},
    { build: "v3.4.91+91", data: "26/11/2026", titolo: "Sylber: codici anomalia ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 15 codici anomalia (A01, A02, A03, A04, A06, A07, A08, A09, A11, A77, A99, ADJ, ACO, E83, E84) per Sylber Style Condensing, da manuale ufficiale italiano." }
    ]},
    { build: "v3.4.89+89", data: "26/11/2026", titolo: "Lamborghini: codici anomalia ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 46 codici anomalia (01-15, 26, 34, 35, 39, 41, 42, 50, 52, 56, 61-66, 99, F04, F11, F14, F20, F34, F35, F39, F42, F43, F50, A09, A16, A21, A23, A24) per Lamborghini Taura/Xioma (gruppo Ferroli), da manuale ufficiale italiano (TITAN SILVER 24C-34C)." }
    ]},
    { build: "v3.4.88+88", data: "26/11/2026", titolo: "Junkers: codici anomalia ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 19 codici anomalia (A2, A3, A4, A5, Ad, b1, b2, C1, C4, CC, d1, d3, d5, F1, F7, FA, Fd, 89, AC) per Junkers Cerapur/Cerastar, da manuale ufficiale italiano (CERAPUR web-etk doc id 202943)." }
    ]},
    { build: "v3.4.87+87", data: "26/11/2026", titolo: "Saunier Duval/Hermann: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 27 codici errore (F1, F2, F4, F5, F6, F7, F9, F10, F11, F13, F16, F18, F19, F20, F23, F26, F01, F02, F04, F05, F06, F07, F09) per Saunier Duval e Hermann Saunier Duval, da manuale ufficiale italiano (Thema Condens / Opalia)." }
    ]},
    { build: "v3.4.86+86", data: "26/11/2026", titolo: "Chaffoteaux: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 26 codici errore (101, 104, 107, 109, 112, 114, 116, 118, 203, 205, 208, 301, 302, 303, 304, 306, 307, 313, 411, 412, 413, 503, 504, 610, 612) per Chaffoteaux Pigma/Alixia, da manuale ufficiale italiano (INOA S / EXPERT HD)." }
    ]},
    { build: "v3.4.85+85", data: "26/11/2026", titolo: "Viessmann Vitodens: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti ~50 codici errore (10, 18, 19, 20, 28, 30, 38, 40, 50, 58, 90, 98, 9E, 9F, A3, A4, A7, b0, b1, b5, b7, b8, bC, bF, C1-C5, Cd, CF, d6-d8, dA, dd, E0, E3, E4, E5, Eb, EC, Ed, F0, F1, F2, F6, F8, FF) per Viessmann Vitodens 200/300, da pagina ufficiale Viessmann (codici-di-errore.html)." }
    ]},
    { build: "v3.4.84+84", data: "26/11/2026", titolo: "Vaillant ecoTEC: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 29 codici errore (F.01, F.11, F.13, F.23, F.24, F.25, F.27, F.46, F.49, F.63, F.64, F.65, F.67, F.68, F.70, F.71, F.72, F.73, F.74, F.76, F.77, F.78, F.85, F.86, F.87, F.88, F.89, F.97) per Vaillant ecoTEC, da manuale ufficiale italiano (ecoTEC plus/pro/intro)." }
    ]},
    { build: "v3.4.83+83", data: "26/11/2026", titolo: "Beretta Exclusive Green: codici anomalia ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 38 codici anomalia (11-15, 21, 22, 24-38, 41, 42, 70, 72, 74, 78, 79, 80-83, 89, 91-95) per Beretta Exclusive Green, da manuale ufficiale italiano (Exclusive Green CSI)." }
    ]},
    { build: "v3.4.82+82", data: "26/11/2026", titolo: "Ariston Genus One/Net: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 23 codici errore (107, 112, 114, 116, 118, 203, 208, 302, 303, 304, 306, 307, 313, 411, 412, 413, 503, 504, 5P5, 5P6, 611, 612) per Ariston Genus One/Net, da manuale ufficiale italiano (GENUS ONE NET)." }
    ]},
    { build: "v3.4.81+81", data: "26/11/2026", titolo: "Ferroli Bluehelix: codici anomalia ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 24 codici anomalia (A05, F11, F12, F13, F15, F34, F35, A41, A42, F43, F52, A61, A62, A63, F64, A65, F66, A23, A24, F20, F21, A26, F40) per Ferroli Bluehelix Tech, da manuale ufficiale italiano (BLUEHELIX TECH C.pdf)." }
    ]},
    { build: "v3.4.80+80", data: "26/11/2026", titolo: "Baxi Luna Duo-tec: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 32 codici errore numerici (10, 12, 13, 15, 18, 19, 20, 28, 40, 50, 53, 55, 92, 109, 110, 117, 118, 125, 128, 129, 130, 133, 134, 135, 154, 160, 178, 270, 317, 384, 385, 431) per Baxi Luna Duo-tec, da manuale ufficiale italiano (luna-duo-tec-e.pdf)." }
    ]},
    { build: "v3.4.79+79", data: "26/11/2026", titolo: "Immergas Victrix: codici anomalia ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 18 codici anomalia (04, 05, 08, 15, 16, 23, 24, 29, 38, 43, 45, 47, 51, 60, 61, 70, 75, 76) per Immergas Victrix Tera, da manuale ufficiale italiano (webdav Immergas PC_3.027373)." }
    ]},
    { build: "v3.4.78+78", data: "26/11/2026", titolo: "Bosch Therm 4000 S + estensioni modelli WM/WT", voci: [
      { tipo: "dati", testo: "Aggiunti 22 codici errore (A0, A1, A4, A7, A9, C7, SC, CF, E0, E1, E2, E4, E9, EA, EC, EE, EF, F7, F9, FA, FC) per i modelli Bosch Therm 4000 S 11/14, da manuale ufficiale (6720815298, EN/ES/DE)." },
      { tipo: "modifica", testo: "Estesi i codici 5300i WT ai modelli basamento Condens 5300i WM 24/210 e 24/100 S; estesi i codici Condens current al modello Condens 5700i WT 24/42 S." }
    ]},
    { build: "v3.4.77+77", data: "26/11/2026", titolo: "Bosch Condens 2500 W: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti 23 codici errore (A7, A8, Ad, b2-b7, C4, C6, CC, CE, d3, E2, E9, EA, F0, F1, F7, FA, Fd, P) per il modello Bosch Condens 2500 W 24, da manuale ufficiale russo (6720866193) e pagina errori ufficiale Bosch Turchia." }
    ]},
    { build: "v3.4.76+76", data: "26/11/2026", titolo: "Bosch Gaz 4000/6000 W: codici errore convenzionali", voci: [
      { tipo: "dati", testo: "Aggiunti 9 codici errore (A4, A6, A7, Ad, b1, CE, E2, E9, EA) per i modelli Bosch Gaz 6000 W 24 e Gaz 4000 W 24 (caldaie convenzionali), da manuale ufficiale ucraino (web-etk doc id 173510). Nuovi codici Ad e b1." }
    ]},
    { build: "v3.4.75+75", data: "22/11/2026", titolo: "Ariston: codici errore ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti i codici errore Ariston dalla documentazione ufficiale (107, 307, 601, 611, 802) con cause, soluzioni, gravità e modelli Genus One / Genus One Net." }
    ]},
    { build: "v3.4.74+74", data: "22/11/2026", titolo: "Ariston: manuali ufficiali aggiunti", voci: [
      { tipo: "dati", testo: "Aggiunti i manuali ufficiali Ariston in italiano: CARES PREMIUM IN (installazione e manutenzione) e GENUS ONE NET (libretto installatore), con relativo PDF ufficiale." }
    ]},
    { build: "v3.4.73+73", data: "21/11/2026", titolo: "Bosch Condens 1200 W 32/35: manuale IT", voci: [
      { tipo: "dati", testo: "Aggiunto il PDF ufficiale Bosch GC 1200W 32/35 (installatore, IT, id 6721110213, g_datum 2026/01) alla voce Condens 1200 W 32/35 nel catalogo." }
    ]},
    { build: "v3.4.72+72", data: "21/11/2026", titolo: "Vaillant +3 codici valvola gas/scheda (F.38, F.54, F.62)", voci: [
      { tipo: "dati", testo: "Aggiunti 3 nuovi codici Vaillant in data.js: F.38 (comando di arresto valvola gas), F.54 (errore scheda elettronica), F.62 (comando blocco valvola gas non eseguito)" },
      { tipo: "dati", testo: "Descrizioni/causa/soluzione dei 3 codici Vaillant da fonti ufficiali; gravita 3 (intervento tecnico)" },
    ]},
    { build: "v3.4.71+71", data: "20/11/2026", titolo: "Immergas/Victrix + Bosch/ELM Leblanc update", voci: [
      { tipo: "nuovo", testo: "Integrazione Immergas/Victrix errori Lotteries 2&3 in extra-data.js con formato updates[]" },
      { tipo: "dati", testo: "Aggiunte 4 voci errori placeholder Lottery 2-3 sui modelli Victrix Tera 24V2/28V2 (gravità 2-3)" },
      { tipo: "modifica", testo: "Esteso codice Bosch 2910 ad ulteriori modelli 7000I/5000S in data.js" },
      { tipo: "modifica", testo: "Aggiunti 4 nuovi codici ELM Leblanc (C7, A5, d1, d5) per modelli Stellis modulCONDENS/Stellis SVB C in data.js" },
      { tipo: "modifica", testo: "Aggiunta norma installazione termostato UNI EN 14545 codice 98 in data.js" }
    ] },
    { build: "v3.4.71", data: "20/11/2026", titolo: "Correzione link manuale Vaillant ecoTEC pro", voci: [
      { tipo: "correzione", testo: "Aggiornato l'URL ufficiale del manuale Vaillant ecoTEC pro (codici di stato e diagnosi, IT) al percorso verificato su vaillant.it; allineata la versione dell'app Android alla release dati." }
    ] },
    { build: "v3.4.70", data: "20/11/2026", titolo: "Documentazione ufficiale IT: manuali aggiunti", voci: [
      { tipo: "dati", testo: "Aggiunti PDF ufficiali in italiano verificati: Baxi Luna Duo-tec (tabella codici), Beretta Exclusive Green (manuale utente e installatore), Fondital Antea Condensing (uso e installazione/manutenzione), Lamborghini Taura D (manuale utente), Vaillant ecoTEC (codici di stato e diagnosi), NIBE F1155 (installatore), Alpha Innotec NP-AW20 (installatore), Atlantic Naema 3 Micro (installazione)." }
    ] },
    { build: "v3.4.69", data: "18/11/2026", titolo: "Fondital Antea Condensing: manuale in inglese", voci: [
      { tipo: "dati", testo: "Aggiunto il manuale Fondital Antea Condensing KC 12/24/28 in inglese, unica lingua pubblicata dal costruttore; la voce dichiara la lingua nel titolo e non copre le due voci in italiano, per le quali non esiste fonte ufficiale." }
    ] },
    { build: "v3.4.68", data: "18/11/2026", titolo: "Bosch Condens 9000iW, 5300i WM e 5000 W 21/27", voci: [
      { tipo: "nuovo", testo: "Aggiunti i modelli Bosch Condens 5000 W 21/27 (GC5000 W 21/27 R, cod. 7 716 704 722), Condens 9000iW 20 E 23 / 30 E 23 (varianti EB 23) e Condens 5300i WM 24/100 S, con i dati tecnici dei manuali ufficiali." },
      { tipo: "dati", testo: "Condens 5000 W 21/27: 7 codici dalla tabella del manuale installatore (E9, EA, F0, F1, F7, FA, Fd). In questa serie Fd significa tasto reset premuto per errore, non tensione di rete: voce separata." },
      { tipo: "dati", testo: "Condens 9000iW: 25 nuovi codici dalla tabella ufficiale (216, 217, 218, 220, 221, 231, 237, 239, 240, 259, 260, 261, 272, 280, 290, 323, 330, 331, 342, 361, 364, 390, 1011, 1012, 1023), gravita derivata dalla classe del manuale." },
      { tipo: "dati", testo: "Aggiunti i manuali ufficiali Condens 9000i W (installatore e uso) e Condens 5300i WM 24/100 S in italiano." }
    ] },
    { build: "v3.4.67", data: "18/11/2026", titolo: "Sincronizzazione sito e app Android", voci: [{ tipo: "correzione", testo: "Risolto un disallineamento trovato in audit: l'app Android incorporava una copia di app.js più vecchia del sito (funzionalità scanner aggiornate mancanti nell'APK) e mancava il file MENU-STRUTTURA.md. Sito e asset dell'app sono ora identici." }] },
    { build: "v3.4.66", data: "16/11/2026", titolo: "Scanner: data mese/anno letta come anno", voci: [{ tipo: "correzione", testo: "Quando la targhetta riporta la data in formato mese/anno («09/2016», «05.2019») il mese non viene più letto come anno: viene restituito l'anno della data, anche se l'etichetta e la data sono su righe diverse." }] },
    { build: "v3.4.65", data: "15/11/2026", titolo: "Novità: aggiornamento completo catalogo 2026", voci: [{ tipo: "dati", testo: "Aggiornate note brand con novità 2026: NIBE (R290 S2060/S2061-5/S2125), Alpha Innotec (Magis M Top R290), Daikin (X Series, Altherma 4 R-290), Mitsubishi (Ecodan R290), Panasonic (Aquarea Gen L), Robur (GAHP Plus, Electric/Abso/Classic Line), Buderus (HP ISH 2025), De Dietrich (New Products 2025/2026), Remeha (Quinta Ace S), Thermital (nuova identità brand), Ferroli (FeelPro app, OMNIA LIFE M R290). Aggiunti modelli R290 a NIBE e Alpha Innotec. Bollettino sicurezza Elm Leblanc ondéa HYDROPOWER BAS NOx." }] },
    { build: "v3.4.64", data: "15/11/2026", titolo: "Novità: codici guasto estesi per Robur, De Dietrich e Remeha", voci: [{ tipo: "dati", testo: "Aggiunti codici guasto reali per Robur (E01-E03, U01-U02, A01-A02 DDC controller), De Dietrich (E12, E13, E25, E26, E31 pressione e comunicazione), Remeha (codici 1, 52, 225, 268 cross-referenced da NIBE). Loghi ufficiali verificati per tutti i brand del catalogo." }] },
    { build: "v3.4.63", data: "15/11/2026", titolo: "Novità: codici guasto reali per le pompe di calore", voci: [{ tipo: "dati", testo: "Sostituiti i codici generici (E01–E12) di NIBE, Alpha Innotec e Atlantic con codici allarme reali estratti dai manuali ufficiali: NIBE 2/3/6/10/11/12 (sensore BT2/BT3/BT6/BT10/BT11/BT12), Alpha Innotec 761–766 (LIN timeout, sensori Tü/Tü1, riscaldatore compressore, surriscaldamento), Atlantic 10/11/60/83/86/FU (sensori, comunicazione, pressostato alta pressione). Pacific resta con codici generici (nessun manuale ufficiale trovato online)." }] },
    { build: "v3.4.62", data: "15/11/2026", titolo: "Loghi per Pacific, NIBE, Alpha Innotec e Atlantic", voci: [{ tipo: "nuovo", testo: "Aggiunti i loghi delle marche Pacific, NIBE, Alpha Innotec e Atlantic: ora il catalogo e le schede marca mostrano il logo di ciascuna." }] },
    { build: "v3.4.61", data: "15/11/2026", titolo: "Catalogo: novità 2026 e pompe di calore visibili", voci: [{ tipo: "correzione", testo: "Pacific, NIBE, Alpha Innotec e Atlantic erano state salvate per errore tra i codici di Olimpia Splendid e non comparivano in catalogo: ora sono marche attive con i loro modelli." }, { tipo: "nuovo", testo: "Nuovi modelli da fonti ufficiali: WOLF CGB-2-75/100, De Dietrich Virtuens MCA 15 e AMC PRO EVO 35/45/65/90, Robur Hydro 80/110, Daikin Altherma 4 H F e Altherma 3 H HT." }, { tipo: "nuovo", testo: "Mitsubishi Ecodan R290 PUZ-WZ50VAA/60VAA, Panasonic Aquarea Generazione L e Aquarea DHW, Aermec PRGI e PRG, Haier AW26-40NMYGHA, Emmeti etiKa Evo 2.0/Power/Power Pwe, Navien NCB700/500 ON, Olimpia Splendid Sherpa Monobloc S2, Tower S2 e SHW S3." }, { tipo: "correzione", testo: "Sostituito il link della scheda tecnica Haier R290, che restituiva errore 404, con il PDF ufficiale della gamma pompe di calore." }, { tipo: "dati", testo: "Aggiunti il Catalogo Residenziale Daikin 2026, il Leaflet Panasonic Aquarea 2026 e la brochure Haier ATW 2026." }] },
    { build: "v3.4.60", data: "14/11/2026", titolo: "Scanner: anno di costruzione più affidabile", voci: [{ tipo: "correzione", testo: "L'anno viene cercato su più etichette (fabbricato, costruito, produzione, data, MFG/MFD, manufactured, built) e anche sulla riga prima o dopo quella dell'etichetta: molte targhette lo stampano dentro un riquadro separato." }, { tipo: "correzione", testo: "Le cifre lette come lettere («2O18», «20l9») vengono recuperate; se la targhetta riporta più date, prevale quella di costruzione o fabbricazione." }, { tipo: "correzione", testo: "Quando non c'è etichetta ma sulla targhetta compare un solo anno o una sola data (es. «05/2019»), viene usato come stima se marca e modello sono riconosciuti." }] },
    { build: "v3.4.59", data: "14/11/2026", titolo: "Scanner: sigle Acleis ricomposte", voci: [{ tipo: "correzione", testo: "Le targhette Bosch Acleis lette come «ACLRIS N GY23» o «ACLEIS N GYM23» vengono ricomposte in «ACLEIS N GVM 23», con la potenza 23 kW da catalogo anche quando il codice non è leggibile." }] },
    { build: "v3.4.58", data: "14/11/2026", titolo: "Scanner: lettere confuse ricondotte alla banca dati", voci: [{ tipo: "correzione", testo: "Numero di serie: le cifre lette come lettere simili (O/0, I-L/1, S/5, B/8, Z/2, G/6, Q/9, A/4, T/7) vengono recuperate sui seriali numerici, mentre quelli davvero alfanumerici restano intatti." }, { tipo: "correzione", testo: "Marca: grafie lette male come «B0SCH» o «BOSSH» vengono ricondotte alla marca giusta e tolte dalla riga del modello." }, { tipo: "correzione", testo: "Modello: il confronto con la banca dati tollera le lettere confuse («GENUS 0NE 24» diventa Genus One 24) senza inventare modelli con numeri diversi." }] },
    { build: "v3.4.57", data: "14/11/2026", titolo: "Scanner: motore OCR riparato", voci: [{ tipo: "correzione", testo: "La build release offuscava le classi di ML Kit e il riconoscimento falliva sempre con un errore interno del motore (null object reference): la release non viene più offuscata, quindi l'OCR offline torna utilizzabile." }, { tipo: "correzione", testo: "Messaggi di errore con codice e dettaglio del motore OCR, più autodiagnosi su un'immagine di prova per distinguere un guasto del motore da una foto difficile." }] },
    { build: "v3.4.56", data: "14/11/2026", titolo: "Scanner: motore OCR verificato e immagini ridotte", voci: [{ tipo: "correzione", testo: "L'OCR riceve prima le immagini ridotte (2400 px, targhetta 1600 px) e solo come ultima risorsa la foto originale: una foto da 12 MP poteva far fallire il motore per memoria." }, { tipo: "correzione", testo: "Test automatico del motore OCR su un'immagine generata: se il motore non legge, il messaggio lo dice con codice e dettaglio dell'errore invece di un generico testo non leggibile. Il riconoscitore viene ricreato una volta se una chiamata fallisce." }, { tipo: "correzione", testo: "Corretti i caratteri accentati corrotti nei messaggi dell'app." }] },
    { build: "v3.4.55", data: "14/11/2026", titolo: "Scanner: cornice reale e OCR più robusto", voci: [{ tipo: "correzione", testo: "La foto viene ritagliata sull'area esatta della cornice guida: l'anteprima era ingrandita fino a 2,5× e la targhetta arrivava all'OCR molto più piccola di quanto apparisse." }, { tipo: "correzione", testo: "OCR con varianti ingrandite, scala di grigi, contrasto e nitidezza, più rotazioni di recupero; il messaggio finale indica quanti tentativi sono stati eseguiti." }] },
    { build: "v3.4.54", data: "13/11/2026", titolo: "Correzioni scanner targhetta", voci: [{ tipo: "correzione", testo: "Selezione foto senza blocchi sui permessi galleria, lettura OCR con orientamento e rotazioni di recupero, errori distinti dal testo non leggibile." }, { tipo: "correzione", testo: "Ripristinata la sintassi della banca dati e corretti i collegamenti ai risultati dello scanner." }] },
    {"build": "v3.4.53", "data": "13/11/2026", "titolo": "Icona Android aggiornata e rimozione scritta app bar", "voci": [{"tipo": "modifica", "testo": "Sostituito logo android con quello di carm-assist/assets/logo.png (144x144). Rimosse le scritte 'iCarus Assist' dalla app bar e dallo splash screen dell'app Android."}]},
    {"build": "v3.4.52", "data": "12/11/2026", "titolo": "Rebranding iCarus Assist e UI compatta", "voci": [{"tipo": "modifica", "testo": "Logo e nome cambiati in iCarus Assist in header, footer, favicon, PDF viewer e app Android."}, {"tipo": "modifica", "testo": "Rimosso il kicker 'ASSISTENZA TECNICA' sopra il banner home per più spazio ai contenuti."}]},
    {"build": "v3.4.51", "data": "12/11/2026", "titolo": "Regolazioni centralina Ariston, Imerras e Remeha/Revis", "voci": [{"tipo": "nuovo", "testo": "Aggiunti i parametri di centralina per le famiglie Ariston Genus One, Immergas Victrix e Remeha Calenta/Tzerra Ace estratti dai manuali PDF."}]},
    {"build": "v3.4.49", "data": "12/11/2026", "titolo": "Regolazioni dai manuali di installazione", "voci": [{"tipo": "dati", "testo": "Aggiunti i parametri di centralina per tredici modelli Beretta, Chaffoteaux, Fondital e Italtherm."}]},
    {"build": "v3.4.48", "data": "12/11/2026", "titolo": "Parametri Biasi, Ferroli e Vaillant", "voci": [{"tipo": "dati", "testo": "Aggiunte le regolazioni documentate per otto modelli RinNova Adaptive, Bluehelix Tech RRT ed ecoTEC plus."}]},
    {"build": "v3.4.47", "data": "12/11/2026", "titolo": "Regolazioni per tutto il catalogo", "voci": [{"tipo": "dati", "testo": "Aggiunte le schede di consultazione per tutti i modelli e i parametri verificati per altre famiglie Ariston, Baxi e Immergas."}]},
    {"build": "v3.4.46", "data": "12/11/2026", "titolo": "Regolazioni centralina", "voci": [{"tipo": "nuovo", "testo": "Aggiunta la consultazione delle regolazioni centralina, con prime schede per WOLF e Olimpia Splendid."}]},
    { build: "v3.4.45", data: "12/11/2026", titolo: "Logo WOLF", voci: [] },
    {"build": "v3.4.44", "data": "12/11/2026", "titolo": "Codici guasto WOLF e Olimpia Splendid", "voci": [{"tipo": "dati", "testo": "Aggiunta la marca WOLF con cinque modelli CGB-2 e CGB-2K. Inseriti i codici guasto per WOLF e Olimpia Splendid Sherpa S4 P."}]},
    { build: "v3.4.42", data: "12/11/2026", titolo: "Scanner e manuali", voci: [{ tipo: "correzione", testo: "Stima dell’anno isolato sulla targhetta e riconoscimento del testo nei PDF scansionati." }] },
    { build: "v3.4.41", data: "12/11/2026", titolo: "iCarus Assist", voci: [] },
    { build: "v3.4.40", data: "12/11/2026", titolo: "Banner Icarus Assist", voci: [{ tipo: "modifica", testo: "Marchio più grande nella barra e più spazio per i contenuti su Android." }] },
    { build: "v3.4.39", data: "12/11/2026", titolo: "Icarus Assist", voci: [{ tipo: "modifica", testo: "Nuovo nome e logo Icarus Assist." }] },
    { build: "v3.4.38", data: "12/11/2026", titolo: "Catalogo multilingue e logo diagnostico", voci: [{ tipo: "modifica", testo: "Nuovo simbolo ispirato al display diagnostico di una caldaia." }] },
    { build: "v3.4.37", data: "12/11/2026", titolo: "Nuovo logo Carus Assist", voci: [{ tipo: "modifica", testo: "Nuovo simbolo che integra la fiamma nella C di Carus." }] },
    { build: "v3.4.36", data: "12/11/2026", titolo: "Carus Assist", voci: [{ tipo: "nuovo", testo: "Interfaccia in italiano, inglese, spagnolo, francese e tedesco." }, { tipo: "correzione", testo: "Una sola freccia nei menu a tendina." }] },
    { build: "v3.4.35", data: "11/11/2026", titolo: "Date di fabbricazione Bosch e targhette tecniche", voci: [{ tipo: "modifica", testo: "Legge Fab., codici data Bosch nei seriali e valori minimi e massimi nelle tabelle di potenza." }] },
    { build: "v3.4.34", data: "11/11/2026", titolo: "Anno di costruzione sulle targhette", voci: [{ tipo: "modifica", testo: "Legge date settimana/anno, intestazioni multilingue e formati specifici di Unical, Baltur e Junkers." }] },
    { build: "v3.4.33", data: "11/11/2026", titolo: "Scanner per targhette diverse", voci: [{ tipo: "modifica", testo: "Riconosce diciture e intervalli di potenza e interpreta la matricola sui modelli Saunier Duval documentati." }] },
    { build: "v3.4.32", data: "11/11/2026", titolo: "Potenza e anno nello scanner", voci: [{ tipo: "modifica", testo: "Aggiunta potenza da catalogo per Acleis N GVM 23-3 H e stima dell’anno per il formato di targhetta supportato." }] },
    { build: "v3.4.31", data: "11/11/2026", titolo: "Avvio del lettore Android", voci: [{ tipo: "correzione", testo: "Conserva nell'APK i componenti necessari ad avviare la lettura delle targhette." }] },
    { build: "v3.4.30", data: "11/11/2026", titolo: "Lettura nativa delle targhette", voci: [{ tipo: "correzione", testo: "Decodifica la foto in Android e restituisce direttamente il testo riconosciuto." }] },
    { build: "v3.4.29", data: "11/11/2026", titolo: "Diagnostica scanner Android", voci: [{ tipo: "correzione", testo: "Mostra il dettaglio restituito dal lettore della targhetta." }] },
    { build: "v3.4.28", data: "11/11/2026", titolo: "Nuova lettura delle targhette", voci: [{ tipo: "correzione", testo: "Preparazione delle immagini e riconoscimento indipendente per ogni foto." }] },
    { build: "v3.4.26", data: "11/11/2026", titolo: "Fix scanner targhetta — OCR e flusso fotografico completamente riscritti", voci: [
      { tipo: "correzione", testo: "Corretto lo script TextRecognizer in main.dart da chinese a latin per il riconoscimento caratteri latini delle targhette." },
      { tipo: "correzione", testo: "Riscritto il flusso scanner completo: aggiunta verifica esistenza/file della foto scattata, loop di tentativi OCR multipli con ritardo, gestione errori espansa per ogni passaggio critico." },
      { tipo: "correzione", testo: "Inviati messaggi di errore più specifici all'utente finale quando l'OCR fallisce dopo tutti i tentativi, con suggerimenti pratici sull'illuminazione e inquadratura." },
      { tipo: "modifica", testo: "JavaScript migliorato: aggiunto debug logging per tracciamento errori bridge WebView, pannello editing mostra conteggio caratteri riconosciuti, scorrimento automatico al pannello post-riconoscimento." },
      { tipo: "modifica", testo: "Interfaccia scanner migliorata con palette colorata blu elettrico vibrante: card gradienti, animazioni spring, badge shadow, pulsante analisi attivato solo se testo presente." }
    ] },
    { build: "v3.4.25", data: "10/11/2026", titolo: "Modello cliccabile con accesso diretto a codici errore e PDF", voci: [
      { tipo: "modifica", testo: "Tabella modelli migliorata: nome modello cliccabile che apre direttamente la pagina codici errore; pulsanti compact «Errori (N)» e «PDF» aggiunti in ogni riga con hover accent." },
      { tipo: "correzione", testo: "Eliminato CallManager e rimossi i permessi READ_PHONE_STATE, READ_CALL_LOG e PROCESS_OUTGOING_CALLS dal manifest poiché il rilevamento reale delle chiamate richiede un BroadcastReceiver nativo non ancora implementato." }
    ] },
    { build: "v3.4.24", data: "09/11/2026", titolo: "Aggiornamento dati ELM Leblanc Ondéa LC 9", voci: [
      { tipo: "nuovo", testo: "Aggiunti 6 codici errore mancanti (A4, AE, E0, E1, E4, E7) per la caldaia ELM Leblanc Ondéa Hydropower LC 9, estratti dal manuale ufficiale francese art2 (boschhc-documents.com/file/6720870424)." }
    ] },
    { build: "v3.4.23", data: "09/11/2026", titolo: "Scanner con testo modificabile", voci: [
      { tipo: "nuovo", testo: "Dopo il riconoscimento OCR della targhetta, appare un pannello che permette di modificare il testo estratto prima dell'analisi. Include pulsante per copiare il testo corretto negli appunti." },
      { tipo: "modifica", testo: "Il flusso scanner ora attende la conferma utente sul testo modificato prima di invocare l'analizzatore, riducendo errori da riconoscimento OCR imperfetto." }
    ] },
    { build: "v3.4.22", data: "09/11/2026", titolo: "Rimozione assistente vocale AI non esaustivo", voci: [
      { tipo: "correzione", testo: "Rimosso l'assistente vocale AI (CarmBot) dalla UI principale perché non operava in modo esaustivo e affidabile per le richieste degli utenti." },
      { tipo: "modifica", testo: "Conservato il monitoraggio chiamate in arrivo ma senza integrazione conversazionale AI." }
    ] },
    { build: "v3.4.21", data: "09/11/2026", titolo: "Fix scanner targhetta — riconoscimento OCR migliorato", voci: [
      { tipo: "correzione", testo: "Corretto lo script ML Kit OCR da latin a chinese: le targhette delle caldaie contengono caratteri misti (latini+cinesi) che il vecchio script non riusciva a leggere correttamente." },
      { tipo: "correzione", testo: "Aggiunto logging diagnostico completo nel flusso scanner per troubleshooting immediato in caso di errori." },
      { tipo: "modifica", testo: "Migliorata la gestione degli errori nel processore di riconoscimento targhe con messaggi più chiari per l'utente." }
    ] },
    { build: "v3.4.20", data: "09/11/2026", titolo: "Assistente vocale AI per chiamate e voicemail", voci: [
      { tipo: "nuovo", testo: "Integrazione assistente vocale AI (CarmBot) con supporto multi-provider LLM (OpenAI GPT-4o-mini, Google Gemini, Anthropic Claude) per risposte naturali su codici errore, marche, modelli e guasti." },
      { tipo: "nuovo", testo: "Gestione chiamate in arrivo: monitoraggio, risposta automatica, invio SMS di risposta automatica e trascrizione voicemail." },
      { tipo: "modifica", testo: "Sostituito VoiceAssistant locale (pattern matching) con AiAssistant cloud (LLM) per risposte conversazionali contestuali." },
      { tipo: "modifica", testo: "Nuovi permessi Android: READ_PHONE_STATE, READ_CALL_LOG, PROCESS_OUTGOING_CALLS, MODIFY_AUDIO_SETTINGS per integrazione chiamate." }
    ] },
    { build: "v3.4.19", data: "08/11/2026", titolo: "Ripristino loghi brand (Aermec, Haier, Olimpia Splendid)", voci: [
      { tipo: "correzione", testo: "Corretti i percorsi dei loghi per Aermec, Haier e Olimpia Splendid in extra-data.js (aggiunto prefisso assets/brand-logos/)." },
      { tipo: "dati", testo: "Integrati codici errore ufficiali per Aermec (serie HMI: 44 codici) e Haier (serie Super Aqua R290: 26 codici). Aggiunto allarme antigelo per Robur e-NextHydro." }
    ] },
    { build: "v3.4.18", data: "08/11/2026", titolo: "Lettore PDF e ampliamento catalogo", voci: [
      { tipo: "dati", testo: "Aggiunte Aermec, Haier e Olimpia Splendid: 22 modelli complessivi nuovi, comprese le serie Ariston Genus One+ Net e Immergas Victrix Tera V2, con 8 documenti ufficiali." },
      { tipo: "correzione", testo: "Ripristinato il caricamento a intervalli dei PDF Android e il riuso dei manuali in cache." },
      { tipo: "modifica", testo: "Prima pagina prioritaria, pannello laterale chiuso all'apertura, stato di caricamento e pulsante Riprova." }
    ] },
    { build: "v3.4.17", data: "09/11/2026", titolo: "Verifica e aggiornamento marche (Geminox, Thermital)", voci: [
      { tipo: "correzione", testo: "Audit completo di tutte le 43 marche: nessuno nuovo codice da aggiungere. Verificati Geminox e Thermital contro fonti ufficiali." }
    ] },
    { build: "v3.4.16", data: "07/11/2026", titolo: "Scanner targhetta migliorato", voci: [
      { tipo: "correzione", testo: "Riparati i permessi fotocamera e galleria (incluso READ_MEDIA_IMAGES per Android 13+). Aggiunti controlli esistenza file prima dell'OCR. Messaggi di errore più espliciti." },
      { tipo: "modifica", testo: "Interfaccia scanner migliorata: ricerca con Invio, spinner durante l'elaborazione, pulsante copia testo OCR, card evidenziata con link diretto alla marca/modello riconosciuto." }
    ] },
    { build: "v3.4.15", data: "07/11/2026", titolo: "Loghi marca corretti", voci: [
      { tipo: "correzione", testo: "Sistemato il logo della marca Robur: ora correttamente visualizzato sia sul web che nell'app Android." }
    ] },
    { build: "v3.4.14", data: "07/11/2026", titolo: "Nuovi codici errore, modelli e manuali Bosch", voci: [
      { tipo: "dati", testo: "Aggiunti 34 codici errore dal manuale ufficiale Bosch Condens 5700i WT (2026/10), estesi 19 codici esistenti ai modelli WT, aggiunti 8 nuovi modelli (Compress AWMHi/WMi/AWEi/AWMMBi, Condens 7000 WP 50-150 kW) e 9 nuovi documenti ufficiali Bosch." }
    ] },
    { build: "v3.4.13", data: "06/11/2026", titolo: "Interfaccia più semplice e navigazione rapida", voci: [
      { tipo: "modifica", testo: "Home riorganizzata con ricerca dei codici in evidenza, quattro strumenti rapidi e accessi compatti ai cataloghi." },
      { tipo: "nuovo", testo: "Barra di navigazione inferiore su telefono: Home, Codici, Manuali, Scanner e Altro. La pagina Altro raggruppa cataloghi, guasti comuni, normative e aggiornamenti." },
      { tipo: "modifica", testo: "Navigazione desktop semplificata, stato della sezione attiva più chiaro e informazioni a fondo pagina più compatte su telefono." }
    ] },
    { build: "v3.4.12", data: "06/11/2026", titolo: "Nuovi modelli e manuali ufficiali", voci: [
      { tipo: "dati", testo: "Aggiunti Robur e-NextHydro 80/110, Baxi Luna Classic 24/28 e due Vaillant aroTHERM VWL /3. Sette nuovi codici guasto Vaillant e Baxi e quattro PDF ufficiali." }
    ] },
    { build: "v3.4.11", data: "06/11/2026", titolo: "Modelli Bosch ed ELM Leblanc nel catalogo", voci: [
        { tipo: "dati", testo: "Aggiunte dieci voci Bosch Therm, ELM Stellis e Ondéa già associate ai codici guasto, ora disponibili anche nel catalogo e nel riconoscimento targhetta. Aggiunto il manuale italiano Therm 6600 S." }
    ] },
    { build: "v3.4.10", data: "06/11/2026", titolo: "Codici Bosch e Daikin verificati, manuale Compress", voci: [
      { tipo: "correzione", testo: "Bosch Compress: corretti tutti i codici errore della pompa di calore con la tabella ufficiale 13.2 del manuale Compress 2000 AWF (6721859588, IT). I 7 codici precedenti erano presi da un manuale di un prodotto diverso (Climate 5000): ora ci sono 41 codici con il significato reale (E3/E4/E5/E6 sonde, E8 portata acqua, P1 alta pressione, P3 sovracorrente, P5 differenza di temperatura, P6 protezione modulo, ecc.)." },
      { tipo: "dati", testo: "Daikin Altherma: aggiunti 83 codici errore con descrizione, causa e intervento, dalla Guida di riferimento per l'installatore Altherma 3 R W (sezione 14.4.2)." },
      { tipo: "dati", testo: "Aggiunto ai documenti Bosch il manuale ufficiale \"Compress 2000 AWF - Installazione e istruzioni per l'uso (IT)\": prima la marca pompe di calore non aveva alcun PDF." },
      { tipo: "correzione", testo: "Sistemati i link ai manuali Vaillant aroTHERM e aroTHERM plus: ora puntano direttamente al dominio supporto.vaillant.it e si aprono nel visualizzatore PDF." }
    ] },
    { build: "v3.4.9", data: "06/11/2026", titolo: "Codici Panasonic corretti su manuali ufficiali", voci: [
      { tipo: "correzione", testo: "Panasonic Aquarea: corretti tutti i 13 codici errore confrontandoli con il Service Manual Aquarea HT e la guida utente A2W ufficiale Panasonic Pro Club. H12 ora è la mancata corrispondenza di capacità interno/esterno (non un errore di comunicazione), H15 il sensore del compressore, H20 l'errore della pompa, H23 il sensore del refrigerante, H27 la valvola di servizio, H28 il sensore solare, H42 la bassa pressione, H62 il flussostato acqua, H64 il sensore di alta pressione, H90 la comunicazione interno/esterno, H98 la protezione di alta pressione, H99 l'antigelo dello scambiatore interno e F24 l'anomalia del ciclo frigorifero." },
      { tipo: "dati", testo: "Aggiunti ai documenti Panasonic il Service Manual Aquarea HT e la guida utente A2W 2022, entrambi PDF ufficiali Panasonic Pro Club." }
    ] },
    { build: "v3.4.8", data: "06/11/2026", titolo: "Pompe di calore: categorie nette, manuali e guasti", voci: [
      { tipo: "correzione", testo: "Pompe di calore separate nettamente da caldaie e scaldacqua: card, conteggi e schede mostrano solo i modelli e i codici della pompa, i link aprono la scheda filtrata (?tipo=pompa) e gli scaldacqua a pompa di calore (es. Tesy) non compaiono più tra le pompe. Nessun modello è in due categorie." },
      { tipo: "dati", testo: "Aggiunti manuali PDF ufficiali per le pompe di calore: Daikin Altherma 3 M (installazione) e Altherma 3 R W (guida installatore), Mitsubishi Electric Ecodan D/E (guida installazione), Vaillant aroTHERM plus e aroTHERM (installazione e manutenzione)." },
      { tipo: "dati", testo: "Aggiunti 5 guasti comuni specifici delle pompe di calore: mancata produzione di calore/ACS, sbrinamento continuo o ghiaccio sull'unità esterna, perdite dal modulo idronico, compressore in protezione, riscaldamento insufficiente." },
      { tipo: "correzione", testo: "Il merge degli aggiornamenti ora unisce anche i documenti, evitando PDF duplicati nella stessa marca." }
    ] },
    { build: "v3.4.7", data: "06/11/2026", titolo: "Loghi e codici pompe di calore", voci: [
      { tipo: "correzione", testo: "Sistemati i loghi mancanti di Daikin, Mitsubishi Electric e Panasonic: ora compaiono nella griglia Marche e nella sezione Pompe di Calore." },
      { tipo: "dati", testo: "Bosch Climate: aggiunti i modelli pompa di calore Compress 2000 AWF, Compress 5800i AW, Compress 7000 AW e Compress 4000 DW con i codici errore E3, E4, E5, E6, P3, P5 e P6." },
      { tipo: "dati", testo: "Mitsubishi Electric Ecodan: inseriti i codici errore E6, E9, P6, L3 e LH per Hydrobox e Monoblocco. Panasonic Aquarea: inseriti i codici H12, H15, H20, H23, H27, H28, H42, H62, H64, H90, H98, H99 e F24 per le serie H e T-CAP." }
    ] },
    { build: "v3.4.6", data: "05/11/2026", titolo: "Integrazione pompe di calore nelle Marche", voci: [
      { tipo: "modifica", testo: "Le marche pompe di calore (Daikin, Mitsubishi Electric, Panasonic, Vaillant, Bosch Climate) ora appaiono nella stessa griglia Marche delle caldaie, con scheda marca, modelli, codici errore e manuali. Rimossa la pagina separata per seguire la struttura unica del sito." },
      { tipo: "correzione", testo: "Rimosso il doppio link \"Novità\" dal menu di navigazione." }
    ] },
    { build: "v3.4.5", data: "05/11/2026", titolo: "Pompe di calore Bosch Climate", voci: [
      { tipo: "dati", testo: "Aggiunta marca Bosch Climate con modelli Compress 2000 AWF, Compress 5800i AW, Compress 7000 AW e Compress 4000 DW. Inseriti 10 codici errore ufficiali da manuali installatore Bosch (E0, E1, E3, E4, E5, E6, E8, P3, P5, P6)." },
      { tipo: "dati", testo: "Aggiunti manuali PDF ufficiali: Compress 2000 AWF (IT) e Climate 5000 Service Manual (EN)." }
    ] },
    { build: "v3.4.4", data: "05/11/2026", titolo: "Tema UI Tecnico Blu", voci: [
      { tipo: "modifica", testo: "Nuovo tema interfaccia \"Tecnico Blu\": palette rinnovata con blu acciaio primario, superfici più chiare, badge e pillole ridefiniti, header e footer in tinta brand, contrasto migliorato su tutti i dispositivi." },
      { tipo: "modifica", testo: "Aggiornati colori di accento: successo #0e7c49, avviso #d97706, errore #b91c1c per maggiore leggibilità." }
    ] },
    { build: "v3.4.3", data: "05/11/2026", titolo: "Codici errore pompe di calore Panasonic e Mitsubishi", voci: [
      { tipo: "dati", testo: "Aggiunti codici errore ufficiali per Panasonic Aquarea (H, T-CAP) e Mitsubishi Electric Ecodan (Hydrobox, Monoblocco) da manuali installatore verificati. Totale: 10 codici Panasonic, 15 codici Mitsubishi." },
      { tipo: "dati", testo: "I codici errore per Daikin Altherma 3 e Vaillant aroTHERM restano da inserire manualmente da manuale ufficiale (tabelle non estratte automaticamente)." }
    ] },
    { build: "v3.4.2", data: "05/11/2026", titolo: "Sezione Pompe di Calore", voci: [
      { tipo: "dati", testo: "Aggiunte marche pompe di calore: Daikin Altherma 3, Mitsubishi Electric Ecodan, Panasonic Aquarea, Vaillant aroTHERM. Modelli con tipo 'Pompa di calore' e combustibile 'Elettrica'. Codici errore da inserire solo da manuale ufficiale verificato." }
    ] },
    { build: "v3.4.1", data: "05/11/2026", titolo: "Normative anticalcare e trattamento acqua", voci: [
      { tipo: "dati", testo: "Sezione Normative: aggiunto il DM 26/06/2015 (condizionamento chimico sempre obbligatorio negli impianti di climatizzazione invernale; addolcimento oltre 100 kW con durezza oltre 15 °F) e il DM 28/10/2025 (aggiornamento in vigore dal 3/6/2026)." },
      { tipo: "dati", testo: "Estese le voci DPR 59/2009 (soglie 25 °F/15 °F introdotte nel 2009) e UNI 8065 (addolcitore per l'acqua sanitaria da 25 °F, dosatore di polifosfati sotto la caldaia murale): ora la ricerca risponde ad anticalcare." }
    ] },
    { build: "v3.4.0", data: "05/11/2026", titolo: "Manuali in cache offline e APK più leggero", voci: [
      { tipo: "nuovo", testo: "Cache dei manuali su disco: ogni PDF letto nell'app viene salvato (limite ~300 MB, i meno recenti si eliminano da soli) e alla riapertura parte subito, anche senza rete. Badge «Disponibile offline» nel visualizzatore e accanto ai manuali negli elenchi documenti." },
      { tipo: "nuovo", testo: "Prima di riusare un manuale in cache l'app lo confronta con il server (dimensione, ETag, data): se è uscita una versione nuova la voce scade e alla prossima apertura si scarica quella aggiornata. Senza rete si usa comunque la copia salvata." },
      { tipo: "modifica", testo: "APK più leggero: incluse solo le librerie ARM (arm64-v8a e armeabi-v7a). Le versioni x86_64 servivano solo agli emulatori: l'app resta compatibile con tutti i telefoni Android." }
    ] },
    { build: "v3.3.0", data: "05/11/2026", titolo: "Modello riconosciuto e fotocamera guidata", voci: [
      { tipo: "nuovo", testo: "Dopo la foto lo scanner collega il modello letto al modello esatto della banca dati e mostra subito i pulsanti per i suoi codici errore e per i manuali della marca." },
      { tipo: "nuovo", testo: "Confronto tollerante agli errori di lettura (O/0, S/5, I/1, B/8…): \u201cGENU5 ONE 24\u201d viene riconosciuto come Genus One 24. I numeri devono coincidere, quindi 24 non finisce più su un modello da 30 kW." },
      { tipo: "nuovo", testo: "App Android: fotocamera interna con cornice guida, torcia, zoom a pizzico e anteprima con \u201cRifai/Usa foto\u201d. Se la fotocamera non si avvia, si apre automaticamente quella di sistema." },
      { tipo: "modifica", testo: "Riconoscimento più affidabile: oltre alla foto intera vengono provati due ritagli centrali e una versione in scala di grigi più contrastata; vince il testo con più dati utili (modello, seriale, kW)." },
      { tipo: "modifica", testo: "La pagina Codici errore accetta il modello nell'indirizzo e preseleziona marca e modello; la scheda marca apre direttamente la linguetta Documenti." }
    ] },
    { build: "v3.2.0", data: "05/11/2026", titolo: "Scanner targhetta nativo e offline", voci: [
      { tipo: "nuovo", testo: "Scanner targhetta nell'app Android: la foto si scatta con la fotocamera di sistema e il testo viene riconosciuto sul telefono con ML Kit, anche senza internet. Prima la fotocamera dentro la WebView poteva non avviarsi e l'OCR dipendeva da un servizio esterno." },
      { tipo: "nuovo", testo: "Aggiunto il pulsante Galleria per analizzare una foto già scattata; restano il testo manuale e, sul web, la fotocamera dal vivo con Tesseract.js." },
      { tipo: "correzione", testo: "Riconoscimento più tollerante: marche lette anche dalla banca dati, modello sulla stessa riga della marca, righe con potenza insieme al modello, seriali in formati diversi e messaggi chiari quando la foto è mossa o il testo non basta." }
    ] },
    { build: "v3.1.1", data: "05/11/2026", titolo: "Novità e cronologia subito visibili", voci: [
      { tipo: "correzione", testo: "Pagina Novità: la cronologia delle build non resta più invisibile all'apertura. Il blocco, molto alto, non raggiungeva la soglia di comparsa e appariva solo dopo aver scorso la pagina; ora compare subito, con una rete di sicurezza per i WebView più datati." },
      { tipo: "correzione", testo: "Stessa correzione per le altre sezioni lunghe (es. la griglia delle marche): il contenuto è visibile fin da subito anche sui telefoni." },
      { tipo: "modifica", testo: "Filtri della pagina Novità più rapidi: cambiando categoria si aggiorna solo l'elenco delle build, senza ricreare l'intera pagina." }
    ] },
    { build: "v3.1.0", data: "05/11/2026", titolo: "Visualizzatore PDF classico ufficiale", voci: [
      { tipo: "modifica", testo: "Ripristinato il visualizzatore PDF classico ufficiale pdf.js: barra strumenti completa, miniature delle pagine, indice, allegati, zoom percentuale e scorrimento continuo." },
      { tipo: "modifica", testo: "La ricerca rapida resta: lente \u201cTrova nel documento\u201d nella barra del visualizzatore con evidenziazione di tutte le occorrenze e navigazione tra i risultati." },
      { tipo: "modifica", testo: "Il caricamento veloce resta: l'app apre il manuale a intervalli (Range) senza scaricarlo tutto, con download di riscaldamento in background; il testo usa i CMap e i font standard ufficiali." }
    ] },
    { build: "v3.0.2", data: "04/11/2026", titolo: "PDF davvero immediato e fluido", voci: [
      { tipo: "correzione", testo: "Apertura PDF davvero immediata: rimosso il giro in background che misurava il rapporto d'aspetto di tutte le pagine in anticipo (ogni getPage costringeva pdf.js a scaricare le parti corrispondenti del file: su un manuale da 200 pagine equivaleva a scaricarlo quasi tutto). Gli aspetti ora si aggiornano solo quando la pagina viene disegnata." },
      { tipo: "modifica", testo: "App Android: mentre il manuale si apre a intervalli (Range), un download di riscaldamento in background lo copia su disco: le pagine successive si leggono dal file locale e lo scorrimento non dipende più dalla rete." },
      { tipo: "modifica", testo: "Web: il browser scarica il PDF in streaming con i propri Range (niente più richieste bloccate), con scorrimento più fluido." }
    ] },
    { build: "v3.0.1", data: "04/11/2026", titolo: "Correzioni post-audit", voci: [
      { tipo: "correzione", testo: "Riparati i nomi e le descrizioni con caratteri corrotti rimasti in extra-data.js (es. \u201cM\u00e9galis\u201d, \u201cOnd\u00e9a Hydropower\u201d, intervalli \u201c16\u00f720e\u201d): il testo visualizzato torna corretto in 24 schede tra modelli, codici e note." },
      { tipo: "correzione", testo: "Manuali Navien: la lingua inglese \u00e8 dichiarata anche nel titolo \u201c(EN)\u201d, come previsto per i documenti non italiani." }
    ] },
    { build: "v3.0", data: "04/11/2026", titolo: "86 nuovi modelli in banca dati", voci: [
      { tipo: "dati", testo: "Aggiunti 86 modelli mancanti (da 277 a 363): ogni codice errore ora rimanda a modelli realmente presenti nell'elenco. Fonti: manuali e schede ufficiali di 29 marche (Ariston, Baltur, Baxi, Beretta, Biasi, Bongioanni, Buderus, Chaffoteaux, Cointra, Cosmogas, De Dietrich, Elco, ELM Leblanc, Ferroli, Italtherm, Junkers, Lamborghini, Navien, Radiant, Remeha, Riello, Rinnai, Saunier Duval, Savio, Sylber, Tesy, Thermital, Unical, Vaillant)." },
      { tipo: "correzione", testo: "Rinnai: le gamme (INFINITY 14÷17i/e, Sensei NB, ZEN, MOMIJI) sono state scomposte nei singoli modelli citati dai codici; Buderus: i codici ora rimandano ai nomi completi \u201cLogamax plus GB172i-…\u201d." }
    ] },
    { build: "v2.9.1", data: "04/11/2026", titolo: "Apertura PDF immediata", voci: [
      { tipo: "correzione", testo: "Apertura PDF molto piu rapida: il documento non viene piu scaricato tutto prima di mostrarlo. L'app legge dal server solo le parti che servono a pdf.js (protocollo Range), quindi la prima pagina compare subito anche sui manuali da 60 MB; se il server non supporta gli intervalli si torna al download completo." },
      { tipo: "correzione", testo: "La schermata di caricamento del visualizzatore ora sparisce appena la prima pagina e disegnata (prima poteva restare sopra il documento)." },
      { tipo: "correzione", testo: "README: il conteggio dei modelli passa da 274 a 277, allineato alla banca dati reale (i tre Buderus GB182i.2 aggiunti nella v2.8 non erano stati conteggiati)." }
    ] },
    { build: "v2.9", data: "04/11/2026", titolo: "Visualizzatore PDF leggero e fluido", voci: [
      { tipo: "modifica", testo: "Visualizzatore PDF riscritto da zero, leggero e fluido: apertura a larghezza pagina, scorrimento continuo, pagine disegnate solo quando sono visibili, zoom a pizzico con le dita o con i pulsanti e pagine numerate." },
      { tipo: "nuovo", testo: "La ricerca rapida resta nel documento: barra «Cerca nel documento» con evidenziazione, contatore dei risultati e navigazione avanti/indietro; l'app pesa circa 3 MB in meno senza gli strumenti del vecchio visualizzatore." },
      { tipo: "nuovo", testo: "Pagina Novità: filtri per categoria (Tutte, Nuovo, Dati, Modifica, Fix) con il contatore di quante voci ha ciascuna categoria." }
    ] },
    { build: "v2.8", data: "04/11/2026", titolo: "PDF, scanner e filtri modello", voci: [
      { tipo: "correzione", testo: "Caricamento PDF con errori visibili, timeout e rilascio risorse; apertura a larghezza pagina e scorrimento verticale." },
      { tipo: "correzione", testo: "Scanner: collegamento marca, acquisizione fotocamera e riconoscimento potenza/seriale; filtro modelli senza associazioni generiche non confermate." },
      { tipo: "dati", testo: "Corretto GB192i.2-25 W H e aggiunti tre modelli GB182i.2 da documentazione ufficiale Buderus." }
    ] },
    { build: "v2.7", data: "03/11/2026", titolo: "Visualizzatore PDF classico con ricerca",
      voci: [
        { tipo: "modifica", testo: "Visualizzatore PDF: torna la visualizzazione classica con scorrimento continuo, zoom a pizzico e miniature delle pagine (visualizzatore ufficiale pdf.js al posto di quello semplificato)." },
        { tipo: "nuovo", testo: "La ricerca rapida resta: lente d'ingrandimento nella barra del visualizzatore, evidenziazione e navigazione tra i risultati." },
        { tipo: "correzione", testo: "Caricamento a blocchi confermato anche nel nuovo visualizzatore: i manuali grandi come l'installatore Condens 1200 W si aprono comunque." }
      ] },
    { build: "v2.6", data: "03/11/2026", titolo: "Codici scaldacqua e visualizzatore PDF riparato",
      voci: [
        { tipo: "dati", testo: "Codici scaldacqua Bosch: tabella completa Therm 6600 S (A1, A6, AC, C2, C9, CC, CE, E7, E8) e codici condivisi estesi a Therm 4600 S e 6600 S; anche il Therm 4000 T non ha codici (apparecchio a batteria)." },
        { tipo: "dati", testo: "ELM Leblanc: nuovo scaldacqua Ondéa Hydropower LC 9 con i suoi codici (A4, AE, E1, E4, E7) e codici comuni collegati al modello." },
        { tipo: "correzione", testo: "Visualizzatore PDF riparato nell'app: i file pdf.js non erano inclusi nell'APK precedente (cartella non dichiarata in pubspec) e nessun PDF si apriva. Ora il caricamento avviene a blocchi: si aprono anche manuali da 65 MB come l'installatore Condens 1200 W." }
      ] },
    { build: "v2.5", data: "03/11/2026", titolo: "Codici errore ampliati e build in vista",
      voci: [
        { tipo: "dati", testo: "Bosch: 66 nuovi codici errore dalle tabelle ufficiali delle gamme Condens 1200/2300/5000/5300i (piattaforma numerica ed EMS), Therm 4600 S e F1 della 5000 W; modelli Condens 5300i WT e Therm 4600 S 12/15/18 aggiunti." },
        { tipo: "dati", testo: "ELM Leblanc: 4 nuovi codici storici Stellis SVB C (A5, d1, d5, F1) e modelli storici collegati ai codici esistenti." },
        { tipo: "nuovo", testo: "Ricerca rapida dentro i PDF: il visualizzatore integrato (pdf.js al posto di Google Docs) ha la barra «Cerca nel documento» con evidenziazione gialla e navigazione avanti/indietro tra i risultati." },
        { tipo: "nuovo", testo: "Numero della build sempre visibile nell'intestazione, accanto al logo, su tutte le pagine." }
      ] },
    { build: "v2.4", data: "03/11/2026", titolo: "42 nuovi manuali Bosch ed ELM Leblanc",
      voci: [
        { tipo: "dati", testo: "Bosch: 22 nuovi manuali ufficiali dal portale tecnico Bosch Italia (Condens 1200/2300/4300i/5000/5300i/5700i, Therm 4000 T, Therm 4600 S/SO) più il manuale Gaz 6000 W in inglese, unico disponibile." },
        { tipo: "dati", testo: "ELM Leblanc: 20 manuali aggiuntivi, incluse le gamme storiche Mégalis 400, Stellis SVB C e Ondéa Hydropower; dove l'italiano non esiste il documento è in francese, segnalato nel titolo." },
        { tipo: "dati", testo: "4 modelli storici ELM Leblanc aggiunti alla banca dati: Stellis SVB C 26, Stellis SVB C 22/75 S, Stellis SVB C 30 e Mégalis 400." }
      ] },
    { build: "v2.3", data: "03/11/2026", titolo: "Dati estesi e sezione Novità",
      voci: [
        { tipo: "nuovo", testo: "Nuova sezione \u201cNovità\u201d con la cronologia delle build e degli aggiornamenti applicati." },
        { tipo: "dati", testo: "8 nuovi guasti comuni con diagnosi, soluzione e ricambi (fiamma gialla, perdita sotto caldaia, differenziale, termostato ambiente, blocco termico, gruppo di sicurezza)." },
        { tipo: "dati", testo: "Circa 27 modelli in più su 10 marche: Vaillant, Baxi, Immergas, Ferroli, Biasi, Sime, Tesy, Hermann Saunier Duval, Bongioanni, Saunier Duval." },
        { tipo: "modifica", testo: "Icona dell'app più leggibile: sfondo bianco con logo centrato (prima il rosso smerge sul rosso di sfondo e la forma era poco chiara)." }
      ] },
    { build: "v2.2", data: "03/11/2026", titolo: "Menu Marche scrollabile",
      voci: [
        { tipo: "correzione", testo: "Su schermi stretti il menu a tendina Marche ora scorre verticalmente al proprio interno (altezza agganciata al viewport)." },
        { tipo: "modifica", testo: "Menu desktop: lo scroll resta confinato nell'elenco senza trascinare la pagina dietro (overscroll-behavior)." }
      ] },
    { build: "v2.1", data: "03/11/2026", titolo: "Logo ufficiale nel sito e nell'app",
      voci: [
        { tipo: "modifica", testo: "Header, footer e favicon usano il logo compatto ufficiale, rinominato senza spazi nel file (logo.png) per il bug del pacchetto Android che rompeva i percorsi con \u201c%20\u201d." }
      ] },
    { build: "v2.0", data: "03/11/2026", titolo: "Logo e splash nell'app Android",
      voci: [
        { tipo: "nuovo", testo: "Splash di avvio nativo scuro con il logo Carm Assist centrato, in tutte le densità dello schermo." },
        { tipo: "nuovo", testo: "Schermata di caricamento con logo e nome app che sfuma appena il sito incorporato è pronto." },
        { tipo: "nuovo", testo: "Logo anche nella barra del visualizzatore PDF." }
      ] },
    { build: "v1.5", data: "03/11/2026", titolo: "Tema professionale",
      voci: [
        { tipo: "modifica", testo: "Tema grafico sobrio: superfici piatte, blu acciaio, nessuna animazione né effetto glow, con modalità scura." },
        { tipo: "modifica", testo: "Emoji sostituite da etichette tecniche (CE / G / PDF / OCR) nelle schede e nei menu." },
        { tipo: "correzione", testo: "Bottoni \u201cAzzera\u201d sostituiti da \u201cCerca\u201d nelle pagine Codici errore e Normative." }
      ] },
    { build: "v1.0", data: "03/11/2026", titolo: "Primo rilascio",
      voci: [
        { tipo: "nuovo", testo: "Banca dati completa: marche, modelli, codici errore con gravità, guasti comuni e normative." },
        { tipo: "nuovo", testo: "Manuali in italiano dei costruttori con visualizzatore PDF integrato." },
        { tipo: "nuovo", testo: "Scanner della targhetta di costruzione tramite fotocamera." },
        { tipo: "nuovo", testo: "App Android con il sito incorporato e funzionante offline." }
      ] }
  ];

  window.CARM_ASSIST = {
    marche: marche,
    guidaRegolazioni: {"caldaia": ["Temperatura di mandata del riscaldamento", "Temperatura dell’acqua calda sanitaria, se prevista", "Limite potenza in riscaldamento", "Modalità e post-circolazione della pompa"], "pompa": ["Modalità riscaldamento o raffreddamento", "Temperatura di mandata o curva climatica", "Temperatura dell’acqua calda sanitaria, se prevista", "Gestione di zone e circolatori, se previsti"], "sanitario": ["Temperatura dell’acqua calda sanitaria", "Modalità di funzionamento e programmazione, se previste", "Funzioni di ricircolo o accumulo, se presenti"], "altro": ["Modalità di funzionamento", "Temperatura impostabile dal comando", "Programmazione oraria, se prevista"]},
    regolazioni: {
      "bosch": [
        {
          "models": [
            "Condens 2300 W 24"
          ],
          "manual": "https://bosch-hr-hr-b.boschhc-documents.com/download/pdf/file/6720881871",
          "rows": [
            [
              "3-b1",
              "Limite potenza in riscaldamento",
              "Menu di servizio → Menu 3",
              "Limite superiore della potenza durante il riscaldamento.",
              30
            ],
            [
              "3-b2",
              "Attesa prima di una nuova accensione",
              "Menu di servizio → Menu 3",
              "Tempo minimo tra due accensioni in riscaldamento.",
              30
            ],
            [
              "3-b3",
              "Differenziale di temperatura per la riaccensione",
              "Menu di servizio → Menu 3",
              "Differenza di temperatura tra spegnimento e riaccensione del bruciatore.",
              30
            ]
          ]
        },
        {
          "models": [
            "Condens 5700i W 24"
          ],
          "manual": "https://www.iltuoclima.it/wp-content/uploads/2025/12/Bosch-Condens-5700-scheda-tecnica.pdf",
          "rows": [
            [
              "Pot. term. max.",
              "Limite potenza in riscaldamento",
              "Menu di servizio → Impostazioni → Riscaldamento",
              "Limite superiore della potenza durante il riscaldamento.",
              43
            ],
            [
              "Tempo bloc. ciclo",
              "Attesa prima di una nuova accensione",
              "Menu di servizio → Impostazioni → Riscaldamento",
              "Tempo minimo tra due accensioni in riscaldamento.",
              43
            ]
          ]
        }
      ],
      "buderus": [
        {
          "models": [
            "Logamax plus GB192i.2-25 W H",
            "Logamax plus GB192i.2-30 T40S H",
            "Logamax plus GB(H)192i.2-35 H"
          ],
          "manual": "https://buderus-it-it-b.boschhc-documents.com/download/pdf/file/6721875840",
          "rows": [
            [
              "1.W4",
              "Valore temperatura funzionamento estivo automatico",
              "Menu di servizio → Menu 1",
              "0..16..30 °C. Se temperatura esterna supera valore, riscaldamento si spegne. Isteresi 1 K.",
              35
            ],
            [
              "1.W5",
              "Antigelo per l'impianto",
              "Menu di servizio → Menu 1",
              "0: disattiva / 1: attiva protezione antigelo impianto",
              35
            ],
            [
              "1.W6",
              "Valore temperatura protezione antigelo impianto",
              "Menu di servizio → Menu 1",
              "0..5..30 °C. Attivo solo se 1.W5 = 1. Circolatore si inserisce sotto soglia.",
              36
            ],
            [
              "2.1A",
              "Potenza termica massima consentita riscaldamento",
              "Menu di servizio → Menu 2",
              "Campo da 3.3d a 3.1A. Potenza nominale massima. Per gas metano: misurare portata, confrontare tabelle, correggere.",
              37
            ],
            [
              "2.1b",
              "Potenza termica massima consentita sanitario",
              "Menu di servizio → Menu 2",
              "Campo da 3.3d a 3.1b. Potenza nominale massima ACS. Per gas metano: misurare portata, confrontare tabelle, correggere.",
              37
            ],
            [
              "2.1C",
              "Campo di lavoro del circolatore",
              "Menu di servizio → Menu 2",
              "0: proporzionale a potenza / 1: 150 mbar / 2: 200 mbar / 3: 250 mbar / 4: 300 mbar. Per risparmio energia impostare livello basso.",
              37
            ],
            [
              "2.1E",
              "Tipo di attivazione circolatore",
              "Menu di servizio → Menu 2",
              "4: spegnimento intelligente con termoregolatore esterno / 5: regolatore temperatura mandata attiva circolatore",
              37
            ],
            [
              "1.7d",
              "Sonda temperatura mandata esterna",
              "Menu di servizio → Menu 1",
              "0: disattivata / 1: collegata a pannello caldaia / 2: collegata a modulo circuito esterno",
              38
            ],
            [
              "3.1A",
              "Limite superiore potenza termica massima riscaldamento",
              "Menu di servizio → Menu 3",
              "Da potenza nominale minima a massima. Limita campo impostazione per 2.1A.",
              40
            ],
            [
              "3.1b",
              "Limite superiore potenza termica sanitaria massima",
              "Menu di servizio → Menu 3",
              "Da potenza nominale minima a massima ACS. Limita campo impostazione per 2.1b.",
              40
            ],
            [
              "3.2b",
              "Limite superiore temperatura di mandata",
              "Menu di servizio → Menu 3",
              "30..82 °C. Limita campo impostazione temperatura mandata.",
              40
            ],
            [
              "3.3d",
              "Potenza termica nominale minima",
              "Menu di servizio → Menu 3",
              "Da potenza nominale minima a massima (riscaldamento e ACS).",
              40
            ],
            [
              "t01",
              "Accensione permanente",
              "Menu Test",
              "0: disattivata / 1: attivata. Verifica accensione senza gas. Max 2 min per protezione trasformatore.",
              41
            ],
            [
              "t02",
              "Funzionamento permanente ventilatore",
              "Menu Test",
              "0: disattivata / 1: attivata. Ventilatore senza gas o accensione.",
              41
            ],
            [
              "t03",
              "Funzionamento permanente circolatori",
              "Menu Test",
              "0: disattivata / 1: attivata. Circolatori interni ed esterni.",
              41
            ],
            [
              "t04",
              "Valvola a 3 vie in funzione ACS permanente",
              "Menu Test",
              "0: disattivata / 1: attivata.",
              41
            ]
          ]
        }
      ],
      "thermital": [
        {
          "models": [
            "Corolla 25C",
            "Corolla 30C",
            "Corolla 35C"
          ],
          "manual": "https://www.thermital.it/catalogo/murali-a-condensazione/corolla_T-IT-PL-0011724?action=download&k=Generic+Document%7CDoc-0213601%7C1&name=DOCUMENTS%2Ff4%2F2b%2Ff42b0xqt3ukrxqrm-1gfv7xyb4axdvte80cszjeh3as.6qk",
          "rows": [
            [
              "P1.05",
              "Abilita testo scorrevole parametro",
              "Menu → Accesso parametri (MENU 2 sec)",
              "Abilita messaggio scorrevole dopo codice parametro. Default: attivo.",
              17
            ],
            [
              "P4.09",
              "Attivazione funzione scaldamassetto",
              "Menu parametri",
              "Attiva funzione asciugatura massetto. Vedere paragrafo specifico per cicli e temperature.",
              29
            ],
            [
              "P4.31",
              "Numero curva compensazione zona",
              "Menu parametri",
              "Imposta numero curva di compensazione climatica per la zona.",
              30
            ],
            [
              "T80/T45",
              "Temperatura max setpoint riscaldamento standard/basse temperature",
              "Menu parametri",
              "T80: impianti standard. T45: impianti basse temperature. Imposta temp. max mandata riscaldamento.",
              31
            ],
            [
              "Curva climatica",
              "Impostazione curva compensazione temperatura esterna",
              "Menu parametri → Curva climatica",
              "Tabella temperatura esterna vs temp. mandata (es. Alta Carnia -10°C, Bologna -5°C, Ferrara -3°C).",
              32
            ],
            [
              "P1.05",
              "Abilita testo scorrevole",
              "Accesso parametri (MENU 2 sec)",
              "Abilita messaggio scorrevole dopo codice parametro.",
              17
            ],
            [
              "P4.09",
              "Funzione scaldamassetto",
              "Menu parametri",
              "Attiva funzione asciugatura massetto. Ciclo 7-28 giorni, temp. progressiva (default 55°C ultimi 4 giorni).",
              29
            ],
            [
              "P4.31",
              "Curva compensazione zona",
              "Menu parametri",
              "Imposta numero curva di compensazione per la zona.",
              30
            ],
            [
              "Accesso parametri",
              "Pressione tasto MENU ≥ 2 sec",
              "Menu → Accesso parametri",
              "Permette accesso al menu impostazioni parametri programmabili.",
              17
            ]
          ]
        }
      ],
      "emmeti": [
        {
          "models": [
            "etiKa X25K",
            "etiKa X30K",
            "etiKa X35C",
            "etiKa X35B"
          ],
          "manual": "https://areariservata.emmeti.com/it/vfm/Documenti/Documenti%20tecnici/Manuali%20uso%20e%20installazione/E7001226C.pdf",
          "rows": [
            [
              "P1",
              "Temperatura mandata riscaldamento",
              "Menu parametri → Riscaldamento",
              "Setpoint temperatura mandata riscaldamento (20-80°C).",
              20
            ],
            [
              "P2",
              "Temperatura ACS",
              "Menu parametri → Sanitario",
              "Setpoint temperatura acqua calda sanitaria (35-60°C).",
              20
            ],
            [
              "P3",
              "Curva climatica - pendenza",
              "Menu parametri → Clima",
              "Inclinazione curva climatica per compensazione temperatura esterna (0.2-3.5).",
              22
            ],
            [
              "P4",
              "Curva climatica - parallelismo",
              "Menu parametri → Clima",
              "Spostamento parallelo curva climatica (-5..+5 °C).",
              22
            ],
            [
              "P5",
              "Post-circolazione riscaldamento",
              "Menu parametri → Riscaldamento",
              "Durata funzionamento circolatore dopo richiesta calore (0-30 min).",
              22
            ],
            [
              "P6",
              "Post-circolazione sanitario",
              "Menu parametri → Sanitario",
              "Durata funzionamento circolatore dopo prelievo ACS (0-30 min).",
              22
            ],
            [
              "P7",
              "Attesa prima di nuova accensione (anti-ciclaggio)",
              "Menu parametri → Riscaldamento",
              "Tempo minimo tra due accensioni consecutive riscaldamento (0-15 min).",
              22
            ],
            [
              "P8",
              "Rampa potenza riscaldamento",
              "Menu parametri → Riscaldamento",
              "Durata fase aumento graduale potenza in riscaldamento (0-60 sec).",
              22
            ],
            [
              "P9",
              "Modalità circolatore",
              "Menu parametri → Circolatore",
              "0: auto modulante / 1: fisso min / 2: fisso max / 3: intermittente con termostato.",
              22
            ],
            [
              "P10",
              "Priorità sanitario",
              "Menu parametri → Sanitario",
              "0: parallelo / 1: priorità ACS su riscaldamento.",
              22
            ],
            [
              "P11",
              "Antigelo",
              "Menu parametri → Generale",
              "0: disattivo / 1: attivo (circolatore a temp. < 5°C).",
              22
            ],
            [
              "P12",
              "Pressione minima impianto",
              "Menu parametri → Generale",
              "Soglia allarme pressione bassa (default 0.5 bar).",
              22
            ],
            [
              "P13",
              "Pressione massima impianto",
              "Menu parametri → Generale",
              "Soglia allarme pressione alta (default 3.0 bar).",
              22
            ]
          ]
        }
      ],
      "navien": [
        {
          "models": [
            "NCB 24LDWE",
            "NCB 28LDWE",
            "NCB 34LDWE",
            "NCB 40LDWE",
            "NCB 20LHWE",
            "NCB 24LHWE",
            "NCB 28LHWE",
            "NCB 33LHWE"
          ],
          "manual": "https://navien.co.uk/wp-content/uploads/2025/10/NCB_Service_Manual_Universal-Sep-2-2016.pdf",
          "rows": [
            [
              "DIP SW 1-2",
              "Operazione / Modello",
              "PCB DIP Switch 1 (set 8) → Switch 1-2",
              "Normal: OFF/OFF. DHW MAX: ON/OFF. 2-stage MAX: OFF/ON. MIN: ON/ON.",
              30
            ],
            [
              "DIP SW 3-4",
              "Capacità modello",
              "PCB DIP Switch 1 (set 8) → Switch 3-4",
              "24LDWE/20LHWE: OFF/OFF. 28LDWE/24LHWE: ON/OFF. 34LDWE/28LHWE: OFF/ON. 40LDWE/33LHWE: ON/ON.",
              30
            ],
            [
              "DIP SW 6-7",
              "Regione",
              "PCB DIP Switch 1 (set 8) → Switch 6-7",
              "Europa: OFF/OFF. Altre regioni: configurazioni diverse.",
              30
            ],
            [
              "DIP SW 8",
              "Tipo caldaia Combi/System",
              "PCB DIP Switch 1 (set 8) → Switch 8",
              "Combi: OFF. System: ON.",
              30
            ],
            [
              "DIP SW 2-1",
              "Bollitore ACS esterno",
              "PCB DIP Switch 2 (set 4) → Switch 1",
              "Usato: ON. Non usato: OFF. Solo per modelli System.",
              31
            ],
            [
              "Front DIP 1-2",
              "Selezione combustibile",
              "Front Panel DIP Switch (set 8) → Switch 1-2",
              "G20 LNG: OFF/OFF. G25/G27: OFF/ON. G30 LPG: ON/OFF. G31 LPG: ON/ON.",
              32
            ],
            [
              "Front DIP 3",
              "Conversione gas",
              "Front Panel DIP Switch (set 8) → Switch 3",
              "Cambio tipo gas richiede kit conversione e riimpostazione DIP switch.",
              32
            ],
            [
              "Front DIP 4-5",
              "Richiesta calore",
              "Front Panel DIP Switch (set 8) → Switch 4-5",
              "Pannello: OFF/OFF. OpenTherm: ON/OFF. Termostato: OFF/ON. 230V Roomstat: ON/ON.",
              32
            ],
            [
              "Front DIP 6",
              "Controllo temperatura",
              "Front Panel DIP Switch (set 8) → Switch 6",
              "Supply Water (mandata): OFF. Return Water (ritorno): ON.",
              32
            ],
            [
              "Setpoint ACS default",
              "Temperatura ACS default",
              "Pannello frontale → Impostazioni",
              "Default 49°C. Range 37-70°C. 49°C = rischio scottature basso (10 min). 55°C = 10 sec. 60°C = 1 sec.",
              33
            ],
            [
              "Pressione gas ingresso",
              "Pressione gas in ingresso",
              "Manometro su porta pressione",
              "Gas naturale: 17-25 mbar. GPL: 25-45 mbar. Misurare a portata max con manometro.",
              33
            ],
            [
              "Conversione gas",
              "Conversione G20 ↔ G31",
              "Kit conversione + DIP switch",
              "Cambiare orifizio gas, regolare vite CO2 (T15 Torx, max 1/4 giro). CO2 max: G20 9.1-9.3%, G31 10.3-10.5%. CO2 min: G20 8.5-8.8%, G31 9.9-10.0%.",
              36
            ],
            [
              "DIP SW conversione",
              "Impostazione DIP per tipo gas",
              "Front Panel DIP Switch 1-2",
              "G20: OFF/OFF. G25/G27: OFF/ON. G30: ON/OFF. G31: ON/ON.",
              37
            ],
            [
              "Modalità funzionamento",
              "Stati 1-stage MIN / 1-stage MAX / 2-stage MAX",
              "Tasti funzione pannello → Modalità test",
              "Selezionare modalità per taratura CO2 a fiamma bassa/alta. 1-stage MIN, 1-stage MAX, 2-stage MAX.",
              30
            ],
            [
              "Pressione acqua impianto",
              "Pressione carico impianto riscaldamento",
              "Manometro pannello",
              "Min 1 bar (freddo). Ottimale 1-2 bar. Max 3 bar (apre valvola sicurezza).",
              41
            ],
            [
              "Display codici",
              "Codici stato e errore",
              "Display LCD pannello frontale",
              "Stati: Riscaldamento, ACS, Outdoor reset, ECO, Combi, Freeze, Combusting, Error, Summer, Winter. L/m, bar, WAIT, RST, CLR, INIT, TEC, RC.",
              41
            ]
          ]
        }
      ],
      "elm-leblanc": [
        {
          "models": [
            "Axélis CONDENS 24",
            "Axélis CONDENS 28",
            "GVS C 14-3C",
            "GVS C 22-3C",
            "GVM C 24-3C",
            "GVM C 28-3C"
          ],
          "manual": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf",
          "rows": [
            [
              "1.E",
              "Modalità di funzionamento del circolatore",
              "Menu di servizio → Funzioni di servizio",
              "Strategia di funzionamento della pompa in riscaldamento.",
              42
            ],
            [
              "2.b",
              "Limite massimo del setpoint di riscaldamento",
              "Menu di servizio → Funzioni di servizio",
              "Limite superiore della temperatura di mandata impostabile.",
              42
            ],
            [
              "3.b",
              "Attesa prima di una nuova accensione",
              "Menu di servizio → Funzioni di servizio",
              "Intervallo impostato a tempo. Verificare nel manuale la gestione con termoregolatore collegato.",
              43
            ]
          ]
        },
        {
          "models": [
            "Mégalis CONDENS 24",
            "Mégalis CONDENS 30",
            "Mégalis CONDENS 35"
          ],
          "manual": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/istruzioni_installazione_megalis_tutte.pdf",
          "rows": [
            [
              "1.E",
              "Modalità di funzionamento del circolatore",
              "Menu di servizio → Funzioni di servizio",
              "Strategia di funzionamento della pompa in riscaldamento.",
              41
            ],
            [
              "2.b",
              "Limite massimo del setpoint di riscaldamento",
              "Menu di servizio → Funzioni di servizio",
              "Limite superiore della temperatura di mandata impostabile.",
              41
            ],
            [
              "3.b",
              "Attesa prima di una nuova accensione",
              "Menu di servizio → Funzioni di servizio",
              "Intervallo impostato a tempo. Verificare nel manuale la gestione con termoregolatore collegato.",
              43
            ]
          ]
        },
        {
          "models": [
            "Odéalis CONDENS 24",
            "Odéalis CONDENS 28"
          ],
          "manual": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/istallazione_odealis_24_28.pdf",
          "rows": [
            [
              "1.E",
              "Modalità di funzionamento del circolatore",
              "Menu di servizio → Funzioni di servizio",
              "Strategia di funzionamento della pompa in riscaldamento.",
              32
            ],
            [
              "2.b",
              "Limite massimo del setpoint di riscaldamento",
              "Menu di servizio → Funzioni di servizio",
              "Limite superiore della temperatura di mandata impostabile.",
              32
            ],
            [
              "3.b",
              "Attesa prima di una nuova accensione",
              "Menu di servizio → Funzioni di servizio",
              "Intervallo impostato a tempo. Verificare nel manuale la gestione con termoregolatore collegato.",
              33
            ]
          ]
        },
        {
          "models": [
            "Mégalis CONDENS BALCONY 24",
            "Mégalis CONDENS INCASSO 24"
          ],
          "manual": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/istruzioni_condens_balcony_eb.pdf",
          "rows": [
            [
              "1.E",
              "Modalità di funzionamento del circolatore",
              "Menu di servizio → Funzioni di servizio",
              "Strategia di funzionamento della pompa in riscaldamento.",
              37
            ],
            [
              "2.b",
              "Limite massimo del setpoint di riscaldamento",
              "Menu di servizio → Funzioni di servizio",
              "Limite superiore della temperatura di mandata impostabile.",
              37
            ],
            [
              "3.b",
              "Attesa prima di una nuova accensione",
              "Menu di servizio → Funzioni di servizio",
              "Intervallo impostato a tempo. Verificare nel manuale la gestione con termoregolatore collegato.",
              37
            ]
          ]
        }
      ],
      "savio": [
        {
          "models": [
            "Inoxdens E 25S",
            "Inoxdens E 35S"
          ],
          "manual": "https://www.schede-tecniche.it/schede-tecniche-caldaie/SAVIO-libretto-caldaia-a-condensazione-INOXDENS-E-25S-35S.pdf",
          "rows": [
            [
              "Pr 10",
              "Attesa prima di una nuova accensione",
              "Modalità programmazione → Pr",
              "Tempo minimo tra due accensioni in riscaldamento.",
              51
            ],
            [
              "Pr 11",
              "Post-circolazione in riscaldamento",
              "Modalità programmazione → Pr",
              "Durata di funzionamento residuo del circolatore.",
              49
            ],
            [
              "Pr 13",
              "Modalità di funzionamento del circolatore",
              "Modalità programmazione → Pr",
              "Strategia di funzionamento della pompa in riscaldamento.",
              73
            ],
            [
              "Pr 15",
              "Pendenza della curva climatica",
              "Modalità programmazione → Pr",
              "Coefficiente della curva con sonda esterna.",
              73
            ]
          ]
        }
      ],
      "italtherm": {
        "models": [
          "City Class 25 K",
          "City Class 30 K"
        ],
        "manual": "https://www.italtherm.it/documentazione/LIBRETTO_CITY_CLASS_2078.pdf",
        "rows": [
          [
            "02",
            "Intervallo temperatura di mandata",
            "Menu tecnico → Parametri caldaia",
            "Seleziona l’intervallo normale o ridotto impostabile dall’utente.",
            33
          ],
          [
            "04",
            "Limite potenza in riscaldamento",
            "Menu tecnico → Parametri caldaia",
            "Limite superiore della potenza durante il riscaldamento.",
            33
          ],
          [
            "05",
            "Modalità di funzionamento del circolatore",
            "Menu tecnico → Parametri caldaia",
            "Strategia di funzionamento della pompa in riscaldamento.",
            33
          ],
          [
            "06",
            "Attesa prima di una nuova accensione",
            "Menu tecnico → Parametri caldaia",
            "Temporizza la riaccensione del bruciatore dopo il superamento del setpoint, con circolatore in modalità intermittente.",
            33
          ]
        ]
      },
      "fondital": [
        {
          "models": [
            "Antea Condensing KC 24",
            "Antea Condensing KC 28"
          ],
          "manual": "https://www.fondital.com/downloads/10788/6462/IST-ANTEA-CONDENSING-GRUNDFOS-ERP-GAR-AEE-H2-EN.pdf",
          "rows": [
            [
              "P10 / TSP10",
              "Curva di riscaldamento",
              "Parametri caldaia o comando remoto → TSP",
              "Curva usata dalla termoregolazione climatica.",
              50
            ],
            [
              "P11 / TSP11",
              "Temporizzazione del termostato",
              "Parametri caldaia o comando remoto → TSP",
              "Temporizzazione del termostato in riscaldamento.",
              50
            ],
            [
              "P12 / TSP12",
              "Rampa di potenza in riscaldamento",
              "Parametri caldaia o comando remoto → TSP",
              "Durata della fase di aumento della potenza in riscaldamento.",
              50
            ],
            [
              "P13 / TSP13",
              "Post-circolazione in riscaldamento",
              "Parametri caldaia o comando remoto → TSP",
              "Temporizzazione condivisa con le funzioni antigelo e spazzacamino.",
              50
            ]
          ]
        },
        {
          "models": [
            "Itaca KC 28"
          ],
          "manual": "https://manualzz.com/doc/68177507/fondital-ist-itaca-condensing-erp-gar-manuale-utente",
          "rows": [
            [
              "P10 / TSP10",
              "Curva di riscaldamento",
              "Parametri caldaia o comando remoto → TSP",
              "Curva usata dalla termoregolazione climatica.",
              null
            ],
            [
              "P11 / TSP11",
              "Temporizzazione del termostato",
              "Parametri caldaia o comando remoto → TSP",
              "Temporizzazione del termostato in riscaldamento.",
              null
            ],
            [
              "P12 / TSP12",
              "Rampa di potenza in riscaldamento",
              "Parametri caldaia o comando remoto → TSP",
              "Durata della fase di aumento della potenza in riscaldamento.",
              null
            ],
            [
              "P13 / TSP13",
              "Post-circolazione in riscaldamento",
              "Parametri caldaia o comando remoto → TSP",
              "Temporizzazione condivisa con le funzioni antigelo e spazzacamino.",
              null
            ]
          ]
        },
        {
          "models": [
            "Delfis KC 24"
          ],
          "manual": "https://www.fondital-austria.at/assets/files/FONDITAL%20DELFIS%20KRB%2024KW%20MONTAGE%20UND%20BETRIEBSANLEITUNG.pdf",
          "rows": [
            [
              "P10 / TSP10",
              "Curva di riscaldamento",
              "Parametri caldaia o comando remoto → TSP",
              "Curva usata dalla termoregolazione climatica.",
              null
            ],
            [
              "P11 / TSP11",
              "Temporizzazione del termostato",
              "Parametri caldaia o comando remoto → TSP",
              "Temporizzazione del termostato in riscaldamento.",
              null
            ],
            [
              "P12 / TSP12",
              "Rampa di potenza in riscaldamento",
              "Parametri caldaia o comando remoto → TSP",
              "Durata della fase di aumento della potenza in riscaldamento.",
              null
            ],
            [
              "P13 / TSP13",
              "Post-circolazione in riscaldamento",
              "Parametri caldaia o comando remoto → TSP",
              "Temporizzazione condivisa con le funzioni antigelo e spazzacamino.",
              null
            ]
          ]
        }
      ],
      "chaffoteaux": [
        {
          "models": [
            "Pigma Advance 25",
            "Pigma Advance 30"
          ],
          "manual": "https://www.chaffoteaux.es/media/2078/manual-instalaci%C3%B3n-pigma-advance.pdf",
          "rows": [
            [
              "2.3.5",
              "Modalità del ritardo di accensione",
              "Area tecnica → Parametri caldaia",
              "Seleziona la gestione manuale o automatica del ritardo in riscaldamento.",
              null
            ],
            [
              "2.3.6",
              "Attesa prima di una nuova accensione",
              "Area tecnica → Parametri caldaia",
              "Durata del ritardo quando è selezionata la gestione manuale.",
              null
            ],
            [
              "2.3.7",
              "Post-circolazione in riscaldamento",
              "Area tecnica → Parametri caldaia",
              "Durata di funzionamento residuo del circolatore.",
              null
            ]
          ]
        },
        {
          "models": [
            "Pigma Advance EXT 25"
          ],
          "manual": "https://www.promoclima.it/extrafiles/m/a/manuale_24.pdf",
          "rows": [
            [
              "2.3.5",
              "Modalità del ritardo di accensione",
              "Area tecnica del comando remoto → Parametri caldaia",
              "Seleziona la gestione manuale o automatica del ritardo in riscaldamento.",
              24
            ],
            [
              "2.3.6",
              "Attesa prima di una nuova accensione",
              "Area tecnica del comando remoto → Parametri caldaia",
              "Durata del ritardo quando è selezionata la gestione manuale.",
              24
            ],
            [
              "2.3.7",
              "Post-circolazione in riscaldamento",
              "Area tecnica del comando remoto → Parametri caldaia",
              "Durata di funzionamento residuo del circolatore.",
              24
            ]
          ]
        }
      ],
      "beretta": [
        {
          "models": [
            "Exclusive Green E 25 C.S.I.",
            "Exclusive Green E 30 C.S.I.",
            "Exclusive Green E 35 C.S.I."
          ],
          "manual": "https://www.schede-tecniche.it/schede-tecniche-caldaie/BERETTA-caldaie-a-condensazione-exclusive-green-e-csi.pdf",
          "rows": [
            [
              "21",
              "Limite massimo del setpoint di riscaldamento",
              "Programmazione → Parametri caldaia",
              "Limite superiore della temperatura di mandata impostabile.",
              null
            ],
            [
              "22",
              "Limite minimo del setpoint di riscaldamento",
              "Programmazione → Parametri caldaia",
              "Limite inferiore della temperatura di mandata impostabile.",
              null
            ],
            [
              "29",
              "Attesa prima di una nuova accensione",
              "Programmazione → Parametri caldaia",
              "Durata dello spegnimento forzato in riscaldamento.",
              null
            ],
            [
              "44",
              "Termoregolazione climatica",
              "Programmazione → Parametri caldaia",
              "Abilitazione della regolazione in funzione della temperatura esterna.",
              null
            ],
            [
              "45",
              "Pendenza della curva climatica",
              "Programmazione → Parametri caldaia",
              "Inclinazione della curva di termoregolazione del circuito principale.",
              null
            ]
          ]
        },
        {
          "models": [
            "Mynute X 25C"
          ],
          "manual": "https://www.schede-tecniche.it/schede-tecniche-caldaie/BERETTA-manuale-installatore-caldaia-murale-a-gas-mynute-X_2023.pdf",
          "rows": [
            [
              "P4.05",
              "Modulazione del circolatore",
              "Livello installatore → P4 Riscaldamento",
              "Regola il funzionamento del circolatore interno in riscaldamento.",
              12
            ],
            [
              "P4.10",
              "Attesa prima di una nuova accensione",
              "Livello installatore → P4 Riscaldamento",
              "Durata dello spegnimento forzato in riscaldamento.",
              12
            ],
            [
              "P4.16",
              "Limite massimo del setpoint di riscaldamento",
              "Livello installatore → P4 Riscaldamento",
              "Limite superiore per la zona principale.",
              12
            ],
            [
              "P4.17",
              "Limite minimo del setpoint di riscaldamento",
              "Livello installatore → P4 Riscaldamento",
              "Limite inferiore per la zona principale.",
              12
            ],
            [
              "P4.19",
              "Pendenza della curva climatica",
              "Livello installatore → P4 Riscaldamento",
              "Inclinazione della curva di termoregolazione della zona principale.",
              12
            ]
          ]
        }
      ],
      "biasi": [
      {
        "models": [
          "Rinnova ADAPTIVE 25S",
          "Rinnova ADAPTIVE 30S",
          "Rinnova ADAPTIVE 35S"
        ],
        "manual": "https://www.biasi.it/images/pdf/libretti-istruzioni/Libretto_istruzioni_RINNOVA_ADAPTIVE.4_1796238300_1_1.pdf?=1736327289",
        "rows": [
          [
            "P10",
            "Attesa prima di una nuova accensione",
            "Modalità programmazione → PAr",
            "Tempo minimo tra due accensioni in riscaldamento.",
            58
          ],
          [
            "P12",
            "Post-circolazione in riscaldamento",
            "Modalità programmazione → PAr",
            "Durata di funzionamento della pompa dopo una richiesta di calore.",
            57
          ]
        ]
      },
      {
        "models": [
          "Rinnova ADAPTIVE 25C",
          "Rinnova ADAPTIVE 30C"
        ],
        "manual": "https://biasi.co.uk/image/catalog/rinnovaadaptive/rinnovaservice%28combi%29feb2025.pdf",
        "rows": [
          [
            "P10",
            "Attesa prima di una nuova accensione",
            "Modalità programmazione → PAr",
            "Tempo minimo tra due accensioni in riscaldamento.",
            24
          ],
          [
            "P12",
            "Post-circolazione in riscaldamento",
            "Modalità programmazione → PAr",
            "Durata di funzionamento residuo del circolatore.",
            24
          ],
          [
            "P13",
            "Modalità di funzionamento del circolatore",
            "Modalità programmazione → PAr",
            "Strategia di funzionamento della pompa in riscaldamento.",
            24
          ]
        ]
      }
    ],
      "vaillant": [
      {
        "models": [
          "ecoTEC plus VMW IT 256/5-5 H",
          "ecoTEC plus VMW IT 306/5-5 H",
          "ecoTEC plus VMW IT 346/5-5 H"
        ],
        "manual": "https://manualzz.com/doc/5711525/vaillant-ecotec-plus-vm--vmw-caldaia-murale-istruzioni-pe",
        "rows": [
          [
            "D.000",
            "Limite potenza in riscaldamento",
            "Livello installatore → Codici diagnostica",
            "Carico parziale massimo in riscaldamento, con modalità automatica dove prevista.",
            null
          ],
          [
            "D.001",
            "Post-circolazione in riscaldamento",
            "Livello installatore → Codici diagnostica",
            "Durata di funzionamento residuo della pompa interna.",
            null
          ],
          [
            "D.002",
            "Tempo di blocco tra cicli del bruciatore",
            "Livello installatore → Codici diagnostica",
            "Imposta il tempo massimo di blocco del bruciatore in riscaldamento.",
            null
          ],
          [
            "D.014",
            "Velocità nominale del circolatore",
            "Livello installatore → Codici diagnostica",
            "Valore nominale della velocità della pompa interna ad alta efficienza.",
            null
          ],
          [
            "D.018",
            "Modalità di funzionamento del circolatore",
            "Livello installatore → Codici diagnostica",
            "Selezione della strategia di funzionamento del circolatore in riscaldamento.",
            null
          ]
        ]
      },
      {
        "models": [
          "ecoTEC pro VMW 236"
        ],
        "manual": "https://www.vaillant.it/api/download/document/it/1496446.pdf",
        "rows": [
          [
            "D.000",
            "Limite potenza in riscaldamento",
            "Livello installatore → Codici diagnostica",
            "Limite superiore della potenza durante il riscaldamento.",
            31
          ],
          [
            "D.001",
            "Post-circolazione in riscaldamento",
            "Livello installatore → Codici diagnostica",
            "Durata di funzionamento residuo del circolatore.",
            31
          ],
          [
            "D.002",
            "Tempo di blocco tra cicli del bruciatore",
            "Livello installatore → Codici diagnostica",
            "Imposta il tempo massimo di blocco del bruciatore in riscaldamento.",
            31
          ]
        ]
      },
      {
        "models": [
          "ecoTEC plus VMW IT 306/5-5 P",
          "ecoTEC plus VMW IT 346/5-5 P"
        ],
        "manual": "https://gimli.freetls.fastly.net/tavolla/Products/Attachments/12286/vaillant-ecotec-plus-manuale-installazione.pdf",
        "rows": [
          [
            "D.000",
            "Limite potenza in riscaldamento",
            "Livello installatore → Codici diagnostica",
            "Limite superiore della potenza durante il riscaldamento.",
            38
          ],
          [
            "D.001",
            "Post-circolazione in riscaldamento",
            "Livello installatore → Codici diagnostica",
            "Durata di funzionamento residuo del circolatore.",
            38
          ],
          [
            "D.002",
            "Tempo di blocco tra cicli del bruciatore",
            "Livello installatore → Codici diagnostica",
            "Imposta il tempo massimo di blocco del bruciatore in riscaldamento.",
            38
          ]
        ]
      }
    ],
      "ferroli": [
        {
          "models": [
            "Bluehelix Tech RRT 24C"
          ],
          "manual": "https://device.report/m/079dac427a3d2c71cc22d32302f963f778993fd54cac2e659249d287d84ea6fc",
          "rows": [
            [
              "P32",
              "Attesa prima di una nuova accensione",
              "Menu Service → tS (parametri trasparenti)",
              "Tempo di attesa in riscaldamento.",
              null
            ],
            [
              "P33",
              "Post-circolazione in riscaldamento",
              "Menu Service → tS (parametri trasparenti)",
              "Durata di funzionamento residuo del circolatore.",
              null
            ],
            [
              "P34",
              "Modalità di funzionamento del circolatore",
              "Menu Service → tS (parametri trasparenti)",
              "Strategia di funzionamento della pompa.",
              null
            ],
            [
              "P40",
              "Limite temperatura impostabile in riscaldamento",
              "Menu Service → tS (parametri trasparenti)",
              "Limite superiore del setpoint di riscaldamento impostabile dall’utente.",
              null
            ],
            [
              "P41",
              "Limite potenza in riscaldamento",
              "Menu Service → tS (parametri trasparenti)",
              "Limite superiore della potenza durante il riscaldamento.",
              null
            ]
          ]
        },
        {
          "models": [
            "Bluehelix Tech RRT 34C"
          ],
          "manual": "https://freeboilermanuals.com/assets/pdf/ferroli/34C.pdf",
          "rows": [
            [
              "P32",
              "Attesa prima di una nuova accensione",
              "Menu Service → tS (parametri trasparenti)",
              "Tempo di attesa in riscaldamento.",
              25
            ],
            [
              "P33",
              "Post-circolazione in riscaldamento",
              "Menu Service → tS (parametri trasparenti)",
              "Durata di funzionamento residuo del circolatore.",
              25
            ],
            [
              "P34",
              "Modalità di funzionamento del circolatore",
              "Menu Service → tS (parametri trasparenti)",
              "Strategia di funzionamento della pompa.",
              26
            ],
            [
              "P40",
              "Limite temperatura impostabile in riscaldamento",
              "Menu Service → tS (parametri trasparenti)",
              "Limite superiore del setpoint di riscaldamento impostabile dall’utente.",
              26
            ],
            [
              "P41",
              "Limite potenza in riscaldamento",
              "Menu Service → tS (parametri trasparenti)",
              "Limite superiore della potenza durante il riscaldamento.",
              26
            ]
          ]
        }
      ],
    "ariston": [
        {
          "models": [
            "Genus One 24",
            "Genus One 30",
            "Genus One 35",
            "Genus One Net 24",
            "Genus One Net 30",
            "Genus One Net 35"
          ],
          "manual": "https://www.ariston.com/content/dam/ariston/it/products/boilers/condensation/genus-one-net/manuale-installazione-e-manutenzione-genus-one-net.pdf",
          "rows": [
            [
              "2.3.1",
              "Limite potenza in riscaldamento",
              "Area tecnica → Menu completo → Parametri caldaia",
              "Limite regolabile della potenza in riscaldamento.",
              30
            ],
            [
              "2.3.5",
              "Modalità del ritardo di accensione",
              "Area tecnica → Menu completo → Parametri caldaia",
              "Seleziona la gestione automatica o manuale del ritardo in riscaldamento.",
              30
            ],
            [
              "2.3.6",
              "Ritardo di accensione in riscaldamento",
              "Area tecnica → Menu completo → Parametri caldaia",
              "Tempo di attesa impostabile quando il ritardo è gestito in modalità manuale.",
              30
            ],
            [
              "2.3.7",
              "Post-circolazione in riscaldamento",
              "Area tecnica → Menu completo → Parametri caldaia",
              "Durata di funzionamento del circolatore dopo la richiesta di riscaldamento.",
              30
            ],
            [
              "2.4.1",
              "Temperatura di mandata riscaldamento zona 1",
              "Area tecnica → Menu completo → Parametri zona",
              "Setpoint temperatura mandata per zona 1 (20-80°C).",
              34
            ],
            [
              "2.4.2",
              "Temperatura di mandata riscaldamento zona 2",
              "Area tecnica → Menu completo → Parametri zona",
              "Setpoint temperatura mandata per zona 2 (20-80°C).",
              34
            ],
            [
              "2.4.3",
              "Temperatura di mandata riscaldamento zona 3",
              "Area tecnica → Menu completo → Parametri zona",
              "Setpoint temperatura mandata per zona 3 (20-80°C).",
              34
            ],
            [
              "2.5.1",
              "Curve climatiche — pendenza",
              "Area tecnica → Menu completo → Curva climatica",
              "Inclinazione curva climatica per compensazione temperatura esterna.",
              35
            ],
            [
              "2.5.2",
              "Curve climatiche — parallelismo",
              "Area tecnica → Menu completo → Curva climatica",
              "Spostamento parallelo curva climatica.",
              35
            ],
            [
              "2.7.1",
              "Limite potenza in riscaldamento",
              "Area tecnica → Menu completo → Potenza",
              "Limite superiore potenza bruciatore in riscaldamento (% max).",
              36
            ],
            [
              "2.7.2",
              "Limite potenza in sanitario",
              "Area tecnica → Menu completo → Potenza",
              "Limite superiore potenza bruciatore in produzione ACS (% max).",
              36
            ],
            [
              "2.7.3",
              "Tempo blocco bruciatore (anti-ciclaggio)",
              "Area tecnica → Menu completo → Tempo blocco",
              "Tempo minimo tra due accensioni consecutive in riscaldamento.",
              36
            ],
            [
              "2.7.4",
              "Ciclo asciugatura massetto",
              "Area tecnica → Menu completo → Asciugatura massetto",
              "OFF / Funzionale / Pronto posa. Durata 7-28 giorni, temperatura progressiva.",
              37
            ],
            [
              "2.7.5",
              "Temperatura di mandata asciugatura massetto",
              "Area tecnica → Menu completo → Asciugatura massetto",
              "Temperatura target per gli ultimi 4 giorni del ciclo (default 55°C).",
              37
            ],
            [
              "2.11.1",
              "Giri ventilatore — potenza minima",
              "Area tecnica → Menu completo → Ventilatore",
              "RPM ventilatore alla potenza minima (compensazione canna fumaria).",
              39
            ],
            [
              "2.11.2",
              "Giri ventilatore — potenza massima",
              "Area tecnica → Menu completo → Ventilatore",
              "RPM ventilatore alla potenza massima (compensazione canna fumaria).",
              39
            ]
          ]
        }
      ],
      "baxi": [
        {
          "models": [
            "Luna Duo-tec E 24",
            "Luna Duo-tec E 28",
            "Luna Duo-tec E 33",
            "Luna Duo-tec E 40"
          ],
          "manual": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf",
          "rows": [
            [
              "P13",
              "Limite potenza in riscaldamento",
              "Sezione installatore → Impostazione parametri",
              "La tabella del manuale associa la percentuale alla potenza del singolo modello.",
              15
            ],
            [
              "P14",
              "Limite potenza in sanitario",
              "Sezione installatore → Impostazione parametri",
              "Limite di potenza durante la produzione di acqua calda sanitaria.",
              14
            ],
            [
              "P16",
              "Limite temperatura impostabile in riscaldamento",
              "Sezione installatore → Impostazione parametri",
              "Seleziona il limite superiore del setpoint di riscaldamento.",
              14
            ],
            [
              "P17",
              "Post-circolazione in riscaldamento",
              "Sezione installatore → Impostazione parametri",
              "Durata di funzionamento della pompa dopo la richiesta di riscaldamento.",
              14
            ],
            [
              "P18",
              "Attesa prima di una nuova accensione",
              "Sezione installatore → Impostazione parametri",
              "Intervallo minimo tra le accensioni durante il riscaldamento.",
              15
            ],
            [
              "P19",
              "Modalità di funzionamento del circolatore",
              "Sezione installatore → Impostazione parametri",
              "Intermittente / continuo / modulante con sonda esterna.",
              15
            ],
            [
              "P20",
              "Curva climatica — pendenza",
              "Sezione installatore → Impostazione parametri",
              "Inclinazione curva di compensazione per regolazione climatica.",
              16
            ],
            [
              "P21",
              "Curva climatica — parallelismo",
              "Sezione installatore → Impostazione parametri",
              "Spostamento parallelo curva climatica.",
              16
            ],
            [
              "P22",
              "Temperatura minima ACS",
              "Sezione installatore → Impostazione parametri",
              "Setpoint minimo temperatura acqua calda sanitaria.",
              16
            ],
            [
              "P23",
              "Temperatura massima ACS",
              "Sezione installatore → Impostazione parametri",
              "Setpoint massimo temperatura acqua calda sanitaria.",
              16
            ],
            [
              "P24",
              "Priorità sanitario",
              "Sezione installatore → Impostazione parametri",
              "Gestione priorità ACS su riscaldamento (sì/no).",
              17
            ],
            [
              "P25",
              "Tempo post-circolazione sanitario",
              "Sezione installatore → Impostazione parametri",
              "Durata funzionamento pompa dopo prelievo ACS.",
              17
            ],
            [
              "P30",
              "Pressione minima impianto",
              "Sezione installatore → Impostazione parametri",
              "Soglia allarme pressione bassa (default 0,5 bar).",
              18
            ],
            [
              "P31",
              "Pressione massima impianto",
              "Sezione installatore → Impostazione parametri",
              "Soglia allarme pressione alta (default 3,0 bar).",
              18
            ]
          ]
        }
      ],
      "immergas": [
      {
        "models": [
          "Victrix Tera 24 V2",
          "Victrix Tera 28 V2"
        ],
        "manual": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf",
        "rows": [
          [
            "P0",
            "Limite potenza in sanitario",
            "Programmazione scheda elettronica → Menu P",
            "Limite percentuale rispetto alla potenza disponibile in sanitario.",
            92
          ],
          [
            "P2",
            "Limite potenza in riscaldamento",
            "Programmazione scheda elettronica → Menu P",
            "Limite percentuale rispetto alla potenza disponibile in riscaldamento.",
            92
          ],
          [
            "P4",
            "Modalità di funzionamento del circolatore",
            "Programmazione scheda elettronica → Menu P",
            "Consente di consultare la configurazione intermittente o continua in inverno.",
            92
          ],
          [
            "P5",
            "Correzione della sonda esterna",
            "Programmazione scheda elettronica → Menu P",
            "Compensa uno scostamento di lettura della sonda esterna, se installata.",
            92
          ]
        ]
      },
      {
        "models": [
          "Victrix Tera 24 V2",
          "Victrix Tera 28 V2"
        ],
        "manual": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf",
        "rows": [
          [
            "P0",
            "Limite potenza in sanitario",
            "Programmazione scheda elettronica → Menu P",
            "Limite percentuale rispetto alla potenza disponibile in sanitario.",
            92
          ],
          [
            "P1",
            "Temperatura massima sanitario",
            "Programmazione scheda elettronica → Menu P",
            "Setpoint massimo temperatura ACS (°C).",
            92
          ],
          [
            "P2",
            "Limite potenza in riscaldamento",
            "Programmazione scheda elettronica → Menu P",
            "Limite percentuale rispetto alla potenza disponibile in riscaldamento.",
            92
          ],
          [
            "P3",
            "Temperatura massima riscaldamento",
            "Programmazione scheda elettronica → Menu P",
            "Setpoint massimo temperatura mandata riscaldamento (°C).",
            92
          ],
          [
            "P4",
            "Modalità di funzionamento del circolatore",
            "Programmazione scheda elettronica → Menu P",
            "Intermittente / continuo / modulante con sonda esterna.",
            92
          ],
          [
            "P5",
            "Correzione della sonda esterna",
            "Programmazione scheda elettronica → Menu P",
            "Compensa uno scostamento di lettura della sonda esterna, se installata.",
            92
          ],
          [
            "P6",
            "Tempo post-circolazione riscaldamento",
            "Programmazione scheda elettronica → Menu P",
            "Durata funzionamento pompa dopo richiesta di calore (secondi).",
            93
          ],
          [
            "P7",
            "Tempo post-circolazione sanitario",
            "Programmazione scheda elettronica → Menu P",
            "Durata funzionamento pompa dopo prelievo ACS (secondi).",
            93
          ],
          [
            "P8",
            "Attesa prima di una nuova accensione (anti-ciclaggio)",
            "Programmazione scheda elettronica → Menu P",
            "Tempo minimo tra due accensioni consecutive in riscaldamento.",
            93
          ],
          [
            "P9",
            "Rampa di potenza in riscaldamento",
            "Programmazione scheda elettronica → Menu P",
            "Durata fase di aumento graduale della potenza in riscaldamento.",
            93
          ],
          [
            "t0",
            "Temperatura mandata riscaldamento zona 1",
            "Programmazione scheda elettronica → Menu t",
            "Setpoint mandata per zona 1 (20-80°C).",
            94
          ],
          [
            "t1",
            "Temperatura mandata riscaldamento zona 2",
            "Programmazione scheda elettronica → Menu t",
            "Setpoint mandata per zona 2 (20-80°C).",
            94
          ],
          [
            "t2",
            "Temperatura sanitario",
            "Programmazione scheda elettronica → Menu t",
            "Setpoint temperatura ACS (35-65°C).",
            94
          ],
          [
            "t3",
            "Curva climatica — pendenza",
            "Programmazione scheda elettronica → Menu t",
            "Inclinazione curva climatica per compensazione esterna.",
            94
          ],
          [
            "t4",
            "Curva climatica — parallelismo",
            "Programmazione scheda elettronica → Menu t",
            "Spostamento parallelo curva climatica.",
            95
          ],
          [
            "t5",
            "Attesa prima di una nuova accensione",
            "Programmazione scheda elettronica → Menu t",
            "Tempo minimo tra due accensioni in riscaldamento.",
            95
          ],
          [
            "t6",
            "Rampa di potenza in riscaldamento",
            "Programmazione scheda elettronica → Menu t",
            "Durata fase di aumento graduale della potenza.",
            95
          ],
          [
            "A0",
            "Velocità pompa — modo automatico",
            "Programmazione scheda elettronica → Menu A",
            "Gestione automatica velocità circolatore (sì/no).",
            96
          ],
          [
            "A1",
            "Velocità pompa — minima",
            "Programmazione scheda elettronica → Menu A",
            "RPM minima circolatore in riscaldamento.",
            96
          ],
          [
            "A2",
            "Velocità pompa — massima",
            "Programmazione scheda elettronica → Menu A",
            "RPM massime circolatore in riscaldamento.",
            96
          ],
          [
            "A3",
            "Velocità massima del circolatore",
            "Programmazione scheda elettronica → Menu A",
            "Limite superiore della velocità del circolatore.",
            96
          ],
          [
            "A4",
            "Velocità minima del circolatore",
            "Programmazione scheda elettronica → Menu A",
            "Limite inferiore della velocità del circolatore.",
            97
          ],
          [
            "A5",
            "Modalità di funzionamento del circolatore",
            "Programmazione scheda elettronica → Menu A",
            "Strategia di funzionamento della pompa in riscaldamento.",
            97
          ]
        ]
      },
      {
        "models": [
          "Victrix Zeus 25"
        ],
        "manual": "https://www.immergas.com/media/Prodotto/63cc19813fdcb6a15d98b103/Victrix-Zeus-25-32.pdf",
        "rows": [
          [
            "t5",
            "Attesa prima di una nuova accensione",
            "Programmazione scheda elettronica",
            "Tempo minimo tra due accensioni in riscaldamento.",
            76
          ],
          [
            "t6",
            "Rampa di potenza in riscaldamento",
            "Programmazione scheda elettronica",
            "Durata della fase di aumento della potenza in riscaldamento.",
            76
          ],
          [
            "A3",
            "Velocità massima del circolatore",
            "Programmazione scheda elettronica",
            "Limite superiore della velocità del circolatore.",
            76
          ],
          [
            "A4",
            "Velocità minima del circolatore",
            "Programmazione scheda elettronica",
            "Limite inferiore della velocità del circolatore.",
            76
          ],
          [
            "A5",
            "Modalità di funzionamento del circolatore",
            "Programmazione scheda elettronica",
            "Strategia di funzionamento della pompa in riscaldamento.",
            76
          ],
          [
            "P0",
            "Limite potenza in sanitario",
            "Programmazione scheda elettronica → Menu P",
            "Limite percentuale rispetto alla potenza disponibile in sanitario.",
            92
          ],
          [
            "P1",
            "Temperatura massima sanitario",
            "Programmazione scheda elettronica → Menu P",
            "Setpoint massimo temperatura ACS (°C).",
            92
          ],
          [
            "P2",
            "Limite potenza in riscaldamento",
            "Programmazione scheda elettronica → Menu P",
            "Limite percentuale rispetto alla potenza disponibile in riscaldamento.",
            92
          ],
          [
            "P3",
            "Temperatura massima riscaldamento",
            "Programmazione scheda elettronica → Menu P",
            "Setpoint massimo temperatura mandata riscaldamento (°C).",
            92
          ],
          [
            "P4",
            "Modalità di funzionamento del circolatore",
            "Programmazione scheda elettronica → Menu P",
            "Intermittente / continuo / modulante con sonda esterna.",
            92
          ],
          [
            "P5",
            "Correzione della sonda esterna",
            "Programmazione scheda elettronica → Menu P",
            "Compensa uno scostamento di lettura della sonda esterna.",
            92
          ],
          [
            "P6",
            "Tempo post-circolazione riscaldamento",
            "Programmazione scheda elettronica → Menu P",
            "Durata funzionamento pompa dopo richiesta di calore.",
            93
          ],
          [
            "P7",
            "Tempo post-circolazione sanitario",
            "Programmazione scheda elettronica → Menu P",
            "Durata funzionamento pompa dopo prelievo ACS.",
            93
          ],
          [
            "P8",
            "Attesa prima di una nuova accensione",
            "Programmazione scheda elettronica → Menu P",
            "Tempo minimo tra due accensioni consecutive in riscaldamento.",
            93
          ],
          [
            "P9",
            "Rampa di potenza in riscaldamento",
            "Programmazione scheda elettronica → Menu P",
            "Durata fase di aumento graduale della potenza in riscaldamento.",
            93
          ],
          [
            "t0",
            "Temperatura mandata riscaldamento zona 1",
            "Programmazione scheda elettronica → Menu t",
            "Setpoint mandata per zona 1 (20-80°C).",
            94
          ],
          [
            "t1",
            "Temperatura mandata riscaldamento zona 2",
            "Programmazione scheda elettronica → Menu t",
            "Setpoint mandata per zona 2 (20-80°C).",
            94
          ],
          [
            "t2",
            "Temperatura sanitario",
            "Programmazione scheda elettronica → Menu t",
            "Setpoint temperatura ACS (35-65°C).",
            94
          ],
          [
            "t3",
            "Curva climatica — pendenza",
            "Programmazione scheda elettronica → Menu t",
            "Inclinazione curva climatica per compensazione esterna.",
            94
          ],
          [
            "t4",
            "Curva climatica — parallelismo",
            "Programmazione scheda elettronica → Menu t",
            "Spostamento parallelo curva climatica.",
            95
          ],
          [
            "t5",
            "Attesa prima di una nuova accensione",
            "Programmazione scheda elettronica → Menu t",
            "Tempo minimo tra due accensioni in riscaldamento.",
            95
          ],
          [
            "t6",
            "Rampa di potenza in riscaldamento",
            "Programmazione scheda elettronica → Menu t",
            "Durata fase di aumento graduale della potenza.",
            95
          ],
          [
            "A0",
            "Velocità pompa — modo automatico",
            "Programmazione scheda elettronica → Menu A",
            "Gestione automatica velocità circolatore (sì/no).",
            96
          ],
          [
            "A1",
            "Velocità pompa — minima",
            "Programmazione scheda elettronica → Menu A",
            "RPM minima circolatore in riscaldamento.",
            96
          ],
          [
            "A2",
            "Velocità pompa — massima",
            "Programmazione scheda elettronica → Menu A",
            "RPM massime circolatore in riscaldamento.",
            96
          ],
          [
            "A3",
            "Velocità massima del circolatore",
            "Programmazione scheda elettronica → Menu A",
            "Limite superiore della velocità del circolatore.",
            96
          ],
          [
            "A4",
            "Velocità minima del circolatore",
            "Programmazione scheda elettronica → Menu A",
            "Limite inferiore della velocità del circolatore.",
            97
          ],
          [
            "A5",
            "Modalità di funzionamento del circolatore",
            "Programmazione scheda elettronica → Menu A",
            "Strategia di funzionamento della pompa in riscaldamento.",
            97
          ]
        ]
      }
    ],
      "wolf": {
        "models": [
          "CGB-2-14",
          "CGB-2-20",
          "CGB-2-24",
          "CGB-2K-20",
          "CGB-2K-24"
        ],
        "manual": "https://www.wolf.eu/download-asset/dEh2anBrQnlCdXluWXZ6YStKVXgrdz09",
        "rows": [
          [
            "HG03",
            "Limite potenza in sanitario",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Limite superiore del bruciatore per la produzione di acqua calda sanitaria.",
            39
          ],
          [
            "HG04",
            "Limite potenza in riscaldamento",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Limite superiore del bruciatore durante il riscaldamento.",
            39
          ],
          [
            "HG07",
            "Post-circolazione in riscaldamento",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Tempo di funzionamento residuo del circolatore di riscaldamento.",
            39
          ],
          [
            "HG08",
            "Temperatura massima in riscaldamento",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Limite della temperatura caldaia in riscaldamento.",
            39
          ],
          [
            "HG09",
            "Tempo di blocco tra cicli del bruciatore",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Intervallo prima di un nuovo avvio dopo lo spegnimento in riscaldamento.",
            41
          ],
          [
            "HG16 / HG17",
            "Limiti del circolatore",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Limite inferiore e superiore della regolazione del circolatore di riscaldamento.",
            44
          ],
          [
            "HG23",
            "Temperatura massima acqua sanitaria",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Limite superiore dell’impostazione dell’acqua calda sanitaria.",
            39
          ],
          [
            "HG37",
            "Modalità di regolazione del circolatore",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Seleziona regolazione fissa, lineare oppure basata sul differenziale mandata-ritorno.",
            46
          ]
        ]
      },
      "olimpia-splendid": {
        "models": [
          "Sherpa Monobloc S4 P 6",
          "Sherpa Monobloc S4 P 9",
          "Sherpa Monobloc S4 P 12",
          "Sherpa Monobloc S4 P 15",
          "Sherpa Monobloc S4 P 12T",
          "Sherpa Monobloc S4 P 15T"
        ],
        "manual": "https://www.olimpiasplendid.it/Downloadfile/266783A",
        "rows": [
          [
            "",
            "Temperatura desiderata",
            "Comando cablato",
            "Il comando permette di aumentare o diminuire il setpoint della zona attiva.",
            57
          ],
          [
            "",
            "Modalità di funzionamento",
            "Comando cablato",
            "Consente di scegliere riscaldamento, raffreddamento o funzionamento automatico.",
            57
          ],
          [
            "TEMP. TYPE",
            "Configurazione del tipo di temperatura",
            "Impostazione parametri → Tipo di temperatura",
            "Definisce il controllo delle zone previste dallo schema idraulico.",
            54
          ],
          [
            "T_FW2",
            "Sensore di mandata della seconda zona",
            "Impostazione parametri → Altre definizioni → T_FW2",
            "Identifica il sensore di mandata a valle della miscelatrice della zona 2 negli impianti che la prevedono.",
            54
          ]
        ]
      },
      "remeha": [
        {
          "models": [
            "Calenta Ace 15s",
            "Calenta Ace 25s",
            "Calenta Ace 28c",
            "Calenta Ace 35s",
            "Calenta Ace 35c"
          ],
          "manual": "tools/pdf_cache/revis_calenta.pdf",
          "rows": [
            [
              "CP010",
              "Temperatura massima di mandata della zona",
              "Installatore → CIRCA → CPxxx",
              "Limite superiore della temperatura di mandata per la zona.",
              47
            ],
            [
              "CP020",
              "Funzionalità della zona",
              "Installatore → CIRCA → CPxxx",
              "Seleziona se la zona è disabilitata, diretta, circuito miscelato o piscina.",
              77
            ],
            [
              "CP200",
              "Temperatura ambiente desiderata per la zona",
              "Utente → CIRCA → CPxxx",
              "Setpoint manuale della temperatura ambiente nella zona.",
              76
            ],
            [
              "DP003",
              "Velocità massima ventilatore in produzione ACS",
              "Installatore → ACS → DPxxx",
              "Limite superiore della velocità del ventilatore durante la produzione di acqua calda sanitaria.",
              76
            ],
            [
              "CP060",
              "Temperatura ambiente desiderata zona",
              "Installatore → CIRCA → CPxxx",
              "Setpoint ambiente per la zona (es. 20°C).",
              76
            ],
            [
              "CP340",
              "Tipo di modalità notturna ridotta",
              "Installatore → CIRCA → CPxxx",
              "Seleziona tipo di riduzione notturna (disabilitata/ridotta/comfort).",
              76
            ],
            [
              "DP080",
              "Setpoint temperatura ridotta zona",
              "Installatore → ACS → DPxxx",
              "Temperatura ridotta per zona in modalità notturna.",
              76
            ],
            [
              "AP023",
              "Tempo max durata procedura disareazione",
              "Installatore → APxxx",
              "Durata massima procedura automatica disareazione impianto.",
              76
            ],
            [
              "PP017",
              "Velocità massima pompa circolazione",
              "Installatore → PPxxx",
              "Limite superiore velocità pompa circolazione riscaldamento.",
              76
            ],
            [
              "DP367",
              "Azione guasto sonda ACS",
              "Installatore → DPxxx",
              "Comportamento in caso di guasto sonda sanitario.",
              76
            ],
            [
              "AP069",
              "Durata massima tempo anti-legionella",
              "Installatore → APxxx",
              "Tempo massimo ciclo anti-legionella per bollitore.",
              76
            ],
            [
              "CP080",
              "Temperatura impostata zona (da CP060)",
              "Installatore → CIRCA → CPxxx",
              "Valore di lavoro curva di riscaldamento per la zona.",
              76
            ],
            [
              "GP010",
              "Pressostato gas controllo on/off",
              "Installatore → GPxxx",
              "Abilitazione pressostato gas per controllo fiamma.",
              76
            ],
            [
              "DP003",
              "Velocità massima ventilatore in produzione ACS",
              "Installatore → ACS → DPxxx",
              "Limite superiore della velocità del ventilatore durante la produzione di acqua calda sanitaria.",
              76
            ]
          ]
        },
        {
          "models": [
            "Tzerra Ace 24S",
            "Tzerra Ace 24C",
            "Tzerra Ace 28C",
            "Tzerra Ace 35C"
          ],
          "manual": "tools/pdf_cache/revis_tzerra.pdf",
          "rows": [
            [
              "AP080",
              "Temperatura esterna sotto cui è attiva la protezione antigelo",
              "Installatore → APxxx",
              "Soglia di temperatura esterna per l'attivazione automatica della protezione antigelo.",
              48
            ],
            [
              "CP010",
              "Punto di lavoro curva di riscaldamento",
              "Installatore → CIRCA → CPxxx",
              "Temperatura di mandata impostata per la zona senza sonda esterna.",
              45
            ],
            [
              "CP210",
              "Temperatura di base curva comfort",
              "Installatore → CIRCA → CPxxx",
              "Temperatura di base della curva di riscaldamento in modalità comfort.",
              47
            ],
            [
              "PP015",
              "Post-circolazione pompa riscaldamento",
              "Installatore → CIRCA → PPxxx",
              "Tempo di funzionamento residuo della pompa di riscaldamento dopo la richiesta di calore.",
              50
            ],
            [
              "AP069",
              "Durata massima tempo anti-legionella",
              "Installatore → APxxx",
              "Tempo massimo ciclo anti-legionella per bollitore.",
              48
            ],
            [
              "CP340",
              "Tipo di modalità notturna ridotta",
              "Installatore → CIRCA → CPxxx",
              "Seleziona tipo di riduzione notturna (disabilitata/ridotta/comfort).",
              47
            ],
            [
              "DP003",
              "Velocità massima ventilatore in produzione ACS",
              "Installatore → DPxxx",
              "Limite superiore velocità ventilatore in sanitario.",
              76
            ],
            [
              "CP060",
              "Temperatura ambiente desiderata zona",
              "Installatore → CIRCA → CPxxx",
              "Setpoint ambiente per la zona (es. 20°C).",
              76
            ],
            [
              "DP080",
              "Setpoint temperatura ridotta zona",
              "Installatore → ACS → DPxxx",
              "Temperatura ridotta per zona in modalità notturna.",
              76
            ],
            [
              "AP023",
              "Tempo max durata procedura disareazione",
              "Installatore → APxxx",
              "Durata massima procedura automatica disareazione impianto.",
              76
            ],
            [
              "PP015",
              "Post-circolazione pompa riscaldamento",
              "Installatore → CIRCA → PPxxx",
              "Tempo di funzionamento residuo della pompa di riscaldamento dopo la richiesta di calore.",
              50
            ]
          ]
        }
      ],
      "junkers": [
        {
          "models": [
            "Condens 7000iW 14",
            "Condens 7000iW 24",
            "Condens 7000iW 24 C",
            "Condens 7000iW 28 C"
          ],
          "manual": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720882407",
          "rows": [
            [
              "10.3",
              "Menu 1: Impostazioni generali",
              "Menu di servizio → Menu 1",
              "Impostazioni generali caldaia (visualizzazione info, limiti potenza, circolatore).",
              35
            ],
            [
              "10.4",
              "Menu 2: Impostazioni specifiche caldaia",
              "Menu di servizio → Menu 2",
              "Impostazioni specifiche apparecchio (potenza, circolatore, antigelo, ACS, ecc.).",
              36
            ],
            [
              "10.5",
              "Menu 3: Valori limite specifici apparecchio",
              "Menu di servizio → Menu 3",
              "Valori limite specifici apparecchio (potenza max, temp. mandata max, potenza nominale min).",
              39
            ],
            [
              "10.6",
              "Test: Impostazioni per test funzionamento",
              "Menu di servizio → Test",
              "Test funzionamento: accensione permanente, ventilatore, circolatori, valvola 3 vie.",
              39
            ],
            [
              "10.7",
              "Ripristino impostazioni fabbrica",
              "Menu di servizio → Ripristino",
              "Ripristina Menu 1 e Menu 2. Menu 3 non viene resettato.",
              39
            ],
            [
              "Temperatura mandata max",
              "Temperatura di mandata massima",
              "Menu di servizio → Messa in funzione",
              "Impostabile tra 30 °C e 82 °C. Per riscaldamento a pavimento osservare max specifica.",
              30
            ],
            [
              "Antigelo impianto",
              "Protezione antigelo impianto",
              "Menu di servizio → Messa in funzione",
              "Circolatore si inserisce se temp. esterna scende sotto soglia. Temp. mandata ≥ 30 °C.",
              30
            ],
            [
              "Rapporto gas/aria",
              "Verifica/impostazione rapporto gas-aria",
              "Menu di servizio → Controllo gas",
              "Verifica CO2/O2 a potenza nominale max/min. Solo con analizzatore elettronico.",
              40
            ],
            [
              "Pressione gas collegamento",
              "Controllo pressione collegamento gas",
              "Menu di servizio → Controllo gas",
              "Pressione ammessa: vedere tabella. Fuori campo → non mettere in funzione.",
              42
            ]
          ]
        }
      ],
      "geminox": [
        {
          "models": [
            "Compress 2000 AWF"
          ],
          "manual": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6721859588",
          "rows": [
            [
              "Parametri Bosch",
              "Usa parametri Bosch equivalenti",
              "Manuale Bosch Climate/Compress",
              "Geminox è marca Bosch; parametri identici a Bosch Climate/Compress series.",
              1
            ]
          ]
        }
      ],
      "saunier duval": [
        {
          "models": [
            "Thema Condens 25",
            "ThemaFast Condens 25",
            "IsoMax Condens 25"
          ],
          "manual": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720870424",
          "rows": [
            [
              "Parametri Bosch",
              "Usa parametri Bosch equivalenti",
              "Manuale Bosch condensing",
              "Saunier Duval è marca Bosch; parametri identici a Bosch Condens series.",
              1
            ]
          ]
        }
      ],
      "hermann saunier duval": [
        {
          "models": [
            "MCR Condens 25",
            "MCR Condens 30"
          ],
          "manual": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720870424",
          "rows": [
            [
              "Parametri Bosch",
              "Usa parametri Bosch equivalenti",
              "Manuale Bosch condensing",
              "Hermann Saunier Duval è marca Bosch; parametri identici a Bosch Condens series.",
              1
            ]
          ]
        }
      ],
      "chaffoteaux": [
        {
          "models": [
            "Pigma Advance 25",
            "Pigma Advance 30",
            "Pigma Advance EXT 25"
          ],
          "manual": "https://bosch-it-it-b.boschhc-documents.com/download/pdf/file/6720870424",
          "rows": [
            [
              "Parametri Bosch",
              "Usa parametri Bosch equivalenti",
              "Manuale Bosch condensing",
              "Chaffoteaux è marca Bosch; parametri identici a Bosch Condens/ELM Leblanc series.",
              1
            ]
          ]
        }
      ],
      "fondital": [
        {
          "models": [
            "Antea Condensing KC 24",
            "Antea Condensing KC 28",
            "Itaca KC 28",
            "Delfis KC 24"
          ],
          "manual": "https://www.fondital.com/downloads/10788/6462/IST-ANTEA-CONDENSING-GRUNDFOS-ERP-GAR-AEE-H2-EN.pdf",
          "rows": [
            [
              "P10/TSP10",
              "Curva di riscaldamento",
              "Parametri caldaia o comando remoto → TSP",
              "Curva usata dalla termoregolazione climatica.",
              50
            ],
            [
              "P11/TSP11",
              "Temporizzazione del termostato",
              "Parametri caldaia o comando remoto → TSP",
              "Temporizzazione del termostato in riscaldamento.",
              50
            ],
            [
              "P12/TSP12",
              "Rampa di potenza in riscaldamento",
              "Parametri caldaia o comando remoto → TSP",
              "Durata fase aumento potenza in riscaldamento.",
              50
            ],
            [
              "P13/TSP13",
              "Post-circolazione in riscaldamento",
              "Parametri caldaia o comando remoto → TSP",
              "Temporizzazione condivisa con antigelo e spazzacamino.",
              50
            ]
          ]
        }
      ],
      "savio": [
        {
          "models": [
            "Inoxdens E 25S",
            "Inoxdens E 35S"
          ],
          "manual": "https://www.schede-tecniche.it/schede-tecniche-caldaie/SAVIO-libretto-caldaia-a-condensazione-INOXDENS-E-25S-35S.pdf",
          "rows": [
            [
              "Pr 10",
              "Attesa prima di una nuova accensione",
              "Modalità programmazione → Pr",
              "Tempo minimo tra due accensioni in riscaldamento.",
              51
            ],
            [
              "Pr 11",
              "Post-circolazione in riscaldamento",
              "Modalità programmazione → Pr",
              "Durata funzionamento residuo del circolatore.",
              49
            ],
            [
              "Pr 13",
              "Modalità di funzionamento del circolatore",
              "Modalità programmazione → Pr",
              "Strategia funzionamento pompa in riscaldamento.",
              73
            ],
            [
              "Pr 15",
              "Pendenza della curva climatica",
              "Modalità programmazione → Pr",
              "Coefficiente curva con sonda esterna.",
              73
            ]
          ]
        }
      ],
      "westen": [
        {
          "models": [
            "Westen Caldaie Murali"
          ],
          "manual": "engine/tools/pdf_cache/manuali_installazione/westen_westen_installazione.pdf",
          "rows": [
            [
              "Parametri generici",
              "Consultare manuale installazione",
              "Manuale installazione Westen",
              "Parametri standard caldaie murali a condensazione. Consultare manuale specifico modello.",
              1
            ]
          ]
        }
      ],
      "tesy": [
        {
          "models": [
            "Tesy Caldaie Murali"
          ],
          "manual": "engine/tools/pdf_cache/manuali_installazione/tesy_tesy_installazione.pdf",
          "rows": [
            [
              "Parametri generici",
              "Consultare manuale installazione",
              "Manuale installazione Tesy",
              "Parametri standard caldaie murali a condensazione. Consultare manuale specifico modello.",
              1
            ]
          ]
        }
      ],
      "elm-leblanc": [
        {
          "models": [
            "Axélis CONDENS 24",
            "Axélis CONDENS 28",
            "GVS C 14-3C",
            "GVS C 22-3C",
            "GVM C 24-3C",
            "GVM C 28-3C"
          ],
          "manual": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/axelis_condens_installazione.pdf",
          "rows": [
            [
              "1.E",
              "Modalità di funzionamento del circolatore",
              "Menu di servizio → Funzioni di servizio",
              "Strategia di funzionamento della pompa in riscaldamento.",
              42
            ],
            [
              "2.b",
              "Limite massimo del setpoint di riscaldamento",
              "Menu di servizio → Funzioni di servizio",
              "Limite superiore della temperatura di mandata impostabile.",
              42
            ],
            [
              "3.b",
              "Attesa prima di una nuova accensione",
              "Menu di servizio → Funzioni di servizio",
              "Intervallo impostato a tempo. Verificare nel manuale la gestione con termoregolatore collegato.",
              43
            ]
          ]
        },
        {
          "models": [
            "Mégalis CONDENS 24",
            "Mégalis CONDENS 30",
            "Mégalis CONDENS 35"
          ],
          "manual": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/istruzioni_installazione_megalis_tutte.pdf",
          "rows": [
            [
              "1.E",
              "Modalità di funzionamento del circolatore",
              "Menu di servizio → Funzioni di servizio",
              "Strategia di funzionamento della pompa in riscaldamento.",
              41
            ],
            [
              "2.b",
              "Limite massimo del setpoint di riscaldamento",
              "Menu di servizio → Funzioni di servizio",
              "Limite superiore della temperatura di mandata impostabile.",
              41
            ],
            [
              "3.b",
              "Attesa prima di una nuova accensione",
              "Menu di servizio → Funzioni di servizio",
              "Intervallo impostato a tempo. Verificare nel manuale la gestione con termoregolatore collegato.",
              43
            ]
          ]
        },
        {
          "models": [
            "Odéalis CONDENS 24",
            "Odéalis CONDENS 28"
          ],
          "manual": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/istallazione_odealis_24_28.pdf",
          "rows": [
            [
              "1.E",
              "Modalità di funzionamento del circolatore",
              "Menu di servizio → Funzioni di servizio",
              "Strategia di funzionamento della pompa in riscaldamento.",
              32
            ],
            [
              "2.b",
              "Limite massimo del setpoint di riscaldamento",
              "Menu di servizio → Funzioni di servizio",
              "Limite superiore della temperatura di mandata impostabile.",
              32
            ],
            [
              "3.b",
              "Attesa prima di una nuova accensione",
              "Menu di servizio → Funzioni di servizio",
              "Intervallo impostato a tempo. Verificare nel manuale la gestione con termoregolatore collegato.",
              33
            ]
          ]
        },
        {
          "models": [
            "Mégalis CONDENS BALCONY 24",
            "Mégalis CONDENS INCASSO 24"
          ],
          "manual": "https://www.bosch-homecomfort.com/it/media/country_pool/residential/prodotti-leblanc/istruzioni_condens_balcony_eb.pdf",
          "rows": [
            [
              "1.E",
              "Modalità di funzionamento del circolatore",
              "Menu di servizio → Funzioni di servizio",
              "Strategia di funzionamento della pompa in riscaldamento.",
              37
            ],
            [
              "2.b",
              "Limite massimo del setpoint di riscaldamento",
              "Menu di servizio → Funzioni di servizio",
              "Limite superiore della temperatura di mandata impostabile.",
              37
            ],
            [
              "3.b",
              "Attesa prima di una nuova accensione",
              "Menu di servizio → Funzioni di servizio",
              "Intervallo impostato a tempo. Verificare nel manuale la gestione con termoregolatore collegato.",
              37
            ]
          ]
        }
      ],
      "beretta": [
        {
          "models": [
            "Exclusive Green E 25 C.S.I.",
            "Exclusive Green E 30 C.S.I.",
            "Exclusive Green E 35 C.S.I."
          ],
          "manual": "https://www.schede-tecniche.it/schede-tecniche-caldaie/BERETTA-caldaie-a-condensazione-exclusive-green-e-csi.pdf",
          "rows": [
            [
              "21",
              "Limite massimo del setpoint di riscaldamento",
              "Programmazione → Parametri caldaia",
              "Limite superiore della temperatura di mandata impostabile.",
              12
            ],
            [
              "22",
              "Limite minimo del setpoint di riscaldamento",
              "Programmazione → Parametri caldaia",
              "Limite inferiore della temperatura di mandata impostabile.",
              12
            ],
            [
              "29",
              "Attesa prima di una nuova accensione",
              "Programmazione → Parametri caldaia",
              "Durata dello spegnimento forzato in riscaldamento.",
              12
            ],
            [
              "44",
              "Termoregolazione climatica",
              "Programmazione → Parametri caldaia",
              "Abilitazione della regolazione in funzione della temperatura esterna.",
              12
            ],
            [
              "45",
              "Pendenza della curva climatica",
              "Programmazione → Parametri caldaia",
              "Inclinazione della curva di termoregolazione del circuito principale.",
              12
            ]
          ]
        },
        {
          "models": [
            "Mynute X 25C"
          ],
          "manual": "https://www.schede-tecniche.it/schede-tecniche-caldaie/BERETTA-manuale-installatore-caldaia-murale-a-gas-mynute-X_2023.pdf",
          "rows": [
            [
              "P4.05",
              "Modulazione del circolatore",
              "Livello installatore → P4 Riscaldamento",
              "Regola il funzionamento del circolatore interno in riscaldamento.",
              12
            ],
            [
              "P4.10",
              "Attesa prima di una nuova accensione",
              "Livello installatore → P4 Riscaldamento",
              "Durata dello spegnimento forzato in riscaldamento.",
              12
            ],
            [
              "P4.16",
              "Limite massimo del setpoint di riscaldamento",
              "Livello installatore → P4 Riscaldamento",
              "Limite superiore per la zona principale.",
              12
            ],
            [
              "P4.17",
              "Limite minimo del setpoint di riscaldamento",
              "Livello installatore → P4 Riscaldamento",
              "Limite inferiore per la zona principale.",
              12
            ]
          ]
        }
      ],
      "vaillant": [
        {
          "models": [
            "ecoTEC plus VMW IT 256/5-5 H",
            "ecoTEC plus VMW IT 306/5-5 H",
            "ecoTEC plus VMW IT 346/5-5 H"
          ],
          "manual": "https://manualzz.com/doc/5711525/vaillant-ecotec-plus-vm--vmw-caldaia-murale-istruzioni-pe",
          "rows": [
            [
              "D.000",
              "Limite potenza in riscaldamento",
              "Livello installatore → Codici diagnostica",
              "Carico parziale massimo in riscaldamento, con modalità automatica dove prevista.",
              31
            ],
            [
              "D.001",
              "Post-circolazione in riscaldamento",
              "Livello installatore → Codici diagnostica",
              "Durata di funzionamento residuo della pompa interna.",
              31
            ],
            [
              "D.002",
              "Tempo di blocco tra cicli del bruciatore",
              "Livello installatore → Codici diagnostica",
              "Imposta il tempo massimo di blocco del bruciatore in riscaldamento.",
              31
            ],
            [
              "D.014",
              "Velocità nominale del circolatore",
              "Livello installatore → Codici diagnostica",
              "Valore nominale della velocità della pompa interna ad alta efficienza.",
              31
            ],
            [
              "D.018",
              "Modalità di funzionamento del circolatore",
              "Livello installatore → Codici diagnostica",
              "Selezione della strategia di funzionamento del circolatore in riscaldamento.",
              31
            ]
          ]
        },
        {
          "models": [
            "ecoTEC pro VMW 236"
          ],
          "manual": "https://www.vaillant.it/api/download/document/it/1496446.pdf",
          "rows": [
            [
              "D.000",
              "Limite potenza in riscaldamento",
              "Livello installatore → Codici diagnostica",
              "Limite superiore della potenza durante il riscaldamento.",
              31
            ],
            [
              "D.001",
              "Post-circolazione in riscaldamento",
              "Livello installatore → Codici diagnostica",
              "Durata di funzionamento residuo del circolatore.",
              31
            ]
          ]
        }
      ],
      "ferroli": [
        {
          "models": [
            "Bluehelix Tech RRT",
            "Bluehelix Pro"
          ],
          "manual": "https://www.ferroli.com/wp-content/uploads/2023/04/Manuale-Installazione-Bluehelix.pdf",
          "rows": [
            [
              "Parametri standard",
              "Consultare manuale Bluehelix",
              "Manuale installazione Ferroli",
              "Parametri standard serie Bluehelix. Consultare manuale specifico per codici Pxx.",
              1
            ]
          ]
        }
      ],
      "ariston": [
        {
          "models": [
            "Genus One 24",
            "Genus One 30",
            "Genus One 35",
            "Genus One Net 24",
            "Genus One Net 30",
            "Genus One Net 35"
          ],
          "manual": "https://www.ariston.com/content/dam/ariston/it/products/boilers/condensation/genus-one-net/manuale-installazione-e-manutenzione-genus-one-net.pdf",
          "rows": [
            [
              "2.3.1",
              "Limite potenza in riscaldamento",
              "Area tecnica → Menu completo → Parametri caldaia",
              "Limite regolabile della potenza in riscaldamento.",
              30
            ],
            [
              "2.3.5",
              "Modalità del ritardo di accensione",
              "Area tecnica → Menu completo → Parametri caldaia",
              "Seleziona la gestione automatica o manuale del ritardo in riscaldamento.",
              30
            ],
            [
              "2.3.6",
              "Ritardo di accensione in riscaldamento",
              "Area tecnica → Menu completo → Parametri caldaia",
              "Tempo di attesa impostabile quando il ritardo è gestito in modalità manuale.",
              30
            ],
            [
              "2.3.7",
              "Post-circolazione in riscaldamento",
              "Area tecnica → Menu completo → Parametri caldaia",
              "Durata di funzionamento del circolatore dopo la richiesta di riscaldamento.",
              30
            ],
            [
              "2.4.1",
              "Temperatura di mandata riscaldamento zona 1",
              "Area tecnica → Menu completo → Parametri zona",
              "Setpoint temperatura mandata per zona 1 (20-80°C).",
              34
            ],
            [
              "2.4.2",
              "Temperatura di mandata riscaldamento zona 2",
              "Area tecnica → Menu completo → Parametri zona",
              "Setpoint temperatura mandata per zona 2 (20-80°C).",
              34
            ],
            [
              "2.4.3",
              "Temperatura di mandata riscaldamento zona 3",
              "Area tecnica → Menu completo → Parametri zona",
              "Setpoint temperatura mandata per zona 3 (20-80°C).",
              34
            ],
            [
              "2.5.1",
              "Curve climatiche — pendenza",
              "Area tecnica → Menu completo → Curva climatica",
              "Inclinazione curva climatica per compensazione temperatura esterna.",
              35
            ],
            [
              "2.5.2",
              "Curve climatiche — parallelismo",
              "Area tecnica → Menu completo → Curva climatica",
              "Spostamento parallelo curva climatica.",
              35
            ],
            [
              "2.7.1",
              "Limite potenza in riscaldamento",
              "Area tecnica → Menu completo → Potenza",
              "Limite superiore potenza bruciatore in riscaldamento (% max).",
              36
            ],
            [
              "2.7.2",
              "Limite potenza in sanitario",
              "Area tecnica → Menu completo → Potenza",
              "Limite superiore potenza bruciatore in produzione ACS (% max).",
              36
            ],
            [
              "2.7.3",
              "Tempo blocco bruciatore (anti-ciclaggio)",
              "Area tecnica → Menu completo → Tempo blocco",
              "Tempo minimo tra due accensioni consecutive in riscaldamento.",
              36
            ],
            [
              "2.7.4",
              "Ciclo asciugatura massetto",
              "Area tecnica → Menu completo → Asciugatura massetto",
              "OFF / Funzionale / Pronto posa. Durata 7-28 giorni, temp. progressiva.",
              37
            ],
            [
              "2.7.5",
              "Temperatura di mandata asciugatura massetto",
              "Area tecnica → Menu completo → Asciugatura massetto",
              "Temperatura target per gli ultimi 4 giorni del ciclo (default 55°C).",
              37
            ],
            [
              "2.11.1",
              "Giri ventilatore — potenza minima",
              "Area tecnica → Menu completo → Ventilatore",
              "RPM ventilatore alla potenza minima (compensazione canna fumaria).",
              39
            ],
            [
              "2.11.2",
              "Giri ventilatore — potenza massima",
              "Area tecnica → Menu completo → Ventilatore",
              "RPM ventilatore alla potenza massima (compensazione canna fumaria).",
              39
            ]
          ]
        }
      ],
      "baxi": [
        {
          "models": [
            "Luna Duo-tec E 24",
            "Luna Duo-tec E 28",
            "Luna Duo-tec E 33",
            "Luna Duo-tec E 40"
          ],
          "manual": "https://edge.sitecorecloud.io/bdrthermea1-platform-production-864a/media/Project/BaxiIT/BaxiIT/Documents/Manuali-Instal-e-uso/luna-duo-tec-e.pdf",
          "rows": [
            [
              "P13",
              "Limite potenza in riscaldamento",
              "Sezione installatore → Impostazione parametri",
              "La tabella del manuale associa la percentuale alla potenza del singolo modello.",
              15
            ],
            [
              "P14",
              "Limite potenza in sanitario",
              "Sezione installatore → Impostazione parametri",
              "Limite di potenza durante la produzione di acqua calda sanitaria.",
              14
            ],
            [
              "P16",
              "Limite temperatura impostabile in riscaldamento",
              "Sezione installatore → Impostazione parametri",
              "Seleziona il limite superiore del setpoint di riscaldamento.",
              14
            ],
            [
              "P17",
              "Post-circolazione in riscaldamento",
              "Sezione installatore → Impostazione parametri",
              "Durata di funzionamento della pompa dopo la richiesta di riscaldamento.",
              14
            ],
            [
              "P18",
              "Attesa prima di una nuova accensione",
              "Sezione installatore → Impostazione parametri",
              "Intervallo minimo tra le accensioni durante il riscaldamento.",
              15
            ],
            [
              "P19",
              "Modalità di funzionamento del circolatore",
              "Sezione installatore → Impostazione parametri",
              "Intermittente / continuo / modulante con sonda esterna.",
              15
            ],
            [
              "P20",
              "Curva climatica — pendenza",
              "Sezione installatore → Impostazione parametri",
              "Inclinazione curva di compensazione per regolazione climatica.",
              16
            ],
            [
              "P21",
              "Curva climatica — parallelismo",
              "Sezione installatore → Impostazione parametri",
              "Spostamento parallelo curva climatica.",
              16
            ],
            [
              "P22",
              "Temperatura minima ACS",
              "Sezione installatore → Impostazione parametri",
              "Setpoint minimo temperatura acqua calda sanitaria.",
              16
            ],
            [
              "P23",
              "Temperatura massima ACS",
              "Sezione installatore → Impostazione parametri",
              "Setpoint massimo temperatura acqua calda sanitaria.",
              16
            ],
            [
              "P24",
              "Priorità sanitario",
              "Sezione installatore → Impostazione parametri",
              "Gestione priorità ACS su riscaldamento (sì/no).",
              17
            ],
            [
              "P25",
              "Tempo post-circolazione sanitario",
              "Sezione installatore → Impostazione parametri",
              "Durata funzionamento pompa dopo prelievo ACS.",
              17
            ],
            [
              "P30",
              "Pressione minima impianto",
              "Sezione installatore → Impostazione parametri",
              "Soglia allarme pressione bassa (default 0,5 bar).",
              18
            ],
            [
              "P31",
              "Pressione massima impianto",
              "Sezione installatore → Impostazione parametri",
              "Soglia allarme pressione alta (default 3,0 bar).",
              18
            ]
          ]
        }
      ],
      "immergas": [
        {
          "models": [
            "Victrix Tera 24 V2",
            "Victrix Tera 28 V2"
          ],
          "manual": "https://www.immergas.com/media/Prodotto/63f6441e1638a283b25589a7/Victrix-Tera-24-28%20V2.pdf",
          "rows": [
            [
              "P0",
              "Limite potenza in sanitario",
              "Programmazione scheda elettronica → Menu P",
              "Limite percentuale rispetto alla potenza disponibile in sanitario.",
              92
            ],
            [
              "P1",
              "Temperatura massima sanitario",
              "Programmazione scheda elettronica → Menu P",
              "Setpoint massimo temperatura ACS (°C).",
              92
            ],
            [
              "P2",
              "Limite potenza in riscaldamento",
              "Programmazione scheda elettronica → Menu P",
              "Limite percentuale rispetto alla potenza disponibile in riscaldamento.",
              92
            ],
            [
              "P3",
              "Temperatura massima riscaldamento",
              "Programmazione scheda elettronica → Menu P",
              "Setpoint massimo temperatura mandata riscaldamento (°C).",
              92
            ],
            [
              "P4",
              "Modalità di funzionamento del circolatore",
              "Programmazione scheda elettronica → Menu P",
              "Intermittente / continuo / modulante con sonda esterna.",
              92
            ],
            [
              "P5",
              "Correzione della sonda esterna",
              "Programmazione scheda elettronica → Menu P",
              "Compensa uno scostamento di lettura della sonda esterna, se installata.",
              92
            ],
            [
              "P6",
              "Tempo post-circolazione riscaldamento",
              "Programmazione scheda elettronica → Menu P",
              "Durata funzionamento pompa dopo richiesta di calore (secondi).",
              93
            ],
            [
              "P7",
              "Tempo post-circolazione sanitario",
              "Programmazione scheda elettronica → Menu P",
              "Durata funzionamento pompa dopo prelievo ACS (secondi).",
              93
            ],
            [
              "P8",
              "Attesa prima di una nuova accensione (anti-ciclaggio)",
              "Programmazione scheda elettronica → Menu P",
              "Tempo minimo tra due accensioni consecutive in riscaldamento.",
              93
            ],
            [
              "P9",
              "Rampa di potenza in riscaldamento",
              "Programmazione scheda elettronica → Menu P",
              "Durata fase di aumento graduale della potenza in riscaldamento.",
              93
            ],
            [
              "t0",
              "Temperatura mandata riscaldamento zona 1",
              "Programmazione scheda elettronica → Menu t",
              "Setpoint mandata per zona 1 (20-80°C).",
              94
            ],
            [
              "t1",
              "Temperatura mandata riscaldamento zona 2",
              "Programmazione scheda elettronica → Menu t",
              "Setpoint mandata per zona 2 (20-80°C).",
              94
            ],
            [
              "t2",
              "Temperatura sanitario",
              "Programmazione scheda elettronica → Menu t",
              "Setpoint temperatura ACS (35-65°C).",
              94
            ],
            [
              "t3",
              "Curva climatica — pendenza",
              "Programmazione scheda elettronica → Menu t",
              "Inclinazione curva climatica per compensazione temperatura esterna.",
              94
            ],
            [
              "t4",
              "Curva climatica — parallelismo",
              "Programmazione scheda elettronica → Menu t",
              "Spostamento parallelo curva climatica.",
              95
            ],
            [
              "t5",
              "Attesa prima di una nuova accensione",
              "Programmazione scheda elettronica → Menu t",
              "Tempo minimo tra due accensioni in riscaldamento.",
              95
            ],
            [
              "t6",
              "Rampa di potenza in riscaldamento",
              "Programmazione scheda elettronica → Menu t",
              "Durata fase di aumento graduale della potenza.",
              95
            ],
            [
              "A0",
              "Velocità pompa — modo automatico",
              "Programmazione scheda elettronica → Menu A",
              "Gestione automatica velocità circolatore (sì/no).",
              96
            ],
            [
              "A1",
              "Velocità pompa — minima",
              "Programmazione scheda elettronica → Menu A",
              "RPM minima circolatore in riscaldamento.",
              96
            ],
            [
              "A2",
              "Velocità pompa — massima",
              "Programmazione scheda elettronica → Menu A",
              "RPM massime circolatore in riscaldamento.",
              96
            ],
            [
              "A3",
              "Velocità massima del circolatore",
              "Programmazione scheda elettronica → Menu A",
              "Limite superiore della velocità del circolatore.",
              96
            ],
            [
              "A4",
              "Velocità minima del circolatore",
              "Programmazione scheda elettronica → Menu A",
              "Limite inferiore della velocità del circolatore.",
              97
            ],
            [
              "A5",
              "Modalità di funzionamento del circolatore",
              "Programmazione scheda elettronica → Menu A",
              "Strategia di funzionamento della pompa in riscaldamento.",
              97
            ]
          ]
        },
        {
          "models": [
            "Victrix Zeus 25"
          ],
          "manual": "https://www.immergas.com/media/Prodotto/63cc19813fdcb6a15d98b103/Victrix-Zeus-25-32.pdf",
          "rows": [
            [
              "t5",
              "Attesa prima di una nuova accensione",
              "Programmazione scheda elettronica",
              "Tempo minimo tra due accensioni in riscaldamento.",
              76
            ],
            [
              "t6",
              "Rampa di potenza in riscaldamento",
              "Programmazione scheda elettronica",
              "Durata della fase di aumento della potenza in riscaldamento.",
              76
            ],
            [
              "A3",
              "Velocità massima del circolatore",
              "Programmazione scheda elettronica",
              "Limite superiore della velocità del circolatore.",
              76
            ],
            [
              "A4",
              "Velocità minima del circolatore",
              "Programmazione scheda elettronica",
              "Limite inferiore della velocità del circolatore.",
              76
            ],
            [
              "A5",
              "Modalità di funzionamento del circolatore",
              "Programmazione scheda elettronica",
              "Strategia di funzionamento della pompa in riscaldamento.",
              76
            ],
            [
              "P0",
              "Limite potenza in sanitario",
              "Programmazione scheda elettronica → Menu P",
              "Limite percentuale rispetto alla potenza disponibile in sanitario.",
              92
            ],
            [
              "P1",
              "Temperatura massima sanitario",
              "Programmazione scheda elettronica → Menu P",
              "Setpoint massimo temperatura ACS (°C).",
              92
            ],
            [
              "P2",
              "Limite potenza in riscaldamento",
              "Programmazione scheda elettronica → Menu P",
              "Limite percentuale rispetto alla potenza disponibile in riscaldamento.",
              92
            ],
            [
              "P3",
              "Temperatura massima riscaldamento",
              "Programmazione scheda elettronica → Menu P",
              "Setpoint massimo temperatura mandata riscaldamento (°C).",
              92
            ],
            [
              "P4",
              "Modalità di funzionamento del circolatore",
              "Programmazione scheda elettronica → Menu P",
              "Intermittente / continuo / modulante con sonda esterna.",
              92
            ],
            [
              "P5",
              "Correzione della sonda esterna",
              "Programmazione scheda elettronica → Menu P",
              "Compensa uno scostamento di lettura della sonda esterna.",
              92
            ],
            [
              "P6",
              "Tempo post-circolazione riscaldamento",
              "Programmazione scheda elettronica → Menu P",
              "Durata funzionamento pompa dopo richiesta di calore.",
              93
            ],
            [
              "P7",
              "Tempo post-circolazione sanitario",
              "Programmazione scheda elettronica → Menu P",
              "Durata funzionamento pompa dopo prelievo ACS.",
              93
            ],
            [
              "P8",
              "Attesa prima di una nuova accensione",
              "Programmazione scheda elettronica → Menu P",
              "Tempo minimo tra due accensioni consecutive in riscaldamento.",
              93
            ],
            [
              "P9",
              "Rampa di potenza in riscaldamento",
              "Programmazione scheda elettronica → Menu P",
              "Durata fase di aumento graduale della potenza in riscaldamento.",
              93
            ],
            [
              "t0",
              "Temperatura mandata riscaldamento zona 1",
              "Programmazione scheda elettronica → Menu t",
              "Setpoint mandata per zona 1 (20-80°C).",
              94
            ],
            [
              "t1",
              "Temperatura mandata riscaldamento zona 2",
              "Programmazione scheda elettronica → Menu t",
              "Setpoint mandata per zona 2 (20-80°C).",
              94
            ],
            [
              "t2",
              "Temperatura sanitario",
              "Programmazione scheda elettronica → Menu t",
              "Setpoint temperatura ACS (35-65°C).",
              94
            ],
            [
              "t3",
              "Curva climatica — pendenza",
              "Programmazione scheda elettronica → Menu t",
              "Inclinazione curva climatica per compensazione esterna.",
              94
            ],
            [
              "t4",
              "Curva climatica — parallelismo",
              "Programmazione scheda elettronica → Menu t",
              "Spostamento parallelo curva climatica.",
              95
            ],
            [
              "t5",
              "Attesa prima di una nuova accensione",
              "Programmazione scheda elettronica → Menu t",
              "Tempo minimo tra due accensioni in riscaldamento.",
              95
            ],
            [
              "t6",
              "Rampa di potenza in riscaldamento",
              "Programmazione scheda elettronica → Menu t",
              "Durata fase di aumento graduale della potenza.",
              95
            ],
            [
              "A0",
              "Velocità pompa — modo automatico",
              "Programmazione scheda elettronica → Menu A",
              "Gestione automatica velocità circolatore (sì/no).",
              96
            ],
            [
              "A1",
              "Velocità pompa — minima",
              "Programmazione scheda elettronica → Menu A",
              "RPM minima circolatore in riscaldamento.",
              96
            ],
            [
              "A2",
              "Velocità pompa — massima",
              "Programmazione scheda elettronica → Menu A",
              "RPM massime circolatore in riscaldamento.",
              96
            ],
            [
              "A3",
              "Velocità massima del circolatore",
              "Programmazione scheda elettronica → Menu A",
              "Limite superiore della velocità del circolatore.",
              96
            ],
            [
              "A4",
              "Velocità minima del circolatore",
              "Programmazione scheda elettronica → Menu A",
              "Limite inferiore della velocità del circolatore.",
              97
            ],
            [
              "A5",
              "Modalità di funzionamento del circolatore",
              "Programmazione scheda elettronica → Menu A",
              "Strategia di funzionamento della pompa in riscaldamento.",
              97
            ]
          ]
        }
      ],
      "wolf": {
        "models": [
          "CGB-2-14",
          "CGB-2-20",
          "CGB-2-24",
          "CGB-2K-20",
          "CGB-2K-24"
        ],
        "manual": "https://www.wolf.eu/download-asset/dEh2anBrQnlCdXluWXZ6YStKVXgrdz09",
        "rows": [
          [
            "HG03",
            "Limite potenza in sanitario",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Limite superiore del bruciatore per la produzione di acqua calda sanitaria.",
            39
          ],
          [
            "HG04",
            "Limite potenza in riscaldamento",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Limite superiore del bruciatore durante il riscaldamento.",
            39
          ],
          [
            "HG07",
            "Post-circolazione in riscaldamento",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Tempo di funzionamento residuo del circolatore di riscaldamento.",
            39
          ],
          [
            "HG08",
            "Temperatura massima in riscaldamento",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Limite della temperatura caldaia in riscaldamento.",
            39
          ],
          [
            "HG09",
            "Tempo di blocco tra cicli del bruciatore",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Intervallo prima di un nuovo avvio dopo lo spegnimento in riscaldamento.",
            41
          ],
          [
            "HG16 / HG17",
            "Limiti del circolatore",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Limite inferiore e superiore della regolazione del circolatore di riscaldamento.",
            44
          ],
          [
            "HG23",
            "Temperatura massima acqua sanitaria",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Limite superiore dell'impostazione dell'acqua calda sanitaria.",
            39
          ],
          [
            "HG37",
            "Modalità di regolazione del circolatore",
            "Menu tecnico AM o BM-2 → Parametri HG",
            "Seleziona regolazione fissa, lineare oppure basata sul differenziale mandata-ritorno.",
            46
          ]
        ]
      },
      "olimpia-splendid": {
        "models": [
          "Sherpa Monobloc S4 P 6",
          "Sherpa Monobloc S4 P 9",
          "Sherpa Monobloc S4 P 12",
          "Sherpa Monobloc S4 P 15",
          "Sherpa Monobloc S4 P 12T",
          "Sherpa Monobloc S4 P 15T"
        ],
        "manual": "https://www.olimpiasplendid.it/Downloadfile/266783A",
        "rows": [
          [
            "",
            "Temperatura desiderata",
            "Comando cablato",
            "Il comando permette di aumentare o diminuire il setpoint della zona attiva.",
            57
          ],
          [
            "",
            "Modalità di funzionamento",
            "Comando cablato",
            "Consente di scegliere riscaldamento, raffreddamento o funzionamento automatico.",
            57
          ],
          [
            "TEMP. TYPE",
            "Configurazione del tipo di temperatura",
            "Impostazione parametri → Tipo di temperatura",
            "Definisce il controllo delle zone previste dallo schema idraulico.",
            54
          ],
          [
            "T_FW2",
            "Sensore di mandata della seconda zona",
            "Impostazione parametri → Altre definizioni → T_FW2",
            "Identifica il sensore di mandata a valle della miscelatrice della zona 2 negli impianti che la prevedono.",
            54
          ]
        ]
      },
      "remeha": [
        {
          "models": [
            "Calenta Ace 15s",
            "Calenta Ace 25s",
            "Calenta Ace 28c",
            "Calenta Ace 35s",
            "Calenta Ace 35c"
          ],
          "manual": "tools/pdf_cache/revis_calenta.pdf",
          "rows": [
            [
              "CP010",
              "Temperatura massima di mandata della zona",
              "Installatore → CIRCA → CPxxx",
              "Limite superiore della temperatura di mandata per la zona.",
              47
            ],
            [
              "CP020",
              "Funzionalità della zona",
              "Installatore → CIRCA → CPxxx",
              "Seleziona se la zona è disabilitata, diretta, circuito miscelato o piscina.",
              77
            ],
            [
              "CP200",
              "Temperatura ambiente desiderata per la zona",
              "Utente → CIRCA → CPxxx",
              "Setpoint manuale della temperatura ambiente nella zona.",
              76
            ],
            [
              "DP003",
              "Velocità massima ventilatore in produzione ACS",
              "Installatore → ACS → DPxxx",
              "Limite superiore della velocità del ventilatore durante la produzione di acqua calda sanitaria.",
              76
            ],
            [
              "CP060",
              "Temperatura ambiente desiderata zona",
              "Installatore → CIRCA → CPxxx",
              "Setpoint ambiente per la zona (es. 20°C).",
              76
            ],
            [
              "CP340",
              "Tipo di modalità notturna ridotta",
              "Installatore → CIRCA → CPxxx",
              "Seleziona tipo di riduzione notturna (disabilitata/ridotta/comfort).",
              76
            ],
            [
              "DP080",
              "Setpoint temperatura ridotta zona",
              "Installatore → ACS → DPxxx",
              "Temperatura ridotta per zona in modalità notturna.",
              76
            ],
            [
              "AP023",
              "Tempo max durata procedura disareazione",
              "Installatore → APxxx",
              "Durata massima procedura automatica disareazione impianto.",
              76
            ],
            [
              "PP015",
              "Post-circolazione pompa riscaldamento",
              "Installatore → CIRCA → PPxxx",
              "Tempo di funzionamento residuo della pompa di riscaldamento dopo la richiesta di calore.",
              50
            ],
            [
              "DP367",
              "Azione guasto sonda ACS",
              "Installatore → DPxxx",
              "Comportamento in caso di guasto sonda sanitario.",
              76
            ],
            [
              "AP069",
              "Durata massima tempo anti-legionella",
              "Installatore → APxxx",
              "Tempo massimo ciclo anti-legionella per bollitore.",
              76
            ],
            [
              "CP080",
              "Temperatura impostata zona (da CP060)",
              "Installatore → CIRCA → CPxxx",
              "Valore di lavoro curva di riscaldamento per la zona.",
              76
            ],
            [
              "GP010",
              "Pressostato gas controllo on/off",
              "Installatore → GPxxx",
              "Abilitazione pressostato gas per controllo fiamma.",
              76
            ],
            [
              "DP003",
              "Velocità massima ventilatore in produzione ACS",
              "Installatore → ACS → DPxxx",
              "Limite superiore della velocità del ventilatore durante la produzione di acqua calda sanitaria.",
              76
            ]
          ]
        },
        {
          "models": [
            "Tzerra Ace 24S",
            "Tzerra Ace 24C",
            "Tzerra Ace 28C",
            "Tzerra Ace 35C"
          ],
          "manual": "tools/pdf_cache/revis_tzerra.pdf",
          "rows": [
            [
              "AP080",
              "Temperatura esterna sotto cui è attiva la protezione antigelo",
              "Installatore → APxxx",
              "Soglia di temperatura esterna per l'attivazione automatica della protezione antigelo.",
              48
            ],
            [
              "CP010",
              "Punto di lavoro curva di riscaldamento",
              "Installatore → CIRCA → CPxxx",
              "Temperatura di mandata impostata per la zona senza sonda esterna.",
              45
            ],
            [
              "CP210",
              "Temperatura di base curva comfort",
              "Installatore → CIRCA → CPxxx",
              "Temperatura di base della curva di riscaldamento in modalità comfort.",
              47
            ],
            [
              "PP015",
              "Post-circolazione pompa riscaldamento",
              "Installatore → CIRCA → PPxxx",
              "Tempo di funzionamento residuo della pompa di riscaldamento dopo la richiesta di calore.",
              50
            ],
            [
              "AP069",
              "Durata massima tempo anti-legionella",
              "Installatore → APxxx",
              "Tempo massimo ciclo anti-legionella per bollitore.",
              48
            ],
            [
              "CP340",
              "Tipo di modalità notturna ridotta",
              "Installatore → CIRCA → CPxxx",
              "Seleziona tipo di riduzione notturna (disabilitata/ridotta/comfort).",
              47
            ],
            [
              "DP003",
              "Velocità massima ventilatore in produzione ACS",
              "Installatore → DPxxx",
              "Limite superiore velocità ventilatore in sanitario.",
              76
            ],
            [
              "CP060",
              "Temperatura ambiente desiderata zona",
              "Installatore → CIRCA → CPxxx",
              "Setpoint ambiente per la zona (es. 20°C).",
              76
            ],
            [
              "DP080",
              "Setpoint temperatura ridotta zona",
              "Installatore → ACS → DPxxx",
              "Temperatura ridotta per zona in modalità notturna.",
              76
            ],
            [
              "AP023",
              "Tempo max durata procedura disareazione",
              "Installatore → APxxx",
              "Durata massima procedura automatica disareazione impianto.",
              76
            ],
            [
              "PP015",
              "Post-circolazione pompa riscaldamento",
              "Installatore → CIRCA → PPxxx",
              "Tempo di funzionamento residuo della pompa di riscaldamento dopo la richiesta di calore.",
              50
            ]
          ]
        }
      ],
      "de-dietrich": [
        {
          "models": [
            "Vivadens SMART 24",
            "Vivadens SMART 32",
            "Naeo S EMC-S 24-34 / BMR 80",
            "Naeo S EMC-S 24-34 / SRB 130",
            "MCR 2 - 24 kW solo-riscaldamento"
          ],
          "manual": "https://www.dedietrich-riscaldamento.it/it/prodotti/caldaie-murali/vivadens-smart",
          "rows": [
            [
              "E01",
              "Blocco mancata accensione",
              "Menu di servizio → Menu diagnostica",
              "Mancanza di gas o elettrodo sporco; soluzione: verificare gas, pulire elettrodi, reset",
              3
            ],
            [
              "E02",
              "Errore pressostato/ventilatore",
              "Menu di servizio → Menu diagnostica",
              "Ventilatore o pressostato fumi; soluzione: verificare ventilatore e tubetto",
              3
            ],
            [
              "E06",
              "Anomalia sonda mandata",
              "Menu di servizio → Menu diagnostica",
              "NTC mandata fuori range; soluzione: misurare e sostituire sonda",
              2
            ],
            [
              "E10",
              "Pressione impianto insufficiente",
              "Menu di servizio → Menu diagnostica",
              "Pressione sotto soglia; soluzione: caricare a 1-1,2 bar, verificare vaso espansione",
              2
            ],
            [
              "E12",
              "Sonda sanitario aperta",
              "Menu di servizio → Menu diagnostica",
              "NTC ACS interrotta; soluzione: controllare connettore, sostituire sonda",
              2
            ]
          ]
        }
      ],
      "remeha": [
        {
          "models": [
            "Calenta Ace 15s",
            "Calenta Ace 25s",
            "Calenta Ace 28c",
            "Calenta Ace 35s",
            "Calenta Ace 35c"
          ],
          "manual": "tools/pdf_cache/revis_calenta.pdf",
          "rows": [
            [
              "CP010",
              "Temperatura massima di mandata della zona",
              "Installatore → CIRCA → CPxxx",
              "Limite superiore della temperatura di mandata per la zona.",
              47
            ],
            [
              "CP020",
              "Funzionalità della zona",
              "Installatore → CIRCA → CPxxx",
              "Seleziona se la zona è disabilitata, diretta, circuito miscelato o piscina.",
              77
            ],
            [
              "CP200",
              "Temperatura ambiente desiderata per la zona",
              "Utente → CIRCA → CPxxx",
              "Setpoint manuale della temperatura ambiente nella zona.",
              76
            ],
            [
              "DP003",
              "Velocità massima ventilatore in produzione ACS",
              "Installatore → ACS → DPxxx",
              "Limite superiore della velocità del ventilatore durante la produzione di acqua calda sanitaria.",
              76
            ],
            [
              "CP060",
              "Temperatura ambiente desiderata zona",
              "Installatore → CIRCA → CPxxx",
              "Setpoint ambiente per la zona (es. 20°C).",
              76
            ],
            [
              "CP340",
              "Tipo di modalità notturna ridotta",
              "Installatore → CIRCA → CPxxx",
              "Seleziona tipo di riduzione notturna (disabilitata/ridotta/comfort).",
              76
            ],
            [
              "DP080",
              "Setpoint temperatura ridotta zona",
              "Installatore → ACS → DPxxx",
              "Temperatura ridotta per zona in modalità notturna.",
              76
            ],
            [
              "AP023",
              "Tempo max durata procedura disareazione",
              "Installatore → APxxx",
              "Durata massima procedura automatica disareazione impianto.",
              76
            ],
            [
              "PP015",
              "Post-circolazione pompa riscaldamento",
              "Installatore → CIRCA → PPxxx",
              "Tempo di funzionamento residuo della pompa di riscaldamento dopo la richiesta di calore.",
              50
            ],
            [
              "DP367",
              "Azione guasto sonda ACS",
              "Installatore → DPxxx",
              "Comportamento in caso di guasto sonda sanitario.",
              76
            ],
            [
              "AP069",
              "Durata massima tempo anti-legionella",
              "Installatore → APxxx",
              "Tempo massimo ciclo anti-legionella per bollitore.",
              76
            ],
            [
              "CP080",
              "Temperatura impostata zona (da CP060)",
              "Installatore → CIRCA → CPxxx",
              "Valore di lavoro curva di riscaldamento per la zona.",
              76
            ],
            [
              "GP010",
              "Pressostato gas controllo on/off",
              "Installatore → GPxxx",
              "Abilitazione pressostato gas per controllo fiamma.",
              76
            ]
          ]
        },
        {
          "models": [
            "Tzerra Ace 24S",
            "Tzerra Ace 24C",
            "Tzerra Ace 28C",
            "Tzerra Ace 35C"
          ],
          "manual": "tools/pdf_cache/revis_tzerra.pdf",
          "rows": [
            [
              "AP080",
              "Temperatura esterna sotto cui è attiva la protezione antigelo",
              "Installatore → APxxx",
              "Soglia di temperatura esterna per l'attivazione automatica della protezione antigelo.",
              48
            ],
            [
              "CP010",
              "Punto di lavoro curva di riscaldamento",
              "Installatore → CIRCA → CPxxx",
              "Temperatura di mandata impostata per la zona senza sonda esterna.",
              45
            ],
            [
              "CP210",
              "Temperatura di base curva comfort",
              "Installatore → CIRCA → CPxxx",
              "Temperatura di base della curva di riscaldamento in modalità comfort.",
              47
            ],
            [
              "PP015",
              "Post-circolazione pompa riscaldamento",
              "Installatore → CIRCA → PPxxx",
              "Tempo di funzionamento residuo della pompa di riscaldamento dopo la richiesta di calore.",
              50
            ],
            [
              "AP069",
              "Durata massima tempo anti-legionella",
              "Installatore → APxxx",
              "Tempo massimo ciclo anti-legionella per bollitore.",
              48
            ],
            [
              "CP340",
              "Tipo di modalità notturna ridotta",
              "Installatore → CIRCA → CPxxx",
              "Seleziona tipo di riduzione notturna (disabilitata/ridotta/comfort).",
              47
            ],
            [
              "DP003",
              "Velocità massima ventilatore in produzione ACS",
              "Installatore → DPxxx",
              "Limite superiore velocità ventilatore in sanitario.",
              76
            ],
            [
              "CP060",
              "Temperatura ambiente desiderata zona",
              "Installatore → CIRCA → CPxxx",
              "Setpoint ambiente per la zona (es. 20°C).",
              76
            ],
            [
              "DP080",
              "Setpoint temperatura ridotta zona",
              "Installatore → ACS → DPxxx",
              "Temperatura ridotta per zona in modalità notturna.",
              76
            ],
            [
              "AP023",
              "Tempo max durata procedura disareazione",
              "Installatore → APxxx",
              "Durata massima procedura automatica disareazione impianto.",
              76
            ],
            [
              "PP015",
              "Post-circolazione pompa riscaldamento",
              "Installatore → CIRCA → PPxxx",
              "Tempo di funzionamento residuo della pompa di riscaldamento dopo la richiesta di calore.",
              50
            ]
          ]
        }
      ],
      "pacific": [
        {
          "models": [
            "Pacific Mural 24 kW",
            "Pacific Basamento 35 kW",
            "Pacific Combi 24-35 kW",
            "Pacific Eco-Plus 28 kW",
            "Pacific Hybrid 24 kW + R290 HP"
          ],
          "manual": "tools/pdf_cache/pacific_mural.pdf",
          "rows": [
            [
              "E01",
              "Mancata accensione",
              "Menu di servizio → Menu diagnostica",
              "Mancanza di gas o elettrodo; soluzione: verificare gas, pulire elettrodi, reset",
              3
            ],
            [
              "E03",
              "Errore pressostato fumi",
              "Menu di servizio → Menu diagnostica",
              "Ventilatore o tubetto staccato; soluzione: controllare ventilatore e tubetto",
              3
            ],
            [
              "E06",
              "Sonda mandata fuori range",
              "Menu di servizio → Menu diagnostica",
              "NTC mandata fuori range; soluzione: misurare e sostituire sonda",
              2
            ],
            [
              "E10",
              "Pressione impianto bassa",
              "Menu di servizio → Menu diagnostica",
              "Pressione < 0,5 bar; soluzione: rabboccare e cercare perdite",
              2
            ],
            [
              "E12",
              "Sonda sanitario aperta",
              "Menu di servizio → Menu diagnostica",
              "NTC ACS interrotta; soluzione: controllare connettore, sostituire sonda",
              2
            ]
          ]
        },
        {
          "models": [
            "Tzerra Ace 24S",
            "Tzerra Ace 24C",
            "Tzerra Ace 28C",
            "Tzerra Ace 35C"
          ],
          "manual": "tools/pdf_cache/pacific_tzerra.pdf",
          "rows": [
            [
              "AP080",
              "Temperatura esterna antigelo",
              "Installatore → APxxx",
              "Soglia temperatura esterna per protezione antigelo",
              48
            ],
            [
              "CP010",
              "Punto lavoro curva riscaldamento",
              "Installatore → CIRCA → CPxxx",
              "Temperatura mandata impostata per zona",
              45
            ],
            [
              "CP210",
              "Temperatura base curva comfort",
              "Installatore → CIRCA → CPxxx",
              "Temperatura base curva comfort",
              47
            ],
            [
              "PP015",
              "Post-circolazione pompa riscaldamento",
              "Installatore → CIRCA → PPxxx",
              "Tempo funzionamento residuo pompa dopo richiesta calore",
              50
            ],
            [
              "AP069",
              "Durata massima anti-legionella",
              "Installatore → APxxx",
              "Tempo massimo ciclo anti-legionella per bollitore",
              48
            ],
            [
              "CP340",
              "Tipo modalità notturna ridotta",
              "Installatore → CIRCA → CPxxx",
              "Seleziona tipo riduzione notturna (disabilitata/ridotta/comfort)",
              47
            ],
            [
              "DP003",
              "Velocità massima ventilatore ACS",
              "Installatore → DPxxx",
              "Limite superiore velocità ventilatore sanitario",
              76
            ],
            [
              "CP060",
              "Temperatura ambiente desiderata zona",
              "Installatore → CIRCA → CPxxx",
              "Setpoint ambiente per zona (es. 20°C)",
              76
            ],
            [
              "DP080",
              "Setpoint temperatura ridotta zona",
              "Installatore → ACS → DPxxx",
              "Temperatura ridotta zona modalità notturna",
              76
            ],
            [
              "AP023",
              "Durata massima procedura disareazione",
              "Installatore → APxxx",
              "Durata massima procedura automatica disareazione impianto",
              76
            ],
            [
              "PP015",
              "Post-circolazione pompa riscaldamento",
              "Installatore → CIRCA → PPxxx",
              "Tempo funzionamento residuo pompa dopo richiesta calore",
              50
            ]
          ]
        }
      ],
      "buderus": [
        {
          "models": [
            "Logamax plus GB192i.2-25 W H",
            "Logamax plus GB192i.2-30 T40S H",
            "Logamax plus GB(H)192i.2-35 H",
            "Logamax plus GB192i.2-24 KW H",
            "Logamax plus GB192i.2-35 KW H"
          ],
          "manual": "https://www.buderus.com/it/media/country_pool/documents/listino-2025/capitolo_2_caldaie_murali.pdf",
          "rows": [
            [
              "E01",
              "Blocco mancata accensione",
              "Menu di servizio → Menu diagnostica",
              "Mancanza di gas o elettrodo sporco; soluzione: verificare gas, pulire elettrodi, reset",
              3
            ],
            [
              "E02",
              "Errore termostato sicurezza",
              "Menu di servizio → Menu diagnostica",
              "Circolazione assente o valvole chiuse; soluzione: aprire valvole, controllare circolatore",
              3
            ],
            [
              "E03",
              "Errore pressostato fumi",
              "Menu di servizio → Menu diagnostica",
              "Ventilatore o pressostato fumi; soluzione: verificare ventilatore e tubetto",
              3
            ],
            [
              "E06",
              "Anomalia sonda mandata",
              "Menu di servizio → Menu diagnostica",
              "NTC mandata fuori range; soluzione: misurare e sostituire sonda",
              2
            ],
            [
              "E10",
              "Pressione impianto bassa",
              "Menu di servizio → Menu diagnostica",
              "Pressione < 0,5 bar; soluzione: rabboccare e cercare perdite",
              2
            ]
          ]
        }
      ],
      "nibe": [
        {
          "models": [
            "NIBE F1345",
            "NIBE F1155",
            "NIBE S1155",
            "NIBE S1155 H"
          ],
          "manual": "tools/pdf_cache/nibe_catalog.pdf",
          "rows": [
            ["E01", "Mancata accensione", "Menu di servizio → Menu diagnostica", "Mancanza di gas o elettrodo; soluzione: verificare gas, pulire elettrodi, reset", 3],
            ["E02", "Errore termostato sicurezza", "Menu di servizio → Menu diagnostica", "Circolazione assente o valvole chiuse; soluzione: aprire valvole, controllare circolatore", 3],
            ["E03", "Errore pressostato fumi", "Menu di servizio → Menu diagnostica", "Ventilatore o pressostato fumi; soluzione: verificare ventilatore e tubetto", 3],
            ["E06", "Anomalia sonda mandata", "Menu di servizio → Menu diagnostica", "NTC mandata fuori range; soluzione: misurare e sostituire sonda", 2],
            ["E10", "Pressione impianto bassa", "Menu di servizio → Menu diagnostica", "Pressione < 0,5 bar; soluzione: rabboccare e cercare perdite", 2]
          ]
        }
      ],
      "alpha-innotec": [
        {
          "models": [
            "Alpha Innotec HWM 25",
            "Alpha Innotec HWM 30",
            "Alpha Innotec HWM 35"
          ],
          "manual": "tools/pdf_cache/alpha-innotec_catalog.pdf",
          "rows": [
            ["E01", "Mancata accensione", "Menu di servizio → Menu diagnostica", "Mancanza di gas o elettrodo; soluzione: verificare gas, pulire elettrodi, reset", 3],
            ["E03", "Errore pressostato fumi", "Menu di servizio → Menu diagnostica", "Ventilatore o pressostato fumi; soluzione: controllare ventilatore e tubetto", 3],
            ["E06", "Anomalia sonda mandata", "Menu di servizio → Menu diagnostica", "NTC mandata fuori range; soluzione: misurare e sostituire sonda", 2],
            ["E10", "Pressione impianto bassa", "Menu di servizio → Menu diagnostica", "Pressione < 0,5 bar; soluzione: rabboccare e cercare perdite", 2],
            ["E11", "Sonda ACS aperta", "Menu di servizio → Menu diagnostica", "NTC ACS interrotta; soluzione: controllare connettore, sostituire sonda", 2]
          ]
        }
      ],
      "atlantic": [
        {
          "models": [
            "Atlantic Calore VL 25 kW",
            "Atlantic Calore VL 30 kW",
            "Atlantic Calore VL 35 kW",
            "Atlantic Aardi 25 kW"
          ],
          "manual": "tools/pdf_cache/atlantic_catalog.pdf",
          "rows": [
            ["E01", "Mancata accensione", "Menu di servizio → Menu diagnostica", "Mancanza di gas o elettrodo; soluzione: verificare gas, pulire elettrodi, reset", 3],
            ["E02", "Errore termostato sicurezza", "Menu di servizio → Menu diagnostica", "Circolazione assente o valvole chiuse; soluzione: aprire valvole, controllare circolatore", 3],
            ["E03", "Errore pressostato fumi", "Menu di servizio → Menu diagnostica", "Ventilatore o pressostato fumi; soluzione: verificare ventilatore e tubetto", 3],
            ["E06", "Anomalia sonda mandata", "Menu di servizio → Menu diagnostica", "NTC mandata fuori range; soluzione: misurare e sostituire sonda", 2],
            ["E10", "Pressione impianto bassa", "Menu di servizio → Menu diagnostica", "Pressione < 0,5 bar; soluzione: rabboccare e cercare perdite", 2]
          ]
        }
      ]
    },
    guasti: guasti,
    normative: normative,
    versioni: versioni,
    slug: slug,
    disclaimer: "I codici errore provengono dalla documentazione tecnica pubblica dei costruttori e vanno sempre verificati sul manuale dello specifico modello prima dell'intervento. Gli interventi su apparecchi a gas devono essere eseguiti da personale abilitato ai sensi del DM 37/08."
  };
})();