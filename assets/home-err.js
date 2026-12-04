/* Ошибки ребёнка в тесте «Урок дома» → учителю (04.12.2026, Оксана: «где ребёнок напортачил»).
   Подключается к странице теста одной строкой и ничего на ней не меняет. Когда тест уходит учителю
   (запрос /home-done?…), к нему дописывается &e=<неверные ответы>.
   Откуда берём ошибки: страницу открываем ещё раз в невидимой рамке — тест поднимается из сохранённых
   ответов уже «проверенным» (в части шаблонов подсветка появляется только так), и читаем пометки:
   wrong / bad / no — неверно, good / right / ok — верно, .fix — правильный ответ. */
(function () {
  'use strict';
  if (window.name === 'homeErrScan') return; // мы сами внутри рамки-сканера
  var T = function (s) { return String(s || '').replace(/\s+/g, ' ').trim(); };
  var SKIP = /speak|^sp$|intro|cover|start|result|^res$|total|finish|done|^end|send|name/i;
  var BAD = '.wrong,.bad,.no';
  var ROW = '.tk-row,.row:not(.opts),.fr,.mb,.q,.item,.qrow,li,tr';
  var OPT = 'button,.opt,.chip,.tile,label,[data-oi]';
  var KIDS = ':scope > button, :scope > .opt, :scope > .chip, :scope > .tile, :scope > label, :scope > [data-oi]';
  // класс или встроенный стиль (часть шаблонов красит выбранное/верное прямо в style)
  var ST = { bad: /line-through|#fde8e8/i, good: /solid var\(--good\)|background:\s*var\(--good\)/i, sel: /var\(--honey\)/i };
  var cls = function (x, re) {
    if (re.test(' ' + (typeof x.className === 'string' ? x.className : '') + ' ')) return true;
    var st = x.getAttribute && (x.getAttribute('style') || '');
    return !!st && ((re === RBAD && ST.bad.test(st)) || (re === RGOOD && ST.good.test(st)) || (re === RSEL && ST.sel.test(st)));
  };
  var RBAD = /\s(wrong|bad|no)\s/, RGOOD = /\s(good|right|ok|correct)\s/, RSEL = /\s(sel|on|picked|chosen|active)\s/;

  function rowOf(el, sec) {
    var r = el.closest(ROW);
    if (r && sec.contains(r) && r !== sec) return r;
    r = el;
    while (r.parentElement && r.parentElement !== sec && T(r.parentElement.textContent).length < 220 &&
           !r.parentElement.matches('.rows,.opts,.wchips,.grid,[id^="g"],[id^="bank"]')) r = r.parentElement;
    return r;
  }
  function rowText(r) {
    var c = r.cloneNode(true);
    var ins = r.querySelectorAll('input,textarea,select'), cins = c.querySelectorAll('input,textarea,select');
    Array.prototype.forEach.call(cins, function (x, i) { var o = ins[i]; if (!o || o.type === 'checkbox' || o.type === 'radio' || o.type === 'hidden') return;
      var sp = document.createElement('span'); sp.className = x.className; sp.textContent = ' ' + (T(o.value) || '—') + ' '; x.replaceWith(sp); });
    c.querySelectorAll('button[data-a],audio,svg,script,style,[hidden],img').forEach(function (x) { x.remove(); });
    c.querySelectorAll('br,small').forEach(function (x) { x.before(' '); });
    // группы вариантов: оставляем выбранный (неверный) и верный, остальные варианты убираем
    var groups = [];
    c.querySelectorAll(OPT).forEach(function (o) { var p = o.parentElement; if (p && groups.indexOf(p) < 0 && p.querySelectorAll(KIDS).length >= 2) groups.push(p); });
    if (c.querySelectorAll(KIDS).length >= 2 && groups.indexOf(c) < 0) groups.push(c);
    groups.forEach(function (p) {
      if (p !== c && !c.contains(p)) return;
      var opts = Array.prototype.filter.call(p.children, function (o) { return o.matches(OPT); });
      var bad = opts.filter(function (o) { return cls(o, RBAD); }), good = opts.filter(function (o) { return cls(o, RGOOD); });
      var sel = bad.length ? bad : opts.filter(function (o) { return cls(o, RSEL) && !cls(o, RGOOD); });
      var s = sel.map(function (o) { return T(o.textContent); }).join('/');
      var g = good.filter(function (o) { return sel.indexOf(o) < 0; }).map(function (o) { return T(o.textContent); }).join('/');
      var fix = p.nextElementSibling && p.nextElementSibling.classList.contains('fix');
      var t = (s ? ' ✗' + s : ' ✗(не выбрано)') + (g && !fix ? ' (верно: ' + g + ')' : '') + ' ';
      var span = document.createElement('span'); span.textContent = t;
      if (p === c) { opts.forEach(function (o, i) { if (i === 0) o.replaceWith(span); else o.remove(); }); } else p.replaceWith(span);
    });
    c.querySelectorAll('.fix').forEach(function (x) { x.textContent = ' (верно: ' + T(x.textContent) + ') '; });
    c.querySelectorAll('.wrong,.bad,.no').forEach(function (x) { if (x !== c && !x.querySelector('.wrong,.bad,.no') && T(x.textContent).indexOf('✗') < 0) x.textContent = ' ✗' + T(x.textContent) + ' '; });
    c.querySelectorAll('.num').forEach(function (x) { x.textContent = T(x.textContent) + ') '; });
    var s = T(c.textContent);
    if (s.indexOf('✗') < 0) s = '✗ ' + s;
    return s.slice(0, 170);
  }
  function collect(doc) {
    doc = doc || document;
    var out = [];
    doc.querySelectorAll('.slide[data-key]').forEach(function (sec, i) {
      if (SKIP.test(sec.dataset.key || '')) return;
      var bad = Array.prototype.filter.call(sec.querySelectorAll(BAD), function (e) {
        return !e.closest('.wchips,[id^="bank"],.bank,.dots,nav') && !e.matches('button[data-w]');
      });
      if (!bad.length) return;
      var rows = [];
      bad.forEach(function (e) { var r = rowOf(e, sec); if (rows.indexOf(r) < 0) rows.push(r); });
      rows = rows.filter(function (r) { return !rows.some(function (o) { return o !== r && o.contains(r); }); });
      var h = sec.querySelector('h2,h3'), num = h && h.querySelector('.n');
      var title = T(h && h.textContent), n = T(num && num.textContent) || String(i);
      if (num) title = T(title.replace(T(num.textContent), ''));
      out.push(n + '. ' + title + ': ' + rows.map(rowText).filter(Boolean).join(' | '));
    });
    var s = out.join('\n');
    return s.length > 1400 ? s.slice(0, 1390) + ' …' : s;
  }
  // та же страница в невидимой рамке → «проверенный» вид из сохранённых ответов
  var pending = null;
  function scan(src) {
    if (pending) return pending;
    pending = new Promise(function (ok) {
      var done = false, f = document.createElement('iframe');
      var fin = function (s) { if (done) return; done = true; try { f.remove(); } catch (x) {} ok(s); };
      setTimeout(function () { var s = ''; try { s = collect(document); } catch (x) {} fin(s); }, 6000);
      f.name = 'homeErrScan'; f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1;
      f.style.cssText = 'position:fixed;left:-9999px;top:0;width:420px;height:800px;opacity:0;pointer-events:none;border:0';
      f.onload = function () {
        setTimeout(function () {
          var s = '';
          try { s = collect(f.contentDocument); } catch (x) {}
          if (!s) { try { s = collect(document); } catch (x) {} }
          fin(s);
        }, 900);
      };
      document.body.appendChild(f);
      if (src) f.srcdoc = src; else f.src = location.href.split('#')[0];
    });
    setTimeout(function () { pending = null; }, 20000);
    return pending;
  }
  window.HomeErr = { collect: collect, scan: scan };
  var of = window.fetch;
  if (!of || of.__homeErr) return;
  var nf = function (u, o) {
    if (typeof u === 'string' && u.indexOf('/home-done?') >= 0 && u.indexOf('&e=') < 0) {
      return scan().then(function (e) { return of.call(window, u + '&e=' + encodeURIComponent(e || '-'), o); },
                          function () { return of.call(window, u, o); });
    }
    return o === undefined ? of.call(window, u) : of.call(window, u, o);
  };
  nf.__homeErr = 1;
  window.fetch = nf;
})();
