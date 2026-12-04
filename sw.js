const CACHE='patrimoine-v5.5.3';
const ASSETS=['./','./index.html','./styles.css?v=553','./app.js?v=553','./manifest.webmanifest','./assets/seed.json?v=40','./assets/market-prices.json','./assets/market-symbols.json','./assets/icons/icon-192.png','./assets/icons/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
  const url=new URL(event.request.url);
  if(url.pathname.endsWith('/assets/market-prices.json')){
    event.respondWith(fetch(event.request,{cache:'no-store'}).catch(()=>caches.match('./assets/market-prices.json')));
    return;
  }
  event.respondWith(fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response}).catch(()=>caches.match(event.request).then(response=>response||caches.match('./index.html'))));
});
