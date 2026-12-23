/* 7. Schulstufe (3. Klasse Mittelschule / AHS) – Fragen-Generatoren und Fächer. Braucht ../ms-basis.js */
const NOTE = "Die Quizfragen orientieren sich am üblichen Stoff der 7. Schulstufe (3. Klasse Mittelschule bzw. AHS), nicht an einzelnen Buchseiten. Bei jedem Versuch kommen andere Fragen. Verbindlich sind der Lehrplan und die Vorgaben der Prüfungsschule.";

/* ================= MATHEMATIK ================= */
/* Rationale Zahlen */
const g7Plus = () => { const a=ri(-20,20), b=ri(-20,20); return NUM(neg(a)+" + "+kl(b)+" = ?", a+b, "Gleiche Vorzeichen: addieren. Verschiedene: subtrahieren, Vorzeichen der betragsgrößeren Zahl."); };
const g7Minus = () => { const a=ri(-15,15), b=ri(-15,15); return NUM(neg(a)+" − "+kl(b)+" = ?", a-b, "Minus einer Zahl = Plus der Gegenzahl: "+neg(a)+" + "+kl(-b)+"."); };
const g7Mal = () => { const a=ri(-9,9)||2, b=ri(-9,9)||-3; return Math.random()<.5 ? NUM(kl(a)+" · "+kl(b)+" = ?", a*b, "Gleiche Vorzeichen → plus, verschiedene → minus.") : NUM(neg(a*b)+" : "+kl(b)+" = ?", a, "Vorzeichenregel wie beim Multiplizieren."); };
const g7Temp = () => { const a=ri(-12,8), d=ri(3,15), up=Math.random()<.5; return NUM("Am Morgen hat es "+neg(a)+" °C. Bis Mittag wird es um "+d+" °C "+(up?"wärmer":"kälter")+". Wie viel Grad hat es dann?", up?a+d:a-d, (up?"+":"−")+d+" rechnen.", "°C"); };
const g7Vergl = () => { const a=ri(-20,20); let b; do{ b=ri(-20,20); }while(b===a); return MC("Welche Zahl ist größer?", neg(Math.max(a,b)), [neg(Math.min(a,b))], "Am Zahlenstrahl liegt die größere Zahl weiter rechts."); };
const g7Betrag = () => { const a=ri(-50,-1); return NUM("Wie groß ist der Betrag |"+neg(a)+"|?", -a, "Der Betrag ist der Abstand zur 0 – immer positiv."); };

/* Terme und Gleichungen */
/* 3x + 5 / 3x − 5 richtig schreiben, 1x als x */
const xk = (a,k) => (a===1?"":a)+"x "+(k<0?"− "+(-k):"+ "+k);
const nz = (a,b) => { let n; do{ n=ri(a,b); }while(n===0); return n; };
const g7Zus = () => { let a, b, c; do{ a=ri(2,9); b=ri(2,9); c=ri(2,9); }while(a+b-c<2); return MCL("Vereinfache: "+a+"x + "+b+"x − "+c+"x", (a+b-c)+"x", [(a+b+c)+"x", (a+b-c)+"x²", (a*b-c)+"x", (a+b-c+1)+"x"], "Gleichartige Glieder zusammenfassen: ("+a+" + "+b+" − "+c+")x."); };
const g7Einsetzen = () => { const x=ri(-5,6), a=ri(2,6), b=nz(-9,9); return NUM("Berechne "+a+"x "+(b<0?"− "+(-b):"+ "+b)+" für x = "+neg(x)+".", a*x+b, a+" · "+kl(x)+(b<0?" − "+(-b):" + "+b)+" = "+neg(a*x+b)+"."); };
const g7Glg = () => { const x=ri(-8,12), a=ri(2,9), b=nz(-15,15); return NUM("Löse: "+a+"x "+(b<0?"− "+(-b):"+ "+b)+" = "+neg(a*x+b), x, "Zuerst "+(b<0?"+ "+(-b):"− "+b)+" auf beiden Seiten, dann : "+a+".", ""); };
const g7Klammer = () => { let a, b, c; do{ a=ri(2,7); b=ri(1,9); c=ri(1,9); }while(a*b===c||b===c); return MCL("Löse die Klammer auf: "+a+"(x + "+b+") − "+c, xk(a,a*b-c), [xk(a,b-c), xk(a,a*b+c), xk(a+1,a*b-c), xk(a,c-a*b)], a+" · x + "+a+" · "+b+" − "+c+"."); };
const g7GlgBeide = () => { let x, a, c, b, d; do{ x=ri(-6,9); a=ri(4,9); c=ri(1,a-1); b=nz(-10,10); d=a*x+b-c*x; }while(d===0); return NUM("Löse: "+xk(a,b)+" = "+xk(c,d), x, "x-Glieder auf eine Seite: "+(a-c===1?"":a-c)+"x = "+neg(d-b)+"."); };
const g7Text = () => { const x=ri(5,30), a=ri(2,5), b=ri(3,20); return NUM("Wenn man eine Zahl mit "+a+" multipliziert und "+b+" addiert, erhält man "+(a*x+b)+". Wie heißt die Zahl?", x, "Gleichung: "+a+"x + "+b+" = "+(a*x+b)+"."); };

/* Prozent und Zinsen */
const g7PW = () => { const p=pick([5,10,12,15,20,25,30,40,50,75]), G=ri(2,40)*20; return DEC(p+" % von "+fmt(G)+" = ?", dzk(G*p/100), G+" · "+p+" : 100."); };
const g7PS = () => { let G,p; do{ G=pick([20,40,50,80,120,200,400,500]); p=pick([5,10,15,20,25,40,60,75]); }while((G*p)%100); return NUM((G*p/100)+" von "+G+" sind wie viel Prozent?", p, "{Anteil/Grundwert} · 100 = "+(G*p/100)+" : "+G+" · 100.", "%"); };
const g7GW = () => { const p=pick([10,20,25,50]), W=ri(2,30)*5; return NUM(W+" sind "+p+" % – wie groß ist der Grundwert?", W*100/p, W+" : "+p+" · 100."); };
const g7Rabatt = () => { const pr=ri(4,40)*5, p=pick([10,20,25,30,50]); return DEC("Eine Jacke kostet "+pr+" €. Es gibt "+p+" % Rabatt. Wie viel kostet sie jetzt?", dzk(pr*(100-p)/100), pr+" € · "+(100-p)+" %.", "€"); };
const g7MwSt = () => { const n=ri(5,60)*10; return DEC("Ein Gerät kostet ohne Mehrwertsteuer "+n+" €. In Österreich kommen 20 % USt dazu. Wie viel kostet es mit Steuer?", dzk(n*1.2), n+" · 1,2.", "€"); };
const g7Zins = () => { const K=ri(2,50)*100, p=pick([1,2,3,4,5]); return DEC(fmt(K)+" € werden ein Jahr lang mit "+p+" % verzinst. Wie viel Zinsen bekommt man (ohne Steuer)?", dzk(K*p/100), "Z = {K · p/100}.", "€"); };

/* Proportionalität */
const g7Direkt = () => { const n=ri(2,9), p=ri(2,12), m=ri(3,15); return NUM(n+" Hefte kosten "+(n*p)+" €. Wie viel kosten "+m+" Hefte?", m*p, "Direkt proportional: 1 Heft kostet "+p+" €, also "+m+" · "+p+".", "€"); };
const g7Indirekt = () => { const a=pick([2,3,4,5,6]), t=pick([12,18,24,30,36,60]), b=pick([2,3,4,6,12].filter(x => (a*t)%x===0 && x!==a)); return NUM(a+" Arbeiter brauchen "+t+" Stunden. Wie lange brauchen "+b+" Arbeiter (gleiches Tempo)?", a*t/b, "Indirekt proportional: "+a+" · "+t+" = "+(a*t)+" Arbeitsstunden, : "+b+".", "h"); };
const g7Welche = () => { const t=pick([["Anzahl der Brötchen und Preis","direkt proportional"],["Geschwindigkeit und Fahrzeit für dieselbe Strecke","indirekt proportional"],["Liter Benzin und Kosten","direkt proportional"],["Anzahl der Personen und Anteil an einer Pizza","indirekt proportional"],["Alter und Körpergröße eines Menschen","nicht proportional"],["Arbeitszeit und Lohn bei Stundenlohn","direkt proportional"]]); return MCL("Wie hängen diese Größen zusammen: "+t[0]+"?", t[1], ["direkt proportional","indirekt proportional","nicht proportional"], t[1]+"."); };
const g7Massstab = () => { const m=pick([25000,50000,100000,200000]), cm=ri(2,12); return DEC("Karte 1 : "+fmt(m)+": "+cm+" cm entsprechen wie vielen km?", dzk(cm*m/100000), cm+" · "+fmt(m)+" cm = "+fmt(cm*m)+" cm.", "km"); };

/* Flächen */
const g7Dreieck = () => { const g=ri(3,16), h=ri(2,12)*2; return NUM("Dreieck: g = "+g+" cm, h = "+h+" cm. Flächeninhalt?", g*h/2, "A = {g · h/2}.", "cm²"); };
const g7Parallelogramm = () => { const a=ri(3,15), h=ri(2,12); return NUM("Parallelogramm: a = "+a+" cm, h = "+h+" cm. Flächeninhalt?", a*h, "A = a · hₐ.", "cm²"); };
const g7Trapez = () => { const a=ri(6,16), c=ri(2,a-2), h=ri(2,10)*2; return NUM("Trapez: a = "+a+" cm, c = "+c+" cm, h = "+h+" cm. Flächeninhalt?", (a+c)*h/2, "A = {(a + c) · h/2}.", "cm²"); };
const g7Raute = () => { const e=ri(3,14)*2, f=ri(2,12); return NUM("Raute: e = "+e+" cm, f = "+f+" cm. Flächeninhalt?", e*f/2, "A = {e · f/2}.", "cm²"); };
const g7Winkel = () => { const a=ri(20,90), b=ri(20,160-a); return Math.random()<.6 ? NUM("Im Dreieck sind α = "+a+"° und β = "+b+"°. Wie groß ist γ?", 180-a-b, "Winkelsumme im Dreieck: 180°.", "°") : NUM("Im Viereck sind drei Winkel "+a+"°, "+b+"° und 90°. Wie groß ist der vierte?", 270-a-b, "Winkelsumme im Viereck: 360°.", "°"); };

/* Pythagoras und Prismen */
const TRIP = [[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20],[7,24,25],[15,20,25]];
const g7Hyp = () => { const t=pick(TRIP); return NUM("Rechtwinkliges Dreieck: Katheten a = "+t[0]+" cm, b = "+t[1]+" cm. Wie lang ist die Hypotenuse c?", t[2], "c² = "+t[0]+"² + "+t[1]+"² = "+(t[2]*t[2])+" → c = "+t[2]+".", "cm"); };
const g7Kath = () => { const t=pick(TRIP); return NUM("Rechtwinkliges Dreieck: c = "+t[2]+" cm, a = "+t[0]+" cm. Wie lang ist b?", t[1], "b² = "+t[2]+"² − "+t[0]+"² = "+(t[1]*t[1])+".", "cm"); };
const g7Rechtw = () => { const t=pick(TRIP), ok=Math.random()<.5; const c=ok?t[2]:t[2]+1; return MC("Ist ein Dreieck mit den Seiten "+t[0]+", "+t[1]+" und "+c+" cm rechtwinklig?", ok?"Ja":"Nein", [ok?"Nein":"Ja"], t[0]+"² + "+t[1]+"² = "+(t[2]*t[2])+(ok?" = ":" ≠ ")+c+"² ("+(c*c)+")."); };
const g7Prisma = () => { const k=ri(0,1), h=ri(3,12);
  if(k===0){ const g=ri(3,10), hd=ri(2,8)*2; return NUM("Dreiecksprisma: Grundfläche Dreieck mit g = "+g+" cm und h = "+hd+" cm, Körperhöhe "+h+" cm. Volumen?", g*hd/2*h, "V = G · h = "+(g*hd/2)+" · "+h+".", "cm³"); }
  const a=ri(2,10), b=ri(2,10); return NUM("Quader (Prisma) mit Grundfläche "+a+" cm × "+b+" cm und Höhe "+h+" cm. Volumen?", a*b*h, "V = G · h.", "cm³"); };

