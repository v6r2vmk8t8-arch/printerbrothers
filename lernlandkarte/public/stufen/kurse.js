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
    { id: 'englisch-b2', regal: 'pruefung', name: 'Englisch B2', text: 'Grammatik, Fachwortschatz, Lesen, Hören, Schreiben und Sprechen für den Englisch-Nachweis.', themen: 24, farbe: 'tuerkis', offen: false,
      icon: '<path d="M4 5h11v8H8.5L4 16.5zM18 9h2v11.5L16.5 17H10v-1"/>' },
    { id: 'physiologie', regal: 'pruefung', name: 'Physiologie', text: 'Wie der Körper arbeitet, von der Zelle bis zum Kreislauf.', themen: 36, farbe: 'rot', offen: false,
      icon: '<path d="M3 12h4l2.5-6 4.5 12 2.5-6H21"/>' },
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
