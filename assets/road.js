/* A carrinha do Kan desce a página: uma estrada nas margens liga as secções,
   a carrinha segue o scroll e os animais aparecem à beira da estrada.
   Sem bibliotecas. A estrada é recalculada quando a página muda de tamanho. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var T = function (k) { return window.KT ? window.KT.T(k) : k; };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Fotos da Wikimedia Commons (licenças livres, uso comercial permitido com atribuição) */
  var CREDITS = {
    'animals/leopard': ['Sri Lankan leopard', 'Charles J. Sharp', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sri_Lankan_leopard_(Panthera_pardus_kotiya)_female_5.jpg'],
    'animals/whale': ['Blue whale, Sri Lanka', 'Peyman Zehtab Fard', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Sri_Lanka_Blue_Whale_(16129913274).jpg'],
    'animals/turtle': ['Sea turtle', 'Jithma Kalingu', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Follow_the_sea_turtle.jpg'],
    'animals/flyingfox': ['Flying foxes, Peradeniya', 'Bernard Gagnon', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Botanical_Garden_of_Peradeniya_07.jpg'],
    'animals/crocodile': ['Mugger crocodile', 'Charles J. Sharp', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mugger_crocodile_(Crocodylus_palustris)_Gal_Oya.jpg'],
    'animals/macaque': ['Toque macaque', 'Charles J. Sharp', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Toque_macaque_(Macaca_sinica_sinica)_juvenile.jpg'],
    'animals/peacock': ['Peacock at Yala', 'Manelka Jayasundara', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:A_Peacock_at_Yala_National_Park.jpg']
  };

  /* Percurso: secções por ordem; nas fronteiras marcadas a estrada atravessa a página */
  var SECTIONS = ['why', 'story', 'tours', 'van', 'secrets', 'reviews', 'gallery', 'plan', 'faq', 'contact'];
  var CROSS = { tours: 1, secrets: 1, gallery: 1, faq: 1 };          // atravessa ANTES destas
  var ANIMALS = {                                                     // animal no espaço ANTES desta secção
    story: 'macaque', tours: 'flyingfox', van: 'elephant', secrets: 'peacock',
    reviews: 'leopard', gallery: 'crocodile', faq: 'turtle', contact: 'whale'
  };

  var main = document.querySelector('main');
  if (!main) return;

  /* ---- camadas ---- */
  var layer = document.createElement('div');
  layer.className = 'road-layer';
  layer.setAttribute('aria-hidden', 'false');
  document.body.appendChild(layer);
  var svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'road-svg');
  svg.setAttribute('aria-hidden', 'true');
  layer.appendChild(svg);
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  var road = el('path', { 'class': 'road' }, svg);
  var line = el('path', { 'class': 'road-line' }, svg);
  var done = el('path', { 'class': 'road-done' }, svg);
  var startSign = el('g', { 'class': 'road-sign' }, svg);
  el('circle', { r: 11 }, startSign);
  el('text', { y: 4.5, 'text-anchor': 'middle' }, startSign).textContent = '✈';
  var endSign = el('g', { 'class': 'road-sign park' }, svg);
  el('rect', { x: -10, y: -10, width: 20, height: 20, rx: 4 }, endSign);
  el('text', { y: 5, 'text-anchor': 'middle' }, endSign).textContent = 'P';

  /* carrinha vista de cima, virada para +x */
  var van = el('g', { 'class': 'kvan' }, svg);
  var vb = el('g', { 'class': 'kvan-body' }, van);
  el('rect', { x: 6, y: -11.2, width: 3, height: 2.6, rx: 1, fill: '#2f5d46' }, vb);
  el('rect', { x: 6, y: 8.6, width: 3, height: 2.6, rx: 1, fill: '#2f5d46' }, vb);
  el('rect', { x: -17, y: -9, width: 34, height: 18, rx: 5, fill: '#fffdf8', stroke: '#2f5d46', 'stroke-width': 1.3 }, vb);
  el('rect', { x: 7.5, y: -7.4, width: 5.5, height: 14.8, rx: 1.8, fill: '#33434d' }, vb);
  el('rect', { x: -15.2, y: -6.4, width: 2.6, height: 12.8, rx: 1, fill: '#33434d', opacity: .75 }, vb);
  el('rect', { x: -10, y: -1.7, width: 15, height: 3.4, rx: 1.2, fill: '#b4562b' }, vb);
  el('circle', { cx: 16, cy: -6, r: 1.4, fill: '#e3a33a' }, vb);
  el('circle', { cx: 16, cy: 6, r: 1.4, fill: '#e3a33a' }, vb);

  /* animais (botões HTML por cima da camada) */
  var animals = [];
  Object.keys(ANIMALS).forEach(function (sec) {
    var id = ANIMALS[sec];
    var img = id === 'elephant' ? 'elephant' : 'animals/' + id;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'road-animal';
    b.innerHTML = '<img src="images/' + img + '.webp" alt="" loading="lazy" width="96" height="96">';
    layer.appendChild(b);
    var a = { id: id, sec: sec, img: img, btn: b, y: 0, shown: false };
    b.addEventListener('click', function (e) { e.stopPropagation(); openCard(a); });
    animals.push(a);
  });
  var bubble = document.createElement('span');
  bubble.className = 'road-bubble';
  layer.appendChild(bubble);
  var tapped = false;

  /* cartão do animal */
  var card = document.createElement('div');
  card.className = 'road-card';
  card.hidden = true;
  card.setAttribute('role', 'dialog');
  card.innerHTML = '<button class="road-close" type="button" aria-label="Close">✕</button><img alt=""><div><h3></h3><p class="rc-when"></p><p class="rc-cred"></p></div>';
  document.body.appendChild(card);
  var openA = null, openY = 0;
  function fillCard(a) {
    card.querySelector('img').src = 'images/' + a.img + '.webp';
    card.querySelector('h3').textContent = T('a.' + a.id + '.n');
    card.querySelector('.rc-when').textContent = T('a.' + a.id + '.w');
    var c = CREDITS[a.img];
    card.querySelector('.rc-cred').innerHTML = c
      ? 'Photo: <a href="' + c[3] + '" target="_blank" rel="noopener">' + c[1] + '</a>, ' + c[2]
      : 'Photo: Kanchana Tours';
  }
  function openCard(a) {
    openA = a; openY = scrollY; tapped = true; bubble.classList.remove('on');
    fillCard(a); card.hidden = false;
    card.querySelector('.road-close').focus({ preventScroll: true });
  }
  function closeCard() { if (!openA) return; var b = openA.btn; card.hidden = true; openA = null; b.focus({ preventScroll: true }); }
  card.querySelector('.road-close').addEventListener('click', closeCard);
  document.addEventListener('click', function (e) { if (openA && !card.contains(e.target)) closeCard(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCard(); });

  /* ---- construção da estrada a partir das posições reais das secções ---- */
  var LUT = [], total = 0, cur = -1, target = 0, endY = 0, startY = 0, mobile = false;
  function top(e) { return e.getBoundingClientRect().top + scrollY; }

  function build() {
    var W = document.documentElement.clientWidth;
    var H = main.getBoundingClientRect().bottom + scrollY;
    mobile = W <= 860;
    layer.style.height = H + 'px';
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);

    var content = Math.max(22, (W - 1140) / 2 + 22);                // margem até ao conteúdo
    var lane = { L: content / 2, R: W - content / 2 };
    var amp = mobile ? 3 : Math.min(16, content / 2 - 14);          // ondulação dentro da margem
    var secs = SECTIONS.map(function (c) { return main.querySelector('section.' + c); });
    if (secs.some(function (s) { return !s; })) return;

    var side = 'L', y = top(secs[0]) + (mobile ? 26 : 34), x = lane[side];
    startY = y;
    var d = 'M' + x.toFixed(1) + ',' + y.toFixed(1), k = 0;
    function run(toY) {                                              // troço vertical ondulado
      var len = toY - y; if (len <= 0) return;
      var n = Math.max(1, Math.round(len / 520)), step = len / n;
      for (var i = 0; i < n; i++) {
        var s = (k++ % 2 ? -1 : 1) * amp, y0 = y, y1 = y + step;
        d += ' C' + (x + s).toFixed(1) + ',' + (y0 + step * .35).toFixed(1) + ' ' + (x + s).toFixed(1) + ',' + (y1 - step * .35).toFixed(1) + ' ' + x.toFixed(1) + ',' + y1.toFixed(1);
        y = y1;
      }
    }
    /* espaço vazio real entre o fim de uma secção e o início da seguinte */
    function edge(sec, last) {
      var v = last ? -1e9 : 1e9;
      [].forEach.call(sec.children, function (ch) {
        if (ch.classList.contains('hero-route') || !ch.offsetHeight) return;
        var r = ch.getBoundingClientRect(), tf = getComputedStyle(ch).transform, ty = 0;
        if (tf && tf !== 'none') ty = new DOMMatrix(tf).m42;          // ignora a animação de entrada
        v = last ? Math.max(v, r.bottom + scrollY - ty) : Math.min(v, r.top + scrollY - ty);
      });
      return v;
    }
    animals.forEach(function (a) { a.pos = null; });
    for (var i = 1; i < secs.length; i++) {
      var name = SECTIONS[i], b = top(secs[i]);
      var g0 = edge(secs[i - 1], true), g1 = edge(secs[i], false);
      if (!(g0 <= b + 2 && g1 >= b - 2)) { g0 = b - 70; g1 = b + 70; }
      var mid = (g0 + g1) / 2, half = Math.max(24, (g1 - g0) / 2 - 20);
      if (g1 - g0 < 108) mid = Math.min(mid, g1 - half - 14);       // espaço curto: não tocar no título
      var an = animals.filter(function (a) { return a.sec === name; })[0];
      if (CROSS[name]) {
        run(mid - half);
        var other = side === 'L' ? 'R' : 'L', x2 = lane[other];
        d += ' C' + x.toFixed(1) + ',' + (mid + half * .1).toFixed(1) + ' ' + x2.toFixed(1) + ',' + (mid - half * .1).toFixed(1) + ' ' + x2.toFixed(1) + ',' + (mid + half).toFixed(1);
        // canto livre: por cima da estrada, do lado para onde ela vai
        if (an) an.pos = [other === 'R' ? W * .8 : W * .2, mid - half * .5];
        side = other; x = x2; y = mid + half;
      } else if (an) {
        var off = mobile ? 42 : (content > 120 ? 36 : Math.max(46, content * .55));
        an.pos = [side === 'L' ? lane.L + off : lane.R - off, mid];
      }
    }
    var c = secs[secs.length - 1];
    endY = top(c) + c.offsetHeight * .55;
    run(endY);
    road.setAttribute('d', d); line.setAttribute('d', d); done.setAttribute('d', d);

    total = done.getTotalLength();
    done.style.strokeDasharray = total + ' ' + total;
    LUT = [];
    for (var L = 0; L <= total; L += 4) { var p = done.getPointAtLength(L); LUT.push([L, p.x, p.y]); }
    var pe = done.getPointAtLength(total);
    LUT.push([total, pe.x, pe.y]);

    var sc = mobile ? ' scale(.65)' : '';
    startSign.setAttribute('transform', 'translate(' + lane.L + ' ' + (startY - (mobile ? 11 : 16)) + ')' + sc);
    endSign.setAttribute('transform', 'translate(' + (pe.x + (side === 'L' ? 24 : -24)) + ' ' + pe.y + ')');
    if (mobile) endSign.setAttribute('transform', 'translate(' + pe.x + ' ' + (pe.y + 20) + ')' + sc);
    van.setAttribute('class', 'kvan' + (mobile ? ' sm' : ''));

    animals.forEach(function (a) {
      if (!a.pos) { a.btn.hidden = true; return; }
      a.btn.hidden = false; a.y = a.pos[1];
      a.btn.style.left = a.pos[0] + 'px'; a.btn.style.top = a.pos[1] + 'px';
    });
    cur = -1; tick(true);
  }

  /* comprimento da estrada à altura y (a estrada desce sempre) */
  function lenAtY(yy) {
    var lo = 0, hi = LUT.length - 1;
    if (yy <= LUT[0][2]) return 0;
    if (yy >= LUT[hi][2]) return total;
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (LUT[m][2] < yy) lo = m; else hi = m; }
    var a = LUT[lo], b = LUT[hi], t = (yy - a[2]) / ((b[2] - a[2]) || 1);
    return a[0] + (b[0] - a[0]) * t;
  }
  function ptAt(L) {
    var i = Math.max(0, Math.min(LUT.length - 1, Math.round(L / 4)));
    return LUT[i];
  }

  var raf = 0;
  function tick(force) {
    raf = 0;
    if (!LUT.length) return;
    var vy = scrollY + innerHeight * (mobile ? .58 : .62);
    target = lenAtY(vy);
    if (cur < 0 || reduce || force === true && cur < 0) cur = target;
    else cur += (target - cur) * .14;
    if (Math.abs(target - cur) < .5) cur = target;

    var p = ptAt(cur), q = ptAt(cur + 6), o = ptAt(cur - 6);
    var ang = Math.atan2(q[2] - o[2], q[1] - o[1]) * 180 / Math.PI;
    van.setAttribute('transform', 'translate(' + p[1].toFixed(1) + ' ' + p[2].toFixed(1) + ') rotate(' + ang.toFixed(1) + ')');
    done.style.strokeDashoffset = (total - cur).toFixed(1);
    van.classList.toggle('parked', cur >= total - 1);

    var vanY = p[2];
    animals.forEach(function (a) {
      if (!a.shown && !a.btn.hidden && (reduce || vanY >= a.y - 30)) {
        a.shown = true; a.btn.classList.add('show');
        if (!tapped && !bubble.classList.contains('on')) {
          bubble.textContent = T('road.tap');
          bubble.style.left = a.btn.style.left; bubble.style.top = a.btn.style.top;
          bubble.classList.add('on');
        }
      }
    });
    if (openA && Math.abs(scrollY - openY) > innerHeight * .6) closeCard();
    if (cur !== target) raf = requestAnimationFrame(tick);
  }
  function onScroll() { if (!raf) raf = requestAnimationFrame(tick); }

  var bt = 0;
  function rebuild() { clearTimeout(bt); bt = setTimeout(build, 120); }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', rebuild);
  addEventListener('load', rebuild);
  if ('ResizeObserver' in window) new ResizeObserver(rebuild).observe(main);
  if (document.fonts) document.fonts.ready.then(rebuild);
  build();

  /* idioma */
  document.addEventListener('kt-lang', function () {
    animals.forEach(function (a) { a.btn.setAttribute('aria-label', T('a.' + a.id + '.n')); });
    van.setAttribute('aria-label', T('road.van'));
    if (bubble.classList.contains('on')) bubble.textContent = T('road.tap');
    if (openA) fillCard(openA);
  });
  animals.forEach(function (a) { a.btn.setAttribute('aria-label', T('a.' + a.id + '.n')); });

  /* créditos no rodapé */
  var cl = document.getElementById('credList');
  if (cl) Object.keys(CREDITS).forEach(function (k) {
    var c = CREDITS[k], li = document.createElement('li');
    li.innerHTML = c[0] + ': <a href="' + c[3] + '" target="_blank" rel="noopener">' + c[1] + '</a>, ' + c[2] + ' (Wikimedia Commons)';
    cl.appendChild(li);
  });
})();
