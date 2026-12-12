/* Lernlandkarte Nathanael – Übungen (Mathe, Deutsch, Englisch) mit aufklappbaren Lösungen.
   Format je Thema:  <li>Aufgabe || Lösung</li>   ·   <li class="plus">…</li> = Profi-Aufgabe
   Erlaubt sind dieselben Bausteine wie im Lernstoff: {3/4}, {2 1/3}, [[icon]], <b>, <br> … (keine <div> in Aufgaben). */
window.LERN_UEB = Object.assign(window.LERN_UEB || {}, {

/* ======================= MATHEMATIK ======================= */

"mathe.teiler": `
<li>Schreib auf: die Teilermenge von 18 ;; die ersten fünf Vielfachen von 7 || T<sub>18</sub> = {1, 2, 3, 6, 9, 18} ;; V<sub>7</sub> = {7, 14, 21, 28, 35, …}</li>
<li>Ist 4 512 durch 3 teilbar? Durch 9? || Ziffernsumme 4 + 5 + 1 + 2 = 12 → durch <b>3 ja</b>, durch <b>9 nein</b>.</li>
<li>Welche Zahlen sind Primzahlen? 51, 53, 57, 59 || <b>53</b> und <b>59</b>. Denn 51 = 3 · 17 und 57 = 3 · 19.</li>
<li>Zerlege in Primfaktoren: 84 ;; 90 || 2 · 2 · 3 · 7 ;; 2 · 3 · 3 · 5</li>
<li>Bestimme: ggT(18, 24) ;; ggT(28, 42) || <b>6</b> ;; <b>14</b></li>
<li>Bestimme: kgV(6, 8) ;; kgV(9, 12) || <b>24</b> ;; <b>36</b></li>
<li>48 Äpfel und 36 Birnen sollen so auf Körbe verteilt werden, dass in jedem Korb gleich viele Äpfel und gleich viele Birnen liegen – mit möglichst vielen Körben. || ggT(48, 36) = <b>12 Körbe</b>, in jedem 4 Äpfel und 3 Birnen.</li>
<li class="plus">Zwei Leuchttürme blinken gerade gleichzeitig. Der eine blinkt alle 8 s, der andere alle 12 s. Wann blinken sie wieder gleichzeitig? || kgV(8, 12) = <b>24 s</b> später.</li>
<li class="plus">Bestimme ggT und kgV von 12 und 30 mit Primfaktoren und mach die Kontrolle. || 12 = 2 · 2 · 3 und 30 = 2 · 3 · 5<br>ggT = 2 · 3 = <b>6</b>, kgV = 2 · 2 · 3 · 5 = <b>60</b><br>Kontrolle: 6 · 60 = 360 = 12 · 30 [[ok]]</li>`,

"mathe.bruch": `
<li>Kürze vollständig: {12/18} ;; {15/25} ;; {24/36} || {2/3} (durch 6) ;; {3/5} (durch 5) ;; {2/3} (durch 12)</li>
<li>Erweitere {3/5} auf den Nenner 20. || {3/5} = <b>{12/20}</b> (mit 4 erweitert)</li>
<li>Wandle um: {17/5} in eine gemischte Zahl ;; {2 5/6} in einen unechten Bruch || <b>{3 2/5}</b> ;; <b>{17/6}</b> (2 · 6 + 5 = 17)</li>
<li>Welcher Bruch ist größer: {2/3} oder {3/5}? || Gemeinsamer Nenner 15: {10/15} &gt; {9/15} → <b>{2/3}</b> ist größer.</li>
<li>Ordne der Größe nach: {1/2}, {3/8}, {3/4} || In Achteln: {4/8}, {3/8}, {6/8} → <b>{3/8} &lt; {1/2} &lt; {3/4}</b></li>
<li>Rechne: {2/9} + {5/9} ;; {1/3} + {1/4} ;; {5/6} − {1/2} || <b>{7/9}</b> ;; {4/12} + {3/12} = <b>{7/12}</b> ;; {5/6} − {3/6} = {2/6} = <b>{1/3}</b></li>
<li>Rechne: {3 1/4} + {1 2/3} || 3 + 1 = 4 und {3/12} + {8/12} = {11/12} → <b>{4 11/12}</b></li>
<li>Berechne: {2/3} von 24 € ;; {3/5} von 1 h || 24 € : 3 · 2 = <b>16 €</b> ;; 60 min : 5 · 3 = <b>36 min</b></li>
<li>Rechne: {2/3} · {3/4} ;; {4/5} : {2/3} || {6/12} = <b>{1/2}</b> ;; {4/5} · {3/2} = {12/10} = <b>{1 1/5}</b></li>
<li class="plus">In einer Klasse mit 28 Kindern fährt {1/4} mit dem Rad und {3/7} mit den Öffis, der Rest geht zu Fuß. Wie viele Kinder sind das jeweils? || Rad: 28 : 4 = <b>7</b><br>Öffis: 28 : 7 · 3 = <b>12</b><br>zu Fuß: 28 − 7 − 12 = <b>9</b></li>
<li class="plus">Finde den Fehler: {2/5} + {1/5} = {3/10}. || Bei gleichnamigen Brüchen bleibt der Nenner gleich: {2/5} + {1/5} = <b>{3/5}</b>. Nenner werden nie addiert.</li>`,

"mathe.dezimal": `
<li>Welche Ziffer steht in 27,483 an der Hundertstelstelle? || Die <b>8</b> (4 Zehntel, 8 Hundertstel, 3 Tausendstel).</li>
<li>Schreib als Dezimalzahl: {3/10} ;; {7/100} ;; {2/5} ;; {3/8} || 0,3 ;; 0,07 ;; 0,4 ;; 0,375</li>
<li>Schreib als vollständig gekürzten Bruch: 0,6 ;; 0,25 ;; 0,125 || {3/5} ;; {1/4} ;; {1/8}</li>
<li>Ordne der Größe nach: 0,5; 0,45; 0,405; 0,54 || <b>0,405 &lt; 0,45 &lt; 0,5 &lt; 0,54</b> – mit Nullen auffüllen hilft: 0,405 / 0,450 / 0,500 / 0,540</li>
<li>Runde 7,358 auf Zehntel ;; auf Hundertstel || <b>7,4</b> ;; <b>7,36</b></li>
<li>Rechne: 12,7 + 3,85 ;; 20 − 4,36 || <b>16,55</b> ;; <b>15,64</b></li>
<li>Rechne: 3,2 · 1,5 ;; 0,4 · 0,3 || 32 · 15 = 480 → <b>4,8</b> ;; 4 · 3 = 12 → <b>0,12</b></li>
<li>Rechne: 9,6 : 4 ;; 6,3 : 0,7 || <b>2,4</b> ;; 63 : 7 = <b>9</b></li>
<li>Rechne um: 3,5 kg = ___ dag ;; 0,8 m = ___ cm ;; 2 h 15 min = ___ h || 350 dag ;; 80 cm ;; 2,25 h</li>
<li class="plus">Du kaufst 3 Hefte zu je 1,85 € und einen Stift um 2,40 €. Du zahlst mit 10 €. Wie viel Rückgeld bekommst du? || 3 · 1,85 € = 5,55 €<br>5,55 € + 2,40 € = 7,95 €<br>10 € − 7,95 € = <b>2,05 €</b></li>`,

"mathe.prozent": `
<li>Schreib in Prozent: {1/4} ;; {3/5} ;; 0,07 ;; {9/20} || 25 % ;; 60 % ;; 7 % ;; 45 %</li>
<li>18 von 60 Kindern spielen ein Instrument. Wie viel Prozent sind das? || {18/60} = {3/10} = {30/100} = <b>30 %</b></li>
<li>Berechne: 10 % von 350 € ;; 25 % von 84 kg ;; 1 % von 600 m || 35 € ;; 21 kg ;; 6 m</li>
<li>Berechne 15 % von 40 €. || 10 % = 4 € und 5 % = 2 € → <b>6 €</b></li>
<li>Schuhe kosten 60 €. Es gibt 30 % Rabatt. Was zahlst du? || 10 % = 6 €, also 30 % = 18 €<br>60 € − 18 € = <b>42 €</b></li>
<li class="plus">40 % von 25 Kindern haben ein Haustier. Wie viele Kinder sind das? || 40 % = {2/5} → 25 : 5 · 2 = <b>10 Kinder</b></li>
<li class="plus">Ein Spiel kostete 50 €, jetzt kostet es 40 €. Wie viel Prozent Rabatt sind das? || 10 € von 50 € = {10/50} = {20/100} = <b>20 %</b></li>
<li class="plus">20 % der Kinder einer Schule (das sind 48 Kinder) gehen in die 1. Klassen. Wie viele Kinder hat die Schule? || 20 % = 48 → 10 % = 24 → 100 % = <b>240 Kinder</b></li>`,

"mathe.geo": `
<li>Welche Winkelart? 35° ;; 90° ;; 150° ;; 180° ;; 270° || spitz ;; recht ;; stumpf ;; gestreckt ;; überstumpf</li>
<li>In einem Dreieck sind zwei Winkel 50° und 60° groß. Wie groß ist der dritte? || 180° − 50° − 60° = <b>70°</b></li>
<li>Ein Viereck hat die Winkel 90°, 90° und 110°. Wie groß ist der vierte? || 360° − 290° = <b>70°</b></li>
<li>Rechteck mit a = 12 cm und b = 7 cm: Berechne den Umfang ;; den Flächeninhalt || u = 2 · (12 + 7) = <b>38 cm</b> ;; A = 12 · 7 = <b>84 cm²</b></li>
<li>Ein Quadrat hat den Umfang 36 cm. Berechne die Seitenlänge ;; die Fläche || a = 36 : 4 = <b>9 cm</b> ;; A = 9 · 9 = <b>81 cm²</b></li>
<li>Dreieck mit g = 10 cm und h = 5 cm: Wie groß ist der Flächeninhalt? || A = 10 · 5 : 2 = <b>25 cm²</b></li>
<li>Rechne um: 3 dm² = ___ cm² ;; 450 mm² = ___ cm² || 300 cm² ;; 4,5 cm²</li>
<li>Wie viele Symmetrieachsen? Quadrat ;; Rechteck ;; gleichseitiges Dreieck || <b>4</b> ;; <b>2</b> ;; <b>3</b></li>
<li class="plus">Ein Rechteck hat 48 cm² Fläche und ist 8 cm lang. Berechne die Breite ;; den Umfang || b = 48 : 8 = <b>6 cm</b> ;; u = 2 · (8 + 6) = <b>28 cm</b></li>`,

"mathe.ganze": `
<li>Ordne von klein nach groß: −3, 4, −8, 0, −1 || <b>−8 &lt; −3 &lt; −1 &lt; 0 &lt; 4</b></li>
<li>&lt; oder &gt; ? −5 _ −2 ;; −10 _ 1 || −5 <b>&lt;</b> −2 ;; −10 <b>&lt;</b> 1</li>
<li>Gib den Betrag an: |−9| ;; |4| ;; |0| || 9 ;; 4 ;; 0</li>
<li>Rechne: −4 + 7 ;; 3 − 8 ;; −6 − 4 ;; −2 + 2 || 3 ;; −5 ;; −10 ;; 0</li>
<li>Morgens hat es −7 °C. Bis Mittag steigt die Temperatur um 12 °C. Wie warm ist es mittags? || −7 + 12 = <b>5 °C</b></li>
<li>Wie groß ist der Unterschied zwischen −8 °C und 6 °C? || 8 Grad bis zur 0, dann noch 6 → <b>14 °C</b></li>
<li class="plus">Dein Konto steht bei −35 €. Du bekommst 50 € Taschengeld. Wie ist der neue Kontostand? || −35 + 50 = <b>15 €</b></li>
<li class="plus">Rechne: 4 − (−3) || Eine negative Zahl abziehen heißt addieren: 4 + 3 = <b>7</b></li>`,

/* ======================= DEUTSCH ======================= */

"deutsch.sprechen": `
<li>Nenne drei Merkmale von gutem Zuhören. || zum Beispiel: Blickkontakt, nicht unterbrechen, nachfragen, das Gehörte kurz mit eigenen Worten wiederholen</li>
<li>Aus welchen drei Teilen besteht ein Referat? || <b>Einleitung</b> (Thema, Überblick) · <b>Hauptteil</b> (Informationen, Bilder) · <b>Schluss</b> (Zusammenfassung, eigene Meinung, Fragen)</li>
<li>Was gehört auf Stichwortkarten – und was nicht? || Nur <b>Stichwörter</b>, groß und gut lesbar, nummeriert. Keine ganzen Sätze zum Ablesen.</li>
<li>Bilde eine begründete Meinung zum Thema „Mehr Bewegungspausen in der Schule“. || zum Beispiel: „Ich bin dafür, <b>weil</b> man sich danach besser konzentrieren kann. <b>Zum Beispiel</b> bin ich nach dem Turnen im Unterricht viel aufmerksamer.“ – Meinung, Begründung, Beispiel.</li>
<li class="plus">Finde Behauptung, Begründung und Beispiel: „Wir sollten öfter Lehrausgänge machen. Draußen lernt man anschaulicher. Im Museum haben wir mehr über Dinosaurier gelernt als im Buch.“ || Behauptung: „Wir sollten öfter Lehrausgänge machen.“ · Begründung: „Draußen lernt man anschaulicher.“ · Beispiel: der Museumsbesuch</li>`,

"deutsch.lesen": `
<li>Ordne die Schritte der Lesestrategie: genau lesen · überfliegen · Hauptaussage formulieren · Fragen stellen · Absätze zusammenfassen || Überfliegen → Fragen stellen → genau lesen und unterstreichen → Absätze zusammenfassen → Hauptaussage in einem Satz</li>
<li>Welche Textsorte? „Der Fuchs lobt den Raben für seine schöne Stimme. Der Rabe singt – und lässt den Käse fallen. Lehre: Trau keinem Schmeichler.“ || Eine <b>Fabel</b>: Tiere mit menschlichen Eigenschaften und eine Lehre am Schluss.</li>
<li>Paarreim oder Kreuzreim? Haus · Baum · Maus · Traum || <b>Kreuzreim</b> (abab): Haus – Maus und Baum – Traum.</li>
<li>Was unterscheidet eine Sage von einem Märchen? || Eine Sage hat einen <b>wahren Kern</b> und spielt oft an einem echten Ort. Märchen beginnen oft mit „Es war einmal“ und haben Zauber.</li>
<li>Wie klärst du ein unbekanntes Wort, ohne gleich nachzuschlagen? || Aus dem <b>Zusammenhang</b> erschließen und die <b>Wortbausteine</b> ansehen (z. B. Un-ab-hängig-keit).</li>
<li class="plus">„Als Lea heimkam, stand die Tür offen und der Hund war weg.“ Was kannst du daraus schließen? || Jemand hat die Tür offen gelassen und der Hund ist <b>vermutlich hinausgelaufen</b>. Das steht nicht wörtlich da – du schließt es aus mehreren Hinweisen.</li>`,

"deutsch.schreiben": `
<li>Welche Zeitform verwendest du in Erlebniserzählung, Bericht und Vorgangsbeschreibung? || Erzählung: <b>Präteritum</b> · Bericht: <b>Präteritum</b> · Vorgangsbeschreibung: <b>Präsens</b></li>
<li>Welche W-Fragen beantwortet ein Bericht? || Wer? Was? Wann? Wo? Wie? Warum? (Welche Folgen?)</li>
<li>Was ist der Unterschied zwischen Erzählung und Bericht? || Die Erzählung ist <b>spannend</b> und zeigt Gefühle. Der Bericht ist <b>sachlich</b>, genau und ohne eigene Meinung.</li>
<li>Wie beginnt und endet ein Brief an deine Klassenlehrerin? || zum Beispiel: Ort und Datum, „Sehr geehrte Frau …“ oder „Liebe Frau …“ – am Schluss „Mit freundlichen Grüßen“ bzw. „Liebe Grüße“ und Unterschrift</li>
<li>Mach den Satz anschaulicher: „Der Hund ging über die Straße.“ || zum Beispiel: „Der kleine, struppige Hund trottete gemächlich über die nasse Straße.“ – genaue Verben und Adjektive.</li>
<li class="plus">Nenne vier Punkte deiner Checkliste zum Überarbeiten. || zum Beispiel: Aufbau (Einleitung, Hauptteil, Schluss) · Zeitform einheitlich · abwechslungsreiche Satzanfänge · Rechtschreibung (Nomen groß, s-Laute, das/dass) · Satzzeichen</li>`,

"deutsch.rechtschreibung": `
<li>Groß oder klein? beim (s)chwimmen · etwas (s)chönes · wir (s)chwimmen gern || beim <b>S</b>chwimmen · etwas <b>S</b>chönes · wir <b>s</b>chwimmen (hier ist es ein Verb)</li>
<li>s, ss oder ß? Flu_ · Stra_e · Gra_ · gro_ · e_en || Flu<b>ss</b> · Stra<b>ß</b>e · Gra<b>s</b> (Gräser) · gro<b>ß</b> · e<b>ss</b>en</li>
<li>das oder dass? „Ich weiß, ___ du recht hast.“ · „Das Rad, ___ dort steht, ist neu.“ || <b>dass</b> (nicht ersetzbar) · <b>das</b> (welches)</li>
<li>Unter welcher Form schlägst du nach? lief · Häuser · größer || laufen · Haus · groß</li>
<li>ie oder i? sp_len · K_no · Br_f · T_ger || sp<b>ie</b>len · K<b>i</b>no · Br<b>ie</b>f · T<b>i</b>ger (Ausnahmen merken!)</li>
<li class="plus">Finde die drei Fehler: „Ich hoffe das du morgen zum spielen kommst, es gibt etwas leckeres.“ || „Ich hoffe, <b>dass</b> du morgen zum <b>Spielen</b> kommst, es gibt etwas <b>Leckeres</b>.“</li>`,

"deutsch.grammatik": `
<li>Bestimme die Wortarten: „Mit seinem Freund spielt er im Park.“ || Mit (Präposition) · seinem (Pronomen) · Freund (Nomen) · spielt (Verb) · er (Pronomen) · im (Präposition + Artikel) · Park (Nomen)</li>
<li>Setze „ich laufe“ ins Präteritum, Perfekt und Futur. || ich lief · ich bin gelaufen · ich werde laufen</li>
<li>In welchem Fall steht das unterstrichene Wort? „Ich schenke <u>meiner Schwester</u> ein Buch.“ || <b>Dativ</b> (Wem schenke ich ein Buch?)</li>
<li>Bestimme die Satzglieder: „Am Samstag besucht Lisa ihre Oma.“ || Am Samstag (Adverbiale der Zeit) · besucht (Prädikat) · Lisa (Subjekt) · ihre Oma (Akkusativobjekt)</li>
<li>Satzreihe oder Satzgefüge? „Wir bleiben drinnen, weil es regnet.“ · „Es regnet, aber wir gehen hinaus.“ || <b>Satzgefüge</b> (Nebensatz mit weil) · <b>Satzreihe</b> (zwei Hauptsätze)</li>
<li>Setze die Satzzeichen: Kommst du mit fragte Tom || <b>„</b>Kommst du mit<b>?“</b>, fragte Tom.</li>
<li class="plus">Bilde aus „frei“, „lesen“ und „Haus + Tür“ neue Wörter. Welcher Artikel gehört zu „Haustür“ und warum? || Freiheit · lesbar · <b>die</b> Haustür – das Grundwort „Tür“ bestimmt den Artikel.</li>`,

/* ======================= ENGLISCH ======================= */

"englisch.hoeren": `
<li>Frag nach dem Weg zum Bahnhof – höflich. || <b>Excuse me, how do I get to the station, please?</b></li>
<li>Was bedeutet: „Go straight on, then turn left. It's opposite the bank.“ || Geh geradeaus, dann biege links ab. Es ist gegenüber der Bank.</li>
<li>Frag nach dem Preis eines T-Shirts. || <b>How much is this T-shirt?</b></li>
<li>Erzähl in zwei Sätzen, was du gestern gemacht hast. || zum Beispiel: <b>Yesterday I played football with my friends. In the evening I watched a film.</b></li>
<li class="plus">Was tust du beim Hörverstehen, wenn du ein Wort nicht verstehst? || Weiterhören! Auf die <b>Schlüsselwörter</b> achten und aus dem Zusammenhang erschließen – nicht jedes Wort muss man verstehen.</li>`,

"englisch.lesen-schreiben": `
<li>Wie beginnst und beendest du eine E-Mail an einen Freund? || <b>Hi Tom,</b> / <b>Dear Tom,</b> … <b>Best wishes</b> / <b>See you soon,</b> + dein Name</li>
<li>Beschreibe dein Zimmer in zwei Sätzen. || zum Beispiel: <b>There is a big bed next to the window. There are two shelves with books and games.</b></li>
<li>Du findest im Wörterbuch „run (v)“. Was bedeutet das (v)? || <b>verb</b> – das Wort ist ein Verb. (n) steht für noun, (adj) für adjective.</li>
<li class="plus">Du liest einen Text über London. Wie findest du schnell, wann der Tower gebaut wurde? || <b>Scanning:</b> den Text nach „Tower“ und nach Jahreszahlen absuchen, nur dort genau lesen.</li>`,

"englisch.grammatik-e": `
<li>Present simple oder continuous? „Listen! The baby (cry).“ · „She (go) to school every day.“ || <b>is crying</b> · <b>goes</b></li>
<li>Verneine: „He likes fish.“ || <b>He doesn't like fish.</b> (nach doesn't kein -s)</li>
<li>Setze ins past simple: go · see · buy · stop || went · saw · bought · stopped</li>
<li>Verbessere: „I didn't saw the film.“ || <b>I didn't see the film.</b> – nach didn't kommt die Grundform.</li>
<li>Steigere: big · happy · expensive · good || bigger, the biggest · happier, the happiest · more expensive, the most expensive · better, the best</li>
<li>some oder any? „Have you got ___ milk?“ · „I've got ___ apples.“ || <b>any</b> (Frage) · <b>some</b> (bejaht)</li>
<li>at, on oder in? ___ Monday · ___ 7 o'clock · ___ summer · ___ my birthday || on · at · in · on</li>
<li class="plus">Bilde einen Satz mit going to: Plan für das Wochenende. || zum Beispiel: <b>I'm going to visit my grandparents on Saturday.</b></li>`,

"englisch.wortschatz": `
<li>Wie heißen die Schulfächer auf Englisch? Mathe · Deutsch · Geschichte · Turnen || maths · German · history · PE</li>
<li>Übersetze: Onkel · Cousine · Nachbar || uncle · cousin · neighbour</li>
<li>Nenne fünf englische Wörter für Essen und Trinken. || zum Beispiel: bread, cheese, vegetables, chicken, orange juice</li>
<li>Was heißt: „turn right at the traffic lights“? || bei der Ampel rechts abbiegen</li>
<li class="plus">Beschreibe das Wetter und was du anziehst: Es ist kalt und es schneit. || <b>It's cold and it's snowing. I'm wearing a warm jacket, a hat and gloves.</b></li>`
});
