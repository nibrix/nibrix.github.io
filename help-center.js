// مركز المساعدة: كل الشروحات من help.js — بحث، وتصفح حسب المنتج، وحسب الموضوع
(function () {
  var N = window.NBX, D = N.D, S = N.S, esc = N.esc, HELP = N.HELP;
  var P = (D.programs || []).filter(function (p) { return p.visible !== false; });
  var pm = location.search.match(/[?&]p=([^&#]+)/), selP = pm ? decodeURIComponent(pm[1]) : "";
  function norm(t) { return String(t || "").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 1632); }); }
  function picon(p) { return '<span class="picon" style="--c:' + NBXC(p.color, "#34d399") + '">' + (p.icon ? '<img src="' + NBXU(p.icon) + '" alt="">' : esc(p.name.charAt(0))) + "</span>"; }
  var docI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>';
  function row(g) {
    return '<a class="hrow" href="' + N.guideLink(g) + '" data-q="' + esc(norm(g.title + " " + (g.excerpt || "") + " " + (g.category || "") + " " + (g.body || ""))) + '"' + N.ev("فتح شرح", g.title) + ">" +
      '<span class="hrow-i">' + docI + '</span><span class="hrow-t"><b>' + esc(g.title) + "</b>" + (g.excerpt ? "<small>" + esc(g.excerpt) + "</small>" : "") + '</span><span class="hrow-a">←</span></a>';
  }
  var cats = []; HELP.forEach(function (g) { var c = g.category || "عام"; if (cats.indexOf(c) < 0) cats.push(c); });
  var list = selP ? HELP.filter(function (g) { var ps = g.products || []; return ps.indexOf(selP) > -1 || !ps.length; }) : HELP;
  var selProd = P.filter(function (p) { return p.id === selP; })[0];
  var wa = N.waLink("السلام عليكم، محتاج مساعدة" + (selProd ? " في " + selProd.name : ""));

  var html = N.isPreview ? '<div class="preview-bar">ده وضع معاينة للتعديلات اللي لسه ما اتنشرتش</div>' : "";
  html += N.nav(false);
  html += '<main><section class="hhero"><div class="wrap"><h1 class="rv">' + (selProd ? "مساعدة " + esc(selProd.name) : "إزاي نقدر نساعدك؟") + "</h1>" +
    '<p class="rv">' + (selProd ? "كل الشروحات الخاصة بـ" + esc(selProd.name) + "، والشروحات العامة." : "شروحات بالخطوات للتحميل والتسطيب والتفعيل وحل المشاكل.") + "</p>" +
    '<div class="hsearch rv"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="hSearch" type="search" placeholder="اكتب مشكلتك… مثلاً: تفعيل، 32 بت، مش بيفتح" aria-label="بحث في الشروحات"></div>' +
    (cats.length > 1 ? '<div class="hchips rv">' + cats.map(function (c) { return '<button type="button" class="hchip" data-c="' + esc(c) + '">' + esc(c) + "</button>"; }).join("") + "</div>" : "") +
    "</div></section>";

  html += '<section class="wrap hbody">';
  if (!HELP.length) {
    html += '<p class="pnone">لسه مفيش شروحات. كلّمنا على واتساب وهنساعدك على طول.</p>';
  } else {
    // تصفح حسب المنتج
    var withG = P.filter(function (p) { return N.guidesFor(p.id).length; });
    if (!selP && withG.length) {
      html += '<div class="hprods rv"><h2 class="sec-title">اختار المنتج</h2><div class="hpgrid">' +
        withG.map(function (p) {
          var n = N.guidesFor(p.id).length;
          return '<a class="glass hpc" href="help.html?p=' + encodeURIComponent(p.id) + (N.isPreview ? "&preview=1" : "") + '">' + picon(p) + "<b>" + esc(p.name) + "</b><small>" + n + (n === 1 ? " شرح" : n === 2 ? " شرحين" : " شروحات") + "</small></a>";
        }).join("") + "</div></div>";
    }
    if (selP) html += '<p class="hback"><a href="help.html' + (N.isPreview ? "?preview=1" : "") + '">→ كل الشروحات</a></p>';
    // حسب الموضوع
    html += '<div id="hGroups">' + cats.map(function (c) {
      var g = list.filter(function (x) { return (x.category || "عام") === c; });
      return g.length ? '<div class="hgroup rv" data-c="' + esc(c) + '"><h2 class="sec-title">' + esc(c) + '</h2><div class="hlist glass">' + g.map(row).join("") + "</div></div>" : "";
    }).join("") + '</div><p class="pnone" id="hNone" hidden>ملقناش شرح بالكلمة دي. جرّب كلمة تانية، أو كلّمنا على واتساب.</p>';
  }
  html += '<div class="glass hcta rv"><div><h3>ملقتش اللي بتدوّر عليه؟</h3><p>ابعتلنا مشكلتك على واتساب، ومعاها صورة من الشاشة لو ينفع، وهنرد عليك في أقرب وقت.</p></div>' +
    (wa ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa + '"' + N.ev("واتساب", "مركز المساعدة") + ">كلّمنا واتساب</a>" : '<a class="btn btn-main" href="contact.html">تواصل معانا</a>') + "</div>";
  html += "</section></main>" + N.footer() + N.floating();
  document.getElementById("app").innerHTML = html;

  var q = document.getElementById("hSearch"), curC = "";
  function apply() {
    var s = norm(q ? q.value.trim() : ""), any = false;
    document.querySelectorAll(".hgroup").forEach(function (grp) {
      var okC = !curC || grp.getAttribute("data-c") === curC, n = 0;
      grp.querySelectorAll(".hrow").forEach(function (r) {
        var ok = okC && (!s || r.getAttribute("data-q").indexOf(s) > -1); r.style.display = ok ? "" : "none"; if (ok) n++;
      });
      grp.style.display = n ? "" : "none"; if (n) any = true;
    });
    var pr = document.querySelector(".hprods"); if (pr) pr.style.display = (s || curC) ? "none" : "";
    var none = document.getElementById("hNone"); if (none) none.hidden = any;
  }
  if (q) q.addEventListener("input", apply);
  document.querySelectorAll(".hchip").forEach(function (b) {
    b.addEventListener("click", function () {
      curC = curC === b.getAttribute("data-c") ? "" : b.getAttribute("data-c");
      document.querySelectorAll(".hchip").forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-c") === curC); });
      apply();
    });
  });
  var qm = location.search.match(/[?&]q=([^&#]+)/); if (qm && q) { q.value = decodeURIComponent(qm[1]); apply(); }
  N.after();
})();
