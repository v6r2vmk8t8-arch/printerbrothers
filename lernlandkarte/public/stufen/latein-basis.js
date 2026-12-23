/* Latein (Wahlfach im Gymnasium) – gemeinsame Bausteine für die 7. und 8. Schulstufe.
   Braucht ms-basis.js. Formen von Nomen und Verben werden nach den Regeln gebildet (latNomen, latVerb),
   daraus entstehen immer neue Quizfragen. Die Themen stehen in 7/latein.js und 8/latein.js.
   LATEIN(themen) fügt das Fach vor „Prüfung und Organisation“ in DATA ein; "wahl: true" heißt:
   Die Galaxie erscheint erst, wenn das Kind (oder die Eltern) Latein einschaltet (app.js, wahlfach…). */
const LAT_NOTE = "Latein ist im Gymnasium ein Wahlpflichtfach: ab der 3. Klasse Latein oder eine zweite lebende Fremdsprache. Welche Grammatik wann drankommt, hängt stark vom Schulbuch ab. Verbindlich sind der Lehrplan und die Vorgaben der Prüfungsschule.";
const LATEIN = (std, tb) => {
  const io = DATA.findIndex(r => r.orga);
  DATA.splice(io<0 ? DATA.length : io, 0, {id:"latein", name:"Latein", short:["Latein"], wahl:true, hours:std, note:LAT_NOTE, books:[], tb:tb});
};
/* Thema mit gemischtem Fragentopf: Wissensfragen (Liste) und Zufallsfragen (Funktionen), immer 10 Fragen */
const LT = (id, title, items, tip, L, gens) => ({id:id, title:title, items:items, tip:tip, pool:L2Q(L).concat(gens||[]), qn:10});

/* ================= Nomen ================= */
const LAT_FALL = ["Nominativ","Genitiv","Dativ","Akkusativ","Ablativ"];
/* k = Deklination, n = Nominativ, s = Stamm, g = Geschlecht (m/f/n), i = Genitiv Plural auf -ium */
function latNomen(w){
  const s=w.s, n=w.g==="n";
  const E = {
    a: [["a","ae","ae","am","a"],["ae","arum","is","as","is"]],
    o: n ? [["um","i","o","um","o"],["a","orum","is","a","is"]] : [["us","i","o","um","o"],["i","orum","is","os","is"]],
    k: n ? [["","is","i","","e"],["a","um","ibus","a","ibus"]] : [["","is","i","em","e"],["es","um","ibus","es","ibus"]],
    u: [["us","us","ui","um","u"],["us","uum","ibus","us","ibus"]],
    e: [["es","ei","ei","em","e"],["es","erum","ebus","es","ebus"]]
  }[w.k];
  const f = E.map(z => z.map(x => s+x));
  f[0][0]=w.n; if(w.k==="k" && n) f[0][3]=w.n; if(w.i) f[1][1]=s+"ium";
  return f;   /* [Singular, Plural][Fall 0–4] */
}
const LN = (k,n,s,g,de,i) => ({k:k,n:n,s:s,g:g,de:de,i:i});
const LAT_A = [LN("a","puella","puell","f","das Mädchen"),LN("a","amica","amic","f","die Freundin"),LN("a","silva","silv","f","der Wald"),LN("a","insula","insul","f","die Insel"),LN("a","domina","domin","f","die Herrin"),LN("a","porta","port","f","das Tor"),LN("a","epistula","epistul","f","der Brief")];
const LAT_O = [LN("o","amicus","amic","m","der Freund"),LN("o","servus","serv","m","der Sklave"),LN("o","dominus","domin","m","der Herr"),LN("o","hortus","hort","m","der Garten"),LN("o","puer","puer","m","der Bub"),LN("o","magister","magistr","m","der Lehrer"),LN("o","ager","agr","m","das Feld"),
  LN("o","templum","templ","n","der Tempel"),LN("o","donum","don","n","das Geschenk"),LN("o","verbum","verb","n","das Wort"),LN("o","bellum","bell","n","der Krieg")];
const LAT_K = [LN("k","rex","reg","m","der König"),LN("k","miles","milit","m","der Soldat"),LN("k","mater","matr","f","die Mutter"),LN("k","pater","patr","m","der Vater"),LN("k","homo","homin","m","der Mensch"),LN("k","vox","voc","f","die Stimme"),LN("k","uxor","uxor","f","die Ehefrau"),
  LN("k","consul","consul","m","der Konsul"),LN("k","urbs","urb","f","die Stadt",true),LN("k","nomen","nomin","n","der Name"),LN("k","corpus","corpor","n","der Körper"),LN("k","tempus","tempor","n","die Zeit"),LN("k","flumen","flumin","n","der Fluss")];
