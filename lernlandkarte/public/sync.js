/* Lernlandkarte – Fortschritt auf dem Server speichern.
   Wird nach app.js geladen (nutzt done, LS, state, render). Zugang kommt aus start.js (LERN_ZUGANG):
   persönlicher Schlüssel des Kindes oder Admin-Passwort.
   Ohne Verbindung bleibt der Fortschritt im Gerät und wird beim nächsten Öffnen nachgeschickt. */
(function () {
  'use strict';
  var Z = window.LERN_ZUGANG;
  if (!Z) return;
  var DIRTY = LS + ':unsynced';

  /* ---------- Statusanzeige ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.pb-sync{position:fixed;left:12px;bottom:12px;z-index:50;display:flex;gap:8px;align-items:center;' +
    'font:600 13px/1.2 var(--body,system-ui),sans-serif;background:color-mix(in oklab,var(--surface,#16153A) 92%,transparent);color:var(--ink,#fff);backdrop-filter:blur(6px);' +
    'border:1px solid var(--line,#444);border-radius:999px;padding:6px 12px 6px 8px;box-shadow:0 4px 20px rgba(0,0,0,.35)}' +
    '.pb-sync a{display:inline-flex;align-items:center;gap:5px;color:inherit;text-decoration:none;border:1px solid var(--line,#444);border-radius:999px;padding:4px 10px 4px 8px}' +
    '.pb-sync .ic{width:16px;height:16px}' +
    '.pb-sync a:hover{background:rgb(var(--hi,255 255 255) / .06)}' +
    '.pb-sync .st{display:flex;align-items:center;gap:6px;color:var(--muted,#aaa)}' +
    '.pb-sync .st .ic{width:18px;height:18px}' +
    '.pb-sync[data-s=ok] .st .ic{color:var(--ok)}.pb-sync[data-s=busy] .st .ic{color:var(--gold,#F6C744)}' +
    '.pb-sync[data-s=err] .st .ic,.pb-sync[data-s=off] .st .ic{color:var(--bad)}' +
    '.pb-sync .sti{display:flex}' +
    '@media (max-width:640px){body{padding-bottom:84px!important}.pb-sync{left:10px;bottom:10px;padding:5px 10px 5px 5px}.pb-sync .st>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}' +
    '@media print{.pb-sync{display:none}}';
  document.head.appendChild(css);
  var bar = document.createElement('div');
  bar.className = 'pb-sync';
  var I = window.ic || function () { return ''; };
  var STI = { ok: 'cloud-check', busy: 'cloud-sync', err: 'cloud-off', off: 'cloud-off' };
  bar.innerHTML = (Z.admin ? '<a href="/admin/">' + I('arrow-left') + 'Admin</a>' : '') +
    '<span class="st" role="status" aria-live="polite"><b class="sti"></b><span></span></span>';
  document.body.appendChild(bar);
  function status(s, text) {
    bar.dataset.s = s;
    bar.querySelector('.st span').textContent = text;
    bar.querySelector('.sti').innerHTML = I(STI[s]);
  }

  function setDirty(v) { try { v ? localStorage.setItem(DIRTY, '1') : localStorage.removeItem(DIRTY); } catch (e) {} }
  function isDirty() { try { return !!localStorage.getItem(DIRTY); } catch (e) { return false; } }
  var blocked = false;
  function req(method, body, keepalive) {
    var h = { 'content-type': 'application/json' };
    for (var k in Z.headers) h[k] = Z.headers[k];
    h['x-lern-stufe'] = String(window.LERN_STUFE.nr);
    if (method === 'PUT') { try { h['x-lern-rang'] = rang().r.id; } catch (e) {} }   // Rang für die Einladeliste der anderen Kinder
    return fetch(Z.url, { method: method, keepalive: !!keepalive, headers: h, body: body }).then(function (r) {
      if (r.status === 401 || r.status === 403) { blocked = true; throw { auth: r.status }; }
      if (r.status === 409) { blocked = true; throw { stufe: true }; }
      if (!r.ok) throw new Error('Fehler ' + r.status);
      return r.json();
    });
  }
  function fail(ex) {
    if (ex && ex.stufe) status('off', 'Schulstufe wurde geändert – bitte Seite neu laden');
    else if (ex && ex.auth) status('off', Z.admin ? 'Bitte im Admin neu anmelden – Fortschritt nur auf diesem Gerät' : 'Link nicht mehr gültig – Fortschritt nur auf diesem Gerät');
    else status('err', 'Offline – wird später gespeichert');
  }

  /* ---------- Speichern (nach jeder Änderung, kurz gebündelt) ---------- */
  var timer = null;
  function pushNow(keepalive) {
    clearTimeout(timer); timer = null;
    if (blocked) return;
    status('busy', 'Speichert …');
    req('PUT', JSON.stringify(done), keepalive)
      .then(function () { setDirty(false); status('ok', 'Gespeichert'); })
      .catch(fail);
  }
  window.pbLernSync = {
    push: function () {
      setDirty(true);
      if (blocked) return;
      clearTimeout(timer);
      timer = setTimeout(pushNow, 700);
    }
  };
  addEventListener('pagehide', function () { if (timer) pushNow(true); });
  addEventListener('online', function () { if (isDirty()) pushNow(); });

  /* ---------- Laden ---------- */
  status('busy', 'Lädt …');
  if (isDirty()) { pushNow(); return; }   // Änderungen von unterwegs zuerst hochladen
  req('GET').then(function (res) {
    if (isDirty()) return pushNow();       // inzwischen schon etwas geändert
    if (!res || !res.data || typeof res.data !== 'object' || Array.isArray(res.data)) {
      if (Object.keys(done).length) return pushNow();   // bisheriger Fortschritt aus dem Browser
      return status('ok', 'Gespeichert');
    }
    done = res.data;
    try { localStorage.setItem(LS, JSON.stringify(done)); } catch (e) {}
    if (state.view === 'quiz') { drawMap(); updateTop(); } else render();
    // Rang noch nicht oder veraltet gespeichert (z. B. nach neuen Quizzen in der Stufe): einmal nachtragen
    var r = null; try { r = rang().r.id; } catch (e) {}
    if (r && res.rang !== r && !Z.admin) return pushNow();
    status('ok', 'Gespeichert');
  }).catch(fail);
})();
