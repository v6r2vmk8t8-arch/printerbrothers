/* Lernlandkarte – gezeichnete Avatare (keine Fotos). 10 Tiere, seit 16.12. etwas detaillierter (Iris, Glanz, Fell/Federn).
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

  /* Große, freundliche Augen: Iris, Pupille und zwei Glanzpunkte */
  function eye(x, y, r, look) {
    look = look || 0;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + WHITE + '"/>' +
      '<circle cx="' + (x + look) + '" cy="' + (y + r * 0.12) + '" r="' + (r * 0.66) + '" fill="#3B2F6E"/>' +
      '<circle cx="' + (x + look) + '" cy="' + (y + r * 0.12) + '" r="' + (r * 0.42) + '" fill="' + INK + '"/>' +
      '<circle cx="' + (x + look - r * 0.22) + '" cy="' + (y - r * 0.16) + '" r="' + (r * 0.22) + '" fill="#fff"/>' +
      '<circle cx="' + (x + look + r * 0.24) + '" cy="' + (y + r * 0.34) + '" r="' + (r * 0.1) + '" fill="#fff" opacity=".85"/>' +
      '<path d="M' + (x - r) + ' ' + (y - r * 0.15) + ' A' + r + ' ' + r + ' 0 0 1 ' + (x + r) + ' ' + (y - r * 0.15) + '" fill="none" stroke="' + INK + '" stroke-width=".9" opacity=".35"/>';
  }
  /* Volumen: Glanz oben links, Schatten unten rechts */
  function glanz(cx, cy, rx, ry) {
    return '<path d="M' + (cx - rx * 0.75) + ' ' + (cy - ry * 0.1) + ' A' + rx + ' ' + ry + ' 0 0 1 ' + (cx + rx * 0.1) + ' ' + (cy - ry * 0.85) + '" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".28"/>';
  }
  function schatten(cx, cy, rx, ry) {
    return '<path d="M' + (cx + rx * 0.85) + ' ' + (cy + ry * 0.2) + ' A' + rx + ' ' + ry + ' 0 0 1 ' + (cx + rx * 0.1) + ' ' + (cy + ry * 0.92) + '" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round" opacity=".14"/>';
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
        '<path d="M22 66 q4 2 6 0 M20 72 q4 2 7 0 M23 78 q3 2 6 0 M78 66 q-4 2 -6 0 M80 72 q-4 2 -7 0 M77 78 q-3 2 -6 0" fill="none" stroke="' + l + '" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>' +
        '<path d="M31 38 q8 -5 15 2 M69 38 q-8 -5 -15 2" fill="none" stroke="' + d + '" stroke-width="2.4" stroke-linecap="round"/>' +
        glanz(50, 62, 25, 28) + schatten(50, 62, 25, 28) +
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
        '<path d="M42 82 h16 M43 87 h14 M45 92 h10" stroke="' + c + '" stroke-width="1.3" stroke-linecap="round" opacity=".6"/>' +
        '<path d="M30 36 q3 -3 6 0 M64 36 q3 -3 6 0 M28 46 q3 -3 6 0 M66 46 q3 -3 6 0" fill="none" stroke="' + d + '" stroke-width="1.4" stroke-linecap="round"/>' +
        '<path d="M20 44 l4 -3 l1 5 M80 44 l-4 -3 l-1 5" fill="none" stroke="' + l + '" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>' +
        glanz(50, 48, 24, 23) + schatten(50, 48, 24, 23) +
        eye(40, 45, 7.5, 0.6) + eye(60, 45, 7.5, -0.6) +
        '<path d="M43 66 Q50 71 57 66" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' +
        cheeks(31, 69, 55, '#FF8FA3');
    } },
    fuchs: { name: 'Fuchs', svg: function (c, l, d) {
      return '<path d="M24 50 L22 16 L44 34 Z M76 50 L78 16 L56 34 Z" fill="' + c + '"/>' +
        '<path d="M28 42 L27 24 L39 34 Z M72 42 L73 24 L61 34 Z" fill="' + INK + '" opacity=".75"/>' +
        '<path d="M50 84 C36 82 22 70 20 52 Q30 34 50 34 Q70 34 80 52 C78 70 64 82 50 84 Z" fill="' + c + '"/>' +
        '<path d="M50 84 C42 83 30 76 22 62 Q36 60 44 66 Q50 70 56 66 Q64 60 78 62 C70 76 58 83 50 84 Z" fill="' + WHITE + '"/>' +
        '<path d="M20 52 l-4 4 l5 1 l-3 4 l6 -1 M80 52 l4 4 l-5 1 l3 4 l-6 -1" fill="' + c + '"/>' +
        '<path d="M22 60 l-3 3 l5 0 M78 60 l3 3 l-5 0" fill="none" stroke="' + WHITE + '" stroke-width="1.4" stroke-linecap="round"/>' +
        '<circle cx="44" cy="73" r=".9" fill="' + INK + '" opacity=".6"/><circle cx="41" cy="71" r=".9" fill="' + INK + '" opacity=".6"/><circle cx="56" cy="73" r=".9" fill="' + INK + '" opacity=".6"/><circle cx="59" cy="71" r=".9" fill="' + INK + '" opacity=".6"/>' +
        '<path d="M33 45 q6 -4 11 0 M56 45 q5 -4 11 0" fill="none" stroke="' + d + '" stroke-width="1.8" stroke-linecap="round"/>' +
        glanz(50, 58, 28, 25) +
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
        '<path d="M23 54 l7 1.5 M23 58 l7 0 M77 54 l-7 1.5 M77 58 l-7 0" stroke="' + d + '" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M28 44 l1 -5 M30 44 l2 -4 M72 44 l-1 -5 M70 44 l-2 -4" stroke="' + l + '" stroke-width="1" stroke-linecap="round"/>' +
        '<path d="M34 80 Q50 88 66 80" fill="none" stroke="' + d + '" stroke-width="3.2" stroke-linecap="round"/>' +
        glanz(50, 56, 28, 26) + schatten(50, 56, 28, 26) +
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
        '<path d="M48 34 Q56 30 60 34 M52 38 Q58 36 63 40" fill="none" stroke="' + l + '" stroke-width="1.3" stroke-linecap="round"/>' +
        '<path d="M28 50 Q24 60 27 68 M31 46 Q27 56 30 64" fill="none" stroke="' + l + '" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>' +
        '<path d="M36 46 q4 -3 8 0 M56 46 q4 -3 8 0" fill="none" stroke="' + d + '" stroke-width="1.2" stroke-linecap="round" opacity=".5"/>' +
        '<path d="M78 22 l1.2 3 l3 1.2 l-3 1.2 l-1.2 3 l-1.2 -3 l-3 -1.2 l3 -1.2 Z" fill="' + GOLD + '"/>' +
        eye(41, 54, 6.5, 0.5) + eye(59, 54, 6.5, -0.5) +
        '<path d="M45 84 Q50 87 55 84" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>' +
        cheeks(36, 64, 64, '#FF8FA3');
    } },
    hase: { name: 'Hase', svg: function (c, l, d) {
      return '<path d="M38 44 C28 30 30 6 38 6 C46 6 46 30 44 44 Z M62 44 C72 30 70 6 62 6 C54 6 54 30 56 44 Z" fill="' + c + '"/>' +
        '<path d="M39 40 C33 28 35 12 38.5 12 C42 12 42 28 42 40 Z M61 40 C67 28 65 12 61.5 12 C58 12 58 28 58 40 Z" fill="#FFB3C4"/>' +
        '<ellipse cx="50" cy="62" rx="27" ry="25" fill="' + c + '"/>' +
        '<ellipse cx="50" cy="72" rx="14" ry="10" fill="' + l + '"/>' +
        '<path d="M46 38 q2 -6 4 -1 q2 -6 4 1" fill="' + c + '" stroke="' + l + '" stroke-width="1" stroke-linejoin="round"/>' +
        '<path d="M24 66 l10 1 M24 71 l10 -1.5 M76 66 l-10 1 M76 71 l-10 -1.5" stroke="' + WHITE + '" stroke-width="1.1" stroke-linecap="round" opacity=".8"/>' +
        '<ellipse cx="38" cy="86" rx="6" ry="4" fill="' + l + '"/><ellipse cx="62" cy="86" rx="6" ry="4" fill="' + l + '"/>' +
        '<path d="M36 85 v2 M38.5 84.5 v2.5 M41 85 v2 M59 85 v2 M61.5 84.5 v2.5 M64 85 v2" stroke="' + d + '" stroke-width=".9" stroke-linecap="round"/>' +
        glanz(50, 62, 27, 25) + schatten(50, 62, 27, 25) +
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
        '<path d="M50 30 L50 26 M50 84 L50 80" stroke="#fff" stroke-width="1" opacity=".4"/>' +
        '<path d="M14 72 l1 2.5 l2.5 1 l-2.5 1 l-1 2.5 l-1 -2.5 l-2.5 -1 l2.5 -1 Z M86 46 l1 2.5 l2.5 1 l-2.5 1 l-1 2.5 l-1 -2.5 l-2.5 -1 l2.5 -1 Z" fill="#fff" opacity=".9"/>' +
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
        '<path d="M44 74 q3 3 6 0 q3 3 6 0 M46 80 q2 2 4 0 q2 2 4 0" fill="none" stroke="' + c + '" stroke-width="1.3" stroke-linecap="round"/>' +
        '<path d="M16 46 Q20 52 24 54 M84 46 Q80 52 76 54" fill="none" stroke="' + l + '" stroke-width="1.2" stroke-linecap="round"/>' +
        '<circle cx="22" cy="28" r="1.3" fill="' + GOLD + '"/><circle cx="80" cy="24" r="1.1" fill="' + GOLD + '"/><circle cx="74" cy="16" r=".8" fill="#FFB547"/>' +
        glanz(50, 60, 23, 26) +
        eye(41, 53, 7, 0.5) + eye(59, 53, 7, -0.5) +
        '<path d="M45 61 L55 61 L50 70 Z" fill="' + GOLD + '" stroke="' + GOLD_D + '" stroke-width="1"/>' +
        cheeks(32, 68, 62, '#FF8FA3');
    } },
    loewe: { name: 'Löwe', svg: function (c, l, d) {
      var p = '', fell = '#F7D9A1', m = '';
      for (var i = 0; i < 14; i++) { var a = i / 14 * Math.PI * 2, x = 50 + Math.cos(a) * 30, y = 54 + Math.sin(a) * 29;
        m += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="10" ry="12" transform="rotate(' + (a * 180 / Math.PI + 90).toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="' + (i % 2 ? c : d) + '"/>'; }
      return m +
        '<circle cx="31" cy="36" r="6" fill="' + fell + '"/><circle cx="69" cy="36" r="6" fill="' + fell + '"/>' +
        '<circle cx="31" cy="36" r="3" fill="' + d + '"/><circle cx="69" cy="36" r="3" fill="' + d + '"/>' +
        '<ellipse cx="50" cy="56" rx="21" ry="22" fill="' + fell + '"/>' +
        '<path d="M44 34 q6 -4 12 0" fill="none" stroke="' + d + '" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>' +
        eye(41, 52, 6.5, 0.5) + eye(59, 52, 6.5, -0.5) +
        '<path d="M34 46 q6 -4 11 -1 M55 45 q5 -3 11 1" fill="none" stroke="' + d + '" stroke-width="2" stroke-linecap="round"/>' +
        '<ellipse cx="50" cy="69" rx="11" ry="8" fill="' + WHITE + '"/>' +
        '<path d="M45.5 62 L54.5 62 L50 67 Z" fill="' + INK + '"/>' +
        '<path d="M50 67 v3 M50 70 q-4 3.5 -7 0.5 M50 70 q4 3.5 7 0.5" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/>' +
        '<circle cx="44" cy="69" r=".9" fill="' + INK + '" opacity=".5"/><circle cx="41" cy="67" r=".9" fill="' + INK + '" opacity=".5"/><circle cx="56" cy="69" r=".9" fill="' + INK + '" opacity=".5"/><circle cx="59" cy="67" r=".9" fill="' + INK + '" opacity=".5"/>' +
        cheeks(33, 67, 62, '#FF8FA3') + glanz(50, 54, 27, 27);
    } },
    pinguin: { name: 'Pinguin', svg: function (c, l, d) {
      var k = mix(c, '#2A2550', 0.45), k2 = mix(c, '#2A2550', 0.25);
      return '<path d="M25 60 Q12 72 18 88 Q26 82 30 70 Z M75 60 Q88 72 82 88 Q74 82 70 70 Z" fill="' + k2 + '"/>' +
        '<ellipse cx="50" cy="60" rx="27" ry="34" fill="' + k + '"/>' +
        '<ellipse cx="50" cy="76" rx="17" ry="18" fill="' + WHITE + '"/>' +
        '<path d="M50 60 C46 50 32 50 32 58 C32 66 42 70 50 70 C58 70 68 66 68 58 C68 50 54 50 50 60 Z" fill="' + WHITE + '"/>' +
        '<path d="M40 82 q4 2 8 0 M52 82 q4 2 8 0" fill="none" stroke="' + l + '" stroke-width="1" opacity=".6"/>' +
        eye(42, 58, 6, 0.5) + eye(58, 58, 6, -0.5) +
        '<path d="M45 64 Q50 61 55 64 L50 70 Z" fill="' + GOLD + '" stroke="' + GOLD_D + '" stroke-width="1" stroke-linejoin="round"/>' +
        '<path d="M28 72 Q50 82 72 72 L72 78 Q50 88 28 78 Z" fill="' + c + '"/>' +
        '<path d="M35 75 l2 6 M43 77 l1 6 M57 77 l-1 6 M65 75 l-2 6" stroke="' + l + '" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M62 78 l5 13 l6 -3 l-5 -11 Z" fill="' + c + '"/>' +
        '<path d="M40 93 q-5 3 -9 1 l6 -4 Z M60 93 q5 3 9 1 l-6 -4 Z" fill="' + GOLD + '"/>' +
        cheeks(36, 64, 66, '#FF8FA3') + glanz(50, 60, 27, 34);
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
      '<ellipse cx="50" cy="97" rx="30" ry="6" fill="#000" opacity=".25"/>' +
      f.svg(c, l, d) +
      '</g>' +
      '<circle cx="50" cy="50" r="49" fill="none" stroke="' + l + '" stroke-opacity=".35" stroke-width="1.5"/></svg>';
    return s;
  }
  window.LERN_FIGUREN = Object.keys(FIG).map(function (k) { return { id: k, name: FIG[k].name }; });
  window.LERN_FARBEN = Object.keys(FARBEN).map(function (k) { return { id: k, name: FARB_NAMEN[k], hex: FARBEN[k] }; });
  window.LERN_AVATAR = avatar;
})();