const LAT_UE = [LN("u","exercitus","exercit","m","das Heer"),LN("u","manus","man","f","die Hand"),LN("u","portus","port","m","der Hafen"),LN("u","senatus","senat","m","der Senat"),LN("e","res","r","f","die Sache"),LN("e","dies","di","m","der Tag"),LN("e","spes","sp","f","die Hoffnung")];
const LAT_NUMERUS = ["Singular","Plural"];
/* „Bilde die Form“: falsche Antworten sind andere Formen desselben Wortes */
const gLatForm = L => () => {
  const w=pick(L), f=latNomen(w), ein=(w.n==="senatus"||w.n==="spes"), nu=ein?0:ri(0,1), fa=ri(1,4), r=f[nu][fa];
  return MCL("Bilde den "+LAT_FALL[fa]+" "+LAT_NUMERUS[nu]+" von "+w.n+" ("+w.de+").", r, f[0].concat(f[1]), w.n+", Genitiv "+f[0][1]+": Der "+LAT_FALL[fa]+" "+LAT_NUMERUS[nu]+" heißt "+r+".");
};
/* „Bestimme die Form“: nur Formen, die im ganzen Wort genau einmal vorkommen */
const gLatBest = L => () => {
  let w,f,c;
  do { w=pick(L); f=latNomen(w); c=[]; const alle=f[0].concat(f[1]); f.forEach((z,nu) => z.forEach((x,fa) => { if(alle.filter(y => y===x).length===1 && !(nu===0&&fa===0)) c.push([x,LAT_FALL[fa]+" "+LAT_NUMERUS[nu]]); })); } while(!c.length || w.n==="senatus" || w.n==="spes");
  const t=pick(c), alleF=[]; LAT_NUMERUS.forEach(n => LAT_FALL.forEach(x => alleF.push(x+" "+n)));
  return MCL("Welche Form von "+w.n+" ("+w.de+") ist „"+t[0]+"“?", t[1], alleF, t[0]+" ist "+t[1]+".");
};

/* ================= Verben ================= */
/* k: a, e, i, k (konsonantisch) · p = Präsensstamm ohne Kennvokal · pf = Perfektstamm · inf = Infinitiv
   de: g = Gegenwart (6 Formen), v = Mitvergangenheit (6 Formen), pp = Partizip, inf = Nennform, t = Passiv möglich */
