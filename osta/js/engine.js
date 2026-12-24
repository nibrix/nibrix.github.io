/*! © 2026 Nibrix (nibrix.github.io) — الأسطى | Osta. All rights reserved. Unauthorized copying, modification, redistribution or reverse-engineering is prohibited. */
/* Osta engine: formulas, parts, cutting optimizers, costing. No DOM here. */
(function (root) {
  'use strict';

  // ---------- Safe formula evaluator ----------
  // Supports numbers, variables, + - * / ( ), comparisons, and functions:
  // ceil floor round min max abs if(cond,a,b)
  const FUNCS = {
    ceil: Math.ceil, floor: Math.floor, round: (x, d) => { const p = Math.pow(10, d || 0); return Math.round(x * p) / p; },
    min: Math.min, max: Math.max, abs: Math.abs, sqrt: Math.sqrt,
    if: (c, a, b) => (c ? a : b)
  };

  function tokenize(src) {
    const t = []; let i = 0; const s = String(src).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/×/g, '*').replace(/÷/g, '/').replace(/،/g, ',');
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; t.push({ t: 'n', v: parseFloat(s.slice(i, j)) }); i = j; continue; }
      if (/[A-Za-z_]/.test(c)) { let j = i; while (j < s.length && /[A-Za-z_0-9]/.test(s[j])) j++; t.push({ t: 'id', v: s.slice(i, j) }); i = j; continue; }
      const two = s.slice(i, i + 2);
      if (['>=', '<=', '==', '!='].includes(two)) { t.push({ t: 'op', v: two }); i += 2; continue; }
      if ('+-*/(),<>'.includes(c)) { t.push({ t: 'op', v: c }); i++; continue; }
      throw new Error('رمز غير معروف: ' + c);
    }
    return t;
  }

  function evalFormula(src, vars) {
    if (typeof src === 'number') return src;
    if (src === undefined || src === null || String(src).trim() === '') return 0;
    const tk = tokenize(src); let p = 0;
    const peek = () => tk[p]; const next = () => tk[p++];
    const expect = v => { const x = next(); if (!x || x.v !== v) throw new Error('متوقع ' + v); };
    function cmp() {
      let a = add();
      while (peek() && ['>', '<', '>=', '<=', '==', '!='].includes(peek().v)) {
        const o = next().v, b = add();
        a = o === '>' ? +(a > b) : o === '<' ? +(a < b) : o === '>=' ? +(a >= b) : o === '<=' ? +(a <= b) : o === '==' ? +(a === b) : +(a !== b);
      }
      return a;
    }
    function add() { let a = mul(); while (peek() && (peek().v === '+' || peek().v === '-')) { const o = next().v; const b = mul(); a = o === '+' ? a + b : a - b; } return a; }
    function mul() { let a = un(); while (peek() && (peek().v === '*' || peek().v === '/')) { const o = next().v; const b = un(); a = o === '*' ? a * b : (b === 0 ? 0 : a / b); } return a; }
    function un() { if (peek() && peek().v === '-') { next(); return -un(); } if (peek() && peek().v === '+') { next(); return un(); } return prim(); }
    function prim() {
      const x = next(); if (!x) throw new Error('معادلة ناقصة');
      if (x.t === 'n') return x.v;
      if (x.t === 'id') {
        const name = x.v;
        if (peek() && peek().v === '(') {
          next(); const args = [];
          if (peek() && peek().v !== ')') { args.push(cmp()); while (peek() && peek().v === ',') { next(); args.push(cmp()); } }
          expect(')');
          const f = FUNCS[name.toLowerCase()]; if (!f) throw new Error('دالة غير معروفة: ' + name);
          return f.apply(null, args);
        }
        if (vars && Object.prototype.hasOwnProperty.call(vars, name)) return Number(vars[name]) || 0;
        throw new Error('متغير غير معروف: ' + name);
      }
      if (x.v === '(') { const v = cmp(); expect(')'); return v; }
      throw new Error('صيغة غير صحيحة');
    }
    const v = cmp(); if (p < tk.length) throw new Error('صيغة غير صحيحة');
    return Number.isFinite(v) ? v : 0;
  }

  function checkFormula(src, vars) { try { evalFormula(src, vars); return null; } catch (e) { return e.message; } }

  // ---------- Template expansion ----------
  // tpl: {inputs:[{k,label,def}], derived:[{k,f}], parts:[{name,mat,qty,len}|{name,mat,qty,w,h}], accs:[{mat,qty}], labor:'formula'}
  function buildVars(tpl, vals) {
    const v = {};
    (tpl.inputs || []).forEach(i => { v[i.k] = Number(vals && vals[i.k] !== undefined && vals[i.k] !== '' ? vals[i.k] : i.def) || 0; });
    // old PS door items saved «PN» (عارضة وسط 1/0) before «شكل الضلفة» existed
    if (vals && (vals.DS === undefined || vals.DS === '') && vals.PN !== undefined && (tpl.inputs || []).some(i => i.k === 'DS') && !(tpl.inputs || []).some(i => i.k === 'PN')) v.DS = Number(vals.PN) ? 2 : 1;
    const W = v.W || 0, H = v.H || 0;
    v.A = (W * H) / 10000; // m2
    v.P = (2 * (W + H)) / 100; // m
    (tpl.derived || []).forEach(d => { v[d.k] = evalFormula(d.f, v); });
    return v;
  }

  let tplHook = null; // app-level adjustments (e.g. the craftsman's own labour price)
  function setTplHook(fn) { tplHook = typeof fn === 'function' ? fn : null; }
  function expandItem(tpl, item, materials) {
    if (tplHook) { try { tpl = tplHook(tpl) || tpl; } catch (e) {} }
    const vars = buildVars(tpl, item.vals || {});
    const q = Math.max(1, Number(item.qty) || 1);
    const pieces = []; const accs = []; const errors = [];
    const slotMat = k => { const sl = (tpl.slots || []).find(x => x.k === k); const v = item.acc && item.acc[k] !== undefined ? item.acc[k] : (sl ? sl.def : ''); return v || ''; };
    (tpl.parts || []).forEach(pt0 => {
      let n;
      try { n = Math.round(evalFormula(pt0.qty, vars)) * q; } catch (e) { errors.push(pt0.name + ': ' + e.message); return; }
      if (n <= 0) return;
      const pt = String(pt0.mat || '').charAt(0) === '@' ? Object.assign({}, pt0, { mat: slotMat(pt0.mat.slice(1)) }) : pt0;
      const m = materials[pt.mat];
      if (!m) { errors.push('خامة مش موجودة للجزء: ' + pt.name); return; }
      try {
        if (m.kind === 'bar') {
          const len = round1(evalFormula(pt.len, vars));
          if (len > 0) pieces.push({ mat: pt.mat, name: pt.name, len, qty: n, angle: pt.angle || '', code: pt.code || m.code || '', group: pt.group || '' });
        } else if (m.kind === 'sheet') {
          const w = round1(evalFormula(pt.w, vars)), h = round1(evalFormula(pt.h, vars));
          if (w > 0 && h > 0) pieces.push({ mat: pt.mat, name: pt.name, w, h, qty: n, group: pt.group || '' });
        } else if (m.kind === 'acc') {
          accs.push({ mat: pt.mat, qty: round2(evalFormula(pt.qty, vars)) * q });
        }
      } catch (e) { errors.push(pt.name + ': ' + e.message); }
    });
    (tpl.accs || []).forEach(a => {
      if (!materials[a.mat]) { errors.push('إكسسوار مش موجود'); return; }
      try { const n = round2(evalFormula(a.qty, vars)) * q; if (n > 0) accs.push({ mat: a.mat, qty: n }); } catch (e) { errors.push(e.message); }
    });
    (tpl.slots || []).forEach(sl => {
      if (sl.role === 'mat' || sl.qty === undefined || sl.qty === '') return;
      const mid = item.acc && item.acc[sl.k] !== undefined ? item.acc[sl.k] : sl.def;
      if (!mid) return; if (!materials[mid]) { errors.push('إكسسوار مش موجود: ' + sl.label); return; }
      try { const n = round2(evalFormula(sl.qty, vars)) * q; if (n > 0) accs.push({ mat: mid, qty: n }); } catch (e) { errors.push(sl.label + ': ' + e.message); }
    });
    let labor = 0;
    try { labor = round2(evalFormula(tpl.labor || 0, vars)) * q; } catch (e) { errors.push('المصنعية: ' + e.message); }
    // template warnings: { f: 'condition', msg: 'text with {VAR}' }
    const warnings = [];
    (tpl.warns || []).forEach(w => { try { if (evalFormula(w.f, vars)) warnings.push(String(w.msg).replace(/\{([A-Za-z0-9_]+)\}/g, (m, k) => vars[k] !== undefined ? round2(vars[k]) : m)); } catch (e) { /* ignore */ } });
    return { vars, pieces, accs, labor, errors, warnings };
  }

  // ---------- 1D cutting (bars) ----------
  // pieces: [{len, label}] ; opts: {stock, kerf, remnants:[len], minKeep}
  function cut1D(pieces, opts) {
    const L = Number(opts.stock) || 600, k = Number(opts.kerf) || 0;
    const list = pieces.slice().sort((a, b) => b.len - a.len);
    const bins = []; const tooLong = [];
    (opts.remnants || []).slice().sort((a, b) => a - b).forEach(r => bins.push({ stock: r, remnant: true, pieces: [], used: 0 }));
    for (const pc of list) {
      if (pc.len > L + 1e-9 && !bins.some(b => b.remnant && b.stock >= pc.len)) { tooLong.push(pc); continue; }
      let best = null, bestRest = Infinity;
      for (const b of bins) {
        const need = b.pieces.length ? pc.len + k : pc.len;
        const rest = b.stock - b.used - need;
        if (rest >= -1e-9 && rest < bestRest) { best = b; bestRest = rest; }
      }
      if (!best) { best = { stock: L, remnant: false, pieces: [], used: 0 }; bins.push(best); }
      best.used += best.pieces.length ? pc.len + k : pc.len;
      best.pieces.push(pc);
    }
    const used = bins.filter(b => b.pieces.length);
    const minKeep = Number(opts.minKeep) || 0;
    used.forEach(b => {
      b.rest = round1(b.stock - b.used - (b.pieces.length ? k : 0));
      if (b.rest < 0) b.rest = 0;
      b.keep = b.rest >= minKeep && minKeep > 0;
    });
    const newBars = used.filter(b => !b.remnant).length;
    const usedRemnants = used.filter(b => b.remnant).map(b => b.stock);
    const totalStock = used.reduce((s, b) => s + b.stock, 0);
    const totalPieces = used.reduce((s, b) => s + b.pieces.reduce((x, p) => x + p.len, 0), 0);
    const kept = used.filter(b => b.keep).reduce((s, b) => s + b.rest, 0);
    return {
      bins: used, newBars, usedRemnants, tooLong,
      totalLen: round1(totalPieces), wastePct: totalStock ? round1((totalStock - totalPieces - kept) / totalStock * 100) : 0,
      keptRemnants: used.filter(b => b.keep).map(b => b.rest)
    };
  }

  // ---------- 2D cutting (sheets), guillotine best-short-side-fit ----------
  // pieces: [{w,h,label}] ; opts: {W,H,kerf,rotate}
  const SORTS = [
    (a, b) => Math.max(b.w, b.h) - Math.max(a.w, a.h) || (b.w * b.h - a.w * a.h),
    (a, b) => b.w * b.h - a.w * a.h,
    (a, b) => b.h - a.h || b.w - a.w,
    (a, b) => b.w - a.w || b.h - a.h
  ];
  function cut2D(pieces, opts) {
    let best = null;
    for (let si = 0; si < SORTS.length; si++) for (let sp = 0; sp < 4; sp++) for (let fit = 0; fit < 2; fit++) {
      const r = cut2DOnce(pieces, opts, SORTS[si], sp, fit);
      const lastPct = r.sheets.length ? r.sheets[r.sheets.length - 1].pct : 0;
      if (!best || r.count < best.count || (r.count === best.count && lastPct < best._last)) { best = r; best._last = lastPct; }
    }
    delete best._last; return best;
  }
  function cut2DOnce(pieces, opts, sorter, splitRule, fitRule) {
    const SW = Number(opts.W) || 244, SH = Number(opts.H) || 122, k = Number(opts.kerf) || 0, rot = opts.rotate !== false;
    const list = pieces.slice().sort(sorter);
    const sheets = []; const tooBig = [];
    const fits = (pw, ph, fr) => pw <= fr.w + 1e-9 && ph <= fr.h + 1e-9;
    function place(sheet, fr, idx, pw, ph, pc, r) {
      sheet.parts.push({ x: fr.x, y: fr.y, w: pw, h: ph, label: pc.label, rot: r, ow: pc.w, oh: pc.h });
      sheet.free.splice(idx, 1);
      const rw = fr.w - pw - k, rh = fr.h - ph - k;
      // split along the shorter leftover to keep big rectangles
      const horiz = splitRule === 0 ? rw < rh : splitRule === 1 ? rw >= rh : splitRule === 2;
      if (horiz) {
        if (rw > 0) sheet.free.push({ x: fr.x + pw + k, y: fr.y, w: rw, h: ph });
        if (rh > 0) sheet.free.push({ x: fr.x, y: fr.y + ph + k, w: fr.w, h: rh });
      } else {
        if (rw > 0) sheet.free.push({ x: fr.x + pw + k, y: fr.y, w: rw, h: fr.h });
        if (rh > 0) sheet.free.push({ x: fr.x, y: fr.y + ph + k, w: pw, h: rh });
      }
    }
    for (const pc of list) {
      const canNormal = pc.w <= SW && pc.h <= SH, canRot = rot && pc.h <= SW && pc.w <= SH;
      if (!canNormal && !canRot) { tooBig.push(pc); continue; }
      let best = null;
      for (const s of sheets) {
        s.free.forEach((fr, i) => {
          const tryFit = (pw, ph, r) => {
            if (!fits(pw, ph, fr)) return;
            const score = fitRule === 0 ? Math.min(fr.w - pw, fr.h - ph) : fr.w * fr.h - pw * ph;
            const score2 = Math.max(fr.w - pw, fr.h - ph);
            if (!best || score < best.score || (score === best.score && score2 < best.score2)) best = { s, i, fr, pw, ph, r, score, score2 };
          };
          tryFit(pc.w, pc.h, false); if (rot && pc.w !== pc.h) tryFit(pc.h, pc.w, true);
        });
      }
      if (!best) {
        const s = { parts: [], free: [{ x: 0, y: 0, w: SW, h: SH }] }; sheets.push(s);
        if (canNormal) best = { s, i: 0, fr: s.free[0], pw: pc.w, ph: pc.h, r: false };
        else best = { s, i: 0, fr: s.free[0], pw: pc.h, ph: pc.w, r: true };
      }
      place(best.s, best.fr, best.i, best.pw, best.ph, pc, best.r);
    }
    const area = SW * SH;
    sheets.forEach(s => { s.usedArea = s.parts.reduce((a, p) => a + p.w * p.h, 0); s.pct = round1(s.usedArea / area * 100); delete s.free; });
    const usedArea = sheets.reduce((a, s) => a + s.usedArea, 0);
    return { sheets, count: sheets.length, W: SW, H: SH, tooBig, usedM2: round2(usedArea / 10000), wastePct: sheets.length ? round1(100 - usedArea / (area * sheets.length) * 100) : 0 };
  }

  // ---------- Whole job ----------
  // job: {items:[{tplId,vals,qty,label}], manual:[{mat,len|w,h,qty,name}], extras:[{name,amount}], profitPct, discount}
  // db: {materials:{id:m}, templates:{id:t}, remnants:[{mat,len}], settings}
  function computeJob(job, db, opts) {
    opts = opts || {};
    const mats = db.materials, set = db.settings || {};
    const kerfDefault = (Number(set.kerfMm) || 3) / 10;
    const byMat = {}; const accs = {}; let labor = 0; const errors = []; const itemRows = [];
    const add = (mat, obj) => { (byMat[mat] = byMat[mat] || []).push(obj); };
    (job.items || []).forEach((it, idx) => {
      const tpl = db.templates[it.tplId];
      if (!tpl) { errors.push('قالب محذوف في البند ' + (idx + 1)); return; }
      const ex = expandItem(tpl, it, mats);
      ex.errors.forEach(e => errors.push('بند ' + (idx + 1) + ': ' + e)); (ex.warnings || []).forEach(e => errors.push('⚠️ بند ' + (idx + 1) + ': ' + e));
      const tag = (it.label ? it.label + ' - ' : '') + tpl.name;
      ex.pieces.forEach(p => { for (let i = 0; i < p.qty; i++) add(p.mat, Object.assign({}, p, { qty: 1, label: p.name + ' (' + (idx + 1) + ')', item: idx })); });
      ex.accs.forEach(a => { accs[a.mat] = round2((accs[a.mat] || 0) + a.qty); });
      labor += ex.labor;
      itemRows.push({ idx, tag, ex, tpl, it });
    });
    (job.manual || []).forEach((p, idx) => {
      const m = mats[p.mat]; if (!m) return; const n = Math.max(1, Number(p.qty) || 1);
      if (m.kind === 'acc') { accs[p.mat] = round2((accs[p.mat] || 0) + n); return; }
      for (let i = 0; i < n; i++) {
        if (m.kind === 'bar') add(p.mat, { mat: p.mat, len: Number(p.len) || 0, label: (p.name || 'قطعة') + ' (ي' + (idx + 1) + ')' });
        else add(p.mat, { mat: p.mat, w: Number(p.w) || 0, h: Number(p.h) || 0, label: (p.name || 'قطعة') + ' (ي' + (idx + 1) + ')' });
      }
    });
    const cuts = {}; let matCost = 0; const costRows = [];
    Object.keys(byMat).forEach(mid => {
      const m = mats[mid]; const ps = byMat[mid].filter(p => (m.kind === 'bar' ? p.len > 0 : p.w > 0 && p.h > 0));
      const kerf = m.kerfMm !== undefined && m.kerfMm !== '' ? Number(m.kerfMm) / 10 : kerfDefault;
      if (m.kind === 'bar') {
        const rem = opts.useRemnants === false ? [] : (db.remnants || []).filter(r => r.mat === mid).map(r => r.len);
        const r = cut1D(ps, { stock: m.length, kerf, remnants: rem, minKeep: set.minRemnant || 50 });
        cuts[mid] = Object.assign({ kind: 'bar' }, r);
        let c;
        const kg = round2(r.newBars * (Number(m.length) || 0) / 100 * (Number(m.weight) || 0)); r.kg = kg;
        if (m.priceMode === 'm') { c = (r.totalLen / 100) * (Number(m.price) || 0) * (1 + (Number(set.wasteAllowPct) || 0) / 100); }
        else if (m.priceMode === 'kg') c = kg * (Number(m.price) || 0);
        else c = r.newBars * (Number(m.price) || 0);
        c = round2(c); matCost += c;
        costRows.push({ mat: mid, name: m.name, qtyText: m.priceMode === 'm' ? round2(r.totalLen / 100) + ' م' : r.newBars + ' عود' + (r.usedRemnants.length ? ' + ' + r.usedRemnants.length + ' بواقي' : '') + (kg ? ' (' + kg + ' كجم)' : ''), cost: c });
      } else if (m.kind === 'sheet') {
        const r = cut2D(ps, { W: m.w, H: m.h, kerf, rotate: !m.grain });
        cuts[mid] = Object.assign({ kind: 'sheet' }, r);
        let c;
        const kg = round2(r.count * (Number(m.w) || 0) * (Number(m.h) || 0) / 10000 * (Number(m.weight) || 0)); r.kg = kg;
        if (m.priceMode === 'm2') c = r.usedM2 * (Number(m.price) || 0) * (1 + (Number(set.wasteAllowPct) || 0) / 100);
        else if (m.priceMode === 'kg') c = kg * (Number(m.price) || 0);
        else c = r.count * (Number(m.price) || 0);
        c = round2(c); matCost += c;
        costRows.push({ mat: mid, name: m.name, qtyText: (m.priceMode === 'm2' ? r.usedM2 + ' م²' : r.count + ' لوح') + (kg ? ' (' + kg + ' كجم)' : ''), cost: c });
      }
    });
    Object.keys(accs).forEach(mid => {
      const m = mats[mid]; if (!m) return; const c = round2(accs[mid] * (Number(m.price) || 0)); matCost += c;
      costRows.push({ mat: mid, name: m.name, qtyText: fmtNum(accs[mid]) + ' ' + (m.unit || ''), cost: c, acc: true });
    });
    const extras = (job.extras || []).reduce((s, e) => s + (Number(e.amount) || 0), 0);
    const base = matCost + labor + extras;
    const profit = round2(matCost * (Number(job.profitPct) || 0) / 100);
    const discount = Number(job.discount) || 0;
    const total = Math.max(0, round2(base + profit - discount));
    const paid = (job.payments || []).reduce((s, p) => s + (Number(p.amount) || 0), 0);
    return { cuts, accs, costRows, matCost: round2(matCost), labor: round2(labor), extras: round2(extras), profit, discount, total, paid: round2(paid), due: round2(total - paid), errors, itemRows };
  }

  // ---------- License (HMAC-SHA256, pure JS) ----------
  function sha256(bytes) {
    const K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
    let H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const l = bytes.length; const withPad = new Uint8Array(((l + 9 + 63) >> 6) << 6); withPad.set(bytes); withPad[l] = 0x80;
    const bits = l * 8; const dv = new DataView(withPad.buffer); dv.setUint32(withPad.length - 4, bits >>> 0); dv.setUint32(withPad.length - 8, Math.floor(bits / 4294967296));
    const w = new Uint32Array(64); const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let o = 0; o < withPad.length; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4);
      for (let i = 16; i < 64; i++) { const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3); const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0; }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) { const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25); const ch = (e & f) ^ (~e & g); const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0; const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22); const mj = (a & b) ^ (a & c) ^ (b & c); const t2 = (S0 + mj) >>> 0; h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0; }
      H = [H[0] + a, H[1] + b, H[2] + c, H[3] + d, H[4] + e, H[5] + f, H[6] + g, H[7] + h].map(x => x >>> 0);
    }
    const out = new Uint8Array(32); H.forEach((x, i) => { out[i * 4] = x >>> 24; out[i * 4 + 1] = (x >>> 16) & 255; out[i * 4 + 2] = (x >>> 8) & 255; out[i * 4 + 3] = x & 255; });
    return out;
  }
  const utf8 = s => new TextEncoder().encode(s);
  function hmacHex(key, msg) {
    let k = utf8(key); if (k.length > 64) k = sha256(k);
    const kp = new Uint8Array(64); kp.set(k);
    const ip = kp.map(x => x ^ 0x36), op = kp.map(x => x ^ 0x5c);
    const m = utf8(msg); const a = new Uint8Array(64 + m.length); a.set(ip); a.set(m, 64);
    const inner = sha256(a); const b = new Uint8Array(96); b.set(op); b.set(inner, 64);
    return Array.from(sha256(b)).map(x => x.toString(16).padStart(2, '0')).join('');
  }
  const LIC_EPOCH = Date.UTC(2024, 0, 1);
  const _s = ['N1b', 'rX-0', 'sT4', '#w0rk', 'Sh0p', '-2026'];
  const secret = () => _s.join('');
  function dayNum(d) { return Math.floor((d - LIC_EPOCH) / 86400000); }
  // مفاتيح النسخ القديمة (قبل 2.8) — بتتقبل بس لو كانت متفعّلة على الجهاز قبل التحديث
  function checkKey(device, key) {
    const k = String(key || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
    if (k.length !== 20) return { ok: false, msg: 'المفتاح لازم يكون 20 حرف' };
    const exp = k.slice(0, 4), sig = k.slice(4);
    const good = hmacHex(secret(), String(device).trim().toUpperCase() + '|' + exp).slice(0, 16).toUpperCase();
    if (good !== sig) return { ok: false, msg: 'المفتاح غير صحيح للجهاز ده' };
    if (exp === 'ZZZZ') return { ok: true, life: true };
    const day = parseInt(exp, 36); const expDate = new Date(LIC_EPOCH + day * 86400000);
    return { ok: true, expDay: day, expDate, expired: dayNum(Date.now()) > day };
  }

  // ---------- مفاتيح التفعيل (توقيع رقمي ECDSA P-256) ----------
  // البرنامج فيه «المفتاح العام» بس — مفيش أي سر في الكود يخلّي حد يطلّع مفاتيح.
  // المفتاح الخاص موجود بس في أداة المالك على جهاز Nibrix.
  const OSTA_PUB = 'BKUasaY4BeuPiuCWRbVNYPDatOBTZ2mn4GiysEAgExmBP3Z5ONBpjk/NPO5aVzQfFJnWhNAykLFGGIzl0HdASIc=';
  const B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  function b32dec(s) { s = s.replace(/O/g, '0').replace(/[IL]/g, '1'); const out = []; let bits = 0, val = 0; for (const ch of s) { const v = B32.indexOf(ch); if (v < 0) return null; val = ((val << 5) | v) & 0xffff; bits += 5; if (bits >= 8) { out.push((val >> (bits - 8)) & 255); bits -= 8; } } return new Uint8Array(out); }
  let _pk = null;
  async function pubKey() { if (!_pk) { const raw = Uint8Array.from(atob(OSTA_PUB), c => c.charCodeAt(0)); _pk = await crypto.subtle.importKey('raw', raw, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']); } return _pk; }
  async function verifyKey(device, key) {
    const k = String(key || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
    if (k.length !== 108) return { ok: false, msg: k.length ? 'المفتاح ناقص أو زيادة — انسخه كامل زي ما وصلك' : 'الصق مفتاح التفعيل' };
    const pl = k.slice(0, 5), sig = b32dec(k.slice(5));
    if (!sig || sig.length < 64) return { ok: false, msg: 'المفتاح غير صحيح' };
    if (!(typeof crypto !== 'undefined' && crypto.subtle)) return { ok: false, msg: 'افتح البرنامج من الرابط الأصلي (https) علشان التفعيل يشتغل' };
    let good = false;
    try { good = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, await pubKey(), sig.slice(0, 64), utf8('OSTA1|' + String(device).trim().toUpperCase() + '|' + pl)); } catch (e) { good = false; }
    if (!good) return { ok: false, msg: 'المفتاح غير صحيح للجهاز ده' };
    if (pl[0] === 'C') { const n = parseInt(pl.slice(1), 10); return n > 0 ? { ok: true, kind: 'C', n: Math.min(99, n) } : { ok: false, msg: 'مفتاح غير صالح' }; }
    if (pl[0] === 'L') { const exp = pl.slice(1); if (exp === 'ZZZZ') return { ok: true, kind: 'L', life: true }; const day = parseInt(exp, 36); return { ok: true, kind: 'L', expDay: day, expDate: new Date(LIC_EPOCH + day * 86400000), expired: dayNum(Date.now()) > day }; }
    return { ok: false, msg: 'مفتاح غير صالح' };
  }

  // ---------- helpers ----------
  function round1(x) { return Math.round(x * 10) / 10; }
  function round2(x) { return Math.round(x * 100) / 100; }
  function fmtNum(x) { x = round2(Number(x) || 0); return x.toLocaleString('en-US', { maximumFractionDigits: 2 }); }

  const api = { setTplHook, evalFormula, checkFormula, buildVars, expandItem, cut1D, cut2D, computeJob, checkKey, verifyKey, hmacHex, dayNum, LIC_EPOCH, fmtNum, round1, round2 };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Engine = api;
})(typeof self !== 'undefined' ? self : this);
