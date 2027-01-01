/* 4. Schulstufe (Volksschule) – Rechen-Generatoren, Fächer, Teilbereiche und Quizfragen.
   Braucht ../vs-basis.js (Hilfsfunktionen, Wortlisten, Deutsch-/Englisch-Bausteine). */
const NOTE = "Die Quizfragen orientieren sich am üblichen Stoff der 4. Schulstufe, nicht an einzelnen Buchseiten. Bei jedem Versuch kommen andere Fragen. Aufsätze, Vorlesen und Referate lassen sich nicht per Quiz prüfen, dafür gibt es die Tipps.";
/* Aus einer Liste [Frage, richtig, [falsch], Erklärung?] einen Generator machen */
const gL = L => () => { const x=pick(L); return MC(x[0], x[1], x[2], x[3]||x[1]+"."); };
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

/* ---------- Mathematik: Zahlen bis 1 000 000 ---------- */
const g4Stellen = () => { const n=ri(10000,999999), s=String(n), i=ri(0,s.length-1), names=["Einer","Zehner","Hunderter","Tausender","Zehntausender","Hunderttausender"], k=s.length-1-i;
  return NUM("Welche Ziffer steht in "+fmt(n)+" an der Stelle der "+names[k]+"?", s[i], "Von rechts: E, Z, H, T, ZT, HT – an der Stelle der "+names[k]+" steht "+s[i]+"."); };
const g4Runden = () => { const n=ri(1000,99999), st=pick([[10,"Zehner"],[100,"Hunderter"],[1000,"Tausender"]]); const r=Math.round(n/st[0])*st[0];
  return NUM("Runde "+fmt(n)+" auf "+st[1]+".", r, "Schau auf die Ziffer rechts davon: 0–4 abrunden, 5–9 aufrunden → "+fmt(r)+"."); };
const g4Nachbar = () => { const n=ri(1001,999998); return Math.random()<.5 ? NUM("Welche Zahl kommt nach "+fmt(n)+"?", n+1, "Nachfolger = plus 1.") : NUM("Welche Zahl kommt vor "+fmt(n)+"?", n-1, "Vorgänger = minus 1."); };
const g4Vergleich = () => { const a=ri(10000,999999); let b; do{ b=a+pick([-100000,-10000,-1000,1000,10000,100000,-90,90]); }while(b<1000||b>999999);
  return MC("Welche Zahl ist größer?", fmt(Math.max(a,b)), [fmt(Math.min(a,b))], "Stelle für Stelle von links vergleichen."); };
const g4Zerlegen = () => { const h=ri(1,9), t=ri(0,9), z=ri(0,9); const n=h*100000+t*1000+z*10;
  return NUM(h+" HT + "+t+" T + "+z+" Z = ?", n, "Stellenwerttafel: "+fmt(n)+"."); };
const g4ZahlWort = () => { const t=pick([[1000,"tausend"],[10000,"zehntausend"],[100000,"hunderttausend"],[1000000,"eine Million"]]); return NUM("Schreib als Zahl: "+t[1], t[0], t[1]+" = "+fmt(t[0])+"."); };

/* ---------- Rechnen ---------- */
const g4Kopf = () => { const k=ri(0,3); if(k===0){ const a=ri(2,9)*1000, b=ri(1,9)*100; return NUM(fmt(a)+" + "+b+" = ?", a+b, "Tausender und Hunderter zusammen."); }
  if(k===1){ const a=ri(2,9)*1000; const b=ri(1,a/100-1)*100; return NUM(fmt(a)+" − "+b+" = ?", a-b, "In Hundertern denken: "+(a/100)+" − "+(b/100)+" = "+((a-b)/100)+" Hunderter."); }
  if(k===2){ const a=ri(2,9), b=ri(2,9), z=pick([10,100,1000]); return NUM(a+" · "+fmt(b*z)+" = ?", a*b*z, a+" · "+b+" = "+(a*b)+", dann die Nullen anhängen."); }
  const a=ri(2,9), b=ri(2,9), z=pick([10,100]); return NUM(fmt(a*b*z)+" : "+a+" = ?", b*z, (a*b)+" : "+a+" = "+b+", dann die Nullen anhängen."); };
const g4PlusSchr = () => { const a=ri(1200,48000), b=ri(1200,48000); return NUM(fmt(a)+" + "+fmt(b)+" = ?", a+b, "Schriftlich untereinander: Einer unter Einer, Übertrag nicht vergessen."); };
const g4MinusSchr = () => { const a=ri(20000,99000), b=ri(1100,a-1000); return NUM(fmt(a)+" − "+fmt(b)+" = ?", a-b, "Schriftlich subtrahieren; Probe: "+fmt(a-b)+" + "+fmt(b)+" = "+fmt(a)+"."); };
const g4MalSchr = () => { const a=ri(112,989), b=Math.random()<.5?ri(3,9):ri(12,49); return NUM(a+" · "+b+" = ?", a*b, b>9 ? "Zweistellig: "+a+" · "+Math.floor(b/10)*10+" + "+a+" · "+(b%10)+"." : "Schriftlich: von rechts nach links multiplizieren, Übertrag merken."); };
const g4DivSchr = () => { const d=ri(2,9), q=ri(105,999); return NUM(fmt(d*q)+" : "+d+" = ?", q, "Schriftlich dividieren; Probe: "+q+" · "+d+" = "+fmt(d*q)+"."); };
const g4DivRest = () => { const d=ri(3,9), q=ri(12,99), r=ri(1,d-1); return NUM((d*q+r)+" : "+d+" = ? Rest ? – Wie groß ist der Rest?", r, (d*q+r)+" : "+d+" = "+q+" Rest "+r+", weil "+q+" · "+d+" = "+(d*q)+"."); };
const g4Klammer = () => { const a=ri(2,9), b=ri(2,9), c=ri(2,9); return Math.random()<.5 ? NUM(a+" + "+b+" · "+c+" = ?", a+b*c, "Punkt vor Strich: zuerst "+b+" · "+c+" = "+(b*c)+".") : NUM("("+a+" + "+b+") · "+c+" = ?", (a+b)*c, "Klammer zuerst: "+(a+b)+" · "+c+"."); };
const g4Halb = () => { const n=ri(2,50)*2*pick([1,10]); return Math.random()<.5 ? NUM("Die Hälfte von "+n+" ist …", n/2, n+" : 2 = "+(n/2)+".") : NUM("Das Doppelte von "+n+" ist …", n*2, n+" · 2 = "+(n*2)+"."); };

/* ---------- Brüche ---------- */
const g4BruchVon = () => { const n=pick([2,3,4,5,10]), z=ri(1,n-1), g=n*ri(2,12); return NUM("Wie viel sind "+z+"/"+n+" von "+g+"?", g/n*z, g+" : "+n+" = "+(g/n)+", mal "+z+" = "+(g/n*z)+"."); };
const g4BruchName = () => { const b=pick([["1/2","ein Halb"],["1/4","ein Viertel"],["3/4","drei Viertel"],["1/3","ein Drittel"],["1/10","ein Zehntel"],["2/3","zwei Drittel"]]); return MCL("Wie liest man den Bruch "+b[0]+"?", b[1], ["ein Halb","ein Viertel","drei Viertel","ein Drittel","ein Zehntel","zwei Drittel"], b[0]+" = "+b[1]+"."); };
const g4BruchGroesser = () => { const p=pick([["1/2","1/4"],["1/3","1/5"],["3/4","1/4"],["1/2","1/3"],["2/3","1/3"],["1/4","1/8"]]); return MC("Welcher Bruch ist größer?", p[0], [p[1]], "Bei gleichem Zähler gilt: kleinerer Nenner = größere Teile. Bei gleichem Nenner: mehr Teile = größer."); };
const g4BruchStunde = () => { const b=pick([["1/2",30],["1/4",15],["3/4",45]]); return NUM("Wie viele Minuten sind "+b[0]+" Stunde?", b[1], "60 min · "+b[0]+" = "+b[1]+" min.", "min"); };

