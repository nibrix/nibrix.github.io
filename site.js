(function () {
  var D = window.SITE_DATA || { site: {}, categories: [], programs: [] };
  var isPreview = /[?&]preview=1/.test(location.search);
  if (isPreview) {
    try { var dr = localStorage.getItem("site_draft"); if (dr) D = JSON.parse(dr); } catch (e) {}
  }
  // الروابط القديمة (#p-khoms) تتحوّل لصفحة المنتج الجديدة
  var hm = location.hash.match(/^#p-(.+)$/);
  if (hm) { location.replace("product.html?id=" + hm[1] + (isPreview ? "&preview=1" : "")); return; }
  var S = D.site || {};
  var C = (D.categories || []).slice();
  var P = (D.programs || []).filter(function (p) { return p.visible !== false; });

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // إحصائيات Umami: كل ضغطة مهمة بتتسجل باسم حدث + اسم المنتج
  function ev(name, product, extra) {
    return ' data-umami-event="' + esc(name) + '"' + (product ? ' data-umami-event-product="' + esc(product) + '"' : "") +
      (extra ? ' data-umami-event-file="' + esc(extra) + '"' : "");
  }
  function waLink(msg) {
    var n = String(S.whatsapp || "").replace(/\D/g, "");
    if (!n) return "";
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(msg || S.whatsappMessage || "");
  }
  function icon(p) {
    if (p.icon) return '<div class="picon"><img src="' + esc(p.icon) + '" alt="' + esc(p.name) + '"></div>';
    return '<div class="picon">' + esc((p.name || "?").trim().charAt(0)) + "</div>";
  }
  function tags(p) {
    return '<div class="tags">' +
      (p.version ? '<span class="ver">الإصدار ' + esc(p.version) + "</span>" : "") +
      (p.platform ? '<span class="tag">' + esc(p.platform) + "</span>" : "") +
      (p.price ? '<span class="tag price">' + esc(p.price) + "</span>" : "") + "</div>";
  }
  var waSvg = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>';

  // تجميع المنتجات حسب القسم (أي منتج من غير قسم معروف يروح «أخرى»)
  var known = {}; C.forEach(function (c) { known[c.id] = 1; });
  var others = P.filter(function (p) { return !known[p.category]; });
  if (others.length) C.push({ id: "_other", name: "أخرى", desc: "" });
  function inCat(c) { return c.id === "_other" ? others : P.filter(function (p) { return p.category === c.id; }); }

  var wa = waLink();
  var hasServices = (S.services || []).length > 0;
  var showWhich = S.showWhich !== false && (S.whichItems || []).length > 0;
  var html = "";
  if (isPreview) html += '<div class="preview-bar">ده وضع معاينة للتعديلات اللي لسه ما اتنشرتش</div>';

  // nav
  var first = (S.name || S.nameAr || "?").charAt(0);
  html += '<header class="nav"><div class="wrap"><a class="brand" href="#top">' +
    (S.logo ? '<img src="' + esc(S.logo) + '" alt="">' : '<span class="dot">' + esc(first) + "</span>") +
    "<span>" + esc(S.name) + (S.nameAr ? ' <small class="en">' + esc(S.nameAr) + "</small>" : "") + "</span></a>" +
    '<nav><a href="#products">' + esc(S.productsTitle || "منتجاتنا") + "</a>" +
    (hasServices ? '<a class="hide-sm" href="#services">' + esc(S.servicesTitle || "خدماتنا") + "</a>" : "") +
    '<a class="hide-sm" href="about.html">من نحن</a><a href="#contact">تواصل</a></nav></div></header>';

  // hero
  html += '<main id="top"><div class="hero wrap"><h1><span>' + esc(S.name) + "</span>" +
    (S.nameAr ? ' <span class="ar">' + esc(S.nameAr) + "</span>" : "") + "<br>" + esc(S.tagline) + "</h1>" +
    "<p>" + esc(S.about) + "</p>" +
    '<div class="actions"><a class="btn btn-main" href="#products">' + esc(S.productsTitle || "منتجاتنا") + "</a>" +
    (wa ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa + '"' + ev("واتساب", "الرئيسية") + '>كلمنا واتساب</a>' : "") + "</div>" +
    '<div class="chips">' + (S.highlights || []).map(function (h) { return '<span class="chip">' + esc(h) + "</span>"; }).join("") + "</div>" +
    '<div class="hstats"><div><b>' + P.length + "</b><span>منتج</span></div><div><b>" + C.filter(function (c) { return inCat(c).length; }).length +
    "</b><span>أقسام</span></div><div><b>" + P.filter(function (p) { return /مجان/.test(p.price || ""); }).length + "</b><span>مجاني</span></div><div><b>واتساب</b><span>دعم مباشر</span></div></div></div>";

  // products by category
  html += '<section id="products"><div class="wrap"><h2 class="sec-title">' + esc(S.productsTitle || "منتجاتنا") + '</h2><p class="sec-sub">' + esc(S.productsSub) + "</p>";
  html += '<div class="psearch"><input id="pSearch" type="search" placeholder="دوّر على برنامج أو لعبة…" aria-label="بحث في المنتجات"><span id="pNone" hidden>مفيش نتايج</span></div>';
  if (C.length > 1) {
    html += '<div class="cat-tabs">' + C.map(function (c) {
      return '<a class="cat-tab" href="#cat-' + esc(c.id) + '">' + esc(c.name) + ' <b>' + inCat(c).length + "</b></a>";
    }).join("") + "</div>";
  }
  html += C.map(function (c) {
    var list = inCat(c);
    return '<div class="cat" id="cat-' + esc(c.id) + '"><div class="cat-head"><h3>' + esc(c.name) + "</h3>" +
      (c.desc ? "<p>" + esc(c.desc) + "</p>" : "") + '</div><div class="grid">' +
      (list.length ? list.map(function (p) {
        return '<a class="glass pcard" style="--c:' + esc(p.color || "#34d399") + '" href="product.html?id=' + encodeURIComponent(p.id) + (isPreview ? "&preview=1" : "") + '"' + ev("فتح منتج", p.name) +
          ' data-q="' + esc((p.name + " " + (p.nameEn || "") + " " + (p.short || "") + " " + c.name).toLowerCase()) + '">' +
          '<div class="top">' + icon(p) + "<div><h3>" + esc(p.name) + '</h3><div class="en">' + esc(p.nameEn) + "</div></div></div>" +
          "<p>" + esc(p.short) + "</p>" + tags(p) + '<span class="more">التفاصيل ←</span></a>';
      }).join("") : '<div class="glass soon">قريباً… حاجات جديدة في الطريق</div>') + "</div></div>";
  }).join("") + "</div></section>";

  // services
  if (hasServices) {
    html += '<section id="services"><div class="wrap"><h2 class="sec-title">' + esc(S.servicesTitle || "خدماتنا") + '</h2><div class="svc">' +
      S.services.map(function (s, i) {
        return '<div class="glass"><span class="num">' + (i + 1) + "</span><h4>" + esc(s.title) + "</h4><p>" + esc(s.desc) + "</p></div>";
      }).join("") + "</div></div></section>";
  }

  // which version
  if (showWhich) {
    html += '<section id="which"><div class="wrap"><h2 class="sec-title">' + esc(S.whichTitle) + '</h2><div class="which">' +
      S.whichItems.map(function (w) { return '<div class="glass"><h4>' + esc(w.title) + "</h4><p>" + esc(w.desc) + "</p></div>"; }).join("") +
      "</div>" + (S.whichNote ? '<p class="sec-sub" style="margin-top:14px">' + esc(S.whichNote) + "</p>" : "") + "</div></section>";
  }

  // contact
  html += '<section id="contact"><div class="wrap"><div class="glass contact"><h2 class="sec-title">تواصل معانا</h2><p class="sec-sub" style="margin:0">للاستفسار أو التفعيل أو لو عايز برنامج مخصوص لشغلك</p><div class="actions">' +
    (wa ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa + '"' + ev("واتساب", "تواصل") + '>واتساب</a>' : "") +
    (S.phone ? '<a class="btn btn-ghost" href="tel:' + esc(S.phone) + '">اتصال: <span dir="ltr">' + esc(S.phone) + "</span></a>" : "") +
    (S.email ? '<a class="btn btn-ghost" href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>" : "") +
    "</div></div></div></section></main>";

  html += '<footer><div class="wrap"><div class="foot-links"><a href="about.html">من نحن</a><a href="contact.html">اتصل بنا</a><a href="privacy.html">سياسة الخصوصية</a><a href="terms.html">شروط الاستخدام</a></div>© ' + new Date().getFullYear() + " " + esc(S.name) + (S.nameAr ? " | " + esc(S.nameAr) : "") + " — " + esc(S.footer) + "</div></footer>";
  if (wa) html += '<a class="fab" target="_blank" rel="noopener" href="' + wa + '" aria-label="واتساب"' + ev("واتساب", "الزرار العائم") + '>' + waSvg + "</a>";

  document.getElementById("app").innerHTML = html;

  // تشغيل Umami لو فيه Website ID في بيانات الموقع (ومش في وضع المعاينة)
  var um = String(S.umamiId || "").match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
  var uid = um ? um[0] : "";
  if (uid && !isPreview) {
    var us = document.createElement("script");
    us.defer = true; us.src = "https://cloud.umami.is/script.js"; us.setAttribute("data-website-id", uid);
    document.head.appendChild(us);
  }
  document.title = (S.name || "") + (S.nameAr ? " | " + S.nameAr : "") + (S.tagline ? " — " + S.tagline : "");
  var md = document.querySelector('meta[name="description"]'); if (md) md.content = S.about || "";

  // بحث في المنتجات (بيتجاهل التشكيل والفرق بين أ/إ/آ/ا و ة/ه و ى/ي)
  function norm(t) {
    return String(t || "").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
  }
  document.querySelectorAll(".pcard[data-q]").forEach(function (c) { c.setAttribute("data-q", norm(c.getAttribute("data-q"))); });
  var sIn = document.getElementById("pSearch");
  if (sIn) sIn.addEventListener("input", function () {
    var q = norm(sIn.value.trim()), any = false;
    document.querySelectorAll(".cat").forEach(function (cat) {
      var vis = 0;
      cat.querySelectorAll(".pcard").forEach(function (card) {
        var ok = !q || card.getAttribute("data-q").indexOf(q) > -1;
        card.style.display = ok ? "" : "none"; if (ok) vis++;
      });
      var soon = cat.querySelector(".soon");
      cat.style.display = (vis || (!q && soon)) ? "" : "none";
      if (vis) any = true;
    });
    document.getElementById("pNone").hidden = any || !q;
  });

  var lb = document.getElementById("lb");
  document.addEventListener("click", function (e) {
    if (e.target.matches(".shots img")) { lb.querySelector("img").src = e.target.src; lb.classList.add("show"); }
    else if (e.target.closest("#lb")) lb.classList.remove("show");
  });
})();
