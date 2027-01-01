'use strict';
/* أوبلاك Oblack - إدارة الكافيهات - نيبركس. المبالغ كلها متخزنة بالقرش كأرقام صحيحة. */
const VERSION = '0.7.2';
const $ = s => document.querySelector(s);
const app = $('#app'), dlg = $('#dlg');
/* net موجودة في نسخة الكاشير بس. نسخة الموبايل الواحد بتشتغل من غيرها وصاحبها معاه كل الصلاحيات. */
let unlocked = false;
const net = window.NET || null, role = () => net ? net.user.role : S && S.settings.lock && !unlocked ? 'cashier' : 'owner', boss = () => role() === 'owner', till = () => boss() || role() === 'cashier';
const uid = () => Date.now().toString(36) + [...crypto.getRandomValues(new Uint8Array(6))].map(x => (x % 36).toString(36)).join('');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = p => (p < 0 ? '\u2066-' : '') + (Math.abs(p) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }) + (p < 0 ? '\u2069' : '') + ' ج';
const latin = s => String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.').trim();
const toPiastres = s => { const v = latin(s); return /^\d{1,7}(\.\d{1,2})?$/.test(v) ? Math.round(parseFloat(v) * 100) : null; };
const toInt = s => { const v = latin(s); return /^\d{1,4}$/.test(v) ? +v : null; };

const SEED = {
  'مشروبات سخنة': ['شاي', 'شاي بلبن', 'شاي أخضر', 'قهوة تركي', 'قهوة فرنساوي', 'نسكافيه', 'كابتشينو', 'سحلب', 'ينسون', 'كركديه سخن'],
  'مشروبات ساقعة': ['مياه', 'حاجة ساقعة', 'عصير ليمون', 'عصير مانجا', 'عصير برتقان', 'عصير فراولة', 'آيس كوفي', 'زبادي']
};
function fresh() {
  const menu = [];
  for (const cat in SEED) for (const name of SEED[cat]) menu.push({ id: uid(), cat, name, price: null });
  return { settings: { name: '', tables: 12, dayStart: 6 }, menu, open: {}, nextNo: 1 };
}

/* ---------- التخزين ---------- */
let db, S, queue = Promise.resolve();
const openDb = () => new Promise((ok, no) => {
  const r = indexedDB.open('nibrix-cafe', 3);
  r.onupgradeneeded = e => {
    if (e.oldVersion < 1) { r.result.createObjectStore('kv'); r.result.createObjectStore('bills', { keyPath: 'id' }).createIndex('day', 'day'); }
    /* نسخة 0.2: سجل لكل يوم فيه الفكة والمصروفات والتقفيل */
    if (e.oldVersion < 2) r.result.createObjectStore('days', { keyPath: 'day' });
    /* نسخة 0.3: الزباين وحركات الآجل */
    if (e.oldVersion < 3) { r.result.createObjectStore('clients', { keyPath: 'id' }); const l = r.result.createObjectStore('ledger', { keyPath: 'id' }); l.createIndex('client', 'client'); l.createIndex('day', 'day'); }
  };
  r.onsuccess = () => { r.result.onversionchange = () => r.result.close(); ok(r.result); }; r.onerror = () => no(r.error);
  r.onblocked = () => { app.innerHTML = '<div class="empty">البرنامج مفتوح في نافذة تانية بنسخة قديمة. اقفلها وهيكمل لوحده.</div>'; };
});
const ask = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const finish = t => new Promise((ok, no) => { t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error); });

/* بيانات يوم كاملة: السجل والفواتير وفكة أول اليوم (لو مش مكتوبة تبقى اللي اتسابت من آخر تقفيل) */
async function readDay(t, day) {
  const st = t.objectStore('days');
  const [d, bills, moves, left] = await Promise.all([ask(st.get(day)), ask(t.objectStore('bills').index('day').getAll(day)), ask(t.objectStore('ledger').index('day').getAll(day)), new Promise((ok, no) => {
    const c = st.openCursor(IDBKeyRange.upperBound(day, true), 'prev');
    c.onsuccess = () => { const x = c.result; !x ? ok(0) : x.value.close ? ok(x.value.close.leave) : x.continue(); }; c.onerror = () => no(c.error);
  })]);
  const rec = d || { day, opening: null, expenses: [], close: null };
  return { rec, bills, pays: moves.filter(m => m.type === 'pay' && !m.void), opening: rec.opening === null ? left : rec.opening };
}
const dayInfo = day => net ? net.day(day) : readDay(db.transaction(['days', 'bills', 'ledger']), day);
const readAll = name => ask(db.transaction(name).objectStore(name).getAll());
const readBill = async id => net ? (await net.api('bill?id=' + id)).bill : ask(db.transaction('bills').objectStore('bills').get(id));
async function readClient(id) {
  if (net) { const x = await net.api('client?id=' + id); return [x.client, x.moves]; }
  const t = db.transaction(['clients', 'ledger']);
  return Promise.all([ask(t.objectStore('clients').get(id)), ask(t.objectStore('ledger').index('client').getAll(id))]);
}
/* كل أيام الفترة في سجل واحد، علشان نفس حسابات اليوم تشتغل عليه */
async function spanInfo(from, to) {
  let x;
  if (net) x = await net.api(`range?from=${from}&to=${to}`);
  else {
    const t = db.transaction(['days', 'bills', 'ledger']), k = IDBKeyRange.bound(from, to);
    const [days, bills, moves] = await Promise.all([ask(t.objectStore('days').getAll(k)), ask(t.objectStore('bills').index('day').getAll(k)), ask(t.objectStore('ledger').index('day').getAll(k))]);
    x = { days, bills, moves };
  }
  return { rec: { day: to, opening: 0, expenses: x.days.flatMap(d => d.expenses), close: null }, bills: x.bills, pays: x.moves.filter(m => m.type === 'pay' && !m.void), opening: 0 };
}
const mustOpen = c => { if (c.rec.close) stop('اليوم ده متقفّل، افتحه تاني من الخزنة الأول'); };

/* كل تعديل بيتم على نسخة ويتحفظ مرة واحدة، فمفيش حالة نص محفوظة */
function commit(change, day, client) {
  const run = queue.then(async () => {
    if (net) { const x = await net.commit(change, day, client); S = x.state; return x.bill; }
    const t = db.transaction(['kv', 'bills', 'days', 'clients', 'ledger'], 'readwrite'), done = finish(t);
    done.catch(() => {});
    const next = await ask(t.objectStore('kv').get('state')), ctx = day ? await readDay(t, day) : {}, was = JSON.stringify(ctx.rec);
    ctx.client = client ? await ask(t.objectStore('clients').get(client)) : null; ctx.out = [];
    let bill;
    try { bill = change(next, ctx); } catch (e) { t.abort(); throw e; }
    t.objectStore('kv').put(next, 'state');
    if (bill && bill.id) t.objectStore('bills').put(bill);
    if (JSON.stringify(ctx.rec) !== was) t.objectStore('days').put(ctx.rec);
    for (const [store, row] of ctx.out) t.objectStore(store).put(row);
    await done;
    S = next;
    return bill;
  });
  queue = run.catch(() => {});
  return run;
}
async function save(change, msg, day, client) {
  try { const r = await commit(change, day, client); await render(); if (msg) toast(msg); return r === undefined ? true : r; }
  catch (e) { toast(e.say || 'الحفظ ما تمش، جرّب تاني'); return false; }
}
const stop = say => { const e = new Error(say); e.say = say; throw e; };

/* ---------- الحساب ---------- */
const sumLines = ls => ls.reduce((a, l) => a + (l.free ? 0 : l.price * l.qty), 0);
const countLines = ls => ls.reduce((a, l) => a + l.qty, 0);
const linesOf = n => S.open[n] ? S.open[n].lines : [];
const dayKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function bizDay(ts = Date.now()) { const d = new Date(ts); if (d.getHours() < S.settings.dayStart) d.setDate(d.getDate() - 1); return dayKey(d); }
const fromKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const dayName = k => k === bizDay() ? 'النهارده' : fromKey(k).toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' });
const clock = ts => new Date(ts).toLocaleTimeString('ar-EG-u-nu-latn', { hour: 'numeric', minute: '2-digit' });
function since(ts) { const m = Math.max(0, Math.floor((Date.now() + (net ? net.skew : 0) - ts) / 60000)); return m < 1 ? 'دلوقتي' : m < 60 ? `${m} دقيقة` : `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} ساعة`; }

function addTo(lines, src, qty, free) {
  const same = lines.find(l => l.itemId === src.itemId && l.name === src.name && l.price === src.price && l.free === free);
  if (same) same.qty += qty;
  else lines.push({ id: uid(), itemId: src.itemId, name: src.name, price: src.price, qty, free, at: Date.now() });
}
function takeFrom(st, n, id, qty) {
  const t = st.open[n], l = t && t.lines.find(x => x.id === id);
  if (!l || l.qty < qty) stop('الطلب اتغيّر، راجع الحساب');
  l.qty -= qty;
  if (!l.qty) t.lines = t.lines.filter(x => x !== l);
  return l;
}
const dropIfEmpty = (st, n) => { if (st.open[n] && !st.open[n].lines.length) delete st.open[n]; };

function closeBill(st, c, now, n, picks, discount, method) {
  mustOpen(c); mustShift(c);
  const t = st.open[n]; if (!t) stop('الترابيزة دي اتقفلت');
  const openedAt = t.openedAt, paid = [];
  for (const [id, q] of picks) if (q > 0) { const l = takeFrom(st, n, id, q); paid.push({ itemId: l.itemId, name: l.name, price: l.price, qty: q, free: l.free }); }
  /* لو اللي فاضل ضيافة بس، تتقفل مع آخر فاتورة */
  if (t.lines.every(l => l.free)) { for (const l of t.lines) paid.push({ itemId: l.itemId, name: l.name, price: l.price, qty: l.qty, free: true }); t.lines = []; }
  if (!paid.length) stop('اختار الأصناف الأول');
  const subtotal = sumLines(paid);
  if (discount > subtotal) stop('الخصم أكبر من الحساب');
  dropIfEmpty(st, n);
  return { id: uid(), no: st.nextNo++, table: n, lines: paid, subtotal, discount, total: subtotal - discount, method, openedAt, closedAt: now, day: c.rec.day, shift: shiftId(c), void: false };
}

/* ---------- الورديات ----------
   الوردية جوه سجل اليوم. كل فاتورة وتحصيل ومصروف بيتكتب عليه رقم الوردية اللي الدرج معاها. */
const shiftsOn = () => net ? S.settings.shifts !== false : S.settings.shifts === true;
const shiftsOf = c => c.rec.shifts || [];
const active = c => shiftsOf(c).find(x => !x.end) || null;
const shiftId = c => { const a = active(c); return a ? a.id : ''; };
const mustShift = c => { if (shiftsOn() && !active(c)) stop('محدش مستلم الدرج. استلمه من صفحة الخزنة الأول'); };
const takenOf = c => shiftsOf(c).reduce((a, x) => a + (x.end ? x.end.taken : 0), 0);
function shiftSum(c, x) {
  const b = c.bills.filter(i => !i.void && i.shift === x.id), sum = (l, f) => l.reduce((a, i) => a + f(i), 0), by = m => sum(b, i => i.method === m ? i.total : 0);
  const cash = by('cash'), got = sum(c.pays, i => i.shift === x.id && i.method === 'cash' ? i.amount : 0), drawer = sum(c.rec.expenses, e => e.drawer && e.shift === x.id ? e.amount : 0);
  return { count: b.length, total: sum(b, i => i.total), cash, transfer: by('transfer'), credit: by('credit'), got, drawer, expected: x.open + cash + got - drawer };
}
/* الفلوس اللي المفروض يستلمها اللي بعده */
const handed = c => { const l = shiftsOf(c).filter(x => x.end).pop(); return l ? l.end.counted - l.end.taken : c.opening; };

function totals(c) {
  const ok = c.bills.filter(b => !b.void), sum = f => ok.reduce((a, b) => a + f(b), 0), items = {};
  let gift = 0;
  ok.forEach(b => b.lines.forEach(l => { items[l.name] = (items[l.name] || 0) + l.qty; if (l.free) gift += l.price * l.qty; }));
  const total = sum(b => b.total), cash = sum(b => b.method === 'cash' ? b.total : 0), ex = c.rec.expenses;
  const transfer = sum(b => b.method === 'transfer' ? b.total : 0), credit = sum(b => b.method === 'credit' ? b.total : 0), got = m => c.pays.reduce((a, x) => a + (x.method === m ? x.amount : 0), 0), gotCash = got('cash'), gotTransfer = got('transfer'), spent = ex.reduce((a, e) => a + e.amount, 0), drawer = ex.reduce((a, e) => a + (e.drawer ? e.amount : 0), 0);
  return { count: ok.length, total, cash, transfer, credit, gotCash, gotTransfer, discount: sum(b => b.discount), gift, items, spent, drawer, taken: takenOf(c), expected: c.opening + cash + gotCash - drawer - takenOf(c) };
}

/* ---------- الآجل ----------
   رصيد الزبون بيتغيّر مع حركته في نفس عملية الحفظ. موجب = عليه، سالب = ليه. */
const METHOD = { cash: 'كاش', transfer: 'تحويل', credit: 'آجل' };
const allClients = async () => (net ? await net.api('clients') : await readAll('clients')).filter(c => !c.gone).sort((a, b) => b.balance - a.balance || a.name.localeCompare(b.name, 'ar'));
const newClient = (name, phone) => ({ id: uid(), name, phone, balance: 0, gone: false, at: Date.now() });
const debtOf = b => ({ id: 'd' + b.id, client: b.client, type: 'debt', amount: b.total, method: 'credit', bill: b.id, no: b.no, table: b.table, day: b.day, at: b.closedAt, void: b.void });
const payOf = (client, amount, method, day, at, shift) => ({ id: uid(), client, type: 'pay', amount, method, day, at, shift, void: false });
const cleanPhone = v => latin(v).replace(/[\s()-]/g, '');
const phoneOk = v => /^(\+?\d{7,15})?$/.test(v);
const waNumber = v => { const d = v.replace(/^\+|^00/, ''); return /^01\d{9}$/.test(d) ? '2' + d : d; };
const owes = b => b > 0 ? `عليه ${money(b)}` : b < 0 ? `ليه ${money(-b)}` : 'خالص';

