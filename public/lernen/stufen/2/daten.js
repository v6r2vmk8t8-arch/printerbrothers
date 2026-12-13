/* 2. Schulstufe (Volksschule) – Rechen-Generatoren, Fächer, Teilbereiche und Quizfragen.
   Braucht ../vs-basis.js (Hilfsfunktionen, Wortlisten, Deutsch-/Englisch-Bausteine). */
const NOTE = "Die Quizfragen orientieren sich am üblichen Stoff der 2. Schulstufe, nicht an einzelnen Buchseiten. Bei jedem Versuch kommen andere Fragen. Singen, Zeichnen, Vorlesen und Erzählen lassen sich nicht per Quiz prüfen, dafür gibt es die Tipps.";

/* ---------- Mathematik bis 100 ---------- */
const g2Groesser = () => { const a=ri(10,99); let b; do{ b=a+pick([-10,-9,-1,1,9,10,-20,20]); }while(b<1||b>100); return MC("Welche Zahl ist größer?", String(Math.max(a,b)), [String(Math.min(a,b))], Math.max(a,b)+" > "+Math.min(a,b)+": zuerst die Zehner vergleichen."); };
const g2ZE = () => { const z=ri(1,9), e=ri(0,9); return Math.random()<.5 ? NUM(z+" Zehner und "+e+" Einer ergeben …", z*10+e, z*10+" + "+e+" = "+(z*10+e)+".") : NUM("Wie viele Zehner hat die Zahl "+(z*10+e)+"?", z, (z*10+e)+" = "+z+" Zehner und "+e+" Einer."); };
const g2Nachbar = () => { const n=ri(11,99); return Math.random()<.5 ? NUM("Welche Zahl kommt nach "+n+"?", n+1, "Nachfolger = plus 1.") : NUM("Welcher Zehner kommt nach "+n+"?", Math.ceil((n+1)/10)*10, "Der nächste volle Zehner nach "+n+"."); };
const g2Gerade = () => { const n=ri(10,99); return MC("Ist "+n+" gerade oder ungerade?", n%2?"ungerade":"gerade", [n%2?"gerade":"ungerade"], "Gerade Zahlen enden auf 0, 2, 4, 6 oder 8."); };
const g2Hunderter = () => { const n=ri(10,90); return NUM(n+" + ? = 100", 100-n, n+" + "+(100-n)+" = 100."); };
const g2PlusZ = () => { const a=ri(1,8)*10, b=ri(1,9-a/10)*10; return NUM(a+" + "+b+" = ?", a+b, (a/10)+" Zehner + "+(b/10)+" Zehner."); };
const g2PlusE = () => { const a=ri(21,89), b=ri(2,9); return NUM(a+" + "+b+" = ?", a+b, (a%10+b>=10)?"Über den Zehner: erst bis "+(Math.ceil(a/10)*10)+", dann weiter.":"Nur die Einer addieren."); };
const g2PlusZE = () => { const a=ri(12,58), b=ri(12,99-a); return NUM(a+" + "+b+" = ?", a+b, "Erst die Zehner: "+a+" + "+(Math.floor(b/10)*10)+" = "+(a+Math.floor(b/10)*10)+", dann die Einer: + "+(b%10)+"."); };
const g2Minus = () => { const a=ri(30,99), b=ri(11,a-10); return NUM(a+" − "+b+" = ?", a-b, "Erst die Zehner: "+a+" − "+(Math.floor(b/10)*10)+" = "+(a-Math.floor(b/10)*10)+", dann die Einer: − "+(b%10)+"."); };
const g2Malreihe = () => { const r=pick([2,5,10]), b=ri(1,10); return NUM(b+" · "+r+" = ?", b*r, "Die "+r+"er-Reihe: "+Array.from({length:10},(_,i) => (i+1)*r).join(", ")+"."); };
const g2Mal = () => { const a=ri(2,10), b=ri(2,10); return NUM(a+" · "+b+" = ?", a*b, "Kleines Einmaleins: "+a+" · "+b+" = "+(a*b)+"."); };
const g2Geteilt = () => { const b=ri(2,10), q=ri(1,10); return NUM((b*q)+" : "+b+" = ?", q, "Umkehraufgabe: "+q+" · "+b+" = "+(b*q)+"."); };
const g2MalPlus = () => { const a=ri(2,6), b=ri(2,5); return NUM(b+" + "+b+(a>2?" + "+b:"")+(a>3?" + "+b:"")+(a>4?" + "+b:"")+(a>5?" + "+b:"")+" – als Malrechnung: "+a+" · "+b+" = ?", a*b, a+"-mal die "+b+" = "+(a*b)+"."); };
const g2Verteilen = () => { const k=ri(2,5), e=ri(2,8); return NUM((k*e)+" Kekse werden gerecht auf "+k+" Kinder verteilt. Wie viele bekommt jedes Kind?", e, (k*e)+" : "+k+" = "+e+"."); };
const g2Euro = () => { const e=ri(1,9), c=pick([10,20,50,30,60,80]); return NUM(e+" € "+c+" ct sind wie viele Cent?", e*100+c, "1 € = 100 ct.", "ct"); };
const g2Wechsel = () => { const p=ri(11,89); return NUM("Ein Spielzeug kostet "+p+" €. Du zahlst mit 100 €. Wie viel bekommst du zurück?", 100-p, "Ergänze auf 100: "+p+" + "+(100-p)+" = 100.", "€"); };
const g2Uhr = () => { const h=ri(1,11), m=pick([15,30,45]); const txt={15:"Viertel nach "+h,30:"halb "+(h+1),45:"Dreiviertel "+(h+1)}[m]; return MCL("Wie viel Uhr ist es, wenn die Digitaluhr "+h+":"+m+" zeigt?", txt, ["Viertel nach "+h,"halb "+(h+1),"Dreiviertel "+(h+1),"halb "+h,"Viertel nach "+(h+1)], h+":"+m+" = "+txt+"."); };
const g2Minuten = () => { const t=pick([["eine Stunde",60],["eine halbe Stunde",30],["eine Viertelstunde",15],["eine Dreiviertelstunde",45]]); return NUM("Wie viele Minuten hat "+t[0]+"?", t[1], t[0]+" = "+t[1]+" Minuten.", "min"); };
const g2Laenge = () => { const m=ri(1,9); return Math.random()<.5 ? NUM(m+" m = ? cm", m*100, "1 m = 100 cm.", "cm") : NUM(m+"00 cm = ? m", m, "100 cm = 1 m.", "m"); };
const g2Einheit = () => { const t=pick([["Wie lang ist ein Bleistift?","cm"],["Wie hoch ist ein Haus?","m"],["Wie weit ist es nach Salzburg?","km"],["Wie lang ist ein Radiergummi?","cm"],["Wie lang ist ein Schwimmbecken?","m"]]); return MCL(t[0]+" Welche Einheit passt?", t[1], ["cm","m","km","kg"], "Kleine Dinge in cm, große in m, weite Wege in km."); };
const g2Monat = () => { const M=["Jänner","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"], i=ri(0,11); return Math.random()<.5 ? MCL("Welcher Monat kommt nach "+M[i]+"?", M[(i+1)%12], M.filter(x => x!==M[i]), "Die Monate: "+M.join(", ")+".") : NUM("Der wievielte Monat ist "+M[i]+"?", i+1, M[i]+" ist der "+(i+1)+". Monat."); };
const g2Form = () => { const f=pick([["drei Ecken","Dreieck"],["vier gleich lange Seiten und vier rechte Winkel","Quadrat"],["keine Ecken","Kreis"],["zwei lange und zwei kurze Seiten und vier rechte Winkel","Rechteck"]]); return MCL("Welche Form hat "+f[0]+"?", f[1], ["Dreieck","Quadrat","Kreis","Rechteck"], f[1]+"."); };
const g2Koerper = () => { const k=pick([["6 gleich große quadratische Flächen","Würfel"],["keine Ecken und keine Kanten","Kugel"],["zwei Kreisflächen und eine gebogene Fläche","Zylinder"],["6 rechteckige Flächen","Quader"]]); return MCL("Welcher Körper hat "+k[0]+"?", k[1], ["Würfel","Kugel","Zylinder","Quader"], k[1]+"."); };
const g2WuerfelEcken = () => { const t=pick([["Ecken","ein Würfel",8],["Kanten","ein Würfel",12],["Flächen","ein Würfel",6],["Ecken","ein Quader",8],["Flächen","ein Quader",6]]); return NUM("Wie viele "+t[0]+" hat "+t[1]+"?", t[2], t[1]+": "+t[2]+" "+t[0]+"."); };
const g2Symmetrie = () => { const t=pick([["der Buchstabe A",true],["der Buchstabe F",false],["ein Schmetterling",true],["ein Herz",true],["der Buchstabe R",false],["die Ziffer 8",true],["die Ziffer 7",false],["der Buchstabe M",true]]); return MC("Ist "+t[0]+" spiegelgleich (symmetrisch)?", t[1]?"Ja":"Nein", [t[1]?"Nein":"Ja"], t[1]?"Man kann eine Spiegelachse in die Mitte legen – beide Hälften sind gleich.":"Die beiden Hälften sind nicht gleich."); };
const g2Text = () => { const n=KNAME(), a=ri(25,60), b=ri(12,35); return Math.random()<.5 ? NUM(n+" sammelt Kastanien: am Montag "+a+", am Dienstag "+b+". Wie viele sind es zusammen?", a+b, a+" + "+b+" = "+(a+b)+".") : NUM("Im Bus sitzen "+(a+b)+" Kinder. Bei der Haltestelle steigen "+b+" aus. Wie viele sitzen noch im Bus?", a, (a+b)+" − "+b+" = "+a+"."); };
const g2TextMal = () => { const t=ri(3,8), s=pick([2,4,5,6]); return NUM("Im Klassenzimmer stehen "+t+" Tische. An jedem Tisch sitzen "+s+" Kinder. Wie viele Kinder sind es?", t*s, t+" · "+s+" = "+(t*s)+"."); };
const g2Preis = () => { const p=ri(2,9), n=ri(2,5); return NUM("Ein Heft kostet "+p+" €. Wie viel kosten "+n+" Hefte?", p*n, n+" · "+p+" € = "+(p*n)+" €.", "€"); };
const g2Reihe = () => { const s=pick([3,4,5,10,2]), a=ri(1,20); return NUM("Wie geht es weiter? "+a+", "+(a+s)+", "+(a+2*s)+", "+(a+3*s)+", …", a+4*s, "Immer "+s+" mehr."); };