/* ---------- Größen ---------- */
const g4Gewicht = () => { const k=ri(0,3); if(k===3){ const n=ri(2,60); return Math.random()<.5 ? NUM(n+" dag = ? g", n*10, "1 dag = 10 g.", "g") : NUM(n*10+" g = ? dag", n, "10 g = 1 dag.", "dag"); } if(k===0){ const t=ri(1,9); return NUM(t+" t = ? kg", t*1000, "1 t = 1 000 kg.", "kg"); }
  if(k===1){ const kg=ri(1,9), g=pick([250,500,750]); return NUM(kg+" kg "+g+" g = ? g", kg*1000+g, "1 kg = 1 000 g.", "g"); }
  const d=pick([[1,"1 kg","1 000 g"],[2,"½ kg",500],[4,"¼ kg",250]]); return NUM(d[1]+" = ? g", 1000/d[0], "1 kg = 1 000 g.", "g"); };
const g4Laenge = () => { const k=ri(0,3); if(k===0){ const km=ri(1,9); return NUM(km+" km = ? m", km*1000, "1 km = 1 000 m.", "m"); }
  if(k===1){ const m=ri(1,9), cm=ri(1,99); return NUM(m+" m "+cm+" cm = ? cm", m*100+cm, "1 m = 100 cm.", "cm"); }
  if(k===2){ const cm=ri(2,90); return NUM(cm+" cm = ? mm", cm*10, "1 cm = 10 mm.", "mm"); }
  const m=pick([250,500,750]); return NUM("1 km "+m+" m = ? m", 1000+m, "1 km = 1 000 m.", "m"); };
const g4Hohl = () => { const k=ri(0,1); if(k===0){ const l=ri(1,9); return NUM(l+" l = ? ml", l*1000, "1 l = 1 000 ml.", "ml"); }
  const p=pick([["½ l",500],["¼ l",250],["¾ l",750]]); return NUM(p[0]+" = ? ml", p[1], "1 l = 1 000 ml.", "ml"); };
const g4Zeit = () => { const k=ri(0,3); if(k===0){ const h=ri(2,9); return NUM(h+" h = ? min", h*60, "1 h = 60 min.", "min"); }
  if(k===1){ const m=ri(2,9); return NUM(m+" min = ? s", m*60, "1 min = 60 s.", "s"); }
  if(k===2){ const d=ri(2,7); return NUM(d+" Tage = ? h", d*24, "1 Tag = 24 h.", "h"); }
  const h=ri(7,15), m=pick([10,20,25,35,40,50]), dau=pick([25,45,50,75,90]); const end=h*60+m+dau; return MCL("Ein Film beginnt um "+h+":"+String(m).padStart(2,"0")+" und dauert "+dau+" min. Wann ist er aus?", Math.floor(end/60)+":"+String(end%60).padStart(2,"0"), [Math.floor((end+10)/60)+":"+String((end+10)%60).padStart(2,"0"), Math.floor((end-10)/60)+":"+String((end-10)%60).padStart(2,"0"), Math.floor((end+60)/60)+":"+String(end%60).padStart(2,"0")], "Zuerst bis zur vollen Stunde, dann den Rest dazu."); };
const g4Euro = () => { const a=ri(105,995), b=ri(105,995); return Math.random()<.5 ? MCL("Wie viel sind "+euro(a)+" + "+euro(b)+"?", euro(a+b), [euro(a+b+10),euro(a+b-10),euro(a+b+100)], "In Cent rechnen: "+a+" c + "+b+" c = "+(a+b)+" c.") : NUM(euro(a*10)+" sind wie viele Cent?", a*10, "1 € = 100 c.", "c"); };
const g4Einheit = () => { const t=pick([["Wie schwer ist ein Lastwagen?","t"],["Wie schwer ist ein Apfel?","g"],["Wie weit ist es von Wien nach Graz?","km"],["Wie viel passt in einen Löffel?","ml"],["Wie dick ist ein Fingernagel?","mm"],["Wie schwer ist ein Kind?","kg"],["Wie viel Wasser passt in eine Badewanne?","l"]]); return MCL(t[0]+" Welche Einheit passt am besten?", t[1], ["t","kg","g","km","m","mm","l","ml"], "Passende Einheit: "+t[1]+"."); };

/* ---------- Geometrie ---------- */
const g4Umfang = () => { const a=ri(3,15), b=ri(2,12); return Math.random()<.5 ? NUM("Ein Rechteck ist "+a+" cm lang und "+b+" cm breit. Wie groß ist der Umfang?", 2*(a+b), "u = 2 · (a + b) = 2 · "+(a+b)+" = "+2*(a+b)+" cm.", "cm") : NUM("Ein Quadrat hat die Seitenlänge "+a+" cm. Wie groß ist der Umfang?", 4*a, "u = 4 · a = "+(4*a)+" cm.", "cm"); };
const g4Flaeche = () => { const a=ri(2,12), b=ri(2,10); return Math.random()<.5 ? NUM("Ein Rechteck ist "+a+" cm lang und "+b+" cm breit. Wie groß ist der Flächeninhalt?", a*b, "A = a · b = "+a+" · "+b+" = "+(a*b)+" cm².", "cm²") : NUM("Wie groß ist der Flächeninhalt eines Quadrats mit "+a+" cm Seitenlänge?", a*a, "A = a · a = "+(a*a)+" cm².", "cm²"); };
const g4Seite = () => { const a=ri(3,12), b=ri(2,9); return NUM("Ein Rechteck hat den Flächeninhalt "+(a*b)+" cm². Eine Seite ist "+a+" cm lang. Wie lang ist die andere?", b, (a*b)+" : "+a+" = "+b+" cm.", "cm"); };
const GEO4 = [
 ["Wie nennt man einen Winkel, der genau 90° hat?","rechter Winkel",["spitzer Winkel","stumpfer Winkel","gestreckter Winkel"]],
 ["Wie nennt man zwei Geraden, die sich nie schneiden?","parallel",["senkrecht","schräg","rund"]],
 ["Wie nennt man zwei Geraden, die sich im rechten Winkel schneiden?","normal (senkrecht) zueinander",["parallel","gleich lang","gebogen"]],
 ["Welches Werkzeug brauchst du, um einen Kreis zu zeichnen?","den Zirkel",["das Lineal","das Geodreieck","den Radiergummi"]],
 ["Wie nennt man die Strecke vom Mittelpunkt eines Kreises bis zum Rand?","Radius",["Durchmesser","Umfang","Fläche"]],
 ["Der Durchmesser eines Kreises ist … so lang wie der Radius.","doppelt",["halb","dreimal","gleich"]],
 ["Wie viele Kanten hat ein Quader?","12",["6","8","10"]],
 ["Welcher Körper hat eine Spitze und eine Kreisfläche?","Kegel",["Zylinder","Kugel","Würfel"]],
 ["Welcher Körper hat eine quadratische Grundfläche und vier dreieckige Seitenflächen?","Pyramide",["Kegel","Quader","Prisma"]],
 ["In welcher Einheit misst man Flächen?","cm² oder m²",["cm oder m","kg oder g","l oder ml"]]];
const gGeo4 = gL(GEO4);