const LV = (k,p,pf,inf,g,v,pp,dinf,t) => ({k:k,p:p,pf:pf,inf:inf,g:g.split(" "),v:v.split(" "),pp:pp,dinf:dinf,t:t});
const LAT_V = [
  LV("a","laud","laudav","laudare","lobe lobst lobt loben lobt loben","lobte lobtest lobte lobten lobtet lobten","gelobt","loben",true),
  LV("a","voc","vocav","vocare","rufe rufst ruft rufen ruft rufen","rief riefst rief riefen rieft riefen","gerufen","rufen",true),
  LV("a","am","amav","amare","liebe liebst liebt lieben liebt lieben","liebte liebtest liebte liebten liebtet liebten","geliebt","lieben",true),
  LV("a","port","portav","portare","trage trägst trägt tragen tragt tragen","trug trugst trug trugen trugt trugen","getragen","tragen",true),
  LV("a","pugn","pugnav","pugnare","kämpfe kämpfst kämpft kämpfen kämpft kämpfen","kämpfte kämpftest kämpfte kämpften kämpftet kämpften","gekämpft","kämpfen",false),
  LV("e","mon","monu","monere","mahne mahnst mahnt mahnen mahnt mahnen","mahnte mahntest mahnte mahnten mahntet mahnten","gemahnt","mahnen",true),
  LV("e","vid","vid","videre","sehe siehst sieht sehen seht sehen","sah sahst sah sahen saht sahen","gesehen","sehen",true),
  LV("e","hab","habu","habere","habe hast hat haben habt haben","hatte hattest hatte hatten hattet hatten","gehabt","haben",false),
  LV("i","aud","audiv","audire","höre hörst hört hören hört hören","hörte hörtest hörte hörten hörtet hörten","gehört","hören",true),
  LV("k","mitt","mis","mittere","schicke schickst schickt schicken schickt schicken","schickte schicktest schickte schickten schicktet schickten","geschickt","schicken",true),
  LV("k","duc","dux","ducere","führe führst führt führen führt führen","führte führtest führte führten führtet führten","geführt","führen",true),
  LV("k","scrib","scrips","scribere","schreibe schreibst schreibt schreiben schreibt schreiben","schrieb schriebst schrieb schrieben schriebt schrieben","geschrieben","schreiben",false),
  LV("k","dic","dix","dicere","sage sagst sagt sagen sagt sagen","sagte sagtest sagte sagten sagtet sagten","gesagt","sagen",false)
];
const LAT_PERS = ["ich","du","er/sie/es","wir","ihr","sie (Plural)"];
const LAT_PERSN = ["1. Person Singular","2. Person Singular","3. Person Singular","1. Person Plural","2. Person Plural","3. Person Plural"];
const LAT_ZEIT = {pr:"Präsens", im:"Imperfekt", pf:"Perfekt", pq:"Plusquamperfekt", fu:"Futur I", prp:"Präsens Passiv", imp:"Imperfekt Passiv", fup:"Futur I Passiv"};
function latVerb(v, z){
  const p=v.p, k=v.k, pf=v.pf;
  const A=["o","s","t","mus","tis","nt"], M=["m","s","t","mus","tis","nt"], Q=["r","ris","tur","mur","mini","ntur"];
  const voc={a:"a",e:"e",i:"i",k:""}[k];
  switch(z){
    case "pr": return k==="a" ? [p+"o"].concat(A.slice(1).map(x => p+"a"+x)) : k==="e" ? [p+"eo"].concat(A.slice(1).map(x => p+"e"+x)) :
      k==="i" ? [p+"io",p+"is",p+"it",p+"imus",p+"itis",p+"iunt"] : [p+"o",p+"is",p+"it",p+"imus",p+"itis",p+"unt"];
    case "im": { const b=p+(k==="i"?"ie":k==="k"?"e":voc)+"ba"; return M.map(x => b+x); }
    case "pf": return ["i","isti","it","imus","istis","erunt"].map(x => pf+x);
    case "pq": return M.map(x => pf+"era"+x);
    case "fu": if(k==="a"||k==="e") return ["bo","bis","bit","bimus","bitis","bunt"].map(x => p+voc+x);
      { const b=p+(k==="i"?"i":""); return ["am","es","et","emus","etis","ent"].map(x => b+x); }
    case "prp": return k==="a" ? [p+"or"].concat(Q.slice(1).map(x => p+"a"+x)) : k==="e" ? [p+"eor"].concat(Q.slice(1).map(x => p+"e"+x)) :
      k==="i" ? [p+"ior",p+"iris",p+"itur",p+"imur",p+"imini",p+"iuntur"] : [p+"or",p+"eris",p+"itur",p+"imur",p+"imini",p+"untur"];
    case "imp": { const b=p+(k==="i"?"ie":k==="k"?"e":voc)+"ba"; return Q.map(x => b+x); }
    case "fup": if(k==="a"||k==="e") return ["bor","beris","bitur","bimur","bimini","buntur"].map(x => p+voc+x);
      { const b=p+(k==="i"?"i":""); return ["ar","eris","etur","emur","emini","entur"].map(x => b+x); }
  }
}
const LAT_HAB=["habe","hast","hat","haben","habt","haben"], LAT_HAT=["hatte","hattest","hatte","hatten","hattet","hatten"],
  LAT_WIRD=["werde","wirst","wird","werden","werdet","werden"], LAT_WURDE=["wurde","wurdest","wurde","wurden","wurdet","wurden"];
