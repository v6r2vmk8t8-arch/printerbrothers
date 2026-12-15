/* Lernlandkarte – Spezialgalaxie „Lerntricks“ (für alle Schulstufen)
   Lernmethoden, die in der Schule oft zu kurz kommen: wie das Gehirn lernt, Abfragen, Wiederholen,
   Merktricks, Gedächtnispalast, Vokabeln, Rechentricks, Konzentration, Lesen, Mindmap, Prüfung, Bewegung.
   Kein Quiz: jedes Thema hat Lernstoff und eine Liste „Probier’s aus“ zum Abhaken (wie „Prüfung und Organisation“).
   ab = ab welcher Schulstufe das Thema angezeigt wird. Texte mit vs (Volksschule) oder ms (Mittelschule) angepasst. */
(function () {
  'use strict';
  if (typeof DATA === 'undefined') return;
  var NR = (window.LERN_STUFE && LERN_STUFE.nr) || 5, vs = NR <= 4, ms = !vs;
  var w = function (a, b) { return vs ? a : b; };   // Volksschul- oder Mittelschul-Text

  var THEMEN = [
    { id: 'gehirn', ab: 1, title: 'So lernt dein Gehirn', items: [
        'Heute etwas am Abend wiederholt und darüber geschlafen',
        'Bei einem Fehler „noch nicht“ statt „kann ich nicht“ gesagt',
        'Etwas mit mehreren Sinnen gelernt: anschauen, laut sagen, aufschreiben'],
      tip: 'Lernen ist wie ein Weg durch eine Wiese: Je öfter du ihn gehst, desto breiter wird er.' },
    { id: 'abfragen', ab: 1, title: 'Abfragen statt anschauen', items: [
        'Buch zugeklappt und alles aufgeschrieben, was ich noch weiß',
        'Einem Kuscheltier oder jemandem aus der Familie etwas erklärt',
        'Mir selbst drei Fragen zu einem Thema ausgedacht und beantwortet'],
      tip: 'Jedes Quiz auf der Lernlandkarte ist Abfragen – darum hilft es so gut.' },
    { id: 'wiederholen', ab: 2, title: 'Klug wiederholen: die Lernkartei', items: [
        'Eine Lernkartei mit ' + w('3', '5') + ' Fächern gebastelt',
        'Die ersten 10 Karten geschrieben',
        'Eine Woche lang jeden Tag 10 Minuten mit der Kartei gelernt'],
      tip: 'Lieber jeden Tag 10 Minuten als einmal in der Woche eine Stunde.' },
    { id: 'merken', ab: 1, title: 'Merktricks und Eselsbrücken', items: [
        'Eine Eselsbrücke aus dem Lernstoff auswendig gelernt',
        'Selbst eine Eselsbrücke oder einen Reim erfunden',
        'Mir eine verrückte Geschichte zu einer Liste ausgedacht'],
      tip: 'Je lustiger, bunter und verrückter das Bild im Kopf, desto besser bleibt es hängen.' },
    { id: 'gedaechtnis', ab: 3, title: 'Gedächtnispalast und Körperliste', items: [
        'Die Körperliste mit 10 Stellen gelernt',
        'Die Planeten mit der Körperliste gemerkt',
        'Einen eigenen Gedächtnisweg durch die Wohnung festgelegt'],
      tip: 'Gedächtnissportler merken sich so ganze Kartenspiele – mit genau diesem Trick.' },
    { id: 'vokabeln', ab: 2, title: 'Vokabeln und Wörter merken', items: [
        'Zu drei schwierigen Vokabeln ein Merkbild erfunden',
        'Vokabeln laut gesprochen und in einen eigenen Satz gesteckt',
        'Zettel mit englischen Wörtern auf Dinge in der Wohnung geklebt'],
      tip: 'Nicht 50 Wörter auf einmal: Jeden Tag ' + w('5', '10') + ' neue Wörter und die alten wiederholen.' },
    { id: 'rechentricks', ab: 1, title: 'Rechentricks', items: vs ? [
        'Verdoppeln und Halbieren bis 100 geübt',
        'Den 9er-Trick mit den Fingern ausprobiert',
        'Eine schwere Malrechnung mit einer Nachbaraufgabe gelöst'] : [
        'Den 11er-Trick ausprobiert',
        'Quadratzahlen mit 5 am Ende im Kopf gerechnet',
        'Bei einer Rechnung zuerst überschlagen und dann genau gerechnet'],
      tip: 'Rechentricks sparen Zeit – die Probe mit dem Überschlag zeigt, ob das Ergebnis stimmen kann.' },
    { id: 'konzentration', ab: 1, title: 'Konzentration und Lernplatz', items: [
        'Lernplatz aufgeräumt: nur das, was ich jetzt brauche',
        'Handy und Tablet ' + w('weggelegt', 'in einen anderen Raum gelegt') + ' (außer zum Lernen)',
        'Eine Lerntomate ausprobiert: ' + w('15', '25') + ' Minuten lernen, 5 Minuten Pause'],
      tip: 'Das Schwierigste zuerst, solange der Kopf noch frisch ist.' },
    { id: 'lesen', ab: 3, title: 'Texte verstehen', items: [
        'Einen Sachtext zuerst nur überflogen',
        'Vor dem Lesen Fragen an den Text aufgeschrieben',
        'Einen Text in drei eigenen Sätzen zusammengefasst'],
      tip: 'Nicht alles markieren! Höchstens ein wichtiges Wort oder ein Satz pro Absatz.' },
    { id: 'mindmap', ab: 3, title: 'Mindmap und Lernzettel', items: [
        'Eine Mindmap zu einem Thema gezeichnet',
        'Einen Lernzettel geschrieben: alles Wichtige auf einer Seite',
        'Die Mindmap ohne Vorlage noch einmal aus dem Kopf gezeichnet'],
      tip: 'Beim Schreiben des Lernzettels lernst du schon – auch wenn du ihn nachher gar nicht brauchst.' },
    { id: 'pruefung', ab: 1, title: 'Vor der Prüfung', items: [
        'Einen Lernplan rückwärts vom Prüfungstag aus gemacht',
        'Eine Probeprüfung mit Uhr gemacht',
        'Die Ballonatmung gegen Aufregung geübt'],
      tip: 'Die letzte Nacht vor der Prüfung ist zum Schlafen da, nicht zum Lernen.' },
    { id: 'bewegung', ab: 1, title: 'Bewegung und Pausen', items: [
        'Eine Bewegungspause gemacht (die Lernlandkarte erinnert dich daran)',
        'Beim Auswendiglernen im Zimmer herumgegangen',
        'Das Einmaleins oder Vokabeln mit Hüpfen geübt'],
      tip: 'Nach ' + w('15 bis 20', '20 bis 30') + ' Minuten Lernen tut eine kurze Bewegungspause gut.' }
  ].filter(function (t) { return t.ab <= NR; });

  var GALAXIE = { id: 'lerntricks', name: 'Lerntricks', short: ['Lerntricks'], orga: true, lerntricks: true,
    note: 'Lernmethoden, die in der Schule oft zu kurz kommen. Lies dir ein Thema durch, probier es aus und hak ab, was du schon gemacht hast. Hier gibt es kein Quiz.',
    books: [], tb: THEMEN };
  var io = DATA.findIndex(function (r) { return r.id === 'orga'; });
  if (io < 0) DATA.push(GALAXIE); else DATA.splice(io, 0, GALAXIE);

  /* ---------------- Lernstoff ---------------- */
  var L = {};

  L.gehirn = `
<h4>Lernen baut Wege im Kopf</h4>
<p>In deinem Gehirn sind Milliarden Nervenzellen. Wenn du etwas Neues lernst, verbinden sie sich. Am Anfang ist die Verbindung wie ein <b>Trampelpfad</b> durch hohes Gras: schwer zu finden. Jedes Mal, wenn du es wiederholst, wird der Pfad breiter – bis er eine <b>Straße</b> ist und du ganz schnell hinfindest.</p>
<div class="merk">Wiederholen macht aus einem Trampelpfad eine Straße.</div>
<h4>Vergessen ist normal</h4>
<p>Schon am nächsten Tag ist vieles wieder weg, wenn man es nur einmal gelernt hat. Das ist kein Fehler, so funktioniert jedes Gehirn. Der Trick: <b>kurz wiederholen, bevor es ganz weg ist</b> – am nächsten Tag, nach ein paar Tagen und nach einer Woche. Danach bleibt es viel länger.</p>
<h4>Schlaf sortiert das Gelernte</h4>
<p>Während du schläfst, räumt das Gehirn auf und speichert, was du am Tag gelernt hast. Darum hilft es, am <b>Abend kurz zu wiederholen</b> und dann zu schlafen. Wer die Nacht durchlernt, vergisst mehr.</p>
<h4>Fehler gehören dazu</h4>
<p>Wenn du dich irrst und dann die richtige Lösung siehst, lernst du besonders viel. Sag statt „Das kann ich nicht“ lieber: <b>„Das kann ich noch nicht.“</b></p>
<h4>Mit mehreren Sinnen</h4>
<p>Was du <b>anschaust, laut sagst, aufschreibst und vielleicht noch zeichnest</b>, hat gleich mehrere Wege im Kopf. Dann findet dein Gehirn es leichter wieder.</p>
<div class="tipp">Trinken, frische Luft und Bewegung helfen dem Gehirn auch. Ein Glas Wasser am Lernplatz ist eine gute Idee.</div>`;

  L.abfragen = `
<h4>Der wichtigste Lerntrick</h4>
<p>Viele lesen ihr Heft immer wieder durch. Das fühlt sich gut an, bringt aber wenig. Viel besser: <b>Sich selbst abfragen.</b> Wenn du versuchst, dich an etwas zu erinnern, wird der Weg im Kopf jedes Mal stärker – auch wenn du es nicht gleich weißt.</p>
<div class="merk">Nicht nur anschauen – aus dem Kopf holen!</div>
<h4>Die leere-Blatt-Methode</h4>
<ol><li>Lies ein Kapitel oder eine Seite.</li><li><b>Klapp das Buch zu.</b></li><li>Schreib oder zeichne auf ein leeres Blatt alles, was du noch weißt.</li><li>Mach das Buch auf und vergleiche: Was hat gefehlt? Das markierst du in einer anderen Farbe.</li></ol>
<h4>Erklär es einem Kuscheltier</h4>
<p>Stell dir vor, du bist ${vs ? 'die Lehrerin oder der Lehrer' : 'die Lehrkraft'}. Erklär das Thema ganz einfach – einem Kuscheltier, einem Geschwister oder deinen Eltern. Wo du ins Stocken kommst, weißt du, was du noch einmal anschauen musst.</p>
<h4>Fragen selbst ausdenken</h4>
<p>Schreib dir zu jedem Thema Fragen auf eine Karte und die Antwort auf die Rückseite. ${ms ? 'Gute Fragen beginnen oft mit „Warum …?“ oder „Wie hängt … mit … zusammen?“.' : 'Zum Beispiel: „Wie viele Beine hat ein Insekt?“'}</p>
<div class="tipp">Die Quizze auf der Lernlandkarte sind Abfragen. Darum lohnt es sich, ein Quiz auch nach ein paar Tagen noch einmal zu machen.</div>`;

  L.wiederholen = `
<h4>Wann wiederholen?</h4>
<p>Am besten wiederholst du in wachsenden Abständen: <b>nach 1 Tag, nach 3 Tagen, nach 1 Woche, nach 2 Wochen.</b> So bleibt es fast für immer – und du brauchst insgesamt weniger Zeit als beim Lernen auf den letzten Drücker.</p>
<h4>Die Lernkartei</h4>
<p>Eine Lernkartei ist eine Schachtel mit ${vs ? 'drei' : 'fünf'} Fächern. Auf jede Karte kommt vorne eine Frage (oder ein Wort) und hinten die Antwort.</p>
<ol><li>Neue Karten kommen ins <b>Fach 1</b>.</li><li>Weißt du die Antwort, wandert die Karte ein Fach <b>weiter</b>.</li><li>Weißt du sie nicht, geht sie <b>zurück in Fach 1</b>.</li><li>Fach 1 übst du jeden Tag, die hinteren Fächer seltener.</li><li>Eine Karte, die es aus dem letzten Fach schafft, sitzt!</li></ol>
<div class="bsp">Selbst basteln: einen Schuhkarton mit ${vs ? 'zwei' : 'vier'} Kartonstreifen in ${vs ? 'drei' : 'fünf'} Fächer teilen. Die Fächer werden nach hinten größer.</div>
<h4>Abwechseln hilft</h4>
<p>${ms ? 'Misch beim Üben verschiedene Aufgabenarten, statt 20-mal dasselbe zu rechnen. Das ist anstrengender, aber du lernst dabei zu erkennen, <b>welcher Weg</b> zu welcher Aufgabe passt.' : 'Übe nicht immer nur dasselbe hintereinander. Mische zum Beispiel Plus- und Minusrechnungen – so merkst du dir besser, was wohin gehört.'}</p>
<div class="merk">Lieber oft und kurz als selten und lang.</div>`;

  L.merken = `
<h4>Eselsbrücken</h4>
<p>Eine Eselsbrücke ist ein kleiner Spruch, der dir hilft, dich zu erinnern.</p>
<ul>
<li><b>Himmelsrichtungen</b> im Uhrzeigersinn: <b>N</b>ie <b>O</b>hne <b>S</b>eife <b>W</b>aschen (Norden, Osten, Süden, Westen).</li>
<li><b>tz und ck</b>: Nach l, n, r – das merke ja – steht nie tz und nie ck (Holz, Bank, Herz).</li>
<li><b>seit oder seid</b>: <i>seit</i> hat mit der Zeit zu tun (seit gestern), <i>seid</i> mit „ihr“ (ihr seid lustig).</li>
${ms ? '<li><b>das oder dass</b>: Kannst du „dieses“ oder „welches“ einsetzen, schreibst du <i>das</i>. Sonst <i>dass</i>.</li><li><b>Punkt vor Strich</b>: Mal und Geteilt werden vor Plus und Minus gerechnet.</li>' : '<li><b>Punkt vor Strich</b>: Mal und Geteilt kommen vor Plus und Minus.</li>'}
</ul>
<h4>Anfangsbuchstaben-Sätze</h4>
<p>Aus den Anfangsbuchstaben einer Liste machst du einen lustigen Satz.</p>
<div class="bsp">Die Planeten von der Sonne aus: <b>M</b>ein <b>V</b>ater <b>e</b>rklärt <b>m</b>ir <b>j</b>eden <b>S</b>onntag <b>u</b>nseren <b>N</b>achthimmel. → Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun.</div>
<h4>Reime und Lieder</h4>
<p>Was sich reimt oder gesungen wird, bleibt besser hängen. Sing eine Regel zu einer bekannten Melodie oder mach einen Rap daraus!</p>
<h4>Die Geschichtenmethode</h4>
<p>Willst du dir eine Liste merken, verbinde die Dinge zu einer <b>verrückten Geschichte</b>. Stell sie dir ganz bunt vor.</p>
<div class="bsp">Einkaufsliste: Milch, Banane, Brot, Seife.<br>Eine <b>Kuh</b> rutscht auf einer <b>Banane</b> aus, landet in einem riesigen <b>Brotlaib</b> und muss mit <b>Seife</b> gewaschen werden.</div>
<div class="tipp">Übertreibe! Riesig, winzig, laut, lustig oder eklig – je verrückter das Bild, desto besser merkst du es dir.</div>`;

  L.gedaechtnis = `
<h4>Die Körperliste</h4>
<p>Dein Körper ist eine Liste, die du immer dabeihast. Lern diese 10 Stellen von unten nach oben:</p>
<ol><li>Füße</li><li>Knie</li><li>Oberschenkel</li><li>Po</li><li>Bauch</li><li>Brust</li><li>Schultern</li><li>Hals</li><li>Mund</li><li>Stirn</li></ol>
<p>Jetzt „klebst“ du das, was du dir merken willst, mit einem lustigen Bild auf diese Stellen.</p>
<div class="bsp">Die 8 Planeten:<br>1 Füße: Ein Thermometer (<b>Merkur</b> ist heiß) steht auf deinen Füßen.<br>2 Knie: Eine Göttin der Liebe (<b>Venus</b>) malt Herzen auf deine Knie.<br>3 Oberschenkel: Eine kleine <b>Erd</b>kugel rollt darüber.<br>4 Po: Du sitzt auf einem <b>Mars</b>-Schokoriegel.<br>5 Bauch: Ein riesiger Ball (<b>Jupiter</b>, der größte Planet) drückt auf den Bauch.<br>6 Brust: Ein Ring (<b>Saturn</b>) hängt dir um die Brust.<br>7 Schultern: Ein alter <b>Ur</b>opa sitzt auf deinen Schultern (<b>Uranus</b>).<br>8 Hals: Ein Dreizack des Meeresgottes (<b>Neptun</b>) kitzelt dich am Hals.</div>
<h4>Der Gedächtnispalast</h4>
<p>Statt deines Körpers nimmst du einen <b>Weg, den du gut kennst</b> – zum Beispiel durch deine Wohnung: Haustür, Garderobe, Badezimmer, Küche, Kühlschrank, Sofa … An jeden Ort legst du in Gedanken ein Bild. Zum Abrufen gehst du den Weg im Kopf ab und „siehst“, was dort liegt.</p>
<div class="merk">Immer in derselben Reihenfolge gehen – dann bleibt auch die Reihenfolge der Dinge erhalten.</div>
${ms ? '<h4>Wofür?</h4><p>Für Listen und Reihenfolgen: Kaiser und Herrscher, Organe, Schritte eines Versuchs, die Gliederung eines Referats. Für Vokabeln und Regeln funktionieren Merkbilder und die Lernkartei besser.</p>' : ''}
<div class="tipp">Der Gedächtnispalast ist über 2 000 Jahre alt. Schon Redner im alten Griechenland haben ihn benutzt, um sich ihre Reden zu merken.</div>`;

  L.vokabeln = `
<h4>Wenige Wörter, oft wiederholen</h4>
<p>Lerne jeden Tag <b>${vs ? '5' : '10'} neue Wörter</b> und wiederhole die von gestern. Mit der Lernkartei geht das am leichtesten.</p>
<h4>Merkbilder (Schlüsselwörter)</h4>
<p>Such ein deutsches Wort, das ähnlich klingt wie das englische, und mach daraus ein lustiges Bild.</p>
<ul>
<li><b>duck</b> (Ente): „Duck dich, die Ente fliegt tief!“</li>
<li><b>bridge</b> (Brücke): <b>Brigitte</b> steht auf der Brücke.</li>
<li><b>angry</b> (wütend): Ein wütender Vogel greift an – <b>„Angriff!“</b></li>
${ms ? '<li><b>to borrow</b> (ausleihen): Ich leihe mir einen <b>Bohrer</b> aus.</li><li><b>knee</b> (Knie): Das k am Anfang ist stumm – wie beim Knie, das man beim Knien nicht hört.</li>' : '<li><b>bee</b> (Biene): Die Biene sagt „Biii“.</li>'}
</ul>
<h4>Laut, in Sätzen, mit Bewegung</h4>
<ul><li>Sprich jedes Wort <b>laut</b> aus – auch die Aussprache muss sitzen.</li><li>Steck das Wort in einen <b>eigenen Satz</b>: „My duck is angry.“</li><li>Mach eine <b>Bewegung</b> dazu: bei „jump“ hüpfen, bei „sleep“ die Augen zu.</li><li>Kleb <b>Zettel</b> mit dem englischen Wort auf Dinge in der Wohnung: door, window, fridge.</li></ul>
<h4>Abfragen in beide Richtungen</h4>
<p>Frag dich einmal Englisch → Deutsch und einmal Deutsch → Englisch. Die zweite Richtung ist schwerer, aber die brauchst du beim Sprechen und Schreiben.</p>
<div class="tipp">Auch für schwierige deutsche Wörter (Rechtschreibung) helfen Lernkartei und Merkbilder.</div>`;

  L.rechentricks = vs ? `
<h4>Verdoppeln und Halbieren</h4>
<p>Wer schnell verdoppeln und halbieren kann, rechnet vieles im Kopf. 4 · 7 ist das Doppelte vom Doppelten: 7 → 14 → <b>28</b>.</p>
<h4>Auf 10 ergänzen</h4>
<p>Bei Plusrechnungen über den Zehner: zuerst bis zur 10, dann den Rest. 8 + 5 = 8 + 2 + 3 = <b>13</b>.</p>
<h4>Tauschaufgaben</h4>
<p>3 · 8 ist genauso viel wie 8 · 3. Wenn du eine Rechnung schwer findest, dreh sie um!</p>
<h4>Nachbaraufgaben</h4>
<p>Du weißt 5 · 7 = 35? Dann ist 6 · 7 einfach 7 mehr: <b>42</b>. Und 4 · 7 ist 7 weniger: <b>28</b>.</p>
<div class="merk">Die Kernaufgaben (1 ·, 2 ·, 5 ·, 10 ·) sind die Stützpfeiler. Von dort aus findest du alle anderen.</div>
${NR >= 2 ? `<h4>Der 9er-Trick mit den Fingern</h4>
<p>Halte beide Hände vor dich, alle 10 Finger ausgestreckt. Für 9 · 4 klappst du den <b>4. Finger</b> von links ein. Links davon sind <b>3</b> Finger (Zehner), rechts davon <b>6</b> Finger (Einer): <b>36</b>.</p>
<div class="bsp">9 · 7: 7. Finger einklappen → 6 Finger links, 3 Finger rechts → <b>63</b>.</div>` : ''}
${NR >= 3 ? `<h4>Mal 5 ist mal 10 und dann halbieren</h4>
<p>16 · 5: zuerst 16 · 10 = 160, dann die Hälfte: <b>80</b>.</p>` : ''}
<div class="tipp">Probe machen! Bei 8 + 5 = 13 rechnest du zurück: 13 − 5 = 8. Stimmt!</div>` : `
<h4>Mal 11 bei zweistelligen Zahlen</h4>
<p>Zieh die zwei Ziffern auseinander und schreib ihre Summe in die Mitte.</p>
<div class="bsp">23 · 11: 2 _ 3, in die Mitte 2 + 3 = 5 → <b>253</b><br>Ist die Summe 10 oder mehr, wandert die 1 nach vorne: 78 · 11 → 7 _ 8, 7 + 8 = 15 → 7+1 | 5 | 8 = <b>858</b></div>
<h4>Quadratzahlen mit 5 am Ende</h4>
<p>Nimm die Zahl vor der 5, multipliziere sie mit der nächsten Zahl und häng 25 an.</p>
<div class="bsp">35²: 3 · 4 = 12, dahinter 25 → <b>1 225</b><br>65²: 6 · 7 = 42 → <b>4 225</b></div>
<h4>Mal 5, mal 25, mal 50</h4>
<p>· 5 = · 10 und halbieren. · 25 = · 100 und durch 4. · 50 = · 100 und halbieren.</p>
<div class="bsp">48 · 25 = 4 800 : 4 = <b>1 200</b></div>
<h4>Prozent im Kopf</h4>
<p>10 % = durch 10, 1 % = durch 100, 50 % = Hälfte, 25 % = Viertel. Daraus baust du alles andere: 15 % von 80 = 10 % (8) + 5 % (4) = <b>12</b>.</p>
<div class="merk">Prozent sind tauschbar: 8 % von 50 = 50 % von 8 = <b>4</b>.</div>
<h4>Teilbarkeit auf einen Blick</h4>
<ul><li>durch 2: letzte Ziffer gerade</li><li>durch 3: Ziffernsumme durch 3 teilbar (471 → 4 + 7 + 1 = 12 → ja)</li><li>durch 4: die letzten zwei Ziffern durch 4 teilbar</li><li>durch 5: endet auf 0 oder 5</li><li>durch 9: Ziffernsumme durch 9 teilbar</li></ul>
<h4>Erst überschlagen</h4>
<p>Vor dem genauen Rechnen runden und grob rechnen: 49 · 21 ≈ 50 · 20 = 1 000. Kommt beim genauen Rechnen 10 290 heraus, weißt du sofort: Da stimmt etwas nicht (richtig ist 1 029).</p>
<div class="tipp">Im Test zuerst überschlagen, dann rechnen, dann vergleichen. So findest du Kommafehler und vergessene Nullen.</div>`;

  L.konzentration = `
<h4>Der Lernplatz</h4>
<ul><li>Gutes Licht, ein aufgeräumter Tisch – nur das, was du für <b>diese</b> Aufgabe brauchst.</li><li>Ein Glas Wasser.</li><li>Handy und Tablet ${vs ? 'weglegen' : 'in einen anderen Raum'}, außer du brauchst es zum Lernen. Schon ein Handy, das nur daliegt, lenkt ab.</li><li>Möglichst immer derselbe Platz – dann weiß dein Kopf: Hier wird gelernt.</li></ul>
<h4>Die Lerntomate</h4>
<p>Stell einen Wecker auf <b>${vs ? '15' : '25'} Minuten</b> und lerne nur an einer Sache. Dann <b>5 Minuten Pause</b>: aufstehen, bewegen, trinken. Nach ${vs ? 'drei' : 'vier'} Runden machst du eine längere Pause.</p>
<div class="merk">Pause heißt: weg vom Bildschirm und bewegen.</div>
<h4>In welcher Reihenfolge?</h4>
<p>Das <b>Schwierigste zuerst</b>, solange du frisch bist. ${ms ? 'Ähnliche Fächer nicht direkt hintereinander (Englisch und Französisch, Biologie und Chemie) – sonst rutscht etwas durcheinander.' : 'Zwischendurch etwas Leichtes, das Spaß macht.'}</p>
<h4>Gut anfangen</h4>
<p>Das Schwerste ist oft der Anfang. Nimm dir nur <b>2 Minuten</b> vor: „Ich schlage nur das Heft auf und lese die erste Aufgabe.“ Meistens machst du dann einfach weiter.</p>
<div class="tipp">Schreib dir am Anfang auf, was du heute schaffen willst. Am Ende abhaken – das fühlt sich richtig gut an.</div>`;

  L.lesen = `
<h4>Die 5-Schritt-Lesemethode</h4>
<ol>
<li><b>Überfliegen</b>: Überschrift, Bilder, fett gedruckte Wörter anschauen. Worum geht es?</li>
<li><b>Fragen stellen</b>: Was will ich wissen? Schreib zwei, drei Fragen auf (Wer? Was? Wann? Wo? Warum? Wie?).</li>
<li><b>Gründlich lesen</b>: Absatz für Absatz. Unbekannte Wörter nachschlagen.</li>
<li><b>Wichtiges markieren</b>: sparsam! Nur Schlüsselwörter.</li>
<li><b>Zusammenfassen</b>: Buch zu und in eigenen Worten sagen oder aufschreiben, worum es ging.</li>
</ol>
<div class="merk">Markieren ist kein Lernen. Erst das Zusammenfassen aus dem Kopf bringt es ins Gedächtnis.</div>
<h4>Absätze in Überschriften verwandeln</h4>
<p>Schreib neben jeden Absatz eine kurze eigene Überschrift (2 bis 4 Wörter). So siehst du am Ende den Aufbau des ganzen Textes.</p>
${ms ? '<h4>Bei Textaufgaben in Mathe</h4><p>Lies die Aufgabe zweimal. Markiere die Zahlen und die Frage. Schreib auf: Was weiß ich? Was suche ich? Erst dann rechnen – und am Ende einen Antwortsatz schreiben.</p>' : '<h4>Bei Sachaufgaben in Mathe</h4><p>Lies die Aufgabe zweimal. Was ist gefragt? Male dir ein kleines Bild dazu. Am Ende kommt ein Antwortsatz.</p>'}
<div class="tipp">Laut lesen hilft beim Verstehen, besonders bei schwierigen Texten.</div>`;

  L.mindmap = `
<h4>Die Mindmap</h4>
<ol><li>Das <b>Thema</b> kommt in die Mitte eines quer gelegten Blattes, mit einem Kreis oder Bild.</li><li>Davon gehen dicke <b>Hauptäste</b> ab – für die wichtigsten Unterthemen.</li><li>An die Hauptäste kommen dünnere <b>Zweige</b> mit Einzelheiten.</li><li>Nur <b>Stichwörter</b>, keine ganzen Sätze.</li><li>Farben und kleine <b>Bilder</b> machen sie leichter zu merken.</li></ol>
<div class="bsp">Thema „Der Igel“ in der Mitte. Äste: Aussehen · Nahrung · Winterschlaf · Feinde. Am Ast „Nahrung“: Käfer, Würmer, Schnecken.</div>
<h4>Der Lernzettel</h4>
<p>Schreib alles Wichtige zu einem Thema auf <b>eine einzige Seite</b>: Merksätze, Formeln, Beispiele, kleine Skizzen. Weil du dabei auswählen musst, was wichtig ist, lernst du schon beim Schreiben.</p>
<div class="merk">Am besten: Lernzettel schreiben – weglegen – und dann mit der leeren-Blatt-Methode prüfen, was du noch weißt.</div>
${ms ? '<h4>Notizen im Unterricht oder bei Videos</h4><p>Teile dein Blatt: links schmal für Stichwörter und Fragen, rechts breit für die Notizen, unten ein Streifen für eine Zusammenfassung in zwei Sätzen. Zum Wiederholen deckst du die rechte Seite ab und beantwortest die Fragen links.</p>' : ''}
<div class="tipp">Eine Mindmap aus dem Kopf noch einmal zeichnen ist eine sehr gute Wiederholung.</div>`;

  L.pruefung = `
<h4>Rückwärts planen</h4>
<p>Schreib den <b>Prüfungstag</b> in einen Kalender und plane rückwärts: Welche Themen müssen bis wann sitzen? ${ms ? 'Plane die letzten zwei, drei Tage nur zum Wiederholen ein, nicht für Neues.' : 'Die letzten Tage sind nur zum Wiederholen da.'}</p>
<h4>Probeprüfung</h4>
<p>Mach zu Hause eine Prüfung wie echt: Aufgaben, die du noch nicht kennst, mit Uhr und ohne Hilfe. ${ms ? 'Für mündliche Prüfungen: laut antworten und dich dabei aufnehmen oder jemanden zuhören lassen.' : 'Für die mündliche Prüfung: laut erklären, zum Beispiel deinen Eltern.'}</p>
<h4>Gegen Aufregung: die Ballonatmung</h4>
<p>Hand auf den Bauch. <b>4 Sekunden</b> durch die Nase einatmen – der Bauch wird ein Ballon. Kurz halten. <b>6 Sekunden</b> langsam durch den Mund ausatmen. 5-mal wiederholen. Langes Ausatmen beruhigt das Herz.</p>
<div class="merk">Ein bisschen Aufregung ist gut: Sie macht dich wach und aufmerksam.</div>
<h4>Am Prüfungstag</h4>
<ul><li>Gut <b>schlafen</b> und <b>frühstücken</b>.</li><li>Alle Aufgaben zuerst <b>einmal durchlesen</b>.</li><li>Mit dem <b>Leichtesten</b> anfangen – das gibt Mut.</li><li>Bei einer schweren Aufgabe nicht hängen bleiben: weiter und später zurückkommen.</li><li>Am Ende Zeit zum <b>Kontrollieren</b> lassen.</li></ul>
<div class="tipp">Weißt du bei einer mündlichen Frage nicht weiter, sag, was du dazu weißt. Oft kommt der Rest beim Reden.</div>`;

  L.bewegung = `
<h4>Warum Bewegung beim Lernen hilft</h4>
<p>Wenn du dich bewegst, bekommt dein Gehirn mehr Blut und Sauerstoff. Du wirst wieder wach, und das Gelernte hat Zeit, sich zu setzen. ${vs ? 'Darum sind kurze Pausen mit Bewegung kein Zeitverlust.' : 'Studien zeigen: Kurze Bewegungspausen verbessern die Aufmerksamkeit danach – sie sind kein Zeitverlust.'}</p>
<h4>Bewegungspausen auf der Lernlandkarte</h4>
<p>Wenn du eine Weile gelernt hast, erinnert dich die Lernlandkarte an eine <b>Bewegungspause</b>: Hampelmänner, Storch, Kniebeugen und mehr – meist 30 bis 40 Sekunden. Danach geht es frisch weiter.</p>
<p><button class="go" type="button" data-bewegung>Jetzt eine Bewegungspause machen</button></p>
<h4>Bewegt lernen</h4>
<ul>
<li><b>Hüpf-Einmaleins</b>: Bei jedem Sprung die nächste Zahl der Reihe sagen: 4, 8, 12, 16 …</li>
<li><b>Vokabel-Ball</b>: Jemand wirft dir einen Ball zu und sagt ein Wort, du fängst und sagst die Übersetzung.</li>
<li><b>Lernspaziergang</b>: Beim Auswendiglernen (Gedicht, Merksätze) im Zimmer oder im Garten herumgehen.</li>
<li><b>Buchstaben in die Luft</b>: Schwierige Wörter groß mit dem Arm in die Luft schreiben.</li>
${ms ? '<li><b>Stehpult</b>: Lesen und Wiederholen geht auch im Stehen, zum Beispiel an der Küchenarbeitsplatte.</li>' : '<li><b>Zahlen hüpfen</b>: Zahlen mit Kreide auf den Boden schreiben und zur richtigen Lösung springen.</li>'}
</ul>
<div class="merk">${vs ? 'Mindestens eine Stunde am Tag toben, spielen, Rad fahren – das macht auch das Lernen leichter.' : 'Mindestens eine Stunde Bewegung am Tag hält Körper und Kopf fit.'}</div>`;

  var U = {};
  U.abfragen = `
<li>Denk an das letzte Thema, das du gelernt hast. Schreib in 2 Minuten alles auf, was dir dazu einfällt. || Vergleich mit Heft oder Buch. Was gefehlt hat, kommt auf eine Lernkarte.</li>
<li>Was lernt besser: Den Text dreimal lesen – oder einmal lesen und dann aus dem Kopf aufschreiben? || <b>Einmal lesen und aus dem Kopf aufschreiben.</b> Das Erinnern stärkt den Weg im Kopf.</li>`;
  U.merken = `
<li>Merk dir mit einer Geschichte: Schlüssel, Apfel, Fahrrad, Regenschirm, Katze. Lies die Lösung erst in 5 Minuten! || Zum Beispiel: Ein riesiger <b>Schlüssel</b> sperrt einen <b>Apfel</b> auf, aus dem ein <b>Fahrrad</b> fährt. Es regnet, also spannt es einen <b>Regenschirm</b> auf – und darunter sitzt eine <b>Katze</b>.</li>
<li>Erfinde einen Anfangsbuchstaben-Satz für die Farben des Regenbogens: Rot, Orange, Gelb, Grün, Blau, Violett. || Zum Beispiel: „<b>R</b>iesen <b>o</b>hne <b>G</b>eld <b>g</b>ehen <b>b</b>arfuß <b>v</b>orbei.“</li>`;
  U.gedaechtnis = `
<li>Sag die Körperliste von unten nach oben auf, ohne zu schauen. || Füße, Knie, Oberschenkel, Po, Bauch, Brust, Schultern, Hals, Mund, Stirn</li>
<li>Wo auf der Körperliste ist der Saturn? || Auf der <b>Brust</b> (Stelle 6) – der Ring um die Brust.</li>`;
  U.rechentricks = vs ? `
<li>Verdopple: 17 ;; 35 ;; 48 || 34 ;; 70 ;; 96</li>
<li>Rechne mit Nachbaraufgaben: 6 · 8 (du weißt 5 · 8 = 40) ;; 9 · 6 (du weißt 10 · 6 = 60) || 48 ;; 54</li>
${NR >= 2 ? '<li>9er-Trick: 9 · 3 ;; 9 · 8 || 27 ;; 72</li>' : ''}` : `
<li>Rechne im Kopf: 34 · 11 ;; 67 · 11 || 374 ;; 737</li>
<li>Rechne im Kopf: 45² ;; 85² || 2 025 ;; 7 225</li>
<li>Rechne im Kopf: 15 % von 60 ;; 4 % von 25 || 9 ;; 1</li>
<li>Ist 2 517 durch 3 teilbar? Durch 9? || Ziffernsumme 15 → durch <b>3 ja</b>, durch <b>9 nein</b>.</li>`;
  U.vokabeln = `
<li>Erfinde ein Merkbild für „the spoon“ (der Löffel). || Zum Beispiel: Ein Gespenst <b>spukt</b> nachts mit einem Löffel durch die Küche.</li>
<li>Mach mit „duck“, „angry“ und „bridge“ einen Satz. || Zum Beispiel: „The angry duck is on the bridge.“</li>`;
  U.pruefung = `
<li>Die Prüfung ist in 3 Wochen. Du hast 6 Themen. Wie verteilst du sie? || Zum Beispiel: Woche 1 und 2 je drei Themen lernen, Woche 3 nur wiederholen und eine Probeprüfung machen.</li>`;

  var LERN_NEU = {}, UEB_NEU = {};
  THEMEN.forEach(function (t) {
    if (L[t.id]) LERN_NEU['lerntricks.' + t.id] = L[t.id];
    if (U[t.id]) UEB_NEU['lerntricks.' + t.id] = U[t.id];
  });
  window.LERN = Object.assign(window.LERN || {}, LERN_NEU);
  window.LERN_UEB = Object.assign(window.LERN_UEB || {}, UEB_NEU);
})();
