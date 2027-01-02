// الأسطى — جسر تطبيق الأندرويد (OstaAndroid)
// الملف ده مابيعملش حاجة خالص غير لو البرنامج مفتوح جوه تطبيق أندرويد الأسطى (window.OstaNative موجود).
// بيوصّل البرنامج بمميزات الموبايل: الدفع بتاع جوجل بلاي، إعلانات AdMob، الطباعة، الحفظ والمشاركة.
(function () {
  'use strict';
  var N = window.OstaNative;
  if (!N || typeof N.call !== 'function') return;

  // ---- نداء للتطبيق ورد بـ Promise ----
  var seq = 0, pend = {};
  window.__ostaCb = function (id, ok, data) {
    var p = pend[id]; if (!p) return; delete pend[id];
    var v = data; try { v = typeof data === 'string' ? JSON.parse(data) : data; } catch (e) { v = data; }
    if (ok) p.res(v); else { var er = new Error(String((v && v.message) || v || 'error')); er.name = (v && v.name) || 'Error'; p.rej(er); }
  };
  function call(method, args) {
    return new Promise(function (res, rej) {
      var id = 'c' + (++seq) + '_' + Date.now();
      pend[id] = { res: res, rej: rej };
      try { N.call(method, JSON.stringify(args || {}), id); } catch (e) { delete pend[id]; rej(e); }
    });
  }
  window.OstaApp = { call: call, version: (function () { try { return N.version(); } catch (e) { return ''; } })() };

  // ---- الدفع: نفس شكل Digital Goods API علشان البرنامج مايتغيرش ----
  var PLAY_BILLING = 'https://play.google.com/billing';
  window.getDigitalGoodsService = function (store) {
    if (store !== PLAY_BILLING) return Promise.reject(new Error('unsupported store'));
    return Promise.resolve({
      getDetails: function (ids) { return call('billing.details', { ids: ids || [] }); },
      listPurchases: function () { return call('billing.purchases', {}); },
      consume: function () { return Promise.resolve(); }
    });
  };
  var NativePR = function (methods, details) {
    this._m = methods || []; this._d = details || {};
    var m = this._m.filter(function (x) { return x && x.supportedMethods === PLAY_BILLING; })[0];
    this._sku = m && m.data && m.data.sku;
  };
  NativePR.prototype.canMakePayment = function () { return Promise.resolve(!!this._sku); };
  NativePR.prototype.show = function () {
    var sku = this._sku;
    if (!sku) return Promise.reject(new Error('no sku'));
    return call('billing.buy', { sku: sku }).then(function (r) {
      return { methodName: PLAY_BILLING, details: { purchaseToken: r.purchaseToken, itemId: r.itemId || sku }, complete: function () { return Promise.resolve(); } };
    });
  };
  NativePR.prototype.abort = function () { return Promise.resolve(); };
  window.PaymentRequest = NativePR;

  // ---- الطباعة و PDF ----
  window.print = function () { call('print', { title: document.title || 'الأسطى' }).catch(function () {}); };

  // ---- حفظ ومشاركة الملفات ----
  function blobToB64(blob) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () { var s = String(fr.result || ''); res(s.slice(s.indexOf(',') + 1)); };
      fr.onerror = function () { rej(fr.error); };
      fr.readAsDataURL(blob);
    });
  }
  function saveBlob(blob, name) {
    return blobToB64(blob).then(function (b64) { return call('file.save', { name: name || 'file', mime: blob.type || 'application/octet-stream', data: b64 }); });
  }
  window.OstaApp.saveBlob = saveBlob;
  var blobs = {};
  var oc = URL.createObjectURL.bind(URL);
  URL.createObjectURL = function (o) { var u = oc(o); try { if (o instanceof Blob) blobs[u] = o; } catch (e) {} return u; };
  var orv = URL.revokeObjectURL.bind(URL);
  URL.revokeObjectURL = function (u) { setTimeout(function () { delete blobs[u]; }, 5000); return orv(u); };
  function dlAnchor(a) {
    var href = a.getAttribute('href') || '';
    if (!a.hasAttribute('download')) return false;
    var name = a.getAttribute('download') || 'file';
    if (href.indexOf('blob:') === 0 && blobs[href]) { saveBlob(blobs[href], name).catch(function () {}); return true; }
    if (href.indexOf('data:') === 0) { fetch(href).then(function (r) { return r.blob(); }).then(function (b) { return saveBlob(b, name); }).catch(function () {}); return true; }
    return false;
  }
  var aclick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () { if (dlAnchor(this)) return; return aclick.apply(this, arguments); };
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[download]') : null;
    if (a && dlAnchor(a)) e.preventDefault();
  }, true);
  navigator.canShare = function (d) { return !!(d && ((d.files && d.files.length) || d.text || d.url)); };
  navigator.share = function (d) {
    d = d || {};
    if (d.files && d.files.length) {
      var f = d.files[0];
      // بنحفظ نسخة في التنزيلات (Download/Osta) الأول، وبعدين نفتح قايمة المشاركة
      return blobToB64(f).then(function (b64) {
        var meta = { name: f.name || 'file', mime: f.type || 'application/octet-stream', data: b64 };
        return call('file.save', meta).catch(function () {}).then(function () { return call('file.share', Object.assign({ text: d.text || '' }, meta)); });
      });
    }
    return call('text.share', { text: [d.title, d.text, d.url].filter(Boolean).join('\n') });
  };

  // ---- فتح رابط بره التطبيق (زي Chrome) ----
  window.OstaApp.openExternal = function (url) { return call('open', { url: url }); };

  // ---- إعلانات AdMob: البرنامج بيقول للتطبيق يظهر الشريط ولا لأ ----
  var lastBanner = null;
  window.OstaApp.banner = function (unitId) {
    var v = unitId || '';
    if (v === lastBanner) return; lastBanner = v;
    call('ads.banner', { unit: v }).catch(function () {});
  };
})();
