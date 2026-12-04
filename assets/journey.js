/* "A viagem com o Kan": a ilha desenha-se, a carrinha percorre a rota com o scroll
   e os animais aparecem no sítio onde se podem ver. Sem bibliotecas. */
(function () {
  'use strict';
  var KT = window.KT, P = KT.P, NS = 'http://www.w3.org/2000/svg';
  var T = function (k) { return KT.T(k); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Fotos da Wikimedia Commons (licenças livres, uso comercial permitido com atribuição) */
  var CREDITS = {
    'places/polonnaruwa': ['Gal Vihara, Polonnaruwa', 'Jerzy Strzelecki', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Gal_Vihara-_Reclining_image(js).jpg'],
    'places/kandy': ['Temple of the Tooth, Kandy', 'A.Savin', 'FAL', 'https://commons.wikimedia.org/wiki/File:SL_Kandy_asv2020-01_img34_Sacred_Tooth_Temple.jpg'],
    'places/mirissa': ['Coconut Tree Hill, Mirissa', 'Swanthika', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coconut_tree_hills.jpg'],
    'places/galle': ['Galle lighthouse', 'Samal Nadeeshan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lighthouse_Galle,_Sri_Lanka.jpg'],
    'animals/leopard': ['Sri Lankan leopard', 'Charles J. Sharp', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sri_Lankan_leopard_(Panthera_pardus_kotiya)_female_5.jpg'],
    'animals/whale': ['Blue whale, Sri Lanka', 'Peyman Zehtab Fard', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Sri_Lanka_Blue_Whale_(16129913274).jpg'],
    'animals/turtle': ['Sea turtle', 'Jithma Kalingu', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Follow_the_sea_turtle.jpg'],
    'animals/flyingfox': ['Flying foxes, Peradeniya', 'Bernard Gagnon', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Botanical_Garden_of_Peradeniya_07.jpg'],
    'animals/crocodile': ['Mugger crocodile', 'Charles J. Sharp', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mugger_crocodile_(Crocodylus_palustris)_Gal_Oya.jpg'],
    'animals/macaque': ['Toque macaque', 'Charles J. Sharp', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Toque_macaque_(Macaca_sinica_sinica)_juvenile.jpg'],
    'animals/peacock': ['Peacock at Yala', 'Manelka Jayasundara', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:A_Peacock_at_Yala_National_Park.jpg']
  };

  /* A rota da nossa viagem (29 nov – 13 dez 2026) */
  var ROUTE = ['airport', 'negombo', 'sigiriya', 'polonnaruwa', 'dambulla', 'kandy', 'nuwaraeliya', 'ella', 'yala', 'hiriketiya', 'mirissa', 'galle', 'colombo', 'airport'];
  var CARDS = [ // ponto da rota onde a carrinha pára + foto
    { at: 1, img: 'airport' }, { at: 2, img: 'kan-pidurangala' }, { at: 3, img: 'places/polonnaruwa' },
    { at: 5, img: 'places/kandy' }, { at: 6, img: 'train' }, { at: 7, img: 'nine-arch' },
    { at: 8, img: 'elephant' }, { at: 10, img: 'places/mirissa' }, { at: 13, img: 'places/galle' }
  ];
  var ANIMALS = [ // x, y no mapa; aparece quando a carrinha chega ao cartão "card"
    { id: 'macaque', x: 172, y: 190, card: 2 },
    { id: 'flyingfox', x: 104, y: 258, card: 3 },
    { id: 'elephant', x: 147, y: 352, card: 6, img: 'elephant' },
    { id: 'peacock', x: 182, y: 343, card: 6 },
    { id: 'leopard', x: 214, y: 352, card: 6 },
    { id: 'crocodile', x: 228, y: 378, card: 6 },
    { id: 'turtle', x: 152, y: 426, card: 7 },
    { id: 'whale', x: 96, y: 436, card: 7 }
  ];
  var LABEL = { negombo: 'l', sigiriya: 't', polonnaruwa: 'r', dambulla: 'l', kandy: 'r', nuwaraeliya: 'l', ella: 'r', yala: 'b', hiriketiya: 'b', mirissa: 'b', galle: 'l', colombo: 'l' };

  var svg = document.getElementById('jmap');
  if (!svg) return;
  var island = document.getElementById('jIsland');
  var base = document.getElementById('jRouteBase');
  var route = document.getElementById('jRoute');
  var van = document.getElementById('jVan');
  var stepsEl = document.getElementById('jSteps');
  var sea = svg.querySelector('.j-sea');
  var card = document.getElementById('aCard');

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function credLine(key) {
    var c = CREDITS[key];
    return c ? 'Photo: <a href="' + c[3] + '" target="_blank" rel="noopener">' + c[1] + '</a>, ' + c[2] : 'Photo: Kanchana Tours';
  }

  /* ---- rota e comprimentos ---- */
  var d = KT.pathFor(ROUTE);
  base.setAttribute('d', d); route.setAttribute('d', d);
  var L = route.getTotalLength();
  route.style.strokeDasharray = L; route.style.strokeDashoffset = L;
  // comprimento ao longo do caminho em cada ponto da rota (amostragem)
  var N = 900, samples = [];
  for (var s = 0; s <= N; s++) { var pt = route.getPointAtLength(L * s / N); samples.push([pt.x, pt.y]); }
  var PL = [], from = 0;
  ROUTE.forEach(function (id, k) {
    var p = P[id], best = from, bd = 1e9;
    for (var j = from; j <= N; j++) {
      var dx = samples[j][0] - p.x, dy = samples[j][1] - p.y, dd = dx * dx + dy * dy;
      if (dd < bd) { bd = dd; best = j; }
      if (dd > bd + 400 && j > best + 60) break;
    }
    PL[k] = k === ROUTE.length - 1 ? L : L * best / N; from = best;
  });
  var CL = [0].concat(CARDS.map(function (c) { return PL[c.at]; }));

  /* ---- paragens ---- */
  var gStops = document.getElementById('jStops');
  var stopEls = [];
  ROUTE.forEach(function (id, k) {
    if (k === ROUTE.length - 1) return;
    var p = P[id], g = el('g', { 'class': 'j-stop' }, gStops);
    el('circle', { cx: p.x, cy: p.y, r: id === 'airport' ? 4.5 : 3.4 }, g);
    var a = LABEL[id], t;
    if (id === 'airport') t = el('text', { x: p.x + 7, y: p.y + 3 }, g), t.textContent = '✈ BIA';
    else if (a) {
      var x = p.x + 6, y = p.y + 3, anc = 'start';
      if (a === 'l') { x = p.x - 6; anc = 'end'; }
      if (a === 't') { x = p.x; y = p.y - 7; anc = 'middle'; }
      if (a === 'b') { x = p.x; y = p.y + 12; anc = 'middle'; }
      t = el('text', { x: x, y: y, 'text-anchor': anc }, g); t.textContent = P[id].n.replace(' (Tissa)', '');
    }
    stopEls.push({ g: g, len: PL[k] });
  });

  /* ---- animais ---- */
  var gA = document.getElementById('jAnimals');
  ANIMALS.forEach(function (a) {
    var src = 'images/' + (a.img || 'animals/' + a.id) + '.webp';
    var g = el('g', { 'class': 'animal', tabindex: 0, role: 'button', transform: 'translate(' + a.x + ' ' + a.y + ')' }, gA);
    var inner = el('g', {}, g);
    el('circle', { 'class': 'ring', r: 14.5 }, inner);
    el('image', { href: src, x: -13, y: -13, width: 26, height: 26, preserveAspectRatio: 'xMidYMid slice', 'clip-path': 'url(#circ)' }, inner);
    a.g = g;
    var open = function () { showAnimal(a, src); };
    g.addEventListener('click', open);
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
  function showAnimal(a, src) {
    card.hidden = false;
    card.querySelector('img').src = src;
    card.querySelector('img').alt = T('a.' + a.id + '.n');
    card.querySelector('h3').textContent = T('a.' + a.id + '.n');
    card.querySelector('.a-when').textContent = T('a.' + a.id + '.w');
    card.querySelector('.a-cred').innerHTML = credLine(a.img ? '' : 'animals/' + a.id);
    card._id = a.id;
  }
  card.querySelector('.a-close').onclick = function () { card.hidden = true; };

  /* ---- cartões das paragens ---- */
  function renderSteps() {
    stepsEl.innerHTML = '';
    CARDS.forEach(function (c, i) {
      var li = document.createElement('li');
      li.className = 'j-step';
      var key = c.img.indexOf('/') > 0 ? c.img : '';
      li.innerHTML = '<article class="j-card"><img loading="lazy" alt=""><div class="j-body"><span class="j-day"></span><h3></h3><p class="j-see"></p><p class="j-tip"><b></b> <span></span></p><p class="j-cred"></p></div></article>';
      li.querySelector('img').src = 'images/' + c.img + '.webp';
      li.querySelector('img').alt = T('j.' + i + '.t');
      li.querySelector('.j-day').textContent = T('j.' + i + '.d');
      li.querySelector('h3').textContent = T('j.' + i + '.t');
      li.querySelector('.j-see').textContent = T('j.' + i + '.s');
      li.querySelector('.j-tip b').textContent = T('j.tipL') + ':';
      li.querySelector('.j-tip span').textContent = T('j.' + i + '.k');
      var cr = li.querySelector('.j-cred');
      if (key) cr.innerHTML = credLine(key); else cr.remove();
      stepsEl.appendChild(li);
    });
    steps = [].slice.call(stepsEl.children);
    if (card._id && !card.hidden) {
      var a = ANIMALS.filter(function (x) { return x.id === card._id; })[0];
      showAnimal(a, card.querySelector('img').getAttribute('src'));
    }
    update();
  }
  var steps = [];

  /* ---- créditos no rodapé ---- */
  var cl = document.getElementById('credList');
  if (cl) Object.keys(CREDITS).forEach(function (k) {
    var c = CREDITS[k], li = document.createElement('li');
    li.innerHTML = c[0] + ': <a href="' + c[3] + '" target="_blank" rel="noopener">' + c[1] + '</a>, ' + c[2] + ' (Wikimedia Commons)';
    cl.appendChild(li);
  });

  /* ---- scroll ---- */
  var IL = island.getTotalLength();
  island.style.strokeDasharray = IL;
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var smooth = function (t) { return t * t * (3 - 2 * t); };
  var mobile = function () { return innerWidth <= 860; };

  function placeVan(len) {
    var a = route.getPointAtLength(Math.max(0, len - 1)), b = route.getPointAtLength(Math.min(L, len + 1));
    var p = route.getPointAtLength(len);
    var ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    var flip = ang > 90 || ang < -90;
    van.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + (p.y - 4).toFixed(1) + ') rotate(' + (flip ? ang - 180 : ang).toFixed(1) + ')' + (flip ? ' scale(-1 1)' : ''));
  }

  function update() {
    var vh = innerHeight, sec = svg.closest('section').getBoundingClientRect();
    // 1) a ilha desenha-se ao entrar na secção
    var p = reduce ? 1 : clamp((vh - sec.top) / (vh * 0.85));
    island.style.strokeDashoffset = (IL * (1 - clamp(p / 0.75))).toFixed(1);
    island.style.fillOpacity = clamp((p - 0.55) / 0.4);
    var ready = p > 0.85;
    sea.style.opacity = ready ? 1 : 0; base.style.opacity = ready ? 1 : 0; van.style.opacity = ready ? 1 : 0;

    // 2) a carrinha segue os cartões
    if (!steps.length) return;
    var anchor;
    if (mobile()) { var mb = document.querySelector('.j-map').getBoundingClientRect().bottom; anchor = mb + (vh - mb) * 0.45; }
    else anchor = vh * 0.55;
    var centers = steps.map(function (s) { var r = s.getBoundingClientRect(); return r.top + r.height / 2; });
    var gap = centers.length > 1 ? centers[1] - centers[0] : vh;
    var f; // -1 (aeroporto) … n-1 (último cartão)
    if (anchor <= centers[0]) f = clamp(1 - (centers[0] - anchor) / gap) - 1;
    else {
      f = centers.length - 1;
      for (var i = 0; i < centers.length - 1; i++) {
        if (anchor < centers[i + 1]) { f = i + (anchor - centers[i]) / (centers[i + 1] - centers[i]); break; }
      }
    }
    var k = Math.floor(f + 1), t = (f + 1) - k;
    var len = k >= CL.length - 1 ? CL[CL.length - 1] : CL[k] + smooth(clamp((t - 0.15) / 0.7)) * (CL[k + 1] - CL[k]);
    if (!ready) len = 0;
    route.style.strokeDashoffset = (L - len).toFixed(1);
    placeVan(len);
    stopEls.forEach(function (s) { s.g.classList.toggle('done', ready && s.len <= len + 0.5); });
    var act = Math.round(f);
    steps.forEach(function (s, i) { s.classList.toggle('active', i === act); });
    ANIMALS.forEach(function (a) { a.g.classList.toggle('show', ready && f >= a.card - 0.45); });
  }

  var ticking = false;
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); } }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  document.addEventListener('kt-lang', renderSteps);
  document.getElementById('jUse').onclick = function () {
    KT.loadPreset('tiago');
    document.getElementById('plan').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };
  renderSteps();
})();
