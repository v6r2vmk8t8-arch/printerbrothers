/* 6. Schulstufe – schwierigere Aufgaben (Profi-Stufe).
   1) Zusätzliche Übungen je Thema (werden an LERN_UEB angehängt, Format wie ueben.js)
   2) Zusätzliche, schwierigere Quiz-Generatoren für Mathematik (werden in die Pools gemischt) */
(function () {
  'use strict';
  var U = window.LERN_UEB = window.LERN_UEB || {};
  function add(key, html) { U[key] = (U[key] || '') + html; }

  /* ---------- Mathematik ---------- */
  add('mathe.teiler', `
<li class="plus">Bestimme ggT und kgV von 36 und 48. || 36 = 2 · 2 · 3 · 3, 48 = 2 · 2 · 2 · 2 · 3.<br>ggT = 2 · 2 · 3 = <b>12</b><br>kgV = 2 · 2 · 2 · 2 · 3 · 3 = <b>144</b></li>
<li class="plus">Zwei Buslinien fahren um 7:00 Uhr gleichzeitig ab: Linie A alle 12 Minuten, Linie B alle 18 Minuten. Wann fahren sie das nächste Mal gleichzeitig? || kgV(12, 18) = 36 → um <b>7:36 Uhr</b></li>
<li class="plus">Welche Ziffern passen in 7_32, damit die Zahl durch 3 <b>und</b> durch 4 teilbar ist? || Durch 4: Die letzten zwei Ziffern 32 sind durch 4 teilbar [[ok]]. Durch 3: 7 + _ + 3 + 2 = 12 + _ muss durch 3 teilbar sein.<br>Es passen <b>0, 3, 6, 9</b> → 7032, 7332, 7632, 7932</li>
<li class="plus">Eine Platte ist 84 cm lang und 60 cm breit. Sie soll ohne Rest in möglichst große, gleich große Quadrate geschnitten werden. Wie groß ist ein Quadrat, und wie viele gibt es? || ggT(84, 60) = 12 → Seitenlänge <b>12 cm</b>. 84 : 12 = 7 und 60 : 12 = 5 → 7 · 5 = <b>35 Quadrate</b></li>
`);
  add('mathe.bruch', `
<li class="plus">Rechne: {2 1/3} + {1 3/4} || {7/3} + {7/4} = {28/12} + {21/12} = {49/12} = <b>{4 1/12}</b></li>
<li class="plus">Berechne {3/4} von {2/5} von 120 €. || {2/5} von 120 € = 48 €, {3/4} von 48 € = <b>36 €</b></li>
<li class="plus">Lisa liest am ersten Tag {1/3} eines Buches, am zweiten Tag {2/5}. Es bleiben noch 48 Seiten. Wie viele Seiten hat das Buch? || Gelesen: {1/3} + {2/5} = {5/15} + {6/15} = {11/15}. Übrig: {4/15} = 48 Seiten.<br>{1/15} = 12 Seiten → das Buch hat 15 · 12 = <b>180 Seiten</b>.</li>
<li class="plus">Rechne: {5/6} − {3/8} · {4/9} || Punkt vor Strich: {3/8} · {4/9} = {12/72} = {1/6}.<br>{5/6} − {1/6} = {4/6} = <b>{2/3}</b></li>
<li class="plus">Rechne: {2 1/2} : {5/8} || {5/2} · {8/5} = {40/10} = <b>4</b></li>
`);
  add('mathe.dezimal', `
<li class="plus">Rechne: 12,5 − 3,75 + 0,8 || 12,50 − 3,75 = 8,75<br>8,75 + 0,80 = <b>9,55</b></li>
<li class="plus">3 kg Äpfel kosten 5,85 €. Wie viel kosten 2 kg? || 1 kg: 5,85 € : 3 = 1,95 €. 2 kg: 2 · 1,95 € = <b>3,90 €</b></li>
<li class="plus">Rechne: 4,2 · 0,35 || 42 · 35 = 1470, drei Stellen nach dem Komma → <b>1,470 = 1,47</b></li>
<li class="plus">Ordne der Größe nach: 0,7 ;; 0,07 ;; 0,77 ;; 0,707 ;; {3/4} || {3/4} = 0,75.<br><b>0,07 &lt; 0,7 &lt; 0,707 &lt; {3/4} &lt; 0,77</b></li>
<li class="plus">Rechne: 18,6 : 0,3 || Beide Zahlen mal 10: 186 : 3 = <b>62</b></li>
`);
  add('mathe.prozent', `
<li class="plus">Ein Fahrrad kostet 480 €. Es gibt 15 % Rabatt und danach noch einen 10-€-Gutschein. Wie viel kostet es am Ende? || 10 % = 48 €, 5 % = 24 €, also 15 % = 72 €. 480 € − 72 € = 408 €, minus 10 € = <b>398 €</b></li>
<li class="plus">In einer Klasse sind 25 Kinder, 11 davon sind Mädchen. Wie viel Prozent sind Buben? || 14 von 25 = {14/25} = {56/100} = <b>56 %</b></li>
<li class="plus">Ein Preis steigt von 40 € auf 46 €. Um wie viel Prozent? || Erhöhung 6 €. {6/40} = {15/100} = <b>15 %</b></li>
<li class="plus">30 % einer Zahl sind 54. Wie heißt die Zahl? || 10 % = 54 : 3 = 18, 100 % = <b>180</b></li>
<li class="plus">Ein Spiel kostet 100 €. Zuerst wird es um 20 % teurer, dann um 20 % billiger. Kostet es wieder 100 €? || Nein: 100 € + 20 € = 120 €. 20 % von 120 € sind 24 €, also 120 € − 24 € = <b>96 €</b>. Die zweiten 20 % beziehen sich auf einen größeren Grundwert.</li>
`);
  add('mathe.geo', `
<li class="plus">Ein L-förmiger Garten: ein Rechteck von 12 m mal 8 m, bei dem eine Ecke von 4 m mal 3 m fehlt. Berechne Flächeninhalt und Umfang. || Fläche: 12 · 8 = 96 m², minus 4 · 3 = 12 m² → <b>84 m²</b>.<br>Umfang: Die fehlende Ecke ändert ihn nicht – die zwei inneren Kanten sind zusammen genauso lang wie die fehlenden: 2 · (12 + 8) = <b>40 m</b></li>
<li class="plus">In einem gleichschenkeligen Dreieck ist der Winkel an der Spitze 40°. Wie groß sind die beiden Basiswinkel? || 180° − 40° = 140°, die Basiswinkel sind gleich groß: 140° : 2 = <b>70°</b></li>
<li class="plus">Ein Rechteck hat einen Flächeninhalt von 72 cm² und ist 9 cm lang. Wie groß ist der Umfang? || Breite: 72 : 9 = 8 cm. Umfang: 2 · (9 + 8) = <b>34 cm</b></li>
<li class="plus">Ein Dreieck hat die Grundlinie 9 cm und den Flächeninhalt 27 cm². Wie hoch ist es? || A = {g · h/2} → 27 = {9 · h/2} → 9 · h = 54 → <b>h = 6 cm</b></li>
<li class="plus">Ein Quadrat und ein Rechteck von 12 cm mal 3 cm haben denselben Flächeninhalt. Vergleiche die Umfänge. || Fläche 36 cm² → Quadratseite 6 cm, Umfang <b>24 cm</b>. Rechteck: 2 · (12 + 3) = <b>30 cm</b>. Gleiche Fläche heißt nicht gleicher Umfang!</li>
`);
  add('mathe.ganze', `
<li class="plus">Rechne: (−7) + 12 − (−5) − 15 || −7 + 12 = 5<br>5 − (−5) = 5 + 5 = 10<br>10 − 15 = <b>−5</b></li>
<li class="plus">Ein U-Boot ist auf −120 m. Es steigt um 45 m und taucht dann 70 m tiefer. Wo ist es jetzt? || −120 + 45 = −75<br>−75 − 70 = <b>−145 m</b></li>
<li class="plus">In 6 Stunden fällt die Temperatur gleichmäßig von 3 °C auf −9 °C. Um wie viel Grad pro Stunde? || Unterschied: 3 − (−9) = 12 °C. 12 : 6 = <b>2 °C pro Stunde</b></li>
<li class="plus">Ordne von klein nach groß: −3,5 ;; 2 ;; −{1/2} ;; 0 ;; −4 || <b>−4 &lt; −3,5 &lt; −{1/2} &lt; 0 &lt; 2</b></li>
`);

  /* ---------- Deutsch ---------- */
  add('deutsch.sprechen', `
<li class="plus">Formuliere eine höfliche Beschwerde an die Hausverwaltung: Der Fußballkäfig im Hof ist seit drei Wochen kaputt. || zum Beispiel: „Sehr geehrte Damen und Herren, seit drei Wochen ist das Tor im Fußballkäfig kaputt, das Netz hängt herunter. Wir können dort nicht mehr spielen. Bitte lassen Sie es reparieren. Vielen Dank! Mit freundlichen Grüßen …“ – sachlich, genau, mit Bitte und Dank.</li>
<li class="plus">These: „Hausaufgaben sollten abgeschafft werden.“ Bilde ein Argument <b>dafür</b> und eines <b>dagegen</b> – jeweils mit Begründung und Beispiel. || Dafür: Kinder haben mehr Freizeit für Sport und Hobbys, <i>weil</i> der Schultag schon lang ist – <i>zum Beispiel</i> … Dagegen: Hausaufgaben festigen den Stoff, <i>weil</i> man allein übt – <i>zum Beispiel</i> merkt man beim Rechnen zuhause, was man noch nicht kann.</li>
`);
  add('deutsch.lesen', `
<li class="plus">Was ist der Unterschied zwischen einem Ich-Erzähler und einem Er-/Sie-Erzähler? Wie wirkt das? || Ich-Erzähler: Eine Figur erzählt selbst – man ist ganz nah dran, kennt aber nur ihre Sicht. Er-/Sie-Erzähler: Jemand außerhalb erzählt – er kann mehr überblicken, manchmal sogar die Gedanken mehrerer Figuren.</li>
<li class="plus">Woran erkennst du eine Fabel? Was ist die „Lehre“? || Tiere handeln und sprechen wie Menschen und haben typische Eigenschaften (schlauer Fuchs, eitler Rabe). Die Geschichte ist kurz und endet mit einer <b>Lehre</b> – einem Rat, wie man sich verhalten soll.</li>
`);
  add('deutsch.schreiben', `
<li class="plus">Schreibe sachlich als Bericht: „Boah, gestern hat's voll gekracht! Ein Radler ist voll in das Auto rein, echt arg!“ || zum Beispiel: „Am Montag gegen 16 Uhr stieß in der Hauptstraße ein Radfahrer mit einem Auto zusammen. Der Radfahrer wurde leicht verletzt.“ – Präteritum, keine Gefühlswörter, W-Fragen beantworten.</li>
<li class="plus">Welche W-Fragen beantwortet ein Unfallbericht? In welcher Reihenfolge? || <b>Wer? Was? Wann? Wo?</b> zuerst, dann <b>Wie?</b> und <b>Warum?</b>, am Schluss <b>Welche Folgen?</b></li>
`);
  add('deutsch.rechtschreibung', `
<li class="plus">das oder dass? Ich weiß, ___ ___ Buch spannend ist. || Ich weiß, <b>dass das</b> Buch spannend ist. – „dass“ leitet den Nebensatz ein; „das“ ist der Artikel (ersetzbar durch „dieses“).</li>
<li class="plus">Groß oder klein? beim (s)chwimmen ;; etwas (n)eues ;; heute (a)bend ;; am (m)ontag || beim <b>S</b>chwimmen ;; etwas <b>N</b>eues ;; heute <b>A</b>bend ;; am <b>M</b>ontag – Signalwörter wie „beim“, „etwas“, „am“ machen Wörter zu Nomen.</li>
<li class="plus">s, ss oder ß? Stra_e ;; Flu_ ;; wei_ (die Farbe) ;; Ka_e (zum Zahlen) || Stra<b>ß</b>e (langer Selbstlaut) ;; Flu<b>ss</b> (kurzer Selbstlaut) ;; wei<b>ß</b> (Zwielaut) ;; Ka<b>ss</b>e (kurzer Selbstlaut)</li>
`);
  add('deutsch.grammatik', `
<li class="plus">Bestimme die Satzglieder: „Am Montag schenkt der Lehrer den Kindern neue Bücher.“ || <b>Am Montag</b> Zeitangabe<br><b>schenkt</b> Prädikat<br><b>der Lehrer</b> Subjekt<br><b>den Kindern</b> Dativobjekt (Wem?)<br><b>neue Bücher</b> Akkusativobjekt (Wen oder was?)</li>
<li class="plus">Setze ins Perfekt und ins Plusquamperfekt: „Er läuft nach Hause.“ || Perfekt: Er <b>ist</b> nach Hause <b>gelaufen</b>.<br>Plusquamperfekt: Er <b>war</b> nach Hause <b>gelaufen</b>.</li>
<li class="plus">Bilde das Passiv: „Der Hund beißt den Briefträger.“ || Der Briefträger <b>wird</b> vom Hund <b>gebissen</b>.</li>
`);

  /* ---------- Englisch ---------- */
  add('englisch.hoeren', `
<li class="plus">„The train leaves at quarter to eight and arrives at twenty past nine.“ How long is the trip? || 7:45 → 9:20 = <b>1 hour 35 minutes</b></li>
<li class="plus">Someone says their phone number: „double five, oh, seven, two“. Write it down. || <b>55072</b> – „double five“ = 55, „oh“ = 0.</li>
`);
  add('englisch.lesen-schreiben', `
<li class="plus">Answer the question in three sentences (past simple): „What did you do last weekend?“ || zum Beispiel: <b>Last weekend I visited my grandma. We baked a cake. On Sunday I played football with my friends.</b></li>
<li class="plus">Correct the mistakes: „Yesterday I go to the cinema and I see a funny film.“ || Yesterday I <b>went</b> to the cinema and I <b>saw</b> a funny film. – „yesterday“ braucht das past simple.</li>
`);
  add('englisch.grammatik-e', `
<li class="plus">Present simple or present progressive? Look! It ___ (rain). ;; It ___ (rain) a lot in London. || is <b>raining</b> (gerade jetzt, „Look!“) ;; <b>rains</b> (oft, allgemein)</li>
<li class="plus">Complete: good – better – ___ ;; bad – ___ – worst ;; big – ___ – biggest || <b>best</b> ;; <b>worse</b> ;; <b>bigger</b> (Doppel-g!)</li>
<li class="plus">„She likes pizza.“ Make a question and a negative sentence. || Question: <b>Does she like pizza?</b><br>Negative: <b>She doesn't like pizza.</b> – nach does/doesn't kein -s mehr.</li>
`);
  add('englisch.wortschatz', `
<li class="plus">Find the opposites: expensive ;; early ;; loud ;; empty || <b>cheap</b> ;; <b>late</b> ;; <b>quiet</b> ;; <b>full</b></li>
<li class="plus">Odd one out: Monday ;; March ;; Friday ;; Sunday || <b>March</b> – ein Monat, die anderen sind Wochentage.</li>
`);

  /* ---------- Geschichte ---------- */
  add('geschichte.zeit', `
<li class="plus">Rom wurde der Sage nach 753 v. Chr. gegründet, das Weströmische Reich endete 476 n. Chr. Wie viele Jahre liegen dazwischen? || 753 + 476 = 1229, aber es gibt <b>kein Jahr 0</b> → <b>1228 Jahre</b>.</li>
<li class="plus">In welchem Jahrhundert liegt das Jahr 1683 (zweite Türkenbelagerung Wiens)? || Im <b>17. Jahrhundert</b> (1601 bis 1700).</li>
`);
  add('geschichte.urzeit', `
<li class="plus">Warum war das Sesshaftwerden in der Jungsteinzeit eine so große Veränderung? Nenne drei Folgen. || zum Beispiel: <b>Vorräte</b> und Ackerbau, feste <b>Dörfer</b>, <b>Arbeitsteilung</b> (Töpfer, Bauern), <b>Besitz</b>, mehr Menschen konnten ernährt werden.</li>
<li class="plus">Was verrät uns der „Ötzi“ über das Leben vor über 5000 Jahren? || Seine <b>Kleidung</b> (Leder, Fell, Gras), <b>Werkzeuge und Waffen</b> (Kupferbeil, Bogen), seine <b>Nahrung</b> und sogar Krankheiten und Verletzungen.</li>
`);
  add('geschichte.hochkulturen', `
<li class="plus">Warum entstanden frühe Hochkulturen an großen Flüssen? Nenne zwei Beispiele. || Wasser für Felder, fruchtbarer Schlamm, Transportweg. Beispiele: <b>Ägypten am Nil</b>, <b>Mesopotamien an Euphrat und Tigris</b> (auch Indus, Huang He).</li>
<li class="plus">Wozu brauchten die Ägypter Schrift, Kalender und Mathematik? || <b>Kalender</b>: die Nilflut vorhersagen. <b>Mathematik</b>: Felder nach der Flut neu vermessen, Pyramiden bauen. <b>Schrift</b>: Ernte und Abgaben aufschreiben, Gesetze und Geschichte festhalten.</li>
`);
  add('geschichte.antike', `
<li class="plus">Vergleiche die Demokratie im alten Athen mit unserer heute: Wer durfte mitbestimmen? || Athen: nur <b>freie Männer mit Bürgerrecht</b> – keine Frauen, Sklaven oder Fremde; sie stimmten direkt ab. Heute in Österreich: <b>alle Staatsbürgerinnen und -bürger ab 16</b>, meist über gewählte Abgeordnete.</li>
<li class="plus">Welche Spuren der Römer findest du heute in Österreich? || <b>Carnuntum</b>, <b>Vindobona</b> (Wien), Römerstraßen, Grabsteine, Münzen – und Wörter aus dem Lateinischen wie Fenster, Mauer, Wein.</li>
`);
  add('geschichte.polbild', `
<li class="plus">Ab welchem Alter darf man in Österreich wählen? Was ist anders als in den meisten Ländern? || Ab <b>16 Jahren</b>. In den meisten Ländern erst ab 18.</li>
<li class="plus">Nenne die drei Gewalten im Staat und je eine Aufgabe. || <b>Gesetzgebung</b> (Parlament beschließt Gesetze)<br><b>Vollziehung</b> (Regierung und Verwaltung setzen sie um)<br><b>Rechtsprechung</b> (Gerichte urteilen)</li>
`);

  /* ---------- Geografie ---------- */
  add('geografie.karten', `
<li class="plus">Maßstab 1 : 50 000. Auf der Karte sind zwei Orte 6 cm voneinander entfernt. Wie weit ist das in Wirklichkeit? || 6 · 50 000 cm = 300 000 cm = 3000 m = <b>3 km</b></li>
<li class="plus">Auf einer Wanderkarte (1 : 25 000) sind zwei Hütten 8 cm entfernt. Du gehst 4 km pro Stunde. Wie lange brauchst du ungefähr (ohne Steigung)? || 1 cm = 250 m, 8 cm = 2000 m = 2 km. Bei 4 km/h: <b>30 Minuten</b>.</li>
`);
  add('geografie.oesterreich', `
<li class="plus">Nenne alle neun Bundesländer mit ihren Landeshauptstädten. || Wien – Wien · Niederösterreich – St. Pölten · Oberösterreich – Linz · Salzburg – Salzburg · Tirol – Innsbruck · Vorarlberg – Bregenz · Kärnten – Klagenfurt · Steiermark – Graz · Burgenland – Eisenstadt</li>
<li class="plus">An wie viele Staaten grenzt Österreich? Nenne sie. || An <b>8</b>: Deutschland, Tschechien, Slowakei, Ungarn, Slowenien, Italien, Schweiz, Liechtenstein.</li>
`);
  add('geografie.europa', `
<li class="plus">Welcher Fluss fließt durch: Wien ;; Budapest ;; Paris ;; London? || <b>Donau</b> ;; <b>Donau</b> ;; <b>Seine</b> ;; <b>Themse</b></li>
<li class="plus">Warum sind die Winter an der Westküste Europas milder als im Inneren Osteuropas? || Das <b>Meer</b> speichert Wärme, der warme <b>Golfstrom</b> und Westwinde bringen milde, feuchte Luft (Seeklima). Weit weg vom Meer wird es im Winter viel kälter (Landklima).</li>
`);
  add('geografie.wetter', `
<li class="plus">Was zeigen in einem Klimadiagramm die Linie und die Säulen? || Die <b>Linie</b> zeigt die Temperatur (°C), die <b>Säulen</b> den Niederschlag (mm) – für jeden Monat.</li>
<li class="plus">Im Tal auf 500 m Höhe hat es 20 °C. Wie warm ist es ungefähr auf einem Gipfel in 2500 m Höhe? (Pro 100 m wird es etwa 0,6 °C kälter.) || 2000 m Unterschied = 20 · 100 m → 20 · 0,6 °C = 12 °C kälter → etwa <b>8 °C</b>.</li>
`);
  add('geografie.wirtschaft', `
<li class="plus">Ordne den drei Wirtschaftssektoren zu: Bäuerin, Tischler, Verkäufer, Försterin, Autowerk, Ärztin. || <b>Primär</b>: Bäuerin, Försterin<br><b>Sekundär</b>: Tischler, Autowerk<br><b>Tertiär</b>: Verkäufer, Ärztin</li>
<li class="plus">Was bringt viel Tourismus einer Region – und welche Probleme kann er machen? || Gut: Arbeitsplätze, Einkommen, Geschäfte und Bahnen werden erhalten. Probleme: Verkehr und Lärm, hohe Preise für Wohnungen, Eingriffe in die Natur, Arbeit nur in der Saison.</li>
`);

  /* ---------- Biologie ---------- */
  add('biologie.wirbeltiere', `
<li class="plus">Warum ist der Wal kein Fisch? Nenne drei Gründe. || Er atmet mit <b>Lungen</b>, bringt lebende Junge zur Welt und <b>säugt</b> sie, ist <b>gleichwarm</b> – und seine Schwanzflosse steht waagrecht.</li>
<li class="plus">Ordne den Wirbeltierklassen zu: Frosch, Schlange, Pinguin, Fledermaus, Hai. || Frosch – <b>Lurch</b><br>Schlange – <b>Kriechtier</b><br>Pinguin – <b>Vogel</b><br>Fledermaus – <b>Säugetier</b><br>Hai – <b>Fisch</b></li>
`);
  add('biologie.pflanzen', `
<li class="plus">Was braucht eine Pflanze für die Fotosynthese, und was entsteht dabei? || Sie braucht <b>Licht, Wasser und Kohlenstoffdioxid</b> (und Blattgrün). Es entstehen <b>Traubenzucker</b> und <b>Sauerstoff</b>.</li>
<li class="plus">Wie werden Samen verbreitet? Nenne je ein Beispiel für Wind, Tiere und Selbstverbreitung. || Wind: Löwenzahn, Ahorn<br>Tiere: Klette (Fell), Kirsche (gefressen)<br>selbst: Springkraut (schleudert die Samen weg)</li>
`);
  add('biologie.lebensraum', `
<li class="plus">In einem Wald gibt es plötzlich viel weniger Füchse. Was passiert mit den Mäusen und mit dem Getreide auf den Feldern daneben? || Es gibt <b>mehr Mäuse</b>, weil sie weniger gefressen werden. Sie fressen mehr Getreide – die Ernte wird <b>kleiner</b>.</li>
<li class="plus">Warum ist Totholz im Wald wichtig? || Es ist <b>Lebensraum</b> für Käfer, Pilze, Spechte und viele andere. Beim Zerfallen wird es zu <b>Humus</b> und düngt den Boden.</li>
`);
  add('biologie.umwelt', `
<li class="plus">Wohin gehört der Abfall? Joghurtbecher ;; Zeitung ;; Bananenschale ;; Batterie ;; Glasflasche || <b>Gelbe Tonne</b> (Kunststoffverpackung) ;; <b>Altpapier</b> ;; <b>Biotonne</b> ;; <b>Problemstoffsammlung</b> oder zurück ins Geschäft ;; <b>Altglas</b></li>
<li class="plus">Erkläre den Treibhauseffekt in zwei Sätzen. || Gase wie Kohlenstoffdioxid halten Wärme in der Luft rund um die Erde fest. Verbrennen wir viel Kohle, Öl und Gas, gibt es mehr davon – und die Erde wird wärmer.</li>
`);

  /* ---------- Physik ---------- */
  add('physik.messen', `
<li class="plus">Ein Holzwürfel hat 3 cm Kantenlänge. Wie groß ist sein Volumen? Wie viele passen in eine Schachtel von 12 cm · 9 cm · 6 cm? || 3 · 3 · 3 = <b>27 cm³</b>. In die Schachtel: 12 : 3 = 4, 9 : 3 = 3, 6 : 3 = 2 → 4 · 3 · 2 = <b>24 Würfel</b></li>
<li class="plus">Wie misst du das Volumen eines unregelmäßigen Steins? || In einen <b>Messzylinder</b> mit Wasser legen: Wasserstand vorher und nachher ablesen – der Unterschied ist das Volumen des Steins.</li>
`);
  add('physik.waerme', `
<li class="plus">Warum haben Brücken Dehnungsfugen? || Bei Wärme <b>dehnt sich</b> das Material aus, bei Kälte zieht es sich zusammen. Die Fugen geben dafür Platz, sonst entstehen Risse.</li>
<li class="plus">Warum fühlt sich ein Metallgeländer kälter an als ein Holzgeländer, obwohl beide gleich warm sind? || Metall ist ein guter <b>Wärmeleiter</b>: Es leitet die Wärme schnell von deiner Hand weg. Holz leitet schlecht – die Hand bleibt warm.</li>
`);
  add('physik.licht', `
<li class="plus">Warum siehst du den Blitz, bevor du den Donner hörst? Zwischen Blitz und Donner vergehen 6 Sekunden – wie weit ist das Gewitter entfernt? || Licht ist viel schneller als Schall. Schall schafft etwa 340 m pro Sekunde: 6 · 340 m ≈ 2000 m = etwa <b>2 km</b>.</li>
<li class="plus">Warum ist dein Schatten zu Mittag am kürzesten? || Zu Mittag steht die Sonne <b>am höchsten</b>. Je steiler das Licht kommt, desto kürzer der Schatten.</li>
`);
  add('physik.schall', `
<li class="plus">Warum hört man auf dem Mond nichts, auch wenn neben dir etwas explodiert? || Schall braucht einen <b>Stoff</b> (Luft, Wasser, Holz …), der schwingt. Auf dem Mond gibt es keine Luft.</li>
<li class="plus">Eine Gitarrensaite wird kürzer gegriffen. Was passiert mit dem Ton? Warum? || Der Ton wird <b>höher</b>: Die kürzere Saite schwingt schneller (höhere Frequenz).</li>
`);

  /* ---------- Digitale Grundbildung ---------- */
  add('digital.geraete', `
<li class="plus">Ein Foto braucht 3 MB. Wie viele Fotos passen ungefähr auf einen 64-GB-Stick? (MB = Megabyte, GB = Gigabyte; 1 GB ≈ 1000 MB) || 64 GB ≈ 64 000 MB. 64 000 : 3 ≈ <b>21 000 Fotos</b></li>
<li class="plus">Ordne zu Eingabe, Verarbeitung, Ausgabe: Tastatur, Prozessor, Bildschirm, Mikrofon, Drucker. || <b>Eingabe</b>: Tastatur, Mikrofon<br><b>Verarbeitung</b>: Prozessor<br><b>Ausgabe</b>: Bildschirm, Drucker</li>
`);
  add('digital.sicherheit', `
<li class="plus">Welches Passwort ist am sichersten, und warum? leo2014 ;; Passwort! ;; Grüne-Katze-tanzt-7-mal || <b>Grüne-Katze-tanzt-7-mal</b>: lang, ohne Namen oder Geburtsjahr, mit Zahlen und Zeichen – und trotzdem gut zu merken.</li>
<li class="plus">Eine Nachricht: „Du hast ein Handy gewonnen! Klick hier und gib deine Adresse ein.“ Was tust du? || <b>Nicht klicken</b> und nichts eingeben – das ist ein Betrugsversuch (Phishing). Einem Erwachsenen zeigen, dann löschen oder melden.</li>
`);
  add('digital.office', `
<li class="plus">In einer Tabelle steht in A1 die Zahl 12 und in A2 die Zahl 8. Was ergibt =A1*A2-A1? || Punkt vor Strich: 12 · 8 = 96, 96 − 12 = <b>84</b></li>
<li class="plus">Wie lautet die Formel, die die Zahlen von A1 bis A5 zusammenzählt? || <b>=SUMME(A1:A5)</b></li>
`);
  add('digital.algorithmen', `
<li class="plus">Was gibt das Programm aus? x = 1 · wiederhole 4-mal: x = x · 2 · zeige x || 1 → 2 → 4 → 8 → <b>16</b></li>
<li class="plus">Schreibe einen Algorithmus fürs Zähneputzen mit einer <b>Wiederholung</b> und einer <b>Bedingung</b>. || zum Beispiel: Zahnpasta auf die Bürste. <b>Wiederhole</b> für jede Seite: 30 Sekunden putzen. <b>Wenn</b> die Zahnpasta leer ist, dann eine neue holen. Mund ausspülen.</li>
`);

  /* ---------- Kreativ und Praxis ---------- */
  add('kreativ.musik', `
<li class="plus">Wie viele Achtelnoten ergeben eine ganze Note? Wie viele Sechzehntel eine Viertel? || <b>8</b> Achtel<br><b>4</b> Sechzehntel</li>
<li class="plus">Wie klingen Dur und Moll, und worin unterscheiden sie sich? || Dur klingt meist <b>hell und fröhlich</b>, Moll eher <b>dunkler und traurig</b>. Der Unterschied liegt in der Terz: große Terz in Dur, kleine Terz in Moll.</li>
`);
  add('kreativ.kunst', `
<li class="plus">Was sind Komplementärfarben? Nenne zwei Paare. || Farben, die sich im Farbkreis <b>gegenüberliegen</b> und sich gegenseitig zum Leuchten bringen: Rot – Grün, Blau – Orange, Gelb – Violett.</li>
<li class="plus">Wie zeigst du in einem Bild, dass etwas weit weg ist? || <b>Hinten kleiner</b>, vorne größer<br>Dinge <b>überschneiden</b> sich<br>hinten <b>blasser</b> und bläulicher<br>Linien laufen zu einem <b>Fluchtpunkt</b>.</li>
`);
  add('kreativ.technik', `
<li class="plus">Warum sägt man neben der Linie, auf der Seite des Abfallstücks? || Das Sägeblatt nimmt selbst etwas Material weg (die Schnittbreite). So bleibt das Werkstück <b>genau so groß</b> wie angezeichnet.</li>
<li class="plus">Welche Verbindungen kann man wieder lösen: Schraube, Nagel, Leim, Klettverschluss? || <b>Schraube</b> und <b>Klettverschluss</b>.</li>
`);
  add('kreativ.haushalt', `
<li class="plus">Ein Rezept für 4 Personen braucht 300 g Mehl und 3 Eier. Wie viel brauchst du für 6 Personen? || Für 1 Person: 75 g Mehl und {3/4} Ei. Für 6: <b>450 g Mehl</b> und 4,5 – also <b>4 bis 5 Eier</b>.</li>
<li class="plus">Warum verwendet man für rohes Fleisch ein eigenes Schneidbrett? || Auf rohem Fleisch können <b>Keime</b> sein (zum Beispiel Salmonellen). Sie sollen nicht auf Salat oder Brot kommen, die nicht mehr erhitzt werden.</li>
`);
  add('kreativ.sport', `
<li class="plus">Warum wärmt man sich vor dem Sport auf? || Muskeln, Sehnen und Herz-Kreislauf werden auf die Belastung <b>vorbereitet</b> – so verletzt man sich seltener und ist leistungsfähiger.</li>
<li class="plus">Du zählst deinen Puls: 22 Schläge in 15 Sekunden. Wie viele Schläge sind das pro Minute? || 15 Sekunden · 4 = 1 Minute → 22 · 4 = <b>88 Schläge pro Minute</b></li>
`);

  /* ---------- Schwierigere Quizfragen Mathematik ---------- */
  if (typeof DATA === 'undefined') return;
  function pool(rid, tid) { var r = DATA.find(function (x) { return x.id === rid; }); var b = r && r.tb.find(function (x) { return x.id === tid; }); return b && b.pool; }
  function more(rid, tid, list) { var p = pool(rid, tid); if (p) list.forEach(function (g) { p.push(g); }); }
  function mixed(n, d) { var g = gcd(n, d); n /= g; d /= g; var w = Math.floor(n / d), r = n % d; return r ? (w ? w + ' ' : '') + fr(r, d) : String(w); }

  var gBus = function () { var p = pick([[12, 18], [10, 15], [8, 12], [15, 20], [6, 9], [9, 12], [20, 30]]); var k = p[0] * p[1] / gcd(p[0], p[1]); return NUM('Zwei Buslinien fahren um 7:00 Uhr gleichzeitig ab. Linie A fährt alle ' + p[0] + ' Minuten, Linie B alle ' + p[1] + ' Minuten. Nach wie vielen Minuten fahren sie wieder gleichzeitig?', k, 'Gesucht ist das kgV von ' + p[0] + ' und ' + p[1] + ': ' + k + '.', 'min'); };
  var gQuadrate = function () { var g = pick([6, 8, 10, 12, 15]), x, y; do { x = ri(2, 7); y = ri(2, 7); } while (x === y || gcd(x, y) !== 1); return NUM('Eine Platte ist ' + g * x + ' cm lang und ' + g * y + ' cm breit. Sie wird ohne Rest in möglichst große gleiche Quadrate geschnitten. Wie viele Quadrate gibt es?', x * y, 'ggT(' + g * x + ', ' + g * y + ') = ' + g + ' cm. ' + (g * x) + ' : ' + g + ' = ' + x + ', ' + (g * y) + ' : ' + g + ' = ' + y + ', also ' + x + ' · ' + y + ' = ' + x * y + '.'); };
  var gBuch = function () { var c = pick([[1, 3, 2, 5, 15], [1, 4, 1, 3, 12], [1, 2, 1, 5, 10], [1, 6, 1, 4, 12], [2, 5, 1, 4, 20]]); var L = c[4], rest = L - L * c[0] / c[1] - L * c[2] / c[3], k = ri(6, 14); return NUM('Am ersten Tag liest du ' + fr(c[0], c[1]) + ' eines Buches, am zweiten Tag ' + fr(c[2], c[3]) + '. Es bleiben ' + rest * k + ' Seiten. Wie viele Seiten hat das Buch?', L * k, 'Übrig sind ' + fr(rest, L) + ' des Buches = ' + rest * k + ' Seiten. ' + fr(1, L) + ' = ' + k + ' Seiten, das ganze Buch ' + L + ' · ' + k + ' = ' + L * k + '.'); };
  var gBruchVonBruch = function () { var d1 = pick([2, 3, 4, 5]), n1 = ri(1, d1 - 1), d2 = pick([3, 4, 5, 6]), n2 = ri(1, d2 - 1), N = d1 * d2 * ri(2, 6); return NUM('Berechne ' + fr(n1, d1) + ' von ' + fr(n2, d2) + ' von ' + N + '.', N / d2 * n2 / d1 * n1, fr(n2, d2) + ' von ' + N + ' = ' + N / d2 * n2 + ', davon ' + fr(n1, d1) + ' = ' + N / d2 * n2 / d1 * n1 + '.'); };
  var gGemischtAdd = function () { for (;;) { var d1 = pick([2, 3, 4, 6]), d2 = pick([3, 4, 5, 8]); if (d1 === d2) continue; var a = ri(1, 3), b = ri(1, d1 - 1), c = ri(1, 2), e = ri(1, d2 - 1); var D = d1 * d2, N = (a * d1 + b) * d2 + (c * d2 + e) * d1; if (N % D === 0) continue; var right = mixed(N, D); var w = uniq([mixed(N + D / gcd(N, D) * 0 + 1, D), mixed((a + c) * D + b + e, D), (a + c) + ' ' + fr(b + e, d1 + d2)]).filter(function (x) { return x !== right; }).slice(0, 3); return MC('Rechne: ' + a + ' ' + fr(b, d1) + ' + ' + c + ' ' + fr(e, d2), right, w, 'In unechte Brüche umwandeln, auf den Nenner ' + D + ' bringen, addieren und wieder als gemischte Zahl schreiben.'); } };
  var gDezKette = function () { var a = ri(80, 199) / 10, b = ri(101, 399) / 100, c = ri(1, 9) / 10; return DEC('Rechne: ' + dz(a, 1) + ' − ' + dz(b, 2) + ' + ' + dz(c, 1), dz(Math.round((a - b + c) * 100) / 100, 2), 'Komma unter Komma, fehlende Stellen mit 0 auffüllen.'); };
  var gKiloPreis = function () { var k = pick([2, 3, 4, 5]), p = ri(95, 249), m = pick([2, 3, 5, 6]); if (m === k) m = k + 1; return DEC(k + ' kg Äpfel kosten ' + dz(k * p / 100, 2) + ' €. Wie viel Euro kosten ' + m + ' kg?', dz(m * p / 100, 2), '1 kg kostet ' + dz(p / 100, 2) + ' €, mal ' + m + '.', '€'); };
  var gDezMalDez = function () { var a = ri(12, 49), b = pick([5, 15, 25, 35, 45]); return DEC('Rechne: ' + dz(a / 10, 1) + ' · ' + dz(b / 100, 2), dz(a * b / 1000, 3).replace(/0+$/, '').replace(/,$/, ''), a + ' · ' + b + ' = ' + a * b + ', dann drei Stellen nach dem Komma.'); };
  var gGrundwert = function () { var p = pick([20, 25, 30, 40, 60, 75]), G = pick([40, 60, 80, 120, 160, 180, 200, 240]); return NUM(p + ' % einer Zahl sind ' + p * G / 100 + '. Wie heißt die Zahl?', G, 'Erst auf 1 % oder 10 % zurückrechnen, dann auf 100 %.'); };
  var gAenderung = function () { var a = pick([20, 40, 50, 60, 80, 120, 200]), p = pick([5, 10, 15, 20, 25, 30]); if ((a * p) % 100) { a = 200; } var up = Math.random() < .6; var b = up ? a + a * p / 100 : a - a * p / 100; return NUM('Ein Preis ' + (up ? 'steigt' : 'sinkt') + ' von ' + a + ' € auf ' + b + ' €. Um wie viel Prozent?', p, 'Änderung ' + Math.abs(b - a) + ' €, geteilt durch den alten Preis ' + a + ' €.', '%'); };
  var gRabattGut = function () { var P = pick([200, 240, 300, 360, 480, 600]), p = pick([10, 15, 20, 25]), g = pick([5, 10, 15, 20]); return NUM('Ein Rad kostet ' + P + ' €. Es gibt ' + p + ' % Rabatt und danach noch einen ' + g + '-€-Gutschein. Was kostet es am Ende?', P - P * p / 100 - g, p + ' % von ' + P + ' = ' + P * p / 100 + ' €. ' + P + ' − ' + P * p / 100 + ' − ' + g + ' = ' + (P - P * p / 100 - g) + ' €.', '€'); };
  var gLForm = function () { var a = ri(9, 15), b = ri(6, 10), c = ri(2, 4), d = ri(2, 4); return NUM('Ein L-förmiger Garten: Rechteck ' + a + ' m mal ' + b + ' m, eine Ecke von ' + c + ' m mal ' + d + ' m fehlt. Wie groß ist die Fläche?', a * b - c * d, a + ' · ' + b + ' − ' + c + ' · ' + d + ' = ' + (a * b - c * d) + ' m².', 'm²'); };
  var gBasis = function () { var s = pick([20, 30, 40, 50, 60, 70, 80, 100, 110, 120]); return NUM('In einem gleichschenkeligen Dreieck ist der Winkel an der Spitze ' + s + '°. Wie groß ist ein Basiswinkel?', (180 - s) / 2, '(180° − ' + s + '°) : 2 = ' + (180 - s) / 2 + '°.', '°'); };
  var gUmfangAusFlaeche = function () { var a = ri(5, 12), b = ri(3, 11); return NUM('Ein Rechteck hat ' + a * b + ' cm² Flächeninhalt und ist ' + a + ' cm lang. Wie groß ist der Umfang?', 2 * (a + b), 'Breite ' + a * b + ' : ' + a + ' = ' + b + ' cm, Umfang 2 · (' + a + ' + ' + b + ').', 'cm'); };
  var gHoehe = function () { var g = ri(4, 12), h = ri(3, 10); if ((g * h) % 2) h++; return NUM('Ein Dreieck hat die Grundlinie ' + g + ' cm und den Flächeninhalt ' + g * h / 2 + ' cm². Wie hoch ist es?', h, g * h / 2 + ' · 2 : ' + g + ' = ' + h + '.', 'cm'); };
  var gKette = function () { var a = -ri(3, 9), b = ri(6, 15), c = -ri(2, 8), d = ri(5, 20); return NUM('Rechne: (' + neg(a) + ') + ' + b + ' − (' + neg(c) + ') − ' + d, a + b - c - d, 'Minus eine negative Zahl heißt plus: ' + neg(a) + ' + ' + b + ' + ' + (-c) + ' − ' + d + ' = ' + neg(a + b - c - d) + '.'); };
  var gUboot = function () { var s = -ri(8, 20) * 10, u = ri(2, 6) * 10 + 5, t = ri(3, 9) * 10; return NUM('Ein U-Boot ist auf ' + neg(s) + ' m. Es steigt ' + u + ' m und taucht dann ' + t + ' m tiefer. Auf welcher Höhe ist es jetzt?', s + u - t, neg(s) + ' + ' + u + ' − ' + t + ' = ' + neg(s + u - t) + '.', 'm'); };
  var gTempRate = function () { var h = pick([3, 4, 6]), r = ri(1, 4), s = ri(1, 6); return NUM('In ' + h + ' Stunden fällt die Temperatur gleichmäßig von ' + s + ' °C auf ' + neg(s - h * r) + ' °C. Um wie viel Grad pro Stunde?', r, 'Unterschied ' + h * r + ' °C, geteilt durch ' + h + '.', '°C'); };

  more('mathe', 'teiler', [gBus, gBus, gQuadrate]);
  more('mathe', 'bruch', [gBuch, gBruchVonBruch, gGemischtAdd]);
  more('mathe', 'dezimal', [gDezKette, gKiloPreis, gDezMalDez]);
  more('mathe', 'prozent', [gGrundwert, gAenderung, gRabattGut]);
  more('mathe', 'geo', [gLForm, gBasis, gUmfangAusFlaeche, gHoehe]);
  more('mathe', 'ganze', [gKette, gUboot, gTempRate]);
})();
