/* 8. Schulstufe (4. Klasse Mittelschule / AHS) – Fragen-Generatoren und Fächer. Braucht ../ms-basis.js */
const NOTE = "Die Quizfragen orientieren sich am üblichen Stoff der 8. Schulstufe (4. Klasse Mittelschule bzw. AHS), nicht an einzelnen Buchseiten. Bei jedem Versuch kommen andere Fragen. Verbindlich sind der Lehrplan und die Vorgaben der Prüfungsschule.";

/* ================= MATHEMATIK ================= */
const SUP = {"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","-":"⁻"};
const sup = n => String(n).split("").map(c => SUP[c]).join("");
const r2 = x => dzk(Math.round(x*100)/100);
/* lineare Funktion als Text: 2x + 3, −x − 4, x */
const lin = (k,d) => (k===1?"x":k===-1?"−x":neg(k)+"x")+(d===0?"":(d<0?" − "+(-d):" + "+d));
const pm = b => b<0 ? " − "+(-b) : " + "+b;

/* Gleichungen und Formeln */
const g8GlgKl = () => { const x=ri(-6,10), a=ri(2,6), b=ri(-8,8)||3, c=ri(1,9); return NUM("Löse: "+a+"(x"+pm(b)+") − "+c+" = "+neg(a*(x+b)-c), x, "Klammer auflösen: "+a+"x"+pm(a*b)+" − "+c+" = "+neg(a*(x+b)-c)+", dann umformen."); };
const g8Bruch = () => { const a=ri(2,6), m=ri(-4,9), b=ri(-6,9); return NUM("Löse: {x/"+a+"}"+pm(b)+" = "+neg(m+b), a*m, (b<0?"+ "+(-b):"− "+b)+" auf beiden Seiten → {x/"+a+"} = "+neg(m)+", dann · "+a+"."); };
const g8Alter = () => { const b=ri(3,12), k=ri(2,4); return NUM("Lea ist "+k+"-mal so alt wie ihr Bruder. Zusammen sind sie "+(b*(k+1))+" Jahre alt. Wie alt ist der Bruder?", b, "x + "+k+"x = "+(b*(k+1))+" → "+(k+1)+"x = "+(b*(k+1))+".", "Jahre"); };
const FORMELN = [
 ["A = a · b nach b umformen","b = {A/a}",["b = A · a","b = {a/A}","b = A − a"]],
 ["u = 2a + 2b nach a umformen","a = {u − 2b/2}",["a = u − 2b","a = {u + 2b/2}","a = 2(u − b)"]],
 ["v = {s/t} nach t umformen","t = {s/v}",["t = s · v","t = {v/s}","t = v − s"]],
 ["U = R · I nach I umformen","I = {U/R}",["I = U · R","I = {R/U}","I = U − R"]],
 ["F = m · g nach m umformen","m = {F/g}",["m = F · g","m = {g/F}","m = F − g"]],
 ["A = {(a + c) · h/2} nach h umformen","h = {2A/a + c}",["h = {A/a + c}","h = 2A − (a + c)","h = A · 2 · (a + c)"]],
 ["y = kx + d nach x umformen","x = {y − d/k}",["x = {y/k} − d","x = {y + d/k}","x = k(y − d)"]],
 ["V = a · b · h nach h umformen","h = {V/a · b}",["h = V · a · b","h = V − a − b","h = {a · b/V}"]]];
const g8Formel = () => { const f=pick(FORMELN); return MC(f[0]+":", f[1], f[2], "Umkehroperation auf beiden Seiten: "+f[1]+"."); };

/* Lineare Funktionen */
const g8FWert = () => { const k=ri(-5,5)||2, d=ri(-9,9), x=ri(-4,6); return NUM("f(x) = "+lin(k,d)+". Berechne f("+neg(x)+").", k*x+d, "Für x den Wert "+neg(x)+" einsetzen: "+neg(k)+" · "+kl(x)+pm(d)+"."); };
const g8Steig = () => { const x1=ri(-3,2), dx=ri(1,4), k=ri(-4,5)||1, y1=ri(-5,5); return NUM("Eine Gerade geht durch P("+neg(x1)+" | "+neg(y1)+") und Q("+neg(x1+dx)+" | "+neg(y1+k*dx)+"). Wie groß ist die Steigung k?", k, "k = {Δy/Δx} = "+neg(k*dx)+" : "+dx+"."); };
const g8Null = () => { const k=pick([1,2,3,4,5,-1,-2,-3]), x0=ri(-6,6); return NUM("Wo schneidet f(x) = "+lin(k,-k*x0)+" die x-Achse? x = ?", x0, "Nullstelle: "+lin(k,-k*x0)+" = 0 setzen und lösen."); };
const g8Lage = () => { const k=ri(1,4), d=ri(-6,6)||2; return MCL("Welche Gerade ist steigend und schneidet die y-Achse bei "+neg(d)+"?", "y = "+lin(k,d), ["y = "+lin(-k,d), "y = "+lin(k,-d), "y = "+lin(-k,-d), "y = "+lin(d,k)], "k > 0 heißt steigend, d ist der Schnittpunkt mit der y-Achse."); };

/* Potenzen und Wurzeln */
const g8Pot = () => { const a=pick([2,3,4,5,10,-2,-3]), n=Math.abs(a)>=5?ri(2,3):ri(2,4); return NUM(kl(a)+sup(n)+" = ?", Math.pow(a,n), kl(a)+" wird "+n+"-mal mit sich selbst multipliziert."+(a<0?" Ungerade Hochzahl → negativ, gerade → positiv.":"")); };
const g8Wurzel = () => { const n=ri(2,20); return NUM("√"+(n*n)+" = ?", n, n+" · "+n+" = "+(n*n)+"."); };
const g8Regel = () => { const a=ri(2,6), b=ri(2,5), k=ri(0,2);
  if(k===0) return MCL("x"+sup(a)+" · x"+sup(b)+" = ?", "x"+sup(a+b), ["x"+sup(a*b), "2x"+sup(a+b), "x"+sup(Math.abs(a-b)||1), "x"+sup(a+b+1)], "Gleiche Basis multiplizieren: Hochzahlen addieren.");
  if(k===1) return MCL("x"+sup(a+b)+" : x"+sup(b)+" = ?", "x"+sup(a), ["x"+sup(a+2*b), "x"+sup((a+b)*b), "1", "x"+sup(a+1)], "Gleiche Basis dividieren: Hochzahlen subtrahieren.");
  return MCL("(x"+sup(a)+")"+sup(b)+" = ?", "x"+sup(a*b), ["x"+sup(a+b), "x"+sup(a)+sup(b), b+"x"+sup(a), "x"+sup(a*b+1)], "Potenz potenzieren: Hochzahlen multiplizieren."); };
const g8Wiss = () => { let k; do{ k=ri(11,99); }while(k%10===0); const m=String(k/10).replace(".",","), e=ri(3,8);
  if(Math.random()<.6){ const val=fmt(k*Math.pow(10,e-1)); return MCL("Schreibe "+val+" in Gleitkommadarstellung.", m+" · 10"+sup(e), [m+" · 10"+sup(e-1), m+" · 10"+sup(e+1), k+" · 10"+sup(e), "0,"+k+" · 10"+sup(e-1)], "Komma nach der ersten Ziffer, Hochzahl = Anzahl der Stellen, um die das Komma wandert."); }
  const ne=ri(2,5), val="0,"+"0".repeat(ne-1)+k; return MCL("Schreibe "+val+" in Gleitkommadarstellung.", m+" · 10"+sup(-ne), [m+" · 10"+sup(ne), m+" · 10"+sup(-ne-1), m+" · 10"+sup(1-ne)], "Kleine Zahlen: negative Hochzahl."); };

/* Binomische Formeln */
const kx = k => (k===1?"":k)+"x";
const g8Binom = () => { const k=pick([1,1,2,3]), a=ri(1,9), t=ri(0,2);
  if(t===2) return MCL("("+kx(k)+" + "+a+")("+kx(k)+" − "+a+") = ?", (k*k===1?"":k*k)+"x² − "+(a*a), [(k*k===1?"":k*k)+"x² + "+(a*a), (k*k===1?"":k*k)+"x² − "+(2*k*a)+"x − "+(a*a), (k*k===1?"":k*k)+"x² − "+(2*a)], "3. binomische Formel: (a + b)(a − b) = a² − b².");
  const s=t===0?"+":"−", q=(k*k===1?"":k*k)+"x²";
  return MCL("("+kx(k)+" "+s+" "+a+")² = ?", q+" "+s+" "+(2*k*a)+"x + "+(a*a), [q+" + "+(a*a), q+" "+s+" "+(k*a)+"x + "+(a*a), q+" "+s+" "+(2*k*a)+"x − "+(a*a), q+" − "+(a*a)], (t===0?"1.":"2.")+" binomische Formel: (a "+s+" b)² = a² "+s+" 2ab + b²."); };
const g8Kopf = () => { const b=pick([20,30,40,50,60,70]), d=pick([1,2]), t=ri(0,2);
  if(t===0) return NUM((b+d)+"² = ? (Tipp: binomische Formel)", (b+d)*(b+d), "("+b+" + "+d+")² = "+(b*b)+" + "+(2*b*d)+" + "+(d*d)+".");
  if(t===1) return NUM((b-d)+"² = ? (Tipp: binomische Formel)", (b-d)*(b-d), "("+b+" − "+d+")² = "+(b*b)+" − "+(2*b*d)+" + "+(d*d)+".");
  return NUM((b-d)+" · "+(b+d)+" = ? (Tipp: binomische Formel)", b*b-d*d, "("+b+" − "+d+")("+b+" + "+d+") = "+(b*b)+" − "+(d*d)+"."); };
const cx = c => c===0 ? "" : c===1 ? " + x" : c===-1 ? " − x" : pm(c)+"x";
const g8Ausm = () => { const a=ri(1,9), b=ri(-9,9)||-2; return MCL("Multipliziere aus: (x + "+a+")(x"+pm(b)+")", "x²"+cx(a+b)+pm(a*b), ["x²"+pm(a*b), "x²"+pm(a*b)+"x"+pm(a+b), "x²"+cx(a+b+(a+b===-1?2:1))+pm(a*b), "2x"+pm(a*b)], "Jedes Glied mit jedem: x²"+cx(b)+cx(a)+pm(a*b)+"."); };
const g8Fakt = () => { const a=ri(2,9), t=ri(0,2);
  if(t===0) return MCL("Schreibe als Produkt: x² + "+(2*a)+"x + "+(a*a), "(x + "+a+")²", ["(x − "+a+")²", "(x + "+a+")(x − "+a+")", "(x + "+(2*a)+")²"], "1. binomische Formel rückwärts.");
  if(t===1) return MCL("Schreibe als Produkt: x² − "+(2*a)+"x + "+(a*a), "(x − "+a+")²", ["(x + "+a+")²", "(x + "+a+")(x − "+a+")", "(x − "+(a*a)+")²"], "2. binomische Formel rückwärts.");
  return MCL("Schreibe als Produkt: x² − "+(a*a), "(x + "+a+")(x − "+a+")", ["(x − "+a+")²", "(x + "+a+")²", "(x − "+(a*a)+")(x + 1)"], "3. binomische Formel rückwärts."); };

/* Kreis (π ≈ 3,14) */
const PI = "Rechne mit π ≈ 3,14.";
const g8KU = () => { const r=ri(2,20); return Math.random()<.5 ? DEC("Kreis mit r = "+r+" cm. Wie groß ist der Umfang? "+PI, r2(2*r*3.14), "u = 2 · r · π = 2 · "+r+" · 3,14.", "cm") : DEC("Kreis mit d = "+(2*r)+" cm. Wie groß ist der Umfang? "+PI, r2(2*r*3.14), "u = d · π = "+(2*r)+" · 3,14.", "cm"); };
const g8KA = () => { const r=ri(2,15); return DEC("Kreis mit r = "+r+" cm. Wie groß ist der Flächeninhalt? "+PI, r2(r*r*3.14), "A = r² · π = "+(r*r)+" · 3,14.", "cm²"); };
const g8KD = () => { const d=ri(2,30); return NUM("Ein Kreis hat den Umfang "+r2(d*3.14)+" cm. Wie groß ist der Durchmesser? "+PI, d, "d = u : π.", "cm"); };
const g8Ring = () => { const r=ri(2,8), R=r+ri(1,6); return DEC("Kreisring: R = "+R+" cm, r = "+r+" cm. Flächeninhalt? "+PI, r2((R*R-r*r)*3.14), "A = (R² − r²) · π = "+(R*R-r*r)+" · 3,14.", "cm²"); };

/* Körper */
const g8Zyl = () => { const r=ri(1,10), h=ri(2,20); return DEC("Zylinder: r = "+r+" cm, h = "+h+" cm. Volumen? "+PI, r2(r*r*3.14*h), "V = r² · π · h = "+(r*r)+" · 3,14 · "+h+".", "cm³"); };
const g8Kegel = () => { const r=ri(1,9), h=3*ri(1,6); return DEC("Kegel: r = "+r+" cm, h = "+h+" cm. Volumen? "+PI, r2(r*r*3.14*h/3), "V = {r² · π · h/3}.", "cm³"); };
const g8Pyr = () => { const a=ri(2,12), h=3*ri(1,6); return NUM("Quadratische Pyramide: a = "+a+" cm, h = "+h+" cm. Volumen?", a*a*h/3, "V = {a² · h/3} = "+(a*a)+" · "+h+" : 3.", "cm³"); };
const g8Kugel = () => { const r=pick([3,6,9]); return DEC("Kugel mit r = "+r+" cm. Volumen? "+PI, r2(4*r*r*r*3.14/3), "V = 4/3 · r³ · π = 4/3 · "+(r*r*r)+" · 3,14.", "cm³"); };
const g8Liter = () => { const a=ri(2,10)*10, b=ri(2,10)*10, c=ri(1,5)*10; return NUM("Ein Aquarium ist "+a+" cm lang, "+b+" cm breit und "+c+" cm hoch. Wie viele Liter passen hinein?", a*b*c/1000, "1 Liter = 1 dm³ = 1 000 cm³.", "l"); };

