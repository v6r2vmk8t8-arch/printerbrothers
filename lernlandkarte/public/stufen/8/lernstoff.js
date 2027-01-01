/* Lernstoff und Übungen 8. Schulstufe (4. Klasse Mittelschule / AHS)
   Übungen: <li>Aufgabe || Lösung</li>, <li class="plus"> = Profi-Aufgabe, " ;; " trennt Teilaufgaben. */
window.LERN = Object.assign(window.LERN || {}, {

"mathe.gleichungen": `
<h4>Gleichungen mit Klammern</h4>
<p>Zuerst Klammern auflösen, dann gleichartige Glieder zusammenfassen, dann x isolieren.</p>
<pre class="calc">3(x − 2) + 4 = 19
  3x − 6 + 4 = 19
     3x − 2 = 19   | + 2
         3x = 21   | : 3
          x = 7</pre>
<h4>Gleichungen mit Brüchen</h4>
<p>Mit dem Nenner multiplizieren, damit der Bruch verschwindet: {x/4} + 3 = 8 → {x/4} = 5 → x&nbsp;=&nbsp;20.</p>
<h4>Formeln umformen</h4>
<p>Formeln sind Gleichungen mit Buchstaben. Man formt genauso um: v = {s/t} &nbsp;→&nbsp; s = v · t &nbsp;→&nbsp; t = {s/v}.</p>
<div class="merk">Immer die Probe machen: Lösung in die Ausgangsgleichung einsetzen.</div>`,

"mathe.funktionen": `
<h4>Lineare Funktion</h4>
<p>Eine lineare Funktion hat die Form <b>y = k · x + d</b>. Ihr Graph ist eine Gerade.</p>
<ul><li><b>k</b> = Steigung: Um wie viel steigt y, wenn x um 1 größer wird? k &gt; 0 steigend, k &lt; 0 fallend.</li>
<li><b>d</b> = Schnittpunkt mit der y-Achse (bei x = 0).</li></ul>
<h4>Steigung aus zwei Punkten</h4>
<div class="merk">k = {y₂ − y₁/x₂ − x₁}</div>
<div class="bsp">P(1 | 2), Q(3 | 8): k = {8 − 2/3 − 1} = 3</div>
<h4>Nullstelle</h4>
<p>Dort schneidet die Gerade die x-Achse: y = 0 setzen. 2x − 6 = 0 → x = 3.</p>
<h4>Im Alltag</h4>
<p>Taxi: 4 € Grundgebühr + 1,50 € pro km → y = 1,5x + 4.</p>`,

"mathe.potenzen": `
<h4>Potenzen</h4>
<p>2⁵ = 2 · 2 · 2 · 2 · 2 = 32. Basis 2, Hochzahl (Exponent) 5. (−3)² = 9, aber (−3)³ = −27.</p>
<h4>Rechenregeln (gleiche Basis)</h4>
<table><tr><th>Regel</th><th>Beispiel</th></tr>
<tr><td>multiplizieren: Hochzahlen addieren</td><td>a³ · a⁴ = a⁷</td></tr>
<tr><td>dividieren: Hochzahlen subtrahieren</td><td>a⁶ : a² = a⁴</td></tr>
<tr><td>potenzieren: Hochzahlen multiplizieren</td><td>(a²)³ = a⁶</td></tr></table>
<h4>Negative Hochzahlen</h4>
<p>10⁻¹ = 0,1 &nbsp; 10⁻² = 0,01 &nbsp; 10⁻³ = 0,001. Allgemein: a⁻ⁿ = 1 : aⁿ. a⁰ = 1.</p>
<h4>Gleitkommadarstellung</h4>
<p>Eine Ziffer vor dem Komma, dann · 10 hoch: 45 000 000 = 4,5 · 10⁷; 0,0007 = 7 · 10⁻⁴.</p>
<h4>Quadratwurzel</h4>
<p>√49 = 7, weil 7 · 7 = 49. Wurzeln aus Nicht-Quadratzahlen sind irrational (√2 ≈ 1,414).</p>`,

"mathe.binom": `
<h4>Summen multiplizieren</h4>
<p>Jedes Glied mit jedem: (x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6.</p>
<h4>Die binomischen Formeln</h4>
<div class="merk">(a + b)² = a² + 2ab + b²<br>(a − b)² = a² − 2ab + b²<br>(a + b)(a − b) = a² − b²</div>
<div class="bsp">(x + 5)² = x² + 10x + 25 &nbsp; (2y − 3)² = 4y² − 12y + 9</div>
<h4>Kopfrechnen</h4>
<p>31² = (30 + 1)² = 900 + 60 + 1 = 961. &nbsp; 19 · 21 = (20 − 1)(20 + 1) = 400 − 1 = 399.</p>
<h4>Faktorisieren</h4>
<p>Herausheben: 3x + 12 = 3(x + 4). Binomische Formel rückwärts: x² − 81 = (x + 9)(x − 9).</p>
<div class="tipp">Häufiger Fehler: (a + b)² ist NICHT a² + b² – das mittlere Glied 2ab nicht vergessen!</div>`,

"mathe.kreis": `
<h4>Begriffe</h4>
<p>Radius r (Mittelpunkt bis Rand), Durchmesser d = 2r. Die Kreiszahl <b>π ≈ 3,14</b> ist das Verhältnis von Umfang zu Durchmesser.</p>
<div class="fig" data-g="kreis">Radius, Durchmesser und Kreisring.</div>
<h4>Formeln</h4>
<div class="merk">Umfang: u = 2 · r · π = d · π<br>Fläche: A = r² · π</div>
<div class="bsp">r = 5 cm: u = 2 · 5 · 3,14 = 31,4 cm; A = 25 · 3,14 = 78,5 cm²</div>
<h4>Kreisring</h4>
<p>A = (R² − r²) · π, wobei R der äußere und r der innere Radius ist.</p>
<h4>Rückwärts rechnen</h4>
<p>Aus dem Umfang den Durchmesser: d = u : π. Aus der Fläche den Radius: r = √(A : π).</p>`,

"mathe.koerper": `
<h4>Prismen und Zylinder</h4>
<p>Volumen = Grundfläche · Höhe. Zylinder: <b>V = r² · π · h</b>. Mantel: M = 2 · r · π · h.</p>
<div class="fig" data-g="koerper">Geometrische Körper im Überblick.</div>
<h4>Spitze Körper</h4>
<p>Pyramide und Kegel haben ein Drittel des Volumens des passenden Prismas bzw. Zylinders.</p>
<div class="merk">Pyramide: V = {G · h/3} &nbsp; Kegel: V = {r² · π · h/3}</div>
<h4>Kugel</h4>
<div class="merk">V = 4/3 · r³ · π &nbsp; O = 4 · r² · π</div>
<h4>Einheiten</h4>
<p>1 dm³ = 1 Liter = 1 000 cm³; 1 m³ = 1 000 Liter.</p>`,

"mathe.statistik": `
<h4>Wahrscheinlichkeit</h4>
<div class="merk">P = {Anzahl der günstigen Ergebnisse/Anzahl der möglichen Ergebnisse}</div>
<p>Würfel: P(6) = 1/6; P(gerade Zahl) = 3/6 = 1/2. Wahrscheinlichkeiten liegen zwischen 0 (unmöglich) und 1 (sicher).</p>
<p>Zweistufig (z. B. zweimal Münze): Wahrscheinlichkeiten entlang eines Pfades multiplizieren: P(Kopf, Kopf) = 1/2 · 1/2 = 1/4.</p>
<h4>Prozentuelle Änderung</h4>
<p>+ 15 % → · 1,15; − 15 % → · 0,85. Zuerst + 25 %, dann − 20 % ergibt wieder den Ausgangswert (1,25 · 0,8 = 1).</p>
<h4>Zinseszins</h4>
<p>Zinsen werden mitverzinst: K<sub>n</sub> = K · (1 + {p/100})ⁿ. 1 000 € mit 2 % für 2 Jahre: 1 000 · 1,02² = 1 040,40 €.</p>`,

"deutsch.lesen": `
<h4>Lesestrategien</h4>
<ol><li>Überfliegen: Thema, Textsorte, Absicht?</li>
<li>Genau lesen, Schlüsselwörter markieren, unbekannte Wörter klären.</li>
<li>Abschnitte zusammenfassen, Kernaussage in einem Satz formulieren.</li></ol>
<h4>Information oder Meinung?</h4>
<p>Bericht und Nachricht informieren sachlich. Kommentar, Leserbrief und Glosse äußern eine Meinung. Achte auf wertende Wörter („leider“, „unverschämt“).</p>
<h4>Literarische Texte deuten</h4>
<p>Was passiert? Wer erzählt? Welche Symbole und Stilmittel? Was könnte gemeint sein? Jede Deutung mit Textstellen belegen.</p>`,

"deutsch.schreiben": `
<h4>Erörterung</h4>
<p><b>Einleitung</b> (Hinführung zum Thema, Frage) – <b>Hauptteil</b> (Argumente mit Begründung und Beispiel) – <b>Schluss</b> (eigene Meinung, Fazit, Ausblick).</p>
<ul><li>Linear: eine Seite wird begründet.</li>
<li>Dialektisch: Pro und Kontra werden abgewogen.</li></ul>
<div class="merk">Argument = Behauptung + Begründung + Beispiel</div>
<h4>Kommentar</h4>
<p>Meinungsbetont, aktuell, oft mit Ironie und einem pointierten Schluss.</p>
<h4>Bewerbung</h4>
<p>Bewerbungsschreiben (max. eine Seite, Betreff, „Sehr geehrte …“, warum ich, warum diese Firma) und tabellarischer Lebenslauf.</p>
<h4>Zitieren</h4>
<p>Wörtliche Zitate unter Anführungszeichen, Quelle immer angeben.</p>`,

"deutsch.rechtschreibung": `
<h4>das oder dass?</h4>
<p><b>das</b> kann man durch „dieses“ oder „welches“ ersetzen. <b>dass</b> ist eine Konjunktion und leitet einen Gliedsatz ein: Ich hoffe, dass …</p>
<h4>Verwechslungsgefahr</h4>
<ul><li>seid (von sein) – seit (zeitlich)</li><li>wider (gegen) – wieder (noch einmal)</li><li>end- (Ende) – ent- (Vorsilbe): endlich, entdecken</li></ul>
<h4>Komma</h4>
<p>Vor Gliedsätzen (weil, dass, obwohl, die/der/das als Relativpronomen) und bei Infinitivgruppen mit <b>um, ohne, statt, anstatt</b>: Er ging, ohne zu grüßen.</p>
<h4>Groß- und Kleinschreibung</h4>
<p>Nominalisierungen groß: alles Gute, beim Lesen. Tageszeiten nach Wochentagen: am Montagabend; aber: montags, abends.</p>`,

"deutsch.grammatik": `
<h4>Konjunktiv</h4>
<p><b>Konjunktiv I</b> für die indirekte Rede: er sei, sie habe, er komme. <b>Konjunktiv II</b> für Wünsche und Unwirkliches: er wäre, sie hätte, er käme – oder würde + Infinitiv.</p>
<h4>Passiv</h4>
<p>Vorgangspassiv: Das Fenster <b>wird</b> geöffnet. Zustandspassiv: Das Fenster <b>ist</b> geöffnet.</p>
<h4>Gliedsätze</h4>
<table><tr><th>Art</th><th>Einleitewort</th></tr>
<tr><td>kausal (Grund)</td><td>weil, da</td></tr><tr><td>final (Zweck)</td><td>damit, um … zu</td></tr>
<tr><td>konditional (Bedingung)</td><td>wenn, falls</td></tr><tr><td>konzessiv (Einräumung)</td><td>obwohl</td></tr>
<tr><td>temporal (Zeit)</td><td>als, nachdem, während</td></tr></table>
<h4>Sprache in Österreich</h4>
<p>Österreichisches Deutsch ist eine eigene Standardvarietät: Jänner, Paradeiser, Marille, Sackerl.</p>`,

"deutsch.literatur": `
<h4>Textsorten</h4>
<ul><li><b>Parabel</b>: lehrhafte Geschichte, die man übertragen muss (Kafka: „Gibs auf!“).</li>
<li><b>Novelle</b>: mittellange Erzählung um eine „unerhörte Begebenheit“.</li>
<li><b>Kurzgeschichte</b>: unvermittelter Beginn, offenes Ende, Alltagsmoment.</li></ul>
<h4>Drama</h4>
<p>Exposition – steigende Handlung – Höhepunkt – fallende Handlung – Katastrophe bzw. Lösung.</p>
<h4>Lyrik</h4>
<p>Paarreim aabb, Kreuzreim abab, umarmender Reim abba. Das lyrische Ich ist die Sprecherstimme.</p>
<h4>Stilmittel</h4>
<p>Metapher, Vergleich, Personifikation, Anapher, Alliteration, Hyperbel, Ironie, rhetorische Frage.</p>`,

"englisch.grammatik-e": `
<h4>Passive</h4>
<p><b>be + past participle</b>: English is spoken here. The bridge was built in 1990.</p>
<h4>If-clauses</h4>
<p>Type 1 (real): If it rains, I will stay at home. <b>Type 2</b> (unreal): If I had time, I would help you.</p>
<h4>Reported speech</h4>
<p>Backshift: am/is → was, will → would, can → could. Tom: „I am tired.“ → Tom said (that) he was tired.</p>
<h4>Relative clauses</h4>
<p><b>who</b> (people), <b>which</b> (things), <b>whose</b> (possession), <b>where</b> (places).</p>
<h4>More tenses</h4>
<p>Present perfect progressive: I have been waiting for an hour. Past perfect: The film had already started when we arrived.</p>`,

"englisch.wortschatz": `
<h4>Work and jobs</h4>
<p>application, CV (curriculum vitae = Lebenslauf), job interview, experience, skill, salary, employer, employee</p>
<h4>Society and politics</h4>
<p>government, election, society, equality, prejudice, refugee, freedom, justice</p>
<h4>Environment and science</h4>
<p>climate change, research, science, environmental protection, renewable energy</p>
<h4>Irregular verbs</h4>
<p>begin – began – begun, choose – chose – chosen, forget – forgot – forgotten, teach – taught – taught, throw – threw – thrown</p>`,

"englisch.kommunikation": `
<h4>Formal e-mail / application</h4>
<p>Dear Sir or Madam, … I am writing to apply for … I look forward to hearing from you. Yours faithfully (Name unbekannt) / Yours sincerely (Name bekannt).</p>
<h4>Discussing</h4>
<p>In my opinion … / On the one hand …, on the other hand … / I (don't) agree because … / What do you think?</p>
<h4>Future plans</h4>
<p>I'm going to do an apprenticeship. I'd like to become a nurse. I hope to …</p>`,

"geschichte.weltkrieg1": `
<h4>Erster Weltkrieg (1914–1918)</h4>
<p>Am 28. Juni 1914 wurde Thronfolger Franz Ferdinand in Sarajevo ermordet. Österreich-Ungarn erklärte Serbien den Krieg, durch Bündnisse wurde daraus ein Weltkrieg. Stellungskrieg, Giftgas, Panzer und Flugzeuge forderten Millionen Tote.</p>
<h4>Ende der Monarchie</h4>
<p>1918 zerfiel Österreich-Ungarn. Am <b>12. November 1918</b> wurde die Republik Deutschösterreich ausgerufen. Der Vertrag von Saint-Germain (1919) verbot den Anschluss an Deutschland. Frauen durften ab 1918 wählen; 1920 trat die Bundesverfassung (Hans Kelsen) in Kraft.</p>
<h4>Erste Republik</h4>
<p>Wirtschaftliche Not, Inflation und Weltwirtschaftskrise (ab 1929). Das „Rote Wien“ baute Gemeindebauten wie den Karl-Marx-Hof. Die Lager standen sich mit bewaffneten Verbänden gegenüber.</p>
<h4>Bürgerkrieg und Ständestaat</h4>
<p>1933 schaltete Dollfuß das Parlament aus, im <b>Februar 1934</b> kam es zum Bürgerkrieg. Bis 1938 herrschte der autoritäre Ständestaat.</p>`,

"geschichte.ns": `
<h4>NS-Diktatur</h4>
<p class="small">NS = Nationalsozialismus</p>
<p>1933 kam Hitler in Deutschland an die Macht. Im <b>März 1938</b> wurde Österreich an das Deutsche Reich „angeschlossen“. Gegner wurden verfolgt, die Medien gleichgeschaltet.</p>
<h4>Verfolgung und Holocaust</h4>
<p>Jüdinnen und Juden wurden entrechtet, beraubt und vertrieben; beim Novemberpogrom 1938 brannten Synagogen. Im Holocaust (Shoah) wurden rund 6 Millionen europäische Jüdinnen und Juden ermordet, darunter rund 65 000 aus Österreich. Auch Roma und Sinti, Menschen mit Behinderung, Homosexuelle und politische Gegner wurden verfolgt. In Mauthausen (Oberösterreich) war ein großes Konzentrationslager.</p>
<h4>Zweiter Weltkrieg (1939–1945)</h4>
<p>Begann am 1. September 1939 mit dem Überfall auf Polen und endete in Europa am 8. Mai 1945. Über 60 Millionen Menschen starben.</p>
<h4>Widerstand</h4>
<p>Manche Menschen leisteten unter Lebensgefahr Widerstand, z. B. Franz Jägerstätter oder Gruppen in Betrieben und Kirchen.</p>`,

"geschichte.republik": `
<h4>1945</h4>
<p>Am 27. April 1945 wurde die Zweite Republik ausgerufen (Karl Renner). Österreich wurde von vier Mächten besetzt: USA (Vereinigte Staaten von Amerika), Sowjetunion, Großbritannien, Frankreich.</p>
<h4>1955</h4>
<p>Am <b>15. Mai 1955</b> wurde im Belvedere der Staatsvertrag unterzeichnet. Am <b>26. Oktober 1955</b> beschloss der Nationalrat die immerwährende Neutralität – heute Nationalfeiertag.</p>
<h4>Kalter Krieg</h4>
<p>Westen (USA, NATO = Nordatlantikpakt, ein Verteidigungsbündnis) und Osten (Sowjetunion, Warschauer Pakt) standen sich gegenüber, getrennt durch den Eisernen Vorhang. Österreich nahm 1956 Flüchtlinge aus Ungarn auf. 1989 fiel die Berliner Mauer.</p>
<h4>Österreich in Europa</h4>
<p>1995 Beitritt zur EU (Europäische Union), 2002 Euro-Bargeld. Wien ist Sitz von UNO-Organisationen (UNO = Vereinte Nationen).</p>`,

"geschichte.polbild": `
<h4>Die Republik Österreich</h4>
<ul><li><b>Gesetzgebung</b>: Nationalrat (183 Abgeordnete, 5 Jahre) und Bundesrat (Länderkammer)</li>
<li><b>Regierung/Verwaltung</b>: Bundesregierung mit Bundeskanzler/in; Bundespräsident/in (6 Jahre, direkt gewählt)</li>
<li><b>Gerichtsbarkeit</b>: unabhängige Gerichte, Verfassungsgerichtshof</li></ul>
<h4>Mitbestimmung</h4>
<p>Wählen ab 16. Volksbegehren (ab 100 000 Unterschriften muss der Nationalrat es behandeln), Volksabstimmung, Petitionen, Demonstrationen, Jugendparlament.</p>
<h4>Erinnern</h4>
<p>Gedenkstätten, Stolpersteine („Steine der Erinnerung“ in Wien) und Zeitzeugengespräche erinnern an die Opfer. Das Verbotsgesetz verbietet NS-Wiederbetätigung.</p>`,

"geografie.global": `
<h4>Globalisierung</h4>
<p>Waren, Geld, Informationen und Menschen bewegen sich weltweit. Containerschiffe und das Internet haben das stark beschleunigt. Ein Beispiel ist das T-Shirt: Die Baumwolle wächst in Indien, genäht wird in Bangladesch, verkauft wird in Wien.</p>
<h4>Arm und Reich</h4>
<p>Das <b>BIP</b> (Bruttoinlandsprodukt) misst die Wirtschaftsleistung. Der <b>HDI</b> (Human Development Index, Index der menschlichen Entwicklung) berücksichtigt zusätzlich Lebenserwartung und Bildung. Viele Länder des globalen Südens sind wirtschaftlich benachteiligt.</p>
<h4>Bevölkerung</h4>
<p>Rund 8 Milliarden Menschen leben auf der Erde; Indien hat seit 2023 die meisten Einwohner. Megastädte haben über 10 Millionen Einwohner.</p>
<h4>Gerechter wirtschaften</h4>
<p>Fairer Handel, Lieferkettengesetze und die 17 Nachhaltigkeitsziele der UNO (SDGs = Sustainable Development Goals) sollen Ausbeutung und Armut verringern.</p>`,

"geografie.europa": `
<h4>Die Europäische Union</h4>
<p>27 Mitgliedstaaten (Stand 2026). Österreich ist seit 1995 dabei.</p>
<table><tr><th>Institution</th><th>Aufgabe</th></tr>
<tr><td>Europäisches Parlament</td><td>von den Bürgerinnen und Bürgern gewählt, beschließt Gesetze mit</td></tr>
<tr><td>Rat der EU</td><td>Ministerinnen und Minister der Länder, beschließt Gesetze mit</td></tr>
<tr><td>Europäische Kommission</td><td>schlägt Gesetze vor, überwacht ihre Einhaltung</td></tr>
<tr><td>Europäischer Gerichtshof</td><td>legt EU-Recht aus</td></tr></table>
<h4>Binnenmarkt</h4>
<p>Vier Freiheiten: Waren, Personen, Dienstleistungen, Kapital. Schengen: Reisen ohne ständige Grenzkontrollen. Der Euro ist in vielen EU-Ländern Zahlungsmittel.</p>`,

"geografie.klima": `
<h4>Treibhauseffekt</h4>
<p>Gase wie CO₂ (Kohlenstoffdioxid) und Methan halten Wärme in der Atmosphäre. Der natürliche Treibhauseffekt macht Leben möglich; durch Verbrennung von Kohle, Öl und Gas verstärkt der Mensch ihn.</p>
<div class="fig" data-g="treibhaus">Der Treibhauseffekt: Gase in der Luft halten Wärme zurück.</div>
<h4>Folgen</h4>
<p>In Österreich: schmelzende Gletscher, tauender Permafrost, Hitzetage, Trockenheit, Starkregen. Weltweit: steigender Meeresspiegel, Dürren, Flucht.</p>
<h4>Klimaschutz</h4>
<p>Pariser Abkommen 2015: Erwärmung deutlich unter 2 °C, möglichst 1,5 °C. Erneuerbare Energie, Energiesparen, öffentlicher Verkehr, weniger Fleisch, Reparieren statt Wegwerfen.</p>
<div class="merk">Wetter = kurzfristig. Klima = Durchschnitt über mindestens 30 Jahre.</div>`,

"biologie.genetik": `
<h4>DNA und Chromosomen</h4>
<p>Die Erbinformation liegt als <b>DNA</b> (Desoxyribonukleinsäure, auf Deutsch auch DNS abgekürzt; eine Doppelhelix) im Zellkern. Sie ist auf Chromosomen verpackt: Der Mensch hat 46 Chromosomen (23 Paare). Ein <b>Gen</b> ist ein DNA-Abschnitt für ein Merkmal.</p>
<div class="fig" data-g="dna">Von der Zelle bis zur DNA.</div>
<h4>Vererbung nach Mendel</h4>
<p>Gregor Mendel kreuzte Erbsen. Jedes Merkmal hat zwei Anlagen (eine von jedem Elternteil). <b>Dominante</b> Anlagen setzen sich gegenüber <b>rezessiven</b> durch.</p>
<div class="fig" data-g="mendel">Kreuzungsschema: Zwei mischerbige rote Blumen (Rr) bekommen Nachkommen.</div>
<h4>Geschlecht</h4>
<p>Frauen XX, Männer XY. Die Eizelle trägt immer ein X, die Samenzelle X oder Y.</p>
<h4>Zellteilung und Mutation</h4>
<p>Mitose: Körperzellen mit gleichem Chromosomensatz. Meiose: Keimzellen mit halbem Satz. Mutationen sind Veränderungen der Erbinformation.</p>`,

"biologie.evolution": `
<h4>Evolution</h4>
<p>Lebewesen verändern sich über viele Generationen. <b>Charles Darwin</b> erklärte das mit der natürlichen Auslese: Die besser Angepassten überleben und haben mehr Nachkommen.</p>
<div class="fig" data-g="erdzeit">Die Geschichte des Lebens auf der Erde.</div>
<h4>Belege</h4>
<p>Fossilien, Übergangsformen (Archaeopteryx), homologe Organe (Arm, Flügel, Flosse), Ähnlichkeit der DNA.</p>
<h4>Der Mensch</h4>
<p>Der Homo sapiens entstand vor rund 300 000 Jahren in Afrika und breitete sich über die Welt aus. In der Wachau (Niederösterreich) wurde die Venus von Willendorf gefunden (rund 30 000 Jahre alt). Die Gletschermumie Ötzi (rund 5 300 Jahre alt) lag in den Ötztaler Alpen, knapp hinter der Grenze in Südtirol (Italien).</p>`,

"biologie.oekologie": `
<h4>Ökosystem</h4>
<p>Lebensraum (Biotop) + Lebensgemeinschaft (Biozönose). Beispiele: Wald, See, Wiese.</p>
<h4>Rollen</h4>
<ul><li><b>Produzenten</b>: grüne Pflanzen (Photosynthese)</li><li><b>Konsumenten</b>: Pflanzen- und Fleischfresser</li><li><b>Destruenten</b>: Pilze und Bakterien zersetzen Totes</li></ul>
<div class="merk">Photosynthese: Kohlenstoffdioxid + Wasser + Licht → Traubenzucker + Sauerstoff</div>
<div class="fig" data-g="oekopyramide">Die ökologische Pyramide.</div>
<h4>Biodiversität</h4>
<p>Vielfalt an Arten, Genen und Lebensräumen. Bedroht durch Versiegelung, Monokulturen, Pestizide, Klimawandel und eingeschleppte Arten (Neobiota).</p>`,

"physik.elektrizitaet": `
<h4>Grundgrößen</h4>
<table><tr><th>Größe</th><th>Zeichen</th><th>Einheit</th></tr>
<tr><td>Spannung</td><td>U</td><td>Volt (V)</td></tr><tr><td>Stromstärke</td><td>I</td><td>Ampere (A)</td></tr>
<tr><td>Widerstand</td><td>R</td><td>Ohm (Ω)</td></tr><tr><td>Leistung</td><td>P</td><td>Watt (W)</td></tr></table>
<div class="merk">Ohmsches Gesetz: U = R · I &nbsp; Leistung: P = U · I &nbsp; Energie: E = P · t</div>
<h4>Schaltungen</h4>
<p>Reihenschaltung: R = R₁ + R₂, überall gleicher Strom. Parallelschaltung: überall gleiche Spannung; so sind Geräte im Haushalt angeschlossen.</p>
<div class="fig" data-g="stromkreis">Reihen- und Parallelschaltung.</div>
<h4>Sicherheit</h4>
<p>230 V aus der Steckdose sind lebensgefährlich. Sicherungen und FI-Schalter (Fehlerstrom-Schutzschalter) schützen.</p>`,

"physik.magnetismus": `
<h4>Magnete</h4>
<p>Nord- und Südpol. Gleiche Pole stoßen sich ab, ungleiche ziehen sich an. Eisen, Nickel und Kobalt werden angezogen. Die Erde ist selbst ein großer Magnet (Kompass).</p>
<div class="fig" data-g="magnet">Gleiche Pole stoßen sich ab, ungleiche ziehen sich an.</div>
<h4>Elektromagnetismus</h4>
<p>Strom durch eine Spule erzeugt ein Magnetfeld – ein Eisenkern verstärkt es (Elektromagnet). Der Elektromotor wandelt so elektrische Energie in Bewegung um.</p>
<h4>Induktion</h4>
<p>Ein bewegter Magnet in einer Spule erzeugt Spannung. So funktionieren Generatoren in Kraftwerken und Fahrraddynamos. Transformatoren ändern Wechselspannungen.</p>`,

"physik.atom": `
<h4>Atombau</h4>
<p>Kern aus Protonen (+) und Neutronen (neutral), Hülle aus Elektronen (−).</p>
<div class="fig" data-g="atom" data-a='{"z":6,"info":1}'>Schalenmodell eines Kohlenstoff-Atoms.</div>
<h4>Radioaktivität</h4>
<p>Instabile Kerne zerfallen und senden Alpha-, Beta- oder Gammastrahlung aus. Die <b>Halbwertszeit</b> ist die Zeit, nach der die Hälfte der Kerne zerfallen ist.</p>
<div class="bsp">Halbwertszeit 8 Tage, 800 Kerne: nach 8 Tagen 400, nach 16 Tagen 200, nach 24 Tagen 100.</div>
<div class="fig" data-g="halbwert">Nach jeder Halbwertszeit ist nur noch die Hälfte der radioaktiven Kerne übrig.</div>
<h4>Kernenergie</h4>
<p>Kernspaltung (Atomkraftwerk) und Kernfusion (Sonne). Österreich nutzt keine Atomkraft (Volksabstimmung Zwentendorf 1978).</p>
<h4>Schutz</h4>
<p>Abstand, Abschirmung, kurze Zeit. Nutzen: Röntgen, Krebstherapie, Altersbestimmung.</p>`,

"chemie.stoffe": `
<h4>Reinstoffe und Gemische</h4>
<p>Reinstoffe bestehen aus einer Stoffart (destilliertes Wasser, Gold). Gemische bestehen aus mehreren: Lösung (Salzwasser), Suspension (Sand in Wasser), Emulsion (Milch), Legierung (Bronze).</p>
<h4>Trennverfahren</h4>
<ul><li>Filtrieren: fest aus flüssig</li><li>Eindampfen: gelösten Stoff zurückgewinnen</li><li>Destillieren: nach Siedetemperatur trennen</li><li>Magnetscheiden, Sieben, Dekantieren</li></ul>
<div class="fig" data-g="trennen">Filtrieren und Destillieren.</div>
<h4>Aggregatzustände</h4>
<p>fest ⇄ flüssig (Schmelzen/Erstarren), flüssig ⇄ gasförmig (Verdampfen/Kondensieren).</p>
<div class="fig" data-g="aggregat">Die Aggregatzustände und ihre Übergänge.</div>
<h4>Element und Verbindung</h4>
<p>Elemente lassen sich chemisch nicht zerlegen. Verbindungen bestehen aus mehreren Elementen in festem Verhältnis, z. B. Wasser H₂O.</p>`,

"chemie.pse": `
<h4>Woraus ein Atom besteht</h4>
<p>Alles um uns besteht aus winzigen <b>Atomen</b>. Jedes Atom hat einen <b>Atomkern</b> in der Mitte und eine <b>Atomhülle</b> rundherum.</p>
<ul><li><b>Protonen</b> (positiv geladen) und <b>Neutronen</b> (ungeladen) sitzen im Kern.</li>
<li><b>Elektronen</b> (negativ geladen) bewegen sich in der Hülle auf <b>Schalen</b> um den Kern.</li></ul>
<div class="fig" data-g="atom" data-a='{"z":3,"info":1}'>Schalenmodell eines Lithium-Atoms: 3 Protonen und 4 Neutronen im Kern, 3 Elektronen auf zwei Schalen (2 · 1).</div>
<div class="merk">Fast die ganze Masse steckt im Kern, aber fast der ganze Platz gehört der Hülle: Wäre ein Atom so groß wie ein Fußballstadion, wäre der Kern nur so groß wie eine Erbse in der Mitte.</div>
<h4>Ordnungszahl und Massenzahl</h4>
<p>Die <b>Ordnungszahl</b> sagt, wie viele Protonen im Kern sind – sie bestimmt, welches Element es ist. Im neutralen Atom gibt es genauso viele Elektronen wie Protonen.</p>
<p>Die <b>Massenzahl</b> ist Protonen + Neutronen. Kohlenstoff hat 6 Protonen; mit 6 Neutronen ist das C-12, mit 8 Neutronen C-14. Solche Atome desselben Elements mit verschiedener Neutronenzahl heißen <b>Isotope</b>. Mit C-14 kann man das Alter von Funden bestimmen.</p>
<h4>Schalen und Außenelektronen</h4>
<p>Die Elektronen verteilen sich von innen nach außen auf die Schalen K, L, M, N … Für die ersten 20 Elemente gilt: Auf die 1. Schale passen 2, auf die 2. Schale 8 Elektronen, auf der 3. Schale kommen zuerst 8.</p>
<div class="fig" data-g="atom" data-a='{"z":[6,11,17]}'>Kohlenstoff (2 · 4), Natrium (2 · 8 · 1) und Chlor (2 · 8 · 7). Die Elektronen der äußersten Schale heißen Außen- oder Valenzelektronen.</div>
<p>Die <b>Außenelektronen</b> bestimmen, wie ein Element reagiert. Edelgase haben eine volle Außenschale (8, bei Helium 2) – deshalb reagieren sie kaum.</p>
<h4>Das Periodensystem</h4>
<p>Im Periodensystem stehen alle 118 Elemente nach der Ordnungszahl geordnet (Mendelejew und Meyer, 1869).</p>
<ul><li><b>Perioden</b> (Zeilen): Die Nummer sagt, wie viele Schalen das Atom hat.</li>
<li><b>Hauptgruppen</b> (Spalten I bis VIII): Die Nummer sagt, wie viele Außenelektronen das Atom hat.</li></ul>
<div class="fig" data-g="pse"></div>
<h4>Elementfamilien</h4>
<ul><li><b>I. Hauptgruppe – Alkalimetalle</b> (Li, Na, K): weiche Metalle, 1 Außenelektron, reagieren heftig mit Wasser.</li>
<li><b>II. Hauptgruppe – Erdalkalimetalle</b> (Mg, Ca): 2 Außenelektronen, Calcium steckt in Knochen und Kalk.</li>
<li><b>VII. Hauptgruppe – Halogene</b> (F, Cl, Br, I): 7 Außenelektronen, bilden mit Metallen Salze („Salzbildner“).</li>
<li><b>VIII. Hauptgruppe – Edelgase</b> (He, Ne, Ar): volle Außenschale, reagieren kaum.</li></ul>
<h4>Ionen: Elektronen abgeben oder aufnehmen</h4>
<p>Atome „wollen“ eine volle Außenschale wie die Edelgase. Natrium gibt sein 1 Außenelektron ab und wird zum <b>Na⁺-Ion</b>. Chlor nimmt 1 Elektron auf und wird zum <b>Cl⁻-Ion</b>. Plus und Minus ziehen sich an – so entsteht Kochsalz (NaCl).</p>
<div class="merk">Metalle geben Elektronen ab (positive Ionen), Nichtmetalle nehmen Elektronen auf (negative Ionen).</div>
<h4>Wichtige Symbole</h4>
<p>H Wasserstoff, C Kohlenstoff, N Stickstoff, O Sauerstoff, Na Natrium, Cl Chlor, Ca Calcium, Fe Eisen, Cu Kupfer, Ag Silber, Au Gold, Pb Blei. Tipp: Viele Symbole kommen vom lateinischen Namen – Au von „aurum“ (Gold), Ag von „argentum“ (Silber), Fe von „ferrum“ (Eisen).</p>`,

"chemie.reaktionen": `
<h4>Chemische Reaktion</h4>
<p>Aus Ausgangsstoffen (<b>Edukte</b>) entstehen neue Stoffe (<b>Produkte</b>) mit neuen Eigenschaften. Dabei wird Energie abgegeben (exotherm) oder aufgenommen (endotherm).</p>
<div class="merk">Gesetz von der Erhaltung der Masse: Die Gesamtmasse bleibt gleich.</div>
<h4>Verbrennung</h4>
<p>Ein Stoff reagiert mit Sauerstoff (Oxidation). Feuer braucht Brennstoff, Sauerstoff und Zündtemperatur – fehlt eines, erlischt es.</p>
<div class="fig" data-g="feuer">Das Verbrennungsdreieck.</div>
<h4>Formeln lesen</h4>
<p>H₂O: 2 Wasserstoff-Atome und 1 Sauerstoff-Atom. CO₂: 1 C und 2 O. Reaktion: C + O₂ → CO₂.</p>
<div class="fig" data-g="molekuele">Molekülmodelle: Die Atome werden neu verbunden, keines geht verloren.</div>`,

"chemie.saeuren": `
<h4>pH-Wert</h4>
<p>pH kommt vom lateinischen <i>potentia Hydrogenii</i> („Stärke des Wasserstoffs“). Unter 7 ist sauer, 7 neutral, über 7 bis 14 basisch (alkalisch). Indikatoren wie Universalindikator oder Rotkrautsaft zeigen ihn durch Farbe an.</p>
<div class="fig" data-g="ph">Die pH-Skala mit Beispielen aus dem Alltag.</div>
<h4>Im Alltag</h4>
<p>Sauer: Zitronensaft, Essig, Magensaft (Salzsäure), Cola. Basisch: Seife, Natron (Speisesoda), Abflussreiniger (Natronlauge).</p>
<h4>Neutralisation</h4>
<div class="merk">Säure + Lauge → Salz + Wasser</div>
<h4>Sicherheit</h4>
<p>Schutzbrille und Handschuhe. Beim Verdünnen: „Erst das Wasser, dann die Säure, sonst geschieht das Ungeheure!“</p>`,

"chemie.alltag": `
<h4>Kunststoffe</h4>
<p>Werden meist aus Erdöl hergestellt, sind leicht und billig, verrotten aber kaum. Mikroplastik (&lt; 5 mm) gelangt in Gewässer und Nahrung. Darum: vermeiden, wiederverwenden, recyceln.</p>
<h4>Reinigungsmittel</h4>
<p>Tenside lösen Fett. Niemals Reiniger mischen – es können giftige Gase entstehen.</p>
<h4>Gefahrenpiktogramme</h4>
<p>Rot umrandete Rauten auf weißem Grund, weltweit einheitlich (GHS): Flamme (entzündbar), Totenkopf (giftig), Ätzwirkung, Ausrufezeichen (reizend), toter Baum und Fisch (umweltgefährlich) und weitere.</p>
<div class="fig" data-g="ghs">Alle neun Gefahrenpiktogramme, wie sie auf Verpackungen stehen.</div>
<h4>Luft</h4>
<p>78 % Stickstoff, 21 % Sauerstoff, Rest Argon, CO₂ u. a. Die Ozonschicht schützt vor UV-Strahlung (ultraviolette Strahlung).</p>
<div class="fig" data-g="luft">Woraus Luft besteht.</div>`,

"digital.ki": `
<h4>Wie KI lernt</h4>
<p>Beim maschinellen Lernen erkennt ein Programm Muster in großen Mengen von <b>Trainingsdaten</b>. Chatbots berechnen, welches Wort wahrscheinlich als Nächstes passt – sie „wissen“ nichts im menschlichen Sinn.</p>
<h4>Risiken</h4>
<ul><li>Halluzinationen: überzeugend klingende Fehler</li><li>Bias: Vorurteile aus den Daten</li><li>Deepfakes: gefälschte Bilder, Videos, Stimmen</li><li>Datenschutz: keine persönlichen Daten eingeben</li></ul>
<h4>Gut nutzen</h4>
<p>KI als Hilfe zum Erklären oder Üben verwenden, Antworten prüfen, Quellen angeben. Der AI Act der EU (AI = artificial intelligence, englisch für KI) regelt KI nach Risiko.</p>`,

"digital.netze": `
<h4>Das Internet</h4>
<p>Geräte haben <b>IP-Adressen</b> (IP = Internet Protocol). Router leiten Datenpakete weiter. Das DNS (Domain Name System) übersetzt Namen wie orf.at in IP-Adressen. Server stellen Dienste bereit, Clients nutzen sie.</p>
<h4>Sicherheit</h4>
<ul><li>HTTPS (Hypertext Transfer Protocol Secure): verschlüsselte Verbindung (Schloss-Symbol)</li><li>Lange, unterschiedliche Passwörter, Passwortmanager</li><li>Zwei-Faktor-Authentifizierung</li><li>Phishing erkennen: Absender, Links, Druck („sofort!“)</li></ul>
<h4>Binärzahlen</h4>
<p>Computer rechnen mit 0 und 1. Stellenwerte: 16, 8, 4, 2, 1. 10110 = 16 + 4 + 2 = 22. 8 Bit = 1 Byte.</p>`,

"digital.programmieren": `
<h4>Bausteine</h4>
<ul><li><b>Variable</b>: speichert einen Wert (punkte = 0)</li><li><b>Datentypen</b>: Zahl (int, float), Text (String), wahr/falsch (Boolean), Liste</li>
<li><b>Bedingung</b>: if / else</li><li><b>Schleife</b>: for / while</li><li><b>Funktion</b>: wiederverwendbarer Programmteil</li></ul>
<pre class="calc">for i in range(1, 6):
    if i % 2 == 0:
        print(i, "ist gerade")</pre>
<h4>Fehler finden</h4>
<p>Debugging: Fehlermeldung lesen, Zwischenwerte ausgeben, Schritt für Schritt testen.</p>`,

"kreativ.musik": `
<h4>Musik im 20. Jahrhundert</h4>
<p>Arnold Schönberg entwickelte in Wien die Zwölftonmusik. Aus Blues und Ragtime entstand der Jazz, in den 1950ern der Rock 'n' Roll, später Pop, Rock, Hip-Hop und elektronische Musik.</p>
<h4>Austropop</h4>
<p>Ab den 1970ern: Wolfgang Ambros, Rainhard Fendrich, Falco („Rock Me Amadeus“, Nr. 1 in den USA 1986). Song-Contest-Siege: Udo Jürgens 1966, Conchita Wurst 2014, JJ 2025.</p>
<h4>Theorie</h4>
<p>Dreiklang = drei Töne im Terzabstand (C–E–G). Im 4/4-Takt: 4 Viertel, 2 Halbe oder 1 Ganze.</p>`,

"kreativ.kunst": `
<h4>Kunst im 20. Jahrhundert</h4>
<ul><li><b>Expressionismus</b>: starke Farben, Gefühle (Kokoschka, Schiele)</li><li><b>Kubismus</b>: Gegenstände in Formen zerlegt (Picasso)</li>
<li><b>Surrealismus</b>: Traumwelten (Dalí)</li><li><b>Pop-Art</b>: Alltag und Werbung (Warhol)</li></ul>
<div class="fig" data-g="kunststile" data-a='{"s":["expressionismus","kubismus","surrealismus","popart"]}'>Typische Merkmale – eigene Beispielbilder, keine echten Werke.</div>
<h4>Architektur und Design</h4>
<p>Otto Wagner (Stadtbahn, Postsparkasse), Bauhaus („Form folgt Funktion“), Hundertwasser (bunte, unregelmäßige Formen).</p>
<div class="fig" data-g="architektur">Drei ganz verschiedene Arten zu bauen – eigene Zeichnungen.</div>
<h4>Fotografie: Drittel-Regel</h4>
<p>Teile das Bild in Gedanken mit zwei waagrechten und zwei senkrechten Linien in neun Felder. Setze das Hauptmotiv auf eine Linie oder einen Schnittpunkt und den Horizont auf das untere oder obere Drittel – das Foto wirkt spannender. Auch Blickwinkel (von oben, von unten) und Licht verändern die Wirkung.</p>
<div class="fig" data-g="drittelregel">Das gleiche Motiv – einmal in der Mitte, einmal nach der Drittel-Regel.</div>
<h4>Film: Storyboard</h4>
<p>Ein <b>Storyboard</b> ist ein Comic-Plan für einen Film: Jedes Kästchen zeigt eine Einstellung. Die <b>Einstellungsgröße</b> sagt, wie viel man sieht: <b>Totale</b> (der ganze Ort), <b>Halbtotale</b> (ganze Person), <b>Nah</b> (Kopf und Schultern, Gefühle), <b>Detail</b> (ein kleiner, wichtiger Gegenstand).</p>
<div class="fig" data-g="storyboard">Ein kurzes Storyboard: vom ganzen Ort bis zum wichtigen Detail.</div>`,

"kreativ.sport": `
<h4>Erste Hilfe</h4>
<ol><li>Situation sichern, ansprechen, Atmung prüfen</li><li>Notruf 144</li><li>Keine normale Atmung: 30 Herzdruckmassagen (100–120/min, Brustmitte, 5–6 cm tief) und 2 Beatmungen; Defi (AED = automatisierter externer Defibrillator) holen lassen</li><li>Bewusstlos, atmet normal: stabile Seitenlage</li></ol>
<h4>Training</h4>
<p>Belastung und Erholung wechseln (Superkompensation), langsam steigern, regelmäßig trainieren, aufwärmen.</p>
<h4>Verletzungen</h4>
<p>PECH-Regel: Pause, Eis, Compression, Hochlagern.</p>
<h4>Fairplay</h4>
<p>Regeln einhalten, Gegner respektieren, kein Doping.</p>`,

"kreativ.beruf": `
<h4>Wege nach der 8. Schulstufe</h4>
<table><tr><th>Weg</th><th>Dauer</th><th>Abschluss</th></tr>
<tr><td>Polytechnische Schule + Lehre</td><td>1 Jahr + 2–4 Jahre</td><td>Lehrabschlussprüfung</td></tr>
<tr><td>BMS (berufsbildende mittlere Schule, Fachschule)</td><td>1–4 Jahre, meist 3</td><td>Abschlussprüfung (ab 3 Jahren Dauer)</td></tr>
<tr><td>BHS (berufsbildende höhere Schule: HTL = Höhere Technische Lehranstalt, HAK = Handelsakademie, HLW = Höhere Lehranstalt für wirtschaftliche Berufe …)</td><td>5 Jahre</td><td>Reife- und Diplomprüfung</td></tr>
<tr><td>AHS-Oberstufe / ORG (allgemeinbildende höhere Schule / Oberstufenrealgymnasium)</td><td>4 Jahre</td><td>Matura</td></tr></table>
<p>Die Schulpflicht dauert 9 Jahre, danach gilt die Ausbildungspflicht bis 18.</p>
<h4>Bewerben</h4>
<p>Bewerbungsschreiben, Lebenslauf, Zeugnisse. Beim Gespräch: pünktlich, vorbereitet, höflich, eigene Fragen stellen.</p>`
});

