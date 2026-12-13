/* 3. Schulstufe – schwierigere Aufgaben (Profi-Stufe).
   1) Zusätzliche Übungen je Thema (werden an LERN_UEB angehängt, Format wie ueben.js)
   2) Zusätzliche, schwierigere Quiz-Generatoren für Mathematik (werden in die Pools gemischt) */
(function () {
  'use strict';
  var U = window.LERN_UEB = window.LERN_UEB || {};
  function add(key, html) { U[key] = (U[key] || '') + html; }

  /* ---------- Deutsch ---------- */
  add('deutsch.lesen', `
<li class="plus">„Tom zieht die Jacke aus, wischt sich den Schweiß von der Stirn und trinkt die ganze Flasche Wasser aus.“ Wie geht es Tom? Woran erkennst du das? || Ihm ist <b>heiß</b> und er ist <b>erschöpft</b>, vielleicht ist er gerade gelaufen. Das steht nicht direkt da – du erkennst es an der Jacke, dem Schweiß und dem großen Durst.</li>
<li class="plus">Was ist der Unterschied zwischen einem Märchen und einer Sage? || Ein <b>Märchen</b> ist erfunden, beginnt oft mit „Es war einmal“ und hat keinen genauen Ort. Eine <b>Sage</b> spielt an einem echten Ort und hat oft einen wahren Kern – zum Beispiel die Sage vom Basilisken in Wien.</li>
`);
  add('deutsch.sprechen', `
<li class="plus">Erkläre den Weg von deiner Haustür bis zur nächsten Straßenecke so genau, dass ihn ein fremdes Kind findet. Welche Wörter helfen dir? || Wörter für Reihenfolge und Richtung: <b>zuerst, dann, danach</b> · <b>geradeaus, links, rechts</b> · <b>bei der Ampel, gegenüber, neben, hinter</b>. Nenne auch Dinge, die man sieht (ein Geschäft, ein Baum).</li>
<li class="plus">Ein Kind ruft: „Du bist voll gemein!“ Sag dasselbe als Ich-Botschaft. || zum Beispiel: „<b>Ich</b> bin traurig, weil du mich nicht mitspielen lässt. <b>Ich</b> möchte, dass du mich fragst.“ – Du sagst, wie es dir geht, statt den anderen zu beschimpfen.</li>
`);
  add('deutsch.schreiben', `
<li class="plus">Schreibe einen spannenden Satz für den Höhepunkt einer Geschichte. Verwende ein treffendes Zeitwort und ein Wiewort. || zum Beispiel: „Plötzlich <b>knarrte</b> die <b>alte</b> Tür und ein <b>eisiger</b> Windstoß löschte die Kerze.“</li>
<li class="plus">Verbessere die Satzanfänge: „Ich ging in den Wald. Ich sah einen Fuchs. Ich lief schnell nach Hause.“ || zum Beispiel: „Am Nachmittag ging ich in den Wald. <b>Dort</b> sah ich einen Fuchs. <b>Vor Schreck</b> lief ich schnell nach Hause.“ – Die Sätze beginnen nicht mehr alle mit „Ich“.</li>
`);
  add('deutsch.rechtschreibung', `
<li class="plus">Finde die drei Fehler: „Im Somer fahren wir mit dem Fahrat zum bach.“ || <b>Sommer</b> (kurzer Selbstlaut, danach doppelter Mitlaut) · <b>Fahrrad</b> (fahr + Rad) · <b>Bach</b> (Nomen groß).</li>
<li class="plus">d oder t? Hun_ ;; Wal_ ;; Fel_ ;; Bro_ || Hun<b>d</b> (die Hunde) ;; Wal<b>d</b> (die Wälder) ;; Fel<b>d</b> (die Felder) ;; Bro<b>t</b> (die Brote) – verlängern hilft!</li>
<li class="plus">ie oder i? L_d ;; T_ger ;; B_ber ;; K_nd || L<b>ie</b>d ;; T<b>i</b>ger ;; B<b>i</b>ber ;; K<b>i</b>nd – „Tiger“ und „Biber“ sind Ausnahmen: lang gesprochen, aber nur mit i.</li>
`);
  add('deutsch.sprachbetrachtung', `
<li class="plus">Bestimme jede Wortart: „Der schnelle Hund bellt laut.“ || <b>Der</b> Artikel · <b>schnelle</b> Wiewort (Adjektiv) · <b>Hund</b> Nomen · <b>bellt</b> Zeitwort (Verb) · <b>laut</b> Wiewort (Adjektiv).</li>
<li class="plus">Setze in die Mitvergangenheit: Wir singen ein Lied. ;; Er läuft nach Hause. ;; Ich lese ein Buch. || Wir <b>sangen</b> ein Lied. ;; Er <b>lief</b> nach Hause. ;; Ich <b>las</b> ein Buch.</li>
<li class="plus">„Am Abend liest Oma ein spannendes Buch.“ Wer oder was tut etwas? Was tut sie? || <b>Oma</b> (Wer?) – das ist der Satzgegenstand (Subjekt). <b>liest</b> (Was tut sie?) – das ist die Satzaussage (Prädikat).</li>
`);

  /* ---------- Mathematik ---------- */
  add('mathe.zahlen', `
<li class="plus">Bilde mit den Ziffern 4, 0 und 7 die größte und die kleinste dreistellige Zahl. Wie groß ist der Unterschied? || Größte: <b>740</b>, kleinste: <b>407</b> (die 0 darf nicht vorne stehen).<br>740 − 407 = <b>333</b></li>
<li class="plus">Welche Zahl ist gemeint? Sie liegt zwischen 300 und 400. Die Zehnerziffer ist doppelt so groß wie die Hunderterziffer. Die Einerziffer ist um 1 kleiner als die Zehnerziffer. || Hunderter 3, Zehner 2 · 3 = 6, Einer 6 − 1 = 5 → <b>365</b></li>
<li class="plus">Runde 649 auf Zehner und auf Hunderter. Warum ist das Hunderter-Ergebnis nicht 700? || Zehner: <b>650</b>. Hunderter: <b>600</b>. Beim Runden schaust du immer auf die Ziffer der <b>ursprünglichen</b> Zahl: Die Zehnerziffer ist 4, also abrunden – nicht zuerst auf 650 runden und dann noch einmal.</li>
<li class="plus">Zähle von 1000 in 25er-Schritten rückwärts. Nenne die nächsten fünf Zahlen. || 975, 950, 925, 900, 875</li>
`);
  add('mathe.plusminus', `
<li class="plus">Rechne geschickt: 298 + 467 || 300 + 467 = 767, dann 2 wieder weg: 767 − 2 = <b>765</b></li>
<li class="plus">Finde die fehlende Zahl: 523 − ? = 278 || 523 − 278 = <b>245</b>. Probe: 278 + 245 = 523 [[ok]]</li>
<li class="plus">Jana rechnet: 702 − 365 = 447. Stimmt das? Mach die Probe. || Probe: 365 + 447 = 812, also <b>falsch</b>.<br>Richtig: 702 − 365 = <b>337</b> (Probe: 365 + 337 = 702)</li>
<li class="plus">Addiere 186, 247 und 359. Wie viel fehlt dann noch auf 1000? || 186 + 247 = 433, 433 + 359 = 792.<br>1000 − 792 = <b>208</b></li>
`);
  add('mathe.malgeteilt', `
<li class="plus">Rechne geschickt: 7 · 48 || 7 · 40 = 280, 7 · 8 = 56, zusammen <b>336</b></li>
<li class="plus">Welche Zahl ist es? Wenn du sie durch 6 teilst, bekommst du 8 Rest 5. || 6 · 8 = 48, plus Rest 5 → <b>53</b></li>
<li class="plus">Rechne halbschriftlich: 96 : 4 || 80 : 4 = 20, 16 : 4 = 4, zusammen <b>24</b></li>
<li class="plus">Vergleiche, ohne genau zu rechnen: 6 · 70 und 7 · 60 || Beide sind <b>420</b>: 6 · 7 = 7 · 6 = 42, dann jeweils mal 10.</li>
`);
  add('mathe.groessen', `
<li class="plus">Ordne der Länge nach: 1 m 5 cm ;; 150 cm ;; 1 m 15 cm ;; 1 m 50 cm || In Zentimetern: 105 cm, 150 cm, 115 cm, 150 cm.<br>Reihenfolge: <b>1 m 5 cm &lt; 1 m 15 cm &lt; 150 cm = 1 m 50 cm</b></li>
<li class="plus">Ein Film beginnt um 17:45 Uhr und dauert 1 h 35 min. Wann ist er aus? || 17:45 + 1 h = 18:45, + 15 min = 19:00, + 20 min = <b>19:20 Uhr</b></li>
<li class="plus">Eine Packung Mehl wiegt 1 kg. Für Kekse brauchst du 375 g. Wie viel bleibt übrig? || 1 kg = 1000 g. 1000 g − 375 g = <b>625 g</b></li>
<li class="plus">Mia kauft 3 Hefte zu je 1 € 40 ct und einen Stift um 2 € 85 ct. Sie zahlt mit 10 €. Wie viel Wechselgeld bekommt sie? || Hefte: 3 · 140 ct = 420 ct. Mit Stift: 420 ct + 285 ct = 705 ct = 7 € 5 ct.<br>10 € − 7 € 5 ct = <b>2 € 95 ct</b></li>
`);
  add('mathe.geometrie', `
<li class="plus">Ein Quadrat hat einen Umfang von 36 cm. Wie lang ist eine Seite? || 4 gleich lange Seiten: 36 cm : 4 = <b>9 cm</b></li>
<li class="plus">Ein Rechteck ist 8 cm lang, sein Umfang ist 26 cm. Wie breit ist es? || Zwei Längen: 2 · 8 cm = 16 cm. Für die zwei Breiten bleiben 26 cm − 16 cm = 10 cm, eine Breite: <b>5 cm</b></li>
<li class="plus">Ein großer Würfel ist 3 kleine Würfel lang, 3 breit und 3 hoch. Wie viele kleine Würfel brauchst du? || Eine Schicht: 3 · 3 = 9. Drei Schichten: 3 · 9 = <b>27</b></li>
<li class="plus">Finde drei verschiedene Rechtecke mit einem Umfang von 20 cm. || Länge + Breite muss 10 cm ergeben, zum Beispiel: <b>9 cm und 1 cm</b> · <b>7 cm und 3 cm</b> · <b>6 cm und 4 cm</b> (5 cm und 5 cm ist ein Quadrat).</li>
`);
  add('mathe.sachrechnen', `
<li class="plus">Die 3a hat 24 Kinder, die 3b hat 3 Kinder weniger. Jedes Kind zahlt 6 € für den Ausflug. Wie viel zahlen beide Klassen zusammen? || 3b: 24 − 3 = 21 Kinder. Zusammen 24 + 21 = 45 Kinder.<br>45 · 6 € = <b>270 €</b></li>
<li class="plus">Der Bus fährt um 8:10 Uhr ab und braucht 45 Minuten bis zum Tiergarten. Der Tiergarten öffnet um 9:00 Uhr. Wie lange müssen alle warten? || Ankunft: 8:10 + 45 min = 8:55 Uhr. Bis 9:00 Uhr sind es <b>5 Minuten</b>.</li>
<li class="plus">Opa ist 7-mal so alt wie Ben. Ben ist 9 Jahre alt. Wie alt ist Opa? Wie alt war Opa, als Ben geboren wurde? || 7 · 9 = <b>63 Jahre</b>. Vor 9 Jahren: 63 − 9 = <b>54 Jahre</b>.</li>
<li class="plus">Eine Schnecke kriecht am Tag 5 m eine Mauer hinauf und rutscht in der Nacht 3 m hinunter. Die Mauer ist 10 m hoch. An welchem Tag ist sie oben? || Nach jeder Nacht ist sie 2 m höher als am Morgen davor: Morgen Tag 2: 2 m, Tag 3: 4 m, Tag 4: 6 m. Am 4. Tag klettert sie von 6 m auf 11 m – sie ist am <b>4. Tag</b> oben.</li>
`);

  /* ---------- Sachunterricht ---------- */
  add('sachunterricht.natur', `
<li class="plus">Warum werfen Laubbäume im Herbst ihre Blätter ab? || Im Winter ist der Boden oft gefroren, der Baum bekommt kaum Wasser. Über die Blätter würde er viel Wasser verlieren. Ohne Blätter <b>spart er Wasser</b>, und schwerer Schnee bricht weniger Äste ab.</li>
<li class="plus">Ordne zu einer Nahrungskette: Fuchs, Gras, Hase. Was passiert, wenn es plötzlich viel weniger Füchse gibt? || <b>Gras → Hase → Fuchs</b>. Weniger Füchse: Es gibt mehr Hasen, und die fressen mehr Gras.</li>
`);
  add('sachunterricht.mensch', `
<li class="plus">Was passiert mit deinem Herzschlag beim Laufen? Warum? || Das Herz schlägt <b>schneller</b>. Die Muskeln brauchen mehr Sauerstoff, und das Blut muss ihn schneller hinbringen.</li>
<li class="plus">Warum schmeckt Essen bei Schnupfen nach weniger? || Ein großer Teil vom Geschmack kommt über die <b>Nase</b>. Ist sie verstopft, riechst du das Essen kaum – und es schmeckt fad.</li>
`);
  add('sachunterricht.technik', `
<li class="plus">Woran erkennst du, dass ein Fahrradhelm richtig sitzt? || Er sitzt <b>waagrecht</b> und bedeckt die Stirn, die Riemen bilden unter den Ohren ein V, und zwischen Kinn und Riemen passt nur ein Finger.</li>
<li class="plus">Welche Dinge leiten Strom: Nagel, Holzstab, Alufolie, Radiergummi, Münze? || <b>Nagel, Alufolie und Münze</b> – sie sind aus Metall. Holz und Gummi leiten keinen Strom.</li>
`);
  add('sachunterricht.raum', `
<li class="plus">Auf einem Plan gilt: 1 cm sind 100 m. Die Schule ist auf dem Plan 7 cm vom Bahnhof entfernt. Wie weit ist das in Wirklichkeit? || 7 · 100 m = <b>700 m</b></li>
<li class="plus">Die Sonne geht im Osten auf. Wo steht sie bei uns zu Mittag, und wo geht sie unter? || Zu Mittag im <b>Süden</b>, unter geht sie im <b>Westen</b>.</li>
`);
  add('sachunterricht.zeit', `
<li class="plus">Oma wurde 1958 geboren. Wie alt wird sie im Jahr 2027? || 2027 − 1958 = <b>69 Jahre</b></li>
<li class="plus">Wie viele Tage hat ein Schaltjahr, und warum gibt es Schaltjahre? || <b>366 Tage</b>. Die Erde braucht für eine Runde um die Sonne etwas mehr als 365 Tage (fast 6 Stunden mehr). Damit der Kalender passt, gibt es alle 4 Jahre einen <b>29. Februar</b>.</li>
`);

  /* ---------- Englisch ---------- */
  add('englisch.hoeren', `
<li class="plus">Listen and draw: „There is a big red ball under the table.“ Was zeichnest du? || Einen <b>großen roten Ball unter dem Tisch</b>.</li>
<li class="plus">„It's half past three.“ Wie viel Uhr ist es? || <b>3:30</b> (halb vier). Achtung: „half past three“ heißt <b>nach</b> drei, nicht „halb drei“!</li>
`);
  add('englisch.wortschatz', `
<li class="plus">Find the odd one out: apple ;; banana ;; carrot ;; pear || <b>carrot</b> (Karotte) – das ist ein Gemüse, die anderen sind Obst.</li>
<li class="plus">Write the plural: one mouse – two … ;; one child – two … ;; one foot – two … || <b>mice</b> ;; <b>children</b> ;; <b>feet</b> – diese Wörter bekommen kein -s.</li>
`);
  add('englisch.lesen-schreiben', `
<li class="plus">Correct the sentences: „i like dogs. my dog is brown.“ || <b>I</b> like dogs. <b>My</b> dog is brown. – „I“ schreibt man immer groß, und jeder Satz beginnt groß.</li>
<li class="plus">Write three sentences about you: name, age, favourite colour. || zum Beispiel: <b>My name is …</b> <b>I'm nine.</b> <b>My favourite colour is blue.</b></li>
`);

  /* ---------- Musik und Kunst ---------- */
  add('musik.musik-t', `
<li class="plus">Wie viele Viertelnoten passen in einen 3/4-Takt? Welcher Tanz steht oft im 3/4-Takt? || <b>3</b> Viertelnoten. Der <b>Walzer</b> – zum Beispiel der Donauwalzer.</li>
<li class="plus">Was bedeuten <i>forte</i> und <i>piano</i> in der Musik? || <b>forte</b> = laut, <b>piano</b> = leise.</li>
`);
  add('musik.kunst-t', `
<li class="plus">Welche Farbe entsteht? Blau + Gelb ;; Rot + Gelb ;; Rot + Blau || <b>Grün</b> ;; <b>Orange</b> ;; <b>Violett</b></li>
<li class="plus">Nenne je zwei warme und zwei kalte Farben. Wie wirken sie? || Warm: <b>Rot, Orange, Gelb</b> – wirken lebendig, nah, wie Sonne und Feuer. Kalt: <b>Blau, Türkis</b> – wirken ruhig, fern, wie Wasser und Eis.</li>
`);

  /* ---------- Schwierigere Quizfragen Mathematik ---------- */
  if (typeof DATA === 'undefined') return;
  function pool(rid, tid) { var r = DATA.find(function (x) { return x.id === rid; }); var b = r && r.tb.find(function (x) { return x.id === tid; }); return b && b.pool; }
  function more(rid, tid, list) { var p = pool(rid, tid); if (p) list.forEach(function (g) { p.push(g); }); }

  var gZiffern = function () { var d = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort(function (a, b) { return b - a; }); var big = d[0] * 100 + d[1] * 10 + d[2], small = d[2] * 100 + d[1] * 10 + d[0]; return NUM('Bilde mit den Ziffern ' + shuf(d).join(', ') + ' die größte und die kleinste dreistellige Zahl. Wie groß ist der Unterschied?', big - small, 'Größte ' + big + ', kleinste ' + small + ': ' + big + ' − ' + small + ' = ' + (big - small) + '.'); };
  var gRundenBeide = function () { var n; do { n = ri(101, 989); } while (n % 10 === 5 || n % 100 === 50 || n % 10 === 0 || (n % 100 >= 45 && n % 100 < 50)); var z = Math.round(n / 10) * 10, h = Math.round(n / 100) * 100; return NUM(n + ' auf Hunderter gerundet ergibt ' + h + '. Wie viel ergibt ' + n + ' auf Zehner gerundet?', z, 'Auf Zehner: Schau auf die Einer (' + (n % 10) + ').'); };
  var gFehlend = function () { var a = ri(400, 950), r = ri(120, a - 150); return NUM('Finde die fehlende Zahl: ' + a + ' − ? = ' + r, a - r, a + ' − ' + r + ' = ' + (a - r) + '. Probe: ' + r + ' + ' + (a - r) + ' = ' + a + '.'); };
  var gAufTausend = function () { var x = ri(110, 290), y = ri(110, 290), z = ri(110, 290); return NUM('Addiere ' + x + ', ' + y + ' und ' + z + '. Wie viel fehlt dann noch auf 1000?', 1000 - x - y - z, x + ' + ' + y + ' + ' + z + ' = ' + (x + y + z) + ', 1000 − ' + (x + y + z) + ' = ' + (1000 - x - y - z) + '.'); };
  var gMalGross = function () { var a = ri(23, 98), b = ri(3, 9); return NUM('Rechne: ' + b + ' · ' + a, a * b, b + ' · ' + (a - a % 10) + ' = ' + b * (a - a % 10) + ', ' + b + ' · ' + (a % 10) + ' = ' + b * (a % 10) + ', zusammen ' + a * b + '.'); };
  var gRestZahl = function () { var d = ri(4, 9), q = ri(5, 9), r = ri(1, d - 1); return NUM('Welche Zahl ist es? Geteilt durch ' + d + ' ergibt sie ' + q + ' Rest ' + r + '.', d * q + r, d + ' · ' + q + ' = ' + d * q + ', plus Rest ' + r + ' = ' + (d * q + r) + '.'); };
  var gKino = function () { var r = ri(6, 9), p = ri(18, 28), v = ri(90, r * p - 20); return NUM('Ein Kino hat ' + r + ' Reihen mit je ' + p + ' Plätzen. ' + v + ' Karten sind verkauft. Wie viele Plätze sind noch frei?', r * p - v, r + ' · ' + p + ' = ' + r * p + ' Plätze, ' + r * p + ' − ' + v + ' = ' + (r * p - v) + '.'); };
  var gFilmEnde = function () { var h = ri(14, 18), m = pick([15, 20, 25, 35, 40, 45, 50]), d = pick([75, 85, 95, 105, 110]); var t = h * 60 + m + d; return MC('Ein Film beginnt um ' + h + ':' + m + ' Uhr und dauert ' + Math.floor(d / 60) + ' h ' + (d % 60) + ' min. Wann ist er aus?', Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2) + ' Uhr', uniq([Math.floor(t / 60) + ':' + ('0' + (t + 10) % 60).slice(-2) + ' Uhr', (Math.floor(t / 60) + 1) + ':' + ('0' + t % 60).slice(-2) + ' Uhr', Math.floor((t - 20) / 60) + ':' + ('0' + (t - 20) % 60).slice(-2) + ' Uhr']), 'Erst die ganzen Stunden dazu, dann die Minuten in Schritten bis zur vollen Stunde.'); };
  var gEinkauf = function () { var n, p, s, pay = 1000, rest; do { n = ri(2, 4); p = pick([120, 140, 150, 180, 230, 260]); s = pick([185, 245, 285, 315]); rest = pay - n * p - s; } while (rest < 50); return NUM(n + ' Hefte zu je ' + euro(p) + ' und ein Stift um ' + euro(s) + '. Du zahlst mit 10 €. Wie viel Wechselgeld bekommst du in Cent?', rest, n + ' · ' + p + ' ct = ' + n * p + ' ct, plus ' + s + ' ct = ' + (n * p + s) + ' ct. 1000 ct − ' + (n * p + s) + ' ct = ' + rest + ' ct.', 'ct'); };
  var gGrammKilo = function () { var g = ri(1, 19) * 25; return NUM('Von 1 kg Mehl brauchst du ' + g + ' g. Wie viel Gramm bleiben übrig?', 1000 - g, '1 kg = 1000 g, 1000 g − ' + g + ' g = ' + (1000 - g) + ' g.', 'g'); };
  var gQuadratSeite = function () { var a = ri(4, 15); return NUM('Ein Quadrat hat einen Umfang von ' + 4 * a + ' cm. Wie lang ist eine Seite?', a, 'Vier gleich lange Seiten: ' + 4 * a + ' : 4 = ' + a + '.', 'cm'); };
  var gRechteckBreite = function () { var a = ri(6, 14), b = ri(2, a - 1); return NUM('Ein Rechteck ist ' + a + ' cm lang, sein Umfang ist ' + 2 * (a + b) + ' cm. Wie breit ist es?', b, '2 · ' + a + ' = ' + 2 * a + ', ' + 2 * (a + b) + ' − ' + 2 * a + ' = ' + 2 * b + ', : 2 = ' + b + '.', 'cm'); };
  var gZweiKlassen = function () { var a = ri(20, 26), d = ri(2, 5), e = ri(4, 9); return NUM('Die 3a hat ' + a + ' Kinder, die 3b ' + d + ' Kinder weniger. Jedes Kind zahlt ' + e + ' € für den Ausflug. Wie viel Euro zahlen beide Klassen zusammen?', (2 * a - d) * e, 'Zusammen ' + a + ' + ' + (a - d) + ' = ' + (2 * a - d) + ' Kinder, mal ' + e + ' € = ' + (2 * a - d) * e + ' €.', '€'); };
  var gAlter = function () { var k = ri(6, 10), f = pick([6, 7, 8]); return NUM('Opa ist ' + f + '-mal so alt wie ein Kind mit ' + k + ' Jahren. Wie alt war Opa, als das Kind geboren wurde?', f * k - k, 'Opa: ' + f + ' · ' + k + ' = ' + f * k + '. Vor ' + k + ' Jahren: ' + f * k + ' − ' + k + ' = ' + (f * k - k) + '.'); };

  more('mathe', 'zahlen', [gZiffern, gZiffern, gRundenBeide]);
  more('mathe', 'plusminus', [gFehlend, gFehlend, gAufTausend]);
  more('mathe', 'malgeteilt', [gMalGross, gMalGross, gRestZahl]);
  more('mathe', 'groessen', [gFilmEnde, gEinkauf, gGrammKilo]);
  more('mathe', 'geometrie', [gQuadratSeite, gRechteckBreite, gRechteckBreite]);
  more('mathe', 'sachrechnen', [gKino, gZweiKlassen, gAlter]);
})();
