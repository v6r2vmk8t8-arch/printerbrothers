/* Kurs „Claude verstehen“ – Bausteine zum Anfassen: claudeapp (nachgezeichnetes Fenster), wort (nächstes Wort), kontext (Schreibtisch), auftrag,
   vergleich {w: [[Name, vorher, nachher]]}, vorlage {w: [[Name, Text]]} mit Kopier-Knopf */
(function () {
  'use strict';
  var T = WEG.teile, chips = WEG.h.chips, regler = WEG.h.regler;
  function satz(t) { return '<p class="wsatz" role="status">' + t + '</p>'; }
  function klein(t) { return '<p class="wklein">' + t + '</p>'; }
  /* An/Aus-Knopf; aria-label, damit der Fokus nach dem Neuzeichnen bleibt (lernweg.js) */
  function schalter(k, an, name) { return '<button type="button" data-w="wid" data-k="' + k + '" data-v="' + (an ? 0 : 1) + '" aria-pressed="' + !!an + '" aria-label="' + name + '">' + name + '</button>'; }

  /* ---------- Das Fenster ---------- */
  var APP = [
    ['Neuer Chat', 'Beginnt ein neues, leeres Gespräch.'],
    ['Angeheftet', 'Was du mit ··· angeheftet hast, bleibt hier oben.'],
    ['Zuletzt verwendet', 'Deine letzten Chats.'],
    ['Projekte', 'Alle Projekte, zum Beispiel „Lernlandkarten“.'],
    ['Ihre Bibliothek', 'Alle Chats und Artefakte.'],
    ['Erkunden', 'Connectors, Skills, Plugins und geplante Aufgaben.'],
    ['Suche', 'Findet alte Chats. Schneller mit Strg + K.'],
    ['Dein Name', 'Öffnet das Kontomenü mit Einstellungen und Design.'],
    ['Inkognito', 'Chat ohne Verlauf und ohne Gedächtnis.'],
    ['Eingabefeld', 'Hier schreibst du, ganz normal in deiner Sprache.'],
    ['Plus', 'Dateien, Bilder und weitere Funktionen dazugeben.'],
    ['Modell', 'Modell und Aufwand wählen.'],
    ['Senden', 'Schickt deine Nachricht ab.']
  ];
  var GEIST = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V11a7 7 0 0 1 14 0v9l-2.4-1.8L14.300 20 12 18.200 9.700 20l-2.300-1.800z"/><circle cx="9.500" cy="11" r=".9"/><circle cx="14.500" cy="11" r=".9"/></svg>';
  T.claudeapp = { start: { a: 9 }, html: function (s) {
    function kn(i, inhalt, cls) { return '<button type="button" class="' + (cls || '') + '" data-w="wid" data-k="a" data-v="' + i + '" aria-pressed="' + (s.a === i) + '" aria-label="' + APP[i][0] + '">' + (inhalt || APP[i][0]) + '</button>'; }
    return klein('Tippe auf einen Teil des Fensters. Nachgezeichnet und vereinfacht.') +
      '<div class="capp"><div class="cseite">' + [0, 1, 2, 3, 4, 5].map(function (i) { return kn(i); }).join('') + '<span class="cluft"></span>' + kn(6) + kn(7) + '</div>' +
      '<div class="cchat"><div class="coben">' + kn(8, GEIST, 'crund') + '</div><span class="cluft"></span><div class="cfeld">' + kn(9, 'Schreib hier …', 'ctext') +
      '<div class="cleiste">' + kn(10, '+', 'crund') + '<span class="cluft"></span>' + kn(11) + kn(12, '↑', 'crund cgo') + '</div></div></div></div>' +
      satz('<b>' + APP[s.a][0] + ':</b> ' + APP[s.a][1]);
  } };

  /* ---------- Nächstes Wort: jede Wahl führt zu neuen Vorschlägen (Prozentwerte erfunden) ---------- */
  var WORT = {
    '': [['Hund', 46], ['Mond', 31], ['Drucker', 23]],
    'Hund': [['bellt', 58], ['schläft', 38], ['druckt', 4]], 'Mond': [['scheint', 71], ['schläft', 24], ['druckt', 5]], 'Drucker': [['druckt', 82], ['scheint', 11], ['bellt', 7]],
    'x': [['heute', 41], ['leise', 36], ['wieder', 23]]
  };
  T.wort = { start: { v: -1 }, html: function (s) {
    if (!s.w || s.v === 9) s.w = [];
    var L = s.w.length === 0 ? WORT[''] : s.w.length === 1 ? WORT[s.w[0]] : WORT.x;
    if (s.v >= 0 && s.v < 3 && s.w.length < 3) { s.w.push(L[s.v][0]); L = s.w.length === 1 ? WORT[s.w[0]] : WORT.x; }
    s.v = -1;
    var fertig = s.w.length === 3;
    return klein('Spiel selbst Sprachmodell. Wähle das nächste Wort. Die Prozentwerte sind erfunden.') +
      '<p class="wwort">Der ' + s.w.join(' ') + (fertig ? '.' : ' …') + '</p>' +
      (fertig ? '' : '<div class="cwahl">' + L.map(function (x, i) { return '<button type="button" data-w="wid" data-k="v" data-v="' + i + '" style="--p:' + x[1] + '%"><b>' + x[0] + '</b><span>' + x[1] + ' %</span></button>'; }).join('') + '</div>') +
      satz(fertig ? 'Fertig! Jede Wahl hat verändert, was danach gut passt.' : s.w.length ? 'Nach „' + s.w[s.w.length - 1] + '“ passen andere Wörter als vorher.' : 'Mehrere Wörter passen. Darum fällt eine Antwort nicht immer gleich aus.') +
      (s.w.length ? '<div class="nextrow"><button type="button" class="go ghost" data-w="wid" data-k="v" data-v="9">' + ic('retry') + 'Von vorne</button></div>' : '');
  } };

  /* ---------- Schreibtisch: 24 Felder, eine Runde = 2 Felder, Anweisungen 2, Datei 8 ---------- */
  T.kontext = { start: { n: 2, d: 0 }, html: function (s) {
    var P = 24, datei = s.d ? 8 : 0, bedarf = 2 + datei + s.n * 2, voll = bedarf > P, h = '', i;
    for (i = 0; i < P; i++) h += '<i class="' + (i < 2 ? 'a' : i < 2 + datei ? 'd' : i < bedarf ? 'c' : '') + '"></i>';
    return klein('Wie voll ist der Schreibtisch? Größen nur zur Anschauung.') + '<div class="ctisch" role="img" aria-label="' + Math.min(bedarf, P) + ' von ' + P + ' Plätzen belegt">' + h + '</div>' +
      '<p class="cleg"><span><i class="a"></i>Anweisungen</span><span><i class="d"></i>Datei</span><span><i class="c"></i>Chat</span></p>' +
      '<div class="cregler">' + regler('Fragen', 'n', s.n, 1, 12) + '<div class="wchips">' + schalter('d', s.d, 'Große Datei dazugeben') + '</div></div>' +
      satz(voll ? '<b>Voll!</b> Jetzt muss Älteres zusammengefasst werden oder du beginnst einen neuen Chat.' : bedarf > 17 ? '<b>Schon ziemlich voll.</b> Für ein neues Thema wäre ein neuer Chat gut.' : 'Alles, was hier liegt, liest Claude bei der nächsten Frage <b>noch einmal</b>.');
  } };

  /* ---------- Auftrag zusammenbauen ---------- */
  var AUF = [['h', 'Hintergrund', 'Sie ist für den Elternabend der Lernlandkarte am 14. Jänner um 18 Uhr. Die meisten Eltern kennen uns noch nicht.'], ['f', 'Form', 'Höchstens 100 Wörter, freundlich, per Du.'], ['g', 'Grenzen', 'Keine Namen von Kindern. Frag nach, wenn dir etwas fehlt.']];
  T.auftrag = { start: { h: 0, f: 0, g: 0 }, html: function (s) {
    var n = s.h + s.f + s.g;
    return klein('Schalte Bausteine dazu und lies, wie der Auftrag klarer wird.') + '<div class="wchips">' + AUF.map(function (x) { return schalter(x[0], s[x[0]], x[1]); }).join('') + '</div>' +
      '<div class="cauf"><p><small>Ziel</small>Schreib eine Einladung.</p>' + AUF.filter(function (x) { return s[x[0]]; }).map(function (x) { return '<p><small>' + x[1] + '</small>' + x[2] + '</p>'; }).join('') + '</div>' +
      satz(['Claude muss raten: Wofür? An wen? Wie lang?', 'Schon besser. Einiges muss Claude noch raten.', 'Fast alles klar. Ein Baustein fehlt noch.', '<b>Das besteht den Kollegen-Test.</b>'][n]);
  } };

  /* ---------- Vorher / Nachher ---------- */
  T.vergleich = { start: { a: 0, n: 0, alt: 0 }, html: function (s, d) {
    if (s.a !== s.alt) { s.alt = s.a; s.n = 0; }
    var x = d.w[s.a];
    return klein('Wie würdest du es besser sagen? Überleg kurz, dann aufdecken.') + chips('a', d.w, s.a, function (y) { return y[0]; }) +
      '<div class="cauf"><p><small>Vorher</small>„' + x[1] + '“</p>' + (s.n ? '<p role="status"><small>Besser</small><b>„' + x[2] + '“</b></p>' : '') + '</div>' +
      (s.n ? '' : '<div class="nextrow"><button type="button" class="go ghost" data-w="wid" data-k="n" data-v="1">Bessere Fassung zeigen</button></div>');
  } };

  /* ---------- Vorlagen zum Kopieren ---------- */
  T.vorlage = { start: { a: 0 }, html: function (s, d) {
    return klein('Wofür brauchst du Claude gerade?') + chips('a', d.w, s.a, function (x) { return x[0]; }) +
      '<div class="cprompt" id="cvorlage">' + d.w[s.a][1].replace(/\[[^\]]+\]/g, '<mark>$&</mark>') + '</div>' +
      '<div class="nextrow"><button type="button" class="go ghost" data-ckopie>Vorlage kopieren</button></div><p class="wsatz" role="status" id="ckopiert"></p>';
  } };
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-ckopie]')) return;
    var el = document.getElementById('cvorlage');
    function sag(t) { document.getElementById('ckopiert').textContent = t; }
    function hand() { var r = document.createRange(); r.selectNodeContents(el); var g = getSelection(); g.removeAllRanges(); g.addRange(r); sag('Der Text ist markiert. Kopiere ihn jetzt selbst.'); }
    if (!navigator.clipboard) return hand();
    navigator.clipboard.writeText(el.textContent).then(function () { sag('Kopiert. Füge die Vorlage bei Claude ein und ersetze die Klammern.'); }, hand);
  });

  var css = document.createElement('style');
  css.textContent = [
    '.capp{display:grid;grid-template-columns:minmax(0,43fr) minmax(0,57fr);border:1.5px solid var(--line);border-radius:14px;overflow:hidden;min-height:370px;background:var(--surface)}',
    '.cseite,.cchat{display:flex;flex-direction:column;gap:4px;padding:8px;min-width:0}.cseite{background:var(--surface-2);border-right:1px solid var(--line)}.cluft{flex:1}',
    '.capp button{font:600 .82rem/1.2 var(--body);color:var(--ink);background:transparent;border:1.5px solid transparent;border-radius:9px;min-height:40px;padding:4px 7px;text-align:left;cursor:pointer}',
    '@media (max-width:480px){.capp{grid-template-columns:minmax(0,1fr);min-height:0}.cseite{display:grid;grid-template-columns:1fr 1fr;border-right:0;border-bottom:1px solid var(--line)}.cseite .cluft{display:none}.cchat{gap:14px}}',
    '.capp button:hover{border-color:var(--line)}.capp button[aria-pressed=true]{border-color:var(--c);background:color-mix(in oklab,var(--c) 22%,var(--surface));box-shadow:0 0 0 1px var(--c)}',
    '.capp button:focus-visible,.cwahl button:focus-visible{outline:3px solid var(--c);outline-offset:2px}',
    '.coben{display:flex;justify-content:flex-end}.cfeld{border:1.5px solid var(--line);border-radius:14px;padding:5px}.capp .ctext{width:100%;color:var(--muted);font-weight:400;min-height:52px}',
    '.cleiste{display:flex;gap:2px;align-items:center}.capp .crund{flex:none;width:38px;padding:0;text-align:center;font-size:1.1rem}.capp .crund .ic{width:21px;height:21px}.capp .cgo:not([aria-pressed=true]){background:var(--surface-2)}',
    '.cwahl{display:grid;gap:8px;margin-top:14px}.cwahl button{display:flex;justify-content:space-between;align-items:center;font:600 1rem/1.2 var(--body);color:var(--ink);min-height:46px;padding:6px 14px;border:1.5px solid var(--line);border-radius:12px;cursor:pointer;background:linear-gradient(90deg,color-mix(in oklab,var(--c) 26%,var(--surface)) var(--p),var(--surface) var(--p))}.cwahl button:hover{border-color:var(--c)}',
    '.ctisch{display:grid;grid-template-columns:repeat(8,1fr);gap:5px;padding:10px;border:1.5px solid var(--line);border-radius:14px;background:var(--surface-2)}.ctisch i{height:24px;border-radius:6px;border:1.5px dashed var(--line)}',
    '.ctisch .a,.cleg .a{background:var(--gold);border:0}.ctisch .d,.cleg .d{background:var(--c-geografie);border:0}.ctisch .c,.cleg .c{background:var(--c);border:0}',
    '.panel .cleg{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:.88rem;margin:8px 0 0}.cleg span{display:inline-flex;align-items:center;gap:6px}.cleg i{width:14px;height:14px;border-radius:4px}',
    '.cregler{display:flex;flex-wrap:wrap;gap:4px 20px;align-items:end}.cregler .wchips{margin-top:8px}',
    '.cauf{margin-top:12px;padding:12px 14px;border:1.5px solid color-mix(in oklab,var(--c) 45%,var(--line));border-radius:14px;background:var(--surface)}.panel .cauf p{margin:0 0 8px}.panel .cauf p:last-child{margin:0}.cauf small{display:block;color:var(--c);font-weight:700}',
    '.cprompt{margin:12px 0;padding:12px 14px;border:1.5px solid var(--line);border-left:4px solid var(--c);border-radius:12px;background:var(--surface-2);white-space:pre-line;overflow-wrap:anywhere;font-size:.96rem;line-height:1.5}.cprompt mark{background:color-mix(in oklab,var(--c) 24%,var(--surface));color:var(--ink);border-radius:5px;padding:0 3px}',
    ':root[data-look="orbit"] :is(.capp,.capp button,.cfeld,.cwahl button,.ctisch,.ctisch i,.cauf){border-radius:2px}'
  ].join('\n');
  document.head.appendChild(css);
})();