/* Statistik */
const g7Mittel = () => { const n=ri(4,6); let a=Array.from({length:n},() => ri(1,20)); const s=a.reduce((x,y)=>x+y,0); const fix=(n-s%n)%n; a[0]+=fix; const m=(s+fix)/n; return NUM("Berechne den Mittelwert: "+a.join(", "), m, "Summe "+(s+fix)+" : "+n+" = "+m+"."); };
const g7Median = () => { const a=Array.from({length:pick([5,7])},() => ri(1,50)); const s=a.slice().sort((x,y)=>x-y); return NUM("Wie groß ist der Median (Zentralwert) von: "+a.join(", ")+"?", s[(s.length-1)/2], "Der Größe nach ordnen: "+s.join(", ")+" – der mittlere Wert."); };
const g7Spann = () => { const a=Array.from({length:6},() => ri(-5,30)); return NUM("Wie groß ist die Spannweite: "+a.map(neg).join("; ")+"?", Math.max(...a)-Math.min(...a), "Größter − kleinster Wert."); };
const g7Rel = () => { const n=pick([20,25,40,50]), k=ri(1,n/2); return DEC("Von "+n+" Kindern kommen "+k+" mit dem Rad. Wie viel Prozent sind das?", dzk(k*100/n), k+" : "+n+" · 100.", "%"); };

/* ================= DEUTSCH ================= */
const D7_SCHREIBEN = [
 ["Was ist eine Charakteristik?","eine Beschreibung des Wesens einer Person (Eigenschaften mit Belegen)",["eine Nacherzählung","eine Bauanleitung","ein Gedicht"]],
 ["In welcher Zeitform schreibt man eine Inhaltsangabe?","Präsens",["Präteritum","Futur","Plusquamperfekt"]],
 ["Was gehört NICHT in eine Inhaltsangabe?","wörtliche Rede und eigene Spannung",["die wichtigsten Handlungsschritte","eine Einleitung mit Titel und Autor","sachliche Sprache"]],
 ["Wie gibt man in einer Inhaltsangabe Gesagtes wieder?","in indirekter Rede oder eigenen Worten",["immer wörtlich mit Anführungszeichen","gar nicht","als Gedicht"]],
 ["Was beantwortet die Einleitung einer Inhaltsangabe?","Titel, Autor/in, Textsorte und Thema",["das Ende der Geschichte","die eigene Meinung","den Lieblingssatz"]],
 ["Was ist ein Bericht?","eine sachliche Darstellung eines Ereignisses (W-Fragen)",["eine spannende Fantasiegeschichte","eine Meinung","eine Werbung"]],
 ["In welcher Zeitform schreibt man einen Bericht meistens?","Präteritum",["Präsens","Futur","Konjunktiv"]],
 ["Was ist ein Argument?","eine Behauptung mit Begründung und Beispiel",["eine Frage","ein Reim","eine Überschrift"]],
 ["Was ist ein Leserbrief?","eine Meinungsäußerung zu einem Zeitungsartikel",["eine Bestellung","ein Bericht über einen Unfall","ein Lebenslauf"]],
 ["Wie heißt die Schreibform, die Ablauf und Ergebnis z. B. eines Versuchs festhält?","Protokoll",["Märchen","Glosse","Gedicht"]],
 ["Was ist ein Exzerpt?","ein Auszug der wichtigsten Informationen aus einem Text",["eine Ausrede","ein Reim","eine Einladung"]],
 ["Wozu dient eine Gliederung vor dem Schreiben?","um den Text logisch aufzubauen",["um Wörter zu zählen","um Fehler zu machen","um den Titel zu verstecken"]]];
const D7_RS = [
 ["Welche Schreibung ist richtig?","Rhythmus",["Rythmus","Rhytmus","Rhytmuss"]],["Welche Schreibung ist richtig?","Standard",["Standart","Standarth","Stantard"]],
 ["Welche Schreibung ist richtig?","Maschine",["Maschiene","Machine","Mashine"]],["Welche Schreibung ist richtig?","Interesse",["Intresse","Interresse","Inderesse"]],
 ["Welche Schreibung ist richtig?","Reparatur",["Reperatur","Repparatur","Reparatuhr"]],["Welche Schreibung ist richtig?","Atmosphäre",["Athmosphäre","Atmosfäre","Atmossphäre"]],
 ["Zusammen oder getrennt? „Wir wollen heute ___ (Rad fahren).“","Rad fahren",["radfahren","Radfahren","rad Fahren"],"Nomen + Verb meist getrennt: Rad fahren (aber: das Radfahren)."],
 ["Zusammen oder getrennt? „Er ist ___ (spazieren gehen).“","spazieren gegangen",["spazierengegangen","Spazieren gegangen","spazieren Gegangen"],"Verb + Verb: getrennt."],
 ["Komma? „Ich weiß nicht ___ ob er kommt.“","Komma vor „ob“",["kein Komma","Komma nach „ob“","Komma nach „Ich“"],"Vor einem Gliedsatz steht ein Komma."],
 ["Komma? „Der Mann ___ der dort steht ___ ist mein Onkel.“","Komma vor „der“ und nach „steht“",["nur vor „der“","kein Komma","nur nach „Mann“ und „Onkel“"],"Ein eingeschobener Relativsatz wird mit Kommas eingeschlossen."],
 ["das oder dass? „Es ist wichtig, ___ du lernst.“","dass",["das"],"Bindewort."],["Groß oder klein? „Wir gehen ___ (abends) ins Kino.“","abends",["Abends"],"Zeitangabe mit -s ist ein Adverb → klein."],
 ["Groß oder klein? „Am ___ (Abend) gehen wir ins Kino.“","Abend",["abend"],"Nach „am“ (an dem) → Nomen → groß."],["Groß oder klein? „Das ___ (Beste) kommt zum Schluss.“","Beste",["beste"],"Nominalisiertes Adjektiv nach „das“."]];
const D7_GRAM = [
 ["„Der Brief wird geschrieben.“ – Aktiv oder Passiv?","Passiv",["Aktiv"],"Passiv: werden + Partizip II."],
 ["Setze ins Passiv: „Die Lehrerin lobt den Schüler.“","Der Schüler wird von der Lehrerin gelobt.",["Der Schüler lobt die Lehrerin.","Die Lehrerin wurde gelobt.","Der Schüler hat gelobt."],"Das Akkusativobjekt wird zum Subjekt."],
 ["Welche Form ist Konjunktiv II von „ich habe“?","ich hätte",["ich habe gehabt","ich hatte","ich habe"],"Konjunktiv II: hätte, wäre, würde …"],
 ["Welche Form ist Konjunktiv I (indirekte Rede) von „er ist“?","er sei",["er wäre","er war","er ist gewesen"],"Konjunktiv I: er sei, er habe, er komme."],
 ["„Wenn ich Zeit hätte, käme ich.“ – Welcher Modus?","Konjunktiv II",["Indikativ","Imperativ","Konjunktiv I"],"Unwirkliches/Wunsch → Konjunktiv II."],
 ["„Ich glaube, dass es regnet.“ – Was ist „dass es regnet“?","Gliedsatz (Nebensatz)",["Hauptsatz","Satzreihe","Ausruf"],"Gliedsatz: Verb am Ende, eingeleitet mit Konjunktion."],
 ["Wo steht im Gliedsatz das gebeugte Verb?","am Ende",["an zweiter Stelle","am Anfang","gar nicht"],"Beispiel: …, weil es regnet."],
 ["„Das rote Auto des Nachbarn“ – was ist „rote“?","Attribut (Beifügung)",["Subjekt","Prädikat","Objekt"],"Attribute beschreiben ein Nomen näher."],
 ["Welcher Satz ist eine Satzreihe?","Es regnet, und wir bleiben zu Hause.",["Weil es regnet, bleiben wir zu Hause.","Wir bleiben zu Hause.","Der Hund, der bellt, ist meiner."],"Satzreihe: zwei Hauptsätze."],
 ["Welche Wortart ist „trotz“?","Präposition",["Konjunktion","Adverb","Pronomen"],"trotz + Genitiv."],
 ["Welcher Fall folgt auf „wegen“ (Standardsprache)?","Genitiv",["Dativ","Akkusativ","Nominativ"],"wegen des Wetters."],
 ["Was ist ein Imperativ?","die Befehlsform (Komm!)",["die Möglichkeitsform","die Vergangenheit","ein Nomen"],"Imperativ = Befehlsform."],
 ["„Er sagte, er sei krank.“ – Welche Redeform?","indirekte Rede",["direkte Rede","Monolog","Ausruf"],"Indirekte Rede mit Konjunktiv I."],
 ["Welcher Gliedsatz gibt einen Grund an?","Kausalsatz (weil …)",["Temporalsatz (als …)","Konditionalsatz (wenn …)","Finalsatz (damit …)"],"Kausal = Grund."]];
const D7_LIT = [
 ["Was ist eine Ballade?","ein Gedicht, das eine spannende Geschichte erzählt",["ein Sachtext","ein Brief","ein Werbespruch"]],
 ["Wer schrieb die Ballade „Der Zauberlehrling“?","Johann Wolfgang von Goethe",["Friedrich Schiller","Christine Nöstlinger","Bertolt Brecht"]],
 ["Was ist eine Kurzgeschichte typischerweise?","ein kurzer Text mit unvermitteltem Anfang und offenem Ende",["ein langer Roman","ein Theaterstück","ein Lexikonartikel"]],
 ["Wie heißt der Sprecher in einem Gedicht?","lyrisches Ich",["Erzähler","Autor","Moderator"]],
 ["Was ist eine Metapher?","ein bildhafter Vergleich ohne „wie“ (z. B. „Lebensabend“)",["ein Reim","eine Frage","eine Wiederholung am Zeilenanfang"]],
 ["„Er ist stark wie ein Bär.“ – Welches Stilmittel?","Vergleich",["Metapher","Personifikation","Alliteration"]],
 ["„Die Sonne lacht.“ – Welches Stilmittel?","Personifikation",["Vergleich","Ironie","Ellipse"]],
 ["Welche österreichische Autorin schrieb viele Kinderbücher wie „Konrad oder Das Kind aus der Konservenbüchse“?","Christine Nöstlinger",["Astrid Lindgren","Cornelia Funke","Erich Kästner"]],
 ["Was ist ein Ich-Erzähler?","Der Erzähler ist selbst eine Figur der Geschichte.",["Der Erzähler weiß alles über alle.","Es gibt keinen Erzähler.","Der Autor spricht zum Leser über Politik."]],
 ["Was ist eine Pointe?","der überraschende Schluss (z. B. eines Witzes)",["die Einleitung","der Titel","die Hauptfigur"]],
 ["Was ist ein Drama?","ein Text für das Theater, in Szenen und Akten",["ein trauriges Gedicht","ein Zeitungsartikel","eine Sage"]],
 ["Was ist ein Jugendbuch typischerweise?","eine Geschichte mit jugendlichen Hauptfiguren und ihren Problemen",["ein Schulbuch","ein Kochbuch","ein Wörterbuch"]]];

