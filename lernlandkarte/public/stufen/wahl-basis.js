/* Wahlfächer – gemeinsame Bausteine (Französisch, Italienisch, Spanisch, Geometrisches Zeichnen, Ernährung und Haushalt,
   Informatik und Robotik). Braucht ms-basis.js. Die Inhalte stehen in 7/<fach>.js und 8/<fach>.js, Latein hat eigene Dateien.

   WAHLFACH({ id, name, short, hours, note, wozu (Satz auf der Startseite) }, [Thema, …])
   Thema = { id, t: Titel, items, tip,
     s: [Schritt, …]      Station „Verstehen“, Format wie in 5/lernweg.js; daraus entsteht auch „Zum Nachlesen“
     u: [Aufgabe, …]      Station „Ausprobieren“, Format wie ueben in 5/lernweg.js
     q: [Frage, …]        Quiz: [Schritt, Frage, richtig, [falsch, …], Erklärung] oder Z(Schritt, Generator)
     vok: [[Überschrift, Liste], …]   Wortlisten für „Zum Nachlesen“ (freiwillig) } */
window.LERN = window.LERN || {}; window.LERN_WEG = window.LERN_WEG || {};

/* Zufallsfrage mit Schritt / als Übung mit Tipps */
const Z = (s, g) => () => Object.assign(g(), {s:s});
const ZU = (s, g, tipp) => () => { const q=g(), o={s:s, q:q.q, e:q.e, tipp:tipp}; if(q.o) o.o=q.o; else { o.n=q.n; o.u=q.u; o.dec=q.dec; } return o; };
/* Übung: Schritt, Frage, [richtig, falsch …], [Tipps], Lösung, [, Hinweis zu falsch 1 …] */
const UE = (s, q, o, tipp, e, f) => ({s:s, q:q, o:o, tipp:tipp, e:e, f:f});

const WAHLFACH = (f, themen) => {
  const nachlesen = t => t.s.map(s => {
    let h="<h4>"+s.t+"</h4>"+s.html;
    if(Array.isArray(s.wid)){
      const n=s.wid[0], d=s.wid[1];
      if(n==="karten") h+="<table>"+d.w.map(x => "<tr><td><b>"+x[0]+"</b></td><td>"+x[1]+"</td></tr>").join("")+"</table>";
      if(n==="wahl") h+=d.w.map(x => "<p><b>"+x[0]+"</b></p>"+x[1]).join("");
      if(n==="ordne") h+="<ol>"+d.w.map(x => "<li>"+x+"</li>").join("")+"</ol>";
      if(n==="sortier") h+="<table><tr><th>"+d.k.join("</th><th>")+"</th></tr><tr>"+d.k.map((_,i) => "<td>"+d.w.filter(x => x[1]===i).map(x => x[0]).join("<br>")+"</td>").join("")+"</tr></table>";
    }
    if(s.vor) h+='<div class="bsp"><b>'+s.vor.q+"</b><br>"+s.vor.z.join("<br>")+"</div>";
    return h+'<div class="merk">'+s.merk+"</div>";
  }).join("")+(t.vok||[]).map(v => "<h4>"+v[0]+"</h4><table>"+v[1].map(x => "<tr><td><b>"+x[0]+"</b></td><td>"+x[1]+"</td></tr>").join("")+"</table>").join("");
  const io=DATA.findIndex(r => r.orga);
  DATA.splice(io<0 ? DATA.length : io, 0, {id:f.id, name:f.name, short:f.short, wahl:true, wozu:f.wozu, hours:f.hours, note:f.note, books:[],
    tb:themen.map(t => ({id:t.id, title:t.t, items:t.items, tip:t.tip, qn:10,
      pool:t.q.map(x => typeof x==="function" ? x : Object.assign(MC(x[1],x[2],x[3],x[4]||x[2]+"."), {s:x[0]}))}))});
  themen.forEach(t => {
    LERN[f.id+"."+t.id]='<div class="lat">'+nachlesen(t)+"</div>";
    LERN_WEG[f.id+"."+t.id]={schritte:t.s.map(s => ({t:s.t, html:s.html, wid:s.wid, vor:s.vor, merk:s.merk, kurz:s.kurz, frage:s.f})), ueben:t.u};
  });
};
/* Verständnisfrage im Schritt: Frage, [richtig, falsch …], [, Hinweis …], Erklärung */
const F = (q, o, f, e) => ({q:q, o:o, f:f, e:e});

