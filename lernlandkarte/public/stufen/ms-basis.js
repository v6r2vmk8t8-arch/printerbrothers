/* Gemeinsame Bausteine für die 7. und 8. Schulstufe (3./4. Klasse Mittelschule bzw. AHS-Unterstufe).
   Hilfsfunktionen für Fragen, Themen-Helfer und die Checkliste „Prüfung und Organisation“. */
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
const neg = n => n<0 ? "−"+(-n) : String(n);
const kl = n => n<0 ? "("+neg(n)+")" : String(n);
/* Lernweg: Aufgabe zu Schritt s aus einer Liste ziehen: [Frage, [richtig, falsch …], [ , Hinweis …], [Tipps], Lösung] */
const aus = (s, L) => () => { const a = pick(L); return { s:s, q:a[0], o:a[1], f:a[2], tipp:a[3], e:a[4] }; };
/* Liste [Frage, richtig, [falsch], Erklärung?] → Quizfragen */
const L2Q = L => L.map(x => MC(x[0], x[1], x[2], x[3]||x[1]+"."));
/* Wissens-Thema: Liste mit mindestens 10 Fragen → 10 verschiedene Fragen pro Quiz */
const T = (id, title, items, tip, L, extra) => ({id:id, title:title, items:items, tip:tip, pool:L2Q(L).concat(extra||[]), qn:Math.min(10, L.length+(extra?extra.length:0))});

const MS_ORGA = (klasse, buecher) => ({id:"orga", name:"Prüfung und Organisation", short:["Prüfung &","Organisation"], orga:true,
 note:"Fristen und Abläufe ändern sich. Alles bei der Bildungsdirektion für Wien und an der Prüfungsschule bestätigen lassen.", books:[],
 tb:[
  {id:"vorher", title:"Vor dem Schuljahr", items:[
    "Häuslichen Unterricht bei der Bildungsdirektion für Wien anzeigen (laut Gesetz vor Beginn des Schuljahres)",
    "Pädagogisches Konzept bzw. groben Lernplan beilegen",
    "Bestätigung der Anzeige aufbewahren",
    "Klären, ob die Prüfung an einer Mittelschule oder AHS abgelegt wird"],
   tip:"Das Formular gibt es auf bildung-wien.gv.at."},
  {id:"pruefung", title:"Externistenprüfung klären", items:[
    "Zulassung zur Externistenprüfung über die Bildungsdirektion beantragen",
    "Prüfungstermin an der Prüfungsschule erfragen",
    "Schulbuchliste, Jahresplan und Stoffliste der "+klasse+" erfragen",
    "Klären, welche Fächer geprüft werden (auch Religion/Ethik, Sport, Kreativfächer)",
    "In Mittelschulen klären, ob in Deutsch, Mathematik und Englisch das Niveau Standard oder Standard AHS geprüft wird",
    "Prüfungsform erfragen: schriftlich, mündlich, praktisch",
    "Fragen, was bei einer nicht bestandenen Prüfung gilt"],
   tip:"Diese Fragen am besten schriftlich stellen und die Antworten abheften."},
  {id:"alltag", title:"Lernalltag", items:[
    "Wochenplan mit festen Lernzeiten für alle Fächer erstellen",
    "Pro Fach eine Mappe oder ein Heft führen",
    buecher,
    "Probeprüfung zu Hause machen",
    "Einen Wiederholungsblock vor der Prüfung einplanen"],
   tip:"Lerneinheiten von 45 Minuten mit kurzen Pausen; schwierige Fächer am Vormittag."}
 ]});
/* Übung aus einem Fragen-Generator des Quiz: s = Schritt im Lernweg, tipp = [Hinweise] */
const uebG = (s, gen, tipp) => () => Object.assign({}, gen(), {s:s, tipp:tipp});
