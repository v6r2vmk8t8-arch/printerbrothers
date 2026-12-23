/* Lernlandkarte – Bausteine zum Anfassen für die Wahlfächer der Stufen 7 und 8 (Aufbau wie in lernweg-text.js).
   Geometrisches Zeichnen: bau, koerper, schraeg, punkt, bewegung, boole, zentral   (Zeichnungen: stufen/zeichnen-basis.js)
   Informatik und Robotik: gatter, schleife, sensor
   Ernährung und Haushalt: rezept, preis */
(function () {
  'use strict';
  var T = WEG.teile, chips = WEG.h.chips, regler = WEG.h.regler, name = function (x) { return x; };
  var satz = function (t) { return '<p class="wsatz" role="status">' + t + '</p>'; }, klein = function (t) { return '<p class="wklein">' + t + '</p>'; };
  var komma = function (v, n) { return v.toFixed(n === undefined ? 2 : n).replace('.', ','); };

  /* ---------- Geometrisches Zeichnen ---------- */
  T.bau = { start: { a: 0, v: 0 }, html: function (s, d) {
    var h = d.w[s.a][1], V = ['von vorne', 'von oben', 'von links'], A = GZ.auf(h), K = GZ.kreuz(h), n = h.reduce(function (a, r) { return a + r.filter(Boolean).length; }, 0);
    return chips('a', d.w, s.a, function (x) { return x[0]; }) + klein('Schau') + chips('v', V, s.v, name) + '<div class="wzwei wbau">' + GZ.bau(h, s.v) + GZ.risse(h, s.v) + '</div>' +
      satz(['<b>Aufriss</b>: Man sieht nur den höchsten Turm jeder Spalte. Höhen von links: ' + A.join(', ') + '.', '<b>Grundriss</b>: Man sieht ' + n + ' Felder, aber keine Höhen.', '<b>Kreuzriss</b>: Man sieht den höchsten Turm jeder Reihe. Höhen von hinten nach vorne: ' + K.join(', ') + '.'][s.v]);
  } };
  T.koerper = { start: { a: 0 }, html: function (s, d) {
    var w = d.w[s.a]; return chips('a', d.w, s.a, function (x) { return x[0].replace(/ \((.*?)seitig\)/, function (_, z) { return { drei: ' 3-seitig', sechs: ' 6-seitig' }[z] || ''; }); }) + GZ.koerper(w[0]) + satz('<b>' + w[0] + '</b>: ' + w[1]);
  } };
  T.schraeg = { start: { w: 1, v: 0, t: 4 }, html: function (s) {
    var W = [30, 45, 60], V = [[.5, '1/2'], [.75, '3/4'], [1, '1']];
    return '<div class="wzwei wbau">' + GZ.schraegriss([4, s.t, 3], W[s.w], V[s.v][0]) + '<div>' + klein('Winkel') + chips('w', W, s.w, function (x) { return x + '°'; }) + klein('Verkürzung') + chips('v', V, s.v, function (x) { return x[1]; }) + regler('Tiefe', 't', s.t, 1, 6) + '</div></div>' +
      satz('In Wirklichkeit ist der Quader <b>' + s.t + ' cm</b> tief. Gezeichnet wird die schräge Kante mit ' + s.t + ' · ' + V[s.v][1] + ' = <b>' + String(s.t * V[s.v][0]).replace('.', ',') + ' cm</b>.' + (s.v === 2 ? ' Ohne Verkürzung wirkt er zu lang.' : ''));
  } };
  T.punkt = { start: { x: 2, y: 3, z: 2 }, html: function (s) {
    return '<div class="wzwei wbau">' + GZ.punkt(s.x, s.y, s.z) + '<div>' + regler('x (vor)', 'x', s.x, 0, 4) + regler('y (rechts)', 'y', s.y, 0, 4) + regler('z (hoch)', 'z', s.z, 0, 4) + '</div></div>' +
      satz('<b>P (' + s.x + ' | ' + s.y + ' | ' + s.z + ')</b><br>' + (s.z === 0 ? 'z = 0: Der Punkt liegt am Boden, in der Grundrissebene.' : s.x === 0 ? 'x = 0: Der Punkt liegt in der Aufrissebene.' : s.y === 0 ? 'y = 0: Der Punkt liegt in der Kreuzrissebene.' : 'Zuerst ' + s.x + ' nach vorne, dann ' + s.y + ' nach rechts, dann ' + s.z + ' hinauf.'));
  } };
  T.bewegung = { start: { a: 0, k: 3, alt: 0 }, html: function (s) {
    var A = ['Schiebung', 'Spiegelung', 'Drehung', 'Streckung'], M = [[0, 9, 5], [2, 6, 3], [0, 3, 1], [1, 3, 2]];
    if (s.a !== s.alt) { s.alt = s.a; s.k = M[s.a][2]; }
    return chips('a', A, s.a, name) + GZ.bewegung(s.a, s.k) + regler(['Weite', 'Achse', 'Drehen', 'Faktor'][s.a], 'k', s.k, M[s.a][0], M[s.a][1], s.a === 2 ? s.k * 90 + '°' : undefined) +
      satz(['Jeder Punkt wandert gleich weit: <b>' + s.k + '</b> nach rechts und <b>1</b> hinauf.', 'Jeder Punkt und sein Spiegelbild sind <b>gleich weit</b> von der Achse entfernt.', 'Gedreht um <b>' + s.k * 90 + '°</b> um den Punkt, gegen den Uhrzeiger.', s.k === 1 ? 'Faktor 1: Nichts ändert sich.' : 'Alle Längen mal <b>' + s.k + '</b>, die Fläche mal <b>' + s.k * s.k + '</b>. Die Form bleibt ähnlich.'][s.a]);
  } };
  T.boole = { start: { a: 0 }, html: function (s) {
    return chips('a', ['Vereinigung', 'Differenz', 'Durchschnitt'], s.a, name) + GZ.boole(s.a) + satz(['<b>A und B zusammen:</b> Alles wird ein einziges Teil.', '<b>A minus B:</b> B wird aus A herausgeschnitten, wie mit einem Bohrer.', '<b>Nur was in A und in B liegt</b>, bleibt übrig.'][s.a]);
  } };
  T.zentral = { start: { x: 1, y: 2 }, html: function (s) {
    return GZ.zentralriss([-1.2, .4, .75, 2.2][s.x], [-.5, .55, 1.7, 2.3][s.y]) + klein('Wo steht das Auge?') + chips('x', ['links', 'halb links', 'Mitte', 'rechts'], s.x, name) + klein('Wie hoch ist das Auge?') + chips('y', ['Frosch', 'Augenhöhe', 'von oben', 'Vogel'], s.y, name) +
      satz('Alle Kanten nach hinten laufen im <b>Fluchtpunkt F</b> zusammen. ' + (s.y > 1 ? 'Du siehst die <b>Oberseite</b>.' : s.y === 1 ? 'Der Horizont geht durch den Quader: Du siehst <b>weder oben noch unten</b>.' : 'Du siehst die <b>Unterseite</b>.'));
  } };

  /* ---------- Informatik und Robotik ---------- */
  T.gatter = { start: { g: 0, a: 1, b: 0 }, html: function (s) {
    var G = [['UND', function (a, b) { return a && b; }, 'Nur wenn <b>beide</b> 1 sind, kommt 1 heraus.'], ['ODER', function (a, b) { return a || b; }, 'Es reicht, wenn <b>mindestens einer</b> 1 ist.'], ['NICHT', function (a) { return a ? 0 : 1; }, 'Aus 1 wird 0 und aus 0 wird 1. Es gibt nur <b>einen</b> Eingang.'], ['XODER', function (a, b) { return a !== b ? 1 : 0; }, 'Es kommt 1 heraus, wenn <b>genau einer</b> 1 ist.']], g = G[s.g], n = s.g === 2, r = g[1](s.a, s.b), an = function (v) { return v ? 'g-c2 g-w4' : 'g-l g-thin'; };
    var b = '<path class="' + an(s.a) + '" d="M34,' + (n ? 60 : 38) + 'H90"/>' + (n ? '' : '<path class="' + an(s.b) + '" d="M34,82H90"/>') + '<path class="' + an(r) + '" d="M170,60H214"/><rect class="g-s g-l g-w2" x="90" y="20" width="80" height="80" rx="10"/><text class="g-x g-b" x="130" y="66" text-anchor="middle">' + g[0] + '</text>' +
      '<text class="g-x g-b" x="18" y="' + (n ? 66 : 44) + '" text-anchor="middle">' + s.a + '</text>' + (n ? '' : '<text class="g-x g-b" x="18" y="88" text-anchor="middle">' + s.b + '</text>') + '<circle class="' + (r ? 'g-sun' : 'g-w g-l') + '" cx="236" cy="60" r="21"/><text class="g-x g-b" x="236" y="66" text-anchor="middle"' + (r ? ' style="fill:#212529"' : '') + '>' + r + '</text>';
    return chips('g', G, s.g, function (x) { return x[0]; }) + WEG.h.svg(264, 120, b, g[0] + '-Gatter, Ausgang ' + r) + klein('Eingang A') + chips('a', [0, 1], s.a, name) + (n ? '' : klein('Eingang B') + chips('b', [0, 1], s.b, name)) + satz(g[2] + '<br>Ausgang: <b>' + r + '</b>, die Lampe ist <b>' + (r ? 'an' : 'aus') + '</b>.');
  } };
  T.schleife = { start: { n: 4, w: 5 }, html: function (s) {
    var W = [30, 36, 45, 60, 72, 90, 120, 144], w = W[s.w], P = [[0, 0]], a = 0, x = 0, y = 0, i;
    for (i = 0; i < s.n; i++) { x += Math.cos(a) * 10; y -= Math.sin(a) * 10; P.push([x, y]); a += w * Math.PI / 180; }
    var X = P.map(function (p) { return p[0]; }), Y = P.map(function (p) { return p[1]; }), mx = Math.min.apply(0, X), my = Math.min.apply(0, Y), g = Math.max(Math.max.apply(0, X) - mx, Math.max.apply(0, Y) - my, 1), k = 150 / g;
    var q = P.map(function (p) { return ((p[0] - mx) * k + 15 + (150 - (Math.max.apply(0, X) - mx) * k) / 2).toFixed(1) + ',' + ((p[1] - my) * k + 15 + (150 - (Math.max.apply(0, Y) - my) * k) / 2).toFixed(1); });
    var zu = Math.hypot(x, y) < .01, voll = s.n * w;
    return '<div class="wzwei"><pre class="wcode">wiederhole <b>' + s.n + '</b>-mal:\n  gehe 10 vor\n  drehe <b>' + w + '°</b> links</pre>' + WEG.h.svg(180, 180, '<path class="g-c g-w4" d="M' + q.join('L') + '"/><circle class="g-dot2" cx="' + q[0].split(',')[0] + '" cy="' + q[0].split(',')[1] + '" r="5"/>', 'Spur der Schildkröte') + '</div>' +
      regler('Anzahl', 'n', s.n, 1, 12) + klein('Winkel') + chips('w', W, s.w, function (v) { return v + '°'; }) + satz(s.n + ' · ' + w + '° = <b>' + voll + '°</b>. ' + (zu ? voll === 360 ? 'Geschlossen: ein regelmäßiges <b>' + s.n + '-Eck</b>!' : w === 144 ? 'Geschlossen: ein <b>Stern</b>! Die Schildkröte hat sich mehr als einmal ganz gedreht.' : 'Die Figur ist geschlossen und wird mehrmals nachgezogen.' : 'Noch offen. Für ein Vieleck brauchst du zusammen genau 360°.'));
  } };
  T.sensor = { start: { d: 5, g: 2 }, html: function (s) {
    var cm = s.d * 10, gr = s.g * 10, halt = cm < gr, X = 250 - s.d * 20;
    var b = '<path class="g-l g-w2" d="M4,90H290"/><rect class="g-f g-l" x="262" y="24" width="16" height="66"/><path class="g-ray" d="M' + (X + 8) + ',62H260"/><path class="g-l g-thin g-d" d="M' + (258 - s.g * 20) + ',20V90"/><text class="g-x g-m" x="' + (258 - s.g * 20) + '" y="15" text-anchor="middle" style="font-size:18px">Grenze</text>' +
      '<rect class="' + (halt ? 'g-f2' : 'g-s') + ' g-l g-w2" x="' + (X - 46) + '" y="50" width="54" height="28" rx="7"/><circle class="g-w g-l g-w2" cx="' + (X - 34) + '" cy="82" r="8"/><circle class="g-w g-l g-w2" cx="' + (X - 4) + '" cy="82" r="8"/>';
    return WEG.h.svg(296, 96, b, 'Roboter ' + cm + ' Zentimeter vor einer Wand') + regler('Abstand', 'd', s.d, 1, 9, cm) + regler('Grenze', 'g', s.g, 1, 6, gr) +
      '<pre class="wcode">wenn abstand &lt; ' + gr + ':  <b>' + (halt ? '← trifft zu' : '') + '</b>\n  motor aus\nsonst:  <b>' + (halt ? '' : '← trifft zu') + '</b>\n  motor an</pre>' + satz('Der Sensor misst <b>' + cm + ' cm</b>. ' + (halt ? cm + ' ist kleiner als ' + gr + ': Der Roboter <b>bleibt stehen</b>.' : cm + ' ist nicht kleiner als ' + gr + ': Der Roboter <b>fährt weiter</b>.'));
  } };

  /* ---------- Ernährung und Haushalt ---------- */
  T.rezept = { start: { p: 6 }, html: function (s, d) {
    return '<div class="wbreit">' + regler('Personen', 'p', s.p, 1, 12) + '</div>' + '<table class="wrez"><tr><th>Zutat</th><th>für ' + d.p + '</th><th>für ' + s.p + '</th></tr>' + d.w.map(function (z) { return '<tr><td>' + z[0] + '</td><td>' + String(z[1]).replace('.', ',') + ' ' + z[2] + '</td><td><b>' + String(Math.round(z[1] / d.p * s.p * 100) / 100).replace('.', ',') + ' ' + z[2] + '</b></td></tr>'; }).join('') + '</table>' +
      satz('Zuerst durch <b>' + d.p + '</b> teilen (für 1 Person), dann mal <b>' + s.p + '</b>.');
  } };
  T.preis = { start: { a: 0 }, html: function (s, d) {
    var w = d.w[s.a], K = w[1].map(function (x) { return x[1] / x[0] * 1000; }), i = K[0] < K[1] ? 0 : 1;
    return klein(d.l) + chips('a', d.w, s.a, function (x) { return x[0]; }) + '<div class="wprs">' + w[1].map(function (x, k) { return '<div class="' + (k === i ? 'gut' : '') + '"><b>' + x[0] + ' g</b><span>' + komma(x[1]) + ' €</span><small>1 kg kostet ' + komma(K[k]) + ' €</small></div>'; }).join('') + '</div>' + satz('Günstiger ist die Packung mit <b>' + w[1][i][0] + ' g</b>. ' + w[2]);
  } };

  var css = document.createElement('style');
  css.textContent = [
    '#wid .wbau{gap:8px 28px}#wid .wbau svg.g{flex:0 1 auto;width:min(100%,250px);margin:0}',
    '.panel .wcode{font:500 .9rem/1.6 var(--mono,ui-monospace,monospace);margin:8px 0;padding:12px 14px;border-radius:12px;background:var(--surface-2);border:1px solid var(--line);white-space:pre-wrap;color:var(--ink)}.wcode b{color:var(--c)}',
    '#wid .wrez{width:100%;margin-top:14px;border-collapse:collapse}.wrez td,.wrez th{padding:8px 6px;border-bottom:1px solid var(--line);text-align:left}',
    '#wid :is(.wbau,.wbreit) .wreg{grid-template-columns:4.7em 44px 2em 44px}',
    '.wprs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.wprs div{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 6px;border:1.5px solid var(--line);border-radius:14px;text-align:center}.wprs .gut{border-color:var(--ok,#2e8b57);background:color-mix(in oklab,var(--ok,#2e8b57) 14%,var(--surface))}.wprs span{font:700 1.3rem/1.3 var(--display)}.wprs small{color:var(--muted)}'
  ].join('\n');
  document.head.appendChild(css);
})();
