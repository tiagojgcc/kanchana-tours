/* Caderno de viagem: quatro ilustrações a tinta que se desenham com o scroll,
   ganham aguarela e depois ganham vida. Um dia com o Kan, do nascer do sol às 3 da manhã.
   Tudo em SVG feito à mão, sem imagens nem bibliotecas. Tocar numa ilustração volta a desenhá-la. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = matchMedia('(pointer: fine)').matches;

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function f(n) { return Math.round(n * 10) / 10; }
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(t) { return t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t); }
  function circ(cx, cy, r) { return 'M' + f(cx - r) + ',' + f(cy) + ' a' + r + ',' + r + ' 0 1,0 ' + 2 * r + ',0 a' + r + ',' + r + ' 0 1,0 ' + -2 * r + ',0'; }
  function rect(x, y, w, h) { return 'M' + x + ',' + y + ' h' + w + ' v' + h + ' h' + -w + ' Z'; }
  function scallop(x0, x1, y, hMin, hMax, wMin, wMax, r) {          // linha de copas de árvores
    var d = 'M' + x0 + ',' + y, x = x0;
    while (x < x1) {
      var w = wMin + r() * (wMax - wMin), h = hMin + r() * (hMax - hMin);
      d += ' Q' + f(x + w / 2) + ',' + f(y - h * 2) + ' ' + f(x + w) + ',' + y;
      x += w;
    }
    return d;
  }
  function wave(x0, x1, y, a, l) {
    var d = 'M' + x0 + ',' + y;
    for (var x = x0; x < x1; x += l) d += ' q' + l / 4 + ',' + -a + ' ' + l / 2 + ',0 t' + l / 2 + ',0';
    return d;
  }

  /* ---- contexto de desenho de uma cena ---- */
  function Ctx(svg, id, inkColor) {
    var defs = el('defs', {}, svg);
    var flt = el('filter', { id: 'wc-' + id, x: '-15%', y: '-15%', width: '130%', height: '130%' }, defs);
    el('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.032', numOctaves: '3', seed: String(id.length * 7), result: 'n' }, flt);
    el('feDisplacementMap', { 'in': 'SourceGraphic', in2: 'n', scale: '15', xChannelSelector: 'R', yChannelSelector: 'G', result: 'd' }, flt);
    el('feGaussianBlur', { 'in': 'd', stdDeviation: '1.1' }, flt);
    this.svg = svg; this.id = id; this.color = inkColor || '#3b2a1d';
    this.inks = []; this.washes = []; this.layers = {};
    var self = this;
    ['far', 'mid', 'near'].forEach(function (n) {
      var outer = el('g', {}, svg);                                    // paralaxe
      self.layers[n] = el('g', { 'class': 'lyr' }, outer);
      self.layers[n].outer = outer;
    });
  }
  Ctx.prototype.g = function (parent, cls) {
    var p = typeof parent === 'string' ? this.layers[parent] : parent;
    return el('g', cls ? { 'class': cls } : {}, p);
  };
  Ctx.prototype.ink = function (d, parent, cls) {
    var p = typeof parent === 'string' ? this.layers[parent] : parent;
    var e = el('path', { d: d, pathLength: 1, 'class': 'ink' + (cls ? ' ' + cls : ''), stroke: this.color }, p);
    this.inks.push(e);
    return e;
  };
  Ctx.prototype.wash = function (d, fill, op, parent, at) {
    var p = typeof parent === 'string' ? this.layers[parent] : parent;
    var e = el('path', { d: d, fill: fill, 'class': 'wash', filter: 'url(#wc-' + this.id + ')' }, p);
    this.washes.push({ e: e, op: op, at: at == null ? .5 : at });
    return e;
  };

  function palm(c, x, y, dir, layer) {
    var tx = x + 24 * dir, ty = y - 124;
    c.ink('M' + x + ',' + y + ' C' + (x + 2 * dir) + ',' + (y - 40) + ' ' + (x + 10 * dir) + ',' + (y - 84) + ' ' + tx + ',' + ty, layer);
    [[-24, -12, -44, -8, -62, 10], [-14, -22, -34, -32, -56, -30], [12, -24, 32, -32, 54, -28], [26, -8, 46, 0, 60, 18], [2, -20, 6, -36, 14, -50]]
      .forEach(function (o) {
        c.ink('M' + tx + ',' + ty + ' C' + (tx + o[0] * dir) + ',' + (ty + o[1]) + ' ' + (tx + o[2] * dir) + ',' + (ty + o[3]) + ' ' + (tx + o[4] * dir) + ',' + (ty + o[5]), layer);
      });
    c.ink(circ(tx - 3 * dir, ty + 6, 3.2) + ' ' + circ(tx + 4 * dir, ty + 7, 3.2), layer, 'thin');
  }
  function birds(c, pts, layer) {
    var g = c.g(layer, 'birds');
    pts.forEach(function (p, i) {
      var b = el('g', { 'class': 'bird', style: 'animation-delay:' + (i * .37) + 's' }, g);
      c.ink('M' + p[0] + ',' + p[1] + ' q6,-7 12,0 q6,-7 12,0', b, 'thin');
    });
  }
  function tree(c, x, y, s, layer) {
    c.ink('M' + x + ',' + y + ' L' + x + ',' + (y - 34 * s), layer);
    var d = circ(x, y - 50 * s, 18 * s) + ' ' + circ(x - 16 * s, y - 40 * s, 13 * s) + ' ' + circ(x + 16 * s, y - 40 * s, 13 * s);
    c.wash(d, '#55784a', .55, layer);
    c.ink('M' + (x - 26 * s) + ',' + (y - 36 * s) + ' C' + (x - 34 * s) + ',' + (y - 62 * s) + ' ' + (x - 12 * s) + ',' + (y - 74 * s) + ' ' + x + ',' + (y - 70 * s) +
      ' C' + (x + 14 * s) + ',' + (y - 76 * s) + ' ' + (x + 36 * s) + ',' + (y - 60 * s) + ' ' + (x + 27 * s) + ',' + (y - 36 * s), layer);
  }

  /* =================== cenas (viewBox 1200 × 300) =================== */
  var SCENES = {};

  /* 1 · 5:40 em Pidurangala: Sigiriya ao nascer do sol */
  SCENES.sunrise = function (c) {
    var r = rng(7);
    c.wash('M60,250 C120,120 380,50 760,60 C1020,66 1160,140 1180,250 Z', '#f2b27c', .42, 'far', .3);
    c.wash('M520,230 C580,120 980,92 1110,210 Z', '#f6cfa4', .4, 'far', .35);
    var sun = c.g('far');
    c.wash(circ(840, 150, 32), '#e9873b', .8, sun, .25);
    c.ink(circ(840, 150, 30), sun);
    for (var i = 0; i < 10; i++) {
      var a = i / 10 * Math.PI * 2;
      c.ink('M' + f(840 + Math.cos(a) * 41) + ',' + f(150 + Math.sin(a) * 41) + ' L' + f(840 + Math.cos(a) * 53) + ',' + f(150 + Math.sin(a) * 53), sun, 'thin');
    }
    birds(c, [[902, 86], [936, 106], [872, 118]], 'far');

    var rock = 'M505,262 C515,240 522,214 530,180 C538,146 548,118 566,104 C584,92 610,90 640,90 C668,90 694,92 710,104 C726,118 732,150 738,186 C744,222 752,246 768,262';
    c.wash(rock + ' Z', '#ad7a50', .55, 'mid');
    c.ink(rock, 'mid');
    c.ink('M548,128 C590,122 650,121 712,124', 'mid', 'thin');
    c.ink('M540,170 C562,174 586,172 604,182', 'mid', 'thin');
    c.ink('M692,150 C706,166 712,190 716,214', 'mid', 'thin');
    c.ink('M612,96 C606,104 604,112 607,121', 'mid', 'thin');
    var pid = 'M262,262 C285,236 300,208 322,196 C350,180 392,182 420,198 C444,212 456,240 470,262';
    c.wash(pid + ' Z', '#8f8461', .45, 'mid');
    c.ink(pid, 'mid');
    c.ink(circ(372, 167, 4.2), 'mid');                                 // alguém a ver o nascer do sol
    c.ink('M372,171 L372,184 M372,176 L364,164 M372,176 L380,164', 'mid', 'thin');

    var tl = scallop(-20, 1220, 264, 4, 11, 18, 34, r);
    c.wash(tl + ' L1220,300 L-20,300 Z', '#5e8250', .55, 'near');
    c.ink(tl, 'near');
    palm(c, 1020, 266, 1, 'near');
    palm(c, 160, 266, -1, 'near');
    return function (p) { sun.setAttribute('transform', 'translate(0 ' + f((1 - ease(p)) * 70) + ')'); };
  };

  /* 2 · Ella: o comboio azul atravessa os Nove Arcos */
  SCENES.train = function (c) {
    var r = rng(11);
    c.wash('M70,210 C190,60 1010,40 1140,200 Z', '#a9c6d6', .42, 'far', .3);
    var fh = 'M-20,170 C150,120 300,110 420,130 C560,150 640,100 780,96 C900,92 1050,120 1220,150';
    c.wash(fh + ' L1220,300 L-20,300 Z', '#9ab07f', .38, 'far');
    c.ink(fh, 'far', 'thin');

    var ar = [], n = 9, x0 = 306, span = 588 / n;
    for (var i = 0; i < n; i++) {
      var a = f(x0 + i * span + 7), w = f(span - 14), rr = f(w / 2);
      ar.push('M' + a + ',268 L' + a + ',196 A' + rr + ',' + rr + ' 0 0 1 ' + f(a + w) + ',196 L' + f(a + w) + ',268');
    }
    c.wash('M296,128 L904,128 L904,268 L296,268 Z', '#c4a987', .38, 'mid');
    ar.forEach(function (d) { c.wash(d + ' Z', '#e4ece6', .75, 'mid', .62); });
    var tr = c.g('mid', 'trainclip');
    c.ink('M290,128 L910,128', 'mid');
    c.ink('M290,140 L910,140', 'mid');
    c.ink('M296,156 L904,156', 'mid', 'thin');
    for (var x = 300; x <= 900; x += 24) c.ink('M' + x + ',128 L' + x + ',140', 'mid', 'thin');
    ar.forEach(function (d) { c.ink(d, 'mid'); });
    c.ink('M904,140 C912,112 940,104 952,128', 'mid');                   // boca do túnel
    c.wash('M904,140 C912,112 940,104 952,128 L952,142 Z', '#2c2a26', .8, 'mid', .55);

    c.wash('M-20,198 C90,172 190,142 296,140 L296,300 L-20,300 Z', '#6f9156', .55, 'near');
    c.ink('M-20,198 C90,172 190,142 296,140', 'near');
    c.wash('M904,140 C1010,138 1110,160 1220,190 L1220,300 L904,300 Z', '#6f9156', .55, 'near');
    c.ink('M904,140 C1010,138 1110,160 1220,190', 'near');
    var vt = scallop(-20, 1220, 274, 3, 9, 16, 30, r);
    c.wash(vt + ' L1220,300 L-20,300 Z', '#4d7043', .5, 'near');
    c.ink(vt, 'near');
    tree(c, 252, 276, 1.15, 'near');
    tree(c, 1000, 276, 1, 'near');
    tree(c, 1110, 280, .8, 'near');

    /* o comboio: anda com o scroll e entra no túnel */
    var clip = el('clipPath', { id: 'tc-' + c.id }, c.svg.querySelector('defs'));
    el('rect', { x: 150, y: 60, width: 760, height: 90 }, clip);
    tr.setAttribute('clip-path', 'url(#tc-' + c.id + ')');
    var train = el('g', { 'class': 'train' }, tr);
    for (var k = 0; k < 5; k++) {
      var cx = -k * 78;
      el('rect', { x: cx, y: 98, width: 74, height: 28, rx: 4, fill: '#2d5f9e', stroke: c.color, 'stroke-width': 1.4 }, train);
      el('rect', { x: cx, y: 96, width: 74, height: 4, rx: 2, fill: '#1d3f6b' }, train);
      el('rect', { x: cx, y: 117, width: 74, height: 2.5, fill: '#e3a33a' }, train);
      for (var j = 0; j < 5; j++) el('rect', { x: cx + 7 + j * 13.5, y: 104, width: 9, height: 8, rx: 1.5, fill: '#f3e9d6' }, train);
    }
    el('path', { d: 'M74,98 C86,100 90,110 90,126 L74,126 Z', fill: '#2d5f9e', stroke: c.color, 'stroke-width': 1.4 }, train);
    el('circle', { cx: 86, cy: 118, r: 2.4, fill: '#ffe08a' }, train);
    return function (p, q) {
      train.setAttribute('transform', 'translate(' + f(-380 + ease(q) * 1320) + ' 0)');
      tr.style.opacity = p > .25 ? 1 : 0;
    };
  };

  /* 3 · Koggala ao pôr do sol: os pescadores nas estacas */
  SCENES.fishers = function (c) {
    c.wash('M40,176 C80,60 400,30 600,34 C820,30 1120,70 1160,176 Z', '#f1a36e', .48, 'far', .25);
    c.wash('M110,176 C260,108 940,98 1090,176 Z', '#e98a7c', .34, 'far', .35);
    var sun = c.g('far');
    c.wash('M536,176 A64,64 0 0 1 664,176 Z', '#e2643a', .75, sun, .3);
    c.ink('M536,176 A64,64 0 0 1 664,176', sun);
    c.ink('M40,176 L1160,176', 'far');
    birds(c, [[300, 80], [334, 96], [270, 102], [860, 70]], 'far');

    c.wash('M30,176 L1170,176 C1160,240 1100,290 600,296 C120,292 40,240 30,176 Z', '#4f7f94', .45, 'mid', .4);
    for (var k = 0; k < 6; k++) {
      var y = 188 + k * 10, h = 46 - k * 7;
      c.ink('M' + (600 - h) + ',' + y + ' L' + (600 + h) + ',' + y, 'mid', 'thin');
    }
    var wv = c.g('mid', 'waves');
    c.ink(wave(-80, 1280, 206, 3, 46), wv, 'thin');
    c.ink(wave(-80, 1280, 230, 4, 62), wv, 'thin');
    c.ink(wave(-80, 1280, 258, 5, 82), wv);

    [[420, 1, 0], [690, .9, .8], [858, 1.08, 1.6]].forEach(function (o) {
      var outer = el('g', { transform: 'translate(' + o[0] + ' ' + f(300 - 300 * o[1]) + ') scale(' + o[1] + ')' }, c.layers.near);
      var g = el('g', { 'class': 'fisher', style: 'animation-delay:' + o[2] + 's' }, outer);
      c.ink('M0,292 L6,182', g);
      c.ink('M-9,191 L20,186', g);
      c.ink('M6,186 L4,161', g);
      c.ink(circ(3, 153, 6.5), g);
      c.ink('M6,186 L17,196 L13,212', g, 'thin');
      c.ink('M4,168 L18,171', g, 'thin');
      c.ink('M16,172 C40,150 62,138 86,134', g, 'thin');
      c.ink('M86,134 L91,214', g, 'hair');
      c.wash(circ(3, 153, 6) + ' M4,161 L9,161 L8,186 L3,186 Z', '#3b2a1d', .55, g, .6);
    });
    return function (p) { sun.setAttribute('transform', 'translate(0 ' + f((1 - ease(p)) * 30) + ')'); };
  };

  /* 4 · 3 da manhã, chegadas: o Kan já lá está */
  SCENES.night = function (c) {
    var r = rng(23);
    c.wash('M30,40 C40,10 300,6 600,8 C900,6 1170,12 1176,50 L1180,286 C1100,296 300,298 24,288 Z', '#1f2d47', .93, 'far', 0);
    var st = c.g('far', 'stars');
    for (var i = 0; i < 30; i++) {
      var x = f(70 + r() * 1060), y = f(26 + r() * 124), s = f(2 + r() * 2.4);
      var e = c.ink('M' + (x - s) + ',' + y + ' L' + (x + s) + ',' + y + ' M' + x + ',' + (y - s) + ' L' + x + ',' + (y + s), st, 'thin');
      e.style.animationDelay = f(r() * 3) + 's';
    }
    c.wash('M1000,56 A32,32 0 1 0 1038,104 A26,26 0 1 1 1000,56 Z', '#f1e2b0', .95, 'far', .2);
    c.ink('M1000,56 A32,32 0 1 0 1038,104 A26,26 0 1 1 1000,56 Z', 'far');

    var plane = c.g('far');
    var pl = el('g', {}, plane);
    c.ink('M-40,0 C-30,-6 30,-6 44,-2 C50,0 50,2 44,4 C30,7 -30,7 -40,2 Z', pl);
    c.ink('M-4,2 L-18,20 L-8,20 L14,3', pl);
    c.ink('M-34,0 L-44,-14 L-38,-14 L-26,-2', pl);
    el('circle', { cx: -42, cy: -13, r: 1.8, fill: '#ff6b5a', 'class': 'blink' }, pl);

    c.ink('M40,262 L1160,262', 'near');
    for (var k = 70; k <= 230; k += 20) c.wash(circ(k, 258, 2.6), '#ffd36b', .95, 'near', .45);
    c.wash(rect(240, 204, 280, 58), '#2c3b56', .9, 'near', .3);
    for (var row = 0; row < 2; row++) for (var col = 0; col < 7; col++) {
      var d = rect(256 + col * 36, 214 + row * 20, 24, 12);
      c.wash(d, '#ffcf6a', .9, 'near', .55);
      c.ink(d, 'near', 'hair');
    }
    c.ink('M240,262 L240,204 L520,204 L520,262', 'near');
    c.ink('M228,204 C300,182 460,182 532,204', 'near');
    var arr = el('text', { x: 380, y: 199, 'text-anchor': 'middle', 'class': 'sk-txt' }, c.layers.near);
    arr.textContent = 'ARRIVALS';

    var kan = c.g('near', 'kanfig');                                    // o Kan, com o cartaz
    c.ink(circ(598, 200, 7), kan);
    c.ink('M598,207 L598,238 M598,238 L591,262 M598,238 L605,262 M598,214 L586,222 M598,214 L610,222', kan);
    c.wash(rect(574, 213, 48, 20), '#fbf6ea', .97, kan, .6);
    c.ink(rect(574, 213, 48, 20), kan, 'thin');
    var sign = el('text', { x: 598, y: 227, 'text-anchor': 'middle', 'class': 'sk-sign' }, kan);
    sign.textContent = 'Ayubowan!';
    palm(c, 1090, 262, 1, 'near');
    palm(c, 120, 262, -1, 'near');
    return function (p, q) {
      var t = ease(clamp(q * 1.25));
      plane.setAttribute('transform', 'translate(' + f(110 + t * 420) + ' ' + f(46 + t * 132) + ') rotate(16)');
      arr.style.opacity = sign.style.opacity = clamp((p - .6) / .3);
      kan.style.opacity = q > .62 ? 0 : 1;                               // já entrou na carrinha
    };
  };

  /* =================== o caminho: a viagem do Kan de cima a baixo da página ===================
     Uma estrada desenhada à mão desce pelas margens e atravessa a página nos intervalos entre secções.
     A carrinha segue-a com o scroll; à frente dela a estrada ainda não existe, atrás fica desenhada.
     Nos intervalos maiores aparece uma cena do dia (nascer do sol, comboio, pescadores, chegada à noite),
     que se vai traçando quando a carrinha passa. Fica por trás do texto, que tapa tudo o que estiver por baixo. */
  var main = document.querySelector('main');
  if (!main || !document.createElementNS) return;
  var host = document.createElement('div'); host.className = 'jny'; host.setAttribute('aria-hidden', 'true');
  document.body.appendChild(host);
  var svg = el('svg', { 'class': 'jsvg', focusable: 'false' }, host);
  var gScenes = el('g', {}, svg), gRoad = el('g', { 'class': 'road' }, svg);

  /* cenas: desenhadas uma vez, depois só reposicionadas */
  var SY = 60, SH = 240;                                   // parte útil de cada cena (viewBox 1200 × 300)
  var SPOTS = { sunrise: 0, night: 1, train: 4, fishers: 8 };    // intervalos entre secções claras (não ficam partidas entre duas cores)
  var scenes = [];
  Object.keys(SPOTS).forEach(function (id) {
    var outer = el('g', { 'class': 'scene sc-' + id }, gScenes);
    var g = el('g', {}, outer);
    var c = new Ctx(g, id, id === 'night' ? '#efe6d2' : null);
    c.svg = g;
    var upd = SCENES[id](c) || function () {};
    var inks = c.inks.map(function (e) { var b = { x: 0, width: 1200 }; try { b = e.getBBox(); } catch (x) {} return { e: e, x0: b.x, w: Math.max(160, b.width), v: -1 }; });
    var washes = c.washes.map(function (w) { var b = { x: 600, width: 0 }; try { b = w.e.getBBox(); } catch (x) {} return { e: w.e, op: w.op, cx: b.x + b.width / 2, on: null }; });
    scenes.push({ id: id, gap: SPOTS[id], outer: outer, upd: upd, inks: inks, washes: washes, y0: 0, y1: 0, p: -1 });
  });

  /* a carrinha do Kan vista de cima, como num mapa: roda com a estrada e continua a ler-se como carrinha */
  var vanBox = document.createElement('div'); vanBox.className = 'jvan'; host.appendChild(vanBox);
  var vsvg = el('svg', { viewBox: '-34 -18 68 36', width: 68, height: 36, focusable: 'false' }, vanBox);
  el('ellipse', { cx: 1, cy: 2.5, rx: 30, ry: 13, fill: '#1d2124', opacity: .13 }, vsvg);   // sombra
  el('rect', { x: -27, y: -11.5, width: 54, height: 23, rx: 6, fill: '#fbf8f1', stroke: '#3b2a1d', 'stroke-width': 1.8 }, vsvg);
  el('path', { d: 'M13,-9.5 C17,-9.5 21,-8 22.5,-5 L22.5,5 C21,8 17,9.5 13,9.5 Z', fill: '#33434d' }, vsvg);     // para-brisas
  el('rect', { x: -25, y: -7.5, width: 3.5, height: 15, rx: 1.5, fill: '#33434d' }, vsvg);                       // vidro de trás
  el('rect', { x: -9, y: -6, width: 13, height: 12, rx: 2, fill: '#dcd6ca', stroke: '#3b2a1d', 'stroke-width': 1.2 }, vsvg); // ar condicionado
  el('path', { d: 'M-20,-11.5 L10,-11.5 M-20,11.5 L10,11.5', stroke: '#8d153a', 'stroke-width': 2.4 }, vsvg);   // a risca da carrinha
  el('path', { d: 'M14,-11.5 L16,-15 M14,11.5 L16,15', stroke: '#3b2a1d', 'stroke-width': 2, 'stroke-linecap': 'round' }, vsvg); // espelhos
  el('path', { d: 'M27,-7 L44,-14 L44,14 L27,7 Z', fill: '#ffe7a0', opacity: .5, 'class': 'beam' }, vsvg);          // faróis

  /* ---- geometria: calculada a partir das secções reais da página ---- */
  var segs = [], pts = [], total = 0, W = 0, H = 0, vs = .4, lead = 300;
  function docTop(e) { return e.getBoundingClientRect().top + scrollY; }
  function contentEdges(sec) {                       // topo e fundo do conteúdo visível de uma secção
    var kids = [].filter.call(sec.children, function (k) { var r = k.getBoundingClientRect(); return r.height > 0 && getComputedStyle(k).position !== 'absolute'; });
    if (!kids.length) return [docTop(sec), docTop(sec) + sec.offsetHeight];
    var t = Infinity, b = -Infinity;
    kids.forEach(function (k) { var r = k.getBoundingClientRect(); t = Math.min(t, r.top + scrollY); b = Math.max(b, r.bottom + scrollY); });
    return [t, b];
  }
  function build() {
    host.style.height = '0px';
    W = document.documentElement.clientWidth;
    var secs = [].filter.call(main.children, function (s) { return s.tagName === 'SECTION' && s.offsetHeight > 0; });
    H = document.documentElement.scrollHeight;
    host.style.height = H + 'px';
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var mobile = W < 700;
    var lane = Math.max(11, Math.min(90, (W - 1140) / 4));
    var L = lane, R = W - lane;
    vs = mobile ? .5 : W < 1100 ? .58 : .72;
    lead = innerHeight * (mobile ? .58 : .6);

    /* pontos de passagem: desce por uma margem, atravessa no intervalo, desce pela outra */
    segs = [];
    var side = 0, x = L, y = docTop(secs[0]) + 8;
    var gaps = [];
    for (var i = 0; i < secs.length - 1; i++) {
      var a = contentEdges(secs[i])[1] + 10, b = contentEdges(secs[i + 1])[0] - 10;
      if (b - a < 36) { var m = docTop(secs[i + 1]); a = m - 24; b = m + 24; }
      gaps.push([a, b]);
    }
    gaps.forEach(function (gp) {
      segs.push({ t: 'L', x0: x, y0: y, x1: x, y1: gp[0] });
      side = 1 - side; var nx = side ? R : L;
      var k = (gp[1] - gp[0]) * .62;
      segs.push({ t: 'C', x0: x, y0: gp[0], c1x: x, c1y: gp[0] + k, c2x: nx, c2y: gp[1] - k, x1: nx, y1: gp[1] });
      x = nx; y = gp[1];
    });
    var last = secs[secs.length - 1];
    segs.push({ t: 'L', x0: x, y0: y, x1: x, y1: contentEdges(last)[1] + 30 });

    /* amostras ao longo da estrada (para pôr a carrinha e medir o que já foi percorrido) */
    pts = []; total = 0;
    while (gRoad.firstChild) gRoad.removeChild(gRoad.firstChild);
    segs.forEach(function (s) {
      s.d = s.t === 'L' ? 'M' + f(s.x0) + ',' + f(s.y0) + ' L' + f(s.x1) + ',' + f(s.y1)
        : 'M' + f(s.x0) + ',' + f(s.y0) + ' C' + f(s.c1x) + ',' + f(s.c1y) + ' ' + f(s.c2x) + ',' + f(s.c2y) + ' ' + f(s.x1) + ',' + f(s.y1);
      s.e = el('path', { d: s.d, pathLength: 1, 'class': 'rd' }, gRoad);
      s.l0 = total;
      var n = s.t === 'L' ? 2 : 40, px = s.x0, py = s.y0;
      for (var j = 0; j <= n; j++) {
        var t = j / n, X, Y;
        if (s.t === 'L') { X = s.x0 + (s.x1 - s.x0) * t; Y = s.y0 + (s.y1 - s.y0) * t; }
        else { var u = 1 - t; X = u * u * u * s.x0 + 3 * u * u * t * s.c1x + 3 * u * t * t * s.c2x + t * t * t * s.x1; Y = u * u * u * s.y0 + 3 * u * u * t * s.c1y + 3 * u * t * t * s.c2y + t * t * t * s.y1; }
        if (j) total += Math.hypot(X - px, Y - py);
        pts.push({ x: X, y: Y, l: total }); px = X; py = Y;
      }
      s.l1 = total; s.v = -1;
    });

    /* cenas nos intervalos, centradas e à altura do intervalo */
    scenes.forEach(function (sc) {
      var gp = gaps[Math.min(sc.gap, gaps.length - 1)];
      var h = Math.max(70, gp[1] - gp[0]), sc_ = Math.min(mobile ? .5 : .78, h / SH);
      var w = 1200 * sc_;
      sc.outer.setAttribute('transform', 'translate(' + f((W - w) / 2) + ' ' + f(gp[0] + (h - SH * sc_) / 2 - SY * sc_) + ') scale(' + f(sc_ * 1000) / 1000 + ')');
      sc.y0 = gp[0]; sc.y1 = gp[1]; sc.p = -1;
    });
    cur = -1; tick();
  }

  function at(y) {                                    // ponto da estrada à altura y da página
    if (!pts.length) return { x: 0, y: 0, l: 0, a: 90 };
    if (y <= pts[0].y) return { x: pts[0].x, y: pts[0].y, l: 0, a: 90 };
    var lo = 0, hi = pts.length - 1;
    if (y >= pts[hi].y) return { x: pts[hi].x, y: pts[hi].y, l: total, a: 90, end: true };
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (pts[m].y < y) lo = m; else hi = m; }
    var A = pts[lo], B = pts[hi], t = B.y > A.y ? (y - A.y) / (B.y - A.y) : 0;
    return { x: A.x + (B.x - A.x) * t, y: y, l: A.l + (B.l - A.l) * t, a: Math.atan2(B.y - A.y, B.x - A.x) * 180 / Math.PI };
  }

  var cur = -1, raf = 0, ang = 90;
  function tick() {
    raf = 0;
    var target = scrollY + lead;
    if (cur < 0 || reduce) cur = target; else cur += (target - cur) * .2;
    if (Math.abs(target - cur) < .5) cur = target;
    var p = at(cur);
    segs.forEach(function (s) {
      var v = reduce ? 0 : 1 - clamp((p.l - s.l0) / Math.max(1, s.l1 - s.l0));
      v = Math.round(v * 400) / 400;
      if (v !== s.v) { s.e.style.strokeDashoffset = v; s.v = v; }
    });
    // a carrinha: virada para onde vai; quando segue para a esquerda, espelha para ficar com as rodas em baixo
    var a = p.a; ang += (a - ang) * (reduce ? 1 : .35);
    vanBox.style.transform = 'translate3d(' + f(p.x) + 'px,' + f(p.y) + 'px,0) rotate(' + f(ang) + 'deg) scale(' + vs + ')';
    scenes.forEach(function (sc) {
      var q = reduce ? 1 : clamp((cur - sc.y0 + 120) / (sc.y1 - sc.y0 + 380));
      q = Math.round(q * 200) / 200;
      if (q === sc.p) return; sc.p = q;
      var reach = q * 1500 - 150;
      sc.inks.forEach(function (o) {
        var v = 1 - clamp((reach - o.x0) / o.w); v = Math.round(v * 100) / 100;
        if (v !== o.v) { o.e.style.strokeDashoffset = v; o.v = v; }
      });
      sc.washes.forEach(function (o) { var on = reach * .9 > o.cx; if (on !== o.on) { o.e.style.opacity = on ? o.op : 0; o.on = on; } });
      sc.upd(q, q);
    });
    document.body.classList.toggle('trip-done', !!p.end);
    if (cur !== target) raf = requestAnimationFrame(tick);
  }
  function loop() { if (!raf) raf = requestAnimationFrame(tick); }
  var rb = 0;
  function rebuild() { clearTimeout(rb); rb = setTimeout(build, 180); }
  addEventListener('scroll', loop, { passive: true });
  addEventListener('resize', rebuild);
  document.addEventListener('kt-lang', rebuild);
  addEventListener('load', rebuild);
  if ('ResizeObserver' in window) new ResizeObserver(rebuild).observe(main);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(rebuild);
  build();
})();
