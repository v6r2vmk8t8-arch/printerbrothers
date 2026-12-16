/* Lernlandkarte – gezeichnete Avatare (keine Fotos), Stil „Orbit“ (seit 16.12.2026).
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
  var INK = '#0B0C0F', WHITE = '#F4F4F1', WHITE2 = '#D9DAD4';

  /* Design „Orbit“: flache, kantige Figuren aus wenigen Flächen (hell/dunkel geteilt wie Facetten),
     kleine Augen, keine Wangen und kein Lächeln. Jede Figur hat eine eigene Silhouette. */
  function P(d, f, x) { return '<path d="' + d + '" fill="' + f + '"' + (x || '') + '/>'; }
  var FIG = {
    eule: { name: 'Eule', svg: function (c, l, d) {
      return P('M30 30 L26 15 L41 26 Z M70 30 L74 15 L59 26 Z', d) +
        P('M30 30 L50 22 L70 30 L72 68 L50 86 L28 68 Z', c) +
        P('M50 22 L70 30 L72 68 L50 86 Z', d, ' opacity=".45"') +
        '<circle cx="40" cy="44" r="10" fill="' + WHITE + '"/><circle cx="60" cy="44" r="10" fill="' + WHITE2 + '"/>' +
        '<circle cx="41" cy="45" r="4.5" fill="' + INK + '"/><circle cx="59" cy="45" r="4.5" fill="' + INK + '"/>' +
        P('M46.5 54 L53.5 54 L50 61 Z', l) +
        '<path d="M40 66 L50 72 L60 66 M43 74 L50 78.5 L57 74" fill="none" stroke="' + l + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>';
    } },
    drache: { name: 'Drache', svg: function (c, l, d) {
      return P('M35 36 L23 12 L43 29 Z M65 36 L77 12 L57 29 Z', l) +
        P('M45 27 L50 15 L55 27 Z', d) +
        P('M50 25 L71 38 L71 62 L50 84 L29 62 L29 38 Z', c) +
        P('M50 25 L71 38 L71 62 L50 84 Z', d, ' opacity=".45"') +
        P('M35 47 L46 50 L37 54 Z M65 47 L54 50 L63 54 Z', '#FFE066') +
        P('M40 63 L60 63 L56 77 L44 77 Z', l) +
        '<circle cx="45.5" cy="68" r="1.8" fill="' + d + '"/><circle cx="54.5" cy="68" r="1.8" fill="' + d + '"/>';
    } },
    fuchs: { name: 'Fuchs', svg: function (c, l, d) {
      return P('M24 19 L41 35 L28 47 Z M76 19 L59 35 L72 47 Z', c) +
        P('M27 25 L36 35 L29 41 Z M73 25 L64 35 L71 41 Z', INK, ' opacity=".7"') +
        P('M28 47 L41 35 L50 39 L50 62 Z', c) + P('M72 47 L59 35 L50 39 L50 62 Z', d) +
        P('M41 35 L59 35 L50 39 Z', l) +
        P('M28 47 L50 62 L50 81 L36 67 Z', WHITE) + P('M72 47 L50 62 L50 81 L64 67 Z', WHITE2) +
        P('M46 76 L54 76 L50 81.5 Z', INK) +
        P('M36 50 L45 52.5 L37.5 55 Z M64 50 L55 52.5 L62.5 55 Z', INK);
    } },
    katze: { name: 'Katze', svg: function (c, l, d) {
      return P('M29 46 L29 18 L47 35 Z M71 46 L71 18 L53 35 Z', c) +
        P('M32 39 L32 26 L41 34 Z M68 39 L68 26 L59 34 Z', d) +
        '<circle cx="50" cy="57" r="24" fill="' + c + '"/>' +
        P('M50 33 A24 24 0 0 1 50 81 Z', d, ' opacity=".4"') +
        '<ellipse cx="41" cy="54" rx="5" ry="5.5" fill="' + l + '"/><ellipse cx="59" cy="54" rx="5" ry="5.5" fill="' + l + '"/>' +
        '<rect x="40" y="49.5" width="2" height="9" rx="1" fill="' + INK + '"/><rect x="58" y="49.5" width="2" height="9" rx="1" fill="' + INK + '"/>' +
        P('M47 63 L53 63 L50 66.5 Z', INK) +
        '<path d="M22 61 L37 63 M23 68 L37 66 M78 61 L63 63 M77 68 L63 66" stroke="' + WHITE + '" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>';
    } },
    einhorn: { name: 'Einhorn', svg: function (c, l, d) {
      return P('M44 34 L28 40 L35 48 L25 54 L33 60 L25 68 L35 72 L33 86 L40 86 Z', l) +
        P('M38 86 L38 58 L45 35 L61 30 L77 50 L81 62 L73 68 L59 62 L54 86 Z', c) +
        P('M61 30 L77 50 L81 62 L73 68 L59 62 Z', d, ' opacity=".35"') +
        P('M48 34 L50 21 L57 32 Z', d) +
        P('M55 31 L67 5 L61 33 Z', WHITE) +
        '<path d="M57.5 25 L62.5 23.5 M59.5 18 L64 16.5 M61.5 11 L65.5 10" stroke="' + l + '" stroke-width="1.4" stroke-linecap="round"/>' +
        '<circle cx="62" cy="44" r="2.6" fill="' + INK + '"/><circle cx="75" cy="59" r="1.6" fill="' + INK + '"/>';
    } },
    hase: { name: 'Hase', svg: function (c, l, d) {
      return '<rect x="33" y="8" width="11" height="40" rx="5.5" fill="' + c + '" transform="rotate(-9 38.5 44)"/>' +
        '<rect x="56" y="8" width="11" height="40" rx="5.5" fill="' + c + '" transform="rotate(9 61.5 44)"/>' +
        '<rect x="36.5" y="13" width="4" height="28" rx="2" fill="' + l + '" transform="rotate(-9 38.5 44)"/>' +
        '<rect x="59.5" y="13" width="4" height="28" rx="2" fill="' + l + '" transform="rotate(9 61.5 44)"/>' +
        '<ellipse cx="50" cy="62" rx="22" ry="20" fill="' + c + '"/>' +
        P('M50 42 A22 20 0 0 1 50 82 Z', d, ' opacity=".4"') +
        '<circle cx="42" cy="59" r="3" fill="' + INK + '"/><circle cx="58" cy="59" r="3" fill="' + INK + '"/>' +
        P('M47 66 L53 66 L50 69.5 Z', l) +
        '<rect x="47" y="70" width="6" height="5" rx="1" fill="' + WHITE + '"/>';
    } },
    stern: { name: 'Stern', svg: function (c, l, d) {
      return '<ellipse cx="50" cy="50" rx="38" ry="13" fill="none" stroke="' + l + '" stroke-width="1.6" opacity=".7" transform="rotate(-24 50 50)"/>' +
        P('M50 14 L56.5 43.5 L86 50 L56.5 56.5 L50 86 L43.5 56.5 L14 50 L43.5 43.5 Z', c) +
        P('M50 14 L56.5 43.5 L86 50 L50 50 Z M50 86 L43.5 56.5 L14 50 L50 50 Z', d, ' opacity=".45"') +
        '<circle cx="50" cy="50" r="4" fill="' + WHITE + '"/>' +
        '<circle cx="84.5" cy="34.5" r="3.2" fill="' + WHITE + '"/>';
    } },
    feuervogel: { name: 'Feuervogel', svg: function (c, l, d) {
      return P('M50 46 L12 26 L21 44 L10 55 L29 58 L50 61 Z', c) +
        P('M50 46 L88 26 L79 44 L90 55 L71 58 L50 61 Z', d) +
        P('M50 73 L41 93 L50 86 L59 93 Z', c) +
        P('M50 33 L59 50 L50 77 L41 50 Z', l) +
        P('M50 25 L46 11 L51 19 L56 9 L54 25 Z', '#FFB347') +
        '<circle cx="50" cy="31" r="6.5" fill="' + c + '"/>' +
        '<circle cx="52" cy="30" r="1.6" fill="' + INK + '"/>';
    } }
  };

  var uid = 0;
  function avatar(figur, farbe, size) {
    var f = FIG[figur] || FIG.eule, c = FARBEN[farbe] || FARBEN.violett;
    var l = mix(c, '#ffffff', 0.5), d = mix(c, '#000000', 0.35), id = 'av' + (++uid);
    return '<svg class="lern-av" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"' + (size ? ' width="' + size + '" height="' + size + '"' : '') + ' role="img" aria-label="' + f.name + '">' +
      '<defs><radialGradient id="' + id + 'b" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="' + mix(c, '#0B0C0F', 0.72) + '"/><stop offset="1" stop-color="#0B0C0F"/></radialGradient>' +
      '<clipPath id="' + id + 'c"><circle cx="50" cy="50" r="50"/></clipPath></defs>' +
      '<circle cx="50" cy="50" r="50" fill="url(#' + id + 'b)"/>' +
      '<g clip-path="url(#' + id + 'c)">' + f.svg(c, l, d) + '</g>' +
      '<circle cx="50" cy="50" r="48.5" fill="none" stroke="' + c + '" stroke-opacity=".35" stroke-width="1.5"/></svg>';
  }
  window.LERN_FIGUREN = Object.keys(FIG).map(function (k) { return { id: k, name: FIG[k].name }; });
  window.LERN_FARBEN = Object.keys(FARBEN).map(function (k) { return { id: k, name: FARB_NAMEN[k], hex: FARBEN[k] }; });
  window.LERN_AVATAR = avatar;
})();
