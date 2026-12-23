/* 5. Schulstufe (1. Klasse AHS / Mittelschule) – Hilfsfunktionen, Fragen-Generatoren und Fächer.
   Lehrplan 2023: AHS-Unterstufe und Mittelschule haben denselben Lehrplan. */
const ri = (a,b) => Math.floor(Math.random()*(b-a+1))+a;
const pick = a => a[ri(0,a.length-1)];
function shuf(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=ri(0,i); const t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
const MC = (q,right,wrong,e) => ({q:q,o:[right].concat(wrong),e:e||""});
const NUM = (q,ans,e,u) => ({q:q,n:String(ans),e:e||"",u:u||""});
const DEC = (q,ans,e,u) => ({q:q,n:String(ans),dec:true,e:e||"",u:u||""});
const uniq = a => a.filter((x,i) => a.indexOf(x)===i);
const MCL = (q,right,all,e) => MC(q,right,shuf(uniq(all).filter(x => x!==right)).slice(0,3),e);
const dz = (x,p) => (Math.round(x*Math.pow(10,p))/Math.pow(10,p)).toFixed(p).replace(".",",");
const dzk = x => String(Math.round(x*1000)/1000).replace(".",",");   /* Dezimalzahl ohne überflüssige Nullen */
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const gcd = (a,b) => b ? gcd(b,a%b) : a;
/* Liste [Frage, richtig, [falsch], Erklärung?] → Generator; vier = Liste in 4 Generatoren teilen */
const gL = L => () => { const x=pick(L); return MC(x[0], x[1], x[2], x[3]||x[1]+"."); };
const vier = L => { const n=Math.ceil(L.length/4); return [0,1,2,3].map(i => gL(L.slice(i*n, i*n+n).length ? L.slice(i*n, i*n+n) : L)); };

const NOTE = "Die Quizfragen orientieren sich am üblichen Stoff der 5. Schulstufe (1. Klasse AHS bzw. Mittelschule), nicht an einzelnen Buchseiten. Bei jedem Versuch kommen andere Fragen. Verbindlich sind der Lehrplan und die Vorgaben der Prüfungsschule. Praktisches (Vorlesen, Singen, Zeichnen, Experimente) lässt sich nicht per Quiz prüfen, dafür gibt es die Tipps.";

/* ================= MATHEMATIK ================= */
/* Natürliche Zahlen */
const g5Stelle = () => { const n=ri(1000000,99999999), s=String(n), names=["Einer","Zehner","Hunderter","Tausender","Zehntausender","Hunderttausender","Millionen","Zehnmillionen"], k=ri(0,s.length-1);
  return NUM("Welche Ziffer steht in "+fmt(n)+" an der Stelle der "+names[k]+"?", s[s.length-1-k], "Von rechts gezählt: E, Z, H, T, ZT, HT, M, ZM."); };
const g5Runden = () => { const n=ri(100000,9999999), st=pick([[100,"Hunderter"],[1000,"Tausender"],[10000,"Zehntausender"],[100000,"Hunderttausender"]]); const r=Math.round(n/st[0])*st[0];
  return NUM("Runde "+fmt(n)+" auf "+st[1]+".", r, "Ziffer rechts von der Rundungsstelle: 0–4 abrunden, 5–9 aufrunden → "+fmt(r)+"."); };
const g5Zahlwort = () => { const t=pick([[1000000,"eine Million"],[10000000,"zehn Millionen"],[1000000000,"eine Milliarde"],[2500000,"zweieinhalb Millionen"],[100000,"hunderttausend"]]); return NUM("Schreib als Zahl: "+t[1], t[0], t[1]+" = "+fmt(t[0])+"."); };
const g5Roemisch = () => { const t=pick([["XIV",14],["XIX",19],["XL",40],["LXX",70],["XC",90],["CD",400],["MCM",1900],["MMXX",2020],["DCL",650],["XXIV",24]]); return NUM("Welche Zahl ist die römische Zahl "+t[0]+"?", t[1], "I=1, V=5, X=10, L=50, C=100, D=500, M=1000. Steht ein kleineres Zeichen vor einem größeren, wird es abgezogen."); };
const g5Zahlenstrahl = () => { const s=pick([10,20,50,100,1000]), a=ri(1,9)*s*10, k=ri(1,9); return NUM("Auf einem Zahlenstrahl ist ein Teilstrich "+s+" groß. Der Strahl beginnt bei "+fmt(a)+". Welche Zahl steht beim "+k+". Teilstrich?", a+k*s, fmt(a)+" + "+k+" · "+s+" = "+fmt(a+k*s)+"."); };

/* Rechnen mit natürlichen Zahlen */
const g5Regel = () => { const a=ri(2,12), b=ri(2,9), c=ri(2,9), d=ri(1,20), k=ri(0,3);
  if(k===0) return NUM(a+" + "+b+" · "+c+" = ?", a+b*c, "Punkt vor Strich: "+b+" · "+c+" = "+(b*c)+".");
  if(k===1) return NUM("("+a+" + "+b+") · "+c+" = ?", (a+b)*c, "Klammer zuerst: "+(a+b)+" · "+c+".");
  if(k===2) return NUM((b*c*2)+" : "+b+" − "+Math.min(d,c*2)+" = ?", c*2-Math.min(d,c*2), "Zuerst dividieren, dann subtrahieren.");
  return NUM(a+" · "+b+" + "+c+" · "+d+" = ?", a*b+c*d, "Beide Produkte zuerst: "+(a*b)+" + "+(c*d)+"."); };
const g5Schriftlich = () => { const k=ri(0,2);
  if(k===0){ const a=ri(102,987), b=ri(12,89); return NUM(a+" · "+b+" = ?", a*b, a+" · "+(b-b%10)+" + "+a+" · "+(b%10)+" = "+(a*(b-b%10))+" + "+(a*(b%10))+"."); }
  if(k===1){ const d=ri(12,25), q=ri(21,199); return NUM(fmt(d*q)+" : "+d+" = ?", q, "Probe: "+q+" · "+d+" = "+fmt(d*q)+"."); }
  const a=ri(100000,900000), b=ri(10000,a-1000); return NUM(fmt(a)+" − "+fmt(b)+" = ?", a-b, "Probe: "+fmt(a-b)+" + "+fmt(b)+" = "+fmt(a)+"."); };
const g5Fachwort = () => { const t=pick([["Summe","Ergebnis einer Addition"],["Differenz","Ergebnis einer Subtraktion"],["Produkt","Ergebnis einer Multiplikation"],["Quotient","Ergebnis einer Division"]]); return MCL("Was ist "+({Produkt:"das",Quotient:"der"}[t[0]]||"die")+" "+t[0]+"?", t[1], ["Ergebnis einer Addition","Ergebnis einer Subtraktion","Ergebnis einer Multiplikation","Ergebnis einer Division"], t[0]+" = "+t[1]+"."); };
const g5Potenz = () => { const b=ri(2,10), e=b<=5?ri(2,4):2; return NUM(b+"^"+e+" (also "+Array(e).fill(b).join(" · ")+") = ?", Math.pow(b,e), "Potenz: "+e+"-mal die "+b+" multiplizieren."); };
const g5Variable = () => { const x=ri(2,20), a=ri(2,9), k=ri(0,2);
  if(k===0) return NUM("x + "+a+" = "+(x+a)+". Wie groß ist x?", x, "x = "+(x+a)+" − "+a+".");
  if(k===1) return NUM(a+" · x = "+(a*x)+". Wie groß ist x?", x, "x = "+(a*x)+" : "+a+".");
  return NUM("x − "+a+" = "+(x)+". Wie groß ist x?", x+a, "x = "+x+" + "+a+"."); };

/* Teilbarkeit */
const g5Teilbar = () => { const d=pick([2,3,5,9,10,4]), n=ri(100,9999), t=n%d===0;
  const regel={2:"letzte Ziffer gerade",3:"Ziffernsumme durch 3 teilbar",5:"letzte Ziffer 0 oder 5",9:"Ziffernsumme durch 9 teilbar",10:"letzte Ziffer 0",4:"die letzten zwei Ziffern bilden eine durch 4 teilbare Zahl"}[d];
  return MC("Ist "+n+" durch "+d+" teilbar?", t?"Ja":"Nein", [t?"Nein":"Ja"], "Regel für "+d+": "+regel+"."); };
const g5Ziffernsumme = () => { const n=ri(1000,99999); const s=String(n).split("").reduce((a,b) => a+Number(b),0); return NUM("Wie groß ist die Ziffernsumme von "+n+"?", s, String(n).split("").join(" + ")+" = "+s+"."); };
const g5Teiler = () => { const n=pick([12,18,20,24,30,36,16,28,40,15]); const t=[]; for(let i=1;i<=n;i++) if(n%i===0) t.push(i); return NUM("Wie viele Teiler hat die Zahl "+n+"?", t.length, "Teilermenge: {"+t.join(", ")+"}."); };
const g5Prim = () => { const P=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47], N=[9,15,21,25,27,33,35,39,49,51,1]; const p=pick(P); return MC("Welche dieser Zahlen ist eine Primzahl?", String(p), shuf(N).slice(0,3).map(String), p+" hat genau zwei Teiler: 1 und "+p+". (1 ist keine Primzahl.)"); };
const g5Vielfache = () => { const a=ri(3,12), k=ri(3,9); return NUM("Wie heißt das "+k+". Vielfache von "+a+"?", a*k, a+" · "+k+" = "+(a*k)+"."); };

/* Dezimalzahlen */
const g5DezPlus = () => { const a=ri(105,999)/100, b=ri(11,99)/10; return DEC(dz(a,2)+" + "+dz(b,1)+" = ?", dz(a+b,2), "Komma unter Komma schreiben, fehlende Stellen mit 0 auffüllen."); };
const g5DezMinus = () => { const a=ri(500,999)/100, b=ri(105,a*100-50)/100; return DEC(dz(a,2)+" − "+dz(b,2)+" = ?", dz(a-b,2), "Komma unter Komma."); };
const g5Dez10 = () => { const a=ri(101,9999)/100, z=pick([10,100,1000]), m=Math.random()<.5; const r=m?a*z:a/z; return DEC(dz(a,2)+(m?" · ":" : ")+fmt(z)+" = ?", String(Math.round(r*100000)/100000).replace(".",","), "Komma um "+(String(z).length-1)+(z===10?" Stelle":" Stellen")+(m?" nach rechts":" nach links")+" verschieben."); };
const g5DezVergl = () => { const p=pick([["0,5","0,45"],["2,3","2,29"],["0,7","0,65"],["1,05","1,005"],["3,1","3,09"],["0,8","0,75"]]); return MC("Welche Zahl ist größer?", p[0], [p[1]], "Stelle für Stelle nach dem Komma vergleichen: "+p[0]+" > "+p[1]+"."); };
const g5DezMal = () => { const a=ri(11,99)/10, b=ri(2,9); return DEC(dz(a,1)+" · "+b+" = ?", dz(a*b,1), "Ohne Komma rechnen ("+Math.round(a*10)+" · "+b+" = "+Math.round(a*10*b)+"), dann 1 Stelle Komma setzen."); };
const g5DezRunden = () => { const a=ri(1001,9999)/1000; return DEC("Runde "+dz(a,3)+" auf Zehntel.", dz(a,1), "Hundertstelziffer ansehen: 0–4 abrunden, 5–9 aufrunden."); };

