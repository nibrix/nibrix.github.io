// صفحة المنتج: بتقرا بيانات المنتج من data.js (نفس بيانات لوحة التحكم) حسب ?id= في الرابط
(function () {
  var D = window.SITE_DATA || { site: {}, categories: [], programs: [] };
  var isPreview = /[?&]preview=1/.test(location.search);
  if (isPreview) {
    try { var dr = localStorage.getItem("site_draft"); if (dr) D = JSON.parse(dr); } catch (e) {}
  }
  var S = D.site || {};
  var CATS = {}; (D.categories || []).forEach(function (c) { CATS[c.id] = c; });
  var ALL = (D.programs || []).filter(function (p) { return p.visible !== false; });
  var m = location.search.match(/[?&](?:id|p)=([^&#]+)/);
  var pid = m ? decodeURIComponent(m[1]) : "";
  var P = ALL.filter(function (p) { return p.id === pid; })[0];
  var SITE = "https://nibrix.github.io/";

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
  function abs(u) { return !u ? "" : /^https?:/.test(u) ? u : SITE + String(u).replace(/^\//, ""); }
  function icon(p, cls) {
    return '<div class="picon ' + (cls || "") + '" style="--c:' + esc(p.color || "#34d399") + '">' +
      (p.icon ? '<img src="' + esc(p.icon) + '" alt="' + esc(p.name) + '">' : esc((p.name || "?").trim().charAt(0))) + "</div>";
  }
  function isWeb(d) {
    var u = String(d.url || "");
    if (!u) return false;
    if (/\.(exe|msi|zip|rar|apk|7z)(\?|$)/i.test(u)) return false;
    return /^https?:\/\/nibrix\.github\.io\//i.test(u) || !/^https?:/i.test(u);
  }
  function setMeta(sel, attr, val) { var el = document.querySelector(sel); if (el) el.setAttribute(attr, val); }
  function ytId(u) {
    var x = String(u || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    return x ? x[1] : "";
  }

  var wa = waLink();
  var foot = '<footer><div class="wrap"><div class="foot-links"><a href="/">الرئيسية</a><a href="about.html">من نحن</a><a href="contact.html">اتصل بنا</a><a href="privacy.html">سياسة الخصوصية</a><a href="terms.html">شروط الاستخدام</a></div>© ' +
    new Date().getFullYear() + " " + esc(S.name || "Nibrix") + (S.nameAr ? " | " + esc(S.nameAr) : "") + " — " + esc(S.footer || "كل الحقوق محفوظة") + "</div></footer>";
  var nav = '<header class="nav"><div class="wrap"><a class="brand" href="/">' +
    (S.logo ? '<img src="' + esc(S.logo) + '" alt="">' : '<span class="dot">N</span>') +
    "<span>" + esc(S.name || "Nibrix") + (S.nameAr ? ' <small class="en">' + esc(S.nameAr) + "</small>" : "") + "</span></a>" +
    '<nav><a href="/#products">' + esc(S.productsTitle || "منتجاتنا") + '</a><a class="hide-sm" href="about.html">من نحن</a><a href="contact.html">تواصل</a></nav></div></header>';

  var html = isPreview ? '<div class="preview-bar">ده وضع معاينة للتعديلات اللي لسه ما اتنشرتش</div>' : "";

  if (!P) {
    html += nav + '<main class="page" style="text-align:center"><h1>المنتج ده مش موجود</h1><p>يمكن الرابط اتغيّر أو المنتج اتشال.</p>' +
      '<p><a class="btn btn-main" href="/#products" style="text-decoration:none">شوف كل منتجاتنا</a></p></main>' + foot;
    document.getElementById("app").innerHTML = html;
    document.title = "المنتج مش موجود | Nibrix نيبركس";
    setMeta('meta[name="robots"]', "content", "noindex");
    return;
  }

  var cat = CATS[P.category];
  var dls = (P.downloads || []).filter(function (d) { return d.url || d.label; });
  var exes = dls.filter(function (d) { return d.url && !isWeb(d); });
  var webs = dls.filter(function (d) { return isWeb(d); });
  var isGame = P.category === "games";
  var cta = P.showCta !== false ? waLink((P.ctaText || "استفسار") + " — " + P.name + (P.nameEn ? " (" + P.nameEn + ")" : "")) : "";

  // ---------- SEO ----------
  var title = P.name + (P.nameEn ? " (" + P.nameEn.replace(/^\|\s*/, "") + ")" : "") + " | Nibrix نيبركس";
  var desc = (P.short || String(P.description || "").replace(/\s+/g, " ").slice(0, 155) || (P.name + " من نيبركس")).trim();
  var url = SITE + "product.html?id=" + encodeURIComponent(P.id);
  document.title = title;
  setMeta('meta[name="description"]', "content", desc);
  setMeta('link[rel="canonical"]', "href", url);
  setMeta('meta[property="og:title"]', "content", title);
  setMeta('meta[property="og:description"]', "content", desc);
  if (P.icon) setMeta('meta[property="og:image"]', "content", abs((P.screenshots || [])[0] || P.icon));
  var ld = {
    "@context": "https://schema.org", "@type": "SoftwareApplication", name: P.name,
    alternateName: P.nameEn || undefined, description: desc, url: url,
    applicationCategory: isGame ? "GameApplication" : P.category === "business" ? "BusinessApplication" : "UtilitiesApplication",
    operatingSystem: /ويندوز|windows/i.test(P.platform || "") ? "Windows" : "Web, Android, iOS, Windows",
    softwareVersion: P.version || undefined, image: P.icon ? abs(P.icon) : undefined,
    screenshot: (P.screenshots || []).map(abs),
    publisher: { "@type": "Organization", name: "Nibrix", url: SITE }
  };
  if (/مجان/.test(P.price || "")) ld.offers = { "@type": "Offer", price: "0", priceCurrency: "EGP" };
  var sj = document.createElement("script"); sj.type = "application/ld+json"; sj.textContent = JSON.stringify(ld); document.head.appendChild(sj);

  // ---------- أزرار التحميل / الفتح ----------
  function actionBtns(big) {
    var out = webs.map(function (d) {
      return '<a class="btn btn-main ' + (big ? "btn-lg" : "") + '" href="' + esc(d.url) + '"' + ev(isGame ? "العب" : "فتح التطبيق", P.name, d.label) + ">" +
        (isGame ? "العب دلوقتي" : "افتح التطبيق") + (d.label && webs.length > 1 ? " — " + esc(d.label) : "") + "</a>";
    }).join("");
    out += dls.filter(function (d) { return !isWeb(d); }).map(function (d) {
      var ok = !!d.url;
      return '<a class="btn ' + (ok ? "btn-main" : "btn-ghost") + " " + (big ? "btn-lg" : "") + '" ' +
        (ok ? 'href="' + esc(d.url) + '"' + ev("تحميل", P.name, d.label) : 'aria-disabled="true"') + ">" +
        (ok ? "تحميل " : "قريباً: ") + esc(d.label || "") + "</a>";
    }).join("");
    return out;
  }

  // ---------- الأسئلة الشائعة ----------
  var faq = (P.faq || []).filter(function (f) { return f && f.q; }).slice();
  if (exes.length) {
    var w = (S.whichItems || []).map(function (x) { return x.title + ": " + x.desc; }).join(" ");
    faq.push({ q: "أحمّل أنهي نسخة؟", a: (w || "نسخة 64 بت لويندوز 10 و11، ونسخة 32 بت لويندوز 7 والأجهزة القديمة.") + (S.whichNote ? " " + S.whichNote : "") });
  }
  if (webs.length) faq.push({ q: "محتاج أنزّل حاجة؟", a: "لأ، " + (isGame ? "اللعبة" : "التطبيق") + " بيفتح من المتصفح على طول من غير تسطيب. وتقدر تضيفه للشاشة الرئيسية في موبايلك من قايمة المتصفح (إضافة إلى الشاشة الرئيسية) وتفتحه زي أي تطبيق." });
  if (cta && /تفعيل/.test(P.ctaText || "")) faq.push({ q: "إزاي أفعّل " + P.name + "؟", a: "حمّل البرنامج وسطّبه، وبعدين دوس زرار «" + P.ctaText + "» وابعتلنا على واتساب، واحنا نبعتلك مفتاح التفعيل." });
  faq.push({ q: "لو قابلتني مشكلة أعمل إيه؟", a: "كلّمنا على واتساب وابعت اسم " + (isGame ? "اللعبة" : "البرنامج") + " ورقم الإصدار وصورة من الشاشة لو ينفع، وهنساعدك." });

  // ---------- المحتوى ----------
  var shots = P.screenshots || [];
  var feats = P.features || [];
  var reqs = String(P.requirements || "").split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
  var yid = ytId(P.video);
  var related = ALL.filter(function (x) { return x.id !== P.id && x.category === P.category; });
  if (related.length < 3) related = related.concat(ALL.filter(function (x) { return x.id !== P.id && x.category !== P.category; }));
  related = related.slice(0, 3);

  html += nav + '<main class="prod" style="--c:' + esc(P.color || "#34d399") + '">';
  html += '<div class="wrap"><nav class="crumbs" aria-label="مسار الصفحة"><a href="/">الرئيسية</a><span>›</span>' +
    (cat ? '<a href="/#cat-' + esc(cat.id) + '">' + esc(cat.name) + "</a><span>›</span>" : "") + "<b>" + esc(P.name) + "</b></nav></div>";

  // hero
  html += '<section class="phero"><div class="wrap phero-in">' + icon(P, "xl") +
    '<div class="phero-txt"><h1>' + esc(P.name) + (P.nameEn ? ' <span class="en">' + esc(P.nameEn.replace(/^\|\s*/, "")) + "</span>" : "") + "</h1>" +
    (P.short ? '<p class="lead">' + esc(P.short) + "</p>" : "") +
    '<div class="tags">' + (cat ? '<span class="tag">' + esc(cat.name) + "</span>" : "") +
    (P.platform ? '<span class="tag">' + esc(P.platform) + "</span>" : "") +
    (P.version ? '<span class="ver">الإصدار ' + esc(P.version) + "</span>" : "") +
    (P.price ? '<span class="tag price">' + esc(P.price) + "</span>" : "") + "</div>" +
    '<div class="pacts">' + actionBtns(true) +
    (cta ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + cta + '"' + ev("طلب تفعيل", P.name) + ">" + esc(P.ctaText || "استفسار على واتساب") + "</a>" : "") +
    '<button class="btn btn-ghost" id="shareBtn" type="button">مشاركة</button></div></div></div></section>';

  html += '<div class="wrap pgrid"><div class="pmain">';
  if (shots.length) html += '<section class="psec"><h2>صور من ' + (isGame ? "اللعبة" : "البرنامج") + '</h2><div class="pshots">' +
    shots.map(function (s, i) { return '<button type="button" class="shot" data-i="' + i + '"><img loading="lazy" src="' + esc(s) + '" alt="' + esc(P.name) + " — صورة " + (i + 1) + '"></button>'; }).join("") + "</div></section>";
  if (yid) html += '<section class="psec"><h2>فيديو</h2><div class="pvideo"><iframe src="https://www.youtube-nocookie.com/embed/' + yid + '" title="' + esc(P.name) + '" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div></section>';
  if (P.description) html += '<section class="psec"><h2>عن ' + esc(P.name) + '</h2><div class="pdesc">' +
    String(P.description).split(/\n\s*\n/).map(function (x) { return x.trim() ? "<p>" + esc(x.trim()) + "</p>" : ""; }).join("") + "</div></section>";
  if (feats.length) html += '<section class="psec"><h2>المميزات</h2><ul class="pfeats">' + feats.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul></section>";
  if (reqs.length) html += '<section class="psec"><h2>متطلبات التشغيل</h2><ul class="preqs">' + reqs.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul></section>";
  html += '<section class="psec"><h2>أسئلة شائعة</h2><div class="pfaq">' + faq.map(function (f, i) {
    return "<details" + (i === 0 ? " open" : "") + "><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
  }).join("") + "</div></section>";
  html += "</div>";

  // sidebar
  html += '<aside class="pside"><div class="glass pcardside"><div class="side-head">' + icon(P) + "<div><b>" + esc(P.name) + "</b><small>" + esc(P.nameEn || "") + "</small></div></div>" +
    '<dl class="pinfo">' + (cat ? "<dt>القسم</dt><dd>" + esc(cat.name) + "</dd>" : "") + (P.platform ? "<dt>المنصة</dt><dd>" + esc(P.platform) + "</dd>" : "") +
    (P.version ? '<dt>الإصدار</dt><dd dir="ltr">' + esc(P.version) + "</dd>" : "") + (P.price ? "<dt>السعر</dt><dd>" + esc(P.price) + "</dd>" : "") +
    "<dt>الناشر</dt><dd>" + esc(S.name || "Nibrix") + "</dd></dl>" +
    '<div class="side-acts">' + actionBtns(false) +
    (cta ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + cta + '"' + ev("طلب تفعيل", P.name) + ">" + esc(P.ctaText || "استفسار على واتساب") + "</a>" : "") + "</div></div></aside>";
  html += "</div>";

  if (related.length) html += '<section class="wrap psec prel"><h2>ممكن يعجبك كمان</h2><div class="grid">' + related.map(function (r) {
    return '<a class="glass pcard" style="--c:' + esc(r.color || "#34d399") + '" href="product.html?id=' + encodeURIComponent(r.id) + (isPreview ? "&preview=1" : "") + '"' + ev("فتح منتج", r.name) + '>' +
      '<div class="top">' + icon(r) + "<div><h3>" + esc(r.name) + '</h3><div class="en">' + esc(r.nameEn || "") + "</div></div></div><p>" + esc(r.short || "") + "</p></a>";
  }).join("") + "</div></section>";
  html += "</main>" + foot;
  if (wa) html += '<a class="fab" target="_blank" rel="noopener" href="' + wa + '" aria-label="واتساب"' + ev("واتساب", "الزرار العائم") + '><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg></a>';

  document.getElementById("app").innerHTML = html;

  // ---------- مشاركة ----------
  var sb = document.getElementById("shareBtn");
  if (sb) sb.addEventListener("click", function () {
    if (navigator.share) { navigator.share({ title: title, text: desc, url: url }).catch(function () {}); return; }
    try { navigator.clipboard.writeText(url); sb.textContent = "اتنسخ الرابط ✓"; setTimeout(function () { sb.textContent = "مشاركة"; }, 2000); } catch (e) { prompt("انسخ الرابط:", url); }
  });

  // ---------- عرض الصور ----------
  var lb = document.getElementById("lb"), lbImg = lb.querySelector("img"), cur = 0;
  function show(i) { cur = (i + shots.length) % shots.length; lbImg.src = shots[cur]; lb.classList.add("show"); }
  document.addEventListener("click", function (e) {
    var s = e.target.closest(".shot");
    if (s) { show(+s.dataset.i); return; }
    if (e.target.closest(".lb-prev")) { show(cur - 1); return; }
    if (e.target.closest(".lb-next")) { show(cur + 1); return; }
    if (e.target.closest("#lb")) lb.classList.remove("show");
  });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("show")) return;
    if (e.key === "Escape") lb.classList.remove("show");
    if (e.key === "ArrowLeft") show(cur + 1);
    if (e.key === "ArrowRight") show(cur - 1);
  });
  var sx = null;
  lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) { show(cur + (dx > 0 ? 1 : -1)); }
  });

  // ---------- Umami ----------
  var uid = String(S.umamiId || "").match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
  if (uid && !isPreview) {
    var us = document.createElement("script");
    us.defer = true; us.src = "https://cloud.umami.is/script.js"; us.setAttribute("data-website-id", uid[0]);
    document.head.appendChild(us);
  }
})();
