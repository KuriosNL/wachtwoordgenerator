// Alles lokaal bewaren, zodat de app zonder internet werkt. Een nieuwe versie wordt op de achtergrond opgehaald.
const C="wachtwoord-v4",F=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "overpass-latin-500-normal.woff2", "overpass-latin-700-normal.woff2", "libre-caslon-text-latin-700-normal.woff2", "playwrite-nl-latin-400-normal.woff2", "b612-mono-latin-700-normal.woff2", "familjen-grotesk-latin-500-normal.woff2", "familjen-grotesk-latin-700-normal.woff2"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("wachtwoord-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  const net=caches.open(C).then(c=>fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok)return c.put(e.request,r.clone()).then(()=>r);return r}));
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||net));
});
