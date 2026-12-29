// أجزاء مشتركة بين الصفحة الرئيسية وصفحات المنتجات: القايمة اللي فوق، الفوتر، زرار الواتساب، الرجوع لفوق، الحركة، Umami
(function () {
  var D = window.SITE_DATA || { site: {}, categories: [], programs: [] };
  var isPreview = /[?&]preview=1/.test(location.search);
  if (isPreview) {
    try { var dr = localStorage.getItem("site_draft"); if (dr) D = JSON.parse(dr); } catch (e) {}
  }
  var S = D.site || {};
  // مقالات المدونة في ملف لوحده (posts.js) عشان ملف المنتجات ما يتلمسش
  var POSTS = window.SITE_POSTS || [];
  if (isPreview) {
    try { var pd = localStorage.getItem("posts_draft"); if (pd) POSTS = JSON.parse(pd); } catch (e) {}
  }
  // شروحات مركز المساعدة في ملف لوحده (help.js)
  var HELP = window.SITE_HELP || [];
  if (isPreview) {
    try { var hd = localStorage.getItem("help_draft"); if (hd) HELP = JSON.parse(hd); } catch (e) {}
  }
  HELP = (HELP || []).filter(function (g) { return g && g.slug && g.title && g.published !== false; });
  POSTS = (POSTS || []).filter(function (p) { return p && p.slug && p.title && p.published !== false; })
    .sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); });

  // سجل التحديثات (صفحة «الجديد») — جوه data.js في updates
  var UPD = (D.updates || []).filter(function (u) { return u && u.product && u.date; })
    .sort(function (a, b) { return String(b.date).localeCompare(String(a.date)) || String(b.version || "").localeCompare(String(a.version || ""), undefined, { numeric: true }); });
  var KIND = { launch: "منتج جديد", "new": "ميزة جديدة", improve: "تحسينات", fix: "إصلاحات" };

  // تأمين: أي رابط جاي من البيانات لازم يكون http/https أو مسار جوه الموقع أو واتساب/تليفون/إيميل.
  // أي حاجة تانية (زي javascript:) بتتلغي عشان محدش يقدر يحط كود ضار في رابط.
  function safeUrl(u) {
    u = String(u == null ? "" : u).trim();
    if (!u) return "";
    var c = u.replace(/[\u0000-\u0020\u007f-\u009f]/g, "").toLowerCase();
    if (/^(https?:|mailto:|tel:|whatsapp:)/.test(c)) return u;
    if (/^[a-z][a-z0-9+.-]*:/.test(c)) return "#";
    if (c.indexOf("//") === 0) return "https:" + u;
    return u;
  }
  function U(s) { return esc(safeUrl(s)); }
  window.NBXU = U;
  // الألوان كمان: لون صحيح بس (#hex أو اسم لون)، عشان محدش يحط كود CSS في خانة اللون
  window.NBXC = function (v, d) { v = String(v || "").trim(); return /^(#[0-9a-f]{3,8}|[a-z]{3,20}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%deg]+\))$/i.test(v) ? v : (d || "#34d399"); };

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
      return '<a class="soc" href="' + NBXU(so[x[0]]) + '" target="_blank" rel="noopener" aria-label="' + x[1] + '"' + ev("سوشيال", x[1]) + ">" + ICON[x[0]] + "</a>";
    }).join("");
    return out ? '<div class="socs">' + out + "</div>" : "";
  }

  // home = true في الصفحة الرئيسية (الروابط تبقى #products بدل /#products)
  function nav(home) {
    var pre = home ? "" : "/";
    var links = '<a href="' + pre + '#products">' + esc(S.productsTitle || "منتجاتنا") + "</a>" +
      (HELP.length ? '<a href="help.html">المساعدة</a>' : ((S.services || []).length ? '<a href="' + pre + '#services">' + esc(S.servicesTitle || "خدماتنا") + "</a>" : "")) +
      (POSTS.length ? '<a href="blog.html">المدونة</a>' : "") +
      '<a href="pricing.html">الأسعار</a><a href="' + (home ? "#contact" : "contact.html") + '">تواصل</a><a href="#" class="nav-install" data-install hidden>ثبّت التطبيق</a>';
    return '<header class="nav" id="siteNav"><div class="wrap"><a class="brand" href="' + (home ? "#top" : "/") + '">' +
      (S.logo ? '<img src="' + NBXU(S.logo) + '" alt="">' : '<span class="dot">' + esc((S.name || "N").charAt(0)) + "</span>") +
      "<span>" + esc(S.name || "Nibrix") + (S.nameAr ? ' <small class="en">' + esc(S.nameAr) + "</small>" : "") + "</span></a>" +
      '<nav class="nlinks" id="navLinks">' + links + "</nav>" +
      '<button class="nburger" id="navBtn" type="button" aria-label="القايمة" aria-expanded="false">' + ICON.menu + "</button></div></header>";
  }

  function footer() {
    var P = (D.programs || []).filter(function (p) { return p.visible !== false; }).slice(0, 6);
    var wa = waLink();
    return '<footer class="rfoot"><div class="wrap"><div class="fcols">' +
      '<div class="fcol fbrand"><a class="brand" href="/">' + (S.logo ? '<img src="' + NBXU(S.logo) + '" alt="">' : '<span class="dot">N</span>') +
      "<span>" + esc(S.name || "Nibrix") + (S.nameAr ? ' <small class="en">' + esc(S.nameAr) + "</small>" : "") + "</span></a>" +
      "<p>" + esc(S.tagline || "") + "</p>" + socials() + "</div>" +
      '<div class="fcol"><h4>' + esc(S.productsTitle || "منتجاتنا") + "</h4>" + P.map(function (p) { return '<a href="' + plink(p) + '">' + esc(p.name) + "</a>"; }).join("") + "</div>" +
      '<div class="fcol"><h4>الشركة</h4><a href="pricing.html">الأسعار</a><a href="clients.html">عملاؤنا</a><a href="changelog.html">الجديد</a>' + (POSTS.length ? '<a href="blog.html">المدونة</a>' : "") + '<a href="about.html">من نحن</a><a href="contact.html">اتصل بنا</a><a href="privacy.html">سياسة الخصوصية</a><a href="terms.html">شروط الاستخدام</a></div>' +
      '<div class="fcol"><h4>الدعم</h4>' + (HELP.length ? '<a href="help.html">مركز المساعدة</a>' : "") + (wa ? '<a href="' + wa + '" target="_blank" rel="noopener"' + ev("واتساب", "الفوتر") + ">واتساب</a>" : "") +
      (S.phone ? '<a href="tel:' + esc(S.phone) + '" dir="ltr">' + esc(S.phone) + "</a>" : "") +
      (S.email ? '<a href="mailto:' + esc(S.email) + '" dir="ltr">' + esc(S.email) + "</a>" : "") + '<a href="#" data-install hidden>📲 ثبّت نيبركس على موبايلك</a></div>' +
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

    if (window.NBXInstall) window.NBXInstall.refresh();
    // شريط الإعلان (من لوحة التحكم ← بيانات الموقع)
    var at = String(S.announceText || "").trim();
    if (at && !document.getElementById("annBar")) {
      var ak = "nbx_ann_" + at.length + "_" + at.slice(0, 20);
      var hidden = false; try { hidden = localStorage.getItem("nbx_ann") === ak; } catch (e) {}
      if (!hidden) {
        var bar = document.createElement("div"); bar.id = "annBar"; bar.className = "annbar";
        bar.innerHTML = '<div class="wrap"><span>' + esc(at) + "</span>" + (S.announceLink ? '<a href="' + U(S.announceLink) + '">' + esc(S.announceBtn || "اعرف أكتر") + " ←</a>" : "") +
          '<button type="button" aria-label="قفل">✕</button></div>';
        bar.querySelector("button").addEventListener("click", function () { bar.remove(); try { localStorage.setItem("nbx_ann", ak); } catch (e) {} });
        document.body.insertBefore(bar, document.body.firstChild);
      }
    }
    if (window.NBXL) window.NBXL.run();
    var um = String(S.umamiId || "").match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
    if (um && !isPreview && !document.querySelector("script[data-website-id]")) {
      var us = document.createElement("script");
      us.defer = true; us.src = "https://cloud.umami.is/script.js"; us.setAttribute("data-website-id", um[0]);
      document.head.appendChild(us);
    }
  }

  // ---------- تنسيق المقالات (كتابة بسيطة) ----------
  // ## عنوان   ### عنوان صغير   - نقطة   1. خطوة   > اقتباس   **تقيل**   [كلام](رابط)   ![وصف](صورة)   {{product:khoms}}
  function inline(t) {
    t = esc(t);
    t = t.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, txt, url) {
      if (!/^(https?:\/\/|\/|[\w.-]+\.html|#)/i.test(url)) return txt;
      var ext = /^https?:/i.test(url) && !/^https?:\/\/(www\.)?nibrix\.(net|github\.io)(\/|$)/i.test(url);
      return '<a href="' + url + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + txt + "</a>";
    });
    // الكلام الإنجليزي جوه الجمل العربي يتعرض صح (زي System type و 64-bit)
    return t.split(/(<[^>]+>)/).map(function (part) {
      if (part.charAt(0) === "<") return part;
      return part.replace(/[A-Za-z][A-Za-z0-9.+\-]*(?:[ ][A-Za-z0-9][A-Za-z0-9.+\-]*)*|\d+(?:-[A-Za-z]+)+/g, '<bdi dir="ltr">$&</bdi>');
    }).join("");
  }
  function productBox(id) {
    var p = (D.programs || []).filter(function (x) { return x.id === id && x.visible !== false; })[0];
    if (!p) return "";
    return '<a class="post-prod" style="--c:' + NBXC(p.color, "#34d399") + '" href="' + plink(p) + '"' + ev("فتح منتج", p.name, "من المدونة") + ">" +
      '<span class="picon">' + (p.icon ? '<img src="' + NBXU(p.icon) + '" alt="">' : esc(p.name.charAt(0))) + "</span>" +
      "<span><b>" + esc(p.name) + "</b><small>" + esc(p.short || "") + '</small></span><span class="go">اعرف أكتر ←</span></a>';
  }
  function md(src) {
    var lines = String(src || "").replace(/\r/g, "").split("\n"), out = [], para = [], list = null;
    function flushP() { if (para.length) { out.push("<p>" + inline(para.join(" ")) + "</p>"); para = []; } }
    function flushL() { if (list) { out.push("<" + list.t + ">" + list.items.map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</" + list.t + ">"); list = null; } }
    lines.forEach(function (raw) {
      var l = raw.trim(), m2;
      if (!l) { flushP(); flushL(); return; }
      if ((m2 = l.match(/^\{\{product:([\w-]+)\}\}$/))) { flushP(); flushL(); out.push(productBox(m2[1])); return; }
      if ((m2 = l.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) { flushP(); flushL(); out.push('<figure><img src="' + NBXU(m2[2]) + '" alt="' + esc(m2[1]) + '" loading="lazy">' + (m2[1] ? "<figcaption>" + esc(m2[1]) + "</figcaption>" : "") + "</figure>"); return; }
      if ((m2 = l.match(/^(#{2,3})\s+(.+)$/))) { flushP(); flushL(); out.push("<h" + m2[1].length + ">" + inline(m2[2]) + "</h" + m2[1].length + ">"); return; }
      if ((m2 = l.match(/^>\s?(.+)$/))) { flushP(); flushL(); out.push("<blockquote>" + inline(m2[1]) + "</blockquote>"); return; }
      if ((m2 = l.match(/^[-•*]\s+(.+)$/))) { flushP(); if (!list || list.t !== "ul") { flushL(); list = { t: "ul", items: [] }; } list.items.push(m2[1]); return; }
      if ((m2 = l.match(/^\d+[.)]\s+(.+)$/))) { flushP(); if (!list || list.t !== "ol") { flushL(); list = { t: "ol", items: [] }; } list.items.push(m2[1]); return; }
      flushL(); para.push(l);
    });
    flushP(); flushL();
    return out.join("\n");
  }
  function readMins(src) {
    var n = Math.max(1, Math.round(String(src || "").split(/\s+/).length / 180));
    return n === 1 ? "دقيقة قراءة" : n === 2 ? "دقيقتين قراءة" : n + (n <= 10 ? " دقايق قراءة" : " دقيقة قراءة");
  }
  // غلاف أوتوماتيك لو المقال مالوش صورة: لون مختلف لكل مقال + اسم القسم
  var COV = [["#34d399", "#3b82f6"], ["#f59e0b", "#ef4444"], ["#a78bfa", "#3b82f6"], ["#22d3ee", "#10b981"], ["#f472b6", "#8b5cf6"]];
  function genCover(p, big) {
    var h = 0; String(p.slug || "").split("").forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) >>> 0; });
    var c = COV[h % COV.length];
    return '<div class="postc-cov gen" style="--g1:' + c[0] + ";--g2:" + c[1] + '"><span class="gen-k">' + esc(p.category || "مدونة نيبركس") + "</span>" +
      '<svg class="gen-n" viewBox="0 0 120 120" aria-hidden="true"><path d="M32 88 V34 M80 88 V34" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none" opacity=".9"/><path d="M32 34 L80 88" stroke="' + c[0] + '" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M98 12 L100.6 19.4 L108 22 L100.6 24.6 L98 32 L95.4 24.6 L88 22 L95.4 19.4 Z" fill="' + c[0] + '"/></svg></div>';
  }
  function cover(p, big) { return p.cover ? '<div class="postc-cov"><img src="' + NBXU(p.cover) + '" alt="" loading="lazy"></div>' : genCover(p, big); }
  function fmtDate(d) {
    var mo = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    var x = String(d || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    return x ? (+x[3]) + " " + mo[+x[2] - 1] + " " + x[1] : "";
  }
  // ---------- سجل التحديثات ----------
  function updatesFor(pid) { return UPD.filter(function (u) { return u.product === pid; }); }
  function daysAgo(d) {
    var x = String(d || "").match(/^(\d{4})-(\d{2})-(\d{2})/); if (!x) return 9999;
    return Math.floor((Date.now() - new Date(+x[1], +x[2] - 1, +x[3]).getTime()) / 864e5);
  }
  // آخر تحديث للمنتج لو كان في آخر 30 يوم (عشان علامة «تحديث جديد»)
  function freshUpdate(pid) { var u = updatesFor(pid)[0]; return u && daysAgo(u.date) <= 30 ? u : null; }
  function freshTag(p) {
    var u = freshUpdate(p.id); if (!u) return "";
    return '<span class="tag upd-new" title="' + esc(fmtDate(u.date)) + '">' + (u.kind === "launch" ? "جديد" : "تحديث جديد") + "</span>";
  }
  function updLink(pid) { return "changelog.html" + (pid ? "?p=" + encodeURIComponent(pid) : "") + (isPreview ? (pid ? "&" : "?") + "preview=1" : ""); }
  function updItem(u, withProduct) {
    var p = (D.programs || []).filter(function (x) { return x.id === u.product; })[0] || { id: u.product, name: u.product };
    var notes = String(u.notes || "").split("\n").map(function (x) { return x.replace(/^[-•*]\s*/, "").trim(); }).filter(Boolean);
    var k = KIND[u.kind] ? u.kind : "improve";
    return '<article class="upd glass rv" style="--c:' + NBXC(p.color, "#34d399") + '" id="u-' + esc(u.id || "") + '">' +
      '<div class="upd-h">' + (withProduct ? '<a class="upd-p" href="' + plink(p) + '"><span class="picon">' + (p.icon ? '<img src="' + NBXU(p.icon) + '" alt="">' : esc(String(p.name).charAt(0))) + "</span><b>" + esc(p.name) + "</b></a>" : "") +
      (u.version ? '<span class="upd-v" dir="ltr">v' + esc(String(u.version).replace(/^v/i, "")) + "</span>" : "") +
      '<span class="upd-k k-' + k + '">' + KIND[k] + '</span><time datetime="' + esc(u.date) + '">' + fmtDate(u.date) + "</time></div>" +
      (u.title ? "<h3>" + esc(u.title) + "</h3>" : "") +
      (notes.length ? '<ul class="upd-n">' + notes.map(function (n) { return "<li>" + inline(n) + "</li>"; }).join("") + "</ul>" : "") + "</article>";
  }

  // ---------- الباقات والأسعار ----------
  function plansHtml(p, opts) {
    opts = opts || {};
    var plans = (p.plans || []).filter(function (x) { return x && x.name; });
    var ask = waLink("السلام عليكم، عايز أعرف سعر " + p.name + (p.nameEn ? " (" + p.nameEn + ")" : ""));
    if (!plans.length) {
      return '<div class="plan plan-ask glass" style="--c:' + NBXC(p.color, "#34d399") + '"><b>' + esc(p.price && !/تواصل/.test(p.price) ? p.price : "السعر عند الطلب") + "</b>" +
        "<p>" + (/مجان/.test(p.price || "") ? "متاح مجاناً. جرّبه دلوقتي." : "كلّمنا على واتساب ونبعتلك السعر والعروض المتاحة.") + "</p>" +
        (/مجان/.test(p.price || "") ? '<a class="btn btn-main" href="' + plink(p) + '">جرّبه دلوقتي</a>' : (ask ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + ask + '"' + ev("طلب سعر", p.name) + ">اطلب السعر</a>" : "")) + "</div>";
    }
    return plans.map(function (pl) {
      var feats = String(pl.features || "").split("\n").map(function (x) { return x.trim(); }).filter(Boolean);
      var buy = waLink("السلام عليكم، عايز أطلب " + p.name + " — باقة " + pl.name + (pl.price ? " (" + pl.price + (pl.period ? " " + pl.period : "") + ")" : ""));
      return '<div class="plan glass' + (pl.badge ? " plan-hot" : "") + '" style="--c:' + NBXC(p.color, "#34d399") + '">' + (pl.badge ? '<span class="plan-badge">' + esc(pl.badge) + "</span>" : "") +
        '<h4>' + esc(pl.name) + '</h4><div class="plan-price"><b>' + esc(pl.price || "—") + "</b>" + (pl.period ? "<span>" + esc(pl.period) + "</span>" : "") + "</div>" +
        (feats.length ? '<ul class="plan-f">' + feats.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" : "") +
        (buy ? '<a class="btn ' + (pl.badge ? "btn-main" : "btn-ghost") + '" target="_blank" rel="noopener" href="' + buy + '"' + ev("طلب باقة", p.name, pl.name) + ">اطلب الباقة دي</a>" : "") + "</div>";
    }).join("");
  }
  // ---------- العملاء ----------
  function nrm(t) {
    return String(t || "").trim().toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ");
  }
  function prodMatch(c, p) {
    var v = nrm(c.product);
    return !!v && (v === nrm(p.id) || v === nrm(p.name) || v === nrm(p.nameEn));
  }
  function clients() { return (S.clients || []).filter(function (c) { return c && c.name; }); }
  function clientsFor(p) { return clients().filter(function (c) { return prodMatch(c, p); }); }
  function clientLogo(c) {
    return '<span class="clogo">' + (c.logo ? '<img src="' + NBXU(c.logo) + '" alt="' + esc(c.name) + '" loading="lazy">' : "<b>" + esc(String(c.name).trim().charAt(0)) + "</b>") + "</span>";
  }
  function guideLink(g) { return "guide.html?slug=" + encodeURIComponent(g.slug) + (isPreview ? "&preview=1" : ""); }
  function guidesFor(pid) {
    return HELP.filter(function (g) { var ps = g.products || []; return pid ? ps.indexOf(pid) > -1 : !ps.length; });
  }
  function postLink(p) { return "post.html?slug=" + encodeURIComponent(p.slug) + (isPreview ? "&preview=1" : ""); }
  function postCard(p) {
    return '<a class="glass postc rv" href="' + postLink(p) + '"' + ev("فتح مقال", p.title) + ">" +
      cover(p) +
      '<div class="postc-b">' + (p.category ? '<span class="postc-k">' + esc(p.category) + "</span>" : "") + "<h3>" + esc(p.title) + "</h3>" +
      "<p>" + esc(p.excerpt || "") + "</p>" + '<span class="postc-m">' + fmtDate(p.date) + " · " + readMins(p.body) + "</span></div></a>";
  }

  window.NBX = { D: D, S: S, UPD: UPD, KIND: KIND, updatesFor: updatesFor, freshUpdate: freshUpdate, freshTag: freshTag, updLink: updLink, updItem: updItem, daysAgo: daysAgo, plansHtml: plansHtml, clients: clients, clientsFor: clientsFor, clientLogo: clientLogo, prodMatch: prodMatch, POSTS: POSTS, HELP: HELP, guideLink: guideLink, guidesFor: guidesFor, cover: cover, md: md, readMins: readMins, fmtDate: fmtDate, postLink: postLink, postCard: postCard, isPreview: isPreview, esc: esc, ev: ev, waLink: waLink, plink: plink, ICON: ICON, nav: nav, footer: footer, floating: floating, after: after };
})();
