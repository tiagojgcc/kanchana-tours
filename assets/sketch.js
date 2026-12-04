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

    /* uma dagoba branca (estupa) e a torre de um kovil hindu: os templos fazem parte da estrada */
    var sg = c.g('mid'); sg.setAttribute('transform', 'translate(52 0)');
    var dome = 'M868,252 C866,204 944,204 942,252';
    c.wash(dome + ' Z M897,196 h16 v12 h-16 Z M856,252 h98 v10 h-98 Z', '#fffdf7', .95, sg, .5);
    c.ink(dome, sg);
    c.ink(rect(856, 252, 98, 10), sg, 'thin');
    c.ink(rect(897, 196, 16, 12), sg, 'thin');
    c.ink('M899,196 L905,164 L911,196 M905,164 L905,156', sg, 'thin');
    c.wash(circ(905, 154, 2.6), '#ffbe29', 1, sg, .5);
    var gp = '';
    [[60, 0], [50, 16], [40, 32], [30, 48], [20, 64]].forEach(function (t) { gp += rect(72 - t[0] / 2, 246 - t[1], t[0], 16) + ' '; });
    c.wash(gp, '#d9772f', .7, 'mid', .5);
    c.ink(gp, 'mid', 'thin');
    c.ink('M64,182 C64,170 80,170 80,182 M72,172 L72,164', 'mid', 'thin');
    c.wash(rect(66, 248, 12, 14), '#3b2a1d', .6, 'mid', .5);
    c.ink('M66,262 L66,248 L78,248 L78,262', 'mid', 'thin');
    var tl = scallop(-20, 1220, 264, 4, 11, 18, 34, r);
    c.wash(tl + ' L1220,300 L-20,300 Z', '#5e8250', .55, 'near');
    c.ink(tl, 'near');
    palm(c, 1020, 266, 1, 'near');
    palm(c, 190, 266, -1, 'near');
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

    c.wash('M30,176 L1170,176 C1166,232 1120,264 600,268 C80,264 34,232 30,176 Z', '#4f7f94', .45, 'mid', .4);
    for (var k = 0; k < 6; k++) {
      var y = 188 + k * 10, h = 46 - k * 7;
      c.ink('M' + (600 - h) + ',' + y + ' L' + (600 + h) + ',' + y, 'mid', 'thin');
    }
    var wv = c.g('mid', 'waves');
    c.ink(wave(40, 1160, 206, 3, 46), wv, 'thin');
    c.ink(wave(36, 1164, 230, 4, 62), wv, 'thin');
    c.ink(wave(60, 1140, 254, 5, 82), wv);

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

  /* =================== a faixa: a viagem do Kan ao longo da página ===================
     As cenas ficam lado a lado numa só paisagem. A carrinha avança com o scroll da página;
     à frente dela o desenho vai-se traçando, atrás fica completo e com aguarela. */
  var ORDER = ['night', 'sunrise', 'train', 'fishers'];
  var SW = 1200, TOTAL = SW * ORDER.length, VY = 70, VH = 230, ROAD = 280;
  var START = 780, END = TOTAL - 170;
  var host = document.querySelector('.kstrip-view');
  if (!host) return;

  var svg = el('svg', { viewBox: '0 ' + VY + ' ' + TOTAL + ' ' + VH, preserveAspectRatio: 'xMinYMid meet', 'aria-hidden': 'true', focusable: 'false' });
  host.appendChild(svg);
  var allInks = [], allWashes = [], scenes = [];
  ORDER.forEach(function (id, k) {
    var g = el('g', { transform: 'translate(' + k * SW + ' 0)', 'class': 'scene sc-' + id }, svg);
    var c = new Ctx(g, id, id === 'night' ? '#efe6d2' : null);
    c.svg = svg;
    var upd = SCENES[id](c) || function () {};
    scenes.push({ x0: k * SW, upd: upd, g: g, on: null, cur: null });
    c.inks.forEach(function (e) { allInks.push({ e: e, off: k * SW, v: -1 }); });
    c.washes.forEach(function (w) { allWashes.push({ e: w.e, op: w.op, off: k * SW, on: null }); });
  });
  // as cenas guardaram os <defs> no grupo; o clip do comboio procura-os aí
  /* a estrada, sempre visível: é ela que liga tudo */
  var road = el('g', { 'class': 'road' }, svg);
  el('rect', { x: 0, y: ROAD - 4, width: TOTAL, height: 40, fill: '#d9c8a6' }, road);
  el('path', { d: 'M0,' + (ROAD - 4) + ' L' + TOTAL + ',' + (ROAD - 4), stroke: '#3b2a1d', 'stroke-width': 2, fill: 'none' }, road);
  el('path', { d: 'M0,' + (ROAD + 12) + ' L' + TOTAL + ',' + (ROAD + 12), stroke: '#fffaf2', 'stroke-width': 2.5, 'stroke-dasharray': '22 18', fill: 'none' }, road);

  /* a carrinha do Kan, de lado, virada para a direita */
  var van = el('g', { 'class': 'kvan' }, svg);
  var beam = el('path', { d: 'M61,-21 L230,-56 L230,10 L61,-16 Z', fill: '#ffe7a0', opacity: .45, 'class': 'beam' }, van);
  var vb = el('g', {}, van);
  el('rect', { x: -22, y: -59, width: 34, height: 7, rx: 2, fill: '#dcd6ca', stroke: '#3b2a1d', 'stroke-width': 1.6 }, vb); // ar condicionado
  el('path', { d: 'M-62,-6 L-62,-46 C-62,-50 -59,-53 -54,-53 L32,-53 C39,-53 43,-50 47,-45 L59,-28 C61,-25 62,-22 62,-18 L62,-6 Z', fill: '#fbf8f1', stroke: '#3b2a1d', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, vb);
  el('path', { d: 'M35,-48 L44,-47 L56,-29 L35,-29 Z', fill: '#33434d' }, vb);
  [[-54, 22], [-28, 22], [-2, 30]].forEach(function (w) { el('rect', { x: w[0], y: -47, width: w[1], height: 16, rx: 2.5, fill: '#33434d' }, vb); });
  el('rect', { x: -62, y: -24, width: 124, height: 4.5, fill: '#8d153a' }, vb);
  el('rect', { x: 57, y: -24, width: 5, height: 6, rx: 1.5, fill: '#e0a114' }, vb);
  var wheels = [-38, 38].map(function (cx) {
    var w = el('g', {}, van);
    el('circle', { cx: cx, cy: -4, r: 11, fill: '#2a2420' }, w);
    el('circle', { cx: cx, cy: -4, r: 4.5, fill: '#cfc8bb' }, w);
    el('path', { d: 'M' + (cx - 8) + ',-4 L' + (cx + 8) + ',-4', stroke: '#2a2420', 'stroke-width': 2 }, w);
    w.cx = cx; return w;
  });

  /* inks: posição horizontal de cada traço, para saber quando o desenhar */
  function measure() {
    allInks.forEach(function (o) {
      try { var b = o.e.getBBox(); o.x0 = o.off + b.x; o.w = Math.max(160, b.width); } catch (e) { o.x0 = o.off; o.w = 400; }
    });
    allWashes.forEach(function (o) {
      try { var b = o.e.getBBox(); o.cx = o.off + b.x + b.width * .5; o.hw = Math.min(b.width * .5, 320); } catch (e) { o.cx = o.off + 600; o.hw = 300; }
    });
  }
  measure();

  var cur = -1, raf = 0, scale = 1, win = 1000, W = 0, pad = 0;
  function layout() {
    var r = host.getBoundingClientRect();
    W = r.width; scale = r.height / VH; win = W / scale;
    pad = (W < 700 ? 110 : 250) / scale; END = TOTAL - 150;   // pára antes da pílula do Kan
    svg.setAttribute('width', Math.round(TOTAL * scale)); svg.setAttribute('height', Math.round(r.height));
    cur = -1; tick();
  }
  function pageProgress() {
    var max = document.documentElement.scrollHeight - innerHeight;
    return max > 0 ? clamp(scrollY / max) : 0;
  }
  function tick() {
    raf = 0;
    var target = START + (END - START) * pageProgress();
    if (cur < 0 || reduce) cur = target; else cur += (target - cur) * .16;
    if (Math.abs(target - cur) < .4) cur = target;
    var vx = cur, lead = Math.min(win * .5, 640);
    var cam = Math.max(0, Math.min(TOTAL - win + pad, vx - Math.min(win * .3, 620)));
    svg.style.transform = 'translate3d(' + f(-cam * scale) + 'px,0,0)';

    allWashes.forEach(function (o) {
      var on = reduce || vx + 40 > o.cx - o.hw * .6;                    // a cor chega quando a carrinha chega
      if (on !== o.on) { o.e.style.opacity = on ? o.op : 0; o.on = on; }
    });
    scenes.forEach(function (sc) {
      var on = reduce || vx > sc.x0 + 60, here = vx > sc.x0 - 80 && vx < sc.x0 + SW + 80;
      if (on !== sc.on) { sc.g.classList.toggle('on', on); sc.on = on; }
      if (here !== sc.cur) { sc.g.classList.toggle('cur', here); sc.cur = here; }
      sc.upd(clamp((vx + 200 - sc.x0) / SW), clamp((vx - sc.x0 - 200) / (SW - 200)));
    });
    var bob = Math.sin(vx / 9) * .8;
    van.setAttribute('transform', 'translate(' + f(vx) + ' ' + f(ROAD + 6 + bob) + ')');
    wheels.forEach(function (w) { w.setAttribute('transform', 'rotate(' + f(vx * 2.6 % 360) + ' ' + w.cx + ' -4)'); });
    beam.style.opacity = vx < SW + 60 ? 1 : 0;
    document.body.classList.toggle('trip-done', vx > END - 4);
    if (cur !== target) raf = requestAnimationFrame(tick);
  }
  function loop() { if (!raf) raf = requestAnimationFrame(tick); }
  addEventListener('scroll', loop, { passive: true });
  addEventListener('resize', layout);
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(host);
  layout();
})();