/* ---------- Deutsch: Rechtschreibung ---------- */
const RS2 = [["Mutter",["Muter","Mutta","Mutr"],"Nach kurzem Selbstlaut schreibt man oft zwei gleiche Mitlaute."],["Wasser",["Waser","Wassa","Wahser"],"Kurzes a, darum ss."],
 ["Sonne",["Sone","Sonnä","Zonne"],"Kurzes o, darum nn."],["Brücke",["Brüke","Brükke","Brügge"],"Nach kurzem Selbstlaut: ck statt kk."],["Katze",["Kaze","Kazze","Kaatze"],"Nach kurzem Selbstlaut: tz statt zz."],
 ["Biene",["Bine","Bihne","Bieene"],"Langes i schreibt man meistens ie."],["Spiegel",["Spigel","Schpiegel","Spiegl"],"Langes i = ie; „sp“ spricht man „schp“."],
 ["Stein",["Schtein","Stain","Stien"],"„st“ spricht man „scht“, schreibt aber st."],["Fahrrad",["Fahrat","Farrad","Fahrrat"],"fahren + Rad = Fahrrad."],["Uhr",["Ur","Uhrr","Uer"],"Hier hilft das Dehnungs-h."],
 ["Schiff",["Schif","Shiff","Schieff"],"Kurzes i, darum ff."],["Hexe",["Hekse","Hechse","Hexxe"],"Den Laut ks schreibt man hier mit x."],["Vogel",["Fogel","Vohgel","Vogl"],"Vogel schreibt man mit V – ein Merkwort."],
 ["Mäuse",["Meuse","Mäuße","Mause"],"Maus – Mäuse: äu, weil es von Maus kommt."],["Bäume",["Beume","Baume","Bäumme"],"Baum – Bäume: äu."],["Zähne",["Zehne","Zähnne","Zäne"],"Zahn – Zähne: ä."]];
