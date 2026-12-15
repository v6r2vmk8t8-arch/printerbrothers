/* Lernlandkarte – Start: Wer lernt hier? Dann die Inhalte der passenden Schulstufe laden.
   Zugang für Kinder:  /#t=<persönlicher Schlüssel>   (der Schlüssel bleibt im Gerät gespeichert)
   Zugang für Admin:   /?p=<profil-id>   (Admin-Passwort aus /admin/, sessionStorage "lkpw") */
(function () {
  'use strict';
  var TOKEN_LS = 'lernkarte-schluessel', PROFIL_LS = 'lernkarte-profil';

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
    var btn = document.getElementById('themeBtn'), meta = document.querySelector('meta[name=theme-color]');
    function setze(t) {
      document.documentElement.dataset.theme = t;
      if (meta) meta.content = t === 'light' ? '#F6F0E1' : '#0B0A22';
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
  function gate(title, text, mitAnfrage) {
    document.getElementById('loading').hidden = true;
    document.getElementById('gate').hidden = false;
    document.getElementById('gateT').textContent = title;
    document.getElementById('gateP').textContent = text;
    if (mitAnfrage) anfrageZeigen();
  }
  /* „Noch keine Lernlandkarte?“ – Anfrage über Netlify Forms (Benachrichtigung per E-Mail in Netlify einstellen) */
  function anfrageZeigen() {
    var f = document.getElementById('anfrage'), msg = document.getElementById('anfrageMsg');
    if (!f || !f.hidden) return;
    f.hidden = false;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var fehl = function (t, el) { msg.className = 'msg err'; msg.textContent = t; if (el) el.focus(); };
      var vn = f.vorname.value.trim(), kt = f.kontakt.value.trim();
      if (!vn) return fehl('Bitte den Vornamen eintragen.', f.vorname);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kt) && (kt.replace(/\D/g, '').length < 6 || /[^\d\s+()\/-]/.test(kt)))
        return fehl('Bitte eine E-Mail-Adresse oder Telefonnummer eintragen.', f.kontakt);
      if (!f.einverstanden.checked) return fehl('Bitte das Einverständnis ankreuzen.', f.einverstanden);
      var btn = f.querySelector('.send'); btn.disabled = true; msg.className = 'msg'; msg.textContent = 'Wird geschickt …';
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(f)).toString() })
        .then(function (r) {
          if (!r.ok) throw r.status;
          var d = document.createElement('div'); d.className = 'anfrage-danke'; d.setAttribute('role', 'status');
          d.innerHTML = '<h3>Danke, die Anfrage ist da!</h3><p></p>';
          d.querySelector('p').textContent = 'Wir legen die Lernlandkarte für ' + vn + ' an und melden uns mit dem persönlichen Link. Das kann ein, zwei Tage dauern.';
          f.replaceWith(d);
        })
        .catch(function () { btn.disabled = false; fehl('Das hat nicht geklappt. Bitte später noch einmal versuchen.'); });
    });
  }
  function loadScripts(list, done) {
    var i = 0;
    (function next() {
      if (i >= list.length) return done();
      var s = document.createElement('script');
      s.src = list[i++]; s.async = false;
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
    var files = ['kit/lernkit.js', 'kit/lerngrafik.js'].concat(st.dateien.map(function (f) { return 'stufen/' + st.nr + '/' + f; }), ['unterstuetzen.js', 'app.js', 'sync.js', 'freunde.js', 'profil.js', 'intro.js']);
    document.getElementById('loading').hidden = true;
    document.getElementById('app').hidden = false;
    loadScripts(files, function () {});
  }

  var q = new URLSearchParams(location.search), hp = hashParams();
  var pid = q.get('p'), pw = '';
  try { pw = sessionStorage.getItem('lkpw') || ''; } catch (e) {}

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
  var tok = hp.t || ls(TOKEN_LS) || '';
  if (!tok && hp.q) return gate('Du wurdest eingeladen!', 'Jemand fordert dich zu einem Freundschaftsquiz heraus. Öffne zuerst deine eigene Lernlandkarte (deinen persönlichen Link oder QR-Code), dann geht es direkt mit dem Quiz los. Der Code ist ' + hp.q.toUpperCase() + '.', true);
  if (!tok) return gate('Willkommen bei der Lernlandkarte', 'Öffne deinen persönlichen Link oder scanne deinen QR-Code, dann geht es los.', true);
  var zugang = { admin: false, url: '/api/lernen/me/fortschritt', headers: { 'x-lern-token': tok } };
  fetch('/api/lernen/me', { headers: { 'x-lern-token': tok } })
    .then(function (r) {
      if (r.status === 401 || r.status === 403) return r.json().then(function (j) { throw { code: r.status, msg: j.error }; });
      if (!r.ok) throw { offline: true };
      return r.json();
    })
    .then(function (j) {
      ls(TOKEN_LS, tok); ls(PROFIL_LS, JSON.stringify(j.profil));
      // Schlüssel in der Adresse lassen: so funktioniert auch „Zum Home-Bildschirm“.
      if (!hp.t) { try { history.replaceState(null, '', location.pathname + '#t=' + encodeURIComponent(tok)); } catch (e) {} }
      start(j.profil, zugang);
    })
    .catch(function (e) {
      if (e && e.code) {
        if (e.code === 401) { ls(TOKEN_LS, null); ls(PROFIL_LS, null); }
        return gate(e.code === 403 ? 'Link gesperrt' : 'Link ungültig', (e.msg || '') + ' Bitte frag nach einem neuen Link.');
      }
      // Offline: mit dem zuletzt bekannten Profil weitermachen, Fortschritt bleibt im Gerät
      var cached = null; try { cached = JSON.parse(ls(PROFIL_LS) || 'null'); } catch (x) {}
      if (cached) start(cached, zugang);
      else gate('Keine Verbindung', 'Die Lernlandkarte braucht beim ersten Öffnen Internet. Bitte später noch einmal versuchen.');
    });
})();
