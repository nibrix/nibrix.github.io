// تأمين: لوحة التحكم ما تشتغلش جوه صفحة تانية (حماية من خدعة الـ clickjacking)
if (window.top !== window.self) { try { window.top.location = window.self.location.href; } catch (e) {} document.documentElement.innerHTML = ""; throw new Error("framed"); }
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var published = clone(window.SITE_DATA || { site: {}, programs: [] });
  var data;
  var current = 0;           // البرنامج المفتوح للتعديل
  var postsPub = clone(window.SITE_POSTS || []);
  var posts = clone(postsPub);
  var curPost = 0;
  var helpPub = clone(window.SITE_HELP || []);
  var guides = clone(helpPub);
  var curGuide = 0;
  var relAssets = null;      // ملفات Releases اللي اتجابت من GitHub في الجلسة دي
  var imgCache = {};         // صور اترفعت في الجلسة دي (للمعاينة قبل ما الموقع يتحدّث)
  var gh = loadGh();

  // ---------- أدوات عامة ----------
  function toast(msg, err) {
    var t = $("#toast"); t.textContent = msg; t.className = "toast" + (err ? " err" : "");
    t.style.display = "block"; clearTimeout(t._h); t._h = setTimeout(function () { t.style.display = "none"; }, 4200);
  }
  function src(p) { return imgCache[p] || p; }
  var saveTimer;
  function saveDraft() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem("site_draft", JSON.stringify(data)); } catch (e) {}
      $("#draftBanner").classList.add("on");
    }, 300);
  }
  function clearDraft() { try { localStorage.removeItem("site_draft"); localStorage.removeItem("posts_draft"); localStorage.removeItem("help_draft"); } catch (e) {} $("#draftBanner").classList.remove("on"); }
  var postTimer;
  function savePostsDraft() {
    clearTimeout(postTimer);
    postTimer = setTimeout(function () {
      try { localStorage.setItem("posts_draft", JSON.stringify(posts)); } catch (e) {}
      $("#draftBanner").classList.add("on");
    }, 300);
  }
  var helpTimer;
  function saveHelpDraft() {
    clearTimeout(helpTimer);
    helpTimer = setTimeout(function () {
      try { localStorage.setItem("help_draft", JSON.stringify(guides)); } catch (e) {}
      $("#draftBanner").classList.add("on");
    }, 300);
  }
  function serializeHelp(g) { return "window.SITE_HELP = " + JSON.stringify(g, null, 2) + ";\n"; }
  function serializePosts(p) { return "window.SITE_POSTS = " + JSON.stringify(p, null, 2) + ";\n"; }
  function serialize(d) { return "window.SITE_DATA = " + JSON.stringify(d, null, 2) + ";\n"; }
  function parseDataJs(txt) {
    var i = txt.indexOf("=");
    return JSON.parse(txt.slice(i + 1).trim().replace(/;\s*$/, ""));
  }
  function slug(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  // ---------- GitHub ----------
  function loadGh() {
    var g = {};
    try { g = JSON.parse(localStorage.getItem("gh_cfg") || "{}"); } catch (e) {}
    if (!g.owner && /\.github\.io$/.test(location.hostname)) {
      g.owner = location.hostname.split(".")[0];
      var seg = location.pathname.split("/").filter(Boolean)[0];
      g.repo = seg && !/\.html$/.test(seg) ? seg : location.hostname;
    }
    g.branch = g.branch || "main";
    g.token = ssGet("gh_tok") || "";
    return g;
  }
  function ssGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function ssSet(k, v) { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} }
  // بيحفظ بيانات الربط على الجهاز. التوكن نفسه عمره ما بيتحفظ مكشوف: يا متشفّر بالكود السري، يا مش متحفظ خالص.
  function saveGh() {
    var o = { owner: gh.owner, repo: gh.repo, branch: gh.branch, ok: !!gh.ok };
    if (gh.enc) o.enc = gh.enc;
    try { localStorage.setItem("gh_cfg", JSON.stringify(o)); } catch (e) {}
    ssSet("gh_tok", gh.token || null);
  }
  function ghReady() { return !!(gh.owner && gh.repo && gh.token && gh.ok); }
  function api(path, opt) {
    opt = opt || {};
    opt.headers = Object.assign({ "Authorization": "Bearer " + gh.token, "Accept": "application/vnd.github+json" }, opt.headers || {});
    return fetch("https://api.github.com/repos/" + gh.owner + "/" + gh.repo + path, opt).then(function (r) {
      if (r.status === 404 && opt.allow404) return null;
      if (!r.ok) return r.json().catch(function () { return {}; }).then(function (j) { throw new Error((j.message || "خطأ") + " (" + r.status + ")"); });
      return r.json();
    });
  }
  function b64utf8(str) {
    var bytes = new TextEncoder().encode(str), bin = "";
    for (var i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }
  function unb64utf8(b) {
    var bin = atob(b.replace(/\n/g, "")), arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(arr);
  }
  function getFile(path) {
    return api("/contents/" + path + "?ref=" + encodeURIComponent(gh.branch), { allow404: true });
  }
  function putFile(path, b64, msg) {
    return getFile(path).then(function (ex) {
      var body = { message: msg, content: b64, branch: gh.branch };
      if (ex && ex.sha) body.sha = ex.sha;
      return api("/contents/" + path, { method: "PUT", body: JSON.stringify(body), headers: { "Content-Type": "application/json" } });
    });
  }
  function setStatus() {
    var s = $("#ghStatus"); s.onclick = null; s.style.cursor = "";
    if (ghReady()) { s.textContent = "متوصل: " + gh.owner + "/" + gh.repo + (gh.enc ? " 🔒" : ""); s.className = "status ok"; }
    else if (gh.enc && !gh.token) { s.textContent = "🔒 مقفول — دوس هنا وافتح"; s.className = "status"; s.style.cursor = "pointer"; s.onclick = function () { Lock.show("unlock"); }; }
    else { s.textContent = "مش متوصل بـ GitHub"; s.className = "status"; }
  }
  function connect(silent) {
    gh.owner = $("#ghOwner").value.trim(); gh.repo = $("#ghRepo").value.trim();
    gh.branch = $("#ghBranch").value.trim() || "main"; gh.token = $("#ghToken").value.trim() || gh.token || "";
    if (!gh.owner || !gh.repo || !gh.token) { if (!silent) toast("كمّل اسم المستخدم والمستودع والتوكن", true); return Promise.resolve(false); }
    return api("").then(function (r) {
      if (r.permissions && r.permissions.push === false) throw new Error("التوكن ملوش صلاحية كتابة على المستودع");
      var fresh = !!$("#ghToken").value.trim();
      gh.ok = true; $("#ghToken").value = "";
      if (fresh) { gh.enc = null; saveGh(); Lock.setup(); }
      else saveGh();
      renderSec();
      setStatus();
      if (!silent) toast("تمام، اتربط بنجاح");
      return getFile("data.js").then(function (f) {
        if (f && f.content) { published = parseDataJs(unb64utf8(f.content)); if (!hasDraft()) { data = clone(published); renderAll(); } }
        return getFile("posts.js").then(function (pf) {
          if (pf && pf.content) { postsPub = parseDataJs(unb64utf8(pf.content)); if (!localStorage.getItem("posts_draft")) { posts = clone(postsPub); renderPosts(); } }
          return getFile("help.js").then(function (hf) {
            if (hf && hf.content) { helpPub = parseDataJs(unb64utf8(hf.content)); if (!localStorage.getItem("help_draft")) { guides = clone(helpPub); renderGuides(); } }
            return true;
          });
        }).catch(function () { return true; });
      });
    }).catch(function (e) {
      gh.ok = false; setStatus(); if (!silent) toast("الربط فشل: " + e.message, true); return false;
    });
  }


  // ---------- قفل لوحة التحكم بكود سري ----------
  // التوكن بيتشفّر بالكود السري (AES-GCM + PBKDF2) ومحدش يقدر يستخدمه من غير الكود، حتى لو حد فتح الجهاز أو قرا بيانات المتصفح.
  // واللوحة بتقفل لوحدها بعد 20 دقيقة من غير استخدام.
  var Lock = (function () {
    var IDLE_MIN = 20, ITER = 250000, last = Date.now(), mode = "";
    var te = new TextEncoder(), td = new TextDecoder();
    function b64(buf) { var b = new Uint8Array(buf), s = ""; for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s); }
    function unb64(t) { var s = atob(t), b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; }
    function key(pin, salt) {
      return crypto.subtle.importKey("raw", te.encode(pin), "PBKDF2", false, ["deriveKey"]).then(function (k) {
        return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt, iterations: ITER, hash: "SHA-256" }, k, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
      });
    }
    function enc(token, pin) {
      var salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
      return key(pin, salt).then(function (k) { return crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, k, te.encode(token)); })
        .then(function (c) { return { v: 1, s: b64(salt), i: b64(iv), c: b64(c), n: ITER }; });
    }
    function dec(e, pin) {
      return key(pin, unb64(e.s)).then(function (k) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(e.i) }, k, unb64(e.c)); })
        .then(function (p) { return td.decode(p); });
    }
    function fails() { try { return JSON.parse(localStorage.getItem("gh_fail") || '{"n":0,"t":0}'); } catch (e) { return { n: 0, t: 0 }; } }
    function setFails(f) { try { if (f) localStorage.setItem("gh_fail", JSON.stringify(f)); else localStorage.removeItem("gh_fail"); } catch (e) {} }
    function waitLeft() { var f = fails(); if (f.n < 5) return 0; var w = 30000 * Math.pow(2, Math.min(f.n - 5, 6)); return Math.max(0, f.t + w - Date.now()); }
    var box = $("#lockBox");
    function show(m) {
      mode = m; box.classList.add("on"); box.dataset.mode = m;
      $("#lkPin").value = ""; $("#lkPin2").value = ""; $("#lkMsg").textContent = "";
      $("#lkTitle").textContent = m === "unlock" ? "لوحة التحكم مقفولة" : (m === "change" ? "غيّر الكود السري" : "اعمل كود سري للوحة التحكم");
      $("#lkHint").textContent = m === "unlock" ? "اكتب الكود السري عشان تقدر تنشر وترفع صور." :
        "الكود ده بيقفل التوكن بتاعك على الجهاز ده. حتى لو حد مسك الموبايل أو اللابتوب، مش هيقدر ينشر أي حاجة من غيره. اختار كود من 6 أرقام أو حروف على الأقل، وما تقولوش لحد.";
      $("#lkPin2Row").hidden = m === "unlock"; $("#lkSession").hidden = m === "unlock"; $("#lkForget").hidden = m !== "unlock";
      setTimeout(function () { $("#lkPin").focus(); }, 50);
    }
    function hide() { box.classList.remove("on"); mode = ""; }
    function submit() {
      var pin = $("#lkPin").value, msg = $("#lkMsg");
      if (mode === "unlock") {
        var w = waitLeft(); if (w) { msg.textContent = "محاولات غلط كتير. استنى " + Math.ceil(w / 1000) + " ثانية وجرّب تاني."; return; }
        if (!pin) return;
        msg.textContent = "بفتح...";
        dec(gh.enc, pin).then(function (tok) {
          setFails(null); gh.token = tok; saveGh(); hide(); setStatus(); last = Date.now();
          connect(true); toast("اتفتحت");
        }).catch(function () {
          var f = fails(); f.n++; f.t = Date.now(); setFails(f);
          msg.textContent = "الكود غلط" + (f.n >= 5 ? ". استنى شوية قبل ما تجرّب تاني." : " (" + f.n + " من 5)");
        });
        return;
      }
      if (pin.length < 6) { msg.textContent = "الكود لازم يكون 6 أرقام أو حروف على الأقل"; return; }
      if (/^(\d)\1+$/.test(pin) || /^(123456|1234567|12345678|654321|000000|111111)$/.test(pin)) { msg.textContent = "الكود ده سهل يتخمّن، اختار كود تاني"; return; }
      if (pin !== $("#lkPin2").value) { msg.textContent = "الكودين مش زي بعض"; return; }
      if (!gh.token) { msg.textContent = "اربط GitHub الأول"; return; }
      msg.textContent = "بقفل التوكن...";
      enc(gh.token, pin).then(function (e) { gh.enc = e; saveGh(); hide(); setStatus(); toast("تمام، التوكن اتقفل بالكود السري"); renderSec(); });
    }
    function sessionOnly() {
      gh.enc = null; try { localStorage.setItem("gh_cfg", JSON.stringify({ owner: gh.owner, repo: gh.repo, branch: gh.branch, ok: false })); } catch (e) {}
      ssSet("gh_tok", gh.token || null); hide(); renderSec();
      toast("التوكن مش هيتحفظ على الجهاز. هتكتبه تاني لما تقفل الصفحة.");
    }
    $("#lkGo").addEventListener("click", submit);
    $("#lkPin").addEventListener("keydown", function (e) { if (e.key === "Enter") (mode === "unlock" ? submit() : $("#lkPin2").focus()); });
    $("#lkPin2").addEventListener("keydown", function (e) { if (e.key === "Enter") submit(); });
    $("#lkSession").addEventListener("click", sessionOnly);
    $("#lkForget").addEventListener("click", function () {
      if (!confirm("هتمسح الربط من الجهاز ده، وهتحتاج تحط التوكن تاني وتعمل كود جديد. موافق؟")) return;
      $("#ghForget").click(); switchTab("gh");
    });
    ["click", "keydown", "touchstart", "scroll"].forEach(function (ev) { document.addEventListener(ev, function () { last = Date.now(); }, { passive: true, capture: true }); });
    setInterval(function () {
      if (gh.enc && gh.token && Date.now() - last > IDLE_MIN * 60000) { gh.token = ""; ssSet("gh_tok", null); setStatus(); show("unlock"); }
    }, 30000);
    function start() {
      // نسخ قديمة كانت بتحفظ التوكن مكشوف: نشفّره دلوقتي
      var raw = {}; try { raw = JSON.parse(localStorage.getItem("gh_cfg") || "{}"); } catch (e) {}
      if (raw.token && !raw.enc) { gh.token = raw.token; gh.ok = !!raw.ok; saveGh(); show("setup"); connect(true); return; }
      if (gh.enc && !gh.token) { show("unlock"); return; }
      if (gh.token) connect(true);
    }
    return { start: start, show: show, hide: hide, setup: function () { if (!gh.enc) show("setup"); }, change: function () { if (gh.token) show("change"); else toast("افتح اللوحة الأول", true); } };
  })();
  function renderSec() {
    var el = $("#secState"); if (!el) return;
    el.innerHTML = gh.enc ? '<b style="color:var(--ok,#34d399)">✔ التوكن مقفول بكود سري على الجهاز ده</b>' :
      (gh.token ? '<b style="color:#f59e0b">التوكن مش متحفظ على الجهاز ده (هتكتبه تاني كل مرة)</b>' : "مش متوصل");
  }

  // ---------- الصور ----------
  var uploadTarget = null;
  function resizeImage(file, maxSide, type) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () {
        var img = new Image();
        img.onload = function () {
          var s = Math.min(1, maxSide / Math.max(img.width, img.height));
          var c = document.createElement("canvas");
          c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          res(c.toDataURL(type, 0.86));
        };
        img.onerror = rej; img.src = fr.result;
      };
      fr.onerror = rej; fr.readAsDataURL(file);
    });
  }
  function pickImage(target) {
    if (!ghReady()) {
      toast("عشان ترفع صور اربط GitHub الأول من تبويب «الربط بـ GitHub»، أو ارفع الصورة في فولدر images واكتب مسارها", true);
      return;
    }
    uploadTarget = target; $("#filePick").value = ""; $("#filePick").click();
  }
  $("#filePick").addEventListener("change", function () {
    var f = this.files[0]; if (!f || !uploadTarget) return;
    var isShot = uploadTarget.kind === "shot" || uploadTarget.kind === "cover" || (uploadTarget.kind === "list" && uploadTarget.photo);
    var type = isShot ? "image/jpeg" : "image/png";
    var name = "images/" + Date.now() + "-" + (slug(f.name.replace(/\.[^.]+$/, "")) || "img") + (isShot ? ".jpg" : ".png");
    var tgt = uploadTarget;
    $("#barMsg").textContent = "جاري رفع الصورة...";
    resizeImage(f, isShot ? 1600 : 512, type).then(function (dataUrl) {
      return putFile(name, dataUrl.split(",")[1], "رفع صورة " + name).then(function () {
        imgCache[name] = dataUrl;
        if (tgt.kind === "logo") data.site.logo = name;
        else if (tgt.kind === "icon") data.programs[current].icon = name;
        else if (tgt.kind === "list") { tgt.arr[tgt.i][tgt.k] = name; saveDraft(); tgt.redraw(); $("#barMsg").textContent = "الصورة اترفعت. متنساش تدوس «نشر» عشان تظهر في الموقع."; return; }
        else if (tgt.kind === "cover") { posts[curPost].cover = name; savePostsDraft(); renderPosts(); return; }
        else (data.programs[current].screenshots = data.programs[current].screenshots || []).push(name);
        saveDraft(); renderAll();
        $("#barMsg").textContent = "الصورة اترفعت. متنساش تدوس «نشر» عشان تظهر في الموقع.";
      });
    }).catch(function (e) { toast("رفع الصورة فشل: " + e.message, true); $("#barMsg").textContent = ""; });
  });

  // ---------- محرر قوايم عام (خدمات / كروت / أقسام) ----------
  function listEditor(box, arr, fields, opts) {
    opts = opts || {};
    function draw() {
      box.innerHTML = arr.map(function (it, i) {
        return '<div class="li">' + fields.map(function (f) {
          if (f.upload) {
            return "<label>" + f.label + '</label><div class="imgfield"><div class="pv" style="background-image:' + (it[f.k] ? "url('" + esc(src(it[f.k])) + "')" : "none") + '"></div>' +
              '<input data-li="' + i + '" data-k="' + f.k + '" dir="ltr" value="' + esc(it[f.k]) + '" placeholder="' + esc(f.ph || "") + '"><button class="btn sm" data-lup="' + i + '" data-lk="' + f.k + '" data-lphoto="' + (f.upload === "photo" ? 1 : "") + '">رفع صورة</button></div>';
          }
          return "<label>" + f.label + "</label>" + (f.area
            ? '<textarea data-li="' + i + '" data-k="' + f.k + '" style="min-height:60px">' + esc(it[f.k]) + "</textarea>"
            : '<input data-li="' + i + '" data-k="' + f.k + '" value="' + esc(it[f.k]) + '" placeholder="' + esc(f.ph || "") + '">');
        }).join("") + '<div class="lt"><button class="btn sm" data-lu="' + i + '">▲</button><button class="btn sm" data-ld="' + i + '">▼</button><button class="btn sm red" data-lx="' + i + '">حذف</button></div></div>';
      }).join("") + '<button class="btn sm" data-ladd>' + (opts.addText || "+ إضافة") + "</button>";
    }
    box.oninput = function (e) {
      var el = e.target; if (el.dataset.li == null) return;
      arr[+el.dataset.li][el.dataset.k] = el.value; saveDraft(); if (opts.after) opts.after();
    };
    box.onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.lup != null) { pickImage({ kind: "list", arr: arr, i: +b.dataset.lup, k: b.dataset.lk, photo: !!b.dataset.lphoto, redraw: draw }); return; }
      if (b.dataset.ladd != null) arr.push(opts.make ? opts.make() : {});
      else if (b.dataset.lx != null) {
        var x = +b.dataset.lx;
        if (opts.confirmDel && !confirm(opts.confirmDel(arr[x]))) return;
        arr.splice(x, 1);
      }
      else if (b.dataset.lu != null) { var i = +b.dataset.lu; if (i > 0) arr.splice(i - 1, 0, arr.splice(i, 1)[0]); }
      else if (b.dataset.ld != null) { var j = +b.dataset.ld; if (j < arr.length - 1) arr.splice(j + 1, 0, arr.splice(j, 1)[0]); }
      else return;
      saveDraft(); draw(); if (opts.after) opts.after();
    };
    draw();
  }

  // ---------- بيانات الموقع ----------
  function renderSite() {
    var st = data.site;
    st.services = st.services || []; st.whichItems = st.whichItems || [];
    $("#showWhich").checked = st.showWhich !== false;
    st.testimonials = st.testimonials || []; st.socials = st.socials || {}; st.clients = st.clients || []; st.gallery = st.gallery || [];
    listEditor($("#clientsEd"), st.clients, [{ k: "name", label: "اسم المحل / الشركة" }, { k: "logo", label: "اللوجو (اختياري)", upload: "logo", ph: "لو فاضي هيظهر أول حرف من الاسم" },
      { k: "type", label: "النشاط والمكان (اختياري)", ph: "مثلاً: محل ملابس — إسكندرية" }, { k: "product", label: "المنتج اللي بيستخدمه (اكتب اسمه زي ما هو)", ph: "مثلاً: خمس" },
      { k: "link", label: "رابط صفحتهم (اختياري)", ph: "https://facebook.com/..." }], { addText: "+ عميل جديد" });
    listEditor($("#galleryEd"), st.gallery, [{ k: "image", label: "الصورة", upload: "photo" }, { k: "caption", label: "وصف قصير (اختياري)", ph: "مثلاً: خمس شغال في سوبر ماركت النور" }], { addText: "+ صورة" });
    listEditor($("#testiEd"), st.testimonials, [{ k: "name", label: "اسم العميل (أو اسم المحل)" }, { k: "product", label: "المنتج اللي استخدمه" }, { k: "text", label: "رأيه", area: true }], { addText: "+ رأي جديد" });
    $$("[data-soc]").forEach(function (el) { el.value = st.socials[el.dataset.soc] || ""; });
    listEditor($("#servicesEd"), st.services, [{ k: "title", label: "اسم الخدمة" }, { k: "desc", label: "وصف", area: true }], { addText: "+ خدمة جديدة" });
    listEditor($("#whichEd"), st.whichItems, [{ k: "title", label: "العنوان" }, { k: "desc", label: "الوصف", area: true }], { addText: "+ كارت" });
    renderCats();
    $$("[data-s]").forEach(function (el) { el.value = data.site[el.dataset.s] || ""; });
    $("#highlights").value = (data.site.highlights || []).join("\n");
    $("#payments").value = (data.site.payments || []).join("\n");
    $("#logoPv").style.backgroundImage = data.site.logo ? "url('" + src(data.site.logo) + "')" : "none";
  }
  $$("[data-s]").forEach(function (el) {
    el.addEventListener("input", function () {
      data.site[el.dataset.s] = el.value.trim() === "" ? "" : el.value;
      if (el.dataset.s === "logo") $("#logoPv").style.backgroundImage = el.value ? "url('" + src(el.value) + "')" : "none";
      saveDraft();
    });
  });
  $("#payments").addEventListener("input", function () {
    data.site.payments = this.value.split("\n").map(function (x) { return x.trim(); }).filter(Boolean); saveDraft();
  });
  $("#highlights").addEventListener("input", function () {
    data.site.highlights = this.value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean); saveDraft();
  });
  $$("[data-soc]").forEach(function (el) {
    el.addEventListener("input", function () { data.site.socials = data.site.socials || {}; data.site.socials[el.dataset.soc] = el.value.trim(); saveDraft(); });
  });
  $("#showWhich").addEventListener("change", function () { data.site.showWhich = this.checked; saveDraft(); });
  $('[data-upload="logo"]').addEventListener("click", function () { pickImage({ kind: "logo" }); });

  // ---------- الأقسام ----------
  function renderCats() {
    listEditor($("#catsEd"), data.categories, [{ k: "name", label: "اسم القسم", ph: "مثلاً: ألعاب" }, { k: "desc", label: "وصف قصير" }], {
      addText: "+ قسم جديد",
      make: function () { return { id: "c" + Date.now().toString(36), name: "قسم جديد", desc: "" }; },
      confirmDel: function (c) {
        var n = data.programs.filter(function (p) { return p.category === c.id; }).length;
        return "حذف قسم «" + c.name + "»؟" + (n ? " فيه " + n + " منتج هيظهروا تحت «أخرى» لحد ما تنقلهم." : "");
      },
      after: function () { renderEditor(); }
    });
  }

  // ---------- البرامج ----------
  function iconHtml(p) {
    return '<div class="ic" style="background:' + esc(p.color || "#34d399") + '">' +
      (p.icon ? '<img src="' + esc(src(p.icon)) + '">' : esc((p.name || "?").charAt(0))) + "</div>";
  }
  function renderList() {
    var ps = data.programs;
    $("#plist").innerHTML = ps.length ? ps.map(function (p, i) {
      return '<div class="pitem' + (i === current ? " on" : "") + '" data-i="' + i + '">' + iconHtml(p) +
        '<span class="nm">' + esc(p.name || "(من غير اسم)") + "</span>" + (p.visible === false ? '<span class="hid">مخفي</span>' : "") +
        '<button class="btn sm" data-up="' + i + '" title="لفوق">▲</button><button class="btn sm" data-down="' + i + '" title="لتحت">▼</button></div>';
    }).join("") : '<div class="empty">مفيش برامج لسه</div>';
  }
  $("#plist").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    var ps = data.programs;
    if (b && b.dataset.up != null) { var i = +b.dataset.up; if (i > 0) { ps.splice(i - 1, 0, ps.splice(i, 1)[0]); current = i - 1; saveDraft(); renderPrograms(); } return; }
    if (b && b.dataset.down != null) { var j = +b.dataset.down; if (j < ps.length - 1) { ps.splice(j + 1, 0, ps.splice(j, 1)[0]); current = j + 1; saveDraft(); renderPrograms(); } return; }
    var it = e.target.closest(".pitem"); if (it) { current = +it.dataset.i; renderPrograms(); }
  });
  $("#addProg").addEventListener("click", function () {
    data.programs.push({
      id: "p" + Date.now().toString(36), category: (data.categories[0] || {}).id || "", platform: "ويندوز", price: "",
      showCta: true, ctaText: "استفسار على واتساب",
      name: "منتج جديد", nameEn: "", visible: true, version: "1.0.0",
      color: "#3b82f6", icon: "", short: "", description: "", features: [], screenshots: [],
      downloads: [{ label: "نسخة 64 بت", note: "ويندوز 10 / 11 (64 بت)", url: "" }, { label: "نسخة 32 بت", note: "ويندوز 7 أو الأجهزة الضعيفة", url: "" }]
    });
    current = data.programs.length - 1; saveDraft(); renderPrograms();
    $("#editor").scrollIntoView({ behavior: "smooth" });
  });

  function renderEditor() {
    var p = data.programs[current];
    if (!p) { $("#editor").innerHTML = ""; return; }
    var dl = (p.downloads || []).map(function (d, i) {
      return '<div class="dlrow"><input data-dl="' + i + '" data-k="label" placeholder="مثلاً: نسخة 64 بت" value="' + esc(d.label) + '">' +
        '<input data-dl="' + i + '" data-k="note" placeholder="مثلاً: ويندوز 10/11" value="' + esc(d.note) + '">' +
        '<input class="u" data-dl="' + i + '" data-k="url" dir="ltr" placeholder="رابط التحميل (من GitHub Releases)" value="' + esc(d.url) + '">' +
        '<button class="btn sm red" data-dldel="' + i + '">حذف</button>' +
        (relAssets && relAssets.length ? '<select class="u" data-pick="' + i + '" style="grid-column:1/-1"><option value="">اختار ملف من GitHub…</option>' +
          relAssets.map(function (a) {
            return '<option value="' + esc(a.url) + '"' + (a.url === d.url ? " selected" : "") + ">" + esc(a.tag + " — " + a.name + " (" + a.mb + " ميجا)") + "</option>";
          }).join("") + "</select>" : "") + "</div>";
    }).join("");
    var shots = (p.screenshots || []).map(function (s, i) {
      return '<div class="thumb"><img src="' + esc(src(s)) + '"><div class="tb"><button data-sl="' + i + '" title="يمين">→</button><button data-sd="' + i + '" title="حذف">✕</button><button data-sr="' + i + '" title="شمال">←</button></div></div>';
    }).join("");
    $("#editor").innerHTML =
      '<div class="card"><h2>تعديل: ' + esc(p.name) + "</h2>" +
      '<div class="btns" style="margin:0 0 6px"><a class="btn sm" target="_blank" href="product.html?id=' + encodeURIComponent(p.id) + '&preview=1">معاينة صفحة المنتج</a>' +
      '<a class="btn sm" target="_blank" href="product.html?id=' + encodeURIComponent(p.id) + '">فتح صفحة المنتج المنشورة</a></div>' +
      '<div class="row"><div><label>الاسم بالعربي</label><input data-p="name" value="' + esc(p.name) + '"></div>' +
      '<div><label>الاسم بالإنجليزي</label><input data-p="nameEn" dir="ltr" value="' + esc(p.nameEn) + '"></div></div>' +
      '<div class="row"><div><label>القسم</label><select data-p="category">' +
        data.categories.map(function (c) { return '<option value="' + esc(c.id) + '"' + (c.id === p.category ? " selected" : "") + ">" + esc(c.name) + "</option>"; }).join("") +
        '<option value=""' + (data.categories.some(function (c) { return c.id === p.category; }) ? "" : " selected") + '>أخرى (من غير قسم)</option></select></div>' +
      '<div><label>المنصة</label><input data-p="platform" placeholder="ويندوز / أندرويد / ويب" value="' + esc(p.platform) + '"></div></div>' +
      '<div class="row"><div><label>رقم الإصدار</label><input data-p="version" dir="ltr" value="' + esc(p.version) + '"><button class="btn sm" id="logUpd" style="margin-top:6px">سجّل الإصدار ده في «الجديد»</button></div>' +
      '<div><label>لون البرنامج</label><input type="color" data-p="color" value="' + esc(p.color || "#34d399") + '" style="height:44px;padding:4px"></div></div>' +
      '<label>الأيقونة</label><div class="imgfield"><div class="pv" style="background-image:' + (p.icon ? "url('" + esc(src(p.icon)) + "')" : "none") + '"></div>' +
      '<input data-p="icon" dir="ltr" placeholder="images/icon.png" value="' + esc(p.icon) + '"><button class="btn sm" id="upIcon">رفع صورة</button></div>' +
      '<label>السعر (اختياري)</label><input data-p="price" placeholder="مثلاً: مجاني / اشتراك سنوي / تواصل معانا" value="' + esc(p.price) + '">' +
      '<label>وصف قصير (بيظهر في الكارت)</label><input data-p="short" value="' + esc(p.short) + '">' +
      '<label>الوصف الكامل</label><textarea data-p="description">' + esc(p.description) + "</textarea>" +
      '<label>المميزات (كل ميزة في سطر)</label><textarea data-feat style="min-height:140px">' + esc((p.features || []).join("\n")) + "</textarea>" +
      '<label>فيديو يوتيوب (اختياري)</label><input data-p="video" dir="ltr" placeholder="https://youtu.be/..." value="' + esc(p.video) + '">' +
      '<div class="hint">ارفع فيديو قصير للمنتج على يوتيوب والصق رابطه هنا، وهيظهر في صفحة المنتج.</div>' +
      '<label>متطلبات التشغيل (اختياري، كل سطر لوحده)</label><textarea data-p="requirements" style="min-height:80px" placeholder="ويندوز 7 أو أحدث\nرام 2 جيجا">' + esc(p.requirements) + "</textarea>" +
      '<label>أسئلة شائعة (اختياري): كل سؤال في سطر، والسؤال والإجابة بينهم علامة |</label><textarea data-faq style="min-height:110px" placeholder="البرنامج محتاج إنترنت؟ | لأ، بيشتغل من غير إنترنت.">' +
      esc((p.faq || []).map(function (f) { return f.q + " | " + f.a; }).join("\n")) + "</textarea>" +
      '<div class="hint">الصفحة بتضيف لوحدها أسئلة عامة (أنهي نسخة أحمّل، إزاي أفعّل، لو قابلتني مشكلة).</div>' +
      '<label>المعرّف (بيتستخدم في الرابط، إنجليزي من غير مسافات)</label><input data-p="id" dir="ltr" value="' + esc(p.id) + '">' +
      '<label class="check"><input type="checkbox" data-vis ' + (p.visible !== false ? "checked" : "") + "> يظهر في الموقع</label>" +
      '<label class="check"><input type="checkbox" data-featured ' + (p.featured ? "checked" : "") + "> المنتج المميز (بيظهر في مساحة كبيرة في الصفحة الرئيسية)</label>" +
      '<label>شارة على الكارت (اختياري)</label><input data-p="badge" list="badgeList" placeholder="جديد / الأكثر تحميلاً / تحديث جديد" value="' + esc(p.badge) + '">' +
      '<datalist id="badgeList"><option value="جديد"><option value="الأكثر تحميلاً"><option value="تحديث جديد"><option value="مجاني"><option value="قريباً"></datalist>' +
      '<label class="check"><input type="checkbox" data-cta ' + (p.showCta !== false ? "checked" : "") + "> يظهر زرار واتساب للمنتج ده</label>" +
      '<label>نص زرار الواتساب</label><input data-p="ctaText" placeholder="اطلب مفتاح التفعيل / اشتري اللعبة / استفسار" value="' + esc(p.ctaText) + '"></div>' +

      '<div class="card"><h2>الباقات والأسعار</h2><p class="hint" style="font-size:.9rem;margin-bottom:8px">بتظهر في صفحة الأسعار وفي صفحة المنتج. لو مفيش باقات، هيظهر «السعر عند الطلب» وزرار واتساب. اكتب «الأكثر طلباً» في خانة الشارة عشان تميّز باقة.</p><div id="plansEd"></div></div>' +
      '<div class="card"><h2>روابط التحميل</h2>' +
      '<div class="btns" style="margin:0 0 12px"><button class="btn main sm" id="newRel">① رفع إصدار جديد على GitHub</button><button class="btn sm" id="fetchRel">② جيب الملفات من GitHub</button></div>' +
      '<ol class="steps" style="margin-bottom:12px"><li>لو ده إصدار جديد، غيّر «رقم الإصدار» فوق الأول.</li>' +
      '<li>دوس ① هتفتحلك صفحة GitHub والاسم جاهز: اسحب ملفات الـ setup ودوس <b>Publish release</b>. خلي في اسم الملف <code>x64</code> أو <code>x86</code> (أو 64 / 32).</li>' +
      '<li>ارجع هنا ودوس ② والروابط هتتحط لوحدها، وبعدين <b>نشر على الموقع</b>.</li></ol>' + dl +
      '<div class="btns"><button class="btn sm" id="addDl">+ رابط تحميل</button></div>' +
      '<div class="hint">لو الرابط فاضي، الزرار في الموقع هيظهر «قريباً».</div></div>' +

      '<div class="card"><h2>صور من البرنامج</h2><div class="thumbs">' + (shots || '<div class="hint">مفيش صور لسه</div>') + "</div>" +
      '<div class="btns"><button class="btn sm" id="upShot">+ رفع صورة</button></div></div>' +

      '<div class="card"><div class="btns" style="margin:0"><button class="btn" id="dupProg">اعمل نسخة من المنتج ده</button><button class="btn red" id="delProg">حذف البرنامج ده</button></div></div>';
    p.plans = p.plans || [];
    listEditor($("#plansEd"), p.plans, [{ k: "name", label: "اسم الباقة", ph: "مثلاً: جهاز واحد / سنوي / مدى الحياة" }, { k: "price", label: "السعر", ph: "مثلاً: 1500 جنيه" },
      { k: "period", label: "المدة (اختياري)", ph: "مرة واحدة / في السنة / في الشهر" }, { k: "badge", label: "شارة (اختياري)", ph: "الأكثر طلباً" },
      { k: "features", label: "مميزات الباقة (كل ميزة في سطر)", area: true }], { addText: "+ باقة جديدة" });
  }

  $("#editor").addEventListener("input", function (e) {
    var p = data.programs[current]; if (!p) return;
    var el = e.target;
    if (el.dataset.p) {
      var k = el.dataset.p, v = el.value;
      if (k === "id") v = slug(v) || p.id;
      p[k] = v;
      if (k === "icon") el.parentNode.querySelector(".pv").style.backgroundImage = v ? "url('" + src(v) + "')" : "none";
      if (k === "name" || k === "color" || k === "icon") renderList();
    } else if (el.dataset.faq != null) {
      p.faq = el.value.split("\n").map(function (l) {
        var i = l.indexOf("|"); if (i < 0) return null;
        var q = l.slice(0, i).trim(), a = l.slice(i + 1).trim();
        return q && a ? { q: q, a: a } : null;
      }).filter(Boolean);
    } else if (el.dataset.feat != null) {
      p.features = el.value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
    } else if (el.dataset.dl != null) {
      p.downloads[+el.dataset.dl][el.dataset.k] = el.value.trim();
    } else if (el.dataset.vis != null) {
      p.visible = el.checked; renderList();
    } else if (el.dataset.cta != null) {
      p.showCta = el.checked;
    }
    saveDraft();
  });
  $("#editor").addEventListener("change", function (e) {
    if (e.target.dataset.vis != null) { data.programs[current].visible = e.target.checked; renderList(); saveDraft(); }
    if (e.target.dataset.cta != null) { data.programs[current].showCta = e.target.checked; saveDraft(); }
    if (e.target.dataset.featured != null) {
      // منتج مميز واحد بس في المرة
      var on = e.target.checked;
      data.programs.forEach(function (x) { x.featured = false; });
      data.programs[current].featured = on; saveDraft();
    }
    if (e.target.dataset.p === "category") { data.programs[current].category = e.target.value; saveDraft(); }
    if (e.target.dataset.pick != null && e.target.value) {
      data.programs[current].downloads[+e.target.dataset.pick].url = e.target.value; saveDraft(); renderEditor();
    }
  });
  $("#editor").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var p = data.programs[current], s = p.screenshots || [];
    if (b.id === "upIcon") return pickImage({ kind: "icon" });
    if (b.id === "upShot") return pickImage({ kind: "shot" });
    if (b.id === "newRel") return openNewRelease(p);
    if (b.id === "fetchRel") return fetchReleases(p);
    if (b.id === "logUpd") return addUpdate(p);
    if (b.id === "addDl") { (p.downloads = p.downloads || []).push({ label: "", note: "", url: "" }); }
    else if (b.dataset.dldel != null) { p.downloads.splice(+b.dataset.dldel, 1); }
    else if (b.dataset.sd != null) { s.splice(+b.dataset.sd, 1); }
    else if (b.dataset.sl != null) { var i = +b.dataset.sl; if (i > 0) s.splice(i - 1, 0, s.splice(i, 1)[0]); }
    else if (b.dataset.sr != null) { var j = +b.dataset.sr; if (j < s.length - 1) s.splice(j + 1, 0, s.splice(j, 1)[0]); }
    else if (b.id === "dupProg") {
      var cp = clone(p); cp.id = (p.id || "p") + "-" + Date.now().toString(36).slice(-4); cp.name = (p.name || "") + " (نسخة)"; cp.visible = false; cp.featured = false;
      data.programs.splice(current + 1, 0, cp); current++; saveDraft(); renderPrograms();
      toast("اتعملت نسخة مخفية من المنتج. عدّل فيها وخليها «يظهر في الموقع» لما تخلص.");
      $("#editor").scrollIntoView({ behavior: "smooth" }); return;
    }
    else if (b.id === "delProg") {
      if (!confirm("متأكد إنك عايز تحذف «" + p.name + "» من الموقع؟")) return;
      data.programs.splice(current, 1); current = Math.max(0, current - 1);
    } else return;
    saveDraft(); renderPrograms();
  });

  // ---------- Releases ----------
  function relTag(p) { return (slug(p.id) || "app") + "-" + String(p.version || "1.0.0").trim().replace(/\s+/g, "-"); }
  function archOf(txt) {
    var t = String(txt || "").toLowerCase();
    if (/x64|amd64|win64|64/.test(t)) return "64";
    if (/x86|win32|i386|32/.test(t)) return "32";
    return "";
  }
  function openNewRelease(p) {
    if (!gh.owner || !gh.repo) { toast("اربط GitHub الأول من تبويب «الربط بـ GitHub»", true); switchTab("gh"); return; }
    var url = "https://github.com/" + gh.owner + "/" + gh.repo + "/releases/new?tag=" + encodeURIComponent(relTag(p)) +
      "&title=" + encodeURIComponent((p.name || "") + (p.nameEn ? " " + p.nameEn : "") + " " + (p.version || ""));
    window.open(url, "_blank");
    $("#barMsg").textContent = "بعد ما تدوس Publish release في GitHub، ارجع هنا ودوس «جيب الملفات من GitHub».";
  }
  function fetchReleases(p) {
    if (!ghReady()) { toast("اربط GitHub الأول من تبويب «الربط بـ GitHub»", true); switchTab("gh"); return; }
    $("#barMsg").textContent = "بجيب الملفات من GitHub...";
    api("/releases?per_page=100").then(function (rels) {
      rels = (rels || []).filter(function (r) { return !r.draft; });
      relAssets = [];
      rels.forEach(function (r) {
        (r.assets || []).forEach(function (a) {
          relAssets.push({ tag: r.tag_name, name: a.name, url: a.browser_download_url, mb: (a.size / 1048576).toFixed(1) });
        });
      });
      if (!relAssets.length) { renderEditor(); toast("مفيش ملفات مرفوعة على Releases لسه", true); $("#barMsg").textContent = ""; return; }
      // الإصدارات الخاصة بالبرنامج ده (التاج بيبدأ بالمعرّف بتاعه)، الأحدث الأول
      var pre = (slug(p.id) || "") + "-";
      var mine = rels.filter(function (r) { return r.tag_name.toLowerCase().indexOf(pre) === 0 && (r.assets || []).length; });
      if (!mine.length) { renderEditor(); toast("ملقتش إصدار تاجه بيبدأ بـ «" + pre + "». اختار الملفات بإيدك من القايمة تحت كل رابط.", true); $("#barMsg").textContent = ""; return; }
      var latest = mine[0], n = 0;
      (p.downloads || []).forEach(function (d) {
        var want = archOf(d.label + " " + d.note), hit = null;
        latest.assets.forEach(function (a) { if (!hit && want && archOf(a.name) === want) hit = a; });
        if (!hit && latest.assets.length === 1 && p.downloads.length === 1) hit = latest.assets[0];
        if (hit) { d.url = hit.browser_download_url; n++; }
      });
      var v = latest.tag_name.slice(pre.length);
      if (v) p.version = v;
      saveDraft(); renderPrograms();
      toast(n ? "اتحط " + n + " رابط من إصدار " + latest.tag_name + ". دوس «نشر على الموقع»." : "لقيت الإصدار بس مقدرتش أعرف أنهي ملف 64 وأنهي 32، اختارهم من القايمة تحت كل رابط.", !n);
      $("#barMsg").textContent = n ? "الروابط جاهزة. دوس «نشر على الموقع» عشان تظهر للعملاء." : "";
    }).catch(function (e) { toast("مقدرتش أجيب الملفات: " + e.message, true); $("#barMsg").textContent = ""; });
  }

  // ---------- المدونة ----------
  function todayStr() { return new Date().toISOString().slice(0, 10); }
  function renderPostList() {
    var box = $("#postList"); if (!box) return;
    box.innerHTML = posts.length ? posts.map(function (p, i) {
      return '<div class="pitem' + (i === curPost ? " on" : "") + '" data-pi="' + i + '"><div class="ic" style="background:linear-gradient(135deg,#34d399,#3b82f6)">✎</div>' +
        '<span class="nm">' + esc(p.title || "(من غير عنوان)") + '<br><small style="color:var(--muted);font-weight:400">' + esc(p.date || "") + (p.category ? " · " + esc(p.category) : "") + "</small></span>" +
        (p.published === false ? '<span class="hid">مسودة</span>' : "") + "</div>";
    }).join("") : '<div class="empty">مفيش مقالات لسه</div>';
  }
  function renderPostEditor() {
    var box = $("#postEditor"), p = posts[curPost];
    if (!box) return;
    if (!p) { box.innerHTML = ""; return; }
    var cats = []; posts.forEach(function (x) { if (x.category && cats.indexOf(x.category) < 0) cats.push(x.category); });
    box.innerHTML = '<div class="card"><h2>تعديل المقال</h2>' +
      '<div class="btns" style="margin:0 0 6px"><a class="btn sm" target="_blank" href="post.html?slug=' + encodeURIComponent(p.slug || "") + '&preview=1">معاينة المقال</a></div>' +
      '<label>العنوان</label><input data-po="title" value="' + esc(p.title) + '">' +
      '<label>ملخص قصير (بيظهر في الكارت وفي جوجل)</label><textarea data-po="excerpt" style="min-height:70px">' + esc(p.excerpt) + "</textarea>" +
      '<div class="row"><div><label>القسم</label><input data-po="category" list="postCats" placeholder="أصحاب المحلات / المخازن / ألعاب وسهرات" value="' + esc(p.category) + '">' +
      '<datalist id="postCats">' + cats.map(function (c) { return '<option value="' + esc(c) + '">'; }).join("") + "</datalist></div>" +
      '<div><label>التاريخ</label><input type="date" data-po="date" value="' + esc(p.date || todayStr()) + '"></div></div>' +
      '<div class="row"><div><label>منتج مرتبط (بيظهر كارت في آخر المقال)</label><select data-po="product"><option value="">— من غير —</option>' +
      data.programs.map(function (x) { return '<option value="' + esc(x.id) + '"' + (x.id === p.product ? " selected" : "") + ">" + esc(x.name) + "</option>"; }).join("") + "</select></div>" +
      '<div><label>الرابط (إنجليزي من غير مسافات)</label><input data-po="slug" dir="ltr" value="' + esc(p.slug) + '"></div></div>' +
      '<label>صورة الغلاف (اختياري)</label><div class="imgfield"><div class="pv" style="background-image:' + (p.cover ? "url('" + esc(src(p.cover)) + "')" : "none") + '"></div>' +
      '<input data-po="cover" dir="ltr" placeholder="لو فاضية هيتعمل غلاف أوتوماتيك بالعنوان" value="' + esc(p.cover) + '"><button class="btn sm" id="upCover">رفع صورة</button></div>' +
      '<label>نص المقال</label><div class="mdbar">' +
      '<button class="btn" data-md="## ">عنوان</button><button class="btn" data-md="### ">عنوان صغير</button><button class="btn" data-md="- ">نقطة</button>' +
      '<button class="btn" data-md="1. ">خطوة مرقمة</button><button class="btn" data-md="> ">جملة مميزة</button><button class="btn" data-wrap="**">تقيل</button>' +
      '<button class="btn" data-link="1">رابط</button><button class="btn" data-prod="1">كارت منتج</button></div>' +
      '<textarea class="body" data-po="body" placeholder="اكتب المقال هنا. سيب سطر فاضي بين كل فقرة.">' + esc(p.body) + "</textarea>" +
      '<div class="hint">سيب سطر فاضي بين الفقرات. «## » في أول السطر = عنوان، «- » = نقطة، «**كلمة**» = تقيل. ودوس «معاينة المقال» تشوف الشكل.</div>' +
      '<label class="check"><input type="checkbox" data-pub ' + (p.published !== false ? "checked" : "") + "> منشور (لو شلت العلامة يبقى مسودة ومش هيظهر)</label>" +
      '<div class="btns"><button class="btn red" id="delPost">حذف المقال</button></div></div>';
  }
  function renderPosts() { renderPostList(); renderPostEditor(); }
  $("#postList").addEventListener("click", function (e) {
    var it = e.target.closest(".pitem"); if (it) { curPost = +it.dataset.pi; renderPosts(); }
  });
  $("#addPost").addEventListener("click", function () {
    posts.unshift({ slug: "post-" + Date.now().toString(36), title: "مقال جديد", category: "", date: todayStr(), product: "", cover: "", excerpt: "", body: "", published: true });
    curPost = 0; savePostsDraft(); renderPosts(); $("#postEditor").scrollIntoView({ behavior: "smooth" });
  });
  function insertAt(ta, before, after) {
    var s0 = ta.selectionStart, s1 = ta.selectionEnd, v = ta.value, sel = v.slice(s0, s1);
    ta.value = v.slice(0, s0) + before + sel + (after || "") + v.slice(s1);
    ta.focus(); ta.selectionStart = ta.selectionEnd = s0 + before.length + sel.length;
    ta.dispatchEvent(new Event("input", { bubbles: true }));
  }
  $("#postEditor").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var p = posts[curPost], ta = $("#postEditor textarea.body");
    if (b.id === "upCover") return pickImage({ kind: "cover" });
    if (b.id === "delPost") {
      if (!confirm("متأكد إنك عايز تحذف «" + p.title + "»؟")) return;
      posts.splice(curPost, 1); curPost = 0; savePostsDraft(); renderPosts(); return;
    }
    if (b.dataset.md != null) {
      var v = ta.value, s0 = ta.selectionStart, ls = v.lastIndexOf("\n", s0 - 1) + 1;
      ta.value = v.slice(0, ls) + b.dataset.md + v.slice(ls); ta.focus(); ta.selectionStart = ta.selectionEnd = s0 + b.dataset.md.length;
      ta.dispatchEvent(new Event("input", { bubbles: true })); return;
    }
    if (b.dataset.wrap) return insertAt(ta, b.dataset.wrap, b.dataset.wrap);
    if (b.dataset.link) { var u = prompt("الصق الرابط:", "https://"); if (u) insertAt(ta, "[", "](" + u + ")"); return; }
    if (b.dataset.prod) {
      var names = data.programs.map(function (x, i) { return (i + 1) + ". " + x.name; }).join("\n");
      var n = parseInt(prompt("اكتب رقم المنتج:\n" + names, "1"), 10);
      if (data.programs[n - 1]) insertAt(ta, "\n{{product:" + data.programs[n - 1].id + "}}\n", "");
    }
  });
  $("#postEditor").addEventListener("input", function (e) {
    var p = posts[curPost], el = e.target; if (!p) return;
    if (el.dataset.po) {
      var k = el.dataset.po, v = el.value;
      if (k === "slug") v = slug(v) || p.slug;
      p[k] = v;
      if (k === "cover") el.parentNode.querySelector(".pv").style.backgroundImage = v ? "url('" + src(v) + "')" : "none";
      if (k === "title" || k === "date" || k === "category") renderPostList();
    } else if (el.dataset.pub != null) { p.published = el.checked; renderPostList(); }
    savePostsDraft();
  });
  $("#postEditor").addEventListener("change", function (e) {
    var p = posts[curPost]; if (!p) return;
    if (e.target.dataset.pub != null) { p.published = e.target.checked; renderPostList(); savePostsDraft(); }
    if (e.target.dataset.po === "product") { p.product = e.target.value; savePostsDraft(); }
  });

  // ---------- مركز المساعدة ----------
  function renderGuideList() {
    var box = $("#guideList"); if (!box) return;
    var pname = {}; data.programs.forEach(function (x) { pname[x.id] = x.name; });
    box.innerHTML = guides.length ? guides.map(function (g, i) {
      var ps = (g.products || []).map(function (id) { return pname[id] || id; }).join("، ") || "عام";
      return '<div class="pitem' + (i === curGuide ? " on" : "") + '" data-gi="' + i + '"><div class="ic" style="background:linear-gradient(135deg,#3b82f6,#34d399)">؟</div>' +
        '<span class="nm">' + esc(g.title || "(من غير عنوان)") + '<br><small style="color:var(--muted);font-weight:400">' + esc(g.category || "عام") + " · " + esc(ps) + "</small></span>" +
        (g.published === false ? '<span class="hid">مسودة</span>' : "") +
        '<button class="btn sm" data-gup="' + i + '" title="لفوق">▲</button><button class="btn sm" data-gdown="' + i + '" title="لتحت">▼</button></div>';
    }).join("") : '<div class="empty">مفيش شروحات لسه</div>';
  }
  function renderGuideEditor() {
    var box = $("#guideEditor"), g = guides[curGuide];
    if (!box) return;
    if (!g) { box.innerHTML = ""; return; }
    var cats = ["البداية", "التفعيل", "حل المشاكل", "بياناتك"]; guides.forEach(function (x) { if (x.category && cats.indexOf(x.category) < 0) cats.push(x.category); });
    var sel = g.products || [];
    box.innerHTML = '<div class="card"><h2>تعديل الشرح</h2>' +
      '<div class="btns" style="margin:0 0 6px"><a class="btn sm" target="_blank" href="guide.html?slug=' + encodeURIComponent(g.slug || "") + '&preview=1">معاينة الشرح</a></div>' +
      '<label>العنوان (اكتبه زي ما العميل بيسأل)</label><input data-go="title" placeholder="مثلاً: إزاي أعمل نسخة احتياطية؟" value="' + esc(g.title) + '">' +
      '<label>ملخص قصير</label><textarea data-go="excerpt" style="min-height:60px">' + esc(g.excerpt) + "</textarea>" +
      '<div class="row"><div><label>الموضوع</label><input data-go="category" list="guideCats" value="' + esc(g.category) + '">' +
      '<datalist id="guideCats">' + cats.map(function (c) { return '<option value="' + esc(c) + '">'; }).join("") + "</datalist></div>" +
      '<div><label>الرابط (إنجليزي من غير مسافات)</label><input data-go="slug" dir="ltr" value="' + esc(g.slug) + '"></div></div>' +
      '<label>الشرح ده بيخص (سيبهم فاضيين لو الشرح عام)</label><div class="thumbs" style="gap:8px 16px">' +
      data.programs.map(function (x) { return '<label class="check" style="margin:0"><input type="checkbox" data-gp="' + esc(x.id) + '"' + (sel.indexOf(x.id) > -1 ? " checked" : "") + "> " + esc(x.name) + "</label>"; }).join("") + "</div>" +
      '<label>الشرح</label><div class="mdbar">' +
      '<button class="btn" data-md="1. ">خطوة مرقمة</button><button class="btn" data-md="## ">عنوان</button><button class="btn" data-md="- ">نقطة</button>' +
      '<button class="btn" data-md="> ">ملاحظة مهمة</button><button class="btn" data-wrap="**">تقيل</button><button class="btn" data-link="1">رابط</button></div>' +
      '<textarea class="body" data-go="body" placeholder="اكتب الخطوات، كل خطوة في سطر يبدأ بـ 1. و 2. ...">' + esc(g.body) + "</textarea>" +
      '<div class="hint">الخطوات المرقمة (1. 2. 3.) بتظهر كخطوات بأرقام ملونة. «> » في أول السطر = ملاحظة مهمة.</div>' +
      '<label class="check"><input type="checkbox" data-gpub ' + (g.published !== false ? "checked" : "") + "> منشور (لو شلت العلامة يبقى مسودة)</label>" +
      '<div class="btns"><button class="btn red" id="delGuide">حذف الشرح</button></div></div>';
  }
  function renderGuides() { renderGuideList(); renderGuideEditor(); }
  $("#guideList").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (b && b.dataset.gup != null) { var i = +b.dataset.gup; if (i > 0) { guides.splice(i - 1, 0, guides.splice(i, 1)[0]); curGuide = i - 1; saveHelpDraft(); renderGuides(); } return; }
    if (b && b.dataset.gdown != null) { var j = +b.dataset.gdown; if (j < guides.length - 1) { guides.splice(j + 1, 0, guides.splice(j, 1)[0]); curGuide = j + 1; saveHelpDraft(); renderGuides(); } return; }
    var it = e.target.closest(".pitem"); if (it) { curGuide = +it.dataset.gi; renderGuides(); }
  });
  $("#addGuide").addEventListener("click", function () {
    guides.unshift({ slug: "guide-" + Date.now().toString(36), title: "شرح جديد", category: "البداية", products: [], excerpt: "", body: "", published: true });
    curGuide = 0; saveHelpDraft(); renderGuides(); $("#guideEditor").scrollIntoView({ behavior: "smooth" });
  });
  $("#guideEditor").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var g = guides[curGuide], ta = $("#guideEditor textarea.body");
    if (b.id === "delGuide") {
      if (!confirm("متأكد إنك عايز تحذف «" + g.title + "»؟")) return;
      guides.splice(curGuide, 1); curGuide = 0; saveHelpDraft(); renderGuides(); return;
    }
    if (b.dataset.md != null) {
      var v = ta.value, s0 = ta.selectionStart, ls = v.lastIndexOf("\n", s0 - 1) + 1;
      ta.value = v.slice(0, ls) + b.dataset.md + v.slice(ls); ta.focus(); ta.selectionStart = ta.selectionEnd = s0 + b.dataset.md.length;
      ta.dispatchEvent(new Event("input", { bubbles: true })); return;
    }
    if (b.dataset.wrap) return insertAt(ta, b.dataset.wrap, b.dataset.wrap);
    if (b.dataset.link) { var u = prompt("الصق الرابط:", "https://"); if (u) insertAt(ta, "[", "](" + u + ")"); }
  });
  $("#guideEditor").addEventListener("input", function (e) {
    var g = guides[curGuide], el = e.target; if (!g) return;
    if (el.dataset.go) {
      var k = el.dataset.go, v = el.value;
      if (k === "slug") v = slug(v) || g.slug;
      g[k] = v;
      if (k === "title" || k === "category") renderGuideList();
    } else if (el.dataset.gp != null) {
      g.products = $$("#guideEditor [data-gp]").filter(function (c) { return c.checked; }).map(function (c) { return c.dataset.gp; });
      renderGuideList();
    } else if (el.dataset.gpub != null) { g.published = el.checked; renderGuideList(); }
    saveHelpDraft();
  });
  $("#guideEditor").addEventListener("change", function (e) {
    var g = guides[curGuide]; if (!g) return;
    if (e.target.dataset.gp != null) { g.products = $$("#guideEditor [data-gp]").filter(function (c) { return c.checked; }).map(function (c) { return c.dataset.gp; }); renderGuideList(); saveHelpDraft(); }
    if (e.target.dataset.gpub != null) { g.published = e.target.checked; renderGuideList(); saveHelpDraft(); }
  });

  // ---------- سجل التحديثات ----------
  var KINDS = [["new", "ميزة جديدة"], ["improve", "تحسينات"], ["fix", "إصلاحات"], ["launch", "منتج جديد (أول إصدار)"]];
  function renderUpdates() {
    var U = data.updates = data.updates || [];
    var box = $("#updEd");
    if (!U.length) { box.innerHTML = '<div class="empty">مفيش تحديثات متسجلة لسه. دوس «+ تحديث جديد»، أو «جيب الإصدارات من GitHub» عشان أجيب الإصدارات اللي رفعتها قبل كده.</div>'; return; }
    box.innerHTML = U.map(function (u, i) {
      return '<div class="li" data-ui="' + i + '"><div class="row"><div><label>المنتج</label><select data-u="product">' +
        data.programs.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === u.product ? " selected" : "") + ">" + esc(p.name) + "</option>"; }).join("") +
        (data.programs.some(function (p) { return p.id === u.product; }) ? "" : '<option value="' + esc(u.product) + '" selected>' + esc(u.product) + " (مش موجود)</option>") + "</select></div>" +
        '<div><label>نوع التحديث</label><select data-u="kind">' + KINDS.map(function (k) { return '<option value="' + k[0] + '"' + (k[0] === (u.kind || "improve") ? " selected" : "") + ">" + k[1] + "</option>"; }).join("") + "</select></div></div>" +
        '<div class="row"><div><label>رقم الإصدار</label><input data-u="version" dir="ltr" value="' + esc(u.version) + '" placeholder="2.9.0"></div>' +
        '<div><label>التاريخ</label><input data-u="date" type="date" dir="ltr" value="' + esc(u.date) + '"></div></div>' +
        '<label>عنوان قصير (اختياري)</label><input data-u="title" value="' + esc(u.title) + '" placeholder="مثلاً: طباعة أسرع ودعم الباركود">' +
        '<label>التغييرات (كل تغيير في سطر)</label><textarea data-u="notes" style="min-height:90px" placeholder="إضافة تقرير أرباح يومي&#10;إصلاح مشكلة الطباعة على Xprinter">' + esc(u.notes) + "</textarea>" +
        '<div class="lt"><a class="btn sm" target="_blank" href="changelog.html?preview=1#u-' + esc(u.id) + '">معاينة</a><button class="btn sm red" data-udel="' + i + '">حذف</button></div></div>';
    }).join("");
  }
  function sortUpdates() { data.updates.sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); }); }
  function addUpdate(p) {
    p = p || data.programs[0] || { id: "" };
    data.updates = data.updates || [];
    var ex = data.updates.filter(function (u) { return u.product === p.id && p.version && String(u.version) === String(p.version); })[0];
    if (!ex) {
      ex = { id: "u" + Date.now().toString(36), product: p.id, version: p.version || "", date: todayStr(), kind: "improve", title: "", notes: "" };
      data.updates.unshift(ex); saveDraft();
    }
    switchTab("updates"); renderUpdates();
    var el = $('#updEd [data-ui="' + data.updates.indexOf(ex) + '"]');
    if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); var t = el.querySelector("textarea"); if (t) t.focus(); }
  }
  $("#addUpd").addEventListener("click", function () { addUpdate(null); });
  $("#updEd").addEventListener("input", function (e) {
    var el = e.target, li = el.closest("[data-ui]"); if (!li || !el.dataset.u) return;
    data.updates[+li.dataset.ui][el.dataset.u] = el.value; saveDraft();
  });
  $("#updEd").addEventListener("change", function (e) {
    var el = e.target, li = el.closest("[data-ui]"); if (!li || !el.dataset.u) return;
    data.updates[+li.dataset.ui][el.dataset.u] = el.value; saveDraft();
    if (el.dataset.u === "date") { sortUpdates(); renderUpdates(); }
  });
  $("#updEd").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-udel]"); if (!b) return;
    var u = data.updates[+b.dataset.udel];
    if (!confirm("تحذف تحديث " + (u.version || "") + "؟")) return;
    data.updates.splice(+b.dataset.udel, 1); saveDraft(); renderUpdates();
  });
  // يجيب الإصدارات اللي اترفعت على GitHub Releases ويضيف اللي مش متسجل
  $("#importUpd").addEventListener("click", function () {
    if (!ghReady()) { toast("اربط GitHub الأول من تبويب «الربط بـ GitHub»", true); switchTab("gh"); return; }
    $("#barMsg").textContent = "بجيب الإصدارات من GitHub...";
    api("/releases?per_page=100").then(function (rels) {
      data.updates = data.updates || [];
      var added = 0, seen = {};
      data.updates.forEach(function (u) { seen[u.product + "@" + String(u.version).replace(/^v/i, "")] = 1; });
      (rels || []).filter(function (r) { return !r.draft; }).reverse().forEach(function (r) {
        var pr = null, tag = String(r.tag_name || "");
        data.programs.forEach(function (p) { var pre = (slug(p.id) || "") + "-"; if (pre.length > 1 && tag.toLowerCase().indexOf(pre) === 0 && (!pr || pre.length > slug(pr.id).length + 1)) pr = p; });
        if (!pr) return;
        var ver = tag.slice(slug(pr.id).length + 1).replace(/^v/i, "");
        if (seen[pr.id + "@" + ver]) return;
        var notes = String(r.body || "").replace(/\r/g, "").split("\n").filter(function (l) { return !/^[\s*#-]*full changelog/i.test(l); }).map(function (l) { return l.replace(/^\s*([-*•]|\d+[.)])\s*/, "").replace(/^#+\s*/, "").trim(); })
          .filter(Boolean).join("\n");
        var title = String(r.name || "").trim();
        if (title === tag || title.indexOf(pr.name) === 0 || (pr.nameEn && title.indexOf(pr.nameEn) === 0)) title = "";
        data.updates.push({ id: "u" + Date.now().toString(36) + added, product: pr.id, version: ver, date: String(r.published_at || r.created_at || "").slice(0, 10) || todayStr(), kind: "improve", title: title, notes: notes });
        seen[pr.id + "@" + ver] = 1; added++;
      });
      sortUpdates(); saveDraft(); renderUpdates();
      $("#barMsg").textContent = "";
      toast(added ? "اتضاف " + added + " إصدار. راجع التغييرات واكتبها بالعربي لو فاضية، وبعدين دوس «نشر»." : "كل الإصدارات اللي على GitHub متسجلة خلاص");
    }).catch(function (e) { $("#barMsg").textContent = ""; toast("مقدرتش أجيب الإصدارات: " + e.message, true); });
  });

  // ---------- الإحصائيات ----------
  function loadStats() {
    if (!ghReady()) { toast("اربط GitHub الأول من تبويب «الربط بـ GitHub»", true); switchTab("gh"); return; }
    $("#statsBox").innerHTML = '<div class="empty">بجيب الأرقام...</div>';
    api("/releases?per_page=100").then(function (rels) {
      rels = (rels || []).filter(function (r) { return !r.draft; });
      var rows = [], totals = {}, all = 0;
      rels.forEach(function (r) {
        var pr = null;
        data.programs.forEach(function (p) { if (r.tag_name.toLowerCase().indexOf((slug(p.id) || "") + "-") === 0) pr = p; });
        var name = pr ? pr.name : r.tag_name;
        (r.assets || []).forEach(function (a) {
          rows.push({ name: name, tag: r.tag_name, file: a.name, n: a.download_count, date: (r.published_at || "").slice(0, 10) });
          totals[name] = (totals[name] || 0) + a.download_count; all += a.download_count;
        });
      });
      if (!rows.length) { $("#statsBox").innerHTML = '<div class="empty">مفيش ملفات مرفوعة على Releases لسه</div>'; return; }
      rows.sort(function (x, y) { return y.n - x.n; });
      $("#statsBox").innerHTML = '<div class="tot"><div>كل التحميلات<b>' + all + "</b></div>" +
        Object.keys(totals).map(function (k) { return "<div>" + esc(k) + "<b>" + totals[k] + "</b></div>"; }).join("") + "</div>" +
        '<div style="overflow-x:auto"><table class="st"><tr><th>المنتج</th><th>الإصدار</th><th>الملف</th><th>اتنشر</th><th>تحميلات</th></tr>' +
        rows.map(function (r) { return "<tr><td>" + esc(r.name) + '</td><td dir="ltr">' + esc(r.tag) + '</td><td dir="ltr">' + esc(r.file) + "</td><td>" + esc(r.date) + '</td><td class="n">' + r.n + "</td></tr>"; }).join("") +
        "</table></div>";
    }).catch(function (e) { $("#statsBox").innerHTML = ""; toast("مقدرتش أجيب الأرقام: " + e.message, true); });
  }
  $("#loadStats").addEventListener("click", loadStats);

  function renderPrograms() { renderList(); renderEditor(); }
  function renderAll() {
    data.site = data.site || {}; data.programs = data.programs || []; data.categories = data.categories || [];
    data.updates = data.updates || [];
    renderSite(); renderPrograms(); renderUpdates();
  }

  // ---------- خريطة الموقع ----------
  function buildSitemap(d) {
    var base = "https://nibrix.net/", day = new Date().toISOString().slice(0, 10);
    var urls = ["", "pricing.html", "changelog.html", "clients.html", "about.html", "contact.html", "privacy.html", "terms.html"];
    var live = (posts || []).filter(function (p) { return p.slug && p.title && p.published !== false; });
    var lg = (guides || []).filter(function (g) { return g.slug && g.title && g.published !== false; });
    if (lg.length) { urls.push("help.html"); lg.forEach(function (g) { urls.push("guide.html?slug=" + encodeURIComponent(g.slug)); }); }
    if (live.length) { urls.push("blog.html"); live.forEach(function (p) { urls.push("post.html?slug=" + encodeURIComponent(p.slug)); }); }
    (d.programs || []).forEach(function (p) {
      if (p.visible === false) return;
      urls.push("product.html?id=" + encodeURIComponent(p.id));
      (p.downloads || []).forEach(function (x) {
        var u = String(x.url || "").replace(/^https?:\/\/(www\.)?nibrix\.github\.io\//i, base);
        if (u.indexOf(base) === 0 && !/\.(exe|msi|zip|apk)$/i.test(u)) { var r = u.slice(base.length); if (urls.indexOf(r) < 0) urls.push(r); }
      });
    });
    return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.map(function (u) { return "  <url><loc>" + base + u.replace(/&/g, "&amp;") + "</loc><lastmod>" + day + "</lastmod></url>"; }).join("\n") + "\n</urlset>\n";
  }

  // ---------- نشر ----------
  // ---------- حماية البيانات قبل النشر ----------
  // لو التعديل هيمسح جزء كبير من المنتجات أو المقالات، بنسأل الأول (عشان غلطة إيد ما تمسحش الموقع)
  function sanityCheck() {
    if (!data || typeof data !== "object" || !data.site || !Array.isArray(data.programs) || !Array.isArray(data.categories)) return "البيانات فيها مشكلة ومينفعش تتنشر. دوس «إلغاء المسودة» أو رجّع نسخة احتياطية.";
    var warn = [];
    var pp = (published.programs || []).length, np = data.programs.length;
    if (pp && np < pp && (np === 0 || np <= pp / 2)) warn.push("عدد المنتجات هيقل من " + pp + " لـ " + np);
    var op = (postsPub || []).length, npo = (posts || []).length;
    if (op && npo < op && (npo === 0 || npo <= op / 2)) warn.push("عدد المقالات هيقل من " + op + " لـ " + npo);
    var og = (helpPub || []).length, ng = (guides || []).length;
    if (og && ng < og && (ng === 0 || ng <= og / 2)) warn.push("عدد الشروحات هيقل من " + og + " لـ " + ng);
    var ids = {}, dup = "";
    data.programs.forEach(function (p) { if (ids[p.id]) dup = p.id; ids[p.id] = 1; });
    if (dup) return "فيه منتجين ليهم نفس الكود (" + dup + "). غيّر واحد منهم قبل النشر.";
    if (warn.length && !confirm("تنبيه: " + warn.join("، ") + ".\nمتأكد إنك عايز تنشر؟ (هيتعمل نسخة احتياطية قبلها)")) return "cancel";
    return "";
  }
  function stamp() {
    var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + "_" + p(d.getHours()) + "-" + p(d.getMinutes()) + "-" + p(d.getSeconds());
  }
  var BK_FILES = ["data.js", "posts.js", "help.js"], BK_KEEP = 30;
  function backupNow() {
    var dir = "backups/" + stamp(), saved = 0;
    return BK_FILES.reduce(function (pr, f) {
      return pr.then(function () {
        return getFile(f).then(function (ex) {
          if (!ex || !ex.content) return;
          saved++;
          return api("/contents/" + dir + "/" + f, { method: "PUT", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: "نسخة احتياطية " + f, content: ex.content.replace(/\n/g, ""), branch: gh.branch }) });
        });
      });
    }, Promise.resolve()).then(function () { pruneBackups(); return saved ? dir : ""; });
  }
  function listBackups() {
    return api("/contents/backups?ref=" + encodeURIComponent(gh.branch), { allow404: true }).then(function (r) {
      return (r || []).filter(function (x) { return x.type === "dir"; }).map(function (x) { return x.name; }).sort().reverse();
    });
  }
  function pruneBackups() {
    listBackups().then(function (ds) {
      ds.slice(BK_KEEP, BK_KEEP + 3).forEach(function (d) {
        api("/contents/backups/" + d + "?ref=" + encodeURIComponent(gh.branch), { allow404: true }).then(function (fs) {
          (fs || []).forEach(function (f) {
            api("/contents/" + f.path, { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: "مسح نسخة احتياطية قديمة", sha: f.sha, branch: gh.branch }) }).catch(function () {});
          });
        }).catch(function () {});
      });
    }).catch(function () {});
  }
  function bkLabel(d) {
    var m = d.match(/^(\d{4})-(\d{2})-(\d{2})_(\d{2})-(\d{2})/);
    return m ? m[3] + "/" + m[2] + "/" + m[1] + " — الساعة " + m[4] + ":" + m[5] : d;
  }
  function renderBackups() {
    if (!ghReady()) { $("#bkBox").innerHTML = '<div class="empty">اربط GitHub (أو افتح القفل) الأول.</div>'; return; }
    $("#bkBox").innerHTML = '<div class="empty">بجيب النسخ...</div>';
    listBackups().then(function (ds) {
      $("#bkBox").innerHTML = ds.length ? ds.map(function (d) {
        return '<div class="li" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="flex:1;min-width:160px">' + esc(bkLabel(d)) + "</b>" +
          '<button class="btn sm" data-bkr="' + esc(d) + '">استرجاع</button><button class="btn sm" data-bkd="' + esc(d) + '">تنزيل</button></div>';
      }).join("") : '<div class="empty">مفيش نسخ لسه. أول ما تنشر هيتعمل أول نسخة.</div>';
    }).catch(function (e) { $("#bkBox").innerHTML = '<div class="empty">مقدرتش أجيب النسخ: ' + esc(e.message) + "</div>"; });
  }
  function readBackup(d) {
    var out = {};
    return BK_FILES.reduce(function (pr, f) {
      return pr.then(function () { return getFile("backups/" + d + "/" + f).then(function (x) { if (x && x.content) out[f] = parseDataJs(unb64utf8(x.content)); }); });
    }, Promise.resolve()).then(function () { return out; });
  }
  function applyRestore(o, label) {
    if (o.data) { if (!o.data.site || !Array.isArray(o.data.programs)) throw new Error("النسخة دي فيها مشكلة"); data = o.data; data.categories = data.categories || []; saveDraft(); current = 0; renderAll(); }
    if (o.posts) { posts = o.posts; savePostsDraft(); curPost = 0; renderPosts(); }
    if (o.guides) { guides = o.guides; saveHelpDraft(); curGuide = 0; renderGuides(); }
    $("#draftBanner").classList.add("on");
    toast("اترجعت نسخة " + label + " كمسودة. راجع الموقع بالمعاينة، وبعدين دوس «نشر».");
  }
  $("#bkList").addEventListener("click", renderBackups);
  $("#bkNow").addEventListener("click", function () {
    if (!ghReady()) { toast("اربط GitHub الأول", true); return; }
    $("#barMsg").textContent = "بعمل نسخة احتياطية...";
    backupNow().then(function (d) { $("#barMsg").textContent = ""; toast(d ? "اتعملت نسخة احتياطية" : "مفيش بيانات منشورة أعمل لها نسخة"); renderBackups(); })
      .catch(function (e) { $("#barMsg").textContent = ""; toast("النسخة الاحتياطية فشلت: " + e.message, true); });
  });
  $("#bkBox").addEventListener("click", function (e) {
    var r = e.target.closest("[data-bkr]"), dl = e.target.closest("[data-bkd]");
    if (r) {
      var d = r.dataset.bkr;
      if (!confirm("هترجع بيانات الموقع زي ما كانت يوم " + bkLabel(d) + ". التعديلات اللي مش منشورة هتضيع. موافق؟")) return;
      readBackup(d).then(function (o) { applyRestore({ data: o["data.js"], posts: o["posts.js"], guides: o["help.js"] }, bkLabel(d)); })
        .catch(function (er) { toast("الاسترجاع فشل: " + er.message, true); });
    }
    if (dl) {
      readBackup(dl.dataset.bkd).then(function (o) { downloadJson({ data: o["data.js"], posts: o["posts.js"], guides: o["help.js"] }, "nibrix-backup-" + dl.dataset.bkd + ".json"); });
    }
  });
  function downloadJson(obj, name) {
    obj.kind = "nibrix-backup"; obj.at = new Date().toISOString();
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 1)], { type: "application/json" }));
    a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 500);
  }
  $("#bkExport").addEventListener("click", function () { downloadJson({ data: data, posts: posts, guides: guides }, "nibrix-backup-" + stamp() + ".json"); });
  $("#bkImport").addEventListener("click", function () { $("#bkFile").value = ""; $("#bkFile").click(); });
  $("#bkFile").addEventListener("change", function () {
    var f = this.files[0]; if (!f) return;
    if (f.size > 5e6) { toast("الملف كبير زيادة عن اللزوم", true); return; }
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var o = JSON.parse(fr.result);
        if (o.kind !== "nibrix-backup" || !o.data) throw new Error("ده مش ملف نسخة احتياطية من نيبركس");
        if (!confirm("هترجع النسخة دي كمسودة. التعديلات اللي مش منشورة هتضيع. موافق؟")) return;
        applyRestore(o, "الملف");
      } catch (er) { toast(er.message, true); }
    };
    fr.readAsText(f);
  });

  $("#publish").addEventListener("click", function () {
    if (!ghReady()) { toast(gh.enc ? "افتح القفل الأول بالكود السري" : "اربط GitHub الأول عشان تنشر، أو نزّل data.js وارفعه بنفسك", true); if (gh.enc) Lock.show("unlock"); else switchTab("gh"); return; }
    var chk = sanityCheck(); if (chk) { if (chk !== "cancel") toast(chk, true); return; }
    var btn = this; btn.disabled = true; $("#barMsg").textContent = "بعمل نسخة احتياطية وبعدين بنشر...";
    backupNow().catch(function (e) {
      if (!confirm("مقدرتش أعمل نسخة احتياطية (" + e.message + "). تنشر برضو؟")) throw new Error("اتلغى النشر");
    }).then(function () { $("#barMsg").textContent = "جاري النشر..."; return putFile("data.js", b64utf8(serialize(data)), "تحديث بيانات الموقع"); }).then(function () {
      if (JSON.stringify(posts) === JSON.stringify(postsPub) && !localStorage.getItem("posts_draft")) return;
      return putFile("posts.js", b64utf8(serializePosts(posts)), "تحديث مقالات المدونة").then(function () { postsPub = clone(posts); });
    }).then(function () {
      if (JSON.stringify(guides) === JSON.stringify(helpPub) && !localStorage.getItem("help_draft")) return;
      return putFile("help.js", b64utf8(serializeHelp(guides)), "تحديث مركز المساعدة").then(function () { helpPub = clone(guides); });
    }).then(function () {
      // خريطة الموقع بتتحدّث لوحدها بكل المنتجات (لو فشلت مش بتوقف النشر)
      return putFile("sitemap.xml", b64utf8(buildSitemap(data)), "تحديث خريطة الموقع").catch(function () {});
    }).then(function () {
      published = clone(data); clearDraft();
      $("#barMsg").textContent = "اتنشر ✓ التعديل هيظهر على الموقع خلال دقيقة أو اتنين (اعمل تحديث للصفحة).";
      toast("اتنشر بنجاح");
    }).catch(function (e) { toast("النشر فشل: " + e.message, true); $("#barMsg").textContent = ""; })
      .then(function () { btn.disabled = false; });
  });
  $("#downloadData").addEventListener("click", function () {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([serialize(data)], { type: "text/javascript" }));
    a.download = "data.js"; a.click();
  });

  // ---------- تبويبات ومسودة ----------
  function switchTab(t) {
    $$(".tab").forEach(function (x) { x.classList.toggle("on", x.dataset.t === t); });
    $$(".pane").forEach(function (x) { x.classList.toggle("on", x.id === "pane-" + t); });
  }
  $$(".tab").forEach(function (x) { x.addEventListener("click", function () { switchTab(x.dataset.t); if (x.dataset.t === "backups" && ghReady()) renderBackups(); }); });
  function hasDraft() { try { return !!localStorage.getItem("site_draft"); } catch (e) { return false; } }
  function hasPostsDraft() { try { return !!localStorage.getItem("posts_draft"); } catch (e) { return false; } }
  $("#discardDraft").addEventListener("click", function () {
    if (!confirm("هترجع للنسخة المنشورة وتضيع التعديلات اللي ما اتنشرتش. متأكد؟")) return;
    clearDraft(); data = clone(published); current = 0; renderAll();
    posts = clone(postsPub); curPost = 0; renderPosts();
    guides = clone(helpPub); curGuide = 0; renderGuides();
  });
  $("#ghConnect").addEventListener("click", function () { connect(false); });
  $("#secChange").addEventListener("click", function () { Lock.change(); });
  $("#secLockNow").addEventListener("click", function () {
    if (!gh.enc) { toast("اعمل كود سري الأول", true); Lock.setup(); return; }
    gh.token = ""; ssSet("gh_tok", null); setStatus(); Lock.show("unlock");
  });
  $("#ghForget").addEventListener("click", function () {
    localStorage.removeItem("gh_cfg"); ssSet("gh_tok", null); gh = loadGh(); gh.token = ""; gh.ok = false; gh.enc = null;
    $("#ghToken").value = ""; setStatus(); Lock.hide(); toast("اتفك الربط واتمسح التوكن من الجهاز ده");
  });

  // ---------- بداية ----------
  data = clone(published);
  if (hasDraft()) {
    try { data = JSON.parse(localStorage.getItem("site_draft")); $("#draftBanner").classList.add("on"); } catch (e) {}
  }
  data.site = data.site || {}; data.programs = data.programs || []; data.categories = data.categories || [];
  if (hasPostsDraft()) {
    try { posts = JSON.parse(localStorage.getItem("posts_draft")); $("#draftBanner").classList.add("on"); } catch (e) {}
  }
  renderPosts();
  if (localStorage.getItem("help_draft")) {
    try { guides = JSON.parse(localStorage.getItem("help_draft")); $("#draftBanner").classList.add("on"); } catch (e) {}
  }
  renderGuides();
  $("#ghOwner").value = gh.owner || ""; $("#ghRepo").value = gh.repo || "";
  $("#ghBranch").value = gh.branch || "main"; $("#ghToken").value = "";
  renderAll(); setStatus();
  Lock.start(); renderSec();
})();
