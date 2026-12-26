// بيملا بيانات التواصل والمنتجات في صفحات المعلومات من data.js (نفس بيانات لوحة التحكم)
(function () {
  if (window.NBXL) window.NBXL.run();
  var D = window.SITE_DATA || { site: {}, programs: [], categories: [] };
  var S = D.site || {};
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var wa = String(S.whatsapp || "").replace(/\D/g, "");
  document.querySelectorAll("[data-fill]").forEach(function (el) {
    var k = el.getAttribute("data-fill");
    if (k === "whatsapp" && wa) { el.href = "https://wa.me/" + wa + "?text=" + encodeURIComponent(S.whatsappMessage || ""); el.textContent = "+" + wa; }
    else if (k === "email" && S.email) { el.href = "mailto:" + S.email; el.textContent = S.email; }
    else if (k === "phone" && S.phone) { el.href = "tel:" + S.phone; el.textContent = S.phone; }
    else if (k === "year") { el.textContent = new Date().getFullYear(); }
    else if (k === "logo" && S.logo) { el.outerHTML = /^(https?:\/\/|\/|[\w.\/-]+$)/i.test(S.logo) ? '<img src="' + esc(S.logo) + '" alt="">' : el.outerHTML; }
  });
  document.querySelectorAll("[data-hide-empty]").forEach(function (el) {
    var k = el.getAttribute("data-hide-empty");
    if (!S[k]) el.style.display = "none";
  });
  var list = document.getElementById("productList");
  if (list) {
    var cats = {}; (D.categories || []).forEach(function (c) { cats[c.id] = c.name; });
    list.innerHTML = (D.programs || []).filter(function (p) { return p.visible !== false; }).map(function (p) {
      return '<li><b><a href="product.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + "</a></b>" + (p.nameEn ? " (" + esc(p.nameEn) + ")" : "") +
        (cats[p.category] ? " — " + esc(cats[p.category]) : "") + "<br>" + esc(p.short || "") + "</li>";
    }).join("");
  }
})();