/* ================= ENGLISCH ================= */
const E7_G = [
 ["Yesterday I ___ (go) to the cinema.","went",["go","have gone","goed"],"Past simple – unregelmäßig: go – went."],
 ["I ___ (never / be) to London.","have never been",["never was","never am","had never be"],"Present perfect: Erfahrung ohne Zeitangabe."],
 ["She ___ (live) here since 2020.","has lived",["lives","lived","is living since"],"since/for → present perfect."],
 ["Look at the clouds! It ___ rain.","is going to",["will","rains","is raining to"],"Sichtbares Anzeichen → going to."],
 ["I think it ___ be sunny tomorrow.","will",["is going","goes","would"],"Vermutung → will."],
 ["If it rains, we ___ at home.","will stay",["would stay","stay will","stayed"],"If-Satz Typ 1: if + present, will + Grundform."],
 ["This is the ___ film I have ever seen.","best",["goodest","better","most good"],"good – better – best."],
 ["My bag is ___ than yours.","heavier",["more heavy","heavyer","heaviest"],"heavy – heavier."],
 ["Is there ___ milk in the fridge?","any",["some","many","a"],"Fragen/Verneinung → any."],
 ["How ___ apples do you need?","many",["much","lot","any"],"Zählbar → many."],
 ["You ___ wear a helmet. It's the law.","must",["mustn't","can","may"],"Pflicht → must."],
 ["You ___ use your phone during the test.","mustn't",["needn't","must","can"],"Verbot → mustn't."],
 ["While I ___ TV, the phone rang.","was watching",["watched","am watching","watch"],"Past progressive für die laufende Handlung."],
 ["He ___ his homework yet.","hasn't done",["didn't do","doesn't do","not done"],"yet → present perfect."]];
const E7_W = [["Umwelt","environment"],["Verschmutzung","pollution"],["erneuerbare Energie","renewable energy"],["Ferien/Urlaub","holiday"],["Unterkunft","accommodation"],["Gepäck","luggage"],["Gesundheit","health"],["Verletzung","injury"],["Krankenpflegerin / Krankenpfleger","nurse"],
 ["Erfindung","invention"],["Abenteuer","adventure"],["Freundschaft","friendship"],["Streit","argument"],["Werbung","advertisement"],["Nachrichten","news"],["Zeitung","newspaper"],["sich entschuldigen","apologise"],["vorschlagen","suggest"],["sich verlassen auf","rely on"],["gefährlich","dangerous"],
 ["zuverlässig","reliable"],["ehrlich","honest"],["neugierig","curious"],["schüchtern","shy"],["Wettbewerb","competition"],["Bewerbung","application"],["im Ausland","abroad"],["Verkehr","traffic"]];
const gE7De = () => { const w=pick(E7_W); return MCL("Was heißt „"+w[0]+"“ auf Englisch?", w[1], E7_W.map(x => x[1]), w[0]+" = "+w[1]+"."); };
const gE7En = () => { const w=pick(E7_W); return MCL("Was heißt „"+w[1]+"“ auf Deutsch?", w[0], E7_W.map(x => x[0]), w[1]+" = "+w[0]+"."); };
const gE7G = () => { const x=pick(E7_G); return MC(x[0],x[1],x[2],x[3]); };
/* Sprechen und Schreiben: Meinung, E-Mail, Erlebnisse, Pläne */
const E7_K = [
 ["Welche Wendung leitet deine Meinung ein?","In my opinion …",["Once upon a time …","Best wishes, …","How much is …?"],"In my opinion … = Meiner Meinung nach …"],
 ["Du bist nicht einverstanden. Was sagst du höflich?","I'm afraid I disagree.",["You are stupid.","I agree with you.","Never mind."],"I disagree = Ich bin anderer Meinung."],
 ["Welches Wort leitet einen Grund ein?","because",["but","then","although"],"because = weil."],
 ["„On the one hand …“ Wie geht es weiter?","on the other hand …",["in the other hand …","on the second hand …","on other side …"],"einerseits … andererseits."],
 ["Wie beginnt eine E-Mail an einen Freund?","Hi Tom,",["Dear Sir or Madam,","To whom it may concern","Good evening Tom!!"],"Informell: Hi … oder Dear + Vorname."],
 ["Wie endet eine E-Mail an eine Freundin?","Best wishes, Lena",["Yours faithfully, Lena","The end","Over and out"],"Yours faithfully ist für sehr förmliche Briefe."],
 ["Was schreibst du, wenn du eine Antwort möchtest?","Write back soon!",["Write behind!","Come back write!","Answer me now!"],"Write back soon! = Schreib bald zurück!"],
 ["„I'm looking forward to ___ you.“","seeing",["see","saw","seen"],"looking forward to + -ing."],
 ["Du erzählst von deinem letzten Urlaub. Welche Zeit verwendest du?","past simple",["present simple","will-future","present progressive"],"Abgeschlossen: We went, we saw, we swam."],
 ["Welche Reihenfolge passt für eine Geschichte?","First …, then …, after that …, finally …",["Finally …, first …, then …","Then …, finally …, first …","After that …, first …, finally …"],"Zuerst, dann, danach, schließlich."],
 ["„Next summer I ___ visit my cousin. I've already bought the ticket.“","am going to",["will to","going","visited"],"Fester Plan: going to."],
 ["Du hast nicht verstanden. Was sagst du?","Sorry, could you say that again, please?",["What?!","I don't care.","You're welcome."],"Höflich nachfragen mit could you …, please."],
 ["„What did you do at the weekend?“ Welche Antwort passt?","I went swimming with my friends.",["I go swimming tomorrow.","I'm swimming.","Yes, I did."],"did → Antwort im past simple."],
 ["Jemand sagt: „I've failed my test.“ Was antwortest du?","Oh, I'm sorry to hear that.",["Congratulations!","You're welcome.","Nice to meet you."],"Mitgefühl zeigen: I'm sorry to hear that."]];
const E7_IRR = [["go","went","gone"],["see","saw","seen"],["take","took","taken"],["write","wrote","written"],["buy","bought","bought"],["think","thought","thought"],["bring","brought","brought"],["eat","ate","eaten"],["speak","spoke","spoken"],["swim","swam","swum"],["catch","caught","caught"],["fly","flew","flown"]];
const gE7Irr = () => { const v=pick(E7_IRR), k=ri(1,2); return MCL((k===1?"Past simple":"Past participle")+" von „"+v[0]+"“?", v[k], E7_IRR.map(x => x[k]).concat([v[0]+"ed"]), v.join(" – ")+"."); };

/* ================= GESCHICHTE ================= */
const G7_NZ = [
 ["Wer erfand um 1450 den Buchdruck mit beweglichen Lettern?","Johannes Gutenberg",["Martin Luther","Leonardo da Vinci","Christoph Kolumbus"]],
 ["In welchem Jahr erreichte Kolumbus Amerika?","1492",["1350","1517","1648"]],
 ["Wer veröffentlichte 1517 die 95 Thesen und löste die Reformation aus?","Martin Luther",["Johannes Calvin","Kaiser Karl V.","Galileo Galilei"]],
 ["Wie nennt man die Epoche der „Wiedergeburt“ der Antike in Kunst und Wissenschaft?","Renaissance",["Barock","Romantik","Gotik"]],
 ["Was war der Ablasshandel?","Kauf von Sündenerlass bei der Kirche",["Handel mit Gewürzen","Verkauf von Land","Tausch von Briefmarken"]],
 ["Welcher Krieg dauerte von 1618 bis 1648?","Dreißigjähriger Krieg",["Hundertjähriger Krieg","Siebenjähriger Krieg","Erster Weltkrieg"]],
 ["Welche Stadt wurde 1529 und 1683 von den Osmanen belagert?","Wien",["Graz","Salzburg","Innsbruck"]],
 ["Wer behauptete, dass sich die Erde um die Sonne dreht (heliozentrisches Weltbild)?","Nikolaus Kopernikus",["Aristoteles","Ptolemäus","Gutenberg"]],
 ["Welche Folge hatte die Eroberung Amerikas für die indigene Bevölkerung?","Millionen starben durch Krieg und eingeschleppte Krankheiten",["Sie wurden reich","Nichts änderte sich","Sie eroberten Europa"]],
 ["Wie hieß der Habsburger, in dessen Reich „die Sonne nie unterging“?","Karl V.",["Joseph II.","Franz Joseph I.","Rudolf I."]],
 ["Was war die Gegenreformation?","die Erneuerung und Stärkung der katholischen Kirche",["ein Bauernaufstand","eine Erfindung","eine Entdeckungsfahrt"]],
 ["Welcher Kunststil prägt viele Kirchen und Schlösser in Österreich (z. B. Melk, Belvedere)?","Barock",["Gotik","Romanik","Bauhaus"]]];
const G7_REV = [
 ["Welche Habsburgerin führte 1774 die allgemeine Unterrichtspflicht ein?","Maria Theresia",["Sisi","Marie Antoinette","Maria Stuart"]],
 ["Welcher Kaiser erließ das Toleranzpatent (1781)?","Joseph II.",["Leopold I.","Franz II.","Karl VI."]],
 ["Was forderte die Aufklärung?","Vernunft, Freiheit und Gleichheit der Menschen",["mehr Macht für den König","Abschaffung der Schulen","Rückkehr ins Mittelalter"]],
 ["Was bedeutet Absolutismus?","Der Herrscher hat die alleinige, uneingeschränkte Macht.",["Das Volk wählt alle Regierungen.","Es gibt keinen Staat.","Die Kirche regiert allein."]],
 ["Welcher König sagte angeblich „Der Staat bin ich“?","Ludwig XIV.",["Ludwig XVI.","Napoleon","Friedrich II."]],
 ["Wann begann die Französische Revolution (Sturm auf die Bastille)?","1789",["1492","1848","1914"]],
 ["Was war das Motto der Französischen Revolution?","Freiheit, Gleichheit, Brüderlichkeit",["Gott, König, Vaterland","Brot und Spiele","Ordnung und Fleiß"]],
 ["Welches Dokument entstand 1776 in Amerika?","die Unabhängigkeitserklärung",["die Magna Carta","der Westfälische Friede","das Toleranzpatent"]],
 ["Wer krönte sich 1804 selbst zum Kaiser der Franzosen?","Napoleon Bonaparte",["Ludwig XVI.","Metternich","Robespierre"]],
 ["Wo wurde 1814/15 Europa nach Napoleon neu geordnet?","beim Wiener Kongress",["in Versailles","in Rom","in Berlin"]],
 ["Was forderte die Revolution von 1848 in Wien?","Verfassung, Pressefreiheit, Ende der Grundherrschaft",["einen neuen Kaiser aus Frankreich","Abschaffung der Schulen","mehr Steuern"]],
 ["Wer war ab 1848 fast 68 Jahre Kaiser von Österreich?","Franz Joseph I.",["Joseph II.","Karl I.","Ferdinand I."]]];
