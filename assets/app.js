/* Kanchana Tours — línguas, avaliações, planeador e pequenos efeitos. Sem dependências. */
(function () {
  'use strict';
  var WA = '94777953288';
  var LANGS = ['en', 'pt', 'es', 'fr', 'si'];
  var LANG_NAME = { pt: 'Portuguese', es: 'Spanish', fr: 'French', si: 'Sinhala' };
  var lang = 'en';
  var T = function (k) { return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; };

  /* ---------- Avaliações reais (texto original, inglês). Atualizar 3–4x por ano. ---------- */
  var REVIEWS = [
    { n: 'Ben', s: 'ta', d: 'Dec 2025', t: 'Best driver in Sri Lanka',
      p: 'Kanchana was an absolute star on our trip around Sri Lanka. Before coming we were unsure whether we wanted a driver for our trip. However, visiting as a family of four, seeing Sri Lanka with Kan as our driver was one of the best decisions we made. […] Your driving is first-class, knowledge of Sri Lanka outstanding, and sense of humour even better! We will definitely be recommending you to our friends coming to Sri Lanka, and look forward to coming to visit you and your family in the future!' },
    { n: 'Ellen V · The Netherlands', s: 'ta', d: 'Oct 2026', t: '',
      p: 'I travelled with my parents for 10 days with Kanchana, after they had travelled with him before and had been very enthusiastic about their experience. We had a wonderful trip! Kanchana was…' },
    { n: 'Atharv D', s: 'ta', d: 'May 2026', t: 'Thank you Kanchana!!',
      p: 'We had an amazing experience during our Sri Lanka tour, and a big part of it was because of Mr. Kanchana. He was extremely polite, punctual, friendly, and made us feel safe and comfortable throughout the journey. He guided us well at every location, suggested great places to visit, and always had a positive attitude. The entire trip became smooth and stress-free because of him. Highly recommended for anyone planning a Sri Lanka trip!' },
    { n: 'Tony P · Chicago', s: 'ta', d: 'Mar 2026', t: 'Sri Lanka – A delightful experience!',
      p: 'We enjoyed a wonderful tour of Sri Lanka, thanks to our guide and driver Mr. Kanchana. He was extremely knowledgeable, courteous and very professional. He often went out of his way to make our travels more comfortable. We will be more than happy to recommend him any time.' },
    { n: 'Purva T', s: 'ta', d: 'Jan 2026', t: 'Highly recommend travelling Sri Lanka with Kanchana',
      p: 'It was a really good experience with Kanchana. I will recommend him to all my friends who plan to travel to Sri Lanka. Kanchana is very patient and professional. He will ensure you have a pleasant trip and are able to see what you plan for. His car is very well maintained. His driving is smooth. He is always before time.' },
    { n: 'Giedruma', s: 'ta', d: 'Nov 2025', t: 'the best wishes',
      p: 'He is an outstanding driver and guide, and a truly wonderful person. We traveled together for 4 days, and I only have the best memories and words to describe the experience. Extremely reliable and highly recommended!' },
    { n: 'Arul s · Gurugram, India', s: 'ta', d: 'Jan 2026', t: 'Professional driver',
      p: 'Kanchana is great person to be with for Sri Lanka tour, I was traveling with family and he right from start till end took care of us. Very professional with his timing and knowledge. He also good knowledge of places around Sri Lanka and also historic significance. I will highly recommend him for tours' },
    { n: 'Axou G', s: 'ta', d: 'Feb 2026', t: '2 weeks in Sri Lanka',
      p: 'We had a wonderful experience in Sri Lanka during 13 days. We visited Anurhadapura, Sigiriya, Kandy, Ella, Tangalle and Mirissa. Kanchana helped us all the way with the visits and he made the tour really great! All the recomandations. Thank you for your kindness!' },
    { n: 'Yassine J · Tunisia', s: 'ta', d: 'Oct 2025', t: 'Kind, professional and respectful tour guide',
      p: 'Really fun experience that we got to share with khan. Always joyful and helpful, he made sure we had one of the best trips that we will forever hold dear in our hearts! Kanchana was very patient, professional and careful which made us trust him completely during the trip and followed his suggestions that entirely fitted our requests. We thank you so much for the beautiful experience and for your kindness, respect and good vibes.' },
    { n: 'Naveen B · India', s: 'ta', d: 'May 2025', t: 'Excellent service by Kanchana. Would highly recco recommend him.',
      p: 'Kanchana is an exceptionally good person with amazing knowledge of the land. His suggestions and recommendations were spot on and we were not disappointed at all. He is a soft spoken and a very kind human being. Sri Lanka is a new place that my wife and I are beginning to fall in love with and I am sure we will again use Kanchana for driving us around.' },
    { n: 'Hari Govind · Dubai', s: 'ta', d: 'Jul 2025', t: 'Best Tour Guide in Sri Lanka',
      p: 'We had an amazing experience with our tour guide, Kanchana! He was always on time, took us everywhere we wanted to go, and made sure we were comfortable throughout. Super friendly, knowledgeable, and just a genuinely nice person. We\u2019ll definitely be calling him again the next time we visit Sri Lanka. Highly recommend!' },
    { n: 'Mike M.', s: 'g', d: '2018', t: '',
      p: 'Khan was a brilliant driver/guide/friend for the time we spent in SL, two weeks exactly. His local knowledge, safe driving on crazy roads and his personality really enhanced our holiday. Khan is very genuine and good fun, he does all I\'m his power to make sure the client is happy. I cannot heap enough praise on this guy, a true gentleman. Rates are very reasonable also, don\'t rely on public transport if you want to enjoy your stay. Thank you King Khan. Love Mike & Tash.' },
    { n: 'Michael P.', s: 'g', d: '2018', t: '',
      p: 'We can not recommend Khan highly enough! He was our driver/tour guide for around a week, taking us to Ella, Yala and Galle. His safe and smooth driving and local knowledge really helped make our trip so memorable. He was always on hand to use his local contacts to arrange some unforgettable experiences, such as our cooking class in Ella and our safari in Yala. We would definitely recommend Khan to anyone wanting a stress free trip round Sri Lanka. Mike & Anna' },
    { n: 'Lucija Z.', s: 'g', d: '2020', t: '',
      p: 'we had a lovely trip around Sri Lanka. we felt save having him around, he pleased all our needs by stopping so many times for us to have drinks, cigarettes, snacks, mangos, postcards, post-office, elephant, photos, farmacy... we are grateful for all explanations, especially about Sri Lankan culture. those two weeks went by extremely fast! if you like to be surrounded by positive person, and want to see as much as possible during your stay in Sri Lanka you should decide for Kanchana Tour\'s.' },
    { n: 'Justyna S.', s: 'g', d: '2018', t: '',
      p: 'Khan is a very safe driver and has made our holiday more amazing than we could have imagined. He was very safe on the road and made us feel comfortable, he\'s also very knowledgeable and knows the history of Sri Lanka very well…' },
    { n: 'Joyce V.', s: 'g', d: '2018', t: '',
      p: 'We had an excellent experience in our 10-day holidays in Sri Lanka, with Khan as our driver/guide. We went to different locations sometimes quite far away from each other, Khan could not be more flexible…' }
  ];
  var SRC = { ta: 'Tripadvisor', g: 'Google' };

  function renderReviews() {
    var box = document.getElementById('revList');
    box.innerHTML = '';
    REVIEWS.forEach(function (r) {
      var a = document.createElement('article');
      a.className = 'rev reveal';
      a.innerHTML =
        '<div class="' + (r.s === 'ta' ? 'dots' : 'stars') + '" role="img" aria-label="5/5">' + (r.s === 'ta' ? '●●●●●' : '★★★★★') + '</div>' +
        (r.t ? '<h3></h3>' : '') + '<p></p>' +
        '<div class="meta"><span class="who"></span><span><span class="src ' + r.s + '">' + SRC[r.s] + '</span> · <span class="rd" data-d="' + r.d + '">' + r.d + '</span></span></div>';
      if (r.t) a.querySelector('h3').textContent = r.t.replace(/Sri Lanka/g, 'Sri\u00a0Lanka');
      a.querySelector('p').textContent = '“' + r.p.replace(/Sri Lanka/g, 'Sri\u00a0Lanka') + '”';
      a.querySelector('p').lang = 'en'; if (r.t) a.querySelector('h3').lang = 'en';
      a.querySelector('.who').textContent = r.n;
      var mo = document.createElement('button'); mo.type = 'button'; mo.className = 'more'; mo.setAttribute('aria-expanded', 'false'); mo.innerHTML = '<span class="m1" data-i18n="rev.more"></span><span class="m2" data-i18n="rev.less"></span>'; a.insertBefore(mo, a.querySelector('.meta'));
      box.appendChild(a);
    });
  }

  /* ---------- Lugares do mapa (coordenadas já projetadas para o SVG) ---------- */
  var P = {
    airport: { n: 'Colombo Airport', x: 48.0, y: 282.0, base: true },
    negombo: { n: 'Negombo', x: 43.4, y: 276.1, a: 'l' },
    colombo: { n: 'Colombo', x: 44.8, y: 307.3, a: 'r' },
    anuradhapura: { n: 'Anuradhapura', x: 99.4, y: 168.9, a: 'r' },
    sigiriya: { n: 'Sigiriya', x: 134.7, y: 204.3, a: 't' },
    dambulla: { n: 'Dambulla', x: 123.9, y: 214.0, a: 'l' },
    polonnaruwa: { n: 'Polonnaruwa', x: 158.5, y: 206.0, a: 'r' },
    trincomalee: { n: 'Trincomalee', x: 179.8, y: 141.3, a: 'r' },
    kalpitiya: { n: 'Kalpitiya', x: 36.0, y: 176.0, a: 'r' },
    wilpattu: { n: 'Wilpattu', x: 62.0, y: 160.0, a: 't' },
    jaffna: { n: 'Jaffna', x: 60.4, y: 33.9, a: 'r' },
    pinnawala: { n: 'Pinnawala', x: 97.8, y: 270.0, a: 't' },
    kandy: { n: 'Kandy', x: 122.5, y: 270.9, a: 'r' },
    nuwaraeliya: { n: 'Nuwara Eliya', x: 137.0, y: 305.0, a: 't' },
    ella: { n: 'Ella', x: 163.1, y: 313.3, a: 'r' },
    arugam: { n: 'Arugam Bay', x: 241.3, y: 316.0, a: 't' },
    udawalawe: { n: 'Udawalawe', x: 147.6, y: 352.6, a: 't' },
    yala: { n: 'Yala (Tissa)', x: 196.0, y: 366.0, a: 'r' },
    bentota: { n: 'Bentota', x: 59.4, y: 357.9, a: 'r' },
    galle: { n: 'Galle', x: 80.9, y: 397.3, a: 'l' },
    mirissa: { n: 'Mirissa', x: 104.8, y: 405.2, a: 'b' },
    hiriketiya: { n: 'Hiriketiya', x: 130.6, y: 403.5, a: 'r' }
  };
  var PRESETS = {
    must: [['negombo', 1], ['sigiriya', 2], ['dambulla', 0], ['kandy', 1], ['ella', 1], ['mirissa', 1], ['galle', 0]],
    short: [['negombo', 1], ['sigiriya', 2], ['dambulla', 0], ['kandy', 1]],
    mix: [['negombo', 1], ['sigiriya', 2], ['dambulla', 0], ['kandy', 2], ['galle', 1], ['mirissa', 3]],
    hist: [['negombo', 1], ['anuradhapura', 2], ['sigiriya', 2], ['polonnaruwa', 0], ['dambulla', 0], ['kandy', 2]],
    surf: [['bentota', 1], ['galle', 1], ['mirissa', 2], ['hiriketiya', 3], ['ella', 2]],
    surfe: [['negombo', 1], ['trincomalee', 3], ['arugam', 4], ['ella', 1]],
    dolph: [['kalpitiya', 2], ['wilpattu', 1], ['anuradhapura', 2], ['sigiriya', 2], ['dambulla', 0]],
    wild: [['negombo', 1], ['sigiriya', 2], ['kandy', 1], ['nuwaraeliya', 1], ['ella', 1], ['udawalawe', 1], ['yala', 2]],
    tiago: [['negombo', 1], ['sigiriya', 2], ['polonnaruwa', 0], ['dambulla', 0], ['kandy', 2], ['nuwaraeliya', 0], ['ella', 2],
            ['yala', 1], ['hiriketiya', 2], ['mirissa', 2], ['galle', 0], ['colombo', 1]]
  };
  var theme = null;         // ideia de rota escolhida
  var edited = false;       // a ideia foi alterada pelo viajante
  var lastPlace = null;     // último lugar tocado no mapa (nota por baixo do mapa)
  var lastAct = 'added';
  var openDs = {};
  var route = [];           // [{id, nights}]
  var SVGNS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs, parent) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  var _nums;
  function numsG() { if (!_nums) _nums = el('g', { 'class': 'nums', 'aria-hidden': 'true' }, document.getElementById('pins').parentNode); return _nums; }
  function buildPins() {
    var g = document.getElementById('pins');
    Object.keys(P).forEach(function (id) {
      var p = P[id];
      var pin = el('g', { 'class': 'pin' + (p.base ? ' base' : ''), 'data-id': id, tabindex: p.base ? -1 : 0, role: p.base ? 'img' : 'button', 'aria-label': p.n }, g);
      el('circle', { 'class': 'hit', cx: p.x, cy: p.y, r: (id === 'sigiriya' || id === 'dambulla') ? 9 : 14 }, pin);
      el('circle', { 'class': 'dot', cx: p.x, cy: p.y, r: p.base ? 5.5 : 4.2 }, pin);
      if (p.base) {
        var t = el('text', { x: p.x + 1, y: p.y + 14 }, pin); t.textContent = '✈ BIA';
        return;
      }
      var num = el('text', { 'class': 'num', x: p.x, y: p.y + .3 }, numsG());
      var dx = 7, a = p.a || 'r', tx = p.x + dx, ty = p.y + 3, anchor = 'start';
      if (a === 'l') { tx = p.x - dx; anchor = 'end'; }
      if (a === 't') { tx = p.x; ty = p.y - 8; anchor = 'middle'; }
      if (a === 'b') { tx = p.x; ty = p.y + 14; anchor = 'middle'; }
      var lab = el('text', { x: tx, y: ty, 'text-anchor': anchor }, pin);
      lab.textContent = p.n;
      pin.addEventListener('click', function () { toggle(id); });
      pin.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(id); } });
      pin._num = num;
    });
  }

  var fromGuide = false;
  function toggle(id) {
    var i = route.findIndex(function (r) { return r.id === id; });
    edited = !!theme;
    lastPlace = id; lastAct = i >= 0 ? 'removed' : 'added'; region = regionOf(id);
    if (i >= 0) route.splice(i, 1);
    else route.push({ id: id, nights: ['dambulla', 'polonnaruwa', 'galle', 'pinnawala', 'nuwaraeliya'].indexOf(id) >= 0 ? 0 : 1 });
    renderPlan(true);
    var pn = document.getElementById('placeNote');
    if (!fromGuide && matchMedia('(max-width:860px)').matches && !pn.hidden) pn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function pathFor(ids) {
    var pts = ids.map(function (id) { return P[id]; });
    if (pts.length < 2) return '';
    // curva suave (Catmull-Rom → Bézier)
    var d = 'M' + pts[0].x + ',' + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      var ten = Math.hypot(p2.x - p1.x, p2.y - p1.y) < 40 ? 10 : 6;
      var c1x = p1.x + (p2.x - p0.x) / ten, c1y = p1.y + (p2.y - p0.y) / ten;
      var c2x = p2.x - (p3.x - p1.x) / ten, c2y = p2.y - (p3.y - p1.y) / ten;
      // desviar a curva de lugares que não estão na rota (para não parecerem paragens)
      Object.keys(P).forEach(function (k) {
        if (ids.indexOf(k) >= 0 || P[k].base) return;
        var pk = P[k], obs = [pk];
        obs.forEach(function (q) {
        for (var it = 0; it < 6; it++) {
          var best = 1e9, bx = 0, by = 0;
          for (var t = .1; t <= .9; t += .05) {
            var u = 1 - t, x = u*u*u*p1.x + 3*u*u*t*c1x + 3*u*t*t*c2x + t*t*t*p2.x, y = u*u*u*p1.y + 3*u*u*t*c1y + 3*u*t*t*c2y + t*t*t*p2.y;
            var dd = Math.hypot(x - q.x, y - q.y); if (dd < best) { best = dd; bx = x; by = y; }
          }
          if (best >= 10) break;
          var vx = bx - q.x, vy = by - q.y, vl = Math.hypot(vx, vy);
          if (vl < .01) { vx = p2.y - p1.y; vy = p1.x - p2.x; vl = Math.hypot(vx, vy) || 1; }
          var push = Math.min(11 - best, 6) * 1.5;
          c1x += vx / vl * push; c1y += vy / vl * push; c2x += vx / vl * push; c2y += vy / vl * push;
        }
        });
      });
      d += ' C' + c1x.toFixed(1) + ',' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ',' + c2y.toFixed(1) + ' ' + p2.x + ',' + p2.y;
    }
    return d;
  }

  function animateStroke(path) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var L = path.getTotalLength();
    if (!L) return;
    path.style.transition = 'none';
    path.style.strokeDasharray = L;
    path.style.strokeDashoffset = L;
    path.getBoundingClientRect();
    path.style.transition = 'stroke-dashoffset ' + Math.min(2.4, .4 + L / 500) + 's ease-out';
    path.style.strokeDashoffset = 0;
  }

  function withAirport() {
    var ids = route.map(function (r) { return r.id; });
    if (document.getElementById('pAirport').checked && ids.length) ids = ['airport'].concat(ids, ['airport']);
    return ids;
  }

  function renderPlan(animate) {
    var rp = document.getElementById('planRoute');
    rp.setAttribute('d', pathFor(withAirport()));
    if (animate) animateStroke(rp);

    document.querySelectorAll('#pins .pin').forEach(function (pin) {
      var id = pin.getAttribute('data-id');
      var i = route.findIndex(function (r) { return r.id === id; });
      pin.classList.toggle('on', i >= 0);
      if (pin._num) pin._num.textContent = i >= 0 ? i + 1 : '';
      if (!P[id].base) pin.setAttribute('aria-pressed', i >= 0);
    });

    var ol = document.getElementById('stops');
    ol.innerHTML = '';
    route.forEach(function (r, i) {
      var li = document.createElement('li'); li.setAttribute('data-id', r.id);
      li.innerHTML = '<span class="nm"></span><span class="nights"><button type="button" class="minus" aria-label="−">−</button><b></b><span class="u"></span><button type="button" class="plus" aria-label="+">+</button></span><button type="button" class="rm">✕</button><button type="button" class="ds" aria-expanded="false"></button>';
      li.querySelector('.nm').textContent = P[r.id].n;
      li.querySelector('.ds').textContent = T('pl.' + r.id);
      var ds = li.querySelector('.ds');
      if (openDs[r.id]) { li.classList.add('open'); ds.setAttribute('aria-expanded', 'true'); }
      ds.onclick = function () { openDs[r.id] = !openDs[r.id]; li.classList.toggle('open', !!openDs[r.id]); ds.setAttribute('aria-expanded', !!openDs[r.id]); };
      li.querySelector('b').textContent = r.nights || '';
      li.querySelector('.u').textContent = r.nights === 0 ? T('plan.visit') : (r.nights === 1 ? T('plan.night') : T('plan.nights'));
      var bs = li.querySelectorAll('.nights button');
      bs[0].setAttribute('aria-label', T('plan.less') + ' ' + P[r.id].n); bs[1].setAttribute('aria-label', T('plan.more') + ' ' + P[r.id].n);
      if (r.nights === 0) bs[0].setAttribute('aria-disabled', 'true');
      if (r.nights === 14) bs[1].setAttribute('aria-disabled', 'true');
      bs[0].onclick = function () { if (r.nights === 0) return; edited = !!theme; r.nights--; renderPlan(false); refocus(r.id, 'minus'); };
      bs[1].onclick = function () { if (r.nights === 14) return; edited = !!theme; r.nights++; renderPlan(false); refocus(r.id, 'plus'); };
      var rm = li.querySelector('.rm'); rm.setAttribute('aria-label', T('plan.remove') + ' ' + P[r.id].n);
      rm.onclick = function () { edited = !!theme; if (lastPlace === r.id) lastPlace = null; delete openDs[r.id]; route.splice(i, 1); renderPlan(true);
        var nx = route[i] || route[i - 1]; if (nx) refocus(nx.id, 'rm'); else { var c = document.querySelector('.chip[data-preset]'); if (c) c.focus(); } };
      ol.appendChild(li);
    });
    var tn = document.getElementById('themeNote');
    if (!route.length) theme = null;
    tn.hidden = !theme;
    if (theme) {
      tn.innerHTML = '<span></span> <a href="#stops"></a>';
      tn.firstChild.textContent = T('th.' + theme + '.n') + (edited ? ' ' + T('plan.edited') : '');
      tn.lastChild.textContent = T('plan.adjust').replace(/\s*↓\s*$/, '');
      var ar = document.createElement('span'); ar.className = 'dn'; ar.setAttribute('aria-hidden', 'true'); ar.textContent = ' ↓'; tn.lastChild.appendChild(ar);
    }
    document.querySelectorAll('[data-preset]').forEach(function (b) {
      var on = b.getAttribute('data-preset') === theme;
      b.setAttribute('aria-pressed', on); b.classList.toggle('edited', on && edited);
    });
    var pn = document.getElementById('placeNote');
    pn.hidden = !lastPlace;
    if (lastPlace) {
      var k = route.findIndex(function (r) { return r.id === lastPlace; });
      pn.innerHTML = '<small></small><b></b> <span></span>';
      pn.querySelector('small').textContent = lastAct === 'removed' ? T('plan.removed') : T('plan.added').replace('{n}', k + 1);
      pn.querySelector('b').textContent = P[lastPlace].n;
      pn.querySelector('span').textContent = lastAct === 'removed' ? '' : T('pl.' + lastPlace);
    }
    document.getElementById('empty').hidden = route.length > 0;
    var n = route.reduce(function (s, r) { return s + r.nights; }, 0);
    document.getElementById('total').textContent = route.length ? (n === 1 ? T('plan.total').replace(T('plan.nights'), T('plan.night')) : T('plan.total')).replace('{n}', n).replace('{d}', n + 1) : '';
    document.getElementById('clear').hidden = !route.length;
    var send = document.getElementById('sendPlan');
    /* sem paragens o botão não fica morto: abre uma mensagem simples */
    var sl = send.querySelector('span');
    send.classList.remove('disabled'); send.removeAttribute('aria-disabled'); send.removeAttribute('tabindex');
    if (route.length) { send.href = waLink(planMessage(n)); sl.textContent = T('plan.send'); }
    else { send.href = waLink(simpleMsg('hello')); sl.textContent = T('cta.wa'); }
    var pp = document.getElementById('pPeople'), pn = document.getElementById('peopleNote');
    if (pp && pn) pn.hidden = !(+pp.value > 6);
    renderGuide();
  }

  /* ---------- Guia dos lugares: ler sobre cada sítio sem ter de o escolher ---------- */
  var REGIONS = [
    ['culture', ['sigiriya', 'dambulla', 'polonnaruwa', 'anuradhapura']],
    ['hills', ['kandy', 'nuwaraeliya', 'ella', 'pinnawala']],
    ['south', ['galle', 'mirissa', 'hiriketiya', 'bentota']],
    ['parks', ['yala', 'udawalawe', 'wilpattu']],
    ['west', ['negombo', 'colombo', 'kalpitiya']],
    ['ne', ['trincomalee', 'arugam', 'jaffna']]
  ];
  var region = 'culture';
  function regionOf(id) { for (var i = 0; i < REGIONS.length; i++) if (REGIONS[i][1].indexOf(id) >= 0) return REGIONS[i][0]; return region; }
  function renderGuide() {
    var tabs = document.querySelector('.rtabs'), box = document.getElementById('gcards');
    if (!tabs || !box) return;
    tabs.innerHTML = '';
    REGIONS.forEach(function (rg) {
      var t = document.createElement('button');
      t.type = 'button'; t.className = 'rtab'; t.setAttribute('role', 'tab'); t.id = 'rt-' + rg[0];
      t.setAttribute('aria-selected', rg[0] === region); t.tabIndex = rg[0] === region ? 0 : -1;
      t.setAttribute('aria-controls', 'gcards');
      var n = rg[1].filter(function (id) { return route.some(function (r) { return r.id === id; }); }).length;
      t.textContent = T('rg.' + rg[0]);
      if (n) { var c = document.createElement('span'); c.className = 'rcount'; c.textContent = n; t.appendChild(c); }
      t.onclick = function () { region = rg[0]; renderGuide(); var a = document.getElementById('rt-' + region); if (a) a.focus({ preventScroll: true }); };
      tabs.appendChild(t);
    });
    box.setAttribute('aria-labelledby', 'rt-' + region);
    box.innerHTML = '';
    REGIONS.filter(function (rg) { return rg[0] === region; })[0][1].forEach(function (id) {
      var k = route.findIndex(function (r) { return r.id === id; });
      var card = document.createElement('article'); card.className = 'gcard' + (k >= 0 ? ' on' : '');
      card.innerHTML = '<h4></h4><p></p><button type="button" class="gadd"></button>';
      card.querySelector('h4').textContent = P[id].n;
      card.querySelector('p').textContent = T('pl.' + id);
      var b = card.querySelector('.gadd');
      b.setAttribute('aria-pressed', k >= 0);
      b.textContent = k >= 0 ? T('guide.in') + ' · ' + T('guide.stop').replace('{n}', k + 1) : '+ ' + T('guide.add');
      b.setAttribute('aria-label', (k >= 0 ? T('guide.in') : T('guide.add')) + ': ' + P[id].n);
      b.onclick = function () { var y0 = this.getBoundingClientRect().top; fromGuide = true; toggle(id); fromGuide = false; var nb = document.querySelector('.gcard .gadd[data-id="' + id + '"]'); if (nb) { nb.focus({ preventScroll: true }); var dy = nb.getBoundingClientRect().top - y0; if (Math.abs(dy) > 1) scrollBy({ top: dy, behavior: 'instant' }); } };
      b.setAttribute('data-id', id);
      box.appendChild(card);
    });
  }
  document.addEventListener('keydown', function (e) {
    var t = e.target; if (!t.classList || !t.classList.contains('rtab')) return;
    var i = REGIONS.findIndex(function (r) { return r[0] === region; });
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault(); i = (i + (e.key === 'ArrowRight' ? 1 : REGIONS.length - 1)) % REGIONS.length;
      region = REGIONS[i][0]; renderGuide(); document.getElementById('rt-' + region).focus();
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault(); i = e.key === 'Home' ? 0 : REGIONS.length - 1;
      region = REGIONS[i][0]; renderGuide(); document.getElementById('rt-' + region).focus();
    }
  });

  function refocus(id, cls) { var b = document.querySelector('#stops li[data-id="' + id + '"] .' + cls); if (b) b.focus({ preventScroll: true }); }
  function loadPreset(name) {
    openDs = {};
    route = PRESETS[name].map(function (r) { return { id: r[0], nights: r[1] }; });
    theme = name; edited = false; lastPlace = null;
    renderPlan(true);
  }

  function fmtDate(v) {
    if (!v) return 'not decided yet';
    var d = new Date(v + 'T12:00:00');
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function planMessage(n) {
    var air = document.getElementById('pAirport').checked;
    var lines = ['Hi Kan! I found you through your website.', 'I would like to travel around Sri Lanka with you:', '',
      '- Arrival: ' + fmtDate(document.getElementById('pDate').value),
      '- Travellers: ' + (document.getElementById('pPeople').value || 'not sure yet'), '',
      'My route' + (air ? ' (from the airport)' : '') + ':'];
    if (theme) lines.splice(lines.length - 1, 0, (edited ? 'Started from route idea: ' : 'Route idea: ') + I18N.en['th.' + theme] + (edited ? ' (I changed it)' : ''), '');
    route.forEach(function (r, i) {
      lines.push((i + 1) + '. ' + P[r.id].n + ' – ' + (r.nights === 0 ? 'visit' : r.nights + (r.nights === 1 ? ' night' : ' nights')));
    });
    if (air) lines.push('-> Back to the airport');
    lines.push('', 'Total: ' + n + ' nights / ' + (n + 1) + ' days', '', 'Could you send me your advice and a price? Thank you!');
    if (lang !== 'en' && lang !== 'si') lines[0] += ' (I speak ' + LANG_NAME[lang] + ', but English is fine.)';
    return lines.join('\n');
  }

  function waLink(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }

  function simpleMsg(kind) {
    var m = {
      day: 'Hi Kan! I found you through your website. I would like to ask about a day trip.\nDate: \nPick-up (hotel/town): \nPeople: \nWhere I would like to go: ',
      airport: 'Hi Kan! I found you through your website. I need an airport transfer.\nFlight & date/time: \nFrom/To: \nPeople & luggage: ',
      hello: 'Hi Kan! I found you through your website. I am planning a trip to Sri Lanka.\nDates: \nPeople: '
    }[kind || 'hello'];
    if (lang !== 'en' && lang !== 'si') m = m.replace('your website.', 'your website. (I speak ' + LANG_NAME[lang] + ', but English is fine.)');
    return m;
  }

  function setWaLinks() {
    document.querySelectorAll('.js-wa').forEach(function (a) { a.href = waLink(simpleMsg(a.getAttribute('data-msg'))); });
  }

  /* ---------- Línguas ---------- */
  function setLang(l) {
    lang = LANGS.indexOf(l) >= 0 ? l : 'en';
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : lang;
    document.title = T('doc.title');
    var md = document.querySelector('meta[name=description]'); if (md && T('doc.desc')) md.content = T('doc.desc');
    document.querySelectorAll('[data-i18n]').forEach(function (e) { e.innerHTML = T(e.getAttribute('data-i18n')); });
    document.querySelectorAll('.chip[data-preset], .hchip').forEach(function (c) { var t = c.textContent.split(' · '); if (t.length === 2) { c.innerHTML = '<span></span> <small></small>'; c.firstChild.textContent = t[0]; c.lastChild.textContent = t[1]; } });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (e) { e.alt = T(e.getAttribute('data-i18n-alt')); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (e) { e.setAttribute('aria-label', T(e.getAttribute('data-i18n-aria'))); });
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang); });
    var sel = document.querySelector('.lang-sel'); if (sel) sel.value = lang;
    try { localStorage.setItem('kt-lang', lang); } catch (e) {}
    if (location.search.indexOf('lang=') >= 0) try { history.replaceState(null, '', location.pathname + '?lang=' + lang + location.hash); } catch (e) {}
    setWaLinks();
    renderPlan(false);
    var loc = { en: 'en-GB', pt: 'pt-PT', es: 'es-ES', fr: 'fr-FR', si: 'si-LK' }[lang];
    document.querySelectorAll('.rd').forEach(function (e) {
      var raw = e.getAttribute('data-d'), m = /^([A-Z][a-z]{2}) (\d{4})$/.exec(raw);
      var mi = m ? 'JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(m[1]) / 3 : -1;
      var d = mi >= 0 ? new Date(+m[2], mi, 15) : NaN;
      try { e.textContent = isNaN(d) ? raw : d.toLocaleDateString(loc, { month: lang === 'pt' ? 'long' : 'short', year: 'numeric' }); } catch (x) {}
    });
    document.dispatchEvent(new CustomEvent('kt-lang', { detail: lang }));
  }

  /* ---------- Carrinha: aproxima-se com o scroll, notas aparecem ---------- */
  function vanMotion() {
    var st = document.querySelector('.van-stage'); if (!st) return;
    var img = st.querySelector('.van-photo'), notes = st.querySelectorAll('.vnote');
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, ticking = false;
    function upd() {
      ticking = false;
      var r = st.getBoundingClientRect(), vh = innerHeight;
      var p = Math.max(0, Math.min(1, (vh - r.top) / (vh * .6 + r.height * .4)));
      if (!reduce) {
        img.style.setProperty('--vz', (1.14 - .14 * p).toFixed(4));
        img.style.setProperty('--vx', ((1 - p) * 4).toFixed(2) + '%');
      }
      notes.forEach(function (n, i) { if (p > .3 + i * .1) n.classList.add('in'); });
    }
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener('resize', upd);
    upd();
    /* telemóvel: uma nota de cada vez, com um círculo desenhado na parte da carrinha */
    var mq = matchMedia('(max-width:860px)'), ring = st.querySelector('.ring'), dots = st.querySelectorAll('.vdots i');
    var order = [0, 1, 2, 3], spots = { v3: [22, 10, 56, 26], v4: [36, 22, 30, 16], v1: [5, 3, 88, 92], v2: [7, 18, 17, 66] };
    var k = 0, timer = null, seen = false, paused = false, pb = st.querySelector('.vpause');
    function show(j) {
      k = (j + order.length) % order.length;
      var n = notes[order[k]], c = n.className.match(/v[1-4]/)[0], sp = spots[c];
      notes.forEach(function (x) { x.classList.toggle('cur', x === n); });
      dots.forEach(function (d, i) { d.classList.toggle('on', i === k); });
      st.style.setProperty('--rx', sp[0] + '%'); st.style.setProperty('--ry', sp[1] + '%');
      st.style.setProperty('--rw', sp[2] + '%'); st.style.setProperty('--rh', sp[3] + '%');
      ring.classList.remove('draw'); void ring.getBoundingClientRect(); ring.classList.add('draw');
    }
    var steps = 0;
    function play() { steps = 0; clearInterval(timer); if (paused) return; timer = setInterval(function () { show(k + 1); if (++steps >= order.length * 2 - 1) clearInterval(timer); }, 4200); }
    function setup() {
      reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      var on = false;   // sem carrossel nem círculos: no telemóvel as quatro notas ficam sempre à vista
      st.classList.toggle('js-vc', on);
      if (!on) { clearInterval(timer); notes.forEach(function (x) { x.classList.remove('cur'); }); return; }
      show(k); if (seen) play();
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen = e.isIntersecting; if (st.classList.contains('js-vc')) { if (seen) { show(k); play(); } else clearInterval(timer); } });
    }, { threshold: .4 }).observe(st);
    st.addEventListener('click', function (e) { if (e.target.closest('.vpause')) return; if (st.classList.contains('js-vc')) { show(k + 1); play(); } });
    pb.addEventListener('click', function () {
      paused = !paused; pb.setAttribute('aria-pressed', paused); st.classList.toggle('paused', paused);
      if (paused) clearInterval(timer); else if (seen) play();
    });
    var rm = matchMedia('(prefers-reduced-motion: reduce)'); (rm.addEventListener ? rm.addEventListener('change', setup) : rm.addListener(setup));
    (mq.addEventListener ? mq.addEventListener('change', setup) : mq.addListener(setup));
    setup();
  }

  /* ---------- Aparecer ao fazer scroll ---------- */
  function reveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }


  /* partilhado */
  window.KT = {
    P: P, pathFor: pathFor, T: function (k) { return T(k); },
    loadPreset: function (name) { loadPreset(name); }
  };

  /* ---------- Arranque ---------- */
  renderReviews();
  buildPins();
  document.querySelectorAll('.lang button').forEach(function (b) { b.onclick = function () { setLang(b.getAttribute('data-lang')); }; });
  /* telemóvel: menu com botões grandes */
  var mb = document.querySelector('.menu-btn'), mn = document.getElementById('mnav');
  function menu(open) { mb.setAttribute('aria-expanded', open); mn.hidden = !open; document.body.classList.toggle('menu-open', open); }
  mb.onclick = function () { menu(mn.hidden); if (!mn.hidden) mn.querySelector('a').focus(); };
  mn.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !mn.hidden) { menu(false); mb.focus(); } });
  document.addEventListener('click', function (e) { if (!mn.hidden && !e.target.closest('.mnav, .menu-btn')) menu(false); });
  var lsel = document.querySelector('.lang-sel');
  if (lsel) lsel.onchange = function () { setLang(lsel.value); };
  document.querySelectorAll('[data-preset]').forEach(function (b) {
    b.onclick = function () { loadPreset(b.getAttribute('data-preset')); };
  });
  /* topo: escolher já o tipo de viagem leva ao planeador com a ideia carregada */
  document.querySelectorAll('.hchip[data-go]').forEach(function (b) {
    b.onclick = function () {
      loadPreset(b.getAttribute('data-go'));
      var t = document.querySelector('#plan .ideas');
      if (t) { t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        var c = document.querySelector('.chip[data-preset="' + b.getAttribute('data-go') + '"]'); if (c) c.focus({ preventScroll: true }); }
    };
  });
  document.getElementById('clear').onclick = function () { route = []; openDs = {}; theme = null; edited = false; lastPlace = null; renderPlan(false); var c = document.querySelector('.chip[data-preset]'); if (c) c.focus({ preventScroll: true }); };
  ['pDate', 'pPeople', 'pAirport'].forEach(function (id) {
    document.getElementById(id).addEventListener('input', function () { renderPlan(id === 'pAirport'); });
  });
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null; try { saved = localStorage.getItem('kt-lang'); } catch (e) {}
  /* 1.º o link (?lang=), depois a escolha guardada, depois a língua do telemóvel */
  var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || '').slice(0, 2).toLowerCase();
  setLang(LANGS.indexOf(q) >= 0 ? q : (LANGS.indexOf(saved) >= 0 ? saved : (LANGS.indexOf(nav) >= 0 ? nav : 'en')));
  vanMotion();
  reveal();
  /* desempenho: as pequenas animações da faixa só correm enquanto se faz scroll */
  var stopT = 0;
  var planSec = document.getElementById('plan'), emptyEl = document.getElementById('empty');
  function atTop() {
    document.body.classList.toggle('at-top', scrollY < 40);
    // dentro do planeador com rota feita: só fica o botão de mandar o plano (sem faixa nem botão do Kan por cima)
    var r = planSec.getBoundingClientRect(), mid = innerHeight * .6;
    document.body.classList.toggle('in-plan', !!emptyEl && emptyEl.hidden && r.top < mid && r.bottom > mid);
  }
  atTop();
  addEventListener('scroll', function () {
    atTop();
    if (!stopT) document.body.classList.add('scrolling');
    clearTimeout(stopT); stopT = setTimeout(function () { document.body.classList.remove('scrolling'); stopT = 0; }, 1500);
  }, { passive: true });
})();