/* ---------- الشاشات ---------- */
let cat = null, saleDay = null, turn = 0, filter = 'all';
const ico = (n, c = '') => `<svg class="ico ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
/* أيقونة الصنف من اسمه، ولو مش معروف من اسم القسم */
const KINDS = [['shisha', /شيشة|شيشه|معسل|حجر/], ['cake', /كيك|تشيز|وافل|حلو|كنافة|بسبوسة|كرواسون|مولتن|آيس كريم|ايس كريم/], ['food', /ساندوتش|سندوتش|كريب|بيتزا|برجر|بطاطس|فطير|مكرونة|وجبة|فول|طعمية|شاورما|أكل/], ['water', /مياه|مية|ميه|ماء/], ['can', /حاجة ساقعة|بيبسي|كولا|سفن|غازي|سبرايت|فانتا/], ['pot', /تركي|بندق|قهوة سادة|قهوة مظبوط/], ['juice', /عصير|آيس|ايس|موهيتو|سموذي|ليمون|مانجا|برتقان|فراولة|زبادي|ميلك|ساقع/], ['tea', /شاي|ينسون|كركديه|نعناع|قرفة|حلبة|أعشاب/], ['cup', /./]];
const kind = m => { for (const t of [m.name, m.cat]) for (const [k, re] of KINDS) if (k !== 'cup' && re.test(t)) return k; return 'cup'; };
const pageIcon = () => ({ orders: 'orders', cash: 'cash', clients: 'people', sales: 'sales', menu: 'menu', settings: 'settings' }[location.hash.slice(2).split('/')[0]] || '');
const top_ = (title, sub = '', back = '') => `<header class="top">${back ? `<button class="back" data-act="go" data-to="${back}" aria-label="رجوع">${ico('back')}</button>` : pageIcon() ? `<span class="badge">${ico(pageIcon())}</span>` : ''}<h1>${esc(title)}</h1>${sub ? `<span class="sub">${sub}</span>` : ''}</header>`;

async function render() {
  if (net && !net.user) return;
  const my = ++turn, r = location.hash.slice(2).split('/');
  const n = r[0] === 't' ? toInt(r[1] || '') : null;
  document.body.classList.toggle('inTable', !!n);
  document.querySelectorAll('.nav a').forEach(a => { const on = a.dataset.tab === (r[0] || 'home'); a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  const chipX = $('.chips') ? $('.chips').scrollLeft : 0;
  let html;
  navFor(); if (!net) { if (!boss() && ['sales', 'menu', 'settings'].includes(r[0])) r[0] = ''; }
  if (net) { if (role() === 'bar') r[0] = 'orders'; else if (!till() && !['t', 'orders'].includes(r[0]) || !boss() && ['sales', 'menu'].includes(r[0])) r[0] = ''; }
  if (n && role() !== 'bar' && n <= S.settings.tables) html = tableView(n, r[2] === 'bill');
  else if (r[0] === 'sales') html = await salesView();
  else if (r[0] === 'cash') html = await cashView();
  else if (r[0] === 'clients') html = r[1] ? await clientView(r[1]) : await clientsView();
  else if (r[0] === 'menu') html = menuView();
  else if (r[0] === 'settings') html = boss() ? await settingsView() : await homeView();
  else if (net && r[0] === 'orders') html = ordersView();
  else { document.body.classList.remove('inTable'); html = await homeView(); }
  if (my !== turn) return;
  app.innerHTML = html;
  if ($('.chips')) $('.chips').scrollLeft = chipX;
}

const glyph = n => `<svg viewBox="0 0 64 64" class="glyph" aria-hidden="true"><circle class="chairs" cx="32" cy="32" r="27.5"/><circle class="face" cx="32" cy="32" r="20"/><text x="32" y="38.500">${n}</text></svg>`;
/* شكلين للصفحة: صور الترابيزات، أو مضغوط للمكان الكبير. الاختيار محفوظ على كل جهاز لوحده */
let pics = true; try { pics = localStorage.getItem('oblack-view') !== 'mini'; } catch { }
const shortSince = ts => { const m = Math.max(0, Math.floor((Date.now() + (net ? net.skew : 0) - ts) / 60000)); return m < 1 ? 'دلوقتي' : m < 60 ? `${m} د` : `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} س`; };
function picture(i) {
  const t = S.open[i];
  if (!t) return `<a class="pic" href="#/t/${i}" aria-label="ترابيزة ${i} فاضية"><span class="no">${i}</span><span class="chipy">فاضية</span></a>`;
  const sum = sumLines(t.lines), live = liveOf(i), more = t.lines.length - 2;
  return `<a class="pic on ${live}" href="#/t/${i}" aria-label="ترابيزة ${i}، عليها ${money(sum)}${live ? '، ' + LIVE[live] : ''}"><span class="no">${i}</span><span class="chipy">${live ? LIVE[live] : 'مشغولة'}</span>
    <span class="side"><b>${money(sum)}</b><span class="ago">${ico('clock')}${shortSince(t.openedAt)}</span><span class="has2">${t.lines.slice(0, more > 0 ? 1 : 2).map(l => `<span>${l.qty} ${esc(l.name)}</span>`).join('')}${more > 0 ? `<span>+ ${more + 1} كمان</span>` : ''}</span></span></a>`;
}
/* حالة الترابيزة من آخر طلب ليها */
const LIVE = { new: 'طلب جديد', prep: 'بيتجهّز', ready: 'الطلب جاهز' };
function liveOf(n) {
  if (!net) return '';
  const o = net.orders.filter(x => x.table === n && !x.cancel), has = s => o.some(x => x.status === s);
  return has('new') ? 'new' : has('prep') ? 'prep' : o.some(x => x.status === 'ready' && Date.now() + net.skew - (x.readyAt || 0) < 6e5) ? 'ready' : '';
}
/* أقسام المكان: كل قسم ليه عدد ترابيزات، والترقيم مكمّل على بعضه */
function areasNow() { const a = S.settings.areas; if (!a || !a.length) return [['', 1, S.settings.tables]]; let at = 1; return a.map(x => { const s = at; at += x.count; return [x.name, s, x.count]; }); }
async function homeView() {
  const c = till() ? await dayInfo(bizDay()) : null, T = boss() ? totals(c) : null, all = S.settings.tables, holder = c && active(c);
  let busy = 0, due = 0, body = '';
  const card = i => {
    if (pics) return picture(i);
    const t = S.open[i], sum = t ? sumLines(t.lines) : 0, live = t ? liveOf(i) : '';
    if (!t) return `<a class="tbl" href="#/t/${i}" aria-label="ترابيزة ${i} فاضية">${glyph(i)}<span class="what"><span class="idle">فاضية</span></span></a>`;
    return `<a class="tbl busy ${live}" href="#/t/${i}" aria-label="ترابيزة ${i}، عليها ${money(sum)}${live ? '، ' + LIVE[live] : ''}">${glyph(i)}<span class="what"><b>${money(sum)}</b><span class="idle">${since(t.openedAt)}</span></span><span class="list">${esc(t.lines.map(l => `${l.qty} ${l.name}`).join('، '))}</span>${live ? `<span class="live">${LIVE[live]}</span>` : ''}</a>`;
  };
  for (let i = 1; i <= all; i++) if (S.open[i]) { busy++; due += sumLines(S.open[i].lines); }
  for (const [name, from, count] of areasNow()) {
    let cells = '', used = 0;
    for (let i = from; i < from + count; i++) { const t = S.open[i]; if (t) used++; if (filter === 'busy' && !t || filter === 'free' && t) continue; cells += card(i); }
    if (cells) body += `${name ? `<div class="area"><h2>${esc(name)}</h2><span>${used} من ${count} مشغولة</span></div>` : ''}<div class="tables ${pics ? 'pics' : ''}">${cells}</div>`;
  }
  const tabs = [['all', 'الكل', all], ['busy', 'مشغولة', busy], ['free', 'فاضية', all - busy]];
  return `<header class="hero"><img class="leaf" src="img/leaf.webp" alt=""><div class="row"><div class="who"><img src="img/cup.webp" alt="" width="52" height="54"><div><h1>${esc(S.settings.name || 'Oblack')}</h1><p>${ico('cal')}<span>${fromKey(bizDay()).toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' })}${net ? '، ' + esc(net.user.name) : ''}</span></p></div></div><div class="tools2"><button class="back" data-act="look" aria-label="${pics ? 'عرض مضغوط' : 'عرض بالصور'}">${ico(pics ? 'grid' : 'image')}</button>${boss() ? `${!net && S.settings.lock ? `<button class="back" data-act="lockNow" aria-label="اقفل صلاحيات صاحب المكان">${ico('unlock')}</button>` : ''}<button class="back" data-act="go" data-to="#/settings" aria-label="الإعدادات">${ico('settings')}</button>` : net ? '<button class="mini" data-act="logout">خروج</button>' : `<button class="back" data-act="unlock" aria-label="دخول صاحب المكان">${ico('lock')}</button>`}</div></div></header><main class="floor">
    ${net ? licenseNote() : ''}
    ${boss() && S.menu.length && S.menu.every(m => m.price === null) ? `<div class="card stack"><h2>ابدأ بأسعارك</h2><p>المنيو جاهز بأشهر المشروبات من غير أسعار. ${net ? 'حط سعر كل صنف علشان الويتر يقدر يطلبه.' : 'حط السعر من صفحة المنيو، أو أول ما تنزّل الصنف على ترابيزة.'}</p><button class="btn" data-act="go" data-to="#/menu">افتح المنيو</button></div>` : ''}
    ${till() ? `<div class="stats">${T ? `<div class="s1">${ico('up')}<span>مبيعات النهارده</span><b>${money(T.total)}</b></div>` : ''}<div class="s2"><img src="img/chair.webp" alt=""><span>الترابيزات المشغولة</span><b><em>${busy}</em> من ${all}</b></div><div class="s3"><img src="img/coins.webp" alt=""><span>لسه على الترابيزات</span><b>${money(due)}</b></div>${shiftsOn() ? `<div class="s4"><span>الدرج مع</span>${holder ? `<b>${esc(holder.by)}</b>` : c.rec.close ? '<b>اليوم متقفّل</b>' : '<button class="mini" data-act="go" data-to="#/cash">استلم الدرج</button>'}</div>` : ''}</div>` : ''}
    <div class="tabs">${tabs.map(([k, l, c]) => `<button data-act="filter" data-f="${k}" aria-pressed="${filter === k}">${l} <b>${c}</b></button>`).join('')}</div>
    ${body || `<div class="empty">${filter === 'busy' ? 'مفيش ترابيزات مشغولة دلوقتي' : 'كل الترابيزات مشغولة'}</div>`}</main>`;
}

/* ---------- نسخة الكاشير: الطلبات والفريق والترخيص ---------- */
const NAV = { owner: ['home', 'orders', 'cash', 'clients', 'sales', 'menu'], cashier: ['home', 'orders', 'cash', 'clients'], waiter: ['home', 'orders'], bar: [] };
function navFor() {
  const show = NAV[role()].filter(x => net || x !== 'orders'), n = net ? net.waiting().length : 0;
  document.querySelectorAll('.nav a').forEach(a => { a.hidden = !show.includes(a.dataset.tab); });
  const o = $('.nav [data-tab=orders]'); o.dataset.n = n || '';
  document.body.classList.toggle('noNav', !show.length);
}
function licenseNote() {
  const l = net.license; if (!l || !till()) return '';
  const t = l.state === 'trial' ? `فترة التجربة: فاضل ${l.left} يوم.` : l.state === 'expired' ? 'المدة خلصت. الطلبات الجديدة واقفة لحد التفعيل، وباقي البرنامج شغال.' : l.state === 'clock' ? 'تاريخ الكمبيوتر راجع لورا. ظبط التاريخ علشان الطلبات تشتغل.' : l.state === 'update' ? 'النسخة دي أحدث من فترة التحديثات اللي معاك. محتاجة تفعيل تحديث.' : l.kind === 'year' && l.left <= 14 ? `الاشتراك فاضله ${l.left} يوم.` : '';
  return t ? `<p class="note ${l.open ? 'calm' : ''}">${t}${boss() ? ' <button class="link" data-act="go" data-to="#/settings">التفعيل</button>' : ''}</p>` : '';
}
const STEP = { new: 'جديد', prep: 'بيتجهّز', ready: 'جاهز' };
function ordersView() {
  const mine = role() === 'waiter', list = net.orders.filter(o => !mine || o.byId === net.user.id), live = list.filter(o => o.status !== 'ready'), done = list.filter(o => o.status === 'ready').reverse().slice(0, 12);
  const box = o => `<article class="ticket ${o.status} ${o.cancel ? 'cancel' : ''}"><div class="row"><h2>${o.cancel ? 'اتلغى من ' : ''}ترابيزة ${o.table}</h2><span class="tag">${o.cancel ? 'إلغاء' : STEP[o.status]}</span></div><p class="soft">${esc(o.by)}، ${since(o.at)}</p>
    <ul>${o.lines.map(l => `<li><b>${l.qty}</b><span>${esc(l.name)}${l.note ? `<small>${esc(l.note)}</small>` : ''}</span></li>`).join('')}</ul>
    ${mine || o.status === 'ready' ? '' : `<div class="${o.cancel ? '' : 'duo'}">${o.cancel ? `<button class="btn alt" data-act="step" data-id="${o.id}" data-to="ready">تمام، عرفت</button>` : o.status === 'new' ? `<button class="btn" data-act="step" data-id="${o.id}" data-to="prep">استلمت</button>` : `<button class="btn" data-act="step" data-id="${o.id}" data-to="ready">جاهز</button>`}${o.cancel ? '' : `<button class="btn alt" data-act="printOrder" data-id="${o.id}">اطبع</button>`}</div>`}</article>`;
  return `<header class="top"><span class="badge">${ico('orders')}</span><h1>${mine ? 'طلباتي' : 'الطلبات'}</h1><span class="sub">${live.length ? `شغالين على ${live.length}` : ''}</span>${role() === 'bar' ? '<button class="mini" data-act="logout">خروج</button>' : ''}</header><main>
    ${live.length ? `<div class="tickets">${live.map(box).join('')}</div>` : `<div class="empty">${ico('bell', 'xl')}<br>مفيش طلبات مستنية</div>`}
    ${done.length ? `<h2 class="sect">اللي جهز</h2><div class="tickets">${done.map(box).join('')}</div>` : ''}</main>`;
}
/* الطلب بيتجمع هنا لحد ما يتبعت، وبيفضل محفوظ لو الصفحة اتقفلت بالغلط */
let draft = {}; try { draft = JSON.parse(sessionStorage.getItem('draft')) || {}; } catch { }
const draftOf = n => draft[n] || {};
function setDraft(n, id, by) {
  const d = draft[n] = draftOf(n), x = d[id] || { qty: 0, note: '' }; x.qty = Math.min(99, x.qty + by);
  if (x.qty > 0) d[id] = x; else delete d[id];
  if (!Object.keys(d).length) delete draft[n];
  keepDraft();
}
const keepDraft = () => { try { sessionStorage.setItem('draft', JSON.stringify(draft)); } catch { } };
function sendBox() {
  const n = cur(), d = draftOf(n);
  show(`<form class="stack" data-form="send" data-table="${n}" data-key="${uid()}"><h2>طلب ترابيزة ${n}</h2><ul class="lines">${Object.entries(d).map(([id, x]) => { const m = S.menu.find(i => i.id === id); return m ? `<li><div class="row"><b>${x.qty} × ${esc(m.name)}</b><span>${money(m.price * x.qty)}</span></div><input name="n_${id}" maxlength="60" placeholder="ملاحظة: سكر زيادة، من غير نعناع" aria-label="ملاحظة على ${esc(m.name)}" value="${esc(x.note)}"></li>` : ''; }).join('')}</ul>
    <div class="duo"><button class="btn">ابعت الطلب</button>${cancelBtn}</div></form>`);
}
const receipt = (title, lines, rows, foot = '') => `<h1>${esc(S.settings.name || 'Oblack')}</h1><p>${title}</p><hr><table>${lines.map(l => `<tr><td>${esc(l.name)}${l.note ? `<br><small>${esc(l.note)}</small>` : ''}</td><td>${l.qty}</td>${l.price === undefined ? '' : `<td>${l.free ? 'ضيافة' : money(l.price * l.qty)}</td>`}</tr>`).join('')}</table>${rows.length ? '<hr>' : ''}<table>${rows.map(([k, v]) => `<tr><th>${k}</th><th>${v}</th></tr>`).join('')}</table><p>${foot}</p>`;
function printOut(html, kind = '') { let p = $('#print'); if (!p) { p = document.createElement('div'); p.id = 'print'; document.body.append(p); } p.className = kind; p.innerHTML = html; setTimeout(() => print(), 60); }
const stampOf = at => new Date(at).toLocaleString('ar-EG-u-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
const printBill = b => printOut(receipt(`فاتورة ${b.no}، ترابيزة ${b.table}<br>${stampOf(b.closedAt)}`, b.lines, [...(b.discount ? [['خصم', money(b.discount)]] : []), ['الإجمالي', money(b.total)], ['الدفع', METHOD[b.method]]], 'شكرًا لزيارتكم'));

const DAYSTATE = l => l.state === 'trial' ? `تجربة، فاضل ${l.left} يوم` : l.state === 'ok' ? l.kind === 'life' ? 'مشتري البرنامج' : `اشتراك سنوي لحد ${fromKey(l.until).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' })}` : 'محتاج تفعيل';
let urlAt = 0;
/* ---------- رقم صاحب المكان في نسخة الموبايل الواحد ---------- */
const lockCard = () => `<div class="card stack"><h2>رقم صاحب المكان</h2><p class="soft">بيقفل المبيعات والأسعار وإلغاء الفواتير والإعدادات عن أي حد تاني ماسك التليفون. الطلبات والدفع بيفضلوا شغالين.</p>${S.settings.lock ? '<div class="duo"><button class="btn" data-act="lockNow">اقفل دلوقتي</button><button class="btn alt" data-act="setLock">غيّر الرقم</button></div><button class="btn bad" data-act="dropLock">الغي الرقم</button>' : '<button class="btn" data-act="setLock">اعمل رقم سري</button>'}</div>`;
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function pinHash(pin, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 250000 }, k, 256));
}
const weakPin = p => /^(\d)\1+$/.test(p) || '01234567890'.includes(p) || '09876543210'.includes(p);
/* المحاولات الغلط محفوظة على الجهاز، فقفل البرنامج وفتحه ما بيصفّرهاش */
const tries = { get() { try { return JSON.parse(localStorage.getItem('oblack-tries')) || { n: 0, at: 0 }; } catch { return { n: 0, at: 0 }; } }, set(x) { try { localStorage.setItem('oblack-tries', JSON.stringify(x)); } catch { } } };
let idleT; const arm = () => { clearTimeout(idleT); if (net ? net.user && net.user.role === 'owner' : S && S.settings.lock && unlocked) idleT = setTimeout(() => net ? ACT.logout() : ACT.lockNow(), (net ? 20 : 5) * 60000); };
['pointerdown', 'keydown'].forEach(e => document.addEventListener(e, () => arm(), { passive: true }));
const logCard = async () => { const l = await net.api('log'); show(`<h2>سجل الأمان</h2><p class="soft">كل دخول وتعديل وإلغاء، باسم اللي عمله.</p><div>${l.map(x => `<div class="row kv"><span>${esc(x.note)}<br><span class="soft">${esc(x.by || 'البرنامج')}، ${stampOf(x.at)}</span></span></div>`).join('') || '<div class="empty">لسه مفيش حاجة</div>'}</div><br>${cancelBtn}`); };
async function netSettings() {
  const t = await net.api('team'), l = t.license;
  return `<div class="card"><div class="row"><h2>الفريق</h2><button class="mini" data-act="member">ضيف شخص</button></div>${t.users.map(u => `<button class="edit" data-act="member" data-id="${u.id}" data-name="${esc(u.name)}" data-role="${u.role}"><span>${esc(u.name)}</span><span class="soft">${ROLE[u.role]}</span></button>`).join('')}</div>
    <div class="card stack"><h2>وصّل موبايل</h2>${t.urls.length ? `<p>الموبايل لازم يكون على نفس الواي فاي بتاع الكاشير. افتح الكاميرا على الكود.</p><div class="qr">${qrSvg(t.links[urlAt % t.urls.length])}<p>أو اكتب العنوان ده في المتصفح، وبعده كود التوصيل:</p><bdi dir="ltr">${t.urls[urlAt % t.urls.length]}</bdi><b class="code pairNo" dir="ltr">${t.pair}</b><span class="soft">الكود بيتغيّر كل ربع ساعة، وكلام الموبايل مع الكاشير متشفّر.</span></div>${t.urls.length > 1 ? '<button class="btn alt" data-act="nextUrl">ما فتحش؟ جرّب عنوان تاني</button>' : ''}` : '<p class="note">الكمبيوتر مش متوصل بشبكة. وصّله بالواي فاي وارجع هنا.</p>'}
    <p class="soft">الأجهزة المتوصلة: ${t.devices.length} من ${l.phones}</p>${t.devices.map(d => `<div class="row kv"><span>${esc(d.name)}<br><span class="soft">آخر دخول ${stampOf(d.at)}</span></span><button class="mini" data-act="undevice" data-id="${d.id}">شيل الجهاز</button></div>`).join('')}</div>
    <div class="card stack"><h2>الأمان</h2><p class="soft">الأحسن شبكة واي فاي للشغل لوحدها، وشبكة تانية للزباين.</p><button class="btn alt" data-act="log">افتح سجل الأمان</button></div>
    <div class="card stack"><h2>التفعيل</h2><div class="row"><span>الحالة</span><b>${DAYSTATE(l)}</b></div><div class="row"><span>كود الجهاز</span><b dir="ltr" class="code">${l.device}</b></div><button class="btn alt" data-act="copyCode" data-v="${l.device}">انسخ كود الجهاز</button>
      <form class="stack" data-form="license"><label>مفتاح التفعيل<textarea name="key" rows="3" dir="ltr" required></textarea></label><button class="btn">فعّل</button></form></div>`;
}
function memberBox(d) {
  const own = d.role === 'owner';
  show(`<form class="stack" data-form="member" data-id="${d.id || ''}"><h2>${d.id ? 'تعديل بيانات' : 'شخص جديد'}</h2><label>الاسم<input name="name" maxlength="30" required value="${esc(d.name || '')}"></label>
    ${own ? '' : `<label>شغلته<select name="role">${['waiter', 'bar', 'cashier'].map(r => `<option value="${r}" ${r === d.role ? 'selected' : ''}>${ROLE[r]}</option>`).join('')}</select></label>`}
    <label>${d.id ? 'رقم سري جديد (سيبه فاضي لو مش هتغيّره)' : 'رقم سري (من 4 لـ 8 أرقام، مش ورا بعضه)'}<input name="pin" type="password" inputmode="numeric" autocomplete="new-password" maxlength="8" ${d.id ? '' : 'required'}></label>
    <div class="duo"><button class="btn">احفظ</button>${cancelBtn}</div>${d.id && !own ? `<button type="button" class="btn bad" data-act="delMember" data-id="${d.id}">امسح الشخص</button>` : ''}</form>`);
}

