const cacheName = 'planvane-6ee17bd95546'
const files = ['./','index.html','app.js','style.css','icon-192.png','icon-512.png','app.webmanifest']
self.addEventListener('install', e => e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil((async()=>{
  for(const name of await caches.keys()) if(name.startsWith('planvane-') && name!==cacheName)await caches.delete(name)
  await self.clients.claim()
})()))
self.addEventListener('fetch', e=>{
  if(e.request.method!=='GET' || !e.request.url.startsWith(self.registration.scope))return
  e.respondWith(caches.open(cacheName).then(async c => (await c.match(e.request,{ignoreSearch:true})) || fetch(e.request)))
})