/* Brüche (Einstieg) */
const g5BruchVon = () => { const n=pick([2,3,4,5,6,8,10]), z=ri(1,n-1), g=n*ri(3,15); return NUM("Wie viel sind "+z+"/"+n+" von "+g+"?", g/n*z, g+" : "+n+" = "+(g/n)+(z>1 ? " und "+(g/n)+" · "+z+" = "+(g/n*z) : "")+"."); };
const g5BruchDez = () => { const t=pick([["1/2","0,5"],["1/4","0,25"],["3/4","0,75"],["1/10","0,1"],["1/5","0,2"],["2/5","0,4"],["3/10","0,3"],["1/100","0,01"]]); return MCL("Welche Dezimalzahl ist gleich "+t[0]+"?", t[1], ["0,5","0,25","0,75","0,1","0,2","0,4","0,3","0,01","1,4","0,12"], t[0]+" = "+t[1]+"."); };
const g5BruchKuerz = () => { const d=pick([4,6,8,10,12]), z=ri(1,d-1), k=pick([2,3,5]); const g=gcd(z,d); return MCL("Kürze so weit wie möglich: "+(z*k)+"/"+(d*k), (z/g)+"/"+(d/g), [z+"/"+d, (z*k/ (k))+"/"+(d), (z+1)+"/"+(d), (z/g)+"/"+(d/g+1), "1/"+d].filter(x => x!==(z/g)+"/"+(d/g)), "Zähler und Nenner durch "+(k*g)+" dividieren."); };
const g5BruchProzent = () => { const t=pick([["1/2",50],["1/4",25],["3/4",75],["1/10",10],["1/5",20],["1/100",1]]); return NUM(t[0]+" sind wie viel Prozent?", t[1], t[0]+" = "+t[1]+" %.", "%"); };

/* Größen */
const g5Groesse = () => { const k=ri(0,5);
  if(k===0){ const v=ri(12,95)/10; return DEC(dz(v,1)+" km = ? m", String(Math.round(v*1000)), "1 km = 1 000 m.", "m"); }
  if(k===1){ const v=ri(105,995); return DEC(v+" cm = ? m", dz(v/100,2), "100 cm = 1 m.", "m"); }
  if(k===2){ const v=ri(1200,9800); return DEC(fmt(v)+" g = ? kg", String(v/1000).replace(".",","), "1 000 g = 1 kg.", "kg"); }
  if(k===3){ const v=ri(2,9); return NUM(v+" m² = ? dm²", v*100, "1 m² = 100 dm² (Umwandlungszahl bei Flächen: 100).", "dm²"); }
  if(k===4){ const v=ri(2,9); return NUM(v+" ha = ? a", v*100, "1 ha = 100 a, 1 a = 100 m².", "a"); }
  const v=ri(2,9); return NUM(v+" dm³ = ? cm³", v*1000, "1 dm³ = 1 000 cm³ = 1 Liter.", "cm³"); };
const g5Zeitspanne = () => { const h=ri(6,15), m=ri(0,11)*5, d=ri(35,190); const e=h*60+m+d; return MCL("Beginn "+h+":"+String(m).padStart(2,"0")+", Dauer "+(d>=60?Math.floor(d/60)+" h ":"")+(d%60)+" min. Wann ist das Ende?", Math.floor(e/60)+":"+String(e%60).padStart(2,"0"), [Math.floor((e+60)/60)+":"+String(e%60).padStart(2,"0"), Math.floor((e-10)/60)+":"+String((e-10)%60).padStart(2,"0"), Math.floor((e+15)/60)+":"+String((e+15)%60).padStart(2,"0")], "Erst die Stunden, dann die Minuten dazuzählen."); };
const km = (v,u) => String(v).replace(".",",")+(u||" km");
const g5Massstab = () => { const m=pick([1000,10000,25000,50000,100000]), cm=ri(2,9); const real=m*cm; return MCL("Maßstab 1 : "+fmt(m)+". Auf der Karte sind es "+cm+" cm. Wie weit ist es in Wirklichkeit?", real>=100000?km(real/100000):km(real/100," m"), [real>=100000?km(real/10000):km(real/10," m"), real>=100000?km(real/1000000):km(real/1000," m"), cm+" km"], "1 cm auf der Karte = "+fmt(m)+" cm in Wirklichkeit."); };

/* Geometrie */
const g5Winkelart = () => { const w=ri(1,359); const a=w<90?"spitzer Winkel":w===90?"rechter Winkel":w<180?"stumpfer Winkel":w===180?"gestreckter Winkel":"erhabener Winkel"; return MCL("Ein Winkel ist "+w+"° groß. Welche Winkelart ist das?", a, ["spitzer Winkel","rechter Winkel","stumpfer Winkel","gestreckter Winkel","erhabener Winkel"], "spitz < 90° < stumpf < 180° < erhaben < 360°."); };
const g5RechteckU = () => { const a=ri(3,25), b=ri(2,18); return Math.random()<.5 ? NUM("Rechteck a = "+a+" cm, b = "+b+" cm. Umfang?", 2*(a+b), "u = 2 · a + 2 · b.", "cm") : NUM("Rechteck a = "+a+" cm, b = "+b+" cm. Flächeninhalt?", a*b, "A = a · b.", "cm²"); };
const g5Quader = () => { const a=ri(2,10), b=ri(2,8), c=ri(2,6), k=ri(0,2);
  if(k===0) return NUM("Quader a = "+a+" cm, b = "+b+" cm, c = "+c+" cm. Volumen?", a*b*c, "V = a · b · c.", "cm³");
  if(k===1) return NUM("Quader a = "+a+" cm, b = "+b+" cm, c = "+c+" cm. Oberfläche?", 2*(a*b+a*c+b*c), "O = 2 · (a·b + a·c + b·c).", "cm²");
  return NUM("Würfel mit a = "+a+" cm. Volumen?", a*a*a, "V = a · a · a.", "cm³"); };
const g5Koord = () => { const x=ri(0,9), y=ri(0,9); return MCL("Ein Punkt liegt "+x+" Einheiten nach rechts und "+y+" Einheiten nach oben vom Ursprung. Wie lauten seine Koordinaten?", "P("+x+"|"+y+")", ["P("+y+"|"+x+")","P("+x+"|"+(y+1)+")","P("+(x+1)+"|"+y+")","P(0|"+y+")"], "Zuerst x (nach rechts), dann y (nach oben)."); };
const GEO5 = [
 ["Wie heißt eine Linie, die an beiden Seiten unbegrenzt ist?","Gerade",["Strecke","Strahl","Kreis"]],
 ["Wie heißt eine Linie mit Anfangs- und Endpunkt?","Strecke",["Gerade","Strahl","Winkel"]],
 ["Wie heißt eine Linie mit Anfangspunkt, aber ohne Ende?","Strahl",["Strecke","Gerade","Kante"]],
 ["Zwei Geraden schneiden sich im rechten Winkel. Sie sind …","normal (senkrecht) zueinander",["parallel","gleich lang","windschief"]],
 ["Womit misst man Winkel?","mit dem Geodreieck",["mit dem Zirkel","mit dem Taschenrechner","mit der Waage"]],
 ["Wie viele Grad hat ein voller Winkel?","360°",["180°","90°","100°"]],
 ["Welches Viereck hat vier gleich lange Seiten, aber nicht unbedingt rechte Winkel?","Raute",["Rechteck","Trapez","Drachen"]],
 ["Wie viele Kanten hat ein Quader?","12",["8","6","10"]],
 ["Was ist ein Netz eines Würfels?","die aufgeklappte Oberfläche aus 6 Quadraten",["ein Gitter aus Linien","die Schrägansicht","der Grundriss"]],
 ["Wie heißt der Abstand vom Mittelpunkt zum Kreisrand?","Radius",["Durchmesser","Sehne","Umfang"]],
 ["In welcher Einheit misst man ein Volumen?","cm³, dm³, m³",["cm, m, km","cm², m²","g, kg"]],
 ["Was ist 1 dm³?","1 Liter",["1 Milliliter","1 Kilogramm genau immer","10 Liter"]]];

/* Sachrechnen */
const g5Sach = () => { const k=ri(0,3), N=pick(["Lena","Jonas","Mira","Elias","Sara","Ben"]);
  if(k===0){ const p=ri(3,9)+pick([0,0.5,0.9]), n=ri(3,8); return DEC(N+" kauft "+n+" Hefte zu je "+dz(p,2)+" €. Wie viel zahlt "+N+"?", dz(p*n,2), n+" · "+dz(p,2)+" € = "+dz(p*n,2)+" €.", "€"); }
  if(k===1){ const s=ri(24,30), b=ri(380,520); return NUM("Eine Klasse mit "+s+" Kindern fährt auf Schullandwoche. Pro Kind kostet es "+b+" €. Wie viel kostet es insgesamt?", s*b, s+" · "+b+" = "+(s*b)+".", "€"); }
  if(k===2){ const l=ri(3,6), km=ri(120,380); return NUM("Ein Auto braucht "+l+" Liter Benzin für 100 km. Wie viele Liter braucht es für "+(km - km%100)+" km?", l*(km-km%100)/100, "Für 100 km "+l+" l → für "+(km-km%100)+" km "+((km-km%100)/100)+"-mal so viel.", "l"); }
  const g=ri(4,9)*100, a=ri(3,g/100-1)*100; return NUM("Von "+g+" Sitzplätzen eines Theaters sind "+a+" besetzt. Wie viele sind frei?", g-a, g+" − "+a+" = "+(g-a)+"."); };

/* ================= DEUTSCH ================= */
const WA5 = [["Fröhlichkeit","Nomen (Namenwort)"],["Wien","Nomen (Namenwort)"],["rennen","Verb (Zeitwort)"],["singen","Verb (Zeitwort)"],["freundlich","Adjektiv (Eigenschaftswort)"],["blau","Adjektiv (Eigenschaftswort)"],
 ["euch","Pronomen (Fürwort)"],["dieser","Pronomen (Fürwort)"],["unter","Präposition (Vorwort)"],["zwischen","Präposition (Vorwort)"],["obwohl","Konjunktion (Bindewort)"],["oder","Konjunktion (Bindewort)"],["dort","Adverb (Umstandswort)"],["gestern","Adverb (Umstandswort)"],["der","Artikel (Begleiter)","der Hund"],["eine","Artikel (Begleiter)","eine Blume"],["drei","Numerale (Zahlwort)"],["autsch","Interjektion (Ausrufewort)"]];
const gWa5 = () => { const w=pick(WA5); return MCL("Welche Wortart ist „"+w[0]+"“"+(w[2]?" in „"+w[2]+"“":"")+"?", w[1], uniq(WA5.map(x => x[1])), "„"+w[0]+"“: "+w[1]+"."); };
const ZF5 = [["Ich laufe.","Präsens (Gegenwart)"],["Ich lief.","Präteritum (Mitvergangenheit)"],["Ich bin gelaufen.","Perfekt (Vergangenheit)"],["Ich war gelaufen.","Plusquamperfekt (Vorvergangenheit)"],["Ich werde laufen.","Futur I (Zukunft)"],
 ["Sie hatte gegessen.","Plusquamperfekt (Vorvergangenheit)"],["Wir schrieben.","Präteritum (Mitvergangenheit)"],["Ihr habt gelacht.","Perfekt (Vergangenheit)"],["Du wirst staunen.","Futur I (Zukunft)"],["Er denkt.","Präsens (Gegenwart)"],["Wir waren gekommen.","Plusquamperfekt (Vorvergangenheit)"],["Sie dachte.","Präteritum (Mitvergangenheit)"]];
