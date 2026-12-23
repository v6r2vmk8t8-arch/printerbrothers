/* Lernlandkarte – Übersicht der Schulstufen.
   Neue Schulstufe: Ordner stufen/<nr>/ mit fragen.js (Generatoren), daten.js (const DATA), lernstoff*.js, ueben*.js anlegen
   und hier eintragen. "bereit: false" erscheint im Admin als „in Vorbereitung“ und kann noch nicht gewählt werden. */
(function () {
  'use strict';
  var EXT =
    '<h3>Für den häuslichen Unterricht</h3>' +
    '<p class="small muted">Laut Merkblatt zur Externistenprüfung im häuslichen Unterricht:</p>' +
    '<ul class="pts">' +
     '<li>Geprüft wird der Lehrstoff aller Pflichtgegenstände der Schulstufe.</li>' +
     '<li>Verbindliche Übungen und Freigegenstände werden nicht geprüft.</li>' +
     '<li>Bewegung und Sport sowie Werken sind in der Regel ausgenommen.</li>' +
     '<li>Religion nur auf Anmeldung.</li>' +
     '<li>Der Prüfungsstoff wird vorab nicht eingeschränkt.</li>' +
     '<li>Ein „Nicht genügend“ in einem Pflichtgegenstand bedeutet „nicht bestanden“.</li>' +
    '</ul>';
  var QUELLE_HU =
     '<li><a href="https://rundschreiben.bmbwf.gv.at/download/01_2024_beilage_externistenpr_fung_hu_skriptum_bdst.pdf" target="_blank" rel="noopener">Externistenprüfung im häuslichen Unterricht (Merkblatt, BMBWF-Rundschreiben)</a></li>' +
     '<li><a href="https://www.bildung-wien.gv.at/dam/jcr:cacd17b3-8a2d-40cb-a218-c8a53b758645/NEU_Anzeige%20HU%20ab%20M_rz%202024.pdf" target="_blank" rel="noopener">Anzeige häuslicher Unterricht (Bildungsdirektion Wien)</a></li>';

  /* Wahlfächer der 7. und 8. Schulstufe (Latein hat eigene Dateien); Bausteine dazu in lernweg-wahl.js */
  /* Lernwege der Pflichtfächer und Latein, Stufen 7 und 8 */
  var LERNWEG_MS = ['lernweg.js', 'lernweg-deutsch.js', 'lernweg-englisch.js', 'lernweg-geschichte.js', 'lernweg-geografie.js', 'lernweg-biologie.js', 'lernweg-physik.js', 'lernweg-digital.js', 'lernweg-kreativ.js', 'lernweg-latein.js'];
  var WAHLFAECHER = ['../wahl-basis.js', '../zeichnen-basis.js', 'franzoesisch.js', 'italienisch.js', 'spanisch.js', 'zeichnen.js', 'haushalt.js', 'robotik.js'];
  var WAHL_INFO =
    '<h3>Wahlfächer</h3>' +
    '<p>Auf der Startseite kann man unter „Wahlfächer“ einschalten, was man in der Schule hat: Latein, Französisch, Italienisch, Spanisch, Geometrisches Zeichnen, Ernährung und Haushalt sowie Informatik und Robotik. Welche davon es gibt und ob sie Pflichtfach, Wahlpflichtfach oder Freigegenstand sind, entscheidet die Schule. Geometrisches Zeichnen ist im Lehrplan ein eigenes Fach der 4. Klasse, manche Schulen beginnen früher.</p>';

  window.LERN_STUFEN = {
    1: {
      nr: 1, titel: '1. Schulstufe', schule: 'Volksschule', klasse: '1. Klasse Volksschule', bereit: true,
      dateien: ['../vs-basis.js', 'daten.js', 'lernstoff.js', 'lernweg.js', 'lernweg-deutsch.js', 'lernweg-englisch.js', 'lernweg-sachunterricht.js', '../vs-lernweg-musik.js'],
      zahlTastatur: 'numeric',
      info: EXT +
        '<div class="note">Das Merkblatt stammt von der Bildungsdirektion Steiermark. Bitte an der Prüfungsschule bestätigen lassen. In der 1. Klasse hängt viel vom Leselehrgang (Fibel) der Schule ab – unbedingt nachfragen, welcher verwendet wird. Die Quizfragen sind eine Übung, sie ersetzen nicht die Prüfung.</div>' +
        '<h3>Quellen</h3><ul class="links">' + QUELLE_HU + '</ul>'
    },
    2: {
      nr: 2, titel: '2. Schulstufe', schule: 'Volksschule', klasse: '2. Klasse Volksschule', bereit: true,
      dateien: ['../vs-basis.js', 'daten.js', 'lernstoff.js', 'lernweg.js', 'lernweg-deutsch.js', 'lernweg-englisch.js', 'lernweg-sachunterricht.js', '../vs-lernweg-musik.js'],
      zahlTastatur: 'numeric',
      info: EXT +
        '<div class="note">Das Merkblatt stammt von der Bildungsdirektion Steiermark. Bitte an der Prüfungsschule bestätigen lassen, welche Schulbücher und welcher Stoffumfang gelten. Die Quizfragen sind eine Übung, sie ersetzen nicht die Prüfung.</div>' +
        '<h3>Quellen</h3><ul class="links">' + QUELLE_HU + '</ul>'
    },
    3: {
      nr: 3, titel: '3. Schulstufe', schule: 'Volksschule', klasse: '3. Klasse Volksschule', bereit: true,
      dateien: ['fragen.js', 'daten.js', 'lernstoff.js', 'ueben.js', 'profi.js', 'fragen-mehr.js', 'lernweg.js', 'lernweg-deutsch.js', 'lernweg-englisch.js', 'lernweg-sachunterricht.js', 'lernweg-musik.js'],
      zahlTastatur: 'numeric',
      info: EXT +
        '<div class="note">Das Merkblatt stammt von der Bildungsdirektion Steiermark. Bitte an der Prüfungsschule bestätigen lassen. Das gilt besonders für Englisch: Es ist in der 3. und 4. Schulstufe inzwischen ein Pflichtgegenstand. Die Quizfragen sind eine Übung, sie ersetzen nicht die Prüfung.</div>' +
        '<h3>Schulbücher (Beispiel)</h3>' +
        '<div class="hr">' +
         '<div class="row"><span>Deutsch</span><b>federleicht 3</b></div>' +
         '<div class="row"><span>Mathematik</span><b>Alles klar! 3</b></div>' +
         '<div class="row"><span>Sachunterricht</span><b>Sonnenklar! 3</b></div>' +
         '<div class="row"><span>Englisch</span><b>Lasso Englisch 3</b></div>' +
        '</div>' +
        '<h3>Quellen</h3><ul class="links">' + QUELLE_HU + '</ul>'
    },
    4: {
      nr: 4, titel: '4. Schulstufe', schule: 'Volksschule', klasse: '4. Klasse Volksschule', bereit: true,
      dateien: ['../vs-basis.js', 'daten.js', 'lernstoff.js', 'lernweg.js', 'lernweg-deutsch.js', 'lernweg-englisch.js', 'lernweg-sachunterricht.js', 'lernweg-musik.js'],
      zahlTastatur: 'numeric',
      info: EXT +
        '<div class="note">Das Merkblatt stammt von der Bildungsdirektion Steiermark. Bitte an der Prüfungsschule bestätigen lassen, welche Schulbücher und welcher Stoffumfang gelten. Die Externistenprüfung der 4. Klasse ist wichtig für den Übertritt in Mittelschule oder Gymnasium. Die Quizfragen sind eine Übung, sie ersetzen nicht die Prüfung.</div>' +
        '<h3>Quellen</h3><ul class="links">' + QUELLE_HU + '</ul>'
    },
    5: {
      nr: 5, titel: '5. Schulstufe', schule: 'AHS / Mittelschule', klasse: '1. Klasse AHS (Gymnasium)', bereit: true,
      dateien: ['daten.js', 'lernstoff.js', 'lernweg.js', 'lernweg-deutsch.js', 'lernweg-englisch.js', 'lernweg-geografie.js', 'lernweg-biologie.js', 'lernweg-digital.js', 'lernweg-kreativ.js'],
      zahlTastatur: 'text',
      info:
        '<h3>Stundentafel der 1. Klasse (Richtwerte)</h3>' +
        '<div class="hr">' +
         '<div class="row"><span>Deutsch</span><b>4 Wochenstunden</b></div>' +
         '<div class="row"><span>Englisch</span><b>4 Wochenstunden</b></div>' +
         '<div class="row"><span>Mathematik</span><b>4 Wochenstunden</b></div>' +
         '<div class="row"><span>Geografie und wirtschaftliche Bildung</span><b>2 Wochenstunden</b></div>' +
         '<div class="row"><span>Biologie und Umweltbildung</span><b>2 Wochenstunden</b></div>' +
         '<div class="row"><span>Digitale Grundbildung</span><b>1 Wochenstunde</b></div>' +
        '</div>' +
        '<p class="small muted">Dazu Musik, Kunst und Gestaltung, Technik und Design, Bewegung und Sport, Religion bzw. Ethik. Die genauen Stunden legt jede Schule fest (Schulautonomie).</p>' +
        '<h3>AHS und Mittelschule</h3>' +
        '<p>Seit dem Lehrplan 2023 gilt für die 1. Klasse AHS und die 1. Klasse Mittelschule derselbe Lehrplan. Geschichte und Physik beginnen erst in der 2. Klasse. Mit der Prüfungsschule klären, ob an einer AHS oder Mittelschule geprüft wird.</p>' +
        EXT +
        '<div class="note">Das Merkblatt stammt von der Bildungsdirektion Steiermark. Bitte an der Prüfungsschule bestätigen lassen. Die Quizfragen sind eine Übung, sie ersetzen nicht die Prüfung.</div>' +
        '<h3>Quellen</h3><ul class="links">' +
         '<li><a href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10008568" target="_blank" rel="noopener">Lehrpläne der allgemeinbildenden höheren Schulen (RIS)</a></li>' +
        '</ul>'
    },
    6: {
      nr: 6, titel: '6. Schulstufe', schule: 'Mittelschule', klasse: '2. Klasse Mittelschule', bereit: true,
      dateien: ['fragen.js', 'daten.js', 'lernstoff.js', 'lernstoff-2.js', 'ueben.js', 'ueben-2.js', 'profi.js', 'fragen-mehr.js', 'fragen-mehr-2.js', 'lernweg.js', 'lernweg-deutsch.js', 'lernweg-englisch.js', 'lernweg-geschichte.js', 'lernweg-geografie.js', 'lernweg-biologie.js', 'lernweg-physik.js', 'lernweg-digital.js', 'lernweg-kreativ.js'],
      zahlTastatur: 'text',
      info:
        '<h3>Stundentafel der 2. Klasse</h3>' +
        '<div class="hr">' +
         '<div class="row"><span>Mathematik</span><b>4 Wochenstunden</b></div>' +
         '<div class="row"><span>Geschichte und Politische Bildung</span><b>2 Wochenstunden</b></div>' +
         '<div class="row"><span>Physik</span><b>1 Wochenstunde</b></div>' +
         '<div class="row"><span>Digitale Grundbildung</span><b>1 Wochenstunde</b></div>' +
        '</div>' +
        '<p class="small muted">Alle anderen Fächer haben je nach Schule unterschiedliche Stundenzahlen.</p>' +
        '<h3>Zwei Niveaus</h3>' +
        '<p>In der 6. Schulstufe gibt es in Deutsch, Mathematik und der lebenden Fremdsprache die Leistungsniveaus „Standard“ und „Standard AHS“. Mit der Schule klären, welches Niveau gilt.</p>' +
        EXT +
        '<div class="note">Das Merkblatt stammt von der Bildungsdirektion Steiermark. Bitte an der Prüfungsschule bestätigen lassen. Die Quizfragen sind eine Übung, sie ersetzen nicht die Prüfung. Die Themen folgen dem üblichen Aufbau der 6. Schulstufe und sind keine wörtliche Abschrift des Lehrplans.</div>' +
        '<h3>Quellen</h3><ul class="links">' +
         '<li><a href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20007850" target="_blank" rel="noopener">Lehrpläne der Mittelschulen (RIS)</a></li>' +
         '<li><a href="https://www.ris.bka.gv.at/Dokumente/Bundesnormen/NOR40247643/NOR40247643.html" target="_blank" rel="noopener">Schulorganisationsgesetz § 21b (RIS)</a></li>' +
         QUELLE_HU + '</ul>'
    },
    7: {
      nr: 7, titel: '7. Schulstufe', schule: 'Mittelschule / AHS', klasse: '3. Klasse Mittelschule / AHS', bereit: true,
      dateien: ['../ms-basis.js', 'daten.js', 'lernstoff.js', '../latein-basis.js', 'latein.js'].concat(LERNWEG_MS, WAHLFAECHER),
      bausteine: ['lernweg-ms.js', 'lernweg-wahl.js'],
      zahlTastatur: 'text',
      info:
        '<h3>Fächer der 3. Klasse</h3>' +
        '<p>Deutsch, Englisch, Mathematik, Geschichte und Politische Bildung, Geografie und wirtschaftliche Bildung, Biologie und Umweltbildung, Physik, Digitale Grundbildung, Musik, Kunst und Gestaltung, Bewegung und Sport, Religion bzw. Ethik sowie Berufsorientierung. Die genauen Wochenstunden legt jede Schule fest (Schulautonomie).</p>' +
        '<h3>Latein (nur Gymnasium)</h3>' +
        '<p>Im Gymnasium wählt man ab der 3. Klasse Latein oder eine zweite lebende Fremdsprache. In der 3. Klasse sind es laut Stundentafel 4 Wochenstunden, die Schule kann davon abweichen. Die Latein-Themen folgen dem üblichen Aufbau der Schulbücher. Die Reihenfolge der Grammatik kann in eurem Buch anders sein.</p>' +
        WAHL_INFO +
        '<h3>Zwei Niveaus</h3>' +
        '<p>In der Mittelschule gibt es in Deutsch, Mathematik und Englisch die Leistungsniveaus „Standard“ und „Standard AHS“. Mit der Prüfungsschule klären, welches Niveau gilt. Für die AHS-Unterstufe gilt seit 2023 derselbe Lehrplan.</p>' +
        EXT +
        '<div class="note">Das Merkblatt stammt von der Bildungsdirektion Steiermark. Bitte an der Prüfungsschule bestätigen lassen. Die Quizfragen sind eine Übung, sie ersetzen nicht die Prüfung. Die Themen folgen dem üblichen Aufbau der 7. Schulstufe und sind keine wörtliche Abschrift des Lehrplans.</div>' +
        '<h3>Quellen</h3><ul class="links">' +
         '<li><a href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20007850" target="_blank" rel="noopener">Lehrpläne der Mittelschulen (RIS)</a></li>' +
         '<li><a href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10008568" target="_blank" rel="noopener">Lehrpläne der AHS (RIS)</a></li>' +
         '<li><a href="https://www.ages.at/mensch/ernaehrung-lebensmittel/ernaehrungsempfehlungen/oesterreichische-ernaehrungsempfehlungen" target="_blank" rel="noopener">Österreichische Ernährungsempfehlungen (AGES)</a></li>' +
         '<li>Französische Aufnahmen: Stimme aus dem <a href="https://datashare.ed.ac.uk/handle/10283/2353" target="_blank" rel="noopener">SIWIS-Datensatz</a> (CC BY 4.0)</li>' +
        '</ul>'
    },
    8: {
      nr: 8, titel: '8. Schulstufe', schule: 'Mittelschule / AHS', klasse: '4. Klasse Mittelschule / AHS', bereit: true,
      dateien: ['../ms-basis.js', 'daten.js', 'lernstoff.js', '../latein-basis.js', 'latein.js', 'lernweg-chemie.js'].concat(LERNWEG_MS, WAHLFAECHER),
      bausteine: ['lernweg-ms.js', 'lernweg-ms8.js', 'lernweg-wahl.js'],
      zahlTastatur: 'text',
      info:
        '<h3>Fächer der 4. Klasse</h3>' +
        '<p>Deutsch, Englisch, Mathematik, Geschichte und Politische Bildung, Geografie und wirtschaftliche Bildung, Biologie und Umweltbildung, Physik, Chemie, Digitale Grundbildung, Musik, Kunst und Gestaltung, Bewegung und Sport, Religion bzw. Ethik sowie Berufsorientierung. Die genauen Wochenstunden legt jede Schule fest (Schulautonomie).</p>' +
        '<h3>Latein (nur Gymnasium)</h3>' +
        '<p>Im Gymnasium wählt man ab der 3. Klasse Latein oder eine zweite lebende Fremdsprache. In der 4. Klasse sind es laut Stundentafel 3 Wochenstunden, die Schule kann davon abweichen. Die Latein-Themen folgen dem üblichen Aufbau der Schulbücher. Die Reihenfolge der Grammatik kann in eurem Buch anders sein.</p>' +
        WAHL_INFO +
        '<h3>Zwei Niveaus</h3>' +
        '<p>In der Mittelschule gibt es in Deutsch, Mathematik und Englisch die Leistungsniveaus „Standard“ und „Standard AHS“. Mit der Prüfungsschule klären, welches Niveau gilt. Für die AHS-Unterstufe gilt seit 2023 derselbe Lehrplan.</p>' +
        EXT +
        '<div class="note">Das Merkblatt stammt von der Bildungsdirektion Steiermark. Bitte an der Prüfungsschule bestätigen lassen. Die Quizfragen sind eine Übung, sie ersetzen nicht die Prüfung. Die Themen folgen dem üblichen Aufbau der 8. Schulstufe und sind keine wörtliche Abschrift des Lehrplans.</div>' +
        '<h3>Quellen</h3><ul class="links">' +
         '<li><a href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20007850" target="_blank" rel="noopener">Lehrpläne der Mittelschulen (RIS)</a></li>' +
         '<li><a href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10008568" target="_blank" rel="noopener">Lehrpläne der AHS (RIS)</a></li>' +
         '<li><a href="https://www.ages.at/mensch/ernaehrung-lebensmittel/ernaehrungsempfehlungen/oesterreichische-ernaehrungsempfehlungen" target="_blank" rel="noopener">Österreichische Ernährungsempfehlungen (AGES)</a></li>' +
         '<li>Französische Aufnahmen: Stimme aus dem <a href="https://datashare.ed.ac.uk/handle/10283/2353" target="_blank" rel="noopener">SIWIS-Datensatz</a> (CC BY 4.0)</li>' +
        '</ul>'
    }
  };
})();
