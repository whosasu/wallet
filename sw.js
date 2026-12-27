/* Flight mode: keeps a copy of the app on the phone. Bump the name with every release. */
const CACHE = 'wallet-4.3.0';
const FILES = ['./', 'manifest.json', 'icon-180.png', 'icon-512.png', 'intro.mp4?6'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => /^(glod|wallet)-/.test(n) && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

/* The page: the newest one if the network answers within a blink, otherwise the saved one at once.
   Either way the newest is saved for next time, and an open app is told when it is showing an old one. */
async function page(e) {
  const cache = await caches.open(CACHE), saved = await cache.match('./');
  let old = false;
  const net = fetch(e.request.url, { cache: 'no-cache' }).then(async r => {
    if (r.status !== 200) return saved && r.status >= 500 ? saved.clone() : r;
    const next = await r.clone().text(), was = saved ? await saved.clone().text() : next;
    await cache.put('./', r.clone());
    if (old && was !== next) for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage('new');
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  if (!saved) return net;
  return Promise.race([net.catch(() => saved.clone()), new Promise(r => setTimeout(() => { old = true; r(saved.clone()); }, 300))]);
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') { e.respondWith(page(e)); return; }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
