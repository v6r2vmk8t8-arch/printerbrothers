/* Lernlandkarte – Bausteine zum Anfassen für alle Fächer (Station „Verstehen“, siehe lernweg.js).
   Im Lernweg: wid: ["wahl", { … }], die Inhalte stehen direkt beim Schritt.
     wahl      { l: Überschrift, w: [[Knopf, HTML], …] }                 antippen und die Erklärung dazu sehen
     sortier   { l: Frage, k: [Gruppe, …], w: [[Wort, Nr. der Gruppe, Begründung], …] }   Wort für Wort zuordnen
     markier   { l: Überschrift, t: "Text mit [[Stelle|Erklärung]]" }    Stellen im Text antippen
     karten    { l: Überschrift, w: [[vorne, hinten], …], s: 'en-GB' }   Karteikarten zum Umdrehen; mit s: vorne anhören, bei 'en-GB' auch nachsprechen (sprechen.js)
     ordne     { l: Frage, w: [Teile in der richtigen Reihenfolge], e: Satz am Ende }   der Reihe nach antippen
     zeit      { l, w: [[Ereignis, Jahr (vor Christus negativ), Satz], …] } – zwei Ereignisse vergleichen, Abstand ausrechnen
     roboter   Roboter mit drei Befehlen zum Stern steuern (ohne Inhalte)
     uhr       englische Uhrzeit einstellen (ohne Inhalte)
   Vorgelesen wird mit festen Aufnahmen aus stimme/ (siehe unten), es wird nichts gespeichert. */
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
    return '<p class="wklein">' + d.l + ' <span class="wzahl">' + (s.i + 1) + ' von ' + n + '</span></p><p class="wwort">' + w[0].replace(/\{(\d+)\/(\d+)\}/g, '<span class="frac"><span>$1</span><span>$2</span></span>') + '</p>' +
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

  /* ---------- Vorlesen ----------
     Feste Aufnahmen: stimme/<Stufe>.json und stimme/uhr.json (britisch), stimme/<fr|it|es>-<Stufe>.json (Wahlfächer), { Text: MP3 } (neu aufnehmen: sprache/aufnehmen.py).
     Nur wo eine Aufnahme fehlt, liest das Gerät vor, und nur mit einer Stimme für genau diese Sprache (sonst klingt es nach Akzent). */
  var STIMME = {}, ton = null;
  function stimme(datei) {
    if (!STIMME[datei]) STIMME[datei] = fetch('/stimme/' + datei + '.json').then(function (r) { if (!r.ok) throw r; return r.json(); })
      .then(function (j) { return (STIMME[datei].da = j); }).catch(function () { delete STIMME[datei]; return null; });
    return STIMME[datei];
  }
  WEG.h.stimme = stimme;   // auch für sprechen.js
  function hoeren(text, s, datei) {
    if (!s) return '';
    stimme(datei);   // schon beim Anzeigen laden, damit der Ton beim Antippen sofort kommt
    return '<button type="button" class="go ghost whoer" data-datei="' + datei + '" data-sprache="' + s + '" data-text="' + esc(text) + '">' + ic('lautsprecher') + 'Anhören</button>';
  }
  function geraet(text, s) {
    var v = !window.speechSynthesis ? [] : speechSynthesis.getVoices().filter(function (x) { return x.lang.slice(0, 2) === s.slice(0, 2); });
    v.sort(function (a, b) { return (b.lang.replace('_', '-') === s) - (a.lang.replace('_', '-') === s); });
    if (!v[0]) return false;
    var u = new SpeechSynthesisUtterance(text); u.lang = v[0].lang; u.rate = .85; u.voice = v[0];
    speechSynthesis.cancel(); speechSynthesis.speak(u); return true;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.whoer'); if (!b) return;
    var d = b.dataset, p = stimme(d.datei);
    function los(j) {
      if (ton) ton.pause();
      if (j && j[d.text]) { ton = new Audio('data:audio/mpeg;base64,' + j[d.text]); ton.play().catch(function () {}); }
      else if (!geraet(d.text, d.sprache)) b.lastChild.textContent = j ? 'Hier leider kein Ton' : 'Geht nur mit Internet';
    }
    if (p.da) los(p.da); else p.then(los);
  });

  T.karten = { start: { i: 0, d: 0, alt: 0 }, html: function (s, d) {
    if (s.i !== s.alt) { s.alt = s.i; s.d = 0; }
    var n = d.w.length, w = d.w[s.i];
    return '<p class="wklein">' + d.l + ' <span class="wzahl">' + (s.i + 1) + ' von ' + n + '</span></p>' +
      '<button type="button" class="wkarte" data-w="wid" data-k="d" data-v="' + (s.d ? 0 : 1) + '"><b' + (d.s ? ' lang="' + d.s + '"' : '') + '>' + w[0] + '</b><span role="status">' + (s.d ? w[1] : 'Überleg zuerst, dann umdrehen') + '</span></button>' +
      '<div class="nextrow">' + hoeren(w[0], d.s, (!d.s || d.s === 'en-GB' ? '' : d.s.slice(0, 2) + '-') + window.LERN_PROFIL.stufe) + (d.s === 'en-GB' ? '<button type="button" class="go ghost" data-sprechen data-ab="' + s.i + '">' + ic('mikro') + 'Nachsprechen</button>' : '') + '<button type="button" class="go ghost" data-w="wid" data-k="i" data-v="' + (s.i + 1) % n + '">Nächste' + ic('arrow-right') + '</button></div>';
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

  T.zeit = { start: { a: 0, b: 1 }, html: function (s, d) {
    var W = d.w, x = W[s.a], y = W[s.b], jahr = function (j) { return j < 0 ? -j + ' v. Chr.' : j < 1000 ? j + ' n. Chr.' : String(j); };
    var u = x[1] <= y[1] ? x : y, o = u === x ? y : x, von = Math.min(u[1], 1), bis = Math.max(o[1], 1), sp = Math.max(bis - von, 1), X = function (j) { return 20 + (j - von) / sp * 260; };
    var kreuz = u[1] < 0 && o[1] > 0, n = o[1] - u[1] - (kreuz ? 1 : 0), g = '<path class="g-l" d="M6,40H294"/>';
    if (von < 1) g += '<path class="g-l" d="M' + X(1).toFixed(1) + ',30V50"/><text class="g-x" x="' + Math.max(40, Math.min(262, X(1))).toFixed(1) + '" y="72" text-anchor="middle">Christi Geburt</text>';
    if (u !== o) g += '<path class="g-l g-c" style="stroke-width:5" d="M' + X(u[1]).toFixed(1) + ',40H' + X(o[1]).toFixed(1) + '"/>';
    [u, o].forEach(function (e, i) { g += '<circle class="g-f g-l" cx="' + X(e[1]).toFixed(1) + '" cy="40" r="7"/><text class="g-x g-b" x="' + X(e[1]).toFixed(1) + '" y="20" text-anchor="' + (X(e[1]) < 60 ? 'start' : X(e[1]) > 240 ? 'end' : 'middle') + '">' + (i && u === o ? '' : jahr(e[1])) + '</text>'; });
    return '<p class="wklein">' + d.l + '</p>' + chips('a', W, s.a, function (e) { return e[0]; }) + '<p class="wklein">und</p>' + chips('b', W, s.b, function (e) { return e[0]; }) + WEG.h.svg(300, 80, g, u[0] + ' und ' + o[0] + ' auf der Zeitleiste') +
      '<p class="wsatz" role="status">' + (u === o ? '<b>' + u[0] + '</b>, ' + jahr(u[1]) + ': ' + u[2] : '<b>' + u[0] + '</b> war früher, <b>' + o[0] + '</b> später.<br>Dazwischen: ' + (kreuz ? -u[1] + ' + ' + o[1] + ' − 1' : u[1] < 0 ? -u[1] + ' − ' + -o[1] : o[1] + ' − ' + u[1]) + ' = <b>' + n + ' Jahre</b>' + (kreuz ? ' (minus 1, weil es kein Jahr 0 gibt)' : '')) + '</p>';
  } };

  /* Feld 5 × 5, Start links unten nach oben; x = Spalte, y = Zeile von oben, r = Richtung in Vierteldrehungen */
  T.roboter = { start: { b: -1 }, html: function (s) {
    var STEIN = ['1,3', '1,2', '3,1', '3,2'], ZIEL = '4,0', NAME = ['vor', 'links', 'rechts'], G = 40;
    if (!s.l || s.b === 9) { s.l = []; }
    if (s.b >= 0 && s.b < 3 && s.l.length < 30) s.l.push(s.b);
    s.b = -1;
    var x = 0, y = 4, r = 0, weg = 'M' + (x + .5) * G + ',' + (y + .5) * G, stoss = false, da = false;
    s.l.forEach(function (b) {
      stoss = false; if (b === 1) r = (r + 3) % 4; else if (b === 2) r = (r + 1) % 4;
      else { var nx = x + [0, 1, 0, -1][r], ny = y + [-1, 0, 1, 0][r]; if (nx < 0 || ny < 0 || nx > 4 || ny > 4 || STEIN.indexOf(nx + ',' + ny) >= 0) stoss = true; else { x = nx; y = ny; weg += 'L' + (x + .5) * G + ',' + (y + .5) * G; } }
    });
    if (stoss) s.l.pop();
    da = x + ',' + y === ZIEL;
    var o = '';
    for (var i = 0; i < 25; i++) { var k = i % 5, z = Math.floor(i / 5), st = STEIN.indexOf(k + ',' + z) >= 0; o += '<rect class="' + (st ? 'g-f' : 'g-w') + '" x="' + (k * G + 2) + '" y="' + (z * G + 2) + '" width="' + (G - 4) + '" height="' + (G - 4) + '" rx="6" style="stroke:var(--line)"/>'; }
    o += '<path class="g-weg" d="' + weg + '"/><text x="180" y="28" text-anchor="middle" style="font-size:24px">⭐</text>' +
      '<g transform="translate(' + (x + .5) * G + ',' + (y + .5) * G + ') rotate(' + r * 90 + ')"><rect class="g-dot2" x="-12" y="-10" width="24" height="22" rx="6"/><path class="g-dot2" d="M-8,-9L0,-18L8,-9Z"/></g>';
    return WEG.h.svg(200, 200, o, 'Spielfeld mit Roboter, Hindernissen und Stern') +
      '<div class="wchips wmitte">' + NAME.map(function (n, i) { return '<button type="button" data-w="wid" data-k="b" data-v="' + i + '"' + (da ? ' disabled' : '') + '>' + n + '</button>'; }).join('') + '<button type="button" data-w="wid" data-k="b" data-v="9">von vorne</button></div>' +
      '<p class="wsatz" role="status">' + (da ? '<b>Geschafft</b> mit ' + s.l.length + ' Befehlen! Geht es noch kürzer?' : stoss ? 'Autsch, da geht es nicht weiter. Dieser Befehl zählt nicht.' : s.l.length ? 'Dein Programm: ' + s.l.map(function (b) { return NAME[b]; }).join(', ') : 'Bring den Roboter zum Stern. Er schaut am Anfang nach oben.') + '</p>';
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
      '<div class="nextrow">' + hoeren('It’s ' + en + '.', 'en-GB', 'uhr') + '</div>';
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
