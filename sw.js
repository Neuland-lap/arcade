// Offline spielen: erst das Netz, ohne Netz die gespeicherte Kopie
var NAME='arcade-offline-15';
var DATEIEN=['./','index.html','punkte.html','party.html','phase10.html','kniffel.html','wizard.html','block.html','skyjo.html','vorschlag.html','arcade.css','arcade.js','party.js','kniffel.js','wizard.js','skyjo.js','vorschlag.js','regeln.js','ton.js','wach.js','apple-touch-icon.png','manifest.json','icon-192.png','icon-512.png','sicherung.js','update.js','probier.js','einstellungen.js','slf.html'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(NAME).then(function(c){return c.addAll(DATEIEN.map(function(d){return new Request(d,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('arcade-offline-')===0&&n!==NAME}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(r).then(function(a){if(a.ok){var k=a.clone();e.waitUntil(caches.open(NAME).then(function(c){return c.put(u.origin+u.pathname,k)}))}return a}).catch(function(){return caches.match(u.origin+u.pathname).then(function(a){return a||Response.error()})}));
});
