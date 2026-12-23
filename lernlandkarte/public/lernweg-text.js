/* Lernlandkarte – Bausteine zum Anfassen für alle Fächer (Station „Verstehen“, siehe lernweg.js).
   Im Lernweg: wid: ["wahl", { … }], die Inhalte stehen direkt beim Schritt.
     wahl      { l: Überschrift, w: [[Knopf, HTML], …] }                 antippen und die Erklärung dazu sehen
     sortier   { l: Frage, k: [Gruppe, …], w: [[Wort, Nr. der Gruppe, Begründung], …] }   Wort für Wort zuordnen
     markier   { l: Überschrift, t: "Text mit [[Stelle|Erklärung]]" }    Stellen im Text antippen
     karten    { l: Überschrift, w: [[vorne, hinten], …], s: 'en-GB' }   Karteikarten zum Umdrehen; mit s: vorne anhören
     ordne     { l: Frage, w: [Teile in der richtigen Reihenfolge], e: Satz am Ende }   der Reihe nach antippen
     uhr       englische Uhrzeit einstellen (ohne Inhalte)
   Vorlesen macht das Gerät selbst (speechSynthesis), es wird nichts gespeichert. */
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

  /* ---------- Vorlesen ---------- */
  function hoeren(text, s) {
    return s && window.speechSynthesis ? '<button type="button" class="go ghost whoer" data-sprache="' + s + '" data-text="' + esc(text) + '">' + ic('lautsprecher') + 'Anhören</button>' : '';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.whoer'); if (!b) return;
    var u = new SpeechSynthesisUtterance(b.dataset.text), s = b.dataset.sprache;
    var v = speechSynthesis.getVoices().filter(function (x) { return x.lang.replace('_', '-') === s; });
    u.lang = s; u.rate = .85; u.voice = v.filter(function (x) { return x.localService; })[0] || v[0] || null;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  });

  T.karten = { start: { i: 0, d: 0, alt: 0 }, html: function (s, d) {
    if (s.i !== s.alt) { s.alt = s.i; s.d = 0; }
    var n = d.w.length, w = d.w[s.i];
    return '<p class="wklein">' + d.l + ' <span class="wzahl">' + (s.i + 1) + ' von ' + n + '</span></p>' +
      '<button type="button" class="wkarte" data-w="wid" data-k="d" data-v="' + (s.d ? 0 : 1) + '"><b' + (d.s ? ' lang="' + d.s + '"' : '') + '>' + w[0] + '</b><span role="status">' + (s.d ? w[1] : 'Überleg zuerst, dann umdrehen') + '</span></button>' +
      '<div class="nextrow">' + hoeren(w[0], d.s) + '<button type="button" class="go ghost" data-w="wid" data-k="i" data-v="' + (s.i + 1) % n + '">Nächste' + ic('arrow-right') + '</button></div>';
  } };

  T.ordne = { start: { t: -1, n: 0, f: -1 }, html: function (s, d) {
    if (!s.o || s.t === -2) { s.n = 0; s.f = -1; do s.o = shuf(d.w.map(function (_, i) { return i; })); while (s.o[0] === 0); }
    if (s.t >= 0) { if (s.t === s.n) { s.n++; s.f = -1; } else s.f = s.t; }
    s.t = -1;
    var fertig = s.n === d.w.length;
    return '<p class="wklein">' + d.l + '</p>' + (s.n ? '<ol class="wfolge">' + d.w.slice(0, s.n).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' : '') +
      '<div class="wchips">' + s.o.filter(function (i) { return i >= s.n; }).map(function (i) { return '<button type="button" data-w="wid" data-k="t" data-v="' + i + '">' + d.w[i] + '</button>'; }).join('') + '</div>' +
      '<p class="wsatz" role="status">' + (fertig ? '<b>Genau!</b> ' + d.e : s.f >= 0 ? '„' + d.w[s.f] + '“ kommt erst später.' : s.n ? 'Was kommt danach?' : 'Tippe zuerst auf den Anfang.') + '</p>' +
      (fertig ? '<div class="nextrow"><button type="button" class="go ghost" data-w="wid" data-k="t" data-v="-2">' + ic('retry') + 'Noch einmal</button></div>' : '');
  } };

  var ZAHL = 'twelve one two three four five six seven eight nine ten eleven twelve'.split(' ');
  T.uhr = { start: { h: 2, m: 6 }, html: function (s) {
    if (s.m > 11) { s.m = 0; s.h++; } if (s.m < 0) { s.m = 11; s.h--; } s.h = (s.h + 11) % 12 + 1;
    var m = s.m * 5, vor = m > 30, r = vor ? 60 - m : m, h = vor ? s.h % 12 + 1 : s.h;
    var en = !m ? ZAHL[h] + ' o’clock' : (r === 30 ? 'half' : r === 15 ? 'quarter' : { 5: 'five', 10: 'ten', 20: 'twenty', 25: 'twenty-five' }[r]) + (vor ? ' to ' : ' past ') + ZAHL[h];
    function zeiger(w, l, k) { w = w * Math.PI / 180; return '<path class="' + k + '" d="M70,70L' + (70 + Math.sin(w) * l).toFixed(1) + ',' + (70 - Math.cos(w) * l).toFixed(1) + '"/>'; }
    var b = '<circle class="g-w g-l" cx="70" cy="70" r="64"/>';
    for (var i = 1; i <= 12; i++) b += '<text class="g-x" text-anchor="middle" x="' + (70 + Math.sin(i * Math.PI / 6) * 51).toFixed(1) + '" y="' + (75 - Math.cos(i * Math.PI / 6) * 51).toFixed(1) + '">' + i + '</text>';
    b += zeiger(s.h * 30 + m / 2, 28, 'g-l wzgr') + zeiger(m * 6, 41, 'g-c wzgr') + '<circle class="g-dot" cx="70" cy="70" r="4"/>';
    return WEG.h.svg(140, 140, b, s.h + ':' + (m < 10 ? '0' : '') + m) + '<p class="wwort" role="status" lang="en">It’s ' + en + '.</p>' +
      WEG.h.regler('Stunde', 'h', s.h, 0, 13) + WEG.h.regler('Minuten', 'm', s.m, -1, 12, (m < 10 ? '0' : '') + m) +
      '<div class="nextrow">' + hoeren('It’s ' + en + '.', 'en-GB') + '</div>';
  } };

  var css = document.createElement('style');
  css.textContent = [
    '.wtafel{margin-top:12px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--surface)}.wtafel>:first-child{margin-top:0}.wtafel>:last-child{margin-bottom:0}.wtafel .fig{border:0;padding:4px 0}',
    '.wwort{font:700 1.5rem/1.3 var(--display);text-align:center;margin:10px 0 14px;overflow-wrap:anywhere}.wzahl{float:right}',
    '#wid .wmitte{justify-content:center}#wid .wchips .gut{border-color:var(--ok,#2e8b57);background:color-mix(in oklab,var(--ok,#2e8b57) 18%,var(--surface));opacity:1}#wid .wchips .weg{text-decoration:line-through;opacity:.7}#wid .wchips button:disabled{cursor:default}',
    '.panel .wfolge{margin:10px 0;padding:0;list-style:none;counter-reset:f}.wfolge li{counter-increment:f;display:flex;gap:10px;align-items:center;margin:0;padding:8px 12px;border:1.5px solid var(--c);border-radius:12px;background:color-mix(in oklab,var(--c) 12%,var(--surface));font-weight:600}.wfolge li+li{margin-top:6px}.wfolge li::before{content:counter(f);font-weight:800;color:var(--c)}',
    '.wtext{line-height:2}.wstelle{all:unset;cursor:pointer;font-weight:700;border-bottom:2.5px solid var(--c);padding:3px 1px;border-radius:4px 4px 0 0}.wstelle[aria-pressed=true]{background:color-mix(in oklab,var(--c) 24%,var(--surface))}.wstelle:focus-visible{outline:3px solid var(--c);outline-offset:2px}',
    '.wkarte{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;justify-content:center;gap:8px;width:100%;min-height:130px;padding:16px;text-align:center;border:1.5px solid var(--c);border-radius:16px;background:color-mix(in oklab,var(--c) 8%,var(--surface))}.wkarte>b{font:700 1.35rem/1.3 var(--display);overflow-wrap:anywhere}.wkarte span{color:var(--muted)}.wkarte[data-v="0"] span{color:var(--ink);font-weight:600}.wkarte:focus-visible{outline:3px solid var(--c);outline-offset:2px}',
    '#wid .wzgr{stroke-width:4;stroke-linecap:round}#wid .wreg+.nextrow{margin-top:14px}#wid svg+.wwort{margin-top:6px}'
  ].join('\n');
  document.head.appendChild(css);
})();
