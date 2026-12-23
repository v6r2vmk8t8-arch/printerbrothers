/* Lernstoff und Übungen 2. Schulstufe (Volksschule)
   Schlüssel "<fach>.<thema>". Lernstoff = HTML in einfacher Sprache.
   Übungen: <li>Aufgabe || Lösung</li>, <li class="plus"> = Profi-Aufgabe. */
window.LERN = Object.assign(window.LERN || {}, {

"deutsch.lesen": `
<h4>Gut lesen</h4>
<p>In der 2. Klasse liest du schon <b>ganze Geschichten</b>. Lies zuerst den Titel und schau dir die Bilder an: Worum könnte es gehen?</p>
<ol><li>Lies den Text einmal ganz durch.</li>
<li>Kläre Wörter, die du nicht kennst (fragen oder nachschlagen).</li>
<li>Beantworte die Fragen: <b>Wer? Was? Wo? Wann? Warum?</b></li></ol>
<div class="tipp">Lies laut vor – mit Betonung! Bei einem Punkt machst du eine kleine Pause, bei einem Fragezeichen geht die Stimme nach oben.</div>
<div class="merk">Manche Antworten stehen nicht direkt im Text. Dann musst du <b>mitdenken</b>: Was ist wohl passiert?</div>`,

"deutsch.schreiben": `
<h4>Eine Geschichte schreiben</h4>
<p>Eine gute Geschichte hat drei Teile:</p>
<ul><li><b>Anfang</b> (Einleitung): Wer? Wo? Wann?</li>
<li><b>Mitte</b> (Hauptteil): Was passiert? Hier wird es spannend!</li>
<li><b>Schluss</b>: Wie geht es aus?</li></ul>
<div class="tipp">Fang nicht jeden Satz mit „Dann“ an. Nimm auch: <b>Plötzlich, Danach, Später, Zum Schluss</b>.</div>
<h4>Satzzeichen</h4>
<p>Am Ende eines Satzes steht ein <b>Punkt</b> (.), nach einer Frage ein <b>Fragezeichen</b> (?) und nach einem Ausruf oder Befehl ein <b>Rufzeichen</b> (!). Nach dem Satzzeichen schreibst du <b>groß</b> weiter.</p>
<h4>Einen Brief schreiben</h4>
<p>Oben rechts: <b>Ort und Datum</b>. Dann die <b>Anrede</b> (Liebe Oma,), der Text, ein <b>Gruß</b> (Viele liebe Grüße) und deine <b>Unterschrift</b>.</p>`,

"deutsch.rechtschreibung": `
<h4>Groß oder klein?</h4>
<p><b>Groß</b> schreibst du: Namenwörter (Nomen), Namen und das erste Wort im Satz. Alles andere schreibst du <b>klein</b>.</p>
<h4>Verlängern hilft!</h4>
<p>Am Wortende hörst du oft nicht, ob <b>b oder p</b>, <b>d oder t</b>, <b>g oder k</b> kommt. Verlängere das Wort:</p>
<table><tr><th>kurz</th><th>verlängert</th><th>also</th></tr>
<tr><td>Hun?</td><td>die Hun<b>d</b>e</td><td>Hund</td></tr>
<tr><td>Zu?</td><td>die Zü<b>g</b>e</td><td>Zug</td></tr>
<tr><td>Sta?</td><td>die Stä<b>b</b>e</td><td>Stab</td></tr></table>
<h4>Doppelte Mitlaute</h4>
<p>Nach einem <b>kurzen</b> Selbstlaut kommen oft zwei Mitlaute: Ball, Sonne, Mutter, Teller. Sprich langsam und hör genau hin!</p>
<div class="merk">Wörter mit <b>ie</b> sprichst du mit langem i: Biene, Brief, Spiel, Tier.</div>`,

"deutsch.sprache": `
<h4>Die drei wichtigsten Wortarten</h4>
<table><tr><th>Wortart</th><th>Was ist das?</th><th>Beispiele</th></tr>
<tr><td><b>Namenwort</b> (Nomen)</td><td>Menschen, Tiere, Dinge – groß!</td><td>der Hund, die Schule</td></tr>
<tr><td><b>Zeitwort</b> (Verb)</td><td>Was man tut</td><td>laufen, lesen, spielen</td></tr>
<tr><td><b>Eigenschaftswort</b> (Adjektiv)</td><td>Wie etwas ist</td><td>groß, rot, schnell</td></tr></table>
<h4>Einzahl und Mehrzahl</h4>
<p>ein Baum – viele <b>Bäume</b>, ein Kind – viele <b>Kinder</b>, eine Katze – viele <b>Katzen</b>.</p>
<h4>Zusammengesetzte Wörter</h4>
<p>Aus zwei Namenwörtern wird ein neues: <b>Schule + Tasche = Schultasche</b>. Der Begleiter richtet sich nach dem <b>letzten</b> Wort: die Tasche → <b>die</b> Schultasche.</p>
<div class="bsp">ich spiele – du spielst – er spielt – wir spielen</div>`,

"mathe.zahlen": `
<h4>Zahlen bis 100</h4>
<p>Jede Zahl besteht aus <b>Zehnern</b> (Z) und <b>Einern</b> (E): 47 = <b>4 Zehner</b> und <b>7 Einer</b>.</p>
<div class="bsp">●●●●●●●●●● ●●●●●●●●●● ●●●●●●●●●● ●●●●●●●●●● ●●●●●●● → 47</div>
<h4>Nachbarn und Vergleichen</h4>
<p>Die Nachbarn von 50 sind <b>49</b> und <b>51</b>. Die Nachbarzehner von 47 sind <b>40</b> und <b>50</b>.</p>
<p>Vergleiche zuerst die <b>Zehner</b>: 62 > 58, weil 6 Zehner mehr sind als 5 Zehner.</p>
<h4>Gerade und ungerade</h4>
<p><b>Gerade</b> Zahlen enden auf 0, 2, 4, 6, 8. <b>Ungerade</b> Zahlen enden auf 1, 3, 5, 7, 9.</p>
<div class="merk">Ergänzen zum Hunderter: 70 + <b>30</b> = 100, 45 + <b>55</b> = 100.</div>`,

"mathe.plusminus": `
<h4>Rechnen bis 100</h4>
<p>Rechne in Schritten – <b>zuerst die Zehner, dann die Einer</b>:</p>
<pre class="calc">35 + 24
35 + 20 = 55
55 +  4 = 59</pre>
<h4>Über den Zehner</h4>
<pre class="calc">47 + 6
47 + 3 = 50
50 + 3 = 53</pre>
<p>Beim Minus genauso: 52 − 5 → 52 − 2 = 50, 50 − 3 = <b>47</b>.</p>
<div class="tipp">Überprüfe mit der Umkehraufgabe: 53 − 6 = 47 ✔</div>`,

"mathe.einmaleins": `
<h4>Malnehmen ist schnelles Plus</h4>
<p>3 · 4 heißt: 3-mal die 4 → 4 + 4 + 4 = <b>12</b>.</p>
<h4>Kernaufgaben</h4>
<p>Diese Aufgaben helfen dir bei jeder Reihe: <b>1 ·, 2 ·, 5 ·, 10 ·</b>.</p>
<div class="bsp">7 · 6: Ich weiß 5 · 6 = 30, dazu 2 · 6 = 12 → <b>42</b></div>
<h4>Tauschaufgabe</h4>
<p>3 · 8 = 8 · 3 = 24. Du kannst tauschen – das Ergebnis bleibt gleich!</p>
<h4>Teilen (Dividieren)</h4>
<p>12 : 3 heißt: 12 gerecht auf 3 verteilen → jeder bekommt <b>4</b>. Denk an die Malrechnung: 3 · <b>4</b> = 12.</p>
<div class="merk">Übe jeden Tag eine Reihe – laut, beim Hüpfen oder als Lied!</div>`,

"mathe.groessen": `
<h4>Geld</h4>
<p>1 Euro (€) = <b>100 Cent</b> (c). Es gibt Münzen (1 c bis 2 €) und Scheine (5 €, 10 €, 20 €, 50 € …).</p>
<h4>Uhrzeit</h4>
<p>1 Stunde (h) = <b>60 Minuten</b> (min). Eine halbe Stunde = 30 min, eine Viertelstunde = 15 min.</p>
<p>Der <b>kurze</b> Zeiger zeigt die Stunden, der <b>lange</b> die Minuten.</p>
<h4>Längen</h4>
<p>1 Meter (m) = <b>100 Zentimeter</b> (cm). Kurze Dinge (Bleistift) misst du in cm, lange (Zimmer) in m.</p>
<h4>Kalender</h4>
<p>Ein Jahr hat <b>12 Monate</b>, eine Woche <b>7 Tage</b>, ein Tag <b>24 Stunden</b>.</p>
<div class="tipp">Lege mit Spielgeld Beträge: 1 € 50 c = 150 c.</div>`,

"mathe.geometrie": `
<h4>Flächen</h4>
<p><b>Quadrat</b>: 4 gleich lange Seiten, 4 Ecken. <b>Rechteck</b>: gegenüberliegende Seiten gleich lang. <b>Dreieck</b>: 3 Ecken. <b>Kreis</b>: keine Ecke.</p>
<h4>Körper</h4>
<table><tr><th>Körper</th><th>sieht aus wie</th></tr>
<tr><td><b>Würfel</b> (6 Flächen, 8 Ecken, 12 Kanten)</td><td>Spielwürfel</td></tr>
<tr><td><b>Quader</b></td><td>Schuhschachtel</td></tr>
<tr><td><b>Kugel</b></td><td>Ball</td></tr>
<tr><td><b>Zylinder</b></td><td>Dose</td></tr></table>
<h4>Spiegeln (Symmetrie)</h4>
<p>Eine Figur ist <b>symmetrisch</b>, wenn beide Hälften gleich aussehen, wenn du sie in der Mitte faltest: Herz, Schmetterling, der Buchstabe A.</p>`,

"mathe.sachrechnen": `
<h4>So löst du Sachaufgaben</h4>
<ol><li>Lies die Aufgabe <b>genau</b> – zweimal!</li>
<li>Was weißt du? Was ist gefragt? <b>Unterstreiche</b> die Zahlen.</li>
<li>Zeichne eine Skizze, wenn es hilft.</li>
<li>Rechne und schreib einen <b>Antwortsatz</b>.</li></ol>
<div class="bsp">4 Tische, an jedem sitzen 5 Kinder. → 4 · 5 = 20. <b>Antwort:</b> Es sind 20 Kinder.</div>
<div class="tipp">Wörter wie „zusammen“, „dazu“ heißen oft Plus. „Weg“, „übrig“ heißt oft Minus. „Je“, „jeder“ heißt oft Mal.</div>`,

"sachunterricht.natur": `
<h4>Tiere im Jahr</h4>
<p>Im Winter ist es kalt und es gibt wenig Futter. Manche Tiere halten <b>Winterschlaf</b> (Igel, Siebenschläfer), manche <b>Winterruhe</b> (Eichhörnchen, Bär), manche ziehen in den <b>Süden</b> (Schwalbe, Storch).</p>
<h4>Was fressen Tiere?</h4>
<p><b>Pflanzenfresser</b> (Kuh, Hase), <b>Fleischfresser</b> (Luchs, Katze), <b>Allesfresser</b> (Bär, Schwein, Mensch).</p>
<h4>Bäume bei uns</h4>
<p>Laubbäume: Eiche (Eichel), Kastanie, Buche (Bucheckern), Ahorn (Propeller-Samen). Nadelbäume: Fichte, Tanne, Kiefer, Lärche.</p>
<div class="merk">Die Lärche ist ein Nadelbaum, der im Herbst seine Nadeln verliert!</div>`,

"sachunterricht.mensch": `
<h4>Deine Zähne</h4>
<p><b>Schneidezähne</b> zum Abbeißen, <b>Eckzähne</b> zum Festhalten und Reißen, <b>Backenzähne</b> zum Zermahlen. Ab etwa 6 Jahren wachsen die bleibenden Zähne.</p>
<div class="tipp">Zähneputzen: 2-mal am Tag, 2 bis 3 Minuten, von Rot nach Weiß (vom Zahnfleisch zum Zahn).</div>
<h4>Gesund essen – die Ernährungspyramide</h4>
<p>Unten (viel): <b>Wasser</b>, dann <b>Obst und Gemüse</b>, dann Brot, Nudeln, Reis. Weiter oben (weniger): Milch, Fleisch, Fisch. Ganz oben (nur ein bisschen): <b>Süßes und Fettes</b>.</p>
<h4>Gefühle</h4>
<p>Freude, Traurigkeit, Wut, Angst – alle Gefühle sind in Ordnung. Wichtig ist, darüber zu <b>reden</b>.</p>`,

"sachunterricht.zeit": `
<h4>Das Jahr</h4>
<p>Jänner, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember – <b>12 Monate</b>.</p>
<table><tr><th>Jahreszeit</th><th>Monate</th></tr>
<tr><td>Frühling</td><td>März, April, Mai</td></tr>
<tr><td>Sommer</td><td>Juni, Juli, August</td></tr>
<tr><td>Herbst</td><td>September, Oktober, November</td></tr>
<tr><td>Winter</td><td>Dezember, Jänner, Februar</td></tr></table>
<h4>Früher und heute</h4>
<p>Früher gab es keinen Strom in jedem Haus, keine Waschmaschine und kein Handy. Man wusch mit der Hand, las bei Kerzenlicht und reiste mit Pferd und Kutsche.</p>
<div class="tipp">Frag Oma oder Opa: Wie war es, als sie so alt waren wie du?</div>`,

"sachunterricht.raum": `
<h4>Himmelsrichtungen</h4>
<p><b>N</b>orden, <b>O</b>sten, <b>S</b>üden, <b>W</b>esten. Merkspruch: „<b>N</b>ie <b>O</b>hne <b>S</b>eife <b>W</b>aschen“. Die Sonne geht im <b>Osten</b> auf und im <b>Westen</b> unter. Zu Mittag steht sie im <b>Süden</b>.</p>
<h4>Pläne lesen</h4>
<p>Ein Plan zeigt einen Ort <b>von oben</b>. Die <b>Legende</b> erklärt die Zeichen. Blau ist meist Wasser, Grün Wiese oder Wald.</p>
<h4>Unsere Stadt Wien</h4>
<p>Wien ist die <b>Hauptstadt von Österreich</b>. Durch Wien fließt die <b>Donau</b>. Bekannt sind der <b>Stephansdom</b>, das <b>Schloss Schönbrunn</b> und das <b>Riesenrad</b> im Prater.</p>
<div class="merk">Verkehrsmittel in Wien: U-Bahn, Bim (Straßenbahn), Bus, Zug.</div>`,

"sachunterricht.technik": `
<h4>Wie ein Forscher arbeiten</h4>
<ol><li><b>Frage</b>: Schwimmt ein Nagel?</li>
<li><b>Vermutung</b>: Ich glaube …</li>
<li><b>Versuch</b>: Ausprobieren!</li>
<li><b>Beobachten</b> und aufschreiben.</li></ol>
<h4>Schwimmen oder sinken?</h4>
<p>Holz, Korken und Plastik <b>schwimmen</b> meist. Steine, Nägel und Münzen <b>gehen unter</b>.</p>
<h4>Magnete</h4>
<p>Ein Magnet zieht Dinge aus <b>Eisen</b> an (Nagel, Büroklammer). Holz, Papier, Plastik und Glas zieht er nicht an.</p>
<h4>Wasser</h4>
<p>Bei 0 Grad wird Wasser zu <b>Eis</b>, bei 100 Grad kocht es und wird zu <b>Wasserdampf</b>.</p>`,

"englisch.hoeren": `
<h4>Wichtige Sätze</h4>
<table><tr><th>Englisch</th><th>Deutsch</th></tr>
<tr><td>Hello! What's your name?</td><td>Hallo! Wie heißt du?</td></tr>
<tr><td>My name is …</td><td>Ich heiße …</td></tr>
<tr><td>How old are you? – I'm eight.</td><td>Wie alt bist du? – Ich bin acht.</td></tr>
<tr><td>Stand up! – Sit down, please!</td><td>Steh auf! – Setz dich, bitte!</td></tr>
<tr><td>I like apples.</td><td>Ich mag Äpfel.</td></tr>
<tr><td>Thank you! – Sorry!</td><td>Danke! – Entschuldigung!</td></tr></table>
<div class="tipp">Englische Lieder und Reime helfen beim Merken – sing mit!</div>`,

"englisch.wortschatz": `
<h4>Wörter zu Themen</h4>
<p><b>Days</b>: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.</p>
<p><b>Family</b>: mum, dad, sister, brother, grandma, grandpa.</p>
<p><b>Clothes</b>: T-shirt, trousers, shoes, hat, jacket.</p>
<p><b>Home</b>: kitchen, bedroom, bathroom, garden, window, door.</p>
<p><b>Actions</b>: run, jump, swim, sing, read, write, eat, drink.</p>
<div class="merk">Die Wochentage schreibt man im Englischen immer <b>groß</b>: Monday.</div>`,

"musik.musik-t": `
<h4>Musik machen</h4>
<p>Musik kann <b>laut</b> (forte) oder <b>leise</b> (piano), <b>schnell</b> oder <b>langsam</b>, <b>hoch</b> oder <b>tief</b> sein.</p>
<h4>Instrumente</h4>
<p><b>Saiteninstrumente</b>: Geige, Gitarre, Harfe. <b>Blasinstrumente</b>: Flöte, Trompete. <b>Schlaginstrumente</b>: Trommel, Triangel, Xylophon. <b>Tasteninstrumente</b>: Klavier, Orgel.</p>
<div class="tipp">Wien ist eine Musikstadt: Mozart, Haydn, Beethoven und Johann Strauss haben hier gelebt und komponiert.</div>`,

"musik.kunst-t": `
<h4>Farben</h4>
<p>Die <b>Grundfarben</b> sind Rot, Gelb und Blau. Daraus mischst du: Blau + Gelb = <b>Grün</b>, Rot + Gelb = <b>Orange</b>, Rot + Blau = <b>Violett</b>.</p>
<div class="fig" data-g="farbmischen">Wo sich zwei Grundfarben treffen, entsteht eine Mischfarbe.</div>
<h4>Bilder und Künstler</h4>
<p>Ein <b>Porträt</b> zeigt einen Menschen, eine <b>Landschaft</b> die Natur, ein <b>Stillleben</b> Dinge wie Obst oder Blumen.</p>
<div class="fig" data-g="bildgattungen">Porträt, Landschaft und Stillleben – eigene Beispielbilder.</div>
<p>Der Wiener Künstler <b>Hundertwasser</b> malte bunte Häuser ohne gerade Linien.</p>
<div class="fig" data-g="hundertwasser">So könnte ein Haus im Stil von Hundertwasser aussehen.</div>
<div class="merk">Nach dem Malen: Pinsel auswaschen und den Platz aufräumen.</div>`
});

