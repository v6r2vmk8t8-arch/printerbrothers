/* Lernwege Digitale Grundbildung, 7. Schulstufe (Aufbau siehe stufen/5/lernweg.js) */
window.LERN_WEG = Object.assign(window.LERN_WEG || {}, {

"digital.daten": {
  schritte: [
    { t: "Zellen und Formeln",
      html: `<p>Eine Tabellenkalkulation ist wie Schiffe versenken: Jede <b>Zelle</b> hat eine Adresse aus <b>Spalte</b> (Buchstabe) und <b>Zeile</b> (Zahl). Eine Rechnung beginnt immer mit <b>=</b>. Der Clou: Ändert sich eine Zahl, rechnet das Programm sofort neu.</p>
<table><tr><th></th><th>A</th><th>B</th><th>C</th></tr><tr><th>1</th><td>Eis</td><td>2</td><td>3</td></tr><tr><th>2</th><td>Saft</td><td>4</td><td>=B2+C1</td></tr></table>`,
      vor: { q: "Was steht nach dem Rechnen in der Zelle C2?",
        z: ["=B2+C1 heißt: Hol die Werte aus B2 und C1.", "B2 = <b>4</b>, C1 = <b>3</b>", "In C2 erscheint <b>7</b>."] },
      merk: "Adresse: <b>Spalte, dann Zeile</b>, z. B. B3. Formeln beginnen mit <b>=</b> und verwenden Adressen statt Zahlen.",
      kurz: "Eine Zelle heißt nach Spalte und Zeile, zum Beispiel B3. Jede Formel beginnt mit einem =.",
      frage: { q: "Warum schreibst du =B2+C1 und nicht =4+3?",
        o: ["Das Ergebnis passt sich an, wenn sich B2 oder C1 ändert.", "Es schaut schöner aus.", "=4+3 ist verboten."],
        f: [, "Es steckt mehr dahinter: Was passiert, wenn der Preis steigt?", "Es geht, aber die Rechnung bleibt starr."],
        e: "So bleibt die Tabelle lebendig." } },
    { t: "Funktionen, die Arbeit sparen",
      html: `<p>Hundert Zahlen einzeln mit + verbinden? Dafür gibt es Funktionen. In der Klammer steht der <b>Bereich</b>: <b>A1:A5</b> bedeutet „von A1 bis A5“, also auch A2, A3 und A4.</p>`,
      wid: ["sortier", { l: "In A1 bis A4 stehen 2, 6, 3, 9. Was kommt heraus?", k: ["20", "5", "9", "4"], w: [["=SUMME(A1:A4)", 0, "2 + 6 + 3 + 9 = 20"], ["=MITTELWERT(A1:A4)", 1, "20 : 4 = 5"], ["=MAX(A1:A4)", 2, "Der größte Wert."], ["=ANZAHL(A1:A4)", 3, "Vier Zellen enthalten eine Zahl."]] }],
      merk: "<b>SUMME</b>, <b>MITTELWERT</b>, <b>MAX</b>, <b>MIN</b>, <b>ANZAHL</b> (zählt Zellen mit Zahlen). Der Doppelpunkt heißt „bis“.",
      kurz: "=SUMME(A1:A5) zählt alles von A1 bis A5 zusammen. =MITTELWERT berechnet den Durchschnitt, =ANZAHL zählt die Zellen mit Zahlen.",
      frage: { q: "Welche Formel berechnet den Notenschnitt in B2 bis B8?",
        o: ["=MITTELWERT(B2:B8)", "=SUMME(B2:B8)", "=MITTELWERT(B2+B8)"],
        f: [, "Das ist nur die Summe aller Noten.", "Damit kommen nur B2 und B8 dran."],
        e: "Durchschnitt = MITTELWERT, Bereich mit Doppelpunkt" } },
    { t: "Kopieren und das Dollarzeichen",
      html: `<p>Kopierst du =A1*2 eine Zeile nach unten, wird daraus von selbst =A2*2. Das nennt man <b>relativer Bezug</b>, und es ist meistens praktisch. Soll eine Adresse aber gleich bleiben, etwa der Wechselkurs in B1, schreibst du sie mit Dollarzeichen: <b>$B$1</b>.</p>`,
      vor: { q: "In B1 steht der Preis pro Stück, in A3 bis A5 stehen Mengen. Welche Formel schreibst du in B3, um sie dann hinunterzukopieren?",
        z: ["Die Menge soll mitwandern: <b>A3</b> (wird zu A4, A5)", "Der Preis soll fix bleiben: <b>$B$1</b>", "=A3*$B$1, dann hinunterziehen"] },
      merk: "<b>A1</b> wandert beim Kopieren mit (relativ). <b>$A$1</b> bleibt fix (absolut).",
      kurz: "Das $ macht einen Zellbezug absolut: $A$1 bleibt beim Kopieren gleich.",
      frage: { q: "In C1 steht =A1+$B$1. Du kopierst die Formel nach C2. Was steht dort?",
        o: ["=A2+$B$1", "=A2+$B$2", "=A1+$B$1"],
        f: [, "Mit Dollarzeichen bleibt die Adresse gleich.", "A1 hat kein Dollarzeichen und wandert mit."],
        e: "A1 wird zu A2, $B$1 bleibt." } },
    { t: "Das passende Diagramm",
      html: `<p>Ein Bild sagt mehr als tausend Zahlen, aber nur das <b>richtige</b> Bild. Frag dich zuerst: Was will ich zeigen? Einen Vergleich, eine Entwicklung oder Anteile?</p>`,
      wid: ["sortier", { l: "Welches Diagramm passt?", k: ["Säulen", "Linie", "Kreis"], w: [["Fieber von Montag bis Freitag", 1, "Entwicklung über die Zeit"], ["Taschengeld: 50 % Essen, 30 % Sparen, 20 % Spiele", 2, "Anteile an einem Ganzen"], ["Tore von fünf Spielerinnen", 0, "Mengen vergleichen"], ["Follower pro Monat in einem Jahr", 1, "Man sieht, wie die Zahl steigt."]] }],
      merk: "<b>Säulen/Balken</b>: vergleichen. <b>Linie</b>: Entwicklung. <b>Kreis</b>: Anteile (zusammen 100 %).",
      kurz: "Anteile an einem Ganzen zeigt ein Kreisdiagramm, eine Entwicklung über die Zeit ein Liniendiagramm.",
      frage: { q: "Du willst zeigen, wie viel Prozent der Klasse welches Haustier haben. Einige Kinder haben mehrere. Warum passt der Kreis nicht?",
        o: ["Die Prozente ergeben zusammen mehr als 100.", "Tiere passen nicht in einen Kreis.", "Kreise darf man nur mit zwei Teilen zeichnen."],
        f: [, "Es liegt an den Zahlen, nicht an den Tieren.", "Es dürfen auch mehr sein."],
        e: "Ein Kreis zeigt immer genau ein Ganzes." } },
    { t: "Daten ordnen und sichern",
      html: `<p>In einer <b>Datenbank</b> liegen Daten geordnet, damit man sie schnell findet, zum Beispiel alle Bücher einer Bücherei. Damit nichts verloren geht, macht man <b>Backups</b>, also Sicherungskopien. In der <b>Cloud</b> liegen Daten auf Servern im Internet: praktisch, aber fremde Computer. Überleg, was dort hingehört.</p>`,
      wid: ["sortier", { l: "Gute Sicherung oder nicht?", k: ["gut", "riskant"], w: [["Kopie auf einer externen Festplatte im Kasten", 0, "Geht der PC kaputt, bleibt die Kopie."], ["Eine zweite Kopie im selben Ordner", 1, "Ist die Festplatte kaputt, sind beide weg."], ["Automatisches Backup in die Cloud", 0, "Mit einem guten Passwort geschützt."], ["Einmal vor drei Jahren gesichert", 1, "Alles Neuere fehlt."]] }],
      merk: "<b>Backup</b> = Sicherungskopie an einem <b>anderen Ort</b>. <b>Cloud</b> = Server im Internet. Tabellen: <b>.xlsx</b> oder <b>.csv</b>.",
      kurz: "Eine Datenbank ist eine geordnete Sammlung von Daten. Backup heißt Sicherungskopie. Cloud: Speicher auf Servern im Internet. Tabellen haben die Endung .xlsx oder .csv.",
      frage: { q: "Welche Datei ist eine Tabelle?",
        o: ["klasse.csv", "klasse.mp3", "klasse.jpg"],
        f: [, "Das ist Musik.", "Das ist ein Bild."],
        e: ".csv kann fast jedes Tabellenprogramm öffnen." } }
  ],
  ueben: [
    () => { const a=ri(2,9), b=ri(2,9), c=ri(2,5); return { s:0, q:"A1 = "+a+", A2 = "+b+", A3 = "+c+". Was ergibt =A1+A2*A3?", n:a+b*c, tipp:["Auch hier gilt: Punkt vor Strich.",b+" · "+c+" = "+b*c], e:a+" + "+b*c+" = "+(a+b*c) }; },
    () => { const L=[ri(1,9),ri(1,9),ri(1,9),ri(1,9)], s=L.reduce((x,y)=>x+y,0); return { s:1, q:"B1 bis B4 enthalten "+L.join(", ")+". Was ergibt =SUMME(B1:B4)?", n:s, tipp:["Der Doppelpunkt heißt „bis“.","Alle vier Zahlen zusammenzählen"], e:L.join(" + ")+" = "+s }; },
    () => { const L=[ri(1,20),ri(21,40),ri(1,20)]; return { s:1, q:"C1 bis C3 enthalten "+L.join(", ")+". Was ergibt =MAX(C1:C3)?", n:L[1], tipp:["MAX = Maximum","der größte Wert"], e:"Der größte Wert ist "+L[1]+"." }; },
    { s:2, q:"In D2 steht =B2*2. Du kopierst sie nach D5. Was steht dort?", o:["=B5*2","=B2*2","=D5*2"], f:[,"Ohne Dollarzeichen wandert die Adresse mit.","Die Spalte B bleibt, nur die Zeile ändert sich."], tipp:["Drei Zeilen nach unten","B2 wird zu …"], e:"2 + 3 = 5, also B5" },
    { s:3, q:"Temperatur in Wien in jedem Monat eines Jahres: Welches Diagramm?", o:["Liniendiagramm","Kreisdiagramm","gar keines"], f:[,"Temperaturen sind keine Anteile.","Mit einem Bild sieht man es viel besser."], tipp:["Es geht um eine Entwicklung.","von Monat zu Monat"], e:"Linie = Verlauf" },
    { s:4, q:"Dein Handy fällt ins Wasser. Was rettet deine Fotos?", o:["ein Backup","ein neues Ladekabel","ein starkes Passwort"], f:[,"Das hilft nur bei leerem Akku.","Das schützt vor Fremden, nicht vor Wasser."], tipp:["Du brauchst eine Kopie.","an einem anderen Ort"], e:"Backup = Sicherungskopie" }
  ],
  zu: [0, 1, 1, 0, 3, 3, 2, 4, 4, 4, 4, 1]
},

"digital.medien": {
  schritte: [
    { t: "Wem gehört das Bild?",
      html: `<p>Du zeichnest ein Monster, und plötzlich ist es auf dem T-Shirt eines Fremden. Unfair? Genau davor schützt das <b>Urheberrecht</b>. Texte, Bilder, Musik und Videos gehören denen, die sie gemacht haben, auch wenn sie im Internet stehen.</p>`,
      wid: ["sortier", { l: "Darfst du das veröffentlichen?", k: ["ja", "nein"], w: [["dein eigenes Foto vom Sonnenuntergang", 0, "Du bist der Urheber."], ["ein Bild aus der Bildersuche", 1, "Gefunden heißt nicht erlaubt."], ["ein Bild mit Lizenz CC BY, mit Namensnennung", 0, "BY heißt: Nenne den Urheber."], ["den neuen Hit als Musik zu deinem Video", 1, "Nur mit Lizenz oder lizenzfreier Musik."], ["ein Foto deiner Freundin, ohne sie zu fragen", 1, "Auch am eigenen Bild gibt es Rechte. Frag immer!"]] }],
      merk: "Fremde Werke nur mit <b>Erlaubnis</b> oder <b>Lizenz</b>. <b>Creative Commons (CC)</b>: Der Urheber erlaubt bestimmte Nutzungen unter Bedingungen.",
      kurz: "Das Urheberrecht schützt Bilder, Musik und Texte. Du darfst sie nur mit Erlaubnis oder passender Lizenz verwenden, etwa Creative Commons.",
      frage: { q: "Was bedeutet „CC BY“ unter einem Foto?",
        o: ["Du darfst es verwenden, wenn du den Namen nennst.", "Du darfst es nur anschauen.", "Es kostet Geld."],
        f: [, "CC erlaubt ja gerade die Verwendung.", "CC-Lizenzen sind kostenlos."],
        e: "BY = von wem? Den Namen nennen." } },
    { t: "Echt oder gefälscht?",
      html: `<p>„SCHOCK! Du glaubst nie, was dann passiert!“ So eine Überschrift will nur deinen Klick: <b>Clickbait</b>. Noch schwieriger sind <b>Deepfakes</b>: Mit KI kann man Menschen Dinge sagen lassen, die sie nie gesagt haben. Darum: erst <b>prüfen</b>, dann teilen.</p>`,
      wid: ["ordne", { l: "Eine wilde Nachricht kommt herein. Was tust du?", w: ["Stopp: nicht sofort teilen", "Wer hat das geschrieben?", "Wann war das, und gibt es Belege?", "Berichten seriöse Medien auch darüber?", "Erst dann entscheiden: teilen oder nicht"], e: "Diese fünf Schritte dauern keine zwei Minuten." }],
      merk: "<b>Quelle, Datum, zweite seriöse Quelle, Bild-Rückwärtssuche.</b> Je größer die Aufregung, desto genauer hinschauen.",
      kurz: "Prüfe die Quelle und vergleiche mehrere seriöse Medien. Ein Deepfake ist ein mit KI gefälschtes Bild oder Video.",
      frage: { q: "Ein Video zeigt einen Politiker, der etwas Verrücktes sagt. Kein seriöses Medium berichtet darüber. Was denkst du?",
        o: ["Es könnte ein Deepfake sein.", "Es ist sicher echt, ich sehe es ja.", "Ich teile es schnell, bevor es weg ist."],
        f: [, "Sehen heißt heute nicht mehr automatisch glauben.", "So verbreiten sich Fälschungen."],
        e: "Bei so einer Sensation würden alle Medien berichten." } },
    { t: "Filterblase und versteckte Werbung",
      html: `<p>Apps zeigen dir, was dir gefällt, damit du länger bleibst. Bald siehst du fast nur noch, was zu deiner Meinung passt: Du sitzt in einer <b>Filterblase</b>. Und die Influencerin, die so schwärmt? Vielleicht wird sie dafür <b>bezahlt</b>. Dann muss <b>„Werbung“</b> oder „Anzeige“ dabeistehen.</p>`,
      wid: ["sortier", { l: "Kommst du damit aus der Filterblase heraus?", k: ["ja", "nein"], w: [["verschiedene Nachrichtenseiten lesen", 0, "Du siehst mehrere Blickwinkel."], ["nur Kanälen folgen, die dir recht geben", 1, "Die Blase wird dichter."], ["mit Leuten reden, die anders denken", 0, "Du lernst ihre Gründe kennen."], ["immer auf das erste Video klicken", 1, "Der Algorithmus entscheidet für dich."]] }],
      merk: "<b>Filterblase</b>: Man sieht nur, was zur eigenen Meinung passt. <b>Influencer-Werbung</b> ist bezahlt und muss gekennzeichnet sein.",
      kurz: "In der Filterblase sieht man nur Inhalte, die zur eigenen Meinung passen. Influencer-Werbung ist bezahlte Werbung.",
      frage: { q: "Warum muss bezahlte Werbung gekennzeichnet sein?",
        o: ["damit du weißt, dass Geld im Spiel ist", "damit das Video länger wird", "damit es mehr Likes gibt"],
        f: [, "Die Länge ist egal.", "Das wäre ein schlechter Grund für ein Gesetz."],
        e: "Wer bezahlt wird, lobt leichter." } },
    { t: "Deine Daten gehören dir",
      html: `<p>Name, Adresse, Standort, Fotos: Das sind <b>persönliche Daten</b>. In der EU schützt sie die <b>DSGVO</b>. Firmen müssen sagen, was sie speichern, und du darfst die Löschung verlangen. <b>Cookies</b> sind kleine Dateien, mit denen Webseiten dich wiedererkennen.</p>`,
      wid: ["sortier", { l: "Öffentlich posten?", k: ["okay", "lieber nicht"], w: [["Bild von deinem selbst gebackenen Kuchen", 0, "Verrät nichts über dich."], ["deine Adresse", 1, "Fremde wissen dann, wo du wohnst."], ["„Wir sind zwei Wochen auf Urlaub!“", 1, "Eine Einladung für Einbrecher."], ["Foto mit Schullogo im Hintergrund", 1, "Damit findet man dich."], ["ein Buchtipp", 0, "Gerne!"]] }],
      merk: "<b>DSGVO</b> schützt persönliche Daten in der EU. <b>Cookies</b> merken sich deinen Besuch: nur die notwendigen erlauben. Weniger teilen ist mehr.",
      kurz: "Die DSGVO regelt den Schutz persönlicher Daten in der EU. Ein Cookie ist eine kleine Datei, die Informationen über deinen Besuch speichert.",
      frage: { q: "Ein Fenster fragt: „Alle Cookies akzeptieren?“ Was ist sparsam mit Daten?",
        o: ["nur notwendige erlauben", "alle akzeptieren, geht schneller", "die Adresse eingeben"],
        f: [, "Bequem, aber dann kann man dich auf vielen Seiten verfolgen.", "Danach wurde gar nicht gefragt."],
        e: "Ablehnen ist dein gutes Recht." } },
    { t: "Wenn es unangenehm wird",
      html: `<p>Beleidigungen im Klassenchat, ein peinliches Foto macht die Runde: Das ist <b>Cybermobbing</b>, und das ist in Österreich <b>strafbar</b>. Du bist nicht schuld, und du musst nicht zurückschlagen. Verschick nie Nacktbilder, auch nicht, wenn jemand drängt. Und leite nie welche weiter: Das ist verboten.</p>`,
      wid: ["ordne", { l: "Du wirst online beleidigt. Welche Reihenfolge hilft?", w: ["Ruhig bleiben, nicht zurückschreiben", "Screenshots als Beweis machen", "Die Person blockieren", "Den Beitrag melden", "Mit einem Erwachsenen reden"], e: "Hilfe gibt es auch bei Rat auf Draht (147) und saferinternet.at." }],
      merk: "<b>Beweise sichern, blockieren, melden, reden.</b> Weiterschicken macht mitschuldig.",
      kurz: "Bei Beleidigungen: Screenshots machen, blockieren, melden, Erwachsenen sagen. Intime Bilder können weitergeschickt werden, darum nie verschicken.",
      frage: { q: "Jemand schickt dir ein peinliches Foto einer Mitschülerin. Was tust du?",
        o: ["löschen, nicht weiterleiten und Hilfe holen", "nur an die beste Freundin schicken", "ein lustiges Emoji dazu posten"],
        f: [, "So wandert es weiter.", "Das verletzt sie zusätzlich."],
        e: "Du kannst die Kette unterbrechen." } }
  ],
  ueben: [
    { s:0, q:"Für dein Referat brauchst du ein Bild. Was ist richtig?", o:["ein Bild mit CC-Lizenz suchen und die Quelle angeben","das schönste Bild nehmen und nichts dazuschreiben","den Namen des Fotografen wegschneiden"], f:[,"Schön ist nicht dasselbe wie erlaubt.","Das macht es noch schlimmer."], tipp:["Es gibt Suchfilter für freie Lizenzen.","Quelle nicht vergessen"], e:"Lizenz prüfen, Quelle nennen." },
    { s:1, q:"Welche Überschrift ist Clickbait?", o:["„Dieser Trick macht dich in 3 Tagen zum Genie!“","„Neue Buslinie ab Montag“","„Stadtrat beschließt Budget“"], f:[,"Sachlich und nachprüfbar.","Klingt trocken, aber ehrlich."], tipp:["Welche verspricht zu viel?","Sie macht neugierig, sagt aber nichts."], e:"Große Versprechen, kein Inhalt" },
    { s:2, q:"Du schaust drei Katzenvideos. Was zeigt dir die App danach?", o:["noch mehr Katzenvideos","zufällige Videos","Nachrichten aus aller Welt"], f:[,"Der Algorithmus arbeitet nicht zufällig.","Nur wenn du auch solche anschaust."], tipp:["Die App will, dass du bleibst.","Sie lernt aus deinen Klicks."], e:"So entsteht eine Filterblase." },
    { s:3, q:"Welche Information ist am wenigsten heikel?", o:["dein Lieblingstier","deine Telefonnummer","der Name deiner Schule"], f:[,"Damit kann dich jeder erreichen.","Damit weiß man, wo du jeden Tag bist."], tipp:["Womit kann man dich finden?","Womit nicht?"], e:"Das Lieblingstier verrät nicht, wer du bist." },
    { s:4, q:"Was machst du bei Cybermobbing zuerst mit den Nachrichten?", o:["Screenshots machen","alles löschen","weiterleiten"], f:[,"Dann fehlen dir die Beweise.","Das verbreitet die Beleidigung."], tipp:["Man braucht Beweise.","Foto vom Bildschirm"], e:"Zuerst Beweise sichern, dann blockieren." }
  ],
  zu: [0, 0, 0, 1, 1, 2, 2, 3, 4, 3, 1, 4]
},

"digital.programmieren": {
  schritte: [
    { t: "Vom Rezept zum Programm",
      html: `<p>Ein Kuchenrezept ist ein <b>Algorithmus</b>: eindeutige Schritte in fester Reihenfolge. Ein Programm ist ein Algorithmus in einer Sprache, die ein Computer versteht, zum Beispiel <b>Python</b>. Ein <b>Interpreter oder Compiler</b> übersetzt den Code für die Maschine.</p>`,
      wid: ["ordne", { l: "Ordne den Algorithmus „Tee kochen“", w: ["Wasser in den Kocher füllen", "Kocher einschalten", "Warten, bis das Wasser kocht", "Wasser in die Tasse gießen", "Teebeutel nach 5 Minuten herausnehmen"], e: "Vertauschst du zwei Schritte, geht es schief. Genau wie beim Programmieren." }],
      merk: "<b>Algorithmus</b>: eindeutige Schritt-für-Schritt-Anleitung. <b>Python</b>: Programmiersprache. <b>Compiler/Interpreter</b>: Übersetzer.",
      kurz: "Ein Algorithmus ist eine eindeutige Schritt-für-Schritt-Anleitung. Python ist eine Programmiersprache. Ein Compiler oder Interpreter übersetzt den Code.",
      frage: { q: "Was ist an dieser Anweisung nicht eindeutig: „Gib etwas Salz dazu“?",
        o: ["Wie viel „etwas“ ist, weiß ein Computer nicht.", "Computer mögen kein Salz.", "Nichts, das ist klar."],
        f: [, "Es geht um die Genauigkeit.", "Für Menschen vielleicht. Und für eine Maschine?"],
        e: "Ein Algorithmus braucht genaue Angaben." } },
    { t: "Variablen: Schachteln mit Namen",
      html: `<p>Eine <b>Variable</b> ist ein Speicherplatz mit Namen, wie eine beschriftete Schachtel. Das = bedeutet hier nicht „ist gleich“, sondern <b>„leg hinein“</b>. Zuerst wird rechts gerechnet, dann links gespeichert.</p>
<pre>x = 3
x = x + 2
print(x)</pre>`,
      vor: { q: "Was macht das Programm Zeile für Zeile?",
        z: ["x = 3: In der Schachtel x liegt <b>3</b>.", "x = x + 2: Nimm 3, rechne + 2, leg <b>5</b> hinein. Die 3 ist weg.", "print(x) zeigt <b>5</b>."] },
      merk: "<b>x = x + 1</b> heißt: Erhöhe x um 1. Der alte Wert wird <b>überschrieben</b>.",
      kurz: "Eine Variable ist ein Speicherplatz mit Namen. x = x + 2 rechnet zuerst rechts und speichert das Ergebnis wieder in x.",
      frage: { q: "a = 10, dann a = a − 4, dann a = a * 2. Was ist a?",
        o: ["12", "10", "2"],
        f: [, "Der Wert wird zweimal geändert.", "Geh Zeile für Zeile: 10, dann 6, dann mal 2."],
        e: "10 → 6 → 12" } },
    { t: "Schleifen: Wiederholen ohne Tippen",
      html: `<p>Hundertmal dasselbe schreiben? Dafür gibt es <b>Schleifen</b>. Eine <b>for</b>-Schleife läuft eine bestimmte Anzahl, eine <b>while</b>-Schleife, solange etwas stimmt. Stimmt es immer, hört sie nie auf: eine <b>Endlosschleife</b>.</p>
<pre>x = 4
for i in range(3):
    x = x + 2
print(x)</pre>`,
      vor: { q: "Was gibt das Programm aus?",
        z: ["Start: x = <b>4</b>", "range(3) heißt: dreimal wiederholen", "1. Runde: 6, 2. Runde: 8, 3. Runde: <b>10</b>", "print steht nicht eingerückt, kommt also erst am Schluss: <b>10</b>"] },
      merk: "<b>range(3)</b> = dreimal. Was <b>eingerückt</b> ist, wird wiederholt. <b>Endlosschleife</b>: hört nie auf.",
      kurz: "„wiederhole 5-mal“ läuft genau 5-mal. Eine Endlosschleife hört nie auf.",
      frage: { q: "x = 0, dann wiederhole 5-mal: x = x + 3. Was ist x am Ende?",
        o: ["15", "3", "8"],
        f: [, "Das ist der Wert nach der ersten Runde.", "Fünfmal wird 3 dazugezählt, nicht 5 + 3."],
        e: "5 · 3 = 15" } },
    { t: "Bedingungen und Sensoren",
      html: `<p>Mit <b>if</b> trifft ein Programm Entscheidungen: <b>Wenn</b> das stimmt, tu dies, <b>sonst</b> (else) das. Ein Roboter fragt so seine <b>Sensoren</b>: Wenn der Abstand kleiner als 10 cm ist, bleib stehen.</p>
<pre>zahl = 7
if zahl > 5:
    print("groß")
else:
    print("klein")</pre>`,
      wid: ["sortier", { l: "Was gibt das Programm oben aus, wenn zahl diesen Wert hat?", k: ["groß", "klein"], w: [["zahl = 7", 0, "7 > 5 stimmt."], ["zahl = 2", 1, "2 > 5 stimmt nicht."], ["zahl = 5", 1, "5 ist nicht größer als 5, nur gleich!"], ["zahl = 6", 0, "6 > 5 stimmt."]] }],
      merk: "<b>if</b> Bedingung: … <b>else</b>: … Achtung: <b>&gt;</b> heißt größer, <b>&gt;=</b> größer oder gleich. <b>Sensoren</b> messen Licht, Abstand, Wärme …",
      kurz: "Bei if x > 10 läuft der folgende Teil nur, wenn x größer als 10 ist. Sensoren messen die Umgebung, zum Beispiel Licht oder Abstand.",
      frage: { q: "Ein automatisches Licht soll angehen, wenn es dunkel ist. Was braucht es?",
        o: ["einen Lichtsensor und eine Bedingung", "eine Endlosschleife ohne Bedingung", "nur eine Variable"],
        f: [, "Dann wäre es immer an.", "Woher weiß es, ob es dunkel ist?"],
        e: "Sensor misst, Bedingung entscheidet." } },
    { t: "Binär: Zählen mit 0 und 1",
      html: `<p>Ein Computer kennt nur Strom an oder aus, <b>1 oder 0</b>. Tippe die Schalter an: Jede Stelle ist doppelt so viel wert wie die rechts daneben.</p>`,
      wid: "binaer",
      merk: "Stellenwerte: <b>8 – 4 – 2 – 1</b>. Ein <b>Pixel</b> ist ein Bildpunkt aus <b>Rot, Grün und Blau (RGB)</b>.",
      kurz: "Binär 101 heißt 4 + 0 + 1 = 5. Ein Pixel ist ein Bildpunkt, RGB steht für Rot, Grün, Blau.",
      frage: { q: "Welche Zahl ist 1011?",
        o: ["11", "13", "1011"],
        f: [, "13 wäre 1101. Schau noch einmal, welche Stelle 0 ist.", "Lies es als Binärzahl: 8, 4, 2, 1."],
        e: "8 + 2 + 1 = 11" } }
  ],
  ueben: [
    { s:0, q:"Welche Anweisung versteht ein Roboter am besten?", o:["Gehe 3 Schritte vor.","Geh ein bisschen.","Geh dorthin."], f:[,"Wie viel ist ein bisschen?","Wo ist dorthin?"], tipp:["Sie muss eindeutig sein.","mit genauer Zahl"], e:"Genau und eindeutig" },
    () => { const a=ri(2,9), b=ri(2,6), c=ri(2,4); return { s:1, q:"x = "+a+"; x = x + "+b+"; x = x * "+c+". Was ist x am Ende?", n:(a+b)*c, tipp:["Nach der zweiten Anweisung: "+(a+b),"Dann mal "+c], e:a+" → "+(a+b)+" → "+(a+b)*c }; },
    () => { const s=ri(1,9), n=ri(3,6), d=ri(2,5); return { s:2, q:"x = "+s+"; wiederhole "+n+"-mal: x = x + "+d+". Was ist x am Ende?", n:s+n*d, tipp:[n+"-mal "+d+" dazu: "+n*d,"Der Startwert "+s+" kommt noch dazu."], e:s+" + "+n+" · "+d+" = "+(s+n*d) }; },
    aus(3, [["punkte = 50; if punkte >= 50: print(\"bestanden\") else: print(\"noch einmal\"). Was wird ausgegeben?",["bestanden","noch einmal","nichts"],[,"Achte auf das = nach dem >.","Eines von beiden kommt immer."],[">= heißt größer ODER gleich.","50 ist gleich 50."],"50 >= 50 stimmt."],["alter = 12; if alter < 14: print(\"Kind\") else: print(\"Jugend\"). Was wird ausgegeben?",["Kind","Jugend","12"],[,"Ist 12 kleiner als 14?","Die Zahl selbst wird nicht ausgegeben."],["Prüfe die Bedingung.","12 < 14 stimmt."],"12 < 14 stimmt, also Kind."]]),
    () => { const n=ri(3,15); return { s:4, q:"Welche Zahl ist binär "+n.toString(2)+"?", n:n, tipp:["Von rechts: 1, 2, 4, 8","Zähl nur die Stellen mit 1 zusammen."], e:[8,4,2,1].filter(w => n & w).join(" + ")+" = "+n }; }
  ],
  zu: [1, 1, 2, 2, 3, 0, 4, 0, 3, 0, 4, 4]
}

});
