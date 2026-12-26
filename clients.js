// صفحة عملاؤنا: العملاء والآراء وصور الشغل من لوحة التحكم (بيانات الموقع ← عملاؤنا / صور من شغلنا / آراء العملاء)
(function () {
  var N = window.NBX, D = N.D, S = N.S, esc = N.esc;
  var P = (D.programs || []).filter(function (p) { return p.visible !== false; });
  var CL = N.clients();
  var T = (S.testimonials || []).filter(function (t) { return t && t.text; });
  var G = (S.gallery || []).filter(function (g) { return g && g.image; });
  function prodOf(c) { return P.filter(function (p) { return N.prodMatch(c, p); })[0]; }
  var used = []; CL.forEach(function (c) { var p = prodOf(c); if (p && used.indexOf(p) < 0) used.push(p); });
  var join = N.waLink("السلام عليكم، عايز أبدأ أستخدم برامج نيبركس");

  var html = N.isPreview ? '<div class="preview-bar">ده وضع معاينة للتعديلات اللي لسه ما اتنشرتش</div>' : "";
  html += N.nav(false);
  html += '<main><section class="hhero clhero"><div class="wrap"><h1 class="rv">عملاؤنا</h1><p class="rv">' +
    (CL.length ? "محلات وورش وشركات بتعتمد على منتجات " + esc(S.nameAr || S.name || "نيبركس") + " في شغلها كل يوم." : "نيبركس لسه في بدايتها، وكل عميل بينضم بيفرق معانا.") + "</p>" +
    (CL.length ? '<div class="hstats clstats rv"><div><b>' + CL.length + "</b><span>" + (CL.length === 1 ? "عميل" : "عملاء") + "</span></div>" +
      (used.length ? "<div><b>" + used.length + "</b><span>منتجات مستخدمة</span></div>" : "") +
      (T.length ? "<div><b>" + T.length + "</b><span>آراء</span></div>" : "") + "</div>" : "") +
    "</div></section>";

  html += '<section class="wrap clbody">';
  if (CL.length) {
    html += (used.length > 1 ? '<div class="hchips rv" style="justify-content:flex-start;margin-bottom:18px"><button type="button" class="hchip on" data-p="">الكل</button>' +
      used.map(function (p) { return '<button type="button" class="hchip" data-p="' + esc(p.id) + '">' + esc(p.name) + "</button>"; }).join("") + "</div>" : "") +
      '<div class="clgrid">' + CL.map(function (c) {
        var p = prodOf(c);
        var inner = N.clientLogo(c) + '<b class="cname">' + esc(c.name) + "</b>" + (c.type ? "<small>" + esc(c.type) + "</small>" : "") +
          (p ? '<span class="cprod" style="--c:' + NBXC(p.color, "#34d399") + '">' + esc(p.name) + "</span>" : "");
        return c.link ? '<a class="glass ccard rv" data-p="' + esc(p ? p.id : "") + '" href="' + NBXU(c.link) + '" target="_blank" rel="noopener nofollow">' + inner + "</a>"
          : '<div class="glass ccard rv" data-p="' + esc(p ? p.id : "") + '">' + inner + "</div>";
      }).join("") + "</div>";
  }
  if (T.length) {
    html += '<h2 class="sec-title rv" style="margin-top:40px">قالوا عننا</h2><div class="tgrid">' + T.map(function (t) {
      return '<figure class="glass tcard rv"><blockquote>' + esc(t.text) + "</blockquote><figcaption><b>" + esc(t.name || "عميل") + "</b>" + (t.product ? "<span>" + esc(t.product) + "</span>" : "") + "</figcaption></figure>";
    }).join("") + "</div>";
  }
  if (G.length) {
    html += '<h2 class="sec-title rv" style="margin-top:40px">من شغلنا</h2><div class="clgal">' + G.map(function (g, i) {
      return '<figure class="rv"><button type="button" class="gshot" data-i="' + i + '"><img src="' + NBXU(g.image) + '" alt="' + esc(g.caption || "") + '" loading="lazy"></button>' + (g.caption ? "<figcaption>" + esc(g.caption) + "</figcaption>" : "") + "</figure>";
    }).join("") + "</div>";
  }
  if (!CL.length && !T.length && !G.length) {
    html += '<div class="glass clempty rv"><h2>كن من أول عملائنا</h2><p>بنشتغل مع كل عميل جديد بنفسنا: بنساعده يسطّب ويبدأ، وبنسمع ملاحظاته ونطوّر البرنامج على أساسها.</p>' +
      '<ul><li>تسطيب وتجهيز البرنامج معاك خطوة بخطوة</li><li>دعم مباشر على واتساب</li><li>تحديثات مستمرة من غير ما بياناتك تضيع</li></ul>' +
      '<div class="actions" style="justify-content:flex-start">' + (join ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + join + '"' + N.ev("واتساب", "عملاؤنا") + ">ابدأ معانا</a>" : "") +
      '<a class="btn btn-ghost" href="/#products">شوف منتجاتنا</a></div></div>';
  } else {
    html += '<div class="glass hcta rv"><div><h3>عايز تكون من عملائنا؟</h3><p>اختار البرنامج اللي يناسب شغلك، وإحنا نساعدك تبدأ من أول يوم.</p></div>' +
      (join ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + join + '"' + N.ev("واتساب", "عملاؤنا") + ">كلّمنا واتساب</a>" : "") + "</div>";
  }
  html += "</section></main>" + N.footer() + N.floating();
  document.getElementById("app").innerHTML = html;

  document.querySelectorAll(".hchip[data-p]").forEach(function (b) {
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-p");
      document.querySelectorAll(".hchip[data-p]").forEach(function (x) { x.classList.toggle("on", x === b); });
      document.querySelectorAll(".ccard").forEach(function (c) { c.style.display = !v || c.getAttribute("data-p") === v ? "" : "none"; });
    });
  });
  var lb = document.getElementById("lb"), lbi = lb && lb.querySelector("img");
  document.addEventListener("click", function (e) {
    var s = e.target.closest(".gshot");
    if (s && lb) { lbi.src = G[+s.dataset.i].image; lb.classList.add("show"); return; }
    if (e.target.closest("#lb")) lb.classList.remove("show");
  });
  N.after();
})();
