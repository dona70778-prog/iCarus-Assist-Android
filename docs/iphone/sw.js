'use strict';
const prefix='icarus-assist-iphone-';
const cacheName=prefix+'95dda711d9530c';
const files=["./", "./assets/brand-logos/aermec.svg", "./assets/brand-logos/alpha-innotec.svg", "./assets/brand-logos/ar-therm.svg", "./assets/brand-logos/ariston.svg", "./assets/brand-logos/atlantic.svg", "./assets/brand-logos/baltur.png", "./assets/brand-logos/baxi.svg", "./assets/brand-logos/beretta.png", "./assets/brand-logos/biasi.png", "./assets/brand-logos/bongioanni.png", "./assets/brand-logos/bosch.svg", "./assets/brand-logos/buderus.svg", "./assets/brand-logos/chaffoteaux.png", "./assets/brand-logos/cointra.jpg", "./assets/brand-logos/cosmogas.png", "./assets/brand-logos/daikin.svg", "./assets/brand-logos/de-dietrich.png", "./assets/brand-logos/elco.png", "./assets/brand-logos/elm-leblanc.svg", "./assets/brand-logos/emmeti.png", "./assets/brand-logos/ferroli.svg", "./assets/brand-logos/fondital.svg", "./assets/brand-logos/geminox.png", "./assets/brand-logos/haier.svg", "./assets/brand-logos/hermann-saunier-duval.png", "./assets/brand-logos/immergas.svg", "./assets/brand-logos/italtherm.png", "./assets/brand-logos/junkers.svg", "./assets/brand-logos/lamborghini.png", "./assets/brand-logos/mitsubishi-electric.svg", "./assets/brand-logos/navien.svg", "./assets/brand-logos/nibe.svg", "./assets/brand-logos/olimpia-splendid.svg", "./assets/brand-logos/pacific.svg", "./assets/brand-logos/panasonic.svg", "./assets/brand-logos/radiant.svg", "./assets/brand-logos/remeha.png", "./assets/brand-logos/riello.png", "./assets/brand-logos/rinnai.svg", "./assets/brand-logos/robur.svg", "./assets/brand-logos/saunier-duval.png", "./assets/brand-logos/savio.png", "./assets/brand-logos/sime.svg", "./assets/brand-logos/sylber.jpg", "./assets/brand-logos/tesy.svg", "./assets/brand-logos/thermital.png", "./assets/brand-logos/unical.svg", "./assets/brand-logos/vaillant.svg", "./assets/brand-logos/viessmann.svg", "./assets/brand-logos/westen.png", "./assets/brand-logos/wolf.png", "./assets/icarus-brand.png", "./assets/logo.png", "./css/style.css", "./icon-192.png", "./icon-512.png", "./index.html", "./js/analyzer.js", "./js/app.js", "./js/catalogue-language.js", "./js/data.js", "./js/extra-data.js", "./js/language.js", "./manifest.webmanifest", "./touch.png", "./web.css", "./web.js"];
const allowed=new Set(files.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 try{await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})));}
 catch(error){await caches.delete(cacheName);throw error;}
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!allowed.has(event.request.url))return;
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName);
  return await cache.match(event.request)||fetch(event.request);
 })());
});
