/* Lernlandkarte – gezeichnete Avatare (keine Fotos).
   LERN_AVATAR(figur, farbe, größe) → SVG-Text. Figuren und Farben siehe LERN_FIGUREN / LERN_FARBEN.
   Wird von der Lern-App und vom Admin-Bereich verwendet. */
(function () {
  'use strict';
  var FARBEN = {
    violett: '#8B5CF6', blau: '#3B82F6', tuerkis: '#14B8A6', gruen: '#22C55E',
    gold: '#EAB308', orange: '#F97316', rot: '#EF4444', rosa: '#EC4899'
  };
  var FARB_NAMEN = { violett: 'Violett', blau: 'Blau', tuerkis: 'Türkis', gruen: 'Grün', gold: 'Gold', orange: 'Orange', rot: 'Rot', rosa: 'Rosa' };

  function hex(c) { c = c.replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
  function mix(a, b, t) {
    var x = hex(a), y = hex(b);
    return '#' + x.map(function (v, i) { return ('0' + Math.round(v + (y[i] - v) * t).toString(16)).slice(-2); }).join('');
  }
  var INK = '#1E1B3A', GOLD = '#F6C744', GOLD_D = '#C9921B', WHITE = '#FFFDF6';

  /* Große, freundliche Augen */
  function eye(x, y, r, look) {
    look = look || 0;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + WHITE + '"/>' +
      '<circle cx="' + (x + look) + '" cy="' + (y + r * 0.12) + '" r="' + (r * 0.58) + '" fill="' + INK + '"/>' +
      '<circle cx="' + (x + look - r * 0.2) + '" cy="' + (y - r * 0.18) + '" r="' + (r * 0.2) + '" fill="#fff"/>';
  }
  function cheeks(x1, x2, y, c) {
    return '<ellipse cx="' + x1 + '" cy="' + y + '" rx="4" ry="2.6" fill="' + c + '" opacity=".55"/>' +
      '<ellipse cx="' + x2 + '" cy="' + y + '" rx="4" ry="2.6" fill="' + c + '" opacity=".55"/>';
  }
  function smile(x, y, w) { return '<path d="M' + (x - w) + ' ' + y + ' Q' + x + ' ' + (y + w * 0.9) + ' ' + (x + w) + ' ' + y + '" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>'; }

  var FIG = {
    eule: { name: 'Eule', svg: function (c, l, d) {
      return '<path d="M30 44 L27 22 L41 34 Z M70 44 L73 22 L59 34 Z" fill="' + d + '"/>' +
        '<ellipse cx="50" cy="62" rx="25" ry="28" fill="' + c + '"/>' +
        '<path d="M26 58 Q16 74 30 86 Q33 72 32 60 Z M74 58 Q84 74 70 86 Q67 72 68 60 Z" fill="' + d + '"/>' +
        '<ellipse cx="50" cy="73" rx="14" ry="15" fill="' + l + '"/>' +
        '<path d="M44 69 q3 3 6 0 q3 3 6 0 M44 76 q3 3 6 0 q3 3 6 0" fill="none" stroke="' + c + '" stroke-width="1.6" stroke-linecap="round"/>' +
        '<circle cx="40" cy="50" r="11" fill="' + l + '"/><circle cx="60" cy="50" r="11" fill="' + l + '"/>' +
        eye(40, 50, 8, 0.6) + eye(60, 50, 8, -0.6) +
        '<path d="M46 58 L54 58 L50 65 Z" fill="' + GOLD + '"/>' +
        '<path d="M42 90 l2 -4 l2 4 M54 90 l2 -4 l2 4" fill="none" stroke="' + GOLD_D + '" stroke-width="2" stroke-linecap="round"/>';
    } },
    drache: { name: 'Drache', svg: function (c, l, d) {
      return '<path d="M24 70 Q8 56 14 40 Q22 52 32 56 Z M76 70 Q92 56 86 40 Q78 52 68 56 Z" fill="' + d + '"/>' +
        '<path d="M37 26 L33 12 L44 24 Z M63 26 L67 12 L56 24 Z" fill="' + GOLD + '"/>' +
        '<ellipse cx="50" cy="84" rx="22" ry="14" fill="' + c + '"/>' +
        '<ellipse cx="50" cy="88" rx="12" ry="9" fill="' + l + '"/>' +
        '<path d="M50 16 l4 8 l-8 0 Z" fill="' + d + '"/>' +
        '<ellipse cx="50" cy="48" rx="24" ry="23" fill="' + c + '"/>' +
        '<ellipse cx="50" cy="62" rx="16" ry="11" fill="' + l + '"/>' +
        '<circle cx="45" cy="60" r="1.6" fill="' + d + '"/><circle cx="55" cy="60" r="1.6" fill="' + d + '"/>' +
        eye(40, 45, 7.5, 0.6) + eye(60, 45, 7.5, -0.6) +
        '<path d="M43 66 Q50 71 57 66" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' +
        cheeks(31, 69, 55, '#FF8FA3');
    } },
    fuchs: { name: 'Fuchs', svg: function (c, l, d) {
      return '<path d="M24 50 L22 16 L44 34 Z M76 50 L78 16 L56 34 Z" fill="' + c + '"/>' +
        '<path d="M28 42 L27 24 L39 34 Z M72 42 L73 24 L61 34 Z" fill="' + INK + '" opacity=".75"/>' +
        '<path d="M50 84 C36 82 22 70 20 52 Q30 34 50 34 Q70 34 80 52 C78 70 64 82 50 84 Z" fill="' + c + '"/>' +
        '<path d="M50 84 C42 83 30 76 22 62 Q36 60 44 66 Q50 70 56 66 Q64 60 78 62 C70 76 58 83 50 84 Z" fill="' + WHITE + '"/>' +
        eye(39, 54, 6.5, 0.5) + eye(61, 54, 6.5, -0.5) +
        '<ellipse cx="50" cy="70" rx="4.5" ry="3.4" fill="' + INK + '"/>' +
        '<path d="M45 75 Q50 79 55 75" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M50 34 Q46 42 50 48 Q54 42 50 34 Z" fill="' + l + '" opacity=".8"/>';
    } },
    katze: { name: 'Katze', svg: function (c, l, d) {
      return '<path d="M25 46 L26 18 L46 32 Z M75 46 L74 18 L54 32 Z" fill="' + c + '"/>' +
        '<path d="M29 38 L30 25 L40 32 Z M71 38 L70 25 L60 32 Z" fill="#FFB3C4"/>' +
        '<ellipse cx="50" cy="56" rx="28" ry="26" fill="' + c + '"/>' +
        '<path d="M44 32 l2 7 M50 30 v8 M56 32 l-2 7" stroke="' + d + '" stroke-width="2.4" stroke-linecap="round"/>' +
        '<ellipse cx="50" cy="68" rx="13" ry="9" fill="' + l + '"/>' +
        eye(39, 53, 7, 0.5) + eye(61, 53, 7, -0.5) +
        '<path d="M47 63 L53 63 L50 66.5 Z" fill="#FF8FA3"/>' +
        '<path d="M50 66.5 v3 M50 69.5 q-3.5 3 -6 0 M50 69.5 q3.5 3 6 0" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M22 62 h12 M22 68 l12 -3 M78 62 h-12 M78 68 l-12 -3" stroke="' + WHITE + '" stroke-width="1.3" stroke-linecap="round" opacity=".85"/>' +
        '<path d="M50 84 l2 5 l5 .4 l-4 3 l1.5 5 l-4.5 -3 l-4.5 3 l1.5 -5 l-4 -3 l5 -.4 Z" fill="' + GOLD + '"/>';
    } },
    einhorn: { name: 'Einhorn', svg: function (c, l, d) {
      var w = mix(c, '#ffffff', 0.82);
      return '<path d="M30 30 Q18 46 24 66 Q16 74 22 86 Q30 72 34 60 Z" fill="' + c + '"/>' +
        '<path d="M28 40 Q20 54 28 70 Q32 58 34 48 Z" fill="' + d + '"/>' +
        '<path d="M50 6 L55.5 30 L44.5 30 Z" fill="' + GOLD + '"/>' +
        '<path d="M46 26 L54 23 M47 19 L53 16.5 M48.5 12.5 L52 11" stroke="' + GOLD_D + '" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M33 34 L30 18 L42 28 Z M67 34 L70 18 L58 28 Z" fill="' + w + '"/>' +
        '<path d="M50 90 C36 90 31 78 32 64 C33 48 34 30 50 28 C66 30 67 48 68 64 C69 78 64 90 50 90 Z" fill="' + w + '"/>' +
        '<ellipse cx="50" cy="78" rx="15" ry="11" fill="' + mix(c, '#ffffff', 0.62) + '"/>' +
        '<ellipse cx="45" cy="78" rx="1.8" ry="2.4" fill="' + d + '"/><ellipse cx="55" cy="78" rx="1.8" ry="2.4" fill="' + d + '"/>' +
        '<path d="M44 34 Q52 26 62 32 Q58 40 66 44 Q56 46 50 40 Z" fill="' + c + '"/>' +
        eye(41, 54, 6.5, 0.5) + eye(59, 54, 6.5, -0.5) +
        '<path d="M45 84 Q50 87 55 84" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>' +
        cheeks(36, 64, 64, '#FF8FA3');
    } },
    hase: { name: 'Hase', svg: function (c, l, d) {
      return '<path d="M38 44 C28 30 30 6 38 6 C46 6 46 30 44 44 Z M62 44 C72 30 70 6 62 6 C54 6 54 30 56 44 Z" fill="' + c + '"/>' +
        '<path d="M39 40 C33 28 35 12 38.5 12 C42 12 42 28 42 40 Z M61 40 C67 28 65 12 61.5 12 C58 12 58 28 58 40 Z" fill="#FFB3C4"/>' +
        '<ellipse cx="50" cy="62" rx="27" ry="25" fill="' + c + '"/>' +
        '<ellipse cx="50" cy="72" rx="14" ry="10" fill="' + l + '"/>' +
        eye(39, 58, 7, 0.5) + eye(61, 58, 7, -0.5) +
        '<ellipse cx="50" cy="68" rx="3.6" ry="2.6" fill="#FF8FA3"/>' +
        '<path d="M50 70.5 v3 M50 73.5 q-4 3 -7 0 M50 73.5 q4 3 7 0" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/>' +
        '<rect x="47" y="75" width="6" height="5" rx="1.2" fill="#fff" stroke="' + INK + '" stroke-width=".8"/>' +
        cheeks(31, 69, 68, '#FF8FA3');
    } },
    stern: { name: 'Stern', svg: function (c, l, d) {
      var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 19 : 40; p.push((50 + Math.cos(a) * r).toFixed(1) + ' ' + (55 + Math.sin(a) * r).toFixed(1)); }
      return '<path d="M' + p.join(' L') + ' Z" fill="' + c + '" stroke="' + l + '" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M50 23 L55 44 L50 40 Z" fill="' + l + '" opacity=".55"/>' +
        eye(42, 53, 6, 0.4) + eye(58, 53, 6, -0.4) +
        smile(50, 63, 6) + cheeks(35, 65, 62, '#FF8FA3') +
        '<circle cx="18" cy="24" r="2" fill="' + GOLD + '"/><circle cx="84" cy="30" r="1.6" fill="' + GOLD + '"/><circle cx="80" cy="84" r="2" fill="' + GOLD + '"/>';
    } },
    feuervogel: { name: 'Feuervogel', svg: function (c, l, d) {
      return '<path d="M50 34 C40 20 44 10 48 4 C49 14 54 16 54 26 C58 18 62 16 64 10 C66 22 62 30 56 36 Z" fill="' + GOLD + '"/>' +
        '<path d="M50 34 C44 24 46 16 48 12 C50 20 53 24 52 32 Z" fill="' + c + '"/>' +
        '<path d="M22 66 Q6 52 10 34 Q20 50 30 54 Z M78 66 Q94 52 90 34 Q80 50 70 54 Z" fill="' + c + '"/>' +
        '<path d="M24 64 Q12 56 12 44 Q22 54 30 56 Z M76 64 Q88 56 88 44 Q78 54 70 56 Z" fill="' + GOLD + '" opacity=".85"/>' +
        '<path d="M40 82 Q36 94 30 98 L70 98 Q64 94 60 82 Z" fill="' + d + '"/>' +
        '<ellipse cx="50" cy="60" rx="23" ry="26" fill="' + c + '"/>' +
        '<ellipse cx="50" cy="72" rx="13" ry="12" fill="' + l + '"/>' +
        eye(41, 53, 7, 0.5) + eye(59, 53, 7, -0.5) +
        '<path d="M45 61 L55 61 L50 70 Z" fill="' + GOLD + '" stroke="' + GOLD_D + '" stroke-width="1"/>' +
        cheeks(32, 68, 62, '#FF8FA3');
    } }
  };

  var STARS = [[14, 30, 1.2], [84, 20, 1.4], [22, 78, 1], [88, 66, 1.1], [70, 10, .9], [10, 56, .9]];
  var uid = 0;
  function avatar(figur, farbe, size) {
    var f = FIG[figur] || FIG.eule, c = FARBEN[farbe] || FARBEN.violett;
    var l = mix(c, '#ffffff', 0.55), d = mix(c, '#000000', 0.28), id = 'av' + (++uid);
    var s = '<svg class="lern-av" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"' + (size ? ' width="' + size + '" height="' + size + '"' : '') + ' role="img" aria-label="' + f.name + '">' +
      '<defs><radialGradient id="' + id + 'b" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="' + mix(c, '#1a1640', 0.55) + '"/><stop offset="1" stop-color="#0d0b24"/></radialGradient>' +
      '<clipPath id="' + id + 'c"><circle cx="50" cy="50" r="50"/></clipPath></defs>' +
      '<circle cx="50" cy="50" r="50" fill="url(#' + id + 'b)"/>' +
      '<g clip-path="url(#' + id + 'c)">' +
      STARS.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#fff" opacity=".8"/>'; }).join('') +
      '<circle cx="50" cy="58" r="34" fill="' + c + '" opacity=".22"/>' +
      f.svg(c, l, d) + '</g></svg>';
    return s;
  }
  window.LERN_FIGUREN = Object.keys(FIG).map(function (k) { return { id: k, name: FIG[k].name }; });
  window.LERN_FARBEN = Object.keys(FARBEN).map(function (k) { return { id: k, name: FARB_NAMEN[k], hex: FARBEN[k] }; });
  window.LERN_AVATAR = avatar;
})();
