/* Lernstoff und Übungen 1. Schulstufe (Volksschule)
   Schlüssel "<fach>.<thema>". Lernstoff = HTML in einfacher Sprache (zum Vorlesen gedacht).
   Übungen: <li>Aufgabe || Lösung</li>, <li class="plus"> = Profi-Aufgabe. */
window.LERN = Object.assign(window.LERN || {}, {

"deutsch.laute": `
<h4>Laute und Buchstaben</h4>
<p>Jedes Wort besteht aus <b>Lauten</b>. Wenn du ein Wort ganz langsam sprichst, hörst du sie: M – a – u – s. Für jeden Laut gibt es einen <b>Buchstaben</b>. Jeden Buchstaben gibt es <b>groß</b> und <b>klein</b>: M m, A a.</p>
<div class="merk"><b>Selbstlaute</b> (Vokale) klingen von allein, du kannst sie lang singen: <b>a, e, i, o, u</b>. Alle anderen Buchstaben heißen <b>Mitlaute</b> (Konsonanten).</div>
<h4>Silben klatschen</h4>
<p>Wörter haben <b>Silben</b>. Sprich das Wort und klatsche bei jeder Silbe: Ba – na – ne (3 Silben), Hund (1 Silbe). In jeder Silbe steckt ein Selbstlaut.</p>
<h4>Reimwörter</h4>
<p>Wörter reimen sich, wenn das <b>Ende gleich klingt</b>: Haus – Maus, Hose – Rose, Hand – Sand.</p>
<h4>Das ABC</h4>
<p>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z – im ABC steht jeder Buchstabe an seinem Platz. Dazu kommen noch <b>Ä, Ö, Ü</b> und <b>ß</b>.</p>
<div class="tipp">Spiel: „Ich sehe was, das beginnt mit <b>T</b>!“ – Tisch, Tasse, Teddy …</div>`,

"deutsch.lesen": `
<h4>So lernst du lesen</h4>
<ol><li>Schau dir den Buchstaben an und sprich den <b>Laut</b>: M – mmm.</li>
<li>Ziehe die Laute zusammen: <b>Mmm-aaa</b> → Ma.</li>
<li>Aus Silben werden Wörter: Ma – ma → <b>Mama</b>.</li>
<li>Aus Wörtern werden Sätze: <b>Mama malt.</b></li></ol>
<div class="tipp">Fahre mit dem Finger unter der Zeile mit. So verrutschst du nicht.</div>
<h4>Verstehen, was du liest</h4>
<p>Frag dich nach dem Lesen: <b>Wer</b> kommt vor? <b>Was</b> passiert? <b>Wo</b> ist es? Wenn du die Antwort nicht weißt, lies den Satz noch einmal.</p>
<div class="merk">Lies jeden Tag ein bisschen – dann wird es jeden Tag leichter!</div>`,

"deutsch.woerter": `
<h4>Namenwörter (Nomen)</h4>
<p>Namenwörter sind Wörter für <b>Menschen, Tiere, Pflanzen und Dinge</b>: Kind, Hund, Blume, Tisch. Man kann sie anfassen oder sehen. <b>Namenwörter schreibt man groß.</b></p>
<h4>Der, die, das</h4>
<p>Vor ein Namenwort passt ein <b>Begleiter</b> (Artikel): <b>der</b> Hund, <b>die</b> Katze, <b>das</b> Haus. Wenn du nicht sicher bist, sprich es laut – meistens hörst du, was richtig klingt.</p>
<h4>Gegenteile</h4>
<p>groß – klein · laut – leise · warm – kalt · schnell – langsam · hell – dunkel</p>
<h4>Sätze</h4>
<p>Ein Satz beginnt mit einem <b>großen Buchstaben</b>. Am Ende steht ein Satzzeichen:</p>
<table><tr><th>Satzzeichen</th><th>wofür</th><th>Beispiel</th></tr>
<tr><td><b>.</b> Punkt</td><td>Aussage</td><td>Ich spiele.</td></tr>
<tr><td><b>?</b> Fragezeichen</td><td>Frage</td><td>Spielst du mit?</td></tr>
<tr><td><b>!</b> Rufzeichen</td><td>Ausruf, Befehl</td><td>Komm her!</td></tr></table>`,

"deutsch.sprechen": `
<h4>Gut sprechen</h4>
<ul><li>Sprich <b>laut</b> und <b>deutlich</b>.</li><li>Sprich in <b>ganzen Sätzen</b>: „Ich habe einen Hund“ statt nur „Hund“.</li><li>Schau die Person an, mit der du sprichst.</li></ul>
<h4>Gut zuhören</h4>
<ul><li>Sei leise, wenn jemand spricht.</li><li>Lass andere <b>ausreden</b>.</li><li>Frag nach, wenn du etwas nicht verstanden hast.</li></ul>
<h4>Der Reihe nach erzählen</h4>
<div class="bsp"><b>Zuerst</b> sind wir in den Park gegangen. <b>Dann</b> haben wir Eis gegessen. <b>Zum Schluss</b> sind wir nach Hause gefahren.</div>
<div class="merk">Zauberwörter: <b>bitte</b>, <b>danke</b>, <b>Entschuldigung</b>.</div>`,

"mathe.zahlen": `
<h4>Zahlen bis 20</h4>
<p>0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20</p>
<p>Zahlen sagen, <b>wie viele</b> es sind. Zähle mit dem Finger mit und tippe jedes Ding nur einmal an.</p>
<h4>Größer, kleiner, gleich</h4>
<p><b>7 &gt; 4</b> heißt: 7 ist größer als 4. <b>3 &lt; 5</b> heißt: 3 ist kleiner als 5. <b>6 = 6</b> heißt: gleich viel.</p>
<div class="tipp">Das Krokodil frisst immer die größere Zahl: Das offene Maul zeigt zur größeren Zahl.</div>
<h4>Nachbarn</h4>
<p>Der <b>Vorgänger</b> kommt davor (minus 1), der <b>Nachfolger</b> danach (plus 1): 7 – <b>8</b> – 9.</p>
<h4>Zehner und Einer</h4>
<p>14 sind <b>1 Zehner</b> und <b>4 Einer</b>. 20 sind 2 Zehner.</p>
<h4>Zahlen zerlegen</h4>
<p>Die 6 kann man zerlegen: 0 + 6, 1 + 5, 2 + 4, 3 + 3, 4 + 2, 5 + 1, 6 + 0.</p>`,

"mathe.plusminus": `
<h4>Plus und Minus</h4>
<p><b>Plus (+)</b> heißt: dazugeben. <b>Minus (−)</b> heißt: wegnehmen.</p>
<div class="bsp">3 Äpfel + 2 Äpfel = 5 Äpfel · 5 Äpfel − 2 Äpfel = 3 Äpfel</div>
<h4>Die Zehnerfreunde</h4>
<p>Diese Paare ergeben zusammen 10: <b>1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5</b>. Lerne sie auswendig!</p>
<h4>Über die 10 rechnen</h4>
<pre class="calc">8 + 5
8 + 2 = 10   (bis zur 10)
10 + 3 = 13  (den Rest dazu)</pre>
<pre class="calc">13 − 5
13 − 3 = 10  (bis zur 10)
10 − 2 = 8   (den Rest weg)</pre>
<h4>Verdoppeln und Halbieren</h4>
<p>Verdoppeln: 4 + 4 = 8. Halbieren: Die Hälfte von 8 ist 4.</p>
<div class="merk">Tauschaufgabe: 3 + 5 = 5 + 3. Beim Plus darfst du tauschen – das ist oft leichter!</div>`,

"mathe.geometrie": `
<h4>Flächen</h4>
<table><tr><th>Form</th><th>so sieht sie aus</th></tr>
<tr><td><b>Kreis</b></td><td>ganz rund, keine Ecken</td></tr>
<tr><td><b>Dreieck</b></td><td>3 Ecken, 3 Seiten</td></tr>
<tr><td><b>Quadrat</b></td><td>4 Ecken, 4 gleich lange Seiten</td></tr>
<tr><td><b>Rechteck</b></td><td>4 Ecken, 2 lange und 2 kurze Seiten</td></tr></table>
<h4>Körper</h4>
<p><b>Kugel</b> (Ball) · <b>Würfel</b> (Spielwürfel) · <b>Quader</b> (Schachtel) · <b>Zylinder</b> (Dose)</p>
<h4>Wo ist es?</h4>
<p>Lagewörter: <b>oben – unten</b>, <b>links – rechts</b>, <b>vor – hinter</b>, <b>auf – unter</b>, <b>neben</b>, <b>in</b>.</p>
<div class="bsp">Die Katze sitzt <b>auf</b> dem Tisch. Der Hund liegt <b>unter</b> dem Tisch.</div>`,

"mathe.groessen": `
<h4>Unser Geld: der Euro</h4>
<p><b>Münzen:</b> 1 c, 2 c, 5 c, 10 c, 20 c, 50 c, 1 €, 2 €.<br><b>Scheine:</b> 5 €, 10 €, 20 €, 50 €, 100 € …</p>
<div class="merk">100 Cent sind 1 Euro.</div>
<h4>Die Uhr</h4>
<p>Der <b>kleine Zeiger</b> zeigt die Stunde, der <b>große Zeiger</b> die Minuten.</p>
<ul><li>Großer Zeiger oben auf der <b>12</b>: volle Stunde, z. B. 3 Uhr.</li><li>Großer Zeiger unten auf der <b>6</b>: halbe Stunde, z. B. halb 4.</li></ul>
<h4>Die Woche</h4>
<p>Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag – eine Woche hat <b>7 Tage</b>.</p>
<h4>Länger oder kürzer?</h4>
<p>Lege Dinge nebeneinander, damit du sie vergleichen kannst. Du kannst auch mit Händen, Füßen oder Büroklammern messen.</p>`,

"mathe.sachrechnen": `
<h4>Rechengeschichten</h4>
<ol><li>Lies oder hör die Geschichte genau.</li><li>Was ist die <b>Frage</b>?</li><li>Kommt etwas <b>dazu</b> (plus) oder geht etwas <b>weg</b> (minus)?</li><li>Rechne und sag die <b>Antwort</b> im ganzen Satz.</li></ol>
<div class="bsp">Im Bus sitzen 6 Kinder. 3 Kinder steigen ein. Wie viele sitzen jetzt im Bus?<br>Rechnung: 6 + 3 = 9 · Antwort: Jetzt sitzen 9 Kinder im Bus.</div>
<h4>Zahlenreihen</h4>
<p>Schau, wie sich die Zahlen verändern: 2, 4, 6, 8 … – immer <b>2 mehr</b>, also kommt 10.</p>`,

"sachunterricht.natur": `
<h4>Tiere</h4>
<p><b>Haustiere</b> leben bei uns: Hund, Katze, Hamster. <b>Bauernhoftiere</b>: Kuh, Schwein, Schaf, Pferd, Huhn. <b>Waldtiere</b>: Reh, Fuchs, Eichhörnchen, Igel.</p>
<table><tr><th>Tier</th><th>Tierkind</th></tr>
<tr><td>Kuh</td><td>Kalb</td></tr><tr><td>Pferd</td><td>Fohlen</td></tr><tr><td>Schaf</td><td>Lamm</td></tr>
<tr><td>Schwein</td><td>Ferkel</td></tr><tr><td>Huhn</td><td>Küken</td></tr><tr><td>Reh</td><td>Kitz</td></tr><tr><td>Frosch</td><td>Kaulquappe</td></tr></table>
<h4>Pflanzen</h4>
<p>Eine Pflanze hat <b>Wurzel</b> (in der Erde), <b>Stängel</b>, <b>Blätter</b> und eine <b>Blüte</b>. Sie braucht <b>Wasser, Licht, Luft und Erde</b>.</p>`,

"sachunterricht.mensch": `
<h4>Mein Körper</h4>
<p>Kopf, Hals, Bauch, Rücken, Arme, Hände, Beine, Füße. Am Kopf: Augen, Ohren, Nase, Mund.</p>
<h4>Die fünf Sinne</h4>
<table><tr><th>Sinn</th><th>womit?</th></tr>
<tr><td>sehen</td><td>Augen</td></tr><tr><td>hören</td><td>Ohren</td></tr><tr><td>riechen</td><td>Nase</td></tr><tr><td>schmecken</td><td>Zunge</td></tr><tr><td>fühlen</td><td>Haut</td></tr></table>
<h4>Gesund bleiben</h4>
<ul><li>Viel <b>Wasser</b> trinken, <b>Obst und Gemüse</b> essen – Süßes nur ein bisschen.</li><li><b>Zähne putzen</b> am Morgen und am Abend.</li><li><b>Hände waschen</b> vor dem Essen und nach dem WC.</li><li>Viel <b>bewegen</b> und genug <b>schlafen</b>.</li></ul>`,

"sachunterricht.zeit": `
<h4>Die vier Jahreszeiten</h4>
<table><tr><th>Jahreszeit</th><th>Was passiert?</th></tr>
<tr><td>Frühling</td><td>Blumen blühen, Vögel bauen Nester</td></tr>
<tr><td>Sommer</td><td>heiß, Ferien, baden gehen</td></tr>
<tr><td>Herbst</td><td>bunte Blätter fallen, Äpfel werden reif</td></tr>
<tr><td>Winter</td><td>kalt, Schnee, Weihnachten</td></tr></table>
<h4>Der Tag</h4>
<p><b>Morgen</b> (aufstehen, frühstücken) → <b>Mittag</b> (Mittagessen) → <b>Abend</b> (Zähne putzen) → <b>Nacht</b> (schlafen).</p>
<h4>Gestern, heute, morgen</h4>
<p>Wenn heute Dienstag ist, war <b>gestern</b> Montag und <b>morgen</b> ist Mittwoch.</p>`,

"sachunterricht.raum": `
<h4>Sicher über die Straße</h4>
<ol><li>Am <b>Gehsteigrand</b> stehen bleiben.</li><li>Schauen: <b>links – rechts – links</b>.</li><li>Erst gehen, wenn kein Auto kommt – nicht laufen!</li></ol>
<div class="merk">Bei <b>Rot</b> stehen, bei <b>Grün</b> gehen – und trotzdem schauen!</div>
<p>Am sichersten gehst du über die Straße am <b>Zebrastreifen</b> oder an der <b>Ampel</b>. Nie zwischen parkenden Autos hinaus – dort sieht man dich nicht.</p>
<h4>Gut sichtbar</h4>
<p>Im Herbst und Winter ist es früh dunkel: <b>helle Kleidung</b> und <b>Reflektoren</b> anziehen. Beim Roller- und Radfahren immer einen <b>Helm</b> tragen.</p>
<div class="tipp">Lerne deine Adresse und eine Telefonnummer deiner Eltern auswendig.</div>`,

"sachunterricht.gemeinschaft": `
<h4>Meine Familie</h4>
<p>Mama, Papa, Geschwister, Oma, Opa, Tante, Onkel, Cousin und Cousine. Jede Familie ist anders – und jede ist richtig.</p>
<h4>Regeln</h4>
<p>Regeln helfen, dass es allen gut geht: Wir helfen einander. Wir lassen andere ausreden. Wir räumen auf. Wir tun niemandem weh.</p>
<h4>Berufe</h4>
<p>Feuerwehr löscht Brände · Ärztin hilft Kranken · Bäcker backt Brot · Briefträgerin bringt Post · Polizist sorgt für Sicherheit.</p>
<h4>Feste im Jahr</h4>
<p>Fasching (Februar) · Ostern (März/April) · Martinsfest (11. November) · Nikolaus (6. Dezember) · Weihnachten (24. Dezember) – und dein <b>Geburtstag</b>!</p>`,

"englisch.hoeren": `
<h4>Hello!</h4>
<table><tr><th>Englisch</th><th>Deutsch</th></tr>
<tr><td>Hello! / Hi!</td><td>Hallo!</td></tr><tr><td>Goodbye! / Bye!</td><td>Auf Wiedersehen! / Tschüss!</td></tr>
<tr><td>What's your name? – My name is …</td><td>Wie heißt du? – Ich heiße …</td></tr>
<tr><td>How old are you? – I'm six.</td><td>Wie alt bist du? – Ich bin sechs.</td></tr>
<tr><td>How are you? – I'm fine.</td><td>Wie geht's? – Mir geht's gut.</td></tr>
<tr><td>Thank you! · Please · Sorry!</td><td>Danke! · Bitte · Entschuldigung!</td></tr></table>
<h4>In der Klasse</h4>
<p><b>Stand up!</b> Steh auf! · <b>Sit down!</b> Setz dich! · <b>Listen!</b> Hör zu! · <b>Look!</b> Schau!</p>
<div class="tipp">Sing mit: „Head, shoulders, knees and toes“ – und zeig dabei auf die Körperteile.</div>`,

"englisch.wortschatz": `
<h4>Colours – Farben</h4><p>red rot · blue blau · yellow gelb · green grün · black schwarz · white weiß · pink rosa · orange orange · brown braun</p>
<h4>Numbers – Zahlen</h4><p>one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve</p>
<h4>Animals – Tiere</h4><p>dog Hund · cat Katze · mouse Maus · horse Pferd · bird Vogel · fish Fisch · cow Kuh · pig Schwein · rabbit Kaninchen</p>
<h4>My body – Körper</h4><p>head Kopf · eye Auge · ear Ohr · nose Nase · mouth Mund · hand Hand · foot Fuß</p>
<h4>Family – Familie</h4><p>mother, father, sister, brother, grandma, grandpa</p>`,

"musik.musik-t": `
<h4>Musik hören und machen</h4>
<p>Musik kann <b>laut</b> (forte) oder <b>leise</b> (piano) sein, <b>hoch</b> oder <b>tief</b>, <b>schnell</b> oder <b>langsam</b>.</p>
<h4>Instrumente</h4>
<table><tr><th>So spielt man</th><th>Beispiele</th></tr>
<tr><td>schlagen</td><td>Trommel, Triangel, Xylophon</td></tr><tr><td>blasen</td><td>Flöte, Trompete</td></tr>
<tr><td>zupfen oder streichen</td><td>Gitarre, Geige</td></tr><tr><td>Tasten drücken</td><td>Klavier</td></tr></table>
<div class="tipp">Klatsche deinen Namen: Ma-ri-a (3 Klatscher), Tim (1 Klatscher). Das ist ein Rhythmus!</div>`,

"musik.kunst-t": `
<h4>Farben</h4>
<p>Die <b>Grundfarben</b> sind <b>Rot, Gelb und Blau</b>. Daraus kannst du mischen:</p>
<ul><li>Blau + Gelb = <b>Grün</b></li><li>Rot + Gelb = <b>Orange</b></li><li>Rot + Blau = <b>Lila</b></li></ul>
<div class="fig" data-g="farbmischen" data-a='{"v":"Lila"}'>Wo sich zwei Grundfarben treffen, entsteht eine neue Farbe.</div>
<p>Mit <b>Weiß</b> wird eine Farbe heller, mit <b>Schwarz</b> dunkler.</p>
<div class="fig" data-g="hell-dunkel">Ein bisschen Weiß macht die Farbe heller, ein bisschen Schwarz dunkler.</div>
<h4>Warm und kalt</h4>
<p><b>Rot, Orange und Gelb</b> sind <b>warme</b> Farben – wie Feuer und Sonne. <b>Blau</b> und <b>Türkis</b> sind <b>kalte</b> Farben – wie Wasser und Eis.</p>
<div class="fig" data-g="warm-kalt">Das gleiche Bild wirkt mit warmen Farben ganz anders als mit kalten.</div>
<h4>Basteln</h4>
<p>Schneiden, kleben, falten, kneten – aus Papier, Knete und Naturmaterial wie Blättern und Kastanien entstehen kleine Kunstwerke.</p>
<div class="merk">Nach dem Malen: Pinsel auswaschen und den Platz aufräumen.</div>`
});

