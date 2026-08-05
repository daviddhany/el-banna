/* ============================================================
   EL BANNA — In-page content editor (admins only)
   Loaded only when the logged-in admin can edit content.
   Lets the admin toggle edit mode, click any [data-edit] text
   on the page, and edit its Arabic/English inline.
   ============================================================ */
(function () {
  var DEFAULTS = window.__EDIT_DEFAULTS__ || {};
  var API = '/el-banna-dashboard/api/home-text';
  var editing = false;

  function lang() { try { return localStorage.getItem('elBannaLang') === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; } }
  function isSingle(el, key) {
    if (el.dataset.single === '1') return true;
    return !!(DEFAULTS[key] && DEFAULTS[key].single);
  }

  // Inject styles (self-contained — no external CSS needed)
  var css = document.createElement('style');
  css.textContent = [
    '.eb-toggle{position:fixed;bottom:88px;left:20px;z-index:9998;background:#A97F45;color:#fff;border:none;border-radius:999px;padding:12px 18px;font-size:14px;font-weight:700;font-family:inherit;box-shadow:0 8px 24px rgba(0,0,0,.25);cursor:pointer;display:flex;align-items:center;gap:7px}',
    '.eb-toggle:hover{background:#8f6a37}',
    '.eb-edit [data-edit]{outline:2px dashed rgba(169,127,69,.7);outline-offset:3px;cursor:pointer;transition:background .15s,outline-color .15s;border-radius:3px}',
    '.eb-edit [data-edit]:hover{background:rgba(169,127,69,.14);outline-color:#A97F45}',
    '.eb-edit [data-edit]::after{content:"✏️";font-size:11px;opacity:.6;margin:0 4px;vertical-align:super}',
    '.eb-hint{position:fixed;bottom:88px;left:170px;z-index:9998;background:rgba(28,28,26,.92);color:#fff;font-size:12px;font-weight:600;padding:9px 14px;border-radius:8px;max-width:220px;line-height:1.5}',
    '.eb-back{position:fixed;inset:0;background:rgba(20,8,8,.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px}',
    '.eb-modal{background:#fff;border-radius:16px;max-width:520px;width:100%;padding:22px;box-shadow:0 24px 60px rgba(0,0,0,.35);direction:rtl;max-height:88vh;overflow:auto}',
    '.eb-modal h3{margin:0 0 4px;font-size:17px;color:#7A1F1F}',
    '.eb-modal .eb-sub{margin:0 0 16px;font-size:12px;color:#7A7570}',
    '.eb-field{margin-bottom:14px}',
    '.eb-field label{display:block;font-size:12px;font-weight:700;color:#2D2D2B;margin-bottom:5px}',
    '.eb-field textarea{width:100%;border:1.5px solid #E4DDD2;border-radius:10px;padding:10px 12px;font-family:inherit;font-size:14px;line-height:1.6;resize:vertical;min-height:52px;box-sizing:border-box}',
    '.eb-field textarea:focus{outline:2px solid #A97F45;outline-offset:1px;border-color:#A97F45}',
    '.eb-actions{display:flex;gap:10px;justify-content:flex-start;margin-top:6px}',
    '.eb-btn{border:none;border-radius:10px;padding:11px 20px;font-size:14px;font-weight:700;font-family:inherit;cursor:pointer}',
    '.eb-save{background:#7A1F1F;color:#fff}.eb-save:hover{background:#5f1717}.eb-save:disabled{opacity:.6;cursor:default}',
    '.eb-cancel{background:#EDE7DC;color:#2D2D2B}.eb-cancel:hover{background:#e0d8c9}',
    '.eb-toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:10000;background:#1C1C1A;color:#fff;padding:12px 20px;border-radius:10px;font-size:14px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,.3);opacity:0;transition:opacity .25s}',
    '.eb-toast.show{opacity:1}'
  ].join('\n');
  document.head.appendChild(css);

  // Toggle button
  var toggle = document.createElement('button');
  toggle.className = 'eb-toggle';
  toggle.innerHTML = '✏️ <span>تعديل المحتوى</span>';
  document.body.appendChild(toggle);

  var hint = null;
  toggle.addEventListener('click', function () {
    editing = !editing;
    document.body.classList.toggle('eb-edit', editing);
    toggle.querySelector('span').textContent = editing ? 'إنهاء التعديل' : 'تعديل المحتوى';
    toggle.style.background = editing ? '#7A1F1F' : '#A97F45';
    if (editing) {
      hint = document.createElement('div');
      hint.className = 'eb-hint';
      hint.textContent = 'دوس على أي نص علشان تعدله';
      document.body.appendChild(hint);
    } else if (hint) { hint.remove(); hint = null; }
  });

  // Toast
  var toastTimer;
  function toast(msg, ok) {
    var t = document.querySelector('.eb-toast') || (function () { var e = document.createElement('div'); e.className = 'eb-toast'; document.body.appendChild(e); return e; })();
    t.textContent = msg; t.style.background = ok === false ? '#B91C1C' : '#1C1C1A';
    t.classList.add('show'); clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  // Update every element that shares this key (keeps footer + page in sync)
  function applyToDom(key, ar, en) {
    var l = lang();
    document.querySelectorAll('[data-edit="' + key + '"]').forEach(function (el) {
      if (ar !== undefined) el.dataset.ar = ar;
      if (en !== undefined) el.dataset.en = en;
      var val = (l === 'en' && en !== undefined && en !== '') ? en : ar;
      // replace the element's first text node, preserving child icons/arrows
      var tn = null;
      for (var i = 0; i < el.childNodes.length; i++) {
        if (el.childNodes[i].nodeType === 3 && el.childNodes[i].nodeValue.trim() !== '') { tn = el.childNodes[i]; break; }
      }
      if (tn) tn.nodeValue = val; else if (!el.children.length) el.textContent = val;
    });
  }

  // Click a text → open editor
  document.addEventListener('click', function (e) {
    if (!editing) return;
    var el = e.target.closest('[data-edit]');
    if (!el) return;
    e.preventDefault();
    e.stopPropagation();
    openModal(el);
  }, true);

  function openModal(el) {
    var key = el.dataset.edit;
    var single = isSingle(el, key);
    var curAr = el.dataset.ar !== undefined ? el.dataset.ar : (el.textContent || '').trim();
    var curEn = el.dataset.en !== undefined ? el.dataset.en : '';

    var back = document.createElement('div');
    back.className = 'eb-back';
    back.innerHTML =
      '<div class="eb-modal" role="dialog">' +
      '<h3>تعديل النص</h3>' +
      '<p class="eb-sub">' + (single ? 'عدّل القيمة واحفظ.' : 'عدّل النص بالعربي والإنجليزي واحفظ.') + '</p>' +
      '<div class="eb-field"><label>' + (single ? 'القيمة' : 'العربية') + '</label><textarea id="ebAr"></textarea></div>' +
      (single ? '' : '<div class="eb-field"><label>English</label><textarea id="ebEn"></textarea></div>') +
      '<div class="eb-actions"><button class="eb-btn eb-save" id="ebSave">💾 حفظ</button><button class="eb-btn eb-cancel" id="ebCancel">إلغاء</button></div>' +
      '</div>';
    document.body.appendChild(back);
    var arF = back.querySelector('#ebAr'); arF.value = curAr;
    var enF = back.querySelector('#ebEn'); if (enF) enF.value = curEn;
    arF.focus();

    function close() { back.remove(); }
    back.addEventListener('click', function (ev) { if (ev.target === back) close(); });
    back.querySelector('#ebCancel').addEventListener('click', close);
    document.addEventListener('keydown', function esc(ev) { if (ev.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });

    back.querySelector('#ebSave').addEventListener('click', function () {
      var btn = this; btn.disabled = true;
      var payload = { key: key, ar: arF.value };
      if (enF) payload.en = enF.value;
      fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify(payload) })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (data) {
          if (data && data.ok) {
            applyToDom(key, payload.ar, enF ? payload.en : undefined);
            close(); toast('✅ اتحفظ');
          } else { btn.disabled = false; toast((data && data.error) ? ('خطأ: ' + data.error) : 'فشل الحفظ — سجّل دخول من لوحة التحكم', false); }
        })
        .catch(function () { btn.disabled = false; toast('تعذّر الاتصال بالسيرفر', false); });
    });
  }
})();