function tableView(n, bill) {
  const lines = linesOf(n), total = sumLines(lines), cats = [...new Set(S.menu.map(m => m.cat))];
  if (!cats.includes(cat)) cat = cats[0];
  const cnt = {}, mineD = net ? draftOf(n) : null, fresh = net ? Object.values(mineD).reduce((a, x) => a + x.qty, 0) : 0;
  if (net) for (const id in mineD) cnt[id] = mineD[id].qty; else lines.forEach(l => cnt[l.itemId] = (cnt[l.itemId] || 0) + l.qty);
  const pick = S.menu.length ? `<div class="chips">${cats.map(c => `<button class="chip ${c === cat ? 'on' : ''}" data-act="cat" data-cat="${esc(c)}" aria-pressed="${c === cat}">${esc(c)}</button>`).join('')}</div>
    <div class="items">${S.menu.filter(m => m.cat === cat).map(m => `<div class="item ${cnt[m.id] ? 'has' : ''} ${m.off ? 'off' : ''}"><button class="add" data-act="add" data-id="${m.id}" aria-label="نزّل ${esc(m.name)}">${ico(kind(m), 'art')}<span>${esc(m.name)}</span><small class="${m.price === null ? 'noprice' : ''}">${m.off ? 'خلص' : m.price === null ? boss() ? 'حط السعر' : 'من غير سعر' : money(m.price)}</small></button>${cnt[m.id] ? `<div class="count"><b>${cnt[m.id]}</b><button data-act="undo" data-id="${m.id}" aria-label="شيل واحد ${esc(m.name)}">−</button></div>` : ''}</div>`).join('')}</div>`
    : `<div class="empty"><p>المنيو فاضي</p><br>${boss() ? '<button class="btn" data-act="go" data-to="#/menu">ضيف أصناف</button>' : ''}</div>`;
  const sheet = `${fresh ? `<button class="btn sendWide" data-act="send">ابعت الطلب الجديد (${fresh})</button>` : ''}<div class="card receipt">${lines.length ? `<div class="rhead"><span class="thumb"><b>${n}</b></span><div><h2>حساب ترابيزة ${n}</h2><p class="soft">من ${clock(S.open[n].openedAt)}، عدد الطلبات ${countLines(lines)}</p></div></div>` : ''}${lines.length ? `<ul class="lines">${lines.map(l => `<li>
      <div class="row"><span>${esc(l.name)} ${l.free ? '<span class="tag">ضيافة</span>' : ''}</span><b>${l.free ? 'مجاني' : money(l.price * l.qty)}</b></div>
      ${till() ? '' : `<p class="soft">العدد: ${l.qty}</p>`}<div class="row" ${till() ? '' : 'hidden'}><div class="step">${net ? '' : `<button data-act="inc" data-id="${l.id}" aria-label="زوّد ${esc(l.name)}">+</button>`}<span>${l.qty}</span><button data-act="dec" data-id="${l.id}" aria-label="نقّص ${esc(l.name)}">−</button></div>
      <button class="mini" data-act="free" data-id="${l.id}">${l.free ? 'احسب واحد' : 'واحد ضيافة'}</button></div></li>`).join('')}</ul>
      <div class="row total"><span>الإجمالي</span><b>${money(total)}</b></div>
      <div class="stack" ${till() ? '' : 'hidden'}><button class="btn" data-act="pay">${total ? 'ادفع الحساب كله' : 'اقفل الترابيزة'}</button>
      ${total ? '<button class="btn alt" data-act="split">ادفع جزء من الحساب</button>' : ''}
      ${net && total ? '<button class="btn alt" data-act="printTable">اطبع الحساب للزبون</button>' : ''}
      <button class="btn alt" data-act="move">انقل لترابيزة تانية</button></div>` : `<div class="empty">${ico('receipt', 'xl')}<br>لسه مفيش طلبات على الترابيزة دي</div>`}</div>`;
  return top_('ترابيزة ' + n, S.open[n] ? since(S.open[n].openedAt) : 'فاضية', bill ? '#/t/' + n : '#/') +
    `<main class="split ${bill ? 'showBill' : ''}"><section class="pick">${pick}</section><section class="sheet">${sheet}</section></main>
    <div class="bar"><div><span class="soft">عدد الطلبات: ${countLines(lines)}</span><strong>${money(total)}</strong></div><div class="barBtns">${fresh ? `<button class="btn" data-act="send">ابعت (${fresh})</button>` : ''}<button class="btn ${fresh ? 'alt' : ''}" data-act="go" data-to="#/t/${n}/bill" ${lines.length ? '' : 'disabled'}>${fresh ? 'الحساب' : 'شوف الحساب'}</button></div></div>`;
}

const dayBar = (day, close) => `<div class="daybar"><button data-act="day" data-d="-1" aria-label="اليوم اللي قبله">${ico('back')}</button><div><b>${dayName(day)}</b>${close ? '<span class="tag">متقفّل</span>' : ''}</div><button class="flip" data-act="day" data-d="1" aria-label="اليوم اللي بعده" ${day >= bizDay() ? 'disabled' : ''}>${ico('back')}</button></div>`;
const line = (k, v, c = '') => `<div class="row kv ${c}"><span>${k}</span><b>${v}</b></div>`;