const G7_IND = [
 ["Welche Erfindung trieb die Industrialisierung besonders an?","die Dampfmaschine",["das Smartphone","das Rad","der Buchdruck"]],
 ["In welchem Land begann die Industrialisierung?","England (Großbritannien)",["Österreich","Russland","Italien"]],
 ["Was war die „soziale Frage“?","die Not der Arbeiterfamilien (Armut, lange Arbeitszeiten, Kinderarbeit)",["eine Quizsendung","die Frage nach dem Wahlrecht der Kaiser","ein Steuergesetz"]],
 ["Wie lange arbeiteten Fabrikarbeiter um 1850 oft am Tag?","12 bis 16 Stunden",["4 Stunden","8 Stunden mit Urlaub","gar nicht"]],
 ["Wie hieß die erste Dampfeisenbahn-Strecke in Österreich (1837)?","Kaiser-Ferdinands-Nordbahn",["Westbahn","Semmeringbahn","Südbahn"]],
 ["Welche Bahnstrecke über die Alpen ist UNESCO-Welterbe?","Semmeringbahn",["Westbahn","U-Bahn Wien","Tauernbahn"]],
 ["Was sind Gewerkschaften?","Zusammenschlüsse von Arbeitnehmern für bessere Arbeitsbedingungen",["Firmenbesitzer","Banken","Kirchen"]],
 ["Wie nennt man die Verstädterung durch Zuzug in die Fabrikstädte?","Urbanisierung",["Globalisierung","Kolonialisierung","Digitalisierung"]],
 ["Was war Kolonialismus?","Europäische Staaten beherrschten und beuteten Gebiete in anderen Kontinenten aus.",["ein Kunststil","eine Krankheit","ein Sport"]],
 ["Welche Energiequelle wurde für Dampfmaschinen vor allem verbrannt?","Kohle",["Uran","Wind","Sonne"]],
 ["Was ist Fließbandarbeit?","Arbeitsteilung, bei der jeder nur einen Arbeitsschritt macht",["Arbeit am Fluss","Heimarbeit","Handwerk allein"]],
 ["Wer kämpfte in Österreich für die Rechte der Arbeiter (Gründer der Sozialdemokratie 1888/89)?","Victor Adler",["Metternich","Mozart","Radetzky"]]];
const G7_POL = [
 ["Ab welchem Alter darf man in Österreich bei Wahlen wählen?","ab 16",["ab 14","ab 18","ab 21"]],
 ["Was bedeutet Gewaltenteilung?","Gesetzgebung, Regierung und Gerichte sind getrennt.",["Der Kanzler hat alle Macht.","Polizei und Militär regieren.","Es gibt nur ein Gericht."]],
 ["Wer beschließt in Österreich die Bundesgesetze?","das Parlament (Nationalrat und Bundesrat)",["der Bundespräsident allein","die Polizei","die Landeshauptleute"]],
 ["Was sind Menschenrechte?","Rechte, die allen Menschen von Geburt an zustehen",["Rechte nur für Erwachsene","Rechte nur für Staatsbürger mit Arbeit","Regeln für Sport"]],
 ["Was bedeutet „Demokratie“ wörtlich?","Herrschaft des Volkes",["Herrschaft eines Einzelnen","Herrschaft der Reichen","Herrschaft der Kirche"]],
 ["Was garantiert die Pressefreiheit?","Medien dürfen ohne Zensur berichten.",["Zeitungen sind gratis.","Nur der Staat darf Zeitungen drucken.","Man darf nichts kritisieren."]],
 ["Was ist eine Petition oder ein Volksbegehren?","ein Anliegen, das viele Menschen mit Unterschrift unterstützen",["eine Steuer","ein Gerichtsurteil","ein Verbot"]],
 ["Welche Rechte haben Kinder laut UN-Kinderrechtskonvention?","z. B. Recht auf Bildung, Schutz vor Gewalt, Mitsprache",["Recht auf Autofahren","Pflicht zur Arbeit","keine besonderen Rechte"]],
 ["Was ist Zivilcourage?","mutig für andere eintreten, wenn Unrecht geschieht",["sich überall heraushalten","nur an sich denken","Uniform tragen"]],
 ["Wer ist in Österreich der Regierungschef?","der Bundeskanzler / die Bundeskanzlerin",["der Bundespräsident","der Bürgermeister von Wien","der Präsident des Nationalrats"]],
 ["Wie viele Abgeordnete hat der Nationalrat?","183",["100","9","500"]],
 ["Was ist Propaganda?","gezielte, einseitige Beeinflussung von Meinungen",["neutrale Information","ein Wahlrecht","eine Sportart"]]];

/* ================= GEOGRAFIE ================= */
const GE7_OE = [
 ["Welche Großlandschaft nimmt den größten Teil Österreichs ein?","die Alpen",["das Alpenvorland","das Granit- und Gneishochland","das Wiener Becken"]],
 ["Wie heißt das Hochland nördlich der Donau im Mühl- und Waldviertel?","Granit- und Gneishochland (Böhmische Masse)",["Alpenvorland","Pannonisches Tiefland","Karpaten"]],
 ["Wie viele Einwohner hat Österreich ungefähr?","rund 9 Millionen",["rund 2 Millionen","rund 20 Millionen","rund 90 Millionen"]],
 ["Wie viele Einwohner hat Wien ungefähr?","rund 2 Millionen",["rund 500 000","rund 5 Millionen","rund 9 Millionen"]],
 ["Welcher See ist ein Steppensee an der Grenze zu Ungarn?","Neusiedler See",["Attersee","Bodensee","Wörthersee"]],
 ["Welcher Fluss entwässert fast ganz Österreich?","Donau",["Rhein","Elbe","Po"]],
 ["Welches Bundesland hat die meisten Einwohner?","Wien",["Niederösterreich","Tirol","Steiermark"]],
 ["Wie heißt der längste Gletscher Österreichs?","Pasterze",["Hintertuxer Gletscher","Dachsteingletscher","Aletschgletscher"]],
 ["Wo liegt das Wiener Becken?","im Osten Österreichs zwischen Alpen und Karpaten",["in Vorarlberg","in Kärnten","in Tirol"]],
 ["Was ist ein Nationalpark?","ein geschütztes Gebiet für Natur, Tiere und Pflanzen",["ein Vergnügungspark","eine Autobahn","ein Industriegebiet"]],
 ["Wie heißt Österreichs ältester und größter Nationalpark?","Hohe Tauern",["Donau-Auen","Thayatal","Kalkalpen"]],
 ["Welche Stadt ist die zweitgrößte Österreichs?","Graz",["Linz","Salzburg","Innsbruck"]]];
const GE7_WI = [
 ["Welcher Wirtschaftssektor beschäftigt in Österreich die meisten Menschen?","Dienstleistungen (tertiärer Sektor)",["Landwirtschaft","Bergbau","Fischerei"]],
 ["Welche Energieform liefert in Österreich den größten Teil des Stroms?","Wasserkraft",["Atomkraft","Kohle","Erdöl"]],
 ["Gibt es in Österreich ein Atomkraftwerk in Betrieb?","Nein – Zwentendorf ging nach der Volksabstimmung 1978 nie in Betrieb.",["Ja, mehrere","Ja, in Wien","Ja, in Linz"]],
 ["Was ist ein wichtiger Wirtschaftszweig in Tirol und Salzburg?","Tourismus",["Erdölförderung","Hochseefischerei","Bananenanbau"]],
 ["Was ist der Wirtschaftskreislauf?","Geld und Güter fließen zwischen Haushalten, Unternehmen, Staat und Banken",["ein Fahrradrennen","der Wasserkreislauf","ein Stromkreis"]],
 ["Was zahlen Arbeitnehmer vom Bruttolohn ab?","Steuern und Sozialversicherung",["nichts","nur Miete","Strafen"]],
 ["Was bleibt nach Abzügen vom Bruttolohn?","der Nettolohn",["der Umsatz","der Gewinn","die Pension"]],
 ["Was ist ein Lehrberuf?","eine Ausbildung im Betrieb mit Berufsschule",["ein Studium","ein Hobby","eine Ferialarbeit"]],
 ["Wo wird in Österreich viel Stahl erzeugt?","in Linz und Donawitz",["in Bregenz","in Eisenstadt","in Kitzbühel"]],
 ["Was bedeutet „Export“?","Waren ins Ausland verkaufen",["Waren aus dem Ausland kaufen","Waren verschenken","Waren vernichten"]],
 ["Was ist Arbeitslosigkeit?","Menschen, die arbeiten wollen, finden keine Stelle.",["Menschen in Pension","Kinder in der Schule","Urlaub"]],
 ["Was macht das AMS (Arbeitsmarktservice)?","Es hilft bei Jobsuche und Arbeitslosigkeit.",["Es druckt Geld.","Es baut Straßen.","Es macht Gesetze."]]];
const GE7_RAUM = [
 ["Was ist ein Ballungsraum?","ein Gebiet mit sehr vielen Menschen, Wohnungen und Betrieben",["eine Wüste","ein Nationalpark","ein Bergsee"]],
 ["Was bedeutet Pendeln?","regelmäßig zwischen Wohnort und Arbeits-/Schulort fahren",["auf einer Schaukel sitzen","umziehen","in Pension gehen"]],
 ["Warum ziehen Menschen aus Bergtälern weg?","wenig Arbeitsplätze und Infrastruktur",["zu viele Schulen","zu warmes Wetter","zu viele Krankenhäuser"]],
 ["Was ist Bodenversiegelung?","Boden wird zubetoniert oder asphaltiert",["Boden wird gedüngt","Boden wird bewässert","Boden wird gepflügt"]],
 ["Was ist ein Problem des Massentourismus in den Alpen?","Verkehr, Zersiedelung und Umweltschäden",["zu wenig Gäste","zu viel Ruhe","zu wenig Geld"]],
 ["Was ist eine Raumordnung?","Planung, wo gewohnt, gearbeitet und Natur geschützt wird",["Ordnung im Kinderzimmer","eine Sportregel","ein Stadtplan"]],
 ["Wie heißt das Netz aus U-Bahn, Bim und Bus in Wien?","öffentlicher Verkehr (Öffis)",["Autobahn","Radweg","Flugverkehr"]],
 ["Was ist eine Mure?","ein Schlamm- und Gesteinsstrom nach Starkregen",["ein Fisch","ein Gletscher","ein Bergsee"]],
 ["Wovor schützen Lawinenverbauungen?","vor Lawinen",["vor Hochwasser am Meer","vor Hitze","vor Lärm"]],
 ["Was ist ein Klimaticket?","eine Jahreskarte für öffentliche Verkehrsmittel",["ein Konzertticket","ein Flugticket","eine Wetter-App"]]];

/* ================= BIOLOGIE ================= */
const B7_KREIS = [
 ["Wie heißen die Blutgefäße, die vom Herzen wegführen?","Arterien",["Venen","Kapillaren","Nerven"]],
 ["Wie heißen die Blutgefäße, die zum Herzen hinführen?","Venen",["Arterien","Sehnen","Bronchien"]],
 ["Welche Blutzellen transportieren Sauerstoff?","rote Blutkörperchen",["weiße Blutkörperchen","Blutplättchen","Nervenzellen"]],
 ["Welche Blutzellen wehren Krankheitserreger ab?","weiße Blutkörperchen",["rote Blutkörperchen","Blutplättchen","Muskelzellen"]],
 ["Wozu dienen Blutplättchen?","zur Blutgerinnung (Wundverschluss)",["zum Sauerstofftransport","zur Verdauung","zum Denken"]],
 ["Wo findet der Gasaustausch in der Lunge statt?","in den Lungenbläschen",["in der Luftröhre","im Kehlkopf","im Zwerchfell"]],
 ["Von welchem Gas ist in der Ausatemluft viel mehr als in der Einatemluft?","Kohlenstoffdioxid",["Sauerstoff","Stickstoff","Helium"]],
 ["Wie viele Kammern hat das menschliche Herz?","4 (zwei Vorhöfe, zwei Kammern)",["2","3","6"]],
 ["Wie oft schlägt das Herz eines Erwachsenen in Ruhe etwa pro Minute?","60–80-mal",["10-mal","200-mal","1 000-mal"]],
 ["Was schadet Lunge und Gefäßen besonders?","Rauchen",["Schwimmen","Spazierengehen","Gemüse"]],
 ["Was ist der Lungenkreislauf?","Blut fließt vom Herzen zur Lunge und mit Sauerstoff zurück",["Blut fließt in die Beine","Luft fließt in den Magen","Nahrung fließt in die Lunge"]],
 ["Welcher Muskel unterstützt die Atmung unter der Lunge?","Zwerchfell",["Bizeps","Herzmuskel","Wadenmuskel"]]];
