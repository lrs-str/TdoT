// Speichert das Spiel auf dem Gerät, damit es auch ohne WLAN läuft.
// Nach Änderungen am Spiel die Versionsnummer erhöhen.
const CACHE = 'benteler-v6';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'fonts/press-start-2p.woff2',
  'grafiken/schulhof.png', 'grafiken/klassenzimmer.png', 'grafiken/figuren.png', 'grafiken/objekte.png',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
