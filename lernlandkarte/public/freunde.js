/* Lernlandkarte – Freundschaftsquiz
   Ein Kind wählt Schulstufe, Fach (und optional ein Thema), die Fragen werden einmal gezogen und am Server gespeichert.
   Freunde bekommen Code oder Link (/#q=CODE), spielen dieselben Fragen, danach gibt es eine Bestenliste.
   Mitmachen kann jedes Kind mit eigenem Lernkarte-Profil; in der Admin-Ansicht (/?p=<id>) im Namen dieses Kindes.
   Freunde: Auf der Lernlandkarte einladen kann man nur Freunde. Freund wird man mit einer Anfrage, die das andere Kind
   annimmt (Ansicht „Freunde“, auch über „Mein Profil“). Finden (ohne Namenssuche): Kinder, mit denen man schon ein
   Freundschaftsquiz gespielt hat, oder der Freundes-Link / QR-Code eines Kindes (/#f=…). Der Freundes-Link ist nicht der
   Anmelde-Link und öffnet keine Karte; wer ihn öffnet, sieht Name und Figur und kann annehmen. */
(function () {
  'use strict';
  if (!window.LERN_ZUGANG) return;

  Object.assign(LK_ICONS, {
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 14v3.5M8 20.5h8M9.5 17.5h5v3h-5z"/>',
    users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><circle cx="16.8" cy="9.2" r="2.6"/><path d="M16.5 14.4c2.4.1 4 1.6 4.5 4.6"/>',
    share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4"/>',
    copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>'
  });

  var BASE = LERN_ZUGANG.admin ? '/api/lernen/profile/' + encodeURIComponent(PROFIL.id) : '/api/lernen/me';
  var API = BASE + '/freunde', EINL = 'lernkarte-einladung';
  var stufen = Object.keys(window.LERN_STUFEN || {}).map(Number).filter(function (n) { return LERN_STUFEN[n].bereit; });
  var fs = { mode: 'liste', fr: null, frBusy: '', frWeg: '', flink: null, flQr: '', flOffen: false, flFremd: null, liste: null, quiz: null, err: '', busy: false, hinweis: '', kinder: null, wahl: {}, filter: '', offen: [],
    bau: { stufe: PROFIL.stufe, fach: null, thema: '', n: 10, faecher: null } };

  function api(path, opts) {
    opts = opts || {};
    var hd = Object.assign({ 'content-type': 'application/json' }, LERN_ZUGANG.headers);
    return fetch((opts.pfad || API + path), { method: opts.method || 'GET', headers: hd, body: opts.body ? JSON.stringify(opts.body) : undefined })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok) throw new Error(j.error || 'Das hat nicht geklappt.');
          return j;
        });
      }, function () { throw new Error('Keine Internetverbindung. Das Freundschaftsquiz braucht Internet.'); });
  }
  function redraw() { if (state.view === 'freund' || (state.quiz && state.quiz.fq)) drawPanel(false); else if (state.view === 'home') drawPanel(false); }
  function zeige(mode) {
    fs.mode = mode; fs.err = ''; fs.hinweis = '';
    state.view = 'freund'; state.quiz = null; state.region = null;
    try { $('#q').value = ''; } catch (e) {}
    render(); $('#panel').scrollIntoView({ block: 'start' });
  }
  function fehler(e) { fs.busy = false; fs.err = e.message || String(e); redraw(); }
  function link(code) { return location.origin + '/#q=' + code; }
  function zeit(ms) { var s = Math.round(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function stufeName(n) { var st = LERN_STUFEN[n]; return st ? st.titel : n + '. Schulstufe'; }
  function av(a, px) { return '<span class="fqav" style="width:' + px + 'px;height:' + px + 'px">' + (window.LERN_AVATAR ? LERN_AVATAR(a && a.figur, a && a.farbe) : '') + '</span>'; }

  /* ---------- Fragen bauen (unsichtbarer iframe je Schulstufe) ---------- */
  var werkstatt = {};
  function bau(stufe) {
    if (werkstatt[stufe]) return werkstatt[stufe];
    werkstatt[stufe] = new Promise(function (ok, no) {
      var f = document.createElement('iframe');
      f.src = 'bau.html?stufe=' + stufe; f.hidden = true; f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1;
      f.onload = function () { f.contentWindow.bereit.then(function () { ok(f.contentWindow); }, no); };
      f.onerror = no;
      document.body.appendChild(f);
    });
    werkstatt[stufe].catch(function () { delete werkstatt[stufe]; });
    return werkstatt[stufe];
  }
  function ladeFaecher() {
    var b = fs.bau, st = b.stufe;
    b.faecher = null; redraw();
    bau(st).then(function (w) {
      if (fs.bau.stufe !== st) return;
      b.faecher = w.faecher();
      if (!b.faecher.some(function (x) { return x.id === b.fach; })) { b.fach = b.faecher[0] && b.faecher[0].id; b.thema = ''; }
      redraw();
    }, function () { fehler(new Error('Die Fragen konnten nicht geladen werden. Bitte Internet prüfen.')); });
  }

  /* ---------- Ansichten ---------- */
  function offeneEinladungen() {
    return (fs.liste || []).filter(function (q) { return !q.gespielt && q.von && q.von.id !== PROFIL.id; });
  }
  function ladeEinladungen() {
    if (fs.laedt) return; fs.laedt = true;
    api('').then(function (l) { fs.laedt = false; fs.liste = l; badge(); if (state.view === 'home') drawPanel(false); }, function () { fs.laedt = false; });
  }
  function badge() {
    var top = document.getElementById('fqTop'); if (!top) return;
    var n = offeneEinladungen().length + frAnfragen().length, b = top.querySelector('.fqbadge');
    if (!n) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('span'); b.className = 'fqbadge'; top.appendChild(b); }
    b.textContent = n; b.setAttribute('aria-label', n + (n === 1 ? ' Neuigkeit' : ' Neuigkeiten') + ' (Einladungen und Freundesanfragen)');
  }
  function einlBox() {
    if (!fs.liste) ladeEinladungen();
    if (!fs.fr) ladeFreunde();
    var ein = offeneEinladungen(), an = frAnfragen(), h = '';
    if (an.length) h = '<div class="fqbox fqeinl"><span class="fqic">' + av(an[0].avatar, 44) + '</span><div><b>' + (an.length > 1 ? an.length + ' Freundesanfragen' : 'Freundesanfrage') + '</b>' +
      '<span>' + esc(an[0].name) + (an.length > 1 ? ' und ' + (an.length - 1 === 1 ? 'ein weiteres Kind möchten' : (an.length - 1) + ' weitere Kinder möchten') : ' möchte') + ' mit dir befreundet sein.</span></div>' +
      '<div class="nextrow" style="grid-column:1/-1;margin:0"><button class="go" type="button" data-fq="freunde">' + ic('users') + 'Anschauen</button></div></div>';
    if (!ein.length) return h;
    return h + einlBox1(ein);
  }
  function einlBox1(ein) {
    {
      var q = ein[0], wer = q.eingeladenVon || q.von.name;
      return '<div class="fqbox fqeinl"><span class="fqic">' + av(q.von.avatar, 44) + '</span><div><b>' + (ein.length > 1 ? ein.length + ' Einladungen zum Freundschaftsquiz' : 'Einladung zum Freundschaftsquiz') + '</b>' +
        '<span>' + esc(wer) + ' fordert dich heraus: „' + esc(q.titel) + '“ (' + q.n + ' Fragen).</span></div>' +
        '<div class="nextrow" style="grid-column:1/-1;margin:0"><button class="go" type="button" data-fqopen="' + q.code + '">' + ic('play') + 'Jetzt spielen</button>' +
        (ein.length > 1 ? '<button class="go ghost" type="button" data-fq="liste">Alle ansehen</button>' : '') + '</div></div>';
    }
  }
  function homeBox() {
    return '<div class="fqbox"><span class="fqic">' + ic('trophy') + '</span><div><b>Freundschaftsquiz</b><span>Fordere Freunde heraus: alle bekommen dieselben Fragen, danach gibt es eine Bestenliste.</span></div>' +
      '<div class="nextrow" style="grid-column:1/-1;margin:0"><button class="go" type="button" data-fq="liste">' + ic('trophy') + 'Los geht’s</button><button class="go ghost" type="button" data-fq="freunde">' + ic('users') + 'Meine Freunde' + frZahl() + '</button></div></div>';
  }
  function kopf(titel, zurueck) {
    return '<button class="back" type="button" data-fq="' + (zurueck || 'karte') + '">' + ic('arrow-left') + (zurueck ? 'Zurück' : 'Zurück zur Karte') + '</button>' +
      '<div class="head"><span class="tile fqtile">' + ic('trophy') + '</span><h2>' + titel + '</h2></div>';
  }
  function fehlerHtml() { return fs.err ? '<div class="fb bad" role="alert"><b class="bad">' + ic('alert') + ' ' + esc(fs.err) + '</b></div>' : ''; }

  function listeHtml() {
    var h = kopf('Freundschaftsquiz');
    var code = '<h3>Code von einem anderen Kind?</h3><div class="numrow fqcode"><label class="sr" for="fqcode">Einladungscode</label><input id="fqcode" type="text" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="K7M2QX"><button class="go" type="button" data-fq="code">Mitspielen</button></div>' + fehlerHtml();
    h += '<p>Wähle Schulstufe und Fach, dann lädst du deine Freunde direkt hier auf der Lernlandkarte ein – oder andere Kinder mit einem Code oder Link. Alle beantworten dieselben Fragen. Wer die meisten richtig hat, gewinnt – bei Gleichstand zählt die Zeit.</p>';
    h += '<div class="nextrow"><button class="go" type="button" data-fq="neu">' + ic('play') + 'Neues Freundschaftsquiz</button><button class="go ghost" type="button" data-fq="freunde">' + ic('users') + 'Meine Freunde' + frZahl() + '</button></div>';
    // Zwei Reiter (Wunsch Matthias 20.12.): „Einladungen“ (neue Einladungen, Code, eigene noch offene Quizze)
    // und „Schon gespielt“ (alle Quizze, bei denen man schon mitgespielt hat)
    if (!fs.liste) return h + code + '<p class="muted">Wird geladen …</p>';
    var mein = function (q) { return q.von && q.von.id === PROFIL.id; };
    var ein = fs.liste.filter(function (q) { return !mein(q) && !q.gespielt; });
    var eigen = fs.liste.filter(function (q) { return mein(q) && !q.gespielt; });
    var fertig = fs.liste.filter(function (q) { return q.gespielt; });
    var tab = fs.tab === 'gespielt' ? 'gespielt' : 'offen';
    h += '<div class="fqtabs" role="tablist">' +
      '<button type="button" role="tab" class="fqtab' + (tab === 'offen' ? ' on' : '') + '" aria-selected="' + (tab === 'offen') + '" data-fqtab="offen">Einladungen' + (ein.length ? ' <span class="frzahl">' + ein.length + '</span>' : '') + '</button>' +
      '<button type="button" role="tab" class="fqtab' + (tab === 'gespielt' ? ' on' : '') + '" aria-selected="' + (tab === 'gespielt') + '" data-fqtab="gespielt">Schon gespielt <span class="fqtabn">' + fertig.length + '</span></button></div>';
    if (tab === 'gespielt') {
      h += fertig.length ? fqKarten(fertig) : '<p class="muted small">Noch keine. Hier stehen alle Freundschaftsquizze, bei denen du schon mitgespielt hast, mit deinem Platz.</p>';
      return h;
    }
    h += ein.length ? fqKarten(ein) : '<p class="muted small">Gerade keine neuen Einladungen. Wenn dich jemand herausfordert, steht es hier.</p>';
    h += code;
    if (eigen.length) h += '<h3>Von dir erstellt, noch nicht gespielt</h3>' + fqKarten(eigen);
    return h;
  }

  function fqKarten(l) {
    return '<div class="tbs">' + l.map(function (q) {
      return '<button class="res fqres" type="button" data-fqopen="' + q.code + '"><span class="fqrow">' + av(q.von.avatar, 34) + '<span><b>' + esc(q.titel) + '</b><small>' + esc(stufeName(q.stufe)) + ' · ' + q.n + ' Fragen · von ' + esc(q.von.id === PROFIL.id ? 'dir' : q.von.name) + ' · Code ' + q.code + '</small><small>' +
        (q.gespielt ? 'Du bist auf Platz ' + q.platz + ' von ' + q.mitspieler : '<b class="fqneu">' + (q.eingeladenVon ? 'Einladung von ' + esc(q.eingeladenVon) : 'Noch nicht gespielt') + '</b>' + (q.mitspieler ? ' · ' + q.mitspieler + ' haben schon mitgemacht' : '')) + '</small></span></span></button>';
    }).join('') + '</div>';
  }
  function neuHtml() {
    var b = fs.bau;
    var h = kopf('Neues Freundschaftsquiz', 'liste');
    h += '<h3>1. Schulstufe</h3><div class="fqchips">' + stufen.map(function (n) {
      return '<button type="button" class="fqchip' + (n === b.stufe ? ' on' : '') + '" data-fqstufe="' + n + '" aria-pressed="' + (n === b.stufe) + '">' + esc(LERN_STUFEN[n].titel) + '</button>';
    }).join('') + '</div>';
    h += '<h3>2. Fach</h3>';
    if (!b.faecher) h += '<p class="muted">Fächer werden geladen …</p>';
    else {
      h += '<div class="fqchips">' + b.faecher.map(function (f) {
        return '<button type="button" class="fqchip' + (f.id === b.fach ? ' on' : '') + '" style="--c:var(--c-' + f.id + ',var(--accent))" data-fqfach="' + f.id + '" aria-pressed="' + (f.id === b.fach) + '">' + ic(f.id) + esc(f.name) + '</button>';
      }).join('') + '</div>';
      var fach = b.faecher.find(function (x) { return x.id === b.fach; });
      if (fach) {
        h += '<h3>3. Thema</h3><label class="sr" for="fqthema">Thema</label><select id="fqthema" class="fqsel"><option value="">Alle Themen gemischt</option>' +
          fach.themen.map(function (t) { return '<option value="' + t.id + '"' + (t.id === b.thema ? ' selected' : '') + '>' + esc(t.title) + '</option>'; }).join('') + '</select>';
      }
    }
    h += '<h3>4. Wie viele Fragen?</h3><div class="fqchips">' + [10, 20].map(function (n) {
      return '<button type="button" class="fqchip' + (n === b.n ? ' on' : '') + '" data-fqn="' + n + '" aria-pressed="' + (n === b.n) + '">' + n + ' Fragen</button>';
    }).join('') + '</div>';
    h += fehlerHtml();
    h += '<div class="nextrow"><button class="go" type="button" data-fq="erstellen"' + (!b.faecher || fs.busy ? ' disabled' : '') + '>' + ic('trophy') + (fs.busy ? 'Wird erstellt …' : 'Quiz erstellen und Freunde einladen') + '</button></div>';
    return h;
  }

  function rangHtml(q) {
    if (!q.rangliste.length) return '<p class="muted">Noch hat niemand gespielt.</p>';
    var medaille = ['gold', 'silber', 'bronze'];
    // Gleich viele richtig und gleiche Zeit (ganze Sekunden) = gleicher Platz, z. B. zweimal Platz 1
    var sek = function (e) { return Math.round(e.ms / 1000); }, platz = [];
    q.rangliste.forEach(function (e, k) { var v = q.rangliste[k - 1]; platz.push(k && v.richtig === e.richtig && sek(v) === sek(e) ? platz[k - 1] : k + 1); });
    return '<ol class="fqrang">' + q.rangliste.map(function (e, k) {
      var pl = platz[k];
      return '<li class="' + (e.ich ? 'ich ' : '') + (medaille[pl - 1] || '') + '"><span class="pl">' + pl + '</span>' + av(e.avatar, 36) + '<span class="nm">' + esc(e.name) + (e.ich ? ' <small>(du)</small>' : '') + '</span><span class="pt"><b>' + e.richtig + '</b>/' + e.n + '</span><span class="zt">' + ic('clock') + zeit(e.ms) + '</span></li>';
    }).join('') + '</ol>' + '<p class="muted small fqzeit">' + ic('clock') + 'Gleich viele richtig? Dann ist vorne, wer schneller war.</p>';
  }
  function teilenHtml(q) {
    var n = (q.eingeladen || []).length;
    return '<div class="fqinvite fqhier"><b>Freunde einladen</b><p class="muted small">Such dir aus, welche deiner Freunde du herausfordern willst. Die Einladung erscheint dann auf ihrer Karte.' +
      (n ? ' Schon eingeladen: ' + n + (n === 1 ? ' Kind.' : ' Kinder.') : '') + '</p>' +
      '<div class="nextrow"><button class="go" type="button" data-fq="waehlen">' + ic('users') + 'Kinder auswählen</button></div>' +
      (fs.hinweis && fs.hinweisArt === 'hier' ? '<p class="small fqok" role="status">' + esc(fs.hinweis) + '</p>' : '') + '</div>' +
      '<div class="fqinvite"><span class="muted small">Oder mit Code oder Link einladen</span><b class="fqbig">' + q.code + '</b>' +
      '<div class="nextrow"><button class="go ghost" type="button" data-fq="teilen">' + ic('share') + 'Link teilen</button><button class="go ghost" type="button" data-fq="kopieren">' + ic('copy') + 'Link kopieren</button></div>' +
      (fs.hinweis && fs.hinweisArt !== 'hier' ? '<p class="small fqok" role="status">' + esc(fs.hinweis) + '</p>' : '') +
      '<p class="muted small">Für Kinder, die noch nicht deine Freunde sind, zum Beispiel aus deiner Klasse. Sie brauchen ihre eigene Lernlandkarte, öffnen den Link oder geben den Code unter „Freundschaftsquiz“ ein. Danach könnt ihr euch eine Freundesanfrage schicken. Das Quiz bleibt 60 Tage offen.</p></div>';
  }
  function quizHtml() {
    var q = fs.quiz;
    if (!q) return kopf('Freundschaftsquiz', 'liste') + (fs.err ? fehlerHtml() : '<p class="muted">Wird geladen …</p>');
    var h = kopf(esc(q.titel), 'liste');
    h += '<div class="chips"><span class="chip">' + esc(stufeName(q.stufe)) + '</span><span class="chip">' + q.n + ' Fragen</span><span class="chip">von ' + esc(q.von.name) + '</span></div>';
    if (!q.gespielt) h += '<div class="nextrow"><button class="go" type="button" data-fq="spielen" data-focus>' + ic('play') + 'Jetzt spielen</button></div><p class="muted small">Nur dein erster Versuch kommt in die Bestenliste.</p>';
    h += '<h3>' + ic('trophy') + ' Bestenliste</h3>' + rangHtml(q);
    if (q.rangliste.some(function (e) { return !e.ich; })) h += '<p class="muted small">Willst du mit jemandem aus der Bestenliste befreundet sein? Unter <button class="linkbtn" type="button" data-fq="freunde">Meine Freunde</button> kannst du eine Anfrage schicken.</p>';
    h += '<div class="nextrow"><button class="go ghost" type="button" data-fq="neuladen">' + ic('retry') + 'Aktualisieren</button>' + (q.gespielt ? '<button class="go ghost" type="button" data-fq="spielen">' + ic('play') + 'Nochmal üben (zählt nicht)</button>' : '') + '</div>';
    h += fehlerHtml();
    h += teilenHtml(q);
    return h;
  }

  /* Rang des Kindes (kommt vom Server, null = noch nicht bekannt) */
  function rangZeile(id) {
    var r = null; try { RAENGE.forEach(function (x) { if (x.id === id) r = x; }); } catch (e) {}
    return r ? '<small class="fqrg">' + rangIc(r.id) + 'Rang: ' + esc(r.n) + '</small>' : '';
  }
  function waehlenHtml() {
    var q = fs.quiz, h = kopf('Freunde einladen', 'quiz');
    if (!q) return h;
    h += '<p>Wen forderst du zu „' + esc(q.titel) + '“ heraus? Tippe deine Freunde an.</p>';
    if (!fs.kinder) return h + (fs.err ? fehlerHtml() : '<p class="muted">Wird geladen …</p>');
    if (!fs.kinder.length) return h + '<p class="muted">Du hast noch keine Freunde auf der Lernlandkarte. Schick anderen Kindern den Code oder Link zu diesem Quiz. Wenn sie mitgespielt haben, kannst du ihnen unter „Meine Freunde“ eine Freundesanfrage schicken.</p>' +
      '<div class="nextrow"><button class="go ghost" type="button" data-fq="freunde">' + ic('users') + 'Meine Freunde</button><button class="go ghost" type="button" data-fq="quiz">' + ic('share') + 'Code und Link</button></div>';
    var ein = q.eingeladen || [], mit = q.mitgespielt || [], f = fs.filter.trim().toLowerCase();
    if (fs.kinder.length > 8) h += '<label class="sr" for="fqsuche">Kind suchen</label><input id="fqsuche" class="fqsel" type="search" placeholder="Name suchen" autocomplete="off" value="' + esc(fs.filter) + '">';
    var liste = fs.kinder.filter(function (k) { return !f || k.name.toLowerCase().indexOf(f) >= 0; })
      .sort(function (a, b) { return (a.stufe === q.stufe ? 0 : 1) - (b.stufe === q.stufe ? 0 : 1) || a.name.localeCompare(b.name, 'de'); });
    h += '<div class="fqkids">' + liste.map(function (k) {
      var status = mit.indexOf(k.id) >= 0 ? 'hat mitgespielt' : ein.indexOf(k.id) >= 0 ? 'eingeladen' : '';
      var on = !!fs.wahl[k.id];
      return '<button type="button" class="fqkid' + (on ? ' on' : '') + '" data-fqkid="' + esc(k.id) + '" aria-pressed="' + on + '"' + (status ? ' disabled' : '') + '><span class="frav' + frpunkt(k) + '">' + av(k.avatar, 40) + '</span>' +
        '<span><b>' + esc(k.name) + '</b>' + onl(k) + '<small>' + esc(status || stufeName(k.stufe)) + '</small>' + rangZeile(k.rang) + '</span>' + (on || status ? ic('check', 'fqhak') : '') + '</button>';
    }).join('') + '</div>';
    if (!liste.length) h += '<p class="muted">Kein Kind mit diesem Namen.</p>';
    var n = Object.keys(fs.wahl).filter(function (id) { return fs.wahl[id]; }).length;
    h += fehlerHtml();
    h += '<div class="nextrow fqsend"><button class="go" type="button" data-fq="einladen"' + (!n || fs.busy ? ' disabled' : '') + '>' + ic('trophy') +
      (fs.busy ? 'Wird geschickt …' : n ? 'Einladung an ' + n + (n === 1 ? ' Kind' : ' Kinder') + ' schicken' : 'Kinder antippen') + '</button></div>';
    return h;
  }
  function einladen() {
    var ids = Object.keys(fs.wahl).filter(function (id) { return fs.wahl[id]; });
    if (!ids.length || fs.busy) return;
    fs.busy = true; fs.err = ''; redraw();
    api('/' + fs.quiz.code + '/einladen', { method: 'POST', body: { an: ids } }).then(function (q) {
      fs.busy = false; fs.wahl = {}; fs.quiz = q; fs.mode = 'quiz';
      fs.hinweisArt = 'hier'; fs.hinweis = q.neu === 1 ? 'Einladung verschickt! Sie erscheint auf der Karte des Kindes.' : 'Einladungen verschickt! Sie erscheinen auf den Karten der Kinder.';
      render(); $('#panel').scrollIntoView({ block: 'start' });
    }, fehler);
  }

  /* ---------- Freunde ---------- */
  function frAnfragen() { return (fs.fr && fs.fr.anfragen) || []; }
  function frZahl() { var n = frAnfragen().length; return n ? '<span class="frzahl" aria-label="' + n + (n === 1 ? ' neue Anfrage' : ' neue Anfragen') + '">' + n + '</span>' : ''; }
  function ladeFreunde(dann) {
    if (fs.frLaedt) return; fs.frLaedt = true;
    api('', { pfad: BASE + '/freundesliste' }).then(function (r) {
      fs.frLaedt = false; fs.fr = r; badge();
      if (dann) dann(); else if (state.view === 'home' || fs.mode === 'freunde' || fs.mode === 'liste') drawPanel(false);
    }, function (e) { fs.frLaedt = false; if (fs.mode === 'freunde') fehler(e); });
  }
  /* Nur Freunde haben k.online (true/false), bei anderen Kindern steht nichts */
  function onl(k) { return typeof k.online !== 'boolean' ? '' : '<small class="fron' + (k.online ? '' : ' aus') + '"><i></i>' + (k.online ? 'online' : 'offline') + '</small>'; }
  function frpunkt(k) { return typeof k.online !== 'boolean' ? '' : k.online ? ' on' : ' aus'; }
  function frZeile(k, knoepfe, zusatz, neu) {
    return '<div class="frrow' + (neu ? ' neu' : '') + '"><span class="frwer"><span class="frav' + frpunkt(k) + '">' + av(k.avatar, 40) + '</span><span><b>' + esc(k.name) + '</b>' + onl(k) + '<small>' + esc(zusatz || stufeName(k.stufe)) + '</small>' + (k.rang ? rangZeile(k.rang) : '') + '</span></span>' +
      (knoepfe ? '<span class="frknopf">' + knoepfe + '</span>' : '') + '</div>';
  }
  function frKnopf(akt, id, text, ghost, icon) {
    var busy = fs.frBusy === akt + ':' + id;
    return '<button class="go' + (ghost ? ' ghost' : '') + '" type="button" data-fraktion="' + akt + '" data-frid="' + esc(id) + '"' + (fs.frBusy ? ' disabled' : '') + '>' + (icon ? ic(icon) : '') + (busy ? '…' : text) + '</button>';
  }
  function freundeHtml() {
    var h = kopf('Meine Freunde', 'liste'), r = fs.fr;
    h += '<p>Ins Freundschaftsquiz kannst du deine Freunde direkt einladen. Freunde werdet ihr über deinen Freundes-Link oder eine Anfrage. Das andere Kind muss annehmen.</p>';
    h += fehlerHtml();
    if (fs.hinweis) h += '<p class="small fqok frok" role="status">' + esc(fs.hinweis) + '</p>';
    if (!r) return h + (fs.err ? '<div class="nextrow"><button class="go ghost" type="button" data-fq="freunde">' + ic('retry') + 'Nochmal versuchen</button></div>' : '<p class="muted">Wird geladen …</p>');
    if (r.anfragen.length) {
      h += '<h3>Anfragen an dich</h3><div class="frlist">' + r.anfragen.map(function (k) {
        return frZeile(k, frKnopf('annehmen', k.id, 'Annehmen', false, 'check') + frKnopf('ablehnen', k.id, 'Nein danke', true), 'möchte mit dir befreundet sein', true);
      }).join('') + '</div>';
    }
    h += '<h3>Deine Freunde (' + r.freunde.length + ')</h3>';
    if (!r.freunde.length) h += '<p class="muted frleer">Noch keine. Unten kannst du Kinder finden und ihnen eine Anfrage schicken.</p>';
    else h += (r.freunde.some(function (k) { return k.online; }) ? '' : '<p class="muted small frleer">Gerade ist keiner deiner Freunde online.</p>') +
      '<div class="frlist">' + r.freunde.slice().sort(function (a, b) { return (b.online ? 1 : 0) - (a.online ? 1 : 0); }).map(function (k) {
      var knopf = fs.frWeg === k.id ? frKnopf('entfernen', k.id, 'Wirklich entfernen', false) + '<button class="go ghost" type="button" data-fq="frWegNein">Nein</button>'
        : '<button class="go ghost" type="button" data-frweg="' + esc(k.id) + '" aria-label="' + esc(k.name) + ' als Freund entfernen">Entfernen</button>';
      return frZeile(k, knopf);
    }).join('') + '</div>';
    h += '<h3>Freunde finden</h3>';
    if (!LERN_ZUGANG.admin) {
      h += '<div class="fqinvite fqhier frlink"><b>Dein Freundes-Link</b><p class="muted small">Zeig deinen QR-Code einem Kind aus deiner Klasse oder schick ihm den Link, zum Beispiel über deine Eltern. Wer ihn öffnet und annimmt, ist sofort dein Freund. Mit diesem Link kann niemand deine Lernlandkarte öffnen.</p>' +
        '<div class="nextrow"><button class="go" type="button" data-fq="flQr">' + ic('users') + (fs.flOffen ? 'QR-Code ausblenden' : 'QR-Code zeigen') + '</button><button class="go ghost" type="button" data-fq="flTeilen">' + ic('share') + 'Link teilen</button><button class="go ghost" type="button" data-fq="flKopieren">' + ic('copy') + 'Link kopieren</button></div>' +
        (fs.flOffen ? '<div class="frqr">' + (fs.flQr || '<p class="muted small">QR-Code wird geladen …</p>') + '</div><p class="muted small">Ein anderes Kind scannt den Code mit der Kamera seines Handys oder Tablets.</p>' : '') +
        (fs.flHinweis ? '<p class="small fqok frok" role="status">' + esc(fs.flHinweis) + '</p>' : '') +
        '<p class="muted small">Wurde der Link an die falsche Person geschickt? <button class="linkbtn" type="button" data-fq="flNeu">Neuen Link machen</button> – der alte gilt dann nicht mehr.</p></div>';
    }
    if (r.gesendet.length) h += '<div class="frlist">' + r.gesendet.map(function (k) {
      return frZeile(k, frKnopf('zurueckziehen', k.id, 'Zurückziehen', true), 'Anfrage geschickt, wartet auf Antwort');
    }).join('') + '</div>';
    if (r.vorschlaege.length) h += '<p class="muted small">Oder schick eine Anfrage an Kinder, mit denen du schon ein Freundschaftsquiz gespielt hast:</p><div class="frlist">' + r.vorschlaege.map(function (k) {
      return frZeile(k, frKnopf('anfragen', k.id, 'Anfrage schicken', false, 'users'));
    }).join('') + '</div>';
    else if (!r.gesendet.length) h += '<p class="muted small frleer">Kinder, mit denen du ein Freundschaftsquiz spielst, erscheinen hier auch als Vorschlag.</p>';
    h += '<div class="nextrow"><button class="go" type="button" data-fq="neu">' + ic('play') + 'Neues Freundschaftsquiz</button></div>';
    return h;
  }
  /* ---------- Freundes-Link ---------- */
  function flLink(l) { return location.origin + '/#f=' + l; }
  function flHolen(neu) {
    return api('', { pfad: BASE + '/freundeslink', method: neu ? 'POST' : 'GET' }).then(function (r) { fs.flink = r.link; return r.link; });
  }
  function flQrLaden() {
    fs.flQr = '';
    var hd = Object.assign({}, LERN_ZUGANG.headers);
    fetch(BASE + '/freundeslink/qr', { headers: hd }).then(function (r) { if (!r.ok) throw 0; return r.text(); })
      .then(function (svg) { fs.flQr = svg.indexOf('<svg') === 0 || svg.indexOf('<?xml') === 0 ? svg : ''; redraw(); }, function () { fs.flOffen = false; fehler(new Error('Der QR-Code konnte nicht geladen werden.')); });
  }
  function flTeilen(kopieren) {
    fs.flHinweis = '';
    (fs.flink ? Promise.resolve(fs.flink) : flHolen(false)).then(function (l) {
      var url = flLink(l), text = PROFIL.name + ' möchte mit dir auf der Lernlandkarte befreundet sein. Öffne den Link und tippe auf „Annehmen“.';
      if (!kopieren && navigator.share) { navigator.share({ title: 'Freundschaft auf der Lernlandkarte', text: text, url: url }).catch(function () {}); return; }
      var fertig = function () { fs.flHinweis = 'Link kopiert! Jetzt in eine Nachricht einfügen.'; redraw(); };
      if (navigator.clipboard) navigator.clipboard.writeText(text + ' ' + url).then(fertig, function () { fs.flHinweis = url; redraw(); });
      else { fs.flHinweis = url; redraw(); }
    }, fehler);
  }
  /* Freundes-Link eines anderen Kindes geöffnet (#f=…, gemerkt von start.js) */
  function fremdHtml() {
    var f = fs.flFremd, h = kopf('Freunde werden?', 'freunde');
    if (!f) return h + '<p class="muted">Wird geladen …</p>';
    if (f.fehler) return h + '<div class="fb bad" role="alert"><b class="bad">' + ic('alert') + ' ' + esc(f.fehler) + '</b></div>';
    h += '<div class="frrow neu frfremd">' + '<span class="frwer">' + av(f.von.avatar, 64) + '<span><b>' + esc(f.von.name) + '</b><small>' + esc(stufeName(f.von.stufe)) + '</small></span></span></div>';
    if (f.schonFreunde) return h + '<p>Ihr seid schon Freunde.</p><div class="nextrow"><button class="go" type="button" data-fq="freunde">' + ic('users') + 'Meine Freunde</button></div>';
    h += '<p>' + esc(f.von.name) + ' möchte mit dir befreundet sein. Dann könnt ihr euch gegenseitig zum Freundschaftsquiz einladen.</p>';
    h += fehlerHtml();
    h += '<div class="nextrow"><button class="go" type="button" data-fq="flAnnehmen"' + (fs.frBusy ? ' disabled' : '') + ' data-focus>' + ic('check') + (fs.frBusy ? 'Einen Moment …' : 'Annehmen') + '</button><button class="go ghost" type="button" data-fq="flNein">Nein danke</button></div>';
    h += '<p class="muted small">Nimm nur an, wenn du das Kind kennst.</p>';
    return h;
  }
  function fremdOeffnen(l) {
    fs.flFremd = null; fs.flFremdLink = l; zeige('fremd');
    api('', { pfad: BASE + '/freundesliste', method: 'POST', body: { aktion: 'link', link: l, ansehen: true } })
      .then(function (r) { fs.flFremd = r; redraw(); focusPrimary(); }, function (e) { fs.flFremd = { fehler: e.message }; redraw(); });
  }
  function fremdAnnehmen() {
    if (fs.frBusy || !fs.flFremd || !fs.flFremd.von) return;
    var name = fs.flFremd.von.name;
    fs.frBusy = 'link'; fs.err = ''; redraw();
    api('', { pfad: BASE + '/freundesliste', method: 'POST', body: { aktion: 'link', link: fs.flFremdLink } }).then(function (r) {
      fs.frBusy = ''; fs.fr = r; fs.kinder = null; badge();
      zeige('freunde'); fs.hinweis = 'Ihr seid jetzt Freunde! Du kannst ' + name + ' ins Freundschaftsquiz einladen.'; redraw(); sparkle(null, 40, true);
    }, function (e) { fs.frBusy = ''; fehler(e); });
  }
  function frAktion(akt, id) {
    if (fs.frBusy) return;
    var k = null; ['freunde', 'anfragen', 'gesendet', 'vorschlaege'].forEach(function (l) { (fs.fr[l] || []).forEach(function (x) { if (x.id === id) k = x; }); });
    fs.frBusy = akt + ':' + id; fs.err = ''; fs.hinweis = ''; redraw();
    api('', { pfad: BASE + '/freundesliste', method: 'POST', body: { aktion: akt, id: id } }).then(function (r) {
      fs.frBusy = ''; fs.frWeg = ''; fs.fr = r; fs.kinder = null; badge();
      var name = k ? k.name : 'Das Kind';
      var jetztFreund = r.freunde.some(function (x) { return x.id === id; });
      if (akt === 'annehmen' || (akt === 'anfragen' && jetztFreund)) { fs.hinweis = 'Ihr seid jetzt Freunde! Du kannst ' + name + ' ins Freundschaftsquiz einladen.'; sparkle(null, 40, true); }
      else if (akt === 'anfragen') fs.hinweis = 'Anfrage an ' + name + ' geschickt. Sobald sie angenommen wird, seid ihr Freunde.';
      else if (akt === 'entfernen') fs.hinweis = name + ' ist nicht mehr in deiner Freundesliste.';
      redraw();
    }, function (e) { fs.frBusy = ''; fehler(e); });
  }

  function resultHtml(qz) {
    var q = fs.quiz, N = qz.qs.length;
    var h = '<button class="back" type="button" data-quit>' + ic('arrow-left') + 'Zur Bestenliste</button>';
    h += '<h2>' + esc(qz.fq.titel) + '</h2><p class="score">' + qz.score + ' von ' + N + '</p>' + starsHtml(qz.score, N);
    h += '<p class="muted">' + ic('clock') + ' Zeit: ' + zeit(qz.ms || 0) + '</p>';
    if (qz.senden === 'laeuft') h += '<p class="muted">Ergebnis wird gespeichert …</p>';
    else if (qz.senden === 'fehler') h += '<div class="fb bad" role="alert"><b class="bad">' + esc(qz.fehler) + '</b><div class="nextrow"><button class="go" type="button" data-fq="nochmalSenden">' + ic('retry') + 'Nochmal senden</button></div></div>';
    else if (qz.uebung) h += '<div class="fb ok"><b class="ok">Übungsrunde</b><p>Das war eine Übung – in der Bestenliste zählt dein erster Versuch.</p></div>';
    else if (q && q.platz) h += '<div class="fb ok" role="status"><b class="ok">' + ic('trophy') + ' Platz ' + q.platz + ' von ' + q.mitspieler + '</b><p>' + (q.platz === 1 ? 'Du führst die Bestenliste an!' : 'Schau, wer vor dir liegt – und lade noch mehr Freunde ein.') + '</p>' + (q.gezaehlt ? '<p>Geschafft! +1 Quiz für deinen Rang.</p>' : '') + (qz.newRank ? '<p><b>Neuer Rang: ' + esc(qz.newRank.n) + '!</b></p>' : '') + '</div>';
    if (q && !qz.senden) h += '<h3>Bestenliste</h3>' + rangHtml(q);
    var falsch = qz.res.filter(function (x) { return !x.ok; });
    if (falsch.length) {
      h += '<h3>Das schauen wir uns noch einmal an</h3><ul class="review">' + falsch.map(function (x) {
        return '<li><b>' + esc(x.q) + '</b><small>Deine Antwort: ' + esc(x.shown) + '</small><small>Richtig: ' + esc(x.right) + (x.e ? ' · ' + esc(x.e) : '') + '</small></li>';
      }).join('') + '</ul>';
    }
    h += '<div class="nextrow"><button class="go" type="button" data-quit data-focus>' + ic('trophy') + 'Zur Bestenliste</button><button class="go ghost" type="button" data-fq="teilen">' + ic('share') + 'Freunde einladen</button></div>';
    return h;
  }

  /* ---------- Aktionen ---------- */
  function ladeListe() {
    api('').then(function (l) { fs.liste = l; badge(); redraw(); }, fehler);
  }
  function oeffne(code) {
    code = String(code || '').trim().toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(code)) { fs.err = 'Der Code hat 6 Zeichen, z. B. K7M2QX.'; redraw(); return; }
    fs.quiz = null; zeige('quiz');
    api('/' + code).then(function (q) { fs.quiz = q; redraw(); focusPrimary(); }, fehler);
  }
  function erstellen() {
    var b = fs.bau; if (fs.busy || !b.faecher) return;
    var fach = b.faecher.find(function (x) { return x.id === b.fach; }); if (!fach) return;
    var th = fach.themen.find(function (t) { return t.id === b.thema; });
    fs.busy = true; fs.err = ''; redraw();
    bau(b.stufe).then(function (w) {
      var fragen = w.fragen(b.fach, b.thema, b.n);
      return api('', { method: 'POST', body: { stufe: b.stufe, fach: b.fach, thema: b.thema, titel: fach.name + (th ? ' · ' + th.title : ''), fragen: fragen } });
    }).then(function (r) { fs.busy = false; fs.liste = null; oeffne(r.code); }, fehler);
  }
  function spielen() {
    var q = fs.quiz;
    state.quiz = { fq: q, rid: q.fach, tid: null, txt: '', qs: JSON.parse(JSON.stringify(q.fragen)), i: 0, score: 0, res: [], phase: 'ask', given: null, ok: null, sel: null, t0: Date.now(), uebung: !!q.gespielt };
    state.view = 'quiz'; render(); $('#panel').scrollIntoView({ block: 'start' });
  }
  function senden(qz) {
    qz.senden = 'laeuft'; redraw();
    api('/' + qz.fq.code + '/ergebnis', { method: 'POST', body: { richtig: qz.score, ms: qz.ms } }).then(function (q) {
      var vorher = rang().i;
      setRangStand(q.rangStand);
      if (rang().i > vorher) { qz.newRank = rang().r; sparkle(null, 90, true); }
      fs.quiz = q; fs.liste = null; qz.senden = null; redraw();
      if (q.platz === 1 && q.mitspieler > 1) sparkle(null, 90, true);
    }, function (e) { qz.senden = 'fehler'; qz.fehler = e.message; redraw(); });
  }
  function finish(qz) {
    qz.ms = Date.now() - qz.t0;
    if (qz.score >= passFor(qz.qs.length)) setTimeout(function () { sparkle(null, 46, true); }, 120);
    if (!qz.uebung) senden(qz);
  }
  function teilen() {
    var q = fs.quiz || (state.quiz && state.quiz.fq); if (!q) return;
    var url = link(q.code), text = PROFIL.name + ' fordert dich heraus: Freundschaftsquiz „' + q.titel + '“ auf der Lernlandkarte. Code: ' + q.code;
    if (navigator.share) { navigator.share({ title: 'Freundschaftsquiz', text: text, url: url }).catch(function () {}); return; }
    kopieren(text + ' ' + url);
  }
  function kopieren(t) {
    var q = fs.quiz || (state.quiz && state.quiz.fq);
    t = t || link(q.code);
    var fertig = function () { fs.hinweis = 'Kopiert! Jetzt in einer Nachricht an deine Freunde einfügen.'; redraw(); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(fertig, function () { fs.hinweis = t; redraw(); });
    else { fs.hinweis = t; redraw(); }
  }

  /* ---------- Ereignisse ---------- */
  $('#panel').addEventListener('click', function (e) {
    var t = e.target, el;
    if ((el = t.closest('[data-fqopen]'))) { oeffne(el.dataset.fqopen); return; }
    if ((el = t.closest('[data-fqstufe]'))) { fs.bau.stufe = Number(el.dataset.fqstufe); fs.bau.thema = ''; ladeFaecher(); return; }
    if ((el = t.closest('[data-fqfach]'))) { fs.bau.fach = el.dataset.fqfach; fs.bau.thema = ''; redraw(); return; }
    if ((el = t.closest('[data-fqkid]'))) { fs.wahl[el.dataset.fqkid] = !fs.wahl[el.dataset.fqkid]; redraw(); return; }
    if ((el = t.closest('[data-fqtab]'))) { fs.tab = el.dataset.fqtab; redraw(); var tb = document.querySelector('[data-fqtab=' + fs.tab + ']'); if (tb) tb.focus(); return; }
    if ((el = t.closest('[data-fqn]'))) { fs.bau.n = Number(el.dataset.fqn); redraw(); return; }
    if ((el = t.closest('[data-fraktion]'))) { frAktion(el.dataset.fraktion, el.dataset.frid); return; }
    if ((el = t.closest('[data-frweg]'))) { fs.frWeg = el.dataset.frweg; redraw(); var w = document.querySelector('[data-fraktion=entfernen]'); if (w) w.focus(); return; }
    if (!(el = t.closest('[data-fq]'))) return;
    var a = el.dataset.fq;
    if (a === 'karte') home();
    else if (a === 'liste') { zeige('liste'); ladeListe(); }
    else if (a === 'neu') { zeige('neu'); ladeFaecher(); }
    else if (a === 'code') oeffne($('#fqcode').value);
    else if (a === 'erstellen') erstellen();
    else if (a === 'spielen') spielen();
    else if (a === 'neuladen') { fs.err = ''; api('/' + fs.quiz.code).then(function (q) { fs.quiz = q; redraw(); }, fehler); }
    else if (a === 'teilen') teilen();
    else if (a === 'kopieren') kopieren();
    else if (a === 'nochmalSenden') senden(state.quiz);
    else if (a === 'waehlen') { fs.wahl = {}; fs.filter = ''; zeige('waehlen'); if (!fs.kinder) ladeKinder(); }
    else if (a === 'einladen') einladen();
    else if (a === 'quiz') { fs.mode = 'quiz'; fs.err = ''; render(); }
    else if (a === 'freunde') zeigeFreunde();
    else if (a === 'frWegNein') { fs.frWeg = ''; redraw(); }
    else if (a === 'flQr') { fs.flOffen = !fs.flOffen; if (fs.flOffen && !fs.flQr) flQrLaden(); redraw(); }
    else if (a === 'flTeilen') flTeilen(false);
    else if (a === 'flKopieren') flTeilen(true);
    else if (a === 'flNeu') { fs.flHinweis = ''; flHolen(true).then(function () { fs.flHinweis = 'Neuer Link ist fertig. Der alte Link gilt nicht mehr.'; if (fs.flOffen) flQrLaden(); else redraw(); }, fehler); }
    else if (a === 'flAnnehmen') fremdAnnehmen();
    else if (a === 'flNein') { fs.flFremd = null; zeigeFreunde(); }
  });
  $('#panel').addEventListener('change', function (e) { if (e.target.id === 'fqthema') { fs.bau.thema = e.target.value; } });
  $('#panel').addEventListener('input', function (e) {
    if (e.target.id !== 'fqsuche') return;
    fs.filter = e.target.value; var pos = e.target.selectionStart; redraw();
    var neu = document.getElementById('fqsuche'); if (neu) { neu.focus(); try { neu.setSelectionRange(pos, pos); } catch (x) {} }
  });
  function zeigeFreunde() { fs.frWeg = ''; fs.flHinweis = ''; zeige('freunde'); ladeFreunde(); }
  function ladeKinder() { api('', { pfad: BASE + '/kinder' }).then(function (l) { fs.kinder = l; redraw(); }, fehler); }
  $('#panel').addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'fqcode') { e.preventDefault(); oeffne(e.target.value); } });

  window.FQ = {
    homeBox: homeBox,
    einlBox: einlBox,
    html: function () { return fs.mode === 'neu' ? neuHtml() : fs.mode === 'quiz' ? quizHtml() : fs.mode === 'waehlen' ? waehlenHtml() : fs.mode === 'freunde' ? freundeHtml() : fs.mode === 'fremd' ? fremdHtml() : listeHtml(); },
    freunde: zeigeFreunde,
    anfragen: function () { return frAnfragen().length; },
    resultHtml: resultHtml,
    finish: finish,
    back: function () { state.quiz = null; if (fs.quiz) { fs.mode = 'quiz'; state.view = 'freund'; render(); } else zeige('liste'); },
    key: function () { return state.view === 'freund' ? fs.mode : ''; }
  };

  var top = document.getElementById('fqTop');
  if (top) { top.hidden = false; top.addEventListener('click', function () { zeige('liste'); ladeListe(); }); }

  /* Einladung aus dem Link (#q=CODE) – start.js hat sie gemerkt */
  var code = null;
  try { code = localStorage.getItem(EINL); localStorage.removeItem(EINL); } catch (e) {}
  var fl = null;
  try { fl = localStorage.getItem('lernkarte-freund'); localStorage.removeItem('lernkarte-freund'); } catch (e) {}
  window.LK_EINLADUNG = !!(fl || code);   // intro.js: Einführung nicht über die Einladung legen
  if (fl && !LERN_ZUGANG.admin) fremdOeffnen(fl);
  else if (code) oeffne(code); else if (state.view === 'home') drawPanel(false);
  // Einladungen anderer Kinder für die Startseite holen
  ladeEinladungen();
  ladeFreunde();

  /* ---------- Hinweis unten: gerade eingeladen worden ----------
     Erscheint, wenn die Einladung kommt, während die Lernlandkarte offen ist. Mitten im Quiz oder bei einem offenen
     Fenster wartet er, bis das Kind fertig ist. Nach 25 Sekunden geht er weg, die Einladung bleibt auf der Startseite. */
  var meld = null, meldWartet = null, meldUhr = 0, meldEnde = 0;
  function meldPasst() {
    if (document.visibilityState !== 'visible' || document.querySelector('dialog[open],.bwg,.ein')) return false;
    return !(state.view === 'quiz' && state.quiz && state.quiz.i < state.quiz.qs.length) && state.view !== 'weg';
  }
  function meldWeg() { if (meld) { meld.remove(); meld = null; } }
  function meldZeigen(q, mehr) {
    meldWeg();
    meld = document.createElement('div');
    meld.className = 'fqmeld';
    meld.innerHTML = '<span class="frav on">' + av(q.von.avatar, 44) + '</span><div role="status"><b></b><span></span></div>' +
      '<button class="fqmzu" type="button" aria-label="Hinweis schließen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<button class="go" type="button">' + ic('play') + 'Zum Quiz</button>';
    document.body.appendChild(meld);
    // Text erst nach dem Einfügen setzen, damit Vorlese-Programme ihn ansagen
    meld.querySelector('b').textContent = (q.eingeladenVon || q.von.name) + ' lädt dich ein!';
    meld.querySelector('[role=status] span').textContent = 'Freundschaftsquiz „' + q.titel + '“' + (mehr ? ' und ' + mehr + (mehr === 1 ? ' weitere Einladung' : ' weitere Einladungen') : '');
    meld.querySelector('.go').addEventListener('click', function () { meldWeg(); oeffne(q.code); });
    meld.querySelector('.fqmzu').addEventListener('click', meldWeg);
    meldEnde = Date.now() + 25e3;
  }
  function meldTakt() {
    if (meld && !meldPasst()) { meldWartet = meldWartet || meld.lk; meldWeg(); }
    if (meld && Date.now() > meldEnde && !meld.matches(matchMedia('(hover:hover)').matches ? ':hover,:focus-within' : ':focus-within')) meldWeg();
    if (meldWartet && meldPasst()) {
      // Inzwischen gespielt oder gerade offen? Dann nicht mehr melden (fs.quiz = zuletzt geöffnetes Quiz)
      var l = meldWartet.filter(function (q) {
        if (fs.quiz && fs.quiz.code === q.code && (fs.quiz.gespielt || (state.view === 'freund' && fs.mode === 'quiz'))) return false;
        return !(fs.liste || []).some(function (x) { return x.code === q.code && x.gespielt; });
      });
      meldWartet = null;
      if (l.length) { meldZeigen(l[0], l.length - 1); meld.lk = l; }
    }
    if (!meld && !meldWartet) { clearInterval(meldUhr); meldUhr = 0; }
  }
  function neueEinladungen(seit) {
    return api('').then(function (l) {
      fs.liste = l; badge();
      var neu = offeneEinladungen().filter(function (q) { return q.eingeladenAm && q.eingeladenAm > seit; });
      if (!tippt() && (state.view === 'home' || (state.view === 'freund' && fs.mode === 'liste'))) drawPanel(false);
      if (!neu.length) return;
      meldWartet = neu.concat((meldWartet || (meld && meld.lk) || []).filter(function (a) { return !neu.some(function (q) { return q.code === a.code; }); }));
      if (!meldUhr) meldUhr = setInterval(meldTakt, 1000);
      meldTakt();
    });
  }
  function tippt() { var a = document.activeElement; return !!a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName) && $('#panel').contains(a); }

  /* Online: melden, solange die Seite sichtbar ist (nicht in der Admin-Ansicht). Alle 30 Sekunden, wenn das Kind in den
     letzten 3 Minuten etwas getan hat, sonst alle 2 Minuten (spart Server-Aufrufe). Die Antwort sagt, welche Freunde
     gerade online sind und wann die letzte Quiz-Einladung kam. */
  if (!LERN_ZUGANG.admin) {
    var letzte = 0, aktiv = Date.now(), einl = null, laeuft = false;
    ['pointerdown', 'keydown', 'scroll'].forEach(function (n) { addEventListener(n, function () { aktiv = Date.now(); }, { passive: true, capture: true }); });
    var melden = function () {
      var jetzt = Date.now();
      if (laeuft || document.visibilityState !== 'visible' || jetzt - letzte < (jetzt - aktiv < 180e3 ? 29e3 : 119e3)) return;
      letzte = jetzt; laeuft = true;
      api('', { pfad: BASE + '/online', method: 'POST' }).then(function (r) {
        var ids = r.freundeOnline || [], neu = false;
        [fs.fr && fs.fr.freunde, fs.kinder].forEach(function (l) { (l || []).forEach(function (k) { var o = ids.indexOf(k.id) >= 0; if (k.online !== o) { k.online = o; neu = true; } }); });
        if (neu && !tippt() && state.view === 'freund' && (fs.mode === 'freunde' || fs.mode === 'waehlen')) redraw();
        var e = r.einladung || '', seit = einl;
        if (seit === null || e <= seit) { einl = einl || e; return; }   // erste Antwort: ältere Einladungen stehen schon auf der Startseite
        return neueEinladungen(seit).then(function () { einl = e; });   // klappt das Laden nicht, beim nächsten Mal nochmal
      }).then(function () { laeuft = false; }, function () { laeuft = false; });
    };
    melden();
    setInterval(melden, 10e3);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') aktiv = Date.now(); melden(); });
  }
})();