const gRS = () => { const r=pick(RS2); return MC("Welches Wort ist richtig geschrieben?", r[0], r[1], r[2]); };
const AUSLAUT = [["Hun_","d","Hunde"],["Wal_","d","Wälder"],["Ber_","g","Berge"],["Zu_","g","Züge"],["Kor_","b","Körbe"],["Bro_","t","Brote"],["Kin_","d","Kinder"],["Sta_","b","Stäbe"],["Wel_","t","Welten"],["Ta_","g","Tage"],["Hu_","t","Hüte"],["Bil_","d","Bilder"]];
const gAuslaut = () => { const a=pick(AUSLAUT), alle={d:"t",t:"d",g:"k",b:"p"}; return MC("Welcher Buchstabe fehlt? „"+a[0]+"“ – Tipp: Verlängere das Wort!", a[1], [alle[a[1]]], "Verlängern hilft: "+a[2]+" – darum "+a[0].replace("_",a[1])+"."); };

/* ---------- Deutsch: Texte schreiben ---------- */
const VERB_GENAU = [["Der Hase ist sehr schnell. Er …","flitzt",["geht","steht","sitzt"]],["Die Schnecke ist ganz langsam. Sie …","kriecht",["rennt","flitzt","springt"]],
 ["Das Baby ist traurig. Es …","weint",["lacht","singt","schreit vor Freude"]],["Der Witz ist lustig. Alle …","lachen",["weinen","schlafen","schimpfen"]],
 ["Die Maus ist ganz leise. Sie …","schleicht",["trampelt","stampft","poltert"]],["Der Vogel ist am Himmel. Er …","fliegt",["schwimmt","kriecht","gräbt"]]];
const gVerbGenau = () => { const v=pick(VERB_GENAU); return MC("Welches Zeitwort passt am besten? „"+v[0]+"“", v[1], v[2], "Genaue Zeitwörter machen Geschichten lebendig."); };
const REIHE_W = [["Welches Wort passt an den Anfang einer Geschichte?","Eines Tages",["Zum Schluss","Am Ende","Danach"]],["Welches Wort passt zum Schluss?","Am Ende",["Zuerst","Eines Tages","Am Anfang"]],
 ["Welches Wort macht eine Geschichte spannend?","Plötzlich",["Und dann","Und","Also"]],["Welches Wort passt nach „Zuerst …“?","Dann",["Eines Tages","Zuerst","Vorher"]]];
const gReiheWort = () => { const r=pick(REIHE_W); return MC(r[0], r[1], r[2], "Gute Erzählwörter: zuerst, dann, plötzlich, zum Schluss."); };
const BRIEF = [["Wie beginnt ein Brief an die Oma?","Liebe Oma,",["Oma!","Hallo, Oma?","Oma."]],["Wie beginnt ein Brief an den Opa?","Lieber Opa,",["Liebe Opa,","Opa!","Opa."]],
 ["Was schreibt man am Ende eines Briefs?","Liebe Grüße, dein Tom",["Ende.","Tschüss!!!","Fertig"]],["Was steht oben rechts auf einem Brief?","Ort und Datum",["Die Unterschrift","Ein Bild","Die Hausnummer der Oma"]]];
const gBrief = () => { const b=pick(BRIEF); return MC(b[0], b[1], b[2], "Anrede mit Beistrich, am Ende ein Gruß und dein Name."); };

