/*! © 2026 Nibrix (nibrix.net) — الأسطى | Osta. All rights reserved. Unauthorized copying, modification, redistribution or reverse-engineering is prohibited. */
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

  let C = null, sha = null, dirty = false, view = 'home', curSpec = null, curTpl = null, logTxt = '', specTab = 'info', tplTab = 'basic', ghUser = store.get('osta_owner_user');
  const ss = { get: k => { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }, set: (k, v) => { try { if (v) sessionStorage.setItem(k, v); else sessionStorage.removeItem(k); } catch (e) {} } };
  const conn = () => ({ tok: ss.get(KEYS.tok) || store.get(KEYS.tok), remember: !!store.get(KEYS.tok), repo: store.get(KEYS.repo) || 'nibrix/nibrix.github.io', branch: store.get(KEYS.branch) || 'main', path: store.get(KEYS.path) || 'osta/catalog.json' });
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
      ghUser = j.login; store.set('osta_owner_user', j.login); toast('التوكن سليم: ' + j.login); render();
    } catch (e) { ghUser = ''; store.set('osta_owner_user', ''); log('❌ ' + e.message); toast('التوكن مش شغال'); render(); }
  }
  async function loadRemote() {
    try {
      log('تحميل الكتالوج من GitHub...');
      const j = await gh('GET'); C = JSON.parse(j.content ? b64d(j.content) : await (await fetch(j.download_url + (j.download_url.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' })).text()); sha = j.sha; dirty = false;
      fix(); store.set(KEYS.draft, ''); log('تم التحميل — النسخة رقم ' + C.version); toast('اتحمّل الكتالوج'); view = 'home'; render();
    } catch (e) {
      if (e.status === 404) { log('الملف مش موجود على GitHub. ابدأ من الافتراضي واحفظ عشان يتعمل.'); toast('الملف مش موجود لسه'); if (!C) { C = D.defaultCatalog(); sha = null; mark(); render(); } }
      else { log('خطأ: ' + e.message); toast('فشل التحميل: ' + e.message); }
    }
  }
  async function publish() {
    if (!C) return;
    const errs = validate(); if (errs.length) { toast('في أخطاء لازم تتصلّح'); log('أخطاء:\n- ' + errs.join('\n- ')); view = 'publish'; render(); return; }
    try {
      C.version = (Number(C.version) || 0) + 1; C.updated = new Date().toISOString().slice(0, 10);
      log('نشر النسخة ' + C.version + '...');
      if (!sha) { try { const cur = await gh('GET'); sha = cur.sha; if (cur.content) { try { const rv = JSON.parse(b64d(cur.content)).version || 0; if (rv >= C.version) C.version = rv + 1; } catch (x) {} } } catch (x) { if (x.status !== 404) throw x; } }
      const body = { message: 'Osta catalog v' + C.version, content: b64e(JSON.stringify(C)), branch: conn().branch }; if (sha) body.sha = sha;
      let j;
      try { j = await gh('PUT', body); }
      catch (x) { if (x.status !== 409 && x.status !== 422) throw x; const cur = await gh('GET'); sha = cur.sha; body.sha = sha; j = await gh('PUT', body); } sha = j.content && j.content.sha; dirty = false; store.set(KEYS.draft, '');
      log('اتنشر ✅ — هيوصل للمستخدمين خلال دقيقة لـ 5 دقايق'); toast('اتنشر ✅'); render();
    } catch (e) {
      C.version = (Number(C.version) || 1) - 1;
      log('فشل النشر: ' + e.message); toast('فشل النشر — شوف السجل'); view = 'publish'; render();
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
  function pickUpload(cb) { const i = document.createElement('input'); i.type = 'file'; i.accept = '.pdf,image/*'; i.onchange = () => { const f = i.files[0]; if (!f) return; const up = async () => { toast('جاري الرفع...'); try { const url = await uploadFile(f); cb(url, f.name); toast('اترفع ✅'); } catch (e) { log('❌ ' + e.message); toast('فشل الرفع: ' + e.message); } }; if (/\.pdf$/i.test(f.name)) ask('⚖️ ارفع بس ملفات إنت عاملها أو معاك إذن مكتوب بنشرها. كتالوجات الشركات التانية الأأمن تحط لها «رابط» لموقعهم أو صفحتهم بدل ما ترفع الملف على موقعك. ترفع الملف ده؟', up); else up(); }; i.click(); }
  function mergeDefaults() {
    const D0 = D.defaultCatalog(); let n = 0;
    D0.specialties.forEach(ds => {
      let s = C.specialties.find(x => x.id === ds.id); if (!s) { C.specialties.push(clone(ds)); n += ds.templates.length; return; }
      ds.materials.forEach(m => { if (!s.materials.some(x => x.id === m.id)) { s.materials.push(clone(m)); n++; } });
      ds.templates.forEach(t => { const i = s.templates.findIndex(x => x.id === t.id); if (i < 0) { s.templates.push(clone(t)); n++; } else if (t.smart && t.smart.type === 'kitchen') { s.templates[i] = clone(t); n++; } });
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
  const NAV = [['home', '🏠', 'الرئيسية', 'ملخص وحالة كل حاجة'], ['specs', '🧰', 'التخصصات', 'القوالب والخامات والشركات والكتالوجات'], ['colors', '🎨', 'ألوان المطابخ', 'فايبر، كلادينج، UV، رخام، مقابض'], ['config', '⚙️', 'إعدادات البرنامج', 'واتساب، التجربة، الترحيب، الإعلانات، البرو'], ['control', '📱', 'التحكم في البرنامج', 'الأقسام، رسالة للمستخدمين، الافتراضي، البرو، الإعلانات'], ['prices', '💰', 'الأسعار', 'أسعار الخامات وزيادة بالنسبة'], ['conn', '🔌', 'ربط GitHub', 'التوكن والمستودع'], ['tools', '🧩', 'أدوات الكتالوج', 'إضافة الجديد، نسخة احتياطية، استيراد'], ['publish', '🚀', 'النشر والسجل', 'راجع وانشر للمستخدمين']];
  const navOf = v => ['spec', 'tpl'].includes(v) ? 'specs' : v;
  function stats() {
    const S = C ? C.specialties : []; let tpl = 0, mat = 0, br = 0, cat = 0, sm = 0, unv = [];
    S.forEach(s => { tpl += s.templates.length; mat += s.materials.length; br += s.brands.length; cat += s.catalogs.length + s.brands.reduce((a, b) => a + b.catalogs.length, 0); s.templates.forEach(t => { if (t.smart) { sm++; if (!t.smart.verified && t.smart.type !== 'kitchen') unv.push([s, t]); } }); });
    return { specs: S.length, on: S.filter(s => s.active !== false).length, tpl, mat, br, cat, sm, unv, colors: C ? (C.config.colors || []).length : 0 };
  }
  function crumbs() {
    if (view === 'spec' && curSpec) return '<div class="ocrumb"><a data-view="specs">🧰 التخصصات</a> › <b>' + esc(curSpec.icon + ' ' + curSpec.name) + '</b></div>';
    if (view === 'tpl' && curTpl) return '<div class="ocrumb"><a data-view="specs">🧰 التخصصات</a> › <a data-back>' + esc(curSpec.icon + ' ' + curSpec.name) + '</a> › <b>' + esc(curTpl.name) + '</b></div>';
    const n = NAV.find(x => x[0] === view); return n ? '<div class="ohead"><span class="oico">' + n[1] + '</span><div><h2>' + n[2] + '</h2><small>' + n[3] + '</small></div></div>' : '';
  }
  function render() {
    if (!C && !['conn', 'tools', 'publish'].includes(view)) view = 'conn';
    let body = '';
    if (!C && view === 'conn') body = '<div class="card ohint">👋 أول مرة؟ حط التوكن هنا ودوس «اختبار التوكن»، وبعدين «تحميل الكتالوج من الموقع». ولو لسه مفيش كتالوج منشور، روح «🧩 أدوات الكتالوج» ودوس «ابدأ من الكتالوج الافتراضي».</div>' + connView();
    else if (view === 'spec' && curSpec) body = specView(curSpec);
    else if (view === 'tpl' && curSpec && curTpl) body = tplView(curSpec, curTpl);
    else if (view === 'config') body = configView();
    else if (view === 'control') body = controlView();
    else if (view === 'prices') body = pricesView();
    else if (view === 'colors') body = colorsView();
    else if (view === 'conn') body = connView();
    else if (view === 'tools') body = toolsView();
    else if (view === 'publish') body = publishView();
    else if (view === 'specs') body = specsView();
    else body = homeView();
    const cv = navOf(view);
    $('#app').innerHTML = '<header class="top"><div class="topin">' + (['spec', 'tpl'].includes(view) ? '<button class="ib" data-back>➜</button>' : '<span class="ib0"></span>') + '<h1>لوحة المالك — الأسطى</h1><span class="ib0"></span></div></header>' +
      '<div class="olay"><nav class="onav">' + NAV.map(n => '<button class="' + (cv === n[0] ? 'on' : '') + '" data-view="' + n[0] + '"><span>' + n[1] + '</span><b>' + n[2] + '</b>' + (n[0] === 'publish' && dirty ? '<i class="odot"></i>' : '') + (n[0] === 'conn' && !ghUser ? '<i class="odot w"></i>' : '') + '</button>').join('') + '</nav>' +
      '<main class="page omain">' + crumbs() + body + '</main></div>' +
      '<div class="osave"><span class="st' + (dirty ? ' dirty' : '') + '">' + (C ? (dirty ? '● في تعديلات لسه متنشرتش' : '✔ كل حاجة منشورة — نسخة ' + C.version) : 'مفيش كتالوج متحمّل') + '</span>' + (C ? '<button class="btn pri" data-pub>🚀 نشر للمستخدمين</button>' : '') + '</div>';
    bind(); bindExtra();
    if (view === 'tpl') preview();
    const an = $('.onav button.on'); if (an && window.innerWidth < 900) { const nv = $('.onav'); nv.scrollLeft = an.offsetLeft - (nv.clientWidth - an.clientWidth) / 2; }
  }
  function homeView() {
    const st = stats(); const errs = validate();
    const tile = (v, ico, t, d, n) => '<button class="otile" data-view="' + v + '"><span class="oti">' + ico + '</span><b>' + t + '</b><small>' + d + '</small>' + (n !== undefined ? '<em>' + n + '</em>' : '') + '</button>';
    return '<div class="ostat3">' +
      '<div class="ostat ' + (ghUser ? 'ok' : 'warn') + '" data-view="conn"><span>🔌</span><div><b>' + (ghUser ? 'متربط بـ GitHub' : 'مش متربط') + '</b><small>' + (ghUser ? 'الحساب: ' + esc(ghUser) : 'روح «ربط GitHub» وحط التوكن') + '</small></div></div>' +
      '<div class="ostat ' + (dirty ? 'warn' : 'ok') + '" data-view="publish"><span>🚀</span><div><b>' + (dirty ? 'في تعديلات متنشرتش' : 'منشور') + '</b><small>نسخة الكتالوج ' + C.version + (C.updated ? ' • ' + esc(C.updated) : '') + '</small></div></div>' +
      '<div class="ostat ' + (errs.length ? 'bad' : 'ok') + '" data-view="publish"><span>' + (errs.length ? '⛔' : '✅') + '</span><div><b>' + (errs.length ? errs.length + ' مشكلة لازم تتصلّح' : 'مفيش أخطاء') + '</b><small>قبل النشر بنراجع كل القوالب</small></div></div></div>' +
      '<div class="otiles">' + tile('specs', '🧰', 'التخصصات', st.on + ' ظاهر من ' + st.specs, st.tpl + ' قالب') + tile('colors', '🎨', 'ألوان المطابخ', 'الألوان والأكواد', st.colors) + tile('config', '⚙️', 'إعدادات البرنامج', 'واتساب • التجربة • الترحيب') + tile('conn', '🔌', 'ربط GitHub', ghUser ? esc(ghUser) : 'مش متربط') + tile('tools', '🧩', 'أدوات الكتالوج', 'إضافة الجديد • نسخة احتياطية') + tile('publish', '🚀', 'النشر والسجل', dirty ? 'في تعديلات' : 'كله منشور') + '</div>' +
      '<div class="card"><div class="ch"><b>📊 الكتالوج بالأرقام</b></div><div class="onums">' + [['تخصص', st.specs], ['قالب', st.tpl], ['سيستم ذكي', st.sm], ['خامة', st.mat], ['شركة', st.br], ['كتالوج', st.cat], ['لون', st.colors]].map(x => '<div><b>' + x[1] + '</b><span>' + x[0] + '</span></div>').join('') + '</div></div>' +
      (st.unv.length ? '<div class="card"><div class="ch"><b>⚠️ سيستمات تخصيمها لسه مبدئي (' + st.unv.length + ')</b><small>راجعها وعلّم «التخصيم اتراجع»</small></div>' + st.unv.slice(0, 8).map(x => '<button class="orow" data-gotpl="' + C.specialties.indexOf(x[0]) + '.' + x[0].templates.indexOf(x[1]) + '"><span>' + esc(x[1].icon || '▫️') + '</span><b>' + esc(x[1].name) + '</b><small>' + esc(x[0].name) + (x[1].smart.brand ? ' • ' + esc(x[1].smart.brand) : '') + '</small><i>›</i></button>').join('') + '</div>' : '');
  }
  function publishView() {
    const errs = validate();
    return '<div class="card"><div class="ch"><b>قبل النشر</b></div>' +
      '<div class="ochk ' + (ghUser ? 'ok' : 'bad') + '">' + (ghUser ? '✅ متربط بـ GitHub (' + esc(ghUser) + ')' : '⛔ مش متربط — روح «ربط GitHub»') + '</div>' +
      '<div class="ochk ' + (errs.length ? 'bad' : 'ok') + '">' + (errs.length ? '⛔ ' + errs.length + ' مشكلة في القوالب:' : '✅ كل القوالب سليمة') + '</div>' + (errs.length ? '<ul class="oerrs">' + errs.slice(0, 30).map(e => '<li>' + esc(e) + '</li>').join('') + '</ul>' : '') +
      '<div class="ochk ' + (dirty ? 'warn' : 'ok') + '">' + (dirty ? '● في تعديلات لسه متنشرتش' : '✅ مفيش تعديلات جديدة — النسخة ' + C.version + ' منشورة') + '</div>' +
      '<button class="btn pri big" data-pub>🚀 نشر النسخة ' + ((Number(C.version) || 0) + (dirty ? 1 : 0)) + ' للمستخدمين</button><p class="hint">بعد النشر التعديلات بتوصل للمستخدمين خلال دقيقة لـ 5 دقايق، أول ما يفتحوا البرنامج وهما متصلين بالنت.</p></div>' +
      '<div class="card"><div class="ch"><b>📜 السجل</b></div><div class="olog" id="olog">' + esc(logTxt || 'جاهز.') + '</div></div>';
  }
  function on(sel, ev, fn) { document.querySelectorAll(sel).forEach(el => el.addEventListener(ev, e => fn(e, el))); }

  function connView() {
    const c = conn();
    return '<div class="card"><div class="ch"><b>الحالة</b></div><div class="ochk ' + (ghUser ? 'ok' : 'warn') + '">' + (ghUser ? '✅ متربط بحساب ' + esc(ghUser) : (c.tok ? '⚠️ في توكن محفوظ بس لسه متختبرش — دوس «اختبار التوكن»' : '⚠️ مفيش توكن لسه')) + '</div></div>' +
      '<div class="card"><div class="ch"><b>🔑 التوكن</b><small>بيتحفظ على الجهاز ده بس</small></div><div class="fgrid">' +
      '<label class="field"><span>GitHub Token</span><input id="c_tok" type="password" dir="ltr" value="' + esc(c.tok) + '" placeholder="ghp_..." autocomplete="off"></label></div><label class="fchk"><input type="checkbox" data-show> إظهار التوكن</label><label class="fchk"><input type="checkbox" id="c_rem"' + (c.remember ? ' checked' : '') + '> تذكّر التوكن على الجهاز ده (شيل العلامة لو الجهاز مش بتاعك — هيتمسح أول ما تقفل الصفحة)</label>' +
      '<div class="row2"><button class="btn pri" data-test>🔎 حفظ واختبار التوكن</button>' + (c.tok ? '<button class="btn ghost danger" data-forget>🗑️ مسح التوكن من الجهاز</button>' : '') + '</div>' +
      '<p class="hint">🔐 الأأمن: <b>Fine-grained token</b> من github.com/settings/personal-access-tokens/new — Repository access: <b>Only select repositories ← nibrix.github.io</b> (اسم المستودع زي ما هو) بس، Permissions ← Repository ← <b>Contents: Read and write</b> بس، ومدة صلاحية 90 يوم. كده لو التوكن اتسرق، مش هيقدر يلمس غير ملفات الموقع ده. متبعتهوش لحد ولا تكتبه في أي شات.</p></div>' +
      '<div class="card"><div class="ch"><b>📁 المستودع</b><small>متغيّرهاش إلا لو عارف بتعمل إيه</small></div><div class="fgrid">' +
      '<label class="field half"><span>المستودع</span><input id="c_repo" dir="ltr" value="' + esc(c.repo) + '"></label><label class="field half"><span>الفرع</span><input id="c_branch" dir="ltr" value="' + esc(c.branch) + '"></label>' +
      '<label class="field"><span>مسار ملف الكتالوج</span><input id="c_path" dir="ltr" value="' + esc(c.path) + '"></label></div><button class="btn ghost" data-savec>💾 حفظ</button></div>' +
      '<div class="card"><div class="ch"><b>⬇️ الكتالوج المنشور</b></div><button class="btn pri" data-load>⬇️ تحميل الكتالوج من الموقع</button><p class="hint">بيجيب آخر نسخة منشورة على GitHub عشان تعدّل عليها.</p></div>' +
      '<div class="olog" id="olog">' + esc(logTxt || 'جاهز.') + '</div>';
  }
  // ---------- ربط تطبيق جوجل بلاي (assetlinks) — بيترفع في أول الموقع بزرار واحد ----------
  const FP_KEY = 'osta_owner_fps', PKG = 'com.nibrix.osta';
  const FP_DEF = '0D:7A:D1:84:7D:D3:C2:4A:26:C0:BA:AE:28:12:C5:3D:98:0D:7B:77:C1:D5:24:8C:86:99:47:26:8E:67:54:A6';
  async function putRoot(path, text, msg) {
    const c = conn(); if (!c.tok) throw new Error('حط التوكن الأول من «الاتصال بجيت هب»');
    const base = 'https://api.github.com/repos/' + c.repo + '/contents/' + path; const H = { Authorization: 'Bearer ' + c.tok, Accept: 'application/vnd.github+json' };
    let sha; const g = await fetch(base + '?ref=' + encodeURIComponent(c.branch) + '&t=' + Date.now(), { headers: H }); if (g.ok) sha = (await g.json()).sha;
    const b64 = btoa(unescape(encodeURIComponent(text)));
    const r = await fetch(base, { method: 'PUT', headers: H, body: JSON.stringify(Object.assign({ message: msg, content: b64, branch: c.branch }, sha ? { sha } : {})) });
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(ghMsg(r.status, j.message, 'PUT'));
  }
  function playLinkCard() {
    const fps = store.get(FP_KEY) || FP_DEF;
    return '<div class="card"><div class="ch"><b>📱 ربط تطبيق جوجل بلاي</b><small>بيخلّي التطبيق يفتح من غير شريط المتصفح</small></div>' +
      '<label class="field"><span>بصمات الختم (SHA-256) — كل بصمة في سطر</span><textarea id="fps" rows="3" dir="ltr" style="font-family:monospace;font-size:12px">' + esc(fps) + '</textarea></label>' +
      '<p class="hint">البصمة الأولى من PWABuilder موجودة. بعد أول رفع على جوجل بلاي: Play Console ← التطبيق ← <b>Test and release ← App integrity ← App signing</b> ← انسخ <b>SHA-256 certificate fingerprint</b> وحطها في سطر جديد ودوس الزرار تاني.</p>' +
      '<div class="row2"><button class="btn pri" data-pllink>🔗 ارفع ملف الربط</button><a class="btn ghost" target="_blank" rel="noopener" href="https://' + 'nibrix.net/.well-known/assetlinks.json">👀 اتأكد</a></div></div>';
  }
  async function publishPlayLink() {
    const lines = (($('#fps') || {}).value || '').toUpperCase().split(/[\s,]+/).map(x => x.trim()).filter(Boolean);
    const bad = lines.filter(x => !/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(x)); if (!lines.length || bad.length) return toast('في بصمة مش مظبوطة — لازم 32 زوج حروف بينهم :');
    store.set(FP_KEY, lines.join('\n'));
    const json = JSON.stringify([{ relation: ['delegate_permission/common.handle_all_urls'], target: { namespace: 'android_app', package_name: PKG, sha256_cert_fingerprints: lines } }], null, 2) + '\n';
    try { toast('جاري الرفع...'); await putRoot('.nojekyll', '', 'GitHub Pages: serve .well-known'); await putRoot('.well-known/assetlinks.json', json, 'Play app link (assetlinks)'); log('اترفع ✅ .well-known/assetlinks.json'); toast('✅ اترفع — استنى دقيقتين ودوس «اتأكد»'); }
    catch (e) { log('❌ ' + e.message); toast('فشل: ' + e.message); }
  }
  // ---------- ربط جوجل أدسنس (ads.txt في أول الموقع) ----------
  function adsTxtCard() {
    const g = (C && C.config) || {};
    return '<div class="card"><div class="ch"><b>💰 ربط جوجل أدسنس</b><small>إثبات إن الموقع بتاعك (ads.txt)</small></div>' +
      '<label class="field"><span>Publisher ID من أدسنس</span><input id="adspub" dir="ltr" value="' + esc(g.adsClient || '') + '" placeholder="ca-pub-1234567890123456"></label>' +
      '<p class="hint">هتلاقيه في أدسنس ← الحساب ← معلومات الحساب (رقم الناشر). الزرار بيحفظه في إعدادات الإعلانات ويرفع ملف <b>ads.txt</b> في أول الموقع. بعدها اعمل «نشر للمستخدمين».</p>' +
      '<div class="row2"><button class="btn pri" data-adstxt>📤 ارفع ads.txt</button><a class="btn ghost" target="_blank" rel="noopener" href="https://' + 'nibrix.net/ads.txt">👀 اتأكد</a></div></div>';
  }
  async function publishAdsTxt() {
    let v = (($('#adspub') || {}).value || '').trim().replace(/\s/g, '');
    const m = v.match(/(\d{10,})/); if (!m) return toast('الرقم مش مظبوط — لازم يكون زي ca-pub-1234567890123456');
    const id = m[1]; if (C && C.config) { C.config.adsClient = 'ca-pub-' + id; mark(); }
    try { toast('جاري الرفع...'); await putRoot('ads.txt', 'google.com, pub-' + id + ', DIRECT, f08c47fec0942fa0\n', 'AdSense ads.txt'); log('اترفع ✅ ads.txt'); toast('✅ اترفع — متنساش «نشر للمستخدمين»'); }
    catch (e) { log('❌ ' + e.message); toast('فشل: ' + e.message); }
  }
  function toolsView() {
    return playLinkCard() + adsTxtCard() + '<div class="card"><div class="ch"><b>➕ إضافة الجديد من الافتراضي</b></div><p class="hint">بعد ما ترفع نسخة جديدة من البرنامج، دوس هنا عشان تنزل القوالب والخامات والألوان الجديدة من غير ما تلمس تعديلاتك.</p>' + (C ? '<button class="btn pri" data-merge>➕ إضافة الجديد</button>' : '<p class="hint">حمّل كتالوج الأول.</p>') + '</div>' +
      '<div class="card"><div class="ch"><b>💾 نسخة احتياطية</b></div><div class="row2">' + (C ? '<button class="btn ghost" data-exp>📄 تنزيل catalog.json</button>' : '') + '<button class="btn ghost" data-imp>📂 فتح ملف catalog.json</button></div><input type="file" id="impf" accept=".json" hidden><p class="hint">نزّل نسخة على جهازك قبل أي تعديل كبير، وتقدر ترجعها في أي وقت.</p></div>' +
      '<div class="card dz"><div class="ch"><b>🧩 البداية من الصفر</b></div><p class="hint">بيرجّع الكتالوج للافتراضي (4 تخصصات). أي تعديلات مش منشورة هتضيع.</p><button class="btn ghost danger" data-def>🧩 ابدأ من الكتالوج الافتراضي</button></div>';
  }
  function configView() {
    const g = C.config;
    return '<div class="card"><div class="ch"><b>📱 التفعيل والتجربة</b></div><div class="fgrid">' +
      '<label class="field"><span>رقم واتساب التفعيل (دولي بدون +)</span><input data-cf="whatsapp" dir="ltr" value="' + esc(g.whatsapp) + '" placeholder="2010xxxxxxxx"></label>' +
      '<label class="field half"><span>أيام التجربة المجانية</span><input data-cf="trialDays" data-n inputmode="numeric" value="' + esc(g.trialDays) + '"></label>' +
      '<label class="fchk half"><input type="checkbox" data-cfc="allowSpecChange"' + (g.allowSpecChange !== false ? ' checked' : '') + '> مسموح للمستخدم يغيّر تخصصه</label>' +
      '</div></div><div class="card"><div class="ch"><b>👋 شاشة الترحيب</b><small>أول حاجة بيشوفها المستخدم</small></div><div class="fgrid">' + '<label class="field"><span>عنوان شاشة الترحيب</span><input data-cf="welcomeTitle" value="' + esc(g.welcomeTitle) + '"></label>' +
      '<label class="field"><span>رسالة الترحيب</span><textarea data-cf="welcomeText" rows="3">' + esc(g.welcomeText) + '</textarea></label></div>' +
      '<p class="hint">تغيير أيام التجربة بيسري على الكل، حتى اللي بدأوا تجربة قبل كده.</p></div>' +
      '<div class="card"><div class="ch"><b>💰 الإعلانات (Google AdSense)</b><small>بتظهر في نسخة جوجل بلاي، وللي لسه مش مفعّل</small></div><div class="fgrid">' +
      '<label class="fchk"><input type="checkbox" data-cfc="adsOn"' + (g.adsOn ? ' checked' : '') + '> تشغيل الإعلانات</label>' +
      '<label class="field"><span>Publisher ID (من AdSense)</span><input data-cf="adsClient" dir="ltr" value="' + esc(g.adsClient || '') + '" placeholder="ca-pub-1234567890123456"></label>' +
      '<label class="field"><span>رقم الإعلان (Ad unit / slot ID)</span><input data-cfa="def" dir="ltr" inputmode="numeric" value="' + esc((g.adSlots || {}).def || '') + '" placeholder="1234567890"></label>' +
      '<label class="field"><span>📱 رقم إعلان AdMob — بانر (لتطبيق الأندرويد)</span><input data-cf="admobBanner" dir="ltr" value="' + esc(g.admobBanner || '') + '" placeholder="ca-app-pub-1234567890123456/1234567890"></label>' +
      '<label class="field half"><span>أيام من غير إعلانات للمستخدم الجديد</span><input data-cf="noAdDays" data-n inputmode="numeric" value="' + esc(g.noAdDays === undefined ? 3 : g.noAdDays) + '"></label></div>' +
      '<p class="hint">الإعلانات بتظهر في شريط صغير تحت في الشاشات الهادية بس (الرئيسية، الشغل، المخزن، العملاء، الخزنة، الأعمال، الكتالوجات). مش بتظهر خالص في تقارير التقطيع ولا وهو بيرسم أو بيدخّل مقاسات، ولا في عرض السعر والفاتورة اللي بتروح للعميل.</p></div>' +
      '<div class="card"><div class="ch"><b>⭐ الأسطى برو (الدفع من جوجل بلاي)</b><small>اشتراك شهري/سنوي + إزالة الإعلانات بدفعة واحدة</small></div><div class="fgrid">' +
      '<label class="fchk"><input type="checkbox" data-cfc="billingOn"' + (g.billingOn ? ' checked' : '') + '> تشغيل الأسطى برو في نسخة جوجل بلاي</label>' +
      '<label class="field"><span>رابط سيرفر تأكيد الشراء (Cloudflare Worker)</span><input data-cf="ackUrl" dir="ltr" value="' + esc(g.ackUrl || '') + '" placeholder="https://osta-billing.xxxx.workers.dev"></label>' +
      [['month', 'كود الاشتراك الشهري', 'osta_pro_monthly'], ['year', 'كود الاشتراك السنوي', 'osta_pro_yearly'], ['noads', 'كود إزالة الإعلانات', 'osta_remove_ads']].map(k => '<label class="field half"><span>' + k[1] + '</span><input data-cfs="' + k[0] + '" dir="ltr" value="' + esc((g.skus || {})[k[0]] || '') + '" placeholder="' + k[2] + '"></label>').join('') + '</div>' +
      '<p class="hint">' + (g.billingOn && !g.ackUrl ? '⚠️ لازم تحط رابط السيرفر، وإلا جوجل هترجّع فلوس أي شراء بعد 3 أيام. ' : '') + 'الأكواد لازم تبقى نفس أكواد المنتجات في Play Console بالظبط. سيبها فاضية لو استخدمت الأكواد الافتراضية. طول ما «تشغيل الأسطى برو» مقفول، كل المميزات بتفضل مفتوحة للكل.</p></div>';
  }
  const CG = [['fiber', 'فايبر'], ['clad', 'كلادينج'], ['uv', 'UV'], ['wood', 'خشابي'], ['frame', 'لون القطاع'], ['glass', 'زجاج'], ['appl', 'أجهزة'], ['top', 'رخامة'], ['handle', 'مقابض'], ['wall', 'حيطة'], ['floor', 'أرضية']];
  const CT = [['solid', 'سادة'], ['matte', 'مط'], ['gloss', 'لامع'], ['wood', 'خشبي'], ['marble', 'رخامي'], ['metal', 'معدني'], ['tile', 'سيراميك'], ['glass', 'زجاج شفاف'], ['frost', 'زجاج فاميه']];
  let colB = '', colQ = '';
  let colG = 'fiber';
  function colorsView() {
    const L = C.config.colors || []; const del = new Set(C.config.colorsDel || []);
    const fresh = (D.KCOLORS || []).filter(x => !L.some(y => y.id === x.id) && !del.has(x.id));
    const inG = L.filter(c => c.g === colG); const brands = [...new Set(inG.map(c => c.brand || '').filter(Boolean))]; if (colB && !brands.includes(colB)) colB = '';
    const q = colQ.trim().toLowerCase(); const show = c => c.g === colG && (!colB || (c.brand || '') === colB) && (!q || (c.name + ' ' + (c.code || '') + ' ' + (c.brand || '')).toLowerCase().includes(q));
    return (fresh.length ? '<div class="card" style="border:2px solid #f59e0b"><b>🆕 فيه ' + fresh.length + ' لون جديد في البرنامج مش موجود في الكتالوج بتاعك</b><p class="hint">(أكواد جرين لام، ميرينو، نيو تال، سالوميل، علم الدين…) ضيفهم عشان تقدر تعدّل فيهم. المستخدمين شايفينهم بالفعل.</p><button class="btn pri" data-colfresh>➕ ضيف الألوان الجديدة</button></div>' : '') +
      '<div class="osub">' + CG.map(g => '<button class="' + (colG === g[0] ? 'on' : '') + '" data-colg="' + g[0] + '">' + g[1] + ' <i>' + L.filter(c => c.g === g[0]).length + '</i></button>').join('') + '</div><div class="card"><div class="ch"><b>' + CG.find(g => g[0] === colG)[1] + '</b><small>بتظهر للصنايعي في «صمّم مطبخك» والـ 3D</small></div>' +
      (brands.length > 1 ? '<div class="osub">' + '<button class="' + (!colB ? 'on' : '') + '" data-colb="">كل الشركات <i>' + inG.length + '</i></button>' + brands.map(b => '<button class="' + (colB === b ? 'on' : '') + '" data-colb="' + esc(b) + '">' + esc(b) + ' <i>' + inG.filter(c => c.brand === b).length + '</i></button>').join('') + '</div>' : '') +
      '<label class="field"><span>🔍 بحث بالكود أو الاسم</span><input data-colq value="' + esc(colQ) + '" placeholder="مثلاً 1013 أو جوز"></label>' +
      '<div class="wrapx"><table class="mtbl"><thead><tr><th>اللون</th><th>الاسم</th><th>الشركة</th><th>الكود</th><th>الشكل</th><th></th></tr></thead><tbody>' +
      L.map((c, i) => !show(c) ? '' : '<tr><td><input type="color" data-col="' + i + '" data-k="hex" value="' + esc(c.hex) + '" style="width:44px;padding:2px"></td><td><input data-col="' + i + '" data-k="name" value="' + esc(c.name) + '"></td><td><input class="s" data-col="' + i + '" data-k="brand" value="' + esc(c.brand || '') + '" placeholder="سالوميل / علم الدين"></td><td><input class="s" data-col="' + i + '" data-k="code" dir="ltr" value="' + esc(c.code || '') + '"></td><td><select data-col="' + i + '" data-k="t">' + CT.map(t => '<option value="' + t[0] + '"' + (c.t === t[0] ? ' selected' : '') + '>' + t[1] + '</option>').join('') + '</select></td><td><button class="ib sm" data-coldel="' + i + '">✕</button></td></tr>').join('') +
      '</tbody></table></div><button class="btn ghost" data-coladd>➕ لون جديد في «' + CG.find(g => g[0] === colG)[1] + '»</button><p class="hint">اكتب اسم اللون وكوده زي ما هو في كتالوج الشركة (سالوميل، علم الدين، تكنوبوند…)، واختار أقرب لون له. «الشكل» بيحدد شكله في الرسم: خشبي بيطلع بعروق، ورخامي بيطلع بعروق رخام، ولامع بيطلع فيه لمعة.</p></div>';
  }
  function specsView() {
    const newSp = D.defaultCatalog().specialties.filter(ds => !C.specialties.some(x => x.id === ds.id));
    return (newSp.length ? '<div class="card" style="border:2px solid #f59e0b"><b>🆕 صنعة جديدة في البرنامج: ' + newSp.map(x => esc(x.icon + ' ' + x.name)).join('، ') + '</b><p class="hint">ضيفها للكتالوج بتاعك عشان تعدّل قطاعاتها وأسعارها، وبعدين انشر. المستخدمين الجداد شايفينها بالفعل.</p><button class="btn pri" data-addnew>➕ ضيف الصنعة الجديدة</button></div>' : '') + '<div class="row2"><button class="btn pri" data-addspec>➕ تخصص جديد</button><button class="btn ghost" data-dupspec>⧉ نسخة من تخصص موجود</button></div><p class="hint">ده اللي بيظهر للمستخدم في شاشة «اختار تخصصك». التخصص المخفي مش بيظهر للمستخدمين الجداد، واللي شغالين عليه بيكملوا عادي.</p>' +
      C.specialties.map((s, i) => '<div class="card srow' + (s.active === false ? ' off' : '') + '"><span class="si">' + esc(s.icon || '🧰') + '</span><div class="sx"><b>' + esc(s.name) + '</b><span class="pill' + (s.active === false ? ' no' : '') + '">' + (s.active === false ? 'مخفي' : 'ظاهر') + '</span><small>' + s.templates.length + ' قالب • ' + s.materials.length + ' خامة • <span class="code">' + esc(s.id) + '</span></small></div><div class="sb">' +
        '<button class="ib sm" data-up="' + i + '" title="لفوق">▲</button><button class="ib sm" data-dn="' + i + '" title="لتحت">▼</button><button class="btn sm ghost" data-tog="' + i + '">' + (s.active === false ? '👁️ إظهار' : '🙈 إخفاء') + '</button><button class="btn sm pri" data-open="' + i + '">✏️ تعديل</button></div></div>').join('') +
      '';
  }
  function specView(s) {
    const kinds = [['bar', 'عود'], ['sheet', 'لوح'], ['acc', 'إكسسوار']];
    const T = {}; T.info = '<div class="card"><div class="ch"><b>بيانات التخصص</b></div><div class="fgrid">' +
      '<label class="field half"><span>الاسم</span><input data-sp="name" value="' + esc(s.name) + '"></label><label class="field half"><span>أيقونة (إيموجي)</span><input data-sp="icon" value="' + esc(s.icon) + '"></label>' +
      '<label class="field half"><span>اللون</span><input type="color" data-sp="color" value="' + esc(s.color || '#1d3557') + '"></label><label class="field half"><span>الكود (إنجليزي، مبيتغيرش بعد النشر)</span><input data-sp="id" dir="ltr" value="' + esc(s.id) + '"></label>' +
      '<label class="field"><span>وصف قصير (بيظهر تحت الاسم)</span><input data-sp="desc" value="' + esc(s.desc || '') + '" placeholder="مثال: شبابيك، أبواب، مطابخ ألوميتال"></label>' +
      '<label class="fchk"><input type="checkbox" data-spa' + (s.active !== false ? ' checked' : '') + '> ظاهر للمستخدمين الجداد</label></div></div>';
    T.tpls = '<div class="card"><div class="ch"><b>القوالب (' + s.templates.length + ')</b><small>المقاس ← القطع</small></div>' + s.templates.map((t, i) => '<div class="srow" style="margin-bottom:6px"><span class="si" style="width:38px;height:38px;font-size:20px">' + esc(t.icon || '▫️') + '</span><div class="sx"><b>' + esc(t.name) + '</b><small>' + t.parts.length + ' قطعة • ' + t.accs.length + ' إكسسوار</small></div><div class="sb"><button class="ib sm" data-tup="' + i + '">▲</button><button class="btn sm ghost" data-tdup="' + i + '">⧉</button><button class="btn sm ghost danger" data-tdel="' + i + '">🗑️</button><button class="btn sm pri" data-topen="' + i + '">✏️</button></div></div>').join('') + '<button class="btn ghost" data-tadd>➕ قالب جديد</button></div>';
    T.mats = '<div class="card"><div class="ch"><b>الخامات (' + s.materials.length + ')</b><small>المستخدم بيحط السعر والرصيد بنفسه</small></div><div class="wrapx"><table class="mtbl"><thead><tr><th>الاسم</th><th>النوع</th><th>المقاس / الوحدة</th><th>كود / وزن كجم/م</th><th>التسعير</th><th></th></tr></thead><tbody>' +
      s.materials.map((m, i) => '<tr><td><input data-m="' + i + '" data-k="name" value="' + esc(m.name) + '"><div class="code">' + esc(m.id) + '</div></td><td><select data-m="' + i + '" data-k="kind">' + kinds.map(k => '<option value="' + k[0] + '"' + (m.kind === k[0] ? ' selected' : '') + '>' + k[1] + '</option>').join('') + '</select></td><td>' +
        (m.kind === 'bar' ? '<input class="s" data-m="' + i + '" data-k="length" data-n value="' + esc(m.length) + '" title="طول العود سم">' : m.kind === 'sheet' ? '<input class="s" data-m="' + i + '" data-k="w" data-n value="' + esc(m.w) + '" title="عرض"> × <input class="s" data-m="' + i + '" data-k="h" data-n value="' + esc(m.h) + '" title="طول"><label style="display:block;font-size:11px"><input type="checkbox" data-mg="' + i + '"' + (m.grain ? ' checked' : '') + ' style="width:auto"> بدون لف</label>' : '<input class="s" data-m="' + i + '" data-k="unit" value="' + esc(m.unit || 'قطعة') + '">') +
        '</td><td><input class="s" data-m="' + i + '" data-k="code" dir="ltr" value="' + esc(m.code || '') + '" placeholder="كود">' + (m.kind === 'bar' || m.kind === 'sheet' ? ' <input class="s" data-m="' + i + '" data-k="weight" data-n value="' + esc(m.weight || '') + '" placeholder="وزن">' : '') + '</td><td>' + (m.kind === 'bar' ? '<select data-m="' + i + '" data-k="priceMode"><option value="bar"' + (m.priceMode !== 'm' && m.priceMode !== 'kg' ? ' selected' : '') + '>بالعود</option><option value="m"' + (m.priceMode === 'm' ? ' selected' : '') + '>بالمتر</option><option value="kg"' + (m.priceMode === 'kg' ? ' selected' : '') + '>بالكيلو</option></select>' : m.kind === 'sheet' ? '<select data-m="' + i + '" data-k="priceMode"><option value="sheet"' + (m.priceMode !== 'm2' && m.priceMode !== 'kg' ? ' selected' : '') + '>باللوح</option><option value="m2"' + (m.priceMode === 'm2' ? ' selected' : '') + '>بالمتر²</option><option value="kg"' + (m.priceMode === 'kg' ? ' selected' : '') + '>بالكيلو</option></select>' : '—') +
        '</td><td><button class="ib sm" data-mdel="' + i + '">✕</button></td></tr>').join('') + '</tbody></table></div><button class="btn ghost" data-madd>➕ خامة</button></div>';
    T.brands = '<div class="card"><div class="ch"><b>🏢 الشركات / القطاعات (' + s.brands.length + ')</b><small>الصنايعي بيختار الشركة الأول وبعدين السيستم</small></div>' + s.brands.map((b, i) => '<div class="tpart"><div class="trow">' + (b.logo ? '<img src="' + esc(b.logo) + '" style="width:40px;height:40px;object-fit:contain;border-radius:8px;background:#fff">' : '<span style="width:40px;height:40px;border-radius:8px;background:' + esc(b.color || '#1d3557') + '"></span>') + '<input data-br="' + i + '" data-k="name" value="' + esc(b.name) + '" placeholder="اسم الشركة"><input data-br="' + i + '" data-k="sub" value="' + esc(b.sub || '') + '" placeholder="وصف"><input type="color" data-br="' + i + '" data-k="color" value="' + esc(b.color || '#1d3557') + '" style="flex:0 0 44px;padding:2px"><button class="ib sm" data-brdel="' + i + '">✕</button></div>' +
      '<div class="trow"><span class="code">' + esc(b.id) + ' • ' + s.templates.filter(t => t.smart && t.smart.brandId === b.id).length + ' سيستم</span></div>' + b.catalogs.map((k, j) => '<div class="trow"><input data-brc="' + i + '.' + j + '" value="' + esc(k.name || '') + '" placeholder="اسم الكتالوج"><a class="btn sm ghost" target="_blank" href="' + esc(k.url) + '">فتح</a><button class="ib sm" data-brcdel="' + i + '.' + j + '">✕</button></div>').join('') +
      '<div class="ibtns"><button class="btn sm ghost" data-brlogo="' + i + '">🖼️ لوجو</button><button class="btn sm ghost" data-brup="' + i + '">⬆️ رفع كتالوج</button><button class="btn sm ghost" data-brlink="' + i + '">🔗 رابط كتالوج</button></div></div>').join('') + '<button class="btn ghost" data-bradd>➕ شركة جديدة</button></div>';
    T.cats = '<div class="card"><div class="ch"><b>الكتالوجات (' + s.catalogs.length + ')</b><small>PDF أو صور بتظهر للصنايعي في صفحة الكتالوجات</small></div>' + s.catalogs.map((k, i) => '<div class="trow"><input data-cat="' + i + '" data-k="brand" value="' + esc(k.brand || '') + '" placeholder="الشركة"><input data-cat="' + i + '" data-k="name" value="' + esc(k.name || '') + '" placeholder="الاسم / الوصف"><a class="btn sm ghost" target="_blank" href="' + esc(k.url) + '">فتح</a><button class="ib sm" data-catdel="' + i + '">✕</button></div>').join('') + '<div class="row2"><button class="btn ghost" data-catup>⬆️ رفع كتالوج (PDF / صورة)</button><button class="btn ghost" data-catlink>🔗 إضافة رابط كتالوج</button></div></div>';
    T.del = '<button class="btn danger ghost" data-sdel>🗑️ حذف التخصص نهائياً</button>';
    const tabs = [['info', 'ℹ️', 'البيانات'], ['tpls', '📐', 'القوالب', s.templates.length], ['mats', '🧱', 'الخامات', s.materials.length], ['brands', '🏢', 'الشركات', s.brands.length], ['cats', '📚', 'الكتالوجات', s.catalogs.length]];
    if (!tabs.some(x => x[0] === specTab)) specTab = 'info';
    return '<div class="osub">' + tabs.map(x => '<button class="' + (specTab === x[0] ? 'on' : '') + '" data-stab="' + x[0] + '">' + x[1] + ' ' + x[2] + (x[3] !== undefined ? ' <i>' + x[3] + '</i>' : '') + '</button>').join('') + '</div>' + (specTab === 'info' ? T.info + T.del : T[specTab]);
  }
  function tplView(s, t) {
    const mm = matMap(s); const mo = s.materials.map(m => ({ v: m.id, t: m.name })); const ao = s.materials.filter(m => m.kind === 'acc').map(m => ({ v: m.id, t: m.name }));
    const opt = (v, list) => list.map(o => '<option value="' + esc(o.v) + '"' + (o.v === v ? ' selected' : '') + '>' + esc(o.t) + '</option>').join('');
    const inp = (path, v, cls, ph) => '<input data-p="' + path + '" value="' + esc(v) + '" class="' + (cls || '') + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '>';
    const vars = E.buildVars(t, {});
    const sm = t.smart || {};
    const T = {}; T.name = '<div class="card"><div class="fgrid"><label class="field half"><span>اسم القالب</span>' + inp('name', t.name) + '</label><label class="field half"><span>أيقونة</span>' + inp('icon', t.icon) + '</label></div><div class="code">' + esc(s.name) + ' / ' + esc(t.id) + '</div></div>';
    T.smart = '<div class="card"><div class="ch"><b>🤖 الأسطى الذكي</b><small>لو اخترت نوع، القالب بيظهر كسيستم في الأسطى الذكي برسمته</small></div><div class="fgrid"><label class="field half"><span>النوع</span><select data-sm="type">' + opt(sm.type || '', [{ v: '', t: '— قالب عادي —' }, { v: 'slide', t: 'منزلق (جرار)' }, { v: 'hinged', t: 'مفصلي / قلاب' }, { v: 'door', t: 'باب' }, { v: 'fixed', t: 'ثابت' }, { v: 'kitchen', t: 'وحدة مطبخ' }]) + '</select></label>' +
      (sm.type ? '<label class="field half"><span>الشركة</span><select data-smb>' + opt(sm.brandId || '', [{ v: '', t: '— اختار —' }].concat(s.brands.map(b => ({ v: b.id, t: b.name })))) + '</select></label><label class="field half"><span>اسم السيستم / السيريز</span><input data-smi="series" value="' + esc(sm.series || '') + '" placeholder="Nano 55"></label><label class="fchk"><input type="checkbox" data-smv' + (sm.verified ? ' checked' : '') + '> ✅ التخصيم اتراجع واتعتمد (بيشيل تحذير «تخصيم مبدئي»)</label><label class="field"><span>وصف قصير</span><input data-smi="desc" value="' + esc(sm.desc || '') + '"></label><label class="field"><span>رابط كتالوج السيستم</span><input data-smi="catalogUrl" dir="ltr" value="' + esc(sm.catalogUrl || '') + '"></label><button class="btn sm ghost" data-smup>⬆️ رفع كتالوج للسيستم</button>' : '') + '</div>' +
      (sm.type ? '<p class="hint">الرسمة بتستخدم: W العرض، H الارتفاع، N عدد الضلف، TF الثابت العلوي، BAR البار، NET السلك، PN الحشو، DV التقسيم.</p>' : '') + '</div>';
    T.inputs = '<div class="card"><div class="ch"><b>المدخلات</b><small>اللي بيكتبها الصنايعي — الرمز / الاسم / القيمة الافتراضية</small></div>' + t.inputs.map((x, i) => '<div class="tpart"><div class="trow">' + inp('inputs.' + i + '.k', x.k, 'k') + inp('inputs.' + i + '.label', x.label, '', 'الاسم') + inp('inputs.' + i + '.def', x.def, 'n', 'افتراضي') + '<select data-it="' + i + '" style="flex:0 0 110px">' + opt(x.t || '', [{ v: '', t: 'رقم' }, { v: 'choice', t: 'اختيارات' }, { v: 'bool', t: 'نعم / لا' }]) + '</select><button class="ib sm" data-del="inputs.' + i + '">✕</button></div>' + (x.t === 'choice' ? '<div class="trow"><label>الاختيارات (قيمة:اسم، مفصولة بفاصلة)<input data-ich="' + i + '" value="' + esc((x.ch || []).map(c => c[0] + ':' + c[1]).join('، ')) + '" placeholder="2:2 ضلفة، 3:3 ضلف"></label></div>' : '') + '</div>').join('') + '<button class="btn sm ghost" data-addl="inputs">➕ مدخل</button></div>';
    T.derived = '<div class="card"><div class="ch"><b>متغيرات محسوبة</b><small>مثال SW = (W-5)/2+3</small></div>' + t.derived.map((x, i) => '<div class="trow">' + inp('derived.' + i + '.k', x.k, 'k') + '<span>=</span>' + inp('derived.' + i + '.f', x.f, 'f') + '<button class="ib sm" data-del="derived.' + i + '">✕</button></div>').join('') + '<button class="btn sm ghost" data-addl="derived">➕ متغير</button></div>';
    T.parts = '<div class="card"><div class="ch"><b>القطع</b><small>عود: الطول • لوح: عرض×طول • إكسسوار: العدد بس</small></div>' + t.parts.map((p, i) => { const m = mm[p.mat] || {}; return '<div class="tpart"><div class="trow">' + inp('parts.' + i + '.name', p.name, '', 'اسم القطعة') + '<select data-p="parts.' + i + '.mat">' + opt(p.mat, mo) + '</select><button class="ib sm" data-del="parts.' + i + '">✕</button></div><div class="trow"><label>العدد' + inp('parts.' + i + '.qty', p.qty, 'f') + '</label><label>المجموعة<select data-p="parts.' + i + '.group">' + opt(p.group || '', [{ v: '', t: '—' }, { v: 'frame', t: 'حلق' }, { v: 'sash', t: 'ضلف' }, { v: 'net', t: 'سلك' }, { v: 'bead', t: 'كلبس' }, { v: 'glass', t: 'زجاج' }, { v: 'panel', t: 'حشو' }]) + '</select></label>' + (m.kind === 'sheet' ? '<label>عرض' + inp('parts.' + i + '.w', p.w, 'f') + '</label><label>طول' + inp('parts.' + i + '.h', p.h, 'f') + '</label>' : m.kind === 'bar' ? '<label>الطول' + inp('parts.' + i + '.len', p.len, 'f') + '</label><label>الزاوية' + inp('parts.' + i + '.angle', p.angle || '', 'n', '45°') + '</label>' : '') + '</div></div>'; }).join('') + '<button class="btn sm ghost" data-addl="parts">➕ قطعة</button></div>';
    T.accs = '<div class="card"><div class="ch"><b>الإكسسوارات</b></div>' + t.accs.map((a, i) => '<div class="trow"><select data-p="accs.' + i + '.mat">' + opt(a.mat, ao) + '</select>' + inp('accs.' + i + '.qty', a.qty, 'f', 'الكمية') + '<button class="ib sm" data-del="accs.' + i + '">✕</button></div>').join('') + '<button class="btn sm ghost" data-addl="accs">➕ إكسسوار</button></div>';
    const accOpts = [{ v: '', t: '— بدون —' }].concat(ao);
    T.slots = '<div class="card"><div class="ch"><b>اختيارات الإكسسوار</b><small>الصنايعي بيختار من بينهم (سكاكة، عجل، مقبض...)</small></div>' + (t.slots || []).map((sl, i) => '<div class="tpart"><div class="trow"><input data-sl="' + i + '.label" value="' + esc(sl.label) + '" placeholder="الاسم (مثلاً السكاكة)"><label>العدد<input data-sl="' + i + '.qty" value="' + esc(sl.qty) + '" class="f"></label><button class="ib sm" data-sldel="' + i + '">✕</button></div><div class="trow"><label>المتاح (Ctrl للاختيار المتعدد)<select multiple size="5" data-slopt="' + i + '">' + accOpts.map(o => '<option value="' + esc(o.v) + '"' + ((sl.opts || []).indexOf(o.v) >= 0 ? ' selected' : '') + '>' + esc(o.t) + '</option>').join('') + '</select></label><label>الافتراضي<select data-sldef="' + i + '">' + accOpts.filter(o => (sl.opts || []).indexOf(o.v) >= 0).map(o => '<option value="' + esc(o.v) + '"' + (o.v === sl.def ? ' selected' : '') + '>' + esc(o.t) + '</option>').join('') + '</select></label></div></div>').join('') + '<button class="btn sm ghost" data-sladd>➕ اختيار إكسسوار</button></div>';
    T.labor = '<div class="card"><label class="field"><span>المصنعية (معادلة)</span>' + inp('labor', t.labor, 'f') + '<small>A = المساحة م² • P = المحيط م • مثال: A*150</small></label></div>';
    T.help = '<div class="card help"><b>المتاح في المعادلات:</b> <span class="code">' + Object.keys(vars).map(k => k + '=' + E.fmtNum(vars[k])).join(', ') + '</span><br>دوال: ceil floor round min max if(شرط،أ،ب)</div><div id="tpv"></div>';
    const tabs = [['basic', '🏷️', 'الأساسي'], ['inputs', '🔢', 'المدخلات', t.inputs.length + t.derived.length], ['parts', '✂️', 'القطع', t.parts.length], ['accs', '🔩', 'الإكسسوار', t.accs.length + (t.slots || []).length], ['labor', '💰', 'المصنعية']];
    if (!tabs.some(x => x[0] === tplTab)) tplTab = 'basic';
    const body = { basic: T.name + T.smart, inputs: T.inputs + T.derived, parts: T.parts, accs: T.accs + T.slots, labor: T.labor }[tplTab];
    return '<div class="osub">' + tabs.map(x => '<button class="' + (tplTab === x[0] ? 'on' : '') + '" data-ttab="' + x[0] + '">' + x[1] + ' ' + x[2] + (x[3] !== undefined ? ' <i>' + x[3] + '</i>' : '') + '</button>').join('') + '</div>' + body + T.help;
  }
  // ---------- 📱 التحكم في البرنامج ----------
  const SECTIONS = [['calc', '📐 الحاسبة'], ['smart', '🤖 الأسطى الذكي'], ['kitchen', '🍳 صمّم مطبخك'], ['works', '🖼️ أعمالنا'], ['catalogs', '📚 الكتالوجات'], ['customers', '👥 العملاء'], ['workers', '👷 العمال واليومية'], ['cash', '💰 الخزنة'], ['stock', '📦 المخزن'], ['templates', '🧩 قوالب الشغل'], ['hisn', '🕌 حصن الأسطى (الأذكار)']];
  const PROF = [['brand', '🏷️ لوجو الورشة في عرض السعر (ومن غير «اتعمل بالأسطى»)'], ['rem', '♻️ التقسيم بالبواقي'], ['waste', '📉 تقرير الهالك'], ['hd', '🖼️ صور بجودة عالية من غير علامة مائية'], ['xls', '📊 تصدير إكسل'], ['snap', '🛟 النسخة الاحتياطية التلقائية']];
  const ADR = [['home', 'الرئيسية'], ['jobs', 'الشغل'], ['more', 'المزيد'], ['stock', 'المخزن'], ['customers', 'العملاء'], ['cash', 'الخزنة'], ['works', 'أعمالنا'], ['catalogs', 'الكتالوجات'], ['workers', 'العمال']];
  const DEFS = [['kerfMm', 'سُمك السلاح (مم)', 3], ['minRemnant', 'أقل باقي يتشال (سم)', 50], ['wasteAllowPct', 'نسبة هالك التسعير بالمتر %', 10], ['defaultProfit', 'نسبة الربح الافتراضية %', 0], ['currency', 'العملة', 'ج.م'], ['quoteNote', 'ملاحظة عرض السعر', '']];
  function craftsCard() {
    const k = C.config.crafts || {}; const sk = k.skus || {}, w = k.web || {};
    const f = (path, label, val, ph, half, ltr) => '<label class="field' + (half ? ' half' : '') + '"><span>' + label + '</span><input data-crf="' + path + '"' + (ltr ? ' dir="ltr"' : ' inputmode="decimal"') + ' value="' + esc(val === undefined ? '' : val) + '" placeholder="' + esc(ph) + '"></label>';
    return '<div class="card"><div class="ch"><b>🧰 الصنايع (الأقسام)</b><small>صنعة واحدة مع البرنامج — وأي صنعة زيادة مدفوعة بعرض</small></div><div class="fgrid">' +
      '<label class="fchk"><input type="checkbox" data-crfc="paid"' + (k.paid !== false ? ' checked' : '') + '> الصنعة الزيادة مدفوعة</label>' +
      f('free', 'عدد الصنايع اللي معاه من غير دفع', k.free, '1', true) + f('changeDays', 'يقدر يغيّر صنعته مرة كل (يوم)', k.changeDays, '30', true) +
      f('proBonus', 'صنايع هدية لمشترك البرو (جوجل بلاي)', k.proBonus, '0', true) +
      '<label class="field"><span>كلمة العرض (بتظهر فوق العروض)</span><input data-crf="offer" value="' + esc(k.offer || '') + '" placeholder="مثال: افتح صنعتين بسعر صنعة ونص"></label>' +
      '<div class="fsep">أسعار نسخة الويب (التفعيل بمفتاح على واتساب)</div>' + f('web.x1', 'صنعة زيادة', w.x1, '150', true) + f('web.x2', 'صنعتين زيادة (عرض)', w.x2, '250', true) + f('web.all', 'كل الصنايع', w.all, '350', true) +
      '<div class="fsep">منتجات جوجل بلاي (لازم نفس الأكواد في Play Console)</div>' + f('skus.x1', 'صنعة زيادة', sk.x1, 'osta_craft_x1', true, 1) + f('skus.x2', 'صنعتين زيادة', sk.x2, 'osta_craft_x2', true, 1) + f('skus.all', 'كل الصنايع', sk.all, 'osta_craft_all', true, 1) +
      '</div><p class="hint">الصنايع نفسها (ألوميتال، نجارة، زجاج…) بتضيفها من «التخصصات». مفاتيح الويب بتطلعها من أداة المالك على جهازك (اختيار Crafts key). في جوجل بلاي القفل بيشتغل بس لما «تشغيل الأسطى برو» يكون متفعّل.</p></div>';
  }
  function controlView() {
    const g = C.config; const a = g.ann || {}; const hidden = g.hidden || [], free = g.proFree || [], adr = g.adRoutes && g.adRoutes.length ? g.adRoutes : ['home', 'jobs', 'more', 'stock', 'customers', 'cash', 'works', 'catalogs'], df = g.defaults || {};
    const ck = (attr, k, on, label) => '<label class="fchk half"><input type="checkbox" ' + attr + '="' + k + '"' + (on ? ' checked' : '') + '> ' + esc(label) + '</label>';
    return '<div class="card"><div class="ch"><b>📢 رسالة لكل المستخدمين</b><small>بتظهر فوق في الرئيسية — عرض، تنبيه، خبر جديد</small></div><div class="fgrid">' +
      '<label class="fchk"><input type="checkbox" data-ann="on"' + (a.on ? ' checked' : '') + '> إظهار الرسالة</label>' +
      '<label class="field"><span>نص الرسالة</span><textarea data-ann="text" rows="2" placeholder="مثال: خصم 30% على الاشتراك السنوي لحد آخر الشهر">' + esc(a.text || '') + '</textarea></label>' +
      '<label class="field half"><span>النوع</span><select data-ann="type">' + [['info', '📢 خبر'], ['offer', '🎁 عرض'], ['warn', '⚠️ تنبيه']].map(o => '<option value="' + o[0] + '"' + ((a.type || 'info') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></label>' +
      '<label class="fchk half"><input type="checkbox" data-ann="closable"' + (a.closable !== false ? ' checked' : '') + '> المستخدم يقدر يقفلها</label>' +
      '<label class="field half"><span>من يوم</span><input type="date" data-ann="from" value="' + esc(a.from || '') + '"></label><label class="field half"><span>لحد يوم</span><input type="date" data-ann="to" value="' + esc(a.to || '') + '"></label>' +
      '<label class="field half"><span>رابط (اختياري)</span><input data-ann="link" dir="ltr" value="' + esc(a.link || '') + '" placeholder="#/pro أو https://..."></label><label class="field half"><span>كلمة الرابط</span><input data-ann="linkText" value="' + esc(a.linkText || '') + '" placeholder="اعرف أكتر"></label></div>' +
      '<p class="hint">أي تعديل في النص بيخلّي الرسالة تظهر تاني حتى للي قفلها قبل كده. <b>#/pro</b> بيفتح صفحة الأسطى برو.</p></div>' +
      '<div class="card"><div class="ch"><b>🧩 أقسام البرنامج</b><small>اللي تشيل علامته يختفي من البرنامج عند كل المستخدمين</small></div><div class="fgrid">' + SECTIONS.map(x => ck('data-sec', x[0], !hidden.includes(x[0]), x[1])).join('') + '</div><p class="hint">بيانات المستخدم في القسم المخفي مش بتتمسح — بس القسم مش بيظهر لحد ما ترجّعه.</p></div>' +
      '<div class="card"><div class="ch"><b>🧮 الإعدادات الافتراضية</b><small>بتتحط لأي مستخدم جديد أول ما يسجّل — وهو يقدر يغيرها بعدين</small></div><div class="fgrid">' +
      DEFS.map(d => '<label class="field' + (d[0] === 'quoteNote' ? '' : ' half') + '"><span>' + d[1] + '</span>' + (d[0] === 'quoteNote' ? '<textarea data-cdf="quoteNote" rows="2" placeholder="سيبها فاضية للافتراضي">' + esc(df.quoteNote || '') + '</textarea>' : '<input data-cdf="' + d[0] + '"' + (d[0] === 'currency' ? '' : ' inputmode="decimal"') + ' value="' + esc(df[d[0]] === undefined ? '' : df[d[0]]) + '" placeholder="' + esc(d[2]) + '">') + '</label>').join('') + '</div></div>' +
      '<div class="card"><div class="ch"><b>⭐ إيه اللي مدفوع في الأسطى برو؟</b><small>علّم على الميزة اللي تبقى للمشتركين بس</small></div><div class="fgrid">' + PROF.map(x => ck('data-prof', x[0], !free.includes(x[0]), x[1])).join('') + '</div><p class="hint">«من غير إعلانات» دايماً للمشترك. الميزة اللي تشيل علامتها بتبقى مجانية للكل وبتختفي من صفحة البرو. ده بيشتغل بس لما «تشغيل الأسطى برو» يكون متفعّل في الإعدادات.</p></div>' +
      '<div class="card"><div class="ch"><b>📺 الإعلانات تظهر فين؟</b><small>شريط صغير تحت الصفحة</small></div><div class="fgrid">' + ADR.map(x => ck('data-adr', x[0], adr.includes(x[0]), x[1])).join('') + '</div><p class="hint">الإعلانات مش بتظهر أبداً في تقارير التقطيع، ولا وهو بيرسم أو بيدخّل مقاسات، ولا في عرض السعر.</p></div>' + craftsCard();
  }
  // ---------- 💰 الأسعار ----------
  let pSpec = 0, pQ = '', pBr = '', pKind = '';
  function pricesView() {
    const s = C.specialties[pSpec] || C.specialties[0]; if (!s) return '<div class="card">مفيش تخصصات</div>';
    const q = pQ.trim().toLowerCase(); const list = s.materials.map((m, i) => [m, i]).filter(([m]) => (!pBr || (pBr === '_' ? !m.brand : m.brand === pBr)) && (!pKind || m.kind === pKind) && (!q || (m.name + ' ' + (m.code || '')).toLowerCase().includes(q)));
    const brs = [...new Set(s.materials.map(m => m.brand || '_'))]; const bn = id => id === '_' ? 'عام' : ((s.brands.find(b => b.id === id) || {}).name || id);
    const pm = m => m.priceMode === 'kg' ? 'بالكيلو' : m.kind === 'bar' ? (m.priceMode === 'm' ? 'بالمتر' : 'بالعود') : m.kind === 'sheet' ? (m.priceMode === 'm2' ? 'بالمتر²' : 'باللوح') : (m.unit || 'قطعة');
    return '<div class="card"><div class="fgrid"><label class="field half"><span>التخصص</span><select data-psp>' + C.specialties.map((x, i) => '<option value="' + i + '"' + (i === pSpec ? ' selected' : '') + '>' + esc(x.icon + ' ' + x.name) + '</option>').join('') + '</select></label>' +
      '<label class="field half"><span>النوع</span><select data-pk>' + [['', 'الكل'], ['bar', 'أعواد'], ['sheet', 'ألواح'], ['acc', 'إكسسوار']].map(o => '<option value="' + o[0] + '"' + (pKind === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></label>' +
      '<label class="field half"><span>الشركة</span><select data-pb><option value="">الكل</option>' + brs.map(b => '<option value="' + esc(b) + '"' + (pBr === b ? ' selected' : '') + '>' + esc(bn(b)) + '</option>').join('') + '</select></label>' +
      '<label class="field half"><span>بحث</span><input data-pq type="search" value="' + esc(pQ) + '" placeholder="اسم أو كود"></label></div></div>' +
      '<div class="card"><div class="ch"><b>📈 تعديل جماعي</b><small>على الـ ' + list.length + ' خامة المعروضين تحت</small></div><div class="fgrid"><label class="field half"><span>زوّد / قلّل بنسبة %</span><input id="ppct" inputmode="decimal" placeholder="مثال: 10 أو -5"></label><div class="field half"><span>&nbsp;</span><button class="btn pri" data-pbulk>تطبيق النسبة</button></div></div>' +
      '<div class="fgrid"><button class="btn ghost half" data-pxe>⬇️ تصدير أسعار التخصص (Excel)</button><button class="btn ghost half" data-pxi>⬆️ استيراد الأسعار</button></div>' +
      '<label class="fchk"><input type="checkbox" data-cfc="pushPrices"' + (C.config.pushPrices ? ' checked' : '') + '> ابعت الأسعار دي للمستخدمين كأسعار مقترحة</label><p class="hint">لو متعلّم: الأسعار بتتحط عند أي مستخدم لسه مغيّرش سعر الخامة بنفسه. أي سعر المستخدم كتبه بإيده مش بيتلمس أبداً.</p></div>' +
      '<div class="card"><table class="otbl"><tr><th>الخامة</th><th>الكود</th><th>التسعير</th><th>السعر</th></tr>' + list.slice(0, 200).map(([m, i]) => '<tr><td>' + esc(m.name) + '</td><td dir="ltr">' + esc(m.code || '') + '</td><td>' + pm(m) + '</td><td><input class="pin" data-mp="' + i + '" inputmode="decimal" value="' + esc(m.price || '') + '" placeholder="0"></td></tr>').join('') + '</table>' + (list.length > 200 ? '<p class="hint">ظاهر أول 200 من ' + list.length + ' — استخدم البحث أو الشركة.</p>' : '') + '</div>';
  }
  function bindExtra() {
    on('[data-ann]', 'input', (e, el) => { const a = C.config.ann = Object.assign({}, C.config.ann || {}); const k = el.dataset.ann; a[k] = el.type === 'checkbox' ? el.checked : el.value; if (k === 'text') a.id = String(Date.now()); mark(); });
    on('[data-ann]', 'change', (e, el) => { if (el.type !== 'checkbox' && el.tagName !== 'SELECT' && el.type !== 'date') return; const a = C.config.ann = Object.assign({}, C.config.ann || {}); a[el.dataset.ann] = el.type === 'checkbox' ? el.checked : el.value; mark(); });
    const togl = (attr, key, inv) => on('[' + attr + ']', 'change', (e, el) => { const k = el.getAttribute(attr); let arr = (C.config[key] || []).slice(); const want = inv ? !el.checked : el.checked; arr = arr.filter(x => x !== k); if (want) arr.push(k); C.config[key] = arr; mark(); });
    togl('data-sec', 'hidden', true); togl('data-prof', 'proFree', true);
    on('[data-adr]', 'change', () => { C.config.adRoutes = [...document.querySelectorAll('[data-adr]')].filter(x => x.checked).map(x => x.dataset.adr); mark(); });
    on('[data-cdf]', 'input', (e, el) => { const d = C.config.defaults = Object.assign({}, C.config.defaults || {}); const k = el.dataset.cdf; if (el.value.trim() === '') delete d[k]; else d[k] = ['currency', 'quoteNote'].includes(k) ? el.value : num(el.value); mark(); });
    on('[data-crf]', 'input', (e, el) => { const k = C.config.crafts = JSON.parse(JSON.stringify(C.config.crafts || {})); const p = el.dataset.crf.split('.'); let o = k; if (p.length > 1) o = k[p[0]] = k[p[0]] || {}; const key = p[p.length - 1]; const txt = p[0] === 'skus' || key === 'offer'; if (el.value.trim() === '') delete o[key]; else o[key] = txt ? el.value.trim() : num(el.value); mark(); });
    on('[data-crfc]', 'change', (e, el) => { const k = C.config.crafts = Object.assign({}, C.config.crafts || {}); k[el.dataset.crfc] = el.checked; mark(); });
    on('[data-psp]', 'change', (e, el) => { pSpec = Number(el.value); pBr = ''; render(); });
    on('[data-pk]', 'change', (e, el) => { pKind = el.value; render(); });
    on('[data-pb]', 'change', (e, el) => { pBr = el.value; render(); });
    const pq = $('[data-pq]'); if (pq) { let t; pq.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { pQ = pq.value; render(); const n = $('[data-pq]'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, 350); }); }
    on('[data-mp]', 'change', (e, el) => { const m = C.specialties[pSpec].materials[Number(el.dataset.mp)]; m.price = num(el.value); mark(); });
    on('[data-pxe]', 'click', () => { const s = C.specialties[pSpec]; const cell = v => { v = String(v == null ? '' : v); return /[",;\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
      const txt = '\uFEFF' + [['id', 'الخامة', 'الكود', 'السعر']].concat(s.materials.map(m => [m.id, m.name, m.code || '', num(m.price) || ''])).map(r => r.map(cell).join(',')).join('\r\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/csv;charset=utf-8' })); a.download = 'أسعار-' + s.id + '.csv'; document.body.appendChild(a); a.click(); setTimeout(() => a.remove(), 1000); toast('اتحفظ الملف'); });
    on('[data-pxi]', 'click', () => { const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.csv,text/csv'; inp.onchange = () => { const f = inp.files[0]; if (!f) return; const rd = new FileReader();
      rd.onload = () => { const t = String(rd.result).replace(/^\uFEFF/, ''); const lines = t.split(/\r?\n/).filter(Boolean); const sep = (lines[0].match(/;/g) || []).length > (lines[0].match(/,/g) || []).length ? ';' : ',';
        const split = l => { const out = []; let cur = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"') { if (l[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; } else if (c === '"') q = true; else if (c === sep) { out.push(cur); cur = ''; } else cur += c; } out.push(cur); return out; };
        const head = split(lines[0]).map(x => x.trim()); const iId = head.indexOf('id'), iN = head.findIndex(x => /الخامة/.test(x)), iP = head.findIndex(x => /^السعر$/.test(x)); if (iP < 0) return toast('لازم عمود «السعر»');
        const s = C.specialties[pSpec]; let n = 0; lines.slice(1).forEach(l => { const r = split(l); const p = num(String(r[iP] || '').replace(/[^\d.\-]/g, '')); if (!(p > 0)) return; const m = s.materials.find(x => (iId >= 0 && x.id === String(r[iId]).trim()) || (iN >= 0 && x.name === String(r[iN]).trim())); if (m) { m.price = p; n++; } });
        mark(); render(); toast('اتحدّث سعر ' + n + ' خامة'); }; rd.readAsText(f, 'utf-8'); }; inp.click(); });
    on('[data-pbulk]', 'click', () => {
      const pct = num(($('#ppct') || {}).value); if (!pct) return toast('اكتب النسبة');
      const ins = [...document.querySelectorAll('[data-mp]')]; const s = C.specialties[pSpec];
      const q = pQ.trim().toLowerCase(); const all = s.materials.filter(m => (!pBr || (pBr === '_' ? !m.brand : m.brand === pBr)) && (!pKind || m.kind === pKind) && (!q || (m.name + ' ' + (m.code || '')).toLowerCase().includes(q)) && num(m.price) > 0);
      if (!all.length) return toast('مفيش أسعار مكتوبة في الخامات دي'); void ins;
      ask((pct > 0 ? 'زيادة' : 'تقليل') + ' أسعار ' + all.length + ' خامة بنسبة ' + Math.abs(pct) + '%؟', () => { all.forEach(m => { m.price = Math.round(num(m.price) * (1 + pct / 100) * 100) / 100; }); mark(); render(); toast('اتعدلت ' + all.length + ' خامة'); });
    });
  }
  // ---------- 🧪 جرّب التخصيم ----------
  const testVals = {};
  function preview() {
    const el = $('#tpv'); if (!el || !curTpl) return; const t = curTpl; const mm = matMap(curSpec);
    const tv = testVals[t.id] = testVals[t.id] || {}; const vals = {}; t.inputs.forEach(i => { vals[i.k] = tv[i.k] !== undefined ? tv[i.k] : i.def; });
    let ex, vars = {}; try { ex = E.expandItem(t, { vals, qty: 1 }, mm); vars = E.buildVars(t, vals) || {}; } catch (x) { ex = { errors: [String(x.message || x)], pieces: [], accs: [], labor: 0 }; }
    const field = i => i.hide ? '' : i.t === 'choice' ? '<label class="field half"><span>' + esc(i.label) + '</span><select data-tv="' + i.k + '">' + (i.ch || []).map(c => '<option value="' + c[0] + '"' + (Number(vals[i.k]) === Number(c[0]) ? ' selected' : '') + '>' + esc(c[1]) + '</option>').join('') + '</select></label>' : i.t === 'bool' ? '<label class="fchk half"><input type="checkbox" data-tv="' + i.k + '"' + (Number(vals[i.k]) ? ' checked' : '') + '> ' + esc(i.label) + '</label>' : '<label class="field half"><span>' + esc(i.label) + '</span><input data-tv="' + i.k + '" inputmode="decimal" value="' + esc(vals[i.k] === undefined ? '' : vals[i.k]) + '"></label>';
    const pcs = ex.pieces || []; const bars = pcs.filter(p => p.len !== undefined), sh = pcs.filter(p => p.len === undefined);
    const dv = (t.derived || []).map(d => d.k + ' = <b>' + E.fmtNum(vars[d.k]) + '</b>').join(' • ');
    el.innerHTML = '<div class="card tst ' + (ex.errors.length ? 'warnc' : '') + '"><div class="ch"><b>🧪 جرّب التخصيم</b><small>اكتب مقاس حقيقي وشوف التقطيع قبل ما تنشر</small></div><div class="fgrid">' + t.inputs.map(field).join('') + '</div>' +
      (ex.errors.length ? '<div class="neg">' + ex.errors.map(esc).join('<br>') + '</div>' : '') + (dv ? '<p class="hint">' + dv + '</p>' : '') +
      (bars.length ? '<table class="otbl"><tr><th>القطعة</th><th>القطاع</th><th>الطول</th><th>العدد</th><th>الزاوية</th></tr>' + bars.map(p => '<tr><td>' + esc(p.name) + '</td><td>' + '<span dir="ltr">' + esc((mm[p.mat] || {}).code || '') + '</span>' + ((mm[p.mat] || {}).code ? '' : esc((mm[p.mat] || {}).name || p.mat)) + '</td><td><b>' + E.fmtNum(p.len) + '</b></td><td>' + p.qty + '</td><td>' + esc(p.angle || '') + '</td></tr>').join('') + '</table>' : '') +
      (sh.length ? '<table class="otbl"><tr><th>زجاج / ألواح</th><th>المقاس</th><th>العدد</th></tr>' + sh.map(p => '<tr><td>' + esc(p.name) + '</td><td><b>' + E.fmtNum(p.w) + ' × ' + E.fmtNum(p.h) + '</b></td><td>' + p.qty + '</td></tr>').join('') + '</table>' : '') +
      (ex.accs.length ? '<p class="hint">🔩 ' + ex.accs.map(a => esc((mm[a.mat] || {}).name || a.mat) + ' <b>' + E.fmtNum(a.qty) + '</b>').join(' • ') + '</p>' : '') + '<small>مصنعية: ' + E.fmtNum(ex.labor) + '</small> <button class="btn sm ghost" data-tvr>↺ القيم الافتراضية</button></div>';
    el.querySelectorAll('[data-tv]').forEach(x => x.addEventListener(x.tagName === 'INPUT' && x.type !== 'checkbox' ? 'change' : 'change', () => { const v = x.type === 'checkbox' ? (x.checked ? 1 : 0) : num(x.value); if (tv[x.dataset.tv] === v) return; tv[x.dataset.tv] = v; setTimeout(preview, 0); }));
    const r = el.querySelector('[data-tvr]'); if (r) r.onclick = () => { testVals[t.id] = {}; preview(); };
  }


  function bind() {
    on('[data-view]', 'click', (e, el) => { view = el.dataset.view; curTpl = null; if (view !== 'spec') curSpec = view === 'specs' ? null : curSpec; render(); window.scrollTo(0, 0); });
    on('[data-stab]', 'click', (e, el) => { specTab = el.dataset.stab; render(); });
    on('[data-ttab]', 'click', (e, el) => { tplTab = el.dataset.ttab; render(); });
    on('[data-gotpl]', 'click', (e, el) => { const [a, b] = el.dataset.gotpl.split('.').map(Number); curSpec = C.specialties[a]; curTpl = curSpec.templates[b]; tplTab = 'basic'; view = 'tpl'; render(); window.scrollTo(0, 0); });
    on('[data-forget]', 'click', () => ask('مسح التوكن من الجهاز ده؟', () => { store.set(KEYS.tok, ''); ss.set(KEYS.tok, ''); ghUser = ''; store.set('osta_owner_user', ''); render(); toast('اتمسح'); }));
    on('[data-back]', 'click', () => { if (view === 'tpl') { view = 'spec'; curTpl = null; } else { view = 'specs'; curSpec = null; } render(); window.scrollTo(0, 0); });
    on('[data-pub]', 'click', () => ask('نشر التعديلات لكل المستخدمين؟', publish));
    // conn
    on('[data-savec]', 'click', () => { store.set(KEYS.repo, $('#c_repo').value.trim()); store.set(KEYS.branch, $('#c_branch').value.trim()); store.set(KEYS.path, $('#c_path').value.trim()); toast('اتحفظ'); });
    on('[data-test]', 'click', () => { const tk = $('#c_tok').value.replace(/\s/g, ''); const rem = $('#c_rem') && $('#c_rem').checked; if (rem) { store.set(KEYS.tok, tk); ss.set(KEYS.tok, ''); } else { store.set(KEYS.tok, ''); ss.set(KEYS.tok, tk); } testToken(); });
    on('[data-show]', 'change', (e, el) => { $('#c_tok').type = el.checked ? 'text' : 'password'; });
    on('[data-load]', 'click', () => { if (dirty) ask('عندك تعديلات متنشرتش، هتضيع. تحمّل برضه؟', loadRemote); else loadRemote(); });
    on('[data-pllink]', 'click', publishPlayLink);
    on('[data-adstxt]', 'click', publishAdsTxt);
    on('[data-def]', 'click', () => ask('تبدأ من الكتالوج الافتراضي (4 تخصصات)؟ أي تعديلات مش منشورة هتضيع.', () => { const v = C ? C.version : 0; C = D.defaultCatalog(); C.version = v; fix(); mark(); view = 'specs'; render(); }));
    on('[data-exp]', 'click', exportFile);
    on('[data-merge]', 'click', () => ask('هنضيف القوالب والخامات الجديدة اللي مش موجودة عندك (من غير ما نلمس تعديلاتك). تكمل؟', mergeDefaults));
    on('[data-imp]', 'click', () => $('#impf').click());
    const f = $('#impf'); if (f) f.onchange = e => { const r = new FileReader(); r.onload = () => { try { const o = JSON.parse(r.result); if (!Array.isArray(o.specialties)) throw 0; const v = C ? C.version : (o.version || 0); C = o; C.version = Math.max(v, o.version || 0); fix(); mark(); view = 'specs'; render(); toast('اتفتح الملف'); } catch (x) { toast('ملف غير صالح'); } }; r.readAsText(e.target.files[0]); };
    // config
    on('[data-cf]', 'input', (e, el) => { C.config[el.dataset.cf] = el.dataset.n !== undefined ? num(el.value) : el.value; mark(); });
    on('[data-cfa]', 'input', (e, el) => { C.config.adSlots = Object.assign({}, C.config.adSlots || {}); C.config.adSlots[el.dataset.cfa] = el.value.trim(); mark(); });
    on('[data-cfc]', 'change', (e, el) => { C.config[el.dataset.cfc] = el.checked; mark(); });
    on('[data-cfs]', 'input', (e, el) => { C.config.skus = Object.assign({}, C.config.skus || {}); C.config.skus[el.dataset.cfs] = el.value.trim(); mark(); });
    on('[data-colg]', 'click', (e, el) => { colG = el.dataset.colg; render(); });
    on('[data-col]', 'change', (e, el) => { C.config.colors[+el.dataset.col][el.dataset.k] = el.value; mark(); });
    on('[data-coldel]', 'click', (e, el) => { const c = C.config.colors[+el.dataset.coldel]; if (c && (D.KCOLORS || []).some(x => x.id === c.id)) { C.config.colorsDel = (C.config.colorsDel || []).filter(x => x !== c.id).concat(c.id); } C.config.colors.splice(+el.dataset.coldel, 1); mark(); render(); });
    on('[data-addnew]', 'click', () => mergeDefaults());
    on('[data-colb]', 'click', (e, el) => { colB = el.dataset.colb; render(); });
    on('[data-colq]', 'change', (e, el) => { colQ = el.value; render(); });
    on('[data-colfresh]', 'click', () => { const del = new Set(C.config.colorsDel || []); let n = 0; (D.KCOLORS || []).forEach(x => { if (!C.config.colors.some(y => y.id === x.id) && !del.has(x.id)) { C.config.colors.push(clone(x)); n++; } }); mark(); render(); toast('اتضاف ' + n + ' لون'); });
    on('[data-coladd]', 'click', () => { C.config.colors.push({ id: rid('c'), g: colG, name: 'لون جديد', hex: '#cccccc', t: 'solid', brand: colB || '', code: '' }); colQ = ''; mark(); render(); });
    // specs list
    const S = C ? C.specialties : [];
    on('[data-up]', 'click', (e, el) => { const i = +el.dataset.up; if (i > 0) { [S[i - 1], S[i]] = [S[i], S[i - 1]]; mark(); render(); } });
    on('[data-dn]', 'click', (e, el) => { const i = +el.dataset.dn; if (i < S.length - 1) { [S[i + 1], S[i]] = [S[i], S[i + 1]]; mark(); render(); } });
    on('[data-tog]', 'click', (e, el) => { const s = S[+el.dataset.tog]; s.active = s.active === false; mark(); render(); });
    on('[data-open]', 'click', (e, el) => { curSpec = S[+el.dataset.open]; specTab = 'info'; view = 'spec'; render(); window.scrollTo(0, 0); });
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
    on('[data-topen]', 'click', (e, el) => { curTpl = s.templates[+el.dataset.topen]; tplTab = 'basic'; view = 'tpl'; render(); preview(); window.scrollTo(0, 0); });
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
  view = C ? 'home' : 'conn';
  render();
  if (!C && conn().tok) loadRemote();
  window.addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
})();
