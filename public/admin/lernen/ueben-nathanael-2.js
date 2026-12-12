/* Lernlandkarte Nathanael – Übungen (Geschichte, Geografie, Biologie, Physik, Digital, Kreativ).
   Format je Thema:  <li>Aufgabe || Lösung</li>   ·   <li class="plus">…</li> = Profi-Aufgabe */
window.LERN_UEB = Object.assign(window.LERN_UEB || {}, {

/* ======================= GESCHICHTE ======================= */

"geschichte.zeit": `
<li>In welchem Jahrhundert liegt das Jahr: 1453 ;; 1918 ;; 2026 || 15. Jh. ;; 20. Jh. ;; 21. Jh. – die Jahrhundertzahl ist um 1 größer als die ersten beiden Ziffern.</li>
<li>Was ist früher: 300 v. Chr. oder 100 v. Chr.? || <b>300 v. Chr.</b> – vor Christi Geburt wird rückwärts gezählt.</li>
<li>Ordne die Quellen zu: ein römischer Helm · ein Brief von 1850 · ein altes Foto · die Erzählung deiner Oma || Sachquelle · Schriftquelle · Bildquelle · mündliche Quelle</li>
<li>Wie viele Jahre liegen zwischen 200 v. Chr. und 100 n. Chr.? || 200 + 100 − 1 = <b>299 Jahre</b> (es gibt kein Jahr 0)</li>
<li class="plus">Warum prüfen Historiker:innen mehrere Quellen zum selben Ereignis? || Eine Quelle kann <b>einseitig</b> oder falsch sein – wer sie geschrieben hat, hatte eine eigene Sicht. Erst der Vergleich zeigt, was wahrscheinlich stimmt.</li>`,

"geschichte.urzeit": `
<li>Wie lebten die Menschen in der Altsteinzeit? || Als <b>Jäger und Sammler</b>, in kleinen Gruppen, sie zogen den Tieren nach (Nomaden) und machten Werkzeuge aus Stein, Knochen und Holz.</li>
<li>Was änderte sich in der Jungsteinzeit? || Die Menschen wurden <b>sesshaft</b>: Ackerbau, Viehzucht, feste Häuser, Vorräte, Töpferei.</li>
<li>Bring in die richtige Reihenfolge: Eisenzeit · Altsteinzeit · Bronzezeit · Jungsteinzeit || Altsteinzeit → Jungsteinzeit → Bronzezeit → Eisenzeit</li>
<li>Was ist die Venus von Willendorf? || Eine kleine <b>Frauenfigur aus Kalkstein</b> aus der Altsteinzeit, gefunden in der Wachau (Niederösterreich).</li>
<li class="plus">Was verraten uns Ötzis Ausrüstung und Kleidung über seine Zeit? || Er hatte ein <b>Kupferbeil</b>, Pfeil und Bogen, Kleidung aus Fell und Leder, Gräser-Umhang – die Menschen konnten schon Metall verarbeiten und waren gut an die Berge angepasst.</li>`,

"geschichte.hochkulturen": `
<li>Nenne vier Merkmale einer Hochkultur. || zum Beispiel: Schrift, Städte, Herrscher und Verwaltung, Arbeitsteilung, Religion mit Tempeln, Gesetze, Kalender</li>
<li>Warum war der Nil für Ägypten so wichtig? || Seine jährliche <b>Überschwemmung</b> brachte fruchtbaren Schlamm – nur dort war Ackerbau möglich. Er war auch der wichtigste Verkehrsweg.</li>
<li>Welche Schrift gehört zu welcher Kultur? Hieroglyphen · Keilschrift || Hieroglyphen: <b>Ägypten</b> · Keilschrift: <b>Mesopotamien</b></li>
<li>Zwischen welchen Flüssen lag Mesopotamien? || Zwischen <b>Euphrat und Tigris</b> („Zwischenstromland“).</li>
<li class="plus">Warum gilt der Codex Hammurabi als wichtig? || Er ist eine der ältesten <b>aufgeschriebenen Gesetzessammlungen</b>: Regeln galten für alle sichtbar und nicht nur nach Laune des Herrschers.</li>`,

"geschichte.antike": `
<li>Was ist eine Polis? || Ein griechischer <b>Stadtstaat</b> mit eigener Regierung, z. B. Athen oder Sparta.</li>
<li>Wer durfte in Athen in der Volksversammlung mitbestimmen? || Nur <b>freie Männer</b> mit athenischem Bürgerrecht – keine Frauen, Sklaven und Fremden.</li>
<li>Wo und zu wessen Ehren fanden die antiken Olympischen Spiele statt? || In <b>Olympia</b>, zu Ehren des Gottes <b>Zeus</b> – alle vier Jahre.</li>
<li>Wie hieß das heutige Wien zur Römerzeit? Welche Römerstadt liegt östlich davon? || <b>Vindobona</b> · <b>Carnuntum</b></li>
<li>Was war der Limes? || Die befestigte <b>Grenze</b> des Römischen Reichs – in Österreich entlang der Donau.</li>
<li class="plus">Rom wurde der Sage nach 753 v. Chr. gegründet. Wie viele Jahre später war das Jahr 476 n. Chr.? || 753 + 476 − 1 = <b>1228 Jahre</b></li>`,

"geschichte.polbild": `
<li>Was ist der Unterschied zwischen einem Recht und einer Pflicht? Nenne je ein Beispiel. || Ein <b>Recht</b> darf ich in Anspruch nehmen (z. B. Recht auf Bildung). Eine <b>Pflicht</b> muss ich erfüllen (z. B. Schulpflicht).</li>
<li>Nenne drei Kinderrechte. || zum Beispiel: Recht auf Bildung, auf Gesundheit, auf Schutz vor Gewalt, auf Freizeit und Spiel, auf freie Meinung</li>
<li>Ab welchem Alter darf man in Österreich wählen? || Ab <b>16 Jahren</b>.</li>
<li>Wie kannst du in der Schule mitbestimmen? || zum Beispiel: Klassensprecher:in wählen oder werden, im Klassenrat mitreden, Vorschläge einbringen</li>
<li class="plus">Woran erkennst du, ob ein Artikel eine Meinung oder eine Nachricht ist? || Eine <b>Nachricht</b> berichtet sachlich (W-Fragen). Ein <b>Kommentar</b> enthält Wertungen wie „ich finde“, „leider“, „zum Glück“.</li>`,

/* ======================= GEOGRAFIE ======================= */

"geografie.karten": `
<li>Welche Karte brauchst du, um Gebirge zu finden – und welche für Staatsgrenzen? || Gebirge: <b>physische Karte</b> · Staatsgrenzen: <b>politische Karte</b></li>
<li>Maßstab 1 : 100 000. Zwei Orte sind auf der Karte 3 cm entfernt. Wie weit ist das in Wirklichkeit? || 1 cm = 1 km → <b>3 km</b></li>
<li>Maßstab 1 : 25 000. Wie viele Meter entspricht 1 cm? || 25 000 cm = <b>250 m</b></li>
<li>Welche Himmelsrichtung liegt zwischen Süden und Westen? || <b>Südwesten (SW)</b></li>
<li>Im Register steht „Linz 40 D3“. Was bedeutet das? || Seite <b>40</b>, Planquadrat <b>D3</b>.</li>
<li class="plus">Wien liegt bei etwa 48° N und 16° O. Was bedeuten die beiden Angaben? || 48° <b>nördlich des Äquators</b> (Breite) und 16° <b>östlich des Nullmeridians</b> durch Greenwich (Länge).</li>`,

"geografie.oesterreich": `
<li>Nenne die Hauptstädte: Oberösterreich · Salzburg · Vorarlberg · Burgenland || Linz · Salzburg · Bregenz · Eisenstadt</li>
<li>Wie heißt Österreichs höchster Berg? || Der <b>Großglockner</b> (3798 m).</li>
<li>Welcher Fluss fließt durch Wien, Linz und die Wachau? || Die <b>Donau</b>.</li>
<li>Welcher große Landschaftsraum nimmt mehr als die Hälfte Österreichs ein? || Die <b>Alpen</b>.</li>
<li class="plus">Wie viele Bundesländer hat Österreich, und welches ist gleichzeitig eine Stadt? || <b>9</b> Bundesländer · <b>Wien</b> ist Stadt und Bundesland.</li>`,

"geografie.europa": `
<li>Nenne die acht Nachbarländer Österreichs. || Deutschland, Tschechien, Slowakei, Ungarn, Slowenien, Italien, Schweiz, Liechtenstein</li>
<li>Hauptstädte: Frankreich · Spanien · Ungarn · Tschechien || Paris · Madrid · Budapest · Prag</li>
<li>Welches Gebirge bildet die Grenze zwischen Europa und Asien im Osten? || Der <b>Ural</b>.</li>
<li>Seit wann ist Österreich Mitglied der EU? || Seit <b>1995</b>.</li>
<li class="plus">Nenne zwei Vorteile der EU für Menschen in Österreich. || zum Beispiel: Reisen ohne Grenzkontrollen, gemeinsame Währung Euro, in anderen EU-Ländern studieren und arbeiten, gemeinsamer Handel</li>`,

"geografie.wetter": `
<li>Wetter oder Klima? „Morgen regnet es in Graz.“ · „In Wien ist es im Juli im Durchschnitt am wärmsten.“ || <b>Wetter</b> · <b>Klima</b></li>
<li>In welcher Klimazone liegt Österreich? || In der <b>gemäßigten Zone</b> mit vier Jahreszeiten.</li>
<li>Was bedeuten H und T auf der Wetterkarte? || <b>H</b> = Hochdruckgebiet (meist schön, trocken) · <b>T</b> = Tiefdruckgebiet (Wolken, Regen, Wind)</li>
<li>Welche Front bringt oft Gewitter und Abkühlung? || Die <b>Kaltfront</b> (blaue Dreiecke).</li>
<li class="plus">Warum ist es am Äquator wärmer als an den Polen? || Die Sonnenstrahlen fallen dort <b>steil</b> ein und erwärmen eine kleinere Fläche stärker. An den Polen fallen sie flach ein.</li>`,

"geografie.wirtschaft": `
<li>Grundbedürfnis oder Wunsch? Wohnung · Spielkonsole · Winterjacke · Markenschuhe || Grundbedürfnis · Wunsch · Grundbedürfnis · Wunsch</li>
<li>Du bekommst 25 € Taschengeld im Monat und gibst 15 € aus. Wie lange sparst du für Kopfhörer um 60 €? || Es bleiben 10 € pro Monat → 60 : 10 = <b>6 Monate</b></li>
<li>Saft A: 1,5 l um 2,70 € · Saft B: 1 l um 1,90 €. Welcher ist günstiger? || A: 2,70 € : 1,5 = <b>1,80 € pro Liter</b> → A ist günstiger als B (1,90 €).</li>
<li>Ordne den Wirtschaftsbereichen zu: Bäuerin · Tischler · Verkäuferin · Arzt || primär · sekundär · tertiär · tertiär</li>
<li class="plus">Nenne zwei Werbetricks im Supermarkt. || zum Beispiel: teure Waren auf Augenhöhe, Süßes an der Kassa, „Aktion“-Schilder, große Packungen, die pro kg teurer sind</li>`,

/* ======================= BIOLOGIE ======================= */

"biologie.wirbeltiere": `
<li>Nenne die fünf Klassen der Wirbeltiere mit je einem Beispiel. || Fische (Forelle) · Amphibien (Frosch) · Reptilien (Eidechse) · Vögel (Amsel) · Säugetiere (Igel)</li>
<li>Woran erkennst du ein Säugetier? || Die Jungen trinken <b>Milch</b> der Mutter, die meisten haben <b>Fell</b> oder Haare und atmen mit Lungen.</li>
<li>Was hilft Vögeln beim Fliegen? Nenne drei Dinge. || Federn, leichte <b>hohle Knochen</b>, Flügel, starke Brustmuskeln, stromlinienförmiger Körper</li>
<li>Bring die Entwicklung des Frosches in die richtige Reihenfolge: Jungfrosch · Laich · Kaulquappe mit Beinen · Kaulquappe || Laich → Kaulquappe → Kaulquappe mit Beinen → Jungfrosch</li>
<li class="plus">Fisch oder Reptil: Womit atmen sie, und was haben sie gemeinsam? || Fische atmen mit <b>Kiemen</b>, Reptilien mit <b>Lungen</b>. Beide sind <b>wechselwarm</b> und haben Schuppen.</li>`,

"biologie.pflanzen": `
<li>Welche Aufgaben haben Wurzel, Spross und Blatt? || Wurzel: Halt, Wasser aufnehmen · Spross: tragen, transportieren · Blatt: Fotosynthese</li>
<li>Welche Teile der Blüte sind männlich, welche weiblich? || männlich: <b>Staubblätter</b> (Pollen) · weiblich: <b>Stempel</b> (Narbe, Griffel, Fruchtknoten)</li>
<li>Was braucht die Pflanze für die Fotosynthese, was entsteht? || Wasser, Kohlenstoffdioxid und Licht → <b>Traubenzucker und Sauerstoff</b></li>
<li>Was ist der Unterschied zwischen Bestäubung und Befruchtung? || Bestäubung: Pollen gelangt auf die <b>Narbe</b>. Befruchtung: Der Pollenschlauch wächst zur <b>Samenanlage</b>, sie verschmelzen.</li>
<li class="plus">Wie wird der Samen des Löwenzahns verbreitet, wie der einer Kirsche? || Löwenzahn: durch den <b>Wind</b> (Schirmchen) · Kirsche: durch <b>Tiere</b>, die die Frucht fressen</li>`,

"biologie.lebensraum": `
<li>Nenne je zwei Tiere aus Wald, Wiese und Gewässer. || zum Beispiel: Wald – Specht, Reh · Wiese – Feldhase, Heuschrecke · Gewässer – Forelle, Libelle</li>
<li>Ordne zu einer Nahrungskette: Fuchs · Gras · Hase || Gras → Hase → Fuchs</li>
<li>Was ist ein Produzent, was ein Konsument? || <b>Produzenten</b> (Pflanzen) stellen ihre Nahrung selbst her. <b>Konsumenten</b> (Tiere) fressen Pflanzen oder andere Tiere.</li>
<li>Was ist der Unterschied zwischen Winterschlaf und Winterruhe? || Im Winterschlaf (Igel) wird der Körper stark abgekühlt, das Tier schläft durch. In der Winterruhe (Eichhörnchen) wacht das Tier auf und frisst.</li>
<li class="plus">Was passiert in einem Nahrungsnetz, wenn die Mäuse plötzlich fehlen? || Tiere, die Mäuse fressen (Fuchs, Eule), finden weniger Nahrung. Pflanzen und Samen, die Mäuse fressen, nehmen zu – alles hängt zusammen.</li>`,

"biologie.umwelt": `
<li>Wohin gehören: Zeitung · Glasflasche · Apfelrest · Batterie? || Altpapier · Altglas · Biomüll · <b>Sammelstelle / Problemstoff</b> (nie in den Restmüll)</li>
<li>Was bedeutet „regional und saisonal“ einkaufen? || Lebensmittel aus der <b>Nähe</b>, die gerade bei uns <b>Saison</b> haben – kurze Transportwege, weniger Energie.</li>
<li>Nenne zwei Gründe, warum Arten aussterben. || zum Beispiel: Lebensraum wird zerstört, Gift in der Umwelt, Klimawandel, Jagd</li>
<li>Was verstärkt den Treibhauseffekt? || Mehr <b>Kohlenstoffdioxid</b> in der Luft, vor allem durch Verbrennen von Kohle, Öl und Gas.</li>
<li class="plus">Nenne drei Dinge, die du selbst gegen den Klimawandel tun kannst. || zum Beispiel: Rad, Öffis oder zu Fuß statt Auto · Licht und Geräte ausschalten · weniger Fleisch · regional einkaufen · Dinge länger nutzen und reparieren</li>`,

/* ======================= PHYSIK ======================= */

"physik.messen": `
<li>Welche Einheit und welches Messgerät passen? Masse · Zeit · Temperatur || Kilogramm – Waage · Sekunde – Stoppuhr · Grad Celsius – Thermometer</li>
<li>Rechne um: 2 l = ___ cm³ ;; 250 ml = ___ cm³ || 2000 cm³ ;; 250 cm³</li>
<li>Drei Messungen: 12,4 s, 12,8 s und 12,6 s. Wie groß ist der Mittelwert? || (12,4 + 12,8 + 12,6) : 3 = 37,8 : 3 = <b>12,6 s</b></li>
<li>Warum misst man mehrmals? || Jede Messung hat kleine <b>Fehler</b>. Der Mittelwert ist genauer.</li>
<li class="plus">Wo liest du beim Messzylinder ab, wenn das Wasser am Rand hochsteigt? || Am <b>unteren Rand der Wölbung</b>, mit den Augen genau auf gleicher Höhe.</li>`,

"physik.waerme": `
<li>In welche Richtung fließt Wärme? || Immer vom <b>wärmeren</b> zum <b>kälteren</b> Körper.</li>
<li>Wie heißen die Übergänge? flüssig → fest · flüssig → gasförmig · gasförmig → flüssig || erstarren · verdampfen · kondensieren</li>
<li>Was passiert mit den Teilchen, wenn ein Stoff erwärmt wird? || Sie bewegen sich <b>schneller</b> und brauchen mehr Platz – der Stoff dehnt sich aus.</li>
<li>Warum haben Brücken Dehnungsfugen? || Im Sommer dehnt sich die Brücke aus, im Winter zieht sie sich zusammen. Ohne Fugen würde sie reißen.</li>
<li>Wärmeleitung, Wärmeströmung oder Wärmestrahlung? Heizkörper · Löffel im Tee · Sonne || Strömung · Leitung · Strahlung</li>
<li class="plus">Warum hält eine Daunenjacke warm? || Zwischen den Daunen ist viel <b>Luft</b> eingeschlossen – Luft leitet Wärme schlecht.</li>`,

"physik.licht": `
<li>Lichtquelle oder beleuchteter Körper? Mond · Kerze · Spiegel · Bildschirm || beleuchtet · Lichtquelle · beleuchtet · Lichtquelle</li>
<li>Wie verändert sich der Schatten, wenn du den Gegenstand näher an die Lampe hältst? || Er wird <b>größer</b>.</li>
<li>Ein Lichtstrahl trifft mit 35° zum Lot auf einen Spiegel. Wie groß ist der Reflexionswinkel? || Ebenfalls <b>35°</b> – Einfallswinkel = Reflexionswinkel.</li>
<li>Warum sieht ein Löffel im Wasserglas geknickt aus? || Das Licht wird beim Übergang zwischen Wasser und Luft <b>gebrochen</b>.</li>
<li class="plus">Wann entsteht eine Sonnenfinsternis? || Wenn der <b>Mond</b> genau zwischen Sonne und Erde steht und seinen Schatten auf die Erde wirft.</li>`,

"physik.schall": `
<li>Wodurch entsteht Schall? || Durch <b>Schwingungen</b>, z. B. einer Saite oder der Stimmbänder.</li>
<li>Warum gibt es im Weltall keinen Schall? || Schall braucht einen <b>Stoff</b> (Luft, Wasser …). Im Vakuum gibt es nichts, das schwingen kann.</li>
<li>Zwischen Blitz und Donner zählst du 6 Sekunden. Wie weit ist das Gewitter entfernt? || 6 : 3 = etwa <b>2 km</b></li>
<li>Was ändert sich, wenn eine Saite schneller schwingt? Und wenn sie stärker schwingt? || schneller → <b>höherer</b> Ton · stärker → <b>lauterer</b> Ton</li>
<li class="plus">Wie weit kommt Schall in Luft in 5 Sekunden? || 5 · 340 m = <b>1700 m</b> (etwa 1,7 km)</li>`,

/* ======================= DIGITALE GRUNDBILDUNG ======================= */

"digital.geraete": `
<li>Eingabe, Verarbeitung oder Ausgabe? Maus · Drucker · Prozessor · Mikrofon · Lautsprecher || Eingabe · Ausgabe · Verarbeitung · Eingabe · Ausgabe</li>
<li>Welcher Dateityp? referat.pdf · urlaub.jpg · song.mp3 · aufsatz.docx || PDF-Dokument · Bild · Musik · Textdokument</li>
<li>Verbessere den Dateinamen „neu final ENDGÜLTIG?.docx“. || zum Beispiel: <b>2026-12-12_Referat_Wale.docx</b> – Datum vorne, kurz, keine Sonderzeichen</li>
<li>Mit welcher Tastenkombination speicherst du? || <b>Strg + S</b> (Mac: Cmd + S)</li>
<li>Auf welchen Tasten liegen beim Tastschreiben die Zeigefinger? || Auf <b>F</b> und <b>J</b> – dort sind kleine Erhebungen.</li>
<li class="plus">Was ist eine Sicherungskopie, und warum brauchst du sie? || Eine zusätzliche Kopie an einem <b>zweiten Ort</b> (USB-Stick, Festplatte, Cloud). Wenn das Gerät kaputtgeht oder verloren wird, sind die Dateien nicht weg.</li>`,

"digital.sicherheit": `
<li>Welches Passwort ist am sichersten? „hallo123“ · „Nathan2014“ · „Blauer-Hund!isst7Kekse“ || <b>„Blauer-Hund!isst7Kekse“</b> – lang, mit Zeichen und Zahlen, nichts Persönliches.</li>
<li>Welche Daten gibst du online nie an Fremde weiter? || Adresse, Telefonnummer, Passwörter, Schule, Fotos von dir – alles, womit man dich finden kann</li>
<li>Jemand in deinem Klassenchat wird ständig ausgelacht. Was kannst du tun? || Nicht mitmachen, <b>Screenshots</b> sichern, der betroffenen Person beistehen, einer erwachsenen Vertrauensperson erzählen. Hilfe auch bei Rat auf Draht (147).</li>
<li>Woran erkennst du eine verlässliche Quelle im Internet? || Impressum, wer schreibt; Datum; sachliche Sprache; die Information steht auch in anderen seriösen Quellen</li>
<li class="plus">Darfst du ein Foto deiner Freundin ohne Fragen online stellen? || <b>Nein</b> – Recht am eigenen Bild: Du musst sie vorher fragen.</li>`,

"digital.office": `
<li>Wie machst du ein Wort fett, wie kursiv? || Wort markieren und in der Symbolleiste auf <b>F</b> (fett) bzw. <b>K</b> (kursiv) klicken. Tastenkürzel in Word: Strg + Shift + F bzw. Strg + Shift + K (in vielen anderen Programmen Strg + B bzw. Strg + I).</li>
<li>Wie lautet die Formel für die Summe der Zellen B2 bis B6? || <b>=SUMME(B2:B6)</b></li>
<li>Welches Diagramm passt? Anteile am Ganzen · Temperatur über ein Jahr · Vergleich von Klassengrößen || Kreisdiagramm · Liniendiagramm · Säulendiagramm</li>
<li>Nenne drei Regeln für gute Präsentationsfolien. || zum Beispiel: wenig Text, große Schrift, ein Thema pro Folie, gut erkennbare Bilder, einheitliches Design</li>
<li class="plus">In A1 steht 12, in A2 steht 8. Was ergibt =A1*A2-A2? || 12 · 8 − 8 = <b>88</b></li>`,

"digital.algorithmen": `
<li>Was ist ein Algorithmus? || Eine genaue <b>Schritt-für-Schritt-Anleitung</b>, die ein Problem löst.</li>
<li>Welcher Baustein ist das? „Wiederhole 4-mal: gehe 10 Schritte, drehe 90°“ · „Falls Rand berührt, dann pralle ab“ || <b>Wiederholung</b> (Schleife) · <b>Verzweigung</b> (falls … dann)</li>
<li>Welche Figur zeichnet „wiederhole 4-mal: gehe 50, drehe 90°“? || Ein <b>Quadrat</b>.</li>
<li>Was ist Debugging? || <b>Fehler suchen und beheben</b> – Schritt für Schritt prüfen, was das Programm tut.</li>
<li class="plus">Wie musst du das Programm ändern, damit ein gleichseitiges Dreieck entsteht? || „wiederhole <b>3</b>-mal: gehe 50, drehe <b>120°</b>“ – die Drehungen müssen zusammen 360° ergeben.</li>`,

/* ======================= KREATIV ======================= */

"kreativ.musik": `
<li>Wie viele Schläge dauert sie? punktierte Halbe ;; Achtelnote ;; Sechzehntelnote || <b>3</b> ;; ½ ;; ¼</li>
<li>Wie viele Achtelnoten passen in einen 3/4-Takt? || <b>6</b></li>
<li>Zu welcher Instrumentenfamilie gehören: Fagott · Posaune · Zither · Bratsche? || Holzblas · Blechblas · Zupf · Streich</li>
<li>Was bedeuten piano, forte und crescendo? || leise · laut · lauter werdend</li>
<li class="plus">Warum zählt das Saxofon zu den Holzblasinstrumenten, obwohl es aus Metall ist? || Der Ton entsteht mit einem <b>Rohrblatt</b> aus Schilfrohr – genauso wie bei der Klarinette.</li>`,

"kreativ.kunst": `
<li>Welche Farben sind Komplementärfarben zu Rot, Blau und Gelb? || Rot – <b>Grün</b> · Blau – <b>Orange</b> · Gelb – <b>Violett</b></li>
<li>Was ist der Unterschied zwischen Eigenschatten und Schlagschatten? || <b>Eigenschatten</b>: dunkle Seite am Gegenstand selbst · <b>Schlagschatten</b>: Schatten, den er auf den Boden wirft</li>
<li>Warum musst du beim Linolschnitt Schrift spiegelverkehrt schneiden? || Beim <b>Hochdruck</b> wird das Bild beim Drucken gespiegelt.</li>
<li>Nenne die vier Schritte beim Beschreiben eines Kunstwerks. || Daten nennen · beschreiben · Wirkung · deuten und bewerten</li>
<li class="plus">Wie wirkt ein Bild, das nur aus Blau- und Grüntönen besteht? || Meist <b>ruhig, kühl</b>, vielleicht auch kalt oder traurig – kalte Farben wirken beruhigend.</li>`,

"kreativ.technik": `
<li>Nenne drei Sicherheitsregeln in der Werkstatt. || zum Beispiel: Schutzbrille tragen, Werkstück einspannen, vom Körper weg sägen und schneiden, lange Haare zusammenbinden, Werkzeug zurücklegen</li>
<li>Welches Material passt? biegsam und wasserfest · leicht zu sägen und zu feilen · gut zum Leiten von Strom || Kunststoff · Holz · Metall (Kupfer)</li>
<li>Was gehört auf eine technische Skizze? || <b>Maße</b> in mm, Ansichten (vorne, oben, seitlich), Beschriftung, Material</li>
<li class="plus">Bring in Reihenfolge: bauen · planen und skizzieren · testen und verbessern · Material auswählen || planen und skizzieren → Material auswählen → bauen → testen und verbessern</li>`,

"kreativ.haushalt": `
<li>Was steht ganz unten in der Ernährungspyramide, was ganz oben? || Unten: <b>Getränke</b> (Wasser, ungesüßter Tee) · oben: <b>Süßes, Fettes, Salziges</b></li>
<li>Wie viele Portionen Obst und Gemüse sollst du am Tag essen? || <b>5</b> Portionen (je eine Handvoll).</li>
<li>Darf man Joghurt nach dem Mindesthaltbarkeitsdatum noch essen? || Oft <b>ja</b> – anschauen, riechen, kosten. Beim <b>Verbrauchsdatum</b> (Fleisch, Fisch) nicht mehr.</li>
<li>Warum schneidet man rohes Fleisch und Gemüse auf getrennten Brettern? || Damit keine <b>Keime</b> vom rohen Fleisch auf Lebensmittel kommen, die nicht mehr gekocht werden.</li>
<li class="plus">Das Rezept für 2 Personen braucht 200 g Nudeln. Wie viel brauchst du für 5 Personen? || 200 g : 2 = 100 g pro Person<br>5 · 100 g = <b>500 g</b></li>`,

"kreativ.sport": `
<li>Nenne die fünf motorischen Fähigkeiten. || Ausdauer, Kraft, Schnelligkeit, Beweglichkeit, Koordination</li>
<li>Welche Fähigkeit trainierst du vor allem beim 800-m-Lauf, welche beim Sprint? || 800 m: <b>Ausdauer</b> · Sprint: <b>Schnelligkeit</b></li>
<li>Warum wärmt man sich vor dem Sport auf? || Muskeln werden warm und beweglich, das Herz kommt in Schwung – weniger <b>Verletzungen</b>, bessere Leistung.</li>
<li>Was bedeutet Fairplay? Nenne zwei Beispiele. || Regeln einhalten und andere respektieren: dem Gegner nach einem Foul aufhelfen, Schiedsrichter akzeptieren, nach dem Spiel die Hand geben</li>
<li class="plus">Beim Weitsprung trittst du über den Balken. Was passiert? || Der Sprung ist <b>ungültig</b> (Übertritt) und wird nicht gemessen.</li>`
});
