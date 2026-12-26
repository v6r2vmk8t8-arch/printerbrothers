/* Lernstoff und Übungen 7. Schulstufe (3. Klasse Mittelschule / AHS)
   Übungen: <li>Aufgabe || Lösung</li>, <li class="plus"> = Profi-Aufgabe, " ;; " trennt Teilaufgaben. */
window.LERN = Object.assign(window.LERN || {}, {

"mathe.rational": `
<h4>Rationale Zahlen</h4>
<p>Links der 0 liegen die <b>negativen</b> Zahlen. −5 &lt; −2 &lt; 0 &lt; 3. Die <b>Gegenzahl</b> von 4 ist −4. Der <b>Betrag</b> ist der Abstand zur 0: |−7| = 7.</p>
<h4>Addieren und Subtrahieren</h4>
<ul><li>Gleiche Vorzeichen: Beträge addieren, Vorzeichen behalten: (−3) + (−5) = −8</li>
<li>Verschiedene Vorzeichen: Beträge subtrahieren, Vorzeichen der betragsgrößeren Zahl: (−9) + 4 = −5</li>
<li>Subtrahieren = Gegenzahl addieren: 3 − (−4) = 3 + 4 = 7</li></ul>
<h4>Multiplizieren und Dividieren</h4>
<div class="merk">+ · + = + &nbsp; − · − = + &nbsp; + · − = − &nbsp; − · + = − (gleich beim Dividieren)</div>
<div class="bsp">(−6) · (−3) = 18 &nbsp; 24 : (−4) = −6</div>`,

"mathe.terme": `
<h4>Terme</h4>
<p>Ein Term ist ein Rechenausdruck mit Zahlen und Variablen: 3x + 5. <b>Gleichartige Glieder</b> darf man zusammenfassen: 4x + 2x − x = 5x. Aber: 3x + 2 bleibt 3x + 2!</p>
<h4>Klammern auflösen</h4>
<p>3(x + 4) = 3x + 12. Steht ein Minus vor der Klammer, drehen sich alle Vorzeichen um: −(x − 5) = −x + 5.</p>
<h4>Gleichungen lösen</h4>
<p>Auf beiden Seiten dasselbe tun (Äquivalenzumformung), bis x allein steht.</p>
<pre class="calc">5x − 7 = 18   | + 7
   5x = 25   | : 5
    x = 5
Probe: 5 · 5 − 7 = 18 ✔</pre>`,

"mathe.prozent": `
<h4>Die drei Größen</h4>
<p><b>Grundwert</b> G (das Ganze = 100 %), <b>Prozentsatz</b> p %, <b>Prozentwert</b> W (der Anteil).</p>
<table><tr><th>Gesucht</th><th>Formel</th></tr>
<tr><td>Prozentwert</td><td>W = {G · p/100}</td></tr>
<tr><td>Prozentsatz</td><td>p = {W/G} · 100</td></tr>
<tr><td>Grundwert</td><td>G = {W/p} · 100</td></tr></table>
<h4>Rabatt und Steuer</h4>
<p>20 % Rabatt → man zahlt 80 % = Preis · 0,8. In Österreich beträgt die Umsatzsteuer meist <b>20 %</b> (die meisten Lebensmittel 10 %, einige Grundnahrungsmittel seit Juli 2026 nur 4,9 %): Nettopreis · 1,2 = Bruttopreis.</p>
<h4>Zinsen</h4>
<p>Zinsen für ein Jahr: Z = {K · p/100}. 500 € mit 3 % → 15 € Zinsen.</p>`,

"mathe.prop": `
<h4>Direkt proportional</h4>
<p>„Je mehr, desto mehr“ im gleichen Verhältnis: doppelt so viele Hefte → doppelter Preis. Lösen mit der <b>Schlussrechnung</b> über 1:</p>
<pre class="calc">4 Hefte ... 10 €
1 Heft  ... 2,50 €
7 Hefte ... 17,50 €</pre>
<h4>Indirekt proportional</h4>
<p>„Je mehr, desto weniger“: doppelt so viele Arbeiter → halbe Zeit. Das <b>Produkt</b> bleibt gleich: 3 Arbeiter · 8 h = 24 h → 4 Arbeiter brauchen 6 h.</p>
<div class="tipp">Prüfe immer, ob die Zuordnung überhaupt proportional ist (Alter und Größe sind es nicht!).</div>`,

"mathe.flaechen": `
<h4>Flächenformeln</h4>
<table><tr><th>Figur</th><th>Fläche</th></tr>
<tr><td>Dreieck</td><td>A = {g · h/2}</td></tr>
<tr><td>Parallelogramm</td><td>A = a · hₐ</td></tr>
<tr><td>Trapez</td><td>A = {(a + c) · h/2}</td></tr>
<tr><td>Raute / Deltoid</td><td>A = {e · f/2}</td></tr></table>
<div class="merk">Die Höhe steht immer <b>normal</b> (im rechten Winkel) auf der Grundlinie.</div>
<div class="fig" data-g="flaechenformeln">Flächenformeln für Dreieck, Parallelogramm und Trapez.</div>
<h4>Winkelsummen</h4>
<p>Im Dreieck ist die Winkelsumme <b>180°</b>, im Viereck <b>360°</b>.</p>
<div class="fig" data-g="winkelsumme">Die drei Winkel eines Dreiecks ergeben zusammen einen gestreckten Winkel.</div>`,

"mathe.pythagoras": `
<h4>Lehrsatz des Pythagoras</h4>
<p>Im <b>rechtwinkligen</b> Dreieck gilt: Die Fläche des Quadrats über der <b>Hypotenuse</b> (längste Seite, gegenüber dem rechten Winkel) ist gleich der Summe der Quadrate über den beiden <b>Katheten</b>.</p>
<div class="merk">a² + b² = c²</div>
<div class="bsp">a = 6, b = 8: c² = 36 + 64 = 100 → c = 10<br>c = 13, a = 5: b² = 169 − 25 = 144 → b = 12</div>
<div class="fig" data-g="pythagoras">Die beiden kleinen Quadrate haben zusammen genau so viel Fläche wie das große.</div>
<h4>Prismen</h4>
<p>Volumen jedes Prismas: <b>V = G · h</b> (Grundfläche mal Körperhöhe). Oberfläche: 2 · G + Mantel.</p>`,

"mathe.statistik": `
<h4>Kennzahlen</h4>
<ul><li><b>Mittelwert</b> (Durchschnitt): {Summe/Anzahl}. 4, 6, 8 → 18 : 3 = 6.</li>
<li><b>Median</b> (Zentralwert): Werte ordnen, der mittlere Wert. Bei gerader Anzahl: Mittelwert der beiden mittleren.</li>
<li><b>Spannweite</b>: größter − kleinster Wert.</li></ul>
<h4>Häufigkeiten</h4>
<p><b>Absolute</b> Häufigkeit: wie oft. <b>Relative</b> Häufigkeit: Anteil am Ganzen, z. B. 6 von 24 = {1/4} = 25 %.</p>
<div class="tipp">Der Median ist robuster gegen Ausreißer als der Mittelwert.</div>`,

"deutsch.lesen": `
<h4>Sachtexte erschließen</h4>
<ol><li>Überfliegen: Thema? Textsorte? Absicht (informieren, überzeugen, unterhalten)?</li>
<li>Genau lesen, Schlüsselwörter markieren, Randnotizen.</li>
<li>Absätze in Stichworten zusammenfassen.</li>
<li>Argumente von Meinungen und Fakten unterscheiden.</li></ol>
<h4>Diagramme und Tabellen</h4>
<p>Titel, Achsen, Einheiten und Quelle lesen. Was ist auffällig? Was kann man <b>nicht</b> daraus schließen?</p>
<h4>Literarische Texte deuten</h4>
<p>Figuren, Konflikt, Wendepunkt, Erzählperspektive. Belege deine Deutung mit Textstellen.</p>`,

"deutsch.schreiben": `
<h4>Inhaltsangabe</h4>
<p><b>Einleitung</b>: Titel, Autor/in, Textsorte, Thema (Kernsatz). <b>Hauptteil</b>: wichtigste Handlungsschritte in richtiger Reihenfolge. Sachlich, <b>Präsens</b>, keine wörtliche Rede, keine eigene Spannung.</p>
<h4>Charakteristik</h4>
<p>Äußeres kurz, dann <b>Eigenschaften</b> (mutig, hilfsbereit …) mit <b>Belegen</b> aus dem Text, Verhalten zu anderen, Entwicklung, eigene Einschätzung.</p>
<h4>Argumentieren</h4>
<div class="merk">Argument = Behauptung + Begründung + Beispiel.</div>
<p>Leserbrief/Stellungnahme: Bezug auf den Artikel, eigene Meinung, 2–3 Argumente, Schluss mit Forderung oder Appell.</p>
<h4>Bericht und Protokoll</h4>
<p>Sachlich, W-Fragen, Präteritum (Bericht) bzw. Präsens (Protokoll).</p>`,

"deutsch.rechtschreibung": `
<h4>Fremdwörter</h4>
<p>Oft mit ph, th, rh, y: Philosophie, Theater, Rhythmus, Typ. -ieren schreibt man mit ie (reparieren), -ine/-ik ohne ie (Maschine, Musik).</p>
<h4>Zusammen oder getrennt?</h4>
<p>Verb + Verb meist getrennt (spazieren gehen), Nomen + Verb meist getrennt (Rad fahren). Nominalisiert zusammen und groß: das Radfahren.</p>
<h4>Zeitangaben</h4>
<p>Groß: am Abend, heute Abend, eines Morgens. Klein: abends, montags, morgen (= am nächsten Tag).</p>
<h4>Komma</h4>
<ul><li>zwischen Haupt- und Gliedsatz: Ich bleibe, weil es regnet.</li>
<li>eingeschobene Relativsätze beidseitig: Das Buch, das ich lese, ist spannend.</li>
<li>vor „aber, sondern, doch“.</li></ul>`,

"deutsch.grammatik": `
<h4>Aktiv und Passiv</h4>
<p>Aktiv: Der Koch <b>schneidet</b> das Gemüse. Passiv: Das Gemüse <b>wird</b> (vom Koch) <b>geschnitten</b>. Passiv = werden + Partizip II – die Handlung steht im Mittelpunkt.</p>
<h4>Konjunktiv</h4>
<table><tr><th></th><th>Bildung</th><th>Verwendung</th></tr>
<tr><td>Konjunktiv I</td><td>er sei, er habe, er komme</td><td>indirekte Rede</td></tr>
<tr><td>Konjunktiv II</td><td>er wäre, er hätte, er käme / würde kommen</td><td>Wünsche, Unwirkliches, Höflichkeit</td></tr></table>
<h4>Sätze</h4>
<p><b>Satzreihe</b>: Hauptsatz + Hauptsatz. <b>Satzgefüge</b>: Hauptsatz + Gliedsatz (Verb am Ende). Gliedsätze: kausal (weil), temporal (als, nachdem), konditional (wenn), final (damit), konzessiv (obwohl), Relativsatz (der, die, das).</p>
<h4>Attribute</h4>
<p>Beifügungen zum Nomen: das <b>rote</b> Auto <b>des Nachbarn</b> <b>vor dem Haus</b>.</p>`,

"deutsch.literatur": `
<h4>Gattungen</h4>
<p><b>Epik</b> (erzählend: Roman, Kurzgeschichte, Sage), <b>Lyrik</b> (Gedichte), <b>Dramatik</b> (Theater). Die <b>Ballade</b> verbindet alle drei: ein Gedicht, das spannend erzählt und oft Dialoge enthält.</p>
<h4>Kurzgeschichte</h4>
<p>Unvermittelter Anfang, Alltagssituation, Wendepunkt, offenes Ende.</p>
<h4>Stilmittel</h4>
<table><tr><th>Stilmittel</th><th>Beispiel</th></tr>
<tr><td>Vergleich</td><td>stark wie ein Bär</td></tr>
<tr><td>Metapher</td><td>Lebensabend, Flussbett</td></tr>
<tr><td>Personifikation</td><td>Die Sonne lacht.</td></tr>
<tr><td>Alliteration</td><td>Milch macht müde Männer munter.</td></tr></table>
<h4>Erzählperspektive</h4>
<p>Ich-Erzähler, personaler Erzähler (aus Sicht einer Figur), auktorialer Erzähler (weiß alles).</p>`,

"englisch.grammatik-e": `
<h4>Past simple – past progressive</h4>
<p>Past simple für abgeschlossene Handlungen (yesterday, last week, ago): I <b>played</b>, I <b>went</b>. Past progressive für eine laufende Handlung: I <b>was watching</b> TV when the phone <b>rang</b>.</p>
<h4>Present perfect</h4>
<p>have/has + past participle: I <b>have seen</b>. Für Erfahrungen und Ergebnisse ohne genaue Zeit. Signalwörter: <b>ever, never, already, yet, just, since, for</b>.</p>
<h4>Future</h4>
<p><b>going to</b>: Pläne und sichtbare Anzeichen. <b>will</b>: Vermutungen, spontane Entscheidungen.</p>
<h4>If-clauses type 1</h4>
<p>If + present simple, will + Grundform: If it rains, we will stay at home.</p>
<h4>Comparison</h4>
<p>short: tall – taller – tallest. long: more interesting – most interesting. good – better – best; bad – worse – worst.</p>`,

"englisch.wortschatz": `
<h4>Wichtige unregelmäßige Verben</h4>
<table><tr><th>Infinitive</th><th>Past</th><th>Participle</th></tr>
<tr><td>go</td><td>went</td><td>gone</td></tr><tr><td>see</td><td>saw</td><td>seen</td></tr>
<tr><td>take</td><td>took</td><td>taken</td></tr><tr><td>buy</td><td>bought</td><td>bought</td></tr>
<tr><td>think</td><td>thought</td><td>thought</td></tr><tr><td>write</td><td>wrote</td><td>written</td></tr></table>
<h4>Themen</h4>
<p><b>Environment</b>: pollution, recycling, renewable energy. <b>Travel</b>: luggage, accommodation, abroad. <b>Health</b>: injury, nurse, healthy. <b>Media</b>: news, newspaper, advertisement.</p>
<div class="tipp">Lerne Wörter in Sätzen, nicht allein: „I'm afraid I can't rely on him.“</div>`,

"englisch.kommunikation": `
<h4>Meinungen äußern</h4>
<p>I think … · In my opinion … · I agree / I disagree because … · On the one hand … on the other hand …</p>
<h4>Eine informelle E-Mail</h4>
<p>Hi Tom, / Dear Anna, – Thanks for your email. – Text in Absätzen – Write back soon! / Best wishes, – Name.</p>
<h4>Über Erlebnisse erzählen</h4>
<p>Last summer I went to … First … Then … After that … Finally … It was amazing!</p>
<h4>Pläne</h4>
<p>Next weekend I'm going to visit my grandma. I think it will be fun.</p>`,

"geschichte.neuzeit": `
<h4>Eine neue Zeit beginnt (um 1450–1650)</h4>
<ul><li><b>Buchdruck</b> (Gutenberg, um 1450): Wissen verbreitet sich schnell.</li>
<li><b>Renaissance</b>: Wiederentdeckung der Antike, Leonardo da Vinci, Michelangelo.</li>
<li><b>Entdeckungen</b>: Kolumbus 1492, Vasco da Gama. Folge: Eroberung, Ausbeutung und Tod vieler indigener Menschen.</li>
<li><b>Reformation</b>: Martin Luther 1517 (95 Thesen gegen den Ablasshandel) → evangelische Kirche. Gegenreformation der katholischen Kirche.</li>
<li><b>Dreißigjähriger Krieg</b> 1618–1648.</li>
<li><b>Osmanen</b> belagern Wien 1529 und 1683. Danach Blütezeit des <b>Barock</b> (Stift Melk, Belvedere, Karlskirche).</li></ul>`,

"geschichte.revolution": `
<h4>Absolutismus</h4>
<p>Der Herrscher hat alle Macht („Der Staat bin ich“ – Ludwig XIV.).</p>
<h4>Aufgeklärter Absolutismus in Österreich</h4>
<p><b>Maria Theresia</b> (1740–1780): Unterrichtspflicht 1774, Verwaltungsreformen. <b>Joseph II.</b>: Toleranzpatent 1781, Aufhebung der Leibeigenschaft.</p>
<h4>Aufklärung und Revolutionen</h4>
<p>Vernunft statt Gehorsam, Menschenrechte, Gewaltenteilung (Montesquieu). 1776 Unabhängigkeit der USA (Vereinigte Staaten von Amerika). <b>1789 Französische Revolution</b>: „Freiheit, Gleichheit, Brüderlichkeit“, Erklärung der Menschen- und Bürgerrechte.</p>
<h4>Napoleon und danach</h4>
<p>Napoleon erobert große Teile Europas. <b>Wiener Kongress</b> 1814/15 ordnet Europa neu (Metternich). <b>1848</b>: Revolution in Wien – Forderung nach Verfassung und Freiheiten; Ende der Grundherrschaft. Kaiser Franz Joseph I. regiert bis 1916.</p>`,

"geschichte.industrie": `
<h4>Industrielle Revolution</h4>
<p>Beginn in England um 1770: <b>Dampfmaschine</b>, mechanischer Webstuhl, Fabriken, Kohle und Eisen. In Österreich ab etwa 1830; 1837 erste Dampfeisenbahn (Kaiser-Ferdinands-Nordbahn), 1854 Semmeringbahn.</p>
<h4>Soziale Frage</h4>
<p>Arbeit 12–16 Stunden täglich, Kinderarbeit, kaum Schutz bei Krankheit, enge Wohnungen. Antworten: <b>Gewerkschaften</b>, Arbeiterparteien (Victor Adler), Sozialgesetze, Genossenschaften.</p>
<h4>Imperialismus</h4>
<p>Europäische Mächte teilen Afrika und Asien unter sich auf, beuten Rohstoffe und Menschen aus. Folgen wirken bis heute.</p>`,

"geschichte.polbild": `
<h4>Demokratie in Österreich</h4>
<ul><li><b>Gesetzgebung</b>: Parlament (Nationalrat mit 183 Abgeordneten, Bundesrat)</li>
<li><b>Vollziehung</b>: Regierung (Bundeskanzler/in), Verwaltung</li>
<li><b>Gerichtsbarkeit</b>: unabhängige Gerichte, Verfassungsgerichtshof</li></ul>
<p>Staatsoberhaupt ist der <b>Bundespräsident</b>. Wählen darf man ab <b>16 Jahren</b>.</p>
<h4>Menschen- und Kinderrechte</h4>
<p>Gleiche Würde für alle. UN-Kinderrechtskonvention (UN = Vereinte Nationen): Recht auf Bildung, Schutz vor Gewalt, Mitbestimmung.</p>
<h4>Medien</h4>
<p>Pressefreiheit ist ein Grundpfeiler der Demokratie. Propaganda und Fake News gefährden sie.</p>`,

"geografie.oesterreich": `
<h4>Großlandschaften</h4>
<p><b>Alpen</b> (ca. 60 % der Fläche), <b>Alpenvorland</b>, <b>Granit- und Gneishochland</b> (Mühl- und Waldviertel), <b>Wiener Becken</b>, <b>Pannonisches Tiefland</b> (Burgenland, Neusiedler See).</p>
<h4>Bevölkerung</h4>
<p>Rund 9 Millionen Einwohner, davon rund 2 Millionen in Wien. Größte Städte: Wien, Graz, Linz, Salzburg, Innsbruck.</p>
<h4>Gewässer und Schutzgebiete</h4>
<p>Fast ganz Österreich entwässert über die Donau ins Schwarze Meer. Größter Gletscher: Pasterze am Großglockner. Sechs Nationalparks, der größte ist <b>Hohe Tauern</b>.</p>`,

"geografie.wirtschaft": `
<h4>Wirtschaftssektoren</h4>
<p>Primär (Land- und Forstwirtschaft), sekundär (Industrie, Gewerbe), tertiär (<b>Dienstleistungen</b> – hier arbeiten die meisten Menschen).</p>
<div class="fig" data-g="sektoren">Die drei Wirtschaftssektoren in Österreich.</div>
<h4>Energie</h4>
<p>Strom vor allem aus <b>Wasserkraft</b>, dazu Wind, Sonne, Biomasse. Kein Atomkraftwerk (Zwentendorf 1978 per Volksabstimmung gestoppt).</p>
<h4>Geld und Arbeit</h4>
<p><b>Brutto</b> − Sozialversicherung − Lohnsteuer = <b>Netto</b>. Im <b>Wirtschaftskreislauf</b> tauschen Haushalte Arbeit gegen Lohn und kaufen damit Güter von Unternehmen; der Staat nimmt Steuern ein und finanziert Schulen, Spitäler, Straßen.</p>`,

"geografie.raum": `
<h4>Stadt und Land</h4>
<p><b>Ballungsräume</b> (Wien, Graz, Linz) wachsen, manche Bergregionen verlieren Einwohner. Viele Menschen <b>pendeln</b> täglich.</p>
<h4>Probleme und Lösungen</h4>
<ul><li>Bodenversiegelung → Flächen sparen, in die Höhe bauen</li>
<li>Verkehr → Öffis, Klimaticket, Radwege</li>
<li>Massentourismus → sanfter Tourismus</li>
<li>Naturgefahren (Muren, Lawinen, Hochwasser) → Schutzbauten, Gefahrenzonenpläne</li></ul>
<div class="merk"><b>Raumordnung</b> legt fest, wo gewohnt, gewirtschaftet und Natur geschützt wird.</div>`,

"biologie.kreislauf": `
<h4>Atmung</h4>
<p>Nase/Mund → Luftröhre → Bronchien → <b>Lungenbläschen</b>: Sauerstoff geht ins Blut, Kohlenstoffdioxid in die Atemluft. Das <b>Zwerchfell</b> hilft beim Atmen.</p>
<h4>Herz und Kreislauf</h4>
<p>Das Herz hat 2 Vorhöfe und 2 Kammern. <b>Arterien</b> führen vom Herzen weg, <b>Venen</b> zum Herzen hin, in den <b>Kapillaren</b> findet der Stoffaustausch statt. Lungenkreislauf und Körperkreislauf.</p>
<div class="fig" data-g="kreislauf">Das Herz pumpt das Blut durch Lungen- und Körperkreislauf.</div>
<h4>Das Blut</h4>
<p>Rote Blutkörperchen (Sauerstoff), weiße Blutkörperchen (Abwehr), Blutplättchen (Gerinnung), Blutplasma.</p>
<div class="merk">Rauchen schädigt Lunge und Gefäße – es ist der wichtigste vermeidbare Krankheitsauslöser.</div>`,

"biologie.verdauung": `
<h4>Der Weg der Nahrung</h4>
<p>Mund (Zähne, Speichel spaltet Stärke) → Speiseröhre → Magen (Säure, Eiweißverdauung) → <b>Dünndarm</b> (mit Galle aus der Leber und Enzymen der Bauchspeicheldrüse; Aufnahme ins Blut) → Dickdarm (Wasserentzug).</p>
<div class="fig" data-g="verdauung">Der Weg der Nahrung durch den Körper.</div>
<h4>Nährstoffe</h4>
<p>Kohlenhydrate und Fette (Energie), Eiweiße (Baustoffe), Vitamine, Mineralstoffe, Ballaststoffe, Wasser.</p>
<h4>Gesundheit</h4>
<p>Zu viel Zucker und zu wenig Bewegung können zu Übergewicht und <b>Diabetes Typ 2</b> führen. Essstörungen sind ernste Krankheiten – Hilfe holen!</p>
<div class="fig" data-g="pyramide">Die Ernährungspyramide: unten viel, oben wenig.</div>`,

"biologie.nerven": `
<h4>Nervensystem</h4>
<p><b>Zentral</b>: Gehirn und Rückenmark. <b>Peripher</b>: Nerven im ganzen Körper. Reize → Sinnesorgan → Nerv → Gehirn → Reaktion. <b>Reflexe</b> laufen über das Rückenmark – blitzschnell.</p>
<div class="fig" data-g="nervenzelle">Eine Nervenzelle leitet Signale vom Zellkörper über das Axon weiter.</div>
<h4>Sinnesorgane</h4>
<p><b>Auge</b>: Hornhaut, Pupille (regelt Licht), Linse, Netzhaut. <b>Ohr</b>: Trommelfell, Gehörknöchelchen, Schnecke; im Innenohr der Gleichgewichtssinn.</p>
<h4>Hormone</h4>
<p>Botenstoffe im Blut: Adrenalin (Stress), Insulin (Blutzucker), Sexualhormone (Pubertät), Melatonin (Schlaf).</p>`,

"biologie.gesundheit": `
<h4>Immunsystem</h4>
<p>Haut und Schleimhäute halten Erreger ab; weiße Blutkörperchen bekämpfen sie und bilden Antikörper. <b>Impfung</b>: Der Körper lernt den Erreger kennen, ohne schwer zu erkranken.</p>
<p><b>Bakterien</b> → Antibiotika helfen. <b>Viren</b> → Antibiotika helfen nicht.</p>
<h4>Pubertät und Sexualität</h4>
<p>Hormone verändern Körper und Gefühle. Jeder Mensch entscheidet selbst über seinen Körper – <b>Nein heißt Nein</b>. Kondome schützen vor Schwangerschaft und sexuell übertragbaren Krankheiten.</p>
<h4>Sucht</h4>
<p>Nikotin, Alkohol, aber auch Spiele und Social Media können abhängig machen. Hilfe: Rat auf Draht 147.</p>`,

"physik.kraft": `
<h4>Kraft</h4>
<p>Kräfte verformen Körper oder ändern ihre Bewegung. Einheit: <b>Newton (N)</b>. Gewichtskraft F = m · g, auf der Erde g ≈ 10 N/kg (genau 9,81).</p>
<h4>Trägheit und Reibung</h4>
<p>Ein Körper bleibt in Ruhe oder gleichförmiger Bewegung, solange keine Kraft wirkt (Gurt!). Reibung bremst – manchmal erwünscht (Reifen), manchmal nicht (Lager).</p>
<h4>Hebel</h4>
<div class="merk">Kraft · Kraftarm = Last · Lastarm</div>
<div class="fig" data-g="hebel">Ein Hebel im Gleichgewicht.</div>
<h4>Druck</h4>
<p>p = {F/A}. Kleine Fläche → großer Druck (Messer), große Fläche → kleiner Druck (Schneeschuh). Im Wasser wirkt <b>Auftrieb</b>.</p>`,

"physik.bewegung": `
<h4>Geschwindigkeit</h4>
<div class="merk">v = {s/t} &nbsp;&nbsp; s = v · t &nbsp;&nbsp; t = {s/v}</div>
<p>1 m/s = 3,6 km/h. 72 km/h = 20 m/s.</p>
<div class="fig" data-g="linie" data-a='{"x":"Zeit in s","y":"Weg in m","d":[[0,0],[2,10],[4,20],[6,30],[8,40],[10,50]],"ymax":50,"ys":10,"xmax":10,"xs":2}'>Weg-Zeit-Diagramm: Wer gleichmäßig 5 m pro Sekunde fährt, ergibt eine Gerade.</div>
<h4>Arbeit und Leistung</h4>
<p><b>Arbeit</b> W = F · s (Einheit Joule). <b>Leistung</b> P = {W/t} (Einheit Watt). Ein Föhn mit 2 000 W braucht in einer Stunde 2 kWh.</p>
<div class="bsp">Du hebst 50 N auf 2 m Höhe: W = 100 J. Schaffst du das in 2 s, ist P = 50 W.</div>`,

"physik.energie": `
<h4>Energieformen</h4>
<p>Bewegungsenergie, Lageenergie, Wärme, elektrische, chemische Energie, Strahlungsenergie, Kernenergie.</p>
<div class="merk">Energie geht nie verloren – sie wird umgewandelt (Energieerhaltung). Oft entsteht dabei ungenutzte Wärme.</div>
<div class="fig" data-g="energiekette">Eine Energieumwandlungskette.</div>
<h4>Wärmetransport</h4>
<p><b>Leitung</b> (Metalllöffel), <b>Strömung</b> (Heizkörper, Wind), <b>Strahlung</b> (Sonne). Dämmstoffe wie Styropor und Wolle leiten schlecht – sie halten warm.</p>
<h4>Erneuerbare Energie</h4>
<p>Wasser, Wind, Sonne, Biomasse, Erdwärme – sie erschöpfen sich nicht und verursachen kaum CO₂ (Kohlenstoffdioxid).</p>`,

"digital.daten": `
<h4>Tabellenkalkulation</h4>
<p>Zellen heißen nach Spalte und Zeile (B3). Formeln beginnen mit <b>=</b>: =A1+A2, =SUMME(A1:A10), =MITTELWERT(B2:B8), =MAX(), =MIN(), =ANZAHL().</p>
<p><b>Relative</b> Bezüge passen sich beim Kopieren an, <b>absolute</b> ($A$1) nicht.</p>
<h4>Diagramme</h4>
<p>Säulen- und Balkendiagramm: vergleichen. Liniendiagramm: Entwicklung. Kreisdiagramm: Anteile.</p>
<h4>Daten sichern</h4>
<p>Regelmäßig <b>Backups</b> (externe Festplatte, Cloud). Cloud = Speicher auf fremden Servern im Internet.</p>`,

"digital.medien": `
<h4>Urheberrecht</h4>
<p>Texte, Bilder, Musik und Videos gehören ihren Urhebern. Verwenden nur mit Erlaubnis oder passender Lizenz (z. B. Creative Commons) und mit Quellenangabe.</p>
<h4>Informationen prüfen</h4>
<p>Wer steckt dahinter? Gibt es Quellen? Berichten seriöse Medien auch? Ist das Bild echt (Rückwärtssuche)? Vorsicht bei <b>Deepfakes</b>, Clickbait und Filterblasen.</p>
<h4>Datenschutz</h4>
<p>Die <b>DSGVO</b> (Datenschutz-Grundverordnung) schützt persönliche Daten in der EU (Europäischen Union). Weniger teilen ist mehr – Privatsphäre-Einstellungen prüfen.</p>`,

"digital.programmieren": `
<h4>Grundbausteine</h4>
<ul><li><b>Variable</b>: benannter Speicher (punkte = 0)</li>
<li><b>Schleife</b>: Wiederholung (wiederhole 10-mal / for, while)</li>
<li><b>Bedingung</b>: if … else</li>
<li><b>Ein- und Ausgabe</b>: input, print</li></ul>
<pre class="calc">zahl = 7
if zahl > 5:
    print("groß")
else:
    print("klein")</pre>
<h4>Binärsystem</h4>
<p>Stellenwerte 8 – 4 – 2 – 1: 1011 = 8 + 2 + 1 = 11. Ein Bildpunkt (Pixel) besteht aus Rot-, Grün- und Blauanteil (RGB).</p>`,

"kreativ.musik": `
<h4>Epochen</h4>
<table><tr><th>Epoche</th><th>Zeit</th><th>Komponisten</th></tr>
<tr><td>Barock</td><td>ca. 1600–1750</td><td>Bach, Vivaldi, Händel</td></tr>
<tr><td>Wiener Klassik</td><td>ca. 1750–1820</td><td>Haydn, Mozart, Beethoven</td></tr>
<tr><td>Romantik</td><td>ca. 1820–1900</td><td>Schubert, Strauss, Brahms</td></tr>
<tr><td>20. Jh.</td><td>ab 1900</td><td>Mahler, Schönberg; Jazz, Rock, Pop</td></tr></table>
<h4>Dur und Moll</h4>
<p>Dur klingt meist hell und fröhlich, Moll dunkler und traurig. Eine Tonleiter hat 7 verschiedene Töne.</p>
<p>Dynamik: crescendo (lauter werden), decrescendo (leiser werden).</p>`,

"kreativ.kunst": `
<h4>Wiener Moderne um 1900</h4>
<p><b>Secession</b> („Der Zeit ihre Kunst, der Kunst ihre Freiheit“), <b>Gustav Klimt</b> (Gold, Ornamente), <b>Egon Schiele</b> (Expressionismus), Otto Wagner (Architektur, Stadtbahn).</p>
<h4>Kunstrichtungen</h4>
<p><b>Impressionismus</b> (Monet: Licht, Augenblick), <b>Kubismus</b> (Picasso: zerlegte Formen), <b>Pop-Art</b> (Warhol: Alltag und Werbung).</p>
<div class="fig" data-g="kunststile" data-a='{"s":["jugendstil","impressionismus","kubismus","popart"]}'>Woran man die Richtungen erkennt – eigene Beispielbilder, keine echten Werke.</div>
<h4>Zentralperspektive</h4>
<p>Der <b>Horizont</b> liegt auf Augenhöhe. Alle Linien, die nach hinten in die Tiefe gehen, laufen in einem Punkt auf dem Horizont zusammen: dem <b>Fluchtpunkt</b>. Senkrechte Linien bleiben senkrecht.</p>
<div class="fig" data-g="fluchtpunkt">Straße und Hauswände: Die roten Fluchtlinien treffen sich im Fluchtpunkt.</div>
<h4>Typografie und Logo</h4>
<p><b>Typografie</b> heißt Gestalten mit Schrift. Schriften <b>mit Serifen</b> (kleine Füßchen) wirken klassisch, Schriften <b>ohne Serifen</b> klar und modern. Ein gutes <b>Logo</b> ist einfach, auch klein gut lesbar und kommt mit wenigen Farben aus.</p>
<div class="fig" data-g="typografie">Serifen sind die kleinen Querstriche an den Enden der Buchstaben.</div>`,

"kreativ.sport": `
<h4>Trainieren</h4>
<p><b>Ausdauer</b> (Laufen, Radfahren), <b>Kraft</b>, <b>Schnelligkeit</b>, <b>Beweglichkeit</b>, <b>Koordination</b>. Faustregel Maximalpuls: 220 − Alter.</p>
<h4>Erste Hilfe</h4>
<ol><li>Eigenschutz, Unfallstelle absichern</li><li>Notruf: <b>144</b> Rettung, 122 Feuerwehr, 133 Polizei, <b>112</b> Euronotruf</li><li>Lebenswichtige Funktionen prüfen, stabile Seitenlage oder Herzdruckmassage</li></ol>
<h4>Fair Play</h4>
<p>Regeln achten, Gegner respektieren, kein Doping.</p>`,

"kreativ.beruf": `
<h4>Wege nach der 8. Schulstufe</h4>
<ul><li><b>AHS-Oberstufe</b> (allgemeinbildende höhere Schule; 4 Jahre, Matura)</li>
<li><b>BHS</b> (berufsbildende höhere Schule; 5 Jahre, Matura + Berufsausbildung): HTL (Höhere Technische Lehranstalt), HAK (Handelsakademie), HLW (Höhere Lehranstalt für wirtschaftliche Berufe), BAfEP (Bildungsanstalt für Elementarpädagogik) …</li>
<li><b>BMS</b> (berufsbildende mittlere Schule, Fachschule; 1–4 Jahre)</li>
<li><b>Polytechnische Schule</b> (1 Jahr) → <b>Lehre</b> (2–4 Jahre, Betrieb + Berufsschule)</li></ul>
<div class="merk">In Österreich gilt die <b>Ausbildungspflicht bis 18</b>.</div>
<h4>Sich orientieren</h4>
<p>Stärken und Interessen erkennen, Interessenstests (bic.at), Berufsinformationszentren des AMS (Arbeitsmarktservice), Schnuppertage, Berufsmessen (BeSt in Wien).</p>`
});

