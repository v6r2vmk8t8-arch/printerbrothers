/* Lernlandkarte – Bausteine zum Anfassen für die Lernwege in Mathematik.
   Ein Baustein: { start: Anfangswerte, html: function (s) → HTML }. Knöpfe mit data-w="wid", data-k (Wert) und data-v ändern s,
   danach zeichnet lernweg.js den Baustein neu. Wird direkt nach lernweg.js geladen. */
(function () {
  'use strict';
  var B = WEG.teile, svg = WEG.h.svg, regler = WEG.h.regler, chips = WEG.h.chips;
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function de(v) { var t = String(Math.round(v * 1e6) / 1e6).split('.'); return fmt(t[0]) + (t[1] ? ',' + t[1] : ''); }
  function satz(t) { return '<p class="wsatz" role="status">' + t + '</p>'; }
  function klein(t) { return '<p class="wklein">' + t + '</p>'; }
  function rect(x, y, w, h, c) { return '<rect class="' + c + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>'; }
  function text(x, y, t, c) { return '<text class="' + (c || 'g-x') + '" x="' + x + '" y="' + y + '" text-anchor="middle">' + t + '</text>'; }
  function linie(x1, y1, x2, y2, c) { return '<path class="' + (c || 'g-l') + '" d="M' + x1 + ',' + y1 + 'L' + x2 + ',' + y2 + '"/>'; }
  function knopf(k, v, t, aus) { return '<button type="button" class="go ghost" data-w="wid" data-k="' + k + '" data-v="' + v + '"' + (aus ? ' disabled' : '') + '>' + t + '</button>'; }

  /* Stellenwert: Ziffer antippen und ihren Wert sehen */
  B.stellen = { start: { k: 3 }, html: function (s) {
    var Z = [3, 4, 5, 7, 2, 0, 6], K = ['M', 'HT', 'ZT', 'T', 'H', 'Z', 'E'], N = ['Millionen', 'Hunderttausender', 'Zehntausender', 'Tausender', 'Hunderter', 'Zehner', 'Einer'], w = Math.pow(10, 6 - s.k);
    return '<div class="wstell">' + Z.map(function (z, i) { return '<button type="button" data-w="wid" data-k="k" data-v="' + i + '" aria-pressed="' + (i === s.k) + '" aria-label="Ziffer ' + z + ', ' + N[i] + '"><small>' + K[i] + '</small><b>' + z + '</b></button>'; }).join('') + '</div>' +
      '<p class="wgross">' + Z[s.k] + ' · ' + fmt(w) + ' = ' + fmt(Z[s.k] * w) + '</p>' +
      satz('Die <b>' + Z[s.k] + '</b> steht an der Stelle der <b>' + N[s.k] + '</b>.' + (Z[s.k] ? ' Sie ist ' + fmt(Z[s.k] * w) + ' wert.' : ' Die 0 hält den Platz frei: Es gibt keine einzelnen Zehner.'));
  } };

  /* Runden: Zu welcher runden Zahl ist es näher? */
  B.runden = { start: { n: 0, r: 1 }, html: function (s) {
    var N = [3480, 3500, 3748, 3250], R = [[100, 'Hunderter'], [1000, 'Tausender']], n = N[s.n], r = R[s.r][0], u = Math.floor(n / r) * r, o = u + r, m = u + r / 2, x = 34 + (n - u) / r * 240, auf = n >= m;
    if (n === u) { o = u + r; }
    var b = linie(34, 60, 274, 60) + linie(34, 50, 34, 70) + linie(274, 50, 274, 70) + linie(154, 54, 154, 66) + text(34, 90, fmt(u)) + text(274, 90, fmt(o)) + text(154, 90, fmt(m)) +
      '<circle class="g-f" cx="' + x.toFixed(1) + '" cy="60" r="7"/>' + text(Math.max(34, Math.min(274, x)), 40, fmt(n));
    return klein('Zahl') + chips('n', N, s.n, fmt) + klein('Runden auf') + chips('r', R, s.r, function (v) { return v[1]; }) + svg(308, 100, b, fmt(n) + ' zwischen ' + fmt(u) + ' und ' + fmt(o)) +
      satz(n === u ? fmt(n) + ' ist schon eine runde Zahl. Es ändert sich nichts.' : n === m ? 'Genau in der Mitte wird <b>aufgerundet</b>: ' + fmt(n) + ' ≈ <b>' + fmt(o) + '</b>.' : fmt(n) + ' liegt näher bei <b>' + fmt(auf ? o : u) + '</b>. Also wird ' + (auf ? 'aufgerundet' : 'abgerundet') + '.');
  } };

  /* Waage: auf beiden Seiten gleich viel wegnehmen */
  B.waage = { start: { s: 0 }, html: function (s) {
    var a = 3 - s.s, b = 8 - s.s, body = linie(30, 74, 278, 74) + '<path class="g-w g-l" d="M154,74L138,104H170Z"/>' + rect(38, 34, 36, 36, 'g-f g-l') + text(56, 58, 'x', 'g-x g-xl g-b');
    for (var i = 0; i < a; i++) body += '<circle class="g-dot2" cx="' + (86 + i * 18) + '" cy="62" r="7"/>';
    for (var k = 0; k < b; k++) body += '<circle class="g-dot2" cx="' + (182 + (k % 5) * 20) + '" cy="' + (62 - Math.floor(k / 5) * 18) + '" r="7"/>';
    return svg(308, 110, body, 'Waage: links x und ' + a + ', rechts ' + b) + '<p class="wgross">x' + (a ? ' + ' + a : '') + ' = ' + b + '</p><div class="nextrow">' + knopf('s', s.s + 1, 'Auf beiden Seiten 1 wegnehmen', !a) + knopf('s', 0, 'Von vorne', !s.s) + '</div>' +
      satz(a ? 'Die Waage ist im Gleichgewicht. Nimm so lange weg, bis x allein steht.' : 'x steht allein: <b>x = 5</b>. Du hast 3 weggenommen, also gerechnet: 8 − 3 = 5.');
  } };

  /* Punkte zu Rechtecken legen: Teiler finden, Primzahlen erkennen */
  B.punkte = { start: { n: 12, p: 2 }, html: function (s) {
    var P = [], T = [], i; for (i = 1; i * i <= s.n; i++) if (s.n % i === 0) P.push([i, s.n / i]);
    for (i = 1; i <= s.n; i++) if (s.n % i === 0) T.push(i);
    if (s.p >= P.length) s.p = P.length - 1;
    var q = P[s.p], d = Math.min(24, 292 / q[1]), body = '', W = q[1] * d, x0 = (300 - W) / 2;
    for (var y = 0; y < q[0]; y++) for (var x = 0; x < q[1]; x++) body += '<circle class="g-f" cx="' + (x0 + (x + 0.5) * d).toFixed(1) + '" cy="' + ((y + 0.5) * d + 2).toFixed(1) + '" r="' + (d * 0.36).toFixed(1) + '"/>';
    return regler('Zahl', 'n', s.n, 2, 30) + klein('Reihen') + chips('p', P, s.p, function (v) { return v[0] + ' · ' + v[1]; }) + svg(300, Math.max(30, Math.round(q[0] * d + 4)), body, q[0] + ' Reihen mit je ' + q[1] + ' Punkten') +
      satz('Teiler von ' + s.n + ': <b>' + T.join(', ') + '</b>. ' + (T.length === 2 ? 'Es geht nur eine einzige lange Reihe: ' + s.n + ' ist eine <b>Primzahl</b>.' : 'Alle Reihen sind gleich lang, es bleibt nichts übrig.'));
  } };

  /* Dezimalzahlen als gefärbte Felder vergleichen */
  B.dezfeld = { start: { p: 0 }, html: function (s) {
    var P = [[50, 45], [30, 3], [7, 10], [60, 64]], q = P[s.p], t = function (h) { return h % 10 ? '0,' + (h < 10 ? '0' : '') + h : '0,' + h / 10; };
    function feld(h) { var o = ''; for (var k = 0; k < 100; k++) o += '<rect class="' + (k < h ? 'g-f' : 'g-w') + '" x="' + (1 + Math.floor(k / 10) * 13) + '" y="' + (1 + (k % 10) * 13) + '" width="12" height="12" rx="2" style="stroke:var(--line)"/>'; return '<div><p class="wgross">' + t(h) + '</p>' + svg(132, 132, o, t(h) + ' sind ' + h + ' von 100 Kästchen') + '</div>'; }
    var g = q[0] > q[1];
    return chips('p', P, s.p, function (v) { return t(v[0]) + ' | ' + t(v[1]); }) + '<div class="wpaar">' + feld(q[0]) + feld(q[1]) + '</div>' +
      satz('Eine ganze Spalte ist 1 Zehntel, ein Kästchen 1 Hundertstel. <b>' + t(q[0]) + (g ? ' > ' : ' < ').replace('<', '&lt;').replace('>', '&gt;') + t(q[1]) + '</b>');
  } };

  /* Mal und durch 10, 100, 1000: Die Ziffern rücken, das Komma bleibt */
  B.komma = { start: { e: 2 }, html: function (s) {
    var E = [-2, -1, 0, 1, 2, 3], e = E[s.e], K = ['T', 'H', 'Z', 'E', 'z', 'h', 't', 'zt'], D = {}, i;
    D[e] = 3; D[e - 1] = 4; D[e - 2] = 5;
    var hoch = Math.max(e, 0), tief = Math.min(e - 2, 0), z = '';
    for (i = 0; i < 8; i++) { var p = 3 - i, d = D[p]; z += '<span class="' + (i === 4 ? 'kom ' : '') + (d !== undefined ? 'an' : '') + '"><small>' + K[i] + '</small><b>' + (d !== undefined ? d : p <= hoch && p >= tief ? '0' : ' ') + '</b></span>'; }
    var f = Math.pow(10, Math.abs(e));
    return klein('Rechne 3,45 …') + chips('e', E, s.e, function (v) { return v === 0 ? '· 1' : (v > 0 ? '· ' : ': ') + fmt(Math.pow(10, Math.abs(v))); }) + '<div class="wkom" aria-hidden="true">' + z + '</div>' +
      '<p class="wgross">3,45 ' + (e < 0 ? ': ' : '· ') + fmt(f) + ' = ' + de(e < 0 ? 3.45 / f : 3.45 * f) + '</p>' +
      satz(e === 0 ? 'Mal 1 ändert nichts. Probier die anderen Knöpfe.' : 'Jede Ziffer rückt <b>' + Math.abs(e) + (Math.abs(e) === 1 ? ' Stelle' : ' Stellen') + '</b> nach ' + (e > 0 ? 'links. Die Zahl wird größer.' : 'rechts. Die Zahl wird kleiner.') + ' Beim Schreiben wandert das Komma nach ' + (e > 0 ? 'rechts' : 'links') + '.');
  } };

  /* Dieselbe Größe in verschiedenen Einheiten */
  B.einheit = { start: { a: 0, u: 1 }, html: function (s) {
    var A = [['Länge', 'Ein Tisch ist so lang:', [['km', .0015], ['m', 1.5], ['dm', 15], ['cm', 150], ['mm', 1500]]], ['Masse', 'Ein Paket ist so schwer:', [['t', .0025], ['kg', 2.5], ['dag', 250], ['g', 2500]]], ['Flüssigkeit', 'So viel passt in eine Flasche:', [['hl', .015], ['l', 1.5], ['dl', 15], ['cl', 150], ['ml', 1500]]]], q = A[s.a], U = q[2];
    if (s.u >= U.length) s.u = 1;
    return chips('a', A, s.a, function (v) { return v[0]; }) + klein(q[1]) + '<p class="wgross">' + de(U[s.u][1]) + ' ' + U[s.u][0] + '</p>' + klein('Einheit') + chips('u', U, s.u, function (v) { return v[0]; }) +
      satz(s.u === 0 ? 'Große Einheit, <b>kleine Zahl</b>. Hier ist sie unpraktisch.' : s.u === 1 ? 'Diese Einheit passt gut. Wähle eine kleinere und schau, was mit der Zahl passiert.' : 'Kleinere Einheit, <b>größere Zahl</b>. Die Größe selbst bleibt gleich.');
  } };

  /* Maßstab */
  B.massstab = { start: { m: 0, c: 4 }, html: function (s) {
    var M = [10000, 25000, 50000, 100000], m = M[s.m], cm = m * s.c, w = s.c * 30, b = linie(10, 24, 10 + w, 24, 'g-l g-c') + linie(10, 14, 10, 34) + linie(10 + w, 14, 10 + w, 34);
    for (var i = 1; i < s.c; i++) b += linie(10 + i * 30, 20, 10 + i * 30, 28);
    return klein('Maßstab') + chips('m', M, s.m, function (v) { return '1 : ' + fmt(v); }) + regler('Karte (cm)', 'c', s.c, 1, 9) + svg(290, 44, b, s.c + ' cm auf der Karte') +
      '<p class="wgross">' + s.c + ' cm → ' + (cm >= 100000 ? de(cm / 100000) + ' km' : fmt(cm / 100) + ' m') + '</p>' + satz(s.c + ' · ' + fmt(m) + ' cm = ' + fmt(cm) + ' cm = ' + fmt(cm / 100) + ' m' + (cm >= 100000 ? ' = <b>' + de(cm / 100000) + ' km</b>' : '') + '. 1 cm auf der Karte sind ' + fmt(m / 100) + ' m.');
  } };

  /* Winkel aufdrehen */
  B.winkel = { start: { w: 3 }, html: function (s) {
    var g = s.w * 15, a = -g * Math.PI / 180, cx = 110, cy = 100, r = 34, art = g < 90 ? 'spitzer Winkel' : g === 90 ? 'rechter Winkel' : g < 180 ? 'stumpfer Winkel' : g === 180 ? 'gestreckter Winkel' : g < 360 ? 'erhabener Winkel' : 'voller Winkel',
      warum = g < 90 ? 'kleiner als 90°' : g === 90 ? 'genau 90°, wie die Ecke eines Hefts' : g < 180 ? 'zwischen 90° und 180°' : g === 180 ? 'genau 180°, eine gerade Linie' : g < 360 ? 'zwischen 180° und 360°' : 'einmal ganz herum, 360°',
      bogen = g === 360 ? '<circle class="g-f" style="opacity:.35" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>' : '<path class="g-f" style="opacity:.35" d="M' + cx + ',' + cy + 'H' + (cx + r) + 'A' + r + ',' + r + ' 0 ' + (g > 180 ? 1 : 0) + ' 0 ' + (cx + Math.cos(a) * r).toFixed(1) + ',' + (cy + Math.sin(a) * r).toFixed(1) + 'Z"/>';
    return '<div class="wzwei">' + svg(220, 200, bogen + linie(cx, cy, cx + 95, cy) + linie(cx, cy, (cx + Math.cos(a) * 95).toFixed(1), (cy + Math.sin(a) * 95).toFixed(1)) + '<circle class="g-l g-f" cx="' + cx + '" cy="' + cy + '" r="3"/>', art + ', ' + g + ' Grad') +
      '<div>' + regler('Winkel', 'w', s.w, 1, 24, g + '°') + '</div></div>' + satz('<b>' + art.charAt(0).toUpperCase() + art.slice(1) + '</b>: ' + warum + '.');
  } };

  /* Rechteck: Umfang und Fläche */
  B.rechteckbau = { start: { a: 6, b: 3 }, html: function (s) {
    var d = 24, b = ''; for (var y = 0; y < s.b; y++) for (var x = 0; x < s.a; x++) b += rect(4 + x * d, 4 + y * d, d, d, 'g-fl');
    b += '<rect class="g-c2l" x="4" y="4" width="' + s.a * d + '" height="' + s.b * d + '"/>';
    return '<div class="wzwei">' + svg(224, 152, b, 'Rechteck ' + s.a + ' mal ' + s.b) + '<div>' + regler('Länge a', 'a', s.a, 1, 9) + regler('Breite b', 'b', s.b, 1, 6) + '</div></div>' +
      satz('<b>Umfang</b> (außen herum): 2 · ' + s.a + ' + 2 · ' + s.b + ' = <b>' + 2 * (s.a + s.b) + ' cm</b><br><b>Fläche</b> (Kästchen innen): ' + s.a + ' · ' + s.b + ' = <b>' + s.a * s.b + ' cm²</b>');
  } };

  /* Quader aus Einheitswürfeln */
  B.quader = { start: { a: 4, b: 3, c: 2 }, html: function (s) {
    var d = 24, k = 11, x0 = 6, H = s.c * d + s.b * k, y0 = 150, o = '', i, j;
    function vier(p, c) { o += '<path class="' + c + ' g-l g-thin" d="M' + p.map(function (q) { return q[0] + ',' + q[1]; }).join('L') + 'Z"/>'; }
    for (i = 0; i < s.a; i++) for (j = 0; j < s.c; j++) vier([[x0 + i * d, y0 - j * d], [x0 + (i + 1) * d, y0 - j * d], [x0 + (i + 1) * d, y0 - (j + 1) * d], [x0 + i * d, y0 - (j + 1) * d]], j === 0 ? 'g-f' : 'g-w');
    for (i = 0; i < s.a; i++) for (j = 0; j < s.b; j++) { var tx = x0 + i * d + j * k, ty = y0 - s.c * d - j * k; vier([[tx, ty], [tx + d, ty], [tx + d + k, ty - k], [tx + k, ty - k]], s.c === 1 ? 'g-f' : 'g-w'); }
    for (i = 0; i < s.b; i++) for (j = 0; j < s.c; j++) { var sx = x0 + s.a * d + i * k, sy = y0 - j * d - i * k; vier([[sx, sy], [sx + k, sy - k], [sx + k, sy - k - d], [sx, sy - d]], j === 0 ? 'g-f' : 'g-w'); }
    return '<div class="wzwei">' + svg(180, 156, o, 'Quader ' + s.a + ' mal ' + s.b + ' mal ' + s.c) + '<div>' + regler('Länge', 'a', s.a, 1, 5) + regler('Breite', 'b', s.b, 1, 4) + regler('Höhe', 'c', s.c, 1, 4) + '</div></div>' +
      satz('Unterste Schicht: ' + s.a + ' · ' + s.b + ' = ' + s.a * s.b + ' Würfel. Davon ' + s.c + (s.c === 1 ? ' Schicht' : ' Schichten') + ': <b>V = ' + s.a * s.b * s.c + ' cm³</b>');
  } };

  /* Koordinatensystem */
  B.koord = { start: { x: 4, y: 2 }, html: function (s) {
    var d = 26, X = 22, Y = 186, b = '', i; for (i = 0; i <= 6; i++) b += linie(X + i * d, Y, X + i * d, Y - 6 * d, 'g-l g-git') + linie(X, Y - i * d, X + 6 * d, Y - i * d, 'g-l g-git') + text(X + i * d, Y + 18, i) + (i ? text(X - 12, Y - i * d + 5, i) : '');
    var px = X + s.x * d, py = Y - s.y * d;
    b += linie(X, Y, X + 6 * d + 8, Y) + linie(X, Y, X, Y - 6 * d - 8) + '<path class="g-weg" d="M' + X + ',' + Y + 'H' + px + 'V' + py + '"/><circle class="g-f g-l" cx="' + px + '" cy="' + py + '" r="6"/>';
    return '<div class="wzwei">' + svg(200, 210, b, 'Punkt P(' + s.x + '|' + s.y + ')') + '<div><p class="wgross">P(' + s.x + '|' + s.y + ')</p>' + regler('x (rechts)', 'x', s.x, 0, 6) + regler('y (hinauf)', 'y', s.y, 0, 6) + '</div></div>' + satz('Vom Nullpunkt <b>' + s.x + '</b> nach rechts, dann <b>' + s.y + '</b> nach oben.');
  } };

  var css = document.createElement('style');
  css.textContent = [
    '.wstell{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:8px}.wstell button{all:unset;box-sizing:border-box;cursor:pointer;min-width:0;min-height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1.5px solid var(--line);border-radius:10px;background:var(--surface)}',
    '.wstell small,.wkom small{font-size:.78rem;color:var(--muted)}.wstell b,.wkom b{font:700 1.4rem/1.2 var(--display)}.wstell button[aria-pressed=true]{border-color:var(--c);background:color-mix(in oklab,var(--c) 22%,var(--surface));box-shadow:0 0 0 1px var(--c)}.wstell button:focus-visible{outline:3px solid var(--c);outline-offset:2px}',
    '.wkom{display:grid;grid-template-columns:repeat(8,1fr);margin-top:14px;border:1px solid var(--line);border-radius:10px;overflow:hidden}.wkom span{display:flex;flex-direction:column;align-items:center;padding:6px 0;min-width:0}.wkom b{min-height:1.2em}.wkom .an{background:color-mix(in oklab,var(--c) 22%,var(--surface))}.wkom .kom{border-left:3px solid var(--ink)}',
    '.wpaar{display:flex;justify-content:center;gap:20px}.wpaar>div{flex:0 1 132px;min-width:0}.panel .wpaar .wgross{line-height:1.6}',
    '.g-fl{fill:color-mix(in oklab,var(--c) 28%,var(--surface));stroke:var(--surface);stroke-width:1.5}.g-c2l{fill:none;stroke:var(--ink);stroke-width:3}.g-git{stroke:var(--line);stroke-width:1}.g-weg{fill:none;stroke:var(--c);stroke-width:3;stroke-dasharray:5 4}',
    '#wid .wreg{grid-template-columns:minmax(0,5.6em) 44px 2.4em 44px}#wid .nextrow{justify-content:center}'
  ].join('\n');
  document.head.appendChild(css);
})();