/* Wahrscheinlichkeit und Statistik */
const WUERFEL = [["eine 6","1/6"],["eine gerade Zahl","1/2"],["eine Zahl größer als 4","1/3"],["höchstens eine 2","1/3"],["eine Primzahl (2, 3 oder 5)","1/2"],["keine 6","5/6"],["eine Zahl kleiner als 5","2/3"]];
const g8Wuerfel = () => { const w=pick(WUERFEL); return MCL("Wie groß ist die Wahrscheinlichkeit, mit einem Würfel "+w[0]+" zu würfeln?", w[1], ["1/6","1/3","1/2","2/3","5/6"], "{Günstige Ergebnisse/mögliche Ergebnisse} (6)."); };
const fr = (a,b) => { const g=gcd(a,b); return (a/g)+"/"+(b/g); };
const g8Urne = () => { const r=ri(1,8), b=ri(1,8); return MCL("In einer Schachtel sind "+r+" rote und "+b+" blaue Kugeln. Wie groß ist die Wahrscheinlichkeit, blind eine rote zu ziehen?", fr(r,r+b), [fr(b,r+b), r+"/"+b, fr(1,r+b), fr(r,r+b+1)], r+" günstige von "+(r+b)+" möglichen: "+r+"/"+(r+b)+"."); };
const g8ZZ = () => { const K=ri(1,20)*1000, p=pick([2,4,5]); return DEC(fmt(K)+" € werden 2 Jahre lang mit "+p+" % verzinst (Zinseszins, ohne Steuer). Wie hoch ist das Kapital danach?", r2(K*(1+p/100)*(1+p/100)), "K · 1,0"+p+" · 1,0"+p+".", "€"); };
const g8Faktor = () => { const p=pick([5,10,15,20,25,30,40]), up=Math.random()<.5; return MCL("Ein Preis "+(up?"steigt":"sinkt")+" um "+p+" %. Mit welchem Faktor multipliziert man?", up?dzk(1+p/100):dzk(1-p/100), [dzk(p/100), up?dzk(1-p/100):dzk(1+p/100), String(p), dzk(1+p/10)], up?"100 % + "+p+" %":"100 % − "+p+" %"); };
const g8Mittel = () => { const n=ri(4,6); let a=Array.from({length:n},() => ri(1,30)); const s=a.reduce((x,y)=>x+y,0); const fix=(n-s%n)%n; a[0]+=fix; return NUM("Berechne den Mittelwert: "+a.join(", "), (s+fix)/n, "Summe "+(s+fix)+" : "+n+"."); };

/* ================= DEUTSCH ================= */
const D8_SCHREIBEN = [
 ["Was ist eine Erörterung?","eine Auseinandersetzung mit einer Frage mit Argumenten und Schlussfolgerung",["eine Fantasiegeschichte","ein Gedicht","ein Rezept"]],
 ["Was unterscheidet die dialektische (Pro-Kontra-)Erörterung von der linearen?","Sie wägt Argumente beider Seiten ab.",["Sie hat keine Einleitung.","Sie verwendet nur ein Argument.","Sie ist immer lustig."]],
 ["Wie ordnet man Argumente in einer Erörterung meist an?","vom schwächsten zum stärksten",["alphabetisch","zufällig","vom stärksten zum schwächsten, dann aufhören"]],
 ["Was gehört in den Schluss einer Erörterung?","eigene Meinung bzw. Fazit und eventuell ein Ausblick",["ein neues Argument","eine Inhaltsangabe","eine Grußformel"]],
 ["Was ist ein Kommentar?","ein meinungsbetonter Zeitungstext zu einem aktuellen Thema",["ein neutraler Bericht","eine Wettervorhersage","eine Anzeige"]],
 ["Welche Bestandteile hat ein Bewerbungsschreiben?","Absender, Empfänger, Datum, Betreff, Anrede, Text, Grußformel, Unterschrift, Beilagen",["nur der Name","nur ein Foto","nur die Noten"]],
 ["Wie wird ein Lebenslauf heute meist gestaltet?","tabellarisch",["als Gedicht","als Comic","als Aufsatz in Versen"]],
 ["Welche Anrede passt in eine Bewerbung, wenn man den Namen nicht kennt?","Sehr geehrte Damen und Herren,",["Hallo Leute,","Servus!","Liebe Firma,"]],
 ["Was bedeutet „zitieren“?","eine fremde Aussage wörtlich mit Quellenangabe wiedergeben",["etwas erfinden","etwas abschreiben ohne Quelle","etwas zeichnen"]],
 ["Was ist eine Textinterpretation?","eine Deutung eines literarischen Textes mit Belegen",["eine Rechtschreibübung","eine Zusammenfassung ohne Deutung","ein Diktat"]],
 ["Was ist eine Meinungsrede?","eine Rede, die das Publikum von einer Ansicht überzeugen will",["ein Gespräch unter Freunden","eine Gebrauchsanweisung","ein Lexikonartikel"]],
 ["Was steht in einem Motivationsschreiben im Mittelpunkt?","warum man sich für die Stelle eignet und interessiert",["das Lieblingsessen","der Urlaub","die Noten der Geschwister"]],
 ["Was ist ein Empfehlungsschreiben (z. B. Buchempfehlung) vor allem?","ein Text, der begründet, warum sich etwas lohnt",["ein Bericht über einen Unfall","ein Vertrag","ein Protokoll"]]];
const D8_RS = [
 ["„Ich hoffe, ___ du kommst.“","dass",["das","daß","dass,"],"„dass“ leitet einen Gliedsatz ein; „das“ kann man durch „dieses/welches“ ersetzen."],
 ["„Das Buch, ___ ich lese, ist spannend.“","das",["dass","daß","des"],"Relativpronomen „das“ (= welches)."],
 ["„Ihr ___ heute pünktlich.“","seid",["seit","seidt","seit dem"],"„seid“ kommt von „sein“; „seit“ ist zeitlich."],
 ["„___ gestern regnet es.“","Seit",["Seid","Seitdem dass","Seiht"]],
 ["„Das ist ___ die Regeln.“ (= gegen)","wider",["wieder","wiedr","wiederr"],"„wider“ = gegen, „wieder“ = noch einmal."],
 ["Wo steht das Komma? „Er ging nach Hause ohne sich zu verabschieden.“","Er ging nach Hause, ohne sich zu verabschieden.",["Er ging, nach Hause ohne sich zu verabschieden.","Er ging nach Hause ohne sich, zu verabschieden.","Kein Komma nötig."],"Bei Infinitivgruppen mit „ohne, um, statt“ steht ein Komma."],
 ["Welche Schreibung ist richtig?","Satellit",["Sattelit","Satelit","Satellitt"]],
 ["Welche Schreibung ist richtig?","Karriere",["Kariere","Karrierre","Karierre"]],
 ["Welche Schreibung ist richtig?","Labyrinth",["Labirinth","Labyrint","Labürinth"]],
 ["Welche Schreibung ist richtig?","Diskussion",["Diskusion","Dißkussion","Diskussiohn"]],
 ["Groß oder klein? „Wir treffen uns am ___.“","Montagabend",["montagabend","Montag Abend","montag Abend"]],
 ["Groß oder klein? „Ich wünsche dir alles ___.“","Gute",["gute","Gutes","gut"],"Nominalisierung nach „alles“: alles Gute."],
 ["Welche Schreibung ist richtig?","im Allgemeinen",["im allgemeinen","Im allgemeinen","im allgemeinem"]]];
const D8_GRAM = [
 ["Indirekte Rede: Sie sagt: „Ich bin müde.“","Sie sagt, sie sei müde.",["Sie sagt, sie ist müde gewesen.","Sie sagt, ich bin müde.","Sie sagt, sie wäre gewesen müde."],"Indirekte Rede mit Konjunktiv I: sie sei."],
 ["Welche Form ist Konjunktiv II von „kommen“ (er)?","er käme",["er komme","er kam","er kommt"]],
 ["Wann verwendet man die Ersatzform „würde + Infinitiv“?","wenn der Konjunktiv II gleich wie die Vergangenheit klingt",["immer im Präsens","nur in Fragen","nie"]],
 ["Welcher Satz steht im Zustandspassiv?","Das Fenster ist geöffnet.",["Das Fenster wird geöffnet.","Er öffnet das Fenster.","Das Fenster öffnete sich."],"Zustandspassiv: sein + Partizip II."],
 ["Welche Art von Gliedsatz ist „…, obwohl es regnet“?","Konzessivsatz (Einräumung)",["Kausalsatz (Grund)","Finalsatz (Zweck)","Temporalsatz (Zeit)"]],
 ["Welche Art von Gliedsatz ist „…, damit er den Bus erreicht“?","Finalsatz (Zweck)",["Konzessivsatz","Konditionalsatz","Relativsatz"]],
 ["Welche Art von Gliedsatz ist „Wenn es schneit, …“?","Konditionalsatz (Bedingung)",["Kausalsatz","Finalsatz","Konsekutivsatz"]],
 ["Welche Art von Gliedsatz ist „…, weil er krank ist“?","Kausalsatz (Grund)",["Finalsatz","Temporalsatz","Konzessivsatz"]],
 ["Welches Satzglied ist „dem Freund“ in „Ich schenke dem Freund ein Buch“?","Dativobjekt",["Subjekt","Akkusativobjekt","Prädikat"]],
 ["Was ist Nominalstil?","viele Nomen statt Verben, z. B. „die Durchführung der Untersuchung“",["viele Verben","nur kurze Sätze","Dialekt"]],
 ["Welches Wort ist typisch österreichisch?","Paradeiser",["Tomate","Aprikose","Januar"],"Österreichisches Deutsch: Paradeiser, Marille, Jänner."],
 ["Was ist ein Anglizismus?","ein Wort aus dem Englischen im Deutschen, z. B. „Meeting“",["ein Wort aus dem Latein","ein Dialektwort","ein Schimpfwort"]],
 ["Welcher Satz ist ein Satzgefüge?","Ich bleibe zu Hause, weil ich krank bin.",["Ich bin krank und bleibe zu Hause.","Ich bin krank.","Bleib zu Hause!"]]];
const D8_LIT = [
 ["Was ist eine Parabel?","eine lehrhafte Erzählung, deren Sinn man übertragen muss",["ein Liebesgedicht","ein Zeitungsbericht","ein Rezept"]],
 ["Wer schrieb „Die Verwandlung“, in der Gregor Samsa als Käfer erwacht?","Franz Kafka",["Johann Wolfgang von Goethe","Christine Nöstlinger","Friedrich Schiller"]],
 ["Was ist eine Novelle?","eine mittellange Erzählung über eine „unerhörte Begebenheit“",["ein Roman in 10 Bänden","ein Theaterstück","ein Reim"]],
 ["Wie heißen die Phasen eines klassischen Dramas?","Exposition, Steigerung, Höhepunkt, Verzögerung, Katastrophe",["Anfang, Mitte, Schluss, Werbung","Strophe, Vers, Reim","Einleitung, Hauptteil, Fußnote"]],
 ["Welches Reimschema hat ein Kreuzreim?","abab",["aabb","abba","aaaa"]],
 ["Welches Reimschema hat ein umarmender Reim?","abba",["abab","aabb","abcd"]],
 ["Was ist eine Anapher?","Wiederholung desselben Wortes am Satz- oder Versanfang",["eine Übertreibung","ein Vergleich mit „wie“","eine Frage ohne Antwort"]],
 ["Was ist eine Hyperbel?","eine starke Übertreibung („Ich hab dir das schon tausendmal gesagt“)",["eine Untertreibung","ein Reim","eine Lautmalerei"]],
 ["Was ist eine rhetorische Frage?","eine Frage, auf die keine Antwort erwartet wird",["eine Prüfungsfrage","eine Frage mit drei Antworten","eine Rätselfrage"]],
 ["Was ist Ironie?","man sagt das Gegenteil von dem, was man meint",["eine Wiederholung","eine Aufzählung","ein Fremdwort"]],
 ["Welches Buch ist das Tagebuch eines jüdischen Mädchens im Versteck in Amsterdam?","Das Tagebuch der Anne Frank",["Die Verwandlung","Der Zauberlehrling","Emil und die Detektive"]],
 ["Was ist eine Alliteration?","gleicher Anfangslaut aufeinanderfolgender Wörter („Milch macht müde Männer munter“)",["ein Reimschema","eine Strophe","ein Erzähler"]],
 ["Was ist ein lyrisches Ich?","die Stimme, die im Gedicht spricht",["der Autor persönlich","der Verlag","der Leser"]]];

/* ================= ENGLISCH ================= */
const E8_G = [
 ["Passive: „They built the bridge in 1990.“ → The bridge ___ in 1990.","was built",["is built","has built","built"]],
 ["Passive (present): „People speak English here.“ → English ___ here.","is spoken",["was spoke","is speaking","spoken"]],
 ["If-clause type 2: If I ___ more money, I would buy a bike.","had",["have","would have","will have"],"Type 2: if + past simple, would + infinitive."],
 ["If-clause type 2: If she studied harder, she ___ the test.","would pass",["will pass","passes","passed"]],
 ["Reported speech: Tom: „I am tired.“ → Tom said that he ___ tired.","was",["is","were","has been"],"Backshift: am → was."],
 ["Reported speech: Anna: „I will come.“ → Anna said she ___ come.","would",["will","wills","is"]],
 ["Relative clause: The girl ___ lives next door is my friend.","who",["which","whose","where"]],
 ["Relative clause: This is the book ___ I told you about.","which",["who","whose","where"]],
 ["Relative clause: That's the man ___ car was stolen.","whose",["who","which","whom"]],
 ["Relative clause: This is the town ___ I was born.","where",["which","who","whose"]],
 ["Present perfect progressive: I ___ for two hours.","have been waiting",["am waiting","waited","have waited since"]],
 ["Past perfect: When we arrived, the film ___ already started.","had",["has","have","was"]],
 ["Question tag: You like pizza, ___?","don't you",["do you","aren't you","isn't it"]],
 ["Gerund or infinitive: I enjoy ___ books.","reading",["to read","read","reads"]],
 ["„used to“: When I was a child, I ___ play in the garden every day.","used to",["use to","am used to","was used"]]];
const E8_W = [["Bewerbung","application"],["Lebenslauf","CV"],["Vorstellungsgespräch","job interview"],["Erfahrung","experience"],["Fähigkeit","skill"],["Gehalt","salary"],["Arbeitgeber","employer"],["Klimawandel","climate change"],["Regierung","government"],["Wahl","election"],
 ["Gesellschaft","society"],["Gleichberechtigung","equality"],["Vorurteil","prejudice"],["Flüchtling","refugee"],["Krieg","war"],["Frieden","peace"],["Freiheit","freedom"],["Forschung","research"],["Wissenschaft","science"],["Erfolg","success"],
 ["überzeugen","convince"],["verbessern","improve"],["vermeiden","avoid"],["verantwortlich","responsible"],["unabhängig","independent"],["selbstbewusst","confident"],["Gerechtigkeit","justice"],["Umweltschutz","environmental protection"]];
