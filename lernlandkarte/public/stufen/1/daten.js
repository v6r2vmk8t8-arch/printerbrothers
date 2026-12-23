/* 1. Schulstufe (Volksschule) – Rechen-Generatoren, Fächer, Teilbereiche und Quizfragen.
   Braucht ../vs-basis.js (Hilfsfunktionen, Wortlisten, Deutsch-/Englisch-Bausteine). */
const NOTE = "Die Quizfragen orientieren sich am üblichen Stoff der 1. Schulstufe, nicht an einzelnen Buchseiten. Bei jedem Versuch kommen andere Fragen. Kinder in der 1. Klasse lesen noch langsam – am besten liest ein Erwachsener die Fragen mit vor.";

/* ---------- Mathematik bis 20 ---------- */
const PUNKTE = n => "●".repeat(n);
const g1Zaehlen = () => { const n=ri(3,12); return NUM("Wie viele Punkte sind das? "+PUNKTE(n), n, "Zähle mit dem Finger mit: "+n+"."); };
const g1Groesser = () => { const a=ri(0,20); let b; do{ b=ri(0,20); }while(b===a); return MC("Welche Zahl ist größer?", String(Math.max(a,b)), [String(Math.min(a,b))], Math.max(a,b)+" ist größer als "+Math.min(a,b)+"."); };
const g1Nachbar = () => { const n=ri(1,19); return Math.random()<.5 ? NUM("Welche Zahl kommt nach "+n+"?", n+1, "Der Nachfolger ist um 1 größer.") : NUM("Welche Zahl kommt vor "+n+"?", n-1, "Der Vorgänger ist um 1 kleiner."); };
const g1Zerlegen = () => { const s=pick([5,6,7,8,9,10]), a=ri(0,s); return NUM(s+" = "+a+" + ?", s-a, a+" + "+(s-a)+" = "+s+"."); };
const g1ZehnerEiner = () => { const e=ri(0,9); return Math.random()<.5 ? NUM("1 Zehner und "+e+" Einer – welche Zahl ist das?", 10+e, "10 + "+e+" = "+(10+e)+".") : NUM("Wie viele Einer hat die Zahl "+(10+e)+"?", e, (10+e)+" = 1 Zehner und "+e+" Einer."); };
const g1Zwischen = () => { const a=ri(0,17); return NUM("Welche Zahl liegt zwischen "+a+" und "+(a+2)+"?", a+1, a+", "+(a+1)+", "+(a+2)+"."); };
const g1Plus10 = () => { const a=ri(0,9), b=ri(0,10-a); return NUM(a+" + "+b+" = ?", a+b, "Zähle von "+a+" aus "+b+" weiter."); };
const g1Minus10 = () => { const a=ri(1,10), b=ri(0,a); return NUM(a+" − "+b+" = ?", a-b, "Von "+a+" nimmst du "+b+" weg."); };
const g1Plus20 = () => { const a=ri(5,9), b=ri(11-a,9); return NUM(a+" + "+b+" = ?", a+b, "Erst bis 10 ergänzen: "+a+" + "+(10-a)+" = 10, dann noch "+(b-(10-a))+" dazu."); };
const g1Minus20 = () => { const a=ri(11,18), b=ri(a-9,9); return NUM(a+" − "+b+" = ?", a-b, "Erst bis 10: "+a+" − "+(a-10)+" = 10, dann noch "+(b-(a-10))+" weg."); };
const g1Ohne = () => { const z=ri(0,8), a=10+z, b=ri(1,9-z); return Math.random()<.5 ? NUM(a+" + "+b+" = ?", a+b, "Nur die Einer rechnen: "+z+" + "+b+".") : NUM((a+b)+" − "+b+" = ?", a, "Nur die Einer rechnen."); };
const g1Ergaenze = () => { const z=pick([10,20]), a=ri(z-9,z-1); return NUM(a+" + ? = "+z, z-a, a+" + "+(z-a)+" = "+z+"."); };
const g1Doppel = () => { const a=ri(1,10); return Math.random()<.5 ? NUM(a+" + "+a+" = ?", 2*a, "Verdoppeln: "+a+" + "+a+".") : NUM("Die Hälfte von "+(2*a)+" ist …", a, a+" + "+a+" = "+(2*a)+"."); };
const g1Form = () => { const f=pick([["drei Ecken und drei Seiten","Dreieck"],["vier gleich lange Seiten und vier Ecken","Quadrat"],["keine Ecken und ist ganz rund","Kreis"],["vier Ecken, zwei lange und zwei kurze Seiten","Rechteck"]]); return MCL("Welche Form hat "+f[0]+"?", f[1], ["Dreieck","Quadrat","Kreis","Rechteck"], "Das ist ein "+f[1]+"."); };
const g1Ecken = () => { const f=pick([["ein Dreieck",3],["ein Quadrat",4],["ein Rechteck",4],["ein Kreis",0]]); return NUM("Wie viele Ecken hat "+f[0]+"?", f[1], f[0]+" hat "+f[1]+" Ecken."); };
const g1Koerper = () => { const k=pick([["Ein Ball","Kugel"],["Ein Spielwürfel","Würfel"],["Eine Schachtel","Quader"],["Eine Dose","Zylinder"]]); return MCL("Welche Form hat "+k[0].replace(/^E/,"e")+"?", k[1], ["Kugel","Würfel","Quader","Zylinder"], k[0]+" hat die Form "+(k[1]==="Kugel"?"einer Kugel":k[1]==="Zylinder"?"eines Zylinders":k[1]==="Quader"?"eines Quaders":"eines Würfels")+"."); };
const g1Lage = () => { const l=pick([["auf","Die Katze sitzt auf dem Tisch."],["unter","Der Hund liegt unter dem Tisch."],["neben","Der Ball liegt neben dem Stuhl."],["in","Die Maus sitzt in der Schachtel."],["hinter","Das Kind versteckt sich hinter dem Baum."],["vor","Das Auto steht vor dem Haus."]]); return MCL("„"+l[1]+"“ Welches Lagewort kommt vor?", l[0], ["auf","unter","neben","in","hinter","vor"], "Das Lagewort ist „"+l[0]+"“."); };
const g1LinksRechts = () => { const r=pick([["Mit welcher Hand schreiben die meisten Kinder?","rechts",["links","oben","unten"],"Die meisten schreiben mit rechts – manche aber auch mit links, beides ist gut."],["Wo ist im Zimmer die Decke?","oben",["unten","links","rechts"],"Die Decke ist oben, der Boden unten."],["Wo stehen deine Füße?","unten",["oben","links","vorne"],"Die Füße sind unten."]]); return MC(r[0], r[1], r[2], r[3]); };
const g1Geld = () => { const a=pick([1,2,5]), b=pick([1,2,5,10]); return NUM("Du hast "+(a>=5?"einen ":"eine ")+a+"-€-"+(a>=5?"Schein":"Münze")+" und "+(b>=5?"einen ":"eine ")+b+"-€-"+(b>=5?"Schein":"Münze")+". Wie viel Euro sind das?", a+b, a+" € + "+b+" € = "+(a+b)+" €.", "€"); };
const g1Muenze = () => MCL("Welches Geld gibt es wirklich?", pick(["1-€-Münze","2-€-Münze","5-€-Schein","10-€-Schein","20-€-Schein","50-Cent-Münze"]), ["3-€-Münze","4-€-Schein","7-€-Münze","15-€-Schein","6-€-Münze"], "Münzen: 1, 2, 5, 10, 20, 50 Cent, 1 € und 2 €. Scheine: 5, 10, 20, 50, 100 € …");
const g1Uhr = () => { const h=ri(1,12); return Math.random()<.6 ? NUM("Der kleine Zeiger zeigt auf die "+h+", der große Zeiger auf die 12. Wie viel Uhr ist es?", h, "Der große Zeiger oben auf der 12 heißt: volle Stunde – "+h+" Uhr.", "Uhr") : MC("Es ist halb "+(h===12?1:h+1)+". Wohin zeigt der große Zeiger?", "Auf die 6", ["Auf die 12","Auf die 3","Auf die 9"], "Bei „halb“ zeigt der große Zeiger nach unten auf die 6."); };
const g1Tage = () => { const T=["Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag","Sonntag"], i=ri(0,6); return MCL("Welcher Tag kommt nach "+T[i]+"?", T[(i+1)%7], T.filter(x => x!==T[i]), "Die Woche: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag."); };
const g1Laenger = () => { const p=pick([["ein Bleistift","ein Bus"],["eine Ameise","ein Hund"],["ein Radiergummi","ein Tisch"],["eine Maus","ein Elefant"],["ein Löffel","ein Bett"]]); return MC("Was ist länger?", p[1].replace(/^ein(e)? /,"").replace(/^./,c => c.toUpperCase()), [p[0].replace(/^ein(e)? /,"").replace(/^./,c => c.toUpperCase())], "Vergleiche die Länge."); };
const g1TextPlus = () => { const n=KNAME(), a=ri(2,9), b=ri(1,9); return NUM(n+" hat "+a+" Murmeln. "+n+" bekommt "+b+" dazu. Wie viele Murmeln sind es jetzt?", a+b, a+" + "+b+" = "+(a+b)+"."); };
const g1TextMinus = () => { const a=ri(6,15), b=ri(1,5); return NUM("Auf dem Baum sitzen "+a+" Vögel. "+b+" fliegen weg. Wie viele bleiben sitzen?", a-b, a+" − "+b+" = "+(a-b)+"."); };
const g1Mehr = () => { const a=ri(5,12), b=ri(1,a-1); return NUM("Anna hat "+a+" Sticker, Tom hat "+b+". Wie viele hat Anna mehr?", a-b, a+" − "+b+" = "+(a-b)+"."); };
const g1Reihe = () => { const s=pick([1,2,5]), a=ri(0,4)*s; return NUM("Wie geht es weiter? "+a+", "+(a+s)+", "+(a+2*s)+", "+(a+3*s)+", …", a+4*s, "Immer "+s+" mehr."); };
const g1Muster = () => { const m=pick([["●","▲"],["★","■"],["◆","●"]]); return MC("Wie geht das Muster weiter? "+m[0]+" "+m[1]+" "+m[0]+" "+m[1]+" "+m[0]+" …", m[1], [m[0],"✿","♥"], "Das Muster wechselt immer ab."); };