/* telemóvel: as opiniões ficam em lista; um botão mostra as restantes */
(function () { var b = document.getElementById('revAll'), l = document.getElementById('revList'); if (b && l) b.addEventListener('click', function () { l.classList.add('all'); b.hidden = true; var n = l.children[3]; if (n) { n.setAttribute('tabindex', '-1'); n.focus({ preventScroll: true }); } }); })();

/* telemóvel: tocar numa opinião mostra o texto completo */
document.addEventListener('click', function (e) {
  var r = e.target.closest && e.target.closest('.rev');
  if (r && !e.target.closest('a')) { r.classList.toggle('open'); var m = r.querySelector('.more'); if (m) m.setAttribute('aria-expanded', r.classList.contains('open')); }
});

/* opiniões cortadas: mostrar "ler mais" só quando o texto não cabe */
(function () {
  function mark() {
    document.querySelectorAll('.rev').forEach(function (r) {
      var p = r.querySelector('p');
      if (!r.classList.contains('open')) r.classList.toggle('clamped', p.scrollHeight > p.clientHeight + 2);
    });
  }
  addEventListener('load', mark);
  addEventListener('resize', mark);
  document.addEventListener('kt-lang', function () { setTimeout(mark, 50); });
})();

/* secrets: só é foco de teclado quando desliza (telemóvel) */
(function () {
  var g = document.querySelector('.sec-grid'); if (!g) return;
  function f() { if (g.scrollWidth > g.clientWidth + 2) g.tabIndex = 0; else g.removeAttribute('tabindex'); }
  addEventListener('load', f); addEventListener('resize', f);
})();

