const C = 'formsache-e2c8b35ad2', F = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('formsache-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(caches.open(C).then(async c => {
      const net = fetch(r).then(x => { if (x.ok) c.put('index.html', x.clone()); return x; });
      const old = await c.match('index.html'); if (!old) return net;
      net.catch(() => {}); return Promise.race([net.then(x => x.ok ? x : old).catch(() => old), new Promise(s => setTimeout(() => s(old), 2500))]);
    }));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(x => x || fetch(r)));
});
