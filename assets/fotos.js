/* página de todas as fotos: língua guardada e ampliação */
(function () {
  var L = window.I18N || {}, lang = 'en';
  var q = new URLSearchParams(location.search).get('lang');
  try { lang = localStorage.getItem('kt-lang') || ''; } catch (e) {}
  if (L[q]) { lang = q; try { localStorage.setItem('kt-lang', q); } catch (e) {} }
  if (!L[lang]) { var n = (navigator.language || 'en').slice(0, 2); lang = L[n] ? n : 'en'; }
  var T = function (k) { return (L[lang] && L[lang][k]) || (L.en && L.en[k]) || ''; };
  document.documentElement.lang = lang === 'pt' ? 'pt-PT' : lang;
  /* WhatsApp com mensagem pronta, como na página principal */
  var NAME = { pt: 'Portuguese', es: 'Spanish', fr: 'French' };
  var msg = 'Hi Kan! I found you through your website.' + (NAME[lang] ? ' (I speak ' + NAME[lang] + ', but English is fine.)' : '') + ' I am planning a trip to Sri Lanka.\nDates: \nPeople: ';
  document.querySelectorAll('.js-wa').forEach(function (a) { a.href = 'https://wa.me/94777953288?text=' + encodeURIComponent(msg); });
  document.querySelectorAll('[data-i18n]').forEach(function (e) { var v = T(e.getAttribute('data-i18n')); if (v) e.textContent = v; });
  document.querySelectorAll('[data-i18n-alt]').forEach(function (e) { var v = T(e.getAttribute('data-i18n-alt')); if (v) e.alt = v; });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (e) { var v = T(e.getAttribute('data-i18n-aria')); if (v) e.setAttribute('aria-label', v); });
  var t = T('all.title'); if (t) document.title = t + ' · Kanchana Tours';

  var d = document.getElementById('lbox'), links = [].slice.call(document.querySelectorAll('.pg'));
  if (!d || typeof d.showModal !== 'function') return;
  var im = d.querySelector('img'), i = 0, x0 = null;
  function show(k) {
    i = (k + links.length) % links.length;
    im.src = links[i].getAttribute('href'); im.alt = links[i].querySelector('img').alt;
    var c = d.querySelector('.lb-c'); if (c) c.textContent = (i + 1) + ' / ' + links.length;
  }
  links.forEach(function (a, k) { a.addEventListener('click', function (e) { e.preventDefault(); show(k); d.showModal(); }); });
  d.querySelector('.lb-x').onclick = function () { d.close(); };
  d.querySelector('.lb-p').onclick = function () { show(i - 1); };
  d.querySelector('.lb-n').onclick = function () { show(i + 1); };
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  d.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
  d.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  d.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(dx < 0 ? i + 1 : i - 1); x0 = null; });
  d.addEventListener('close', function () { links[i].focus({ preventScroll: true }); });
})();
