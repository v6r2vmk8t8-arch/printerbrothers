/* Printer Brothers – Lernlandkarte: Grafiken für den Lernstoff
   Im Lernstoff-HTML:  <div class="fig" data-g="NAME" data-a='{JSON}'>Bildunterschrift</div>
   lernkit.js ersetzt das beim Anzeigen durch eine SVG-Grafik (LG[NAME](args)).
   Farben über CSS: --c (Fachfarbe), --g2 (Zweitfarbe), --ink, --muted, --line, --surface.
   Alle Maße in SVG-Einheiten, die Grafik skaliert mit der Breite. */
(function () {
  'use strict';
  var uid = 0;
  var f1 = function (v) { return Math.round(v * 10) / 10; };
  var num = function (v) {                     // 1.5 → "1,5", −3 → "−3"
    var s = String(Math.round(v * 1000) / 1000).replace('.', ',');
    return s.charAt(0) === '-' ? '−' + s.slice(1) : s;
  };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- Grundformen ---------- */
  function L(x1, y1, x2, y2, c) { return '<line class="' + (c || 'g-l') + '" x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '"/>'; }
  function R(x, y, w, h, c, rx) { return '<rect class="' + (c || 'g-l') + '" x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function C(x, y, r, c) { return '<circle class="' + (c || 'g-l') + '" cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '"/>'; }
  function P(d, c) { return '<path class="' + (c || 'g-l') + '" d="' + d + '"/>'; }
  function T(x, y, s, c, a) { return '<text class="' + (c || 'g-x') + '" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + (a || 'middle') + '">' + s + '</text>'; }
  function FR(x, y, z, n, c) {               // gestapelter Bruch, (x,y) = Mitte des Bruchstrichs
    c = c || 'g-x';
    var w = Math.max(String(z).length, String(n).length) * 8 + 6;
    return T(x, y - 4, z, c) + L(x - w / 2, y, x + w / 2, y, 'g-l g-thin') + T(x, y + 14, n, c);
  }
  function head(x2, y2, ang, c) {             // offene Pfeilspitze
    var a1 = ang + Math.PI * 0.84, a2 = ang - Math.PI * 0.84, s = 8;
    return P('M' + f1(x2 + Math.cos(a1) * s) + ' ' + f1(y2 + Math.sin(a1) * s) + 'L' + f1(x2) + ' ' + f1(y2) + 'L' + f1(x2 + Math.cos(a2) * s) + ' ' + f1(y2 + Math.sin(a2) * s), c || 'g-l');
  }
  function A(x1, y1, x2, y2, c) { return L(x1, y1, x2, y2, c) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), c); }
  function arc(x1, x2, y, h, c) {             // Sprungbogen über einer Achse
    var mx = (x1 + x2) / 2, cy = y - h * 2;
    return P('M' + f1(x1) + ' ' + f1(y) + 'Q' + f1(mx) + ' ' + f1(cy) + ' ' + f1(x2) + ' ' + f1(y), c) + head(x2, y, Math.atan2(y - cy, x2 - mx), c);
  }
  function sector(cx, cy, r, a0, a1, c) {
    var p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
    return P('M' + f1(cx) + ' ' + f1(cy) + 'L' + f1(p0[0]) + ' ' + f1(p0[1]) + 'A' + r + ' ' + r + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + f1(p1[0]) + ' ' + f1(p1[1]) + 'Z', c);
  }
  function svg(w, h, body, label) {
    return '<svg class="g" viewBox="0 0 ' + w + ' ' + h + '" role="img"' + (label ? ' aria-label="' + esc(label) + '"' : '') + ' style="max-width:' + w + 'px">' + body + '</svg>';
  }
  function frac(s) { var m = String(s).split('/'); return { z: +m[0], n: +m[1] }; }

  var LG = {};

  /* ======================= MATHEMATIK ======================= */

  /* Bruchkreise: {f:["3/4","5/8"]} */
  LG['bruch-kreis'] = function (a) {
    var list = a.f || ['3/4'], r = 46, w = list.length * 130, s = '';
    list.forEach(function (fs, i) {
      var q = frac(fs), cx = 65 + i * 130, cy = 60;
      for (var k = 0; k < q.n; k++) {
        var a0 = -Math.PI / 2 + k * 2 * Math.PI / q.n, a1 = a0 + 2 * Math.PI / q.n;
        s += q.n === 1 ? C(cx, cy, r, k < q.z ? 'g-f g-l' : 'g-s g-l') : sector(cx, cy, r, a0, a1, (k < q.z ? 'g-f' : 'g-s') + ' g-l');
      }
      s += FR(cx, 138, q.z, q.n, 'g-x g-b');
    });
    return svg(w, 165, s);
  };

  /* Bruchteil einer Menge: g Gruppen zu je m Punkten, z Gruppen gefärbt: {g:5,z:2,m:6} */
  LG['bruch-menge'] = function (a) {
    var s = '', sp = Math.ceil(a.m / 2), bw = sp * 20 + 12, gap = 6;
    for (var i = 0; i < a.g; i++) {
      var x = 2 + i * (bw + gap), an = i < a.z;
      s += '<rect class="' + (an ? 'g-s g-c' : 'g-w g-l g-grid') + '" x="' + x + '" y="2" width="' + bw + '" height="52" rx="10"/>';
      for (var k = 0; k < a.m; k++) s += C(x + 16 + (k % sp) * 20, 18 + Math.floor(k / sp) * 20, 7, an ? 'g-f g-l' : 'g-w g-l');
    }
    return svg(a.g * (bw + gap), 56, s, a.z + ' von ' + a.g + ' Gruppen zu je ' + a.m);
  };

  /* Bruchbalken untereinander: {r:["2/3","4/6"], t:["","erweitert mit 2"]} */
  LG['bruch-balken'] = function (a) {
    var rows = a.r || ['1/2'], W = a.t ? 270 : 330, x0 = 62, s = '', h = 34, gap = 58;
    rows.forEach(function (fs, i) {
      var q = frac(fs), y = 18 + i * gap, cw = W / q.n;
      for (var k = 0; k < q.n; k++) s += R(x0 + k * cw, y, cw, h, (k < q.z ? 'g-f' : 'g-s') + ' g-l');
      s += FR(30, y + h / 2 + 1, q.z, q.n, 'g-x g-b');
      if (a.t && a.t[i]) s += T(x0 + W + 12, y + h / 2 + 5, esc(a.t[i]), 'g-x g-m', 'start');
    });
    if (a.mark) { var mx = x0 + W * a.mark; s += L(mx, 8, mx, 18 + (rows.length - 1) * gap + h + 10, 'g-c g-d'); }
    return svg(a.t ? 470 : 410, 18 + (rows.length - 1) * gap + h + 18, s);
  };

  /* Zahlenstrahl: {a,b,t,l, n?(Nenner für Bruch-Beschriftung), p:[[wert,"Text"]], j:[[von,bis,"Text"]], leer?:true, w?} */
  LG['zahlenstrahl'] = function (a) {
    var W = a.w || 560, m = 34, lo = a.a, hi = a.b, jumps = a.j || [], pts = a.p || [];
    var top = jumps.length ? 64 : 22, y = top + 14, H = y + (a.n ? 56 : 40);
    var X = function (v) { return m + (v - lo) / (hi - lo) * (W - 2 * m - 14); };
    var s = A(m - 10, y, W - 8, y, 'g-l');
    if (!a.leer) {
      var steps = Math.round((hi - lo) / a.t);
      for (var i = 0; i <= steps; i++) {
        var v = lo + i * a.t, major = Math.abs((v - lo) / a.l - Math.round((v - lo) / a.l)) < 1e-6, x = X(v);
        s += L(x, y - (major ? 8 : 5), x, y + (major ? 8 : 5), major ? 'g-l' : 'g-l g-thin');
        if (a.n && Math.abs(v - Math.round(v)) > 1e-6) s += FR(x, y + 30, Math.round(v * a.n), a.n, 'g-x g-s13');
        else if (major) s += T(x, y + 26, num(v), 'g-x');
      }
    }
    jumps.forEach(function (j) {
      var x1 = X(j[0]), x2 = X(j[1]), hh = Math.min(26, 10 + Math.abs(x2 - x1) * 0.12);
      s += arc(x1, x2, y - 2, hh, 'g-c');
      if (j[2]) s += T((x1 + x2) / 2, y - hh * 1.1 - 12, esc(j[2]), 'g-x g-xc');
    });
    pts.forEach(function (p) {
      var x = X(p[0]);
      s += C(x, y, 5.5, 'g-dot');
      if (p[1] !== undefined && p[1] !== '') s += T(x, a.leer || p[2] ? y + 26 : y - 14, esc(p[1]), 'g-x g-b' + (a.leer ? '' : ' g-xc'));
    });
    return svg(W, H, s);
  };

  /* Sprünge in Einmaleins-Reihen (kgV): {s:[4,6], b:24, hl:[12,24]} */
  LG['sprung'] = function (a) {
    var W = 560, m = 52, b = a.b, rows = a.s, s = '', X = function (v) { return m + v / b * (W - m - 22); };
    (a.hl || []).forEach(function (v) {
      s += R(X(v) - 13, 6, 26, rows.length * 70 + 8, 'g-hl', 6);
    });
    rows.forEach(function (st, i) {
      var y = 52 + i * 70;
      s += T(14, y + 5, st + 'er', 'g-x g-b', 'start');
      s += L(X(0), y, X(b) + 8, y, 'g-l');
      for (var v = 0; v <= b; v++) s += L(X(v), y - 3, X(v), y + 3, 'g-l g-thin');
      for (var k = 0; k + st <= b; k += st) s += arc(X(k), X(k + st), y - 1, 11, i ? 'g-c2' : 'g-c');
      for (var k2 = 0; k2 <= b; k2 += st) s += T(X(k2), y + 20, k2, 'g-x' + ((a.hl || []).indexOf(k2) >= 0 ? ' g-b' : ''));
    });
    return svg(W, rows.length * 70 + 20, s);
  };

  /* ggT als Band: {l:[24,36], p:12, e:"cm"} */
  LG['band'] = function (a) {
    var sc = 440 / Math.max.apply(null, a.l), s = '';
    a.l.forEach(function (len, i) {
      var y = 14 + i * 56, n = len / a.p;
      for (var k = 0; k < n; k++) s += R(20 + k * a.p * sc, y, a.p * sc, 30, (i ? 'g-f2' : 'g-f') + ' g-l');
      for (var k2 = 0; k2 < n; k2++) s += T(20 + (k2 + .5) * a.p * sc, y + 20, a.p + ' ' + a.e, 'g-x g-on');
      s += T(20 + len * sc + 8, y + 20, len + ' ' + a.e, 'g-x g-m', 'start');
    });
    return svg(540, a.l.length * 56 + 8, s);
  };

  /* Hunderterfeld: {z:35, t:["0,35","35 %"]} */
  LG['hunderterfeld'] = function (a) {
    var c = 19, s = '', z = a.z;
    for (var col = 0; col < 10; col++) for (var row = 0; row < 10; row++) {
      var idx = col * 10 + row;
      s += R(10 + col * c, 10 + row * c, c, c, (idx < z ? 'g-f' : 'g-s') + ' g-l g-thin');
    }
    s += R(10, 10, c * 10, c * 10, 'g-l');
    var tx = 10 + c * 10 + 30;
    s += T(tx, 52, z + ' von 100 Kästchen', 'g-x g-b', 'start');
    (a.t || []).forEach(function (t, i) { s += T(tx, 84 + i * 28, '= ' + esc(t), 'g-x g-xl', 'start'); });
    if (a.fr) s += T(tx, 84 + (a.t || []).length * 28 + 8, '=', 'g-x g-xl', 'start') + FR(tx + 34, 84 + (a.t || []).length * 28 + 2, z, 100, 'g-x g-xl');
    return svg(440, 210, s);
  };

  /* Punktefeld mit Zerlegung: {r:6, c:7, s:5} */
  LG['punktefeld'] = function (a) {
    var d = 22, s = '', x0 = 24, y0 = 22;
    for (var i = 0; i < a.r; i++) for (var j = 0; j < a.c; j++) s += C(x0 + j * d, y0 + i * d, 7.2, i < a.s ? 'g-dot' : 'g-dot2');
    var ys = y0 + (a.s - .5) * d, xr = x0 + a.c * d + 6;
    s += L(x0 - 14, ys, xr - 6, ys, 'g-l g-d');
    s += T(xr + 12, y0 + (a.s - 1) * d / 2 + 5, a.s + ' · ' + a.c + ' = ' + a.s * a.c, 'g-x g-b g-xc', 'start');
    s += T(xr + 12, y0 + (a.s + (a.r - a.s - 1) / 2) * d + 5, (a.r - a.s) + ' · ' + a.c + ' = ' + (a.r - a.s) * a.c, 'g-x g-b g-xc2', 'start');
    s += T(xr + 12, y0 + a.r * d + 8, a.r + ' · ' + a.c + ' = ' + a.r * a.c, 'g-x g-b', 'start');
    return svg(xr + 140, y0 + a.r * d + 18, s);
  };

  /* Teilerpaare als Punkterechtecke: {n:12} */
  LG['teilerpaare'] = function (a) {
    var n = a.n, d = 14, s = '', x = 14, pairs = [];
    for (var k = 1; k * k <= n; k++) if (n % k === 0) pairs.push([k, n / k]);
    pairs.forEach(function (p) {
      var w = p[1] * d;
      for (var i = 0; i < p[0]; i++) for (var j = 0; j < p[1]; j++) s += C(x + j * d + d / 2, 16 + i * d + d / 2, 4.6, 'g-dot');
      s += T(x + w / 2, 16 + Math.max.apply(null, pairs.map(function (q) { return q[0]; })) * d + 24, p[0] + ' · ' + p[1], 'g-x g-b');
      x += w + 26;
    });
    return svg(x, 16 + Math.max.apply(null, pairs.map(function (q) { return q[0]; })) * d + 34, s);
  };

  /* Gruppen beim Teilen: {n:29, g:4} */
  LG['gruppen'] = function (a) {
    var q = Math.floor(a.n / a.g), rest = a.n % a.g, d = 14, bw = a.g * d + 14, s = '', per = 4;
    for (var i = 0; i < q; i++) {
      var col = i % per, row = Math.floor(i / per), x = 12 + col * (bw + 12), y = 12 + row * 42;
      s += R(x, y, bw, 30, 'g-s g-l g-thin', 8);
      for (var k = 0; k < a.g; k++) s += C(x + 7 + k * d + d / 2, y + 15, 4.8, 'g-dot');
    }
    var rows = Math.ceil(q / per), ry = 12 + rows * 42 + 6;
    for (var r2 = 0; r2 < rest; r2++) s += C(19 + r2 * d + d / 2, ry + 12, 4.8, 'g-dot2');
    if (rest) s += T(26 + rest * d, ry + 17, 'Rest ' + rest, 'g-x g-b g-xc2', 'start');
    s += T(12 + per * (bw + 12) + 6, 34, q + ' Gruppen zu ' + a.g, 'g-x g-b', 'start');
    return svg(12 + per * (bw + 12) + 170, ry + 30, s);
  };

  /* Stellenwert-Material: {h:3, z:4, e:7} */
  LG['stellenwert'] = function (a) {
    var c = 6.5, s = '', x = 12, y = 14, P10 = c * 10;
    for (var i = 0; i < a.h; i++) {
      s += R(x, y, P10, P10, 'g-f g-l');
      for (var k = 1; k < 10; k++) s += L(x + k * c, y, x + k * c, y + P10, 'g-grid') + L(x, y + k * c, x + P10, y + k * c, 'g-grid');
      x += P10 + 8;
    }
    var hx = 12 + (a.h * (P10 + 8) - 8) / 2;
    x += 16; var zx0 = x;
    for (var j = 0; j < a.z; j++) {
      s += R(x, y, c, P10, 'g-f2 g-l');
      for (var k2 = 1; k2 < 10; k2++) s += L(x, y + k2 * c, x + c, y + k2 * c, 'g-grid');
      x += c + 7;
    }
    var zx = (zx0 + x - 7) / 2;
    x += 18; var ex0 = x;
    for (var e = 0; e < a.e; e++) s += R(x + (e % 4) * (c + 5), y + P10 - c - Math.floor(e / 4) * (c + 5), c, c, 'g-f3 g-l');
    var ex = ex0 + (Math.min(a.e, 4) * (c + 5) - 5) / 2;
    s += T(hx, y + P10 + 26, a.h + ' Hunderter', 'g-x g-b') + T(hx, y + P10 + 46, a.h * 100, 'g-x g-m');
    s += T(zx, y + P10 + 26, a.z + ' Zehner', 'g-x g-b') + T(zx, y + P10 + 46, a.z * 10, 'g-x g-m');
    s += T(ex, y + P10 + 26, a.e + ' Einer', 'g-x g-b') + T(ex, y + P10 + 46, a.e, 'g-x g-m');
    return svg(Math.max(x + 4 * (c + 5) + 20, ex + 50), y + P10 + 56, s);
  };

  /* Winkelarten */
  LG['winkel'] = function () {
    var items = [[45, 'spitz', 'unter 90°'], [90, 'recht', '90°'], [130, 'stumpf', '90° bis 180°'], [180, 'gestreckt', '180°']], s = '';
    items.forEach(function (it, i) {
      var ox = i * 140, vx = ox + (it[0] === 180 ? 70 : 30), vy = 96, ang = it[0] * Math.PI / 180, r = 24;
      if (it[0] === 90) s += P('M' + (vx + r) + ' ' + vy + 'V' + (vy - r) + 'H' + vx + 'V' + vy + 'Z', 'g-s g-c') + C(vx + r / 2.4, vy - r / 2.4, 2, 'g-dot');
      else s += P('M' + vx + ' ' + vy + 'L' + (vx + r) + ' ' + vy + 'A' + r + ' ' + r + ' 0 0 0 ' + f1(vx + r * Math.cos(ang)) + ' ' + f1(vy - r * Math.sin(ang)) + 'Z', 'g-s g-c');
      var len = it[0] === 180 ? 58 : 92;
      s += L(vx, vy, vx + len, vy, 'g-l g-w2') + L(vx, vy, vx + len * Math.cos(ang), vy - len * Math.sin(ang), 'g-l g-w2') + C(vx, vy, 3, 'g-ink');
      s += T(ox + 70, 128, esc(it[1]), 'g-x g-b') + T(ox + 70, 147, esc(it[2]), 'g-x g-m');
    });
    return svg(560, 156, s);
  };

  /* Rechteck mit Kästchen: {a:8, b:5, e:"cm", u?:true(Umfang hervorheben)} */
  LG['rechteck'] = function (a) {
    var c = a.c || 26, s = '', x0 = 46, y0 = 22, W = a.a * c, H = a.b * c;
    for (var i = 0; i < a.a; i++) for (var j = 0; j < a.b; j++) s += R(x0 + i * c, y0 + j * c, c, c, (a.u ? 'g-s' : 'g-s') + ' g-grid');
    s += R(x0, y0, W, H, a.u ? 'g-c g-w3' : 'g-l g-w2');
    if (a.u) {
      s += T(x0 + W / 2, y0 - 8, a.a + ' ' + a.e, 'g-x g-b g-xc') + T(x0 + W / 2, y0 + H + 20, a.a + ' ' + a.e, 'g-x g-b g-xc');
      s += T(x0 - 8, y0 + H / 2 + 5, a.b + ' ' + a.e, 'g-x g-b g-xc', 'end') + T(x0 + W + 8, y0 + H / 2 + 5, a.b + ' ' + a.e, 'g-x g-b g-xc', 'start');
    } else {
      s += T(x0 + W / 2, y0 + H + 22, 'a = ' + a.a + ' ' + a.e, 'g-x g-b') + T(x0 + W + 10, y0 + H / 2 + 5, 'b = ' + a.b + ' ' + a.e, 'g-x g-b', 'start');
      s += R(x0, y0, c, c, 'g-f g-l g-thin') + T(x0 - 6, y0 + c / 2 + 4, '1 ' + a.e + '²', 'g-x g-s11 g-m', 'end');
    }
    return svg(x0 + W + 110, y0 + H + 34, s);
  };

  /* Dreieck mit Grundlinie und Höhe: {g:6, h:4, o:2} */
  LG['dreieck'] = function (a) {
    var sc = 34, x0 = 30, y0 = 20, g = a.g * sc, h = a.h * sc, ox = (a.o === undefined ? 2 : a.o) * sc, s = '';
    s += R(x0, y0, g, h, 'g-l g-d g-thin');
    s += P('M' + x0 + ' ' + (y0 + h) + 'L' + (x0 + g) + ' ' + (y0 + h) + 'L' + (x0 + ox) + ' ' + y0 + 'Z', 'g-f g-l g-w2');
    s += L(x0 + ox, y0, x0 + ox, y0 + h, 'g-c g-d');
    s += P('M' + (x0 + ox) + ' ' + (y0 + h - 12) + 'h12v12', 'g-c');
    s += T(x0 + g / 2, y0 + h + 22, 'g = ' + a.g + ' cm', 'g-x g-b') + T(x0 + ox + 8, y0 + h / 2 + 5, 'h = ' + a.h + ' cm', 'g-x g-b g-xc', 'start');
    s += T(x0 + g + 16, y0 + 18, 'Rechteck g · h', 'g-x g-m', 'start') + T(x0 + g + 16, y0 + 38, '= ' + a.g * a.h + ' cm²', 'g-x g-m', 'start');
    s += T(x0 + g + 16, y0 + h - 22, 'Dreieck = Hälfte', 'g-x g-b g-xc', 'start') + T(x0 + g + 16, y0 + h - 2, '= ' + a.g * a.h / 2 + ' cm²', 'g-x g-b g-xc', 'start');
    return svg(x0 + g + 160, y0 + h + 34, s);
  };

  /* Achsen- und Punktsymmetrie */
  LG['symmetrie'] = function () {
    var s = '';
    // Achsensymmetrie: Drachenviereck mit Achse und Spiegelpunkten
    s += P('M130 18L190 78L130 176L70 78Z', 'g-f g-l g-w2');
    s += L(130, 8, 130, 188, 'g-c g-d g-w2');
    s += L(70, 78, 190, 78, 'g-l g-thin g-d');
    s += C(70, 78, 4, 'g-ink') + C(190, 78, 4, 'g-ink') + T(60, 74, 'P', 'g-x g-b', 'end') + T(200, 74, 'P′', 'g-x g-b', 'start');
    s += T(130, 210, 'achsensymmetrisch', 'g-x g-b');
    // Punktsymmetrie: Parallelogramm mit Zentrum
    var cx = 410, cy = 98;
    s += P('M' + (cx - 95) + ' ' + (cy + 50) + 'L' + (cx + 35) + ' ' + (cy + 50) + 'L' + (cx + 95) + ' ' + (cy - 50) + 'L' + (cx - 35) + ' ' + (cy - 50) + 'Z', 'g-f2 g-l g-w2');
    s += L(cx - 95, cy + 50, cx + 95, cy - 50, 'g-l g-thin g-d');
    s += C(cx, cy, 4.5, 'g-dot') + C(cx - 95, cy + 50, 4, 'g-ink') + C(cx + 95, cy - 50, 4, 'g-ink');
    s += T(cx - 102, cy + 66, 'P', 'g-x g-b') + T(cx + 104, cy - 56, 'P′', 'g-x g-b') + T(cx + 8, cy - 9, 'Z', 'g-x g-b g-xc', 'start');
    s += P('M' + (cx + 22) + ' ' + cy + 'A22 22 0 1 1 ' + (cx - 22) + ' ' + cy, 'g-c') + head(cx - 22, cy, -Math.PI / 2, 'g-c');
    s += T(cx, 210, 'punktsymmetrisch (Drehung um 180°)', 'g-x g-b');
    return svg(540, 220, s);
  };

  /* Analoge Uhren: {t:["7:15","7:30"], l:["viertel 8","halb 8"]} */
  LG['uhr'] = function (a) {
    var s = '', r = 50;
    a.t.forEach(function (t, i) {
      var cx = 70 + i * 150, cy = 62, hm = t.split(':'), h = +hm[0], m = +hm[1];
      s += C(cx, cy, r, 'g-w g-l g-w2');
      for (var k = 0; k < 60; k++) {
        var an = k * Math.PI / 30, big = k % 5 === 0, r1 = big ? r - 9 : r - 5;
        s += L(cx + Math.sin(an) * r1, cy - Math.cos(an) * r1, cx + Math.sin(an) * (r - 2), cy - Math.cos(an) * (r - 2), big ? 'g-l' : 'g-l g-thin');
      }
      [[12, 0], [3, 1], [6, 2], [9, 3]].forEach(function (q) { var an = q[1] * Math.PI / 2; s += T(cx + Math.sin(an) * (r - 19), cy - Math.cos(an) * (r - 19) + 5, q[0], 'g-x g-s12'); });
      var ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
      s += L(cx, cy, cx + Math.sin(ha) * (r * .5), cy - Math.cos(ha) * (r * .5), 'g-l g-w4');
      s += L(cx, cy, cx + Math.sin(ma) * (r * .78), cy - Math.cos(ma) * (r * .78), 'g-c g-w3');
      s += C(cx, cy, 3.5, 'g-ink');
      s += T(cx, cy + r + 24, t, 'g-x g-b g-mono') + (a.l && a.l[i] ? T(cx, cy + r + 44, esc(a.l[i]), 'g-x g-m') : '');
    });
    return svg(a.t.length * 150 - 10, 62 + r + 52, s);
  };

  /* Lineal mit Strecke: {cm:8, s:4.5} */
  LG['lineal'] = function (a) {
    var sc = 54, x0 = 24, y0 = 52, s = '', W = a.cm * sc;
    s += R(x0 - 12, y0, W + 24, 46, 'g-s g-l', 4);
    for (var k = 0; k <= a.cm * 10; k++) {
      var x = x0 + k * sc / 10, len = k % 10 === 0 ? 16 : (k % 5 === 0 ? 11 : 7);
      s += L(x, y0, x, y0 + len, k % 10 === 0 ? 'g-l' : 'g-l g-thin');
      if (k % 10 === 0) s += T(x, y0 + 34, k / 10, 'g-x g-s12');
    }
    var xs = x0 + a.s * sc;
    s += L(x0, y0 - 18, xs, y0 - 18, 'g-c g-w3') + L(x0, y0 - 26, x0, y0 - 10, 'g-c g-w2') + L(xs, y0 - 26, xs, y0 - 10, 'g-c g-w2');
    s += T((x0 + xs) / 2, y0 - 30, num(a.s) + ' cm = ' + Math.round(a.s * 10) + ' mm', 'g-x g-b g-xc');
    s += T(x0, y0 + 64, 'Start bei 0', 'g-x g-m', 'start');
    return svg(W + 50, y0 + 74, s);
  };

  /* Geometrische Körper */
  LG['koerper'] = function () {
    var s = '', cells = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], dx = 22, dy = -16;
    var at = function (i) { return [cells[i][0] * 180 + 30, cells[i][1] * 150 + 36]; };
    // Würfel
    var p = at(0), x = p[0] + 20, y = p[1] + 20, a = 62;
    s += P('M' + x + ' ' + y + 'l' + dx + ' ' + dy + 'h' + a + 'v' + a + 'l' + (-dx) + ' ' + (-dy) + 'M' + (x + a) + ' ' + y + 'l' + dx + ' ' + dy, 'g-l g-w2 g-sf') + R(x, y, a, a, 'g-f g-l g-w2');
    s += P('M' + x + ' ' + (y + a) + 'l' + dx + ' ' + dy + 'v' + (-a) + 'M' + (x + dx) + ' ' + (y + a + dy) + 'h' + a, 'g-l g-thin g-d');
    s += T(p[0] + 72, p[1] + 118, 'Würfel', 'g-x g-b');
    // Quader
    p = at(1); x = p[0] + 6; y = p[1] + 32; var w = 96, h = 50;
    s += P('M' + x + ' ' + y + 'l' + dx + ' ' + dy + 'h' + w + 'v' + h + 'l' + (-dx) + ' ' + (-dy) + 'M' + (x + w) + ' ' + y + 'l' + dx + ' ' + dy, 'g-l g-w2 g-sf') + R(x, y, w, h, 'g-f g-l g-w2');
    s += P('M' + x + ' ' + (y + h) + 'l' + dx + ' ' + dy + 'v' + (-h) + 'M' + (x + dx) + ' ' + (y + h + dy) + 'h' + w, 'g-l g-thin g-d');
    s += T(p[0] + 66, p[1] + 118, 'Quader', 'g-x g-b');
    // Kugel
    p = at(2); var cx = p[0] + 62, cy = p[1] + 48;
    s += C(cx, cy, 42, 'g-f g-l g-w2') + P('M' + (cx - 42) + ' ' + cy + 'A42 12 0 0 0 ' + (cx + 42) + ' ' + cy, 'g-l g-thin') + P('M' + (cx - 42) + ' ' + cy + 'A42 12 0 0 1 ' + (cx + 42) + ' ' + cy, 'g-l g-thin g-d');
    s += T(cx, p[1] + 118, 'Kugel', 'g-x g-b');
    // Zylinder
    p = at(3); cx = p[0] + 62; var top = p[1] + 14, bot = p[1] + 84, rx = 36, ry = 10;
    s += P('M' + (cx - rx) + ' ' + top + 'V' + bot + 'A' + rx + ' ' + ry + ' 0 0 0 ' + (cx + rx) + ' ' + bot + 'V' + top, 'g-f g-l g-w2');
    s += '<ellipse class="g-sf g-l g-w2" cx="' + cx + '" cy="' + top + '" rx="' + rx + '" ry="' + ry + '"/>';
    s += P('M' + (cx - rx) + ' ' + bot + 'A' + rx + ' ' + ry + ' 0 0 1 ' + (cx + rx) + ' ' + bot, 'g-l g-thin g-d');
    s += T(cx, p[1] + 118, 'Zylinder', 'g-x g-b');
    // Kegel
    p = at(4); cx = p[0] + 62; bot = p[1] + 84; var tip = p[1] + 4;
    s += P('M' + (cx - 40) + ' ' + bot + 'L' + cx + ' ' + tip + 'L' + (cx + 40) + ' ' + bot + 'A40 11 0 0 1 ' + (cx - 40) + ' ' + bot + 'Z', 'g-f g-l g-w2');
    s += P('M' + (cx - 40) + ' ' + bot + 'A40 11 0 0 1 ' + (cx + 40) + ' ' + bot, 'g-l g-thin g-d');
    s += T(cx, p[1] + 118, 'Kegel', 'g-x g-b');
    // Pyramide
    p = at(5); var b1 = [p[0] + 14, p[1] + 86], b2 = [p[0] + 92, p[1] + 86], b3 = [p[0] + 116, p[1] + 66], b4 = [p[0] + 38, p[1] + 66], ap = [p[0] + 64, p[1] + 2];
    s += P('M' + b1 + 'L' + b2 + 'L' + b3 + 'L' + ap + 'Z', 'g-f g-l g-w2') + L(b1[0], b1[1], ap[0], ap[1], 'g-l g-w2') + L(b2[0], b2[1], ap[0], ap[1], 'g-l g-w2');
    s += P('M' + b1 + 'L' + b4 + 'L' + b3 + 'M' + b4 + 'L' + ap, 'g-l g-thin g-d');
    s += T(p[0] + 64, p[1] + 118, 'Pyramide', 'g-x g-b');
    return svg(560, 316, s);
  };

  /* Säulendiagramm: {d:[["Hund",9],["Katze",7]], max:10, st:2, y:"Kinder"} */
  LG['saeulen'] = function (a) {
    var max = a.max || 10, st = a.st || 2, H = 150, x0 = 44, y0 = 30, bw = 54, gap = 34, s = '';
    for (var v = 0; v <= max; v += st) { var y = y0 + H - v / max * H; s += L(x0, y, x0 + a.d.length * (bw + gap) + 10, y, v ? 'g-grid' : 'g-l') + T(x0 - 8, y + 4, v, 'g-x g-s12 g-m', 'end'); }
    a.d.forEach(function (d, i) {
      var x = x0 + 18 + i * (bw + gap), h = d[1] / max * H;
      s += R(x, y0 + H - h, bw, h, (i % 2 ? 'g-f2' : 'g-f') + ' g-l', 3);
      s += T(x + bw / 2, y0 + H - h - 7, d[1], 'g-x g-b') + T(x + bw / 2, y0 + H + 20, esc(d[0]), 'g-x');
    });
    if (a.y) s += T(x0 - 34, y0 - 16, esc(a.y), 'g-x g-m g-s12', 'start');
    return svg(x0 + a.d.length * (bw + gap) + 20, y0 + H + 32, s);
  };

  /* Prozentstreifen: {g:80, e:"€"} */
  LG['prozent'] = function (a) {        // {g:80, e:"€", p:30}
    var x0 = 26, W = 500, y = 30, s = '', p = a.p || 25;
    s += R(x0, y, W, 34, 'g-s g-l');
    s += R(x0, y, W * p / 100, 34, 'g-f g-l');
    for (var k = 0; k <= 10; k++) {
      var x = x0 + W * k / 10, v = k * 10;
      s += L(x, y, x, y + 34, 'g-l g-thin');
      s += T(x, y - 10, v + ' %', 'g-x g-s12' + (v === p ? ' g-b g-xc' : ' g-m'));
      s += T(x, y + 54, num(a.g * v / 100) + ' ' + a.e, 'g-x g-s12' + (v === p ? ' g-b g-xc' : ' g-m'));
    }
    var px = x0 + W * p / 100;
    if (p % 10) s += L(px, y - 4, px, y + 40, 'g-c g-w2') + T(px, y + 72, p + ' % = ' + num(a.g * p / 100) + ' ' + a.e, 'g-x g-b g-xc');
    return svg(W + 52, y + (p % 10 ? 80 : 64), s);
  };

  /* ======================= PHYSIK ======================= */

  /* Schatten */
  LG['schatten'] = function () {
    var s = '', lx = 60, ly = 110, ox = 210, oy1 = 82, oy2 = 138, wx = 500;
    var yAt = function (yo) { return ly + (yo - ly) * (wx - lx) / (ox - lx); };
    var t = yAt(oy1), b = yAt(oy2);
    s += P('M' + ox + ' ' + oy1 + 'L' + wx + ' ' + f1(t) + 'L' + wx + ' ' + f1(b) + 'L' + ox + ' ' + oy2 + 'Z', 'g-shade');
    s += L(lx, ly, wx, t, 'g-ray') + L(lx, ly, wx, b, 'g-ray');
    s += L(wx, 14, wx, 210, 'g-l g-w3') + L(wx, t, wx, b, 'g-ink g-w6');
    s += R(ox - 8, oy1, 16, oy2 - oy1, 'g-f2 g-l g-w2', 3);
    s += C(lx, ly, 13, 'g-sun') + (function () { var r = ''; for (var k = 0; k < 8; k++) { var an = k * Math.PI / 4; r += L(lx + Math.cos(an) * 18, ly + Math.sin(an) * 18, lx + Math.cos(an) * 26, ly + Math.sin(an) * 26, 'g-sunr'); } return r; })();
    s += T(lx, ly + 48, 'Lichtquelle', 'g-x g-b') + T(ox, oy2 + 26, 'Gegenstand', 'g-x g-b') + T(wx - 10, 210, 'Wand', 'g-x g-m', 'end');
    s += T(wx + 10, (t + b) / 2 + 5, 'Schatten', 'g-x g-b', 'start') + T(355, 112, 'kein Licht', 'g-x g-m g-s12');
    return svg(600, 220, s);
  };

  /* Reflexion am Spiegel */
  LG['reflexion'] = function () {
    var s = '', x = 280, y = 170;
    for (var k = 80; k < 480; k += 14) s += L(k, y + 2, k - 10, y + 14, 'g-l g-thin');
    s += L(70, y, 490, y, 'g-l g-w4');
    s += L(x, 24, x, y, 'g-l g-d');
    s += A(120, 40, 200, 40 + 80 * 130 / 160, 'g-ray2') + L(200, 40 + 80 * 130 / 160, x, y, 'g-ray2');
    s += L(x, y, 360, y - 80 * 130 / 160, 'g-ray2') + A(360, y - 80 * 130 / 160, 440, 40, 'g-ray2');
    var ang = Math.atan2(160, 130), r = 46;
    s += P('M' + x + ' ' + (y - r) + 'A' + r + ' ' + r + ' 0 0 0 ' + f1(x - r * Math.sin(ang)) + ' ' + f1(y - r * Math.cos(ang)), 'g-c g-w2');
    s += P('M' + x + ' ' + (y - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + f1(x + r * Math.sin(ang)) + ' ' + f1(y - r * Math.cos(ang)), 'g-c g-w2');
    s += T(x - 20, y - r - 10, 'α', 'g-x g-b g-xc g-xl') + T(x + 20, y - r - 10, 'α′', 'g-x g-b g-xc g-xl');
    s += T(110, 30, 'einfallender Strahl', 'g-x g-m', 'start') + T(450, 30, 'reflektierter Strahl', 'g-x g-m', 'end') + T(x, 16, 'Lot', 'g-x g-m') + T(490, y + 32, 'Spiegel', 'g-x g-b', 'end');
    return svg(560, 210, s);
  };

  /* Brechung Luft → Wasser */
  LG['brechung'] = function () {
    var s = '', x = 280, y = 110;
    s += R(40, y, 480, 110, 'g-water');
    s += L(40, y, 520, y, 'g-l g-w2');
    s += L(x, 16, x, 210, 'g-l g-d');
    var a1 = 54 * Math.PI / 180, a2 = Math.asin(Math.sin(a1) / 1.33);
    var sx = x - 94 * Math.tan(a1), ex = x + 100 * Math.tan(a2);
    s += A(sx, 16, (sx + x) / 2, (16 + y) / 2, 'g-ray2') + L((sx + x) / 2, (16 + y) / 2, x, y, 'g-ray2');
    s += L(x, y, x + 100 * Math.tan(a1), y + 100, 'g-l g-thin g-d');
    s += A(x, y, ex, y + 100, 'g-ray2');
    s += T(60, y - 12, 'Luft', 'g-x g-b', 'start') + T(60, y + 26, 'Wasser', 'g-x g-b', 'start');
    s += T(ex - 10, y + 96, 'gebrochener Strahl', 'g-x g-b g-xc', 'end');
    s += T(x + 100 * Math.tan(a1) + 6, y + 82, 'ohne Brechung', 'g-x g-m g-s12', 'start');
    s += T(x + 8, 30, 'Lot', 'g-x g-m', 'start');
    return svg(560, 222, s);
  };

  /* Teilchenmodell */
  LG['teilchen'] = function () {
    var s = '', box = function (i, name) { var x = 14 + i * 182; s += R(x, 14, 160, 132, 'g-w g-l', 10) + T(x + 80, 170, name, 'g-x g-b'); return x; };
    var x = box(0, 'fest');
    for (var r = 0; r < 5; r++) for (var c = 0; c < 6; c++) s += C(x + 26 + c * 22, 38 + r * 22, 10, 'g-dot');
    x = box(1, 'flüssig');
    var liq = [[24, 132], [46, 130], [68, 133], [91, 131], [114, 133], [136, 130], [33, 111], [56, 109], [80, 112], [103, 110], [126, 112], [21, 90], [45, 89], [69, 91], [94, 88], [117, 90], [139, 92], [58, 69], [84, 70]];
    liq.forEach(function (p) { s += C(x + p[0], p[1] - 2, 10, 'g-dot'); });
    x = box(2, 'gasförmig');
    [[40, 46, 1, .5], [108, 40, -1, -.8], [70, 78, .7, -1], [126, 100, -.8, -.6], [36, 116, 1, -.3], [96, 124, .3, 1]].forEach(function (p) {
      s += C(x + p[0], p[1], 10, 'g-dot') + L(x + p[0] - p[2] * 16, p[1] - p[3] * 16, x + p[0] - p[2] * 30, p[1] - p[3] * 30, 'g-c g-thin');
    });
    return svg(560, 182, s);
  };

  /* Aggregatzustände und Übergänge */
  LG['aggregat'] = function () {
    var s = '', F = [100, 196], Fl = [460, 196], G = [280, 46];
    var node = function (p, t) { return R(p[0] - 62, p[1] - 20, 124, 40, 'g-s g-c', 20) + T(p[0], p[1] + 6, t, 'g-x g-b'); };
    var pair = function (p, q, t1, t2, side) {
      var dx = q[0] - p[0], dy = q[1] - p[1], len = Math.sqrt(dx * dx + dy * dy), ux = dx / len, uy = dy / len, nx = -uy * 9, ny = ux * 9;
      var sh = 72, a = [p[0] + ux * sh, p[1] + uy * sh], b = [q[0] - ux * sh, q[1] - uy * sh];
      return A(a[0] + nx, a[1] + ny, b[0] + nx, b[1] + ny, 'g-c2 g-w2') + A(b[0] - nx, b[1] - ny, a[0] - nx, a[1] - ny, 'g-c g-w2');
    };
    s += pair(F, Fl) + pair(Fl, G) + pair(F, G);
    s += T(280, 228, 'schmelzen', 'g-x g-b g-xc2') + T(280, 176, 'erstarren', 'g-x g-b g-xc');
    s += T(150, 104, 'sublimieren', 'g-x g-b g-xc2', 'end') + T(150, 122, 'resublimieren', 'g-x g-b g-xc', 'end');
    s += T(410, 104, 'verdampfen', 'g-x g-b g-xc2', 'start') + T(410, 122, 'kondensieren', 'g-x g-b g-xc', 'start');
    s += node(F, 'fest') + node(Fl, 'flüssig') + node(G, 'gasförmig');
    s += T(280, 256, 'orange: Wärme wird zugeführt · Fachfarbe: Wärme wird abgegeben', 'g-x g-m g-s12');
    return svg(560, 266, s);
  };

  /* Schallwellen: Tonhöhe und Lautstärke */
  LG['welle'] = function () {
    var s = '';
    var wave = function (x0, y0, w, amp, per, c) {
      var d = 'M' + x0 + ' ' + y0;
      for (var i = 1; i <= 120; i++) { var x = x0 + w * i / 120; d += 'L' + f1(x) + ' ' + f1(y0 - amp * Math.sin(i / 120 * per * 2 * Math.PI)); }
      return L(x0, y0, x0 + w, y0, 'g-grid') + P(d, c);
    };
    s += T(20, 22, 'Tonhöhe', 'g-x g-b g-xl', 'start') + T(300, 22, 'Lautstärke', 'g-x g-b g-xl', 'start');
    s += wave(20, 70, 240, 22, 7, 'g-c g-w2') + T(20, 110, 'hoher Ton: schnelle Schwingung', 'g-x g-m g-s12', 'start');
    s += wave(20, 160, 240, 22, 2.5, 'g-c g-w2') + T(20, 200, 'tiefer Ton: langsame Schwingung', 'g-x g-m g-s12', 'start');
    s += wave(300, 70, 240, 30, 4, 'g-c2 g-w2') + T(300, 110, 'laut: großer Ausschlag', 'g-x g-m g-s12', 'start');
    s += wave(300, 160, 240, 9, 4, 'g-c2 g-w2') + T(300, 200, 'leise: kleiner Ausschlag', 'g-x g-m g-s12', 'start');
    return svg(560, 212, s);
  };

  /* ======================= SACHUNTERRICHT / GEOGRAFIE ======================= */

  /* Kompassrose und Sonnenweg */
  LG['kompass'] = function () {
    var s = '', cx = 110, cy = 112, R1 = 80, r = 13;
    [[0, 'N'], [90, 'O'], [180, 'S'], [270, 'W']].forEach(function (q, i) {
      var an = q[0] * Math.PI / 180, tx = cx + Math.sin(an) * R1, ty = cy - Math.cos(an) * R1;
      var lx = cx + Math.sin(an - Math.PI / 2) * r, ly = cy - Math.cos(an - Math.PI / 2) * r, rx = cx + Math.sin(an + Math.PI / 2) * r, ry = cy - Math.cos(an + Math.PI / 2) * r;
      s += P('M' + f1(lx) + ' ' + f1(ly) + 'L' + f1(tx) + ' ' + f1(ty) + 'L' + f1(rx) + ' ' + f1(ry) + 'Z', (i === 0 ? 'g-f' : 'g-s') + ' g-l');
      s += T(cx + Math.sin(an) * (R1 + 16), cy - Math.cos(an) * (R1 + 16) + 6, q[1], 'g-x g-b g-xl' + (i === 0 ? ' g-xc' : ''));
    });
    s += C(cx, cy, 5, 'g-ink');
    // Sonnenweg (Blick nach Süden: Osten links, Westen rechts)
    var hx = 260, hy = 180, hw = 280;
    s += L(hx, hy, hx + hw, hy, 'g-l g-w2');
    s += P('M' + (hx + 20) + ' ' + hy + 'Q' + (hx + hw / 2) + ' ' + (hy - 190) + ' ' + (hx + hw - 20) + ' ' + hy, 'g-c g-d');
    [[hx + 20, hy, 'Osten', 'Aufgang'], [hx + hw / 2, hy - 95, 'Süden', 'Mittag'], [hx + hw - 20, hy, 'Westen', 'Untergang']].forEach(function (q, i) {
      s += C(q[0], q[1] - (i === 1 ? 0 : 0), 11, 'g-sun');
      s += T(q[0], i === 1 ? q[1] - 22 : hy + 22, q[2], 'g-x g-b') + T(q[0], i === 1 ? q[1] + 30 : hy + 40, q[3], 'g-x g-m g-s12');
    });
    return svg(560, 232, s);
  };

  /* Wasserkreislauf */
  LG['wasserkreislauf'] = function () {
    var s = '';
    s += P('M20 200 Q 60 192 100 200 T 180 200 T 260 200 V236 H20Z', 'g-water');
    s += T(80, 226, 'Meer', 'g-x g-b');
    s += P('M250 236 L330 150 Q370 112 410 140 L540 236Z', 'g-land');
    s += C(70, 52, 22, 'g-sun');
    for (var k = 0; k < 8; k++) { var an = k * Math.PI / 4; s += L(70 + Math.cos(an) * 28, 52 + Math.sin(an) * 28, 70 + Math.cos(an) * 36, 52 + Math.sin(an) * 36, 'g-sunr'); }
    var cloud = function (x, y) { return P('M' + x + ' ' + y + 'a16 16 0 0 1 14-22 22 22 0 0 1 40-8 18 18 0 0 1 32 10 14 14 0 0 1 -2 20z', 'g-cloud'); };
    s += cloud(196, 70) + cloud(360, 56);
    [[120, 186], [160, 190], [200, 186]].forEach(function (p) { s += P('M' + p[0] + ' ' + p[1] + 'q-8-14 0-28t0-28', 'g-c2 g-w2') + head(p[0], p[1] - 56, -Math.PI / 2, 'g-c2 g-w2'); });
    s += A(290, 52, 348, 46, 'g-l g-w2');
    for (var i = 0; i < 9; i++) { var rx = 380 + (i % 3) * 18 + Math.floor(i / 3) * 6, ry = 76 + Math.floor(i / 3) * 16; s += L(rx, ry, rx - 4, ry + 9, 'g-c g-w2'); }
    s += P('M396 150 Q 360 190 300 205 T 230 214', 'g-c g-w3') + head(230, 214, Math.PI * 1.03, 'g-c g-w3');
    s += T(160, 112, '1 Verdunsten', 'g-x g-b g-xc2') + T(318, 30, '2 Wolken ziehen', 'g-x g-b') + T(470, 96, '3 Regen', 'g-x g-b g-xc', 'start') + T(336, 186, '4 Abfließen', 'g-x g-b g-xc', 'end');
    return svg(560, 240, s);
  };

  /* Magnete: Anziehung und Abstoßung */
  LG['magnet'] = function () {
    var s = '', bar = function (x, y, left) {
      var r = left === 'N' ? ['g-mn', 'g-ms'] : ['g-ms', 'g-mn'];
      return R(x, y, 60, 34, r[0] + ' g-l', 4) + R(x + 60, y, 60, 34, r[1] + ' g-l', 4) + T(x + 30, y + 23, left, 'g-x g-b g-on') + T(x + 90, y + 23, left === 'N' ? 'S' : 'N', 'g-x g-b g-on');
    };
    s += bar(20, 20, 'N') + bar(220, 20, 'N') + A(150, 31, 188, 31, 'g-l g-w2') + A(212, 44, 174, 44, 'g-l g-w2');
    s += T(380, 43, 'S und N: ziehen sich an', 'g-x g-b', 'start');
    s += bar(20, 90, 'N') + bar(220, 90, 'S') + A(178, 107, 150, 107, 'g-l g-w2') + A(190, 107, 214, 107, 'g-l g-w2');
    s += T(380, 113, 'S und S: stoßen sich ab', 'g-x g-b', 'start');
    return svg(560, 140, s);
  };

  window.LG = LG;
})();
