/* Lernlandkarte – gezeichnete Avatare (keine Fotos). 10 Figuren × 8 Farben, je Thema ein eigener Zeichenstil:
     „Bunt“ (Zauber-Stil): weiche, freundliche Tiere mit großen Augen, Glanz und dunklem Sticker-Rand.
     „Professionell“ (Orbit, <html data-look="orbit">): flache, kantige Figuren aus wenigen Flächen.
     „Unterwasser“ (<html data-welt="wasser">): die bunten Figuren als Taucher mit Glashelm und Messingkragen.
   Die gespeicherte Figur (z. B. „loewe“) bleibt gleich, nur die Zeichnung wechselt mit dem Thema.
   LERN_AVATAR(figur, farbe, größe, stil) → SVG-Text (stil: 'bunt' | 'profi' | 'wasser', sonst das aktuelle Thema).
   LERN_AVATARE_NEU() zeichnet alle Avatare auf der Seite im aktuellen Thema neu.
   Wird von der Lern-App und vom Admin-Bereich verwendet. */
(function () {
  'use strict';
  var FARBEN = {
    violett: '#8B5CF6', blau: '#3B82F6', tuerkis: '#14B8A6', gruen: '#22C55E',
    gold: '#EAB308', orange: '#F97316', rot: '#EF4444', rosa: '#EC4899',
    schwarz: '#33313F'   /* dunkles Anthrazit statt reinem Schwarz, damit Figur und Hintergrund getrennt bleiben */
  };
  var FARB_NAMEN = { violett: 'Violett', blau: 'Blau', tuerkis: 'Türkis', gruen: 'Grün', gold: 'Gold', orange: 'Orange', rot: 'Rot', rosa: 'Rosa', schwarz: 'Schwarz' };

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
      return '<path d="M27 66 Q5 60 7 32 Q15 43 22 41 Q17 52 31 57 Z M73 66 Q95 60 93 32 Q85 43 78 41 Q83 52 69 57 Z" fill="' + d + '"/>' +
        '<path d="M10 38 Q16 52 28 60 M14 36 Q20 46 24 50 M90 38 Q84 52 72 60 M86 36 Q80 46 76 50" fill="none" stroke="' + l + '" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>' +
        '<ellipse cx="50" cy="94" rx="26" ry="18" fill="' + c + '"/>' +
        '<ellipse cx="50" cy="97" rx="13" ry="14" fill="' + l + '"/>' +
        '<path d="M42 88 h16 M41 93 h18 M41 98 h18" stroke="' + c + '" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>' +
        '<path d="M37 31 Q27 22 29 7 Q36 18 43 27 Z M63 31 Q73 22 71 7 Q64 18 57 27 Z" fill="' + GOLD + '"/>' +
        '<path d="M31 14 l4 1 M32 19 l5 0 M69 14 l-4 1 M68 19 l-5 0" stroke="' + GOLD_D + '" stroke-width="1.2" stroke-linecap="round"/>' +
        '<path d="M43 28 L46.5 17 L50 26 L53.5 17 L57 28 Z" fill="' + d + '"/>' +
        '<path d="M27 44 L15 37 L19 47 L12 52 L27 53 Z M73 44 L85 37 L81 47 L88 52 L73 53 Z" fill="' + l + '"/>' +
        '<ellipse cx="50" cy="48" rx="25" ry="22" fill="' + c + '"/>' +
        '<path d="M44 33 q2 -2 4 0 M52 33 q2 -2 4 0 M48 37 q2 -2 4 0" fill="none" stroke="' + d + '" stroke-width="1.3" stroke-linecap="round"/>' +
        glanz(50, 48, 25, 22) + schatten(50, 48, 25, 22) +
        '<ellipse cx="50" cy="63" rx="16" ry="10.5" fill="' + l + '"/>' +
        '<ellipse cx="44.5" cy="60" rx="1.8" ry="1.3" fill="' + d + '"/><ellipse cx="55.5" cy="60" rx="1.8" ry="1.3" fill="' + d + '"/>' +
        eye(40, 45, 7.5, 0.6) + eye(60, 45, 7.5, -0.6) +
        '<path d="M42 66 Q50 72 58 66" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M53 68.4 l1.6 3.2 l1.6 -3.8 Z" fill="#fff"/>' +
        cheeks(30, 70, 55, '#FF8FA3');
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
      var w = mix(c, '#ffffff', 0.86), m = mix(c, '#ffffff', 0.62);
      return '<path d="M33 30 Q12 46 18 76 Q22 92 34 100 L40 100 Q30 80 34 58 Z" fill="' + c + '"/>' +
        '<path d="M30 40 Q18 56 24 80 Q28 70 33 56 Z" fill="' + l + '" opacity=".85"/>' +
        '<path d="M67 30 Q84 44 80 70 Q78 84 70 94 Q72 76 66 58 Z" fill="' + d + '"/>' +
        '<path d="M34 82 Q50 76 66 82 L72 100 L28 100 Z" fill="' + w + '"/>' +
        '<path d="M35 34 L31 15 L45 28 Z M65 34 L69 15 L55 28 Z" fill="' + w + '"/>' +
        '<path d="M36 30 L34 21 L41 28 Z M64 30 L66 21 L59 28 Z" fill="#FFB3C4"/>' +
        '<path d="M50 25 C64 25 68 38 67 54 C66 68 61 84 50 85 C39 84 34 68 33 54 C32 38 36 25 50 25 Z" fill="' + w + '"/>' +
        glanz(50, 55, 17, 30) +
        '<ellipse cx="50" cy="75" rx="13.5" ry="10" fill="' + m + '"/>' +
        '<ellipse cx="45" cy="75" rx="1.8" ry="2.6" fill="' + d + '"/><ellipse cx="55" cy="75" rx="1.8" ry="2.6" fill="' + d + '"/>' +
        '<path d="M50 3 L55.5 28 L44.5 28 Z" fill="' + GOLD + '"/>' +
        '<path d="M46 24 L54.5 21 M47 17.5 L53.5 15 M48.5 11 L52.5 9.5" stroke="' + GOLD_D + '" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M41 27 Q51 20 61 27 Q57 33 64 40 Q53 41 49 33 Q46 39 38 40 Q43 33 41 27 Z" fill="' + c + '"/>' +
        '<path d="M45 29 Q52 25 58 29 M51 33 Q56 33 60 37" fill="none" stroke="' + l + '" stroke-width="1.3" stroke-linecap="round"/>' +
        eye(41, 53, 6.5, 0.5) + eye(59, 53, 6.5, -0.5) +
        '<path d="M34.5 50 l-3 -2 M35 53 l-3.5 0 M65.5 50 l3 -2 M65 53 l3.5 0" stroke="' + INK + '" stroke-width="1.3" stroke-linecap="round"/>' +
        '<path d="M45.5 81 Q50 84 54.5 81" fill="none" stroke="' + INK + '" stroke-width="1.7" stroke-linecap="round"/>' +
        cheeks(37, 63, 63, '#FF8FA3') +
        '<path d="M80 20 l1.2 3 l3 1.2 l-3 1.2 l-1.2 3 l-1.2 -3 l-3 -1.2 l3 -1.2 Z" fill="' + GOLD + '"/>';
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
      var fell = '#F7D9A1', fell2 = '#EBC27E';
      function maehne(r1, r2, n, off, f) {
        var s = '';
        for (var i = 0; i < n; i++) {
          var a0 = (i + off) / n * Math.PI * 2, a1 = (i + off + 0.5) / n * Math.PI * 2, a2 = (i + off + 1) / n * Math.PI * 2;
          var p = function (a, r) { return (50 + Math.cos(a) * r).toFixed(1) + ' ' + (55 + Math.sin(a) * r * 0.96).toFixed(1); };
          s += (i ? ' Q' : 'M' + p(a0, r2) + ' Q') + p((a0 + a1) / 2, r1 * 0.98) + ' ' + p(a1, r1) + ' Q' + p((a1 + a2) / 2, r1 * 0.98) + ' ' + p(a2, r2);
        }
        return '<path d="' + s + ' Z" fill="' + f + '"/>';
      }
      return maehne(42, 32, 14, 0, d) + maehne(36, 27, 14, 0.5, c) +
        '<path d="M50 20 Q44 28 46 34 M50 20 Q56 28 54 34" fill="none" stroke="' + l + '" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>' +
        '<circle cx="32" cy="37" r="6.5" fill="' + fell + '"/><circle cx="68" cy="37" r="6.5" fill="' + fell + '"/>' +
        '<circle cx="32" cy="37" r="3.2" fill="' + fell2 + '"/><circle cx="68" cy="37" r="3.2" fill="' + fell2 + '"/>' +
        '<ellipse cx="50" cy="57" rx="21" ry="22" fill="' + fell + '"/>' +
        schatten(50, 57, 21, 22) +
        '<path d="M44 37 q6 -3 12 0 M46 41 q4 -2 8 0" fill="none" stroke="' + fell2 + '" stroke-width="1.6" stroke-linecap="round"/>' +
        eye(41, 53, 6.5, 0.5) + eye(59, 53, 6.5, -0.5) +
        '<path d="M34 46 q6 -4 11 -1 M55 45 q5 -3 11 1" fill="none" stroke="' + d + '" stroke-width="2.2" stroke-linecap="round"/>' +
        '<ellipse cx="45" cy="69" rx="6.5" ry="5" fill="' + WHITE + '"/><ellipse cx="55" cy="69" rx="6.5" ry="5" fill="' + WHITE + '"/>' +
        '<path d="M45 62.5 Q50 60.5 55 62.5 L50 67.5 Z" fill="#C2566E"/>' +
        '<path d="M50 67.5 v2.5 M50 70 q-3.5 3.5 -6.5 1 M50 70 q3.5 3.5 6.5 1" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/>' +
        '<circle cx="43" cy="68" r=".9" fill="' + INK + '" opacity=".5"/><circle cx="41" cy="70.5" r=".9" fill="' + INK + '" opacity=".5"/><circle cx="57" cy="68" r=".9" fill="' + INK + '" opacity=".5"/><circle cx="59" cy="70.5" r=".9" fill="' + INK + '" opacity=".5"/>' +
        '<path d="M46 78 Q50 81 54 78 L50 84 Z" fill="' + c + '"/>' +
        cheeks(33, 67, 62, '#FF8FA3') + glanz(50, 57, 21, 22);
    } },
    pinguin: { name: 'Pinguin', svg: function (c, l, d) {
      var k = mix(c, '#1E1B3A', 0.62), k2 = mix(c, '#100E26', 0.72);
      return '<path d="M24 60 Q8 72 13 90 Q22 82 29 70 Z M76 60 Q92 72 87 90 Q78 82 71 70 Z" fill="' + k2 + '"/>' +
        '<path d="M50 20 C70 20 78 40 78 62 C78 86 68 102 50 102 C32 102 22 86 22 62 C22 40 30 20 50 20 Z" fill="' + k + '"/>' +
        '<ellipse cx="50" cy="86" rx="18" ry="20" fill="' + WHITE + '"/>' +
        '<path d="M50 44 C44 33 29 35 30 48 C31 61 42 65 50 65 C58 65 69 61 70 48 C71 35 56 33 50 44 Z" fill="' + WHITE + '"/>' +
        glanz(50, 60, 28, 40) +
        '<path d="M31 32 Q50 2 69 32 Z" fill="' + c + '"/>' +
        '<path d="M42 14 Q46 22 44 31 M55 12 Q56 22 56 31" fill="none" stroke="' + l + '" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>' +
        '<path d="M28 33 Q50 24 72 33 L72 39 Q50 30 28 39 Z" fill="' + l + '"/>' +
        '<circle cx="50" cy="9" r="5.5" fill="' + WHITE + '"/>' +
        eye(42, 50, 5.8, 0.5) + eye(58, 50, 5.8, -0.5) +
        '<path d="M44 58 Q50 54 56 58 Q50 65 44 58 Z" fill="#FFB547" stroke="#E08A1E" stroke-width=".9" stroke-linejoin="round"/>' +
        cheeks(36, 64, 59, '#FF8FA3') +
        '<path d="M26 69 Q50 80 74 69 L75 77 Q50 88 25 77 Z" fill="' + c + '"/>' +
        '<path d="M34 73 l1.5 6 M42 76 l1 6 M58 76 l-1 6 M66 73 l-1.5 6" stroke="' + l + '" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M60 79 L65 96 L72 93 L67 77 Z" fill="' + d + '"/>' +
        '<path d="M65 96 l1 3 M68.5 94.5 l1 3" stroke="' + d + '" stroke-width="1.4" stroke-linecap="round"/>';
    } }
  };

  /* ---------- Thema „Professionell“ (Orbit): flache, kantige Figuren aus wenigen Flächen ----------
     Licht kommt von links: linke Hälfte Grundfarbe, rechte Hälfte dunkler. Kleine Augen, keine Wangen. */
  var PINK = '#0B0C0F', PW = '#F4F4F1', PW2 = '#D9DAD4', ORANGE = '#FFB347';
  function P(d, f, x) { return '<path d="' + d + '" fill="' + f + '"' + (x || '') + '/>'; }
  function rechts(d, f) { return P(d, f, ' opacity=".42"'); }
  function auge(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + PINK + '"/><circle cx="' + (x - r * 0.35) + '" cy="' + (y - r * 0.35) + '" r="' + (r * 0.3) + '" fill="#fff"/>'; }
  var PROFI = {
    eule: { name: 'Eule', svg: function (c, l, d) {
      return P('M30 31 L25 14 L41 26 Z M70 31 L75 14 L59 26 Z', d) +
        P('M30 30 L50 22 L70 30 L72 68 L50 88 L28 68 Z', c) +
        rechts('M50 22 L70 30 L72 68 L50 88 Z', d) +
        P('M36 62 L50 56 L64 62 L60 76 L50 84 L40 76 Z', l, ' opacity=".55"') +
        '<circle cx="40" cy="44" r="10" fill="' + PW + '"/><circle cx="60" cy="44" r="10" fill="' + PW2 + '"/>' +
        auge(41, 45, 4.6) + auge(59, 45, 4.6) +
        P('M46.5 54 L53.5 54 L50 61 Z', ORANGE) +
        '<path d="M42 68 L50 73 L58 68 M44 75 L50 79 L56 75" fill="none" stroke="' + c + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
    } },
    drache: { name: 'Drache', svg: function (c, l, d) {
      return P('M29 52 L8 34 L14 56 L26 62 Z M71 52 L92 34 L86 56 L74 62 Z', d) +
        P('M35 36 L23 11 L43 29 Z M65 36 L77 11 L57 29 Z', l) +
        P('M45 27 L50 14 L55 27 Z', d) +
        P('M50 25 L71 38 L71 62 L50 86 L29 62 L29 38 Z', c) +
        rechts('M50 25 L71 38 L71 62 L50 86 Z', d) +
        P('M35 46 L46 50 L37 54 Z M65 46 L54 50 L63 54 Z', '#FFE066') +
        '<path d="M45 53 L46.5 50.5 M55 53 L53.5 50.5" stroke="' + PINK + '" stroke-width="1.6" stroke-linecap="round"/>' +
        P('M39 62 L61 62 L57 78 L43 78 Z', l) +
        '<circle cx="45.5" cy="67" r="1.8" fill="' + d + '"/><circle cx="54.5" cy="67" r="1.8" fill="' + d + '"/>' +
        P('M44 34 L50 38 L56 34 L50 31 Z', l, ' opacity=".6"');
    } },
    fuchs: { name: 'Fuchs', svg: function (c, l, d) {
      return P('M24 18 L41 35 L28 47 Z M76 18 L59 35 L72 47 Z', c) +
        P('M27 25 L36 35 L29 41 Z M73 25 L64 35 L71 41 Z', PINK, ' opacity=".7"') +
        P('M28 47 L41 35 L50 39 L50 62 Z', c) + P('M72 47 L59 35 L50 39 L50 62 Z', d) +
        P('M41 35 L59 35 L50 39 Z', l) +
        P('M28 47 L50 62 L50 82 L36 67 Z', PW) + P('M72 47 L50 62 L50 82 L64 67 Z', PW2) +
        P('M46 76 L54 76 L50 82 Z', PINK) +
        auge(40, 52, 3.4) + auge(60, 52, 3.4);
    } },
    katze: { name: 'Katze', svg: function (c, l, d) {
      return P('M26 46 L28 15 L45 32 Z M74 46 L72 15 L55 32 Z', c) +
        P('M30 38 L31 24 L40 32 Z M70 38 L69 24 L60 32 Z', l) +
        P('M26 44 L44 31 L56 31 L74 44 L71 68 L50 82 L29 68 Z', c) +
        rechts('M50 31 L56 31 L74 44 L71 68 L50 82 Z', d) +
        P('M40 64 L50 60 L60 64 L56 73 L44 73 Z', l, ' opacity=".5"') +
        '<ellipse cx="41" cy="51" rx="5.2" ry="5.8" fill="' + l + '"/><ellipse cx="59" cy="51" rx="5.2" ry="5.8" fill="' + l + '"/>' +
        '<rect x="40" y="46.5" width="2" height="9" rx="1" fill="' + PINK + '"/><rect x="58" y="46.5" width="2" height="9" rx="1" fill="' + PINK + '"/>' +
        P('M47 60 L53 60 L50 63.5 Z', PINK) +
        '<path d="M20 58 L36 61 M21 66 L36 64 M80 58 L64 61 M79 66 L64 64" stroke="' + PW + '" stroke-width="1.3" stroke-linecap="round" opacity=".75"/>';
    } },
    einhorn: { name: 'Einhorn', svg: function (c, l, d) {
      return P('M44 34 L28 40 L35 48 L25 54 L33 60 L25 68 L35 72 L33 88 L40 88 Z', l) +
        P('M38 90 L38 58 L45 35 L61 30 L77 50 L81 62 L73 68 L59 62 L54 90 Z', c) +
        rechts('M61 30 L77 50 L81 62 L73 68 L59 62 Z', d) +
        P('M48 34 L50 20 L57 32 Z', d) +
        P('M55 31 L67 4 L61 33 Z', PW) + P('M61 17.5 L67 4 L61 33 Z', PW2) +
        '<path d="M57.5 25 L62.5 23.5 M59.5 18 L64 16.5" stroke="' + l + '" stroke-width="1.4" stroke-linecap="round"/>' +
        auge(63, 45, 2.8) + '<circle cx="75" cy="59" r="1.6" fill="' + PINK + '"/>';
    } },
    hase: { name: 'Hase', svg: function (c, l, d) {
      return P('M37 46 L29 8 L40 6 L45 44 Z', c) + P('M63 46 L71 8 L60 6 L55 44 Z', d) +
        P('M36 38 L32 13 L38.5 12 L41.5 38 Z M64 38 L68 13 L61.5 12 L58.5 38 Z', l) +
        P('M29 54 L40 42 L60 42 L71 54 L69 71 L50 82 L31 71 Z', c) +
        rechts('M50 42 L60 42 L71 54 L69 71 L50 82 Z', d) +
        P('M40 66 L50 62 L60 66 L56 75 L44 75 Z', l, ' opacity=".45"') +
        auge(41.5, 57, 3.2) + auge(58.5, 57, 3.2) +
        P('M47 65 L53 65 L50 68.5 Z', PINK) +
        '<rect x="47.2" y="69.5" width="5.6" height="5" fill="' + PW + '"/><path d="M50 69.5 v5" stroke="' + PW2 + '" stroke-width=".8"/>';
    } },
    stern: { name: 'Stern', svg: function (c, l, d) {
      var s = '<ellipse cx="50" cy="52" rx="40" ry="12" fill="none" stroke="' + l + '" stroke-width="1.4" opacity=".55" transform="rotate(-22 50 52)"/>';
      for (var i = 0; i < 5; i++) {
        var a = -Math.PI / 2 + i * 2 * Math.PI / 5, b1 = a - Math.PI / 5, b2 = a + Math.PI / 5;
        var t = (50 + Math.cos(a) * 38).toFixed(1) + ' ' + (53 + Math.sin(a) * 38).toFixed(1);
        var v1 = (50 + Math.cos(b1) * 16).toFixed(1) + ' ' + (53 + Math.sin(b1) * 16).toFixed(1);
        var v2 = (50 + Math.cos(b2) * 16).toFixed(1) + ' ' + (53 + Math.sin(b2) * 16).toFixed(1);
        s += P('M50 53 L' + v1 + ' L' + t + ' Z', i === 4 || i === 0 ? l : c) + P('M50 53 L' + t + ' L' + v2 + ' Z', d);
      }
      return s + auge(45, 52, 2.6) + auge(55, 52, 2.6) +
        '<circle cx="86" cy="38.5" r="3" fill="' + PW + '"/>';
    } },
    feuervogel: { name: 'Feuervogel', svg: function (c, l, d) {
      return P('M50 50 L8 28 L19 47 L6 60 L28 63 L50 67 Z', c) +
        P('M50 50 L92 28 L81 47 L94 60 L72 63 L50 67 Z', d) +
        P('M28 63 L19 47 L36 55 Z', l, ' opacity=".55"') +
        P('M50 74 L37 97 L50 89 L63 97 Z', ORANGE) +
        P('M50 38 L63 56 L50 84 L37 56 Z', c) + rechts('M50 38 L63 56 L50 84 Z', d) +
        P('M50 52 L56 60 L50 72 L44 60 Z', l, ' opacity=".7"') +
        P('M45 24 L38 6 L48 17 L50 2 L53 17 L62 6 L55 24 Z', ORANGE) +
        P('M50 21 L59 26 L59 37 L50 43 L41 37 L41 26 Z', c) + rechts('M50 21 L59 26 L59 37 L50 43 Z', d) +
        auge(45.5, 30, 2.4) + auge(54.5, 30, 2.4) +
        P('M47 36 L53 36 L50 41.5 Z', '#FFE066');
    } },
    loewe: { name: 'Löwe', svg: function (c, l, d) {
      var s = '', n = 12;
      for (var i = 0; i < n; i++) {
        var a = i / n * Math.PI * 2 - Math.PI / 2, w = Math.PI / n;
        var t = (50 + Math.cos(a) * 41).toFixed(1) + ' ' + (55 + Math.sin(a) * 41).toFixed(1);
        var p1 = (50 + Math.cos(a - w) * 22).toFixed(1) + ' ' + (55 + Math.sin(a - w) * 22).toFixed(1);
        var p2 = (50 + Math.cos(a + w) * 22).toFixed(1) + ' ' + (55 + Math.sin(a + w) * 22).toFixed(1);
        var m = (50 + Math.cos(a) * 22).toFixed(1) + ' ' + (55 + Math.sin(a) * 22).toFixed(1);
        s += P('M' + p1 + ' L' + t + ' L' + m + ' Z', c) + P('M' + m + ' L' + t + ' L' + p2 + ' Z', d);
      }
      return s +
        P('M31 38 L36 30 L41 37 Z M69 38 L64 30 L59 37 Z', l) +
        P('M38 35 L62 35 L71 46 L71 63 L61 76 L39 76 L29 63 L29 46 Z', '#E9C98F') +
        rechts('M50 35 L62 35 L71 46 L71 63 L61 76 L50 76 Z', '#8A6A35') +
        auge(41, 50, 3.3) + auge(59, 50, 3.3) +
        P('M41 62 L50 58 L59 62 L56 71 L44 71 Z', PW) + rechts('M50 58 L59 62 L56 71 L50 71 Z', PW2) +
        P('M46 58.5 L54 58.5 L50 63 Z', PINK) +
        '<path d="M50 63 v4 M46 69 L50 67 L54 69" fill="none" stroke="' + PINK + '" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>';
    } },
    pinguin: { name: 'Pinguin', svg: function (c, l, d) {
      var k = mix(c, '#0B0C0F', 0.7);
      return P('M27 50 L12 76 L28 70 Z M73 50 L88 76 L72 70 Z', mix(c, '#0B0C0F', 0.82)) +
        P('M50 14 L71 27 L78 60 L69 100 L31 100 L22 60 L29 27 Z', k) +
        P('M50 14 L71 27 L78 60 L69 100 L50 100 Z', '#000', ' opacity=".25"') +
        P('M50 36 L65 38 L67 54 L50 63 L33 54 L35 38 Z', PW) + P('M50 36 L65 38 L67 54 L50 63 Z', PW2) +
        auge(42.5, 47, 3.3) + auge(57.5, 47, 3.3) +
        P('M45 54 L55 54 L50 61 Z', ORANGE) +
        P('M37 74 L50 70 L63 74 L65 100 L35 100 Z', PW) + P('M50 70 L63 74 L65 100 L50 100 Z', PW2) +
        P('M24 63 L50 66 L76 63 L76 70 L50 73 L24 70 Z', c) + rechts('M50 66 L76 63 L76 70 L50 73 Z', d) +
        P('M60 71 L64 90 L71 88 L67 70 Z', d) +
        P('M44 22 L50 14 L56 22 L50 26 Z', c);
    } }
  };

  var STARS = [[14, 30, 1.2], [84, 20, 1.4], [22, 78, 1], [88, 66, 1.1], [70, 10, .9], [10, 56, .9]];
  var uid = 0;
  function stilJetzt() { return document.documentElement.dataset.look === 'orbit' ? 'profi' : document.documentElement.dataset.welt === 'wasser' ? 'wasser' : 'bunt'; }
  function attr(figur, farbe, stil, name, size) {
    return ' class="lern-av" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"' + (size ? ' width="' + size + '" height="' + size + '"' : '') +
      ' role="img" aria-label="' + name + '" data-fig="' + figur + '" data-farbe="' + farbe + '" data-stil="' + stil + '"';
  }
  function bunt(figur, farbe, size) {
    var f = FIG[figur] || FIG.eule, c = FARBEN[farbe] || FARBEN.violett;
    var l = mix(c, '#ffffff', 0.55), d = mix(c, '#000000', 0.28), id = 'av' + (++uid);
    return '<svg' + attr(figur, farbe, 'bunt', f.name, size) + '>' +
      '<defs><radialGradient id="' + id + 'b" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="' + mix(c, '#1a1640', 0.5) + '"/><stop offset="1" stop-color="#0d0b24"/></radialGradient>' +
      '<clipPath id="' + id + 'c"><circle cx="50" cy="50" r="50"/></clipPath>' +
      /* Sticker-Rand: dunkle Kontur rund um die Figur, darunter ein weicher Schatten */
      '<filter id="' + id + 'r" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="m"/>' +
      '<feFlood flood-color="#120F2E" flood-opacity=".75"/><feComposite in2="m" operator="in" result="k"/>' +
      '<feOffset in="m" dy="2.2" result="o"/><feFlood flood-color="#000" flood-opacity=".28"/><feComposite in2="o" operator="in" result="s"/>' +
      '<feMerge><feMergeNode in="s"/><feMergeNode in="k"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
      '<circle cx="50" cy="50" r="50" fill="url(#' + id + 'b)"/>' +
      '<g clip-path="url(#' + id + 'c)">' +
      STARS.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#fff" opacity=".8"/>'; }).join('') +
      '<circle cx="50" cy="58" r="34" fill="' + c + '" opacity=".22"/>' +
      '<g filter="url(#' + id + 'r)">' + f.svg(c, l, d) + '</g>' +
      '</g>' +
      '<circle cx="50" cy="50" r="49" fill="none" stroke="' + l + '" stroke-opacity=".4" stroke-width="1.5"/></svg>';
  }
  /* Thema „Unterwasser“: bunte Figur im Taucherhelm */
  function taucher(figur, farbe, size) {
    var f = FIG[figur] || FIG.eule, c = FARBEN[farbe] || FARBEN.violett;
    var l = mix(c, '#ffffff', 0.55), d = mix(c, '#000000', 0.28), id = 'av' + (++uid);
    return '<svg' + attr(figur, farbe, 'wasser', f.name, size) + '>' +
      '<defs><linearGradient id="' + id + 'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2FA9C2"/><stop offset="1" stop-color="#06405E"/></linearGradient>' +
      '<linearGradient id="' + id + 'm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B9791F"/><stop offset=".35" stop-color="#FFE2A0"/><stop offset="1" stop-color="#B9791F"/></linearGradient>' +
      '<clipPath id="' + id + 'c"><circle cx="50" cy="50" r="50"/></clipPath><clipPath id="' + id + 'g"><circle cx="50" cy="46" r="39"/></clipPath></defs>' +
      '<circle cx="50" cy="50" r="50" fill="url(#' + id + 'b)"/><g clip-path="url(#' + id + 'c)">' +
      '<path d="M20 0L34 0L22 100L-16 100Z M56 0L64 0L92 100L62 100Z" fill="#fff" opacity=".1"/>' +
      '<ellipse cx="50" cy="104" rx="36" ry="22" fill="' + d + '"/>' +
      '<circle cx="50" cy="46" r="39" fill="' + mix(c, '#0A3A55', 0.62) + '"/>' +
      '<g clip-path="url(#' + id + 'g)"><g transform="translate(11 6.5) scale(.78)">' + f.svg(c, l, d) + '</g></g>' +
      /* Glas: Rand, großer und kleiner Glanz */
      '<circle cx="50" cy="46" r="39" fill="#BDF3FF" fill-opacity=".08" stroke="#E6FBFF" stroke-width="2.4" stroke-opacity=".9"/>' +
      '<path d="M17 42A33.5 33.5 0 0 1 34 16.5" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/><circle cx="41" cy="13.5" r="2" fill="#fff" opacity=".75"/>' +
      '<path d="M22 79Q50 91 78 79L81 88Q50 102 19 88Z" fill="url(#' + id + 'm)" stroke="#7A4D10" stroke-width=".8"/>' +
      '<circle cx="30" cy="87.5" r="1.7" fill="#7A4D10"/><circle cx="50" cy="91" r="1.7" fill="#7A4D10"/><circle cx="70" cy="87.5" r="1.7" fill="#7A4D10"/>' +
      '</g><circle cx="50" cy="50" r="49" fill="none" stroke="#A9F5EA" stroke-opacity=".5" stroke-width="1.5"/></svg>';
  }
  function profi(figur, farbe, size) {
    var f = PROFI[figur] || PROFI.eule, c = FARBEN[farbe] || FARBEN.violett;
    var l = mix(c, '#ffffff', 0.5), d = mix(c, '#000000', 0.35), id = 'av' + (++uid);
    var ring = farbe === 'schwarz' ? l : c;   // bei Schwarz wäre der Ring auf dem dunklen Grund unsichtbar
    return '<svg' + attr(figur, farbe, 'profi', f.name, size) + '>' +
      '<defs><radialGradient id="' + id + 'b" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="' + mix(c, '#0B0C0F', 0.72) + '"/><stop offset="1" stop-color="#0B0C0F"/></radialGradient>' +
      '<clipPath id="' + id + 'c"><circle cx="50" cy="50" r="50"/></clipPath></defs>' +
      '<circle cx="50" cy="50" r="50" fill="url(#' + id + 'b)"/>' +
      '<g clip-path="url(#' + id + 'c)">' +
      '<path d="M0 50 H100 M50 0 V100" stroke="#fff" stroke-opacity=".05" stroke-width=".6"/>' +
      f.svg(c, l, d) + '</g>' +
      /* Umlaufbahn mit Satellit (wie die Galaxien im Thema) */
      '<circle cx="50" cy="50" r="48.5" fill="none" stroke="' + ring + '" stroke-opacity=".35" stroke-width="1.5"/>' +
      '<circle cx="84.3" cy="15.7" r="3" fill="' + ring + '"/><circle cx="84.3" cy="15.7" r="1.2" fill="#fff"/></svg>';
  }
  function avatar(figur, farbe, size, stil) {
    figur = FIG[figur] ? figur : 'eule'; farbe = FARBEN[farbe] ? farbe : 'violett';
    return ({ profi: profi, wasser: taucher }[stil || stilJetzt()] || bunt)(figur, farbe, size);
  }
  /* Nach einem Themenwechsel: alle Avatare auf der Seite neu zeichnen (Größe und Klassen bleiben) */
  function neu() {
    var stil = stilJetzt();
    Array.prototype.forEach.call(document.querySelectorAll('svg.lern-av[data-fig]'), function (alt) {
      if (alt.getAttribute('data-stil') === stil || alt.closest('[data-stil-fest]')) return;
      var t = document.createElement('div');
      t.innerHTML = avatar(alt.getAttribute('data-fig'), alt.getAttribute('data-farbe'), alt.getAttribute('width'));
      var n = t.firstChild;
      alt.getAttribute('class').split(/\s+/).forEach(function (k) { if (k) n.classList.add(k); });
      alt.parentNode.replaceChild(n, alt);
    });
  }
  window.LERN_FIGUREN = Object.keys(FIG).map(function (k) { return { id: k, name: FIG[k].name }; });
  window.LERN_FARBEN = Object.keys(FARBEN).map(function (k) { return { id: k, name: FARB_NAMEN[k], hex: FARBEN[k] }; });
  window.LERN_AVATAR = avatar;
  window.LERN_AVATARE_NEU = neu;
})();
