/* Lernlandkarte – App (für alle Schulstufen gleich).
   Erwartet: LERN_PROFIL, LERN_STUFE, LERN_ZUGANG (start.js), DATA + Generatoren (stufen/<nr>/), lernkit.js. */

/* ---------- Zustand und Speicher ---------- */
/* Quizlänge: 10 Fragen, wo genug Abwechslung da ist (Zufallsaufgaben oder mind. 20 Fragen), sonst 5.
   Geschafft ab 80 % richtig. */
const QN_KURZ = 5, QN_LANG = 10;
function qnFor(b){
  if(b.qn) return b.qn;
  if(b.sets) return QN_KURZ;
  if(b._qn) return b._qn;
  const gens = new Set(b.pool.filter(x => typeof x==="function")).size;
  let n = (gens>=4 || b.pool.length>=20) ? QN_LANG : QN_KURZ;
  // Nur 10 Fragen, wenn es auch wirklich mindestens 10 verschiedene gibt (sonst würden sich Fragen wiederholen)
  if(n===QN_LANG){ const k=new Set(); for(let t=0;t<40 && k.size<QN_LANG;t++) b.pool.forEach(x => { try{ k.add(frageKey(mat(x))); }catch(e){} }); if(k.size<QN_LANG) n=QN_KURZ; }
  return (b._qn = n);
}
const passFor = n => Math.ceil(n*0.8);
const PROFIL = window.LERN_PROFIL, STUFE = window.LERN_STUFE;
const LS = "lernkarte:" + PROFIL.id + ":s" + STUFE.nr;   /* Fortschritt im Gerät je Schulstufe */
try { const alt="lernkarte:"+PROFIL.id; if(!localStorage.getItem(LS) && localStorage.getItem(alt)){ localStorage.setItem(LS, localStorage.getItem(alt)); if(localStorage.getItem(alt+":unsynced")) localStorage.setItem(LS+":unsynced","1"); } localStorage.removeItem(alt); localStorage.removeItem(alt+":unsynced"); } catch (e) {}
let done = {};
try { done = JSON.parse(localStorage.getItem(LS) || "{}") || {}; } catch (e) { done = {}; }
function save(){ try { localStorage.setItem(LS, JSON.stringify(done)); } catch (e) {} if (window.pbLernSync) window.pbLernSync.push(); }