/* ---------- Sachrechnen ---------- */
const g4TextKauf = () => { const n=ri(3,9), p=ri(3,19); return NUM(KNAME()+" kauft "+n+" Hefte zu je "+p+" €. Wie viel muss "+KNAME()+" zahlen?", n*p, n+" · "+p+" € = "+(n*p)+" €.", "€"); };
const g4TextTeil = () => { const k=ri(3,8), j=ri(12,45); return NUM("Ein Bus mit "+(k*j)+" Kindern wird gerecht auf "+k+" Gruppen aufgeteilt. Wie viele Kinder sind in einer Gruppe?", j, (k*j)+" : "+k+" = "+j+"."); };
const g4TextWeg = () => { const t=ri(3,6), km=ri(12,48); return NUM("Eine Radgruppe fährt "+t+" Tage lang jeden Tag "+km+" km. Wie viele km fährt sie insgesamt?", t*km, t+" · "+km+" = "+(t*km)+" km.", "km"); };
const g4TextRest = () => { const g=pick([20,50,100]), a=ri(3,g/2-2), b=ri(2,g/2-2); const ap=a*100+ri(1,9)*10, bp=b*100+ri(1,9)*10; return MCL(KNAME()+" zahlt mit einem "+g+"-€-Schein. Die Einkäufe kosten "+euro(ap)+" und "+euro(bp)+". Wie viel Geld gibt es zurück?", euro(g*100-ap-bp), [euro(g*100-ap-bp+100), euro(g*100-ap-bp-10), euro(ap+bp)], "Zuerst addieren: "+euro(ap+bp)+", dann von "+g+" € abziehen."); };
const g4TextTabelle = () => { const p=ri(2,9); const n=ri(4,12); return NUM("1 Kinokarte kostet "+p+" €. Wie viel kosten "+n+" Karten?", p*n, "Tabelle: 1 Karte → "+p+" €, "+n+" Karten → "+n+" · "+p+" = "+(p*n)+" €.", "€"); };

/* ---------- Deutsch 4 ---------- */
const FAELLE = [
 ["Wer oder was? – Welcher Fall?","1. Fall (Nominativ)",["2. Fall (Genitiv)","3. Fall (Dativ)","4. Fall (Akkusativ)"]],
 ["Wessen? – Welcher Fall?","2. Fall (Genitiv)",["1. Fall (Nominativ)","3. Fall (Dativ)","4. Fall (Akkusativ)"]],
 ["Wem? – Welcher Fall?","3. Fall (Dativ)",["1. Fall (Nominativ)","2. Fall (Genitiv)","4. Fall (Akkusativ)"]],
 ["Wen oder was? – Welcher Fall?","4. Fall (Akkusativ)",["1. Fall (Nominativ)","2. Fall (Genitiv)","3. Fall (Dativ)"]],
 ["„Ich gebe dem Hund einen Knochen.“ In welchem Fall steht „dem Hund“?","3. Fall (Dativ)",["1. Fall (Nominativ)","2. Fall (Genitiv)","4. Fall (Akkusativ)"],"Wem gebe ich den Knochen? – dem Hund."],
 ["„Ich sehe den Baum.“ In welchem Fall steht „den Baum“?","4. Fall (Akkusativ)",["1. Fall (Nominativ)","3. Fall (Dativ)","2. Fall (Genitiv)"],"Wen oder was sehe ich? – den Baum."],
 ["„Das Fahrrad des Lehrers ist rot.“ In welchem Fall steht „des Lehrers“?","2. Fall (Genitiv)",["1. Fall (Nominativ)","3. Fall (Dativ)","4. Fall (Akkusativ)"],"Wessen Fahrrad? – des Lehrers."],
 ["„Die Katze schläft.“ In welchem Fall steht „die Katze“?","1. Fall (Nominativ)",["4. Fall (Akkusativ)","3. Fall (Dativ)","2. Fall (Genitiv)"],"Wer oder was schläft? – die Katze."]];
const SATZGLIED = [
 ["„Der Bauer füttert die Kühe.“ Was ist das Subjekt?","Der Bauer",["füttert","die Kühe","Kühe füttert"],"Wer oder was füttert? – Der Bauer."],
 ["„Lena liest ein Buch.“ Was ist das Prädikat?","liest",["Lena","ein Buch","Buch"],"Das Prädikat sagt, was jemand tut."],
 ["„Am Morgen trinkt Opa Kaffee.“ Was ist das Subjekt?","Opa",["Am Morgen","trinkt","Kaffee"],"Wer trinkt? – Opa."],
 ["„Die Kinder spielen im Park.“ Wo spielen sie? Das ist eine Ergänzung des …","Ortes",["Grundes","Fall 2","Prädikats"],"Wo? fragt nach dem Ort."],
 ["„Morgen fahren wir nach Linz.“ Wann? Das ist eine Ergänzung der …","Zeit",["Art","Ursache","Person"],"Wann? fragt nach der Zeit."],
 ["Wie findest du die Satzglieder?","durch Umstellen der Wörter",["durch Abschreiben","durch Zählen der Buchstaben","durch lautes Singen"],"Wörter, die beim Umstellen zusammenbleiben, sind ein Satzglied."],
 ["„Tim schenkt seiner Schwester eine Blume.“ Was ist die Ergänzung im 4. Fall?","eine Blume",["seiner Schwester","Tim","schenkt"],"Wen oder was schenkt Tim? – eine Blume."],
 ["„Tim schenkt seiner Schwester eine Blume.“ Was ist die Ergänzung im 3. Fall?","seiner Schwester",["eine Blume","Tim","schenkt"],"Wem schenkt Tim eine Blume? – seiner Schwester."]];
const WORTART4 = [["ich","Fürwort (Pronomen)"],["sie","Fürwort (Pronomen)"],["unser","Fürwort (Pronomen)"],["auf","Vorwort (Präposition)"],["unter","Vorwort (Präposition)"],["neben","Vorwort (Präposition)"],
 ["und","Bindewort (Konjunktion)"],["weil","Bindewort (Konjunktion)"],["aber","Bindewort (Konjunktion)"],["Freude","Namenwort (Nomen)"],["Wald","Namenwort (Nomen)"],["springen","Zeitwort (Verb)"],["denken","Zeitwort (Verb)"],["mutig","Eigenschaftswort (Adjektiv)"],["leise","Eigenschaftswort (Adjektiv)"],["der","Begleiter (Artikel)"],["eine","Begleiter (Artikel)"]];
