/* Flight mode: keeps a copy of the app on the phone. Bump the name to force a refresh. */
const CACHE = 'wallet-4.0.0';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-512.png', 'intro.mp4?4'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => /^(glod|wallet)-/.test(n) && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
/* Network first, so a new deploy shows up. Cache when there is no network.
   The film has a version in its address and comes from the cache at once. */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const net = () => fetch(e.request).then(r => {
    if (r.status === 200) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  });
  if (/\.mp4\?/.test(e.request.url)) { e.respondWith(caches.match(e.request).then(r => r || net())); return; }
  e.respondWith(net().catch(() => caches.match(e.request, { ignoreSearch: true })
    .then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