function latDeutsch(v, z, i){
  const P=LAT_PERS[i].replace(" (Plural)","")+" ", E=i===5?" (Plural)":"";
  const s = {pr:() => v.g[i], im:() => v.v[i], pf:() => LAT_HAB[i]+" "+v.pp, pq:() => LAT_HAT[i]+" "+v.pp, fu:() => LAT_WIRD[i]+" "+v.dinf,
    prp:() => LAT_WIRD[i]+" "+v.pp, imp:() => LAT_WURDE[i]+" "+v.pp, fup:() => LAT_WIRD[i]+" "+v.pp+" werden"}[z]();
  return P+s+E;
}
/* Passiv nur bei Verben mit t; die 2. Person Singular Passiv der kons. Konjugation (duceris) ist doppeldeutig und kommt nicht vor */
const latOk = (v,z,i) => !(/p$/.test(z) && (!v.t || (v.k==="k" && i===1)));
const latWahl = zs => { let v,z,i; do{ v=pick(LAT_V); z=pick(zs); i=ri(0,5); }while(!latOk(v,z,i)); return [v,z,i]; };
/* Lateinisch → Deutsch. Falsche Antworten: andere Personen, andere Zeiten der Liste
   (Imperfekt und Perfekt stehen nie nebeneinander, weil man beide mit der Mitvergangenheit übersetzen kann) */
const gLatDe = zs => () => {
  const w=latWahl(zs), v=w[0], z=w[1], i=w[2], form=latVerb(v,z)[i], r=latDeutsch(v,z,i), alle=[];
  zs.forEach(z2 => { if((z==="im"&&z2==="pf")||(z==="pf"&&z2==="im")) return; [i,(i+3)%6,ri(0,5),ri(0,5)].forEach(j => { if(latOk(v,z2,j) && !(z2!==z && latVerb(v,z2)[j]===form)) alle.push(latDeutsch(v,z2,j)); }); });
  [0,1,2,3,4,5].forEach(j => { if(alle.filter((x,k) => x!==r && alle.indexOf(x)===k).length<3) alle.push(latDeutsch(v,z,j)); });
  return MCL("Übersetze: „"+form+"“ (von "+v.inf+", "+v.dinf+")", r, alle, form+" ist "+LAT_PERSN[i]+" "+LAT_ZEIT[z]+".");
};
/* Deutsch → Lateinisch */
const gDeLat = zs => () => {
  const w=latWahl(zs), v=w[0], z=w[1], i=w[2], r=latVerb(v,z)[i], alle=[];
  latVerb(v,z).forEach((x,j) => alle.push(x));
  const o=latDeutsch(v,z,i);
  return MCL("Was heißt „"+o+"“ auf Latein? ("+LAT_ZEIT[z]+" von "+v.inf+")", r, alle, "Die Endung zeigt die Person: "+r+".");
};
/* Zeit bestimmen */
const gLatZeit = zs => () => {
  let w,f; do{ w=latWahl(zs); f=latVerb(w[0],w[1])[w[2]]; }while(zs.some(z => z!==w[1] && latVerb(w[0],z).indexOf(f)>=0));
  return MCL("In welcher Zeit steht „"+f+"“ (von "+w[0].inf+")?", LAT_ZEIT[w[1]], zs.map(z => LAT_ZEIT[z]), f+" = "+latDeutsch(w[0],w[1],w[2])+".");
};

/* ================= Wortschatz ================= */
/* Listen [Latein, Deutsch]: falsche Antworten kommen aus derselben Liste (gleiche Wortart) */
const gVok = L => () => { const t=pick(L); return MCL("Was heißt „"+t[0]+"“ auf Deutsch?", t[1], L.map(x => x[1]), t[0]+" = "+t[1]+"."); };
const gVokL = L => () => { const t=pick(L); return MCL("Was heißt „"+t[1]+"“ auf Latein?", t[0], L.map(x => x[0]), t[1]+" = "+t[0]+"."); };

/* ================= Tabellen und Grafiken für den Lernstoff ================= */
const latTab = (w, kopf) => { const f=latNomen(w); return "<table><tr><th>Fall</th><th>Singular</th><th>Plural</th></tr>"+LAT_FALL.map((x,i) => "<tr><td>"+x+"</td><td>"+f[0][i]+"</td><td>"+f[1][i]+"</td></tr>").join("")+"</table>"; };
const latVTab = (v, zs) => "<table><tr><th>Person</th>"+zs.map(z => "<th>"+LAT_ZEIT[z].replace("quamp","quam&shy;p")+"</th>").join("")+"</tr>"+LAT_PERS.map((p,i) => "<tr><td>"+p+"</td>"+zs.map(z => "<td>"+latVerb(v,z)[i]+"</td>").join("")+"</tr>").join("")+"</table>";
const latV = inf => LAT_V.find(v => v.inf===inf);
const latVok = L => "<table><tr><th>Latein</th><th>Deutsch</th></tr>"+L.map(x => "<tr><td><b>"+x[0]+"</b></td><td>"+x[1]+"</td></tr>").join("")+"</table>";