/* ---------- Sachunterricht ---------- */
const WINTER = [["Igel","hält Winterschlaf"],["Fledermaus","hält Winterschlaf"],["Eichhörnchen","hält Winterruhe"],["Dachs","hält Winterruhe"],["Frosch","fällt in Winterstarre"],["Schwalbe","fliegt in den Süden"],["Storch","fliegt in den Süden"],["Reh","bleibt aktiv und sucht Futter"],["Fuchs","bleibt aktiv und sucht Futter"],["Meise","bleibt bei uns"]];
const gWinter = () => { const w=pick(WINTER); return MCL("Was macht das Tier „"+w[0]+"“ im Winter?", w[1], WINTER.map(x => x[1]), w[0]+" "+w[1]+"."); };
const BAEUME = [["Eiche","Laubbaum"],["Buche","Laubbaum"],["Ahorn","Laubbaum"],["Kastanie","Laubbaum"],["Birke","Laubbaum"],["Fichte","Nadelbaum"],["Tanne","Nadelbaum"],["Kiefer","Nadelbaum"],["Lärche","Nadelbaum"]];
const gBaum = () => { const b=pick(BAEUME); return MC("Ist die "+b[0]+" ein Laubbaum oder ein Nadelbaum?", b[1], [b[1]==="Laubbaum"?"Nadelbaum":"Laubbaum"], b[0]==="Lärche"?"Die Lärche ist ein Nadelbaum – als einziger verliert sie im Herbst ihre Nadeln.":b[0]+" ist ein "+b[1]+"."); };
const FRUCHT = [["Eiche","Eichel"],["Kastanie","Kastanie"],["Buche","Buchecker"],["Fichte","Zapfen"],["Ahorn","Ahornsamen (Propeller)"],["Apfelbaum","Apfel"]];
const gFrucht = () => { const f=pick(FRUCHT); return MCL("Welche Frucht wächst auf dem Baum „"+f[0]+"“?", f[1], FRUCHT.map(x => x[1]), f[0]+": "+f[1]+"."); };
const FRESSEN = [["Kuh","Pflanzenfresser"],["Hase","Pflanzenfresser"],["Reh","Pflanzenfresser"],["Fuchs","Fleischfresser"],["Wolf","Fleischfresser"],["Katze","Fleischfresser"],["Igel","frisst Insekten, Würmer und Schnecken"],["Schwein","Allesfresser"],["Bär","Allesfresser"]];
const gFressen = () => { const f=pick(FRESSEN); return MCL("Was frisst das Tier „"+f[0]+"“?", f[1], FRESSEN.map(x => x[1]), f[0]+": "+f[1]+"."); };
const ZAEHNE = [["Schneidezähne","abbeißen"],["Eckzähne","festhalten und reißen"],["Backenzähne","kauen und zermahlen"]];
const gZahn = () => { const z=pick(ZAEHNE); return MCL("Wozu brauchst du die "+z[0]+"?", "zum "+z[1].charAt(0).toUpperCase()+z[1].slice(1).replace(" und "," und "), ZAEHNE.map(x => "zum "+x[1].charAt(0).toUpperCase()+x[1].slice(1)), z[0]+": "+z[1]+"."); };
const PYRAMIDE = [["Wasser und ungesüßter Tee","ganz viel – unten in der Pyramide"],["Obst und Gemüse","viel"],["Brot, Nudeln, Kartoffeln","viel"],["Milch, Joghurt, Käse","jeden Tag ein wenig"],["Fleisch, Fisch, Eier","nicht zu oft"],["Süßigkeiten und Chips","ganz wenig – oben an der Spitze"]];
const gPyramide = () => { const p=pick(PYRAMIDE); return MCL("Wie viel soll man von „"+p[0]+"“ essen oder trinken?", p[1], uniq(PYRAMIDE.map(x => x[1])), "Ernährungspyramide: "+p[0]+" – "+p[1]+"."); };
const GEFUEHLE = [["Du bekommst ein tolles Geschenk.","Freude"],["Dein Lieblingsspielzeug geht kaputt.","Traurigkeit"],["Jemand nimmt dir einfach etwas weg.","Wut"],["Du hörst in der Nacht ein lautes Geräusch.","Angst"],["Du hast etwas Neues alleine geschafft.","Stolz"]];
const gGefuehl = () => { const g=pick(GEFUEHLE); return MCL("„"+g[0]+"“ Welches Gefühl passt?", g[1], GEFUEHLE.map(x => x[1]), "Gefühle darf man haben – wichtig ist, gut damit umzugehen."); };
const MONATE_JZ = [["Dezember","Winter"],["Jänner","Winter"],["Februar","Winter"],["März","Frühling"],["April","Frühling"],["Mai","Frühling"],["Juni","Sommer"],["Juli","Sommer"],["August","Sommer"],["September","Herbst"],["Oktober","Herbst"],["November","Herbst"]];
const gMonatJz = () => { const m=pick(MONATE_JZ.filter(x => ["Dezember","März","Juni","September"].indexOf(x[0])<0)); return MCL("In welcher Jahreszeit liegt der "+m[0]+"?", m[1], ["Frühling","Sommer","Herbst","Winter"], m[0]+" gehört zum "+m[1]+"."); };
const gKalender = () => { const t=pick([["Wie viele Monate hat ein Jahr?",12],["Wie viele Tage hat eine Woche?",7],["Wie viele Tage hat der Monat Jänner?",31],["Wie viele Stunden hat ein Tag?",24],["Wie viele Jahreszeiten gibt es?",4]]); return NUM(t[0], t[1], "Merke: "+t[1]+"."); };
const HIMMEL = [["Wo geht die Sonne auf?","Im Osten"],["Wo geht die Sonne unter?","Im Westen"],["Wo steht die Sonne zu Mittag?","Im Süden"],["Welche Himmelsrichtung ist auf Landkarten oben?","Norden"]];
const gHimmel = () => { const h=pick(HIMMEL); return MCL(h[0], h[1], ["Im Osten","Im Westen","Im Süden","Im Norden","Norden","Süden","Osten","Westen"].filter(x => (h[1].indexOf("Im")===0)===(x.indexOf("Im")===0)), h[1]+"."); };
const VERKEHRSMITTEL = [["fährt auf Schienen mitten durch die Stadt und hat eine Oberleitung","die Straßenbahn (Bim)"],["fährt unter der Erde","die U-Bahn"],["fährt auf der Straße und hat Haltestellen","der Bus"],["bringt dich weit weg, zum Beispiel nach Salzburg","der Zug"]];
const gVerkehrsmittel = () => { const v=pick(VERKEHRSMITTEL); return MCL("Welches Verkehrsmittel "+v[0]+"?", v[1], VERKEHRSMITTEL.map(x => x[1]), "Das ist "+v[1]+"."); };
const SCHWIMMT = [["ein Korken",true],["ein Stein",false],["ein Holzstück",true],["ein Nagel",false],["ein Blatt",true],["eine Münze",false],["ein Apfel",true],["ein Schlüssel",false]];
const gSchwimmt = () => { const s=pick(SCHWIMMT); return MC("Schwimmt "+s[0]+" im Wasser oder geht es unter?", s[1]?"Es schwimmt.":"Es geht unter.", [s[1]?"Es geht unter.":"Es schwimmt."], s[1]?"Leichte Dinge wie Holz und Kork schwimmen.":"Schwere, dichte Dinge wie Metall und Stein gehen unter."); };
const MAGNET = [["eine Büroklammer aus Eisen",true],["ein Radiergummi",false],["ein Eisennagel",true],["ein Holzlöffel",false],["ein Blatt Papier",false],["eine Schraube aus Eisen",true],["ein Glas",false]];
const gMagnet = () => { const m=pick(MAGNET); return MC("Zieht ein Magnet "+m[0]+" an?", m[1]?"Ja":"Nein", [m[1]?"Nein":"Ja"], "Magnete ziehen Dinge aus Eisen an. Holz, Papier, Glas und Plastik nicht."); };
const WASSER = [["Wasser wird im Gefrierfach zu …","Eis"],["Eis wird in der Sonne zu …","Wasser"],["Kochendes Wasser wird zu …","Wasserdampf"],["Wasserdampf an einem kalten Fenster wird zu …","Wassertropfen"]];
const gWasser = () => { const w=pick(WASSER); return MCL(w[0], w[1], WASSER.map(x => x[1]), "Wasser kann fest (Eis), flüssig oder gasförmig (Dampf) sein."); };

