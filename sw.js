/* MI PHONE STORE PWA: cachea la interfaz; no guarda datos comerciales ni credenciales. */
const CACHE_NAME = 'mi-phone-store-pwa-v2-shell';
const SHELL = ['./','./index.html','./manifest.webmanifest',
 './icons/icon-192.png','./icons/icon-512.png','./icons/icon-512-maskable.png'];
self.addEventListener('install', event => {
 event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
 event.waitUntil(caches.keys().then(keys => Promise.all(
  keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
 )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
 const req=event.request, url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(/\/(rest\/v1|auth|storage\/v1|functions\/v1)\//.test(url.pathname))return;
 if(req.mode==='navigate'){
  event.respondWith(fetch(req).catch(()=>caches.match('./index.html')));
 }
});