const gE8De = () => { const w=pick(E8_W); return MCL("Was heißt „"+w[0]+"“ auf Englisch?", w[1], E8_W.map(x => x[1]), w[0]+" = "+w[1]+"."); };
const gE8En = () => { const w=pick(E8_W); return MCL("Was heißt „"+w[1]+"“ auf Deutsch?", w[0], E8_W.map(x => x[0]), w[1]+" = "+w[0]+"."); };
const E8_K = [
 ["Du schreibst an eine Firma und kennst keinen Namen. Wie beginnst du?","Dear Sir or Madam,",["Hi guys,","Hello company!","Dear friend,"],"Förmliche Anrede ohne Namen."],
 ["Dein Brief beginnt mit „Dear Ms Smith“. Wie endet er?","Yours sincerely,",["See you!","Lots of love,","Yours truly friend,"],"Name bekannt: Yours sincerely."],
 ["Wie sagst du, wofür du dich bewirbst?","I am writing to apply for the job as …",["I want this job now.","Give me the job as …","I write because job."],"to apply for = sich bewerben um."],
 ["„I look forward to ___ from you.“","hearing",["hear","heard","be heard"],"look forward to + -ing."],
 ["Was heißt „however“?","jedoch",["deshalb","zum Beispiel","immer"],"however zeigt einen Gegensatz."],
 ["Du widersprichst höflich. Was sagst du?","I see your point, but I don't agree.",["You're wrong, full stop.","That's stupid.","Whatever."],"Zuerst zeigen, dass du zugehört hast."],
 ["Mit welcher Wendung beginnst du den Schluss?","In conclusion, …",["First of all, …","For example, …","Once upon a time, …"],"In conclusion = zusammenfassend."],
 ["Welches Wort passt? „It was raining. ___, we stayed at home.“","Therefore",["However","Although","For example"],"therefore = deshalb."],
 ["Was heißt „apprenticeship“?","Lehre",["Schnupperkurs im Tanzen","Freundschaft","Bewerbung"],"to do an apprenticeship = eine Lehre machen."],
 ["„I might study medicine.“ Was bedeutet das?","Vielleicht studiere ich Medizin.",["Ich muss Medizin studieren.","Ich habe Medizin studiert.","Ich studiere sicher Medizin."],"might = vielleicht."],
 ["„I'm thinking about ___ abroad.“","working",["work","to work","worked"],"about + -ing."],
 ["Wie sagst du, worum es in einem Film geht?","The film is about two friends.",["The film goes over two friends.","The film handles of two friends.","The film has two friends in theme."],"to be about = handeln von."],
 ["In welcher Zeit erzählst du in einer Rezension den Inhalt?","present simple",["past perfect","will-future","past progressive"],"The hero finds a map and …"],
 ["Wie empfiehlst du ein Buch?","I would recommend this book to everyone who likes crime stories.",["I would command this book.","You must buy, okay?","This book is recommend."],"to recommend = empfehlen."]];
const E8_IRR = [["begin","began","begun"],["break","broke","broken"],["choose","chose","chosen"],["drive","drove","driven"],["fall","fell","fallen"],["forget","forgot","forgotten"],["give","gave","given"],["know","knew","known"],["lose","lost","lost"],["ride","rode","ridden"],["steal","stole","stolen"],["teach","taught","taught"],["throw","threw","thrown"],["wear","wore","worn"],["win","won","won"]];
const gE8Irr = () => { const v=pick(E8_IRR), k=ri(1,2); return MCL((k===1?"Past simple":"Past participle")+" von „"+v[0]+"“?", v[k], E8_IRR.map(x => x[k]).concat([v[0]+"ed"]), v.join(" – ")+"."); };
const E8_PASS = [["write","wrote","written","The letter"],["build","built","built","The house"],["steal","stole","stolen","The bike"],["break","broke","broken","The window"],["sell","sold","sold","The car"],["make","made","made","The cake"],["give","gave","given","The prize"],["choose","chose","chosen","The winner"],["throw","threw","thrown","The ball"],["forget","forgot","forgotten","The key"],["find","found","found","The wallet"]];
const gE8Pass = () => { const v=pick(E8_PASS), past=Math.random()<.5; return MCL("Passive ("+(past?"past simple":"present simple")+"): "+v[3]+" ___ ("+v[0]+").", (past?"was ":"is ")+v[2], [(past?"was ":"is ")+v[0]+"ed", (past?"is ":"was ")+v[2], (past?"were ":"are ")+v[0], "has "+v[2]], "Passiv: be + past participle ("+v[2]+")."); };

/* ================= GESCHICHTE ================= */
const G8_WK1 = [
 ["Welches Ereignis löste 1914 den Ersten Weltkrieg aus?","das Attentat auf Thronfolger Franz Ferdinand in Sarajevo",["der Fall der Berliner Mauer","die Französische Revolution","die Mondlandung"]],
 ["Wann begann der Erste Weltkrieg?","1914",["1918","1939","1866"]],
 ["Wann endete der Erste Weltkrieg?","1918",["1914","1920","1945"]],
 ["Wie nennt man den Krieg aus Schützengräben, in dem sich die Front kaum bewegte?","Stellungskrieg",["Blitzkrieg","Bürgerkrieg","Kalter Krieg"]],
 ["Welche neuen Waffen wurden im Ersten Weltkrieg eingesetzt?","Giftgas, Panzer, Maschinengewehre, Flugzeuge",["Atombomben und Raketen","nur Schwerter","Drohnen"]],
 ["Wann wurde die Republik Deutschösterreich ausgerufen?","am 12. November 1918",["am 15. Mai 1955","am 1. Jänner 1995","am 26. Oktober 1955"]],
 ["Welcher Vertrag legte 1919 die Grenzen Österreichs fest?","Vertrag von Saint-Germain",["Staatsvertrag","Vertrag von Versailles für Österreich","Wiener Kongress"]],
 ["Seit wann dürfen Frauen in Österreich wählen?","seit 1918 (erste Wahl 1919)",["seit 1848","seit 1955","seit 1971"]],
 ["Wer gilt als „Architekt“ der österreichischen Bundesverfassung von 1920?","Hans Kelsen",["Karl Renner","Engelbert Dollfuß","Bruno Kreisky"]],
 ["Was geschah im Februar 1934 in Österreich?","ein kurzer Bürgerkrieg zwischen Regierung und Sozialdemokraten",["der EU-Beitritt","der Staatsvertrag","die Ausrufung der Monarchie"]],
 ["Wie nennt man die Diktatur in Österreich von 1933/34 bis 1938?","Ständestaat (Austrofaschismus)",["Zweite Republik","Monarchie","Rätedemokratie"]],
 ["Was war das „Rote Wien“?","die sozialdemokratische Stadtpolitik der 1920er-Jahre mit Gemeindebauten",["eine Fußballmannschaft","eine Weinsorte","ein Theaterstück"]],
 ["Welcher Gemeindebau in Wien-Döbling ist über einen Kilometer lang?","Karl-Marx-Hof",["Hundertwasserhaus","Hofburg","Belvedere"]],
 ["Was war die Weltwirtschaftskrise ab 1929?","ein weltweiter Zusammenbruch mit Massenarbeitslosigkeit",["ein Krieg","eine Seuche","eine Olympiade"]]];
const G8_NS = [
 ["Wann kam Hitler in Deutschland an die Macht?","1933",["1918","1938","1945"]],
 ["Was geschah im März 1938?","Österreich wurde an das Deutsche Reich angeschlossen („Anschluss“).",["Österreich trat der EU bei.","Der Erste Weltkrieg begann.","Österreich wurde neutral."]],
 ["Was geschah in der Nacht vom 9. auf den 10. November 1938?","Novemberpogrom: Synagogen und jüdische Geschäfte wurden zerstört.",["Die Mauer fiel.","Der Staatsvertrag wurde unterzeichnet.","Das Frauenwahlrecht wurde eingeführt."]],
 ["Womit begann der Zweite Weltkrieg am 1. September 1939?","mit dem deutschen Überfall auf Polen",["mit dem Attentat von Sarajevo","mit dem Angriff auf Pearl Harbor","mit der Landung in der Normandie"]],
 ["Wann endete der Zweite Weltkrieg in Europa?","am 8. Mai 1945",["am 11. November 1918","am 15. Mai 1955","am 9. November 1989"]],
 ["Was bezeichnet der Begriff „Holocaust“ bzw. „Shoah“?","den Völkermord an rund 6 Millionen europäischen Jüdinnen und Juden",["einen Friedensvertrag","eine Wirtschaftskrise","eine Krönung"]],
 ["Welches Konzentrationslager befand sich in Oberösterreich?","Mauthausen",["Auschwitz","Dachau","Theresienstadt"]],
 ["Welche Gruppen wurden von den Nationalsozialisten außerdem verfolgt und ermordet?","u. a. Roma und Sinti, Menschen mit Behinderung, politische Gegner, Homosexuelle",["niemand sonst","nur Soldaten","nur Ausländer aus Amerika"]],
 ["Was war die Hitlerjugend?","die NS-Jugendorganisation, in der Kinder und Jugendliche indoktriniert wurden",["ein Sportverein ohne Politik","eine Widerstandsgruppe","eine Schule in Wien"]],
 ["Was bedeutet „Widerstand“ in der NS-Zeit?","Menschen, die sich dem Regime unter Lebensgefahr widersetzten",["Strom im Kabel","Kriegsbegeisterung","ein Wahlkampf"]],
 ["Wer war Franz Jägerstätter?","ein Bauer aus Oberösterreich, der den Kriegsdienst verweigerte und hingerichtet wurde",["ein NS-Minister","ein Kaiser","ein Fußballer"]],
 ["Was bedeutet „Propaganda“ im NS-Staat?","gezielte Beeinflussung durch Radio, Film, Plakate und Reden",["freie Presse","geheime Wahl","Opposition"]],
 ["Auf welche Städte wurden 1945 Atombomben abgeworfen?","Hiroshima und Nagasaki",["Berlin und Wien","Paris und London","Tokio und Peking"]]];
const G8_REP = [
 ["Wann wurde die Zweite Republik ausgerufen?","am 27. April 1945",["am 12. November 1918","am 15. Mai 1955","am 1. Jänner 1995"]],
 ["Wer führte ab April 1945 als Staatskanzler die erste Regierung der Zweiten Republik?","Karl Renner",["Leopold Figl","Bruno Kreisky","Kurt Waldheim"]],
 ["In wie viele Besatzungszonen war Österreich 1945–1955 geteilt?","4",["2","3","9"]],
 ["Welche vier Mächte besetzten Österreich?","USA, Sowjetunion, Großbritannien, Frankreich",["Deutschland, Italien, Japan, Ungarn","Schweiz, Schweden, Spanien, Polen","China, Indien, Brasilien, Kanada"]],
 ["Wann wurde der Staatsvertrag unterzeichnet?","am 15. Mai 1955",["am 26. Oktober 1955","am 8. Mai 1945","am 12. März 1938"]],
 ["Was beschloss der Nationalrat am 26. Oktober 1955?","die immerwährende Neutralität",["den EU-Beitritt","die Einführung des Euro","das Frauenwahlrecht"]],
 ["Was war der Marshallplan?","US-Wiederaufbauhilfe für Europa nach dem Krieg",["ein Kriegsplan","eine Grenze","eine Steuer"]],
 ["Was war der „Kalte Krieg“?","die Konfrontation zwischen USA (Westen) und Sowjetunion (Osten) ohne direkten Krieg",["ein Krieg im Winter","der Erste Weltkrieg","ein Bürgerkrieg in Österreich"]],
 ["Was trennte Europa im Kalten Krieg?","der Eiserne Vorhang",["die Alpen","der Rhein","der Ärmelkanal"]],
 ["Wann fiel die Berliner Mauer?","1989",["1961","1945","2001"]],
 ["Was geschah 1956 im Nachbarland Ungarn?","ein Volksaufstand, nach dem viele Flüchtlinge nach Österreich kamen",["der EU-Beitritt","eine Olympiade","die Wiedervereinigung"]],
 ["Wann trat Österreich der Europäischen Union bei?","am 1. Jänner 1995",["1955","1989","2002"]],
 ["Seit wann gibt es den Euro als Bargeld in Österreich?","seit 2002",["seit 1995","seit 1955","seit 2010"]],
 ["Welche internationale Organisation hat einen Sitz in der UNO-City in Wien?","die Vereinten Nationen (UNO)",["die NATO","die FIFA","der Warschauer Pakt"]]];
const G8_POL = [
 ["Ab welchem Alter darf man in Österreich wählen?","ab 16",["ab 14","ab 18","ab 21"]],
 ["Für wie viele Jahre wird der Nationalrat gewählt?","5 Jahre",["4 Jahre","6 Jahre","10 Jahre"]],
 ["Für wie viele Jahre wird der Bundespräsident direkt gewählt?","6 Jahre",["4 Jahre","5 Jahre","auf Lebenszeit"]],
 ["Was macht der Bundesrat?","Er vertritt die Bundesländer bei der Gesetzgebung.",["Er wählt den Kaiser.","Er spricht Urteile.","Er leitet die Polizei."]],
 ["Was bedeutet Gewaltenteilung?","Gesetzgebung, Regierung/Verwaltung und Gerichte sind getrennt.",["Die Polizei darf Gewalt anwenden.","Ein Mensch entscheidet alles.","Es gibt keine Gesetze."]],
 ["Welches Gericht prüft, ob Gesetze der Verfassung entsprechen?","der Verfassungsgerichtshof",["das Bezirksgericht","der Rechnungshof","das AMS"]],
 ["Was ist ein Volksbegehren?","ein Antrag, der mit genug Unterschriften im Nationalrat behandelt werden muss",["eine Volksabstimmung mit bindendem Ergebnis","eine Steuer","ein Gerichtsurteil"]],
 ["Wie viele Mitgliedstaaten hat die EU (Stand 2026)?","27",["12","28","50"]],
 ["Wo hat das Europäische Parlament seinen Hauptsitz?","in Straßburg",["in Wien","in Berlin","in Rom"]],
 ["Was sind Menschenrechte?","Rechte, die jedem Menschen von Geburt an zustehen",["Rechte nur für Erwachsene","Rechte nur für Staatsbürger","Pflichten der Kinder"]],
 ["Was bedeutet „Demokratie“?","Herrschaft des Volkes – das Volk wählt seine Vertreter",["Herrschaft eines Königs","Herrschaft der Armee","Herrschaft der Reichen"]],
 ["Was versteht man unter Erinnerungskultur?","wie eine Gesellschaft an ihre Geschichte erinnert, z. B. durch Gedenkstätten",["ein Gedächtnistraining","Fotoalben","ein Schulfach Mathe"]],
 ["Was regelt das Verbotsgesetz in Österreich?","Es verbietet NS-Wiederbetätigung.",["Es verbietet Fußball.","Es regelt den Straßenverkehr.","Es verbietet Wahlen."]]];

