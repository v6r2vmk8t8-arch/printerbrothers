/* Volksschule (1., 2. und 4. Schulstufe) – gemeinsame Basis:
   Hilfsfunktionen, Wortlisten und Fragen-Bausteine für Deutsch, Englisch, Musik, Kunst und die Organisation.
   Jede Schulstufe lädt diese Datei zuerst (stufen.js: '../vs-basis.js') und baut daraus ihre DATA. */

/* ---------- Hilfsfunktionen ---------- */
const ri = (a,b) => Math.floor(Math.random()*(b-a+1))+a;
const pick = a => a[ri(0,a.length-1)];
function shuf(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=ri(0,i); const t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
const MC = (q,right,wrong,e) => ({q:q,o:[right].concat(wrong),e:e||""});
const NUM = (q,ans,e,u) => ({q:q,n:String(ans),e:e||"",u:u||""});
const uniq = a => a.filter((x,i) => a.indexOf(x)===i);
/* Multiple Choice mit Ablenkern aus einer Liste */
const MCL = (q,right,all,e) => MC(q,right,shuf(uniq(all).filter(x => x!==right)).slice(0,3),e);
/* Name des Kindes in Textaufgaben (aus dem Profil, sonst "Leo") */
const KNAME = () => { const p=window.LERN_PROFIL; return (p && p.name) || "Leo"; };
const euro = c => (c/100).toFixed(2).replace(".",",")+" €";

/* ---------- Deutsch: Wortlisten ---------- */
/* Nomen: [Wort, Begleiter, Mehrzahl, Silben] */
const VS_NOMEN = [
 ["Hund","der","Hunde","Hund"],["Katze","die","Katzen","Kat-ze"],["Haus","das","Häuser","Haus"],["Baum","der","Bäume","Baum"],
 ["Blume","die","Blumen","Blu-me"],["Auto","das","Autos","Au-to"],["Banane","die","Bananen","Ba-na-ne"],["Apfel","der","Äpfel","Ap-fel"],
 ["Tomate","die","Tomaten","To-ma-te"],["Buch","das","Bücher","Buch"],["Tisch","der","Tische","Tisch"],["Lampe","die","Lampen","Lam-pe"],
 ["Kind","das","Kinder","Kind"],["Maus","die","Mäuse","Maus"],["Vogel","der","Vögel","Vo-gel"],["Schule","die","Schulen","Schu-le"],
 ["Fenster","das","Fenster","Fens-ter"],["Elefant","der","Elefanten","E-le-fant"],["Schokolade","die","Schokoladen","Scho-ko-la-de"],
 ["Pferd","das","Pferde","Pferd"],["Hase","der","Hasen","Ha-se"],["Kerze","die","Kerzen","Ker-ze"],["Bett","das","Betten","Bett"],
 ["Stuhl","der","Stühle","Stuhl"],["Tasche","die","Taschen","Ta-sche"],["Ei","das","Eier","Ei"],["Fisch","der","Fische","Fisch"],
 ["Sonne","die","Sonnen","Son-ne"],["Schaf","das","Schafe","Schaf"],["Zug","der","Züge","Zug"],["Brille","die","Brillen","Bril-le"],
 ["Krokodil","das","Krokodile","Kro-ko-dil"],["Schmetterling","der","Schmetterlinge","Schmet-ter-ling"],["Giraffe","die","Giraffen","Gi-raf-fe"],
 ["Kartoffel","die","Kartoffeln","Kar-tof-fel"],["Sofa","das","Sofas","So-fa"],["Rucksack","der","Rucksäcke","Ruck-sack"],["Nase","die","Nasen","Na-se"]
];
/* Zeitwörter: [Grundform, er/sie/es, Vergangenheit (er), Perfekt (er)] */
const VS_VERBEN = [
 ["laufen","läuft","lief","ist gelaufen"],["gehen","geht","ging","ist gegangen"],["spielen","spielt","spielte","hat gespielt"],
 ["essen","isst","aß","hat gegessen"],["trinken","trinkt","trank","hat getrunken"],["schreiben","schreibt","schrieb","hat geschrieben"],
 ["lesen","liest","las","hat gelesen"],["singen","singt","sang","hat gesungen"],["springen","springt","sprang","ist gesprungen"],
 ["schwimmen","schwimmt","schwamm","ist geschwommen"],["malen","malt","malte","hat gemalt"],["lachen","lacht","lachte","hat gelacht"],
 ["fahren","fährt","fuhr","ist gefahren"],["schlafen","schläft","schlief","hat geschlafen"],["sehen","sieht","sah","hat gesehen"],
 ["kochen","kocht","kochte","hat gekocht"],["fliegen","fliegt","flog","ist geflogen"],["bauen","baut","baute","hat gebaut"]
];
/* Wiewörter mit Gegenteil */
const VS_ADJ = [["groß","klein"],["laut","leise"],["warm","kalt"],["schnell","langsam"],["hell","dunkel"],["alt","jung"],["dick","dünn"],
 ["nass","trocken"],["hart","weich"],["leicht","schwer"],["voll","leer"],["lang","kurz"],["süß","sauer"],["fröhlich","traurig"],["sauber","schmutzig"],["hoch","tief"]];
const VS_REIME = [["Haus","Maus","Laus"],["Hose","Rose","Dose"],["Hand","Sand","Band"],["Tisch","Fisch","frisch"],["Kanne","Tanne","Pfanne"],
 ["Kuchen","suchen","Buchen"],["Ball","Stall","Knall"],["Nase","Hase","Vase"],["Bein","Stein","Schwein"],["Meer","leer","schwer"],["Topf","Kopf","Zopf"]];
/* zusammengesetzte Nomen: [1. Wort, 2. Wort, ganzes Wort mit Begleiter] */
const VS_ZUSAMMEN = [["Haus","Tür","die Haustür"],["Schnee","Mann","der Schneemann"],["Apfel","Baum","der Apfelbaum"],["Sonne","Brille","die Sonnenbrille"],
 ["Fuß","Ball","der Fußball"],["Hand","Schuh","der Handschuh"],["Kinder","Zimmer","das Kinderzimmer"],["Zahn","Bürste","die Zahnbürste"],
 ["Regen","Schirm","der Regenschirm"],["Schule","Tasche","die Schultasche"],["Geburtstag","Kuchen","der Geburtstagskuchen"],["Blumen","Topf","der Blumentopf"]];
const VS_SATZZEICHEN = [["Wie heißt du","?"],["Wo wohnst du","?"],["Kommst du morgen mit","?"],["Komm sofort her","!"],["Pass auf","!"],["Hilfe","!"],
 ["Ich gehe in die Schule","."],["Der Hund bellt laut","."],["Heute scheint die Sonne","."],["Was machst du da","?"],["Hör auf damit","!"],["Wir spielen im Garten","."]];

/* ---------- Deutsch: Fragen-Bausteine ---------- */
const gAnlaut = () => { const n=pick(VS_NOMEN.filter(x => !/^(Sch|St|Ei|Pf|Au)/.test(x[0]))); return MCL("Mit welchem Buchstaben beginnt das Wort „"+n[0]+"“?", n[0][0], ["A","B","D","E","F","H","K","L","M","N","P","R","S","T","Z"], "Sprich das Wort langsam: der erste Laut ist "+n[0][0]+"."); };
const gSilben = () => { const n=pick(VS_NOMEN); const s=n[3].split("-").length; return NUM("Wie viele Silben hat das Wort „"+n[0]+"“? Klatsche mit!", s, n[3]+" – "+s+(s===1?" Silbe":" Silben")+"."); };
const gArtikel = () => { const n=pick(VS_NOMEN); return MC("Welcher Begleiter passt zu „"+n[0]+"“?", n[1], ["der","die","das"].filter(x => x!==n[1]), n[1]+" "+n[0]+"."); };
const gMehrzahl = () => { const n=pick(VS_NOMEN.filter(x => x[2]!==x[0])); const w=uniq([n[0]+"s",n[0]+"en",n[0]+"e",n[0]+"er",n[0]+"n"]).filter(x => x!==n[2]); return MC("Wie heißt die Mehrzahl von „"+n[1]+" "+n[0]+"“?", "die "+n[2], shuf(w).slice(0,3).map(x => "die "+x), "ein"+(n[1]==="die"?"e":"")+" "+n[0]+" – viele "+n[2]+"."); };
const gGross = () => { const n=pick(VS_NOMEN), v=pick(VS_VERBEN), a=pick(VS_ADJ); return MC("Welches Wort schreibt man groß?", n[0].toLowerCase(), uniq([v[0], a[0], pick(["und","mit","auf","oder"])]), "„"+n[0]+"“ ist ein Namenwort (Nomen). Namenwörter schreibt man groß."); };
const gWortart = () => { const k=ri(0,2), n=pick(VS_NOMEN)[0], v=pick(VS_VERBEN)[0], a=pick(VS_ADJ)[0];
  const names=["Namenwort (Nomen)","Zeitwort (Verb)","Wiewort (Adjektiv)"], words=[n,v,a];
  return MC("Welches Wort ist ein "+names[k]+"?", words[k], words.filter((_,i) => i!==k).concat([pick(["und","oder","mit","im"])]), ["Namenwörter benennen Menschen, Tiere, Dinge.","Zeitwörter sagen, was jemand tut.","Wiewörter sagen, wie etwas ist."][k]); };
const gGegenteil = () => { const p=pick(VS_ADJ), r=Math.random()<.5; const a=r?p[0]:p[1], b=r?p[1]:p[0]; return MCL("Was ist das Gegenteil von „"+a+"“?", b, VS_ADJ.flat().filter(x => x!==a), a+" – "+b+"."); };
const gReim = () => { const g=pick(VS_REIME), w=g[0], right=pick(g.slice(1)); return MCL("Was reimt sich auf „"+w+"“?", right, VS_REIME.filter(x => x!==g).map(x => x[0]), w+" – "+right+": Das Ende klingt gleich."); };
const gABC = () => { const ws=[]; shuf(VS_NOMEN).forEach(n => { if(ws.length<4 && !ws.some(w => w[0]===n[0][0])) ws.push(n[0]); }); const first=ws.slice().sort((a,b) => a.localeCompare(b,"de"))[0]; return MC("Welches Wort kommt im ABC zuerst?", first, ws.filter(w => w!==first), "Schau auf den ersten Buchstaben: "+first[0]+" kommt im ABC zuerst."); };
const gSatzzeichen = () => { const s=pick(VS_SATZZEICHEN); return MC("Welches Satzzeichen gehört ans Ende? „"+s[0]+" _“", s[1], [".","?","!"].filter(x => x!==s[1]).concat([","]).slice(0,3), {"?":"Eine Frage endet mit Fragezeichen.","!":"Ein Ausruf oder Befehl endet mit Rufzeichen.",".":"Ein Aussagesatz endet mit Punkt."}[s[1]]); };
const gVerbForm = () => { const v=pick(VS_VERBEN); return MC("Ergänze: Der Bär ___ ("+v[0]+").", v[1], uniq([v[0], v[0].replace(/en$/,"t"), v[0].replace(/en$/,"e"), v[0].replace(/en$/,"st")]).filter(x => x!==v[1]).slice(0,3), "er, sie, es "+v[1]+"."); };
const gVergangenheit = () => { const v=pick(VS_VERBEN); const ich=v[2]; return MC("„Er "+v[1]+".“ Wie heißt der Satz in der Mitvergangenheit?", "Er "+ich+".", uniq(["Er "+v[0].replace(/en$/,"te")+".", "Er wird "+v[0]+".", "Er "+v[1]+" gestern."]).filter(x => x!=="Er "+ich+"."), "Mitvergangenheit (Präteritum): er "+ich+"."); };
const gPerfekt = () => { const v=pick(VS_VERBEN); const hilf=v[3].split(" ")[0]; return MC("„Gestern "+v[3].replace(/^(hat|ist) /, hilf+" er ")+".“ Welche Zeitform ist das?", "Vergangenheit (Perfekt)", ["Gegenwart","Zukunft","Mitvergangenheit (Präteritum)"], "Vergangenheit: Hilfszeitwort „"+hilf+"“ + "+v[3].split(" ")[1]+"."); };
const gZusammen = () => { const z=pick(VS_ZUSAMMEN); return MCL("„"+z[0]+"“ + „"+z[1]+"“ ergibt …", z[2], VS_ZUSAMMEN.map(x => x[2]).concat([z[2].split(" ")[0]==="der"?"die "+z[2].split(" ")[1]:"der "+z[2].split(" ")[1]]), "Der Begleiter richtet sich nach dem letzten Wort: "+z[2]+"."); };

/* ---------- Englisch: Wortschatz [Deutsch, Englisch] ---------- */
const VS_EN = {
 farben:[["rot","red"],["blau","blue"],["gelb","yellow"],["grün","green"],["schwarz","black"],["weiß","white"],["orange","orange"],["rosa","pink"],["braun","brown"],["lila","purple"]],
 zahlen:[["eins","one"],["zwei","two"],["drei","three"],["vier","four"],["fünf","five"],["sechs","six"],["sieben","seven"],["acht","eight"],["neun","nine"],["zehn","ten"],["elf","eleven"],["zwölf","twelve"],["zwanzig","twenty"]],
 tiere:[["Hund","dog"],["Katze","cat"],["Maus","mouse"],["Pferd","horse"],["Vogel","bird"],["Fisch","fish"],["Kuh","cow"],["Schwein","pig"],["Kaninchen","rabbit"],["Ente","duck"],["Löwe","lion"],["Elefant","elephant"]],
 essen:[["Apfel","apple"],["Banane","banana"],["Brot","bread"],["Milch","milk"],["Wasser","water"],["Käse","cheese"],["Ei","egg"],["Kuchen","cake"],["Saft","juice"],["Tomate","tomato"]],
 koerper:[["Kopf","head"],["Nase","nose"],["Mund","mouth"],["Auge","eye"],["Ohr","ear"],["Hand","hand"],["Fuß","foot"],["Bein","leg"],["Arm","arm"],["Haar","hair"]],
 familie:[["Mutter","mother"],["Vater","father"],["Schwester","sister"],["Bruder","brother"],["Oma","grandma"],["Opa","grandpa"],["Baby","baby"],["Freund","friend"]],
 schule:[["Buch","book"],["Bleistift","pencil"],["Lineal","ruler"],["Radiergummi","rubber"],["Schultasche","schoolbag"],["Tisch","desk"],["Stuhl","chair"],["Lehrerin","teacher"],["Heft","exercise book"],["Federpennal","pencil case"]],
 kleidung:[["Hose","trousers"],["T-Shirt","T-shirt"],["Kleid","dress"],["Mütze","cap"],["Schuhe","shoes"],["Socken","socks"],["Jacke","jacket"],["Pullover","jumper"]],
 wetter:[["sonnig","sunny"],["regnerisch","rainy"],["windig","windy"],["bewölkt","cloudy"],["schneereich","snowy"],["heiß","hot"],["kalt","cold"]],
 tage:[["Montag","Monday"],["Dienstag","Tuesday"],["Mittwoch","Wednesday"],["Donnerstag","Thursday"],["Freitag","Friday"],["Samstag","Saturday"],["Sonntag","Sunday"]],
 monate:[["Jänner","January"],["Februar","February"],["März","March"],["April","April"],["Mai","May"],["Juni","June"],["Juli","July"],["August","August"],["September","September"],["Oktober","October"],["November","November"],["Dezember","December"]],
 haus:[["Küche","kitchen"],["Badezimmer","bathroom"],["Schlafzimmer","bedroom"],["Wohnzimmer","living room"],["Garten","garden"],["Tür","door"],["Fenster","window"],["Bett","bed"]],
 tun:[["laufen","run"],["springen","jump"],["schwimmen","swim"],["singen","sing"],["tanzen","dance"],["lesen","read"],["schreiben","write"],["spielen","play"],["essen","eat"],["trinken","drink"],["schlafen","sleep"],["fliegen","fly"]]
};
const VS_EN_NAMEN = {farben:"Farbe",zahlen:"Zahl",tiere:"Tier",essen:"Essen",koerper:"Körper",familie:"Familie",schule:"Schule",kleidung:"Kleidung",wetter:"Wetter",tage:"Wochentage",monate:"Monate",haus:"Zuhause",tun:"Tätigkeiten"};
/* Baustein: Wort übersetzen (dir "de": Deutsch → Englisch, "en": Englisch → Deutsch) */
const enWort = (kat, dir) => () => { const l=VS_EN[kat], p=pick(l);
  return dir==="en" ? MCL("Was heißt „"+p[1]+"“ auf Deutsch?", p[0], l.map(x => x[0]), p[1]+" = "+p[0]+".")
                    : MCL("Was heißt „"+p[0]+"“ auf Englisch?", p[1], l.map(x => x[1]), p[0]+" = "+p[1]+"."); };
const VS_EN_SAETZE = [
 ["Hallo! Wie heißt du?","Hello! What's your name?",["Goodbye! How old are you?","Hello! Where are you?","Thank you! What is this?"]],
 ["Ich heiße Mia.","My name is Mia.",["I am Mia years.","Mia is my house.","I like Mia."]],
 ["Wie alt bist du?","How old are you?",["How are you?","Where are you?","Who are you?"]],
 ["Ich bin acht Jahre alt.","I am eight years old.",["I have eight years.","I am eight old years.","My eight is old."]],
 ["Wie geht es dir?","How are you?",["How old are you?","What is your name?","Where do you live?"]],
 ["Mir geht es gut, danke.","I'm fine, thank you.",["I'm eight, thank you.","I like it, please.","Goodbye, thank you."]],
 ["Auf Wiedersehen!","Goodbye!",["Good morning!","Hello!","Thank you!"]],
 ["Guten Morgen!","Good morning!",["Good night!","Goodbye!","Good evening!"]],
 ["Danke!","Thank you!",["Please!","Sorry!","Hello!"]],
 ["Bitte (wenn du um etwas bittest)","please",["thank you","sorry","yes"]],
 ["Entschuldigung!","Sorry!",["Thank you!","Hello!","Please!"]],
 ["Ich mag Äpfel.","I like apples.",["I am apples.","I have like apples.","Apples like me."]],
 ["Ich mag keine Milch.","I don't like milk.",["I like no milk.","I not like milk.","Milk is not me."]],
 ["Was ist das?","What is this?",["Where is this?","Who is this?","How is this?"]],
 ["Das ist ein Hund.","This is a dog.",["This a dog is.","Is this a dog?","The dog is this."]],
 ["Ich habe einen Bruder.","I have got a brother.",["I am a brother.","I like a brother.","My brother has me."]],
 ["Ich kann schwimmen.","I can swim.",["I swim can.","I am swim.","Can I swim?"]],
 ["Setz dich, bitte!","Sit down, please!",["Stand up, please!","Open the door, please!","Be quiet, please!"]],
 ["Steh auf!","Stand up!",["Sit down!","Close your book!","Look!"]],
 ["Öffne dein Buch!","Open your book!",["Close your book!","Read your book!","Take your book!"]],
 ["Wo ist die Katze?","Where is the cat?",["What is the cat?","Who is the cat?","How is the cat?"]],
 ["Die Katze ist unter dem Tisch.","The cat is under the table.",["The cat is on the table.","The cat is next to the table.","The cat is in the table."]],
 ["Heute ist es sonnig.","It's sunny today.",["It's rainy today.","It's snowy today.","It's windy today."]],
 ["Welche Farbe hat der Ball? – Er ist rot.","What colour is the ball? – It's red.",["Where is the ball? – It's red.","How old is the ball? – It's red.","Who is the ball? – It's red."]]
];
const gEnSatz = () => { const s=pick(VS_EN_SAETZE); return MC("Wie sagt man auf Englisch: „"+s[0]+"“", s[1], s[2], s[1]); };
const gEnSatzRueck = () => { const s=pick(VS_EN_SAETZE.filter(x => x[0].indexOf("(")<0)); return MCL("Was bedeutet „"+s[1]+"“?", s[0], VS_EN_SAETZE.map(x => x[0]).filter(x => x.indexOf("(")<0), s[1]+" = "+s[0]); };
const gEnKategorie = () => { const ks=Object.keys(VS_EN).filter(k => ["tage","monate","zahlen"].indexOf(k)<0); const k=pick(ks); const w=pick(VS_EN[k])[1]; return MCL("Zu welcher Gruppe gehört das Wort „"+w+"“?", VS_EN_NAMEN[k], ks.map(x => VS_EN_NAMEN[x]), w+" gehört zu: "+VS_EN_NAMEN[k]+"."); };

/* ---------- Musik und Kunst und Gestaltung (für alle Volksschulstufen) ---------- */
const VS_MUSIK = [
 MC("Welches Instrument hat schwarze und weiße Tasten?","Klavier",["Gitarre","Flöte","Trommel"],"Das Klavier ist ein Tasteninstrument."),
 MC("Wie macht man auf einer Trommel Musik?","Man schlägt darauf.",["Man bläst hinein.","Man streicht mit dem Bogen.","Man drückt Tasten."],"Die Trommel ist ein Schlaginstrument."),
 MC("Wie spielt man eine Blockflöte?","Man bläst hinein.",["Man schlägt darauf.","Man zupft Saiten.","Man streicht darüber."],"Die Flöte ist ein Blasinstrument."),
 MC("Welches Instrument hat Saiten zum Zupfen?","Gitarre",["Trommel","Trompete","Triangel"],"Bei der Gitarre zupft man die Saiten."),
 MC("Welches Instrument spielt man mit einem Bogen?","Geige",["Klavier","Flöte","Trommel"],"Geige, Bratsche und Cello werden gestrichen."),
 MC("Welches kleine Instrument ist ein Dreieck aus Metall?","Triangel",["Rassel","Xylophon","Tamburin"],"Die Triangel klingt hell und klingelnd."),
 MC("Was bedeutet „laut“ in der Musik?","forte",["piano","presto","stop"],"forte = laut, piano = leise."),
 MC("Was bedeutet „leise“ in der Musik?","piano",["forte","allegro","tutti"],"piano = leise."),
 MC("Welches Tier klingt eher tief?","Bär",["Vogel","Maus","Grille"],"Große Tiere haben meist tiefe Stimmen."),
 MC("Welches Instrument klingt hoch und hell?","Piccoloflöte",["Tuba","Kontrabass","Pauke"],"Kleine Instrumente klingen meist hoch."),
 MC("Wie viele Linien hat ein Notensystem?","5",["4","3","6"],"Noten stehen auf fünf Notenlinien."),
 MC("Was ist ein Rhythmus?","Eine Folge von langen und kurzen Tönen",["Ein Instrument","Ein Liedtext","Eine Farbe"],"Den Rhythmus kann man klatschen."),
 MC("Wie nennt man eine Gruppe, die gemeinsam singt?","Chor",["Orchester","Band","Solo"],"Ein Chor singt, ein Orchester spielt Instrumente."),
 MC("Wie nennt man viele Musikerinnen und Musiker mit Geigen, Flöten und Pauken?","Orchester",["Chor","Duo","Kanon"],"Ein Orchester spielt gemeinsam Instrumente."),
 MC("Was ist ein Kanon?","Ein Lied, bei dem Gruppen nacheinander einsetzen",["Ein sehr lautes Instrument","Ein Tanz","Ein Notenschlüssel"],"Beispiel: „Bruder Jakob“."),
 MC("Welcher berühmte Komponist wurde in Salzburg geboren?","Wolfgang Amadeus Mozart",["Ludwig van Beethoven","Johann Sebastian Bach","Joseph Haydn"],"Mozart wurde 1756 in Salzburg geboren."),
 MC("Wie heißt der Walzerkönig aus Wien?","Johann Strauss",["Mozart","Schubert","Haydn"],"Johann Strauss (Sohn) schrieb „An der schönen blauen Donau“."),
 MC("Welche Note dauert länger?","Ganze Note",["Halbe Note","Viertelnote","Achtelnote"],"Die ganze Note dauert am längsten (4 Schläge)."),
 MC("Was macht der Dirigent?","Er leitet das Orchester.",["Er spielt Trommel.","Er verkauft Karten.","Er stimmt das Klavier."],"Mit dem Taktstock zeigt er Tempo und Einsätze."),
 MC("Welches Instrument gehört zu den Blechblasinstrumenten?","Trompete",["Geige","Blockflöte","Harfe"],"Trompete, Posaune und Tuba sind aus Blech."),
 MC("Wie viele Schläge dauert eine Viertelnote?","1",["2","4","3"],"Viertelnote = 1 Schlag."),
 MC("Was hilft beim Singen?","Aufrecht stehen und ruhig atmen",["Gebückt sitzen","Ganz schnell atmen","Den Mund zulassen"],"Eine gute Haltung gibt der Stimme Kraft.")
];
const VS_KUNST = [
 MC("Welche drei Farben sind Grundfarben?","Rot, Gelb und Blau",["Grün, Orange und Lila","Schwarz, Weiß und Grau","Rosa, Braun und Grün"],"Aus den Grundfarben mischt man die anderen Farben."),
 MC("Was ergibt Blau und Gelb?","Grün",["Orange","Lila","Braun"],"Blau + Gelb = Grün."),
 MC("Was ergibt Rot und Gelb?","Orange",["Grün","Lila","Rosa"],"Rot + Gelb = Orange."),
 MC("Was ergibt Rot und Blau?","Lila (Violett)",["Grün","Orange","Gelb"],"Rot + Blau = Violett."),
 MC("Was ergibt Rot und Weiß?","Rosa",["Orange","Braun","Lila"],"Weiß macht Farben heller."),
 MC("Wie wird eine Farbe dunkler?","Man mischt Schwarz dazu.",["Man mischt Weiß dazu.","Man gibt Wasser dazu.","Man malt schneller."],"Schwarz dunkelt ab."),
 MC("Welche Farbe wirkt warm?","Orange",["Blau","Türkis","Grau"],"Rot, Orange und Gelb sind warme Farben."),
 MC("Welche Farbe wirkt kalt?","Blau",["Rot","Gelb","Orange"],"Blau erinnert an Wasser und Eis."),
 MC("Womit malt man mit Wasserfarben?","Mit einem Pinsel",["Mit einem Lineal","Mit einer Schere","Mit einem Radiergummi"],"Pinsel und Wasserbecher gehören dazu."),
 MC("Was ist eine Collage?","Ein Bild aus aufgeklebten Papierstücken",["Ein Bleistiftbild","Ein Foto","Eine Figur aus Ton"],"Bei der Collage wird ausgeschnitten und geklebt."),
 MC("Was ist ein Porträt?","Ein Bild von einem Menschen",["Ein Bild von einer Landschaft","Ein Bild von Obst","Ein Muster"],"Beim Porträt sieht man vor allem das Gesicht."),
 MC("Was ist eine Skulptur?","Eine Figur, die man von allen Seiten ansehen kann",["Ein flaches Bild","Ein Lied","Ein Buch"],"Skulpturen sind dreidimensional."),
 MC("Aus welchem Material formt man im Werkunterricht oft Figuren?","Ton",["Glas","Eisen","Sand"],"Ton ist weich und wird nach dem Brennen hart."),
 MC("Was ist ein Muster?","Formen, die sich regelmäßig wiederholen",["Ein einziger Punkt","Ein Farbklecks","Ein leeres Blatt"],"Zum Beispiel: Kreis, Dreieck, Kreis, Dreieck …"),
 MC("Was sieht man auf einem Stillleben?","Dinge wie Obst, Blumen oder Vasen",["Nur Menschen","Nur Tiere in Bewegung","Nur Häuser"],"Ein Stillleben zeigt unbewegte Dinge."),
 MC("Was ist ein Druck mit einer Kartoffel?","Man schneidet eine Form hinein und stempelt sie mit Farbe.",["Man malt die Kartoffel an und isst sie.","Man fotografiert die Kartoffel.","Man klebt sie auf."],"So entsteht ein Stempeldruck."),
 MC("Was ist wichtig nach dem Malen?","Pinsel auswaschen und den Platz aufräumen",["Pinsel trocknen lassen, ohne auszuwaschen","Farben offen lassen","Nichts"],"So bleiben die Pinsel weich."),
 MC("Welcher Wiener Künstler malte bunte Häuser ohne gerade Linien?","Friedensreich Hundertwasser",["Pablo Picasso","Leonardo da Vinci","Claude Monet"],"Das Hundertwasserhaus steht in Wien."),
 MC("Welcher Wiener Maler malte viel mit Gold?","Gustav Klimt",["Hundertwasser","Picasso","Van Gogh"],"Sein bekanntes Bild heißt „Der Kuss“."),
 MC("Was sind Hell-Dunkel-Gegensätze?","Helle und dunkle Farben nebeneinander",["Zwei gleiche Farben","Nur Weiß","Nur Schwarz"],"Gegensätze machen ein Bild spannend."),
 MC("Wie kannst du in einem Bild zeigen, dass etwas weit weg ist?","Man malt es kleiner.",["Man malt es größer.","Man malt es ganz unten.","Man malt es dicker."],"Weit Entferntes wirkt klein.")
];

/* ---------- Prüfung und Organisation (für alle Volksschulstufen) ---------- */
const VS_ORGA = (klasse, minuten) => ({id:"orga", name:"Prüfung und Organisation", short:["Prüfung &","Organisation"], orga:true,
 note:"Fristen und Abläufe immer bei der Bildungsdirektion für Wien und an der Prüfungsschule bestätigen lassen.",
 books:[],
 tb:[
  {id:"vorher", title:"Vor dem Schuljahr", items:[
    "Häuslichen Unterricht bei der Bildungsdirektion für Wien anzeigen (laut Gesetz vor Beginn des Schuljahres)",
    "Pädagogisches Konzept bzw. groben Lernplan beilegen",
    "Bestätigung der Anzeige aufbewahren"],
   tip:"Das Formular gibt es auf bildung-wien.gv.at."},
  {id:"pruefung", title:"Externistenprüfung klären", items:[
    "Zulassung zur Externistenprüfung über die Bildungsdirektion beantragen",
    "Prüfungstermin an der Prüfungsschule erfragen",
    "Fragen, welche Gegenstände geprüft werden (auch Englisch, Musik, Religion)",
    "Fragen, wie geprüft wird: schriftlich, mündlich, praktisch",
    "Fragen, was bei einer nicht bestandenen Prüfung gilt",
    "Nach Jahresplan und Stoffliste der Schule fragen"],
   tip:"Fragen schriftlich stellen und die Antworten abheften."},
  {id:"alltag", title:"Lernalltag", items:[
    "Wochenplan mit festen, kurzen Lernzeiten erstellen",
    "Hefte, Arbeitsblätter und Projekte sammeln",
    "Alle Bücher und Hefte zu Schulbeginn bereit legen",
    "Eine Probeprüfung mündlich zu Hause machen",
    "Einen Wiederholungsblock vor der Prüfung einplanen"],
   tip:"Bei Kindern in der "+klasse+" wirken kurze Lerneinheiten ("+minuten+" Minuten) mit Pausen am besten."}
 ]});
