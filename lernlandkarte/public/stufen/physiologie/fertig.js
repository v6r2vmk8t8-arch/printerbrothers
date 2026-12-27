/* Probetests: Fragen aus allen Themen gemischt, ohne Lernweg. „Deine Kapitel“ lässt weg, was nicht auf der Kapitelliste steht
   (Herz bis Hormone, Beinmuskeln, vegetatives Nervensystem). */
(() => {
  const ZUSATZ = {pkreis:1, pstoff:1, "pbeweg.muskeln":[2], "pnerv.rueckenmark":[2]};   // Bereich ganz oder Nummern der Schritte
  const ohne = q => { const o=Object.assign({},q); delete o.s; return o; };
  const sammle = nurListe => DATA.filter(r => !nurListe || !ZUSATZ[r.id]).flatMap(r => r.tb.flatMap(b => b.pool
    .filter(x => !nurListe || !(ZUSATZ[r.id+"."+b.id]||[]).includes(x.s)).map(x => typeof x==="function" ? () => ohne(x()) : ohne(x))));
  const liste = sammle(true), gesamt = sammle(false);
  DATA.push({id:"pprobe", name:"Probetest", short:["Probetest"], hours:"2 Tests",
    note:"Gemischte Fragen ohne Tipps. Sie sind selbst geschrieben und keine echten Prüfungsfragen. Jede Runde wird neu gemischt.", books:[],
    tb:[
      {id:"kapitel", title:"Deine Kapitel", items:["Kapitel 2, 4, 6, 7, 8, 18 und 19 laut Liste"], tip:"Stell dir einen Wecker auf 15 Minuten. In der echten Prüfung zählt auch das Tempo.", pool:liste, qn:25},
      {id:"alles", title:"Alles gemischt", items:["25 Fragen aus allen 34 Themen, auch aus den Ergänzungen"], tip:"Mach den Test zweimal an verschiedenen Tagen. Was beide Male falsch ist, schaust du dir noch einmal an.", pool:gesamt, qn:25}
    ]});
  DATA.forEach(r => { delete r.wahl; });   // alles Pflicht, nicht zum Dazuschalten wie die Wahlfächer
})();
