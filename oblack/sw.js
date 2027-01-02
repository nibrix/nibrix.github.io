/* © 2027 نيبركس Nibrix، كل الحقوق محفوظة. TERMS.txt */
/* غيّر رقم النسخة مع كل تحديث */
const PREFIX = 'oblack-', CACHE = PREFIX + '0.10.0';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'nacl.js', 'solo.js', 'LICENSES.txt', 'TERMS.txt', 'ios.html', 'img/table-free.webp', 'img/table-busy.webp', 'img/leaf.webp', 'img/cup.webp', 'img/chair.webp', 'img/coins.webp', 'qr-lib.js', 'm.html', 'm.css', 'm.js', 'm-lib.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'fonts/readex-pro-arabic-wght-normal.woff2', 'fonts/readex-pro-latin-wght-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
/* بيمسح كاش البرنامج ده بس، من غير ما يلمس باقي برامج نيبركس على نفس الدومين */
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(PREFIX) && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'go') self.skipWaiting(); });
/* لو برنامج تاني على نفس الدومين مسح ملفاتنا، بنرجّعها أول ما النت يكون موجود */
let healing = null;
const heal = () => healing = healing || caches.open(CACHE).then(c => c.addAll(FILES)).catch(() => {}).then(() => { healing = null; });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => { if (r) return r; if (e.request.mode === 'navigate') e.waitUntil(heal()); return fetch(e.request); }));
});
