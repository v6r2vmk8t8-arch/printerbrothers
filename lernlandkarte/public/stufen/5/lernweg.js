/* Lernwege 5. Schulstufe (Station 1 und 2, Station 3 ist das Quiz).
   LERN_WEG["<fach>.<thema>"] = {
     schritte: [{ t: Titel, html: Erklärung (Bausteine wie im Lernstoff), wid: Baustein zum Anfassen (lernweg.js, freiwillig),
                  vor: { q: Aufgabe, z: [Rechenschritte] } (freiwillig), merk: Merksatz, kurz: Erklärung in 1–2 Sätzen (Hilfe im Quiz),
                  frage: { q, o: [richtig, falsch, …], f: [ , Hinweis zu falsch 1, …], e: Erklärung } }],
     ueben: [Aufgabe oder Generator: { q, n (Zahl) oder o, u: Einheit, dec: Dezimalzahl, tipp: [Tipp 1, Tipp 2], e: Lösungsweg, s: Schritt }],
     zu: je Eintrag im Fragenpool (daten.js) die Nummer des passenden Schritts (ab 0) } */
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
}

});
