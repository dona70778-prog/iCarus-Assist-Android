const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'../assets/carm-assist');
const context={window:{}}; vm.createContext(context);
for(const file of ['extra-data','data','analyzer']) vm.runInContext(fs.readFileSync(path.join(root,'js',file+'.js'),'utf8'),context);
const db=context.window.CARM_ASSIST;
test('catalogo: identificativi unici, modelli e guasti validi',()=>{
 assert.equal(new Set(db.marche.map(m=>m.id)).size,db.marche.length);
 for(const brand of db.marche){
  assert.ok(brand.modelli.length);assert.equal(new Set(brand.modelli.map(m=>m.nome)).size,brand.modelli.length);
  for(const code of brand.codici){assert.ok(code.codice);assert.ok([1,2,3].includes(code.gravita));}
 }
 for(const fault of db.guasti)for(const key of ['sintomo','categoria','diagnosi','soluzione'])assert.ok(fault[key]);
});
test('scanner: seriale non scambiato per modello, potenze basse e alte',()=>{
 const analyze=context.window.CarmAnalyzer.interpreta;
 let r=analyze('Baxi\nMatricola: ABC123456\nModello: Luna 24\n9,5 kW\n1998');
 assert.equal(r.modello,'Luna 24');assert.equal(r.seriale,'ABC123456');assert.equal(r.potenzaKw,'9.5');assert.equal(r.anno,'1998');
 assert.equal(analyze('Buderus\n115 kW').potenzaKw,'115');
});
test('Buderus: aggiornamento modelli e descrizione solo riscaldamento',()=>{
 const b=db.marche.find(m=>m.nome==='Buderus');
 assert.ok(b.modelli.find(m=>m.nome==='Logamax plus GB182i.2-24 KDW H'));
 assert.match(b.modelli.find(m=>m.nome==='Logamax plus GB192i.2-25 W H').note,/Solo riscaldamento/);
});
test('filtro modello: esclude generici e nomi solo parzialmente corrispondenti',()=>{
 const source=fs.readFileSync(path.join(root,'js/app.js'),'utf8');
 const a=source.indexOf('var lista = flatCodici().filter');
 const b=source.indexOf('      var box =',a);
 const entries=[[],['Luna 24'],['Luna 240']].map(modelli=>({marca:{id:'baxi',nome:'Baxi'},codice:{modelli,gravita:3,codice:'E01'}}));
 const keySource=source.match(/function modelloKey\(s\) \{[\s\S]*?\n  \}/)[0];
 const c={flatCodici:()=>entries,marcaId:'baxi',grav:'',modello:'Luna 24',target:'luna24',query:''};
 vm.createContext(c);vm.runInContext(keySource,c);vm.runInContext(source.slice(a,b),c);
 assert.equal(c.lista.length,1);assert.equal(c.lista[0],entries[1]);
 assert.notEqual(c.modelloKey('Genus One+ Net 24'),c.modelloKey('Genus One Net 24'));
});
test('scanner: ONE+ non viene identificata come ONE',()=>{
 const result=context.window.CarmAnalyzer.trovaModello('Genus One+ Net 24',db.marche,'Ariston',1);
 assert.equal(result[0].nome,'Genus One+ Net 24');
});
function bridge(){
 const elements={carmError:{style:{}},carmLoading:{hidden:false},carmCacheBadge:{style:{}}};const events={};const opens=[];
 const c={Uint8Array,atob,setTimeout,clearTimeout,console,pdfjsLib:require(path.join(root,'pdfjs/build/pdf.js')),IntersectionObserver:class {},document:{getElementById:id=>elements[id]},PDFViewerApplication:{initializedPromise:Promise.resolve(),open:async o=>opens.push(o)}};
 c.window=c;vm.createContext(c);
 const source=fs.readFileSync(path.join(root,'pdfjs/web/viewer.js'),'utf8');
 vm.runInContext(source.slice(source.indexOf('/* ================= CARM ASSIST: ponte')),c);
 return {c,events,opens,elements};
}
test('PDF: errore visibile e caricamento chiuso',()=>{
 const b=bridge();b.c.pdfjsBridgeError('Errore di prova');
 assert.equal(b.elements.carmError.textContent,'Errore di prova');
 assert.equal(b.elements.carmLoading.hidden,true);
});
test('PDF: foglio di stile distribuito compatibile e senza import mancanti',()=>{
 const css=fs.readFileSync(path.join(root,'pdfjs/web/viewer.css'),'utf8');
 assert.ok(!css.includes('@import'), 'use bundled release CSS, not unbuilt master CSS');
 assert.ok(css.includes('#toolbarViewer'));
});
test('PDF: range su richiesta, ricomposizione prima della consegna a PDF.js',async()=>{
 const b=bridge(); const messages=[];
 b.c.pdfjsLib=require(path.join(root,'pdfjs/build/pdf.js'));
 b.c.CarmAndroid={postMessage:m=>messages.push(JSON.parse(m))};
 b.c.pdfjsBridgeReady(1000000);
 await new Promise(r=>setImmediate(r));
 const source=b.opens[0];assert.equal(source.disableAutoFetch,true);assert.equal(source.disableStream,true);
 let received;
 source.range.addRangeListener((begin,bytes)=>received={begin,bytes});
 source.range.requestDataRange(100,106);
 assert.equal(messages[0].begin,100);
 b.c.pdfjsBridgeRange(100,106,100,btoa('abc'));assert.equal(received,undefined);
 b.c.pdfjsBridgeRange(100,106,103,btoa('def'));
 assert.equal(received.begin,100);assert.equal(Buffer.from(received.bytes).toString(),'abcdef');source.range.abort();
});

test('PDF: parsing reale con trasporto a blocchi e testo ricercabile',async()=>{
 const b=bridge();b.c.pdfjsLib=require(path.join(root,'pdfjs/build/pdf.js'));
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'];
 const content='BT /F1 12 Tf 20 100 Td (Carm PDF test) Tj ET';
 objects.push('<< /Length '+content.length+' >>\nstream\n'+content+'\nendstream');
 let pdf='%PDF-1.4\n', offsets=[0];
 objects.forEach((o,i)=>{offsets.push(pdf.length);pdf+=(i+1)+' 0 obj\n'+o+'\nendobj\n';});
 pdf+='%'+ ' '.repeat(700000)+'\n';
 const xref=pdf.length;
 pdf+='xref\n0 6\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Root 1 0 R /Size 6 >>\nstartxref\n'+xref+'\n%%EOF';
 const bytes=Buffer.from(pdf);let done;const ready=new Promise(r=>done=r);
 b.c.CarmAndroid={postMessage:message=>{
  const {begin,end}=JSON.parse(message);
  setImmediate(()=>{for(let offset=begin;offset<end;offset+=262144)b.c.pdfjsBridgeRange(begin,end,offset,bytes.subarray(offset,Math.min(end,offset+262144)).toString('base64'));});
 }};
 b.c.PDFViewerApplication.open=async source=>{
  const doc=await b.c.pdfjsLib.getDocument({...source,disableFontFace:true,useSystemFonts:true}).promise;
  assert.equal(doc.numPages,1);
  const text=await (await doc.getPage(1)).getTextContent();
  assert.equal(text.items[0].str,'Carm PDF test');
  await doc.destroy();done();
 };
 b.c.pdfjsBridgeReady(bytes.length);
 let timer;
 try { await Promise.race([ready,new Promise((_,reject)=>timer=setTimeout(()=>reject(Error('PDF parsing timeout')),5000))]); }
 finally { clearTimeout(timer); }
});

