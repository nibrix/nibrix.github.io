// صفحة الأسعار: الباقات من بيانات كل منتج (لوحة التحكم ← المنتجات ← الباقات والأسعار)
(function () {
  var N = window.NBX, D = N.D, S = N.S, esc = N.esc;
  var C = (D.categories || []).slice();
  var P = (D.programs || []).filter(function (p) { return p.visible !== false; });
  var known = {}; C.forEach(function (c) { known[c.id] = 1; });
  if (P.some(function (p) { return !known[p.category]; })) C.push({ id: "_other", name: "أخرى" });
  function inCat(c) { return P.filter(function (p) { return c.id === "_other" ? !known[p.category] : p.category === c.id; }); }
  var pays = (S.payments || []).filter(Boolean);
  var wa = N.waLink("السلام عليكم، عايز أستفسر عن الأسعار");
  var custom = N.waLink("السلام عليكم، عايز برنامج مخصوص لشغلي");

  var html = N.isPreview ? '<div class="preview-bar">ده وضع معاينة للتعديلات اللي لسه ما اتنشرتش</div>' : "";
  html += N.nav(false);
  html += '<main><section class="hhero prhero"><div class="wrap"><h1 class="rv">الأسعار والباقات</h1><p class="rv">' + esc(S.pricingNote || "أسعار واضحة لكل منتج. اختار اللي يناسبك، واطلبه على واتساب في دقيقة.") + "</p>" +
    (C.filter(function (c) { return inCat(c).length; }).length > 1 ? '<div class="hchips rv"><button type="button" class="hchip on" data-c="">الكل</button>' +
      C.filter(function (c) { return inCat(c).length; }).map(function (c) { return '<button type="button" class="hchip" data-c="' + esc(c.id) + '">' + esc(c.name) + "</button>"; }).join("") + "</div>" : "") +
    "</div></section>";

  html += '<section class="wrap prlist">' + P.map(function (p) {
    var cid = known[p.category] ? p.category : "_other";
    return '<div class="prrow rv" data-c="' + esc(cid) + '" style="--c:' + esc(p.color || "#34d399") + '"><div class="prhead">' +
      '<span class="picon">' + (p.icon ? '<img src="' + esc(p.icon) + '" alt="">' : esc(p.name.charAt(0))) + "</span>" +
      "<div><h2>" + esc(p.name) + (p.nameEn ? ' <small>' + esc(p.nameEn) + "</small>" : "") + "</h2><p>" + esc(p.short || "") + '</p></div><a class="prmore" href="' + N.plink(p) + '">التفاصيل ←</a></div>' +
      '<div class="plans">' + N.plansHtml(p) + "</div></div>";
  }).join("") + "</section>";

  // طرق الدفع وإزاي تطلب
  html += '<section class="wrap"><div class="prgrid2"><div class="glass prbox rv"><h3>طرق الدفع</h3>' +
    (pays.length ? '<div class="paychips">' + pays.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>" : "<p>هنتفق معاك على طريقة الدفع المناسبة ليك على واتساب.</p>") +
    '<p class="prsmall">محدش من نيبركس هيطلب منك باسورد أو بيانات بطاقة بنكية في رسالة.</p></div>' +
    '<div class="glass prbox rv"><h3>بتطلب إزاي؟</h3><ol class="prsteps"><li>اختار المنتج والباقة ودوس «اطلب».</li><li>هيفتحلك واتساب برسالة جاهزة، ابعتها ونتفق على الدفع.</li><li>بعد الدفع هيوصلك مفتاح أو كود التفعيل، والشرح لو احتجته.</li></ol>' +
    '<a href="help.html" class="prsmall-link">شروحات التفعيل والتسطيب ←</a></div></div></section>';

  // أسئلة الدفع
  var faq = [
    ["بعد ما أدفع، الكود بيوصل إمتى؟", "بنبعت مفتاح أو كود التفعيل على واتساب بعد تأكيد الدفع، وغالباً في نفس اليوم."],
    ["المفتاح بيشتغل على كام جهاز؟", "مفتاح برامج الأعمال مربوط بالجهاز اللي اتعمل له. لو محتاج أكتر من جهاز أو فرع، قولّنا ونعملك عرض مناسب."],
    ["لو غيّرت جهازي أعمل إيه؟", "كلّمنا قبل ما تغيّر الجهاز أو تعمل فورمات، ونساعدك تنقل التفعيل وبياناتك."],
    ["ينفع برنامج مخصوص لشغلي؟", "أيوه. ابعتلنا تفاصيل نشاطك واللي محتاجه، ونقولك التكلفة والمدة."]
  ];
  html += '<section class="wrap"><h2 class="sec-title rv">أسئلة عن الدفع والتفعيل</h2><div class="pfaq rv">' + faq.map(function (f, i) {
    return "<details" + (i === 0 ? " open" : "") + "><summary>" + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>";
  }).join("") + "</div>";
  html += '<div class="glass hcta rv"><div><h3>محتاج برنامج مخصوص؟</h3><p>بنعمل برامج حسب احتياج نشاطك بالظبط، بنفس جودة منتجاتنا.</p></div>' +
    (custom ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + custom + '"' + N.ev("واتساب", "برنامج مخصوص") + ">اطلب عرض سعر</a>" : "") + "</div></section>";
  html += "</main>" + N.footer() + N.floating();
  document.getElementById("app").innerHTML = html;

  document.querySelectorAll(".hchip").forEach(function (b) {
    b.addEventListener("click", function () {
      var c = b.getAttribute("data-c");
      document.querySelectorAll(".hchip").forEach(function (x) { x.classList.toggle("on", x === b); });
      document.querySelectorAll(".prrow").forEach(function (r) { r.style.display = !c || r.getAttribute("data-c") === c ? "" : "none"; });
    });
  });
  N.after();
})();