let period = 'day';
function spanOf() {
  const d = fromKey(saleDay || bizDay()), a = new Date(d), b = new Date(d);
  if (period === 'week') a.setDate(a.getDate() - 6); else { a.setDate(1); b.setMonth(b.getMonth() + 1, 0); }
  const end = dayKey(b) > bizDay() ? bizDay() : dayKey(b), f = k => fromKey(k).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'long' });
  return { from: dayKey(a), to: end, label: period === 'week' ? `${f(dayKey(a))} لـ ${f(end)}` : d.toLocaleDateString('ar-EG-u-nu-latn', { month: 'long', year: 'numeric' }) };
}
const periodTabs = () => `<div class="tabs">${[['day', 'اليوم'], ['week', '7 أيام'], ['month', 'الشهر']].map(([k, l]) => `<button data-act="period" data-p="${k}" aria-pressed="${period === k}">${l}</button>`).join('')}</div>`;
async function spanView() {
  const w = spanOf(), c = await spanInfo(w.from, w.to), T = totals(c), top = Object.entries(T.items).sort((a, b) => b[1] - a[1]).slice(0, 15), days = {};
  c.bills.forEach(b => { if (!b.void) days[b.day] = (days[b.day] || 0) + b.total; });
  const list = Object.entries(days).sort((a, b) => a[0] < b[0] ? 1 : -1), best = list.reduce((a, x) => !a || x[1] > a[1] ? x : a, null);
  return top_('المبيعات') + `<main>${periodTabs()}<div class="daybar"><button data-act="day" data-d="-1" aria-label="الفترة اللي قبلها">${ico('back')}</button><div><b>${w.label}</b></div><button class="flip" data-act="day" data-d="1" aria-label="الفترة اللي بعدها" ${w.to >= bizDay() ? 'disabled' : ''}>${ico('back')}</button></div>
    <div class="cols"><div><div class="card feature">${ico('up', 'illu')}<span>إجمالي المبيعات</span><div class="big">${money(T.total)}</div><p>عدد الفواتير: ${T.count}${list.length ? `، متوسط اليوم ${money(Math.round(T.total / list.length))}` : ''}</p></div>
    <div class="card">${line('كاش', money(T.cash))}${line('تحويل', money(T.transfer))}${line('آجل على الزباين', money(T.credit))}${line('خصومات', money(T.discount))}${line('قيمة الضيافة', money(T.gift))}${line('مصروفات', money(T.spent))}${line('المبيعات بعد المصروفات', money(T.total - T.spent), 'strong')}</div></div>
    <div>${list.length ? `<div class="card"><h2>الأيام</h2>${list.map(([k, v]) => line(`${fromKey(k).toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' })}${list.length > 1 && best[0] === k ? ' <span class="tag">أعلى يوم</span>' : ''}`, money(v))).join('')}</div><div class="card"><h2>أكتر أصناف طلبًا</h2>${top.map(([k, v]) => `<div class="row kv"><span class="withIco">${ico(kind({ name: k, cat: (S.menu.find(m => m.name === k) || { cat: '' }).cat }))}${esc(k)}</span><b>${v}</b></div>`).join('')}</div>` : `<div class="empty">${ico('sales', 'xl')}<br>مفيش فواتير في الفترة دي</div>`}</div></div></main>`;
}
async function salesView() {
  if (period !== 'day') return spanView();
  const day = saleDay || bizDay(), c = await dayInfo(day), T = totals(c), bills = c.bills.sort((a, b) => b.no - a.no);
  const top = Object.entries(T.items).sort((a, b) => b[1] - a[1]);
  return top_('المبيعات') + `<main>${periodTabs()}${dayBar(day, c.rec.close)}
    <div class="cols"><div><div class="card feature">${ico('up', 'illu')}<span>إجمالي المبيعات</span><div class="big">${money(T.total)}</div><p>عدد الفواتير: ${T.count}${T.count ? `، متوسط الفاتورة ${money(Math.round(T.total / T.count))}` : ''}</p></div>
    <div class="pair"><div class="card">${ico('cash')}<span>كاش</span><b>${money(T.cash)}</b></div><div class="card">${ico('phone')}<span>تحويل</span><b>${money(T.transfer)}</b></div></div>
    <div class="card">${line('آجل على الزباين', money(T.credit))}${line('اتحصّل من الآجل', money(T.gotCash + T.gotTransfer))}${line('خصومات', money(T.discount))}${line('قيمة الضيافة', money(T.gift))}${line('مصروفات', money(T.spent))}${line('المبيعات بعد المصروفات', money(T.total - T.spent), 'strong')}</div></div>
    <div>${top.length ? `<div class="card"><h2>الأصناف اللي نزلت</h2>${top.map(([k, v]) => `<div class="row kv"><span class="withIco">${ico(kind({ name: k, cat: (S.menu.find(m => m.name === k) || { cat: '' }).cat }))}${esc(k)}</span><b>${v}</b></div>`).join('')}</div>` : ''}
    ${c.cancels && c.cancels.length ? `<div class="card"><h2>أصناف اتشالت من الحساب</h2>${c.cancels.map(o => `<div class="row kv"><span>${o.lines.map(l => `${l.qty} × ${esc(l.name)}`).join('، ')}، ترابيزة ${o.table}</span><span class="soft">${esc(o.by)}، ${clock(o.at)}</span></div>`).join('')}</div>` : ''}
    ${bills.length ? `<div class="card"><h2>الفواتير</h2>${bills.map(b => `<button class="edit" data-act="bill" data-id="${b.id}"><span class="${b.void ? 'gone' : ''}">فاتورة ${b.no}، ترابيزة ${b.table}<br><span class="soft">${clock(b.closedAt)}، ${METHOD[b.method]}${b.client ? ' على ' + esc(b.clientName) : ''}${b.void ? '، ملغية' : ''}</span></span><b class="${b.void ? 'gone' : ''}">${money(b.total)}</b></button>`).join('')}</div>` : `<div class="empty">${ico('sales', 'xl')}<br>مفيش فواتير في اليوم ده</div>`}</div></div></main>`;
}

const gap = d => d === 0 ? 'الدرج مظبوط' : d > 0 ? `زيادة ${money(d)}` : `عجز ${money(-d)}`;
async function cashView() {
  const day = saleDay || bizDay(), c = await dayInfo(day), T = totals(c), x = c.rec.close;
  const rows = `${line('فكة أول اليوم', money(c.opening))}${line('مبيعات كاش', money(T.cash))}${line('تحصيل آجل كاش', money(T.gotCash))}${line('مصروفات من الدرج', money(T.drawer))}${T.taken ? line('اتورّد من الدرج', money(T.taken)) : ''}`, a = active(c), sh = shiftsOf(c);
  return top_('الخزنة') + `<main>${dayBar(day, x)}<div class="cols"><div>
    <div class="card feature"><img src="img/coins.webp" alt=""><span>المفروض في الدرج</span><div class="big">${money(T.expected)}</div><p>${x ? `اتقفل الساعة ${clock(x.at)}` : 'الفكة + الكاش + تحصيل الآجل − مصروفات الدرج'}</p></div>
    <div class="card">${rows}${x ? `${line('اللي اتعدّ فعلًا', money(x.counted))}${line('النتيجة', gap(x.diff), x.diff < 0 ? 'strong bad' : 'strong')}${line('فكة متسابة لليوم الجاي', money(x.leave))}` : ''}</div>
    ${x ? boss() ? `<button class="btn alt wide" data-act="reopen">افتح اليوم تاني</button>` : '' : `<div class="${sh.length ? '' : 'duo'} wide"><button class="btn ${shiftsOn() ? 'alt' : ''} wide" data-act="closeDay">قفّل اليوم</button>${sh.length ? '' : '<button class="btn alt wide" data-act="opening">عدّل الفكة</button>'}</div>`}</div>
    <div>${shiftsOn() || sh.length ? `<div class="card stack"><h2>الورديات</h2>${a ? `<div class="row"><span><b>الدرج مع ${esc(a.by)}</b><br><span class="soft">من ${clock(a.start)}، المفروض معاه ${money(shiftSum(c, a).expected)}</span></span><button class="btn" data-act="shiftEnd">سلّم الدرج</button></div>` : x ? '' : `<div class="row"><span>محدش مستلم الدرج دلوقتي</span><button class="btn" data-act="shiftStart">استلم الدرج</button></div>`}
      <div>${sh.map((v, i) => v.end ? `<button class="edit" data-act="shift" data-i="${i}"><span>${esc(v.by)}<br><span class="soft">${clock(v.start)} لـ ${clock(v.end.at)}</span></span><b class="${v.end.diff < 0 ? 'noprice' : 'okay'}">${gap(v.end.diff)}</b></button>` : '').join('')}</div></div>` : ''}
    <div class="card"><div class="row"><h2>المصروفات</h2>${x ? '' : `<button class="mini" data-act="expense">ضيف مصروف</button>`}</div>
    ${c.rec.expenses.length ? c.rec.expenses.slice().reverse().map(e => `<button class="edit" data-act="expense" data-id="${e.id}" ${x || !boss() ? 'disabled' : ''}><span>${esc(e.name)}<br><span class="soft">${clock(e.at)}، ${e.drawer ? 'من الدرج' : 'من برّه الدرج'}</span></span><b>${money(e.amount)}</b></button>`).join('') + line('الإجمالي', money(T.spent), 'strong') : `<div class="empty">${ico('receipt', 'xl')}<br>مفيش مصروفات في اليوم ده</div>`}</div></div></div></main>`;
}

async function clientsView() {
  const list = await allClients(), due = list.reduce((a, c) => a + Math.max(0, c.balance), 0), n = list.filter(c => c.balance > 0).length;
  return top_('الزباين') + `<main><div class="card feature warm"><img src="img/coins.webp" alt=""><span>ليك عند الزباين</span><div class="big">${money(due)}</div><p>زباين عليهم حساب: ${n}</p></div>
    <div class="tools"><input id="find" type="search" placeholder="دوّر بالاسم أو الموبايل" aria-label="دوّر على زبون"><button class="btn" data-act="client">ضيف زبون</button></div>
    ${list.length ? `<div class="card group">${list.map(c => `<button class="edit" data-act="go" data-to="#/clients/${c.id}" data-name="${esc(c.name + ' ' + c.phone)}"><span>${esc(c.name)}${c.phone ? `<br><span class="soft" dir="ltr">${esc(c.phone)}</span>` : ''}</span><b class="${c.balance > 0 ? 'noprice' : 'okay'}">${owes(c.balance)}</b></button>`).join('')}</div>` : `<div class="empty">${ico('people', 'xl')}<br>لسه مفيش زباين. ضيف زبون من هنا، أو وقت الدفع اختار «آجل».</div>`}
    <div class="empty" id="none" hidden>مفيش زبون بالاسم ده</div></main>`;
}
async function clientView(id) {
  const [c, moves] = await readClient(id);
  if (!c || c.gone) return top_('الزباين', '', '#/clients') + '<main><div class="empty">الزبون ده مش موجود</div></main>';
  moves.sort((a, b) => b.at - a.at);
  const msg = `السلام عليكم يا ${c.name}، حسابك عند ${S.settings.name || 'الكافيه'} ${money(c.balance)}. شكرًا ليك.`;
  const when = m => fromKey(dayKey(new Date(m.at))).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }) + '، ' + clock(m.at);
  const row = m => { const k = m.type === 'pay' ? `دفع ${METHOD[m.method]}` : m.type === 'old' ? 'حساب من قبل كده' : `فاتورة ${m.no}، ترابيزة ${m.table}`;
    return `<button class="edit" ${m.type === 'debt' ? `data-act="bill" data-id="${m.bill}"` : m.type === 'pay' && !m.void && boss() ? `data-act="voidPay" data-id="${m.id}" data-client="${c.id}" data-day="${m.day}" data-sum="${m.amount}"` : 'disabled'}><span class="${m.void ? 'gone' : ''}">${k}<br><span class="soft">${when(m)}${m.void ? '، ملغية' : ''}</span></span><b class="${m.void ? 'gone' : m.type === 'pay' ? 'okay' : 'noprice'}">${m.type === 'pay' ? '−' : '+'} ${money(m.amount)}</b></button>`; };
  return top_(c.name, '', '#/clients') + `<main><div class="cols"><div><div class="card feature warm"><img src="img/coins.webp" alt=""><span>${c.balance < 0 ? 'ليه عندك' : 'عليه دلوقتي'}</span><div class="big">${money(Math.abs(c.balance))}</div><p>${c.phone ? `<bdi dir="ltr">${esc(c.phone)}</bdi>` : 'من غير رقم موبايل'}</p></div>
    <div class="stack wide">${c.balance > 0 ? `<button class="btn" data-act="collect" data-id="${c.id}">سجّل دفعة</button>${c.phone ? `<a class="btn alt" href="https://wa.me/${waNumber(c.phone)}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">ابعت الحساب على واتساب</a>` : ''}` : ''}<button class="btn alt" data-act="client" data-id="${c.id}">عدّل بيانات الزبون</button></div></div>
    <div class="card"><h2>كشف الحساب</h2>${moves.map(row).join('') || '<div class="empty">لسه مفيش حركات</div>'}</div></div></main>`;
}

function menuView() {
  const cats = [...new Set(S.menu.map(m => m.cat))], miss = S.menu.filter(m => m.price === null).length;
  return top_('المنيو', `${S.menu.length} صنف`) + `<main><div class="tools"><input id="find" type="search" placeholder="دوّر على صنف" aria-label="دوّر على صنف"><button class="btn" data-act="item">ضيف صنف</button></div><button class="btn alt wide" data-act="qrMenu">منيو QR للزبون</button>
    ${miss ? `<p class="note">أصناف لسه من غير سعر: ${miss}. اضغط على الصنف وحط سعره.</p>` : ''}
    <div class="menuCols">${cats.map(c => `<div class="card group"><h2>${esc(c)}</h2>${S.menu.filter(m => m.cat === c).map(m => `<button class="edit" data-act="item" data-id="${m.id}" data-name="${esc(m.name)}"><span class="withIco">${ico(kind(m))}${esc(m.name)}</span>${m.price === null ? '<span class="noprice">حط السعر</span>' : `<b>${m.off ? '<span class="tag">خلص</span> ' : ''}${money(m.price)}</b>`}</button>`).join('')}</div>`).join('') || '<div class="empty">المنيو فاضي، ضيف أول صنف</div>'}</div><div class="empty" id="none" hidden>مفيش صنف بالاسم ده</div></main>`;
}

