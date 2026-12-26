/* Lernlandkarte – Einführung für neue Kinder (6 kurze Schritte).
   Erscheint beim ersten Öffnen eines Profils automatisch, später über den „?“-Knopf oben oder
   „Einführung noch einmal ansehen“ auf der Startseite. Gemerkt im Gerät: lernkarte-intro:<id>. */
(function () {
  'use strict';
  var KEY = 'lernkarte-intro:' + PROFIL.id;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = document.createElement('style');
  css.textContent =
    '.idlg{border:0;padding:0;background:transparent;color:var(--ink);width:min(520px,calc(100vw - 20px));max-height:calc(100dvh - 20px);overflow:visible}' +
    '.idlg::backdrop{background:radial-gradient(circle at 50% 30%,rgba(60,40,140,.55),rgba(5,4,20,.85));backdrop-filter:blur(4px)}' +
    ':root[data-theme="light"] .idlg::backdrop{background:radial-gradient(circle at 50% 30%,rgba(255,236,190,.7),rgba(60,45,20,.55))}' +
    '.ibox{position:relative;border-radius:26px;padding:26px 24px 20px;background:linear-gradient(180deg,var(--surface-2),var(--surface));border:1px solid color-mix(in oklab,var(--gold) 45%,var(--line));box-shadow:0 30px 80px rgba(0,0,0,.5),0 0 60px color-mix(in oklab,var(--gold) 14%,transparent);overflow:hidden}' +
    '.ibox::before{content:"";position:absolute;inset:0 0 auto;height:4px;background:linear-gradient(90deg,transparent,var(--gold),transparent)}' +
    '.ibox .iskip{position:absolute;top:12px;right:12px;font:inherit;font-size:.88rem;font-weight:600;color:var(--muted);background:none;border:0;padding:8px 10px;cursor:pointer;border-radius:10px}' +
    '.ibox .iskip:hover{color:var(--ink)}' +
    '.ibild{min-height:150px;display:grid;place-items:center;margin:26px 0 12px}' +
    '.ibild svg.big{width:130px;height:130px;border-radius:50%;filter:drop-shadow(0 8px 24px rgba(0,0,0,.35))}' +
    '.ikick{font-size:.78rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--gold);margin:0}' +
    '.ibox h2{font:700 1.6rem/1.15 var(--magic);margin:4px 0 10px}' +
    '.ibox p{margin:0 0 8px;font-size:1.02rem;line-height:1.55}' +
    '.igal{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:330px}' +
    '.igal span{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;color:var(--c);border:2px solid var(--c);background:color-mix(in oklab,var(--c) 16%,transparent);box-shadow:0 0 16px color-mix(in oklab,var(--c) 45%,transparent)}' +
    '.igal span svg{width:24px;height:24px}' +
    '.iflow{display:flex;align-items:center;gap:8px}' +
    '.iflow span{display:grid;justify-items:center;gap:6px;font-size:.82rem;font-weight:700;color:var(--muted)}' +
    '.iflow span i{display:grid;place-items:center;width:62px;height:62px;border-radius:18px;background:rgb(var(--hi) / .07);color:var(--gold);border:1px solid var(--line)}' +
    '.iflow span i svg{width:30px;height:30px}' +
    '.iflow>svg{width:20px;height:20px;color:var(--muted);margin-bottom:22px}' +
    '.irang{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}' +
    '.irang span{display:grid;justify-items:center;gap:4px;font-size:.75rem;font-weight:700;color:var(--muted)}' +
    '.irang span svg{width:34px;height:34px;color:var(--gold);fill:currentColor}' +
    '.iduo{display:flex;align-items:center;gap:18px}' +
    '.iduo .fqic{width:72px;height:72px;border-radius:22px}.iduo .fqic svg{width:42px;height:42px}' +
    '.iduo .iav{position:relative;width:86px;height:86px}.iduo .iav svg{width:100%;height:100%;border-radius:50%}' +
    '.iduo .iav i{position:absolute;right:-2px;bottom:-2px;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--gold);color:var(--on-c);box-shadow:0 0 0 3px var(--surface)}' +
    '.iduo .iav i svg{width:16px;height:16px}' +
    '.ifoot{display:flex;align-items:center;gap:10px;margin-top:18px}.ifoot button{white-space:nowrap}' +
    '.idots{display:flex;gap:6px;margin-right:auto}' +
    '.idots i{width:8px;height:8px;border-radius:99px;background:var(--line);transition:width .2s,background .2s}' +
    '.idots i.on{width:22px;background:var(--gold)}' +
    '.ifoot .go{min-height:46px}' +
    '.istep{animation:istep .35s cubic-bezier(.2,.8,.2,1)}' +
    '@keyframes istep{from{opacity:0;transform:translateX(18px)}to{opacity:1;transform:none}}' +
    '@media (prefers-reduced-motion: reduce){.istep{animation:none}.idots i{transition:none}}' +
    '@media (max-width:420px){.ibox{padding:22px 18px 16px}.ibox h2{font-size:1.35rem}.ibild{min-height:128px}.ibild svg.big{width:110px;height:110px}.ibox p{font-size:.98rem}.idots{gap:4px}.idots i{width:6px;height:6px}.idots i.on{width:14px}.ifoot{flex-wrap:wrap;justify-content:flex-end;gap:10px}.idots{flex:1 1 100%;justify-content:center;margin:0 0 2px}}' +
    '#helpBtn{font-weight:800;font-size:1.05rem}';
  document.head.appendChild(css);

  function e(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var a = PROFIL.avatar || {};
  var faecher = DATA.filter(function (r) { return !r.orga; });

  function schritte() {
    return [
      { kick: 'Willkommen', t: 'Hallo ' + e(PROFIL.name) + '!',
        bild: LERN_AVATAR(a.figur, a.farbe).replace('<svg', '<svg class="big"'),
        p: 'Das ist deine Lernlandkarte für die <b>' + e(STUFE.titel) + '</b>. Hier lernst du alles für deine Prüfung – in deinem eigenen Tempo. Wir zeigen dir kurz, wie es geht.' },
      { kick: 'Schritt 1', t: 'Jedes Fach ist ' + wort('eine Galaxie', 'ein Riff'),
        bild: '<div class="igal">' + faecher.map(function (r) { return '<span style="--c:var(--c-' + r.id + ')" title="' + e(r.name) + '">' + ic(r.id) + '</span>'; }).join('') + '</div>',
        p: 'Du hast <b>' + faecher.length + ' Fächer</b>. Tippe auf ' + wort('eine Galaxie', 'ein Riff') + ' – die Reihenfolge bestimmst du selbst.' },
      { kick: 'Schritt 2', t: 'Lernen, üben, Quiz',
        bild: '<div class="iflow"><span><i>' + ic('book') + '</i>Lernstoff</span>' + ic('arrow-right') + '<span><i>' + ic('pencil') + '</i>Übungen</span>' + ic('arrow-right') + '<span><i>' + ic('star') + '</i>Quiz</span></div>',
        p: 'In jedem Thema liest du zuerst den <b>Lernstoff</b>, dann machst du <b>Übungen</b> (die Lösungen kannst du aufklappen). Wenn du dich sicher fühlst, startest du das <b>Quiz</b>.' },
      { kick: 'Schritt 3', t: wort('Galaxien erhellen', 'Korallen wachsen lassen') + ', Ränge sammeln',
        bild: '<div class="irang">' + RAENGE.map(function (r) { return '<span>' + rangIc(r.id) + e(r.n) + '</span>'; }).join('') + '</div>',
        p: 'Ab <b>80 %</b> richtigen Antworten ist ein Thema geschafft und ' + wort('die Galaxie leuchtet vom Kern aus ein Stück weiter auf', 'in deinem Riff blüht eine neue Koralle auf') + '. Mit jedem geschafften Quiz kommst du dem nächsten Rang näher. Es zählen alle Schulstufen zusammen, auch Wiederholen, die Aufgabe des Tages und Freundschaftsquiz. Für das <b>Universum</b> brauchst du 500 geschaffte Quizze. Du kannst jedes Quiz so oft machen, wie du willst.' },
      { kick: 'Schritt 4', t: 'Lerntricks und Bewegungspausen',
        bild: '<div class="igal"><span style="--c:var(--c-lerntricks)" title="Lerntricks">' + ic('lerntricks') + '</span><span style="--c:var(--c-sachunterricht)" title="Bewegung">' + ic('bewegung') + '</span></div>',
        p: wort('In der Galaxie', 'Im Riff') + ' <b>Lerntricks</b> findest du Tipps, wie du dir Sachen leichter merkst und besser lernst – ohne Quiz, zum Ausprobieren und Abhaken. Wenn du eine Weile gelernt hast, kommt eine kurze <b>Bewegungspause</b>: aufstehen, hüpfen, durchatmen.' },
      { kick: 'Schritt 5', t: 'Freunde und dein Profil',
        bild: '<div class="iduo"><span class="fqic">' + ic('trophy') + '</span><span class="iav">' + LERN_AVATAR(a.figur, a.farbe) + '<i>' + ic('pencil') + '</i></span></div>',
        p: 'Mit dem <b>Freundschaftsquiz</b> forderst du Freunde heraus – alle bekommen dieselben Fragen. Unter <b>Meine Freunde</b> findest du deinen <b>Freundes-Link</b> mit QR-Code. Zeig ihn einem Kind aus deiner Klasse. Nimmt es an, seid ihr Freunde und könnt euch einladen. Die <b>Schulstufe</b> änderst du ganz oben bei <b>„ändern“</b>, Figur und Farbe mit einem Tipp auf <b>deinen Avatar</b>. Dein Fortschritt wird automatisch gespeichert.' },
      { kick: 'Schritt 6', t: 'Dein Thema, Ton und Licht',
        bild: '<div class="igal"><span style="--c:var(--gold)" title="Ton">' + ic('lautsprecher') + '</span><span style="--c:var(--gold)" title="Thema">' + ic('palette') + '</span><span style="--c:var(--gold)" title="Hell / Dunkel">' + ic('helldunkel') + '</span></div>',
        p: 'Oben gibt es drei runde Knöpfe: den <b>Lautsprecher</b> für Musik und Töne, die <b>Farbpalette</b> für dein Thema (<b>Bunt</b>, <b>Professionell</b> oder <b>Unterwasser</b>, dein Fortschritt bleibt) und die <b>Hintergrundmusik</b> sowie <b>Sonne/Mond</b> für hell oder dunkel.' }
    ];
  }

  var dlg = document.createElement('dialog');
  dlg.className = 'idlg';
  dlg.setAttribute('aria-labelledby', 'iT');
  document.body.appendChild(dlg);
  var S = [], i = 0;

  function zeichne() {
    var s = S[i], letzt = i === S.length - 1;
    dlg.innerHTML = '<div class="ibox"><button class="iskip" type="button" data-i="ende">' + (letzt ? 'Schließen' : 'Überspringen') + '</button>' +
      '<div class="istep"><div class="ibild" aria-hidden="true">' + s.bild + '</div><p class="ikick">' + s.kick + '</p><h2 id="iT">' + s.t + '</h2><p>' + s.p + '</p></div>' +
      '<div class="ifoot"><div class="idots" aria-label="Schritt ' + (i + 1) + ' von ' + S.length + '">' + S.map(function (_, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      (i > 0 ? '<button class="go ghost" type="button" data-i="zurueck">Zurück</button>' : '') +
      '<button class="go" type="button" data-i="' + (letzt ? 'ende' : 'weiter') + '" autofocus>' + (letzt ? 'Los geht’s!' : 'Weiter') + ic('arrow-right') + '</button></div></div>';
    var f = dlg.querySelector('[autofocus]'); if (f) f.focus();
  }
  function open() {
    S = schritte(); i = 0; zeichne();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function ende() {
    try { localStorage.setItem(KEY, '1'); } catch (x) {}
    if (dlg.close) dlg.close(); else dlg.removeAttribute('open');
    if (!reduce && typeof window.sparkle === 'function') { try { sparkle(document.getElementById('av'), 18, false); } catch (x) {} }
  }
  dlg.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-i]'); if (!b) return;
    if (b.dataset.i === 'weiter') { i++; zeichne(); }
    else if (b.dataset.i === 'zurueck') { i--; zeichne(); }
    else ende();
  });
  dlg.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowRight' && i < S.length - 1) { i++; zeichne(); }
    else if (ev.key === 'ArrowLeft' && i > 0) { i--; zeichne(); }
  });
  dlg.addEventListener('cancel', function (ev) { ev.preventDefault(); ende(); });   // Esc = überspringen und merken

  /* „?“-Knopf oben neben Hell/Dunkel */
  var tb = document.getElementById('themeBtn');
  if (tb) {
    var hb = document.createElement('button');
    hb.id = 'helpBtn'; hb.type = 'button'; hb.className = tb.className;
    hb.setAttribute('aria-label', 'Einführung: So funktioniert die Lernlandkarte'); hb.title = 'So funktioniert’s';
    hb.textContent = '?';
    hb.addEventListener('click', open);
    tb.parentNode.insertBefore(hb, tb);
  }

  window.LK_INTRO = { open: open };

  // Beim ersten Öffnen zeigen – nicht in der Admin-Ansicht und nicht, wenn gerade eine Quiz-Einladung oder Freundschafts-Anfrage offen ist (dann beim nächsten Öffnen)
  var gesehen = false, einladung = !!window.LK_EINLADUNG;
  try { gesehen = !!localStorage.getItem(KEY); } catch (x) {}
  if (!gesehen && !einladung && !(window.LERN_ZUGANG && LERN_ZUGANG.admin)) setTimeout(open, 500);
})();
