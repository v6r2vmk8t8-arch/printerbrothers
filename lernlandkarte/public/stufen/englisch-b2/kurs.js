/* Kurs „Englisch B2“ – Vorbereitung auf den Englisch-Nachweis für das Physiotherapie-Studium (Erwachsene).
   Nur über den Admin-Bereich: /admin/kurs/englisch-b2/ (start.js prüft das Passwort und lädt diese Datei). Kinder sehen den Kurs nirgends.
   Inhalte: pruefung.js, grammatik.js, wortschatz.js, lesen.js, schreiben.js, probe.js (Aufbau siehe ../wahl-basis.js), Hörtexte: hoertexte.js,
   eigene Bausteine (Lücken tippen, Hörtext, Schreibaufgabe): bausteine.js. Aufnahmen: stimme/englisch-b2.json und stimme/b2/ (sprache/aufnehmen_b2.py).
   Fortschritt und eigene Texte bleiben nur in diesem Gerät. Was die FHs verlangen, ändert sich jedes Jahr: STAND und QUELLEN neu prüfen. */
(function () {
  'use strict';
  var STAND = 'Dezember 2026';
  var QUELLEN = [
    ['Hochschule Campus Wien: Zugang Physiotherapie 2026', 'https://www.hcw.ac.at/fileadmin/redakteure/Studium/03_Gesundheit/b_Physiotherapie/Dokumente/PT_ANV_Zugangsvoraussetzungen_2026.pdf'],
    ['FH Gesundheitsberufe OÖ: Physiotherapie ohne Matura', 'https://www.fh-gesundheitsberufe.at/bachelor-studiengang/physiotherapie/studieren-ohne-matura/'],
    ['FH Gesundheitsberufe OÖ: anerkannte Sprachnachweise', 'https://www.fh-gesundheitsberufe.at/studieren/zusatzpruefungen-fremdsprachen/'],
    ['fh gesundheit Tirol: Zugänge nach Beruf (2024)', 'https://www.fhg-tirol.ac.at/data.cfm?vpath=pdf-dokumente/sonstiges/uebersicht_zugaenge_ausgewaehlte_berufsgruppen_2024-04-1010322'],
    ['FH Joanneum: Physiotherapie', 'https://www.fh-joanneum.at/physiotherapie/bachelor/en/?p=10000299'],
    ['IMC Krems: Studieren ohne Matura', 'https://www.imc.ac.at/fileadmin-imckrems/user_upload/Downloads/DE/Bewerbung/studieren-ohne-matura.pdf'],
    ['Hochschule Burgenland: Physiotherapie', 'https://hochschule-burgenland.at/en/bachelor-physiotherapy/'],
    ['Universität Wien: Studienberechtigungsprüfung Englisch (2021)', 'https://sprachenzentrum.univie.ac.at/fileadmin/user_upload/PDF/Infoblatt_SBP/Infoblatt_Studienberechtigungspruefung_Lebende_Fremdsprache_Englisch__August2021.pdf'],
    ['Cambridge B2 First: Aufbau der Prüfung', 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/format/']
  ];
  window.LERN_STUFEN['englisch-b2'] = {
    nr: 'englisch-b2', titel: 'Englisch B2', schule: 'Für Erwachsene', klasse: '', bereit: true, kurs: true,
    zeile: 'Vorbereitung auf den Englisch-Nachweis für das Physiotherapie-Studium: Grammatik, Fachwortschatz, Lesen, Hören, Schreiben und Sprechen.',
    suche: 'Thema suchen, z. B. Passiv',
    dateien: ['../ms-basis.js', 'daten.js', '../wahl-basis.js', 'hoertexte.js', 'pruefung.js', 'grammatik.js', 'wortschatz.js', 'lesen.js', 'schreiben.js', 'probe.js', 'fertig.js'],
    bausteine: ['sprechen.js', 'stufen/englisch-b2/bausteine.js'],
    /* Startseite des Kurses, w = nächstes offenes Thema (app.js) */
    home: function (w) {
      var K = window.LK_KURS || { zurueck: '/admin/', zurueckText: 'Zurück zum Admin-Bereich', speicher: 'Dein Fortschritt bleibt nur auf <b>diesem Gerät</b>.' }, n = 0;   // LK_KURS: start.js
      DATA.forEach(function (r) { n += r.tb.length; });
      return '<h2>Englisch B2 für die Physiotherapie</h2><p>' + DATA.length + ' Bereiche, ' + n + ' Themen. Jedes Thema dauert etwa 10 bis 20 Minuten: erst lernen, dann mit Aufgaben verstehen, dann das Quiz.</p>' +
        (w ? '<button class="weiter" type="button" data-weiter="' + w.r.id + '" data-tb="' + w.b.id + '" style="--c:var(--c-' + w.r.id + ')"><span class="tile">' + ic(w.r.id) + '</span><span class="wtxt"><small>Als Nächstes</small><b>' + esc(w.r.name) + ' · ' + esc(w.b.title) + '</b></span>' + ic('arrow-right') + '</button>'
          : '<div class="weiter fertig"><span class="tile">' + ic('star') + '</span><span class="wtxt"><b>Alle Themen geschafft!</b><span>Wiederhole den Mischtest, bis du ihn sicher schaffst.</span></span></div>') +
        '<h3>Gut zu wissen</h3><ul class="pts"><li><b>Zuerst klären:</b> Welchen Nachweis verlangt deine FH? Mit Matura brauchst du oft keinen eigenen. Mehr dazu im Bereich „Die Prüfung“.</li>' +
        '<li>Dieser Kurs bereitet vor, er <b>ersetzt keinen Nachweis</b>.</li>' +
        '<li>Stand: <b>' + STAND + '</b>. Bitte alles bei der FH bestätigen lassen.</li>' +
        '<li>' + K.speicher + ' Was du bei den Schreibaufgaben tippst, bleibt immer nur auf diesem Gerät.</li></ul>' +
        '<details class="fold"><summary>Quellen</summary><ul class="links">' + QUELLEN.map(function (q) { return '<li><a href="' + q[1] + '" target="_blank" rel="noopener">' + q[0] + '</a></li>'; }).join('') + '</ul></details>' +
        '<p style="margin-top:18px"><a class="go ghost" href="' + K.zurueck + '" style="text-decoration:none">' + ic('arrow-left') + K.zurueckText + '</a></p>';
    }
  };
})();