async function settingsView() {
  const s = S.settings;
  return top_('الإعدادات', '', '#/') + `<main><form class="card stack" data-form="settings"><h2>بيانات المكان</h2>
    <label>اسم الكافيه<input name="name" maxlength="40" value="${esc(s.name)}"></label>
    <label>عدد الترابيزات<input name="tables" inputmode="numeric" value="${s.tables}" required></label>
    <details ${(s.areas || []).length ? 'open' : ''}><summary>قسّم المكان (صالة، برّه، دور تاني)</summary><p class="soft">اكتب اسم القسم وعدد ترابيزاته. لو كتبت أقسام، عدد الترابيزات بيتحسب منها.</p>${[0, 1, 2, 3].map(i => { const a = (s.areas || [])[i] || { name: '', count: '' }; return `<div class="areaRow"><input name="an${i}" maxlength="20" placeholder="اسم القسم" aria-label="اسم القسم ${i + 1}" value="${esc(a.name)}"><input name="ac${i}" inputmode="numeric" placeholder="العدد" aria-label="عدد ترابيزات القسم ${i + 1}" value="${a.count}"></div>`; }).join('')}</details>
    <label class="tick"><input type="checkbox" name="shifts" ${shiftsOn() ? 'checked' : ''}> شغّل الورديات (استلام وتسليم الدرج)</label>
    <label>اليوم الجديد يبدأ الساعة<select name="dayStart">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(h => `<option value="${h}" ${h === s.dayStart ? 'selected' : ''}>${h ? h + ' الصبح' : '12 نص الليل'}</option>`).join('')}</select></label>
    <p class="soft">أي حساب يتقفل قبل الساعة دي يتحسب على مبيعات اليوم اللي قبله.</p>
    ${net ? `<label class="tick"><input type="checkbox" name="askPrint" ${s.askPrint === false ? '' : 'checked'}> اسألني عن طباعة الفاتورة بعد كل دفع</label>` : ''}
    <button class="btn">احفظ</button></form>
    ${net ? await netSettings() : lockCard()}
    <div class="card stack"><h2>نسخة احتياطية</h2><p class="soft">${net ? 'البرنامج بيحفظ نسخة لوحده كل يوم على الكمبيوتر. نزّل نسخة على فلاشة كل فترة علشان لو الجهاز عطل.' : 'البيانات متخزنة على الجهاز ده بس. نزّل نسخة كل يوم واحتفظ بيها في مكان تاني.'}</p>
    <button class="btn" data-act="backup">نزّل نسخة</button><button class="btn alt" data-act="restore">رجّع نسخة</button><input id="file" type="file" accept=".json,application/json" hidden></div>
    <p class="soft" style="text-align:center">أوبلاك Oblack من نيبركس، نسخة ${net ? net.version : VERSION}<br><a class="link" href="LICENSES.txt" target="_blank" rel="noopener">تراخيص المكونات المفتوحة</a></p>${net ? `<div class="stack"><button class="btn alt" data-act="logout">خروج من الحساب</button>${net.local ? '<button class="btn bad" data-act="quit">اقفل البرنامج على كل الأجهزة</button>' : ''}</div>` : ''}</main>`;
}

/* ---------- النوافذ ---------- */
function show(html) { dlg.innerHTML = html; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
const shut = () => dlg.open && dlg.close();
let toastT; function toast(m) { const t = $('#toast'); if (dlg.open) dlg.append(t); else document.body.append(t); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2400); }
dlg.addEventListener('close', () => document.body.append($('#toast')));
const cancelBtn = '<button type="button" class="btn alt" data-act="shut">رجوع</button>';
let yes = null;
function confirmBox(title, text, label, fn) { yes = fn; show(`<h2>${esc(title)}</h2><p>${esc(text)}</p><br><div class="duo"><button class="btn bad" data-act="yes">${esc(label)}</button>${cancelBtn}</div>`); }

function itemBox(m) {
  const cats = [...new Set(S.menu.map(x => x.cat))];
  show(`<form class="stack" data-form="item" data-id="${m ? m.id : ''}"><h2>${m ? 'تعديل صنف' : 'صنف جديد'}</h2>
    <label>اسم الصنف<input name="name" maxlength="40" required value="${m ? esc(m.name) : ''}"></label>
    <label>السعر بالجنيه<input name="price" inputmode="decimal" required value="${m && m.price !== null ? m.price / 100 : ''}"></label>
    <label>القسم<input name="cat" maxlength="30" required list="cats" value="${esc(m ? m.cat : cats[0] || '')}"></label><datalist id="cats">${cats.map(c => `<option value="${esc(c)}">`).join('')}</datalist>
    <label class="tick"><input type="checkbox" name="off" ${m && m.off ? 'checked' : ''}> خلص دلوقتي (ما يتطلبش وما يظهرش في منيو الزبون)</label>
    <div class="duo"><button class="btn">احفظ</button>${cancelBtn}</div>${m ? `<button type="button" class="btn bad" data-act="delItem" data-id="${m.id}">امسح الصنف</button>` : ''}</form>`);
}
let picks = null, payTable = null;
async function payBox(n, part) {
  const list = await allClients();
  payTable = n; picks = new Map(linesOf(n).map(l => [l.id, part && !l.free ? 0 : part ? 0 : l.qty]));
  const total = sumLines(linesOf(n));
  show(`<form class="stack" data-form="pay" data-part="${part ? 1 : ''}"><h2>${part ? 'ادفع جزء من حساب' : 'حساب'} ترابيزة ${n}</h2>
    ${part ? `<ul class="lines">${linesOf(n).filter(l => !l.free).map(l => `<li class="row"><span>${esc(l.name)}<br><span class="soft">${money(l.price)}، عليها ${l.qty}</span></span><div class="step"><button type="button" data-act="pickInc" data-id="${l.id}" aria-label="زوّد ${esc(l.name)}">+</button><span data-q="${l.id}">0</span><button type="button" data-act="pickDec" data-id="${l.id}" aria-label="نقّص ${esc(l.name)}">−</button></div></li>`).join('')}</ul>` : ''}
    ${total ? `<label>خصم بالجنيه (اختياري)<input name="discount" inputmode="decimal" placeholder="0"></label>
    <fieldset class="seg three" aria-label="طريقة الدفع"><label><input type="radio" name="method" value="cash" checked><span>كاش</span></label><label><input type="radio" name="method" value="transfer"><span>تحويل</span></label><label><input type="radio" name="method" value="credit"><span>آجل</span></label></fieldset>
    <div class="stack" id="credit" hidden><label>على حساب مين؟<select name="client"><option value="">${list.length ? 'اختار الزبون' : 'زبون جديد'}</option>${list.length ? '<option value="new">زبون جديد</option>' : ''}${list.map(c => `<option value="${c.id}">${esc(c.name)}، ${owes(c.balance)}</option>`).join('')}</select></label>
    <div class="stack" id="newClient" hidden><label>اسم الزبون<input name="cname" maxlength="40"></label><label>الموبايل (اختياري)<input name="cphone" inputmode="tel" maxlength="20"></label></div>
    <label>هيدفع كام دلوقتي كاش؟ (اختياري)<input name="now" inputmode="decimal" placeholder="0"></label></div>` : ''}
    <div class="row total"><span>المطلوب</span><b id="due"></b></div>
    <div class="duo"><button class="btn" id="payBtn">${total ? 'تم الدفع' : 'اقفل'}</button>${cancelBtn}</div></form>`);
  due();
}
function due() {
  const f = dlg.querySelector('form'), sub = linesOf(payTable).reduce((a, l) => a + (l.free ? 0 : l.price * (picks.get(l.id) || 0)), 0);
  const raw = f.discount ? f.discount.value : '', d = raw.trim() ? toPiastres(raw) : 0, bad = d === null || d > sub;
  $('#due').textContent = bad && d !== null && sub ? 'الخصم أكبر من الحساب' : d === null ? 'الخصم مش مظبوط' : money(Math.max(0, sub - d));
  $('#payBtn').disabled = bad || (!!f.dataset.part && !sub);
  if (f.method) {
    const credit = f.method.value === 'credit', fresh = credit && (f.client.value === 'new' || f.client.options.length === 1);
    $('#credit').hidden = !credit; $('#newClient').hidden = !fresh; $('#payBtn').textContent = credit ? 'سجّل آجل' : 'تم الدفع';
  }
  return { d, total: sub - d };
}
async function clientBox(id) {
  const c = id ? (await readClient(id))[0] : null;
  show(`<form class="stack" data-form="client" data-id="${c ? c.id : ''}"><h2>${c ? 'تعديل بيانات الزبون' : 'زبون جديد'}</h2>
    <label>اسم الزبون<input name="name" maxlength="40" required value="${c ? esc(c.name) : ''}"></label><label>الموبايل (اختياري)<input name="phone" inputmode="tel" maxlength="20" value="${c ? esc(c.phone) : ''}"></label>
    ${c ? '' : '<label>عليه كام من قبل كده؟ (اختياري)<input name="old" inputmode="decimal" placeholder="0"></label>'}
    <div class="duo"><button class="btn">احفظ</button>${cancelBtn}</div>${c && !c.balance && boss() ? `<button type="button" class="btn bad" data-act="delClient" data-id="${c.id}">امسح الزبون</button>` : ''}</form>`);
}
async function collectBox(id) {
  const [c] = await readClient(id);
  show(`<form class="stack" data-form="collect" data-id="${c.id}"><h2>دفعة من ${esc(c.name)}</h2><div class="row total"><span>عليه</span><b>${money(c.balance)}</b></div>
    <label>دفع كام؟<input name="amount" inputmode="decimal" required value="${c.balance / 100}"></label>
    <fieldset class="seg" aria-label="طريقة الدفع"><label><input type="radio" name="method" value="cash" checked><span>كاش</span></label><label><input type="radio" name="method" value="transfer"><span>تحويل</span></label></fieldset>
    <div class="duo"><button class="btn">سجّل الدفعة</button>${cancelBtn}</div></form>`);
}
const nameTaken = async (name, id) => (await allClients()).some(c => c.name === name && c.id !== id);
async function billBox(id) {
  const b = await readBill(id); if (!b) return;
  show(`<h2>فاتورة ${b.no}</h2><p class="soft">ترابيزة ${b.table}، ${clock(b.closedAt)}، ${METHOD[b.method]}${b.client ? ' على ' + esc(b.clientName) : ''}${b.by ? '، ' + esc(b.by) : ''}${b.void ? '، ملغية' : ''}</p>
    <ul class="lines">${b.lines.map(l => `<li class="row"><span>${esc(l.name)} × ${l.qty} ${l.free ? '<span class="tag">ضيافة</span>' : ''}</span><b>${l.free ? 'مجاني' : money(l.price * l.qty)}</b></li>`).join('')}</ul>
    ${b.discount ? `<div class="row" style="margin-top:12px"><span>خصم</span><b>${money(b.discount)}</b></div>` : ''}
    <div class="row total"><span>الإجمالي</span><b>${money(b.total)}</b></div>${net ? `<button class="btn wide" data-act="printBill" data-id="${b.id}">اطبع الفاتورة</button>` : ''}<div class="${b.void || !boss() ? '' : 'duo'}">${b.void || !boss() ? '' : `<button class="btn bad" data-act="voidBill" data-id="${b.id}">الغي الفاتورة</button>`}${cancelBtn}</div>`);
}

const viewDay = () => saleDay || bizDay();
async function expenseBox(id) {
  const c = await dayInfo(viewDay()), e = c.rec.expenses.find(x => x.id === id);
  show(`<form class="stack" data-form="expense" data-id="${e ? e.id : ''}" data-day="${viewDay()}"><h2>${e ? 'تعديل مصروف' : 'مصروف جديد'}</h2>
    <label>المصروف على إيه؟<input name="name" maxlength="50" required value="${e ? esc(e.name) : ''}"></label>
    <div class="quick">${['بن وشاي', 'سكر', 'لبن', 'تلج', 'أجور', 'كهرباء', 'نضافة'].map(q => `<button type="button" data-act="quick" data-q="${q}">${q}</button>`).join('')}</div>
    <label>المبلغ بالجنيه<input name="amount" inputmode="decimal" required value="${e ? e.amount / 100 : ''}"></label>
    <fieldset class="seg" aria-label="الفلوس طلعت منين"><label><input type="radio" name="from" value="in" ${!e || e.drawer ? 'checked' : ''}><span>من الدرج</span></label><label><input type="radio" name="from" value="out" ${e && !e.drawer ? 'checked' : ''}><span>من برّه الدرج</span></label></fieldset>
    <div class="duo"><button class="btn">احفظ</button>${cancelBtn}</div>${e ? `<button type="button" class="btn bad" data-act="delExpense" data-id="${e.id}">امسح المصروف</button>` : ''}</form>`);
}
let closing = 0;
async function shiftStartBox() {
  const c = await dayInfo(viewDay());
  show(`<form class="stack" data-form="shiftStart" data-day="${viewDay()}"><h2>استلام الدرج</h2>${net ? `<p>الوردية هتتسجّل باسم ${esc(net.user.name)}.</p>` : '<label>اسم اللي هيستلم<input name="by" maxlength="30" required></label>'}
    <label>عدّ الدرج: فيه كام دلوقتي؟<input name="open" inputmode="decimal" required value="${handed(c) / 100}"></label><p class="soft">المفروض يكون فيه ${money(handed(c))}.</p><div class="duo"><button class="btn">استلمت</button>${cancelBtn}</div></form>`);
}
async function shiftEndBox() {
  const c = await dayInfo(viewDay()), a = active(c); if (!a) return;
  const T = shiftSum(c, a); closing = T.expected;
  show(`<form class="stack" data-form="shiftEnd" data-day="${viewDay()}"><h2>تسليم وردية ${esc(a.by)}</h2><div>${shiftRows(a, T)}</div>
    <label>عدّ الدرج: فيه كام؟<input name="counted" inputmode="decimal" required></label><p class="result" id="gap" aria-live="polite"></p>
    <label>هيتاخد كام منه لصاحب المكان؟ (اختياري)<input name="taken" inputmode="decimal" placeholder="0"></label><p class="soft">الباقي بيفضل في الدرج للي هيستلم بعده.</p><div class="duo"><button class="btn">سلّم الدرج</button>${cancelBtn}</div></form>`);
}
const shiftRows = (x, T) => line('استلم', money(x.open)) + line('مبيعات كاش', money(T.cash)) + line('تحصيل آجل كاش', money(T.got)) + line('مصروفات من الدرج', money(T.drawer)) + line('المفروض في الدرج', money(x.end ? x.end.expected : T.expected), 'strong');
async function shiftBox(i) {
  const c = await dayInfo(viewDay()), x = shiftsOf(c)[i], T = shiftSum(c, x);
  show(`<h2>وردية ${esc(x.by)}</h2><p class="soft">${stampOf(x.start)} لـ ${clock(x.end.at)}</p>${shiftRows(x, T)}${line('اللي اتعدّ فعلًا', money(x.end.counted))}${line('النتيجة', gap(x.end.diff), x.end.diff < 0 ? 'strong bad' : 'strong')}${line('اتورّد لصاحب المكان', money(x.end.taken))}${line('مبيعات الوردية كلها', money(T.total))}${line('منها تحويل وآجل', money(T.transfer + T.credit))}<br><div class="${net ? 'duo' : ''}">${net ? `<button class="btn" data-act="printShift" data-i="${i}">اطبع</button>` : ''}${cancelBtn}</div>`);
}

