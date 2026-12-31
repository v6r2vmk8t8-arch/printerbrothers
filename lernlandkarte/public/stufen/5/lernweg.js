/* Lernwege 5. Schulstufe (Station 2 „Verstehen“: Schritte und Aufgaben. Station 1 ist der Lernstoff, Station 3 das Quiz).
   LERN_WEG["<fach>.<thema>"] = {
     schritte: [{ t: Titel, html: Erklärung (Bausteine wie im Lernstoff), wid: Baustein zum Anfassen (freiwillig; lernweg.js, lernweg-mathe.js,
                  mit Inhalten [name, {…}] siehe lernweg-text.js),
                  vor: { q: Aufgabe, z: [Rechenschritte] } (freiwillig), merk: Merksatz, kurz: Erklärung in 1–2 Sätzen (Hilfe im Quiz),
                  frage: { q, o: [richtig, falsch, …], f: [ , Hinweis zu falsch 1, …], e: Erklärung } }],
     ueben: [Aufgabe oder Generator: { q, n (Zahl) oder o, u: Einheit, dec: Dezimalzahl, tipp: [Tipp 1, Tipp 2], e: Lösungsweg, s: Schritt }],
     zu: je Eintrag im Fragenpool (daten.js) die Nummer des passenden Schritts (ab 0) oder eine Funktion Frage → Nummer,
     sonst: dasselbe für alle weiteren Einträge (freiwillig) } */
/* Aufgabe aus einer Liste ziehen (auch für die anderen Lernweg-Dateien dieser Stufe): [Frage, [richtig, falsch …], [ , Hinweis …], [Tipps], Lösung] */
const aus = (s, L) => () => { const a = pick(L); return { s:s, q:a[0], o:a[1], f:a[2], tipp:a[3], e:a[4] }; };