/* ================= GEOGRAFIE ================= */
const GE8_GLOB = [
 ["Was versteht man unter Globalisierung?","die weltweite Verflechtung von Wirtschaft, Politik und Kultur",["Reisen nur im eigenen Land","Abschaffung aller Länder","das Zeichnen von Globen"]],
 ["Was hat den weltweiten Warenhandel stark erleichtert?","der Container und günstige Transportkosten",["die Postkutsche","das Faxgerät","der Pferdewagen"]],
 ["Was ist ein multinationaler Konzern?","ein Unternehmen mit Standorten in vielen Ländern",["ein kleiner Bauernhof","ein Sportverein","eine Gemeinde"]],
 ["Warum produzieren viele Firmen Kleidung in Asien?","wegen niedriger Lohnkosten",["weil es dort kein Wasser gibt","weil es Vorschrift ist","weil dort keine Menschen leben"]],
 ["Wofür steht das Fairtrade-Siegel?","faire Preise und bessere Arbeitsbedingungen für Produzenten",["besonders billige Ware","Bio-Fleisch aus Österreich","Spielzeug für Kinder"]],
 ["Was misst das BIP (Bruttoinlandsprodukt)?","den Wert aller Waren und Dienstleistungen eines Landes in einem Jahr",["die Einwohnerzahl","die Fläche","die Zahl der Schulen"]],
 ["Was misst der HDI (Index der menschlichen Entwicklung)?","Lebenserwartung, Bildung und Einkommen",["nur die Fläche","nur die Zahl der Autos","nur das Wetter"]],
 ["Welches Land hat seit 2023 die meisten Einwohner der Welt?","Indien",["China","USA","Russland"]],
 ["Wie viele Menschen leben ungefähr auf der Erde (2026)?","rund 8 Milliarden",["rund 800 Millionen","rund 2 Milliarden","rund 20 Milliarden"]],
 ["Was ist eine Megastadt?","eine Stadt mit über 10 Millionen Einwohnern",["eine Stadt mit Burg","jede Landeshauptstadt","ein Dorf"]],
 ["Was sind die 17 Nachhaltigkeitsziele (SDGs)?","Ziele der UNO, um bis 2030 Armut und Umweltprobleme zu verringern",["Regeln der Fußball-WM","EU-Steuern","Schulnoten"]],
 ["Was bedeutet „Outsourcing“?","Aufgaben an andere Firmen, oft im Ausland, auslagern",["Urlaub im Ausland","Müll trennen","Waren verschenken"]]];
const GE8_EU = [
 ["Welche „vier Freiheiten“ gelten im EU-Binnenmarkt?","freier Verkehr von Waren, Personen, Dienstleistungen und Kapital",["Rede-, Presse-, Religions- und Versammlungsfreiheit","Ferien, Freizeit, Freunde, Familie","Wahl-, Steuer-, Zoll- und Visafreiheit"]],
 ["Was regelt das Schengener Abkommen?","Reisen ohne regelmäßige Grenzkontrollen zwischen Mitgliedsländern",["die gemeinsame Währung","die Fischerei","das Schulsystem"]],
 ["Wo haben die EU-Kommission und viele EU-Institutionen ihren Sitz?","in Brüssel",["in Wien","in Genf","in Madrid"]],
 ["Was ist die Europäische Kommission?","die „Regierung“ der EU, die Gesetze vorschlägt",["ein Gericht","eine Bank","ein Fußballverband"]],
 ["Was ist die Europäische Zentralbank (EZB)?","die Bank, die für den Euro zuständig ist",["eine Sparkasse in Wien","die Börse","ein Museum"]],
 ["Welches Nachbarland Österreichs ist NICHT in der EU?","Schweiz",["Deutschland","Ungarn","Slowenien"]],
 ["Welches Land trat 2020 aus der EU aus?","Großbritannien (Brexit)",["Frankreich","Österreich","Polen"]],
 ["Was ist ein EU-Förderprogramm für Schüler- und Studierendenaustausch?","Erasmus+",["Schengen","Interrail","Eurovision"]],
 ["Welcher Fluss verbindet viele EU-Länder von Deutschland bis zum Schwarzen Meer?","Donau",["Rhein","Themse","Seine"]],
 ["Was ist die Hauptstadt der Slowakei, nur rund 60 km von Wien entfernt?","Bratislava",["Budapest","Prag","Ljubljana"]],
 ["Wer wählt das Europäische Parlament?","die Bürgerinnen und Bürger der EU-Länder",["die Bundeskanzler","die Könige","die Banken"]],
 ["Was ist eine Euroregion bzw. grenzüberschreitende Region?","eine Zusammenarbeit von Regionen über Staatsgrenzen hinweg",["eine Währung","ein Gebirge","ein Fußballturnier"]]];
const GE8_KLIMA = [
 ["Welches Gas trägt am meisten zum menschengemachten Treibhauseffekt bei?","Kohlenstoffdioxid (CO₂)",["Sauerstoff","Stickstoff","Helium"]],
 ["Was ist der natürliche Treibhauseffekt?","Gase in der Atmosphäre halten Wärme zurück – ohne ihn wäre die Erde eiskalt",["ein Gewächshaus im Garten","das Ozonloch","ein Wetterbericht"]],
 ["Was beschloss das Pariser Klimaabkommen 2015?","die Erderwärmung deutlich unter 2 °C, möglichst bei 1,5 °C zu begrenzen",["den Ausstieg aus dem Euro","neue Autobahnen","mehr Kohlekraftwerke"]],
 ["Welche Folge des Klimawandels sieht man in Österreich besonders deutlich?","Gletscher schmelzen",["Wüsten entstehen in Tirol","Vulkanausbrüche","der Meeresspiegel steigt in Wien"]],
 ["Was ist eine erneuerbare Energiequelle?","Sonne, Wind, Wasser, Biomasse",["Erdöl","Kohle","Erdgas"]],
 ["Was bedeutet „CO₂-Fußabdruck“?","die Menge an Treibhausgasen, die eine Person oder ein Produkt verursacht",["die Schuhgröße","ein Wanderweg","ein Tier"]],
 ["Welche Verkehrsmittel sind besonders klimafreundlich?","Fahrrad, zu Fuß, öffentliche Verkehrsmittel",["Flugzeug für kurze Strecken","Kreuzfahrtschiff","großes Auto allein"]],
 ["Was ist der Unterschied zwischen Wetter und Klima?","Wetter ist kurzfristig, Klima der Durchschnitt über mindestens 30 Jahre",["Es gibt keinen.","Klima ist nur im Winter.","Wetter gibt es nur in Städten."]],
 ["Welches Treibhausgas entsteht stark in der Rinderhaltung?","Methan",["Sauerstoff","Ozon","Wasserstoff"]],
 ["Was passiert, wenn Permafrost in den Alpen taut?","Hänge werden instabil, Felsstürze werden häufiger.",["Es wird kälter.","Die Berge wachsen.","Gletscher entstehen."]],
 ["Welche Länder leiden oft am stärksten unter dem Klimawandel?","ärmere Länder, die selbst wenig CO₂ ausstoßen",["nur reiche Länder","nur Länder am Nordpol","niemand"]],
 ["Was ist eine Hitzeinsel?","eine Stadt, die sich stärker aufheizt als das Umland",["eine Insel im Meer","ein Vulkan","ein Saunabereich"]]];

/* ================= BIOLOGIE ================= */
const B8_GEN = [
 ["Wo ist die Erbinformation (DNA) in der Zelle gespeichert?","im Zellkern",["in der Zellwand","im Blut","in der Haut"]],
 ["Welche Form hat das DNA-Molekül?","Doppelhelix (verdrehte Strickleiter)",["Kugel","Würfel","Stern"]],
 ["Wie viele Chromosomen hat ein Mensch normalerweise in einer Körperzelle?","46 (23 Paare)",["23","48","64"]],
 ["Wer entdeckte mit Erbsen die Regeln der Vererbung?","Gregor Mendel",["Charles Darwin","Albert Einstein","Louis Pasteur"]],
 ["Was ist ein Gen?","ein Abschnitt der DNA mit der Information für ein Merkmal",["ein Organ","eine Zelle","ein Vitamin"]],
 ["Was bedeutet „dominant“?","Das Merkmal setzt sich gegenüber einem rezessiven durch.",["Das Merkmal verschwindet.","Das Merkmal ist krank.","Das Merkmal ist nur bei Tieren."]],
 ["Welche Geschlechtschromosomen hat ein Mann?","XY",["XX","YY","X"]],
 ["Welche Geschlechtschromosomen hat eine Frau?","XX",["XY","YY","Y"]],
 ["Was ist eine Mutation?","eine Veränderung der Erbinformation",["eine Zellteilung","eine Impfung","ein Muskel"]],
 ["Was ist Trisomie 21 (Down-Syndrom)?","Das Chromosom 21 ist dreimal statt zweimal vorhanden.",["Es fehlt ein Bein.","eine Infektion","eine Allergie"]],
 ["Bei welcher Zellteilung entstehen Keimzellen mit halbem Chromosomensatz?","Meiose",["Mitose","Photosynthese","Verdauung"]],
 ["Was ist Gentechnik?","gezielte Veränderung der Erbinformation von Lebewesen",["Gärtnern mit Kompost","ein Fitnessprogramm","eine Sportart"]],
 ["Welche zwei Forscherinnen entwickelten die Genschere CRISPR/Cas9 (Nobelpreis 2020)?","Emmanuelle Charpentier und Jennifer Doudna",["Marie Curie und Pierre Curie","Gregor Mendel und Darwin","Lise Meitner und Otto Hahn"]]];
const B8_EVO = [
 ["Wer begründete die Evolutionstheorie durch natürliche Auslese?","Charles Darwin",["Gregor Mendel","Isaac Newton","Sigmund Freud"]],
 ["Was bedeutet „natürliche Selektion“?","Lebewesen, die besser angepasst sind, überleben und vermehren sich eher.",["Der Mensch wählt Haustiere aus.","Alle Tiere überleben gleich.","Pflanzen wählen ihren Standort."]],
 ["Was sind Fossilien?","versteinerte Überreste oder Spuren früherer Lebewesen",["lebende Tiere","Mineralien ohne Bezug zu Leben","Planeten"]],
 ["Welches Fossil gilt als Übergangsform zwischen Reptilien und Vögeln?","Archaeopteryx",["Tyrannosaurus","Mammut","Quastenflosser"]],
 ["Wo entstand der moderne Mensch (Homo sapiens)?","in Afrika",["in Europa","in Australien","in Amerika"]],
 ["Seit ungefähr wann gibt es den Homo sapiens?","seit rund 300 000 Jahren",["seit 3 000 Jahren","seit 65 Millionen Jahren","seit 3 Milliarden Jahren"]],
 ["Wann starben die (Nicht-Vogel-)Dinosaurier aus?","vor rund 66 Millionen Jahren",["vor 10 000 Jahren","vor 1 Million Jahren","vor 500 Jahren"]],
 ["Was sind homologe Organe?","Organe mit gleichem Grundbauplan, z. B. Arm des Menschen und Flügel der Fledermaus",["gleiche Organe bei Zwillingen","künstliche Organe","Organe aus Plastik"]],
 ["Was ist eine Art?","Lebewesen, die sich miteinander fruchtbar fortpflanzen können",["alle Tiere einer Farbe","alle Tiere in einem Wald","nur Haustiere"]],
 ["Wie heißt die berühmte über 25 000 Jahre alte Frauenfigur aus der Wachau?","Venus von Willendorf",["Ötzi","Mona Lisa","Venus von Milo"]],
 ["Was ist Ötzi?","eine rund 5 300 Jahre alte Gletschermumie aus den Ötztaler Alpen (gefunden in Südtirol, knapp an der Grenze zu Österreich)",["ein Dinosaurier","ein Vulkan","ein Fossil aus der Kreidezeit"]],
 ["Was zeigt ein Stammbaum der Lebewesen?","Verwandtschaft und gemeinsame Vorfahren",["Baumarten im Wald","die Familie des Kaisers","Wanderwege"]]];
const B8_OEKO = [
 ["Was ist ein Ökosystem?","Lebensgemeinschaft und Lebensraum mit ihren Wechselwirkungen",["ein Supermarkt","ein Computerprogramm","nur ein einzelnes Tier"]],
 ["Wer sind in einem Ökosystem die Produzenten?","grüne Pflanzen",["Raubtiere","Pilze","Bakterien im Boden"]],
 ["Was tun Destruenten (Zersetzer)?","Sie zersetzen totes Material zu Mineralstoffen.",["Sie fressen nur Pflanzen.","Sie produzieren Sauerstoff durch Photosynthese.","Sie jagen andere Tiere."]],
 ["Was entsteht bei der Photosynthese?","Traubenzucker und Sauerstoff",["Kohlenstoffdioxid und Wasser","Stickstoff","Eiweiß und Fett"]],
 ["Was braucht eine Pflanze für die Photosynthese?","Licht, Wasser, Kohlenstoffdioxid (und Chlorophyll)",["Sauerstoff und Zucker","nur Erde","Dunkelheit"]],
 ["Was ist eine Nahrungskette?","eine Abfolge, wer wen frisst (z. B. Gras → Hase → Fuchs)",["eine Kette aus Nudeln","eine Supermarktkette","ein Kreislauf ohne Tiere"]],
 ["Was bedeutet Biodiversität?","die Vielfalt an Arten, Genen und Lebensräumen",["Bio-Lebensmittel","ein einzelnes Tier","Monokultur"]],
 ["Was sind Neobiota?","Arten, die vom Menschen in neue Gebiete gebracht wurden",["ausgestorbene Tiere","Fossilien","Bakterien im Darm"]],
 ["Warum sind Moore wichtig für den Klimaschutz?","Sie speichern große Mengen Kohlenstoff.",["Sie erzeugen Strom.","Sie sind besonders trocken.","Sie produzieren Erdöl."]],
 ["Was ist eine Monokultur?","großflächiger Anbau einer einzigen Pflanzenart",["ein Mischwald","eine Blumenwiese","ein Biotop"]],
 ["Warum sind Bienen wichtig?","Sie bestäuben viele Nutzpflanzen.",["Sie fressen Schädlinge im Wald.","Sie produzieren Sauerstoff.","Sie düngen den Boden."]],
 ["Was ist ein Nationalpark-Ziel?","Natur sich selbst überlassen und Arten schützen",["Bauland schaffen","Autobahnen bauen","Skilifte errichten"]]];