const WIEN = [["Wie heißt der große Fluss, der durch Wien fließt?","die Donau",["die Mur","der Inn","der Rhein"]],["Wie heißt die große Kirche mitten in Wien?","der Stephansdom",["der Petersdom","der Kölner Dom","die Hofburg"]],
 ["Wo stand früher der Kaiser im Sommer? Im Schloss …","Schönbrunn",["Neuschwanstein","Versailles","Belvedere"]],["Wie heißt das große Riesenrad im Wiener Prater?","das Wiener Riesenrad",["das London Eye","der Donauturm","die Hochschaubahn"]],
 ["Wie nennen die Wiener die Straßenbahn?","Bim",["Tram-Tram","Zügli","Schnecke"]],["Wien ist die Hauptstadt von …","Österreich",["Deutschland","Ungarn","der Schweiz"]]];
const gWien = () => { const w=pick(WIEN); return MC(w[0], w[1], w[2], "Wien: "+w[1]+"."); };
const PLAN = [["Was zeigt ein Plan?","einen Ort von oben gesehen",["eine Geschichte","ein Lied","das Wetter"]],["Was erklärt die Legende auf einem Plan?","was die Zeichen bedeuten",["wie spät es ist","wer den Plan gemalt hat","wie das Wetter wird"]],
 ["Was bedeutet auf vielen Plänen die Farbe Blau?","Wasser",["Wald","Straße","Häuser"]],["Was bedeutet auf vielen Plänen die Farbe Grün?","Wiese, Park oder Wald",["Wasser","Autobahn","Schule"]]];
const gPlan = () => { const w=pick(PLAN); return MC(w[0], w[1], w[2], "Plan: "+w[1]+"."); };
const GUTTUN = [["genug schlafen",true],["viel Wasser trinken",true],["draußen spielen und toben",true],["den ganzen Nachmittag fernsehen",false],["jeden Tag viele Süßigkeiten essen",false],["Zähne nicht putzen",false],["Obst als Jause essen",true]];
const gGuttun = () => { const g=pick(GUTTUN); return MC("Tut das deinem Körper gut: "+g[0]+"?", g[1]?"Ja":"Nein", [g[1]?"Nein":"Ja"], g[1]?"Das hält dich gesund.":"Das ist auf Dauer nicht gesund."); };
const FRUEHER = [["Womit hat man früher Wäsche gewaschen?","mit Waschbrett und Hand",["mit der Waschmaschine","mit dem Handy","gar nicht"]],["Wie hat man früher Briefe verschickt?","mit der Post – Briefe dauerten Tage",["per E-Mail","per Handy","per Fax in jedem Haus"]],
 ["Womit hat man früher Licht gemacht?","mit Kerzen und Öllampen",["mit LED-Lampen","mit Taschenlampen-Apps","mit Neonröhren"]],["Wie sind Menschen früher weit gereist?","mit Pferd und Kutsche",["mit dem Flugzeug","mit dem E-Scooter","mit der U-Bahn"]]];
