/* Lernlandkarte – Bildmaterial für Kunst und Gestaltung (alle Schulstufen).
   Einbinden im Lernstoff: <div class="fig" data-g="NAME" data-a='{…}'>Bildunterschrift</div>
   Wird nach lerngrafik.js geladen und ergänzt window.LG.
   Alle Bilder sind eigene Zeichnungen. Beispiele „im Stil von“ zeigen nur typische Merkmale
   einer Kunstrichtung, sie bilden keine echten Kunstwerke nach. */
(function () {
  'use strict';
  var LG = window.LG; if (!LG) return;
  var uid = 0;
  function id(p) { return 'lk' + (p || '') + (++uid); }
  var f1 = function (v) { return Math.round(v * 10) / 10; };

  /* ---------- Bausteine ---------- */
  function st(fill, stroke, sw, extra) {
    return 'fill:' + (fill || 'none') + ';stroke:' + (stroke || 'none') + (sw ? ';stroke-width:' + sw : '') + (extra ? ';' + extra : '');
  }
  function at(o) { var s = ''; for (var k in o) if (o[k] !== undefined && o[k] !== null) s += ' ' + k + '="' + (typeof o[k] === 'number' ? f1(o[k]) : o[k]) + '"'; return s; }
  function R(x, y, w, h, s, rx) { return '<rect' + at({ x: x, y: y, width: w, height: h, rx: rx }) + ' style="' + s + '"/>'; }
  function C(x, y, r, s) { return '<circle' + at({ cx: x, cy: y, r: r }) + ' style="' + s + '"/>'; }
  function E(x, y, rx, ry, s, tr) { return '<ellipse' + at({ cx: x, cy: y, rx: rx, ry: ry, transform: tr }) + ' style="' + s + '"/>'; }
  function P(d, s) { return '<path d="' + d + '" style="' + s + '"/>'; }
  function PG(pts, s) { return '<polygon points="' + pts.map(function (p) { return f1(p[0]) + ',' + f1(p[1]); }).join(' ') + '" style="' + s + '"/>'; }
  function L(x1, y1, x2, y2, s) { return '<line' + at({ x1: x1, y1: y1, x2: x2, y2: y2 }) + ' style="' + s + '"/>'; }
  function T(x, y, s, cls, a, sty) { return '<text class="' + (cls || 'g-x') + '"' + at({ x: x, y: y, 'text-anchor': a || 'middle' }) + (sty ? ' style="' + sty + '"' : '') + '>' + s + '</text>'; }
  function svg(w, h, body, label) { return '<svg class="g" viewBox="0 0 ' + w + ' ' + h + '" role="img"' + (label ? ' aria-label="' + label + '"' : '') + ' style="max-width:' + w + 'px">' + body + '</svg>'; }
  var INK = 'var(--ink)', MUT = 'var(--muted)';
  function head(x2, y2, ang, col) {
    var a1 = ang + Math.PI * 0.84, a2 = ang - Math.PI * 0.84, s = 8;
    return P('M' + f1(x2 + Math.cos(a1) * s) + ' ' + f1(y2 + Math.sin(a1) * s) + 'L' + f1(x2) + ' ' + f1(y2) + 'L' + f1(x2 + Math.cos(a2) * s) + ' ' + f1(y2 + Math.sin(a2) * s), st('none', col || INK, 1.8, 'stroke-linecap:round;stroke-linejoin:round'));
  }
  function A(x1, y1, x2, y2, col) { return L(x1, y1, x2, y2, st('none', col || INK, 1.8, 'stroke-linecap:round')) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), col); }
  function lab(x1, y1, x2, y2, t, anc) {
    return L(x1, y1, x2, y2, st('none', MUT, 1)) + C(x2, y2, 2.4, st(INK)) + T(x1 + (anc === 'end' ? -4 : 4), y1 + 4, t, 'g-x g-b g-s13', anc);
  }
  /* Bild mit Rahmen; der Inhalt wird auf das Bild zugeschnitten */
  function bild(x, y, w, h, inner, bg, gold) {
    var c = id('c');
    var s = '<defs><clipPath id="' + c + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3"/></clipPath></defs>';
    s += '<g clip-path="url(#' + c + ')">' + R(x, y, w, h, st(bg || '#FFFBF2')) + '<g transform="translate(' + x + ' ' + y + ')">' + inner + '</g></g>';
    if (gold) s += R(x - 5, y - 5, w + 10, h + 10, st('none', '#C9A227', 6), 4) + R(x - 8, y - 8, w + 16, h + 16, st('none', '#8F6F12', 1.2), 5);
    else s += R(x, y, w, h, st('none', INK, 1.5), 3);
    return s;
  }
  /* gleichbleibende Zufallszahlen, damit das Bild immer gleich aussieht */
  function rnd(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function hex(c) { c = c.replace('#', ''); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(a, b, t) { var x = hex(a), y = hex(b); return '#' + [0, 1, 2].map(function (i) { var v = Math.round(x[i] + (y[i] - x[i]) * t); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  /* weicher, unregelmäßiger Farbklecks */
  function blob(cx, cy, r, seed, irr) {
    var rn = rnd(seed), n = 9, pts = [], i;
    for (i = 0; i < n; i++) { var a = i / n * Math.PI * 2, rr = r * (1 + (irr || 0.18) * (rn() - 0.5) * 2); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    var d = 'M' + f1((pts[0][0] + pts[1][0]) / 2) + ' ' + f1((pts[0][1] + pts[1][1]) / 2);
    for (i = 1; i <= n; i++) { var p = pts[i % n], q = pts[(i + 1) % n]; d += 'Q' + f1(p[0]) + ' ' + f1(p[1]) + ' ' + f1((p[0] + q[0]) / 2) + ' ' + f1((p[1] + q[1]) / 2); }
    return d + 'Z';
  }
  /* Pinselstrich-Fläche */
  function strich(x, y, w, h, fill) {
    return P('M' + f1(x + 4) + ' ' + f1(y + 3) + 'Q' + f1(x + w / 2) + ' ' + f1(y - 3) + ' ' + f1(x + w - 2) + ' ' + f1(y + 2) + 'Q' + f1(x + w + 3) + ' ' + f1(y + h / 2) + ' ' + f1(x + w - 3) + ' ' + f1(y + h - 2) + 'Q' + f1(x + w / 2) + ' ' + f1(y + h + 3) + ' ' + f1(x + 3) + ' ' + f1(y + h - 1) + 'Q' + f1(x - 3) + ' ' + f1(y + h / 2) + ' ' + f1(x + 4) + ' ' + f1(y + 3) + 'Z', st(fill, 'rgba(0,0,0,.18)', 1));
  }
  /* gerissener Papierrand */
  function riss(pts, seed, fill, amp) {
    var rn = rnd(seed), d = '', i, k;
    for (i = 0; i < pts.length; i++) {
      var p = pts[i], q = pts[(i + 1) % pts.length], n = 7;
      for (k = 0; k < n; k++) {
        var t = k / n, x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t;
        if (k > 0) { x += (rn() - 0.5) * (amp || 4); y += (rn() - 0.5) * (amp || 4); }
        d += (d ? 'L' : 'M') + f1(x) + ' ' + f1(y);
      }
    }
    return P(d + 'Z', st(fill, 'rgba(0,0,0,.25)', 0.8));
  }
  function baum(x, y, s, krone, stamm) {
    return P('M' + f1(x - 3 * s) + ' ' + f1(y) + 'L' + f1(x - 2 * s) + ' ' + f1(y - 26 * s) + 'L' + f1(x + 2 * s) + ' ' + f1(y - 26 * s) + 'L' + f1(x + 3 * s) + ' ' + f1(y) + 'Z', st(stamm || '#8B5E3C')) +
      C(x, y - 40 * s, 17 * s, st(krone || '#40C057')) + C(x - 10 * s, y - 31 * s, 11 * s, st(krone || '#40C057')) + C(x + 10 * s, y - 32 * s, 12 * s, st(krone || '#40C057')) +
      C(x - 5 * s, y - 46 * s, 7 * s, st('rgba(255,255,255,.18)'));
  }
  var DK = 'fill:#212529';
  function labD(x1, y1, x2, y2, t, anc) {
    return L(x1, y1, x2, y2, st('none', '#495057', 1)) + C(x2, y2, 2.4, st('#212529')) + T(x1 + (anc === 'end' ? -4 : 4), y1 + 4, t, 'g-x g-b g-s13', anc, DK);
  }
  function grad(gid, c1, c2, vert) {
    return '<linearGradient id="' + gid + '" x1="0" y1="0" x2="' + (vert === false ? 1 : 0) + '" y2="' + (vert === false ? 0 : 1) + '"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>';
  }

  /* Mehrteilige Bilder: jedes Teil ist ein eigenes Bild. Am Computer stehen sie nebeneinander,
     am Handy rutschen sie untereinander – so bleibt die Schrift gut lesbar. */
  (function css() {
    if (document.getElementById('kunstCss')) return;
    var el = document.createElement('style'); el.id = 'kunstCss';
    el.textContent = '.kx{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:14px 16px}.kx-i{min-width:0}.kx-i svg.g{display:block;width:100%;height:auto;overflow:visible}' +
      '.fig:has(.kx4){container-type:inline-size}.kx.kx4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.kx4 .kx-i{max-width:none!important;width:100%}@container (min-width:620px){.kx.kx4{grid-template-columns:repeat(4,minmax(0,1fr))}}';
    document.head.appendChild(el);
  })();
  function teil(w, h, body, label) {
    return '<div class="kx-i" style="flex:1 1 ' + Math.round(w * 0.8) + 'px;max-width:' + Math.round(w * 1.15) + 'px"><svg class="g" viewBox="0 0 ' + w + ' ' + h + '" role="img"' + (label ? ' aria-label="' + label + '"' : '') + '>' + body + '</svg></div>';
  }
  function reihe(parts) { return '<div class="kx' + (parts.length === 4 ? ' kx4' : '') + '">' + parts.join('') + '</div>'; }

  var FARBE = { gelb: '#FFD43B', rot: '#E03131', blau: '#1C6FD6', orange: '#FD7E14', gruen: '#2F9E44', violett: '#7B3FA0', braun: '#5C3A21' };
  function klecks(x, y, r, seed, c) { return P(blob(x, y, r, seed), st(c, 'rgba(0,0,0,.2)', 1)); }

  /* =================== FARBEN =================== */

  /* Grundfarben mischen: drei überlappende Farbkreise  {v:"Lila"} */
  LG['farbmischen'] = function (a) {
    a = a || {};
    var v = a.v || 'Violett', s = '', g = id('g'), r = id('r');
    var Y = [120, 80], Rr = [76, 156], B = [164, 156], rad = 70;
    s += '<defs><clipPath id="' + g + '"><circle cx="' + Y[0] + '" cy="' + Y[1] + '" r="' + rad + '"/></clipPath><clipPath id="' + r + '"><circle cx="' + Rr[0] + '" cy="' + Rr[1] + '" r="' + rad + '"/></clipPath></defs>';
    s += C(Y[0], Y[1], rad, st(FARBE.gelb)) + C(Rr[0], Rr[1], rad, st(FARBE.rot)) + C(B[0], B[1], rad, st(FARBE.blau));
    s += '<g clip-path="url(#' + g + ')">' + C(Rr[0], Rr[1], rad, st(FARBE.orange)) + C(B[0], B[1], rad, st(FARBE.gruen)) + '</g>';
    s += '<g clip-path="url(#' + r + ')">' + C(B[0], B[1], rad, st(FARBE.violett)) + '<g clip-path="url(#' + g + ')">' + C(B[0], B[1], rad, st(FARBE.braun)) + '</g></g>';
    [Y, Rr, B].forEach(function (p) { s += C(p[0], p[1], rad, st('none', 'rgba(0,0,0,.25)', 1.2)); });
    var w = 'g-x g-b', dk = 'fill:#212529', li = 'fill:#fff';
    s += T(120, 50, 'Gelb', w, 'middle', dk) + T(44, 184, 'Rot', w, 'middle', li) + T(196, 184, 'Blau', w, 'middle', li);
    s += T(78, 106, 'Orange', 'g-x g-b g-s13', 'middle', dk) + T(162, 106, 'Grün', 'g-x g-b g-s13', 'middle', li) + T(120, 206, v, 'g-x g-b g-s13', 'middle', li);
    var kreise = teil(240, 230, s, 'Drei Farbkreise überlappen sich');
    var gl = T(0, 20, 'Grundfarben', 'g-x g-b g-xl', 'start');
    [['Gelb', FARBE.gelb], ['Rot', FARBE.rot], ['Blau', FARBE.blau]].forEach(function (f, i) { gl += klecks(16, 50 + i * 34, 13, 11 + i * 7, f[1]) + T(38, 56 + i * 34, f[0], 'g-x', 'start'); });
    gl += T(0, 162, 'kann man nicht', 'g-x g-m g-s13', 'start') + T(0, 180, 'aus anderen mischen', 'g-x g-m g-s13', 'start');
    var ml = T(0, 20, 'Mischfarben', 'g-x g-b g-xl', 'start');
    [[FARBE.gelb, FARBE.rot, FARBE.orange, 'Orange'], [FARBE.gelb, FARBE.blau, FARBE.gruen, 'Grün'], [FARBE.rot, FARBE.blau, FARBE.violett, v]].forEach(function (m, i) {
      var y = 50 + i * 34;
      ml += klecks(10, y, 10, 31 + i, m[0]) + T(28, y + 5, '+', 'g-x g-b') + klecks(44, y, 10, 41 + i, m[1]) + T(62, y + 5, '=', 'g-x g-b') + klecks(80, y, 12, 51 + i, m[2]) + T(98, y + 5, m[3], 'g-x g-b', 'start');
    });
    ml += T(0, 162, 'alle drei zusammen:', 'g-x g-m g-s13', 'start') + T(0, 180, 'ein dunkles Braun', 'g-x g-m g-s13', 'start');
    return reihe([kreise, teil(160, 190, gl, 'Grundfarben'), teil(160, 190, ml, 'Mischfarben')]);
  };

  /* Heller und dunkler mischen  {f:["#1C6FD6","#E03131"]} */
  LG['hell-dunkel'] = function (a) {
    a = a || {};
    var cols = a.f || [FARBE.blau, FARBE.rot], s = '', x0 = 6, sw = 50, gap = 6, st7 = sw + gap;
    s += T(x0 + 1.5 * st7 - gap / 2, 18, 'mit Weiß: heller', 'g-x g-b') + A(x0 + 2.7 * st7, 30, x0 + 4, 30, MUT);
    s += T(x0 + 5.5 * st7 - gap / 2, 18, 'mit Schwarz: dunkler', 'g-x g-b') + A(x0 + 4.3 * st7 - gap, 30, x0 + 7 * st7 - gap - 4, 30, MUT);
    cols.forEach(function (c, r) {
      var y = 46 + r * 60;
      [0.78, 0.55, 0.3, 0, 0.25, 0.48, 0.68].forEach(function (t, i) {
        s += strich(x0 + i * st7, y, sw, 44, i < 3 ? mix(c, '#FFFFFF', t) : i === 3 ? c : mix(c, '#101010', t));
      });
      s += C(x0 + 3 * st7 + sw / 2, y + 22, 29, st('none', INK, 1.5, 'stroke-dasharray:4 4'));
    });
    s += T(x0 + 3 * st7 + sw / 2, 46 + cols.length * 60 + 10, 'reine Farbe', 'g-x g-b g-s13');
    return svg(400, 46 + cols.length * 60 + 18, s, 'Farben heller und dunkler mischen');
  };

  /* Warme und kalte Farben  {t:1} zeigt auch die Wirkung */
  LG['warm-kalt'] = function (a) {
    a = a || {};
    var g1 = id('w'), g2 = id('k');
    var warm = '<defs>' + grad(g1, '#FFE066', '#FF8A3D') + '</defs>' + R(0, 0, 260, 170, 'fill:url(#' + g1 + ')') + C(170, 70, 34, st('#FFF3BF')) + C(170, 70, 46, st('rgba(255,243,191,.35)')) +
      P('M0 120 Q70 90 140 118 T260 110 V170 H0Z', st('#F76707')) + P('M0 140 Q90 118 170 144 T260 138 V170 H0Z', st('#E8590C')) + P('M0 158 Q60 146 130 160 T260 156 V170 H0Z', st('#C92A2A')) +
      P('M54 150 q-10 -18 2 -36 q2 12 10 14 q-2 -14 8 -26 q4 18 8 22 q6 -8 4 -16 q14 16 4 42z', st('#FFD43B', '#E8590C', 1.5)) + P('M62 150 q-4 -10 3 -18 q4 8 8 8 q2 6 -1 10z', st('#FFF3BF'));
    var kalt = '<defs>' + grad(g2, '#D0EBFF', '#1864AB') + '</defs>' + R(0, 0, 260, 170, 'fill:url(#' + g2 + ')') + C(196, 40, 16, st('#F8F9FA')) + C(203, 36, 14, st('#A5D8FF')) +
      PG([[20, 122], [60, 58], [86, 92], [104, 70], [150, 122]], st('#E7F5FF', '#74C0FC', 1.5)) + PG([[60, 58], [72, 122], [86, 92]], st('#A5D8FF')) +
      PG([[140, 122], [182, 80], [226, 122]], st('#D0EBFF', '#74C0FC', 1.5)) + PG([[182, 80], [196, 122], [226, 122]], st('#74C0FC')) +
      R(0, 122, 260, 48, st('#1971C2')) + P('M10 136 q10 -5 20 0 t20 0 M90 146 q10 -5 20 0 t20 0 M170 136 q10 -5 20 0 t20 0 M40 158 q10 -5 20 0 t20 0 M150 160 q10 -5 20 0 t20 0', st('none', '#A5D8FF', 1.6, 'stroke-linecap:round')) +
      P('M120 140 q16 -10 30 0 q-14 10 -30 0z M150 140 l8 -6 v12z', st('#3BC9DB'));
    function seite(bildInhalt, farben, seed, titel, text, wirkung, wfarbe) {
      var s = bild(5, 5, 260, 170, bildInhalt);
      farben.forEach(function (c, i) { s += klecks(87 + i * 32, 200, 12, seed + i, c); });
      s += T(135, 238, titel, 'g-x g-b g-xl') + T(135, 258, text, 'g-x g-m g-s13');
      if (wirkung) s += T(135, 278, wirkung, 'g-x g-b g-s13', 'middle', 'fill:' + wfarbe);
      return teil(270, wirkung ? 288 : 268, s, titel);
    }
    return reihe([
      seite(warm, ['#E03131', '#FD7E14', '#FFA94D', '#FFD43B'], 70, 'Warme Farben', 'Rot, Orange, Gelb – wie Feuer und Sonne', a.t ? 'wirken nah, lebendig, aufregend' : '', '#E8590C'),
      seite(kalt, ['#1864AB', '#1C7ED6', '#15AABF', '#12B886'], 80, 'Kalte Farben', 'Blau, Türkis, Blaugrün – wie Wasser und Eis', a.t ? 'wirken fern, ruhig, kühl' : '', '#1C7ED6')
    ]);
  };

  /* Farbkreis mit 12 Farben und Farbstern in der Mitte  {k:1} zeigt Komplementärpaare */
  var KREIS = [['Gelb', '#FFD43B'], ['Gelborange', '#FFA922'], ['Orange', '#FD7E14'], ['Rotorange', '#F2542D'], ['Rot', '#E03131'], ['Rotviolett', '#C2255C'], ['Violett', '#7B3FA0'], ['Blauviolett', '#5544B0'], ['Blau', '#1C5FC9'], ['Blaugrün', '#1098AD'], ['Grün', '#2F9E44'], ['Gelbgrün', '#94C93D']];
  LG['farbkreis'] = function (a) {
    a = a || {};
    var cx = 180, cy = 170, R1 = 128, R0 = 88, s = '', i;
    function pt(r, deg) { var t = deg * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }
    for (i = 0; i < 12; i++) {
      var m = -90 + i * 30, a0 = (m - 15) * Math.PI / 180, a1 = (m + 15) * Math.PI / 180;
      var d = 'M' + f1(cx + R0 * Math.cos(a0)) + ' ' + f1(cy + R0 * Math.sin(a0)) + 'L' + f1(cx + R1 * Math.cos(a0)) + ' ' + f1(cy + R1 * Math.sin(a0)) +
        'A' + R1 + ' ' + R1 + ' 0 0 1 ' + f1(cx + R1 * Math.cos(a1)) + ' ' + f1(cy + R1 * Math.sin(a1)) + 'L' + f1(cx + R0 * Math.cos(a1)) + ' ' + f1(cy + R0 * Math.sin(a1)) +
        'A' + R0 + ' ' + R0 + ' 0 0 0 ' + f1(cx + R0 * Math.cos(a0)) + ' ' + f1(cy + R0 * Math.sin(a0)) + 'Z';
      s += P(d, st(KREIS[i][1], 'var(--surface)', 2));
    }
    var rs = 74, Yv = pt(rs, -90), Rv = pt(rs, 30), Bv = pt(rs, 150), Ov = pt(rs, -30), Vv = pt(rs, 90), Gv = pt(rs, 210), O = [cx, cy];
    function mid(p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }
    var sep = 'var(--surface)';
    s += PG([O, mid(Yv, Bv), Yv, mid(Yv, Rv)], st(KREIS[0][1], sep, 1.5)) + PG([O, mid(Yv, Rv), Rv, mid(Rv, Bv)], st(KREIS[4][1], sep, 1.5)) + PG([O, mid(Rv, Bv), Bv, mid(Bv, Yv)], st(KREIS[8][1], sep, 1.5));
    s += PG([Yv, Ov, Rv], st(KREIS[2][1], sep, 1.5)) + PG([Rv, Vv, Bv], st(KREIS[6][1], sep, 1.5)) + PG([Bv, Gv, Yv], st(KREIS[10][1], sep, 1.5));
    s += T(cx, cy - 20, '1', 'g-x g-b', 'middle', 'fill:#212529') + T(cx + 20, cy + 18, '1', 'g-x g-b', 'middle', 'fill:#fff') + T(cx - 20, cy + 18, '1', 'g-x g-b', 'middle', 'fill:#fff');
    [Ov, Vv, Gv].forEach(function (p, k) { var q = mid(p, mid(p, O)); s += T(q[0], q[1] + 5, '2', 'g-x g-b', 'middle', k === 0 ? 'fill:#212529' : 'fill:#fff'); });
    [0, 2, 4, 6, 8, 10].forEach(function (k) {
      var p = pt(R1 + 14, -90 + k * 30), anc = Math.abs(p[0] - cx) < 10 ? 'middle' : (p[0] > cx ? 'start' : 'end');
      s += T(p[0], p[1] + (p[1] > cy + 20 ? 12 : p[1] < cy - 20 ? -2 : 5), KREIS[k][0], 'g-x g-b', anc);
    });
    var lg = '', y = 20;
    lg += T(0, y, '1  Grundfarben', 'g-x g-b', 'start') + T(18, y + 19, 'Gelb, Rot, Blau', 'g-x g-m g-s13', 'start');
    lg += T(0, y + 50, '2  Mischfarben', 'g-x g-b', 'start') + T(18, y + 69, 'aus je zwei Grundfarben', 'g-x g-m g-s13', 'start');
    lg += T(0, y + 100, 'Ring: Zwischentöne', 'g-x g-b', 'start') + T(18, y + 119, 'z. B. Gelborange', 'g-x g-m g-s13', 'start');
    var lh = 140;
    if (a.k) {
      lg += T(0, y + 156, 'Komplementärfarben', 'g-x g-b', 'start') + T(0, y + 175, 'liegen sich genau gegenüber:', 'g-x g-m g-s13', 'start');
      [[4, 10], [8, 2], [0, 6]].forEach(function (pr, k) {
        var yy = y + 202 + k * 32;
        lg += R(0, yy - 13, 32, 24, st(KREIS[pr[0]][1]), 4) + R(32, yy - 13, 32, 24, st(KREIS[pr[1]][1]), 4) + T(74, yy + 4, KREIS[pr[0]][0] + ' – ' + KREIS[pr[1]][0], 'g-x', 'start');
      });
      lh = 290;
    }
    return reihe([teil(360, 330, s, 'Farbkreis mit zwölf Farben'), teil(210, lh, lg, 'Erklärung zum Farbkreis')]);
  };

  /* Drei Farbkontraste */
  LG['kontraste'] = function () {
    var g = id('g');
    var hd = R(0, 0, 170, 130, st('#1B2A4A')) + P('M85 28 l11 23 25 3 -18 17 5 25 -23 -12 -23 12 5 -25 -18 -17 25 -3z', st('#FFE066')) +
      C(30, 26, 2, st('#FFE066')) + C(140, 40, 2.4, st('#FFE066')) + C(150, 104, 1.8, st('#FFE066')) + C(24, 96, 2.2, st('#FFE066'));
    var wk = '<defs>' + grad(g, '#1C7ED6', '#22B8CF') + '</defs>' + R(0, 0, 170, 130, 'fill:url(#' + g + ')') + C(85, 64, 34, st('#FD7E14')) + C(85, 64, 24, st('#FFA94D')) +
      P('M0 112 q20 -8 40 0 t40 0 t40 0 t50 0 V130 H0Z', st('#0B7285'));
    var ko = R(0, 0, 170, 130, st('#2F9E44')) + P('M10 120 q30 -60 70 -40 M160 120 q-30 -70 -70 -40', st('none', '#1B6E2D', 6, 'stroke-linecap:round')) +
      P('M30 60 q20 -30 40 0 q-20 14 -40 0z M120 40 q24 -18 36 10 q-22 8 -36 -10z', st('#69DB7C'));
    for (var i = 0; i < 6; i++) { var an = i * Math.PI / 3; ko += E(85 + Math.cos(an) * 16, 64 + Math.sin(an) * 16, 15, 9, st('#E03131'), 'rotate(' + f1(an * 180 / Math.PI) + ' ' + f1(85 + Math.cos(an) * 16) + ' ' + f1(64 + Math.sin(an) * 16) + ')'); }
    ko += C(85, 64, 9, st('#FFD43B'));
    return reihe([[hd, 'Hell-Dunkel', 'Gelb neben Dunkelblau'], [wk, 'Warm-Kalt', 'Orange neben Blau'], [ko, 'Komplementär', 'Rot neben Grün']].map(function (t) {
      return teil(180, 186, bild(5, 5, 170, 130, t[0]) + T(90, 160, t[1], 'g-x g-b') + T(90, 179, t[2], 'g-x g-m g-s13'), t[1]);
    }));
  };

  /* =================== BILDER UND TECHNIKEN =================== */

  /* Bildgattungen in kleinen Rahmen  {a:1} mit Abstraktion */
  LG['bildgattungen'] = function (a) {
    a = a || {};
    var tiles = [
      ['Porträt', 'ein Mensch', '#E7F5FF',
        P('M14 140 q6 -40 46 -42 q40 2 46 42z', st('#3B5BDB')) + R(52, 82, 16, 18, st('#E8B796')) + E(60, 62, 24, 29, st('#F1C9A5')) +
        P('M35 60 q-2 -34 25 -34 q28 0 26 34 q-6 -16 -26 -18 q-18 2 -25 18z', st('#7C4A21')) + C(51, 62, 2.6, st('#212529')) + C(69, 62, 2.6, st('#212529')) +
        P('M52 76 q8 6 16 0', st('none', '#C2255C', 2, 'stroke-linecap:round')) + C(45, 72, 4, st('rgba(250,82,82,.25)')) + C(75, 72, 4, st('rgba(250,82,82,.25)'))],
      ['Landschaft', 'Natur, Stadt, Meer', '#A5D8FF',
        C(92, 30, 13, st('#FFD43B')) + P('M0 88 L30 50 L52 76 L74 44 L120 92 V140 H0Z', st('#91A7FF')) + P('M66 52 l8 -8 8 10 -6 -2z', st('#F8F9FA')) +
        P('M0 100 Q40 80 80 98 T120 94 V140 H0Z', st('#69DB7C')) + P('M0 118 Q50 104 120 116 V140 H0Z', st('#40C057')) + P('M54 140 Q60 116 72 104', st('none', '#E9D8B4', 7, 'stroke-linecap:round')) + baum(26, 118, 0.7)],
      ['Stillleben', 'Obst, Blumen, Dinge', '#FFF4E6',
        R(0, 104, 120, 36, st('#A47148')) + R(0, 102, 120, 5, st('#C08A5B')) + P('M24 104 q-8 -20 2 -34 h14 q10 14 2 34z', st('#4DABF7', '#1C7ED6', 1)) +
        P('M31 70 q-6 -20 -16 -30 M33 70 q2 -24 8 -36 M34 70 q10 -16 20 -20', st('none', '#2F9E44', 2)) + C(15, 38, 7, st('#F06595')) + C(41, 32, 7, st('#FCC419')) + C(55, 48, 6, st('#F06595')) +
        P('M58 104 q0 -14 26 -14 q26 0 26 14z', st('#F1F3F5', '#ADB5BD', 1)) + C(74, 88, 9, st('#E03131')) + C(92, 86, 9, st('#FA5252')) + C(83, 80, 8, st('#82C91E')) + P('M100 92 q2 -14 8 -10 q4 6 -2 12z', st('#FAB005'))],
      ['Abstraktion', 'Formen und Farben', '#F8F9FA',
        C(40, 46, 26, st('#E03131')) + R(56, 66, 52, 52, st('#1C6FD6')) + PG([[10, 130], [44, 78], [78, 130]], st('#FFD43B')) +
        P('M6 20 C40 4 70 40 114 12', st('none', '#212529', 3)) + C(96, 32, 9, st('none', '#212529', 3)) + L(0, 100, 50, 140, st('none', '#2F9E44', 5))]
    ];
    if (!a.a) tiles.pop();
    return reihe(tiles.map(function (t) {
      return teil(136, 210, bild(12, 12, 112, 140, '<g transform="translate(-4 0)">' + t[3] + '</g>', t[2], true) + T(68, 184, t[0], 'g-x g-b') + T(68, 202, t[1], 'g-x g-m g-s13'), t[0]);
    }));
  };

  function pille(x, y, text, col, anc) {
    var w = text.length * 7.6 + 16, x0 = anc === 'end' ? x - w : anc === 'middle' ? x - w / 2 : x;
    return R(x0, y - 16, w, 23, st('rgba(255,255,255,.92)'), 7) + T(x0 + w / 2, y, text, 'g-x g-b g-s13', 'middle', 'fill:' + (col || '#212529'));
  }

  /* Vorne groß, hinten klein: Raumtiefe  {z:1} Vorder-, Mittel-, Hintergrund */
  LG['raumtiefe'] = function (a) {
    a = a || {};
    var g = id('h'), W = 380, H = 280, hz = 110, vp = [190, hz];
    var s = '<defs>' + grad(g, '#74C0FC', '#E7F5FF') + '</defs>' + R(0, 0, W, H, 'fill:url(#' + g + ')');
    s += P('M0 110 L40 70 L80 92 L130 52 L190 100 L240 62 L300 96 L340 74 L380 100 V110 H0Z', st('#B7C7E6'));
    s += P('M0 110 L60 86 L110 104 L170 80 L230 108 L300 84 L380 110Z', st('#9FB3D9'));
    s += P('M0 110 Q100 96 190 108 T380 106 V170 H0Z', st('#A9E34B')) + P('M0 150 Q120 132 380 146 V280 H0Z', st('#69DB7C'));
    s += PG([[60, H], [vp[0] - 4, hz + 2], [vp[0] + 4, hz + 2], [320, H]], st('#E9D8B4'));
    s += P('M' + vp[0] + ' ' + (hz + 4) + ' L' + vp[0] + ' ' + H, st('none', '#FFFFFF', 3, 'stroke-dasharray:14 10'));
    s += R(282, 118, 26, 18, st('#F1F3F5', '#868E96', 1)) + PG([[279, 119], [295, 106], [311, 119]], st('#E8590C'));
    [0.12, 0.42, 0.66, 0.82].forEach(function (t) {
      var sc = 1 - t * 1.02, yl = H - (H - hz) * t;
      s += baum(60 + (vp[0] - 60) * t - 34 * sc, yl, 1.5 * sc + 0.08) + baum(320 + (vp[0] - 320) * t + 34 * sc, yl, 1.5 * sc + 0.08, '#37B24D');
    });
    if (a.z) {
      s += L(0, hz + 8, W, hz + 8, st('none', '#fff', 1.5, 'stroke-dasharray:5 5')) + L(0, 172, W, 172, st('none', '#fff', 1.5, 'stroke-dasharray:5 5'));
      s += pille(W - 8, 34, 'Hintergrund: klein, blass', '#1864AB', 'end') + pille(W - 8, 150, 'Mittelgrund', '#2B8A3E', 'end') + pille(W - 8, 268, 'Vordergrund: groß', '#C92A2A', 'end');
    } else {
      s += pille(W - 8, 34, 'hinten: klein, oben, blass', '#1864AB', 'end') + pille(W - 8, 268, 'vorne: groß, unten', '#C92A2A', 'end');
    }
    return svg(W + 4, H + 4, bild(2, 2, W, H, s), 'Raumtiefe: vorne groß, hinten klein');
  };

  /* Zentralperspektive mit Fluchtpunkt */
  LG['fluchtpunkt'] = function () {
    var g = id('h'), W = 420, H = 300, hz = 124, vx = 210, rl = 110, rr = 310;
    function toVP(x, y, t) { return [x + (vx - x) * t, y + (hz - y) * t]; }
    var s = '<defs>' + grad(g, '#A5D8FF', '#F1F8FF') + '</defs>' + R(0, 0, W, H, 'fill:url(#' + g + ')') + R(0, hz, W, H - hz, st('#CED4DA'));
    s += PG([[rl, H], [vx, hz], [rr, H]], st('#868E96'));
    for (var k = 0; k < 7; k++) {
      var p0 = toVP(vx, H, 1 - Math.pow(0.72, k)), p1 = toVP(vx, H, 1 - Math.pow(0.72, k + 0.5));
      s += L(p0[0], p0[1], p1[0], p1[1], st('none', '#fff', Math.max(1, 5 * Math.pow(0.72, k))));
    }
    [[0, 30, rl, '#F4A261', '#E76F51'], [W, 40, rr, '#8ECAE6', '#219EBC']].forEach(function (h) {
      var xo = h[0], top = h[1], bot = H - 20, tEnd = 0.72, norm = 1 - Math.pow(0.68, 4.5);
      s += PG([[xo, top], toVP(xo, top, tEnd), toVP(xo, bot, tEnd), [xo, bot]], st(h[3], 'rgba(0,0,0,.25)', 1));
      for (var i = 0; i < 4; i++) {
        var m0 = (1 - Math.pow(0.68, i + 0.25)) * tEnd / norm, m1 = (1 - Math.pow(0.68, i + 0.8)) * tEnd / norm;
        [[0.18, 0.4], [0.55, 0.77]].forEach(function (rw) {
          var yA = top + (bot - top) * rw[0], yB = top + (bot - top) * rw[1];
          s += PG([toVP(xo, yA, m0), toVP(xo, yA, m1), toVP(xo, yB, m1), toVP(xo, yB, m0)], st(h[4]));
        });
      }
      s += PG([[xo, bot], toVP(xo, bot, tEnd), toVP(h[2], H, tEnd), [h[2], H]], st('#DEE2E6'));
    });
    [[0, 30], [0, H - 20], [W, 40], [W, H - 20], [rl, H], [rr, H]].forEach(function (p) {
      s += L(p[0], p[1], vx, hz, st('none', '#E03131', 1.5, 'stroke-dasharray:6 5;opacity:.85'));
    });
    s += L(0, hz, W, hz, st('none', '#1C7ED6', 2)) + C(vx, hz, 6, st('#E03131', '#fff', 2));
    s += pille(vx, hz - 18, 'Fluchtpunkt', '#C92A2A', 'middle') + pille(8, hz + 26, 'Horizont = Augenhöhe', '#1864AB', 'start') + pille(W - 8, H - 30, 'Fluchtlinien', '#C92A2A', 'end');
    return svg(W + 4, H + 4, bild(2, 2, W, H, s), 'Zentralperspektive mit Fluchtpunkt');
  };

  /* Licht und Schatten, Schraffur */
  LG['licht-schatten'] = function () {
    var g = id('k'), s = '<defs><radialGradient id="' + g + '" cx="0.38" cy="0.34" r="0.75"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.12" stop-color="#F1F3F5"/><stop offset="0.6" stop-color="#ADB5BD"/><stop offset="1" stop-color="#495057"/></radialGradient></defs>';
    s += C(34, 34, 18, 'fill:#FFD43B;stroke:#F59F00;stroke-width:1.5');
    for (var k = 0; k < 8; k++) { var an = k * Math.PI / 4; s += L(34 + Math.cos(an) * 23, 34 + Math.sin(an) * 23, 34 + Math.cos(an) * 30, 34 + Math.sin(an) * 30, st('none', '#F59F00', 2, 'stroke-linecap:round')); }
    s += T(34, 82, 'Licht', 'g-x g-b', 'middle', DK);
    s += L(62, 52, 130, 98, st('none', '#F59F00', 1.5, 'stroke-dasharray:6 5'));
    s += E(226, 214, 70, 15, st('rgba(33,37,41,.32)'));
    s += C(170, 160, 58, 'fill:url(#' + g + ')');
    s += labD(96, 128, 152, 140, 'Glanzlicht', 'end') + labD(120, 256, 204, 196, 'Eigenschatten', 'end') + labD(228, 256, 250, 220, 'Schlagschatten', 'start');
    var kugel = teil(350, 280, bild(5, 5, 340, 270, s, '#F8F9FA'), 'Kugel mit Licht und Schatten');
    var x = 20, y = 14, a = 50, w = '';
    /* Schlagschatten: alle Ecken der Deckfläche um denselben Vektor (vx, vy) auf den Boden verschoben,
       dadurch laufen die Schattenkanten parallel zu den Würfelkanten. Der Würfel verdeckt den hinteren Teil. */
    var vx = 1.3 * a, vy = 0.2 * a;
    w += PG([[x + a, y + 2.16 * a], [x + a + vx, y + 2.16 * a + vy], [x + 2 * a + vx, y + 1.58 * a + vy], [x + a + vx, y + a + vy], [x + a, y + a]], st('rgba(33,37,41,.3)'));
    w += PG([[x, y + 0.58 * a], [x + a, y], [x + 2 * a, y + 0.58 * a], [x + a, y + 1.16 * a]], st('#F1F3F5', '#495057', 1.2));
    w += PG([[x, y + 0.58 * a], [x + a, y + 1.16 * a], [x + a, y + 2.16 * a], [x, y + 1.58 * a]], st('#CED4DA', '#495057', 1.2));
    w += PG([[x + a, y + 1.16 * a], [x + 2 * a, y + 0.58 * a], [x + 2 * a, y + 1.58 * a], [x + a, y + 2.16 * a]], st('#868E96', '#495057', 1.2));
    w = bild(5, 5, 250, 170, '<g transform="translate(20 0)">' + w + '</g>', '#F8F9FA') + T(130, 198, 'oben hell, links mittel, rechts dunkel', 'g-x g-m g-s13');
    var wuerfel = teil(260, 206, w, 'Würfel mit drei Helligkeiten');
    var h = T(0, 18, 'Schraffur: je dichter, desto dunkler', 'g-x g-b', 'start'), c = id('s');
    [12, 7, 4, -7, -4].forEach(function (d, i) {
      var bx = i * 62, by = 34, inner = R(bx, by, 48, 42, st('#F8F9FA')),   // immer heller Grund, sonst wirkt dicht im dunklen Design hell
        step = Math.abs(d), j;
      h += '<defs><clipPath id="' + c + i + '"><rect x="' + bx + '" y="' + by + '" width="48" height="42"/></clipPath></defs><g clip-path="url(#' + c + i + ')">';
      for (j = -50; j < 100; j += step) inner += L(bx + j, by + 42, bx + j + 42, by, st('none', '#212529', 1.1));
      if (d < 0) for (j = -50; j < 100; j += step) inner += L(bx + j, by, bx + j + 42, by + 42, st('none', '#212529', 1.1));
      h += inner + '</g>' + R(bx, by, 48, 42, st('none', MUT, 1));
    });
    h += T(0, 96, 'hell', 'g-x g-m g-s13', 'start') + T(296, 96, 'dunkel', 'g-x g-m g-s13', 'end');
    return reihe([kugel, wuerfel, teil(300, 104, h, 'Schraffur von hell bis dunkel')]);
  };

  /* Maltechniken (Volksschule) */
  LG['techniken'] = function () {
    var f = id('f');
    var nass = '<defs><filter id="' + f + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs><g filter="url(#' + f + ')" style="opacity:.85">' + P(blob(40, 44, 28, 3, 0.3), st('#4DABF7')) + P(blob(80, 62, 30, 5, 0.3), st('#F783AC')) + P(blob(56, 84, 26, 9, 0.3), st('#FFD43B')) + '</g>' +
      P('M14 100 q20 -10 40 0 t44 -4', st('none', '#748FFC', 3, 'opacity:.5;stroke-linecap:round'));
    var wachs = P(blob(62, 55, 62, 21, 0.12), st('#1864AB')) + P(blob(40, 40, 30, 23, 0.2), st('#1C7ED6')) +
      P('M30 30 l4 10 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1z', st('none', '#FFE066', 2.6, 'stroke-linejoin:round')) +
      P('M60 70 q20 -16 40 0 q-20 16 -40 0z M100 70 l12 -10 v20z', st('none', '#FFFFFF', 2.6, 'stroke-linejoin:round')) + C(72, 68, 2.4, st('#fff')) +
      P('M14 96 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0', st('none', '#FFFFFF', 2.4, 'stroke-linecap:round')) + C(96, 26, 3, st('#FFE066')) + C(20, 76, 2, st('#FFE066'));
    var coll = R(0, 0, 124, 110, st('#FFF9DB')) + riss([[0, 84], [124, 80], [124, 110], [0, 110]], 3, '#69DB7C', 5) +
      riss([[30, 50], [90, 50], [90, 92], [30, 92]], 7, '#FA5252', 3) + riss([[22, 54], [60, 24], [98, 54]], 11, '#CED4DA', 3) +
      P('M38 46 h40 M42 40 h30 M48 34 h20', st('none', '#868E96', 1)) + riss([[52, 66], [68, 66], [68, 92], [52, 92]], 13, '#7048E8', 2) + C(100, 22, 12, st('#FFD43B', 'rgba(0,0,0,.2)', 1));
    var stem = '', rn = rnd(77);
    for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) {
      var cx = 18 + c * 30 + (r % 2) * 14, cy = 20 + r * 34, op = 0.55 + rn() * 0.4;
      stem += P('M' + cx + ' ' + (cy - 11) + ' l3.4 7 7.6 1 -5.6 5.2 1.4 7.6 -6.8 -3.6 -6.8 3.6 1.4 -7.6 -5.6 -5.2 7.6 -1z', st((r + c) % 2 ? '#E64980' : '#FD7E14', 'none', 0, 'opacity:' + op.toFixed(2)));
      stem += C(cx - 2 + rn() * 4, cy + rn() * 4, 1.2, st('rgba(255,255,255,.8)'));
    }
    return reihe([[nass, '#F1F8FF', 'Nass in nass', 'Farben verlaufen'], [wachs, '#E7F5FF', 'Wachs + Wasserfarbe', 'Kreide bleibt sichtbar'], [coll, '#FFF', 'Collage', 'reißen und kleben'], [stem, '#FFF', 'Stempeldruck', 'Kartoffel, Korken']].map(function (t) {
      return teil(134, 166, bild(5, 5, 124, 110, t[0], t[1]) + T(67, 140, t[2], 'g-x g-b g-s13') + T(67, 158, t[3], 'g-x g-m g-s13'), t[2]);
    }));
  };

  /* Hochdruck: spiegelverkehrt */
  LG['hochdruck'] = function () {
    var sans = 'font-size:96px;font-weight:800;font-family:system-ui,Arial,sans-serif;';
    var stock = R(20, 6, 130, 130, st('#DEB887', '#8B5E3C', 1.5), 6) + '<g transform="translate(170 0) scale(-1 1)">' + T(85, 102, 'R', 'g-x', 'middle', sans + 'fill:#343A40') + '</g>' +
      P('M48 22 l-14 9 14 9z', st('#343A40')) + T(85, 160, 'Druckstock', 'g-x g-b') + T(85, 179, 'Bild verkehrt herum', 'g-x g-m g-s13');
    var druck = A(4, 70, 44, 70, '#E8590C') + T(24, 58, 'drucken', 'g-x g-b g-s12', 'middle', 'fill:#E8590C') +
      R(54, 4, 134, 134, st('#FFFFFF', '#ADB5BD', 1), 2) + T(121, 102, 'R', 'g-x', 'middle', sans + 'fill:#C92A2A;opacity:.92') + P('M158 22 l14 9 -14 9z', st('#C92A2A')) +
      T(121, 160, 'Abdruck', 'g-x g-b') + T(121, 179, 'jetzt richtig herum', 'g-x g-m g-s13');
    var x = 20, y = 92, seite = T(80, 18, 'von der Seite', 'g-x g-b');
    seite += P('M' + x + ' ' + (y + 40) + ' V' + y + ' h12 v-10 h18 v10 h14 v-10 h22 v10 h14 v40z', st('#DEB887', '#8B5E3C', 1.5));
    seite += P('M' + (x + 12) + ' ' + (y - 12) + ' h18 M' + (x + 44) + ' ' + (y - 12) + ' h22', st('none', '#C92A2A', 4));
    seite += C(x + 40, y - 26, 12, st('#495057')) + L(x + 40, y - 26, x + 72, y - 54, st('none', '#495057', 3)) + T(x + 78, y - 50, 'Walze', 'g-x g-s13', 'start');
    seite += T(80, y + 66, 'Nur was erhaben ist,', 'g-x g-m g-s13') + T(80, y + 84, 'bekommt Farbe.', 'g-x g-m g-s13');
    return reihe([teil(170, 190, stock, 'Druckstock'), teil(192, 190, druck, 'Abdruck'), teil(160, 190, seite, 'Druckstock von der Seite')]);
  };

  /* =================== KUNSTRICHTUNGEN =================== */
  var STIL = {
    jugendstil: ['Wiener Moderne', 'z. B. Gustav Klimt', 'Gold, Ornamente', function () {
      var g = id('au'), s = '<defs>' + grad(g, '#F2D16B', '#B8860B') + '</defs>' + R(0, 0, 124, 124, 'fill:url(#' + g + ')');
      for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) {
        var x = 8 + i * 30, y = 8 + j * 30;
        if (i === 1 || i === 2) { if (j < 2) continue; }
        if ((i + j) % 2) s += R(x, y, 14, 20, st('#1A1A1A')) + R(x + 3, y + 3, 8, 6, st('#F8F9FA')) + R(x + 3, y + 11, 8, 6, st('#F8F9FA'));
        else s += C(x + 7, y + 10, 8, st('none', '#3B2A06', 1.6)) + C(x + 7, y + 10, 3.2, st(['#E03131', '#1C7ED6', '#2F9E44', '#F8F9FA'][(i * 3 + j) % 4]));
      }
      s += P('M62 66 V20 M62 46 c-14 -4 -22 -18 -10 -26 c8 -4 14 4 8 10 M62 38 c14 -4 22 -18 10 -26 c-8 -4 -14 4 -8 10 M62 26 c-4 -10 4 -18 10 -12', st('none', '#3B2A06', 2.4, 'stroke-linecap:round'));
      return s;
    }],
    impressionismus: ['Impressionismus', 'z. B. Claude Monet', 'Licht und Tupfen', function () {
      var s = '', rn = rnd(1234), x, y;
      for (y = 2; y < 124; y += 5) for (x = 2 + (y % 10 ? 3 : 0); x < 124; x += 7) {
        var c, sky = y < 70, d = Math.hypot(x - 84, y - 50);
        if (sky) c = d < 14 ? ['#FFE066', '#FFF3BF', '#FFA94D'][Math.floor(rn() * 3)] : d < 30 ? ['#FFC078', '#FCC2D7', '#FFE8CC'][Math.floor(rn() * 3)] : ['#A5D8FF', '#D0BFFF', '#BAC8FF', '#E7F5FF'][Math.floor(rn() * 4)];
        else c = Math.abs(x - 84) < 10 + rn() * 6 ? ['#FFA94D', '#FFE066', '#FFC078'][Math.floor(rn() * 3)] : ['#4DABF7', '#748FFC', '#3BC9DB', '#9775FA', '#1C7ED6'][Math.floor(rn() * 5)];
        var an = sky ? (rn() - 0.5) * 1.2 : (rn() - 0.5) * 0.3, len = sky ? 4 : 6;
        s += L(x - Math.cos(an) * len, y - Math.sin(an) * len, x + Math.cos(an) * len, y + Math.sin(an) * len, st('none', c, 4.2, 'stroke-linecap:round'));
      }
      s += P('M18 96 q16 6 36 0 l-4 6 h-28z', st('#343A40', 'none', 0, 'opacity:.8')) + L(34, 96, 34, 76, st('none', '#343A40', 1.6));
      return s;
    }],
    kubismus: ['Kubismus', 'z. B. Pablo Picasso', 'zerlegte Formen', function () {
      var s = R(0, 0, 124, 124, st('#C8A165'));
      [[[[0, 0], [60, 0], [40, 50], [0, 34]], '#8D6E4C'], [[[60, 0], [124, 0], [124, 40], [84, 30]], '#6C7A89'], [[[0, 34], [40, 50], [22, 124], [0, 124]], '#5C4A36'],
        [[[84, 30], [124, 40], [124, 124], [96, 124]], '#A88B62'], [[[40, 50], [84, 30], [96, 124], [22, 124]], '#E9D8B4'],
        [[[40, 50], [62, 22], [84, 30], [70, 66]], '#D9C29A'], [[[62, 66], [96, 80], [82, 102], [54, 98]], '#C8A165']].forEach(function (p) { s += PG(p[0], st(p[1], '#3D3328', 1.4)); });
      s += P('M38 62 q10 -10 20 0 q-10 8 -20 0z', st('#F8F9FA', '#3D3328', 1.4)) + C(48, 62, 3.6, st('#3D3328'));
      s += P('M74 50 l12 8 -12 2z', st('#F8F9FA', '#3D3328', 1.4)) + C(80, 55, 2, st('#3D3328'));
      s += P('M64 58 L84 86 L64 88', st('none', '#3D3328', 2)) + P('M52 102 q10 -6 22 0', st('none', '#9C3A2E', 3, 'stroke-linecap:round'));
      return s;
    }],
    popart: ['Pop-Art', 'z. B. Andy Warhol', 'Alltag, grelle Farben', function () {
      var pt = id('p'), s = '<defs><pattern id="' + pt + '" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.2" fill="rgba(0,0,0,.18)"/></pattern></defs>';
      [['#FFD43B', '#F06595'], ['#F06595', '#94D82D'], ['#3BC9DB', '#FD7E14'], ['#94D82D', '#7950F2']].forEach(function (c, i) {
        var x = (i % 2) * 62, y = Math.floor(i / 2) * 62;
        s += R(x, y, 62, 62, st(c[0])) + R(x, y, 62, 62, 'fill:url(#' + pt + ')');
        s += PG([[x + 22, y + 30], [x + 40, y + 30], [x + 31, y + 56]], st('#E9A15B', '#111', 2));
        s += C(x + 31, y + 24, 12, st(c[1], '#111', 2)) + C(x + 24, y + 30, 6, st(c[1], '#111', 2)) + C(x + 38, y + 30, 6, st(c[1], '#111', 2)) + C(x + 31, y + 11, 3.5, st('#E03131', '#111', 1.5));
        s += P('M' + (x + 27) + ' ' + (y + 18) + ' q3 -3 6 0', st('none', '#fff', 2, 'stroke-linecap:round'));
      });
      return s + L(62, 0, 62, 124, st('none', '#111', 2)) + L(0, 62, 124, 62, st('none', '#111', 2));
    }],
    expressionismus: ['Expressionismus', 'z. B. Egon Schiele', 'starke Farben, Gefühle', function () {
      var s = R(0, 0, 124, 124, st('#F76707'));
      s += P('M0 20 q30 -20 60 4 t64 -6 M0 42 q40 -16 70 6 t54 -4', st('none', '#FFD43B', 6, 'stroke-linecap:round;opacity:.8'));
      s += P('M0 84 Q30 60 62 80 T124 72 V124 H0Z', st('#A9E34B', '#111', 2.5)) + P('M0 104 Q50 88 124 100 V124 H0Z', st('#7950F2', '#111', 2.5));
      s += PG([[18, 92], [20, 62], [36, 48], [52, 60], [50, 90]], st('#E64980', '#111', 2.5)) + PG([[26, 74], [34, 72], [34, 86], [27, 88]], st('#FFE066', '#111', 2));
      s += P('M92 100 L88 60 M88 72 L74 56 M89 66 L104 48', st('none', '#111', 4, 'stroke-linecap:round')) + P(blob(92, 46, 18, 5, 0.35), st('#1C7ED6', '#111', 2.5));
      return s;
    }],
    surrealismus: ['Surrealismus', 'z. B. Salvador Dalí', 'Traumwelten', function () {
      var g = id('su'), s = '<defs>' + grad(g, '#9775FA', '#FFD8A8') + '</defs>' + R(0, 0, 124, 124, 'fill:url(#' + g + ')');
      s += R(0, 84, 124, 40, st('#E0B97E')) + L(0, 84, 124, 84, st('none', '#A0783E', 1));
      s += PG([[44, 108], [124, 118], [124, 124], [40, 124]], st('rgba(60,40,20,.35)'));
      s += R(28, 36, 30, 64, st('#87CEEB', '#5C3A21', 4)) + C(38, 52, 5, st('#fff')) + C(44, 50, 6, st('#fff')) + C(50, 53, 4, st('#fff'));
      s += P('M70 30 q16 -12 34 0 q-18 12 -34 0z M104 30 l10 -8 v16z', st('#FD7E14', '#7C2D12', 1.2)) + C(78, 28, 1.8, st('#111'));
      s += C(98, 70, 6, st('#E03131')) + L(98, 76, 98, 92, st('none', '#5C3A21', 1));
      return s;
    }]
  };
  /* Kunstrichtungen: {s:["impressionismus","kubismus","popart"]} */
  LG['kunststile'] = function (a) {
    a = a || {};
    var list = (a.s || ['impressionismus', 'kubismus', 'popart']).filter(function (k) { return STIL[k]; });
    return reihe(list.map(function (k) {
      var d = STIL[k];
      return teil(140, 204, bild(8, 4, 124, 124, d[3](), '#fff') + T(70, 152, d[0], 'g-x g-b') + T(70, 171, d[1], 'g-x g-m g-s13') + T(70, 190, d[2], 'g-x g-s13'), d[0]);
    }));
  };

  /* Haus im Stil von Hundertwasser */
  function hwHaus(sc) {
    var s = '', cols = ['#E03131', '#1C7ED6', '#2F9E44', '#FD7E14', '#7048E8', '#F06595'];
    s += P('M20 200 C18 150 26 110 22 70 C60 60 120 66 180 60 C184 110 176 150 182 200 Z', st('#FFF3BF', '#343A40', 2.5));
    s += P('M60 200 C58 160 66 120 60 66 L76 66 C82 120 72 160 78 200Z', st('#FFA8A8')) + P('M120 200 C126 150 116 110 124 64 L140 64 C134 110 142 150 136 200Z', st('#A5D8FF'));
    [[38, 92, 14, 18], [96, 86, 12, 16], [154, 90, 13, 15], [40, 146, 12, 15], [98, 136, 15, 19], [156, 146, 12, 16]].forEach(function (w, i) {
      s += E(w[0], w[1], w[2], w[3], st('#E7F5FF', cols[i], 4), 'rotate(' + ((i % 3) * 7 - 7) + ' ' + w[0] + ' ' + w[1] + ')') + L(w[0], w[1] - w[3], w[0], w[1] + w[3], st('none', '#343A40', 1));
    });
    s += P('M86 200 V172 Q100 156 114 172 V200Z', st('#8B5E3C', '#343A40', 2));
    s += P('M22 70 C60 52 120 58 180 60 C170 46 150 38 100 40 C60 40 36 48 22 70Z', st('#69DB7C', '#2B8A3E', 2));
    s += baum(64, 46, 0.7, '#2F9E44') + baum(150, 44, 0.8, '#40C057') + baum(154, 92, 0.42, '#37B24D', '#5C3A21');
    s += R(100, 20, 6, 24, st('#E9D8B4', '#343A40', 1.5)) + P('M103 4 C92 14 92 22 103 24 C114 22 114 14 103 4Z', st('#FCC419', '#E67700', 1.5)) + C(103, 2, 2, st('#E67700'));
    return '<g transform="scale(' + sc + ')">' + s + '</g>';
  }
  LG['hundertwasser'] = function () {
    var haus = teil(240, 240, bild(5, 5, 230, 230, '<g transform="translate(4 6)">' + hwHaus(1.1) + '</g>', '#D0EBFF'), 'Haus im Stil von Hundertwasser');
    var lg = '';
    [['keine geraden Linien', 'alles ist wellig und schief'], ['jedes Fenster ist anders', 'Farbe, Form, Größe'], ['Bäume und Wiese am Haus', 'auf dem Dach und im Fenster'], ['kräftige Farben, Gold', 'z. B. ein goldener Zwiebelturm']].forEach(function (t, i) {
      lg += klecks(8, 16 + i * 50, 7, 90 + i, ['#E03131', '#1C7ED6', '#2F9E44', '#FAB005'][i]) + T(24, 21 + i * 50, t[0], 'g-x g-b', 'start') + T(24, 40 + i * 50, t[1], 'g-x g-m g-s13', 'start');
    });
    lg += T(0, 222, 'Eigene Zeichnung im Stil von', 'g-x g-m g-s12', 'start') + T(0, 238, 'Friedensreich Hundertwasser', 'g-x g-m g-s12', 'start');
    return reihe([haus, teil(250, 244, lg, 'Merkmale')]);
  };

  /* Architektur: Jugendstil, Bauhaus, Hundertwasser */
  LG['architektur'] = function () {
    var jug = R(0, 0, 160, 140, st('#E7F5FF')) + R(0, 118, 160, 22, st('#CED4DA'));
    jug += R(30, 56, 100, 62, st('#F8F9FA', '#2B8A3E', 3)) + P('M40 56 Q80 18 120 56Z', st('#2B8A3E')) + C(80, 30, 4, st('#FCC419'));
    jug += P('M66 118 V82 Q80 68 94 82 V118', st('#D3F9D8', '#2B8A3E', 2.5));
    [48, 112].forEach(function (cx) { jug += C(cx, 76, 8, st('none', '#E5A000', 2)); for (var k = 0; k < 8; k++) { var an = k * Math.PI / 4; jug += L(cx + Math.cos(an) * 8, 76 + Math.sin(an) * 8, cx + Math.cos(an) * 13, 76 + Math.sin(an) * 13, st('none', '#E5A000', 2, 'stroke-linecap:round')); } jug += C(cx, 76, 3, st('#E5A000')); });
    jug += L(30, 96, 130, 96, st('none', '#2B8A3E', 2)) + P('M36 104 q6 -6 12 0 t12 0 M100 104 q6 -6 12 0 t12 0', st('none', '#E5A000', 1.8));
    var bau = R(0, 0, 160, 140, st('#F1F3F5')) + R(0, 118, 160, 22, st('#ADB5BD'));
    bau += R(20, 50, 80, 68, st('#FFFFFF', '#343A40', 1.5)) + R(92, 72, 52, 46, st('#FFFFFF', '#343A40', 1.5));
    bau += R(20, 64, 80, 14, st('#495057')) + R(20, 90, 60, 14, st('#495057')) + R(110, 82, 34, 26, st('#74C0FC', '#343A40', 1.2)) + L(127, 82, 127, 108, st('none', '#343A40', 1));
    bau += R(84, 90, 16, 28, st('#E03131'));
    var hw = R(0, 0, 160, 140, st('#D0EBFF')) + R(0, 108, 160, 32, st('#8CE99A')) + '<g transform="translate(28 4) scale(0.52)">' + hwHaus(1) + '</g>';
    return reihe([[jug, 'Jugendstil', 'z. B. Otto Wagner', 'Schmuck, Gold, Grün'], [bau, 'Bauhaus', '„Form folgt Funktion“', 'schlicht, gerade, Flachdach'], [hw, 'Hundertwasser', 'bunt und wellig', 'Bäume und Wiese am Haus']].map(function (t) {
      return teil(170, 222, bild(5, 5, 160, 140, t[0]) + T(85, 170, t[1], 'g-x g-b') + T(85, 189, t[2], 'g-x g-m g-s13') + T(85, 208, t[3], 'g-x g-s13'), t[1]);
    }));
  };

  /* =================== GESTALTEN, FOTO, FILM =================== */

  /* Typografie: Serifen */
  LG['typografie'] = function () {
    var top = 30, base = 130;
    function H(serif) {
      var x = 30, w = 22, gap = 50, col = 'var(--ink)', d = '';
      d += R(x, top, w, base - top, st(col)) + R(x + w + gap, top, w, base - top, st(col)) + R(x + w, 72, gap, 16, st(col));
      if (serif) {
        [[x - 9, top], [x + w + gap - 9, top], [x - 9, base - 8], [x + w + gap - 9, base - 8]].forEach(function (p) { d += R(p[0], p[1], w + 18, 8, st(col)); });
        [[x + 11, top + 4], [x + w + gap + 11, top + 4], [x + 11, base - 4], [x + w + gap + 11, base - 4]].forEach(function (p) { d += C(p[0], p[1], 14, st('none', '#E03131', 2.2)); });
      }
      return d + L(0, base, 154, base, st('none', MUT, 1, 'stroke-dasharray:4 4'));
    }
    var mit = H(true) + T(77, 166, 'mit Serifen', 'g-x g-b') + T(77, 185, '„Füßchen“, klassisch', 'g-x g-m g-s13') + T(77, 214, 'Lernlandkarte', 'g-x', 'middle', 'font-family:Georgia,\'Times New Roman\',serif;font-size:18px');
    var ohne = H(false) + T(77, 166, 'ohne Serifen', 'g-x g-b') + T(77, 185, 'klar, modern', 'g-x g-m g-s13') + T(77, 214, 'Lernlandkarte', 'g-x', 'middle', 'font-family:system-ui,Arial,sans-serif;font-size:18px');
    var logo = C(77, 82, 52, st('#1C6FD6')) + T(77, 100, 'L<tspan style="fill:#FFD43B">K</tspan>', 'g-x', 'middle', 'font-family:system-ui,Arial,sans-serif;font-weight:800;font-size:50px;fill:#fff;letter-spacing:-2px') +
      T(77, 166, 'Logo', 'g-x g-b') + T(77, 185, 'einfach, gut lesbar,', 'g-x g-m g-s13') + T(77, 204, 'wenige Farben', 'g-x g-m g-s13');
    return reihe([teil(156, 224, mit, 'Schrift mit Serifen'), teil(156, 224, ohne, 'Schrift ohne Serifen'), teil(156, 224, logo, 'Logo-Beispiel')]);
  };

  /* Drittel-Regel beim Fotografieren */
  LG['drittelregel'] = function () {
    var w = 250, h = 160;
    function szene(cxT, hz, sun, grid) {
      var g = id('d'), t = '<defs>' + grad(g, '#FFC9C9', '#FFE8CC') + '</defs>' + R(0, 0, w, h, 'fill:url(#' + g + ')');
      t += C(sun[0], sun[1], 13, st('#FFD43B')) + R(0, hz, w, h - hz, st('#4DABF7')) + P('M0 ' + (hz + 10) + ' h' + w + ' M20 ' + (hz + 24) + ' h60 M140 ' + (hz + 30) + ' h80', st('none', '#A5D8FF', 1.5));
      t += R(cxT - 7, hz - 60, 14, 60, st('#F8F9FA', '#495057', 1.2)) + R(cxT - 7, hz - 44, 14, 10, st('#E03131')) + R(cxT - 7, hz - 22, 14, 10, st('#E03131')) + R(cxT - 9, hz - 70, 18, 10, st('#FFE066', '#495057', 1.2)) + PG([[cxT - 10, hz - 70], [cxT, hz - 80], [cxT + 10, hz - 70]], st('#E03131'));
      t += P('M' + (cxT - 24) + ' ' + hz + ' q24 -10 48 0z', st('#495057'));
      if (grid) {
        [w / 3, 2 * w / 3].forEach(function (x) { t += L(x, 0, x, h, st('none', '#fff', 1.5, 'stroke-dasharray:6 4')); });
        [h / 3, 2 * h / 3].forEach(function (y) { t += L(0, y, w, y, st('none', '#fff', 1.5, 'stroke-dasharray:6 4')); });
        [[w / 3, h / 3], [2 * w / 3, h / 3], [w / 3, 2 * h / 3], [2 * w / 3, 2 * h / 3]].forEach(function (p) { t += C(p[0], p[1], 3.5, st('#fff')); });
      }
      return t;
    }
    return reihe([
      teil(260, 216, bild(5, 5, w, h, szene(w / 2, h / 2, [w / 2 + 50, 40], false)) + T(130, 190, 'alles in der Mitte', 'g-x g-b') + T(130, 209, 'wirkt ruhig, oft langweilig', 'g-x g-m g-s13'), 'Foto mit Motiv in der Mitte'),
      teil(260, 216, bild(5, 5, w, h, szene(w / 3, 2 * h / 3, [2 * w / 3, h / 3], true)) + T(130, 190, 'Drittel-Regel', 'g-x g-b') + T(130, 209, 'Motiv auf einer Linie: spannender', 'g-x g-m g-s13'), 'Foto nach der Drittel-Regel')
    ]);
  };

  /* Storyboard mit Einstellungsgrößen */
  LG['storyboard'] = function () {
    var w = 124, h = 84;
    function figur(x, y, k) {
      return C(x, y, 5 * k, st('#F1C9A5', '#343A40', 1)) + P('M' + x + ' ' + (y + 5 * k) + ' v' + (16 * k) + ' M' + (x - 8 * k) + ' ' + (y + 12 * k) + ' h' + (16 * k) + ' M' + x + ' ' + (y + 21 * k) + ' l-6 ' + (12 * k) + ' M' + x + ' ' + (y + 21 * k) + ' l6 ' + (12 * k), st('none', '#E64980', 3 * k, 'stroke-linecap:round'));
    }
    var b1 = R(0, 0, w, h, st('#D0EBFF')) + P('M0 56 Q60 44 124 54 V84 H0Z', st('#8CE99A')) + baum(22, 58, 0.55) + baum(104, 56, 0.5) + figur(62, 50, 0.45);
    var b2 = R(0, 0, w, h, st('#D0EBFF')) + R(0, 70, w, 14, st('#8CE99A')) + figur(54, 16, 1.6) + C(88, 74, 4, st('#FCC419', '#E67700', 1));
    var b3 = R(0, 0, w, h, st('#D0EBFF')) + P('M22 84 q6 -26 40 -28 q34 2 40 28z', st('#E64980')) + E(62, 38, 20, 24, st('#F1C9A5')) + P('M42 36 q0 -26 20 -26 q22 0 20 26 q-6 -12 -20 -14 q-14 2 -20 14z', st('#7C4A21')) +
      C(54, 38, 4, st('#fff', '#343A40', 1)) + C(70, 38, 4, st('#fff', '#343A40', 1)) + C(54, 38, 1.8, st('#343A40')) + C(70, 38, 1.8, st('#343A40')) + E(62, 52, 4, 5, st('#C2255C'));
    var b4 = R(0, 0, w, h, st('#8CE99A')) + C(46, 42, 14, st('none', '#E5A000', 6)) + R(58, 38, 46, 8, st('#E5A000'), 2) + R(88, 46, 6, 10, st('#E5A000')) + R(98, 46, 6, 8, st('#E5A000'));
    return reihe([[b1, 'Totale', 'Wo sind wir?'], [b2, 'Halbtotale', 'Wer ist da?'], [b3, 'Nah', 'Wie fühlt sie sich?'], [b4, 'Detail', 'Was ist wichtig?']].map(function (t, i) {
      return teil(136, 156, bild(6, 14, w, h, t[0]) + C(10, 14, 10, st('var(--ink)')) + T(10, 18.5, String(i + 1), 'g-x g-b g-s12', 'middle', 'fill:var(--surface)') +
        T(68, 126, t[1], 'g-x g-b') + T(68, 145, t[2], 'g-x g-m g-s13'), t[1]);
    }));
  };
})();
