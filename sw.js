/* 網路優先：有網路永遠拿最新版，離線才用快取。只處理本站檔案，不碰 YouTube */
var C='ktv-v1',F=['./','icon-180.png','icon-192.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('ktv-')===0&&n!==C;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
 var q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith(fetch(q).then(function(r){if(r.ok){var k=r.clone();e.waitUntil(caches.open(C).then(function(c){return c.put(q,k);}));}return r;})
  .catch(function(){return caches.match(q).then(function(m){return m||(q.mode==='navigate'?caches.match('./'):Response.error());});}));
});
