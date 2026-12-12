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
    'font:600 13px/1.2 var(--body,system-ui),sans-serif;background:var(--surface,#fff);color:var(--ink,#222);' +
    'border:1px solid var(--line,#ccc);border-radius:999px;padding:6px 8px 6px 6px;box-shadow:0 2px 10px rgba(0,0,0,.12)}' +
    '.pb-sync a{display:inline-flex;align-items:center;gap:5px;color:inherit;text-decoration:none;border:1px solid var(--line,#ccc);border-radius:999px;padding:4px 10px 4px 8px}' +
    '.pb-sync .ic{width:16px;height:16px}' +
    '.pb-sync a:hover{background:rgba(0,0,0,.05)}' +
    '.pb-sync .st{display:flex;align-items:center;gap:6px;color:var(--muted,#666)}' +
    '.pb-sync .st .ic{width:18px;height:18px}' +
    '.pb-sync[data-s=ok] .st .ic{color:var(--ok,#2e9e5b)}.pb-sync[data-s=busy] .st .ic{color:var(--accent,#0b6e7f)}' +
    '.pb-sync[data-s=err] .st .ic,.pb-sync[data-s=off] .st .ic{color:var(--bad,#d4533b)}' +
    '.pb-sync .sti{display:flex}' +
    '@media (max-width:640px){body{padding-bottom:84px!important}.pb-sync{left:10px;bottom:10px;padding:5px 10px 5px 5px}.pb-sync .st>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}' +
    '@media print{.pb-sync{display:none}}';
  document.head.appendChild(css);
  var bar = document.createElement('div');
  bar.className = 'pb-sync';
  var I = window.ic || function () { return ''; };
  var STI = { ok: 'cloud-check', busy: 'cloud-sync', err: 'cloud-off', off: 'cloud-off' };
  bar.innerHTML = '<a href="/admin/#lernen">' + I('arrow-left') + 'Admin</a><span class="st" role="status" aria-live="polite"><b class="sti"></b><span></span></span>';
  document.body.appendChild(bar);
  function status(s, text, link) {
    bar.dataset.s = s;
    bar.querySelector('.st span').textContent = text;
    bar.querySelector('.sti').innerHTML = I(STI[s]);
    if (link) bar.querySelector('a').innerHTML = I('login') + link;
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
    if (ex && ex.auth) status('off', 'Bitte neu anmelden – Fortschritt nur auf diesem Gerät', 'Anmelden');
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
  if (!pw) { status('off', 'Nicht angemeldet – Fortschritt nur auf diesem Gerät', 'Anmelden'); return; }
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
