// صفحة المقال: بتقرا المقال من posts.js حسب ?slug= في الرابط
(function () {
  var N = window.NBX, S = N.S, esc = N.esc, POSTS = N.POSTS, SITE = "https://nibrix.github.io/";
  var m = location.search.match(/[?&]slug=([^&#]+)/);
  var slug = m ? decodeURIComponent(m[1]) : "";
  var P = POSTS.filter(function (p) { return p.slug === slug; })[0];
  function setMeta(sel, attr, val) { var el = document.querySelector(sel); if (el) el.setAttribute(attr, val); }
  function abs(u) { return !u ? "" : /^https?:/.test(u) ? u : SITE + String(u).replace(/^\//, ""); }
  var html = N.isPreview ? '<div class="preview-bar">ده وضع معاينة للتعديلات اللي لسه ما اتنشرتش</div>' : "";
  html += N.nav(false);

  if (!P) {
    html += '<main class="page" style="text-align:center"><h1>المقال ده مش موجود</h1><p>يمكن الرابط اتغيّر أو المقال اتشال.</p><p><a class="btn btn-main" href="blog.html" style="text-decoration:none">كل المقالات</a></p></main>' + N.footer();
    document.getElementById("app").innerHTML = html; N.after();
    document.title = "المقال مش موجود | مدونة نيبركس";
    var r = document.createElement("meta"); r.name = "robots"; r.content = "noindex"; document.head.appendChild(r);
    return;
  }

  var url = SITE + "post.html?slug=" + encodeURIComponent(P.slug);
  var title = P.title + " | مدونة نيبركس";
  var desc = P.excerpt || String(P.body || "").replace(/[#>*\-\[\]()!{}]/g, " ").replace(/\s+/g, " ").slice(0, 155);
  document.title = title;
  setMeta('meta[name="description"]', "content", desc);
  setMeta('link[rel="canonical"]', "href", url);
  setMeta('meta[property="og:title"]', "content", P.title);
  setMeta('meta[property="og:description"]', "content", desc);
  setMeta('meta[property="og:type"]', "content", "article");
  if (P.cover) setMeta('meta[property="og:image"]', "content", abs(P.cover));
  var ld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: P.title, description: desc, datePublished: P.date, dateModified: P.updated || P.date,
    mainEntityOfPage: url, image: P.cover ? abs(P.cover) : SITE + "og.png", inLanguage: "ar",
    author: { "@type": "Organization", name: S.name || "Nibrix", url: SITE }, publisher: { "@type": "Organization", name: S.name || "Nibrix", logo: { "@type": "ImageObject", url: SITE + "icon-512.png" } } };
  var sj = document.createElement("script"); sj.type = "application/ld+json"; sj.textContent = JSON.stringify(ld); document.head.appendChild(sj);

  var related = POSTS.filter(function (x) { return x.slug !== P.slug && x.category && x.category === P.category; });
  related = related.concat(POSTS.filter(function (x) { return x.slug !== P.slug && related.indexOf(x) < 0; })).slice(0, 3);

  html += '<main class="post"><div class="wrap wrap-n"><nav class="crumbs" aria-label="مسار الصفحة"><a href="/">الرئيسية</a><span>›</span><a href="blog.html">المدونة</a><span>›</span><b>' + esc(P.title) + "</b></nav>" +
    '<header class="post-h">' + (P.category ? '<span class="postc-k">' + esc(P.category) + "</span>" : "") + "<h1>" + esc(P.title) + "</h1>" +
    (P.excerpt ? '<p class="lead">' + esc(P.excerpt) + "</p>" : "") +
    '<div class="post-meta"><span>' + esc(S.nameAr || S.name || "نيبركس") + "</span><span>" + N.fmtDate(P.date) + "</span><span>" + N.readMins(P.body) + '</span></div></header>' +
    (P.cover ? '<figure class="post-cov"><img src="' + NBXU(P.cover) + '" alt="' + esc(P.title) + '"></figure>' : "") +
    '<article class="post-body">' + N.md(P.body) + "</article>" +
    (P.product && P.body.indexOf("{{product:" + P.product + "}}") < 0 ? '<div class="post-end">' + N.md("{{product:" + P.product + "}}") + "</div>" : "") +
    '<div class="post-share"><span>عجبك المقال؟ شاركه:</span><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(P.title + " " + url) + '"' + N.ev("مشاركة مقال", P.title) + '>واتساب</a>' +
    '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + '">فيسبوك</a>' +
    '<button class="btn btn-ghost btn-sm" type="button" id="copyLink">نسخ الرابط</button></div></div>';
  if (related.length) html += '<section class="wrap prel"><h2 class="sec-title">مقالات تانية</h2><div class="pgrid2">' + related.map(N.postCard).join("") + "</div></section>";
  html += "</main>" + N.footer() + N.floating();
  document.getElementById("app").innerHTML = html;

  var cb = document.getElementById("copyLink");
  if (cb) cb.addEventListener("click", function () {
    try { navigator.clipboard.writeText(url); cb.textContent = "اتنسخ ✓"; setTimeout(function () { cb.textContent = "نسخ الرابط"; }, 2000); } catch (e) { prompt("انسخ الرابط:", url); }
  });
  N.after();
})();
