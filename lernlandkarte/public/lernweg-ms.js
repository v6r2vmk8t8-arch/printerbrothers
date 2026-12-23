/* Lernlandkarte – Bausteine zum Anfassen für die Pflichtfächer der 7. und 8. Schulstufe (Aufbau wie in lernweg-mathe.js).
   Mathematik: umform, pyth, figur, mittel, prop   Physik: hebel, druck, tempo   Digitale Grundbildung: binaer */
(function () {
  'use strict';
  var B = WEG.teile, svg = WEG.h.svg, regler = WEG.h.regler, chips = WEG.h.chips, name = function (x) { return x; };
  function de(v, n) { var k = Math.pow(10, n === undefined ? 2 : n), t = String(Math.round(Math.abs(v) * k) / k).split('.'); return (v < 0 && +t.join('.') ? '−' : '') + t[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (t[1] ? ',' + t[1] : ''); }
  function satz(t) { return '<p class="wsatz" role="status">' + t + '</p>'; }
  function klein(t) { return '<p class="wklein">' + t + '</p>'; }
  function gross(t) { return '<p class="wgross">' + t + '</p>'; }
  function weg(P) { return 'M' + P.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join('L'); }
  function flaeche(P, c) { return '<path class="' + (c || 'g-fl') + '" style="stroke:var(--ink);stroke-width:2;stroke-linejoin:round" d="' + weg(P) + 'Z"/>'; }
  function text(x, y, t, c) { return '<text class="' + (c || 'g-x') + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="middle">' + t + '</text>'; }
  function knopf(k, v, t, aus) { return '<button type="button" class="go ghost" data-w="wid" data-k="' + k + '" data-v="' + v + '"' + (aus ? ' disabled' : '') + '>' + t + '</button>'; }

  /* Gleichung a·x + b = c umformen. Die bisherigen Schritte stehen als Ziffern in s.h */
  B.umform = { start: { e: 0, h: 0, alt: 0 }, html: function (s) {
    var G = [[5, -7, 18], [3, 7, 31], [4, 10, -2]];
    if (s.e !== s.alt) { s.alt = s.e; s.h = 0; }
    var g = G[s.e], b0 = Math.abs(g[1]), a = g[0], b = g[1], c = g[2], Z = [], L = s.h ? String(s.h).split('') : [];
    function zeile() { return (a === 1 ? '' : a) + 'x' + (Math.abs(b) < 1e-9 ? '' : (b < 0 ? ' − ' : ' + ') + de(Math.abs(b))) + ' = ' + de(c); }
    L.forEach(function (o) { var z = zeile(), t; if (o === '1') { b += b0; c += b0; t = '+ ' + b0; } else if (o === '2') { b -= b0; c -= b0; t = '− ' + b0; } else { t = ': ' + g[0]; a /= g[0]; b /= g[0]; c /= g[0]; } Z.push([z, t]); });
    Z.push([zeile(), '']);
    var null_ = Math.abs(b) < 1e-9, fertig = null_ && a === 1, voll = L.length > 3 || fertig;
    return chips('e', G, s.e, function (v) { return v[0] + 'x ' + (v[1] < 0 ? '− ' : '+ ') + Math.abs(v[1]) + ' = ' + de(v[2]); }) +
      '<div class="wgl">' + Z.map(function (z) { return '<p><b>' + z[0] + '</b><i>' + (z[1] ? '| ' + z[1] : '') + '</i></p>'; }).join('') + '</div>' + klein('Auf beiden Seiten') +
      '<div class="nextrow">' + knopf('h', s.h * 10 + 1, '+ ' + b0, voll) + knopf('h', s.h * 10 + 2, '− ' + b0, voll) + knopf('h', s.h * 10 + 3, ': ' + g[0], voll || a === 1) + knopf('h', 0, 'Von vorne', !s.h) + '</div>' +
      satz(fertig ? 'x steht allein. Probe: ' + g[0] + ' · ' + (c < 0 ? '(' + de(c) + ')' : de(c)) + (g[1] < 0 ? ' − ' : ' + ') + b0 + ' = <b>' + de(g[2]) + '</b> ✔' : !L.length ? 'Welche Umformung bringt x näher zum Alleinsein?' : null_ ? 'Gut, die Zahl bei x ist weg. Was stört noch?' : a === 1 ? 'Erlaubt ist das! Aber jetzt rechnest du mit Kommazahlen. Einfacher: zuerst Plus und Minus, dann Mal und Durch.' : 'Erlaubt, aber die Zahl bei x ist noch da. Probier das Gegenteil.');
  } };

  /* Pythagoras: die Quadrate über den Seiten */
  B.pyth = { start: { t: 0 }, html: function (s) {
    var w = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]], q = w[s.t], a = q[0], b = q[1], k = 260 / (a + b + a * 1.0 + b), W = (2 * b + a) * k, o;
    k = Math.min(290 / (2 * b + a), 250 / (a + a + b)); W = (a + b + a) * k;
    var C = [a * k + 4, (a + b) * k + 4 - b * k + 0], y0 = (a + b) * k + 4; C = [a * k + 4, y0]; var A = [C[0], y0 - a * k], Bb = [C[0] + b * k, y0];
    o = flaeche([C, A, [C[0] - a * k, A[1]], [C[0] - a * k, y0]], 'g-f2') + flaeche([C, Bb, [Bb[0], y0 + b * k], [C[0], y0 + b * k]], 'g-f2') + flaeche([A, Bb, [Bb[0] + a * k, Bb[1] - b * k], [A[0] + a * k, A[1] - b * k]], 'g-f') + flaeche([A, Bb, C], 'g-w');
    return chips('t', w, s.t, function (v) { return v.join(' – '); }) + svg(Math.ceil((2 * a + b) * k + 8), Math.ceil((a + 2 * b) * k + 8), o + text(C[0] - a * k / 2, y0 - a * k / 2 + 6, a * a, 'g-x g-b') + text(C[0] + b * k / 2, y0 + b * k / 2 + 6, b * b, 'g-x g-b') + text((A[0] + Bb[0] + a * k) / 2, (A[1] + Bb[1] - b * k) / 2 + 6, q[2] * q[2], 'g-x g-b'), 'Rechtwinkliges Dreieck mit den Quadraten über den Seiten') +
      gross(a + '² + ' + b + '² = ' + q[2] + '²') + satz(a * a + ' + ' + b * b + ' = <b>' + q[2] * q[2] + '</b><br>Die beiden kleinen Quadrate sind zusammen genau so groß wie das große.');
  } };

  /* Parallelogramm, Trapez, Raute: woher die Formel kommt */
  B.figur = { start: { f: 0, a: 8, c: 4, h: 4 }, html: function (s) {
    var d = 20, a = s.a * d, c = Math.min(s.c, s.a) * d, h = s.h * d, o, t, C = Math.min(s.c, s.a), r;
    if (s.f === 0) { var v = 36; o = flaeche([[v, h], [v + a, h], [a, 0], [0, 0]].map(function (p) { return [a + v - p[0] + 4, p[1] + 4]; })) + '<path class="g-weg" style="stroke:var(--ink)" d="M' + (v + 4) + ',4V' + (h + 4) + '"/>'; r = regler('Seite a', 'a', s.a, 3, 10) + regler('Höhe', 'h', s.h, 1, 6); t = 'Schneide das Dreieck links ab und setz es rechts an: Es wird ein Rechteck.<br><b>A = a · h = ' + s.a + ' · ' + s.h + ' = ' + s.a * s.h + ' cm²</b>'; }
    if (s.f === 1) { var u = (a - c) / 2; o = flaeche([[4, h + 4], [4 + a, h + 4], [4 + u + c, 4], [4 + u, 4]]) + '<path class="g-weg" style="stroke:var(--ink)" d="M' + (4 + u) + ',4V' + (h + 4) + '"/>'; r = regler('unten a', 'a', s.a, 3, 10) + regler('oben c', 'c', C, 1, s.a) + regler('Höhe', 'h', s.h, 1, 6); t = 'Im Durchschnitt ist es (' + s.a + ' + ' + C + ') : 2 = ' + de((s.a + C) / 2) + ' cm breit.<br><b>A = ' + de((s.a + C) / 2) + ' · ' + s.h + ' = ' + de((s.a + C) / 2 * s.h) + ' cm²</b>'; }
    if (s.f === 2) { o = '<rect class="g-git" style="fill:none" x="4" y="4" width="' + a + '" height="' + h + '"/>' + flaeche([[4 + a / 2, 4], [4 + a, 4 + h / 2], [4 + a / 2, 4 + h], [4, 4 + h / 2]]) + '<path class="g-weg" style="stroke:var(--ink)" d="M4,' + (4 + h / 2) + 'H' + (4 + a) + 'M' + (4 + a / 2) + ',4V' + (4 + h) + '"/>'; r = regler('Diagonale e', 'a', s.a, 3, 10) + regler('Diagonale f', 'h', s.h, 1, 6); t = 'Die Raute ist genau das halbe Rechteck aus den beiden Diagonalen.<br><b>A = ' + s.a + ' · ' + s.h + ' : 2 = ' + de(s.a * s.h / 2) + ' cm²</b>'; }
    return chips('f', ['Parallelogramm', 'Trapez', 'Raute'], s.f, name) + svg(248, 128, o, 'Figur mit eingezeichneter Höhe oder Diagonalen') + r + satz(t);
  } };

  /* Mittelwert und Median: ein Ausreißer zieht nur am Mittelwert */
  B.mittel = { start: { x: 6 }, html: function (s) {
    var V = [2, 3, 4, 5, s.x], O = V.slice().sort(function (p, q) { return p - q; }), sum = V.reduce(function (p, q) { return p + q; }, 0), m = sum / 5, X = function (v) { return 14 + v * 13.6; }, N = {}, o = '<path class="g-l" d="M8,70H296"/>', i;
    for (i = 0; i <= 20; i++) o += '<path class="g-l' + (i % 5 ? ' g-thin' : '') + '" d="M' + X(i) + ',' + (i % 5 ? 67 : 64) + 'V' + (i % 5 ? 73 : 76) + '"/>' + (i % 5 ? '' : text(X(i), 94, i));
    V.forEach(function (v, k) { N[v] = (N[v] || 0) + 1; o += '<circle class="' + (k === 4 ? 'g-f' : 'g-f2') + ' g-l" cx="' + X(v) + '" cy="' + (72 - N[v] * 15) + '" r="6"/>'; });
    o += '<path class="g-c" style="stroke-width:3" d="M' + X(m) + ',30V80"/>' + text(Math.max(44, X(m)), 22, 'Mittelwert', 'g-x g-b');
    return regler('Fünfter Wert', 'x', s.x, 5, 20) + svg(304, 100, o, 'Fünf Werte auf einer Zahlenlinie') + '<div class="wdrei"><p><small>Mittelwert</small><b>' + de(m) + '</b></p><p><small>Median</small><b>' + O[2] + '</b></p><p><small>Spannweite</small><b>' + (O[4] - O[0]) + '</b></p></div>' +
      satz('Geordnet: ' + O.map(function (v, k) { return k === 2 ? '<b>' + v + '</b>' : v; }).join(', ') + '. ' + (s.x > 10 ? 'Der Ausreißer zieht den Mittelwert nach oben. Der Median bleibt, wo er ist.' : 'Summe ' + sum + ' : 5 = ' + de(m) + '.'));
  } };

  /* direkt und indirekt proportional */
  B.prop = { start: { a: 0, n: 3 }, html: function (s) {
    var n = s.n, d = !s.a, W = 24, y = d ? n * 2 : W / n, o = '', i, N = [1, 2, 3, 4, 6, 8];
    if (N.indexOf(n) < 0) n = s.n = 3;
    N.forEach(function (v, k) { var h = (d ? v * 2 : W / v) * (d ? 5.6 : 3.8), x = 12 + k * 48; o += '<rect class="' + (v === n ? 'g-f' : 'g-f2') + ' g-l" style="' + (v === n ? '' : 'opacity:.45') + '" x="' + x + '" y="' + (112 - h) + '" width="34" height="' + h + '"/>' + text(x + 17, 130, v) + text(x + 17, 106 - h, de(d ? v * 2 : W / v), v === n ? 'g-x g-b' : 'g-x'); });
    return chips('a', ['direkt', 'indirekt'], s.a, name) + klein(d ? 'Wie viele Hefte?' : 'Wie viele Leute helfen mit?') + chips('n', N, N.indexOf(n), name).replace(/data-v="(\d+)"/g, function (_, k) { return 'data-v="' + N[k] + '"'; }) + svg(304, 136, o, d ? 'Preis je nach Anzahl der Hefte' : 'Stunden je nach Anzahl der Leute') +
      satz(d ? n + (n === 1 ? ' Heft kostet ' : ' Hefte kosten ') + y + ' €. <b>' + y + ' : ' + n + ' = 2</b>. Der Preis für 1 Heft bleibt immer gleich.' : n + (n === 1 ? ' Person braucht ' : ' Leute brauchen ') + y + ' Stunden. <b>' + n + ' · ' + y + ' = 24</b>. Die gesamte Arbeit bleibt immer gleich.');
  } };

  /* Hebel: Kraft · Kraftarm auf beiden Seiten vergleichen */
  B.hebel = { start: { k: 3, a: 2, l: 3 }, html: function (s) {
    var L = 60, b = 2, li = L * b, re = s.k * 10 * s.a, w = re === li ? 0 : re > li ? 7 : -7, X = function (m) { return 150 + m * 32; }, o = '<path class="g-f2 g-l" d="M150,74L134,112H166Z"/><g transform="rotate(' + w + ' 150 74)"><path class="g-c" style="stroke:var(--ink);stroke-width:5" d="M16,74H284"/>';
    for (var i = -4; i <= 4; i++) if (i) o += '<path class="g-l" d="M' + X(i) + ',70V78"/>';
    o += '<rect class="g-f2 g-l" x="' + (X(-b) - 24) + '" y="34" width="48" height="37"/>' + text(X(-b), 58, '60 N', 'g-x g-b') + '<rect class="g-f g-l" x="' + (X(s.a) - 22) + '" y="' + (71 - 16 - s.k * 3) + '" width="44" height="' + (16 + s.k * 3) + '"/>' + text(X(s.a), 66, s.k * 10 + ' N', 'g-x g-b') + '</g>';
    return svg(300, 118, o, 'Hebel mit Last links und Kraft rechts') + regler('Kraft (N)', 'k', s.k, 1, 9, s.k * 10) + regler('Abstand (m)', 'a', s.a, 1, 4) +
      satz('Links: 60 N · 2 m = 120. Rechts: ' + s.k * 10 + ' N · ' + s.a + ' m = ' + re + '.<br><b>' + (w ? 'Die ' + (w > 0 ? 'rechte' : 'linke') + ' Seite sinkt.' : 'Gleichgewicht!') + '</b>');
  } };

  /* Druck = Kraft durch Fläche */
  B.druck = { start: { a: 1 }, html: function (s) {
    var A = [['Stöckelschuh', 1], ['Turnschuh', 200], ['Schneeschuh', 1500]], q = A[s.a], p = 600 / q[1], t = Math.min(66, [66, 20, 4][s.a]), b = [8, 70, 190][s.a], o = '<rect class="g-w g-l" x="8" y="60" width="284" height="74"/>' + '<path class="g-f g-l" d="M' + (150 - b / 2) + ',' + (60 + t - 26 - 0) + 'h' + b + 'v26h-' + b + 'Z"/><path class="g-c" style="stroke-width:4" d="M150,2V' + (28 + t - 4 > 40 ? 30 : 26 + t - 4) + 'm-8,-10l8,10l8,-10"/>';
    return chips('a', A, s.a, function (v) { return v[0]; }) + svg(300, 138, o, 'Schuh sinkt in den Schnee ein') + satz('Dieselbe Person drückt mit 600 N auf <b>' + de(q[1]) + ' cm²</b>.<br>p = 600 : ' + de(q[1]) + ' = <b>' + de(p) + ' N/cm²</b>');
  } };

  /* Weg-Zeit-Diagramm zu einer Geschwindigkeit */
  B.tempo = { start: { v: 4, t: 5 }, html: function (s) {
    var v = s.v * 5, X = function (t) { return 40 + t * 24; }, Y = function (w) { return 150 - w * 0.46; }, o = '', i;
    for (i = 0; i <= 10; i += 2) o += '<path class="g-git" d="M' + X(i) + ',10V150"/>' + text(X(i), 168, i);
    for (i = 0; i <= 300; i += 100) o += '<path class="g-git" d="M40,' + Y(i) + 'H284"/>' + text(20, Y(i) + 5, i);
    o += '<path class="g-l" d="M40,8V150H288"/><path class="g-c" style="stroke-width:3.5;fill:none" d="M40,150L' + X(10) + ',' + Y(v * 10) + '"/><path class="g-weg" style="stroke:var(--ink);stroke-width:2" d="M' + X(s.t) + ',150V' + Y(v * s.t) + 'H40"/><circle class="g-f g-l" cx="' + X(s.t) + '" cy="' + Y(v * s.t) + '" r="6"/>';
    return svg(300, 172, o, 'Weg-Zeit-Diagramm') + '<p class="wklein" style="text-align:center">nach rechts: Zeit in Sekunden, nach oben: Weg in Metern</p>' + regler('Tempo (m/s)', 'v', s.v, 1, 6, v) + regler('Zeit (s)', 't', s.t, 1, 10) +
      satz('s = v · t = ' + v + ' · ' + s.t + ' = <b>' + v * s.t + ' m</b><br>' + v + ' m/s sind ' + de(v * 3.6) + ' km/h. Je steiler die Linie, desto schneller.');
  } };

  /* Binärzahl aus vier Schaltern */
  B.binaer = { start: { a: 1, b: 0, c: 1, d: 1 }, html: function (s) {
    var W = [8, 4, 2, 1], K = ['a', 'b', 'c', 'd'], n = 0, P = [];
    K.forEach(function (k, i) { if (s[k]) { n += W[i]; P.push(W[i]); } });
    return '<div class="wbin">' + K.map(function (k, i) { return '<button type="button" data-w="wid" data-k="' + k + '" data-v="' + (s[k] ? 0 : 1) + '" aria-pressed="' + !!s[k] + '" aria-label="Stelle ' + W[i] + ': ' + s[k] + '"><small>' + W[i] + '</small><b>' + s[k] + '</b></button>'; }).join('') + '</div>' +
      gross(K.map(function (k) { return s[k]; }).join('') + ' = ' + n) + satz(P.length ? P.join(' + ') + ' = <b>' + n + '</b>' : 'Alles aus: <b>0</b>');
  } };

  var css = document.createElement('style');
  css.textContent = '.wgl{width:max-content;max-width:100%;margin:12px auto}.wgl p{display:grid;grid-template-columns:9.5em 4em;gap:10px;margin:0;font:600 1.15rem/1.7 var(--display)}.wgl p b{text-align:right}.wgl p i{font-style:normal;color:var(--muted)}.wgl p:last-child b{color:var(--c)}' +
    '.wbin{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:300px;margin:12px auto 0}.wbin button{all:unset;box-sizing:border-box;cursor:pointer;min-height:76px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1.5px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink)}.wbin small{font-size:.9rem;color:var(--muted)}.wbin b{font:700 1.7rem/1.2 var(--display)}.wbin button[aria-pressed=true]{border-color:var(--c);background:color-mix(in oklab,var(--c) 22%,var(--surface))}.wbin button:focus-visible{outline:3px solid var(--c);outline-offset:2px}';
  document.head.appendChild(css);
})();