const B7_VERD = [
 ["Wo beginnt die Verdauung von Kohlenhydraten?","im Mund (Speichel)",["im Dickdarm","in der Lunge","in der Leber"]],
 ["Was produziert der Magen zur Verdauung?","Magensäure und Enzyme",["Galle","Insulin","Blut"]],
 ["Welches Organ bildet die Galle?","die Leber",["der Magen","die Niere","das Herz"]],
 ["Wo werden die meisten Nährstoffe ins Blut aufgenommen?","im Dünndarm",["im Magen","im Dickdarm","in der Speiseröhre"]],
 ["Was entzieht der Dickdarm dem Speisebrei vor allem?","Wasser",["Zucker","Eiweiß","Vitamine"]],
 ["Welches Hormon der Bauchspeicheldrüse senkt den Blutzucker?","Insulin",["Adrenalin","Testosteron","Melatonin"]],
 ["Was sind Enzyme?","Stoffe, die Nahrung in kleine Bausteine zerlegen",["Vitamine","Bakterien","Knochen"]],
 ["Welche Nährstoffe sind Bausteine für Muskeln?","Eiweiße (Proteine)",["Fette","Ballaststoffe","Wasser"]],
 ["Wofür sind Ballaststoffe gut?","für eine gesunde Verdauung",["für die Haarfarbe","für das Sehen","für den Herzschlag"]],
 ["Welche Krankheit entsteht oft durch zu viel Zucker und Bewegungsmangel?","Diabetes Typ 2",["Schnupfen","Masern","Sonnenbrand"]],
 ["Was misst der BMI (Body-Mass-Index) ungefähr?","das Verhältnis von Gewicht zu Körpergröße",["die Intelligenz","den Puls","die Sehkraft"]],
 ["Was ist eine Essstörung?","eine Krankheit, bei der Essen das Leben bestimmt (z. B. Magersucht)",["eine Allergie gegen Nüsse","eine Diät","Appetit"]]];
const B7_NERV = [
 ["Was steuert alle Vorgänge im Körper?","das Nervensystem mit dem Gehirn",["der Magen","die Haut","die Knochen"]],
 ["Was gehört zum zentralen Nervensystem?","Gehirn und Rückenmark",["Herz und Lunge","Arme und Beine","Magen und Darm"]],
 ["Was ist ein Reflex?","eine schnelle, unwillkürliche Reaktion (z. B. Kniesehnenreflex)",["eine Erinnerung","ein Traum","eine Entscheidung"]],
 ["Wo liegt die Netzhaut?","im Auge",["im Ohr","in der Nase","auf der Zunge"]],
 ["Was regelt die Pupille?","wie viel Licht ins Auge fällt",["das Hören","das Riechen","das Gleichgewicht"]],
 ["Wo sitzt der Gleichgewichtssinn?","im Innenohr",["im Auge","in der Nase","im Magen"]],
 ["Wie heißt der Botenstoff bei Stress, der das Herz schneller schlagen lässt?","Adrenalin",["Insulin","Melatonin","Vitamin C"]],
 ["Was sind Hormone?","Botenstoffe, die über das Blut wirken",["Muskelfasern","Knochen","Haare"]],
 ["Welche Sinnesorgane gibt es?","Auge, Ohr, Nase, Zunge, Haut",["Herz, Lunge, Leber","Magen, Darm","Knochen, Muskeln"]],
 ["Was schadet dem Gehör dauerhaft?","laute Musik über Kopfhörer",["leise Gespräche","Vogelgezwitscher","Schlafen"]],
 ["Warum ist Schlaf wichtig für das Gehirn?","Es verarbeitet und speichert Gelerntes.",["Es wächst nur im Schlaf.","Es braucht keinen Schlaf.","Es löscht alles."]],
 ["Was bewirkt Alkohol im Gehirn?","verlangsamte Reaktionen und schlechtere Urteilskraft",["mehr Konzentration","bessere Noten","schärferes Sehen"]]];
const B7_GES = [
 ["Was macht das Immunsystem?","Es wehrt Krankheitserreger ab.",["Es verdaut Nahrung.","Es pumpt Blut.","Es bewegt Muskeln."]],
 ["Wie wirkt eine Impfung?","Der Körper bildet Abwehrstoffe, ohne schwer krank zu werden.",["Sie tötet alle Bakterien im Körper.","Sie ersetzt das Immunsystem.","Sie wirkt nur gegen Schmerzen."]],
 ["Wogegen helfen Antibiotika?","gegen Bakterien",["gegen Viren","gegen Kopfweh immer","gegen Allergien"]],
 ["Wodurch wird eine Grippe verursacht?","durch Viren",["durch Bakterien","durch Kälte allein","durch Pilze"]],
 ["Was passiert in der Pubertät?","Hormone verändern Körper und Gefühle.",["Man wird kleiner.","Nichts.","Man verliert das Gedächtnis."]],
 ["Was ist die Menstruation?","die monatliche Regelblutung",["ein Hautausschlag","eine Erkältung","eine Verletzung"]],
 ["Was schützt beim Geschlechtsverkehr vor Schwangerschaft und sexuell übertragbaren Krankheiten?","das Kondom",["die Pille allein","Duschen danach","nichts"]],
 ["Was bedeutet „Nein heißt Nein“?","Jeder Mensch bestimmt selbst über seinen Körper.",["Man muss immer Ja sagen.","Nein gilt nur für Erwachsene.","Das ist ein Spiel."]],
 ["Was ist eine Allergie?","eine Überreaktion des Immunsystems auf harmlose Stoffe",["eine Infektion","eine Knochenkrankheit","eine Erkältung"]],
 ["Wie viele Stunden Schlaf brauchen Jugendliche etwa?","8–10 Stunden",["4 Stunden","12–14 Stunden","2 Stunden"]],
 ["Was ist Sucht?","ein Zwang, etwas immer wieder zu tun oder zu nehmen",["ein Hobby","eine gesunde Gewohnheit","Müdigkeit"]],
 ["Wohin können sich Jugendliche anonym mit Sorgen wenden?","Rat auf Draht (147)",["Feuerwehr (122)","Polizei (133) immer","nirgends"]]];

/* ================= PHYSIK ================= */
const g7Speed = () => { const k=ri(0,2);
  if(k===0){ const v=pick([30,40,50,60,80,100,120]), t=pick([2,3,4]); return NUM("Ein Auto fährt "+t+" h lang mit "+v+" km/h. Wie weit kommt es?", v*t, "s = v · t.", "km"); }
  if(k===1){ const t=pick([2,3,4,5]), v=pick([60,70,80,90,120]); return NUM("Ein Zug fährt "+(v*t)+" km in "+t+" h. Durchschnittsgeschwindigkeit?", v, "v = {s/t}.", "km/h"); }
  const ms=pick([5,10,15,20,25,30]); return NUM(ms+" m/s sind wie viele km/h?", Math.round(ms*36)/10, "m/s · 3,6 = km/h.", "km/h"); };
const g7Gewicht = () => { const m=ri(2,90); return NUM("Welche Gewichtskraft hat ein Körper mit "+m+" kg auf der Erde (g ≈ 10 N/kg)?", m*10, "F = m · g.", "N"); };
const g7Hebel = () => { const F1=pick([10,20,30,40,50]), a1=pick([2,3,4,6]), a2=pick([1,2,3].filter(x => (F1*a1)%x===0 && x<a1)); return NUM("Hebel: "+F1+" N wirken "+a1+" m vom Drehpunkt. Welche Kraft muss "+a2+" m auf der anderen Seite wirken, damit Gleichgewicht herrscht?", F1*a1/a2, "Hebelgesetz: F₁ · a₁ = F₂ · a₂.", "N"); };
const g7Druck = () => { const F=pick([100,200,400,600,800,1000]), A=pick([2,4,5,10]); return NUM("Eine Kraft von "+F+" N wirkt auf "+A+" cm². Wie groß ist der Druck in N/cm²?", F/A, "p = {F/A}.", "N/cm²"); };
const g7Weg = () => { const v=pick([4,5,15,20,50,60,80,100]), t=ri(2,6), km=v>=50; return Math.random()<.5 ? NUM("Du fährst "+t+(km?" h":" s")+" lang mit "+v+(km?" km/h":" m/s")+". Wie weit kommst du?", v*t, "s = v · t = "+v+" · "+t+".", km?"km":"m") : NUM("Wie lange braucht man für "+v*t+(km?" km":" m")+" bei "+v+(km?" km/h":" m/s")+"?", t, "t = {s/v} = "+v*t+" : "+v+".", km?"h":"s"); };
const g7Arbeit = () => { const F=ri(2,30)*10, s=ri(2,9); return NUM("Du hebst eine Kiste mit "+F+" N "+s+" m hoch. Wie viel Arbeit verrichtest du?", F*s, "W = F · s = "+F+" · "+s+".", "J"); };
const g7Leistung = () => { const W=pick([600,1200,1800,3000,6000]), t=pick([2,3,5,10,60]); return NUM("Eine Arbeit von "+W+" J wird in "+t+" s verrichtet. Wie groß ist die Leistung?", W/t, "P = {W/t}.", "W"); };
const P7_KRAFT = [
 ["In welcher Einheit misst man Kraft?","Newton (N)",["Kilogramm (kg)","Joule (J)","Watt (W)"]],
 ["Was ist der Unterschied zwischen Masse und Gewichtskraft?","Masse (kg) ist überall gleich, die Gewichtskraft (N) hängt vom Ort ab.",["Es gibt keinen.","Masse ändert sich am Mond.","Gewichtskraft misst man in Metern."]],
 ["Womit misst man Kräfte?","mit dem Kraftmesser (Federwaage)",["mit dem Thermometer","mit dem Lineal","mit der Uhr"]],
 ["Was besagt das Trägheitsgesetz?","Ein Körper bleibt in Ruhe oder Bewegung, solange keine Kraft wirkt.",["Alles bleibt immer stehen.","Schwere Körper fallen schneller.","Kraft ist Masse mal Zeit."]],
 ["Warum soll man im Auto angeschnallt sein?","Bei einer Vollbremsung bewegt sich der Körper wegen der Trägheit weiter.",["Damit man nicht friert.","Weil der Sitz sonst bricht.","Das ist egal."]],
 ["Was ist Reibung?","eine Kraft, die Bewegung bremst",["eine Lichtart","ein Magnet","eine Energiequelle"]],
 ["Wo ist Reibung erwünscht?","bei Autoreifen auf der Straße",["im Fahrradlager","beim Eislaufen bergab","in Maschinenzahnrädern"]],
 ["Was macht eine schiefe Ebene?","Sie verringert die nötige Kraft, verlängert aber den Weg.",["Sie spart Energie insgesamt.","Sie erhöht die Kraft.","Nichts."]],
 ["Wo ist der Auftrieb im Wasser größer?","in Salzwasser (dichter)",["in Süßwasser","gleich","in der Luft"]],
 ["Warum schwimmt ein Schiff aus Stahl?","Es verdrängt so viel Wasser, wie es wiegt.",["Stahl ist leichter als Wasser.","Wegen des Motors.","Wegen des Windes."]],
 ["Was misst ein Barometer?","den Luftdruck",["die Temperatur","die Windgeschwindigkeit","die Luftfeuchtigkeit"]],
 ["Warum hat ein Messer eine scharfe Schneide?","Kleine Fläche → großer Druck",["Damit es leichter ist","Damit es glänzt","Kleine Fläche → kleiner Druck"]]];