/* ================= PHYSIK ================= */
const g8Ohm = () => { const R=ri(2,20)*5, I=ri(1,6), k=ri(0,2);
  if(k===0) return NUM("Ein Widerstand von "+R+" Ω, Stromstärke "+I+" A. Wie groß ist die Spannung?", R*I, "U = R · I.", "V");
  if(k===1) return NUM("Spannung "+(R*I)+" V, Widerstand "+R+" Ω. Wie groß ist die Stromstärke?", I, "I = {U/R}.", "A");
  return NUM("Spannung "+(R*I)+" V, Stromstärke "+I+" A. Wie groß ist der Widerstand?", R, "R = {U/I}.", "Ω"); };
const g8PUI = () => { const I=pick([2,4,5,10]); return Math.random()<.5 ? NUM("Ein Gerät an 230 V braucht "+I+" A. Wie groß ist die Leistung?", 230*I, "P = U · I.", "W") : NUM("Ein Gerät mit "+(230*I)+" W hängt an 230 V. Welche Stromstärke fließt?", I, "I = {P/U}.", "A"); };
const g8Reihe = () => { const a=ri(1,20)*5, b=ri(1,20)*5; return Math.random()<.6 ? NUM("Zwei Widerstände "+a+" Ω und "+b+" Ω sind in Reihe geschaltet. Gesamtwiderstand?", a+b, "Reihenschaltung: R = R₁ + R₂.", "Ω") : NUM("Zwei gleiche Widerstände von je "+(2*a)+" Ω sind parallel geschaltet. Gesamtwiderstand?", a, "Zwei gleiche parallel: halber Widerstand.", "Ω"); };
const g8kWh = () => { const P=pick([100,200,500,1000,2000]), t=pick([2,3,5,10]); return DEC("Ein Gerät mit "+P+" W läuft "+t+" Stunden. Wie viele kWh verbraucht es?", dzk(P*t/1000), "E = P · t = "+P+" W · "+t+" h = "+(P*t)+" Wh.", "kWh"); };
const g8Halb = () => { const N=pick([800,1600,3200,6400]), n=ri(1,4), T=pick([5,8,10,30]); return NUM("Ein radioaktiver Stoff hat eine Halbwertszeit von "+T+" Tagen. Anfangs sind "+fmt(N)+" Kerne vorhanden. Wie viele sind nach "+(n*T)+" Tagen noch übrig?", N/Math.pow(2,n), n+"-mal halbieren.", ""); };
const P8_ELEK = [
 ["In welcher Einheit misst man die Spannung?","Volt (V)",["Ampere (A)","Ohm (Ω)","Watt (W)"]],
 ["In welcher Einheit misst man die Stromstärke?","Ampere (A)",["Volt (V)","Ohm (Ω)","Joule (J)"]],
 ["Wie lautet das ohmsche Gesetz?","U = R · I",["P = m · g","E = m · c","v = {s/t}"]],
 ["Wie hoch ist die Netzspannung in österreichischen Steckdosen?","230 V",["12 V","110 V","1 000 V"]],
 ["Was passiert in einer Reihenschaltung, wenn ein Lämpchen kaputtgeht?","Alle gehen aus.",["Die anderen leuchten heller weiter.","Nichts.","Die Batterie lädt sich auf."]],
 ["Warum sind Haushaltsgeräte parallel geschaltet?","Jedes Gerät bekommt die volle Spannung und kann einzeln geschaltet werden.",["weil es billiger ist","damit alle gleichzeitig ausgehen","weil es Vorschrift für Lampen ist"]],
 ["Was ist ein Leiter?","ein Stoff, der elektrischen Strom gut leitet, z. B. Kupfer",["Gummi","Glas","trockenes Holz"]],
 ["Wozu dient eine Sicherung bzw. ein FI-Schalter?","Sie unterbricht den Strom bei Überlastung oder Fehlern.",["Sie erhöht die Spannung.","Sie speichert Strom.","Sie misst die Temperatur."]],
 ["Was misst der Stromzähler zu Hause?","die verbrauchte elektrische Energie in kWh",["die Spannung","den Wasserverbrauch","die Temperatur"]],
 ["Was ist elektrischer Strom?","fließende elektrische Ladungen (z. B. Elektronen)",["fließendes Wasser","Licht","Wärme ohne Ladung"]]];
const P8_MAG = [
 ["Wie heißen die beiden Pole eines Magneten?","Nordpol und Südpol",["Plus- und Minuspol","Ost- und Westpol","oben und unten"]],
 ["Was passiert mit zwei gleichen Magnetpolen?","Sie stoßen einander ab.",["Sie ziehen einander an.","Nichts.","Sie werden heiß."]],
 ["Welche Stoffe werden von einem Magneten angezogen?","Eisen, Nickel, Kobalt",["Aluminium, Kupfer, Gold","Holz und Papier","Glas"]],
 ["Was ist ein Elektromagnet?","eine stromdurchflossene Spule (oft mit Eisenkern), die magnetisch wird",["ein Dauermagnet aus Holz","ein Kühlschrankmagnet","eine Batterie"]],
 ["Was zeigt ein Kompass an?","die Richtung des Erdmagnetfelds (Norden)",["die Temperatur","die Uhrzeit","die Höhe"]],
 ["Was ist elektromagnetische Induktion?","Ein bewegter Magnet erzeugt in einer Spule Spannung.",["Strom erzeugt Licht.","Wärme erzeugt Kälte.","Ein Magnet verliert seine Kraft."]],
 ["Was macht ein Generator im Kraftwerk?","Er wandelt Bewegungsenergie in elektrische Energie um.",["Er wandelt Strom in Wasser um.","Er speichert Wärme.","Er kühlt das Wasser."]],
 ["Wozu dient ein Transformator?","um Wechselspannung hoch- oder herunterzuspannen",["um Gleichstrom zu speichern","um Wasser zu erhitzen","um Licht zu erzeugen"]],
 ["Was ist ein Elektromotor?","ein Gerät, das elektrische Energie in Bewegung umwandelt",["ein Gerät, das Strom aus Wärme macht","ein Magnet ohne Strom","eine Batterie"]],
 ["Was schützt die Erde vor geladenen Teilchen aus dem All?","das Erdmagnetfeld",["die Wolken","der Mond","die Ozeane"]]];
const P8_ATOM = [
 ["Woraus besteht ein Atomkern?","aus Protonen und Neutronen",["aus Elektronen","aus Molekülen","aus Licht"]],
 ["Welche Ladung hat ein Elektron?","negativ",["positiv","keine","wechselnd"]],
 ["Was ist Radioaktivität?","der Zerfall instabiler Atomkerne unter Aussendung von Strahlung",["Musik im Radio","Magnetismus","Licht aus einer Glühbirne"]],
 ["Welche drei Strahlungsarten gibt es bei radioaktivem Zerfall?","Alpha-, Beta- und Gammastrahlung",["Rot-, Grün- und Blaustrahlung","UV-, Infrarot- und Radiowellen","Nord-, Süd- und Oststrahlung"]],
 ["Was ist die Halbwertszeit?","die Zeit, in der die Hälfte der Kerne zerfallen ist",["die halbe Lebensdauer eines Menschen","die Hälfte eines Tages","die Zeit bis zur Explosion"]],
 ["Womit misst man radioaktive Strahlung?","mit einem Geiger-Müller-Zählrohr",["mit einem Thermometer","mit einem Kompass","mit einem Lineal"]],
 ["Was passiert bei der Kernspaltung?","Ein schwerer Kern wird gespalten, dabei wird viel Energie frei.",["Zwei leichte Kerne verschmelzen.","Elektronen werden gefärbt.","Ein Magnet entsteht."]],
 ["Welche Stadt in der Ukraine wurde 1986 durch einen Reaktorunfall bekannt?","Tschernobyl",["Fukushima","Kiew","Odessa"]],
 ["Wo wird bei uns Strahlung sinnvoll genutzt?","in der Medizin, z. B. Röntgen und Krebstherapie",["beim Kochen von Nudeln","beim Radfahren","beim Zähneputzen"]],
 ["Wie kann man sich vor Strahlung schützen?","Abstand halten, Abschirmung (z. B. Blei), kurze Aufenthaltsdauer",["näher hingehen","Sonnenbrille aufsetzen","Wasser trinken"]],
 ["Was passiert bei der Kernfusion, z. B. in der Sonne?","Leichte Kerne verschmelzen zu schwereren und setzen Energie frei.",["Schwere Kerne zerfallen.","Elektronen verschwinden.","Es entsteht Eis."]]];

/* ================= CHEMIE ================= */
const EL = [["Wasserstoff","H",1],["Helium","He",2],["Lithium","Li",3],["Kohlenstoff","C",6],["Stickstoff","N",7],["Sauerstoff","O",8],["Neon","Ne",10],["Natrium","Na",11],["Magnesium","Mg",12],["Aluminium","Al",13],["Schwefel","S",16],["Chlor","Cl",17],["Kalium","K",19],["Calcium","Ca",20],["Eisen","Fe",26],["Kupfer","Cu",29],["Zink","Zn",30],["Silber","Ag",47],["Gold","Au",79],["Blei","Pb",82]];
const gC8Sym = () => { const e=pick(EL); return MCL("Welches Symbol hat "+e[0]+"?", e[1], EL.map(x => x[1]).concat(["G","Ei","Si","Ka"]), e[0]+" = "+e[1]+"."); };
const gC8Name = () => { const e=pick(EL); return MCL("Welches Element hat das Symbol „"+e[1]+"“?", e[0], EL.map(x => x[0]), e[1]+" = "+e[0]+"."); };
const gC8Elek = () => { const e=pick(EL), k=ri(0,1); return NUM(e[0]+" hat die Ordnungszahl "+e[2]+". Wie viele "+(k?"Elektronen":"Protonen")+" hat ein neutrales Atom?", e[2], "Ordnungszahl = Protonenzahl = Elektronenzahl (im neutralen Atom)."); };
const MOL = [["H₂O","Wasser",3],["CO₂","Kohlenstoffdioxid",3],["CH₄","Methan",5],["NH₃","Ammoniak",4],["O₂","Sauerstoff",2],["C₆H₁₂O₆","Traubenzucker",24],["NaCl","Kochsalz",2],["H₂SO₄","Schwefelsäure",7],["CaCO₃","Kalk",5],["O₃","Ozon",3],["NaOH","Natriumhydroxid",3],["HCl","Chlorwasserstoff (Salzsäure)",2]];
const gC8Atome = () => { const m=pick(MOL); return NUM("Wie viele Atome stehen in der Formel "+m[0]+" ("+m[1]+")?", m[2], "Die kleinen Zahlen zählen die Atome davor; ohne Zahl ist es 1 Atom."); };
const gC8Formel = () => { const m=pick(MOL); return MCL("Welche Formel hat "+m[1]+"?", m[0], MOL.map(x => x[0]), m[1]+" = "+m[0]+"."); };
const PH = [["Zitronensaft","sauer"],["Essig","sauer"],["Magensaft","sauer"],["Cola","sauer"],["reines Wasser","neutral"],["Seifenlauge","basisch"],["Abflussreiniger","basisch"],["Natronlösung (Speisesoda)","basisch"],["Kalkwasser","basisch"],["Kochsalzlösung","neutral"]];
const gC8pH = () => { if(Math.random()<.5){ const x=pick(PH); return MCL("Ist "+x[0]+" sauer, neutral oder basisch?", x[1], ["sauer","neutral","basisch"], x[0]+" ist "+x[1]+"."); }
  const v=ri(0,14); const r=v<7?"sauer":v===7?"neutral":"basisch"; return MCL("Eine Lösung hat den pH-Wert "+v+". Wie ist sie?", r, ["sauer","neutral","basisch"], "pH < 7 sauer, 7 neutral, > 7 basisch."); };
const C8_STOFFE = [
 ["Was ist ein Reinstoff?","ein Stoff aus nur einer Stoffart, z. B. destilliertes Wasser",["Meerwasser","Luft","Müsli"]],
 ["Welches Gemisch ist eine Lösung?","Salzwasser",["Sand in Wasser","Müsli","Granit"]],
 ["Mit welchem Verfahren trennt man Sand von Wasser?","Filtrieren",["Destillieren","Magnetscheiden","Schmelzen"]],
 ["Wie gewinnt man Salz aus Salzwasser?","Eindampfen (Verdunsten)",["Filtrieren","Sieben","Magnetscheiden"]],
 ["Was ist Destillation?","Trennung nach unterschiedlichen Siedetemperaturen",["Trennung mit einem Magneten","Trennung durch Sieben","Mischen von Flüssigkeiten"]],
 ["Wie nennt man den Übergang von fest zu flüssig?","Schmelzen",["Verdampfen","Kondensieren","Erstarren"]],
 ["Wie nennt man den Übergang von gasförmig zu flüssig?","Kondensieren",["Schmelzen","Sublimieren","Verdampfen"]],
 ["Bei welcher Temperatur siedet Wasser auf Meereshöhe?","100 °C",["0 °C","50 °C","212 °C"]],
 ["Was gibt die Dichte an?","die Masse pro Volumen (z. B. g/cm³)",["die Temperatur","die Farbe","die Härte"]],
 ["Was ist ein chemisches Element?","ein Stoff, der sich chemisch nicht weiter zerlegen lässt",["ein Gemisch","eine Verbindung aus mehreren Stoffen","ein Bauteil im Computer"]],
 ["Was ist eine chemische Verbindung?","ein Stoff aus mehreren Elementen in festem Verhältnis, z. B. Wasser",["ein Gemisch aus Sand und Salz","ein reines Element","ein Magnet"]],
 ["Was ist eine Emulsion?","ein Gemisch zweier nicht mischbarer Flüssigkeiten, z. B. Milch",["eine Legierung","ein Gas","ein Rauch"]]];
