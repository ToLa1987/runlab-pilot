const scope = new URL(self.registration.scope);
const cachePrefix = 'fitness-lab-neuaufbau:' + scope.href + ':';
const cacheName = cachePrefix + '07';
const shell = ['index.html','exercises.js','run-tracker.js','route-map.js','run-catalog.js','history-import.js',
  'manifest.webmanifest','tvk-wappen.png','icon-180.png','icon-192.png','icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(shell.map(file => new Request(new URL(file,scope),{cache:'reload'})))));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key!==cacheName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if(event.data==='activate-fitness-lab-update')event.waitUntil(self.skipWaiting());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if(request.method!=='GET')return;
  const url = new URL(request.url);
  if(url.origin!==scope.origin || !url.pathname.startsWith(scope.pathname))return;
  const relative = url.pathname.slice(scope.pathname.length);
  const filename = request.mode==='navigate' && (relative==='' || relative==='index.html')
    ? 'index.html' : relative;
  if(!shell.includes(filename))return;
  event.respondWith(caches.open(cacheName).then(async cache =>
    (await cache.match(new URL(filename,scope))) || fetch(request)));
});