window.LERN_UEB = Object.assign(window.LERN_UEB || {}, {
"mathe.gleichungen": `
<li>Löse: 3(x − 2) + 4 = 19 ;; {x/5} + 2 = 6 || x = 7 ;; x = 20</li>
<li>Löse: 2(x + 3) = 5x − 9 || 2x + 6 = 5x − 9 → 15 = 3x → x = 5</li>
<li>Forme um: v = {s/t} nach s ;; A = a · b nach a || s = v · t ;; a = {A/b}</li>
<li>Eine Zahl ist um 6 größer als eine andere. Zusammen ergeben sie 40. Wie heißen die Zahlen? || x + (x + 6) = 40 → x = 17; die Zahlen sind 17 und 23</li>
<li class="plus">Ein Handyvertrag kostet 15 € Grundgebühr und 2 € pro GB (Gigabyte). Die Rechnung beträgt 31 €. Wie viele GB wurden verbraucht? || 15 + 2x = 31 → x = 8 GB</li>`,
"mathe.funktionen": `
<li>f(x) = 2x − 3. Berechne f(0) ;; f(4) ;; f(−1) || −3 ;; 5 ;; −5</li>
<li>Gib Steigung und y-Abschnitt von y = −3x + 5 an. Ist die Gerade steigend? || k = −3, d = 5; fallend</li>
<li>Eine Gerade geht durch (0 | 1) und (2 | 7). Wie lautet die Gleichung? || k = {7 − 1/2} = 3, d = 1 → y = 3x + 1</li>
<li>Berechne die Nullstelle von y = 4x − 12. || 4x − 12 = 0 → x = 3</li>
<li class="plus">Ein Taxi kostet 4 € Grundgebühr und 1,50 € pro km. Stelle die Funktion auf und berechne den Preis für 10 km. || y = 1,5x + 4; 1,5 · 10 + 4 = 19 €</li>`,
"mathe.potenzen": `
<li>2⁵ ;; (−3)³ ;; 10⁴ || 32 ;; −27 ;; 10 000</li>
<li>Vereinfache: a³ · a⁴ ;; b⁸ : b² ;; (c²)³ || a⁷ ;; b⁶ ;; c⁶</li>
<li>Schreibe in Gleitkommadarstellung: 45 000 000 ;; 0,0007 || 4,5 · 10⁷ ;; 7 · 10⁻⁴</li>
<li>√144 ;; √0,25 || 12 ;; 0,5</li>
<li class="plus">Berechne als Dezimalzahl bzw. Bruch: 10⁻² ;; 2⁻³ || 0,01 ;; 1/8</li>`,
"mathe.binom": `
<li>(x + 5)² ;; (a − 3)² ;; (2y + 1)(2y − 1) || x² + 10x + 25 ;; a² − 6a + 9 ;; 4y² − 1</li>
<li>Multipliziere aus: (x + 2)(x + 3) || x² + 5x + 6</li>
<li>Rechne im Kopf mit binomischen Formeln: 31² ;; 19 · 21 || 961 ;; 399</li>
<li>Faktorisiere: x² − 81 ;; 3x + 12 || (x + 9)(x − 9) ;; 3(x + 4)</li>
<li class="plus">Zeige mit a = 3 und b = 4, dass (a + b)² nicht a² + b² ist. || (3 + 4)² = 49, aber 3² + 4² = 25</li>`,
"mathe.kreis": `
<li>Kreis mit r = 5 cm: Umfang ;; Flächeninhalt (π ≈ 3,14) || 31,4 cm ;; 78,5 cm²</li>
<li>Ein Pool hat 10 m Durchmesser. Wie lang ist sein Rand? || 10 · 3,14 = 31,4 m</li>
<li>Ein Kreis hat 62,8 cm Umfang. Wie groß ist der Radius? || d = 62,8 : 3,14 = 20 cm → r = 10 cm</li>
<li>Kreisring mit R = 6 cm und r = 4 cm: Flächeninhalt? || (36 − 16) · 3,14 = 62,8 cm²</li>
<li class="plus">Was ist mehr: eine Pizza mit 30 cm Durchmesser oder zwei Pizzen mit je 20 cm? || 225 · 3,14 = 706,5 cm² gegen 2 · 100 · 3,14 = 628 cm² – die große Pizza</li>`,
"mathe.koerper": `
<li>Zylinder r = 3 cm, h = 10 cm: Volumen? || 9 · 3,14 · 10 = 282,6 cm³</li>
<li>Kegel r = 3 cm, h = 4 cm: Volumen? || 9 · 3,14 · 4 : 3 = 37,68 cm³</li>
<li>Quadratische Pyramide a = 6 cm, h = 5 cm: Volumen? || 36 · 5 : 3 = 60 cm³</li>
<li>Kugel r = 3 cm: Volumen? || 4/3 · 27 · 3,14 = 113,04 cm³</li>
<li class="plus">Eine Dose ist 11 cm hoch und hat 8 cm Durchmesser. Wie viel Liter passen ungefähr hinein? || 16 · 3,14 · 11 = 552,64 cm³ ≈ 0,55 l</li>`,
"mathe.statistik": `
<li>Würfel: P(gerade Zahl) ;; P(größer als 4) || 1/2 ;; 1/3</li>
<li>In einer Schachtel sind 3 rote, 5 blaue und 2 grüne Kugeln. P(nicht blau)? || 5/10 = 1/2</li>
<li>2 000 € werden 2 Jahre mit 3 % verzinst (Zinseszins). Endkapital? || 2 000 · 1,03² = 2 121,80 €</li>
<li>Ein Preis von 80 € steigt um 25 % und sinkt dann um 20 %. Neuer Preis? || 80 · 1,25 = 100; 100 · 0,8 = 80 €</li>
<li class="plus">Eine Münze wird zweimal geworfen. Wie groß ist P(zweimal Kopf)? || 1/2 · 1/2 = 1/4</li>`,
"deutsch.lesen": `
<li>Information oder Meinung? „Die Lehre dauert 3 Jahre.“ ;; „Die Lehre ist der beste Weg.“ || Information ;; Meinung</li>
<li>Nenne drei Schritte einer Lesestrategie. || überfliegen, genau lesen und markieren, Abschnitte zusammenfassen</li>
<li>Welche Textsorten äußern eine Meinung? || Kommentar, Leserbrief, Glosse</li>
<li class="plus">Formuliere die Kernaussage von Kafkas „Gibs auf!“ in einem Satz. || z. B.: Ein Mensch sucht Orientierung, aber selbst die Autorität verweigert ihm die Hilfe.</li>`,
"deutsch.schreiben": `
<li>Nenne die drei Teile eines Arguments. || Behauptung, Begründung, Beispiel</li>
<li>Was steht in Einleitung ;; Hauptteil ;; Schluss einer Erörterung? || Hinführung zum Thema und Frage ;; Argumente ;; eigene Meinung, Fazit, Ausblick</li>
<li>Nenne fünf Bestandteile eines Bewerbungsschreibens. || z. B. Absender, Empfänger, Datum, Betreff, Anrede, Text, Grußformel, Unterschrift, Beilagen</li>
<li class="plus">Schreibe ein Pro- und ein Kontra-Argument zu „Schuluniformen in Österreich“. || z. B. Pro: weniger Markenzwang; Kontra: Einschränkung der Persönlichkeit – jeweils mit Beispiel</li>`,
"deutsch.rechtschreibung": `
<li>das oder dass? „Ich glaube, ___ es regnet.“ ;; „Das Buch, ___ ich lese, ist spannend.“ || dass ;; das</li>
<li>seid oder seit? „___ wann wohnst du hier?“ ;; „Ihr ___ spät dran.“ || Seit ;; seid</li>
<li>Setze das Komma: „Sie lernte jeden Tag um die Prüfung zu schaffen.“ || Sie lernte jeden Tag, um die Prüfung zu schaffen.</li>
<li>Groß oder klein? „am (D/d)ienstagabend“ ;; „(A/a)bends“ || Dienstagabend ;; abends</li>
<li class="plus">Erkläre den Unterschied zwischen „wider“ und „wieder“ mit je einem Beispiel. || wider = gegen (Widerspruch); wieder = noch einmal (wiederholen)</li>`,
"deutsch.grammatik": `
<li>Indirekte Rede: Er sagt: „Ich habe keine Zeit.“ || Er sagt, er habe keine Zeit.</li>
<li>Vorgangs- oder Zustandspassiv? „Das Tor wird geschlossen.“ ;; „Das Tor ist geschlossen.“ || Vorgangspassiv ;; Zustandspassiv</li>
<li>Bestimme die Gliedsatzart: „…, obwohl sie müde war“ ;; „…, damit er gewinnt“ || konzessiv ;; final</li>
<li>Nenne drei typisch österreichische Wörter und ihre Entsprechung in Deutschland. || z. B. Paradeiser – Tomate, Marille – Aprikose, Jänner – Januar</li>
<li class="plus">Forme in Verbalstil um: „Nach Durchführung der Untersuchung erfolgte die Veröffentlichung.“ || Nachdem man die Untersuchung durchgeführt hatte, veröffentlichte man sie.</li>`,
"deutsch.literatur": `
<li>Bestimme das Reimschema: Haus – Tag – Maus – Schlag || abab (Kreuzreim)</li>
<li>Welches Stilmittel? „Ich habe dich tausendmal gerufen.“ ;; „Wer kommt? Wer hilft? Wer bleibt?“ || Hyperbel ;; Anapher</li>
<li>Was ist das Besondere an einer Parabel? || Der Sinn muss auf eine andere Ebene übertragen werden.</li>
<li class="plus">Nenne die fünf Phasen eines klassischen Dramas. || Exposition, Steigerung, Höhepunkt, Verzögerung (fallende Handlung), Katastrophe</li>`,
"englisch.grammatik-e": `
<li>Passive: „They make cars in Graz.“ ;; „Someone stole my bike.“ || Cars are made in Graz. ;; My bike was stolen.</li>
<li>If-clause type 2: If I (have) a dog, I (walk) it every day. || If I had a dog, I would walk it every day.</li>
<li>Reported speech: Lisa: „I can swim.“ || Lisa said (that) she could swim.</li>
<li>who, which, whose or where? The boy ___ sister is my friend ;; the café ___ we met || whose ;; where</li>
<li class="plus">Write two sentences in the present perfect progressive about your day. || e.g. I have been learning English for an hour. It has been raining since morning.</li>`,
"englisch.wortschatz": `
<li>Translate: Bewerbung ;; Gehalt ;; Erfahrung || application ;; salary ;; experience</li>
<li>Translate: government ;; refugee ;; equality || Regierung ;; Flüchtling ;; Gleichberechtigung</li>
<li>Past simple and past participle: choose ;; forget ;; throw || chose, chosen ;; forgot, forgotten ;; threw, thrown</li>
<li class="plus">Write three sentences about your dream job using five new words. || individuell, z. B. I would like to gain experience …</li>`,
"englisch.kommunikation": `
<li>How do you end a formal letter if you don't know the name? || Yours faithfully</li>
<li>Give two phrases to express your opinion. || In my opinion …; I think/believe …</li>
<li>Answer: What are you going to do after school? || e.g. I'm going to do an apprenticeship as a …</li>
<li class="plus">Write a short e-mail (60 words) applying for a summer job in a café. || Dear Sir or Madam, I am writing to apply for … I look forward to hearing from you. Yours faithfully, …</li>`,
"geschichte.weltkrieg1": `
<li>Was geschah am 28. Juni 1914 ;; am 12. November 1918? || Attentat von Sarajevo ;; Ausrufung der Republik Deutschösterreich</li>
<li>Nenne drei neue Waffen des Ersten Weltkriegs. || Giftgas, Panzer, Maschinengewehre, Flugzeuge, U-Boote</li>
<li>Was war das „Rote Wien“? || sozialdemokratische Stadtpolitik der 1920er-Jahre mit Gemeindebauten, Bädern, Kindergärten</li>
<li class="plus">Warum scheiterte die Erste Republik? Nenne drei Gründe. || z. B. Wirtschaftskrise und Arbeitslosigkeit, verfeindete politische Lager mit Wehrverbänden, wenig Glaube an die Demokratie bzw. Lebensfähigkeit des Staates</li>`,
"geschichte.ns": `
<li>Was geschah im März 1938 ;; am 9./10. November 1938? || „Anschluss“ Österreichs an das Deutsche Reich ;; Novemberpogrom</li>
<li>Wann begann ;; wann endete der Zweite Weltkrieg in Europa? || 1. September 1939 ;; 8. Mai 1945</li>
<li>Nenne vier Gruppen, die von den Nationalsozialisten verfolgt wurden. || Jüdinnen und Juden, Roma und Sinti, Menschen mit Behinderung, politische Gegner, Homosexuelle</li>
<li class="plus">Warum ist es wichtig, an den Holocaust zu erinnern? || individuell, z. B. Opfer würdigen, Verantwortung übernehmen, Vorurteile und Diktatur heute erkennen</li>`,
"geschichte.republik": `
<li>Was geschah am 15. Mai 1955 ;; am 26. Oktober 1955? || Unterzeichnung des Staatsvertrags ;; Beschluss der Neutralität</li>
<li>Welche vier Mächte besetzten Österreich? || USA, Sowjetunion, Großbritannien, Frankreich</li>
<li>Was war der Eiserne Vorhang? || die Grenze zwischen West- und Osteuropa im Kalten Krieg</li>
<li class="plus">Ordne zeitlich: EU-Beitritt, Fall der Berliner Mauer, Staatsvertrag, Euro-Bargeld || Staatsvertrag 1955 – Mauerfall 1989 – EU-Beitritt 1995 – Euro-Bargeld 2002</li>`,
"geschichte.polbild": `
<li>Ab wie vielen Jahren darf man wählen? ;; Für wie lange wird der Nationalrat gewählt? || ab 16 ;; 5 Jahre</li>
<li>Nenne die drei Staatsgewalten. || Gesetzgebung, Vollziehung (Regierung/Verwaltung), Gerichtsbarkeit</li>
<li>Was ist der Unterschied zwischen Volksbegehren und Volksabstimmung? || Volksbegehren: Antrag an den Nationalrat; Volksabstimmung: das Volk entscheidet verbindlich</li>
<li class="plus">Nenne drei Möglichkeiten, als Jugendliche/r politisch mitzubestimmen. || wählen, Petition unterschreiben, Schülervertretung, Jugendparlament, Demonstration</li>`,
"geografie.global": `
<li>Was misst das BIP ;; der HDI? || Wirtschaftsleistung ;; Lebenserwartung, Bildung und Einkommen</li>
<li>Nenne zwei Vorteile und zwei Nachteile der Globalisierung. || Vorteile: billigere Waren, Austausch; Nachteile: Ausbeutung, lange Transportwege</li>
<li>Was garantiert das Fairtrade-Siegel? || faire Preise und bessere Arbeitsbedingungen für Produzenten</li>
<li class="plus">Verfolge den Weg einer Jeans von der Baumwolle bis zu dir. || z. B. Baumwolle aus Indien, Spinnen in China, Nähen in Bangladesch, Verkauf in Wien</li>`,
"geografie.europa": `
<li>Wie viele Mitglieder hat die EU ;; seit wann ist Österreich dabei? || 27 ;; 1995</li>
<li>Nenne die vier Freiheiten des Binnenmarkts. || Waren, Personen, Dienstleistungen, Kapital</li>
<li>Welche Nachbarländer Österreichs sind in der EU? || Deutschland, Tschechien, Slowakei, Ungarn, Slowenien, Italien (nicht: Schweiz, Liechtenstein)</li>
<li class="plus">Welche EU-Institution schlägt Gesetze vor ;; welche wird direkt gewählt? || Europäische Kommission ;; Europäisches Parlament</li>`,
"geografie.klima": `
<li>Nenne zwei Treibhausgase. || Kohlenstoffdioxid, Methan (auch Lachgas)</li>
<li>Nenne drei Folgen des Klimawandels in Österreich. || Gletscherschmelze, Hitzetage, Trockenheit, Starkregen, Felsstürze</li>
<li>Was ist der Unterschied zwischen Wetter und Klima? || Wetter: kurzfristig; Klima: Durchschnitt über mindestens 30 Jahre</li>
<li class="plus">Plane drei Maßnahmen, mit denen deine Familie CO₂ sparen kann. || z. B. Öffis statt Auto, weniger Fleisch, Geräte ausschalten, regional einkaufen</li>`,
"biologie.genetik": `
<li>Wie viele Chromosomen hat der Mensch ;; wo liegen sie? || 46 (23 Paare) ;; im Zellkern</li>
<li>Was bedeuten dominant ;; rezessiv? || setzt sich durch ;; wird überdeckt</li>
<li>Warum bestimmt die Samenzelle das Geschlecht des Kindes? || Sie trägt ein X oder ein Y, die Eizelle immer ein X.</li>
<li class="plus">Braune Augen (B) sind dominant über blaue (b). Können zwei braunäugige Eltern (Bb) ein blauäugiges Kind haben? || Ja, wenn beide das b weitergeben (bb), Wahrscheinlichkeit 1/4</li>`,
"biologie.evolution": `
<li>Wer begründete die Evolutionstheorie ;; wie heißt sein Erklärungsprinzip? || Charles Darwin ;; natürliche Auslese (Selektion)</li>
<li>Nenne drei Belege für die Evolution. || Fossilien, Übergangsformen, homologe Organe, DNA-Vergleiche</li>
<li>Wo und wann entstand der Homo sapiens? || in Afrika, vor rund 300 000 Jahren</li>
<li class="plus">Erkläre mit Darwin, warum Eisbären weiß sind. || Hellere Tiere waren im Schnee besser getarnt, jagten erfolgreicher und hatten mehr Nachkommen.</li>`,
"biologie.oekologie": `
<li>Ordne zu: Pilz ;; Eiche ;; Fuchs || Destruent ;; Produzent ;; Konsument</li>
<li>Schreibe die Wortgleichung der Photosynthese. || Kohlenstoffdioxid + Wasser + Licht → Traubenzucker + Sauerstoff</li>
<li>Bilde eine Nahrungskette mit vier Gliedern im Wald. || z. B. Eichel → Maus → Wiesel → Uhu</li>
<li class="plus">Warum gefährdet eine Monokultur die Biodiversität? || nur eine Pflanzenart, wenig Lebensraum und Nahrung für andere Arten, anfällig für Schädlinge</li>`,
"physik.elektrizitaet": `
<li>R = 20 Ω, I = 3 A. Wie groß ist U? || 60 V</li>
<li>U = 230 V, I = 5 A. Wie groß ist P? || 1 150 W</li>
<li>Ein 2 000-W-Föhn läuft 15 Minuten. Wie viele kWh? ;; Was kostet das bei 0,30 € pro kWh? || 2 kW · 0,25 h = 0,5 kWh ;; 0,15 €</li>
<li>Widerstände 30 Ω und 50 Ω in Reihe: Gesamtwiderstand? || 80 Ω</li>
<li class="plus">Warum brennen bei einer Lichterkette in Reihenschaltung alle Lampen nicht mehr, wenn eine kaputt ist? || Der Stromkreis ist unterbrochen – es gibt nur einen Weg für den Strom.</li>`,
"physik.magnetismus": `
<li>Was passiert bei Nordpol–Nordpol ;; Nordpol–Südpol? || Abstoßung ;; Anziehung</li>
<li>Welche drei Metalle werden von Magneten angezogen? || Eisen, Nickel, Kobalt</li>
<li>Wie kann man einen Elektromagneten stärker machen? || mehr Windungen, mehr Strom, Eisenkern</li>
<li class="plus">Erkläre, wie ein Fahrraddynamo Strom erzeugt. || Ein Magnet dreht sich in einer Spule; die Änderung des Magnetfelds induziert Spannung.</li>`,
"physik.atom": `
<li>Welche Ladung haben Proton ;; Neutron ;; Elektron? || positiv ;; neutral ;; negativ</li>
<li>Halbwertszeit 30 Jahre, 1 000 g. Wie viel ist nach 90 Jahren übrig? || 1 000 → 500 → 250 → 125 g</li>
<li>Nenne drei Regeln des Strahlenschutzes. || Abstand, Abschirmung, kurze Aufenthaltsdauer</li>
<li class="plus">Erkläre den Unterschied zwischen Kernspaltung und Kernfusion. || Spaltung: schwerer Kern zerfällt (Atomkraftwerk); Fusion: leichte Kerne verschmelzen (Sonne)</li>`,
"chemie.stoffe": `
<li>Reinstoff oder Gemisch? Meerwasser ;; Gold ;; Luft || Gemisch ;; Reinstoff ;; Gemisch</li>
<li>Wie trennst du Sand und Salz? || in Wasser lösen, filtrieren (Sand bleibt zurück), Salzwasser eindampfen</li>
<li>Benenne die Übergänge: fest → flüssig ;; gasförmig → flüssig || Schmelzen ;; Kondensieren</li>
<li class="plus">Warum kann man Alkohol und Wasser durch Destillation trennen? || Alkohol siedet bei ca. 78 °C, Wasser bei 100 °C – der Alkohol verdampft zuerst.</li>`,
"chemie.pse": `
<li>Symbole: Natrium ;; Eisen ;; Gold || Na ;; Fe ;; Au</li>
<li>Sauerstoff hat die Ordnungszahl 8. Wie viele Protonen ;; Elektronen hat das Atom? || 8 ;; 8</li>
<li>Wie heißen die Gruppen der Elemente Li, Na, K ;; He, Ne, Ar? || Alkalimetalle ;; Edelgase</li>
<li>Wie verteilen sich die Elektronen von Magnesium (Ordnungszahl 12) auf die Schalen? || 2 · 8 · 2 – also 3 Schalen (3. Periode) und 2 Außenelektronen (II. Hauptgruppe)</li>
<li>Ein Atom hat 17 Protonen und 18 Neutronen. Welches Element ;; welche Massenzahl? || Chlor (Cl) ;; 35</li>
<li class="plus">Warum reagieren Edelgase kaum? || Ihre äußerste Elektronenschale ist voll besetzt.</li>
<li class="plus">Warum wird Kalium zum K⁺-Ion und nicht zum K⁻-Ion? || Kalium hat 1 Außenelektron (2 · 8 · 8 · 1). Es ist leichter, dieses eine abzugeben, als 7 aufzunehmen – danach hat es eine volle Außenschale wie Argon.</li>`,
"chemie.reaktionen": `
<li>Chemisch oder physikalisch? Eis schmilzt ;; Holz verbrennt || physikalisch ;; chemisch</li>
<li>Wie viele Atome hat H₂O ;; CO₂ ;; CH₄? || 3 ;; 3 ;; 5</li>
<li>Nenne die drei Voraussetzungen für ein Feuer. || Brennstoff, Sauerstoff, Zündtemperatur</li>
<li class="plus">Warum darf man brennendes Fett nie mit Wasser löschen? || Das Wasser verdampft schlagartig und reißt brennendes Fett mit – es entsteht eine Stichflamme.</li>`,
"chemie.saeuren": `
<li>Sauer, neutral oder basisch? pH 3 ;; pH 7 ;; pH 12 || sauer ;; neutral ;; basisch</li>
<li>Was entsteht bei der Neutralisation? || Salz und Wasser</li>
<li>Nenne zwei Säuren aus dem Alltag. || z. B. Essigsäure, Zitronensäure, Kohlensäure, Salzsäure im Magen</li>
<li class="plus">Wie entfernt man Kalk aus dem Wasserkocher und warum funktioniert das? || mit Essig oder Zitronensäure – die Säure löst den Kalk (Calciumcarbonat) auf</li>`,
"chemie.alltag": `
<li>Was bedeuten diese Piktogramme: Flamme ;; Totenkopf? || entzündbar ;; giftig</li>
<li>Woraus werden die meisten Kunststoffe hergestellt? || aus Erdöl</li>
<li>Wie ist Luft zusammengesetzt? || ca. 78 % Stickstoff, 21 % Sauerstoff, 1 % andere Gase</li>
<li class="plus">Nenne drei Wege, im Alltag Plastikmüll zu vermeiden. || Stoffsackerl, Trinkflasche, unverpackt einkaufen, reparieren</li>`,
"digital.ki": `
<li>Was sind Trainingsdaten ;; was ist ein Prompt? || Beispiele, aus denen eine KI lernt ;; die Eingabe an die KI</li>
<li>Nenne drei Risiken von KI. || Halluzinationen, Bias, Deepfakes, Datenschutz</li>
<li>Wie prüfst du eine KI-Antwort? || mit seriösen Quellen vergleichen, nach Belegen fragen</li>
<li class="plus">Warum könnte eine KI, die Bewerbungen sortiert, unfair sein? || Wenn die Trainingsdaten Vorurteile enthalten (z. B. früher meist Männer eingestellt), übernimmt die KI diese.</li>`,
"digital.netze": `
<li>Wandle um: 13 in binär ;; 10010 in dezimal || 1101 ;; 18</li>
<li>Wofür stehen IP-Adresse ;; DNS? || Adresse eines Geräts im Netz ;; übersetzt Namen in IP-Adressen</li>
<li>Woran erkennst du eine Phishing-Mail? || unbekannter Absender, Rechtschreibfehler, Zeitdruck, verdächtige Links</li>
<li class="plus">Erstelle eine Regel für ein sicheres, merkbares Passwort. || z. B. Anfangsbuchstaben eines Satzes + Zahlen + Sonderzeichen, mind. 12 Zeichen</li>`,
"digital.programmieren": `
<li>Welche Datentypen sind 42 ;; "Hallo" ;; True? || Integer ;; String ;; Boolean</li>
<li>Was gibt aus: for i in range(3): print(i) || 0, 1, 2</li>
<li>Was ist der Unterschied zwischen einer Schleife und einer Bedingung? || Schleife wiederholt; Bedingung entscheidet zwischen Möglichkeiten</li>
<li class="plus">Schreibe ein Programm, das die Zahlen von 1 bis 10 addiert. || summe = 0; for i in range(1, 11): summe = summe + i; print(summe) → 55</li>`,
"kreativ.musik": `
<li>Wer entwickelte die Zwölftonmusik ;; wer sang „Rock Me Amadeus“? || Arnold Schönberg ;; Falco</li>
<li>Aus welchen Tönen besteht der C-Dur-Dreiklang? || C – E – G</li>
<li>Ordne zeitlich: Hip-Hop, Jazz, Rock 'n' Roll || Jazz (um 1900/1920) – Rock 'n' Roll (1950er) – Hip-Hop (1970er)</li>
<li class="plus">Wähle einen Song und beschreibe Instrumente, Tempo und Stimmung. || individuell</li>`,
"kreativ.kunst": `
<li>Wer malte schmelzende Uhren ;; Suppendosen? || Salvador Dalí ;; Andy Warhol</li>
<li>Was ist typisch für den Expressionismus? || starke Farben, verzerrte Formen, Gefühle</li>
<li>Nenne ein Gebäude von Otto Wagner ;; von Hundertwasser. || z. B. Postsparkasse oder Stadtbahn-Pavillons ;; Hundertwasserhaus oder Müllverbrennungsanlage Spittelau</li>
<li class="plus">Fotografiere ein Motiv nach der Drittel-Regel und eines mittig. Was wirkt spannender? || individuell, meist das Bild nach der Drittel-Regel</li>`,
"kreativ.sport": `
<li>Notruf der Rettung ;; Verhältnis Herzdruckmassage zu Beatmung? || 144 ;; 30 : 2</li>
<li>Wofür steht PECH? || Pause, Eis, Compression, Hochlagern</li>
<li>Wie lagerst du eine bewusstlose Person, die normal atmet? || stabile Seitenlage</li>
<li class="plus">Warum ist Doping unfair und gefährlich? || Es verschafft unerlaubte Vorteile und kann schwere Gesundheitsschäden verursachen.</li>`,
"kreativ.beruf": `
<li>Wie lange dauern BHS ;; AHS-Oberstufe? || 5 Jahre ;; 4 Jahre</li>
<li>Was bedeutet „duale Ausbildung“? || Lehre im Betrieb plus Berufsschule</li>
<li>Bis zu welchem Alter gilt die Ausbildungspflicht? || bis 18</li>
<li class="plus">Schreibe einen kurzen tabellarischen Lebenslauf. || persönliche Daten, Schulbildung, Kenntnisse (Sprachen, EDV = elektronische Datenverarbeitung), Interessen</li>`
});