const P7_ENERGIE = [
 ["Welche Energieform hat ein fahrendes Auto?","Bewegungsenergie",["Lageenergie","chemische Energie allein","Kernenergie"]],
 ["Welche Energieform hat ein Stein oben auf dem Berg?","Lageenergie (potenzielle Energie)",["Bewegungsenergie","elektrische Energie","Wärme"]],
 ["Was besagt der Energieerhaltungssatz?","Energie geht nicht verloren, sie wird nur umgewandelt.",["Energie entsteht aus dem Nichts.","Energie verschwindet beim Bremsen.","Energie gibt es nur im Sommer."]],
 ["In welcher Einheit misst man Energie?","Joule (J)",["Newton (N)","Watt (W)","Volt (V)"]],
 ["In welcher Einheit misst man Leistung?","Watt (W)",["Joule (J)","Newton (N)","Meter (m)"]],
 ["Was wandelt ein Wasserkraftwerk um?","Bewegungsenergie des Wassers in elektrische Energie",["Wärme in Licht","Licht in Wärme","Strom in Wasser"]],
 ["Was wandelt eine Solarzelle um?","Licht in elektrische Energie",["Wind in Wärme","Strom in Licht","Wärme in Bewegung"]],
 ["Welche Energieform ist in Lebensmitteln gespeichert?","chemische Energie",["Lageenergie","Kernenergie","magnetische Energie"]],
 ["Was ist eine erneuerbare Energiequelle?","Wind, Sonne, Wasser",["Kohle","Erdöl","Erdgas"]],
 ["Wie wird Wärme durch eine Metallstange weitergegeben?","durch Wärmeleitung",["durch Strahlung allein","durch Strömung","gar nicht"]],
 ["Wie kommt die Wärme der Sonne zur Erde?","durch Wärmestrahlung",["durch Wärmeleitung","durch Strömung","durch Kabel"]],
 ["Was ist ein guter Wärmedämmer?","Styropor oder Wolle",["Kupfer","Aluminium","Eisen"]]];

/* ================= DIGITALE GRUNDBILDUNG ================= */
const DG7_DATEN = [
 ["Womit beginnt in einer Tabellenkalkulation eine Formel?","mit =",["mit #","mit ?","mit !"]],
 ["Was berechnet =SUMME(A1:A5)?","die Summe der Zellen A1 bis A5",["den Mittelwert","nur A1 und A5","die Anzahl der Zellen"]],
 ["Welche Funktion berechnet den Durchschnitt?","=MITTELWERT()",["=SUMME()","=MAX()","=ANZAHL()"]],
 ["Wie heißt das Feld, in dem Spalte B und Zeile 3 sich treffen?","B3",["3B","B-3","Zelle 23"]],
 ["Welches Diagramm zeigt Anteile an einem Ganzen gut?","Kreisdiagramm",["Liniendiagramm","Streudiagramm","Tabelle"]],
 ["Welches Diagramm zeigt eine Entwicklung über die Zeit gut?","Liniendiagramm",["Kreisdiagramm","Tortendiagramm","Mindmap"]],
 ["Was macht ein $-Zeichen in =$A$1?","Es macht den Zellbezug absolut (bleibt beim Kopieren gleich).",["Es rechnet in Dollar.","Es löscht die Zelle.","Es färbt die Zelle."]],
 ["Was ist eine Datenbank?","eine geordnete Sammlung von Daten",["ein Gerät zum Drucken","ein Virus","eine Webseite für Spiele"]],
 ["Was ist ein Backup?","eine Sicherungskopie",["ein Fehler","ein Passwort","eine App"]],
 ["Was bedeutet „Cloud“?","Daten werden auf Servern im Internet gespeichert",["Daten liegen auf einem USB-Stick","Wetterdaten","ein Drucker"]],
 ["Was ist ein Dateiformat für Tabellen?",".xlsx oder .csv",[".mp3",".jpg",".exe"]],
 ["Was zählt =ANZAHL(A1:A10)?","wie viele Zellen eine Zahl enthalten",["die Summe","den größten Wert","die Buchstaben"]]];
const DG7_MEDIEN = [
 ["Was ist das Urheberrecht?","Es schützt Werke wie Musik, Bilder und Texte ihrer Schöpfer.",["Es erlaubt alles zu kopieren.","Es gilt nur für Bücher.","Es schützt Passwörter."]],
 ["Darfst du ein fremdes Foto aus dem Internet einfach auf deiner Webseite verwenden?","Nein, nur mit Erlaubnis oder passender Lizenz",["Ja, immer","Ja, wenn es schön ist","Ja, wenn man den Namen weglässt"]],
 ["Was bedeutet eine Creative-Commons-Lizenz?","Der Urheber erlaubt bestimmte Nutzungen unter Bedingungen.",["Das Bild ist verboten.","Man muss zahlen.","Es ist ein Virus."]],
 ["Was ist ein Deepfake?","ein mit KI gefälschtes Video oder Bild",["ein sehr tiefes Foto","ein Virus","ein Unterwasserfilm"]],
 ["Wie überprüft man eine Nachricht?","Quelle prüfen, mehrere seriöse Medien vergleichen",["sofort teilen","nur Kommentare lesen","nach Likes gehen"]],
 ["Was ist eine Filterblase?","Man sieht nur Inhalte, die zur eigenen Meinung passen.",["ein Seifenblasenspiel","ein Wasserfilter","ein Spamfilter"]],
 ["Was ist Influencer-Werbung?","bezahlte Produktwerbung durch bekannte Social-Media-Personen",["neutrale Information","Nachrichten","Schulunterricht"]],
 ["Was regelt die DSGVO (Datenschutz-Grundverordnung)?","den Schutz persönlicher Daten in der EU",["Straßenverkehr","Steuern","Sport"]],
 ["Warum ist es riskant, intime Bilder zu verschicken (Sexting)?","Sie können ohne Erlaubnis weitergeschickt werden – das Weiterschicken ist verboten.",["Es ist gar nicht riskant.","Das Handy geht davon kaputt.","Die Bilder verschwinden immer von selbst."]],
 ["Was ist ein Cookie auf Webseiten?","eine kleine Datei, die Informationen über deinen Besuch speichert",["ein Keks","ein Virus","ein Passwort"]],
 ["Was ist Clickbait?","reißerische Überschriften, die zum Klicken verleiten",["seriöse Nachrichten","ein Spiel","ein Fischköder"]],
 ["Was solltest du tun, wenn du online beleidigt wirst?","Screenshots, blockieren, melden, Erwachsenen sagen",["zurückbeleidigen","das Handy wegwerfen","nichts"]]];
const DG7_PROG = [
 ["Was ist eine Variable in einem Programm?","ein Speicherplatz mit Namen für einen Wert",["ein Fehler","eine Schleife","ein Bildschirm"]],
 ["Was gibt dieses Programm aus? x = 3; x = x + 2; print(x)","5",["3","2","32"]],
 ["Wie oft läuft „wiederhole 5-mal“?","5-mal",["1-mal","unendlich","gar nicht"]],
 ["Was ist eine Endlosschleife?","eine Schleife, die nie aufhört",["eine kurze Schleife","ein Fehler im Bildschirm","eine Bedingung"]],
 ["Was bedeutet „if x > 10“?","Der folgende Teil läuft nur, wenn x größer als 10 ist.",["x wird 10","x wird gelöscht","Wiederhole 10-mal"]],
 ["Was ist ein Algorithmus?","eine eindeutige Schritt-für-Schritt-Anleitung",["ein Computer","eine Programmiersprache","ein Virus"]],
 ["Welche Zahl ist 101 im Binärsystem?","5",["101","3","7"]],
 ["Was ist Python?","eine Programmiersprache",["ein Betriebssystem","ein Virus","ein Browser"]],
 ["Was ist ein Sensor bei einem Roboter?","ein Bauteil, das Umgebung misst (Licht, Abstand …)",["ein Motor","ein Akku","ein Bildschirm"]],
 ["Was macht ein Compiler/Interpreter?","Er übersetzt Programmcode, damit der Computer ihn ausführen kann.",["Er druckt.","Er löscht Viren.","Er malt Bilder."]],
 ["Was ist ein Pixel?","ein Bildpunkt",["ein Programm","ein Byte","ein Kabel"]],
 ["Wofür steht RGB?","Rot, Grün, Blau (Bildschirmfarben)",["Rot, Gelb, Braun","Rechner, Grafik, Bild","nichts"]]];

/* ================= KREATIV UND PRAXIS ================= */
const K7_MUSIK = [
 ["Welcher Komponist schrieb die „Mondscheinsonate“ und lebte in Wien?","Ludwig van Beethoven",["Mozart","Haydn","Strauss"]],
 ["Welche Epoche umfasst Haydn, Mozart und Beethoven?","Wiener Klassik",["Barock","Romantik","Moderne"]],
 ["Welcher Komponist des Barock schrieb „Die vier Jahreszeiten“?","Antonio Vivaldi",["Johann Sebastian Bach","Mozart","Schubert"]],
 ["Was ist eine Oper?","ein Theaterstück, bei dem gesungen wird",["ein Rocksong","ein Gedicht","ein Tanzkurs"]],
 ["Was ist ein Dur-Akkord vom Klang her meist?","fröhlich, hell",["traurig, dunkel","gar kein Klang","nur Trommeln"]],
 ["Wie viele Töne hat eine Dur-Tonleiter (ohne Wiederholung des Grundtons)?","7",["5","8","12"]],
 ["Was ist ein Rhythmus?","die zeitliche Abfolge von Tönen und Pausen",["die Tonhöhe","die Lautstärke","ein Instrument"]],
 ["Was ist ein Riff in der Rock- und Popmusik?","eine kurze, wiederholte Tonfolge",["ein Liedtext","ein Applaus","eine Gitarre"]],
 ["Was bedeutet „crescendo“?","allmählich lauter werden",["leiser werden","schneller werden","aufhören"]],
 ["Welche Musikrichtung entstand im 20. Jh. in den Südstaaten der USA aus Blues und Ragtime?","Jazz",["Walzer","Klassik","Barock"]],
 ["Welcher Wiener Komponist schrieb über 600 Lieder („Die Forelle“)?","Franz Schubert",["Gustav Mahler","Johann Strauss","Joseph Haydn"]],
 ["Was macht ein Tonstudio?","Musik aufnehmen, mischen und bearbeiten",["Instrumente bauen","Konzerte verkaufen","Noten drucken"]]];