const $ = s => document.querySelector(s);
const state = { view:"home", region:null, q:"", quiz:null, focusTb:null };
const byId = id => DATA.find(r => r.id === id);
const qkey = (r,b) => "q."+r.id+"."+b.id;
const ckey = (r,b,i) => "c."+r.id+"."+b.id+"."+i;
const nb = s => { s = window.nbUnits ? nbUnits(s) : s; return window.bruchAuto ? bruchAuto(s) : s; };
function esc(s){ return String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
/* Im Thema Unterwasser sind die Fächer Riffe statt Galaxien (themen.js, wasser.js) */
const wasser = () => document.documentElement.dataset.welt==="wasser";
const wort = (galaxie,riff) => wasser() ? riff : galaxie;
const reduceMotion = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

function cnt(r){
  let d=0,t=0;
  r.tb.forEach(b => {
    if(r.orga){ b.items.forEach((_,i) => { t++; if(done[ckey(r,b,i)]) d++; }); }
    else { t++; const rec=done[qkey(r,b)]; if(rec && rec.passed) d++; }
  });
  return {d:d,t:t};
}
function quizTotals(ohneWahl){ let d=0,t=0; DATA.forEach(r => { if(!r.orga && !(ohneWahl && r.wahl)){ const c=cnt(r); d+=c.d; t+=c.t; } }); return {d:d,t:t}; }

/* ---------- Wahlfächer (Latein, Französisch, Geometrisches Zeichnen …, r.wahl): erscheinen erst, wenn man sie einschaltet ----------
   Gespeichert als done["c.<fach>.wahl.0"] = 1, je Schulstufe. Ausgeschaltet zählen sie nirgends mit
   (Karte, „Als Nächstes“, Aufgabe des Tages, Suche); der Fortschritt darin bleibt erhalten und zählt weiter für den Rang. */
const WAHL = DATA.filter(r => r.wahl);
const wahlKey = id => "c."+id+".wahl.0";
function wahlAnwenden(){
  WAHL.forEach(r => {
    const i=DATA.indexOf(r), an=!!done[wahlKey(r.id)];
    if(an && i<0){ const o=DATA.findIndex(x => x.orga); DATA.splice(o<0?DATA.length:o, 0, r); }
    if(!an && i>=0){ DATA.splice(i,1); if(state.region===r.id){ state.view="home"; state.region=null; state.quiz=null; } }
  });
}
function wahlHtml(){
  if(!WAHL.length) return "";
  const an=WAHL.filter(r => done[wahlKey(r.id)]), aus=WAHL.filter(r => !done[wahlKey(r.id)]);
  const zeile=(r,ein) => '<div class="wahl" style="--c:var(--c-'+r.id+')"><span class="tile">'+ic(r.id)+'</span><span class="wtxt"><b>'+esc(r.name)+'</b><span>'+
    (ein ? 'Ist auf deiner Karte. Ausblenden löscht nichts.' : esc(r.wozu || 'Lernst du '+r.name+' in der Schule? Dann hol dir '+wort('die Galaxie','das Riff')+' auf deine Karte.'))+
    '</span></span><button type="button" class="go ghost" data-wahl="'+r.id+'" aria-label="'+esc(r.name)+(ein?' ausblenden':' hinzufügen')+'">'+(ein?'Ausblenden':'Hinzufügen')+'</button></div>';
  return '<h3>Wahlfächer</h3>'+(an.length ? '' : '<p class="muted small">Hast du in der Schule ein Wahlfach? Dann hol dir '+wort('die Galaxie','das Riff')+' dazu auf deine Karte.</p>')+an.map(r => zeile(r,true)).join("")+
    (aus.length ? '<details class="can wahlmehr"'+(wahlOffen?' open':'')+'><summary>Wahlfach hinzufügen ('+aus.length+')</summary>'+aus.map(r => zeile(r,false)).join("")+'</details>' : '');
}
/* Aufgeklappte Bereiche mit data-falt bleiben offen, wenn die Seite neu gezeichnet wird */
const faltOffen=new Set();
const faltAttr = id => ' data-falt="'+id+'"'+(faltOffen.has(id)?' open':'');
document.addEventListener("toggle", e => { const f=e.target.dataset && e.target.dataset.falt; if(f && e.target.isConnected) faltOffen[e.target.open?"add":"delete"](f); }, true);
let wahlOffen=false;   // aufgeklappt lassen, wenn die Startseite neu gezeichnet wird
document.addEventListener("toggle", e => { if(e.target.classList && e.target.classList.contains("wahlmehr")) wahlOffen=e.target.open; }, true);
function wahlUmschalten(id){
  const k=wahlKey(id), an=!done[k];
  if(an) done[k]=1; else delete done[k];
  wahlAnwenden(); save();
  if(an){ go(id); sparkle($("#panel .tile"), 30, true); } else render();
}

/* ---------- Adresse: #t=<schlüssel>&r=<fach> (der Schlüssel bleibt erhalten) ---------- */
function hashParams(){
  const out={};
  (location.hash||"").replace(/^#/,"").split("&").forEach(kv => { const i=kv.indexOf("="); if(i>0) out[kv.slice(0,i)]=decodeURIComponent(kv.slice(i+1)); else if(kv) out.r=kv; });
  return out;
}
function setRoute(rid){
  const t=hashParams().t, parts=[];
  if(t) parts.push("t="+encodeURIComponent(t));
  if(rid) parts.push("r="+rid);
  try{ history.replaceState(history.state,"",location.pathname+location.search+(parts.length?"#"+parts.join("&"):"")); }catch(e){}
}

/* ---------- Zurück-Taste und Zurück-Geste am Handy ----------
   Jede Ebene (Karte 0, Fach 1, Lernweg/Quiz 2 …) bekommt einen Eintrag im Browser-Verlauf: history.state.lk = Ebene.
   „Zurück“ geht damit einen Schritt in der App zurück und erst von der Karte aus hinaus. */
let ebene=0, springt=false, frageOffen=false;
function tiefe(){
  const v=state.view;
  if(v==="home") return 0;
  if(v==="quiz") return state.quiz && state.quiz.fq ? 3 : state.quiz && state.quiz.tag ? 1 : 2;
  if(v==="weg" || v==="lern") return 2;
  if(v==="freund") return window.FQ && FQ.key()!=="liste" ? 2 : 1;
  return 1;
}
function verlaufAbgleichen(){
  if(springt || frageOffen) return;
  const t=tiefe();
  try{
    if(t>ebene) while(ebene<t) history.pushState({lk:++ebene},"",location.href);
    else if(t<ebene){ springt=true; history.go(t-ebene); }
  }catch(e){ springt=false; }
}
function schrittZurueck(){
  const qz=state.quiz;
  if(state.view==="quiz" && qz && qz.fq) FQ.back();
  else if(state.view==="quiz" && qz && qz.tag) home();
  else if(state.view==="quiz" || state.view==="weg" || state.view==="lern") go(state.region);
  else if(state.view==="freund" && FQ.key()!=="liste") FQ.liste();
  else home();
}
function zurueckBis(ziel){ for(let k=0;k<4 && tiefe()>ziel;k++) schrittZurueck(); }
window.addEventListener("popstate", e => {
  ebene=(e.state && e.state.lk) || 0;
  if(springt){ springt=false; setRoute(state.region); verlaufAbgleichen(); return; }
  if(frageOffen) return;
  const ziel=ebene;
  if(tiefe()<=ziel){ verlaufAbgleichen(); return; }
  // springt: während der Schritte nichts am Verlauf ändern
  verlassen(() => { springt=true; zurueckBis(ziel); springt=false; verlaufAbgleichen(); });
});
/* Läuft gerade ein Quiz mit schon beantworteten Fragen? Dann zuerst nachfragen, sonst gleich weiter. */
function verlassen(weiterMit){
  const qz=state.quiz;
  if(!(state.view==="quiz" && qz && !qz.tag && qz.res.length && qz.i<qz.qs.length)){ weiterMit(); return; }
  if(frageOffen) return;
  const d=document.createElement("dialog"); d.className="qfrage"; d.setAttribute("aria-labelledby","qfT");
  d.innerHTML='<h2 id="qfT">Quiz wirklich beenden?</h2><p>'+(qz.res.length===1?'Deine Antwort zählt':'Deine '+qz.res.length+' Antworten zählen')+' dann nicht. Beim nächsten Mal beginnt das Quiz von vorne.</p>'+
    '<div class="btnrow"><button type="button" class="go" data-bleib autofocus>Weiterspielen</button><button type="button" class="go ghost" data-ende>Beenden</button></div>';
  document.body.appendChild(d); frageOffen=true;
  const zu=ende => { if(!frageOffen) return; frageOffen=false; d.close(); d.remove(); if(ende) weiterMit(); else verlaufAbgleichen(); };
  d.addEventListener("cancel", e => { e.preventDefault(); zu(false); });
  d.addEventListener("close", () => zu(false));
  d.querySelector("[data-bleib]").addEventListener("click", () => zu(false));
  d.querySelector("[data-ende]").addEventListener("click", () => zu(true));
  d.showModal();
}

/* ---------- Ränge ---------- */
const RANG_IC = {
  funke:'<path d="M12 2l1.8 7.2L21 12l-7.2 1.8L12 22l-1.8-8.2L3 12l7.2-2.8z"/>',
  flamme:'<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2.2 1-3.6 2.2-4.8.2 1.6 1 2.6 2 3C10.6 8.6 11 5 12 2z"/>',
  stern:'<path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/>',
  komet:'<circle cx="16" cy="8" r="4.2"/><path d="M13 11L3 21M12.2 8.6L4 13M15.4 12L11 20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  sonne:'<circle cx="12" cy="12" r="5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  galaxie:'<path d="M12 12m-1.6 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0M12 4.5c4.6 0 7.5 3 7.5 6.6S16.6 17 13.4 17 8.6 14.8 8.6 12.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12 19.5c-4.6 0-7.5-3-7.5-6.6S7.4 7 10.6 7s4.8 2.2 4.8 4.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
};
/* Der Rang zählt geschaffte Quizze, alle Schulstufen zusammen (ab wie RANG_AB in lernen.mjs). Wiederholen zählt auch,
   aber jedes Quiz nur einmal am Tag. Erklärung und Aufgaben bei „Verstehen“ zählen je wie ein Quiz (v.…, siehe lernweg.js). Dazu richtig gelöste Aufgaben des Tages und geschaffte Freundschaftsquiz, höchstens FQ_PRO_TAG am Tag. Ein erreichter Rang bleibt für immer. */
const FQ_PRO_TAG = 5;
const RAENGE = [
  {id:"funke",  n:"Funke",   ab:0},
  {id:"flamme", n:"Flamme",  ab:10},
  {id:"stern",  n:"Stern",   ab:50},
  {id:"komet",  n:"Komet",   ab:100},
  {id:"sonne",  n:"Sonne",   ab:250},
  {id:"galaxie",n:"Universum", ab:500}
];
const quizZahl = rec => Math.max(rec && rec.passed ? 1 : 0, rec && rec.g || 0);   // wie oft geschafft (für den Rang)
const heuteTag = () => { const d=new Date(), z=n => String(n).padStart(2,"0"); return d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate()); };
const rangIc = id => '<svg viewBox="0 0 24 24" fill="#F6C744" aria-hidden="true">'+RANG_IC[id]+'</svg>';
/* Was außerhalb dieser Schulstufe schon geschafft ist, weiß der Server (rangStand in lernen.mjs):
   { stufe, rest, min, tage }. Im Gerät gemerkt, damit Rang und Serie auch ohne Internet stimmen.
   tage = Aufgabe des Tages in den anderen Schulstufen (die Serie läuft beim Stufenwechsel weiter, siehe tagesaufgabe.js). */
const RANG_LS = "lernkarte:" + PROFIL.id + ":rang";
let rangStand = null;
try { rangStand = JSON.parse(localStorage.getItem(RANG_LS) || "null"); } catch (e) {}
if(!rangStand || typeof rangStand!=="object") rangStand = {rest:0, min:0};
if(rangStand.stufe!==STUFE.nr){   // Stufe gewechselt: der Server schickt gleich den neuen Stand, bis dahin zählt die Serie der vorigen Stufe aus dem Gerät
  let vor=null; try { vor=(JSON.parse(localStorage.getItem("lernkarte:"+PROFIL.id+":s"+rangStand.stufe) || "null")||{})["t.tag"]; } catch (e) {}
  rangStand = {stufe:STUFE.nr, rest:0, min:rangStand.min||0, tage:vor ? [vor] : []};
}
function setRangStand(neu){
  if(!neu || neu.stufe!==STUFE.nr) return;
  const alt=JSON.stringify(rangStand);
  rangStand={stufe:neu.stufe, rest:neu.rest, min:Math.max(neu.min, rangStand.min), tage:neu.tage||[]};
  if(JSON.stringify(rangStand)===alt) return;
  try{ localStorage.setItem(RANG_LS, JSON.stringify(rangStand)); }catch(e){}
  updateTop(); if(state.view==="home") drawPanel(false);
}
function rang(){
  let summe=rangStand.rest; for(const k in done) if(k.startsWith("q.") || k.startsWith("v.")) summe+=quizZahl(done[k]);
  summe+=(done["t.tag"]||{}).r||0;   // richtig gelöste Aufgaben des Tages
  let i=rangStand.min; RAENGE.forEach((r,k) => { if(summe>=r.ab) i=Math.max(i,k); });
  const next=RAENGE[i+1];
  return {i:i, r:RAENGE[i], next:next, need:next ? next.ab-summe : 0, summe:summe};
}

/* ---------- Funkenregen ---------- */
function sparkle(el, n, big){
  if(reduceMotion()) return;
  let x=innerWidth/2, y=innerHeight/3;
  if(el){ const b=el.getBoundingClientRect(); x=b.left+b.width/2; y=b.top+b.height/2; }
  const fx=document.createElement("div"); fx.className="fx"; fx.setAttribute("aria-hidden","true");
  const cols=wasser() ? ["#5FE0D3","#A9F5EA","#fff","#8FD8FF","#FF9E8A","#FFD98A"] : ["#F6C744","#FFE08A","#fff","#B197FC","#3BC9DB","#F783AC"];
  let s="";
  for(let i=0;i<n;i++){
    const a=Math.random()*Math.PI*2, d=(big?120:50)+Math.random()*(big?260:90);
    s+='<i style="--x:'+x+'px;--y:'+y+'px;--s:'+(6+Math.random()*(big?14:8)).toFixed(0)+'px;--dx:'+(Math.cos(a)*d).toFixed(0)+'px;--dy:'+(Math.sin(a)*d+(big?80:20)).toFixed(0)+'px;--r:'+(Math.random()*360).toFixed(0)+'deg;--t:'+(.7+Math.random()*(big?1.1:.5)).toFixed(2)+'s;--col:'+cols[i%cols.length]+'"></i>';
  }
  fx.innerHTML=s; document.body.appendChild(fx);
  setTimeout(() => fx.remove(), big?2200:1300);
}

/* ---------- Quiz-Logik ---------- */
function mat(item){
  const it = typeof item==="function" ? item() : item;
  if(it.n!==undefined) return {q:it.q, n:it.n, dec:it.dec, e:it.e, u:it.u, s:it.s};   // s = passender Schritt im Lernweg
  return {q:it.q, e:it.e, s:it.s, opts:shuf(it.o.map((t,i) => ({t:t, ok:i===0})))};
}
/* n Fragen ziehen, ohne dass dieselbe Frage zweimal kommt: Zufallsaufgaben werden so oft neu erzeugt,
   bis eine neue Frage dabei ist. Nur wenn ein Thema wirklich zu wenige verschiedene Fragen hat, darf sich eine wiederholen. */
// Gleiche Frage = gleicher Text UND gleiche richtige Antwort (z. B. „Welches Wort ist richtig?“ mit anderen Wörtern zählt als neue Frage)
function frageKey(q){ return String(q.q).replace(/\s+/g," ").trim()+"|"+(q.opts ? q.opts.find(o => o.ok).t : String(q.n)); }
function ziehe(pool, n){
  const gens=pool.filter(x => typeof x==="function"), out=[], seen=new Set();
  const nimm=q => { const k=frageKey(q); if(seen.has(k)) return false; seen.add(k); out.push(q); return true; };
  shuf(pool).forEach(x => { if(out.length<n) nimm(mat(x)); });
  for(let t=0; out.length<n && gens.length && t<n*40; t++) nimm(mat(pick(gens)));
  while(out.length<n && pool.length) out.push(mat(pick(pool)));
  return shuf(out);
}
function startQuiz(rid,tid){
  const r=byId(rid), b=r.tb.find(x => x.id===tid);
  let txt="", qs;
  const n=qnFor(b);
  if(b.sets){ const s=pick(b.sets); txt=s.txt; qs=shuf(s.qs).slice(0,n); }
  else qs=ziehe(b.pool, n);
  if(b.sets) qs=qs.map(mat);
  state.quiz = { rid:rid, tid:tid, txt:txt, qs:qs, i:0, score:0, res:[], phase:"ask", given:null, ok:null, sel:null };
  state.view = "quiz"; state.region = rid;
  render(); $("#panel").scrollIntoView({block:"start"});
}
function rightText(q){ return q.opts ? q.opts.find(o => o.ok).t : (String(q.n).replace("-","−") + (q.u?" "+q.u:"")); }
function answer(val){
  const qz=state.quiz; if(!qz || qz.phase!=="ask") return;
  const q=qz.qs[qz.i]; let ok, shown;
  if(q.opts){ ok = !!q.opts[val].ok; shown = q.opts[val].t; }
  else { const raw = String(val).trim(); if(!raw) return; if(q.dec){ const x=parseFloat(raw.replace(/\s/g,"").replace(/−/g,"-").replace(",",".")), y=parseFloat(String(q.n).replace(/\s/g,"").replace(",",".")); ok = !isNaN(x) && Math.abs(x-y)<1e-9; } else { const norm = raw.replace(/\s/g,"").replace(/−/g,"-").replace(/\.(?=\d{3})/g,""); ok = norm===q.n; } shown = raw; }
  qz.phase="fb"; qz.given=val; qz.ok=ok; if(ok) qz.score++;
  qz.res.push({q:q.q, ok:ok, right:rightText(q), shown:shown, e:q.e});
  if(qz.tag && window.TAG) TAG.beantwortet(qz, ok);
  drawPanel(false); focusPrimary();
  if(ok) sparkle($("#panel .opt.right") || $("#ans"), 14, false);
  if(window.LK_TON) LK_TON.signal(ok?"richtig":"falsch");
}
function waehle(k){
  const qz=state.quiz; if(!qz || qz.phase!=="ask") return;
  qz.sel=k;
  document.querySelectorAll("#panel .opt").forEach(b => { const on=Number(b.dataset.opt)===k; b.classList.toggle("sel",on); b.setAttribute("aria-pressed",on?"true":"false"); });
  const pb=$("#panel [data-pruef]"); if(pb){ pb.disabled=false; const hn=pb.nextElementSibling; if(hn) hn.textContent="Du kannst noch wechseln."; }
}
function nextQ(){
  const qz=state.quiz; qz.i++; qz.phase="ask"; qz.given=null; qz.ok=null; qz.sel=null;
  if(qz.i>=qz.qs.length){ finishQuiz(); }
  drawPanel(qz.i>=qz.qs.length); focusPrimary();
}
function finishQuiz(){
  if(state.quiz.fq){ FQ.finish(state.quiz); return; }
  if(state.quiz.tag){ if(window.TAG) TAG.fertig(state.quiz); return; }
  const qz=state.quiz, r=byId(qz.rid), b=r.tb.find(x => x.id===qz.tid), k=qkey(r,b);
  const rec = done[k] || {best:0, tries:0, passed:false};
  const before=rang().i, wasPassed=rec.passed;
  const n=qz.qs.length, pass=passFor(n);
  if(rec.n!==n){ rec.best = rec.n ? Math.round(rec.best/rec.n*n) : (n===QN_KURZ ? rec.best : Math.round(rec.best/QN_KURZ*n)); rec.n=n; }
  rec.tries++; rec.best=Math.max(rec.best,qz.score);
  if(qz.score>=pass){
    const tag=heuteTag();
    qz.zaehlt = rec.gd!==tag;
    if(qz.zaehlt){ rec.g=quizZahl(rec)+1; rec.gd=tag; }
    rec.passed=true;
  }
  done[k]=rec; save(); drawMap(); updateTop();
  qz.newRank = rang().i>before ? rang().r : null;
  qz.islandFull = !wasPassed && rec.passed && (c => c.d===c.t)(cnt(r));
  if(qz.score>=pass) setTimeout(() => sparkle(null, qz.newRank||qz.islandFull?90:46, true), 120);
  if(window.LK_TON) LK_TON.signal(qz.score>=pass?"geschafft":"fertig");
}
function focusPrimary(){
  const el = $("#panel [data-focus]");
  if(el){ try{ el.focus({preventScroll:true}); }catch(e){ el.focus(); } }
}

/* ---------- Karte: jedes Fach ist eine eigene Galaxie im Universum (keine Reihenfolge, kein Pfad) ---------- */
/* Spiralgalaxie: heller Kern, drei Spiralarme aus vielen kleinen Sternen, Staubschleier.
   Pseudo-Zufall mit festem Startwert, damit jede Galaxie bei jedem Zeichnen gleich aussieht. */
function rnd(seed){ let t=seed*9301+49297; return () => { t=(t*9301+49297)%233280; return t/233280; }; }
function arm(x,y,R,a0,turn,bis){
  // logarithmische Spirale vom Kern nach außen (bis: 0–1, wie weit der Arm reicht)
  let p=""; const n=Math.max(1,Math.round(34*bis));
  for(let k=0;k<=n;k++){ const t=k/n*bis, a=a0+t*turn, rr=R*(0.22+t*1.38); p+=(k?"L":"M")+(x+Math.cos(a)*rr).toFixed(1)+","+(y+Math.sin(a)*rr).toFixed(1); }
  return p;
}
/* f = Anteil geschafft (0–1): die Galaxie leuchtet vom Kern nach außen Schritt für Schritt auf */
function galaxie(x,y,R,i,f){
  const r=rnd(i+3), arms=3, turn=Math.PI*1.35, a0=r()*6.28, dur=(80+i*13%40), dir=i%2?"reverse":"normal";
  let s='<g class="gal" style="transform-origin:'+x+'px '+y+'px;animation-duration:'+dur+'s;animation-direction:'+dir+'">';
  for(let k=0;k<arms;k++){
    const a=a0+k*2*Math.PI/arms, d=arm(x,y,R,a,turn,1);
    s+='<path class="armw" d="'+d+'"/><path class="arm" d="'+d+'"/>';
    if(f>0){ const dl=arm(x,y,R,a,turn,f); s+='<path class="armw an" d="'+dl+'"/><path class="arm an" d="'+dl+'"/>'; }
    for(let j=0;j<22;j++){
      const t=Math.pow(r(),0.8), aa=a+t*turn+(r()-0.5)*0.35, rr=R*(0.22+t*1.38)+(r()-0.5)*R*0.22*(0.4+t);
      const big=r()<0.12, an=t<=f+0.02, cls=(big?"gs":(r()<0.55?"gd c":"gd"))+(an?" an":"");
      s+='<circle class="'+cls+'" cx="'+(x+Math.cos(aa)*rr).toFixed(1)+'" cy="'+(y+Math.sin(aa)*rr).toFixed(1)+'" r="'+(big?1.4+r()*0.9:0.5+r()*0.9).toFixed(1)+'"'+
         (big?' style="animation-delay:-'+(r()*3).toFixed(1)+'s"':' style="--o:'+(0.45+(1-t)*0.5).toFixed(2)+'"')+'/>';
    }
  }
  // verstreute Sterne zwischen den Armen
  for(let j=0;j<14;j++){ const a=r()*6.28, t=r(), rr=R*(0.3+t*1.3); s+='<circle class="gd'+(t<=f?" an":"")+'" cx="'+(x+Math.cos(a)*rr).toFixed(1)+'" cy="'+(y+Math.sin(a)*rr).toFixed(1)+'" r="'+(0.4+r()*0.6).toFixed(1)+'" style="--o:'+(0.25+r()*0.35).toFixed(2)+'"/>'; }
  return s+'</g>';
}
/* Design „Orbit“ (look.css): feine Galaxie aus vielen Sternen, Fortschritt als Umlaufbahn mit Satellit,
   Beschriftung darunter: Nummer · Name · Stand – klar lesbar, ohne dunklen Schriftrand. */
function orbitKnoten(r,i,x,y,R,c,f,full){
  const rnd2=rnd(i+7), arms=2, turn=Math.PI*1.55, a0=rnd2()*6.28, dur=(110+i*17%50), dir=i%2?"reverse":"normal";
  let g='<g class="gal ogal" style="transform-origin:'+x+'px '+y+'px;animation-duration:'+dur+'s;animation-direction:'+dir+'">';
  for(let k=0;k<arms;k++){
    const a=a0+k*Math.PI;
    g+='<path class="oarm" d="'+arm(x,y,R*0.8,a,turn,1)+'"/>';
    if(f>0) g+='<path class="oarm an" d="'+arm(x,y,R*0.8,a,turn,f)+'"/>';
    for(let j=0;j<70;j++){
      const t=Math.pow(rnd2(),0.7), aa=a+t*turn+(rnd2()-0.5)*0.5, rr=R*0.8*(0.22+t*1.38)+(rnd2()-0.5)*R*0.18*(0.5+t);
      const big=rnd2()<0.08, an=t<=f+0.02;
      g+='<circle class="'+(big?"os":"od")+(rnd2()<0.5?" c":"")+(an?" an":"")+'" cx="'+(x+Math.cos(aa)*rr).toFixed(1)+'" cy="'+(y+Math.sin(aa)*rr).toFixed(1)+'" r="'+(big?1+rnd2()*0.6:0.35+rnd2()*0.55).toFixed(2)+'" style="--o:'+(0.35+(1-t)*0.6).toFixed(2)+'"/>';
    }
  }
  g+='</g>';
  // Umlaufbahn wie im ersten Orbit-Entwurf: geneigte Ellipse (gestrichelt), Fortschritt als leuchtender Bogen darauf, Satellit am Ende
  const rx=R*1.32, ry=R*0.5, rot=-18, n=64, cr=Math.cos(rot*Math.PI/180), sr=Math.sin(rot*Math.PI/180);
  const pt=t => { const a=-Math.PI/2+t*2*Math.PI, ex=Math.cos(a)*rx, ey=Math.sin(a)*ry; return [x+ex*cr-ey*sr, y+ex*sr+ey*cr]; };
  let bahn="", bog="";
  for(let k=0;k<=n;k++){ const q=pt(k/n); bahn+=(k?"L":"M")+q[0].toFixed(1)+","+q[1].toFixed(1); }
  if(f>0){ const m=Math.max(2,Math.round(n*f)); for(let k=0;k<=m;k++){ const q=pt(k/m*f); bog+=(k?"L":"M")+q[0].toFixed(1)+","+q[1].toFixed(1); } }
  const sat=pt(f);
  let s='<radialGradient id="ok'+i+'"><stop offset="0" style="stop-color:#fff;stop-opacity:.9"/><stop offset=".18" style="stop-color:var(--c);stop-opacity:.7"/><stop offset=".55" style="stop-color:var(--c);stop-opacity:.14"/><stop offset="1" style="stop-color:var(--c);stop-opacity:0"/></radialGradient>';
  s+='<circle class="oglow" cx="'+x+'" cy="'+y+'" r="'+(R*1.1)+'"/>';
  s+='<circle class="ohalo" cx="'+x+'" cy="'+y+'" r="'+(R*0.75)+'" fill="url(#ok'+i+')"/>';
  s+='<path class="obahn" d="'+bahn+'"/>';
  s+=g;
  if(bog) s+='<path class="obogw" d="'+bog+'"/><path class="obog" d="'+bog+'"/>';
  s+='<circle class="okern" cx="'+x+'" cy="'+y+'" r="'+(R*0.26)+'"/>';
  if(f>0) s+='<circle class="osatw" cx="'+sat[0].toFixed(1)+'" cy="'+sat[1].toFixed(1)+'" r="7"/>';
  s+='<circle class="osat" cx="'+sat[0].toFixed(1)+'" cy="'+sat[1].toFixed(1)+'" r="3"/>';
  s+='<circle class="hit" cx="'+x+'" cy="'+y+'" r="'+(R*1.3)+'"/>';
  const isz=16; s+='<use class="onic" href="#i-'+r.id+'" x="'+(x-isz/2)+'" y="'+(y-isz/2)+'" width="'+isz+'" height="'+isz+'"/>';
  const ly=y+R*0.95+24, nr=String(i+1).padStart(2,"0");
  s+='<text class="onr" x="'+x+'" y="'+(ly-16)+'">'+nr+'</text>';
  const zl=r.short||[r.name];
  zl.forEach((ln,k) => { s+='<text class="onm" x="'+x+'" y="'+(ly+k*17)+'">'+esc(ln)+'</text>'; });
  s+='<text class="oct" x="'+x+'" y="'+(ly+16+(zl.length-1)*17)+'">'+(full?"FERTIG · ":"")+c.d+'/'+c.t+'</text>';
  return s;
}
function star(x,y,r){
  let p=""; for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, rr=i%2?r*0.45:r; p+=(i?"L":"M")+(x+Math.cos(a)*rr).toFixed(1)+","+(y+Math.sin(a)*rr).toFixed(1); }
  return p+"Z";
}
function drawMap(){
  const host=$("#mapwrap"); const w=host.clientWidth; if(!w) return;
  const n=DATA.length, wide=w>=560, cols=3, rows=Math.ceil(n/cols);
  const W=wide?720:400, H=wide?140+(rows-1)*200+50+160:120+(n-1)*105+140, R=wide?60:50;
  // frei verteilt (leicht versetzt, damit es nicht wie ein Raster oder Weg aussieht)
  const jx=i => Math.sin(i*2.7+1)*(wide?22:14), jy=i => Math.cos(i*1.9+2)*(wide?16:10);
  const pos=DATA.map((_,i) => {
    if(wide){ const row=Math.floor(i/cols), col=i%cols; return [120+col*240+jx(i), 140+row*200+(col===1?50:0)+jy(i)]; }
    return [(i%2?290:110)+jx(i), 120+i*105+jy(i)];
  });
  const ORBIT=document.documentElement.dataset.look==="orbit";
  let s='<svg id="map" viewBox="0 0 '+W+' '+H+'" role="group" aria-label="Karte mit allen Fächern">';
  s+='<defs><filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter><filter id="oglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>'+
     '<radialGradient id="landgrad" cx="45%" cy="35%" r="75%"><stop offset="0" style="stop-color:var(--land1)"/><stop offset="1" style="stop-color:var(--land2)"/></radialGradient>'+
     '<linearGradient id="fullgrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3C4"/><stop offset=".5" stop-color="#F6C744"/><stop offset="1" stop-color="#FFB547"/></linearGradient>'+''+'</defs>';
  DATA.forEach((r,i) => {
    const x=pos[i][0], y=pos[i][1], c=cnt(r), f=c.t?c.d/c.t:0, rho=R+8, circ=2*Math.PI*rho, full=c.t && c.d===c.t;
    const lines=r.short, base=y-(lines.length===2?8:0);
    const sel=(state.region===r.id && state.view!=="home" && state.view!=="search");
    s+='<g class="node'+(sel?" sel":"")+(full?" full":"")+'" tabindex="0" role="button" data-id="'+r.id+'" aria-label="'+esc(r.name)+', '+c.d+' von '+c.t+' geschafft" style="--c:var(--c-'+r.id+');--f:'+f.toFixed(2)+'">';
    s+='<g class="fl" style="--dl:-'+(i*0.9).toFixed(1)+'s">';
    if(wasser() && window.LK_RIFF){ s+=LK_RIFF(r,i,x,y,R,c,f,full,esc)+'</g></g>'; return; }
    if(ORBIT){ s+=orbitKnoten(r,i,x,y,R,c,f,full)+'</g></g>'; return; }
    s+='<radialGradient id="kern'+i+'"><stop offset="0" style="stop-color:#fff;stop-opacity:.95"/><stop offset=".16" style="stop-color:var(--c);stop-opacity:.85"/><stop offset=".5" style="stop-color:var(--c);stop-opacity:.22"/><stop offset="1" style="stop-color:var(--c);stop-opacity:0"/></radialGradient>';
    if(full) s+='<radialGradient id="aura'+i+'"><stop offset="0" style="stop-color:#fff;stop-opacity:.5"/><stop offset=".3" style="stop-color:var(--c);stop-opacity:.4"/><stop offset=".65" style="stop-color:var(--c);stop-opacity:.12"/><stop offset="1" style="stop-color:var(--c);stop-opacity:0"/></radialGradient><circle class="aura" cx="'+x+'" cy="'+y+'" r="'+(R*2)+'" fill="url(#aura'+i+')"/>';
    s+='<circle class="glow" cx="'+x+'" cy="'+y+'" r="'+(R*1.25)+'"/>';
    s+=galaxie(x,y,R,i,f);
    s+='<circle class="kern" cx="'+x+'" cy="'+y+'" r="'+(R*0.95)+'" fill="url(#kern'+i+')"/>';
    s+='<circle class="lens" cx="'+x+'" cy="'+y+'" r="'+(R*0.78)+'"/>';
    s+='<circle class="hit" cx="'+x+'" cy="'+y+'" r="'+(R*1.3)+'"/>';
    { const isz=R>55?24:20; s+='<use class="nic" href="#i-'+r.id+'" x="'+(x-isz/2)+'" y="'+(base-14-isz)+'" width="'+isz+'" height="'+isz+'"/>'; }
    lines.forEach((ln,k) => { s+='<text class="nm" x="'+x+'" y="'+(base+6+k*19)+'">'+esc(ln)+'</text>'; });
    s+='<text class="ct" x="'+x+'" y="'+(y+R*0.62+(lines.length===2?6:0))+'">'+(full?"★ ":"")+c.d+' / '+c.t+'</text>';
    if(full){
      [[-0.9,-0.5],[0.95,-0.2],[0.7,0.8],[-0.75,0.75]].forEach((p,k) => { s+='<path class="spark" style="animation-delay:'+(k*0.4)+'s" d="'+star(x+p[0]*(rho+10),y+p[1]*(rho+10),4)+'"/>'; });
    }
    s+='</g></g>';
  });
  s+='</svg>';
  host.innerHTML=s;
}
function updateTop(){
  const t=quizTotals(), rg=rang();
  $("#pt").textContent = (STUFE.kurs ? "" : STUFE.nr+". Schulstufe: ")+t.d+" von "+t.t+" Themen geschafft";
  $("#pb").style.width = (t.t ? t.d/t.t*100 : 0)+"%";
  $("#rank").innerHTML = rangIc(rg.r.id)+'<div><b>Rang: '+rg.r.n+'</b><small>'+(rg.next?'noch '+rg.need+(rg.need===1?' Quiz':' Quizze')+' bis '+rg.next.n:'höchster Rang!')+'</small></div>';
}