window.LERN_UEB = Object.assign(window.LERN_UEB || {}, {
"deutsch.laute": `
<li>Mit welchem Laut beginnen diese Wörter? Mond ;; Sonne ;; Apfel || M ;; S ;; A</li>
<li>Klatsche die Silben: Tomate ;; Ball ;; Schokolade || To-ma-te (3) ;; Ball (1) ;; Scho-ko-la-de (4)</li>
<li>Finde ein Reimwort: Maus ;; Hose ;; Hand || zum Beispiel Haus ;; Rose ;; Sand</li>
<li>Welche Buchstaben sind Selbstlaute? || a, e, i, o, u</li>
<li class="plus">Welcher Laut ist in der Mitte von „Hut“? || Das <b>u</b>: H – u – t.</li>`,
"deutsch.lesen": `
<li>Lies: „Ma – ma“ ;; „Lo – ma“ ;; „Ro – se“ || Mama ;; Loma ;; Rose</li>
<li>„Tom hat einen roten Ball.“ Welche Farbe hat der Ball? || Rot.</li>
<li>„Die Katze schläft im Korb.“ Wo schläft die Katze? || Im Korb.</li>
<li class="plus">„Lena packt Badehose und Handtuch ein.“ Wohin geht Lena wohl? || Schwimmen – ins Bad oder an den See.</li>`,
"deutsch.woerter": `
<li>Der, die oder das? ___ Hund ;; ___ Sonne ;; ___ Auto || der Hund ;; die Sonne ;; das Auto</li>
<li>Welches Wort schreibt man groß: laufen, baum, schön? || <b>Baum</b> – es ist ein Namenwort.</li>
<li>Finde das Gegenteil: groß ;; laut ;; warm || klein ;; leise ;; kalt</li>
<li>Welches Satzzeichen fehlt? „Wie alt bist du_“ ;; „Ich bin sechs_“ || ? (Frage) ;; . (Aussage)</li>
<li class="plus">Schreib den Satz richtig: „der hund bellt“ || <b>Der Hund bellt.</b> – Satzanfang groß, Namenwort groß, Punkt am Ende.</li>`,
"deutsch.sprechen": `
<li>Nenne die drei Zauberwörter. || bitte, danke, Entschuldigung</li>
<li>Bring in die richtige Reihenfolge: „Dann haben wir gegessen.“ · „Zuerst sind wir aufgestanden.“ · „Zum Schluss sind wir spielen gegangen.“ || Zuerst sind wir aufgestanden. Dann haben wir gegessen. Zum Schluss sind wir spielen gegangen.</li>
<li>Was tust du, wenn jemand anderer spricht? || Zuhören und ausreden lassen.</li>
<li class="plus">Erzähle in drei Sätzen von deinem Wochenende. Welche Wörter helfen dir? || zuerst – dann – zum Schluss</li>`,
"mathe.zahlen": `
<li>Welche Zahl kommt danach? 7 ;; 12 ;; 19 || 8 ;; 13 ;; 20</li>
<li>Setze &lt;, &gt; oder = : 5 _ 8 ;; 14 _ 11 ;; 9 _ 9 || 5 &lt; 8 ;; 14 &gt; 11 ;; 9 = 9</li>
<li>Zerlege die 8 auf drei Arten. || zum Beispiel 4 + 4, 5 + 3, 6 + 2 (auch 7 + 1, 8 + 0)</li>
<li>Wie viele Zehner und Einer hat 17? || 1 Zehner und 7 Einer</li>
<li class="plus">Ich bin eine Zahl zwischen 10 und 20. Ich habe 5 Einer. Wer bin ich? || <b>15</b></li>`,
"mathe.plusminus": `
<li>Rechne: 4 + 3 ;; 9 − 5 ;; 6 + 4 || 7 ;; 4 ;; 10</li>
<li>Rechne: 12 + 5 ;; 18 − 3 ;; 15 + 4 || 17 ;; 15 ;; 19</li>
<li>Rechne über die 10: 8 + 5 ;; 7 + 6 ;; 13 − 4 || 13 ;; 13 ;; 9</li>
<li>Ergänze: 6 + _ = 10 ;; 14 + _ = 20 || 4 ;; 6</li>
<li class="plus">Welche zwei gleichen Zahlen ergeben zusammen 16? || 8 + 8 = 16</li>`,
"mathe.geometrie": `
<li>Wie viele Ecken? Dreieck ;; Quadrat ;; Kreis || 3 ;; 4 ;; 0</li>
<li>Welcher Körper? Ball ;; Schachtel ;; Dose || Kugel ;; Quader ;; Zylinder</li>
<li>Wie geht das Muster weiter? ● ▲ ● ▲ ● … || ▲</li>
<li class="plus">Wie viele Dreiecke entstehen, wenn du ein Quadrat einmal schräg von Ecke zu Ecke durchschneidest? || <b>2</b> Dreiecke.</li>`,
"mathe.groessen": `
<li>Wie viel Euro? 2 € + 2 € + 1 € ;; 5 € + 5 € || 5 € ;; 10 €</li>
<li>Großer Zeiger auf 12, kleiner auf 7. Wie spät ist es? || 7 Uhr</li>
<li>Welcher Tag kommt nach Freitag? || Samstag</li>
<li class="plus">Du hast 10 €. Ein Buch kostet 7 €. Wie viel bleibt dir? || 10 − 7 = <b>3 €</b></li>`,
"mathe.sachrechnen": `
<li>Lisa hat 5 Muscheln, Max gibt ihr 4 dazu. Wie viele hat Lisa jetzt? || 5 + 4 = 9 Muscheln</li>
<li>Auf dem Teller liegen 9 Kekse. 3 werden gegessen. Wie viele bleiben? || 9 − 3 = 6 Kekse</li>
<li>Wie geht es weiter? 5, 10, 15, … || 20</li>
<li class="plus">Tom hat 8 Autos, Ben hat 3 weniger. Wie viele haben beide zusammen? || Ben: 8 − 3 = 5. Zusammen: 8 + 5 = <b>13</b> Autos.</li>`,
"sachunterricht.natur": `
<li>Wie heißen die Tierkinder? Kuh ;; Schaf ;; Pferd || Kalb ;; Lamm ;; Fohlen</li>
<li>Nenne drei Waldtiere. || zum Beispiel Reh, Fuchs, Eichhörnchen, Igel, Specht</li>
<li>Was braucht eine Pflanze zum Wachsen? || Wasser, Licht, Luft und Erde</li>
<li class="plus">Warum hat eine Pflanze Wurzeln? || Sie halten die Pflanze in der Erde fest und holen Wasser aus dem Boden.</li>`,
"sachunterricht.mensch": `
<li>Womit riechst du? ;; Womit hörst du? || Mit der Nase ;; Mit den Ohren</li>
<li>Nenne zwei gesunde Jausen. || zum Beispiel Apfel, Karotte, Vollkornbrot, Joghurt</li>
<li>Wann wäschst du dir die Hände? || Vor dem Essen, nach dem WC, nach dem Spielen draußen</li>
<li class="plus">Warum soll man Süßes nur selten essen? || Zucker schadet den Zähnen und macht nicht lange satt.</li>`,
"sachunterricht.zeit": `
<li>Nenne die vier Jahreszeiten der Reihe nach. || Frühling, Sommer, Herbst, Winter</li>
<li>Wann fallen die bunten Blätter? || Im Herbst</li>
<li>Heute ist Mittwoch. Was war gestern, was ist morgen? || Gestern Dienstag, morgen Donnerstag</li>
<li class="plus">Wie viele Tage hat eine Woche, und wie viele davon sind Schultage? || 7 Tage, davon 5 Schultage (Montag bis Freitag)</li>`,
"sachunterricht.raum": `
<li>Wie schaust du, bevor du über die Straße gehst? || links – rechts – links</li>
<li>Was bedeuten Rot und Grün bei der Fußgängerampel? || Rot: stehen. Grün: gehen (und trotzdem schauen).</li>
<li>Was ziehst du an, wenn es draußen dunkel ist? || Helle Kleidung und Reflektoren</li>
<li class="plus">Warum gehst du nicht zwischen parkenden Autos auf die Straße? || Die Autofahrer können dich nicht sehen, weil du kleiner als die Autos bist.</li>`,
"sachunterricht.gemeinschaft": `
<li>Wer ist der Vater deiner Mama? || Dein Opa</li>
<li>Nenne zwei Regeln für die Klasse. || zum Beispiel: aufzeigen, andere ausreden lassen, einander helfen, aufräumen</li>
<li>Wer bringt die Briefe? ;; Wer backt das Brot? || Briefträgerin/Briefträger ;; Bäckerin/Bäcker</li>
<li class="plus">Welche Feste feiert ihr in deiner Familie? Erzähle von einem. || Eigene Antwort – zum Beispiel Weihnachten, Ostern, Zuckerfest, Geburtstag.</li>`,
"englisch.hoeren": `
<li>Wie sagst du auf Englisch: Hallo! ;; Danke! || Hello! ;; Thank you!</li>
<li>Antworte: What's your name? || My name is … (dein Name)</li>
<li>Was bedeutet „Sit down!“? || Setz dich!</li>
<li class="plus">Antworte auf Englisch: How old are you? || I'm six. / I'm seven.</li>`,
"englisch.wortschatz": `
<li>Wie heißen die Farben auf Englisch? rot ;; blau ;; gelb || red ;; blue ;; yellow</li>
<li>Zähle auf Englisch bis fünf. || one, two, three, four, five</li>
<li>Was ist „dog“ ;; „cat“? || Hund ;; Katze</li>
<li class="plus">Zeig und sag: head ;; nose ;; hand || Kopf ;; Nase ;; Hand</li>`,
"musik.musik-t": `
<li>Klatsche deinen Namen in Silben. Wie oft klatschst du? || Eigene Antwort – zum Beispiel Le-na: 2-mal.</li>
<li>Wie spielt man Trommel ;; Flöte ;; Gitarre? || schlagen ;; blasen ;; zupfen</li>
<li>Was ist das Gegenteil von laut? ;; von hoch? || leise ;; tief</li>
<li class="plus">Singe ein Lied einmal laut und einmal leise. Wie heißen laut und leise in der Musik? || forte (laut) und piano (leise)</li>`,
"musik.kunst-t": `
<li>Nenne die drei Grundfarben. || Rot, Gelb, Blau</li>
<li>Was entsteht aus Blau und Gelb? ;; aus Rot und Gelb? || Grün ;; Orange</li>
<li>Wie machst du eine Farbe heller? || Weiß dazumischen</li>
<li class="plus">Male ein Bild nur mit warmen Farben. Welche nimmst du? || Rot, Orange, Gelb (und ihre Mischungen)</li>`
});
