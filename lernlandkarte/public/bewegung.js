/* Lernlandkarte – Bewegungspausen
   Nach einer gewissen aktiven Lernzeit (Volksschule 15 Minuten, ab der 5. Schulstufe 20 Minuten) erscheint eine
   kurze Bewegungsaufgabe. Nie mitten in einem Quiz: erst danach oder zwischen zwei Seiten.
   Eltern können die Pausen unter „Für Eltern“ abschalten oder den Abstand ändern (pro Gerät gespeichert).
   Gezählt wird nur Zeit, in der die Seite sichtbar ist und jemand etwas tut (tippen, scrollen, tippen auf Tasten). */
(function () {
  'use strict';
  if (!window.LERN_ZUGANG) return;

  var VS = STUFE.nr <= 4;
  var KEY = 'lernkarte-bewegung:' + PROFIL.id;
  var TICK = 10;                          // Sekunden
  var einst = lade();                     // { aus, min, heute:{tag,n}, gesamt }
  var aktiv = 0, zuletzt = Date.now(), schlummer = 0, offen = false;

  function lade() {
    var d = {}; try { d = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
    if (!d.min) d.min = VS ? 15 : 20;
    if (!d.heute || d.heute.tag !== heute()) d.heute = { tag: heute(), n: 0 };
    d.gesamt = d.gesamt || 0;
    return d;
  }
  function speichere() { try { localStorage.setItem(KEY, JSON.stringify(einst)); } catch (e) {} }
  function heute() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

  /* Übungen: t = Titel, d = Anleitung, s = Sekunden, plus = Lern-Bonus (freiwillig), vs/ms = nur für diese Stufen */
  var UEBUNGEN = [
    { t: 'Hampelmänner', d: 'Mach 20 Hampelmänner: Arme und Beine gleichzeitig auseinander und wieder zusammen.', s: 40, plus: 'Zähl dabei laut auf Englisch: one, two, three …' },
    { t: 'Storch', d: 'Steh auf dem linken Bein, die Arme wie Flügel ausgebreitet. Nach der Hälfte der Zeit das Bein wechseln.', s: 40, plus: 'Schaffst du es mit geschlossenen Augen?' },
    { t: 'Kniebeugen', d: '10 langsame Kniebeugen. Rücken gerade, Arme nach vorne strecken.', s: 40, plus: 'Sag bei jeder Kniebeuge die nächste Zahl der 3er-Reihe: 3, 6, 9 …' },
    { t: 'Überkreuz-Knie', d: 'Rechter Ellbogen zum linken Knie, dann linker Ellbogen zum rechten Knie. Immer abwechseln.', s: 30 },
    { t: 'Laufen am Platz', d: 'Lauf schnell am Platz. Knie schön hoch, Arme mitschwingen!', s: 30 },
    { t: 'Baum im Wind', d: 'Streck dich ganz groß wie ein Baum, Arme nach oben. Schwing langsam nach links und nach rechts.', s: 30 },
    { t: 'Arme kreisen', d: '10-mal große Kreise nach vorne, 10-mal nach hinten. Dann die Schultern hochziehen und fallen lassen.', s: 30 },
    { t: 'Namen in die Luft', d: 'Schreib deinen Namen mit dem rechten Arm ganz groß in die Luft. Dann mit dem linken. Dann mit dem Knie!', s: 30 },
    { t: 'Froschsprünge', d: 'Geh in die Hocke und spring wie ein Frosch nach oben. Weich landen!', s: 30, vs: true },
    { t: 'Bärengang', d: 'Geh auf Händen und Füßen wie ein Bär durchs Zimmer – vorwärts und rückwärts.', s: 30, vs: true },
    { t: 'Schattenboxen', d: 'Box locker in die Luft, abwechselnd links und rechts. Leicht in den Knien federn.', s: 30 },
    { t: 'Wand-Liegestütz', d: 'Stell dich eine Armlänge vor eine Wand, Hände an die Wand und 10 Liegestütze machen.', s: 40, ms: true },
    { t: 'Hampelmann-ABC', d: 'Bei jedem Hampelmann ein Buchstabe des Alphabets: A, B, C … Wie weit kommst du?', s: 40 },
    { t: 'Augen und Wasser', d: 'Schau aus dem Fenster in die Ferne und zähl bis 20. Dann 5-mal fest blinzeln – und ein Glas Wasser trinken!', s: 30 },
    { t: 'Ballonatmung', d: 'Steh auf, Hand auf den Bauch. 4 Sekunden einatmen, der Bauch wird ein Ballon. 6 Sekunden langsam ausatmen. 5-mal.', s: 50 }
  ].filter(function (u) { return VS ? !u.ms : !u.vs; });
  var letzte = -1;
  function waehle() { var i; do { i = Math.floor(Math.random() * UEBUNGEN.length); } while (i === letzte && UEBUNGEN.length > 1); letzte = i; return UEBUNGEN[i]; }

  /* ---------- Zeit zählen ---------- */
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(function (ev) {
    window.addEventListener(ev, function () { zuletzt = Date.now(); }, { passive: true, capture: true });
  });
  setInterval(function () {
    if (einst.aus || offen || document.visibilityState !== 'visible') return;
    if (Date.now() - zuletzt > 90e3) return;           // niemand da
    aktiv += TICK;
    if (aktiv >= einst.min * 60 && Date.now() > schlummer && passtGerade()) zeige(waehle(), true);
  }, TICK * 1000);
  // Nicht mitten im Quiz und nicht beim Tippen einer Antwort
  function passtGerade() {
    var q = state.quiz;
    if (q && q.qs && q.i < q.qs.length) return false;
    var a = document.activeElement;
    if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return false;
    return !document.querySelector('dialog[open]');
  }

  /* ---------- Anzeige ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.bwg{position:fixed;inset:0;z-index:60;display:grid;place-items:center;overflow:auto;padding:16px;background:rgb(var(--deep) / .72);backdrop-filter:blur(6px)}' +
    '.bwg .karte{position:relative;width:min(440px,100%);text-align:center;background:linear-gradient(180deg,var(--surface-2),var(--surface));border:1px solid color-mix(in oklab,var(--c-lerntricks) 55%,var(--line));border-radius:24px;padding:24px 22px 20px;box-shadow:0 30px 80px rgba(0,0,0,.5)}' +
    '.bwg .kick{margin:0;font-size:.78rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--c-lerntricks)}' +
    '.bwg h2{margin:4px 0 6px;font:700 1.7rem/1.15 var(--magic);font-variation-settings:"SOFT" 100}' +
    '.bwg .txt{margin:0 0 4px;font-size:1.05rem}' +
    '.bwg .plus{margin:8px 0 0;font-size:.92rem;color:var(--muted)}' +
    '.bwg .plus b{color:var(--gold-2)}' +
    '.bwg .buehne{position:relative;width:clamp(126px,min(66vw,100vh - 440px),290px);width:clamp(126px,min(66vw,100dvh - 440px),290px);aspect-ratio:1;margin:8px auto 10px}' +
    '.bwg .buehne svg.ring{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}' +
    '.bwg .ring circle{fill:none;stroke-width:5}.bwg .ring .bg{stroke:rgb(var(--hi) / .1)}.bwg .ring .fg{stroke:var(--c-lerntricks);stroke-linecap:round;transition:stroke-dashoffset 1s linear}' +
    '.bwg .bwgfig{position:absolute;inset:5%;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 38%,color-mix(in oklab,var(--c-lerntricks) 20%,transparent),color-mix(in oklab,var(--c-lerntricks) 5%,transparent) 72%)}' +
    '.bwg .bwgfig canvas{opacity:0}.bwg .bwgfig.da canvas{opacity:1;transition:opacity .25s}.bwg .bwgfig.ohne{inset:16%;background:none}.bwg .bwgfig.ohne svg{display:block;width:100%;height:100%}' +
    '.bwg .bwgav{position:absolute;left:0;top:0;width:44px;height:44px;pointer-events:none}.bwg .bwgav svg{width:100%;height:100%}' +
    '.bwg .ansage{margin:-4px 0 6px;min-height:1.4em;font-weight:800;line-height:1.4;color:var(--c-lerntricks)}' +
    '@media (prefers-reduced-motion:reduce){.bwg .ring .fg,.bwg .bwgfig.da canvas{transition:none}}' +
    '.bwg .zahl{position:absolute;right:0;bottom:0;min-width:52px;padding:4px 10px;border-radius:99px;font:800 1.25rem var(--body);font-variant-numeric:tabular-nums;background:var(--c-lerntricks);color:var(--on-c)}' +
    '.bwg .knoepfe{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:16px}' +
    '.bwg .go.haupt{background:var(--c-lerntricks);color:var(--on-c)}' +
    ':root[data-theme="light"] .bwg .go.haupt,:root[data-theme="light"] .bwg .zahl{color:#fff}' +
    '.bwg .fertig b{display:block;font:700 1.35rem var(--magic);color:var(--gold-2);margin-top:4px}' +
    '.bwgchip{display:inline-flex;align-items:center;gap:6px;margin:10px 8px 0 0;padding:6px 12px;border-radius:99px;font:inherit;font-weight:700;font-size:.9rem;color:var(--ink);cursor:pointer;background:color-mix(in oklab,var(--c-lerntricks) 14%,transparent);border:1px solid color-mix(in oklab,var(--c-lerntricks) 50%,var(--line))}' +
    '.bwgchip svg{width:18px;height:18px;color:var(--c-lerntricks)}' +
    '.bwgset{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0 0}.bwgset select{font:inherit;color:var(--ink);background:var(--surface-2);border:1px solid var(--line);border-radius:10px;padding:6px 10px;min-height:40px}';
  document.head.appendChild(css);

  /* ---------- Vorturner: eine 3D-Figur macht die Übung vor (figur3d.js, wird erst bei der ersten Pause geladen) ---------- */
  var ART = { 'Hampelmänner': 'jack', 'Hampelmann-ABC': 'abc', 'Storch': 'storch', 'Kniebeugen': 'beuge', 'Überkreuz-Knie': 'kreuz',
    'Laufen am Platz': 'laufen', 'Baum im Wind': 'baum', 'Arme kreisen': 'kreisen', 'Namen in die Luft': 'namen', 'Froschsprünge': 'frosch',
    'Bärengang': 'baer', 'Schattenboxen': 'boxen', 'Wand-Liegestütz': 'stuetz', 'Augen und Wasser': 'ferne', 'Ballonatmung': 'atmen' };
  var MIT_TEXT = /^(abc|storch|kreisen|namen|baer|ferne|atmen)$/;     // Übungen mit wechselnder Ansage unter der Figur
  var geladen = null;
  function skript(src) {
    return new Promise(function (ok, nein) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); nein(); }; document.head.appendChild(s); });
  }
  function lade3d() {
    if (!geladen) geladen = skript('kit/three-klein.min.js').then(function () { return skript('figur3d.js'); }).catch(function () { geladen = null; });
    return geladen;
  }
  // CSS-Farbe (auch oklch/color-mix) in #rrggbb umrechnen
  function hexVon(name) {
    var c = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    c.fillStyle = '#74C0FC'; c.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); c.fillRect(0, 0, 1, 1);
    return '#' + [].slice.call(c.getImageData(0, 0, 1, 1).data, 0, 3).map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
  }
  function turneVor(u, b) {
    lade3d().then(function () {
      if (box !== b) return;                                         // inzwischen geschlossen oder andere Übung
      var el = b.querySelector('.bwgfig'), ansage = b.querySelector('.ansage'), f = PROFIL.avatar && PROFIL.avatar.farbe;
      var fb = (window.LERN_FARBEN || []).filter(function (x) { return x.id === f; })[0];
      var geht = window.FIGUR3D && FIGUR3D.zeige(el, ART[u.t] || 'jack', {
        figur: PROFIL.avatar && PROFIL.avatar.figur, taucher: document.documentElement.getAttribute('data-welt') === 'wasser', farbe: fb ? fb.hex : '#8B5CF6', akzent: hexVon('--c-lerntricks'), hell: document.documentElement.getAttribute('data-theme') === 'light',
        still: !!(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches),
        text: ansage && function (t) { ansage.textContent = t; }
      });
      if (geht) el.classList.add('da');
      else { el.innerHTML = figur(); el.classList.add('ohne'); b.querySelector('.bwgav').hidden = true; }   // Gerät ohne 3D: großer Avatar
    });
  }

  var box = null, timer = null, vorher = null;
  function figur() { return window.LERN_AVATAR ? LERN_AVATAR(PROFIL.avatar && PROFIL.avatar.figur, PROFIL.avatar && PROFIL.avatar.farbe) : ''; }
  function zeige(u, automatisch) {
    schliesse(true);
    offen = true; vorher = document.activeElement;
    var R = 71, U = 2 * Math.PI * R;
    box = document.createElement('div');
    box.className = 'bwg'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'bwgT');
    box.innerHTML = '<div class="karte">' +
      '<p class="kick">' + (automatisch ? 'Zeit für eine Bewegungspause' : 'Bewegungspause') + '</p>' +
      '<h2 id="bwgT">' + esc(u.t) + '</h2>' +
      '<div class="buehne"><svg class="ring" viewBox="0 0 150 150" aria-hidden="true"><circle class="bg" cx="75" cy="75" r="' + R + '"/><circle class="fg" cx="75" cy="75" r="' + R + '" stroke-dasharray="' + U.toFixed(1) + '" stroke-dashoffset="0"/></svg>' +
      '<div class="bwgfig"></div><span class="bwgav" aria-hidden="true">' + figur() + '</span><span class="zahl" aria-hidden="true">' + u.s + '</span></div>' +
      (MIT_TEXT.test(ART[u.t]) ? '<p class="ansage" aria-hidden="true"></p>' : '') +
      '<p class="txt">' + esc(u.d) + '</p>' + (u.plus ? '<p class="plus"><b>Lern-Bonus:</b> ' + esc(u.plus) + '</p>' : '') +
      '<p class="sr" role="status" id="bwgStatus"></p>' +
      '<div class="knoepfe"><button class="go haupt" type="button" data-b="los">' + ic('play') + 'Los geht’s</button>' +
      '<button class="go ghost" type="button" data-b="andere">' + ic('retry') + 'Andere Übung</button>' +
      '<button class="go ghost" type="button" data-b="spaeter">' + (automatisch ? 'In 5 Minuten' : 'Schließen') + '</button></div></div>';
    document.body.appendChild(box);
    turneVor(u, box);
    box.querySelector('[data-b=los]').focus();
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-b]'); if (!b) return;
      var a = b.dataset.b;
      if (a === 'los') starte(u, R, U);
      else if (a === 'andere') zeige(waehle(), automatisch);
      else if (a === 'spaeter') { if (automatisch) schlummer = Date.now() + 5 * 60e3; schliesse(); }
      else if (a === 'weiter') schliesse();
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { if (automatisch) schlummer = Date.now() + 5 * 60e3; schliesse(); }
      if (e.key === 'Tab') {               // Fokus im Dialog halten
        var f = [].slice.call(box.querySelectorAll('button')); if (!f.length) return;
        var i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
  }
  function starte(u, R, U) {
    var rest = u.s, fg = box.querySelector('.fg'), zahl = box.querySelector('.zahl'), st = box.querySelector('#bwgStatus');
    box.classList.add('laeuft');
    box.querySelector('.knoepfe').innerHTML = '<button class="go ghost" type="button" data-b="spaeter">Abbrechen</button>';
    box.querySelector('[data-b=spaeter]').focus();
    st.textContent = u.s + ' Sekunden. Los!';
    timer = setInterval(function () {
      rest--;
      zahl.textContent = Math.max(0, rest);
      fg.setAttribute('stroke-dashoffset', (U * (1 - rest / u.s)).toFixed(1));
      if (rest === 10) st.textContent = 'Noch 10 Sekunden';
      if (rest <= 0) { clearInterval(timer); timer = null; geschafft(); }
    }, 1000);
  }
  function geschafft() {
    einst.heute.n++; einst.gesamt++; speichere();
    aktiv = 0; schlummer = 0;
    box.classList.remove('laeuft');
    var t = box.querySelector('.txt'); t.className = 'txt fertig';
    t.innerHTML = 'Super gemacht!<b>' + (einst.heute.n === 1 ? 'Deine erste Bewegungspause heute' : einst.heute.n + ' Bewegungspausen heute') + '</b>';
    ['.plus', '.ansage'].forEach(function (x) { var p = box.querySelector(x); if (p) p.remove(); });
    box.querySelector('#bwgStatus').textContent = 'Geschafft!';
    box.querySelector('.knoepfe').innerHTML = '<button class="go haupt" type="button" data-b="weiter">' + ic('arrow-right') + 'Weiter lernen</button>';
    box.querySelector('[data-b=weiter]').focus();
    if (typeof sparkle === 'function') sparkle(null, 40, true);
    if (state.view === 'home') drawPanel(false);
  }
  function schliesse(still) {
    if (timer) { clearInterval(timer); timer = null; }
    if (window.FIGUR3D) FIGUR3D.stopp();
    if (box) { box.remove(); box = null; }
    if (!still) { offen = false; aktiv = Math.min(aktiv, einst.min * 60 - 60); if (aktiv < 0) aktiv = 0; if (vorher && vorher.focus) try { vorher.focus(); } catch (e) {} }
  }

  /* „Jetzt eine Bewegungspause“ (Lernstoff Lerntricks · Bewegung, Startseite) */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-bewegung]');
    if (b) { e.preventDefault(); aktiv = 0; zeige(waehle(), false); }
  });
  /* Einstellungen für Eltern */
  document.addEventListener('change', function (e) {
    if (e.target.id !== 'bwgMin') return;
    var v = e.target.value;
    if (v === 'aus') einst.aus = true; else { einst.aus = false; einst.min = Number(v); }
    speichere();
  });

  window.BEWEGUNG = {
    // kleiner Knopf auf der Startseite
    chip: function () {
      var n = einst.heute.n;
      return '<button class="bwgchip" type="button" data-bewegung>' + ic('bewegung') + (n ? n + '× bewegt heute · nochmal' : 'Bewegungspause') + '</button>';
    },
    // Einstellung im Bereich „Für Eltern“
    eltern: function () {
      var opt = [10, 15, 20, 30, 45].map(function (m) { return '<option value="' + m + '"' + (!einst.aus && einst.min === m ? ' selected' : '') + '>alle ' + m + ' Minuten</option>'; }).join('');
      return '<h3>Bewegungspausen</h3><p class="small muted">Nach einer Weile aktiven Lernens erinnert die Lernlandkarte an eine kurze Bewegungsübung (30 bis 50 Sekunden) – nie mitten im Quiz. Die Einstellung gilt für dieses Gerät.</p>' +
        '<div class="bwgset"><label for="bwgMin">Erinnerung</label><select id="bwgMin">' + opt + '<option value="aus"' + (einst.aus ? ' selected' : '') + '>aus</option></select>' +
        '<span class="small muted">Bisher ' + einst.gesamt + ' Bewegungspausen gemacht.</span></div>';
    }
  };
  if (state.view === 'home') drawPanel(false);
})();
