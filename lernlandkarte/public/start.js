/* Lernlandkarte – Start: Wer lernt hier? Dann die Inhalte der passenden Schulstufe laden.
   Zugang für Kinder:  /#t=<persönlicher Schlüssel>   (der Schlüssel bleibt im Gerät gespeichert)
   Zugang für Admin:   /?p=<profil-id>   (Admin-Passwort aus /admin/, sessionStorage "lkpw")
   Kurse für Admin:    /admin/kurs/<id>/ (dieselbe Seite, siehe netlify.toml und stufen/<id>/kurs.js)
   Kurse für Erwachsene: /kurs/<id>/     (Anmeldung im Familien-Konto, Auswahl auf /erwachsene/, siehe stufen/kurse.js) */
(function () {
  'use strict';
  var TOKEN_LS = 'lernkarte-schluessel', PROFIL_LS = 'lernkarte-profil', ALLE_LS = 'lernkarte-profile';

  /* ---------- Sternenhimmel ---------- */
  (function sky() {
    var el = document.getElementById('sky'), n = Math.min(110, Math.round(innerWidth * innerHeight / 9000)), s = '';
    for (var i = 0; i < n; i++) {
      var size = (Math.random() < 0.85 ? 1 + Math.random() * 1.6 : 2.4 + Math.random() * 1.4).toFixed(1);
      s += '<i' + (Math.random() < 0.12 ? ' class="g"' : '') + ' style="left:' + (Math.random() * 100).toFixed(2) + '%;top:' + (Math.random() * 100).toFixed(2) +
        '%;--s:' + size + 'px;--d:' + (2 + Math.random() * 4).toFixed(1) + 's;--dl:-' + (Math.random() * 6).toFixed(1) + 's"></i>';
    }
    el.innerHTML = s + '<b></b>';
  })();

  /* ---------- Hell / Dunkel ---------- */
  (function thema() {
    var btn = document.getElementById('themeBtn');
    function setze(t) {
      document.documentElement.dataset.theme = t;
      if (window.LK_THEMEN) LK_THEMEN.leiste();   // Farbe der Browser-Leiste
      btn.setAttribute('aria-label', t === 'light' ? 'Dunkles Nacht-Schema einschalten' : 'Helles Tag-Schema einschalten');
    }
    setze(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
    btn.addEventListener('click', function () {
      var t = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      setze(t); ls('lernkarte-thema', t);
      if (typeof window.drawMap === 'function') window.drawMap();
    });
  })();

  function hashParams() {
    var out = {};
    (location.hash || '').replace(/^#/, '').split('&').forEach(function (kv) {
      var i = kv.indexOf('='); if (i > 0) out[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); else if (kv) out.r = kv;
    });
    return out;
  }
  function ls(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {}
    return null;
  }
  /* Profile, die auf diesem Gerät schon offen waren, je Schlüssel (für den Start ohne Internet, auch bei Geschwistern) */
  function gemerkt(tok) { try { return (JSON.parse(ls(ALLE_LS) || '{}') || {})[tok] || null; } catch (e) { return null; } }
  function merke(tok, profil) {
    var alle = {}; try { alle = JSON.parse(ls(ALLE_LS) || '{}') || {}; } catch (e) {}
    delete alle[tok]; if (profil) alle[tok] = profil;
    Object.keys(alle).slice(0, -12).forEach(function (k) { delete alle[k]; });
    ls(ALLE_LS, JSON.stringify(alle));
  }
  window.LK_MERKE = function (profil) { merke(ls(TOKEN_LS), profil); };   // nach Änderungen in „Mein Profil“
  function gate(title, text, mitAnfrage) {
    // Wird auf dieser Seite der eigene Link in die Adresszeile eingefügt, ändert sich nur der Teil nach #: dann neu laden
    window.addEventListener('hashchange', function () { location.reload(); });
    document.getElementById('loading').hidden = true;
    document.getElementById('gate').hidden = false;
    document.getElementById('gateT').textContent = title;
    document.getElementById('gateP').textContent = text;
    if (mitAnfrage) anfrageZeigen();
  }
  /* „Noch keine Lernlandkarte?“ – Hinweis auf die Eltern-Seite /eltern/ */
  function anfrageZeigen() {
    var f = document.getElementById('anfrage');
    if (!f || !f.hidden) return;
    f.hidden = false;
  }
  /* Freundes-Link oder Quiz-Einladung ohne eigene Karte auf diesem Gerät: Schritt für Schritt zeigen, wie es weitergeht.
     Die Einladung ist im Gerät gemerkt und erscheint von selbst, sobald hier eine Karte geöffnet wird. */
  function gateSchritte(title, text, ziel) {
    gate(title, text);
    document.getElementById('gateZiel').textContent = ziel;
    document.getElementById('gateSchritte').hidden = false;
  }
  function loadScripts(list, done) {
    var i = 0;
    (function next() {
      if (i >= list.length) return done();
      var s = document.createElement('script');
      s.src = '/' + list[i++]; s.async = false;
      s.onload = next;
      s.onerror = function () { gate('Das hat nicht geklappt', 'Ein Teil der Lernlandkarte konnte nicht geladen werden. Bitte die Seite neu laden.'); };
      document.body.appendChild(s);
    })();
  }

  function start(profil, zugang) {
    var st = window.LERN_STUFEN[profil.stufe];
    if (!st || !st.bereit) return gate('Noch nicht fertig', 'Für die ' + (st ? st.titel : 'gewählte Schulstufe') + ' gibt es noch keine Inhalte.');
    window.LERN_PROFIL = profil;
    window.LERN_STUFE = st;
    window.LERN_ZUGANG = zugang;
    var files = st.kurs ? ['kit/lernkit.js'].concat(st.dateien.map(function (f) { return 'stufen/' + st.nr + '/' + f; }), ['app.js', 'lernweg.js', 'lernweg-text.js'], st.bausteine, zugang ? ['abgleich.js', 'sync.js'] : []) :
      ['kit/lernkit.js', 'kit/lerngrafik.js', 'kit/chemie.js', 'kit/bilder.js', 'kit/kunst.js'].concat(st.dateien.map(function (f) { return 'stufen/' + st.nr + '/' + f; }), ['stufen/lerntricks.js', 'unterstuetzen.js', 'tagesaufgabe.js', 'app.js', 'lernweg.js', 'lernweg-mathe.js', 'lernweg-text.js', 'sprechen.js'].concat(st.bausteine || [], ['abgleich.js', 'sync.js', 'freunde.js', 'bewegung.js', 'profil.js', 'intro.js']));
    document.getElementById('loading').hidden = true;
    document.getElementById('app').hidden = false;
    loadScripts(files, function () {});
  }

  var q = new URLSearchParams(location.search), hp = hashParams();
  var pid = q.get('p'), pw = '';
  try { pw = sessionStorage.getItem('lkpw') || ''; } catch (e) {}

  /* ---------- Kurse für Erwachsene mit Familien-Konto; Fortschritt am Server (k/<id>.<kurs>.json) ----------
     LK_KURS sagt den Kursen (stufen/<id>/kurs.js), wohin „Zurück“ führt und wo der Fortschritt liegt. */
  var ekurs = (location.pathname.match(/^\/kurs\/([\w-]+)\/?$/) || [])[1];
  if (ekurs) {
    var sitz = ls('lernkarte-eltern'), wer = ls('lernkarte-erwachsen');
    if (!sitz || !wer) return location.replace('/erwachsene/');
    loadScripts(['stufen/kurse.js'], function () {
      if (!LK_KURSE.offen(ekurs)) return location.replace('/erwachsene/');
      var kopf = { 'x-eltern-token': sitz };
      fetch('/api/lernen/eltern/ich', { headers: kopf }).then(function (r) {
        if (r.status === 401) return location.replace('/erwachsene/');
        if (!r.ok) throw r.status;
        return r.json().then(function (d) {
          var e = d.erwachsene.filter(function (x) { return x.id === wer; })[0];
          if (!e) return location.replace('/erwachsene/');
          window.LK_KURS = { bereich: 'Kurs für Erwachsene', zurueck: '/erwachsene/', zurueckText: 'Zurück zu den Kursen', speicher: 'Dein Fortschritt wird in deinem Konto gespeichert.' };
          loadScripts(['stufen/' + ekurs + '/kurs.js'], function () {
            start({ id: e.id, name: e.name, stufe: ekurs, avatar: { figur: 'eule', farbe: 'violett' } }, { admin: false, url: '/api/lernen/eltern/erwachsene/' + e.id + '/kurs/' + ekurs, headers: kopf });
          });
        });
      }).catch(function () { gate('Keine Verbindung', 'Der Kurs braucht zum Öffnen Internet. Bitte später noch einmal versuchen.'); });
    });
    return;
  }

  /* ---------- Kurse für Erwachsene, nur mit Admin-Passwort; Fortschritt bleibt im Gerät ----------
     Neuer Kurs: Ordner stufen/<id>/ mit kurs.js (setzt LERN_STUFEN[<id>] mit nr: <id>, kurs: true), id hier eintragen, Karte in admin/index.html */
  var KURSE = ['claude', 'englisch-b2', 'physiologie'], kurs = (location.pathname.match(/^\/admin\/kurs\/([\w-]+)\/?$/) || [])[1];
  if (kurs) {
    if (KURSE.indexOf(kurs) < 0) return gate('Kurs nicht gefunden', 'Diesen Kurs gibt es nicht. Bitte im Admin-Bereich auswählen.');
    if (!pw) return location.replace('/admin/?weiter=' + kurs);
    fetch('/api/lernen/status', { headers: { 'x-admin-password': pw } }).then(function (r) {
      if (r.status === 401) return location.replace('/admin/?weiter=' + kurs);
      if (!r.ok) throw r.status;
      window.LK_KURS = { bereich: 'Nur im Admin-Bereich', zurueck: '/admin/', zurueckText: 'Zurück zum Admin-Bereich', speicher: 'Dein Fortschritt bleibt nur auf <b>diesem Gerät</b>.' };
      loadScripts(['stufen/' + kurs + '/kurs.js'], function () { start({ id: 'admin-kurs', name: 'Admin', stufe: kurs, avatar: { figur: 'eule', farbe: 'violett' } }, null); });
    }).catch(function () { gate('Keine Verbindung', 'Der Kurs braucht zum Öffnen Internet. Bitte später noch einmal versuchen.'); });
    return;
  }

  /* ---------- Admin schaut sich ein Profil an ---------- */
  if (pid) {
    if (!pw) return gate('Bitte anmelden', 'Diese Ansicht ist für den Admin-Bereich. Bitte zuerst im Admin anmelden.');
    fetch('/api/lernen/profile/' + encodeURIComponent(pid), { headers: { 'x-admin-password': pw } })
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(function (p) {
        start(p, { admin: true, url: '/api/lernen/profile/' + encodeURIComponent(p.id) + '/fortschritt', headers: { 'x-admin-password': pw } });
      })
      .catch(function (s) { gate('Profil nicht gefunden', s === 401 ? 'Bitte im Admin neu anmelden.' : 'Dieses Profil gibt es nicht (mehr).'); });
    return;
  }

  /* ---------- Kind mit persönlichem Link ---------- */
  // Einladung zu einem Freundschaftsquiz (#q=CODE): merken, freunde.js öffnet sie nach dem Laden
  if (hp.q && /^[A-Za-z0-9]{6}$/.test(hp.q)) ls('lernkarte-einladung', hp.q.toUpperCase());
  // Freundes-Link eines anderen Kindes (#f=…): merken, freunde.js fragt nach dem Laden „Freunde werden?“
  if (hp.f && /^[A-Za-z0-9_-]{16,40}$/.test(hp.f)) ls('lernkarte-freund', hp.f);
  var tok = hp.t || ls(TOKEN_LS) || '';
  if (!tok && hp.f) return gateSchritte('Ein Kind möchte mit dir befreundet sein!', 'Zum Annehmen brauchst du deine eigene Lernlandkarte. So geht es weiter:', 'Die Anfrage erscheint von selbst. Tippe auf „Annehmen“.');
  if (!tok && hp.q) return gateSchritte('Du wurdest eingeladen!', 'Jemand fordert dich zu einem Freundschaftsquiz heraus (Code ' + hp.q.toUpperCase() + '). Zum Mitspielen brauchst du deine eigene Lernlandkarte. So geht es weiter:', 'Das Quiz erscheint von selbst. Tippe auf „Jetzt spielen“.');
  // Die Startseite zeigt immer die Vorstellung mit Anmeldung. Direkt zur Karte geht es nur
  // mit persönlichem Link (#t=…), Einladung (#q=…), ?app=1 oder als App vom Home-Bildschirm.
  var alsApp = false;
  try { alsApp = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) {}
  // Ohne Internet gibt es die Vorstellung nicht, dann direkt zur Karte.
  if (!hp.t && !hp.q && !hp.f && !q.get('app') && !alsApp && !(tok && navigator.onLine === false)) { try { location.replace('/vorstellen/'); return; } catch (e) {} }
  if (!tok) { try { location.replace('/vorstellen/'); return; } catch (e) {} }
  if (!tok) return gate('Willkommen bei der Lernlandkarte', 'Öffne deinen persönlichen Link oder scanne deinen QR-Code, dann geht es los.', true);
  var zugang = { admin: false, url: '/api/lernen/me/fortschritt', headers: { 'x-lern-token': tok } };
  // Letzter bekannter Stand dieses Kindes (die zweite Hälfte: Geräte, die noch nichts unter ALLE_LS haben)
  var bekannt = gemerkt(tok);
  if (!bekannt && tok === ls(TOKEN_LS)) { try { bekannt = JSON.parse(ls(PROFIL_LS) || 'null'); } catch (e) {} }
  // Bei sehr schlechtem Netz nicht ewig warten
  var abbruch = window.AbortController ? new AbortController() : null;
  var wecker = setTimeout(function () { if (abbruch) abbruch.abort(); }, bekannt ? 5000 : 25000);
  fetch('/api/lernen/me', { headers: { 'x-lern-token': tok }, signal: abbruch ? abbruch.signal : undefined })
    .then(function (r) {
      if (r.status === 401 || r.status === 403) return r.json().then(function (j) { throw { code: r.status, msg: j.error }; });
      if (!r.ok) throw { offline: true };
      return r.json();
    })
    .then(function (j) {
      clearTimeout(wecker);
      ls(TOKEN_LS, tok); ls(PROFIL_LS, JSON.stringify(j.profil)); merke(tok, j.profil);
      // Schlüssel in der Adresse lassen: so funktioniert auch „Zum Home-Bildschirm“.
      if (!hp.t) { try { history.replaceState(null, '', location.pathname + '#t=' + encodeURIComponent(tok)); } catch (e) {} }
      start(j.profil, zugang);
    })
    .catch(function (e) {
      clearTimeout(wecker);
      if (e && (e.code === 401 || e.code === 403)) {   // ein Abbruch hat auch einen code (20)
        if (e.code === 401) { merke(tok, null); if (tok === ls(TOKEN_LS)) { ls(TOKEN_LS, null); ls(PROFIL_LS, null); } }
        return gate(e.code === 403 ? 'Link gesperrt' : 'Link ungültig', (e.msg || '') + ' Bitte frag nach einem neuen Link.');
      }
      // Offline: mit dem zuletzt bekannten Profil weitermachen, Fortschritt bleibt im Gerät
      if (bekannt) { ls(TOKEN_LS, tok); ls(PROFIL_LS, JSON.stringify(bekannt)); start(bekannt, zugang); }
      else gate('Keine Verbindung', 'Die Lernlandkarte braucht beim ersten Öffnen Internet. Bitte später noch einmal versuchen.');
    });
})();
