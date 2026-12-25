// صفحة المدونة: كل المقالات من posts.js مع بحث وتصنيفات
(function () {
  var N = window.NBX, S = N.S, esc = N.esc, POSTS = N.POSTS;
  var html = N.isPreview ? '<div class="preview-bar">ده وضع معاينة للتعديلات اللي لسه ما اتنشرتش</div>' : "";
  html += N.nav(false);
  html += '<main><section class="bhero"><div class="wrap"><h1 class="rv">مدونة ' + esc(S.nameAr || S.name || "نيبركس") + '</h1><p class="rv">نصايح عملية لأصحاب المحلات والورش، وأفكار لسهرات أحلى، وأخبار منتجاتنا.</p></div></section>';
  html += '<section class="wrap blist">';
  if (!POSTS.length) {
    html += '<p class="pnone">لسه مفيش مقالات. ارجع قريب.</p>';
  } else {
    var cats = []; POSTS.forEach(function (p) { if (p.category && cats.indexOf(p.category) < 0) cats.push(p.category); });
    var lead = POSTS[0];
    html += '<a class="glass blead rv" href="' + N.postLink(lead) + '"' + N.ev("فتح مقال", lead.title) + '>' + N.cover(lead, true) + '<div class="blead-b"><span class="postc-k">أحدث مقال' + (lead.category ? " · " + esc(lead.category) : "") + "</span><h2>" +
      esc(lead.title) + "</h2><p>" + esc(lead.excerpt || "") + '</p><span class="postc-m">' + N.fmtDate(lead.date) + " · " + N.readMins(lead.body) + '</span><span class="more">اقرا المقال ←</span></div></a>';
    html += '<div class="ptools"><div class="psearch"><input id="bSearch" type="search" placeholder="دوّر في المقالات…" aria-label="بحث في المقالات"></div>' +
      (cats.length > 1 ? '<div class="cat-tabs"><button type="button" class="cat-tab on" data-c="">الكل <b>' + POSTS.length + "</b></button>" +
        cats.map(function (c) { return '<button type="button" class="cat-tab" data-c="' + esc(c) + '">' + esc(c) + " <b>" + POSTS.filter(function (p) { return p.category === c; }).length + "</b></button>"; }).join("") + "</div>" : "") + "</div>";
    html += '<div class="pgrid2" id="bGrid">' + POSTS.map(function (p) {
      return N.postCard(p).replace('<a class="glass postc rv"', '<a class="glass postc rv" data-c="' + esc(p.category || "") + '" data-q="' + esc((p.title + " " + (p.excerpt || "") + " " + (p.category || "")).toLowerCase()) + '"');
    }).join("") + '</div><p class="pnone" id="bNone" hidden>مفيش مقالات بالكلمة دي.</p>';
  }
  html += "</section></main>" + N.footer() + N.floating();
  document.getElementById("app").innerHTML = html;

  var q = document.getElementById("bSearch"), cur = "";
  function norm(t) { return String(t || "").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 1632); }); }
  function apply() {
    var s = norm(q ? q.value.trim() : ""), n = 0;
    document.querySelectorAll("#bGrid .postc").forEach(function (c) {
      var ok = (!cur || c.getAttribute("data-c") === cur) && (!s || norm(c.getAttribute("data-q")).indexOf(s) > -1);
      c.style.display = ok ? "" : "none"; if (ok) n++;
    });
    var none = document.getElementById("bNone"); if (none) none.hidden = n > 0;
  }
  if (q) q.addEventListener("input", apply);
  document.querySelectorAll(".cat-tab").forEach(function (b) {
    b.addEventListener("click", function () { cur = b.getAttribute("data-c"); document.querySelectorAll(".cat-tab").forEach(function (x) { x.classList.toggle("on", x === b); }); apply(); });
  });
  N.after();
})();
