/* Lernlandkarte – weitere Grafiken für Biologie, Geometrie, Physik, Geografie und Chemie.
   Einbinden im Lernstoff wie alle Grafiken: <div class="fig" data-g="NAME" data-a='{…}'>Bildunterschrift</div>
   Wird nach lerngrafik.js geladen und ergänzt window.LG. Farben über die Klassen aus lernkit.js (g-l, g-c, g-f …). */
(function () {
  'use strict';
  var LG = window.LG; if (!LG) return;
  var f1 = function (v) { return Math.round(v * 10) / 10; };
  function at(o) { var s = ''; for (var k in o) if (o[k] !== undefined && o[k] !== null) s += ' ' + k + '="' + (typeof o[k] === 'number' ? f1(o[k]) : o[k]) + '"'; return s; }
  function L(x1, y1, x2, y2, c, st) { return '<line class="' + (c || 'g-l') + '"' + at({ x1: x1, y1: y1, x2: x2, y2: y2, style: st }) + '/>'; }
  function R(x, y, w, h, c, rx, st) { return '<rect class="' + (c || 'g-l') + '"' + at({ x: x, y: y, width: w, height: h, rx: rx, style: st }) + '/>'; }
  function C(x, y, r, c, st) { return '<circle class="' + (c || 'g-l') + '"' + at({ cx: x, cy: y, r: r, style: st }) + '/>'; }
  function E(x, y, rx, ry, c, st) { return '<ellipse class="' + (c || 'g-l') + '"' + at({ cx: x, cy: y, rx: rx, ry: ry, style: st }) + '/>'; }
  function P(d, c, st) { return '<path class="' + (c || 'g-l') + '" d="' + d + '"' + (st ? ' style="' + st + '"' : '') + '/>'; }
  function T(x, y, s, c, a, st) { return '<text class="' + (c || 'g-x') + '"' + at({ x: x, y: y, 'text-anchor': a || 'middle', style: st }) + '>' + s + '</text>'; }
  function EM(x, y, e, size) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="middle" style="font-size:' + (size || 28) + 'px">' + e + '</text>'; }
  function head(x2, y2, ang, c) {
    var a1 = ang + Math.PI * 0.84, a2 = ang - Math.PI * 0.84, s = 8;
    return P('M' + f1(x2 + Math.cos(a1) * s) + ' ' + f1(y2 + Math.sin(a1) * s) + 'L' + f1(x2) + ' ' + f1(y2) + 'L' + f1(x2 + Math.cos(a2) * s) + ' ' + f1(y2 + Math.sin(a2) * s), c || 'g-l');
  }
  function A(x1, y1, x2, y2, c) { return L(x1, y1, x2, y2, c) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), c); }
  function svg(w, h, body, label) { return '<svg class="g" viewBox="0 0 ' + w + ' ' + h + '" role="img"' + (label ? ' aria-label="' + label + '"' : '') + ' style="max-width:' + w + 'px">' + body + '</svg>'; }
  function lab(x1, y1, x2, y2, t, anc) {   // Beschriftung mit Linie zu einem Punkt
    return L(x1, y1, x2, y2, 'g-thin g-l') + C(x2, y2, 2.2, 'g-ink') + T(x1 + (anc === 'end' ? -4 : 4), y1 + 4, t, 'g-x g-b g-s13', anc);
  }
  var GRUEN = 'fill:#69DB7C;stroke:#2B8A3E;stroke-width:1.5', BLATT = 'fill:#8CE99A;stroke:#2B8A3E;stroke-width:1.5', BRAUN = 'fill:#C0A080;stroke:#7C5A3A;stroke-width:1.5';
  var ROT = '#E03131', BLAU = '#1C7ED6';

  /* =================== BIOLOGIE =================== */

  /* Blütenpflanze mit Wurzel, Stängel, Blatt, Blüte */
  LG.pflanze = function () {
    var s = '';
    s += R(0, 236, 560, 64, 'g-l', 0, 'fill:color-mix(in oklab,#A0785A 30%,var(--surface));stroke:none');
    s += L(0, 236, 560, 236, 'g-l', 'stroke:#7C5A3A');
    // Wurzeln
    s += P('M280 236 q-6 22 -30 40 M280 236 q4 26 -4 52 M280 236 q10 18 34 36 M262 256 q-14 4 -26 0 M296 258 q12 6 24 2', 'g-l', 'stroke:#7C5A3A;stroke-width:2.5');
    // Stängel
    s += P('M280 236 C 276 180 286 140 280 92', 'g-l', 'stroke:#2B8A3E;stroke-width:5;fill:none');
    // Blätter
    s += P('M279 190 q-50 -26 -78 -8 q36 26 78 8z', 'g-l', BLATT) + P('M279 190 l-62 -10', 'g-l', 'stroke:#2B8A3E');
    s += P('M282 152 q48 -30 78 -12 q-34 28 -78 12z', 'g-l', BLATT) + P('M282 152 l64 -10', 'g-l', 'stroke:#2B8A3E');
    // Blüte
    for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3; s += E(280 + Math.cos(a) * 20, 70 + Math.sin(a) * 20, 18, 11, 'g-l', 'fill:#FFA8C5;stroke:#C2255C;stroke-width:1.5', '').replace('/>', ' transform="rotate(' + f1(a * 180 / Math.PI) + ' ' + f1(280 + Math.cos(a) * 20) + ' ' + f1(70 + Math.sin(a) * 20) + ')"/>'); }
    s += C(280, 70, 11, 'g-l', 'fill:#FCC419;stroke:#E67700;stroke-width:1.5');
    s += lab(420, 50, 302, 64, 'Blüte', 'start') + lab(420, 132, 352, 142, 'Laubblatt', 'start') + lab(140, 120, 281, 118, 'Stängel', 'end');
    s += lab(140, 270, 256, 268, 'Wurzel', 'end') + T(500, 228, 'Boden', 'g-x g-m g-s12');
    return svg(560, 300, s, 'Aufbau einer Blütenpflanze');
  };

  /* Blüte im Längsschnitt */
  LG.bluete = function () {
    var s = '', cx = 230;
    s += P('M' + cx + ' 280 V200', 'g-l', 'stroke:#2B8A3E;stroke-width:6');
    s += P('M' + (cx - 10) + ' 206 q-46 -6 -56 -40 q40 4 56 30z M' + (cx + 10) + ' 206 q46 -6 56 -40 q-40 4 -56 30z', 'g-l', 'fill:#69DB7C;stroke:#2B8A3E;stroke-width:1.5');
    s += P('M' + (cx - 14) + ' 196 C ' + (cx - 120) + ' 170 ' + (cx - 130) + ' 70 ' + (cx - 80) + ' 50 C ' + (cx - 60) + ' 110 ' + (cx - 30) + ' 160 ' + (cx - 14) + ' 196z', 'g-l', 'fill:#FFA8C5;stroke:#C2255C;stroke-width:1.5');
    s += P('M' + (cx + 14) + ' 196 C ' + (cx + 120) + ' 170 ' + (cx + 130) + ' 70 ' + (cx + 80) + ' 50 C ' + (cx + 60) + ' 110 ' + (cx + 30) + ' 160 ' + (cx + 14) + ' 196z', 'g-l', 'fill:#FFA8C5;stroke:#C2255C;stroke-width:1.5');
    // Stempel: Fruchtknoten, Griffel, Narbe
    s += E(cx, 178, 16, 20, 'g-l', 'fill:#8CE99A;stroke:#2B8A3E;stroke-width:1.5') + C(cx - 5, 178, 3.5, 'g-l', 'fill:#fff;stroke:#2B8A3E') + C(cx + 5, 172, 3.5, 'g-l', 'fill:#fff;stroke:#2B8A3E');
    s += L(cx, 158, cx, 82, 'g-l', 'stroke:#2B8A3E;stroke-width:4') + E(cx, 78, 10, 6, 'g-l', 'fill:#94D82D;stroke:#2B8A3E');
    // Staubblätter
    [-1, 1].forEach(function (d) { s += P('M' + (cx + d * 10) + ' 190 Q ' + (cx + d * 34) + ' 140 ' + (cx + d * 40) + ' 104', 'g-l', 'stroke:#E67700;stroke-width:2.5;fill:none') + E(cx + d * 40, 98, 6, 10, 'g-l', 'fill:#FCC419;stroke:#E67700'); });
    s += lab(420, 70, cx + 10, 78, 'Narbe', 'start') + lab(420, 120, cx + 2, 120, 'Griffel', 'start') + lab(420, 178, cx + 16, 180, 'Fruchtknoten', 'start');
    s += lab(420, 30, cx + 46, 96, 'Staubbeutel (Pollen)', 'start') + lab(96, 92, cx - 100, 100, 'Kronblatt', 'end');
    s += lab(96, 226, cx - 50, 188, 'Kelchblatt', 'end');
    s += T(cx, 300, 'Stempel = Narbe + Griffel + Fruchtknoten (weiblich) · Staubblätter (männlich)', 'g-x g-m g-s12');
    return svg(560, 310, s, 'Blüte im Längsschnitt');
  };

  /* Fotosynthese */
  LG.fotosynthese = function () {
    var s = '';
    s += C(60, 54, 24, 'g-sun');
    for (var k = 0; k < 8; k++) { var an = k * Math.PI / 4; s += L(60 + Math.cos(an) * 30, 54 + Math.sin(an) * 30, 60 + Math.cos(an) * 38, 54 + Math.sin(an) * 38, 'g-sunr'); }
    s += P('M150 170 C 200 80 360 70 420 130 C 360 210 210 230 150 170z', 'g-l', BLATT) + P('M150 170 C 240 150 330 140 420 130', 'g-l', 'stroke:#2B8A3E;stroke-width:2;fill:none');
    s += A(92, 80, 190, 128, 'g-c2 g-w3') + T(118, 124, 'Licht', 'g-x g-b g-xc2', 'end');
    s += A(110, 230, 196, 186, 'g-c g-w2') + T(104, 246, 'Wasser (aus der Wurzel)', 'g-x g-b g-s13', 'start');
    s += A(500, 60, 396, 110, 'g-c g-w2') + T(498, 46, 'Kohlenstoffdioxid', 'g-x g-b g-s13', 'end');
    s += A(400, 160, 496, 206, 'g-c2 g-w2') + T(500, 228, 'Sauerstoff', 'g-x g-b g-s13', 'end');
    s += T(300, 182, 'Traubenzucker', 'g-x g-b', 'middle', 'fill:#2B8A3E');
    s += T(280, 286, 'Kohlenstoffdioxid + Wasser  →  Traubenzucker + Sauerstoff   (mit Licht und Blattgrün)', 'g-x g-b g-s13');
    return svg(560, 300, s, 'Fotosynthese');
  };

  /* Nahrungskette: {k:[["🌱","Gras"],["🐰","Hase"],["🦊","Fuchs"]]} */
  LG.nahrungskette = function (a) {
    var k = a.k || [['🌱', 'Gras', 'Erzeuger'], ['🐰', 'Hase', 'Pflanzenfresser'], ['🦊', 'Fuchs', 'Fleischfresser']], n = k.length, w = 150, s = '';
    k.forEach(function (e, i) {
      var x = 70 + i * w;
      s += C(x, 60, 40, 'g-s g-c') + EM(x, 73, e[0], 38) + T(x, 124, e[1], 'g-x g-b') + (e[2] ? T(x, 142, e[2], 'g-x g-m g-s12') : '');
      if (i < n - 1) s += A(x + 46, 60, x + w - 46, 60, 'g-c g-w2');
    });
    s += T((n - 1) * w / 2 + 70, 168, 'Der Pfeil zeigt: „wird gefressen von“ – so wandert die Energie weiter.', 'g-x g-m g-s12');
    return svg((n - 1) * w + 140, 178, s, 'Nahrungskette');
  };

  /* Stockwerke des Waldes */
  LG.wald = function () {
    var s = '', st = [['Baumschicht', 'über 5 m · Buche, Fichte, Eiche', 20, 96], ['Strauchschicht', 'bis 5 m · Hasel, Holunder', 116, 60], ['Krautschicht', 'bis 1 m · Farne, Gräser, Blumen', 176, 40], ['Moosschicht', 'Moose, Pilze', 216, 22], ['Wurzelschicht', 'Wurzeln, Regenwürmer', 238, 34]];
    st.forEach(function (r, i) {
      s += R(0, r[2], 340, r[3], 'g-l', 0, 'stroke:none;fill:color-mix(in oklab,' + (i < 4 ? '#2B8A3E' : '#7C5A3A') + ' ' + (30 - i * 5) + '%,var(--surface))');
      var ly = 30 + i * 58;
      s += L(340, r[2] + r[3] / 2, 366, ly - 4, 'g-thin g-l') + C(340, r[2] + r[3] / 2, 2.2, 'g-ink') + T(372, ly, r[0], 'g-x g-b', 'start') + T(372, ly + 16, r[1], 'g-x g-m g-s12', 'start');
    });
    // Baum, Strauch, Kraut, Moos
    s += R(96, 70, 14, 168, 'g-l', 2, BRAUN) + C(103, 56, 44, 'g-l', GRUEN) + C(70, 76, 26, 'g-l', GRUEN) + C(138, 74, 28, 'g-l', GRUEN);
    s += R(236, 0, 12, 238, 'g-l', 2, BRAUN) + P('M242 10 L196 110 H288Z M242 50 L188 170 H296Z', 'g-l', 'fill:#2F9E44;stroke:#1B5E20;stroke-width:1.5');
    s += C(180, 156, 26, 'g-l', BLATT) + C(206, 166, 20, 'g-l', BLATT);
    s += P('M40 216 q4 -24 10 -34 M54 216 q0 -22 -6 -30 M310 216 q-4 -18 6 -30', 'g-l', 'stroke:#2B8A3E;stroke-width:2.5;fill:none');
    [30, 150, 290, 330].forEach(function (x) { s += E(x, 226, 14, 6, 'g-l', 'fill:#94D82D;stroke:none'); });
    s += P('M60 248 q30 10 20 24 M150 244 q-10 14 10 26 M250 240 q14 14 -6 28', 'g-l', 'stroke:#7C5A3A;stroke-width:2;fill:none');
    return svg(560, 290, s, 'Stockwerke des Waldes');
  };

  /* Die fünf Wirbeltierklassen */
  LG.wirbeltiere = function () {
    var k = [['🐟', 'Fische', 'Schuppen', 'Kiemen', 'wechselwarm'], ['🐸', 'Lurche', 'feuchte Haut', 'Kiemen → Lunge', 'wechselwarm'], ['🦎', 'Kriechtiere', 'Hornschuppen', 'Lunge', 'wechselwarm'], ['🐦', 'Vögel', 'Federn', 'Lunge', 'gleichwarm'], ['🐻', 'Säugetiere', 'Fell, Haare', 'Lunge', 'gleichwarm']], s = '', w = 112;
    k.forEach(function (e, i) {
      var x = i * w + 4, gw = e[4] === 'gleichwarm';
      s += R(x, 4, w - 8, 196, 'g-s g-c', 12) + EM(x + (w - 8) / 2, 52, e[0], 38) + T(x + (w - 8) / 2, 84, e[1], 'g-x g-b');
      s += T(x + (w - 8) / 2, 112, e[2], 'g-x g-s12') + T(x + (w - 8) / 2, 136, e[3], 'g-x g-s12');
      s += R(x + 10, 156, w - 28, 26, 'g-l', 13, 'stroke:none;fill:' + (gw ? 'color-mix(in oklab,#FF6B6B 35%,transparent)' : 'color-mix(in oklab,#4DABF7 35%,transparent)')) + T(x + (w - 8) / 2, 174, e[4], 'g-x g-b g-s12');
    });
    s += T(16, 226, 'Haut · Atmung · Körpertemperatur', 'g-x g-m g-s12', 'start');
    return svg(560, 236, s, 'Die fünf Wirbeltierklassen');
  };

  /* Entwicklung des Frosches (Metamorphose) */
  LG.frosch = function () {
    var cx = 280, cy = 160, r = 100, st = [['', 'Laich', 'Eier im Wasser'], ['', 'Kaulquappe', 'atmet mit Kiemen'], ['', 'mit Beinen', 'Schwanz wird kürzer'], ['🐸', 'Frosch', 'atmet mit Lunge']], s = '';
    var kq = function (x, y, beine) {
      var o = P('M' + (x - 4) + ' ' + y + ' q12 -8 22 0 q-8 8 -22 0', 'g-l', 'stroke:#2B8A3E;stroke-width:3;fill:none').replace('M' + (x - 4), 'M' + (x + 2));
      o = P('M' + (x + 2) + ' ' + y + ' q6 -8 12 0 q-6 8 -12 0', 'g-l', 'fill:none;stroke:none') + P('M' + (x + 4) + ' ' + y + ' q7 -7 14 0 q-7 7 -14 0', 'g-l', 'stroke:#495057;stroke-width:2;fill:none');
      o = E(x - 6, y, 10, 8, 'g-l', 'fill:var(--ink);stroke:none') + P('M' + (x + 2) + ' ' + y + ' q6 -6 10 0 t10 0', 'g-l', 'stroke:var(--ink);stroke-width:3;fill:none') + C(x - 10, y - 2, 1.8, 'g-l', 'fill:var(--surface);stroke:none');
      if (beine) o += P('M' + (x - 2) + ' ' + (y + 6) + ' l4 8 l4 0 M' + (x - 8) + ' ' + (y + 6) + ' l-2 8 l-4 0', 'g-l', 'stroke:var(--ink);stroke-width:2;fill:none');
      return o;
    };
    var laich = function (x, y) { var o = ''; [[-10, -6], [4, -8], [-4, 4], [10, 4], [-14, 8], [0, 12]].forEach(function (d) { o += C(x + d[0], y + d[1], 6, 'g-l', 'fill:color-mix(in oklab,#A5D8FF 55%,transparent);stroke:#4DABF7;stroke-width:1') + C(x + d[0], y + d[1], 2, 'g-l', 'fill:#212529;stroke:none'); }); return o; };
    s += C(cx, cy, r, 'g-c g-d');
    st.forEach(function (e, i) {
      var a = -Math.PI / 2 + i * Math.PI / 2, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, an = a + Math.PI / 4;
      s += A(cx + Math.cos(an - .18) * r, cy + Math.sin(an - .18) * r, cx + Math.cos(an + .02) * r, cy + Math.sin(an + .02) * r, 'g-c g-w2');
      s += C(x, y, 30, 'g-s g-c') + (i === 0 ? laich(x, y) : i === 3 ? EM(x, y + 10, e[0], 26) : kq(x + 2, y, i === 2));
      var tx = x + (i === 1 ? 40 : i === 3 ? -40 : 0), ty = y + (i === 0 ? -56 : i === 2 ? 50 : -4), an2 = i === 1 ? 'start' : i === 3 ? 'end' : 'middle';
      s += T(tx, ty, e[1], 'g-x g-b', an2) + T(tx, ty + 16, e[2], 'g-x g-m g-s12', an2);
    });
    s += T(cx, cy + 5, 'Metamorphose', 'g-x g-b g-xc');
    return svg(560, 320, s, 'Entwicklung des Frosches');
  };

  /* Herz und Blutkreislauf (vereinfacht) */
  LG.kreislauf = function () {
    var s = '', rot = 'stroke:' + ROT + ';stroke-width:5;fill:none;stroke-linecap:round', blau = 'stroke:' + BLAU + ';stroke-width:5;fill:none;stroke-linecap:round';
    s += R(200, 18, 160, 46, 'g-s g-l', 14) + T(280, 46, 'Lunge', 'g-x g-b');
    s += R(180, 236, 200, 46, 'g-s g-l', 14) + T(280, 264, 'Körper (Organe, Muskeln)', 'g-x g-b g-s13');
    // Herz: vier Kammern
    s += R(232, 118, 48, 30, 'g-l', 6, 'fill:color-mix(in oklab,' + BLAU + ' 35%,var(--surface))') + R(280, 118, 48, 30, 'g-l', 6, 'fill:color-mix(in oklab,' + ROT + ' 35%,var(--surface))');
    s += R(232, 148, 48, 40, 'g-l', 6, 'fill:color-mix(in oklab,' + BLAU + ' 55%,var(--surface))') + R(280, 148, 48, 40, 'g-l', 6, 'fill:color-mix(in oklab,' + ROT + ' 55%,var(--surface))');
    s += T(256, 138, 'VH', 'g-x g-b g-s11') + T(304, 138, 'VH', 'g-x g-b g-s11') + T(256, 172, 'K', 'g-x g-b g-s12') + T(304, 172, 'K', 'g-x g-b g-s12');
    // Lungenkreislauf
    s += P('M244 118 C 200 100 170 80 210 64', '', blau) + head(210, 64, -0.6, 'g-l" style="stroke:' + BLAU + ';stroke-width:3');
    s += P('M350 64 C 390 80 360 104 316 118', '', rot) + head(316, 118, 2.9, 'g-l" style="stroke:' + ROT + ';stroke-width:3');
    // Körperkreislauf
    s += P('M316 188 C 420 200 420 240 362 252', '', rot) + head(362, 252, 2.8, 'g-l" style="stroke:' + ROT + ';stroke-width:3');
    s += P('M198 252 C 140 240 140 200 244 188', '', blau) + head(244, 188, -0.2, 'g-l" style="stroke:' + BLAU + ';stroke-width:3');
    s += T(150, 96, 'Lungenkreislauf', 'g-x g-b g-s13', 'end') + T(410, 220, 'Körperkreislauf', 'g-x g-b g-s13', 'start');
    s += T(150, 150, 'rechte Herzhälfte', 'g-x g-m g-s12', 'end') + T(410, 150, 'linke Herzhälfte', 'g-x g-m g-s12', 'start');
    s += L(40, 300, 70, 300, '', rot) + T(76, 304, 'sauerstoffreiches Blut', 'g-x g-s12', 'start') + L(250, 300, 280, 300, '', blau) + T(286, 304, 'sauerstoffarmes Blut', 'g-x g-s12', 'start') + T(280, 326, 'VH = Vorhof · K = Kammer', 'g-x g-m g-s12');
    return svg(560, 336, s, 'Herz und Blutkreislauf');
  };

  /* Der Weg der Nahrung */
  LG.verdauung = function () {
    var st = [['👄', 'Mund', 'zerkleinern, Speichel'], ['⬇️', 'Speiseröhre', 'transportiert den Bissen'], ['🫃', 'Magen', 'Magensaft, 2–4 Stunden'], ['〰️', 'Dünndarm', 'Nährstoffe ins Blut, ca. 5 m'], ['🌀', 'Dickdarm', 'Wasser wird entzogen'], ['🚽', 'Ausscheidung', 'Reste verlassen den Körper']], s = '';
    st.forEach(function (e, i) {
      var y = 10 + i * 48;
      s += R(80, y, 400, 38, 'g-s g-c', 19) + C(110, y + 19, 12, 'g-dot') + T(110, y + 24, i + 1, 'g-x g-b g-s13', 'middle', 'fill:var(--surface)') + T(140, y + 25, e[1], 'g-x g-b', 'start') + T(470, y + 25, e[2], 'g-x g-m g-s13', 'end');
      if (i < st.length - 1) s += A(280, y + 38, 280, y + 48, 'g-c g-w2');
    });
    s += T(40, 160, 'Leber und Bauchspeicheldrüse helfen mit Verdauungssäften', 'g-x g-m g-s12', 'start', 'writing-mode:vertical-rl;transform:rotate(180deg);transform-origin:40px 160px;transform-box:view-box').replace(/<text[^>]*writing[^>]*>.*?<\/text>/, '');
    return svg(560, 300, s, 'Der Weg der Nahrung');
  };

  /* Nervenzelle */
  LG.nervenzelle = function () {
    var s = '', nerv = 'fill:color-mix(in oklab,#B197FC 45%,var(--surface));stroke:#7048E8;stroke-width:1.8';
    for (var k = 0; k < 7; k++) { var a = Math.PI * 0.55 + k * Math.PI * 0.15, x2 = 110 + Math.cos(a) * 70, y2 = 110 + Math.sin(a) * 70; s += P('M110 110 L' + f1(x2) + ' ' + f1(y2) + ' l' + f1(Math.cos(a + .5) * 18) + ' ' + f1(Math.sin(a + .5) * 18) + ' M' + f1(x2) + ' ' + f1(y2) + ' l' + f1(Math.cos(a - .5) * 16) + ' ' + f1(Math.sin(a - .5) * 16), 'g-l', 'stroke:#7048E8;stroke-width:3;fill:none;stroke-linecap:round'); }
    s += C(110, 110, 30, 'g-l', nerv) + C(112, 108, 10, 'g-l', 'fill:#7048E8;stroke:none');
    s += R(140, 102, 310, 16, 'g-l', 8, 'fill:color-mix(in oklab,#B197FC 30%,var(--surface));stroke:#7048E8;stroke-width:1.5');
    for (var j = 0; j < 6; j++) s += R(170 + j * 46, 98, 34, 24, 'g-l', 10, 'fill:color-mix(in oklab,#FFE066 55%,var(--surface));stroke:#E67700;stroke-width:1.2');
    [-30, 0, 30].forEach(function (d) { s += P('M450 110 Q 480 110 500 ' + (110 + d), 'g-l', 'stroke:#7048E8;stroke-width:3;fill:none') + C(504, 110 + d, 7, 'g-l', nerv); });
    s += A(190, 160, 420, 160, 'g-c2 g-w3') + T(305, 182, 'Richtung des Signals', 'g-x g-b g-xc2');
    s += lab(150, 16, 84, 56, 'Dendriten (empfangen)', 'start') + lab(170, 220, 112, 136, 'Zellkörper mit Zellkern', 'start') + lab(320, 40, 300, 98, 'Axon (Nervenfaser) mit Hülle', 'start') + lab(470, 220, 504, 148, 'Endknöpfchen', 'end');
    return svg(560, 236, s, 'Nervenzelle');
  };

  /* Ernährungspyramide */
  LG.pyramide = function () {
    var st = [['Süßes, Fettes, Salziges', 'selten', '#FF8787', '🍬'], ['Fette und Öle', 'wenig', '#FFD43B', '🫒'], ['Fleisch, Fisch, Ei', 'mäßig', '#FFA94D', '🍗'], ['Milch und Milchprodukte', 'täglich', '#A5D8FF', '🧀'], ['Getreide, Brot, Kartoffeln', 'täglich', '#E9C46A', '🍞'], ['Gemüse und Obst', '5 Portionen am Tag', '#8CE99A', '🥦'], ['Wasser und Tee', 'reichlich trinken', '#74C0FC', '💧']], s = '', H = 38, n = st.length, top = 12, base = 300, cx = 160;
    st.forEach(function (e, i) {
      var y = top + i * H, w1 = i * base / n, w2 = (i + 1) * base / n;
      s += P('M' + f1(cx - w1 / 2) + ' ' + y + 'H' + f1(cx + w1 / 2) + 'L' + f1(cx + w2 / 2) + ' ' + (y + H) + 'H' + f1(cx - w2 / 2) + 'Z', 'g-l', 'fill:color-mix(in oklab,' + e[2] + ' 60%,var(--surface));stroke:var(--surface);stroke-width:2');
      s += EM(cx, y + 28, e[3], i ? 20 : 14);
      s += L(cx + w2 / 2 - 4, y + H / 2 + 4, 330, y + H / 2 + 4, 'g-thin g-l', 'opacity:.5') + T(336, y + 18, e[0], 'g-x g-b g-s13', 'start') + T(336, y + 33, e[1], 'g-x g-m g-s12', 'start');
    });
    return svg(560, top + n * H + 8, s, 'Ernährungspyramide');
  };

  /* Zelle → Zellkern → Chromosom → DNA */
  LG.dna = function () {
    var s = '';
    s += E(70, 110, 56, 44, 'g-l', 'fill:color-mix(in oklab,#FFC9C9 50%,var(--surface));stroke:#E03131') + C(78, 106, 18, 'g-l', 'fill:color-mix(in oklab,#B197FC 55%,var(--surface));stroke:#7048E8');
    s += A(132, 110, 166, 110, 'g-c g-w2');
    s += C(220, 110, 46, 'g-l', 'fill:color-mix(in oklab,#B197FC 35%,var(--surface));stroke:#7048E8');
    [[200, 92, 30], [232, 124, -20], [214, 128, 70], [240, 92, 110]].forEach(function (c) { s += R(c[0] - 4, c[1] - 14, 8, 28, 'g-l', 4, 'fill:#7048E8;stroke:none').replace('/>', ' transform="rotate(' + c[2] + ' ' + c[0] + ' ' + c[1] + ')"/>'); });
    s += A(274, 110, 306, 110, 'g-c g-w2');
    s += P('M324 60 q16 50 0 100 M352 60 q-16 50 0 100', 'g-l', 'stroke:#7048E8;stroke-width:12;fill:none;stroke-linecap:round') + C(338, 110, 6, 'g-l', 'fill:#E03131;stroke:none');
    s += A(370, 110, 398, 110, 'g-c g-w2');
    var cols = ['#FF6B6B', '#4DABF7', '#FCC419', '#69DB7C'];
    for (var i = 0; i <= 24; i++) {
      var y = 26 + i * 7, ph = i * 0.42, x1 = 470 + Math.sin(ph) * 40, x2 = 470 - Math.sin(ph) * 40;
      if (i % 2 === 0) { var mx = (x1 + x2) / 2; s += L(x1, y, mx, y, 'g-l', 'stroke:' + cols[i / 2 % 4] + ';stroke-width:4') + L(mx, y, x2, y, 'g-l', 'stroke:' + cols[(i / 2 + 2) % 4] + ';stroke-width:4'); }
    }
    var p1 = '', p2 = '';
    for (var j = 0; j <= 48; j++) { var yy = 26 + j * 3.5, pp = j * 0.21; p1 += (j ? 'L' : 'M') + f1(470 + Math.sin(pp) * 40) + ' ' + f1(yy); p2 += (j ? 'L' : 'M') + f1(470 - Math.sin(pp) * 40) + ' ' + f1(yy); }
    s += P(p1, 'g-l', 'stroke:#495057;stroke-width:3;fill:none') + P(p2, 'g-l', 'stroke:#868E96;stroke-width:3;fill:none');
    s += T(70, 184, 'Zelle', 'g-x g-b') + T(220, 184, 'Zellkern', 'g-x g-b') + T(338, 184, 'Chromosom', 'g-x g-b') + T(470, 214, 'DNA (Doppelhelix)', 'g-x g-b');
    s += T(220, 206, '46 Chromosomen in jeder Körperzelle', 'g-x g-m g-s12');
    return svg(560, 222, s, 'Von der Zelle zur DNA');
  };

  /* Mendel: Kreuzungsschema Rr × Rr */
  LG.mendel = function () {
    var s = '', rot = 'fill:#FF6B6B;stroke:#C92A2A;stroke-width:1.5', weiss = 'fill:#F8F9FA;stroke:#868E96;stroke-width:1.5';
    var blume = function (x, y, ge, r) { r = r || 13; var st = ge.indexOf('R') >= 0 ? rot : weiss, o = ''; for (var k = 0; k < 5; k++) { var a = k * 1.2566; o += C(x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.6, 'g-l', st); } return o + C(x, y, r * 0.35, 'g-l', 'fill:#FCC419;stroke:#E67700'); };
    var x0 = 230, y0 = 60, c = 76;
    s += T(x0 - 30, y0 + c + 4, 'Elternteil 1: Rr →', 'g-x g-b g-s13', 'end') + T(x0 + c, y0 - 30, 'Elternteil 2: Rr', 'g-x g-b g-s13');
    ['R', 'r'].forEach(function (g, i) { s += T(x0 + c / 2 + i * c, y0 - 8, g, 'g-x g-b g-xl'); s += T(x0 - 14, y0 + c / 2 + 6 + i * c, g, 'g-x g-b g-xl'); });
    var kinder = [['RR', 'RR'.length], ['Rr'], ['Rr'], ['rr']], gen = [['RR', 'Rr'], ['Rr', 'rr']];
    for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) {
      var g = gen[i][j], x = x0 + j * c, y = y0 + i * c;
      s += R(x, y, c, c, 'g-s g-l') + blume(x + c / 2, y + 30, g) + T(x + c / 2, y + 64, g, 'g-x g-b');
    }
    s += T(x0 + c, y0 + 2 * c + 26, '3 rot : 1 weiß', 'g-x g-b g-xc');
    s += blume(60, 70, 'R', 15) + T(30, 104, 'R = rot (dominant)', 'g-x g-s12', 'start');
    s += blume(60, 150, 'r', 15) + T(30, 184, 'r = weiß (rezessiv)', 'g-x g-s12', 'start');
    s += T(420, 110, 'Rot setzt sich durch,', 'g-x g-s13', 'start') + T(420, 128, 'wenn ein R da ist.', 'g-x g-s13', 'start') + T(420, 156, 'Weiß nur bei rr.', 'g-x g-s13', 'start');
    return svg(560, 250, s, 'Kreuzungsschema nach Mendel');
  };

  /* Zeitleiste der Erdgeschichte */
  LG.erdzeit = function () {
    var s = '', x0 = 30, W = 500, t = function (mrd) { return x0 + W * (1 - mrd / 4.6); };
    var abs = [[4.6, 3.8, 'Erde entsteht', '#ADB5BD'], [3.8, 0.54, 'Einzeller im Meer', '#74C0FC'], [0.54, 0.25, 'Fische, Pflanzen an Land', '#63E6BE'], [0.25, 0.066, 'Dinosaurier', '#FFA94D'], [0.066, 0, 'Säugetiere', '#FF8787']];
    abs.forEach(function (b) { s += R(t(b[0]), 60, t(b[1]) - t(b[0]), 34, 'g-l', 0, 'stroke:var(--surface);stroke-width:1;fill:color-mix(in oklab,' + b[3] + ' 70%,var(--surface))'); });
    s += L(x0, 100, x0 + W, 100, 'g-l');
    [4.6, 4, 3, 2, 1, 0].forEach(function (m) { s += L(t(m), 96, t(m), 104, 'g-l') + T(t(m), 120, (m ? String(m).replace('.', ',') + ' Mrd.' : 'heute'), 'g-x g-s12'); });
    var leg = [['vor 4,6 Mrd. Jahren', 'Erde entsteht'], ['ab ca. 3,8 Mrd.', 'erstes Leben: Einzeller im Meer'], ['ab ca. 540 Mio.', 'Fische, Pflanzen und Tiere an Land'], ['ca. 250 bis 66 Mio.', 'Zeit der Dinosaurier'], ['seit 66 Mio.', 'Säugetiere – Menschen seit ca. 300 000 Jahren']];
    leg.forEach(function (l, i) { var x = 40, y = 146 + i * 22; s += R(x, y - 11, 12, 12, 'g-l', 3, 'stroke:none;fill:color-mix(in oklab,' + abs[i][3] + ' 70%,var(--surface))') + T(x + 18, y, '<tspan class="g-b">' + l[0] + ':</tspan> ' + l[1], 'g-x g-s12', 'start'); });
    s += T(280, 40, 'Die Zeit seit den Dinosauriern ist nur das schmale Stück ganz rechts.', 'g-x g-b g-s13');
    s += T(280, 270, 'Wäre die Erdgeschichte ein Tag, gäbe es den Menschen erst seit wenigen Sekunden vor Mitternacht.', 'g-x g-m g-s12');
    return svg(560, 280, s, 'Zeitleiste der Erdgeschichte');
  };

  /* Ökologische Pyramide */
  LG.oekopyramide = function () {
    var st = [['🦅', 'Endkonsumenten', 'Greifvögel'], ['🦊', 'Konsumenten 2. Ordnung', 'Fleischfresser'], ['🐰', 'Konsumenten 1. Ordnung', 'Pflanzenfresser'], ['🌿', 'Produzenten', 'Pflanzen (nutzen Sonnenlicht)']], s = '', H = 52;
    st.forEach(function (e, i) {
      var y = 10 + i * H, w1 = 60 + i * 76, w2 = 60 + (i + 1) * 76;
      s += P('M' + (210 - w1 / 2) + ' ' + y + 'H' + (210 + w1 / 2) + 'L' + (210 + w2 / 2) + ' ' + (y + H) + 'H' + (210 - w2 / 2) + 'Z', 'g-l', 'fill:color-mix(in oklab,' + ['#FF8787', '#FFA94D', '#FFD43B', '#69DB7C'][i] + ' 55%,var(--surface));stroke:var(--surface);stroke-width:2');
      s += EM(210, y + 36, e[0], 24) + T(224 + w2 / 2, y + 24, e[1], 'g-x g-b g-s13', 'start') + T(224 + w2 / 2, y + 40, e[2], 'g-x g-m g-s12', 'start');
    });
    s += P('M' + 24 + ' 210 V20', 'g-c2 g-w2') + head(24, 20, -Math.PI / 2, 'g-c2 g-w2') + T(12, 120, 'nur ca. 10 % Energie je Stufe', 'g-x g-b g-xc2 g-s12', 'middle', 'transform:rotate(-90deg);transform-origin:12px 120px;transform-box:view-box');
    s += T(280, 238, 'Zersetzer (Pilze, Bakterien, Würmer) machen aus Resten wieder Nährstoffe.', 'g-x g-m g-s12');
    return svg(560, 248, s, 'Ökologische Pyramide');
  };

  /* =================== GEOMETRIE =================== */

  /* Vierecke */
  LG.vierecke = function () {
    var f = [['Quadrat', 'M0 0H60V60H0Z', 'alle Seiten gleich lang|4 rechte Winkel'], ['Rechteck', 'M0 10H80V60H0Z', 'Gegenseiten gleich lang|4 rechte Winkel'], ['Parallelogramm', 'M20 10H90L70 60H0Z', 'Gegenseiten parallel|und gleich lang'],
      ['Raute', 'M40 0L80 35L40 70L0 35Z', 'alle Seiten gleich lang|Gegenseiten parallel'], ['Trapez', 'M20 10H70L90 60H0Z', 'ein Paar|paralleler Seiten'], ['Deltoid (Drachen)', 'M40 0L70 25L40 72L10 25Z', 'zwei Paare gleich|langer Nachbarseiten']], s = '';
    f.forEach(function (e, i) {
      var col = i % 3, row = Math.floor(i / 3), x = 30 + col * 180, y = 14 + row * 150;
      s += '<g transform="translate(' + (x + 30) + ',' + y + ')">' + P(e[1], 'g-f g-c') + '</g>' + T(x + 70, y + 98, e[0], 'g-x g-b') + T(x + 70, y + 115, e[2].split('|')[0], 'g-x g-m g-s12') + T(x + 70, y + 130, e[2].split('|')[1], 'g-x g-m g-s12');
    });
    return svg(560, 312, s, 'Vierecke');
  };

  /* Koordinatensystem: {p:[[2,3,"A"],[5,1,"B"]]} */
  LG.koordinaten = function (a) {
    var p = a.p || [[2, 3, 'A'], [5, 1, 'B'], [4, 5, 'C']], u = 34, x0 = 40, y0 = 220, s = '';
    for (var i = 0; i <= 7; i++) { s += L(x0 + i * u, y0, x0 + i * u, y0 - 6 * u, 'g-grid'); if (i <= 6) s += L(x0, y0 - i * u, x0 + 7 * u, y0 - i * u, 'g-grid'); }
    s += A(x0, y0, x0 + 7.4 * u, y0, 'g-l g-w2') + A(x0, y0, x0, y0 - 6.4 * u, 'g-l g-w2') + T(x0 + 7.4 * u, y0 + 20, 'x', 'g-x g-b') + T(x0 - 14, y0 - 6.2 * u, 'y', 'g-x g-b');
    for (var k = 1; k <= 7; k++) s += T(x0 + k * u, y0 + 18, k, 'g-x g-s12'); for (var m = 1; m <= 6; m++) s += T(x0 - 10, y0 - m * u + 4, m, 'g-x g-s12');
    var q = p[0]; s += L(x0 + q[0] * u, y0, x0 + q[0] * u, y0 - q[1] * u, 'g-c2 g-d') + L(x0, y0 - q[1] * u, x0 + q[0] * u, y0 - q[1] * u, 'g-c2 g-d');
    p.forEach(function (q) { s += C(x0 + q[0] * u, y0 - q[1] * u, 5, 'g-dot') + T(x0 + q[0] * u + 8, y0 - q[1] * u - 8, q[2] + '(' + q[0] + '|' + q[1] + ')', 'g-x g-b', 'start'); });
    s += T(330, 60, 'Zuerst nach rechts (x),', 'g-x g-s13', 'start') + T(330, 78, 'dann nach oben (y).', 'g-x g-s13', 'start') + T(330, 104, 'A(2|3): 2 nach rechts,', 'g-x g-s13 g-xc2', 'start') + T(330, 122, '3 nach oben.', 'g-x g-s13 g-xc2', 'start');
    return svg(560, 244, s, 'Koordinatensystem');
  };

  /* Flächenformeln */
  LG.flaechenformeln = function () {
    var s = '';
    // Dreieck
    s += P('M20 140H150L100 40Z', 'g-f g-c') + L(100, 40, 100, 140, 'g-c2 g-d') + R(100, 130, 10, 10, 'g-l g-thin') + T(85, 158, 'g', 'g-x g-b') + T(106, 96, 'h', 'g-x g-b g-xc2', 'start');
    s += T(85, 190, 'A = g · h : 2', 'g-x g-b');
    // Parallelogramm
    s += P('M200 140H320L360 40H240Z', 'g-f g-c') + L(240, 40, 240, 140, 'g-c2 g-d') + R(240, 130, 10, 10, 'g-l g-thin') + T(260, 158, 'a', 'g-x g-b') + T(246, 96, 'h', 'g-x g-b g-xc2', 'start');
    s += T(280, 190, 'A = a · h', 'g-x g-b');
    // Trapez
    s += P('M400 140H540L505 50H430Z', 'g-f g-c') + L(430, 50, 430, 140, 'g-c2 g-d') + R(430, 130, 10, 10, 'g-l g-thin') + T(470, 158, 'a', 'g-x g-b') + T(468, 42, 'c', 'g-x g-b') + T(436, 100, 'h', 'g-x g-b g-xc2', 'start');
    s += T(470, 190, 'A = (a + c) · h : 2', 'g-x g-b');
    s += T(280, 220, 'Die Höhe h steht immer im rechten Winkel auf der Grundlinie.', 'g-x g-m g-s12');
    return svg(560, 230, s, 'Flächenformeln');
  };

  /* Winkelsumme im Dreieck */
  LG.winkelsumme = function () {
    var s = '', A0 = [40, 170], B = [260, 170], Cc = [180, 40];
    var bog = function (p, a0, a1, c) { var r = 26; return P('M' + p[0] + ' ' + p[1] + 'L' + f1(p[0] + Math.cos(a0) * r) + ' ' + f1(p[1] + Math.sin(a0) * r) + 'A' + r + ' ' + r + ' 0 0 1 ' + f1(p[0] + Math.cos(a1) * r) + ' ' + f1(p[1] + Math.sin(a1) * r) + 'Z', 'g-l', 'fill:' + c + ';stroke:none;opacity:.75'); };
    var ang = function (p, q) { return Math.atan2(q[1] - p[1], q[0] - p[0]); };
    s += bog(A0, ang(A0, Cc), 0, '#FF8787') + bog(B, Math.PI, ang(B, Cc) + 2 * Math.PI, '#74C0FC') + bog(Cc, ang(Cc, B), ang(Cc, A0), '#8CE99A');
    s += P('M40 170H260L180 40Z', 'g-c g-w2');
    s += T(78, 160, 'α', 'g-x g-b') + T(228, 160, 'β', 'g-x g-b') + T(180, 80, 'γ', 'g-x g-b');
    // gerade Linie mit allen drei Winkeln
    var M = [420, 150], r = 60;
    s += L(330, 150, 510, 150, 'g-l g-w2');
    var w = [[0, 0.95, '#74C0FC', 'β'], [0.95, 2.05, '#8CE99A', 'γ'], [2.05, Math.PI, '#FF8787', 'α']];
    w.forEach(function (e) { s += P('M' + M[0] + ' ' + M[1] + 'L' + f1(M[0] + Math.cos(-e[0]) * r) + ' ' + f1(M[1] + Math.sin(-e[0]) * r) + 'A' + r + ' ' + r + ' 0 0 0 ' + f1(M[0] + Math.cos(-e[1]) * r) + ' ' + f1(M[1] + Math.sin(-e[1]) * r) + 'Z', 'g-l', 'fill:' + e[2] + ';stroke:var(--surface);stroke-width:1.5;opacity:.85'); var mid = (e[0] + e[1]) / 2; s += T(M[0] + Math.cos(-mid) * 40, M[1] + Math.sin(-mid) * 40 + 5, e[3], 'g-x g-b'); });
    s += T(420, 180, 'α + β + γ = 180°', 'g-x g-b g-xl') + T(420, 200, '(zusammen ein gestreckter Winkel)', 'g-x g-m g-s12');
    return svg(560, 210, s, 'Winkelsumme im Dreieck');
  };

  /* Pythagoras mit Quadraten */
  LG.pythagoras = function () {
    var s = '', Ax = 190, Ay = 210, a = 120, b = 90; // rechter Winkel bei C=(Ax,Ay)? Katheten a waagrecht, b senkrecht
    var C0 = [Ax, Ay], P1 = [Ax + a, Ay], P2 = [Ax, Ay - b];
    s += P('M' + C0 + 'L' + P1 + 'L' + [P1[0], P1[1] + a] + 'L' + [C0[0], C0[1] + a] + 'Z', 'g-l', 'fill:color-mix(in oklab,#74C0FC 40%,var(--surface));stroke:#1C7ED6;stroke-width:1.5').replace(/M(\d+),(\d+)/, 'M$1 $2');
    s += P('M' + C0[0] + ' ' + C0[1] + 'L' + P2[0] + ' ' + P2[1] + 'L' + (P2[0] - b) + ' ' + P2[1] + 'L' + (C0[0] - b) + ' ' + C0[1] + 'Z', 'g-l', 'fill:color-mix(in oklab,#8CE99A 40%,var(--surface));stroke:#2B8A3E;stroke-width:1.5');
    var dx = P1[0] - P2[0], dy = P1[1] - P2[1];
    s += P('M' + P2[0] + ' ' + P2[1] + 'L' + P1[0] + ' ' + P1[1] + 'L' + (P1[0] + dy) + ' ' + (P1[1] - dx) + 'L' + (P2[0] + dy) + ' ' + (P2[1] - dx) + 'Z', 'g-l', 'fill:color-mix(in oklab,#FFA94D 40%,var(--surface));stroke:#E8590C;stroke-width:1.5');
    s += P('M' + C0[0] + ' ' + C0[1] + 'L' + P1[0] + ' ' + P1[1] + 'L' + P2[0] + ' ' + P2[1] + 'Z', 'g-f g-c g-w2') + R(C0[0], C0[1] - 12, 12, 12, 'g-l g-thin');
    s += T(Ax + a / 2, Ay + a / 2 + 6, 'a²', 'g-x g-b g-xl') + T(Ax - b / 2, Ay - b / 2 + 6, 'b²', 'g-x g-b g-xl') + T((P1[0] + P2[0] + dy) / 2, (P1[1] + P2[1] - dx) / 2 + 6, 'c²', 'g-x g-b g-xl');
    s += T(Ax + a / 2, Ay - 6, 'a', 'g-x g-b') + T(Ax + 8, Ay - b / 2, 'b', 'g-x g-b', 'start') + T(Ax + a / 2 - 8, Ay - b / 2 - 10, 'c', 'g-x g-b', 'end');
    s += T(470, 250, 'a² + b² = c²', 'g-x g-b g-xl') + T(470, 274, 'c = Hypotenuse,', 'g-x g-m g-s12') + T(470, 290, 'liegt gegenüber', 'g-x g-m g-s12') + T(470, 306, 'vom rechten Winkel', 'g-x g-m g-s12');
    return svg(560, 340, s, 'Lehrsatz des Pythagoras');
  };

  /* Kreis: Begriffe und Kreisring */
  LG.kreis = function () {
    var s = '', M = [140, 130], r = 90;
    s += C(M[0], M[1], r, 'g-s g-c g-w2') + C(M[0], M[1], 3.5, 'g-ink');
    s += L(M[0], M[1], M[0] + r * Math.cos(-0.6), M[1] + r * Math.sin(-0.6), 'g-c2 g-w2') + T(M[0] + 44, M[1] - 36, 'r', 'g-x g-b g-xc2');
    s += L(M[0] - r, M[1] + 30, M[0] + r, M[1] + 30, 'g-l', 'opacity:0') + L(M[0] - r * 0.94, M[1] + 30, M[0] + r * 0.94, M[1] + 30, 'g-l g-thin', 'opacity:0');
    s += L(M[0] - r, M[1], M[0] + r, M[1], 'g-c g-w2') + T(M[0] - 46, M[1] - 8, 'd = 2r', 'g-x g-b g-xc');
    s += T(M[0] + 4, M[1] + 20, 'M', 'g-x g-b', 'start') + T(M[0], M[1] + r + 22, 'u = d · π ≈ d · 3,14', 'g-x g-b') + T(M[0], M[1] + r + 42, 'A = r² · π', 'g-x g-b');
    // Kreisring
    var N = [420, 130];
    s += C(N[0], N[1], 90, 'g-f g-c') + C(N[0], N[1], 50, 'g-w g-c') + C(N[0], N[1], 3, 'g-ink');
    s += L(N[0], N[1], N[0] + 90, N[1], 'g-c2 g-w2') + T(N[0] + 70, N[1] - 6, 'r₁', 'g-x g-b g-xc2') + L(N[0], N[1], N[0], N[1] + 50, 'g-l g-w2') + T(N[0] + 6, N[1] + 32, 'r₂', 'g-x g-b', 'start');
    s += T(N[0], N[1] + r + 22, 'Kreisring', 'g-x g-b') + T(N[0], N[1] + r + 42, 'A = (r₁² − r₂²) · π', 'g-x g-b');
    return svg(560, 280, s, 'Kreis');
  };

  /* =================== PHYSIK =================== */

  /* Liniendiagramm: {x:"Zeit in min", y:"Temperatur in °C", d:[[0,20],[2,35]], ymax:100, xmax:10} */
  LG.linie = function (a) {
    var d = a.d || [[0, 20], [2, 38], [4, 55], [6, 70], [8, 84], [10, 95]], xmax = a.xmax || d[d.length - 1][0], ymax = a.ymax || 100, ys = a.ys || ymax / 5, xs = a.xs || xmax / 5;
    var x0 = 60, y0 = 200, W = 440, H = 170, X = function (v) { return x0 + v / xmax * W; }, Y = function (v) { return y0 - v / ymax * H; }, s = '';
    for (var v = 0; v <= ymax + 1e-9; v += ys) { s += L(x0, Y(v), x0 + W, Y(v), 'g-grid') + T(x0 - 8, Y(v) + 4, String(Math.round(v * 10) / 10).replace('.', ','), 'g-x g-s12', 'end'); }
    for (var u = 0; u <= xmax + 1e-9; u += xs) { s += L(X(u), y0, X(u), y0 - H, 'g-grid') + T(X(u), y0 + 18, String(Math.round(u * 10) / 10).replace('.', ','), 'g-x g-s12'); }
    s += L(x0, y0, x0 + W + 10, y0, 'g-l g-w2') + L(x0, y0, x0, y0 - H - 10, 'g-l g-w2');
    s += P(d.map(function (p, i) { return (i ? 'L' : 'M') + f1(X(p[0])) + ' ' + f1(Y(p[1])); }).join(''), 'g-c g-w3');
    d.forEach(function (p) { s += C(X(p[0]), Y(p[1]), 4.5, 'g-dot'); });
    s += T(x0 + W / 2, y0 + 40, a.x || 'Zeit in Minuten', 'g-x g-b g-s13') + T(18, y0 - H / 2, a.y || 'Temperatur in °C', 'g-x g-b g-s13', 'middle', 'transform:rotate(-90deg);transform-origin:18px ' + (y0 - H / 2) + 'px;transform-box:view-box');
    return svg(520, 250, s, 'Liniendiagramm');
  };

  /* Hebel / Wippe */
  LG.hebel = function () {
    var s = '';
    s += P('M280 170 L262 206 H298Z', 'g-s g-l') + R(60, 160, 440, 10, 'g-l', 3, 'fill:color-mix(in oklab,#C0A080 60%,var(--surface));stroke:#7C5A3A');
    s += R(84, 110, 56, 50, 'g-l', 6, 'fill:color-mix(in oklab,#FF8787 50%,var(--surface));stroke:#C92A2A') + T(112, 141, '60 N', 'g-x g-b');
    s += R(434, 126, 40, 34, 'g-l', 6, 'fill:color-mix(in oklab,#74C0FC 50%,var(--surface));stroke:#1C7ED6') + T(454, 148, '30 N', 'g-x g-b g-s13');
    s += A(112, 60, 112, 104, 'g-l g-w2') + A(454, 80, 454, 120, 'g-l g-w2');
    s += L(112, 226, 280, 226, 'g-c2 g-w2') + L(112, 220, 112, 232, 'g-c2') + L(280, 220, 280, 232, 'g-c2') + T(196, 246, 'Lastarm 2 m', 'g-x g-b g-xc2');
    s += L(280, 226, 454, 226, 'g-c g-w2') + L(454, 220, 454, 232, 'g-c') + T(367, 246, 'Kraftarm 4 m', 'g-x g-b g-xc');
    s += T(304, 200, 'Drehpunkt', 'g-x g-m g-s12', 'start');
    s += T(280, 40, '60 N · 2 m = 30 N · 4 m  →  Gleichgewicht', 'g-x g-b');
    return svg(560, 260, s, 'Hebel');
  };

  /* Energieumwandlung: {k:[["☀️","Sonne","Strahlung"], …]} */
  LG.energiekette = function (a) {
    var k = a.k || [['☀️', 'Sonne', 'Strahlungsenergie'], ['🔋', 'Solarzelle', 'elektrische Energie'], ['💡', 'Lampe', 'Licht + Wärme']], s = '', w = 180, n = k.length;
    k.forEach(function (e, i) {
      var x = 80 + i * w;
      s += R(x - 66, 10, 132, 110, 'g-s g-c', 14) + EM(x, 58, e[0], 36) + T(x, 86, e[1], 'g-x g-b') + T(x, 106, e[2], 'g-x g-m g-s12');
      if (i < n - 1) s += A(x + 70, 65, x + w - 70, 65, 'g-c2 g-w3');
    });
    s += T((n - 1) * w / 2 + 80, 148, 'Energie geht nie verloren – sie wird nur umgewandelt. Ein Teil wird immer zu Wärme.', 'g-x g-m g-s12');
    return svg((n - 1) * w + 160, 158, s, 'Energieumwandlung');
  };

  /* Stromkreise: Reihen- und Parallelschaltung */
  LG.stromkreis = function () {
    var s = '';
    var batt = function (x, y) { return L(x - 6, y - 14, x - 6, y + 14, 'g-l g-w3') + L(x + 6, y - 8, x + 6, y + 8, 'g-l g-w4') + T(x - 16, y - 18, '+', 'g-x g-b') + T(x + 16, y - 18, '−', 'g-x g-b'); };
    var lampe = function (x, y) { var d = 10; return C(x, y, 14, 'g-w g-l g-w2') + L(x - d, y - d, x + d, y + d, 'g-l g-w2') + L(x - d, y + d, x + d, y - d, 'g-l g-w2') + C(x, y, 22, 'g-l', 'fill:#FFE066;opacity:.35;stroke:none'); };
    // Reihe
    s += P('M114 50 H40 V170 H240 V50 H126', 'g-l g-w2', 'fill:none') + batt(120, 50) + lampe(100, 170) + lampe(180, 170);
    s += T(140, 214, 'Reihenschaltung', 'g-x g-b') + T(140, 232, 'ein Weg für den Strom:', 'g-x g-m g-s12') + T(140, 248, 'fällt eine Lampe aus, sind alle aus', 'g-x g-m g-s12');
    // Parallel
    s += P('M394 50 H320 V190 H520 V50 H406 M320 120 H520', 'g-l g-w2', 'fill:none') + batt(400, 50) + lampe(420, 120) + lampe(420, 190);
    s += C(320, 120, 3.5, 'g-ink') + C(520, 120, 3.5, 'g-ink');
    s += T(420, 222, 'Parallelschaltung', 'g-x g-b') + T(420, 240, 'mehrere Wege: die anderen', 'g-x g-m g-s12') + T(420, 256, 'Lampen leuchten weiter', 'g-x g-m g-s12');
    return svg(560, 264, s, 'Reihen- und Parallelschaltung');
  };

  /* Halbwertszeit */
  LG.halbwert = function () {
    var x0 = 60, y0 = 200, W = 440, H = 170, s = '', X = function (t) { return x0 + t / 4 * W; }, Y = function (v) { return y0 - v / 100 * H; };
    [0, 25, 50, 75, 100].forEach(function (v) { s += L(x0, Y(v), x0 + W, Y(v), 'g-grid') + T(x0 - 8, Y(v) + 4, v + ' %', 'g-x g-s12', 'end'); });
    for (var t = 0; t <= 4; t++) { s += L(X(t), y0, X(t), y0 - H, 'g-grid') + T(X(t), y0 + 18, t === 0 ? '0' : t + '× HWZ', 'g-x g-s12'); }
    var p = ''; for (var i = 0; i <= 80; i++) { var tt = i / 20; p += (i ? 'L' : 'M') + f1(X(tt)) + ' ' + f1(Y(100 * Math.pow(0.5, tt))); }
    s += L(x0, y0, x0 + W + 10, y0, 'g-l g-w2') + L(x0, y0, x0, y0 - H - 10, 'g-l g-w2') + P(p, 'g-c g-w3');
    [[1, 50], [2, 25], [3, 12.5]].forEach(function (q) { s += L(X(q[0]), y0, X(q[0]), Y(q[1]), 'g-c2 g-d') + C(X(q[0]), Y(q[1]), 5, 'g-dot2') + T(X(q[0]) + 8, Y(q[1]) - 8, String(q[1]).replace('.', ',') + ' %', 'g-x g-b g-xc2', 'start'); });
    s += T(x0 + W / 2, y0 + 40, 'Zeit in Halbwertszeiten (HWZ)', 'g-x g-b g-s13') + T(18, y0 - H / 2, 'noch vorhandene Kerne', 'g-x g-b g-s13', 'middle', 'transform:rotate(-90deg);transform-origin:18px ' + (y0 - H / 2) + 'px;transform-box:view-box');
    return svg(520, 250, s, 'Halbwertszeit');
  };

  /* =================== GEOGRAFIE =================== */

  /* Gradnetz der Erde */
  LG.gradnetz = function () {
    var s = '', cx = 140, cy = 150, r = 115;
    s += C(cx, cy, r, 'g-water');
    for (var b = -60; b <= 60; b += 30) { var y = cy - Math.sin(b * Math.PI / 180) * r, w = Math.cos(b * Math.PI / 180) * r; s += E(cx, y, w, w * 0.12, b === 0 ? 'g-c2 g-w3' : 'g-l g-thin', 'fill:none'); }
    for (var l = -60; l <= 60; l += 30) { var rx = Math.abs(Math.sin(l * Math.PI / 180)) * r; s += (l === 0 ? L(cx, cy - r, cx, cy + r, 'g-c g-w3') : E(cx, cy, rx, r, 'g-l g-thin', 'fill:none')); }
    s += C(cx, cy, r, 'g-l g-w2', 'fill:none') + C(cx, cy - r, 4, 'g-ink') + C(cx, cy + r, 4, 'g-ink');
    s += T(cx, cy - r - 10, 'Nordpol', 'g-x g-b g-s13') + T(cx, cy + r + 22, 'Südpol', 'g-x g-b g-s13');
    s += lab(290, 150, cx + r - 4, cy, 'Äquator (0°)', 'start') + lab(290, 60, cx + 4, cy - 70, 'Nullmeridian (0°), Greenwich', 'start');
    s += lab(290, 220, cx + 92, cy + 62, 'Breitenkreise: 0°–90° N / S', 'start') + T(294, 244, 'Längenkreise: 0°–180° O / W', 'g-x g-b g-s13', 'start');
    s += T(294, 272, 'Wien liegt bei ca. 48° N und 16° O.', 'g-x g-m g-s12', 'start');
    return svg(560, 296, s, 'Gradnetz der Erde');
  };

  /* Jahreszeiten: Erde um die Sonne */
  LG.jahreszeiten = function () {
    var s = '', cx = 280, cy = 140;
    s += E(cx, cy, 200, 80, 'g-l g-thin g-d', 'fill:none') + C(cx, cy, 30, 'g-sun');
    var pos = [[cx + 200, cy, '21. Juni', 'Sommer bei uns'], [cx, cy + 80, '23. September', 'Herbstbeginn'], [cx - 200, cy, '21. Dezember', 'Winter bei uns'], [cx, cy - 80, '20. März', 'Frühlingsbeginn']];
    pos.forEach(function (p, i) {
      var x = p[0], y = p[1], tilt = -23.4 * Math.PI / 180, dx = Math.sin(tilt) * 26, dy = -Math.cos(tilt) * 26;
      // Tag-/Nachtseite: der Sonne zugewandte Hälfte hell
      var toSun = Math.atan2(cy - y, cx - x);
      var weg = toSun + Math.PI;
      s += C(x, y, 20, 'g-water') + P('M' + f1(x + Math.cos(weg - Math.PI / 2) * 20) + ' ' + f1(y + Math.sin(weg - Math.PI / 2) * 20) + 'A20 20 0 0 1 ' + f1(x + Math.cos(weg + Math.PI / 2) * 20) + ' ' + f1(y + Math.sin(weg + Math.PI / 2) * 20) + 'Z', 'g-l', 'fill:rgba(0,0,0,.45);stroke:none') + C(x, y, 20, 'g-l', 'fill:none');
      s += L(x - dx, y - dy, x + dx, y + dy, 'g-c2 g-w2') + C(x + dx, y + dy, 2.5, 'g-dot2');
      var ty = i === 1 ? y + 42 : i === 3 ? y - 44 : y + 44, tx = i === 0 ? x - 10 : i === 2 ? x + 10 : x;
      s += T(tx, ty, p[2], 'g-x g-b g-s13') + T(tx, ty + 16, p[3], 'g-x g-m g-s12');
    });
    s += T(cx, 304, 'Die Erdachse ist schräg (ca. 23,5°) und zeigt immer in dieselbe Richtung.', 'g-x g-m g-s12');
    return svg(560, 314, s, 'Jahreszeiten');
  };

  /* Klimazonen der Erde */
  LG.klimazonen = function () {
    var s = '', cx = 150, cy = 150, r = 130, zonen = [[90, 66.5, 'Polare Zone', '#D0EBFF'], [66.5, 40, 'Gemäßigte Zone', '#8CE99A'], [40, 23.5, 'Subtropen', '#FFE066'], [23.5, -23.5, 'Tropen', '#FF8787'], [-23.5, -40, 'Subtropen', '#FFE066'], [-40, -66.5, 'Gemäßigte Zone', '#8CE99A'], [-66.5, -90, 'Polare Zone', '#D0EBFF']];
    s += '<defs><clipPath id="kzc"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath></defs><g clip-path="url(#kzc)">';
    zonen.forEach(function (z) { var y1 = cy - Math.sin(z[0] * Math.PI / 180) * r, y2 = cy - Math.sin(z[1] * Math.PI / 180) * r; s += R(cx - r, y1, 2 * r, y2 - y1, 'g-l', 0, 'stroke:none;fill:' + z[3]); });
    s += '</g>' + C(cx, cy, r, 'g-l g-w2', 'fill:none') + L(cx - r - 10, cy, cx + r + 10, cy, 'g-l g-d');
    [[0, 'Polare Zone', 'sehr kalt, Eis', 80], [1, 'Gemäßigte Zone', '4 Jahreszeiten – hier liegt Österreich', 48], [2, 'Subtropen', 'heiße Sommer, Wüsten', 31], [3, 'Tropen', 'immer heiß, Regenwald', 0]].forEach(function (z, i) {
      var y = cy - Math.sin(z[3] * Math.PI / 180) * r;
      s += L(cx + Math.cos(z[3] * Math.PI / 180) * r - 6, y, 310, 40 + i * 62, 'g-thin g-l') + R(312, 26 + i * 62, 14, 14, 'g-l', 3, 'fill:' + zonen[i][3]) + T(334, 38 + i * 62, z[1], 'g-x g-b', 'start') + T(334, 56 + i * 62, z[2], 'g-x g-m g-s12', 'start');
    });
    s += T(cx, cy - 6, 'Äquator', 'g-x g-b g-s12', 'middle', 'fill:#212529');
    return svg(560, 300, s, 'Klimazonen');
  };

  /* Maßstab */
  LG.massstab = function () {
    var s = '', x0 = 40, u = 80;
    for (var i = 0; i < 5; i++) s += R(x0 + i * u, 40, u, 14, 'g-l', 0, 'fill:' + (i % 2 ? 'var(--surface)' : 'var(--ink)'));
    for (var k = 0; k <= 5; k++) s += T(x0 + k * u, 32, k + ' km', 'g-x g-s12');
    s += T(x0, 80, 'Maßstab 1 : 100 000', 'g-x g-b', 'start') + T(x0, 100, '1 cm auf der Karte = 100 000 cm = 1 km in Wirklichkeit', 'g-x g-s13', 'start');
    s += T(x0, 130, 'Großer Maßstab (1 : 10 000): kleiner Ausschnitt, viele Einzelheiten – z. B. Stadtplan', 'g-x g-m g-s12', 'start');
    s += T(x0, 150, 'Kleiner Maßstab (1 : 1 000 000): großes Gebiet, wenig Einzelheiten – z. B. Österreichkarte', 'g-x g-m g-s12', 'start');
    return svg(560, 162, s, 'Maßstab');
  };

  /* Wirtschaftssektoren (Anteil der Beschäftigten in Österreich, gerundet) */
  LG.sektoren = function () {
    var d = [['🚜', 'Primär', 'Land- und Forstwirtschaft', 4, '#69DB7C'], ['🏭', 'Sekundär', 'Industrie, Gewerbe, Bau', 25, '#FFA94D'], ['🏥', 'Tertiär', 'Dienstleistungen: Handel, Tourismus, Schule, Spital', 71, '#74C0FC']], s = '', x0 = 20, W = 520;
    var x = x0;
    d.forEach(function (e) { var w = W * e[3] / 100; s += R(x, 20, w, 40, 'g-l', 0, 'stroke:var(--surface);stroke-width:2;fill:color-mix(in oklab,' + e[4] + ' 65%,var(--surface))') + (w > 50 ? T(x + w / 2, 46, e[3] + ' %', 'g-x g-b') : ''); x += w; });
    s += T(x0 + W * 0.02, 76, '4 %', 'g-x g-b g-s12', 'start');
    d.forEach(function (e, i) { var y = 104 + i * 40; s += EM(x0 + 16, y + 8, e[0], 22) + T(x0 + 40, y, e[1] + ' (' + e[3] + ' %)', 'g-x g-b', 'start') + T(x0 + 40, y + 17, e[2], 'g-x g-m g-s12', 'start'); });
    s += T(x0, 230, 'Anteil der Erwerbstätigen in Österreich, ungefähr', 'g-x g-m g-s12', 'start');
    return svg(560, 240, s, 'Wirtschaftssektoren');
  };

  /* Treibhauseffekt */
  LG.treibhaus = function () {
    var s = '';
    s += C(60, 50, 26, 'g-sun');
    s += P('M0 250 Q280 214 560 250 V290 H0Z', 'g-land');
    s += P('M0 110 Q280 80 560 110', 'g-l', 'stroke:#adb5bd;stroke-width:16;opacity:.35;fill:none') + T(550, 74, 'Treibhausgase (CO₂, Methan)', 'g-x g-b g-s12', 'end');
    s += A(84, 70, 220, 226, 'g-c2 g-w3') + T(120, 160, 'Sonnenlicht', 'g-x g-b g-xc2', 'end');
    s += A(236, 226, 282, 30, 'g-l g-w2');
    s += P('M330 226 L370 118', 'g-l', 'stroke:' + ROT + ';stroke-width:3') + head(370, 118, -1.2, 'g-l" style="stroke:' + ROT + ';stroke-width:3') + P('M372 114 L410 220', 'g-l', 'stroke:' + ROT + ';stroke-width:3') + head(410, 220, 1.22, 'g-l" style="stroke:' + ROT + ';stroke-width:3');
    s += T(292, 34, 'ein Teil der Wärme entweicht', 'g-x g-s12', 'start') + T(420, 170, 'ein Teil kommt zurück', 'g-x g-b g-s12', 'start') + T(420, 186, '→ die Erde wird wärmer', 'g-x g-b g-s12', 'start', 'fill:' + ROT);
    s += T(280, 278, 'Erdoberfläche', 'g-x g-b g-s13');
    return svg(560, 290, s, 'Treibhauseffekt');
  };

  /* Klimadiagramm (gerundete Mittelwerte): {o:"Wien", t:[…12], n:[…12]} */
  LG.klimadiagramm = function (a) {
    var t = a.t || [1, 3, 7, 12, 17, 20, 22, 22, 17, 12, 6, 2], n = a.n || [38, 40, 47, 42, 67, 68, 71, 67, 57, 40, 45, 43], ort = a.o || 'Wien', mo = 'JFMAMJJASOND';
    var x0 = 50, y0 = 210, W = 420, H = 170, bw = W / 12, s = '', YT = function (v) { return y0 - (v + 10) / 40 * H; }, YN = function (v) { return y0 - v / 80 * H; };
    for (var v = -10; v <= 30; v += 10) s += L(x0, YT(v), x0 + W, YT(v), 'g-grid') + T(x0 - 6, YT(v) + 4, v, 'g-x g-s12', 'end');
    for (var m = 0; m <= 80; m += 20) s += T(x0 + W + 6, YN(m) + 4, m, 'g-x g-s12', 'start');
    n.forEach(function (v, i) { s += R(x0 + i * bw + 4, YN(v), bw - 8, y0 - YN(v), 'g-l', 2, 'stroke:none;fill:color-mix(in oklab,' + BLAU + ' 55%,var(--surface))') + T(x0 + i * bw + bw / 2, y0 + 16, mo.charAt(i), 'g-x g-s12'); });
    s += P(t.map(function (v, i) { return (i ? 'L' : 'M') + f1(x0 + i * bw + bw / 2) + ' ' + f1(YT(v)); }).join(''), 'g-l', 'stroke:' + ROT + ';stroke-width:3;fill:none');
    t.forEach(function (v, i) { s += C(x0 + i * bw + bw / 2, YT(v), 3.5, 'g-l', 'fill:' + ROT + ';stroke:none'); });
    s += L(x0, y0, x0 + W, y0, 'g-l');
    s += T(x0 - 30, 28, '°C', 'g-x g-b', 'start', 'fill:' + ROT) + T(x0 + W + 30, 28, 'mm', 'g-x g-b', 'end', 'fill:' + BLAU);
    s += T(x0 + W / 2, 24, ort + ': Temperatur (Linie) und Niederschlag (Säulen)', 'g-x g-b g-s13');
    s += T(x0 + W / 2, y0 + 38, 'langjährige Mittelwerte, gerundet', 'g-x g-m g-s12');
    return svg(520, 254, s, 'Klimadiagramm ' + ort);
  };

  /* =================== CHEMIE =================== */

  /* Trennverfahren: Filtrieren und Destillieren */
  LG.trennen = function () {
    var s = '';
    // Filtrieren
    s += P('M60 40 L140 40 L106 100 L94 100 Z', 'g-w g-l g-w2') + P('M66 44 L134 44 L104 96 L96 96Z', 'g-l', 'fill:color-mix(in oklab,#C0A080 45%,var(--surface));stroke:none');
    s += L(100, 100, 100, 130, 'g-l g-w2') + P('M70 140 V210 H130 V140', 'g-l g-w2', 'fill:none') + R(72, 176, 56, 32, 'g-water');
    for (var i = 0; i < 3; i++) s += C(100, 112 + i * 18, 2.5, 'g-l', 'fill:' + BLAU + ';stroke:none');
    s += T(100, 236, 'Filtrieren', 'g-x g-b') + T(100, 254, 'Sand bleibt im Filter', 'g-x g-m g-s12');
    // Destillieren
    s += C(270, 150, 40, 'g-w g-l g-w2') + R(232, 150, 76, 36, 'g-l', 0, 'fill:color-mix(in oklab,#FFA94D 40%,var(--surface));stroke:none').replace('/>', ' clip-path="circle(40px at 38px 0)"/>');
    s += P('M258 112 V90 H282 V112', 'g-l g-w2', 'fill:none') + P('M282 96 L460 150', 'g-l g-w2') + P('M296 84 L470 136 L466 158 L292 106Z', 'g-l', 'fill:color-mix(in oklab,#74C0FC 30%,transparent)');
    s += T(372, 74, 'Kühler', 'g-x g-b g-s12') + P('M460 150 V170', 'g-l g-w2') + P('M440 176 V222 H490 V176', 'g-l g-w2', 'fill:none') + R(442, 200, 46, 20, 'g-water');
    s += P('M250 220 q10 -16 20 0 q10 -16 20 0', 'g-l', 'stroke:#E8590C;stroke-width:3;fill:none') + T(270, 246, 'Erhitzen', 'g-x g-s12');
    s += T(380, 270, 'der Stoff mit der niedrigeren Siedetemperatur verdampft zuerst', 'g-x g-m g-s12');
    s += T(380, 236, 'Destillieren', 'g-x g-b').replace('y="236"', 'y="252"');
    return svg(560, 280, s, 'Trennverfahren');
  };

  /* Molekülmodelle: Reaktionsgleichungen */
  var FARBE = { H: '#F1F3F5', O: '#FF6B6B', C: '#495057', N: '#4DABF7', Cl: '#69DB7C', Na: '#B197FC' };
  function atom(x, y, el, r) { r = r || (el === 'H' ? 11 : 16); return C(x, y, r, 'g-l', 'fill:' + FARBE[el] + ';stroke:#212529;stroke-width:1.2') + T(x, y + 4, el, 'g-x g-b g-s11', 'middle', 'fill:' + (el === 'C' ? '#fff' : '#212529')); }
  function bind(x1, y1, x2, y2, dop) { return dop ? L(x1, y1 - 3, x2, y2 - 3, 'g-l g-w2') + L(x1, y1 + 3, x2, y2 + 3, 'g-l g-w2') : L(x1, y1, x2, y2, 'g-l g-w3'); }
  var MOL = {
    'H2': function (x, y) { return bind(x - 12, y, x + 12, y) + atom(x - 12, y, 'H') + atom(x + 12, y, 'H'); },
    'O2': function (x, y) { return bind(x - 15, y, x + 15, y, 1) + atom(x - 15, y, 'O') + atom(x + 15, y, 'O'); },
    'H2O': function (x, y) { return bind(x, y - 4, x - 22, y + 14) + bind(x, y - 4, x + 22, y + 14) + atom(x, y - 4, 'O') + atom(x - 22, y + 14, 'H') + atom(x + 22, y + 14, 'H'); },
    'CO2': function (x, y) { return bind(x - 28, y, x + 28, y, 1) + atom(x - 28, y, 'O') + atom(x, y, 'C') + atom(x + 28, y, 'O'); },
    'C': function (x, y) { return atom(x, y, 'C'); },
    'CH4': function (x, y) { return [[0, -24], [-24, 0], [24, 0], [0, 24]].map(function (d) { return bind(x, y, x + d[0], y + d[1]); }).join('') + atom(x, y, 'C') + [[0, -24], [-24, 0], [24, 0], [0, 24]].map(function (d) { return atom(x + d[0], y + d[1], 'H'); }).join(''); }
  };
  /* {r:[[["2","H2"],["1","O2"]],[["2","H2O"]]]} */
  LG.molekuele = function (a) {
    var reihen = a.r || [[[['', 'C'], ['', 'O2']], [['', 'CO2']], 'Kohlenstoff + Sauerstoff → Kohlenstoffdioxid'], [[['2', 'H2'], ['', 'O2']], [['2', 'H2O']], 'Wasserstoff + Sauerstoff → Wasser']], s = '', y = 40;
    reihen.forEach(function (r) {
      var x = 30, teile = [];
      r[0].forEach(function (m, i) { teile.push(m); if (i < r[0].length - 1) teile.push('+'); }); teile.push('→'); r[1].forEach(function (m, i) { teile.push(m); if (i < r[1].length - 1) teile.push('+'); });
      teile.forEach(function (t) {
        if (t === '+' || t === '→') { s += T(x + 14, y + 8, t, 'g-x g-b g-xl'); x += 32; return; }
        var anz = +t[0] || 1, mw = t[1] === 'CO2' ? 84 : t[1] === 'CH4' ? 70 : t[1] === 'C' ? 36 : 60;
        for (var k = 0; k < anz; k++) { s += MOL[t[1]](x + mw / 2, y + (anz > 1 ? (k ? 22 : -22) : 0)); }
        s += T(x + mw / 2, y + (anz > 1 ? 62 : 46), (anz > 1 ? anz : '') + t[1].replace(/(\d)/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'.charAt(+d); }), 'g-x g-b g-s13');
        x += mw + 6;
      });
      s += T(x + 14, y + 6, r[2], 'g-x g-m g-s12', 'start');
      y += 120;
    });
    var lg = ''; ['H', 'C', 'O'].forEach(function (el, i) { lg += atom(40 + i * 110, y - 20, el, 9) + T(54 + i * 110, y - 16, { H: 'Wasserstoff', C: 'Kohlenstoff', O: 'Sauerstoff' }[el], 'g-x g-s12', 'start'); });
    return svg(560, y, s + lg, 'Molekülmodelle');
  };

  /* Verbrennungsdreieck */
  LG.feuer = function () {
    var s = '';
    s += P('M280 20 L420 250 H140Z', 'g-s g-c g-w2') + EM(280, 190, '🔥', 60);
    s += T(186, 120, 'Brennstoff', 'g-x g-b', 'end') + T(186, 138, 'Holz, Gas, Papier', 'g-x g-m g-s12', 'end');
    s += T(374, 120, 'Sauerstoff', 'g-x g-b', 'start') + T(374, 138, 'aus der Luft', 'g-x g-m g-s12', 'start');
    s += T(280, 274, 'Zündtemperatur (Hitze)', 'g-x g-b');
    s += T(280, 300, 'Fehlt eine Seite, geht das Feuer aus: Decke drauf (kein Sauerstoff), Wasser (kühlt).', 'g-x g-m g-s12');
    return svg(560, 310, s, 'Verbrennungsdreieck');
  };

  /* pH-Skala */
  LG.ph = function () {
    var cols = ['#E03131', '#F03E3E', '#F76707', '#FD7E14', '#FAB005', '#FCC419', '#94D82D', '#40C057', '#20C997', '#15AABF', '#1C7ED6', '#3B5BDB', '#5F3DC4', '#7048E8', '#862E9C'], s = '', x0 = 20, w = 520 / 15;
    cols.forEach(function (c, i) { s += R(x0 + i * w, 70, w, 40, 'g-l', 0, 'stroke:none;fill:' + c) + T(x0 + i * w + w / 2, 96, i, 'g-x g-b', 'middle', 'fill:#fff'); });
    s += R(x0, 70, 15 * w, 40, 'g-l g-w2', 6, 'fill:none');
    var bsp = [[1, '🍋', 'Magensaft, Zitrone'], [3, '🥤', 'Cola, Essig'], [7, '💧', 'reines Wasser'], [9, '🧼', 'Seife'], [12, '🧴', 'Abflussreiniger']];
    bsp.forEach(function (b, i) { var x = x0 + b[0] * w + w / 2, y = i % 2 ? 150 : 40; s += L(x, i % 2 ? 112 : 68, x, i % 2 ? 128 : 52, 'g-l g-thin') + EM(x, i % 2 ? 152 : 30, b[1], 20) + T(x, i % 2 ? 172 : 4, b[2], 'g-x g-s12').replace('y="4"', 'y="-2"'); });
    s += T(x0, 200, '← sauer', 'g-x g-b', 'start', 'fill:#E03131') + T(x0 + 7.5 * w, 200, 'neutral', 'g-x g-b', 'middle', 'fill:#2B8A3E') + T(x0 + 15 * w, 200, 'basisch (alkalisch) →', 'g-x g-b', 'end', 'fill:#5F3DC4');
    return svg(560, 210, s, 'pH-Skala').replace('viewBox="0 0 560 210"', 'viewBox="0 -16 560 226"');
  };

  /* Gefahrenpiktogramme (vereinfachte Zeichnungen) */
  LG.ghs = function () {
    var raute = function (x, y, inner) { return '<g transform="translate(' + x + ',' + y + ')">' + P('M0 -46 L46 0 L0 46 L-46 0Z', 'g-l', 'fill:#fff;stroke:#E03131;stroke-width:6;stroke-linejoin:round') + inner + '</g>'; };
    var sw = 'fill:#111;stroke:none', s = '';
    var icons = [
      ['entzündbar', P('M0 18 C-16 18 -18 2 -8 -10 C-6 -2 -2 0 0 -4 C-2 -14 4 -22 6 -26 C8 -14 18 -6 14 6 C12 14 8 18 0 18Z', 'g-l', sw) + R(-18, 20, 36, 4, 'g-l', 0, sw)],
      ['giftig', C(0, -8, 14, 'g-l', sw) + C(-5, -10, 4, 'g-l', 'fill:#fff') + C(5, -10, 4, 'g-l', 'fill:#fff') + R(-7, 2, 14, 8, 'g-l', 2, sw) + P('M-20 14 L20 26 M-20 26 L20 14', 'g-l', 'stroke:#111;stroke-width:5;stroke-linecap:round')],
      ['ätzend', P('M-22 -18 l8 0 l-2 10 z M6 -18 l8 0 l-2 10z', 'g-l', sw) + C(-16, 0, 2.5, 'g-l', sw) + C(10, 0, 2.5, 'g-l', sw) + R(-24, 14, 20, 6, 'g-l', 1, sw) + P('M4 14 q6 -6 10 0 q4 6 10 0 v6 h-20z', 'g-l', sw)],
      ['Achtung, reizend', R(-4, -24, 8, 30, 'g-l', 3, sw) + C(0, 16, 5, 'g-l', sw)],
      ['umweltgefährlich', P('M-20 20 V-6 M-20 -6 l-8 -10 M-20 -6 l8 -12 M-20 2 l10 -4', 'g-l', 'stroke:#111;stroke-width:3;fill:none') + P('M0 14 q12 -12 24 0 q-12 12 -24 0z M24 14 l6 -6 v12z', 'g-l', sw) + L(-30, 22, 30, 22, 'g-l', 'stroke:#111;stroke-width:2')]
    ];
    icons.forEach(function (ic, i) { var x = 58 + i * 111; s += raute(x, 60, ic[1]) + T(x, 132, ic[0], 'g-x g-b g-s12'); });
    s += T(280, 160, 'Rot umrandete Rauten warnen vor Gefahren – auf Putzmitteln, Farben, Batterien.', 'g-x g-m g-s12');
    return svg(560, 170, s, 'Gefahrenpiktogramme');
  };

  /* Zusammensetzung der Luft */
  LG.luft = function () {
    var d = [['Stickstoff', 78, '#4DABF7'], ['Sauerstoff', 21, '#FF6B6B'], ['Argon, CO₂ und andere', 1, '#ADB5BD']], cx = 130, cy = 110, r = 90, a = -Math.PI / 2, s = '';
    d.forEach(function (e, i) {
      var a1 = a + e[1] / 100 * 2 * Math.PI, big = a1 - a > Math.PI ? 1 : 0;
      s += P('M' + cx + ' ' + cy + 'L' + f1(cx + Math.cos(a) * r) + ' ' + f1(cy + Math.sin(a) * r) + 'A' + r + ' ' + r + ' 0 ' + big + ' 1 ' + f1(cx + Math.cos(a1) * r) + ' ' + f1(cy + Math.sin(a1) * r) + 'Z', 'g-l', 'fill:' + e[2] + ';stroke:var(--surface);stroke-width:2');
      a = a1;
      s += R(260, 60 + i * 40, 16, 16, 'g-l', 3, 'fill:' + e[2] + ';stroke:none') + T(286, 73 + i * 40, e[0] + ': ' + e[1] + ' %', 'g-x g-b', 'start');
    });
    return svg(560, 220, s, 'Zusammensetzung der Luft');
  };
})();
