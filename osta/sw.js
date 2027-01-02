/*! © 2026 Nibrix (nibrix.net) — الأسطى | Osta. All rights reserved. Unauthorized copying, modification, redistribution or reverse-engineering is prohibited. */
/* Osta service worker. Bump VERSION on every release so phones get the update. */
const VERSION = 'osta-2.31.0';
const FILES = ['./', './index.html', './css/app.css', './js/config.js', './js/engine.js', './js/data.js', './js/hisn.js', './js/native.js', './js/app.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './privacy.html', './terms.html'];
// install: always fetch fresh files (bypass the browser HTTP cache). The new version WAITS until the user taps «تحديث الآن»
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // catalog and owner panel always come from the network
  if (/catalog\.json$|version\.json$|owner\.html$|owner\.(js|css)$|\/catalogs\//.test(u.pathname)) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).catch(() => caches.match('./index.html'))));
});