/* abertura: a ilha vai mostrando o país */
(function () {
  var st = document.querySelector('.isle-stage'); if (!st) return;
  var imgs = st.querySelectorAll('.isle-clip img'), lab = st.querySelector('.isle-lab'), pin = st.querySelector('.isle-pin');
  var S = [['Ella', 62, 76, 6000], ['Sigiriya', 49, 48, 3400], ['Dambulla', 44.5, 50.4, 3400], ['Polonnaruwa', 60, 48.4, 3400], ['Kandy', 44, 65, 3400], ['Nuwara Eliya', 50.5, 73.7, 3400], ['Udawalawe', 55, 86, 3400]], i = 0;
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || imgs.length < 2) return;
  /* botão para parar a ilha (as fotos e o movimento) */
  var paused = false, ipb = st.querySelector('.isle-pause');
  if (ipb) ipb.onclick = function () { paused = !paused; ipb.setAttribute('aria-pressed', String(paused)); st.classList.toggle('paused', paused); };
  function next() {
    var n = (i + 1) % imgs.length;
    load(n); load((n + 1) % imgs.length);
    if (!paused && !document.hidden && scrollY < innerHeight * .8 && imgs[n].complete && imgs[n].naturalWidth) {
      imgs[i].classList.remove('on'); imgs[n].classList.add('on'); i = n;
      lab.classList.add('sw'); pin.style.left = S[i][1] + '%'; pin.style.top = S[i][2] + '%';
      setTimeout(function () { lab.textContent = S[i][0]; lab.classList.remove('sw'); }, 380);
    }
    setTimeout(next, S[i][3]);
  }
  /* cada foto só é pedida quando está quase a aparecer, para não atrasar as outras */
  function load(k) { var im = imgs[k]; if (im.dataset.src) { im.src = im.dataset.src; im.removeAttribute('data-src'); } }
  setTimeout(function () { load(1); setTimeout(next, 3000); }, 2500);
})();

