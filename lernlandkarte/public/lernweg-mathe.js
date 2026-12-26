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
  B.runden = { start: { n: 0, r: 1 }, html: function (s, d) {
    var N = d && d.n || [3480, 3500, 3748, 3250], R = d && d.r || [[100, 'Hunderter'], [1000, 'Tausender']], n = N[s.n], r = R[s.r][0], u = Math.floor(n / r) * r, o = u + r, m = u + r / 2, x = 34 + (n - u) / r * 240, auf = n >= m;
    if (n === u) { o = u + r; }
    var b = linie(34, 60, 274, 60) + linie(34, 50, 34, 70) + linie(274, 50, 274, 70) + linie(154, 54, 154, 66) + text(34, 90, fmt(u)) + text(274, 90, fmt(o)) + text(154, 90, fmt(m)) +
      '<circle class="g-f" cx="' + x.toFixed(1) + '" cy="60" r="7"/>' + text(Math.max(34, Math.min(274, x)), 40, fmt(n));
    return klein('Zahl') + chips('n', N, s.n, fmt) + klein('Runden auf') + chips('r', R, s.r, function (v) { return v[1]; }) + svg(308, 100, b, fmt(n) + ' zwischen ' + fmt(u) + ' und ' + fmt(o)) +
      satz(n === u ? fmt(n) + ' ist schon eine runde Zahl. Es ändert sich nichts.' : n === m ? 'Genau in der Mitte wird <b>aufgerundet</b>: ' + fmt(n) + ' ≈ <b>' + fmt(o) + '</b>.' : fmt(n) + ' liegt näher bei <b>' + fmt(auf ? o : u) + '</b>. Also wird ' + (auf ? 'aufgerundet' : 'abgerundet') + '.');
  } };

  /* ---- Volksschule ---- */

  /* Hunderterplatten, Zehnerstangen, Einerwürfel */
  B.hze = { start: { h: 3, z: 4, e: 7 }, html: function (s) {
    var o = '', x = 2, i, n = s.h * 100 + s.z * 10 + s.e;
    for (i = 0; i < s.h; i++) { var px = 2 + (i % 5) * 33, py = 2 + Math.floor(i / 5) * 35; o += rect(px, py, 30, 30, 'g-f g-l'); for (var k = 1; k < 10; k++) o += '<path class="g-l" style="stroke-width:.4" d="M' + (px + k * 3) + ',' + py + 'v30M' + px + ',' + (py + k * 3) + 'h30"/>'; }
    for (i = 0; i < s.z; i++) o += rect(174 + i * 8, 2, 5, 50, 'g-f2 g-l');
    for (i = 0; i < s.e; i++) o += rect(256 + (i % 3) * 14, 2 + Math.floor(i / 3) * 14, 10, 10, 'g-f g-l');
    return svg(300, 70, o, s.h + ' Hunderter, ' + s.z + ' Zehner, ' + s.e + ' Einer') + '<p class="wgross">' + n + '</p>' + regler('Hunderter', 'h', s.h, 0, 9) + regler('Zehner', 'z', s.z, 0, 9) + regler('Einer', 'e', s.e, 0, 9) +
      satz('<b>' + n + '</b> = ' + s.h * 100 + ' + ' + s.z * 10 + ' + ' + s.e + (!s.z && s.h ? '<br>Die <b>0</b> in der Mitte hält den Platz frei.' : ''));
  } };

  /* Zehnerstangen und Einerwürfel (Volksschule, Zahlen bis 100) */
  B.zehner = { start: { z: 3, e: 4 }, html: function (s) {
    var o = '', i;
    for (i = 0; i < s.z; i++) { o += rect(4 + i * 20, 4, 13, 90, 'g-f2 g-l'); for (var k = 1; k < 10; k++) o += linie(4 + i * 20, 4 + k * 9, 17 + i * 20, 4 + k * 9); }
    for (i = 0; i < s.e; i++) o += rect(200 + (i % 3) * 24, 4 + Math.floor(i / 3) * 24, 17, 17, 'g-f g-l');
    return svg(280, 98, o, s.z + ' Zehnerstangen und ' + s.e + ' Einerwürfel') + '<p class="wgross">' + (s.z * 10 + s.e) + '</p>' + regler('Zehner', 'z', s.z, 0, 9) + regler('Einer', 'e', s.e, 0, 9) +
      satz(s.z * 10 + ' + ' + s.e + ' = <b>' + (s.z * 10 + s.e) + '</b>');
  } };

  /* Zwanzigerfeld: zwei Farben, oben 10, unten 10 (1. Schulstufe) */
  B.zwanzig = { start: { a: 8, b: 5 }, html: function (s) {
    var o = '', n = s.a + s.b;
    for (var i = 0; i < 20; i++) o += '<circle class="' + (i < s.a ? 'g-f g-l' : i < n ? 'g-f2 g-l' : 'g-w g-l') + '" cx="' + (15 + (i % 10) * 28 + (i % 10 > 4 ? 8 : 0)) + '" cy="' + (16 + Math.floor(i / 10) * 32) + '" r="11"/>';
    return svg(292, 64, o, s.a + ' und ' + s.b + ' Plättchen') + '<p class="wgross">' + s.a + ' + ' + s.b + ' = ' + n + '</p>' + regler('Erste Farbe', 'a', s.a, 0, 10) + regler('Zweite Farbe', 'b', s.b, 0, 10) +
      satz(s.a < 10 && n > 10 ? 'Oben ist voll: ' + s.a + ' + ' + (10 - s.a) + ' = 10.<br>Unten liegen noch ' + (n - 10) + '. Also <b>' + n + '</b>.' : n === 10 ? 'Genau <b>10</b>! ' + s.a + ' und ' + s.b + ' sind Zehnerfreunde.' : 'Zusammen: <b>' + n + '</b>');
  } };

  /* Am leeren Zahlenstrahl springen: d.w = [[Start, Schritt, Schritt], …] */
  B.sprung = { start: { a: 0, i: 0, alt: 0 }, html: function (s, d) {
    if (s.a !== s.alt) { s.alt = s.a; s.i = 0; }
    var w = d.w[s.a], minus = w[1] < 0, q = [w[0], w[0] + w[1], w[0] + w[1] + w[2]], x = minus ? [276, 106, 32] : [32, 202, 276], o = linie(8, 66, 300, 66);
    if (Math.abs(w[2]) > Math.abs(w[1])) x[1] = minus ? 202 : 106;
    for (var i = 0; i <= s.i; i++) o += linie(x[i], 60, x[i], 72) + text(x[i], 92, q[i], 'g-x g-b');
    for (i = 0; i < s.i; i++) o += '<path class="g-l g-c" style="fill:none;stroke-width:2.5" d="M' + x[i] + ',58Q' + (x[i] + x[i + 1]) / 2 + ',12 ' + x[i + 1] + ',58"/>' + text((x[i] + x[i + 1]) / 2, 24, (w[i + 1] < 0 ? '−' : '+') + Math.abs(w[i + 1]));
    var g = Math.abs(w[1] + w[2]);
    return chips('a', d.w, s.a, function (v) { return v[0] + (v[1] < 0 ? ' − ' : ' + ') + Math.abs(v[1] + v[2]); }) + svg(308, 100, o, 'Zahlenstrahl mit Sprüngen ab ' + w[0]) +
      '<div class="nextrow">' + knopf('i', s.i + 1, s.i ? 'Zweiter Sprung' : 'Erster Sprung', s.i > 1) + knopf('i', 0, 'Von vorne', !s.i) + '</div>' +
      satz(!s.i ? 'Wo beginnst du? Bei <b>' + w[0] + '</b>. Tippe auf „Erster Sprung“.' : s.i === 1 ? 'Du bist bei <b>' + q[1] + '</b>. Es fehlt noch ein Sprung.' : w[0] + (minus ? ' − ' : ' + ') + g + ' = <b>' + q[2] + '</b>');
  } };

  /* Schriftlich rechnen, Stelle für Stelle: d.w = [['+', 456, 278], …] */
  B.schriftlich = { start: { a: 0, i: 0, alt: 0 }, html: function (s, d) {
    if (s.a !== s.alt) { s.alt = s.a; s.i = 0; }
    var w = d.w[s.a], p = w[0] === '+', o = Math.abs(w[1]), u = w[2], N = ['Einer', 'Zehner', 'Hunderter'], z = function (n, k) { return Math.floor(n / Math.pow(10, k)) % 10; };
    var U = [0], E = [], T = [], k;
    for (k = 0; k < 3; k++) {
      var a = z(o, k), b = z(u, k), c = U[k], v = b + c, m = c ? ' (mit Übertrag 1)' : '';
      if (p) { E[k] = (a + v) % 10; U[k + 1] = a + v > 9 ? 1 : 0; T[k] = N[k] + ': ' + a + ' + ' + b + (c ? ' + 1' : '') + ' = ' + (a + v) + '. Schreib <b>' + E[k] + '</b>' + (U[k + 1] ? ', merk dir <b>1</b>.' : '.'); }
      else { var ziel = a < v ? a + 10 : a; E[k] = ziel - v; U[k + 1] = a < v ? 1 : 0; T[k] = N[k] + ': ' + (c ? b + ' + 1 = ' + v + '. ' : '') + v + ' plus wie viel ist ' + ziel + '? <b>' + E[k] + '</b>. Schreib ' + E[k] + (U[k + 1] ? ', merk dir <b>1</b>.' : '.'); }
    }
    function zeile(f, c) { var r = ''; for (k = 2; k >= 0; k--) r += '<td>' + f(k) + '</td>'; return '<tr class="' + (c || '') + '">' + r + '</tr>'; }
    var tab = '<table class="wschr"><tr><th></th><th>H</th><th>Z</th><th>E</th></tr>' + zeile(function (k) { return z(o, k); }).replace('<td>', '<td></td><td>') + zeile(function (k) { return z(u, k); }).replace('<td>', '<td>' + (p ? '+' : '−') + '</td><td>') +
      zeile(function (k) { return k && s.i >= k && U[k] ? '1' : '&nbsp;'; }, 'ueb').replace('<td>', '<td></td><td>') + zeile(function (k) { return s.i > k ? E[k] : '&nbsp;'; }, 'erg').replace('<td>', '<td></td><td>') + '</table>';
    return chips('a', d.w, s.a, function (v) { return v[1] + (v[0] === '+' ? ' + ' : ' − ') + v[2]; }) + tab + '<div class="nextrow">' + knopf('i', s.i + 1, s.i > 2 ? 'Fertig' : N[s.i] + ' rechnen', s.i > 2) + knopf('i', 0, 'Von vorne', !s.i) + '</div>' +
      satz(!s.i ? 'Wir beginnen <b>rechts</b>, bei den Einern.' : T[s.i - 1] + (s.i > 2 ? '<br>Ergebnis: <b>' + (p ? o + u : o - u) + '</b>' : ''));
  } };

  /* Schriftlich multiplizieren und dividieren, Ziffer für Ziffer: d.w = [['·'|':', Zahl, einstellige Zahl], …] */
  B.maldurch = { start: { a: 0, i: 0, alt: 0 }, html: function (s, d) {
    if (s.a !== s.alt) { s.alt = s.a; s.i = 0; }
    var w = d.w[s.a], mal = w[0] === '·', n = String(w[1]), b = w[2], L = [], T = [], i, u = 0, erg = '';
    if (mal) {
      for (i = n.length - 1; i >= 0; i--) {
        var v = n[i] * b + u, q = i ? v % 10 : v;
        T.push(b + ' · ' + n[i] + ' = ' + n[i] * b + (u ? ', plus ' + u + ' gemerkt = ' + v : '') + '. Schreib <b>' + q + '</b>' + (i && v > 9 ? ', merk dir <b>' + Math.floor(v / 10) + '</b>.' : '.'));
        u = Math.floor(v / 10); erg = q + erg; L.push(erg);
      }
    } else {
      var r = 0, k = 0, z = [];
      for (i = 0; i < n.length; i++) {
        r = r * 10 + +n[i]; if (r < b && !erg) { k++; continue; }
        q = Math.floor(r / b); erg += q;
        T.push('Wie oft passt ' + b + ' in ' + r + '? <b>' + q + '-mal</b>. ' + q + ' · ' + b + ' = ' + q * b + ', es bleibt ' + (r - q * b) + '.' + (i < n.length - 1 ? ' Hol die <b>' + n[i + 1] + '</b> herunter.' : ''));
        r -= q * b; z.push(' '.repeat(i + 1 - String(r).length) + r + (i < n.length - 1 ? n[i + 1] : ''));
        L.push([erg, z.slice()]);
      }
    }
    var m = T.length, st = Math.min(s.i, m), kopf = n + ' ' + w[0] + ' ' + b, tafel;
    if (mal) { var W = Math.max(kopf.length, erg.length); tafel = ' '.repeat(W - kopf.length) + kopf + '\n<i></i>' + (st ? ' '.repeat(W - L[st - 1].length) + L[st - 1] : ' '); }
    else tafel = kopf + ' = ' + (st ? L[st - 1][0] : '') + '\n' + (st ? L[st - 1][1].join('\n') : ' ');
    var wert = mal ? w[1] * b : Math.floor(w[1] / b), rest = w[1] % b;
    return chips('a', d.w, s.a, function (v) { return fmt(v[1]) + ' ' + v[0] + ' ' + v[2]; }) + '<pre class="wrech">' + tafel + '</pre><div class="nextrow">' + knopf('i', st + 1, st < m ? 'Nächster Schritt' : 'Fertig', st >= m) + knopf('i', 0, 'Von vorne', !st) + '</div>' +
      satz(!st ? (mal ? 'Beim Malnehmen beginnen wir <b>rechts</b>.' : 'Beim Teilen beginnen wir <b>links</b>.') : T[st - 1] + (st === m ? '<br>Ergebnis: <b>' + fmt(wert) + (!mal && rest ? ' Rest ' + rest : '') + '</b>' + (mal ? '' : '. Probe: ' + fmt(wert) + ' · ' + b + (rest ? ' + ' + rest : '') + ' = ' + fmt(w[1])) : ''));
  } };

  /* Malreihen im Punktefeld, die ersten 5 Reihen in einer anderen Farbe */
  B.malfeld = { start: { r: 6, c: 7 }, html: function (s) {
    var d = 17, o = ''; for (var y = 0; y < s.r; y++) for (var x = 0; x < s.c; x++) o += '<circle class="' + (y < 5 ? 'g-f' : 'g-f2') + ' g-l" cx="' + (10 + x * d) + '" cy="' + (10 + y * d + (y > 4 ? 6 : 0)) + '" r="6"/>';
    return '<div class="wzwei">' + svg(176, s.r * d + 12, o, s.r + ' Reihen mit je ' + s.c + ' Punkten') + '<div>' + regler('Reihen', 'r', s.r, 1, 10) + regler('In einer Reihe', 'c', s.c, 1, 10) + '</div></div><p class="wgross">' + s.r + ' · ' + s.c + ' = ' + s.r * s.c + '</p>' +
      satz(s.r > 5 ? '5 · ' + s.c + ' = ' + 5 * s.c + ' weißt du schon. Dazu kommen ' + (s.r - 5) + ' · ' + s.c + ' = ' + (s.r - 5) * s.c + '. Zusammen: <b>' + s.r * s.c + '</b>.' : 'Umgedreht ist es gleich viel: ' + s.c + ' · ' + s.r + ' = <b>' + s.r * s.c + '</b>.');
  } };

  /* Teilen: Punkte in gleich große Gruppen packen, der Rest bleibt übrig */
  B.teilen = { start: { n: 29, g: 4 }, html: function (s) {
    var q = Math.floor(s.n / s.g), r = s.n % s.g, o = '', d = 13, bw = Math.ceil(s.g / 2) * d + 8, je = Math.max(1, Math.floor(304 / (bw + 5))), i, k;
    for (i = 0; i < q; i++) { var x = 2 + (i % je) * (bw + 5), y = 2 + Math.floor(i / je) * 40; o += '<rect class="g-w g-l" rx="7" x="' + x + '" y="' + y + '" width="' + bw + '" height="34"/>'; for (k = 0; k < s.g; k++) o += '<circle class="g-f" cx="' + (x + 10.5 + Math.floor(k / 2) * d) + '" cy="' + (y + 10.5 + (k % 2) * d) + '" r="4.8"/>'; }
    var yr = Math.ceil(q / je) * 40 + 12; for (k = 0; k < r; k++) o += '<circle class="g-f2 g-l" cx="' + (12 + k * d) + '" cy="' + yr + '" r="4.8"/>'; if (r) o += '<text class="g-x" x="' + (22 + r * d) + '" y="' + (yr + 4) + '">bleibt übrig</text>';
    return regler('Punkte', 'n', s.n, 6, 40) + regler('In jeder Gruppe', 'g', s.g, 2, 8) + svg(308, yr + (r ? 12 : -8), o, s.n + ' Punkte in Gruppen zu ' + s.g) + '<p class="wgross">' + s.n + ' : ' + s.g + ' = ' + q + (r ? ' Rest ' + r : '') + '</p>' +
      satz('Probe: ' + q + ' · ' + s.g + (r ? ' + ' + r : '') + ' = ' + s.n + '. ' + (r ? 'Der Rest ist kleiner als ' + s.g + '.' : 'Es geht sich genau aus.'));
  } };

  /* Einen Geldbetrag mit Münzen und Scheinen legen: d.z = Beträge in Cent */
  B.geld = { start: { z: 0, c: 0, alt: 0 }, html: function (s, d) {
    if (s.z !== s.alt) { s.alt = s.z; s.c = 0; }
    function eu(c) { return Math.floor(c / 100) + ' € ' + (c % 100 ? c % 100 + ' c' : ''); }
    var ziel = d.z[s.z], fehlt = ziel - s.c;
    return klein('Lege diesen Betrag:') + chips('z', d.z, s.z, eu) + '<p class="wgross">' + eu(s.c) + '</p><div class="wchips">' + [500, 200, 100, 50, 20, 10, 5].map(function (m) { return '<button type="button" data-w="wid" data-k="c" data-v="' + (s.c + m) + '"' + (m > fehlt ? ' disabled' : '') + '>' + (m < 100 ? m + ' c' : m / 100 + ' €') + '</button>'; }).join('') + '</div><div class="nextrow">' + knopf('c', 0, 'Von vorne', !s.c) + '</div>' +
      satz(!s.c ? 'Tippe auf Münzen und Scheine. Beginne mit den großen.' : fehlt ? 'Es fehlen noch <b>' + eu(fehlt) + '</b>.' : 'Geschafft! ' + eu(ziel) + ' sind <b>' + ziel + ' Cent</b>.');
  } };

  /* Uhr auf Deutsch: 5-Minuten-Schritte, mit Tageszeit */
  B.uhrzeit = { start: { h: 7, m: 3 }, html: function (s, d) {
    if (d.halb && s.m % 6) s.m = 0;
    if (s.m > 11) { s.m = 0; s.h++; } if (s.m < 0) { s.m = 11; s.h--; } s.h = (s.h + 24) % 24;
    var W = ['zwölf', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf'], m = s.m * 5, h = s.h % 12, a = W[h], n = W[(h + 1) % 12];
    var t = !m ? (h === 1 ? 'ein' : a) + ' Uhr' : { 5: 'fünf nach ' + a, 10: 'zehn nach ' + a, 15: 'viertel ' + n, 20: 'zwanzig nach ' + a, 25: 'fünf vor halb ' + n, 30: 'halb ' + n, 35: 'fünf nach halb ' + n, 40: 'zwanzig vor ' + n, 45: 'dreiviertel ' + n, 50: 'zehn vor ' + n, 55: 'fünf vor ' + n }[m];
    function zeiger(g, l, k) { g = g * Math.PI / 180; return '<path class="' + k + '" d="M70,70L' + (70 + Math.sin(g) * l).toFixed(1) + ',' + (70 - Math.cos(g) * l).toFixed(1) + '"/>'; }
    var b = '<circle class="g-w g-l" cx="70" cy="70" r="64"/>'; for (var i = 1; i <= 12; i++) b += text((70 + Math.sin(i * Math.PI / 6) * 51).toFixed(1), (75 - Math.cos(i * Math.PI / 6) * 51).toFixed(1), i);
    b += zeiger(h * 30 + m / 2, 28, 'g-l wzgr') + zeiger(m * 6, 41, 'g-c wzgr') + '<circle class="g-dot" cx="70" cy="70" r="4"/>';
    var dig = s.h + ':' + (m < 10 ? '0' : '') + m;
    return svg(140, 140, b, 'Uhr zeigt ' + dig) + '<p class="wgross">' + dig + ' Uhr</p>' + regler('Stunde', 'h', s.h, -1, 24) + (d.halb ? '<div class="nextrow">' + knopf('m', 0, 'volle Stunde', !m) + knopf('m', 6, 'halbe Stunde', !!m) + '</div>' : regler('Minuten', 'm', s.m, -1, 12, (m < 10 ? '0' : '') + m)) +
      satz('Man sagt: <b>' + t + '</b>.' + (m === 15 ? ' Oder: Viertel nach ' + a + '.' : m === 45 ? ' Oder: Viertel vor ' + n + '.' : '') + (d.halb ? '<br>Der kleine Zeiger zeigt die Stunde.' : '<br>Der lange Zeiger zeigt die Minuten, der kurze die Stunden.'));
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
  B.rechteckbau = { start: { a: 6, b: 3 }, html: function (s, p) {
    var d = 24, b = ''; for (var y = 0; y < s.b; y++) for (var x = 0; x < s.a; x++) b += rect(4 + x * d, 4 + y * d, d, d, 'g-fl');
    b += '<rect class="g-c2l" x="4" y="4" width="' + s.a * d + '" height="' + s.b * d + '"/>';
    return '<div class="wzwei">' + svg(224, 152, b, 'Rechteck ' + s.a + ' mal ' + s.b) + '<div>' + regler('Länge a', 'a', s.a, 1, 9) + regler('Breite b', 'b', s.b, 1, 6) + '</div></div>' +
      satz(p && p.nurUmfang ? 'Einmal rundherum: ' + s.a + ' + ' + s.b + ' + ' + s.a + ' + ' + s.b + ' = <b>' + 2 * (s.a + s.b) + ' cm</b>' + (s.a === s.b ? '<br>Alle Seiten sind gleich lang: Es ist ein <b>Quadrat</b>.' : '') : '<b>Umfang</b> (außen herum): 2 · ' + s.a + ' + 2 · ' + s.b + ' = <b>' + 2 * (s.a + s.b) + ' cm</b><br><b>Fläche</b> (Kästchen innen): ' + s.a + ' · ' + s.b + ' = <b>' + s.a * s.b + ' cm²</b>');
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

  /* ===== ab der 6. Schulstufe ===== */
  function bh(z, n) { return WEG.h.bruch(z, n); }
  function ggt(a, b) { while (b) { var r = a % b; a = b; b = r; } return a; }

  /* Zwei Einmaleins-Reihen springen über den Zahlenstrahl: Wo treffen sie sich? */
  B.spruenge = { start: { p: 0 }, html: function (s) {
    var P = [[4, 6], [6, 8], [3, 7], [10, 15], [5, 10]], a = P[s.p][0], b = P[s.p][1], k = a * b / ggt(a, b), E = 2 * k, f = 284 / E, o = linie(8, 62, 292, 62), v;
    function bogen(z, oben, c) { for (v = 0; v < E; v += z) { var r = z * f / 2, h = Math.min(44, r * 1.3); o += '<path class="' + c + '" style="fill:none;stroke-width:2.5" d="M' + (8 + v * f).toFixed(1) + ',62q' + r.toFixed(1) + ',' + (oben ? -h : h) + ' ' + (2 * r).toFixed(1) + ',0"/>'; } }
    bogen(a, 1, 'g-l g-c'); bogen(b, 0, 'g-l g-c2');
    [k, 2 * k].forEach(function (z) { o += '<circle class="g-f g-l" cx="' + (8 + z * f).toFixed(1) + '" cy="62" r="7"/>' + text(Math.min(280, 8 + z * f), 124, z, 'g-x g-b'); }); o += text(10, 124, 0);
    function reihe(z) { var r = []; for (v = z; v <= E; v += z) r.push(v % k ? v : '<b>' + v + '</b>'); return r.join(', '); }
    return chips('p', P, s.p, function (q) { return q[0] + ' und ' + q[1]; }) + svg(300, 130, o, 'Sprünge von ' + a + ' und ' + b) +
      satz(a + 'er-Reihe: ' + reihe(a) + '<br>' + b + 'er-Reihe: ' + reihe(b) + '<br>Zum ersten Mal gemeinsam: <b>kgV = ' + k + '</b>');
  } };

  /* Brüche addieren: zuerst gleich große Teile machen */
  B.bruchplus = { start: { p: 0, g: 0 }, html: function (s) {
    var P = [[1, 2, 1, 3], [1, 4, 1, 6], [2, 5, 1, 2], [3, 8, 1, 4]], p = P[s.p], N = p[1] * p[3] / ggt(p[1], p[3]), A = p[0] * N / p[1], C = p[2] * N / p[3], o = '';
    function balken(y, z, n, c, ab) { for (var i = 0; i < n; i++) o += rect((4 + i * 292 / n).toFixed(1), y, (292 / n).toFixed(1), 30, (i >= (ab || 0) && i < z ? c : 'g-w') + ' g-l'); }
    if (s.g) { balken(4, A, N, 'g-f'); balken(44, C, N, 'g-f2'); balken(96, A, N, 'g-f'); for (var i = A; i < A + C; i++) o += rect((4 + i * 292 / N).toFixed(1), 96, (292 / N).toFixed(1), 30, 'g-f2 g-l'); }
    else { balken(4, p[0], p[1], 'g-f'); balken(44, p[2], p[3], 'g-f2'); }
    return chips('p', P, s.p, function (q) { return bh(q[0], q[1]) + ' + ' + bh(q[2], q[3]); }) + svg(300, s.g ? 130 : 80, o, 'Bruchbalken') + '<div class="wchips wmitte">' + knopf('g', s.g ? 0 : 1, s.g ? 'Zurück' : 'Gleich große Teile machen') + '</div>' +
      satz(s.g ? bh(p[0], p[1]) + ' = ' + bh(A, N) + ' und ' + bh(p[2], p[3]) + ' = ' + bh(C, N) + '<br>Zusammen: ' + bh(A, N) + ' + ' + bh(C, N) + ' = <b>' + bh(A + C, N) + '</b>' : 'Die Teile sind verschieden groß. So kannst du sie noch nicht zusammenzählen.');
  } };

  /* Bruch mal Bruch als Fläche */
  B.bruchmal = { start: { a: 0, b: 0 }, html: function (s) {
    var X = [[1, 2], [2, 3], [3, 4]], Y = [[1, 3], [2, 5], [3, 4]], a = X[s.a], b = Y[s.b], W = 168 / a[1], H = 168 / b[1], o = '';
    for (var y = 0; y < b[1]; y++) for (var x = 0; x < a[1]; x++) o += '<rect class="' + (x < a[0] && y < b[0] ? 'g-f' : x < a[0] || y < b[0] ? 'g-fl' : 'g-w') + '" x="' + (4 + x * W).toFixed(1) + '" y="' + (4 + y * H).toFixed(1) + '" width="' + W.toFixed(1) + '" height="' + H.toFixed(1) + '" style="stroke:var(--ink);stroke-width:1.5"/>';
    var z = a[0] * b[0], n = a[1] * b[1], g = ggt(z, n), t = function (q) { return bh(q[0], q[1]); };
    return '<div class="wzwei">' + svg(176, 176, o, 'Quadrat, geteilt in ' + n + ' Felder') + '<div>' + klein('so breit') + chips('a', X, s.a, t) + klein('so hoch') + chips('b', Y, s.b, t) + '</div></div>' +
      satz(z + ' von ' + n + ' Feldern sind kräftig gefärbt: ' + t(a) + ' · ' + t(b) + ' = <b>' + bh(z, n) + '</b>' + (g > 1 ? ' = <b>' + bh(z / g, n / g) + '</b>' : ''));
  } };

  /* Bruch durch Bruch: Wie oft passt es hinein? */
  B.bruchdurch = { start: { p: 0 }, html: function (s) {
    var P = [[3, 4, 1, 4], [1, 2, 1, 8], [3, 4, 1, 8], [2, 3, 1, 6]], p = P[s.p], N = p[3], n = p[0] * N / p[1], o = '', w = 292 / N;
    for (var i = 0; i < N; i++) o += rect((4 + i * w).toFixed(1), 4, w.toFixed(1), 40, (i < n ? 'g-f' : 'g-w') + ' g-l') + (i < n ? text((4 + (i + 0.5) * w).toFixed(1), 66, i + 1, 'g-x g-b') : '');
    return chips('p', P, s.p, function (q) { return bh(q[0], q[1]) + ' : ' + bh(q[2], q[3]); }) + svg(300, 74, o, 'Ein Ganzes in ' + N + ' Teilen') +
      satz('In ' + bh(p[0], p[1]) + ' passt ' + bh(p[2], p[3]) + ' genau <b>' + n + '-mal</b> hinein.<br>Mit dem Kehrwert: ' + bh(p[0], p[1]) + ' · ' + bh(p[3], p[2]) + ' = ' + bh(p[0] * p[3], p[1] * p[2]) + ' = <b>' + n + '</b>');
  } };

  /* Prozentstreifen */
  B.prozent = { start: { g: 0, p: 6 }, html: function (s) {
    var G = [[80, '€'], [200, '€'], [60, 'kg'], [40, 'Kinder']], q = G[s.g], p = s.p * 5, o = '', i;
    for (i = 0; i < 10; i++) o += rect(4 + i * 29.2, 30, 29.2, 36, 'g-w g-l');
    o += '<rect class="g-f" style="opacity:.75" x="4" y="30" width="' + (p * 2.92).toFixed(1) + '" height="36"/>' + text(Math.max(20, Math.min(276, 4 + p * 2.92)), 20, p + ' %', 'g-x g-b') + text(12, 86, 0) + text(150, 86, de(q[0] / 2)) + text(284, 86, q[0]);
    return klein('Das Ganze (100 %)') + chips('g', G, s.g, function (v) { return v[0] + ' ' + v[1]; }) + regler('Anteil', 'p', s.p, 0, 20, p + '%') + svg(300, 92, o, p + ' Prozent von ' + q[0]) +
      satz('Ein Kästchen ist 10 % = ' + de(q[0] / 10) + ' ' + q[1] + '.<br><b>' + p + ' % von ' + q[0] + ' ' + q[1] + ' = ' + de(q[0] * p / 100) + ' ' + q[1] + '</b>');
  } };

  /* Rechnen am Zahlenstrahl mit negativen Zahlen */
  B.strahl = { start: { a: -3, d: 5 }, html: function (s) {
    var X = function (v) { return 150 + v * 13.6; }, z = s.a + s.d, o = linie(6, 60, 294, 60), i, m = function (v) { return v < 0 ? '−' + -v : v; };
    for (i = -10; i <= 10; i++) { o += linie(X(i), i % 5 ? 56 : 52, X(i), i % 5 ? 64 : 68, i ? 'g-l g-thin' : 'g-l'); if (i % 5 === 0) o += text(X(i), 86, m(i)); }
    if (s.d) { var r = Math.abs(s.d) * 13.6 / 2, h = Math.min(38, 8 + r * 0.8), e = s.d > 0 ? 1 : -1; o += '<path class="g-l g-c" style="fill:none;stroke-width:3" d="M' + X(s.a) + ',54Q' + X((s.a + z) / 2) + ',' + (54 - 2 * h + 8) + ' ' + X(z) + ',50"/><path class="g-f" d="M' + X(z) + ',54l' + (-9 * e) + ',-5l' + (4 * e) + ',-7z"/>'; }
    o += '<circle class="g-w g-l" cx="' + X(s.a) + '" cy="60" r="6"/><circle class="g-f g-l" cx="' + X(z) + '" cy="60" r="6"/>';
    return regler('Start', 'a', s.a, -5, 5, m(s.a)) + regler('Änderung', 'd', s.d, -5, 5, s.d > 0 ? '+' + s.d : m(s.d)) + svg(300, 92, o, 'Zahlenstrahl von −10 bis 10') +
      '<p class="wgross">' + m(s.a) + (s.d < 0 ? ' − ' : ' + ') + Math.abs(s.d) + ' = ' + m(z) + '</p>' + satz(s.d === 0 ? 'Keine Änderung.' : Math.abs(s.d) + (Math.abs(s.d) === 1 ? ' Schritt' : ' Schritte') + ' nach <b>' + (s.d > 0 ? 'rechts</b>, es wird mehr.' : 'links</b>, es wird weniger.'));
  } };

  /* Winkelsumme im Dreieck */
  B.dreieck = { start: { a: 4, b: 3 }, html: function (s) {
    var A = s.a * 15, C = s.b * 15, g = 180 - A - C, r = Math.PI / 180, L = 230, x = L * Math.tan(C * r) / (Math.tan(A * r) + Math.tan(C * r));
    if (A === 90) x = 0; else if (C === 90) x = L; var h = A === 90 ? L * Math.tan(C * r) : C === 90 ? L * Math.tan(A * r) : x * Math.tan(A * r);
    var f = Math.min(1, 150 / h, 210 / Math.max(L, x, L - x)), x0 = Math.max(20, 20 - Math.min(0, x) * f), Y = 172, art = Math.max(A, C, g);
    var P = [[x0, Y], [x0 + L * f, Y], [x0 + x * f, Y - h * f]], mx = (P[0][0] + P[1][0] + P[2][0]) / 3, my = (P[0][1] + P[1][1] + P[2][1]) / 3;
    return '<div class="wzwei">' + svg(260, 196, '<path class="g-fl" style="stroke:var(--ink);stroke-width:2.5;stroke-linejoin:round" d="M' + P.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join('L') + 'Z"/>' + text(P[0][0], 192, 'α') + text(P[1][0], 192, 'β') + text(P[2][0].toFixed(1), (P[2][1] - 6).toFixed(1), 'γ'), 'Dreieck mit den Winkeln ' + A + ', ' + C + ' und ' + g + ' Grad') +
      '<div>' + regler('α', 'a', s.a, 2, Math.min(8, 10 - s.b), A + '°') + regler('β', 'b', s.b, 2, Math.min(8, 10 - s.a), C + '°') + '</div></div>' +
      satz(A + '° + ' + C + '° + <b>' + g + '°</b> = 180°<br>Der größte Winkel hat ' + art + '°: Das Dreieck ist <b>' + (art < 90 ? 'spitzwinklig' : art === 90 ? 'rechtwinklig' : 'stumpfwinklig') + '</b>.');
  } };

  /* Dreieck = halbes Rechteck; Spitze verschieben ändert die Fläche nicht */
  B.halb = { start: { g: 6, h: 4, s: 2 }, html: function (s) {
    var d = 24, o = '', x, y, H = s.h * d, G = s.g * d, S = Math.min(s.s, s.g) * d;
    for (y = 0; y < s.h; y++) for (x = 0; x < s.g; x++) o += rect(4 + x * d, 4 + y * d, d, d, 'g-w" style="stroke:var(--line)');
    o += '<path class="g-f" style="opacity:.75" d="M4,' + (4 + H) + 'h' + G + 'L' + (4 + S) + ',4Z"/><rect class="g-c2l" x="4" y="4" width="' + G + '" height="' + H + '"/><path class="g-weg" style="stroke:var(--ink)" d="M' + (4 + S) + ',4V' + (4 + H) + '"/>';
    return '<div class="wzwei">' + svg(224, 152, o, 'Dreieck im Rechteck') + '<div>' + regler('Grundlinie', 'g', s.g, 2, 9) + regler('Höhe', 'h', s.h, 1, 6) + regler('Spitze', 's', Math.min(s.s, s.g), 0, s.g) + '</div></div>' +
      satz('Rechteck: ' + s.g + ' · ' + s.h + ' = ' + s.g * s.h + ' cm²<br>Dreieck, die Hälfte davon: <b>A = ' + de(s.g * s.h / 2) + ' cm²</b>');
  } };

  var css = document.createElement('style');
  css.textContent = [
    '#wid .wrech{display:table;margin:10px auto;padding:10px 16px;background:none;border:0;color:var(--ink);font:700 1.4rem/1.35 ui-monospace,Menlo,Consolas,monospace;white-space:pre;overflow:visible}#wid .wrech i{display:block;border-top:2.5px solid var(--ink)}',
    '#wid .wschr{width:auto;margin:10px auto;border-collapse:collapse;font:700 1.5rem/1.25 var(--display);font-variant-numeric:tabular-nums}#wid .wschr td,#wid .wschr th{width:44px;padding:4px 0;text-align:center;border:0;background:none;color:var(--ink)}#wid .wschr th{font-size:.85rem;color:var(--muted)}#wid .wschr .ueb td{font-size:.95rem;color:var(--muted);padding:0}#wid .wschr .erg td{border-top:2.5px solid var(--ink)}',
    '.wstell{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:8px}.wstell button{all:unset;box-sizing:border-box;cursor:pointer;min-width:0;min-height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1.5px solid var(--line);border-radius:10px;background:var(--surface)}',
    '.wstell small,.wkom small{font-size:.78rem;color:var(--muted)}.wstell b,.wkom b{font:700 1.4rem/1.2 var(--display)}.wstell button[aria-pressed=true]{border-color:var(--c);background:color-mix(in oklab,var(--c) 22%,var(--surface));box-shadow:0 0 0 1px var(--c)}.wstell button:focus-visible{outline:3px solid var(--c);outline-offset:2px}',
    '.wkom{display:grid;grid-template-columns:repeat(8,1fr);margin-top:14px;border:1px solid var(--line);border-radius:10px;overflow:hidden}.wkom span{display:flex;flex-direction:column;align-items:center;padding:6px 0;min-width:0}.wkom b{min-height:1.2em}.wkom .an{background:color-mix(in oklab,var(--c) 22%,var(--surface))}.wkom .kom{border-left:3px solid var(--ink)}',
    '.wpaar{display:flex;justify-content:center;gap:20px}.wpaar>div{flex:0 1 132px;min-width:0}.panel .wpaar .wgross{line-height:1.6}',
    '.g-fl{fill:color-mix(in oklab,var(--c) 28%,var(--surface));stroke:var(--surface);stroke-width:1.5}.g-c2l{fill:none;stroke:var(--ink);stroke-width:3}.g-git{stroke:var(--line);stroke-width:1}.g-weg{fill:none;stroke:var(--c);stroke-width:3;stroke-dasharray:5 4}',
    '#wid .wreg{grid-template-columns:minmax(0,5.6em) 44px 2.4em 44px}#wid .nextrow{justify-content:center}'
  ].join('\n');
  document.head.appendChild(css);
})();
