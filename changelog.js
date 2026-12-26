// صفحة «الجديد»: سجل تحديثات كل المنتجات (لوحة التحكم ← تبويب «الجديد»)
(function () {
  var N = window.NBX, D = N.D, S = N.S, esc = N.esc;
  var P = (D.programs || []).filter(function (p) { return p.visible !== false; });
  var ids = {}; P.forEach(function (p) { ids[p.id] = 1; });
  var U = N.UPD.filter(function (u) { return ids[u.product]; });
  var withUpd = P.filter(function (p) { return U.some(function (u) { return u.product === p.id; }); });
  var want = (location.search.match(/[?&]p=([^&]+)/) || [])[1];
  want = want ? decodeURIComponent(want) : "";
  if (want && !ids[want]) want = "";
  var MO = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

  var html = N.isPreview ? '<div class="preview-bar">ده وضع معاينة للتعديلات اللي لسه ما اتنشرتش</div>' : "";
  html += N.nav(false);
  html += '<main><section class="hhero"><div class="wrap"><h1 class="rv">الجديد في نيبركس</h1>' +
    '<p class="rv">كل إصدار جديد وكل تحسين وكل إصلاح في برامجنا وألعابنا، بتاريخه. بنطوّر منتجاتنا باستمرار بناءً على كلامكم.</p>' +
    (withUpd.length > 1 ? '<div class="hchips rv"><button type="button" class="hchip' + (want ? "" : " on") + '" data-p="">الكل</button>' +
      withUpd.map(function (p) { return '<button type="button" class="hchip' + (want === p.id ? " on" : "") + '" data-p="' + esc(p.id) + '">' + esc(p.name) + "</button>"; }).join("") + "</div>" : "") +
    "</div></section>";

  html += '<div class="wrap clgrid"><section class="cllist" id="clList">';
  if (U.length) {
    var lastKey = "";
    U.forEach(function (u) {
      var m = String(u.date).match(/^(\d{4})-(\d{2})/), key = m ? m[1] + m[2] : "";
      if (key !== lastKey) { html += '<h2 class="clmonth" data-m="' + key + '">' + (m ? MO[+m[2] - 1] + " " + m[1] : "") + "</h2>"; lastKey = key; }
      html += '<div class="clitem" data-p="' + esc(u.product) + '" data-m="' + key + '">' + N.updItem(u, true) + "</div>";
    });
    html += '<div class="empty-cl" id="clEmpty" hidden>مفيش تحديثات للمنتج ده لسه.</div>';
  } else {
    html += '<div class="glass empty-cl"><b>لسه بنجهّز سجل التحديثات</b><p>أول ما ننزّل إصدار جديد من أي منتج هيظهر هنا. لحد دلوقتي، دي أحدث الإصدارات المتاحة من كل منتج.</p></div>';
  }
  html += "</section>";

  // أحدث إصدار من كل منتج
  html += '<aside class="clside"><div class="glass clbox"><h3>أحدث الإصدارات</h3><div class="clvers">' + P.map(function (p) {
    var f = N.freshUpdate(p.id);
    return '<a href="' + N.plink(p) + '" style="--c:' + NBXC(p.color, "#34d399") + '"><span class="picon">' + (p.icon ? '<img src="' + NBXU(p.icon) + '" alt="">' : esc(p.name.charAt(0))) + "</span>" +
      "<span class=\"clv-t\"><b>" + esc(p.name) + "</b>" + (f ? '<small class="clv-new">' + (f.kind === "launch" ? "جديد" : "اتحدّث") + " " + N.fmtDate(f.date) + "</small>" : "<small>" + esc(p.platform || "") + "</small>") + "</span>" +
      (p.version ? '<span class="clv-v" dir="ltr">v' + esc(String(p.version).replace(/^v/i, "")) + "</span>" : "") + "</a>";
  }).join("") + "</div></div>" +
    '<div class="glass clbox"><h3>عندك فكرة أو مشكلة؟</h3><p>أغلب التحديثات بتيجي من اقتراحات العملاء. قولّنا محتاج إيه في البرنامج أو اللعبة.</p>' +
    (N.waLink() ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + N.waLink("السلام عليكم، عندي اقتراح لنيبركس: ") + '"' + N.ev("اقتراح", "صفحة الجديد") + ">ابعت اقتراحك</a>" : "") + "</div></aside></div>";
  html += "</main>" + N.footer() + N.floating();
  document.getElementById("app").innerHTML = html;

  // فلترة حسب المنتج
  function filter(pid) {
    var shown = {}, any = false;
    document.querySelectorAll(".clitem").forEach(function (el) {
      var ok = !pid || el.dataset.p === pid; el.hidden = !ok;
      if (ok) { shown[el.dataset.m] = 1; any = true; el.querySelector(".upd").classList.add("in"); }
    });
    document.querySelectorAll(".clmonth").forEach(function (h) { h.hidden = !shown[h.dataset.m]; });
    var e = document.getElementById("clEmpty"); if (e) e.hidden = any;
    document.querySelectorAll(".hchip").forEach(function (b) { b.classList.toggle("on", b.dataset.p === pid); });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".hchip"); if (!b) return;
    filter(b.dataset.p);
    var q = (b.dataset.p ? "?p=" + encodeURIComponent(b.dataset.p) : "") + (N.isPreview ? (b.dataset.p ? "&" : "?") + "preview=1" : "");
    history.replaceState(null, "", "changelog.html" + q);
  });
  if (want) filter(want);
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView({ block: "center" }); }, 50); }
  N.after();
})();