const C8_ATOM = [
 ["Welche Teilchen befinden sich in der Atomhülle?","Elektronen",["Protonen","Neutronen","Moleküle"]],
 ["Welche Ladung hat ein Proton?","positiv",["negativ","neutral","wechselnd"]],
 ["Was gibt die Ordnungszahl im Periodensystem an?","die Zahl der Protonen",["die Zahl der Moleküle","das Gewicht in Gramm","das Entdeckungsjahr"]],
 ["Wer stellte 1869 ein Periodensystem der Elemente auf?","Dmitri Mendelejew (und Lothar Meyer)",["Albert Einstein","Marie Curie","Isaac Newton"]],
 ["Wie heißt die Gruppe ganz rechts im Periodensystem (He, Ne, Ar …)?","Edelgase",["Alkalimetalle","Halogene","Erdalkalimetalle"]],
 ["Welche Elemente stehen in der 1. Hauptgruppe (Li, Na, K)?","Alkalimetalle",["Edelgase","Halogene","Edelmetalle"]],
 ["Warum reagieren Edelgase kaum?","Ihre äußere Elektronenschale ist voll besetzt.",["Sie sind zu schwer.","Sie sind flüssig.","Sie sind radioaktiv."]],
 ["Was ist ein Ion?","ein geladenes Teilchen (Atom mit zu vielen oder zu wenigen Elektronen)",["ein neutrales Atom","ein Molekül aus Wasser","ein Elektron allein"]],
 ["Was ist ein Molekül?","ein Teilchen aus mehreren verbundenen Atomen",["ein einzelnes Elektron","ein Atomkern","ein Ion"]],
 ["Welche Elemente sind Metalle?","Eisen, Kupfer, Gold",["Sauerstoff, Stickstoff, Helium","Schwefel, Chlor, Neon","Kohlenstoff, Wasserstoff, Fluor"]],
 ["Was sind Valenzelektronen?","die Elektronen der äußersten Schale",["Elektronen im Kern","Protonen","Neutronen"]]];
const C8_REAK = [
 ["Woran erkennt man eine chemische Reaktion?","Es entstehen neue Stoffe mit neuen Eigenschaften.",["Ein Stoff wird nur zerkleinert.","Ein Stoff schmilzt.","Ein Stoff wird bemalt."]],
 ["Wie nennt man die Ausgangsstoffe einer Reaktion?","Edukte",["Produkte","Katalysatoren","Indikatoren"]],
 ["Was besagt das Gesetz von der Erhaltung der Masse?","Die Gesamtmasse bleibt bei einer Reaktion gleich.",["Masse verschwindet beim Verbrennen.","Masse verdoppelt sich.","Gase haben keine Masse."]],
 ["Was ist eine exotherme Reaktion?","eine Reaktion, die Energie (z. B. Wärme) abgibt",["eine Reaktion, die Energie aufnimmt","eine Reaktion ohne Energie","eine Reaktion nur im Kühlschrank"]],
 ["Was braucht ein Feuer (Verbrennungsdreieck)?","Brennstoff, Sauerstoff und Zündtemperatur",["Wasser, Sand und Luft","Holz, Papier und Stein","Kohlenstoffdioxid und Eis"]],
 ["Was ist eine Oxidation im einfachen Sinn?","die Reaktion eines Stoffes mit Sauerstoff",["das Schmelzen von Eis","das Lösen von Zucker","das Filtrieren"]],
 ["Was ist Rost?","Eisenoxid, das bei Reaktion von Eisen mit Sauerstoff und Wasser entsteht",["eine Farbe","ein Pilz","eine Legierung"]],
 ["Was macht ein Katalysator?","Er beschleunigt eine Reaktion, ohne selbst verbraucht zu werden.",["Er stoppt jede Reaktion.","Er wird zum Produkt.","Er kühlt die Stoffe."]],
 ["Was entsteht bei der vollständigen Verbrennung von Kohlenstoff?","Kohlenstoffdioxid (CO₂)",["Sauerstoff","Wasserstoff","Stickstoff"]],
 ["Wie löscht man brennendes Fett in der Pfanne?","Deckel drauf (Sauerstoff entziehen) – niemals mit Wasser!",["mit Wasser","mit Mehl darüber pusten","durch Umrühren"]],
 ["Welches giftige Gas entsteht bei unvollständiger Verbrennung?","Kohlenstoffmonoxid (CO)",["Sauerstoff","Helium","Wasserdampf"]]];
const C8_SB = [
 ["Was zeigt der pH-Wert an?","wie sauer oder basisch eine Lösung ist",["die Temperatur","die Dichte","die Farbe"]],
 ["Welcher pH-Wert ist neutral?","7",["0","1","14"]],
 ["Was ist ein Indikator?","ein Stoff, der durch Farbe anzeigt, ob eine Lösung sauer oder basisch ist",["ein Thermometer","ein Katalysator","ein Metall"]],
 ["Welcher Saft aus der Küche eignet sich als Indikator?","Rotkrautsaft",["Apfelsaft","Milch","Olivenöl"]],
 ["Was entsteht bei einer Neutralisation von Säure und Lauge?","Salz und Wasser",["Gold","Sauerstoff","Rost"]],
 ["Welche Säure befindet sich in unserem Magen?","Salzsäure",["Essigsäure","Zitronensäure","Schwefelsäure"]],
 ["Womit kann man Kalk im Wasserkocher entfernen?","mit Essig oder Zitronensäure",["mit Seife","mit Salz","mit Öl"]],
 ["Welche Säure ist im Essig?","Essigsäure",["Salzsäure","Kohlensäure","Ameisensäure"]],
 ["Was ist bei Säuren und Laugen im Labor wichtig?","Schutzbrille und Handschuhe tragen",["mit bloßen Händen arbeiten","daran riechen","kosten"]],
 ["Wie verdünnt man Säure richtig?","Erst das Wasser, dann die Säure (langsam hineingießen).",["Erst die Säure, dann Wasser hineinschütten.","Gar nicht verdünnen.","Mit Öl verdünnen."]],
 ["Was ist saurer Regen?","Regen mit gelösten Schwefel- und Stickoxiden aus Abgasen",["Regen mit Zitronensaft","Regen im Sommer","Schnee"]]];
const C8_ALLTAG = [
 ["Woraus werden die meisten Kunststoffe hergestellt?","aus Erdöl",["aus Sand","aus Eisen","aus Salz"]],
 ["Was bedeutet das Gefahrenpiktogramm mit der Flamme?","entzündbar",["giftig","ätzend","umweltgefährlich"]],
 ["Was bedeutet das Piktogramm mit dem Totenkopf?","akut giftig",["leicht entzündbar","explosiv","reizend"]],
 ["Welche Form haben die Gefahrenpiktogramme (GHS)?","rot umrandete Raute",["grüner Kreis","blaues Quadrat","gelbes Dreieck mit Stern"]],
 ["Was bewirken Tenside in Seife und Waschmittel?","Sie lösen Fett und Schmutz im Wasser.",["Sie färben Wäsche.","Sie machen Wasser hart.","Sie töten alle Viren sicher ab."]],
 ["Welches Gas lässt Kuchen mit Backpulver aufgehen?","Kohlenstoffdioxid",["Sauerstoff","Stickstoff","Helium"]],
 ["Aus welchem Gas besteht Erdgas hauptsächlich?","Methan",["Sauerstoff","Wasserstoff","Chlor"]],
 ["Was ist Mikroplastik?","winzige Kunststoffteilchen unter 5 mm",["ein kleiner Computer","eine Plastiktüte","ein Spielzeug"]],
 ["Was bedeutet Recycling?","Abfälle werden zu neuen Rohstoffen verarbeitet",["Müll verbrennen","Müll vergraben","Müll ins Meer werfen"]],
 ["Was schützt die Ozonschicht?","vor schädlicher UV-Strahlung der Sonne",["vor Regen","vor Lärm","vor Kälte"]],
 ["Was ist eine Legierung?","eine Mischung aus Metallen, z. B. Bronze oder Messing",["ein Kunststoff","ein Gas","eine Säure"]],
 ["Welche Gefahr besteht beim Mischen von Reinigungsmitteln (z. B. Chlorreiniger mit Säure)?","Es kann giftiges Gas entstehen.",["Es wird sauberer.","Es entsteht Wasser.","Keine Gefahr."]]];

/* ================= DIGITALE GRUNDBILDUNG ================= */
const gD8Bin = () => { const n=ri(2,31); return Math.random()<.5 ? NUM("Schreibe die Dezimalzahl "+n+" als Binärzahl.", n.toString(2), "Zerlegen in Zweierpotenzen 16, 8, 4, 2, 1.") : NUM("Welche Dezimalzahl ist die Binärzahl "+n.toString(2)+"?", n, "Stellenwerte von rechts: 1, 2, 4, 8, 16."); };
const DG8_KI = [
 ["Was ist maschinelles Lernen?","Computer lernen Muster aus vielen Beispieldaten",["Computer werden von Hand bemalt","Computer lernen Vokabeln auswendig","Roboter gehen in die Schule"]],
 ["Was sind Trainingsdaten?","Beispiele, mit denen eine KI lernt",["die Akkuladung","Turnschuhe","Passwörter"]],
 ["Warum kann eine KI unfair entscheiden (Bias)?","weil ihre Trainingsdaten Vorurteile oder Lücken enthalten",["weil sie Gefühle hat","weil sie müde ist","weil der Bildschirm zu klein ist"]],
 ["Was bedeutet es, wenn ein Chatbot „halluziniert“?","Er erfindet überzeugend klingende, aber falsche Informationen.",["Er träumt nachts.","Er wird langsamer.","Er schaltet sich ab."]],
 ["Was ist ein Prompt?","die Eingabe bzw. Anweisung an eine KI",["ein Virus","ein Kabel","ein Bildschirm"]],
 ["Was solltest du mit KI-Antworten für die Schule tun?","mit verlässlichen Quellen überprüfen",["ungeprüft abschreiben","sofort löschen","nur auswendig lernen"]],
 ["Was sind Deepfakes?","mit KI gefälschte, echt wirkende Videos, Bilder oder Stimmen",["sehr tiefe Seen","Computerspiele","Backups"]],
 ["Welche Daten solltest du nicht in einen KI-Chat eingeben?","persönliche Daten wie Adresse, Passwörter oder Fotos von anderen",["Mathe-Aufgaben","Fragen zur Geschichte","Vokabeln"]],
 ["Wo wird KI im Alltag eingesetzt?","Sprachassistenten, Übersetzung, Empfehlungen bei Streaming",["nur in Science-Fiction-Filmen","nur auf dem Mond","gar nicht"]],
 ["Was regelt der AI Act der EU?","Regeln für den sicheren Einsatz von KI je nach Risiko",["Preise für Handys","Fußballregeln","Schulnoten"]],
 ["Was ist ein Algorithmus?","eine eindeutige Schritt-für-Schritt-Anleitung zur Lösung eines Problems",["ein Musikinstrument","eine Programmiersprache","ein Computervirus"]]];
const DG8_NETZ = [
 ["Was ist eine IP-Adresse?","die Adresse eines Geräts im Netzwerk",["eine E-Mail-Adresse","ein Passwort","eine Postleitzahl"]],
 ["Was macht ein Router?","Er verbindet Netzwerke und leitet Datenpakete weiter.",["Er druckt Dokumente.","Er kühlt den Computer.","Er speichert Fotos."]],
 ["Wofür steht das „S“ in HTTPS?","Secure – die Verbindung ist verschlüsselt",["Super","Schnell","Server"]],
 ["Was ist Phishing?","Betrugsversuch, um Passwörter oder Daten zu stehlen",["eine Angelmethode","ein Spiel","ein Virenscanner"]],
 ["Was ist Zwei-Faktor-Authentifizierung?","Anmeldung mit Passwort plus einem zweiten Nachweis (z. B. Code am Handy)",["zwei Passwörter auf einem Zettel","zwei Computer gleichzeitig","zwei Browser"]],
 ["Was ist ein sicheres Passwort?","lang, mit Buchstaben, Zahlen und Sonderzeichen, für jeden Dienst anders",["der eigene Vorname","123456","das Geburtsdatum"]],
 ["Was ist die Cloud?","Speicher und Dienste auf Servern im Internet",["eine Wolke am Himmel","ein USB-Stick","der Arbeitsspeicher"]],
 ["Was macht das DNS (Domain Name System)?","Es übersetzt Domainnamen in IP-Adressen.",["Es druckt Webseiten.","Es löscht Viren.","Es lädt den Akku."]],
 ["Was ist ein Server?","ein Computer, der Dienste oder Daten für andere bereitstellt",["eine Tastatur","ein Kellner","eine App"]],
 ["Was ist Malware?","Schadsoftware wie Viren oder Trojaner",["ein Malprogramm","ein Drucker","eine Firewall"]],
 ["Wie viele Bit hat ein Byte?","8",["2","10","1 024"]]];
const DG8_PROG = [
 ["Was ist eine Variable?","ein benannter Speicherplatz für einen Wert",["ein Tippfehler","ein Bildschirm","ein Kabel"]],
 ["Wozu dient eine Schleife?","um Anweisungen mehrfach zu wiederholen",["um ein Programm zu beenden","um Fehler zu erzeugen","um Bilder zu malen"]],
 ["Wozu dient eine Bedingung (if/else)?","um je nach Situation verschiedene Anweisungen auszuführen",["um zu wiederholen","um zu speichern","um zu drucken"]],
 ["Was ist eine Funktion beim Programmieren?","ein benannter Programmteil, den man mehrfach aufrufen kann",["eine Mathe-Note","ein Tastenkürzel","eine Webseite"]],
 ["Was ist ein Bug?","ein Fehler im Programm",["ein Insekt im Computer","eine neue Funktion","ein Virus aus dem Internet"]],
 ["Was bedeutet Debugging?","Fehler im Programm suchen und beheben",["Insekten vertreiben","Programm löschen","Daten verkaufen"]],
 ["Welcher Datentyp speichert Text?","String (Zeichenkette)",["Integer","Boolean","Float"]],
 ["Welche Werte kann ein Boolean annehmen?","wahr oder falsch (true/false)",["nur Zahlen","nur Texte","1 bis 10"]],
 ["Was gibt print(3 + 4 * 2) in Python aus?","11",["14","10","3 + 4 * 2"]],
 ["Was ist eine Liste (Array)?","eine geordnete Sammlung mehrerer Werte",["ein einzelner Buchstabe","ein Fehler","ein Bildschirmschoner"]],
 ["Was ist Open Source?","Software, deren Quellcode offen eingesehen und verändert werden darf",["teure Software","geheime Software","nur Spiele"]]];