const K7_KUNST = [
 ["Welcher Wiener Maler gehört zum Expressionismus (verzerrte, ausdrucksstarke Figuren)?","Egon Schiele",["Gustav Klimt","Claude Monet","Rembrandt"]],
 ["Wie heißt die Wiener Künstlergruppe um 1900 mit dem goldenen Ausstellungsgebäude?","Wiener Secession",["Bauhaus","Impressionisten","Die Brücke"]],
 ["Was ist Impressionismus?","Malerei des Augenblicks und Lichts mit sichtbaren Pinselstrichen",["streng geometrische Kunst","Kunst nur in Schwarz-Weiß","Bildhauerei aus Stein"]],
 ["Wer malte „Sternennacht“?","Vincent van Gogh",["Picasso","Klimt","Dalí"]],
 ["Was ist Zentralperspektive?","alle Linien laufen auf einen Fluchtpunkt zu",["Bild ohne Tiefe","nur Kreise","eine Farbe"]],
 ["Was ist Graffiti?","Bilder oder Schriftzüge an Wänden, oft mit Spraydosen",["ein Ölgemälde","eine Skulptur","ein Foto"]],
 ["Was ist ein Logo?","ein Zeichen, das eine Firma oder Marke erkennbar macht",["ein Gedicht","ein Tanz","ein Gemälde im Museum"]],
 ["Was ist Typografie?","die Gestaltung mit Schrift",["Fotografie","Bildhauerei","Malen mit Wasserfarben"]],
 ["Wer malte Bilder mit zerlegten, eckigen Formen (Kubismus)?","Pablo Picasso",["Monet","Rubens","Klimt"]],
 ["Was ist ein Storyboard?","eine gezeichnete Bildfolge zur Planung eines Films",["ein Brett","ein Buch ohne Bilder","eine Bühne"]],
 ["Was ist Pop-Art?","Kunst mit Motiven aus Werbung und Alltag (z. B. Andy Warhol)",["Kunst aus der Steinzeit","religiöse Malerei","Landschaftsmalerei"]],
 ["Was bewirken Komplementärfarben nebeneinander?","Sie verstärken sich und wirken leuchtend.",["Sie werden grau.","Sie verschwinden.","Nichts."]]];
const K7_SPORT = [
 ["Was ist Ausdauertraining?","längere Belastung mit mittlerer Intensität (z. B. Laufen)",["kurzer Sprint","Schlafen","Dehnen allein"]],
 ["Was ist der Maximalpuls (Faustregel)?","220 minus Lebensalter",["100 plus Alter","immer 120","Alter mal 2"]],
 ["Wie viele Spieler hat eine Handballmannschaft auf dem Feld?","7",["5","6","11"]],
 ["Wie viele Punkte zählt ein Korb von außerhalb der Dreierlinie im Basketball?","3",["2","1","4"]],
 ["Was gehört zur Ersten Hilfe zuerst?","Eigenschutz und Notruf",["sofort weglaufen","Fotos machen","nichts tun"]],
 ["Wie lautet die europäische Notrufnummer?","112",["911","144 nur in Wien","133 nur Feuerwehr"]],
 ["Welche Nummer hat in Österreich die Rettung?","144",["122","133","147"]],
 ["Was ist Doping?","verbotene leistungssteigernde Mittel",["gesunde Ernährung","Training","Aufwärmen"]],
 ["Was ist bei Hitze beim Sport wichtig?","viel trinken und Pausen machen",["dicke Kleidung","nichts trinken","länger trainieren"]],
 ["Was trainiert man beim Krafttraining?","die Muskulatur",["nur die Lunge","die Augen","das Gedächtnis"]],
 ["Was ist Fair Play?","Regeln achten und Gegner respektieren",["um jeden Preis gewinnen","foulen, wenn es keiner sieht","Schiedsrichter beschimpfen"]],
 ["Wie lange sollten sich Jugendliche laut Empfehlung täglich bewegen?","mindestens 60 Minuten",["10 Minuten","nur am Wochenende","gar nicht"]]];
const K7_BERUF = [
 ["Was ist eine Lehre in Österreich?","Ausbildung im Betrieb plus Berufsschule (duale Ausbildung)",["ein Studium","ein Praktikum von einer Woche","ein Hobbykurs"]],
 ["Wie lange dauert eine Lehre meistens?","2 bis 4 Jahre",["2 Monate","10 Jahre","1 Woche"]],
 ["Was ist eine BHS?","Berufsbildende höhere Schule mit Matura (z. B. HTL, HAK)",["eine Volksschule","ein Kindergarten","eine Lehre"]],
 ["Wofür steht HTL?","Höhere Technische Lehranstalt",["Hohe Tiroler Lehre","Handels- und Touristik-Lehrgang","Haupttechnik-Leitung"]],
 ["Wofür steht HAK?","Handelsakademie",["Hochalpine Klasse","Hauswirtschaftsakademie","Heimakademie"]],
 ["Was ist eine Schnupperlehre?","ein paar Tage in einem Betrieb einen Beruf ausprobieren",["eine Lehre im Parfümgeschäft","eine Prüfung","ein Urlaub"]],
 ["Was gehört in eine Bewerbung?","Bewerbungsschreiben, Lebenslauf, Zeugnisse",["nur ein Foto","das Lieblingsessen","Urlaubsfotos"]],
 ["Was sind Soft Skills?","persönliche Fähigkeiten wie Teamfähigkeit und Zuverlässigkeit",["Computerprogramme","weiche Möbel","Schulnoten"]],
 ["Wo kann man sich über Berufe informieren?","BIC.at, AMS-Berufsinformationszentren, Berufsmessen",["nur im Fernsehen","nirgends","nur bei Freunden"]],
 ["Bis zu welchem Alter gilt in Österreich die Ausbildungspflicht?","bis 18",["bis 14","bis 16 nur Schule","bis 25"]],
 ["Was ist die Polytechnische Schule (PTS)?","ein einjähriger Schultyp nach der 8. Schulstufe zur Berufsvorbereitung",["eine Universität","eine Volksschule","ein Sportverein"]],
 ["Was zeigt ein Interessenstest?","welche Berufsfelder zu den eigenen Interessen passen",["das Gewicht","die Intelligenz genau","die Schulnote"]]];

