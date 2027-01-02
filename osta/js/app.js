/*! © 2026 Nibrix (nibrix.net) — الأسطى | Osta. All rights reserved. Unauthorized copying, modification, redistribution or reverse-engineering is prohibited. */
/* Osta (الأسطى) - workshop app by Nibrix */
(function () {
  'use strict';
  const E = window.Engine, D = window.OstaData;
  // ---------- labour price per unit set by the craftsman ----------
  // a template's labour formula ends with «× price» (W/100*600 = price per metre run, A*170 = price per m²).
  // The craftsman only types his own price; the formula itself stays hidden and keeps its proportions.
  const LR_GROUPS = [
    ['kb', 'وحدات المطبخ السفلي', 'م.ط', 'kb_2d'], ['kw', 'وحدات المطبخ العلوي', 'م.ط', 'kw_2d'], ['kt', 'دواليب المطبخ', 'م.ط', 'kt_2d'], ['kp', 'جنب ثابت وفلر ورفوف', 'م.ط', 'kb_side'],
    ['w_slide', 'شبابيك جرار', 'م²', 'smx_slide'], ['w_hinged', 'شبابيك مفصلي', 'م²', 'smx_hinged'], ['w_door', 'أبواب', 'م²', 'smx_door'], ['w_tilt', 'قلاب وشفاط', 'م²', 'smx_tilt'],
    ['w_shutter', 'شيش حصيرة', 'م²', 'smx_shutter'], ['w_cwall', 'كرتن وول', 'م²', 'smx_cwall'], ['w_apergola', 'برجولات ألومنيوم', 'م²', 'smx_pergola'], ['w_ascreen', 'سواتر ألومنيوم', 'م²', 'smx_screen'],
    ['w_arail', 'درابزين ألوميتال', 'م.ط', 'smx_rail'], ['w_apart', 'قواطيع مكاتب ألوميتال', 'م²', 'smx_part'], ['w_shower', 'كابينة شاور', 'م²', 'smx_shower'], ['w_fixed', 'ثابت وواجهات', 'م²', 'smx_fixed'],
    ['pkb', 'مطبخ PVC — سفلي', 'م.ط', 'pkb_2d'], ['pkw', 'مطبخ PVC — علوي', 'م.ط', 'pkw_2d'], ['pkt', 'مطبخ PVC — دواليب', 'م.ط', 'pkt_2d'], ['pkp', 'مطبخ PVC — جنب ثابت ورفوف', 'م.ط', 'pkb_side'],
    ['wkb', 'مطبخ خشب — سفلي', 'م.ط', 'wkb_2d'], ['wkw', 'مطبخ خشب — علوي', 'م.ط', 'wkw_2d'], ['wkt', 'مطبخ خشب — دواليب', 'م.ط', 'wkt_2d'], ['wkp', 'مطبخ خشب — جنب ثابت ورفوف', 'م.ط', 'wkb_side'],
    ['i_door', 'حدادة — أبواب', 'م²', 'is_door'], ['i_gate', 'حدادة — بوابات', 'م²', 'is_gate'], ['i_guard', 'حدادة — حمايات', 'م²', 'is_guard'], ['i_rail', 'حدادة — درابزين', 'م.ط', 'is_rail'],
    ['i_fence', 'حدادة — أسوار', 'م.ط', 'is_fence'], ['i_carport', 'حدادة — مظلات', 'م²', 'is_carport'], ['i_shed', 'حدادة — هناجر', 'م²', 'is_shed'],
    ['d_wardrobe', 'نجارة — دواليب (وش)', 'م²', 'wblum_ward'], ['d_wdoor', 'نجارة — أبواب', 'باب', 'wf_door'], ['d_clad', 'نجارة — تجاليد', 'م²', 'wf_clad'],
    ['g_gdoor', 'زجاج — أبواب سيكوريت', 'م²', 'gdorma_door'], ['g_gfront', 'زجاج — واجهات', 'م²', 'gdorma_front'], ['g_gpart', 'زجاج — فواصل مكاتب', 'م²', 'gdorma_part'], ['g_grail', 'زجاج — درابزين', 'م.ط', 'gdorma_rail'],
    ['g_shower', 'زجاج — كبائن شاور', 'م²', 'gdorma_shfd'], ['g_mirror', 'زجاج — مرايات', 'م²', 'gm_mirror'], ['g_groof', 'زجاج — أسقف وسكاي لايت', 'م²', 'gp_sky'], ['g_gshelf', 'زجاج — نيش وأرفف', 'م²', 'gn_niche'], ['g_gsheet', 'زجاج — ألواح عادية', 'م²', 'gp_pane'],
    ['p_hinged', 'PVC — شبابيك مفصلي', 'م²', 'pv_case'], ['p_fold', 'PVC — أكورديون', 'م²', 'pv_fold'], ['p_shutter', 'PVC — شيش حصيرة', 'م²', 'pv_shutter'], ['p_slide', 'PVC — شبابيك جرار', 'م²', 'pv_slide'], ['p_tilt', 'PVC — قلاب', 'م²', 'pv_tilt'], ['p_door', 'PVC — أبواب', 'م²', 'pv_door'], ['p_fixed', 'PVC — ثابت', 'م²', 'pv_fixed']];
  const lrSplit = f => { const m = String(f || '').replace(/\s+/g, '').match(/^(.+)\*(\d+(?:\.\d+)?)$/); return m ? { u: m[1], n: Number(m[2]) } : null; };
  function lrKey(t) {
    const sm = t && t.smart; if (!sm) return '';
    if (sm.type === 'kitchen') { const k = sm.k || {}; if (k.shape === 'appl') return ''; const px = k.board ? (t.ind === 'wood' || /^w/.test(t.id || '') ? 'w' : 'p') : ''; if (['panel', 'filler', 'shelf'].includes(k.shape)) return px + 'kp'; return px + ({ base: 'kb', wall: 'kw', tall: 'kt' }[k.cat] || ''); }
    if (isIronT(t)) { const ik = 'i_' + String(t.id).replace(/^is_/, ''); return LR_GROUPS.some(g => g[0] === ik) ? ik : ''; }
    const pre = isWoodT(t) ? 'd_' : isGlassT(t) ? 'g_' : (t.ind === 'pvc' || /^pv/.test(t.id || '')) ? 'p_' : 'w_'; return LR_GROUPS.some(g => g[0] === pre + sm.type) ? pre + sm.type : '';
  }
  function lrDefault(key) {
    const g = LR_GROUPS.find(x => x[0] === key); if (!g) return 0; let t = db && db.templates && db.templates[g[3]];
    if (!t && db && db.templates) t = Object.values(db.templates).find(x => lrKey(x) === key && lrSplit(x.labor));
    const sp = t && lrSplit(t.labor); return sp ? sp.n : 0;
  }
  function lrApply(t) {
    if (!t || !db || !db.settings) return t; const r = db.settings.laborRates || {}; const key = lrKey(t); const mine = toNum(r[key]);
    if (!key || !(mine > 0)) return t; const sp = lrSplit(t.labor); if (!sp) return t;
    const def = /^[pw]?k/.test(key) ? lrDefault(key) : 0; const nr = def > 0 ? sp.n * mine / def : mine; // kitchens keep their size multipliers (e.g. ×1.1 for split units)
    return Object.assign({}, t, { labor: '(' + sp.u + ')*' + (Math.round(nr * 100) / 100) });
  }
  E.setTplHook(lrApply);
  const APP_VERSION = '2.31.0';
  const DB_KEY = 'osta_db', LIC_KEY = 'osta_lic', CAT_KEY = 'osta_cat';
  // Google Play build (Trusted Web Activity): free with ads, no key / outside payment inside the app (Play payments policy)
  // تطبيق الأندرويد الأصلي (OstaAndroid): نفس نسخة جوجل بلاي، بس الإعلانات AdMob والدفع من جوه التطبيق
  const NATIVE = !!(window.OstaNative && window.OstaApp);
  const PLAY = (() => { try { if (NATIVE || /[?&]src=(play|app)\b/.test(location.search) || String(document.referrer).indexOf('android-app://') === 0) localStorage.setItem('osta_play', '1'); return localStorage.getItem('osta_play') === '1'; } catch (e) { return false; } })();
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
    ['attendance', 'workerTx', 'cash', 'remnants', 'works'].forEach(k => { db[k] = db[k] || []; });
    db.counters = db.counters || { job: 0 };
    db.settings = Object.assign({}, D.SETTINGS, db.settings || {});
    if (db.spec) wsMigrate();
  }
  // ---------- catalog (specialties, managed by owner on the website) ----------
  let CAT = null;
  // الأكواد (IDs) اللي جاية من الكتالوج بتتنضف من أي رموز غريبة — حماية إضافية ضد حقن أكواد
  const SID = v => String(v == null ? '' : v).replace(/[^\w.\-:@]/g, '');
  function cleanTpl(t) { t.id = SID(t.id); if (t.ind) t.ind = SID(t.ind); (t.inputs || []).forEach(i => { i.k = SID(i.k); }); (t.derived || []).forEach(d => { d.k = SID(d.k); }); (t.parts || []).concat(t.accs || []).forEach(p => { if (p.mat) p.mat = SID(p.mat); }); (t.slots || []).forEach(x => { x.k = SID(x.k); if (x.def) x.def = SID(x.def); if (Array.isArray(x.opts)) x.opts = x.opts.map(SID); }); if (t.smart && t.smart.brandId) t.smart.brandId = SID(t.smart.brandId); }
  function cleanCat(c) { (c.specialties || []).forEach(x => { x.id = SID(x.id); (x.templates || []).forEach(cleanTpl); (x.materials || []).forEach(m => { m.id = SID(m.id); if (m.brand) m.brand = SID(m.brand); }); (x.brands || []).forEach(b => { b.id = SID(b.id); }); }); const g = c.config || {}; [g.skus, (g.crafts || {}).skus].forEach(k => { if (k) Object.keys(k).forEach(x => { k[x] = SID(k[x]); }); }); return c; }
  const NEW_SPECS = ['pvc'];
  function addNewSpecs(c) { const del = new Set(((c.config || {}).specsDel) || []); const d0 = D.defaultCatalog(); NEW_SPECS.forEach(id => { if (!c.specialties.some(x => x.id === id) && !del.has(id)) { const ds = d0.specialties.find(x => x.id === id); if (ds) c.specialties.push(ds); } }); return c; }
  function cat() { if (CAT) return CAT; try { CAT = JSON.parse(localStorage.getItem(CAT_KEY)); } catch (e) { CAT = null; } if (!CAT || !Array.isArray(CAT.specialties)) CAT = D.defaultCatalog(); return addNewSpecs(cleanCat(CAT)); }
  function cfg() { const c = cat().config || {}; return { whatsapp: c.whatsapp || (window.OSTA_CONFIG || {}).whatsapp || '', trialDays: Number(c.trialDays) || 14, welcomeTitle: c.welcomeTitle || 'أهلاً بيك في الأسطى', welcomeText: c.welcomeText || '', allowSpecChange: c.allowSpecChange !== false, adsOn: !!c.adsOn, adsClient: String(c.adsClient || '').trim(), admobBanner: String(c.admobBanner || '').trim(), adSlots: c.adSlots || {}, billingOn: !!c.billingOn, ackUrl: String(c.ackUrl || '').trim(), skus: c.skus || {}, noAdDays: c.noAdDays === undefined || c.noAdDays === '' ? 3 : Number(c.noAdDays) || 0, hidden: Array.isArray(c.hidden) ? c.hidden : [], defaults: c.defaults || {}, proFree: Array.isArray(c.proFree) ? c.proFree : [], adRoutes: Array.isArray(c.adRoutes) && c.adRoutes.length ? c.adRoutes : ['home', 'jobs', 'more', 'stock', 'customers', 'cash', 'works', 'catalogs'], ann: c.ann || {}, pushPrices: !!c.pushPrices, crafts: c.crafts || {} }; }
  async function fetchCat() {
    try {
      const r = await fetch('catalog.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw 0;
      const c = await r.json(); if (!c || !Array.isArray(c.specialties)) throw 0; cleanCat(c); addNewSpecs(c);
      CAT = c; try { localStorage.setItem(CAT_KEY, JSON.stringify(c)); } catch (e) {}
      return c;
    } catch (e) { return null; }
  }
  const specOf = id => cat().specialties.find(x => x.id === id);
  const onboarded = () => !!(db && db.profile && db.spec);
  const crafts = () => (db && db.crafts && db.crafts.length ? db.crafts : (db && db.spec ? [db.spec.id] : []));
  function usedRefs() {
    const tpl = new Set(), mat = new Set();
    const scan = (jobs, rems) => { Object.values(jobs || {}).forEach(j => { (j.items || []).forEach(i => tpl.add(i.tplId)); (j.manual || []).forEach(m => mat.add(m.mat)); }); (rems || []).forEach(r => mat.add(r.mat)); };
    scan(db.jobs, db.remnants); Object.values(db.ws || {}).forEach(w => scan(w.jobs, w.remnants));
    return { tpl, mat };
  }
  // ---------- each craft has its own workspace: jobs, customers, cash, workers, remnants, works ----------
  // the active craft's data sits at the top of db (so every screen works as before); the others wait in db.ws[craftId]
  const WS_KEYS = ['jobs', 'customers', 'remnants', 'cash', 'counters', 'works', 'workers', 'attendance', 'workerTx'];
  const wsEmpty = () => ({ jobs: {}, customers: {}, remnants: [], cash: [], counters: { job: 0 }, works: [], workers: {}, attendance: [], workerTx: [] });
  function wsSwitch(newId) {
    const old = (db.spec || {}).id; if (!old || !newId || old === newId) return;
    db.ws = db.ws || {}; const cur = {}; WS_KEYS.forEach(k => { cur[k] = db[k]; }); db.ws[old] = cur;
    const nx = Object.assign(wsEmpty(), db.ws[newId] || {}); WS_KEYS.forEach(k => { db[k] = nx[k]; }); delete db.ws[newId];
    try { smartCtx.jobId = ''; } catch (e) { /* not ready yet */ }
  }
  // one-time split of data saved before workspaces existed: each job goes to the craft of its templates
  function wsMigrate() {
    if (!db.spec || db.wsV === 1) return; db.wsV = 1; db.ws = db.ws || {}; const cur = db.spec.id;
    const craftOfJob = j => { for (const it of (j.items || [])) { const t = db.templates[it.tplId]; if (t && t.ind) return t.ind; } return cur; };
    Object.values(db.jobs).forEach(j => { const c = craftOfJob(j); if (c === cur) return; const w = db.ws[c] = db.ws[c] || wsEmpty();
      w.jobs[j.id] = j; delete db.jobs[j.id]; w.counters.job = Math.max(w.counters.job || 0, Number(j.no) || 0);
      if (j.customerId && db.customers[j.customerId]) w.customers[j.customerId] = JSON.parse(JSON.stringify(db.customers[j.customerId]));
      db.cash = db.cash.filter(t => { if (t.jobId === j.id) { w.cash.push(t); return false; } return true; }); });
    db.remnants = db.remnants.filter(r => { const m = db.materials[r.mat]; if (m && m.ind && m.ind !== cur && db.ws[m.ind]) { db.ws[m.ind].remnants.push(r); return false; } return true; });
  }
  // put a specialty's materials/templates into the user's data; drop old catalog ones that nothing uses
  // replaceId: الصنعة اللي بتتشال (تغيير الصنعة). أي صنعة تانية مفتوحة بتفضل زي ما هي
  function applySpec(spec, replaceId) {
    const own = crafts().filter(x => x !== replaceId && x !== spec.id);
    const u = usedRefs(); const keepT = {}, keepM = {};
    Object.values(db.templates).forEach(t => { if (t.src === 'user' || u.tpl.has(t.id) || own.includes(t.ind)) keepT[t.id] = t; });
    own.forEach(id => ((specOf(id) || {}).materials || []).forEach(m => u.mat.add(m.id)));
    (spec.templates || []).forEach(t => { if (!keepT[t.id] || keepT[t.id].src !== 'user') keepT[t.id] = Object.assign(JSON.parse(JSON.stringify(t)), { src: 'cat', ind: spec.id }); });
    Object.values(keepT).forEach(t => (t.parts || []).concat(t.accs || []).forEach(p => u.mat.add(p.mat)));
    Object.values(db.materials).forEach(m => { if (m.src === 'user' || u.mat.has(m.id)) keepM[m.id] = m; });
    (spec.materials || []).forEach(m => { if (!keepM[m.id]) keepM[m.id] = Object.assign({ stock: 0 }, JSON.parse(JSON.stringify(m)), { src: 'cat' }); });
    // keep user's prices/stock for materials that exist in both
    Object.keys(keepM).forEach(id => { if (db.materials[id] && keepM[id] !== db.materials[id]) { keepM[id].price = db.materials[id].price; keepM[id].stock = db.materials[id].stock; } });
    db.templates = keepT; db.materials = keepM;
    db.crafts = own.concat(spec.id);
    wsSwitch(spec.id); db.spec = { id: spec.id, name: spec.name, icon: spec.icon, color: spec.color };
    db.catVersion = Number(cat().version) || 0;
    db.builtinVer = ''; syncBuiltins();
  }
  // when the owner publishes a new catalog version: add new items, refresh templates the user didn't edit
  function syncCatalog() {
    if (!onboarded()) return false; const c = cat(); const v = Number(c.version) || 0;
    if (v <= (db.catVersion || 0)) return false;
    const u = usedRefs();
    (db.crafts && db.crafts.length ? db.crafts : [db.spec.id]).forEach(cid => {
    const spec = specOf(cid); if (!spec) return;
    const ids = new Set((spec.templates || []).map(t => t.id));
    Object.values(db.templates).forEach(t => { if (t.src === 'cat' && (t.ind === cid || !t.ind) && !ids.has(t.id) && !u.tpl.has(t.id) && !(t.smart && t.smart.type === 'kitchen')) delete db.templates[t.id]; });
    (spec.templates || []).forEach(t => { const cur = db.templates[t.id]; if (!cur || cur.src === 'cat') db.templates[t.id] = Object.assign(JSON.parse(JSON.stringify(t)), { src: 'cat', ind: spec.id }); });
    (spec.materials || []).forEach(m => { const cur = db.materials[m.id]; if (!cur) db.materials[m.id] = Object.assign({ stock: 0 }, JSON.parse(JSON.stringify(m)), { src: 'cat' }); else if (cur.src === 'cat') { ['name', 'kind', 'length', 'w', 'h', 'unit', 'grain', 'code', 'weight'].forEach(k => { if (m[k] !== undefined) cur[k] = m[k]; }); if ((c.config || {}).pushPrices && !cur.priceSet && toNum(m.price) > 0) { cur.price = toNum(m.price); if (m.priceMode) cur.priceMode = m.priceMode; } } });
    if (cid === db.spec.id) db.spec = { id: spec.id, name: spec.name, icon: spec.icon, color: spec.color };
    });
    db.catVersion = v; save(); return true;
  }

  // kitchen units are drawn & cut by this app version: keep them (and their materials) in step with the code, whatever catalog is published
  function syncBuiltins() {
    if (!db.spec || db.builtinVer === APP_VERSION) return false; const np = syncPvc();
    if (!(db.spec.id === 'alu' || (db.crafts || []).includes('alu'))) { db.builtinVer = APP_VERSION; save(); return np > 0; }
    const ds = D.defaultCatalog().specialties.find(x => x.id === 'alu'); if (!ds) return false; let n = 0;
    ds.materials.forEach(m => { if (!db.materials[m.id]) { db.materials[m.id] = Object.assign({ stock: 0 }, JSON.parse(JSON.stringify(m)), { src: 'cat' }); n++; } });
    const ownK = {}; ((specOf('alu') || {}).templates || []).forEach(t => { if (t.smart && t.smart.type === 'kitchen') ownK[t.id] = t; });
    ds.templates.filter(t => t.smart && t.smart.type === 'kitchen').forEach(t => { const cur = db.templates[t.id]; if (!cur || cur.src !== 'user') { const nt = Object.assign(JSON.parse(JSON.stringify(t)), { src: 'cat', ind: 'alu' }); const ow = ownK[t.id]; if (ow) { if (ow.labor) nt.labor = ow.labor; if (ow.name) nt.name = ow.name; } db.templates[t.id] = nt; n++; } });
    // built-in systems (PS, السعد…) reach phones on update and get the latest deductions — unless the user edited them or the owner publishes his own copy in the catalogue
    const ownIds = new Set(((specOf('alu') || {}).templates || []).map(t => t.id));
    ds.templates.filter(t => t.smart && t.smart.type !== 'kitchen' && t.smart.brandId && t.smart.brandId !== 'std').forEach(t => { const cur = db.templates[t.id]; if (!cur || (cur.src !== 'user' && !ownIds.has(t.id))) { db.templates[t.id] = Object.assign(JSON.parse(JSON.stringify(t)), { src: 'cat', ind: 'alu' }); n++; } });
    // new standard systems (قلاب، شيش، كابينة…) get added once; an existing one is never overwritten
    ds.templates.filter(t => t.smart && t.smart.type !== 'kitchen' && (t.smart.brandId || 'std') === 'std').forEach(t => { if (!db.templates[t.id]) { db.templates[t.id] = Object.assign(JSON.parse(JSON.stringify(t)), { src: 'cat', ind: 'alu' }); n++; } });
    Object.values(db.templates).forEach(t => { if (t.ind === 'alu' && t.src !== 'user') { (t.parts || []).forEach(p => { if (p.mat === 'gl_6' && db.materials.gl_6f) p.mat = 'gl_6f'; }); (t.accs || []).forEach(p => { if (p.mat === 'gl_silicon' && db.materials.alu_sil) p.mat = 'alu_sil'; }); } });
    db.builtinVer = APP_VERSION; save(); return n > 0;
  }
  function syncPvc() { return syncSpec('pvc') + syncSpec('glass', t => !!t.smart) + syncSpec('wood', t => !!t.smart) + syncSpec('iron', t => !!t.smart); }
  function syncSpec(sid, only) {
    if (!db.spec || !(db.spec.id === sid || (db.crafts || []).includes(sid))) return 0;
    const ds = D.defaultCatalog().specialties.find(x => x.id === sid); if (!ds) return 0; let n = 0; const own = new Set(((specOf(sid) || {}).templates || []).filter(t => !ds.templates.some(d => d.id === t.id && JSON.stringify(d) === JSON.stringify(t))).map(t => t.id));
    const tpls = ds.templates.filter(t => !only || only(t)); const need = new Set(); tpls.forEach(t => (t.parts || []).concat(t.accs || []).forEach(p => need.add(p.mat)));
    ds.materials.forEach(m => { if (!db.materials[m.id] && (!only || need.has(m.id))) { db.materials[m.id] = Object.assign({ stock: 0 }, JSON.parse(JSON.stringify(m)), { src: 'cat', ind: sid }); n++; } });
    tpls.forEach(t => { const cur = db.templates[t.id]; if (!cur || (cur.src !== 'user' && !own.has(t.id))) { db.templates[t.id] = Object.assign(JSON.parse(JSON.stringify(t)), { src: 'cat', ind: sid }); n++; } });
    return n;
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
  // نتيجة التحقق من التوقيع (بيتعمل مرة عند الفتح، وبعد أي تفعيل)
  let LV = null, CV = null;
  async function verifyAll() {
    const l = lic();
    if (l.key && !l.mig28) { l.mig28 = 1; const o = E.checkKey(l.device, l.key); if (o.ok) l.legacy = 1; try { localStorage.setItem(LIC_KEY, JSON.stringify(l)); } catch (e) {} }
    if (l.key) { let r = await E.verifyKey(l.device, l.key); if (!r.ok && l.legacy) { const o = E.checkKey(l.device, l.key); if (o.ok) r = Object.assign({ kind: 'L' }, o); } if (r.ok && r.kind !== 'L') r = { ok: false }; LV = { key: l.key, r }; } else LV = null;
    let ck = ''; try { ck = localStorage.getItem('osta_ck') || ''; } catch (e) {}
    if (ck) { const r = await E.verifyKey(l.device, ck); CV = { key: ck, n: r.ok && r.kind === 'C' ? r.n : 0 }; } else CV = null;
  }
  // تفعيل مفتاح (ترخيص أو صنايع) — من صفحة التفعيل أو من رابط التفعيل
  async function activateKey(key) {
    const l = lic(); const r = await E.verifyKey(l.device, key);
    if (!r.ok) return r;
    const clean = String(key).toUpperCase().replace(/[^0-9A-Z]/g, '');
    if (r.kind === 'L') { if (r.expired) return { ok: false, msg: 'المفتاح ده منتهي' }; l.key = clean; l.mig28 = 1; delete l.legacy; localStorage.setItem(LIC_KEY, JSON.stringify(l)); }
    else localStorage.setItem('osta_ck', clean);
    await verifyAll(); return r;
  }
  function licStatus() {
    const l = lic(); const now = Date.now();
    if (PLAY) return { ok: true, play: true, l };
    if (l.lastSeen && now < l.lastSeen - 2 * 86400000) return { ok: false, clock: true, l };
    if (now > (l.lastSeen || 0)) { l.lastSeen = now; localStorage.setItem(LIC_KEY, JSON.stringify(l)); }
    if (l.key) {
      const r = LV && LV.key === l.key ? LV.r : { ok: false };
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
  function closeModal() { const m = $('#modal'); if (m) { m.id = 'modal-x'; m.dataset.closing = '1'; try { m.remove(); } catch (e) {} } document.body.classList.remove('noscroll'); }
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
    if (!onboarded() && name !== 'welcome' && name !== 'activate') return go('/welcome');
    if (onboarded() && name === 'welcome') return go('/home');
    const st = licStatus();
    const open = ['license', 'settings', 'welcome', 'activate'].includes(name);
    if (!st.ok && !open) return go('/license');
    const SEC = { calc: 'calc', kitchen: 'kitchen', smart: 'smart', works: 'works', catalogs: 'catalogs', customers: 'customers', workers: 'workers', cash: 'cash', stock: 'stock', mat: 'stock', templates: 'templates' };
    if (SEC[name] && hid(SEC[name])) { toast('القسم ده مش متاح حالياً'); return go('/home'); }
    const fn = routes[name] || routes.home;
    window.scrollTo(0, 0);
    document.querySelectorAll('.nav a[data-n="calc"],.nav a[data-n="stock"]').forEach(a => { a.style.display = hid(a.dataset.n) ? 'none' : ''; });
    fn.apply(null, parts.slice(1));
    try { adsFill(); } catch (e) {}
    try { nativeAds(); } catch (e) {}
    document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.n === navOf(name)));
  }
  function navOf(n) { if (['jobs', 'job', 'item', 'quote', 'cutsheet', 'smart', 'smartrep', 'kitchen'].includes(n)) return 'jobs'; if (n === 'calc') return 'calc'; if (['stock', 'mat'].includes(n)) return 'stock'; if (n === 'home') return 'home'; return 'more'; }
  function page(title, body, opt) {
    opt = opt || {};
    app().innerHTML = '<header class="top"><div class="topin">' + (opt.back ? '<button class="ib" data-back>➜</button>' : '<div class="logo">' + logoSvg(30) + '</div>') +
      '<h1>' + esc(title) + '</h1>' + (opt.action ? '<button class="ib act" data-topact>' + opt.action + '</button>' : '<span class="ib0"></span>') + '</div></header><main class="page">' + body + (((current || '').split('/').filter(Boolean)[0]) !== 'hisn' && cfg().adRoutes.includes(((current || '').split('/').filter(Boolean)[0]) || 'home') ? adBox(((current || '').split('/').filter(Boolean)[0]) || 'home') : '') + '</main>';
    const b = $('[data-back]'); if (b) b.onclick = () => { if (opt.back === true) history.length > 1 ? history.back() : go('/home'); else go(opt.back); };
    const a = $('[data-topact]'); if (a && opt.onAction) a.onclick = opt.onAction;
  }
  // ---------- ads (AdSense, set from the owner panel) ----------
  function adsOn() { const c = cfg(); if (NATIVE || !c.adsOn || !/^ca-pub-\d{10,}$/.test(c.adsClient || '') || !navigator.onLine) return false; if (Date.now() - firstRun() < c.noAdDays * 864e5) return false; if (PLAY) return !(proGate() && (ENT.pro || ENT.noads)); const st = licStatus(); return !st.licensed; }
  function adBox(slotKey) {
    if (!adsOn()) return ''; const c = cfg(); const slot = (c.adSlots || {})[slotKey] || (c.adSlots || {}).def || '';
    if (!/^\d{6,}$/.test(slot)) return '';
    return '<div class="adwrap noprint"><small>إعلان' + (proGate() ? ' • <a href="#/pro/noads">إزالة الإعلانات</a>' : '') + '</small><ins class="adsbygoogle" style="display:block" data-ad-client="' + esc(c.adsClient) + '" data-ad-slot="' + esc(slot) + '" data-ad-format="auto" data-full-width-responsive="true"></ins></div>';
  }
  // شريط إعلانات AdMob تحت البرنامج (في تطبيق الأندرويد بس)
  function nativeAds() {
    if (!NATIVE) return; const c = cfg();
    const on = c.adsOn && /^ca-app-pub-\d{10,}\/\d{6,}$/.test(c.admobBanner) && db.spec && Date.now() - firstRun() >= c.noAdDays * 864e5 && !(proGate() && (ENT.pro || ENT.noads));
    window.OstaApp.banner(on ? c.admobBanner : '');
  }
  function adsFill() {
    if (!adsOn()) return; const c = cfg();
    if (!document.getElementById('adsjs')) { const sc = document.createElement('script'); sc.id = 'adsjs'; sc.async = true; sc.crossOrigin = 'anonymous'; sc.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(c.adsClient); document.head.appendChild(sc); }
    app().querySelectorAll('ins.adsbygoogle:not([data-adsbygoogle-status])').forEach(() => { try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {} });
  }
  // ---------- الأسطى برو: Google Play Billing (Digital Goods API) + entitlements ----------
  const SKU = () => { const s = cfg().skus || {}; return { month: s.month || 'osta_pro_monthly', year: s.year || 'osta_pro_yearly', noads: s.noads || 'osta_remove_ads' }; };
  let ENT = (() => { try { return JSON.parse(localStorage.getItem('osta_ent') || '{}'); } catch (e) { return {}; } })();
  function setEnt(o) { ENT = Object.assign({}, ENT, o, { at: Date.now() }); try { localStorage.setItem('osta_ent', JSON.stringify(ENT)); } catch (e) {} }
  const proGate = () => PLAY && cfg().billingOn;              // البرو بيتقفل بس في نسخة جوجل بلاي ولما الدفع يكون متفعّل من لوحة المالك
  function isPro() { if (!PLAY) return licStatus().ok; if (!proGate()) return true; return !!ENT.pro; }
  function firstRun() { let t = 0; try { t = Number(localStorage.getItem('osta_first')) || 0; if (!t) { t = Date.now(); localStorage.setItem('osta_first', String(t)); } } catch (e) { t = Date.now(); } return t; }
  const lockTag = '<span class="plock">🔒 برو</span>';
  const proOK = f => isPro() || cfg().proFree.includes(f);
  const hid = f => cfg().hidden.includes(f);
  let _svc;
  async function billing() {
    if (_svc !== undefined) return _svc; _svc = null;
    if ('getDigitalGoodsService' in window) { try { _svc = await window.getDigitalGoodsService('https://play.google.com/billing'); } catch (e) { _svc = null; } }
    return _svc;
  }
  async function ackOnServer(p) {
    const url = String(cfg().ackUrl || '').trim(); if (!url) return false;
    const s = SKU(); const type = (p.itemId === s.month || p.itemId === s.year) ? 'subs' : 'inapp';
    try { const r = await fetch(url.replace(/\/$/, '') + '/ack', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sku: p.itemId, token: p.purchaseToken, type }) }); const j = await r.json().catch(() => ({})); return r.ok && j.ok !== false; } catch (e) { return false; }
  }
  async function refreshEnt(silent) {
    if (!proGate()) return; const sv = await billing(); if (!sv) return;
    try {
      const ps = await sv.listPurchases(); const s = SKU();
      const pro = ps.some(p => p.itemId === s.month || p.itemId === s.year), na = ps.some(p => p.itemId === s.noads);
      const cr = Math.min(99, ps.reduce((a, p) => a + CRAFT_N(p.itemId), 0));
      const was = !!ENT.pro + '' + !!ENT.noads + (ENT.crafts || 0); setEnt({ pro, noads: na, crafts: cr, plan: (ps.find(p => p.itemId === s.month || p.itemId === s.year) || {}).itemId || '' });
      const acked = ENT.acked || {}; for (const p of ps) { if (!acked[p.purchaseToken] && await ackOnServer(p)) acked[p.purchaseToken] = 1; } setEnt({ acked });
      if (was !== !!ENT.pro + '' + !!ENT.noads + (ENT.crafts || 0) && !silent) { enforceCrafts(); render(); }
    } catch (e) {}
  }
  async function buy(sku) {
    const sv = await billing();
    if (!sv) { modal('<h3>الاشتراك من جوجل بلاي</h3><p class="hint">الدفع بيتم من تطبيق «الأسطى» على جوجل بلاي. لو فاتح البرنامج من المتصفح، نزّل التطبيق من جوجل بلاي واشترك منه.</p><button class="btn pri big" data-c>تمام</button>', w => { w.querySelector('[data-c]').onclick = closeModal; }); return; }
    try {
      const req = new PaymentRequest([{ supportedMethods: 'https://play.google.com/billing', data: { sku } }], { total: { label: 'Total', amount: { currency: 'EGP', value: '0' } } });
      const res = await req.show(); const token = res.details && res.details.purchaseToken;
      const ok = await ackOnServer({ itemId: sku, purchaseToken: token });
      await res.complete(ok ? 'success' : 'fail').catch(() => {});
      const s = SKU(); const cn = CRAFT_N(sku);
      if (cn) { setEnt({ crafts: Math.min(99, (ENT.crafts || 0) + cn) }); if (ok) { const a = ENT.acked || {}; a[token] = 1; setEnt({ acked: a }); } toast(cn >= 99 ? '✅ اتفتحت كل الصنايع — شكراً لدعمك' : '✅ اتفتح لك ' + cn + ' صنعة زيادة'); setTimeout(() => refreshEnt(), 3000); return go('/crafts'); }
      if (sku === s.noads) setEnt({ noads: true }); else setEnt({ pro: true, plan: sku });
      if (ok) { const a = ENT.acked || {}; a[token] = 1; setEnt({ acked: a }); }
      toast(sku === s.noads ? '✅ الإعلانات اتشالت — شكراً لدعمك' : '⭐ أهلاً بيك في الأسطى برو'); setTimeout(() => refreshEnt(), 3000); go('/home');
    } catch (e) { if (!e || e.name !== 'AbortError') toast('الشراء متمّش — جرّب تاني'); }
  }
  function logoImg(file) {
    return new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, 360 / Math.max(im.width, im.height)); const cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); res(cv.toDataURL('image/png')); }; im.onerror = rej; im.src = fr.result; }; fr.onerror = rej; fr.readAsDataURL(file); });
  }
  function annBox() {
    const a = cfg().ann; if (!a.on || !String(a.text || '').trim()) return ''; const d = today();
    if (a.from && d < a.from) return ''; if (a.to && d > a.to) return '';
    let seen = ''; try { seen = localStorage.getItem('osta_ann') || ''; } catch (e) {} if (a.closable !== false && seen === String(a.id || '')) return '';
    const link = /^https?:\/\/|^#\//.test(a.link || '') ? a.link : '';
    return '<div class="card ann ann-' + (['offer', 'warn'].includes(a.type) ? a.type : 'info') + '"><div class="annt">' + (a.type === 'offer' ? '🎁 ' : a.type === 'warn' ? '⚠️ ' : '📢 ') + esc(a.text) + (link ? ' <a href="' + esc(link) + '"' + (/^http/.test(link) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(a.linkText || 'اعرف أكتر') + '</a>' : '') + '</div>' + (a.closable !== false ? '<button class="x" data-annx="' + esc(String(a.id || '')) + '" aria-label="إخفاء">✕</button>' : '') + '</div>';
  }
  function proHint() {
    if (!proGate() || isPro() || Date.now() - firstRun() < 3 * 864e5) return '';
    let x = 0; try { x = Number(localStorage.getItem('osta_phx')) || 0; } catch (e) {} if (Date.now() - x < 14 * 864e5) return '';
    return '<div class="card phint"><a href="#/pro"><b>⭐ جرّب الأسطى برو</b><span>لوجو ورشتك في عرض السعر • تقسيم بالبواقي • من غير إعلانات</span></a><button class="ib0 x" data-phx aria-label="إخفاء">✕</button></div>';
  }
  function goPro(feat) { go('/pro' + (feat ? '/' + feat : '')); }
  const PRO_FEATS = [
    ['noads', '🚫', 'من غير إعلانات خالص', 'البرنامج كله نضيف وسريع'],
    ['brand', '🏷️', 'عرض سعر وفاتورة بلوجو ورشتك', 'لوجو الورشة فوق، ومن غير «اتعمل بالأسطى» تحت'],
    ['rem', '♻️', 'تقسيم ذكي بالبواقي', 'البرنامج يستخدم البواقي اللي في مخزنك الأول ويقلل العيدان الجديدة'],
    ['waste', '📉', 'تقرير الهالك', 'هالك كل قطاع بالمتر والنسبة وتكلفته بالفلوس'],
    ['hd', '🖼️', 'صور 3D بجودة عالية', 'صور المطبخ والوحدات بدقة عالية من غير علامة مائية للعميل'],
    ['xls', '📊', 'تصدير إكسل', 'الشغل والعملاء والمخزن والخزنة في ملف إكسل واحد'],
    ['snap', '🛟', 'نسخة احتياطية تلقائية', 'البرنامج يحفظ نسخة كل يوم ويخلّيك ترجع لأي يوم من آخر أسبوع']
  ];
  routes.pro = function (feat) {
    const s = SKU(); const f = PRO_FEATS.find(x => x[0] === feat);
    const plan = (id, title, sub, badge) => '<button class="pplan' + (badge ? ' best' : '') + '" data-buy="' + id + '">' + (badge ? '<i>' + badge + '</i>' : '') + '<b>' + title + '</b><span data-price="' + id + '">' + sub + '</span><em data-trial="' + id + '"></em></button>';
    page('الأسطى برو', '<div class="phero"><div class="pstar">⭐</div><h2>الأسطى برو</h2><p>للورشة اللي عايزة تشتغل باحتراف وتوفّر في الخامات</p></div>' +
      (f ? '<div class="card pwhy">' + f[1] + ' <b>' + esc(f[2]) + '</b> من مميزات الأسطى برو</div>' : '') +
      (isPro() && PLAY ? '<div class="card pok">✅ إنت مشترك في الأسطى برو' + (ENT.plan ? ' (' + (ENT.plan === s.year ? 'سنوي' : 'شهري') + ')' : '') + ' — شكراً لدعمك</div>' : '') +
      '<div class="pfeat">' + PRO_FEATS.filter(x => !cfg().proFree.includes(x[0])).map(x => '<div class="pf' + (x[0] === feat ? ' on' : '') + '"><span>' + x[1] + '</span><div><b>' + x[2] + '</b><small>' + x[3] + '</small></div></div>').join('') + '</div>' +
      (!isPro() || !PLAY ? '<div class="pplans">' + plan(s.year, 'سنوي', 'السعر بيظهر من جوجل بلاي', 'الأوفر') + plan(s.month, 'شهري', 'السعر بيظهر من جوجل بلاي') + '</div>' : '') +
      (!ENT.noads && !isPro() ? '<button class="pplan one" data-buy="' + s.noads + '"><b>🚫 إزالة الإعلانات بس</b><span data-price="' + s.noads + '">دفعة واحدة مدى الحياة</span></button>' : '') +
      '<p class="hint pc">الاشتراك بيتجدد أوتوماتيك وتقدر تلغيه في أي وقت من جوجل بلاي. كل الشغل الأساسي في البرنامج هيفضل مجاني دايماً.</p>' +
      '<div class="row2"><button class="btn ghost" data-restorep>🔄 استرجاع مشترياتي</button><a class="btn ghost" target="_blank" rel="noopener" href="https://play.google.com/store/account/subscriptions?package=com.nibrix.osta">⚙️ إدارة الاشتراك</a></div>', { back: true });
    on('[data-buy]', 'click', (e, el) => buy(el.dataset.buy));
    on('[data-restorep]', 'click', async () => { const sv = await billing(); if (!sv) return toast('الاسترجاع من تطبيق جوجل بلاي'); await refreshEnt(true); toast(ENT.pro ? '✅ اشتراكك رجع' : ENT.noads ? '✅ إزالة الإعلانات رجعت' : 'مفيش مشتريات على الحساب ده'); routes.pro(feat); });
    billing().then(async sv => {
      if (!sv) return;
      try {
        const det = await sv.getDetails([s.month, s.year, s.noads]);
        det.forEach(d => {
          const el = app().querySelector('[data-price="' + d.itemId + '"]'); if (!el || !d.price) return;
          let p = ''; try { p = new Intl.NumberFormat('ar-EG', { style: 'currency', currency: d.price.currency, maximumFractionDigits: 0 }).format(d.price.value); } catch (x) { p = d.price.value + ' ' + d.price.currency; }
          el.textContent = p + (d.itemId === s.month ? ' / شهر' : d.itemId === s.year ? ' / سنة' : ' — مرة واحدة');
          const tr = app().querySelector('[data-trial="' + d.itemId + '"]'); const m = /P(\d+)([DWM])/.exec(d.freeTrialPeriod || ''); if (tr && m) tr.textContent = 'أول ' + (m[2] === 'D' ? m[1] + ' أيام' : m[2] === 'W' ? (m[1] * 7) + ' أيام' : m[1] + ' شهر') + ' مجاناً';
        });
      } catch (x) {}
    });
  };
  // ---------- pro helpers used across the app ----------
  function shopLogo(sz) { return proOK('brand') && db.settings.shopLogo ? '<img class="slogo" style="max-width:' + (sz * 1.8) + 'px;max-height:' + sz + 'px" src="' + esc(db.settings.shopLogo) + '" alt="">' : logoSvg(sz); }
  function madeWith() { return proOK('brand') ? '' : '<div class="dmade">اتعمل بتطبيق الأسطى • nibrix.net/osta</div>'; }
  function remBox(j, cls) {
    if (!proOK('rem')) return '<button class="fchk inline lockrow ' + (cls || '') + '" data-pro="rem">♻️ استخدم البواقي اللي في المخزن الأول ' + lockTag + '</button>';
    return '<label class="fchk inline ' + (cls || '') + '"><input type="checkbox" data-rem' + (j.useRemnants !== false ? ' checked' : '') + '> استخدم البواقي اللي في المخزن الأول</label>';
  }
  function wasteReport(c) {
    const ids = Object.keys(c.cuts).filter(mid => c.cuts[mid].kind === 'bar'); if (!ids.length) return '';
    if (!proOK('waste')) return '<button class="card ptease" data-pro="waste"><b>📉 تقرير الهالك</b><span>اعرف هالك كل قطاع بالمتر وتكلفته بالفلوس ' + lockTag + '</span></button>';
    let tl = 0, tw = 0, tc = 0;
    const rows = ids.map(mid => {
      const m = db.materials[mid] || { name: mid, length: 600 }; const r = c.cuts[mid]; const stock = r.bins.reduce((a, b) => a + (b.stock || m.length || 0), 0);
      const kept = (r.keptRemnants || []).reduce((a, b) => a + b, 0); const w = Math.max(0, stock - r.totalLen - kept); const cost = (toNum(m.price) || 0) * (m.priceMode === 'm' ? w / 100 : m.priceMode === 'kg' ? w / 100 * (toNum(m.weight) || 0) : (m.length ? w / m.length : 0));
      tl += stock; tw += w; tc += cost; return '<tr><td>' + esc(m.name) + '</td><td>' + fmt(w / 100) + ' م</td><td>' + r.wastePct + '%</td><td>' + (cost ? fmt(cost) : '—') + '</td></tr>';
    }).join('');
    return '<div class="card cut"><div class="ch"><b>📉 تقرير الهالك</b><span>' + (tl ? Math.round(tw / tl * 1000) / 10 : 0) + '%</span></div><table class="tbl"><tr><th>القطاع</th><th>الهالك</th><th>النسبة</th><th>التكلفة</th></tr>' + rows + '<tr><td><b>الإجمالي</b></td><td><b>' + fmt(tw / 100) + ' م</b></td><td></td><td><b>' + (tc ? fmt(tc) : '—') + '</b></td></tr></table><p class="hint">البواقي اللي تتشال (أطول من ' + (db.settings.minRemnant || 0) + ' سم) مش محسوبة هالك.</p></div>';
  }
  // Excel (SpreadsheetML 2003 — opens in Excel / Google Sheets with every section in its own sheet)
  function exportExcel() {
    const x = v => String(v === undefined || v === null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const sheet = (name, head, rows) => '<Worksheet ss:Name="' + x(name) + '"><Table><Row>' + head.map(hh => '<Cell ss:StyleID="h"><Data ss:Type="String">' + x(hh) + '</Data></Cell>').join('') + '</Row>' +
      rows.map(r => '<Row>' + r.map(v => '<Cell><Data ss:Type="' + (typeof v === 'number' && isFinite(v) ? 'Number' : 'String') + '">' + x(v) + '</Data></Cell>').join('') + '</Row>').join('') + '</Table><WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel"><DisplayRightToLeft/></WorksheetOptions></Worksheet>';
    const cus = db.customers || {};
    const jobs = Object.values(db.jobs || {}).map(j => { let c = {}; try { c = jobCalc(j); } catch (e) {} return [j.no, j.title, (cus[j.customerId] || {}).name || '', j.date || '', j.stage || '', Math.round(c.total || 0), Math.round(c.paid || 0), Math.round(c.due || 0)]; });
    const xml = '<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Styles><Style ss:ID="h"><Font ss:Bold="1"/><Interior ss:Color="#DCE6F1" ss:Pattern="Solid"/></Style></Styles>' +
      sheet('الشغل', ['رقم', 'الشغلانة', 'العميل', 'التاريخ', 'المرحلة', 'الإجمالي', 'المدفوع', 'الباقي'], jobs) +
      sheet('العملاء', ['الاسم', 'التليفون', 'العنوان'], Object.values(cus).map(c => [c.name, c.phone, c.address])) +
      sheet('المخزن', ['الكود', 'الخامة', 'النوع', 'الرصيد', 'السعر'], Object.values(db.materials || {}).filter(m => toNum(m.stock) || toNum(m.price)).map(m => [m.code || '', m.name, m.kind === 'bar' ? 'عود' : m.kind === 'sheet' ? 'لوح' : 'إكسسوار', toNum(m.stock), toNum(m.price)])) +
      sheet('الخزنة', ['التاريخ', 'البيان', 'النوع', 'المبلغ'], (db.cash || []).map(t => [t.date || '', t.note || t.desc || '', t.type === 'out' ? 'مصروف' : 'وارد', toNum(t.amount)])) + '</Workbook>';
    const name = 'الأسطى-' + today() + '.xls'; const blob = new Blob([xml], { type: 'application/vnd.ms-excel' });
    const file = typeof File !== 'undefined' ? new File([blob], name, { type: 'application/vnd.ms-excel' }) : null;
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file] }).catch(() => dl()); else dl();
    function dl() { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast('اتحفظ ملف الإكسل'); }
  }
  // daily automatic snapshots (Pro) — kept in IndexedDB, last 7 days
  async function autoSnap() {
    if (!proOK('snap')) return; const k = 'snap:' + today();
    try { const all = await IDB.all(); if (!all[k]) await IDB.put(k, JSON.stringify(db)); Object.keys(all).filter(x => x.indexOf('snap:') === 0).sort().reverse().slice(7).forEach(x => IDB.del(x)); } catch (e) {}
  }
  // ---------- الصنايع: صنعة واحدة مجانية/مع الاشتراك، وأي صنعة زيادة مدفوعة بعروض ----------
  function craftCfg() {
    const c = cfg().crafts || {}; const sk = c.skus || {};
    return { paid: c.paid !== false, free: Math.max(1, Math.floor(toNum(c.free)) || 1), changeDays: c.changeDays === undefined || c.changeDays === '' ? 30 : Math.max(0, toNum(c.changeDays)), proBonus: Math.max(0, Math.floor(toNum(c.proBonus)) || 0),
      skus: { x1: sk.x1 || 'osta_craft_x1', x2: sk.x2 || 'osta_craft_x2', all: sk.all || 'osta_craft_all' }, web: c.web || {}, offer: c.offer || '' };
  }
  const CRAFT_N = sku => { const k = craftCfg().skus; return sku === k.x1 ? 1 : sku === k.x2 ? 2 : sku === k.all ? 99 : 0; };
  const craftGate = () => craftCfg().paid && (!PLAY || cfg().billingOn);   // في جوجل بلاي بيتقفل بس لما الدفع يكون شغال
  function webCraftExtra() { try { const k = localStorage.getItem('osta_ck') || ''; return CV && CV.key === k ? CV.n : 0; } catch (e) { return 0; } }
  function craftLimit() { if (!craftGate()) return 999; const c = craftCfg(); return c.free + (PLAY ? (ENT.crafts || 0) + (isPro() ? c.proBonus : 0) : webCraftExtra()); }
  const craftOpen = id => crafts().indexOf(id) > -1 && crafts().indexOf(id) < craftLimit();
  const allSpecs = () => cat().specialties.filter(x => x.active !== false);
  // اللي بيظهر في القوايم = بتاع الصنعة اللي شغال عليها دلوقتي بس (لو عنده أكتر من صنعة)
  const multi = () => crafts().length > 1;
  const myT = () => { const a = Object.values(db.templates); if (!db.spec) return a; const id = db.spec.id; return a.filter(t => !t.ind || t.ind === id); };
  let _mm = { k: '', s: null };
  function myM() {
    const a = Object.values(db.materials); if (!db.spec) return a; const id = db.spec.id; const key = stamp + '|' + id;
    if (_mm.k !== key) { const s = new Set(((specOf(id) || {}).materials || []).map(m => m.id)); myT().forEach(t => (t.parts || []).concat(t.accs || []).forEach(p => s.add(p.mat))); const other = new Set(); crafts().filter(x => x !== id).forEach(x => ((specOf(x) || {}).materials || []).forEach(m => other.add(m.id))); a.forEach(m => { if (m.src === 'user' && (m.ind ? m.ind === id : !other.has(m.id))) s.add(m.id); }); _mm = { k: key, s }; }
    return a.filter(m => _mm.s.has(m.id));
  }
  function switchCraft(id) { const sp = specOf(id); if (!sp || !craftOpen(id)) return; wsSwitch(sp.id); db.spec = { id: sp.id, name: sp.name, icon: sp.icon, color: sp.color }; save(); closeModal(); toast(sp.icon + ' شغال دلوقتي على ' + sp.name); go('/home'); }
  function addCraft(id) { const sp = specOf(id); if (!sp) return; if (crafts().length >= craftLimit()) return go('/crafts'); applySpec(sp, ''); save(); toast('✅ اتضافت صنعة ' + sp.name); go('/home'); }
  function changeLeft() { const c = craftCfg(); if (!db.craftChangedAt) return 0; return Math.max(0, Math.ceil(c.changeDays - (Date.now() - db.craftChangedAt) / 864e5)); }
  function enforceCrafts() { if (!onboarded()) return; let ch = false; if (!db.crafts || !db.crafts.length) { db.crafts = [db.spec.id]; ch = true; } if (!craftOpen(db.spec.id)) { const sp = specOf(crafts()[0]); if (sp) { wsSwitch(sp.id); db.spec = { id: sp.id, name: sp.name, icon: sp.icon, color: sp.color }; ch = true; } } if (ch) save(); }
  function craftSheet() {
    const lim = craftLimit();
    modal('<h3>🧰 صنايعك</h3><div class="sgrid">' + crafts().map(id => { const sp = specOf(id) || { id, name: id }; const open = craftOpen(id); return '<button class="scard' + (id === db.spec.id ? ' on' : '') + '" data-sw="' + esc(id) + '" style="--c:' + esc(sp.color || '#1d3557') + '"><i>' + esc(sp.icon || '🧰') + '</i><b>' + esc(sp.name) + '</b><small>' + (id === db.spec.id ? '✅ شغال عليها' : open ? 'اضغط للتحويل' : '🔒 محتاجة تفعيل') + '</small></button>'; }).join('') + '</div>' +
      '<div class="mbtns"><a class="btn pri" href="#/crafts" data-c>➕ ' + (crafts().length < lim ? 'أضف صنعة' : 'أضف صنعة تانية') + '</a><button class="btn ghost" data-c>قفل</button></div>', w => {
      w.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', closeModal));
      w.querySelectorAll('[data-sw]').forEach(b => { b.onclick = () => { const id = b.dataset.sw; if (id === db.spec.id) return closeModal(); if (!craftOpen(id)) { closeModal(); return go('/crafts'); } switchCraft(id); }; });
    });
  }
  routes.crafts = function () {
    const c = craftCfg(), lim = craftLimit(), own = crafts(), free = own.length < lim, unl = lim >= 99;
    const avail = allSpecs().filter(x => !own.includes(x.id));
    const card = (x, btn) => '<div class="card ccard" style="--c:' + esc(x.color || '#1d3557') + '"><i>' + esc(x.icon || '🧰') + '</i><div><b>' + esc(x.name) + '</b><small>' + (x.templates || []).length + ' قالب جاهز</small></div>' + btn + '</div>';
    const wp = c.web || {}; const wprice = k => toNum(wp[k]) > 0 ? fmt(toNum(wp[k])) + ' ' + esc(db.settings.currency || 'ج.م') : '';
    const offer = (k, n, title, sub, badge) => '<button class="pplan' + (badge ? ' best' : '') + '" data-cbuy="' + esc(PLAY ? c.skus[k] : k) + '">' + (badge ? '<i>' + badge + '</i>' : '') + '<b>' + title + '</b><span data-price="' + esc(c.skus[k]) + '">' + (PLAY ? 'السعر بيظهر من جوجل بلاي' : (wprice(k) || sub)) + '</span><em>' + sub + '</em></button>';
    const offers = !craftGate() || unl ? '' : '<h2 class="sec">🎁 عروض الصنايع</h2>' + (c.offer ? '<p class="hint">' + esc(c.offer) + '</p>' : '') + '<div class="pplans three">' + offer('x1', 1, 'صنعة زيادة', 'دفعة واحدة') + offer('x2', 2, 'صنعتين زيادة', 'عرض — أوفر', 'عرض') + offer('all', 99, 'كل الصنايع', 'كل اللي موجود واللي جاي', 'الأوفر') + '</div>' +
      (PLAY ? '<button class="btn ghost" data-crest>🔄 استرجاع مشترياتي</button>' : '<div class="card"><div class="ch"><b>🔑 عندك مفتاح صنايع؟</b><small>كود جهازك: <b dir="ltr">' + esc(lic().device) + '</b></small></div><textarea id="ckey" dir="ltr" rows="3" class="keyin" placeholder="الصق المفتاح هنا زي ما وصلك" autocapitalize="characters" spellcheck="false"></textarea><button class="btn pri" data-ckey>🔓 تفعيل</button><p class="hint">أو اضغط على رابط التفعيل اللي وصلك على واتساب وهيتفعّل لوحده.</p></div>');
    const swapOK = cfg().allowSpecChange && avail.length; const left = changeLeft();
    page('🧰 صنايعي', '<div class="card"><div class="ch"><b>صنايعك المفتوحة</b><small>' + (unl ? 'تقدر تضيف أي عدد' : own.length + ' من ' + lim) + '</small></div><p class="hint">كل صنعة ليها شغلها وعملاءها وخزنتها وعمالها ومخزنها لوحدها — لما تبدّل الصنعة بيظهر بتاعها هي بس، وبتاع التانية بيستناك لما ترجعلها.</p></div>' +
      own.map(id => { const x = specOf(id) || { id, name: id }; const open = craftOpen(id); return card(x, id === db.spec.id ? '<span class="tagok">✅ شغال</span>' : open ? '<button class="btn sm pri" data-csw="' + esc(id) + '">استخدم</button>' : '<span class="plock">🔒</span>'); }).join('') +
      (avail.length ? '<h2 class="sec">➕ ضيف صنعة</h2>' + avail.map(x => card(x, '<button class="btn sm ' + (free ? 'pri' : 'ghost') + '" data-cadd="' + esc(x.id) + '">' + (free ? 'أضف' : '🔒 أضف') + '</button>')).join('') : '') +
      offers +
      (swapOK ? '<div class="card"><div class="ch"><b>🔁 تغيير الصنعة</b><small>تبدّل صنعة بصنعة من غير ما تدفع</small></div>' + (left ? '<p class="hint">تقدر تغيّر تاني بعد ' + left + ' يوم.</p>' : '<p class="hint">' + esc((specOf(db.spec.id) || db.spec).name) + ' هتتبدل بالصنعة اللي تختارها. شغلك وعملاءك هيفضلوا زي ما هما.' + (c.changeDays ? ' (التغيير مرة كل ' + c.changeDays + ' يوم)' : '') + '</p><button class="btn ghost" data-cswap>🔁 غيّر ' + esc(db.spec.name) + '</button>') + '</div>' : ''), { back: true });
    on('[data-csw]', 'click', (e, el) => switchCraft(el.dataset.csw));
    on('[data-cadd]', 'click', (e, el) => { const sp = specOf(el.dataset.cadd); if (crafts().length < craftLimit()) return confirmBox('تضيف صنعة ' + sp.name + '؟ قوالبها وخاماتها هتتضاف، وتقدر تتنقل بين صنايعك من الرئيسية.', () => addCraft(sp.id), 'أضف'); const o = app().querySelector('.pplans'); if (o) { o.scrollIntoView({ behavior: 'smooth', block: 'center' }); toast('اختار عرض علشان تفتح صنعة زيادة'); } });
    on('[data-cbuy]', 'click', (e, el) => { if (PLAY) return buy(el.dataset.cbuy); const k = el.dataset.cbuy; const names = { x1: 'صنعة زيادة', x2: 'صنعتين زيادة', all: 'كل الصنايع' }; const P = db.profile || {}; window.open('https://wa.me/' + cfg().whatsapp + '?text=' + encodeURIComponent('عايز أفتح ' + names[k] + ' في الأسطى' + (wprice(k) ? ' (' + wprice(k) + ')' : '') + '\nكود الجهاز: ' + lic().device + '\nالاسم: ' + (P.name || '') + '\nصنايعي دلوقتي: ' + crafts().map(id => (specOf(id) || {}).name || id).join('، ')), '_blank'); });
    on('[data-ckey]', 'click', async () => { const k = ($('#ckey') || {}).value || ''; const r = await activateKey(k); if (!r.ok) return toast(r.msg); if (r.kind === 'L') { toast('✅ ده مفتاح ترخيص — البرنامج اتفعّل'); return routes.crafts(); } enforceCrafts(); toast(r.n >= 99 ? '✅ اتفتحت كل الصنايع' : '✅ اتفتح لك ' + r.n + ' صنعة زيادة'); routes.crafts(); });
    on('[data-crest]', 'click', async () => { await refreshEnt(true); toast(ENT.crafts ? '✅ رجعت ' + (ENT.crafts >= 99 ? 'كل الصنايع' : ENT.crafts + ' صنعة') : 'مفيش مشتريات صنايع على الحساب ده'); routes.crafts(); });
    on('[data-cswap]', 'click', () => {
      modal('<h3>🔁 تغيير ' + esc(db.spec.name) + '</h3><p class="hint">قوالب وخامات ' + esc(db.spec.name) + ' هتتشال، ومعاها شغلها وعملاءها وخزنتها وعمالها (بيتحفظوا ويرجعولك لو رجعتلها). الصنعة الجديدة بتبدأ بشغلها هي بس.</p><div class="sgrid">' + avail.map(x => '<button class="scard" data-ns="' + esc(x.id) + '" style="--c:' + esc(x.color || '#1d3557') + '"><i>' + esc(x.icon || '🧰') + '</i><b>' + esc(x.name) + '</b></button>').join('') + '</div><div class="mbtns"><button class="btn ghost" data-c>إلغاء</button></div>', w => {
        w.querySelector('[data-c]').onclick = closeModal;
        w.querySelectorAll('[data-ns]').forEach(b => { b.onclick = () => { const sp = specOf(b.dataset.ns); confirmBox('تبدّل ' + db.spec.name + ' بـ ' + sp.name + '؟' + (c.changeDays ? ' مش هتقدر تغيّر تاني قبل ' + c.changeDays + ' يوم.' : ''), () => { applySpec(sp, db.spec.id); db.craftChangedAt = Date.now(); save(); toast('بقيت على ' + sp.name); go('/home'); }, 'غيّر'); }; });
      });
    });
    if (PLAY && craftGate() && !unl) billing().then(async sv => { if (!sv) return; try { const det = await sv.getDetails([c.skus.x1, c.skus.x2, c.skus.all]); det.forEach(d => { const el = app().querySelector('[data-price="' + d.itemId + '"]'); if (!el || !d.price) return; try { el.textContent = new Intl.NumberFormat('ar-EG', { style: 'currency', currency: d.price.currency, maximumFractionDigits: 0 }).format(d.price.value); } catch (x) { el.textContent = d.price.value + ' ' + d.price.currency; } }); } catch (x) {} });
  };
  // ---------- الخصوصية: قفل البرنامج برقم سري + نسخ احتياطية متشفّرة ----------
  const b64e = u => { let s = ''; u = new Uint8Array(u); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
  const b64d = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const rnd = n => { const u = new Uint8Array(n); crypto.getRandomValues(u); return u; };
  const hasCrypto = () => typeof crypto !== 'undefined' && !!crypto.subtle;
  async function pbkdf2(pass, salt, it, usage) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(pass)), 'PBKDF2', false, ['deriveBits', 'deriveKey']);
    if (usage === 'bits') return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: it, hash: 'SHA-256' }, base, 256));
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: it, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, [usage]);
  }
  async function encText(text, pass) { const salt = rnd(16), iv = rnd(12), it = 250000; const key = await pbkdf2(pass, salt, it, 'encrypt'); const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text)); return { app: 'osta', enc: 'AES-256-GCM', kdf: 'PBKDF2-SHA256', it, salt: b64e(salt), iv: b64e(iv), data: b64e(ct) }; }
  async function decText(o, pass) { const key = await pbkdf2(pass, b64d(o.salt), Number(o.it) || 250000, 'decrypt'); const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64d(o.iv) }, key, b64d(o.data)); return new TextDecoder().decode(pt); }
  // قفل الرقم السري
  const PIN_KEY = 'osta_pin';
  const pinInfo = () => { try { return JSON.parse(localStorage.getItem(PIN_KEY) || 'null'); } catch (e) { return null; } };
  async function pinHash(pin, salt, it) { return b64e(await pbkdf2(pin, salt, it, 'bits')); }
  async function setPin(pin) { const salt = rnd(16), it = 150000; localStorage.setItem(PIN_KEY, JSON.stringify({ s: b64e(salt), h: await pinHash(pin, salt, it), it, lock: 5 })); }
  async function pinOK(pin) { const p = pinInfo(); if (!p) return true; const h = await pinHash(pin, b64d(p.s), p.it); let d = 0; for (let i = 0; i < Math.max(h.length, p.h.length); i++) d |= (h.charCodeAt(i) || 0) ^ (p.h.charCodeAt(i) || 0); return d === 0 && h.length === p.h.length; }
  let unlocked = false, hiddenAt = 0;
  function lockScreen(after) {
    const p = pinInfo(); if (!p || !hasCrypto()) { unlocked = true; return after && after(); }
    unlocked = false; let old = $('#lockv'); if (old) old.remove();
    const v = document.createElement('div'); v.id = 'lockv';
    v.innerHTML = '<div class="lockin">' + logoSvg(64) + '<h2>🔒 الأسطى مقفول</h2><p>اكتب الرقم السري</p><input id="pinin" type="password" inputmode="numeric" autocomplete="off" maxlength="8" dir="ltr"><div class="ferr" id="pinerr"></div><button class="btn pri big" id="pingo">فتح</button><button class="btn ghost sm" id="pinforgot">نسيت الرقم؟</button></div>';
    document.body.appendChild(v); document.body.classList.add('noscroll');
    const inp = v.querySelector('#pinin'), err = v.querySelector('#pinerr'); setTimeout(() => inp.focus(), 80);
    const tries = () => { try { return JSON.parse(localStorage.getItem('osta_pin_t') || '{"n":0,"u":0}'); } catch (e) { return { n: 0, u: 0 }; } };
    const go1 = async () => {
      const t = tries(); if (Date.now() < t.u) { err.textContent = 'استنى ' + Math.ceil((t.u - Date.now()) / 1000) + ' ثانية وجرّب تاني'; return; }
      if (await pinOK(inp.value)) { localStorage.removeItem('osta_pin_t'); unlocked = true; v.remove(); document.body.classList.remove('noscroll'); if (after) after(); return; }
      t.n++; if (t.n >= 5) t.u = Date.now() + Math.min(3600, 30 * Math.pow(2, t.n - 5)) * 1000; localStorage.setItem('osta_pin_t', JSON.stringify(t));
      inp.value = ''; err.textContent = t.n >= 5 ? 'رقم غلط كذا مرة — البرنامج اتقفل ' + Math.ceil((t.u - Date.now()) / 1000) + ' ثانية' : 'الرقم غلط (' + t.n + ')';
    };
    v.querySelector('#pingo').onclick = go1; inp.addEventListener('keydown', e => { if (e.key === 'Enter') go1(); });
    v.querySelector('#pinforgot').onclick = () => { err.innerHTML = 'الرقم السري مش بيتبعت لأي حد ومحدش يقدر يرجّعه، ولا حتى Nibrix. الحل الوحيد: <b>مسح بيانات البرنامج</b> من إعدادات الموبايل، وبعدها ترجّع آخر نسخة احتياطية عندك.'; };
  }
  function pinSettings() {
    const p = pinInfo();
    modal('<h3>🔒 قفل البرنامج برقم سري</h3><p class="hint">أي حد يمسك الموبايل مش هيقدر يشوف شغلك وعملاءك وخزنتك من غير الرقم. البرنامج بيتقفل لوحده لو سبته أكتر من ' + 5 + ' دقايق.</p>' +
      (p ? '<label class="field"><span>الرقم الحالي</span><input id="pcur" type="password" inputmode="numeric" maxlength="8" dir="ltr"></label>' : '') +
      '<label class="field"><span>' + (p ? 'الرقم الجديد (سيبه فاضي علشان تشيل القفل)' : 'الرقم السري (4 لـ 8 أرقام)') + '</span><input id="pnew" type="password" inputmode="numeric" maxlength="8" dir="ltr"></label><label class="field"><span>اكتبه تاني</span><input id="pnew2" type="password" inputmode="numeric" maxlength="8" dir="ltr"></label>' +
      '<p class="hint">⚠️ لو نسيت الرقم مفيش طريقة ترجّعه — خلي عندك نسخة احتياطية دايماً.</p><div class="ferr" id="perr"></div><div class="mbtns"><button class="btn pri" data-ps>حفظ</button><button class="btn ghost" data-c>إلغاء</button></div>', w => {
      w.querySelector('[data-c]').onclick = closeModal;
      w.querySelector('[data-ps]').onclick = async () => {
        const e = w.querySelector('#perr'), a = w.querySelector('#pnew').value.trim(), b = w.querySelector('#pnew2').value.trim();
        if (p && !(await pinOK(w.querySelector('#pcur').value.trim()))) return (e.textContent = 'الرقم الحالي غلط');
        if (p && !a && !b) { localStorage.removeItem(PIN_KEY); closeModal(); toast('🔓 اتشال القفل'); return render(); }
        if (!/^\d{4,8}$/.test(a)) return (e.textContent = 'الرقم لازم يكون من 4 لـ 8 أرقام');
        if (a !== b) return (e.textContent = 'الرقمين مش زي بعض');
        await setPin(a); unlocked = true; closeModal(); toast('🔒 اتفعّل القفل'); render();
      };
    });
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') hiddenAt = Date.now(); else if (pinInfo() && hiddenAt && Date.now() - hiddenAt > 5 * 60000) lockScreen(); });
  // ---------- التحديثات: البرنامج مش بيتحدث لوحده — بيظهر للمستخدم «تحديث جديد متوفر» وهو يختار ----------
  let swReg = null, updWaiting = null, updShown = false;
  const cmpV = (a, b) => { a = String(a || '0').split('.').map(Number); b = String(b || '0').split('.').map(Number); for (let i = 0; i < 3; i++) { const d = (a[i] || 0) - (b[i] || 0); if (d) return d; } return 0; };
  async function updInfo() { try { const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' }); if (r.ok) return await r.json(); } catch (e) {} return null; }
  function updLater() { try { return JSON.parse(localStorage.getItem('osta_upd_later') || '{}'); } catch (e) { return {}; } }
  async function offerUpdate(w, manual) {
    updWaiting = w; if (updShown) return; const info = (await updInfo()) || {};
    const v = String(info.version || ''); if (v && cmpV(v, APP_VERSION) <= 0 && !manual) return;
    const force = !!(info.min && cmpV(APP_VERSION, info.min) < 0);
    const lt = updLater(); if (!force && !manual && lt.v === v && Date.now() - (lt.t || 0) < 12 * 3600e3) return;
    updShown = true; const old = $('#updv'); if (old) old.remove();
    const notes = Array.isArray(info.notes) ? info.notes.filter(Boolean).slice(0, 8) : [];
    const d = document.createElement('div'); d.id = 'updv';
    d.innerHTML = '<div class="updc" role="dialog" aria-modal="true"><div class="updi"><svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v7m-3.2-3.2L12 14l3.2-3.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' +
      '<h2>تحديث جديد متوفر</h2>' + (v ? '<div class="updv"><span>نسختك ' + esc(APP_VERSION) + '</span><b>← النسخة ' + esc(v) + '</b></div>' : '') +
      (notes.length ? '<div class="updn"><b>الجديد في التحديث:</b><ul>' + notes.map(n => '<li>' + esc(n) + '</li>').join('') + '</ul></div>' : '<p>يتوفر إصدار جديد فيه تحسينات ومميزات جديدة تخلّي شغلك أسهل.</p>') +
      '<p class="upds">🔒 شغلك وعملاءك وحساباتك مش هيتأثروا بالتحديث.</p>' + (force ? '<p class="updf">⚠️ التحديث ده مهم ولازم يتعمل علشان البرنامج يكمّل شغل.</p>' : '') +
      '<button class="btn pri big" data-updgo>تحديث الآن</button>' + (force ? '' : '<button class="updl" data-updlater>لاحقاً</button>') + '</div>';
    document.body.appendChild(d);
    d.querySelector('[data-updgo]').onclick = () => {
      const b = d.querySelector('[data-updgo]'); b.disabled = true; b.textContent = '⏳ جاري التحديث…';
      try { localStorage.removeItem('osta_upd_later'); } catch (e) {}
      if (updWaiting) updWaiting.postMessage('skip'); setTimeout(() => location.reload(), 4000);
    };
    const l = d.querySelector('[data-updlater]'); if (l) l.onclick = () => { try { localStorage.setItem('osta_upd_later', JSON.stringify({ v, t: Date.now() })); } catch (e) {} d.remove(); updShown = false; toast('تقدر تحدّث في أي وقت من الإعدادات'); if (current && current.indexOf('/settings') === 0) render(); };
  }
  async function checkUpdate() {
    if (!swReg) return toast('التحديث بيشتغل من البرنامج المتثبت بس');
    toast('🔎 بندوّر على تحديث…');
    try { await swReg.update(); } catch (e) {}
    setTimeout(() => { if (swReg.waiting && navigator.serviceWorker.controller) { updShown = false; offerUpdate(swReg.waiting, true); } else if (swReg.installing) toast('⏳ التحديث بينزل… استنى ثواني'); else toast('✅ انت على آخر نسخة (' + APP_VERSION + ')'); }, 1500);
  }
  async function whatsNew(prev) {
    const info = await updInfo(); const notes = info && info.version === APP_VERSION && Array.isArray(info.notes) ? info.notes.filter(Boolean).slice(0, 8) : [];
    if (!notes.length) return toast('✅ البرنامج اتحدث لنسخة ' + APP_VERSION);
    modal('<h3>✅ البرنامج اتحدث لنسخة ' + esc(APP_VERSION) + '</h3><div class="updn"><b>الجديد:</b><ul>' + notes.map(n => '<li>' + esc(n) + '</li>').join('') + '</ul></div><div class="mbtns"><button class="btn pri" data-c>تمام</button></div>', w => { w.querySelector('[data-c]').onclick = closeModal; });
  }
  function on(sel, ev, fn) { app().querySelectorAll(sel).forEach(el => el.addEventListener(ev, e => fn(e, el))); }
  function logoSvg(s) { return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#1d3557"/><path d="M14 14h10v26h26v10H14z" fill="#f4a134"/><g stroke="#1d3557" stroke-width="2.5"><path d="M14 22h5M14 30h7M14 38h5M32 50v-5M40 50v-7M48 50v-5"/></g><circle cx="44" cy="22" r="7" fill="none" stroke="#e9eef5" stroke-width="3.5"/></svg>'; }

  // ---------- helpers on data ----------
  let stamp = 0; const calcCache = new Map();
  function jobCalc(j, o) {
    if (o) return E.computeJob(j, db, o);
    const sig = stamp + '|' + JSON.stringify(j); const hit = calcCache.get(j.id);
    if (hit && hit.sig === sig) return hit.r;
    const r = E.computeJob(j, db, { useRemnants: j.useRemnants !== false && proOK('rem') }); calcCache.set(j.id, { sig, r }); return r;
  }
  function custName(id) { const c = db.customers[id]; return c ? c.name : ''; }
  function waPhone(p) { p = String(p || '').replace(/[^0-9]/g, ''); if (p.startsWith('00')) p = p.slice(2); if (p.startsWith('01') && p.length === 11) p = '2' + p; return p; }
  function matOptions(filterKind) {
    const ms = myM().filter(m => !filterKind || filterKind.includes(m.kind));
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
    const TSEC = { '/calc': 'calc', '/customers': 'customers', '/stock': 'stock', '/workers': 'workers', '/cash': 'cash', '/templates': 'templates' };
    for (let i = tiles.length - 1; i >= 0; i--) if (TSEC[tiles[i][0]] && hid(TSEC[tiles[i][0]])) tiles.splice(i, 1);
    page(db.settings.shopName || 'الأسطى', annBox() + proHint() + (st.trial ? '<a class="banner" href="#/license">⏳ فترة تجربة: باقي ' + st.daysLeft + ' يوم — اضغط للتفعيل</a>' : (st.licensed && !st.life && st.daysLeft <= 7 ? '<a class="banner" href="#/license">⚠️ الترخيص باقي عليه ' + st.daysLeft + ' يوم</a>' : '')) +
      '<section class="hero"><div><button class="hk hkb" data-crafts>' + esc(db.spec.icon || '') + ' ' + esc(db.spec.name) + (multi() || craftGate() || cfg().allowSpecChange ? ' <span class="hkd">' + (multi() ? '⇄' : '▾') + '</span>' : '') + '</button><div class="hs">أهلاً ' + esc((db.profile.name || '').split(' ')[0]) + ' • مقاسات • تقطيع • تسعير • متابعة</div></div>' + logoSvg(54) + '</section>' +
      (hisnFirst() ? hisnHomeCard() : '') +
      (smartTpls().length ? '<a class="smartbtn" href="#/smart"><span class="sbi">' + aiIcon(46) + '</span><span><b>الأسطى الذكي</b><small>اختار الشغل واكتب المقاس… والبرنامج يطلّعلك القطع والخامات والتقطيع</small></span><span class="sba">‹</span></a>' : '') +
      (hisnFirst() ? '' : hisnHomeCard()) +
      '<div class="stats"><a class="stat" href="#/jobs"><b>' + active.length + '</b><span>شغل جاري</span></a><a class="stat" href="#/customers"><b>' + fmt(due) + '</b><span>مستحق عند العملاء</span></a><a class="stat" href="#/cash"><b class="' + (inc - out < 0 ? 'neg' : '') + '">' + fmt(inc - out) + '</b><span>صافي الشهر</span></a></div>' +
      '<div class="tiles">' + tiles.map(t => '<a class="tile t-' + t[3] + '" href="#' + t[0] + '"><i>' + t[1] + '</i><span>' + t[2] + '</span></a>').join('') + '</div>' +
      '<h2 class="sec">مواعيد التسليم القريبة</h2>' + (soon.length ? '<div class="list">' + soon.map(jobCard).join('') + '</div>' : '<div class="empty">مفيش مواعيد تسليم مسجلة</div>'),
      { action: '⚙️', onAction: () => go('/settings') });
    on('[data-crafts]', 'click', () => multi() ? craftSheet() : go('/crafts'));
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
      const vals = r.tpl.smart ? fmt(r.ex.vars.W) + '×' + fmt(r.ex.vars.H) + ' • ' + valText(r.tpl, r.ex.vars) : r.tpl.inputs.map(i => i.label + ' ' + optText(i, r.ex.vars[i.k])).join(' • ');
      h += '<div class="card item"><div class="ih"><span class="iic">' + esc(r.tpl.icon || '▫️') + '</span><div class="it"><b>' + esc(r.it.label ? r.it.label + ' — ' : '') + esc(r.tpl.name) + '</b><small>' + esc(vals) + '</small></div><span class="qty">×' + (r.it.qty || 1) + '</span></div>' +
        '<details><summary>القطع (' + r.ex.pieces.reduce((s, p) => s + p.qty, 0) + ')</summary><table class="tbl">' + r.ex.pieces.map(p => '<tr><td>' + esc(p.name) + '</td><td>' + (p.len !== undefined ? fmt(p.len) + ' سم' + (p.angle ? ' <small>' + esc(p.angle) + '</small>' : '') : sz(p.w, p.h)) + '</td><td>×' + p.qty + '</td><td><small>' + esc((db.materials[p.mat] || {}).name || '') + '</small></td></tr>').join('') + '</table></details>' +
        '<div class="ibtns"><button class="btn sm ghost" data-ied="' + r.idx + '">✏️ تعديل</button><button class="btn sm ghost" data-idup="' + r.idx + '">⧉ تكرار</button><button class="btn sm ghost danger" data-idel="' + r.idx + '">🗑️</button></div></div>';
    });
    (j.manual || []).forEach((p, i) => {
      const m = db.materials[p.mat] || {};
      h += '<div class="card item"><div class="ih"><span class="iic">✋</span><div class="it"><b>' + esc(p.name || 'قطعة يدوية') + '</b><small>' + esc(m.name || '') + ' — ' + (m.kind === 'bar' ? fmt(p.len) + ' سم' : m.kind === 'sheet' ? sz(p.w, p.h) : 'كمية') + '</small></div><span class="qty">×' + (p.qty || 1) + '</span></div><div class="ibtns"><button class="btn sm ghost" data-med="' + i + '">✏️ تعديل</button><button class="btn sm ghost danger" data-mdel="' + i + '">🗑️</button></div></div>';
    });
    h += '</div>' + (j.items.some(i => isK(db.templates[i.tplId])) ? '<a class="btn dark big" href="#/kitchen/' + j.id + '">🍳 مصمم المطبخ</a>' : '') + (smartTpls().length ? '<button class="btn dark big" data-smart>' + aiIcon(22) + ' الأسطى الذكي</button>' + (j.items.some(i => (db.templates[i.tplId] || {}).smart) ? '<a class="btn ghost" href="#/smartrep/' + j.id + '">📊 تقارير الأسطى الذكي</a>' : '') : '') + '<div class="row2"><button class="btn pri big" data-add>➕ إضافة بند بالمقاس</button><button class="btn ghost" data-man>✋ قطعة يدوية</button></div>';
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
    const tpls = myT();
    modal('<h3>اختار نوع الشغل</h3><div class="tgrid">' + (tpls.length ? tpls.map(t => '<button class="tcard" data-tpl="' + t.id + '"><i>' + esc(t.icon || '▫️') + '</i><span>' + esc(t.name) + '</span></button>').join('') : '<div class="empty">مفيش قوالب. اعمل قالب من صفحة القوالب</div>') + '</div><div class="mbtns"><button class="btn ghost" data-c>إلغاء</button></div>', w => {
      w.querySelectorAll('[data-tpl]').forEach(b => { b.onclick = () => { const t = db.templates[b.dataset.tpl]; if (t.smart) smartUnitForm(j, t, undefined, () => routes.job(j.id)); else itemForm(j, t); }; });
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
  function cutBlocks(c, compact, only) {
    let h = '';
    const ids = Object.keys(c.cuts).filter(mid => !only || (only === 'bar' ? c.cuts[mid].kind === 'bar' : c.cuts[mid].kind !== 'bar'));
    if (!ids.length) return '<div class="empty">' + (only === 'bar' ? 'مفيش أعواد في المشروع ده' : only === 'sheet' ? 'مفيش ألواح في المشروع ده' : 'مفيش قطع لسه. ضيف مقاسات الأول.') + '</div>';
    ids.forEach(mid => {
      const m = db.materials[mid] || { name: mid }; const r = c.cuts[mid];
      if (r.kind === 'bar') {
        const k = (m.kerfMm !== undefined && m.kerfMm !== '' ? toNum(m.kerfMm) : toNum(db.settings.kerfMm)) / 10;
        h += '<div class="card cut"><div class="ch"><b>' + esc(m.name) + '</b><span>' + r.newBars + ' عود ' + m.length + ' سم' + (r.usedRemnants.length ? ' + ' + r.usedRemnants.length + ' بواقي' : '') + (r.kg ? ' • ' + fmt(r.kg) + ' كجم' : '') + '</span></div><div class="cm">إجمالي الأطوال ' + fmt(r.totalLen / 100) + ' م • الهالك ' + r.wastePct + '%' + (r.keptRemnants.length ? ' • بواقي تتشال: ' + r.keptRemnants.map(fmt).join('، ') : '') + '</div>';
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
    const ac = only ? [] : Object.keys(c.accs);
    if (ac.length) h += '<div class="card cut"><div class="ch"><b>الإكسسوارات والخامات</b></div><table class="tbl">' + ac.map(mid => '<tr><td>' + esc((db.materials[mid] || {}).name || mid) + '</td><td><b>' + fmt(c.accs[mid]) + '</b> ' + esc((db.materials[mid] || {}).unit || '') + '</td></tr>').join('') + '</table></div>';
    return h;
  }
  function jobCutTab(j, c) {
    return remBox(j) + wasteReport(c) + cutBlocks(c) +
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
      '<tr class="sub"><td>إجمالي الخامات</td><td>' + fmt(c.matCost) + '</td></tr><tr><td>المصنعية <a class="noprint lrlink" href="#/settings/labor">✏️ سعرك</a></td><td>' + fmt(c.labor) + '</td></tr>' +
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
    on('[data-ied]', 'click', (e, el) => { const it = j.items[+el.dataset.ied]; const t = db.templates[it.tplId]; if (t && t.smart) smartUnitForm(j, t, +el.dataset.ied, () => routes.job(id)); else if (t) itemForm(j, t, +el.dataset.ied); });
    on('[data-smart]', 'click', () => { smartCtx.jobId = id; go('/smart'); });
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
      '<div class="doc"><div class="dh"><div><h2>' + esc(S.shopName) + '</h2><div>' + esc(S.shopAddress) + '</div><div>' + esc(S.shopPhone) + '</div></div>' + shopLogo(52) + '</div>' +
      '<div class="dt">عرض سعر رقم ' + j.no + '</div><div class="dmeta"><span>العميل: <b>' + esc(cu.name || '—') + '</b></span><span>التاريخ: ' + fdate(today()) + '</span><span>الشغلانة: ' + esc(j.title) + '</span>' + (j.address ? '<span>العنوان: ' + esc(j.address) + '</span>' : '') + '</div>' +
      '<table class="dtbl"><thead><tr><th>#</th><th>البيان</th><th>المقاس</th><th>العدد</th><th>الإجمالي</th></tr></thead><tbody>' +
      c.itemRows.map((r, i) => '<tr><td>' + (i + 1) + '</td><td>' + (r.tpl.smart ? '<div class="qimg">' + drawUnit(r.tpl, r.ex.vars, 70, 56, false) + '</div>' : '') + esc((isK(r.tpl) ? KCAT[r.tpl.smart.k.cat] + ' — ' : '') + r.tpl.name) + (r.it.label ? '<small>' + esc(r.it.label) + '</small>' : '') + '</td><td>' + sz(...r.tpl.inputs.filter(x => ['W', 'H', 'D'].includes(x.k)).map(x => r.ex.vars[x.k])) + '</td><td>' + (r.it.qty || 1) + '</td><td>' + fmt(pr[i]) + '</td></tr>').join('') +
      (pr.manual ? '<tr><td>' + (c.itemRows.length + 1) + '</td><td>قطع وخامات إضافية</td><td></td><td></td><td>' + fmt(pr.manual) + '</td></tr>' : '') +
      (j.extras || []).map(e => '<tr><td></td><td>' + esc(e.name) + '</td><td></td><td></td><td>' + fmt(e.amount) + '</td></tr>').join('') +
      '</tbody></table>' +
      (quoteDetail ? '<table class="dtbl sm"><thead><tr><th>الخامة</th><th>الكمية</th></tr></thead><tbody>' + c.costRows.map(r => '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.qtyText) + '</td></tr>').join('') + '</tbody></table>' : '') +
      (j.items.some(i => isK(db.templates[i.tplId])) ? '<div class="qkel"><b>واجهة المطبخ</b>' + kColSummary(j) + kElevation(j, 700, 1) + (kLayout(j).isL ? kElevation(j, 700, 2) : '') + '</div>' : '') +
      '<div class="dsum">' + (c.discount ? '<div><span>خصم</span><b>' + fmt(c.discount) + '</b></div>' : '') + '<div class="big"><span>الإجمالي</span><b>' + money(c.total) + '</b></div>' + (c.paid ? '<div><span>المدفوع</span><b>' + fmt(c.paid) + '</b></div><div><span>الباقي</span><b>' + fmt(c.due) + '</b></div>' : '') + '</div>' +
      (S.quoteNote ? '<div class="dnote">' + esc(S.quoteNote) + '</div>' : '') + madeWith() + '</div>', { back: '/job/' + id });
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
    const mats = myM().filter(m => m.kind === calc.mode);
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
  let stockKind = 'bar', stockQ = '', stockBr = '';
  // ---------- price list as CSV (opens in Excel): export, edit prices, import back ----------
  function csvParse(txt) {
    txt = String(txt || '').replace(/^\uFEFF/, ''); const first = txt.split(/\r?\n/)[0] || ''; const sep = (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ';' : (first.indexOf('\t') >= 0 ? '\t' : ',');
    const rows = []; let row = [], cur = '', q = false;
    for (let i = 0; i < txt.length; i++) { const ch = txt[i];
      if (q) { if (ch === '"') { if (txt[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
      else if (ch === '"') q = true; else if (ch === sep) { row.push(cur); cur = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && txt[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; } else cur += ch; }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); } return rows.filter(r => r.some(x => String(x).trim() !== ''));
  }
  const csvCell = v => { v = String(v == null ? '' : v); return /[",;\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  function pricesExport(list, name) {
    const unit = m => m.priceMode === 'kg' ? 'كجم' : m.kind === 'bar' ? (m.priceMode === 'm' ? 'متر' : 'عود') : m.kind === 'sheet' ? (m.priceMode === 'm2' ? 'م²' : 'لوح') : (m.unit || 'قطعة');
    const txt = '\uFEFF' + [['id', 'الخامة', 'الكود', 'السعر لكل', 'السعر']].concat(list.map(m => [m.id, m.name, m.code || '', unit(m), toNum(m.price) || ''])).map(r => r.map(csvCell).join(',')).join('\r\n');
    const blob = new Blob([txt], { type: 'text/csv;charset=utf-8' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast('اتحفظ ملف الأسعار — افتحه في Excel وعدّل عمود السعر');
  }
  function pricesImport(apply) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.csv,text/csv,.txt';
    inp.onchange = () => { const f = inp.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => { const rows = csvParse(rd.result); if (!rows.length) return toast('الملف فاضي');
      const head = rows[0].map(x => String(x).trim()); const iId = head.indexOf('id'), iName = head.findIndex(x => /الخامة|name/i.test(x)), iPrice = head.findIndex(x => /^السعر$|price/i.test(x));
      if (iPrice < 0 || (iId < 0 && iName < 0)) return toast('لازم يكون في الملف عمود «السعر» وعمود «id» أو «الخامة»');
      const n = apply(rows.slice(1).map(r => ({ id: iId >= 0 ? String(r[iId] || '').trim() : '', name: iName >= 0 ? String(r[iName] || '').trim() : '', price: toNum(String(r[iPrice] || '').replace(/[^\d.\-]/g, '')) })).filter(r => r.price > 0));
      toast('اتحدّث سعر ' + n + ' خامة'); }; rd.readAsText(f, 'utf-8'); };
    inp.click();
  }
  routes.stock = function () {
    const kinds = [['bar', '📏 عيدان'], ['sheet', '▭ ألواح'], ['acc', '🔩 إكسسوارات'], ['rem', '♻️ البواقي']];
    let h = '<div class="tabs">' + kinds.map(k => '<button class="tab' + (stockKind === k[0] ? ' on' : '') + '" data-k="' + k[0] + '">' + k[1] + '</button>').join('') + '</div>';
    if (stockKind === 'rem') {
      const rs = db.remnants;
      const g = {}; rs.forEach(r => { (g[r.mat] = g[r.mat] || []).push(r); });
      h += Object.keys(g).length ? Object.keys(g).map(mid => '<div class="card"><div class="ch"><b>' + esc((db.materials[mid] || {}).name || 'خامة محذوفة') + '</b><span>' + g[mid].length + ' باقي</span></div><div class="rems">' + g[mid].sort((a, b) => b.len - a.len).map(r => '<button class="rem" data-rdel="' + r.id + '">' + fmt(r.len) + ' سم ✕</button>').join('') + '</div></div>').join('') : '<div class="empty">مفيش بواقي متسجلة. البواقي بتتضاف لوحدها لما تخصم خامات شغلانة، أو ضيفها يدوي.</div>';
      h += '<button class="btn pri big" data-radd>➕ إضافة باقي</button>';
    } else {
      const all = myM().filter(m => m.kind === stockKind);
      const BRN = { mac: 'شريف علي حسن', ps: 'بي إس', valve: 'قالف', '': 'عام' };
      const brs = [...new Set(all.map(m => m.brand || ''))];
      if (stockBr && stockBr !== '_' && !brs.includes(stockBr)) stockBr = '';
      const q = stockQ.trim().toLowerCase();
      let ms = all.filter(m => (!stockBr || (stockBr === '_' ? !m.brand : m.brand === stockBr)) && (!q || (m.name + ' ' + (m.code || '')).toLowerCase().includes(q)));
      ms.sort((a, b) => (toNum(b.stock) > 0) - (toNum(a.stock) > 0) || (a.brand ? 1 : 0) - (b.brand ? 1 : 0));
      const more = ms.length > 80; const shown = ms.slice(0, 80);
      if (all.length > 20) h += '<div class="sbar noprint"><input id="stq" type="search" placeholder="🔎 دوّر بالاسم أو الكود (مثلاً 4110 أو جامبو)" value="' + esc(stockQ) + '"></div>' + (brs.length > 1 ? '<div class="chips">' + [''].concat(brs.filter(Boolean)).map(b => '<button class="chip' + (stockBr === b ? ' on' : '') + '" data-sb="' + esc(b) + '">' + (b ? esc(BRN[b] || b) + ' (' + all.filter(m => (m.brand || '') === b).length + ')' : 'الكل') + '</button>').join('') + (brs.includes('') ? '<button class="chip' + (stockBr === '_' ? ' on' : '') + '" data-sb="_">' + BRN[''] + '</button>' : '') + '</div>' : '');
      h += shown.length ? '<div class="list">' + shown.map(m => '<a class="card mrow" href="#/mat/' + m.id + '"><div><b>' + esc(m.name) + '</b><small>' + (m.kind === 'bar' ? m.length + ' سم' : m.kind === 'sheet' ? sz(m.w, m.h) + ' سم' : esc(m.unit || '')) + ' • ' + (toNum(m.price) ? fmt(m.price) + ' ' + priceUnit(m) : '<span class="neg">بدون سعر</span>') + '</small></div><span class="stk' + (toNum(m.stock) <= 0 ? ' low' : '') + '">' + fmt(m.stock) + '<small>' + stockUnit(m) + '</small></span></a>').join('') + '</div>' + (more ? '<p class="hint">ظاهر أول 80 من ' + ms.length + ' — اكتب في البحث أو اختار الشركة عشان توصل للباقي</p>' : '') : '<div class="empty">' + (q || stockBr ? 'مفيش نتايج للبحث ده' : 'مفيش خامات هنا') + '</div>';
      h += '<button class="btn pri big" data-madd>➕ خامة جديدة</button>';
      h += '<div class="card noprint"><div class="ch"><b>📊 الأسعار في Excel</b><small>صدّر الأسعار، عدّلها في Excel، ورجّعها مرة واحدة</small></div><div class="fgrid"><button class="btn ghost half" data-pexp>⬇️ تصدير الأسعار</button><button class="btn ghost half" data-pimp>⬆️ استيراد الأسعار</button></div></div>';
    }
    page('المخزن والخامات', h);
    on('[data-k]', 'click', (e, el) => { stockKind = el.dataset.k; routes.stock(); });
    on('[data-madd]', 'click', () => matForm({ kind: stockKind }));
    on('[data-pexp]', 'click', () => pricesExport(myM().sort((a, b) => (a.kind > b.kind ? 1 : -1)), 'أسعار-الأسطى-' + today() + '.csv'));
    on('[data-pimp]', 'click', () => pricesImport(rows => { let n = 0; const byName = {}; Object.values(db.materials).forEach(m => { byName[m.name] = m; }); rows.forEach(r => { const m = (r.id && db.materials[r.id]) || byName[r.name]; if (m) { m.price = r.price; m.priceSet = 1; n++; } }); save(); routes.stock(); return n; }));
    on('[data-sb]', 'click', (e, el) => { stockBr = el.dataset.sb; routes.stock(); });
    const sq = document.getElementById('stq'); if (sq) { let tmo; sq.addEventListener('input', () => { clearTimeout(tmo); tmo = setTimeout(() => { stockQ = sq.value; routes.stock(); const n = document.getElementById('stq'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, 300); }); }
    on('[data-rdel]', 'click', (e, el) => confirmBox('حذف الباقي ده؟', () => { db.remnants = db.remnants.filter(r => r.id !== el.dataset.rdel); save(); routes.stock(); }));
    on('[data-radd]', 'click', () => form('إضافة باقي', [{ k: 'mat', label: 'الخامة', type: 'select', options: matOptions(['bar']) }, { k: 'len', label: 'الطول (سم)', type: 'num', req: true }, { k: 'qty', label: 'العدد', type: 'num', value: 1 }], v => { for (let i = 0; i < Math.max(1, v.qty || 1); i++) db.remnants.push({ id: uid(), mat: v.mat, len: v.len }); save(); closeModal(); routes.stock(); return false; }));
  };
  const priceUnit = m => m.priceMode === 'kg' ? 'للكيلو' : m.kind === 'bar' ? (m.priceMode === 'm' ? 'للمتر' : 'للعود') : m.kind === 'sheet' ? (m.priceMode === 'm2' ? 'للمتر²' : 'للوح') : 'لل' + esc(m.unit || 'وحدة');
  const stockUnit = m => m.kind === 'bar' ? 'عود' : m.kind === 'sheet' ? 'لوح' : esc(m.unit || '');
  function matForm(m) {
    const isNew = !m.id; const k = m.kind;
    const f = [{ k: 'name', label: 'اسم الخامة', value: m.name, req: true }];
    if (isNew) f.push({ k: 'kind', label: 'النوع', type: 'select', options: [{ v: 'bar', t: 'عود (قطاع/ماسورة)' }, { v: 'sheet', t: 'لوح' }, { v: 'acc', t: 'إكسسوار / خامة بالعدد' }], value: k, half: true });
    f.push({ k: 'length', label: 'طول العود (سم)', type: 'num', value: m.length || 600, half: true, x: 'bar' },
      { k: 'w', label: 'عرض اللوح (سم)', type: 'num', value: m.w || 244, half: true, x: 'sheet' }, { k: 'h', label: 'طول اللوح (سم)', type: 'num', value: m.h || 122, half: true, x: 'sheet' },
      { k: 'unit', label: 'الوحدة', value: m.unit || 'قطعة', half: true, x: 'acc' },
      { k: 'price', label: 'السعر', type: 'num', value: m.price, half: true },
      { k: 'pmBar', label: 'التسعير', type: 'select', options: [{ v: 'bar', t: 'بالعود الكامل' }, { v: 'm', t: 'بالمتر المستخدم' }, { v: 'kg', t: 'بالكيلو (الوزن)' }], value: m.priceMode || 'bar', half: true, x: 'bar' },
      { k: 'pmSheet', label: 'التسعير', type: 'select', options: [{ v: 'sheet', t: 'باللوح الكامل' }, { v: 'm2', t: 'بالمتر المربع' }, { v: 'kg', t: 'بالكيلو (الوزن)' }], value: m.priceMode || 'sheet', half: true, x: 'sheet' },
      { k: 'weight', label: 'الوزن (كجم للمتر / للمتر²)', type: 'num', value: m.weight || '', half: true, x: 'barsheet' },
      { k: 'stock', label: 'الرصيد الحالي', type: 'num', value: m.stock || 0, half: true },
      { k: 'kerfMm', label: 'سُمك السلاح مم (فاضي = الافتراضي)', type: 'num', value: m.kerfMm, half: true, x: 'barsheet' },
      { k: 'grain', label: 'ممنوع لف القطعة (اتجاه العرق / النقشة)', type: 'check', value: m.grain, x: 'sheet' });
    form(isNew ? 'خامة جديدة' : 'تعديل خامة', f, v => {
      const kind = isNew ? v.kind : k; const id = m.id || uid();
      const o = Object.assign({}, m, { id, name: v.name, kind, src: m.src || 'user', price: toNum(v.price), stock: toNum(v.stock) }); if (isNew) o.ind = db.spec.id; if (toNum(v.price) !== toNum(m.price)) o.priceSet = true;
      if (kind === 'bar') { if (!(v.length > 0)) return 'اكتب طول العود'; o.length = v.length; o.priceMode = v.pmBar; o.kerfMm = v.kerfMm; o.weight = toNum(v.weight); }
      if (kind === 'sheet') { if (!(v.w > 0 && v.h > 0)) return 'اكتب مقاس اللوح'; o.w = v.w; o.h = v.h; o.priceMode = v.pmSheet; o.kerfMm = v.kerfMm; o.grain = v.grain; o.weight = toNum(v.weight); }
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
    const ts = myT();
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

  // ================= SMART WORKSHOP (الأسطى الذكي) =================
  const SMART_TYPES = [
    { id: 'slide', name: 'منزلق (جرار)', sub: 'شبابيك وأبواب جرار' },
    { id: 'hinged', name: 'مفصلي / قلاب', sub: 'شبابيك مفصلي وقلاب' },
    { id: 'tilt', name: 'قلاب وشفاط', sub: 'شبابيك الحمامات والمطابخ' },
    { id: 'door', name: 'أبواب', sub: 'أبواب بلكونة وحمامات ومطابخ' },
    { id: 'shutter', name: 'شيش حصيرة', sub: 'شيش بالصندوق والمجرى' },
    { id: 'fold', name: 'أكورديون (بي فولد)', sub: 'أبواب بتتطبق على بعض' },
    { id: 'cwall', name: 'كرتن وول', sub: 'واجهات زجاج ستيك وستراكشر' },
    { id: 'apergola', name: 'برجولات ألومنيوم', sub: 'ثابتة وبيوكلايمتك بموتور' },
    { id: 'ascreen', name: 'سواتر ألومنيوم', sub: 'شرائح Z وبيضاوي وديكور' },
    { id: 'arail', name: 'درابزين ألوميتال', sub: 'أسياخ وزجاج ومخرم' },
    { id: 'apart', name: 'قواطيع مكاتب', sub: 'سنجل ودبل بستارة' },
    { id: 'gdoor', name: 'أبواب سيكوريت', sub: 'ضلفة وضلفتين ببتش وسوستة' },
    { id: 'gfront', name: 'واجهات سيكوريت', sub: 'واجهات محلات وسبايدر' },
    { id: 'gpart', name: 'فواصل مكاتب', sub: 'فواصل زجاج بأبواب' },
    { id: 'grail', name: 'درابزين زجاج', sub: 'بلكونات وسلالم' },
    { id: 'shower', name: 'كابينة شاور', sub: 'كبائن شاور' },
    { id: 'groof', name: 'أسقف وسكاي لايت', sub: 'سكاي لايت ومظلات زجاج' },
    { id: 'mirror', name: 'مرايات', sub: 'مرايات وحيطان مرايات' },
    { id: 'gshelf', name: 'نيش وأرفف', sub: 'رفوف ونيش وضلف زجاج' },
    { id: 'gsheet', name: 'زجاج عادي', sub: 'ألواح وترابيزات وزجاج دبل' },
    { id: 'wardrobe', name: 'دواليب ودريسنج', sub: 'مفصلي وجرار ووحدات دريسنج' },
    { id: 'bedroom', name: 'غرف نوم', sub: 'سراير وكومودينو وتسريحة' },
    { id: 'wdoor', name: 'أبواب خشب', sub: 'أبواب داخلية بالحلق والبرواز' },
    { id: 'office', name: 'مكاتب ومكتبات', sub: 'مكاتب ومكتبات' },
    { id: 'units', name: 'وحدات ونيش', sub: 'تلفزيون وجزامة ودولاب حمام' },
    { id: 'clad', name: 'تجاليد وديكور', sub: 'بانوهات وشرائح WPC' },
    { id: 'wfloor', name: 'أرضيات وأسقف وبرجولات', sub: 'باركيه وأسقف خشب وبرجولات' },
    { id: 'wpanel', name: 'ألواح وترابيزات', sub: 'لوح بالمقاس وترابيزات' },
    { id: 'idoor', name: 'أبواب وبوابات', sub: 'أبواب حديد وبوابات وجراجات' },
    { id: 'iwin', name: 'حمايات', sub: 'حمايات شبابيك وبلكونات' },
    { id: 'irail', name: 'درابزين وسلالم', sub: 'درابزين وسلم مستقيم وحلزوني' },
    { id: 'ifence', name: 'أسوار وسواتر', sub: 'أسوار وسواتر أسطح' },
    { id: 'ishade', name: 'مظلات وبرجولات', sub: 'مظلات سيارات وبرجولات' },
    { id: 'istruct', name: 'هناجر وميزانين', sub: 'هناجر وأسقف وميزانين' },
    { id: 'iroll', name: 'أبواب رول', sub: 'صاج سحاب للمحلات والجراجات' },
    { id: 'ifurn', name: 'رفوف وأثاث حديد', sub: 'رفوف مخازن وقواعد ترابيزات' },
    { id: 'fixed', name: 'ثابت', sub: 'واجهات وزجاج ثابت' }
  ];
  const smartCtx = { jobId: '' };
  const smartTpls = type => myT().filter(t => t.smart && (!type || t.smart.type === type));
  const optText = (inp, v) => { if (inp.t === 'choice') { const c = (inp.ch || []).find(x => Number(x[0]) === Number(v)); return c ? c[1] : fmt(v); } if (inp.t === 'bool') return v ? 'نعم' : 'لا'; return fmt(v); };
  // send a wrong-deduction report to the owner on WhatsApp (system, sizes, choices and the pieces it gave)
  function reportWrong(c) {
    const rows = c.itemRows.filter(r => r.tpl && r.tpl.smart).map(r => Object.assign({ vars: r.ex.vars || E.buildVars(r.tpl, (r.it || {}).vals || {}) }, r)); if (!rows.length) return;
    form('🛠️ بلّغ عن تخصيم غلط', [{ k: 'i', label: 'الوحدة', type: 'select', value: 0, options: rows.map((r, i) => ({ v: i, t: (i + 1) + ') ' + r.tpl.name + ' — ' + fmt(r.vars.W) + ' × ' + fmt(r.vars.H) })) },
      { k: 'n', label: 'إيه الغلط؟ (مثلاً: الضلفة طلعت أطول 1 سم)', type: 'textarea', value: '' }], v => {
      const r = rows[toNum(v.i)] || rows[0]; const t = r.tpl; const ps = (r.ex.pieces || []).slice(0, 14).map(p => '- ' + p.name + ': ' + (p.len !== undefined ? fmt(p.len) : sz(p.w, p.h)) + ' ×' + p.qty).join('\n');
      const msg = '🛠️ بلاغ تخصيم — الأسطى ' + APP_VERSION + '\nالصنعة: ' + ((db.spec || {}).name || '') + '\nالسيستم: ' + t.name + ' (' + t.id + ')' + (t.smart.brand ? ' — ' + t.smart.brand : '') +
        '\nالمقاس: ' + fmt(r.vars.W) + ' × ' + fmt(r.vars.H) + '\nالاختيارات: ' + valText(t, r.vars) + '\nاللي طلع:\n' + ps + '\n\nالملاحظة: ' + (v.n || '—');
      window.open('https://wa.me/' + cfg().whatsapp + '?text=' + encodeURIComponent(msg), '_blank'); toast('شكراً! هنراجع التخصيم ونعدّله');
    }, { saveText: '📤 ابعت على واتساب' });
  }
  function valText(tpl, vars) {
    return tpl.inputs.map(i => {
      if (i.k === 'W' || i.k === 'H' || i.hide || i.adv) return null;
      const v = vars[i.k];
      if (i.t === 'bool') return v ? i.label : null;
      if (i.t === 'choice') return optText(i, v);
      if (!Number(v) && /0 =/.test(i.label)) return null;
      return i.label.replace(/\s*\(.*\)/, '') + ' ' + fmt(v);
    }).filter(Boolean).join(' • ');
  }

  // ---- unit drawing (SVG) ----
  // ---------- glass drawings (simple: panels, doors, mirrors, shelves) ----------
  const GLASS_TYPES = ['gdoor', 'gfront', 'gpart', 'grail', 'groof', 'mirror', 'gshelf', 'gsheet'];
  const isGlassT = t => !!t && (t.ind === 'glass' || /^g(m|n|p)_|^g(dorma|geze|hafele|kinlong|china)_/.test(t.id || ''));
  function glassDraw(tpl, V0, maxW, maxH, dims) {
    const V = k => toNum(V0[k]); const id = String(tpl.id || '').replace(/^g(dorma|geze|hafele|kinlong|china)_/, 'g_');
    const W = Math.max(1, V('W')), H = Math.max(1, V('H')); const R = [], P = []; let CW = W, CH = H, extra = '';
    const add = (x, y, w, h, k) => { if (w > 0 && h > 0) R.push({ x, y, w, h, k }); };
    const GC = V('GC'), tint = GC === 3 ? ['#d8b48a', '#f1dcc4'] : GC === 4 ? ['#9aa7b4', '#cfd6de'] : GC === 5 ? ['#e6f7ff', '#ffffff'] : ['#cfe8f7', '#eef8fe'];
    if (id === 'g__door' || id === 'g_door') { for (let i = 0; i < V('N'); i++) add(V('SG') + i * (V('LW') + V('MG')), V('BG'), V('LW'), V('LH'), 'door'); if (V('TR')) add(V('SG'), V('DHH'), W - 2 * V('SG'), H - V('DHH'), 'fix'); }
    else if (id === 'g_front' || id === 'g_part') {
      const nd = V('ND'), ns = Math.max(1, V('NS')), nl = nd ? Math.floor(ns / 2) : ns; let x = 0;
      for (let i = 0; i < nl; i++) { add(x, 0, V('PW'), V('PH'), 'fix'); x += V('PW') + V('JG'); }
      if (nd) { const x0 = x; for (let i = 0; i < nd; i++) add(x0 + V('SG') + i * (V('LW') + V('MG')), V('BG'), V('LW'), V('LH'), 'door'); if (V('TR')) add(x0, V('DH'), V('DO'), H - V('DH'), 'fix'); x = x0 + V('DO'); }
      for (let i = nl; i < ns; i++) { add(x, 0, V('PW'), V('PH'), 'fix'); x += V('PW') + V('JG'); }
      if (id === 'g_part' && V('SB')) extra = 'sb';
    } else if (id === 'g_spider') { for (let c = 0; c < V('C'); c++) for (let r = 0; r < V('R'); r++) add(c * (V('PW') + V('JG')), r * (V('PH') + V('JG')), V('PW'), V('PH'), 'spider'); }
    else if (id === 'g_rail') { const y0 = V('FX') === 1 ? V('SPH') : 0; for (let i = 0; i < V('NP'); i++) add(i * (V('PWd') + V('RG')), y0, V('PWd'), V('GH'), 'fix'); extra = 'rail'; }
    else if (id === 'g_stair') { CH = H + V('R'); const n = Math.max(1, V('NP')), dx = W / n, dy = V('R') / n, y0 = V('FX') === 1 ? V('SPH') : 0, gh = V('GH'); for (let i = 0; i < n; i++) P.push([[i * dx + 1, i * dy + y0], [(i + 1) * dx - 1, (i + 1) * dy + y0], [(i + 1) * dx - 1, (i + 1) * dy + y0 + gh], [i * dx + 1, i * dy + y0 + gh]]); extra = 'stair'; }
    else if (id === 'g_shd') add(V('WG'), V('BG'), V('DWl'), V('DHh'), 'door');
    else if (id === 'g_shfd') { const fl = V('HS') === 2; add(fl ? 0 : V('DW'), 0, V('FPw'), H, 'fix'); add(fl ? V('FPw') + V('JG') : V('WG'), V('BG'), V('DWl'), V('DHh'), 'door'); }
    else if (id === 'g_shc') { CW = W + V('D') * 0.45; if (V('CT') === 1) { add(0, 0, V('FPw'), H, 'fix'); add(V('FPw') + V('JG'), V('BG'), V('DWl'), V('DHh'), 'door'); } else add(V('WG'), V('BG'), V('DWl'), V('DHh'), 'door'); add(W, 0, V('D') * 0.45, H, 'side'); }
    else if (id === 'g_shs') { const n = V('N'), pw = V('PW'); if (n === 2) { add(0, 0, pw, H, 'fix'); add(W - pw, 0, pw, H, 'fix'); add(pw - V('OVL'), 0, pw, V('SHh'), 'slide'); add(W - 2 * pw + V('OVL'), 0, pw, V('SHh'), 'slide'); } else { add(0, 0, pw, H, 'fix'); add(W - pw, 0, pw, V('SHh'), 'slide'); } extra = 'tube'; }
    else if (id === 'g_shw' || id === 'g_shb') add(0, 0, V('PWd') || W, H, id === 'g_shb' && V('BT') === 2 ? 'door' : 'fix');
    else if (id === 'gm_mirror') add(0, 0, W, H, 'mirror' + (V('SH') || 1));
    else if (id === 'gm_wall') { for (let c = 0; c < V('NC'); c++) for (let r = 0; r < V('NR'); r++) add(c * W / V('NC'), r * H / V('NR'), V('PWt'), V('PHt'), 'mirror1'); }
    else if (id === 'gn_shelf') { const n = Math.max(1, V('N')); CH = n * 32; for (let i = 0; i < n; i++) add(0, i * 32 + 12, W, 3, 'shelf'); }
    else if (id === 'gn_niche') { add(0, 0, W, H, 'box'); const n = Math.max(0, V('NSH')); for (let i = 1; i <= n; i++) add(0.2, i * H / (n + 1), W - 0.4, 1.5, 'shelf'); if (V('MB')) R.unshift({ x: 0.2, y: 0.2, w: W - 0.4, h: H - 0.4, k: 'mirror1' }); const nl = V('NL'); for (let i = 0; i < nl; i++) add(V('DR') === 3 ? i * (W - V('LW')) : 0.3 + i * (V('LW') + 0.3), 0.3, V('LW'), V('LH'), V('DR') === 3 ? 'slide' : 'door'); }
    else if (id === 'gp_sky') { const nc = Math.max(1, V('NC')), nr = Math.max(1, V('NR')); for (let c = 0; c < nc; c++) for (let r = 0; r < nr; r++) add(c * W / nc + 1, r * H / nr + 1, W / nc - 2, H / nr - 2, 'fix'); }
    else if (id === 'gp_canopy') { CH = Math.max(80, H * 0.7); const n = Math.max(1, V('NP')); add(-4, 0, W + 8, CH, 'box'); for (let i = 0; i < n; i++) { add(i * W / n + 0.5, 10, W / n - 1, 6, 'fix'); add(i * W / n + W / n * 0.2, 16, 1.2, CH - 20, 'shelf'); add(i * W / n + W / n * 0.8, 16, 1.2, CH - 20, 'shelf'); } }
    else if (id === 'gp_table') add(0, 0, W, V('H2') || H, 'tbl' + (V('SH') || 1));
    else add(0, 0, W, H, V('GC') === 2 || V('GC') === 9 ? 'fix' : 'fix');
    const padL = dims ? 40 : 4, padT = dims ? 26 : 4, s = Math.min((maxW - padL - 6) / CW, (maxH - padT - 6) / CH), x0 = padL + ((maxW - padL - 6) - CW * s) / 2, y0 = padT + CH * s;
    const gid = 'gl' + Math.random().toString(36).slice(2, 7); const X = x => (x0 + x * s).toFixed(1), Y = y => (y0 - y * s).toFixed(1);
    let g = '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + tint[0] + '"/><stop offset=".6" stop-color="' + tint[1] + '"/><stop offset="1" stop-color="' + tint[0] + '"/></linearGradient>' +
      '<linearGradient id="' + gid + 'm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8eef4"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#b9c6d3"/></linearGradient>' +
      '<pattern id="' + gid + 'f" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#e3e8ee"/><circle cx="1.5" cy="1.5" r=".7" fill="#c3ccd6"/></pattern></defs>';
    const fill = k => /^mirror/.test(k) ? 'url(#' + gid + 'm)' : (GC === 2 && k !== 'box' ? 'url(#' + gid + 'f)' : 'url(#' + gid + ')');
    if (extra === 'tube') g += '<line x1="' + X(0) + '" y1="' + Y(H + 4) + '" x2="' + X(W) + '" y2="' + Y(H + 4) + '" stroke="#8a97a6" stroke-width="2.5"/>';
    R.forEach(r => {
      const x = +X(r.x), y = +Y(r.y + r.h), w = r.w * s, h = r.h * s;
      if (r.k === 'mirror2' || r.k === 'tbl2' || r.k === 'tbl3') g += '<ellipse cx="' + (x + w / 2).toFixed(1) + '" cy="' + (y + h / 2).toFixed(1) + '" rx="' + (w / 2).toFixed(1) + '" ry="' + (h / 2).toFixed(1) + '" fill="' + fill(r.k) + '" stroke="#5b6b7c" stroke-width="1.2"/>';
      else if (r.k === 'mirror3') { const rr = w / 2; g += '<path d="M' + x.toFixed(1) + ' ' + (y + h).toFixed(1) + 'V' + (y + Math.min(rr, h)).toFixed(1) + 'A' + rr.toFixed(1) + ' ' + rr.toFixed(1) + ' 0 0 1 ' + (x + w).toFixed(1) + ' ' + (y + Math.min(rr, h)).toFixed(1) + 'V' + (y + h).toFixed(1) + 'Z" fill="' + fill(r.k) + '" stroke="#5b6b7c" stroke-width="1.2"/>'; }
      else if (r.k === 'box') g += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>';
      else if (r.k === 'shelf') g += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + Math.max(2, h).toFixed(1) + '" fill="' + fill('fix') + '" stroke="#5b8fb3" stroke-width="1"/>';
      else g += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '"' + (r.k === 'tbl4' ? ' rx="' + Math.min(8, w / 6).toFixed(1) + '"' : '') + ' fill="' + (r.k === 'side' ? '#dbe7f0' : fill(r.k)) + '" stroke="' + (r.k === 'slide' ? '#3b6b8f' : '#5b6b7c') + '" stroke-width="' + (r.k === 'door' || r.k === 'slide' ? 1.6 : 1.1) + '"' + (r.k === 'slide' ? ' fill-opacity=".85"' : '') + '/>';
      if (/^mirror|^tbl/.test(r.k) && w > 20) g += '<path d="M' + (x + w * 0.2).toFixed(1) + ' ' + (y + h * 0.75).toFixed(1) + 'L' + (x + w * 0.45).toFixed(1) + ' ' + (y + h * 0.3).toFixed(1) + '" stroke="#fff" stroke-width="2" opacity=".8"/>';
      if (r.k === 'door' && w > 8) { const hx = x + w * 0.86; g += '<line x1="' + hx.toFixed(1) + '" y1="' + (y + h * 0.38).toFixed(1) + '" x2="' + hx.toFixed(1) + '" y2="' + (y + h * 0.62).toFixed(1) + '" stroke="#475569" stroke-width="2.2" stroke-linecap="round"/>' +
        '<rect x="' + (x + 1).toFixed(1) + '" y="' + (y + h - 5).toFixed(1) + '" width="7" height="4" fill="#94a3b8"/><rect x="' + (x + 1).toFixed(1) + '" y="' + (y + 1).toFixed(1) + '" width="7" height="4" fill="#94a3b8"/>' + (/^g_(door|front|part)$/.test(id) ? '<rect x="' + (x + 1).toFixed(1) + '" y="' + (y + h + 1.5).toFixed(1) + '" width="14" height="3" rx="1" fill="#475569"/>' : ''); }
      if (r.k === 'spider') [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(c => { g += '<circle cx="' + (x + c[0] * w).toFixed(1) + '" cy="' + (y + c[1] * h).toFixed(1) + '" r="2.4" fill="#64748b"/>'; });
      if (r.k === 'fix' && w > 14 && h > 14 && !/^tbl/.test(r.k)) g += '<path d="M' + (x + w * 0.18).toFixed(1) + ' ' + (y + h * 0.3).toFixed(1) + 'L' + (x + w * 0.32).toFixed(1) + ' ' + (y + h * 0.16).toFixed(1) + '" stroke="#fff" stroke-width="1.6" opacity=".9"/>';
    });
    P.forEach(pg => { g += '<polygon points="' + pg.map(p => X(p[0]) + ',' + Y(p[1])).join(' ') + '" fill="' + fill('fix') + '" stroke="#5b6b7c" stroke-width="1.1"/>'; });
    if (extra === 'rail' || extra === 'stair') { if (V('HR') === 1) g += extra === 'rail' ? '<line x1="' + X(0) + '" y1="' + Y(H) + '" x2="' + X(W) + '" y2="' + Y(H) + '" stroke="#8a97a6" stroke-width="3" stroke-linecap="round"/>' : '<line x1="' + X(0) + '" y1="' + Y(H) + '" x2="' + X(W) + '" y2="' + Y(H + V('R')) + '" stroke="#8a97a6" stroke-width="3" stroke-linecap="round"/>';
      g += extra === 'rail' ? '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(W) + '" y2="' + Y(0) + '" stroke="#475569" stroke-width="1.5"/>' : '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(W) + '" y2="' + Y(V('R')) + '" stroke="#475569" stroke-width="1.5"/>'; }
    if (extra === 'sb' && V('SBH') > 0) R.filter(r => r.k === 'fix' || r.k === 'door').forEach(r => { g += '<rect x="' + X(r.x) + '" y="' + Y(Math.min(r.y + r.h, 130 + V('SBH') / 2)) + '" width="' + (r.w * s).toFixed(1) + '" height="' + (V('SBH') * s).toFixed(1) + '" fill="url(#' + gid + 'f)" opacity=".9"/>'; });
    if (dims) g += '<text x="' + ((+X(0) + +X(W)) / 2).toFixed(1) + '" y="' + (padT - 10) + '" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">' + fmt(W) + '</text>' +
      '<text x="' + (padL - 8) + '" y="' + ((+Y(0) + +Y(H)) / 2).toFixed(1) + '" font-size="11" font-weight="700" text-anchor="middle" fill="#334155" transform="rotate(-90 ' + (padL - 8) + ' ' + ((+Y(0) + +Y(H)) / 2).toFixed(1) + ')">' + fmt(H) + '</text>';
    return '<svg class="udraw" viewBox="0 0 ' + maxW + ' ' + maxH + '" width="100%" style="max-width:' + maxW + 'px">' + g + '</svg>';
  }
  // ---------- wood drawings (simple fronts: doors, drawers, shelves) ----------
  const WOOD_TYPES = ['wardrobe', 'bedroom', 'wdoor', 'office', 'units', 'clad', 'wfloor', 'wpanel'];
  const isWoodT = t => !!t && !!t.smart && t.smart.type !== 'kitchen' && (t.ind === 'wood' || /^wf_|^w(blum|hettich|hafele|samet|china)_/.test(t.id || ''));
  function woodDraw(tpl, V0, maxW, maxH, dims) {
    const V = k => toNum(V0[k]); const id = String(tpl.id || '').replace(/^w(blum|hettich|hafele|samet|china)_/, 'w_');
    const W = Math.max(1, V('W')), H = Math.max(1, V('H')); const R = []; let CW = W, CH = H;
    const add = (x, y, w, h, k) => { if (w > 0 && h > 0) R.push({ x, y, w, h, k }); };
    const cols = (n, x0, y0, w, h, k) => { const lw = (w - (n + 1) * 0.4) / n; for (let i = 0; i < n; i++) add(x0 + 0.4 + i * (lw + 0.4), y0, lw, h, k); };
    const rows = (n, x0, y0, w, h, k) => { const lh = (h - (n + 1) * 0.4) / n; for (let i = 0; i < n; i++) add(x0, y0 + 0.4 + i * (lh + 0.4), w, lh, k); };
    if (id === 'w_ward') { add(0, 0, W, H, 'box'); const kb = V('KB'), tu = V('TU'); cols(V('N'), 0, kb, W, H - kb - tu, 'door'); if (tu) cols(V('N'), 0, H - tu, W, tu, 'door'); }
    else if (id === 'w_slide') { add(0, 0, W, H, 'box'); const n = V('N'), lw = V('LW'), df = V('DF'); for (let i = 0; i < n; i++) add(i * (W - lw) / Math.max(n - 1, 1), 2, lw, H - 4, df === 2 ? 'mirror' : df === 3 ? 'glass' : 'door'); }
    else if (id === 'w_dress') { add(0, 0, W, H, 'open'); const nd = V('NDR'), dh = V('DRH'); rows(nd, 2, V('KB'), W - 4, nd * dh, 'drawer'); const top = V('KB') + nd * dh; const ns = V('NSH'); for (let i = 1; i <= ns; i++) add(1.8, top + i * (H - top) / (ns + 1), W - 3.6, 1.8, 'shelf'); if (V('NR')) add(4, H - 30, W - 8, 1.2, 'rod'); }
    else if (id === 'w_drawers') { add(0, 0, W, H, 'box'); const c = V('COL'); for (let j = 0; j < c; j++) rows(V('NDR'), j * W / c + 0.3, 0, W / c - 0.6, H, 'drawer'); }
    else if (id === 'w_desk') { add(0, H - 3, W, 3, 'top'); add(0, 0, 2, H - 3, 'box'); add(W - 2, 0, 2, H - 3, 'box'); if (V('NDR')) rows(V('NDR'), W - V('PW'), 0, V('PW') - 2, H - 3, 'drawer'); if (V('MOD')) add(2, H - 38, W - 4 - (V('NDR') ? V('PW') : 0), 35, 'open'); }
    else if (id === 'w_tv') { const ph = V('PNL') ? V('PH') : 0; CH = H + (ph ? ph + 20 : 0); add(0, 0, W, H, 'box'); cols(V('N'), 0, 0, W, H, V('FT') === 2 ? 'drawer' : V('FT') === 3 ? 'open' : 'door'); if (ph) { add(W * 0.15, H + 10, W * 0.7, ph, 'panel'); add(W * 0.3, H + 10 + ph * 0.3, W * 0.4, ph * 0.45, 'tv'); } }
    else if (id === 'w_shoe') { add(0, 0, W, H, 'box'); const nc = V('NC'); for (let j = 0; j < nc; j++) { if (V('TY') === 1) rows(V('NF'), j * W / nc + 0.3, 0, W / nc - 0.6, H, 'flap'); else add(j * W / nc + 0.3, 0.3, W / nc - 0.6, H - 0.6, 'door'); } }
    else if (id === 'w_vanity') { const mh = V('MIR') ? 90 : 0; CH = H + mh; add(0, 0, W, H, 'box'); if (V('FT') === 2) rows(2, 0.3, 0, W - 0.6, H, 'drawer'); else cols(V('FT') === 3 ? 1 : 2, 0, 0, W, H, 'door'); if (mh) add(0, H + 20, W, 70, 'mirror'); }
    else if (id === 'w_book') { add(0, 0, W, H, 'open'); const nc = V('NC'), ld = V('LD') ? V('LDH') : 0; if (ld) cols(nc, 0, 0, W, ld, 'door'); for (let j = 0; j < nc; j++) for (let i = 1; i <= V('NSH'); i++) add(j * W / nc + 1.8, ld + i * (H - ld) / (V('NSH') + 1), W / nc - 3.6, 1.8, 'shelf'); for (let j = 1; j < nc; j++) add(j * W / nc - 0.9, 0, 1.8, H, 'shelf'); }
    else if (id === 'w_dresser') { CH = H + V('MH') + 15; add(0, H - 2, W, 2, 'top'); add(0, 0, W, H - 2, 'box'); if (V('NDR') > 3) { rows(V('NDR') / 2, 0.3, 0, W / 2 - 0.6, H - 2, 'drawer'); rows(V('NDR') / 2, W / 2 + 0.3, 0, W / 2 - 0.6, H - 2, 'drawer'); } else rows(V('NDR'), 0.3, 0, W - 0.6, H - 2, 'drawer'); const mw = V('MW'); if (V('MF')) add((W - mw) / 2 - 5, H + 5, mw + 10, V('MH') + 10, 'box'); add((W - mw) / 2, H + 10, mw, V('MH'), 'mirror'); }
    else if (id === 'wf_bed') { CW = W + 4; CH = V('HB') + 10; add(0, 0, W + 4, V('HB'), 'panel'); add(4, V('SH'), W - 4, 18, 'mattress'); add(0, 0, W + 4, V('SH'), 'top'); }
    else if (id === 'wf_door') { const ft = V('FT'); add(0, 0, W, H, 'frame'); add(ft, 0, W - 2 * ft, H - ft, 'open'); add(ft + 0.3, 1, V('LW'), V('LH'), 'wdoor'); if (V('GLS')) add(W / 2 - (V('LW') - 16) / 2, H * 0.55, V('LW') - 16, 60, 'glass'); }
    else if (id === 'wf_clad') { if (V('TY') === 1) cols(Math.max(1, V('PN')), 0, 0, W, H, 'panel'); else { const n = Math.min(80, Math.ceil(W / Math.max(1, V('SW') + V('SG')))); for (let i = 0; i < n; i++) add(i * (V('SW') + V('SG')), 0, Math.min(V('SW'), W - i * (V('SW') + V('SG'))), H, 'slat'); } }
    else if (id === 'wf_floor') { const n = Math.min(40, Math.ceil(H / 19)); for (let i = 0; i < n; i++) { const off = (i % 3) * W / 7; for (let x = -off; x < W; x += W / 2.5) add(Math.max(0, x), i * H / n, Math.min(W / 2.5, W - Math.max(0, x)) - (x < 0 ? -x : 0), H / n, 'panel'); } }
    else if (id === 'wf_ceil') { if (V('TY') === 2) cols(3, 0, 0, W, H, 'panel'); else { const n = Math.min(60, Math.ceil(H / Math.max(V('SW'), 4))); for (let i = 0; i < n; i++) add(0, i * H / n + (V('TY') === 3 ? H / n * 0.35 : 0), W, V('TY') === 3 ? H / n * 0.3 : H / n - 0.6, 'slat'); } }
    else if (id === 'wf_pergola') { CH = H + 25; const np = V('NP') > 4 ? 3 : 2; for (let i = 0; i < np; i++) add(i * (W - 12) / (np - 1), 0, 12, H, 'slat'); add(0, H, W, 20, 'top'); const n = Math.min(40, V('NR')); for (let i = 0; i < n; i++) add(i * W / Math.max(n - 1, 1) - 2, H + 20, 5, 5, 'slat'); }
    else if (id === 'wf_table') { CH = V('TH'); add(0, V('TH') - 3, W, 3, 'top'); add(4, 0, 5, V('TH') - 3, 'box'); add(W - 9, 0, 5, V('TH') - 3, 'box'); add(9, V('TH') - 13, W - 18, 10, 'open'); }
    else add(0, 0, W, H, 'panel');
    const padL = dims ? 40 : 4, padT = dims ? 26 : 4, s = Math.min((maxW - padL - 6) / CW, (maxH - padT - 6) / CH), x0 = padL + ((maxW - padL - 6) - CW * s) / 2, y0 = padT + CH * s;
    const X = x => x0 + x * s, Y = y => y0 - y * s; const gid = 'wd' + Math.random().toString(36).slice(2, 7);
    let g = '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9d3b4"/><stop offset="1" stop-color="#d4b48c"/></linearGradient>' +
      '<linearGradient id="' + gid + 'm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8eef4"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#b9c6d3"/></linearGradient></defs>';
    const F = { box: '#f3e8d8', open: '#efe4d3', door: 'url(#' + gid + ')', drawer: 'url(#' + gid + ')', flap: 'url(#' + gid + ')', wdoor: 'url(#' + gid + ')', panel: 'url(#' + gid + ')', top: '#b98a5a', shelf: '#c9a77c',
      rod: '#94a3b8', mirror: 'url(#' + gid + 'm)', glass: '#d4ecfa', frame: '#a47148', slat: '#b07d4f', tv: '#1f2937', mattress: '#f8fafc' };
    R.forEach(r => {
      const x = X(r.x), y = Y(r.y + r.h), w = r.w * s, h = r.h * s;
      g += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '"' + (r.k === 'mattress' ? ' rx="' + Math.min(6, h / 3).toFixed(1) + '"' : '') + ' fill="' + (F[r.k] || '#e5e7eb') + '" stroke="' + (r.k === 'slat' ? '#8a5a2f' : '#7c5a3a') + '" stroke-width="' + (r.k === 'box' || r.k === 'open' ? 1.4 : 1) + '"/>';
      if ((r.k === 'door' || r.k === 'wdoor') && w > 8 && h > 20) { const hx = x + w * (r.k === 'wdoor' ? 0.85 : 0.82); g += '<line x1="' + hx.toFixed(1) + '" y1="' + (y + h * (r.k === 'wdoor' ? 0.5 : 0.42)).toFixed(1) + '" x2="' + hx.toFixed(1) + '" y2="' + (y + h * (r.k === 'wdoor' ? 0.56 : 0.58)).toFixed(1) + '" stroke="#475569" stroke-width="2" stroke-linecap="round"/>'; }
      if ((r.k === 'drawer' || r.k === 'flap') && w > 10 && h > 5) g += '<line x1="' + (x + w * 0.38).toFixed(1) + '" y1="' + (y + h * (r.k === 'flap' ? 0.25 : 0.5)).toFixed(1) + '" x2="' + (x + w * 0.62).toFixed(1) + '" y2="' + (y + h * (r.k === 'flap' ? 0.25 : 0.5)).toFixed(1) + '" stroke="#475569" stroke-width="2" stroke-linecap="round"/>';
      if (r.k === 'mirror' && w > 20) g += '<path d="M' + (x + w * 0.2).toFixed(1) + ' ' + (y + h * 0.7).toFixed(1) + 'L' + (x + w * 0.42).toFixed(1) + ' ' + (y + h * 0.3).toFixed(1) + '" stroke="#fff" stroke-width="2" opacity=".85"/>';
    });
    if (dims) g += '<text x="' + ((X(0) + X(W)) / 2).toFixed(1) + '" y="' + (padT - 10) + '" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">' + fmt(W) + '</text>' +
      '<text x="' + (padL - 8) + '" y="' + ((Y(0) + Y(H)) / 2).toFixed(1) + '" font-size="11" font-weight="700" text-anchor="middle" fill="#334155" transform="rotate(-90 ' + (padL - 8) + ' ' + ((Y(0) + Y(H)) / 2).toFixed(1) + ')">' + fmt(H) + '</text>';
    return '<svg class="udraw" viewBox="0 0 ' + maxW + ' ' + maxH + '" width="100%" style="max-width:' + maxW + 'px">' + g + '</svg>';
  }
  // ---------- iron drawings (simple frames, bars and sheets) ----------
  const IRON_TYPES = ['idoor', 'iwin', 'irail', 'ifence', 'ishade', 'istruct', 'iroll', 'ifurn'];
  const isIronT = t => !!t && !!t.smart && (t.ind === 'iron' || /^is_/.test(t.id || ''));
  function ironDraw(tpl, V0, maxW, maxH, dims) {
    const V = k => toNum(V0[k]); const id = String(tpl.id || ''); const W = Math.max(1, V('W')), H = Math.max(1, V('H')); let CW = W, CH = H;
    const R = [], L = []; const add = (x, y, w, h, k) => { if (w > 0 && h > 0) R.push({ x, y, w, h, k }); }; const ln = (x1, y1, x2, y2, k) => L.push([x1, y1, x2, y2, k || 'bar']);
    const bars = (x, y, w, h, s, horiz) => { const n = Math.min(60, Math.max(0, Math.ceil((horiz ? h : w) / Math.max(s, 3)) - 1)); for (let i = 1; i <= n; i++) { if (horiz) { const yy = y + i * h / (n + 1); ln(x, yy, x + w, yy); } else { const xx = x + i * w / (n + 1); ln(xx, y, xx, y + h); } } };
    if (id === 'is_door') { const ff = V('FF') || 4; add(0, 0, W, H, 'frame'); const dh = V('DHH'); const nl = V('NL') || 1, w1 = V('LW1'), w2 = V('LW2'); const lh = V('LH');
      const leaf = (x, w) => { add(x, V('BG'), w, lh, V('CV') <= 2 ? 'sheet' : 'leaf'); if (V('CV') === 3) bars(x + 3, V('BG') + 3, w - 6, lh - 6, V('S')); if (V('CV') === 4) { add(x, V('BG') + lh / 2, w, lh / 2, 'sheet'); bars(x + 3, V('BG') + 3, w - 6, lh / 2 - 3, V('S')); } };
      leaf(ff + 0.5, w1); if (nl === 2) leaf(ff + 1 + w1, w2); if (V('TOPL')) add(ff, dh, W - 2 * ff, H - dh - ff, 'sheet'); }
    else if (id === 'is_gate') { const nl = V('NL') || 1, lw = V('LW'), lh = V('LH'); CW = V('TY') === 2 ? lw + 10 : W; for (let i = 0; i < nl; i++) { const x = i * (lw + 1); add(x, V('BG'), lw, lh, V('CV') === 1 ? 'sheet' : 'leaf');
        if (V('CV') === 2 || V('CV') === 4) bars(x + 3, V('BG') + 3 + (V('CV') === 4 ? lh / 2 : 0), lw - 6, (V('CV') === 4 ? lh / 2 : lh) - 6, V('S')); if (V('CV') === 3) bars(x + 3, V('BG') + 3, lw - 6, lh - 6, V('S'), true); if (V('CV') === 4) add(x, V('BG'), lw, lh / 2, 'sheet'); }
      if (V('TY') === 2) ln(0, 0, CW, 0, 'track'); }
    else if (id === 'is_window') { add(0, 0, W, H, 'frame'); const n = V('N'); if (n) { const lw = (W - 6) / n; for (let i = 0; i < n; i++) { add(3 + i * lw, 3, lw, H - 6, 'poly'); ln(3 + i * lw + lw * (i % 2 ? 0.15 : 0.85), H * 0.45, 3 + i * lw + lw * (i % 2 ? 0.15 : 0.85), H * 0.55, 'rail'); } } else add(3, 3, W - 6, H - 6, 'poly'); if (V('BARS')) bars(3, 3, W - 6, H - 6, V('S')); }
    else if (id === 'is_armored') { const ft = V('FT') || 5; add(0, 0, W, H, 'frame'); add(ft, V('BG'), V('LW'), V('LH'), V('SK') ? 'board' : 'sheet'); ln(ft + V('LW') * 0.85, H * 0.45, ft + V('LW') * 0.85, H * 0.52, 'rail'); [0.25, 0.5, 0.75].forEach(f => ln(ft + V('LW') - 1, H * f, ft + V('LW') + 2, H * f, 'beam')); }
    else if (id === 'is_caravan') { add(0, 12, W, H, 'sheet'); add(0, 0, W, 12, 'post'); const nd = V('NDR'), nw = V('NWIN'); for (let i = 0; i < nd; i++) add(W * 0.1 + i * 110, 12, 90, 200, 'leaf'); for (let i = 0; i < nw; i++) add(W * 0.45 + i * (W * 0.5 / Math.max(nw, 1)), H * 0.5, 100, 80, 'poly'); CH = H + 14; }
    else if (id === 'is_waiting') { const np = Math.min(10, V('NP') || 2); for (let i = 0; i < np; i++) add(i * (W - 8) / Math.max(np - 1, 1), 0, 8, H, 'post'); add(0, H, W, 8, V('RF') === 1 ? 'poly' : 'sheet'); if (V('BKW')) add(0, 60, W, 150, 'poly'); if (V('BN')) add(10, 40, W - 20, 6, 'board'); CH = H + 10; }
    else if (id === 'is_guard') { add(0, 0, V('GW') || W, V('GH') || H, 'leaf'); bars(3, 3, (V('GW') || W) - 6, (V('GH') || H) - 6, V('S')); if (V('DS') === 2) bars(3, 3, (V('GW') || W) - 6, (V('GH') || H) - 6, V('S'), true); }
    else if (id === 'is_rail' || id === 'is_fence' || id === 'is_screen') { const np = Math.min(40, V('NP') || 2); for (let i = 0; i < np; i++) add(i * (W - 4) / Math.max(np - 1, 1), 0, 4, H, 'post'); ln(0, H, W, H, 'rail'); if (id !== 'is_screen') ln(0, 10, W, 10, 'bar');
      if (id === 'is_screen') add(0, 5, W, H - 5, V('TY') === 3 ? 'poly' : 'sheet'); else if (V('INF') === 3 || V('INF') === 4) add(4, 10, W - 8, H - 20, V('INF') === 4 && id === 'is_rail' ? 'poly' : 'sheet'); else if (V('INF') === 2 && id === 'is_rail') bars(0, 10, W, H - 10, (H - 10) / 4, true); else if (V('INF') === 2) add(4, 10, W - 8, H - 15, 'mesh'); else bars(0, 10, W, H - 10, Math.max(V('S'), W / 60)); }
    else if (id === 'is_stair' || id === 'is_spiral') { if (id === 'is_spiral') { add(W / 2 - 4, 0, 8, H, 'post'); const n = Math.min(30, V('NS') || 10); for (let i = 0; i < n; i++) { const y = (i + 1) * H / n; const a = i * 2 * Math.PI / Math.max(V('SPT'), 6); ln(W / 2, y, W / 2 + Math.cos(a) * W / 2, y, 'rail'); } }
      else { const n = Math.min(30, V('NS') || 10), run = V('RUN') || W; CW = run + 30; for (let i = 0; i < n; i++) add(i * run / n, (i + 1) * H / n - 3, run / n + 2, 3, 'sheet'); ln(0, 0, run, H, 'rail'); if (V('RL')) ln(0, 90, run, H + 90, 'bar'); CH = H + 95; } }
    else if (id === 'is_carport' || id === 'is_pergola' || id === 'is_shed') { const n = Math.min(12, (V('NPL') || V('NF') || 3)); const h = id === 'is_shed' ? H : H; for (let i = 0; i < Math.max(n, 2); i++) add(i * (W - 8) / Math.max(n - 1, 1), 0, 8, h, 'post');
      if (id === 'is_shed') { CH = H + V('RISE') + 5; ln(0, H, W / 2, H + V('RISE'), 'beam'); ln(W / 2, H + V('RISE'), W, H, 'beam'); } else { add(0, H, W, 10, id === 'is_pergola' ? 'beam' : 'sheet'); CH = H + 12; if (id === 'is_pergola') for (let i = 0; i <= Math.min(30, V('NR')); i++) ln(i * W / Math.max(V('NR'), 1), H + 10, i * W / Math.max(V('NR'), 1), H + 14, 'beam'); } }
    else if (id === 'is_mezz') { const nx = Math.min(10, V('NX') || 2); for (let i = 0; i < nx; i++) add(i * (W - 10) / Math.max(nx - 1, 1), 0, 10, H, 'post'); add(0, H, W, 20, 'beam'); CH = H + 22; }
    else if (id === 'is_roll') { add(0, H, W, 30, 'sheet'); add(0, 0, 6, H, 'post'); add(W - 6, 0, 6, H, 'post'); add(6, 0, W - 12, H, 'slat'); CH = H + 32; }
    else if (id === 'is_rack') { const nb = Math.min(10, V('NB') || 1), ns = Math.min(10, V('NS') || 1); CW = W * nb; for (let i = 0; i <= nb; i++) add(i * W - (i ? 4 : 0), 0, 4, H, 'post'); for (let j = 0; j < ns; j++) add(0, 10 + j * (H - 15) / Math.max(ns - 1, 1), CW, 3, 'sheet'); }
    else if (id === 'is_tbase') { add(0, H - 4, W, 4, 'board'); add(3, 0, 5, H - 4, 'post'); add(W - 8, 0, 5, H - 4, 'post'); ln(8, H - 8, W - 8, H - 8, 'bar'); if (V('LR')) ln(8, 15, W - 8, 15, 'bar'); }
    else add(0, 0, W, H, 'sheet');
    const padL = dims ? 40 : 4, padT = dims ? 26 : 4, s = Math.min((maxW - padL - 6) / CW, (maxH - padT - 6) / CH), x0 = padL + ((maxW - padL - 6) - CW * s) / 2, y0 = padT + CH * s;
    const X = x => x0 + x * s, Y = y => y0 - y * s;
    const F = { frame: 'none', leaf: '#f8fafc', sheet: '#94a3b8', post: '#334155', beam: '#475569', poly: '#cfe8f7', mesh: '#e2e8f0', slat: '#cbd5e1', board: '#b98a5a' };
    let g = '';
    R.forEach(r => { const x = X(r.x), y = Y(r.y + r.h), w = r.w * s, h = r.h * s; g += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + (F[r.k] || '#e2e8f0') + '" stroke="#1e293b" stroke-width="' + (r.k === 'frame' ? 2.4 : 1.3) + '"/>';
      if (r.k === 'slat' && h > 10) for (let yy = y + 4; yy < y + h; yy += 4) g += '<line x1="' + x.toFixed(1) + '" y1="' + yy.toFixed(1) + '" x2="' + (x + w).toFixed(1) + '" y2="' + yy.toFixed(1) + '" stroke="#64748b" stroke-width=".6"/>';
      if (r.k === 'mesh' && w > 10) for (let xx = x; xx < x + w; xx += 5) g += '<line x1="' + xx.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + Math.min(x + w, xx + h).toFixed(1) + '" y2="' + (y + Math.min(h, x + w - xx)).toFixed(1) + '" stroke="#94a3b8" stroke-width=".5"/>'; });
    L.forEach(l => { g += '<line x1="' + X(l[0]).toFixed(1) + '" y1="' + Y(l[1]).toFixed(1) + '" x2="' + X(l[2]).toFixed(1) + '" y2="' + Y(l[3]).toFixed(1) + '" stroke="' + (l[4] === 'track' ? '#64748b' : '#1e293b') + '" stroke-width="' + ({ rail: 3, beam: 3.4, track: 2.5 }[l[4]] || 1.3) + '" stroke-linecap="round"/>'; });
    if (dims) g += '<text x="' + ((X(0) + X(W)) / 2).toFixed(1) + '" y="' + (padT - 10) + '" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">' + fmt(W) + '</text>' +
      '<text x="' + (padL - 8) + '" y="' + ((Y(0) + Y(H)) / 2).toFixed(1) + '" font-size="11" font-weight="700" text-anchor="middle" fill="#334155" transform="rotate(-90 ' + (padL - 8) + ' ' + ((Y(0) + Y(H)) / 2).toFixed(1) + ')">' + fmt(H) + '</text>';
    return '<svg class="udraw" viewBox="0 0 ' + maxW + ' ' + maxH + '" width="100%" style="max-width:' + maxW + 'px">' + g + '</svg>';
  }
  // ---------- drawings for curtain wall / pergola / screens / railing / partitions ----------
  function aluXDraw(tpl, V0, maxW, maxH, dims) {
    const V = k => toNum(V0[k]); const id = tpl.id; const W = Math.max(1, V('W')), H = Math.max(1, V('H')); let CH = H; const R = [], L = [];
    const add = (x, y, w, h, k) => { if (w > 0 && h > 0) R.push({ x, y, w, h, k }); }; const ln = (a, b, c, d, k) => L.push([a, b, c, d, k || 'bar']);
    if (id === 'smx_cwall') { const c = Math.max(1, V('C')), r = Math.max(1, V('R')); add(0, 0, W, H, 'glass'); for (let i = 0; i <= c; i++) ln(i * W / c, 0, i * W / c, H, 'mull'); for (let j = 0; j <= r; j++) ln(0, j * H / r, W, j * H / r, 'mull'); }
    else if (id === 'smx_pergola') { const np = V('NP') > 4 ? 3 : 2; for (let i = 0; i < np; i++) add(i * (W - 10) / (np - 1), 0, 10, H, 'post'); add(0, H, W, 15, 'post'); CH = H + 20; const n = Math.min(40, V('NL')); for (let i = 0; i <= n; i++) ln(i * W / Math.max(n, 1), H + 15, i * W / Math.max(n, 1), H + 19, 'mull'); }
    else if (id === 'smx_screen') { add(0, 0, W, H, V('FR') ? 'frame' : 'none'); const n = Math.min(80, V('NL')); for (let i = 1; i <= n; i++) { if (V('OR') === 1) ln(4, i * H / (n + 1), W - 4, i * H / (n + 1), 'louv'); else ln(i * W / (n + 1), 4, i * W / (n + 1), H - 4, 'louv'); } }
    else if (id === 'smx_rail') { const np = Math.min(40, V('NP') || 2); for (let i = 0; i < np; i++) add(i * (W - 4) / Math.max(np - 1, 1), 0, 4, H, 'post'); ln(0, H, W, H, 'mull'); ln(0, 10, W, 10, 'bar');
      if (V('INF') === 2) add(4, 10, W - 8, H - 14, 'glass'); else if (V('INF') === 3) add(4, 10, W - 8, H - 14, 'perf'); else { const n = Math.min(80, Math.ceil(W / Math.max(V('S'), 3))); for (let i = 1; i < n; i++) ln(i * W / n, 10, i * W / n, H, 'bar'); } }
    else if (id === 'pv_lift' || id === 'pv_fold') { add(0, 0, W, H, 'frame'); const n = Math.max(2, V('N')), sw = (W - 8) / n; for (let i = 0; i < n; i++) { add(4 + i * sw, 4, sw, H - 8, 'glass');
        if (id === 'pv_fold') { ln(4 + i * sw, H - 4, 4 + (i + 0.5) * sw, H / 2, 'bar'); ln(4 + (i + 0.5) * sw, H / 2, 4 + (i + 1) * sw, H - 4, 'bar'); } }
      if (id === 'pv_lift') { const mv = V('N') === 2 ? [1] : V('N') === 3 ? [1, 2] : [1, 2]; mv.forEach(i => { const cx = 4 + (i + 0.5) * sw; ln(cx - sw * 0.25, H / 2, cx + sw * 0.25, H / 2, 'mull'); ln(cx + sw * 0.25, H / 2, cx + sw * 0.15, H / 2 + 6, 'mull'); ln(cx + sw * 0.25, H / 2, cx + sw * 0.15, H / 2 - 6, 'mull'); }); } }
    else if (id === 'smx_part') { add(0, 0, W, H, 'glass'); const ns = Math.max(1, V('NS')), dr = V('DR'), dw = V('DW'), pw = (W - dr * dw) / ns; let x = 0; for (let i = 0; i < ns; i++) { x += pw; if (i < ns - 1) ln(x, 0, x, H, 'mull'); }
      if (dr) { add(W - dw, 0, dw, V('DH'), 'door'); ln(W - dw, 0, W - dw, H, 'mull'); } if (V('TR')) ln(0, H / 2, W - dr * dw, H / 2, 'mull'); }
    const padL = dims ? 40 : 4, padT = dims ? 26 : 4, s = Math.min((maxW - padL - 6) / W, (maxH - padT - 6) / CH), x0 = padL + ((maxW - padL - 6) - W * s) / 2, y0 = padT + CH * s;
    const X = x => x0 + x * s, Y = y => y0 - y * s; const F = { glass: '#d8eefb', post: '#64748b', frame: 'none', none: 'none', perf: '#cbd5e1', door: '#c7e3f6' };
    let g = '';
    R.forEach(r => { g += '<rect x="' + X(r.x).toFixed(1) + '" y="' + Y(r.y + r.h).toFixed(1) + '" width="' + (r.w * s).toFixed(1) + '" height="' + (r.h * s).toFixed(1) + '" fill="' + (F[r.k] || '#e2e8f0') + '" stroke="' + (r.k === 'none' ? 'none' : '#334155') + '" stroke-width="' + (r.k === 'frame' || r.k === 'door' ? 2.2 : 1.3) + '"/>'; });
    L.forEach(l => { g += '<line x1="' + X(l[0]).toFixed(1) + '" y1="' + Y(l[1]).toFixed(1) + '" x2="' + X(l[2]).toFixed(1) + '" y2="' + Y(l[3]).toFixed(1) + '" stroke="#334155" stroke-width="' + ({ mull: 3, louv: 2 }[l[4]] || 1.2) + '" stroke-linecap="round"/>'; });
    if (dims) g += '<text x="' + ((X(0) + X(W)) / 2).toFixed(1) + '" y="' + (padT - 10) + '" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">' + fmt(W) + '</text>' +
      '<text x="' + (padL - 8) + '" y="' + ((Y(0) + Y(H)) / 2).toFixed(1) + '" font-size="11" font-weight="700" text-anchor="middle" fill="#334155" transform="rotate(-90 ' + (padL - 8) + ' ' + ((Y(0) + Y(H)) / 2).toFixed(1) + ')">' + fmt(H) + '</text>';
    return '<svg class="udraw" viewBox="0 0 ' + maxW + ' ' + maxH + '" width="100%" style="max-width:' + maxW + 'px">' + g + '</svg>';
  }
  function drawUnit(tpl, vars, maxW, maxH, dims) {
    if (/^(smx_(cwall|pergola|screen|rail|part)|pv_(lift|fold))$/.test((tpl || {}).id || '')) return aluXDraw(tpl, vars, maxW, maxH, dims);
    if (isIronT(tpl)) return ironDraw(tpl, vars, maxW, maxH, dims);
    if (isGlassT(tpl)) return glassDraw(tpl, vars, maxW, maxH, dims);
    if (isWoodT(tpl)) return woodDraw(tpl, vars, maxW, maxH, dims);
    const type = (tpl.smart || {}).type || 'fixed';
    if (type === 'kitchen') { const s = Math.min((maxW - 10) / toNum(vars.W), (maxH - 10) / toNum(vars.H)); const w = toNum(vars.W) * s, h = toNum(vars.H) * s; return '<svg class="udraw" viewBox="0 0 ' + maxW + ' ' + maxH + '" width="100%" style="max-width:' + maxW + 'px" direction="ltr">' + kFront(tpl, vars, (maxW - w) / 2, (maxH - h) / 2, s) + (dims ? '<text x="' + maxW / 2 + '" y="12" font-size="12" font-weight="800" text-anchor="middle">' + fmt(vars.W) + ' × ' + fmt(vars.H) + '</text>' : '') + '</svg>'; }
    const V = k => toNum(vars[k]);
    const inp = k => (tpl.inputs || []).find(i => i.k === k);
    const chLabel = k => { const i = inp(k); if (!i || !i.ch) return ''; const c = i.ch.find(x => Number(x[0]) === V(k)); return c ? String(c[1]) : ''; };
    const frLbl = chLabel('FRM') + ' ' + chLabel('FT');
    const W = Math.max(1, V('W')), H = Math.max(1, V('H'));
    const corner = type === 'shower' && V('ST') === 2, sideW = corner ? Math.max(20, V('D')) * 0.5 : 0;
    const VIS = ['N', 'GL', 'BAR', 'NET', 'DS', 'HT', 'FP', 'MD', 'OP', 'ST', 'FM', 'DV', 'VENT', 'TF', 'SL'];
    const legParts = dims && maxW >= 250 ? (tpl.inputs || []).filter(i => i.t === 'choice' && !i.hide && !VIS.includes(i.k)).map(i => { const l = chLabel(i.k).split(' (')[0].trim(), c = l.split(' — ')[0].trim(); return /[\u0600-\u06FF]/.test(c) ? l : c; }).filter(Boolean) : [];
    const legAr = legParts.some(x => /[\u0600-\u06FF]/.test(x)), legend = legParts.join(legAr ? '  •  ' : '  ·  ');
    const padL = dims ? 46 : 6, padT = dims ? 34 : 6, padR = 6, padB = legend ? 22 : 6;
    const s = Math.min((maxW - padL - padR) / (W + sideW), (maxH - padT - padB) / H);
    const w = W * s, h = H * s, x0 = padL + ((maxW - padL - padR) - (W + sideW) * s) / 2, y0 = padT;
    const fr = Math.max(3, Math.min(9, 4.5 * s)), N = Math.max(1, Math.round(V('N') || 1));
    const GL2 = V('GL') === 2, frosted = type === 'tilt' || tpl.id === 'smx_bathdoor';
    const TF = V('TF'), tf = TF > 0 ? TF * s : 0;
    const gid = 'g' + Math.random().toString(36).slice(2, 7);
    let g = '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4ecfa"/><stop offset=".55" stop-color="#eef8fe"/><stop offset="1" stop-color="#c7e4f6"/></linearGradient>' +
      '<pattern id="' + gid + 'f" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#e3e8ee"/><circle cx="1.5" cy="1.5" r=".7" fill="#c3ccd6"/><circle cx="4" cy="3.8" r=".6" fill="#cfd6de"/></pattern>' +
      '<pattern id="' + gid + 'p" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#d9dee5"/><path d="M0 6L6 0" stroke="#c4cbd4" stroke-width=".8"/></pattern></defs>';
    const R = (x, y, ww, hh, f, st, sw, rx) => '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + Math.max(0, ww).toFixed(1) + '" height="' + Math.max(0, hh).toFixed(1) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + f + '" stroke="' + (st || '#4a5868') + '" stroke-width="' + (sw || 1) + '"/>';
    const L = (x1, y1, x2, y2, st, sw, da) => '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + (st || '#4a5868') + '" stroke-width="' + (sw || 1) + '"' + (da ? ' stroke-dasharray="' + da + '"' : '') + '/>';
    const T = (x, y, t, sz, col, anc) => '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + (sz || 10) + '" font-weight="700" text-anchor="' + (anc || 'middle') + '" fill="' + (col || '#334155') + '">' + esc(t) + '</text>';
    // glass: clear / frosted, single / double (double = second pane line)
    const glass = (x, y, ww, hh, fz) => { if (ww < 1 || hh < 1) return ''; const fro = fz === undefined ? frosted : fz; let o = R(x, y, ww, hh, fro ? 'url(#' + gid + 'f)' : 'url(#' + gid + ')', '#7d8fa3', 0.8); if (!fro && ww > 20 && hh > 20) o += L(x + ww * 0.15, y + hh * 0.25, x + ww * 0.35, y + hh * 0.08, '#ffffff', 1.4); if (GL2 && ww > 8 && hh > 8) o += R(x + 2.2, y + 2.2, ww - 4.4, hh - 4.4, 'none', '#5b7fa3', 0.7); return o; };
    const panel = (x, y, ww, hh) => ww < 1 || hh < 1 ? '' : R(x, y, ww, hh, 'url(#' + gid + 'p)', '#7d8fa3', 0.8) + (ww > 16 && hh > 16 ? R(x + 4, y + 4, ww - 8, hh - 8, 'none', '#b4bdc8', 0.7) : '');
    const louver = (x, y, ww, hh) => { let o = R(x, y, ww, hh, '#cbd3dc', '#7d8fa3', 0.8); const n = Math.max(3, Math.floor(hh / 4)); for (let k = 1; k < n; k++) o += L(x + 2, y + k * hh / n + 1, x + ww - 2, y + k * hh / n - 1.5, '#64748b', 0.8); return o; };
    const sash = (x, y, ww, hh, b0) => { const b = b0 || Math.max(2.5, fr * 0.8); return R(x, y, ww, hh, '#f7f9fb', '#4a5868', 1) + glass(x + b, y + b, ww - 2 * b, hh - 2 * b); };
    const hatch = (x, y, ww, hh) => { let o = ''; for (let k = 6; k < ww + hh; k += 7) o += L(Math.max(x, x + k - hh), Math.min(y + hh, y + k), Math.min(x + ww, x + k), Math.max(y, y + k - ww), '#64748b', 0.4); return '<g opacity=".55">' + o + '</g>'; };
    const arrow = (cx, cy, dir, al) => L(cx - dir * al, cy, cx + dir * al, cy, '#475569', 1) + L(cx + dir * al, cy, cx + dir * (al - 5), cy - 4, '#475569', 1) + L(cx + dir * al, cy, cx + dir * (al - 5), cy + 4, '#475569', 1);
    const flange = /جناح|شفة/.test(frLbl), round = /مدو/.test(frLbl);
    const isWin = !['shutter', 'shower'].includes(type);
    if (isWin) {
      const wm = frLbl.match(/جناح\s*(\d+)/), fl = Math.max(2.5, Math.min(7, wm ? 3.5 * Number(wm[1]) / 76 : 3.5));
      if (flange) g += R(x0 - fl, y0 - fl, w + 2 * fl, h + (type === 'door' ? fl : 2 * fl), '#e2e7ee', '#64748b', 0.9);
      g += R(x0, y0, w, h, '#eef1f5', '#334155', 1.4, round ? 4 : 0) + R(x0 + fr, y0 + fr, w - 2 * fr, h - (type === 'door' ? fr : 2 * fr), '#dfe5ec', '#4a5868', 0.8);
      const bm = frLbl.match(/بار\s*(\d+(?:\.\d+)?)/), barCm = bm ? Number(bm[1]) : (V('BAR') > 1 ? V('BAR') : 3);
      if (V('BAR')) { const bh = Math.max(2.5, Math.min(10, barCm * s * 0.8)); g += R(x0 - 2, y0 + h - bh / 2, w + 4, bh, '#334155', '#334155', 0.6); }
    }
    let ax = x0 + fr, ay = y0 + fr, aw = w - 2 * fr, ah = h - (type === 'door' ? fr : 2 * fr);
    if (tf > 0 && isWin) { const th = Math.min(tf, ah * 0.6); g += glass(ax + 1, ay + 1, aw - 2, th - fr / 2 - 2) + R(ax, ay + th - fr / 2, aw, fr, '#eef1f5', '#4a5868', 0.8); ay += th + fr / 2; ah -= th + fr / 2; }
    // door leaf layout → list of sections from the top: ['g'|'p'|'v', heightFraction]
    const doorStyle = () => {
      if (tpl.id === 'smx_bathdoor') return { 1: 4, 2: 3, 3: 1 }[V('HT')] || 3;
      if (inp('DS')) return V('DS') || 1;
      if (inp('PN') && !inp('PN').t) return V('PN') > 0 ? 5 : 1; // panel height in cm
      return 1;
    };
    const doorLeaf = (px, py, pw, ph) => {
      const b = Math.max(3, fr * 0.9), bb = Math.max(b * 1.8, (V('RL') === 2 ? 12 : 10.5) * s * 0.9), ds = doorStyle();
      let o = R(px, py, pw, ph, '#f7f9fb', '#4a5868', 1);
      const ix = px + b, iw = pw - 2 * b, top = py + b, bot = py + ph - bb, ih = bot - top;
      let vent = V('VENT') && tpl.id === 'smx_bathdoor' ? Math.min(22 * s, ih * 0.15) : 0;
      if (vent) { o += louver(ix, bot - vent, iw, vent); }
      const hh = ih - (vent ? vent + b * 0.6 : 0), mr = Math.max(2.5, b * 0.8);
      if (ds === 1) o += glass(ix, top, iw, hh);
      else if (ds === 4) o += panel(ix, top, iw, hh);
      else {
        let lowH = ds === 5 ? Math.min(hh * 0.8, V('PN') * s) : (hh - mr) / 2;
        if (tpl.id === 'smx_bathdoor') lowH = (hh - mr) / 2;
        const upH = hh - lowH - mr;
        o += glass(ix, top, iw, upH) + R(ix - 0.5, top + upH, iw + 1, mr, '#eef1f5', '#4a5868', 0.8);
        o += (ds === 2 ? glass(ix, top + upH + mr, iw, lowH) : panel(ix, top + upH + mr, iw, lowH));
      }
      return o + R(px + 1, bot, pw - 2, bb - 1, '#e9edf2', '#94a3b8', 0.6);
    };
    if (type === 'slide') {
      const pw = aw / N, ov = Math.min(6, pw * 0.06), nI = V('NET') ? N - 1 : -1;
      for (let i = 0; i < N; i++) {
        const px = ax + i * pw - (i ? ov : 0), ww = pw + (i ? ov : 0);
        g += sash(px, ay + (i % 2 ? 1.5 : 0), ww, ah - 1.5);
        const cx = px + ww / 2, cy = ay + ah / 2, dir = (i < N / 2) ? 1 : -1, al = Math.min(ww * 0.22, 22);
        if (ww > 24) g += arrow(cx, cy, dir, al);
        const hx = i < N / 2 ? px + 5 : px + ww - 5; g += L(hx, cy - Math.min(10, ah * 0.08), hx, cy + Math.min(10, ah * 0.08), '#1f2937', 2.4);
        if (i === nI) g += hatch(px + 2, ay + 2, ww - 4, ah - 5);
      }
      if (V('NET')) g += T(ax + aw - 4, ay + ah - 5, 'سلك', 9, '#475569', 'end');
    } else if (type === 'hinged' || type === 'door') {
      const gap = N > 1 ? Math.max(2, fr * 0.5) : 0, pw = (aw - gap * (N - 1)) / N;
      for (let i = 0; i < N; i++) {
        const px = ax + i * (pw + gap);
        g += type === 'door' ? doorLeaf(px, ay, pw, ah) : sash(px, ay, pw, ah);
        const hingeLeft = N === 1 ? true : i === 0, oxn = hingeLeft ? px : px + pw, ox = hingeLeft ? px + pw : px;
        g += L(oxn, ay, ox, ay + ah / 2, '#64748b', 0.8, '5 4') + L(oxn, ay + ah, ox, ay + ah / 2, '#64748b', 0.8, '5 4');
        if (type === 'hinged' && V('OPN') === 2) g += L(px, ay, px + pw / 2, ay + ah, '#b45309', 0.8, '3 3') + L(px + pw, ay, px + pw / 2, ay + ah, '#b45309', 0.8, '3 3');
        const hx = hingeLeft ? px + pw - 6 : px + 6, hy = ay + ah / 2;
        g += L(hx, hy - 8, hx, hy + 8, '#1f2937', 2.6);
        const hgx = hingeLeft ? px - 1 : px + pw + 1; [0.12, 0.5, 0.88].slice(0, type === 'door' ? 3 : 2).forEach((f, k) => { const yy = type === 'door' ? ay + ah * f : ay + ah * (k ? 0.85 : 0.15); g += R(hgx - 1.5, yy - 4, 3, 8, '#334155', '#334155', 0.5); });
      }
    } else if (type === 'tilt') {
      const FP = V('FP'), fs = Math.min(FP === 1 ? aw * 0.6 : ah * 0.6, Math.max(0, V('FS')) * s), mw = fr;
      let sw2 = aw, sh2 = ah;
      const fan = (cx, cy, r) => '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#cfd8e3" stroke="#475569" stroke-width="1"/>' + [0, 120, 240].map(a => { const rad = a * Math.PI / 180; return L(cx, cy, cx + Math.cos(rad) * r * 0.8, cy + Math.sin(rad) * r * 0.8, '#64748b', 1.6); }).join('') + '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + Math.max(1.5, r * 0.18).toFixed(1) + '" fill="#475569"/>';
      if (FP === 1 && fs > 0) { const fx = ax + aw - fs; g += R(fx - mw, ay, mw, ah, '#eef1f5', '#4a5868', 0.8) + R(fx, ay, fs, ah, '#dfe7ef', '#7d8fa3', 0.8) + fan(fx + fs / 2, ay + ah / 2, Math.min(fs, ah) * 0.36); sw2 = aw - fs - mw; }
      if (FP === 2 && fs > 0) { const fy = ay + ah - fs; g += R(ax, fy - mw, aw, mw, '#eef1f5', '#4a5868', 0.8) + R(ax, fy, aw, fs, '#dfe7ef', '#7d8fa3', 0.8) + fan(ax + aw / 2, fy + fs / 2, Math.min(fs, aw) * 0.36); sh2 = ah - fs - mw; }
      g += sash(ax, ay, sw2, sh2);
      g += L(ax, ay, ax + sw2 / 2, ay + sh2, '#64748b', 0.8, '5 4') + L(ax + sw2, ay, ax + sw2 / 2, ay + sh2, '#64748b', 0.8, '5 4');
      if (V('MD') === 2) g += L(ax + sw2, ay, ax, ay + sh2 / 2, '#b45309', 0.8, '3 3') + L(ax + sw2, ay + sh2, ax, ay + sh2 / 2, '#b45309', 0.8, '3 3');
      g += L(ax + sw2 / 2 - 8, ay + 6, ax + sw2 / 2 + 8, ay + 6, '#1f2937', 2.6);
    } else if (type === 'shutter') {
      const bx = Math.min(h * 0.3, Math.max(8, (V('BX') || 16) * s)), gw = Math.max(3, Math.min(7, (V('GW') || 3) * s));
      g += R(x0 - 2, y0, w + 4, bx, '#cfd6df', '#334155', 1.2, 2) + L(x0 + 4, y0 + bx * 0.5, x0 + w - 4, y0 + bx * 0.5, '#9aa5b1', 0.8);
      g += R(x0, y0 + bx, gw, h - bx, '#b9c3ce', '#334155', 1) + R(x0 + w - gw, y0 + bx, gw, h - bx, '#b9c3ce', '#334155', 1);
      const cx0 = x0 + gw, cw = w - 2 * gw; g += R(cx0, y0 + bx, cw, h - bx, '#e6ebf1', '#64748b', 0.8);
      const st = Math.max(3, (V('SLH') || 4.5) * s); for (let yy = y0 + bx + st; yy < y0 + h - 1; yy += st) g += L(cx0 + 1, yy, cx0 + cw - 1, yy, '#94a3b8', 0.7);
      g += R(cx0, y0 + h - Math.max(3, st), cw, Math.max(3, st), '#94a3b8', '#475569', 0.8);
      const OP = V('OP') || 1, ex = x0 + w + 1;
      if (OP === 3) g += R(x0 + w - bx * 0.9, y0 + bx * 0.15, bx * 0.7, bx * 0.7, '#f59e0b', '#92400e', 0.8, 2) + T(x0 + w - bx * 0.55, y0 + bx * 0.68, '⚡', Math.max(7, bx * 0.5), '#fff');
      else if (OP === 2) g += L(ex - gw - 2, y0 + bx, ex - gw - 2, y0 + h * 0.62, '#334155', 1.6) + L(ex - gw - 6, y0 + h * 0.62, ex - gw + 2, y0 + h * 0.62, '#334155', 2);
      else g += L(ex - gw - 3, y0 + bx, ex - gw - 3, y0 + h * 0.65, '#b45309', 2.2) + R(ex - gw - 6, y0 + h * 0.65, 6, 9, '#e2e8f0', '#475569', 0.7);
    } else if (type === 'shower') {
      const jw = Math.max(3, (V('JW') || 2.5) * s), fm = V('FM') !== 2;
      const face = (fx, fw, wallL, wallR) => {
        let o = '';
        if (wallL) o += R(fx, y0, jw, h, '#b9c3ce', '#334155', 1); if (wallR) o += R(fx + fw - jw, y0, jw, h, '#b9c3ce', '#334155', 1);
        const cx0 = fx + (wallL ? jw : 0), cw = fw - (wallL ? jw : 0) - (wallR ? jw : 0), pw = cw / 2, ov = Math.min(10, (V('OV') || 5) * s);
        o += R(cx0, y0, cw, 5, '#cfd6df', '#334155', 1) + R(cx0, y0 + h - 5, cw, 5, '#cfd6df', '#334155', 1);
        for (let i = 0; i < 2; i++) { const px = cx0 + i * (pw - ov / 2), ww = pw + ov / 2; o += fm ? sash(px, y0 + 5 + (i ? 1.5 : 0), ww, h - 11.5, 3) : glass(px, y0 + 5 + (i ? 1.5 : 0), ww, h - 11.5); }
        o += L(cx0 + cw * 0.7, y0 + h * 0.42, cx0 + cw * 0.7, y0 + h * 0.58, '#1f2937', 3) + arrow(cx0 + cw * 0.58, y0 + h * 0.5, -1, Math.min(pw * 0.25, 20));
        return o;
      };
      if (corner) {
        const sw = sideW * s; g += face(x0, w, true, false);
        g += '<g transform="matrix(1,-0.2,0,1,' + (x0 + w).toFixed(1) + ',0)" opacity=".92">' + face(0, sw, false, true) + '</g>';
        g += R(x0 + w - 1.5, y0, 3, h, '#94a3b8', '#334155', 0.8) + (dims ? T(x0 + w + sw / 2, y0 + h - 8 - sw * 0.1, fmt(V('D')), 11, '#111827') : '');
      } else g += face(x0, w, true, true);
    } else {
      const DV = Math.max(1, Math.round(V('DV') || 1)), pw = aw / DV;
      for (let i = 0; i < DV; i++) { g += glass(ax + i * pw + 1, ay + 1, pw - 2, ah - 2); if (i) g += R(ax + i * pw - fr / 2, ay, fr, ah, '#eef1f5', '#4a5868', 0.8); }
    }
    if (GL2 && dims && isWin) g += R(x0 + w - 30, y0 - 1, 30, 13, '#1e5fa8', '#1e5fa8', 0.5, 3) + T(x0 + w - 15, y0 + 9, 'دبل', 9, '#fff');
    if (legend) g += '<text x="' + (maxW / 2).toFixed(1) + '" y="' + (maxH - 5).toFixed(1) + '" font-size="10" font-weight="700" text-anchor="middle" fill="#1e5fa8" direction="' + (legAr ? 'rtl' : 'ltr') + '">' + esc(legend.length > 70 ? legend.slice(0, 68) + '…' : legend) + '</text>';
    if (dims) {
      const ty = 14, lx = 16;
      g += L(x0, ty, x0 + w, ty, '#111827', 1.6) + L(x0, ty - 5, x0, ty + 5, '#111827', 1.6) + L(x0 + w, ty - 5, x0 + w, ty + 5, '#111827', 1.6);
      g += '<rect x="' + (x0 + w / 2 - 26) + '" y="' + (ty - 9) + '" width="52" height="18" fill="var(--bg,#edf1f6)"/><text x="' + (x0 + w / 2) + '" y="' + (ty + 5) + '" font-size="14" font-weight="800" text-anchor="middle" fill="#111827">' + fmt(W) + '</text>';
      g += L(lx, y0, lx, y0 + h, '#9aa5b1', 1.6) + L(lx - 5, y0, lx + 5, y0, '#111827', 1.6) + L(lx - 5, y0 + h, lx + 5, y0 + h, '#111827', 1.6);
      g += '<rect x="' + (lx - 16) + '" y="' + (y0 + h / 2 - 10) + '" width="44" height="20" fill="var(--bg,#edf1f6)"/><text x="' + (lx + 6) + '" y="' + (y0 + h / 2 + 5) + '" font-size="14" font-weight="800" text-anchor="middle" fill="#111827">' + fmt(H) + '</text>';
    }
    return '<svg class="udraw" viewBox="0 0 ' + maxW + ' ' + maxH + '" width="100%" style="max-width:' + maxW + 'px" xmlns="http://www.w3.org/2000/svg" direction="ltr">' + g + '</svg>';
  }
  // ================= حصن الأسطى (أذكار الصباح والمساء) =================
  function hisnIcon(s) {
    s = s || 28; const u = 'hs' + (hisnIcon.n = (hisnIcon.n || 0) + 1);
    return '<svg class="aiic" width="' + s + '" height="' + s + '" viewBox="0 0 64 64" aria-hidden="true"><defs>' +
      '<linearGradient id="' + u + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f8a5b"/><stop offset="1" stop-color="#0b3d2a"/></linearGradient>' +
      '<linearGradient id="' + u + 'w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6dc"/><stop offset="1" stop-color="#e9c46a"/></linearGradient>' +
      '<radialGradient id="' + u + 'g" cx=".5" cy=".3" r=".5"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".45"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>' +
      '<rect x="1" y="1" width="62" height="62" rx="15" fill="url(#' + u + 'b)"/><circle cx="32" cy="20" r="24" fill="url(#' + u + 'g)"/>' +
      // crescent + star
      '<path d="M35.5 7.5a8 8 0 1 0 6 13.5a6.4 6.4 0 1 1-6-13.5z" fill="#ffd166"/>' +
      '<path d="M44.5 9l1 2.6 2.7.2-2.1 1.7.7 2.7-2.3-1.5-2.3 1.5.7-2.7-2.1-1.7 2.7-.2z" fill="#ffd166"/>' +
      // fortress
      '<path d="M10 56V33h5v-4h4v4h4v-4h4v4h2V27h12v6h2v-4h4v4h4v-4h4v4h5v23z" fill="url(#' + u + 'w)"/>' +
      '<path d="M29 27v-3h3v3M32 27v-3h3v3" fill="none"/>' +
      '<rect x="29" y="22.5" width="3" height="4.5" fill="url(#' + u + 'w)"/><rect x="35" y="22.5" width="3" height="4.5" fill="url(#' + u + 'w)"/>' +
      '<path d="M26.5 56V45a5.5 5.5 0 0 1 11 0v11z" fill="#0b3d2a"/>' +
      '<rect x="14.5" y="40" width="4" height="6" rx="2" fill="#0b3d2a"/><rect x="45.5" y="40" width="4" height="6" rx="2" fill="#0b3d2a"/>' +
      '<rect x="30.5" y="31" width="3" height="5" rx="1.5" fill="#0b3d2a"/>' +
      '<path d="M8 56h48" stroke="#ffd166" stroke-width="2" stroke-linecap="round"/>' +
      '</svg>';
  }
  const HISN_KEY = 'osta_hisn';
  function hisnOn() { return !!window.OSTA_HISN && !hid('hisn') && !db.settings.hisnOff; }
  function hisnSt() {
    let s; try { s = JSON.parse(localStorage.getItem(HISN_KEY) || '{}'); } catch (x) { s = {}; }
    const d = today(); if (s.d !== d) { s.prev = s.d; s.d = d; s.m = {}; s.e = {}; }
    s.m = s.m || {}; s.e = s.e || {}; s.fs = s.fs || 1; s.days = s.days || {}; return s;
  }
  function hisnSave(s) { try { localStorage.setItem(HISN_KEY, JSON.stringify(s)); } catch (x) {} }
  const hisnNow = () => { const h = new Date().getHours(); return h >= 3 && h < 15 ? 'm' : 'e'; };
  function hisnProg(s, k) { const L = OSTA_HISN.list(k); const dn = L.filter(x => (s[k][x.id] || 0) >= x.n).length; return { dn, tot: L.length }; }
  function hisnStreak(s) { let n = 0; const d = new Date(); for (let i = 0; i < 400; i++) { const k = d.toISOString().slice(0, 10); const v = s.days[k]; if (v && v.m && v.e) n++; else if (i > 0) break; d.setDate(d.getDate() - 1); } return n; }
  // قبل الشغل: الأذكار فوق «الأسطى الذكي» لحد ما تخلص، وبعدها تنزل تحته
  function hisnFirst() { if (!hisnOn()) return false; const s = hisnSt(), p = hisnProg(s, hisnNow()); return p.dn < p.tot; }
  function hisnHomeCard() {
    if (!hisnOn()) return ''; const s = hisnSt(), k = hisnNow(), p = hisnProg(s, k);
    const done = p.dn >= p.tot;
    return '<a class="hisnbtn' + (done ? ' ok' : '') + '" href="#/hisn/' + k + '"><span class="hsi">' + hisnIcon(44) + '</span><span><b>حصن الأسطى</b><small>' + (k === 'm' ? '☀️ أذكار الصباح' : '🌙 أذكار المساء') + ' — ' + (done ? 'خلصتها ✅ تقبّل الله' : p.dn ? 'خلصت ' + p.dn + ' من ' + p.tot : (k === 'm' ? 'ابدأ يومك بذكر الله' : 'اختم يومك بذكر الله')) + '</small></span><i class="hsb"><i style="width:' + Math.round(p.dn / p.tot * 100) + '%"></i></i></a>';
  }
  routes.hisn = function (k) {
    if (!window.OSTA_HISN) return go('/home');
    k = k === 'm' || k === 'e' ? k : hisnNow();
    const s = hisnSt(); const L = OSTA_HISN.list(k); const p = hisnProg(s, k); const po = hisnProg(s, k === 'm' ? 'e' : 'm');
    const card = (x, i) => { const c = s[k][x.id] || 0, left = Math.max(0, x.n - c), dn = left === 0;
      return '<div class="zk' + (x.q ? ' q' : '') + (dn ? ' done' : '') + '" data-zk="' + x.id + '" id="zk_' + x.id + '"><div class="zkh"><span class="zkn">' + (i + 1) + '</span>' + (x.t ? '<b>' + x.t + '</b>' : '') + '<span class="zkr">' + (x.n > 1 ? 'التكرار: ' + x.n : 'مرة واحدة') + '</span></div>' +
        (x.pre ? '<p class="zkp">' + x.pre + '</p>' : '') + '<p class="zkt">' + x.text + '</p>' + (x.note ? '<p class="zkno">' + x.note + '</p>' : '') +
        '<div class="zkf"><small>' + x.src + '</small><button class="zkc" data-zc="' + x.id + '" aria-label="عدّ">' + (dn ? '✓' : '<b>' + left + '</b>') + '</button></div></div>'; };
    const all = p.dn >= p.tot;
    page('حصن الأسطى', '<div class="hisnhd">' + hisnIcon(54) + '<div><b>حصن الأسطى</b><small>«أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ»</small></div></div>' +
      '<div class="hstabs"><button class="' + (k === 'm' ? 'on' : '') + '" data-ht="m">☀️ أذكار الصباح<small>' + (k === 'm' ? p.dn + '/' + p.tot : po.dn + '/' + po.tot) + '</small></button><button class="' + (k === 'e' ? 'on' : '') + '" data-ht="e">🌙 أذكار المساء<small>' + (k === 'e' ? p.dn + '/' + p.tot : po.dn + '/' + po.tot) + '</small></button></div>' +
      '<div class="hsbar"><div class="pbar"><i style="width:' + Math.round(p.dn / p.tot * 100) + '%"></i></div><div class="hstools"><span>' + (all ? '✅ خلصت الأذكار' : 'خلصت ' + p.dn + ' من ' + p.tot) + (hisnStreak(s) > 1 ? ' • 🔥 ' + hisnStreak(s) + ' يوم' : '') + '</span><span><button class="x" data-hf="-1">ا−</button><button class="x" data-hf="1">ا+</button><button class="x" data-hr>↺</button></span></div></div>' +
      (all ? '<div class="card hsdone">🤲 تقبّل الله منك — ' + (k === 'm' ? 'ربنا يبارك في شغلك ورزقك النهارده' : 'تصبح على خير وفي حفظ الله') + '</div>' : '') +
      '<div class="zks" style="--zfs:' + s.fs + '">' + L.map(card).join('') + '</div>' +
      '<p class="hint hsrc">المصدر: ' + OSTA_HISN.src + '. اضغط على الذكر أو الدايرة عشان تعدّ.</p>', { back: '/home' });
    on('[data-ht]', 'click', (e, el) => go('/hisn/' + el.dataset.ht));
    on('[data-hf]', 'click', (e, el) => { s.fs = Math.min(1.6, Math.max(0.8, Math.round((s.fs + 0.1 * el.dataset.hf) * 10) / 10)); hisnSave(s); $('.zks').style.setProperty('--zfs', s.fs); });
    on('[data-hr]', 'click', () => confirmBox('تبدأ ' + (k === 'm' ? 'أذكار الصباح' : 'أذكار المساء') + ' من الأول؟', () => { s[k] = {}; hisnSave(s); routes.hisn(k); }, 'ابدأ من الأول'));
    on('[data-zk]', 'click', (e, el) => {
      const id = el.dataset.zk, x = L.find(z => z.id === id); if (!x) return; const c = s[k][id] || 0; if (c >= x.n) return;
      s[k][id] = c + 1; const left = x.n - c - 1;
      try { navigator.vibrate && navigator.vibrate(left ? 15 : [30, 40, 30]); } catch (z) {}
      const pp = hisnProg(s, k); if (pp.dn >= pp.tot) { s.days[s.d] = Object.assign({}, s.days[s.d], { [k]: 1 }); const ks = Object.keys(s.days).sort(); while (ks.length > 60) delete s.days[ks.shift()]; }
      hisnSave(s);
      if (pp.dn >= pp.tot) { routes.hisn(k); window.scrollTo(0, 0); return; }
      const b = el.querySelector('.zkc'); if (left) { b.innerHTML = '<b>' + left + '</b>'; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
      else { b.textContent = '✓'; el.classList.add('done'); const t = document.querySelectorAll('.hstools span')[0]; if (t) t.firstChild.textContent = 'خلصت ' + pp.dn + ' من ' + pp.tot; $('.hsbar .pbar i').style.width = Math.round(pp.dn / pp.tot * 100) + '%';
        const nx = [...document.querySelectorAll('.zk:not(.done)')][0]; if (nx) setTimeout(() => nx.scrollIntoView({ behavior: 'smooth', block: 'center' }), 250); }
    });
  };

  // أيقونة «الأسطى الذكي»: روبوت صنايعي بخوذة، شاشة عيون مضيئة، ودراع ماسك متر — بيشتغل لوحده
  function aiIcon(s) {
    s = s || 28; const u = 'ai' + (aiIcon.n = (aiIcon.n || 0) + 1);
    return '<svg class="aiic" width="' + s + '" height="' + s + '" viewBox="0 0 64 64" aria-hidden="true"><defs>' +
      '<linearGradient id="' + u + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2d5f95"/><stop offset="1" stop-color="#101f36"/></linearGradient>' +
      '<radialGradient id="' + u + 'g" cx=".5" cy=".55" r=".55"><stop offset="0" stop-color="#4fd6ff" stop-opacity=".45"/><stop offset="1" stop-color="#4fd6ff" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + u + 'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9d6e6"/></linearGradient>' +
      '<linearGradient id="' + u + 'h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc861"/><stop offset="1" stop-color="#ea8a10"/></linearGradient></defs>' +
      '<rect x="1" y="1" width="62" height="62" rx="15" fill="url(#' + u + 'b)"/>' +
      '<circle cx="32" cy="37" r="26" fill="url(#' + u + 'g)"/>' +
      // gear behind
      '<g transform="translate(50 50)" fill="#9fc3ea" opacity=".35"><circle r="7"/><g>' + [0, 45, 90, 135].map(a => '<rect x="-1.8" y="-10" width="3.6" height="20" rx="1" transform="rotate(' + a + ')"/>').join('') + '</g><circle r="3" fill="#14263f"/></g>' +
      // ears
      '<rect x="10.5" y="31" width="4" height="10" rx="2" fill="#f4a134"/><rect x="49.5" y="31" width="4" height="10" rx="2" fill="#f4a134"/>' +
      // head
      '<rect x="13.5" y="23" width="37" height="27" rx="9" fill="url(#' + u + 'f)"/>' +
      // visor
      '<rect x="17.5" y="28" width="29" height="15" rx="6" fill="#0d1b2e"/>' +
      // eyes (happy, glowing)
      '<path d="M22.5 37.5q3.5-5 7 0M34.5 37.5q3.5-5 7 0" stroke="#5ee3ff" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
      '<rect x="27" y="45" width="10" height="2" rx="1" fill="#9db1c9"/>' +
      // hard hat
      '<path d="M16 24a16 13.5 0 0 1 32 0z" fill="url(#' + u + 'h)"/>' +
      '<path d="M29.5 11.2h5v12.8h-5z" fill="#fff" opacity=".3"/>' +
      '<rect x="12" y="22.6" width="40" height="4.2" rx="2.1" fill="#f4a134" stroke="#b9650a" stroke-width=".8"/>' +
      // antenna + light
      '<path d="M32 10.5V6" stroke="#c9d6e6" stroke-width="1.8" stroke-linecap="round"/><circle cx="32" cy="5" r="2.6" fill="#5ee3ff"/><circle cx="32" cy="5" r="4.6" fill="#5ee3ff" opacity=".25"/>' +
      // sparkles = automatic
      '<path d="M53 8l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="#fff"/>' +
      '<path d="M10 9l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" fill="#ffd98a"/>' +
      '</svg>';
  }
  function typeIcon(type, size) {
    const t0 = smartTpls(type).find(isGlassT); if (t0 && (GLASS_TYPES.includes(type) || !smartTpls(type).some(t => !isGlassT(t)))) return glassDraw(t0, E.buildVars(t0, {}), size, size, false);
    const a0 = smartTpls(type).find(t => /^(smx_(cwall|pergola|screen|rail|part)|pv_fold)$/.test(t.id)); if (a0 && (type !== 'slide')) return aluXDraw(a0, E.buildVars(a0, {}), size, size, false);
    const i0 = smartTpls(type).find(isIronT); if (i0 && IRON_TYPES.includes(type)) return ironDraw(i0, E.buildVars(i0, {}), size, size, false);
    const w0 = smartTpls(type).find(isWoodT); if (w0 && WOOD_TYPES.includes(type)) return woodDraw(w0, E.buildVars(w0, {}), size, size, false);
    const tpl = { smart: { type }, inputs: [] }; const v = { W: type === 'shower' ? 120 : 100, H: type === 'door' ? 200 : type === 'shower' ? 190 : 100, N: type === 'door' ? 1 : 2, PN: 80, DV: 2, FP: 1, FS: 32, BX: 16, SLH: 6, GW: 3, JW: 3, OV: 6 };
    return drawUnit(tpl, v, size, size, false);
  }

  // ---- start / types / systems ----
  routes.smart = function (sub, a, b) {
    if (sub === 'type') return smartSystems(a, b);
    if (sub === 'p') return smartProject(a, b);
    const types = SMART_TYPES.filter(t => smartTpls(t.id).length);
    const job = smartCtx.jobId && db.jobs[smartCtx.jobId];
    page('الأسطى الذكي', (job ? '<div class="banner ok">📌 بتضيف على: #' + job.no + ' ' + esc(job.title) + ' <button class="x" data-clr>✕</button></div>' : '') +
      '<section class="shero"><div><b>اختار، اكتب المقاس، واستلم كل حاجة</b><span>القطع والتجميع والزجاج والخامات والإكسسوارات وتقسيم الأعواد</span></div></section>' +
      (types.length ? '<div class="sgrid2">' + types.map(t => '<a class="smcard" href="#/smart/type/' + t.id + '"><div class="smi">' + typeIcon(t.id, 96) + '</div><b>' + t.name + '</b><small>' + t.sub + ' • ' + smartTpls(t.id).length + ' سيستم</small></a>').join('') + '</div>' : '<div class="empty">الأسطى الذكي متاحة لتخصص الألوميتال حالياً. لو إنت ألوميتال ومش ظاهرلك حاجة، ادخل الإعدادات ← رجّع قوالب التخصص الأصلية.</div>') +
      (kTpls().length && !hid('kitchen') ? '<div class="sgrid2"><a class="smcard" href="#/kitchen' + (job ? '/' + job.id : '') + '"><div class="smi">' + kIcon(kTpls('base')[1] || kTpls()[0], 96) + '</div><b>' + ({ pvc: 'مطابخ PVC', wood: 'مطابخ خشب' }[(db.spec || {}).id] || 'مطابخ ألوميتال') + '</b><small>وحدات سفلي وعلوي ودواليب • ' + kTpls().length + ' وحدة</small></a><a class="smcard" href="#/kitchen' + (job ? '/' + job.id : '') + '"><div class="smi big">🧊</div><b>صمّم مطبخك 2D / 3D</b><small>واجهة بالمقاسات وعرض مجسّم</small></a></div>' : '') +
      '<div class="row2"><a class="btn ghost" href="#/catalogs">📚 الكتالوجات</a><a class="btn ghost" href="#/works">🖼️ أعمالنا</a></div>', { back: '/home' });
    on('[data-clr]', 'click', () => { smartCtx.jobId = ''; routes.smart(); });
  };
  function brandsOf(type) {
    const spec = specOf((db.spec || {}).id) || {}; const list = (spec.brands || []).slice();
    const ids = new Set(smartTpls(type).map(t => t.smart.brandId || 'std'));
    const defB = ((D.defaultCatalog().specialties.find(x => x.id === (db.spec || {}).id) || {}).brands) || [];
    list.forEach((b, i) => { const d0 = defB.find(x => x.id === b.id); if (d0) list[i] = Object.assign({}, b, { mark: b.mark || d0.mark, en: b.en || d0.en, color2: b.color2 || d0.color2 }); });
    ids.forEach(id => { const db0 = defB.find(b => b.id === id); if (!list.some(b => b.id === id) && db0) list.push(JSON.parse(JSON.stringify(db0))); });
    ids.forEach(id => { if (!list.some(b => b.id === id)) list.push({ id, name: id === 'std' ? 'سيستم قياسي' : (smartTpls(type).find(t => (t.smart.brandId || 'std') === id) || { smart: {} }).smart.brand || id, color: '#64748b', catalogs: [] }); });
    const ORD = ['ps', 'mac', 'saad', 'valve', 'arab', 'dorma', 'geze', 'hafele', 'kinlong', 'blum', 'hettich', 'samet', 'china']; const rk = b => b.id === 'std' ? 99 : (ORD.indexOf(b.id) + 1 || 50);
    return list.filter(b => ids.has(b.id)).sort((a, b) => rk(a) - rk(b));
  }
  const brandBadge = (b, sz) => { if (b.logo) return '<img class="blogo" style="width:' + sz + 'px;height:' + sz + 'px" src="' + esc(b.logo) + '" alt="">'; const mk = String(b.mark || (b.name || '?').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join(' ')); const fs = Math.round(sz * (mk.length <= 2 ? 0.44 : mk.length <= 3 ? 0.34 : 0.24)); return '<span class="blogo l mk" style="width:' + sz + 'px;height:' + sz + 'px;background:linear-gradient(135deg,' + esc(b.color || '#1d3557') + ',' + esc(b.color2 || b.color || '#0f1b2d') + ');font-size:' + fs + 'px">' + esc(mk) + '</span>'; };
  function smartSystems(type, brandId) {
    const T = SMART_TYPES.find(x => x.id === type) || { name: '' };
    const brands = brandsOf(type);
    if (!brandId && brands.length > 1) {
      page(T.name + ' — القطاعات', '<p class="hint">اختار الشركة / القطاع اللي هتشتغل بيه.</p><div class="blist">' + brands.map(b => { const ts = smartTpls(type).filter(t => (t.smart.brandId || 'std') === b.id); const ok = ts.filter(t => t.smart.verified).length; return '<a class="bcard" href="#/smart/type/' + type + '/' + esc(b.id) + '" style="--bc:' + esc(b.color || '#1d3557') + '">' + brandBadge(b, 64) + '<div class="bx"><b>' + esc(b.name) + (b.en && b.en !== b.name ? ' <span class="en">' + esc(b.en) + '</span>' : '') + '</b><small>' + esc(b.sub || '') + '</small><div class="bch"><span>' + ts.length + ' سيستم</span>' + (ok ? '<span class="ok">✔ ' + ok + ' من الكتالوج</span>' : '') + '</div></div><i class="go">‹</i></a>'; }).join('') + '</div>', { back: '/smart' });
      return;
    }
    const br = brands.find(b => b.id === brandId) || brands[0] || { id: 'std', name: '', catalogs: [] };
    const ts = smartTpls(type).filter(t => (t.smart.brandId || 'std') === br.id);
    const nm = n => { const p = String(n || '').split(' • '); return p.length > 1 ? '<b>' + esc(p[0]) + '</b><span class="ar">' + esc(p.slice(1).join(' • ')) + '</span>' : '<b>' + esc(n) + '</b>'; };
    page(br.name || T.name, '<div class="bhero" style="--bc:' + esc(br.color || '#1d3557') + ';--bc2:' + esc(br.color2 || br.color || '#0f1b2d') + '">' + brandBadge(br, 72) + '<div class="sx"><b>' + esc(br.name) + '</b>' + (br.en && br.en !== br.name ? '<span class="en">' + esc(br.en) + '</span>' : '') + '<small>' + esc(T.name) + (br.sub ? ' • ' + esc(br.sub) : '') + '</small></div></div>' + ((br.catalogs || []).length ? '<div class="ibtns wrap">' + br.catalogs.map(k => '<a class="btn sm ghost" target="_blank" rel="noopener" href="' + esc(k.url) + '">📄 ' + esc(k.name || 'الكتالوج') + '</a>').join('') + '</div>' : '') + '<p class="hint">اختار السيستم. تقدر تعدّل التخصيم بتاعه عشان يطابق شغلك.</p>' + ts.map(t => '<div class="card sys"><div class="sysh"><div class="smi">' + typeIcon(type, 64) + '</div><div class="sx">' + (t.smart.series ? '<span class="code">' + esc(t.smart.series) + '</span>' : '') + nm(t.name) + '<small>' + esc(t.smart.desc || '') + '</small>' + (t.smart.verified ? '<span class="vok">✅ تخصيم معتمد من الكتالوج</span>' : '<span class="vno">⚠️ تخصيم مبدئي — راجع أول شغلانة قبل القص</span>') + '</div></div><div class="ibtns">' +
      '<button class="btn sm pri" data-pick="' + t.id + '">✅ اختيار</button>' + (t.smart.catalogUrl ? '<a class="btn sm ghost" target="_blank" rel="noopener" href="' + esc(t.smart.catalogUrl) + '">📄 الكتالوج</a>' : '') + '<a class="btn sm ghost" href="#/tpl/' + t.id + '">✂️ تعديل التخصيم</a></div></div>').join(''), { back: brands.length > 1 ? '/smart/type/' + type : '/smart' });
    on('[data-pick]', 'click', (e, el) => chooseProject(el.dataset.pick));
  }
  function chooseProject(tplId) {
    if (smartCtx.jobId && db.jobs[smartCtx.jobId]) return go('/smart/p/' + smartCtx.jobId + '/' + tplId);
    const act = Object.values(db.jobs).filter(j => !['done', 'cancel'].includes(j.stage)).sort((a, b) => b.no - a.no).slice(0, 8);
    modal('<h3>الشغل ده لمين؟</h3><button class="btn pri big" data-newp>➕ مشروع جديد</button>' + (act.length ? '<div class="fsep">أو ضيف على مشروع جاري</div>' + act.map(j => '<button class="btn ghost" data-jp="' + j.id + '">#' + j.no + ' ' + esc(j.title) + (custName(j.customerId) ? ' — ' + esc(custName(j.customerId)) : '') + '</button>').join('') : '') + '<div class="mbtns"><button class="btn ghost" data-c>إلغاء</button></div>', w => {
      w.querySelector('[data-c]').onclick = closeModal;
      w.querySelectorAll('[data-jp]').forEach(b => { b.onclick = () => { smartCtx.jobId = b.dataset.jp; closeModal(); go('/smart/p/' + b.dataset.jp + '/' + tplId); }; });
      w.querySelector('[data-newp]').onclick = () => form('مشروع جديد', [
        { k: 'title', label: 'اسم المشروع', value: ({ glass: 'زجاج ', pvc: 'شبابيك PVC ', wood: 'نجارة ', iron: 'حدادة ' }[(db.spec || {}).id] || 'شبابيك ') + fdate(today()), req: true },
        { k: 'cust', label: 'العميل', type: 'select', options: custSelectOptions() },
        { k: 'cname', label: 'اسم العميل الجديد', half: true }, { k: 'cphone', label: 'موبايل', type: 'tel', half: true }
      ], v => {
        let cid = v.cust; if (!cid && v.cname) { cid = uid(); db.customers[cid] = { id: cid, name: v.cname, phone: v.cphone, created: today() }; }
        const id = uid(); db.counters.job = (db.counters.job || 0) + 1;
        db.jobs[id] = { id, no: db.counters.job, title: v.title, customerId: cid || '', date: today(), stage: 'measure', items: [], manual: [], extras: [], payments: [], profitPct: toNum(db.settings.defaultProfit), discount: 0, useRemnants: true };
        save(); smartCtx.jobId = id; closeModal(); go('/smart/p/' + id + '/' + tplId); return false;
      }, { mount: w2 => { const s = w2.querySelector('#f_cust'); const tog = () => { w2.querySelectorAll('#f_cname,#f_cphone').forEach(x => { x.closest('label').style.display = s.value ? 'none' : ''; }); }; s.onchange = tog; tog(); } });
    });
  }
  // ---- project screen ----
  const smartSel = {};
  function smartProject(jobId, tplId) {
    const j = db.jobs[jobId], tpl = db.templates[tplId]; if (!j || !tpl) return go('/smart');
    smartCtx.jobId = jobId;
    const units = j.items.map((it, i) => ({ it, i, t: db.templates[it.tplId] })).filter(u => u.t && u.t.smart);
    let sel = smartSel[jobId]; if (sel === undefined || !j.items[sel]) sel = units.length ? units[units.length - 1].i : -1;
    const cur = sel >= 0 ? j.items[sel] : null, curT = cur ? db.templates[cur.tplId] : tpl;
    const curVars = cur ? E.buildVars(curT, cur.vals) : E.buildVars(tpl, {});
    const tot = units.reduce((a, u) => a + (Number(u.it.qty) || 1), 0);
    page(tpl.name, '<div class="card ptop"><b>#' + j.no + ' ' + esc(j.title) + '</b><small>' + esc(tpl.smart.brand || '') + ' • ' + tot + ' وحدة</small></div>' +
      (units.length ? '<div class="ustrip">' + units.map(u => { const v = E.buildVars(u.t, u.it.vals); return '<div class="ucard' + (u.i === sel ? ' on' : '') + '" data-sel="' + u.i + '">' + drawUnit(u.t, v, 110, 92, false) + '<b dir="ltr">' + fmt(v.W) + ' × ' + fmt(v.H) + '</b><small>' + esc(u.it.label || u.t.name) + '</small><span class="qb">' + (u.it.qty || 1) + '</span></div>'; }).join('') + '</div>' : '<div class="empty">لسه مفيش مقاسات — اضغط «إضافة مقاس جديد»</div>') +
      '<div class="card dwrap">' + drawUnit(curT, curVars, 340, 300, true) + (cur ? '<div class="dbtns"><button class="btn sm ghost" data-shimg>📤 مشاركة الرسمة</button><button class="btn sm ghost" data-v3d>🧊 عرض 3D</button></div>' : '') + (cur ? '<div class="uinfo">' + esc(curT.name) + ' • ' + esc(valText(curT, curVars)) + '</div><div class="ibtns c"><button class="btn sm ghost" data-ued="' + sel + '">✏️ تعديل</button><button class="btn sm ghost" data-udup="' + sel + '">⧉ تكرار</button><button class="btn sm ghost danger" data-udel="' + sel + '">🗑️ حذف</button></div>' : '<div class="uinfo">معاينة: ' + esc(tpl.name) + '</div>') + '</div>' +
      '<button class="btn pri big" data-uadd>➕ إضافة مقاس جديد</button>' +
      '<div class="row2"><a class="btn ' + (units.length ? 'dark' : 'ghost') + '" href="#/smartrep/' + jobId + '">📊 أظهر النتائج</a><a class="btn ghost" href="#/smart">🔁 نوع / سيستم تاني</a></div>' +
      '<a class="btn ghost" href="#/job/' + jobId + '">📋 فتح أمر الشغل (التسعير والفلوس)</a>', { back: '/smart/type/' + tpl.smart.type + '/' + (tpl.smart.brandId || 'std') });
    on('[data-sel]', 'click', (e, el) => { smartSel[jobId] = +el.dataset.sel; smartProject(jobId, tplId); });
    on('[data-uadd]', 'click', () => smartUnitForm(j, tpl, undefined, () => smartProject(jobId, tplId)));
    on('[data-ued]', 'click', (e, el) => { const i = +el.dataset.ued; smartUnitForm(j, db.templates[j.items[i].tplId], i, () => smartProject(jobId, tplId)); });
    on('[data-udup]', 'click', (e, el) => { const i = +el.dataset.udup; j.items.splice(i + 1, 0, JSON.parse(JSON.stringify(j.items[i]))); smartSel[jobId] = i + 1; save(); smartProject(jobId, tplId); });
    bindV3d(); bindShare('unit');
    on('[data-udel]', 'click', (e, el) => confirmBox('حذف المقاس ده؟', () => { j.items.splice(+el.dataset.udel, 1); smartSel[jobId] = undefined; save(); smartProject(jobId, tplId); }));
  }
  function smartUnitForm(j, tpl, idx, done) {
    const it = idx !== undefined ? JSON.parse(JSON.stringify(j.items[idx])) : { tplId: tpl.id, vals: {}, qty: 1, label: '' };
    const lastAcc = (j.items.slice().reverse().find(x => x.tplId === tpl.id && x.acc) || {}).acc || {};
    const acc = Object.assign({}, idx === undefined ? lastAcc : {}, it.acc || {});
    const slotsHtml = (tpl.slots || []).filter(sl => sl.role !== 'mat').map(sl => { const cur = acc[sl.k] !== undefined ? acc[sl.k] : sl.def; return '<label class="field"><span>' + esc(sl.label) + '</span><select data-sl="' + esc(sl.k) + '">' + (sl.opts || []).map(id => '<option value="' + esc(id) + '"' + (id === cur ? ' selected' : '') + '>' + (id ? esc((db.materials[id] || { name: id }).name) + ((db.materials[id] || {}).code ? ' — ' + esc(db.materials[id].code) : '') : '— بدون —') + '</option>').join('') + '</select></label>'; }).join('');
    const v = Object.assign({}, it.vals); tpl.inputs.forEach(i => { if (v[i.k] === undefined && i.k !== 'W' && i.k !== 'H') v[i.k] = i.def; });
    const nums = tpl.inputs.filter(i => !i.t && !i.hide && !i.adv && i.k !== 'W' && i.k !== 'H'), opts = tpl.inputs.filter(i => i.t && !i.hide), advs = tpl.inputs.filter(i => i.adv && !i.hide);
    const body = '<h3>' + (idx !== undefined ? 'تعديل مقاس — ' : 'مقاس جديد — ') + esc(tpl.name) + '</h3><div class="upv" id="upv"></div>' +
      '<div class="fgrid"><label class="field half"><span>' + esc(((tpl.inputs.find(i => i.k === 'W') || {}).label || 'العرض') + ' (سم)') + ' *</span><input id="u_W" inputmode="decimal" value="' + esc(v.W === undefined ? '' : v.W) + '" placeholder="مثال 120"></label><label class="field half"><span>' + esc(((tpl.inputs.find(i => i.k === 'H') || {}).label || 'الارتفاع') + ' (سم)') + ' *</span><input id="u_H" inputmode="decimal" value="' + esc(v.H === undefined ? '' : v.H) + '" placeholder="مثال 120"></label>' +
      '<label class="field half"><span>العدد</span><input id="u_qty" inputmode="numeric" value="' + esc(it.qty || 1) + '"></label><label class="field half"><span>المكان</span><input id="u_label" value="' + esc(it.label || '') + '" placeholder="الصالة / المطبخ"></label>' +
      nums.map(i => '<label class="field half"><span>' + esc(i.label) + '</span><input data-un="' + i.k + '" inputmode="decimal" value="' + esc(v[i.k]) + '"></label>').join('') + '</div>' +
      opts.map(i => i.t === 'choice' && i.ch.length > 6 ? '<label class="optg"><span>' + esc(i.label) + '</span><select class="osel" data-uos="' + i.k + '">' + i.ch.map(c => '<option value="' + c[0] + '"' + (Number(v[i.k]) === Number(c[0]) ? ' selected' : '') + '>' + esc(c[1]) + '</option>').join('') + '</select></label>' : '<div class="optg"><span>' + esc(i.label) + '</span><div class="seg">' + (i.t === 'bool' ? [[0, 'لا'], [1, 'نعم']] : i.ch).map(c => '<button data-uo="' + i.k + '" data-v="' + c[0] + '" class="' + (Number(v[i.k]) === Number(c[0]) ? 'on' : '') + '">' + esc(c[1]) + '</button>').join('') + '</div></div>').join('') +
      (advs.length ? '<details class="advd"><summary>📏 مقاسات القطاع (قيسها مرة واحدة من القطاع)</summary><div class="fgrid">' + advs.map(i => '<label class="field half"><span>' + esc(i.label) + '</span><input data-un="' + i.k + '" inputmode="decimal" value="' + esc(v[i.k]) + '"></label>').join('') + '</div></details>' : '') +
      (slotsHtml ? '<div class="fsep">الإكسسوارات</div><div class="fgrid">' + slotsHtml + '</div>' : '') + (tpl.smart && !tpl.smart.verified ? '<div class="warn sm">⚠️ تخصيم السيستم ده مبدئي — راجع المقاسات قبل القص</div>' : '') +
      '<div class="ferr" id="uerr"></div><div class="mbtns"><button class="btn pri" data-us>' + (idx !== undefined ? 'حفظ' : 'إضافة') + '</button><button class="btn ghost" data-uc>إلغاء</button></div>';
    modal(body, w => {
      const read = () => { v.W = w.querySelector('#u_W').value === '' ? undefined : toNum(w.querySelector('#u_W').value); v.H = w.querySelector('#u_H').value === '' ? undefined : toNum(w.querySelector('#u_H').value); w.querySelectorAll('[data-un]').forEach(x => { v[x.dataset.un] = toNum(x.value); }); };
      const upd = () => { read(); const pv = Object.assign({}, v, { W: v.W || 100, H: v.H || 100 }); const vars = E.buildVars(tpl, pv); const ex = E.expandItem(tpl, { vals: pv, qty: 1 }, db.materials); const big = ex.pieces.filter(p => { const m = db.materials[p.mat]; if (!m) return false; if (p.len !== undefined) return m.kind === 'bar' && toNum(m.length) > 0 && p.len > toNum(m.length); return m.kind === 'sheet' && toNum(m.w) > 0 && !((p.w <= m.w && p.h <= m.h) || (p.w <= m.h && p.h <= m.w)); });
        w.querySelector('#upv').innerHTML = drawUnit(tpl, vars, 300, 200, true) + (ex.errors.length ? '<div class="neg">' + ex.errors.map(esc).join('<br>') + '</div>' : '') + ((ex.warnings || []).length ? '<div class="warn">⚠️ ' + ex.warnings.map(esc).join('<br>⚠️ ') + '</div>' : '') + (big.length ? '<div class="warn">⚠️ ' + esc(big[0].name) + ' (' + (big[0].len !== undefined ? fmt(big[0].len) : sz(big[0].w, big[0].h)) + ') أكبر من مقاس الخامة — زوّد التقسيم (الأعمدة / الصفوف / الضلف) أو غيّر الخامة.</div>' : ''); };
      w.querySelectorAll('input').forEach(x => x.addEventListener('input', upd));
      w.querySelectorAll('[data-uos]').forEach(sl => { sl.onchange = () => { v[sl.dataset.uos] = toNum(sl.value); upd(); }; });
      w.querySelectorAll('[data-uo]').forEach(b => { b.onclick = () => { v[b.dataset.uo] = toNum(b.dataset.v); w.querySelectorAll('[data-uo="' + b.dataset.uo + '"]').forEach(x => x.classList.toggle('on', x === b)); upd(); }; });
      w.querySelector('[data-uc]').onclick = closeModal;
      w.querySelector('[data-us]').onclick = () => {
        read(); if (!(v.W > 0 && v.H > 0)) { w.querySelector('#uerr').textContent = 'اكتب العرض والارتفاع'; return; }
        const ex = E.expandItem(tpl, { vals: v, qty: 1 }, db.materials); if (ex.errors.length) { w.querySelector('#uerr').textContent = ex.errors[0]; return; }
        w.querySelectorAll('[data-sl]').forEach(x => { acc[x.dataset.sl] = x.value; });
        const o = { tplId: tpl.id, vals: Object.assign({}, v), acc: Object.assign({}, acc), qty: Math.max(1, Math.round(toNum(w.querySelector('#u_qty').value) || 1)), label: w.querySelector('#u_label').value.trim() };
        if (idx !== undefined) j.items[idx] = Object.assign({}, j.items[idx], o); else { j.items.push(o); smartSel[j.id] = j.items.length - 1; }
        save(); closeModal(); toast(idx !== undefined ? 'اتعدّل' : 'اتضاف ✅'); done();
      };
      upd();
    });
  }

  // ---- reports ----
  const smartRepTab = {};
  routes.smartrep = function (jobId, tab) {
    const j = db.jobs[jobId]; if (!j) return go('/smart');
    const c = jobCalc(j); const M = db.materials;
    const hasCut = c.itemRows.some(r => r.ex.pieces.some(p => p.len !== undefined || (p.w !== undefined && p.group !== 'glass')));
    tab = tab || smartRepTab[jobId] || (hasCut ? 'cut' : 'glass'); if (!hasCut && (tab === 'cut' || tab === 'opt')) tab = 'glass'; smartRepTab[jobId] = tab;
    j.done = j.done || { cut: {}, asm: {} }; j.done.cut = j.done.cut || {}; j.done.asm = j.done.asm || {};
    const tabs = [['cut', '✂️ القطع'], ['asm', '🔧 التجميع'], ['draw', '📐 الرسومات'], ['glass', '🔷 الزجاج'], ['mat', '📦 الخامات'], ['acc', '🔩 الإكسسوارات'], ['opt', '📏 تقسيم الأعواد'], ['sheets', '🪵 تقسيم الألواح']];
    if (!hasCut) for (let i = tabs.length - 1; i >= 0; i--) if (tabs[i][0] === 'cut' || tabs[i][0] === 'opt') tabs.splice(i, 1);
    let h = '';
    const head = (t) => '<div class="rhead"><b>' + t + '</b><span>#' + j.no + ' ' + esc(j.title) + (custName(j.customerId) ? ' — ' + esc(custName(j.customerId)) : '') + ' • ' + fdate(today()) + '</span></div>';
    if (tab === 'cut') {
      const byMat = {};
      c.itemRows.forEach(r => r.ex.pieces.filter(p => p.len !== undefined).forEach(p => { const k = p.name + '|' + p.len + '|' + p.angle; const g = (byMat[p.mat] = byMat[p.mat] || {}); g[k] = g[k] || { name: p.name, len: p.len, angle: p.angle, n: 0 }; g[k].n += p.qty; }));
      let tot = 0, dn = 0; Object.keys(byMat).forEach(mid => Object.values(byMat[mid]).forEach(r => { tot += r.n; if (j.done.cut[mid + '|' + r.name + '|' + r.len + '|' + r.angle]) dn += r.n; }));
      h = head('تقرير التقطيع') + '<div class="card wsm noprint"><div class="ch"><b>🛠️ وضع الورشة</b><span>اتقص ' + dn + ' من ' + tot + ' قطعة</span></div><div class="pbar"><i style="width:' + (tot ? Math.round(dn / tot * 100) : 0) + '%"></i></div><small class="mut">اضغط على أي سطر لما تخلّص قصه</small>' + (dn ? ' <button class="x" data-ckclr>مسح العلامات</button>' : '') + '</div>' +
        Object.keys(byMat).map(mid => { const m = M[mid] || {}; const rows = Object.values(byMat[mid]).sort((a, b) => b.len - a.len); return '<div class="card rep"><div class="ch"><b>' + esc(m.name || mid) + '</b>' + (m.code ? '<span class="code big">' + esc(m.code) + '</span>' : '') + '</div><table class="rtbl ck"><thead><tr><th>القطعة</th><th>الطول</th><th>الزاوية</th><th>العدد</th></tr></thead><tbody>' + rows.map(r => { const key = mid + '|' + r.name + '|' + r.len + '|' + r.angle; return '<tr data-ck="' + esc(key) + '" class="' + (j.done.cut[key] ? 'done' : '') + '"><td>' + (j.done.cut[key] ? '✅ ' : '') + esc(r.name) + '</td><td><b>' + fmt(r.len) + '</b></td><td>' + esc(r.angle) + '</td><td>' + r.n + '</td></tr>'; }).join('') + '</tbody></table></div>'; }).join('');
      { // board / sheet pieces (PVC & panel kitchens): one table per board, each piece w × h
        const bs = {}; c.itemRows.forEach(r => r.ex.pieces.filter(p => p.w !== undefined && p.group !== 'glass' && (M[p.mat] || {}).kind === 'sheet' && p.mat !== 'k_glass4').forEach(p => { const k = p.name.replace(/ \[.*\]$/, '') + '|' + p.w + '|' + p.h; const g = (bs[p.mat] = bs[p.mat] || {}); g[k] = g[k] || { name: p.name.replace(/ \[.*\]$/, ''), w: p.w, h: p.h, n: 0 }; g[k].n += p.qty; }));
        if (Object.keys(bs).length) h += '<div class="fsep">🪵 قطع الألواح (بالمقاس)</div>' + Object.keys(bs).map(mid => { const m = M[mid] || {}; const rows = Object.values(bs[mid]).sort((a, b) => b.w * b.h - a.w * a.h); return '<div class="card rep"><div class="ch"><b>' + esc(m.name || mid) + '</b><span>' + rows.reduce((a, r) => a + r.n, 0) + ' قطعة</span></div><table class="rtbl ck"><thead><tr><th>القطعة</th><th>المقاس</th><th>العدد</th></tr></thead><tbody>' + rows.map(r => { const key = 'S|' + mid + '|' + r.name + '|' + r.w + '|' + r.h; return '<tr data-ck="' + esc(key) + '" class="' + (j.done.cut[key] ? 'done' : '') + '"><td>' + esc(r.name) + '</td><td dir="ltr"><b>' + fmt(r.w) + ' × ' + fmt(r.h) + '</b></td><td>' + r.n + '</td></tr>'; }).join('') + '</tbody></table></div>'; }).join('') + '<p class="hint">تقسيم الألواح على اللوح الكامل في تبويب «🪵 تقسيم الألواح».</p>';
      }
    } else if (tab === 'asm') {
      const GN = { frame: 'الحلق', sash: 'الضلف', net: 'السلك', bead: 'الكلبس', glass: 'الزجاج', panel: 'الحشو', '': 'أخرى' };
      h = head('تقرير التجميع') + c.itemRows.map((r, n) => {
        const q = Number(r.it.qty) || 1; const one = E.expandItem(r.tpl, { vals: r.it.vals, acc: r.it.acc, qty: 1 }, M); const groups = {};
        one.pieces.forEach(p => { (groups[p.group || ''] = groups[p.group || ''] || []).push(p); });
        return '<div class="card rep asm"><div class="asmh">' + (r.tpl.smart ? drawUnit(r.tpl, one.vars, 120, 100, false) : '') + '<div><b>' + (n + 1) + ') ' + esc(r.it.label ? r.it.label + ' — ' : '') + esc(r.tpl.name) + '</b><div dir="ltr" class="asz">' + fmt(one.vars.W) + ' × ' + fmt(one.vars.H) + '</div><small>' + esc(valText(r.tpl, one.vars)) + '</small><div class="qb2">العدد: ' + q + '</div><button class="asmck noprint' + (j.done.asm[r.idx] ? ' on' : '') + '" data-ack="' + r.idx + '">' + (j.done.asm[r.idx] ? '✅ اتجمعت' : '⬜ علّم إنها اتجمعت') + '</button></div></div>' +
          Object.keys(groups).map(gk => '<div class="ag"><span>' + (GN[gk] || gk) + '</span>' + groups[gk].map(p => esc(p.name) + ' <b>' + (p.len !== undefined ? fmt(p.len) : sz(p.w, p.h)) + '</b> <small class="mut">(' + p.qty + ' قطعة)</small>').join(' • ') + '</div>').join('') +
          (one.accs.length ? '<div class="ag"><span>إكسسوار</span>' + one.accs.map(a => esc((M[a.mat] || {}).name || '') + ' ' + fmt(a.qty)).join(' • ') + '</div>' : '') + '</div>';
      }).join('');
    } else if (tab === 'draw') {
      h = head('الرسومات التفصيلية') + c.itemRows.filter(r => r.tpl.smart).map((r, n) => {
        const one = E.expandItem(r.tpl, { vals: r.it.vals, acc: r.it.acc, qty: 1 }, M); const v = one.vars; const chips = [];
        if (isK(r.tpl)) { chips.push(['المقاس', fmt(v.W) + ' × ' + fmt(v.H) + ' × ' + fmt(v.D)]); if (v.DW) chips.push(['الدرفة', fmt(v.DW) + ' × ' + fmt(v.DH)]); if (toNum(v.DFH)) chips.push(['وش الدرج', fmt(toNum(r.it.vals.W) - 2 * toNum(v.DG)) + ' × ' + fmt(E.round1(v.DFH))]); }
        else { chips.push([isGlassT(r.tpl) || isWoodT(r.tpl) || isIronT(r.tpl) || /^(smx_(cwall|pergola|screen|rail|part)|pv_fold)$/.test(r.tpl.id) ? 'المقاس' : 'الحلق', fmt(v.W) + ' × ' + fmt(v.H)]); if (v.SW && !isGlassT(r.tpl) && !isWoodT(r.tpl) && !isIronT(r.tpl)) chips.push(['الضلفة', fmt(v.SW) + ' × ' + fmt(v.SH)]); }
        one.pieces.filter(p => p.w !== undefined && p.group === 'glass').forEach(p => chips.push([p.name, fmt(p.w) + ' × ' + fmt(p.h) + ' (' + p.qty + ')']));
        return '<div class="card rep shwrap"><div class="ch"><b>' + (n + 1) + ') ' + esc(r.it.label ? r.it.label + ' — ' : '') + esc(r.tpl.name) + '</b><span>× ' + (r.it.qty || 1) + '</span></div>' + drawUnit(r.tpl, v, 340, 260, true) + '<div class="chips2">' + chips.map(c => '<span><small>' + esc(c[0]) + '</small><b dir="ltr">' + c[1] + '</b></span>').join('') + '</div><button class="btn sm ghost noprint" data-shimg>📤 مشاركة كصورة</button></div>';
      }).join('');
    } else if (tab === 'glass') {
      const rows = {}; let area = 0;
      c.itemRows.forEach(r => r.ex.pieces.filter(p => p.w !== undefined && (p.group === 'glass' || /زجاج|مراية|سيكوريت/.test((M[p.mat] || {}).name || ''))).forEach(p => { const k = p.mat + '|' + p.w + '|' + p.h; rows[k] = rows[k] || { mat: p.mat, w: p.w, h: p.h, n: 0, name: p.name }; rows[k].n += p.qty; area += p.w * p.h * p.qty / 10000; }));
      const list = Object.values(rows).sort((a, b) => b.w * b.h - a.w * a.h);
      h = head('تقرير الزجاج') + (list.length ? '<div class="card rep"><table class="rtbl"><thead><tr><th>النوع</th><th>العرض × الارتفاع</th><th>العدد</th><th>م²</th></tr></thead><tbody>' + list.map(r => '<tr><td>' + esc((M[r.mat] || {}).name || '') + '<small>' + esc(r.name) + '</small></td><td><b>' + sz(r.w, r.h) + '</b></td><td>' + r.n + '</td><td>' + fmt(r.w * r.h * r.n / 10000) + '</td></tr>').join('') + '</tbody></table><div class="rtot">إجمالي مساحة الزجاج: <b>' + fmt(area) + ' م²</b></div></div>' : '<div class="empty">مفيش زجاج</div>');
    } else if (tab === 'mat') {
      let kg = 0, winA = 0; c.itemRows.forEach(r => { winA += (toNum(r.ex.vars.W) * toNum(r.ex.vars.H) / 10000) * (Number(r.it.qty) || 1); });
      const rows = Object.keys(c.cuts).map(mid => { const m = M[mid] || {}; const r = c.cuts[mid]; if (r.kind === 'bar') { const wt = (r.totalLen / 100) * toNum(m.weight); kg += wt; return '<tr><td>' + esc(m.name || mid) + (m.code ? '<small class="code">' + esc(m.code) + '</small>' : '') + '</td><td>' + fmt(r.totalLen / 100) + ' م</td><td>' + r.newBars + ' عود' + (r.usedRemnants.length ? ' + ' + r.usedRemnants.length + ' باقي' : '') + '</td><td>' + (m.weight ? fmt(wt) + ' كجم' : '—') + '</td></tr>'; } return '<tr><td>' + esc(m.name || mid) + '</td><td>' + fmt(r.usedM2) + ' م²</td><td>' + r.count + ' لوح</td><td>—</td></tr>'; }).join('');
      h = head('تقرير الخامات') + '<div class="card rep"><table class="rtbl"><thead><tr><th>الخامة</th><th>الكمية</th><th>عيدان / ألواح</th><th>الوزن</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '<div class="stats"><div class="stat"><b>' + fmt(winA) + '</b><span>' + ({ glass: 'مساحة الزجاج م²', wood: 'مساحة الشغل م²', iron: 'مساحة الشغل م²' }[(db.spec || {}).id] || 'مساحة الشبابيك م²') + '</span></div><div class="stat"><b>' + fmt(kg) + '</b><span>' + ({ alu: 'وزن الألوميتال كجم', iron: 'وزن الحديد كجم', pvc: 'وزن القطاعات كجم' }[(db.spec || {}).id] || 'وزن القطاعات كجم') + '</span></div><div class="stat"><b>' + c.itemRows.reduce((a, r) => a + (Number(r.it.qty) || 1), 0) + '</b><span>عدد الوحدات</span></div></div>';
    } else if (tab === 'acc') {
      const ids = Object.keys(c.accs);
      h = head('تقرير الإكسسوارات') + (ids.length ? '<div class="card rep"><table class="rtbl"><thead><tr><th>البيان</th><th>العدد</th></tr></thead><tbody>' + ids.map(mid => '<tr><td>' + esc((M[mid] || {}).name || mid) + ((M[mid] || {}).code ? '<small class="code">' + esc(M[mid].code) + '</small>' : '') + '</td><td><b>' + fmt(c.accs[mid]) + '</b> ' + esc((M[mid] || {}).unit || '') + '</td></tr>').join('') + '</tbody></table></div>' : '<div class="empty">مفيش إكسسوارات</div>');
    } else {
      const rem = remBox(j, 'noprint') + wasteReport(c);
      h = tab === 'sheets' ? head('تقسيم الألواح') + cutBlocks(c, true, 'sheet') : head('تقسيم الأعواد') + rem + cutBlocks(c, true, 'bar');
    }
    page('النتائج', '<div class="rtabs noprint">' + tabs.map(t => '<button class="' + (tab === t[0] ? 'on' : '') + '" data-rt="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>' +
      (c.errors.length ? '<div class="warn">' + c.errors.map(esc).join('<br>') + '</div>' : '') + (c.itemRows.some(r => r.tpl.smart && !r.tpl.smart.verified) && ['cut', 'asm', 'glass', 'opt', 'sheets'].includes(tab) ? '<div class="warn">⚠️ في سيستم تخصيمه مبدئي — راجع أول وحدة على الطبيعة قبل ما تقص الباقي' + (cfg().whatsapp ? '<button class="btn sm ghost noprint" data-rwrong style="margin-top:6px">🛠️ لقيت تخصيم غلط؟ بلّغنا</button>' : '') + '</div>' : '') + (c.itemRows.length ? h : '<div class="empty">مفيش مقاسات في المشروع ده</div>') +
      '<div class="row3 noprint"><button class="btn pri" data-rp>🖨️ طباعة / PDF</button><button class="btn wa" data-rw>💬 واتساب</button><button class="btn ghost" data-rc>📋 نسخ</button></div>', { back: true });
    on('[data-rt]', 'click', (e, el) => { routes.smartrep(jobId, el.dataset.rt); });
    on('[data-rwrong]', 'click', () => reportWrong(c));
    on('[data-rem]', 'change', (e, el) => { j.useRemnants = el.checked; save(); routes.smartrep(jobId, tab); });
    on('[data-ck]', 'click', (e, el) => { const k = el.dataset.ck; if (j.done.cut[k]) delete j.done.cut[k]; else j.done.cut[k] = 1; save(); const y = window.scrollY; routes.smartrep(jobId, 'cut'); window.scrollTo(0, y); });
    on('[data-ckclr]', 'click', () => confirmBox('مسح كل علامات القص؟', () => { j.done.cut = {}; save(); routes.smartrep(jobId, 'cut'); }, 'امسح'));
    on('[data-ack]', 'click', (e, el) => { const k = el.dataset.ack; if (j.done.asm[k]) delete j.done.asm[k]; else j.done.asm[k] = 1; save(); const y = window.scrollY; routes.smartrep(jobId, 'asm'); window.scrollTo(0, y); });
    bindV3d(); bindShare('osta-' + j.no);
    on('[data-rp]', 'click', () => window.print());
    const txt = () => { const el = app().querySelector('.page'); const clone = el.cloneNode(true); clone.querySelectorAll('.noprint,svg,.rtabs').forEach(x => x.remove()); clone.querySelectorAll('tr').forEach(tr => { tr.insertAdjacentText('beforeend', '\n'); tr.querySelectorAll('td,th').forEach(td => td.insertAdjacentText('beforeend', ' | ')); }); clone.querySelectorAll('.card,.rhead,.ag,.rtot,.stat').forEach(x => x.insertAdjacentText('beforeend', '\n')); return clone.textContent.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim(); };
    on('[data-rw]', 'click', () => { const cu = db.customers[j.customerId]; window.open('https://wa.me/?text=' + encodeURIComponent('*' + (db.settings.shopName || '') + '*\n' + txt()), '_blank'); });
    on('[data-rc]', 'click', () => { const t = txt(); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('اتنسخ'), () => toast('مقدرتش أنسخ')); });
  };

  // ---- catalogs ----
  routes.catalogs = function () {
    const spec = specOf((db.spec || {}).id) || {}; const list = (spec.catalogs || []).slice();
    (spec.brands || []).forEach(b => (b.catalogs || []).forEach(k => { if (!list.some(x => x.url === k.url)) list.push({ brand: b.name, name: k.name, url: k.url }); }));
    smartTpls().forEach(t => { if (t.smart.catalogUrl && !list.some(x => x.url === t.smart.catalogUrl)) list.push({ name: t.name, brand: t.smart.brand, url: t.smart.catalogUrl }); });
    page('الكتالوجات', '<p class="hint">ℹ️ الكتالوجات وأسماء الشركات ملك أصحابها، ومعروضة علشان تعرف قطاعك بس — Nibrix مش تابعة لأي شركة منهم.</p>' + (list.length ? '<div class="sgrid2">' + list.map(x => '<a class="smcard" target="_blank" rel="noopener" href="' + esc(x.url) + '"><div class="smi big">' + (/\.pdf($|\?)/i.test(x.url) ? '📕' : '🖼️') + '</div><b>' + esc(x.brand || x.name) + '</b><small>' + esc(x.brand ? x.name : '') + '</small><span class="btn sm ghost">📄 مشاهدة الكتالوج</span></a>').join('') + '</div>' : '<div class="empty">لسه مفيش كتالوجات منشورة لتخصصك</div>'), { back: true });
  };

  // ---- works gallery (IndexedDB) ----
  const IDB = { db: null, open() { return this.db ? Promise.resolve(this.db) : new Promise((res, rej) => { const r = indexedDB.open('osta_media', 1); r.onupgradeneeded = () => r.result.createObjectStore('img'); r.onsuccess = () => { this.db = r.result; res(r.result); }; r.onerror = () => rej(r.error); }); },
    put(k, v) { return this.open().then(d => new Promise((res, rej) => { const t = d.transaction('img', 'readwrite'); t.objectStore('img').put(v, k); t.oncomplete = res; t.onerror = () => rej(t.error); })); },
    get(k) { return this.open().then(d => new Promise(res => { const r = d.transaction('img').objectStore('img').get(k); r.onsuccess = () => res(r.result); r.onerror = () => res(null); })); },
    del(k) { return this.open().then(d => new Promise(res => { const t = d.transaction('img', 'readwrite'); t.objectStore('img').delete(k); t.oncomplete = res; t.onerror = res; })); },
    all() { return this.open().then(d => new Promise(res => { const out = {}; const r = d.transaction('img').objectStore('img').openCursor(); r.onsuccess = () => { const cu = r.result; if (cu) { out[cu.key] = cu.value; cu.continue(); } else res(out); }; r.onerror = () => res(out); })); } };
  function compressImg(file, max) {
    return new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)); const cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); res(cv.toDataURL('image/jpeg', 0.8)); }; im.onerror = rej; im.src = fr.result; }; fr.onerror = rej; fr.readAsDataURL(file); });
  }
  function fillImgs(root) { (root || app()).querySelectorAll('img[data-mid]').forEach(im => { IDB.get(im.dataset.mid).then(d => { if (d) im.src = d; }); }); }
  routes.works = function (id) {
    db.works = db.works || [];
    if (id) {
      const wk = db.works.find(x => x.id === id); if (!wk) return go('/works');
      page(wk.title, '<div class="card">' + (wk.desc ? '<p>' + esc(wk.desc) + '</p>' : '') + '<small class="mut">' + fdate(wk.date) + (wk.kind ? ' • ' + esc(wk.kind) : '') + '</small></div>' + wk.imgs.map(m => '<img class="wbig" data-mid="' + m + '" alt="">').join('') +
        '<div class="row2"><button class="btn wa" data-wsh>📤 مشاركة</button><button class="btn danger ghost" data-wdel>🗑️ حذف</button></div>', { back: '/works' });
      fillImgs();
      on('[data-wdel]', 'click', () => confirmBox('حذف العمل ده بصوره؟', () => { wk.imgs.forEach(m => IDB.del(m)); db.works = db.works.filter(x => x !== wk); save(); go('/works'); }));
      on('[data-wsh]', 'click', async () => {
        try { const files = []; for (const m of wk.imgs) { const d = await IDB.get(m); if (d) { const b = await (await fetch(d)).blob(); files.push(new File([b], 'osta-' + m + '.jpg', { type: 'image/jpeg' })); } }
          const text = wk.title + (wk.desc ? '\n' + wk.desc : '') + '\n' + (db.settings.shopName || '') + (db.settings.shopPhone ? ' 📞 ' + db.settings.shopPhone : '');
          if (navigator.canShare && navigator.canShare({ files })) await navigator.share({ files, text }); else if (navigator.share) await navigator.share({ text }); else toast('المشاركة مش مدعومة هنا');
        } catch (e) { if (e && e.name !== 'AbortError') toast('مقدرتش أشارك'); }
      });
      return;
    }
    const list = db.works.slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    page('أعمالنا', '<p class="hint">اعرض شغلك: صوّر الشغل بعد التركيب وابعته للعملاء كمعرض أعمال.</p>' + (list.length ? '<div class="wgrid">' + list.map(w => '<a class="wcard" href="#/works/' + w.id + '"><img data-mid="' + (w.imgs[0] || '') + '" alt=""><b>' + esc(w.title) + '</b><small>' + w.imgs.length + ' صورة • ' + fdate(w.date) + '</small></a>').join('') + '</div>' : '<div class="empty">لسه مفيش أعمال. ضيف أول شغل ليك 📸</div>') + '<button class="btn pri big" data-wadd>➕ إضافة عمل</button>', { back: true });
    fillImgs();
    on('[data-wadd]', 'click', () => {
      modal('<h3>إضافة عمل</h3><div class="fgrid"><label class="field"><span>العنوان *</span><input id="w_t" placeholder="مثال: شبابيك جرار — فيلا الشيخ زايد"></label><label class="field half"><span>النوع</span><input id="w_k" placeholder="شبابيك / مطبخ / باب"></label><label class="field half"><span>التاريخ</span><input id="w_d" type="date" value="' + today() + '"></label><label class="field"><span>وصف</span><textarea id="w_x" rows="2"></textarea></label>' +
        '<label class="field"><span>الصور *</span><input id="w_f" type="file" accept="image/*" multiple></label><div class="wprev" id="w_p"></div></div><div class="ferr" id="w_e"></div><div class="mbtns"><button class="btn pri" data-ws>حفظ</button><button class="btn ghost" data-wc>إلغاء</button></div>', w => {
        let imgs = [];
        w.querySelector('[data-wc]').onclick = closeModal;
        w.querySelector('#w_f').onchange = async e => { w.querySelector('#w_e').textContent = 'بنجهّز الصور...'; for (const f of Array.from(e.target.files).slice(0, 12)) { try { imgs.push(await compressImg(f, 1280)); } catch (x) {} } w.querySelector('#w_p').innerHTML = imgs.map(d => '<img src="' + d + '">').join(''); w.querySelector('#w_e').textContent = ''; };
        w.querySelector('[data-ws]').onclick = async () => {
          const t = w.querySelector('#w_t').value.trim(); if (!t) return (w.querySelector('#w_e').textContent = 'اكتب العنوان'); if (!imgs.length) return (w.querySelector('#w_e').textContent = 'اختار صورة واحدة على الأقل');
          try { const ids = []; for (const d of imgs) { const k = 'w' + uid(); await IDB.put(k, d); ids.push(k); }
            db.works.push({ id: uid(), title: t, kind: w.querySelector('#w_k').value.trim(), desc: w.querySelector('#w_x').value.trim(), date: w.querySelector('#w_d').value || today(), imgs: ids }); save(); closeModal(); toast('اتضاف ✅'); routes.works();
          } catch (x) { w.querySelector('#w_e').textContent = 'مقدرتش أحفظ الصور على الجهاز'; }
        };
      });
    });
  };

  // ================= KITCHENS (مطابخ ألوميتال) =================
  const KSTR = { t25: { STR: 1, TS: 2.5, tube: 'k_tube25', t: 'علبة ألومنيوم 2.5×2.5' }, t30: { STR: 1, TS: 3, tube: 'k_tube30', t: 'علبة ألومنيوم 3×3' }, t40: { STR: 1, TS: 4, tube: 'k_tube40', t: 'علبة ألومنيوم 4×4' }, flat: { STR: 2, TS: 0, tube: '', t: 'مسطحات 18 مم (بدون علب)' } };
  const KCAT = { base: 'سفلي', wall: 'علوي', tall: 'دولاب', corner: 'ركنة', fixed: 'ثابت' };
  const KPTAB = [['base', 'سفلي', '▤'], ['wall', 'علوي', '▭'], ['tall', 'دولاب', '▯'], ['corner', 'ركنة', '◣'], ['fixed', 'ثابت', '▮'], ['appl', 'أجهزة', '⚡'], ['open', 'شباك وباب', '⊞']];
  const kPalTpls = tab => myT().filter(t => isK(t) && (tab === 'corner' || tab === 'fixed' || tab === 'appl' ? (t.smart.k || {}).grp === tab : (t.smart.k || {}).cat === tab && !(t.smart.k || {}).grp));
  const KDEF = { str: 't30', door: 'k_door_flat', infill: 'k_hpl', panel: 'k_hpl', back: 'k_back', T: 1.8, DG: 0.3, DPF: 2, DPI: 0.8, DRH: 18, wallLen: 300, wallLen2: 0, slabMax: 300, over: 2, sinkD: 45, hobW: 56, hobD: 49, baseH: 72, wallH: 70, tallH: 210, baseD: 56, wallD: 33, legs: 10, top: 3, gapWall: 60, wallLen2: 0, JA: 90, DJ: 45, BM: 1, HB: 0, HBV: 3 };
  const kTpls = cat => myT().filter(t => t.smart && t.smart.type === 'kitchen' && (!cat || (t.smart.k || {}).cat === cat));
  const isKTpl = t => t && t.smart && t.smart.type === 'kitchen';
  const isK = t => t && t.smart && t.smart.type === 'kitchen';
  function kcfg(j) { j.kitchen = Object.assign({}, KDEF, j.kitchen || {}); return j.kitchen; }
  const kPV = () => ['pvc', 'wood'].includes((db.spec || {}).id);
  const KBD = () => (db.spec || {}).id === 'wood' ? { panel: 'wd_mel18', back: 'wd_hdf3', front: 'wd_acr18', re: /^(wd_(mel|mdf|hpl|acr|ver|chip|green|hdf)|wd_ply)/ } : { panel: 'kp_pvc18', back: 'kp_back5', front: 'kp_hg18', re: /^kp_(pvc|hg|mt|wd|back)/ };
  const isPvT = t => !!(t && t.smart && (t.smart.k || {}).board);
  function kApplyTo(j, it) {
    const k = kcfg(j), S = KSTR[k.str] || KSTR.t30;
    if (isPvT(db.templates[it.tplId])) {
      Object.assign(it.vals, { STR: 2, TS: 0, T: toNum(k.T) || 1.8, DG: toNum(k.DG), DPF: toNum(k.DPF), DPI: toNum(k.DPI), DRH: toNum(k.DRH) || 18, JA: 90, DJ: toNum(k.DJ) || 45, BM: toNum(k.BM) || 1, HB: toNum(k.HB) ? 1 : 0, HBV: toNum(k.HBV) || 3 });
      const bd = db.templates[it.tplId].ind === 'wood' ? { panel: 'wd_mel18', back: 'wd_hdf3', front: 'wd_acr18' } : { panel: 'kp_pvc18', back: 'kp_back5', front: 'kp_hg18' }; const okM = (id, d) => (id && db.materials[id] && (db.materials[id].ind || '') === (db.materials[d] || {}).ind ? id : d);
      it.acc = Object.assign({}, it.acc || {}, { panel: okM(k.ppanel, bd.panel), back: okM(k.pback, bd.back), infill: okM(k.pfront, bd.front), door: k.door });
      return;
    }
    Object.assign(it.vals, { STR: S.STR, TS: S.TS || 3, T: toNum(k.T) || 1.8, DG: toNum(k.DG), DPF: toNum(k.DPF), DPI: toNum(k.DPI), DRH: toNum(k.DRH) || 18, JA: toNum(k.JA) || 90, DJ: toNum(k.DJ) || 45, BM: toNum(k.BM) || 1, HB: toNum(k.HB) ? 1 : 0, HBV: toNum(k.HBV) || 3 });
    it.acc = Object.assign({}, it.acc || {}, { tube: S.tube || 'k_tube30', panel: S.STR === 2 && k.panel !== 'k_flat18' ? k.panel : k.panel, back: k.back, door: k.door, infill: k.infill });
  }
  function kApplyAll(j) { j.items.forEach(it => { if (isK(db.templates[it.tplId])) kApplyTo(j, it); }); }

  // front drawing of one unit (SVG fragment); x,y top-left of body, s = px per cm
  // ---------- finishes & colours ----------
  const KCOLDEF = { front: 'fb_white', front2: '', body: 'fb_white', frame: 'al_silver', glass: 'gl_clear', handle: 'hd_steel', top: 'tp_black', wall: 'wl_cream', splash: 'wl_tile', floor: 'fl_beige' };
  const KCG = { fiber: 'فايبر', clad: 'كلادينج', uv: 'UV', wood: 'خشابي وملامين', acr: 'أكريليك', pvcb: 'ألواح PVC', frame: 'قطاع', top: 'رخامة', handle: 'مقبض', wall: 'حيطة', floor: 'أرضية', glass: 'زجاج', appl: 'أجهزة' };
  const KC_NEW = /^(al_(1013|1015|7001|9010|9016|9005|9011|cafe|woak|wwal)|gl_|ap_|fg_|ca_|cw_|uv_ec|eg_|ml_|ac_|pb_)/;
  const isAppl = t => !!(t && t.smart && (t.smart.k || {}).shape === 'appl');
  const kHasGlass = t => { const k = (t && t.smart && t.smart.k) || {}; return !!k.glass || (k.secs || []).some(sc => sc.cells.some(c => c.g)); };
  function kColors() { const cf = cat().config || {}, c = cf.colors; if (!(Array.isArray(c) && c.length)) return D.KCOLORS; const have = new Set(c.map(x => x.id)), del = new Set(Array.isArray(cf.colorsDel) ? cf.colorsDel : []); return c.concat(D.KCOLORS.filter(x => KC_NEW.test(x.id) && !have.has(x.id) && !del.has(x.id))); }
  function kCol(id) { return id ? kColors().find(c => c.id === id) || null : null; }
  // fronts / carcass colours offered per craft — PVC and wood kitchens never show aluminium profiles or fiber/cladding sheets
  const kSpecId = () => (db.spec || {}).id;
  function kFG() { const s = kSpecId(); return s === 'pvc' ? ['pvcb'] : s === 'wood' ? ['acr', 'wood'] : ['fiber', 'clad', 'uv', 'wood']; }
  function kBodyG() { const s = kSpecId(); return s === 'pvc' ? ['pvcb'] : s === 'wood' ? ['wood'] : ['fiber', 'clad', 'uv', 'wood']; }
  function kColCfg(k) {
    k.col = Object.assign({}, KCOLDEF, k.col || {}); const s = kSpecId();
    if (s === 'pvc' || s === 'wood') { const ok = (id, gs) => { const c = kCol(id); return c && gs.includes(c.g); };
      if (!ok(k.col.front, kFG())) k.col.front = s === 'pvc' ? 'pb_white' : 'ac_white'; if (k.col.front2 && !ok(k.col.front2, kFG())) k.col.front2 = '';
      if (!ok(k.col.body, kBodyG())) k.col.body = s === 'pvc' ? 'pb_white' : 'eg_w1000'; k.col.frame = k.col.front; }
    return k.col;
  }
  function shade(hex, a) { hex = (hex || '#888888').replace('#', ''); if (hex.length === 3) hex = hex.split('').map(x => x + x).join(''); const n = parseInt(hex, 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; const f = v => Math.max(0, Math.min(255, Math.round(a < 0 ? v * (1 + a) : v + (255 - v) * a))); return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join(''); }
  function kPat(c) {
    const id = 'kc_' + c.id, h = c.hex, dk = shade(h, -0.16), lt = shade(h, 0.14); const lum = parseInt(h.slice(1, 3), 16) + parseInt(h.slice(3, 5), 16) + parseInt(h.slice(5, 7), 16);
    if (c.t === 'wood') { let l = ''; for (let i = 0; i < 9; i++) { const x = 3 + i * 4.3 + (i % 3); l += '<path d="M' + x + ' 0 C' + (x + 2) + ' 30 ' + (x - 2) + ' 60 ' + (x + 1) + ' 90 S' + (x - 1) + ' 120 ' + x + ' 120" stroke="' + (i % 2 ? dk : lt) + '" stroke-width="' + (i % 3 ? 0.7 : 1.3) + '" fill="none" opacity=".75"/>'; } return '<pattern id="' + id + '" width="40" height="120" patternUnits="userSpaceOnUse"><rect width="40" height="120" fill="' + h + '"/>' + l + '<ellipse cx="22" cy="70" rx="3" ry="8" fill="none" stroke="' + dk + '" stroke-width=".7" opacity=".6"/></pattern>'; }
    if (c.t === 'marble') { const dark = lum < 300; const vein = dark ? shade(h, 0.35) : shade(h, -0.25); let sp = ''; if (dark) for (let i = 0; i < 26; i++) sp += '<circle cx="' + ((i * 37) % 120) + '" cy="' + ((i * 53) % 120) + '" r="' + (0.6 + (i % 3) * 0.4) + '" fill="' + (i % 2 ? shade(h, 0.45) : shade(h, 0.2)) + '"/>'; return '<pattern id="' + id + '" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="' + h + '"/>' + sp + '<path d="M0 30 C30 20 40 60 70 50 S110 80 120 70" stroke="' + vein + '" stroke-width="1.1" fill="none" opacity=".55"/><path d="M10 120 C30 90 60 100 80 70 S100 30 120 20" stroke="' + vein + '" stroke-width=".6" fill="none" opacity=".45"/></pattern>'; }
    if (c.t === 'tile') return '<pattern id="' + id + '" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="' + h + '"/><path d="M0 0.5 H30 M0.5 0 V30" stroke="' + dk + '" stroke-width="1" opacity=".55"/><rect x="2" y="2" width="12" height="10" fill="' + lt + '" opacity=".35"/></pattern>';
    if (c.t === 'glass') return '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + shade(h, 0.25) + '" stop-opacity=".92"/><stop offset=".42" stop-color="' + h + '" stop-opacity=".88"/><stop offset=".47" stop-color="' + shade(h, 0.55) + '" stop-opacity=".95"/><stop offset=".54" stop-color="' + h + '" stop-opacity=".88"/><stop offset="1" stop-color="' + shade(h, -0.12) + '" stop-opacity=".92"/></linearGradient>';
    if (c.t === 'frost') return '<pattern id="' + id + '" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="' + h + '"/><circle cx="1.5" cy="1.5" r=".8" fill="' + dk + '" opacity=".5"/><circle cx="4.5" cy="4" r=".7" fill="' + lt + '"/></pattern>';
    if (c.t === 'metal') return '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + shade(h, 0.3) + '"/><stop offset=".45" stop-color="' + h + '"/><stop offset=".55" stop-color="' + shade(h, 0.18) + '"/><stop offset="1" stop-color="' + shade(h, -0.15) + '"/></linearGradient>';
    if (c.t === 'gloss') return '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + shade(h, 0.16) + '"/><stop offset=".35" stop-color="' + h + '"/><stop offset=".42" stop-color="' + shade(h, 0.22) + '"/><stop offset=".5" stop-color="' + h + '"/><stop offset="1" stop-color="' + shade(h, -0.08) + '"/></linearGradient>';
    return '';
  }
  function kPaint() {
    const used = {};
    return {
      fill(id, fb) { const c = kCol(id); if (!c) return fb || '#f4f6f9'; if (c.t && c.t !== 'solid' && c.t !== 'matte') { used[c.id] = c; return 'url(#kc_' + c.id + ')'; } return c.hex; },
      hex(id, fb) { const c = kCol(id); return c ? c.hex : fb; },
      defs() { return Object.values(used).map(kPat).join(''); }
    };
  }
  // palette passed to kFront for one unit
  function kUnitPal(j, it, cat, PA, t) {
    const k = kcfg(j); if (k.showCol === false) return null; const C = kColCfg(k); const ap = isAppl(t);
    const fid = ap ? (it.col || 'ap_steel') : (it.col || (cat === 'wall' && C.front2) || C.front), gid = it.gc || (t && (t.smart.k || {}).gc) || C.glass || 'gl_clear';
    return { front: PA.fill(fid), frame: PA.fill(C.frame, '#c3c8ce'), handle: PA.hex(C.handle, '#1f2937'), body: PA.fill(C.body), bodyHex: PA.hex(C.body, '#e2e8f0'), frontHex: PA.hex(fid, '#f4f6f9'), glass: PA.fill(gid, '#cfe6f5'), glassHex: PA.hex(gid, '#cfe6f5'), appl: PA.fill(ap ? fid : 'ap_steel', '#c2c7cc'), applHex: PA.hex(ap ? fid : 'ap_steel', '#c2c7cc') };
  }
  function kSwatch(c, sz) { sz = sz || 34; return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 34 34"><defs>' + kPat(c).replace('id="kc_', 'id="sw_') + '</defs><rect x="1" y="1" width="32" height="32" rx="8" fill="' + (c.t && c.t !== 'solid' && c.t !== 'matte' ? 'url(#sw_' + c.id + ')' : c.hex) + '" stroke="#94a3b8"/></svg>'; }
  const KCSEC0 = [['front', 'واجهة السفلي (درف وأدراج)', ['fiber', 'clad', 'uv', 'wood']], ['front2', 'واجهة العلوي', ['fiber', 'clad', 'uv', 'wood'], 'زي السفلي'], ['body', 'الدواخل والهيكل', ['fiber', 'clad', 'uv', 'wood']], ['frame', 'لون قطاع الدرفة', ['frame']], ['glass', 'لون الزجاج', ['glass']], ['handle', 'المقابض', ['handle']], ['top', 'الرخامة', ['top']], ['splash', 'ضهر الرخامة', ['wall']], ['wall', 'الحيطة', ['wall']], ['floor', 'الأرضية', ['floor']]];
  const KCSEC_FN = () => { const s = kSpecId(), board = s === 'pvc' || s === 'wood'; return KCSEC0.filter(x => !(board && x[0] === 'frame')).map(x => x[0] === 'front' || x[0] === 'front2' ? [x[0], x[1], kFG(), x[3]].filter(v => v !== undefined) : x[0] === 'body' ? [x[0], x[1], kBodyG()] : x); };
  const kCS = { sec: 'front', g: '', b: '' };
  function kColorSheet(j, unitIdx, done) {
    const k = kcfg(j); const C = kColCfg(k); const it = unitIdx >= 0 ? j.items[unitIdx] : null;
    const t0 = it ? db.templates[it.tplId] : null; const uv = key => key === 'ugl' ? it.gc || '' : it.col || '';
    const secs = it ? [isAppl(t0) ? ['unit', 'لون الجهاز', ['appl'], 'ستانلس'] : ['unit', 'لون واجهة الوحدة دي', kFG(), 'زي باقي المطبخ']].concat(t0 && kHasGlass(t0) ? [['ugl', 'لون الزجاج', ['glass'], 'زي المطبخ']] : []) : KCSEC_FN();
    let sec = secs.find(x => x[0] === kCS.sec) || secs[0]; const groups = sec[2]; const cur = it ? uv(sec[0]) : C[sec[0]] || ''; const cc = kCol(cur);
    let g = groups.includes(kCS.g) ? kCS.g : (cc && groups.includes(cc.g) ? cc.g : groups[0]);
    const all = kColors().filter(c => c.g === g); const brands = [...new Set(all.map(c => c.brand || '').filter(Boolean))]; if (kCS.b && !brands.includes(kCS.b)) kCS.b = '';
    const list = kCS.b ? all.filter(c => (c.brand || '') === kCS.b) : all;
    const nm = id => { const c = kCol(id); return c ? c.name + (c.code ? ' ' + c.code : '') : '—'; };
    modal('<h3>🎨 ' + (it ? 'لون الوحدة' : 'الألوان والتشطيب') + '</h3>' +
      (it ? (secs.length > 1 ? '<div class="chips kcsec">' + secs.map(x => '<button class="chip' + (x === sec ? ' on' : '') + '" data-ksec="' + x[0] + '">' + (uv(x[0]) && kCol(uv(x[0])) ? kSwatch(kCol(uv(x[0])), 16) + ' ' : '') + x[1] + '</button>').join('') + '</div>' : '') : '<label class="fchk"><input type="checkbox" data-kshow' + (k.showCol !== false ? ' checked' : '') + '> اعرض التصميم بالألوان</label><div class="chips kcsec">' + secs.map(x => '<button class="chip' + (x === sec ? ' on' : '') + '" data-ksec="' + x[0] + '">' + (C[x[0]] && kCol(C[x[0]]) ? kSwatch(kCol(C[x[0]]), 16) + ' ' : '') + x[1] + '</button>').join('') + '</div>') +
      '<div class="kcnow"><b>' + sec[1] + ':</b> ' + (cur ? kSwatch(kCol(cur) || { hex: '#fff' }, 20) + ' ' + esc(nm(cur)) : (sec[3] || '—')) + '</div>' +
      (groups.length > 1 ? '<div class="seg">' + groups.map(x => '<button class="' + (x === g ? 'on' : '') + '" data-kg="' + x + '">' + KCG[x] + '</button>').join('') + '</div>' : '') +
      (brands.length > 1 ? '<div class="chips kcbr"><button class="chip' + (!kCS.b ? ' on' : '') + '" data-kb="">الكل (' + all.length + ')</button>' + brands.map(b => '<button class="chip' + (kCS.b === b ? ' on' : '') + '" data-kb="' + esc(b) + '">' + esc(b) + ' (' + all.filter(c => c.brand === b).length + ')</button>').join('') + '</div>' : '') +
      (all.length > 24 ? '<input class="search kcq" placeholder="🔍 دوّر بالكود أو الاسم (مثلاً 1013 أو جوز)">' : '') +
      '<div class="kswg">' + (sec[3] ? '<button class="ksw' + (!cur ? ' on' : '') + '" data-kc=""><span class="ksn">↺</span><small>' + sec[3] + '</small></button>' : '') + list.map(c => '<button class="ksw' + (cur === c.id ? ' on' : '') + '" data-kc="' + c.id + '" data-q="' + esc((c.name + ' ' + (c.code || '') + ' ' + (c.brand || '')).toLowerCase()) + '">' + kSwatch(c, 40) + '<small>' + esc(c.name) + (c.code ? '<i dir="ltr">' + esc(c.code) + '</i>' : '') + '</small></button>').join('') + '</div>' +
      '<p class="hint">' + (it ? 'الألوان دي للعرض والتصميم.' : 'الألوان دي بتظهر في التصميم والـ 3D وفي عرض السعر. أكواد الشركات بيعدّلها صاحب البرنامج من لوحة المالك.') + '</p><div class="mbtns"><button class="btn pri" data-c>تمام</button></div>', w => {
      w.querySelector('[data-c]').onclick = () => { closeModal(); done(); };
      w.querySelectorAll('[data-ksec]').forEach(b => b.onclick = () => { kCS.sec = b.dataset.ksec; kCS.g = ''; kColorSheet(j, unitIdx, done); });
      w.querySelectorAll('[data-kg]').forEach(b => b.onclick = () => { kCS.g = b.dataset.kg; kCS.b = ''; kColorSheet(j, unitIdx, done); });
      w.querySelectorAll('[data-kb]').forEach(b => b.onclick = () => { kCS.b = b.dataset.kb; kColorSheet(j, unitIdx, done); });
      const q = w.querySelector('.kcq'); if (q) q.oninput = () => { const v = q.value.trim().toLowerCase(); w.querySelectorAll('.ksw[data-q]').forEach(x => { x.style.display = !v || x.dataset.q.includes(v) ? '' : 'none'; }); };
      const sh = w.querySelector('[data-kshow]'); if (sh) sh.onchange = () => { k.showCol = sh.checked; save(); done(); };
      w.querySelectorAll('[data-kc]').forEach(b => b.onclick = () => { const v = b.dataset.kc; if (it) { const key = sec[0] === 'ugl' ? 'gc' : 'col'; if (v) it[key] = v; else delete it[key]; } else C[sec[0]] = v; save(); done(); kColorSheet(j, unitIdx, done); });
    });
  }
  function kColSummary(j) {
    const k = kcfg(j); if (k.showCol === false) return ''; const C = kColCfg(k); const n = id => { const c = kCol(id); return c ? esc(c.name) + (c.code ? ' <span dir="ltr">' + esc(c.code) + '</span>' : '') : ''; };
    const rows = [['الواجهة', n(C.front) + (C.front2 ? ' / العلوي: ' + n(C.front2) : '')], ['الدواخل', n(C.body)], ['القطاع', n(C.frame)], ['المقابض', n(C.handle)], ['الرخامة', n(C.top)]].filter(r => r[1]);
    return '<div class="kcsum">' + rows.map(r => '<span><b>' + r[0] + ':</b> ' + r[1] + '</span>').join('') + '</div>';
  }
  // free-standing appliance fronts (cooker / fridge / washer / dishwasher / chest freezer)
  function kApplFront(k, v, x, y, s, P) {
    const W = toNum(v.W) * s, H = toNum(v.H) * s, A = P ? P.appl : '#d7dbe0', AH = P ? P.applHex : '#d7dbe0', dk = shade(AH, -0.35), ln = shade(AH, -0.5), dark = parseInt(AH.slice(1, 3), 16) < 90;
    const R = (rx, ry, rw, rh, f, st, rr) => '<rect x="' + rx.toFixed(1) + '" y="' + ry.toFixed(1) + '" width="' + Math.max(0, rw).toFixed(1) + '" height="' + Math.max(0, rh).toFixed(1) + '" fill="' + f + '" stroke="' + (st || ln) + '" stroke-width=".8"' + (rr ? ' rx="' + rr + '"' : '') + '/>';
    const bar = (bx, by, len, vert) => vert ? R(bx - 1.2, by, 2.4 + s * 0.4, len, dark ? '#9aa1a9' : '#55595f', 'none', 1.2) : R(bx, by - 1.2, len, 2.4 + s * 0.4, dark ? '#9aa1a9' : '#55595f', 'none', 1.2);
    const knob = (cx, cy, r) => '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + (dark ? '#4b5057' : '#2f3237') + '" stroke="' + shade(AH, 0.3) + '" stroke-width=".6"/>';
    let g = R(x, y, W, H, A, ln, 2);
    if (k.appl === 'cooker') {
      const ph = H * 0.12, br = Math.max(4, toNum(v.BR) || 4); g += R(x, y, W, ph, dk, ln, 2);
      for (let i = 0; i < br; i++) g += knob(x + W * (i + 0.7) / (br + 0.4), y + ph / 2, Math.min(ph * 0.3, W / (br * 3.4)));
      const dy = y + ph + H * 0.03, dh = H * 0.66; g += R(x + W * 0.04, dy, W * 0.92, dh, A, ln, 1.5) + bar(x + W * 0.15, dy + dh * 0.08, W * 0.7);
      if (toNum(v.OV) !== 2) g += R(x + W * 0.16, dy + dh * 0.22, W * 0.68, dh * 0.6, '#1b1e22', '#0b0c0e', 2) + '<path d="M' + (x + W * 0.2) + ' ' + (dy + dh * 0.7) + ' L' + (x + W * 0.42) + ' ' + (dy + dh * 0.28) + '" stroke="#fff" stroke-opacity=".18" stroke-width="' + Math.max(1, W * 0.04) + '"/>';
      g += R(x + W * 0.04, dy + dh + H * 0.03, W * 0.92, H - ph - dh - H * 0.09, dk, ln, 1) + bar(x + W * 0.35, dy + dh + H * 0.07, W * 0.3);
    } else if (k.appl === 'fridge') {
      const ft = toNum(v.FT) || 2, gp = Math.max(1, s * 0.6), hb = H * 0.14;
      const door = (dx, dy, dw, dh, hx, hy, hl, vert) => R(dx, dy, dw, dh, A, ln, 1.5) + bar(hx, hy, hl, vert);
      if (ft === 1) g += door(x + gp, y + gp, W - 2 * gp, H - 2 * gp, x + W * 0.1, y + H * 0.3, H * 0.25, true);
      else if (ft === 2 || ft === 3) { const fz = ft === 2 ? H * 0.3 : H * 0.36; if (ft === 2) g += door(x + gp, y + gp, W - 2 * gp, fz - gp, x + W * 0.1, y + fz * 0.55, fz * 0.35, true) + door(x + gp, y + fz + gp, W - 2 * gp, H - fz - 2 * gp, x + W * 0.1, y + fz + H * 0.05, H * 0.22, true); else g += door(x + gp, y + gp, W - 2 * gp, H - fz - gp, x + W * 0.1, y + H * 0.35, H * 0.22, true) + door(x + gp, y + H - fz + gp, W - 2 * gp, fz - 2 * gp, x + W * 0.25, y + H - fz + fz * 0.15, W * 0.5, false); }
      else if (ft === 4) { const sx = x + W * 0.47; g += door(x + gp, y + gp, sx - x - 1.5 * gp, H - 2 * gp, sx - W * 0.06, y + H * 0.3, H * 0.3, true) + door(sx + gp / 2, y + gp, x + W - sx - 1.5 * gp, H - 2 * gp, sx + W * 0.06, y + H * 0.3, H * 0.3, true); }
      else { const th = H * 0.6, mx = x + W / 2; g += door(x + gp, y + gp, W / 2 - 1.5 * gp, th - gp, mx - W * 0.06, y + th * 0.3, th * 0.4, true) + door(mx + gp / 2, y + gp, W / 2 - 1.5 * gp, th - gp, mx + W * 0.06, y + th * 0.3, th * 0.4, true) + door(x + gp, y + th + gp, W - 2 * gp, (H - th) / 2 - 1.5 * gp, x + W * 0.3, y + th + (H - th) * 0.08, W * 0.4, false) + door(x + gp, y + th + (H - th) / 2 + gp / 2, W - 2 * gp, (H - th) / 2 - 1.5 * gp, x + W * 0.3, y + th + (H - th) * 0.58, W * 0.4, false); }
      if (toNum(v.WD)) g += R(x + W * (ft === 4 ? 0.12 : 0.58), y + H * 0.12, W * 0.22, hb, '#2f3338', '#111', 2);
    } else if (k.appl === 'washer') {
      const ph = H * 0.16; g += R(x, y, W, ph, dk, ln, 2) + knob(x + W * 0.78, y + ph / 2, ph * 0.3) + R(x + W * 0.32, y + ph * 0.3, W * 0.28, ph * 0.4, '#1f2937', '#111', 1.5) + R(x + W * 0.08, y + ph * 0.3, W * 0.18, ph * 0.4, shade(AH, -0.15), ln, 1);
      const r = Math.min(W, H - ph) * 0.34, cx = x + W / 2, cy = y + ph + (H - ph) * 0.5; g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 1.15) + '" fill="' + shade(AH, -0.12) + '" stroke="' + ln + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#1d2a36" stroke="#0b0c0e"/><path d="M' + (cx - r * 0.6) + ' ' + (cy + r * 0.2) + ' Q' + cx + ' ' + (cy - r * 0.7) + ' ' + (cx + r * 0.6) + ' ' + (cy - r * 0.1) + '" stroke="#fff" stroke-opacity=".25" stroke-width="' + Math.max(1, r * 0.12) + '" fill="none"/>';
    } else if (k.appl === 'dw') {
      const ph = H * 0.1; g += R(x, y, W, ph, dk, ln, 2) + R(x + W * 0.6, y + ph * 0.3, W * 0.3, ph * 0.4, '#1f2937', '#111', 1.5) + bar(x + W * 0.25, y + ph + H * 0.05, W * 0.5) + R(x + W * 0.04, y + H * 0.92, W * 0.92, H * 0.07, dk, ln, 1);
    } else {
      const lid = H * 0.12; g += R(x, y, W, lid, shade(AH, -0.06), ln, 2) + bar(x + W * 0.3, y + lid + H * 0.04, W * 0.4) + knob(x + W * 0.9, y + lid + H * 0.12, Math.min(W, H) * 0.03);
    }
    return g;
  }
  function kFront(t, v, x, y, s, opt) {
    const k = (t.smart || {}).k || {};
    if (k.shape === 'appl') return kApplFront(k, v, x, y, s, opt && opt.pal); const W = toNum(v.W) * s, H = toNum(v.H) * s, DGc = toNum(v.DG || 0.3), dg = Math.max(1, DGc * s);
    const P = opt && opt.pal; const col = P ? P.front : '#f4f6f9', st = P ? shade(P.frontHex, -0.45) : '#475569';
    const hc = P ? P.handle : '#1f2937', hw = Math.max(1.6, s * 0.9); const HB = toNum(v.HB) === 1; const glass = k.glass; const gF = P && P.glass ? P.glass : '#cfe6f5';
    const bodyIn = P ? shade(P.bodyHex, -0.2) : '#e2e8f0', shelf = P ? shade(P.bodyHex, -0.45) : '#64748b';
    let g = '<rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" fill="' + (P ? P.body : '#cbd5e1') + '" stroke="' + st + '" stroke-width="1"/>' + (P ? '<rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" fill="#000" opacity=".12"/>' : '');
    const panel = (dx, dy, dw, dh, inner, hand) => {
      dw = Math.max(0, dw); dh = Math.max(0, dh); const inC = inner || col;
      if (P) { const f = Math.min(Math.max(1.2, toNum(v.DPF || 2) * s), dw / 4, dh / 4); return '<rect x="' + dx + '" y="' + dy + '" width="' + dw + '" height="' + dh + '" fill="' + P.frame + '" stroke="' + st + '" stroke-width=".7" rx=".8"/><rect x="' + (dx + f) + '" y="' + (dy + f) + '" width="' + Math.max(0, dw - 2 * f) + '" height="' + Math.max(0, dh - 2 * f) + '" fill="' + inC + '"/><rect x="' + (dx + f) + '" y="' + (dy + f) + '" width="' + Math.max(0, dw - 2 * f) + '" height="' + Math.max(0, dh - 2 * f) + '" fill="none" stroke="#000" stroke-opacity=".18" stroke-width=".6"/>' + (hand || ''); }
      const f = Math.max(1.5, 1.2 * s); return '<rect x="' + dx + '" y="' + dy + '" width="' + dw + '" height="' + dh + '" fill="' + inC + '" stroke="' + st + '" stroke-width=".9" rx="1"/><rect x="' + (dx + f) + '" y="' + (dy + f) + '" width="' + Math.max(0, dw - 2 * f) + '" height="' + Math.max(0, dh - 2 * f) + '" fill="none" stroke="#94a3b8" stroke-width=".6"/>' + (hand || '');
    };
    const hv = (hx, hy, len) => HB ? '' : '<line x1="' + hx + '" y1="' + hy + '" x2="' + hx + '" y2="' + (hy + len) + '" stroke="' + hc + '" stroke-width="' + hw + '" stroke-linecap="round"/>';
    const hh = (hx, hy, len) => HB ? '' : '<line x1="' + hx + '" y1="' + hy + '" x2="' + (hx + len) + '" y2="' + hy + '" stroke="' + hc + '" stroke-width="' + hw + '" stroke-linecap="round"/>';
    // built-in (J / gola) handle: a clear metal lip + dark finger groove along the opening edge (top for base/tall, bottom for wall units)
    const hbH = Math.max(2.6, Math.min(5 * s, toNum(v.HBV || 3) * s)), hcol = P ? P.handle : '#9aa1a9';
    const groove = (dx, dy, dw, dh) => { if (!HB) return ''; const atBottom = k.cat === 'wall' && dh; const gy = atBottom ? dy + dh - hbH : dy; return '<rect x="' + dx + '" y="' + gy + '" width="' + dw + '" height="' + hbH + '" fill="' + hcol + '" stroke="#111827" stroke-opacity=".45" stroke-width=".6"/><rect x="' + (dx + 0.6) + '" y="' + (atBottom ? gy + hbH * 0.55 : gy + hbH * 0.12) + '" width="' + Math.max(0, dw - 1.2) + '" height="' + (hbH * 0.33) + '" fill="#0b0c0e" opacity=".7"/><line x1="' + dx + '" y1="' + (atBottom ? gy + hbH * 0.15 : gy + hbH * 0.85) + '" x2="' + (dx + dw) + '" y2="' + (atBottom ? gy + hbH * 0.15 : gy + hbH * 0.85) + '" stroke="#fff" stroke-opacity=".55" stroke-width=".6"/>'; };
    const shine = (dx, dy, dw, dh) => '<path d="M' + (dx + 4) + ' ' + (dy + dh * 0.6) + ' L' + (dx + dw * 0.55) + ' ' + (dy + 4) + '" stroke="#fff" stroke-width="' + Math.max(1, dw * 0.04) + '" opacity=".55"/>';
    const wicker = (dx, dy, dw, dh) => { let r = '<rect x="' + dx + '" y="' + dy + '" width="' + dw + '" height="' + dh + '" fill="#b89a6e" stroke="#7c6545" stroke-width=".6"/>'; const st2 = Math.max(3, 3 * s); for (let yy = dy + st2; yy < dy + dh; yy += st2) r += '<line x1="' + dx + '" y1="' + yy + '" x2="' + (dx + dw) + '" y2="' + yy + '" stroke="#8a7150" stroke-width=".6"/>'; for (let xx = dx + st2 * 1.5; xx < dx + dw; xx += st2 * 1.5) r += '<line x1="' + xx + '" y1="' + dy + '" x2="' + xx + '" y2="' + (dy + dh) + '" stroke="#d2b98f" stroke-width=".5"/>'; return r; };
    const D_ = window.OstaData; const secs = (D_ && D_.kLay) ? D_.kLay(k) : [{ f: 1, cells: [{ t: 'door', n: k.nd || 1, w: 1 }] }];
    const Hc = toNum(v.H), DRH = toNum(v.DRH || 18);
    let sx = x;
    secs.forEach((sc, si) => {
      const sw = W * sc.f; const swc = toNum(v.W) * sc.f;
      const fixedSum = sc.cells.filter(c => c.h !== undefined).reduce((a, c) => a + (c.h === 'DRH' ? DRH : toNum(c.h)), 0);
      const auto = sc.cells.filter(c => c.h === undefined); const sumW = auto.reduce((a, c) => a + (c.w || 1), 0) || 1;
      const A = (Hc - DGc - fixedSum - auto.length * DGc) / sumW;
      let cy = y + dg;
      const rightHalf = secs.length > 1 ? si === secs.length - 1 : false;
      sc.cells.forEach(c => {
        const n = c.n || 1; const chc = c.h !== undefined ? (c.h === 'DRH' ? DRH : toNum(c.h)) - DGc : A * (c.w || 1); const ch = Math.max(0, chc * s);
        const cw = (sw - dg * (n + 1)) / n;
        for (let i = 0; i < n; i++) {
          const dx = sx + dg + i * (cw + dg), dy = cy;
          if (c.t === 'door') { const left = n === 1 ? (secs.length > 1 ? !rightHalf : true) : i % 2 === 1; const hx = left ? dx + Math.min(5, cw * 0.12) : dx + cw - Math.min(5, cw * 0.12); const hy = k.cat === 'wall' ? dy + ch - Math.min(22, ch * 0.4) : k.cat === 'tall' ? dy + ch * 0.45 : dy + Math.min(6, ch * 0.1); const gl = glass || c.g; g += panel(dx, dy, cw, ch, gl ? gF : null, hv(hx, hy, Math.min(16, ch * 0.3)) + (gl ? shine(dx, dy, cw, ch) : '')) + groove(dx, dy, cw, ch); }
          else if (c.t === 'hdoor' || c.t === 'drawer') g += panel(dx, dy, cw, ch, c.g ? gF : null, hh(dx + cw / 2 - Math.min(12, cw * 0.2), dy + Math.min(6, ch * 0.18), Math.min(24, cw * 0.4)) + (c.g ? shine(dx, dy, cw, ch) : '')) + groove(dx, dy, cw);
          else if (c.t === 'flap') g += panel(dx, dy, cw, ch, (glass || c.g) ? gF : null, hh(dx + cw / 2 - Math.min(12, cw * 0.2), k.cat === 'wall' ? dy + ch - Math.min(6, ch * 0.15) : dy + Math.min(6, ch * 0.15), Math.min(24, cw * 0.4)) + ((glass || c.g) ? shine(dx, dy, cw, ch) : '')) + groove(dx, dy, cw, ch);
          else if (c.t === 'fixed') g += panel(dx, dy, cw, ch, c.g ? gF : null, c.g ? shine(dx, dy, cw, ch) : '');
          else if (c.t === 'bdrawer') { const fh = Math.max(10 * s, ch * 0.35); g += wicker(dx + 1, dy, cw - 2, ch) + panel(dx, dy, cw, fh, null, hh(dx + cw / 2 - Math.min(12, cw * 0.2), dy + fh / 2, Math.min(24, cw * 0.4))); }
          else if (c.t === 'basket') g += '<rect x="' + dx + '" y="' + dy + '" width="' + cw + '" height="' + ch + '" fill="' + bodyIn + '"/>' + wicker(dx + 2, dy + ch * 0.12, cw - 4, ch * 0.86);
          else if (c.t === 'slide') { const w1 = cw * 0.52; g += panel(dx, dy, w1, ch, null, hv(dx + Math.min(5, w1 * 0.1), dy + Math.min(8, ch * 0.15), Math.min(16, ch * 0.3))) + '<g opacity=".95">' + panel(dx + cw - w1, dy, w1, ch, null, hv(dx + cw - Math.min(5, w1 * 0.1), dy + Math.min(8, ch * 0.15), Math.min(16, ch * 0.3))) + '</g><line x1="' + dx + '" y1="' + (dy - 1) + '" x2="' + (dx + cw) + '" y2="' + (dy - 1) + '" stroke="#6b7280" stroke-width="1.5"/>'; }
          else if (c.t === 'open' || c.t === 'niche') { g += '<rect x="' + dx + '" y="' + dy + '" width="' + cw + '" height="' + ch + '" fill="' + bodyIn + '"/>'; if (c.t === 'open') { const S = Math.max(1, toNum(v.S) || 2); for (let j = 1; j <= S; j++) { const yy = dy + ch * j / (S + 1); g += '<line x1="' + dx + '" y1="' + yy + '" x2="' + (dx + cw) + '" y2="' + yy + '" stroke="' + shelf + '" stroke-width="1.6"/>'; } } }
          else if (c.t === 'oven' || c.t === 'mw') { g += '<rect x="' + dx + '" y="' + dy + '" width="' + cw + '" height="' + ch + '" fill="' + bodyIn + '"/>'; const ox = dx + cw * 0.04, ow = cw * 0.92, oy = dy + ch * 0.04, oh = ch * 0.92; g += '<rect x="' + ox + '" y="' + oy + '" width="' + ow + '" height="' + oh + '" fill="' + (c.t === 'oven' ? '#f3f4f6' : '#c9ced4') + '" stroke="#6b7280" rx="2"/><rect x="' + (ox + ow * 0.08) + '" y="' + (oy + oh * (c.t === 'oven' ? 0.28 : 0.18)) + '" width="' + (ow * (c.t === 'oven' ? 0.84 : 0.62)) + '" height="' + (oh * (c.t === 'oven' ? 0.62 : 0.64)) + '" fill="#0d0f12" rx="1.5"/>' + (c.t === 'oven' ? [0.15, 0.8, 0.86].map(f => '<circle cx="' + (ox + ow * f) + '" cy="' + (oy + oh * 0.13) + '" r="' + Math.max(0.9, oh * 0.035) + '" fill="#6b7280"/>').join('') : [0.3, 0.5, 0.7].map(f => '<circle cx="' + (ox + ow * 0.85) + '" cy="' + (oy + oh * f) + '" r="' + Math.max(0.9, oh * 0.05) + '" fill="#6b7280"/>').join('')); }
          else if (c.t === 'fridge') g += '<rect x="' + (dx + cw * 0.03) + '" y="' + (dy + 1) + '" width="' + (cw * 0.94) + '" height="' + (ch - 2) + '" fill="#d7dbe0" stroke="#9aa1a9" rx="3"/><line x1="' + (dx + cw * 0.03) + '" y1="' + (dy + ch * 0.35) + '" x2="' + (dx + cw * 0.97) + '" y2="' + (dy + ch * 0.35) + '" stroke="#9aa1a9"/><rect x="' + (dx + cw * 0.1) + '" y="' + (dy + ch * 0.12) + '" width="' + Math.max(1.5, s) + '" height="' + (ch * 0.16) + '" fill="#6b7280"/><rect x="' + (dx + cw * 0.1) + '" y="' + (dy + ch * 0.42) + '" width="' + Math.max(1.5, s) + '" height="' + (ch * 0.2) + '" fill="#6b7280"/>';
        }
        cy += ch + dg;
      });
      if (si < secs.length - 1) g += '<line x1="' + (sx + sw) + '" y1="' + y + '" x2="' + (sx + sw) + '" y2="' + (y + H) + '" stroke="' + st + '" stroke-width="1.2"/>';
      sx += sw;
    });
    if (k.appl === 'dw') g += '<rect x="' + (x + dg) + '" y="' + (y + dg) + '" width="' + (W - 2 * dg) + '" height="' + Math.max(2, 6 * s) + '" fill="#374151"/>' + [0.7, 0.78, 0.86].map(f => '<circle cx="' + (x + W * f) + '" cy="' + (y + dg + 3 * s) + '" r="' + Math.max(0.8, 0.9 * s) + '" fill="#9ae6b4"/>').join('');
    if (k.rack) g += '<g opacity=".35">' + [0.25, 0.4, 0.55, 0.7].map(f => '<line x1="' + (x + W * f) + '" y1="' + (y + H * 0.2) + '" x2="' + (x + W * f) + '" y2="' + (y + H * 0.8) + '" stroke="#64748b"/>').join('') + '</g>';
    return g;
  }
  // elevation of one unit as seen straight on (local origin = top-left of the body)
  function kElevUnit(t, v, s, pal, wall) {
    const k = t.smart.k || {}; const sh = k.shape || 'box'; const W = toNum(v.W), H = toNum(v.H), D = toNum(v.D);
    const fr = pal ? pal.front : '#eef2f6', bd = pal ? pal.bodyHex : '#e2e8f0';
    if (sh === 'panel' || sh === 'filler' || sh === 'shelf') return '<rect x="0" y="0" width="' + (W * s) + '" height="' + (H * s) + '" fill="' + (sh === 'panel' ? shade(bd, -0.08) : fr) + '" stroke="#475569" stroke-width=".8"/>';
    if (sh === 'diag' || sh === 'l90') {
      const side = Math.min(D, W - 5); const fw = W - side; const left = wall !== 2; const fx = left ? side : 0, px = left ? 0 : fw;
      const kk = Object.assign({}, k, sh === 'l90' ? { nd: 1, rw: 1 } : {});
      return '<rect x="' + (px * s) + '" y="0" width="' + (side * s) + '" height="' + (H * s) + '" fill="' + shade(bd, -0.12) + '" stroke="#475569" stroke-width=".8"/>' + (sh === 'l90' ? '<rect x="' + (px * s) + '" y="0" width="' + (side * s) + '" height="' + (H * s) + '" fill="#000" opacity=".06"/>' : '') +
        '<g transform="translate(' + (fx * s) + ',0)">' + kFront({ smart: { k: kk } }, Object.assign({}, v, { W: fw }), 0, 0, s, { pal }) + (sh === 'diag' ? '<rect x="0" y="0" width="' + (fw * s) + '" height="' + (H * s) + '" fill="#000" opacity=".07"/>' : '') + '</g>';
    }
    if (sh === 'end') return kFront({ smart: { k: Object.assign({}, k, { open: true, nd: 0 }) } }, v, 0, 0, s, { pal }) + '<path d="M' + (wall === 2 ? W * s : 0) + ' 0 L' + (wall === 2 ? 0 : W * s) + ' ' + (H * s * 0.12) + '" stroke="#475569" stroke-width=".8" fill="none"/>';
    let g = kFront(t, v, 0, 0, s, { pal });
    if (k.appl === 'hood') g += '<path d="M' + (W * s * 0.05) + ' ' + (H * s) + ' h' + (W * s * 0.9) + ' l' + (-W * s * 0.06) + ' ' + (10 * s) + ' h' + (-W * s * 0.78) + ' z" fill="#c3c8ce" stroke="#6b7280" stroke-width=".8"/>';
    return g;
  }
  function kIcon(t, size) {
    const v = E.buildVars(t, {}); const s = Math.min((size - 8) / toNum(v.W), (size - 14) / toNum(v.H));
    const w = toNum(v.W) * s, h = toNum(v.H) * s; const x = (size - w) / 2, y = (size - h) / 2 - 3;
    let g = kFront(t, v, x, y, s);
    if ((t.smart.k || {}).cat !== 'wall') g += '<rect x="' + (x + 3) + '" y="' + (y + h) + '" width="3" height="5" fill="#334155"/><rect x="' + (x + w - 6) + '" y="' + (y + h) + '" width="3" height="5" fill="#334155"/>';
    return '<svg viewBox="0 0 ' + size + ' ' + size + '" width="100%" style="max-width:' + size + 'px">' + g + '</svg>';
  }
  // ---------- kitchen geometry: absolute positions (cm from the left end of each wall as you face it) ----------
  const OPEN_T = { window: { t: 'شباك', w: 100, h: 110, y: 100, c: '#bfe3f7' }, door: { t: 'باب', w: 90, h: 210, y: 0, c: '#d6b98c' }, column: { t: 'عمود', w: 30, h: 260, y: 0, c: '#cbd5e1' }, fridge: { t: 'تلاجة', w: 80, h: 180, y: 0, c: '#e5e7eb' } };
  const kRowOf = cat => cat === 'wall' ? 'up' : cat === 'tall' ? 'both' : 'low';
  const inRow = (cat, row) => { const r = kRowOf(cat); return r === 'both' || r === row; };
  function kWallLen(j, w) { const k = kcfg(j); return Math.max(60, toNum(w === 2 ? k.wallLen2 : k.wallLen) || 300); }
  function kEnsureX(j) {
    const k = kcfg(j); let changed = false;
    [1, 2].forEach(w => {
      const us = j.items.map((it, i) => ({ it, t: db.templates[it.tplId] })).filter(u => isK(u.t) && ((toNum(k.wallLen2) > 0 ? (u.it.wall || 1) : 1) === w));
      us.forEach(u => { if (u.it.x === undefined) { const v = E.buildVars(u.t, u.it.vals); u.it.x = kFreeX(j, w, u.t.smart.k.cat, toNum(v.W), u.it); changed = true; } });
    });
    if (changed) save();
  }
  // collision model: every unit, opening and corner zone is a rectangle on the wall (x along the wall, y from the floor)
  const KMAXH = 300;
  function kBands(j) { const k = kcfg(j); const legs = toNum(k.legs), baseTop = legs + toNum(k.baseH) + toNum(k.top); return { legs, baseTop, wallBottom: baseTop + toNum(k.gapWall) }; }
  function kVExt(j, cat, H, y) { const B = kBands(j), k = kcfg(j); if (cat === 'wall') { const y0 = y !== undefined ? toNum(y) : B.wallBottom; return [y0, y0 + H]; } if (cat === 'base') return [0, Math.max(B.legs + H, B.baseTop)]; return [0, B.legs + H]; }
  function kRects(j, w, self) {
    const k = kcfg(j); const out = []; const wl = kWallLen(j, w); const isL = toNum(k.wallLen2) > 0; const B = kBands(j);
    j.items.forEach(it => { if (it === self) return; const t = db.templates[it.tplId]; if (!isK(t) || it.x === undefined) return; if ((isL ? (it.wall || 1) : 1) !== w) return; const v = E.buildVars(t, it.vals); const e = kVExt(j, t.smart.k.cat, toNum(v.H), it.y); out.push({ x: toNum(it.x), w: toNum(v.W), y0: e[0], y1: e[1], cat: t.smart.k.cat }); });
    (k.openings || []).filter(o => (o.wall || 1) === w).forEach(o => { const y0 = o.type === 'window' ? toNum(o.y) : 0; out.push({ x: toNum(o.x), w: toNum(o.w), y0, y1: y0 + toNum(o.h), open: true }); });
    if (isL) {
      const KS = it => (db.templates[it.tplId].smart.k || {}); const isC = it => ['diag', 'l90'].includes(KS(it).shape);
      const reach = it => isC(it) ? toNum(E.buildVars(db.templates[it.tplId], it.vals).W2) : (KS(it).cat === 'wall' ? toNum(k.wallD) : toNum(k.baseD));
      ['low', 'up'].forEach(row => {
        const kit = j.items.filter(it => it !== self && isK(db.templates[it.tplId]) && it.x !== undefined && inRow(KS(it).cat, row));
        let cd = 0, x = 0;
        if (w === 2) { kit.filter(it => (it.wall || 1) === 1 && toNum(it.x) < 5).forEach(it => { cd = Math.max(cd, reach(it)); }); x = wl - cd; }
        else { const wl2 = kWallLen(j, 2); kit.filter(it => it.wall === 2 && isC(it) && toNum(it.x) + toNum(E.buildVars(db.templates[it.tplId], it.vals).W) > wl2 - 5).forEach(it => { cd = Math.max(cd, reach(it)); }); }
        if (cd) out.push(row === 'low' ? { x, w: cd, y0: 0, y1: B.baseTop, corner: true, row } : { x, w: cd, y0: B.wallBottom, y1: 9999, corner: true, row });
      });
    }
    return out;
  }
  function kObstacles(j, w, row, self) { return kRects(j, w, self).filter(r => !r.corner || r.row === row); }
  const overl = (a, aw, b) => a < b.x + b.w - 0.01 && a + aw > b.x + 0.01;
  const vOver = (e, r) => e[0] < r.y1 - 0.01 && e[1] > r.y0 + 0.01;
  function kSelfH(self, cat) { if (self && self.tplId && db.templates[self.tplId]) return toNum(E.buildVars(db.templates[self.tplId], self.vals).H); return (D.KDIM || { base: [0, 72], wall: [0, 70], tall: [0, 210] })[cat][1]; }
  function kFits(j, w, cat, x, uw, self, o) {
    o = o || {}; const H = o.H !== undefined ? o.H : kSelfH(self, cat); const e = kVExt(j, cat, H, o.y !== undefined ? o.y : (self ? self.y : undefined));
    if (x < -0.01 || x + uw > kWallLen(j, w) + 0.5) return false; if (cat === 'wall' && e[1] > KMAXH + 0.5) return false;
    return !kRects(j, w, self).some(r => overl(x, uw, r) && vOver(e, r));
  }
  // lowest height (≥ the usual one) where a wall unit fits at x, e.g. above a fridge
  function kLiftY(j, w, x, uw, self, H, y0) {
    const B = kBands(j); let y = y0 !== undefined ? y0 : B.wallBottom; const rs = kRects(j, w, self).filter(r => overl(x, uw, r));
    for (let i = 0; i < 12; i++) { const hit = rs.filter(r => vOver([y, y + H], r)); if (!hit.length) return y + H <= KMAXH + 0.5 ? y : null; if (hit.some(r => r.cat === 'wall')) return null; y = Math.ceil(Math.max(...hit.map(r => r.y1)) / 5) * 5; }
    return null;
  }
  function kFreeSpot(j, w, cat, uw, self, o) {
    o = o || {}; const H = o.H !== undefined ? o.H : kSelfH(self, cat); const wl = kWallLen(j, w);
    for (let x = 0; x <= wl - uw + 0.01; x += 1) if (kFits(j, w, cat, x, uw, self, { H, y: o.y })) return { x };
    if (cat === 'wall') for (let x = 0; x <= wl - uw + 0.01; x += 1) { const y = kLiftY(j, w, x, uw, self, H, o.y); if (y !== null && kFits(j, w, cat, x, uw, self, { H, y })) return { x, y }; }
    let end = 0; kRects(j, w, self).forEach(r => { if (!r.corner) end = Math.max(end, r.x + r.w); }); return { x: end };
  }
  function kFreeX(j, w, cat, uw, self) { return kFreeSpot(j, w, cat, uw, self).x; }
  function kPlace(j, it, cat, uw) { const sp = kFreeSpot(j, it.wall || 1, cat, uw, it); it.x = sp.x; if (sp.y !== undefined) it.y = sp.y; return it; }
  function kLayout(j, wall) {
    wall = wall || 1; const k = kcfg(j); const isL = toNum(k.wallLen2) > 0; kEnsureX(j);
    const all = j.items.map((it, i) => ({ it, i, t: db.templates[it.tplId] })).filter(u => isK(u.t));
    all.forEach(u => { u.v = E.buildVars(u.t, u.it.vals); u.cat = u.t.smart.k.cat; u.w = toNum(u.v.W); u.wall = isL ? (u.it.wall || 1) : 1; u.x = toNum(u.it.x); });
    const units = all.filter(u => u.wall === wall).sort((a, b) => a.x - b.x);
    const low = units.filter(u => u.cat !== 'wall');
    const total = units.reduce((m, u) => Math.max(m, u.x + u.w), 0);
    const segs = []; let cur = null; low.filter(u => u.cat === 'base' && !(u.t.smart.k || {}).noTop).forEach(u => { if (cur && Math.abs(cur.x + cur.w - u.x) < 0.6) { cur.w = u.x + u.w - cur.x; cur.units.push(u); } else { cur = { x: u.x, w: u.w, units: [u] }; segs.push(cur); } });
    return { units, total, segs, top: segs.reduce((a, s) => a + s.w, 0), plinth: low.reduce((a, u) => a + u.w, 0), isL, all, lowStart: 0, upStart: 0 };
  }
  // one wall drawn as an elevation; interactive=true adds drag handles
  function kWallSvg(j, wall, maxW, inter, sel, zoom) {
    const k = kcfg(j); const L = kLayout(j, wall); const legs = toNum(k.legs), top = toNum(k.top), wl = kWallLen(j, wall);
    const baseTop = legs + toNum(k.baseH) + top, wallBottom = baseTop + toNum(k.gapWall);
    const maxH = Math.max(baseTop + toNum(k.gapWall) + toNum(k.wallH), legs + toNum(k.tallH), ...((k.openings || []).filter(o => (o.wall || 1) === wall).map(o => toNum(o.y) + toNum(o.h)))) + 15;
    const padL = 14, padT = 26, padB = 44; const span = Math.max(wl, L.total);
    const s = ((maxW - padL * 2) / span) * (zoom || 1); const Wpx = span * s + padL * 2, H = maxH * s + padT + padB;
    const floorY = padT + maxH * s; const X = cm => padL + cm * s; const Y = cm => floorY - cm * s;
    const PA = kPaint(), show = k.showCol !== false, C = kColCfg(k);
    let g = '<rect x="' + padL + '" y="' + padT + '" width="' + (wl * s) + '" height="' + (maxH * s) + '" fill="' + (show ? PA.fill(C.wall, '#f8fafc') : '#f8fafc') + '" stroke="#cbd5e1"/>' + (show ? '<rect x="' + padL + '" y="' + floorY + '" width="' + (wl * s) + '" height="' + Math.max(4, 8 * s) + '" fill="' + PA.fill(C.floor, '#ddd') + '"/>' + L.segs.map(sg => '<rect x="' + X(sg.x) + '" y="' + Y(wallBottom) + '" width="' + (sg.w * s) + '" height="' + ((wallBottom - baseTop) * s) + '" fill="' + PA.fill(C.splash, '#eee') + '"/>').join('') : '');
    // counter / wall-unit guide lines
    g += '<line x1="' + padL + '" y1="' + Y(baseTop) + '" x2="' + X(wl) + '" y2="' + Y(baseTop) + '" stroke="#e2e8f0" stroke-dasharray="4 4"/><line x1="' + padL + '" y1="' + Y(wallBottom) + '" x2="' + X(wl) + '" y2="' + Y(wallBottom) + '" stroke="#e2e8f0" stroke-dasharray="4 4"/>';
    // corner zone
    kObstacles(j, wall, 'low', null).filter(o => o.corner).forEach(o => { g += '<rect x="' + X(o.x) + '" y="' + Y(baseTop) + '" width="' + (o.w * s) + '" height="' + (baseTop * s) + '" fill="url(#kh)" stroke="#94a3b8"/><text x="' + X(o.x + o.w / 2) + '" y="' + (Y(baseTop) + 14) + '" font-size="10" text-anchor="middle" fill="#475569">ركنة</text>'; });
    // openings
    (k.openings || []).forEach((o, oi) => { if ((o.wall || 1) !== wall) return; const T = OPEN_T[o.type] || OPEN_T.window; const ox = X(toNum(o.x)), oy = Y(toNum(o.y) + toNum(o.h)), ow = toNum(o.w) * s, oh = toNum(o.h) * s;
      g += '<g' + (inter ? ' data-op="' + oi + '" class="kdrag"' : '') + '><rect x="' + ox + '" y="' + oy + '" width="' + ow + '" height="' + oh + '" fill="' + T.c + '" stroke="' + (sel === 'o' + oi ? '#f59e0b' : '#64748b') + '" stroke-width="' + (sel === 'o' + oi ? 3 : 1) + '"/>' + (o.type === 'window' ? '<line x1="' + (ox + ow / 2) + '" y1="' + oy + '" x2="' + (ox + ow / 2) + '" y2="' + (oy + oh) + '" stroke="#64748b"/>' : o.type === 'door' ? '<circle cx="' + (ox + ow * 0.85) + '" cy="' + (oy + oh * 0.55) + '" r="' + Math.max(2, s * 2) + '" fill="#475569"/>' : '') + '<text x="' + (ox + ow / 2) + '" y="' + (oy + Math.min(oh / 2, 16)) + '" font-size="11" text-anchor="middle" fill="#334155">' + T.t + '</text></g>'; });
    // units
    L.units.forEach(u => {
      const hcm = toNum(u.v.H), ap = isAppl(u.t), lg = ap ? 0 : legs; const yb = u.cat === 'wall' ? toNum(u.it.y !== undefined ? u.it.y : wallBottom) + hcm : lg + hcm;
      const isSel = sel === 'u' + u.i; const ux = X(u.x), uy = Y(yb);
      const upal = kUnitPal(j, u.it, u.cat, PA, u.t); let ug = kElevUnit(u.t, u.v, s, upal, wall);
      if (u.cat !== 'wall' && !ap && !['panel', 'filler'].includes((u.t.smart.k || {}).shape)) ug += '<rect x="2" y="' + (hcm * s) + '" width="' + (u.w * s - 4) + '" height="' + (legs * s) + '" fill="' + (upal ? '#3f444b' : '#94a3b8') + '"/>';
      if (u.it.hob) ug += [0.3, 0.7].map(f => '<ellipse cx="' + (u.w * s * f) + '" cy="-' + (top * s + 2) + '" rx="' + (u.w * s * 0.14) + '" ry="2" fill="#111827"/>').join('');
      if (u.it.sink || u.t.id === 'kb_sink' || (u.t.smart.k || {}).appl === 'sink') ug += '<path d="M' + (u.w * s * 0.5) + ' -' + (top * s + 1) + ' v-' + (12 * s) + ' h' + (6 * s) + '" stroke="#64748b" stroke-width="2" fill="none"/>';
      if (isSel) ug += '<rect x="-2" y="-2" width="' + (u.w * s + 4) + '" height="' + (hcm * s + 4 + (u.cat !== 'wall' ? lg * s : 0)) + '" fill="none" stroke="#f59e0b" stroke-width="3" rx="3"/>';
      const bad = !kFits(j, wall, u.cat, u.x, u.w, u.it) || u.x + u.w > wl + 0.5;
      if (bad) ug += '<rect x="0" y="0" width="' + (u.w * s) + '" height="' + (hcm * s) + '" fill="#ef4444" opacity=".25"/>';
      g += '<g' + (inter ? ' data-u="' + u.i + '" class="kdrag"' : '') + ' transform="translate(' + ux + ',' + uy + ')">' + ug + '<text x="' + (u.w * s / 2) + '" y="' + (u.cat === 'wall' ? -4 : hcm * s + lg * s + 13) + '" font-size="' + Math.max(8, Math.min(11, u.w * s / 4)) + '" text-anchor="middle" fill="#334155">' + fmt(u.w) + '</text></g>';
    });
    L.segs.forEach(sg => { g += '<rect x="' + (X(sg.x) - 1) + '" y="' + Y(baseTop) + '" width="' + (sg.w * s + 2) + '" height="' + Math.max(2, top * s) + '" fill="' + (show ? PA.fill(C.top, '#57534e') : '#57534e') + '" stroke="#292524" stroke-width=".6" pointer-events="none"/>'; });
    g += '<line x1="0" y1="' + floorY + '" x2="' + Wpx + '" y2="' + floorY + '" stroke="#475569" stroke-width="2"/>';
    const dy = floorY + 30; g += '<line x1="' + padL + '" y1="' + dy + '" x2="' + X(wl) + '" y2="' + dy + '" stroke="#111827" stroke-width="1.2"/><line x1="' + padL + '" y1="' + (dy - 5) + '" x2="' + padL + '" y2="' + (dy + 5) + '" stroke="#111827"/><line x1="' + X(wl) + '" y1="' + (dy - 5) + '" x2="' + X(wl) + '" y2="' + (dy + 5) + '" stroke="#111827"/>';
    g += '<rect x="' + (X(wl / 2) - 70) + '" y="' + (dy - 9) + '" width="140" height="18" fill="#fff"/><text x="' + X(wl / 2) + '" y="' + (dy + 4) + '" font-size="12" font-weight="700" text-anchor="middle" fill="#111827">' + (L.isL ? 'حيطة ' + wall + ' — ' : 'الحيطة ') + fmt(wl) + ' سم</text>';
    if (L.total > wl + 0.5) g += '<text x="' + X(wl / 2) + '" y="' + (padT - 8) + '" font-size="12" text-anchor="middle" fill="#b91c1c" font-weight="700">في وحدات طالعة برا الحيطة</text>';
    return '<svg class="kel' + (inter ? ' kint' : '') + '" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + Wpx + ' ' + H + '" width="' + (inter ? Wpx : '100%') + '"' + (inter ? ' height="' + H + '" data-sc="' + s + '" data-pl="' + padL + '" data-fy="' + floorY + '"' : '') + ' direction="ltr"><defs><pattern id="kh" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#cbd5e1" stroke-width="3"/></pattern>' + PA.defs() + '</defs>' + g + '</svg>';
  }
  function kElevation(j, maxW, wall) { return kWallSvg(j, wall || 1, maxW, false); }
  // ---------- 3D (oblique) unit geometry shared by the room view and the thumbnails ----------
  // local coords: a = along the wall from the unit's start, b = out from the wall. Corner side = left on wall 1, right on wall 2.
  function kFoot(u, wall) {
    const k = u.t.smart.k || {}; const sh = k.shape || 'box'; const W = u.w, D = toNum(u.v.D), W2 = toNum(u.v.W2) || W;
    let prisms;
    if (sh === 'diag') prisms = [{ pts: [[0, 0], [W, 0], [W, D], [D, W2], [0, W2]], front: [2, 3], fw: toNum(u.v.FW) || Math.hypot(W - D, W2 - D) }];
    else if (sh === 'l90') prisms = [{ pts: [[0, 0], [D, 0], [D, D], [0, D]] }, { pts: [[D, 0], [W, 0], [W, D], [D, D]], front: [2, 3], fw: W - D, one: true }, { pts: [[0, D], [D, D], [D, W2], [0, W2]], front: [1, 2], fw: W2 - D, one: true, rev: true }];
    else if (sh === 'end') prisms = [{ pts: [[0, 0], [W, 0], [W, D * 0.35], [0, D]], front: [2, 3], open: true }];
    else prisms = [{ pts: [[0, 0], [W, 0], [W, D], [0, D]], front: [2, 3] }];
    if (wall === 2 && (sh === 'diag' || sh === 'l90' || sh === 'end')) prisms.forEach(p => { p.pts = p.pts.map(q => [W - q[0], q[1]]); });
    return prisms;
  }
  function kUnitParts3D(u, wall, C3) {
    const { P, s, kx, ky, Zb } = C3; const k = u.t.smart.k || {}; const sh = k.shape || 'box';
    const map = wall === 2 ? (a, b) => [b, u.x + a] : (a, b) => [u.x + a, Zb - b];
    const y0 = sh === 'appl' ? 0 : C3.yOf(u), H = toNum(u.v.H), y1 = y0 + H; const legs = u.cat !== 'wall' && !['panel', 'filler', 'appl'].includes(sh) ? C3.legs : 0;
    const pal = C3.pal(u); const frontF = pal ? pal.front : '#f4f6f9', bodyF = pal ? pal.body : '#e8ecf1', sideF = pal ? pal.front : '#e2e8f0';
    const pts = a => a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
    const poly = (a, fill, ex) => '<polygon points="' + pts(a) + '" fill="' + fill + '" stroke="rgba(30,41,59,.55)" stroke-width=".7" stroke-linejoin="round"' + (ex || '') + '/>';
    const shadeP = (a, o) => o > 0 ? '<polygon points="' + pts(a) + '" fill="#000" opacity="' + o + '"/>' : '<polygon points="' + pts(a) + '" fill="#fff" opacity="' + (-o) + '"/>';
    const out = [];
    kFoot(u, wall).forEach(pr => {
      const W = pr.pts.map(q => map(q[0], q[1]));
      const cx = W.reduce((a, q) => a + q[0], 0) / W.length, cz = W.reduce((a, q) => a + q[1], 0) / W.length;
      const xs = W.map(q => q[0]), zs = W.map(q => q[1]);
      const draw = () => {
        let g = '';
        const prism = (yA, yB, fillFor, isPl) => {
          let r = '';
          W.forEach((p, i) => {
            const q = W[(i + 1) % W.length]; let nx = q[1] - p[1], nz = -(q[0] - p[0]); const mx = (p[0] + q[0]) / 2 - cx, mz = (p[1] + q[1]) / 2 - cz; if (nx * mx + nz * mz < 0) { nx = -nx; nz = -nz; }
            const L = Math.hypot(nx, nz) || 1; nx /= L; nz /= L; if (nx - nz <= 1e-6) return;
            const tx = -nz, tz = nx; let A = p, B = q; if ((B[0] - A[0]) * tx + (B[1] - A[1]) * tz < 0) { A = q; B = p; }
            const quad = [P(A[0], yA, A[1]), P(B[0], yA, B[1]), P(B[0], yB, B[1]), P(A[0], yB, A[1])];
            const isFront = !isPl && pr.front && ((i === pr.front[0] && (i + 1) % W.length === pr.front[1]) || (i === pr.front[1] && (i + 1) % W.length === pr.front[0]));
            r += poly(quad, isPl ? '#2f3339' : isFront ? bodyF : (sh === 'panel' || sh === 'filler' ? frontF : sideF)) + (nx > 0.6 ? shadeP(quad, 0.16) : nz > -0.6 ? shadeP(quad, 0.08) : '');
            if (isFront) {
              const len = Math.hypot(B[0] - A[0], B[1] - A[1]); const tt = P(A[0], yB, A[1]);
              const kk = Object.assign({}, k, pr.one ? { nd: 1, rw: 1, drn: 0 } : {}, pr.open ? { open: true, nd: 0 } : {}); const vv = Object.assign({}, u.v, { W: len });
              r += '<g transform="translate(' + tt[0].toFixed(1) + ',' + tt[1].toFixed(1) + ') matrix(' + (tx + tz * kx).toFixed(4) + ',' + (-tz * ky).toFixed(4) + ',0,1,0,0)">' + kFront({ smart: { k: kk } }, vv, 0, 0, s, { pal }) + '</g>';
            }
          });
          const top = W.map(p => P(p[0], yB, p[1])); r += poly(top, isPl ? '#2f3339' : sh === 'appl' ? (k.appl === 'cooker' ? '#1c1f23' : (pal ? pal.appl : '#d7dbe0')) : (C3.topF || '#f8fafc')) + shadeP(top, -0.12);
          if (!isPl && sh === 'appl' && k.appl === 'cooker') { const Dd = toNum(u.v.D), Wd = u.w, br = toNum(u.v.BR) || 4; const spots = br === 5 ? [[0.2, 0.28, 0.1], [0.2, 0.72, 0.1], [0.5, 0.5, 0.14], [0.8, 0.28, 0.1], [0.8, 0.72, 0.1]] : [[0.27, 0.3, 0.12], [0.27, 0.72, 0.1], [0.73, 0.3, 0.1], [0.73, 0.72, 0.12]];
            spots.forEach(sp => { const ring = rr => { const a = []; for (let i = 0; i < 16; i++) { const tt = i / 16 * Math.PI * 2; const q = map(Wd * sp[0] + Math.cos(tt) * rr, Dd * sp[1] + Math.sin(tt) * rr); a.push(P(q[0], yB + 0.2, q[1])); } return a; }; const rad = Math.min(Wd, Dd) * sp[2]; r += poly(ring(rad), '#3a3f45') + poly(ring(rad * 0.55), '#15171a'); }); }
          return r;
        };
        if (legs) { const cxl = cx, czl = cz; const Wl = W.map(p => [p[0] + (cxl - p[0]) * 0.06, p[1] + (czl - p[1]) * 0.06]); const save = W.slice(); W.splice(0, W.length, ...Wl); g += prism(0, legs, null, true); W.splice(0, W.length, ...save); }
        g += prism(y0, y1);
        if (k.appl === 'hood' && pr.front) { const D = toNum(u.v.D); const f0 = map(4, D + 4), f1 = map(u.w - 4, D + 4), r0 = map(u.w - 4, 0); g += poly([P(f0[0], y0 - 10, f0[1]), P(f1[0], y0 - 10, f1[1]), P(f1[0], y0, f1[1]), P(f0[0], y0, f0[1])], 'url(#k3steel)') + poly([P(f1[0], y0 - 10, f1[1]), P(r0[0], y0 - 10, r0[1]), P(r0[0], y0, r0[1]), P(f1[0], y0, f1[1])], '#9aa1a9'); }
        return g;
      };
      out.push({ x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs), y0: legs ? 0 : y0 - (k.appl === 'hood' ? 14 : 0), y1, draw });
    });
    return out;
  }
  const kBefore = (A, B) => { const e = 0.01; return A.x1 <= B.x0 + e || A.z0 >= B.z1 - e || A.y1 <= B.y0 + e; };
  function kSortDraw(objs) { const order = [], left = objs.slice(); while (left.length) { let i = left.findIndex(A => !left.some(B => B !== A && kBefore(B, A) && !kBefore(A, B))); if (i < 0) i = 0; order.push(left.splice(i, 1)[0]); } return order.map(o => o.draw()).join(''); }
  // small 3D picture of a template (palette cards)
  const kThumbCache = {};
  function kThumb(t, size, j) {
    const k = t.smart.k || {}; const PA = kPaint(); const jk = j ? kcfg(j) : null; const show = jk ? jk.showCol !== false : true;
    const key = t.id + '|' + size + '|' + (jk ? JSON.stringify(jk.col || {}) + jk.showCol + jk.DPF : '') ; if (kThumbCache[key]) return kThumbCache[key];
    const v = E.buildVars(t, {}); const u = { t, v, it: {}, cat: k.cat, x: 0, w: toNum(v.W) };
    const D = toNum(v.D), W2 = toNum(v.W2) || 0, Zb = Math.max(D, W2), H = toNum(v.H); const legs = k.cat !== 'wall' && !['panel', 'filler', 'appl'].includes(k.shape) ? 8 : 0;
    const kx = 0.55, ky = 0.32; const ext = { w: u.w + Zb * kx, h: H + legs + Zb * ky };
    const s = Math.min((size - 10) / ext.w, (size - 10) / ext.h); const ox = (size - ext.w * s) / 2, oy = size - (size - ext.h * s) / 2;
    const P = (x, y, z) => [ox + (x + z * kx) * s, oy - (y + z * ky) * s];
    const C = jk ? kColCfg(jk) : KCOLDEF;
    const pal = show ? { front: PA.fill(C.front), frame: PA.fill(C.frame, '#c3c8ce'), handle: PA.hex(C.handle, '#1f2937'), body: PA.fill(C.body), bodyHex: PA.hex(C.body, '#e2e8f0'), frontHex: PA.hex(C.front, '#f4f6f9'), glass: PA.fill(k.gc || 'gl_clear', '#cfe6f5'), appl: PA.fill('ap_steel', '#c2c7cc'), applHex: '#c2c7cc' } : null;
    const C3 = { P, s, kx, ky, Zb, legs, yOf: () => legs, pal: () => pal, topF: pal ? shade(PA.hex(C.body, '#f1f5f9'), 0.05) : '#f8fafc' };
    const g = kSortDraw(kUnitParts3D(u, 1, C3));
    return (kThumbCache[key] = '<svg viewBox="0 0 ' + size + ' ' + size + '" width="100%" style="max-width:' + size + 'px"><defs>' + PA.defs() + '<linearGradient id="k3steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef0f2"/><stop offset=".5" stop-color="#b8bec5"/><stop offset="1" stop-color="#dfe3e7"/></linearGradient></defs><ellipse cx="' + (size / 2) + '" cy="' + (size - 6) + '" rx="' + (size * 0.38) + '" ry="4" fill="#000" opacity=".08"/>' + g + '</svg>');
  }
  function kIso(j, maxW) {
    const k = kcfg(j); const C = kColCfg(k); const show = k.showCol !== false; const PA = kPaint();
    const L1 = kLayout(j, 1), L2 = kLayout(j, 2); const isL = L1.isL; const legs = toNum(k.legs), top = toNum(k.top), bD = toNum(k.baseD), over = toNum(k.over || 2);
    const baseTop = legs + toNum(k.baseH) + top, wallBottom = baseTop + toNum(k.gapWall);
    const W1 = Math.max(kWallLen(j, 1), L1.total), Zb = isL ? Math.max(kWallLen(j, 2), L2.total) : Math.max(bD + 40, 100), zf = -35;
    const maxH = Math.max(wallBottom + toNum(k.wallH), legs + toNum(k.tallH), 240) + 8;
    const kx = 0.5, ky = 0.3; const s = (maxW - 24) / (W1 + (Zb - zf) * kx); const ox = 12 - zf * kx * s; const Hpx = (maxH + (Zb - zf) * ky) * s + 24; const floorY = Hpx - 12 + zf * ky * s;
    const P = (x, y, z) => [ox + (x + z * kx) * s, floorY - (y + z * ky) * s];
    const pts = a => a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
    const poly = (a, fill, st, ex) => '<polygon points="' + pts(a) + '" fill="' + fill + '"' + (st ? ' stroke="' + st + '" stroke-width=".7" stroke-linejoin="round"' : '') + (ex || '') + '/>';
    const dim = (a, o) => o > 0 ? poly(a, '#000', null, ' opacity="' + o + '"') : o < 0 ? poly(a, '#fff', null, ' opacity="' + (-o) + '"') : '';
    const fr = id => show ? PA.fill(id) : null, hx = (id, fb) => show ? PA.hex(id, fb) : fb;
    const bodyF = fr(C.body) || '#e8ecf1', bodyH = hx(C.body, '#e8ecf1');
    // box: front face z, top y+h, right face x+w
    const faces = (x, y, z, w, h, d) => ({ f: [P(x, y, z), P(x + w, y, z), P(x + w, y + h, z), P(x, y + h, z)], t: [P(x, y + h, z), P(x + w, y + h, z), P(x + w, y + h, z + d), P(x, y + h, z + d)], r: [P(x + w, y, z), P(x + w, y, z + d), P(x + w, y + h, z + d), P(x + w, y + h, z)] });
    const box = (x, y, z, w, h, d, cf, ct, cr, st) => { const F = faces(x, y, z, w, h, d); st = st || 'rgba(30,41,59,.55)'; return poly(F.r, cr) + dim(F.r, 0.2) + poly(F.t, ct) + dim(F.t, -0.12) + poly(F.f, cf, st); };
    const disc = (cx, y, cz, r, n) => { const a = []; n = n || 18; for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2; a.push(P(cx + Math.cos(t) * r, y, cz + Math.sin(t) * r)); } return a; };
    const yOf = u => u.cat === 'wall' ? toNum(u.it.y !== undefined ? u.it.y : wallBottom) : isAppl(u.t) ? 0 : legs;
    const pal = u => kUnitPal(j, u.it, u.cat, PA, u.t);
    const frontZ = (u, z) => { const p = P(u.x, yOf(u) + toNum(u.v.H), z); return '<g transform="translate(' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ')">' + kFront(u.t, u.v, 0, 0, s, { pal: pal(u) }) + '</g>'; };
    const frontX = (u, d) => { const p = P(d, yOf(u) + toNum(u.v.H), u.x); return '<g transform="translate(' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ') matrix(' + kx + ',' + (-ky) + ',0,1,0,0)">' + kFront(u.t, u.v, 0, 0, s, { pal: pal(u) }) + '</g>'; };
    const steel = 'url(#k3steel)';
    // sink & hob drawn on a counter top. wall: 1 => along x, 2 => along z
    const topDeco = (u, wall) => {
      let g = ''; const y = baseTop + 0.05; const w = u.w; const isSink = u.it.sink || u.t.id === 'kb_sink' || (u.t.smart.k || {}).appl === 'sink';
      const C2 = (a, b) => wall === 1 ? [a, b] : [b, a]; // (along, depth) -> (x,z)
      const along0 = u.x + w / 2, depC = wall === 1 ? Zb - bD / 2 - 1 : bD / 2 + 1;
      const Q = (al, dp) => { const c = wall === 1 ? [along0 + al, depC + dp] : [depC - dp, along0 + al]; return P(c[0], y, c[1]); };
      if (isSink) {
        const sw = Math.min(w - 10, 78) / 2, sd = Math.min(toNum(k.sinkD) || 45, bD - 10) / 2;
        g += poly([Q(-sw, -sd), Q(sw, -sd), Q(sw, sd), Q(-sw, sd)], steel, '#6b7280');
        const iw = sw - 3, id = sd - 3; g += poly([Q(-iw, -id), Q(iw, -id), Q(iw, id), Q(-iw, id)], '#8d949c', '#4b5563') + poly([Q(-iw, -id), Q(iw, -id), Q(iw, -id + 6), Q(-iw, -id + 6)], '#5f666e');
        const dr = disc(wall === 1 ? along0 : depC, y, wall === 1 ? depC : along0, 2.2, 10); g += poly(dr, '#374151');
        // faucet at the back
        const fb = wall === 1 ? [along0, Zb - 5] : [5, along0], tip = wall === 1 ? [along0, Zb - 5 - 20] : [5 + 20, along0];
        const p0 = P(fb[0], y, fb[1]), p1 = P(fb[0], y + 30, fb[1]), pc = P((fb[0] + tip[0]) / 2, y + 36, (fb[1] + tip[1]) / 2), p2 = P(tip[0], y + 28, tip[1]), p3 = P(tip[0], y + 24, tip[1]);
        const path = 'M' + p0.join(' ') + ' L' + p1.join(' ') + ' Q' + pc.join(' ') + ' ' + p2.join(' ') + ' L' + p3.join(' ');
        g += poly(disc(fb[0], y, fb[1], 3, 10), '#9ca3af') + '<path d="' + path + '" stroke="#6b7280" stroke-width="' + Math.max(2.2, 3.2 * s) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + path + '" stroke="#e5e7eb" stroke-width="' + Math.max(0.8, 1.1 * s) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      }
      if (u.it.hob) {
        const hw = Math.min(toNum(k.hobW) || 56, w - 4) / 2 + 1.5, hd = Math.min(toNum(k.hobD) || 49, bD - 6) / 2 + 1.5;
        g += poly([Q(-hw, -hd), Q(hw, -hd), Q(hw, hd), Q(-hw, hd)], '#0d0f12', '#000') + poly([Q(-hw, -hd), Q(hw, -hd), Q(hw - 4, -hd + 6), Q(-hw + 4, -hd + 6)], '#fff', null, ' opacity=".06"');
        [[-0.5, -0.45, 6], [0.5, -0.45, 5], [-0.5, 0.45, 5], [0.5, 0.45, 7]].forEach(b => { const al = b[0] * hw, dp = b[1] * hd; const c = wall === 1 ? [along0 + al, depC + dp] : [depC - dp, along0 + al]; g += poly(disc(c[0], y + 0.2, c[1], b[2], 20), '#2b2f36', '#4b5563') + poly(disc(c[0], y + 0.6, c[1], b[2] * 0.45, 14), '#4b5563') + poly(disc(c[0], y + 0.8, c[1], b[2] * 0.15, 8), '#111'); });
      }
      return g;
    };
    const objs = [];
    const add = (x0, x1, y0, y1, z0, z1, draw) => objs.push({ x0, x1, y0, y1, z0, z1, draw });
    const topF = fr(C.top) || '#6b6560', topH = hx(C.top, '#6b6560');
    const C3 = { P, s, kx, ky, Zb, legs, yOf, pal, topF: show ? shade(bodyH, 0.05) : '#f8fafc' };
    L1.units.forEach(u => kUnitParts3D(u, 1, C3).forEach(o => objs.push(o)));
    L1.segs.forEach(sg => { const z = Zb - bD - over, d = bD + over; add(sg.x, sg.x + sg.w, baseTop - top, baseTop, z, Zb, () => { const F = faces(sg.x, baseTop - top, z, sg.w, top, d); return poly(F.r, topF) + dim(F.r, 0.35) + poly(F.f, topF) + dim(F.f, 0.25) + poly(F.t, topF, 'rgba(0,0,0,.35)') + poly(F.t, 'url(#k3shine)') + sg.units.map(u => topDeco(u, 1)).join(''); }); });
    if (isL) {
      L2.units.forEach(u => kUnitParts3D(u, 2, C3).forEach(o => objs.push(o)));
      L2.segs.forEach(sg => { const d = bD + over; add(0, d, baseTop - top, baseTop, sg.x, sg.x + sg.w, () => { const F = faces(0, baseTop - top, sg.x, d, top, sg.w); return poly(F.f, topF) + dim(F.f, 0.35) + poly(F.r, topF) + dim(F.r, 0.25) + poly(F.t, topF, 'rgba(0,0,0,.35)') + poly(F.t, 'url(#k3shine)') + sg.units.map(u => topDeco(u, 2)).join(''); }); });
    }
    // countertop over the arm of corner units
    const isCorn = u => ['diag', 'l90'].includes((u.t.smart.k || {}).shape) && u.cat === 'base';
    L1.units.filter(u => isCorn(u) && u.x < 1).forEach(u => { const W2 = toNum(u.v.W2) || u.w, D = toNum(u.v.D); const z0 = Zb - W2, z1 = Zb - bD - over; if (z1 - z0 < 1) return; add(0, D + over, baseTop - top, baseTop, z0, z1, () => { const F = faces(0, baseTop - top, z0, D + over, top, z1 - z0); return poly(F.f, topF) + dim(F.f, 0.25) + poly(F.r, topF) + dim(F.r, 0.35) + poly(F.t, topF, 'rgba(0,0,0,.35)') + poly(F.t, 'url(#k3shine)'); }); });
    if (isL) L2.units.filter(u => isCorn(u) && u.x + u.w > kWallLen(j, 2) - 1).forEach(u => { const W2 = toNum(u.v.W2) || u.w, D = toNum(u.v.D); const x0 = bD + over, x1 = W2; if (x1 - x0 < 1) return; add(x0, x1, baseTop - top, baseTop, Zb - D - over, Zb, () => { const F = faces(x0, baseTop - top, Zb - D - over, x1 - x0, top, D + over); return poly(F.r, topF) + dim(F.r, 0.35) + poly(F.f, topF) + dim(F.f, 0.25) + poly(F.t, topF, 'rgba(0,0,0,.35)') + poly(F.t, 'url(#k3shine)'); }); });
    // fridges / columns as boxes
    (k.openings || []).forEach(o => { if (o.type !== 'fridge' && o.type !== 'column') return; const w = toNum(o.w), h = toNum(o.h), dd = o.type === 'fridge' ? 66 : 30; const isW1 = (o.wall || 1) === 1;
      const col = o.type === 'fridge' ? steel : (show ? PA.fill(C.wall, '#e5e7eb') : '#e5e7eb');
      if (isW1) add(toNum(o.x), toNum(o.x) + w, 0, h, Zb - dd, Zb, () => box(toNum(o.x), 0, Zb - dd, w, h, dd, col, '#d1d5db', '#c4c9cf') + (o.type === 'fridge' ? (() => { const a = P(toNum(o.x) + w * 0.08, h * 0.62, Zb - dd), b = P(toNum(o.x) + w * 0.08, h * 0.5, Zb - dd), c = P(toNum(o.x), h * 0.66, Zb - dd), e = P(toNum(o.x) + w, h * 0.66, Zb - dd); return '<line x1="' + c[0] + '" y1="' + c[1] + '" x2="' + e[0] + '" y2="' + e[1] + '" stroke="#6b7280"/><line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#4b5563" stroke-width="' + Math.max(2, 2 * s) + '" stroke-linecap="round"/>'; })() : ''));
      else if (isL) add(0, dd, 0, h, toNum(o.x), toNum(o.x) + w, () => box(0, 0, toNum(o.x), dd, h, w, '#c4c9cf', '#d1d5db', col));
    });
    // ---- room
    const wallF = show ? PA.fill(C.wall, '#eef1f4') : '#eef1f4', floorF = show ? PA.fill(C.floor, '#e7e2da') : '#e7e5e4', splF = show ? PA.fill(C.splash, '#f3f4f6') : null;
    const x0 = isL ? 0 : -6;
    let g = poly([P(x0, 0, Zb), P(W1 + 6, 0, Zb), P(W1 + 6, maxH, Zb), P(x0, maxH, Zb)], wallF, '#cbd5e1') + poly([P(x0, 0, Zb), P(W1 + 6, 0, Zb), P(W1 + 6, maxH, Zb), P(x0, maxH, Zb)], 'url(#k3wall)');
    if (isL) g += poly([P(0, 0, zf), P(0, 0, Zb), P(0, maxH, Zb), P(0, maxH, zf)], wallF, '#cbd5e1') + poly([P(0, 0, zf), P(0, 0, Zb), P(0, maxH, Zb), P(0, maxH, zf)], '#000', null, ' opacity=".06"');
    g += poly([P(x0, 0, zf), P(W1 + 6, 0, zf), P(W1 + 6, 0, Zb), P(x0, 0, Zb)], floorF, '#cbd5e1');
    for (let x = 0; x <= W1; x += 50) { const a = P(x, 0, zf), b = P(x, 0, Zb); g += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#000" stroke-opacity=".08"/>'; }
    for (let z = Zb; z >= zf; z -= 50) { const a = P(x0, 0, z), b = P(W1 + 6, 0, z); g += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#000" stroke-opacity=".08"/>'; }
    // backsplash on the wall(s) behind counters
    if (splF) { L1.segs.forEach(sg => { g += poly([P(sg.x, baseTop, Zb), P(sg.x + sg.w, baseTop, Zb), P(sg.x + sg.w, wallBottom, Zb), P(sg.x, wallBottom, Zb)], splF); }); if (isL) L2.segs.forEach(sg => { g += poly([P(0, baseTop, sg.x), P(0, baseTop, sg.x + sg.w), P(0, wallBottom, sg.x + sg.w), P(0, wallBottom, sg.x)], splF) + poly([P(0, baseTop, sg.x), P(0, baseTop, sg.x + sg.w), P(0, wallBottom, sg.x + sg.w), P(0, wallBottom, sg.x)], '#000', null, ' opacity=".05"'); }); }
    // openings on the walls
    (k.openings || []).forEach(o => { if (o.type === 'fridge' || o.type === 'column') return; const a = toNum(o.x), b = a + toNum(o.w), y0 = toNum(o.y), y1 = y0 + toNum(o.h); const W = (o.wall || 1) === 1; if (!W && !isL) return;
      const Q = (al, y) => W ? P(al, y, Zb) : P(0, y, al); const fc = show ? PA.fill(C.frame, '#cbd5e1') : '#cbd5e1';
      g += poly([Q(a, y0), Q(b, y0), Q(b, y1), Q(a, y1)], fc, '#64748b');
      if (o.type === 'window') { const m = 4; g += poly([Q(a + m, y0 + m), Q(b - m, y0 + m), Q(b - m, y1 - m), Q(a + m, y1 - m)], 'url(#k3glass)', '#64748b'); const c0 = Q((a + b) / 2, y0 + m), c1 = Q((a + b) / 2, y1 - m); g += '<line x1="' + c0[0] + '" y1="' + c0[1] + '" x2="' + c1[0] + '" y2="' + c1[1] + '" stroke="' + (show ? PA.hex(C.frame, '#94a3b8') : '#94a3b8') + '" stroke-width="' + Math.max(1.5, 3 * s) + '"/>' + poly([Q(a - 3, y0 - 3), Q(b + 3, y0 - 3), Q(b + 3, y0), Q(a - 3, y0)], '#d6d3d1', '#a8a29e'); }
      else { const m = 3; g += poly([Q(a + m, 0), Q(b - m, 0), Q(b - m, y1 - m), Q(a + m, y1 - m)], '#a47148', '#6b4a2f') + poly([Q(a + m + 6, y1 * 0.55), Q(b - m - 6, y1 * 0.55), Q(b - m - 6, y1 - m - 8), Q(a + m + 6, y1 - m - 8)], '#000', null, ' opacity=".08"'); const hd = Q(b - 10, y1 * 0.47); g += '<circle cx="' + hd[0] + '" cy="' + hd[1] + '" r="' + Math.max(1.5, 2 * s) + '" fill="#d4d4d8"/>'; }
    });
    // soft shadows: on the floor under the base row, on the wall under wall units
    const shF = (x, z, w, d) => poly([P(x - 2, 0, z - 6), P(x + w + 2, 0, z - 6), P(x + w + 2, 0, z + d), P(x - 2, 0, z + d)], '#000', null, ' opacity=".14" filter="url(#k3blur)"');
    L1.units.filter(u => u.cat !== 'wall').forEach(u => { g += shF(u.x, Zb - toNum(u.v.D), u.w, toNum(u.v.D)); });
    L1.units.filter(u => u.cat === 'wall').forEach(u => { const y0 = yOf(u); g += poly([P(u.x, y0, Zb), P(u.x + u.w, y0, Zb), P(u.x + u.w + 3, y0 - 14, Zb), P(u.x + 3, y0 - 14, Zb)], 'url(#k3under)'); });
    if (isL) L2.units.filter(u => u.cat === 'wall').forEach(u => { const y0 = yOf(u); g += poly([P(0, y0, u.x), P(0, y0, u.x + u.w), P(0, y0 - 14, u.x + u.w + 3), P(0, y0 - 14, u.x + 3)], 'url(#k3under)'); });
    g += kSortDraw(objs);
    const defs = '<linearGradient id="k3wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".07"/><stop offset=".5" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".05"/></linearGradient>' +
      '<linearGradient id="k3under" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="k3shine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="k3steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef0f2"/><stop offset=".5" stop-color="#b8bec5"/><stop offset="1" stop-color="#dfe3e7"/></linearGradient>' +
      '<linearGradient id="k3glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dbeefe"/><stop offset=".5" stop-color="#a9d3f3"/><stop offset=".55" stop-color="#e8f5ff"/><stop offset="1" stop-color="#9cc9ec"/></linearGradient>' +
      '<filter id="k3blur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3"/></filter>' + PA.defs();
    return '<svg class="kel k3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + maxW + ' ' + Hpx.toFixed(0) + '" width="100%" direction="ltr"><defs>' + defs + '</defs>' + g + '</svg>';
  }
  // countertop pieces with cutouts
  function kTops(j) {
    const k = kcfg(j); const out = []; const depth = toNum(k.baseD) + toNum(k.over || 2); const mx = Math.max(60, toNum(k.slabMax) || 300);
    [1, 2].forEach(w => { const L = kLayout(j, w); if (w === 2 && !L.isL) return; L.segs.forEach((sg, si) => {
      const n = Math.ceil(sg.w / mx); const pl = sg.w / n;
      for (let p = 0; p < n; p++) {
        const a = p * pl, b = (p + 1) * pl; const cuts = [];
        sg.units.forEach(u => { const ux = u.x - sg.x; const cx = ux + u.w / 2;
          if (cx >= a && cx < b) {
            if (u.it.sink || u.t.id === 'kb_sink' || (u.t.smart.k || {}).appl === 'sink') cuts.push({ t: 'حوض', w: Math.max(30, u.w - 12), d: toNum(k.sinkD) || 45, x: cx - a });
            if (u.it.hob) cuts.push({ t: 'بوتاجاز', w: toNum(k.hobW) || 56, d: toNum(k.hobD) || 49, x: cx - a });
          } });
        out.push({ wall: w, seg: si + 1, len: Math.round(pl * 10) / 10, depth, cuts });
      }
    }); });
    const isC = it => isK(db.templates[it.tplId]) && ['diag', 'l90'].includes((db.templates[it.tplId].smart.k || {}).shape) && db.templates[it.tplId].smart.k.cat === 'base' && it.x !== undefined;
    j.items.filter(isC).forEach(it => { const v = E.buildVars(db.templates[it.tplId], it.vals); const w = it.wall || 1; const atC = w === 1 ? toNum(it.x) < 1 : toNum(it.x) + toNum(v.W) > kWallLen(j, 2) - 1; if (!atC) return; const len = Math.round((toNum(v.W2) - depth) * 10) / 10; if (len > 1) out.push({ wall: w === 1 ? 2 : 1, seg: 'ركنة', len, depth, cuts: [] }); });
    return out;
  }
  function kTopSvg(p, maxW) {
    const s = (maxW - 20) / p.len; const h = p.depth * s; let g = '<rect x="10" y="10" width="' + (p.len * s) + '" height="' + h + '" fill="#a8a29e" stroke="#44403c"/>';
    p.cuts.forEach(c => { const x = 10 + (c.x - c.w / 2) * s, y = 10 + (p.depth - c.d) / 2 * s; g += '<rect x="' + x + '" y="' + y + '" width="' + (c.w * s) + '" height="' + (c.d * s) + '" fill="#fff" stroke="#111827" rx="' + (c.t === 'حوض' ? 4 : 1) + '"/><text x="' + (x + c.w * s / 2) + '" y="' + (y + c.d * s / 2 + 4) + '" font-size="10" text-anchor="middle">' + c.t + '</text>'; });
    g += '<text x="' + (10 + p.len * s / 2) + '" y="' + (h + 26) + '" font-size="11" font-weight="700" text-anchor="middle">' + fmt(p.len) + ' × ' + fmt(p.depth) + '</text>';
    return '<svg class="kel" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + maxW + ' ' + (h + 32) + '" width="100%" direction="ltr">' + g + '</svg>';
  }
  // share any svg on page as PNG
  async function shareSvg(svgEl, name) {
    try {
      const xml = new XMLSerializer().serializeToString(svgEl).replace(/var\(--bg,#edf1f6\)/g, '#ffffff');
      const vb = (svgEl.getAttribute('viewBox') || '0 0 800 600').split(/\s+/).map(Number); const W = proOK('hd') ? 2400 : 1200, H = Math.round(W * vb[3] / vb[2]);
      const img = new Image(); const url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml' }));
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H + 60; const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(img, 0, 0, W, H);
      cx.fillStyle = '#1d3557'; cx.font = 'bold 26px sans-serif'; cx.textAlign = 'right'; cx.direction = 'rtl'; cx.fillText((db.settings.shopName || '') + (db.settings.shopPhone ? '  📞 ' + db.settings.shopPhone : ''), W - 20, H + 40);
      if (!proOK('hd')) { cx.fillStyle = 'rgba(29,53,87,.35)'; cx.font = 'bold 20px sans-serif'; cx.textAlign = 'left'; cx.fillText('الأسطى • Osta', 20, H + 40); }
      URL.revokeObjectURL(url);
      const blob = await new Promise(r => cv.toBlob(r, 'image/png')); const file = new File([blob], (name || 'osta') + '.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file] });
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); setTimeout(() => a.remove(), 800); toast('اتحفظت الصورة'); }
    } catch (e) { if (!e || e.name !== 'AbortError') toast('مقدرتش أعمل الصورة'); }
  }
  // pseudo-3D view of a unit drawing: the SVG gets thickness (stacked shadows) and turns with the finger
  function bindV3d() { on('[data-v3d]', 'click', (e, el) => { const card = el.closest('.card'); const svg = card && card.querySelector('svg'); if (!svg) return;
    const box = card.querySelector('.v3dw'); if (box) { box.replaceWith(svg); svg.classList.remove('v3d'); el.textContent = '🧊 عرض 3D'; return; }
    const w = document.createElement('div'); w.className = 'v3dw'; svg.replaceWith(w); w.appendChild(svg); svg.classList.add('v3d'); el.textContent = '↩️ رجوع للرسمة';
    let ry = -28, rx = 10, sx = 0, sy = 0, drag = false; const set = () => { svg.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)'; }; set();
    w.addEventListener('pointerdown', ev => { drag = true; sx = ev.clientX; sy = ev.clientY; w.setPointerCapture(ev.pointerId); });
    w.addEventListener('pointermove', ev => { if (!drag) return; ry = Math.max(-70, Math.min(70, ry + (ev.clientX - sx) * 0.5)); rx = Math.max(-35, Math.min(35, rx - (ev.clientY - sy) * 0.4)); sx = ev.clientX; sy = ev.clientY; set(); });
    w.addEventListener('pointerup', () => { drag = false; }); }); }
  function bindShare(name) { on('[data-shimg]', 'click', (e, el) => { const svg = el.closest('.card,.shwrap').querySelector('svg'); if (svg) shareSvg(svg, name); }); }

  const kTab = {}, kWall = {}, kSel = {}, kZoom = {}, kPal = {}; let kStripX = 0; const kHist = {}, kEdit = {};
  const KSWAP = (t, toCat) => { const pr = (t.smart.k || {}).pair; if (pr && db.templates[pr] && db.templates[pr].smart.k.cat === toCat) return db.templates[pr]; if ((t.smart.k || {}).grp) return null; const c = kTpls(toCat).find(x => x.name === t.name) || (toCat === 'wall' ? kTpls('wall').find(x => (x.smart.k.nd || 0) === (t.smart.k.nd || 0)) : kTpls('base').find(x => (x.smart.k.nd || 0) === (t.smart.k.nd || 0) && !x.smart.k.drn)); return c; };
  routes.kitchen = function (jobId) {
    if (!jobId || !db.jobs[jobId]) return kChooseProject();
    const j = db.jobs[jobId]; const k = kcfg(j); smartCtx.jobId = jobId; k.openings = k.openings || [];
    const hs = kHist[jobId] || (kHist[jobId] = { last: '', stack: [] }); const curS = JSON.stringify({ items: j.items, kitchen: j.kitchen }); if (hs.last && hs.last !== curS) { hs.stack.push(hs.last); if (hs.stack.length > 30) hs.stack.shift(); } hs.last = curS;
    const tab = kTab[jobId] || 'design'; const L1 = kLayout(j, 1), isL = L1.isL; const wall = isL ? (kWall[jobId] || 1) : 1; const L = kLayout(j, wall); const L2 = isL ? kLayout(j, 2) : null;
    const topLen = L1.top + (L2 ? L2.top : 0), plinth = L1.plinth + (L2 ? L2.plinth : 0);
    const shBtn = '<button class="btn sm ghost noprint" data-shimg>📤 مشاركة كصورة</button>';
    let body = '';
    const wallSeg = isL ? '<div class="seg">' + [1, 2].map(w => '<button class="' + (wall === w ? 'on' : '') + '" data-kw="' + w + '">حيطة ' + w + ' (' + kLayout(j, w).units.length + ')</button>').join('') + '</div>' : '';
    if (tab === 'design') {
      const sel = kSel[jobId] || ''; const pal = kPal[jobId] || 'base';
      let tool = '';
      if (sel[0] === 'u' && j.items[+sel.slice(1)]) {
        const it = j.items[+sel.slice(1)], t = db.templates[it.tplId], v = E.buildVars(t, it.vals), cat = t.smart.k.cat;
        tool = '<div class="ktool"><div class="kth"><div><b>' + esc(it.label || t.name) + '</b><small>' + KCAT[cat] + ' • من الشمال ' + fmt(it.x) + ' سم</small></div><button class="btn sm pri" data-kdone>✔ تمام</button></div>' +
          '<div class="kwr"><button class="ib sm" data-kwd="-5">−5</button><input id="kwv" inputmode="decimal" value="' + fmt(v.W) + '"><button class="ib sm" data-kwd="5">+5</button><span>عرض</span></div>' +
          '<div class="kdims">' + (v.W2 !== undefined ? '<label>الحيطة 2<input data-kv="W2" inputmode="decimal" value="' + fmt(v.W2) + '"></label>' : '') + '<label>الارتفاع<input data-kv="H" inputmode="decimal" value="' + fmt(v.H) + '"></label><label>العمق<input data-kv="D" inputmode="decimal" value="' + fmt(v.D) + '"></label></div>' +
          '<div class="kwr"><button class="ib sm" data-kmv="-5">◀ 5</button><button class="ib sm" data-kmv="-1">◀ 1</button><button class="ib sm" data-kmv="1">1 ▶</button><button class="ib sm" data-kmv="5">5 ▶</button><span>تحريك</span></div>' +
          '<div class="ibtns wrap"><button class="btn sm ghost" data-ked="' + sel.slice(1) + '">✏️ تعديل</button><button class="btn sm ghost" data-kswapt>🔁 تغيير النوع</button><button class="btn sm ghost" data-kucol>🎨 لونها</button>' + (['box', undefined].includes((t.smart.k || {}).shape) ? '<button class="btn sm ghost" data-kdesign>🧩 صمّم شكلها</button>' : '') + (cat !== 'tall' ? '<button class="btn sm ghost" data-kconv>' + (cat === 'base' ? '⬆️ خليها علوي' : '⬇️ خليها سفلي') + '</button>' : '') + (cat === 'base' ? '<button class="btn sm ghost" data-kflag="hob">' + (it.hob ? '✅' : '') + '🔥 بوتاجاز</button><button class="btn sm ghost" data-kflag="sink">' + (it.sink || t.id === 'kb_sink' ? '✅' : '') + '🚰 حوض</button>' : '') + (isL ? '<button class="btn sm ghost" data-kflag="wall">↔️ الحيطة التانية</button>' : '') + '<button class="btn sm ghost" data-kdupx>⧉ تكرار</button><button class="btn sm danger ghost" data-kdelx>🗑️</button></div></div>';
      } else if (sel[0] === 'o' && k.openings[+sel.slice(1)]) {
        const o = k.openings[+sel.slice(1)];
        tool = '<div class="ktool"><div class="kth"><div><b>' + (OPEN_T[o.type] || {}).t + '</b><small>من الشمال ' + fmt(o.x) + ' سم</small></div><button class="btn sm pri" data-kdone>✔ تمام</button></div><div class="fgrid">' + [['w', 'العرض'], ['h', 'الارتفاع'], ['y', 'من الأرض'], ['x', 'من الشمال']].map(f => '<label class="field half"><span>' + f[1] + '</span><input data-ko="' + f[0] + '" inputmode="decimal" value="' + fmt(o[f[0]]) + '"></label>').join('') + '</div><button class="btn sm danger ghost" data-kodel>🗑️ حذف</button></div>';
      } else tool = '';
      const palT = pal === 'open' ? Object.keys(OPEN_T).map(x => '<button class="kcard" data-kaddo="' + x + '"><span class="kth3 kpo" style="background:' + OPEN_T[x].c + '"></span><b>' + OPEN_T[x].t + '</b></button>').join('') : kPalTpls(pal).map(t => '<button class="kcard" data-kaddu="' + t.id + '"><span class="kth3">' + kThumb(t, 90, j) + '</span><b>' + esc(t.name) + '</b><small dir="ltr">' + fmt(E.buildVars(t, {}).W) + (E.buildVars(t, {}).W2 ? '×' + fmt(E.buildVars(t, {}).W2) : '') + '</small></button>').join('') + (['base', 'wall', 'tall'].includes(pal) ? '<button class="kcard" data-kcustom="' + pal + '"><span class="kth3 kpo plus">🧩</span><b>صمّم بنفسك</b></button>' : '');
      body = wallSeg + '<div class="kbar noprint"><button class="ib" data-kundo' + (hs.stack.length ? '' : ' disabled') + ' title="تراجع">↶</button><button class="btn sm ghost" data-kcol>🎨 الألوان</button><button class="btn sm ghost" data-kshowt>' + (k.showCol !== false ? '⬜ بدون ألوان' : '🎨 بالألوان') + '</button><span class="sp"></span><button class="ib" data-kz="-1">−</button><span class="kzv">' + Math.round((kZoom[jobId] || 1) * 100) + '%</span><button class="ib" data-kz="1">+</button></div>' +
        '<div class="kdh" id="kdh"></div><div class="kcanvas" id="kcv">' + kWallSvg(j, wall, Math.min(760, window.innerWidth - 24), true, sel, kZoom[jobId] || 1) + '</div>' +
        '<div class="kdock' + (tool && kEdit[jobId] ? ' ked' : '') + '">' + (tool && kEdit[jobId] ? tool : ('<div class="kdtabs">' + KPTAB.map(c => '<button class="' + (pal === c[0] ? 'on' : '') + '" data-kpt="' + c[0] + '"><i>' + c[2] + '</i>' + c[1] + '<em>' + (c[0] === 'open' ? Object.keys(OPEN_T).length : kPalTpls(c[0]).length) + '</em></button>').join('') + '</div><div class="kstrip" id="kstrip">' + palT + '</div>')) + '</div>';
    } else if (tab === 'units') {
      const grp = c => L.units.filter(u => u.cat === c);
      body = wallSeg + ['base', 'wall', 'tall'].map(c => { const us = grp(c); return '<div class="ksec"><div class="ch"><b>' + KCAT[c] + ' (' + us.length + ')</b></div>' + (us.length ? '<div class="klist">' + us.map(u => '<div class="kunit"><div class="kic">' + kIcon(u.t, 64) + '</div><div class="sx"><b>' + esc(u.it.label || u.t.name) + (u.it.hob ? ' 🔥' : '') + (u.it.sink || u.t.id === 'kb_sink' ? ' 🚰' : '') + '</b><small dir="ltr">' + fmt(u.v.W) + ' × ' + fmt(u.v.H) + ' × ' + fmt(u.v.D) + ' • x=' + fmt(u.x) + '</small></div><div class="kb"><button class="ib sm" data-ked="' + u.i + '">✏️</button></div></div>').join('') + '</div>' : '<div class="empty sm">مفيش</div>') + '</div>'; }).join('');
    } else if (tab === '3d') {
      body = '<div class="kzoom noprint"><button class="btn sm ghost" data-kcol>🎨 الألوان</button><button class="btn sm ghost" data-kshowt>' + (k.showCol !== false ? '⬜ بدون ألوان' : '🎨 بالألوان') + '</button></div><div class="card dwrap k3w">' + kIso(j, 900) + shBtn + '</div>' + kColSummary(j) + '<p class="hint">عرض مجسّم للمطبخ' + (isL ? ' (ركنة L)' : '') + ' بنفس أماكن الوحدات والفتحات.</p>';
    } else {
      const tops = kTops(j); const area = tops.reduce((a, p) => a + p.len * p.depth / 10000, 0);
      body = (tops.length ? '<div class="stats"><div class="stat"><b>' + tops.length + '</b><span>قطعة رخام</span></div><div class="stat"><b>' + fmt(area) + '</b><span>م² رخام</span></div><div class="stat"><b>' + tops.reduce((a, p) => a + p.cuts.length, 0) + '</b><span>فتحات</span></div></div>' +
        tops.map((p, i) => '<div class="card"><div class="ch"><b>قطعة ' + (i + 1) + (isL ? ' — حيطة ' + p.wall : '') + '</b><span dir="ltr">' + fmt(p.len) + ' × ' + fmt(p.depth) + '</span></div>' + kTopSvg(p, 600) + (p.cuts.length ? '<div class="ag">' + p.cuts.map(c => '<div>• فتحة ' + c.t + ' <b dir="ltr">' + fmt(c.w) + '×' + fmt(c.d) + '</b> — مركزها على بعد <b>' + fmt(c.x) + '</b> سم من شمال القطعة</div>').join('') + '</div>' : '') + shBtn + '</div>').join('') : '<div class="empty">ضيف وحدات سفلي الأول</div>') + '<p class="hint">علّم وحدة الحوض 🚰 والبوتاجاز 🔥 من التصميم (دوس على الوحدة).</p>';
    }
    page('صمّم مطبخك', '<div class="khead"><div><b>#' + j.no + ' ' + esc(j.title) + '</b><small>' + fmt(L1.units.length + (L2 ? L2.units.length : 0)) + ' وحدة • رخامة ' + fmt(topLen / 100) + ' م • وزرة ' + fmt(plinth / 100) + ' م</small></div><button class="btn sm ghost" data-kset>⚙️ الإعدادات</button></div>' +
      '<div class="tabs">' + [['design', '✏️ التصميم'], ['3d', '🧊 3D'], ['top', '🪨 الرخامة'], ['units', '📋 القايمة']].map(t => '<button class="tab' + (tab === t[0] ? ' on' : '') + '" data-kt="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>' + body +
      '<div class="row2"><a class="btn dark" href="#/smartrep/' + jobId + '">📊 النتائج والتقطيع</a><a class="btn ghost" href="#/job/' + jobId + '">📋 التسعير والفلوس</a></div>' + (tab === 'design' ? '<div class="row2 noprint"><button class="btn ghost" data-kshw>📤 الواجهة كصورة</button><button class="btn ghost" data-kprint>🖨️ طباعة</button></div>' : tab !== 'units' ? '<button class="btn ghost noprint" data-kprint>🖨️ طباعة</button>' : ''), { back: '/smart' });
    const re = () => routes.kitchen(jobId);
    on('[data-kt]', 'click', (e, el) => { kTab[jobId] = el.dataset.kt; re(); });
    on('[data-kw]', 'click', (e, el) => { kWall[jobId] = +el.dataset.kw; kSel[jobId] = ''; re(); });
    on('[data-kset]', 'click', () => kSettings(j, re));
    on('[data-kz]', 'click', (e, el) => { kZoom[jobId] = Math.max(0.6, Math.min(3, (kZoom[jobId] || 1) + 0.25 * el.dataset.kz)); re(); });
    on('[data-kpt]', 'click', (e, el) => { kPal[jobId] = el.dataset.kpt; kStripX = 0; re(); });
    const ks = $('#kstrip'); if (ks) { ks.scrollLeft = kStripX; ks.onscroll = () => { kStripX = ks.scrollLeft; }; }
    const kto = app().querySelector('.kdtabs button.on'); if (kto) { const tb = kto.parentNode; const r1 = kto.getBoundingClientRect(), r2 = tb.getBoundingClientRect(); if (r1.left < r2.left || r1.right > r2.right) tb.scrollLeft += (r1.left + r1.width / 2) - (r2.left + r2.width / 2); }
    on('[data-kprint]', 'click', () => window.print());
    on('[data-kcol]', 'click', () => kColorSheet(j, -1, re));
    on('[data-kdone]', 'click', () => { kSel[jobId] = ''; kEdit[jobId] = false; re(); });
    on('[data-kundo]', 'click', () => { const h = kHist[jobId]; if (!h || !h.stack.length) return; const prev = h.stack.pop(); const o = JSON.parse(prev); j.items = o.items; j.kitchen = o.kitchen; h.last = prev; kSel[jobId] = ''; save(); re(); toast('↶ رجعت خطوة'); });
    on('[data-kshowt]', 'click', () => { k.showCol = k.showCol === false; save(); re(); });
    on('[data-kshw]', 'click', () => { const svg = kWallSvgEl(j, wall); shareSvg(svg, 'kitchen-' + j.no); });
    bindV3d(); bindShare('kitchen-' + j.no);
    on('[data-ked]', 'click', (e, el) => { const i = +el.dataset.ked; smartUnitForm(j, db.templates[j.items[i].tplId], i, re); });
    // palette: add unit / opening at first free spot
    on('[data-kaddu]', 'click', (e, el) => { const t = db.templates[el.dataset.kaddu]; const it = kNewItem(j, t, wall); if (!kFits(j, wall, t.smart.k.cat, toNum(it.x), toNum(it.vals.W), it)) { toast('⛔ مفيش مكان فاضي يساع «' + t.name + '» على الحيطة دي'); return; } j.items.push(it); kSel[jobId] = 'u' + (j.items.length - 1); save(); re(); toast('✔ اتضافت ' + t.name); });
    on('[data-kaddo]', 'click', (e, el) => { const T = OPEN_T[el.dataset.kaddo]; k.openings.push({ id: uid(), type: el.dataset.kaddo, wall, x: Math.max(0, kWallLen(j, wall) / 2 - T.w / 2), w: T.w, h: T.h, y: T.y }); kSel[jobId] = 'o' + (k.openings.length - 1); kEdit[jobId] = true; save(); re(); });
    on('[data-kcustom]', 'click', (e, el) => kCustomUnit(j, el.dataset.kcustom, wall, re));
    // selected unit tools
    const si = (kSel[jobId] || '')[0] === 'u' ? +(kSel[jobId].slice(1)) : -1; const sit = si >= 0 ? j.items[si] : null;
    if (sit) {
      const st = db.templates[sit.tplId];
      const setW = nw => { nw = Math.max(10, E.round1(nw)); sit.vals.W = nw; save(); re(); };
      on('[data-kwd]', 'click', (e, el) => setW(toNum(E.buildVars(st, sit.vals).W) + toNum(el.dataset.kwd)));
      const wi = $('#kwv'); if (wi) wi.onchange = () => setW(toNum(wi.value));
      on('[data-kv]', 'change', (e, el) => { const n = toNum(el.value); if (n > 0) { sit.vals[el.dataset.kv] = n; save(); re(); } });
      on('[data-kmv]', 'click', (e, el) => { sit.x = Math.max(0, E.round1(toNum(sit.x) + toNum(el.dataset.kmv))); save(); re(); });
      on('[data-kflag]', 'click', (e, el) => { const f = el.dataset.kflag; if (f === 'wall') { sit.wall = (sit.wall || 1) === 1 ? 2 : 1; delete sit.y; kPlace(j, sit, st.smart.k.cat, toNum(E.buildVars(st, sit.vals).W)); kWall[jobId] = sit.wall; } else sit[f] = !sit[f]; save(); re(); });
      on('[data-kdupx]', 'click', () => { const c = JSON.parse(JSON.stringify(sit)); delete c.y; kPlace(j, c, st.smart.k.cat, toNum(E.buildVars(st, sit.vals).W)); j.items.push(c); kSel[jobId] = 'u' + (j.items.length - 1); save(); re(); });
      on('[data-kdelx]', 'click', () => confirmBox('حذف الوحدة؟', () => { j.items.splice(si, 1); kSel[jobId] = ''; kEdit[jobId] = false; save(); re(); }));
      on('[data-kconv]', 'click', () => kConvert(j, si) && re());
      on('[data-kucol]', 'click', () => kColorSheet(j, si, re));
      on('[data-kdesign]', 'click', () => kDesigner(j, st.smart.k.cat, sit.wall || 1, re, si));
      on('[data-kswapt]', 'click', () => { const cat = st.smart.k.cat, gp = st.smart.k.grp; modal('<h3>تغيير نوع الوحدة</h3><div class="kgrid kgm">' + (gp ? kPalTpls(gp).filter(t => t.smart.k.cat === cat) : kPalTpls(cat)).map(t => '<button class="kcard" data-sw="' + t.id + '"><span class="kth3">' + kThumb(t, 100, j) + '</span><b>' + esc(t.name) + '</b></button>').join('') + '</div><div class="mbtns"><button class="btn ghost" data-c>إلغاء</button></div>', w => { w.querySelector('[data-c]').onclick = closeModal; w.querySelectorAll('[data-sw]').forEach(b => { b.onclick = () => { const W0 = E.buildVars(st, sit.vals).W; sit.tplId = b.dataset.sw; sit.vals.W = W0; const nv = E.buildVars(db.templates[b.dataset.sw], {}); if (nv.W2 !== undefined && sit.vals.W2 === undefined) sit.vals.W2 = nv.W2; save(); closeModal(); re(); }; }); }); });
    }
    const oi = (kSel[jobId] || '')[0] === 'o' ? +(kSel[jobId].slice(1)) : -1;
    if (oi >= 0 && k.openings[oi]) {
      on('[data-ko]', 'change', (e, el) => { k.openings[oi][el.dataset.ko] = Math.max(0, toNum(el.value)); save(); re(); });
      on('[data-kodel]', 'click', () => { k.openings.splice(oi, 1); kSel[jobId] = ''; save(); re(); });
    }
    // drag & drop on the canvas
    const svg = app().querySelector('svg.kint'); if (svg) kDrag(j, wall, svg, re);
  };
  function kWallSvgEl(j, wall) { const d = document.createElement('div'); d.innerHTML = kWallSvg(j, wall, 900, false); return d.firstChild; }
  function kNewItem(j, t, wall) {
    const k = kcfg(j); const cat = t.smart.k.cat; const d = { base: [k.baseH, k.baseD], wall: [k.wallH, k.wallD], tall: [k.tallH, k.baseD] }[cat];
    const tv = E.buildVars(t, {}), tk = t.smart.k || {}; const own = t.src === 'user' || tk.shape === 'appl'; const it = { tplId: t.id, vals: { W: tv.W, H: own || tk.h ? tv.H : d[0], D: own || tk.d ? tv.D : (tk.shape === 'filler' ? d[1] - 2 : d[1]) }, qty: 1, label: '', wall: wall || 1 }; (t.inputs || []).forEach(i => { if (i.t && tv[i.k] !== undefined) it.vals[i.k] = tv[i.k]; }); if (tv.W2 !== undefined) it.vals.W2 = tv.W2; kApplyTo(j, it);
    kPlace(j, it, cat, toNum(it.vals.W)); return it;
  }
  function kConvert(j, i) {
    const it = j.items[i], t = db.templates[it.tplId], cat = t.smart.k.cat, to = cat === 'base' ? 'wall' : 'base';
    const nt = KSWAP(t, to); if (!nt) { toast('مفيش وحدة ' + KCAT[to] + ' شبهها'); return false; }
    const k = kcfg(j); const W0 = E.buildVars(t, it.vals).W;
    it.tplId = nt.id; it.vals.W = W0; it.vals.H = to === 'wall' ? k.wallH : k.baseH; it.vals.D = to === 'wall' ? k.wallD : k.baseD; delete it.y; delete it.hob; delete it.sink;
    if (!kFits(j, it.wall || 1, to, toNum(it.x), toNum(W0), it)) { const ly = to === 'wall' ? kLiftY(j, it.wall || 1, toNum(it.x), toNum(W0), it, toNum(it.vals.H)) : null; if (ly !== null && kFits(j, it.wall || 1, to, toNum(it.x), toNum(W0), it, { y: ly })) it.y = ly; else kPlace(j, it, to, toNum(W0)); }
    save(); toast('بقت ' + KCAT[to]); return true;
  }
  // where a dragged unit would land: {cat, x, y, ok}
  function kPlan(j, it, S, dxc, dyc) {
    const k = kcfg(j); const t = db.templates[it.tplId]; let cat = t.smart.k.cat; const uw = toNum(E.buildVars(t, it.vals).W); const w = it.wall || 1;
    const B = kBands(j); const baseTop = B.baseTop, wallBottom = B.wallBottom;
    let y;
    if (cat === 'base' && dyc > 55 && KSWAP(t, 'wall')) { cat = 'wall'; y = wallBottom; }
    else if (cat === 'wall' && S.oy + dyc < baseTop - 10 && KSWAP(t, 'base')) cat = 'base';
    else if (cat === 'wall') y = Math.abs(dyc) > 6 ? Math.round(Math.max(baseTop + 20, S.oy + dyc) / 5) * 5 : S.oy;
    const conv = cat !== t.smart.k.cat; const H = conv ? (cat === 'wall' ? toNum(k.wallH) : toNum(k.baseH)) : toNum(E.buildVars(t, it.vals).H);
    const ext = () => kVExt(j, cat, H, y);
    let nx = S.ox + dxc; const wl = kWallLen(j, w);
    const edges = [0, wl]; kRects(j, w, it).filter(r => vOver(ext(), r)).forEach(r => edges.push(r.x, r.x + r.w));
    let best = null; edges.forEach(ed => { [ed, ed - uw].forEach(c => { if (Math.abs(c - nx) < 6 && (best === null || Math.abs(c - nx) < Math.abs(best - nx))) best = c; }); });
    if (best !== null) nx = best; nx = Math.max(0, Math.min(Math.round(nx * 2) / 2, wl - uw));
    const fits = x => kFits(j, w, cat, x, uw, it, { H, y });
    let ok = fits(nx);
    // a wall unit dropped where something is below it (a fridge, a column, a tall unit…) climbs above it if there is room
    if (!ok && cat === 'wall') { const ly = kLiftY(j, w, nx, uw, it, H, y); if (ly !== null && kFits(j, w, cat, nx, uw, it, { H, y: ly })) { y = ly; ok = true; } }
    if (!ok) { const c = []; edges.forEach(ed => c.push(ed, ed - uw)); const good = c.filter(x => x >= 0 && x + uw <= wl + 0.5 && fits(x)).sort((a, b) => Math.abs(a - nx) - Math.abs(b - nx)); if (good.length && Math.abs(good[0] - nx) < Math.max(uw * 0.6, 30)) { nx = good[0]; ok = true; } }
    return { cat, x: nx, y, ok, uw, conv, H };
  }
  const KHOLD = 450;
  function kDrag(j, wall, svg, re) {
    const s = toNum(svg.dataset.sc), pl = toNum(svg.dataset.pl), fy = toNum(svg.dataset.fy); const k = kcfg(j); let st = null, timer = 0;
    const baseTop = toNum(k.legs) + toNum(k.baseH) + toNum(k.top), wallBottom = baseTop + toNum(k.gapWall);
    const NS = 'http://www.w3.org/2000/svg';
    const hint = $('#kdh');
    svg.addEventListener('contextmenu', e => e.preventDefault());
    svg.addEventListener('touchmove', e => { if (st && st.armed) e.preventDefault(); }, { passive: false });
    const arm = () => {
      if (!st) return; st.armed = true; st.g.classList.add('klift'); try { navigator.vibrate && navigator.vibrate(25); } catch (x) {}
      const r = document.createElementNS(NS, 'rect'); r.setAttribute('class', 'kdt'); r.setAttribute('rx', '3'); svg.insertBefore(r, svg.firstChild.nextSibling); st.tg = r; svg.appendChild(st.g);
      if (hint) { hint.textContent = st.isU ? '✋ حرّكها لمكانها وسيبها' : '✋ حرّك ' + ((OPEN_T[st.obj.type] || {}).t || ''); hint.className = 'kdh on'; }
    };
    const feedback = (dxc, dyc) => {
      if (!st.isU || !st.tg) return; const pn = kPlan(j, st.obj, st, dxc, dyc); const t = db.templates[st.obj.tplId];
      const hcm = pn.H;
      const yb = pn.cat === 'wall' ? toNum(pn.y !== undefined ? pn.y : wallBottom) + hcm : (isAppl(t) ? 0 : toNum(k.legs)) + hcm;
      st.tg.setAttribute('x', pl + pn.x * s); st.tg.setAttribute('y', fy - yb * s); st.tg.setAttribute('width', pn.uw * s); st.tg.setAttribute('height', hcm * s);
      st.tg.setAttribute('class', 'kdt ' + (pn.ok ? 'ok' : 'bad')); st.g.classList.toggle('kbad', !pn.ok);
      if (hint) hint.textContent = pn.ok ? '📍 ' + fmt(pn.x) + ' سم من الشمال' + (pn.conv ? ' — هتبقى ' + KCAT[pn.cat] : '') : '⛔ المكان ده مش فاضي';
    };
    svg.addEventListener('pointerdown', e => {
      if (e.button > 0) return; const g = e.target.closest('[data-u],[data-op]'); if (!g) { st = { none: true, x0: e.clientX, y0: e.clientY }; return; }
      const isU = g.hasAttribute('data-u'); const idx = +(isU ? g.dataset.u : g.dataset.op); const obj = isU ? j.items[idx] : k.openings[idx];
      const m = /translate\(([-\d.]+),([-\d.]+)\)/.exec(g.getAttribute('transform') || '');
      st = { g, isU, idx, obj, x0: e.clientX, y0: e.clientY, ox: toNum(obj.x), oy: isU ? toNum(obj.y !== undefined ? obj.y : wallBottom) : toNum(obj.y), tx: m ? +m[1] : 0, ty: m ? +m[2] : 0, moved: false, mouse: e.pointerType === 'mouse', pid: e.pointerId };
      try { svg.setPointerCapture(e.pointerId); } catch (x) {}
      clearTimeout(timer); if (!st.mouse) timer = setTimeout(arm, KHOLD);
    });
    svg.addEventListener('pointermove', e => {
      if (!st || st.none) return; const dx = e.clientX - st.x0, dy = e.clientY - st.y0;
      if (!st.armed) { if (Math.abs(dx) + Math.abs(dy) > 9) { if (st.mouse) arm(); else { clearTimeout(timer); st = null; return; } } else return; }
      e.preventDefault(); st.moved = true;
      if (st.isU) st.g.setAttribute('transform', 'translate(' + (st.tx + dx) + ',' + (st.ty + dy) + ')'); else st.g.setAttribute('transform', 'translate(' + dx + ',' + dy + ')');
      feedback(dx / s, -dy / s);
    });
    const end = e => {
      clearTimeout(timer); if (!st) return; const S = st; st = null; if (hint) hint.className = 'kdh';
      if (S.none) { if (Math.abs(e.clientX - S.x0) + Math.abs(e.clientY - S.y0) < 8 && kSel[j.id]) { kSel[j.id] = ''; kEdit[j.id] = false; re(); } return; }
      const key = (S.isU ? 'u' : 'o') + S.idx;
      if (!S.armed || !S.moved) { kSel[j.id] = (!S.armed && kSel[j.id] === key && kEdit[j.id]) ? '' : key; kEdit[j.id] = !!kSel[j.id]; re(); return; }
      const dxc = (e.clientX - S.x0) / s, dyc = -(e.clientY - S.y0) / s;
      if (!S.isU) { S.obj.x = Math.max(0, Math.min(kWallLen(j, S.obj.wall || 1) - toNum(S.obj.w), Math.round(S.ox + dxc))); if (S.obj.type === 'window') S.obj.y = Math.max(0, Math.round(S.oy + dyc)); kSel[j.id] = key; save(); re(); return; }
      const it = S.obj; const pn = kPlan(j, it, S, dxc, dyc);
      if (!pn.ok) { toast('مفيش مكان فاضي هنا — رجعت مكانها'); kSel[j.id] = key; re(); return; }
      if (pn.conv) kConvert(j, S.idx);
      it.x = pn.x; if (pn.cat === 'wall' && pn.y !== undefined) it.y = pn.y; kSel[j.id] = key; save(); re();
    };
    svg.addEventListener('pointerup', end);
    svg.addEventListener('pointercancel', () => { clearTimeout(timer); const a = st && st.armed; st = null; if (hint) hint.className = 'kdh'; if (a) re(); });
  }
  // ---------- box designer: the user builds any unit from columns × parts (doors, flap, drawers, glass…) ----------
  const KCELL = [['door', 'درف'], ['flap', 'قلاب'], ['hdoor', 'درفة أفقي'], ['drawer', 'درج'], ['fixed', 'ثابت'], ['slide', 'درفتين جرار'], ['open', 'أرفف مفتوحة'], ['niche', 'فراغ'], ['basket', 'سبت بامبو'], ['oven', 'مكان فرن'], ['mw', 'مكان ميكرويف']];
  const KC_N = { door: 1, fixed: 1, drawer: 1 }, KC_G = { door: 1, flap: 1, hdoor: 1, fixed: 1 };
  function kDesigner(j, cat, wall, done, idx) {
    const k = kcfg(j); const it0 = idx !== undefined ? j.items[idx] : null; const t0 = it0 ? db.templates[it0.tplId] : null;
    const DIM = { base: [60, k.baseH, k.baseD], wall: [60, k.wallH, k.wallD], tall: [60, k.tallH, k.baseD] };
    let ds;
    if (t0) { const v = E.buildVars(t0, it0.vals), kk = t0.smart.k || {}; ds = { name: it0.label || t0.name, cat: kk.cat, W: v.W, H: v.H, D: v.D, gc: it0.gc || kk.gc || '', secs: JSON.parse(JSON.stringify(D.kLay(kk))) }; }
    else { cat = ['base', 'wall', 'tall'].includes(cat) ? cat : 'base'; const d = DIM[cat]; ds = { name: 'وحدة خاصة', cat, W: d[0], H: d[1], D: d[2], gc: '', secs: [{ f: 1, cells: [{ t: cat === 'wall' ? 'flap' : 'door', n: 1, w: 1 }] }] }; }
    ds.secs.forEach(sc => { sc.p = Math.round(sc.f * 100); sc.cells.forEach(c => { if (c.h === 'DRH') c.h = toNum(k.DRH) || 18; if (c.h !== undefined) c.h = toNum(c.h); }); });
    const norm = () => { const tot = ds.secs.reduce((a, sc) => a + Math.max(5, toNum(sc.p) || 0), 0) || 1; ds.secs.forEach(sc => { sc.f = Math.round(Math.max(5, toNum(sc.p) || 0) / tot * 1000) / 1000; }); };
    const build = id => { norm(); const kk = { cat: ds.cat, w: toNum(ds.W), h: toNum(ds.H), d: toNum(ds.D), gc: ds.gc || undefined, secs: ds.secs.map(sc => ({ f: sc.f, cells: sc.cells.map(c => { const o = { t: c.t }; if (KC_N[c.t]) o.n = Math.max(1, toNum(c.n) || 1); if (toNum(c.h) > 0) o.h = toNum(c.h); else o.w = 1; if (c.g && KC_G[c.t]) o.g = true; return o; }) })) };
      if (!kk.secs.some(sc => sc.cells.some(c => c.t !== 'open' && c.t !== 'niche'))) kk.open = true; const u = D.kUnit(id || 'ku_tmp', ds.name || 'وحدة خاصة', kk); if (!kPV()) return u; const b = D.kBoard(u, db.spec.id); b.id = u.id; return b; };
    const valsOf = t => { const fit = { tplId: t.id, vals: { W: toNum(ds.W), H: toNum(ds.H), D: toNum(ds.D) } }; kApplyTo(j, fit); return fit.vals; };
    const preview = () => {
      const t = build(); const vals = valsOf(t), v = E.buildVars(t, vals); const PA = kPaint(); const pal = kUnitPal(j, { gc: ds.gc }, ds.cat, PA, t);
      const s = Math.min(250 / Math.max(1, toNum(ds.W)), 190 / Math.max(1, toNum(ds.H))); const w = toNum(ds.W) * s, h = toNum(ds.H) * s, ox = (270 - w) / 2;
      const g = kFront(t, v, ox, 8, s, { pal });
      const ex = E.expandItem(t, { vals, qty: 1 }, db.materials); const bad = ex.errors.slice(); ex.pieces.forEach(p => { if ((p.len !== undefined && p.len <= 0) || (p.w !== undefined && (p.w <= 0 || p.h <= 0))) bad.push(p.name); });
      return '<svg viewBox="0 0 270 ' + (h + 30) + '" width="100%" style="max-width:300px" direction="ltr"><defs>' + PA.defs() + '</defs>' + g + '<text x="135" y="' + (h + 24) + '" font-size="12" font-weight="800" text-anchor="middle" fill="#334155">' + fmt(ds.W) + ' × ' + fmt(ds.H) + ' × ' + fmt(ds.D) + '</text></svg>' + (bad.length ? '<div class="neg">⚠️ المقاسات دي ضيقة على الشكل ده: ' + esc([...new Set(bad)].slice(0, 3).join('، ')) + '</div>' : '');
    };
    const anyGlass = () => ds.secs.some(sc => sc.cells.some(c => c.g && KC_G[c.t]));
    const render = () => {
      const opt = (arr, v) => arr.map(a => '<option value="' + a[0] + '"' + (String(a[0]) === String(v) ? ' selected' : '') + '>' + a[1] + '</option>').join('');
      const cellRow = (sc, si, c, ci) => '<div class="kdcell"><select data-ct="' + si + '.' + ci + '">' + opt(KCELL, c.t) + '</select>' +
        (KC_N[c.t] ? '<select data-cn="' + si + '.' + ci + '" title="العدد جنب بعض">' + opt([[1, '×1'], [2, '×2'], [3, '×3'], [4, '×4']], c.n || 1) + '</select>' : '') +
        '<input data-ch="' + si + '.' + ci + '" inputmode="decimal" placeholder="تلقائي" value="' + (toNum(c.h) > 0 ? fmt(c.h) : '') + '" title="الارتفاع سم">' +
        (KC_G[c.t] ? '<label class="kdg"><input type="checkbox" data-cg="' + si + '.' + ci + '"' + (c.g ? ' checked' : '') + '>زجاج</label>' : '<span class="kdg"></span>') +
        '<button class="ib sm" data-cup="' + si + '.' + ci + '"' + (ci ? '' : ' disabled') + ' title="لفوق">↑</button><button class="ib sm" data-cdel="' + si + '.' + ci + '"' + (sc.cells.length > 1 ? '' : ' disabled') + ' title="حذف">✕</button></div>';
      const glassList = kColors().filter(c => c.g === 'glass');
      modal('<h3>🧩 ' + (it0 ? 'صمّم شكل الوحدة' : 'صمّم وحدة بنفسك') + '</h3>' +
        '<div class="kdprev">' + preview() + '</div>' +
        '<div class="fgrid"><label class="field"><span>اسم الوحدة</span><input id="kd_name" value="' + esc(ds.name) + '"></label>' +
        '<div class="seg">' + [['base', 'سفلي'], ['wall', 'علوي'], ['tall', 'دولاب']].map(c => '<button class="' + (ds.cat === c[0] ? 'on' : '') + '" data-kdcat="' + c[0] + '">' + c[1] + '</button>').join('') + '</div>' +
        [['W', 'العرض'], ['H', 'الارتفاع'], ['D', 'العمق']].map(f => '<label class="field third"><span>' + f[1] + '</span><input data-kdd="' + f[0] + '" inputmode="decimal" value="' + fmt(ds[f[0]]) + '"></label>').join('') + '</div>' +
        '<p class="hint">الوحدة بتتقسم <b>أعمدة</b> جنب بعض، وكل عمود فيه <b>أجزاء</b> من فوق لتحت. سيب الارتفاع «تلقائي» عشان يتقسم بالتساوي، أو اكتب رقم بالسنتي.</p>' +
        ds.secs.map((sc, si) => '<div class="card kdsec"><div class="kdsh"><b>عمود ' + (si + 1) + '</b>' + (ds.secs.length > 1 ? '<label>العرض %<input data-sp="' + si + '" inputmode="numeric" value="' + Math.round(toNum(sc.p)) + '"></label><button class="ib sm" data-sdel="' + si + '" title="حذف العمود">✕</button>' : '') + '</div>' +
          sc.cells.map((c, ci) => cellRow(sc, si, c, ci)).join('') + '<button class="btn sm ghost" data-cadd="' + si + '">＋ جزء في العمود ده</button></div>').join('') +
        (ds.secs.length < 4 ? '<button class="btn ghost" data-sadd>＋ عمود جديد جنبه</button>' : '') +
        (anyGlass() ? '<div class="card"><div class="ch"><b>🪟 لون الزجاج</b></div><div class="kswg">' + glassList.map(c => '<button class="ksw' + ((ds.gc || 'gl_clear') === c.id ? ' on' : '') + '" data-kdgc="' + c.id + '">' + kSwatch(c, 36) + '<small>' + esc(c.name) + '</small></button>').join('') + '</div></div>' : '') +
        '<div class="mbtns"><button class="btn pri" data-kdsave>' + (it0 ? '✔ حفظ الشكل' : '✔ اعمل الوحدة') + '</button><button class="btn ghost" data-kdx>إلغاء</button></div>', w => {
        const at = x => x.split('.').map(Number); const cell = x => { const [a, b] = at(x); return ds.secs[a].cells[b]; };
        const on2 = (sel, ev, fn) => w.querySelectorAll(sel).forEach(el => el.addEventListener(ev, () => { const m = w.closest('#modal,#modal-x'); if (!m || m.dataset.closing) return; fn(el); render(); }));
        w.querySelector('#kd_name').onchange = e => { ds.name = e.target.value.trim(); };
        on2('[data-kdcat]', 'click', el => { const c = el.dataset.kdcat; if (c === ds.cat) return; const d0 = DIM[ds.cat], d1 = DIM[c]; if (toNum(ds.H) === toNum(d0[1])) ds.H = d1[1]; if (toNum(ds.D) === toNum(d0[2])) ds.D = d1[2]; ds.cat = c; });
        on2('[data-kdd]', 'change', el => { const n = toNum(el.value); if (n > 0) ds[el.dataset.kdd] = n; });
        on2('[data-ct]', 'change', el => { const c = cell(el.dataset.ct); c.t = el.value; if (!KC_G[c.t]) delete c.g; if (c.t === 'drawer' && !c.h) c.h = toNum(k.DRH) || 18; if (c.t === 'oven' && !c.h) c.h = 60; if (c.t === 'mw' && !c.h) c.h = 40; });
        on2('[data-cn]', 'change', el => { cell(el.dataset.cn).n = toNum(el.value); });
        on2('[data-ch]', 'change', el => { const c = cell(el.dataset.ch), n = toNum(el.value); if (n > 0) c.h = n; else delete c.h; });
        on2('[data-cg]', 'change', el => { cell(el.dataset.cg).g = el.checked; });
        on2('[data-cup]', 'click', el => { const [a, b] = at(el.dataset.cup); const cs = ds.secs[a].cells; if (b > 0) [cs[b - 1], cs[b]] = [cs[b], cs[b - 1]]; });
        on2('[data-cdel]', 'click', el => { const [a, b] = at(el.dataset.cdel); if (ds.secs[a].cells.length > 1) ds.secs[a].cells.splice(b, 1); });
        on2('[data-cadd]', 'click', el => { ds.secs[+el.dataset.cadd].cells.push({ t: 'door', n: 1, w: 1 }); });
        on2('[data-sp]', 'change', el => { ds.secs[+el.dataset.sp].p = Math.max(5, toNum(el.value)); });
        on2('[data-sdel]', 'click', el => { ds.secs.splice(+el.dataset.sdel, 1); });
        on2('[data-sadd]', 'click', () => { const p = Math.round(100 / (ds.secs.length + 1)); ds.secs.forEach(sc => { sc.p = Math.round(toNum(sc.p) * (100 - p) / 100); }); ds.secs.push({ p, cells: [{ t: 'door', n: 1, w: 1 }] }); });
        on2('[data-kdgc]', 'click', el => { ds.gc = el.dataset.kdgc === 'gl_clear' ? '' : el.dataset.kdgc; });
        w.querySelector('[data-kdx]').onclick = () => closeModal();
        w.querySelector('[data-kdsave]').onclick = () => {
          ds.name = (w.querySelector('#kd_name').value || '').trim() || 'وحدة خاصة'; const id = 'ku_' + uid(); const t = build(id); t.src = 'user'; t.ind = (db.spec || {}).id; db.templates[id] = t;
          if (it0) { it0.tplId = id; Object.assign(it0.vals, { W: toNum(ds.W), H: toNum(ds.H), D: toNum(ds.D) }); it0.label = ds.name; if (ds.gc) it0.gc = ds.gc; else delete it0.gc; kApplyTo(j, it0); }
          else { const it = kNewItem(j, t, wall); if (ds.gc) it.gc = ds.gc; j.items.push(it); kSel[j.id] = 'u' + (j.items.length - 1); kPal[j.id] = ds.cat; }
          save(); closeModal(); done(); toast(it0 ? 'اتحفظ شكل الوحدة' : 'اتعملت الوحدة واتضافت');
        };
      });
    };
    render();
  }
  function kCustomUnit(j, cat, wall, done) { kDesigner(j, cat, wall, done); }
  function kChooseProject() {
    if (smartCtx.jobId && db.jobs[smartCtx.jobId]) return go('/kitchen/' + smartCtx.jobId);
    const act = Object.values(db.jobs).filter(j => !['done', 'cancel'].includes(j.stage)).sort((a, b) => b.no - a.no).slice(0, 8);
    page('مطبخ جديد', '<section class="shero"><div><b>صمّم المطبخ واستلم التقطيع</b><span>اختار الوحدات، شوفها 2D و3D، وخد القطع والخامات والإكسسوارات</span></div></section><button class="btn pri big" data-knew>➕ مشروع مطبخ جديد</button>' + (act.length ? '<div class="fsep">أو ضيف على مشروع جاري</div>' + act.map(j => '<button class="btn ghost" data-kj="' + j.id + '">#' + j.no + ' ' + esc(j.title) + '</button>').join('') : ''), { back: '/smart' });
    on('[data-kj]', 'click', (e, el) => { smartCtx.jobId = el.dataset.kj; go('/kitchen/' + el.dataset.kj); });
    on('[data-knew]', 'click', () => form('مشروع مطبخ جديد', [{ k: 'title', label: 'اسم المشروع', value: 'مطبخ ' + fdate(today()), req: true }, { k: 'cust', label: 'العميل', type: 'select', options: custSelectOptions() }, { k: 'cname', label: 'اسم العميل الجديد', half: true }, { k: 'cphone', label: 'موبايل', type: 'tel', half: true }], v => {
      let cid = v.cust; if (!cid && v.cname) { cid = uid(); db.customers[cid] = { id: cid, name: v.cname, phone: v.cphone, created: today() }; }
      const id = uid(); db.counters.job = (db.counters.job || 0) + 1;
      db.jobs[id] = { id, no: db.counters.job, title: v.title, customerId: cid || '', date: today(), stage: 'measure', items: [], manual: [], extras: [], payments: [], profitPct: toNum(db.settings.defaultProfit), discount: 0, useRemnants: true, kitchen: Object.assign({}, KDEF) };
      save(); smartCtx.jobId = id; closeModal(); kSettings(db.jobs[id], () => go('/kitchen/' + id), true); return false;
    }, { mount: w2 => { const s = w2.querySelector('#f_cust'); const tog = () => { w2.querySelectorAll('#f_cname,#f_cphone').forEach(x => { x.closest('label').style.display = s.value ? 'none' : ''; }); }; s.onchange = tog; tog(); } }));
  }
  const kSetSt = { step: 0 };
  function kProfSvg(path, sz) { return '<svg viewBox="0 0 120 50" width="' + (sz || 110) + '"><path d="' + path + '" fill="#fff" stroke="#111827" stroke-width="2.2" stroke-linejoin="round"/></svg>'; }
  function kSettings(j, done, first) {
    const k = kcfg(j); const w = JSON.parse(JSON.stringify(k)); kSetSt.step = 0;
    const PV = kPV(); const sheets = Object.values(db.materials).filter(m => m.kind === 'sheet' && (PV ? KBD().re : /^k_/).test(m.id) && m.id !== 'k_glass4');
    const doors = (D.KDOORS || []).filter(d => db.materials[d[0]]);
    const STEPS = PV ? [['psheets', '📐', 'الألواح'], ['pdoors', '🚪', 'الدرف والأدراج'], ['dims', '📏', 'مقاسات الوحدات'], ['room', '🏠', 'الحيطة والرخامة']] : [['struct', '🧱', 'الهيكل والتجميع'], ['doors', '🚪', 'الضلف'], ['sheets', '📐', 'الألواح'], ['dims', '📏', 'مقاسات الوحدات'], ['room', '🏠', 'الحيطة والرخامة']];
    if (PV) { const B = KBD(); w.ppanel = sheets.some(m => m.id === w.ppanel) ? w.ppanel : B.panel; w.pback = sheets.some(m => m.id === w.pback) ? w.pback : B.back; w.pfront = sheets.some(m => m.id === w.pfront) ? w.pfront : B.front; }
    const opt = (key, list) => '<div class="kopts">' + list.map(o => '<button class="kopt' + (String(w[key]) === String(o[0]) ? ' on' : '') + '" data-ko="' + key + '" data-v="' + o[0] + '"><i>' + (String(w[key]) === String(o[0]) ? '✔' : '') + '</i><b>' + o[1] + '</b>' + (o[2] ? '<small>' + o[2] + '</small>' : '') + '</button>').join('') + '</div>';
    const sec = (ico, t, body, hint) => '<div class="ksbox"><div class="ksh"><span>' + ico + '</span><b>' + t + '</b></div>' + body + (hint ? '<p class="hint">' + hint + '</p>' : '') + '</div>';
    const rng = (key, t, min, max, step, unit) => '<div class="ksr"><div class="ksrh"><b>' + t + '</b><span class="kpill"><em id="rv_' + key + '">' + fmt(w[key]) + '</em> ' + unit + '</span></div><input type="range" data-nofocus data-kr="' + key + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + toNum(w[key]) + '"></div>';
    const num = (key, t) => '<label class="field half"><span>' + t + '</span><input data-kn="' + key + '" data-nofocus inputmode="decimal" value="' + fmt(w[key]) + '"></label>';
    const sel = (key, t, list) => '<label class="field"><span>' + t + '</span><select data-ks="' + key + '" data-nofocus>' + list.map(m => '<option value="' + m.id + '"' + (w[key] === m.id ? ' selected' : '') + '>' + esc(m.name) + '</option>').join('') + '</select></label>';
    const body = () => {
      const st = STEPS[kSetSt.step][0];
      if (st === 'psheets') return sec('🎨', 'ألواح الدرف (الوش)', sel('pfront', 'لوح الدرف', sheets), 'الدرفة بتتقص لوح واحد بمقاسها، وعليها شريط حرف من الأربع نواحي. اللون بتختاره من 🎨 الألوان.') +
        sec('🧱', 'ألواح الهيكل والرفوف', sel('ppanel', 'لوح الهيكل', sheets) + '<div class="fgrid">' + num('T', 'تخانة اللوح (سم)') + '</div>') + sec('🔙', 'الضهر', sel('pback', 'لوح الضهر', sheets) + opt('BM', [[1, 'تسقيط', 'جوه الهيكل'], [2, 'لطش', 'على ضهر الوحدة كله'], [3, 'تسقيط خارجي', 'ناقص 4 مم']]));
      if (st === 'pdoors') return sec('📐', 'الدرف', rng('DG', 'الخلوص بين الدرف', 0, 1, 0.1, 'سم') + rng('DRH', 'ارتفاع وش الدرج', 10, 40, 1, 'سم')) +
        sec('✊', 'مقبض بيلت إن', '<label class="ktog"><input type="checkbox" data-kb="HB"' + (toNum(w.HB) ? ' checked' : '') + '><span><b>إضافة مقبض بيلت إن</b><small>بيلغي المقابض وبيخصم من ارتفاع الدرفة، وبيضيف قطاع المقبض للتقطيع</small></span></label>' + (toNum(w.HB) ? rng('HBV', 'خصم البيلت إن من ارتفاع الدرفة', 1, 6, 0.5, 'سم') : '')) +
        sec('🪟', 'الدرف الزجاج', '', 'الدرف الزجاج إطارها من نفس لوح الوش (7 سم) وجواها زجاج — مفيش أي قطاع ألومنيوم.');
      if (st === 'struct') return sec('🧱', 'نوع الهيكل', opt('str', Object.keys(KSTR).map(x => [x, KSTR[x].t]))) +
        sec('🔗', 'تجميع الهيكل', opt('JA', [[90, 'عدل', 'قص 90°'], [45, 'رأس حربة', 'قص 45°']]), 'بيغيّر طول العلب وزاوية القص في التقطيع.') +
        sec('🗂️', 'تجميع الدرفة والدرج', opt('DJ', [[45, 'مشطوف 45', 'زوايا الدرفة 45°'], [90, 'عدل', 'العرضي جوه الرأسي']])) +
        sec('🧩', 'طريقة تركيب الضهر', opt('BM', [[1, 'تسقيط', 'جوه الهيكل'], [2, 'لطش', 'على ضهر الوحدة كله'], [3, 'تسقيط خارجي', 'ناقص 4 مم']]));
      if (st === 'doors') return sec('🚪', 'نوع قطاع الدرفة', doors.length ? '<div class="kprofs">' + doors.map(d => '<button class="kprof' + (w.door === d[0] ? ' on' : '') + '" data-kdoor="' + d[0] + '">' + (w.door === d[0] ? '<i>✔</i>' : '') + kProfSvg(d[4]) + '<b>' + esc(d[1]) + '</b><small>وش ' + fmt(d[2]) + ' سم</small></button>').join('') + '</div>' : '<p class="hint">القطاعات الجديدة هتظهر بعد تحديث الكتالوج.</p>', 'اختيار القطاع بيظبط عرض وش الدرفة لوحده، وتقدر تعدّله تحت.') +
        sec('📐', 'تخصيم الدرف', rng('DG', 'الخلوص بين الدرف', 0, 1, 0.1, 'سم') + rng('DPF', 'وش قطاع الدرفة', 1, 10, 0.5, 'سم') + rng('DPI', 'دخول الحشو في القطاع', 0, 2, 0.1, 'سم') + rng('DRH', 'ارتفاع وش الدرج', 10, 40, 1, 'سم')) +
        sec('✊', 'مقبض بيلت إن', '<label class="ktog"><input type="checkbox" data-kb="HB"' + (toNum(w.HB) ? ' checked' : '') + '><span><b>إضافة مقبض بيلت إن</b><small>بيلغي المقابض وبيخصم من ارتفاع الدرفة، وبيضيف قطاع المقبض للتقطيع</small></span></label>' + (toNum(w.HB) ? rng('HBV', 'خصم البيلت إن من ارتفاع الدرفة', 1, 6, 0.5, 'سم') : ''));
      if (st === 'sheets') return sec('🎨', 'ألواح الدرف (الحشو)', sel('infill', 'لوح الحشو', sheets)) + sec('🧱', 'ألواح الدواخل والهيكل', sel('panel', 'لوح الهيكل', sheets) + '<div class="fgrid">' + num('T', 'تخانة اللوح (سم)') + '</div>') + sec('🔙', 'الضهر', sel('back', 'لوح الضهر', sheets)) + '<p class="hint">لون كل لوح بتختاره من «🎨 الألوان» في صفحة التصميم.</p>';
      if (st === 'dims') return sec('▤', 'السفلي', '<div class="fgrid">' + num('baseH', 'الارتفاع') + num('baseD', 'العمق') + num('legs', 'الرجل / الوزرة') + '</div>') + sec('▭', 'العلوي', '<div class="fgrid">' + num('wallH', 'الارتفاع') + num('wallD', 'العمق') + num('gapWall', 'بعده عن الرخامة') + '</div>') + sec('▯', 'الدولاب', '<div class="fgrid">' + num('tallH', 'الارتفاع') + '</div>');
      return sec('🏠', 'الحيطة', '<div class="fgrid">' + num('wallLen', 'طول الحيطة 1') + num('wallLen2', 'طول الحيطة 2 (0 = حيطة واحدة)') + '</div>', 'لو المطبخ ركنة L اكتب طول الحيطة التانية.') +
        sec('🪨', 'الرخامة', '<div class="fgrid">' + num('top', 'التخانة') + num('over', 'البروز لقدام') + num('slabMax', 'أقصى طول لوح') + num('sinkD', 'عمق فتحة الحوض') + num('hobW', 'عرض فتحة البوتاجاز') + num('hobD', 'عمق فتحة البوتاجاز') + '</div>');
    };
    const apply = () => { Object.keys(w).forEach(x => { if (typeof KDEF[x] === 'number') w[x] = toNum(w[x]); }); Object.assign(k, w); kApplyAll(j); save(); };
    const draw = () => {
      const last = kSetSt.step === STEPS.length - 1;
      modal('<div class="ksetw"><div class="kseth"><span>' + STEPS[kSetSt.step][1] + '</span><b>' + STEPS[kSetSt.step][2] + '</b><small>' + (first ? 'إعدادات المطبخ' : 'تعديل الإعدادات') + ' • ' + (kSetSt.step + 1) + ' من ' + STEPS.length + '</small></div>' +
        '<div class="ksteps">' + STEPS.map((x, i) => '<button class="' + (i === kSetSt.step ? 'on' : '') + '" data-kst="' + i + '">' + x[1] + '<span>' + x[2] + '</span></button>').join('') + '</div><div class="ksetb">' + body() + '</div>' +
        '<div class="ksetf"><button class="btn ghost" data-kskip>' + (last ? 'إلغاء' : 'حفظ وخروج') + '</button><button class="btn pri" data-knext>' + (last ? (first ? 'يلا نصمّم ✔' : 'حفظ ✔') : 'حفظ ومتابعة ←') + '</button></div></div>', m => {
        m.querySelector('.msheet').classList.add('kfull');
        m.querySelectorAll('[data-kst]').forEach(b => b.onclick = () => { kSetSt.step = +b.dataset.kst; draw(); });
        m.querySelectorAll('[data-ko]').forEach(b => b.onclick = () => { w[b.dataset.ko] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; draw(); });
        m.querySelectorAll('[data-kdoor]').forEach(b => b.onclick = () => { const d = doors.find(x => x[0] === b.dataset.kdoor); w.door = d[0]; w.DPF = d[2]; draw(); });
        m.querySelectorAll('[data-kr]').forEach(r => { r.oninput = () => { w[r.dataset.kr] = toNum(r.value); const o = m.querySelector('#rv_' + r.dataset.kr); if (o) o.textContent = fmt(r.value); }; });
        m.querySelectorAll('[data-kn]').forEach(i => { i.onchange = () => { w[i.dataset.kn] = toNum(i.value); }; });
        m.querySelectorAll('[data-ks]').forEach(i => { i.onchange = () => { w[i.dataset.ks] = i.value; }; });
        m.querySelectorAll('[data-kb]').forEach(i => { i.onchange = () => { w[i.dataset.kb] = i.checked ? 1 : 0; draw(); }; });
        m.querySelector('[data-knext]').onclick = () => { if (!last) { kSetSt.step++; draw(); return; } apply(); closeModal(); toast('اتحفظت إعدادات المطبخ'); done(); };
        m.querySelector('[data-kskip]').onclick = () => { if (last) { closeModal(); if (first) done(); return; } apply(); closeModal(); toast('اتحفظت'); done(); };
      });
      const b = document.querySelector('.ksetb'); if (b) b.scrollTop = 0;
    };
    draw();
  }
  function kPick(j, cat, wall) {
    const ts = kTpls(cat);
    modal('<h3>وحدة ' + KCAT[cat] + (kLayout(j).isL ? ' — حيطة ' + (wall || 1) : '') + '</h3><div class="tgrid kg">' + ts.map(t => '<button class="tcard" data-kp="' + t.id + '">' + kIcon(t, 84) + '<span>' + esc(t.name) + '</span></button>').join('') + '</div><div class="mbtns"><button class="btn ghost" data-c>إلغاء</button></div>', w => {
      w.querySelector('[data-c]').onclick = closeModal;
      w.querySelectorAll('[data-kp]').forEach(b => { b.onclick = () => {
        const t = db.templates[b.dataset.kp]; const k = kcfg(j); const d = { base: [k.baseH, k.baseD], wall: [k.wallH, k.wallD], tall: [k.tallH, k.baseD] }[cat];
        const it = { tplId: t.id, vals: { W: E.buildVars(t, {}).W, H: d[0], D: d[1] }, qty: 1, label: '', wall: wall || 1 }; kApplyTo(j, it);
        j.items.push(it); save(); const idx = j.items.length - 1;
        smartUnitForm(j, t, idx, () => routes.kitchen(j.id));
      }; });
    });
  }

  // ----- welcome / onboarding -----
  const onb = { step: 0, name: '', shop: '', phone: '', city: '', spec: '' };
  routes.welcome = function () {
    const C = cfg();
    let h = '';
    if (onb.step === 0) {
      h = '<div class="wel"><div class="wlogo">' + logoSvg(96) + '</div><h1>' + esc(C.welcomeTitle) + '</h1><p>' + esc(C.welcomeText) + '</p>' +
        '<ul class="wfeat"><li>📏 ارفع المقاسات والبرنامج يطلّع القطع</li><li>✂️ أحسن طريقة تقطيع بأقل هالك</li><li>📄 عرض سعر جاهز للعميل</li><li>💰 تابع شغلك وفلوسك وعمالك</li></ul>' +
        '<button class="btn pri big" data-next>يلا نبدأ</button>' +
        '<button class="btn ghost" data-wimp style="margin-top:10px">📂 عندك نسخة احتياطية من قبل؟ رجّعها</button><input type="file" id="wimpf" accept=".json,application/json" hidden>' +
        (NATIVE ? '<button class="btn ghost" data-wmove style="margin-top:10px">📲 كان عندك شغل على النسخة القديمة؟ انقله</button>' : '') + '</div>';
    } else if (onb.step === 1) {
      h = '<div class="wstep"><div class="dots"><i class="on"></i><i></i></div><h2>بياناتك</h2><p class="hint">البيانات دي بتظهر في عروض الأسعار بتاعتك.</p>' +
        [['name', 'اسمك', 'text', 'مثال: محمد أحمد'], ['shop', 'اسم الورشة / المحل', 'text', 'مثال: ورشة الأمانة'], ['phone', 'رقم الموبايل', 'tel', '01xxxxxxxxx'], ['city', 'المحافظة / المدينة', 'text', 'مثال: الجيزة']]
          .map(f => '<label class="field"><span>' + f[1] + (f[0] !== 'city' ? ' *' : '') + '</span><input id="o_' + f[0] + '" type="' + f[2] + '" placeholder="' + f[3] + '" value="' + esc(onb[f[0]]) + '"></label>').join('') +
        '<div class="ferr" id="oerr"></div><div class="row2"><button class="btn pri big" data-next>التالي</button><button class="btn ghost" data-prev>رجوع</button></div></div>';
    } else {
      const specs = cat().specialties.filter(x => x.active !== false);
      h = '<div class="wstep"><div class="dots"><i class="on"></i><i class="on"></i></div><h2>اختار تخصصك</h2><p class="hint">البرنامج هيتجهّز بالقوالب والخامات بتاعة تخصصك.</p>' +
        (specs.length ? '<div class="sgrid">' + specs.map(x => '<button class="scard' + (onb.spec === x.id ? ' on' : '') + '" data-spec="' + esc(x.id) + '" style="--c:' + esc(x.color || '#1d3557') + '"><i>' + esc(x.icon || '🧰') + '</i><b>' + esc(x.name) + '</b>' + (x.desc ? '<small>' + esc(x.desc) + '</small>' : '<small>' + (x.templates || []).length + ' قالب جاهز</small>') + '</button>').join('') + '</div>' : '<div class="empty">مفيش تخصصات متاحة دلوقتي</div>') +
        '<div class="ferr" id="oerr"></div><p class="hint pc">بالضغط على «ابدأ الشغل» انت موافق على <a href="terms.html" target="_blank" rel="noopener">شروط الاستخدام</a> و<a href="privacy.html" target="_blank" rel="noopener">سياسة الخصوصية</a>.</p><div class="row2"><button class="btn pri big" data-done>ابدأ الشغل</button><button class="btn ghost" data-prev>رجوع</button></div></div>';
    }
    app().innerHTML = '<main class="page onbp">' + h + '</main>';
    const grab = () => ['name', 'shop', 'phone', 'city'].forEach(k => { const el = $('#o_' + k); if (el) onb[k] = el.value.trim(); });
    on('[data-prev]', 'click', () => { grab(); onb.step--; routes.welcome(); });
    on('[data-wimp]', 'click', () => $('#wimpf').click());
    on('[data-wmove]', 'click', () => modal('<h3>📲 نقل شغلك من النسخة القديمة</h3><p class="hint">شغلك القديم لسه محفوظ في متصفح Chrome على موبايلك. انقله في 3 خطوات:</p><ol class="hint"><li>دوس «افتح Chrome» تحت — هيفتح الأسطى القديم.</li><li>من الإعدادات اعمل <b>نسخة احتياطية</b> (بتتحفظ في التنزيلات).</li><li>ارجع هنا ودوس «📂 رجّع نسخة احتياطية» واختار الملف.</li></ol><button class="btn pri big" data-oc>افتح Chrome</button><button class="btn ghost" data-c>إلغاء</button>', w => { w.querySelector('[data-c]').onclick = closeModal; w.querySelector('[data-oc]').onclick = () => { closeModal(); window.OstaApp.openExternal('https://nibrix.net/osta/index.html#/settings').catch(() => toast('افتح nibrix.net/osta من Chrome')); }; }));
    { const wf = $('#wimpf'); if (wf) wf.onchange = e => importBackup(e.target.files[0]); }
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
      applySpec(spec, (db.spec || {}).id);
      db.profile = { name: onb.name, shop: onb.shop, phone: onb.phone, city: onb.city, joined: today() };
      const dfs = cfg().defaults || {}; Object.keys(dfs).forEach(k => { if (dfs[k] !== '' && dfs[k] !== undefined && dfs[k] !== null) db.settings[k] = ['currency', 'quoteNote'].includes(k) ? String(dfs[k]) : toNum(dfs[k]); });
      Object.assign(db.settings, { shopName: onb.shop, shopPhone: onb.phone, shopAddress: onb.city });
      save(); lic(); go('/home'); toast('أهلاً بيك يا ' + onb.name.split(' ')[0] + ' 👋');
    });
  };

  // ----- more / settings / license -----
  routes.more = function () {
    const items = [].concat(proGate() || isPro() && PLAY ? [['/pro', '⭐', isPro() ? 'الأسطى برو — مشترك ✅' : 'الأسطى برو']] : [], [['/smart', aiIcon(24), 'الأسطى الذكي'], ['/hisn', hisnIcon(24), 'حصن الأسطى — الأذكار'], ['/crafts', '🧰', multi() ? 'صنايعي (' + crafts().length + ')' : 'صنايعي — أضف صنعة']]); items.push(...[ ['/works', '🖼️', 'أعمالنا'], ['/catalogs', '📚', 'الكتالوجات'], ['/customers', '👥', 'العملاء'], ['/workers', '👷', 'العمال واليومية'], ['/cash', '💰', 'الخزنة'], ['/templates', '🧩', 'قوالب الشغل'], ['/settings', '⚙️', 'الإعدادات والنسخ الاحتياطي'], ['/license', '🔑', 'الترخيص']]);
    if (PLAY) { const ix = items.findIndex(x => x[0] === '/license'); if (ix >= 0) items.splice(ix, 1); }
    for (let i = items.length - 1; i >= 0; i--) { const k = items[i][0].slice(1); if (hid(k)) items.splice(i, 1); }
    if (!hisnOn()) { const ix = items.findIndex(x => x[0] === '/hisn'); if (ix >= 0) items.splice(ix, 1); }
    page('المزيد', '<div class="list">' + items.map(i => '<a class="card crow2" href="#' + i[0] + '"><div><b>' + i[1] + ' ' + i[2] + '</b></div><span>‹</span></a>').join('') + '</div><p class="ver">الأسطى ' + APP_VERSION + ' — Nibrix</p>');
  };
  function lrCard() {
    const have = new Set(Object.values(db.templates || {}).map(lrKey).filter(Boolean)); const r = db.settings.laborRates || {}; const cur = db.settings.currency || 'ج.م';
    const rows = LR_GROUPS.filter(g => have.has(g[0])); if (!rows.length) return '';
    return '<div class="card" id="lrcard"><div class="ch"><b>💵 سعر المصنعية بتاعك</b><small>البرنامج بيحسب الباقي</small></div><div class="fgrid">' +
      rows.map(g => '<label class="field half"><span>' + g[1] + ' <small>(' + cur + ' / ' + g[2] + ')</small></span><input data-lr="' + g[0] + '" inputmode="decimal" placeholder="' + fmt(lrDefault(g[0])) + '" value="' + (toNum(r[g[0]]) > 0 ? fmt(r[g[0]]) : '') + '"></label>').join('') +
      '</div><p class="hint">اكتب سعرك للمتر، والمصنعية بتتحسب لوحدها في كل شغلانة على حسب المقاس. الرقم الباهت هو السعر الافتراضي — سيب الخانة فاضية عشان تشتغل بيه.</p></div>';
  }
  routes.settings = function (sub) {
    setTimeout(() => { if (sub === 'labor') { const c = document.getElementById('lrcard'); if (c) { c.scrollIntoView({ block: 'center' }); c.classList.add('flash'); } } }, 60);
    const S = db.settings; const st = licStatus();
    page('الإعدادات', '<div class="card"><div class="ch"><b>بيانات الورشة</b><small>بتظهر في عرض السعر</small></div><div class="fgrid">' +
      '<label class="field"><span>اسمك</span><input data-pf="name" value="' + esc(db.profile.name) + '"></label>' +
      [['shopName', 'اسم الورشة'], ['shopPhone', 'التليفون'], ['shopAddress', 'العنوان'], ['currency', 'العملة']].map(f => '<label class="field' + (f[0] === 'currency' ? ' half' : '') + '"><span>' + f[1] + '</span><input data-s="' + f[0] + '" value="' + esc(S[f[0]]) + '"></label>').join('') + '</div></div>' +
      '<div class="card"><div class="ch"><b>التقطيع والتسعير</b></div><div class="fgrid">' +
      [['kerfMm', 'سُمك السلاح (مم)'], ['minRemnant', 'أقل باقي يتشال (سم)'], ['wasteAllowPct', 'نسبة هالك للتسعير بالمتر %'], ['defaultProfit', 'نسبة الربح الافتراضية %']].map(f => '<label class="field half"><span>' + f[1] + '</span><input inputmode="decimal" data-s="' + f[0] + '" data-num value="' + esc(S[f[0]]) + '"></label>').join('') +
      '<label class="field"><span>ملاحظة عرض السعر</span><textarea data-s="quoteNote" rows="2">' + esc(S.quoteNote) + '</textarea></label></div></div>' +
      (window.OSTA_HISN && !hid('hisn') ? '<div class="card"><div class="ch"><b>🕌 حصن الأسطى</b><small>أذكار الصباح والمساء</small></div><label class="ktog"><input type="checkbox" data-hison' + (S.hisnOff ? '' : ' checked') + '><span><b>إظهار حصن الأسطى</b><small>كارت الأذكار في الرئيسية وفي «المزيد»</small></span></label></div>' : '') +
      lrCard() +
      '<div class="card"><div class="ch"><b>النسخ الاحتياطي</b><small>البيانات محفوظة على الموبايل ده بس</small></div><p class="hint">اعمل نسخة كل أسبوع وابعتها لنفسك على واتساب أو درايف. لو الموبايل ضاع أو اتمسح، النسخة دي هي اللي هترجّع شغلك.</p><div class="row2"><button class="btn pri" data-exp>⬇️ حفظ نسخة</button><button class="btn ghost" data-imp>⬆️ استرجاع نسخة</button></div><input type="file" accept=".json,application/json" id="impf" hidden>' + (S.lastBackup ? '<small>آخر نسخة: ' + fdate(S.lastBackup) + '</small>' : '') + '</div>' +
      '<div class="card"><div class="ch"><b>🏷️ لوجو الورشة</b><small>بيظهر في عرض السعر والفاتورة</small></div>' + (proOK('brand') ? (S.shopLogo ? '<img class="slogo big" src="' + esc(S.shopLogo) + '" alt="">' : '') + '<div class="row2"><button class="btn ghost" data-logo>📷 ' + (S.shopLogo ? 'غيّر اللوجو' : 'ارفع اللوجو') + '</button>' + (S.shopLogo ? '<button class="btn ghost" data-logodel>🗑️ شيل اللوجو</button>' : '') + '</div><input type="file" accept="image/*" id="logof" hidden>' : '<button class="btn ghost" data-pro="brand">📷 ارفع لوجو ورشتك ' + lockTag + '</button>') + '</div>' +
      '<div class="card"><div class="ch"><b>📊 تصدير وحماية البيانات</b></div>' + (proOK('xls') ? '<button class="btn ghost" data-xls>📊 تصدير إكسل (الشغل • العملاء • المخزن • الخزنة)</button>' : '<button class="btn ghost" data-pro="xls">📊 تصدير إكسل ' + lockTag + '</button>') + (proOK('snap') ? '<div id="snaps"><p class="hint">🛟 النسخ التلقائية: البرنامج بيحفظ نسخة كل يوم ويخلّي آخر 7 أيام.</p></div>' : '<button class="btn ghost" data-pro="snap">🛟 نسخة احتياطية تلقائية كل يوم ' + lockTag + '</button>') + '</div>' +
      '<div class="card"><div class="ch"><b>🧰 صنايعي</b></div><p class="spec1">' + crafts().map(id => { const x = specOf(id) || { name: id }; return esc(x.icon || '') + ' <b>' + esc(x.name) + '</b>' + (id === db.spec.id ? ' ✅' : ''); }).join(' • ') + '</p><a class="btn ghost" href="#/crafts">🧰 إضافة أو تغيير صنعة</a></div>' +
      '<div class="card"><div class="ch"><b>أدوات</b></div><button class="btn ghost" data-restore>🧩 رجّع قوالب وخامات التخصص الأصلية</button><button class="btn danger ghost" data-reset>⚠️ مسح كل البيانات</button></div>' +
      (PLAY ? '<div class="card"><div class="ch"><b>الأسطى برو</b></div><p>' + (isPro() ? '⭐ مشترك في الأسطى برو' : ENT.noads ? '🚫 الإعلانات متشالة' : '📱 النسخة المجانية — كل الشغل الأساسي مجاني') + '</p>' + (proGate() ? '<a class="btn ghost" href="#/pro">⭐ ' + (isPro() ? 'تفاصيل الاشتراك' : 'اعرف الأسطى برو') + '</a>' : '') + '</div>' : '<div class="card"><div class="ch"><b>الترخيص</b></div><p>' + (st.licensed ? (st.life ? '✅ مفعّل مدى الحياة' : '✅ مفعّل حتى ' + st.expDate.toLocaleDateString('ar-EG')) : st.trial ? '⏳ فترة تجربة — باقي ' + st.daysLeft + ' يوم' : '⛔ غير مفعّل') + '</p><a class="btn ghost" href="#/license">🔑 صفحة التفعيل</a></div>') +
      '<div class="card"><div class="ch"><b>🛡️ الخصوصية والأمان</b></div><p class="hint">شغلك وعملاءك وحساباتك محفوظين على موبايلك بس — مش بنرفعهم لأي سيرفر، ومحدش يقدر يشوفهم، ولا حتى Nibrix.</p>' + (hasCrypto() ? '<button class="btn ghost" data-pin>' + (pinInfo() ? '🔒 القفل شغال — تغيير أو شيل الرقم السري' : '🔒 اقفل البرنامج برقم سري') + '</button>' : '') + '<div class="row2"><a class="btn ghost" href="privacy.html" target="_blank" rel="noopener">🔒 سياسة الخصوصية</a><a class="btn ghost" href="terms.html" target="_blank" rel="noopener">📜 شروط الاستخدام</a></div></div>' +
      '<div class="card"><div class="ch"><b>🔄 التحديثات</b><small>نسختك: ' + APP_VERSION + '</small></div>' + (updWaiting ? '<button class="btn pri" data-updnow>⬇️ في تحديث جاهز — حدّث دلوقتي</button>' : '<button class="btn ghost" data-updchk>🔎 دوّر على تحديث</button>') + '</div>' +
      '<p class="ver">الأسطى ' + APP_VERSION + ' — Nibrix | nibrix.net</p>', { back: st.ok ? '/home' : '/license' });
    on('[data-updchk]', 'click', checkUpdate);
    on('[data-updnow]', 'click', () => { updShown = false; offerUpdate(updWaiting, true); });
    on('[data-s]', 'change', (e, el) => { S[el.dataset.s] = el.dataset.num !== undefined ? toNum(el.value) : el.value; save(); toast('اتحفظ'); });
    on('[data-lr]', 'change', (e, el) => { S.laborRates = Object.assign({}, S.laborRates || {}); const n = toNum(el.value); if (n > 0) S.laborRates[el.dataset.lr] = n; else delete S.laborRates[el.dataset.lr]; save(); toast(n > 0 ? 'اتحفظ سعر المصنعية' : 'رجع للسعر الافتراضي'); });
    on('[data-hison]', 'change', (e, el) => { S.hisnOff = !el.checked; save(); toast(el.checked ? 'حصن الأسطى ظاهر' : 'حصن الأسطى اتخفى'); });
    on('[data-exp]', 'click', exportBackup);
    on('[data-pin]', 'click', pinSettings);
    on('[data-xls]', 'click', exportExcel);
    on('[data-logo]', 'click', () => $('#logof').click());
    const lf = $('#logof'); if (lf) lf.onchange = async e => { const f = e.target.files[0]; if (!f) return; try { S.shopLogo = await logoImg(f); save(); toast('اتحفظ اللوجو'); routes.settings(); } catch (x) { toast('مقدرتش أقرا الصورة'); } };
    on('[data-logodel]', 'click', () => { delete S.shopLogo; save(); routes.settings(); });
    if (proOK('snap') && $('#snaps')) IDB.all().then(all => { const ks = Object.keys(all).filter(k => k.indexOf('snap:') === 0).sort().reverse(); const box = $('#snaps'); if (!box || !ks.length) return; box.insertAdjacentHTML('beforeend', '<div class="list">' + ks.map(k => '<button class="card crow2" data-snap="' + k + '"><div><b>🛟 نسخة ' + fdate(k.slice(5)) + '</b></div><span>رجّع</span></button>').join('') + '</div>'); box.querySelectorAll('[data-snap]').forEach(b => { b.onclick = () => confirmBox('ترجّع بياناتك لنسخة ' + fdate(b.dataset.snap.slice(5)) + '؟ أي حاجة اتعملت بعدها هتتمسح.', () => { try { db = JSON.parse(all[b.dataset.snap]); save(); load(); toast('✅ اترجعت النسخة'); go('/home'); } catch (x) { toast('النسخة دي بايظة'); } }, 'رجّع'); }); }).catch(() => {});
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
      modal('<h3>تغيير التخصص</h3><p class="hint">كل حاجة هتتغير للتخصص الجديد: القوالب والخامات والشغل والعملاء والخزنة والعمال. بتاع التخصص الحالي بيتحفظ ويرجعلك لو رجعتله.</p><div class="sgrid">' + specs.map(x => '<button class="scard" data-ns="' + esc(x.id) + '" style="--c:' + esc(x.color || '#1d3557') + '"><i>' + esc(x.icon || '🧰') + '</i><b>' + esc(x.name) + '</b></button>').join('') + '</div><div class="mbtns"><button class="btn ghost" data-c>إلغاء</button></div>', w => {
        w.querySelector('[data-c]').onclick = closeModal;
        w.querySelectorAll('[data-ns]').forEach(b => { b.onclick = () => { const sp = specOf(b.dataset.ns); confirmBox('تحويل البرنامج لتخصص ' + sp.name + '؟', () => { applySpec(sp, db.spec.id); save(); toast('بقيت على تخصص ' + sp.name); go('/home'); }, 'حوّل'); }; });
      });
    });
    on('[data-reset]', 'click', () => confirmBox('هيتمسح كل الشغل والعملاء والمخزن والخزنة من الموبايل ده. اعمل نسخة احتياطية الأول! متأكد؟', () => confirmBox('آخر تأكيد: مسح نهائي؟', () => { db = D.freshDB(null, null); save(); go('/welcome'); }, 'امسح'), 'امسح'));
  };
  function exportBackup() {
    if (!hasCrypto()) return exportBackup2('');
    modal('<h3>⬇️ حفظ نسخة احتياطية</h3><p class="hint">النسخة فيها كل شغلك وأسماء وأرقام عملاءك. لو هتبعتها على واتساب أو درايف، احميها بكلمة سر علشان محدش يفتحها غيرك.</p><label class="field"><span>كلمة سر للنسخة (اختياري)</span><input id="bpw" type="password" autocomplete="new-password"></label><label class="field"><span>اكتبها تاني</span><input id="bpw2" type="password" autocomplete="new-password"></label><p class="hint">⚠️ لو نسيت كلمة السر، النسخة دي مش هتتفتح أبداً.</p><div class="ferr" id="berr"></div><div class="mbtns"><button class="btn pri" data-bs>حفظ</button><button class="btn ghost" data-c>إلغاء</button></div>', w => {
      w.querySelector('[data-c]').onclick = closeModal;
      w.querySelector('[data-bs]').onclick = () => { const a = w.querySelector('#bpw').value, b = w.querySelector('#bpw2').value; if (a !== b) return (w.querySelector('#berr').textContent = 'كلمتين السر مش زي بعض'); if (a && a.length < 4) return (w.querySelector('#berr').textContent = 'كلمة السر قصيرة — 4 حروف على الأقل'); closeModal(); exportBackup2(a); };
    });
  }
  async function exportBackup2(pass) {
    db.settings.lastBackup = today(); save();
    let media = {}; try { if ((db.works || []).length) { media = await IDB.all(); Object.keys(media).forEach(k => { if (k.indexOf('snap:') === 0) delete media[k]; }); } } catch (e) {}
    let data = JSON.stringify({ app: 'osta', version: APP_VERSION, date: new Date().toISOString(), db, media }, null, 0);
    if (pass) { try { data = JSON.stringify(Object.assign(await encText(data, pass), { version: APP_VERSION, date: new Date().toISOString() })); } catch (e) { return toast('مقدرتش أشفّر النسخة'); } }
    const name = 'osta-backup-' + today() + (pass ? '-locked' : '') + '.json';
    const blob = new Blob([data], { type: 'application/json' });
    const file = typeof File !== 'undefined' ? new File([blob], name, { type: 'application/json' }) : null;
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], title: 'نسخة الأسطى' }).catch(() => dl()); } else dl();
    function dl() { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast('اتحفظت في التنزيلات'); }
  }
  function importBackup(f) {
    if (!f) return; const r = new FileReader();
    r.onload = () => {
      let o; try { o = JSON.parse(r.result); } catch (e) { return toast('الملف ده مش نسخة من الأسطى'); }
      if (o && o.app === 'osta' && o.enc) {
        if (!hasCrypto()) return toast('افتح البرنامج من الرابط الأصلي علشان تفتح نسخة متشفّرة');
        return modal('<h3>🔐 نسخة محمية</h3><p class="hint">النسخة دي محمية بكلمة سر.</p><label class="field"><span>كلمة السر</span><input id="ipw" type="password"></label><div class="ferr" id="ierr"></div><div class="mbtns"><button class="btn pri" data-is>فتح</button><button class="btn ghost" data-c>إلغاء</button></div>', w => {
          w.querySelector('[data-c]').onclick = closeModal;
          w.querySelector('[data-is]').onclick = async () => { try { const t = await decText(o, w.querySelector('#ipw').value); closeModal(); importObj(JSON.parse(t)); } catch (e) { w.querySelector('#ierr').textContent = 'كلمة السر غلط'; } };
        });
      }
      importObj(o);
    };
    r.readAsText(f);
  }
  function importObj(o) {
    {
      try { if (!o || o.app !== 'osta' || !o.db || !o.db.materials) throw 0; const T = {}, M = {}; Object.values(o.db.templates || {}).forEach(t => { cleanTpl(t); T[t.id] = t; }); Object.values(o.db.materials || {}).forEach(m => { m.id = SID(m.id); M[m.id] = m; }); o.db.templates = T; o.db.materials = M; confirmBox('استرجاع النسخة بتاريخ ' + String(o.date || '').slice(0, 10) + '؟ البيانات الحالية هتتبدل بيها.', async () => { db = o.db; save(); load(); if (o.media) { for (const k of Object.keys(o.media)) { try { await IDB.put(k, o.media[k]); } catch (e) {} } } toast('اترجعت النسخة'); go('/home'); }, 'استرجاع'); }
      catch (e) { toast('الملف ده مش نسخة من الأسطى'); }
    }
  }
  routes.license = function () {
    if (PLAY) return go('/home');
    const st = licStatus(); const l = st.l;
    let msg = st.clock ? '⚠️ تاريخ الموبايل راجع لورا. ظبط التاريخ والوقت وافتح تاني.' : st.licensed ? (st.life ? '✅ البرنامج مفعّل مدى الحياة' : '✅ مفعّل حتى ' + st.expDate.toLocaleDateString('ar-EG') + ' (باقي ' + st.daysLeft + ' يوم)') : st.expiredKey ? '⛔ الترخيص انتهى. ابعت الكود للتجديد.' : st.trial && st.ok ? '⏳ فترة التجربة المجانية: باقي ' + st.daysLeft + ' يوم' : '⛔ فترة التجربة خلصت. فعّل البرنامج عشان تكمل — بياناتك محفوظة ومش هتضيع.';
    page('تفعيل الأسطى', '<div class="card lic"><div class="licm">' + msg + '</div><div class="dev"><span>كود الجهاز</span><b id="devc">' + esc(l.device) + '</b><button class="btn sm ghost" data-copy>📋 نسخ</button></div>' +
      '<p class="hint">ابعت كود الجهاز لـ Nibrix على واتساب، وهيوصلك مفتاح التفعيل.</p><a class="btn wa" target="_blank" rel="noopener" data-wa href="#">💬 اطلب التفعيل على واتساب</a>' +
      '<label class="field"><span>مفتاح التفعيل</span><textarea id="lkey" class="keyin" rows="3" placeholder="الصق المفتاح هنا زي ما وصلك — أو اضغط رابط التفعيل اللي على واتساب" autocapitalize="characters" spellcheck="false" dir="ltr"></textarea></label><div class="ferr" id="lerr"></div><button class="btn pri big" data-act>🔓 تفعيل</button></div>' +
      (!st.ok ? '<div class="card"><div class="ch"><b>بياناتك في أمان</b></div><p class="hint">تقدر تحفظ نسخة احتياطية من شغلك حتى لو البرنامج مش مفعّل.</p><a class="btn ghost" href="#/settings">⬇️ الإعدادات والنسخ الاحتياطي</a></div>' : ''), st.ok ? { back: '/home' } : {});
    const P = db.profile || {};
    $('[data-wa]').href = 'https://wa.me/' + cfg().whatsapp + '?text=' + encodeURIComponent('عايز أفعّل برنامج الأسطى\nكود الجهاز: ' + l.device + '\nالاسم: ' + (P.name || '') + '\nالورشة: ' + (P.shop || '') + '\nالموبايل: ' + (P.phone || '') + '\nالمحافظة: ' + (P.city || '') + '\nالتخصص: ' + ((db.spec || {}).name || ''));
    on('[data-copy]', 'click', () => { (navigator.clipboard ? navigator.clipboard.writeText(l.device) : Promise.reject()).then(() => toast('اتنسخ'), () => toast(l.device)); });
    on('[data-act]', 'click', async () => {
      const r = await activateKey($('#lkey').value);
      if (!r.ok) { $('#lerr').textContent = r.msg; return; }
      toast(r.kind === 'C' ? '✅ اتفتحت الصنايع الزيادة' : 'تم التفعيل ✅'); go('/home');
    });
  };
  // رابط التفعيل: nibrix.net/osta/#/activate/KEY
  routes.activate = async function (key) {
    if (PLAY) return go('/home');
    page('تفعيل الأسطى', '<div class="card lic"><div class="licm">⏳ بنتأكد من المفتاح…</div></div>', { back: '/home' });
    const r = await activateKey(decodeURIComponent(key || ''));
    if (!r.ok) { page('تفعيل الأسطى', '<div class="card lic"><div class="licm">⛔ ' + esc(r.msg) + '</div><p class="hint">اتأكد إن الرابط ده متبعت للموبايل ده بالظبط (كود الجهاز: <b dir="ltr">' + esc(lic().device) + '</b>).</p><a class="btn pri" href="#/license">🔑 صفحة التفعيل</a></div>', { back: '/home' }); return; }
    enforceCrafts(); toast(r.kind === 'C' ? (r.n >= 99 ? '✅ اتفتحت كل الصنايع' : '✅ اتفتح لك ' + r.n + ' صنعة زيادة') : (r.life ? '✅ اتفعّل مدى الحياة' : '✅ تم التفعيل')); go(r.kind === 'C' ? '/crafts' : '/home');
  };

  // ---------- boot ----------
  function boot() {
    load();
    document.body.insertAdjacentHTML('beforeend', '<nav class="nav"><a href="#/home" data-n="home"><i>🏠</i>الرئيسية</a><a href="#/jobs" data-n="jobs"><i>📋</i>الشغل</a><a href="#/calc" data-n="calc"><i>📐</i>الحاسبة</a><a href="#/stock" data-n="stock"><i>📦</i>المخزن</a><a href="#/more" data-n="more"><i>☰</i>المزيد</a></nav>');
    window.addEventListener('hashchange', render);
    firstRun(); try { enforceCrafts(); } catch (e) {}
    document.addEventListener('click', e => { const ax = e.target.closest && e.target.closest('[data-annx]'); if (ax) { try { localStorage.setItem('osta_ann', ax.dataset.annx); } catch (x) {} const c = ax.closest('.ann'); if (c) c.remove(); return; } const hx = e.target.closest && e.target.closest('[data-phx]'); if (hx) { try { localStorage.setItem('osta_phx', String(Date.now())); } catch (x) {} const c = hx.closest('.phint'); if (c) c.remove(); return; } const el = e.target.closest && e.target.closest('[data-pro]'); if (el) { e.preventDefault(); goPro(el.dataset.pro); } });
    render(); if (pinInfo()) lockScreen();
    setTimeout(() => { refreshEnt(); autoSnap(); }, 1500);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refreshEnt(); });
    if (syncBuiltins()) render();
    fetchCat().then(c => { if (!c) return; try { enforceCrafts(); } catch (e) {} if (syncCatalog()) { db.builtinVer = ''; syncBuiltins(); toast('🔄 اتحدثت قوالب تخصصك'); render(); } else if (!onboarded() && onb.step !== 1) render(); });
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
        // أي نسخة جديدة بتنزل في الخلفية، وبعدين بيظهر للمستخدم «تحديث جديد متوفر» وهو اللي يختار
        swReg = reg;
        reg.addEventListener('updatefound', () => { const nw = reg.installing; nw && nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) offerUpdate(nw); }); });
        if (reg.waiting && navigator.serviceWorker.controller) offerUpdate(reg.waiting);
        const chk = () => reg.update().catch(() => {});
        document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') chk(); });
        setInterval(chk, 30 * 60000);
      }).catch(() => {});
      let reloaded = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
    }
    try { const pv = localStorage.getItem('osta_ver'); if (pv && pv !== APP_VERSION) setTimeout(() => { if (!$('#lockv')) whatsNew(pv); else toast('✅ البرنامج اتحدث لنسخة ' + APP_VERSION); }, 900); localStorage.setItem('osta_ver', APP_VERSION); } catch (e) {}
    const S = db.settings; const last = S.lastBackup ? (Date.now() - new Date(S.lastBackup).getTime()) / 86400000 : 999;
    if (Object.keys(db.jobs).length >= 3 && last > 7 && !sessionStorage.getItem('bk_nag')) { sessionStorage.setItem('bk_nag', 1); setTimeout(() => toast('💾 فاكر النسخة الاحتياطية؟ من الإعدادات'), 1500); }
  }
  function showUpdate(w) {
    const b = document.createElement('button'); b.className = 'upd'; b.textContent = '🔄 في تحديث جديد — اضغط للتحديث';
    b.onclick = () => { w.postMessage('skip'); b.remove(); }; document.body.appendChild(b);
  }
  verifyAll().catch(() => {}).then(boot);
})();
