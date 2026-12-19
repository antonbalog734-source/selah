const nameOfCache='selah-3.0.1',root=new URL('./',self.location.href).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(nameOfCache);
 await store.addAll(['./','./data.js','./hero.webp','./app.webmanifest','./192.png','./512.png','./180.png'].map(x=>new Request(new URL(x,root),{cache:'reload'})));
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('selah-')&&key!==nameOfCache)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 let req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||!req.url.startsWith(root))return
 event.respondWith((async()=>{
 let cache=await caches.open(nameOfCache);
 let key=[root,root+'index.html'].includes(u.origin+u.pathname)?root:req
 return (await cache.match(key))||fetch(req)
 })())
})