const gZf5 = () => { const z=pick(ZF5); return MCL("„"+z[0]+"“ – Welche Zeitform?", z[1], uniq(ZF5.map(x => x[1])), z[0]+" = "+z[1]+"."); };
const STAMM = [["gehen","ging","gegangen"],["sehen","sah","gesehen"],["schreiben","schrieb","geschrieben"],["finden","fand","gefunden"],["bringen","brachte","gebracht"],["denken","dachte","gedacht"],["fliegen","flog","geflogen"],["sitzen","saß","gesessen"],["trinken","trank","getrunken"],["nehmen","nahm","genommen"],["helfen","half","geholfen"],["wissen","wusste","gewusst"]];
const gStamm = () => { const s=pick(STAMM), k=ri(1,2); const o=STAMM.filter(x => x!==s).map(x => x[k]); return MC("Wie lautet "+(k===1?"die Mitvergangenheit (er/sie/es)":"das Partizip II")+" von „"+s[0]+"“?", s[k], [k===1?s[0].replace(/en$/,"te"):"ge"+s[0].replace(/en$/,"t"), pick(o), pick(o)].filter((x,i,a) => x!==s[k] && a.indexOf(x)===i).slice(0,3), "Stammformen: "+s.join(" – ")+"."); };
const SG5 = [
 ["„Der Hund des Nachbarn bellt jeden Morgen.“ Subjekt?","Der Hund des Nachbarn",["bellt","jeden Morgen","des Nachbarn"],"Wer oder was bellt? – Der Hund des Nachbarn (ein Satzglied)."],
 ["„Meine Schwester schenkt mir ein Buch.“ Dativobjekt?","mir",["ein Buch","Meine Schwester","schenkt"],"Wem? – mir."],
 ["„Meine Schwester schenkt mir ein Buch.“ Akkusativobjekt?","ein Buch",["mir","Meine Schwester","schenkt"],"Wen oder was? – ein Buch."],
 ["„Am Wochenende fahren wir nach Salzburg.“ Was ist „Am Wochenende“?","Adverbiale der Zeit",["Subjekt","Prädikat","Akkusativobjekt"],"Wann? – Zeitangabe."],
 ["„Wegen des Regens bleiben wir zu Hause.“ Was ist „Wegen des Regens“?","Adverbiale des Grundes",["Adverbiale des Ortes","Subjekt","Dativobjekt"],"Warum? – Grund."],
 ["„Die Kinder spielen fröhlich im Garten.“ Was ist „fröhlich“?","Adverbiale der Art und Weise",["Subjekt","Adverbiale der Zeit","Objekt"],"Wie? – Art und Weise."],
 ["„Hast du die Hausübung gemacht?“ Das Prädikat ist …","hast … gemacht",["Hast","gemacht","du"],"Mehrteiliges Prädikat: Hilfsverb + Partizip."],
 ["Mit welcher Probe findet man Satzglieder?","Umstellprobe",["Weglassprobe","Klangprobe","Zählprobe"],"Was beim Umstellen zusammenbleibt, ist ein Satzglied."]];
const SATZART = [["Komm sofort her!","Aufforderungssatz"],["Wann beginnt der Film?","Fragesatz"],["Heute scheint die Sonne.","Aussagesatz"],["Was für ein schöner Tag!","Ausrufesatz"],["Schließ bitte die Tür.","Aufforderungssatz"],["Bist du müde?","Fragesatz"]];
const gSatzart = () => { const s=pick(SATZART); return MCL("„"+s[0]+"“ – Welche Satzart?", s[1], ["Aussagesatz","Fragesatz","Aufforderungssatz","Ausrufesatz"], s[1]+"."); };
const KOMPAR = [["gut","besser","am besten"],["viel","mehr","am meisten"],["hoch","höher","am höchsten"],["nah","näher","am nächsten"],["gern","lieber","am liebsten"],["dunkel","dunkler","am dunkelsten"],["teuer","teurer","am teuersten"],["klug","klüger","am klügsten"]];
const gKompar = () => { const s=pick(KOMPAR), k=ri(1,2); return MC((k===1?"Komparativ":"Superlativ")+" von „"+s[0]+"“?", s[k], uniq([k===1?s[0]+"er":"am "+s[0]+"sten", k===1?"mehr "+s[0]:"am "+s[0]+"esten", pick(KOMPAR.filter(x => x!==s))[k]]).filter(x => x!==s[k]).slice(0,3), s.join(" – ")+"."); };
const RS5 = [
 ["s, ss oder ß? „der Flu_“","ss",["ß","s"],"Kurzer Selbstlaut → ss: Fluss."],["s, ss oder ß? „die Stra_e“","ß",["ss","s"],"Langer Selbstlaut → ß."],["s, ss oder ß? „drau_en“","ß",["ss","s"],"Nach au, ei, eu → ß."],["s, ss oder ß? „das Gra_“","s",["ss","ß"],"Verlängern: die Gräser – stimmhaftes s."],
 ["s, ss oder ß? „wir e_en“","ss",["ß","s"],"Kurzes e → ss."],["s, ss oder ß? „der Fu_“","ß",["ss","s"],"Langes u, Verlängern: Füße."],
 ["das oder dass? „Ich weiß, ___ du recht hast.“","dass",["das"],"Bindewort – „dieses/welches“ passt nicht."],["das oder dass? „Das Rad, ___ dort steht, ist neu.“","das",["dass"],"Relativpronomen – „welches“ passt."],
 ["Groß oder klein? „Beim ___ lerne ich viel.“ (lesen)","Lesen",["lesen"],"Nach „beim“ (bei dem) wird das Verb zum Nomen → groß."],["Groß oder klein? „Ich wünsche dir alles ___.“ (gut)","Gute",["gute"],"Nach „alles“ wird das Adjektiv zum Nomen."],
 ["Groß oder klein? „Wir fahren ___ nach Graz.“ (gemeint: am nächsten Tag)","morgen",["Morgen"],"„morgen“ = am nächsten Tag ist ein Adverb → klein. Aber: am Morgen (Tageszeit) → groß."],["Welche Schreibung ist richtig?","Rhythmus",["Rythmus","Rhytmus","Rytmus"],"Rhythmus (mit zwei h)."],
 ["Welche Schreibung ist richtig?","nämlich",["nähmlich","nemlich","nämmlich"],"„nämlich“ – ohne h!"],["Welche Schreibung ist richtig?","Maschine",["Maschiene","Machine","Maschinne"],"Fremdwort mit i, nicht ie."],
 ["Welche Schreibung ist richtig?","Spaziergang",["Spatziergang","Spazirgang","Spaßiergang"],"Nach Mitlaut nie tz: Spaziergang."],["Welche Schreibung ist richtig?","ziemlich",["zimlich","ziehmlich","ziemmlich"],"ziemlich mit ie."],
 ["Komma nötig? „Ich komme mit ___ wenn du willst.“","Ja, vor „wenn“",["Nein"],"Vor Bindewörtern wie wenn, weil, dass, obwohl steht ein Komma."],["Komma nötig? „Ich kaufe Äpfel___ Birnen und Bananen.“","Ja, bei der Aufzählung",["Nein"],"Aufzählung: Komma, aber nicht vor „und“."],
 ["Komma nötig? „Ich lese und mein Bruder spielt.“ – vor „und“?","Nein, nicht nötig",["Ja, immer"],"Bei „und“ zwischen Hauptsätzen ist das Komma freiwillig."],["Wo steht das Komma? „Der Hund der bellt ist meiner.“","Der Hund, der bellt, ist meiner.",["Der Hund der, bellt ist meiner.","Der, Hund der bellt ist meiner.","Der Hund der bellt, ist, meiner."],"Relativsatz zwischen Kommas."]];
const TEXT5 = [
 ["Was gehört in eine Personenbeschreibung?","Aussehen, Kleidung, besondere Merkmale",["Was die Person gestern gegessen hat","Eine spannende Handlung","Wörtliche Rede"]],
 ["In welcher Zeitform schreibt man eine Beschreibung (Vorgang, Gegenstand)?","Präsens (Gegenwart)",["Präteritum","Futur","Plusquamperfekt"]],
 ["In welcher Zeitform schreibt man meistens eine Erzählung?","Präteritum (Mitvergangenheit)",["Präsens","Futur","gemischt"]],
 ["Was ist der Höhepunkt einer Erzählung?","die spannendste Stelle",["der erste Satz","die Überschrift","der Schluss"]],
 ["Was gehört NICHT in einen sachlichen Bericht?","eigene Gefühle und Spannung",["Wer, was, wann, wo","Die richtige Reihenfolge","Genaue Angaben"]],
 ["Wie beginnt ein formeller Brief an eine Direktorin?","Sehr geehrte Frau Direktorin …,",["Hi!","Na du,","Liebe Leute!"]],
 ["Was ist eine Inhaltsangabe?","eine kurze, sachliche Zusammenfassung im Präsens",["eine Nacherzählung mit Spannung","ein Gedicht","eine Meinung"]],
 ["Was ist ein Reim „aabb“?","Paarreim",["Kreuzreim","umarmender Reim","kein Reim"]],
 ["Wie nennt man einen Abschnitt in einem Gedicht?","Strophe",["Kapitel","Absatz","Szene"]],
 ["Ein kurzer Text, in dem Tiere wie Menschen handeln und der eine Lehre hat, ist eine …","Fabel",["Sage","Ballade","Novelle"]],
 ["Eine Erzählung über einen Ort, die einen wahren Kern hat (z. B. der Basilisk in Wien), heißt …","Sage",["Fabel","Märchen","Bericht"]],
 ["Was macht wörtliche Rede in einer Erzählung?","Sie macht die Geschichte lebendig.",["Sie macht sie kürzer.","Sie ist verboten.","Sie ersetzt den Schluss."]]];

/* ================= ENGLISCH ================= */
const EN5_G = [
 ["She ___ to school every day.","goes",["go","going","is go"],"Present simple, 3. Person: -s/-es."],
 ["They ___ football on Sundays.","play",["plays","playing","is play"],"they → keine -s-Endung."],
 ["___ you like pizza?","Do",["Does","Are","Is"],"Frage mit do bei I/you/we/they."],
 ["___ he have a dog?","Does",["Do","Is","Has"],"he/she/it → does."],
 ["I ___ twelve years old.","am",["is","are","be"],"I am."],
 ["We ___ from Austria.","are",["is","am","be"],"we are."],
 ["He ___ got a new bike.","has",["have","is","does"],"he has got."],
 ["There ___ three cats in the garden.","are",["is","am","be"],"Mehrzahl → there are."],
 ["There ___ a book on the table.","is",["are","am","be"],"Einzahl → there is."],
 ["I can ___ very fast.","run",["runs","running","to run"],"Nach can: Grundform."],
 ["Look! The baby ___.","is sleeping",["sleeps","sleep","are sleeping"],"Jetzt gerade → present progressive."],
 ["She doesn't ___ milk.","like",["likes","liking","to likes"],"Nach doesn't: Grundform."],
 ["Mehrzahl von „child“?","children",["childs","childrens","childes"],"Unregelmäßig."],
 ["Mehrzahl von „mouse“?","mice",["mouses","mices","mouse"],"Unregelmäßig."],
 ["Mehrzahl von „box“?","boxes",["boxs","box","boxen"],"Nach x: -es."],
 ["This is ___ book. (gehört mir)","my",["me","I","mine"],"Besitz: my."],
 ["___ is your name?","What",["Who","Where","When"],"Nach dem Namen fragt man mit What."],
 ["___ do you live?","Where",["What","Who","Why"],"Wo? → Where."],
 ["Tom is ___ than Ben. (tall)","taller",["more tall","tallest","tall"],"Kurze Adjektive: -er."],
 ["It's ___ apple.","an",["a","the a","two"],"Vor Selbstlaut-Laut: an."]];