const DATA = [
{id:"mathe", name:"Mathematik", short:["Mathematik"], hours:"4 Wochenstunden", level:true, note:NOTE, books:[],
 tb:[
  {id:"rational", title:"Rationale Zahlen", items:["Negative Zahlen am Zahlenstrahl, Betrag, Gegenzahl","Addieren und Subtrahieren","Multiplizieren und Dividieren (Vorzeichenregeln)","Sachaufgaben (Temperatur, Kontostand)"],
   tip:"Kontostand und Temperaturen eine Woche lang notieren und Differenzen berechnen.", pool:[g7Plus, g7Minus, g7Mal, g7Temp, g7Vergl, g7Betrag]},
  {id:"terme", title:"Terme und Gleichungen", items:["Terme aufstellen und vereinfachen","Klammern auflösen","Werte einsetzen","Lineare Gleichungen lösen (Äquivalenzumformung)","Textgleichungen"],
   tip:"Bei jeder Gleichung die Probe machen: Lösung einsetzen!", pool:[g7Zus, g7Einsetzen, g7Glg, g7Klammer, g7GlgBeide, g7Text]},
  {id:"prozent", title:"Prozent und Zinsen", items:["Prozentwert, Prozentsatz, Grundwert","Rabatt und Mehrwertsteuer","Einfache Zinsrechnung"],
   tip:"Prospekte nach Rabatten durchsuchen und den neuen Preis ausrechnen.", pool:[g7PW, g7PS, g7GW, g7Rabatt, g7MwSt, g7Zins]},
  {id:"prop", title:"Proportionalität", items:["Direkte Proportionalität (Schlussrechnung)","Indirekte Proportionalität","Maßstab","Zuordnungen erkennen"],
   tip:"Immer überlegen: „Je mehr, desto mehr“ oder „je mehr, desto weniger“?", pool:[g7Direkt, g7Indirekt, g7Welche, g7Massstab]},
  {id:"flaechen", title:"Flächen und Winkel", items:["Dreieck, Parallelogramm, Trapez, Raute","Winkelsumme in Dreieck und Viereck","Flächen zusammensetzen"],
   tip:"Formeln auf Karteikarten mit Skizze schreiben.", pool:[g7Dreieck, g7Parallelogramm, g7Trapez, g7Raute, g7Winkel]},
  {id:"pythagoras", title:"Pythagoras und Prismen", items:["Lehrsatz des Pythagoras","Fehlende Seiten berechnen","Rechtwinkligkeit prüfen","Volumen von Prismen"],
   tip:"Mit einer Schnur 3–4–5 (12 Knoten) einen rechten Winkel legen.", pool:[g7Hyp, g7Kath, g7Rechtw, g7Prisma]},
  {id:"statistik", title:"Daten und Statistik", items:["Mittelwert, Median, Spannweite","Absolute und relative Häufigkeit","Diagramme lesen und erstellen"],
   tip:"Eine kleine Umfrage in der Familie machen und auswerten.", pool:[g7Mittel, g7Median, g7Spann, g7Rel]}
 ]},
{id:"deutsch", name:"Deutsch", short:["Deutsch"], hours:"4 Wochenstunden", level:true, note:NOTE, books:[],
 tb:[
  {id:"lesen", title:"Lesen und Verstehen", items:["Sachtexte, Grafiken und Tabellen auswerten","Literarische Texte deuten","Lesestrategien anwenden","Ein Jugendbuch vorstellen"],
   tip:"Wöchentlich einen Zeitungsartikel lesen und in drei Sätzen zusammenfassen.",
   sets:[
    {txt:"Handyverbot an Schulen? – Seit einigen Jahren diskutieren viele Länder, ob Handys in der Schule verboten werden sollen. Befürworter sagen, Schülerinnen und Schüler könnten sich ohne Handy besser konzentrieren und würden in den Pausen mehr miteinander reden. Außerdem gebe es weniger Cybermobbing während der Schulzeit. Gegner meinen, Jugendliche müssten den verantwortungsvollen Umgang mit digitalen Geräten gerade in der Schule lernen. Handys könnten im Unterricht auch nützlich sein, etwa zum Recherchieren. Eine Studie aus Großbritannien zeigte, dass sich die Leistungen nach einem Verbot leicht verbesserten – besonders bei schwächeren Schülerinnen und Schülern. In Österreich ist das Handy seit Mai 2025 bis zur 8. Schulstufe in der Schule grundsätzlich verboten; Ausnahmen, etwa für den Unterricht, sind möglich.",
     qs:[MC("Um welche Textsorte handelt es sich?","einen informierenden Sachtext mit Pro- und Kontra-Argumenten",["eine Kurzgeschichte","ein Gedicht","eine Anleitung"],"Er stellt beide Seiten dar."),
      MC("Welches Argument nennen die Befürworter?","bessere Konzentration",["Recherchieren im Unterricht","Umgang mit Geräten lernen","mehr Spiele"],"Befürworter: Konzentration, Gespräche, weniger Mobbing."),
      MC("Welches Argument nennen die Gegner?","Jugendliche sollen den verantwortungsvollen Umgang lernen",["weniger Cybermobbing","mehr Gespräche in der Pause","bessere Noten"],"Gegner: Umgang lernen, Nutzen im Unterricht."),
      MC("Was zeigte die Studie aus Großbritannien?","leichte Verbesserung, besonders bei Schwächeren",["keine Veränderung","Verschlechterung","nur bessere Sportnoten"],"Leichte Verbesserung."),
      MC("Was gilt laut Text in Österreich?","Handys sind bis zur 8. Schulstufe grundsätzlich verboten, mit Ausnahmen.",["Handys sind nur in der Oberstufe verboten.","Handys sind im Unterricht Pflicht.","Es gibt keine Regeln."],"Letzter Satz.")]},
    {txt:"Der Zauberlehrling (nach Goethe, nacherzählt): Ein alter Hexenmeister verlässt für kurze Zeit sein Haus. Sein Lehrling will die Gelegenheit nutzen und selbst zaubern. Er spricht den Zauberspruch, und ein alter Besen bekommt Arme und Beine und beginnt, Wasser vom Fluss ins Haus zu schleppen. Zuerst ist der Lehrling begeistert. Doch der Besen hört nicht mehr auf – das ganze Haus wird überflutet. Der Lehrling hat das Wort vergessen, mit dem man den Zauber beendet. In seiner Verzweiflung hackt er den Besen mit einem Beil entzwei – doch nun schleppen zwei Besen Wasser. Erst als der Meister zurückkehrt, beendet dieser den Spuk mit einem Wort. „Die ich rief, die Geister, werd ich nun nicht los“, klagt der Lehrling.",
     qs:[MC("Was für ein Text liegt im Original vor?","eine Ballade",["ein Märchen in Prosa","ein Sachtext","ein Drama"],"Goethes „Zauberlehrling“ ist eine Ballade."),
      MC("Warum zaubert der Lehrling?","Er nutzt die Abwesenheit des Meisters.",["Der Meister hat es ihm befohlen.","Das Haus brennt.","Er will den Meister ärgern."],"Er will die Gelegenheit nutzen."),
      MC("Warum kann er den Besen nicht stoppen?","Er hat das Wort zum Beenden vergessen.",["Der Besen ist zu schnell.","Er hat kein Beil.","Der Besen ist taub."],"Er hat das Wort vergessen."),
      MC("Was passiert, als er den Besen zerhackt?","Es entstehen zwei Besen, die Wasser schleppen.",["Der Spuk endet.","Das Wasser verschwindet.","Der Meister kommt."],"Nun schleppen zwei Besen."),
      MC("Was bedeutet der Satz „Die ich rief, die Geister, werd ich nun nicht los“ heute als Redewendung?","Man wird Probleme nicht mehr los, die man selbst verursacht hat.",["Geister gibt es wirklich.","Man soll nie rufen.","Zauberei ist einfach."],"Bekannte Redewendung.")]}
   ]},
  T("schreiben", "Texte verfassen", ["Inhaltsangabe","Charakteristik","Bericht und Protokoll","Argumentieren: Leserbrief, Stellungnahme","Texte planen und überarbeiten"], "Vor dem Schreiben eine Gliederung mit Stichworten machen.", D7_SCHREIBEN),
  T("rechtschreibung", "Rechtschreibung und Zeichensetzung", ["Fremdwörter","Zusammen- und Getrenntschreibung","Groß- und Kleinschreibung (Zeitangaben, Nominalisierung)","Komma bei Gliedsätzen und Einschüben"], "Wörterbuch (z. B. Österreichisches Wörterbuch) bei Unsicherheit nutzen.", D7_RS),
  T("grammatik", "Sprachbetrachtung", ["Aktiv und Passiv","Konjunktiv I und II, indirekte Rede","Hauptsatz, Gliedsatz, Satzreihe, Satzgefüge","Attribute"], "Eigene Beispielsätze bilden und umformen (Aktiv → Passiv, direkte → indirekte Rede).", D7_GRAM),
  T("literatur", "Literatur", ["Ballade, Kurzgeschichte, Drama","Erzählperspektive","Stilmittel: Vergleich, Metapher, Personifikation","Österreichische Jugendliteratur"], "Eine Ballade (z. B. „Der Zauberlehrling“) laut und betont vortragen.", D7_LIT)
 ]},
{id:"englisch", name:"Englisch", short:["Englisch"], hours:"3–4 Wochenstunden", level:true, note:NOTE, books:[],
 tb:[
  T("grammatik-e", "Grammar", ["Past simple und past progressive","Present perfect (since, for, ever, never, yet)","Future: will und going to","If-clauses type 1","Comparison, some/any, much/many, modals"], "Jede Zeitform mit Signalwörtern auf eine Karteikarte schreiben.", E7_G, [gE7Irr]),
  {id:"wortschatz", title:"Vocabulary", items:["Environment and travel","Health and feelings","Media and news","Irregular verbs"], tip:"Täglich 10 Vokabeln in einer App oder mit Karteikarten wiederholen.", pool:[gE7De, gE7En, gE7Irr, gE7G]},
  {id:"kommunikation", title:"Speaking and Writing", items:["Über Erlebnisse in der Vergangenheit erzählen","Pläne und Vorhersagen ausdrücken","Eine E-Mail oder einen Blogeintrag schreiben","Meinungen äußern (I think …, In my opinion …)"], tip:"Eine Serie oder ein YouTube-Video auf Englisch mit englischen Untertiteln schauen.", pool:L2Q(E7_K), qn:10}
 ]},
{id:"geschichte", name:"Geschichte und Politische Bildung", short:["Geschichte"], hours:"2 Wochenstunden", note:NOTE, books:[],
 tb:[
  T("neuzeit", "Beginn der Neuzeit", ["Buchdruck und Renaissance","Entdeckungen und Eroberungen","Reformation und Gegenreformation","Osmanen vor Wien, Barock"], "Eine Zeitleiste von 1450 bis 1700 mit Bildern gestalten.", G7_NZ),
  T("revolution", "Aufklärung und Revolutionen", ["Absolutismus","Maria Theresia und Joseph II.","Aufklärung","Amerikanische und Französische Revolution","Napoleon, Wiener Kongress, 1848"], "Die Menschenrechtserklärung von 1789 mit heutigen Grundrechten vergleichen.", G7_REV),
  T("industrie", "Industrialisierung", ["Dampfmaschine und Fabriken","Eisenbahn in Österreich","Soziale Frage und Arbeiterbewegung","Kolonialismus und Imperialismus"], "Im Technischen Museum Wien die Dampfmaschinen ansehen.", G7_IND),
  T("polbild", "Politische Bildung", ["Demokratie und Gewaltenteilung","Menschen- und Kinderrechte","Wählen ab 16","Medien und Meinungsbildung"], "Bei der nächsten Wahl gemeinsam Wahlprogramme vergleichen.", G7_POL)
 ]},
{id:"geografie", name:"Geografie und wirtschaftliche Bildung", short:["Geografie"], hours:"2 Wochenstunden", note:NOTE, books:[],
 tb:[
  T("oesterreich", "Österreich – Landschaften und Menschen", ["Großlandschaften","Bevölkerung und Bundesländer","Gewässer und Nationalparks"], "Eine stumme Karte Österreichs mit Großlandschaften ausmalen.", GE7_OE),
  T("wirtschaft", "Wirtschaft und Arbeit", ["Wirtschaftssektoren","Energie in Österreich","Einkommen, Steuern, Sozialversicherung","Wirtschaftskreislauf"], "Einen echten Lohnzettel (anonymisiert) anschauen: brutto und netto.", GE7_WI),
  T("raum", "Leben in Stadt und Land", ["Ballungsräume und ländlicher Raum","Pendeln und Verkehr","Tourismus und Naturgefahren","Raumordnung"], "Den eigenen Bezirk erkunden: Wo wird gewohnt, gearbeitet, eingekauft?", GE7_RAUM)
 ]},
{id:"biologie", name:"Biologie und Umweltbildung", short:["Biologie"], hours:"2 Wochenstunden", note:NOTE, books:[],
 tb:[
  T("kreislauf", "Atmung, Herz und Blut", ["Atmungsorgane und Gasaustausch","Herz und Blutkreislauf","Bestandteile des Blutes","Gefahren durch Rauchen"], "Puls vor und nach dem Treppensteigen messen.", B7_KREIS),
  T("verdauung", "Verdauung und Ernährung", ["Verdauungsorgane","Nährstoffe und Enzyme","Gesunde Ernährung","Essstörungen und Diabetes"], "Eine Woche lang ein Ernährungstagebuch führen und auswerten.", B7_VERD),
  T("nerven", "Nerven, Sinne und Hormone", ["Gehirn und Nervensystem","Reflexe","Auge und Ohr","Hormone"], "Einen Reaktionstest mit einem fallenden Lineal machen.", B7_NERV),
  T("gesundheit", "Gesundheit und Sexualität", ["Immunsystem, Impfung","Viren und Bakterien","Pubertät und Sexualität","Sucht und Hilfe"], "Den Impfpass gemeinsam ansehen.", B7_GES)
 ]},
{id:"physik", name:"Physik", short:["Physik"], hours:"1–2 Wochenstunden", note:NOTE, books:[],
 tb:[
  T("kraft", "Kräfte und Druck", ["Kraft, Masse, Gewichtskraft","Trägheit und Reibung","Hebel und schiefe Ebene","Druck und Auftrieb"], "Mit einem Lineal und Münzen das Hebelgesetz ausprobieren.", P7_KRAFT, [g7Gewicht, g7Hebel, g7Druck]),
  {id:"bewegung", title:"Bewegung und Leistung", items:["Geschwindigkeit v = {s/t}","Umrechnen m/s und km/h","Arbeit und Leistung"], tip:"Mit Handy-Stoppuhr die eigene Laufgeschwindigkeit messen.", pool:[g7Speed, g7Weg, g7Arbeit, g7Leistung]},
  T("energie", "Energie und Wärme", ["Energieformen und Umwandlung","Energieerhaltung","Erneuerbare Energie","Wärmeleitung, Strömung, Strahlung"], "Zu Hause Geräte nach ihrer Leistung (Watt) ordnen.", P7_ENERGIE, [g7Leistung])
 ]},
{id:"digital", name:"Digitale Grundbildung", short:["Digitale","Grundbildung"], hours:"1 Wochenstunde", note:NOTE, books:[],
 tb:[
  T("daten", "Daten und Tabellen", ["Tabellenkalkulation: Formeln und Funktionen","Diagramme","Datenspeicherung und Backup"], "Das Taschengeld in einer Tabelle mit Formeln verwalten.", DG7_DATEN),
  T("medien", "Medien, Recht und Sicherheit", ["Urheberrecht und Lizenzen","Fake News und Deepfakes","Datenschutz","Werbung und Influencer"], "Bei drei Nachrichten die Quelle überprüfen.", DG7_MEDIEN),
  T("programmieren", "Programmieren", ["Variablen, Schleifen, Bedingungen","Binärzahlen","Erste Programme in Scratch oder Python"], "Ein kleines Ratespiel programmieren.", DG7_PROG)
 ]},
{id:"kreativ", name:"Kreativ und Praxis", short:["Kreativ &","Praxis"], note:NOTE, books:[],
 tb:[
  T("musik", "Musik", ["Epochen: Barock, Wiener Klassik, Romantik","Dur und Moll, Tonleitern","Oper, Jazz, Pop","Musik am Computer"], "Ein Stück aus jeder Epoche anhören und vergleichen.", K7_MUSIK),
  T("kunst", "Kunst und Gestaltung", ["Wiener Moderne: Klimt, Schiele, Secession","Impressionismus, Kubismus, Pop-Art","Perspektive","Grafikdesign und Typografie"], "Ein eigenes Logo entwerfen.", K7_KUNST),
  T("sport", "Bewegung und Sport", ["Ausdauer und Kraft","Ballspiele und Regeln","Erste Hilfe","Gesund trainieren"], "Einen Erste-Hilfe-Kurs für Jugendliche besuchen.", K7_SPORT),
  T("beruf", "Berufsorientierung", ["Stärken und Interessen","Bildungswege nach der 8. Schulstufe","Lehre, BMS, BHS, AHS-Oberstufe","Schnuppern und Bewerben"], "Einen Interessenstest machen (z. B. auf bic.at).", K7_BERUF)
 ]},
MS_ORGA("3. Klasse", "Schulbücher der 3. Klasse besorgen (Schulbuchliste der Prüfungsschule)")
];
