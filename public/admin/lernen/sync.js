/* Printer Brothers – Lernlandkarte: Fortschritt auf dem Server speichern
   Wird nach dem Hauptskript der Lernlandkarte geladen (nutzt dessen done, LS, render).
   Anmeldung: Admin-Passwort aus der Admin-Seite (gleicher Tab, sessionStorage "pbpw").
   Ohne Verbindung bleibt der Fortschritt im Gerät und wird beim nächsten Öffnen nachgeschickt. */
(function () {
  'use strict';
  var kind = document.currentScript && document.currentScript.dataset.kind;
  if (!kind) return;
  var URL_ = '/api/lernen/' + kind;
  var DIRTY = LS + ':unsynced';
  var pw = '';
  try { pw = sessionStorage.getItem('pbpw') || ''; } catch (e) {}

  /* ---------- Statusanzeige ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.pb-sync{position:fixed;left:12px;bottom:12px;z-index:50;display:flex;gap:8px;align-items:center;' +
    'font:600 13px/1.2 system-ui,sans-serif;background:var(--surface,#fff);color:var(--ink,#222);' +
    'border:1px solid var(--line,#ccc);border-radius:999px;padding:6px 8px 6px 6px;box-shadow:0 2px 10px rgba(0,0,0,.12)}' +
    '.pb-sync a{color:inherit;text-decoration:none;border:1px solid var(--line,#ccc);border-radius:999px;padding:4px 10px}' +
    '.pb-sync a:hover{background:rgba(0,0,0,.05)}' +
    '.pb-sync .st{display:flex;align-items:center;gap:6px;color:var(--muted,#666)}' +
    '.pb-sync .st i{width:8px;height:8px;border-radius:50%;background:#9aa3ad}' +
    '.pb-sync[data-s=ok] .st i{background:#2e9e5b}.pb-sync[data-s=busy] .st i{background:#e0a400}' +
    '.pb-sync[data-s=err] .st i,.pb-sync[data-s=off] .st i{background:#d4533b}' +
    '@media print{.pb-sync{display:none}}';
  document.head.appendChild(css);
  var bar = document.createElement('div');
  bar.className = 'pb-sync';
  bar.innerHTML = '<a href="/admin/#lernen">← Admin</a><span class="st" role="status" aria-live="polite"><i></i><span></span></span>';
  document.body.appendChild(bar);
  function status(s, text, link) {
    bar.dataset.s = s;
    bar.querySelector('.st span').textContent = text;
    if (link) bar.querySelector('a').textContent = link;
  }

  function setDirty(v) { try { v ? localStorage.setItem(DIRTY, '1') : localStorage.removeItem(DIRTY); } catch (e) {} }
  function isDirty() { try { return !!localStorage.getItem(DIRTY); } catch (e) { return false; } }
  function req(method, body, keepalive) {
    return fetch(URL_, {
      method: method, keepalive: !!keepalive,
      headers: { 'x-admin-password': pw, 'content-type': 'application/json' },
      body: body
    }).then(function (r) {
      if (r.status === 401) { pw = ''; throw { auth: true }; }
      if (!r.ok) throw new Error('Fehler ' + r.status);
      return r.json();
    });
  }
  function fail(ex) {
    if (ex && ex.auth) status('off', 'Bitte neu anmelden – Fortschritt nur auf diesem Gerät', '← Anmelden');
    else status('err', 'Offline – wird später gespeichert');
  }

  /* ---------- Speichern (nach jeder Änderung, kurz gebündelt) ---------- */
  var timer = null;
  function pushNow(keepalive) {
    clearTimeout(timer); timer = null;
    if (!pw) return;
    status('busy', 'Speichert …');
    req('PUT', JSON.stringify(done), keepalive)
      .then(function () { setDirty(false); status('ok', 'Gespeichert'); })
      .catch(fail);
  }
  window.pbLernSync = {
    push: function () {
      setDirty(true);
      if (!pw) return;
      clearTimeout(timer);
      timer = setTimeout(pushNow, 700);
    }
  };
  addEventListener('pagehide', function () { if (timer) pushNow(true); });

  /* ---------- Laden ---------- */
  var av = document.getElementById('pbAvatar');
  if (av && pw) fetch('/api/lernen/avatar/' + kind, { headers: { 'x-admin-password': pw } })
    .then(function (r) { return r.ok ? r.blob() : null; })
    .then(function (bl) { if (bl) { av.src = URL.createObjectURL(bl); av.hidden = false; } }).catch(function () {});
  if (!pw) { status('off', 'Nicht angemeldet – Fortschritt nur auf diesem Gerät', '← Anmelden'); return; }
  status('busy', 'Lädt …');
  if (isDirty()) { pushNow(); return; }   // Änderungen von unterwegs zuerst hochladen
  req('GET').then(function (res) {
    if (isDirty()) return pushNow();       // inzwischen schon etwas geändert
    if (res.data === null) {
      if (Object.keys(done).length) return pushNow();   // bisheriger Fortschritt aus dem Browser
      return status('ok', 'Gespeichert');
    }
    done = res.data;
    try { localStorage.setItem(LS, JSON.stringify(done)); } catch (e) {}
    if (state.view === 'quiz') { drawMap(); updateTop(); } else render();
    status('ok', 'Gespeichert');
  }).catch(fail);
})();
