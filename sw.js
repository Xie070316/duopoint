// Only public game assets are cached. Seat tokens and POST responses stay out.
const base=new URL(self.registration.scope)
const prefix='duopoint:'+base.pathname+':'
const version=prefix+'7756c061b681'
const paths=['./','./icon.svg','./manifest.webmanifest'].map(path=>new URL(path,base).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(paths)
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==version)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,path=new URL(req.url)
 if(req.method!=='GET'||path.origin!==location.origin)return
 if(req.mode==='navigate'&&(path.pathname===base.pathname||path.pathname===base.pathname+'index.html')){
  event.respondWith(fetch(req).catch(()=>caches.match(paths[0],{cacheName:version})))
 }else if(paths.includes(path.href))event.respondWith(caches.match(path.href,{cacheName:version}).then(r=>r||fetch(req)))
})