const EN5_W = [["Bruder","brother"],["Großmutter","grandmother"],["Küche","kitchen"],["Schlafzimmer","bedroom"],["Frühstück","breakfast"],["Mittagessen","lunch"],["Lieblingsfach","favourite subject"],["Mathematik","maths"],["Hausübung","homework"],
 ["Mittwoch","Wednesday"],["Donnerstag","Thursday"],["Februar","February"],["Geburtstag","birthday"],["Turnschuhe","trainers"],["Regenschirm","umbrella"],["Bücherei","library"],["Bahnhof","station"],["Krankenhaus","hospital"],["Haustier","pet"],["Pferd","horse"],
 ["Kaninchen","rabbit"],["Schmetterling","butterfly"],["Wolke","cloud"],["Gemüse","vegetables"],["Ohr","ear"],["Schulter","shoulder"],["Uhr (Armbanduhr)","watch"],["Radiergummi","rubber"],["Lineal","ruler"],["schnell","fast"]];
const gEnDe = () => { const w=pick(EN5_W); return MCL("Was heißt „"+w[0]+"“ auf Englisch?", w[1], EN5_W.map(x => x[1]), w[0]+" = "+w[1]+"."); };
const gEnEn = () => { const w=pick(EN5_W); return MCL("Was heißt „"+w[1]+"“ auf Deutsch?", w[0], EN5_W.map(x => x[0]), w[1]+" = "+w[0]+"."); };
const EN5_S = [
 ["How are you?","Wie geht es dir?",["Wie alt bist du?","Wer bist du?","Wo bist du?"]],["What time is it?","Wie spät ist es?",["Welcher Tag ist heute?","Wie lange dauert es?","Wann kommst du?"]],
 ["Can I go to the toilet, please?","Darf ich bitte auf die Toilette gehen?",["Wo ist die Toilette?","Ich muss nicht.","Bitte putz die Toilette."]],["I'm sorry, I don't understand.","Entschuldigung, ich verstehe das nicht.",["Es tut mir leid, ich bin spät.","Ich weiß es.","Ich kann nicht kommen."]],
 ["What's the weather like?","Wie ist das Wetter?",["Was magst du?","Wie heißt das?","Wann ist es warm?"]],["How much is it?","Wie viel kostet das?",["Wie viele sind es?","Wie alt ist es?","Wie groß ist es?"]],
 ["Can you help me, please?","Kannst du mir bitte helfen?",["Kannst du mich hören?","Hilf dir selbst!","Ich helfe dir."]],["It's quarter past seven.","Es ist Viertel nach sieben.",["Es ist Viertel vor sieben.","Es ist halb sieben.","Es ist sieben Uhr."]],
 ["What's your favourite animal?","Was ist dein Lieblingstier?",["Hast du ein Haustier?","Welches Tier ist das?","Magst du Tiere?"]],["Where are you from?","Woher kommst du?",["Wo wohnst du?","Wohin gehst du?","Wo warst du?"]]];
const gEnSatz5 = () => { const s=pick(EN5_S); return MC("Was bedeutet „"+s[0]+"“?", s[1], s[2], s[0]+" = "+s[1]); };
const gEnSatz5r = () => { const s=pick(EN5_S); return MCL("Wie sagt man auf Englisch: „"+s[1]+"“", s[0], EN5_S.map(x => x[0]), s[1]+" = "+s[0]); };

/* ================= GEOGRAFIE ================= */
const ERDE = [
 ["Wie viele Kontinente gibt es?","7",["5","6","9"],"Afrika, Antarktika, Asien, Australien (Ozeanien), Europa, Nordamerika, Südamerika."],
 ["Welcher ist der größte Kontinent?","Asien",["Afrika","Europa","Nordamerika"]],
 ["Welcher ist der größte Ozean?","Pazifischer Ozean (Pazifik)",["Atlantischer Ozean","Indischer Ozean","Arktischer Ozean"]],
 ["Auf welchem Kontinent liegt Österreich?","Europa",["Asien","Afrika","Australien"]],
 ["Wie nennt man die gedachte Linie, die die Erde in Nord- und Südhalbkugel teilt?","Äquator",["Nullmeridian","Wendekreis","Polarkreis"]],
 ["Wie lange braucht die Erde für eine Drehung um sich selbst?","24 Stunden (einen Tag)",["ein Jahr","eine Woche","einen Monat"]],
 ["Wie lange braucht die Erde für eine Runde um die Sonne?","ein Jahr",["einen Tag","einen Monat","zehn Jahre"]],
 ["Warum gibt es Jahreszeiten?","weil die Erdachse schräg steht",["weil die Erde manchmal näher an der Sonne ist","wegen des Mondes","wegen der Wolken"]],
 ["Wie heißt der Längenkreis durch Greenwich (London)?","Nullmeridian",["Äquator","Nordpol","Datumsgrenze"]],
 ["Was zeigt ein Globus?","ein verkleinertes Modell der Erde",["nur Europa","den Sternenhimmel","das Wetter"]],
 ["Welcher Kontinent ist fast ganz mit Eis bedeckt?","Antarktika",["Grönland","Asien","Europa"]],
 ["Wie heißt der längste Fluss der Erde (meist genannt)?","Nil",["Donau","Rhein","Themse"]],
 ["Wie heißt der höchste Berg der Erde?","Mount Everest",["Großglockner","Mont Blanc","Kilimandscharo"]],
 ["Wie viel der Erdoberfläche ist ungefähr mit Wasser bedeckt?","etwa 70 %",["etwa 10 %","etwa 50 %","etwa 95 %"]],
 ["In welcher Himmelsrichtung geht die Sonne auf?","Osten",["Westen","Norden","Süden"]],
 ["Wie nennt man das Netz aus Längen- und Breitenkreisen?","Gradnetz",["Straßennetz","Fischernetz","Kartennetz-Linie"]]];
const KARTE = [
 ["Was bedeutet der Maßstab 1 : 100 000?","1 cm auf der Karte = 1 km in Wirklichkeit",["1 cm = 100 m","1 cm = 10 km","1 cm = 100 km"]],
 ["Was erklärt die Legende einer Karte?","die Bedeutung der Zeichen und Farben",["die Geschichte des Ortes","den Preis der Karte","das Wetter"]],
 ["Welche Farbe zeigt auf physischen Karten meist Tiefland?","Grün",["Braun","Weiß","Blau"]],
 ["Welche Farbe zeigt auf physischen Karten meist Hochgebirge?","Braun",["Grün","Gelb","Rot"]],
 ["Was zeigt eine physische Karte?","Landschaft: Berge, Flüsse, Höhen",["nur Staatsgrenzen","nur Straßen","Bevölkerungszahlen"]],
 ["Was zeigt eine politische Karte?","Staaten, Grenzen und Hauptstädte",["nur Gebirge","das Klima","Bodenschätze"]],
 ["Wo ist auf Karten meistens Norden?","oben",["unten","links","rechts"]],
 ["Was sind Höhenlinien?","Linien, die Punkte gleicher Höhe verbinden",["Straßen in den Bergen","Flüsse","Grenzen"]],
 ["Was ist ein Satellitenbild?","ein Foto der Erde aus dem Weltall",["eine Zeichnung","eine Wetterkarte","ein Stadtplan"]],
 ["Womit kann man sich ohne Handy orientieren?","mit Kompass und Karte",["mit dem Taschenrechner","mit der Uhr allein ohne Sonne","gar nicht"]],
 ["Was bedeutet GPS ungefähr?","Ortung mit Satelliten",["Gute Plan-Software","Großes Postsystem","Grenz-Pass-Stelle"]],
 ["Wie heißt das Buch mit vielen Karten?","Atlas",["Lexikon","Duden","Almanach"]]];
const ZONEN = [
 ["Wie ist das Klima im tropischen Regenwald?","heiß und das ganze Jahr feucht",["kalt und trocken","mild mit vier Jahreszeiten","heiß und sehr trocken"]],
 ["Was ist typisch für eine Wüste?","sehr wenig Niederschlag",["viel Regen","dichter Wald","ewiges Eis"]],
 ["Wie heißt die größte Trockenwüste Afrikas?","Sahara",["Gobi","Kalahari-Wald","Amazonas"]],
 ["Wo liegt der größte Regenwald der Erde?","am Amazonas in Südamerika",["in Europa","in der Antarktis","in Australien"]],
 ["Wie nennt man die baumlose Kältesteppe im hohen Norden?","Tundra",["Savanne","Taiga","Steppe"]],
 ["Wie nennt man die Graslandschaft mit einzelnen Bäumen in Afrika?","Savanne",["Tundra","Taiga","Regenwald"]],
 ["In welcher Klimazone liegt Österreich?","gemäßigte Zone",["tropische Zone","Polarzone","Wüstenzone"]],
 ["Was ist eine Oase?","ein Ort in der Wüste mit Wasser und Pflanzen",["ein Sandsturm","ein Berg","ein Salzsee ohne Wasser"]],
 ["Wie heißen die Menschen, die traditionell in der Arktis leben (Selbstbezeichnung)?","Inuit",["Massai","Tuareg","Aborigines"]],
 ["Welche Tiere sind an die Wüste angepasst?","Kamel und Wüstenfuchs (Fennek)",["Eisbär und Pinguin","Frosch und Biber","Hirsch und Reh"]],
 ["Warum wird Regenwald abgeholzt?","für Holz, Weideland und Plantagen",["damit es mehr regnet","für mehr Tiere","weil er zu alt ist"]],
 ["Was ist Wetter im Unterschied zu Klima?","Wetter ist der Zustand jetzt, Klima der Durchschnitt über viele Jahre",["Das ist dasselbe","Klima ist das Wetter von morgen","Wetter gibt es nur im Sommer"]]];
const VERSORG = [
 ["Was ist ein Grundbedürfnis?","Nahrung, Wasser, Wohnen",["ein neues Handy","Urlaub","Spielkonsole"]],
 ["Was macht ein Bauernhof mit Milchkühen hauptsächlich?","Viehwirtschaft",["Ackerbau","Bergbau","Tourismus"]],
 ["Was bedeutet „regional einkaufen“?","Produkte aus der Nähe kaufen",["nur im Internet kaufen","nur Importware kaufen","gar nicht einkaufen"]],
 ["Was bedeutet das Bio-Siegel?","ohne chemische Spritzmittel und mit artgerechter Tierhaltung erzeugt",["besonders billig","aus dem Ausland","aus dem Labor"]],
 ["Woher kommen Bananen im österreichischen Supermarkt meist?","aus tropischen Ländern (z. B. Mittel- und Südamerika)",["aus Tirol","aus Wien","aus Norwegen"]],
 ["Was ist Fairtrade?","fairer Lohn für die Bauern in ärmeren Ländern",["eine Supermarktkette","ein Sportverein","ein Rabatt"]],
 ["Was baut man in Österreich viel an?","Weizen, Mais, Kartoffeln",["Kakao","Bananen","Reis im Großteil des Landes"]],
 ["Was ist ein Primärsektor (Urproduktion)?","Landwirtschaft, Forstwirtschaft, Bergbau",["Banken","Schulen","Fabriken"]],
 ["Was ist ein Dienstleistungsberuf?","Friseurin",["Bauer","Fabrikarbeiter, der Autos baut","Förster"]],
 ["Was verursacht viel CO₂ bei Lebensmitteln?","lange Transportwege mit dem Flugzeug",["Kauf am Bauernmarkt","Saisonales Gemüse","Leitungswasser trinken"]],
 ["Woher kommt in Wien das Trinkwasser?","aus den Alpen über die Hochquellenleitungen",["aus der Donau ungefiltert","aus dem Meer","aus Regentonnen"]],
 ["Was ist ein Taschengeld-Budget?","ein Plan, wofür man sein Geld ausgibt",["eine Bank","ein Kredit","ein Sparbuch-Zins"]]];

