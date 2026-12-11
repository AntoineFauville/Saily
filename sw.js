/* Saily service worker: cache the app so it works offline on a phone.
   Strategy: serve from cache immediately, refresh the cache in the background (stale-while-revalidate).
   Bump VERSION when you publish changes so old caches are cleared. */
const VERSION = 'saily-v4';
const CORE = [
  './', 'index.html', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'css/style.css',
  'js/core.js', 'js/gate.js', 'js/figs.js',
  'js/content/01-basics.js', 'js/content/02-ropes-anchoring.js', 'js/content/03-safety-radio.js',
  'js/content/04-rules-lights.js', 'js/content/05-buoyage.js', 'js/content/06-navigation.js',
  'js/content/07-tides.js', 'js/content/08-weather.js', 'js/content/09-passage-world.js',
  'js/questions.js', 'js/trainers/chart.js', 'js/trainers/lights.js', 'js/trainers/buoys.js', 'js/trainers/giveway.js',
  'js/trainers/sounds.js', 'js/trainers/radio.js', 'js/trainers/weather.js', 'js/trainers/tides.js', 'js/trainers/cts.js',
  'js/trainers/knots.js', 'js/trainers/sail.js', 'js/app.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.open(VERSION).then((cache) =>
      cache.match(req, { ignoreSearch: true }).then((cached) => {
        const network = fetch(req).then((res) => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => cached);
        return cached || network;
      })
    )
  );
});
