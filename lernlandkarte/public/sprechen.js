/* Lernlandkarte – Englisch nachsprechen: hören, selbst aufnehmen, beides nacheinander anhören.
   Öffnet sich über [data-sprechen]: am Thema (lernweg.js, 8 zufällige Sätze) und an den englischen Karteikarten (lernweg-text.js).
   Die Aufnahme liegt nur im Arbeitsspeicher: Sie wird nie gespeichert oder verschickt und ist beim nächsten Satz oder beim
   Schließen weg. Es gibt keine automatische Bewertung, das Kind vergleicht selbst. Das Mikrofon ist nur beim Aufnehmen an.
   Ohne Mikrofon (nicht erlaubt, keines da, alter Browser) bleibt Anhören und laut Nachsprechen. */
(function () {
  'use strict';
  var RUNDE = 8, MAX_SEK = 10, LEISE = 0.02;
  /* Kurze Wörter sind als ganzer Satz aufgenommen (SPRICH in sprache/aufnehmen.py). Hier steht, was man wirklich hört. */
  var SATZ = {
    'dog': 'A dog.', 'ear': 'An ear.', 'duck': 'The duck can swim.', 'baby': 'This is a baby.', 'rubber': 'This is a rubber.', 'bread': 'I like bread.',
    'book': 'This is a book.', 'bird': 'This is a bird.', 'pig': 'This is a pig.', 'fish': 'This is a fish.', 'chair': 'This is a chair.', 'door': 'This is a door.',
    'dress': 'This is a dress.', 'scarf': 'This is a scarf.', 'leg': 'This is my leg.', 'banana': 'This is a banana.', 'bedroom': 'This is my bedroom.',
    'head': 'My head.', 'egg': 'An egg.', 'cap': 'A cap.', 'garden': 'The garden.', 'bed': 'My bed.', 'hair': 'My hair.', 'arm': 'My arm.', 'desk': 'A desk.',
    'jump': 'I jump.', 'Jump!': 'Jump, jump!',
    'the wrist': 'This is my wrist.', 'the rib': 'This rib is broken.', 'a tendon': 'This is a tendon.', 'bone marrow': 'This is bone marrow.', 'dizzy': 'I feel dizzy.'
  };
  var STOPP = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>';
  var KANN = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  var dlg = null, alle = [], liste = [], S = null, spieler = new Audio(), lauf = 0;
  var strom = null, rec = null, ctx = null, uhr = null;

  function gespr(w) { return SATZ[w[0]] || w[0]; }

  /* ---------- Abspielen ----------
     Immer dasselbe Audio-Element: Am iPhone darf nur ein schon angetipptes Element später von selbst weiterspielen. */
  function spiele(src) {
    return new Promise(function (ok, nein) {
      spieler.onended = ok; spieler.onerror = nein;
      spieler.src = src; spieler.play().catch(nein);
    });
  }
  function original(w) {
    var p = WEG.h.stimme(String(window.LERN_PROFIL.stufe));
    function los(j) {
      if (j && j[w[0]]) return spiele('data:audio/mpeg;base64,' + j[w[0]]);
      return Promise.reject('kein Ton');
    }
    return p.da ? los(p.da) : p.then(los);   // schon geladen: sofort, sonst verliert das iPhone das Antippen
  }
  function still() { lauf++; spieler.pause(); S.spielt = ''; }
  function hoer(was) {
    still();
    var n = lauf, w = liste[S.i], url = S.url;
    function an(x) { if (n === lauf) { S.spielt = x; zeichne(); } }
    function weiter() { if (n !== lauf) throw 'abgebrochen'; }
    var kette;
    S.fehler = '';
    if (was === 'original') { an('original'); kette = original(w); }
    else if (was === 'ich') { an('ich'); kette = spiele(url); }
    else {
      an('original');
      kette = original(w).then(function () { weiter(); return new Promise(function (f) { setTimeout(f, 350); }); })
        .then(function () { weiter(); an('ich'); return spiele(url); });
    }
    kette.then(function () { an(''); }, function (e) {
      if (n !== lauf) return;
      if (e === 'kein Ton') S.fehler = 'Der Ton lässt sich gerade nicht laden. Bist du mit dem Internet verbunden?';
      else if (e && e.name !== 'NotAllowedError') S.fehler = 'Das ließ sich nicht abspielen. Probier es noch einmal.';
      an('');
    });
  }

  /* ---------- Aufnehmen ---------- */
  function mikroAus() {
    clearTimeout(uhr);
    if (strom) strom.getTracks().forEach(function (t) { t.stop(); });
    strom = null; rec = null;
  }
  function wegwerfen() { if (S.url) URL.revokeObjectURL(S.url); S.url = ''; S.leise = false; }
  function abbrechen() {   // Satz gewechselt oder Fenster zu: laufende Aufnahme verwerfen
    if (rec) { rec.onstop = null; try { rec.stop(); } catch (e) {} }
    mikroAus(); still(); wegwerfen(); S.phase = '';
  }
  function aufnehmen() {
    still(); wegwerfen(); S.fehler = ''; S.phase = 'frage'; zeichne();
    var n = lauf;
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) {
      if (n !== lauf) { st.getTracks().forEach(function (t) { t.stop(); }); return; }
      strom = st;
      var teile = [], laut = pegel(st);
      rec = new MediaRecorder(st);
      rec.ondataavailable = function (e) { if (e.data.size) teile.push(e.data); };
      rec.onstop = function () {
        var typ = (rec && rec.mimeType) || (teile[0] && teile[0].type) || '';
        mikroAus();
        S.phase = '';
        if (!teile.length) { S.fehler = 'Das hat nicht geklappt. Probier es noch einmal.'; zeichne(); return; }
        S.url = URL.createObjectURL(new Blob(teile, { type: typ }));
        S.leise = laut() !== null && laut() < LEISE;
        S.gesprochen[S.i] = 1;
        hoer('beide');
      };
      rec.start();
      S.phase = 'auf'; zeichne();
      uhr = setTimeout(fertig, MAX_SEK * 1000);
    }).catch(function (e) {
      if (n !== lauf) return;
      mikroAus(); S.phase = '';
      var name = e && e.name;
      if (name === 'NotAllowedError' || name === 'SecurityError') { S.ohne = true; S.fehler = 'Das Mikrofon ist nicht erlaubt. Bitte einen Erwachsenen, es in den Einstellungen des Browsers für diese Seite zu erlauben. Bis dahin: anhören und laut nachsprechen.'; }
      else if (name === 'NotFoundError') { S.ohne = true; S.fehler = 'Hier gibt es kein Mikrofon. Hör dir den Satz an und sprich ihn laut nach.'; }
      else S.fehler = 'Das Mikrofon geht gerade nicht. Vielleicht verwendet es ein anderes Programm. Probier es noch einmal.';
      zeichne();
    });
  }
  function fertig() { if (rec && rec.state !== 'inactive') rec.stop(); }
  /* Ring um den Knopf wächst mit der Lautstärke. Liefert den lautesten Wert, null = konnte nicht gemessen werden. */
  function pegel(st) {
    var max = 0, gemessen = false;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      var quelle = ctx.createMediaStreamSource(st), an = ctx.createAnalyser(), d = new Uint8Array(1024);
      an.fftSize = 1024; quelle.connect(an);
      (function mess() {
        if (strom !== st) { quelle.disconnect(); return; }
        if (ctx.state === 'running') {
          an.getByteTimeDomainData(d);
          var m = 0; for (var i = 0; i < d.length; i++) m = Math.max(m, Math.abs(d[i] - 128) / 128);
          max = Math.max(max, m); gemessen = true;
          var k = dlg.querySelector('.sprmik'); if (k) k.style.setProperty('--laut', Math.min(1, m * 2.5).toFixed(2));
        }
        requestAnimationFrame(mess);
      })();
    } catch (e) {}
    return function () { return gemessen ? max : null; };
  }

  /* ---------- Fenster ---------- */
  function knopf(art, was, text, icon, extra) { return '<button type="button" class="go' + (art ? ' ' + art : '') + '" data-s="' + was + '"' + (extra || '') + '>' + icon + text + '</button>'; }
  function status() {
    if (S.fehler) return S.fehler;
    if (S.phase === 'frage') return 'Erlaube das Mikrofon, wenn du gefragt wirst.';
    if (S.phase === 'auf') return '<b>Jetzt sprechen!</b> Dann auf „Fertig“ tippen.';
    if (S.spielt === 'original') return 'So klingt es …';
    if (S.spielt === 'ich') return 'Und das bist du …';
    if (S.url) return S.leise ? 'Ich habe dich kaum gehört. Geh näher ans Mikrofon und sprich lauter.' : 'Klingt es ähnlich? Sonst nimm dich noch einmal auf.';
    return S.ohne || !KANN ? 'Hör gut zu und sprich dann laut nach.' : 'Hör gut zu. Dann nimm dich auf.';
  }
  function zeichne() {
    var fokus = document.activeElement && dlg.contains(document.activeElement) ? document.activeElement.dataset.s : '', n = liste.length, h;
    var kopf = '<div class="sprkopf"><h2 id="sprT">Sprechen üben</h2>' + (S.i < n ? '<span class="muted">' + (S.i + 1) + ' von ' + n + '</span>' : '') + '<button type="button" class="sprzu" data-s="zu" aria-label="Schließen">×</button></div>';
    if (S.i >= n) {
      var g = Object.keys(S.gesprochen).length;
      h = kopf + '<div class="sprsatz"><b>Well done!</b><span>' + (g ? 'Du hast ' + (g === 1 ? 'einen Satz' : g + ' Sätze') + ' auf Englisch aufgenommen.' : 'Du hast alle Sätze durchgemacht.') + '</span></div>' +
        '<div class="sprnav">' + knopf('ghost', 'runde', 'Noch eine Runde', ic('retry')) + knopf('', 'zu', 'Fertig', ic('check')) + '</div>';
    } else {
      var w = liste[S.i], auf = S.phase === 'auf', warte = S.phase === 'frage', mik = KANN && !S.ohne;
      h = kopf + '<div class="sprsatz"><b lang="en-GB">' + gespr(w) + '</b><span>' + w[1] + '</span></div>' +
        '<div class="sprhoer">' + knopf('ghost' + (S.spielt === 'original' ? ' an' : ''), 'original', 'Anhören', ic('lautsprecher'), auf || warte ? ' disabled' : '') +
        (S.url ? knopf('ghost' + (S.spielt === 'ich' ? ' an' : ''), 'ich', 'Nur ich', ic('play')) + knopf('ghost', 'beide', 'Beides', ic('retry')) : '') + '</div>' +
        (mik ? '<button type="button" class="sprmik' + (auf ? ' auf' : '') + '" data-s="' + (auf ? 'stopp' : 'auf') + '"' + (warte ? ' disabled' : '') + '><i>' + (auf ? STOPP : ic('mikro')) + '</i>' + (auf ? 'Fertig' : S.url ? 'Noch einmal aufnehmen' : 'Aufnehmen') + '</button>' : '') +
        '<p class="sprstat" role="status">' + status() + '</p>' +
        '<div class="sprnav">' + knopf(S.url || !mik ? '' : 'ghost', 'weiter', (S.i + 1 < n ? 'Nächster Satz' : 'Fertig') + ic('arrow-right'), '') + '</div>' +
        (mik ? '<p class="sprhin">Deine Aufnahme bleibt hier auf dem Gerät und wird nicht gespeichert.</p>' : '');
    }
    dlg.firstChild.innerHTML = h;
    if (fokus) {
      var el = dlg.querySelector('[data-s="' + ({ auf: 'stopp', stopp: 'auf' }[fokus] || fokus) + '"]:not(:disabled)') || dlg.querySelector('[data-s="' + fokus + '"]:not(:disabled)');
      if (el) el.focus({ preventScroll: true });
    }
  }
  function neueRunde(erst) {   // erst = Karte, mit der es losgeht (dann der Reihe nach), sonst zufällige Auswahl
    liste = erst === undefined ? shuf(alle.slice()).slice(0, RUNDE) : alle.slice(erst).concat(alle.slice(0, erst));
    S = { i: 0, url: '', phase: '', spielt: '', fehler: '', leise: false, ohne: S ? S.ohne : false, gesprochen: {} };
  }
  function bau() {
    dlg = document.createElement('dialog');
    dlg.className = 'tdlg spr'; dlg.setAttribute('aria-labelledby', 'sprT');
    dlg.innerHTML = '<div class="tin"></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-s]'), a = b && b.dataset.s;
      if (!a) return;
      if (a === 'zu') dlg.close();
      else if (a === 'auf') aufnehmen();
      else if (a === 'stopp') fertig();
      else if (a === 'weiter') { abbrechen(); S.fehler = ''; S.i++; zeichne(); }
      else if (a === 'runde') { neueRunde(); zeichne(); }
      else hoer(a);
    });
    dlg.addEventListener('close', function () {
      abbrechen(); spieler.removeAttribute('src');
      if (ctx) { ctx.close(); ctx = null; }
      if (window.LK_TON) LK_TON.pause(false);
    });
  }
  // Handy gesperrt oder andere App: Mikrofon sofort aus
  document.addEventListener('visibilitychange', function () { if (document.hidden && dlg && dlg.open) { abbrechen(); zeichne(); } });

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-sprechen]'); if (!b) return;
    var r = byId(state.region), W = state.weg, d = b.dataset, w = window.LERN_WEG[r.id + '.' + (d.sprechen || W.tb)];
    alle = d.sprechen ? WEG.h.saetze(w) : w.schritte[W.i].wid[1].w;
    if (!dlg) bau();
    S = null; neueRunde(d.sprechen ? undefined : Number(d.ab));
    if (window.LK_TON) LK_TON.pause(true);
    WEG.h.stimme(String(window.LERN_PROFIL.stufe));
    dlg.style.setProperty('--c', 'var(--c-' + r.id + ')');
    zeichne();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    var k = dlg.querySelector('[data-s="original"]'); if (k) k.focus();
  });

  var css = document.createElement('style');
  css.textContent = [
    '.tdlg.spr{width:min(460px,calc(100vw - 24px))}.spr .tin{gap:14px}',
    '.sprkopf{display:flex;align-items:center;gap:10px}.sprkopf h2{flex:1}.sprkopf .muted{font-size:.9rem;white-space:nowrap}',
    '.sprzu{all:unset;box-sizing:border-box;cursor:pointer;width:44px;height:44px;margin:-8px -10px -8px 0;display:grid;place-items:center;font-size:1.7rem;line-height:1;border-radius:12px;color:var(--muted)}',
    '.sprsatz{display:flex;flex-direction:column;justify-content:center;gap:8px;min-height:120px;padding:16px;text-align:center;border:1.5px solid var(--c);border-radius:16px;background:color-mix(in oklab,var(--c) 8%,var(--surface))}',
    '.sprsatz b{font:700 1.45rem/1.3 var(--display);overflow-wrap:anywhere}.sprsatz span{color:var(--muted)}',
    '.sprhoer{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.sprhoer .go{padding:10px 12px}.sprhoer .go.an{border-color:var(--c);background:color-mix(in oklab,var(--c) 22%,var(--surface));box-shadow:0 0 0 1px var(--c)}',
    '.sprmik{all:unset;box-sizing:border-box;cursor:pointer;align-self:center;display:flex;flex-direction:column;align-items:center;gap:12px;padding:6px 12px;font-weight:700;border-radius:16px}',
    '.sprmik i{display:grid;place-items:center;width:76px;height:76px;border-radius:50%;color:var(--on-c);background:var(--c)}.sprmik .ic{width:34px;height:34px}',
    '.sprmik.auf i{color:#fff;background:#D6293A;box-shadow:0 0 0 calc(3px + var(--laut,0)*9px) color-mix(in oklab,#D6293A 35%,transparent)}.sprmik:disabled{opacity:.55;cursor:default}',
    '.sprzu:focus-visible,.sprmik:focus-visible{outline:3px solid var(--c);outline-offset:2px}',
    '.spr .sprstat{margin:0;min-height:3em;text-align:center}.sprnav{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}',
    '.spr .sprhin{margin:0;font-size:.82rem;text-align:center;color:var(--muted)}',
    ':root[data-look="orbit"] .sprsatz{border-radius:2px}',
    '@media (max-width:420px){.sprhoer{gap:6px}.sprhoer .go{padding:8px;font-size:.9rem;gap:4px}}',
    '@media (max-height:640px){.spr .tin{gap:8px;padding:12px 14px}.sprsatz{min-height:92px;padding:10px;gap:4px}.sprsatz b{font-size:1.25rem}.sprmik{gap:10px;padding:4px 12px}.sprmik i{width:62px;height:62px}.spr .sprstat{font-size:.94rem;line-height:1.4;min-height:2.8em}.spr .sprhin{font-size:.76rem;line-height:1.35}}'
  ].join('\n');
  document.head.appendChild(css);
})();