const gWortart4 = () => { const w=pick(WORTART4); return MCL("Welche Wortart ist „"+w[0]+"“?", w[1], uniq(WORTART4.map(x => x[1])), "„"+w[0]+"“ ist ein "+w[1]+"."); };
const ZUKUNFT = [["Ich spiele.","Ich werde spielen.","Ich spielte.","Ich habe gespielt."],["Du liest.","Du wirst lesen.","Du lasest.","Du hast gelesen."],["Er läuft.","Er wird laufen.","Er lief.","Er ist gelaufen."],["Wir singen.","Wir werden singen.","Wir sangen.","Wir haben gesungen."],["Sie lacht.","Sie wird lachen.","Sie lachte.","Sie hat gelacht."]];
const gZukunft = () => { const z=pick(ZUKUNFT); return MC("„"+z[0]+"“ – Wie heißt der Satz in der Zukunft?", z[1], [z[2], z[3], z[0]], "Zukunft: werden + Grundform."); };
const ZEITFORM = [["Ich spiele.","Gegenwart"],["Ich spielte.","Mitvergangenheit (Präteritum)"],["Ich habe gespielt.","Vergangenheit (Perfekt)"],["Ich werde spielen.","Zukunft"],["Wir liefen.","Mitvergangenheit (Präteritum)"],["Sie ist gelaufen.","Vergangenheit (Perfekt)"],["Du wirst lachen.","Zukunft"],["Er schreibt.","Gegenwart"],["Ihr habt gelacht.","Vergangenheit (Perfekt)"],["Er schrieb.","Mitvergangenheit (Präteritum)"]];
const gZeitform = () => { const z=pick(ZEITFORM); return MC("„"+z[0]+"“ – Welche Zeitform ist das?", z[1], ["Gegenwart","Mitvergangenheit (Präteritum)","Vergangenheit (Perfekt)","Zukunft"].filter(x => x!==z[1]), z[0]+" = "+z[1]+"."); };
const STEIGERN = [["groß","größer","am größten"],["klein","kleiner","am kleinsten"],["gut","besser","am besten"],["viel","mehr","am meisten"],["schnell","schneller","am schnellsten"],["hoch","höher","am höchsten"],["warm","wärmer","am wärmsten"],["gern","lieber","am liebsten"]];
const gSteigern = () => { const s=pick(STEIGERN), k=ri(1,2); const other=STEIGERN.filter(x => x!==s).map(x => x[k]); return MC("Steigere: "+s[0]+" – ? "+(k===1?"(1. Steigerungsstufe)":"(2. Steigerungsstufe)"), s[k], [s[0]+(k===1?"er":"est"), k===1?"am "+s[0]+"sten":s[0]+"er", pick(other)].filter(x => x!==s[k]).slice(0,3), s.join(" – ")+"."); };
const DASDASS = [["Ich hoffe, ___ du kommst.","dass","Bindewort: Man kann es nicht durch „dieses“ oder „welches“ ersetzen."],["___ Buch ist spannend.","Das","Begleiter: „Dieses Buch“ passt."],["Das Haus, ___ dort steht, ist alt.","das","Bezügliches Fürwort: „welches“ passt."],["Weißt du, ___ heute Ferien sind?","dass","Bindewort nach „Weißt du“."],["Er sagt, ___ er müde ist.","dass","Bindewort."],["___ ist mein Fahrrad.","Das","„Dieses ist mein Fahrrad“ passt."]];
const gDasDass = () => { const d=pick(DASDASS); return MC("das oder dass? „"+d[0]+"“", d[1], [d[1].toLowerCase()==="dass"?"das":"dass"], d[2]); };
const WORTFAM = [["fahren","Fahrer, Fahrrad, Fahrt",["Farbe, Farn, Fahne"]],["spielen","Spieler, Spielplatz, verspielt",["Spiegel, Spinne, spitz"]],["schreiben","Schreiber, Schrift, Schreibtisch",["Schrank, Schrei, schräg"]],["lesen","Leser, Lesebuch, lesbar",["Lehrer, leise, lecken"]],["backen","Bäcker, Backofen, Gebäck",["Backe, Bach, Becken"]],["wohnen","Wohnung, Bewohner, Wohnzimmer",["Wolle, Wolke, wollen"]]];
const gWortfam = () => { const w=pick(WORTFAM); return MC("Welche Wörter gehören zur Wortfamilie „"+w[0]+"“?", w[1], [w[2][0], pick(WORTFAM.filter(x => x!==w))[2][0]], "Eine Wortfamilie hat denselben Wortstamm."); };
const RS4 = [["Fa_rad (h oder hh?)","Fahrrad",["Fahhrad","Farrad","Fahrrat"]],["Wiese oder Wise?","Wiese",["Wise","Wieße","Wiesse"]],["Straße oder Strasse? (österreichisch)","Straße",["Strasse","Strase","Straaße"]],["Fluss oder Fluß?","Fluss",["Fluß","Flus","Fluhs"]],["Er weiß oder Er weis?","Er weiß",["Er weis","Er weiss","Er weihs"]],["Kopf oder Kobf?","Kopf",["Kobf","Kopff","Kophf"]],["Fernsehen oder Fernseen?","Fernsehen",["Fernseen","Fernseehn","Fernsen"]],["Ferien oder Ferin?","Ferien",["Ferin","Fehrien","Verien"]],["Vogel oder Fogel?","Vogel",["Fogel","Vohgel","Vogl"]],["fertig oder vertig?","fertig",["vertig","färtig","fertich"]],["Händler oder Hendler?","Händler",["Hendler","Hänndler","Hentler"]],["Zucker oder Zuker?","Zucker",["Zuker","Zukker","Zuckker"]]];
const gRS4 = () => { const r=pick(RS4); return MC("Welche Schreibung ist richtig? "+r[0], r[1], r[2], "Richtig: "+r[1]+"."); };
const WOERTERBUCH = () => { const ws=shuf(["Apfel","Ameise","Affe","Ast","Anker","Arzt","Auto","Abend","Angst","Atlas"]).slice(0,4); const first=ws.slice().sort((a,b) => a.localeCompare(b,"de"))[0]; return MC("Welches Wort steht im Wörterbuch zuerst?", first, ws.filter(w => w!==first), "Gleicher Anfangsbuchstabe? Dann den 2. Buchstaben vergleichen."); };
const TEXTSORTE = [["Ein Text, der Schritt für Schritt erklärt, wie man etwas macht, heißt …","Anleitung",["Märchen","Gedicht","Bericht"]],["Ein Text, in dem Tiere sprechen und am Ende eine Lehre steht, heißt …","Fabel",["Bericht","Brief","Anleitung"]],["Ein Text, der kurz und sachlich erzählt, was passiert ist (Wer? Was? Wann? Wo?), heißt …","Bericht",["Märchen","Gedicht","Fabel"]],["„Es war einmal …“ – so beginnt oft ein …","Märchen",["Bericht","Rezept","Brief"]],["Ein Text mit Strophen und Reimen ist meistens ein …","Gedicht",["Bericht","Brief","Lexikoneintrag"]],["In welcher Zeitform schreibt man meistens eine Erzählung?","Mitvergangenheit",["Zukunft","Gegenwart","in allen gleichzeitig"]],["Was gehört in die Einleitung einer Erzählung?","Wer, wo und wann",["Das Ende der Geschichte","Die spannendste Stelle","Die Unterschrift"]],["Was macht eine Erzählung spannend?","wörtliche Rede und treffende Wörter",["lauter gleiche Satzanfänge","nur sehr kurze Sätze ohne Inhalt","kein Schluss"]]];

