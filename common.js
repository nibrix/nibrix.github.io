// أجزاء مشتركة بين الصفحة الرئيسية وصفحات المنتجات: القايمة اللي فوق، الفوتر، زرار الواتساب، الرجوع لفوق، الحركة، Umami
(function () {
  var D = window.SITE_DATA || { site: {}, categories: [], programs: [] };
  var isPreview = /[?&]preview=1/.test(location.search);
  if (isPreview) {
    try { var dr = localStorage.getItem("site_draft"); if (dr) D = JSON.parse(dr); } catch (e) {}
  }
  var S = D.site || {};

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function ev(name, product, extra) {
    return ' data-umami-event="' + esc(name) + '"' + (product ? ' data-umami-event-product="' + esc(product) + '"' : "") +
      (extra ? ' data-umami-event-file="' + esc(extra) + '"' : "");
  }
  function waLink(msg) {
    var n = String(S.whatsapp || "").replace(/\D/g, "");
    if (!n) return "";
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(msg || S.whatsappMessage || "");
  }
  function plink(p) { return "product.html?id=" + encodeURIComponent(p.id) + (isPreview ? "&preview=1" : ""); }

  var ICON = {
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4V14h2.8v8h3.3Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h0"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 2h-3.3v13.3a2.8 2.8 0 1 1-2-2.7V9.2a6.1 6.1 0 1 0 5.3 6V8.6a7.6 7.6 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.7Z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z"/></svg>',
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="m6 14 6-6 6 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/></svg>'
  };
  var SOCIAL = [["facebook", "فيسبوك"], ["instagram", "إنستجرام"], ["tiktok", "تيك توك"], ["youtube", "يوتيوب"]];

  function socials() {
    var so = S.socials || {};
    var out = SOCIAL.filter(function (x) { return so[x[0]]; }).map(function (x) {
      return '<a class="soc" href="' + esc(so[x[0]]) + '" target="_blank" rel="noopener" aria-label="' + x[1] + '"' + ev("سوشيال", x[1]) + ">" + ICON[x[0]] + "</a>";
    }).join("");
    return out ? '<div class="socs">' + out + "</div>" : "";
  }

  // home = true في الصفحة الرئيسية (الروابط تبقى #products بدل /#products)
  function nav(home) {
    var pre = home ? "" : "/";
    var links = '<a href="' + pre + '#products">' + esc(S.productsTitle || "منتجاتنا") + "</a>" +
      ((S.services || []).length ? '<a href="' + pre + '#services">' + esc(S.servicesTitle || "خدماتنا") + "</a>" : "") +
      '<a href="about.html">من نحن</a><a href="' + (home ? "#contact" : "contact.html") + '">تواصل</a>';
    return '<header class="nav" id="siteNav"><div class="wrap"><a class="brand" href="' + (home ? "#top" : "/") + '">' +
      (S.logo ? '<img src="' + esc(S.logo) + '" alt="">' : '<span class="dot">' + esc((S.name || "N").charAt(0)) + "</span>") +
      "<span>" + esc(S.name || "Nibrix") + (S.nameAr ? ' <small class="en">' + esc(S.nameAr) + "</small>" : "") + "</span></a>" +
      '<nav class="nlinks" id="navLinks">' + links + "</nav>" +
      '<button class="nburger" id="navBtn" type="button" aria-label="القايمة" aria-expanded="false">' + ICON.menu + "</button></div></header>";
  }

  function footer() {
    var P = (D.programs || []).filter(function (p) { return p.visible !== false; }).slice(0, 6);
    var wa = waLink();
    return '<footer class="rfoot"><div class="wrap"><div class="fcols">' +
      '<div class="fcol fbrand"><a class="brand" href="/">' + (S.logo ? '<img src="' + esc(S.logo) + '" alt="">' : '<span class="dot">N</span>') +
      "<span>" + esc(S.name || "Nibrix") + (S.nameAr ? ' <small class="en">' + esc(S.nameAr) + "</small>" : "") + "</span></a>" +
      "<p>" + esc(S.tagline || "") + "</p>" + socials() + "</div>" +
      '<div class="fcol"><h4>' + esc(S.productsTitle || "منتجاتنا") + "</h4>" + P.map(function (p) { return '<a href="' + plink(p) + '">' + esc(p.name) + "</a>"; }).join("") + "</div>" +
      '<div class="fcol"><h4>الشركة</h4><a href="about.html">من نحن</a><a href="contact.html">اتصل بنا</a><a href="privacy.html">سياسة الخصوصية</a><a href="terms.html">شروط الاستخدام</a></div>' +
      '<div class="fcol"><h4>تواصل</h4>' + (wa ? '<a href="' + wa + '" target="_blank" rel="noopener"' + ev("واتساب", "الفوتر") + ">واتساب</a>" : "") +
      (S.phone ? '<a href="tel:' + esc(S.phone) + '" dir="ltr">' + esc(S.phone) + "</a>" : "") +
      (S.email ? '<a href="mailto:' + esc(S.email) + '" dir="ltr">' + esc(S.email) + "</a>" : "") + "</div>" +
      '</div><div class="fbottom">© ' + new Date().getFullYear() + " " + esc(S.name || "Nibrix") + (S.nameAr ? " | " + esc(S.nameAr) : "") + " — " + esc(S.footer || "كل الحقوق محفوظة") + "</div></div></footer>";
  }

  function floating() {
    var wa = waLink();
    return (wa ? '<a class="fab" target="_blank" rel="noopener" href="' + wa + '" aria-label="واتساب"' + ev("واتساب", "الزرار العائم") + ">" + ICON.wa + "</a>" : "") +
      '<button class="totop" id="toTop" type="button" aria-label="ارجع لفوق">' + ICON.up + "</button>";
  }

  // بعد ما الصفحة تترسم: القايمة في الموبايل، ظل القايمة، زرار الرجوع لفوق، الحركة، Umami
  function after() {
    var btn = document.getElementById("navBtn"), links = document.getElementById("navLinks"), navEl = document.getElementById("siteNav");
    if (btn) {
      btn.addEventListener("click", function () {
        var open = navEl.classList.toggle("open"); btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      links.addEventListener("click", function (e) { if (e.target.closest("a")) { navEl.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });
    }
    var top = document.getElementById("toTop");
    function onScroll() {
      var y = window.scrollY || 0;
      if (navEl) navEl.classList.toggle("scrolled", y > 10);
      if (top) top.classList.toggle("show", y > 700);
    }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    if (top) top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

    var els = document.querySelectorAll(".rv");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduce) { els.forEach(function (el) { el.classList.add("in"); }); }
    else {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
      }, { rootMargin: "0px 0px -8% 0px" });
      els.forEach(function (el) { io.observe(el); });
    }

    var um = String(S.umamiId || "").match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
    if (um && !isPreview && !document.querySelector("script[data-website-id]")) {
      var us = document.createElement("script");
      us.defer = true; us.src = "https://cloud.umami.is/script.js"; us.setAttribute("data-website-id", um[0]);
      document.head.appendChild(us);
    }
  }

  window.NBX = { D: D, S: S, isPreview: isPreview, esc: esc, ev: ev, waLink: waLink, plink: plink, ICON: ICON, nav: nav, footer: footer, floating: floating, after: after };
})();