window.LERN_WEG = Object.assign(window.LERN_WEG || {}, {

"mathe.brueche": {
  schritte: [
    { t: "Was ist ein Bruch?",
      html: `<p>Ihr seid zu viert und teilt eine Pizza. Jedes Stück ist gleich groß. Du bekommst eines von vier Stücken: Das ist <b>ein Viertel</b>, geschrieben {1/4}.</p>
<p>Ein Bruch besteht aus zwei Zahlen:</p>
<ul><li>Unten steht der <b>Nenner</b>. Er nennt, in <b>wie viele gleiche Teile</b> das Ganze geteilt ist.</li><li>Oben steht der <b>Zähler</b>. Er zählt, <b>wie viele Teile</b> du nimmst.</li></ul>`,
      wid: "pizza",
      merk: "Der <b>Nenner</b> (unten) sagt, in wie viele gleiche Teile geteilt wird. Der <b>Zähler</b> (oben) sagt, wie viele Teile gemeint sind.",
      kurz: "{3/4} heißt: Teile das Ganze in 4 gleiche Teile und nimm 3 davon.",
      frage: { q: "Eine Torte ist in 8 gleich große Stücke geschnitten. 3 Stücke sind schon weg. Welcher Teil der Torte ist noch da?",
        o: ["5/8", "3/8", "5/3", "8/5"],
        f: [, "3/8 ist der Teil, der schon weg ist. Gefragt ist, was noch da ist.", "Unten muss stehen, in wie viele Stücke die ganze Torte geteilt ist.", "Zähler und Nenner sind vertauscht. Alle Stücke zusammen stehen unten."],
        e: "8 − 3 = 5 Stücke sind noch da. Die Torte hat 8 Stücke, also 5/8." } },

    { t: "Der Bruchteil von einer Menge",
      html: `<p>In einer Schachtel sind 30 Kekse. Du darfst {2/5} davon in die Schule mitnehmen. Wie viele sind das?</p>
<p>Der Nenner sagt dir, was zuerst kommt: Teile die Kekse in <b>5 gleiche Gruppen</b>. Dann nimmst du <b>2 Gruppen</b>.</p>
<div class="fig" data-g="bruch-menge" data-a='{"g":5,"z":2,"m":6}'>30 Kekse in 5 Gruppen zu je 6. Zwei Gruppen gehören dir.</div>`,
      vor: { q: "Wie viel sind 2/5 von 30?",
        z: ["Durch den Nenner teilen: 30 : 5 = <b>6</b>. So groß ist {1/5}.", "Mit dem Zähler multiplizieren: 6 · 2 = <b>12</b>. Das sind {2/5}.", "Antwort: Du darfst <b>12 Kekse</b> mitnehmen.", "Kontrolle: 12 ist weniger als die Hälfte von 30. Das passt, denn {2/5} ist weniger als {1/2}."] },
      merk: "Zuerst <b>durch den Nenner</b> dividieren, dann <b>mal dem Zähler</b>.",
      kurz: "{2/5} von 30: Teile 30 in 5 gleiche Gruppen (30 : 5 = 6) und nimm 2 davon (6 · 2 = 12).",
      frage: { q: "Von 20 Kindern kommen 3/4 zu Fuß in die Schule. Wie viele sind das?",
        o: ["15 Kinder", "5 Kinder", "12 Kinder", "60 Kinder"],
        f: [, "5 Kinder sind erst 1/4. Du brauchst 3 solche Gruppen.", "Rechne Schritt für Schritt: Wie viel ist 20 : 4? Und das mal 3?", "Das ist mehr als alle Kinder zusammen. Hast du das Dividieren durch 4 vergessen?"],
        e: "20 : 4 = 5 und 5 · 3 = 15." } },

    { t: "Gleich groß, anders geschrieben",
      html: `<p>Eine halbe Pizza ist gleich viel, egal ob sie in einem großen Stück oder in zwei kleineren Stücken daliegt. Darum gilt {1/2} = {2/4}.</p>
<ul><li><b>Erweitern:</b> Zähler und Nenner mit derselben Zahl <b>multiplizieren</b>. Die Teile werden kleiner, es werden mehr.</li><li><b>Kürzen:</b> Zähler und Nenner durch dieselbe Zahl <b>dividieren</b>. Die Teile werden größer, es werden weniger.</li></ul>`,
      wid: "erweitern",
      vor: { q: "Kürze 12/16 so weit wie möglich.",
        z: ["Suche eine Zahl, durch die man 12 <b>und</b> 16 dividieren kann, zum Beispiel <b>2</b>: {12/16} = {6/8}.", "Geht es noch einmal? 6 und 8 sind wieder beide durch 2 teilbar: {6/8} = {3/4}.", "3 und 4 haben außer 1 keinen gemeinsamen Teiler. Fertig: <b>{3/4}</b>.", "Abkürzung: Wer gleich sieht, dass beide Zahlen durch 4 teilbar sind, ist in einem Schritt fertig."] },
      merk: "Oben und unten immer <b>dieselbe Zahl</b> verwenden. Dann bleibt der Wert des Bruchs gleich.",
      kurz: "Kürzen heißt: Zähler und Nenner durch dieselbe Zahl dividieren, bis es nicht mehr geht. {12/16} = {6/8} = {3/4}.",
      frage: { q: "Welcher Bruch ist gleich groß wie 2/3?",
        o: ["8/12", "4/3", "3/4", "2/6"],
        f: [, "Hier wurde nur der Zähler verdoppelt. Der Nenner muss auch mal 2 genommen werden.", "Hier wurde oben und unten 1 addiert. Beim Erweitern wird multipliziert.", "Hier wurde nur der Nenner verdoppelt. Der Zähler muss auch mal 2 genommen werden."],
        e: "Zähler und Nenner mal 4: 2 · 4 = 8 und 3 · 4 = 12." } },

    { t: "Vom Bruch zur Dezimalzahl",
      html: `<p>Ein Euro hat 100 Cent. Ein Viertel davon sind 25 Cent, also 0,25 €. Du siehst: {1/4} und 0,25 sind <b>dieselbe Zahl</b>.</p>
<p>Nach dem Komma stehen zuerst die <b>Zehntel</b>, dann die <b>Hundertstel</b>. Bring den Bruch also auf den Nenner 10 oder 100, dann kannst du ihn als Dezimalzahl ablesen.</p>
<table><tr><th>Bruch</th><th>erweitert</th><th>Dezimalzahl</th></tr><tr><td>{1/2}</td><td>{5/10}</td><td>0,5</td></tr><tr><td>{1/5}</td><td>{2/10}</td><td>0,2</td></tr><tr><td>{1/4}</td><td>{25/100}</td><td>0,25</td></tr><tr><td>{3/4}</td><td>{75/100}</td><td>0,75</td></tr></table>`,
      vor: { q: "Schreib 2/5 als Dezimalzahl.",
        z: ["5 passt in 10, denn 5 · <b>2</b> = 10.", "Oben und unten mal 2: {2/5} = {4/10}.", "4 Zehntel schreibt man als <b>0,4</b>."] },
      merk: "Auf <b>Zehntel oder Hundertstel</b> erweitern, dann ablesen: {4/10} = 0,4 und {25/100} = 0,25.",
      kurz: "Erweitere auf den Nenner 10 oder 100: {2/5} = {4/10} = 0,4 und {1/4} = {25/100} = 0,25.",
      frage: { q: "Welche Dezimalzahl ist gleich 7/100?",
        o: ["0,07", "0,7", "7,100", "0,007"],
        f: [, "0,7 sind 7 Zehntel. Hundertstel stehen an der zweiten Stelle nach dem Komma.", "Der Bruchstrich ist kein Komma. Überleg: Sind 7 Hundertstel mehr oder weniger als 1 Ganzes?", "Das sind 7 Tausendstel. Hundertstel stehen an der zweiten Stelle nach dem Komma."],
        e: "Hundertstel stehen an der zweiten Stelle nach dem Komma. Darum kommt bei den Zehnteln eine 0: 0,07." } },

    { t: "Prozent heißt „von hundert“",
      html: `<p>„50 % Rabatt“ im Geschäft, „80 % geladen“ am Handy: Prozent begegnen dir jeden Tag. Das Zeichen % bedeutet einfach <b>Hundertstel</b>. 1 % ist {1/100}.</p>
<p>Das ganze Feld unten hat 100 Kästchen. Tippe auf einen Bruch und vergleiche die drei Schreibweisen.</p>`,
      wid: "hundert",
      vor: { q: "Wie viel Prozent sind 3/4?",
        z: ["Auf Hundertstel erweitern: 4 · <b>25</b> = 100.", "Oben auch mal 25: 3 · 25 = 75, also {3/4} = {75/100}.", "75 Hundertstel sind <b>75 %</b>."] },
      merk: "<b>1 % = {1/100}</b>. Merke dir: {1/2} = 50 %, {1/4} = 25 %, {1/5} = 20 %, {1/10} = 10 %.",
      kurz: "Prozent sind Hundertstel. Erweitere den Bruch auf den Nenner 100 und lies den Zähler ab: {1/4} = {25/100} = 25 %.",
      frage: { q: "Dein Handy ist zu 1/5 geladen. Wie viel Prozent zeigt es an?",
        o: ["20 %", "5 %", "15 %", "50 %"],
        f: [, "Der Nenner ist nicht die Prozentzahl. Erweitere 1/5 auf Hundertstel.", "Wie oft passt die 5 in 100? Diese Zahl brauchst du.", "50 % wäre die Hälfte. 1/5 ist weniger."],
        e: "100 : 5 = 20, also 1/5 = 20/100 = 20 %." } }
  ],

  ueben: [
    () => { const n=pick([5,6,8,10]), z=ri(1,n-1); return { s:0, q:"Eine Tafel Schokolade hat "+n+" gleich große Rippen. "+(z===1?"Eine Rippe wird":z+" Rippen werden")+" gegessen. Welcher Teil der Tafel ist das?",
      o:uniq([z+"/"+n, n+"/"+z, z+"/"+(n+z), (n-z)+"/"+n]), tipp:["Wie viele Rippen hat die ganze Tafel? Diese Zahl kommt nach unten.", "Nach oben kommt, wie viele gegessen werden."], f:[,"Schau genau: Alle Rippen zusammen stehen unten, die gegessenen oben.","Schau genau: Alle Rippen zusammen stehen unten, die gegessenen oben.","Schau genau: Alle Rippen zusammen stehen unten, die gegessenen oben."], e:z+" von "+n+" gleichen Teilen, also "+z+"/"+n+"." }; },
    () => { const n=pick([3,4,5,6]), m=ri(3,9), g=n*m; return { s:1, q:"In einem Bus sitzen "+g+" Personen. 1/"+n+" davon steigt aus. Wie viele Personen steigen aus?", n:m, tipp:["1/"+n+" heißt: in "+n+" gleiche Gruppen teilen.", "Rechne "+g+" : "+n+"."], e:g+" : "+n+" = "+m+"." }; },
    () => { const t=pick([[3,4],[2,3],[3,5],[4,5],[5,6]]), m=ri(4,9), g=t[1]*m; return { s:1, q:"Ein Buch hat "+g+" Seiten. Du hast "+t[0]+"/"+t[1]+" davon gelesen. Wie viele Seiten sind das?", n:m*t[0], tipp:["Rechne zuerst aus, wie viele Seiten 1/"+t[1]+" sind.", g+" : "+t[1]+" = "+m+". Jetzt mal "+t[0]+"."], e:g+" : "+t[1]+" = "+m+" und "+m+" · "+t[0]+" = "+(m*t[0])+"." }; },
    () => { const t=pick([[1,2],[2,3],[3,4],[2,5]]), f=ri(3,6); return { s:2, q:"Welche Zahl fehlt? "+t[0]+"/"+t[1]+" = ?/"+(t[1]*f), n:t[0]*f, tipp:["Womit wurde der Nenner "+t[1]+" multipliziert, damit "+(t[1]*f)+" herauskommt?", "Mal "+f+". Mach oben dasselbe."], e:t[1]+" · "+f+" = "+(t[1]*f)+", also auch oben mal "+f+": "+t[0]+" · "+f+" = "+(t[0]*f)+"." }; },
    () => { const t=pick([["6/9","2/3","3/6","1/3","6 und 9 sind beide durch 3 teilbar.",3],["10/15","2/3","5/10","1/3","10 und 15 sind beide durch 5 teilbar.",5],["8/20","2/5","4/8","1/5","8 und 20 sind beide durch 4 teilbar.",4],["18/24","3/4","9/15","2/3","18 und 24 sind beide durch 6 teilbar.",6]]); return { s:2, q:"Kürze so weit wie möglich: "+t[0], o:[t[1],t[2],t[3]], tipp:["Suche eine Zahl, durch die du oben und unten dividieren kannst.", t[4]], e:"Zähler und Nenner durch "+t[5]+": "+t[0]+" = "+t[1]+"." }; },
    () => { const t=pick([["3/5","0,6","3/5 = 6/10"],["4/5","0,8","4/5 = 8/10"],["7/10","0,7","7 Zehntel"],["1/20","0,05","1/20 = 5/100"],["9/100","0,09","9 Hundertstel"]]); return { s:3, q:"Schreib "+t[0]+" als Dezimalzahl.", n:t[1], dec:true, tipp:["Bring den Bruch auf den Nenner 10 oder 100, falls er ihn noch nicht hat.", t[2]+". Zehntel stehen an der ersten Stelle nach dem Komma, Hundertstel an der zweiten."], e:t[2]+" = "+t[1]+"." }; },
    () => { const t=pick([["2/5",40,"100 : 5 = 20"],["3/10",30,"100 : 10 = 10"],["3/5",60,"100 : 5 = 20"],["3/4",75,"100 : 4 = 25"]]); const z=Number(t[0][0]); return { s:4, q:t[0]+" der Klasse haben ein Haustier. Wie viel Prozent sind das?", n:t[1], u:"%", tipp:["Prozent sind Hundertstel. Womit musst du erweitern, damit unten 100 steht?", t[2]+". Mit dieser Zahl musst du auch den Zähler multiplizieren."], e:t[2]+", dann mal "+z+": "+t[1]+" %." }; },
    () => { const p=pick([40,60,80,120]); return { s:4, q:"Eine Jacke kostet "+p+" €. Im Ausverkauf gibt es 25 % Rabatt. Wie viel kostet die Jacke jetzt?", n:p-p/4, u:"€", tipp:["25 % ist dasselbe wie 1/4. Wie viel ist 1/4 von "+p+"?", p+" : 4 = "+(p/4)+". So viel sparst du. Zieh das vom Preis ab."], e:"Rabatt: "+p+" : 4 = "+(p/4)+" €. Neuer Preis: "+p+" − "+(p/4)+" = "+(p-p/4)+" €." }; }
  ],

  zu: [1, 3, 2, 4]
},

"mathe.zahlen": {
  schritte: [
    { t: "Jede Ziffer hat ihren Platz",
      html: `<p>In der Zahl 555 kommt dreimal die Ziffer 5 vor. Trotzdem ist jede etwas anderes wert: 500, 50 und 5. Wie viel eine Ziffer zählt, hängt davon ab, <b>wo sie steht</b>.</p>
<p>Von rechts nach links wird jede Stelle <b>zehnmal so groß</b>: Einer (E), Zehner (Z), Hunderter (H), Tausender (T), Zehntausender (ZT), Hunderttausender (HT), Millionen (M).</p>
<p>Tippe auf eine Ziffer der Zahl 3 457 206.</p>`,
      wid: "stellen",
      merk: "Jede Stelle ist <b>10-mal so viel wert</b> wie die Stelle rechts daneben. Eine <b>0</b> hält einen leeren Platz frei.",
      kurz: "Zähle die Stellen von rechts: Einer, Zehner, Hunderter, Tausender, Zehntausender, Hunderttausender, Millionen.",
      frage: { q: "Wie viel ist die 7 in der Zahl 1 274 380 wert?",
        o: ["70 000", "7 000", "700 000", "7"],
        f: [, "Zähle noch einmal von rechts: 0 Einer, 8 Zehner, 3 Hunderter, 4 Tausender, und dann?", "An der Stelle der Hunderttausender steht die 2.", "7 ist nur die Ziffer. Gefragt ist, wie viel sie an ihrem Platz zählt."],
        e: "Die 7 steht bei den Zehntausendern: 7 · 10 000 = 70 000." } },

    { t: "Große Zahlen lesen und schreiben",
      html: `<p>Österreich hat rund 9 000 000 Einwohner. So viele Nullen kann niemand auf einen Blick zählen. Darum schreibt man große Zahlen in <b>Dreiergruppen von rechts</b>.</p>
<table><tr><th>Millionen</th><th>Tausender</th><th>Rest</th></tr><tr><td>3</td><td>407</td><td>205</td></tr></table>
<p>Jetzt liest du Gruppe für Gruppe: <b>drei Millionen vierhundertsieben</b>tausend<b>zweihundertfünf</b>.</p>`,
      vor: { q: "Schreib mit Ziffern: vier Millionen dreißigtausendsieben",
        z: ["Vor „Millionen“ steht vier: <b>4</b>", "Vor „tausend“ steht dreißig. Die Gruppe braucht drei Ziffern: <b>030</b>", "Der Rest ist sieben, auch mit drei Ziffern: <b>007</b>", "Zusammen: <b>4 030 007</b>"] },
      merk: "Nach der ersten Gruppe hat <b>jede Gruppe genau 3 Ziffern</b>. Fehlt etwas, kommt eine 0 hin. Eine Million hat 6 Nullen, eine Milliarde hat 9.",
      kurz: "Schreib in Dreiergruppen: Millionen, Tausender, Rest. Leere Plätze füllst du mit 0. 1 Million = 1 000 000, 1 Milliarde = 1 000 000 000.",
      frage: { q: "Wie schreibt man zwei Millionen fünfzehntausend?",
        o: ["2 015 000", "2 150 000", "2 000 015", "215 000"],
        f: [, "Das sind zwei Millionen hundertfünfzigtausend. Schreib die Tausendergruppe mit drei Ziffern.", "Hier steht die 15 bei den Einern. Es sind aber fünfzehn Tausender.", "Hier fehlt eine Gruppe. Nach den Millionen kommen noch sechs Ziffern."],
        e: "2 Millionen, dann 015 Tausender, dann 000: 2 015 000." } },

    { t: "Vergleichen und am Zahlenstrahl finden",
      html: `<p>Welche Stadt hat mehr Einwohner: eine mit 98 700 oder eine mit 212 500? Schau zuerst, <b>welche Zahl mehr Stellen hat</b>. Sie ist größer.</p>
<p>Bei gleich vielen Stellen vergleichst du <b>von links</b> Ziffer für Ziffer. Die erste Stelle, die verschieden ist, entscheidet: 4<b>7</b>2 000 &gt; 4<b>6</b>9 999.</p>
<p>Am Zahlenstrahl liegt die größere Zahl weiter <b>rechts</b>. Vor dem Ablesen musst du wissen, wie viel <b>ein Teilstrich</b> bedeutet.</p>`,
      vor: { q: "Zwischen 2 000 und 3 000 sind 10 gleich große Abstände. Welche Zahl steht beim 4. Teilstrich nach 2 000?",
        z: ["Der ganze Abstand: 3 000 − 2 000 = <b>1 000</b>.", "Ein Teilstrich: 1 000 : 10 = <b>100</b>.", "4 Teilstriche weiter: 2 000 + 4 · 100 = <b>2 400</b>."] },
      merk: "Mehr Stellen heißt größer. Bei gleich vielen Stellen <b>von links</b> vergleichen.",
      kurz: "Schau, wie viel ein Teilstrich wert ist. Dann zählst du vom Anfang aus weiter: Anfang + Anzahl der Teilstriche · Wert.",
      frage: { q: "Welche Zahl ist am größten?",
        o: ["1 100 001", "1 010 100", "1 001 010", "999 999"],
        f: [, "Vergleiche von links: Bei einer anderen Zahl steht schon bei den Hunderttausendern eine 1.", "Vergleiche von links: Bei den Hunderttausendern steht hier eine 0.", "Viele Neuner, aber nur 6 Stellen. Die anderen haben 7."],
        e: "Alle anderen siebenstelligen Zahlen haben bei den Hunderttausendern eine 0, diese hat eine 1." } },

    { t: "Runden: Zu welcher Zahl ist es näher?",
      html: `<p>„Im Stadion waren 47 813 Leute.“ Meistens reicht: „fast 48 000“. Beim Runden suchst du die <b>nächste runde Zahl</b>.</p>
<p>Wähle eine Zahl und schau, wo sie zwischen den runden Zahlen liegt.</p>`,
      wid: "runden",
      vor: { q: "Runde 3 748 512 auf Tausender.",
        z: ["Such die Tausenderstelle: 3 74<b>8</b> 512.", "Schau die Ziffer <b>rechts daneben</b> an: Es ist die <b>5</b>.", "Bei 5, 6, 7, 8 und 9 wird aufgerundet: Aus 8 Tausendern werden 9.", "Rechts davon kommen lauter Nullen: <b>3 749 000</b>."] },
      merk: "Schau auf die Ziffer <b>rechts</b> von der Rundungsstelle: <b>0 bis 4 abrunden, 5 bis 9 aufrunden</b>.",
      kurz: "Such die Stelle, auf die gerundet wird. Die Ziffer rechts daneben entscheidet: 0–4 abrunden, 5–9 aufrunden. Danach kommen Nullen.",
      frage: { q: "Runde 26 471 auf Hunderter.",
        o: ["26 500", "26 400", "26 470", "26 000"],
        f: [, "Rechts neben den Hundertern steht eine 7. Wird da auf- oder abgerundet?", "Hier wurde auf Zehner gerundet.", "Hier wurde auf Tausender gerundet."],
        e: "Rechts neben der 4 (Hunderter) steht die 7, also aufrunden: 26 500." } },

    { t: "Römische Zahlen",
      html: `<p>Auf alten Häusern und Uhren findest du Zahlen aus Buchstaben. Die Römer hatten nur sieben Zeichen:</p>
<table><tr><th>I</th><th>V</th><th>X</th><th>L</th><th>C</th><th>D</th><th>M</th></tr><tr><td>1</td><td>5</td><td>10</td><td>50</td><td>100</td><td>500</td><td>1 000</td></tr></table>
<ul><li>Steht das <b>kleinere Zeichen rechts</b>, wird es dazugezählt: VI = 5 + 1 = 6.</li><li>Steht das <b>kleinere Zeichen links</b>, wird es abgezogen: IV = 5 − 1 = 4.</li></ul>`,
      vor: { q: "Welche Jahreszahl ist MCMXC?",
        z: ["<b>M</b> = 1 000", "<b>CM</b>: C steht vor M, also 1 000 − 100 = 900", "<b>XC</b>: X steht vor C, also 100 − 10 = 90", "Zusammen: 1 000 + 900 + 90 = <b>1990</b>"] },
      merk: "Kleiner <b>rechts</b>: dazuzählen. Kleiner <b>links</b>: abziehen. Höchstens drei gleiche Zeichen nebeneinander.",
      kurz: "Geh von links nach rechts. Steht ein kleineres Zeichen vor einem größeren, wird es abgezogen (IX = 9), sonst wird dazugezählt (XI = 11).",
      frage: { q: "Welche Zahl ist XLII?",
        o: ["42", "62", "38", "12"],
        f: [, "X steht vor L, also wird es abgezogen und nicht dazugezählt.", "Die beiden I stehen ganz rechts. Zählt man sie dazu oder zieht man sie ab?", "L ist 50. Schau in der Tabelle nach."],
        e: "XL = 50 − 10 = 40, dazu II = 2, also 42." } }
  ],
  ueben: [
    () => { const d=pick([3,4,6,7,8,9]), k=ri(3,6), z=[1,2,5,0,1,2,5]; z[6-k]=d; const n=Number(z.join("")); return { s:0, q:"Wie viel ist die Ziffer "+d+" in der Zahl "+fmt(n)+" wert?", n:d*Math.pow(10,k), tipp:["Zähle die Stellen von rechts: E, Z, H, T, ZT, HT, M.", "Schreib die "+d+" hin und danach für jede Stelle rechts davon eine 0."], e:"Rechts von der "+d+" stehen "+k+" Ziffern, also "+fmt(d*Math.pow(10,k))+"." }; },
    () => { const t=pick([["drei Millionen zwanzigtausendfünf",3020005,"3 | 020 | 005"],["sieben Millionen vierhunderttausend",7400000,"7 | 400 | 000"],["eine Million sechstausendachtzig",1006080,"1 | 006 | 080"],["fünfzig Millionen neuntausend",50009000,"50 | 009 | 000"]]); return { s:1, q:"Schreib mit Ziffern: "+t[0], n:t[1], tipp:["Mach drei Gruppen: Millionen, Tausender, Rest.", "Die Tausendergruppe und der Rest haben je drei Ziffern. Füll mit 0 auf."], e:t[2].replace(/ \| /g," ")+" – jede Gruppe nach den Millionen hat drei Ziffern." }; },
    () => { const a=ri(2,8)*1000, k=ri(2,9); return { s:2, q:"Ein Zahlenstrahl geht von "+fmt(a)+" bis "+fmt(a+500)+" und hat 10 gleich große Abstände. Welche Zahl steht beim "+k+". Teilstrich nach "+fmt(a)+"?", n:a+k*50, tipp:["Wie groß ist ein Abstand? Teile 500 durch 10.", "Ein Abstand ist 50. Rechne "+fmt(a)+" + "+k+" · 50."], e:"500 : 10 = 50 und "+fmt(a)+" + "+k+" · 50 = "+fmt(a+k*50)+"." }; },
    () => { const n=ri(12,89)*1000+pick([238,461,518,749,872,150]), h=Math.floor(n/100)%10, r=Math.round(n/1000)*1000; return { s:3, q:"In ein Stadion kommen "+fmt(n)+" Menschen. Runde auf Tausender.", n:r, tipp:["Welche Ziffer steht rechts neben den Tausendern?", "Es ist die "+h+". Also wird "+(h>4?"aufgerundet":"abgerundet")+"."], e:"Die Hunderterziffer ist "+h+", also "+(h>4?"aufrunden":"abrunden")+": "+fmt(r)+"." }; },
    { s:3, q:"Eine Zahl wurde auf Zehner gerundet. Das Ergebnis ist 350. Welche Zahl kann es gewesen sein?", o:["354","344","356","340"], f:[,"344 wird zu 340, denn 4 heißt abrunden.","356 wird zu 360, denn 6 heißt aufrunden.","340 ist schon eine runde Zahl und bleibt 340."], tipp:["Runde jede Zahl selbst auf Zehner.","Gesucht ist eine Zahl von 345 bis 354."], e:"Alle Zahlen von 345 bis 354 werden zu 350." },
    () => { const t=pick([["XXIX",29,"XX = 20, IX = 9"],["XLIV",44,"XL = 40, IV = 4"],["LXIII",63,"LX = 60, III = 3"],["CXV",115,"C = 100, XV = 15"],["MMXXVI",2026,"MM = 2 000, XX = 20, VI = 6"]]); return { s:4, q:"Auf einem Stein steht "+t[0]+". Welche Zahl ist das?", n:t[1], tipp:["Such zuerst Stellen, wo ein kleineres Zeichen vor einem größeren steht.", t[2]+"."], e:t[2]+", zusammen "+t[1]+"." }; },
    { s:4, q:"Wie schreibt man 19 mit römischen Zahlen?", o:["XIX","IXX","XVIIII","XXI"], f:[,"Schreib zuerst die 10, dann die 9.","Mehr als drei gleiche Zeichen nebeneinander sind nicht erlaubt.","XXI ist 21. Das I steht rechts und wird dazugezählt."], tipp:["19 = 10 + 9","9 schreibt man IX."], e:"X = 10 und IX = 9, zusammen XIX." }
  ],
  zu: [0, 3, 1, 4, 2]
},

"mathe.rechnen": {
  schritte: [
    { t: "Die vier Rechenarten und ihre Namen",
      html: `<p>„Berechne die Summe“ oder „Bilde das Produkt“: In Schularbeiten stehen oft diese Fachwörter. Wer sie kennt, weiß sofort, was zu rechnen ist.</p>
<table><tr><th>Rechnung</th><th>Das Ergebnis heißt</th></tr><tr><td>7 <b>+</b> 5 = 12</td><td><b>Summe</b></td></tr><tr><td>7 <b>−</b> 5 = 2</td><td><b>Differenz</b> (der Unterschied)</td></tr><tr><td>7 <b>·</b> 5 = 35</td><td><b>Produkt</b></td></tr><tr><td>35 <b>:</b> 5 = 7</td><td><b>Quotient</b></td></tr></table>`,
      vor: { q: "Berechne das Produkt aus 6 und der Summe von 3 und 4.",
        z: ["„Summe von 3 und 4“: <b>(3 + 4)</b>. Die Klammer zeigt, dass sie zusammengehören.", "„Produkt aus 6 und …“: <b>6 · (3 + 4)</b>", "6 · 7 = <b>42</b>"] },
      merk: "<b>Summe</b> +, <b>Differenz</b> −, <b>Produkt</b> ·, <b>Quotient</b> :",
      kurz: "Summe gehört zu plus, Differenz zu minus, Produkt zu mal, Quotient zu geteilt.",
      frage: { q: "Wie groß ist die Differenz von 20 und 5?",
        o: ["15", "25", "100", "4"],
        f: [, "25 ist die Summe. Differenz heißt Unterschied.", "100 ist das Produkt. Differenz heißt Unterschied.", "4 ist der Quotient. Differenz heißt Unterschied."],
        e: "Differenz heißt minus rechnen: 20 − 5 = 15." } },

    { t: "Was kommt zuerst?",
      html: `<p>Du kaufst eine Zeitschrift um 4 € und drei Säfte zu je 2 €. Das sind 4 + 3 · 2 €. Wer von links nach rechts rechnet, bekommt 14 €. Aber du zahlst natürlich 4 € + 6 € = <b>10 €</b>.</p>
<p>Darum gibt es eine feste Reihenfolge:</p>
<ol><li><b>Klammern</b></li><li><b>Punktrechnung</b> (· und :)</li><li><b>Strichrechnung</b> (+ und −)</li></ol>
<p>Bei gleichem Rang rechnest du von links nach rechts.</p>`,
      vor: { q: "4 + 3 · (8 − 2)",
        z: ["Klammer zuerst: 8 − 2 = <b>6</b>. Es bleibt 4 + 3 · 6.", "Punkt vor Strich: 3 · 6 = <b>18</b>. Es bleibt 4 + 18.", "Jetzt plus: 4 + 18 = <b>22</b>"] },
      merk: "<b>Klammer vor Punkt vor Strich.</b> Schreib nach jedem Schritt auf, was noch übrig ist.",
      kurz: "Zuerst Klammern, dann · und :, zuletzt + und −. Beispiel: 4 + 3 · 6 = 4 + 18 = 22.",
      frage: { q: "48 − 6 · 7 = ?",
        o: ["6", "294", "42", "35"],
        f: [, "Hier wurde zuerst 48 − 6 gerechnet. Das ginge nur mit einer Klammer.", "42 ist erst 6 · 7. Was passiert noch damit?", "Rechne 6 · 7 genau aus und zieh das Ergebnis von 48 ab."],
        e: "Punkt vor Strich: 6 · 7 = 42 und 48 − 42 = 6." } },

    { t: "Schriftlich rechnen und überschlagen",
      html: `<p>Bei großen Zahlen zerlegst du die Rechnung in kleine. Mach vorher einen <b>Überschlag</b>: Rechne mit runden Zahlen. So merkst du sofort, wenn eine Ziffer oder eine Null fehlt.</p>
<p>476 · 38 ist ungefähr 500 · 40 = 20 000. Das Ergebnis muss also in dieser Gegend liegen.</p>`,
      vor: { q: "476 · 38",
        z: ["Zerlege 38 in <b>30 + 8</b>.", "476 · 30 = <b>14 280</b>", "476 · 8 = <b>3 808</b>", "Zusammenzählen: 14 280 + 3 808 = <b>18 088</b>", "Überschlag war 20 000. Das passt."] },
      merk: "Zuerst <b>überschlagen</b>, dann rechnen, dann vergleichen. Beim Dividieren hilft die <b>Probe</b>: Ergebnis mal Teiler.",
      kurz: "Mal: in Zehner und Einer zerlegen und zusammenzählen. Dividieren: mit der Umkehrung prüfen (Ergebnis · Teiler).",
      frage: { q: "Welches Ergebnis passt zu 612 · 29? Überschlage nur!",
        o: ["17 748", "1 774", "177 480", "6 409"],
        f: [, "Überschlag: 600 · 30. Wie viele Nullen hat das?", "Überschlag: 600 · 30 = 18 000. Das hier ist zehnmal so viel.", "Überschlag: 600 · 30 = 18 000. Das hier ist viel zu klein."],
        e: "600 · 30 = 18 000. Nur 17 748 liegt in der Nähe." } },

    { t: "Potenzen: kurz geschrieben",
      html: `<p>Ein Gerücht: Du erzählst es 3 Freunden. Jeder erzählt es wieder 3 anderen, und die wieder 3 anderen. In der dritten Runde hören es 3 · 3 · 3 = 27 Leute.</p>
<p>Dafür gibt es eine Kurzschreibweise: <b>3³</b>. Man sagt „drei hoch drei“.</p>
<ul><li>Die große Zahl heißt <b>Basis</b>. Sie wird multipliziert.</li><li>Die kleine Zahl oben heißt <b>Hochzahl</b> (Exponent). Sie sagt, <b>wie oft</b> die Basis dasteht.</li></ul>`,
      vor: { q: "Berechne 2⁵.",
        z: ["2⁵ = 2 · 2 · 2 · 2 · 2 (fünfmal die 2)", "2 · 2 = 4, mal 2 = 8, mal 2 = 16, mal 2 = <b>32</b>"] },
      merk: "5³ heißt <b>5 · 5 · 5</b>, nicht 5 · 3. Bei 10 hoch zählt man die Nullen: 10⁴ = 10 000.",
      kurz: "Die Hochzahl sagt, wie oft die Basis mit sich selbst multipliziert wird: 5³ = 5 · 5 · 5 = 125.",
      frage: { q: "Wie viel ist 4³?",
        o: ["64", "12", "81", "43"],
        f: [, "12 ist 4 · 3. Die Hochzahl sagt aber, wie oft die 4 dasteht.", "81 ist 3 · 3 · 3 · 3. Basis und Hochzahl sind vertauscht.", "Die Zahlen werden nicht nebeneinandergeschrieben. Es ist eine Mal-Rechnung."],
        e: "4 · 4 · 4 = 16 · 4 = 64." } },

    { t: "Die unbekannte Zahl x",
      html: `<p>„Ich denke mir eine Zahl und zähle 3 dazu. Heraus kommt 8.“ Die unbekannte Zahl nennen wir <b>x</b>. Dann lautet das Rätsel: x + 3 = 8.</p>
<p>Eine Gleichung ist wie eine <b>Waage im Gleichgewicht</b>. Wenn du auf beiden Seiten dasselbe machst, bleibt sie im Gleichgewicht.</p>`,
      wid: "waage",
      vor: { q: "9 · x = 72",
        z: ["Bei x steht <b>mal 9</b>.", "Das Gegenteil von mal 9 ist <b>durch 9</b>: x = 72 : 9", "x = <b>8</b>", "Probe: 9 · 8 = 72. Stimmt!"] },
      merk: "Mach das <b>Gegenteil</b> von dem, was bei x steht: aus + wird −, aus · wird :. Dann die <b>Probe</b>.",
      kurz: "Rechne mit dem Gegenteil: x + 7 = 15, also x = 15 − 7 = 8. Setz dein x zur Probe wieder ein.",
      frage: { q: "x − 6 = 10. Wie groß ist x?",
        o: ["16", "4", "60", "10"],
        f: [, "Mach die Probe: 4 − 6 geht sich nicht auf 10 aus.", "Bei x steht minus, also brauchst du plus und nicht mal.", "Mach die Probe: 10 − 6 ist 4, nicht 10."],
        e: "Das Gegenteil von − 6 ist + 6: x = 10 + 6 = 16. Probe: 16 − 6 = 10." } }
  ],
  ueben: [
    () => { const a=ri(3,9), b=ri(2,8), c=ri(2,6); return { s:0, q:"Multipliziere die Summe von "+a+" und "+b+" mit "+c+".", n:(a+b)*c, tipp:["Summe heißt plus. Setz sie in eine Klammer.", "("+a+" + "+b+") · "+c], e:"("+a+" + "+b+") · "+c+" = "+(a+b)+" · "+c+" = "+((a+b)*c)+"." }; },
    () => { const a=ri(5,20), b=ri(3,9), c=ri(3,9); return { s:1, q:a+" + "+b+" · "+c+" = ?", n:a+b*c, tipp:["Was kommt zuerst: plus oder mal?", b+" · "+c+" = "+(b*c)+". Jetzt noch "+a+" dazu."], e:"Punkt vor Strich: "+b+" · "+c+" = "+(b*c)+", dann "+a+" + "+(b*c)+" = "+(a+b*c)+"." }; },
    () => { const c=ri(2,6), d=ri(2,8), b=ri(2,5), a=b*(c+d)+ri(3,15); return { s:1, q:a+" − "+b+" · ("+c+" + "+d+") = ?", n:a-b*(c+d), tipp:["Zuerst die Klammer: "+c+" + "+d+".", "Dann mal: "+b+" · "+(c+d)+". Erst zum Schluss minus."], e:c+" + "+d+" = "+(c+d)+", "+b+" · "+(c+d)+" = "+(b*(c+d))+", "+a+" − "+(b*(c+d))+" = "+(a-b*(c+d))+"." }; },
    () => { const s=ri(21,28), p=ri(12,38); return { s:2, q:"Ein Ausflug kostet "+p+" € pro Kind. "+s+" Kinder fahren mit. Wie viel kostet das zusammen?", n:s*p, u:"€", tipp:["Zerlege "+s+" in 20 und "+(s-20)+".", p+" · 20 = "+(p*20)+" und "+p+" · "+(s-20)+" = "+(p*(s-20))+"."], e:(p*20)+" + "+(p*(s-20))+" = "+(p*s)+" €." }; },
    () => { const d=pick([12,15,20,25]), q=ri(21,48); return { s:2, q:fmt(d*q)+" Flaschen werden in Kisten zu je "+d+" gepackt. Wie viele Kisten sind das?", n:q, tipp:["Gesucht ist "+fmt(d*q)+" : "+d+". Wie viel sind 10 Kisten? "+(d*10)+" Flaschen.", "20 Kisten sind "+(d*20)+" Flaschen. Wie viele Flaschen bleiben übrig?"], e:fmt(d*q)+" : "+d+" = "+q+". Probe: "+q+" · "+d+" = "+fmt(d*q)+"." }; },
    () => { const t=pick([["2⁴",16,"2 · 2 · 2 · 2"],["3³",27,"3 · 3 · 3"],["5³",125,"5 · 5 · 5"],["10⁵",100000,"10 · 10 · 10 · 10 · 10"],["2⁶",64,"2 · 2 · 2 · 2 · 2 · 2"]]); return { s:3, q:"Berechne "+t[0]+".", n:t[1], tipp:["Schreib die Potenz als lange Mal-Rechnung.", t[2]], e:t[2]+" = "+fmt(t[1])+"." }; },
    () => { const x=ri(6,30), a=ri(8,40); return { s:4, q:"Mira hat "+a+" € gespart. Zum Geburtstag bekommt sie etwas dazu, jetzt sind es "+(a+x)+" €. Löse: "+a+" + x = "+(a+x), n:x, u:"€", tipp:["Bei x steht plus "+a+". Was ist das Gegenteil?", "x = "+(a+x)+" − "+a], e:"x = "+(a+x)+" − "+a+" = "+x+". Probe: "+a+" + "+x+" = "+(a+x)+"." }; },
    () => { const x=ri(4,12), a=ri(3,9); return { s:4, q:"Löse: "+a+" · x = "+(a*x), n:x, tipp:["Das Gegenteil von mal ist geteilt.", "x = "+(a*x)+" : "+a], e:"x = "+(a*x)+" : "+a+" = "+x+". Probe: "+a+" · "+x+" = "+(a*x)+"." }; }
  ],
  zu: [1, 2, 0, 3, 4]
},

"mathe.teilbar": {
  schritte: [
    { t: "Teiler und Vielfache",
      html: `<p>12 Kinder sollen sich in gleich langen Reihen aufstellen. Das geht zum Beispiel in 3 Reihen zu je 4 Kindern. Niemand bleibt übrig. Darum sind 3 und 4 <b>Teiler</b> von 12.</p>
<p>Umgekehrt ist 12 ein <b>Vielfaches</b> von 4, denn 12 kommt in der Viererreihe vor: 4, 8, <b>12</b>, 16 …</p>
<p>Stell eine Zahl ein und probiere die möglichen Reihen aus.</p>`,
      wid: "punkte",
      vor: { q: "Finde alle Teiler von 18.",
        z: ["Fang bei 1 an und such Paare: <b>1 · 18</b>", "2 passt auch: <b>2 · 9</b>", "3 passt: <b>3 · 6</b>", "4 und 5 passen nicht. Bei 6 wärst du wieder beim Paar 3 · 6. Fertig!", "Teiler von 18: <b>1, 2, 3, 6, 9, 18</b>"] },
      merk: "<b>Teiler</b> gehen ohne Rest hinein. <b>Vielfache</b> stehen in der Malreihe. Teiler findest du am besten <b>in Paaren</b>.",
      kurz: "Such Teiler in Paaren: 18 = 1 · 18 = 2 · 9 = 3 · 6. Vielfache von 7 sind 7, 14, 21, 28 …",
      frage: { q: "Welche Zahl ist kein Teiler von 20?",
        o: ["6", "4", "1", "20"],
        f: [, "4 · 5 = 20, also ist 4 ein Teiler.", "1 ist ein Teiler von jeder Zahl.", "Jede Zahl ist ein Teiler von sich selbst: 20 : 20 = 1."],
        e: "20 : 6 geht nicht ohne Rest auf: 3 · 6 = 18, Rest 2." } },

    { t: "Ein Blick auf das Ende der Zahl",
      html: `<p>Ist 3 574 durch 2 teilbar? Dafür brauchst du nicht zu dividieren. Es reicht ein Blick auf die <b>letzte Ziffer</b>.</p>
<table><tr><th>durch</th><th>Die Zahl endet auf</th><th>Beispiel</th></tr><tr><td><b>2</b></td><td>0, 2, 4, 6 oder 8</td><td>3 57<b>4</b></td></tr><tr><td><b>5</b></td><td>0 oder 5</td><td>2 34<b>5</b></td></tr><tr><td><b>10</b></td><td>0</td><td>4 81<b>0</b></td></tr><tr><td><b>4</b></td><td>zwei Ziffern, die durch 4 teilbar sind</td><td>5 3<b>16</b></td></tr></table>
<p>Warum genügt das? Alle ganzen Zehner sind durch 2, 5 und 10 teilbar. Alle ganzen Hunderter sind durch 4 teilbar. Übrig bleibt nur das Ende.</p>`,
      vor: { q: "Ist 7 138 durch 4 teilbar?",
        z: ["Schau nur auf die letzten zwei Ziffern: <b>38</b>", "Ist 38 in der Viererreihe? 36, 40 … <b>nein</b>.", "Also ist 7 138 <b>nicht</b> durch 4 teilbar."] },
      merk: "Bei 2, 5 und 10 zählt die <b>letzte Ziffer</b>, bei 4 zählen die <b>letzten zwei</b>.",
      kurz: "Durch 2: letzte Ziffer gerade. Durch 5: letzte Ziffer 0 oder 5. Durch 10: letzte Ziffer 0. Durch 4: die letzten zwei Ziffern bilden eine Zahl aus der Viererreihe.",
      frage: { q: "Welche Zahl ist durch 4 teilbar?",
        o: ["1 524", "4 442", "2 414", "1 018"],
        f: [, "Es zählen die letzten zwei Ziffern: Ist 42 in der Viererreihe?", "Es zählen die letzten zwei Ziffern: Ist 14 in der Viererreihe?", "Es zählen die letzten zwei Ziffern: Ist 18 in der Viererreihe?"],
        e: "24 ist durch 4 teilbar (6 · 4), also auch 1 524." } },

    { t: "Der Trick mit der Ziffernsumme",
      html: `<p>Bei 3 und 9 hilft die letzte Ziffer nicht: 13 endet auf 3 und ist trotzdem nicht durch 3 teilbar. Hier zählst du <b>alle Ziffern zusammen</b>. Das Ergebnis heißt <b>Ziffernsumme</b>.</p>
<ul><li>Ist die Ziffernsumme durch <b>3</b> teilbar, dann auch die Zahl.</li><li>Ist die Ziffernsumme durch <b>9</b> teilbar, dann auch die Zahl.</li></ul>`,
      vor: { q: "Ist 471 durch 3 teilbar? Und durch 9?",
        z: ["Ziffernsumme: 4 + 7 + 1 = <b>12</b>", "12 ist durch 3 teilbar (4 · 3). Also ist <b>471 durch 3 teilbar</b>.", "12 ist nicht durch 9 teilbar. Also ist 471 <b>nicht durch 9</b> teilbar."] },
      merk: "Bei <b>3 und 9</b> zählt die <b>Ziffernsumme</b>, nicht die letzte Ziffer.",
      kurz: "Zähl alle Ziffern zusammen. Ist diese Ziffernsumme durch 3 (oder 9) teilbar, ist es auch die Zahl: 471 → 4 + 7 + 1 = 12 → durch 3 teilbar.",
      frage: { q: "Welche Zahl ist durch 9 teilbar?",
        o: ["729", "919", "399", "209"],
        f: [, "Die letzte Ziffer hilft hier nicht. Rechne 9 + 1 + 9.", "Rechne 3 + 9 + 9 = 21. Ist 21 in der Neunerreihe?", "Die letzte Ziffer hilft hier nicht. Rechne 2 + 0 + 9."],
        e: "7 + 2 + 9 = 18 und 18 ist durch 9 teilbar." } },

    { t: "Primzahlen",
      html: `<p>7 Kinder können sich nur in einer einzigen langen Reihe aufstellen (oder alle hintereinander). Andere gleich lange Reihen gehen nicht. Solche Zahlen heißen <b>Primzahlen</b>.</p>
<p>Eine Primzahl hat <b>genau zwei Teiler</b>: 1 und sich selbst.</p>
<p>Die ersten Primzahlen: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.</p>
<div class="tipp">Die <b>1</b> ist keine Primzahl, denn sie hat nur einen Teiler. Die <b>2</b> ist die einzige gerade Primzahl.</div>`,
      vor: { q: "Ist 51 eine Primzahl?",
        z: ["Durch 2? Die letzte Ziffer ist ungerade: nein.", "Durch 3? Ziffernsumme 5 + 1 = 6: <b>ja!</b>", "51 = 3 · 17. Also ist 51 <b>keine Primzahl</b>."] },
      merk: "Eine Primzahl hat <b>genau zwei Teiler</b>: 1 und sich selbst. Prüfe der Reihe nach 2, 3, 5, 7.",
      kurz: "Prüfe mit den Regeln, ob die Zahl durch 2, 3, 5 oder 7 teilbar ist. Wenn nichts passt, ist sie bis 100 eine Primzahl.",
      frage: { q: "Welche Zahl ist eine Primzahl?",
        o: ["23", "27", "21", "1"],
        f: [, "27 = 3 · 9. Prüfe die Ziffernsumme.", "21 = 3 · 7.", "Die 1 hat nur einen einzigen Teiler. Primzahlen haben genau zwei."],
        e: "23 ist durch keine Zahl außer 1 und 23 teilbar." } }
  ],
  ueben: [
    () => { const t=pick([[24,"1 · 24, 2 · 12, 3 · 8, 4 · 6",8],[16,"1 · 16, 2 · 8, 4 · 4 (die 4 zählt nur einmal)",5],[30,"1 · 30, 2 · 15, 3 · 10, 5 · 6",8],[28,"1 · 28, 2 · 14, 4 · 7",6]]); return { s:0, q:"Wie viele Teiler hat "+t[0]+"?", n:t[2], tipp:["Such die Teiler in Paaren und fang mit 1 · "+t[0]+" an.", "Diese Paare gibt es: "+t[1]+"."], e:t[1]+". Das sind "+t[2]+" verschiedene Teiler." }; },
    () => { const a=ri(6,9), k=ri(4,8), v=a*k; return { s:0, q:"Ein Bus fährt alle "+a+" Minuten. Der erste fährt um 8:00 Uhr. Nach wie vielen Minuten fährt der "+(k+1)+". Bus?", n:v, u:"min", tipp:["Der 2. Bus fährt nach "+a+" Minuten, der 3. nach "+(2*a)+" Minuten.", "Bis zum "+(k+1)+". Bus sind es "+k+" Abstände."], e:k+" · "+a+" = "+v+" Minuten." }; },
    () => { const n=ri(11,98)*100+pick([12,16,24,36,48,52,64,76,88]); return { s:1, q:"Welche Zahl ist durch 4 teilbar?", o:[fmt(n), fmt(n+1), fmt(n+2), fmt(n-1)], f:[,"Sie ist ungerade und nicht einmal durch 2 teilbar.","Sie ist gerade, aber die letzten zwei Ziffern sind nicht in der Viererreihe.","Sie ist ungerade und nicht einmal durch 2 teilbar."], tipp:["Es zählen nur die letzten zwei Ziffern.","Welche dieser Endungen steht in der Viererreihe?"], e:(n%100)+" ist durch 4 teilbar, also auch "+fmt(n)+"." }; },
    { s:1, q:"Eine Zahl ist durch 2 und durch 5 teilbar. Auf welche Ziffer endet sie?", n:0, tipp:["Durch 5 teilbare Zahlen enden auf 0 oder 5.","Welche von beiden ist gerade?"], e:"Nur Zahlen mit 0 am Ende sind durch 2 und durch 5 teilbar, also auch durch 10." },
    () => { const n=pick([[4,2],[5,1],[7,4],[8,3],[6,2],[1,5]]), s=n[0]+n[1], f=(9-s%9)%9; return { s:2, q:"Welche Ziffer passt in die Lücke, damit die Zahl durch 9 teilbar ist? "+n[0]+"_"+n[1], n:f, tipp:["Zähl die beiden bekannten Ziffern zusammen: "+n[0]+" + "+n[1]+" = "+s+".","Wie viel fehlt bis zur nächsten Zahl der Neunerreihe?"], e:n[0]+" + "+f+" + "+n[1]+" = "+(s+f)+", und das ist durch 9 teilbar." }; },
    () => { const t=pick([[132,"1 + 3 + 2 = 6"],[417,"4 + 1 + 7 = 12"],[258,"2 + 5 + 8 = 15"],[501,"5 + 0 + 1 = 6"]]); return { s:2, q:t[0]+" Sticker sollen auf 3 Kinder gleich aufgeteilt werden. Geht das ohne Rest?", o:["Ja","Nein"], f:[,"Rechne die Ziffernsumme aus und schau, ob sie durch 3 teilbar ist."], tipp:["Bei 3 hilft die Ziffernsumme.",t[1]], e:t[1]+", und das ist durch 3 teilbar. Jedes Kind bekommt "+(t[0]/3)+"." }; },
    { s:3, q:"Wie viele Primzahlen gibt es zwischen 20 und 40?", n:4, tipp:["Streiche alle geraden Zahlen und alle mit 5 am Ende. Übrig: 21, 23, 27, 29, 31, 33, 37, 39.","Streiche jetzt alle, die durch 3 teilbar sind: 21, 27, 33, 39."], e:"23, 29, 31 und 37, also 4 Primzahlen." }
  ],
  zu: [q => /durch (3|9) teilbar\?/.test(q.q) ? 2 : 1, 2, 0, 3, 0]
},

"mathe.dezimal": {
  schritte: [
    { t: "Was nach dem Komma steht",
      html: `<p>Ein Apfel kostet 0,50 €, ein anderer 0,45 €. Beim Geld ist klar, welcher teurer ist. Bei 0,5 und 0,45 tippen aber viele falsch, weil 45 größer ausschaut als 5.</p>
<p>Nach dem Komma kommen zuerst die <b>Zehntel</b>, dann die <b>Hundertstel</b>, dann die <b>Tausendstel</b>. 0,5 sind 5 Zehntel. 0,45 sind nur 4 Zehntel und 5 Hundertstel.</p>`,
      wid: "dezfeld",
      merk: "Vergleiche <b>Stelle für Stelle</b> von links. Nullen am Ende ändern nichts: <b>0,5 = 0,50</b>.",
      kurz: "Häng so viele Nullen an, bis beide Zahlen gleich viele Stellen haben, und vergleiche dann: 0,5 = 0,50 und 0,50 ist größer als 0,45.",
      frage: { q: "Welche Zahl ist am größten?",
        o: ["0,7", "0,65", "0,098", "0,609"],
        f: [, "65 schaut größer aus als 7. Schreib 0,7 als 0,70 und vergleiche noch einmal.", "Viele Stellen heißen nicht große Zahl. Hier stehen 0 Zehntel.", "Hier stehen 6 Zehntel. Gibt es eine Zahl mit mehr Zehnteln?"],
        e: "0,7 hat 7 Zehntel, alle anderen haben höchstens 6." } },

    { t: "Dezimalzahlen runden",
      html: `<p>Der Taschenrechner zeigt 4,768 €. So einen Preis gibt es nicht. Du rundest auf Cent, also auf <b>Hundertstel</b>.</p>
<p>Das geht genauso wie bei ganzen Zahlen: Die Ziffer <b>rechts</b> von der Rundungsstelle entscheidet. Die Ziffern dahinter lässt du weg.</p>`,
      vor: { q: "Runde 4,768 auf Hundertstel und auf Zehntel.",
        z: ["Hundertstel: 4,7<b>6</b>8. Rechts daneben steht 8, also aufrunden: <b>4,77</b>", "Zehntel: 4,<b>7</b>68. Rechts daneben steht 6, also aufrunden: <b>4,8</b>"] },
      merk: "Auf Zehntel: <b>eine</b> Stelle bleibt. Auf Hundertstel: <b>zwei</b> Stellen bleiben. 0–4 abrunden, 5–9 aufrunden.",
      kurz: "Schau auf die Ziffer rechts von der Rundungsstelle: 0–4 abrunden, 5–9 aufrunden. Was dahinter steht, fällt weg.",
      frage: { q: "Runde 3,149 auf Zehntel.",
        o: ["3,1", "3,2", "3,15", "3"],
        f: [, "Es zählt nur die Ziffer direkt neben den Zehnteln, also die 4.", "Hier wurde auf Hundertstel gerundet.", "Hier wurde auf Ganze gerundet."],
        e: "Rechts neben der 1 steht die 4, also abrunden: 3,1." } },

    { t: "Plus und minus: Komma unter Komma",
      html: `<p>Du kaufst ein Buch um 12,50 € und ein Heft um 3,75 €. Es ist klar, dass du Euro zu Euro und Cent zu Cent zählst. Genau das bedeutet: <b>Komma unter Komma</b>.</p>
<pre class="calc">  12,50
+  3,75
-------
  16,25</pre>`,
      vor: { q: "10 − 4,36",
        z: ["10 ist dasselbe wie <b>10,00</b>. Jetzt haben beide Zahlen zwei Stellen nach dem Komma.", "Schreib Komma unter Komma und zieh ab: 10,00 − 4,36", "Ergebnis: <b>5,64</b>", "Probe: 5,64 + 4,36 = 10"] },
      merk: "<b>Komma unter Komma</b> schreiben und fehlende Stellen mit <b>0</b> auffüllen.",
      kurz: "Schreib beide Zahlen mit gleich vielen Stellen nach dem Komma untereinander, Komma unter Komma. Dann rechne wie gewohnt.",
      frage: { q: "2,5 + 1,25 = ?",
        o: ["3,75", "3,30", "1,50", "37,5"],
        f: [, "Hier wurde 5 + 25 gerechnet. Schreib 2,5 als 2,50.", "Hier stehen die Kommas nicht untereinander. Überschlag: 2 + 1 ist schon 3.", "Das Komma ist verrutscht. Überschlag: Es muss ungefähr 4 herauskommen."],
        e: "2,50 + 1,25 = 3,75." } },

    { t: "Mal und durch 10, 100, 1 000",
      html: `<p>Ein Blatt Papier ist etwa 0,1 mm dick. Und ein Stapel mit 100 Blättern? Dafür musst du nur wissen, wohin das Komma wandert.</p>
<p>Rechnest du mal 10, rückt jede Ziffer eine Stelle nach links und ist dann zehnmal so viel wert. Probier es mit 3,45 aus.</p>`,
      wid: "komma",
      vor: { q: "27 : 1 000",
        z: ["1 000 hat drei Nullen, also <b>drei Stellen</b>.", "Dividieren macht die Zahl kleiner: Das Komma wandert nach <b>links</b>.", "Bei 27 steht das Komma hinter der 7: 27,0", "Drei Stellen nach links, leere Plätze mit 0 füllen: <b>0,027</b>"] },
      merk: "So viele <b>Nullen</b>, so viele <b>Stellen</b>. Mal: Komma nach <b>rechts</b>. Durch: Komma nach <b>links</b>.",
      kurz: "Zähl die Nullen: 10 → 1 Stelle, 100 → 2 Stellen, 1 000 → 3 Stellen. Beim Multiplizieren wandert das Komma nach rechts, beim Dividieren nach links.",
      frage: { q: "0,8 · 100 = ?",
        o: ["80", "8", "0,008", "0,800"],
        f: [, "Das ist nur mal 10. 100 hat zwei Nullen.", "Hier wurde dividiert. Beim Multiplizieren wird die Zahl größer.", "Nullen am Ende ändern den Wert nicht: 0,800 ist noch immer 0,8."],
        e: "Zwei Stellen nach rechts: 0,80 → 80." } },

    { t: "Mal eine ganze Zahl",
      html: `<p>Drei Semmeln zu je 0,60 € kosten 1,80 €. Du kannst dir auch denken: 3 · 60 Cent = 180 Cent.</p>
<p>So geht es immer: Rechne zuerst <b>ohne Komma</b>. Setz dann das Komma so, dass gleich viele Stellen dahinter stehen <b>wie vorher</b>.</p>`,
      vor: { q: "2,45 · 6",
        z: ["Ohne Komma: 245 · 6 = <b>1 470</b>", "2,45 hat <b>zwei</b> Stellen nach dem Komma.", "Also: 14,70 = <b>14,7</b>", "Überschlag: 2 · 6 = 12 und 3 · 6 = 18. 14,7 liegt dazwischen, das passt."] },
      merk: "Ohne Komma rechnen, dann <b>gleich viele Stellen</b> nach dem Komma setzen. Mit einem <b>Überschlag</b> prüfen.",
      kurz: "Rechne ohne Komma und setz es dann so, dass gleich viele Stellen dahinter stehen: 2,4 · 3 → 24 · 3 = 72 → 7,2.",
      frage: { q: "0,15 · 6 = ?",
        o: ["0,9", "9", "0,09", "0,615"],
        f: [, "15 · 6 = 90. Jetzt fehlen noch zwei Stellen nach dem Komma.", "15 · 6 ist 90, nicht 9. Zwei Stellen nach dem Komma, also …?", "Hier wurden die Ziffern nur nebeneinandergeschrieben. Rechne 15 · 6."],
        e: "15 · 6 = 90, zwei Stellen: 0,90 = 0,9." } }
  ],
  ueben: [
    { s:0, q:"Beim Weitsprung schafft Ben 3,4 m, Sara 3,38 m und Elias 3,09 m. Wer springt am weitesten?", o:["Ben","Sara","Elias"], f:[,"Schreib 3,4 als 3,40 und vergleiche noch einmal.","Elias hat 0 Zehntel nach dem Komma, die anderen haben 3 oder 4."], tipp:["Schreib alle Zahlen mit zwei Stellen nach dem Komma.","3,40 – 3,38 – 3,09"], e:"3,40 ist größer als 3,38 und 3,09." },
    () => { const v=pick([2.346,5.752,7.418,3.965,1.284]), z=dz(v,3), h=Number(z[3]); return { s:1, q:"Runde "+z+" auf Zehntel.", n:dz(v,1), dec:true, tipp:["Eine Stelle nach dem Komma bleibt. Schau auf die Ziffer dahinter.","Es ist die "+h+", also wird "+(h>4?"aufgerundet":"abgerundet")+"."], e:"Hundertstelziffer "+h+": "+(h>4?"aufrunden":"abrunden")+" → "+dz(v,1)+"." }; },
    () => { const a=ri(11,49)/10, b=ri(105,595)/100; return { s:2, q:"Eine Schachtel wiegt "+dz(a,1)+" kg, eine zweite "+dz(b,2)+" kg. Wie viel wiegen beide zusammen?", n:dz(a+b,2), dec:true, u:"kg", tipp:["Schreib "+dz(a,1)+" als "+dz(a,2)+".","Komma unter Komma: "+dz(a,2)+" + "+dz(b,2)], e:dz(a,2)+" + "+dz(b,2)+" = "+dz(a+b,2)+" kg." }; },
    () => { const p=ri(205,885)/100; return { s:2, q:"Du zahlst "+dz(p,2)+" € mit einem 10-€-Schein. Wie viel bekommst du zurück?", n:dz(10-p,2), dec:true, u:"€", tipp:["Schreib 10 als 10,00.","10,00 − "+dz(p,2)], e:"10,00 − "+dz(p,2)+" = "+dz(10-p,2)+" €." }; },
    () => { const a=ri(12,98)/10, z=pick([[100,2],[1000,3]]); return { s:3, q:dz(a,1)+" · "+fmt(z[0])+" = ?", n:Math.round(a*z[0]), tipp:["Wie viele Nullen hat "+fmt(z[0])+"? So viele Stellen wandert das Komma.",z[1]+" Stellen nach rechts. Leere Plätze mit 0 füllen."], e:"Komma "+z[1]+" Stellen nach rechts: "+fmt(Math.round(a*z[0]))+"." }; },
    () => { const v=ri(12,96); return { s:3, q:"100 gleiche Büroklammern wiegen "+v+" g. Wie viel Gramm wiegt eine?", n:dzk(v/100), dec:true, u:"g", tipp:["Rechne "+v+" : 100.","Das Komma steht hinter der "+(v%10)+" und wandert zwei Stellen nach links."], e:v+" : 100 = "+dzk(v/100)+" g." }; },
    () => { const p=ri(11,39)*5, n=ri(3,8); return { s:4, q:"Ein Saft kostet "+dz(p/100,2)+" €. Wie viel kosten "+n+" Säfte?", n:dz(p*n/100,2), dec:true, u:"€", tipp:["Rechne ohne Komma: "+p+" · "+n+".",p+" · "+n+" = "+(p*n)+". Jetzt zwei Stellen nach dem Komma."], e:p+" · "+n+" = "+(p*n)+", also "+dz(p*n/100,2)+" €." }; }
  ],
  zu: [2, 2, 3, 0, 4, 1]
},

"mathe.groessen": {
  schritte: [
    { t: "Kleine Einheit, große Zahl",
      html: `<p>Ein Tisch ist 1,5 m lang. Man kann auch sagen: 150 cm. Der Tisch bleibt gleich, nur die <b>Einheit</b> ist anders. Je kleiner die Einheit, desto öfter passt sie hinein, desto <b>größer die Zahl</b>.</p>`,
      wid: "einheit",
      vor: { q: "Wie viele Meter sind 3,2 km?",
        z: ["Umwandlungszahl suchen: <b>1 km = 1 000 m</b>", "Meter sind kleiner als Kilometer. Die Zahl wird <b>größer</b>, also mal.", "3,2 · 1 000 = <b>3 200 m</b>"] },
      merk: "In eine <b>kleinere</b> Einheit: <b>mal</b>. In eine <b>größere</b> Einheit: <b>durch</b>. 1 km = 1 000 m, 1 m = 100 cm, 1 kg = 100 dag = 1 000 g, 1 l = 1 000 ml.",
      kurz: "In die kleinere Einheit multiplizierst du, in die größere dividierst du: 3,2 km = 3 200 m und 450 cm = 4,5 m.",
      frage: { q: "Wie viel sind 25 dag?",
        o: ["250 g", "2,5 g", "25 kg", "2 500 g"],
        f: [, "Gramm sind kleiner als Dekagramm. Die Zahl muss größer werden.", "25 kg sind so schwer wie ein Volksschulkind. 25 Deka sind eine Portion Wurst.", "1 dag hat 10 g, nicht 100 g."],
        e: "1 dag = 10 g, also 25 · 10 = 250 g." } },

    { t: "Flächen und Rauminhalte umwandeln",
      html: `<p>1 dm sind 10 cm. Wie viele Quadratzentimeter passen in einen Quadratdezimeter? Nicht 10, sondern 10 Reihen mit je 10 Kästchen, also <b>100</b>.</p>
<div class="fig" data-g="hunderterfeld" data-a='{"z":10}'>1 dm² hat 100 Kästchen zu je 1 cm². Eine Reihe mit 10 cm² ist gefärbt.</div>
<p>Bei Rauminhalten kommen noch 10 Schichten übereinander: 10 · 10 · 10 = <b>1 000</b>.</p>
<p>So groß ist der Schritt zur nächsten Einheit (nur von km auf m sind es 1 000):</p>
<table><tr><th>Was</th><th>Schritt</th><th>Beispiel</th></tr><tr><td>Länge</td><td>10</td><td>1 dm = 10 cm</td></tr><tr><td>Fläche</td><td>100</td><td>1 m² = 100 dm²</td></tr><tr><td>Rauminhalt</td><td>1 000</td><td>1 dm³ = 1 000 cm³ = 1 Liter</td></tr></table>`,
      vor: { q: "Wie viele Quadratmeter hat ein Hektar?",
        z: ["Die Reihe bei großen Flächen: <b>km² – ha – a – m²</b>. Jeder Schritt ist mal 100.", "1 ha = 100 a", "1 a = 100 m²", "1 ha = 100 · 100 m² = <b>10 000 m²</b>. Das ist etwas mehr als ein Fußballfeld."] },
      merk: "Länge: <b>10</b>. Fläche (²): <b>100</b>. Rauminhalt (³): <b>1 000</b>. Und <b>1 dm³ = 1 Liter</b>.",
      kurz: "Bei Flächen ist jeder Schritt 100, bei Rauminhalten 1 000: 5 m² = 500 dm² und 3 dm³ = 3 000 cm³ = 3 Liter.",
      frage: { q: "Wie viele dm² sind 4 m²?",
        o: ["400 dm²", "40 dm²", "4 000 dm²", "0,04 dm²"],
        f: [, "Mal 10 gilt nur für Längen. Hier geht es um Flächen.", "Mal 1 000 gilt für Rauminhalte. Hier geht es um Flächen.", "dm² sind kleiner als m². Die Zahl muss größer werden."],
        e: "1 m² = 100 dm², also 4 · 100 = 400 dm²." } },

    { t: "Zeitspannen: Geh bis zur vollen Stunde",
      html: `<p>Der Zug fährt um 7:45 Uhr ab und kommt um 13:20 Uhr an. Wie lange fährt er? Vorsicht: Eine Stunde hat <b>60</b> Minuten, nicht 100. Untereinanderschreiben wie bei Dezimalzahlen klappt hier nicht.</p>
<p>Einfacher ist es, in Sprüngen zu gehen.</p>`,
      vor: { q: "Von 7:45 bis 13:20",
        z: ["Bis zur vollen Stunde: 7:45 → 8:00 sind <b>15 min</b>", "Volle Stunden: 8:00 → 13:00 sind <b>5 h</b>", "Der Rest: 13:00 → 13:20 sind <b>20 min</b>", "Zusammen: 5 h und 15 + 20 = 35 min, also <b>5 h 35 min</b>"] },
      merk: "In drei Sprüngen: <b>bis zur vollen Stunde – volle Stunden – Rest</b>. 60 Minuten sind 1 Stunde.",
      kurz: "Spring zuerst zur vollen Stunde, dann die ganzen Stunden, dann den Rest. Aus 60 Minuten wird 1 Stunde.",
      frage: { q: "Ein Film beginnt um 18:50 Uhr und dauert 1 h 30 min. Wann ist er aus?",
        o: ["20:20 Uhr", "19:80 Uhr", "20:40 Uhr", "19:20 Uhr"],
        f: [, "Eine Uhrzeit mit 80 Minuten gibt es nicht. Aus 60 Minuten wird 1 Stunde.", "Geh in Sprüngen: 18:50 + 10 min = 19:00. Wie viele Minuten bleiben dann noch?", "Hier fehlt die ganze Stunde. Es wurden nur die 30 Minuten gerechnet."],
        e: "18:50 + 1 h = 19:50. Dann 10 min bis 20:00 und noch 20 min: 20:20 Uhr." } },

    { t: "Maßstab: von der Karte in die Wirklichkeit",
      html: `<p>Eine Wanderkarte hat den Maßstab <b>1 : 25 000</b>. Das heißt: 1 cm auf der Karte sind in Wirklichkeit 25 000 cm.</p>
<p>25 000 cm kann sich niemand vorstellen. Wandle um: 25 000 cm = <b>250 m</b>.</p>`,
      wid: "massstab",
      vor: { q: "Maßstab 1 : 50 000. Ein Weg ist auf der Karte 7 cm lang.",
        z: ["1 cm auf der Karte = 50 000 cm in Wirklichkeit", "50 000 cm : 100 = <b>500 m</b>", "7 cm: 7 · 500 m = <b>3 500 m</b>", "3 500 m = <b>3,5 km</b>"] },
      merk: "Zuerst ausrechnen, wie viel <b>1 cm</b> in Wirklichkeit ist. Dann mal der Länge auf der Karte. 100 cm = 1 m, 1 000 m = 1 km.",
      kurz: "1 : 50 000 heißt: 1 cm = 50 000 cm = 500 m. Multipliziere das mit den Zentimetern auf der Karte.",
      frage: { q: "Maßstab 1 : 10 000. Wie weit sind 6 cm auf der Karte in Wirklichkeit?",
        o: ["600 m", "6 km", "60 m", "60 000 m"],
        f: [, "10 000 cm sind 100 m, nicht 1 km.", "Wandle noch einmal um: 10 000 cm : 100 = ? m", "Das sind 60 000 Zentimeter, noch nicht Meter."],
        e: "1 cm = 10 000 cm = 100 m, also 6 · 100 = 600 m." } },

    { t: "Textaufgaben in vier Schritten",
      html: `<p>Bei langen Aufgaben hilft eine feste Ordnung. So verlierst du nichts:</p>
<ol><li><b>Gegeben:</b> Was weiß ich?</li><li><b>Gesucht:</b> Was will ich wissen?</li><li><b>Rechnung:</b> Welche Schritte führen dorthin?</li><li><b>Antwort:</b> ein ganzer Satz. Kann das stimmen?</li></ol>`,
      vor: { q: "Eine Klasse mit 24 Kindern fährt ins Museum. Die Fahrt kostet zusammen 96 €, der Eintritt 5 € pro Kind. Wie viel zahlt jedes Kind?",
        z: ["Gegeben: 24 Kinder, Fahrt zusammen 96 €, Eintritt pro Kind 5 €", "Gesucht: Kosten für <b>ein</b> Kind", "Fahrt pro Kind: 96 : 24 = <b>4 €</b>", "Mit Eintritt: 4 + 5 = <b>9 €</b>", "Antwort: Jedes Kind zahlt 9 €. Das klingt vernünftig."] },
      merk: "<b>Gegeben – gesucht – Rechnung – Antwort.</b> Achte auf „pro“ und „zusammen“.",
      kurz: "Schreib auf, was gegeben und was gesucht ist. „Pro Stück“ heißt meist: mal der Anzahl. „Gleich aufteilen“ heißt: dividieren.",
      frage: { q: "Ein Auto braucht 6 Liter Benzin für 100 km. Du willst wissen, wie viel es für 300 km braucht. Welche Rechnung passt?",
        o: ["6 · 3", "300 : 6", "6 + 300", "100 : 6"],
        f: [, "Überleg: Wie oft stecken 100 km in 300 km?", "Liter und Kilometer kann man nicht zusammenzählen.", "Die 300 km kommen in dieser Rechnung gar nicht vor."],
        e: "300 km sind 3-mal 100 km, also 3-mal 6 Liter = 18 Liter." } }
  ],
  ueben: [
    () => { const v=ri(12,96)/10; return { s:0, q:"Eine Wanderung ist "+dz(v,1)+" km lang. Wie viele Meter sind das?", n:Math.round(v*1000), u:"m", tipp:["Meter sind kleiner als Kilometer. Wird die Zahl größer oder kleiner?","1 km = 1 000 m. Rechne mal 1 000."], e:dz(v,1)+" · 1 000 = "+fmt(Math.round(v*1000))+" m." }; },
    () => { const v=ri(3,18)*25; return { s:0, q:"Eine Schnur ist "+v+" cm lang. Wie viele Meter sind das?", n:dzk(v/100), dec:true, u:"m", tipp:["Meter sind größer als Zentimeter. Die Zahl wird kleiner.","Rechne "+v+" : 100."], e:v+" : 100 = "+dzk(v/100)+" m." }; },
    () => { const v=ri(2,9); return { s:1, q:"Ein Aquarium fasst "+v+"0 dm³ Wasser. Wie viele Liter sind das?", n:v*10, u:"l", tipp:["1 dm³ ist ein Würfel mit 10 cm Kantenlänge, so groß wie ein Milchpackerl.","1 dm³ = 1 Liter"], e:"1 dm³ = 1 l, also "+(v*10)+" Liter." }; },
    () => { const v=ri(3,12); return { s:1, q:"Ein Acker ist "+v+" ha groß. Wie viele Ar (a) sind das?", n:v*100, u:"a", tipp:["Bei Flächen ist jeder Schritt gleich groß. Wie groß?","1 ha = 100 a"], e:v+" · 100 = "+(v*100)+" a." }; },
    () => { const h=ri(7,16), m=pick([35,40,45,50]), r=pick([10,15,20,25]); return { s:2, q:"Ein Zug fährt um "+h+":"+m+" Uhr ab und kommt um "+(h+2)+":"+r+" Uhr an. Wie viele Minuten dauert die Fahrt?", n:60-m+60+r, u:"min", tipp:["Geh in drei Sprüngen: bis "+(h+1)+":00, bis "+(h+2)+":00, bis "+(h+2)+":"+r+".", (60-m)+" min + 60 min + "+r+" min"], e:(60-m)+" + 60 + "+r+" = "+(120-m+r)+" Minuten." }; },
    () => { const t=pick([[25000,250],[50000,500],[10000,100],[20000,200]]), c=ri(3,9); return { s:3, q:"Maßstab 1 : "+fmt(t[0])+". Zwei Orte liegen auf der Karte "+c+" cm auseinander. Wie viele Meter sind es wirklich?", n:t[1]*c, u:"m", tipp:["Wie viel ist 1 cm in Wirklichkeit? "+fmt(t[0])+" cm : 100",  "1 cm = "+t[1]+" m. Jetzt mal "+c+"."], e:c+" · "+t[1]+" = "+fmt(c*t[1])+" m." }; },
    () => { const n=ri(3,6), p=ri(2,4), g=20; return { s:4, q:"Du kaufst "+n+" Hefte zu je "+p+" € und zahlst mit einem 20-€-Schein"+(n*p>20?" und einem 10-€-Schein":"")+". Wie viel bekommst du zurück?", n:(n*p>20?30:20)-n*p, u:"€", tipp:["Rechne zuerst aus, was die Hefte zusammen kosten.",n+" · "+p+" = "+(n*p)+" €. Zieh das vom bezahlten Geld ab."], e:(n*p>20?30:20)+" − "+(n*p)+" = "+((n*p>20?30:20)-n*p)+" €." }; }
  ],
  zu: [q => /²|³| ha /.test(q.q) ? 1 : 0, 2, 3, 4]
},

"mathe.geo": {
  schritte: [
    { t: "Strecke, Strahl und Gerade",
      html: `<p>Drei Arten von geraden Linien, und der Unterschied liegt nur an den Enden:</p>
<ul><li><b>Strecke:</b> hat Anfang und Ende, wie ein Lineal. Man kann sie messen.</li><li><b>Strahl:</b> hat einen Anfang, aber kein Ende, wie das Licht einer Taschenlampe.</li><li><b>Gerade:</b> geht auf beiden Seiten immer weiter.</li></ul>
<p>Zwei Geraden können <b>parallel</b> sein (∥), wie Bahnschienen: Der Abstand bleibt immer gleich. Oder sie stehen <b>normal</b> aufeinander (⊥), wie die Ränder deines Hefts: Dann bilden sie einen rechten Winkel.</p>`,
      merk: "<b>Strecke:</b> zwei Enden. <b>Strahl:</b> ein Anfang. <b>Gerade:</b> kein Ende. ∥ heißt parallel, ⊥ heißt normal.",
      kurz: "Strecke: Anfang und Ende. Strahl: nur ein Anfang. Gerade: weder Anfang noch Ende. Parallele treffen sich nie, normale bilden einen rechten Winkel.",
      frage: { q: "Welche dieser Linien kann man mit dem Lineal abmessen?",
        o: ["die Strecke", "den Strahl", "die Gerade"],
        f: [, "Ein Strahl hat kein Ende. Bis wohin wolltest du messen?", "Eine Gerade geht auf beiden Seiten immer weiter."],
        e: "Nur die Strecke hat Anfang und Ende, also eine Länge." } },

    { t: "Winkel erkennen und benennen",
      html: `<p>Mach eine Tür langsam auf: Der Spalt wird größer. Genau das misst ein Winkel, nämlich <b>wie weit etwas aufgedreht ist</b>. Die Einheit heißt Grad (°).</p>
<p>Wie lang die Linien gezeichnet sind, ist egal. Dreh den Winkel auf und achte auf seinen Namen.</p>`,
      wid: "winkel",
      merk: "<b>spitz</b> &lt; 90° = <b>rechter</b> Winkel &lt; <b>stumpf</b> &lt; 180° = <b>gestreckt</b> &lt; <b>erhaben</b> &lt; 360° = <b>voll</b>",
      kurz: "Vergleiche mit 90° und 180°: kleiner als 90° ist spitz, zwischen 90° und 180° stumpf, größer als 180° erhaben.",
      frage: { q: "Es ist 4 Uhr. Die Zeiger bilden einen Winkel von 120°. Wie heißt er?",
        o: ["stumpfer Winkel", "spitzer Winkel", "rechter Winkel", "erhabener Winkel"],
        f: [, "Spitze Winkel sind kleiner als 90°.", "Ein rechter Winkel hat genau 90°, das wäre um 3 Uhr.", "Erhabene Winkel sind größer als 180°."],
        e: "120° liegt zwischen 90° und 180°, also stumpf." } },

    { t: "Außen herum oder innen drin?",
      html: `<p>Für einen Garten brauchst du zwei Dinge: einen Zaun und Rasen. Der Zaun geht <b>außen herum</b>, das ist der <b>Umfang</b>. Der Rasen füllt das <b>Innere</b>, das ist die <b>Fläche</b>.</p>
<p>Stell Länge und Breite ein und schau, wie sich beide ändern. Ein Kästchen ist 1 cm² groß.</p>`,
      wid: "rechteckbau",
      vor: { q: "Ein Rechteck ist 12 cm lang und 7 cm breit.",
        z: ["Umfang: 2 · 12 + 2 · 7 = 24 + 14 = <b>38 cm</b>", "Fläche: 12 · 7 = <b>84 cm²</b>", "Die Einheit hilft beim Prüfen: Umfang in <b>cm</b>, Fläche in <b>cm²</b>."] },
      merk: "Umfang: <b>u = 2 · a + 2 · b</b> (in cm). Fläche: <b>A = a · b</b> (in cm²). Beim Quadrat: u = 4 · a, A = a · a.",
      kurz: "Umfang heißt außen herum: alle vier Seiten zusammenzählen. Fläche heißt innen drin: Länge mal Breite.",
      frage: { q: "Ein Zimmer ist 5 m lang und 4 m breit. Du willst am Rand eine Leiste anbringen. Wie viele Meter brauchst du?",
        o: ["18 m", "20 m", "9 m", "40 m"],
        f: [, "5 · 4 = 20 ist die Bodenfläche. Die Leiste geht außen herum.", "Das sind erst zwei Seiten. Ein Zimmer hat vier.", "Zähl alle vier Seiten zusammen: 5 + 4 + 5 + 4."],
        e: "2 · 5 + 2 · 4 = 18 m." } },

    { t: "Quader: Schicht für Schicht",
      html: `<p>Wie viel passt in eine Schachtel? Stell dir vor, du füllst sie mit kleinen Würfeln, jeder 1 cm³ groß. Zuerst legst du den Boden aus, dann kommt Schicht auf Schicht.</p>`,
      wid: "quader",
      vor: { q: "Quader mit 5 cm, 4 cm und 3 cm: Volumen und Oberfläche",
        z: ["Volumen: 5 · 4 · 3 = <b>60 cm³</b>", "Oberfläche ist das Geschenkpapier außen: sechs Rechtecke, immer zwei sind gleich.", "5 · 4 = 20, 5 · 3 = 15, 4 · 3 = 12. Zusammen 47.", "Jedes kommt zweimal vor: 2 · 47 = <b>94 cm²</b>"] },
      merk: "Volumen (Inhalt): <b>V = a · b · c</b> in cm³. Oberfläche (Papier außen): <b>O = 2 · (a · b + a · c + b · c)</b> in cm². Würfel: V = a · a · a, O = 6 · a · a.",
      kurz: "Volumen: Länge mal Breite mal Höhe (cm³). Oberfläche: die drei verschiedenen Rechtecke ausrechnen, zusammenzählen, mal 2 (cm²).",
      frage: { q: "Ein Würfel hat 3 cm lange Kanten. Wie groß ist sein Volumen?",
        o: ["27 cm³", "9 cm³", "54 cm³", "18 cm³"],
        f: [, "9 Würfelchen sind erst eine Schicht. Es gibt 3 Schichten.", "54 ist die Oberfläche: 6 · 9. Gefragt ist der Inhalt.", "Rechne 3 · 3 · 3."],
        e: "3 · 3 = 9 für eine Schicht, mal 3 Schichten = 27 cm³." } },

    { t: "Punkte im Koordinatensystem",
      html: `<p>Beim Spiel „Schiffe versenken“ sagst du „B4“ und jeder weiß, welches Feld gemeint ist. In der Mathematik nimmst du zwei Zahlen: <b>P(4|2)</b>.</p>
<p>Die erste Zahl (x) sagt, wie weit du nach <b>rechts</b> gehst. Die zweite (y) sagt, wie weit du nach <b>oben</b> gehst.</p>`,
      wid: "koord",
      merk: "<b>Zuerst rechts (x), dann hinauf (y).</b> Wie im Haus: erst durch die Tür, dann die Stiege hinauf.",
      kurz: "P(3|5): vom Nullpunkt 3 nach rechts, dann 5 nach oben. Die Reihenfolge ist wichtig, (3|5) und (5|3) sind verschiedene Punkte.",
      frage: { q: "Du gehst vom Nullpunkt 2 nach rechts und 6 nach oben. Welcher Punkt ist das?",
        o: ["P(2|6)", "P(6|2)", "P(8|0)", "P(2|0)"],
        f: [, "Die Reihenfolge ist vertauscht. Zuerst kommt, wie weit du nach rechts gehst.", "Die Zahlen werden nicht zusammengezählt. Jede hat ihren eigenen Platz.", "Die 6 Schritte nach oben fehlen."],
        e: "Zuerst x = 2 (rechts), dann y = 6 (hinauf)." } }
  ],
  ueben: [
    { s:0, q:"Die Schienen einer geraden Bahnstrecke sind …", o:["parallel","normal zueinander","verschieden lang"], f:[,"Normal heißt: Sie schneiden sich im rechten Winkel. Tun das Schienen?","Es geht darum, wie sie zueinander liegen."], tipp:["Treffen sich die beiden Schienen irgendwo?","Der Abstand bleibt immer gleich."], e:"Sie haben überall denselben Abstand und treffen sich nie: parallel." },
    () => { const t=pick([[35,"spitzer Winkel"],[80,"spitzer Winkel"],[95,"stumpfer Winkel"],[160,"stumpfer Winkel"],[200,"erhabener Winkel"],[300,"erhabener Winkel"]]); const A=["spitzer Winkel","stumpfer Winkel","erhabener Winkel","rechter Winkel"].filter(x => x!==t[1]); return { s:1, q:"Welche Winkelart ist "+t[0]+"°?", o:[t[1]].concat(A), tipp:["Vergleiche mit 90° und mit 180°.","Bis 90° spitz, bis 180° stumpf, darüber erhaben."], e:t[0]+"°: "+t[1]+"." }; },
    () => { const a=ri(6,15), b=ri(3,a-1); return { s:2, q:"Ein Beet ist "+a+" m lang und "+b+" m breit. Wie viele Meter Zaun brauchst du rundherum?", n:2*(a+b), u:"m", tipp:["Rundherum heißt Umfang. Wie viele Seiten hat das Beet?","2 · "+a+" + 2 · "+b], e:(2*a)+" + "+(2*b)+" = "+(2*(a+b))+" m." }; },
    () => { const a=ri(4,9), b=ri(3,6); return { s:2, q:"Ein Zimmer ist "+a+" m lang und "+b+" m breit. Wie viele Quadratmeter Teppich brauchst du?", n:a*b, u:"m²", tipp:["Teppich bedeckt das Innere. Ist das Umfang oder Fläche?","Fläche: Länge mal Breite."], e:a+" · "+b+" = "+(a*b)+" m²." }; },
    () => { const a=ri(3,8), b=ri(2,6), c=ri(2,5); return { s:3, q:"Eine Schachtel ist "+a+" cm lang, "+b+" cm breit und "+c+" cm hoch. Wie viele Würfel mit 1 cm Kantenlänge passen hinein?", n:a*b*c, tipp:["Wie viele Würfel passen auf den Boden? "+a+" · "+b,"In einer Schicht liegen "+(a*b)+". Es gibt "+c+" Schichten."], e:a+" · "+b+" · "+c+" = "+(a*b*c)+"." }; },
    () => { const a=ri(2,6); return { s:3, q:"Du beklebst einen Würfel mit "+a+" cm Kantenlänge außen mit Papier. Wie viele cm² Papier brauchst du?", n:6*a*a, u:"cm²", tipp:["Wie groß ist eine Seitenfläche? "+a+" · "+a,"Ein Würfel hat 6 gleiche Seitenflächen."], e:"6 · "+(a*a)+" = "+(6*a*a)+" cm²." }; },
    { s:4, q:"Drei Ecken eines Rechtecks sind A(1|2), B(6|2) und C(6|5). Wo liegt die vierte Ecke D?", o:["D(1|5)","D(5|1)","D(6|1)","D(1|6)"], f:[,"Zuerst kommt die Zahl nach rechts, dann die nach oben.","D muss genau über A liegen. Wie weit rechts ist A?","D muss gleich hoch liegen wie C. Wie hoch ist C?"], tipp:["Zeichne die drei Punkte auf ein kariertes Blatt.","D liegt genau über A und gleich hoch wie C."], e:"Von A kommt x = 1, von C kommt y = 5: D(1|5)." }
  ],
  zu: [1, 2, 3, 4],
  sonst: q => /Linie|Geraden/.test(q.q) ? 0 : /Winkel/.test(q.q) ? 1 : /Viereck/.test(q.q) ? 2 : /Quader|Würfel|Volumen|dm³/.test(q.q) ? 3 : undefined
}

});
