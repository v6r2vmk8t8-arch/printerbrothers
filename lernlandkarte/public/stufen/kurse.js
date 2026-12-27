/* Lernlandkarte – Kurse für Erwachsene: Liste für /erwachsene/, /eltern/, /vorstellen/ und start.js (/kurs/<id>/).
   offen: false = nur zu sehen, wenn man in diesem Browser-Tab im Admin angemeldet ist (Vorschau).
   offen: true  = für alle Erwachsenen mit Familien-Konto. Sobald ein Kurs offen ist, erscheinen von selbst der zweite
                  Eingang auf der Startseite und „Erwachsene“ im Familien-Konto.
   Neuer Kurs: Ordner <id>/ mit kurs.js, hier eintragen, dazu die id in KURSE in start.js und in netlify/functions/lernen.mjs.
   themen = Anzahl der Themen mit Quiz (für „3 von 18 Themen“). Kurse ohne Ordner nicht eintragen. */
(function () {
  'use strict';
  var REGALE = [
    { id: 'pruefung', name: 'Prüfungen', text: 'Vorbereitung auf die Aufnahmeprüfung Physiotherapie' },
    { id: 'ki', name: 'Künstliche Intelligenz', text: 'Anleitungen Schritt für Schritt' },
    { id: 'alltag', name: 'Alltag', text: '' }
  ];
  var KURSE = [
    { id: 'claude', regal: 'ki', name: 'Claude verstehen', text: 'Oberfläche, Funktionen und gute Aufträge für den K.I.-Assistenten Claude.', themen: 18, farbe: 'lila', offen: false,
      icon: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM18.5 15.5v5M16 18h5"/>' }
  ];
  var vorschau = false;
  try { vorschau = !!sessionStorage.getItem('lkpw'); } catch (e) {}
  var liste = KURSE.filter(function (k) { return k.offen || vorschau; });
  window.LK_KURSE = {
    regale: REGALE, liste: liste,
    vorschau: vorschau && !KURSE.some(function (k) { return k.offen; }),   // nur der Admin sieht den Bereich
    offen: function (id) { return liste.some(function (k) { return k.id === id; }); }
  };
})();