/* ================= BIOLOGIE ================= */
const TIERKL = [["Hund","Säugetier"],["Fledermaus","Säugetier"],["Wal","Säugetier"],["Delfin","Säugetier"],["Pinguin","Vogel"],["Strauß","Vogel"],["Amsel","Vogel"],["Hai","Fisch"],["Forelle","Fisch"],["Seepferdchen","Fisch"],["Frosch","Amphibie (Lurch)"],["Feuersalamander","Amphibie (Lurch)"],["Kröte","Amphibie (Lurch)"],["Eidechse","Reptil (Kriechtier)"],["Schlange","Reptil (Kriechtier)"],["Schildkröte","Reptil (Kriechtier)"],["Krokodil","Reptil (Kriechtier)"]];
const WALD5 = [
 ["Wie heißen die Stockwerke des Waldes von unten nach oben?","Moos-, Kraut-, Strauch-, Baumschicht",["Baum-, Strauch-, Kraut-, Moosschicht","Kraut-, Moos-, Baum-, Strauchschicht"],"Von unten: Moos, Kräuter, Sträucher, Bäume."],
 ["In welchem Stockwerk wachsen Farne und Heidelbeeren?","in der Krautschicht",["in der Baumschicht","in der Strauchschicht","nur unter der Erde"],"Die Krautschicht reicht ungefähr bis zum Knie oder zur Hüfte."],
 ["Warum ist es am Waldboden im Sommer dunkel und kühl?","weil die Blätter der Bäume das Licht abfangen",["weil dort die Sonne nie scheint","weil die Erde nass ist","weil die Tiere Schatten machen"],"Die Baumkronen lassen nur wenig Licht durch."],
 ["Woran erkennst du eine Fichte?","spitze Nadeln, hängende Zapfen",["gelappte Blätter, Eicheln","weiße Rinde","weiche Nadeln, die im Herbst abfallen"],"Fichte: spitze Nadeln, die Zapfen hängen. Bei der Tanne stehen sie aufrecht."],
 ["Welcher Nadelbaum verliert im Herbst seine Nadeln?","die Lärche",["die Fichte","die Tanne","die Kiefer"],"Die Lärche wird im Herbst goldgelb und steht im Winter kahl da."],
 ["Welcher Baum trägt Eicheln?","die Eiche",["die Buche","der Ahorn","die Birke"],"Die Buche trägt Bucheckern, der Ahorn geflügelte Früchte."],
 ["Wer steht am Anfang fast jeder Nahrungskette?","eine Pflanze",["ein Raubtier","ein Pilz","der Mensch"],"Pflanzen stellen ihre Nahrung mit Sonnenlicht selbst her. Sie sind Erzeuger."],
 ["Blatt → Raupe → Meise → Sperber. Wer frisst die Raupe?","die Meise",["der Sperber","das Blatt","niemand"],"Der Pfeil bedeutet „wird gefressen von“."],
 ["Was machen Zersetzer wie Pilze und Bakterien?","Sie machen aus Laub und toten Tieren Humus.",["Sie jagen kleine Tiere.","Sie bestäuben Blüten.","Sie bauen Nester."],"So bekommen die Pflanzen wieder Nährstoffe."],
 ["Was passiert, wenn es in einem Wald keine Füchse mehr gibt?","Die Mäuse können sich stark vermehren.",["Die Mäuse sterben aus.","Es gibt mehr Pilze zum Essen.","Gar nichts."],"Fällt ein Glied der Nahrungskette aus, verändert sich vieles."],
 ["Wozu hält ein Igel Winterschlaf?","um Energie zu sparen, weil er im Winter kaum Futter findet",["weil er Angst vor Schnee hat","weil er im Sommer nie schläft","um schneller zu wachsen"],"Sein Herz schlägt dann viel langsamer, und er zehrt von seinem Fett."],
 ["Welches Tier hält Winterruhe und wacht zwischendurch zum Fressen auf?","das Eichhörnchen",["der Igel","die Fledermaus","der Frosch"],"Das Eichhörnchen holt sich an manchen Tagen seine versteckten Nüsse."],
 ["Wozu ist der Wald für uns Menschen wichtig?","Er reinigt die Luft, speichert Wasser und schützt vor Lawinen.",["Er macht die Luft schmutzig.","Er verhindert jeden Regen.","Er ist nur zum Anschauen da."],"Schutzwälder in den Bergen halten Lawinen und Steinschlag auf."],
 ["Welches Verhalten ist im Wald richtig?","auf den Wegen bleiben und Müll mitnehmen",["laut rufen, um Rehe anzulocken","junge Rehe streicheln","ein Lagerfeuer im trockenen Laub machen"],"Junge Rehe nie berühren: Die Mutter ist meist in der Nähe."],
 ["Was ist der Wienerwald?","ein Biosphärenpark",["ein Zoo","ein künstlicher Wald in einer Halle","ein Nationalpark in Tirol"],"In einem Biosphärenpark sollen Menschen und Natur gut miteinander leben."],
 ["Wie heißt der größte Nationalpark Österreichs?","Nationalpark Hohe Tauern",["Nationalpark Donau-Auen","Nationalpark Neusiedler See","Nationalpark Thayatal"],"Er liegt in Kärnten, Salzburg und Tirol und ist der größte Nationalpark Österreichs."]
];
const gTierkl = () => { const t=pick(TIERKL); return MCL("Zu welcher Wirbeltierklasse gehört: "+t[0]+"?", t[1], ["Säugetier","Vogel","Fisch","Amphibie (Lurch)","Reptil (Kriechtier)"], t[0]+": "+t[1]+"."); };
const MERKMAL = [["Fell und säugt seine Jungen mit Milch","Säugetiere"],["Federn und legt Eier mit harter Schale","Vögel"],["Schuppen, atmet mit Kiemen","Fische"],["feuchte, nackte Haut; Larven leben im Wasser","Amphibien"],["trockene Hornschuppen; Eier an Land","Reptilien"]];
const gMerkmal = () => { const m=pick(MERKMAL); return MCL("Welche Tiere haben: "+m[0]+"?", m[1], MERKMAL.map(x => x[1]), m[1]+"."); };
const BIO = [
 ["Was haben alle Wirbeltiere?","eine Wirbelsäule",["Federn","Kiemen","sechs Beine"]],
 ["Wie heißt die Larve des Frosches?","Kaulquappe",["Raupe","Made","Puppe"]],
 ["Wie nennt man Tiere, deren Körpertemperatur sich der Umgebung anpasst (z. B. Eidechse)?","wechselwarm",["gleichwarm","kaltblütig immer gleich","heißblütig"]],
 ["Hund und Katze sind …","gleichwarm",["wechselwarm","Amphibien","Reptilien"]],
 ["Wie atmen Fische?","mit Kiemen",["mit Lungen","durch die Haut allein","gar nicht"]],
 ["Was frisst ein Pflanzenfresser wie das Rind?","Gras und Pflanzen",["Fleisch","Insekten","Fische"]],
 ["Welches Gebiss hat ein Raubtier wie die Katze?","große Eckzähne (Fangzähne) und Reißzähne",["nur Mahlzähne","keine Zähne","nur Schneidezähne"]],
 ["Wie heißt der Vorfahre des Hundes?","Wolf",["Fuchs","Bär","Schakal-Katze"]],
 ["Was ist ein Nutztier?","ein Tier, das Menschen Nahrung oder Rohstoffe liefert (z. B. Huhn)",["ein wildes Tier","ein Zootier","ein Kuscheltier"]],
 ["Warum fliegen Zugvögel im Herbst nach Süden?","weil sie im Winter hier zu wenig Nahrung finden",["weil sie Urlaub machen","weil es dort Schnee gibt","weil sie Eier legen müssen"]],
 ["Was ist die kleinste Einheit eines Lebewesens?","die Zelle",["das Atom","das Organ","der Muskel"]],
 ["Was brauchen Pflanzen für die Fotosynthese?","Licht, Wasser und Kohlenstoffdioxid",["nur Erde","Dunkelheit","Zucker und Salz"]],
 ["Was entsteht bei der Fotosynthese?","Sauerstoff und Traubenzucker",["Kohlenstoffdioxid","Stickstoff","Wasser allein"]],
 ["Welcher Teil der Pflanze nimmt Wasser auf?","die Wurzel",["die Blüte","das Blatt","die Frucht"]],
 ["Wie heißt der männliche Teil der Blüte?","Staubblatt",["Fruchtknoten","Narbe","Kelchblatt"]],
 ["Wie heißt der weibliche Teil der Blüte?","Stempel (mit Narbe und Fruchtknoten)",["Staubblatt","Kronblatt","Stängel"]],
 ["Was ist Bestäubung?","Blütenstaub kommt auf die Narbe",["Die Pflanze wird gegossen","Die Blätter fallen ab","Die Wurzeln wachsen"]],
 ["Was ist ein Frühblüher?","z. B. Schneeglöckchen, blüht früh mit Speicher in der Zwiebel",["eine Pflanze, die nur im Sommer blüht","ein Nadelbaum","ein Pilz"]],
 ["Wie heißt der grüne Blattfarbstoff?","Chlorophyll",["Hämoglobin","Melanin","Koffein"]],
 ["Wie heißen die Stockwerke des Waldes von unten nach oben?","Moos-, Kraut-, Strauch-, Baumschicht",["Baum-, Strauch-, Kraut-, Moosschicht","Wurzel-, Blatt-, Ast-, Kronenschicht","Erde, Gras, Laub, Himmel"]]];
const MENSCH5 = [
 ["Wie viele Knochen hat ein erwachsener Mensch ungefähr?","206",["106","306","50"]],
 ["Was verbindet Muskeln mit Knochen?","Sehnen",["Bänder","Nerven","Adern"]],
 ["Welches Organ reinigt das Blut und bildet Harn?","die Nieren",["die Lunge","das Herz","der Magen"]],
 ["Wo wird die Nahrung hauptsächlich ins Blut aufgenommen?","im Dünndarm",["im Magen","in der Speiseröhre","im Mund"]],
 ["Was transportiert der Blutkreislauf?","Sauerstoff und Nährstoffe",["nur Wasser","Luft in Blasen","Knochen"]],
 ["Welche Nährstoffe liefern vor allem Energie?","Kohlenhydrate und Fette",["Vitamine","Mineralstoffe","Wasser"]],
 ["Wofür braucht der Körper Eiweiß (Proteine)?","zum Aufbau von Muskeln und Zellen",["nur zum Schmecken","für die Haarfarbe","gar nicht"]],
 ["Wie viel sollte ein Kind etwa täglich trinken?","etwa 1 bis 1,5 Liter",["0,1 Liter","5 Liter","gar nichts, Essen reicht"]],
 ["Was passiert in der Pubertät?","Der Körper entwickelt sich vom Kind zum Erwachsenen.",["Man wird wieder kleiner.","Nichts.","Man verliert alle Zähne."]],
 ["Was ist gut für die Wirbelsäule?","aufrecht sitzen und viel Bewegung",["schwere Taschen auf einer Seite","stundenlang krumm sitzen","nie Sport"]]];

