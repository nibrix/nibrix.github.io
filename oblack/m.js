'use strict';
/* منيو الزبون: يا إما البيانات جوه الكود نفسه، يا إما بتيجي من جهاز الكاشير على الواي فاي */
(async () => {
  const $ = id => document.getElementById(id), el = (t, x) => { const e = document.createElement(t); if (x !== undefined) e.textContent = x; return e; };
  const fail = m => { $('list').replaceChildren(Object.assign(el('p', m), { className: 'msg' })); };
  let name = '', groups = [];
  try {
    const h = location.hash.slice(1);
    if (h) {
      const bin = atob(h.replace(/-/g, '+').replace(/_/g, '/')), text = new TextDecoder().decode(window.Unpack(Uint8Array.from(bin, c => c.charCodeAt(0))));
      const rows = text.split('\n'); name = rows.shift();
      for (const r of rows) { if (r[0] === '#') groups.push([r.slice(1), []]); else { const i = r.lastIndexOf('|'); groups[groups.length - 1][1].push([r.slice(0, i), +r.slice(i + 1)]); } }
    } else { const r = await fetch('/api/menu', { cache: 'no-store' }); if (!r.ok) throw 0; ({ name, groups } = await r.json()); }
  } catch { return fail('المنيو مش راضي يفتح. اتأكد إنك على واي فاي المكان، أو اسأل الويتر.'); }
  if (name) { $('name').textContent = name; document.title = name; }
  if (!groups.length) return fail('المنيو لسه بيتجهّز.');
  $('list').replaceChildren(); let n = 0;
  for (const [cat, items] of groups) {
    const id = 'g' + n++, h = el('h2', cat), ul = el('ul'), a = el('a', cat); h.id = id; a.href = '#'; a.onclick = e => { e.preventDefault(); h.scrollIntoView(); };
    for (const [x, p] of items) { const li = el('li'); li.append(el('span', x), el('i'), el('b', (p / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' ج')); ul.append(li); }
    $('cats').append(a); $('list').append(h, ul);
  }
})();
