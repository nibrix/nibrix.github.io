// صفحة الشرح: بتقرا الشرح من help.js حسب ?slug=
(function () {
  var N = window.NBX, D = N.D, S = N.S, esc = N.esc, HELP = N.HELP, SITE = "https://nibrix.github.io/";
  var m = location.search.match(/[?&]slug=([^&#]+)/), slug = m ? decodeURIComponent(m[1]) : "";
  var G = HELP.filter(function (g) { return g.slug === slug; })[0];
  var P = (D.programs || []).filter(function (p) { return p.visible !== false; });
  function setMeta(sel, attr, val) { var el = document.querySelector(sel); if (el) el.setAttribute(attr, val); }
  var html = N.isPreview ? '<div class="preview-bar">ده وضع معاينة للتعديلات اللي لسه ما اتنشرتش</div>' : "";
  html += N.nav(false);
  if (!G) {
    html += '<main class="page" style="text-align:center"><h1>الشرح ده مش موجود</h1><p>يمكن الرابط اتغيّر أو الشرح اتشال.</p><p><a class="btn btn-main" href="help.html" style="text-decoration:none">مركز المساعدة</a></p></main>' + N.footer();
    document.getElementById("app").innerHTML = html; N.after();
    document.title = "الشرح مش موجود | مركز مساعدة نيبركس";
    var r = document.createElement("meta"); r.name = "robots"; r.content = "noindex"; document.head.appendChild(r);
    return;
  }
  var prods = P.filter(function (p) { return (G.products || []).indexOf(p.id) > -1; });
  var url = SITE + "guide.html?slug=" + encodeURIComponent(G.slug);
  var desc = G.excerpt || String(G.body || "").replace(/[#>*\-\[\]()!{}]/g, " ").replace(/\s+/g, " ").slice(0, 155);
  document.title = G.title + " | مركز مساعدة نيبركس";
  setMeta('meta[name="description"]', "content", desc);
  setMeta('link[rel="canonical"]', "href", url);
  setMeta('meta[property="og:title"]', "content", G.title);
  setMeta('meta[property="og:description"]', "content", desc);
  var ld = { "@context": "https://schema.org", "@type": "TechArticle", headline: G.title, description: desc, inLanguage: "ar", mainEntityOfPage: url,
    dateModified: G.updated || undefined, publisher: { "@type": "Organization", name: S.name || "Nibrix", logo: { "@type": "ImageObject", url: SITE + "icon-512.png" } } };
  var sj = document.createElement("script"); sj.type = "application/ld+json"; sj.textContent = JSON.stringify(ld); document.head.appendChild(sj);

  var rel = HELP.filter(function (g) {
    if (g.slug === G.slug) return false;
    var a = g.products || [], b = G.products || [];
    return a.some(function (x) { return b.indexOf(x) > -1; }) || (g.category && g.category === G.category);
  });
  rel = rel.concat(HELP.filter(function (g) { return g.slug !== G.slug && rel.indexOf(g) < 0; })).slice(0, 4);
  var wa = N.waLink("السلام عليكم، قريت شرح «" + G.title + "» ولسه محتاج مساعدة");

  html += '<main class="post guide"><div class="wrap wrap-n"><nav class="crumbs" aria-label="مسار الصفحة"><a href="/">الرئيسية</a><span>›</span><a href="help.html">مركز المساعدة</a><span>›</span>' +
    (prods.length === 1 ? '<a href="help.html?p=' + encodeURIComponent(prods[0].id) + '">' + esc(prods[0].name) + "</a><span>›</span>" : "") + "<b>" + esc(G.title) + "</b></nav>" +
    '<header class="post-h">' + (G.category ? '<span class="postc-k">' + esc(G.category) + "</span>" : "") + "<h1>" + esc(G.title) + "</h1>" +
    (G.excerpt ? '<p class="lead">' + esc(G.excerpt) + "</p>" : "") +
    (prods.length ? '<div class="gprods"><span>الشرح ده بيخص:</span>' + prods.map(function (p) {
      return '<a href="' + N.plink(p) + '" style="--c:' + NBXC(p.color, "#34d399") + '">' + (p.icon ? '<img src="' + NBXU(p.icon) + '" alt="">' : "") + esc(p.name) + "</a>";
    }).join("") + "</div>" : "") + "</header>" +
    '<article class="post-body">' + N.md(G.body) + "</article>" +
    '<div class="gfb glass" id="gfb"><b>الشرح ده فادك؟</b><div class="gfb-b"><button type="button" class="btn btn-ghost btn-sm" data-fb="yes"' + N.ev("تقييم شرح", G.title, "أيوه") + '>أيوه، فادني</button>' +
    '<button type="button" class="btn btn-ghost btn-sm" data-fb="no"' + N.ev("تقييم شرح", G.title, "لأ") + '>لأ، محتاج مساعدة</button></div></div>' +
    '<div class="gfb-no" id="gfbNo" hidden><p>آسفين إن الشرح ما كفّاش. ابعتلنا وإحنا نساعدك خطوة بخطوة:</p>' +
    (wa ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa + '"' + N.ev("واتساب", "شرح مش مفيد") + ">كلّمنا واتساب</a>" : "") + "</div></div>";
  if (rel.length) html += '<section class="wrap wrap-n prel"><h2 class="sec-title">شروحات تانية</h2><div class="hlist glass">' + rel.map(function (g) {
    return '<a class="hrow" href="' + N.guideLink(g) + '"><span class="hrow-t"><b>' + esc(g.title) + "</b>" + (g.excerpt ? "<small>" + esc(g.excerpt) + "</small>" : "") + '</span><span class="hrow-a">←</span></a>';
  }).join("") + "</div></section>";
  html += "</main>" + N.footer() + N.floating();
  document.getElementById("app").innerHTML = html;

  document.querySelectorAll("[data-fb]").forEach(function (b) {
    b.addEventListener("click", function () {
      var yes = b.getAttribute("data-fb") === "yes";
      document.getElementById("gfb").innerHTML = "<b>" + (yes ? "شكراً! مبسوطين إن الشرح فادك." : "شكراً على رأيك.") + "</b>";
      if (!yes) document.getElementById("gfbNo").hidden = false;
    });
  });
  N.after();
})();