/* Nach dem Eintragen des Lernstoffs aufrufen: Endungen wie „-mus“ nicht vom Strich trennen,
   lateinische Wörter in Tabellen nicht nach deutschen Regeln abteilen (Klasse lat, index.html) */
const latLernstoff = () => Object.keys(LERN).filter(k => k.indexOf("latein.")===0).forEach(k => {
  LERN[k] = '<div class="lat">'+LERN[k].replace(/(^|[\s(>])-(?=[a-zāēīōū])/g, "$1\u2011")+'</div>';
});

/* Lernwege Latein eintragen (stufen/<n>/lernweg-latein.js): gleiche Regeln für Strich und Abteilen wie oben */
const latWeg = o => {
  Object.keys(o).forEach(k => o[k].schritte.forEach(s => { ["html","merk","kurz"].forEach(f => { s[f] = s[f].replace(/(^|[\s(>])-(?=[a-zāēīōū])/g, "$1\u2011"); }); s.html = '<div class="lat">'+s.html+'</div>'; }));
  window.LERN_WEG = Object.assign(window.LERN_WEG || {}, o);
};
/* Tabelle für den Baustein „wahl“ */
const latW = h => '<div class="lat">'+h+'</div>';
/* Übungssatz: Form eines Wortes bilden bzw. Endung erkennen (Schritt s, Wortliste L) */
const latUeb = (s, gen, tipp) => () => { const q=gen(); return {s:s, q:q.q, o:q.o, tipp:tipp, e:q.e}; };

(function () {
  var LG = window.LG; if (!LG) return;
  function R(x,y,w,h,c,rx){ return '<rect class="'+c+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(rx?' rx="'+rx+'"':'')+'/>'; }
  function T(x,y,s,c,a){ return '<text class="'+(c||'g-x')+'" x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'">'+s+'</text>'; }
  function svg(w,h,b,l){ return '<svg class="g" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+l+'" style="max-width:'+(w*1.25)+'px">'+b+'</svg>'; }
  /* Grundriss eines Stadthauses (vereinfacht), Eingang unten */
  LG.domus = function () {
    var s = R(20,10,300,390,'g-s g-l',4);
    s += R(80,20,180,120,'g-water g-l',3) + R(110,45,120,70,'g-land g-l',3) + T(170,76,'Peristyl','g-x g-b') + T(170,95,'(Garten)','g-x');
    s += R(120,150,100,46,'g-f g-l',3) + T(170,178,'Tablinum','g-x g-b');
    s += R(30,150,80,46,'g-l',3) + T(70,178,'Culina','g-x g-b') + R(230,150,80,46,'g-l',3) + T(270,178,'Triclinium','g-x g-b g-s13');
    s += R(110,206,120,120,'g-l',3) + T(170,230,'Atrium','g-x g-b') + R(140,244,60,36,'g-water g-l',2) + T(170,304,'Impluvium','g-x g-s13');
    [206,268].forEach(function (y) { s += R(30,y,70,56,'g-l',3) + T(65,y+33,'Cubiculum','g-x g-s12') + R(240,y,70,56,'g-l',3) + T(275,y+33,'Cubiculum','g-x g-s12'); });
    s += R(30,336,100,54,'g-l',3) + T(80,368,'Taberna','g-x g-b') + R(210,336,100,54,'g-l',3) + T(260,368,'Taberna','g-x g-b');
    s += T(170,368,'Eingang','g-x g-s13') + '<path class="g-c g-w2" d="M170 420V384M163 392l7-8 7 8"/>';
    return svg(340,426,s,'Grundriss eines römischen Stadthauses mit Atrium in der Mitte und Garten hinten');
  };
  /* Senkrechter Zeitstrahl: a = [[Jahr, Text], …] */
  LG.romzeit = function (a) {
    var L = Array.isArray(a) ? a : (a && a.l) || [], h = 44*L.length+16, s = '<line class="g-c g-w3" x1="118" y1="12" x2="118" y2="'+(h-12)+'"/>';
    L.forEach(function (x,i) { var y = 30+i*44; s += '<circle class="g-f g-l" cx="118" cy="'+y+'" r="7"/>' + T(102,y+5,x[0],'g-x g-b','end') + T(134,y+5,x[1],'g-x','start'); });
    return svg(340,h,s,'Zeitstrahl der römischen Geschichte');
  };
})();