/* ---------- Sachunterricht: Tabellen ---------- */
/* Tier, Junges, Wo es lebt */
const TIERE1 = [["Kuh","Kalb","Bauernhof"],["Pferd","Fohlen","Bauernhof"],["Schaf","Lamm","Bauernhof"],["Schwein","Ferkel","Bauernhof"],["Huhn","Küken","Bauernhof"],
 ["Hund","Welpe","Haus"],["Katze","Kätzchen","Haus"],["Reh","Kitz","Wald"],["Fuchs","Welpe","Wald"],["Frosch","Kaulquappe","Teich"],["Ente","Küken","Teich"],["Eichhörnchen","Junges","Wald"]];
const gTierJunges = () => { const J=TIERE1.filter(x => x[1]!=="Junges"), t=pick(J); return MCL("Tier: "+t[0]+". Wie heißt das Tierkind?", t[1], J.map(x => x[1]), "Das Junge heißt "+t[1]+"."); };
const gTierOrt = () => { const t=pick(TIERE1.filter(x => x[2]!=="Haus")); return MCL("Wo lebt das Tier „"+t[0]+"“ meistens?", t[2]==="Teich"?"Am Teich":t[2]==="Wald"?"Im Wald":"Auf dem Bauernhof", ["Am Teich","Im Wald","Auf dem Bauernhof","In der Wüste"], t[0]+": "+t[2]+"."); };
const gTierBeine = () => { const t=pick([["ein Hund",4],["ein Vogel",2],["eine Spinne",8],["ein Käfer",6],["eine Kuh",4],["ein Huhn",2],["eine Ameise",6],["ein Fisch",0]]); return NUM("Wie viele Beine hat "+t[0]+"?", t[1], t[0]+" hat "+t[1]+" Beine."); };
const SINNE = [["sehen","Augen"],["hören","Ohren"],["riechen","Nase"],["schmecken","Zunge"],["fühlen","Haut"]];
const gSinn = () => { const s=pick(SINNE), mit=w => (w==="Augen"||w==="Ohren"?"den ":"der ")+w;
  return Math.random()<.5 ? MCL("Womit kannst du "+s[0]+"?", "Mit "+mit(s[1]), SINNE.map(x => "Mit "+mit(x[1])), "Mit "+mit(s[1])+" kannst du "+s[0]+".")
                          : MCL("Was kannst du mit "+mit(s[1])+"?", s[0], SINNE.map(x => x[0]), "Mit "+mit(s[1])+" kannst du "+s[0]+"."); };