/* ---------- Panel ---------- */
/* Vorschlag „Als Nächstes“: angefangenes Fach zuerst, darin ein versuchtes oder das erste offene Thema */
function weiter(){
  const fs=DATA.filter(r => !r.orga).map(r => ({r:r, c:cnt(r)})).filter(x => x.c.d<x.c.t);
  if(!fs.length) return null;
  const an=fs.filter(x => x.c.d>0 || x.r.tb.some(b => done[qkey(x.r,b)])).sort((a,b) => b.c.d/b.c.t-a.c.d/a.c.t);
  const f=(an[0]||fs[0]).r, offen=f.tb.filter(b => !(done[qkey(f,b)]||{}).passed);
  const b=offen.find(b => done[qkey(f,b)]) || offen[0];
  return {r:f, b:b, rec:done[qkey(f,b)]};
}
function weiterHtml(w,extra){
  const sub = w.rec ? 'Dein bestes Ergebnis: '+w.rec.best+' von '+(w.rec.n||10)+' – noch ein Versuch?' : 'Lernen, verstehen, dann im Quiz zeigen.';
  return '<button class="weiter'+extra+'" type="button" data-weiter="'+w.r.id+'" data-tb="'+w.b.id+'" style="--c:var(--c-'+w.r.id+')"><span class="tile">'+ic(w.r.id)+'</span>'+
    '<span class="wtxt"><small>Als Nächstes</small><b>'+esc(w.r.name)+' · '+esc(w.b.title)+'</b><span>'+esc(sub)+'</span></span>'+ic('arrow-right')+'</button>';
}
/* Am Handy steht „Als Nächstes“ über der Karte (#jetzt), am Computer im Panel */
function drawJetzt(){ const w=STUFE.kurs || state.view!=="home" ? null : weiter(); $("#jetzt").innerHTML = w ? weiterHtml(w,"") : ""; }
function homeHtml(){
  const rg=rang(), w=weiter();
  if(STUFE.kurs) return STUFE.home(w);   // Kurs für Erwachsene (stufen/<id>/kurs.js)
  let h='<h2>Willkommen, '+esc(PROFIL.name)+'!</h2>';
  if(window.FQ && FQ.einlBox) h+=FQ.einlBox();
  if(window.TAG) h+=TAG.box();
  if(w){
    h+=weiterHtml(w,' imPanel');
  } else h+='<div class="weiter fertig"><span class="tile">'+ic('star')+'</span><span class="wtxt"><b>Alle Quizze geschafft!</b><span>'+(rg.next ? 'Bis zum Rang '+rg.next.n+' fehlen noch '+rg.need+'. Wiederhole Quizze, spiel Freundschaftsquiz oder tippe oben auf deine Figur und mach in einer anderen Schulstufe weiter.' : 'Du bist ein Universum. Wiederholen hält das Wissen frisch.')+'</span></span></div>';
  if(window.BEWEGUNG) h+=BEWEGUNG.chip();
  h+='<details class="can"'+faltAttr('sofunktionierts')+'><summary>So funktioniert’s</summary><ol class="steps">'+
     '<li>'+ic('target')+'<span><b>'+wort('Galaxie','Riff')+' wählen</b>Jedes Fach ist '+wort('eine Galaxie','ein Korallenriff')+' – die Reihenfolge bestimmst du.</span></li>'+
     '<li>'+ic('book')+'<span><b>Lernen</b>Abschnitt für Abschnitt lesen, worum es geht.</span></li>'+
     '<li>'+ic('bulb')+'<span><b>Verstehen</b>Kleine Schritte mit Fragen, dann Aufgaben mit Tipps. Du kannst jederzeit aufhören und später weitermachen.</span></li>'+
     '<li>'+ic('star')+'<span><b>Zeigen</b>Im Quiz zeigst du, was du kannst. Ab 80 % richtig ist ein Thema geschafft – '+wort('deine Galaxie leuchtet ein Stück weiter auf','in deinem Riff blüht eine neue Koralle auf')+'.</span></li>'+
     (DATA.some(r=>r.id==='lerntricks')?'<li>'+ic('lerntricks')+'<span><b>Lerntricks und Bewegung</b>'+wort('In der Galaxie','Im Riff')+' Lerntricks lernst du, wie Lernen leichter geht. Zwischendurch kommt eine kurze Bewegungspause.</span></li>':'')+
     (window.FQ?'<li>'+ic('users')+'<span><b>Freunde</b>Unter „Meine Freunde“ ist dein Freundes-Link mit QR-Code. Zeig ihn einem anderen Kind. Nimmt es an, könnt ihr euch zum Freundschaftsquiz einladen.</span></li>':'')+
     '<li>'+ic('palette')+'<span><b>Thema wählen</b>Mit der Farbpalette oben wechselst du zwischen Bunt, Professionell und Unterwasser. Dein Fortschritt bleibt gleich.</span></li></ol>'+
     '<button class="linkbtn" type="button" data-intro>'+ic('play')+'Einführung noch einmal ansehen</button></details>';
  h+=wahlHtml()+(window.FQ ? FQ.homeBox() : '')+
  '<h3>Deine Ränge</h3>'+
  '<div class="ranks">'+RAENGE.map((r,k) => '<div class="rk'+(k<=rg.i?" on":"")+(k===rg.i?" cur":"")+'">'+rangIc(r.id)+'<b>'+r.n+'</b><span>'+(r.ab ? r.ab+' Quizze' : 'Start')+'</span></div>').join("")+'</div>'+
  '<p>Du hast schon <b>'+rg.summe+(rg.summe===1?' Quiz':' Quizze')+'</b> geschafft. Es zählen alle Schulstufen zusammen, und deinen Rang verlierst du nie.</p>'+
  '<p class="small muted">Auch Wiederholen zählt: jedes Quiz einmal am Tag, ab 80 % richtig. Bei „Verstehen“ zählen Erklärung und Aufgaben je wie ein Quiz, wenn du 80 % der Fragen selbst löst. Dazu kommen jede richtig gelöste Aufgabe des Tages und geschaffte Freundschaftsquiz (dein erster Versuch, bis zu '+FQ_PRO_TAG+' am Tag).</p>'+
  '<p class="small muted">Bei jedem Versuch kommen andere Fragen. Du kannst jedes Quiz so oft machen, wie du willst.</p>'+
  '<details class="fold"'+faltAttr('eltern')+'><summary>Für Eltern: Prüfung, Schulbücher, Beitrag und Ideen</summary>'+(STUFE.info||'')+(window.BEWEGUNG ? BEWEGUNG.eltern() : '')+'<p class="small muted"><a href="/datenschutz/" target="_blank">Datenschutz und Impressum</a></p>'+beitragHtml()+'</details>';
  return h;
}
/* „Gefällt euch die Lernlandkarte?“ mit Beitrag und Ideen-Zeile (unterstuetzen.js) – eingeklappt unter „Für Eltern“, damit die Kinderseite ruhig bleibt */
function beitragHtml(){
  if(!window.LK_BEITRAG) return '';
  if(LK_BEITRAG.aktiv) return LK_BEITRAG.html();
  return LK_BEITRAG.ideeHtml ? '<div class="lkb">'+LK_BEITRAG.ideeHtml()+'</div>' : '';
}
function regionHead(r,c,label){
  let h='<button class="back" type="button" data-back>'+ic('arrow-left')+'Alle Fächer</button>';
  h+='<div class="head"><span class="tile">'+ic(r.id)+'</span><h2>'+esc(r.name)+'</h2></div>';
  h+='<div class="chips">'+(STUFE.kurs && r.hours?'<span class="chip">'+esc(r.hours)+'</span>':'')+'<span class="chip" id="rc">'+c.d+' von '+c.t+' '+label+'</span></div>';
  h+='<div class="bar" style="margin-top:12px"><i id="rb" style="width:'+(c.t?c.d/c.t*100:0)+'%"></i></div>';
  // Hinweise zu Lehrplan und Schulbüchern sind für Eltern: eingeklappt. In Lerntricks, Prüfung und den Kursen für Erwachsene bleibt der Hinweis sichtbar.
  const note='<div class="note">'+esc(r.note)+'</div>';
  let buch='';
  if(r.books && r.books.length){
    buch='<h3>Schulbücher</h3><ul class="books">';
    r.books.forEach(b => { buch+='<li><b>'+esc(b.t)+'</b><span>'+esc(b.d)+'</span></li>'; });
    buch+='</ul>';
  }
  if(STUFE.kurs || r.orga) return h+note+buch;
  const zusatz=[r.hours, r.level?'Niveau: Standard / Standard AHS':''].filter(Boolean);
  return h+'<details class="can elterninfo"'+faltAttr('fach')+'><summary>Für Eltern: Lehrplan'+(buch?' und Schulbücher':'')+'</summary>'+
    (zusatz.length?'<div class="chips">'+zusatz.map(z => '<span class="chip">'+esc(z)+'</span>').join("")+'</div>':'')+note+buch+'</details>';
}
function regionHtml(r){
  const c=cnt(r);
  if(r.orga){
    let h=regionHead(r,c,"erledigt")+'<div class="tbs">';
    r.tb.forEach(b => {
      let k=0; b.items.forEach((_,i) => { if(done[ckey(r,b,i)]) k++; });
      h+='<details class="tb" data-tb="'+b.id+'"'+(state.focusTb===b.id?" open":"")+'><summary><span class="t">'+esc(b.title)+'</span><span class="n" data-n="'+b.id+'">'+k+'/'+b.items.length+'</span></summary><div class="tbbody"><ul class="items">';
      b.items.forEach((it,i) => { const id=ckey(r,b,i); h+='<li><label><input type="checkbox" data-k="'+id+'" data-tb="'+b.id+'"'+(done[id]?" checked":"")+'><span>'+esc(it)+'</span></label></li>'; });
      h+='</ul>'+(b.tip?'<p class="tip"><b>Tipp:</b> '+esc(b.tip)+'</p>':'')+(LERN[lernKey(r,b)]?'<div class="btnrow">'+lernBtn(r,b).replace('Lernstoff','Lesen')+'</div>':'')+'</div></details>';
    });
    return h+'</div>'+(r.id==='orga' && beitragHtml()?'<details class="fold"'+faltAttr('beitrag')+'><summary>Für Eltern: Beitrag und Ideen</summary>'+beitragHtml()+'</details>':'');
  }
  let h=regionHead(r,c,"geschafft")+'<div class="tbs">';
  r.tb.forEach(b => {
    const rec=done[qkey(r,b)];
    const badge = rec ? (rec.passed ? '<span class="badge ok">'+ic('star')+'Geschafft · beste '+rec.best+'/'+(rec.n||QN_KURZ)+'</span>' : '<span class="badge">Beste '+rec.best+'/'+(rec.n||QN_KURZ)+'</span>') : '<span class="badge">Noch offen</span>';
    h+='<div class="tbcard'+(rec&&rec.passed?" ok":"")+'" data-tb="'+b.id+'"><div class="tbtop"><h3>'+esc(b.title)+'</h3>'+badge+'</div>';
    h+=window.WEG && WEG.hat(r,b) ? WEG.karte(r,b) : '<div class="btnrow"><button class="go" type="button" data-start="'+b.id+'">'+(rec?ic('retry')+"Quiz wiederholen":ic('play')+"Quiz starten")+'</button>'+lernBtn(r,b)+'</div>';
    h+='<details class="can"'+(state.focusTb===b.id?" open":"")+'><summary>Das solltest du können</summary><ul>'+b.items.map(it => '<li>'+nb(esc(it))+'</li>').join("")+'</ul>'+(b.tip?'<p class="tip"><b>Tipp:</b> '+esc(b.tip)+'</p>':'')+'</details></div>';
  });
  return h+'</div>';
}
function quizHtml(){
  const qz=state.quiz, r=qz.fq?null:byId(qz.rid), b=r&&r.tb.find(x => x.id===qz.tid);
  if(qz.i>=qz.qs.length) return qz.fq ? FQ.resultHtml(qz) : qz.tag ? TAG.ergebnis(qz) : resultHtml(qz,r,b);
  const q=qz.qs[qz.i];
  let h=(qz.fq?'<span class="fqband">'+ic('trophy')+'Freundschaftsquiz'+(qz.uebung?' · Übung':'')+'</span>':'')+(qz.tag?'<span class="tagband">'+TAG.flamme+'Aufgabe des Tages'+(qz.wdh?' · Wiederholung':'')+'</span>':'')+'<div class="qhead"><button class="back" type="button" data-quit>'+ic('cross')+'Abbrechen</button><span class="muted small">'+(qz.fq?ic('trophy')+' '+esc(qz.fq.titel):esc(r.name)+' · '+esc(b.title))+'</span></div>';
  if(!qz.tag) h+='<div class="dots" aria-hidden="true">'+qz.qs.map((_,k) => '<span class="dot'+(k<qz.res.length?(qz.res[k].ok?" ok":" bad"):(k===qz.i?" cur":""))+'"></span>').join("")+'</div>';
  if(!qz.tag) h+='<p class="muted small" style="margin-top:8px">Frage '+(qz.i+1)+' von '+qz.qs.length+'</p>';
  if(qz.txt) h+='<div class="passage">'+(STUFE.kurs ? qz.txt : esc(qz.txt))+'</div>';   // Kurse: eigener Text mit HTML, auch Hörtexte
  h+='<p class="qtext">'+nb(esc(q.q))+'</p>';
  const fb = qz.phase==="fb";
  if(q.opts){
    h+='<div class="opts">';
    q.opts.forEach((o,k) => {
      let cl="opt"; if(fb){ if(o.ok) cl+=" right"; else if(k===qz.given) cl+=" wrong"; } else if(k===qz.sel) cl+=" sel";
      h+='<button type="button" class="'+cl+'" data-opt="'+k+'"'+(fb?" disabled":' aria-pressed="'+(k===qz.sel)+'"')+'>'+nb(esc(o.t))+'</button>';
    });
    h+='</div>';
    if(!fb) h+='<div class="nextrow pruefrow"><button type="button" class="go" data-pruef'+(qz.sel==null?" disabled":"")+'>'+ic('check-circle')+'Antwort prüfen</button><span class="muted small">'+(qz.sel==null?"Tippe auf eine Antwort.":"Du kannst noch wechseln.")+'</span></div>';
  } else {
    const cl = fb ? (qz.ok?"right":"wrong") : "";
    const im = q.dec || String(q.n).indexOf("-")===0 ? "text" : (STUFE.zahlTastatur||"text");
    h+='<div class="numrow"><label class="sr" for="ans">Deine Antwort</label><input id="ans" type="text" inputmode="'+im+'" autocomplete="off" placeholder="Antwort" class="'+cl+'"'+(fb?' value="'+esc(String(qz.given))+'" disabled':' data-focus')+'>'+(q.u?'<span>'+esc(q.u)+'</span>':'')+(fb?'':'<button type="button" class="go" data-check>Prüfen</button>')+'</div>';
  }
  if(fb){
    const last = qz.i===qz.qs.length-1;
    h+='<div class="fb '+(qz.ok?"ok":"bad")+'" role="status"><b class="'+(qz.ok?"ok":"bad")+'">'+(qz.ok?ic('check-circle')+"Richtig!":ic('cross-circle')+"Leider falsch.")+'</b>'+(qz.ok?'':'<p>Richtig ist: <b>'+nb(esc(rightText(q)))+'</b></p>')+(q.e?'<p>'+nb(esc(q.e))+'</p>':'')+'</div>';
    if(!qz.ok && window.WEG) h+=WEG.hilfe(qz,q);
    h+='<div class="nextrow"><button type="button" class="go" data-next data-focus>'+(last?(qz.tag?"Zu deiner Serie":"Ergebnis ansehen"):"Weiter")+'</button></div>';
  }
  return h;
}
function starsHtml(score,total){
  const n = score>=total ? 3 : score>=passFor(total) ? 2 : score>=Math.ceil(total*0.4) ? 1 : 0;
  const sv = on => '<svg viewBox="0 0 24 24" class="'+(on?"on":"")+'" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" style="fill:'+(on?"#F6C744":"rgb(var(--hi) / .14)")+'" stroke="'+(on?"#FFE08A":"none")+'" stroke-width="1"/></svg>';
  return '<div class="stars3" role="img" aria-label="'+n+' von 3 Sternen">'+sv(n>=1)+sv(n>=2)+sv(n>=3)+'</div>';
}
function resultHtml(qz,r,b){
  const N=qz.qs.length, PASS=passFor(N), ok=qz.score>=PASS, rec=done[qkey(r,b)];
  let h='<button class="back" type="button" data-quit>'+ic('arrow-left')+'Zurück zum Fach</button>';
  h+='<h2>'+esc(b.title)+'</h2>';
  h+='<p class="score">'+qz.score+' von '+qz.qs.length+'</p>'+starsHtml(qz.score,N);
  h+='<div class="fb '+(ok?"ok":"bad")+'" role="status"><b class="'+(ok?"ok":"bad")+'">'+(ok?ic('check-circle')+"Geschafft!":ic('retry')+"Noch nicht ganz.")+'</b><p>'+(ok?"Dieses Thema zählt jetzt als geschafft. Dein bester Versuch: "+rec.best+" von "+N+".":"Ab "+PASS+" richtigen Antworten ist das Thema geschafft. Schau dir die Fehler an und versuch es gleich noch einmal.")+'</p>'+
    (qz.islandFull?'<p><b>'+wort('Die Galaxie '+esc(r.name)+' leuchtet jetzt!','Das Riff '+esc(r.name)+' steht in voller Blüte!')+'</b> Alle Themen sind geschafft.</p>':'')+
    (ok && !STUFE.kurs?'<p>'+(qz.zaehlt?'+1 Quiz für deinen Rang.':'Für deinen Rang hat dieses Quiz heute schon gezählt. Morgen zählt es wieder.')+'</p>':'')+
    (qz.newRank && !STUFE.kurs?'<p><b>Neuer Rang: '+esc(qz.newRank.n)+'!</b></p>':'')+'</div>';
  const wrong=qz.res.filter(x => !x.ok);
  if(wrong.length){
    h+='<h3>Das schauen wir uns noch einmal an</h3><ul class="review">';
    wrong.forEach(x => { h+='<li><b>'+nb(esc(x.q))+'</b><small>Deine Antwort: '+nb(esc(x.shown))+'</small><small>Richtig: '+nb(esc(x.right))+(x.e?' · '+nb(esc(x.e)):'')+'</small></li>'; });
    h+='</ul>';
  }
  if(window.WEG) h+=WEG.nachQuiz(qz,r,b);
  h+='<div class="nextrow"><button type="button" class="go" data-again data-focus>'+ic('retry')+'Nochmal versuchen</button><button type="button" class="go ghost" data-quit>Zurück zum Fach</button>'+lernBtn(r,b).replace('Lernstoff','Noch einmal lernen')+'</div>';
  return h;
}
function searchHtml(q){
  const ql=q.toLowerCase(); let out=[], n=0;
  DATA.forEach(r => r.tb.forEach(b => {
    const hits=b.items.filter(it => it.toLowerCase().includes(ql));
    const tipHit=b.tip && b.tip.toLowerCase().includes(ql);
    if(b.title.toLowerCase().includes(ql) || hits.length || tipHit){
      n++; const sub=hits.length?hits.slice(0,2).join(" · "):(tipHit?b.tip:"");
      out.push('<button class="res" type="button" data-go="'+r.id+'" data-tb="'+b.id+'"><b>'+esc(b.title)+'</b> <span class="muted">in '+esc(r.name)+'</span>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</button>');
    } else if(lernHit(r,b,ql)){
      n++; out.push('<button class="res" type="button" data-lern="'+b.id+'" data-r="'+r.id+'"><b>'+ic('book')+esc(b.title)+'</b> <span class="muted">in '+esc(r.name)+'</span><small>Im Lernstoff gefunden</small></button>');
    }
  }));
  return '<button class="back" type="button" data-back>'+ic('arrow-left')+'Zurück zur Karte</button><h2>Suche</h2><p class="muted">'+n+' Treffer für „'+esc(q)+'“</p>'+(out.join("")||'<p>Nichts gefunden. Versuche einen kürzeren Begriff.</p>');
}
let lastPanelKey="";
function drawPanel(anim){
  const p=$("#panel");
  if(state.view==="quiz"){ p.style.setProperty("--c","var(--c-"+state.quiz.rid+",var(--accent))"); p.innerHTML=quizHtml(); }
  else if(state.view==="freund" && window.FQ){ p.style.setProperty("--c","var(--accent)"); p.innerHTML=FQ.html(); }
  else if(state.view==="region"){ p.style.setProperty("--c","var(--c-"+state.region+")"); p.innerHTML=regionHtml(byId(state.region)); }
  else if(state.view==="lern"){ p.style.setProperty("--c","var(--c-"+state.region+")"); const r=byId(state.region); p.innerHTML=lernHtml(r, r.tb.find(x => x.id===state.lernTb)); }
  else if(state.view==="weg"){ p.style.setProperty("--c","var(--c-"+state.region+")"); p.innerHTML=WEG.html(); }
  else if(state.view==="search"){ p.style.setProperty("--c","var(--accent)"); p.innerHTML=searchHtml(state.q); }
  else { p.style.setProperty("--c","var(--accent)"); p.innerHTML=homeHtml(); }
  if(window.LK_BEITRAG && LK_BEITRAG.mount) LK_BEITRAG.mount(p);
  const fq = state.view==="freund" || (state.view==="quiz" && state.quiz && state.quiz.fq);
  p.classList.toggle("fqmode", !!fq);
  const tg = state.view==="quiz" && !!(state.quiz && state.quiz.tag);
  p.classList.toggle("tagmode", tg);
  if(tg) p.style.setProperty("--c","var(--tg)");
  if(fq) p.style.setProperty("--c","var(--fq)");
  const key=state.view+"|"+state.region+"|"+(state.lernTb||"")+"|"+(state.quiz?state.quiz.i:"")+"|"+(window.FQ?FQ.key():"")+"|"+(window.WEG?WEG.key():"");
  if(anim!==false && key!==lastPanelKey){ p.classList.remove("enter"); void p.offsetWidth; p.classList.add("enter"); }
  lastPanelKey=key;
  document.body.dataset.ansicht=state.view;
  drawJetzt(); verlaufAbgleichen();
}
function render(){ $("#layout").dataset.view=state.view; drawMap(); drawPanel(); updateTop(); if(state.view==="quiz") focusPrimary(); }

