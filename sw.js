// Offline support: network first so updates show at once, cached copy when there is no signal.
const CACHE = 'guides-v7';
const CORE = ['./', './meals.js', './road-to-85/', './lean-and-strong/', './shop-and-prep/', './sushka-95/', './road-to-85/manifest.webmanifest', './lean-and-strong/manifest.webmanifest', './road-to-85/icon-192.png', './lean-and-strong/icon-192.png', './sushka-95/manifest.webmanifest', './sushka-95/icon-192.png'];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

function keep(req, res) {
  if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
  return res;
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => keep(req, res)).catch(() => caches.match(req, { ignoreSearch: true })));
  } else if (FONT_HOSTS.includes(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => keep(req, res))));
  }
});