/* ================= Sprachen ================= */
const SPR_NOTE = "Zweite lebende Fremdsprache: im Gymnasium ab der 3. Klasse (statt Latein), in Mittelschulen mit Sprachenschwerpunkt oder als Freigegenstand. Ziel laut Lehrplan: 3. Klasse Niveau A1/A2, 4. Klasse A2. Welche Grammatik wann drankommt, hängt vom Schulbuch ab.";
/* Deutsche Formen: ich, du, er, wir, ihr, sie */
const DEV = {
  sein:"ich bin|du bist|er ist|wir sind|ihr seid|sie sind", haben:"ich habe|du hast|er hat|wir haben|ihr habt|sie haben",
  sprechen:"ich spreche|du sprichst|er spricht|wir sprechen|ihr sprecht|sie sprechen", wohnen:"ich wohne|du wohnst|er wohnt|wir wohnen|ihr wohnt|sie wohnen",
  arbeiten:"ich arbeite|du arbeitest|er arbeitet|wir arbeiten|ihr arbeitet|sie arbeiten", mögen:"ich mag|du magst|er mag|wir mögen|ihr mögt|sie mögen",
  essen:"ich esse|du isst|er isst|wir essen|ihr esst|sie essen", machen:"ich mache|du machst|er macht|wir machen|ihr macht|sie machen",
  gehen:"ich gehe|du gehst|er geht|wir gehen|ihr geht|sie gehen", wollen:"ich will|du willst|er will|wir wollen|ihr wollt|sie wollen",
  können:"ich kann|du kannst|er kann|wir können|ihr könnt|sie können", müssen:"ich muss|du musst|er muss|wir müssen|ihr müsst|sie müssen",
  schreiben:"ich schreibe|du schreibst|er schreibt|wir schreiben|ihr schreibt|sie schreiben", lesen:"ich lese|du liest|er liest|wir lesen|ihr lest|sie lesen",
  schlafen:"ich schlafe|du schläfst|er schläft|wir schlafen|ihr schlaft|sie schlafen", beenden:"ich beende|du beendest|er beendet|wir beenden|ihr beendet|sie beenden",
  warten:"ich warte|du wartest|er wartet|wir warten|ihr wartet|sie warten"
};
/* Verb: Nennform, deutsche Nennform, sechs Formen mit | getrennt (auf Wunsch eigene deutsche Formen) */
const VB = (inf, de, formen, dt) => ({inf:inf, de:de, f:formen.split("|"), d:(dt||DEV[de]).split("|")});
const gVerb = (L, sprache) => () => { const v=pick(L), i=ri(0,5); return MCL("Was heißt „"+v.d[i]+(i===5?" (mehrere)":"")+"“ auf "+sprache+"? ("+v.inf+")", v.f[i], v.f, v.inf+" ("+v.de+"): "+v.f.join(", ")+"."); };
const gVerbDe = L => () => { const v=pick(L), i=ri(0,5); return MCL("Was heißt „"+v.f[i]+"“?", v.d[i], v.d, v.inf+" heißt „"+v.de+"“. "+v.f[i]+" = "+v.d[i]+"."); };
const gWort = L => () => { const t=pick(L); return MCL("Was heißt „"+t[0]+"“ auf Deutsch?", t[1], L.map(x => x[1]), t[0]+" = "+t[1]+"."); };
const gWortF = (L, sprache) => () => { const t=pick(L); return MCL("Was heißt „"+t[1]+"“ auf "+sprache+"?", t[0], L.map(x => x[0]), t[1]+" = "+t[0]+"."); };
/* Zahl hören bzw. lesen und mit Ziffern schreiben; Zahl in Worten auswählen */
const gZahl = (w, von, bis) => () => { const n=ri(von,bis); return NUM("Schreib mit Ziffern: "+w(n), n, w(n)+" = "+n+"."); };
const gZahlW = (w, von, bis) => () => { const n=ri(von,bis), a=[n+1,n+10,n-1,n-10,n+2,n+20].filter(x => x>=0 && x<=100); return MCL("Wie heißt die Zahl "+n+"?", w(n), a.map(w), n+" = "+w(n)+"."); };
const verbTab = (v, w) => "<table><tr><th>"+v.map(x => x.inf+" ("+x.de+")").join("</th><th>")+"</th></tr>"+[0,1,2,3,4,5].map(i => "<tr>"+v.map(x => "<td>"+x.f[i]+"</td>").join("")+"</tr>").join("")+"</table>";
const KARTEN = (l, s, w) => ["karten", {l:l, s:s, w:w}];

/* Zahlen 0 bis 100 in Worten */
const zahlFr = n => {
  const e="zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf".split(" "), z={2:"vingt",3:"trente",4:"quarante",5:"cinquante",6:"soixante"};
  if(n<20) return e[n]; if(n===100) return "cent"; if(n===80) return "quatre-vingts"; if(n>80) return "quatre-vingt-"+e[n-80];
  const k=n>=70?6:Math.floor(n/10), r=n-k*10; return r===0 ? z[k] : z[k]+(r===1||r===11 ? " et " : "-")+e[r];
};
const zahlIt = n => {
  const e="zero uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove".split(" "), z=["","","venti","trenta","quaranta","cinquanta","sessanta","settanta","ottanta","novanta"];
  if(n<20) return e[n]; if(n===100) return "cento"; const k=z[Math.floor(n/10)], r=n%10;
  return r===0 ? k : r===1||r===8 ? k.slice(0,-1)+e[r] : r===3 ? k+"tré" : k+e[r];
};
const zahlEs = n => {
  const e="cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve".split(" "), z=["","","","treinta","cuarenta","cincuenta","sesenta","setenta","ochenta","noventa"];
  if(n<30) return e[n]; if(n===100) return "cien"; return z[Math.floor(n/10)]+(n%10 ? " y "+e[n%10] : "");
};