const GESUND = [["Apfel","Gummibärchen"],["Karotte","Chips"],["Wasser","Limonade"],["Vollkornbrot","Kuchen"],["Banane","Schokolade"],["Gurke","Pommes"],["Joghurt","Eis"]];
const gGesund = () => { const p=pick(GESUND); return MC("Was ist gesünder?", p[0], [p[1]], p[0]+" gibt dir Kraft und Vitamine. "+p[1]+" ist eine Nascherei für zwischendurch."); };
const JZ = [["Frühling","Die ersten Blumen blühen und Vögel bauen Nester."],["Sommer","Es ist heiß, wir gehen baden."],["Herbst","Die Blätter werden bunt und fallen ab."],["Winter","Es ist kalt, vielleicht schneit es."]];
const gJahreszeit = () => { const j=pick(JZ); return MCL("„"+j[1]+"“ Welche Jahreszeit ist das?", j[0], JZ.map(x => x[0]), j[0]+"."); };
const gJzFolge = () => { const i=ri(0,3); return MCL("Welche Jahreszeit kommt nach dem "+JZ[i][0]+"?", JZ[(i+1)%4][0], JZ.map(x => x[0]), "Frühling, Sommer, Herbst, Winter – dann wieder Frühling."); };
const gTageszeit = () => { const t=pick([["Du frühstückst und gehst in die Schule.","Am Morgen"],["Du isst zu Mittag.","Zu Mittag"],["Du putzt die Zähne und gehst schlafen.","Am Abend"],["Es ist dunkel, die meisten Menschen schlafen.","In der Nacht"]]); return MCL("„"+t[0]+"“ Wann ist das meistens?", t[1], ["Am Morgen","Zu Mittag","Am Abend","In der Nacht"], t[1]+"."); };
const BERUFE = [["löscht Brände","Feuerwehrfrau / Feuerwehrmann"],["hilft kranken Menschen","Ärztin / Arzt"],["backt Brot und Semmeln","Bäckerin / Bäcker"],["bringt Briefe und Pakete","Briefträgerin / Briefträger"],["unterrichtet Kinder","Lehrerin / Lehrer"],["passt auf den Verkehr auf","Polizistin / Polizist"],["schneidet Haare","Friseurin / Friseur"],["pflegt kranke Tiere","Tierärztin / Tierarzt"]];
const gBeruf = () => { const b=pick(BERUFE); return MCL("Wer "+b[0]+"?", b[1], BERUFE.map(x => x[1]), "Das macht: "+b[1]+"."); };

