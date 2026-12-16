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
    '.bwg{position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:16px;background:rgb(var(--deep) / .72);backdrop-filter:blur(6px)}' +
    '.bwg .karte{position:relative;width:min(440px,100%);text-align:center;background:linear-gradient(180deg,var(--surface-2),var(--surface));border:1px solid color-mix(in oklab,var(--c-lerntricks) 55%,var(--line));border-radius:24px;padding:24px 22px 20px;box-shadow:0 30px 80px rgba(0,0,0,.5)}' +
    '.bwg .kick{margin:0;font-size:.78rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--c-lerntricks)}' +
    '.bwg h2{margin:4px 0 6px;font:700 1.7rem/1.15 var(--magic);font-variation-settings:"SOFT" 100}' +
    '.bwg .txt{margin:0 0 4px;font-size:1.05rem}' +
    '.bwg .plus{margin:8px 0 0;font-size:.92rem;color:var(--muted)}' +
    '.bwg .plus b{color:var(--gold-2)}' +
    '.bwg .buehne{position:relative;width:150px;height:150px;margin:6px auto 10px}' +
    '.bwg .buehne svg.ring{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}' +
    '.bwg .ring circle{fill:none;stroke-width:8}.bwg .ring .bg{stroke:rgb(var(--hi) / .1)}.bwg .ring .fg{stroke:var(--c-lerntricks);stroke-linecap:round;transition:stroke-dashoffset 1s linear}' +
    '.bwg .bwgfig{position:absolute;inset:16px;border-radius:50%;overflow:hidden}.bwg .bwgfig svg{display:block;width:100%;height:100%}' +
    '.bwg .bwgfig{border-radius:50%;background:rgb(var(--hi) / .04)}.bwg .bwgav{position:absolute;left:-4px;top:-4px;width:44px;height:44px}.bwg .bwgav svg{width:100%;height:100%}' +
    '@keyframes bwgHuepf{0%,100%{transform:translateY(0) scale(1)}40%{transform:translateY(-14px) scale(1.04,.97)}60%{transform:translateY(-14px)}}' +
    '@media (prefers-reduced-motion:reduce){.bwg.laeuft .bwgfig{animation:none}.bwg .ring .fg{transition:none}}' +
    '.bwg .zahl{position:absolute;right:-6px;bottom:-4px;min-width:52px;padding:4px 10px;border-radius:99px;font:800 1.25rem var(--body);font-variant-numeric:tabular-nums;background:var(--c-lerntricks);color:var(--on-c)}' +
    '.bwg .knoepfe{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:16px}' +
    '.bwg .go.haupt{background:var(--c-lerntricks);color:var(--on-c)}' +
    ':root[data-theme="light"] .bwg .go.haupt,:root[data-theme="light"] .bwg .zahl{color:#fff}' +
    '.bwg .fertig b{display:block;font:700 1.35rem var(--magic);color:var(--gold-2);margin-top:4px}' +
    '.bwgchip{display:inline-flex;align-items:center;gap:6px;margin:10px 8px 0 0;padding:6px 12px;border-radius:99px;font:inherit;font-weight:700;font-size:.9rem;color:var(--ink);cursor:pointer;background:color-mix(in oklab,var(--c-lerntricks) 14%,transparent);border:1px solid color-mix(in oklab,var(--c-lerntricks) 50%,var(--line))}' +
    '.bwgchip svg{width:18px;height:18px;color:var(--c-lerntricks)}' +
    '.bwgset{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0 0}.bwgset select{font:inherit;color:var(--ink);background:var(--surface-2);border:1px solid var(--line);border-radius:10px;padding:6px 10px;min-height:40px}';
  document.head.appendChild(css);

  /* ---------- Vorturner: eine Figur macht die Übung als Animation vor ---------- */
  var ART = { 'Hampelmänner': 'jack', 'Hampelmann-ABC': 'jack', 'Storch': 'storch', 'Kniebeugen': 'beuge', 'Überkreuz-Knie': 'kreuz',
    'Laufen am Platz': 'laufen', 'Baum im Wind': 'baum', 'Arme kreisen': 'kreisen', 'Namen in die Luft': 'namen', 'Froschsprünge': 'frosch',
    'Bärengang': 'beuge', 'Schattenboxen': 'boxen', 'Wand-Liegestütz': 'stuetz', 'Augen und Wasser': 'atmen', 'Ballonatmung': 'atmen' };
  function glied(cls, x, y, l, innen) {
    return '<g class="' + cls + '" style="transform-origin:' + x + 'px ' + y + 'px"><line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + l) + '"/>' + (innen || '') + '</g>';
  }
  function mensch(u) {
    var k = ART[u.t] || 'jack';
    return '<svg class="mensch mk-' + k + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<ellipse class="schatten" cx="50" cy="93" rx="18" ry="2.5"/>' +
      '<g class="kp"><g class="ob" style="transform-origin:50px 60px">' +
        '<circle class="kopf" cx="50" cy="25" r="7.5"/><line class="rumpf" x1="50" y1="37" x2="50" y2="58"/>' +
        glied('aL', 46, 38, 13, glied('uL', 46, 51, 12)) + glied('aR', 54, 38, 13, glied('uR', 54, 51, 12)) +
      '</g>' + glied('bL', 45.5, 60, 16, glied('sL', 45.5, 76, 15.5)) + glied('bR', 54.5, 60, 16, glied('sR', 54.5, 76, 15.5)) + '</g></svg>';
  }
  var MCSS =
    '.mensch{display:block;width:100%;height:100%}' +
    '.mensch line{stroke:var(--c-lerntricks);stroke-width:6;stroke-linecap:round}' +
    '.mensch .kopf{fill:var(--c-lerntricks)}' +
    '.mensch .rumpf{stroke-width:11}.mensch .schatten{fill:rgb(var(--hi) / .12)}.mensch .aL line,.mensch .bL line{stroke:color-mix(in oklab,var(--c-lerntricks) 70%,var(--bg))}' +
    '.mensch g{transform-box:view-box}' +
    '.mensch *{animation-duration:var(--t,1s);animation-iteration-count:infinite;animation-timing-function:ease-in-out}' +
    /* Hampelmann */
    '.mk-jack{--t:1s}.mk-jack .aL{animation-name:jAL}.mk-jack .aR{animation-name:jAR}.mk-jack .bL{animation-name:jBL}.mk-jack .bR{animation-name:jBR}.mk-jack .kp{animation-name:hops}' +
    '@keyframes jAL{0%,100%{transform:rotate(12deg)}50%{transform:rotate(168deg)}}@keyframes jAR{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(-168deg)}}' +
    '@keyframes jBL{0%,100%{transform:rotate(3deg)}50%{transform:rotate(22deg)}}@keyframes jBR{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(-22deg)}}' +
    '@keyframes hops{0%,100%{transform:translateY(0)}25%,75%{transform:translateY(-4px)}50%{transform:translateY(0)}}' +
    /* Storch */
    '.mk-storch{--t:3s}.mk-storch .aL{transform:rotate(88deg)}.mk-storch .aR{transform:rotate(-88deg)}.mk-storch .bR{transform:rotate(-70deg)}.mk-storch .sR{transform:rotate(80deg)}.mk-storch .ob{animation-name:wack}.mk-storch .bL{transform:rotate(2deg)}' +
    '@keyframes wack{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}' +
    /* Kniebeuge */
    '.mk-beuge{--t:2.2s}.mk-beuge .kp{animation-name:tief}.mk-beuge .bL{animation-name:kBL}.mk-beuge .sL{animation-name:kSL}.mk-beuge .bR{animation-name:kBR}.mk-beuge .sR{animation-name:kSR}.mk-beuge .aL{animation-name:kAL}.mk-beuge .aR{animation-name:kAR}' +
    '@keyframes tief{0%,100%{transform:translateY(0)}50%{transform:translateY(11px)}}' +
    '@keyframes kBL{0%,100%{transform:rotate(3deg)}50%{transform:rotate(48deg)}}@keyframes kSL{0%,100%{transform:rotate(0)}50%{transform:rotate(-92deg)}}' +
    '@keyframes kBR{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(-48deg)}}@keyframes kSR{0%,100%{transform:rotate(0)}50%{transform:rotate(92deg)}}' +
    '@keyframes kAL{0%,100%{transform:rotate(10deg)}50%{transform:rotate(80deg)}}@keyframes kAR{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(-80deg)}}' +
    /* Überkreuz-Knie */
    '.mk-kreuz{--t:1.8s}.mk-kreuz .bR{animation-name:xBR}.mk-kreuz .sR{animation-name:xSR}.mk-kreuz .bL{animation-name:xBL}.mk-kreuz .sL{animation-name:xSL}.mk-kreuz .aL{animation-name:xAL}.mk-kreuz .uL{animation-name:xUL}.mk-kreuz .aR{animation-name:xAR}.mk-kreuz .uR{animation-name:xUR}' +
    '@keyframes xBR{0%,50%,100%{transform:rotate(0)}25%{transform:rotate(40deg)}}@keyframes xSR{0%,50%,100%{transform:rotate(0)}25%{transform:rotate(-95deg)}}' +
    '@keyframes xBL{0%,50%,100%{transform:rotate(0)}75%{transform:rotate(-40deg)}}@keyframes xSL{0%,50%,100%{transform:rotate(0)}75%{transform:rotate(95deg)}}' +
    '@keyframes xAL{0%,50%,100%{transform:rotate(150deg)}25%{transform:rotate(-25deg)}}@keyframes xUL{0%,50%,100%{transform:rotate(20deg)}25%{transform:rotate(-120deg)}}' +
    '@keyframes xAR{0%,50%,100%{transform:rotate(-150deg)}75%{transform:rotate(25deg)}}@keyframes xUR{0%,50%,100%{transform:rotate(-20deg)}75%{transform:rotate(120deg)}}' +
    /* Laufen am Platz */
    '.mk-laufen{--t:.7s}.mk-laufen .kp{animation-name:hops}.mk-laufen .bL{animation-name:lBL}.mk-laufen .sL{animation-name:lSL}.mk-laufen .bR{animation-name:lBR}.mk-laufen .sR{animation-name:lSR}.mk-laufen .aL{animation-name:lAL}.mk-laufen .aR{animation-name:lAR}.mk-laufen .uL{transform:rotate(-70deg)}.mk-laufen .uR{transform:rotate(70deg)}' +
    '@keyframes lBL{0%,100%{transform:rotate(0)}50%{transform:rotate(55deg)}}@keyframes lSL{0%,100%{transform:rotate(0)}50%{transform:rotate(-75deg)}}' +
    '@keyframes lBR{0%,100%{transform:rotate(-55deg)}50%{transform:rotate(0)}}@keyframes lSR{0%,100%{transform:rotate(75deg)}50%{transform:rotate(0)}}' +
    '@keyframes lAL{0%,100%{transform:rotate(40deg)}50%{transform:rotate(5deg)}}@keyframes lAR{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(-40deg)}}' +
    /* Baum im Wind */
    '.mk-baum{--t:4s}.mk-baum .aL{transform:rotate(165deg)}.mk-baum .aR{transform:rotate(-165deg)}.mk-baum .ob{animation-name:wind}' +
    '@keyframes wind{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}' +
    /* Arme kreisen */
    '.mk-kreisen{--t:1.6s}.mk-kreisen .aL{animation-name:rund;animation-timing-function:linear}.mk-kreisen .aR{animation-name:rundR;animation-timing-function:linear}' +
    '@keyframes rund{to{transform:rotate(360deg)}}@keyframes rundR{to{transform:rotate(-360deg)}}' +
    /* Namen in die Luft */
    '.mk-namen{--t:2.4s}.mk-namen .aR{animation-name:nAR}.mk-namen .uR{animation-name:nUR}.mk-namen .aL{transform:rotate(10deg)}' +
    '@keyframes nAR{0%,100%{transform:rotate(-120deg)}25%{transform:rotate(-160deg)}50%{transform:rotate(-135deg)}75%{transform:rotate(-170deg)}}' +
    '@keyframes nUR{0%,100%{transform:rotate(0)}25%{transform:rotate(30deg)}50%{transform:rotate(-25deg)}75%{transform:rotate(20deg)}}' +
    /* Froschsprung */
    '.mk-frosch{--t:1.4s}.mk-frosch .kp{animation-name:fKP}.mk-frosch .bL{animation-name:kBL}.mk-frosch .sL{animation-name:kSL}.mk-frosch .bR{animation-name:kBR}.mk-frosch .sR{animation-name:kSR}.mk-frosch .aL{animation-name:fAL}.mk-frosch .aR{animation-name:fAR}' +
    '@keyframes fKP{0%,100%{transform:translateY(-12px)}50%{transform:translateY(11px)}}' +
    '@keyframes fAL{0%,100%{transform:rotate(160deg)}50%{transform:rotate(30deg)}}@keyframes fAR{0%,100%{transform:rotate(-160deg)}50%{transform:rotate(-30deg)}}' +
    /* Schattenboxen */
    '.mk-boxen{--t:.9s}.mk-boxen .kp{animation-name:hops}.mk-boxen .aL{animation-name:bAL}.mk-boxen .uL{animation-name:bUL}.mk-boxen .aR{animation-name:bAR}.mk-boxen .uR{animation-name:bUR}' +
    '@keyframes bAL{0%,50%,100%{transform:rotate(40deg)}25%{transform:rotate(88deg)}}@keyframes bUL{0%,50%,100%{transform:rotate(-130deg)}25%{transform:rotate(0)}}' +
    '@keyframes bAR{0%,50%,100%{transform:rotate(-40deg)}75%{transform:rotate(-88deg)}}@keyframes bUR{0%,50%,100%{transform:rotate(130deg)}75%{transform:rotate(0)}}' +
    /* Wand-Liegestütz */
    '.mk-stuetz{--t:1.8s}.mk-stuetz .ob{animation-name:stOB}.mk-stuetz .aL{transform:rotate(95deg)}.mk-stuetz .aR{transform:rotate(-95deg)}.mk-stuetz .uL{animation-name:stUL}.mk-stuetz .uR{animation-name:stUR}' +
    '@keyframes stOB{0%,100%{transform:scale(1)}50%{transform:scale(.94)}}@keyframes stUL{0%,100%{transform:rotate(0)}50%{transform:rotate(-100deg)}}@keyframes stUR{0%,100%{transform:rotate(0)}50%{transform:rotate(100deg)}}' +
    /* Atmen */
    '.mk-atmen{--t:6s}.mk-atmen .ob{animation-name:atOB}.mk-atmen .aL{animation-name:atAL}.mk-atmen .aR{animation-name:atAR}' +
    '@keyframes atOB{0%,100%{transform:scale(1)}40%{transform:scale(1.05)}}@keyframes atAL{0%,100%{transform:rotate(12deg)}40%{transform:rotate(70deg)}}@keyframes atAR{0%,100%{transform:rotate(-12deg)}40%{transform:rotate(-70deg)}}' +
    '@media (prefers-reduced-motion:reduce){.mensch *{animation:none!important}}';
  css.textContent += MCSS;

  var box = null, timer = null, vorher = null;
  function figur() { return window.LERN_AVATAR ? LERN_AVATAR(PROFIL.avatar && PROFIL.avatar.figur, PROFIL.avatar && PROFIL.avatar.farbe) : ''; }
  function zeige(u, automatisch) {
    schliesse(true);
    offen = true; vorher = document.activeElement;
    var R = 64, U = 2 * Math.PI * R;
    box = document.createElement('div');
    box.className = 'bwg'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'bwgT');
    box.innerHTML = '<div class="karte">' +
      '<p class="kick">' + (automatisch ? 'Zeit für eine Bewegungspause' : 'Bewegungspause') + '</p>' +
      '<h2 id="bwgT">' + esc(u.t) + '</h2>' +
      '<div class="buehne"><svg class="ring" viewBox="0 0 150 150" aria-hidden="true"><circle class="bg" cx="75" cy="75" r="' + R + '"/><circle class="fg" cx="75" cy="75" r="' + R + '" stroke-dasharray="' + U.toFixed(1) + '" stroke-dashoffset="0"/></svg>' +
      '<div class="bwgfig">' + mensch(u) + '</div><span class="bwgav" aria-hidden="true">' + figur() + '</span><span class="zahl" aria-hidden="true">' + u.s + '</span></div>' +
      '<p class="txt">' + esc(u.d) + '</p>' + (u.plus ? '<p class="plus"><b>Lern-Bonus:</b> ' + esc(u.plus) + '</p>' : '') +
      '<p class="sr" role="status" id="bwgStatus"></p>' +
      '<div class="knoepfe"><button class="go haupt" type="button" data-b="los">' + ic('play') + 'Los geht’s</button>' +
      '<button class="go ghost" type="button" data-b="andere">' + ic('retry') + 'Andere Übung</button>' +
      '<button class="go ghost" type="button" data-b="spaeter">' + (automatisch ? 'In 5 Minuten' : 'Schließen') + '</button></div></div>';
    document.body.appendChild(box);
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
    var p = box.querySelector('.plus'); if (p) p.remove();
    box.querySelector('#bwgStatus').textContent = 'Geschafft!';
    box.querySelector('.knoepfe').innerHTML = '<button class="go haupt" type="button" data-b="weiter">' + ic('arrow-right') + 'Weiter lernen</button>';
    box.querySelector('[data-b=weiter]').focus();
    if (typeof sparkle === 'function') sparkle(null, 40, true);
    if (state.view === 'home') drawPanel(false);
  }
  function schliesse(still) {
    if (timer) { clearInterval(timer); timer = null; }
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