/* ================= DIGITALE GRUNDBILDUNG ================= */
const DIG_G = [
 ["Was ist Hardware?","Geräte und Bauteile, die man anfassen kann",["Programme","das Internet","Passwörter"]],
 ["Was ist Software?","Programme und Apps",["Bildschirm und Tastatur","Kabel","der Drucker"]],
 ["Was ist ein Eingabegerät?","Tastatur oder Maus",["Bildschirm","Lautsprecher","Drucker"]],
 ["Was ist ein Ausgabegerät?","Bildschirm oder Drucker",["Maus","Mikrofon","Tastatur"]],
 ["Was ist das Betriebssystem?","die Grundsoftware, die den Computer steuert (z. B. Windows, iOS)",["ein Spiel","ein Virus","eine Webseite"]],
 ["Welche Dateiendung hat oft ein Foto?",".jpg",[".mp3",".docx",".exe"]],
 ["Welche Dateiendung hat oft ein Musikstück?",".mp3",[".jpg",".pdf",".xlsx"]],
 ["Was ist größer: 1 MB oder 1 GB?","1 GB",["1 MB","gleich groß","kommt drauf an"]],
 ["Wofür ist ein Ordner da?","um Dateien zu sortieren",["um den Computer zu kühlen","zum Drucken","für das WLAN"]],
 ["Was macht die Tastenkombination Strg + C?","kopieren",["einfügen","speichern","löschen"]],
 ["Was macht Strg + V?","einfügen",["kopieren","ausschneiden","rückgängig"]],
 ["Was macht Strg + Z?","rückgängig machen",["speichern","drucken","schließen"]]];
const DIG_S = [
 ["Welches Passwort ist am sichersten?","Mond!Rad7_Tee",["123456","passwort","deinname2012"]],
 ["Was solltest du mit deinem Passwort machen?","geheim halten und niemandem sagen",["der besten Freundin sagen","in die Klassengruppe schreiben","auf den Bildschirm kleben"]],
 ["Was ist Phishing?","Betrüger wollen mit falschen Nachrichten an deine Daten",["ein Angelspiel","eine Sicherheits-App","ein Virenschutz"]],
 ["Ein Fremder will sich im Chat mit dir treffen. Was tust du?","Ich sage es sofort einem Erwachsenen.",["Ich gehe allein hin.","Ich schicke ihm meine Adresse.","Ich lösche nichts und antworte."]],
 ["Was ist Cybermobbing?","jemanden über Internet oder Handy beleidigen oder bloßstellen",["ein Online-Spiel","eine Art Virus","ein Werbebanner"]],
 ["Darfst du ein Foto von einer Freundin ohne Erlaubnis online stellen?","Nein, man braucht ihre Erlaubnis.",["Ja, immer","Ja, wenn es lustig ist","Nur auf TikTok"]],
 ["Woran erkennst du eine sichere Webseite eher?","https und ein Schloss-Symbol",["viele bunte Werbebanner","Gewinnspiele","Rechtschreibfehler"]],
 ["Was ist eine Falschmeldung im Internet?","Fake News",["Breaking News","Newsletter","Update"]],
 ["Was sind persönliche Daten?","Name, Adresse, Geburtstag, Fotos",["die Wetterdaten","Lieblingsfarbe allein","Uhrzeit"]],
 ["Was tust du bei einer Nachricht „Du hast ein Handy gewonnen! Klick hier!“?","nicht klicken und löschen",["sofort klicken","weiterleiten an alle","Daten eingeben"]],
 ["Ab wie vielen Jahren darfst du in Österreich laut Datenschutz selbst in die Nutzung sozialer Netzwerke einwilligen?","ab 14 Jahren",["ab 6 Jahren","ab 10 Jahren","ab 21 Jahren"]],
 ["Wie lange solltest du am Abend vor dem Schlafen aufs Handy schauen?","am besten gar nicht in der letzten Stunde",["bis man einschläft","die ganze Nacht","egal"]]];
const DIG_A = [
 ["Was ist ein Algorithmus?","eine genaue Schritt-für-Schritt-Anleitung",["ein Computerspiel","ein Virus","ein Bildschirm"]],
 ["Was ist eine Schleife in einem Programm?","eine Anweisung, die wiederholt wird",["ein Fehler","eine Pause","ein Bild"]],
 ["Was ist eine Bedingung („wenn – dann“)?","Ein Schritt passiert nur, wenn etwas zutrifft.",["Ein Schritt passiert immer.","Das Programm endet.","Eine Wiederholung."]],
 ["Wie heißt eine bekannte Programmiersprache mit Blöcken für Kinder?","Scratch",["Excel","Word","PowerPoint"]],
 ["Ein Roboter soll ein Quadrat fahren: „4-mal: 10 Schritte, dann 90° drehen“. Wie viele Schritte fährt er insgesamt?","40",["10","14","90"]],
 ["Was ist ein Bug?","ein Fehler im Programm",["ein Käfer im Gehäuse","ein Spiel","ein Update"]],
 ["Was ist Debuggen?","Fehler suchen und beheben",["Daten löschen","Programm verkaufen","Computer reinigen"]],
 ["Wie viele Zustände kennt ein Bit?","2 (0 und 1)",["10","1","unendlich viele"]],
 ["Wie viele Bit hat ein Byte?","8",["2","10","100"]],
 ["Was macht eine Suchmaschine?","Sie findet Webseiten zu Suchbegriffen.",["Sie repariert den PC.","Sie schreibt Texte.","Sie lädt Akkus."]],
 ["Was ist KI (künstliche Intelligenz)?","Computerprogramme, die aus Daten lernen und Aufgaben lösen",["ein Roboter mit Gefühlen","ein Virus","eine Spielkonsole"]],
 ["Darf man KI-Antworten immer glauben?","Nein, sie können falsch sein – nachprüfen!",["Ja, immer","Ja, wenn sie lang sind","Nur am Abend"]]];

/* ================= KREATIV UND PRAXIS ================= */
const MUSIK5 = [
 ["Wie viele Linien hat ein Notensystem?","5",["4","6","3"]],["Wie viele Viertelnoten passen in eine ganze Note?","4",["2","3","8"]],
 ["Was bedeutet „forte“?","laut",["leise","schnell","langsam"]],["Was bedeutet „piano“?","leise",["laut","schnell","hoch"]],
 ["Was bedeutet ein Dreivierteltakt?","drei Viertelschläge pro Takt",["vier Schläge pro Takt","drei ganze Noten","zwei Schläge"]],
 ["Welcher Tanz steht im Dreivierteltakt?","Walzer",["Marsch","Rap","Polka"]],
 ["Zu welcher Instrumentengruppe gehört die Klarinette?","Holzblasinstrumente",["Blechblasinstrumente","Streichinstrumente","Schlaginstrumente"]],
 ["Zu welcher Gruppe gehört die Trompete?","Blechblasinstrumente",["Holzblasinstrumente","Streichinstrumente","Tasteninstrumente"]],
 ["Welches ist das größte Streichinstrument im Orchester?","Kontrabass",["Geige","Bratsche","Cello-Piccolo"]],
 ["Wer leitet ein Orchester?","Dirigent oder Dirigentin",["Komponist","Solist","Intendant"]],
 ["Wo wurde Mozart geboren?","Salzburg",["Wien","Bonn","Linz"]],["Welcher Komponist wurde taub und komponierte trotzdem weiter?","Ludwig van Beethoven",["Mozart","Haydn","Schubert"]],
 ["Wie heißt das berühmte Neujahrskonzert-Orchester aus Wien?","Wiener Philharmoniker",["Wiener Sängerknaben","Berliner Philharmoniker","Wiener Linien"]],
 ["Was ist eine Tonleiter?","eine Folge von Tönen, Schritt für Schritt aufwärts oder abwärts",["ein Instrument","ein Notenschlüssel","eine Pause"]]];
const KUNST5 = [
 ["Was sind die Grundfarben im Farbkreis (Malerei)?","Rot, Gelb, Blau",["Rot, Grün, Blau","Schwarz, Weiß, Grau","Orange, Grün, Violett"]],
 ["Was ist die Komplementärfarbe von Blau?","Orange",["Grün","Violett","Gelb"]],
 ["Was ist ein Stillleben?","ein Bild von Gegenständen wie Obst oder Blumen",["ein Porträt","eine Landschaft","ein Film"]],
 ["Was ist ein Selbstporträt?","ein Bild, das der Künstler von sich selbst malt",["ein Foto vom Haus","ein Bild vom Haustier","eine Skulptur aus Holz"]],
 ["Wer malte „Der Kuss“ (im Belvedere in Wien)?","Gustav Klimt",["Egon Schiele","Pablo Picasso","Vincent van Gogh"]],
 ["Wer gestaltete das bunte Hundertwasserhaus in Wien?","Friedensreich Hundertwasser",["Gustav Klimt","Otto Wagner","Leonardo da Vinci"]],
 ["Was ist eine Collage?","ein Bild aus aufgeklebten Materialien",["eine Bleistiftzeichnung","ein Ölgemälde","ein Lied"]],
 ["Was bedeutet Perspektive?","Räumliche Darstellung: hinten kleiner, vorne größer",["nur flach malen","nur Farben mischen","etwas spiegeln"]],
 ["Was sind kalte Farben?","Blau, Grün, Türkis",["Rot, Orange, Gelb","Braun, Beige","Schwarz, Weiß"]],
 ["Wer malte die „Mona Lisa“?","Leonardo da Vinci",["Michelangelo","Rembrandt","Klimt"]]];
const TECHNIK5 = [
 ["Womit schneidet man Holz gerade?","mit einer Säge",["mit einer Schere","mit dem Hammer","mit der Feile"]],
 ["Was macht man mit einer Feile?","Kanten glätten",["Nägel einschlagen","Holz kleben","Löcher bohren"]],
 ["Was gehört zur Sicherheit beim Werken?","Schutzbrille und lange Haare zusammenbinden",["Flip-Flops","offene Haare","Essen an der Werkbank"]],
 ["Aus welchem Rohstoff wird Papier gemacht?","Holz",["Erdöl","Sand","Metall"]],
 ["Aus welchem Rohstoff wird Glas gemacht?","Sand",["Holz","Wolle","Erdöl"]],
 ["Was ist ein Hebel?","eine Stange, mit der man mit wenig Kraft viel bewegt",["ein Kleber","eine Schraube","ein Stoff"]],
 ["Was bedeutet „nachhaltiges Design“?","Dinge lange nutzbar, reparierbar und recycelbar machen",["möglichst billig","nur bunt","nur einmal benutzbar"]],
 ["Womit näht man von Hand?","Nadel und Faden",["Hammer und Nagel","Säge","Lineal"]],
 ["Was ist eine Brücke stabiler: aus Dreiecken oder Vierecken (Fachwerk)?","aus Dreiecken",["aus Vierecken","gleich","aus Kreisen"]],
 ["Was macht man beim Upcycling?","Aus Altem etwas Neues, Wertvolles herstellen",["Müll verbrennen","Neues wegwerfen","nur kaufen"]]];
const SPORT5 = [
 ["Warum wärmt man sich vor dem Sport auf?","damit Muskeln und Gelenke vorbereitet sind und man sich nicht verletzt",["damit man müde wird","weil es Pflicht ist und nichts bringt","um Zeit zu sparen"]],
 ["Wie viele Spieler hat eine Fußballmannschaft auf dem Feld?","11",["6","9","7"]],
 ["Wie viele Spieler hat eine Volleyballmannschaft auf dem Feld?","6",["5","11","7"]],
 ["Was ist Fair Play?","sich an Regeln halten und den Gegner respektieren",["um jeden Preis gewinnen","foulen, wenn es keiner sieht","schreien"]],
 ["Wie lange sollten Kinder sich laut Empfehlung täglich bewegen?","mindestens 60 Minuten",["5 Minuten","nur am Wochenende","3 Stunden jeden Tag Pflicht"]],
 ["Was misst man mit dem Puls?","wie oft das Herz pro Minute schlägt",["die Körpertemperatur","die Größe","die Muskelkraft"]],
 ["Was gehört zu einer gesunden Sportjause?","Obst, Vollkornbrot, Wasser",["Chips und Limo","Schokolade allein","Energy-Drink"]],
 ["Welche Sportart wird in Österreich im Winter besonders betrieben?","Skifahren",["Surfen","Baseball","Kricket"]],
 ["Was macht man beim Cool-down?","locker auslaufen und dehnen",["sofort sprinten","schwere Gewichte heben","gar nichts"]],
 ["Wie heißt die Disziplin mit Laufen, Springen und Werfen?","Leichtathletik",["Turnen","Schwimmen","Ballspiele"]]];
