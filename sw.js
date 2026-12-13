const NOME="jarvis-v1";
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(NOME).then(function(c){return c.addAll(["./","./index.html"]);}));
  self.skipWaiting();
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==NOME}).map(function(k){return caches.delete(k)}));
  }));
  self.clients.claim();
});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  if(url.origin!==location.origin)return;
  e.respondWith(
    fetch(e.request).then(function(r){
      const copia=r.clone();
      caches.open(NOME).then(function(c){c.put(e.request,copia);});
      return r;
    }).catch(function(){
      return caches.match(e.request).then(function(r){return r||caches.match("./index.html");});
    })
  );
});
