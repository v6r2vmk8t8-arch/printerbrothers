/* Lernlandkarte – Offline-Speicher einschalten und neue Versionen übernehmen.
   Der Speicher selbst steckt in /sw.js (wird beim Deploy gebaut, siehe lernlandkarte/offline/).
   Eine neue Version lädt im Hintergrund. Umgeschaltet wird auf der Startseite der Karte oder wenn die App gerade
   nicht zu sehen ist, nie mitten im Quiz, beim Lesen oder in einem offenen Fenster. */
(function () {
  'use strict';
  if (!('serviceWorker' in navigator)) return;
  var sw = navigator.serviceWorker, reg = null, neuLaden = false, geprueft = Date.now();
  var hatte = !!sw.controller;   // beim allerersten Einrichten nicht neu laden

  function passt() {
    if (document.querySelector('dialog[open],.bwg,.ein .wahl,.fqmeld')) return false;
    var a = document.activeElement;
    if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return false;
    var v = 'home';
    try { v = state.view; } catch (e) {}   // state gibt es erst, wenn app.js geladen ist
    if (v === 'home') return true;
    return document.visibilityState === 'hidden' && v === 'region';   // das offene Fach steht in der Adresse
  }
  function schau() {
    if (!neuLaden && !(reg && reg.waiting && hatte)) return;
    if (!passt()) return;
    if (neuLaden) { neuLaden = false; location.reload(); }
    else reg.waiting.postMessage('weiter');
  }
  sw.addEventListener('controllerchange', function () {
    if (!hatte) { hatte = true; return; }
    neuLaden = true; schau();
  });
  function pruefe() {
    if (!reg || Date.now() - geprueft < 10 * 60e3) return;
    geprueft = Date.now();
    reg.update().catch(function () {});
  }
  sw.register('/sw.js', { updateViaCache: 'none' }).then(function (r) { reg = r; schau(); }).catch(function () {});
  setInterval(function () { schau(); if (document.visibilityState === 'visible') pruefe(); }, 2000);
  document.addEventListener('visibilitychange', function () { schau(); if (document.visibilityState === 'visible') pruefe(); });
  addEventListener('online', pruefe);

  /* Als App am Home-Bildschirm: Browser bitten, den Speicher nicht von selbst zu leeren */
  try {
    if ((matchMedia('(display-mode: standalone)').matches || navigator.standalone) && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
  } catch (e) {}
})();