window.LERN_UEB = Object.assign(window.LERN_UEB || {}, {
"mathe.rational": `
<li>(−7) + 12 ;; (−4) − 9 ;; 5 − (−8) || 5 ;; −13 ;; 13</li>
<li>(−6) · 7 ;; (−48) : (−6) ;; (−2)³ || −42 ;; 8 ;; −8</li>
<li>Ordne: −3; 2; −7; 0; −1 || −7 &lt; −3 &lt; −1 &lt; 0 &lt; 2</li>
<li>Kontostand −85 €, Einzahlung 120 €. Neuer Stand? || 35 €</li>
<li class="plus">Berechne: (−3) · 4 − (−20) : 5 || −12 + 4 = −8</li>`,
"mathe.terme": `
<li>Vereinfache: 5a + 3b − 2a + b || 3a + 4b</li>
<li>Löse die Klammer auf: 4(2x − 3) ;; −(5 − x) || 8x − 12 ;; −5 + x</li>
<li>Löse: 3x + 7 = 31 ;; 5x − 4 = 2x + 11 || x = 8 ;; x = 5</li>
<li>Das Dreifache einer Zahl vermindert um 8 ergibt 25. Welche Zahl? || 11</li>
<li class="plus">Ein Rechteck ist 4 cm länger als breit, der Umfang beträgt 36 cm. Wie lang sind die Seiten? || 2x + 2(x + 4) = 36 → x = 7; 7 cm und 11 cm</li>`,
"mathe.prozent": `
<li>15 % von 240 ;; 8 % von 1 250 || 36 ;; 100</li>
<li>18 von 72 sind wie viel Prozent? || 25 %</li>
<li>30 % sind 42 €. Grundwert? || 140 €</li>
<li>Ein Rad kostet 480 €, 15 % Rabatt. Neuer Preis? || 408 €</li>
<li class="plus">Ein Preis steigt um 10 % und sinkt dann um 10 %. Ist er wieder gleich? || Nein: 100 → 110 → 99, also 1 % weniger.</li>`,
"mathe.prop": `
<li>5 kg Äpfel kosten 9 €. Was kosten 8 kg? || 14,40 €</li>
<li>6 Pumpen leeren ein Becken in 10 h. Wie lange brauchen 4 Pumpen? || 15 h</li>
<li>Direkt, indirekt oder nicht proportional? Fahrzeit und Geschwindigkeit bei gleicher Strecke || indirekt</li>
<li>Karte 1 : 50 000, 6 cm. Wirkliche Länge? || 3 km</li>
<li class="plus">Ein Vorrat reicht 12 Personen 15 Tage. Nach 5 Tagen kommen 3 Personen dazu. Wie lange reicht der Rest? || Rest: 12 · 10 = 120 Personentage : 15 = 8 Tage</li>`,
"mathe.flaechen": `
<li>Dreieck g = 9 cm, h = 6 cm ;; Parallelogramm a = 7 cm, h = 4 cm || 27 cm² ;; 28 cm²</li>
<li>Trapez a = 10 cm, c = 6 cm, h = 5 cm ;; Raute e = 8 cm, f = 5 cm || 40 cm² ;; 20 cm²</li>
<li>Im Dreieck α = 48°, β = 75°. γ = ? || 57°</li>
<li class="plus">Ein Grundstück hat Trapezform: a = 40 m, c = 24 m, h = 15 m. 1 m² kostet 250 €. Preis? || 480 m² · 250 € = 120 000 €</li>`,
"mathe.pythagoras": `
<li>Katheten 9 cm und 12 cm. Hypotenuse? || 15 cm</li>
<li>Hypotenuse 26 cm, eine Kathete 10 cm. Andere Kathete? || 24 cm</li>
<li>Ist das Dreieck 7 – 24 – 25 rechtwinklig? || Ja: 49 + 576 = 625</li>
<li>Dreiecksprisma: G = 12 cm², h = 9 cm. Volumen? || 108 cm³</li>
<li class="plus">Eine 5 m lange Leiter steht 1,4 m von der Wand entfernt. Wie hoch reicht sie? || √(25 − 1,96) = √23,04 = 4,8 m</li>`,
"mathe.statistik": `
<li>Mittelwert ;; Median von 3, 8, 5, 12, 7 || 7 ;; 7</li>
<li>Spannweite von 14, −2, 9, 21, 5 || 23</li>
<li>Median von 4, 9, 2, 11 || 6,5</li>
<li>12 von 48 Kindern spielen Fußball. Relative Häufigkeit in %? || 25 %</li>
<li class="plus">Noten: 1, 2, 2, 3, 5. Warum unterscheiden sich Mittelwert und Median? || Mittelwert 2,6, Median 2 – die 5 ist ein Ausreißer.</li>`,
"deutsch.lesen": `
<li>Nenne drei mögliche Absichten eines Textes. || informieren, überzeugen, unterhalten (auch appellieren)</li>
<li>Unterscheide: Fakt oder Meinung? „Wien hat 23 Bezirke.“ ;; „Wien ist die schönste Stadt.“ || Fakt ;; Meinung</li>
<li>Worauf achtest du bei einem Diagramm zuerst? || Titel, Achsen, Einheiten, Quelle</li>
<li class="plus">Lies eine Kurzgeschichte und benenne den Wendepunkt. || individuell – die Stelle, an der sich die Situation entscheidend ändert</li>`,
"deutsch.schreiben": `
<li>Welche Zeitform hat die Inhaltsangabe? || Präsens</li>
<li>Was gehört in die Einleitung einer Inhaltsangabe? || Titel, Autor/in, Textsorte, Thema</li>
<li>Formuliere ein Argument für längere Pausen (Behauptung, Begründung, Beispiel). || zum Beispiel: Längere Pausen verbessern die Konzentration, weil … Studien zeigen …</li>
<li>Nenne zwei Eigenschaften einer Figur aus einem Buch mit Beleg. || individuell, mit Textstelle</li>
<li class="plus">Schreib einen Leserbrief (ca. 150 Wörter) zum Thema Handyverbot. || Bezug, Meinung, 2–3 Argumente, Schluss mit Forderung</li>`,
"deutsch.rechtschreibung": `
<li>Richtig schreiben: Rytmus ;; Maschiene ;; reperieren || Rhythmus ;; Maschine ;; reparieren</li>
<li>Groß oder klein? (a/A)bends ;; heute (a/A)bend ;; am (m/M)ontag || abends ;; Abend ;; Montag</li>
<li>Zusammen oder getrennt? (Rad fahren) ich will ___ ;; beim ___ || Rad fahren ;; Radfahren</li>
<li>Setze die Kommas: Das Haus das wir gekauft haben steht am Waldrand. || Das Haus, das wir gekauft haben, steht am Waldrand.</li>
<li class="plus">Finde 3 Fehler: „Ich weis nicht ob er Morgen kommt.“ || Ich weiß nicht, ob er morgen kommt.</li>`,
"deutsch.grammatik": `
<li>Ins Passiv: „Der Hund beißt den Briefträger.“ || Der Briefträger wird vom Hund gebissen.</li>
<li>Konjunktiv I: er hat ;; sie kommt || er habe ;; sie komme</li>
<li>Konjunktiv II: ich bin ;; wir gehen || ich wäre ;; wir gingen (würden gehen)</li>
<li>Indirekte Rede: Lisa sagt: „Ich bin müde.“ || Lisa sagt, sie sei müde.</li>
<li>Welche Gliedsatzart? „obwohl es regnet“ ;; „damit du es verstehst“ || konzessiv ;; final</li>
<li class="plus">Bestimme alle Attribute: „Das alte Haus meiner Oma am See wird renoviert.“ || alte; meiner Oma; am See</li>`,
"deutsch.literatur": `
<li>Nenne die drei literarischen Gattungen. || Epik, Lyrik, Dramatik</li>
<li>Welches Stilmittel? „Der Wind flüstert.“ ;; „Haare wie Gold“ || Personifikation ;; Vergleich</li>
<li>Typische Merkmale einer Kurzgeschichte? || unvermittelter Anfang, Alltag, Wendepunkt, offenes Ende</li>
<li>Was ist ein auktorialer Erzähler? || ein allwissender Erzähler</li>
<li class="plus">Warum ist eine Ballade eine Mischform? || Sie ist ein Gedicht (Lyrik), erzählt eine Handlung (Epik) und hat oft Dialoge (Dramatik).</li>`,
"englisch.grammatik-e": `
<li>Past simple: buy ;; think ;; write || bought ;; thought ;; wrote</li>
<li>Fill in: I ___ (know) him for three years. || have known</li>
<li>will or going to: Look! He ___ fall! || is going to</li>
<li>If you ___ (study), you will pass. || study</li>
<li>Comparison: expensive ;; bad || more expensive, most expensive ;; worse, worst</li>
<li class="plus">Correct: „I have seen him yesterday.“ || I saw him yesterday. (yesterday → past simple)</li>`,
"englisch.wortschatz": `
<li>English: Umwelt ;; Gepäck ;; Verletzung || environment ;; luggage ;; injury</li>
<li>Deutsch: reliable ;; curious ;; abroad || zuverlässig ;; neugierig ;; im Ausland</li>
<li>Three forms: take ;; speak ;; catch || took, taken ;; spoke, spoken ;; caught, caught</li>
<li class="plus">Write five sentences about protecting the environment. || zum Beispiel: We should recycle more. We could use public transport …</li>`,
"englisch.kommunikation": `
<li>Say your opinion: Should school start later? || zum Beispiel: In my opinion school should start later because teenagers need more sleep.</li>
<li>Tell about your last holiday (4 sentences, past simple). || zum Beispiel: Last summer I went to Croatia. We swam in the sea …</li>
<li>Wie beendest du eine informelle E-Mail? || Write back soon! / Best wishes, Name</li>
<li class="plus">Write a blog post (100 words) about your plans for next summer. || going to / will, Absätze, Begrüßung und Schluss</li>`,
"geschichte.neuzeit": `
<li>Ordne: Reformation, Buchdruck, Kolumbus in Amerika, Ende des Dreißigjährigen Kriegs || Buchdruck (um 1450), Kolumbus (1492), Reformation (1517), Ende des Kriegs (1648)</li>
<li>Was kritisierte Martin Luther? || den Ablasshandel und Missstände in der Kirche</li>
<li>Wann belagerten die Osmanen Wien? || 1529 und 1683</li>
<li class="plus">Warum war der Buchdruck so wichtig für die Reformation? || Luthers Schriften und die Bibel auf Deutsch verbreiteten sich schnell.</li>`,
"geschichte.revolution": `
<li>Nenne zwei Reformen Maria Theresias. || Unterrichtspflicht (1774), Verwaltungsreform, Heeresreform</li>
<li>Was bedeutet „Freiheit, Gleichheit, Brüderlichkeit“? || Ziele der Französischen Revolution 1789</li>
<li>Was geschah beim Wiener Kongress? || Europa wurde nach Napoleon 1814/15 neu geordnet.</li>
<li>Was forderten die Revolutionäre 1848? || Verfassung, Pressefreiheit, Ende der Grundherrschaft</li>
<li class="plus">Vergleiche Absolutismus und Demokratie in zwei Sätzen. || Im Absolutismus hat einer alle Macht; in der Demokratie geht die Macht vom Volk aus und ist geteilt.</li>`,
"geschichte.industrie": `
<li>Nenne drei Erfindungen der Industrialisierung. || Dampfmaschine, mechanischer Webstuhl, Eisenbahn</li>
<li>Was war die soziale Frage? || die Not der Arbeiter: lange Arbeitszeit, Kinderarbeit, Armut</li>
<li>Wann fuhr die erste Dampfeisenbahn in Österreich? || 1837</li>
<li class="plus">Welche Errungenschaften der Arbeiterbewegung nützen dir heute? || z. B. Sozialversicherung, Urlaub, 40-Stunden-Woche, Verbot der Kinderarbeit</li>`,
"geschichte.polbild": `
<li>Nenne die drei Staatsgewalten. || Gesetzgebung, Vollziehung, Gerichtsbarkeit</li>
<li>Ab wann darf man in Österreich wählen? || ab 16</li>
<li>Nenne drei Kinderrechte. || z. B. Bildung, Schutz vor Gewalt, Mitbestimmung, Gesundheit</li>
<li class="plus">Warum ist Pressefreiheit für eine Demokratie wichtig? || Bürgerinnen und Bürger brauchen unabhängige Informationen, um Macht zu kontrollieren und zu wählen.</li>`,
"geografie.oesterreich": `
<li>Nenne die fünf Großlandschaften Österreichs. || Alpen, Alpenvorland, Granit- und Gneishochland, Wiener Becken, Pannonisches Tiefland</li>
<li>Wie viele Einwohner hat Österreich ;; Wien? || rund 9 Millionen ;; rund 2 Millionen</li>
<li>Größter Nationalpark Österreichs? || Hohe Tauern</li>
<li class="plus">Warum leben in den Alpen weniger Menschen als im Wiener Becken? || wenig ebene Fläche, raues Klima, Naturgefahren, weniger Arbeitsplätze</li>`,
"geografie.wirtschaft": `
<li>Ordne den Sektoren zu: Bäuerin ;; Autobauer ;; Lehrer || primär ;; sekundär ;; tertiär</li>
<li>Woher kommt der meiste Strom in Österreich? || Wasserkraft</li>
<li>Was ist der Unterschied zwischen brutto und netto? || Brutto vor, netto nach Abzug von Steuern und Sozialversicherung</li>
<li class="plus">Zeichne einen einfachen Wirtschaftskreislauf mit Haushalten und Unternehmen. || Arbeit → Unternehmen, Lohn → Haushalte, Konsumausgaben → Unternehmen, Güter → Haushalte</li>`,
"geografie.raum": `
<li>Was bedeutet Pendeln? || regelmäßiges Fahren zwischen Wohn- und Arbeitsort</li>
<li>Nenne zwei Folgen der Bodenversiegelung. || Hochwassergefahr, Verlust von Ackerland, Hitze in Städten</li>
<li>Was schützt vor Muren und Lawinen? || Schutzwald, Verbauungen, Gefahrenzonenpläne</li>
<li class="plus">Plane einen „sanften“ Urlaub in den Alpen. || Anreise mit Bahn, regionale Unterkunft und Essen, Wandern statt Skigebiet-Neubau</li>`,
"biologie.kreislauf": `
<li>Arterien führen … ;; Venen führen … || vom Herzen weg ;; zum Herzen hin</li>
<li>Aufgaben von: roten Blutkörperchen ;; weißen Blutkörperchen ;; Blutplättchen || Sauerstofftransport ;; Abwehr ;; Gerinnung</li>
<li>Wo findet der Gasaustausch statt? || in den Lungenbläschen</li>
<li class="plus">Warum steigt beim Sport der Puls? || Die Muskeln brauchen mehr Sauerstoff und Energie – das Herz pumpt schneller.</li>`,
"biologie.verdauung": `
<li>Ordne: Dünndarm, Mund, Magen, Dickdarm, Speiseröhre || Mund, Speiseröhre, Magen, Dünndarm, Dickdarm</li>
<li>Welches Organ bildet Galle ;; Insulin? || Leber ;; Bauchspeicheldrüse</li>
<li>Nenne drei Nährstoffgruppen. || Kohlenhydrate, Fette, Eiweiße (dazu Vitamine, Mineralstoffe)</li>
<li class="plus">Warum ist Vollkornbrot gesünder als Weißbrot? || mehr Ballaststoffe, Vitamine und Mineralstoffe; macht länger satt</li>`,
"biologie.nerven": `
<li>Was gehört zum zentralen Nervensystem? || Gehirn und Rückenmark</li>
<li>Was ist ein Reflex? Nenne ein Beispiel. || unwillkürliche schnelle Reaktion, z. B. Lidschlag, Kniesehnenreflex</li>
<li>Aufgabe der Pupille ;; der Netzhaut || Lichtmenge regeln ;; Licht in Nervensignale umwandeln</li>
<li class="plus">Warum soll man nach Alkohol nicht Rad fahren? || Reaktionszeit und Urteilsvermögen sind verschlechtert.</li>`,
"biologie.gesundheit": `
<li>Wogegen helfen Antibiotika? || gegen Bakterien (nicht gegen Viren)</li>
<li>Wie funktioniert eine Impfung? || Der Körper bildet Abwehrstoffe gegen abgeschwächte oder Teile von Erregern.</li>
<li>Was schützt vor sexuell übertragbaren Krankheiten? || Kondome</li>
<li class="plus">Woran erkennt man eine Sucht? || Kontrollverlust, Entzugserscheinungen, Vernachlässigung anderer Dinge</li>`,
"physik.kraft": `
<li>Gewichtskraft von 45 kg auf der Erde? || 450 N</li>
<li>Hebel: 60 N bei 2 m. Welche Kraft bei 3 m auf der anderen Seite? || 40 N</li>
<li>Druck: 500 N auf 25 cm² || 20 N/cm²</li>
<li>Warum sinkt man mit Schneeschuhen weniger ein? || große Fläche → kleiner Druck</li>
<li class="plus">Am Mond ist g ≈ 1,6 N/kg. Wie schwer ist dort ein 60-kg-Astronaut? || 96 N (Masse bleibt 60 kg)</li>`,
"physik.bewegung": `
<li>Ein Radfahrer fährt 45 km in 3 h. Geschwindigkeit? || 15 km/h</li>
<li>90 km/h in m/s ;; 10 m/s in km/h || 25 m/s ;; 36 km/h</li>
<li>Wie lange braucht man für 240 km bei 80 km/h? || 3 h</li>
<li>Leistung: 1 200 J in 4 s || 300 W</li>
<li class="plus">Ein 2 000-W-Föhn läuft 15 min. Wie viele kWh? Kosten bei 0,30 €/kWh? || 0,5 kWh; 0,15 €</li>`,
"physik.energie": `
<li>Energieumwandlung beim Fahrraddynamo? || Bewegungsenergie → elektrische Energie</li>
<li>Nenne die drei Arten des Wärmetransports. || Leitung, Strömung, Strahlung</li>
<li>Nenne drei erneuerbare Energiequellen. || Wasser, Wind, Sonne (auch Biomasse, Erdwärme)</li>
<li class="plus">Warum wird eine Glühbirne heiß, eine LED (Leuchtdiode) kaum? || Die Glühbirne wandelt den Großteil der Energie in Wärme um, die LED in Licht – sie ist effizienter.</li>`,
"digital.daten": `
<li>Formel für die Summe von B2 bis B9 || =SUMME(B2:B9)</li>
<li>Welches Diagramm für Anteile ;; für eine Entwicklung? || Kreisdiagramm ;; Liniendiagramm</li>
<li>Was bewirkt $ in $A$1? || absoluter Bezug – ändert sich beim Kopieren nicht</li>
<li class="plus">Erstelle eine Taschengeld-Tabelle mit Einnahmen, Ausgaben und Kontostand (Formel). || z. B. Kontostand C3 = C2 + A3 − B3</li>`,
"digital.medien": `
<li>Darfst du ein Lied als Hintergrundmusik in dein YouTube-Video einbauen? || Nur mit Lizenz/Erlaubnis oder lizenzfreier Musik</li>
<li>Nenne drei Schritte, um eine Nachricht zu prüfen. || Quelle, Datum, andere seriöse Medien, Bild-Rückwärtssuche</li>
<li>Was ist eine Filterblase? || Man sieht vor allem Inhalte, die zur eigenen Meinung passen.</li>
<li class="plus">Erkläre, warum Influencer-Werbung gekennzeichnet sein muss. || Damit man erkennt, dass für den Beitrag bezahlt wurde.</li>`,
"digital.programmieren": `
<li>Binär → dezimal: 1010 ;; 1111 || 10 ;; 15</li>
<li>Was gibt aus? x = 4; for i in range(3): x = x + 2; print(x) || 10</li>
<li>Was ist der Unterschied zwischen Schleife und Bedingung? || Schleife wiederholt, Bedingung entscheidet</li>
<li class="plus">Schreib ein Programm (Pseudocode), das „gerade“ oder „ungerade“ ausgibt. || if zahl % 2 == 0: print("gerade") else: print("ungerade")</li>`,
"kreativ.musik": `
<li>Ordne den Epochen zu: Bach ;; Mozart ;; Schubert || Barock ;; Wiener Klassik ;; Romantik</li>
<li>Was bedeutet crescendo? || allmählich lauter</li>
<li>Wie klingt Moll meist? || dunkler, traurig</li>
<li class="plus">Vergleiche ein Stück von Vivaldi mit einem Popsong: Besetzung, Tempo, Wirkung. || individuell</li>`,
"kreativ.kunst": `
<li>Wer malte „Der Kuss“ ;; „Sternennacht“? || Gustav Klimt ;; Vincent van Gogh</li>
<li>Merkmale des Impressionismus? || Licht, Augenblick, sichtbare Pinselstriche, Malen im Freien</li>
<li>Was ist ein Fluchtpunkt? || der Punkt, auf den alle Tiefenlinien zulaufen</li>
<li class="plus">Gestalte dein Namenslogo – nur mit Schrift und zwei Farben. || Typografie, Kontrast, Lesbarkeit</li>`,
"kreativ.sport": `
<li>Notrufnummern: Rettung ;; Feuerwehr ;; Polizei ;; Euronotruf || 144 ;; 122 ;; 133 ;; 112</li>
<li>Maximalpuls einer 13-Jährigen (Faustregel)? || 207</li>
<li>Nenne die fünf motorischen Grundeigenschaften. || Ausdauer, Kraft, Schnelligkeit, Beweglichkeit, Koordination</li>
<li class="plus">Plane eine Woche Training mit drei Einheiten (Ausdauer, Kraft, Spiel). || z. B. Mo Laufen 30 min, Mi Zirkeltraining, Sa Ballspiel</li>`,
"kreativ.beruf": `
<li>Nenne die Wege nach der 8. Schulstufe. || AHS-Oberstufe, BHS, BMS, Polytechnische Schule + Lehre</li>
<li>Was gehört in eine Bewerbung? || Bewerbungsschreiben, Lebenslauf, Zeugnisse</li>
<li>Bis zu welchem Alter gilt die Ausbildungspflicht? || bis 18</li>
<li class="plus">Schreib drei Stärken auf und finde dazu zwei passende Berufe. || individuell, z. B. handwerklich geschickt → Tischler/in, Mechatroniker/in</li>`
});