window.LERN_UEB = Object.assign(window.LERN_UEB || {}, {
"deutsch.lesen": `
<li>„Ben holt seinen Schirm, weil es regnet.“ Warum holt Ben den Schirm? || Weil es regnet.</li>
<li>„Am Montag geht Mia ins Hallenbad.“ Wann ;; wohin geht Mia? || Am Montag ;; ins Hallenbad</li>
<li>Lies den Satz mit der richtigen Betonung: „Kommst du mit?“ || Die Stimme geht am Ende nach oben – es ist eine Frage.</li>
<li class="plus">„Tim kommt nass und lachend nach Hause, die Badehose in der Hand.“ Was hat Tim gemacht? || Er war schwimmen.</li>`,
"deutsch.schreiben": `
<li>Welches Satzzeichen passt? Wie heißt du _ ;; Ich habe Hunger _ ;; Pass auf _ || ? ;; . ;; !</li>
<li>Nenne die drei Teile einer Geschichte. || Anfang, Mitte (Hauptteil), Schluss</li>
<li>Nenne zwei andere Satzanfänge statt „Dann“. || zum Beispiel Plötzlich, Danach, Später</li>
<li>Was steht oben rechts auf einem Brief? || Ort und Datum</li>
<li class="plus">Schreib einen Anfang für eine Geschichte über einen verlorenen Hund (Wer? Wo? Wann?). || zum Beispiel: Am Sonntag ging Lea mit ihrem Hund Bello im Park spazieren.</li>`,
"deutsch.rechtschreibung": `
<li>b oder p? Kor_ ;; d oder t? Hun_ ;; g oder k? Zu_ || Korb ;; Hund ;; Zug</li>
<li>Groß oder klein? (h/H)und ;; (s/S)pielen ;; (r/R)ot || Hund ;; spielen ;; rot</li>
<li>Ergänze ll, mm oder tt: Ba__ ;; So__e ;; Mu__er || Ball ;; Sonne ;; Mutter</li>
<li>i oder ie? Sp_l ;; T_r || Spiel ;; Tier</li>
<li class="plus">Warum schreibt man „Wald“ mit d? || Verlängert: die Wälder – man hört das d.</li>`,
"deutsch.sprache": `
<li>Welche Wortart? Haus ;; laufen ;; schnell || Namenwort ;; Zeitwort ;; Eigenschaftswort</li>
<li>Mehrzahl: Baum ;; Kind ;; Maus || Bäume ;; Kinder ;; Mäuse</li>
<li>Bilde ein zusammengesetztes Wort: Haus + Tür ;; Sonne + Schein || Haustür ;; Sonnenschein</li>
<li>Gegenteil: heiß ;; laut ;; alt || kalt ;; leise ;; jung (oder neu)</li>
<li class="plus">Setz ein: ich spiele – du ___ – er ___ || spielst; spielt</li>`,
"mathe.zahlen": `
<li>Wie viele Zehner und Einer? 47 ;; 80 ;; 9 || 4 Z 7 E ;; 8 Z 0 E ;; 0 Z 9 E</li>
<li>Nachbarzahlen: _ 50 _ ;; _ 79 _ || 49 und 51 ;; 78 und 80</li>
<li>&lt; oder &gt;? 62 _ 58 ;; 39 _ 93 || &gt; ;; &lt;</li>
<li>Ergänze auf 100: 70 ;; 45 || 30 ;; 55</li>
<li class="plus">Welche Zahl hat 6 Zehner und ist gerade und größer als 67? || 68</li>`,
"mathe.plusminus": `
<li>35 + 24 ;; 47 + 6 ;; 58 + 30 || 59 ;; 53 ;; 88</li>
<li>76 − 23 ;; 52 − 5 ;; 90 − 40 || 53 ;; 47 ;; 50</li>
<li>Ergänze: 38 + _ = 50 ;; 64 + _ = 70 || 12 ;; 6</li>
<li>Prüfe mit der Umkehraufgabe: 53 − 6 = 47 || 47 + 6 = 53 ✔</li>
<li class="plus">Ich denke mir eine Zahl, addiere 25 und erhalte 71. Welche Zahl? || 46</li>`,
"mathe.einmaleins": `
<li>3 · 4 ;; 5 · 6 ;; 7 · 2 || 12 ;; 30 ;; 14</li>
<li>6 · 7 ;; 8 · 8 ;; 9 · 3 || 42 ;; 64 ;; 27</li>
<li>12 : 3 ;; 20 : 5 ;; 18 : 2 || 4 ;; 4 ;; 9</li>
<li>Tauschaufgabe zu 3 · 8? || 8 · 3 = 24</li>
<li class="plus">24 Äpfel werden gerecht auf 4 Kinder verteilt. Wie viele bekommt jedes? || 6 Äpfel</li>`,
"mathe.groessen": `
<li>1 € = ? c ;; 1 h = ? min ;; 1 m = ? cm || 100 c ;; 60 min ;; 100 cm</li>
<li>Wie viele Minuten sind eine halbe Stunde ;; eine Viertelstunde? || 30 ;; 15</li>
<li>cm oder m? Bleistift ;; Turnsaal || cm ;; m</li>
<li>Wie viele Monate hat ein Jahr ;; Tage eine Woche? || 12 ;; 7</li>
<li class="plus">Es ist 3 Uhr. Wie spät ist es in 45 Minuten? || Viertel vor 4 (3:45)</li>`,
"mathe.geometrie": `
<li>Wie viele Ecken hat ein Dreieck ;; ein Quadrat ;; ein Kreis? || 3 ;; 4 ;; 0</li>
<li>Welcher Körper? Ball ;; Dose ;; Spielwürfel || Kugel ;; Zylinder ;; Würfel</li>
<li>Wie viele Flächen ;; Ecken hat ein Würfel? || 6 ;; 8</li>
<li>Ist der Buchstabe A symmetrisch? || Ja</li>
<li class="plus">Wie viele Kanten hat ein Würfel? || 12</li>`,
"mathe.sachrechnen": `
<li>Lisa hat 35 €. Sie kauft ein Buch um 12 €. Wie viel bleibt? || 23 €</li>
<li>5 Kinder haben je 4 Stifte. Wie viele Stifte sind es? || 20 Stifte</li>
<li>Wie geht es weiter? 20, 22, 24, … || 26, 28</li>
<li>Im Bus sitzen 28 Leute. 9 steigen aus, 5 steigen ein. Wie viele sind jetzt im Bus? || 24</li>
<li class="plus">Ein Eis kostet 2 €. Tom hat 15 €. Wie viele Eis kann er kaufen? Wie viel bleibt übrig? || 7 Eis, 1 € bleibt</li>`,
"sachunterricht.natur": `
<li>Welche Tiere halten Winterschlaf? || zum Beispiel Igel, Siebenschläfer, Fledermaus</li>
<li>Pflanzen-, Fleisch- oder Allesfresser? Kuh ;; Katze ;; Bär || Pflanzenfresser ;; Fleischfresser ;; Allesfresser</li>
<li>Welche Frucht hat die Eiche ;; die Buche? || Eichel ;; Buchecker</li>
<li>Nenne zwei Nadelbäume. || zum Beispiel Fichte, Tanne</li>
<li class="plus">Warum fliegen Schwalben im Herbst in den Süden? || Im Winter finden sie hier keine Insekten zum Fressen.</li>`,
"sachunterricht.mensch": `
<li>Wozu sind Schneidezähne ;; Backenzähne da? || zum Abbeißen ;; zum Zermahlen</li>
<li>Wie oft und wie lange putzt du die Zähne? || 2-mal am Tag, 2 bis 3 Minuten</li>
<li>Was steht ganz unten in der Ernährungspyramide? || Wasser (Getränke)</li>
<li>Nenne vier Gefühle. || zum Beispiel Freude, Traurigkeit, Wut, Angst</li>
<li class="plus">Was kannst du tun, wenn du wütend bist? || zum Beispiel tief atmen, bis 10 zählen, darüber reden</li>`,
"sachunterricht.zeit": `
<li>Welcher Monat kommt nach März ;; vor Dezember? || April ;; November</li>
<li>In welcher Jahreszeit liegt der Juli ;; der Jänner? || Sommer ;; Winter</li>
<li>Der wievielte Monat ist der Oktober? || der 10.</li>
<li>Womit hat man früher Licht gemacht? || mit Kerzen und Öllampen</li>
<li class="plus">Wie viele Monate sind es von Februar bis Mai? || 3 Monate</li>`,
"sachunterricht.raum": `
<li>Nenne die vier Himmelsrichtungen. || Norden, Osten, Süden, Westen</li>
<li>Wo geht die Sonne auf ;; unter? || im Osten ;; im Westen</li>
<li>Was erklärt die Legende auf einem Plan? || was die Zeichen bedeuten</li>
<li>Welcher Fluss fließt durch Wien? || die Donau</li>
<li class="plus">Zeichne deinen Schulweg als einfachen Plan. Was zeichnest du ein? || zum Beispiel Haus, Straßen, Kreuzungen, Ampeln, die Schule</li>`,
"sachunterricht.technik": `
<li>Schwimmt es? Korken ;; Nagel ;; Holz || ja ;; nein ;; ja</li>
<li>Zieht ein Magnet an? Büroklammer ;; Papier || ja ;; nein</li>
<li>Bei wie viel Grad friert Wasser ;; kocht Wasser? || 0 Grad ;; 100 Grad</li>
<li>Was machst du nach einem Versuch? || beobachten und aufschreiben</li>
<li class="plus">Warum zieht der Magnet eine Münze oft nicht an? || Die meisten Münzen sind nicht aus Eisen.</li>`,
"englisch.hoeren": `
<li>Was heißt „Wie heißt du?“ auf Englisch? || What's your name?</li>
<li>Was bedeutet „Sit down, please!“? || Setz dich, bitte!</li>
<li>Antworte: How old are you? || I'm … (zum Beispiel I'm eight.)</li>
<li>Was heißt „Danke“ ;; „Entschuldigung“? || Thank you ;; Sorry</li>
<li class="plus">Stell dich auf Englisch vor (Name und Alter). || Hello! My name is … I'm … years old.</li>`,
"englisch.wortschatz": `
<li>Englisch: Montag ;; Freitag ;; Sonntag || Monday ;; Friday ;; Sunday</li>
<li>Englisch: Mama ;; Bruder ;; Oma || mum ;; brother ;; grandma</li>
<li>Deutsch: kitchen ;; garden ;; window || Küche ;; Garten ;; Fenster</li>
<li>Englisch: laufen ;; schwimmen ;; lesen || run ;; swim ;; read</li>
<li class="plus">Was ziehst du an, wenn es kalt ist? (Englisch) || jacket, hat, trousers, shoes</li>`,
"musik.musik-t": `
<li>Was bedeutet forte ;; piano? || laut ;; leise</li>
<li>Welche Gruppe? Geige ;; Trompete ;; Trommel || Saiteninstrument ;; Blasinstrument ;; Schlaginstrument</li>
<li>Nenne einen Komponisten, der in Wien lebte. || zum Beispiel Mozart, Haydn, Beethoven, Johann Strauss</li>
<li class="plus">Klatsche den Rhythmus deines Namens. Wie viele Klatscher? || So viele wie Silben – zum Beispiel Ma-ri-a = 3</li>`,
"musik.kunst-t": `
<li>Nenne die drei Grundfarben. || Rot, Gelb, Blau</li>
<li>Blau + Gelb ;; Rot + Blau || Grün ;; Violett</li>
<li>Was zeigt ein Porträt ;; ein Stillleben? || einen Menschen ;; Dinge wie Obst oder Blumen</li>
<li class="plus">Male ein Haus wie Hundertwasser. Worauf achtest du? || bunte Farben, keine geraden Linien, Pflanzen am Haus</li>`
});
