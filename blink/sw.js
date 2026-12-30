// غمّضة | Blink — Service Worker بسيط: بيخلي اللعبة تتثبت على الشاشة الرئيسية
// وبيجيب أحدث نسخة من النت الأول، ولو النت فصل بيفتح آخر نسخة متخزنة.
const CACHE = "blink-v5.3.1";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./privacy.html", "./vendor/three.module.js", "./sounds/breath_in.mp3", "./sounds/breath_in_h.mp3", "./sounds/breath_out.mp3", "./sounds/breath_out_h.mp3", "./sounds/mstep.mp3", "./sounds/rain.mp3", "./sounds/roar_c.mp3", "./sounds/roar_m.mp3", "./sounds/scream_f.mp3", "./sounds/scream_nurse.mp3", "./sounds/thunder1.mp3", "./sounds/thunder2.mp3", "./sounds/whisper1.mp3", "./sounds/whisper2.mp3"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