const ESSEN5 = [
 ["Was steht ganz unten in der Ernährungspyramide?","Getränke (Wasser)",["Süßigkeiten","Fleisch","Öl"]],
 ["Wie viele Portionen Obst und Gemüse am Tag werden empfohlen?","5",["1","10","0"]],
 ["Warum wäscht man sich vor dem Kochen die Hände?","damit keine Keime ins Essen kommen",["damit die Hände warm werden","für den Geschmack","das ist unnötig"]],
 ["Was bedeutet „saisonal“?","Obst und Gemüse dann essen, wenn es bei uns wächst",["nur im Winter essen","nur Tiefkühlware","nur Importware"]],
 ["Was ist Lebensmittelverschwendung?","Essen wegwerfen, das noch gut ist",["Reste einfrieren","Einkaufsliste schreiben","Teilen"]],
 ["Was bedeutet das Mindesthaltbarkeitsdatum?","bis dahin ist es sicher gut – oft auch danach noch",["danach ist es sofort giftig","das Herstellungsdatum","der Preis"]]];

const DATA = [
{id:"mathe", name:"Mathematik", short:["Mathematik"], hours:"4 Wochenstunden", note:NOTE, books:[],
 tb:[
  {id:"zahlen", title:"Natürliche Zahlen", items:[
    "Große Zahlen (Millionen, Milliarden) lesen, schreiben und runden",
    "Zahlenstrahl und Stellenwertsystem",
    "Römische Zahlen",
    "Zahlen vergleichen und ordnen"],
   tip:"Große Zahlen aus Nachrichten (Einwohner, Entfernungen) runden und vergleichen.",
   pool:[g5Stelle, g5Runden, g5Zahlwort, g5Roemisch, g5Zahlenstrahl]},
  {id:"rechnen", title:"Rechnen mit natürlichen Zahlen", items:[
    "Rechenregeln: Klammer vor Punkt vor Strich",
    "Schriftlich multiplizieren und dividieren (zweistellig)",
    "Fachbegriffe: Summe, Differenz, Produkt, Quotient",
    "Potenzen als Kurzschreibweise",
    "Einfache Gleichungen mit Variablen"],
   tip:"Vor jeder schriftlichen Rechnung überschlagen – passt das Ergebnis ungefähr?",
   pool:[g5Regel, g5Schriftlich, g5Fachwort, g5Potenz, g5Variable]},
  {id:"teilbar", title:"Teilbarkeit", items:[
    "Teilbarkeitsregeln für 2, 3, 4, 5, 9, 10",
    "Teiler und Vielfache",
    "Primzahlen"],
   tip:"Ein Primzahlsieb bis 100 selbst anlegen (Sieb des Eratosthenes).",
   pool:[g5Teilbar, g5Ziffernsumme, g5Teiler, g5Prim, g5Vielfache]},
  {id:"dezimal", title:"Dezimalzahlen", items:[
    "Dezimalzahlen lesen, vergleichen und runden",
    "Addieren und subtrahieren",
    "Multiplizieren und dividieren mit 10, 100, 1 000",
    "Multiplizieren mit einer natürlichen Zahl"],
   tip:"Kassenzettel nachrechnen – Komma unter Komma!",
   pool:[g5DezPlus, g5DezMinus, g5Dez10, g5DezVergl, g5DezMal, g5DezRunden]},
  {id:"brueche", title:"Brüche (Einstieg)", items:[
    "Bruchteile von Größen und Mengen",
    "Brüche und Dezimalzahlen",
    "Kürzen und Erweitern",
    "Prozent als Hundertstel"],
   tip:"Rezepte halbieren oder verdoppeln – so werden Brüche praktisch.",
   pool:[g5BruchVon, g5BruchDez, g5BruchKuerz, g5BruchProzent]},
  {id:"groessen", title:"Größen und Sachaufgaben", items:[
    "Längen, Massen, Flächen- und Raummaße umwandeln",
    "Zeitspannen berechnen",
    "Maßstab",
    "Mehrschrittige Sachaufgaben"],
   tip:"Mit Maßband und Küchenwaage zu Hause schätzen und nachmessen.",
   pool:[g5Groesse, g5Zeitspanne, g5Massstab, g5Sach]},
  {id:"geo", title:"Geometrie", items:[
    "Strecke, Strahl, Gerade; parallel und normal",
    "Winkel messen, zeichnen und benennen",
    "Rechteck und Quadrat: Umfang und Flächeninhalt",
    "Quader und Würfel: Netz, Oberfläche, Volumen",
    "Koordinatensystem"],
   tip:"Ein Würfelnetz basteln und daraus einen Würfel falten.",
   pool:[g5Winkelart, g5RechteckU, g5Quader, g5Koord].concat(vier(GEO5))}
 ]},
{id:"deutsch", name:"Deutsch", short:["Deutsch"], hours:"4 Wochenstunden", note:NOTE, books:[],
 tb:[
  {id:"lesen", title:"Lesen", items:[
    "Sach- und Gebrauchstexte verstehen",
    "Erzählende Texte, Sagen, Fabeln und Gedichte",
    "Informationen aus Texten, Tabellen und Grafiken entnehmen",
    "Ein Buch vorstellen"],
   tip:"Jede Woche ein Kapitel lesen und in fünf Sätzen zusammenfassen.",
   sets:[
    {txt:"Der Basilisk von Wien (Sage): Im Jahr 1212 wollte ein Bäckerlehrling in der Schönlaterngasse Wasser aus dem Brunnen holen. Doch aus der Tiefe stieg ein fürchterlicher Gestank auf, und am Grund glitzerte etwas. Ein mutiger Geselle ließ sich hinab und sah ein Ungeheuer: halb Hahn, halb Kröte, mit einer Krone auf dem Kopf – einen Basilisken. Ein kluger Mann wusste Rat: Der Basilisk sterbe, wenn er sein eigenes Spiegelbild sehe. Man ließ also einen Spiegel in den Brunnen hinab. Das Untier erblickte sich selbst, zerplatzte vor Wut und wurde zu Stein. Der Brunnen wurde zugeschüttet. Noch heute erinnert ein Steinbild am Haus Schönlaterngasse 7 an die Sage.",
     qs:[MC("Um welche Textsorte handelt es sich?","Sage",["Fabel","Bericht","Gedicht"],"Eine Sage spielt an einem echten Ort und hat oft einen wahren Kern."),
      MC("In welcher Gasse spielt die Geschichte?","Schönlaterngasse",["Kärntner Straße","Mariahilfer Straße","Ringstraße"],"Schönlaterngasse."),
      MC("Wie sah der Basilisk aus?","halb Hahn, halb Kröte, mit Krone",["wie ein Drache mit Flügeln","wie eine riesige Schlange","wie ein Löwe"],"Halb Hahn, halb Kröte, mit einer Krone."),
      MC("Wie wurde der Basilisk besiegt?","mit einem Spiegel",["mit einem Schwert","mit Feuer","mit Wasser"],"Er sah sein Spiegelbild."),
      MC("Woran erinnert heute noch etwas?","ein Steinbild am Haus Schönlaterngasse 7",["ein Denkmal im Prater","ein Brunnen am Stephansplatz","ein Museum in Graz"],"Steinbild am Haus Nr. 7.")]},
    {txt:"Plastik im Meer: Jedes Jahr gelangen Millionen Tonnen Plastik in die Ozeane. Ein großer Teil kommt über Flüsse ins Meer. Plastik zerfällt sehr langsam – eine Plastikflasche braucht etwa 450 Jahre. Dabei zerbricht sie in winzige Teilchen, das Mikroplastik. Fische, Schildkröten und Seevögel halten Plastikteile oft für Nahrung. Sie können daran sterben. Über die Nahrungskette kann Mikroplastik sogar wieder bei uns Menschen landen. Jede und jeder kann helfen: Mehrwegflaschen benutzen, Stoffsackerl verwenden und Müll richtig trennen.",
     qs:[MC("Wie kommt viel Plastik ins Meer?","über Flüsse",["durch Regen aus den Wolken","durch Fische","durch Vulkane"],"Ein großer Teil kommt über Flüsse."),
      MC("Wie lange braucht eine Plastikflasche ungefähr, um zu zerfallen?","etwa 450 Jahre",["etwa 4 Jahre","etwa 45 Jahre","etwa 4 500 Jahre"],"Etwa 450 Jahre."),
      MC("Was ist Mikroplastik?","winzige Plastikteilchen",["eine Plastikart für Mikrowellen","ein Mikroskop aus Plastik","Plastik aus Pflanzen"],"Winzige Teilchen, in die Plastik zerbricht."),
      MC("Warum sterben Tiere an Plastik?","Sie halten es für Nahrung.",["Sie spielen damit.","Sie bauen Nester daraus und frieren.","Plastik ist heiß."],"Sie fressen es."),
      MC("Was ist die Absicht des Textes?","informieren und zum Umweltschutz aufrufen",["unterhalten mit einer erfundenen Geschichte","Werbung für Plastik machen","ein Rezept erklären"],"Sachtext mit einem Aufruf am Schluss.")]},
    {txt:"Der Löwe und die Maus (Fabel nach Äsop): Ein Löwe schlief im Schatten. Eine Maus lief über seine Nase und weckte ihn. Wütend packte der Löwe die Maus. „Bitte lass mich frei“, flehte sie, „vielleicht kann ich dir eines Tages helfen!“ Der Löwe lachte über die kleine Maus, ließ sie aber laufen. Wenige Tage später verfing sich der Löwe in einem Netz von Jägern. Er brüllte laut. Die Maus hörte ihn, kam herbei und nagte die Seile durch. So war der Löwe frei. „Siehst du“, sagte die Maus, „auch eine kleine Maus kann einem großen Löwen helfen.“",
     qs:[MC("Warum ist der Löwe zuerst wütend?","Die Maus hat ihn geweckt.",["Die Maus hat sein Essen gestohlen.","Er hat Hunger.","Die Jäger kommen."],"Sie lief über seine Nase und weckte ihn."),
      MC("Warum lacht der Löwe?","Er glaubt nicht, dass eine kleine Maus ihm helfen kann.",["Die Maus erzählt einen Witz.","Er ist glücklich.","Er kitzelt."],"Er nimmt sie nicht ernst."),
      MC("Wie hilft die Maus dem Löwen?","Sie nagt die Seile des Netzes durch.",["Sie ruft andere Löwen.","Sie verjagt die Jäger.","Sie bringt Wasser."],"Sie nagt die Seile durch."),
      MC("Was ist die Lehre der Fabel?","Auch Kleine und Schwache können Großen helfen.",["Löwen sind gefährlich.","Mäuse sind schneller als Löwen.","Man soll nie schlafen."],"Die Maus sagt es am Ende selbst."),
      MC("Woran erkennt man eine Fabel?","Tiere sprechen und handeln wie Menschen, am Ende steht eine Lehre.",["Sie spielt in einer echten Stadt.","Sie reimt sich.","Sie hat ein Inhaltsverzeichnis."],"Typisch für Fabeln.")]}
   ]},
  {id:"schreiben", title:"Schreiben", items:[
    "Erzählen: Erlebniserzählung, Fantasiegeschichte",
    "Beschreiben: Person, Gegenstand, Weg, Vorgang",
    "Berichten (W-Fragen)",
    "Formelle und persönliche Briefe, E-Mails",
    "Texte planen und überarbeiten"],
   tip:"Eine Checkliste zum Überarbeiten verwenden: Zeitform, Satzanfänge, treffende Verben, Rechtschreibung.",
   pool:vier(TEXT5).concat([gSatzart])},
  {id:"rechtschreibung", title:"Rechtschreibung und Zeichensetzung", items:[
    "s, ss, ß",
    "das und dass",
    "Groß- und Kleinschreibung (Nominalisierung)",
    "Komma bei Aufzählungen und Nebensätzen",
    "Mit dem Wörterbuch arbeiten"],
   tip:"Eine eigene Fehlerkartei führen und jede Woche wiederholen.",
   pool:vier(RS5)},
  {id:"grammatik", title:"Sprachbetrachtung", items:[
    "Wortarten (auch Adverb, Konjunktion, Präposition)",
    "Die sechs Zeitformen und Stammformen",
    "Satzglieder: Subjekt, Prädikat, Objekte, Adverbiale",
    "Satzarten",
    "Steigerung der Adjektive"],
   tip:"Sätze auf Streifen schreiben, zerschneiden und umstellen – so findet man Satzglieder.",
   pool:[gWa5, gZf5, gStamm, gL(SG5), gSatzart, gKompar]}
 ]},
{id:"englisch", name:"Englisch", short:["Englisch"], hours:"4 Wochenstunden", note:NOTE, books:[],
 tb:[
  {id:"hoeren", title:"Hören und Sprechen", items:[
    "Sich und andere vorstellen",
    "Über Familie, Schule, Hobbys und Tagesablauf sprechen",
    "Nach dem Weg, der Uhrzeit und Preisen fragen",
    "Classroom phrases"],
   tip:"Jeden Tag fünf Minuten Englisch reden – z. B. beim Abendessen „English only“.",
   pool:[gEnSatz5, gEnSatz5r, gEnDe, gEnEn]},
  {id:"grammatik-e", title:"Grammatik", items:[
    "to be, have got, can",
    "Present simple (mit do/does)",
    "Present progressive",
    "Plural, a/an, Possessivbegleiter",
    "Fragewörter, there is / there are"],
   tip:"Eigene Beispielsätze zu jeder Regel ins Heft schreiben.",
   pool:vier(EN5_G)},
  {id:"wortschatz", title:"Wortschatz", items:[
    "Familie, Haus und Schule",
    "Essen, Kleidung und Wetter",
    "Tiere und Freizeit",
    "Zahlen, Datum und Uhrzeit"],
   tip:"Vokabelkarten: drei Fächer – neu, fast gekonnt, sicher.",
   pool:[gEnDe, gEnEn, gEnSatz5, gEnSatz5r]}
 ]},
{id:"geografie", name:"Geografie und wirtschaftliche Bildung", short:["Geografie"], hours:"2 Wochenstunden", note:NOTE, books:[],
 tb:[
  {id:"erde", title:"Die Erde", items:[
    "Kontinente und Ozeane",
    "Globus, Gradnetz, Äquator",
    "Tag und Nacht, Jahreszeiten"],
   tip:"Eine Weltkarte ohne Beschriftung ausdrucken und Kontinente und Ozeane eintragen.",
   pool:vier(ERDE)},
  {id:"karten", title:"Karten und Orientierung", items:[
    "Maßstab und Legende",
    "Physische und politische Karten",
    "Atlas, digitale Karten und GPS"],
   tip:"Den eigenen Schulweg in einer digitalen Karte suchen und mit dem Maßstab die Länge schätzen.",
   pool:vier(KARTE).concat([g5Massstab])},
  {id:"zonen", title:"Leben in verschiedenen Landschaften", items:[
    "Klimazonen der Erde",
    "Regenwald, Wüste, Savanne, Tundra",
    "Wie Menschen und Tiere sich anpassen",
    "Wetter und Klima"],
   tip:"Ein Plakat zu einem Lebensraum gestalten: Klima, Tiere, Pflanzen, Menschen.",
   pool:vier(ZONEN)},
  {id:"versorgung", title:"Versorgung und Wirtschaft", items:[
    "Grundbedürfnisse",
    "Landwirtschaft in Österreich",
    "Woher unsere Lebensmittel kommen",
    "Bewusst einkaufen, Taschengeld planen"],
   tip:"Beim Einkaufen die Herkunftsländer auf den Etiketten notieren.",
   pool:vier(VERSORG)}
 ]},
{id:"biologie", name:"Biologie und Umweltbildung", short:["Biologie"], hours:"2 Wochenstunden", note:NOTE, books:[],
 tb:[
  {id:"wirbeltiere", title:"Wirbeltiere", items:[
    "Die fünf Wirbeltierklassen und ihre Merkmale",
    "Haustiere und Nutztiere",
    "Angepasstheit an den Lebensraum",
    "Gleichwarm und wechselwarm"],
   tip:"Im Tiergarten Schönbrunn je ein Tier jeder Wirbeltierklasse suchen und beschreiben.",
   pool:[gTierkl, gMerkmal, gL(BIO.slice(0,5)), gL(BIO.slice(5,10))]},
  {id:"pflanzen", title:"Pflanzen", items:[
    "Aufbau einer Blütenpflanze",
    "Blüte, Bestäubung und Frucht",
    "Fotosynthese",
    "Frühblüher und Bäume"],
   tip:"Ein Herbarium anlegen: Pflanzen pressen und beschriften.",
   pool:[gL(BIO.slice(10,13)), gL(BIO.slice(13,16)), gL(BIO.slice(16,18)), gL(BIO.slice(18))]},
  {id:"mensch", title:"Der Mensch", items:[
    "Skelett und Muskeln",
    "Verdauung und Ernährung",
    "Herz und Blutkreislauf",
    "Pubertät"],
   tip:"Ein Ernährungstagebuch für eine Woche führen.",
   pool:vier(MENSCH5)},
  {id:"lebensraum", title:"Lebensraum Wald und Umwelt", items:[
    "Stockwerke des Waldes",
    "Nahrungsketten",
    "Schutz von Tieren und Pflanzen"],
   tip:"Einen Waldspaziergang machen und Tiere und Pflanzen der Stockwerke notieren.",
   pool:vier(WALD5)}
 ]},
{id:"digital", name:"Digitale Grundbildung", short:["Digitale","Grundbildung"], hours:"1 Wochenstunde", note:NOTE, books:[],
 tb:[
  {id:"geraete", title:"Geräte und Dateien", items:[
    "Hardware und Software",
    "Ein- und Ausgabegeräte",
    "Dateien und Ordner organisieren",
    "Tastenkürzel"],
   tip:"Den eigenen Schulordner am Computer sinnvoll mit Unterordnern sortieren.",
   pool:vier(DIG_G)},
  {id:"sicherheit", title:"Sicher im Internet", items:[
    "Sichere Passwörter",
    "Persönliche Daten schützen",
    "Phishing, Fake News und Cybermobbing erkennen",
    "Bildrechte und Fairness online"],
   tip:"Gemeinsam die Privatsphäre-Einstellungen der genutzten Apps durchgehen.",
   pool:vier(DIG_S)},
  {id:"algorithmen", title:"Denken wie ein Computer", items:[
    "Algorithmen und Anleitungen",
    "Schleifen und Bedingungen",
    "Erste Programme (z. B. Scratch)",
    "Künstliche Intelligenz kritisch nutzen"],
   tip:"Ein kleines Spiel in Scratch programmieren.",
   pool:vier(DIG_A)}
 ]},
{id:"kreativ", name:"Kreativ und Praxis", short:["Kreativ &","Praxis"], note:NOTE, books:[],
 tb:[
  {id:"musik", title:"Musik", items:[
    "Notenwerte, Takt und Tonleiter",
    "Instrumentengruppen des Orchesters",
    "Österreichische Komponisten",
    "Lieder singen und begleiten"],
   tip:"Ein Konzert (auch online) hören und die Instrumente heraushören.",
   pool:vier(MUSIK5)},
  {id:"kunst", title:"Kunst und Gestaltung", items:[
    "Farbkreis und Komplementärfarben",
    "Perspektive",
    "Bildgattungen: Porträt, Landschaft, Stillleben",
    "Österreichische Künstler"],
   tip:"Im Belvedere oder Leopold Museum ein Bild aussuchen und nachgestalten.",
   pool:vier(KUNST5)},
  {id:"technik", title:"Technik und Design", items:[
    "Werkzeuge sicher verwenden",
    "Materialien und Rohstoffe",
    "Einfache Konstruktionen",
    "Nachhaltig gestalten, Upcycling"],
   tip:"Aus Verpackungsmaterial etwas Nützliches bauen (z. B. Stiftehalter).",
   pool:vier(TECHNIK5)},
  {id:"sport", title:"Bewegung, Sport und Ernährung", items:[
    "Aufwärmen und Cool-down",
    "Spielregeln und Fair Play",
    "Leichtathletik, Turnen, Ballspiele",
    "Gesunde Ernährung"],
   tip:"Jeden Tag mindestens 60 Minuten bewegen – Radfahren, Laufen, Spielen.",
   pool:[gL(SPORT5.slice(0,5)), gL(SPORT5.slice(5)), gL(ESSEN5.slice(0,3)), gL(ESSEN5.slice(3))]}
 ]},
{id:"orga", name:"Prüfung und Organisation", short:["Prüfung &","Organisation"], orga:true,
 note:"Fristen und Abläufe ändern sich. Alles bei der Bildungsdirektion für Wien und an der Prüfungsschule bestätigen lassen.", books:[],
 tb:[
  {id:"vorher", title:"Vor dem Schuljahr", items:[
    "Häuslichen Unterricht bei der Bildungsdirektion für Wien anzeigen (laut Gesetz vor Beginn des Schuljahres)",
    "Pädagogisches Konzept bzw. groben Lernplan beilegen",
    "Bestätigung der Anzeige aufbewahren",
    "Klären, ob die Prüfung an einer AHS oder Mittelschule abgelegt wird"],
   tip:"Das Formular gibt es auf bildung-wien.gv.at."},
  {id:"pruefung", title:"Externistenprüfung klären", items:[
    "Zulassung zur Externistenprüfung über die Bildungsdirektion beantragen",
    "Prüfungstermin an der Prüfungsschule erfragen",
    "Bei der Prüfungsschule nach Schulbuchliste, Jahresplan und Stoffliste fragen",
    "Klären, welche Fächer geprüft werden (auch Religion, Sport, Kreativfächer)",
    "Prüfungsform erfragen: schriftlich, mündlich, praktisch",
    "Fragen, was bei einer nicht bestandenen Prüfung gilt"],
   tip:"Diese Fragen am besten schriftlich stellen und die Antworten abheften."},
  {id:"alltag", title:"Lernalltag", items:[
    "Wochenplan mit festen Lernzeiten erstellen (mehr Fächer als in der Volksschule!)",
    "Ein Heft oder eine Mappe pro Fach führen",
    "Schulbücher der 1. Klasse besorgen (Schulbuchliste der Prüfungsschule)",
    "Probeprüfung zu Hause machen",
    "Einen Wiederholungsblock vor der Prüfung einplanen"],
   tip:"Lerneinheiten von 30 bis 45 Minuten mit kurzen Pausen funktionieren in diesem Alter gut."}
 ]}
];
