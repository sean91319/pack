const version='pack-v2'
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(cache=>cache.addAll(['./','index.html','app.js','style.css','view.svg','icon.png','manifest.webmanifest']))))
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request).catch(()=>caches.open(version).then(cache=>cache.match(e.request))))
})