/* ---------- Sachunterricht 4 ---------- */
const BL = [["Wien","Wien"],["Niederösterreich","St. Pölten"],["Oberösterreich","Linz"],["Salzburg","Salzburg"],["Tirol","Innsbruck"],["Vorarlberg","Bregenz"],["Kärnten","Klagenfurt"],["Steiermark","Graz"],["Burgenland","Eisenstadt"]];
const gBundesland = () => { const b=pick(BL); return Math.random()<.5 ? MCL("Wie heißt die Landeshauptstadt von "+b[0]+"?", b[1], BL.map(x => x[1]), b[0]+" – "+b[1]+".") : MCL("Von welchem Bundesland ist "+b[1]+" die Landeshauptstadt?", b[0], BL.map(x => x[0]), b[1]+" liegt in "+b[0]+"."); };
const OE = [["Wie viele Bundesländer hat Österreich?","9",["7","8","10"]],["Welches ist das flächenmäßig größte Bundesland?","Niederösterreich",["Tirol","Steiermark","Wien"]],["Welches ist das kleinste Bundesland?","Wien",["Vorarlberg","Burgenland","Salzburg"]],["Wie heißt der höchste Berg Österreichs?","Großglockner",["Dachstein","Schneeberg","Zugspitze"]],["Welcher Fluss fließt durch Wien, Linz und Krems?","die Donau",["die Mur","der Inn","die Enns"]],["Wie heißt der größte See, der ganz in Österreich liegt?","Attersee",["Bodensee","Neusiedler See","Wörthersee"]],["Welche Farben hat die österreichische Flagge?","Rot-Weiß-Rot",["Schwarz-Rot-Gold","Rot-Weiß-Blau","Grün-Weiß-Rot"]],["Wie heißt die Hauptstadt von Österreich?","Wien",["Salzburg","Graz","Linz"]],["Welches Bundesland liegt ganz im Westen?","Vorarlberg",["Burgenland","Kärnten","Wien"]],["Welches Bundesland liegt ganz im Osten?","Burgenland",["Tirol","Vorarlberg","Salzburg"]],["Welches Gebirge bedeckt einen großen Teil Österreichs?","die Alpen",["die Pyrenäen","der Harz","die Karpaten"]],["Durch welche Landeshauptstadt fließt die Mur?","Graz",["Linz","Innsbruck","Bregenz"]],["An welchem See liegt Bregenz?","Bodensee",["Attersee","Wörthersee","Neusiedler See"]],["Durch welche Landeshauptstadt fließt der Inn?","Innsbruck",["Graz","Salzburg","Klagenfurt"]]];
const NACHBAR = ["Deutschland","Tschechien","Slowakei","Ungarn","Slowenien","Italien","Schweiz","Liechtenstein"];
const gNachbar = () => { const n=pick(NACHBAR); return MC("Welches Land ist ein Nachbarland von Österreich?", n, shuf(["Frankreich","Polen","Spanien","Kroatien","Niederlande","Belgien","Dänemark","Serbien"]).slice(0,3), "Österreich hat 8 Nachbarländer: "+NACHBAR.join(", ")+"."); };
const WIEN4 = [["Wie viele Bezirke hat Wien?","23",["9","12","30"]],["Wie heißt der 1. Bezirk von Wien?","Innere Stadt",["Leopoldstadt","Favoriten","Döbling"]],["In welchem Gebäude in Wien arbeitet der Bundespräsident?","in der Hofburg",["im Stephansdom","im Riesenrad","im Prater"]],["Wo tagt das österreichische Parlament?","im Parlament an der Ringstraße in Wien",["in Salzburg","im Schloss Schönbrunn","in Graz"]],["Wie heißt die Prachtstraße rund um die Wiener Innenstadt?","Ringstraße",["Mariahilfer Straße","Donaukanal","Gürtel"]],["Wie heißt der größte Bezirk Wiens (Fläche)?","Donaustadt",["Innere Stadt","Josefstadt","Wieden"]]];
const GESCH = [["Wie hieß das römische Lager, aus dem Wien entstanden ist?","Vindobona",["Carnuntum","Juvavum","Lentia"]],["Welche Herrscherfamilie regierte Österreich über 600 Jahre?","die Habsburger",["die Römer","die Babenberger","die Wikinger"]],["Welche Kaiserin führte die Unterrichtspflicht ein (1774)?","Maria Theresia",["Sisi","Marie Antoinette","Maria Magdalena"]],["Wie hieß die Kaiserin, die man „Sisi“ nennt?","Elisabeth",["Maria Theresia","Sophie","Anna"]],["Seit wann ist Österreich eine Republik?","seit 1918",["seit 1500","seit 2000","seit 1776"]],["Seit wann ist Österreich Mitglied der EU?","seit 1995",["seit 1955","seit 1918","seit 2010"]],["Wer ist in Österreich das Staatsoberhaupt?","der Bundespräsident",["der Kaiser","der Bürgermeister","der Landeshauptmann"]],["Wie nennt man die Zeit vor sehr langer Zeit, als Menschen Steinwerkzeuge benutzten?","Steinzeit",["Neuzeit","Kaiserzeit","Eiszeit-Neuzeit"]],["Wie heißt die berühmte, über 25 000 Jahre alte Figur aus der Wachau?","Venus von Willendorf",["Ötzi","Mona Lisa","Venus von Milo"]],["Wo wurde der „Ötzi“ gefunden?","in den Ötztaler Alpen (Gletscher)",["im Neusiedler See","in Wien","im Wienerwald"]]];
const WASSER4 = [["Was passiert, wenn die Sonne Wasser erwärmt?","Es verdunstet.",["Es gefriert.","Es wird zu Stein.","Es verschwindet für immer."]],["Was bildet sich, wenn Wasserdampf abkühlt?","Wolken",["Sand","Eis am Boden","Wind"]],["Wie heißt der Weg des Wassers von Meer zu Wolke zu Regen und zurück?","Wasserkreislauf",["Wetterlauf","Flusskreis","Regenbahn"]],["Woher kommt in Wien das meiste Trinkwasser?","aus Quellen in den Bergen (Hochquellenleitung)",["aus der Donau","aus dem Meer","aus dem Regenfass"]],["Wie nennt man Wasser, das in der Kläranlage gereinigt wird?","Abwasser",["Trinkwasser","Mineralwasser","Grundwasser"]],["Wie nennt man Niederschlag als Eiskörner im Sommer?","Hagel",["Schnee","Tau","Nebel"]]];
const STROM = [["Was braucht ein Stromkreis, damit die Lampe leuchtet?","einen geschlossenen Kreis aus Batterie, Kabel und Lampe",["nur eine Lampe","nur ein Kabel","Wasser"]],["Welcher Stoff leitet Strom gut?","Kupfer (Metall)",["Holz","Gummi","Plastik"]],["Welcher Stoff leitet Strom nicht (Isolator)?","Gummi",["Kupfer","Eisen","Aluminium"]],["Warum darf man nie mit Gegenständen in die Steckdose fassen?","Strom aus der Steckdose ist lebensgefährlich.",["Die Steckdose geht kaputt.","Es wird dunkel.","Es macht nur ein bisschen Kribbeln."]],["Was macht ein Schalter im Stromkreis?","Er öffnet oder schließt den Stromkreis.",["Er macht den Strom stärker.","Er speichert Strom.","Er kühlt die Lampe."]],["Woher kommt umweltfreundlicher Strom?","aus Wasser, Wind und Sonne",["aus Kohle","aus Öl","aus Batterien im Müll"]]];
const KOERPER4 = [["Welches Organ pumpt das Blut durch den Körper?","das Herz",["die Lunge","der Magen","die Leber"]],["Womit atmen wir?","mit der Lunge",["mit dem Herzen","mit dem Magen","mit den Nieren"]],["Wie viele Knochen hat ein Erwachsener ungefähr?","über 200",["50","1 000","20"]],["Was schützt das Gehirn?","der Schädel",["die Rippen","das Becken","die Wirbelsäule"]],["Was schützen die Rippen?","Herz und Lunge",["das Gehirn","die Füße","die Augen"]],["Was verbindet Knochen beweglich miteinander?","Gelenke",["Haare","Zähne","Nägel"]],["Wohin kommt das Essen nach der Speiseröhre?","in den Magen",["in die Lunge","ins Herz","ins Gehirn"]],["Was arbeitet zusammen mit den Knochen, damit wir uns bewegen können?","die Muskeln",["die Haare","die Zähne","die Fingernägel"]]];
const FORSCH4 = [["Warum sieht man einen Löffel im Wasserglas „geknickt“?","Das Licht wird an der Wasseroberfläche gebrochen.",["Der Löffel verbiegt sich.","Das Glas ist kaputt.","Das Wasser ist zu kalt."]],["Was braucht ein Feuer zum Brennen?","Brennstoff, Sauerstoff (Luft) und Hitze",["nur Wasser","nur Wind","Sand und Eis"]],["Womit löscht man brennendes Fett in der Pfanne?","Deckel drauf – nie mit Wasser!",["mit viel Wasser","mit Pusten","mit Mehl und Wasser"]],["Was ist ein Hebel?","eine Stange, mit der man mit wenig Kraft viel heben kann",["ein Fahrzeug","ein Werkzeug zum Messen","eine Art Magnet"]],["Warum schwimmt ein großes Schiff aus Stahl?","Es verdrängt viel Wasser und ist innen hohl (voll Luft).",["Stahl ist leichter als Wasser.","Der Motor hält es oben.","Weil das Meer salzig ist."]],["Wobei hilft eine schiefe Ebene (Rampe)?","Lasten mit weniger Kraft hinaufzubewegen",["Dinge schneller abzukühlen","Strom zu sparen","Wasser zu reinigen"]]];
const gForschen4 = gL(FORSCH4);
const gPuls = () => { const p=ri(18,30), s=pick([15,10,20]); const f=60/s; return NUM("Du zählst in "+s+" Sekunden "+p+" Pulsschläge. Wie viele Schläge sind das in einer Minute?", p*f, "1 Minute = 60 s = "+f+" · "+s+" s → "+p+" · "+f+" = "+(p*f)+".", "Schläge"); };
const RAD = [["Ab welchem Alter darf man in Österreich nach bestandener Radfahrprüfung allein fahren?","ab 10 Jahren (oder mit 9, wenn man die 4. Klasse besucht)",["ab 6 Jahren","ab 16 Jahren","ab 14 Jahren ohne Prüfung"]],["Bis zu welchem Alter gilt in Österreich die Helmpflicht auf einem Fahrrad ohne Motor?","bis zum 12. Geburtstag",["bis zum 6. Geburtstag","bis zum 18. Geburtstag","es gibt keine"]],["Was zeigst du an, bevor du abbiegst?","die Richtung mit dem Arm",["gar nichts","mit der Klingel","mit dem Fuß"]],["Welche Farbe hat der Rückstrahler hinten am Fahrrad?","rot",["weiß","gelb","blau"]],["Welche Farbe hat das Licht vorne am Fahrrad?","weiß",["rot","grün","blau"]],["Was bedeutet ein rundes Schild mit rotem Rand und weißem Feld?","Fahrverbot",["Vorrang","Parkplatz","Radweg"]],["Was bedeutet ein dreieckiges Schild mit der Spitze nach unten?","Vorrang geben",["Stopp nur für Busse","Radweg","Einbahn"]],["Was bedeutet ein blaues rundes Schild mit weißem Fahrrad?","Radweg",["Fahrverbot für Räder","Fahrradgeschäft","Parkplatz"]],["Wer hat bei einer Kreuzung ohne Schilder Vorrang?","wer von rechts kommt",["wer von links kommt","wer schneller ist","wer lauter klingelt"]]];
const UMWELT = [["Wohin bringst du eine leere Plastikflasche mit Pfandzeichen?","zurück ins Geschäft (es gibt 25 Cent Pfand)",["in den Restmüll","in den Biomüll","ins Altpapier"]],["Wohin gehört ein leerer Joghurtbecher aus Plastik?","in den Gelben Sack / die Gelbe Tonne",["in den Restmüll","in den Biomüll","ins Altpapier"]],["Wohin gehört eine Bananenschale?","in den Biomüll",["ins Altglas","in den Gelben Sack","ins Altpapier"]],["Wohin gehört eine alte Zeitung?","ins Altpapier",["in den Biomüll","in den Restmüll","ins Altglas"]],["Wohin gehören leere Batterien?","zur Sammelstelle (nie in den Restmüll)",["in den Biomüll","ins Klo","in den Gelben Sack"]],["Was hilft der Umwelt?","mit dem Rad oder den Öffis fahren",["jede Strecke mit dem Auto fahren","das Licht immer brennen lassen","Wasser laufen lassen"]],["Was bedeutet „recyceln“?","Altes wiederverwerten",["Alles verbrennen","Müll vergraben","Neu kaufen"]]];