/* ================= KREATIV ================= */
const K8_MUSIK = [
 ["Wann entstand der Rock 'n' Roll?","in den 1950er-Jahren in den USA",["im Barock","um 1900 in Wien","in den 2000er-Jahren"]],
 ["Welcher österreichische Musiker kam mit „Rock Me Amadeus“ 1986 auf Platz 1 in den USA?","Falco",["Udo Jürgens","Rainhard Fendrich","Wolfgang Ambros"]],
 ["Mit welchem Lied gewann Udo Jürgens 1966 den Song Contest?","Merci, Chérie",["Rise Like a Phoenix","Wasted Love","Griechischer Wein"]],
 ["Wer gewann 2014 für Österreich den Eurovision Song Contest?","Conchita Wurst",["Falco","Udo Jürgens","Christina Stürmer"]],
 ["Wer entwickelte in Wien die Zwölftonmusik?","Arnold Schönberg",["Johann Strauss","Joseph Haydn","Franz Schubert"]],
 ["Was ist Austropop?","Popmusik aus Österreich, oft mit Dialekt, ab den 1970er-Jahren",["Volksmusik aus Bayern","Oper aus Italien","Jazz aus New Orleans"]],
 ["Aus welcher Musikrichtung entstand der Jazz?","aus Blues und Ragtime afroamerikanischer Musiker",["aus der Wiener Klassik","aus dem Techno","aus der Gregorianik"]],
 ["Was ist ein Musical?","ein Bühnenwerk mit Gesang, Tanz und gesprochener Handlung",["ein Orgelkonzert","eine Symphonie ohne Gesang","ein Volkslied"]],
 ["Was ist ein Dreiklang?","drei Töne im Terzabstand gleichzeitig, z. B. C–E–G",["drei Lieder hintereinander","drei Instrumente","drei Takte Pause"]],
 ["Wie viele Viertelnoten passen in einen 4/4-Takt?","4",["2","3","8"]],
 ["Was ist Hip-Hop ursprünglich?","eine Jugendkultur aus New York mit Rap, DJing, Breakdance und Graffiti",["eine Wiener Walzerform","eine Oper","eine Kirchenmusik"]],
 ["Was regelt das Urheberrecht bei Musik?","Wer ein Lied nutzen oder veröffentlichen darf",["die Lautstärke","die Länge eines Songs","die Notenschrift"]]];
const K8_KUNST = [
 ["Welcher Künstler gestaltete das Hundertwasserhaus in Wien?","Friedensreich Hundertwasser",["Gustav Klimt","Otto Wagner","Egon Schiele"]],
 ["Was ist typisch für den Expressionismus?","starke Farben und verzerrte Formen, die Gefühle ausdrücken",["genaue Fotografie-Ähnlichkeit","nur schwarz-weiß","nur Landschaften"]],
 ["Welcher Maler malte schmelzende Uhren (Surrealismus)?","Salvador Dalí",["Andy Warhol","Claude Monet","Pablo Picasso"]],
 ["Wer malte Suppendosen und Marilyn-Monroe-Bilder (Pop-Art)?","Andy Warhol",["Salvador Dalí","Gustav Klimt","Leonardo da Vinci"]],
 ["Wer gilt als Mitbegründer des Kubismus?","Pablo Picasso",["Vincent van Gogh","Friedensreich Hundertwasser","Rembrandt"]],
 ["Was war das Bauhaus?","eine Kunst- und Designschule: „Form folgt Funktion“",["ein Baumarkt","ein Barockschloss","eine Kirche"]],
 ["Welcher Wiener Architekt baute viele Stadtbahn-Stationen?","Otto Wagner",["Adolf Loos","Hundertwasser","Fischer von Erlach"]],
 ["Was ist Street Art?","Kunst im öffentlichen Raum, z. B. Graffiti und Wandbilder",["Kunst nur in Museen","Straßenbau","Verkehrsschilder"]],
 ["Was bedeutet „Kontrast“ in der Gestaltung?","ein starker Unterschied, z. B. hell–dunkel oder Komplementärfarben",["gleiche Farben","eine Unschärfe","ein Rahmen"]],
 ["Was ist die Drittel-Regel in der Fotografie?","Wichtiges an den Linien eines 3×3-Rasters platzieren",["das Bild in drei Teile schneiden","nur drei Fotos machen","drei Farben verwenden"]],
 ["Was ist ein Storyboard?","eine Bildfolge zur Planung eines Films",["ein Holzbrett","ein Buchumschlag","ein Plakat"]],
 ["Was zeigte die Wiener Werkstätte?","Kunsthandwerk und Design um 1900 (Möbel, Schmuck, Geschirr)",["Autos","Computer","Kleidung aus Plastik"]]];
const K8_SPORT = [
 ["In welchem Verhältnis drückt und beatmet man bei der Wiederbelebung (Erwachsene)?","30 Herzdruckmassagen : 2 Beatmungen",["5 : 1","15 : 15","100 : 1"]],
 ["Wie schnell drückt man bei der Herzdruckmassage?","100–120-mal pro Minute",["20-mal pro Minute","200-mal pro Minute","1-mal pro Sekunde und Pause"]],
 ["Was ist ein Defibrillator (AED)?","ein Gerät, das per Stromstoß Herzkammerflimmern beenden kann",["ein Fieberthermometer","ein Blutdruckmessgerät","ein Pulsmesser"]],
 ["Wie lagert man eine bewusstlose Person, die normal atmet?","in der stabilen Seitenlage",["auf dem Bauch mit Kissen","sitzend","mit den Beinen hoch und Kopf tief"]],
 ["Welche Notrufnummer hat die Rettung in Österreich?","144",["122","133","112 nur für Feuer"]],
 ["Was ist Doping?","verbotene Mittel oder Methoden zur Leistungssteigerung",["gesundes Training","eine Dehnübung","Fairplay"]],
 ["Was bedeutet Fairplay?","Regeln einhalten und Gegner respektieren",["um jeden Preis gewinnen","foulen, wenn es keiner sieht","nicht mitspielen"]],
 ["Was ist das Prinzip der Superkompensation?","Nach Belastung und Erholung steigt die Leistungsfähigkeit über das Ausgangsniveau.",["Je mehr ohne Pause, desto besser.","Erholung ist unwichtig.","Training macht schwächer."]],
 ["Warum wärmt man sich vor dem Sport auf?","um Verletzungen zu vermeiden und die Leistung zu steigern",["um müde zu werden","um Zeit zu verlieren","weil es Pflicht ist, ohne Nutzen"]],
 ["Was gehört zu einer ausgewogenen Sporternährung?","genug trinken, Kohlenhydrate, Eiweiß, Obst und Gemüse",["nur Energydrinks","nur Süßigkeiten","nichts essen"]],
 ["Was bedeutet PECH bei Sportverletzungen?","Pause, Eis, Compression, Hochlagern",["Pflaster, Essen, Creme, Hüpfen","Pulver, Eis, Cola, Hitze","Puls, Energie, Cardio, Hantel"]]];
const K8_BERUF = [
 ["Wie lange dauert eine Lehre in Österreich meist?","2 bis 4 Jahre (meist 3)",["6 Monate","8 Jahre","1 Woche"]],
 ["Was ist die duale Ausbildung?","Lehre im Betrieb plus Berufsschule",["zwei Studien gleichzeitig","zwei Lehrberufe","Schule am Vormittag und Nachmittag"]],
 ["Womit schließt eine Lehre ab?","mit der Lehrabschlussprüfung",["mit der Matura","mit dem Doktorat","mit einem Diplom der Volksschule"]],
 ["Was ist „Lehre mit Matura“?","Lehre und gleichzeitig kostenlose Vorbereitung auf die Berufsreifeprüfung",["eine Matura ohne Lehre","ein Studium","eine Ferialpraxis"]],
 ["Wie lange dauert eine BHS (z. B. HTL, HAK, HLW)?","5 Jahre, mit Matura und Berufsausbildung",["2 Jahre","3 Jahre ohne Matura","8 Jahre"]],
 ["Was ist eine BMS (z. B. Handelsschule, Fachschule)?","eine berufsbildende mittlere Schule (meist 3 Jahre, ohne Matura)",["eine Universität","eine Volksschule","eine Hochschule"]],
 ["Wie viele Jahre dauert die Schulpflicht in Österreich?","9 Jahre",["8 Jahre","10 Jahre","12 Jahre"]],
 ["Was ist die Polytechnische Schule?","ein einjähriger Schultyp (9. Schulstufe) zur Berufsvorbereitung",["eine Universität für Technik","eine Volksschule","eine Musikschule"]],
 ["Was gehört in einen Lebenslauf?","persönliche Daten, Schulbildung, Praktika, Kenntnisse, Interessen",["Lieblingsserien und Passwörter","die Noten der Eltern","Urlaubsfotos"]],
 ["Was ist bei einem Vorstellungsgespräch wichtig?","pünktlich, gut vorbereitet und höflich sein",["zu spät kommen","Handy in der Hand","nichts über die Firma wissen"]],
 ["Welches Gesetz schützt jugendliche Arbeitnehmerinnen und Arbeitnehmer besonders?","das Kinder- und Jugendlichen-Beschäftigungsgesetz (KJBG)",["die Straßenverkehrsordnung","das Schulpflichtgesetz für Erwachsene","das Tierschutzgesetz"]],
 ["Wie viele Lehrberufe gibt es in Österreich ungefähr?","rund 200",["rund 10","rund 2 000","rund 50 000"]]];