function go(id,tb){
  state.view="region"; state.region=id; state.focusTb=tb||null; state.q=""; state.quiz=null; $("#q").value="";
  setRoute(id);
  render();
  if(tb){ const el=document.querySelector('[data-tb="'+tb+'"]'); if(el) el.scrollIntoView({block:"start"}); }
  else $("#panel").scrollIntoView({block:"start"});
}
function home(){
  state.view="home"; state.region=null; state.q=""; state.quiz=null; $("#q").value="";
  setRoute(null);
  render(); window.scrollTo(0,0);
}

/* ---------- Kopf ---------- */
function fuerZeile(){ $("#for").textContent = STUFE.kurs ? STUFE.zeile : "Für "+PROFIL.name+": "+wort("Galaxien","Riffe")+" erkunden, Neues verstehen und im Quiz zeigen, was du schon kannst."; }
document.addEventListener("lk-thema", () => { fuerZeile(); if(state.view==="home") drawPanel(false); });
(function head(){
  const a=PROFIL.avatar||{};
  $("#av").innerHTML = window.LERN_AVATAR ? LERN_AVATAR(a.figur, a.farbe) : "";
  $("#eyebrow").textContent = (STUFE.kurs ? LK_KURS.bereich : STUFE.schule)+" · "+STUFE.titel;
  fuerZeile();
  document.title = "Lernlandkarte · "+(STUFE.kurs ? STUFE.titel : PROFIL.name);
  if(STUFE.kurs){ $("#rank").hidden=true; $("#q").placeholder=STUFE.suche; if(!window.LERN_ZUGANG) $("#footInfo").textContent="Dein Fortschritt wird auf diesem Gerät gespeichert."; return; }
  if(!window.LERN_ZUGANG || !LERN_ZUGANG.admin) $("#reset").hidden = true;
})();

