/* Lernstoff und Übungen 4. Schulstufe (Volksschule)
   Schlüssel "<fach>.<thema>". Übungen: <li>Aufgabe || Lösung</li>, <li class="plus"> = Profi-Aufgabe. */
window.LERN = Object.assign(window.LERN || {}, {

"deutsch.lesen": `
<h4>Sinnerfassend lesen</h4>
<ol><li><b>Überfliegen</b>: Überschrift, Bilder, fett Gedrucktes – worum geht es?</li>
<li><b>Genau lesen</b>: Absatz für Absatz. Unbekannte Wörter klären.</li>
<li><b>Markieren</b>: die wichtigsten Wörter (Schlüsselwörter) unterstreichen.</li>
<li><b>Zusammenfassen</b>: Was war das Wichtigste? In eigenen Worten sagen.</li></ol>
<h4>Zwischen den Zeilen lesen</h4>
<p>Nicht alles steht direkt im Text. Frag dich: <b>Warum</b> handelt jemand so? Was <b>fühlt</b> die Person? Was passiert wohl <b>danach</b>?</p>
<div class="merk">Sachtexte informieren (Lexikon, Zeitung). Erzählende Texte unterhalten (Märchen, Fabel, Geschichte).</div>`,

"deutsch.schreiben": `
<h4>Die Erzählung</h4>
<table><tr><th>Teil</th><th>Inhalt</th></tr>
<tr><td><b>Einleitung</b></td><td>Wer? Wo? Wann? – kurz</td></tr>
<tr><td><b>Hauptteil</b></td><td>Spannung aufbauen bis zum <b>Höhepunkt</b> – ausführlich, mit Gefühlen und wörtlicher Rede</td></tr>
<tr><td><b>Schluss</b></td><td>Wie geht es aus? – kurz</td></tr></table>
<p>Eine Erzählung schreibst du meist in der <b>Mitvergangenheit</b>: Er lief, sie rief.</p>
<h4>Der Bericht</h4>
<p>Ein Bericht ist <b>sachlich</b> und beantwortet die W-Fragen: <b>Wer? Was? Wann? Wo? Wie? Warum?</b> – ohne Gefühle und ohne wörtliche Rede.</p>
<h4>Wörtliche Rede</h4>
<div class="bsp">Mia ruft<b>: „</b>Komm schnell her<b>!“</b><br><b>„</b>Ich komme gleich<b>“,</b> antwortet Ben.</div>
<h4>Textsorten</h4>
<p><b>Fabel</b>: Tiere sprechen, am Ende steht eine Lehre. <b>Märchen</b>: beginnt oft mit „Es war einmal“, Gut gegen Böse. <b>Anleitung</b>: Schritt für Schritt.</p>`,

"deutsch.rechtschreibung": `
<h4>das oder dass?</h4>
<p>Kannst du <b>dieses</b> oder <b>welches</b> einsetzen? Dann schreibst du <b>das</b>. Sonst schreibst du <b>dass</b>.</p>
<div class="bsp">Das (Dieses) Buch, das (welches) ich lese, ist spannend.<br>Ich hoffe, <b>dass</b> du kommst.</div>
<h4>s, ss oder ß?</h4>
<p>Nach einem <b>kurzen</b> Selbstlaut: <b>ss</b> (Fluss, Wasser, essen). Nach einem <b>langen</b> Selbstlaut oder ei, au, eu: <b>ß</b> (Straße, Fuß, weiß, draußen).</p>
<h4>Ableiten</h4>
<p>ä oder e? äu oder eu? Such ein verwandtes Wort: <b>Bäume</b> ← Baum, <b>Häuser</b> ← Haus, <b>Händler</b> ← Handel.</p>
<h4>Im Wörterbuch nachschlagen</h4>
<p>Die Wörter stehen nach dem <b>ABC</b>. Bei gleichem ersten Buchstaben entscheidet der zweite: <b>Af</b>fe vor <b>Am</b>eise vor <b>An</b>ker.</p>`,

"deutsch.sprache": `
<h4>Wortarten</h4>
<table><tr><th>Wortart</th><th>Beispiele</th></tr>
<tr><td>Namenwort (Nomen)</td><td>Hund, Freude, Wien</td></tr>
<tr><td>Zeitwort (Verb)</td><td>laufen, denken</td></tr>
<tr><td>Eigenschaftswort (Adjektiv)</td><td>mutig, leise</td></tr>
<tr><td>Begleiter (Artikel)</td><td>der, die, das, ein, eine</td></tr>
<tr><td>Fürwort (Pronomen)</td><td>ich, du, er, sie, es, wir, ihr, sie; mein, dein</td></tr>
<tr><td>Vorwort (Präposition)</td><td>auf, unter, neben, mit, nach</td></tr>
<tr><td>Bindewort (Konjunktion)</td><td>und, oder, aber, weil, dass</td></tr></table>
<h4>Die vier Fälle</h4>
<table><tr><th>Fall</th><th>Frage</th><th>Beispiel</th></tr>
<tr><td>1. Fall (Nominativ)</td><td>Wer oder was?</td><td>der Hund</td></tr>
<tr><td>2. Fall (Genitiv)</td><td>Wessen?</td><td>des Hundes</td></tr>
<tr><td>3. Fall (Dativ)</td><td>Wem?</td><td>dem Hund</td></tr>
<tr><td>4. Fall (Akkusativ)</td><td>Wen oder was?</td><td>den Hund</td></tr></table>
<h4>Satzglieder</h4>
<p>Stell den Satz um – was zusammenbleibt, ist ein Satzglied. <b>Subjekt</b>: Wer oder was? <b>Prädikat</b>: Was tut jemand? Dazu kommen Ergänzungen (3. und 4. Fall) und Angaben von <b>Zeit</b> (Wann?) und <b>Ort</b> (Wo?).</p>
<h4>Zeitformen</h4>
<p>Gegenwart: ich spiele – Mitvergangenheit: ich spielte – Vergangenheit: ich habe gespielt – Zukunft: ich werde spielen.</p>
<div class="merk">Steigerung: groß – größer – am größten; gut – besser – am besten.</div>`,

"mathe.zahlen": `
<h4>Zahlen bis 1 Million</h4>
<table><tr><th>HT</th><th>ZT</th><th>T</th><th>H</th><th>Z</th><th>E</th></tr>
<tr><td>4</td><td>7</td><td>3</td><td>0</td><td>5</td><td>2</td></tr></table>
<p class="small">HT = Hunderttausender, ZT = Zehntausender, T = Tausender, H = Hunderter, Z = Zehner, E = Einer</p>
<p>473 052 = vierhundertdreiundsiebzigtausendzweiundfünfzig. Zur besseren Lesbarkeit macht man nach drei Ziffern (von rechts) einen kleinen Abstand.</p>
<div class="merk">1 000 000 = eine Million = 1 000 Tausender.</div>
<h4>Runden</h4>
<p>Schau auf die Ziffer <b>rechts</b> von der Rundungsstelle: bei <b>0–4 abrunden</b>, bei <b>5–9 aufrunden</b>.</p>
<div class="bsp">Auf Hunderter: 4 3<b>6</b>2 → 4 400 &nbsp;&nbsp; 4 3<b>4</b>2 → 4 300</div>`,

"mathe.rechnen": `
<h4>Schriftlich multiplizieren</h4>
<pre class="calc">  243 · 6
  -------
  1458</pre>
<p>Von rechts: 6 · 3 = 18, schreibe 8, merke 1. 6 · 4 = 24, + 1 = 25, schreibe 5, merke 2. 6 · 2 = 12, + 2 = 14.</p>
<h4>Mit zweistelligen Zahlen</h4>
<pre class="calc">  243 · 26
  -------
  4860     (243 · 20)
 +1458     (243 · 6)
  -------
  6318</pre>
<h4>Schriftlich dividieren</h4>
<pre class="calc">936 : 4 = 234
-8
 13
-12
  16
 -16
   0</pre>
<p><b>Probe</b>: 234 · 4 = 936 ✔. Bleibt etwas übrig, ist das der <b>Rest</b>: 25 : 4 = 6 Rest 1.</p>
<div class="merk"><b>Punkt vor Strich</b>: · und : zuerst. <b>Klammern</b> kommen immer zuerst.</div>`,

"mathe.brueche": `
<h4>Was ist ein Bruch?</h4>
<p>Ein Bruch beschreibt einen <b>Teil vom Ganzen</b>. {3/4} heißt: Das Ganze wird in <b>4</b> gleiche Teile geteilt (Nenner), davon nimmst du <b>3</b> (Zähler).</p>
<p>{1/2} ein Halb, {1/3} ein Drittel, {1/4} ein Viertel, {1/10} ein Zehntel.</p>
<h4>Bruchteile von Mengen</h4>
<div class="bsp">{3/4} von 20: 20 : 4 = 5, 5 · 3 = <b>15</b></div>
<h4>Brüche vergleichen</h4>
<p>Gleicher Zähler: Je <b>größer</b> der Nenner, desto <b>kleiner</b> die Teile: {1/2} > {1/4}.</p>
<div class="tipp">{1/2} h = 30 min, {1/4} h = 15 min, {3/4} h = 45 min, {1/2} kg = 500 g, {1/4} l = 250 ml.</div>`,

"mathe.groessen": `
<h4>Umrechnungen</h4>
<table><tr><th>Größe</th><th>Umrechnung</th></tr>
<tr><td>Länge</td><td>1 km = 1 000 m; 1 m = 100 cm; 1 cm = 10 mm</td></tr>
<tr><td>Gewicht</td><td>1 t = 1 000 kg; 1 kg = 100 dag = 1 000 g; 1 dag = 10 g</td></tr>
<tr><td>Hohlmaß</td><td>1 l = 1 000 ml</td></tr>
<tr><td>Zeit</td><td>1 Tag = 24 h; 1 h = 60 min; 1 min = 60 s</td></tr>
<tr><td>Geld</td><td>1 € = 100 c; 3,45 € = 3 € 45 c</td></tr></table>
<h4>Zeitspannen</h4>
<div class="bsp">Von 9:40 bis 11:15: bis 10:00 sind es 20 min, bis 11:00 noch 1 h, dann 15 min → <b>1 h 35 min</b>.</div>
<div class="tipp">Rechne immer zuerst in <b>dieselbe Einheit</b> um, bevor du addierst oder vergleichst.</div>`,

"mathe.geometrie": `
<h4>Umfang und Fläche</h4>
<p>Der <b>Umfang</b> ist der Weg einmal rundherum. Der <b>Flächeninhalt</b> sagt, wie viele Quadratzentimeter (cm²) hineinpassen.</p>
<table><tr><th></th><th>Umfang</th><th>Fläche</th></tr>
<tr><td>Rechteck (a, b)</td><td>u = 2 · a + 2 · b</td><td>A = a · b</td></tr>
<tr><td>Quadrat (a)</td><td>u = 4 · a</td><td>A = a · a</td></tr></table>
<div class="bsp">Rechteck 6 cm × 4 cm: u = 12 + 8 = <b>20 cm</b>, A = 6 · 4 = <b>24 cm²</b></div>
<h4>Linien und Winkel</h4>
<p><b>Parallel</b>: Linien schneiden sich nie. <b>Normal</b> (senkrecht): Sie schneiden sich im <b>rechten Winkel</b> (90°). Zum Zeichnen nimmst du das <b>Geodreieck</b>.</p>
<h4>Kreis</h4>
<p>Mit dem <b>Zirkel</b>. Der <b>Radius</b> (r) geht vom Mittelpunkt zum Rand, der <b>Durchmesser</b> (d) ist doppelt so lang.</p>`,

"mathe.sachrechnen": `
<h4>Sachaufgaben in Schritten</h4>
<ol><li>Lies genau. Was ist <b>gegeben</b>, was ist <b>gesucht</b>?</li>
<li>Plane: Welche Rechnungen brauche ich? In welcher Reihenfolge?</li>
<li><b>Überschlage</b>: ungefähr wie viel?</li>
<li>Rechne und schreib einen <b>Antwortsatz</b>.</li></ol>
<div class="bsp">3 Hefte zu je 2,40 € und 1 Füller um 8,90 €. Bezahlt mit 20 €.<br>3 · 2,40 = 7,20 € → 7,20 + 8,90 = 16,10 € → 20 − 16,10 = <b>3,90 €</b> Rückgeld.</div>
<div class="tipp">Eine <b>Tabelle</b> hilft bei Preisen: 1 Stück → 4 €, 5 Stück → 20 €, 10 Stück → 40 €.</div>`,

"sachunterricht.oesterreich": `
<h4>Die 9 Bundesländer</h4>
<table><tr><th>Bundesland</th><th>Landeshauptstadt</th></tr>
<tr><td>Wien</td><td>Wien</td></tr><tr><td>Niederösterreich</td><td>St. Pölten</td></tr>
<tr><td>Oberösterreich</td><td>Linz</td></tr><tr><td>Salzburg</td><td>Salzburg</td></tr>
<tr><td>Tirol</td><td>Innsbruck</td></tr><tr><td>Vorarlberg</td><td>Bregenz</td></tr>
<tr><td>Kärnten</td><td>Klagenfurt</td></tr><tr><td>Steiermark</td><td>Graz</td></tr>
<tr><td>Burgenland</td><td>Eisenstadt</td></tr></table>
<h4>Landschaft</h4>
<p>Der Westen ist von den <b>Alpen</b> geprägt. Der höchste Berg ist der <b>Großglockner</b> (3 798 m). Wichtigster Fluss ist die <b>Donau</b>. Große Seen: Neusiedler See, Attersee, Traunsee, Wörthersee, Bodensee (an der Grenze).</p>
<h4>Nachbarländer (8)</h4>
<p>Deutschland, Tschechien, Slowakei, Ungarn, Slowenien, Italien, Schweiz, Liechtenstein.</p>
<div class="merk">Wien hat <b>23 Bezirke</b>. Der 1. Bezirk heißt Innere Stadt.</div>`,

"sachunterricht.geschichte": `
<h4>Eine Zeitreise</h4>
<ul><li><b>Steinzeit</b>: Menschen jagen und sammeln, Werkzeuge aus Stein. Funde: Venus von Willendorf, der „Ötzi“.</li>
<li><b>Römer</b> (vor ca. 2 000 Jahren): Militärlager <b>Vindobona</b> (Wien) und die Stadt Carnuntum an der Donau.</li>
<li><b>Habsburger</b> (über 600 Jahre): Kaiser und Kaiserinnen, z. B. <b>Maria Theresia</b> (Unterrichtspflicht 1774: Alle Kinder müssen lernen) und Kaiser Franz Joseph mit <b>Elisabeth („Sisi“)</b>.</li>
<li><b>1918</b>: Österreich wird eine <b>Republik</b>.</li>
<li><b>1995</b>: Österreich tritt der <b>Europäischen Union</b> bei.</li></ul>
<div class="merk">Heute ist der <b>Bundespräsident</b> das Staatsoberhaupt. Er arbeitet in der Hofburg in Wien.</div>`,

"sachunterricht.natur": `
<h4>Der Wasserkreislauf</h4>
<p>Die Sonne erwärmt das Wasser → es <b>verdunstet</b> → der Dampf steigt auf, kühlt ab und bildet <b>Wolken</b> → es regnet oder schneit (<b>Niederschlag</b>) → das Wasser fließt in Bäche, Flüsse und ins Meer → und alles beginnt von vorn.</p>
<h4>Strom</h4>
<p>Ein <b>Stromkreis</b> muss geschlossen sein: Batterie → Kabel → Lampe → Kabel → Batterie. Ein <b>Schalter</b> öffnet und schließt ihn. Metalle <b>leiten</b> Strom, Gummi, Holz und Plastik nicht (<b>Isolatoren</b>).</p>
<div class="merk">Steckdosenstrom ist <b>lebensgefährlich</b>! Nur mit Batterien experimentieren.</div>
<h4>Umwelt</h4>
<p>Mülltrennung: Altpapier, Altglas, Gelber Sack oder Gelbe Tonne (Verpackungen aus Plastik und Metall), Biomüll, Restmüll. Flaschen und Dosen mit Pfandzeichen bringst du ins Geschäft zurück und bekommst 25 Cent pro Stück. Batterien gehören zur Sammelstelle.</p>`,

"sachunterricht.mensch": `
<h4>Skelett und Muskeln</h4>
<p>Unser Skelett hat über <b>200 Knochen</b>. Es stützt und schützt: Der <b>Schädel</b> schützt das Gehirn, die <b>Rippen</b> Herz und Lunge. <b>Gelenke</b> machen uns beweglich, <b>Muskeln</b> bewegen die Knochen.</p>
<h4>Herz und Atmung</h4>
<p>Das <b>Herz</b> pumpt das Blut durch den ganzen Körper. Die <b>Lunge</b> nimmt beim Einatmen Sauerstoff auf. Bei Bewegung schlägt das Herz schneller – das spürst du am <b>Puls</b>.</p>
<h4>Verdauung</h4>
<p>Mund → Speiseröhre → <b>Magen</b> → Dünndarm → Dickdarm.</p>
<h4>Ich werde größer</h4>
<p>In der <b>Pubertät</b> verändert sich der Körper. Das ist normal und passiert bei jedem zu einer anderen Zeit.</p>`,

"sachunterricht.verkehr": `
<h4>Die Radfahrprüfung</h4>
<p>In der 4. Klasse kannst du die freiwillige <b>Radfahrprüfung</b> machen. Dann darfst du ab 10 Jahren (in der 4. Klasse schon mit 9) allein auf der Straße fahren. Bis zum 12. Geburtstag gilt die <b>Helmpflicht</b>, am E-Bike bis zum 14. Geburtstag.</p>
<h4>Das verkehrssichere Fahrrad</h4>
<p>Zwei Bremsen, Klingel, <b>weißes</b> Licht vorne, <b>rotes</b> Licht hinten, Rückstrahler (rot hinten, gelb in den Pedalen und Speichen).</p>
<h4>Verkehrszeichen</h4>
<p><b>Rund mit rotem Rand</b>: Verbot. <b>Blau und rund</b>: Gebot (z. B. Radweg). <b>Dreieck mit Spitze nach unten</b>: Vorrang geben. <b>Achteck</b>: STOP.</p>
<div class="merk">Ohne Schilder gilt: <b>Rechts vor links</b>. Vor dem Abbiegen: umschauen, Handzeichen geben, abbiegen.</div>`,

"englisch.hoeren": `
<h4>Über mich sprechen</h4>
<table><tr><th>Englisch</th><th>Deutsch</th></tr>
<tr><td>I'm ten years old.</td><td>Ich bin zehn Jahre alt.</td></tr>
<tr><td>I'm from Austria. I live in Vienna.</td><td>Ich komme aus Österreich. Ich wohne in Wien.</td></tr>
<tr><td>I've got a brother.</td><td>Ich habe einen Bruder.</td></tr>
<tr><td>I can swim. I can't sing.</td><td>Ich kann schwimmen. Ich kann nicht singen.</td></tr>
<tr><td>My favourite colour is blue.</td><td>Meine Lieblingsfarbe ist Blau.</td></tr></table>
<h4>Die Uhrzeit</h4>
<p>What time is it? – It's <b>three o'clock</b> (3:00), <b>half past three</b> (3:30), <b>quarter past three</b> (3:15), <b>quarter to four</b> (3:45).</p>
<div class="tipp">Achtung: „half past three“ ist <b>halb vier</b>, nicht halb drei!</div>`,

"englisch.wortschatz": `
<h4>Monate</h4>
<p>January, February, March, April, May, June, July, August, September, October, November, December.</p>
<h4>Körper</h4>
<p>head, face, eyes, nose, mouth, ears, arm, hand, leg, foot.</p>
<h4>Schule</h4>
<p>pencil, pen, rubber, ruler, book, schoolbag, teacher.</p>
<h4>Wetter</h4>
<p>It's sunny / rainy / cloudy / windy / snowy / hot / cold.</p>
<div class="merk">Monate und Wochentage schreibt man im Englischen <b>groß</b>.</div>`,

"musik.musik-t": `
<h4>Musikland Österreich</h4>
<p><b>Wolfgang Amadeus Mozart</b> (geboren in Salzburg) schrieb „Die Zauberflöte“. <b>Joseph Haydn</b>, <b>Franz Schubert</b> und <b>Johann Strauss</b> („An der schönen blauen Donau“) lebten in Wien. „Stille Nacht“ entstand 1818 in Oberndorf bei Salzburg.</p>
<h4>Die Bundeshymne</h4>
<p>„Land der Berge, Land am Strome …“ – lerne die erste Strophe auswendig.</p>
<h4>Noten</h4>
<p>Das Notensystem hat <b>5 Linien</b>. Am Anfang steht der <b>Violinschlüssel</b>. Eine ganze Note = 2 halbe = 4 Viertel.</p>`,

"musik.kunst-t": `
<h4>Farbenlehre</h4>
<p>Grundfarben: Rot, Gelb, Blau. Mischfarben: Grün, Orange, Violett. <b>Komplementärfarben</b> liegen sich im Farbkreis gegenüber: Rot–Grün, Blau–Orange, Gelb–Violett.</p>
<div class="fig" data-g="farbkreis" data-a='{"k":1}'>Im Farbkreis liegen die Komplementärfarben einander genau gegenüber.</div>
<h4>Perspektive</h4>
<p>Was <b>vorne</b> ist, malst du <b>groß</b> und unten im Bild. Was <b>hinten</b> ist, wird <b>kleiner</b> und rückt nach oben.</p>
<div class="fig" data-g="raumtiefe">Die Straße wird nach hinten schmäler, die Bäume kleiner.</div>
<h4>Österreichische Kunst</h4>
<p><b>Gustav Klimt</b> malte „Der Kuss“ mit viel Gold (im Belvedere). <b>Hundertwasser</b> baute bunte Häuser ohne gerade Linien.</p>
<div class="fig" data-g="hundertwasser">Typische Merkmale von Hundertwasser-Häusern.</div>`
});

