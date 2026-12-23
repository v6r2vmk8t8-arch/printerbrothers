/* Lernlandkarte – Fortschritt auf dem Server speichern.
   Wird nach app.js geladen (nutzt done, LS, state, render). Zugang kommt aus start.js (LERN_ZUGANG):
   persönlicher Schlüssel des Kindes oder Admin-Passwort.
   Ohne Verbindung bleibt der Fortschritt im Gerät und wird nachgeschickt, sobald wieder Internet da ist.
   Hat inzwischen ein anderes Gerät gespeichert, werden beide Stände zusammengeführt (abgleich.js). */
(function () {
  'use strict';
  var Z = window.LERN_ZUGANG;
  if (!Z) return;
  var DIRTY = LS + ':unsynced', BASIS = LS + ':basis';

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

  function lies(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function setDirty(v) { try { v ? localStorage.setItem(DIRTY, '1') : localStorage.removeItem(DIRTY); } catch (e) {} }
  function isDirty() { try { return !!localStorage.getItem(DIRTY); } catch (e) { return false; } }
  /* Basis = letzter gemeinsamer Stand mit dem Server: { at: Zeitpunkt, data } */
  function setBasis(k, at, text) { try { localStorage.setItem(k, '{"at":' + JSON.stringify(at) + ',"data":' + text + '}'); } catch (e) {} }

  var blocked = false;
  function req(method, body, opt) {
    opt = opt || {};
    var h = { 'content-type': 'application/json' }, stufe = opt.stufe || window.LERN_STUFE.nr;
    for (var k in Z.headers) h[k] = Z.headers[k];
    h['x-lern-stufe'] = String(stufe);
    if (method === 'PUT') {
      h['x-lern-basis'] = opt.basis || '-';
      if (!opt.stufe) { try { h['x-lern-rang'] = rang().r.id; } catch (e) {} }   // Rang für die Einladeliste der anderen Kinder
    }
    var ab = window.AbortController ? new AbortController() : null, w = setTimeout(function () { if (ab) ab.abort(); }, 20000);
    return fetch(Z.url + (opt.stufe ? '?stufe=' + stufe : ''), { method: method, keepalive: !!opt.keepalive, headers: h, body: body, signal: ab ? ab.signal : undefined }).then(function (r) {
      if (r.status === 401 || r.status === 403) { blocked = true; throw { auth: r.status }; }
      if (r.status === 409) { blocked = true; throw { stufe: true }; }
      if (r.status === 412) return r.json().then(function (j) { throw { neuer: j }; });
      if (!r.ok) throw new Error('Fehler ' + r.status);
      return r.json();
    }).then(function (j) { clearTimeout(w); return j; }, function (x) { clearTimeout(w); throw x; });
  }
  function fail(ex) {
    clearTimeout(nochmal);
    if (!blocked) nochmal = setTimeout(function () { if (isDirty()) speichern().catch(nichts); }, 45000);
    if (ex && ex.stufe) status('off', 'Schulstufe wurde geändert – bitte Seite neu laden');
    else if (ex && ex.auth) status('off', Z.admin ? 'Bitte im Admin neu anmelden – Fortschritt nur auf diesem Gerät' : 'Link nicht mehr gültig – Fortschritt nur auf diesem Gerät');
    else status('err', 'Ohne Internet – wird später gespeichert');
  }

  /* ---------- Speichern (nach jeder Änderung, kurz gebündelt) ---------- */
  var timer = null, nochmal = null, laeuft = null, stand = 0;   // stand zählt die Änderungen auf diesem Gerät
  function nichts() {}
  function uebernehmen(neu) {
    done = neu;
    wahlAnwenden();   // Wahlfach auf einem anderen Gerät ein- oder ausgeschaltet
    try { localStorage.setItem(LS, JSON.stringify(done)); } catch (e) {}
    if (state.view === 'quiz' || state.view === 'weg') { drawMap(); updateTop(); } else render();
  }
  function sende(keepalive, versuch) {
    var text = JSON.stringify(done), s = stand, b = lies(BASIS);
    return req('PUT', text, { basis: b && b.at, keepalive: keepalive }).then(function (r) {
      setBasis(BASIS, r.updatedAt, text);
      if (s === stand) { setDirty(false); status('ok', 'Gespeichert'); return; }
      return sende(false, 0);                       // inzwischen kam etwas dazu
    }, function (ex) {
      if (!ex || !ex.neuer || versuch >= 3) throw ex && ex.neuer ? new Error('Abgleich') : ex;
      // Ein anderes Gerät hat inzwischen gespeichert: zusammenführen und noch einmal schicken
      var n = ex.neuer;
      if (n.data) uebernehmen(LK_ABGLEICH(b && b.data, done, n.data));
      setBasis(BASIS, n.updatedAt, JSON.stringify(n.data || {}));
      return sende(false, versuch + 1);
    });
  }
  /* Immer nur ein Speichervorgang auf einmal */
  function speichern(keepalive) {
    clearTimeout(timer); timer = null; clearTimeout(nochmal);
    if (blocked) return Promise.reject(new Error('gesperrt'));
    if (laeuft) return laeuft;
    status('busy', 'Speichert …');
    laeuft = sende(keepalive, 0).then(function () { laeuft = null; }, function (ex) { laeuft = null; fail(ex); throw ex; });
    return laeuft;
  }
  window.pbLernSync = {
    push: function () {
      stand++; setDirty(true);
      if (blocked) return;
      clearTimeout(timer);
      timer = setTimeout(function () { speichern().catch(nichts); }, 700);
    },
    /* Sofort speichern; schlägt fehl, wenn es nicht am Server angekommen ist (für den Wechsel der Schulstufe) */
    jetzt: function () {
      return speichern().catch(function (ex) {
        throw new Error(ex && ex.stufe ? 'Die Schulstufe wurde schon geändert. Bitte die Seite neu laden.' : ex && ex.auth ? 'Der Link ist nicht mehr gültig.' : 'Keine Internetverbindung. Bitte später noch einmal versuchen.');
      });
    }
  };
  addEventListener('pagehide', function () { if (timer) speichern(true).catch(nichts); });
  function nachholen() { if (isDirty() && !timer) speichern().catch(nichts); }
  addEventListener('online', function () { nachholen(); fruehere(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') nachholen(); });

  /* ---------- Ohne Internet gelernt, dann wurde die Schulstufe gewechselt: in der Ablage der alten Stufe nachtragen ---------- */
  function fruehere() {
    var vor = 'lernkarte:' + PROFIL.id + ':s';
    Object.keys(window.LERN_STUFEN || {}).forEach(function (nr) {
      var k = vor + nr, offen = null;
      if (k === LS) return;
      try { offen = localStorage.getItem(k + ':unsynced'); } catch (e) {}
      var hier = offen && lies(k);
      if (!hier) return;
      (function los(versuch) {
        var b = lies(k + ':basis'), text = JSON.stringify(hier);
        req('PUT', text, { stufe: nr, basis: b && b.at }).then(function (r) {
          setBasis(k + ':basis', r.updatedAt, text);
          try { localStorage.setItem(k, text); localStorage.removeItem(k + ':unsynced'); } catch (e) {}
        }, function (ex) {
          if (!ex || !ex.neuer || versuch >= 3) return;
          if (ex.neuer.data) hier = LK_ABGLEICH(b && b.data, hier, ex.neuer.data);
          setBasis(k + ':basis', ex.neuer.updatedAt, JSON.stringify(ex.neuer.data || {}));
          try { localStorage.setItem(k, JSON.stringify(hier)); } catch (e) {}
          los(versuch + 1);
        });
      })(0);
    });
  }

  /* ---------- Laden ---------- */
  status('busy', 'Lädt …');
  fruehere();
  if (isDirty()) { speichern().catch(nichts); return; }   // Änderungen von unterwegs zuerst hochladen
  req('GET').then(function (res) {
    if (isDirty()) return speichern().catch(nichts);       // inzwischen schon etwas geändert
    if (!res || !res.data || typeof res.data !== 'object' || Array.isArray(res.data)) {
      if (Object.keys(done).length) { setDirty(true); return speichern().catch(nichts); }   // bisheriger Fortschritt aus dem Browser
      return status('ok', 'Gespeichert');
    }
    setBasis(BASIS, res.updatedAt, JSON.stringify(res.data));
    uebernehmen(res.data);
    // Rang noch nicht oder veraltet gespeichert (z. B. nach neuen Quizzen in der Stufe): einmal nachtragen
    var r = null; try { r = rang().r.id; } catch (e) {}
    if (r && res.rang !== r && !Z.admin) return speichern().catch(nichts);
    status('ok', 'Gespeichert');
  }).catch(fail);
})();
