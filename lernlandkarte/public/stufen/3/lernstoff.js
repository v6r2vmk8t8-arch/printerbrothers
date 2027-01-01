/* Lernstoff 3. Schulstufe (Volksschule)
   Schlüssel "<fach>.<thema>" wie in der Lernlandkarte. Inhalt = HTML, einfache Sprache.
   Bausteine: <h4>, <p>, <ul>/<ol>, <table>, <div class="merk">, <div class="bsp">, <div class="tipp">, <pre class="calc"> */
window.LERN = Object.assign(window.LERN || {}, {

/* ======================= DEUTSCH ======================= */

"deutsch.lesen": `
<h4>Gut vorlesen</h4>
<ul><li>Lies den Text zuerst einmal leise für dich.</li>
<li>Fahre mit dem Finger oder einem Lineal mit, dann verrutschst du nicht.</li>
<li>Beim <b>Punkt</b> machst du eine kleine Pause. Beim <b>Fragezeichen</b> geht die Stimme am Ende nach oben. Beim <b>Ausrufezeichen</b> sprichst du kräftiger.</li>
<li>Bei wörtlicher Rede kannst du die Stimme verstellen – wie im Theater!</li></ul>

<h4>Verstehen, worum es geht</h4>
<p>Frag dich nach dem Lesen: <b>Wer</b> kommt vor? <b>Wo</b> und <b>wann</b> spielt es? <b>Was</b> passiert? Wie geht es aus? Wenn du das in zwei, drei Sätzen erzählen kannst, hast du den Text verstanden.</p>

<h4>Fragen zum Text beantworten</h4>
<ol><li>Lies die Frage genau.</li><li>Suche das wichtigste Wort in der Frage (z. B. „Hund“, „Samstag“).</li><li>Suche dieses Wort im Text und lies dort noch einmal genau.</li><li>Unterstreiche die Antwort und schreibe sie im ganzen Satz auf.</li></ol>

<h4>Geschichte, Gedicht oder Sachtext?</h4>
<table>
<tr><th>Geschichte</th><th>Gedicht</th><th>Sachtext</th></tr>
<tr><td>erzählt etwas Erfundenes oder Erlebtes, hat Figuren und wird spannend</td><td>hat kurze Zeilen und Strophen, oft reimen sich die Wörter (Haus – Maus)</td><td>erklärt etwas Echtes, z. B. wie Igel leben – mit vielen Informationen</td></tr>
</table>

<h4>Ein Buch vorstellen</h4>
<p>Sage den <b>Titel</b> und wer es geschrieben hat. Erzähle, wer die Hauptfigur ist und worum es geht – aber verrate nicht das Ende! Lies eine lustige oder spannende Stelle vor und sage, warum dir das Buch gefällt.</p>`,

"deutsch.sprechen": `
<h4>Der Reihe nach erzählen</h4>
<p>Erzähle so, dass die anderen alles verstehen: zuerst der Anfang, dann was passiert ist, zum Schluss wie es ausgegangen ist.</p>
<div class="bsp"><b>Zuerst</b> sind wir in den Zoo gefahren. <b>Dann</b> haben wir die Affen gefüttert. <b>Plötzlich</b> hat mir ein Affe die Kappe weggenommen! <b>Zum Schluss</b> hat der Tierpfleger sie zurückgeholt.</div>
<div class="tipp">Gute Wörter zum Verbinden: zuerst, dann, danach, plötzlich, auf einmal, zum Schluss.</div>

<h4>Gut zuhören</h4>
<ul><li>Schau die Person an, die spricht.</li><li>Sei leise und unterbrich nicht.</li><li>Überlege dir eine Frage dazu: „Wie hast du dich da gefühlt?“</li></ul>

<h4>Gesprächsregeln</h4>
<ol><li>Ich melde mich, wenn ich etwas sagen will.</li><li>Ich lasse andere ausreden.</li><li>Ich spreche freundlich und laut genug.</li><li>Ich lache niemanden aus.</li><li>Ich bleibe beim Thema.</li></ol>

<h4>Ein Gedicht auswendig lernen</h4>
<ol><li>Lies das Gedicht ein paar Mal laut.</li><li>Lerne immer nur eine Zeile oder zwei, dann die nächsten dazu.</li><li>Mach dir zu jeder Strophe ein Bild im Kopf oder male es auf.</li><li>Die Reimwörter helfen dir, dich zu erinnern.</li><li>Sag es jeden Tag einmal auf – auch beim Zähneputzen!</li></ol>`,

"deutsch.schreiben": `
<h4>Eine Erlebniserzählung schreiben</h4>
<table>
<tr><th>Anfang</th><td>Wer? Wo? Wann? – „Letzten Sonntag war ich mit Papa im Wald.“</td></tr>
<tr><th>Mitte</th><td>Was ist passiert? Es wird spannend! Schreibe auch, was du gedacht und gefühlt hast.</td></tr>
<tr><th>Schluss</th><td>Wie ist es ausgegangen? – „Zum Glück war alles gut.“</td></tr>
</table>
<div class="merk">Eine Erzählung schreibst du in der <b>Vergangenheit</b>: ich ging, ich sah, wir lachten.</div>
<div class="tipp">Fang nicht jeden Satz mit „Dann“ an! Abwechseln: Danach, Plötzlich, Auf einmal, Kurz darauf, Am Ende.</div>

<h4>Eine Bildergeschichte</h4>
<p>Schau dir alle Bilder genau an. Gib den Figuren Namen. Schreibe zu jedem Bild zwei oder drei Sätze und erzähle auch, was <b>zwischen</b> den Bildern passiert. Finde eine Überschrift.</p>

<h4>Etwas beschreiben</h4>
<p>Beschreibe so genau, dass jemand es erkennen könnte, ohne es zu sehen. Du schreibst in der <b>Gegenwart</b>.</p>
<div class="bsp">Mein Hase heißt Flocke. Er ist klein und hat weißes, weiches Fell. Seine Ohren sind lang und hängen nach unten. Er frisst am liebsten Karotten.</div>

<h4>Brief und Einladung</h4>
<div class="bsp">Wien, 12. Dezember 2026<br><br>Liebe Lisa,<br>ich lade dich zu meinem Geburtstag ein!<br>Wann: Samstag, 9. Jänner, um 15 Uhr<br>Wo: bei mir zu Hause<br>Bitte bring Hausschuhe mit.<br><br>Liebe Grüße<br>dein Leo</div>
<p>In eine Einladung gehört immer: <b>Was</b> wird gefeiert, <b>wann</b>, <b>wo</b>, und was man mitbringen soll.</p>

<h4>Den eigenen Text verbessern</h4>
<ul><li>Hat meine Geschichte einen Anfang, eine Mitte und einen Schluss?</li><li>Habe ich alle Nomen großgeschrieben?</li><li>Steht am Ende jedes Satzes ein Punkt, Frage- oder Ausrufezeichen?</li><li>Lies den Text laut – klingt alles gut?</li></ul>

<h4>Schön schreiben</h4>
<p>Halte den Stift locker, schreibe die Buchstaben gleich groß und auf der Linie. Lass zwischen den Wörtern einen kleinen Abstand. Lieber langsam und schön als schnell und unleserlich.</p>`,

"deutsch.rechtschreibung": `
<h4>Nomen schreibt man groß</h4>
<p>Nomen sind Namen für Menschen, Tiere, Pflanzen und Dinge – und auch für Dinge, die man nicht angreifen kann (die Freude, der Mut).</p>
<div class="merk"><b>Artikelprobe:</b> Passt <b>der, die</b> oder <b>das</b> davor? Dann ist es ein Nomen und wird großgeschrieben: der <b>H</b>und, die <b>A</b>ngst, das <b>S</b>piel.</div>
<p>Auch das erste Wort im Satz schreibt man groß.</p>

<h4>Kurz oder lang? – Doppelte Buchstaben, ie und h</h4>
<p>Sprich das Wort langsam und hör auf den Selbstlaut (a, e, i, o, u):</p>
<ul><li><b>Kurz</b> gesprochen → danach oft ein <b>doppelter</b> Mitlaut: Ball, Sonne, Mutter, kommen. Statt kk schreibt man <b>ck</b> (Decke), statt zz schreibt man <b>tz</b> (Katze).</li>
<li><b>Langes i</b> → meistens <b>ie</b>: Biene, spielen, Liebe, vier.</li>
<li>Manchmal zeigt ein <b>h</b> an, dass der Selbstlaut lang ist: Kuh, fahren, Zahn, Stuhl. Diese Wörter musst du dir merken.</li></ul>
<div class="tipp">Klatsch-Trick: Klatsche das Wort in Silben: Son-ne, Mut-ter. Der doppelte Buchstabe wird getrennt!</div>

<h4>b oder p? d oder t? g oder k?</h4>
<p>Am Wortende klingen diese Buchstaben gleich. <b>Verlängere</b> das Wort, dann hörst du es:</p>
<div class="bsp">Hun<b>d</b> → Hun<b>d</b>e · Ber<b>g</b> → Ber<b>g</b>e · Kor<b>b</b> → Kör<b>b</b>e · Wal<b>d</b> → Wäl<b>d</b>er · run<b>d</b> → run<b>d</b>e</div>

<h4>ä oder e? äu oder eu?</h4>
<div class="merk">Gibt es ein verwandtes Wort mit <b>a</b>, schreibst du <b>ä</b>. Gibt es eines mit <b>au</b>, schreibst du <b>äu</b>.</div>
<div class="bsp">H<b>ä</b>nde ← H<b>a</b>nd · B<b>ä</b>lle ← B<b>a</b>ll · B<b>äu</b>me ← B<b>au</b>m · M<b>äu</b>se ← M<b>au</b>s<br>Aber: H<b>e</b>ft, L<b>eu</b>te, h<b>eu</b>te (kein Wort mit a oder au)</div>

<h4>Im Wörterbuch nachschlagen</h4>
<p>Die Wörter stehen nach dem <b>ABC</b> geordnet. Fangen zwei Wörter gleich an, schaust du auf den 2. Buchstaben: Apfel steht vor Arm (p kommt vor r).</p>
<p>Suche immer die <b>Grundform</b>: „Häuser“ findest du bei <b>Haus</b>, „lief“ bei <b>laufen</b>.</p>

<h4>Richtig abschreiben</h4>
<ol><li><b>Lesen:</b> Lies ein paar Wörter genau.</li><li><b>Merken:</b> Schau weg und sag sie dir leise vor.</li><li><b>Schreiben:</b> Schreibe sie auswendig auf.</li><li><b>Vergleichen:</b> Stimmt jeder Buchstabe? Hake ab.</li></ol>
<div class="merk">Nach <b>l, n, r</b> – das merke ja – steht nie <b>tz</b> und nie <b>ck</b>: Wolke, Bank, Herz, Pilz, stark.</div>`,

"deutsch.sprachbetrachtung": `
<h4>Nomen (Namenwörter)</h4>
<p>Nomen haben einen <b>Artikel</b> (der, die, das) und werden großgeschrieben. Es gibt sie in der <b>Einzahl</b> und in der <b>Mehrzahl</b>:</p>
<div class="bsp">der Baum – die Bäume · die Katze – die Katzen · das Kind – die Kinder · das Auto – die Autos</div>
<p>In der Mehrzahl heißt der Artikel immer <b>die</b>.</p>

<h4>Verben (Tunwörter)</h4>
<p>Verben sagen, was jemand tut: laufen, lesen, schlafen. Sie verändern sich je nach Person: ich spiel<b>e</b>, du spiel<b>st</b>, er spiel<b>t</b>.</p>
<table>
<tr><th>Gegenwart (jetzt)</th><th>Vergangenheit (früher)</th></tr>
<tr><td>ich spiele</td><td>ich spielte</td></tr>
<tr><td>ich gehe</td><td>ich ging</td></tr>
<tr><td>ich laufe</td><td>ich lief</td></tr>
<tr><td>ich sehe</td><td>ich sah</td></tr>
<tr><td>ich bin</td><td>ich war</td></tr>
</table>

<h4>Adjektive (Wiewörter)</h4>
<p>Adjektive sagen, <b>wie</b> etwas ist: groß, rot, lustig, weich. Man kann sie <b>steigern</b>:</p>
<div class="bsp">schnell – schneller – am schnellsten<br>groß – größer – am größten<br>gut – besser – am besten (das ist eine Ausnahme!)</div>

<h4>Satzarten</h4>
<table>
<tr><td><b>Aussagesatz</b></td><td>Ich habe einen Hund<b>.</b></td></tr>
<tr><td><b>Fragesatz</b></td><td>Hast du einen Hund<b>?</b></td></tr>
<tr><td><b>Aufforderungssatz</b></td><td>Komm sofort her<b>!</b></td></tr>
</table>

<h4>Wörtliche Rede</h4>
<p>Was jemand genau sagt, steht zwischen <b>Redezeichen</b>: unten am Anfang „ und oben am Ende “.</p>
<div class="bsp">Mama sagt<b>:</b> <b>„</b>Das Essen ist fertig.<b>“</b><br><b>„</b>Ich komme gleich<b>“,</b> ruft Leo.</div>

<h4>Wortfamilie und Wortfeld</h4>
<ul><li><b>Wortfamilie:</b> Wörter, die den gleichen Wortstamm haben: <b>fahr</b>en, Fahr­rad, Fahr­er, ab­fahr­en.</li>
<li><b>Wortfeld:</b> Wörter, die Ähnliches bedeuten: gehen, laufen, rennen, schleichen, hüpfen.</li></ul>
<div class="achtung">Nicht jedes Wort mit großem Anfangsbuchstaben ist ein Nomen: Am <b>Satzanfang</b> schreibt man jedes Wort groß. Mach die Artikelprobe!</div>`,

/* ======================= MATHEMATIK ======================= */

"mathe.zahlen": `
<h4>Hunderter, Zehner, Einer</h4>
<table><tr><th>H</th><th>Z</th><th>E</th></tr><tr><td>3</td><td>4</td><td>7</td></tr></table>
<p>347 = 3 Hunderter + 4 Zehner + 7 Einer = 300 + 40 + 7</p>
<div class="fig" data-g="stellenwert" data-a='{"h":3,"z":4,"e":7}'>So sieht 347 aus: 3 Hunderterplatten, 4 Zehnerstangen und 7 Einerwürfel.</div>
<div class="tipp">Die Null ist wichtig! 305 hat <b>keinen</b> Zehner: 3 H, 0 Z, 5 E.</div>

<h4>Der Zahlenstrahl</h4>
<p>Am Zahlenstrahl werden die Zahlen nach rechts immer größer. Schau, in welchen Schritten er eingeteilt ist (in 1er, 10er oder 100er Schritten).</p>
<div class="fig" data-g="zahlenstrahl" data-a='{"a":0,"b":500,"t":50,"l":100}'>Dieser Zahlenstrahl ist in 100er-Schritten beschriftet, die kleinen Striche sind 50er.</div>

<h4>Vergleichen: &lt;, &gt;, =</h4>
<div class="merk">Die Spitze zeigt immer auf die <b>kleinere</b> Zahl. Das Krokodil-Maul ist offen zur <b>größeren</b> Zahl.<br>345 &lt; 354 · 810 &gt; 801 · 500 = 500</div>
<p>Vergleiche zuerst die Hunderter. Sind die gleich, dann die Zehner, dann die Einer.</p>

<h4>Runden</h4>
<p><b>Auf Zehner runden:</b> Schau auf die <b>Einer</b>. Bei 0, 1, 2, 3, 4 rundest du <b>ab</b>, bei 5, 6, 7, 8, 9 rundest du <b>auf</b>.</p>
<div class="bsp">347 → 350 (7 Einer → auf) · 342 → 340 (2 Einer → ab)</div>
<div class="fig" data-g="zahlenstrahl" data-a='{"a":340,"b":350,"t":1,"l":5,"p":[[347,"347",1]],"j":[[347,350,"aufrunden"]]}'>347 liegt näher bei 350 als bei 340 – darum wird aufgerundet.</div>
<p><b>Auf Hunderter runden:</b> Schau auf die <b>Zehner</b>.</p>
<div class="bsp">347 → 300 (4 Zehner → ab) · 362 → 400 (6 Zehner → auf)</div>
<div class="achtung">Beim Runden auf Hunderter zählt <b>nur die Zehnerziffer</b>: 349 → 300 (4 Zehner → ab). Die 9 Einer sind dabei egal!</div>

<h4>Vorgänger, Nachfolger, Nachbarzahlen</h4>
<div class="bsp">Vorgänger von 500: <b>499</b> (eins weniger) · Nachfolger von 500: <b>501</b> (eins mehr)<br>Nachbarzehner von 347: <b>340</b> und <b>350</b> · Nachbarhunderter von 347: <b>300</b> und <b>400</b></div>`,

"mathe.plusminus": `
<h4>Im Kopf rechnen</h4>
<p><b>Schrittweise:</b> Zerlege die zweite Zahl.</p>
<div class="bsp">347 + 25 = 347 + 20 + 5 = 367 + 5 = <b>372</b><br>520 − 34 = 520 − 30 − 4 = 490 − 4 = <b>486</b></div>
<div class="fig" data-g="zahlenstrahl" data-a='{"a":347,"b":372,"leer":true,"p":[[347,"347"],[367,"367"],[372,"372"]],"j":[[347,367,"+20"],[367,372,"+5"]]}'>Am leeren Zahlenstrahl: erst den Zehnersprung, dann den Einersprung.</div>
<p><b>Ergänzen:</b> Wie viel fehlt bis zur Zielzahl? Mach Sprünge bis zum nächsten Zehner oder Hunderter.</p>
<div class="bsp">380 + ___ = 500 → 380 + 20 = 400, 400 + 100 = 500 → es fehlen <b>120</b></div>
<div class="merk"><b>Umkehraufgabe</b> zur Probe: 486 + 34 = 520 [[ok]] – Plus und Minus sind Umkehraufgaben.</div>

<h4>Schriftlich addieren</h4>
<p>Schreibe die Zahlen genau <b>untereinander</b>: Einer unter Einer, Zehner unter Zehner. Beginne <b>rechts</b> bei den Einern.</p>
<pre class="calc">   4 5 6
 + 2 7 8
   1 1        ← Überträge
 -------
   7 3 4</pre>
<ol><li>Einer: 6 + 8 = 14 → schreibe <b>4</b>, merke 1.</li><li>Zehner: 5 + 7 + 1 = 13 → schreibe <b>3</b>, merke 1.</li><li>Hunderter: 4 + 2 + 1 = <b>7</b>.</li></ol>

<h4>Schriftlich subtrahieren (Ergänzen)</h4>
<p>Wir fragen von unten nach oben: „Wie viel fehlt?“</p>
<pre class="calc">   7 3 4
 − 2 7 8
   1 1        ← Überträge
 -------
   4 5 6</pre>
<ol><li>Einer: 8 plus wie viel ist 4? Geht nicht – also 8 plus <b>6</b> ist <b>14</b>. Schreibe 6, merke 1.</li>
<li>Zehner: 7 + 1 = 8. 8 plus wie viel ist 3? Geht nicht – 8 plus <b>5</b> ist <b>13</b>. Schreibe 5, merke 1.</li>
<li>Hunderter: 2 + 1 = 3. 3 plus <b>4</b> ist 7. Schreibe 4.</li></ol>
<div class="tipp">Probe: 456 + 278 = 734 [[ok]]</div>
<div class="achtung">Den <b>Übertrag</b> klein dazuschreiben und nicht vergessen! Und: Die Zahlen genau untereinander – Einer unter Einer. Bei 456 + 28 steht die 2 unter der 5, nicht unter der 4.</div>

<h4>Erst schätzen, dann rechnen</h4>
<p>Runde die Zahlen und rechne im Kopf. So merkst du, ob dein Ergebnis ungefähr stimmen kann.</p>
<div class="bsp">398 + 213 ≈ 400 + 200 = 600 → das genaue Ergebnis 611 passt!</div>
<h4>Rechentricks</h4>
<p><b>Nachbarzahlen nutzen:</b> Ist eine Zahl knapp vor einem Hunderter oder Zehner, rechnest du mit dem runden Wert und gleichst danach aus.</p>
<div class="bsp">398 + 245 = 400 + 245 − 2 = 645 − 2 = <b>643</b><br>523 − 199 = 523 − 200 + 1 = 323 + 1 = <b>324</b></div>
<p><b>Gleichsinnig verändern beim Minus:</b> Beide Zahlen um gleich viel größer oder kleiner machen – das Ergebnis bleibt gleich.</p>
<div class="bsp">402 − 197 = 405 − 200 = <b>205</b> (beide + 3)</div>`,

"mathe.malgeteilt": `
<h4>Das kleine Einmaleins</h4>
<p>Mit den <b>Kernaufgaben</b> (· 1, · 2, · 5, · 10) kannst du alle anderen ableiten:</p>
<div class="bsp">6 · 7: Ich weiß 5 · 7 = 35, dazu noch einmal 7 → <b>42</b><br>9 · 8: Ich weiß 10 · 8 = 80, weniger einmal 8 → <b>72</b><br>Tauschaufgabe: 3 · 8 = 8 · 3 = 24</div>
<div class="fig" data-g="punktefeld" data-a='{"r":6,"c":7,"s":5}'>6 · 7 im Punktefeld: 5 Reihen kennst du schon (35), eine Reihe kommt dazu.</div>
<div class="tipp">Übe jeden Tag ein paar Minuten – mit Karteikarten, beim Autofahren oder als Spiel. Am Ende musst du die Ergebnisse einfach <b>wissen</b>.</div>

<h4>Verdoppeln und Halbieren</h4>
<div class="bsp">Doppelt von 36 = 30 + 30 und 6 + 6 = 60 + 12 = <b>72</b><br>Hälfte von 84 = Hälfte von 80 und Hälfte von 4 = 40 + 2 = <b>42</b></div>

<h4>Mit Zehnern und Hundertern malnehmen</h4>
<div class="merk">· 10 → eine Null anhängen (23 · 10 = 230)<br>· 100 → zwei Nullen anhängen (7 · 100 = 700)</div>
<div class="bsp">3 · 40 = 3 · 4 Zehner = 12 Zehner = <b>120</b><br>4 · 200 = 4 · 2 Hunderter = <b>800</b></div>

<h4>Schriftlich malnehmen</h4>
<p>Beginne <b>rechts</b> bei den Einern:</p>
<pre class="calc">2 3 4 · 3
---------
    7 0 2</pre>
<ol><li>3 · 4 = 12 → schreibe <b>2</b>, merke 1.</li><li>3 · 3 = 9, plus 1 = 10 → schreibe <b>0</b>, merke 1.</li><li>3 · 2 = 6, plus 1 = <b>7</b>.</li></ol>

<h4>Teilen – auch mit Rest</h4>
<p>Teilen ist die Umkehrung vom Malnehmen: 24 : 6 = 4, weil 4 · 6 = 24.</p>
<div class="bsp">29 : 4 = 7 Rest 1 → denn 7 · 4 = 28 und bis 29 fehlt noch 1.<br>Probe: 7 · 4 + 1 = 29 [[ok]]</div>
<div class="fig" data-g="gruppen" data-a='{"n":29,"g":4}'>29 Punkte in Vierergruppen: 7 volle Gruppen, 1 Punkt bleibt übrig.</div>
<div class="merk">Der Rest muss immer <b>kleiner</b> sein als die Zahl, durch die du teilst.</div>
<div class="achtung">29 : 4 = 6 Rest 5 ist <b>falsch</b> – der Rest 5 ist größer als 4. Da passt noch eine Vierergruppe hinein: 7 Rest 1.</div>
<p><b>Große Zahlen zerlegen:</b> 96 : 3 = 90 : 3 + 6 : 3 = 30 + 2 = <b>32</b></p>
<p><b>Schriftlich teilen:</b></p>
<pre class="calc">8 5 2 : 3 = 2 8 4
2 5
  1 2
    0</pre>
<ol><li>8 : 3 = <b>2</b>, denn 2 · 3 = 6. Rest 2.</li><li>Hol die 5 herunter → 25 : 3 = <b>8</b>, denn 8 · 3 = 24. Rest 1.</li><li>Hol die 2 herunter → 12 : 3 = <b>4</b>. Rest 0.</li></ol>`,

"mathe.groessen": `
<h4>Geld</h4>
<div class="merk">1 € = 100 c (Cent)</div>
<div class="bsp">3,45 € = 3 € und 45 c · 250 c = 2,50 €<br>Ich zahle mit 10 € und es kostet 6,40 €. Rückgeld: 6,40 € + 60 c = 7 €, + 3 € = 10 € → <b>3,60 €</b></div>

<h4>Längen</h4>
<table>
<tr><td>1 cm = 10 mm</td><td>1 dm = 10 cm</td><td>1 m = 10 dm = 100 cm</td><td>1 km = 1000 m</td></tr>
</table>
<p>mm: Dicke einer Münze · cm: Breite eines Fingers · m: ein großer Schritt · km: etwa 12 Minuten zu Fuß</p>

<h4>Gewichte</h4>
<table>
<tr><td>1 dag = 10 g</td><td>1 kg = 100 dag = 1000 g</td></tr>
</table>
<p>1 g: eine Büroklammer · 10 dag: eine Tafel Schokolade · 1 kg: eine Packung Mehl</p>

<h4>Hohlmaße</h4>
<p>1 l = 10 dl · Eine große Milchpackung hat 1 l, ein Glas Wasser etwa 2 dl.</p>

<h4>Die Uhrzeit</h4>
<div class="merk">1 Tag = 24 Stunden · 1 h = 60 min · 1 min = 60 s</div>
<table>
<tr><th>Uhr</th><th>Man sagt</th></tr>
<tr><td>7:15</td><td>Viertel nach 7 / viertel 8</td></tr>
<tr><td>7:30</td><td>halb 8</td></tr>
<tr><td>7:45</td><td>Viertel vor 8 / dreiviertel 8</td></tr>
<tr><td>19:00</td><td>7 Uhr abends</td></tr>
</table>
<div class="fig" data-g="uhr" data-a='{"t":["7:15","7:30","7:45"],"l":["viertel 8","halb 8","dreiviertel 8"]}'>Der lange Zeiger zeigt die Minuten, der kurze die Stunden.</div>
<div class="bsp">Wie lange dauert es von 8:45 bis 10:15?<br>8:45 → 9:00 = 15 min, 9:00 → 10:00 = 1 h, 10:00 → 10:15 = 15 min → <b>1 h 30 min</b></div>
<div class="achtung">Eine Stunde hat <b>60</b> Minuten, nicht 100! 8:45 + 30 min ist 9:15 – nicht „8:75“. Rechne bis zur vollen Stunde und dann weiter.</div>

<h4>Der Kalender</h4>
<p>1 Woche = 7 Tage · 1 Jahr = 12 Monate = 365 Tage (im Schaltjahr 366).</p>
<div class="tipp"><b>Knöchel-Trick:</b> Zähle die Monate auf deinen Fingerknöcheln und den Lücken dazwischen ab. Alle Monate auf einem Knöchel haben <b>31 Tage</b>, die in den Lücken 30 – nur der Februar hat 28 (oder 29).</div>`,

"mathe.geometrie": `
<h4>Körper</h4>
<table>
<tr><th>Körper</th><th>So sieht er aus</th></tr>
<tr><td><b>Würfel</b></td><td>6 gleich große Quadrate, 8 Ecken, 12 Kanten – wie ein Spielwürfel</td></tr>
<tr><td><b>Quader</b></td><td>6 Rechtecke, 8 Ecken, 12 Kanten – wie eine Schachtel</td></tr>
<tr><td><b>Kugel</b></td><td>ganz rund, keine Ecken und Kanten – wie ein Ball</td></tr>
<tr><td><b>Zylinder</b></td><td>2 Kreise oben und unten, rundherum gebogen – wie eine Dose</td></tr>
<tr><td><b>Kegel</b></td><td>ein Kreis unten, oben eine Spitze – wie eine Eistüte</td></tr>
<tr><td><b>Pyramide</b></td><td>unten ein Viereck, Dreiecke laufen zu einer Spitze</td></tr>
</table>
<div class="fig" data-g="koerper" data-a='{}'>Die sechs wichtigsten Körper. Gestrichelte Linien sind Kanten, die man von vorne nicht sieht.</div>

<h4>Flächen</h4>
<ul><li><b>Quadrat:</b> 4 gleich lange Seiten und 4 rechte Winkel (Ecken wie bei einem Blatt Papier).</li>
<li><b>Rechteck:</b> 4 rechte Winkel, die gegenüberliegenden Seiten sind gleich lang.</li>
<li><b>Dreieck:</b> 3 Seiten und 3 Ecken.</li>
<li><b>Kreis:</b> rund, ohne Ecken.</li></ul>
<div class="tipp">Jedes Quadrat ist auch ein Rechteck – aber nicht jedes Rechteck ist ein Quadrat!</div>

<h4>Strecken zeichnen und messen</h4>
<ol><li>Spitzer Bleistift!</li><li>Lege das Lineal so an, dass der Anfang genau bei der <b>0</b> ist (nicht am Rand des Lineals).</li><li>Zeichne bis zur gewünschten Zahl und mache an beiden Enden einen kleinen Strich.</li></ol>
<div class="fig" data-g="lineal" data-a='{"cm":8,"s":4.5}'>Eine Strecke von 4,5 cm: Sie beginnt genau bei der 0.</div>

<h4>Symmetrie</h4>
<p>Eine Figur ist <b>symmetrisch</b>, wenn man sie in der Mitte falten kann und beide Hälften genau aufeinanderpassen. Die Faltlinie heißt <b>Spiegelachse</b>.</p>
<div class="bsp">Symmetrisch sind z. B. ein Schmetterling, ein Herz und die Buchstaben A, H, M, O, T.</div>
<p>Teste es mit einem kleinen Taschenspiegel auf der Linie!</p>

<h4>Umfang</h4>
<p>Der <b>Umfang</b> ist der Weg einmal ganz <b>rundherum</b>. Du zählst alle Seiten zusammen.</p>
<div class="bsp">Rechteck 5 cm lang, 3 cm breit: 5 + 3 + 5 + 3 = <b>16 cm</b><br>Quadrat mit 4 cm Seite: 4 + 4 + 4 + 4 = 4 · 4 = <b>16 cm</b></div>
<div class="achtung">Beim Umfang zählst du <b>alle vier</b> Seiten zusammen – nicht nur die zwei, die du siehst, wenn die Länge und Breite angegeben sind.</div>
<div class="fig" data-g="rechteck" data-a='{"a":5,"b":3,"e":"cm","u":true}'>Beim Umfang gehst du einmal rundherum: 5 + 3 + 5 + 3 = 16 cm.</div>`,

"mathe.sachrechnen": `
<h4>So löst du eine Textaufgabe</h4>
<ol><li><b>Lesen:</b> Lies die Aufgabe zweimal genau.</li>
<li><b>Frage finden:</b> Unterstreiche, was gefragt ist.</li>
<li><b>Wichtiges markieren:</b> Welche Zahlen brauche ich?</li>
<li><b>Skizze:</b> Eine kleine Zeichnung hilft oft.</li>
<li><b>Rechnen:</b> Schreib die Rechnung auf.</li>
<li><b>Antwortsatz:</b> Antworte im ganzen Satz.</li></ol>

<div class="bsp">Lena hat 45 €. Sie kauft ein Buch um 12 € und ein Spiel um 19 €. <u>Wie viel Geld bleibt ihr?</u><br>R: 12 € + 19 € = 31 € · 45 € − 31 € = 14 €<br>A: Lena bleiben <b>14 €</b>.</div>

<div class="tipp">Wörter wie „insgesamt“ (plus), „bleibt übrig“ (minus), „jeder bekommt gleich viel“ (geteilt) oder „je 4 Stück“ (mal) sind Hinweise – aber denk immer selbst mit, was in der Geschichte passiert!</div>

<h4>Zahlenmuster fortsetzen</h4>
<p>Finde heraus, was sich von einer Zahl zur nächsten ändert:</p>
<div class="bsp">5, 10, 15, 20, … → immer +5 → <b>25</b><br>100, 90, 80, 70, … → immer −10 → <b>60</b><br>2, 4, 8, 16, … → immer verdoppeln → <b>32</b><br>1, 2, 4, 7, 11, … → +1, +2, +3, +4 → <b>16</b></div>

<h4>Tabellen und Diagramme lesen</h4>
<table>
<tr><th>Lieblingstier</th><th>Hund</th><th>Katze</th><th>Pferd</th></tr>
<tr><th>Kinder</th><td>9</td><td>7</td><td>4</td></tr>
</table>
<p>In einem <b>Säulendiagramm</b> zeigt jede Säule eine Zahl. Je höher die Säule, desto mehr. Lies zuerst, was unten und an der Seite steht.</p>
<div class="fig" data-g="saeulen" data-a='{"d":[["Hund",9],["Katze",7],["Pferd",4]],"y":"Kinder"}'>Die Tabelle als Säulendiagramm: Die höchste Säule gewinnt.</div>
<div class="bsp">Wie viele Kinder mehr mögen Hunde als Pferde? 9 − 4 = <b>5</b> Kinder.</div>
<h4>Eine Aufgabe Schritt für Schritt</h4>
<div class="bsp">Die 3. Klasse (24 Kinder) fährt in den Tiergarten. Der Eintritt kostet 5 € pro Kind. Die Klasse hat schon 80 € gesammelt. <u>Wie viel Geld fehlt noch?</u><br>
<b>1. Was weiß ich?</b> 24 Kinder · 5 € pro Kind · 80 € gesammelt<br>
<b>2. Was ist gefragt?</b> Wie viel fehlt?<br>
<b>3. Rechnen:</b> 24 · 5 € = 120 € (alle zusammen) · 120 € − 80 € = 40 €<br>
<b>4. Antwort:</b> Es fehlen noch <b>40 €</b>.<br>
<b>5. Kann das stimmen?</b> 80 € sind weniger als 120 € – also muss noch etwas fehlen [[ok]]</div>
<div class="achtung">Nicht einfach alle Zahlen zusammenzählen! Überlege zuerst, was in der Geschichte passiert – oft braucht man <b>zwei Rechnungen</b>.</div>`,

/* ======================= SACHUNTERRICHT ======================= */

"sachunterricht.natur": `
<h4>Lebensräume</h4>
<ul><li><b>Wald:</b> Reh, Fuchs, Eichhörnchen, Specht, Wildschwein, Ameisen</li>
<li><b>Wiese:</b> Maulwurf, Feldhase, Biene, Schmetterling, Heuschrecke</li>
<li><b>Garten:</b> Igel, Amsel, Regenwurm, Marienkäfer, Schnecke</li></ul>

<h4>Wirbeltiere und wirbellose Tiere</h4>
<p><b>Wirbeltiere</b> haben eine Wirbelsäule. Es gibt fünf Gruppen:</p>
<table>
<tr><td><b>Säugetiere</b></td><td>Fell, Junge trinken Milch – Hund, Igel, Mensch</td></tr>
<tr><td><b>Vögel</b></td><td>Federn, Schnabel, legen Eier – Amsel, Storch</td></tr>
<tr><td><b>Fische</b></td><td>Schuppen, Flossen, atmen mit Kiemen – Forelle</td></tr>
<tr><td><b>Amphibien</b></td><td>feuchte Haut, leben an Land und im Wasser – Frosch</td></tr>
<tr><td><b>Reptilien</b></td><td>trockene Schuppenhaut – Eidechse, Schlange</td></tr>
</table>
<p><b>Wirbellose</b> haben keine Wirbelsäule: <b>Insekten</b> (6 Beine, 3 Körperteile – Biene, Käfer), <b>Spinnen</b> (8 Beine), Schnecken, Würmer.</p>

<h4>So wächst eine Pflanze</h4>
<p>Aus einem <b>Samen</b> wächst eine neue Pflanze, wenn er <b>Wasser</b>, <b>Wärme</b> und <b>Luft</b> bekommt. Später braucht sie auch <b>Licht</b>.</p>
<table>
<tr><td><b>Wurzel</b></td><td>hält die Pflanze fest und trinkt Wasser aus der Erde</td></tr>
<tr><td><b>Stängel</b></td><td>trägt die Pflanze und leitet das Wasser nach oben</td></tr>
<tr><td><b>Blatt</b></td><td>macht mit Sonnenlicht Nahrung für die Pflanze</td></tr>
<tr><td><b>Blüte</b></td><td>lockt Insekten an; daraus werden Früchte und Samen</td></tr>
</table>

<h4>Bäume erkennen</h4>
<ul><li><b>Laubbäume</b> haben Blätter und verlieren sie im Herbst: Eiche (Eicheln), Ahorn (Propeller-Früchte), Kastanie, Linde, Birke (weiße Rinde).</li>
<li><b>Nadelbäume</b> haben Nadeln und bleiben im Winter grün: Fichte, Tanne, Kiefer. Nur die <b>Lärche</b> verliert ihre Nadeln.</li></ul>
<div class="tipp">Die <b>F</b>ichte <b>sticht</b>, die <b>T</b>anne <b>nicht</b>.</div>

<h4>Tiere und Pflanzen im Winter</h4>
<ul><li><b>Winterschlaf:</b> Igel, Murmeltier, Fledermaus schlafen den ganzen Winter.</li>
<li><b>Winterruhe:</b> Eichhörnchen und Dachs schlafen viel, wachen aber zum Fressen auf.</li>
<li><b>Winterstarre:</b> Frösche, Eidechsen und Insekten werden ganz starr.</li>
<li><b>Zugvögel</b> wie Storch und Schwalbe fliegen in den warmen Süden.</li>
<li>Laubbäume werfen ihre Blätter ab, damit sie im Winter nicht vertrocknen.</li></ul>`,

"sachunterricht.mensch": `
<h4>Die fünf Sinne</h4>
<table>
<tr><td>[[eye]]Sehen</td><td>Augen</td></tr>
<tr><td>[[ear]]Hören</td><td>Ohren</td></tr>
<tr><td>[[nose]]Riechen</td><td>Nase</td></tr>
<tr><td>[[mouth]]Schmecken</td><td>Zunge (süß, sauer, salzig, bitter)</td></tr>
<tr><td>[[hand]]Tasten/Fühlen</td><td>Haut</td></tr>
</table>
<p>Unser <b>Skelett</b> aus über 200 Knochen hält uns aufrecht, die <b>Muskeln</b> bewegen uns, das <b>Herz</b> pumpt das Blut durch den Körper.</p>

<h4>Gesund essen und trinken</h4>
<ul><li><b>Trinken:</b> am besten Wasser oder ungesüßten Tee, über den Tag verteilt.</li>
<li><b>Viel:</b> Obst und Gemüse (5 Handvoll am Tag), Vollkornbrot, Kartoffeln, Nudeln.</li>
<li><b>Mittel:</b> Milch, Joghurt, Käse, Fisch, Fleisch, Eier.</li>
<li><b>Wenig:</b> Süßigkeiten, Chips, Limonade.</li></ul>

<h4>Bewegung, Schlaf und Zähne</h4>
<ul><li>Jeden Tag mindestens <b>1 Stunde</b> bewegen: toben, radeln, spielen.</li>
<li>Kinder in deinem Alter brauchen etwa <b>10 Stunden Schlaf</b>.</li>
<li><b>Zähne putzen</b>: zweimal am Tag, 2–3 Minuten. Reihenfolge <b>KAI</b>: <b>K</b>auflächen, <b>A</b>ußenflächen, <b>I</b>nnenflächen.</li></ul>

<h4>Kleine Verletzungen</h4>
<ul><li><b>Kleine Wunde:</b> mit sauberem Wasser auswaschen, Pflaster drauf.</li>
<li><b>Nasenbluten:</b> Kopf nach <b>vorne</b> beugen (nicht nach hinten!), Nasenflügel zusammendrücken, kaltes Tuch in den Nacken.</li>
<li><b>Beule:</b> kühlen.</li>
<li>Bei Verletzungen immer einem Erwachsenen Bescheid sagen.</li></ul>

<h4>Notruf</h4>
<table>
<tr><td><b>144</b></td><td>Rettung</td></tr>
<tr><td><b>122</b></td><td>Feuerwehr</td></tr>
<tr><td><b>133</b></td><td>Polizei</td></tr>
<tr><td><b>112</b></td><td>Euro-Notruf (überall in Europa)</td></tr>
<tr><td><b>147</b></td><td>Rat auf Draht – wenn du Sorgen hast</td></tr>
</table>
<div class="merk">Beim Notruf sagst du: <b>Wo</b> ist es passiert? <b>Was</b> ist passiert? <b>Wie viele</b> sind verletzt? <b>Wer</b> ruft an? Dann <b>warten</b> auf Fragen – nicht einfach auflegen!</div>`,

"sachunterricht.technik": `
<h4>Wasser</h4>
<p>Wasser kann <b>fest</b> (Eis), <b>flüssig</b> (Wasser) oder <b>gasförmig</b> (Wasserdampf) sein.</p>
<ul><li>Unter 0 °C gefriert Wasser zu Eis.</li><li>Bei 100 °C kocht es und wird zu Dampf.</li></ul>
<p><b>Wasserkreislauf:</b> Die Sonne erwärmt das Wasser im Meer → es verdunstet → bildet Wolken → es regnet → das Wasser fließt in Bächen und Flüssen zurück ins Meer.</p>
<div class="fig" data-g="wasserkreislauf" data-a='{}'>Der Wasserkreislauf in vier Schritten – und dann beginnt alles von vorne.</div>

<h4>Luft</h4>
<ul><li>Luft ist überall, auch wenn wir sie nicht sehen.</li>
<li>Luft braucht <b>Platz</b>: Drückst du ein leeres Glas umgekehrt ins Wasser, bleibt innen Luft – das Wasser kann nicht hinein.</li>
<li><b>Warme Luft steigt nach oben</b> – darum fliegt ein Heißluftballon.</li></ul>

<h4>Magnete</h4>
<ul><li>Ein Magnet zieht Dinge aus <b>Eisen</b> an (Nägel, Büroklammern). Holz, Papier, Plastik, Glas – und auch Alu und Kupfer – zieht er <b>nicht</b> an.</li>
<li>Jeder Magnet hat einen <b>Nordpol</b> und einen <b>Südpol</b>.</li></ul>
<div class="merk">Gleiche Pole stoßen sich <b>ab</b>. Verschiedene Pole ziehen sich <b>an</b>.</div>
<div class="fig" data-g="magnet" data-a='{}'>N steht für Nordpol, S für Südpol.</div>
<p>Eine Kompassnadel ist ein kleiner Magnet – sie zeigt immer nach Norden.</p>

<h4>Schwimmen und Sinken</h4>
<p>Ob etwas schwimmt, hängt vom <b>Material</b> und von der <b>Form</b> ab.</p>
<div class="bsp">Holz und Kork schwimmen, ein Nagel oder ein Stein sinken.<br>Eine Kugel aus Knete sinkt – formst du daraus ein <b>Boot</b>, schwimmt sie! Darum können auch riesige Schiffe aus Stahl schwimmen.</div>

<h4>Wie ein Forscher arbeiten</h4>
<ol><li><b>Frage:</b> Was will ich herausfinden?</li><li><b>Vermutung:</b> Was glaube ich, passiert?</li><li><b>Versuch:</b> Ich probiere es aus.</li><li><b>Beobachten:</b> Ich schaue genau hin und schreibe oder zeichne es auf.</li><li><b>Ergebnis:</b> Stimmte meine Vermutung? Warum?</li></ol>`,

"sachunterricht.raum": `
<h4>Himmelsrichtungen</h4>
<p>Norden, Osten, Süden, Westen – im Uhrzeigersinn: <b>N</b>ie <b>O</b>hne <b>S</b>eife <b>W</b>aschen.</p>
<div class="merk">Die Sonne geht im <b>Osten</b> auf, steht mittags im <b>Süden</b> und geht im <b>Westen</b> unter.</div>
<div class="fig" data-g="kompass" data-a='{}'>Links die Windrose, rechts der Weg der Sonne über den Tag.</div>
<p>Auf Karten und Plänen ist <b>Norden oben</b>.</p>

<h4>Pläne und Karten lesen</h4>
<p>Ein Plan zeigt alles von oben, viel kleiner. Die <b>Legende</b> erklärt die Zeichen (z. B. Kreuz = Kirche, H = Haltestelle, blaue Linie = Fluss). Beschreibe deinen Schulweg: „Ich gehe aus dem Haus nach links, an der Ampel über die Straße, dann geradeaus bis zur Schule.“</p>

<h4>Wien</h4>
<p>Wien ist die <b>Hauptstadt</b> von Österreich und ein eigenes Bundesland. Es hat <b>23 Bezirke</b>, und die <b>Donau</b> fließt hindurch.</p>
<p>Bekannte Orte: <b>Stephansdom</b> (Steffl) · <b>Schloss Schönbrunn</b> mit dem Tiergarten · <b>Prater</b> mit dem <b>Riesenrad</b> · Rathaus · Parlament · Hofburg · Donauinsel</p>

<h4>Österreich</h4>
<p>Österreich hat <b>9 Bundesländer</b>:</p>
<table>
<tr><td>Wien – Wien</td><td>Niederösterreich – St. Pölten</td><td>Oberösterreich – Linz</td></tr>
<tr><td>Salzburg – Salzburg</td><td>Tirol – Innsbruck</td><td>Vorarlberg – Bregenz</td></tr>
<tr><td>Kärnten – Klagenfurt</td><td>Steiermark – Graz</td><td>Burgenland – Eisenstadt</td></tr>
</table>
<p>Der höchste Berg ist der <b>Großglockner</b>, der längste Fluss die <b>Donau</b>, der größte See der <b>Neusiedler See</b>.</p>

<h4>Sicher im Verkehr</h4>
<ul><li>Als Fußgänger auf dem <b>Gehsteig</b> gehen.</li>
<li>Die Straße am <b>Zebrastreifen</b> oder bei <b>Grün</b> an der Ampel überqueren.</li>
<li>Vorher <b>links – rechts – links</b> schauen und mit den Autofahrern Blickkontakt suchen.</li>
<li>Nie zwischen parkenden Autos auf die Straße laufen.</li></ul>
<p><b>Mit dem Rad:</b> Unter 12 Jahren immer mit <b>Helm</b>. Allein auf der Straße fahren darfst du unter 12 nur mit dem <b>Radfahrausweis</b> (Prüfung meist in der 4. Klasse), sonst mit einer Begleitperson ab 16 Jahren. Ab 12 brauchst du keinen Ausweis mehr. Ein sicheres Rad hat zwei Bremsen, Licht vorne (weiß) und hinten (rot), Rückstrahler und eine Klingel.</p>`,

"sachunterricht.zeit": `
<h4>Früher und heute</h4>
<table>
<tr><th>Früher (als die Großeltern Kinder waren)</th><th>Heute</th></tr>
<tr><td>Telefon mit Kabel, oft nur eines im Haus</td><td>Handy für fast jeden</td></tr>
<tr><td>Briefe schreiben</td><td>Nachrichten und E-Mails</td></tr>
<tr><td>wenige Fernsehsender, kein Internet</td><td>Internet, Streaming, Tablets</td></tr>
<tr><td>viel draußen spielen, wenig Spielzeug</td><td>viele Spielsachen und Bildschirme</td></tr>
</table>
<div class="tipp">Frag deine Großeltern: Wie war die Schule? Was habt ihr gespielt? Was hat ein Eis gekostet?</div>

<h4>Eine Zeitleiste der Familie</h4>
<p>Auf einer Zeitleiste stehen die Ereignisse der Reihe nach – von früher (links) nach heute (rechts): Geburt der Großeltern, Hochzeit der Eltern, Geburt der Kinder, erster Schultag …</p>
<p>Ein <b>Stammbaum</b> zeigt, wer mit wem verwandt ist: Großeltern → Eltern → Kinder.</p>

<h4>Regeln und Kinderrechte</h4>
<p>Regeln helfen, dass alle gut zusammenleben – in der Familie, in der Schule, im Straßenverkehr.</p>
<p>Alle Kinder auf der Welt haben <b>Kinderrechte</b>, zum Beispiel:</p>
<ul><li>das Recht, zur Schule zu gehen und zu lernen</li><li>das Recht auf Gesundheit und genug zu essen</li><li>das Recht auf Schutz vor Gewalt</li><li>das Recht, zu spielen und sich zu erholen</li><li>das Recht, seine Meinung zu sagen</li></ul>

<h4>Medien sinnvoll nutzen</h4>
<ul><li>Bildschirmzeit mit den Eltern ausmachen – und Pausen machen.</li>
<li>Nie Namen, Adresse, Schule oder Fotos an Fremde im Internet schicken.</li>
<li>Wenn dir etwas komisch vorkommt oder Angst macht: Erwachsenen davon erzählen.</li></ul>

<h4>Müll vermeiden und trennen</h4>
<p><b>Vermeiden</b> ist am besten: Jausenbox und Trinkflasche statt Verpackung. Was übrig bleibt, wird <b>getrennt</b>: Papier, Glas, Plastik und Metall, Bioabfall, Restmüll. So kann man vieles wiederverwerten (<b>Recycling</b>).</p>`,

/* ======================= ENGLISCH ======================= */

"englisch.hoeren": `
<h4>Classroom English – Anweisungen verstehen</h4>
<table>
<tr><td>Stand up, please.</td><td>Steh bitte auf.</td></tr>
<tr><td>Sit down, please.</td><td>Setz dich bitte.</td></tr>
<tr><td>Open your book.</td><td>Öffne dein Buch.</td></tr>
<tr><td>Listen!</td><td>Hör zu!</td></tr>
<tr><td>Be quiet, please.</td><td>Sei bitte leise.</td></tr>
<tr><td>Come here.</td><td>Komm her.</td></tr>
<tr><td>Look at the picture.</td><td>Schau das Bild an.</td></tr>
</table>

<h4>Introducing yourself – sich vorstellen</h4>
<div class="bsp">A: Hello! What's your name?<br>B: Hi! My name is Leo. / I'm Leo.<br>A: How old are you?<br>B: I'm eight. / I'm nine.<br>A: How are you?<br>B: I'm fine, thank you.</div>

<h4>I like … – Was ich mag</h4>
<div class="bsp">I like pizza. [[smile]] · I don't like spiders. [[frown]]<br>Do you like dogs? – Yes, I do. / No, I don't.<br>My favourite colour is blue.</div>

<h4>Songs and rhymes</h4>
<p>Lieder helfen beim Lernen! Sing mit, auch wenn du nicht jedes Wort verstehst. Bewegungen dazu machen – so merkst du dir die Wörter noch besser (z. B. „Head, shoulders, knees and toes“).</p>`,

"englisch.wortschatz": `
<h4>Colours – Farben</h4>
<p>red (rot), blue (blau), yellow (gelb), green (grün), orange, pink (rosa), purple (lila), brown (braun), black (schwarz), white (weiß), grey (grau)</p>

<h4>Numbers – Zahlen</h4>
<p>1 one · 2 two · 3 three · 4 four · 5 five · 6 six · 7 seven · 8 eight · 9 nine · 10 ten · 11 eleven · 12 twelve · 13 thirteen · 14 fourteen · 15 fifteen · 20 twenty</p>

<h4>Animals – Tiere</h4>
<p>dog (Hund), cat (Katze), mouse (Maus), horse (Pferd), cow (Kuh), pig (Schwein), bird (Vogel), fish (Fisch), rabbit (Kaninchen), lion (Löwe), elephant (Elefant), monkey (Affe)</p>

<h4>Family and body – Familie und Körper</h4>
<p>mum, dad, brother, sister, grandma, grandpa, baby · head (Kopf), eyes (Augen), ears (Ohren), nose (Nase), mouth (Mund), hand, arm, leg (Bein), foot (Fuß)</p>

<h4>Clothes – Kleidung</h4>
<p>T-shirt, jumper (Pullover), trousers (Hose), skirt (Rock), dress (Kleid), shoes (Schuhe), socks, cap, jacket</p>

<h4>Food, drinks and weather – Essen, Trinken, Wetter</h4>
<p>apple, banana, bread, cheese, milk, water, juice, cake, ice cream · It's sunny [[sun]] · It's rainy [[rain]] · It's cold [[snow]] · It's hot [[hot]] · It's windy [[wind]]</p>

<h4>In the classroom</h4>
<p>pencil (Bleistift), pen (Füller/Kuli), rubber (Radiergummi), ruler (Lineal), book, school bag (Schultasche), table, chair (Sessel), board (Tafel)</p>
<div class="tipp">Kleb kleine Zettel mit den englischen Wörtern auf Dinge zu Hause: „door“, „window“, „bed“ …</div>`,

"englisch.lesen-schreiben": `
<h4>Englisch lesen</h4>
<p>Im Englischen spricht man viele Wörter anders, als man sie schreibt:</p>
<div class="bsp">two → „tu“ · eight → „eit“ · school → „skuul“ · house → „haus“</div>
<p>Darum: Erst hören und nachsprechen, dann das geschriebene Wort anschauen.</p>

<h4>Richtig abschreiben</h4>
<ol><li>Schau dir das Wort genau an.</li><li>Sprich es leise und buchstabiere es: d-o-g.</li><li>Schreib es Buchstabe für Buchstabe ab.</li><li>Vergleiche – stimmt alles?</li></ol>
<div class="merk"><b>I</b> (ich) schreibt man im Englischen immer <b>groß</b>. Auch die Wochentage: Monday, Tuesday …</div>

<h4>Einfache Sätze zu Bildern</h4>
<div class="bsp">This is a cat. [[cat]] · The cat is black.<br>I have got a red ball. [[ball]]<br>The sun is yellow. [[sun]]<br>I can see three birds. [[bird]][[bird]][[bird]]</div>
<p>Lies den Satz und such das passende Bild – achte auf <b>Farben</b>, <b>Zahlen</b> und <b>Tiere</b>.</p>`,

/* ======================= MUSIK UND BILDNERISCHE ERZIEHUNG ======================= */

"musik.musik-t": `
<h4>Lieder singen</h4>
<ul><li>Gerade stehen oder sitzen, locker atmen.</li><li>Erst gut zuhören, dann mitsingen.</li><li>Den Text zuerst sprechen, dann singen.</li></ul>

<h4>Rhythmus</h4>
<p>Ein Rhythmus ist ein Muster aus langen und kurzen Tönen. Du kannst ihn klatschen, stampfen oder auf den Tisch klopfen.</p>
<div class="tipp">Rhythmussprache: <b>ta</b> = Viertel (ein Schlag) · <b>ti-ti</b> = zwei Achtel (zwei schnelle) · <b>ta-a</b> = Halbe (zwei Schläge lang)</div>

<h4>Notenwerte</h4>
<table>
<tr><th>Note</th><th>Wie lang?</th></tr>
<tr><td>Ganze Note</td><td>4 Schläge</td></tr>
<tr><td>Halbe Note</td><td>2 Schläge</td></tr>
<tr><td>Viertelnote</td><td>1 Schlag</td></tr>
<tr><td>Achtelnote</td><td>einen halben Schlag</td></tr>
</table>

<h4>Instrumente</h4>
<table>
<tr><td><b>Streichen</b></td><td>Geige, Cello – mit einem Bogen</td></tr>
<tr><td><b>Blasen</b></td><td>Blockflöte, Trompete, Klarinette</td></tr>
<tr><td><b>Schlagen</b></td><td>Trommel, Xylofon, Triangel</td></tr>
<tr><td><b>Zupfen</b></td><td>Gitarre, Harfe</td></tr>
<tr><td><b>Tasten</b></td><td>Klavier, Keyboard</td></tr>
</table>

<h4>Musik hören und beschreiben</h4>
<p>Ist die Musik <b>schnell oder langsam</b>? <b>Laut oder leise</b>? Klingt sie <b>fröhlich, traurig, spannend</b> oder <b>gruselig</b>? Welche Instrumente hörst du? Woran denkst du dabei?</p>`,

"musik.kunst-t": `
<h4>Farben mischen</h4>
<p>Die drei <b>Grundfarben</b> sind <b>Gelb</b>, <b>Rot</b> und <b>Blau</b>. Daraus kannst du die anderen mischen:</p>
<div class="bsp">Gelb + Rot = <b>Orange</b> · Gelb + Blau = <b>Grün</b> · Rot + Blau = <b>Violett (Lila)</b></div>
<div class="fig" data-g="farbmischen">Die drei Grundfarben und was beim Mischen entsteht.</div>
<ul><li>Mit <b>Weiß</b> wird eine Farbe <b>heller</b>, mit <b>Schwarz</b> <b>dunkler</b>.</li>
<li><b>Warme Farben:</b> Rot, Orange, Gelb (wie Feuer und Sonne).</li>
<li><b>Kalte Farben:</b> Blau, Türkis, Grünblau (wie Wasser und Eis).</li></ul>
<div class="fig" data-g="warm-kalt">Warme Farben wirken wie Sonne und Feuer, kalte wie Wasser und Eis.</div>

<h4>Techniken ausprobieren</h4>
<ul><li><b>Wasserfarben:</b> Pinsel nicht zu nass. Nass in nass malen – die Farben verlaufen ineinander.</li>
<li><b>Wachsmalkreiden:</b> kräftig malen, darüber Wasserfarbe – die Kreide bleibt sichtbar.</li>
<li><b>Collage:</b> Papier ausschneiden oder reißen und zu einem Bild kleben.</li>
<li><b>Stempeldruck:</b> mit Kartoffel, Korken oder Schwamm Muster drucken.</li></ul>
<div class="fig" data-g="techniken">Vier Techniken zum Ausprobieren.</div>

<h4>Ein Bild planen</h4>
<ol><li>Überlege: Was will ich malen?</li><li>Was ist <b>vorne</b> (groß, unten im Bild), was ist <b>hinten</b> (klein, weiter oben)?</li><li>Mit Bleistift leicht vorzeichnen.</li><li>Erst große Flächen, dann die kleinen Details.</li><li>Das ganze Blatt ausnutzen!</li></ol>
<div class="fig" data-g="raumtiefe">Die Bäume sind gleich groß – aber die hinteren malt man kleiner und weiter oben.</div>

<h4>Ein Kunstwerk betrachten</h4>
<p>Was siehst du? Welche Farben und Formen? Wie fühlt sich das Bild an – fröhlich, ruhig, wild? Was gefällt dir daran, was nicht? Was glaubst du, wollte der Künstler oder die Künstlerin zeigen?</p>`

});