/* ---------- منيو الزبون ---------- */
const MENU_URL = 'https://nibrix.net/oblack/m.html#';
const priced = () => [...new Set(S.menu.map(m => m.cat))].map(c => [c, S.menu.filter(m => m.cat === c && m.price !== null && !m.off)]).filter(x => x[1].length);
function menuLink() {
  const safe = t => t.replace(/[\n|]/g, ' ').trim(), text = [safe(S.settings.name || 'المنيو'), ...priced().flatMap(([c, l]) => ['#' + safe(c), ...l.map(m => safe(m.name).replace(/^#/, '') + '|' + m.price)])].join('\n');
  return MENU_URL + btoa(String.fromCharCode(...Pack.deflate(new TextEncoder().encode(text)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function qrSvg(text) { const q = Pack.qr(0, 'L'); q.addData(text, 'Byte'); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + 4} ${y + 4}h1v1h-1z`; return `<svg class="code-svg" viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges" role="img" aria-label="كود المنيو"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path d="${d}"/></svg>`; }
let qrMode = 'wifi', qrText = '';
async function qrBox(mode) {
  if (!priced().length) return toast('حط أسعار المنيو الأول');
  if (mode) qrMode = mode;
  let urls = []; if (net) urls = (await net.api('team')).urls;
  const wifi = net && qrMode === 'wifi', link = wifi ? urls.length ? urls[urlAt % urls.length] + '/m' : '' : menuLink(), big = link.length > 1900;
  qrText = big ? '' : link;
  const why = wifi ? 'الزبون يدخل على واي فاي المكان ويصوّر الكود. الأسعار بتتحدث لوحدها.' : 'بيفتح من أي نت. لو غيّرت سعر أو صنف، اطبع الكود من جديد.';
  show(`<h2>منيو QR للزبون</h2>${net ? `<div class="seg qrseg"><label><input type="radio" name="qrMode" value="wifi" ${wifi ? 'checked' : ''}><span>واي فاي المكان</span></label><label><input type="radio" name="qrMode" value="any" ${wifi ? '' : 'checked'}><span>أي نت</span></label></div>` : ''}
    <p>${why}</p>${!link ? '<p class="note">الكمبيوتر مش متوصل بشبكة.</p>' : big ? '<p class="note">المنيو كبير على كود واحد. ' + (net ? 'استخدم «واي فاي المكان».' : 'قلّل الأصناف أو قصّر الأسامي.') + '</p>' : `<div class="qr">${qrSvg(link)}</div>`}
    <div class="stack">${qrText ? `${net ? '<button class="btn" data-act="printQr">اطبع كروت للترابيزات</button>' : ''}<button class="btn ${net ? 'alt' : ''}" data-act="saveQr">نزّل صورة الكود</button>` : ''}${cancelBtn}</div>`);
}
async function closeBox() {
  const day = viewDay(), T = totals(await dayInfo(day)), open = day === bizDay() ? Object.keys(S.open).length : 0;
  closing = T.expected;
  show(`<form class="stack" data-form="closeDay" data-day="${day}"><h2>تقفيل ${dayName(day)}</h2>
    ${open ? `<p class="note">فيه ترابيزات لسه مفتوحة: ${open}. اقفل حسابها الأول، لأن بعد التقفيل مش هتقدر تحصّلها غير لما اليوم الجديد يبدأ أو تفتح اليوم تاني.</p>` : ''}
    <div class="row total"><span>المفروض في الدرج</span><b>${money(T.expected)}</b></div>
    <label>عدّ الدرج: فيه كام؟<input name="counted" inputmode="decimal" required></label>
    <label>هتسيب فكة كام لليوم الجاي؟<input name="leave" inputmode="decimal" placeholder="0"></label>
    <p class="result" id="gap" aria-live="polite"></p><div class="duo"><button class="btn">قفّل اليوم</button>${cancelBtn}</div></form>`);
}

/* ---------- الأوامر ---------- */
const cur = () => toInt(location.hash.split('/')[2] || '');
const go = h => { if (location.hash === h) render(); else location.hash = h; };
const addItem = (n, m) => save(st => {
  const it = st.menu.find(x => x.id === m); if (!it || it.price === null) stop('الصنف محتاج سعر');
  const t = st.open[n] || (st.open[n] = { openedAt: Date.now(), lines: [] });
  addTo(t.lines, { itemId: it.id, name: it.name, price: it.price }, 1, false);
});

const OWNER = new Set(['voidBill', 'voidPay', 'delExpense', 'reopen', 'item', 'delItem', 'delClient', 'backup', 'restore', 'setLock', 'dropLock', 'qrMenu', 'member', 'undevice', 'log']);
async function talk(path, body, msg) { try { const x = await net.api(path, body); shut(); await render(); if (msg) toast(msg); return x; } catch (e) { toast(e.say); return null; } }
const ACT = {
  go: d => go(d.to), shut, yes: () => { const f = yes; yes = null; shut(); f && f(); },
  cat: d => { cat = d.cat; render(); },
  who: d => show(`<form class="stack" data-form="login" data-id="${d.id}"><h2>${esc(d.name)}</h2><label>الرقم السري<input name="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="8" required autofocus></label><div class="duo"><button class="btn">دخول</button>${cancelBtn}</div></form>`),
  forgot: async () => { const me = await net.api('me'); show(`<form class="stack" data-form="reset"><h2>رقم سري جديد</h2><p>ابعت كود الجهاز ده لنيبركس، وهيبعتولك كود فتح.</p><b dir="ltr" class="code">${me.license.device}</b><label>كود الفتح<textarea name="key" rows="3" dir="ltr" required></textarea></label><label>الرقم السري الجديد<input name="pin" type="password" inputmode="numeric" autocomplete="new-password" maxlength="8" required></label><div class="duo"><button class="btn">غيّر الرقم</button>${cancelBtn}</div></form>`); },
  logout: async () => { await net.api('logout', {}); location.hash = ''; location.reload(); },
  quit: () => confirmBox('تقفل البرنامج؟', 'موبايلات الويترز هتفصل لحد ما تفتحه تاني.', 'اقفله', async () => { await net.api('quit', {}); net.user = null; net.page('<div class="card"><h2>البرنامج اتقفل</h2><p>تقدر تقفل الشاشة دي. افتحه تاني من أيقونة Oblack.</p></div>'); }),
  send: () => sendBox(),
  step: async d => { try { await net.api('step', { id: d.id, to: d.to }); await refresh(); } catch (e) { toast(e.say); } },
  printOrder: d => { const o = net.orders.find(x => x.id === d.id); if (o) printOut(receipt(`<b class="bigNo">ترابيزة ${o.table}</b><br>${esc(o.by)}، ${stampOf(o.at)}`, o.lines, [])); },
  printBill: async d => { const b = await readBill(d.id); shut(); printBill(b); },
  printTable: () => { const n = cur(), l = linesOf(n); printOut(receipt(`حساب ترابيزة ${n}<br>${stampOf(Date.now())}`, l, [['الإجمالي', money(sumLines(l))]], 'الحساب لسه ما اتدفعش')); },
  member: d => memberBox(d), nextUrl: () => { urlAt++; render(); },
  delMember: d => confirmBox('تمسح الشخص ده؟', 'مش هيقدر يدخل تاني. اللي سجّله قبل كده هيفضل زي ما هو.', 'امسحه', () => talk('user', { id: d.id, gone: true }, 'اتمسح')),
  undevice: d => confirmBox('تشيل الجهاز؟', 'هيخرج من البرنامج، ولازم يدخل بالرقم السري من جديد.', 'شيله', () => talk('undevice', { id: d.id }, 'الجهاز اتشال')),
  copyCode: async d => { try { await navigator.clipboard.writeText(d.v); toast('الكود اتنسخ'); } catch { toast('ما اتنسخش، اكتبه بإيدك'); } },
  add: d => {
    const m = S.menu.find(x => x.id === d.id); if (!m) return;
    if (m.off) return toast(`${m.name} خلص دلوقتي`);
    if (net) { if (m.price === null) return toast(boss() ? 'حط سعر الصنف من المنيو الأول' : 'الصنف ده لسه من غير سعر'); setDraft(cur(), m.id, 1); return render(); }
    if (m.price !== null) return addItem(cur(), m.id);
    if (!boss()) return toast('الصنف ده لسه من غير سعر');
    show(`<form class="stack" data-form="price" data-id="${m.id}"><h2>سعر ${esc(m.name)}</h2><label>السعر بالجنيه<input name="price" inputmode="decimal" required autofocus></label><p class="soft">هيتحفظ في المنيو ومش هنسألك عليه تاني.</p><div class="duo"><button class="btn">احفظ ونزّله</button>${cancelBtn}</div></form>`);
  },
  shiftStart: () => shiftStartBox(), shiftEnd: () => shiftEndBox(), shift: d => shiftBox(+d.i),
  printShift: async d => { const c = await dayInfo(viewDay()), x = shiftsOf(c)[+d.i], T = shiftSum(c, x); shut(); printOut(receipt(`وردية ${esc(x.by)}<br>${stampOf(x.start)}<br>${stampOf(x.end.at)}`, [], [['استلم', money(x.open)], ['مبيعات كاش', money(T.cash)], ['تحصيل آجل', money(T.got)], ['مصروفات', money(T.drawer)], ['المفروض', money(x.end.expected)], ['اتعدّ', money(x.end.counted)], ['النتيجة', gap(x.end.diff)], ['اتورّد', money(x.end.taken)], ['تحويل', money(T.transfer)], ['آجل', money(T.credit)]])); },
  qrMenu: () => qrBox(),
  printQr: () => { const one = `<div class="tent"><h1>${esc(S.settings.name || 'المنيو')}</h1>${qrSvg(qrText)}<p>صوّر الكود وشوف المنيو والأسعار</p>${qrMode === 'wifi' ? '<small>ادخل على واي فاي المكان الأول</small>' : ''}</div>`; shut(); printOut(one.repeat(6), 'a4'); },
  saveQr: () => { const q = Pack.qr(0, 'L'); q.addData(qrText, 'Byte'); q.make(); const n = q.getModuleCount(), k = 12, c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = (n + 8) * k; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#000'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect((x + 4) * k, (y + 4) * k, k, k); const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'menu-qr.png'; a.click(); },
  client: d => clientBox(d.id), collect: d => collectBox(d.id),
  delClient: d => confirmBox('تمسح الزبون؟', 'هيختفي من قايمة الزباين. الفواتير القديمة مش هتتأثر.', 'امسحه', async () => { if (await save((st, c) => { if (!c.client || c.client.balance) stop('الزبون ده لسه عليه حساب'); c.client.gone = true; c.out.push(['clients', c.client]); }, 'الزبون اتمسح', '', d.id)) go('#/clients'); }),
  voidPay: d => confirmBox('تلغي الدفعة؟', `${money(+d.sum)} هترجع على حساب الزبون.`, 'الغيها', () => save((st, c) => {
    mustOpen(c); const m = c.pays.find(x => x.id === d.id); if (!m) stop('الدفعة دي اتلغت قبل كده');
    m.void = true; c.client.balance += m.amount; c.out.push(['ledger', m], ['clients', c.client]);
  }, 'الدفعة اتلغت', d.day, d.client)),
  log: () => logCard().catch(e => toast(e.say)),
  setLock: () => show(`<form class="stack" data-form="setLock"><h2>رقم سري لصاحب المكان</h2><label>الرقم (من 4 لـ 8 أرقام)<input name="pin" type="password" inputmode="numeric" autocomplete="new-password" maxlength="8" required></label><label>اكتبه تاني<input name="pin2" type="password" inputmode="numeric" autocomplete="new-password" maxlength="8" required></label><div class="duo"><button class="btn">احفظ</button>${cancelBtn}</div></form>`),
  dropLock: () => confirmBox('تلغي الرقم السري؟', 'أي حد ماسك التليفون هيقدر يفتح المبيعات ويغيّر الأسعار.', 'الغيه', () => save(st => { delete st.settings.lock; }, 'الرقم اتلغى')),
  lockNow: () => { unlocked = false; saleDay = null; shut(); go('#/'); toast('اتقفل على صاحب المكان'); },
  unlock: () => show(`<form class="stack" data-form="unlock"><h2>دخول صاحب المكان</h2><label>الرقم السري<input name="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="12" required autofocus></label><p class="soft">نسيته؟ اكتب كود الطوارئ اللي ظهرلك وقت ما عملت الرقم.</p><div class="duo"><button class="btn">دخول</button>${cancelBtn}</div></form>`),
  look: () => { pics = !pics; try { localStorage.setItem('oblack-view', pics ? 'pics' : 'mini'); } catch { } render(); },
  filter: d => { filter = d.f; render(); },
  undo: d => { const n = cur(); if (net) { setDraft(n, d.id, -1); return render(); } save(st => { const l = st.open[n] && [...st.open[n].lines].reverse().sort((a, b) => a.free - b.free).find(x => x.itemId === d.id); if (l) { takeFrom(st, n, l.id, 1); dropIfEmpty(st, n); } }); },
  expense: d => expenseBox(d.id), quick: d => { const f = dlg.querySelector('form'); f.elements.name.value = d.q; f.elements.amount.focus(); },
  delExpense: d => { const day = viewDay(); confirmBox('تمسح المصروف؟', 'هيتشال من حساب اليوم ده.', 'امسحه', () => save((st, c) => { mustOpen(c); c.rec.expenses = c.rec.expenses.filter(e => e.id !== d.id); }, 'المصروف اتمسح', day)); },
  opening: async () => { const c = await dayInfo(viewDay()); show(`<form class="stack" data-form="opening" data-day="${viewDay()}"><h2>فكة أول اليوم</h2><label>كان في الدرج كام قبل ما تبدأ؟<input name="amount" inputmode="decimal" required value="${c.opening / 100}"></label><div class="duo"><button class="btn">احفظ</button>${cancelBtn}</div></form>`); },
  closeDay: () => closeBox(),
  reopen: () => { const day = viewDay(); confirmBox('تفتح اليوم تاني؟', 'التقفيل هيتلغي وهتحتاج تعدّ الدرج وتقفّل من جديد.', 'افتحه', () => save((st, c) => { c.rec.close = null; }, 'اليوم اتفتح', day)); },
  inc: d => { const n = cur(); save(st => { const l = st.open[n] && st.open[n].lines.find(x => x.id === d.id); if (l) l.qty++; }); },
  dec: d => {
    const n = cur(), l = linesOf(n).find(x => x.id === d.id); if (!l) return;
    const f = () => save((st, c) => { takeFrom(st, n, d.id, 1); dropIfEmpty(st, n); if (net) c.out.push(['orders', { id: uid(), table: n, lines: [{ name: l.name, qty: 1, note: '' }] }]); });
    l.qty > 1 && !net ? f() : confirmBox('تشيل الصنف؟', `${l.qty > 1 ? 'واحد ' : ''}${l.name} هيتشال من حساب ترابيزة ${n}.${net ? ' وهيتسجل باسمك.' : ''}`, 'شيله', f);
  },
  free: d => { const n = cur(); save(st => { const l = takeFrom(st, n, d.id, 1); addTo(st.open[n].lines, l, 1, !l.free); }); },
  pay: () => payBox(cur(), false), split: () => payBox(cur(), true),
  pickInc: d => bump(d.id, 1), pickDec: d => bump(d.id, -1),
  move: () => {
    const n = cur(); let b = '';
    for (let i = 1; i <= S.settings.tables; i++) if (i !== n) b += `<button class="${S.open[i] ? 'busy' : ''}" data-act="moveTo" data-to="${i}" aria-label="ترابيزة ${i}${S.open[i] ? ' مشغولة' : ''}">${i}</button>`;
    show(`<h2>انقل ترابيزة ${n} لفين؟</h2>${b ? `<p class="soft">الأرقام الملوّنة مشغولة. لو اخترت واحدة منهم الحسابين هيتجمعوا.</p><br><div class="picks">${b}</div>` : '<p>مفيش ترابيزات تانية.</p>'}<br>${cancelBtn}`);
  },
  moveTo: d => {
    const from = cur(), to = +d.to;
    const f = async () => { shut(); if (await save(st => {
      const a = st.open[from]; if (!a) stop('الترابيزة دي اتقفلت');
      const b = st.open[to];
      if (!b) st.open[to] = a; else { a.lines.forEach(l => addTo(b.lines, l, l.qty, l.free)); b.openedAt = Math.min(a.openedAt, b.openedAt); }
      delete st.open[from];
    }, `الحساب بقى على ترابيزة ${to}`)) location.replace('#/t/' + to + '/bill'); };
    S.open[to] ? confirmBox('تجمع الحسابين؟', `ترابيزة ${to} عليها ${money(sumLines(linesOf(to)))}. الحسابين هيبقوا حساب واحد.`, 'اجمعهم', f) : f();
  },
  period: d => { period = d.p; render(); },
  day: d => { const x = fromKey(saleDay || bizDay()), rep = location.hash === '#/sales'; if (rep && period === 'month') { x.setDate(1); x.setMonth(x.getMonth() + +d.d); } else x.setDate(x.getDate() + +d.d * (rep && period === 'week' ? 7 : 1)); const k = dayKey(x); saleDay = k >= bizDay() ? null : k; render(); },
  bill: d => billBox(d.id),
  voidBill: async d => { const b = await readBill(d.id); if (b) confirmBox('تلغي الفاتورة؟', `فاتورة ${b.no} هتتشال من المبيعات وتفضل ظاهرة كملغية.`, 'الغيها', () => save((st, c) => {
    mustOpen(c); const now = c.bills.find(x => x.id === b.id); if (!now || now.void) stop('الفاتورة دي اتلغت قبل كده');
    const gone = { ...now, void: true, voidAt: Date.now() };
    if (c.client) { c.client.balance -= now.total; c.out.push(['clients', c.client], ['ledger', debtOf(gone)]); }
    return gone;
  }, 'الفاتورة اتلغت', b.day, b.client)); },
  item: d => itemBox(S.menu.find(m => m.id === d.id)),
  delItem: d => { const m = S.menu.find(x => x.id === d.id); confirmBox('تمسح الصنف؟', `${m.name} هيتشال من المنيو. الحسابات القديمة مش هتتأثر.`, 'امسحه', () => save(st => { st.menu = st.menu.filter(x => x.id !== d.id); }, 'الصنف اتمسح')); },
  backup: async () => {
    await queue;
    const { bills, days, clients, ledger } = net ? await net.api('export') : { bills: await readAll('bills'), days: await readAll('days'), clients: await readAll('clients'), ledger: await readAll('ledger') };
    const url = URL.createObjectURL(new Blob([JSON.stringify({ app: 'nibrix-cafe', v: 3, state: S, bills, days, clients, ledger })], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = `oblack-backup-${dayKey(new Date())}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 5000);
  },
  restore: () => $('#file').click(),
  update: () => { if (waiting) waiting.postMessage('go'); }
};
function bump(id, by) { const l = linesOf(payTable).find(x => x.id === id), q = Math.min(l.qty, Math.max(0, picks.get(id) + by)); picks.set(id, q); dlg.querySelector(`[data-q="${id}"]`).textContent = q; due(); }

const FORM = {
  setLock: async f => {
    const pin = latin(f.pin.value); if (!/^\d{4,8}$/.test(pin)) return toast('الرقم السري من 4 لـ 8 أرقام'); if (weakPin(pin)) return toast('الرقم ده سهل يتخمّن، اختار غيره'); if (pin !== latin(f.pin2.value)) return toast('الرقمين مش زي بعض');
    const salt = hex(crypto.getRandomValues(new Uint8Array(16))), rescue = [...crypto.getRandomValues(new Uint8Array(12))].map(x => x % 10).join('');
    const lock = { salt, hash: await pinHash(pin, salt), rescue: await pinHash(rescue, salt) };
    unlocked = true;
    if (await save(st => { st.settings.lock = lock; })) { arm(); show(`<h2>الرقم اتحفظ</h2><p>اكتب كود الطوارئ ده في ورقة وشيله في مكان أمين. لو نسيت الرقم، هو اللي هيفتحلك. مش هيظهر تاني.</p><p class="pairNo code" dir="ltr">${rescue.replace(/(\d{4})(?=\d)/g, '$1 ')}</p><br><button class="btn wide" data-act="shut">كتبته</button>`); }
  },
  unlock: async f => {
    const t = tries.get(), wait = t.n >= 5 ? Math.min(60, 2 ** (t.n - 5)) * 60000 - (Date.now() - t.at) : 0; if (wait > 0) return toast(`محاولات كتير غلط. جرّب بعد ${Math.ceil(wait / 60000)} دقيقة`);
    const pin = latin(f.pin.value).replace(/\s/g, ''), l = S.settings.lock, h = await pinHash(pin, l.salt);
    if (h === l.hash || h === l.rescue) { tries.set({ n: 0, at: 0 }); unlocked = true; shut(); await render(); arm(); return h === l.rescue ? ACT.setLock() : toast('أهلًا بيك'); }
    tries.set({ n: t.n + 1, at: Date.now() }); f.pin.value = ''; f.pin.focus(); toast('الرقم غلط');
  },
  shiftStart: async (f, d) => {
    const open = toPiastres(f.open.value), by = net ? net.user.name : f.by.value.trim(); if (open === null) return toast('اكتب مبلغ صحيح'); if (!by) return toast('اكتب الاسم');
    if (await save((st, c) => { mustOpen(c); if (active(c)) stop(`الدرج مع ${active(c).by}`); if (!shiftsOf(c).length) c.rec.opening = open; c.rec.shifts = [...shiftsOf(c), { id: uid(), by, start: Date.now(), open, end: null }]; }, '', d.day)) { shut(); toast('الدرج بقى معاك'); }
  },
  shiftEnd: async (f, d) => {
    const counted = toPiastres(f.counted.value), taken = f.taken.value.trim() ? toPiastres(f.taken.value) : 0; if (counted === null || taken === null) return toast('اكتب مبلغ صحيح'); if (taken > counted) return toast('المبلغ أكبر من اللي في الدرج');
    let diff = 0;
    if (await save((st, c) => { mustOpen(c); const a = active(c); if (!a) stop('الوردية دي اتسلّمت'); const e = shiftSum(c, a).expected; diff = counted - e; a.end = { at: Date.now(), expected: e, counted, taken, diff, by: net ? net.user.name : '' }; }, '', d.day)) { shut(); toast('الدرج اتسلّم، ' + gap(diff)); }
  },
  pair: async f => { try { await net.pair(latin(f.code.value)); location.reload(); } catch (e) { toast(e.say); } },
  setup: async f => {
    const tables = toInt(f.tables.value), pin = latin(f.pin.value), st = fresh();
    if (!tables || tables > 200) return toast('عدد الترابيزات من 1 لـ 200'); if (!/^\d{6,8}$/.test(pin)) return toast('رقم صاحب المكان من 6 لـ 8 أرقام'); if (pin !== latin(f.pin2.value)) return toast('الرقمين مش زي بعض');
    Object.assign(st.settings, { name: f.name.value.trim(), tables });
    try { await net.api('setup', { owner: f.owner.value, pin, state: st }); location.reload(); } catch (e) { toast(e.say); }
  },
  login: async (f, d) => { try { net.keep((await net.api('login', { id: d.id, pin: latin(f.pin.value) })).session); location.hash = ''; location.reload(); } catch (e) { f.pin.value = ''; f.pin.focus(); toast(e.say); } },
  reset: async f => { try { await net.api('license', { key: f.key.value, pin: latin(f.pin.value) }); shut(); toast('الرقم اتغيّر، ادخل بيه'); } catch (e) { toast(e.say); } },
  license: async f => { if (await talk('license', { key: f.key.value }, 'البرنامج اتفعّل')) { await refresh(); } },
  member: async (f, d) => talk('user', { id: d.id, name: f.name.value, role: f.role ? f.role.value : '', pin: latin(f.pin.value) }, 'اتحفظ'),
  send: async (f, d) => {
    const n = +d.table, x = draftOf(n); for (const id in x) { const i = f['n_' + id]; if (i) x[id].note = i.value.trim(); } keepDraft();
    const items = Object.entries(x).filter(([id]) => S.menu.some(m => m.id === id)).map(([id, v]) => ({ id, qty: v.qty, note: v.note }));
    try { await net.api('order', { key: d.key, table: n, items }); delete draft[n]; keepDraft(); shut(); go('#/'); await refresh(); toast(`طلب ترابيزة ${n} اتبعت`); } catch (e) { toast(e.say); }
  },
  client: async (f, d) => {
    const name = f.name.value.trim(), phone = cleanPhone(f.phone.value), old = f.old && f.old.value.trim() ? toPiastres(f.old.value) : 0;
    if (!name) return toast('اكتب اسم الزبون'); if (!phoneOk(phone)) return toast('رقم الموبايل مش مظبوط'); if (old === null) return toast('اكتب مبلغ صحيح');
    if (await nameTaken(name, d.id)) return toast('فيه زبون بنفس الاسم');
    const ok = await save((st, c) => {
      const cl = c.client || newClient(name, phone); Object.assign(cl, { name, phone }); cl.balance += old; c.out.push(['clients', cl]);
      if (old) c.out.push(['ledger', { id: uid(), client: cl.id, type: 'old', amount: old, method: 'credit', day: bizDay(), at: Date.now(), void: false }]);
    }, '', '', d.id);
    if (ok) { shut(); toast('الزبون اتحفظ'); }
  },
  collect: async (f, d) => {
    const amount = toPiastres(f.amount.value), method = f.method.value, now = Date.now(), day = bizDay(now);
    if (!amount) return toast('اكتب مبلغ صحيح');
    const ok = await save((st, c) => { mustOpen(c); mustShift(c); if (amount > c.client.balance) stop(`المبلغ أكبر من اللي عليه (${money(c.client.balance)})`); c.client.balance -= amount; c.out.push(['clients', c.client], ['ledger', payOf(d.id, amount, method, day, now, shiftId(c))]); }, '', day, d.id);
    if (ok) { shut(); toast(`الدفعة اتسجلت: ${money(amount)}`); }
  },
  expense: async (f, d) => {
    const name = f.name.value.trim(), amount = toPiastres(f.amount.value), drawer = f.from.value === 'in';
    if (!name) return toast('اكتب المصروف على إيه'); if (!amount) return toast('اكتب مبلغ صحيح');
    if (await save((st, c) => { mustOpen(c); const e = c.rec.expenses.find(x => x.id === d.id); if (e) Object.assign(e, { name, amount, drawer }); else { if (drawer) mustShift(c); c.rec.expenses.push({ id: uid(), name, amount, drawer, shift: shiftId(c), at: Date.now() }); } }, '', d.day)) { shut(); toast('المصروف اتحفظ'); }
  },
  opening: async (f, d) => {
    const v = toPiastres(f.amount.value); if (v === null) return toast('اكتب مبلغ صحيح');
    if (await save((st, c) => { mustOpen(c); c.rec.opening = v; }, '', d.day)) { shut(); toast('الفكة اتحفظت'); }
  },
  closeDay: async (f, d) => {
    const counted = toPiastres(f.counted.value), leave = f.leave.value.trim() ? toPiastres(f.leave.value) : 0;
    if (counted === null || leave === null) return toast('اكتب مبلغ صحيح'); if (leave > counted) return toast('الفكة أكبر من اللي في الدرج');
    if (await save((st, c) => { mustOpen(c); const T = totals(c), a = active(c); c.rec.opening = c.opening; if (a) a.end = { at: Date.now(), expected: shiftSum(c, a).expected, counted, taken: 0, diff: counted - shiftSum(c, a).expected, by: '' }; c.rec.close = { at: Date.now(), expected: T.expected, counted, leave, diff: counted - T.expected }; }, '', d.day)) { shut(); toast('اليوم اتقفل، ' + gap(counted - closing)); }
  },
  price: async (f, d) => {
    const p = toPiastres(f.price.value); if (!p) return toast('اكتب سعر صحيح');
    const n = cur();
    if (await save(st => { const m = st.menu.find(x => x.id === d.id); if (m) m.price = p; })) { shut(); addItem(n, d.id); }
  },
  item: async (f, d) => {
    const name = f.name.value.trim(), c = f.cat.value.trim(), price = toPiastres(f.price.value);
    if (!name || !c) return toast('اكتب الاسم والقسم'); if (!price) return toast('اكتب سعر صحيح');
    if (S.menu.some(m => m.name === name && m.id !== d.id)) return toast('الصنف ده موجود في المنيو');
    if (await save(st => { const m = st.menu.find(x => x.id === d.id); const off = f.off.checked; if (m) Object.assign(m, { name, cat: c, price, off }); else st.menu.push({ id: uid(), name, cat: c, price, off }); })) { shut(); toast('الصنف اتحفظ'); }
  },
  pay: async f => {
    const { d, total } = due(); if ($('#payBtn').disabled) return;
    const n = payTable, chosen = [...picks], method = f.method ? f.method.value : 'cash', credit = method === 'credit';
    let who = '', person = null, paid = 0;
    if (credit) {
      if (!total) return toast('مفيش مبلغ يتسجل آجل');
      who = f.client.value;
      if (who === 'new' || f.client.options.length === 1) {
        const name = f.cname.value.trim(), phone = cleanPhone(f.cphone.value); who = '';
        if (!name) return toast('اكتب اسم الزبون'); if (!phoneOk(phone)) return toast('رقم الموبايل مش مظبوط');
        if (await nameTaken(name)) return toast('فيه زبون بنفس الاسم، اختاره من القايمة');
        person = newClient(name, phone);
      } else if (!who) return toast('اختار الزبون');
      paid = f.now.value.trim() ? toPiastres(f.now.value) : 0;
      if (paid === null) return toast('اكتب مبلغ صحيح'); if (paid >= total) return toast('لو هيدفع كله اختار كاش');
    }
    $('#payBtn').disabled = true;
    const now = Date.now(), b = await save((st, c) => {
      const bill = closeBill(st, c, now, n, chosen, d, method);
      if (credit) {
        const cl = c.client || (person && { ...person }); if (!cl) stop('الزبون ده مش موجود');
        Object.assign(bill, { client: cl.id, clientName: cl.name }); cl.balance += bill.total - paid;
        c.out.push(['clients', cl], ['ledger', debtOf(bill)]); if (paid) c.out.push(['ledger', payOf(cl.id, paid, 'cash', bill.day, now + 1, bill.shift)]);
      }
      return bill;
    }, '', bizDay(now), who);
    shut(); if (!b) return;
    toast(credit ? `اتسجّل ${money(b.total - paid)} على ${b.clientName}` : `اتدفع ${money(b.total)}، فاتورة ${b.no}`);
    if (!S.open[n]) go('#/');
    /* الانتقال للرئيسية بيقفل أي نافذة، فنستنى يخلص الأول */
    if (net && S.settings.askPrint !== false) await new Promise(r => setTimeout(r, 120)), show(`<h2>${credit ? 'اتسجّل آجل' : 'تم الدفع'}</h2><div class="row total"><span>فاتورة ${b.no}</span><b>${money(b.total)}</b></div><div class="duo"><button class="btn" data-act="printBill" data-id="${b.id}">اطبع الفاتورة</button><button class="btn alt" data-act="shut">من غير طباعة</button></div>`);
  },
  settings: f => {
    const areas = []; for (let i = 0; i < 4; i++) { const n = f['an' + i].value.trim(), k = f['ac' + i].value.trim(); if (!n && !k) continue; if (!n || !toInt(k)) return toast('اكتب اسم القسم وعدد ترابيزاته'); areas.push({ name: n, count: toInt(k) }); }
    const tables = areas.length ? areas.reduce((a, x) => a + x.count, 0) : toInt(f.tables.value), name = f.name.value.trim(), dayStart = +f.dayStart.value, shifts = f.shifts.checked;
    if (!tables || tables > 200) return toast('عدد الترابيزات من 1 لـ 200');
    save(st => { const last = Math.max(0, ...Object.keys(st.open).map(Number)); if (last > tables) stop(`ترابيزة ${last} عليها حساب مفتوح، اقفله الأول`); Object.assign(st.settings, { name, tables, dayStart, areas, shifts }, f.askPrint ? { askPrint: f.askPrint.checked } : {}); }, 'الإعدادات اتحفظت');
  }
};

/* ---------- رجوع نسخة ---------- */
const whole = x => Number.isSafeInteger(x) && x >= 0, str = x => typeof x === 'string', idOk = x => str(x) && /^[a-z0-9]+$/.test(x);
const lineOk = (l, id) => l && (!id || idOk(l.id)) && idOk(l.itemId) && str(l.name) && whole(l.price) && whole(l.qty) && l.qty > 0 && typeof l.free === 'boolean';
const dayOk = d => /^\d{4}-\d\d-\d\d$/.test(d.day) && (d.opening === null || whole(d.opening)) && d.expenses.every(e => idOk(e.id) && str(e.name) && whole(e.amount) && typeof e.drawer === 'boolean' && whole(e.at))
  && (d.shifts === undefined || d.shifts.every(x => idOk(x.id) && str(x.by) && whole(x.start) && whole(x.open) && (x.end === null || whole(x.end.at) && whole(x.end.counted) && whole(x.end.taken) && Number.isSafeInteger(x.end.expected) && Number.isSafeInteger(x.end.diff))))
  && (d.close === null || whole(d.close.at) && whole(d.close.counted) && whole(d.close.leave) && Number.isSafeInteger(d.close.expected) && Number.isSafeInteger(d.close.diff));
function creditOk(x) {
  const bal = {};
  return x.clients.every(c => { bal[c.id] = 0; return idOk(c.id) && str(c.name) && str(c.phone) && phoneOk(c.phone) && typeof c.gone === 'boolean' && Number.isSafeInteger(c.balance); })
    && x.ledger.every(m => { if (!(m.client in bal)) return false; if (!m.void) bal[m.client] += m.type === 'pay' ? -m.amount : m.amount; return idOk(m.id) && whole(m.amount) && whole(m.at) && /^\d{4}-\d\d-\d\d$/.test(m.day) && typeof m.void === 'boolean' && (m.type === 'debt' ? idOk(m.bill) && whole(m.no) && whole(m.table) : m.type === 'old' || m.type === 'pay' && ['cash', 'transfer'].includes(m.method)); })
    && x.clients.every(c => c.balance === bal[c.id]);
}
function validBackup(x) {
  try {
    const s = x.state, g = s.settings;
    return x.app === 'nibrix-cafe' && (x.v === 1 || [2, 3].includes(x.v) && x.days.every(dayOk)) && (x.v < 3 || creditOk(x)) && str(g.name) && (g.lock === undefined || ['salt', 'hash', 'rescue'].every(k => /^[a-f0-9]{32,64}$/.test(g.lock[k]))) && whole(g.tables) && g.tables > 0 && g.tables <= 200 && whole(g.dayStart) && g.dayStart < 24 && whole(s.nextNo) && (g.areas === undefined || g.areas.every(a => str(a.name) && whole(a.count) && a.count > 0) && (!g.areas.length || g.areas.reduce((t, a) => t + a.count, 0) === g.tables))
      && s.menu.every(m => idOk(m.id) && str(m.name) && str(m.cat) && (m.price === null || whole(m.price)))
      && Object.entries(s.open).every(([n, t]) => +n >= 1 && +n <= g.tables && whole(t.openedAt) && t.lines.length && t.lines.every(l => lineOk(l, true)))
      && x.bills.every(b => idOk(b.id) && whole(b.no) && whole(b.table) && whole(b.total) && whole(b.subtotal) && whole(b.discount) && whole(b.closedAt) && /^\d{4}-\d\d-\d\d$/.test(b.day) && (['cash', 'transfer'].includes(b.method) || x.v === 3 && b.method === 'credit' && str(b.clientName) && x.clients.some(c => c.id === b.client)) && b.lines.every(l => lineOk(l)));
  } catch { return false; }
}
document.addEventListener('change', async e => {
  if (e.target.id !== 'file' || !e.target.files[0]) return;
  let x; try { x = JSON.parse(await e.target.files[0].text()); } catch { } e.target.value = '';
  if (!validBackup(x)) return toast('الملف ده مش نسخة احتياطية سليمة');
  confirmBox('ترجّع النسخة؟', `النسخة فيها ${x.bills.length} فاتورة. كل البيانات اللي على الجهاز دلوقتي هتتشال ويتحط مكانها النسخة دي.`, 'رجّعها', async () => {
    try {
      await queue;
      if (net) { await net.api('restore', { state: x.state, bills: x.bills, days: x.days || [], clients: x.clients || [], ledger: x.ledger || [] }); S = await net.pull(); go('#/'); return toast('النسخة رجعت'); }
      const t = db.transaction(['kv', 'bills', 'days', 'clients', 'ledger'], 'readwrite'), done = finish(t);
      for (const k of ['clients', 'ledger']) { t.objectStore(k).clear(); (x[k] || []).forEach(v => t.objectStore(k).put(v)); }
      t.objectStore('days').clear(); (x.days || []).forEach(d => t.objectStore('days').put(d));
      t.objectStore('kv').put(x.state, 'state'); t.objectStore('bills').clear(); x.bills.forEach(b => t.objectStore('bills').put(b));
      await done; S = x.state; go('#/'); toast('النسخة رجعت');
    } catch { toast('النسخة ما رجعتش، بياناتك زي ما هي'); }
  });
});

/* ---------- التشغيل ---------- */
document.addEventListener('click', e => { if (e.target === dlg) return shut(); const b = e.target.closest('[data-act]'); if (b && !b.disabled) { if (OWNER.has(b.dataset.act) && !boss()) return toast('دي محتاجة صاحب المكان'); ACT[b.dataset.act](b.dataset); } });
let sending = false;
document.addEventListener('submit', async e => { e.preventDefault(); if (sending) return; sending = true; try { await FORM[e.target.dataset.form](e.target.elements, e.target.dataset); } finally { sending = false; } });
document.addEventListener('input', e => { if (['discount', 'method', 'client'].includes(e.target.name) && dlg.querySelector('[data-form=pay]')) due();
  if (e.target.name === 'counted') { const v = toPiastres(e.target.value); $('#gap').textContent = v === null ? '' : gap(v - closing); $('#gap').classList.toggle('bad', v !== null && v < closing); }
  if (e.target.name === 'qrMode') qrBox(e.target.value);
  if (e.target.id === 'find') { const q = e.target.value.trim(); let any = false; document.querySelectorAll('.group').forEach(g => { let seen = false; g.querySelectorAll('.edit').forEach(b => { b.hidden = !b.dataset.name.includes(q); if (!b.hidden) seen = any = true; }); g.hidden = !seen; }); $('#none').hidden = any; }
});
addEventListener('hashchange', () => { shut(); render(); scrollTo(0, 0); });
/* جهاز تاني غيّر حاجة: هات الجديد، ولو فيه نافذة مفتوحة استنى لما تتقفل */
let late = false, pulling = null;
async function refresh() {
  if (pulling) { late = true; return pulling; }
  pulling = (async () => { try { do { late = false; await queue; S = await net.pull(); } while (late); } catch { } })();
  await pulling; pulling = null;
  const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes((document.activeElement || {}).tagName) && !dlg.contains(document.activeElement);
  if (dlg.open || typing) { stale = true; navFor(); } else { stale = false; await render(); }
}
let stale = false;
if (net) { dlg.addEventListener('close', () => { if (stale) { stale = false; render(); } }); document.addEventListener('focusout', () => setTimeout(() => { if (stale && !dlg.open && !['INPUT', 'TEXTAREA', 'SELECT'].includes((document.activeElement || {}).tagName)) { stale = false; render(); } }, 200)); }
const atHome = () => !location.hash || location.hash === '#/';
setInterval(() => { if (S && (atHome() || location.hash === '#/orders' || role() === 'bar') && !dlg.open && !document.hidden) render(); }, 30000);
document.addEventListener('visibilitychange', async () => { if (net && net.user && !document.hidden) return refresh();
  if (document.hidden || !db || dlg.open || ['#/settings', '#/menu', '#/clients'].includes(location.hash)) return; await queue; S = await ask(db.transaction('kv').objectStore('kv').get('state')); render(); });

let waiting = null;
function watchUpdates() {
  if (!('serviceWorker' in navigator)) return;
  const had = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !reloaded) { reloaded = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js').then(reg => {
    const flag = w => { waiting = w; $('#update').hidden = false; };
    if (reg.waiting && had) flag(reg.waiting);
    reg.addEventListener('updatefound', () => { const w = reg.installing; w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) flag(w); }); });
  }).catch(() => {});
}
(async () => {
  try {
    if (net) { S = await net.boot(); await render(); arm(); net.listen(() => refresh()); return; }
    db = await openDb();
    const t = db.transaction('kv', 'readwrite'), kv = t.objectStore('kv'), done = finish(t);
    S = await ask(kv.get('state'));
    if (!S) { S = fresh(); kv.put(S, 'state'); }
    await done;
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    await render(); watchUpdates();
  } catch (e) { app.innerHTML = '<div class="empty">البرنامج مش قادر يفتح بياناته. اقفل أي نافذة تانية مفتوحة منه، وافتحه من نافذة عادية مش خفية.</div>'; }
})();
