// الصفحة الرئيسية لنيبركس — بتترسم من data.js (لوحة التحكم) باستخدام الأجزاء المشتركة في common.js
(function () {
  var N = window.NBX, D = N.D, S = N.S, esc = N.esc, ev = N.ev, isPreview = N.isPreview;
  // الروابط القديمة (#p-khoms) تتحوّل لصفحة المنتج الجديدة
  var hm = location.hash.match(/^#p-(.+)$/);
  if (hm) { location.replace("product.html?id=" + hm[1] + (isPreview ? "&preview=1" : "")); return; }

  var C = (D.categories || []).slice();
  var P = (D.programs || []).filter(function (p) { return p.visible !== false; });
  var known = {}; C.forEach(function (c) { known[c.id] = 1; });
  var others = P.filter(function (p) { return !known[p.category]; });
  if (others.length) C.push({ id: "_other", name: "أخرى", desc: "" });
  function inCat(c) { return c.id === "_other" ? others : P.filter(function (p) { return p.category === c.id; }); }
  var catName = {}; C.forEach(function (c) { catName[c.id] = c.name; });

  function icon(p) {
    return '<div class="picon">' + (p.icon ? '<img src="' + NBXU(p.icon) + '" alt="' + esc(p.name) + '" loading="lazy">' : esc((p.name || "?").trim().charAt(0))) + "</div>";
  }
  function tags(p) {
    return '<div class="tags">' + N.freshTag(p) + (p.version ? '<span class="ver">الإصدار ' + esc(p.version) + "</span>" : "") +
      (p.platform ? '<span class="tag">' + esc(p.platform) + "</span>" : "") +
      (p.price ? '<span class="tag price">' + esc(p.price) + "</span>" : "") + "</div>";
  }
  function card(p, cname) {
    return '<a class="glass pcard rv" style="--c:' + NBXC(p.color, "#34d399") + '" href="' + N.plink(p) + '"' + ev("فتح منتج", p.name) +
      ' data-q="' + esc((p.name + " " + (p.nameEn || "") + " " + (p.short || "") + " " + (cname || "")).toLowerCase()) + '">' +
      (p.badge ? '<span class="pbadge">' + esc(p.badge) + "</span>" : "") +
      '<div class="top">' + icon(p) + "<div><h3>" + esc(p.name) + '</h3><div class="en">' + esc(p.nameEn || "") + "</div></div></div>" +
      "<p>" + esc(p.short || "") + "</p>" + tags(p) + '<span class="more">التفاصيل ←</span></a>';
  }

  var wa = N.waLink();
  var why = [
    '<svg viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 4.4 3.4 8.4 8 9 4.6-.6 8-4.6 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-5A8 8 0 1 1 21 12Z"/></svg>'
  ];

  var html = isPreview ? '<div class="preview-bar">ده وضع معاينة للتعديلات اللي لسه ما اتنشرتش</div>' : "";
  html += N.nav(true);

  // ---------- البداية ----------
  html += '<main id="top"><section class="hero wrap"><h1 class="rv"><span>' + esc(S.name) + "</span>" +
    (S.nameAr ? ' <span class="ar">' + esc(S.nameAr) + "</span>" : "") + "<br>" + esc(S.tagline) + "</h1>" +
    '<p class="rv">' + esc(S.about) + "</p>" +
    '<div class="actions rv"><a class="btn btn-main" href="#products">' + esc(S.productsTitle || "منتجاتنا") + "</a>" +
    (wa ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa + '"' + ev("واتساب", "الرئيسية") + ">كلمنا واتساب</a>" : "") + "</div>" +
    '<div class="hstats rv"><div><b>' + P.length + "</b><span>منتج</span></div><div><b>" + C.filter(function (c) { return inCat(c).length; }).length +
    "</b><span>أقسام</span></div><div><b>" + P.filter(function (p) { return /مجان/.test(p.price || ""); }).length + "</b><span>مجاني</span></div><div><b>واتساب</b><span>دعم مباشر</span></div></div></section>";

  // ---------- المنتج المميز ----------
  var F = P.filter(function (p) { return p.featured; })[0] || P.filter(function (p) { return (p.screenshots || []).length; })[0];
  if (F) {
    var fshot = (F.screenshots || [])[0];
    html += '<section class="wrap"><div class="feat glass rv" style="--c:' + NBXC(F.color, "#34d399") + '">' +
      '<div class="feat-txt"><span class="feat-k">' + (F.featured ? "المنتج المميز" : "جرّب") + (catName[F.category] ? " · " + esc(catName[F.category]) : "") + "</span>" +
      '<div class="top">' + icon(F) + "<div><h2>" + esc(F.name) + '</h2><div class="en">' + esc(F.nameEn || "") + "</div></div></div>" +
      "<p>" + esc(F.short || "") + "</p>" + tags(F) +
      '<div class="actions" style="justify-content:flex-start"><a class="btn btn-main" href="' + N.plink(F) + '"' + ev("فتح منتج", F.name) + ">اكتشف " + esc(F.name) + "</a></div></div>" +
      (fshot ? '<div class="feat-img"><img src="' + NBXU(fshot) + '" alt="' + esc(F.name) + '" loading="lazy"></div>' : "") + "</div></section>";
  }

  // ---------- المنتجات ----------
  html += '<section id="products"><div class="wrap"><h2 class="sec-title">' + esc(S.productsTitle || "منتجاتنا") + '</h2><p class="sec-sub">' + esc(S.productsSub || "") + "</p>" +
    '<div class="ptools"><div class="psearch"><input id="pSearch" type="search" placeholder="دوّر على برنامج أو لعبة…" aria-label="بحث في المنتجات"></div>' +
    (C.length > 1 ? '<div class="cat-tabs" role="tablist"><button type="button" class="cat-tab on" data-cat="">الكل <b>' + P.length + "</b></button>" +
      C.map(function (c) { return '<button type="button" class="cat-tab" data-cat="' + esc(c.id) + '">' + esc(c.name) + " <b>" + inCat(c).length + "</b></button>"; }).join("") + "</div>" : "") +
    '</div><p class="pnone" id="pNone" hidden>مفيش نتايج. جرّب كلمة تانية.</p>';
  html += C.map(function (c) {
    var list = inCat(c);
    return '<div class="cat" id="cat-' + esc(c.id) + '" data-cat="' + esc(c.id) + '"><div class="cat-head"><h3>' + esc(c.name) + "</h3>" +
      (c.desc ? "<p>" + esc(c.desc) + "</p>" : "") + '</div><div class="grid">' +
      (list.length ? list.map(function (p) { return card(p, c.name); }).join("") : '<div class="glass soon">قريباً… حاجات جديدة في الطريق</div>') + "</div></div>";
  }).join("") + "</div></section>";

  // ---------- بيثقوا فينا (بيظهر بس لو فيه عملاء في لوحة التحكم) ----------
  var CL = N.clients();
  if (CL.length) {
    html += '<section class="trust"><div class="wrap"><h2 class="rv">بيثقوا في ' + esc(S.nameAr || S.name) + '</h2><div class="trust-row rv">' +
      CL.slice(0, 10).map(function (c) { return '<span class="tl">' + N.clientLogo(c) + esc(c.name) + "</span>"; }).join("") +
      '</div><a class="more-link" href="clients.html">كل عملائنا ←</a></div></section>';
  }

  // ---------- ليه نيبركس ----------
  if ((S.highlights || []).length) {
    html += '<section id="why"><div class="wrap"><h2 class="sec-title rv">ليه ' + esc(S.nameAr || S.name) + '؟</h2><div class="whyg">' +
      S.highlights.map(function (h, i) { return '<div class="glass whyc rv"><span class="whyi">' + why[i % why.length] + "</span><p>" + esc(h) + "</p></div>"; }).join("") + "</div></div></section>";
  }

  // ---------- إزاي تبدأ ----------
  html += '<section id="start"><div class="wrap"><h2 class="sec-title rv">تبدأ إزاي؟</h2><div class="steps">' +
    [["اختار", "دوّر في منتجاتنا على البرنامج أو اللعبة اللي تناسبك، وشوف الصور والمميزات."],
     ["حمّل أو العب", "برامج ويندوز بتتحمّل بضغطة، والألعاب والتطبيقات بتفتح من المتصفح على طول."],
     ["فعّل واستمتع", "لو المنتج محتاج تفعيل، كلّمنا على واتساب ونبعتلك الكود في نفس اليوم."]].map(function (s, i) {
      return '<div class="glass step rv"><span class="stepn">' + (i + 1) + "</span><h4>" + s[0] + "</h4><p>" + s[1] + "</p></div>";
    }).join("") + "</div></div></section>";

  // ---------- من المدونة ----------
  if (N.POSTS.length) {
    html += '<section id="blog" class="home-posts"><div class="wrap"><h2 class="sec-title rv">من المدونة</h2><p class="sec-sub rv">نصايح عملية وأفكار جديدة</p><div class="pgrid2">' +
      N.POSTS.slice(0, 3).map(N.postCard).join("") + '</div><a class="more-link" href="blog.html">كل المقالات ←</a></div></section>';
  }

  // ---------- آراء العملاء (بتظهر بس لو فيه آراء حقيقية في لوحة التحكم) ----------
  var T = (S.testimonials || []).filter(function (t) { return t && t.text; });
  if (T.length) {
    html += '<section id="reviews"><div class="wrap"><h2 class="sec-title rv">قالوا عننا</h2><div class="tgrid">' +
      T.map(function (t) {
        return '<figure class="glass tcard rv"><blockquote>' + esc(t.text) + "</blockquote><figcaption><b>" + esc(t.name || "عميل") + "</b>" +
          (t.product ? "<span>" + esc(t.product) + "</span>" : "") + "</figcaption></figure>";
      }).join("") + "</div></div></section>";
  }

  // ---------- الخدمات ----------
  if ((S.services || []).length) {
    html += '<section id="services"><div class="wrap"><h2 class="sec-title rv">' + esc(S.servicesTitle || "خدماتنا") + '</h2><div class="svc">' +
      S.services.map(function (s, i) { return '<div class="glass rv"><span class="num">' + (i + 1) + "</span><h4>" + esc(s.title) + "</h4><p>" + esc(s.desc) + "</p></div>"; }).join("") + "</div></div></section>";
  }

  // ---------- أنهي نسخة ----------
  if (S.showWhich !== false && (S.whichItems || []).length) {
    html += '<section id="which"><div class="wrap"><h2 class="sec-title rv">' + esc(S.whichTitle) + '</h2><div class="which">' +
      S.whichItems.map(function (w) { return '<div class="glass rv"><h4>' + esc(w.title) + "</h4><p>" + esc(w.desc) + "</p></div>"; }).join("") +
      "</div>" + (S.whichNote ? '<p class="sec-sub" style="margin-top:14px">' + esc(S.whichNote) + "</p>" : "") + "</div></section>";
  }

  // ---------- تواصل ----------
  html += '<section id="contact"><div class="wrap"><div class="glass contact rv"><h2 class="sec-title">تواصل معانا</h2><p class="sec-sub" style="margin:0">للاستفسار أو التفعيل أو لو عايز برنامج مخصوص لشغلك</p><div class="actions">' +
    (wa ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa + '"' + ev("واتساب", "تواصل") + ">واتساب</a>" : "") +
    (S.phone ? '<a class="btn btn-ghost" href="tel:' + esc(S.phone) + '">اتصال: <span dir="ltr">' + esc(S.phone) + "</span></a>" : "") +
    (S.email ? '<a class="btn btn-ghost" href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>" : "") +
    "</div></div></div></section></main>";

  html += N.footer() + N.floating();
  document.getElementById("app").innerHTML = html;
  document.title = (S.name || "") + (S.nameAr ? " | " + S.nameAr : "") + (S.tagline ? " — " + S.tagline : "");
  var md = document.querySelector('meta[name="description"]'); if (md && S.about) md.content = S.about;

  // ---------- بحث + فلتر الأقسام (بيتجاهل التشكيل والفرق بين أ/إ/آ/ا و ة/ه و ى/ي) ----------
  function norm(t) {
    return String(t || "").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 1632); });
  }
  document.querySelectorAll(".pcard[data-q]").forEach(function (c) { c.setAttribute("data-q", norm(c.getAttribute("data-q"))); });
  var sIn = document.getElementById("pSearch"), curCat = "";
  function apply() {
    var q = norm(sIn ? sIn.value.trim() : ""), any = false;
    document.querySelectorAll(".cat").forEach(function (cat) {
      var okCat = !curCat || cat.getAttribute("data-cat") === curCat, vis = 0;
      cat.querySelectorAll(".pcard").forEach(function (card) {
        var ok = okCat && (!q || card.getAttribute("data-q").indexOf(q) > -1);
        card.style.display = ok ? "" : "none"; if (ok) vis++;
      });
      var soon = cat.querySelector(".soon");
      cat.style.display = (vis || (okCat && !q && soon)) ? "" : "none";
      if (vis || (okCat && !q && soon)) any = true;
    });
    document.getElementById("pNone").hidden = any;
  }
  if (sIn) sIn.addEventListener("input", apply);
  document.querySelectorAll(".cat-tab").forEach(function (b) {
    b.addEventListener("click", function () {
      curCat = b.getAttribute("data-cat");
      document.querySelectorAll(".cat-tab").forEach(function (x) { x.classList.toggle("on", x === b); });
      apply();
    });
  });
  // رابط زي /#cat-games يفتح القسم ده على طول
  var ch = location.hash.match(/^#cat-(.+)$/);
  if (ch) { var tb = document.querySelector('.cat-tab[data-cat="' + ch[1] + '"]'); if (tb) { tb.click(); setTimeout(function () { document.getElementById("products").scrollIntoView(); }, 50); } }

  N.after();
})();
