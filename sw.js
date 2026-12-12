/* Kodybara – service worker.
   Uloží súbory aplikácie v zariadení, aby fungovala aj bez internetu.
   Nová verzia aplikácie sa stiahne na pozadí a použije sa pri ďalšom otvorení. */
const VER='15e999a6f339';
const APP='zzv-app-'+VER;
const FILES=["./", "index.html", "manifest.webmanifest", "data/vykony.json", "icons/apple-touch-icon.png", "icons/favicon-64.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/kodybara-logo.png", "icons/kodybara-mark.png", "fonts/pjs-latin-ext-400.woff2", "fonts/pjs-latin-ext-500.woff2", "fonts/pjs-latin-ext-600.woff2", "fonts/pjs-latin-ext-700.woff2", "fonts/pjs-latin-ext-800.woff2", "fonts/pjs-latin-400.woff2", "fonts/pjs-latin-500.woff2", "fonts/pjs-latin-600.woff2", "fonts/pjs-latin-700.woff2", "fonts/pjs-latin-800.woff2"];
const BASE=new URL('./',self.location).pathname;
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(APP).then(c=>c.addAll(FILES.map(f=>new Request(new URL(f,self.location),{cache:'reload'})))));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('zzv-app-')&&k!==APP).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('message',e=>{if(e.data&&e.data.t==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 /* zoznam výkonov a oznam o aktualizácii idú vždy zo siete, aplikácia si ich ukladá sama */
 if(u.origin!==self.location.origin||!u.pathname.startsWith(BASE))return;
 if(u.pathname===BASE+'aktualizacia.json'||u.pathname===BASE+'sw.js')return;
 if(r.mode==='navigate'){
  e.respondWith(caches.open(APP).then(c=>c.match(new URL('index.html',self.location))).then(x=>x||fetch(r)));return;
 }
 e.respondWith(caches.open(APP).then(c=>c.match(r,{ignoreSearch:true})).then(x=>x||fetch(r)));
});
