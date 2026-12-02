// Stempeluhr – Offline-Cache. Bei Updates CACHE-Version hochzählen.
const CACHE = 'stempeluhr-v5';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];

// Beim Installieren am HTTP-Cache vorbei frisch vom Server laden.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Seite: zuerst frisch vom Server (höchstens 3 s warten), sonst die gespeicherte Version.
//   -> ein Update ist beim nächsten Öffnen da, offline läuft die App trotzdem.
// Icons & Co.: sofort aus dem Cache, im Hintergrund aktualisieren.
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const page = req.mode === 'navigate' || /\/$|\.html$/.test(url.pathname);
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(req, { ignoreSearch: true }) ||
                   (req.mode === 'navigate' ? await cache.match('./index.html') : undefined);
    const fresh = fetch(url.href, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
      if (res && res.ok && !res.redirected) cache.put(req, res.clone());
      return res;
    });
    if (page) {
      const timeout = new Promise(r => setTimeout(() => r(null), 3000));
      const res = await Promise.race([fresh.catch(() => null), timeout]);
      return (res && res.ok && !res.redirected) ? res : (cached || fresh);
    }
    fresh.catch(() => {});
    return cached || fresh;
  }));
});