const gFrueher = () => { const f=pick(FRUEHER); return MC(f[0], f[1], f[2], "Früher: "+f[1]+"."); };
const FORSCH = [["Was macht man bei einem Versuch zuerst?","eine Vermutung aufstellen",["das Ergebnis aufschreiben","aufräumen","nach Hause gehen"]],["Was macht man nach dem Ausprobieren?","genau beobachten und aufschreiben",["alles wegwerfen","sofort aufhören","raten"]],
 ["Bei welcher Temperatur friert Wasser?","bei 0 Grad",["bei 100 Grad","bei 50 Grad","bei 20 Grad"]],["Bei welcher Temperatur kocht Wasser?","bei 100 Grad",["bei 0 Grad","bei 37 Grad","bei 10 Grad"]]];
const gForsch = () => { const f=pick(FORSCH); return MC(f[0], f[1], f[2], f[1]+"."); };

const DATA = [
{id:"deutsch", name:"Deutsch, Lesen, Schreiben", short:["Deutsch"], note:NOTE,
 books:[{t:"Sprach- und Lesebuch der Schule (2. Klasse)", d:"z. B. federleicht 2, Lesestern 2 – bei der Prüfungsschule fragen"}],
 tb:[
  {id:"lesen", title:"Lesen", items:[
    "Kurze Texte flüssig vorlesen",
    "Fragen zum Text beantworten",
    "Die wichtigsten Personen und den Ablauf einer Geschichte wiedergeben",
    "Anleitungen lesen und befolgen"],
   tip:"Jeden Tag 10 bis 15 Minuten lesen. Danach in zwei Sätzen erzählen, worum es ging.",
   sets:[
    {txt:"Paul wohnt in Wien. Jeden Morgen fährt er mit der Straßenbahn zur Schule. Heute ist die Straßenbahn sehr voll. Eine alte Frau steigt ein. Paul steht auf und bietet ihr seinen Platz an. Die Frau lächelt und sagt: „Danke, du bist aber nett!“",
     qs:[MC("Wo wohnt Paul?","In Wien",["In Graz","In Salzburg","Auf dem Land"],"Im ersten Satz steht: Paul wohnt in Wien."),
      MC("Womit fährt Paul zur Schule?","Mit der Straßenbahn",["Mit dem Bus","Mit dem Rad","Mit dem Auto"],"Er fährt mit der Straßenbahn."),
      MC("Wie ist die Straßenbahn heute?","Sehr voll",["Ganz leer","Kaputt","Zu spät"],"Heute ist die Straßenbahn sehr voll."),
      MC("Was macht Paul, als die alte Frau einsteigt?","Er bietet ihr seinen Platz an.",["Er schaut aus dem Fenster.","Er steigt aus.","Er liest ein Buch."],"Paul steht auf und bietet ihr seinen Platz an."),
      MC("Wie findet die Frau Paul?","Nett",["Frech","Laut","Langweilig"],"Sie sagt: Du bist aber nett!")]},
    {txt:"Der Maulwurf lebt unter der Erde. Mit seinen großen Grabschaufeln gräbt er lange Gänge. Er kann fast nichts sehen, aber sehr gut riechen und fühlen. Er frisst Regenwürmer und Käferlarven. Die Erdhaufen auf der Wiese zeigen, wo ein Maulwurf wohnt.",
     qs:[MC("Wo lebt der Maulwurf?","Unter der Erde",["Auf Bäumen","Im Wasser","In einem Nest"],"Der Maulwurf lebt unter der Erde."),
      MC("Womit gräbt er seine Gänge?","Mit seinen Grabschaufeln",["Mit der Nase","Mit dem Schwanz","Mit den Zähnen"],"Er hat große Grabschaufeln."),
      MC("Was kann der Maulwurf schlecht?","Sehen",["Riechen","Fühlen","Graben"],"Er kann fast nichts sehen."),
      MC("Was frisst der Maulwurf?","Regenwürmer und Käferlarven",["Gras und Blumen","Nüsse","Fische"],"Er frisst Regenwürmer und Käferlarven."),
      MC("Woran erkennt man, dass ein Maulwurf in der Wiese wohnt?","An den Erdhaufen",["An Löchern in Bäumen","An Federn","An Spuren im Schnee"],"Die Erdhaufen zeigen, wo ein Maulwurf wohnt.")]},
    {txt:"So pflanzt du Kresse: Lege ein Stück Küchenpapier auf einen Teller. Mach es mit Wasser nass. Streue die Kressesamen darauf. Stell den Teller ans Fenster. Halte das Papier jeden Tag feucht. Nach einer Woche kannst du die Kresse schneiden und aufs Brot legen.",
     qs:[MC("Was für ein Text ist das?","Eine Anleitung",["Ein Märchen","Ein Gedicht","Ein Brief"],"Der Text sagt Schritt für Schritt, was man tun soll."),
      MC("Was legst du zuerst auf den Teller?","Küchenpapier",["Erde","Samen","Wasser"],"Zuerst kommt ein Stück Küchenpapier auf den Teller."),
      MC("Wohin stellst du den Teller?","Ans Fenster",["In den Kühlschrank","In den Keller","Unter das Bett"],"Kresse braucht Licht."),
      MC("Was musst du jeden Tag tun?","Das Papier feucht halten",["Die Samen umdrehen","Den Teller waschen","Neue Samen streuen"],"Halte das Papier jeden Tag feucht."),
      MC("Wann kannst du die Kresse schneiden?","Nach einer Woche",["Nach einer Stunde","Nach einem Jahr","Sofort"],"Nach einer Woche.")]}
   ]},
  {id:"schreiben", title:"Texte schreiben", items:[
    "Eine kurze Geschichte mit Anfang, Mitte und Schluss schreiben",
    "Treffende Zeitwörter und Wiewörter verwenden",
    "Abwechslungsreiche Satzanfänge finden",
    "Einen kurzen Brief oder eine Karte schreiben",
    "Satzzeichen richtig setzen"],
   tip:"Zu einem Bild drei bis fünf Sätze schreiben und gemeinsam verbessern.",
   pool:[gSatzzeichen, gVerbGenau, gReiheWort, gBrief]},
  {id:"rechtschreibung", title:"Rechtschreiben", items:[
    "Namenwörter und Satzanfänge großschreiben",
    "Doppelte Mitlaute nach kurzem Selbstlaut (Mutter, Sonne)",
    "Wörter mit ie, ck und tz",
    "Am Wortende verlängern: Hund – Hunde",
    "Wörter nach dem ABC ordnen"],
   tip:"Jeden Tag fünf Wörter: anschauen, abdecken, schreiben, vergleichen.",
   pool:[gRS, gAuslaut, gGross, gABC]},
  {id:"sprache", title:"Sprache untersuchen", items:[
    "Namenwörter, Zeitwörter und Wiewörter unterscheiden",
    "Einzahl und Mehrzahl bilden",
    "Den richtigen Begleiter finden",
    "Zeitwörter passend verändern (ich gehe, er geht)",
    "Zusammengesetzte Namenwörter bilden",
    "Gegenteile finden"],
   tip:"Wörter-Detektiv: In einem kurzen Text alle Namenwörter blau, alle Zeitwörter rot unterstreichen.",
   pool:[gWortart, gMehrzahl, gArtikel, gVerbForm, gZusammen, gGegenteil]}
 ]},
{id:"mathe", name:"Mathematik", short:["Mathematik"], note:NOTE,
 books:[{t:"Mathematikbuch der Schule (2. Klasse)", d:"z. B. Alles klar! 2, Mathe-Detektive 2 – bei der Prüfungsschule fragen"}],
 tb:[
  {id:"zahlen", title:"Zahlen bis 100", items:[
    "Zahlen bis 100 lesen, schreiben und ordnen",
    "Zehner und Einer bestimmen",
    "Zahlen vergleichen und am Zahlenstrahl finden",
    "Gerade und ungerade Zahlen erkennen",
    "Auf den nächsten Zehner und auf 100 ergänzen"],
   tip:"Ein Hunderterfeld aufhängen und Zahlen darauf suchen.",
   pool:[g2Groesser, g2ZE, g2Nachbar, g2Gerade, g2Hunderter]},
  {id:"plusminus", title:"Plus und Minus bis 100", items:[
    "Zehnerzahlen addieren und subtrahieren",
    "Einer dazuzählen und wegnehmen, auch über den Zehner",
    "Zweistellige Zahlen addieren und subtrahieren",
    "Die Probe mit der Umkehraufgabe machen"],
   tip:"Schrittweise rechnen: erst die Zehner, dann die Einer.",
   pool:[g2PlusZ, g2PlusE, g2PlusZE, g2Minus]},
  {id:"einmaleins", title:"Einmaleins", items:[
    "Malnehmen als wiederholtes Plus verstehen",
    "Die 2er-, 5er- und 10er-Reihe sicher können",
    "Alle Reihen des kleinen Einmaleins üben",
    "Teilen als gerechtes Verteilen verstehen",
    "Mal- und Geteiltaufgaben als Umkehraufgaben nutzen"],
   tip:"Jeden Tag eine Reihe vorwärts und rückwärts aufsagen – auch beim Stiegensteigen.",
   pool:[g2Malreihe, g2Mal, g2Geteilt, g2MalPlus, g2Verteilen]},
  {id:"groessen", title:"Geld, Zeit und Längen", items:[
    "Mit Euro und Cent rechnen (1 € = 100 ct)",
    "Wechselgeld berechnen",
    "Die Uhr auf Viertelstunden genau lesen",
    "Monate und Kalender kennen",
    "Längen in cm und m messen und umrechnen"],
   tip:"Mit dem Maßband Dinge in der Wohnung messen und aufschreiben.",
   pool:[g2Euro, g2Wechsel, g2Uhr, g2Minuten, g2Laenge, g2Einheit, g2Monat]},
  {id:"geometrie", title:"Geometrie", items:[
    "Flächen und Körper benennen",
    "Ecken, Kanten und Flächen zählen",
    "Spiegelgleiche (symmetrische) Figuren erkennen",
    "Mit dem Lineal gerade Linien zeichnen"],
   tip:"Mit einem Taschenspiegel Bilder und Buchstaben spiegeln.",
   pool:[g2Form, g2Koerper, g2WuerfelEcken, g2Symmetrie]},
  {id:"sachrechnen", title:"Sachaufgaben", items:[
    "Fragen, Rechnung und Antwort zu Sachaufgaben finden",
    "Malaufgaben im Alltag erkennen",
    "Mit Preisen rechnen",
    "Zahlenfolgen fortsetzen"],
   tip:"Beim Einkaufen gemeinsam überlegen, wie viel alles zusammen kostet.",
   pool:[g2Text, g2TextMal, g2Preis, g2Reihe]}
 ]},
{id:"sachunterricht", name:"Sachunterricht", short:["Sach-","unterricht"], note:NOTE,
 books:[{t:"Sachunterrichtsbuch der Schule (2. Klasse)", d:"z. B. Sonnenklar! 2 – bei der Prüfungsschule fragen"}],
 tb:[
  {id:"natur", title:"Tiere und Pflanzen", items:[
    "Wie Tiere den Winter verbringen",
    "Laubbäume und Nadelbäume unterscheiden",
    "Früchte und Samen von Bäumen kennen",
    "Pflanzenfresser, Fleischfresser und Allesfresser unterscheiden"],
   tip:"Im Herbst Blätter und Früchte sammeln, pressen und beschriften.",
   pool:[gWinter, gBaum, gFrucht, gFressen]},
  {id:"mensch", title:"Körper, Gesundheit und Gefühle", items:[
    "Die Aufgaben der Zähne kennen und richtig putzen",
    "Die Ernährungspyramide kennen",
    "Gefühle erkennen und benennen",
    "Wissen, was dem Körper guttut"],
   tip:"Eine Woche lang ein Ess-Tagebuch mit Smileys führen.",
   pool:[gZahn, gPyramide, gGefuehl, gGuttun]},
  {id:"zeit", title:"Zeit und Kalender", items:[
    "Die zwölf Monate der Reihe nach kennen",
    "Monate den Jahreszeiten zuordnen",
    "Den Kalender lesen",
    "Eigene Lebensgeschichte: früher – heute"],
   tip:"Einen Geburtstagskalender für die Familie gestalten.",
   pool:[g2Monat, gMonatJz, gKalender, gFrueher]},
  {id:"raum", title:"Wohnort und Orientierung", items:[
    "Die vier Himmelsrichtungen kennen",
    "Einen einfachen Plan lesen",
    "Öffentliche Verkehrsmittel in Wien kennen",
    "Den Schulweg und die Wohnadresse beschreiben"],
   tip:"Gemeinsam einen Plan vom eigenen Zimmer oder vom Schulweg zeichnen.",
   pool:[gHimmel, gVerkehrsmittel, gWien, gPlan]},
  {id:"technik", title:"Forschen und Entdecken", items:[
    "Ausprobieren, was schwimmt und was untergeht",
    "Mit Magneten experimentieren",
    "Wasser als Eis, Wasser und Dampf kennen",
    "Vermutungen aufstellen und überprüfen"],
   tip:"Ein kleines Forscherheft: Was vermute ich? Was ist passiert?",
   pool:[gSchwimmt, gMagnet, gWasser, gForsch]}
 ]},
{id:"englisch", name:"Englisch", short:["Englisch"], note:"Englisch ist in der Grundstufe I eine verbindliche Übung: Hören, Sprechen, Singen und Spielen stehen im Vordergrund.",
 books:[],
 tb:[
  {id:"hoeren", title:"Hören und Sprechen", items:[
    "Sich vorstellen: Name, Alter, Wohnort",
    "Sagen, was man mag und nicht mag",
    "Einfache Fragen stellen und beantworten",
    "Classroom English verstehen"],
   tip:"Mit Stofftieren englische Gespräche spielen: „Hello! What's your name?“",
   pool:[gEnSatz, gEnSatzRueck, enWort("tage","de"), enWort("zahlen","de")]},
  {id:"wortschatz", title:"Wortschatz", items:[
    "Kleidung, Wetter und Wochentage",
    "Zuhause und Zimmer",
    "Tiere, Essen und Familie",
    "Was man tun kann (run, jump, swim)"],
   tip:"Ein Bildwörterbuch selbst malen und beschriften.",
   pool:[enWort("kleidung","de"), enWort("wetter","de"), enWort("haus","de"), enWort("tun","de"), enWort("tiere","en"), enWort("essen","de"), gEnKategorie]}
 ]},
{id:"musik", name:"Musik und Bildnerische Erziehung", short:["Musik &","Kunst"], note:NOTE,
 books:[],
 tb:[
  {id:"musik-t", title:"Musik", items:[
    "Lieder singen und begleiten",
    "Instrumentengruppen kennen",
    "Notenwerte kennenlernen (ganze, halbe, Viertelnote)",
    "Musik hören und beschreiben"],
   tip:"Einmal pro Woche gemeinsam ein Lied singen und mit Rasseln begleiten.",
   pool:VS_MUSIK},
  {id:"kunst-t", title:"Bildnerische Erziehung", items:[
    "Farben mischen: Grundfarben und Mischfarben",
    "Verschiedene Maltechniken ausprobieren",
    "Collagen und Drucke gestalten",
    "Kunstwerke betrachten"],
   tip:"Ein Museum besuchen – viele Wiener Museen haben Kinderprogramme.",
   pool:VS_KUNST}
 ]},
VS_ORGA("2. Klasse","15 bis 25")
];