const DATA = [
{id:"mathe", name:"Mathematik", short:["Mathematik"], hours:"4 Wochenstunden", level:true, note:NOTE, books:[],
 tb:[
  {id:"gleichungen", title:"Gleichungen und Formeln", items:["Gleichungen mit Klammern und Brüchen","Textgleichungen aufstellen","Formeln umformen","Probe machen"],
   tip:"Formeln aus Physik (v = {s/t}, U = R · I) nach jeder Größe umformen üben.", pool:[g8GlgKl, g8Bruch, g8Alter, g8Formel]},
  {id:"funktionen", title:"Lineare Funktionen", items:["Funktionsgleichung y = kx + d","Steigung k und Abschnitt d","Graphen zeichnen und ablesen","Nullstelle berechnen"],
   tip:"Den Handytarif (Grundgebühr + Preis pro GB) als Funktion aufschreiben und zeichnen.", pool:[g8FWert, g8Steig, g8Null, g8Lage]},
  {id:"potenzen", title:"Potenzen und Wurzeln", items:["Potenzen mit natürlichen und negativen Hochzahlen","Rechenregeln für Potenzen","Gleitkommadarstellung (wissenschaftliche Schreibweise)","Quadratwurzeln"],
   tip:"Sehr große und kleine Zahlen aus Nachrichten (Entfernungen, Viren) in Gleitkommadarstellung schreiben.", pool:[g8Pot, g8Wurzel, g8Regel, g8Wiss]},
  {id:"binom", title:"Terme und binomische Formeln", items:["Produkte von Summen ausmultiplizieren","Die drei binomischen Formeln","Kopfrechnen mit binomischen Formeln","Faktorisieren (Herausheben, binomische Formeln)"],
   tip:"Die binomische Formel mit Quadraten auf Karopapier zeichnen: (a + b)².", pool:[g8Binom, g8Kopf, g8Fakt, g8Ausm]},
  {id:"kreis", title:"Kreis", items:["Umfang u = 2 · r · π = d · π","Flächeninhalt A = r² · π","Kreisring und Kreisteile","Sachaufgaben"],
   tip:"Den Umfang einer Dose mit einer Schnur messen und durch den Durchmesser dividieren – das ergibt etwa π.", pool:[g8KU, g8KA, g8KD, g8Ring]},
  {id:"koerper", title:"Körper", items:["Zylinder: V = r² · π · h","Kegel und Pyramide: V = {G · h/3}","Kugel: V = 4/3 · r³ · π","Oberfläche, Liter und cm³"],
   tip:"Gläser, Dosen und Eistüten im Haushalt vermessen und das Volumen berechnen.", pool:[g8Zyl, g8Kegel, g8Pyr, g8Kugel, g8Liter]},
  {id:"statistik", title:"Wahrscheinlichkeit und Statistik", items:["Wahrscheinlichkeit als Anteil","Zufallsexperimente (Würfel, Münze, Urne)","Prozent: Wachstum und Abnahme","Zinseszins"],
   tip:"100-mal würfeln, die Sechser zählen und mit 1/6 vergleichen.", pool:[g8Wuerfel, g8Urne, g8ZZ, g8Faktor, g8Mittel]}
 ]},
{id:"deutsch", name:"Deutsch", short:["Deutsch"], hours:"4 Wochenstunden", level:true, note:NOTE, books:[],
 tb:[
  {id:"lesen", title:"Lesen und Verstehen", items:["Sachtexte und Diagramme auswerten","Literarische Texte deuten","Meinung und Information unterscheiden","Ein Jugendbuch präsentieren"],
   tip:"Einen Kommentar und einen Bericht zum gleichen Thema aus der Zeitung vergleichen.",
   sets:[
    {txt:"Lehre in Österreich – In Österreich gibt es rund 200 Lehrberufe, vom Mechatroniker über die Bürokauffrau bis zum Konditor. Rund 100 000 Jugendliche machen gerade eine Lehre. Die Ausbildung ist „dual“: Etwa vier Fünftel der Zeit lernen die Lehrlinge im Betrieb, den Rest in der Berufsschule. Sie bekommen dafür eine Lehrlingsentschädigung. Eine Lehre dauert je nach Beruf zwei bis vier Jahre und endet mit der Lehrabschlussprüfung. Wer will, kann parallel kostenlos die „Lehre mit Matura“ machen und später sogar studieren. Trotzdem suchen viele Betriebe Lehrlinge, während sich besonders viele Jugendliche für dieselben wenigen Berufe bewerben. Expertinnen raten daher, sich früh zu informieren und mehrere Berufe beim Schnuppern auszuprobieren.",
     qs:[MC("Was bedeutet „dual“ bei der Lehre?","Ausbildung im Betrieb und in der Berufsschule",["zwei Lehrberufe gleichzeitig","zwei Jahre Dauer","Ausbildung im In- und Ausland"],"Betrieb + Berufsschule."),
      MC("Wo verbringen Lehrlinge den größten Teil der Zeit?","im Betrieb",["in der Berufsschule","an der Universität","zu Hause"],"Etwa vier Fünftel im Betrieb."),
      MC("Womit endet die Lehre?","mit der Lehrabschlussprüfung",["mit der Matura","mit einem Zeugnis der Volksschule","ohne Prüfung"],"Lehrabschlussprüfung."),
      MC("Welches Problem nennt der Text?","Viele bewerben sich für dieselben wenigen Berufe.",["Es gibt zu wenige Berufsschulen.","Lehrlinge verdienen nichts.","Eine Lehre dauert zehn Jahre."],"Betriebe suchen, Jugendliche wollen dieselben Berufe."),
      MC("Was raten Expertinnen?","sich früh informieren und beim Schnuppern mehrere Berufe ausprobieren",["sofort irgendeinen Beruf nehmen","keine Lehre machen","nur auf die Eltern hören"],"Letzter Satz.")]},
    {txt:"Gibs auf! (nach Franz Kafka, nacherzählt) – Es ist sehr früh am Morgen, die Straßen sind leer. Ein Mann ist auf dem Weg zum Bahnhof. Als er eine Turmuhr mit seiner Uhr vergleicht, merkt er, dass es schon viel später ist, als er geglaubt hat. Er muss sich sehr beeilen, der Schrecken über die Entdeckung macht ihn unsicher, und er kennt sich in der Stadt noch nicht gut aus. Zum Glück ist ein Schutzmann in der Nähe. Er läuft zu ihm und fragt atemlos nach dem Weg. Der Schutzmann lächelt und sagt: „Von mir willst du den Weg erfahren?“ – „Ja“, sagt der Mann, „da ich ihn selbst nicht finden kann.“ – „Gibs auf, gibs auf“, sagt der Schutzmann und wendet sich ab, so wie Leute, die mit ihrem Lachen allein sein wollen.",
     qs:[MC("Welche Textsorte liegt vor?","eine Parabel bzw. parabelartige Kurzprosa",["ein Zeitungsbericht","ein Sachtext","ein Brief"],"Kafkas Text muss man übertragen deuten."),
      MC("Warum ist der Mann beunruhigt?","Es ist später als gedacht und er kennt den Weg nicht gut.",["Er hat seinen Koffer verloren.","Es regnet stark.","Der Bahnhof ist geschlossen."],"Uhrenvergleich und fremde Stadt."),
      MC("Wie reagiert der Schutzmann?","Er rät ihm aufzugeben und wendet sich ab.",["Er zeigt ihm den Weg.","Er bringt ihn zum Bahnhof.","Er ruft ein Taxi."],"„Gibs auf“."),
      MC("Was ist überraschend an der Reaktion?","Gerade der Helfer, der Orientierung geben sollte, verweigert die Hilfe.",["Der Schutzmann ist sehr freundlich.","Der Mann findet den Weg sofort.","Der Mann lacht."],"Erwartung wird enttäuscht."),
      MC("Welche Deutung passt?","Der Mensch fühlt sich verloren, und selbst Autoritäten helfen ihm nicht.",["Man soll immer pünktlich sein.","Polizisten sind lustig.","Bahnhöfe sind gefährlich."],"Typisches Kafka-Motiv: Orientierungslosigkeit.")]}
   ]},
  T("schreiben", "Texte verfassen", ["Erörterung (linear und dialektisch)","Kommentar und Meinungsrede","Bewerbungsschreiben und Lebenslauf","Textinterpretation","Zitieren und Quellen angeben"], "Eine Erörterung zu „Sollen Handys in der Schule verboten werden?“ schreiben.", D8_SCHREIBEN),
  T("rechtschreibung", "Rechtschreibung und Zeichensetzung", ["das oder dass","seit/seid, wider/wieder","Komma bei Infinitivgruppen und Gliedsätzen","Fremdwörter","Groß- und Kleinschreibung"], "Eigene Fehler in einer Fehlerkartei sammeln und wiederholen.", D8_RS),
  T("grammatik", "Sprachbetrachtung", ["Konjunktiv I und II, indirekte Rede","Vorgangs- und Zustandspassiv","Gliedsatzarten (kausal, final, konditional, konzessiv)","Satzglieder","Österreichisches Deutsch, Anglizismen, Nominalstil"], "Eine Nachricht aus der Zeitung in indirekte Rede umformen.", D8_GRAM),
  T("literatur", "Literatur", ["Parabel, Novelle, Kurzgeschichte","Drama und Lyrik","Stilmittel","Literatur zur NS-Zeit (z. B. Anne Frank)"], "Ein Gedicht mit Reimschema und Stilmitteln beschriften.", D8_LIT)
 ]},
{id:"englisch", name:"Englisch", short:["Englisch"], hours:"3–4 Wochenstunden", level:true, note:NOTE, books:[],
 tb:[
  T("grammatik-e", "Grammar", ["Passive (present, past)","If-clauses type 2","Reported speech","Relative clauses (who, which, whose, where)","Present perfect progressive, past perfect, question tags"], "Zu jeder Grammatik eine Regel und drei eigene Beispielsätze notieren.", E8_G, [gE8Pass]),
  {id:"wortschatz", title:"Vocabulary", items:["Work and jobs","Society and politics","Environment and science","Irregular verbs"], tip:"Täglich 10 Vokabeln wiederholen – ältere öfter als neue.", pool:[gE8De, gE8En, gE8Irr, gE8Pass]},
  {id:"kommunikation", title:"Speaking and Writing", items:["Eine formelle E-Mail oder Bewerbung schreiben","Argumentieren und diskutieren","Über Zukunftspläne sprechen","Einen Artikel oder eine Rezension schreiben"], tip:"Einen englischsprachigen Podcast oder Nachrichten für Jugendliche hören.", pool:L2Q(E8_K), qn:10}
 ]},
{id:"geschichte", name:"Geschichte und Politische Bildung", short:["Geschichte"], hours:"2 Wochenstunden", note:NOTE, books:[],
 tb:[
  T("weltkrieg1", "Erster Weltkrieg und Erste Republik", ["Ursachen und Verlauf des Ersten Weltkriegs","Ende der Monarchie, Gründung der Republik","Rotes Wien und Weltwirtschaftskrise","Bürgerkrieg 1934 und Ständestaat"], "Einen Wiener Gemeindebau aus den 1920er-Jahren besuchen.", G8_WK1),
  T("ns", "Nationalsozialismus und Zweiter Weltkrieg", ["NS-Diktatur und „Anschluss“ 1938","Verfolgung und Holocaust","Zweiter Weltkrieg","Widerstand"], "Die KZ-Gedenkstätte Mauthausen oder das Haus der Geschichte Österreich besuchen.", G8_NS),
  T("republik", "Zweite Republik und Kalter Krieg", ["1945: Befreiung und Besatzung","Staatsvertrag und Neutralität 1955","Kalter Krieg und Eiserner Vorhang","1989 und EU-Beitritt 1995"], "Ältere Verwandte über 1955 oder 1989 befragen (Zeitzeugengespräch).", G8_REP),
  T("polbild", "Politische Bildung", ["Verfassung und Gewaltenteilung","Wahlen und Mitbestimmung","Menschenrechte und Demokratie","Erinnerungskultur"], "Eine Sitzung des Nationalrats im Fernsehen oder Livestream ansehen.", G8_POL)
 ]},
{id:"geografie", name:"Geografie und wirtschaftliche Bildung", short:["Geografie"], hours:"2 Wochenstunden", note:NOTE, books:[],
 tb:[
  T("global", "Globalisierung und Entwicklung", ["Weltwirtschaft und Handel","Arm und Reich (BIP, HDI)","Bevölkerung und Megastädte","Fairer Handel und Nachhaltigkeitsziele"], "Bei fünf Kleidungsstücken nachsehen, wo sie hergestellt wurden.", GE8_GLOB),
  T("europa", "Europa und die EU", ["Aufbau und Institutionen der EU","Binnenmarkt und Euro","Schengen","Österreichs Nachbarländer"], "Eine Europakarte mit allen EU-Ländern und Hauptstädten ausfüllen.", GE8_EU),
  T("klima", "Klimawandel und Energie", ["Treibhauseffekt","Folgen für Österreich und die Welt","Klimaschutz und Pariser Abkommen","Der eigene CO₂-Fußabdruck"], "Den eigenen CO₂-Fußabdruck online berechnen und drei Verbesserungen planen.", GE8_KLIMA)
 ]},
{id:"biologie", name:"Biologie und Umweltbildung", short:["Biologie"], hours:"2 Wochenstunden", note:NOTE, books:[],
 tb:[
  T("genetik", "Genetik", ["Zelle, Zellkern, DNA, Chromosomen","Mendel und die Vererbungsregeln","Mutationen","Gentechnik"], "Den eigenen Stammbaum mit einem Merkmal (z. B. Ohrläppchen) zeichnen.", B8_GEN),
  T("evolution", "Evolution", ["Darwin und die natürliche Auslese","Fossilien und Übergangsformen","Stammesgeschichte des Menschen"], "Im Naturhistorischen Museum Wien die Saurier und die Venus von Willendorf ansehen.", B8_EVO),
  T("oekologie", "Ökologie", ["Ökosysteme und Nahrungsnetze","Photosynthese und Stoffkreisläufe","Biodiversität und Naturschutz"], "Ein Ökosystem (Wiese, Teich) beobachten und eine Nahrungskette aufschreiben.", B8_OEKO)
 ]},
{id:"physik", name:"Physik", short:["Physik"], hours:"2 Wochenstunden", note:NOTE, books:[],
 tb:[
  T("elektrizitaet", "Elektrizität", ["Spannung, Stromstärke, Widerstand","Ohmsches Gesetz","Reihen- und Parallelschaltung","Elektrische Leistung und Energie, Sicherheit"], "Am Stromzähler zu Hause den Verbrauch eines Tages ablesen.", P8_ELEK, [g8Ohm, g8PUI, g8Reihe, g8kWh]),
  T("magnetismus", "Magnetismus und Induktion", ["Magnete und Magnetfeld","Elektromagnet und Elektromotor","Induktion, Generator, Transformator"], "Einen Nagel mit Draht und Batterie zum Elektromagneten machen.", P8_MAG),
  T("atom", "Atome und Radioaktivität", ["Atombau","Radioaktive Strahlung und Halbwertszeit","Kernspaltung und Kernfusion","Strahlenschutz und Nutzung"], "Eine Halbwertszeit mit 100 Münzen simulieren: Bei jedem Wurf die „Zahl“-Münzen entfernen.", P8_ATOM, [g8Halb])
 ]},
{id:"chemie", name:"Chemie", short:["Chemie"], hours:"2 Wochenstunden", note:NOTE, books:[],
 tb:[
  T("stoffe", "Stoffe und Trennverfahren", ["Reinstoffe und Gemische","Trennverfahren","Aggregatzustände","Element und Verbindung"], "Salzwasser eindampfen und das Salz zurückgewinnen.", C8_STOFFE),
  T("pse", "Atombau und Periodensystem", ["Protonen, Neutronen, Elektronen","Ordnungszahl und Periodensystem","Hauptgruppen: Alkalimetalle, Halogene, Edelgase","Elementsymbole"], "Die 20 wichtigsten Elementsymbole mit Karteikarten lernen.", C8_ATOM, [gC8Sym, gC8Name, gC8Elek]),
  T("reaktionen", "Chemische Reaktionen", ["Edukte und Produkte","Erhaltung der Masse","Verbrennung und Oxidation","Formeln lesen"], "Eine Kerze unter einem Glas abdecken und beobachten, warum sie erlischt.", C8_REAK, [gC8Atome, gC8Formel]),
  T("saeuren", "Säuren und Basen", ["pH-Wert und Indikatoren","Säuren und Laugen im Alltag","Neutralisation","Sicherheit im Umgang"], "Mit Rotkrautsaft Essig, Seife und Wasser testen.", C8_SB, [gC8pH]),
  T("alltag", "Chemie im Alltag", ["Kunststoffe und Recycling","Wasch- und Reinigungsmittel","Gefahrensymbole","Luft, Wasser und Umwelt"], "Die Gefahrensymbole auf Putzmitteln zu Hause suchen.", C8_ALLTAG)
 ]},
{id:"digital", name:"Digitale Grundbildung", short:["Digitale","Grundbildung"], hours:"1 Wochenstunde", note:NOTE, books:[],
 tb:[
  T("ki", "Künstliche Intelligenz", ["Wie KI lernt","Chancen und Risiken","Fakes erkennen","KI verantwortungsvoll nutzen"], "Eine KI-Antwort mit zwei seriösen Quellen überprüfen.", DG8_KI),
  T("netze", "Netzwerke und Sicherheit", ["Internet, IP-Adresse, Router","Verschlüsselung","Passwörter und Phishing","Cloud und Server"], "Für alle eigenen Konten einen Passwort-Check machen.", DG8_NETZ, [gD8Bin]),
  T("programmieren", "Programmieren", ["Variablen, Datentypen, Listen","Schleifen, Bedingungen, Funktionen","Fehler finden","Ein eigenes Projekt (z. B. in Python)"], "Ein kleines Quiz-Programm in Python schreiben.", DG8_PROG, [gD8Bin])
 ]},
{id:"kreativ", name:"Kreativ und Praxis", short:["Kreativ &","Praxis"], note:NOTE, books:[],
 tb:[
  T("musik", "Musik", ["Musik des 20. Jahrhunderts","Jazz, Rock, Pop, Hip-Hop","Austropop","Akkorde und Rhythmus"], "Eine eigene Playlist „100 Jahre Musik“ mit einem Song pro Jahrzehnt erstellen.", K8_MUSIK),
  T("kunst", "Kunst und Gestaltung", ["Expressionismus, Surrealismus, Pop-Art","Architektur und Design (Bauhaus, Otto Wagner, Hundertwasser)","Fotografie und Film","Street Art"], "Einen Kurzfilm mit dem Handy planen (Storyboard) und drehen.", K8_KUNST),
  T("sport", "Bewegung und Sport", ["Erste Hilfe und Wiederbelebung","Trainingsprinzipien","Fairplay und Doping","Ernährung und Sport"], "Einen Erste-Hilfe-Kurs (z. B. beim Roten Kreuz) machen.", K8_SPORT),
  T("beruf", "Berufsorientierung", ["Bildungswege nach der 8. Schulstufe","Lehre, BMS, BHS, AHS-Oberstufe","Bewerbung und Vorstellungsgespräch","Rechte von Lehrlingen"], "Zwei Schnuppertage in unterschiedlichen Berufen machen.", K8_BERUF)
 ]},
MS_ORGA("4. Klasse", "Schulbücher der 4. Klasse besorgen (Schulbuchliste der Prüfungsschule)")
];