const PFLANZE = [["Wurzel","hält die Pflanze in der Erde fest und trinkt Wasser"],["Stängel","trägt Blätter und Blüte"],["Blatt","fängt das Sonnenlicht ein"],["Blüte","lockt Bienen an, daraus wird die Frucht"]];
const gPflanze = () => { const t=pick(PFLANZE); return MCL("Welcher Teil der Pflanze "+t[1]+"?", t[0], PFLANZE.map(x => x[0]), t[0]+": "+t[1]+"."); };
const KOERPER = [["kauen","Zähne"],["gehen","Beine"],["greifen","Hände"],["atmen","Lunge"],["denken","Gehirn"],["hören","Ohren"]];
const gKoerper = () => { const k=pick(KOERPER); return MCL("Was brauchst du vor allem zum "+k[0].charAt(0).toUpperCase()+k[0].slice(1)+"?", k[1], KOERPER.map(x => x[1]), "Zum "+k[0].charAt(0).toUpperCase()+k[0].slice(1)+" brauchst du: "+k[1]+"."); };
const gKoerperZahl = () => { const k=pick([["Augen",2],["Ohren",2],["Finger an beiden Händen",10],["Zehen an beiden Füßen",10],["Nasen",1],["Daumen",2]]); return NUM("Wie viele "+k[0]+" hast du?", k[1], "Du hast "+k[1]+" "+k[0]+"."); };
const FAMILIE = [["Die Mutter deiner Mutter ist deine …","Oma"],["Der Vater deines Vaters ist dein …","Opa"],["Der Bruder deiner Mama ist dein …","Onkel"],["Die Schwester deines Papas ist deine …","Tante"],["Das Kind deines Onkels ist dein Cousin oder deine …","Cousine"],["Der Sohn deiner Eltern ist dein …","Bruder"]];
const gFamilie = () => { const f=pick(FAMILIE); return MCL(f[0], f[1], FAMILIE.map(x => x[1]), f[1]+"."); };
const FESTE = [["Dezember","Weihnachten"],["Februar","Fasching"],["März oder April","Ostern"],["Oktober (31.)","Halloween"],["November (11.)","Martinsfest"]];
const REGELN = [["Wir helfen einander.",true],["Wir lassen andere ausreden.",true],["Wir räumen unseren Platz auf.",true],["Wir sagen bitte und danke.",true],["Wir nehmen anderen Sachen weg.",false],["Wir lachen andere aus.",false],["Wir schreien in der Klasse herum.",false],["Wir schubsen beim Anstellen.",false]];
const gRegel = () => { const r=pick(REGELN); return MC("„"+r[0]+"“ Ist das eine gute Regel?", r[1]?"Ja, das ist eine gute Regel.":"Nein, so etwas tun wir nicht.", [r[1]?"Nein, so etwas tun wir nicht.":"Ja, das ist eine gute Regel."], r[1]?"So geht es allen gut.":"Das tut anderen weh oder stört."); };
const gFest = () => { const f=pick(FESTE); return MCL("Welches Fest feiern wir im "+f[0]+"?", f[1], FESTE.map(x => x[1]), f[1]+" ist im "+f[0]+"."); };