/* ---------- Ereignisse ---------- */
$("#mapwrap").addEventListener("click", e => { const n=e.target.closest(".node"); if(n) verlassen(() => go(n.dataset.id)); });
$("#jetzt").addEventListener("click", e => { const w=e.target.closest("[data-weiter]"); if(w) go(w.dataset.weiter, w.dataset.tb); });
$("#mapwrap").addEventListener("keydown", e => { if(e.key==="Enter"||e.key===" "){ const n=e.target.closest(".node"); if(n){ e.preventDefault(); verlassen(() => go(n.dataset.id)); } } });
$("#panel").addEventListener("click", e => {
  const t=e.target;
  if(t.closest("[data-back]")){ home(); return; }
  const wt=t.closest("[data-weiter]"); if(wt){ go(wt.dataset.weiter, wt.dataset.tb); return; }
  const wf=t.closest("[data-wahl]"); if(wf){ wahlUmschalten(wf.dataset.wahl); return; }
  if(t.closest("[data-tag]")){ if(window.TAG) TAG.start(); return; }
  if(t.closest("[data-intro]")){ if(window.LK_INTRO) LK_INTRO.open(); return; }
  if(t.closest("[data-quit]")){ verlassen(() => { if(state.quiz && state.quiz.fq){ FQ.back(); return; } if(state.quiz && state.quiz.tag){ home(); return; } go(state.quiz?state.quiz.rid:state.region); }); return; }
  const ln=t.closest("[data-lern]"); if(ln){ if(ln.dataset.r) state.region=ln.dataset.r; const lr=byId(state.region), lb=lr.tb.find(x => x.id===ln.dataset.lern); if(window.WEG && WEG.hat(lr,lb)){ setRoute(lr.id); WEG.lies(lb.id, state.view==="search" ? state.q : ""); return; } state.view="lern"; state.lernTb=ln.dataset.lern; state.quiz=null; setRoute(state.region); render(); $("#panel").scrollIntoView({block:"start"}); return; }
  const st=t.closest("[data-start]"); if(st){ startQuiz(state.region,st.dataset.start); return; }
  if(t.closest("[data-again]")){ startQuiz(state.quiz.rid,state.quiz.tid); return; }
  const op=t.closest("[data-opt]"); if(op){ waehle(Number(op.dataset.opt)); return; }
  const pr=t.closest("[data-pruef]"); if(pr){ if(state.quiz && state.quiz.sel!=null) answer(state.quiz.sel); return; }
  if(t.closest("[data-check]")){ answer($("#ans").value); return; }
  if(t.closest("[data-next]")){ nextQ(); return; }
  const g=t.closest("[data-go]"); if(g) go(g.dataset.go,g.dataset.tb);
});
$("#panel").addEventListener("keydown", e => { if(e.key==="Enter" && e.target.id==="ans"){ e.preventDefault(); answer(e.target.value); } });
$("#panel").addEventListener("change", e => {
  const cb=e.target.closest("input[data-k]"); if(!cb) return;
  if(cb.checked) done[cb.dataset.k]=1; else delete done[cb.dataset.k];
  save();
  const r=byId(state.region), c=cnt(r), b=r.tb.find(x => x.id===cb.dataset.tb);
  let k=0; b.items.forEach((_,i) => { if(done[ckey(r,b,i)]) k++; });
  $("#rc").textContent=c.d+" von "+c.t+" erledigt"; $("#rb").style.width=(c.t?c.d/c.t*100:0)+"%";
  const nEl=document.querySelector('[data-n="'+b.id+'"]'); if(nEl) nEl.textContent=k+"/"+b.items.length;
  if(cb.checked) sparkle(cb, 10, false);
  drawMap();
});
$("#q").addEventListener("input", e => {
  const v=e.target.value.trim();
  if(v.length>=2){ state.view="search"; state.q=v; state.quiz=null; render(); }
  else if(state.view==="search"){ state.view="home"; state.q=""; render(); }
});
let resetTimer=null;
$("#reset").addEventListener("click", e => {
  const b=e.currentTarget;
  if(b.dataset.armed){
    const wahl=WAHL.map(r => wahlKey(r.id)).filter(k => done[k]);
    done={}; wahl.forEach(k => { done[k]=1; }); save(); clearTimeout(resetTimer);
    b.textContent="Fortschritt zurücksetzen"; b.classList.remove("warn"); delete b.dataset.armed;
    if(state.view==="quiz"){ state.view="region"; state.quiz=null; }
    render();
  } else {
    b.dataset.armed="1"; b.textContent="Wirklich alles löschen? Nochmal tippen"; b.classList.add("warn");
    resetTimer=setTimeout(() => { b.textContent="Fortschritt zurücksetzen"; b.classList.remove("warn"); delete b.dataset.armed; },5000);
  }
});
/* ---------- Sternschweif: die Maus zieht über dem Universum funkelnde Sterne hinter sich her ---------- */
(function sternschweif(){
  if(reduceMotion()) return;
  const host=$("#mapwrap"), cv=document.createElement("canvas"), cx=cv.getContext("2d");
  if(!cx) return;
  cv.className="schweif"; cv.setAttribute("aria-hidden","true");
  document.body.appendChild(cv);
  const P=[], MAX=260; let last=null, raf=0, dpr=1, W=0, H=0;
  function groesse(){ dpr=Math.min(2,window.devicePixelRatio||1); W=innerWidth; H=innerHeight; cv.width=W*dpr; cv.height=H*dpr; }
  groesse(); addEventListener("resize", groesse);
  const hell=() => document.documentElement.dataset.theme==="light";
  const FARBEN=["#FFF6D6","#FFE08A","#F6C744","#FFFFFF","#C9B8FF","#9FE7FF"], FARBEN_HELL=["#D9A22B","#E0A100","#B9822B","#8E6CE0","#F6C744"];
  function neu(x,y,dx,dy){
    if(P.length>=MAX) P.shift();
    const f=hell()?FARBEN_HELL:FARBEN, a=Math.random()*6.283, v=0.15+Math.random()*0.5;
    P.push({x:x, y:y, vx:Math.cos(a)*v-dx*0.03, vy:Math.sin(a)*v-dy*0.03+0.08, t:0, life:500+Math.random()*700,
      r:1+Math.random()*2.4, c:f[(Math.random()*f.length)|0], st:Math.random()<0.28, rot:Math.random()*6.283});
  }
  function funkel(x,y,r,rot){
    // vierzackiger Funkelstern
    cx.save(); cx.translate(x,y); cx.rotate(rot); cx.beginPath();
    for(let k=0;k<8;k++){ const rr=k%2?r*0.28:r*2.4, a=k*Math.PI/4; cx.lineTo(Math.cos(a)*rr, Math.sin(a)*rr); }
    cx.closePath(); cx.fill(); cx.restore();
  }
  /* Thema Unterwasser: Blubberblasen, die aufsteigen, etwas schaukeln, größer werden und am Ende platzen */
  function neuBlase(x,y,dx,dy){
    if(P.length>=90) P.shift();
    P.push({x:x, y:y, vx:-dx*0.02+(Math.random()-0.5)*0.35, vy:-0.35-Math.random()*0.75, t:0, life:1100+Math.random()*1300,
      r:Math.random()<0.2 ? 8+Math.random()*6 : 2.5+Math.random()*5, c:"", rot:Math.random()*6.283});
  }
  function blase(p,r,q){
    const g=1-q, R=p.r*(0.55+0.45*Math.min(1,g*3)), x=p.x+Math.sin(p.rot*1.6)*p.r*0.5, y=p.y, rand=hell()?"14,133,146":"205,247,255";
    if(q<0.1){   // platzt: kurzer Ring mit Tröpfchen
      const k=1-q/0.1; cx.globalAlpha=(1-k)*0.9; cx.strokeStyle="rgb("+rand+")"; cx.lineWidth=1.2; cx.beginPath();
      for(let a=0;a<6;a++){ const w=a*1.047+p.rot, i=R*(1+k*0.3), o=R*(1.25+k*0.5); cx.moveTo(x+Math.cos(w)*i,y+Math.sin(w)*i); cx.lineTo(x+Math.cos(w)*o,y+Math.sin(w)*o); }
      cx.stroke(); return;
    }
    cx.globalAlpha=hell()?0.85:0.9;
    const v=cx.createRadialGradient(x-R*0.3,y-R*0.35,R*0.1,x,y,R);
    v.addColorStop(0,"rgba(255,255,255,"+(hell()?0.75:0.28)+")"); v.addColorStop(0.65,"rgba("+rand+",0.06)"); v.addColorStop(1,"rgba("+rand+",0.38)");
    cx.fillStyle=v; cx.beginPath(); cx.arc(x,y,R,0,6.283); cx.fill();
    cx.strokeStyle="rgba("+rand+",0.8)"; cx.lineWidth=Math.max(0.8,R*0.1); cx.stroke();
    cx.fillStyle="#fff"; cx.beginPath(); cx.arc(x-R*0.38,y-R*0.4,Math.max(0.7,R*0.17),0,6.283); cx.fill();
  }
  let vorher=0;
  function frame(now){
    const dt=Math.min(50, now-(vorher||now)); vorher=now;
    cx.setTransform(dpr,0,0,dpr,0,0); cx.clearRect(0,0,W,H);
    cx.globalCompositeOperation=hell()||wasser()?"source-over":"lighter";
    for(let i=P.length-1;i>=0;i--){
      const p=P[i]; p.t+=dt; if(p.t>=p.life){ P.splice(i,1); continue; }
      const k=dt/16; p.x+=p.vx*k; p.y+=p.vy*k; p.vx*=0.985; p.vy*=0.985; p.rot+=0.04*k;
      const q=1-p.t/p.life, r=p.r*(0.4+q*0.8);
      cx.globalAlpha=Math.min(1,q*1.4); cx.fillStyle=p.c;
      if(wasser()) blase(p,r,q);
      else if(p.st) funkel(p.x,p.y,r,p.rot);
      else { cx.shadowColor=p.c; cx.shadowBlur=hell()?0:8; cx.beginPath(); cx.arc(p.x,p.y,r,0,6.283); cx.fill(); cx.shadowBlur=0; }
    }
    cx.globalAlpha=1;
    if(P.length) raf=requestAnimationFrame(frame); else { raf=0; vorher=0; cx.clearRect(0,0,W,H); }
  }
  host.addEventListener("pointermove", e => {
    const x=e.clientX, y=e.clientY;
    if(wasser()){   // eine Blase je 11 px Weg, nicht bei jedem Zittern
      if(!last) last={x:x,y:y};
      const dx=x-last.x, dy=y-last.y, d=Math.hypot(dx,dy), n=Math.min(6,Math.floor(d/11)); if(!n) return;
      for(let k=1;k<=n;k++) neuBlase(last.x+dx*k/n+(Math.random()-0.5)*14, last.y+dy*k/n+(Math.random()-0.5)*14, dx/n, dy/n);
      last={x:x,y:y}; if(!raf) raf=requestAnimationFrame(frame); return;
    }
    if(last){
      const dx=x-last.x, dy=y-last.y, d=Math.hypot(dx,dy), n=Math.min(8, Math.ceil(d/7));
      for(let k=1;k<=n;k++) neu(last.x+dx*k/n+(Math.random()-0.5)*4, last.y+dy*k/n+(Math.random()-0.5)*4, dx/n, dy/n);
    } else neu(x,y,0,0);
    last={x:x,y:y};
    if(!raf) raf=requestAnimationFrame(frame);
  }, {passive:true});
  host.addEventListener("pointerleave", () => { last=null; });
  addEventListener("scroll", () => { last=null; }, {passive:true});
})();
let lastW=0;
if(window.ResizeObserver){ new ResizeObserver(() => { const w=$("#mapwrap").clientWidth; if(w && Math.abs(w-lastW)>1){ lastW=w; drawMap(); } }).observe($("#mapwrap")); }
(function init(){
  wahlAnwenden();
  const h=hashParams().r;
  if(h && byId(h)){ state.view="region"; state.region=h; }
  // Nach dem Neuladen: die Ebene im Verlauf an das anpassen, was jetzt zu sehen ist
  try{
    history.scrollRestoration="manual";
    ebene=Math.min((history.state && history.state.lk) || 0, tiefe());
    history.replaceState({lk:ebene},"",location.href);
  }catch(e){}
  render();
})();
