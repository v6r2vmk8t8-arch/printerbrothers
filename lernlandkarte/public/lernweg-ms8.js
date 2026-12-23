/* Lernlandkarte – Bausteine zum Anfassen nur für die 8. Schulstufe (Aufbau wie in lernweg-ms.js, alle ohne Inhalte).
   Mathematik: gerade, binom, kreis, fuellen, wurf, zins   Physik: ohm, schaltung, halbwert   Chemie: schale, ph */
(function () {
  'use strict';
  var B = WEG.teile, svg = WEG.h.svg, regler = WEG.h.regler, chips = WEG.h.chips, name = function (x) { return x; };
  function de(v, n) { var k = Math.pow(10, n === undefined ? 2 : n), t = String(Math.round(Math.abs(v) * k) / k).split('.'); return (v < 0 && +t.join('.') ? '−' : '') + t[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (t[1] ? ',' + t[1] : ''); }
  function satz(t) { return '<p class="wsatz" role="status">' + t + '</p>'; }
  function gross(t) { return '<p class="wgross">' + t + '</p>'; }
  function text(x, y, t, c, a) { return '<text class="' + (c || 'g-x') + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + (a || 'middle') + '">' + t + '</text>'; }
  function linie(d, w, c) { return '<path class="' + (c || 'g-l') + '" style="fill:none' + (w ? ';stroke-width:' + w : '') + '" d="' + d + '"/>'; }
  function knopf(k, v, t, aus) { return '<button type="button" class="go ghost" data-w="wid" data-k="' + k + '" data-v="' + v + '"' + (aus ? ' disabled' : '') + '>' + t + '</button>'; }

  /* y = kx + d mit Steigungsdreieck und Nullstelle */
  B.gerade = { start: { k: 2, d: -1 }, html: function (s) {
    var k = s.k, d = s.d, X = function (x) { return 140 + x * 24; }, Y = function (y) { return 140 - y * 24; }, o = '', i, P = [], x;
    for (i = -5; i <= 5; i++) if (i) o += '<path class="g-git" d="M' + X(i) + ',14V266M14,' + Y(i) + 'H266"/>';
    o += linie('M10,140H270M140,10V270') + text(262, 158, 'x') + text(126, 22, 'y');
    [-4, -2, 2, 4].forEach(function (v) { o += text(X(v), 157, de(v)) + text(126, Y(v) + 5, de(v)); });
    for (x = -5.2; x <= 5.21; x += .05) if (Math.abs(k * x + d) <= 5.3) P.push([X(x), Y(k * x + d)]);
    o += linie('M' + P[0].join(',') + 'L' + P[P.length - 1].join(','), 3.5, 'g-c');
    var x0 = Math.abs(d) <= 5 && Math.abs(d + k) <= 5 ? 0 : -1;
    if (k) o += '<path class="g-weg" style="stroke:var(--ink);stroke-width:2;fill:none" d="M' + X(x0) + ',' + Y(k * x0 + d) + 'H' + X(x0 + 1) + 'V' + Y(k * (x0 + 1) + d) + '"/>';
    o += '<circle class="g-f g-l" cx="140" cy="' + Y(d) + '" r="6"/>';
    var f = (k === 0 ? '' : (k === 1 ? '' : k === -1 ? '−' : de(k)) + 'x') + (d ? (k ? (d < 0 ? ' − ' : ' + ') + Math.abs(d) : de(d)) : k ? '' : '0');
    return svg(280, 280, o, 'Gerade im Koordinatensystem') + regler('Steigung k', 'k', k, -3, 3, de(k)) + regler('Abschnitt d', 'd', d, -4, 4, de(d)) + gross('y = ' + f) +
      satz((k > 0 ? 'Steigend: 1 nach rechts, ' + k + ' hinauf.' : k < 0 ? 'Fallend: 1 nach rechts, ' + -k + ' hinunter.' : 'Waagrecht: y ist immer gleich.') + ' Die y-Achse trifft sie bei <b>' + de(d) + '</b>' + (k ? ', die x-Achse bei <b>' + de(-d / k) + '</b>.' : '.'));
  } };

  /* (a + b)² als Quadrat aus vier Teilen */
  B.binom = { start: { a: 5, b: 2 }, html: function (s) {
    var a = s.a, b = s.b, k = 220 / (a + b), A = a * k, C = b * k, F = function (x, y, w, h, c) { return '<rect class="' + c + '" style="stroke:var(--ink);stroke-width:2" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>'; }, T = function (x, y, w, h, t) { return Math.min(w, h) > 24 ? text(x + w / 2, y + h / 2 + 6, t, 'g-x g-b') : ''; };
    var o = F(24, 24, A, A, 'g-f') + F(24 + A, 24, C, A, 'g-f2') + F(24, 24 + A, A, C, 'g-f2') + F(24 + A, 24 + A, C, C, 'g-fl') + T(24, 24, A, A, a * a) + T(24 + A, 24, C, A, a * b) + T(24, 24 + A, A, C, a * b) + T(24 + A, 24 + A, C, C, b * b) + text(24 + A / 2, 17, 'a') + text(24 + A + C / 2, 17, 'b') + text(12, 29 + A / 2, 'a') + text(12, 29 + A + C / 2, 'b');
    return svg(250, 250, o, 'Quadrat mit Seite a + b, geteilt in vier Teile') + regler('a', 'a', a, 1, 9) + regler('b', 'b', b, 1, 9) + gross('(' + a + ' + ' + b + ')² = ' + (a + b) * (a + b)) +
      satz('a² + 2ab + b² = ' + a * a + ' + 2 · ' + a * b + ' + ' + b * b + ' = <b>' + (a + b) * (a + b) + '</b><br>Nur a² + b² wären ' + (a * a + b * b) + '. Da fehlen die beiden Rechtecke!');
  } };

  /* Kreis: Umfang und Fläche */
  B.kreis = { start: { r: 5 }, html: function (s) {
    var r = s.r, R = 12 + r * 9, o = '<circle class="g-fl" style="stroke:var(--ink);stroke-width:2.5" cx="110" cy="110" r="' + R + '"/><rect class="g-f" style="opacity:.55;stroke:var(--ink);stroke-width:1.5" x="110" y="' + (110 - R) + '" width="' + R + '" height="' + R + '"/>' + linie('M110,110H' + (110 + R), 3.5, 'g-c') + text(110 + R / 2, 128, 'r', 'g-x g-b') + (R > 40 ? text(110 + R / 2, 114 - R / 2, 'r²', 'g-x g-b') : '');
    return svg(220, 220, o, 'Kreis mit Radius und einem Quadrat über dem Radius') + regler('Radius (cm)', 'r', r, 1, 10) +
      satz('Rundherum: u = 2 · ' + r + ' · 3,14 = <b>' + de(2 * r * 3.14) + ' cm</b><br>Innen: A = ' + r + '² · 3,14 = <b>' + de(r * r * 3.14) + ' cm²</b><br>In den Kreis passt das Quadrat r² gut dreimal, genau π-mal.');
  } };

  /* Spitzer Körper wird dreimal in den passenden geraden umgefüllt */
  B.fuellen = { start: { f: 0, n: 0, alt: 0 }, html: function (s) {
    if (s.f !== s.alt) { s.alt = s.f; s.n = 0; }
    var K = !s.f, h = 110, y = 130, t = h * s.n / 3, o;
    if (K) o = '<ellipse class="g-w g-l" cx="75" cy="' + y + '" rx="48" ry="12"/><path class="g-w" d="M27,' + (y - h) + 'V' + y + 'H123V' + (y - h) + '"/>' + (t ? '<path class="g-water" d="M27,' + (y - t) + 'V' + y + 'A48,12 0 0 0 123,' + y + 'V' + (y - t) + '"/><ellipse class="g-water g-l" cx="75" cy="' + (y - t) + '" rx="48" ry="12"/>' : '') + '<path class="g-l" style="fill:none" d="M27,' + (y - h) + 'V' + y + 'A48,12 0 0 0 123,' + y + 'V' + (y - h) + '"/><ellipse class="g-l" style="fill:none" cx="75" cy="' + (y - h) + '" rx="48" ry="12"/>' +
      '<path class="g-f2 g-l" d="M177,' + y + 'L225,' + (y - h) + 'L273,' + y + 'A48,12 0 0 1 177,' + y + 'Z"/>';
    else o = (t ? '<rect class="g-water" x="27" y="' + (y - t) + '" width="76" height="' + t + '"/><path class="g-water g-l" d="M27,' + (y - t) + 'l20,-14h76l-20,14Z"/><path class="g-water g-l" d="M103,' + (y - t) + 'l20,-14V' + (y - 14) + 'l-20,14Z"/>' : '') + '<path class="g-l" style="fill:none" d="M27,' + (y - h) + 'V' + y + 'H103V' + (y - h) + 'ZM27,' + (y - h) + 'l20,-14h76l-20,14M123,' + (y - h - 14) + 'V' + (y - 14) + 'L103,' + y + '"/>' +
      '<path class="g-f2 g-l" d="M177,' + y + 'H253L225,' + (y - h) + 'Z"/><path class="g-f g-l" d="M253,' + y + 'L273,' + (y - 14) + 'L225,' + (y - h) + 'Z"/>';
    var w = K ? ['Kegel', 'Zylinder'] : ['Pyramide', 'Quader'];
    return chips('f', ['Kegel', 'Pyramide'], s.f, name) + svg(300, 150, o, w[1] + ' und ' + w[0] + ' mit gleicher Grundfläche und Höhe') +
      '<div class="nextrow">' + knopf('n', s.n + 1, K ? 'Einen Kegel eingießen' : 'Eine Pyramide eingießen', s.n >= 3) + (s.n ? knopf('n', 0, 'Leeren') : '') + '</div>' +
      satz(s.n >= 3 ? 'Voll! Genau <b>drei</b> Füllungen. Darum: V = G · h : 3.' : s.n ? s.n + ' von 3 Teilen sind voll.' : 'Beide sind gleich breit und gleich hoch. Wie oft musst du umfüllen? Schätze zuerst!');
  } };

  /* Würfeln: relative Häufigkeit nähert sich 1/6 */
  B.wurf = { start: { n: 0, g: 0, alt: 0 }, html: function (s) {
    if (!s.z || s.n < s.alt) { s.z = [0, 0, 0, 0, 0, 0]; s.alt = 0; }
    while (s.alt < s.n) { s.z[Math.floor(Math.random() * 6)]++; s.alt++; }
    var m = Math.max.apply(null, s.z.concat(1)), o = '', H = 96;
    s.z.forEach(function (v, i) { var h = v / m * H, x = 10 + i * 48; o += '<rect class="' + (i === 5 ? 'g-f' : 'g-f2') + ' g-l" x="' + x + '" y="' + (118 - h) + '" width="36" height="' + h + '"/>' + text(x + 18, 136, i + 1, 'g-x g-b') + text(x + 18, 112 - h, v); });
    if (s.n) o += '<path class="g-weg" style="stroke:var(--ink);stroke-width:2" d="M6,' + (118 - s.n / 6 / m * H) + 'H294"/>';
    return svg(300, 142, o, 'Säulen: Wie oft kam jede Augenzahl?') + '<div class="nextrow">' + knopf('n', s.n + 1, '1-mal') + knopf('n', s.n + 10, '10-mal') + knopf('n', s.n + 100, '100-mal') + (s.n ? knopf('n', 0, 'Neu') : '') + '</div>' +
      satz(s.n ? s.n + ' Würfe, davon ' + s.z[5] + ' Sechser: <b>' + de(s.z[5] / s.n * 100, 1) + ' %</b>. Erwartet: 1 von 6 ≈ 16,7 %.' : 'Würfle zuerst einmal, dann oft. Was passiert mit den Säulen?');
  } };

  /* Zinseszins gegen einfache Zinsen */
  B.zins = { start: { p: 5, n: 10 }, html: function (s) {
    var o = '', i, m = 1000 * Math.pow(1.1, 20), K = 1000 * Math.pow(1 + s.p / 100, s.n), E = 1000 + 1000 * s.p / 100 * s.n; m = Math.max(K, 1500);
    for (i = 0; i <= s.n; i++) { var w = 290 / (s.n + 1), h = 1000 * Math.pow(1 + s.p / 100, i) / m * 120, e = (1000 + 10 * s.p * i) / m * 120; o += '<rect class="g-f" x="' + (5 + i * w) + '" y="' + (126 - h) + '" width="' + w * .8 + '" height="' + h + '"/><rect class="g-f2" x="' + (5 + i * w) + '" y="' + (126 - e) + '" width="' + w * .8 + '" height="' + e + '"/>'; }
    return svg(300, 132, o + linie('M2,126H298'), 'Säulen: Kapital von Jahr zu Jahr') + regler('Zinssatz (%)', 'p', s.p, 1, 10) + regler('Jahre', 'n', s.n, 1, 20) +
      satz('Aus 1 000 € werden 1 000 · ' + de(1 + s.p / 100) + '<sup>' + s.n + '</sup> = <b>' + de(K) + ' €</b>.<br>Ohne Zinsen auf die Zinsen wären es nur ' + de(E) + ' €. Der Unterschied ist der obere Teil der Säulen.');
  } };

  /* Ohmsches Gesetz */
  B.ohm = { start: { u: 6, r: 2 }, html: function (s) {
    var U = s.u * 2, R = s.r * 10, I = U / R, o = linie('M40,30H260V120H40Z', 1.5 + Math.min(7, I * 6), 'g-c') + '<rect class="g-w" x="18" y="56" width="44" height="34"/>' + linie('M26,66H54', 3) + linie('M33,80H47', 6) + text(82, 79, de(U) + ' V', 'g-x g-b') + '<rect class="g-w g-l" x="110" y="14" width="80" height="32"/>' + text(150, 36, R + ' Ω', 'g-x g-b') + '<circle class="g-w g-l" cx="150" cy="120" r="19"/>' + text(150, 126, 'A', 'g-x g-b') + text(150, 160, de(I) + ' A', 'g-x g-b');
    return svg(300, 168, o, 'Stromkreis mit Batterie, Widerstand und Strommesser') + regler('Spannung (V)', 'u', s.u, 1, 12, U) + regler('Widerstand (Ω)', 'r', s.r, 1, 10, R) + satz('I = U : R = ' + U + ' : ' + R + ' = <b>' + de(I) + ' A</b><br>Mehr Spannung schiebt mehr Strom. Mehr Widerstand bremst ihn.');
  } };

  /* Reihen- und Parallelschaltung: ein Lämpchen herausdrehen */
  B.schaltung = { start: { a: 0, k: 0 }, html: function (s) {
    var L = function (x, y, an, hell) { return '<circle class="' + (an ? 'g-f' : 'g-w') + ' g-l" style="' + (an && !hell ? 'opacity:.55' : '') + '" cx="' + x + '" cy="' + y + '" r="17"/>' + linie('M' + (x - 11) + ',' + (y - 11) + 'l22,22m0,-22l-22,22'); }, bat = '<rect class="g-w" x="130" y="118" width="40" height="34"/>' + linie('M143,121V149', 3) + linie('M156,127V143', 6), o;
    if (!s.a) o = linie('M30,30H270V135H30Z', 2.5) + bat + (s.k ? '<rect class="g-w" x="84" y="22" width="34" height="16"/>' : L(101, 30, true)) + L(199, 30, !s.k);
    else o = linie('M30,30H270V135H30ZM30,82H270', 2.5) + bat + (s.k ? '<rect class="g-w" x="133" y="22" width="34" height="16"/>' : L(150, 30, true, true)) + L(150, 82, true, true);
    return chips('a', ['Reihe', 'Parallel'], s.a, name) + svg(300, 156, o, 'Stromkreis mit zwei Lämpchen und einer Batterie') + '<div class="nextrow">' + knopf('k', s.k ? 0 : 1, s.k ? 'Lämpchen einsetzen' : 'Ein Lämpchen herausdrehen') + '</div>' +
      satz(s.a ? (s.k ? 'Das zweite Lämpchen leuchtet <b>weiter</b>: Es hat seinen eigenen Weg. So ist es daheim.' : 'Jedes Lämpchen hat seinen eigenen Weg und bekommt die volle Spannung.') : (s.k ? 'Der einzige Weg ist unterbrochen: <b>Alles dunkel.</b>' : 'Es gibt nur einen Weg. Die Lämpchen teilen sich die Spannung und leuchten schwächer.'));
  } };

  /* Halbwertszeit: 64 Kerne */
  B.halbwert = { start: { t: 0 }, html: function (s) {
    var o = '', n = 64 / Math.pow(2, s.t), i, k, V = [];
    for (i = 0; i < 64; i++) V.push((i * 37 + 11) % 64);
    for (i = 0; i < 64; i++) { k = V[i]; o += '<circle class="' + (i < n ? 'g-f g-l' : 'g-w g-git') + '" cx="' + (18 + k % 8 * 27) + '" cy="' + (16 + Math.floor(k / 8) * 21) + '" r="8"/>'; }
    return svg(225, 180, o, n + ' von 64 Kernen sind noch nicht zerfallen') + regler('Halbwertszeiten', 't', s.t, 0, 6) + gross(n + ' von 64') + satz(s.t ? s.t + '-mal halbiert. Welcher Kern als nächster zerfällt, weiß niemand. Wie viele es ungefähr sind, schon.' : 'Noch ist kein Kern zerfallen. Lass die Zeit laufen!');
  } };

  /* Schalenmodell der Elemente 1 bis 20 */
  B.schale = { start: { z: 11 }, html: function (s) {
    var E = 'Wasserstoff H,Helium He,Lithium Li,Beryllium Be,Bor B,Kohlenstoff C,Stickstoff N,Sauerstoff O,Fluor F,Neon Ne,Natrium Na,Magnesium Mg,Aluminium Al,Silicium Si,Phosphor P,Schwefel S,Chlor Cl,Argon Ar,Kalium K,Calcium Ca'.split(',')[s.z - 1].split(' '), S = [], r = s.z, o = '', c = 115;
    [2, 8, 8, 2].forEach(function (m) { if (r > 0) { S.push(Math.min(m, r)); r -= m; } });
    S.forEach(function (n, i) { var R = 38 + i * 24, j; o += '<circle class="g-l" style="fill:none;opacity:.6" cx="' + c + '" cy="' + c + '" r="' + R + '"/>'; for (j = 0; j < n; j++) { var w = -Math.PI / 2 + j * 2 * Math.PI / n; o += '<circle class="' + (i === S.length - 1 ? 'g-f' : 'g-f2') + ' g-l" cx="' + (c + R * Math.cos(w)).toFixed(1) + '" cy="' + (c + R * Math.sin(w)).toFixed(1) + '" r="6"/>'; } });
    o += '<circle class="g-w g-l" cx="' + c + '" cy="' + c + '" r="21"/>' + text(c, c + 6, E[1], 'g-x g-b');
    var a = S[S.length - 1], voll = s.z === 2 || (a === 8);
    return svg(230, 230, o, 'Schalenmodell von ' + E[0]) + regler('Ordnungszahl', 'z', s.z, 1, 20) + gross(E[0] + ': ' + S.join(' · ')) +
      satz(s.z + (s.z === 1 ? ' Proton und 1 Elektron' : ' Protonen und ' + s.z + ' Elektronen') + ' auf ' + S.length + (S.length === 1 ? ' Schale' : ' Schalen') + '. Außen: <b>' + a + '</b>. ' + (voll ? 'Voll besetzt! Ein Edelgas reagiert kaum.' : s.z > 1 && a <= 3 && [5].indexOf(s.z) < 0 ? 'Diese gibt es gern ab (Metall).' : a >= 5 ? 'Bis zur vollen Schale fehlen ' + (8 - a) + '.' : ''));
  } };

  /* pH-Skala mit Rotkrautsaft */
  B.ph = { start: { p: 3 }, html: function (s) {
    var F = ['#d3203a', '#d92a45', '#dd3a55', '#d94a78', '#cf5590', '#b95aa8', '#9a5cb8', '#7d5fc4', '#5f74cf', '#4a8bc9', '#3f9fb5', '#3fae8f', '#5fb96a', '#a3c44c', '#d6cb3c'], N = ['Batteriesäure', 'Magensaft', 'Zitronensaft', 'Cola, Essig', 'Paradeisersaft', 'Kaffee', 'Milch', 'reines Wasser', 'Meerwasser', 'Speisesoda in Wasser', 'Seife', 'Ammoniak-Reiniger', 'starke Seifenlauge', 'Bleichmittel', 'Abflussreiniger'], o = '';
    F.forEach(function (f, i) { o += '<rect x="' + (6 + i * 19.2) + '" y="' + (i === s.p ? 6 : 16) + '" width="19.2" height="' + (i === s.p ? 44 : 24) + '" style="fill:' + f + (i === s.p ? ';stroke:var(--ink);stroke-width:2.5' : '') + '"/>'; });
    [0, 7, 14].forEach(function (i) { o += text(15.6 + i * 19.2, 68, i, 'g-x g-b'); });
    return svg(300, 74, o, 'Farbskala von sauer bis basisch') + regler('pH-Wert', 'p', s.p, 0, 14) + gross(s.p < 7 ? 'sauer' : s.p > 7 ? 'basisch' : 'neutral') + satz('Zum Beispiel: <b>' + N[s.p] + '</b> (ungefähr).<br>So ähnlich färbt sich Rotkrautsaft.');
  } };
})();