window.LERN_UEB = Object.assign(window.LERN_UEB || {}, {
"deutsch.lesen": `
<li>Nenne die vier Schritte beim Lesen eines Sachtextes. || Überfliegen, genau lesen, markieren, zusammenfassen</li>
<li>Was ist ein Sachtext ;; ein erzählender Text? || informiert ;; unterhält</li>
<li>Lies einen Lexikonartikel über ein Tier und schreib drei Fakten auf. || zum Beispiel Lebensraum, Nahrung, Größe</li>
<li class="plus">„Lisa schaut aus dem Fenster und seufzt. Draußen regnet es schon den dritten Tag.“ Wie fühlt sich Lisa? || gelangweilt oder traurig – sie wünscht sich besseres Wetter</li>`,
"deutsch.schreiben": `
<li>Nenne die drei Teile einer Erzählung. || Einleitung, Hauptteil mit Höhepunkt, Schluss</li>
<li>Welche W-Fragen beantwortet ein Bericht? || Wer? Was? Wann? Wo? Wie? Warum?</li>
<li>Setze die Zeichen: Tom ruft Warte auf mich || Tom ruft: „Warte auf mich!“</li>
<li>In welcher Zeitform schreibt man eine Erzählung meistens? || in der Mitvergangenheit</li>
<li class="plus">Schreib den Höhepunkt einer Geschichte in drei spannenden Sätzen. || zum Beispiel: Plötzlich knackte es im Gebüsch. Mein Herz klopfte wild. Da sprang …</li>`,
"deutsch.rechtschreibung": `
<li>das oder dass? Ich glaube, ___ es regnet ;; ___ Auto ist rot || dass ;; Das</li>
<li>ss oder ß? Flu_ ;; Stra_e ;; e_en || Fluss ;; Straße ;; essen</li>
<li>ä oder e? B_ume ;; H_nde ;; B_rg || Bäume ;; Hände ;; Berg</li>
<li>Ordne nach dem ABC: Ameise, Affe, Anker || Affe, Ameise, Anker</li>
<li class="plus">Warum schreibt man „Häuser“ mit äu? || Es kommt von „Haus“.</li>`,
"deutsch.sprache": `
<li>Welche Wortart? weil ;; unter ;; wir || Bindewort ;; Vorwort ;; Fürwort</li>
<li>Welcher Fall? dem Kind ;; des Kindes ;; das Kind (Wen?) || 3. Fall ;; 2. Fall ;; 4. Fall</li>
<li>Subjekt und Prädikat: „Der Hund bellt laut.“ || Subjekt: Der Hund; Prädikat: bellt</li>
<li>Setze in die Zukunft: ich lese ;; er läuft || ich werde lesen ;; er wird laufen</li>
<li>Steigere: gut ;; viel || besser, am besten ;; mehr, am meisten</li>
<li class="plus">Stelle den Satz zweimal um: „Am Montag besucht Lena ihre Oma.“ || Lena besucht am Montag ihre Oma.; Ihre Oma besucht Lena am Montag.</li>`,
"mathe.zahlen": `
<li>Schreib mit Ziffern: dreihundertvierzigtausendfünfhundert || 340 500</li>
<li>Welchen Wert hat die 7 in 472 315? || 70 000 (7 ZT)</li>
<li>Runde 38 462 auf Tausender ;; auf Hunderter || 38 000 ;; 38 500</li>
<li>Vorgänger und Nachfolger von 100 000 || 99 999 und 100 001</li>
<li class="plus">Bilde mit 3, 0, 7, 5, 1, 9 die größte ;; die kleinste sechsstellige Zahl. || 975 310 ;; 103 579</li>`,
"mathe.rechnen": `
<li>Schriftlich: 34 562 + 28 479 ;; 80 000 − 37 615 || 63 041 ;; 42 385</li>
<li>Schriftlich: 247 · 6 ;; 315 · 24 || 1 482 ;; 7 560</li>
<li>Schriftlich: 936 : 4 ;; 1 545 : 5 || 234 ;; 309</li>
<li>25 : 4 ;; 50 : 7 || 6 Rest 1 ;; 7 Rest 1</li>
<li>3 + 4 · 5 ;; (3 + 4) · 5 || 23 ;; 35</li>
<li class="plus">Überschlage: 498 · 21 ist ungefähr … || 500 · 20 = 10 000</li>`,
"mathe.brueche": `
<li>Wie liest man {3/4} ;; {1/3}? || drei Viertel ;; ein Drittel</li>
<li>{1/4} von 32 ;; {3/4} von 32 || 8 ;; 24</li>
<li>Was ist größer: {1/3} oder {1/5}? || {1/3}</li>
<li>{1/4} h = ? min ;; {1/2} kg = ? g || 15 min ;; 500 g</li>
<li class="plus">Eine Torte hat 12 Stücke. Tom isst {1/4}, Lea {1/3}. Wie viele Stücke bleiben? || 3 + 4 = 7 gegessen, 5 bleiben</li>`,
"mathe.groessen": `
<li>3 km = ? m ;; 2 t = ? kg ;; 4 l = ? ml || 3 000 m ;; 2 000 kg ;; 4 000 ml</li>
<li>2 m 35 cm = ? cm ;; 3 kg 250 g = ? g || 235 cm ;; 3 250 g</li>
<li>3 h = ? min ;; 2 min = ? s || 180 min ;; 120 s</li>
<li>Von 8:45 bis 10:20 – wie lange? || 1 h 35 min</li>
<li class="plus">Ein Paket wiegt 2,5 kg. Wie viel wiegen 4 Pakete in g? || 10 000 g (10 kg)</li>`,
"mathe.geometrie": `
<li>Rechteck 8 cm × 5 cm: Umfang ;; Fläche || 26 cm ;; 40 cm²</li>
<li>Quadrat mit 7 cm: Umfang ;; Fläche || 28 cm ;; 49 cm²</li>
<li>Wie heißen Linien, die sich nie schneiden ;; im rechten Winkel schneiden? || parallel ;; normal (senkrecht)</li>
<li>Radius 4 cm – wie groß ist der Durchmesser? || 8 cm</li>
<li class="plus">Ein Rechteck hat 36 cm² Fläche und ist 9 cm lang. Wie groß ist sein Umfang? || 4 cm breit → u = 26 cm</li>`,
"mathe.sachrechnen": `
<li>4 Kinokarten kosten 34 €. Wie viel kostet eine? || 8,50 €</li>
<li>Ein Zug fährt um 9:15 ab und kommt um 11:50 an. Wie lange fährt er? || 2 h 35 min</li>
<li>3 Hefte zu 2,40 € und ein Füller um 8,90 €. Bezahlt mit 20 €. Rückgeld? || 3,90 €</li>
<li>Eine Klasse mit 24 Kindern fährt auf Skikurs. Jedes Kind zahlt 185 €. Gesamtkosten? || 4 440 €</li>
<li class="plus">Ein Garten ist 12 m lang und 8 m breit. Der Zaun kostet 15 € pro Meter. Was kostet der Zaun rundherum? || u = 40 m → 600 €</li>`,
"sachunterricht.oesterreich": `
<li>Landeshauptstadt von Tirol ;; Kärnten ;; Burgenland? || Innsbruck ;; Klagenfurt ;; Eisenstadt</li>
<li>Nenne vier Nachbarländer Österreichs. || zum Beispiel Deutschland, Italien, Ungarn, Schweiz</li>
<li>Wie heißt der höchste Berg Österreichs? || Großglockner (3 798 m)</li>
<li>Wie viele Bezirke hat Wien? || 23</li>
<li class="plus">Durch welche Landeshauptstädte fließt die Donau? || Linz und Wien</li>`,
"sachunterricht.geschichte": `
<li>Wie hieß Wien zur Römerzeit? || Vindobona</li>
<li>Was führte Maria Theresia 1774 ein? || die Unterrichtspflicht</li>
<li>Seit wann ist Österreich eine Republik ;; in der EU (Europäischen Union)? || 1918 ;; 1995</li>
<li>Wer ist heute das Staatsoberhaupt? || der Bundespräsident</li>
<li class="plus">Ordne nach der Zeit: Habsburger, Steinzeit, EU-Beitritt, Römer || Steinzeit, Römer, Habsburger, EU-Beitritt</li>`,
"sachunterricht.natur": `
<li>Beschreibe den Wasserkreislauf in vier Schritten. || Verdunsten, Wolken bilden, Niederschlag, Abfließen ins Meer</li>
<li>Leiter oder Isolator? Kupfer ;; Gummi ;; Holz || Leiter ;; Isolator ;; Isolator</li>
<li>Was braucht ein einfacher Stromkreis? || Batterie, Kabel, Lampe – geschlossen</li>
<li>Wohin gehört: Joghurtbecher ;; Apfelbutzen ;; Zeitung || Gelber Sack ;; Biomüll ;; Altpapier</li>
<li class="plus">Warum beschlägt im Winter das Fenster innen? || Warme, feuchte Luft kühlt an der kalten Scheibe ab, der Wasserdampf wird zu Tropfen.</li>`,
"sachunterricht.mensch": `
<li>Was schützt der Schädel ;; die Rippen? || das Gehirn ;; Herz und Lunge</li>
<li>Welches Organ pumpt das Blut? || das Herz</li>
<li>Ordne die Verdauung: Magen, Mund, Darm, Speiseröhre || Mund, Speiseröhre, Magen, Darm</li>
<li>Miss deinen Puls in Ruhe und nach 20 Hampelmännern. Was fällt dir auf? || Nach der Bewegung ist der Puls höher.</li>
<li class="plus">Warum atmen wir beim Laufen schneller? || Die Muskeln brauchen mehr Sauerstoff.</li>`,
"sachunterricht.verkehr": `
<li>Welche Farbe hat das Licht vorne ;; hinten am Rad? || weiß ;; rot</li>
<li>Was bedeutet ein rundes Schild mit rotem Rand ;; ein blaues rundes Schild? || Verbot ;; Gebot</li>
<li>Welche Regel gilt an Kreuzungen ohne Schilder? || Rechts vor links</li>
<li>Bis zu welchem Alter gilt die Helmpflicht? || bis zum 12. Geburtstag, am E-Bike bis zum 14.</li>
<li class="plus">Beschreibe das Linksabbiegen mit dem Rad in Schritten. || umschauen, Handzeichen links, einordnen, Gegenverkehr vorlassen, abbiegen</li>`,
"englisch.hoeren": `
<li>Stell dich vor: Name, Alter, Wohnort. || My name is … I'm … years old. I live in Vienna.</li>
<li>Wie spät ist es? half past four ;; quarter to six || halb fünf ;; Viertel vor sechs (5:45)</li>
<li>Was heißt „Ich kann Rad fahren.“? || I can ride a bike.</li>
<li>Was heißt „Kann ich bitte Wasser haben?“ || Can I have some water, please?</li>
<li class="plus">Erzähl auf Englisch drei Dinge über deine Familie. || zum Beispiel: I've got a sister. My mum is a teacher. My dad likes football.</li>`,
"englisch.wortschatz": `
<li>Englisch: März ;; Juli ;; Dezember || March ;; July ;; December</li>
<li>Englisch: Kopf ;; Fuß ;; Hand || head ;; foot ;; hand</li>
<li>Englisch: Lineal ;; Radiergummi ;; Schultasche || ruler ;; rubber ;; schoolbag</li>
<li>Deutsch: cloudy ;; windy ;; snowy || bewölkt ;; windig ;; verschneit</li>
<li class="plus">Beschreibe das Wetter heute auf Englisch. || zum Beispiel: It's cold and cloudy.</li>`,
"musik.musik-t": `
<li>Wie beginnt die österreichische Bundeshymne? || Land der Berge, Land am Strome</li>
<li>Wo wurde Mozart geboren ;; welche Oper schrieb er? || Salzburg ;; Die Zauberflöte</li>
<li>Wie viele Linien hat das Notensystem? || 5</li>
<li>Wie viele Viertelnoten passen in eine halbe Note? || 2</li>
<li class="plus">Hör „An der schönen blauen Donau“. Welcher Takt? Zähl mit! || Walzer, Dreivierteltakt (1-2-3)</li>`,
"musik.kunst-t": `
<li>Komplementärfarbe zu Rot ;; Blau ;; Gelb || Grün ;; Orange ;; Violett</li>
<li>Wie malst du Dinge, die weit weg sind? || kleiner und weiter oben</li>
<li>Wer malte „Der Kuss“? || Gustav Klimt</li>
<li class="plus">Male eine Straße mit Bäumen, die nach hinten immer kleiner werden. || Perspektive: vorne groß, hinten klein, die Linien laufen zusammen</li>`
});
