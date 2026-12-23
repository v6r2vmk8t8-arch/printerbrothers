/* Lernlandkarte – Bausteine zum Anfassen für alle Fächer (Station „Verstehen“, siehe lernweg.js).
   Im Lernweg: wid: ["wahl", { … }], die Inhalte stehen direkt beim Schritt.
     wahl      { l: Überschrift, w: [[Knopf, HTML], …] }                 antippen und die Erklärung dazu sehen
     sortier   { l: Frage, k: [Gruppe, …], w: [[Wort, Nr. der Gruppe, Begründung], …] }   Wort für Wort zuordnen
     markier   { l: Überschrift, t: "Text mit [[Stelle|Erklärung]]" }    Stellen im Text antippen */
(function () {
  'use strict';
  var T = WEG.teile, chips = WEG.h.chips;
  function html(t) { return lernPrep(t).html; }

  T.wahl = { start: { a: 0 }, html: function (s, d) {
    return '<p class="wklein">' + d.l + '</p>' + chips('a', d.w, s.a, function (x) { return x[0]; }) +
      '<div class="wtafel lern" role="status">' + html(d.w[s.a][1]) + '</div>';
  } };

  T.sortier = { start: { i: 0, v: -1, r: 0, alt: 0 }, html: function (s, d) {
    var n = d.w.length;
    if (s.i !== s.alt) { if (s.i === 0) s.r = 0; s.alt = s.i; s.v = -1; s.fest = -1; }
    if (s.i >= n) return '<p class="wgross">' + s.r + ' von ' + n + '</p><p class="wsatz" role="status">' + (s.r === n ? 'Alles richtig zugeordnet!' : 'Geschafft! Beim nächsten Mal werden es noch mehr.') + '</p>' +
      '<div class="nextrow"><button type="button" class="go ghost" data-w="wid" data-k="i" data-v="0">' + ic('retry') + 'Noch einmal</button></div>';
    var w = d.w[s.i], da = s.v >= 0;
    if (da && s.fest !== s.i) { s.fest = s.i; if (s.v === w[1]) s.r++; }
    return '<p class="wklein">' + d.l + ' <span class="wzahl">' + (s.i + 1) + ' von ' + n + '</span></p><p class="wwort">' + w[0] + '</p>' +
      '<div class="wchips wmitte">' + d.k.map(function (k, i) { return '<button type="button" data-w="wid" data-k="v" data-v="' + i + '" class="' + (da ? (i === w[1] ? 'gut' : i === s.v ? 'weg' : '') : '') + '"' + (da ? ' disabled' : '') + '>' + k + '</button>'; }).join('') + '</div>' +
      '<p class="wsatz" role="status">' + (da ? (s.v === w[1] ? '<b>Stimmt.</b> ' : '<b>Richtig wäre: ' + d.k[w[1]] + '.</b> ') + w[2] : 'Tippe auf die passende Gruppe.') + '</p>' +
      (da ? '<div class="nextrow"><button type="button" class="go ghost" data-w="wid" data-k="i" data-v="' + (s.i + 1) + '">' + (s.i + 1 < n ? 'Nächstes' : 'Fertig') + ic('arrow-right') + '</button></div>' : '');
  } };

  T.markier = { start: { a: -1 }, html: function (s, d) {
    var i = -1, er = '';
    var t = d.t.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, function (_, wort, sinn) {
      i++; if (i === s.a) er = '<b>' + wort + ':</b> ' + sinn;
      return '<button type="button" class="wstelle" data-w="wid" data-k="a" data-v="' + i + '" aria-pressed="' + (i === s.a) + '">' + wort + '</button>';
    });
    return '<p class="wklein">' + d.l + '</p><p class="wtext">' + t + '</p><p class="wsatz" role="status">' + (er || 'Tippe auf eine unterstrichene Stelle.') + '</p>';
  } };

  var css = document.createElement('style');
  css.textContent = [
    '.wtafel{margin-top:12px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--surface)}.wtafel>:first-child{margin-top:0}.wtafel>:last-child{margin-bottom:0}.wtafel .fig{border:0;padding:4px 0}',
    '.wwort{font:700 1.5rem/1.3 var(--display);text-align:center;margin:10px 0 14px;overflow-wrap:anywhere}.wzahl{float:right}',
    '#wid .wmitte{justify-content:center}#wid .wchips .gut{border-color:var(--ok,#2e8b57);background:color-mix(in oklab,var(--ok,#2e8b57) 18%,var(--surface));opacity:1}#wid .wchips .weg{text-decoration:line-through;opacity:.7}#wid .wchips button:disabled{cursor:default}',
    '.wtext{line-height:2}.wstelle{all:unset;cursor:pointer;font-weight:700;border-bottom:2.5px solid var(--c);padding:3px 1px;border-radius:4px 4px 0 0}.wstelle[aria-pressed=true]{background:color-mix(in oklab,var(--c) 24%,var(--surface))}.wstelle:focus-visible{outline:3px solid var(--c);outline-offset:2px}'
  ].join('\n');
  document.head.appendChild(css);
})();
