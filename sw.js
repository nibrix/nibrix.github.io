// Service Worker لموقع نيبركس: بيخلي الموقع يفتح بسرعة ويشتغل لو النت ضعيف أو قاطع.
// مهم: بيتعامل مع صفحات الموقع الرئيسية بس. فولدرات الألعاب والبرامج (blink/ و osta/ ...) ولوحة التحكم ما بيلمسهاش خالص،
// وكل لعبة ليها الـ Service Worker بتاعها.
var VER = "nbx-v2";
var CORE = ["/", "index.html", "offline.html", "style.css", "pages.css", "common.js", "site.js", "favicon.svg", "icon-192.png", "icon-512.png", "manifest.webmanifest", "pwa.js"];
// الملفات دي بتتغيّر من لوحة التحكم، فلازم دايماً نجيب أحدث نسخة من النت (والنسخة المحفوظة للطوارئ بس)
// عشان أي تحديث ترفعه يظهر على طول: كل ملفات الموقع (الصفحات و JS و CSS) من النت الأول، والمحفوظ بس لو مفيش نت
var FRESH = /\.(js|css|html|xml|webmanifest)$|\/$/;
var NEVER = /\/(admin\.html|admin\.js|owner\.js|sw\.js|ads\.txt|google[\w]*\.html)$/;

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VER).then(function (c) {
    return Promise.all(CORE.map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("nbx-") === 0 && k !== VER; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// لو الكاش اتمسح (ساعات لعبة تانية بتمسحه) نرجّع الملفات الأساسية تاني في الخلفية
function ensureCore() {
  caches.open(VER).then(function (c) {
    return c.match("offline.html").then(function (h) { if (!h) CORE.forEach(function (u) { c.add(u).catch(function () {}); }); });
  }).catch(function () {});
}
var OFFLINE_HTML = '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>مفيش إنترنت | نيبركس</title></head>' +
  '<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0a1222;color:#e8eefb;font-family:Tahoma,sans-serif;text-align:center;padding:20px">' +
  '<div><h1>مفيش إنترنت دلوقتي</h1><p style="color:#9fb0cc">اتأكد إن النت شغّال وجرّب تاني.</p><button onclick="location.reload()" style="padding:10px 22px;border:0;border-radius:12px;background:#34d399;font:inherit;font-weight:700">جرّب تاني</button> <a href="/" style="color:#34d399">الرئيسية</a></div></body></html>';

function mine(url) {
  if (url.origin === self.location.origin) {
    var p = url.pathname;
    if (NEVER.test(p)) return false;
    // ملفات الموقع اللي في الجذر بس، وفولدر images (أيقونات وصور المنتجات)
    return /^\/[^\/]*$/.test(p) || p.indexOf("/images/") === 0;
  }
  return url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
}
function put(req, res) {
  if (res && res.ok && (res.type === "basic" || res.type === "cors")) {
    var copy = res.clone();
    caches.open(VER).then(function (c) { c.put(req, copy); });
  }
  return res;
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (!mine(url)) return; // سيبه للمتصفح عادي
  if (url.search && /[?&]preview=1/.test(url.search)) return;

  if (req.mode === "navigate" || (url.origin === self.location.origin && FRESH.test(url.pathname))) {
    // النت الأول، ولو مفيش نت: النسخة المحفوظة، ولو مفيش: صفحة «مفيش نت»
    if (req.mode === "navigate") ensureCore();
    e.respondWith(fetch(req).then(function (res) { return put(req, res); }).catch(function () {
      return caches.match(req, { ignoreSearch: req.mode === "navigate" && /product|post|guide|changelog|help/.test(url.pathname) }).then(function (r) {
        if (r) return r;
        if (req.mode !== "navigate") return Response.error();
        return caches.match("offline.html").then(function (o) { return o || new Response(OFFLINE_HTML, { headers: { "Content-Type": "text/html; charset=utf-8" } }); });
      });
    }));
    return;
  }
  // باقي الملفات (CSS و JS والصور والخطوط): من المحفوظ على طول، وبنحدّثه في الخلفية
  e.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) { return put(req, res); }).catch(function () { return hit; });
    return hit || net;
  }));
});
