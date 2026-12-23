/* Lernstoff und Übungen 5. Schulstufe (1. Klasse AHS / Mittelschule)
   Schlüssel "<fach>.<thema>". Übungen: <li>Aufgabe || Lösung</li>, <li class="plus"> = Profi-Aufgabe. */
window.LERN = Object.assign(window.LERN || {}, {

"mathe.zahlen": `
<h4>Das Stellenwertsystem</h4>
<table><tr><th>M</th><th>HT</th><th>ZT</th><th>T</th><th>H</th><th>Z</th><th>E</th></tr>
<tr><td>3</td><td>4</td><td>0</td><td>7</td><td>2</td><td>0</td><td>5</td></tr></table>
<p class="small">M = Millionen, HT = Hunderttausender, ZT = Zehntausender, T = Tausender, H = Hunderter, Z = Zehner, E = Einer</p>
<p>3 407 205 = drei Millionen vierhundertsiebentausendzweihundertfünf. Große Zahlen schreibt man in <b>Dreiergruppen</b> von rechts.</p>
<div class="merk">1 Million = 1 000 000 (6 Nullen) · 1 Milliarde = 1 000 000 000 (9 Nullen)</div>
<h4>Runden</h4>
<p>Entscheidend ist die Ziffer <b>rechts</b> von der Rundungsstelle: 0–4 abrunden, 5–9 aufrunden. 2 <b>4</b>68 000 ≈ 2 000 000 (auf Millionen), 2 4<b>6</b>8 000 ≈ 2 500 000 (auf Hunderttausender).</p>
<h4>Römische Zahlen</h4>
<p>I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1 000. Gleiche Zeichen werden addiert (XX = 20), ein kleineres <b>vor</b> einem größeren wird abgezogen (IV = 4, XC = 90).</p>`,

"mathe.rechnen": `
<h4>Rechenregeln</h4>
<ol><li><b>Klammern</b> zuerst</li><li>dann <b>Punktrechnung</b> (·, :)</li><li>dann <b>Strichrechnung</b> (+, −)</li><li>sonst von links nach rechts</li></ol>
<div class="bsp">4 + 3 · (8 − 2) = 4 + 3 · 6 = 4 + 18 = <b>22</b></div>
<h4>Fachbegriffe</h4>
<table><tr><th>Rechnung</th><th>Teile</th><th>Ergebnis</th></tr>
<tr><td>Addition</td><td>Summand + Summand</td><td>Summe</td></tr>
<tr><td>Subtraktion</td><td>Minuend − Subtrahend</td><td>Differenz</td></tr>
<tr><td>Multiplikation</td><td>Faktor · Faktor</td><td>Produkt</td></tr>
<tr><td>Division</td><td>Dividend : Divisor</td><td>Quotient</td></tr></table>
<h4>Potenzen</h4>
<p>5³ = 5 · 5 · 5 = 125. Die 5 ist die <b>Basis</b>, die 3 der <b>Exponent</b>. 10⁶ = 1 000 000.</p>
<h4>Variablen</h4>
<p>Eine Variable (x) steht für eine unbekannte Zahl. x + 7 = 15 → x = 15 − 7 = <b>8</b>. Mit der <b>Umkehrrechnung</b> lösen und mit der Probe prüfen.</p>`,

"mathe.teilbar": `
<h4>Teilbarkeitsregeln</h4>
<table><tr><th>durch</th><th>Regel</th><th>Beispiel</th></tr>
<tr><td>2</td><td>letzte Ziffer gerade</td><td>3 57<b>4</b></td></tr>
<tr><td>3</td><td>Ziffernsumme durch 3 teilbar</td><td>471: 4+7+1 = 12 ✔</td></tr>
<tr><td>4</td><td>die letzten zwei Ziffern durch 4 teilbar</td><td>5 3<b>16</b></td></tr>
<tr><td>5</td><td>letzte Ziffer 0 oder 5</td><td>2 34<b>5</b></td></tr>
<tr><td>9</td><td>Ziffernsumme durch 9 teilbar</td><td>729: 7+2+9 = 18 ✔</td></tr>
<tr><td>10</td><td>letzte Ziffer 0</td><td>4 81<b>0</b></td></tr></table>
<h4>Teiler und Vielfache</h4>
<p>Teiler von 12: {1, 2, 3, 4, 6, 12}. Vielfache von 4: 4, 8, 12, 16, …</p>
<div class="merk"><b>Primzahlen</b> haben genau zwei Teiler: 1 und sich selbst. 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 … Die 1 ist <b>keine</b> Primzahl.</div>`,

"mathe.dezimal": `
<h4>Dezimalzahlen</h4>
<p>Nach dem Komma kommen <b>Zehntel</b> (z), <b>Hundertstel</b> (h), <b>Tausendstel</b> (t): 3,47 = 3 Ganze, 4 Zehntel, 7 Hundertstel.</p>
<h4>Vergleichen</h4>
<p>Stelle für Stelle vergleichen: 0,5 > 0,45, weil 5 Zehntel > 4 Zehntel. Nullen am Ende ändern nichts: 0,5 = 0,50.</p>
<h4>Addieren und Subtrahieren</h4>
<pre class="calc">  12,50
+  3,75
-------
  16,25</pre>
<p><b>Komma unter Komma</b>, fehlende Stellen mit 0 auffüllen.</p>
<h4>Mal und durch 10, 100, 1 000</h4>
<p>· 10 → Komma 1 Stelle nach <b>rechts</b> (3,45 · 10 = 34,5). : 100 → Komma 2 Stellen nach <b>links</b> (3,45 : 100 = 0,0345).</p>
<h4>Multiplizieren mit einer natürlichen Zahl</h4>
<p>Ohne Komma rechnen, dann so viele Kommastellen setzen wie vorher: 2,4 · 3 → 24 · 3 = 72 → <b>7,2</b>.</p>`,

"mathe.brueche": `
<h4>Brüche</h4>
<p>{3/4}: <b>Nenner</b> 4 sagt, in wie viele gleiche Teile geteilt wird. <b>Zähler</b> 3 sagt, wie viele Teile man nimmt.</p>
<div class="bsp">{2/5} von 30: 30 : 5 = 6, 6 · 2 = <b>12</b></div>
<h4>Kürzen und Erweitern</h4>
<p>Zähler und Nenner durch dieselbe Zahl dividieren (kürzen) oder mit derselben Zahl multiplizieren (erweitern) – der Wert bleibt gleich: {6/8} = {3/4}.</p>
<h4>Brüche, Dezimalzahlen, Prozent</h4>
<table><tr><th>Bruch</th><th>Dezimalzahl</th><th>Prozent</th></tr>
<tr><td>{1/2}</td><td>0,5</td><td>50 %</td></tr><tr><td>{1/4}</td><td>0,25</td><td>25 %</td></tr>
<tr><td>{3/4}</td><td>0,75</td><td>75 %</td></tr><tr><td>{1/10}</td><td>0,1</td><td>10 %</td></tr>
<tr><td>{1/100}</td><td>0,01</td><td>1 %</td></tr></table>`,

"mathe.groessen": `
<h4>Umwandlungszahlen</h4>
<table><tr><th>Größe</th><th>Einheiten</th><th>Umwandlungszahl</th></tr>
<tr><td>Länge</td><td>km – m – dm – cm – mm</td><td>1 000, dann 10</td></tr>
<tr><td>Masse</td><td>t – kg – dag – g</td><td>1 000 · 100 · 10</td></tr>
<tr><td>Fläche</td><td>km² – ha – a – m² – dm² – cm² – mm²</td><td>100</td></tr>
<tr><td>Volumen</td><td>m³ – dm³ – cm³ – mm³</td><td>1 000</td></tr>
<tr><td>Hohlmaß</td><td>hl – l – dl – cl – ml</td><td>1 dm³ = 1 l</td></tr></table>
<div class="merk">In Österreich gibt es das <b>Dekagramm</b>: 1 dag = 10 g. „10 Deka Wurst“ = 100 g.</div>
<h4>Maßstab</h4>
<p>1 : 25 000 heißt: 1 cm auf der Karte = 25 000 cm = 250 m in Wirklichkeit.</p>
<h4>Sachaufgaben</h4>
<p>Gegeben – gesucht – Rechnung – Antwort. Bei mehreren Schritten: zuerst einen Plan machen!</p>`,

"mathe.geo": `
<h4>Linien</h4>
<p><b>Strecke</b> [AB]: Anfang und Ende. <b>Strahl</b>: Anfang, kein Ende. <b>Gerade</b>: kein Anfang, kein Ende. Zwei Geraden sind <b>parallel</b> (∥) oder <b>normal</b> (⊥) zueinander.</p>
<h4>Winkel</h4>
<table><tr><th>Art</th><th>Größe</th></tr>
<tr><td>spitz</td><td>kleiner als 90°</td></tr><tr><td>recht</td><td>genau 90°</td></tr>
<tr><td>stumpf</td><td>zwischen 90° und 180°</td></tr><tr><td>gestreckt</td><td>genau 180°</td></tr>
<tr><td>erhaben</td><td>zwischen 180° und 360°</td></tr><tr><td>voll</td><td>360°</td></tr></table>
<div class="fig" data-g="winkel">Spitzer, rechter, stumpfer und gestreckter Winkel.</div>
<h4>Rechteck und Quadrat</h4>
<p>Rechteck: u = 2 · a + 2 · b, A = a · b. Quadrat: u = 4 · a, A = a · a.</p>
<div class="fig" data-g="vierecke">Die wichtigsten Vierecke und woran man sie erkennt.</div>
<h4>Quader und Würfel</h4>
<p>Volumen: V = a · b · c. Oberfläche: O = 2 · (a·b + a·c + b·c). Würfel: V = a³, O = 6 · a².</p>
<div class="fig" data-g="koerper">Geometrische Körper im Überblick.</div>
<h4>Koordinatensystem</h4>
<p>P(3|5): zuerst 3 nach rechts (x-Achse), dann 5 nach oben (y-Achse).</p>
<div class="fig" data-g="koordinaten">Punkte im Koordinatensystem: zuerst x, dann y.</div>`,

"deutsch.lesen": `
<h4>Lesestrategien</h4>
<ol><li><b>Vor dem Lesen</b>: Überschrift und Bilder – was erwarte ich?</li>
<li><b>Beim Lesen</b>: Schlüsselwörter markieren, unbekannte Wörter klären, Absätze mit Stichworten versehen.</li>
<li><b>Nach dem Lesen</b>: in eigenen Worten zusammenfassen, Fragen beantworten.</li></ol>
<h4>Textsorten</h4>
<table><tr><th>Textsorte</th><th>Merkmale</th></tr>
<tr><td>Märchen</td><td>„Es war einmal“, Zauberwesen, Gut siegt über Böse</td></tr>
<tr><td>Sage</td><td>echter Ort, oft wahrer Kern (Basilisk, Donauweibchen)</td></tr>
<tr><td>Fabel</td><td>Tiere mit menschlichen Eigenschaften, Lehre am Ende</td></tr>
<tr><td>Gedicht</td><td>Verse, Strophen, oft Reime (Paarreim aabb, Kreuzreim abab)</td></tr>
<tr><td>Sachtext</td><td>informiert, Fakten, Fachwörter</td></tr></table>`,

"deutsch.schreiben": `
<h4>Erzählen</h4>
<p><b>Einleitung</b> (wer, wo, wann) – <b>Hauptteil</b> mit Spannungsbogen bis zum <b>Höhepunkt</b> – <b>Schluss</b>. Zeitform: <b>Präteritum</b>. Wörtliche Rede, Gefühle und treffende Verben machen sie lebendig.</p>
<h4>Beschreiben</h4>
<p>Sachlich, genau, im <b>Präsens</b>. Personenbeschreibung: vom Gesamteindruck zu Einzelheiten (Gesicht, Haare, Kleidung, Besonderheiten). Vorgangsbeschreibung (Rezept, Anleitung): Schritt für Schritt in der richtigen Reihenfolge.</p>
<h4>Berichten</h4>
<p>Kurz, sachlich, ohne Gefühle. Beantwortet die W-Fragen: Wer? Was? Wann? Wo? Wie? Warum? Welche Folgen?</p>
<h4>Briefe und E-Mails</h4>
<p>Formell: „Sehr geehrte Frau …,“ – höfliche Anrede <b>Sie</b> – „Mit freundlichen Grüßen“. Persönlich: „Liebe Oma,“ – „Viele Grüße“.</p>
<div class="tipp">Überarbeiten: laut vorlesen! Was holpert, wird umgeschrieben.</div>`,

"deutsch.rechtschreibung": `
<h4>s, ss oder ß?</h4>
<p>Nach <b>kurzem</b> Selbstlaut: <b>ss</b> (Fluss, essen, Schloss). Nach <b>langem</b> Selbstlaut oder Zwielaut (au, ei, eu): <b>ß</b> (Straße, Fuß, heißen, draußen). Hört man beim Verlängern ein weiches, summendes s: <b>s</b> (Gras – Gräser).</p>
<h4>das oder dass?</h4>
<p>Passt <b>dieses</b> oder <b>welches</b>? → <b>das</b>. Sonst → <b>dass</b> (Bindewort, meist nach Komma: Ich hoffe, dass …).</p>
<h4>Nominalisierung</h4>
<p>Verben und Adjektive werden zu Nomen und <b>groß</b> geschrieben nach Signalwörtern: <b>beim</b> Lesen, <b>das</b> Schwimmen, <b>zum</b> Lachen, <b>alles</b> Gute, <b>etwas</b> Neues, <b>nichts</b> Schönes.</p>
<h4>Komma</h4>
<ul><li>bei <b>Aufzählungen</b> (aber nicht vor „und“, „oder“)</li>
<li>vor <b>Nebensätzen</b> mit weil, dass, wenn, obwohl, als, damit</li>
<li>um <b>Relativsätze</b>: Der Hund, der bellt, ist meiner.</li>
<li>bei der <b>Anrede</b>: Tom, komm her!</li></ul>`,

"deutsch.grammatik": `
<h4>Wortarten</h4>
<p><b>Veränderbar</b>: Nomen, Artikel, Pronomen, Adjektiv, Verb, Numerale. <b>Unveränderbar</b>: Adverb (gestern, dort), Präposition (auf, wegen), Konjunktion (und, weil), Interjektion (au!).</p>
<h4>Die sechs Zeitformen</h4>
<table><tr><th>Zeitform</th><th>Beispiel</th></tr>
<tr><td>Präsens (Gegenwart)</td><td>ich gehe</td></tr>
<tr><td>Präteritum (Mitvergangenheit)</td><td>ich ging</td></tr>
<tr><td>Perfekt (Vergangenheit)</td><td>ich bin gegangen</td></tr>
<tr><td>Plusquamperfekt (Vorvergangenheit)</td><td>ich war gegangen</td></tr>
<tr><td>Futur I (Zukunft)</td><td>ich werde gehen</td></tr>
<tr><td>Futur II (vollendete Zukunft)</td><td>ich werde gegangen sein</td></tr></table>
<p><b>Stammformen</b>: gehen – ging – gegangen; schreiben – schrieb – geschrieben.</p>
<h4>Satzglieder</h4>
<p>Mit der <b>Umstellprobe</b> finden. Subjekt (Wer/Was?), Prädikat (Was tut?), Dativobjekt (Wem?), Akkusativobjekt (Wen/Was?), Adverbiale (Wann? Wo? Wie? Warum?).</p>
<h4>Satzarten</h4>
<p>Aussagesatz (.), Fragesatz (?), Aufforderungssatz (! oder .), Ausrufesatz (!).</p>
<div class="merk">Steigerung: Grundstufe – Komparativ – Superlativ: gut – besser – am besten.</div>`,

"englisch.hoeren": `
<h4>Wichtige Sätze</h4>
<table><tr><th>Englisch</th><th>Deutsch</th></tr>
<tr><td>Hi, I'm … I'm eleven years old.</td><td>Hallo, ich bin … Ich bin elf.</td></tr>
<tr><td>Where are you from? – I'm from Austria.</td><td>Woher kommst du? – Aus Österreich.</td></tr>
<tr><td>What's your favourite subject?</td><td>Was ist dein Lieblingsfach?</td></tr>
<tr><td>Can you help me, please?</td><td>Kannst du mir bitte helfen?</td></tr>
<tr><td>How much is it?</td><td>Wie viel kostet das?</td></tr>
<tr><td>Excuse me, where is the station?</td><td>Entschuldigung, wo ist der Bahnhof?</td></tr></table>
<h4>Uhrzeit</h4>
<p>It's half past two (2:30) · quarter past two (2:15) · quarter to three (2:45) · ten to three (2:50).</p>`,

"englisch.grammatik-e": `
<h4>to be · have got · can</h4>
<p>I <b>am</b> – you <b>are</b> – he/she/it <b>is</b> – we/you/they <b>are</b>. I <b>have got</b> – he <b>has got</b>. I <b>can</b> swim (für alle gleich).</p>
<h4>Present simple</h4>
<p>Für Gewohnheiten (every day, always, often). He, she, it – <b>das s muss mit!</b>: she play<b>s</b>, he go<b>es</b>.</p>
<p>Frage: <b>Do</b> you …? / <b>Does</b> he …? Verneinung: I <b>don't</b> … / she <b>doesn't</b> + Grundform.</p>
<h4>Present progressive</h4>
<p>Für das, was <b>gerade jetzt</b> passiert: I <b>am reading</b>. Look! It <b>is raining</b>.</p>
<h4>Plural und Artikel</h4>
<p>book – books, box – box<b>es</b>, baby – bab<b>ies</b>. Unregelmäßig: child – children, man – men, mouse – mice, foot – feet. <b>a</b> dog, <b>an</b> apple.</p>
<h4>Fragewörter</h4>
<p>What? (was) · Where? (wo) · When? (wann) · Who? (wer) · Why? (warum) · How? (wie) · How many? (wie viele)</p>`,

"englisch.wortschatz": `
<h4>Themen der 1. Klasse</h4>
<p><b>Family</b>: mother, father, sister, brother, grandparents, aunt, uncle, cousin.</p>
<p><b>School</b>: subject, maths, timetable, homework, break, classroom, rubber, ruler.</p>
<p><b>Home</b>: kitchen, living room, bedroom, bathroom, garden, stairs.</p>
<p><b>Food</b>: breakfast, lunch, dinner, vegetables, fruit, bread, cheese.</p>
<p><b>Free time</b>: play football, ride a bike, read, watch TV, go swimming.</p>
<div class="merk">Wochentage, Monate und Sprachen schreibt man <b>groß</b>: Monday, March, English.</div>`,

"geografie.erde": `
<h4>Kontinente und Ozeane</h4>
<p><b>7 Kontinente</b>: Asien (größter), Afrika, Nordamerika, Südamerika, Antarktika, Europa, Australien/Ozeanien.</p>
<p><b>Ozeane</b>: Pazifik (größter), Atlantik, Indischer Ozean, dazu Arktischer und Südlicher Ozean. Etwa <b>70 %</b> der Erde sind mit Wasser bedeckt.</p>
<h4>Das Gradnetz</h4>
<p>Der <b>Äquator</b> teilt die Erde in Nord- und Südhalbkugel. <b>Breitenkreise</b> verlaufen parallel zum Äquator, <b>Längenkreise</b> (Meridiane) von Pol zu Pol. Der <b>Nullmeridian</b> geht durch Greenwich (London).</p>
<div class="fig" data-g="gradnetz">Breiten- und Längenkreise bilden das Gradnetz der Erde.</div>
<h4>Tag, Nacht und Jahreszeiten</h4>
<p>Die Erde dreht sich in <b>24 Stunden</b> einmal um sich selbst (Tag und Nacht) und braucht ein <b>Jahr</b> für eine Runde um die Sonne. Weil die Erdachse <b>schräg</b> steht, gibt es Jahreszeiten.</p>
<div class="fig" data-g="jahreszeiten">Die Erde kreist in einem Jahr um die Sonne. Weil die Achse schräg steht, bekommt mal die Nord-, mal die Südhalbkugel mehr Sonne.</div>`,

"geografie.karten": `
<h4>Karten lesen</h4>
<ul><li><b>Legende</b>: erklärt Zeichen und Farben.</li>
<li><b>Maßstab</b>: 1 : 100 000 → 1 cm = 1 km.</li>
<li><b>Nordpfeil</b>: Norden ist meist oben.</li></ul>
<div class="fig" data-g="massstab">Mit der Maßstabsleiste kann man Entfernungen auf der Karte messen.</div>
<div class="fig" data-g="kompass">Die Himmelsrichtungen.</div>
<h4>Kartenarten</h4>
<p><b>Physische Karte</b>: Landschaft – Grün = Tiefland, Gelb/Braun = Bergland, Weiß = Gletscher, Blau = Wasser. <b>Politische Karte</b>: Staaten, Grenzen, Hauptstädte. <b>Thematische Karte</b>: ein Thema, z. B. Klima oder Bevölkerung.</p>
<h4>Digital orientieren</h4>
<p>GPS (Global Positioning System, ein weltweites Ortungssystem) bestimmt mit Satelliten deinen Standort. Digitale Karten zeigen Wege, aber: Akku leer? Dann helfen Karte und Kompass.</p>`,

"geografie.zonen": `
<h4>Klimazonen</h4>
<table><tr><th>Zone</th><th>Klima</th><th>Landschaft</th></tr>
<tr><td>Tropen</td><td>heiß, feucht</td><td>Regenwald, Savanne</td></tr>
<tr><td>Subtropen</td><td>heiß, trocken</td><td>Wüste (Sahara)</td></tr>
<tr><td>Gemäßigte Zone</td><td>vier Jahreszeiten</td><td>Laub- und Mischwald – hier liegt Österreich</td></tr>
<tr><td>Kalte Zone</td><td>lange, kalte Winter</td><td>Nadelwald (Taiga), Tundra</td></tr>
<tr><td>Polarzone</td><td>eisig</td><td>Eiswüste</td></tr></table>
<div class="fig" data-g="klimazonen">Vom Äquator zu den Polen wird es kälter – so entstehen die Klimazonen.</div>
<h4>Anpassung</h4>
<p>Das <b>Kamel</b> speichert Fett im Höcker und kommt lange ohne Wasser aus. Die <b>Inuit</b> lebten traditionell von Jagd und Fischfang. Im <b>Regenwald</b> wachsen Pflanzen in Stockwerken dem Licht entgegen.</p>
<div class="merk"><b>Wetter</b> = wie es jetzt ist. <b>Klima</b> = der Durchschnitt über mindestens 30 Jahre.</div>`,

"geografie.versorgung": `
<h4>Grundbedürfnisse</h4>
<p>Nahrung, Wasser, Kleidung, Wohnen, Sicherheit, Gesundheit, Bildung. <b>Wünsche</b> (Handy, Urlaub) sind keine Grundbedürfnisse.</p>
<h4>Landwirtschaft in Österreich</h4>
<p><b>Ackerbau</b> im Flach- und Hügelland (Weizen, Mais, Kartoffeln, Zuckerrüben – z. B. im Weinviertel, Marchfeld). <b>Viehwirtschaft</b> und Almwirtschaft in den Bergen. <b>Wein</b> in Niederösterreich, Burgenland, Steiermark und Wien.</p>
<h4>Bewusst einkaufen</h4>
<p><b>Regional</b> (aus der Nähe) und <b>saisonal</b> (zur passenden Jahreszeit) spart lange Transportwege. <b>Bio</b>: ohne chemisch-synthetische Spritzmittel. <b>Fairtrade</b>: faire Bezahlung für Bauern in ärmeren Ländern.</p>
<h4>Wirtschaftssektoren</h4>
<p>Urproduktion (Landwirtschaft, Bergbau) – Industrie und Gewerbe (Waren herstellen) – Dienstleistungen (Handel, Schule, Spital, Tourismus).</p>
<div class="fig" data-g="sektoren">Die drei Wirtschaftssektoren – die meisten Menschen arbeiten im Dienstleistungsbereich.</div>`,

"biologie.wirbeltiere": `
<h4>Die fünf Wirbeltierklassen</h4>
<table><tr><th>Klasse</th><th>Haut</th><th>Atmung</th><th>Fortpflanzung</th><th>Temperatur</th></tr>
<tr><td>Säugetiere</td><td>Fell/Haare</td><td>Lunge</td><td>lebende Junge, Milch</td><td>gleichwarm</td></tr>
<tr><td>Vögel</td><td>Federn</td><td>Lunge</td><td>Eier mit Kalkschale</td><td>gleichwarm</td></tr>
<tr><td>Reptilien</td><td>Hornschuppen</td><td>Lunge</td><td>Eier an Land</td><td>wechselwarm</td></tr>
<tr><td>Amphibien</td><td>feucht, nackt</td><td>Kiemen → Lunge + Haut</td><td>Laich im Wasser</td><td>wechselwarm</td></tr>
<tr><td>Fische</td><td>Schuppen</td><td>Kiemen</td><td>Laich</td><td>wechselwarm</td></tr></table>
<div class="merk">Wal, Delfin und Fledermaus sind <b>Säugetiere</b>! Der Pinguin ist ein <b>Vogel</b>.</div>
<div class="fig" data-g="wirbeltiere">Woran man die fünf Wirbeltierklassen unterscheidet.</div>
<h4>Haus- und Nutztiere</h4>
<p>Der Hund stammt vom <b>Wolf</b> ab. Nutztiere liefern Nahrung und Rohstoffe: Rind (Milch, Fleisch, Leder), Schaf (Wolle), Huhn (Eier).</p>`,

"biologie.pflanzen": `
<h4>Aufbau einer Blütenpflanze</h4>
<p><b>Wurzel</b> (Halt, Wasser und Mineralstoffe), <b>Sprossachse/Stängel</b> (Transport), <b>Blätter</b> (Fotosynthese), <b>Blüte</b> (Fortpflanzung).</p>
<div class="fig" data-g="pflanze">Die Teile einer Blütenpflanze.</div>
<h4>Die Blüte</h4>
<p>Kelchblätter, Kronblätter, <b>Staubblätter</b> (männlich, Pollen), <b>Stempel</b> (weiblich: Narbe, Griffel, Fruchtknoten). <b>Bestäubung</b>: Pollen gelangt auf die Narbe (durch Insekten oder Wind). Danach entsteht aus dem Fruchtknoten die <b>Frucht</b> mit Samen.</p>
<div class="fig" data-g="bluete">Eine Blüte im Längsschnitt.</div>
<h4>Fotosynthese</h4>
<div class="wgl"><span>Wasser + Kohlenstoffdioxid</span><span class="pf"><small>Licht, Blattgrün (Chlorophyll)</small><i>⟶</i></span><span>Traubenzucker + Sauerstoff</span></div>
<div class="merk">Ohne Pflanzen und Algen gäbe es keinen Sauerstoff zum Atmen!</div>
<div class="fig" data-g="fotosynthese">Mit Sonnenlicht stellt das Blatt Traubenzucker her und gibt Sauerstoff ab.</div>`,

"biologie.mensch": `
<h4>Bewegungsapparat</h4>
<p>Etwa <b>206 Knochen</b>. Gelenke machen beweglich, <b>Muskeln</b> ziehen über <b>Sehnen</b> an den Knochen. Muskeln arbeiten als Gegenspieler (Beuger und Strecker).</p>
<h4>Verdauung</h4>
<p>Mund → Speiseröhre → Magen → <b>Dünndarm</b> (Nährstoffe ins Blut) → Dickdarm (Wasser wird entzogen).</p>
<div class="fig" data-g="verdauung">Der Weg der Nahrung durch den Körper.</div>
<h4>Nährstoffe</h4>
<p><b>Kohlenhydrate</b> und <b>Fette</b> liefern Energie, <b>Eiweiß</b> baut Muskeln auf, <b>Vitamine</b> und <b>Mineralstoffe</b> halten gesund. Dazu viel <b>Wasser</b>.</p>
<div class="fig" data-g="pyramide">Die Ernährungspyramide: unten viel, oben wenig.</div>
<h4>Herz und Kreislauf</h4>
<p>Das Herz pumpt Blut mit Sauerstoff und Nährstoffen durch den Körper. Die <b>Nieren</b> reinigen das Blut.</p>
<div class="fig" data-g="kreislauf">Das Herz pumpt das Blut durch Lungen- und Körperkreislauf.</div>
<h4>Pubertät</h4>
<p>Hormone verändern Körper und Gefühle. Das passiert bei jedem zu einer anderen Zeit – völlig normal.</p>`,

"biologie.lebensraum": `
<h4>Stockwerke des Waldes</h4>
<p>Von unten nach oben: <b>Moosschicht</b> – <b>Krautschicht</b> – <b>Strauchschicht</b> – <b>Baumschicht</b>. Dazu der Waldboden mit Pilzen, Würmern und Bakterien, die Laub zu Humus zersetzen.</p>
<div class="fig" data-g="wald">Der Wald ist in Stockwerke gegliedert.</div>
<h4>Nahrungskette</h4>
<div class="wgl kette"><span>Pflanze</span><i>→</i><span>Raupe</span><i>→</i><span>Meise</span><i>→</i><span>Habicht</span></div>
<p><b>Erzeuger</b> (Pflanzen) – <b>Verbraucher</b> (Tiere) – <b>Zersetzer</b> (Pilze, Bakterien).</p>
<div class="fig" data-g="nahrungskette">Eine Nahrungskette im Wald.</div>
<h4>Schützen</h4>
<p>Wege nicht verlassen, keinen Müll liegen lassen, Pflanzen in Schutzgebieten nicht pflücken. Der Wienerwald ist ein <b>Biosphärenpark</b>.</p>`,

"digital.geraete": `
<h4>Hardware und Software</h4>
<p><b>Hardware</b> kann man anfassen: Bildschirm, Tastatur, Prozessor, Speicher. <b>Software</b> sind Programme: Betriebssystem (Windows, macOS, iOS, Android) und Apps.</p>
<p><b>Eingabe</b>: Tastatur, Maus, Mikrofon, Kamera. <b>Ausgabe</b>: Bildschirm, Drucker, Lautsprecher.</p>
<h4>Dateien und Ordner</h4>
<p>Dateiendungen: .docx (Text), .jpg/.png (Bild), .mp3 (Musik), .pdf (Dokument). Speichergrößen: 1 KB (Kilobyte) &lt; 1 MB (Megabyte) < 1 GB (Gigabyte) < 1 TB (Terabyte).</p>
<h4>Tastenkürzel</h4>
<p>Strg + C kopieren · Strg + X ausschneiden · Strg + V einfügen · Strg + Z rückgängig · Strg + S speichern.</p>`,

"digital.sicherheit": `
<h4>Sichere Passwörter</h4>
<p>Lang (mindestens 12 Zeichen), mit Groß- und Kleinbuchstaben, Zahlen und Sonderzeichen. Für jeden Dienst ein eigenes. <b>Niemandem verraten!</b></p>
<div class="tipp">Merksatz-Trick: „Mein Hund Bello frisst 2 Knochen am Tag und schläft bis 7 Uhr!“ → MHBf2KaTusb7U!</div>
<h4>Gefahren erkennen</h4>
<ul><li><b>Phishing</b>: falsche Nachrichten, die Passwörter oder Daten wollen – nicht klicken.</li>
<li><b>Fake News</b>: Quelle prüfen, bei mehreren seriösen Seiten nachsehen.</li>
<li><b>Cybermobbing</b>: Screenshots machen, blockieren, melden, einem Erwachsenen sagen.</li></ul>
<h4>Daten und Bildrechte</h4>
<p>Persönliche Daten (Adresse, Telefonnummer, Fotos) sparsam teilen. Fotos von anderen nur mit deren <b>Erlaubnis</b> posten. Hilfe gibt es bei <b>Rat auf Draht</b> (Telefon 147).</p>`,

"digital.algorithmen": `
<h4>Algorithmen</h4>
<p>Ein Algorithmus ist eine <b>eindeutige Schritt-für-Schritt-Anleitung</b> – wie ein Kochrezept. Computer brauchen ganz genaue Befehle.</p>
<h4>Bausteine</h4>
<ul><li><b>Sequenz</b>: Befehle nacheinander.</li>
<li><b>Schleife</b>: „wiederhole 4-mal …“</li>
<li><b>Bedingung</b>: „wenn … dann … sonst …“</li></ul>
<pre class="calc">wiederhole 4-mal:
  gehe 10 Schritte
  drehe dich 90° nach rechts
→ ein Quadrat</pre>
<h4>Binär</h4>
<p>Computer rechnen mit <b>0 und 1</b> (Bit). 8 Bit = 1 Byte.</p>
<h4>Künstliche Intelligenz (KI)</h4>
<p>KI lernt aus vielen Daten. Sie kann helfen, macht aber Fehler – Antworten immer <b>überprüfen</b>.</p>`,

"kreativ.musik": `
<h4>Noten und Rhythmus</h4>
<p>Ganze Note = 2 Halbe = 4 Viertel = 8 Achtel. Die Taktangabe {3/4} heißt: 3 Viertelschläge pro Takt (Walzer); {4/4}: 4 Viertel (Marsch, Pop).</p>
<h4>Dynamik</h4>
<p>pp (sehr leise) – p (leise) – mf (mittellaut) – f (laut) – ff (sehr laut).</p>
<h4>Das Orchester</h4>
<p><b>Streicher</b> (Geige, Bratsche, Cello, Kontrabass), <b>Holzbläser</b> (Flöte, Oboe, Klarinette, Fagott), <b>Blechbläser</b> (Trompete, Horn, Posaune, Tuba), <b>Schlagwerk</b> (Pauke, Trommel).</p>
<h4>Musik aus Österreich</h4>
<p>Haydn, <b>Mozart</b> (Salzburg), Schubert, Johann Strauss (Sohn), Beethoven lebte in Wien. Die <b>Wiener Philharmoniker</b> spielen jedes Jahr das Neujahrskonzert.</p>`,

"kreativ.kunst": `
<h4>Farbenlehre</h4>
<p><b>Grundfarben</b>: Rot, Gelb, Blau. <b>Mischfarben</b>: Orange, Grün, Violett. <b>Komplementärfarben</b> stehen sich im Farbkreis gegenüber und verstärken sich: Rot–Grün, Gelb–Violett, Blau–Orange.</p>
<div class="fig" data-g="farbkreis" data-a='{"k":1}'>Farbkreis mit zwölf Farben: Grundfarben (1), Mischfarben (2) und Zwischentöne.</div>
<p><b>Warme</b> Farben (Rot, Orange, Gelb) wirken nah und lebendig, <b>kalte</b> (Blau, Grün) ruhig und fern.</p>
<div class="fig" data-g="warm-kalt" data-a='{"t":1}'>Warme und kalte Farben wirken ganz unterschiedlich.</div>
<h4>Bildgattungen</h4>
<p><b>Porträt</b> (ein Mensch; malt man sich selbst: <b>Selbstporträt</b>), <b>Landschaft</b>, <b>Stillleben</b> (unbewegte Dinge) und <b>Abstraktion</b> (nur Formen und Farben, nichts Gegenständliches).</p>
<div class="fig" data-g="bildgattungen" data-a='{"a":1}'>Die wichtigsten Bildgattungen – eigene Beispielbilder.</div>
<h4>Österreichische Kunst</h4>
<p><b>Gustav Klimt</b> („Der Kuss“, viel Gold), <b>Egon Schiele</b> (ausdrucksstarke Figuren), <b>Friedensreich Hundertwasser</b> (bunte Häuser ohne gerade Linien).</p>
<div class="fig" data-g="kunststile" data-a='{"s":["jugendstil","expressionismus"]}'>Typische Merkmale – eigene Beispielbilder, keine echten Werke.</div>
<div class="fig" data-g="hundertwasser">So könnte ein Haus im Stil von Hundertwasser aussehen.</div>`,

"kreativ.technik": `
<h4>Sicher werken</h4>
<p>Schutzbrille, lange Haare zusammenbinden, Werkzeug richtig halten, Arbeitsplatz aufräumen.</p>
<h4>Werkzeuge</h4>
<p><b>Säge</b> (trennen), <b>Feile</b> und Schleifpapier (glätten), <b>Bohrer</b> (Löcher), <b>Hammer</b> (Nägel), Schraubendreher.</p>
<h4>Materialien</h4>
<p>Papier und Karton aus <b>Holz</b>, Glas aus <b>Sand</b>, Kunststoff aus <b>Erdöl</b>, Baumwolle aus einer <b>Pflanze</b>, Wolle vom <b>Schaf</b>.</p>
<h4>Konstruieren</h4>
<p><b>Dreiecke</b> sind besonders stabil – deshalb sieht man sie bei Brücken und Kränen. <b>Nachhaltig</b> gestalten heißt: haltbar, reparierbar, recycelbar.</p>`,

"kreativ.sport": `
<h4>Training</h4>
<p><b>Aufwärmen</b> (5–10 min lockeres Laufen, Mobilisieren) → Hauptteil → <b>Cool-down</b> (auslaufen, dehnen).</p>
<p>Empfohlen sind mindestens <b>60 Minuten Bewegung täglich</b>.</p>
<h4>Fair Play</h4>
<p>Regeln einhalten, Gegner respektieren, Entscheidungen der Schiedsrichter akzeptieren, nach dem Spiel die Hand geben.</p>
<h4>Gesund essen</h4>
<p>Ernährungspyramide: unten viel Wasser, Gemüse, Obst und Vollkorn – oben nur wenig Süßes und Fettes. <b>5 Portionen</b> Obst und Gemüse am Tag (eine Portion = eine Handvoll).</p>`
});

