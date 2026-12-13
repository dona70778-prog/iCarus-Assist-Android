'use strict';
(() => {
 let state='initial';
 const wording={it:{
 title:'iPhone · installazione e offline', install:'In Safari: Condividi → Aggiungi alla schermata Home → Aggiungi.',
 initial:'Connessione necessaria al primo avvio.', loading:'Preparazione del catalogo offline…',
 ready:'Catalogo pronto anche senza rete.', failed:'Offline non ancora pronto. Riapri iCarus Assist quando sei online.',
 label:'Testo targhetta', caption:'Incolla il testo e analizza il modello.',
 scanner:'Su iPhone puoi copiare il testo della targhetta con Foto e incollarlo qui sotto.'
 },en:{
 title:'iPhone · installation and offline use', install:'In Safari: Share → Add to Home Screen → Add.',
 initial:'Internet access is needed on first launch.', loading:'Preparing the offline catalogue…',
 ready:'The catalogue is ready offline.', failed:'Offline setup is not ready. Reopen iCarus Assist when online.',
 label:'Nameplate text', caption:'Paste the text and identify the model.',
 scanner:'On iPhone, copy the nameplate text in Photos and paste it here.'
 }};
 const help=document.getElementById('iphone-help');
 function render(){
  const m=wording[document.documentElement.lang]||wording.it;
  const set=(e,txt)=>{if(e&&e.textContent!==txt)e.textContent=txt;};
  set(help.querySelector('summary'),m.title);
  set(document.getElementById('iphone-install'),m.install);
  set(document.getElementById('iphone-offline'),m[state]);
  set(document.getElementById('scanStatus'),m.scanner);
  const a=document.querySelector('.home-tools a[href="#/scanner"]');
  if(a){set(a.querySelector('strong'),m.label);set(a.querySelector('small'),m.caption);}
 }
 function update(value){state=value;render();}
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 window.addEventListener('hashchange',()=>setTimeout(render,0));
 render();
 if(!('serviceWorker' in navigator))return;
 update('loading');
 navigator.serviceWorker.register('./sw.js').then(reg=>{
  if(reg.active)update('ready');
  function watch(w){if(w)w.addEventListener('statechange',()=>{
   if(w.state==='activated')update('ready');
   if(w.state==='redundant'&&!reg.active)update('failed');
  });}
  watch(reg.installing);reg.addEventListener('updatefound',()=>watch(reg.installing));
  return navigator.serviceWorker.ready;
 }).then(()=>update('ready')).catch(()=>update('failed'));
})();
