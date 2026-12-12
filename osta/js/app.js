/* Osta (الأسطى) - workshop app by Nibrix */
(function () {
  'use strict';
  const E = window.Engine, D = window.OstaData;
  const APP_VERSION = '1.1.0';
  const DB_KEY = 'osta_db', LIC_KEY = 'osta_lic', CAT_KEY = 'osta_cat';
  const $ = (s, r) => (r || document).querySelector(s);
  const app = () => $('#app');

  // ---------- utils ----------
  const esc = s => String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toNum = v => { if (typeof v === 'number') return v; const s = String(v || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,]/g, '.').trim(); const n = parseFloat(s); return Number.isFinite(n) ? n : 0; };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const fmt = n => E.fmtNum(n);
  const money = n => fmt(n) + ' ' + esc(db.settings.currency || 'ج.م');
  const sz = (...a) => '<span dir="ltr" class="ltr">' + a.map(fmt).join('×') + '</span>';
  const fdate = s => { if (!s) return ''; const [y, m, d] = String(s).split('-'); return d + '/' + m + '/' + y; };
  const stage = id => D.STAGES.find(s => s.id === id) || D.STAGES[0];
  const KIND = { bar: 'قطاعات ومواسير', sheet: 'ألواح', acc: 'إكسسوارات وخامات' };

  // ---------- storage ----------
  let db;
  function load() {
    try { db = JSON.parse(localStorage.getItem(DB_KEY)); } catch (e) { db = null; }
    if (!db || !db.materials) db = D.freshDB(null, null);
    ['customers', 'jobs', 'workers', 'templates', 'materials'].forEach(k => { db[k] = db[k] || {}; });
    ['attendance', 'workerTx', 'cash', 'remnants'].forEach(k => { db[k] = db[k] || []; });
    db.counters = db.counters || { job: 0 };
    db.settings = Object.assign({}, D.SETTINGS, db.settings || {});
  }
  // ---------- catalog (specialties, managed by owner on the website) ----------
  let CAT = null;
  function cat() { if (CAT) return CAT; try { CAT = JSON.parse(localStorage.getItem(CAT_KEY)); } catch (e) { CAT = null; } if (!CAT || !Array.isArray(CAT.specialties)) CAT = D.defaultCatalog(); return CAT; }
  function cfg() { const c = cat().config || {}; return { whatsapp: c.whatsapp || (window.OSTA_CONFIG || {}).whatsapp || '', trialDays: Number(c.trialDays) || 14, welcomeTitle: c.welcomeTitle || 'أهلاً بيك في الأسطى', welcomeText: c.welcomeText || '', allowSpecChange: c.allowSpecChange !== false }; }
  async function fetchCat() {
    try {
      const r = await fetch('catalog.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw 0;
      const c = await r.json(); if (!c || !Array.isArray(c.specialties)) throw 0;
      CAT = c; try { localStorage.setItem(CAT_KEY, JSON.stringify(c)); } catch (e) {}
      return c;
    } catch (e) { return null; }
  }
  const specOf = id => cat().specialties.find(x => x.id === id);
  const onboarded = () => !!(db && db.profile && db.spec);
  function usedRefs() {
    const tpl = new Set(), mat = new Set();
    Object.values(db.jobs).forEach(j => { (j.items || []).forEach(i => tpl.add(i.tplId)); (j.manual || []).forEach(m => mat.add(m.mat)); });
    db.remnants.forEach(r => mat.add(r.mat));
    return { tpl, mat };
  }
  // put a specialty's materials/templates into the user's data; drop old catalog ones that nothing uses
  function applySpec(spec) {
    const u = usedRefs(); const keepT = {}, keepM = {};
    Object.values(db.templates).forEach(t => { if (t.src === 'user' || u.tpl.has(t.id)) keepT[t.id] = t; });
    (spec.templates || []).forEach(t => { if (!keepT[t.id] || keepT[t.id].src !== 'user') keepT[t.id] = Object.assign(JSON.parse(JSON.stringify(t)), { src: 'cat', ind: spec.id }); });
    Object.values(keepT).forEach(t => (t.parts || []).concat(t.accs || []).forEach(p => u.mat.add(p.mat)));
    Object.values(db.materials).forEach(m => { if (m.src === 'user' || u.mat.has(m.id)) keepM[m.id] = m; });
    (spec.materials || []).forEach(m => { if (!keepM[m.id]) keepM[m.id] = Object.assign({ stock: 0 }, JSON.parse(JSON.stringify(m)), { src: 'cat' }); });
    // keep user's prices/stock for materials that exist in both
    Object.keys(keepM).forEach(id => { if (db.materials[id] && keepM[id] !== db.materials[id]) { keepM[id].price = db.materials[id].price; keepM[id].stock = db.materials[id].stock; } });
    db.templates = keepT; db.materials = keepM;
    db.spec = { id: spec.id, name: spec.name, icon: spec.icon, color: spec.color };
    db.catVersion = Number(cat().version) || 0;
  }
  // when the owner publishes a new catalog version: add new items, refresh templates the user didn't edit
  function syncCatalog() {
    if (!onboarded()) return false; const c = cat(); const v = Number(c.version) || 0;
    if (v <= (db.catVersion || 0)) return false;
    const spec = specOf(db.spec.id); if (!spec) { db.catVersion = v; save(); return false; }
    const u = usedRefs(); const ids = new Set((spec.templates || []).map(t => t.id));
    Object.values(db.templates).forEach(t => { if (t.src === 'cat' && !ids.has(t.id) && !u.tpl.has(t.id)) delete db.templates[t.id]; });
    (spec.templates || []).forEach(t => { const cur = db.templates[t.id]; if (!cur || cur.src === 'cat') db.templates[t.id] = Object.assign(JSON.parse(JSON.stringify(t)), { src: 'cat', ind: spec.id }); });
    (spec.materials || []).forEach(m => { const cur = db.materials[m.id]; if (!cur) db.materials[m.id] = Object.assign({ stock: 0 }, JSON.parse(JSON.stringify(m)), { src: 'cat' }); else if (cur.src === 'cat') { ['name', 'kind', 'length', 'w', 'h', 'unit', 'grain'].forEach(k => { if (m[k] !== undefined) cur[k] = m[k]; }); } });
    db.spec = { id: spec.id, name: spec.name, icon: spec.icon, color: spec.color };
    db.catVersion = v; save(); return true;
  }

  function save() {
    stamp++;
    try { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
    catch (e) { toast('المساحة امتلأت! اعمل نسخة احتياطية'); }
  }

  // ---------- license ----------
  function lic() {
    let l; try { l = JSON.parse(localStorage.getItem(LIC_KEY)); } catch (e) { l = null; }
    if (!l || !l.device) {
      const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c = '';
      const rnd = new Uint8Array(8); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(rnd) : rnd.forEach((_, i) => { rnd[i] = Math.random() * 256; });
      rnd.forEach(b => { c += A[b % A.length]; });
      l = { device: 'OS-' + c, trialStart: Date.now(), key: '', lastSeen: Date.now() };
      localStorage.setItem(LIC_KEY, JSON.stringify(l));
    }
    return l;
  }
  function licStatus() {
    const l = lic(); const now = Date.now();
    if (l.lastSeen && now < l.lastSeen - 2 * 86400000) return { ok: false, clock: true, l };
    if (now > (l.lastSeen || 0)) { l.lastSeen = now; localStorage.setItem(LIC_KEY, JSON.stringify(l)); }
    if (l.key) {
      const r = E.checkKey(l.device, l.key);
      if (r.ok && !r.expired) return { ok: true, licensed: true, life: r.life, expDate: r.expDate, daysLeft: r.life ? Infinity : r.expDay - E.dayNum(now) + 1, l };
      if (r.ok && r.expired) return { ok: false, expiredKey: true, l };
    }
    const left = cfg().trialDays - Math.floor((now - l.trialStart) / 86400000);
    return { ok: left > 0, trial: true, daysLeft: Math.max(0, left), l };
  }

  // ---------- UI primitives ----------
  function toast(msg) {
    let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.className = 'show'; clearTimeout(t._h); t._h = setTimeout(() => { t.className = ''; }, 2600);
  }
  function modal(html, onMount) {
    closeModal();
    const w = document.createElement('div'); w.id = 'modal'; w.innerHTML = '<div class="mbg"></div><div class="msheet">' + html + '</div>';
    document.body.appendChild(w); document.body.classList.add('noscroll');
    w.querySelector('.mbg').onclick = closeModal;
    if (onMount) onMount(w);
    const f = w.querySelector('input:not([type=hidden]):not([readonly]),select,textarea'); if (f && f.dataset.nofocus === undefined) setTimeout(() => f.focus(), 60);
    return w;
  }
  function closeModal() { const m = $('#modal'); if (m) m.remove(); document.body.classList.remove('noscroll'); }
  function confirmBox(msg, onYes, yesText) {
    modal('<h3>تأكيد</h3><p class="mmsg">' + esc(msg) + '</p><div class="mbtns"><button class="btn danger" data-y>' + (yesText || 'أيوه') + '</button><button class="btn ghost" data-n>إلغاء</button></div>', w => {
      w.querySelector('[data-y]').onclick = () => { closeModal(); onYes(); }; w.querySelector('[data-n]').onclick = closeModal;
    });
  }
  // fields: [{k,label,type:text|num|date|select|textarea|check|tel,value,options:[{v,t}],hint,req}]
  function form(title, fields, onSave, opts) {
    opts = opts || {};
    const fh = fields.map(f => {
      if (f.type === 'sep') return '<div class="fsep">' + esc(f.label) + '</div>';
      const id = 'f_' + f.k; let inp;
      const v = f.value === undefined || f.value === null ? '' : f.value;
      if (f.type === 'select') inp = '<select id="' + id + '">' + f.options.map(o => '<option value="' + esc(o.v) + '"' + (String(o.v) === String(v) ? ' selected' : '') + '>' + esc(o.t) + '</option>').join('') + '</select>';
      else if (f.type === 'textarea') inp = '<textarea id="' + id + '" rows="3">' + esc(v) + '</textarea>';
      else if (f.type === 'check') return '<label class="fchk"><input type="checkbox" id="' + id + '"' + (v ? ' checked' : '') + '> ' + esc(f.label) + '</label>';
      else if (f.type === 'num') inp = '<input id="' + id + '" inputmode="decimal" value="' + esc(v) + '"' + (f.ph ? ' placeholder="' + esc(f.ph) + '"' : '') + '>';
      else inp = '<input id="' + id + '" type="' + (f.type === 'date' ? 'date' : f.type === 'tel' ? 'tel' : 'text') + '" value="' + esc(v) + '"' + (f.ph ? ' placeholder="' + esc(f.ph) + '"' : '') + '>';
      return '<label class="field' + (f.half ? ' half' : '') + '"><span>' + esc(f.label) + (f.req ? ' *' : '') + '</span>' + inp + (f.hint ? '<small>' + esc(f.hint) + '</small>' : '') + '</label>';
    }).join('');
    modal('<h3>' + esc(title) + '</h3><div class="fgrid">' + fh + '</div><div class="ferr"></div><div class="mbtns"><button class="btn pri" data-s>' + (opts.saveText || 'حفظ') + '</button>' + (opts.onDelete ? '<button class="btn danger ghost" data-d>حذف</button>' : '') + '<button class="btn ghost" data-c>إلغاء</button></div>', w => {
      if (opts.mount) opts.mount(w);
      w.querySelector('[data-c]').onclick = closeModal;
      if (opts.onDelete) w.querySelector('[data-d]').onclick = () => { confirmBox(opts.deleteMsg || 'متأكد من الحذف؟', opts.onDelete); };
      w.querySelector('[data-s]').onclick = () => {
        const vals = {}; let err = '';
        fields.forEach(f => {
          if (f.type === 'sep') return; const el = w.querySelector('#f_' + f.k);
          let v = f.type === 'check' ? el.checked : el.value;
          if (f.type === 'num') v = el.value.trim() === '' ? '' : toNum(v);
          if (typeof v === 'string') v = v.trim();
          if (f.req && (v === '' || v === null)) err = err || 'اكتب ' + f.label;
          vals[f.k] = v;
        });
        if (err) { w.querySelector('.ferr').textContent = err; return; }
        const r = onSave(vals);
        if (typeof r === 'string') { w.querySelector('.ferr').textContent = r; return; }
        if (r !== false) closeModal();
      };
    });
  }

  // ---------- router ----------
  const routes = {};
  let current = '';
  function go(h) { if (location.hash === '#' + h) render(); else location.hash = h; }
  function render() {
    closeModal();
    const h = (location.hash || '#/home').slice(1); current = h;
    const parts = h.split('/').filter(Boolean); const name = parts[0] || 'home';
    document.body.classList.toggle('onb', name === 'welcome');
    if (!onboarded() && name !== 'welcome') return go('/welcome');
    if (onboarded() && name === 'welcome') return go('/home');
    const st = licStatus();
    const open = ['license', 'settings', 'welcome'].includes(name);
    if (!st.ok && !open) return go('/license');
    const fn = routes[name] || routes.home;
    window.scrollTo(0, 0);
    fn.apply(null, parts.slice(1));
    document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.n === navOf(name)));
  }
  function navOf(n) { if (['jobs', 'job', 'item', 'quote', 'cutsheet'].includes(n)) return 'jobs'; if (n === 'calc') return 'calc'; if (['stock', 'mat'].includes(n)) return 'stock'; if (n === 'home') return 'home'; return 'more'; }
  function page(title, body, opt) {
    opt = opt || {};
    app().innerHTML = '<header class="top"><div class="topin">' + (opt.back ? '<button class="ib" data-back>➜</button>' : '<div class="logo">' + logoSvg(30) + '</div>') +
      '<h1>' + esc(title) + '</h1>' + (opt.action ? '<button class="ib act" data-topact>' + opt.action + '</button>' : '<span class="ib0"></span>') + '</div></header><main class="page">' + body + '</main>';
    const b = $('[data-back]'); if (b) b.onclick = () => { if (opt.back === true) history.length > 1 ? history.back() : go('/home'); else go(opt.back); };
    const a = $('[data-topact]'); if (a && opt.onAction) a.onclick = opt.onAction;
  }
  function on(sel, ev, fn) { app().querySelectorAll(sel).forEach(el => el.addEventListener(ev, e => fn(e, el))); }
  function logoSvg(s) { return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#1d3557"/><path d="M14 14h10v26h26v10H14z" fill="#f4a134"/><g stroke="#1d3557" stroke-width="2.5"><path d="M14 22h5M14 30h7M14 38h5M32 50v-5M40 50v-7M48 50v-5"/></g><circle cx="44" cy="22" r="7" fill="none" stroke="#e9eef5" stroke-width="3.5"/></svg>'; }

  // ---------- helpers on data ----------
  let stamp = 0; const calcCache = new Map();
  function jobCalc(j, o) {
    if (o) return E.computeJob(j, db, o);
    const sig = stamp + '|' + JSON.stringify(j); const hit = calcCache.get(j.id);
    if (hit && hit.sig === sig) return hit.r;
    const r = E.computeJob(j, db, { useRemnants: j.useRemnants !== false }); calcCache.set(j.id, { sig, r }); return r;
  }
  function custName(id) { const c = db.customers[id]; return c ? c.name : ''; }
  function waPhone(p) { p = String(p || '').replace(/[^0-9]/g, ''); if (p.startsWith('00')) p = p.slice(2); if (p.startsWith('01') && p.length === 11) p = '2' + p; return p; }
  function matOptions(filterKind) {
    const ms = Object.values(db.materials).filter(m => !filterKind || filterKind.includes(m.kind));
    const ord = { bar: 0, sheet: 1, acc: 2 };
    return ms.sort((a, b) => ord[a.kind] - ord[b.kind]).map(m => ({ v: m.id, t: m.name + (m.kind === 'bar' ? ' (' + m.length + ' سم)' : m.kind === 'sheet' ? ' (' + m.w + '×' + m.h + ')' : '') }));
  }
  function addCash(e) { db.cash.push(Object.assign({ id: uid(), date: today() }, e)); }
  function jobDue(j) { if (j.stage === 'cancel') return 0; const c = jobCalc(j); return c.due; }

  // ================= PAGES =================
  routes.home = function () {
    const st = licStatus();
    const jobs = Object.values(db.jobs);
    const active = jobs.filter(j => !['done', 'cancel'].includes(j.stage));
    let due = 0; jobs.forEach(j => { if (j.stage !== 'cancel') due += Math.max(0, jobDue(j)); });
    const ym = today().slice(0, 7); let inc = 0, out = 0;
    db.cash.filter(c => (c.date || '').startsWith(ym)).forEach(c => { if (c.type === 'in') inc += toNum(c.amount); else out += toNum(c.amount); });
    const soon = active.filter(j => j.dueDate).sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 5);
    const tiles = [
      ['/jobs/new', '➕', 'أمر شغل جديد', 'o'], ['/calc', '📐', 'حاسبة التقطيع', 'b'], ['/jobs', '📋', 'أوامر الشغل', 'b'], ['/customers', '👥', 'العملاء', 'g'],
      ['/stock', '📦', 'المخزن والخامات', 'g'], ['/workers', '👷', 'العمال واليومية', 'p'], ['/cash', '💰', 'الخزنة', 'p'], ['/templates', '🧩', 'قوالب الشغل', 'b']
    ];
    page(db.settings.shopName || 'الأسطى', (st.trial ? '<a class="banner" href="#/license">⏳ فترة تجربة: باقي ' + st.daysLeft + ' يوم — اضغط للتفعيل</a>' : (st.licensed && !st.life && st.daysLeft <= 7 ? '<a class="banner" href="#/license">⚠️ الترخيص باقي عليه ' + st.daysLeft + ' يوم</a>' : '')) +
      '<section class="hero"><div><div class="hk">' + esc(db.spec.icon || '') + ' ' + esc(db.spec.name) + '</div><div class="hs">أهلاً ' + esc((db.profile.name || '').split(' ')[0]) + ' • مقاسات • تقطيع • تسعير • متابعة</div></div>' + logoSvg(54) + '</section>' +
      '<div class="stats"><a class="stat" href="#/jobs"><b>' + active.length + '</b><span>شغل جاري</span></a><a class="stat" href="#/customers"><b>' + fmt(due) + '</b><span>مستحق عند العملاء</span></a><a class="stat" href="#/cash"><b class="' + (inc - out < 0 ? 'neg' : '') + '">' + fmt(inc - out) + '</b><span>صافي الشهر</span></a></div>' +
      '<div class="tiles">' + tiles.map(t => '<a class="tile t-' + t[3] + '" href="#' + t[0] + '"><i>' + t[1] + '</i><span>' + t[2] + '</span></a>').join('') + '</div>' +
      '<h2 class="sec">مواعيد التسليم القريبة</h2>' + (soon.length ? '<div class="list">' + soon.map(jobCard).join('') + '</div>' : '<div class="empty">مفيش مواعيد تسليم مسجلة</div>'),
      { action: '⚙️', onAction: () => go('/settings') });
  };

  function jobCard(j) {
    const s = stage(j.stage); const c = jobCalc(j); const late = j.dueDate && j.dueDate < today() && !['done', 'cancel'].includes(j.stage);
    return '<a class="card jc" href="#/job/' + j.id + '"><div class="jh"><b>#' + j.no + ' ' + esc(j.title || 'بدون عنوان') + '</b><span class="badge" style="background:' + s.color + '">' + s.name + '</span></div>' +
      '<div class="jm"><span>👤 ' + esc(custName(j.customerId) || '—') + '</span>' + (j.dueDate ? '<span class="' + (late ? 'late' : '') + '">📅 ' + fdate(j.dueDate) + '</span>' : '') + '</div>' +
      '<div class="jm"><span>الإجمالي: <b>' + money(c.total) + '</b></span>' + (c.due > 0 && j.stage !== 'cancel' ? '<span class="due">الباقي: ' + fmt(c.due) + '</span>' : '') + '</div></a>';
  }

  // ----- jobs -----
  let jobFilter = 'active', jobSearch = '';
  routes.jobs = function (sub) {
    if (sub === 'new') return newJobForm();
    const chips = [['active', 'الجاري'], ['all', 'الكل']].concat(D.STAGES.map(s => [s.id, s.name]));
    let list = Object.values(db.jobs).sort((a, b) => b.no - a.no);
    if (jobFilter === 'active') list = list.filter(j => !['done', 'cancel'].includes(j.stage)); else if (jobFilter !== 'all') list = list.filter(j => j.stage === jobFilter);
    if (jobSearch) { const q = jobSearch.toLowerCase(); list = list.filter(j => (j.title + ' ' + custName(j.customerId) + ' ' + j.no).toLowerCase().includes(q)); }
    page('أوامر الشغل', '<input class="search" placeholder="🔍 بحث بالاسم أو الرقم" value="' + esc(jobSearch) + '">' +
      '<div class="chips">' + chips.map(c => '<button class="chip' + (jobFilter === c[0] ? ' on' : '') + '" data-f="' + c[0] + '">' + c[1] + '</button>').join('') + '</div>' +
      (list.length ? '<div class="list">' + list.map(jobCard).join('') + '</div>' : '<div class="empty">مفيش أوامر شغل هنا<br><button class="btn pri" data-new>➕ أمر شغل جديد</button></div>'),
      { action: '➕', onAction: newJobForm });
    on('[data-f]', 'click', (e, el) => { jobFilter = el.dataset.f; routes.jobs(); });
    const s = $('.search'); s.oninput = () => { jobSearch = s.value; clearTimeout(s._t); s._t = setTimeout(() => { routes.jobs(); const n = $('.search'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 350); };
    on('[data-new]', 'click', newJobForm);
  };

  function custSelectOptions() { return [{ v: '', t: '— عميل جديد —' }].concat(Object.values(db.customers).sort((a, b) => a.name.localeCompare(b.name, 'ar')).map(c => ({ v: c.id, t: c.name + (c.phone ? ' - ' + c.phone : '') }))); }
  function newJobForm(preCust) {
    form('أمر شغل جديد', [
      { k: 'title', label: 'اسم الشغلانة', ph: 'مثال: شبابيك شقة المعادي', req: true },
      { k: 'cust', label: 'العميل', type: 'select', options: custSelectOptions(), value: typeof preCust === 'string' ? preCust : '' },
      { k: 'cname', label: 'اسم العميل الجديد', half: true }, { k: 'cphone', label: 'موبايل', type: 'tel', half: true },
      { k: 'address', label: 'العنوان / مكان الشغل' },
      { k: 'dueDate', label: 'ميعاد التسليم', type: 'date' },
      { k: 'notes', label: 'ملاحظات', type: 'textarea' }
    ], v => {
      let cid = v.cust;
      if (!cid && v.cname) { cid = uid(); db.customers[cid] = { id: cid, name: v.cname, phone: v.cphone, address: v.address, created: today() }; }
      const id = uid(); db.counters.job = (db.counters.job || 0) + 1;
      db.jobs[id] = { id, no: db.counters.job, title: v.title, customerId: cid || '', address: v.address, dueDate: v.dueDate, notes: v.notes, date: today(), stage: 'measure', items: [], manual: [], extras: [], payments: [], profitPct: toNum(db.settings.defaultProfit), discount: 0, useRemnants: true };
      save(); closeModal(); go('/job/' + id);
      return false;
    }, { mount: w => { const s = w.querySelector('#f_cust'); const tog = () => { w.querySelectorAll('#f_cname,#f_cphone').forEach(x => { x.closest('label').style.display = s.value ? 'none' : ''; }); }; s.onchange = tog; tog(); } });
  }

  const jobTab = {};
  routes.job = function (id, sub) {
    const j = db.jobs[id]; if (!j) return go('/jobs');
    if (sub === 'add') return pickTemplate(j);
    const tab = jobTab[id] || 'items';
    const c = jobCalc(j); const cu = db.customers[j.customerId];
    const head = '<div class="card jhead"><div class="jh"><b>#' + j.no + ' ' + esc(j.title) + '</b><button class="ib sm" data-edit>✏️</button></div>' +
      '<div class="jm">' + (cu ? '<span>👤 ' + esc(cu.name) + '</span>' + (cu.phone ? '<a href="tel:' + esc(cu.phone) + '">📞</a><a href="https://wa.me/' + waPhone(cu.phone) + '" target="_blank" rel="noopener">💬</a>' : '') : '<span>👤 بدون عميل</span>') + '</div>' +
      (j.address ? '<div class="jm"><span>📍 ' + esc(j.address) + '</span></div>' : '') +
      '<div class="jm"><span>📅 ' + fdate(j.date) + (j.dueDate ? ' ← تسليم ' + fdate(j.dueDate) : '') + '</span></div>' +
      (j.notes ? '<div class="note">' + esc(j.notes) + '</div>' : '') +
      '<div class="stages">' + D.STAGES.map(s => '<button class="stg' + (j.stage === s.id ? ' on' : '') + '" style="--c:' + s.color + '" data-stage="' + s.id + '">' + s.name + '</button>').join('') + '</div></div>';
    const tabs = [['items', '📏 المقاسات'], ['cut', '✂️ القص'], ['price', '🧮 الحساب'], ['money', '💵 الفلوس']];
    let body = '';
    if (tab === 'items') body = jobItemsTab(j, c); else if (tab === 'cut') body = jobCutTab(j, c); else if (tab === 'price') body = jobPriceTab(j, c); else body = jobMoneyTab(j, c);
    page('أمر شغل #' + j.no, head + '<div class="tabs">' + tabs.map(t => '<button class="tab' + (tab === t[0] ? ' on' : '') + '" data-tab="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>' +
      (c.errors.length ? '<div class="warn">' + c.errors.map(esc).join('<br>') + '</div>' : '') + body +
      '<div class="totbar"><span>الإجمالي <b>' + money(c.total) + '</b></span><span>الباقي <b class="' + (c.due > 0 ? 'neg' : '') + '">' + fmt(c.due) + '</b></span></div>', { back: '/jobs', action: '🗑️', onAction: () => confirmBox('حذف أمر الشغل #' + j.no + ' نهائياً؟ (الدفعات المسجلة في الخزنة هتتحذف كمان)', () => { db.cash = db.cash.filter(x => x.jobId !== id); delete db.jobs[id]; save(); go('/jobs'); }) });
    on('[data-tab]', 'click', (e, el) => { jobTab[id] = el.dataset.tab; routes.job(id); });
    on('[data-stage]', 'click', (e, el) => { j.stage = el.dataset.stage; save(); routes.job(id); toast('المرحلة: ' + stage(j.stage).name); });
    on('[data-edit]', 'click', () => editJob(j));
    bindJobTab(j, tab, c);
  };

  function editJob(j) {
    form('تعديل بيانات الشغلانة', [
      { k: 'title', label: 'اسم الشغلانة', value: j.title, req: true },
      { k: 'cust', label: 'العميل', type: 'select', options: [{ v: '', t: '— بدون —' }].concat(custSelectOptions().slice(1)), value: j.customerId },
      { k: 'address', label: 'العنوان', value: j.address },
      { k: 'date', label: 'تاريخ الشغلانة', type: 'date', value: j.date, half: true }, { k: 'dueDate', label: 'ميعاد التسليم', type: 'date', value: j.dueDate, half: true },
      { k: 'notes', label: 'ملاحظات', type: 'textarea', value: j.notes }
    ], v => { j.title = v.title; j.customerId = v.cust; j.address = v.address; j.date = v.date || j.date; j.dueDate = v.dueDate; j.notes = v.notes; save(); closeModal(); routes.job(j.id); return false; });
  }

  function jobItemsTab(j, c) {
    let h = '<div class="list">';
    if (!j.items.length && !(j.manual || []).length) h += '<div class="empty">ابدأ بإضافة المقاسات: اختار الصناعة والقالب واكتب العرض والارتفاع</div>';
    c.itemRows.forEach(r => {
      const vals = r.tpl.inputs.map(i => i.label + ' ' + fmt(r.ex.vars[i.k])).join(' • ');
      h += '<div class="card item"><div class="ih"><span class="iic">' + esc(r.tpl.icon || '▫️') + '</span><div class="it"><b>' + esc(r.it.label ? r.it.label + ' — ' : '') + esc(r.tpl.name) + '</b><small>' + esc(vals) + '</small></div><span class="qty">×' + (r.it.qty || 1) + '</span></div>' +
        '<details><summary>القطع (' + r.ex.pieces.reduce((s, p) => s + p.qty, 0) + ')</summary><table class="tbl">' + r.ex.pieces.map(p => '<tr><td>' + esc(p.name) + '</td><td>' + (p.len !== undefined ? fmt(p.len) + ' سم' + (p.angle ? ' <small>' + esc(p.angle) + '</small>' : '') : sz(p.w, p.h)) + '</td><td>×' + p.qty + '</td><td><small>' + esc((db.materials[p.mat] || {}).name || '') + '</small></td></tr>').join('') + '</table></details>' +
        '<div class="ibtns"><button class="btn sm ghost" data-ied="' + r.idx + '">✏️ تعديل</button><button class="btn sm ghost" data-idup="' + r.idx + '">⧉ تكرار</button><button class="btn sm ghost danger" data-idel="' + r.idx + '">🗑️</button></div></div>';
    });
    (j.manual || []).forEach((p, i) => {
      const m = db.materials[p.mat] || {};
      h += '<div class="card item"><div class="ih"><span class="iic">✋</span><div class="it"><b>' + esc(p.name || 'قطعة يدوية') + '</b><small>' + esc(m.name || '') + ' — ' + (m.kind === 'bar' ? fmt(p.len) + ' سم' : m.kind === 'sheet' ? sz(p.w, p.h) : 'كمية') + '</small></div><span class="qty">×' + (p.qty || 1) + '</span></div><div class="ibtns"><button class="btn sm ghost" data-med="' + i + '">✏️ تعديل</button><button class="btn sm ghost danger" data-mdel="' + i + '">🗑️</button></div></div>';
    });
    h += '</div><div class="row2"><button class="btn pri big" data-add>➕ إضافة بند بالمقاس</button><button class="btn ghost" data-man>✋ قطعة يدوية</button></div>';
    return h;
  }
  function manualForm(j, idx) {
    const p = idx !== undefined ? j.manual[idx] : { qty: 1 };
    form(idx !== undefined ? 'تعديل قطعة' : 'قطعة يدوية', [
      { k: 'name', label: 'اسم القطعة', value: p.name, ph: 'مثال: عارضة إضافية' },
      { k: 'mat', label: 'الخامة', type: 'select', options: matOptions(), value: p.mat },
      { k: 'len', label: 'الطول (سم)', type: 'num', value: p.len, half: true },
      { k: 'w', label: 'العرض (سم)', type: 'num', value: p.w, half: true }, { k: 'h', label: 'الطول (سم)', type: 'num', value: p.h, half: true },
      { k: 'qty', label: 'العدد / الكمية', type: 'num', value: p.qty, req: true, half: true }
    ], v => {
      const m = db.materials[v.mat]; if (!m) return 'اختار الخامة';
      if (m.kind === 'bar' && !(v.len > 0)) return 'اكتب الطول';
      if (m.kind === 'sheet' && !(v.w > 0 && v.h > 0)) return 'اكتب العرض والطول';
      const o = { name: v.name, mat: v.mat, len: v.len, w: v.w, h: v.h, qty: v.qty || 1 };
      j.manual = j.manual || []; if (idx !== undefined) j.manual[idx] = o; else j.manual.push(o); save(); closeModal(); routes.job(j.id); return false;
    }, {
      mount: w => {
        const s = w.querySelector('#f_mat'); const tog = () => { const k = (db.materials[s.value] || {}).kind; w.querySelector('#f_len').closest('label').style.display = k === 'bar' ? '' : 'none'; ['#f_w', '#f_h'].forEach(x => { w.querySelector(x).closest('label').style.display = k === 'sheet' ? '' : 'none'; }); }; s.onchange = tog; tog();
      }
    });
  }

  function pickTemplate(j) {
    const tpls = Object.values(db.templates);
    modal('<h3>اختار نوع الشغل</h3><div class="tgrid">' + (tpls.length ? tpls.map(t => '<button class="tcard" data-tpl="' + t.id + '"><i>' + esc(t.icon || '▫️') + '</i><span>' + esc(t.name) + '</span></button>').join('') : '<div class="empty">مفيش قوالب. اعمل قالب من صفحة القوالب</div>') + '</div><div class="mbtns"><button class="btn ghost" data-c>إلغاء</button></div>', w => {
      w.querySelectorAll('[data-tpl]').forEach(b => { b.onclick = () => itemForm(j, db.templates[b.dataset.tpl]); });
      w.querySelector('[data-c]').onclick = closeModal;
    });
  }
  function itemForm(j, tpl, idx) {
    const it = idx !== undefined ? j.items[idx] : { vals: {}, qty: 1, label: '' };
    const fields = [{ k: 'label', label: 'المكان / الوصف', value: it.label, ph: 'مثال: أوضة النوم' }]
      .concat(tpl.inputs.map(i => ({ k: 'v_' + i.k, label: i.label + (i.label.includes('عدد') ? '' : ' (سم)'), type: 'num', value: it.vals[i.k] !== undefined ? it.vals[i.k] : (idx === undefined && (i.k === 'W' || i.k === 'H') ? '' : i.def), ph: String(i.def), half: true })))
      .concat([{ k: 'qty', label: 'العدد', type: 'num', value: it.qty || 1, half: true }]);
    form((idx !== undefined ? 'تعديل: ' : '') + tpl.name, fields, v => {
      const vals = {}; tpl.inputs.forEach(i => { vals[i.k] = v['v_' + i.k] === '' ? i.def : v['v_' + i.k]; });
      if (tpl.inputs.some(i => (i.k === 'W' || i.k === 'H') && !(toNum(vals[i.k]) > 0))) return 'اكتب المقاسات';
      const o = { tplId: tpl.id, vals, qty: Math.max(1, Math.round(v.qty || 1)), label: v.label };
      if (idx !== undefined) j.items[idx] = o; else j.items.push(o);
      if (j.stage === 'measure' && false) j.stage = 'quote';
      save(); closeModal(); routes.job(j.id); toast('تم الحفظ'); return false;
    }, { saveText: idx !== undefined ? 'حفظ' : 'إضافة', mount: w => { w.querySelector('.fgrid').insertAdjacentHTML('beforeend', '<div class="preview" id="ipv"></div>'); const upd = () => { const vals = {}; tpl.inputs.forEach(i => { const x = w.querySelector('#f_v_' + i.k).value; vals[i.k] = x === '' ? i.def : toNum(x); }); const ex = E.expandItem(tpl, { vals, qty: 1 }, db.materials); w.querySelector('#ipv').innerHTML = ex.errors.length ? '<span class="neg">' + ex.errors.map(esc).join('<br>') + '</span>' : ex.pieces.map(p => esc(p.name) + ': ' + (p.len !== undefined ? fmt(p.len) : sz(p.w, p.h)) + ' ×' + p.qty).join(' • '); }; w.querySelectorAll('input').forEach(x => x.addEventListener('input', upd)); upd(); } });
  }

  function barSvg(b, L) {
    const W = 320, Hh = 26; let x = 0; const sc = W / b.stock; let s = '<svg viewBox="0 0 ' + W + ' ' + Hh + '" class="bsvg" preserveAspectRatio="none">';
    s += '<rect x="0" y="0" width="' + W + '" height="' + Hh + '" fill="#e6ebf1"/>';
    b.pieces.forEach((p, i) => { const w = p.len * sc; s += '<rect x="' + (W - x - w) + '" y="1" width="' + Math.max(1, w - 1) + '" height="' + (Hh - 2) + '" fill="' + (i % 2 ? '#4f86c6' : '#2f6aa8') + '" rx="2"/>'; if (w > 26) s += '<text x="' + (W - x - w / 2) + '" y="17" fill="#fff" font-size="10" text-anchor="middle">' + fmt(p.len) + '</text>'; x += w + (b._k || 0) * sc; });
    s += '</svg>'; return s;
  }
  function sheetSvg(sh, W, H) {
    const vw = 320, vh = Math.round(vw * H / W); const sc = vw / W;
    let s = '<svg viewBox="0 0 ' + vw + ' ' + vh + '" class="ssvg"><rect width="' + vw + '" height="' + vh + '" fill="#e6ebf1" stroke="#9aa7b6"/>';
    sh.parts.forEach((p, i) => {
      const x = p.x * sc, y = p.y * sc, w = p.w * sc, h = p.h * sc;
      s += '<rect x="' + (vw - x - w) + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + ['#2f6aa8', '#3c8f7c', '#c27a2c', '#7b5ea7'][i % 4] + '" stroke="#fff" stroke-width="1"/>';
      if (w > 34 && h > 14) s += '<text x="' + (vw - x - w / 2) + '" y="' + (y + h / 2 + 4) + '" fill="#fff" font-size="' + (w > 60 && h > 24 ? 10 : 8) + '" text-anchor="middle">' + fmt(p.ow) + '×' + fmt(p.oh) + (p.rot ? '↻' : '') + '</text>';
    });
    return s + '</svg>';
  }
  function cutBlocks(c, compact) {
    let h = '';
    const ids = Object.keys(c.cuts);
    if (!ids.length) return '<div class="empty">مفيش قطع لسه. ضيف مقاسات الأول.</div>';
    ids.forEach(mid => {
      const m = db.materials[mid] || { name: mid }; const r = c.cuts[mid];
      if (r.kind === 'bar') {
        const k = (m.kerfMm !== undefined && m.kerfMm !== '' ? toNum(m.kerfMm) : toNum(db.settings.kerfMm)) / 10;
        h += '<div class="card cut"><div class="ch"><b>' + esc(m.name) + '</b><span>' + r.newBars + ' عود ' + m.length + ' سم' + (r.usedRemnants.length ? ' + ' + r.usedRemnants.length + ' بواقي' : '') + '</span></div><div class="cm">إجمالي الأطوال ' + fmt(r.totalLen / 100) + ' م • الهالك ' + r.wastePct + '%' + (r.keptRemnants.length ? ' • بواقي تتشال: ' + r.keptRemnants.map(fmt).join('، ') : '') + '</div>';
        if (r.tooLong.length) h += '<div class="warn">قطع أطول من العود: ' + r.tooLong.map(p => fmt(p.len)).join('، ') + ' (محتاجة وصلة)</div>';
        r.bins.forEach((b, i) => {
          b._k = k;
          h += '<div class="bin"><div class="bl"><span>' + (b.remnant ? '♻️ باقي ' + fmt(b.stock) : 'عود ' + (i + 1)) + '</span><span>' + (compact ? '' : b.pieces.map(p => fmt(p.len)).join(' + ')) + ' <em>| فاضل ' + fmt(b.rest) + '</em></span></div>' + barSvg(b) + (compact ? '<div class="bp">' + b.pieces.map(p => esc(p.label) + ': <b>' + fmt(p.len) + '</b>' + (p.angle ? ' ' + esc(p.angle) : '')).join(' • ') + '</div>' : '') + '</div>';
        });
        h += '</div>';
      } else {
        h += '<div class="card cut"><div class="ch"><b>' + esc(m.name) + '</b><span>' + r.count + ' لوح ' + sz(r.W, r.H) + '</span></div><div class="cm">المساحة المستخدمة ' + r.usedM2 + ' م² • الهالك ' + r.wastePct + '%' + (m.grain ? ' • بدون لف (اتجاه العرق)' : '') + '</div>';
        if (r.tooBig.length) h += '<div class="warn">قطع أكبر من اللوح: ' + r.tooBig.map(p => sz(p.w, p.h)).join('، ') + '</div>';
        r.sheets.forEach((s, i) => { h += '<div class="bin"><div class="bl"><span>لوح ' + (i + 1) + '</span><em>استغلال ' + s.pct + '%</em></div>' + sheetSvg(s, r.W, r.H) + (compact ? '<div class="bp">' + s.parts.map(p => esc(p.label) + ': <b>' + sz(p.ow, p.oh) + '</b>').join(' • ') + '</div>' : '') + '</div>'; });
        h += '</div>';
      }
    });
    const ac = Object.keys(c.accs);
    if (ac.length) h += '<div class="card cut"><div class="ch"><b>الإكسسوارات والخامات</b></div><table class="tbl">' + ac.map(mid => '<tr><td>' + esc((db.materials[mid] || {}).name || mid) + '</td><td><b>' + fmt(c.accs[mid]) + '</b> ' + esc((db.materials[mid] || {}).unit || '') + '</td></tr>').join('') + '</table></div>';
    return h;
  }
  function jobCutTab(j, c) {
    return '<label class="fchk inline"><input type="checkbox" data-rem' + (j.useRemnants !== false ? ' checked' : '') + '> استخدم البواقي اللي في المخزن الأول</label>' + cutBlocks(c) +
      '<div class="row2"><button class="btn pri" data-print-cut>🖨️ قايمة القص للورشة</button>' + (j.consumed ? '<button class="btn ghost" data-unconsume>↩️ رجّع الخامات للمخزن</button>' : '<button class="btn ghost" data-consume>📦 اخصم الخامات من المخزن</button>') + '</div>';
  }
  function consume(j) {
    const c = jobCalc(j); const rec = { stock: {}, remUsed: [], remAdded: [] };
    Object.keys(c.cuts).forEach(mid => {
      const r = c.cuts[mid]; const n = r.kind === 'bar' ? r.newBars : r.count; rec.stock[mid] = (rec.stock[mid] || 0) + n;
      if (r.kind === 'bar') {
        r.usedRemnants.forEach(len => { const i = db.remnants.findIndex(x => x.mat === mid && Math.abs(x.len - len) < 0.01); if (i >= 0) { rec.remUsed.push(db.remnants[i]); db.remnants.splice(i, 1); } });
        r.keptRemnants.forEach(len => { const o = { id: uid(), mat: mid, len, from: j.no }; db.remnants.push(o); rec.remAdded.push(o.id); });
      }
    });
    Object.keys(c.accs).forEach(mid => { rec.stock[mid] = (rec.stock[mid] || 0) + c.accs[mid]; });
    Object.keys(rec.stock).forEach(mid => { const m = db.materials[mid]; if (m) m.stock = E.round2(toNum(m.stock) - rec.stock[mid]); });
    j.consumed = rec; save();
  }
  function unconsume(j) {
    const rec = j.consumed; if (!rec) return;
    Object.keys(rec.stock).forEach(mid => { const m = db.materials[mid]; if (m) m.stock = E.round2(toNum(m.stock) + rec.stock[mid]); });
    db.remnants = db.remnants.filter(x => !rec.remAdded.includes(x.id)).concat(rec.remUsed);
    j.consumed = null; save();
  }
  function jobPriceTab(j, c) {
    let h = '<div class="card"><table class="tbl price">' + c.costRows.map(r => '<tr><td>' + esc(r.name) + '<small>' + esc(r.qtyText) + '</small></td><td>' + (toNum((db.materials[r.mat] || {}).price) ? fmt(r.cost) : '<a href="#/mat/' + r.mat + '" class="neg">حط السعر</a>') + '</td></tr>').join('') +
      '<tr class="sub"><td>إجمالي الخامات</td><td>' + fmt(c.matCost) + '</td></tr><tr><td>المصنعية</td><td>' + fmt(c.labor) + '</td></tr>' +
      (j.extras || []).map((e, i) => '<tr><td>' + esc(e.name) + ' <button class="x" data-xdel="' + i + '">✕</button></td><td>' + fmt(e.amount) + '</td></tr>').join('') +
      '<tr><td>ربح على الخامات ' + fmt(j.profitPct || 0) + '%</td><td>' + fmt(c.profit) + '</td></tr>' + (c.discount ? '<tr><td>خصم</td><td>-' + fmt(c.discount) + '</td></tr>' : '') +
      '<tr class="tot"><td>الإجمالي</td><td>' + money(c.total) + '</td></tr></table></div>';
    if (c.costRows.some(r => !toNum((db.materials[r.mat] || {}).price))) h += '<div class="warn">في خامات سعرها صفر. حط الأسعار من المخزن عشان الحساب يبقى مظبوط.</div>';
    h += '<div class="row3"><button class="btn ghost" data-extra>➕ مصاريف (نقل/تركيب)</button><button class="btn ghost" data-profit>٪ الربح والخصم</button></div>' +
      '<div class="row2"><button class="btn pri big" data-quote>📄 عرض السعر</button><button class="btn wa" data-wa>💬 ابعت واتساب</button></div>';
    return h;
  }
  function jobMoneyTab(j, c) {
    return '<div class="stats"><div class="stat"><b>' + fmt(c.total) + '</b><span>الإجمالي</span></div><div class="stat"><b>' + fmt(c.paid) + '</b><span>المدفوع</span></div><div class="stat"><b class="' + (c.due > 0 ? 'neg' : '') + '">' + fmt(c.due) + '</b><span>الباقي</span></div></div>' +
      '<div class="list">' + ((j.payments || []).length ? j.payments.map((p, i) => '<div class="card prow"><div><b>' + money(p.amount) + '</b><small>' + fdate(p.date) + (p.note ? ' — ' + esc(p.note) : '') + '</small></div><button class="ib sm" data-pdel="' + i + '">🗑️</button></div>').join('') : '<div class="empty">مفيش دفعات مسجلة</div>') + '</div>' +
      '<button class="btn pri big" data-pay>➕ تسجيل دفعة / عربون</button>';
  }
  function bindJobTab(j, tab, c) {
    const id = j.id;
    on('[data-add]', 'click', () => pickTemplate(j));
    on('[data-man]', 'click', () => manualForm(j));
    on('[data-med]', 'click', (e, el) => manualForm(j, +el.dataset.med));
    on('[data-mdel]', 'click', (e, el) => { j.manual.splice(+el.dataset.mdel, 1); save(); routes.job(id); });
    on('[data-ied]', 'click', (e, el) => { const it = j.items[+el.dataset.ied]; const t = db.templates[it.tplId]; if (t) itemForm(j, t, +el.dataset.ied); });
    on('[data-idup]', 'click', (e, el) => { j.items.splice(+el.dataset.idup + 1, 0, JSON.parse(JSON.stringify(j.items[+el.dataset.idup]))); save(); routes.job(id); });
    on('[data-idel]', 'click', (e, el) => confirmBox('حذف البند ده؟', () => { j.items.splice(+el.dataset.idel, 1); save(); routes.job(id); }));
    on('[data-rem]', 'change', (e, el) => { j.useRemnants = el.checked; save(); routes.job(id); });
    on('[data-print-cut]', 'click', () => go('/cutsheet/' + id));
    on('[data-consume]', 'click', () => confirmBox('هيتخصم من المخزن العيدان والألواح والإكسسوارات بتاعة الشغلانة دي، والبواقي الكويسة هتتضاف للمخزن. تكمل؟', () => { consume(j); routes.job(id); toast('تم الخصم من المخزن'); }, 'اخصم'));
    on('[data-unconsume]', 'click', () => confirmBox('ترجّع الخامات اللي اتخصمت للمخزن؟', () => { unconsume(j); routes.job(id); toast('اترجعت'); }, 'رجّع'));
    on('[data-extra]', 'click', () => form('مصاريف إضافية', [{ k: 'name', label: 'البيان', ph: 'نقل / تركيب / سقالة', req: true }, { k: 'amount', label: 'المبلغ', type: 'num', req: true }], v => { j.extras = j.extras || []; j.extras.push({ name: v.name, amount: v.amount }); save(); closeModal(); routes.job(id); return false; }));
    on('[data-xdel]', 'click', (e, el) => { j.extras.splice(+el.dataset.xdel, 1); save(); routes.job(id); });
    on('[data-profit]', 'click', () => form('الربح والخصم', [{ k: 'p', label: 'نسبة الربح على الخامات %', type: 'num', value: j.profitPct || 0 }, { k: 'd', label: 'خصم (مبلغ)', type: 'num', value: j.discount || 0 }], v => { j.profitPct = toNum(v.p); j.discount = toNum(v.d); save(); closeModal(); routes.job(id); return false; }));
    on('[data-quote]', 'click', () => go('/quote/' + id));
    on('[data-wa]', 'click', () => shareWA(j));
    on('[data-pay]', 'click', () => form('تسجيل دفعة', [{ k: 'amount', label: 'المبلغ', type: 'num', req: true, ph: 'الباقي ' + fmt(c.due) }, { k: 'date', label: 'التاريخ', type: 'date', value: today() }, { k: 'note', label: 'ملاحظة', ph: 'عربون / دفعة تانية' }], v => {
      if (!(v.amount > 0)) return 'اكتب المبلغ';
      const pid = uid(); j.payments = j.payments || []; j.payments.push({ id: pid, amount: v.amount, date: v.date || today(), note: v.note });
      addCash({ type: 'in', amount: v.amount, date: v.date || today(), cat: 'دفعة عميل', note: '#' + j.no + ' ' + (custName(j.customerId) || j.title) + (v.note ? ' - ' + v.note : ''), jobId: id, payId: pid });
      if (['measure', 'quote'].includes(j.stage)) j.stage = 'agreed';
      save(); closeModal(); routes.job(id); toast('اتسجلت الدفعة'); return false;
    }));
    on('[data-pdel]', 'click', (e, el) => confirmBox('حذف الدفعة؟', () => { const p = j.payments[+el.dataset.pdel]; db.cash = db.cash.filter(x => !(x.payId && x.payId === p.id)); j.payments.splice(+el.dataset.pdel, 1); save(); routes.job(id); }));
  }
  function itemPrices(j, c) {
    // per-item share of total (without extras), proportional to each item's own standalone cost
    const raw = c.itemRows.map(r => { const one = E.computeJob({ items: [r.it] }, db, { useRemnants: false }); return one.matCost + one.labor; });
    const man = (j.manual || []).length ? E.computeJob({ manual: j.manual }, db, { useRemnants: false }).matCost : 0;
    const sum = raw.reduce((a, b) => a + b, 0) + man; const target = Math.max(0, c.total - c.extras + c.discount);
    const k = sum > 0 ? target / sum : 0;
    const out = raw.map(x => E.round2(x * k));
    out.manual = sum > 0 ? E.round2(man * k) : (c.itemRows.length ? 0 : target);
    return out;
  }
  function shareWA(j) {
    const c = jobCalc(j); const cu = db.customers[j.customerId]; const S = db.settings; const pr = itemPrices(j, c);
    let t = '*' + (S.shopName || '') + '*\nعرض سعر #' + j.no + ' — ' + j.title + '\n';
    c.itemRows.forEach((r, i) => { t += '\n▫️ ' + (r.it.label ? r.it.label + ': ' : '') + r.tpl.name + ' ' + '\u200E' + r.tpl.inputs.filter(x => ['W', 'H', 'D'].includes(x.k)).map(x => fmt(r.ex.vars[x.k])).join('×') + '\u200F ×' + (r.it.qty || 1) + ' = ' + fmt(pr[i]); });
    if (pr.manual) t += '\n▫️ قطع وخامات إضافية = ' + fmt(pr.manual);
    (j.extras || []).forEach(e => { t += '\n▫️ ' + e.name + ' = ' + fmt(e.amount); });
    if (c.discount) t += '\n▫️ خصم = -' + fmt(c.discount);
    t += '\n\n*الإجمالي: ' + fmt(c.total) + ' ' + S.currency + '*'; if (c.paid) t += '\nالمدفوع: ' + fmt(c.paid) + '\nالباقي: ' + fmt(c.due);
    if (S.quoteNote) t += '\n\n' + S.quoteNote; if (S.shopPhone) t += '\n📞 ' + S.shopPhone;
    window.open('https://wa.me/' + (cu && cu.phone ? waPhone(cu.phone) : '') + '?text=' + encodeURIComponent(t), '_blank');
  }

  // ----- quote / cut sheet (printable) -----
  let quoteDetail = false;
  routes.quote = function (id) {
    const j = db.jobs[id]; if (!j) return go('/jobs');
    const c = jobCalc(j); const cu = db.customers[j.customerId] || {}; const S = db.settings; const pr = itemPrices(j, c);
    page('عرض السعر', '<div class="noprint row2"><button class="btn pri" data-print>🖨️ طباعة / PDF</button><button class="btn wa" data-wa>💬 واتساب</button></div><label class="fchk inline noprint"><input type="checkbox" data-det' + (quoteDetail ? ' checked' : '') + '> إظهار تفاصيل الخامات</label>' +
      '<div class="doc"><div class="dh"><div><h2>' + esc(S.shopName) + '</h2><div>' + esc(S.shopAddress) + '</div><div>' + esc(S.shopPhone) + '</div></div>' + logoSvg(52) + '</div>' +
      '<div class="dt">عرض سعر رقم ' + j.no + '</div><div class="dmeta"><span>العميل: <b>' + esc(cu.name || '—') + '</b></span><span>التاريخ: ' + fdate(today()) + '</span><span>الشغلانة: ' + esc(j.title) + '</span>' + (j.address ? '<span>العنوان: ' + esc(j.address) + '</span>' : '') + '</div>' +
      '<table class="dtbl"><thead><tr><th>#</th><th>البيان</th><th>المقاس</th><th>العدد</th><th>الإجمالي</th></tr></thead><tbody>' +
      c.itemRows.map((r, i) => '<tr><td>' + (i + 1) + '</td><td>' + esc(r.tpl.name) + (r.it.label ? '<small>' + esc(r.it.label) + '</small>' : '') + '</td><td>' + sz(...r.tpl.inputs.filter(x => ['W', 'H', 'D'].includes(x.k)).map(x => r.ex.vars[x.k])) + '</td><td>' + (r.it.qty || 1) + '</td><td>' + fmt(pr[i]) + '</td></tr>').join('') +
      (pr.manual ? '<tr><td>' + (c.itemRows.length + 1) + '</td><td>قطع وخامات إضافية</td><td></td><td></td><td>' + fmt(pr.manual) + '</td></tr>' : '') +
      (j.extras || []).map(e => '<tr><td></td><td>' + esc(e.name) + '</td><td></td><td></td><td>' + fmt(e.amount) + '</td></tr>').join('') +
      '</tbody></table>' +
      (quoteDetail ? '<table class="dtbl sm"><thead><tr><th>الخامة</th><th>الكمية</th></tr></thead><tbody>' + c.costRows.map(r => '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.qtyText) + '</td></tr>').join('') + '</tbody></table>' : '') +
      '<div class="dsum">' + (c.discount ? '<div><span>خصم</span><b>' + fmt(c.discount) + '</b></div>' : '') + '<div class="big"><span>الإجمالي</span><b>' + money(c.total) + '</b></div>' + (c.paid ? '<div><span>المدفوع</span><b>' + fmt(c.paid) + '</b></div><div><span>الباقي</span><b>' + fmt(c.due) + '</b></div>' : '') + '</div>' +
      (S.quoteNote ? '<div class="dnote">' + esc(S.quoteNote) + '</div>' : '') + '<div class="dfoot">الأسطى • Nibrix</div></div>', { back: '/job/' + id });
    on('[data-print]', 'click', () => window.print());
    on('[data-wa]', 'click', () => shareWA(j));
    on('[data-det]', 'change', (e, el) => { quoteDetail = el.checked; routes.quote(id); });
  };
  routes.cutsheet = function (id) {
    const j = db.jobs[id]; if (!j) return go('/jobs');
    const c = jobCalc(j);
    page('قايمة القص', '<div class="noprint row2"><button class="btn pri" data-print>🖨️ طباعة</button></div><div class="doc cutdoc"><div class="dt">قايمة القص — شغلانة #' + j.no + ' ' + esc(j.title) + '</div><div class="dmeta"><span>' + esc(custName(j.customerId)) + '</span><span>' + fdate(today()) + '</span><span>سُمك السلاح: ' + fmt(db.settings.kerfMm) + ' مم</span></div>' +
      '<table class="dtbl"><thead><tr><th>البند</th><th>القطعة</th><th>المقاس</th><th>العدد</th><th>القص</th></tr></thead><tbody>' +
      c.itemRows.map(r => r.ex.pieces.map(p => '<tr><td>' + esc((r.it.label ? r.it.label + ' - ' : '') + r.tpl.name) + ' (' + (r.idx + 1) + ')</td><td>' + esc(p.name) + '<small>' + esc((db.materials[p.mat] || {}).name || '') + '</small></td><td><b>' + (p.len !== undefined ? fmt(p.len) : sz(p.w, p.h)) + '</b></td><td>' + p.qty + '</td><td>' + esc(p.angle || '') + '</td></tr>').join('')).join('') +
      '</tbody></table>' + cutBlocks(c, true) + '</div>', { back: '/job/' + id });
    on('[data-print]', 'click', () => window.print());
  };

  // ----- quick calculator -----
  const calc = { mode: 'bar', mat: '', L: 600, W: 244, H: 122, kerf: '', rotate: true, rows: [{ a: '', b: '', q: 1, n: '' }] };
  routes.calc = function () {
    const mats = Object.values(db.materials).filter(m => m.kind === calc.mode);
    let h = '<div class="seg"><button class="' + (calc.mode === 'bar' ? 'on' : '') + '" data-mode="bar">📏 تقطيع عيدان (قطاعات/مواسير)</button><button class="' + (calc.mode === 'sheet' ? 'on' : '') + '" data-mode="sheet">▭ تقطيع ألواح (خشب/زجاج/صاج)</button></div>';
    h += '<div class="card"><label class="field"><span>الخامة</span><select data-cm><option value="">— مقاس مخصص —</option>' + mats.map(m => '<option value="' + m.id + '"' + (calc.mat === m.id ? ' selected' : '') + '>' + esc(m.name) + '</option>').join('') + '</select></label><div class="fgrid">' +
      (calc.mode === 'bar' ? '<label class="field half"><span>طول العود (سم)</span><input inputmode="decimal" data-cv="L" value="' + calc.L + '"></label>' : '<label class="field half"><span>عرض اللوح</span><input inputmode="decimal" data-cv="W" value="' + calc.W + '"></label><label class="field half"><span>طول اللوح</span><input inputmode="decimal" data-cv="H" value="' + calc.H + '"></label>') +
      '<label class="field half"><span>سُمك السلاح (مم)</span><input inputmode="decimal" data-cv="kerf" value="' + (calc.kerf === '' ? db.settings.kerfMm : calc.kerf) + '"></label>' + (calc.mode === 'sheet' ? '<label class="fchk half"><input type="checkbox" data-rot' + (calc.rotate ? ' checked' : '') + '> مسموح لف القطعة</label>' : '') + '</div></div>';
    h += '<div class="card"><div class="ch"><b>القطع المطلوبة</b></div><div class="crows">' + calc.rows.map((r, i) => '<div class="crow"><input placeholder="اسم" data-r="' + i + '" data-k="n" value="' + esc(r.n) + '" class="cn"><input inputmode="decimal" placeholder="' + (calc.mode === 'bar' ? 'الطول' : 'العرض') + '" data-r="' + i + '" data-k="a" value="' + esc(r.a) + '">' + (calc.mode === 'sheet' ? '<input inputmode="decimal" placeholder="الطول" data-r="' + i + '" data-k="b" value="' + esc(r.b) + '">' : '') + '<input inputmode="numeric" placeholder="عدد" data-r="' + i + '" data-k="q" value="' + esc(r.q) + '" class="cq"><button class="ib sm" data-rdel="' + i + '">✕</button></div>').join('') + '</div><button class="btn ghost" data-radd>➕ قطعة</button></div>';
    h += '<div class="row2"><button class="btn pri big" data-run>✂️ احسب التقطيع</button><button class="btn ghost" data-clear>مسح</button></div><div id="cres"></div>';
    page('حاسبة التقطيع', h);
    on('[data-mode]', 'click', (e, el) => { calc.mode = el.dataset.mode; calc.mat = ''; routes.calc(); });
    on('[data-cm]', 'change', (e, el) => { calc.mat = el.value; const m = db.materials[el.value]; if (m) { if (m.kind === 'bar') calc.L = m.length; else { calc.W = m.w; calc.H = m.h; calc.rotate = !m.grain; } if (m.kerfMm !== undefined && m.kerfMm !== '') calc.kerf = m.kerfMm; } routes.calc(); });
    on('[data-cv]', 'input', (e, el) => { calc[el.dataset.cv] = el.value; });
    on('[data-rot]', 'change', (e, el) => { calc.rotate = el.checked; });
    on('[data-r]', 'input', (e, el) => { calc.rows[+el.dataset.r][el.dataset.k] = el.value; });
    on('[data-radd]', 'click', () => { calc.rows.push({ a: '', b: '', q: 1, n: '' }); routes.calc(); const ins = app().querySelectorAll('[data-k="a"]'); ins[ins.length - 1].focus(); });
    on('[data-rdel]', 'click', (e, el) => { calc.rows.splice(+el.dataset.rdel, 1); if (!calc.rows.length) calc.rows.push({ a: '', b: '', q: 1, n: '' }); routes.calc(); });
    on('[data-clear]', 'click', () => { calc.rows = [{ a: '', b: '', q: 1, n: '' }]; routes.calc(); });
    on('[data-run]', 'click', runCalc);
  };
  function runCalc() {
    const kerf = toNum(calc.kerf === '' ? db.settings.kerfMm : calc.kerf) / 10; const ps = [];
    calc.rows.forEach((r, i) => { const q = Math.max(1, Math.round(toNum(r.q) || 1)); const a = toNum(r.a), b = toNum(r.b); for (let k = 0; k < q; k++) { if (calc.mode === 'bar' && a > 0) ps.push({ len: a, label: r.n || ('ق' + (i + 1)) }); if (calc.mode === 'sheet' && a > 0 && b > 0) ps.push({ w: a, h: b, label: r.n || ('ق' + (i + 1)) }); } });
    if (!ps.length) return toast('اكتب مقاسات القطع');
    let c;
    if (calc.mode === 'bar') {
      const rem = calc.mat ? db.remnants.filter(x => x.mat === calc.mat).map(x => x.len) : [];
      const r = E.cut1D(ps, { stock: toNum(calc.L), kerf, remnants: rem, minKeep: db.settings.minRemnant }); c = { cuts: { [calc.mat || '_c']: Object.assign({ kind: 'bar' }, r) }, accs: {} };
      if (!calc.mat) db.materials._c = { name: 'عود ' + calc.L + ' سم', length: toNum(calc.L), kerfMm: toNum(calc.kerf === '' ? db.settings.kerfMm : calc.kerf) };
    } else {
      const r = E.cut2D(ps, { W: toNum(calc.W), H: toNum(calc.H), kerf, rotate: calc.rotate }); c = { cuts: { [calc.mat || '_c']: Object.assign({ kind: 'sheet' }, r) }, accs: {} };
      if (!calc.mat) db.materials._c = { name: 'لوح ' + calc.W + '×' + calc.H, kind: 'sheet', grain: !calc.rotate };
    }
    $('#cres').innerHTML = cutBlocks(c, true);
    delete db.materials._c;
    $('#cres').scrollIntoView({ behavior: 'smooth' });
  }

  // ----- customers -----
  let custSearch = '';
  routes.customers = function () {
    let list = Object.values(db.customers).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    if (custSearch) list = list.filter(c => (c.name + ' ' + (c.phone || '')).includes(custSearch));
    const dueOf = cid => Object.values(db.jobs).filter(j => j.customerId === cid).reduce((s, j) => s + Math.max(0, jobDue(j)), 0);
    page('العملاء', '<input class="search" placeholder="🔍 بحث بالاسم أو الموبايل" value="' + esc(custSearch) + '">' + (list.length ? '<div class="list">' + list.map(c => { const d = dueOf(c.id); return '<a class="card crow2" href="#/customer/' + c.id + '"><div><b>' + esc(c.name) + '</b><small>' + esc(c.phone || '') + '</small></div>' + (d > 0 ? '<span class="due">' + fmt(d) + '</span>' : '') + '</a>'; }).join('') + '</div>' : '<div class="empty">مفيش عملاء</div>'), { action: '➕', onAction: () => custForm() });
    const s = $('.search'); s.oninput = () => { custSearch = s.value; clearTimeout(s._t); s._t = setTimeout(() => { routes.customers(); const n = $('.search'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 350); };
  };
  function custForm(c) {
    c = c || {};
    form(c.id ? 'تعديل عميل' : 'عميل جديد', [{ k: 'name', label: 'الاسم', value: c.name, req: true }, { k: 'phone', label: 'الموبايل', type: 'tel', value: c.phone }, { k: 'address', label: 'العنوان', value: c.address }, { k: 'notes', label: 'ملاحظات', type: 'textarea', value: c.notes }], v => {
      const id = c.id || uid(); db.customers[id] = Object.assign({ id, created: today() }, c, v); save(); closeModal(); go('/customer/' + id); return false;
    }, c.id ? { onDelete: () => { if (Object.values(db.jobs).some(j => j.customerId === c.id)) { toast('العميل عليه أوامر شغل، مينفعش يتحذف'); return; } delete db.customers[c.id]; save(); go('/customers'); } } : {});
  }
  routes.customer = function (id) {
    const c = db.customers[id]; if (!c) return go('/customers');
    const jobs = Object.values(db.jobs).filter(j => j.customerId === id).sort((a, b) => b.no - a.no);
    let tot = 0, paid = 0; jobs.filter(j => j.stage !== 'cancel').forEach(j => { const k = jobCalc(j); tot += k.total; paid += k.paid; });
    page(c.name, '<div class="card"><div class="jm">' + (c.phone ? '<span>📱 ' + esc(c.phone) + '</span><a class="btn sm ghost" href="tel:' + esc(c.phone) + '">📞 اتصال</a><a class="btn sm wa" target="_blank" rel="noopener" href="https://wa.me/' + waPhone(c.phone) + '">💬 واتساب</a>' : '<span>بدون موبايل</span>') + '</div>' + (c.address ? '<div class="jm"><span>📍 ' + esc(c.address) + '</span></div>' : '') + (c.notes ? '<div class="note">' + esc(c.notes) + '</div>' : '') + '</div>' +
      '<div class="stats"><div class="stat"><b>' + fmt(tot) + '</b><span>إجمالي الشغل</span></div><div class="stat"><b>' + fmt(paid) + '</b><span>المدفوع</span></div><div class="stat"><b class="' + (tot - paid > 0 ? 'neg' : '') + '">' + fmt(tot - paid) + '</b><span>عليه</span></div></div>' +
      '<button class="btn pri big" data-nj>➕ أمر شغل للعميل ده</button><h2 class="sec">أوامر الشغل</h2>' + (jobs.length ? '<div class="list">' + jobs.map(jobCard).join('') + '</div>' : '<div class="empty">مفيش شغل</div>'), { back: '/customers', action: '✏️', onAction: () => custForm(c) });
    on('[data-nj]', 'click', () => newJobForm(id));
  };

  // ----- stock -----
  let stockKind = 'bar';
  routes.stock = function () {
    const kinds = [['bar', '📏 عيدان'], ['sheet', '▭ ألواح'], ['acc', '🔩 إكسسوارات'], ['rem', '♻️ البواقي']];
    let h = '<div class="tabs">' + kinds.map(k => '<button class="tab' + (stockKind === k[0] ? ' on' : '') + '" data-k="' + k[0] + '">' + k[1] + '</button>').join('') + '</div>';
    if (stockKind === 'rem') {
      const rs = db.remnants;
      const g = {}; rs.forEach(r => { (g[r.mat] = g[r.mat] || []).push(r); });
      h += Object.keys(g).length ? Object.keys(g).map(mid => '<div class="card"><div class="ch"><b>' + esc((db.materials[mid] || {}).name || 'خامة محذوفة') + '</b><span>' + g[mid].length + ' باقي</span></div><div class="rems">' + g[mid].sort((a, b) => b.len - a.len).map(r => '<button class="rem" data-rdel="' + r.id + '">' + fmt(r.len) + ' سم ✕</button>').join('') + '</div></div>').join('') : '<div class="empty">مفيش بواقي متسجلة. البواقي بتتضاف لوحدها لما تخصم خامات شغلانة، أو ضيفها يدوي.</div>';
      h += '<button class="btn pri big" data-radd>➕ إضافة باقي</button>';
    } else {
      const ms = Object.values(db.materials).filter(m => m.kind === stockKind);
      h += ms.length ? '<div class="list">' + ms.map(m => '<a class="card mrow" href="#/mat/' + m.id + '"><div><b>' + esc(m.name) + '</b><small>' + (m.kind === 'bar' ? m.length + ' سم' : m.kind === 'sheet' ? sz(m.w, m.h) + ' سم' : esc(m.unit || '')) + ' • ' + (toNum(m.price) ? fmt(m.price) + ' ' + priceUnit(m) : '<span class="neg">بدون سعر</span>') + '</small></div><span class="stk' + (toNum(m.stock) <= 0 ? ' low' : '') + '">' + fmt(m.stock) + '<small>' + stockUnit(m) + '</small></span></a>').join('') + '</div>' : '<div class="empty">مفيش خامات هنا</div>';
      h += '<button class="btn pri big" data-madd>➕ خامة جديدة</button>';
    }
    page('المخزن والخامات', h);
    on('[data-k]', 'click', (e, el) => { stockKind = el.dataset.k; routes.stock(); });
    on('[data-madd]', 'click', () => matForm({ kind: stockKind }));
    on('[data-rdel]', 'click', (e, el) => confirmBox('حذف الباقي ده؟', () => { db.remnants = db.remnants.filter(r => r.id !== el.dataset.rdel); save(); routes.stock(); }));
    on('[data-radd]', 'click', () => form('إضافة باقي', [{ k: 'mat', label: 'الخامة', type: 'select', options: matOptions(['bar']) }, { k: 'len', label: 'الطول (سم)', type: 'num', req: true }, { k: 'qty', label: 'العدد', type: 'num', value: 1 }], v => { for (let i = 0; i < Math.max(1, v.qty || 1); i++) db.remnants.push({ id: uid(), mat: v.mat, len: v.len }); save(); closeModal(); routes.stock(); return false; }));
  };
  const priceUnit = m => m.kind === 'bar' ? (m.priceMode === 'm' ? 'للمتر' : 'للعود') : m.kind === 'sheet' ? (m.priceMode === 'm2' ? 'للمتر²' : 'للوح') : 'لل' + (m.unit || 'وحدة');
  const stockUnit = m => m.kind === 'bar' ? 'عود' : m.kind === 'sheet' ? 'لوح' : (m.unit || '');
  function matForm(m) {
    const isNew = !m.id; const k = m.kind;
    const f = [{ k: 'name', label: 'اسم الخامة', value: m.name, req: true }];
    if (isNew) f.push({ k: 'kind', label: 'النوع', type: 'select', options: [{ v: 'bar', t: 'عود (قطاع/ماسورة)' }, { v: 'sheet', t: 'لوح' }, { v: 'acc', t: 'إكسسوار / خامة بالعدد' }], value: k, half: true });
    f.push({ k: 'length', label: 'طول العود (سم)', type: 'num', value: m.length || 600, half: true, x: 'bar' },
      { k: 'w', label: 'عرض اللوح (سم)', type: 'num', value: m.w || 244, half: true, x: 'sheet' }, { k: 'h', label: 'طول اللوح (سم)', type: 'num', value: m.h || 122, half: true, x: 'sheet' },
      { k: 'unit', label: 'الوحدة', value: m.unit || 'قطعة', half: true, x: 'acc' },
      { k: 'price', label: 'السعر', type: 'num', value: m.price, half: true },
      { k: 'pmBar', label: 'التسعير', type: 'select', options: [{ v: 'bar', t: 'بالعود الكامل' }, { v: 'm', t: 'بالمتر المستخدم' }], value: m.priceMode || 'bar', half: true, x: 'bar' },
      { k: 'pmSheet', label: 'التسعير', type: 'select', options: [{ v: 'sheet', t: 'باللوح الكامل' }, { v: 'm2', t: 'بالمتر المربع' }], value: m.priceMode || 'sheet', half: true, x: 'sheet' },
      { k: 'stock', label: 'الرصيد الحالي', type: 'num', value: m.stock || 0, half: true },
      { k: 'kerfMm', label: 'سُمك السلاح مم (فاضي = الافتراضي)', type: 'num', value: m.kerfMm, half: true, x: 'barsheet' },
      { k: 'grain', label: 'ممنوع لف القطعة (اتجاه العرق / النقشة)', type: 'check', value: m.grain, x: 'sheet' });
    form(isNew ? 'خامة جديدة' : 'تعديل خامة', f, v => {
      const kind = isNew ? v.kind : k; const id = m.id || uid();
      const o = Object.assign({}, m, { id, name: v.name, kind, src: m.src || 'user', price: toNum(v.price), stock: toNum(v.stock) });
      if (kind === 'bar') { if (!(v.length > 0)) return 'اكتب طول العود'; o.length = v.length; o.priceMode = v.pmBar; o.kerfMm = v.kerfMm; }
      if (kind === 'sheet') { if (!(v.w > 0 && v.h > 0)) return 'اكتب مقاس اللوح'; o.w = v.w; o.h = v.h; o.priceMode = v.pmSheet; o.kerfMm = v.kerfMm; o.grain = v.grain; }
      if (kind === 'acc') o.unit = v.unit;
      db.materials[id] = o; save(); closeModal(); render(); toast('اتحفظت'); return false;
    }, {
      mount: w => {
        const ks = w.querySelector('#f_kind'); const tog = () => { const kk = ks ? ks.value : k; f.forEach(x => { if (x.x) { const el = w.querySelector('#f_' + x.k); (el.closest('label')).style.display = x.x.includes(kk) ? '' : 'none'; } }); }; if (ks) ks.onchange = tog; tog();
      },
      onDelete: isNew ? null : () => {
        const used = Object.values(db.templates).some(t => (t.parts || []).concat(t.accs || []).some(p => p.mat === m.id));
        if (used) { toast('الخامة مستخدمة في قالب، عدّل القالب الأول'); return; }
        delete db.materials[m.id]; save(); go('/stock');
      }
    });
  }
  routes.mat = function (id) {
    const m = db.materials[id]; if (!m) return go('/stock');
    const rems = db.remnants.filter(r => r.mat === id);
    page(m.name, '<div class="card"><table class="tbl"><tr><td>النوع</td><td>' + KIND[m.kind] + '</td></tr>' + (m.kind === 'bar' ? '<tr><td>طول العود</td><td>' + m.length + ' سم</td></tr>' : m.kind === 'sheet' ? '<tr><td>مقاس اللوح</td><td>' + m.w + '×' + m.h + ' سم</td></tr>' : '') +
      '<tr><td>السعر</td><td>' + (toNum(m.price) ? fmt(m.price) + ' ' + priceUnit(m) : '<span class="neg">مش متحدد</span>') + '</td></tr><tr><td>الرصيد</td><td><b>' + fmt(m.stock) + '</b> ' + stockUnit(m) + '</td></tr>' + (rems.length ? '<tr><td>البواقي</td><td>' + rems.length + ' قطعة</td></tr>' : '') + '</table></div>' +
      '<div class="row2"><button class="btn pri" data-buy>🛒 شراء / إضافة رصيد</button><button class="btn ghost" data-ed>✏️ تعديل</button></div><button class="btn ghost" data-adj>⚖️ جرد (تعديل الرصيد)</button>', { back: '/stock' });
    on('[data-ed]', 'click', () => matForm(m));
    on('[data-buy]', 'click', () => form('شراء ' + m.name, [{ k: 'qty', label: 'الكمية (' + stockUnit(m) + ')', type: 'num', req: true }, { k: 'cost', label: 'إجمالي المدفوع', type: 'num', hint: 'لو كتبت مبلغ هيتسجل مصروف في الخزنة' }, { k: 'upd', label: 'حدّث سعر الخامة من الفاتورة دي', type: 'check', value: true }], v => {
      if (!(v.qty > 0)) return 'اكتب الكمية'; m.stock = E.round2(toNum(m.stock) + v.qty);
      if (v.cost > 0) { addCash({ type: 'out', amount: v.cost, cat: 'خامات', note: 'شراء ' + m.name + ' ×' + v.qty }); if (v.upd && m.priceMode !== 'm' && m.priceMode !== 'm2') m.price = E.round2(v.cost / v.qty); }
      save(); closeModal(); routes.mat(id); toast('اتضاف للرصيد'); return false;
    }));
    on('[data-adj]', 'click', () => form('جرد ' + m.name, [{ k: 'stock', label: 'الرصيد الفعلي', type: 'num', value: m.stock, req: true }], v => { m.stock = toNum(v.stock); save(); closeModal(); routes.mat(id); return false; }));
  };

  // ----- workers -----
  let attDate = today();
  routes.workers = function (sub) {
    if (sub === 'att') return attendancePage();
    const ws = Object.values(db.workers).filter(w => !w.archived);
    page('العمال واليومية', '<button class="btn pri big" data-att>🗓️ تسجيل حضور</button>' + (ws.length ? '<div class="list">' + ws.map(w => { const b = workerBal(w.id); return '<a class="card crow2" href="#/worker/' + w.id + '"><div><b>' + esc(w.name) + '</b><small>يومية ' + fmt(w.wage) + (w.job ? ' • ' + esc(w.job) : '') + '</small></div><span class="' + (b.bal > 0 ? 'due' : '') + '">' + fmt(b.bal) + '</span></a>'; }).join('') + '</div>' : '<div class="empty">ضيف العمال عشان تسجّل اليومية والسلف</div>'), { action: '➕', onAction: () => workerForm() });
    on('[data-att]', 'click', () => go('/workers/att'));
  };
  function workerBal(id) {
    const w = db.workers[id] || {}; let earned = 0, paid = 0, days = 0;
    db.attendance.filter(a => a.w === id).forEach(a => { days += toNum(a.d); earned += toNum(a.d) * toNum(a.wage !== undefined ? a.wage : w.wage); });
    db.workerTx.filter(t => t.w === id).forEach(t => { if (t.type === 'bonus') earned += toNum(t.amount); else paid += toNum(t.amount); });
    return { earned, paid, days, bal: E.round2(earned - paid) };
  }
  function workerForm(w) {
    w = w || {};
    form(w.id ? 'تعديل عامل' : 'عامل جديد', [{ k: 'name', label: 'الاسم', value: w.name, req: true }, { k: 'job', label: 'الشغلانة', value: w.job, ph: 'صنايعي / مساعد' }, { k: 'phone', label: 'موبايل', type: 'tel', value: w.phone, half: true }, { k: 'wage', label: 'اليومية', type: 'num', value: w.wage, req: true, half: true }], v => {
      const id = w.id || uid(); db.workers[id] = Object.assign({ id }, w, v); save(); closeModal(); render(); return false;
    }, w.id ? { onDelete: () => { db.workers[w.id].archived = true; save(); go('/workers'); }, deleteMsg: 'العامل هيتشال من القايمة (حساباته القديمة هتفضل في الخزنة)' } : {});
  }
  function attendancePage() {
    const ws = Object.values(db.workers).filter(w => !w.archived);
    const val = id => { const a = db.attendance.find(x => x.w === id && x.date === attDate); return a ? toNum(a.d) : 0; };
    page('تسجيل الحضور', '<label class="field"><span>اليوم</span><input type="date" data-ad value="' + attDate + '"></label>' + (ws.length ? '<div class="list">' + ws.map(w => { const v = val(w.id); return '<div class="card att"><b>' + esc(w.name) + '</b><div class="seg sm">' + [[1, 'يوم'], [0.5, 'نص'], [0, 'غياب']].map(o => '<button class="' + (v === o[0] ? 'on' : '') + '" data-aw="' + w.id + '" data-av="' + o[0] + '">' + o[1] + '</button>').join('') + '</div></div>'; }).join('') + '</div>' : '<div class="empty">ضيف عمال الأول</div>'), { back: '/workers' });
    on('[data-ad]', 'change', (e, el) => { attDate = el.value || today(); attendancePage(); });
    on('[data-aw]', 'click', (e, el) => {
      const id = el.dataset.aw, d = toNum(el.dataset.av);
      db.attendance = db.attendance.filter(x => !(x.w === id && x.date === attDate));
      if (d > 0) db.attendance.push({ w: id, date: attDate, d, wage: toNum(db.workers[id].wage) });
      save(); attendancePage();
    });
  }
  routes.worker = function (id) {
    const w = db.workers[id]; if (!w) return go('/workers'); const b = workerBal(id);
    const rows = db.attendance.filter(a => a.w === id).map(a => ({ date: a.date, t: (a.d === 1 ? 'يوم' : 'نص يوم') + ' شغل', v: toNum(a.d) * toNum(a.wage), plus: true }))
      .concat(db.workerTx.filter(t => t.w === id).map(t => ({ date: t.date, t: t.type === 'adv' ? 'سلفة' : t.type === 'bonus' ? 'مكافأة' : 'قبض', v: toNum(t.amount), plus: t.type === 'bonus', id: t.id, note: t.note })))
      .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 120);
    page(w.name, '<div class="stats"><div class="stat"><b>' + fmt(b.days) + '</b><span>أيام</span></div><div class="stat"><b>' + fmt(b.earned) + '</b><span>المستحق</span></div><div class="stat"><b class="' + (b.bal > 0 ? 'neg' : '') + '">' + fmt(b.bal) + '</b><span>له</span></div></div>' +
      '<div class="row3"><button class="btn pri" data-tx="pay">💵 قبض</button><button class="btn ghost" data-tx="adv">سلفة</button><button class="btn ghost" data-tx="bonus">مكافأة</button></div>' +
      '<div class="list">' + rows.map(r => '<div class="card prow"><div><b class="' + (r.plus ? 'pos' : 'neg') + '">' + (r.plus ? '+' : '-') + fmt(r.v) + '</b><small>' + fdate(r.date) + ' — ' + r.t + (r.note ? ' — ' + esc(r.note) : '') + '</small></div>' + (r.id ? '<button class="ib sm" data-tdel="' + r.id + '">🗑️</button>' : '') + '</div>').join('') + '</div>', { back: '/workers', action: '✏️', onAction: () => workerForm(w) });
    on('[data-tx]', 'click', (e, el) => {
      const type = el.dataset.tx; const nm = { pay: 'قبض', adv: 'سلفة', bonus: 'مكافأة' }[type];
      form(nm + ' — ' + w.name, [{ k: 'amount', label: 'المبلغ', type: 'num', req: true, value: type === 'pay' && b.bal > 0 ? b.bal : '' }, { k: 'date', label: 'التاريخ', type: 'date', value: today() }, { k: 'note', label: 'ملاحظة' }], v => {
        if (!(v.amount > 0)) return 'اكتب المبلغ'; const tid = uid();
        db.workerTx.push({ id: tid, w: id, type, amount: v.amount, date: v.date || today(), note: v.note });
        if (type !== 'bonus') addCash({ type: 'out', amount: v.amount, date: v.date || today(), cat: 'يوميات', note: nm + ' ' + w.name, wtx: tid });
        save(); closeModal(); routes.worker(id); return false;
      });
    });
    on('[data-tdel]', 'click', (e, el) => confirmBox('حذف الحركة؟', () => { const t = el.dataset.tdel; db.workerTx = db.workerTx.filter(x => x.id !== t); db.cash = db.cash.filter(x => x.wtx !== t); save(); routes.worker(id); }));
  };

  // ----- cash -----
  let cashMonth = today().slice(0, 7);
  const CATS_OUT = ['خامات', 'يوميات', 'إيجار', 'كهرباء ومياه', 'نقل', 'عدة وصيانة', 'أكل وشرب', 'أخرى'], CATS_IN = ['دفعة عميل', 'بيع خردة/بواقي', 'أخرى'];
  routes.cash = function () {
    const list = db.cash.filter(c => (c.date || '').startsWith(cashMonth)).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    let inc = 0, out = 0; const byCat = {}; list.forEach(c => { if (c.type === 'in') inc += toNum(c.amount); else { out += toNum(c.amount); byCat[c.cat] = (byCat[c.cat] || 0) + toNum(c.amount); } });
    page('الخزنة', '<label class="field"><span>الشهر</span><input type="month" data-m value="' + cashMonth + '"></label>' +
      '<div class="stats"><div class="stat"><b class="pos">' + fmt(inc) + '</b><span>داخل</span></div><div class="stat"><b class="neg">' + fmt(out) + '</b><span>خارج</span></div><div class="stat"><b class="' + (inc - out < 0 ? 'neg' : '') + '">' + fmt(inc - out) + '</b><span>الصافي</span></div></div>' +
      (Object.keys(byCat).length ? '<div class="card"><div class="ch"><b>المصروفات حسب البند</b></div>' + Object.keys(byCat).sort((a, b) => byCat[b] - byCat[a]).map(k => '<div class="cbar"><span>' + esc(k) + '</span><div><i style="width:' + Math.round(byCat[k] / out * 100) + '%"></i></div><b>' + fmt(byCat[k]) + '</b></div>').join('') + '</div>' : '') +
      '<div class="row2"><button class="btn pri" data-add="in">➕ داخل</button><button class="btn danger" data-add="out">➖ مصروف</button></div>' +
      '<div class="list">' + (list.length ? list.map(c => '<div class="card prow"><div><b class="' + (c.type === 'in' ? 'pos' : 'neg') + '">' + (c.type === 'in' ? '+' : '-') + fmt(c.amount) + '</b><small>' + fdate(c.date) + ' • ' + esc(c.cat || '') + (c.note ? ' — ' + esc(c.note) : '') + '</small></div>' + (c.jobId || c.wtx ? '<span class="lock" title="مرتبطة بشغلانة/عامل">🔗</span>' : '<button class="ib sm" data-cdel="' + c.id + '">🗑️</button>') + '</div>').join('') : '<div class="empty">مفيش حركات في الشهر ده</div>') + '</div>');
    on('[data-m]', 'change', (e, el) => { cashMonth = el.value || today().slice(0, 7); routes.cash(); });
    on('[data-add]', 'click', (e, el) => { const t = el.dataset.add; form(t === 'in' ? 'فلوس داخلة' : 'مصروف', [{ k: 'amount', label: 'المبلغ', type: 'num', req: true }, { k: 'cat', label: 'البند', type: 'select', options: (t === 'in' ? CATS_IN : CATS_OUT).map(x => ({ v: x, t: x })) }, { k: 'date', label: 'التاريخ', type: 'date', value: today() }, { k: 'note', label: 'ملاحظة' }], v => { if (!(v.amount > 0)) return 'اكتب المبلغ'; addCash({ type: t, amount: v.amount, cat: v.cat, date: v.date || today(), note: v.note }); save(); closeModal(); routes.cash(); return false; }); });
    on('[data-cdel]', 'click', (e, el) => confirmBox('حذف الحركة؟', () => { db.cash = db.cash.filter(x => x.id !== el.dataset.cdel); save(); routes.cash(); }));
  };

  // ----- templates -----
  let draft = null;
  routes.templates = function () {
    const ts = Object.values(db.templates);
    page('قوالب الشغل', '<p class="hint">القالب بيحوّل المقاس (العرض والارتفاع) لقطع جاهزة للقص. عدّل الخصومات عشان تطابق القطاع أو الشغل بتاعك.</p>' +
      
      (ts.length ? '<div class="list">' + ts.map(t => '<a class="card crow2" href="#/tpl/' + t.id + '"><div><b>' + esc((t.icon || '') + ' ' + t.name) + '</b><small>' + (t.parts || []).length + ' قطعة • ' + (t.accs || []).length + ' إكسسوار</small></div><span>✏️</span></a>').join('') + '</div>' : '<div class="empty">مفيش قوالب لسه</div>') +
      '<button class="btn pri big" data-new>➕ قالب جديد</button>', { back: '/more' });
    on('[data-new]', 'click', () => { draft = { id: uid(), name: 'قالب جديد', ind: db.spec.id, src: 'user', icon: '▫️', inputs: [{ k: 'W', label: 'العرض', def: 100 }, { k: 'H', label: 'الارتفاع', def: 100 }], derived: [], parts: [], accs: [], labor: '0', _new: true }; go('/tpl/' + draft.id); });
  };
  routes.tpl = function (id) {
    if (!draft || draft.id !== id) { if (!db.templates[id]) return go('/templates'); draft = JSON.parse(JSON.stringify(db.templates[id])); }
    const t = draft; const mo = matOptions(); const optHtml = (v, list) => list.map(o => '<option value="' + esc(o.v) + '"' + (o.v === v ? ' selected' : '') + '>' + esc(o.t) + '</option>').join('');
    const inp = (path, v, cls, ph) => '<input data-p="' + path + '" value="' + esc(v) + '" class="' + (cls || '') + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '>';
    const vars = E.buildVars(t, {});
    let h = '<div class="card"><div class="fgrid"><label class="field"><span>اسم القالب</span>' + inp('name', t.name) + '</label><label class="field"><span>أيقونة (إيموجي)</span>' + inp('icon', t.icon) + '</label></div></div>';
    h += '<div class="card"><div class="ch"><b>المدخلات</b><small>اللي بيكتبها الصنايعي</small></div>' + t.inputs.map((x, i) => '<div class="trow">' + inp('inputs.' + i + '.k', x.k, 'k') + inp('inputs.' + i + '.label', x.label, '', 'الاسم') + inp('inputs.' + i + '.def', x.def, 'n', 'افتراضي') + '<button class="ib sm" data-del="inputs.' + i + '">✕</button></div>').join('') + '<button class="btn sm ghost" data-addl="inputs">➕ مدخل</button></div>';
    h += '<div class="card"><div class="ch"><b>متغيرات محسوبة</b><small>مثال SW = (W-5)/2+3</small></div>' + t.derived.map((x, i) => '<div class="trow">' + inp('derived.' + i + '.k', x.k, 'k') + '<span>=</span>' + inp('derived.' + i + '.f', x.f, 'f') + '<button class="ib sm" data-del="derived.' + i + '">✕</button></div>').join('') + '<button class="btn sm ghost" data-addl="derived">➕ متغير</button></div>';
    h += '<div class="card"><div class="ch"><b>القطع</b><small>عود: الطول • لوح: عرض×طول</small></div>' + t.parts.map((p, i) => { const m = db.materials[p.mat] || {}; return '<div class="tpart"><div class="trow">' + inp('parts.' + i + '.name', p.name, '', 'اسم القطعة') + '<button class="ib sm" data-del="parts.' + i + '">✕</button></div><div class="trow"><select data-p="parts.' + i + '.mat">' + optHtml(p.mat, mo) + '</select></div><div class="trow"><label>العدد' + inp('parts.' + i + '.qty', p.qty, 'f') + '</label>' + (m.kind === 'sheet' ? '<label>عرض' + inp('parts.' + i + '.w', p.w, 'f') + '</label><label>طول' + inp('parts.' + i + '.h', p.h, 'f') + '</label>' : '<label>الطول' + inp('parts.' + i + '.len', p.len, 'f') + '</label><label>الزاوية' + inp('parts.' + i + '.angle', p.angle || '', 'n', '45°') + '</label>') + '</div></div>'; }).join('') + '<button class="btn sm ghost" data-addl="parts">➕ قطعة</button></div>';
    h += '<div class="card"><div class="ch"><b>الإكسسوارات</b></div>' + t.accs.map((a, i) => '<div class="trow"><select data-p="accs.' + i + '.mat">' + optHtml(a.mat, matOptions(['acc'])) + '</select>' + inp('accs.' + i + '.qty', a.qty, 'f', 'الكمية') + '<button class="ib sm" data-del="accs.' + i + '">✕</button></div>').join('') + '<button class="btn sm ghost" data-addl="accs">➕ إكسسوار</button></div>';
    h += '<div class="card"><label class="field"><span>المصنعية (معادلة)</span>' + inp('labor', t.labor, 'f') + '<small>A = المساحة م² • P = المحيط م • مثال: A*150</small></label></div>';
    h += '<div class="card help"><b>المتاح في المعادلات:</b> ' + Object.keys(vars).map(k => k + '=' + fmt(vars[k])).join('، ') + '<br>دوال: ceil floor round min max if(شرط،أ،ب)</div><div id="tpv"></div>';
    h += '<div class="row2"><button class="btn pri big" data-save>💾 حفظ القالب</button>' + (t._new ? '' : '<button class="btn ghost" data-dup>⧉ نسخة</button>') + '</div>' + (t._new ? '' : '<button class="btn danger ghost" data-tdel>🗑️ حذف القالب</button>');
    page(t._new ? 'قالب جديد' : 'تعديل قالب', h, { back: '/templates' });
    const setP = (path, v) => { const ps = path.split('.'); let o = t; for (let i = 0; i < ps.length - 1; i++) o = o[ps[i]]; o[ps[ps.length - 1]] = v; };
    const preview = () => { const ex = E.expandItem(t, { vals: {}, qty: 1 }, db.materials); $('#tpv').innerHTML = '<div class="card ' + (ex.errors.length ? 'warnc' : '') + '"><div class="ch"><b>تجربة بالقيم الافتراضية</b></div>' + (ex.errors.length ? '<div class="neg">' + ex.errors.map(esc).join('<br>') + '</div>' : '') + ex.pieces.map(p => esc(p.name) + ': <b>' + (p.len !== undefined ? fmt(p.len) : sz(p.w, p.h)) + '</b> ×' + p.qty).join(' • ') + '<br><small>مصنعية: ' + fmt(ex.labor) + '</small></div>'; };
    on('[data-p]', 'input', (e, el) => { let v = el.value; if (/\.def$/.test(el.dataset.p)) v = toNum(v); if (/\.k$/.test(el.dataset.p)) { v = v.replace(/[^A-Za-z0-9_]/g, '').toUpperCase(); } setP(el.dataset.p, v); preview(); });
    on('select[data-p]', 'change', (e, el) => { setP(el.dataset.p, el.value); routes.tpl(id); });
    on('[data-del]', 'click', (e, el) => { const [a, i] = el.dataset.del.split('.'); t[a].splice(+i, 1); routes.tpl(id); });
    on('[data-addl]', 'click', (e, el) => { const a = el.dataset.addl; if (a === 'inputs') t.inputs.push({ k: 'X' + t.inputs.length, label: '', def: 0 }); if (a === 'derived') t.derived.push({ k: 'V' + t.derived.length, f: '0' }); if (a === 'parts') t.parts.push({ name: 'قطعة', mat: (mo[0] || {}).v, qty: '1', len: 'W', w: 'W', h: 'H' }); if (a === 'accs') { const ao = matOptions(['acc']); t.accs.push({ mat: (ao[0] || {}).v, qty: '1' }); } routes.tpl(id); });
    on('[data-save]', 'click', () => { const ex = E.expandItem(t, { vals: {}, qty: 1 }, db.materials); if (ex.errors.length) return toast('صلّح الأخطاء الأول'); if (!t.name.trim()) return toast('اكتب اسم القالب'); delete t._new; t.src = 'user'; db.templates[t.id] = JSON.parse(JSON.stringify(t)); save(); draft = null; toast('اتحفظ القالب'); go('/templates'); });
    on('[data-dup]', 'click', () => { const c = JSON.parse(JSON.stringify(t)); c.id = uid(); c.name += ' (نسخة)'; c._new = true; c.src = 'user'; draft = c; go('/tpl/' + c.id); });
    on('[data-tdel]', 'click', () => { if (Object.values(db.jobs).some(j => j.items.some(i => i.tplId === t.id))) return toast('القالب مستخدم في أوامر شغل'); confirmBox('حذف القالب؟', () => { delete db.templates[t.id]; draft = null; save(); go('/templates'); }); });
    preview();
  };

  // ----- welcome / onboarding -----
  const onb = { step: 0, name: '', shop: '', phone: '', city: '', spec: '' };
  routes.welcome = function () {
    const C = cfg();
    let h = '';
    if (onb.step === 0) {
      h = '<div class="wel"><div class="wlogo">' + logoSvg(96) + '</div><h1>' + esc(C.welcomeTitle) + '</h1><p>' + esc(C.welcomeText) + '</p>' +
        '<ul class="wfeat"><li>📏 ارفع المقاسات والبرنامج يطلّع القطع</li><li>✂️ أحسن طريقة تقطيع بأقل هالك</li><li>📄 عرض سعر جاهز للعميل</li><li>💰 تابع شغلك وفلوسك وعمالك</li></ul>' +
        '<button class="btn pri big" data-next>يلا نبدأ</button></div>';
    } else if (onb.step === 1) {
      h = '<div class="wstep"><div class="dots"><i class="on"></i><i></i></div><h2>بياناتك</h2><p class="hint">البيانات دي بتظهر في عروض الأسعار بتاعتك.</p>' +
        [['name', 'اسمك', 'text', 'مثال: محمد أحمد'], ['shop', 'اسم الورشة / المحل', 'text', 'مثال: ورشة الأمانة'], ['phone', 'رقم الموبايل', 'tel', '01xxxxxxxxx'], ['city', 'المحافظة / المدينة', 'text', 'مثال: الجيزة']]
          .map(f => '<label class="field"><span>' + f[1] + (f[0] !== 'city' ? ' *' : '') + '</span><input id="o_' + f[0] + '" type="' + f[2] + '" placeholder="' + f[3] + '" value="' + esc(onb[f[0]]) + '"></label>').join('') +
        '<div class="ferr" id="oerr"></div><div class="row2"><button class="btn pri big" data-next>التالي</button><button class="btn ghost" data-prev>رجوع</button></div></div>';
    } else {
      const specs = cat().specialties.filter(x => x.active !== false);
      h = '<div class="wstep"><div class="dots"><i class="on"></i><i class="on"></i></div><h2>اختار تخصصك</h2><p class="hint">البرنامج هيتجهّز بالقوالب والخامات بتاعة تخصصك.</p>' +
        (specs.length ? '<div class="sgrid">' + specs.map(x => '<button class="scard' + (onb.spec === x.id ? ' on' : '') + '" data-spec="' + esc(x.id) + '" style="--c:' + esc(x.color || '#1d3557') + '"><i>' + esc(x.icon || '🧰') + '</i><b>' + esc(x.name) + '</b>' + (x.desc ? '<small>' + esc(x.desc) + '</small>' : '<small>' + (x.templates || []).length + ' قالب جاهز</small>') + '</button>').join('') + '</div>' : '<div class="empty">مفيش تخصصات متاحة دلوقتي</div>') +
        '<div class="ferr" id="oerr"></div><div class="row2"><button class="btn pri big" data-done>ابدأ الشغل</button><button class="btn ghost" data-prev>رجوع</button></div></div>';
    }
    app().innerHTML = '<main class="page onbp">' + h + '</main>';
    const grab = () => ['name', 'shop', 'phone', 'city'].forEach(k => { const el = $('#o_' + k); if (el) onb[k] = el.value.trim(); });
    on('[data-prev]', 'click', () => { grab(); onb.step--; routes.welcome(); });
    on('[data-next]', 'click', () => {
      grab();
      if (onb.step === 1) {
        if (!onb.name) return ($('#oerr').textContent = 'اكتب اسمك');
        if (!onb.shop) return ($('#oerr').textContent = 'اكتب اسم الورشة');
        if (String(onb.phone).replace(/[^0-9٠-٩]/g, '').length < 8) return ($('#oerr').textContent = 'اكتب رقم موبايل صحيح');
      }
      onb.step++; routes.welcome();
    });
    on('[data-spec]', 'click', (e, el) => { onb.spec = el.dataset.spec; app().querySelectorAll('.scard').forEach(b => b.classList.toggle('on', b === el)); });
    on('[data-done]', 'click', () => {
      const spec = specOf(onb.spec); if (!spec) return ($('#oerr').textContent = 'اختار تخصصك');
      applySpec(spec);
      db.profile = { name: onb.name, shop: onb.shop, phone: onb.phone, city: onb.city, joined: today() };
      Object.assign(db.settings, { shopName: onb.shop, shopPhone: onb.phone, shopAddress: onb.city });
      save(); lic(); go('/home'); toast('أهلاً بيك يا ' + onb.name.split(' ')[0] + ' 👋');
    });
  };

  // ----- more / settings / license -----
  routes.more = function () {
    const items = [['/customers', '👥', 'العملاء'], ['/workers', '👷', 'العمال واليومية'], ['/cash', '💰', 'الخزنة'], ['/templates', '🧩', 'قوالب الشغل'], ['/settings', '⚙️', 'الإعدادات والنسخ الاحتياطي'], ['/license', '🔑', 'الترخيص']];
    page('المزيد', '<div class="list">' + items.map(i => '<a class="card crow2" href="#' + i[0] + '"><div><b>' + i[1] + ' ' + i[2] + '</b></div><span>‹</span></a>').join('') + '</div><p class="ver">الأسطى ' + APP_VERSION + ' — Nibrix</p>');
  };
  routes.settings = function () {
    const S = db.settings; const st = licStatus();
    page('الإعدادات', '<div class="card"><div class="ch"><b>بيانات الورشة</b><small>بتظهر في عرض السعر</small></div><div class="fgrid">' +
      '<label class="field"><span>اسمك</span><input data-pf="name" value="' + esc(db.profile.name) + '"></label>' +
      [['shopName', 'اسم الورشة'], ['shopPhone', 'التليفون'], ['shopAddress', 'العنوان'], ['currency', 'العملة']].map(f => '<label class="field' + (f[0] === 'currency' ? ' half' : '') + '"><span>' + f[1] + '</span><input data-s="' + f[0] + '" value="' + esc(S[f[0]]) + '"></label>').join('') + '</div></div>' +
      '<div class="card"><div class="ch"><b>التقطيع والتسعير</b></div><div class="fgrid">' +
      [['kerfMm', 'سُمك السلاح (مم)'], ['minRemnant', 'أقل باقي يتشال (سم)'], ['wasteAllowPct', 'نسبة هالك للتسعير بالمتر %'], ['defaultProfit', 'نسبة الربح الافتراضية %']].map(f => '<label class="field half"><span>' + f[1] + '</span><input inputmode="decimal" data-s="' + f[0] + '" data-num value="' + esc(S[f[0]]) + '"></label>').join('') +
      '<label class="field"><span>ملاحظة عرض السعر</span><textarea data-s="quoteNote" rows="2">' + esc(S.quoteNote) + '</textarea></label></div></div>' +
      '<div class="card"><div class="ch"><b>النسخ الاحتياطي</b><small>البيانات محفوظة على الموبايل ده بس</small></div><p class="hint">اعمل نسخة كل أسبوع وابعتها لنفسك على واتساب أو درايف. لو الموبايل ضاع أو اتمسح، النسخة دي هي اللي هترجّع شغلك.</p><div class="row2"><button class="btn pri" data-exp>⬇️ حفظ نسخة</button><button class="btn ghost" data-imp>⬆️ استرجاع نسخة</button></div><input type="file" accept=".json,application/json" id="impf" hidden>' + (S.lastBackup ? '<small>آخر نسخة: ' + fdate(S.lastBackup) + '</small>' : '') + '</div>' +
      '<div class="card"><div class="ch"><b>التخصص</b></div><p class="spec1">' + esc(db.spec.icon || '') + ' <b>' + esc(db.spec.name) + '</b></p>' + (cfg().allowSpecChange ? '<button class="btn ghost" data-chspec>🔁 تغيير التخصص</button>' : '') + '</div>' +
      '<div class="card"><div class="ch"><b>أدوات</b></div><button class="btn ghost" data-restore>🧩 رجّع قوالب وخامات التخصص الأصلية</button><button class="btn danger ghost" data-reset>⚠️ مسح كل البيانات</button></div>' +
      '<div class="card"><div class="ch"><b>الترخيص</b></div><p>' + (st.licensed ? (st.life ? '✅ مفعّل مدى الحياة' : '✅ مفعّل حتى ' + st.expDate.toLocaleDateString('ar-EG')) : st.trial ? '⏳ فترة تجربة — باقي ' + st.daysLeft + ' يوم' : '⛔ غير مفعّل') + '</p><a class="btn ghost" href="#/license">🔑 صفحة التفعيل</a></div>' +
      '<p class="ver">الأسطى ' + APP_VERSION + ' — Nibrix | nibrix.github.io</p>', { back: st.ok ? '/home' : '/license' });
    on('[data-s]', 'change', (e, el) => { S[el.dataset.s] = el.dataset.num !== undefined ? toNum(el.value) : el.value; save(); toast('اتحفظ'); });
    on('[data-exp]', 'click', exportBackup);
    on('[data-imp]', 'click', () => $('#impf').click());
    $('#impf').onchange = e => importBackup(e.target.files[0]);
    on('[data-pf]', 'change', (e, el) => { db.profile[el.dataset.pf] = el.value.trim(); save(); toast('اتحفظ'); });
    on('[data-restore]', 'click', () => {
      const spec = specOf(db.spec.id); if (!spec) return toast('التخصص ده مش موجود حالياً');
      confirmBox('القوالب الأصلية للتخصص هترجع زي ما هي (أي تعديل عملته على قالب أصلي هيتلغي، والقوالب اللي إنت عاملها هتفضل). تكمل؟', () => {
        let n = 0; (spec.templates || []).forEach(t => { db.templates[t.id] = Object.assign(JSON.parse(JSON.stringify(t)), { src: 'cat', ind: spec.id }); n++; });
        (spec.materials || []).forEach(m => { if (!db.materials[m.id]) { db.materials[m.id] = Object.assign({ stock: 0 }, JSON.parse(JSON.stringify(m)), { src: 'cat' }); n++; } });
        save(); toast('اترجع ' + n);
      }, 'رجّع');
    });
    on('[data-chspec]', 'click', () => {
      const specs = cat().specialties.filter(x => x.active !== false && x.id !== db.spec.id);
      modal('<h3>تغيير التخصص</h3><p class="hint">شغلك القديم وعملاءك وحساباتك هيفضلوا زي ما هما. القوالب والخامات هتتغير للتخصص الجديد.</p><div class="sgrid">' + specs.map(x => '<button class="scard" data-ns="' + esc(x.id) + '" style="--c:' + esc(x.color || '#1d3557') + '"><i>' + esc(x.icon || '🧰') + '</i><b>' + esc(x.name) + '</b></button>').join('') + '</div><div class="mbtns"><button class="btn ghost" data-c>إلغاء</button></div>', w => {
        w.querySelector('[data-c]').onclick = closeModal;
        w.querySelectorAll('[data-ns]').forEach(b => { b.onclick = () => { const sp = specOf(b.dataset.ns); confirmBox('تحويل البرنامج لتخصص ' + sp.name + '؟', () => { applySpec(sp); save(); toast('بقيت على تخصص ' + sp.name); go('/home'); }, 'حوّل'); }; });
      });
    });
    on('[data-reset]', 'click', () => confirmBox('هيتمسح كل الشغل والعملاء والمخزن والخزنة من الموبايل ده. اعمل نسخة احتياطية الأول! متأكد؟', () => confirmBox('آخر تأكيد: مسح نهائي؟', () => { db = D.freshDB(null, null); save(); go('/welcome'); }, 'امسح'), 'امسح'));
  };
  function exportBackup() {
    db.settings.lastBackup = today(); save();
    const data = JSON.stringify({ app: 'osta', version: APP_VERSION, date: new Date().toISOString(), db }, null, 0);
    const name = 'osta-backup-' + today() + '.json';
    const blob = new Blob([data], { type: 'application/json' });
    const file = typeof File !== 'undefined' ? new File([blob], name, { type: 'application/json' }) : null;
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], title: 'نسخة الأسطى' }).catch(() => dl()); } else dl();
    function dl() { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast('اتحفظت في التنزيلات'); }
  }
  function importBackup(f) {
    if (!f) return; const r = new FileReader();
    r.onload = () => {
      try { const o = JSON.parse(r.result); if (o.app !== 'osta' || !o.db || !o.db.materials) throw 0; confirmBox('استرجاع النسخة بتاريخ ' + String(o.date || '').slice(0, 10) + '؟ البيانات الحالية هتتبدل بيها.', () => { db = o.db; save(); load(); toast('اترجعت النسخة'); go('/home'); }, 'استرجاع'); }
      catch (e) { toast('الملف ده مش نسخة من الأسطى'); }
    };
    r.readAsText(f);
  }
  routes.license = function () {
    const st = licStatus(); const l = st.l;
    let msg = st.clock ? '⚠️ تاريخ الموبايل راجع لورا. ظبط التاريخ والوقت وافتح تاني.' : st.licensed ? (st.life ? '✅ البرنامج مفعّل مدى الحياة' : '✅ مفعّل حتى ' + st.expDate.toLocaleDateString('ar-EG') + ' (باقي ' + st.daysLeft + ' يوم)') : st.expiredKey ? '⛔ الترخيص انتهى. ابعت الكود للتجديد.' : st.trial && st.ok ? '⏳ فترة التجربة المجانية: باقي ' + st.daysLeft + ' يوم' : '⛔ فترة التجربة خلصت. فعّل البرنامج عشان تكمل — بياناتك محفوظة ومش هتضيع.';
    page('تفعيل الأسطى', '<div class="card lic"><div class="licm">' + msg + '</div><div class="dev"><span>كود الجهاز</span><b id="devc">' + esc(l.device) + '</b><button class="btn sm ghost" data-copy>📋 نسخ</button></div>' +
      '<p class="hint">ابعت كود الجهاز لـ Nibrix على واتساب، وهيوصلك مفتاح التفعيل.</p><a class="btn wa" target="_blank" rel="noopener" data-wa href="#">💬 اطلب التفعيل على واتساب</a>' +
      '<label class="field"><span>مفتاح التفعيل</span><input id="lkey" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX" autocapitalize="characters" dir="ltr" value=""></label><div class="ferr" id="lerr"></div><button class="btn pri big" data-act>🔓 تفعيل</button></div>' +
      (!st.ok ? '<div class="card"><div class="ch"><b>بياناتك في أمان</b></div><p class="hint">تقدر تحفظ نسخة احتياطية من شغلك حتى لو البرنامج مش مفعّل.</p><a class="btn ghost" href="#/settings">⬇️ الإعدادات والنسخ الاحتياطي</a></div>' : ''), st.ok ? { back: '/home' } : {});
    const P = db.profile || {};
    $('[data-wa]').href = 'https://wa.me/' + cfg().whatsapp + '?text=' + encodeURIComponent('عايز أفعّل برنامج الأسطى\nكود الجهاز: ' + l.device + '\nالاسم: ' + (P.name || '') + '\nالورشة: ' + (P.shop || '') + '\nالموبايل: ' + (P.phone || '') + '\nالمحافظة: ' + (P.city || '') + '\nالتخصص: ' + ((db.spec || {}).name || ''));
    on('[data-copy]', 'click', () => { (navigator.clipboard ? navigator.clipboard.writeText(l.device) : Promise.reject()).then(() => toast('اتنسخ'), () => toast(l.device)); });
    on('[data-act]', 'click', () => {
      const k = $('#lkey').value; const r = E.checkKey(l.device, k);
      if (!r.ok) { $('#lerr').textContent = r.msg; return; }
      if (r.expired) { $('#lerr').textContent = 'المفتاح ده منتهي'; return; }
      l.key = k.toUpperCase().trim(); localStorage.setItem(LIC_KEY, JSON.stringify(l)); toast('تم التفعيل ✅'); go('/home');
    });
  };

  // ---------- boot ----------
  function boot() {
    load();
    document.body.insertAdjacentHTML('beforeend', '<nav class="nav"><a href="#/home" data-n="home"><i>🏠</i>الرئيسية</a><a href="#/jobs" data-n="jobs"><i>📋</i>الشغل</a><a href="#/calc" data-n="calc"><i>📐</i>الحاسبة</a><a href="#/stock" data-n="stock"><i>📦</i>المخزن</a><a href="#/more" data-n="more"><i>☰</i>المزيد</a></nav>');
    window.addEventListener('hashchange', render);
    render();
    fetchCat().then(c => { if (!c) return; if (syncCatalog()) { toast('🔄 اتحدثت قوالب تخصصك'); render(); } else if (!onboarded() && onb.step !== 1) render(); });
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      navigator.serviceWorker.register('sw.js').then(reg => {
        reg.addEventListener('updatefound', () => { const nw = reg.installing; nw && nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) showUpdate(nw); }); });
        if (reg.waiting && navigator.serviceWorker.controller) showUpdate(reg.waiting);
      }).catch(() => {});
      let reloaded = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
    }
    const S = db.settings; const last = S.lastBackup ? (Date.now() - new Date(S.lastBackup).getTime()) / 86400000 : 999;
    if (Object.keys(db.jobs).length >= 3 && last > 7 && !sessionStorage.getItem('bk_nag')) { sessionStorage.setItem('bk_nag', 1); setTimeout(() => toast('💾 فاكر النسخة الاحتياطية؟ من الإعدادات'), 1500); }
  }
  function showUpdate(w) {
    const b = document.createElement('button'); b.className = 'upd'; b.textContent = '🔄 في تحديث جديد — اضغط للتحديث';
    b.onclick = () => { w.postMessage('skip'); b.remove(); }; document.body.appendChild(b);
  }
  boot();
})();