/* telemóvel: guia dos lugares fechado, história resumida */
(function () {
  var g = document.getElementById('guide'), h = g && (g.querySelector('h3 .gt') || g.querySelector('h3')), mq = matchMedia('(max-width:860px)');
  if (h) {
    var c = document.createElement('i'); c.className = 'chev'; c.setAttribute('aria-hidden', 'true');
    function chev() { if (!h.contains(c)) h.appendChild(c); }
    function set(shut) { g.classList.toggle('shut', shut); if (mq.matches) { h.setAttribute('role', 'button'); h.tabIndex = 0; h.setAttribute('aria-expanded', String(!shut)); } else { h.removeAttribute('role'); h.removeAttribute('tabindex'); h.removeAttribute('aria-expanded'); } chev(); }
    set(mq.matches);
    function tog() { if (mq.matches) set(!g.classList.contains('shut')); }
    h.addEventListener('click', tog);
    h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
    mq.addEventListener('change', function () { set(mq.matches); });
    document.addEventListener('kt-lang', chev);
  }
  var b = document.getElementById('stMore');
  if (b) b.addEventListener('click', function () { var n = b.closest('.note') || b.parentNode; n.classList.add('open'); });
})();

/* clip do Kan a conduzir: só toca quando está à vista */
(function () {
  var v = document.querySelector('.gvid'); if (!v) return;
  /* a imagem de capa só é pedida quando o vídeo se aproxima do ecrã */
  function poster() { if (v.dataset.poster) { v.poster = v.dataset.poster; v.removeAttribute('data-poster'); } }
  if (!('IntersectionObserver' in window)) { poster(); return; }
  var po = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { poster(); po.disconnect(); } }, { rootMargin: '900px 0px' }); po.observe(v);
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { poster(); v.controls = true; return; }
  new IntersectionObserver(function (e) { if (e[0].isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }, { threshold: .5 }).observe(v);
})();

/* abre a pergunta da licença quando se toca na linha da abertura */
(function () {
  function open() { if (location.hash === '#faq-lic') { var d = document.getElementById('faq-lic'); if (d) d.open = true; } }
  addEventListener('hashchange', open); open();
  var a = document.querySelector('.ratings .lic a'); if (a) a.addEventListener('click', function () { var d = document.getElementById('faq-lic'); if (d) d.open = true; });
})();
