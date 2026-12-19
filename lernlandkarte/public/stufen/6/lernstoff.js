/* Lernstoff 6. Schulstufe (Mittelschule, 6. Schulstufe) – Teil 1: Mathematik, Deutsch, Englisch
   Schlüssel "<fach>.<thema>" wie in der Lernlandkarte. Inhalt = HTML.
   Bausteine: <h4>, <p>, <ul>/<ol>, <table>, <div class="merk">, <div class="bsp">, <div class="tipp">, <pre class="calc"> */
window.LERN = Object.assign(window.LERN || {}, {

/* ======================= MATHEMATIK ======================= */

"mathe.teiler": `
<h4>Teiler und Vielfache</h4>
<p>Eine Zahl <b>t</b> ist ein <b>Teiler</b> von <b>a</b>, wenn a : t ohne Rest aufgeht. Die <b>Vielfachen</b> einer Zahl bekommst du, wenn du sie mit 1, 2, 3, … malnimmst.</p>
<div class="bsp">Teilermenge von 12: T<sub>12</sub> = {1, 2, 3, 4, 6, 12}<br>Vielfache von 4: V<sub>4</sub> = {4, 8, 12, 16, 20, 24, …}</div>
<div class="tipp">Teiler findest du paarweise: 1·12, 2·6, 3·4. Sobald sich die Paare wiederholen, bist du fertig.</div>
<div class="fig" data-g="teilerpaare" data-a='{"n":12}'>Jedes Rechteck aus 12 Kästchen liefert ein Teilerpaar von 12.</div>

<h4>Teilbarkeitsregeln</h4>
<table>
<tr><th>Teilbar durch</th><th>wenn …</th><th>Beispiel</th></tr>
<tr><td>2</td><td>die letzte Ziffer gerade ist (0, 2, 4, 6, 8)</td><td>3 57<b>4</b> [[ok]]</td></tr>
<tr><td>3</td><td>die <b>Ziffernsumme</b> durch 3 teilbar ist</td><td>471: 4+7+1 = 12 [[ok]]</td></tr>
<tr><td>4</td><td>die letzten zwei Ziffern durch 4 teilbar sind</td><td>1 3<b>16</b>: 16 [[ok]]</td></tr>
<tr><td>5</td><td>die letzte Ziffer 0 oder 5 ist</td><td>8 43<b>5</b> [[ok]]</td></tr>
<tr><td>9</td><td>die Ziffernsumme durch 9 teilbar ist</td><td>738: 7+3+8 = 18 [[ok]]</td></tr>
<tr><td>10</td><td>die letzte Ziffer 0 ist</td><td>9 07<b>0</b> [[ok]]</td></tr>
<tr><td>25</td><td>die letzten zwei Ziffern 00, 25, 50 oder 75 sind</td><td>2 4<b>75</b> [[ok]]</td></tr>
</table>

<h4>Primzahlen und Primfaktorzerlegung</h4>
<p>Eine <b>Primzahl</b> hat <b>genau zwei</b> Teiler: 1 und sich selbst. Die 1 ist <b>keine</b> Primzahl (sie hat nur einen Teiler).</p>
<div class="achtung"><b>2</b> ist die einzige gerade Primzahl. Und Vorsicht bei Zahlen wie 51, 57 oder 91 – sie sehen wie Primzahlen aus, sind aber 3 · 17, 3 · 19 und 7 · 13.</div>
<p>Primzahlen bis 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47</p>
<p>Jede Zahl lässt sich als Produkt von Primzahlen schreiben. Teile immer durch die kleinste Primzahl, die geht:</p>
<pre class="calc">60 : 2 = 30
30 : 2 = 15
15 : 3 =  5
 5 : 5 =  1     →  60 = 2 · 2 · 3 · 5</pre>

<h4>Größter gemeinsamer Teiler (ggT)</h4>
<p>Der ggT ist die <b>größte Zahl, die beide Zahlen ohne Rest teilt</b>.</p>
<p><b>Weg 1 – Teilermengen vergleichen</b> (gut bei kleinen Zahlen):</p>
<div class="bsp">ggT(12, 18)?<br>T<sub>12</sub> = {1, <mark>2</mark>, <mark>3</mark>, 4, <mark>6</mark>, 12}<br>T<sub>18</sub> = {1, <mark>2</mark>, <mark>3</mark>, <mark>6</mark>, 9, 18}<br>Gemeinsam: 1, 2, 3, 6 → der größte ist <b>ggT = 6</b></div>
<p><b>Weg 2 – Primfaktoren</b> (gut bei großen Zahlen): Zerlege beide Zahlen. Nimm die Faktoren, die in <b>beiden</b> vorkommen, so oft sie in beiden vorkommen, und multipliziere.</p>
<div class="bsp">ggT(24, 36)?<br>24 = <mark>2 · 2</mark> · 2 · <mark>3</mark><br>36 = <mark>2 · 2</mark> · <mark>3</mark> · 3<br>Gemeinsam: 2 · 2 · 3 → <b>ggT = 12</b></div>

<h4>Kleinstes gemeinsames Vielfaches (kgV)</h4>
<p>Das kgV ist die <b>kleinste Zahl, die in beiden Einmaleins-Reihen vorkommt</b>.</p>
<p><b>Weg 1 – Vielfache aufschreiben</b>, bis die erste Zahl doppelt vorkommt:</p>
<div class="bsp">kgV(4, 6)?<br>V<sub>4</sub> = {4, 8, <mark>12</mark>, 16, 20, 24, …}<br>V<sub>6</sub> = {6, <mark>12</mark>, 18, 24, …}<br>Die erste gemeinsame Zahl: <b>kgV = 12</b></div>
<div class="fig" data-g="sprung" data-a='{"s":[4,6],"b":24,"hl":[12,24]}'>Die 4er- und die 6er-Sprünge landen zum ersten Mal gemeinsam bei 12 – das ist das kgV. Danach wieder bei 24, 36 …</div>
<p><b>Weg 2 – Primfaktoren:</b> Nimm <b>jeden</b> Faktor so oft, wie er <b>höchstens</b> in einer der Zahlen vorkommt.</p>
<div class="bsp">kgV(12, 18)?<br>12 = 2 · 2 · 3<br>18 = 2 · 3 · 3<br>2 kommt höchstens zweimal vor, 3 höchstens zweimal → 2 · 2 · 3 · 3 = <b>kgV = 36</b></div>
<p><b>Weg 3 – Vielfache der größeren Zahl prüfen:</b> 18, 36 … – ist 36 durch 12 teilbar? Ja → kgV = 36.</p>
<div class="merk">ggT: Was haben beide <b>gemeinsam</b>? (Ergebnis ≤ kleinere Zahl)<br>kgV: Was brauche ich, damit <b>beide hineinpassen</b>? (Ergebnis ≥ größere Zahl)<br>Kontrolle: ggT · kgV = Zahl 1 · Zahl 2 → 6 · 36 = 216 = 12 · 18 [[ok]]</div>

<h4>ggT oder kgV in Textaufgaben?</h4>
<table>
<tr><th>ggT, wenn …</th><th>kgV, wenn …</th></tr>
<tr><td>etwas in <b>möglichst große, gleiche Teile</b> geteilt wird, ohne Rest</td><td>gefragt ist, <b>wann etwas wieder gleichzeitig</b> passiert</td></tr>
<tr><td>Schlüsselwörter: „größtmöglich“, „gleich lang“, „ohne Rest aufteilen“</td><td>Schlüsselwörter: „wieder zusammen“, „frühestens“, „gemeinsam“</td></tr>
</table>
<div class="bsp">Zwei Bänder sind 24 cm und 36 cm lang. Sie sollen in gleich lange, möglichst lange Stücke geschnitten werden.<br>→ ggT(24, 36) = 12. Jedes Stück ist <b>12 cm</b> lang (2 + 3 = 5 Stücke).</div>
<div class="fig" data-g="band" data-a='{"l":[24,36],"p":12,"e":"cm"}'>12 cm passt in beide Bänder ohne Rest – und kein längeres Stück tut das.</div>
<div class="bsp">Bus A fährt alle 12 Minuten, Bus B alle 18 Minuten. Um 8:00 fahren beide gleichzeitig ab. Wann wieder?<br>→ kgV(12, 18) = 36. Um <b>8:36 Uhr</b>.</div>`,

"mathe.bruch": `
<h4>Was ist ein Bruch?</h4>
<p>Ein Bruch beschreibt einen Teil eines Ganzen. Oben steht der <b>Zähler</b>, unten der <b>Nenner</b>.</p>
<ul><li>Der <b>Nenner</b> (unten) sagt, in wie viele gleiche Teile das Ganze geteilt wird.</li>
<li>Der <b>Zähler</b> (oben) sagt, wie viele dieser Teile genommen werden.</li></ul>
<div class="bsp">{3/4} einer Pizza: Die Pizza wird in 4 gleiche Stücke geschnitten, du nimmst 3.</div>
<div class="fig" data-g="bruch-kreis" data-a='{"f":["1/2","3/4","5/8","1/3"]}'>Der Nenner sagt, in wie viele gleiche Teile der Kreis geteilt ist – der Zähler, wie viele gefärbt sind.</div>

<h4>Echte, unechte Brüche und gemischte Zahlen</h4>
<ul><li><b>Echter Bruch:</b> Zähler kleiner als Nenner, also weniger als ein Ganzes ({2/5}).</li>
<li><b>Unechter Bruch:</b> Zähler größer oder gleich Nenner ({7/3}).</li>
<li><b>Gemischte Zahl:</b> Ganze + Bruch ({2 1/3}).</li></ul>
<div class="bsp">Unecht → gemischt: {7/3} → 7 : 3 = 2 Rest 1 → <b>{2 1/3}</b><br>Gemischt → unecht: {2 3/4} → 2 · 4 + 3 = 11 → <b>{11/4}</b></div>

<h4>Erweitern und Kürzen</h4>
<p><b>Erweitern:</b> Zähler und Nenner mit derselben Zahl <b>multiplizieren</b>. <b>Kürzen:</b> Zähler und Nenner durch dieselbe Zahl <b>dividieren</b>. Der Wert des Bruchs bleibt gleich – nur die Stücke werden feiner oder gröber.</p>
<div class="bsp">Erweitern mit 4: {2/3} = {8/12}<br>Kürzen durch 6: {18/24} = {3/4} (6 ist der ggT von 18 und 24 → vollständig gekürzt)</div>
<div class="tipp">Kürze immer so weit wie möglich. Am schnellsten geht es mit dem ggT von Zähler und Nenner.</div>
<div class="achtung">Immer <b>Zähler und Nenner</b> mit derselben Zahl! {2/3} = {4/3} ist falsch – da wurde nur der Zähler verdoppelt. Und: Kürzen geht nur bei Malrechnungen, nie bei Summen.</div>

<h4>Brüche vergleichen und ordnen</h4>
<ul><li><b>Gleicher Nenner:</b> Der Bruch mit dem größeren Zähler ist größer ({5/8} &gt; {3/8}).</li>
<li><b>Gleicher Zähler:</b> Der Bruch mit dem kleineren Nenner ist größer ({1/3} &gt; {1/5} – größere Stücke!).</li>
<li><b>Sonst:</b> Auf einen gemeinsamen Nenner bringen (am besten das kgV der Nenner).</li></ul>
<div class="bsp">{3/4} oder {5/6}? kgV(4, 6) = 12 → {3/4} = {9/12} und {5/6} = {10/12} → <b>{5/6} ist größer</b>.</div>
<div class="fig" data-g="bruch-balken" data-a='{"r":["9/12","10/12"],"t":["3/4 = 9/12","5/6 = 10/12"]}'>Mit gleichem Nenner sieht man sofort, welcher Bruch mehr ist.</div>

<h4>Brüche am Zahlenstrahl</h4>
<p>Teile die Strecke von 0 bis 1 in so viele gleiche Teile, wie der Nenner angibt. Zähle dann so viele Teile ab, wie der Zähler sagt. Für {5/4} gehst du über die 1 hinaus.</p>
<div class="fig" data-g="zahlenstrahl" data-a='{"a":0,"b":2,"t":0.25,"l":1,"n":4,"p":[[1.25,"5/4"]]}'>Viertel am Zahlenstrahl: {5/4} liegt ein Viertel hinter der 1.</div>

<h4>Addieren und Subtrahieren</h4>
<div class="merk">Nur <b>gleichnamige</b> Brüche (gleicher Nenner) kann man addieren und subtrahieren: Zähler rechnen, Nenner bleibt.<br><span class="bad">Falsch:</span> {1/2} + {1/3} = {2/5} – Nenner werden <b>nie</b> addiert!</div>
<div class="bsp">Gleichnamig: {2/7} + {3/7} = {5/7}<br>Ungleichnamig: {1/4} + {1/6} = {3/12} + {2/12} = <b>{5/12}</b><br>Subtraktion: {5/6} − {1/4} = {10/12} − {3/12} = <b>{7/12}</b><br>Gemischte Zahlen: {2 1/2} + {1 1/3} = 3 + {3/6} + {2/6} = <b>{3 5/6}</b></div>
<div class="fig" data-g="bruch-balken" data-a='{"r":["1/4","3/12","2/12","5/12"],"t":["1/4","1/4 = 3/12","1/6 = 2/12","zusammen 5/12"]}'>Erst wenn beide Brüche Zwölftel sind, kann man die Stücke einfach zusammenzählen.</div>
<p>Am Ende: kürzen, und unechte Brüche als gemischte Zahl schreiben.</p>

<h4>Bruchteile von Größen</h4>
<p>„{3/4} von 20 €“: zuerst durch den Nenner teilen, dann mal den Zähler.</p>
<div class="bsp">{3/4} von 20 € = 20 € : 4 · 3 = 5 € · 3 = <b>15 €</b><br>{2/5} von 1 h = 60 min : 5 · 2 = <b>24 min</b></div>
<h4>Multiplizieren und Dividieren</h4>
<p><b>Multiplizieren:</b> Zähler mal Zähler, Nenner mal Nenner. Vorher kürzen spart Arbeit („über Kreuz“ kürzen ist erlaubt).</p>
<div class="bsp">{2/3} · {4/5} = {8/15}<br>{3/4} · {2/9} → über Kreuz kürzen (3 mit 9, 2 mit 4) → {1/2} · {1/3} = <b>{1/6}</b><br>{3/5} · 10 = {30/5} = <b>6</b></div>
<p>„Mal“ bei Brüchen heißt oft „von“: {1/2} · {3/4} ist die Hälfte von {3/4}, also {3/8}. Das Ergebnis wird <b>kleiner</b>, wenn man mit einem echten Bruch multipliziert.</p>
<p><b>Dividieren:</b> Mit dem <b>Kehrwert</b> multiplizieren. Den Kehrwert bekommst du, wenn du Zähler und Nenner vertauschst.</p>
<div class="bsp">{3/4} : {1/2} = {3/4} · {2/1} = {6/4} = <b>{1 1/2}</b> (in {3/4} passt {1/2} anderthalbmal hinein)<br>{4/5} : 2 = {4/5} · {1/2} = <b>{2/5}</b></div>
<div class="merk">Gemischte Zahlen vor dem Multiplizieren und Dividieren immer zuerst in <b>unechte Brüche</b> umwandeln: {1 1/2} · {2/3} = {3/2} · {2/3} = 1.</div>`,

"mathe.dezimal": `
<h4>Stellenwerte</h4>
<p>Rechts vom Komma kommen <b>Zehntel</b>, <b>Hundertstel</b>, <b>Tausendstel</b>.</p>
<table><tr><th>Z</th><th>E</th><th>,</th><th>z</th><th>h</th><th>t</th></tr><tr><td>1</td><td>3</td><td>,</td><td>4</td><td>5</td><td>7</td></tr></table>
<p>13,457 = 13 + {4/10} + {5/100} + {7/1000}</p>

<h4>Bruch ↔ Dezimalzahl</h4>
<ul><li><b>Bruch → Dezimalzahl:</b> auf Nenner 10, 100 oder 1000 erweitern – oder Zähler durch Nenner dividieren.</li>
<li><b>Dezimalzahl → Bruch:</b> als Zehntel/Hundertstel/Tausendstel schreiben und kürzen.</li></ul>
<div class="bsp">{3/4} = {75/100} = <b>0,75</b> &nbsp;·&nbsp; {1/8} = 1 : 8 = <b>0,125</b> &nbsp;·&nbsp; {1/3} = 0,333… (periodisch)<br>0,35 = {35/100} = <b>{7/20}</b></div>
<div class="fig" data-g="hunderterfeld" data-a='{"z":35,"t":["0,35","35 %"],"fr":1}'>Dieselbe Menge, drei Schreibweisen: 35 von 100 Kästchen.</div>
<table><tr><th>{1/2}</th><th>{1/4}</th><th>{3/4}</th><th>{1/5}</th><th>{1/10}</th><th>{1/100}</th></tr><tr><td>0,5</td><td>0,25</td><td>0,75</td><td>0,2</td><td>0,1</td><td>0,01</td></tr></table>

<h4>Vergleichen und Runden</h4>
<p>Vergleiche Stelle für Stelle von links. Nullen am Ende hängen hilft: 0,5 = 0,50 → 0,50 &gt; 0,45.</p>
<div class="merk">Runden: Schau auf die Ziffer <b>rechts</b> von der Rundungsstelle. 0–4 → abrunden, 5–9 → aufrunden.</div>
<div class="bsp">3,467 auf Zehntel: Ziffer dahinter ist 6 → <b>3,5</b><br>3,467 auf Hundertstel: Ziffer dahinter ist 7 → <b>3,47</b></div>

<h4>Rechnen</h4>
<p><b>Addieren/Subtrahieren:</b> Komma unter Komma schreiben, leere Stellen mit 0 füllen.</p>
<pre class="calc">  12,50
+  3,75
-------
  16,25</pre>
<p><b>Multiplizieren:</b> Ohne Komma rechnen. Dann so viele Kommastellen setzen, wie beide Faktoren <b>zusammen</b> haben.</p>
<div class="bsp">2,5 · 1,3 → 25 · 13 = 325 → 1 + 1 = 2 Kommastellen → <b>3,25</b><br>· 10: Komma 1 Stelle nach rechts (3,47 · 10 = 34,7) &nbsp;·&nbsp; : 10: nach links (3,47 : 10 = 0,347)</div>
<p><b>Dividieren durch eine natürliche Zahl:</b> Normal dividieren. Wenn du beim Teilen über das Komma kommst, setzt du im Ergebnis das Komma.</p>
<div class="bsp">7,5 : 3 = <b>2,5</b></div>
<p><b>Dividieren durch eine Dezimalzahl:</b> Bei beiden Zahlen das Komma gleich weit nach rechts schieben, bis der Divisor keine Kommastelle mehr hat.</p>
<div class="bsp">4,8 : 0,6 = 48 : 6 = <b>8</b> &nbsp;·&nbsp; 1,44 : 0,12 = 144 : 12 = <b>12</b></div>

<h4>Größen umrechnen</h4>
<table>
<tr><th>Länge</th><td>1 km = 1000 m · 1 m = 10 dm = 100 cm = 1000 mm</td></tr>
<tr><th>Masse</th><td>1 t = 1000 kg · 1 kg = 100 dag = 1000 g · 1 dag = 10 g</td></tr>
<tr><th>Zeit</th><td>1 h = 60 min · 1 min = 60 s · 1 d = 24 h</td></tr>
</table>
<div class="bsp">2,35 m = 235 cm &nbsp;·&nbsp; 750 g = 75 dag = 0,75 kg &nbsp;·&nbsp; 1,5 h = 1 h 30 min</div>
<div class="merk">Achtung bei der Zeit: 1,5 h sind <b>nicht</b> 1 h 50 min! Die Zeit hat keine Zehnerschritte (0,5 h = 30 min, 0,25 h = 15 min).</div>
<div class="achtung">0,5 · 0,5 = <b>0,25</b> – nicht 2,5 und nicht 0,025. Zähle die Kommastellen beider Faktoren: 1 + 1 = 2. Beim Multiplizieren schreibt man das Komma <b>nicht</b> untereinander – das gilt nur beim Addieren und Subtrahieren.</div>`,

"mathe.prozent": `
<h4>Was bedeutet Prozent?</h4>
<p><b>Prozent heißt „von Hundert“.</b> 1 % = {1/100} = 0,01. Prozent ist also nur eine andere Schreibweise für Hundertstel.</p>
<table>
<tr><th>Prozent</th><th>Bruch</th><th>Dezimalzahl</th></tr>
<tr><td>100 %</td><td>1 (das Ganze)</td><td>1</td></tr>
<tr><td>75 %</td><td>{3/4}</td><td>0,75</td></tr>
<tr><td>50 %</td><td>{1/2}</td><td>0,5</td></tr>
<tr><td>25 %</td><td>{1/4}</td><td>0,25</td></tr>
<tr><td>20 %</td><td>{1/5}</td><td>0,2</td></tr>
<tr><td>10 %</td><td>{1/10}</td><td>0,1</td></tr>
<tr><td>1 %</td><td>{1/100}</td><td>0,01</td></tr>
</table>
<div class="merk">Bruch → Prozent: auf Nenner 100 bringen. Dezimalzahl → Prozent: Komma 2 Stellen nach rechts (0,35 = 35 %).</div>

<h4>Anteile in Prozent angeben</h4>
<div class="bsp">12 von 40 Kindern fahren mit dem Rad.<br>{12/40} = {3/10} = {30/100} = <b>30 %</b></div>
<div class="fig" data-g="hunderterfeld" data-a='{"z":30,"t":["0,3","30 %"],"fr":1}'>30 % heißt: 30 von 100 Kästchen.</div>
<div class="bsp">7 von 20 Aufgaben richtig: {7/20} = {35/100} = <b>35 %</b></div>

<h4>Prozent einer Größe berechnen</h4>
<p>Am leichtesten über <b>10 %</b> oder über den Bruch:</p>
<ul><li>50 % = die Hälfte → : 2</li><li>25 % = ein Viertel → : 4</li><li>10 % = ein Zehntel → : 10</li><li>1 % → : 100</li></ul>
<div class="bsp">30 % von 80 €: 10 % = 8 € → 30 % = 3 · 8 € = <b>24 €</b><br>75 % von 60 kg: 25 % = 15 kg → 75 % = <b>45 kg</b><br>5 % von 200 € = die Hälfte von 10 % (20 €) = <b>10 €</b></div>
<div class="fig" data-g="prozent" data-a='{"g":80,"e":"€","p":30}'>Der Prozentstreifen für 80 €: Jedes Zehntel ist 8 € wert, 30 % sind drei Zehntel.</div>
<div class="bsp">Ein Pulli kostet 45 €, es gibt 20 % Rabatt.<br>10 % = 4,50 € → 20 % = 9 € → neuer Preis: 45 € − 9 € = <b>36 €</b></div>
<h4>Die drei Begriffe</h4>
<table>
<tr><th>Begriff</th><th>Bedeutung</th><th>im Beispiel „30 % von 80 € sind 24 €“</th></tr>
<tr><td><b>Grundwert</b> G</td><td>das Ganze (100 %)</td><td>80 €</td></tr>
<tr><td><b>Prozentsatz</b> p</td><td>der Anteil in %</td><td>30 %</td></tr>
<tr><td><b>Prozentwert</b> W</td><td>der Anteil als Größe</td><td>24 €</td></tr>
</table>
<p><b>Prozentwert:</b> W = {G · p/100} &nbsp;·&nbsp; <b>Prozentsatz:</b> p = {W/G} · 100 &nbsp;·&nbsp; <b>Grundwert:</b> über 1 % rechnen.</p>
<div class="bsp">24 von 32 Aufgaben richtig – wie viel Prozent? 24 : 32 = 0,75 → <b>75 %</b><br>15 % der Kinder (6 Kinder) fahren mit dem Rad. Wie viele Kinder gibt es? 15 % = 6 → 5 % = 2 → 100 % = <b>40 Kinder</b></div>
<div class="achtung">Bei Rabatt und Preiserhöhung nicht vergessen, den Prozentwert <b>abzuziehen bzw. dazuzuzählen</b>! 20 % Rabatt auf 50 € heißt: Du zahlst 40 €, nicht 10 €.</div>`,

"mathe.geo": `
<h4>Winkel</h4>
<table>
<tr><th>Name</th><th>Größe</th></tr>
<tr><td>spitzer Winkel</td><td>kleiner als 90°</td></tr>
<tr><td>rechter Winkel</td><td>genau 90° (Zeichen: Viertelkreis mit Punkt)</td></tr>
<tr><td>stumpfer Winkel</td><td>zwischen 90° und 180°</td></tr>
<tr><td>gestreckter Winkel</td><td>genau 180°</td></tr>
<tr><td>überstumpfer Winkel</td><td>zwischen 180° und 360°</td></tr>
<tr><td>voller Winkel</td><td>360°</td></tr>
</table>
<div class="fig" data-g="winkel" data-a='{}'>Die vier wichtigsten Winkelarten. Der rechte Winkel wird mit Viertelkreis und Punkt markiert.</div>
<p><b>Messen mit dem Geodreieck:</b> Nullpunkt (Mitte der langen Kante) auf den Scheitel, lange Kante genau auf einen Schenkel legen. Dann an der Skala ablesen, die auf diesem Schenkel bei 0° beginnt.</p>
<div class="tipp">Vorher schätzen! Wenn der Winkel spitz aussieht, kann das Ergebnis nicht 130° sein – dann hast du die falsche Skala gelesen.</div>

<h4>Dreiecke</h4>
<ul><li>Nach Seiten: <b>gleichseitig</b> (3 gleiche Seiten), <b>gleichschenklig</b> (2 gleiche Seiten), <b>allgemein</b>.</li>
<li>Nach Winkeln: <b>spitzwinklig</b>, <b>rechtwinklig</b> (ein 90°-Winkel), <b>stumpfwinklig</b> (ein Winkel &gt; 90°).</li></ul>
<div class="merk">Die Winkelsumme im Dreieck ist immer <b>180°</b>. Im Viereck sind es <b>360°</b>.</div>

<h4>Vierecke</h4>
<table>
<tr><td><b>Quadrat</b></td><td>4 gleiche Seiten, 4 rechte Winkel</td></tr>
<tr><td><b>Rechteck</b></td><td>gegenüberliegende Seiten gleich lang, 4 rechte Winkel</td></tr>
<tr><td><b>Raute</b></td><td>4 gleiche Seiten, gegenüberliegende Seiten parallel</td></tr>
<tr><td><b>Parallelogramm</b></td><td>gegenüberliegende Seiten parallel und gleich lang</td></tr>
<tr><td><b>Trapez</b></td><td>mindestens 2 parallele Seiten</td></tr>
<tr><td><b>Deltoid (Drachen)</b></td><td>2 Paare gleich langer Nachbarseiten</td></tr>
</table>

<div class="fig" data-g="vierecke">Die wichtigsten Vierecke und woran man sie erkennt.</div>
<h4>Umfang und Flächeninhalt</h4>
<p>Der <b>Umfang</b> ist der Weg einmal rundherum (in cm, m …). Der <b>Flächeninhalt</b> ist, wie viel Fläche bedeckt ist (in cm², m² …).</p>
<table>
<tr><th>Figur</th><th>Umfang u</th><th>Flächeninhalt A</th></tr>
<tr><td>Rechteck</td><td>u = 2 · (a + b)</td><td>A = a · b</td></tr>
<tr><td>Quadrat</td><td>u = 4 · a</td><td>A = a · a</td></tr>
<tr><td>Dreieck</td><td>u = a + b + c</td><td>A = {g · h/2}</td></tr>
</table>
<div class="bsp">Rechteck 8 cm × 5 cm: u = 2 · (8 + 5) = <b>26 cm</b>, A = 8 · 5 = <b>40 cm²</b><br>Dreieck mit Grundlinie g = 6 cm und Höhe h = 4 cm: A = 6 · 4 : 2 = <b>12 cm²</b></div>
<div class="fig" data-g="rechteck" data-a='{"a":8,"b":5,"e":"cm"}'>Ein Rechteck mit 8 cm × 5 cm wird von 40 Zentimeterquadraten bedeckt.</div>
<div class="fig" data-g="dreieck" data-a='{"g":6,"h":4}'>Das Dreieck ist genau die Hälfte des Rechtecks mit gleicher Grundlinie und Höhe.</div>
<p>Die <b>Höhe</b> steht immer im rechten Winkel auf der Grundlinie – sie ist nicht die schräge Seite!</p>
<div class="merk">Flächeneinheiten haben die Umrechnungszahl <b>100</b>: 1 cm² = 100 mm², 1 dm² = 100 cm², 1 m² = 100 dm².</div>

<h4>Symmetrie</h4>
<ul><li><b>Achsensymmetrisch:</b> Man kann die Figur entlang einer Linie falten, sodass beide Hälften genau aufeinanderliegen (Quadrat: 4 Achsen, Rechteck: 2).</li>
<li><b>Punktsymmetrisch:</b> Dreht man die Figur um 180° um ihren Mittelpunkt, sieht sie gleich aus (Parallelogramm, Buchstaben S, N, Z).</li></ul>
<div class="fig" data-g="symmetrie" data-a='{}'>Links wird an der Achse gespiegelt, rechts um den Punkt Z gedreht.</div>
<p>Spiegeln an einer Achse: Jeden Eckpunkt im rechten Winkel zur Achse gleich weit auf die andere Seite übertragen, dann verbinden.</p>
<div class="tipp">Sauber zeichnen: spitzer Bleistift, Punkte mit kleinem Kreuz markieren und beschriften, das Geodreieck mit der Mittellinie auf die Achse legen.</div>
<h4>Zusammengesetzte Flächen</h4>
<p>Viele Flächen lassen sich in Rechtecke zerlegen – oder als großes Rechteck sehen, aus dem ein Stück fehlt.</p>
<div class="bsp">Ein L-förmiges Zimmer: Das ganze Rechteck wäre 8 m × 6 m = 48 m². Es fehlt eine Ecke mit 3 m × 2 m = 6 m².<br>A = 48 m² − 6 m² = <b>42 m²</b></div>
<div class="achtung">Umfang und Fläche nicht verwechseln: Der Umfang hat die Einheit <b>cm</b> (eine Länge), die Fläche <b>cm²</b>. Beim L-förmigen Zimmer ist der Umfang trotzdem 2 · (8 m + 6 m) = 28 m – die fehlende Ecke ändert ihn nicht!</div>`,

"mathe.ganze": `
<h4>Negative Zahlen</h4>
<p>Zahlen kleiner als 0 heißen <b>negativ</b> und bekommen ein Minus: −1, −2, −3 … Am Zahlenstrahl liegen sie <b>links</b> von der 0.</p>
<p>Wir brauchen sie für Temperaturen (−5 °C), Kontostände (−20 € Schulden) oder Höhen unter dem Meeresspiegel.</p>
<div class="fig" data-g="zahlenstrahl" data-a='{"a":-5,"b":5,"t":1,"l":1}'>Links von der 0 die negativen, rechts die positiven Zahlen.</div>

<h4>Vergleichen und Ordnen</h4>
<div class="merk">Je weiter <b>rechts</b> eine Zahl am Zahlenstrahl liegt, desto größer ist sie. Darum gilt: −2 &gt; −5 (−2 ist „wärmer“).</div>
<div class="bsp">Ordne von klein nach groß: 3, −7, 0, −1, 5 → <b>−7 &lt; −1 &lt; 0 &lt; 3 &lt; 5</b></div>
<p>Der <b>Betrag</b> ist der Abstand von 0, immer ohne Vorzeichen: |−6| = 6.</p>

<h4>Einfache Rechnungen</h4>
<p>Denke an den Zahlenstrahl oder ein Thermometer: <b>Plus</b> = nach rechts (wärmer), <b>Minus</b> = nach links (kälter).</p>
<div class="bsp">−3 + 5 = <b>2</b> (von −3 fünf Schritte nach rechts)<br>2 − 6 = <b>−4</b> (von 2 sechs Schritte nach links)<br>−4 − 3 = <b>−7</b><br>Morgens −6 °C, mittags 4 °C: Unterschied = <b>10 °C</b></div>
<div class="fig" data-g="zahlenstrahl" data-a='{"a":-5,"b":5,"t":1,"l":1,"j":[[-3,2,"+5"]],"p":[[-3,""],[2,""]]}'>−3 + 5 = 2: Von −3 aus fünf Schritte nach rechts.</div>
<div class="tipp">Für später: Eine negative Zahl abziehen ist dasselbe wie sie addieren: 3 − (−2) = 3 + 2 = 5.</div>
<div class="achtung">−5 ist <b>kleiner</b> als −2, auch wenn 5 größer ist als 2. Denk an die Temperatur: −5 °C ist kälter als −2 °C.</div>`,

/* ======================= DEUTSCH ======================= */

"deutsch.sprechen": `
<h4>Gut zuhören</h4>
<ul><li>Schau die Person an, unterbrich nicht.</li>
<li>Notiere beim Zuhören nur <b>Stichworte</b>, keine ganzen Sätze.</li>
<li>Achte auf die <b>W-Fragen</b>: Wer? Was? Wann? Wo? Wie? Warum?</li>
<li>Zusammenfassen: das Wichtigste in 2–3 Sätzen mit eigenen Worten.</li></ul>

<h4>Zusammenhängend erzählen</h4>
<p>Erzähle in der richtigen <b>Reihenfolge</b> und verbinde die Sätze: zuerst, danach, plötzlich, schließlich, am Ende. Bei Sachthemen: erst sagen, worum es geht, dann die wichtigsten Punkte, zum Schluss eine Zusammenfassung.</p>

<h4>Ein Referat vorbereiten</h4>
<ol><li><b>Thema</b> eingrenzen (nicht „Tiere“, sondern „Wie überwintert der Igel?“).</li>
<li><b>Informationen sammeln</b> aus Büchern und verlässlichen Internetseiten, Quellen notieren.</li>
<li><b>Gliedern:</b> Einleitung (Interesse wecken, Thema nennen) – Hauptteil (2 bis 4 Punkte) – Schluss (Zusammenfassung, eigene Meinung, Fragen).</li>
<li><b>Stichwortkarten</b> schreiben: wenige Wörter, groß, nummeriert.</li>
<li>Plakat oder Folien mit Bildern und wenig Text.</li>
<li><b>Üben</b> – laut, mit Uhr, vor jemandem.</li></ol>
<div class="tipp">Beim Vortrag: langsam sprechen, ins Publikum schauen, Pausen machen. Nicht ablesen – die Karten sind nur eine Hilfe.</div>

<h4>Meinung begründen</h4>
<p>Eine gute Begründung hat drei Teile:</p>
<div class="bsp"><b>Meinung:</b> Ich finde, wir sollten mehr Sport im Freien machen,<br><b>Begründung:</b> weil Bewegung an der frischen Luft gesund ist<br><b>Beispiel:</b> – nach dem Fußballspielen im Park kann ich mich besser konzentrieren.</div>
<p><b>Gesprächsregeln:</b> ausreden lassen, auf das Gesagte eingehen („Ich sehe das anders, weil …“), sachlich bleiben, niemanden auslachen.</p>`,

"deutsch.lesen": `
<h4>So verstehst du einen Text (Lesestrategie)</h4>
<ol><li><b>Überfliegen:</b> Überschrift, Bilder, fett gedruckte Wörter – worum geht es?</li>
<li><b>Fragen stellen:</b> Was möchte ich erfahren?</li>
<li><b>Genau lesen</b> und Wichtiges unterstreichen (nicht zu viel!).</li>
<li>Jeden <b>Absatz</b> mit einer kurzen Überschrift zusammenfassen.</li>
<li>Die <b>Hauptaussage</b> in einem Satz formulieren.</li></ol>

<h4>Fragen zum Text beantworten</h4>
<p>Lies die Frage genau und unterstreiche das Schlüsselwort. Suche die Stelle im Text und lies sie noch einmal. Antworte im ganzen Satz. Steht die Antwort nicht wörtlich da, musst du sie aus mehreren Hinweisen <b>schließen</b>.</p>

<h4>Textsorten unterscheiden</h4>
<table>
<tr><th>Textsorte</th><th>Merkmale</th></tr>
<tr><td><b>Erzählung</b></td><td>erfundene oder erlebte Handlung, Figuren, Spannungsbogen, oft Präteritum</td></tr>
<tr><td><b>Gedicht</b></td><td>Verse (Zeilen) und Strophen, oft Reime (Paarreim aabb, Kreuzreim abab), Rhythmus</td></tr>
<tr><td><b>Sachtext</b></td><td>informiert über Tatsachen, sachliche Sprache, Zwischenüberschriften, Grafiken</td></tr>
<tr><td><b>Märchen / Sage / Fabel</b></td><td>Märchen: Zauber, „Es war einmal“ · Sage: wahrer Kern, oft an einem echten Ort · Fabel: Tiere mit menschlichen Eigenschaften und einer Lehre</td></tr>
</table>

<h4>Ein Buch vorstellen</h4>
<ul><li>Titel, Autor:in, eventuell Verlag</li>
<li>Hauptfiguren kurz beschreiben</li>
<li>Worum geht es? (Anfang und Problem – das Ende nicht verraten!)</li>
<li>Eine spannende Stelle vorlesen</li>
<li>Deine Meinung mit Begründung und für wen das Buch passt</li></ul>

<h4>Unbekannte Wörter klären</h4>
<p>Zuerst aus dem <b>Zusammenhang</b> erschließen: Was würde hier Sinn ergeben? Dann die Wortbausteine anschauen (Un-ab-hängig-keit). Wenn es nicht klappt: Wörterbuch oder fragen.</p>`,

"deutsch.schreiben": `
<h4>Erlebniserzählung</h4>
<table>
<tr><th>Teil</th><th>Inhalt</th></tr>
<tr><td><b>Einleitung</b></td><td>Wer? Wo? Wann? Kurz und neugierig machend.</td></tr>
<tr><td><b>Hauptteil</b></td><td>Die Spannung steigt Schritt für Schritt bis zum <b>Höhepunkt</b>. Gefühle und Gedanken, wörtliche Rede, treffende Verben.</td></tr>
<tr><td><b>Schluss</b></td><td>Wie ging es aus? Kurz, eventuell ein Gedanke dazu.</td></tr>
</table>
<div class="merk">Erzählungen stehen im <b>Präteritum</b> (ich ging, sie rief). Die Überschrift macht neugierig, verrät aber nicht das Ende.</div>
<p><b>Lebendig schreiben:</b> statt „sagte“ – flüsterte, rief, murmelte, stotterte; statt „ging“ – schlich, rannte, stolperte. Satzanfänge abwechseln (Plötzlich … / Kurz darauf … / Ohne nachzudenken …).</p>

<h4>Bildergeschichte und Fantasieerzählung</h4>
<p>Schau dir alle Bilder zuerst genau an. Gib den Figuren Namen und schreibe, was zwischen den Bildern passiert. Der Höhepunkt ist meist auf dem vorletzten oder letzten Bild.</p>

<h4>Beschreibung (Person, Gegenstand, Vorgang)</h4>
<ul><li>Im <b>Präsens</b>, sachlich, genau – keine Spannung, keine Gefühle.</li>
<li><b>Person/Gegenstand:</b> zuerst der Gesamteindruck, dann vom Großen zum Kleinen oder von oben nach unten.</li>
<li><b>Vorgang</b> (z. B. Rezept, Bastelanleitung): Material zuerst, dann die Schritte in der richtigen Reihenfolge (zuerst, danach, anschließend).</li></ul>

<h4>Bericht</h4>
<p>Ein Bericht informiert <b>sachlich</b> über ein Ereignis (z. B. Unfall, Schulfest). Er beantwortet die W-Fragen: <b>Wer? Was? Wann? Wo? Wie? Warum? Welche Folgen?</b> Er steht im <b>Präteritum</b>, ohne Gefühle, ohne wörtliche Rede, in der richtigen zeitlichen Reihenfolge.</p>

<h4>Brief und E-Mail</h4>
<div class="bsp">Wien, 12. Dezember 2026<br><br>Liebe Oma,<br>vielen Dank für dein Paket! …<br><br>Liebe Grüße<br>dein Jonas</div>
<ul><li>Nach der Anrede kommt ein <b>Komma</b>, danach geht es <b>klein</b> weiter.</li>
<li>Förmlich: „Sehr geehrte Frau Huber,“ und die Anrede <b>Sie, Ihnen, Ihr</b> immer groß.</li>
<li>E-Mail: aussagekräftiger Betreff, freundlicher Gruß, keine Abkürzungen bei förmlichen Mails.</li></ul>

<h4>Texte überarbeiten (Checkliste)</h4>
<ol><li>Passt die Überschrift? Gibt es Einleitung, Hauptteil, Schluss?</li>
<li>Immer dieselbe Zeitform?</li>
<li>Wortwiederholungen ersetzen, verschiedene Satzanfänge?</li>
<li>Rechtschreibung und Satzzeichen – laut vorlesen hilft!</li></ol>
<div class="achtung">Die Zeitform nicht wechseln! „Wir gingen in den Wald. Plötzlich <b>sehen</b> wir ein Reh.“ → richtig: „Plötzlich <b>sahen</b> wir ein Reh.“</div>`,

"deutsch.rechtschreibung": `
<h4>Groß- und Kleinschreibung</h4>
<p>Groß schreibt man: Satzanfänge, <b>Nomen</b> (Haus, Freude, Mut), Eigennamen und die höfliche Anrede <b>Sie/Ihnen</b>.</p>
<div class="merk"><b>Nominalisierung:</b> Verben und Adjektive werden zu Nomen, wenn ein Signalwort davor steht: <b>das, beim, zum, im, viel, etwas, nichts, alles</b>.<br>das <b>L</b>aufen, beim <b>S</b>chwimmen, etwas <b>S</b>chönes, nichts <b>N</b>eues, alles <b>G</b>ute</div>
<div class="tipp">Nomenprobe: Kann ich einen Artikel davorsetzen oder ein Adjektiv dazwischen? (das schnelle Laufen) → dann groß.</div>

<h4>s, ss oder ß?</h4>
<table>
<tr><th>Regel</th><th>Beispiele</th></tr>
<tr><td><b>ss</b> nach <b>kurzem</b> Selbstlaut</td><td>Fluss, Wasser, essen, muss, Schloss</td></tr>
<tr><td><b>ß</b> nach <b>langem</b> Selbstlaut oder ei/au/eu</td><td>Straße, Fuß, groß, heißen, draußen</td></tr>
<tr><td><b>s</b>, wenn man beim Verlängern ein weiches (summendes) s hört</td><td>Gras → Gräser, Haus → Häuser, Glas → Gläser</td></tr>
</table>
<div class="bsp">Der Vokal entscheidet: ich esse (kurz) – ich aß (lang) · der Fluss (kurz) – fließen (lang)</div>

<h4>das oder dass?</h4>
<div class="merk"><b>das</b> = Artikel oder Pronomen → lässt sich durch <b>dieses, jenes</b> oder <b>welches</b> ersetzen.<br><b>dass</b> = Bindewort → lässt sich <b>nicht</b> ersetzen, steht meist nach einem Komma (nach sagen, glauben, hoffen, wissen …).</div>
<div class="bsp">Das Buch, das (welches [[ok]]) ich lese, ist spannend.<br>Ich hoffe, dass (welches [[no]]) du kommst.</div>

<h4>Dehnung und Schärfung</h4>
<ul><li><b>Kurzer</b> Selbstlaut → meist doppelter Mitlaut: Ball, Sonne, kommen. Statt kk → <b>ck</b> (Decke), statt zz → <b>tz</b> (Katze).</li>
<li><b>Langes i</b> → meist <b>ie</b>: Liebe, spielen, Brief (Ausnahmen: Tiger, Kino, ihr, ihm).</li>
<li><b>Dehnungs-h</b> steht oft vor l, m, n, r: Fehler, nehmen, Bohne, Jahr – aber nicht immer (Schule, Name). Diese Wörter musst du dir merken.</li>
<li><b>Doppelter Selbstlaut</b> gibt es nur in wenigen Wörtern: Meer, Boot, Haar, Tee.</li></ul>

<h4>Im Wörterbuch nachschlagen</h4>
<p>Wörter stehen in der <b>Grundform</b>: Verben in der Nennform (lief → laufen), Nomen in der Einzahl (Häuser → Haus), Adjektive ungesteigert (größer → groß). Sortiert wird nach dem 1., dann 2., dann 3. Buchstaben.</p>

<h4>Diktat kontrollieren</h4>
<ol><li>Wort für Wort lesen, mit dem Finger oder Lineal mitfahren.</li>
<li>Bei jedem Nomen: groß? Bei jedem s-Laut: Regel prüfen.</li>
<li>Fehlerwörter richtig abschreiben und in eine <b>Wortkartei</b> aufnehmen – die übst du immer wieder.</li></ol>
<div class="achtung">„dass“ steht fast immer nach einem <b>Komma</b> – aber nicht nach jedem Komma steht „dass“! Mach immer die Ersatzprobe mit „welches“.</div>`,

"deutsch.grammatik": `
<h4>Wortarten</h4>
<table>
<tr><th>Wortart</th><th>Erkennen</th><th>Beispiele</th></tr>
<tr><td><b>Nomen</b></td><td>Artikel davor möglich, groß</td><td>der Hund, die Freude</td></tr>
<tr><td><b>Verb</b></td><td>lässt sich konjugieren (ich, du, er …)</td><td>laufen, denken, sein</td></tr>
<tr><td><b>Adjektiv</b></td><td>beschreibt, wie etwas ist; steigerbar</td><td>schnell, schöner, am größten</td></tr>
<tr><td><b>Artikel</b></td><td>Begleiter des Nomens</td><td>der, die, das, ein, eine</td></tr>
<tr><td><b>Pronomen</b></td><td>steht für ein Nomen</td><td>ich, er, sie, mein, dieser</td></tr>
<tr><td><b>Präposition</b></td><td>zeigt Verhältnisse (Ort, Zeit, Grund)</td><td>auf, unter, nach, wegen, mit</td></tr>
</table>

<h4>Zeitformen</h4>
<table>
<tr><th>Zeitform</th><th>Beispiel</th><th>Verwendung</th></tr>
<tr><td>Präsens</td><td>ich gehe</td><td>Gegenwart, Beschreibungen</td></tr>
<tr><td>Präteritum</td><td>ich ging</td><td>geschriebene Erzählungen, Berichte</td></tr>
<tr><td>Perfekt</td><td>ich bin gegangen / ich habe gespielt</td><td>mündliches Erzählen von Vergangenem</td></tr>
<tr><td>Plusquamperfekt</td><td>ich war gegangen</td><td>Vorvergangenheit (noch früher als das Präteritum)</td></tr>
<tr><td>Futur</td><td>ich werde gehen</td><td>Zukunft</td></tr>
</table>

<h4>Die vier Fälle</h4>
<table>
<tr><th>Fall</th><th>Frage</th><th>Beispiel</th></tr>
<tr><td>1. Nominativ</td><td>Wer oder was?</td><td><b>Der Hund</b> bellt.</td></tr>
<tr><td>2. Genitiv</td><td>Wessen?</td><td>Das ist der Ball <b>des Hundes</b>.</td></tr>
<tr><td>3. Dativ</td><td>Wem?</td><td>Ich gebe <b>dem Hund</b> Futter.</td></tr>
<tr><td>4. Akkusativ</td><td>Wen oder was?</td><td>Ich sehe <b>den Hund</b>.</td></tr>
</table>

<h4>Satzglieder</h4>
<p>Mit der <b>Umstellprobe</b> findest du die Satzglieder: Was beim Umstellen zusammenbleibt, ist ein Satzglied.</p>
<div class="bsp">Am Morgen | gibt | die Lehrerin | den Kindern | die Hefte.<br>Die Lehrerin | gibt | den Kindern | am Morgen | die Hefte.</div>
<table>
<tr><th>Satzglied</th><th>Frage</th><th>im Beispiel</th></tr>
<tr><td>Subjekt</td><td>Wer oder was?</td><td>die Lehrerin</td></tr>
<tr><td>Prädikat</td><td>Was tut …?</td><td>gibt</td></tr>
<tr><td>Dativobjekt</td><td>Wem?</td><td>den Kindern</td></tr>
<tr><td>Akkusativobjekt</td><td>Wen oder was?</td><td>die Hefte</td></tr>
<tr><td>Adverbiale</td><td>Wann? Wo? Wie? Warum?</td><td>am Morgen (Zeit)</td></tr>
</table>

<h4>Satzarten, Satzreihe, Satzgefüge</h4>
<ul><li>Aussagesatz (.), Fragesatz (?), Aufforderungs- oder Ausrufesatz (!)</li>
<li><b>Satzreihe</b> = Hauptsatz + Hauptsatz, verbunden mit und, oder, aber, denn: <i>Es regnet, aber wir gehen hinaus.</i></li>
<li><b>Satzgefüge</b> = Hauptsatz + <b>Nebensatz</b>. Der Nebensatz beginnt mit weil, dass, wenn, obwohl, als …, und das <b>Verb steht am Ende</b>: <i>Wir bleiben drinnen, weil es <u>regnet</u>.</i></li></ul>
<div class="merk">Zwischen Haupt- und Nebensatz steht immer ein <b>Komma</b>. Bei „und“ und „oder“ in der Satzreihe darf es wegbleiben.</div>

<h4>Wörtliche Rede</h4>
<div class="bsp">Begleitsatz vorne: Mia sagte: „Ich komme mit.“<br>Begleitsatz hinten: „Ich komme mit“, sagte Mia. / „Kommst du mit?“, fragte Mia.<br>Begleitsatz in der Mitte: „Ich komme“, sagte Mia, „aber erst später.“</div>

<h4>Wortfamilien und Wortbildung</h4>
<ul><li><b>Wortfamilie:</b> Wörter mit demselben Wortstamm: fahren, Fahrer, Fahrrad, Abfahrt, gefährlich.</li>
<li><b>Wortfeld:</b> Wörter mit ähnlicher Bedeutung: sprechen, flüstern, rufen, brüllen.</li>
<li><b>Zusammensetzung:</b> Haus + Tür = die Haustür (das <b>letzte</b> Wort, das Grundwort, bestimmt den Artikel).</li>
<li><b>Ableitung</b> mit Vor- und Nachsilben: un-, ver-, be- / -ung, -heit, -keit, -lich, -bar → frei → Freiheit, lesen → lesbar.</li></ul>
<div class="achtung">Vor <b>weil, dass, wenn, obwohl</b> steht immer ein Komma – auch wenn der Nebensatz vorne steht: „Weil es regnet<b>,</b> bleiben wir drinnen.“</div>`,

/* ======================= ENGLISCH ======================= */

"englisch.hoeren": `
<h4>Introducing yourself – sich vorstellen</h4>
<div class="bsp">Hi, I'm Jonas. I live in Vienna and I'm in Year 6.<br>I've got one brother. His name is Leo.<br>My favourite subject is … · In my free time I like playing football / reading / drawing.</div>
<p>Fragen: What's your name? · How old are you? · Where do you live? · Have you got any brothers or sisters? · What are your hobbies?</p>

<h4>Asking the way – nach dem Weg fragen</h4>
<table>
<tr><td>Excuse me, how do I get to the station?</td><td>Entschuldigung, wie komme ich zum Bahnhof?</td></tr>
<tr><td>Go straight on.</td><td>Geh geradeaus.</td></tr>
<tr><td>Turn left / right.</td><td>Bieg links / rechts ab.</td></tr>
<tr><td>Take the second street on the left.</td><td>Nimm die zweite Straße links.</td></tr>
<tr><td>It's next to / opposite / between …</td><td>Es ist neben / gegenüber / zwischen …</td></tr>
</table>

<h4>Shopping – nach Preisen fragen</h4>
<div class="bsp">A: How much is this T-shirt? – B: It's twelve pounds fifty (£12.50).<br>A: How much are the apples? – B: They're two euros a kilo.<br>Can I have …, please? · Here you are. · Thank you!</div>

<h4>Talking about yesterday – über Vergangenes erzählen</h4>
<p>Dafür brauchst du das <b>past simple</b>: Yesterday I <b>played</b> football. Last weekend we <b>went</b> to the zoo. I <b>saw</b> a giraffe. It <b>was</b> great!</p>
<p>Signalwörter: yesterday, last week, last Monday, two days ago, in 2020.</p>

<h4>Listening tips</h4>
<ul><li>Vor dem Hören die Aufgabe lesen: Worauf muss ich achten?</li>
<li>Du musst nicht jedes Wort verstehen – achte auf Schlüsselwörter, Namen und Zahlen.</li>
<li>Beim zweiten Hören kontrollieren.</li></ul>`,

"englisch.lesen-schreiben": `
<h4>Reading – Texte verstehen</h4>
<ul><li>Zuerst Überschrift und Bilder anschauen: What is the text about?</li>
<li>Die Fragen vor dem Text lesen, dann gezielt suchen (<b>scanning</b>).</li>
<li>Unbekannte Wörter: Oft hilft der Zusammenhang oder ein ähnliches deutsches Wort (garden – Garten).</li></ul>

<h4>Writing an e-mail or a postcard</h4>
<div class="bsp">Hi Tom, / Dear Tom,<br><br>Thanks for your e-mail. I'm on holiday in Italy with my family. The weather is sunny and hot. Yesterday we swam in the sea and ate pizza. Tomorrow we're going to visit Rome.<br><br>Write back soon!<br>Best wishes / Love,<br>Jonas</div>
<p>Aufbau: Begrüßung – Einleitung (Thanks for … / How are you?) – Hauptteil – Schluss (Write back soon! / See you soon!) – Gruß.</p>

<h4>Describing – My room, my town</h4>
<div class="bsp">In my room there <b>is</b> a big bed. There <b>are</b> two shelves next to the window. My desk is <b>in front of</b> the window. I love my room because it's cosy.<br><br>I live in Vienna. It's a big city. There are lots of parks, museums and a river, the Danube.</div>
<div class="tipp">Verbinde Sätze mit <b>and, but, because, then, also</b> – dann klingt dein Text viel besser.</div>

<h4>Working with a dictionary</h4>
<p>Achte auf die Wortart: <b>n</b> = noun (Nomen), <b>v</b> = verb, <b>adj</b> = adjective. „light“ kann Licht (n), leicht (adj) oder anzünden (v) heißen – wähle die Bedeutung, die in deinen Satz passt.</p>`,

"englisch.grammatik-e": `
<h4>Present simple oder present continuous?</h4>
<table>
<tr><th></th><th>Present simple</th><th>Present continuous</th></tr>
<tr><td>Wann?</td><td>Gewohnheiten, immer wieder, Fakten</td><td>passiert <b>gerade jetzt</b></td></tr>
<tr><td>Form</td><td>I play / <b>he plays</b></td><td>I <b>am</b> play<b>ing</b> / he <b>is</b> play<b>ing</b></td></tr>
<tr><td>Signalwörter</td><td>always, usually, often, never, every day</td><td>now, at the moment, look!, listen!</td></tr>
<tr><td>Verneinung</td><td>I <b>don't</b> play / he <b>doesn't</b> play</td><td>I'm not playing</td></tr>
<tr><td>Frage</td><td><b>Do</b> you play? <b>Does</b> he play?</td><td><b>Are</b> you playing?</td></tr>
</table>
<div class="merk">he, she, it – das „s“ muss mit! (She lives, he watches, it goes). Nach doesn't/does kommt das Verb <b>ohne</b> s: He doesn't like fish.</div>

<h4>Past simple</h4>
<p><b>Regelmäßige Verben:</b> + <b>-ed</b>: play → played, stop → stopped, study → studied, like → liked.</p>
<table>
<tr><th>Grundform</th><th>Past</th><th>Grundform</th><th>Past</th></tr>
<tr><td>be</td><td>was / were</td><td>go</td><td>went</td></tr>
<tr><td>have</td><td>had</td><td>see</td><td>saw</td></tr>
<tr><td>do</td><td>did</td><td>come</td><td>came</td></tr>
<tr><td>eat</td><td>ate</td><td>get</td><td>got</td></tr>
<tr><td>buy</td><td>bought</td><td>make</td><td>made</td></tr>
<tr><td>take</td><td>took</td><td>write</td><td>wrote</td></tr>
<tr><td>swim</td><td>swam</td><td>say</td><td>said</td></tr>
</table>
<div class="merk">Fragen und Verneinung mit <b>did</b> + Grundform: <i>Did you see the film? – I didn't see it.</i> (nicht: didn't saw!)</div>

<h4>Future with going to</h4>
<p>Für Pläne und Vorhersagen: <b>am/is/are + going to + Grundform</b>.</p>
<div class="bsp">I'm going to visit my grandma. · Look at the clouds! It's going to rain.</div>

<h4>Comparative and superlative</h4>
<table>
<tr><th>Wörter</th><th>Comparative</th><th>Superlative</th></tr>
<tr><td>kurz: tall</td><td>taller (than)</td><td>the tallest</td></tr>
<tr><td>auf -y: happy</td><td>happier</td><td>the happiest</td></tr>
<tr><td>lang: expensive</td><td>more expensive</td><td>the most expensive</td></tr>
<tr><td>unregelmäßig</td><td>good – better, bad – worse</td><td>the best, the worst</td></tr>
</table>
<div class="bsp">My brother is <b>younger than</b> me. Mount Everest is <b>the highest</b> mountain in the world.</div>

<h4>Modal verbs: can, must, should</h4>
<p><b>can</b> = können/dürfen · <b>must</b> = müssen · <b>should</b> = sollte. Danach kommt die Grundform, und es gibt <b>kein -s</b>: She can swim. You should sleep more. You mustn't run in the corridor. (mustn't = darfst nicht!)</p>

<h4>There is / there are · some / any · much / many</h4>
<ul><li><b>There is</b> + Einzahl (There is a cat.) · <b>There are</b> + Mehrzahl (There are two cats.)</li>
<li><b>some</b> in bejahten Sätzen · <b>any</b> in Fragen und Verneinungen: I've got some apples. Have you got any milk? There isn't any bread.</li>
<li><b>many</b> bei Zählbarem (many apples) · <b>much</b> bei Unzählbarem (much water, much time).</li></ul>

<h4>Questions and question words</h4>
<p>what (was), who (wer), where (wo), when (wann), why (warum), how (wie), how much / how many (wie viel / wie viele), which (welche), whose (wessen).</p>
<p>Satzbau: Fragewort + Hilfsverb + Subjekt + Verb: <i>Where <b>do</b> you live? What <b>is</b> she doing? When <b>did</b> they arrive?</i></p>

<h4>Prepositions of time and place</h4>
<table>
<tr><th>at</th><td>at 7 o'clock, at night, at the weekend, at school, at home</td></tr>
<tr><th>on</th><td>on Monday, on 5th May, on my birthday, on the table, on the wall</td></tr>
<tr><th>in</th><td>in May, in 2026, in summer, in the morning, in the box, in Vienna</td></tr>
</table>
<p>Ort: under, behind, in front of, next to, between, opposite (gegenüber).</p>
<div class="achtung">Typische Fehler: „He <b>play</b> football.“ → He play<b>s</b>. · „She <b>don't</b> like it.“ → She <b>doesn't</b> like it. · „more better“ → nur <b>better</b>.</div>`,

"englisch.wortschatz": `
<p>Lerne Wörter immer in <b>Themengruppen</b> und mit Beispielsatz. Am besten wiederholen: heute, morgen, in 3 Tagen, in einer Woche (Karteikarten oder App).</p>
<h4>Family and friends</h4>
<p>mother/mum, father/dad, parents, brother, sister, grandparents, aunt, uncle, cousin, best friend, neighbour</p>
<h4>School and subjects</h4>
<p>maths, German, English, history, geography, biology, physics, art, music, PE (physical education = Sport), timetable, break, homework, test, classroom, pencil case, ruler, rubber (Radiergummi)</p>
<h4>Food and drinks</h4>
<p>breakfast, lunch, dinner, bread, cheese, meat, chicken, fish, vegetables, fruit, apple juice, water, tea, hungry, thirsty, delicious</p>
<div class="bsp">I'm hungry. Can I have a sandwich, please? – My favourite food is pizza.</div>
<h4>Town and directions</h4>
<p>street, square, station, bus stop, supermarket, library, hospital, church, museum, park, bridge, traffic lights, corner, left, right, straight on</p>
<h4>Hobbies and sports</h4>
<p>play football / tennis / the guitar, go swimming / skiing / cycling, read, draw, dance, play computer games, meet friends</p>
<div class="tipp">Bei Sport mit Ball sagt man <b>play</b> (play basketball), bei Sportarten auf -ing <b>go</b> (go swimming), bei Kampfsport <b>do</b> (do judo).</div>
<h4>Clothes, weather and seasons</h4>
<p>T-shirt, jumper, trousers, jeans, skirt, dress, jacket, shoes, trainers, cap · sunny, cloudy, rainy, windy, snowy, foggy, hot, cold, warm · spring, summer, autumn, winter</p>
<div class="bsp">It's cold and snowy today. I'm wearing my warm jacket and a hat.</div>`

});
