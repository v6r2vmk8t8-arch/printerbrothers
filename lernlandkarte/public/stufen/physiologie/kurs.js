/* Kurs „Physiologie“ – Vorbereitung auf die Aufnahme zum Physiotherapie-Studium: /admin/kurs/physiologie/
   Inhalte: zelle.js, bewegung.js, nerven.js, kreislauf.js, stoffwechsel.js (Aufbau siehe ../wahl-basis.js), Probetests: fertig.js,
   Bilder zum Antippen: bausteine.js, gemeinsame Listen: daten.js.
   Aufnahmeverfahren ändern sich jedes Jahr: STAND und VERFAHREN vor jeder Bewerbungszeit neu prüfen. */
(function () {
  'use strict';
  var STAND = 'Dezember 2026';
  var K = window.LK_KURS || { zurueck: '/admin/', zurueckText: 'Zurück zum Admin-Bereich', speicher: 'Dein Fortschritt bleibt nur auf <b>diesem Gerät</b>.' };
  var QUELLEN = [
    ['Hochschule Campus Wien: Prüfungsstoff und Buchkapitel', 'https://www.hcw.ac.at/en/studies/study-courses/physiotherapy/physiotherapy-information-about-the-written-online-admission-test'],
    ['Hochschule Campus Wien: Zugangsvoraussetzungen und Zusatzprüfungen', 'https://www.hcw.ac.at/fileadmin/redakteure/Studium/03_Gesundheit/b_Physiotherapie/Dokumente/PT_ANV_Zugangsvoraussetzungen_2025.pdf'],
    ['FH Salzburg: Aufnahmeverfahren 2026', 'https://www.fh-salzburg.ac.at/fileadmin/fhs_daten/studiengaenge/pth/documents/01_Infoblatt_Bewerbungs-und-Aufnahmeverfahren_PTH_JG26.pdf'],
    ['FH Salzburg: Studienberechtigungsprüfung', 'https://www.fh-salzburg.ac.at/fileadmin/fhs_daten/abteilungen/recht/documents/stbp/Satzungsteil_Studienberechtigungspruefung_inkl_Anlagen.pdf'],
    ['FH Gesundheitsberufe OÖ: Studieren ohne Matura', 'https://www.fh-gesundheitsberufe.at/bachelor-studiengang/physiotherapie/studieren-ohne-matura/'],
    ['Überblick über die Tests (privater Anbieter)', 'https://www.aufnahmepruefung.at/fh/physiotherapie/'],
    ['Gesundheitsportal Österreich: Niere', 'https://www.gesundheit.gv.at/krankheiten/nieren-harnblase/funktion.html'],
    ['Uniklinikum Leipzig: Atemvolumina', 'https://www.uniklinikum-leipzig.de/einrichtungen/physiologie/Freigegebene%20Dokumente/AVol_2025.pdf']
  ];
  window.LERN_STUFEN.physiologie = {
    nr: 'physiologie', titel: 'Physiologie', schule: 'Für Erwachsene', klasse: '', bereit: true, kurs: true,
    zeile: 'So funktioniert der Körper. Vorbereitung auf die Aufnahme zum Physiotherapie-Studium.',
    suche: 'Thema suchen, z. B. Synapse',
    dateien: ['../ms-basis.js', 'daten.js', '../wahl-basis.js', 'zelle.js', 'bewegung.js', 'nerven.js', 'kreislauf.js', 'stoffwechsel.js', 'fertig.js'],
    bausteine: ['stufen/physiologie/bausteine.js'],
    /* Startseite des Kurses, w = nächstes offenes Thema (app.js) */
    home: function (w) {
      return '<h2>Physiologie</h2><p>Drei Bereiche mit 26 Themen decken deine Kapitelliste für die Prüfung ab. Zwei Bereiche mit 8 Themen sind Ergänzung. Dazu kommen zwei Probetests. Ein Thema dauert etwa 10 bis 15 Minuten: erst lernen, dann mit Aufgaben verstehen, dann das Quiz.</p>' +
        (w ? '<button class="weiter" type="button" data-weiter="' + w.r.id + '" data-tb="' + w.b.id + '" style="--c:var(--c-' + w.r.id + ')"><span class="tile">' + ic(w.r.id) + '</span><span class="wtxt"><small>Als Nächstes</small><b>' + esc(w.r.name) + ' · ' + esc(w.b.title) + '</b></span>' + ic('arrow-right') + '</button>'
          : '<div class="weiter fertig"><span class="tile">' + ic('star') + '</span><span class="wtxt"><b>Alle Themen geschafft!</b><span>Wiederhole die Probetests, damit das Wissen frisch bleibt.</span></span></div>') +
        '<h3>Was wird in der Aufnahme verlangt?</h3><ul class="pts">' +
        '<li><b>Wien (Hochschule Campus Wien):</b> Fachwissen zählt 50 % der Reihung. Verlangt werden Fachsprache, Zelle, Gewebe, Skelett, Muskeln von Rumpf und Arm sowie Nervensystem. Dafür sind die <b>ersten drei Bereiche</b>.</li>' +
        '<li><b>Salzburg, Tirol, St. Pölten und andere:</b> Im schriftlichen Test geht es vor allem um logisches Denken, Sprache und Merkfähigkeit. Physiologie hilft dort eher im Gespräch und im ersten Studienjahr.</li>' +
        '<li><b>Ohne Matura:</b> Oft kommen Zusatzprüfungen dazu, zum Beispiel Biologie, Physik und Englisch B2.</li>' +
        '<li>Stand: <b>' + STAND + '</b>. Die Verfahren ändern sich jedes Jahr. Bitte immer bei der Hochschule nachlesen.</li></ul>' +
        '<h3>Gut zu wissen</h3><ul class="pts"><li>Als Buch nennt Wien: Haider-Strutz, <b>Anatomie Biologie Physiologie für Gesundheitsberufe</b> (Facultas). Bei jedem Thema steht das passende <b>Kapitel</b>. Der Kurs ist selbst geschrieben und ersetzt das Buch nicht.</li>' +
        '<li>Zahlen sind <b>Richtwerte</b>. Weicht dein Buch ab, gilt für die Prüfung das Buch der Hochschule.</li><li>' + K.speicher + '</li></ul>' +
        '<details class="fold"><summary>Quellen</summary><ul class="links">' + QUELLEN.map(function (q) { return '<li><a href="' + q[1] + '" target="_blank" rel="noopener">' + q[0] + '</a></li>'; }).join('') + '</ul></details>' +
        '<p style="margin-top:18px"><a class="go ghost" href="' + K.zurueck + '" style="text-decoration:none">' + ic('arrow-left') + K.zurueckText + '</a></p>';
    }
  };
})();