/* ---------- Englisch 4 ---------- */
const EN4 = [["Wie fragst du auf Englisch nach der Uhrzeit?","What time is it?",["How old are you?","Where are you from?","What's your name?"]],["„It's half past three.“ – Wie spät ist es?","halb vier",["drei Uhr","Viertel nach drei","halb drei"]],["Was heißt „Ich kann schwimmen.“?","I can swim.",["I like swim.","I am swim.","I have swim."]],["Was heißt „Wo wohnst du?“","Where do you live?",["What do you like?","Who are you?","How are you?"]],["Was bedeutet „I'm from Austria.“?","Ich komme aus Österreich.",["Ich fahre nach Österreich.","Ich mag Österreich.","Ich bin in Österreich geboren und lebe in England."]],["Was heißt „Er hat einen Hund.“?","He has got a dog.",["He is a dog.","He have a dog.","He can a dog."]],["Was bedeutet „Can I have an apple, please?“","Kann ich bitte einen Apfel haben?",["Ich mag Äpfel.","Wo ist der Apfel?","Der Apfel ist rot."]],["Was heißt „Mein Lieblingsessen ist Pizza.“?","My favourite food is pizza.",["I am pizza.","Pizza is my friend.","I have a pizza house."]],["Wie sagt man „Gute Nacht“?","Good night!",["Good morning!","Good afternoon!","Hello!"]],["Was heißt „It's sunny and warm.“?","Es ist sonnig und warm.",["Es regnet und ist kalt.","Es schneit.","Es ist windig."]]];

/* ---------- Musik 4 ---------- */
const MUSIK4 = [["Wie heißt die österreichische Bundeshymne?","Land der Berge, Land am Strome",["Stille Nacht","An der schönen blauen Donau","Freude schöner Götterfunken"]],["Wer komponierte „Die Zauberflöte“?","Wolfgang Amadeus Mozart",["Ludwig van Beethoven","Johann Strauss","Joseph Haydn"]],["In welcher Stadt wurde Mozart geboren?","Salzburg",["Wien","Linz","Graz"]],["Welcher Walzer gilt als heimliche Hymne Österreichs?","An der schönen blauen Donau",["Radetzky-Marsch","Für Elise","Die Moldau"]],["Wie heißt das Weihnachtslied, das in Oberndorf bei Salzburg entstand?","Stille Nacht",["O Tannenbaum","Jingle Bells","Leise rieselt der Schnee"]],["Wie viele Linien hat ein Notensystem?","5",["4","6","3"]],["Wie viele Viertelnoten passen in eine ganze Note?","4",["2","3","8"]],["Welcher Notenschlüssel steht meistens am Anfang für Flöte und Gesang?","Violinschlüssel",["Bassschlüssel","Hausschlüssel","Autoschlüssel"]],["Welcher berühmte Chor aus Wien ist ein Knabenchor?","die Wiener Sängerknaben",["die Wiener Philharmoniker","die Wiener Linien","die Wiener Staatsoper"]],["Wie heißt ein Musikstück für ein großes Orchester in mehreren Sätzen?","Sinfonie",["Kinderlied","Jodler","Rap"]]];