window.LERN_UEB = Object.assign(window.LERN_UEB || {}, {
"mathe.zahlen": `
<li>Schreib mit Ziffern: vier Millionen dreißigtausendsieben || 4 030 007</li>
<li>Runde 3 748 512 auf Tausender ;; auf Millionen || 3 749 000 ;; 4 000 000</li>
<li>Römisch → arabisch: XLIV ;; MCMXC || 44 ;; 1990</li>
<li>Ordne der Größe nach: 1 010 100; 1 001 010; 1 100 001 || 1 001 010 &lt; 1 010 100 &lt; 1 100 001</li>
<li class="plus">Wie viele Tausender sind eine Milliarde? || 1 000 000 (eine Million Tausender)</li>`,
"mathe.rechnen": `
<li>48 − 6 · 7 ;; (48 − 6) · 7 || 6 ;; 294</li>
<li>Schriftlich: 476 · 38 ;; 7 056 : 24 || 18 088 ;; 294</li>
<li>Berechne: 2⁵ ;; 10⁴ || 32 ;; 10 000</li>
<li>Löse: x + 37 = 100 ;; 9 · x = 72 || x = 63 ;; x = 8</li>
<li class="plus">Setze Klammern, damit es stimmt: 3 + 5 · 4 − 2 = 30 || (3 + 5) · 4 − 2 = 30</li>`,
"mathe.teilbar": `
<li>Durch 3 teilbar? 471 ;; 1 001 || ja (12) ;; nein (2)</li>
<li>Alle Teiler von 36 || 1, 2, 3, 4, 6, 9, 12, 18, 36</li>
<li>Die ersten fünf Vielfachen von 7 || 7, 14, 21, 28, 35</li>
<li>Alle Primzahlen zwischen 20 und 40 || 23, 29, 31, 37</li>
<li class="plus">Ergänze die fehlende Ziffer, damit 5_8 durch 9 teilbar ist. || 5 (5 + 5 + 8 = 18)</li>`,
"mathe.dezimal": `
<li>12,5 + 3,75 ;; 10 − 4,36 || 16,25 ;; 5,64</li>
<li>3,45 · 100 ;; 27 : 1 000 || 345 ;; 0,027</li>
<li>2,4 · 3 ;; 0,15 · 6 || 7,2 ;; 0,9</li>
<li>Runde 4,768 auf Zehntel ;; auf Hundertstel || 4,8 ;; 4,77</li>
<li class="plus">Ordne: 0,7; 0,07; 0,707; 0,77 || 0,07 &lt; 0,7 &lt; 0,707 &lt; 0,77</li>`,
"mathe.brueche": `
<li>{3/4} von 80 ;; {2/5} von 35 || 60 ;; 14</li>
<li>Kürze: {12/16} ;; {15/25} || {3/4} ;; {3/5}</li>
<li>Als Dezimalzahl: {1/4} ;; {3/10} || 0,25 ;; 0,3</li>
<li>Wie viel Prozent sind {1/2} ;; {1/5}? || 50 % ;; 20 %</li>
<li class="plus">Von 24 Kindern fahren {3/8} mit dem Rad. Wie viele fahren nicht mit dem Rad? || 9 fahren Rad, 15 nicht</li>`,
"mathe.groessen": `
<li>3,2 km = ? m ;; 450 cm = ? m || 3 200 m ;; 4,5 m</li>
<li>2 kg = ? dag ;; 15 dag = ? g || 200 dag ;; 150 g</li>
<li>5 m² = ? dm² ;; 3 dm³ = ? l || 500 dm² ;; 3 l</li>
<li>Von 7:45 bis 13:20 – wie lange? || 5 h 35 min</li>
<li class="plus">Maßstab 1 : 50 000. Ein Weg ist 7 cm lang. Wie viele km sind es wirklich? || 3,5 km</li>`,
"mathe.geo": `
<li>Welche Winkelart? 45° ;; 135° ;; 270° || spitz ;; stumpf ;; erhaben</li>
<li>Rechteck 12 cm × 7 cm: Umfang ;; Fläche || 38 cm ;; 84 cm²</li>
<li>Quader 5 cm × 4 cm × 3 cm: Volumen ;; Oberfläche || 60 cm³ ;; 94 cm²</li>
<li>Würfel a = 4 cm: Volumen ;; Oberfläche || 64 cm³ ;; 96 cm²</li>
<li>Zeichne A(1|2), B(6|2), C(6|5), D(1|5). Welche Figur? || ein Rechteck (5 × 3)</li>
<li class="plus">Ein Würfel hat 150 cm² Oberfläche. Wie lang ist eine Kante? || 150 : 6 = 25 cm² → a = 5 cm</li>`,
"deutsch.lesen": `
<li>Nenne drei Merkmale einer Sage. || echter Ort, wahrer Kern, oft übernatürliche Wesen</li>
<li>Was ist ein Kreuzreim? || abab – die 1. und 3. sowie die 2. und 4. Zeile reimen sich</li>
<li>Lies einen Zeitungsartikel und beantworte die W-Fragen. || Wer? Was? Wann? Wo? Wie? Warum?</li>
<li class="plus">Schreib die Lehre einer Fabel deiner Wahl in einem Satz. || zum Beispiel: Hochmut kommt vor dem Fall.</li>`,
"deutsch.schreiben": `
<li>In welcher Zeitform schreibt man eine Erzählung ;; eine Beschreibung? || Präteritum ;; Präsens</li>
<li>Was gehört nicht in einen Bericht? || Gefühle, Spannung, wörtliche Rede</li>
<li>Wie beginnt ;; endet ein formeller Brief? || Sehr geehrte/r … ;; Mit freundlichen Grüßen</li>
<li>Beschreibe in 5 Sätzen den Weg von deiner Wohnung zur nächsten Haltestelle. || Präsens, genaue Richtungsangaben (links, rechts, geradeaus), Orientierungspunkte</li>
<li class="plus">Schreib einen spannenden Höhepunkt mit wörtlicher Rede (3–4 Sätze). || zum Beispiel: Plötzlich ging das Licht aus. „Wer ist da?“, flüsterte ich …</li>`,
"deutsch.rechtschreibung": `
<li>s, ss, ß: Schlo_ ;; Gru_ ;; Mau_ || Schloss ;; Gruß ;; Maus</li>
<li>das/dass: Ich glaube, ___ ___ Spiel gleich beginnt. || dass; das</li>
<li>Groß oder klein? Beim (s)chwimmen ;; etwas (n)eues ;; wir (s)chwimmen || Schwimmen ;; Neues ;; schwimmen</li>
<li>Setze die Kommas: Ich kaufe Brot Milch und Käse weil wir Gäste haben. || Ich kaufe Brot, Milch und Käse, weil wir Gäste haben.</li>
<li class="plus">Finde den Fehler: „Ich hoffe das du morgen kommst, und mir hilfst.“ || Ich hoffe, dass du morgen kommst und mir hilfst.</li>`,
"deutsch.grammatik": `
<li>Wortart? obwohl ;; dort ;; wegen || Konjunktion ;; Adverb ;; Präposition</li>
<li>Bilde alle Zeitformen von „ich lese“. || ich las, ich habe gelesen, ich hatte gelesen, ich werde lesen, ich werde gelesen haben</li>
<li>Stammformen: bringen ;; nehmen || brachte, gebracht ;; nahm, genommen</li>
<li>Bestimme die Satzglieder: „Am Abend schenkt Oma dem Kind ein Buch.“ || Adverbiale der Zeit; Prädikat; Subjekt; Dativobjekt; Akkusativobjekt</li>
<li class="plus">Warum ist „Ich hatte gegessen, bevor ich ging.“ im Plusquamperfekt? || Es passierte vor einer anderen vergangenen Handlung.</li>`,
"englisch.hoeren": `
<li>Introduce yourself: name, age, home town. || Hi, I'm … I'm eleven. I'm from Vienna.</li>
<li>What time is it? 3:15 ;; 6:45 || quarter past three ;; quarter to seven</li>
<li>Frag auf Englisch nach dem Weg zum Bahnhof. || Excuse me, how do I get to the station, please?</li>
<li>Wie viel kostet das? – auf Englisch || How much is it?</li>
<li class="plus">Talk for one minute about your favourite hobby. || zum Beispiel: I like playing football. I play every Saturday with my friends …</li>`,
"englisch.grammatik-e": `
<li>Fill in: She ___ (play) tennis. ;; They ___ (go) to school. || plays ;; go</li>
<li>Make a question: He likes pizza. || Does he like pizza?</li>
<li>Make it negative: I have got a cat. || I haven't got a cat.</li>
<li>Plural: child ;; foot ;; city || children ;; feet ;; cities</li>
<li>Present progressive: Look! The dog ___ (run). || is running</li>
<li class="plus">Correct the mistake: „He don't like apples.“ || He doesn't like apples.</li>`,
"englisch.wortschatz": `
<li>English: Hausübung ;; Lieblingsfach ;; Pause || homework ;; favourite subject ;; break</li>
<li>Deutsch: aunt ;; cousin ;; grandparents || Tante ;; Cousin/Cousine ;; Großeltern</li>
<li>English: Frühstück ;; Mittagessen ;; Abendessen || breakfast ;; lunch ;; dinner</li>
<li>Nenne fünf Zimmer auf Englisch. || kitchen, living room, bedroom, bathroom, hall</li>
<li class="plus">Describe your bedroom in three sentences. || zum Beispiel: There is a bed. There are two shelves. My desk is next to the window.</li>`,
"geografie.erde": `
<li>Nenne alle 7 Kontinente. || Asien, Afrika, Nordamerika, Südamerika, Antarktika, Europa, Australien</li>
<li>Welcher Ozean ist der größte? || Pazifik</li>
<li>Was teilt der Äquator? || die Nord- und die Südhalbkugel</li>
<li>Warum ist es bei uns im Sommer warm? || Die Nordhalbkugel ist zur Sonne geneigt, die Strahlen treffen steiler auf.</li>
<li class="plus">Wenn in Wien Sommer ist – welche Jahreszeit ist in Australien? || Winter</li>`,
"geografie.karten": `
<li>Maßstab 1 : 100 000, 4 cm auf der Karte = ? km || 4 km</li>
<li>Was bedeutet Grün ;; Braun auf einer physischen Karte? || Tiefland ;; Gebirge</li>
<li>Was zeigt eine politische Karte? || Staaten, Grenzen, Hauptstädte</li>
<li>Suche Wien im Atlas über das Register. Welches Planquadrat? || hängt vom Atlas ab (z. B. „12 D3“)</li>
<li class="plus">Warum sind die Länder auf einer Weltkarte verzerrt? || Die runde Erde lässt sich nicht ohne Verzerrung flach darstellen.</li>`,
"geografie.zonen": `
<li>Ordne zu: Sahara ;; Amazonas ;; Sibirien || Wüste ;; Regenwald ;; Taiga/Tundra</li>
<li>Wie ist das Klima in den Tropen? || heiß und feucht</li>
<li>Nenne zwei Anpassungen des Kamels. || Fettspeicher im Höcker, breite Füße, verschließbare Nasenlöcher</li>
<li>Was ist der Unterschied zwischen Wetter und Klima? || Wetter = jetzt; Klima = Durchschnitt über viele Jahre</li>
<li class="plus">Warum ist die Abholzung des Regenwalds ein Problem für die ganze Erde? || Er speichert CO₂ (Kohlenstoffdioxid), ist Heimat vieler Arten und beeinflusst das Klima.</li>`,
"geografie.versorgung": `
<li>Grundbedürfnis oder Wunsch? Wasser ;; Spielkonsole ;; Wohnung || Grundbedürfnis ;; Wunsch ;; Grundbedürfnis</li>
<li>Was bedeutet regional ;; saisonal? || aus der Nähe ;; zur passenden Jahreszeit</li>
<li>Nenne drei Produkte der österreichischen Landwirtschaft. || zum Beispiel Milch, Weizen, Äpfel, Wein</li>
<li>Ordne zu: Bäckerin ;; Bergbauer ;; Lehrer || Gewerbe ;; Urproduktion ;; Dienstleistung</li>
<li class="plus">Plane 20 € Taschengeld für einen Monat: Sparen, Freizeit, Geschenk. || zum Beispiel 5 € sparen, 10 € Freizeit, 5 € Geschenk</li>`,
"biologie.wirbeltiere": `
<li>Ordne zu: Fledermaus ;; Kröte ;; Hai || Säugetier ;; Amphibie ;; Fisch</li>
<li>Nenne die fünf Wirbeltierklassen. || Säugetiere, Vögel, Reptilien, Amphibien, Fische</li>
<li>Was bedeutet wechselwarm? || Die Körpertemperatur passt sich der Umgebung an.</li>
<li>Von welchem Tier stammt der Hund ab? || vom Wolf</li>
<li class="plus">Warum ist der Wal kein Fisch? || Er atmet mit Lungen, säugt seine Jungen und ist gleichwarm.</li>`,
"biologie.pflanzen": `
<li>Nenne die vier Grundorgane einer Blütenpflanze. || Wurzel, Sprossachse, Blatt, Blüte</li>
<li>Was ist Bestäubung? || Pollen gelangt auf die Narbe.</li>
<li>Was braucht die Pflanze für die Fotosynthese? || Licht, Wasser, Kohlenstoffdioxid (und Chlorophyll)</li>
<li>Nenne zwei Frühblüher. || zum Beispiel Schneeglöckchen, Krokus, Tulpe</li>
<li class="plus">Warum blühen Frühblüher schon, bevor die Bäume Blätter haben? || Sie nutzen das Licht am Waldboden und die Nährstoffe aus ihrer Zwiebel.</li>`,
"biologie.mensch": `
<li>Nenne die Stationen der Verdauung. || Mund, Speiseröhre, Magen, Dünndarm, Dickdarm</li>
<li>Welche Nährstoffe liefern Energie? || Kohlenhydrate und Fette</li>
<li>Was verbindet Muskeln mit Knochen? || Sehnen</li>
<li>Welches Organ reinigt das Blut? || die Nieren</li>
<li class="plus">Warum braucht der Körper beim Sport mehr Sauerstoff? || Die Muskeln verbrauchen mehr Energie – dafür wird Sauerstoff benötigt.</li>`,
"biologie.lebensraum": `
<li>Nenne die Stockwerke des Waldes von unten. || Moos-, Kraut-, Strauch-, Baumschicht</li>
<li>Bilde eine Nahrungskette mit vier Gliedern. || zum Beispiel Gras → Heuschrecke → Frosch → Storch</li>
<li>Was machen Zersetzer? || Sie bauen Laub und tote Tiere zu Humus ab.</li>
<li class="plus">Was passiert, wenn in einer Nahrungskette ein Glied ausfällt? || Andere Arten haben zu wenig Nahrung oder vermehren sich zu stark.</li>`,
"digital.geraete": `
<li>Hardware oder Software? Drucker ;; Browser ;; Festplatte || Hardware ;; Software ;; Hardware</li>
<li>Eingabe oder Ausgabe? Mikrofon ;; Lautsprecher || Eingabe ;; Ausgabe</li>
<li>Was ist größer: 500 MB oder 1 GB? || 1 GB</li>
<li>Tastenkürzel für kopieren ;; einfügen ;; rückgängig || Strg + C ;; Strg + V ;; Strg + Z</li>
<li class="plus">Lege eine sinnvolle Ordnerstruktur für die Schule an. || zum Beispiel Schule → Mathe, Deutsch, Englisch … → jeweils Hausübungen, Mitschriften</li>`,
"digital.sicherheit": `
<li>Ist „Sommer2014“ ein sicheres Passwort? Warum? || Nein – zu kurz, leicht zu erraten.</li>
<li>Woran erkennt man Phishing? || dringende Aufforderung, Rechtschreibfehler, seltsamer Absender, Link zu einer falschen Seite</li>
<li>Was tust du bei Cybermobbing? || Screenshots, blockieren, melden, Erwachsenen sagen</li>
<li>Welche Nummer hat „Rat auf Draht“? || 147</li>
<li class="plus">Prüfe eine Nachricht auf Fake News: Welche drei Fragen stellst du? || Wer hat es geschrieben? Gibt es Quellen? Berichten seriöse Medien auch darüber?</li>`,
"digital.algorithmen": `
<li>Schreib einen Algorithmus fürs Zähneputzen (5 Schritte). || zum Beispiel: Zahnpasta auf die Bürste, außen putzen, innen putzen, Kauflächen, ausspülen</li>
<li>„Wiederhole 3-mal: gehe 10, drehe 120°.“ Welche Figur? || ein gleichseitiges Dreieck</li>
<li>Wie viele Bit sind 2 Byte? || 16</li>
<li>Was ist ein Bug? || ein Fehler im Programm</li>
<li class="plus">Schreib mit „wenn – dann – sonst“: Regenschirm mitnehmen. || Wenn es regnet, dann nimm den Schirm, sonst lass ihn zu Hause.</li>`,
"kreativ.musik": `
<li>Wie viele Achtelnoten passen in eine halbe Note? || 4</li>
<li>Was bedeutet pp ;; ff? || sehr leise ;; sehr laut</li>
<li>Ordne zu: Oboe ;; Posaune ;; Cello || Holzblas- ;; Blechblas- ;; Streichinstrument</li>
<li>Welcher Takt hat der Walzer? || {3/4}-Takt</li>
<li class="plus">Hör den „Radetzky-Marsch“ und klatsche mit. Welcher Takt? || gerader Takt ({2/4}) – Marsch</li>`,
"kreativ.kunst": `
<li>Komplementärfarbe zu Gelb ;; Rot? || Violett ;; Grün</li>
<li>Warme oder kalte Farben? Orange ;; Türkis || warm ;; kalt</li>
<li>Was ist ein Stillleben? || ein Bild von unbewegten Gegenständen</li>
<li>Wer malte „Der Kuss“? || Gustav Klimt</li>
<li class="plus">Male ein Bild nur mit zwei Komplementärfarben und Weiß. Was fällt dir auf? || Die Farben leuchten nebeneinander besonders stark.</li>`,
"kreativ.technik": `
<li>Welches Werkzeug zum Trennen ;; Glätten? || Säge ;; Feile/Schleifpapier</li>
<li>Aus welchem Rohstoff ist Papier ;; Glas ;; Plastik? || Holz ;; Sand ;; Erdöl</li>
<li>Warum sieht man bei Brücken viele Dreiecke? || Dreiecke sind besonders stabil.</li>
<li class="plus">Baue aus Papier eine Brücke über 20 cm, die ein Federpennal trägt. Was hilft? || Falten (Ziehharmonika), Röhren rollen, Dreiecke</li>`,
"kreativ.sport": `
<li>Warum wärmt man sich auf? || um Verletzungen zu vermeiden und den Körper vorzubereiten</li>
<li>Wie viele Spieler: Fußball ;; Volleyball ;; Basketball (am Feld)? || 11 ;; 6 ;; 5</li>
<li>Wie viele Portionen Obst und Gemüse am Tag? || 5</li>
<li>Miss deinen Ruhepuls (15 s zählen, · 4). || etwa 70 bis 100 Schläge pro Minute bei Kindern</li>
<li class="plus">Stell ein 20-Minuten-Training zusammen: Aufwärmen, Hauptteil, Cool-down. || zum Beispiel 5 min Laufen, 10 min Zirkel, 5 min Dehnen</li>`
});
