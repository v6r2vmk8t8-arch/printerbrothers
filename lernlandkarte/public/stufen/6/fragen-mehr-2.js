/* 6. Schulstufe – zusätzliche Quizfragen Geschichte, Geografie, Biologie (mind. 20 je Thema → Quiz mit 10 Fragen). */
(function () {
  'use strict';
  if (typeof DATA === 'undefined') return;
  function more(rid, tid, list) {
    var r = DATA.find(function (x) { return x.id === rid; }); var b = r && r.tb.find(function (x) { return x.id === tid; });
    if (b && b.pool) list.forEach(function (q) { b.pool.push(q); });
  }

  /* ---------- Geschichte ---------- */
  more('geschichte', 'zeit', [
    MC('Welches Jahr ist das jüngste?', '50 n. Chr.', ['50 v. Chr.', '500 v. Chr.', '1 v. Chr.'], 'Nach Christi Geburt zählen die Jahre aufwärts.'),
    NUM('Wie viele Jahre liegen zwischen 200 v. Chr. und 300 n. Chr.? (Es gibt kein Jahr 0.)', 499, '200 + 300 = 500, minus 1, weil es kein Jahr 0 gibt.'),
    MC('In welchem Jahrhundert liegt das Jahr 1492?', 'Im 15. Jahrhundert', ['Im 14. Jahrhundert', 'Im 16. Jahrhundert', 'Im 19. Jahrhundert'], '1401 bis 1500.'),
    MC('In welchem Jahrhundert leben wir heute?', 'Im 21. Jahrhundert', ['Im 20. Jahrhundert', 'Im 22. Jahrhundert', 'Im 19. Jahrhundert'], ''),
    MC('Wie viele Jahre sind ein Jahrtausend?', '1000', ['100', '10', '10 000'], ''),
    MC('Was ist eine bildliche Quelle?', 'Eine Höhlenmalerei', ['Ein Steinbeil', 'Ein Tagebuch', 'Eine Erzählung der Oma'], ''),
    MC('Was ist eine mündliche Quelle?', 'Ein Zeitzeuge erzählt, wie es früher war.', ['Eine alte Münze', 'Ein Gemälde', 'Eine Urkunde'], ''),
    MC('Warum muss man Quellen kritisch prüfen?', 'Weil sie aus einer bestimmten Sicht entstanden sind', ['Weil sie immer gefälscht sind', 'Weil sie zu alt sind', 'Weil sie niemand lesen kann'], ''),
    MC('Was bedeutet „v. Chr.“?', 'vor Christi Geburt', ['vor Christoph', 'viel Chronik', 'vom Christbaum'], ''),
    MC('Wo werden viele Fundstücke aufbewahrt und ausgestellt?', 'Im Museum', ['Im Rathaus', 'Im Supermarkt', 'In der Schule'], ''),
    MC('Welche Methode hilft Forschern, das Alter von Knochen zu bestimmen?', 'Die Radiokarbon-Methode (C14)', ['Das Zählen der Zähne', 'Das Wiegen', 'Das Riechen'], ''),
    MC('Welche Reihenfolge stimmt?', 'Steinzeit – Bronzezeit – Eisenzeit', ['Eisenzeit – Steinzeit – Bronzezeit', 'Bronzezeit – Steinzeit – Eisenzeit', 'Steinzeit – Eisenzeit – Bronzezeit'], ''),
    MC('Was ist eine Epoche?', 'Ein längerer Zeitabschnitt in der Geschichte', ['Ein einzelner Tag', 'Ein Museum', 'Eine Ausgrabungsstelle'], ''),
    MC('Welches Jahr liegt näher an Christi Geburt?', '10 v. Chr.', ['100 v. Chr.', '1000 v. Chr.', '300 v. Chr.'], '')
  ]);
  more('geschichte', 'urzeit', [
    MC('Wofür nutzten die Menschen der Altsteinzeit das Feuer?', 'Zum Wärmen, Kochen und Schutz vor Tieren', ['Zum Schmieden von Eisen', 'Zum Brotbacken im Ofen', 'Nur zum Spielen'], ''),
    MC('Welche Tiere wurden in der Altsteinzeit gejagt?', 'Mammut, Rentier und Wildpferd', ['Kühe und Schweine im Stall', 'Hühner', 'Hauskatzen'], ''),
    MC('Was malten Steinzeitmenschen an Höhlenwände?', 'Vor allem Tiere und Jagdszenen', ['Landkarten', 'Buchstaben', 'Häuser mit Fenstern'], ''),
    MC('Welches Haustier begleitete den Menschen am frühesten?', 'Der Hund', ['Die Katze', 'Das Pferd', 'Das Huhn'], ''),
    MC('Was war eine große Erfindung der Jungsteinzeit?', 'Die Töpferei (Gefäße aus Ton)', ['Das Fahrrad', 'Die Schrift', 'Das Eisen'], ''),
    MC('Wie nennt man die Veränderung zum Ackerbau?', 'Neolithische Revolution', ['Industrielle Revolution', 'Französische Revolution', 'Digitale Revolution'], ''),
    MC('Aus welchen Metallen besteht Bronze?', 'Kupfer und Zinn', ['Eisen und Gold', 'Silber und Blei', 'Aluminium und Kupfer'], ''),
    MC('Wo wurde der „Ötzi“ gefunden?', 'In den Ötztaler Alpen an der Grenze zu Italien', ['In Wien', 'Am Neusiedler See', 'In der Wachau'], ''),
    MC('Wie alt ist der Ötzi ungefähr?', 'Über 5000 Jahre', ['500 Jahre', '50 000 Jahre', '200 Jahre'], ''),
    MC('Warum war Salz in der Urzeit so wertvoll?', 'Damit konnte man Lebensmittel haltbar machen', ['Weil es glänzte', 'Zum Bauen von Häusern', 'Als Brennstoff'], ''),
    MC('Welche Waffe hatte der Ötzi dabei?', 'Ein Kupferbeil und Pfeil und Bogen', ['Ein Gewehr', 'Ein Eisenschwert', 'Eine Kanone'], ''),
    MC('Was ist ein Faustkeil?', 'Ein bearbeiteter Stein als Werkzeug', ['Ein Boxhandschuh', 'Eine Münze', 'Ein Kochtopf'], ''),
    MC('Welche Zeit folgt auf die Bronzezeit?', 'Die Eisenzeit', ['Die Steinzeit', 'Die Neuzeit', 'Die Jungsteinzeit'], ''),
    MC('Was machten Menschen in der Jungsteinzeit erstmals?', 'Sie bauten feste Häuser und hielten Tiere.', ['Sie fuhren mit Autos.', 'Sie schrieben Bücher.', 'Sie lebten nur in Höhlen.'], '')
  ]);
  more('geschichte', 'hochkulturen', [
    MC('Warum war die jährliche Nilflut wichtig?', 'Sie brachte fruchtbaren Schlamm auf die Felder.', ['Sie brachte Gold.', 'Sie vertrieb Feinde.', 'Sie war gefährlich und unnötig.'], ''),
    MC('Worauf schrieben die alten Ägypter?', 'Auf Papyrus', ['Auf Papier aus Holz', 'Auf Plastik', 'Auf Leder allein'], ''),
    MC('Wie nennt man einen einbalsamierten Toten im alten Ägypten?', 'Mumie', ['Pharao', 'Sphinx', 'Obelisk'], ''),
    MC('Wo stehen die bekanntesten Pyramiden?', 'In Gizeh bei Kairo', ['In Rom', 'In Athen', 'In Babylon'], ''),
    MC('Welche Schrift entwickelten die Sumerer?', 'Die Keilschrift', ['Die Hieroglyphen', 'Das Alphabet', 'Die Runen'], ''),
    MC('Worauf schrieb man die Keilschrift?', 'Auf Tontafeln', ['Auf Papyrus', 'Auf Papier', 'Auf Stoff'], ''),
    MC('Zwischen welchen Flüssen lag Mesopotamien?', 'Euphrat und Tigris', ['Nil und Donau', 'Rhein und Main', 'Indus und Ganges'], 'Mesopotamien heißt „Zwischenstromland“.'),
    MC('Welcher König schrieb eine der ersten Gesetzessammlungen?', 'Hammurabi', ['Tutanchamun', 'Cäsar', 'Alexander'], ''),
    MC('Wer bildete im alten Ägypten die Spitze der Gesellschaft?', 'Der Pharao', ['Die Bauern', 'Die Handwerker', 'Die Sklaven'], ''),
    MC('Was ist ein Merkmal einer Hochkultur?', 'Arbeitsteilung und Verwaltung', ['Alle leben als Jäger', 'Es gibt keine Städte', 'Niemand kann schreiben'], ''),
    MC('Wozu brauchten die Ägypter einen Kalender?', 'Um die Nilflut und die Aussaat zu planen', ['Für Geburtstage', 'Für Schulferien', 'Zum Fernsehen'], ''),
    MC('Welcher berühmte Pharao wurde mit seinem Goldschatz im Grab gefunden?', 'Tutanchamun', ['Hammurabi', 'Ramses der Kleine', 'Cäsar'], ''),
    MC('Welches große Tier mit Löwenkörper und Menschenkopf steht bei Gizeh?', 'Die Sphinx', ['Der Minotaurus', 'Der Greif', 'Der Drache'], ''),
    MC('Wo entstand die Hochkultur in China?', 'Am Gelben Fluss (Huang He)', ['Am Nil', 'An der Donau', 'Am Amazonas'], '')
  ]);
  more('geschichte', 'antike', [
    MC('Was mussten Jungen in Sparta vor allem lernen?', 'Kämpfen und Gehorsam', ['Philosophie und Theater', 'Handel', 'Malerei'], ''),
    MC('Wer durfte in Athen in der Volksversammlung abstimmen?', 'Nur freie Männer mit Bürgerrecht', ['Alle Menschen', 'Auch Frauen und Sklaven', 'Nur der König'], ''),
    MC('Alle wie viele Jahre fanden die antiken Olympischen Spiele statt?', 'Alle 4 Jahre', ['Jedes Jahr', 'Alle 10 Jahre', 'Alle 2 Jahre'], ''),
    MC('Welchen Göttervater verehrten die Griechen?', 'Zeus', ['Jupiter allein', 'Odin', 'Ra'], 'Bei den Römern hieß er Jupiter.'),
    MC('Wann wurde Rom laut Sage gegründet?', '753 v. Chr.', ['476 n. Chr.', '1000 n. Chr.', '33 n. Chr.'], ''),
    MC('Wer gründete laut Sage Rom?', 'Romulus und Remus', ['Zeus und Hera', 'Cäsar und Augustus', 'Odysseus'], ''),
    MC('Wie hieß der erste römische Kaiser?', 'Augustus', ['Nero', 'Romulus', 'Hannibal'], ''),
    MC('Wie hieß die römische Stadt bei Petronell in Niederösterreich?', 'Carnuntum', ['Vindobona', 'Pompeji', 'Iuvavum'], ''),
    MC('Welche Stadt wurde 79 n. Chr. vom Vesuv verschüttet?', 'Pompeji', ['Rom', 'Athen', 'Carnuntum'], ''),
    MC('Was war der Limes?', 'Die befestigte Grenze des Römischen Reiches', ['Ein römisches Theater', 'Ein Gott', 'Eine Münze'], ''),
    MC('Wann endete das Weströmische Reich?', '476 n. Chr.', ['753 v. Chr.', '1453 n. Chr.', '0'], ''),
    MC('Wo kämpften Gladiatoren in Rom?', 'Im Kolosseum', ['Im Pantheon', 'Im Forum allein', 'In der Akropolis'], ''),
    MC('Welches deutsche Wort kommt aus dem Lateinischen?', 'Fenster (von fenestra)', ['Haus', 'Wald', 'Hund'], '')
  ]);
  more('geschichte', 'polbild', [
    MC('Ab welchem Alter darf man in Österreich wählen?', 'Ab 16', ['Ab 14', 'Ab 18', 'Ab 21'], ''),
    MC('Wo werden in Österreich die Bundesgesetze beschlossen?', 'Im Parlament (Nationalrat und Bundesrat)', ['Im Rathaus', 'Beim Bundespräsidenten allein', 'Im Gericht'], ''),
    MC('Wer ist das Staatsoberhaupt Österreichs?', 'Die Bundespräsidentin oder der Bundespräsident', ['Der Bürgermeister von Wien', 'Der Bundeskanzler', 'Der Kaiser'], ''),
    MC('Wer leitet die Bundesregierung?', 'Die Bundeskanzlerin oder der Bundeskanzler', ['Der Bundespräsident', 'Die Landeshauptleute', 'Die Richter'], ''),
    MC('Was heißt „geheime Wahl“?', 'Niemand sieht, wen du wählst.', ['Niemand weiß vom Wahltag.', 'Nur geheime Parteien stehen zur Wahl.', 'Man wählt in der Nacht.'], ''),
    MC('Was ist ein Klassensprecher?', 'Ein gewähltes Kind, das die Klasse vertritt', ['Der Lehrer', 'Der Direktor', 'Das lauteste Kind'], ''),
    MC('Was ist eine Pflicht von Schülerinnen und Schülern?', 'Am Unterricht teilnehmen', ['Hausübungen verbieten', 'Die Noten selbst bestimmen', 'Nach Hause gehen, wann man will'], ''),
    MC('Was regelt die UN-Kinderrechtskonvention?', 'Die Rechte aller Kinder auf der Welt', ['Die Regeln im Fußball', 'Die Schulnoten', 'Den Straßenverkehr'], ''),
    MC('Was ist eine Fake News?', 'Eine absichtlich falsche Nachricht', ['Eine sehr neue Nachricht', 'Eine Nachricht aus dem Ausland', 'Ein Witz unter Freunden'], ''),
    MC('Welches Kinderrecht schützt dich vor Schlägen?', 'Das Recht auf gewaltfreie Erziehung', ['Das Recht auf Freizeit', 'Das Recht auf einen Namen', 'Das Recht auf Bildung'], ''),
    MC('Was bedeutet Mitbestimmung in der Schule?', 'Schülerinnen und Schüler reden bei Entscheidungen mit', ['Die Lehrer entscheiden alles allein', 'Jeder macht, was er will', 'Nur die Eltern entscheiden'], ''),
    MC('Wie heißen die Länder-Chefs in Österreich?', 'Landeshauptleute', ['Bürgermeister', 'Bundeskanzler', 'Minister'], ''),
    MC('Was ist ein Kompromiss?', 'Eine Lösung, bei der beide Seiten etwas nachgeben', ['Ein Sieg einer Seite', 'Ein Streit', 'Ein Gesetz'], ''),
    MC('Wo kannst du dich melden, wenn deine Kinderrechte verletzt werden?', 'Bei der Kinder- und Jugendanwaltschaft oder bei „Rat auf Draht“ (147)', ['Nirgends', 'Nur bei der Polizei', 'Im Supermarkt'], '')
  ]);

  /* ---------- Geografie ---------- */
  more('geografie', 'karten', [
    NUM('Maßstab 1 : 50 000. Auf der Karte sind es 4 cm. Wie viele km sind es in Wirklichkeit?', 2, '4 · 50 000 cm = 200 000 cm = 2 km.', 'km'),
    NUM('Maßstab 1 : 25 000. Auf der Karte sind es 8 cm. Wie viele Meter sind es in Wirklichkeit?', 2000, '1 cm = 250 m, 8 · 250 m = 2000 m.', 'm'),
    MC('Welche Karte ist genauer (zeigt mehr Einzelheiten)?', '1 : 10 000', ['1 : 1 000 000', '1 : 500 000', '1 : 100 000'], 'Je kleiner die Zahl, desto größer und genauer die Karte.'),
    MC('Welche Farbe haben auf einer physischen Karte meist Tiefländer?', 'Grün', ['Braun', 'Weiß', 'Rot'], ''),
    MC('Welche Farbe haben auf einer physischen Karte meist hohe Gebirge?', 'Braun', ['Grün', 'Blau', 'Gelb'], ''),
    MC('Was sind Längenkreise (Meridiane)?', 'Linien vom Nordpol zum Südpol', ['Linien parallel zum Äquator', 'Straßen', 'Flüsse'], ''),
    MC('Durch welche Stadt verläuft der Nullmeridian?', 'Greenwich (London)', ['Wien', 'Paris', 'Rom'], ''),
    MC('Welche Himmelsrichtung liegt zwischen Nord und Ost?', 'Nordost', ['Südwest', 'Nordwest', 'Südost'], ''),
    MC('Wie findest du einen Ort im Atlas am schnellsten?', 'Über das Register (Namensverzeichnis) mit Seite und Planquadrat', ['Durch Durchblättern', 'Durch Raten', 'Über das Inhaltsverzeichnis der Fotos'], ''),
    MC('Was ist ein Planquadrat?', 'Ein Feld im Gitternetz einer Karte, z. B. C4', ['Ein quadratischer Platz', 'Ein Grundstück', 'Ein Maßstab'], ''),
    MC('Was zeigen Höhenlinien auf einer Wanderkarte?', 'Punkte gleicher Höhe', ['Wanderwege', 'Grenzen', 'Flüsse'], 'Liegen sie eng beisammen, ist es steil.'),
    MC('Was ist ein Globus?', 'Ein verkleinertes, kugelförmiges Modell der Erde', ['Eine flache Weltkarte', 'Ein Kompass', 'Ein Atlas'], ''),
    MC('Welches Gerät nutzt Satelliten, um deinen Standort zu bestimmen?', 'GPS', ['Thermometer', 'Barometer', 'Kompass'], ''),
    MC('Wie heißen die Linien parallel zum Äquator?', 'Breitenkreise', ['Längenkreise', 'Höhenlinien', 'Meridiane'], '')
  ]);
  more('geografie', 'oesterreich', [
    MC('Wie heißt die Hauptstadt von Oberösterreich?', 'Linz', ['Wels', 'Steyr', 'Salzburg'], ''),
    MC('Wie heißt die Hauptstadt von Vorarlberg?', 'Bregenz', ['Feldkirch', 'Dornbirn', 'Innsbruck'], ''),
    MC('Wie heißt die Hauptstadt des Burgenlands?', 'Eisenstadt', ['Neusiedl', 'Oberwart', 'Mattersburg'], ''),
    MC('Wie heißt die Hauptstadt von Tirol?', 'Innsbruck', ['Kufstein', 'Lienz', 'Bregenz'], ''),
    NUM('Wie hoch ist der Großglockner ungefähr (in Metern)?', 3798, 'Der Großglockner ist 3798 m hoch.', 'm'),
    MC('Welches Bundesland hat die meisten Einwohner?', 'Wien', ['Tirol', 'Burgenland', 'Vorarlberg'], ''),
    MC('Welches Bundesland ist flächenmäßig das größte?', 'Niederösterreich', ['Wien', 'Tirol', 'Steiermark'], ''),
    MC('Welcher Großlandschaft gehört der Großteil Österreichs an?', 'Den Alpen', ['Dem Wiener Becken', 'Dem Granit- und Gneishochland', 'Dem Alpenvorland'], 'Etwa zwei Drittel sind Alpen.'),
    MC('Welcher Fluss fließt durch Innsbruck?', 'Der Inn', ['Die Mur', 'Die Donau', 'Die Salzach'], ''),
    MC('Welcher Fluss fließt durch Graz?', 'Die Mur', ['Der Inn', 'Die Drau', 'Die Enns'], ''),
    MC('Welcher See ist der größte, der ganz in Österreich liegt?', 'Der Attersee', ['Der Bodensee', 'Der Neusiedler See', 'Der Wörthersee'], 'Der Neusiedler See liegt teils in Ungarn.'),
    MC('An welchem See liegt Bregenz?', 'Am Bodensee', ['Am Attersee', 'Am Wörthersee', 'Am Traunsee'], ''),
    MC('Welches Land grenzt NICHT an Österreich?', 'Polen', ['Ungarn', 'Slowenien', 'Liechtenstein'], ''),
    MC('Welches Bundesland grenzt an die Schweiz?', 'Vorarlberg', ['Kärnten', 'Burgenland', 'Salzburg'], '')
  ]);
  more('geografie', 'europa', [
    MC('Wie heißt die Hauptstadt von Deutschland?', 'Berlin', ['München', 'Hamburg', 'Frankfurt'], ''),
    MC('Wie heißt die Hauptstadt von Ungarn?', 'Budapest', ['Bukarest', 'Belgrad', 'Prag'], ''),
    MC('Wie heißt die Hauptstadt von Tschechien?', 'Prag', ['Brünn', 'Bratislava', 'Budapest'], ''),
    MC('Wie heißt die Hauptstadt der Slowakei?', 'Bratislava', ['Prag', 'Ljubljana', 'Košice'], ''),
    MC('Wie heißt die Hauptstadt von Slowenien?', 'Ljubljana', ['Zagreb', 'Maribor', 'Belgrad'], ''),
    MC('Wie heißt die Hauptstadt der Schweiz?', 'Bern', ['Zürich', 'Genf', 'Basel'], ''),
    MC('Welches Gebirge bildet eine Grenze zwischen Europa und Asien?', 'Der Ural', ['Die Alpen', 'Die Pyrenäen', 'Die Karpaten'], ''),
    MC('Welcher ist der längste Fluss Europas?', 'Die Wolga', ['Die Donau', 'Der Rhein', 'Die Elbe'], 'Die Donau ist der zweitlängste.'),
    MC('In welches Meer mündet die Donau?', 'Ins Schwarze Meer', ['In die Nordsee', 'Ins Mittelmeer', 'In die Ostsee'], ''),
    MC('Welches Meer liegt zwischen Italien und Kroatien?', 'Die Adria', ['Die Ostsee', 'Die Nordsee', 'Der Atlantik'], ''),
    MC('Welcher ist der höchste Berg der Alpen?', 'Der Mont Blanc', ['Der Großglockner', 'Das Matterhorn', 'Die Zugspitze'], ''),
    MC('Seit wann ist Österreich Mitglied der EU?', 'Seit 1995', ['Seit 1945', 'Seit 2002', 'Seit 1918'], ''),
    MC('Welches Land ist eine Insel?', 'Irland', ['Spanien', 'Polen', 'Ungarn'], ''),
    MC('Wofür steht die Flagge mit 12 goldenen Sternen auf Blau?', 'Für die Europäische Union', ['Für die Vereinten Nationen', 'Für Österreich', 'Für die Olympischen Spiele'], '')
  ]);
  more('geografie', 'wetter', [
    MC('Was misst ein Regenmesser?', 'Die Niederschlagsmenge', ['Den Wind', 'Die Temperatur', 'Den Luftdruck'], ''),
    MC('Womit misst man die Windrichtung?', 'Mit der Windfahne', ['Mit dem Thermometer', 'Mit dem Barometer', 'Mit dem Regenmesser'], ''),
    MC('Was bedeutet ein Tiefdruckgebiet meist?', 'Wolken und Niederschlag', ['Strahlenden Sonnenschein', 'Hitze ohne Wolken', 'Windstille'], ''),
    MC('In welcher Einheit misst man Niederschlag?', 'In Millimetern (mm)', ['In Grad Celsius', 'In Kilometern', 'In Hektopascal allein'], '1 mm = 1 Liter pro m².'),
    MC('Wie nennt man die kalte Zone rund um die Pole?', 'Polare Zone (kalte Zone)', ['Tropen', 'Subtropen', 'Gemäßigte Zone'], ''),
    MC('Wo ist es das ganze Jahr heiß und feucht?', 'Im tropischen Regenwald', ['In der Arktis', 'In Österreich', 'In der Tundra'], ''),
    MC('Wie nennt man ein Gebiet mit sehr wenig Niederschlag?', 'Wüste', ['Regenwald', 'Moor', 'Gletscher'], ''),
    MC('Warum ist es auf Bergen kälter als im Tal?', 'Mit der Höhe sinkt die Temperatur (etwa 0,6 °C pro 100 m).', ['Weil dort weniger Sonne scheint', 'Weil Berge aus Eis sind', 'Weil der Wind von unten kommt'], ''),
    MC('Was ist der Föhn?', 'Ein warmer, trockener Fallwind in den Alpen', ['Ein Gewitter', 'Ein kalter Regen', 'Ein Nebel'], ''),
    MC('Was zeigt ein Klimadiagramm?', 'Durchschnittliche Temperatur und Niederschlag jedes Monats', ['Das Wetter von morgen', 'Die Windstärke heute', 'Die Uhrzeit'], ''),
    MC('Was ist der Golfstrom?', 'Eine warme Meeresströmung, die Westeuropa mild macht', ['Ein Fluss in Österreich', 'Ein Wind in der Wüste', 'Ein Gebirge'], ''),
    MC('Warum gibt es Jahreszeiten?', 'Weil die Erdachse schräg steht', ['Weil die Erde mal näher an der Sonne ist', 'Weil die Sonne mal heißer ist', 'Wegen des Mondes'], ''),
    MC('Wie heißt ein sehr starker tropischer Wirbelsturm im Atlantik?', 'Hurrikan', ['Föhn', 'Monsun', 'Bora'], ''),
    MC('Was sind Gletscher?', 'Große Eismassen, die langsam talwärts fließen', ['Seen im Hochgebirge', 'Schneefelder im Tal', 'Wolken am Berg'], '')
  ]);
  more('geografie', 'wirtschaft', [
    MC('Welcher Beruf gehört zum Primärsektor?', 'Bäuerin', ['Bankangestellter', 'Tischler', 'Lehrerin'], 'Primär = Rohstoffe gewinnen.'),
    MC('Welcher Betrieb gehört zum Sekundärsektor?', 'Eine Autofabrik', ['Ein Bauernhof', 'Ein Friseur', 'Ein Hotel'], 'Sekundär = Waren herstellen.'),
    MC('Welcher Sektor beschäftigt in Österreich die meisten Menschen?', 'Der Dienstleistungssektor (tertiär)', ['Die Landwirtschaft', 'Der Bergbau', 'Die Industrie'], ''),
    MC('Was ist besser für dein Budget?', 'Zuerst sparen, dann kaufen', ['Immer sofort alles kaufen', 'Geld ausleihen für Süßes', 'Nie aufschreiben'], ''),
    NUM('Du bekommst 12 € Taschengeld pro Woche und sparst ein Drittel. Wie viel Euro sparst du in 4 Wochen?', 16, '12 : 3 = 4 € pro Woche, 4 · 4 = 16 €.', '€'),
    MC('Welches Angebot ist günstiger?', '1 kg um 3 €', ['500 g um 2 €', '250 g um 1 €', '200 g um 0,80 €'], 'Pro kg: 3 €, 4 €, 4 €, 4 €.'),
    MC('Was ist Werbung vor allem?', 'Sie soll uns zum Kaufen bringen', ['Neutrale Information', 'Ein Geschenk', 'Eine Pflicht'], ''),
    MC('Was ist Tourismus?', 'Reisen und Urlaub als Wirtschaftszweig', ['Ein Sport', 'Ein Beruf in der Fabrik', 'Ein Bauernhof'], ''),
    MC('Welche Region lebt in Österreich besonders vom Wintertourismus?', 'Tirol', ['Wien', 'Burgenland', 'Das Weinviertel'], ''),
    MC('Was bedeutet „Import“?', 'Waren werden aus dem Ausland eingeführt', ['Waren werden ins Ausland verkauft', 'Waren werden weggeworfen', 'Waren werden selbst hergestellt'], ''),
    MC('Was ist ein Bedürfnis?', 'Etwas, das man zum Leben braucht', ['Etwas Luxuriöses', 'Eine Werbung', 'Ein Hobby'], ''),
    MC('Wie nennt man Geld, das man für später zurücklegt?', 'Ersparnisse', ['Schulden', 'Steuern', 'Rabatt'], ''),
    MC('Was sind Schulden?', 'Geld, das man jemandem zurückzahlen muss', ['Geld, das man geschenkt bekommt', 'Gespartes Geld', 'Taschengeld'], ''),
    MC('Was ist ein fairer Handel (Fairtrade)?', 'Produzenten bekommen einen gerechten Preis', ['Alles ist gratis', 'Nur reiche Länder verdienen', 'Waren werden getauscht'], '')
  ]);

  /* ---------- Biologie ---------- */
  more('biologie', 'wirbeltiere', [
    MC('Welches Tier ist ein Säugetier, obwohl es im Meer lebt?', 'Der Delfin', ['Der Hai', 'Der Thunfisch', 'Der Hering'], ''),
    MC('Welches Säugetier kann fliegen?', 'Die Fledermaus', ['Der Pinguin', 'Das Eichhörnchen', 'Der Maulwurf'], ''),
    MC('Welcher Vogel kann nicht fliegen?', 'Der Strauß', ['Die Amsel', 'Der Adler', 'Die Schwalbe'], ''),
    MC('Wie halten Reptilien ihre Körpertemperatur?', 'Sie sind wechselwarm und wärmen sich in der Sonne.', ['Sie sind gleichwarm wie wir.', 'Sie haben ein Fell.', 'Sie schwitzen.'], ''),
    MC('Welche Haut haben Amphibien?', 'Feuchte, nackte Haut', ['Schuppen', 'Federn', 'Fell'], ''),
    MC('Welche Tiere sind gleichwarm?', 'Säugetiere und Vögel', ['Fische und Reptilien', 'Amphibien und Fische', 'Nur Fische'], ''),
    MC('Was hilft dem Fisch, im Wasser zu schweben?', 'Die Schwimmblase', ['Die Kiemen', 'Die Flossen allein', 'Die Schuppen'], ''),
    MC('Wie nennt man ein Säugetier, das Fleisch frisst?', 'Fleischfresser (z. B. Wolf)', ['Pflanzenfresser (z. B. Kuh)', 'Allesfresser (z. B. Schwein)', 'Wiederkäuer'], ''),
    MC('Welches Tier ist ein Wiederkäuer?', 'Die Kuh', ['Das Pferd', 'Der Hund', 'Das Schwein'], ''),
    MC('Welches Gebiss hat ein Raubtier wie die Katze?', 'Große Eckzähne zum Festhalten der Beute', ['Nur flache Mahlzähne', 'Gar keine Zähne', 'Einen Schnabel'], ''),
    MC('Wo legen Frösche ihren Laich ab?', 'Im Wasser', ['In der Erde', 'Auf Bäumen', 'In Nestern'], ''),
    MC('Welches Tier gehört zu den Reptilien?', 'Die Schildkröte', ['Der Molch', 'Die Kröte', 'Der Lachs'], ''),
    MC('Wozu dient das Gefieder der Vögel auch?', 'Zum Wärmen', ['Zum Atmen', 'Zum Fressen', 'Zum Hören'], ''),
    MC('Was haben alle Wirbeltiere gemeinsam?', 'Eine Wirbelsäule', ['Ein Fell', 'Flügel', 'Kiemen'], '')
  ]);
  more('biologie', 'pflanzen', [
    MC('Welche Aufgabe hat der Stängel (Spross)?', 'Er trägt die Pflanze und transportiert Wasser und Nährstoffe.', ['Er macht Samen.', 'Er nimmt Licht auf.', 'Er lockt Insekten an.'], ''),
    MC('Welcher Stoff macht die Blätter grün?', 'Chlorophyll (Blattgrün)', ['Sauerstoff', 'Zucker', 'Wasser'], ''),
    MC('Was stellt die Pflanze bei der Fotosynthese her?', 'Traubenzucker', ['Salz', 'Eiweiß aus Fleisch', 'Kohlenstoffdioxid'], ''),
    MC('Wie wird der Samen des Löwenzahns verbreitet?', 'Durch den Wind', ['Durch Wasser', 'Durch Ameisen', 'Durch Herausschleudern'], ''),
    MC('Wie werden Kletten verbreitet?', 'Sie bleiben im Fell von Tieren hängen.', ['Durch den Wind', 'Sie schwimmen.', 'Sie werden gefressen.'], ''),
    MC('Was ist ein Nadelbaum, der im Winter seine Nadeln verliert?', 'Die Lärche', ['Die Fichte', 'Die Tanne', 'Die Kiefer'], ''),
    MC('Welcher Teil der Blüte enthält den Blütenstaub (Pollen)?', 'Die Staubblätter', ['Die Kelchblätter', 'Die Wurzel', 'Der Fruchtknoten'], ''),
    MC('Wo entstehen die Samen?', 'Im Fruchtknoten', ['In den Blättern', 'In der Wurzel', 'Im Stängel'], ''),
    MC('Was braucht ein Samen zum Keimen?', 'Wasser, Wärme und Luft', ['Nur Licht', 'Nur Erde', 'Dünger und Dunkelheit'], ''),
    MC('Welche Pflanze ist ein Frühblüher?', 'Das Schneeglöckchen', ['Die Sonnenblume', 'Die Herbstzeitlose', 'Der Mais'], ''),
    MC('Wie überdauern Frühblüher den Winter?', 'Mit Zwiebeln oder Knollen im Boden', ['Als grüne Blätter im Schnee', 'Gar nicht', 'Als Blüten'], ''),
    MC('Warum sind Bienen für viele Pflanzen wichtig?', 'Sie bestäuben die Blüten.', ['Sie gießen die Pflanzen.', 'Sie fressen Schädlinge.', 'Sie düngen den Boden.'], ''),
    MC('Welches Gas nimmt die Pflanze über die Blätter auf?', 'Kohlenstoffdioxid', ['Sauerstoff', 'Stickstoff', 'Helium'], ''),
    MC('Welche Frucht ist eine Steinfrucht?', 'Die Kirsche', ['Die Erdbeere', 'Die Banane', 'Die Weintraube'], '')
  ]);
  more('biologie', 'lebensraum', [
    MC('Was ist ein Konsument in der Nahrungskette?', 'Ein Tier, das Pflanzen oder andere Tiere frisst', ['Eine Pflanze', 'Ein Stein', 'Die Sonne'], ''),
    MC('Wer zersetzt tote Pflanzen und Tiere zu Humus?', 'Destruenten wie Pilze, Bakterien und Regenwürmer', ['Füchse', 'Vögel', 'Bäume'], ''),
    MC('Was ist ein Nahrungsnetz?', 'Viele verbundene Nahrungsketten', ['Ein Fischernetz', 'Eine einzelne Kette', 'Ein Spinnennetz'], ''),
    MC('Wie überwintert ein Eichhörnchen?', 'Mit Winterruhe – es wacht auf und frisst Vorräte', ['Mit Winterstarre', 'Es fliegt in den Süden', 'Es hält durchgehend Winterschlaf'], ''),
    MC('Welches Tier fällt im Winter in Winterstarre?', 'Der Frosch', ['Der Igel', 'Das Reh', 'Der Fuchs'], 'Wechselwarme Tiere erstarren.'),
    MC('Welche Schicht im Wald ist ganz oben?', 'Die Baumschicht', ['Die Moosschicht', 'Die Krautschicht', 'Die Strauchschicht'], ''),
    MC('Welches Tier lebt in der Bodenschicht des Waldes?', 'Der Regenwurm', ['Der Specht', 'Das Eichhörnchen', 'Der Bussard'], ''),
    MC('Warum ist eine Wiese mit vielen Blumen wertvoll?', 'Viele Insekten finden dort Nahrung.', ['Weil man sie oft mähen muss', 'Weil dort keine Tiere leben', 'Sie ist nicht wertvoll.'], ''),
    MC('Wie atmen Fische im Teich?', 'Sie nehmen Sauerstoff aus dem Wasser über die Kiemen auf.', ['Sie atmen Luft an der Oberfläche mit der Lunge.', 'Gar nicht.', 'Über die Flossen.'], ''),
    MC('Welcher Vogel bleibt im Winter bei uns?', 'Die Kohlmeise', ['Der Storch', 'Die Schwalbe', 'Der Kuckuck'], ''),
    MC('Was passiert, wenn in einem Wald alle Füchse verschwinden?', 'Es gibt mehr Mäuse und Hasen.', ['Es gibt weniger Mäuse.', 'Nichts ändert sich.', 'Die Bäume wachsen nicht mehr.'], ''),
    MC('Was ist ein Lebensraum?', 'Ein Ort, an dem Tiere und Pflanzen leben, z. B. ein Teich', ['Ein Zoo', 'Ein Zimmer', 'Ein Bild'], ''),
    MC('Welche Anpassung hat der Schneehase für den Winter?', 'Er bekommt ein weißes Fell.', ['Er wird grün.', 'Er verliert sein Fell.', 'Er fliegt weg.'], ''),
    MC('Wo leben Libellenlarven?', 'Im Wasser', ['In der Erde', 'In Baumhöhlen', 'In der Luft'], '')
  ]);
  more('biologie', 'umwelt', [
    MC('Wohin gehört ein leerer Joghurtbecher?', 'In die gelbe Tonne (Kunststoffverpackung)', ['In den Biomüll', 'Ins Altpapier', 'Ins Altglas'], ''),
    MC('Wohin gehören alte Batterien?', 'Zur Problemstoffsammlung oder zurück ins Geschäft', ['In den Restmüll', 'In den Biomüll', 'In die Toilette'], ''),
    MC('Was heißt Recycling?', 'Aus Altstoffen neue Produkte machen', ['Müll verbrennen', 'Müll vergraben', 'Mehr kaufen'], ''),
    MC('Welches Verkehrsmittel ist am klimafreundlichsten?', 'Das Fahrrad', ['Das Auto', 'Das Flugzeug', 'Das Motorrad'], ''),
    MC('Welche Energiequelle ist erneuerbar?', 'Sonnenenergie', ['Erdöl', 'Kohle', 'Erdgas'], ''),
    MC('Warum ist Plastik im Meer gefährlich?', 'Tiere fressen es oder verfangen sich darin.', ['Es löst sich sofort auf.', 'Es macht das Wasser sauber.', 'Es ist ungefährlich.'], ''),
    MC('Welches Obst kaufst du im Winter in Österreich saisonal?', 'Äpfel aus dem Lager', ['Frische Erdbeeren', 'Kirschen', 'Marillen'], ''),
    MC('Was ist eine Rote Liste?', 'Ein Verzeichnis gefährdeter Tier- und Pflanzenarten', ['Eine Einkaufsliste', 'Eine Liste von Feuerwehren', 'Eine Speisekarte'], ''),
    MC('Welches Tier ist in Österreich streng geschützt?', 'Der Feuersalamander', ['Die Hausmaus', 'Die Stubenfliege', 'Die Taube'], ''),
    MC('Was bedeutet „nachhaltig“?', 'So handeln, dass auch später noch genug für alle da ist', ['Möglichst schnell verbrauchen', 'Sehr teuer kaufen', 'Alles wegwerfen'], ''),
    MC('Wie sparst du zu Hause Strom?', 'Licht ausschalten, wenn niemand im Raum ist', ['Fenster offen lassen bei Heizung', 'Geräte immer auf Standby lassen', 'Den Kühlschrank offen lassen'], ''),
    MC('Was verstärkt den Treibhauseffekt?', 'Das Verbrennen von Kohle, Öl und Gas', ['Bäume pflanzen', 'Radfahren', 'Regen'], ''),
    MC('Was ist ein Nationalpark?', 'Ein großes Schutzgebiet für die Natur', ['Ein Vergnügungspark', 'Ein Parkplatz', 'Ein Stadtpark mit Spielplatz'], ''),
    MC('Welcher Nationalpark liegt teilweise in Wien?', 'Donau-Auen', ['Hohe Tauern', 'Kalkalpen', 'Gesäuse'], '')
  ]);
  /* ---------- Physik ---------- */
  more('physik', 'messen', [
    NUM('Wie viele Zentimeter sind 3,5 m?', 350, '1 m = 100 cm.', 'cm'),
    NUM('Wie viele Gramm sind 2,4 kg?', 2400, '1 kg = 1000 g.', 'g'),
    NUM('Wie viele Milliliter sind 1,5 l?', 1500, '1 l = 1000 ml.', 'ml'),
    NUM('Wie viele Sekunden sind 4 Minuten?', 240, '4 · 60 = 240.', 's'),
    MC('Womit misst man die Masse?', 'Mit einer Waage', ['Mit einem Lineal', 'Mit einem Thermometer', 'Mit einer Uhr'], ''),
    MC('Womit misst man ein Flüssigkeitsvolumen genau?', 'Mit einem Messzylinder', ['Mit einer Waage', 'Mit einem Maßband', 'Mit einer Stoppuhr'], ''),
    MC('Was ist die Grundeinheit der Zeit?', 'Die Sekunde', ['Die Stunde', 'Der Tag', 'Die Minute'], ''),
    MC('Was ist die Grundeinheit der Länge?', 'Der Meter', ['Der Zentimeter', 'Der Kilometer', 'Die Meile'], ''),
    MC('Warum misst man mehrmals und bildet den Mittelwert?', 'Um Messfehler auszugleichen', ['Weil es Spaß macht', 'Weil ein Messgerät nie stimmt', 'Um Zeit zu sparen'], ''),
    MC('Wie bestimmt man das Volumen eines Steins?', 'Man taucht ihn in Wasser und misst, wie viel es steigt.', ['Man wiegt ihn.', 'Man misst nur die Länge.', 'Man schätzt ihn.'], ''),
    MC('Was ist größer: 1 dm³ oder 1 l?', 'Beide sind gleich groß.', ['1 dm³', '1 l', 'Man kann das nicht vergleichen.'], ''),
    MC('Welche Einheit passt zur Masse eines Elefanten?', 'Tonnen', ['Gramm', 'Milligramm', 'Liter'], ''),
    MC('Wie liest man einen Messzylinder richtig ab?', 'Auf Augenhöhe am unteren Rand der Wasserwölbung', ['Von oben schräg', 'Von unten', 'Am obersten Wassertropfen'], ''),
    MC('Was bedeutet die Vorsilbe „Kilo“?', 'Tausend', ['Hundert', 'Zehn', 'Ein Tausendstel'], '')
  ]);
  more('physik', 'waerme', [
    MC('Warum hat eine Thermoskanne doppelte Wände?', 'Die Luftleere dazwischen leitet Wärme kaum.', ['Damit sie schwerer ist', 'Damit sie schöner aussieht', 'Damit mehr hineinpasst'], ''),
    MC('Welcher Stoff leitet Wärme gut?', 'Metall', ['Holz', 'Styropor', 'Wolle'], ''),
    MC('Welcher Stoff ist ein guter Wärmedämmer?', 'Wolle', ['Kupfer', 'Aluminium', 'Eisen'], ''),
    MC('Wie gelangt die Wärme der Sonne zur Erde?', 'Durch Wärmestrahlung', ['Durch Wärmeleitung', 'Durch Strömung', 'Durch Kabel'], ''),
    MC('Warum steigt warme Luft nach oben?', 'Sie ist leichter (weniger dicht) als kalte Luft.', ['Sie ist schwerer.', 'Der Wind drückt sie.', 'Sie wird angezogen.'], ''),
    MC('Wie nennt man den Übergang von flüssig zu fest?', 'Erstarren', ['Schmelzen', 'Verdampfen', 'Kondensieren'], ''),
    MC('Wie nennt man den Übergang von gasförmig zu flüssig?', 'Kondensieren', ['Erstarren', 'Schmelzen', 'Sublimieren'], 'Beispiel: beschlagener Spiegel.'),
    MC('Was passiert mit den meisten Stoffen beim Erwärmen?', 'Sie dehnen sich aus.', ['Sie schrumpfen.', 'Sie werden schwerer.', 'Nichts.'], ''),
    MC('Warum haben Brücken Dehnungsfugen?', 'Weil sich das Material bei Hitze ausdehnt', ['Damit Wasser abfließt', 'Als Verzierung', 'Damit sie leichter sind'], ''),
    MC('Was ist die Körpertemperatur eines gesunden Menschen ungefähr?', '37 °C', ['30 °C', '42 °C', '25 °C'], ''),
    MC('Warum fühlt sich Metall kälter an als Holz bei gleicher Temperatur?', 'Metall leitet die Wärme schneller von der Hand weg.', ['Metall ist wirklich kälter.', 'Holz ist immer warm.', 'Metall ist nass.'], ''),
    MC('Welche Wärmeübertragung passiert beim Heizkörper im Zimmer vor allem?', 'Wärmeströmung (warme Luft zirkuliert)', ['Wärmeleitung durch die Wand', 'Nur Strahlung der Sonne', 'Gar keine'], ''),
    MC('Was ist an einem heißen Sommertag im Auto besonders gefährlich?', 'Die Temperatur steigt sehr schnell stark an.', ['Es wird kalt.', 'Die Luft wird frischer.', 'Nichts.'], ''),
    MC('Womit misst man die Temperatur?', 'Mit einem Thermometer', ['Mit einem Barometer', 'Mit einer Waage', 'Mit einem Lineal'], '')
  ]);
  more('physik', 'licht', [
    MC('Welche Lichtquelle leuchtet selbst?', 'Die Sonne', ['Der Mond', 'Ein Spiegel', 'Eine weiße Wand'], ''),
    MC('Warum sehen wir den Mond?', 'Er wirft das Sonnenlicht zurück.', ['Er leuchtet selbst.', 'Er brennt.', 'Er ist elektrisch.'], ''),
    MC('Wie breitet sich Licht aus?', 'Geradlinig in alle Richtungen', ['Nur im Kreis', 'Nur nach oben', 'Gar nicht im Weltall'], ''),
    MC('Wann entsteht ein Schatten?', 'Wenn ein lichtundurchlässiger Körper Licht abhält', ['Wenn es regnet', 'Wenn Licht durch Glas geht', 'Nur in der Nacht'], ''),
    MC('Was passiert mit dem Schatten, wenn die Lampe näher zum Gegenstand kommt?', 'Der Schatten wird größer.', ['Er wird kleiner.', 'Er verschwindet.', 'Er bleibt gleich.'], ''),
    MC('Was ist eine Mondfinsternis?', 'Der Mond liegt im Schatten der Erde.', ['Der Mond verdeckt die Sonne.', 'Der Mond geht nicht auf.', 'Wolken verdecken den Mond.'], ''),
    MC('Was ist eine Sonnenfinsternis?', 'Der Mond schiebt sich vor die Sonne.', ['Die Erde verdeckt den Mond.', 'Die Sonne geht aus.', 'Es ist Nacht.'], ''),
    MC('Welcher Stoff ist durchsichtig?', 'Klares Glas', ['Holz', 'Milchglas', 'Karton'], ''),
    MC('Welcher Stoff ist durchscheinend?', 'Butterbrotpapier', ['Fensterglas', 'Metall', 'Stein'], ''),
    NUM('Licht ist ungefähr 300 000 km pro Sekunde schnell. Wie viele km legt es in 2 Sekunden zurück?', 600000, '2 · 300 000 km.', 'km'),
    MC('Welche Linse sammelt Licht (z. B. Lupe)?', 'Eine Sammellinse (nach außen gewölbt)', ['Eine Zerstreuungslinse', 'Ein flacher Spiegel', 'Ein Prisma'], ''),
    MC('Wie heißt die Öffnung im Auge, durch die Licht fällt?', 'Pupille', ['Netzhaut', 'Linse', 'Iris'], ''),
    MC('Warum sieht ein Apfel rot aus?', 'Er wirft vor allem rotes Licht zurück.', ['Er schluckt rotes Licht.', 'Er leuchtet selbst rot.', 'Weil er reif ist.'], ''),
    MC('Warum soll man nie direkt in die Sonne schauen?', 'Das Licht kann die Netzhaut dauerhaft schädigen.', ['Weil man dann niest', 'Weil es verboten ist', 'Weil die Sonne dann verschwindet'], '')
  ]);
  more('physik', 'schall', [
    MC('Wie entsteht Schall?', 'Durch Schwingungen eines Körpers', ['Durch Licht', 'Durch Wärme', 'Durch Magnetismus'], ''),
    MC('Wodurch kann sich Schall NICHT ausbreiten?', 'Durch den luftleeren Raum (Vakuum)', ['Durch Luft', 'Durch Wasser', 'Durch Holz'], ''),
    NUM('Schall ist in der Luft etwa 340 m pro Sekunde schnell. Wie weit ist ein Gewitter entfernt, wenn der Donner 3 Sekunden nach dem Blitz kommt?', 1020, '3 · 340 m = 1020 m, also etwa 1 km.', 'm'),
    MC('In welchem Stoff ist Schall am schnellsten?', 'In Stahl', ['In Luft', 'Im Vakuum', 'In Wasser'], 'Feste Stoffe leiten Schall am schnellsten.'),
    MC('Was bestimmt die Tonhöhe?', 'Die Frequenz (Schwingungen pro Sekunde)', ['Die Lautstärke', 'Die Farbe', 'Die Temperatur'], ''),
    MC('In welcher Einheit misst man die Frequenz?', 'Hertz (Hz)', ['Dezibel (dB)', 'Meter', 'Grad'], ''),
    MC('Was passiert, wenn eine Gitarrensaite kürzer gegriffen wird?', 'Der Ton wird höher.', ['Der Ton wird tiefer.', 'Der Ton wird leiser.', 'Nichts.'], ''),
    MC('Welches Tier hört Ultraschall?', 'Die Fledermaus', ['Die Kuh', 'Der Goldfisch', 'Die Schnecke'], ''),
    MC('Was ist Lärm?', 'Schall, der stört oder krank machen kann', ['Jede Musik', 'Nur leise Töne', 'Licht'], ''),
    MC('Wie schützt du dein Gehör?', 'Lautstärke bei Kopfhörern niedrig halten', ['Musik immer voll aufdrehen', 'Neben Lautsprechern stehen', 'Gar nicht nötig'], ''),
    MC('Welcher Teil des Ohres schwingt zuerst, wenn Schall ankommt?', 'Das Trommelfell', ['Die Hörschnecke', 'Der Hörnerv', 'Die Ohrmuschel'], ''),
    MC('Warum hört man den Donner später, als man den Blitz sieht?', 'Licht ist viel schneller als Schall.', ['Der Donner kommt von woanders.', 'Schall ist schneller als Licht.', 'Weil die Ohren langsam sind.'], ''),
    MC('Was ist ein Schalldämpfer im Alltag?', 'Weiche Stoffe wie Teppiche und Vorhänge', ['Glasscheiben', 'Fliesen', 'Metallwände'], ''),
    MC('Welches Instrument erzeugt Töne durch eine schwingende Luftsäule?', 'Die Flöte', ['Die Trommel', 'Die Geige', 'Das Xylophon'], '')
  ]);

  /* ---------- Digitale Grundbildung ---------- */
  more('digital', 'geraete', [
    MC('Welches Gerät ist ein Eingabegerät?', 'Die Tastatur', ['Der Bildschirm', 'Der Drucker', 'Der Lautsprecher'], ''),
    MC('Welches Gerät ist ein Ausgabegerät?', 'Der Drucker', ['Die Maus', 'Das Mikrofon', 'Der Scanner'], ''),
    MC('Was ist das „Gehirn“ des Computers?', 'Der Prozessor (CPU)', ['Die Maus', 'Der Bildschirm', 'Das Netzteil'], ''),
    MC('Was ist der Arbeitsspeicher (RAM)?', 'Ein schneller Speicher, der beim Ausschalten gelöscht wird', ['Eine Festplatte für immer', 'Ein Drucker', 'Ein Kabel'], ''),
    MC('Was ist größer?', '1 Gigabyte', ['1 Megabyte', '1 Kilobyte', '1 Byte'], ''),
    MC('Was ist ein Betriebssystem?', 'Die Grundsoftware, die den Computer steuert (z. B. Windows)', ['Ein Spiel', 'Ein Drucker', 'Eine Webseite'], ''),
    MC('Was ist eine App?', 'Ein Anwendungsprogramm, z. B. auf dem Handy', ['Ein Kabel', 'Ein Teil des Bildschirms', 'Eine Tastatur'], ''),
    MC('Was ist ein Router?', 'Ein Gerät, das Geräte mit dem Internet verbindet', ['Ein Drucker', 'Eine Maus', 'Ein Spiel'], ''),
    MC('Was ist WLAN?', 'Ein Funknetz ohne Kabel', ['Ein Kabel', 'Ein Programm', 'Ein Bildschirm'], ''),
    MC('Was ist eine Cloud?', 'Speicher auf Servern im Internet', ['Eine Wolke am Himmel', 'Ein USB-Stick', 'Ein Bildschirm'], ''),
    MC('Was ist Hardware?', 'Alle Teile des Computers, die man anfassen kann', ['Alle Programme', 'Das Internet', 'Ein Passwort'], ''),
    MC('Was ist Software?', 'Programme und Apps', ['Die Tastatur', 'Das Gehäuse', 'Die Maus'], ''),
    MC('Welches Gerät ist ein Speichermedium?', 'Ein USB-Stick', ['Ein Lautsprecher', 'Eine Webcam', 'Ein Mikrofon'], ''),
    MC('Was macht ein Scanner?', 'Er macht aus Papier eine digitale Datei.', ['Er druckt aus.', 'Er spielt Musik.', 'Er lädt den Akku.'], '')
  ]);
  more('digital', 'sicherheit', [
    MC('Welches Passwort ist am sichersten?', 'Bl4u!Mond-Kakao_7', ['123456', 'passwort', 'jonas2013'], 'Lang und mit verschiedenen Zeichen.'),
    MC('Was solltest du NICHT online teilen?', 'Deine Adresse und Telefonnummer', ['Dein Lieblingsbuch', 'Ein Bild deiner Zeichnung', 'Deine Lieblingsfarbe'], ''),
    MC('Was ist Phishing?', 'Gefälschte Nachrichten, die Passwörter oder Daten stehlen wollen', ['Ein Angelspiel', 'Ein Virenschutz', 'Ein Chat mit Freunden'], ''),
    MC('Was tust du, wenn dich jemand online beleidigt?', 'Nicht antworten, Beweise sichern (Screenshot) und Erwachsenen Bescheid sagen', ['Zurück beleidigen', 'Das Handy wegwerfen', 'Es niemandem sagen'], ''),
    MC('Was ist Cybermobbing?', 'Jemanden über das Internet absichtlich fertigmachen', ['Ein Computerspiel', 'Ein Virus', 'Eine App zum Lernen'], ''),
    MC('Was ist eine Zwei-Faktor-Authentifizierung?', 'Neben dem Passwort braucht man noch einen zweiten Code.', ['Zwei Passwörter auf einem Zettel', 'Zwei Bildschirme', 'Zwei Benutzer'], ''),
    MC('Was ist ein Virus am Computer?', 'Ein Schadprogramm, das sich verbreitet', ['Eine Krankheit vom Bildschirm', 'Ein Update', 'Ein Spiel'], ''),
    MC('Darfst du Fotos von anderen einfach ins Internet stellen?', 'Nein, nur wenn sie zustimmen', ['Ja, immer', 'Ja, wenn sie lustig sind', 'Ja, wenn sie in deiner Klasse sind'], 'Recht am eigenen Bild.'),
    MC('Was ist ein Update?', 'Eine Aktualisierung, die oft Sicherheitslücken schließt', ['Ein Virus', 'Ein neues Gerät', 'Ein Passwort'], ''),
    MC('Wie erkennst du oft eine unsichere Webseite?', 'Kein Schloss und kein „https“ in der Adressleiste', ['Viele Bilder', 'Bunte Farben', 'Eine lange Adresse'], ''),
    MC('Was solltest du tun, bevor du eine App installierst?', 'Prüfen, welche Berechtigungen sie verlangt', ['Gar nichts', 'Sofort alle Berechtigungen erlauben', 'Das Passwort teilen'], ''),
    MC('Ein Unbekannter will sich mit dir allein treffen. Was tust du?', 'Ablehnen und sofort Erwachsenen Bescheid sagen', ['Hingehen', 'Heimlich hingehen', 'Die Adresse schicken'], ''),
    MC('Was ist ein digitaler Fußabdruck?', 'Alle Spuren, die du im Internet hinterlässt', ['Ein Foto deines Fußes', 'Ein Schrittzähler', 'Ein Passwort'], ''),
    MC('Ab welchem Alter darf man in Österreich ohne Zustimmung der Eltern in sozialen Netzwerken Daten freigeben?', 'Ab 14', ['Ab 10', 'Ab 18', 'Ab 6'], '')
  ]);
  more('digital', 'office', [
    MC('Mit welcher Tastenkombination machst du einen Schritt rückgängig?', 'Strg + Z', ['Strg + C', 'Strg + V', 'Strg + P'], ''),
    MC('Mit welcher Tastenkombination speicherst du?', 'Strg + S', ['Strg + A', 'Strg + X', 'Strg + Z'], ''),
    MC('Was macht Strg + A?', 'Alles markieren', ['Alles löschen', 'Ausschneiden', 'Drucken'], ''),
    MC('Was macht Strg + X?', 'Ausschneiden', ['Kopieren', 'Einfügen', 'Speichern'], ''),
    MC('Mit welchem Programm erstellt man am besten eine Präsentation?', 'Ein Präsentationsprogramm (z. B. PowerPoint)', ['Ein Rechenblatt', 'Ein Browser', 'Ein Taschenrechner'], ''),
    MC('Wie beginnt in einer Tabellenkalkulation jede Formel?', 'Mit =', ['Mit +', 'Mit #', 'Mit ?'], ''),
    MC('Was berechnet =MITTELWERT(A1:A4)?', 'Den Durchschnitt der Zahlen in A1 bis A4', ['Die Summe', 'Die größte Zahl', 'Die Anzahl'], ''),
    MC('Was ist eine gute Regel für Präsentationsfolien?', 'Wenig Text, große Schrift, passende Bilder', ['Möglichst viel Text', 'Ganz kleine Schrift', 'Jede Folie andere Schriftarten'], ''),
    MC('Welches Diagramm passt für eine Entwicklung über die Zeit (z. B. Temperatur pro Monat)?', 'Ein Liniendiagramm', ['Ein Kreisdiagramm', 'Ein Foto', 'Eine Tabelle ohne Zahlen'], ''),
    MC('Was ist ein Ordner am Computer?', 'Ein Behälter, um Dateien zu sortieren', ['Ein Programm', 'Ein Virus', 'Ein Drucker'], ''),
    MC('Was zeigt die Dateiendung .docx?', 'Ein Textdokument', ['Ein Bild', 'Ein Video', 'Ein Musikstück'], ''),
    MC('Was ist eine Quelle bei einem Referat?', 'Woher die Information oder das Bild stammt', ['Ein Wasserhahn', 'Die Überschrift', 'Die Schriftart'], ''),
    NUM('In A1 steht 4, in A2 steht 6. Was ergibt =A1*A2?', 24, '4 · 6 = 24.'),
    MC('Wie macht man ein Wort fett?', 'Markieren und auf das Symbol „F“ (fett) klicken', ['Doppelt tippen', 'Mit Strg + Z', 'Gar nicht möglich'], '')
  ]);
  more('digital', 'algorithmen', [
    MC('Was ist ein Algorithmus?', 'Eine genaue Schritt-für-Schritt-Anleitung', ['Ein Computer', 'Ein Spiel', 'Ein Passwort'], ''),
    MC('Welches Alltagsbeispiel ist ein Algorithmus?', 'Ein Kochrezept', ['Ein Bild', 'Ein Lied ohne Text', 'Ein Stein'], ''),
    MC('Was ist eine Verzweigung (wenn – dann)?', 'Je nach Bedingung passiert etwas anderes.', ['Etwas wiederholt sich.', 'Das Programm endet.', 'Ein Fehler'], ''),
    MC('„Wenn es regnet, dann nimm einen Schirm.“ Was ist das?', 'Eine Bedingung (Verzweigung)', ['Eine Schleife', 'Eine Variable', 'Ein Fehler'], ''),
    MC('Was ist eine Variable?', 'Ein Speicherplatz mit Namen für einen Wert', ['Ein Bildschirm', 'Ein Fehler', 'Ein Kabel'], ''),
    NUM('Ein Roboter geht 4-mal: „2 Schritte vor“. Wie viele Schritte geht er insgesamt?', 8, '4 · 2 = 8.'),
    NUM('Startwert x = 3. Die Schleife „x = x · 2“ läuft 3-mal. Welchen Wert hat x am Ende?', 24, '3 → 6 → 12 → 24.'),
    MC('Wie zeichnet eine Figur ein Quadrat?', '4-mal wiederholen: 1 Schritt gehen, um 90° drehen', ['3-mal: gehen, 120° drehen', '4-mal: gehen, 45° drehen', 'Einmal gehen'], ''),
    MC('Was bedeutet „Debuggen“?', 'Fehler im Programm suchen und beheben', ['Ein Programm löschen', 'Insekten fangen', 'Ein Programm starten'], ''),
    MC('Was ist ein Binärcode?', 'Eine Darstellung nur mit 0 und 1', ['Eine Sprache mit Buchstaben', 'Ein Passwort', 'Ein Virus'], ''),
    NUM('Welche Zahl ist 101 im Binärsystem?', 5, '1·4 + 0·2 + 1·1 = 5.'),
    MC('Warum muss ein Algorithmus eindeutig sein?', 'Damit ein Computer genau weiß, was zu tun ist', ['Damit er lustig ist', 'Damit er lang ist', 'Er muss nicht eindeutig sein'], ''),
    MC('Was ist eine Endlosschleife?', 'Eine Schleife, die nie aufhört', ['Eine Schleife mit 1 Durchlauf', 'Ein Programmende', 'Ein Bild'], ''),
    MC('Welche Reihenfolge stimmt beim Zähneputzen-Algorithmus?', 'Zahnpasta auf die Bürste – putzen – ausspülen', ['Ausspülen – putzen – Zahnpasta', 'Putzen – Zahnpasta – ausspülen', 'Ausspülen – Zahnpasta – putzen'], '')
  ]);

  /* ---------- Kreativ & Bewegung ---------- */
  more('kreativ', 'musik', [
    MC('Wie viele Linien hat ein Notensystem?', '5', ['4', '6', '3'], ''),
    MC('Wie viele Schläge dauert eine halbe Note im 4/4-Takt?', '2', ['1', '4', '3'], ''),
    MC('Wie viele Viertelnoten passen in einen 3/4-Takt?', '3', ['4', '2', '6'], ''),
    MC('Welcher Tanz steht im 3/4-Takt?', 'Der Walzer', ['Der Marsch', 'Der Rock ’n’ Roll', 'Der Tango'], ''),
    MC('Was bedeutet „forte“ (f)?', 'Laut', ['Leise', 'Schnell', 'Langsam'], ''),
    MC('Was bedeutet „piano“ (p)?', 'Leise', ['Laut', 'Klavier spielen', 'Schnell'], ''),
    MC('Zu welcher Instrumentengruppe gehört die Trompete?', 'Blechblasinstrumente', ['Holzblasinstrumente', 'Streichinstrumente', 'Schlaginstrumente'], ''),
    MC('Zu welcher Instrumentengruppe gehört die Klarinette?', 'Holzblasinstrumente', ['Blechblasinstrumente', 'Saiteninstrumente', 'Tasteninstrumente'], ''),
    MC('Welcher Komponist wurde in Salzburg geboren?', 'Wolfgang Amadeus Mozart', ['Ludwig van Beethoven', 'Johann Sebastian Bach', 'Antonio Vivaldi'], ''),
    MC('Wer komponierte den Walzer „An der schönen blauen Donau“?', 'Johann Strauss (Sohn)', ['Mozart', 'Haydn', 'Schubert'], ''),
    MC('Welcher Notenschlüssel wird für hohe Stimmen verwendet?', 'Der Violinschlüssel', ['Der Bassschlüssel', 'Der Hausschlüssel', 'Der Altschlüssel'], ''),
    MC('Was ist ein Kanon?', 'Ein Lied, bei dem Gruppen zeitversetzt dasselbe singen', ['Ein lauter Knall', 'Ein Soloinstrument', 'Ein Tanz'], ''),
    MC('Was ist der Refrain?', 'Der Kehrvers, der sich wiederholt', ['Die erste Strophe', 'Das Ende', 'Ein Instrument'], ''),
    MC('Wie heißt die österreichische Bundeshymne am Beginn?', '„Land der Berge, Land am Strome“', ['„Hoch auf dem gelben Wagen“', '„Alle Vögel sind schon da“', '„Kommt ein Vogel geflogen“'], '')
  ]);
  more('kreativ', 'kunst', [
    MC('Welche Farben sind Grundfarben (beim Malen)?', 'Gelb, Rot (Magenta) und Blau (Cyan)', ['Grün, Orange und Violett', 'Schwarz und Weiß', 'Braun, Grau und Rosa'], ''),
    MC('Was entsteht aus Blau und Gelb?', 'Grün', ['Orange', 'Violett', 'Braun'], ''),
    MC('Was entsteht aus Rot und Blau?', 'Violett', ['Grün', 'Orange', 'Gelb'], ''),
    MC('Welche Farbe ist die Komplementärfarbe (Gegenfarbe) zu Rot?', 'Grün', ['Blau', 'Gelb', 'Orange'], ''),
    MC('Welche Farben gelten als „kalt“?', 'Blau und Türkis', ['Rot und Orange', 'Gelb und Rot', 'Braun und Orange'], ''),
    MC('Was ist ein Porträt?', 'Ein Bild einer Person', ['Ein Landschaftsbild', 'Ein Bild von Obst', 'Ein Muster'], ''),
    MC('Was ist ein Stillleben?', 'Ein Bild von unbewegten Dingen wie Obst oder Vasen', ['Ein Bild von Tieren in Bewegung', 'Ein Selbstporträt', 'Eine Skulptur'], ''),
    MC('Was ist eine Skulptur?', 'Ein dreidimensionales Kunstwerk', ['Ein flaches Bild', 'Ein Gedicht', 'Ein Lied'], ''),
    MC('Was bedeutet Perspektive in der Kunst?', 'Räumliche Tiefe auf einer flachen Fläche darstellen', ['Nur mit Schwarz malen', 'Ein Bild umdrehen', 'Ein Bild einrahmen'], ''),
    MC('Wie wirken Dinge, die weiter weg sind, auf einem Bild?', 'Kleiner und blasser', ['Größer und kräftiger', 'Gleich groß', 'Dunkler und größer'], ''),
    MC('Welcher Wiener Maler ist bekannt für „Der Kuss“ mit viel Gold?', 'Gustav Klimt', ['Pablo Picasso', 'Vincent van Gogh', 'Claude Monet'], ''),
    MC('Welcher Künstler gestaltete in Wien bunte, wellige Häuser?', 'Friedensreich Hundertwasser', ['Leonardo da Vinci', 'Albrecht Dürer', 'Rembrandt'], ''),
    MC('Was ist eine Collage?', 'Ein Bild aus aufgeklebten Materialien', ['Ein Bleistiftbild', 'Ein Foto', 'Eine Plastik aus Ton'], ''),
    MC('Was ist ein Kontrast?', 'Ein starker Unterschied, z. B. hell – dunkel', ['Ein Pinsel', 'Eine Farbe', 'Eine Leinwand'], '')
  ]);
  more('kreativ', 'technik', [
    MC('Welches Werkzeug nutzt man zum Sägen von dünnem Holz?', 'Die Laubsäge', ['Den Hammer', 'Die Zange', 'Den Schraubenzieher'], ''),
    MC('Womit glättet man Holzkanten?', 'Mit Schleifpapier', ['Mit Klebeband', 'Mit einer Schere', 'Mit Wasser'], ''),
    MC('Warum spannt man Werkstücke in einen Schraubstock?', 'Damit sie beim Arbeiten nicht verrutschen', ['Damit sie schöner werden', 'Um sie zu färben', 'Um sie zu wiegen'], ''),
    MC('Was trägt man beim Bohren zum Schutz?', 'Eine Schutzbrille', ['Handschuhe aus Wolle', 'Einen Schal', 'Gar nichts'], ''),
    MC('Welches Material ist ein Textil?', 'Baumwolle', ['Holz', 'Stahl', 'Glas'], ''),
    MC('Woher kommt Wolle?', 'Vom Schaf', ['Von der Baumwollpflanze', 'Aus Erdöl', 'Vom Seidenwurm'], ''),
    MC('Woher kommt Seide?', 'Von der Seidenraupe', ['Vom Schaf', 'Von der Kuh', 'Aus Holz'], ''),
    MC('Was ist ein Kreuzstich?', 'Ein Zierstich, bei dem sich zwei Stiche kreuzen', ['Eine Holzverbindung', 'Ein Werkzeug', 'Ein Fehler beim Nähen'], ''),
    MC('Was macht man mit einer Feile?', 'Metall oder Holz abtragen und glätten', ['Löcher bohren', 'Nägel einschlagen', 'Stoff schneiden'], ''),
    MC('Was ist eine Skizze?', 'Eine einfache Zeichnung als Plan', ['Ein fertiges Produkt', 'Ein Werkzeug', 'Ein Material'], ''),
    MC('Wofür verwendet man Holzleim?', 'Um Holzteile fest zu verbinden', ['Um Holz zu färben', 'Um Holz zu sägen', 'Um Holz zu schleifen'], ''),
    MC('Welches Material ist magnetisch?', 'Eisen', ['Holz', 'Kunststoff', 'Aluminium'], ''),
    MC('Was ist Recycling-Werken?', 'Aus Altmaterial Neues bauen', ['Nur neues Material kaufen', 'Müll verbrennen', 'Werkzeug wegwerfen'], ''),
    MC('Welche Verbindung ist lösbar?', 'Eine Schraubverbindung', ['Eine Klebeverbindung', 'Eine Nietverbindung', 'Eine Schweißverbindung'], '')
  ]);
  more('kreativ', 'haushalt', [
    MC('Was steht an der Basis der Ernährungspyramide?', 'Getränke wie Wasser', ['Süßigkeiten', 'Fett', 'Fleisch'], ''),
    MC('Wovon soll man am wenigsten essen?', 'Süßigkeiten und fette Snacks', ['Gemüse', 'Obst', 'Vollkornbrot'], ''),
    MC('Wie viele Portionen Obst und Gemüse am Tag werden empfohlen?', '5', ['1', '10', '0'], ''),
    MC('Welches Lebensmittel enthält viel Eiweiß?', 'Linsen', ['Gurken', 'Zucker', 'Äpfel'], ''),
    MC('Welches Lebensmittel enthält viele Ballaststoffe?', 'Vollkornbrot', ['Weißbrot', 'Limonade', 'Butter'], ''),
    MC('Warum wäscht man sich vor dem Kochen die Hände?', 'Damit keine Keime ins Essen kommen', ['Damit das Essen besser schmeckt', 'Damit die Hände warm werden', 'Ist nicht nötig'], ''),
    MC('Was bedeutet das Mindesthaltbarkeitsdatum?', 'Bis dahin ist das Produkt sicher gut – oft auch länger', ['Danach ist es sofort giftig', 'Das Datum der Herstellung', 'Der Preis'], 'Riechen, schauen, kosten!'),
    MC('Wo bewahrt man rohes Fleisch im Kühlschrank auf?', 'Ganz unten, wo es am kältesten ist', ['In der Tür', 'Ganz oben', 'Neben dem Gemüsefach offen'], ''),
    MC('Was tust du, wenn Öl in der Pfanne brennt?', 'Deckel drauf und Herd ausschalten – nie Wasser!', ['Wasser darüber gießen', 'Hineinblasen', 'Die Pfanne schütteln'], ''),
    MC('Welches Messer nimmt man zum Brotschneiden?', 'Ein Brotmesser mit Wellenschliff', ['Ein Buttermesser', 'Eine Schere', 'Einen Löffel'], ''),
    NUM('Ein Rezept für 4 Personen braucht 200 g Nudeln. Wie viel brauchst du für 6 Personen?', 300, '200 : 4 = 50 g pro Person, 6 · 50 = 300 g.', 'g'),
    MC('Was bedeutet „regional einkaufen“?', 'Lebensmittel aus der Nähe kaufen', ['Nur im Ausland kaufen', 'Nur online kaufen', 'Möglichst teuer kaufen'], ''),
    MC('Wie verhinderst du Lebensmittelverschwendung?', 'Einkaufsliste schreiben und Reste verwerten', ['Mehr kaufen als nötig', 'Reste wegwerfen', 'Nie in den Kühlschrank schauen'], ''),
    MC('Welches Getränk ist der beste Durstlöscher?', 'Wasser', ['Limonade', 'Energydrink', 'Kakao'], '')
  ]);
  more('kreativ', 'sport', [
    MC('Warum wärmt man sich vor dem Sport auf?', 'Damit sich Muskeln und Gelenke nicht verletzen', ['Damit man müde wird', 'Damit man schwitzt', 'Ist nicht nötig'], ''),
    MC('Wie viele Spieler hat eine Basketballmannschaft gleichzeitig auf dem Feld?', '5', ['6', '11', '7'], ''),
    MC('Wie viele Spieler hat eine Volleyballmannschaft auf dem Feld?', '6', ['5', '11', '4'], ''),
    MC('Wie viele Punkte zählt ein normaler Korb im Basketball?', '2', ['1', '3', '5'], 'Von hinter der Dreierlinie: 3.'),
    MC('Wie lang ist eine Runde auf einer normalen Laufbahn?', '400 m', ['100 m', '200 m', '1000 m'], ''),
    MC('Was ist Ausdauer?', 'Die Fähigkeit, lange durchzuhalten', ['Sehr schnell sein', 'Sehr stark sein', 'Sehr beweglich sein'], ''),
    MC('Welche Sportart trainiert besonders die Ausdauer?', 'Langlauf', ['Kugelstoßen', 'Gewichtheben', 'Sprint über 60 m'], ''),
    MC('Was sollte man beim Sport trinken?', 'Wasser oder verdünnten Saft', ['Energydrinks', 'Gar nichts', 'Nur Limonade'], ''),
    MC('Was ist ein Foul?', 'Ein Regelverstoß gegen einen Gegenspieler', ['Ein Tor', 'Eine Pause', 'Ein Pokal'], ''),
    MC('Welcher Wintersport ist in Österreich besonders beliebt?', 'Skifahren', ['Surfen', 'Baseball', 'Kricket'], ''),
    MC('Wie oft sollten Kinder sich pro Tag bewegen?', 'Mindestens 60 Minuten', ['10 Minuten pro Woche', 'Gar nicht', '5 Minuten'], ''),
    MC('Was trägt man beim Radfahren zum Schutz?', 'Einen Helm', ['Eine Kappe', 'Eine Sonnenbrille allein', 'Gar nichts'], ''),
    MC('Was sind die Baderegeln? Eine davon ist:', 'Nie mit vollem Magen schwimmen gehen', ['Andere untertauchen', 'In unbekannte Gewässer springen', 'Allein weit hinausschwimmen'], ''),
    MC('Warum dehnt man sich nach dem Sport?', 'Damit die Muskeln locker und beweglich bleiben', ['Damit man stärker wird', 'Damit man schneller wird', 'Gar nicht sinnvoll'], '')
  ]);
})();
