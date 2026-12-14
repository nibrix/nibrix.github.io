/* Osta owner panel (Nibrix): manage catalog.json (specialties, materials, templates, config) on GitHub */
(function () {
  'use strict';
  const E = window.Engine, D = window.OstaData;
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = v => { const n = parseFloat(String(v).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,]/g, '.')); return Number.isFinite(n) ? n : 0; };
  const rid = p => p + '_' + Math.random().toString(36).slice(2, 7);
  const clone = o => JSON.parse(JSON.stringify(o));
  const KEYS = { tok: 'osta_owner_token', repo: 'osta_owner_repo', branch: 'osta_owner_branch', path: 'osta_owner_path', draft: 'osta_owner_draft' };
  const store = { get: k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

  let C = null, sha = null, dirty = false, view = 'specs', curSpec = null, curTpl = null, logTxt = '';
  const conn = () => ({ tok: store.get(KEYS.tok), repo: store.get(KEYS.repo) || 'nibrix/nibrix.github.io', branch: store.get(KEYS.branch) || 'main', path: store.get(KEYS.path) || 'osta/catalog.json' });
  function log(m) { logTxt = new Date().toLocaleTimeString() + '  ' + m + '\n' + logTxt; const l = $('#olog'); if (l) l.textContent = logTxt; }
  function toast(msg) { let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); } t.textContent = msg; t.className = 'show'; clearTimeout(t._h); t._h = setTimeout(() => { t.className = ''; }, 2600); }
  function mark() { dirty = true; store.set(KEYS.draft, JSON.stringify({ C, sha })); const s = $('.osave .st'); if (s) { s.textContent = 'في تعديلات لسه متنشرتش'; s.className = 'st dirty'; } }
  function ask(msg, yes) { const w = document.createElement('div'); w.id = 'modal'; w.innerHTML = '<div class="mbg"></div><div class="msheet"><h3>تأكيد</h3><p class="mmsg">' + esc(msg) + '</p><div class="mbtns"><button class="btn danger" data-y>أيوه</button><button class="btn ghost" data-n>إلغاء</button></div></div>'; document.body.appendChild(w); const close = () => w.remove(); w.querySelector('.mbg').onclick = close; w.querySelector('[data-n]').onclick = close; w.querySelector('[data-y]').onclick = () => { close(); yes(); }; }

  // ---------- GitHub ----------
  const b64e = s => btoa(unescape(encodeURIComponent(s)));
  const b64d = s => decodeURIComponent(escape(atob(String(s).replace(/\s/g, ''))));
  async function gh(method, body) {
    const c = conn(); if (!c.tok) throw new Error('حط التوكن الأول في تبويب "الاتصال"');
    const url = 'https://api.github.com/repos/' + c.repo + '/contents/' + c.path + (method === 'GET' ? '?ref=' + encodeURIComponent(c.branch) + '&t=' + Date.now() : '');
    const r = await fetch(url, { method, headers: { Authorization: 'Bearer ' + c.tok, Accept: 'application/vnd.github+json' }, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(ghMsg(r.status, j && j.message, method)); e.status = r.status; throw e; }
    return j;
  }
  function ghMsg(st, m, method) {
    if (st === 401) return 'التوكن غلط أو منتهي أو اتلغى (Bad credentials). اعمل توكن جديد وحطه في تبويب الاتصال.';
    if (st === 403) return 'التوكن مالوش صلاحية كتابة على المستودع. لازم صلاحية repo (classic) أو Contents: Read and write.';
    if (st === 404 && method !== 'GET') return 'المستودع مش لاقيه بالتوكن ده: اتأكد من اسم المستودع وإن التوكن متاح له.';
    if (st === 409 || st === 422) return 'الملف اتغير على GitHub. هنجيب آخر نسخة ونحاول تاني.';
    return (m || 'HTTP ' + st);
  }
  async function testToken() {
    const c = conn(); if (!c.tok) return toast('حط التوكن الأول');
    try {
      const r = await fetch('https://api.github.com/user', { headers: { Authorization: 'Bearer ' + c.tok, Accept: 'application/vnd.github+json' }, cache: 'no-store' });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(ghMsg(r.status, j.message, 'GET'));
      const sc = r.headers.get('x-oauth-scopes');
      log('التوكن سليم ✅ الحساب: ' + j.login + (sc !== null ? ' — الصلاحيات: ' + (sc || 'مفيش') : ' (توكن Fine-grained)'));
      if (sc !== null && !/\brepo\b|public_repo/.test(sc)) log('⚠️ التوكن ده مالوش صلاحية repo — مش هيعرف ينشر');
      toast('التوكن سليم: ' + j.login);
    } catch (e) { log('❌ ' + e.message); toast('التوكن مش شغال'); }
  }
  async function loadRemote() {
    try {
      log('تحميل الكتالوج من GitHub...');
      const j = await gh('GET'); C = JSON.parse(b64d(j.content)); sha = j.sha; dirty = false;
      fix(); store.set(KEYS.draft, ''); log('تم التحميل — النسخة رقم ' + C.version); toast('اتحمّل الكتالوج'); render();
    } catch (e) {
      if (e.status === 404) { log('الملف مش موجود على GitHub. ابدأ من الافتراضي واحفظ عشان يتعمل.'); toast('الملف مش موجود لسه'); if (!C) { C = D.defaultCatalog(); sha = null; mark(); render(); } }
      else { log('خطأ: ' + e.message); toast('فشل التحميل: ' + e.message); }
    }
  }
  async function publish() {
    if (!C) return;
    const errs = validate(); if (errs.length) { toast('في أخطاء لازم تتصلّح'); log('أخطاء:\n- ' + errs.join('\n- ')); view = 'conn'; render(); return; }
    try {
      C.version = (Number(C.version) || 0) + 1; C.updated = new Date().toISOString().slice(0, 10);
      log('نشر النسخة ' + C.version + '...');
      if (!sha) { try { const cur = await gh('GET'); sha = cur.sha; if (cur.content) { try { const rv = JSON.parse(b64d(cur.content)).version || 0; if (rv >= C.version) C.version = rv + 1; } catch (x) {} } } catch (x) { if (x.status !== 404) throw x; } }
      const body = { message: 'Osta catalog v' + C.version, content: b64e(JSON.stringify(C, null, 1)), branch: conn().branch }; if (sha) body.sha = sha;
      let j;
      try { j = await gh('PUT', body); }
      catch (x) { if (x.status !== 409 && x.status !== 422) throw x; const cur = await gh('GET'); sha = cur.sha; body.sha = sha; j = await gh('PUT', body); } sha = j.content && j.content.sha; dirty = false; store.set(KEYS.draft, '');
      log('اتنشر ✅ — هيوصل للمستخدمين خلال دقيقة لـ 5 دقايق'); toast('اتنشر ✅'); render();
    } catch (e) {
      C.version = (Number(C.version) || 1) - 1;
      log('فشل النشر: ' + e.message); toast('فشل النشر — شوف السجل تحت'); view = 'conn'; render();
    }
  }
  function relDir() { const p = conn().path; return p.indexOf('/') >= 0 ? p.slice(0, p.lastIndexOf('/')) : ''; }
  async function uploadFile(file) {
    const c = conn(); if (!c.tok) throw new Error('حط التوكن الأول');
    if (file.size > 40 * 1024 * 1024) throw new Error('الملف أكبر من 40 ميجا');
    const safe = file.name.replace(/[^A-Za-z0-9._-]/g, '_').replace(/_+/g, '_');
    const name = Date.now().toString(36) + '-' + (safe || 'file');
    const path = (relDir() ? relDir() + '/' : '') + 'catalogs/' + name;
    const b64 = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(file); });
    log('رفع ' + file.name + ' (' + Math.round(file.size / 1024) + ' KB)...');
    const r = await fetch('https://api.github.com/repos/' + c.repo + '/contents/' + path, { method: 'PUT', headers: { Authorization: 'Bearer ' + c.tok, Accept: 'application/vnd.github+json' }, body: JSON.stringify({ message: 'Osta catalog file ' + name, content: b64, branch: c.branch }) });
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(ghMsg(r.status, j.message, 'PUT'));
    log('اترفع ✅ catalogs/' + name); return 'catalogs/' + name;
  }
  function pickUpload(cb) { const i = document.createElement('input'); i.type = 'file'; i.accept = '.pdf,image/*'; i.onchange = async () => { const f = i.files[0]; if (!f) return; toast('جاري الرفع...'); try { const url = await uploadFile(f); cb(url, f.name); toast('اترفع ✅'); } catch (e) { log('❌ ' + e.message); toast('فشل الرفع: ' + e.message); } }; i.click(); }
  function mergeDefaults() {
    const D0 = D.defaultCatalog(); let n = 0;
    D0.specialties.forEach(ds => {
      let s = C.specialties.find(x => x.id === ds.id); if (!s) { C.specialties.push(clone(ds)); n += ds.templates.length; return; }
      ds.materials.forEach(m => { if (!s.materials.some(x => x.id === m.id)) { s.materials.push(clone(m)); n++; } });
      ds.templates.forEach(t => { if (!s.templates.some(x => x.id === t.id)) { s.templates.push(clone(t)); n++; } });
      s.brands = s.brands || []; (ds.brands || []).forEach(b => { if (!s.brands.some(x => x.id === b.id)) { s.brands.push(clone(b)); n++; } });
    });
    C.config.colors = C.config.colors || []; (D0.config.colors || []).forEach(c => { if (!C.config.colors.some(x => x.id === c.id)) { C.config.colors.push(clone(c)); n++; } });
    fix(); mark(); render(); toast(n ? 'اتضاف ' + n + ' عنصر جديد' : 'مفيش جديد'); log('دمج الافتراضي: ' + n + ' عنصر');
  }
  function fix() {
    C.config = Object.assign({ whatsapp: '', trialDays: 14, welcomeTitle: '', welcomeText: '', allowSpecChange: true }, C.config || {});
    if (!Array.isArray(C.config.colors) || !C.config.colors.length) C.config.colors = clone(D.KCOLORS || []);
    C.specialties = C.specialties || [];
    C.specialties.forEach(s => { s.materials = s.materials || []; s.templates = s.templates || []; s.catalogs = s.catalogs || []; s.brands = s.brands || []; s.brands.forEach(b => { b.catalogs = b.catalogs || []; }); s.templates.forEach(t => { t.inputs = t.inputs || []; t.derived = t.derived || []; t.parts = t.parts || []; t.accs = t.accs || []; }); });
  }
  function matMap(s) { const m = {}; s.materials.forEach(x => { m[x.id] = x; }); return m; }
  function validate() {
    const out = []; const ids = new Set();
    C.specialties.forEach(s => {
      if (!s.id || ids.has(s.id)) out.push('كود تخصص مكرر أو فاضي: ' + s.name); ids.add(s.id);
      const mm = matMap(s);
      s.templates.forEach(t => { const ex = E.expandItem(t, { vals: {}, qty: 1 }, mm); ex.errors.forEach(er => out.push(s.name + ' / ' + t.name + ': ' + er)); });
    });
    return out;
  }
  function exportFile() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(C, null, 1)], { type: 'application/json' })); a.download = 'catalog.json'; document.body.appendChild(a); a.click(); setTimeout(() => a.remove(), 500); }

  // ---------- render ----------
  function render() {
    const tabs = [['specs', '🧰 التخصصات'], ['config', '⚙️ إعدادات عامة'], ['conn', '🔌 الاتصال والنشر']];
    let body = '';
    if (!C) body = '<div class="card"><p>أول مرة؟ حط التوكن في تبويب الاتصال وحمّل الكتالوج من الموقع، أو ابدأ من الافتراضي.</p></div>' + connView();
    else if (view === 'spec' && curSpec) body = specView(curSpec);
    else if (view === 'tpl' && curSpec && curTpl) body = tplView(curSpec, curTpl);
    else if (view === 'config') body = configView();
    else if (view === 'conn') body = connView();
    else body = specsView();
    $('#app').innerHTML = '<header class="top"><div class="topin">' + (['spec', 'tpl'].includes(view) ? '<button class="ib" data-back>➜</button>' : '<span class="ib0"></span>') + '<h1>لوحة المالك — الأسطى</h1><span class="ib0"></span></div></header><main class="page">' +
      '<div class="otabs">' + tabs.map(t => '<button class="' + (view === t[0] || (t[0] === 'specs' && ['spec', 'tpl'].includes(view)) ? 'on' : '') + '" data-view="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>' + body + '</main>' +
      '<div class="osave"><span class="st' + (dirty ? ' dirty' : '') + '">' + (C ? (dirty ? 'في تعديلات لسه متنشرتش' : 'كل حاجة منشورة — نسخة ' + C.version) : '') + '</span>' + (C ? '<button class="btn pri" data-pub>🚀 نشر للمستخدمين</button>' : '') + '</div>';
    bind();
  }
  function on(sel, ev, fn) { document.querySelectorAll(sel).forEach(el => el.addEventListener(ev, e => fn(e, el))); }

  function connView() {
    const c = conn();
    return '<div class="card"><div class="ch"><b>اتصال GitHub</b><small>التوكن بيتحفظ على الجهاز ده بس</small></div><div class="fgrid">' +
      '<label class="field"><span>GitHub Token</span><input id="c_tok" type="password" dir="ltr" value="' + esc(c.tok) + '" placeholder="ghp_... أو github_pat_..."></label>' +
      '<label class="field half"><span>المستودع</span><input id="c_repo" dir="ltr" value="' + esc(c.repo) + '"></label><label class="field half"><span>الفرع</span><input id="c_branch" dir="ltr" value="' + esc(c.branch) + '"></label>' +
      '<label class="field"><span>مسار الملف</span><input id="c_path" dir="ltr" value="' + esc(c.path) + '"></label></div>' +
      '<div class="row2"><button class="btn pri" data-load>⬇️ تحميل الكتالوج من الموقع</button><button class="btn ghost" data-savec>💾 حفظ بيانات الاتصال</button></div><button class="btn ghost" data-test>🔎 اختبار التوكن</button><label class="fchk"><input type="checkbox" data-show> إظهار التوكن</label>' +
      '<p class="hint">التوكن: من GitHub ← Settings ← Developer settings ← Personal access tokens. لازم يبقى عنده صلاحية Contents: Read and write على المستودع nibrix.github.io. تقدر تستخدم نفس التوكن اللي في لوحة موقع نيبركس.</p></div>' +
      '<div class="card"><div class="ch"><b>أدوات</b></div>' + (C ? '<button class="btn pri" data-merge>➕ إضافة الجديد من الافتراضي (الورشة الذكية وغيرها)</button>' : '') + '<div class="row2"><button class="btn ghost" data-def>🧩 ابدأ من الكتالوج الافتراضي</button>' + (C ? '<button class="btn ghost" data-exp>📄 تنزيل catalog.json</button>' : '') + '</div><button class="btn ghost" data-imp>📂 فتح ملف catalog.json من الجهاز</button><input type="file" id="impf" accept=".json" hidden></div>' +
      '<div class="olog" id="olog">' + esc(logTxt || 'جاهز.') + '</div>';
  }
  function configView() {
    const g = C.config;
    return '<div class="card"><div class="ch"><b>إعدادات عامة لكل المستخدمين</b></div><div class="fgrid">' +
      '<label class="field"><span>رقم واتساب التفعيل (دولي بدون +)</span><input data-cf="whatsapp" dir="ltr" value="' + esc(g.whatsapp) + '" placeholder="2010xxxxxxxx"></label>' +
      '<label class="field half"><span>أيام التجربة المجانية</span><input data-cf="trialDays" data-n inputmode="numeric" value="' + esc(g.trialDays) + '"></label>' +
      '<label class="fchk half"><input type="checkbox" data-cfc="allowSpecChange"' + (g.allowSpecChange !== false ? ' checked' : '') + '> مسموح للمستخدم يغيّر تخصصه</label>' +
      '<label class="field"><span>عنوان شاشة الترحيب</span><input data-cf="welcomeTitle" value="' + esc(g.welcomeTitle) + '"></label>' +
      '<label class="field"><span>رسالة الترحيب</span><textarea data-cf="welcomeText" rows="3">' + esc(g.welcomeText) + '</textarea></label></div>' +
      '<p class="hint">تغيير أيام التجربة بيسري على الكل، حتى اللي بدأوا تجربة قبل كده.</p></div>' + colorsView();
  }
  const CG = [['fiber', 'فايبر'], ['clad', 'كلادينج'], ['uv', 'UV'], ['wood', 'خشابي'], ['frame', 'لون القطاع'], ['top', 'رخامة'], ['handle', 'مقابض'], ['wall', 'حيطة'], ['floor', 'أرضية']];
  const CT = [['solid', 'سادة'], ['matte', 'مط'], ['gloss', 'لامع'], ['wood', 'خشبي'], ['marble', 'رخامي'], ['metal', 'معدني'], ['tile', 'سيراميك']];
  let colG = 'fiber';
  function colorsView() {
    const L = C.config.colors || [];
    return '<div class="card"><div class="ch"><b>🎨 ألوان مطابخ الألوميتال (' + L.length + ')</b><small>بتظهر للصنايعي في «صمّم مطبخك» والـ 3D</small></div>' +
      '<div class="otabs" style="flex-wrap:wrap">' + CG.map(g => '<button class="' + (colG === g[0] ? 'on' : '') + '" data-colg="' + g[0] + '">' + g[1] + ' (' + L.filter(c => c.g === g[0]).length + ')</button>').join('') + '</div>' +
      '<div class="wrapx"><table class="mtbl"><thead><tr><th>اللون</th><th>الاسم</th><th>الشركة</th><th>الكود</th><th>الشكل</th><th></th></tr></thead><tbody>' +
      L.map((c, i) => c.g !== colG ? '' : '<tr><td><input type="color" data-col="' + i + '" data-k="hex" value="' + esc(c.hex) + '" style="width:44px;padding:2px"></td><td><input data-col="' + i + '" data-k="name" value="' + esc(c.name) + '"></td><td><input class="s" data-col="' + i + '" data-k="brand" value="' + esc(c.brand || '') + '" placeholder="سالوميل / علم الدين"></td><td><input class="s" data-col="' + i + '" data-k="code" dir="ltr" value="' + esc(c.code || '') + '"></td><td><select data-col="' + i + '" data-k="t">' + CT.map(t => '<option value="' + t[0] + '"' + (c.t === t[0] ? ' selected' : '') + '>' + t[1] + '</option>').join('') + '</select></td><td><button class="ib sm" data-coldel="' + i + '">✕</button></td></tr>').join('') +
      '</tbody></table></div><button class="btn ghost" data-coladd>➕ لون جديد في «' + CG.find(g => g[0] === colG)[1] + '»</button><p class="hint">اكتب اسم اللون وكوده زي ما هو في كتالوج الشركة (سالوميل، علم الدين، تكنوبوند…)، واختار أقرب لون له. «الشكل» بيحدد شكله في الرسم: خشبي بيطلع بعروق، ورخامي بيطلع بعروق رخام، ولامع بيطلع فيه لمعة.</p></div>';
  }
  function specsView() {
    return '<p class="hint">ده اللي بيظهر للمستخدم في شاشة "اختار تخصصك". التخصص المخفي مش بيظهر للمستخدمين الجداد، واللي شغالين عليه بيكملوا عادي.</p>' +
      C.specialties.map((s, i) => '<div class="card srow' + (s.active === false ? ' off' : '') + '"><span class="si">' + esc(s.icon || '🧰') + '</span><div class="sx"><b>' + esc(s.name) + '</b><span class="pill' + (s.active === false ? ' no' : '') + '">' + (s.active === false ? 'مخفي' : 'ظاهر') + '</span><small>' + s.templates.length + ' قالب • ' + s.materials.length + ' خامة • <span class="code">' + esc(s.id) + '</span></small></div><div class="sb">' +
        '<button class="ib sm" data-up="' + i + '" title="لفوق">▲</button><button class="ib sm" data-dn="' + i + '" title="لتحت">▼</button><button class="btn sm ghost" data-tog="' + i + '">' + (s.active === false ? '👁️ إظهار' : '🙈 إخفاء') + '</button><button class="btn sm pri" data-open="' + i + '">✏️ تعديل</button></div></div>').join('') +
      '<div class="row2"><button class="btn pri big" data-addspec>➕ تخصص جديد</button><button class="btn ghost" data-dupspec>⧉ تخصص جديد من نسخة تخصص موجود</button></div>';
  }
  function specView(s) {
    const kinds = [['bar', 'عود'], ['sheet', 'لوح'], ['acc', 'إكسسوار']];
    let h = '<div class="card"><div class="ch"><b>بيانات التخصص</b></div><div class="fgrid">' +
      '<label class="field half"><span>الاسم</span><input data-sp="name" value="' + esc(s.name) + '"></label><label class="field half"><span>أيقونة (إيموجي)</span><input data-sp="icon" value="' + esc(s.icon) + '"></label>' +
      '<label class="field half"><span>اللون</span><input type="color" data-sp="color" value="' + esc(s.color || '#1d3557') + '"></label><label class="field half"><span>الكود (إنجليزي، مبيتغيرش بعد النشر)</span><input data-sp="id" dir="ltr" value="' + esc(s.id) + '"></label>' +
      '<label class="field"><span>وصف قصير (بيظهر تحت الاسم)</span><input data-sp="desc" value="' + esc(s.desc || '') + '" placeholder="مثال: شبابيك، أبواب، مطابخ ألوميتال"></label>' +
      '<label class="fchk"><input type="checkbox" data-spa' + (s.active !== false ? ' checked' : '') + '> ظاهر للمستخدمين الجداد</label></div></div>';
    h += '<div class="card"><div class="ch"><b>القوالب (' + s.templates.length + ')</b><small>المقاس ← القطع</small></div>' + s.templates.map((t, i) => '<div class="srow" style="margin-bottom:6px"><span class="si" style="width:38px;height:38px;font-size:20px">' + esc(t.icon || '▫️') + '</span><div class="sx"><b>' + esc(t.name) + '</b><small>' + t.parts.length + ' قطعة • ' + t.accs.length + ' إكسسوار</small></div><div class="sb"><button class="ib sm" data-tup="' + i + '">▲</button><button class="btn sm ghost" data-tdup="' + i + '">⧉</button><button class="btn sm ghost danger" data-tdel="' + i + '">🗑️</button><button class="btn sm pri" data-topen="' + i + '">✏️</button></div></div>').join('') + '<button class="btn ghost" data-tadd>➕ قالب جديد</button></div>';
    h += '<div class="card"><div class="ch"><b>الخامات (' + s.materials.length + ')</b><small>المستخدم بيحط السعر والرصيد بنفسه</small></div><div class="wrapx"><table class="mtbl"><thead><tr><th>الاسم</th><th>النوع</th><th>المقاس / الوحدة</th><th>كود / وزن كجم/م</th><th>التسعير</th><th></th></tr></thead><tbody>' +
      s.materials.map((m, i) => '<tr><td><input data-m="' + i + '" data-k="name" value="' + esc(m.name) + '"><div class="code">' + esc(m.id) + '</div></td><td><select data-m="' + i + '" data-k="kind">' + kinds.map(k => '<option value="' + k[0] + '"' + (m.kind === k[0] ? ' selected' : '') + '>' + k[1] + '</option>').join('') + '</select></td><td>' +
        (m.kind === 'bar' ? '<input class="s" data-m="' + i + '" data-k="length" data-n value="' + esc(m.length) + '" title="طول العود سم">' : m.kind === 'sheet' ? '<input class="s" data-m="' + i + '" data-k="w" data-n value="' + esc(m.w) + '" title="عرض"> × <input class="s" data-m="' + i + '" data-k="h" data-n value="' + esc(m.h) + '" title="طول"><label style="display:block;font-size:11px"><input type="checkbox" data-mg="' + i + '"' + (m.grain ? ' checked' : '') + ' style="width:auto"> بدون لف</label>' : '<input class="s" data-m="' + i + '" data-k="unit" value="' + esc(m.unit || 'قطعة') + '">') +
        '</td><td><input class="s" data-m="' + i + '" data-k="code" dir="ltr" value="' + esc(m.code || '') + '" placeholder="كود">' + (m.kind === 'bar' ? ' <input class="s" data-m="' + i + '" data-k="weight" data-n value="' + esc(m.weight || '') + '" placeholder="وزن">' : '') + '</td><td>' + (m.kind === 'bar' ? '<select data-m="' + i + '" data-k="priceMode"><option value="bar"' + (m.priceMode !== 'm' ? ' selected' : '') + '>بالعود</option><option value="m"' + (m.priceMode === 'm' ? ' selected' : '') + '>بالمتر</option></select>' : m.kind === 'sheet' ? '<select data-m="' + i + '" data-k="priceMode"><option value="sheet"' + (m.priceMode !== 'm2' ? ' selected' : '') + '>باللوح</option><option value="m2"' + (m.priceMode === 'm2' ? ' selected' : '') + '>بالمتر²</option></select>' : '—') +
        '</td><td><button class="ib sm" data-mdel="' + i + '">✕</button></td></tr>').join('') + '</tbody></table></div><button class="btn ghost" data-madd>➕ خامة</button></div>';
    h += '<div class="card"><div class="ch"><b>🏢 الشركات / القطاعات (' + s.brands.length + ')</b><small>الصنايعي بيختار الشركة الأول وبعدين السيستم</small></div>' + s.brands.map((b, i) => '<div class="tpart"><div class="trow">' + (b.logo ? '<img src="' + esc(b.logo) + '" style="width:40px;height:40px;object-fit:contain;border-radius:8px;background:#fff">' : '<span style="width:40px;height:40px;border-radius:8px;background:' + esc(b.color || '#1d3557') + '"></span>') + '<input data-br="' + i + '" data-k="name" value="' + esc(b.name) + '" placeholder="اسم الشركة"><input data-br="' + i + '" data-k="sub" value="' + esc(b.sub || '') + '" placeholder="وصف"><input type="color" data-br="' + i + '" data-k="color" value="' + esc(b.color || '#1d3557') + '" style="flex:0 0 44px;padding:2px"><button class="ib sm" data-brdel="' + i + '">✕</button></div>' +
      '<div class="trow"><span class="code">' + esc(b.id) + ' • ' + s.templates.filter(t => t.smart && t.smart.brandId === b.id).length + ' سيستم</span></div>' + b.catalogs.map((k, j) => '<div class="trow"><input data-brc="' + i + '.' + j + '" value="' + esc(k.name || '') + '" placeholder="اسم الكتالوج"><a class="btn sm ghost" target="_blank" href="' + esc(k.url) + '">فتح</a><button class="ib sm" data-brcdel="' + i + '.' + j + '">✕</button></div>').join('') +
      '<div class="ibtns"><button class="btn sm ghost" data-brlogo="' + i + '">🖼️ لوجو</button><button class="btn sm ghost" data-brup="' + i + '">⬆️ رفع كتالوج</button><button class="btn sm ghost" data-brlink="' + i + '">🔗 رابط كتالوج</button></div></div>').join('') + '<button class="btn ghost" data-bradd>➕ شركة جديدة</button></div>';
    h += '<div class="card"><div class="ch"><b>الكتالوجات (' + s.catalogs.length + ')</b><small>PDF أو صور بتظهر للصنايعي في صفحة الكتالوجات</small></div>' + s.catalogs.map((k, i) => '<div class="trow"><input data-cat="' + i + '" data-k="brand" value="' + esc(k.brand || '') + '" placeholder="الشركة"><input data-cat="' + i + '" data-k="name" value="' + esc(k.name || '') + '" placeholder="الاسم / الوصف"><a class="btn sm ghost" target="_blank" href="' + esc(k.url) + '">فتح</a><button class="ib sm" data-catdel="' + i + '">✕</button></div>').join('') + '<div class="row2"><button class="btn ghost" data-catup>⬆️ رفع كتالوج (PDF / صورة)</button><button class="btn ghost" data-catlink>🔗 إضافة رابط كتالوج</button></div></div>';
    h += '<button class="btn danger ghost" data-sdel>🗑️ حذف التخصص نهائياً</button>';
    return h;
  }
  function tplView(s, t) {
    const mm = matMap(s); const mo = s.materials.map(m => ({ v: m.id, t: m.name })); const ao = s.materials.filter(m => m.kind === 'acc').map(m => ({ v: m.id, t: m.name }));
    const opt = (v, list) => list.map(o => '<option value="' + esc(o.v) + '"' + (o.v === v ? ' selected' : '') + '>' + esc(o.t) + '</option>').join('');
    const inp = (path, v, cls, ph) => '<input data-p="' + path + '" value="' + esc(v) + '" class="' + (cls || '') + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '>';
    const vars = E.buildVars(t, {});
    const sm = t.smart || {};
    let h = '<div class="card"><div class="fgrid"><label class="field half"><span>اسم القالب</span>' + inp('name', t.name) + '</label><label class="field half"><span>أيقونة</span>' + inp('icon', t.icon) + '</label></div><div class="code">' + esc(s.name) + ' / ' + esc(t.id) + '</div></div>';
    h += '<div class="card"><div class="ch"><b>🧠 الورشة الذكية</b><small>لو اخترت نوع، القالب بيظهر كسيستم في الورشة الذكية برسمته</small></div><div class="fgrid"><label class="field half"><span>النوع</span><select data-sm="type">' + opt(sm.type || '', [{ v: '', t: '— قالب عادي —' }, { v: 'slide', t: 'منزلق (جرار)' }, { v: 'hinged', t: 'مفصلي / قلاب' }, { v: 'door', t: 'باب' }, { v: 'fixed', t: 'ثابت' }, { v: 'kitchen', t: 'وحدة مطبخ' }]) + '</select></label>' +
      (sm.type ? '<label class="field half"><span>الشركة</span><select data-smb>' + opt(sm.brandId || '', [{ v: '', t: '— اختار —' }].concat(s.brands.map(b => ({ v: b.id, t: b.name })))) + '</select></label><label class="field half"><span>اسم السيستم / السيريز</span><input data-smi="series" value="' + esc(sm.series || '') + '" placeholder="Nano 55"></label><label class="fchk"><input type="checkbox" data-smv' + (sm.verified ? ' checked' : '') + '> ✅ التخصيم اتراجع واتعتمد (بيشيل تحذير «تخصيم مبدئي»)</label><label class="field"><span>وصف قصير</span><input data-smi="desc" value="' + esc(sm.desc || '') + '"></label><label class="field"><span>رابط كتالوج السيستم</span><input data-smi="catalogUrl" dir="ltr" value="' + esc(sm.catalogUrl || '') + '"></label><button class="btn sm ghost" data-smup>⬆️ رفع كتالوج للسيستم</button>' : '') + '</div>' +
      (sm.type ? '<p class="hint">الرسمة بتستخدم: W العرض، H الارتفاع، N عدد الضلف، TF الثابت العلوي، BAR البار، NET السلك، PN الحشو، DV التقسيم.</p>' : '') + '</div>';
    h += '<div class="card"><div class="ch"><b>المدخلات</b><small>اللي بيكتبها الصنايعي — الرمز / الاسم / القيمة الافتراضية</small></div>' + t.inputs.map((x, i) => '<div class="tpart"><div class="trow">' + inp('inputs.' + i + '.k', x.k, 'k') + inp('inputs.' + i + '.label', x.label, '', 'الاسم') + inp('inputs.' + i + '.def', x.def, 'n', 'افتراضي') + '<select data-it="' + i + '" style="flex:0 0 110px">' + opt(x.t || '', [{ v: '', t: 'رقم' }, { v: 'choice', t: 'اختيارات' }, { v: 'bool', t: 'نعم / لا' }]) + '</select><button class="ib sm" data-del="inputs.' + i + '">✕</button></div>' + (x.t === 'choice' ? '<div class="trow"><label>الاختيارات (قيمة:اسم، مفصولة بفاصلة)<input data-ich="' + i + '" value="' + esc((x.ch || []).map(c => c[0] + ':' + c[1]).join('، ')) + '" placeholder="2:2 ضلفة، 3:3 ضلف"></label></div>' : '') + '</div>').join('') + '<button class="btn sm ghost" data-addl="inputs">➕ مدخل</button></div>';
    h += '<div class="card"><div class="ch"><b>متغيرات محسوبة</b><small>مثال SW = (W-5)/2+3</small></div>' + t.derived.map((x, i) => '<div class="trow">' + inp('derived.' + i + '.k', x.k, 'k') + '<span>=</span>' + inp('derived.' + i + '.f', x.f, 'f') + '<button class="ib sm" data-del="derived.' + i + '">✕</button></div>').join('') + '<button class="btn sm ghost" data-addl="derived">➕ متغير</button></div>';
    h += '<div class="card"><div class="ch"><b>القطع</b><small>عود: الطول • لوح: عرض×طول • إكسسوار: العدد بس</small></div>' + t.parts.map((p, i) => { const m = mm[p.mat] || {}; return '<div class="tpart"><div class="trow">' + inp('parts.' + i + '.name', p.name, '', 'اسم القطعة') + '<select data-p="parts.' + i + '.mat">' + opt(p.mat, mo) + '</select><button class="ib sm" data-del="parts.' + i + '">✕</button></div><div class="trow"><label>العدد' + inp('parts.' + i + '.qty', p.qty, 'f') + '</label><label>المجموعة<select data-p="parts.' + i + '.group">' + opt(p.group || '', [{ v: '', t: '—' }, { v: 'frame', t: 'حلق' }, { v: 'sash', t: 'ضلف' }, { v: 'net', t: 'سلك' }, { v: 'bead', t: 'كلبس' }, { v: 'glass', t: 'زجاج' }, { v: 'panel', t: 'حشو' }]) + '</select></label>' + (m.kind === 'sheet' ? '<label>عرض' + inp('parts.' + i + '.w', p.w, 'f') + '</label><label>طول' + inp('parts.' + i + '.h', p.h, 'f') + '</label>' : m.kind === 'bar' ? '<label>الطول' + inp('parts.' + i + '.len', p.len, 'f') + '</label><label>الزاوية' + inp('parts.' + i + '.angle', p.angle || '', 'n', '45°') + '</label>' : '') + '</div></div>'; }).join('') + '<button class="btn sm ghost" data-addl="parts">➕ قطعة</button></div>';
    h += '<div class="card"><div class="ch"><b>الإكسسوارات</b></div>' + t.accs.map((a, i) => '<div class="trow"><select data-p="accs.' + i + '.mat">' + opt(a.mat, ao) + '</select>' + inp('accs.' + i + '.qty', a.qty, 'f', 'الكمية') + '<button class="ib sm" data-del="accs.' + i + '">✕</button></div>').join('') + '<button class="btn sm ghost" data-addl="accs">➕ إكسسوار</button></div>';
    const accOpts = [{ v: '', t: '— بدون —' }].concat(ao);
    h += '<div class="card"><div class="ch"><b>اختيارات الإكسسوار</b><small>الصنايعي بيختار من بينهم (سكاكة، عجل، مقبض...)</small></div>' + (t.slots || []).map((sl, i) => '<div class="tpart"><div class="trow"><input data-sl="' + i + '.label" value="' + esc(sl.label) + '" placeholder="الاسم (مثلاً السكاكة)"><label>العدد<input data-sl="' + i + '.qty" value="' + esc(sl.qty) + '" class="f"></label><button class="ib sm" data-sldel="' + i + '">✕</button></div><div class="trow"><label>المتاح (Ctrl للاختيار المتعدد)<select multiple size="5" data-slopt="' + i + '">' + accOpts.map(o => '<option value="' + esc(o.v) + '"' + ((sl.opts || []).indexOf(o.v) >= 0 ? ' selected' : '') + '>' + esc(o.t) + '</option>').join('') + '</select></label><label>الافتراضي<select data-sldef="' + i + '">' + accOpts.filter(o => (sl.opts || []).indexOf(o.v) >= 0).map(o => '<option value="' + esc(o.v) + '"' + (o.v === sl.def ? ' selected' : '') + '>' + esc(o.t) + '</option>').join('') + '</select></label></div></div>').join('') + '<button class="btn sm ghost" data-sladd>➕ اختيار إكسسوار</button></div>';
    h += '<div class="card"><label class="field"><span>المصنعية (معادلة)</span>' + inp('labor', t.labor, 'f') + '<small>A = المساحة م² • P = المحيط م • مثال: A*150</small></label></div>';
    h += '<div class="card help"><b>المتاح في المعادلات:</b> <span class="code">' + Object.keys(vars).map(k => k + '=' + E.fmtNum(vars[k])).join(', ') + '</span><br>دوال: ceil floor round min max if(شرط،أ،ب)</div><div id="tpv"></div>';
    return h;
  }
  function preview() {
    const el = $('#tpv'); if (!el || !curTpl) return;
    const ex = E.expandItem(curTpl, { vals: {}, qty: 1 }, matMap(curSpec));
    el.innerHTML = '<div class="card ' + (ex.errors.length ? 'warnc' : '') + '"><div class="ch"><b>تجربة بالقيم الافتراضية</b></div>' + (ex.errors.length ? '<div class="neg">' + ex.errors.map(esc).join('<br>') + '</div>' : '') + ex.pieces.map(p => esc(p.name) + ': <b>' + (p.len !== undefined ? E.fmtNum(p.len) : E.fmtNum(p.w) + '×' + E.fmtNum(p.h)) + '</b> ×' + p.qty).join(' • ') + '<br><small>' + ex.accs.map(a => esc((matMap(curSpec)[a.mat] || {}).name) + ' ' + E.fmtNum(a.qty)).join(' • ') + '</small><br><small>مصنعية: ' + E.fmtNum(ex.labor) + '</small></div>';
  }

  function bind() {
    on('[data-view]', 'click', (e, el) => { view = el.dataset.view; curTpl = null; render(); });
    on('[data-back]', 'click', () => { if (view === 'tpl') { view = 'spec'; curTpl = null; } else { view = 'specs'; curSpec = null; } render(); window.scrollTo(0, 0); });
    on('[data-pub]', 'click', () => ask('نشر التعديلات لكل المستخدمين؟', publish));
    // conn
    on('[data-savec]', 'click', () => { store.set(KEYS.tok, $('#c_tok').value.replace(/\s/g, '')); store.set(KEYS.repo, $('#c_repo').value.trim()); store.set(KEYS.branch, $('#c_branch').value.trim()); store.set(KEYS.path, $('#c_path').value.trim()); toast('اتحفظ'); });
    on('[data-test]', 'click', () => { store.set(KEYS.tok, $('#c_tok').value.replace(/\s/g, '')); testToken(); });
    on('[data-show]', 'change', (e, el) => { $('#c_tok').type = el.checked ? 'text' : 'password'; });
    on('[data-load]', 'click', () => { store.set(KEYS.tok, $('#c_tok').value.replace(/\s/g, '')); store.set(KEYS.repo, $('#c_repo').value.trim()); store.set(KEYS.branch, $('#c_branch').value.trim()); store.set(KEYS.path, $('#c_path').value.trim()); if (dirty) ask('عندك تعديلات متنشرتش، هتضيع. تحمّل برضه؟', loadRemote); else loadRemote(); });
    on('[data-def]', 'click', () => ask('تبدأ من الكتالوج الافتراضي (4 تخصصات)؟ أي تعديلات مش منشورة هتضيع.', () => { const v = C ? C.version : 0; C = D.defaultCatalog(); C.version = v; fix(); mark(); view = 'specs'; render(); }));
    on('[data-exp]', 'click', exportFile);
    on('[data-merge]', 'click', () => ask('هنضيف القوالب والخامات الجديدة اللي مش موجودة عندك (من غير ما نلمس تعديلاتك). تكمل؟', mergeDefaults));
    on('[data-imp]', 'click', () => $('#impf').click());
    const f = $('#impf'); if (f) f.onchange = e => { const r = new FileReader(); r.onload = () => { try { const o = JSON.parse(r.result); if (!Array.isArray(o.specialties)) throw 0; const v = C ? C.version : (o.version || 0); C = o; C.version = Math.max(v, o.version || 0); fix(); mark(); view = 'specs'; render(); toast('اتفتح الملف'); } catch (x) { toast('ملف غير صالح'); } }; r.readAsText(e.target.files[0]); };
    // config
    on('[data-cf]', 'input', (e, el) => { C.config[el.dataset.cf] = el.dataset.n !== undefined ? num(el.value) : el.value; mark(); });
    on('[data-cfc]', 'change', (e, el) => { C.config[el.dataset.cfc] = el.checked; mark(); });
    on('[data-colg]', 'click', (e, el) => { colG = el.dataset.colg; render(); });
    on('[data-col]', 'change', (e, el) => { C.config.colors[+el.dataset.col][el.dataset.k] = el.value; mark(); });
    on('[data-coldel]', 'click', (e, el) => { C.config.colors.splice(+el.dataset.coldel, 1); mark(); render(); });
    on('[data-coladd]', 'click', () => { C.config.colors.push({ id: rid('c'), g: colG, name: 'لون جديد', hex: '#cccccc', t: 'solid', brand: '', code: '' }); mark(); render(); });
    // specs list
    const S = C ? C.specialties : [];
    on('[data-up]', 'click', (e, el) => { const i = +el.dataset.up; if (i > 0) { [S[i - 1], S[i]] = [S[i], S[i - 1]]; mark(); render(); } });
    on('[data-dn]', 'click', (e, el) => { const i = +el.dataset.dn; if (i < S.length - 1) { [S[i + 1], S[i]] = [S[i], S[i + 1]]; mark(); render(); } });
    on('[data-tog]', 'click', (e, el) => { const s = S[+el.dataset.tog]; s.active = s.active === false; mark(); render(); });
    on('[data-open]', 'click', (e, el) => { curSpec = S[+el.dataset.open]; view = 'spec'; render(); window.scrollTo(0, 0); });
    on('[data-addspec]', 'click', () => { const s = { id: rid('sp'), name: 'تخصص جديد', icon: '🧰', color: '#8e6bbf', active: false, desc: '', materials: [], templates: [] }; S.push(s); curSpec = s; view = 'spec'; mark(); render(); });
    on('[data-dupspec]', 'click', () => {
      const w = document.createElement('div'); w.id = 'modal'; w.innerHTML = '<div class="mbg"></div><div class="msheet"><h3>نسخة من أي تخصص؟</h3>' + S.map((s, i) => '<button class="btn ghost" data-from="' + i + '">' + esc(s.icon + ' ' + s.name) + '</button>').join('') + '</div>'; document.body.appendChild(w);
      w.querySelector('.mbg').onclick = () => w.remove();
      w.querySelectorAll('[data-from]').forEach(b => { b.onclick = () => { const s = clone(S[+b.dataset.from]); s.id = rid('sp'); s.name += ' (نسخة)'; s.active = false; S.push(s); curSpec = s; view = 'spec'; w.remove(); mark(); render(); }; });
    });
    if (view === 'spec' && curSpec) bindSpec(curSpec);
    if (view === 'tpl' && curTpl) bindTpl(curSpec, curTpl);
  }
  function bindSpec(s) {
    on('[data-sp]', 'input', (e, el) => { let v = el.value; if (el.dataset.sp === 'id') { v = v.replace(/[^A-Za-z0-9_-]/g, '').toLowerCase(); if (!v) return; } s[el.dataset.sp] = v; mark(); });
    on('[data-spa]', 'change', (e, el) => { s.active = el.checked; mark(); });
    on('[data-br]', 'input', (e, el) => { s.brands[+el.dataset.br][el.dataset.k] = el.value; mark(); });
    on('[data-brdel]', 'click', (e, el) => { const b = s.brands[+el.dataset.brdel]; const n = s.templates.filter(t => t.smart && t.smart.brandId === b.id).length; if (n) return toast('الشركة عليها ' + n + ' سيستم — انقلهم أو احذفهم الأول'); s.brands.splice(+el.dataset.brdel, 1); mark(); render(); });
    on('[data-bradd]', 'click', () => { s.brands.push({ id: rid('br'), name: 'شركة جديدة', sub: '', color: '#2f80b5', logo: '', catalogs: [] }); mark(); render(); });
    on('[data-brc]', 'input', (e, el) => { const [i, j] = el.dataset.brc.split('.'); s.brands[+i].catalogs[+j].name = el.value; mark(); });
    on('[data-brcdel]', 'click', (e, el) => { const [i, j] = el.dataset.brcdel.split('.'); s.brands[+i].catalogs.splice(+j, 1); mark(); render(); });
    on('[data-brup]', 'click', (e, el) => pickUpload((url, fname) => { s.brands[+el.dataset.brup].catalogs.push({ name: fname.replace(/\.[^.]+$/, ''), url }); mark(); render(); }));
    on('[data-brlogo]', 'click', (e, el) => pickUpload(url => { s.brands[+el.dataset.brlogo].logo = url; mark(); render(); }));
    on('[data-brlink]', 'click', (e, el) => { const u = prompt('رابط الكتالوج (https://...)'); if (u) { s.brands[+el.dataset.brlink].catalogs.push({ name: 'كتالوج', url: u.trim() }); mark(); render(); } });
    on('[data-cat]', 'input', (e, el) => { s.catalogs[+el.dataset.cat][el.dataset.k] = el.value; mark(); });
    on('[data-catdel]', 'click', (e, el) => { s.catalogs.splice(+el.dataset.catdel, 1); mark(); render(); });
    on('[data-catup]', 'click', () => pickUpload((url, fname) => { s.catalogs.push({ brand: '', name: fname.replace(/\.[^.]+$/, ''), url }); mark(); render(); }));
    on('[data-catlink]', 'click', () => { const u = prompt('رابط الكتالوج (https://...)'); if (u) { s.catalogs.push({ brand: '', name: 'كتالوج', url: u.trim() }); mark(); render(); } });
    on('[data-sdel]', 'click', () => ask('حذف تخصص "' + s.name + '" نهائياً من الكتالوج؟ المستخدمين اللي شغالين عليه بيكملوا ببياناتهم، بس مش هيوصلهم تحديثات. لو عايز توقفه بس استخدم "إخفاء".', () => { C.specialties.splice(C.specialties.indexOf(s), 1); curSpec = null; view = 'specs'; mark(); render(); }));
    on('[data-topen]', 'click', (e, el) => { curTpl = s.templates[+el.dataset.topen]; view = 'tpl'; render(); preview(); window.scrollTo(0, 0); });
    on('[data-tadd]', 'click', () => { const t = { id: rid('t'), name: 'قالب جديد', icon: '▫️', inputs: [{ k: 'W', label: 'العرض', def: 100 }, { k: 'H', label: 'الارتفاع', def: 100 }], derived: [], parts: [], accs: [], labor: '0' }; s.templates.push(t); curTpl = t; view = 'tpl'; mark(); render(); preview(); });
    on('[data-tdup]', 'click', (e, el) => { const t = clone(s.templates[+el.dataset.tdup]); t.id = rid('t'); t.name += ' (نسخة)'; s.templates.splice(+el.dataset.tdup + 1, 0, t); mark(); render(); });
    on('[data-tup]', 'click', (e, el) => { const i = +el.dataset.tup; if (i > 0) { [s.templates[i - 1], s.templates[i]] = [s.templates[i], s.templates[i - 1]]; mark(); render(); } });
    on('[data-tdel]', 'click', (e, el) => ask('حذف القالب "' + s.templates[+el.dataset.tdel].name + '"؟', () => { s.templates.splice(+el.dataset.tdel, 1); mark(); render(); }));
    on('[data-m]', 'input', (e, el) => { if (el.tagName === 'SELECT') return; const m = s.materials[+el.dataset.m]; m[el.dataset.k] = el.dataset.n !== undefined ? num(el.value) : el.value; mark(); });
    on('select[data-m]', 'change', (e, el) => { const m = s.materials[+el.dataset.m]; m[el.dataset.k] = el.value; if (el.dataset.k === 'kind') { if (el.value === 'bar') { m.length = m.length || 600; m.priceMode = 'bar'; } if (el.value === 'sheet') { m.w = m.w || 244; m.h = m.h || 122; m.priceMode = 'sheet'; } if (el.value === 'acc') m.unit = m.unit || 'قطعة'; } mark(); render(); });
    on('[data-mg]', 'change', (e, el) => { s.materials[+el.dataset.mg].grain = el.checked; mark(); });
    on('[data-madd]', 'click', () => { s.materials.push({ id: rid('m'), kind: 'bar', name: 'خامة جديدة', length: 600, price: 0, priceMode: 'bar' }); mark(); render(); });
    on('[data-mdel]', 'click', (e, el) => { const m = s.materials[+el.dataset.mdel]; const used = s.templates.filter(t => t.parts.concat(t.accs).some(p => p.mat === m.id)).map(t => t.name); if (used.length) return toast('الخامة مستخدمة في: ' + used.join('، ')); s.materials.splice(+el.dataset.mdel, 1); mark(); render(); });
  }
  function bindTpl(s, t) {
    const setP = (path, v) => { const ps = path.split('.'); let o = t; for (let i = 0; i < ps.length - 1; i++) o = o[ps[i]]; o[ps[ps.length - 1]] = v; };
    on('input[data-p]', 'input', (e, el) => { let v = el.value; if (/\.def$/.test(el.dataset.p)) v = num(v); if (/\.k$/.test(el.dataset.p)) v = v.replace(/[^A-Za-z0-9_]/g, '').toUpperCase(); setP(el.dataset.p, v); mark(); preview(); });
    on('select[data-p]', 'change', (e, el) => { setP(el.dataset.p, el.value); const m = matMap(s)[el.value]; if (m && /^parts\.\d+\.mat$/.test(el.dataset.p)) { const p = t.parts[+el.dataset.p.split('.')[1]]; if (m.kind === 'bar' && !p.len) p.len = 'W'; if (m.kind === 'sheet') { p.w = p.w || 'W'; p.h = p.h || 'H'; } } mark(); render(); preview(); });
    on('[data-del]', 'click', (e, el) => { const [a, i] = el.dataset.del.split('.'); t[a].splice(+i, 1); mark(); render(); preview(); });
    on('[data-sm]', 'change', (e, el) => { if (el.value) { t.smart = Object.assign({ brand: '', desc: '' }, t.smart || {}, { type: el.value }); } else delete t.smart; mark(); render(); preview(); });
    on('[data-smi]', 'input', (e, el) => { t.smart[el.dataset.smi] = el.value; mark(); });
    on('[data-smb]', 'change', (e, el) => { t.smart.brandId = el.value; const b = s.brands.find(x => x.id === el.value); t.smart.brand = b ? b.name : ''; mark(); });
    on('[data-smv]', 'change', (e, el) => { t.smart.verified = el.checked; mark(); });
    on('[data-sl]', 'input', (e, el) => { const [i, k] = el.dataset.sl.split('.'); t.slots[+i][k] = el.value; mark(); preview(); });
    on('[data-sldel]', 'click', (e, el) => { t.slots.splice(+el.dataset.sldel, 1); mark(); render(); preview(); });
    on('[data-sladd]', 'click', () => { t.slots = t.slots || []; t.slots.push({ k: 'acc' + t.slots.length, label: 'اختيار إكسسوار', qty: '1', def: '', opts: [''] }); mark(); render(); preview(); });
    on('[data-slopt]', 'change', (e, el) => { const sl = t.slots[+el.dataset.slopt]; sl.opts = Array.from(el.selectedOptions).map(o => o.value); if (sl.opts.indexOf(sl.def) < 0) sl.def = sl.opts[0] || ''; mark(); render(); preview(); });
    on('[data-sldef]', 'change', (e, el) => { t.slots[+el.dataset.sldef].def = el.value; mark(); preview(); });
    on('[data-smup]', 'click', () => pickUpload(url => { t.smart.catalogUrl = url; mark(); render(); preview(); }));
    on('[data-it]', 'change', (e, el) => { const x = t.inputs[+el.dataset.it]; if (el.value) x.t = el.value; else delete x.t; if (x.t === 'choice' && !x.ch) x.ch = [[1, 'اختيار 1'], [2, 'اختيار 2']]; if (x.t !== 'choice') delete x.ch; mark(); render(); preview(); });
    on('[data-ich]', 'change', (e, el) => { const x = t.inputs[+el.dataset.ich]; x.ch = el.value.split(/[،,]/).map(z => z.trim()).filter(Boolean).map(z => { const k = z.indexOf(':'); return k > 0 ? [num(z.slice(0, k)), z.slice(k + 1).trim()] : [num(z), z]; }); mark(); preview(); });
    on('[data-addl]', 'click', (e, el) => { const a = el.dataset.addl; if (a === 'inputs') t.inputs.push({ k: 'X' + t.inputs.length, label: '', def: 0 }); if (a === 'derived') t.derived.push({ k: 'V' + t.derived.length, f: '0' }); if (a === 'parts') { const m = s.materials.find(x => x.kind !== 'acc') || s.materials[0]; if (!m) return toast('ضيف خامات للتخصص الأول'); t.parts.push({ name: 'قطعة', mat: m.id, qty: '1', len: 'W', w: 'W', h: 'H' }); } if (a === 'accs') { const m = s.materials.find(x => x.kind === 'acc'); if (!m) return toast('مفيش إكسسوارات في خامات التخصص'); t.accs.push({ mat: m.id, qty: '1' }); } mark(); render(); preview(); });
  }

  // ---------- boot ----------
  try { const d = JSON.parse(store.get(KEYS.draft) || 'null'); if (d && d.C) { C = d.C; sha = d.sha; dirty = true; fix(); log('اترجعت تعديلات محفوظة على الجهاز لسه متنشرتش.'); } } catch (e) {}
  if (!C) view = 'conn';
  render();
  if (!C && conn().tok) loadRemote();
  window.addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
})();
