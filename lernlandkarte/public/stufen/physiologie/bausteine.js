/* Kurs „Physiologie“ – Bilder zum Antippen und Schieberegler (WEG.teile). Die Texte zu den Bildteilen stehen in daten.js (PHY).
   Alle Bilder sind selbst gezeichnet, stark vereinfacht und 300 Einheiten breit, damit sie am Handy lesbar bleiben. */
(function () {
  'use strict';
  var T = WEG.teile, chips = WEG.h.chips, regler = WEG.h.regler, svg = WEG.h.svg;
  var ROT = '#E03131', BLAU = '#1C7ED6';
  function klein(t) { return '<p class="wklein">' + t + '</p>'; }
  function satz(t) { return '<p class="wsatz" role="status">' + t + '</p>'; }
  function wahl(L, a) { return '<div class="pchips">' + chips('a', L, a, function (x) { return x[0]; }) + '</div>'; }
  function txt(x, y, t, c, a) { return '<text class="g-x ' + (c || '') + '" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '">' + t + '</text>'; }
  function pfad(d, c, st) { return '<path class="' + (c || 'g-l') + '" d="' + d + '"' + (st ? ' style="' + st + '"' : '') + '/>'; }
  function pfeil(x1, y1, x2, y2, st) {
    var w = Math.atan2(y2 - y1, x2 - x1), s = 9, p = function (d) { return (x2 + Math.cos(w + d) * s).toFixed(1) + ' ' + (y2 + Math.sin(w + d) * s).toFixed(1); };
    return pfad('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + p(2.6) + 'L' + x2 + ' ' + y2 + 'L' + p(-2.6), 'g-c', 'stroke-width:4;' + (st || ''));
  }
  /* Bildteil: hervorgehoben (an) oder ruhig */
  function f(an, ruhig) { return 'fill:' + (an ? 'var(--c)' : 'color-mix(in oklab,' + (ruhig || 'var(--ink)') + ' 16%,var(--surface))') + ';stroke:' + (an ? 'var(--ink)' : 'var(--muted)') + ';stroke-width:' + (an ? 2 : 1.3); }
  function strich(an, w) { return 'fill:none;stroke-linecap:round;stroke:' + (an ? 'var(--c)' : 'color-mix(in oklab,var(--ink) 38%,var(--surface))') + ';stroke-width:' + (an ? w + 2 : w); }
  /* Baustein „Bild mit Knöpfen“ */
  function bild(name, hinweis, L, male) {
    T[name] = { start: { a: 0 }, html: function (s) { return klein(hinweis) + wahl(L, s.a) + male(s.a) + satz('<b>' + L[s.a][0].replace(/^\d /, '') + ':</b> ' + L[s.a][1]); } };
  }

  /* ---------- Skelett von vorne ---------- */
  function skelett(h) {
    var o = '', i, y;
    function an(k) { return h === k; }
    function beide(d, k, w) { var p = pfad(d, '', strich(an(k), w)); return p + '<g transform="translate(300 0) scale(-1 1)">' + p + '</g>'; }
    function fbeide(d, k) { var p = pfad(d, '', f(an(k))); return p + '<g transform="translate(300 0) scale(-1 1)">' + p + '</g>'; }
    o += fbeide('M98 96L126 100L113 140Z', 'scapula');
    for (i = 0; i < 22; i++) { y = 66 + i * 6.9; o += '<rect x="' + (145 - i * 0.12) + '" y="' + y.toFixed(1) + '" width="' + (10 + i * 0.24).toFixed(1) + '" height="5.2" rx="1.5" style="' + f(an('wirbel')) + '"/>'; }
    for (i = 0; i < 8; i++) { y = 98 + i * 8.5; o += beide('M146 ' + y + 'C' + (128 - i) + ' ' + (y - 9) + ' ' + (112 - i) + ' ' + (y - 2) + ' ' + (112 - i) + ' ' + (y + 9) + (i < 7 ? 'C' + (113 - i) + ' ' + (y + 17) + ' 130 ' + (y + 12) + ' 144 ' + (y + 6) : ''), 'rippen', 3); }
    o += '<path d="M144 94H156L153 142L150 148L147 142Z" style="' + f(an('sternum')) + '"/>';
    o += beide('M145 94Q124 86 99 93', 'clavicula', 5);
    o += '<path d="M126 34C126 14 138 6 150 6S174 14 174 34C174 44 168 48 166 54Q160 64 150 64T134 54C132 48 126 44 126 34Z" style="' + f(an('schaedel')) + '"/><path d="M136 33a5 5 0 1 0 10 0 5 5 0 1 0-10 0M154 33a5 5 0 1 0 10 0 5 5 0 1 0-10 0M148 45L150 40L152 45ZM142 54H158" style="fill:var(--surface);stroke:var(--muted);stroke-width:1.3"/>';
    o += beide('M96 100L84 172', 'humerus', 7) + beide('M82 181L71 242', 'ulna', 4) + beide('M75 180L62 241', 'radius', 4);
    o += beide('M66 249L60 266M66 249L66 270M66 249L72 268M62 249L52 258', 'hand', 3);
    o += fbeide('M149 222C132 214 112 208 110 222C110 238 122 244 126 252C132 262 142 262 149 256Z', 'becken');
    o += beide('M121 246L130 334', 'femur', 9) + beide('M133 356L136 432', 'tibia', 7) + beide('M124 360L127 430', 'fibula', 3.5);
    o += '<circle cx="131" cy="345" r="6" style="' + f(an('patella')) + '"/><circle cx="169" cy="345" r="6" style="' + f(an('patella')) + '"/>';
    return o + beide('M135 440L118 450', 'fuss', 6);
  }
  T.skelett = { start: { a: 0 }, html: function (s) {
    var k = PHY.knochen[s.a];
    return klein('Tippe auf einen Knochen und präge dir den Fachnamen ein. Die Handflächen zeigen nach vorne, wie in der Anatomie üblich.') + wahl(PHY.knochen, s.a) + '<div class="phoch">' + svg(300, 460, skelett(k[2]), 'Skelett von vorne, hervorgehoben: ' + k[0]) + '</div>' + satz('<b>' + k[0] + ':</b> ' + k[1]);
  } };

  /* ---------- Richtungen am Körper ---------- */
  bild('lage', 'Welche Richtung ist gemeint? Der Pfeil zeigt sie.', PHY.lage, function (a) {
    if (a > 5) {
      var v = a === 6;
      return '<div class="phoch">' + svg(300, 300, '<path d="M150 20C176 20 184 40 180 56L188 66L179 70C178 82 166 84 160 84C186 96 184 130 178 160C176 186 172 200 170 224L166 284H188V292H138L136 224C126 200 128 180 132 160C122 130 126 100 140 84C126 74 122 20 150 20Z" style="' + f(false) + '"/>' +
        (v ? pfeil(196, 140, 262, 140) : pfeil(112, 140, 40, 140)) + txt(246, 40, 'Bauchseite', 'g-m') + txt(56, 40, 'Rückenseite', 'g-m'), 'Körper von der Seite, Pfeil nach ' + (v ? 'vorne' : 'hinten')) + '</div>';
    }
    var P = [[230, 150, 230, 60], [230, 150, 230, 240], [62, 130, 136, 130], [138, 130, 58, 130], [48, 236, 66, 130], [66, 130, 48, 236]][a];
    return '<div class="phoch">' + svg(300, 460, skelett('') + pfeil.apply(null, P), 'Skelett mit Pfeil: ' + PHY.lage[a][0]) + '</div>';
  });

  /* ---------- Zelle ---------- */
  bild('zelle', 'Tippe auf einen Bestandteil. Stark vereinfacht.', PHY.zelle, function (a) {
    var o = '<path d="M20 112C16 50 80 10 156 12C236 14 286 54 284 116C282 178 226 206 148 204C70 202 24 172 20 112Z" style="fill:color-mix(in oklab,var(--c) 8%,var(--surface));stroke:' + (a === 0 ? 'var(--c)' : 'var(--muted)') + ';stroke-width:' + (a === 0 ? 7 : 3) + '"/>';
    o += '<circle cx="116" cy="104" r="38" style="' + f(a === 1, '#7048E8') + '"/><circle cx="124" cy="98" r="10" style="fill:' + (a === 1 ? 'var(--surface)' : 'var(--muted)') + ';stroke:none"/>';
    [[226, 72, 20], [76, 172, -18], [214, 174, 10]].forEach(function (m) {
      o += '<g transform="translate(' + m[0] + ' ' + m[1] + ') rotate(' + m[2] + ')"><ellipse rx="25" ry="13" style="' + f(a === 2, '#E8590C') + '"/><path d="M-17 -3L-10 6L-4 -7L3 7L9 -6L16 4" style="fill:none;stroke:' + (a === 2 ? 'var(--surface)' : 'var(--muted)') + ';stroke-width:2"/></g>';
    });
    [50, 60, 70].forEach(function (r, i) {
      var w = [0.6, 0.75, 0.9][i];
      o += pfad('M' + (116 + Math.cos(-w) * r).toFixed(1) + ' ' + (104 + Math.sin(-w) * r).toFixed(1) + 'A' + r + ' ' + r + ' 0 0 1 ' + (116 + Math.cos(w) * r).toFixed(1) + ' ' + (104 + Math.sin(w) * r).toFixed(1), '', strich(a === 3, 4));
      if (i === 2) for (var k = -3; k <= 3; k++) o += '<circle cx="' + (116 + Math.cos(k * 0.27) * 77).toFixed(1) + '" cy="' + (104 + Math.sin(k * 0.27) * 77).toFixed(1) + '" r="3" style="fill:' + (a === 3 || a === 7 ? 'var(--c)' : 'var(--muted)') + '"/>';
    });
    o += pfad('M44 84C58 70 40 60 56 48M58 92C70 76 56 66 70 52', '', strich(a === 4, 5));
    [0, 9, 18].forEach(function (d) { o += pfad('M134 ' + (160 + d) + 'Q158 ' + (174 + d) + ' 182 ' + (158 + d), '', strich(a === 5, 5)); });
    o += '<circle cx="190" cy="152" r="4" style="' + f(a === 5) + '"/><circle cx="128" cy="186" r="4" style="' + f(a === 5) + '"/>';
    [[252, 122], [168, 36]].forEach(function (p) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" style="' + f(a === 6, ROT) + '"/>'; });
    [[204, 110], [216, 136], [100, 44], [44, 128], [136, 28]].forEach(function (p) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (a === 7 ? 5 : 3) + '" style="fill:' + (a === 7 ? 'var(--c)' : 'var(--muted)') + '"/>'; });
    o += '<rect x="56" y="138" width="20" height="8" rx="2" style="' + f(a === 8) + '"/><rect x="78" y="132" width="8" height="20" rx="2" style="' + f(a === 8) + '"/>';
    return svg(300, 216, o, 'Tierische Zelle, hervorgehoben: ' + PHY.zelle[a][0]);
  });

  /* ---------- Osmose am roten Blutkörperchen ---------- */
  var OSM = [['Reines Wasser', 'Außen sind weniger gelöste Teilchen (hypoton). Wasser strömt <b>in</b> die Zelle, sie schwillt an und kann platzen.', 50, 1], ['0,9 % Kochsalz', 'Innen und außen gleich viel (isoton). Es strömt gleich viel Wasser hinein wie hinaus, die Form bleibt.', 38, 0], ['3 % Kochsalz', 'Außen sind mehr gelöste Teilchen (hyperton). Wasser strömt <b>aus</b> der Zelle, sie schrumpft.', 26, -1]];
  T.osmose = { start: { a: 1 }, html: function (s) {
    var x = OSM[s.a], r = x[2], o = '<rect x="4" y="4" width="292" height="162" rx="14" style="fill:color-mix(in oklab,' + BLAU + ' 12%,var(--surface));stroke:var(--line)"/>', i, w, d;
    for (i = 0; i < [0, 10, 28][s.a]; i++) o += '<circle cx="' + (18 + (i * 61) % 74 + (i % 2) * 192) + '" cy="' + (18 + (i * 37) % 134) + '" r="3.500" style="fill:var(--c)"/>';
    if (s.a < 2) o += '<circle cx="150" cy="85" r="' + r + '" style="fill:color-mix(in oklab,' + ROT + ' 55%,var(--surface));stroke:' + ROT + ';stroke-width:2.500"/>' + (s.a ? '<circle cx="150" cy="85" r="15" style="fill:color-mix(in oklab,' + ROT + ' 30%,var(--surface))"/>' : '');
    else { d = ''; for (i = 0; i < 20; i++) { w = i * Math.PI / 10; d += (i ? 'L' : 'M') + (150 + Math.cos(w) * (i % 2 ? 23 : 34)).toFixed(1) + ' ' + (85 + Math.sin(w) * (i % 2 ? 23 : 34)).toFixed(1); } o += '<path d="' + d + 'Z" style="fill:color-mix(in oklab,' + ROT + ' 65%,var(--surface));stroke:' + ROT + ';stroke-width:2;stroke-linejoin:round"/>'; }
    var bl = 'stroke:' + BLAU;
    if (x[3] > 0) o += pfeil(62, 85, 96, 85, bl) + pfeil(238, 85, 204, 85, bl);
    if (x[3] < 0) o += pfeil(112, 85, 76, 85, bl) + pfeil(188, 85, 224, 85, bl);
    if (!x[3]) o += pfeil(70, 76, 104, 76, bl) + pfeil(104, 96, 70, 96, bl);
    return klein('Ein rotes Blutkörperchen kommt in verschiedene Flüssigkeiten. Blaue Pfeile: Wasser.') + wahl(OSM, s.a) + svg(300, 170, o, 'Rotes Blutkörperchen in ' + x[0]) + satz(x[1]);
  } };

  /* ---------- Gelenk ---------- */
  bild('gelenk', 'So ist ein echtes Gelenk aufgebaut. Tippe auf einen Teil.', PHY.gelenk, function (a) {
    var kn = f(a === 4, '#B07A12');
    var o = '<path d="M112 4C116 40 112 60 100 78C92 96 110 104 150 104S208 96 200 78C188 60 184 40 188 4Z" style="' + kn + '"/><path d="M114 236C118 200 112 176 98 160C90 146 108 122 118 124Q150 136 182 124C192 122 210 146 202 160C188 176 182 200 186 236Z" style="' + kn + '"/>';
    o += pfad('M97 84C96 100 116 108 150 108S204 100 203 84', '', 'fill:none;stroke-linecap:round;stroke-width:9;stroke:' + (a === 0 ? 'var(--c)' : 'color-mix(in oklab,' + BLAU + ' 40%,var(--surface))'));
    o += pfad('M102 134Q112 121 122 124Q150 134 178 124Q188 121 198 134', '', 'fill:none;stroke-linecap:round;stroke-width:9;stroke:' + (a === 0 ? 'var(--c)' : 'color-mix(in oklab,' + BLAU + ' 40%,var(--surface))'));
    o += pfad('M92 104Q118 117 150 119T208 104', '', 'fill:none;stroke-linecap:round;stroke-width:5;stroke:' + (a === 1 ? 'var(--c)' : 'color-mix(in oklab,#FCC419 60%,var(--surface))'));
    o += pfad('M104 60C72 74 70 150 104 174M196 60C228 74 230 150 196 174', '', strich(a === 2, 4));
    o += pfad('M224 50L226 188M224 50L196 40M226 188L194 196', '', strich(a === 3, 7));
    return '<div class="pmittel">' + svg(300, 240, o, 'Gelenk im Schnitt, hervorgehoben: ' + PHY.gelenk[a][0]) + '</div>';
  });

  /* ---------- Wirbelsäule ---------- */
  var WS = [['Hals', 'Halswirbelsäule (HWS): <b>7</b> Wirbel, C1 bis C7. C1 heißt Atlas, C2 Axis. Krümmung nach vorne: Lordose.', 7, 20], ['Brust', 'Brustwirbelsäule (BWS): <b>12</b> Wirbel, Th1 bis Th12, mit Rippen verbunden. Krümmung nach hinten: Kyphose.', 12, 26], ['Lende', 'Lendenwirbelsäule (LWS): <b>5</b> große Wirbel, L1 bis L5. Lordose. Hier ist die Last am größten.', 5, 34], ['Kreuzbein', 'Os sacrum: <b>5</b> miteinander verwachsene Wirbel. Verbunden mit dem Becken. Kyphose.', 5, 30], ['Steißbein', 'Os coccygis: meist <b>3 bis 5</b> verkümmerte, verwachsene Wirbel.', 4, 13]];
  bild('wirbel', 'Fünf Abschnitte, von oben nach unten. Ansicht von der Seite, der Bauch ist links.', WS, function (a) {
    var o = '', y = 12, n = 0;
    WS.forEach(function (w, k) {
      for (var i = 0; i < w[2]; i++) {
        var h = [9, 10, 14, 9, 5][k], t = (i + 0.5) / w[2], x = 150 + [-10, 16, -14, 12, 6][k] * Math.sin(Math.PI * t);
        o += '<rect x="' + (x - w[3] / 2).toFixed(1) + '" y="' + y + '" width="' + w[3] + '" height="' + h + '" rx="3" style="' + f(a === k) + '"/>';
        if (k < 3) o += pfad('M' + (x + w[3] / 2).toFixed(1) + ' ' + (y + h / 2) + 'l14 5', '', strich(a === k, 3));
        y += h + (k < 3 ? 3 : 1); n++;
      }
    });
    return '<div class="phoch">' + svg(300, y + 6, o, 'Wirbelsäule von der Seite, hervorgehoben: ' + WS[a][0]) + '</div>';
  });

  /* ---------- Schädel von der Seite ---------- */
  bild('schaedel', 'Blick von links, das Gesicht schaut nach links.', PHY.schaedel, function (a) {
    var o = '';
    o += '<path d="M66 128C48 112 44 66 80 38C94 26 112 20 130 18C126 48 120 78 114 104L84 118Z" style="' + f(a === 0, BLAU) + '"/>';
    o += '<path d="M130 18C184 10 236 34 254 78L232 118C214 98 176 86 142 98L118 92C122 68 127 42 130 18Z" style="' + f(a === 1, '#E8590C') + '"/>';
    o += '<path d="M254 78C268 112 262 150 234 172L196 178L206 150L232 118Z" style="' + f(a === 3, '#AE3EC9') + '"/>';
    o += '<path d="M142 98C176 86 214 98 232 118L206 150L198 178C188 182 182 172 184 158L150 146L134 128Z" style="' + f(a === 2, '#FCC419') + '"/><circle cx="178" cy="150" r="6" style="fill:var(--surface);stroke:var(--muted);stroke-width:1.5"/>';
    o += '<path d="M118 92L142 98L134 128L118 134L108 116Z" style="' + f(a === 4, '#2F9E44') + '"/>';
    o += '<path d="M66 128L52 152L66 154L74 134Z" style="' + f(a === 6, ROT) + '"/>';
    o += '<path d="M74 134L66 154L58 172L62 184H116L122 160L96 150Z" style="' + f(a === 7, '#0C8599') + '"/>';
    o += '<path d="M96 150L122 160L170 148L168 140L120 144L110 128L98 136Z" style="' + f(a === 5, '#C2255C') + '"/>';
    o += '<ellipse cx="88" cy="132" rx="15" ry="14" style="fill:var(--surface);stroke:var(--muted);stroke-width:1.5"/>';
    o += '<path d="M64 192H118L146 188L160 158L174 160C176 188 168 212 146 222L82 234C68 234 62 214 64 192Z" style="' + f(a === 8, '#5C940D') + '"/>' + pfad('M64 188H118M74 184V192M84 184V192M94 184V192M104 184V192', '', 'fill:none;stroke:var(--muted);stroke-width:1.5');
    return svg(300, 240, o, 'Schädel von der Seite, hervorgehoben: ' + PHY.schaedel[a][0]);
  });

  /* ---------- Handknochen, rechte Hand, Handfläche zum Betrachter, Daumen rechts ---------- */
  function strahl(x1, y1, x2, y2, w, an) { return pfad('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, '', strich(an, w)); }
  bild('hand', 'Rechte Hand, die Handfläche zeigt zu dir, die Finger nach oben.', PHY.hand, function (a) {
    var o = '', F = [[104, 214, 84, 160, 72, [128, 104, 84]], [130, 206, 120, 146, 0, [108, 76, 50]], [153, 202, 152, 138, 0, [98, 62, 34]], [176, 204, 184, 144, 0, [106, 74, 46]]];
    F.forEach(function (r) {
      var dx = (r[2] - r[0]) / (r[1] - r[3]), y = r[3] - 9, x = r[2] + dx * 9;
      o += strahl(r[0], r[1], r[2], r[3], 9, a === 8);
      r[5].forEach(function (z) { var nx = r[2] + dx * (r[3] - z); o += strahl(x.toFixed(1), y, nx.toFixed(1), z, 8, a === 9); x = nx + dx * 10; y = z - 10; });
    });
    o += strahl(208, 222, 232, 184, 10, a === 8) + strahl(238, 174, 250, 152, 9, a === 9) + strahl(255, 142, 262, 126, 9, a === 9);
    [[182, 262, 15, 11], [154, 268, 13, 11], [128, 264, 12, 11], [112, 256, 8, 8], [196, 238, 12, 10], [174, 232, 10, 9], [149, 236, 14, 16], [119, 235, 14, 13]].forEach(function (k, i) { o += '<ellipse cx="' + k[0] + '" cy="' + k[1] + '" rx="' + k[2] + '" ry="' + k[3] + '" style="' + f(a === i, i < 4 ? BLAU : '#E8590C') + '"/>'; });
    o += '<path d="M146 284Q170 278 198 282L196 322H156Z" style="' + f(false) + '"/><path d="M118 284Q128 280 138 284L138 322H122Z" style="' + f(false) + '"/>' + txt(177, 308, 'Radius', '') + txt(114, 308, 'Ulna', '', 'end');
    return '<div class="phoch">' + svg(300, 326, o, 'Handknochen, hervorgehoben: ' + PHY.hand[a][0]) + '</div>';
  });

  /* ---------- Fußknochen, rechter Fuß von oben, große Zehe links ---------- */
  bild('fuss', 'Rechter Fuß von oben, die große Zehe liegt links (innen).', PHY.fuss, function (a) {
    var o = '<path d="M134 236C130 268 132 304 154 308S186 292 184 262L178 226Z" style="' + f(a === 1, '#5C940D') + '"/><path d="M128 196C124 214 128 240 142 250S170 246 170 224L164 196Z" style="' + f(a === 0, ROT) + '"/><path d="M120 176H166L164 194Q144 204 124 194Z" style="' + f(a === 2, BLAU) + '"/><path d="M172 158L198 164L194 212L176 226L168 196Z" style="' + f(a === 3, '#AE3EC9') + '"/>';
    [[116, 24], [137, 17], [154, 16]].forEach(function (k) { o += '<rect x="' + (k[0] - 4) + '" y="146" width="' + (k[1] - 1) + '" height="27" rx="5" style="' + f(a === 4, '#FCC419') + '"/>'; });
    [[121, 136, 108, 88, 12], [141, 136, 134, 80, 8], [158, 137, 156, 84, 8], [177, 146, 180, 94, 8], [192, 152, 202, 106, 8]].forEach(function (r, i) {
      o += strahl(r[0], r[1], r[2], r[3], r[4], a === 5);
      var Z = i ? [[14, 28], [39, 46], [57, 61]] : [[14, 32], [46, 62]], dx = (r[2] - r[0]) / (r[1] - r[3]);
      Z.forEach(function (z) { o += strahl((r[2] + dx * z[0]).toFixed(1), r[3] - z[0], (r[2] + dx * z[1]).toFixed(1), r[3] - z[1], i ? 7 : 11, a === 6); });
    });
    return '<div class="phoch">' + svg(300, 316, o + txt(60, 170, 'innen', 'g-m') + txt(246, 170, 'außen', 'g-m'), 'Fußknochen, hervorgehoben: ' + PHY.fuss[a][0]) + '</div>';
  });

  /* ---------- Sarkomer: Filamente gleiten, kein Filament wird kürzer ---------- */
  T.sarkomer = { start: { k: 0 }, html: function (s) {
    var d = s.k * 9, l = 20 + d, r = 280 - d, o = '', i, j;
    o += '<rect x="86" y="20" width="128" height="104" rx="6" style="fill:color-mix(in oklab,var(--c) 10%,var(--surface))"/>';
    for (i = 0; i < 4; i++) { var y = 34 + i * 26; o += pfad('M' + l + ' ' + y + 'H' + (l + 96) + 'M' + r + ' ' + y + 'H' + (r - 96), '', 'fill:none;stroke:' + BLAU + ';stroke-width:4;stroke-linecap:round'); }
    for (i = 0; i < 3; i++) { var z = 47 + i * 26; o += pfad('M88 ' + z + 'H212', '', 'fill:none;stroke:' + ROT + ';stroke-width:7;stroke-linecap:round'); for (j = 0; j < 4; j++) o += pfad('M' + (98 + j * 12) + ' ' + z + 'l-5 -8M' + (202 - j * 12) + ' ' + z + 'l5 8', '', 'stroke:' + ROT + ';stroke-width:2.500;fill:none'); }
    o += pfad('M' + l + ' 20V124M' + r + ' 20V124', '', 'stroke:var(--ink);stroke-width:5;stroke-linecap:round;fill:none') + txt(l, 144, 'Z', 'g-b') + txt(r, 144, 'Z', 'g-b') + txt(150, 144, 'A-Bande', 'g-b');
    return klein('Verkürze den Muskel. <b style="color:' + BLAU + '">Blau: Aktin</b>, <b style="color:' + ROT + '">rot: Myosin</b>.') + svg(300, 152, o, 'Sarkomer, Verkürzung Stufe ' + s.k + ' von 4') + regler('Kraft', 'k', s.k, 0, 4) +
      satz(s.k === 0 ? 'Entspannt: Zwischen den Aktinfäden ist in der Mitte eine Lücke (H-Zone).' : s.k < 4 ? 'Die Z-Linien rücken zusammen. Die Fäden <b>gleiten ineinander</b>.' : 'Stark verkürzt: Die H-Zone ist fast weg. Die <b>A-Bande ist gleich breit</b> geblieben, denn kein Faden wurde kürzer.');
  } };

  /* ---------- Nervenzelle ---------- */
  bild('neuron', 'Das Signal läuft von links nach rechts. Tippe auf einen Teil.', PHY.neuron, function (a) {
    var o = '', i, d = strich(a === 0, 5);
    o += pfad('M58 72L30 34M38 45L18 44M58 72L20 78M58 72L28 112M37 100L16 104M58 72L62 24M61 40L78 26M58 72L64 122', '', d);
    o += pfad('M78 72H238', '', strich(a === 3, 6));
    for (i = 0; i < 4; i++) o += '<rect x="' + (104 + i * 34) + '" y="62" width="27" height="20" rx="9" style="' + f(a === 4, '#FCC419') + '"/>';
    if (a === 5) for (i = 0; i < 3; i++) o += pfad('M' + (134.5 + i * 34) + ' 94V84M' + (134.5 + i * 34) + ' 50V60', 'g-c', 'stroke-width:3') + '<rect x="' + (131.5 + i * 34) + '" y="67" width="6" height="10" style="fill:var(--c)"/>';
    o += '<circle cx="58" cy="72" r="24" style="' + f(a === 1, '#7048E8') + '"/><circle cx="58" cy="72" r="8" style="fill:' + (a === 1 ? 'var(--surface)' : 'var(--muted)') + '"/>';
    o += '<path d="M79 60L96 68V76L79 84Z" style="' + f(a === 2, '#7048E8') + '"/>';
    [32, 72, 112].forEach(function (y) { o += pfad('M238 72Q256 72 270 ' + y, '', strich(a === 3, 4)) + '<circle cx="276" cy="' + y + '" r="9" style="' + f(a === 6, '#7048E8') + '"/>'; });
    return svg(300, 134, o, 'Nervenzelle, hervorgehoben: ' + PHY.neuron[a][0]);
  });

  /* ---------- Aktionspotential mit Reizstärke ---------- */
  var AP = ['Ruhe: Innen ist es negativer als außen, etwa −70 mV. Kalium ist innen hoch, Natrium außen.', 'Depolarisation: Spannungsgesteuerte Natriumkanäle gehen auf, <b>Natrium strömt ein</b>. Kurz wird es innen positiv.', 'Repolarisation: Natriumkanäle schließen, <b>Kalium strömt aus</b>. Es wird innen wieder negativ.', 'Hyperpolarisation: Kurz ist es negativer als in Ruhe. Die Zelle ist jetzt schwerer erregbar (Refraktärzeit).'];
  T.aktion = { start: { r: 4, a: 0 }, html: function (s) {
    var ok = s.r >= 3, d = ok ? 'M40 130H92C104 130 108 118 114 104C122 60 126 32 134 32C144 32 150 100 162 136C170 158 186 146 206 132C214 130 230 130 292 130' : 'M40 130H92C104 130 108 ' + (130 - s.r * 14) + ' 118 ' + (130 - s.r * 7) + 'C128 130 140 130 160 130H292';
    var F = [[40, 92], [104, 134], [134, 164], [164, 212]][s.a];
    var o = (ok ? '<rect x="' + F[0] + '" y="14" width="' + (F[1] - F[0]) + '" height="150" style="fill:color-mix(in oklab,var(--c) 24%,transparent)"/>' : '') + pfad('M40 14V164H294', 'g-l') + pfad('M40 106H294', 'g-c2', 'stroke-dasharray:6 5') + txt(292, 98, 'Schwelle', 'g-xc2', 'end') +
      txt(34, 37, '+30', '', 'end') + txt(34, 73, '0', '', 'end') + txt(34, 135, '−70', '', 'end') + txt(292, 182, 'Zeit (etwa 1 bis 2 ms)', 'g-m', 'end') + txt(4, 182, 'mV', 'g-m', 'start') + pfad(d, 'g-c', 'stroke-width:4');
    return klein('Verändere die Reizstärke. Danach geh die Phasen durch.') + regler('Reiz', 'r', s.r, 1, 5) + svg(300, 188, o, ok ? 'Verlauf eines Aktionspotentials' : 'Unterschwelliger Reiz ohne Aktionspotential') +
      (ok ? '<div class="pchips">' + chips('a', ['Ruhe', 'Depolarisation', 'Repolarisation', 'Hyperpolarisation'], s.a, function (x) { return x; }) + '</div>' : '') +
      satz(ok ? AP[s.a] + (s.r === 5 && !s.a ? ' Der stärkere Reiz macht das Signal <b>nicht größer</b>.' : '') : 'Der Reiz erreicht die Schwelle nicht. Es entsteht <b>kein</b> Aktionspotential: Alles oder nichts.');
  } };

  /* ---------- Synapse ---------- */
  var SYN = [['1 Signal', 'Das Aktionspotential erreicht das Endknöpfchen.'], ['2 Calcium', 'Calciumkanäle öffnen sich, Calcium strömt ins Endknöpfchen ein.'], ['3 Ausschüttung', 'Die Bläschen verschmelzen mit der Membran und geben den Botenstoff in den Spalt ab.'], ['4 Bindung', 'Der Botenstoff bindet an Rezeptoren der nächsten Zelle. Ionenkanäle öffnen sich.'], ['5 Ende', 'Der Botenstoff wird abgebaut oder wieder aufgenommen. Die Synapse ist wieder bereit.']];
  bild('synapse', 'Geh die Schritte der Reihe nach durch.', SYN, function (a) {
    var o = '<path d="M132 4V44C132 62 72 66 72 100C72 124 92 128 150 128S228 124 228 100C228 66 168 62 168 44V4Z" style="fill:color-mix(in oklab,#7048E8 16%,var(--surface));stroke:var(--muted);stroke-width:2"/><path d="M40 162H260Q276 162 276 178V206H24V178Q24 162 40 162Z" style="fill:color-mix(in oklab,var(--c) 14%,var(--surface));stroke:var(--muted);stroke-width:2"/>';
    var V = a < 2 ? [[110, 88], [140, 80], [170, 88], [196, 98], [126, 106], [160, 106]] : [[118, 88], [180, 88], [120, 118], [150, 120], [180, 118]];
    V.forEach(function (p) { var auf = a >= 2 && p[1] > 110; o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="10" style="fill:var(--surface);stroke:var(--c);stroke-width:2"/>'; for (var i = 0; i < 3; i++) if (!auf || a === 2) o += '<circle cx="' + (p[0] - 4 + i * 4) + '" cy="' + (p[1] + (i % 2 ? 3 : -2)) + '" r="2" style="fill:var(--c)"/>'; });
    for (var i = 0; i < 5; i++) o += '<path d="M' + (86 + i * 32) + ' 168V157h4v5h6v-5h4v11Z" style="fill:' + (a === 3 ? 'var(--c)' : 'var(--muted)') + '"/>';
    if (a === 2) for (i = 0; i < 9; i++) o += '<circle cx="' + (102 + i * 12) + '" cy="' + (138 + (i % 3) * 5) + '" r="3" style="fill:var(--c)"/>';
    if (a === 3) for (i = 0; i < 5; i++) o += '<circle cx="' + (93 + i * 32) + '" cy="157" r="4" style="fill:var(--ink)"/>' + pfeil(93 + i * 32, 172, 93 + i * 32, 192, 'stroke-width:2.500');
    if (a === 4) o += pfeil(200, 152, 240, 128) + pfeil(100, 152, 60, 128);
    if (a === 0) o += pfeil(150, 8, 150, 58);
    if (a === 1) o += pfeil(40, 96, 90, 96) + pfeil(260, 96, 210, 96) + txt(36, 86, 'Ca²⁺', 'g-b') + txt(264, 86, 'Ca²⁺', 'g-b');
    return svg(300, 210, o, 'Synapse: ' + SYN[a][0]);
  });

  /* ---------- Gehirn von der Seite ---------- */
  bild('hirn', 'Blick von links, das Gesicht wäre links. Tippe auf einen Teil.', PHY.hirn, function (a) {
    var o = '<path d="M176 160C172 176 178 190 184 216H206C204 192 206 178 210 160Z" style="' + f(a === 5) + '"/><path d="M196 152C204 142 252 138 262 154C268 172 244 188 222 184C206 180 196 168 196 152Z" style="' + f(a === 4, '#2F9E44') + '"/>';
    if (1) o += pfad('M204 160Q230 152 258 160M208 170Q232 164 254 172', '', 'fill:none;stroke:var(--surface);stroke-width:2');
    o += '<path d="M142 14C84 12 28 44 24 92C22 118 40 130 66 126C84 124 96 112 118 104L150 92C152 64 150 40 142 14Z" style="' + f(a === 0, BLAU) + '"/>';
    o += '<path d="M142 14C196 12 236 34 254 66L214 104L150 92C152 64 150 40 142 14Z" style="' + f(a === 1, '#E8590C') + '"/>';
    o += '<path d="M254 66C274 92 280 122 268 146C250 138 226 140 212 144L214 104Z" style="' + f(a === 3, '#AE3EC9') + '"/>';
    o += '<path d="M66 126C84 124 96 112 118 104L150 92L214 104L212 144C184 152 150 170 112 166C78 162 60 142 66 126Z" style="' + f(a === 2, '#FCC419') + '"/>';
    return svg(300, 220, o, 'Gehirn von der Seite, hervorgehoben: ' + PHY.hirn[a][0]);
  });

  /* ---------- Reflexbogen am Rückenmarkquerschnitt ---------- */
  bild('reflex', 'Kniesehnenreflex am Querschnitt des Rückenmarks. Oben ist hinten (dorsal).', PHY.reflex, function (a) {
    var o = '<ellipse cx="196" cy="86" rx="90" ry="70" style="fill:color-mix(in oklab,var(--ink) 6%,var(--surface));stroke:var(--muted);stroke-width:2"/><path d="M160 34C168 40 176 66 184 78H208C216 66 224 40 232 34C240 40 236 66 226 84C236 100 252 118 240 130C224 136 214 112 206 96H186C178 112 168 136 152 130C140 118 156 100 166 84C156 66 152 40 160 34Z" style="fill:color-mix(in oklab,var(--ink) 26%,var(--surface));stroke:none"/>';
    o += pfad('M34 168C40 110 50 44 88 36C116 30 140 34 158 46', '', strich(a === 1, 5)) + '<circle cx="92" cy="28" r="9" style="' + f(a === 1, '#7048E8') + '"/>';
    o += pfad('M158 46C176 62 172 90 160 106', '', strich(a === 2, 5));
    o += '<circle cx="156" cy="116" r="9" style="' + f(a === 2, '#7048E8') + '"/>';
    o += pfad('M148 122C116 142 92 150 66 176', '', strich(a === 3, 5));
    o += '<path d="M14 184C30 166 78 170 98 192C78 212 30 212 14 184Z" style="' + f(a === 4 || a === 0, ROT) + '"/>' + txt(56, 196, 'Muskel', 'g-b' + (a === 4 || a === 0 ? ' pdruck' : ''));
    o += txt(196, 176, 'Rückenmark', 'g-m') + txt(196, 38, 'hinten', 'g-m') + txt(196, 142, 'vorne', 'g-m');
    return svg(300, 214, o, 'Reflexbogen, Schritt ' + PHY.reflex[a][0]);
  });

  /* ---------- Herz: Klappen in den vier Phasen ---------- */
  bild('herz', 'Vereinfachtes Herz. Links im Bild liegt die rechte Herzhälfte, weil du von vorne schaust.', PHY.herz, function (a) {
    var seg = a === 0, tas = a === 2, eng = a === 1 || a === 2, o = '';
    [[0, BLAU], [1, ROT]].forEach(function (h) {
      var x = h[0] ? 156 : 24, q = function (p) { return h[0] ? 300 - p : p; }, st = 'fill:color-mix(in oklab,' + h[1] + ' ' + (eng ? 48 : 30) + '%,var(--surface));stroke:' + h[1] + ';stroke-width:' + (eng ? 5 : 2.5);
      o += '<rect x="' + x + '" y="60" width="120" height="50" rx="14" style="fill:color-mix(in oklab,' + h[1] + ' 26%,var(--surface));stroke:' + h[1] + ';stroke-width:2.500"/><rect x="' + x + '" y="122" width="120" height="84" rx="18" style="' + st + '"/>';
      /* Arterie außen an der Kammer */
      o += pfad('M' + q(8) + ' 146V20', '', 'fill:none;stroke:color-mix(in oklab,' + h[1] + ' 45%,var(--surface));stroke-width:14') + pfad('M' + q(8) + ' 146H' + q(28), '', 'fill:none;stroke:color-mix(in oklab,' + h[1] + ' 45%,var(--surface));stroke-width:14');
      /* Segelklappe */
      o += '<rect x="' + (q(84) - 20) + '" y="108" width="40" height="16" style="fill:var(--surface)"/>' + pfad(seg ? 'M' + (q(84) - 18) + ' 112l5 18M' + (q(84) + 18) + ' 112l-5 18' : 'M' + (q(84) - 19) + ' 113L' + q(84) + ' 120L' + (q(84) + 19) + ' 113', '', 'fill:none;stroke:var(--ink);stroke-width:4;stroke-linecap:round;stroke-linejoin:round');
      if (seg) o += pfeil(q(84), 88, q(84), 152, 'stroke:' + h[1]);
      /* Taschenklappe */
      o += pfad(tas ? 'M' + (q(8) - 7) + ' 100v-14M' + (q(8) + 7) + ' 100v-14' : 'M' + (q(8) - 7) + ' 90l7 7l7 -7', '', 'fill:none;stroke:var(--ink);stroke-width:4;stroke-linecap:round;stroke-linejoin:round');
      if (tas) o += pfeil(q(8), 72, q(8), 24, 'stroke:' + h[1]) + pfeil(q(70), 176, q(34), 152, 'stroke:' + h[1]);
      o += txt(q(76), 80, h[0] ? 'li. Vorhof' : 're. Vorhof', 'g-b') + txt(q(76), 196, h[0] ? 'li. Kammer' : 're. Kammer', 'g-b');
      o += txt(h[0] ? 282 : 18, 48, h[0] ? 'Aorta' : 'Lungenarterie', '', h[0] ? 'end' : 'start');
    });
    return svg(300, 214, o, 'Herz in der Phase ' + PHY.herz[a][0] + ': Segelklappen ' + (seg ? 'offen' : 'zu') + ', Taschenklappen ' + (tas ? 'offen' : 'zu'));
  });

  /* ---------- Herzminutenvolumen ---------- */
  T.hmv = { start: { f: 7, v: 7 }, html: function (s) {
    var F = s.f * 10, V = s.v * 10, m = F * V / 1000;
    return klein('Stelle Puls und Schlagvolumen ein.') + '<div class="pregler">' + regler('Puls', 'f', s.f, 5, 19, F) + regler('Schlag (ml)', 'v', s.v, 5, 12, V) + '</div>' +
      '<p class="wgross pzeile">' + F + ' · ' + V + ' ml = ' + String(m.toFixed(1)).replace('.', ',') + ' l/min</p>' +
      satz(m < 4 ? 'Das ist wenig, sogar für Ruhe.' : m <= 6.5 ? 'So viel pumpt ein Herz etwa in <b>Ruhe</b>.' : m <= 14 ? 'So viel braucht der Körper bei <b>leichter bis mittlerer Belastung</b>.' : 'Das schafft das Herz nur bei <b>starker Belastung</b>.');
  } };

  /* ---------- Blutröhrchen nach dem Zentrifugieren ---------- */
  var BL = [['Plasma', 'Etwa 55 %: Wasser (rund 90 %), Proteine wie Albumin und Gerinnungsfaktoren, Salze, Glukose, Hormone.'], ['Weiße Zellen und Plättchen', 'Eine dünne Schicht, unter 1 %: Leukozyten zur Abwehr, Thrombozyten für die Blutstillung.'], ['Rote Zellen', 'Etwa 45 % (Hämatokrit; bei Frauen im Schnitt etwas niedriger): Erythrozyten mit Hämoglobin.']];
  bild('blut', 'Blut nach dem Zentrifugieren: Schweres sinkt nach unten.', BL, function (a) {
    var o = '<path d="M112 10V186Q112 214 150 214T188 186V10" style="fill:var(--surface)"/>';
    o += '<path d="M112 34H188V122H112Z" style="' + f(a === 0, '#FCC419').replace('16%', '50%') + '"/><path d="M112 122H188V132H112Z" style="' + f(a === 1).replace('16%', '8%') + '"/><path d="M112 132H188V186Q188 214 150 214T112 186Z" style="' + f(a === 2, ROT).replace('16%', '60%') + '"/>';
    o += pfad('M112 10V186Q112 214 150 214T188 186V10M104 10H196', 'g-l', 'stroke-width:3') + txt(200, 82, '55 %', 'g-b', 'start') + txt(200, 132, 'unter 1 %', 'g-b', 'start') + txt(200, 180, '45 %', 'g-b', 'start');
    return svg(300, 222, o, 'Blutröhrchen, hervorgehoben: ' + BL[a][0]);
  });

  /* ---------- Lungenvolumina ---------- */
  bild('lunge', 'Atemkurve: hinauf heißt einatmen, hinunter ausatmen. Richtwerte für Erwachsene.', PHY.lunge, function (a) {
    /* 1 Liter = 30 Einheiten, 0 l bei y = 190 */
    var Y = function (l) { return 190 - l * 30; }, B = [[2.5, 3], [3, 6], [1.2, 2.5], [0, 1.2], [1.2, 6], [0, 6]][a], o = '';
    o += '<rect x="34" y="' + Y(B[1]) + '" width="258" height="' + (B[1] - B[0]) * 30 + '" style="fill:color-mix(in oklab,var(--c) 28%,transparent)"/>';
    o += pfad('M34 6V190H292', 'g-l');
    [0, 1, 2, 3, 4, 5, 6].forEach(function (l) { o += txt(26, Y(l) + 5, l, '', 'end') + pfad('M30 ' + Y(l) + 'H34', 'g-l'); });
    var d = 'M36 ' + Y(2.5), x = 36; for (var i = 0; i < 3; i++) { d += 'C' + (x + 8) + ' ' + Y(2.5) + ' ' + (x + 8) + ' ' + Y(3) + ' ' + (x + 16) + ' ' + Y(3) + 'S' + (x + 24) + ' ' + Y(2.5) + ' ' + (x + 32) + ' ' + Y(2.5); x += 32; }
    d += 'C' + (x + 14) + ' ' + Y(2.5) + ' ' + (x + 14) + ' ' + Y(6) + ' ' + (x + 32) + ' ' + Y(6) + 'S' + (x + 52) + ' ' + Y(1.2) + ' ' + (x + 72) + ' ' + Y(1.2) + 'S' + (x + 92) + ' ' + Y(2.5) + ' ' + (x + 104) + ' ' + Y(2.5); x += 104;
    d += 'C' + (x + 8) + ' ' + Y(2.5) + ' ' + (x + 8) + ' ' + Y(3) + ' ' + (x + 16) + ' ' + Y(3) + 'S' + (x + 24) + ' ' + Y(2.5) + ' ' + (x + 32) + ' ' + Y(2.5);
    return svg(300, 212, o + pfad(d, 'g-c', 'stroke-width:3.500') + txt(292, 208, 'Zeit', 'g-m', 'end') + txt(40, 16, 'Liter', 'g-m', 'start'), 'Atemkurve, hervorgehoben: ' + PHY.lunge[a][0]);
  });

  /* ---------- Nephron ---------- */
  bild('nephron', 'Der Weg des Harns durch ein Nephron. Tippe der Reihe nach.', PHY.nephron, function (a) {
    var o = '<rect x="4" y="96" width="292" height="126" rx="10" style="fill:color-mix(in oklab,var(--ink) 7%,var(--surface))"/>' + txt(12, 20, 'Rinde', 'g-m', 'start') + txt(12, 214, 'Mark', 'g-m', 'start');
    o += pfad('M66 54C82 54 82 26 96 26S108 58 122 58S132 82 132 96', '', strich(a === 1, 8));
    o += pfad('M132 96V178Q132 194 146 194T160 178V96', '', strich(a === 2, 7));
    o += pfad('M160 96C160 72 172 70 182 58S196 28 210 28S224 46 244 46', '', strich(a === 3, 8));
    o += pfad('M244 20V214', '', strich(a === 4, 11));
    o += '<circle cx="50" cy="54" r="23" style="' + f(a === 0, ROT) + '"/>' + pfad('M38 46q8 -10 14 0t12 2M38 58q8 10 14 0t10 2', '', 'fill:none;stroke:' + (a === 0 ? 'var(--surface)' : ROT) + ';stroke-width:3.500;stroke-linecap:round');
    return svg(300, 226, o, 'Nephron, hervorgehoben: ' + PHY.nephron[a][0]);
  });

  /* ---------- Energie: Anteil mit und ohne Sauerstoff ---------- */
  var EN = [['100-m-Sprint', 'Energie kommt vor allem aus gespeichertem ATP, <b>Kreatinphosphat</b> und rascher Glykolyse. Für den Aufbau mit Sauerstoff reicht die Zeit nicht.', 10], ['400-m-Lauf', 'Viel <b>anaerobe Glykolyse</b>: schnell, aber es entsteht Laktat.', 40], ['5-km-Lauf', 'Fast alles <b>aerob</b>, überwiegend aus Kohlenhydraten.', 95], ['Wandern', 'Aerob, mit einem hohen Anteil aus <b>Fett</b>.', 99]];
  bild('energie', 'Woher kommt die Energie? Anteile stark gerundet.', EN, function (a) {
    var w = EN[a][2] * 2.92;
    return svg(300, 92, '<rect x="4" y="30" width="292" height="34" rx="8" style="fill:color-mix(in oklab,' + ROT + ' 45%,var(--surface))"/><rect x="4" y="30" width="' + w + '" height="34" rx="8" style="fill:color-mix(in oklab,' + BLAU + ' 55%,var(--surface))"/>' + txt(4, 20, 'mit O₂: ' + EN[a][2] + ' %', 'g-b', 'start') + txt(296, 84, 'ohne O₂: ' + (100 - EN[a][2]) + ' %', 'g-b', 'end'), 'aerob ' + EN[a][2] + ' Prozent');
  });

  var css = document.createElement('style');
  css.textContent = [
    '.pchips .wchips{gap:6px}.pchips .wchips button{font-size:.95rem;min-height:44px;padding:4px 9px}',
    '.phoch{max-width:290px;margin:0 auto}.pmittel{max-width:320px;margin:0 auto}',
    '.pregler .wreg{grid-template-columns:6.2em 44px 2.4em 44px}.panel .pzeile{font-size:clamp(1.15rem,5.4vw,1.6rem);line-height:1.5;margin-top:12px}',
    '#wid .pdruck{fill:var(--surface)}'
  ].join('\n');
  document.head.appendChild(css);
})();