const DATA = [
{id:"deutsch", name:"Deutsch, Lesen, Schreiben", short:["Deutsch"], note:NOTE,
 books:[{t:"Sprach- und Lesebuch der Schule (4. Klasse)", d:"z. B. federleicht 4, Lesezug 4 – bei der Prüfungsschule fragen"}],
 tb:[
  {id:"lesen", title:"Lesen", items:[
    "Sachtexte und Erzählungen sinnerfassend lesen",
    "Fragen zum Text beantworten, auch zwischen den Zeilen",
    "Informationen aus Tabellen und Lexika entnehmen",
    "Ein Buch vorstellen"],
   tip:"Ein Lesetagebuch führen: Titel, Hauptfiguren, was passiert, wie es mir gefallen hat.",
   sets:[
    {txt:"Die Donau ist mit fast 2 900 Kilometern der zweitlängste Fluss Europas. Sie entspringt im Schwarzwald in Deutschland und mündet ins Schwarze Meer. Auf ihrem Weg fließt sie durch zehn Länder und vier Hauptstädte: Wien, Bratislava, Budapest und Belgrad. In Österreich ist die Donau etwa 350 Kilometer lang. Früher transportierten Schiffe Salz, Holz und Getreide auf der Donau. Heute fahren auch viele Ausflugsschiffe, zum Beispiel durch die Wachau.",
     qs:[MC("Wo entspringt die Donau?","Im Schwarzwald in Deutschland",["In den Alpen in Tirol","In Wien","Am Schwarzen Meer"],"Sie entspringt im Schwarzwald."),
      MC("Wohin mündet die Donau?","Ins Schwarze Meer",["In die Nordsee","Ins Mittelmeer","In den Bodensee"],"Sie mündet ins Schwarze Meer."),
      MC("Durch wie viele Länder fließt die Donau?","Durch zehn",["Durch vier","Durch zwei","Durch zwanzig"],"Zehn Länder."),
      MC("Welche Hauptstadt liegt NICHT an der Donau?","Prag",["Wien","Budapest","Bratislava"],"Genannt werden Wien, Bratislava, Budapest und Belgrad."),
      MC("Was wurde früher auf der Donau transportiert?","Salz, Holz und Getreide",["Autos und Computer","Nur Menschen","Erdöl und Plastik"],"Salz, Holz und Getreide.")]},
    {txt:"Der Fuchs und der Rabe: Ein Rabe saß mit einem Stück Käse im Schnabel auf einem Ast. Da kam ein hungriger Fuchs vorbei. „Was für ein schöner Vogel du bist!“, rief der Fuchs. „Wenn deine Stimme so schön ist wie deine Federn, bist du der König der Vögel.“ Der Rabe freute sich, öffnete den Schnabel und krächzte laut. Da fiel der Käse hinunter, und der Fuchs schnappte ihn sich. Lehre: Hüte dich vor Schmeichlern!",
     qs:[MC("Was für ein Text ist das?","Eine Fabel",["Ein Bericht","Ein Märchen mit Prinzessin","Ein Rezept"],"Tiere sprechen und am Ende steht eine Lehre."),
      MC("Was hat der Rabe im Schnabel?","Ein Stück Käse",["Einen Wurm","Ein Stück Brot","Eine Nuss"],"Ein Stück Käse."),
      MC("Warum lobt der Fuchs den Raben?","Weil er den Käse haben will",["Weil er den Raben wirklich mag","Weil er singen lernen will","Weil er König werden will"],"Der Fuchs ist hungrig und schlau."),
      MC("Was passiert, als der Rabe krächzt?","Der Käse fällt hinunter.",["Der Fuchs läuft weg.","Der Ast bricht.","Der Rabe wird König."],"Er öffnet den Schnabel und der Käse fällt."),
      MC("Was bedeutet die Lehre „Hüte dich vor Schmeichlern“?","Pass auf bei Leuten, die dir nur schöntun, um etwas zu bekommen",["Sing nie laut","Teile nie dein Essen","Füchse sind immer gefährlich"],"Ein Schmeichler lobt, um einen Vorteil zu haben.")]},
    {txt:"Bienen sind sehr wichtig für uns Menschen. Wenn sie von Blüte zu Blüte fliegen, um Nektar zu sammeln, tragen sie Blütenstaub (Pollen) mit. So werden die Blüten bestäubt, und es können Früchte wachsen – zum Beispiel Äpfel, Kirschen und Erdbeeren. In einem Bienenvolk leben eine Königin, viele tausend Arbeiterinnen und im Sommer einige Drohnen. Nur die Königin legt Eier. Aus dem Nektar machen die Bienen Honig.",
     qs:[MC("Warum sind Bienen wichtig?","Sie bestäuben Blüten, damit Früchte wachsen.",["Sie fressen Schädlinge.","Sie machen Wachs für Kerzen.","Sie vertreiben Wespen."],"Durch die Bestäubung wachsen Früchte."),
      MC("Was sammeln Bienen in den Blüten?","Nektar",["Wasser","Blätter","Samen"],"Sie sammeln Nektar."),
      MC("Wer legt im Bienenvolk die Eier?","Nur die Königin",["Alle Arbeiterinnen","Die Drohnen","Der Imker"],"Nur die Königin legt Eier."),
      MC("Was machen Bienen aus dem Nektar?","Honig",["Pollen","Wachs","Zucker"],"Aus Nektar wird Honig."),
      MC("Welche Frucht wird im Text NICHT genannt?","Banane",["Apfel","Kirsche","Erdbeere"],"Genannt werden Äpfel, Kirschen und Erdbeeren.")]}
   ]},
  {id:"schreiben", title:"Texte verfassen", items:[
    "Erzählungen mit Einleitung, Höhepunkt und Schluss schreiben",
    "Berichte sachlich schreiben (W-Fragen)",
    "Wörtliche Rede richtig setzen",
    "Briefe, Einladungen und Beschreibungen verfassen",
    "Eigene Texte überarbeiten"],
   tip:"Jede Woche einen kurzen Text schreiben und mit einer Checkliste überarbeiten: Satzanfänge, treffende Wörter, Satzzeichen.",
   pool:[gL(TEXTSORTE), gSatzzeichen, gZeitform, gDasDass]},
  {id:"rechtschreibung", title:"Rechtschreiben", items:[
    "das oder dass",
    "s, ss oder ß",
    "Wörter mit ie, h, Doppelmitlaut",
    "Wortfamilien und Ableiten (ä/e, äu/eu)",
    "Im Wörterbuch nachschlagen"],
   tip:"Fehlerwörter in eine eigene Kartei schreiben und jede Woche wiederholen.",
   pool:[gRS4, gDasDass, gWortfam, WOERTERBUCH, gGross]},
  {id:"sprache", title:"Sprache untersuchen", items:[
    "Wortarten: Nomen, Verb, Adjektiv, Artikel, Pronomen, Präposition, Bindewort",
    "Die vier Fälle",
    "Satzglieder: Subjekt, Prädikat, Ergänzungen",
    "Zeitformen: Gegenwart, Mitvergangenheit, Vergangenheit, Zukunft",
    "Steigerung der Adjektive"],
   tip:"Satzglieder mit Wortkarten umstellen: Was bleibt zusammen?",
   pool:[gWortart4, gL(FAELLE), gL(SATZGLIED), gZeitform, gZukunft, gSteigern, gVergangenheit]}
 ]},
{id:"mathe", name:"Mathematik", short:["Mathematik"], note:NOTE,
 books:[{t:"Mathematikbuch der Schule (4. Klasse)", d:"z. B. Alles klar! 4, Mathematik-Zauberei 4 – bei der Prüfungsschule fragen"}],
 tb:[
  {id:"zahlen", title:"Zahlen bis 1 000 000", items:[
    "Zahlen bis 1 Million lesen, schreiben und ordnen",
    "Stellenwerte (E, Z, H, T, ZT, HT)",
    "Runden auf Zehner, Hunderter, Tausender",
    "Vorgänger und Nachfolger"],
   tip:"Große Zahlen in Zeitungen suchen und laut vorlesen.",
   pool:[g4Stellen, g4Runden, g4Nachbar, g4Vergleich, g4Zerlegen, g4ZahlWort]},
  {id:"rechnen", title:"Schriftlich rechnen", items:[
    "Schriftlich addieren und subtrahieren",
    "Schriftlich multiplizieren (mit ein- und zweistelligen Zahlen)",
    "Schriftlich dividieren (durch einstellige Zahlen), mit Rest",
    "Punkt vor Strich und Klammern",
    "Probe rechnen"],
   tip:"Bei jeder schriftlichen Rechnung zuerst überschlagen: Kann das Ergebnis stimmen?",
   pool:[g4Kopf, g4PlusSchr, g4MinusSchr, g4MalSchr, g4DivSchr, g4DivRest, g4Klammer, g4Halb]},
  {id:"brueche", title:"Brüche", items:[
    "Halbe, Viertel, Drittel, Zehntel",
    "Brüche lesen und vergleichen",
    "Bruchteile von Mengen und Größen"],
   tip:"Eine Pizza oder Schokolade teilen – so werden Brüche sichtbar.",
   pool:[g4BruchVon, g4BruchName, g4BruchGroesser, g4BruchStunde]},
  {id:"groessen", title:"Größen", items:[
    "Längen: km, m, cm, mm",
    "Gewichte: t, kg, g",
    "Hohlmaße: l, ml",
    "Zeit: h, min, s, Zeitspannen",
    "Geld: Euro und Cent mit Komma"],
   tip:"Beim Einkaufen Preise zusammenzählen und Packungsgrößen vergleichen.",
   pool:[g4Gewicht, g4Laenge, g4Hohl, g4Zeit, g4Euro, g4Einheit]},
  {id:"geometrie", title:"Geometrie", items:[
    "Umfang und Flächeninhalt von Rechteck und Quadrat",
    "Rechte Winkel, parallele und normale Geraden",
    "Kreis mit dem Zirkel zeichnen",
    "Körper: Würfel, Quader, Pyramide, Kegel, Zylinder, Kugel"],
   tip:"Das eigene Zimmer ausmessen und den Umfang und die Fläche berechnen.",
   pool:[g4Umfang, g4Flaeche, g4Seite, gGeo4]},
  {id:"sachrechnen", title:"Sachaufgaben", items:[
    "Mehrschrittige Sachaufgaben lösen",
    "Tabellen und Diagramme lesen",
    "Mit Geld, Zeit und Längen rechnen"],
   tip:"Zu jeder Sachaufgabe Frage, Rechnung und Antwort aufschreiben.",
   pool:[g4TextKauf, g4TextTeil, g4TextWeg, g4TextRest, g4TextTabelle]}
 ]},
{id:"sachunterricht", name:"Sachunterricht", short:["Sach-","unterricht"], note:NOTE,
 books:[{t:"Sachunterrichtsbuch der Schule (4. Klasse)", d:"z. B. Sonnenklar! 4 – bei der Prüfungsschule fragen"}],
 tb:[
  {id:"oesterreich", title:"Österreich", items:[
    "Die 9 Bundesländer und ihre Landeshauptstädte",
    "Nachbarländer, Flüsse, Seen und Berge",
    "Karte lesen: Maßstab, Legende, Himmelsrichtungen"],
   tip:"Eine Österreich-Karte ohne Namen ausdrucken und die Bundesländer beschriften.",
   pool:[gBundesland, gL(OE), gNachbar, gL(WIEN4)]},
  {id:"geschichte", title:"Früher und heute", items:[
    "Steinzeit und Römer in Österreich",
    "Die Habsburger, Maria Theresia",
    "Österreich als Republik und in der EU",
    "Wie Wien entstanden ist"],
   tip:"Eine Zeitleiste auf einen langen Papierstreifen zeichnen.",
   pool:[gL(GESCH.slice(0,4)), gL(GESCH.slice(4,7)), gL(GESCH.slice(7)), gL(WIEN4)]},
  {id:"natur", title:"Natur und Technik", items:[
    "Der Wasserkreislauf",
    "Strom und Stromkreis",
    "Umweltschutz und Mülltrennung"],
   tip:"Einen einfachen Stromkreis mit Batterie, Kabel und Lämpchen bauen.",
   pool:[gL(WASSER4), gL(STROM), gL(UMWELT), gForschen4]},
  {id:"mensch", title:"Der menschliche Körper", items:[
    "Skelett, Muskeln und Gelenke",
    "Herz, Blutkreislauf und Atmung",
    "Verdauung und gesunde Ernährung",
    "Pubertät: der Körper verändert sich"],
   tip:"Vor und nach dem Laufen den Puls zählen und vergleichen.",
   pool:[gL(KOERPER4.slice(0,3)), gL(KOERPER4.slice(3,6)), gL(KOERPER4.slice(6)), gPuls]},
  {id:"verkehr", title:"Verkehr und Radfahrprüfung", items:[
    "Verkehrszeichen kennen",
    "Vorrangregeln",
    "Das verkehrssichere Fahrrad",
    "Richtig abbiegen und Handzeichen geben"],
   tip:"Den Schulweg zu Fuß und mit dem Rad gemeinsam üben.",
   pool:[gL(RAD.slice(0,3)), gL(RAD.slice(3,5)), gL(RAD.slice(5,8)), gL(RAD.slice(8).concat(RAD.slice(0,1)))]}
 ]},
{id:"englisch", name:"Englisch", short:["Englisch"], note:"Englisch ist in der 3. und 4. Schulstufe ein Pflichtgegenstand: Hören, Sprechen, einfaches Lesen und Schreiben.",
 books:[],
 tb:[
  {id:"hoeren", title:"Hören und Sprechen", items:[
    "Über sich, Familie und Hobbys sprechen",
    "Nach der Uhrzeit fragen",
    "Einkaufen und um etwas bitten",
    "Classroom English"],
   tip:"Jeden Tag drei englische Sätze über den eigenen Tag sagen.",
   pool:[gL(EN4), gEnSatz, gEnSatzRueck, enWort("monate","de")]},
  {id:"wortschatz", title:"Wortschatz", items:[
    "Monate und Wochentage",
    "Körper, Kleidung und Wetter",
    "Schule, Haus und Familie",
    "Tiere und Essen"],
   tip:"Wortkarten: vorne Englisch, hinten Deutsch – jeden Tag fünf Karten.",
   pool:[enWort("koerper","de"), enWort("schule","en"), enWort("familie","de"), enWort("wetter","en"), enWort("tiere","de"), enWort("essen","en"), gEnKategorie]}
 ]},
{id:"musik", name:"Musik und Kunst und Gestaltung", short:["Musik &","Kunst"], note:NOTE,
 books:[],
 tb:[
  {id:"musik-t", title:"Musik", items:[
    "Die Bundeshymne singen",
    "Österreichische Komponisten kennen",
    "Noten und Notenwerte lesen",
    "Instrumente des Orchesters"],
   tip:"Ein Stück von Mozart oder Strauss anhören und beschreiben: schnell/langsam, laut/leise?",
   pool:VS_MUSIK.concat(MUSIK4.map(x => MC(x[0],x[1],x[2],x[1]+".")))},
  {id:"kunst-t", title:"Kunst und Gestaltung", items:[
    "Farbenlehre: Grund-, Misch- und Komplementärfarben",
    "Perspektive: vorne groß, hinten klein",
    "Werke österreichischer Künstler betrachten",
    "Plastisch gestalten"],
   tip:"Im Belvedere oder Kunsthistorischen Museum ein Lieblingsbild aussuchen und nachmalen.",
   pool:VS_KUNST}
 ]},
VS_ORGA("4. Klasse","20 bis 30")
];
