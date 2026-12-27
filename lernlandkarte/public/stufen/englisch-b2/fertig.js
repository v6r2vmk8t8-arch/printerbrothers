/* Englisch B2: Lese- und Hörtexte einsetzen, Mischtest bauen. Alle Bereiche sind Pflicht, nicht zum Dazuschalten wie die Wahlfächer. */
DATA.forEach(r => { delete r.wahl; r.tb.forEach(b => { const s=B2_SETS[r.id+"."+b.id]; if(s){ b.sets=s; b.qn=7; delete b.pool; } }); });
/* Mischtest: 20 Fragen aus Grammatik, Wortschatz und Umschreiben, ohne eigenen Lernweg */
DATA.find(r => r.id==="btest").tb.push({ id:"misch", title:"Mischtest quer durch den Kurs", items:["20 Fragen aus Grammatik, Wortschatz und Umschreiben","jedes Mal andere Fragen"], tip:"Schaffst du ihn dreimal an verschiedenen Tagen, sitzt der Stoff.", qn:20,
  pool:DATA.filter(r => r.id==="bgram" || r.id==="bwort").flatMap(r => r.tb).concat(DATA.find(r => r.id==="bschr").tb.filter(b => b.id==="umschreiben")).flatMap(b => b.pool)
    .map(x => { const ohne = q => Object.assign({}, q, {s:undefined}); return typeof x==="function" ? () => ohne(x()) : ohne(x); }) });
LERN["btest.misch"] = "<p>Der Mischtest zieht jedes Mal 20 andere Fragen aus Grammatik, Wortschatz und dem Umschreiben. Ab 16 richtigen Antworten ist er geschafft.</p><p>Merk dir, welche Fragen falsch waren, und wiederhole danach genau diese Themen.</p>";
