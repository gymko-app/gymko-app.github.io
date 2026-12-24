/* Gymko web: tutto in cache alla prima apertura, poi funziona senza rete. Versione e elenco li scrive mk.py */
var V='gymko-1a15da9562',F=["./", "exdb.js", "exfig.js", "fdb_usav.js", "fdb_usda_fndds.js", "fdb_usda_sr.js", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png", "manifest.webmanifest", "variant.js", "zxing.min.js"];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(F.map(function(f){return new Request(f,{cache:'reload'})}))}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V&&/^(meso4|gymko)-/.test(x)}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('message',function(e){if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(V).then(function(c){return c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})}).then(function(m){return m||fetch(r)}))});