const DATA = [
{id:"deutsch", name:"Deutsch, Lesen, Schreiben", short:["Deutsch"], note:NOTE,
 books:[{t:"Fibel bzw. Leselehrgang der Schule", d:"z. B. Lesen in Silben, Zebra, Mimi die Lesemaus – bei der Prüfungsschule fragen"}],
 tb:[
  {id:"laute", title:"Buchstaben und Laute", items:[
    "Alle Buchstaben kennen – groß und klein",
    "Laute am Wortanfang, in der Mitte und am Ende hören",
    "Wörter in Silben klatschen",
    "Reimwörter finden",
    "Das ABC aufsagen"],
   tip:"Jeden Tag ein Buchstaben-Spiel: „Ich sehe was, das beginnt mit M …“.",
   pool:[gAnlaut, gSilben, gReim, gABC]},
  {id:"lesen", title:"Lesen lernen", items:[
    "Laute zu Silben und Wörtern verbinden",
    "Kurze Wörter und Sätze lesen",
    "Einen kurzen Text lesen und verstehen",
    "Einfache Fragen zu einem Text beantworten"],
   tip:"Jeden Tag 10 Minuten gemeinsam lesen – abwechselnd ein Satz du, ein Satz ich.",
   sets:[
    {txt:"Das ist Tim. Tim hat einen Hund. Der Hund heißt Bello. Bello ist braun. Tim und Bello laufen in den Park. Dort spielen sie mit einem roten Ball.",
     qs:[MC("Wie heißt der Hund?","Bello",["Tim","Bruno","Max"],"Der Hund heißt Bello."),
      MC("Welche Farbe hat Bello?","braun",["schwarz","weiß","rot"],"Bello ist braun."),
      MC("Wohin laufen Tim und Bello?","In den Park",["In die Schule","Nach Hause","In den Wald"],"Sie laufen in den Park."),
      MC("Womit spielen sie?","Mit einem Ball",["Mit einem Stock","Mit einer Puppe","Mit einem Auto"],"Sie spielen mit einem roten Ball."),
      MC("Welche Farbe hat der Ball?","rot",["blau","gelb","braun"],"Ein roter Ball.")]},
    {txt:"Lisa hat heute Geburtstag. Sie wird sieben Jahre alt. Mama backt einen Schokokuchen. Oma bringt ein Geschenk. Im Paket ist ein kleiner Teddy. Lisa freut sich sehr.",
     qs:[MC("Wer hat Geburtstag?","Lisa",["Mama","Oma","Tim"],"Lisa hat Geburtstag."),
      NUM("Wie alt wird Lisa?",7,"Sie wird sieben Jahre alt."),
      MC("Was backt Mama?","Einen Schokokuchen",["Kekse","Brot","Pizza"],"Mama backt einen Schokokuchen."),
      MC("Wer bringt ein Geschenk?","Oma",["Opa","Papa","Tim"],"Oma bringt ein Geschenk."),
      MC("Was ist im Paket?","Ein Teddy",["Ein Ball","Ein Buch","Ein Fahrrad"],"Im Paket ist ein kleiner Teddy.")]},
    {txt:"Im Garten steht ein großer Apfelbaum. Auf dem Baum sitzt ein Vogel. Er singt ein Lied. Unter dem Baum schläft eine Katze. Plötzlich fällt ein Apfel herunter. Die Katze springt erschrocken auf.",
     qs:[MC("Was steht im Garten?","Ein Apfelbaum",["Ein Haus","Ein Zaun","Ein Birnbaum"],"Ein großer Apfelbaum."),
      MC("Wer sitzt auf dem Baum?","Ein Vogel",["Eine Katze","Ein Hund","Ein Kind"],"Auf dem Baum sitzt ein Vogel."),
      MC("Was macht der Vogel?","Er singt.",["Er schläft.","Er frisst.","Er fliegt weg."],"Er singt ein Lied."),
      MC("Wo schläft die Katze?","Unter dem Baum",["Auf dem Baum","Im Haus","Im Korb"],"Unter dem Baum schläft eine Katze."),
      MC("Warum springt die Katze auf?","Ein Apfel fällt herunter.",["Der Vogel singt zu laut.","Es regnet.","Ein Hund bellt."],"Plötzlich fällt ein Apfel herunter.")]}
   ]},
  {id:"woerter", title:"Wörter und Sätze", items:[
    "Namenwörter (Nomen) großschreiben",
    "Den Begleiter der, die, das finden",
    "Gegenteile kennen",
    "Am Satzende Punkt, Fragezeichen oder Rufzeichen setzen",
    "Den Satzanfang großschreiben"],
   tip:"Gegenstände im Zimmer zeigen und den Begleiter sagen: der Tisch, die Lampe, das Bett.",
   pool:[gGross, gArtikel, gGegenteil, gSatzzeichen]},
  {id:"sprechen", title:"Sprechen und Zuhören", items:[
    "Deutlich und in ganzen Sätzen sprechen",
    "Von einem Erlebnis der Reihe nach erzählen",
    "Zuhören und andere ausreden lassen",
    "Ein kurzes Gedicht oder Lied auswendig lernen"],
   tip:"Beim Abendessen erzählt jede und jeder eine Sache vom Tag. Erzählen und Aufsagen kann das Quiz nicht prüfen.",
   pool:[
    MC("Jemand anderer spricht gerade. Was tust du?","Ich höre zu und warte.",["Ich rede einfach dazwischen.","Ich singe laut.","Ich gehe weg."],"Andere ausreden lassen ist eine wichtige Gesprächsregel."),
    MC("Du möchtest in der Klasse etwas sagen. Was tust du?","Ich zeige auf.",["Ich rufe laut.","Ich stehe auf und gehe nach vorne.","Ich klopfe auf den Tisch."],"Aufzeigen und warten, bis du dran bist."),
    MC("Wie bittest du höflich um einen Stift?","Gibst du mir bitte den Stift?",["Stift her!","Gib!","Ich will den Stift!"],"Mit „bitte“ klingt es freundlich."),
    MC("Jemand schenkt dir etwas. Was sagst du?","Danke!",["Bitte!","Tschüss!","Was?"],"Für ein Geschenk bedankt man sich."),
    MC("Wie begrüßt du die Lehrerin am Morgen?","Guten Morgen!",["Gute Nacht!","Tschüss!","Mahlzeit!"],"Am Morgen sagt man „Guten Morgen“."),
    MC("Was sagst du, wenn du jemanden aus Versehen anrempelst?","Entschuldigung!",["Danke!","Hallo!","Gute Nacht!"],"Für ein Missgeschick entschuldigt man sich."),
    MC("Wie sprichst du, damit dich alle verstehen?","Laut und deutlich",["Ganz leise","Mit vollem Mund","Ganz schnell"],"Laut und deutlich sprechen."),
    MC("Wo schaust du hin, wenn jemand mit dir spricht?","Zu der Person",["Aus dem Fenster","Auf den Boden","Auf das Handy"],"So zeigst du, dass du zuhörst."),
    MC("Was erzählst du zuerst, wenn du von einem Ausflug berichtest?","Wohin und mit wem du gefahren bist",["Wie es aufgehört hat","Was du morgen machst","Gar nichts"],"Zuerst kommt der Anfang."),
    MC("Welches Wort hilft beim Erzählen der Reihe nach?","zuerst",["warum","vielleicht","nein"],"Zuerst – dann – zum Schluss."),
    MC("Welches Wort sagt, dass etwas am Ende passiert ist?","zum Schluss",["zuerst","am Anfang","vorher"],"Zum Schluss = am Ende."),
    MC("Du hast eine Frage nicht verstanden. Was tust du?","Ich frage noch einmal nach.",["Ich sage nichts.","Ich weine.","Ich rate einfach."],"Nachfragen ist immer erlaubt."),
    MC("Wie verabschiedest du dich?","Auf Wiedersehen!",["Guten Morgen!","Hallo!","Bitte!"],"Beim Gehen sagt man „Auf Wiedersehen“ oder „Tschüss“."),
    MC("Ein Kind ist traurig. Was kannst du sagen?","Was ist los? Kann ich dir helfen?",["Selber schuld!","Das ist mir egal.","Hör auf!"],"Freundliche Worte trösten."),
    MC("Was gehört zu einem Gespräch?","Sprechen und Zuhören",["Nur Sprechen","Nur Zuhören","Nur Lachen"],"Bei einem Gespräch wechseln sich alle ab."),
    MC("Wie sagst du freundlich, dass du nicht mitspielen willst?","Nein danke, ich möchte jetzt lieber malen.",["Geh weg!","Lass mich!","Ihr seid blöd!"],"Auch ein Nein kann freundlich sein."),
    MC("Was machst du beim Aufsagen eines Gedichts?","Langsam und deutlich sprechen",["So schnell wie möglich sprechen","Flüstern","Lachen"],"So versteht man jedes Wort."),
    MC("Am Telefon meldest du dich so:","Hallo, hier ist "+"Lena.",["Was?","Wer stört?","Hm?"],"Man sagt seinen Namen."),
    MC("Ein Freund erzählt etwas Lustiges. Was zeigt, dass du zuhörst?","Ich lache mit und frage nach.",["Ich schaue weg.","Ich rede über etwas anderes.","Ich gehe weg."],"Nachfragen zeigt Interesse."),
    MC("Wann sagt man „Gute Nacht“?","Vor dem Schlafengehen",["Am Morgen","Zu Mittag","In der Pause"],"„Gute Nacht“ sagt man am Abend.")]}
 ]},
{id:"mathe", name:"Mathematik", short:["Mathematik"], note:NOTE,
 books:[{t:"Mathematikbuch der Schule (1. Klasse)", d:"z. B. Alles klar! 1, Mathe-Detektive 1 – bei der Prüfungsschule fragen"}],
 tb:[
  {id:"zahlen", title:"Zahlen bis 20", items:[
    "Mengen zählen und Zahlen bis 20 lesen und schreiben",
    "Zahlen vergleichen: größer, kleiner, gleich",
    "Vorgänger und Nachfolger finden",
    "Zahlen zerlegen (z. B. 7 = 3 + 4)",
    "Zehner und Einer erkennen"],
   tip:"Mit Würfeln, Muggelsteinen oder Fingern zählen – Mengen sehen hilft beim Rechnen.",
   pool:[g1Zaehlen, g1Groesser, g1Nachbar, g1Zerlegen, g1ZehnerEiner, g1Zwischen]},
  {id:"plusminus", title:"Plus und Minus", items:[
    "Plus- und Minusaufgaben bis 10 sicher rechnen",
    "Rechnen bis 20 ohne Zehnerübergang",
    "Rechnen bis 20 mit Zehnerübergang",
    "Ergänzen auf 10 und 20",
    "Verdoppeln und halbieren"],
   tip:"Die Zerlegungen der 10 auswendig können (1 + 9, 2 + 8 …) – das hilft beim Zehnerübergang.",
   pool:[g1Plus10, g1Minus10, g1Ohne, g1Plus20, g1Minus20, g1Ergaenze, g1Doppel]},
  {id:"geometrie", title:"Formen und Lage", items:[
    "Kreis, Dreieck, Quadrat und Rechteck erkennen",
    "Kugel, Würfel, Quader und Zylinder erkennen",
    "Lagewörter: oben, unten, links, rechts, auf, unter, neben",
    "Muster legen und fortsetzen"],
   tip:"Im Zimmer Formen suchen: Wo ist ein Kreis, wo ein Rechteck?",
   pool:[g1Form, g1Ecken, g1Koerper, g1Lage, g1LinksRechts, g1Muster]},
  {id:"groessen", title:"Geld, Uhr und Messen", items:[
    "Euro-Münzen und -Scheine kennen",
    "Kleine Geldbeträge zusammenzählen",
    "Volle und halbe Stunden ablesen",
    "Die Wochentage kennen",
    "Längen vergleichen: länger, kürzer"],
   tip:"Beim Einkaufen kleine Beträge selbst zahlen lassen.",
   pool:[g1Geld, g1Muenze, g1Uhr, g1Tage, g1Laenger]},
  {id:"sachrechnen", title:"Rechengeschichten", items:[
    "Zu einer Geschichte eine Rechnung finden",
    "Fragen zu Rechengeschichten beantworten",
    "Zahlenreihen fortsetzen"],
   tip:"Rechengeschichten mit Spielfiguren nachspielen.",
   pool:[g1TextPlus, g1TextMinus, g1Mehr, g1Reihe]}
 ]},
{id:"sachunterricht", name:"Sachunterricht", short:["Sach-","unterricht"], note:NOTE,
 books:[{t:"Sachunterrichtsbuch der Schule (1. Klasse)", d:"z. B. Sonnenklar! 1 – bei der Prüfungsschule fragen"}],
 tb:[
  {id:"natur", title:"Tiere und Pflanzen", items:[
    "Haustiere, Bauernhoftiere und Waldtiere kennen",
    "Wissen, wie die Tierkinder heißen",
    "Teile einer Pflanze benennen: Wurzel, Stängel, Blatt, Blüte",
    "Wissen, was Pflanzen zum Wachsen brauchen"],
   tip:"Eine Bohne in ein Glas mit feuchter Watte legen und beim Wachsen zuschauen.",
   pool:[gTierJunges, gTierOrt, gTierBeine, gPflanze,
    MC("Was braucht eine Pflanze zum Wachsen?","Wasser, Licht und Erde",["Nur Dunkelheit","Schokolade","Nur Wind"],"Pflanzen brauchen Wasser, Licht, Luft und Erde."),
    MC("Welcher Teil der Pflanze steckt in der Erde?","Die Wurzel",["Die Blüte","Das Blatt","Der Stängel"],"Mit der Wurzel trinkt die Pflanze Wasser.")]},
  {id:"mensch", title:"Mein Körper und Gesundheit", items:[
    "Körperteile benennen",
    "Die fünf Sinne kennen",
    "Gesunde und ungesunde Lebensmittel unterscheiden",
    "Zähne putzen und Hände waschen"],
   tip:"Ein Sinnes-Spiel: mit verbundenen Augen Obst riechen und schmecken.",
   pool:[gSinn, gGesund, gKoerper, gKoerperZahl,
    MC("Wie oft am Tag putzt du die Zähne?","Mindestens zweimal",["Einmal pro Woche","Nie","Nur am Sonntag"],"Morgens und abends Zähne putzen."),
    MC("Wann wäschst du dir die Hände?","Vor dem Essen und nach dem WC",["Nur am Abend","Nie","Nur im Sommer"],"So kommen keine Keime ins Essen."),
    MC("Was hilft, wenn du müde bist?","Genug schlafen",["Lange fernsehen","Süßigkeiten essen","Laut schreien"],"Kinder brauchen etwa 10 bis 11 Stunden Schlaf."),
    MC("Was ist gut für deinen Körper?","Bewegung an der frischen Luft",["Den ganzen Tag sitzen","Nur Limo trinken","Wenig schlafen"],"Bewegung macht stark und fröhlich."),
    MC("Wie viele Finger hast du an einer Hand?","5",["4","6","10"],"Fünf Finger an jeder Hand.")]},
  {id:"zeit", title:"Zeit und Jahreszeiten", items:[
    "Die vier Jahreszeiten und ihre Merkmale kennen",
    "Morgen, Mittag, Abend und Nacht unterscheiden",
    "Die Wochentage in der richtigen Reihenfolge kennen",
    "Gestern, heute und morgen unterscheiden"],
   tip:"Einen Jahreszeiten-Baum malen: im Frühling Blüten, im Herbst bunte Blätter.",
   pool:[gJahreszeit, gJzFolge, gTageszeit, g1Tage,
    MC("Was war gestern, wenn heute Dienstag ist?","Montag",["Mittwoch","Sonntag","Freitag"],"Vor Dienstag kommt Montag.")]},
  {id:"raum", title:"Schulweg und Verkehr", items:[
    "Den sicheren Schulweg kennen",
    "Bei Rot stehen, bei Grün gehen",
    "Den Zebrastreifen richtig benutzen",
    "Links – rechts – links schauen",
    "Im Dunkeln helle Kleidung und Reflektoren tragen"],
   tip:"Den Schulweg gemeinsam abgehen und gefährliche Stellen besprechen.",
   pool:[
    MC("Die Fußgängerampel ist rot. Was tust du?","Ich bleibe stehen.",["Ich laufe schnell.","Ich gehe langsam.","Ich hüpfe."],"Bei Rot stehen, bei Grün gehen."),
    MC("Die Fußgängerampel ist grün. Was tust du?","Ich schaue trotzdem und gehe dann.",["Ich renne ohne zu schauen.","Ich bleibe immer stehen.","Ich setze mich hin."],"Auch bei Grün schauen, ob ein Auto abbiegt."),
    MC("Wie schaust du, bevor du über die Straße gehst?","Links – rechts – links",["Nur nach oben","Gar nicht","Nur nach rechts"],"Zuerst kommen die Autos von links."),
    MC("Wo gehst du am sichersten über die Straße?","Am Zebrastreifen oder an der Ampel",["Zwischen parkenden Autos","Hinter einer Kurve","Überall"],"Dort sehen dich die Autofahrer gut."),
    MC("Was trägst du im Dunkeln, damit man dich sieht?","Helle Kleidung und Reflektoren",["Schwarze Kleidung","Gar nichts Besonderes","Eine Sonnenbrille"],"Reflektoren leuchten im Scheinwerferlicht."),
    MC("Wo gehst du, wenn es keinen Gehsteig gibt?","Am linken Straßenrand",["In der Straßenmitte","Am rechten Rand","Auf den Schienen"],"So siehst du die Autos, die dir entgegenkommen."),
    MC("Ein Ball rollt auf die Straße. Was tust du?","Ich bleibe stehen und hole einen Erwachsenen.",["Ich laufe sofort nach.","Ich springe hinterher.","Ich schreie und laufe."],"Niemals einfach auf die Straße laufen."),
    MC("Wo darfst du in Wien mit dem Roller fahren?","Auf dem Gehsteig in Schrittgeschwindigkeit",["Auf der Autobahn","Auf der Straßenmitte","Auf den Straßenbahnschienen"],"Mit dem Roller langsam fahren und auf Fußgänger achten."),
    MC("Was trägst du beim Rollerfahren und Radfahren?","Einen Helm",["Eine Sonnenbrille","Hausschuhe","Einen Schal vor den Augen"],"Der Helm schützt deinen Kopf."),
    MC("Wo wartest du auf den Bus?","An der Haltestelle auf dem Gehsteig",["Auf der Straße","Mitten auf der Kreuzung","Auf den Schienen"],"Warte mit Abstand zum Bordstein."),
    MC("Wer hilft dir vor der Schule über die Straße?","Die Schülerlotsin oder der Schülerlotse",["Der Bäcker","Niemand","Ein Hund"],"Schülerlotsen halten die Autos an."),
    MC("Welche Farbe hat ein Stopp-Schild?","Rot",["Grün","Blau","Gelb"],"Das Stopp-Schild ist rot mit weißer Schrift."),
    MC("Warum ist es gefährlich, zwischen parkenden Autos auf die Straße zu gehen?","Die Autofahrer sehen dich nicht.",["Weil es dort schmutzig ist","Weil man dort nicht gehen darf, wenn es regnet","Es ist nicht gefährlich."],"Kinder sind kleiner als Autos und werden übersehen."),
    MC("Wo sitzt du im Auto am sichersten?","Hinten im Kindersitz, angeschnallt",["Vorne auf dem Schoß","Im Kofferraum","Stehend"],"Immer anschnallen!"),
    MC("Welche Farben hat eine Ampel für Autos?","Rot, Gelb, Grün",["Rot, Blau, Grün","Gelb, Lila, Grün","Nur Rot"],"Rot heißt stehen, Gelb warten, Grün fahren."),
    MC("Wie verhältst du dich im Bus?","Sitzen bleiben oder gut festhalten",["Herumlaufen","Laut schreien","Aus dem Fenster lehnen"],"Wenn der Bus bremst, kannst du sonst stürzen."),
    MC("Was ist ein Gehsteig?","Der Weg für Fußgänger neben der Straße",["Die Straße für Autos","Ein Spielplatz","Ein Radweg"],"Auf dem Gehsteig gehen Fußgänger."),
    MC("Was bedeutet ein blinkendes Auto?","Es will abbiegen.",["Es ist kaputt.","Es grüßt dich.","Es parkt."],"Der Blinker zeigt die Richtung."),
    MC("Du verirrst dich in der Stadt. Wen kannst du fragen?","Eine Polizistin oder eine Verkäuferin im Geschäft",["Niemanden","Ein Tier","Den Wind"],"Am besten deine Adresse und Telefonnummer auswendig kennen."),
    MC("Welche Adresse solltest du auswendig wissen?","Meine Wohnadresse",["Die Adresse vom Zoo","Gar keine","Die Adresse vom Supermarkt"],"Im Notfall hilft dir das.")]},
  {id:"gemeinschaft", title:"Familie, Schule und Feste", items:[
    "Familienmitglieder benennen",
    "Regeln in der Klasse und zu Hause kennen",
    "Berufe kennen",
    "Feste im Jahr kennen (z. B. Geburtstag, Weihnachten, Ostern, Fasching)"],
   tip:"Einen Familienbaum mit Fotos oder Zeichnungen basteln.",
   pool:[gBeruf, gFamilie, gFest, gRegel,
    MC("Wer ist die Mutter deiner Mutter?","Die Oma",["Die Tante","Die Schwester","Die Cousine"],"Die Eltern deiner Eltern sind Oma und Opa."),
    MC("Der Bruder deiner Mama ist dein …","Onkel",["Opa","Cousin","Neffe"],"Onkel und Tante sind Geschwister deiner Eltern."),
    MC("Welches Fest feiern wir im Winter mit einem Christbaum?","Weihnachten",["Ostern","Fasching","Halloween"],"Weihnachten ist am 24. und 25. Dezember."),
    MC("Bei welchem Fest suchen Kinder bunte Eier?","Ostern",["Weihnachten","Fasching","Geburtstag"],"Zu Ostern versteckt der Osterhase Eier."),
    MC("Wann verkleiden sich Kinder gerne?","Im Fasching",["Zu Weihnachten","Am Muttertag","Zu Ostern"],"Im Fasching gibt es Kostüme und Krapfen."),
    MC("Was ist eine gute Klassenregel?","Wir helfen einander.",["Wir schreien laut.","Wir nehmen anderen etwas weg.","Wir lachen andere aus."],"Gute Regeln machen das Zusammenleben schön."),
    MC("Was tust du, wenn du Streit hast?","In Ruhe reden oder eine Erwachsene um Hilfe bitten",["Hauen","Weglaufen und nie wieder reden","Schimpfen"],"Streit löst man mit Worten.")]}
 ]},
{id:"englisch", name:"Englisch", short:["Englisch"], note:"Englisch ist in der Grundstufe I eine verbindliche Übung: Hören, Nachsprechen, Singen und Spielen stehen im Vordergrund.",
 books:[],
 tb:[
  {id:"hoeren", title:"Hören und Sprechen", items:[
    "Sich begrüßen und verabschieden (Hello, Goodbye)",
    "Sagen, wie man heißt und wie alt man ist",
    "Einfache Aufforderungen verstehen (Stand up, Sit down)",
    "Englische Lieder und Reime mitsingen"],
   tip:"Englische Kinderlieder hören und mitsingen, z. B. „Head, Shoulders, Knees and Toes“.",
   pool:[gEnSatz, gEnSatzRueck, enWort("zahlen","de"), enWort("farben","de")]},
  {id:"wortschatz", title:"Wortschatz", items:[
    "Farben und Zahlen bis 12",
    "Tiere, Körperteile und Familie",
    "Essen und Schulsachen"],
   tip:"Gegenstände mit englischen Zetteln bekleben: door, window, table.",
   pool:[enWort("tiere","de"), enWort("tiere","en"), enWort("farben","en"), enWort("koerper","de"), enWort("familie","de"), enWort("essen","de"), enWort("schule","de")]}
 ]},
{id:"musik", name:"Musik und Kunst und Gestaltung", short:["Musik &","Kunst"], note:NOTE,
 books:[],
 tb:[
  {id:"musik-t", title:"Musik", items:[
    "Kinderlieder singen und dazu klatschen",
    "Laut und leise, hoch und tief, schnell und langsam unterscheiden",
    "Einfache Instrumente kennen"],
   tip:"Mit Kochlöffeln und Töpfen eine Rhythmus-Band gründen.",
   pool:VS_MUSIK},
  {id:"kunst-t", title:"Kunst und Gestaltung", items:[
    "Farben kennen und mischen",
    "Malen, zeichnen, schneiden und kleben",
    "Mit Knete oder Ton formen"],
   tip:"Eine Mappe mit den schönsten Bildern anlegen.",
   pool:VS_KUNST}
 ]},
VS_ORGA("1. Klasse","10 bis 20")
];
