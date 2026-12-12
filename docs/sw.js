const cacheName='planvane-c1f253ca4060'
const core=['./','index.html','app.js','style.css','icon-192.png','icon-512.png','app.webmanifest','horizon.svg','latin.woff2','cyrillic.woff2']
const speech=['speech/worker.js','speech/mic.js'].map(f=>new URL(f,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(cacheName)
  const required=core.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'}))
  await cache.addAll(required)
  // Refresh speech code only for people who already opted in.
  for(const url of speech)if(await caches.match(url))await cache.add(new Request(url,{cache:'reload'})).catch(()=>{})
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith('planvane-')&&name!==cacheName)await caches.delete(name)
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
  e.respondWith((async()=>{
    const c=await caches.open(cacheName)
    const hit=await c.match(e.request,{ignoreSearch:true})
    if(hit)return hit
    const result=await fetch(e.request)
    if(result.ok&&speech.includes(e.request.url))await c.put(e.request,result.clone()).catch(()=>{})
    return result
  })())
})
