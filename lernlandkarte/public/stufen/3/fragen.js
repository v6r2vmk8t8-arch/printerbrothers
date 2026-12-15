/* 3. Schulstufe (Volksschule) – Hilfsfunktionen und Fragen-Generatoren */
/* ---------- Hilfsfunktionen für Fragen ---------- */
const ri = (a,b) => Math.floor(Math.random()*(b-a+1))+a;
const pick = a => a[ri(0,a.length-1)];
function shuf(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=ri(0,i); const t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
/* Multiple Choice: erste Antwort ist die richtige, die Reihenfolge wird beim Anzeigen gemischt */
const MC = (q,right,wrong,e) => ({q:q,o:[right].concat(wrong),e:e||""});
/* Zahl eintippen */
const NUM = (q,ans,e,u) => ({q:q,n:String(ans),e:e||"",u:u||""});
const uniq = a => a.filter((x,i) => a.indexOf(x)===i);

const NOTE = "Die Quizfragen orientieren sich am üblichen Stoff der 3. Schulstufe, nicht an einzelnen Buchseiten. Bei jedem Versuch kommen andere Fragen. Singen, Zeichnen, Vorlesen und Erzählen lassen sich nicht per Quiz prüfen, dafür gibt es die Tipps.";

/* ---------- Mathematik: Aufgaben mit Zufallszahlen ---------- */
const gGroesser = () => { const a=ri(200,800); let b=a+pick([-90,-9,-10,-1,1,9,10,90]); const w=Math.max(a,b); return MC("Welche Zahl ist größer?", String(w), [String(a===w?b:a)], w+" ist größer, weil sie mehr Hunderter, Zehner oder Einer hat."); };
const gRunden = () => {
  if(Math.random()<.5){ let n; do{ n=ri(101,998); }while(n%10===0||n%10===5); const r=Math.round(n/10)*10; return NUM("Runde "+n+" auf volle Zehner.", r, "Schau auf die Einer: 0 bis 4 abrunden, 5 bis 9 aufrunden."); }
  let n; do{ n=ri(101,998); }while(n%100===50||n%100===0); const r=Math.round(n/100)*100; return NUM("Runde "+n+" auf volle Hunderter.", r, "Schau auf die Zehner: 0 bis 4 abrunden, 5 bis 9 aufrunden.");
};
const gNachbar = () => { const n=ri(11,98)*10+pick([0,9]); return Math.random()<.5 ? NUM("Wie heißt der Nachfolger von "+n+"?", n+1, "Der Nachfolger ist die nächste Zahl: plus 1.") : NUM("Wie heißt der Vorgänger von "+n+"?", n-1, "Der Vorgänger ist die Zahl davor: minus 1."); };
const gStellen = () => { const h=ri(1,9), z=ri(0,9), e=ri(1,9); const n=h*100+z*10+e; return NUM("Welche Ziffer steht in der Zahl "+n+" an der Zehnerstelle?", z, "Von rechts: Einer, Zehner, Hunderter."); };
const gZerlegen = () => { const h=ri(1,9), z=ri(1,9), e=ri(1,9); return NUM(h+" Hunderter, "+z+" Zehner und "+e+" Einer ergeben welche Zahl?", h*100+z*10+e, h+"00 + "+z+"0 + "+e+" = "+(h*100+z*10+e)+"."); };
const gMitte = () => { const s=pick([0,100,200,300,400,500,600,700,800]); const t=s+pick([100,200]); return NUM("Welche Zahl liegt genau in der Mitte zwischen "+s+" und "+t+"?", (s+t)/2, "Die Mitte ist die Hälfte vom Abstand."); };
const gAddK = () => { const a=ri(10,60)*10, b=ri(10,40)*10; return NUM("Rechne im Kopf: "+a+" + "+b, a+b, "Zehner mit Zehnern addieren."); };
const gAddS = () => { const a=ri(120,498), b=ri(120,498); return NUM("Rechne schriftlich: "+a+" + "+b, a+b, "Stellenweise addieren: Einer, Zehner, Hunderter. Übertrag nicht vergessen."); };
const gSub = () => { const a=ri(400,999); const b=ri(111,a-100); return NUM("Rechne: "+a+" − "+b, a-b, "Stellenweise subtrahieren, bei Bedarf entbündeln. Probe: Ergebnis + "+b+" = "+a+"."); };
const gErg = () => { if(Math.random()<.5){ const a=ri(11,89); return NUM("Ergänze auf 100: "+a+" + ? = 100", 100-a, "100 − "+a+" = "+(100-a)+"."); } const a=ri(1,9)*100+ri(0,9)*10; return NUM("Ergänze auf 1000: "+a+" + ? = 1000", 1000-a, "1000 − "+a+" = "+(1000-a)+"."); };
/* Name des Kindes in Textaufgaben (aus dem Profil, sonst "Leo") */
const KNAME = () => { const p=window.LERN_PROFIL; return (p && p.name) || "Leo"; };
const gGeschichte = () => { const a=ri(120,450), b=ri(30,300), n=KNAME(); return Math.random()<.5 ? NUM(n+" hat "+a+" Fußballkarten und bekommt "+b+" dazu. Wie viele Karten sind es jetzt?", a+b, "Dazubekommen heißt plus: "+a+" + "+b+".") : NUM(n+" hat "+(a+b)+" Fußballkarten und verschenkt "+b+". Wie viele Karten bleiben übrig?", a, "Verschenken heißt minus: "+(a+b)+" − "+b+"."); };
const gEinmal = () => { const a=ri(2,10), b=ri(2,10); return NUM("Wie viel ist "+a+" × "+b+"?", a*b, "Das kleine Einmaleins."); };
const gGeteilt = () => { const b=ri(2,10), q=ri(2,10); return NUM("Wie viel ist "+(b*q)+" : "+b+"?", q, "Probe: "+q+" × "+b+" = "+(b*q)+"."); };
const gDoppelt = () => { if(Math.random()<.5){ const x=ri(12,49); return NUM("Wie heißt das Doppelte von "+x+"?", 2*x, "Doppelt heißt mal 2."); } const x=ri(15,49); return NUM("Wie heißt die Hälfte von "+(2*x)+"?", x, "Halbieren heißt durch 2 teilen."); };
const gZehnerMal = () => { if(Math.random()<.5){ const a=ri(2,9)*10, b=ri(2,9); return NUM("Rechne: "+a+" × "+b, a*b, "Erst "+(a/10)+" × "+b+", dann mal 10."); } const a=ri(2,9)*100, b=ri(2,5); return NUM("Rechne: "+a+" × "+b, a*b, "Erst "+(a/100)+" × "+b+", dann mal 100."); };
const gMehrstellig = () => { const a=ri(12,49), b=ri(2,9); return NUM("Rechne: "+a+" × "+b, a*b, "Zerlege: "+Math.floor(a/10)*10+" × "+b+" plus "+(a%10)+" × "+b+"."); };
const gRest = () => { const d=ri(3,9), q=ri(2,9), r=ri(1,d-1); const n=q*d+r; const right=q+" Rest "+r; const w=uniq([q+" Rest "+(r+1<d?r+1:r-1), (q+1)+" Rest "+r, r+" Rest "+q]).filter(x => x!==right); return MC("Wie viel ist "+n+" : "+d+"?", right, w.slice(0,3), q+" × "+d+" = "+(q*d)+", dazu bleibt Rest "+r+"."); };
const gUmkehr = () => { const a=ri(3,9), b=ri(3,9); return NUM(a+" × "+b+" = "+(a*b)+". Wie viel ist "+(a*b)+" : "+b+"?", a, "Geteilt ist die Umkehrung von Mal."); };
const gEuro = () => { const e=ri(1,9), c=pick([10,20,25,30,40,50,60,75,80,90]); return NUM(e+" € "+c+" ct sind wie viele Cent?", e*100+c, e+" € = "+(e*100)+" ct, dazu "+c+" ct."); };
const euro = c => (c/100).toFixed(2).replace(".",",")+" €";
const gWechsel = () => { const pay=pick([500,1000,2000]); const p=ri(2,pay/10-5)*10; return NUM("Das Eis kostet "+euro(p)+". Du zahlst mit "+euro(pay)+". Wie viel Wechselgeld bekommst du in Cent?", pay-p, "Zahlbetrag minus Preis, alles in Cent gerechnet."); };
const gLaenge = () => { const u=pick([["m","cm",100],["cm","mm",10],["km","m",1000],["dm","cm",10]]); const n=ri(2,9); return NUM(n+" "+u[0]+" = ? "+u[1], n*u[2], "1 "+u[0]+" = "+u[2]+" "+u[1]+"."); };
const gGewicht = () => { const u=pick([["kg","g",1000],["dag","g",10]]); const n=ri(2,9); return NUM(n+" "+u[0]+" = ? "+u[1], n*u[2], "1 "+u[0]+" = "+u[2]+" "+u[1]+"."); };
const gHohl = () => { const n=ri(2,9); return NUM(n+" l = ? dl", n*10, "1 Liter sind 10 Deziliter."); };
const gUhr = () => { const h=ri(7,11), m=pick([10,15,20,25,30,35,40,45,50]); return NUM("Die Uhr zeigt "+h+":"+(m<10?"0"+m:m)+". In wie vielen Minuten ist es "+(h+1)+":00?", 60-m, "Eine Stunde hat 60 Minuten: 60 − "+m+"."); };
const gUmfangR = () => { const a=ri(4,9), b=ri(2,a-1); return NUM("Ein Rechteck ist "+a+" cm lang und "+b+" cm breit. Wie groß ist der Umfang in cm?", 2*(a+b), "Alle vier Seiten zusammenzählen: "+a+" + "+b+" + "+a+" + "+b+"."); };
const gUmfangQ = () => { const a=ri(2,12); return NUM("Ein Quadrat hat die Seitenlänge "+a+" cm. Wie groß ist der Umfang in cm?", 4*a, "Ein Quadrat hat vier gleich lange Seiten: 4 × "+a+"."); };
const gMm = () => { const n=ri(2,15); return NUM("Eine Strecke ist "+n+" cm lang. Wie viele Millimeter sind das?", n*10, "1 cm = 10 mm."); };
const gKoerperForm = () => { const o=pick([["Ein Fußball","Kugel"],["Ein Schuhkarton","Quader"],["Eine Konservendose","Zylinder"],["Ein Spielwürfel","Würfel"]]); return MC(o[0]+" hat die Form von …", o[1], ["Kugel","Quader","Zylinder","Würfel"].filter(x => x!==o[1]).slice(0,3), o[0]+" ist ein "+o[1]+"."); };
const gEcken = () => { const o=pick([["ein Dreieck",3],["ein Rechteck",4],["ein Würfel",8]]); return NUM("Wie viele Ecken hat "+o[0]+"?", o[1], "Zähle die Punkte, an denen Kanten zusammenstoßen."); };
const gMalText = () => { const k=ri(18,28), n=ri(2,5); return NUM("In der Klasse sind "+k+" Kinder. Jedes Kind bekommt "+n+" Stifte. Wie viele Stifte sind das?", k*n, k+" × "+n+" rechnen."); };
const gTeilText = () => { const k=ri(3,6), each=ri(4,9); return NUM((k*each)+" Bonbons werden gerecht auf "+k+" Kinder verteilt. Wie viele bekommt jedes Kind?", each, "Gerecht verteilen heißt teilen: "+(k*each)+" : "+k+"."); };
const gZweiSchritt = () => { const h=ri(1,3), s=ri(1,2), x=ri(2,4), y=ri(2,5); return NUM("Ein Heft kostet "+h+" €, ein Stift "+s+" €. Du kaufst "+x+" Hefte und "+y+" Stifte. Wie viel Euro musst du zahlen?", x*h+y*s, "Erst "+x+" × "+h+" und "+y+" × "+s+", dann beide Ergebnisse addieren."); };
const gMuster = () => { const s=pick([2,3,5,10,20,25]); if(Math.random()<.4){ const a=s*ri(5,9); return NUM("Setze die Reihe fort: "+a+", "+(a-s)+", "+(a-2*s)+", "+(a-3*s)+", …", a-4*s, "Die Zahlen werden immer um "+s+" kleiner."); } const a=ri(1,9)*s; return NUM("Setze die Reihe fort: "+a+", "+(a+s)+", "+(a+2*s)+", "+(a+3*s)+", …", a+4*s, "Die Zahlen werden immer um "+s+" größer."); };
const gTabelle = () => { const x=ri(2,9), y=ri(2,9), z=ri(2,9); return NUM("In der Bücherei werden Bücher ausgeliehen: Montag "+x+", Dienstag "+y+", Mittwoch "+z+". Wie viele Bücher sind das zusammen?", x+y+z, "Alle drei Tage addieren."); };
