// تثبيت نيبركس كتطبيق على الموبايل أو الكمبيوتر + تشغيل الموقع بسرعة لو النت ضعيف
(function () {
  if (/[?&]preview=1/.test(location.search)) return;
  if ("serviceWorker" in navigator && (location.protocol === "https:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(function () {}); });
  }

  var deferred = null;
  var ua = navigator.userAgent || "";
  var isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  function track(n) { try { if (window.umami) window.umami.track(n); } catch (e) {} }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function showLinks() { document.querySelectorAll("[data-install]").forEach(function (a) { a.hidden = false; }); }
  function hideAll() {
    document.querySelectorAll("[data-install]").forEach(function (a) { a.hidden = true; });
    var b = document.getElementById("instBar"); if (b) b.classList.remove("show");
  }

  function iosHelp() {
    var m = document.getElementById("iosHelp");
    if (!m) {
      m = document.createElement("div"); m.id = "iosHelp"; m.className = "ioshelp";
      m.innerHTML = '<div class="box"><h3>ثبّت نيبركس على الآيفون</h3><ol><li>افتح الموقع من <b>Safari</b>.</li><li>دوس زرار <b>المشاركة</b> (المربع اللي طالع منه سهم) تحت.</li><li>اختار <b>إضافة إلى الشاشة الرئيسية</b> <bdi dir="ltr">(Add to Home Screen)</bdi> ودوس <b>إضافة</b>.</li></ol><button class="btn btn-main" type="button">تمام</button></div>';
      m.addEventListener("click", function (e) { if (e.target === m || e.target.closest("button")) m.classList.remove("show"); });
      document.body.appendChild(m);
    }
    m.classList.add("show");
  }

  function install(e) {
    if (e) e.preventDefault();
    if (deferred) {
      deferred.prompt(); track("تثبيت: ظهر الطلب");
      deferred.userChoice.then(function (c) { if (c && c.outcome === "accepted") { track("تثبيت: وافق"); hideAll(); } deferred = null; });
    } else if (isIOS) { iosHelp(); track("تثبيت: شرح آيفون"); }
  }

  function bar() {
    if (standalone || get("nbx_inst_x")) return;
    // يظهر من تاني زيارة عشان ما يضايقش حد أول ما يدخل
    var n = +(get("nbx_visits") || 0);
    if (n < 2) return;
    if (document.getElementById("instBar")) return;
    var b = document.createElement("div"); b.id = "instBar"; b.className = "instbar"; b.setAttribute("role", "dialog");
    b.innerHTML = '<img src="/icon-192.png" alt=""><div class="t"><b>ثبّت نيبركس على موبايلك</b><small>يفتح بضغطة من الشاشة الرئيسية، وأسرع حتى لو النت ضعيف.</small></div>' +
      '<button class="btn btn-main" type="button" data-go>تثبيت</button><button class="x" type="button" aria-label="مش دلوقتي">✕</button>';
    b.addEventListener("click", function (e) {
      if (e.target.closest("[data-go]")) install();
      if (e.target.closest(".x")) { set("nbx_inst_x", "1"); b.classList.remove("show"); }
    });
    document.body.appendChild(b);
    setTimeout(function () { b.classList.add("show"); }, 2500);
  }

  if (!standalone) {
    var day = new Date().toISOString().slice(0, 10);
    if (get("nbx_vday") !== day) { set("nbx_vday", day); set("nbx_visits", String(+(get("nbx_visits") || 0) + 1)); }
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); deferred = e;
    if (!standalone) { showLinks(); bar(); }
  });
  window.addEventListener("appinstalled", function () { track("تثبيت: اتثبت"); hideAll(); });
  document.addEventListener("click", function (e) { var a = e.target.closest("[data-install]"); if (a) install(e); });

  function ready() {
    if (standalone) { document.documentElement.classList.add("is-app"); return; }
    if (isIOS) { showLinks(); bar(); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready); else ready();
  // الروابط بتترسم بعد الصفحة، فلو الطلب جه بدري نظهرها تاني
  window.NBXInstall = { refresh: function () { if (!standalone && (deferred || isIOS)) showLinks(); }, open: install };
})();
