/* Geometrisches Zeichnen – Zeichenhilfen für Lernstoff (LG.*) und Bausteine (lernweg-wahl.js).
   Raumkoordinaten: x nach rechts, y nach hinten, z nach oben. Würfelbauten: h[Reihe][Spalte] = Höhe, Reihe 0 ist hinten. */
const GZ = (function () {
  'use strict';
  const r1 = v => Math.round(v*10)/10;
  const weg = (p, c, offen) => '<path class="'+c+'" d="M'+p.map(q => r1(q[0])+","+r1(q[1])).join("L")+(offen ? "" : "Z")+'"/>';
  const text = (x, y, t, c, a) => '<text class="g-x '+(c||"")+'" x="'+r1(x)+'" y="'+r1(y)+'" text-anchor="'+(a||"middle")+'">'+t+"</text>";
  /* SVG passend zu den gezeichneten Punkten */
  function bild(body, pts, label, rand) {
    const m=rand===undefined?8:rand, X=pts.map(p => p[0]), Y=pts.map(p => p[1]), x=Math.min(...X)-m, y=Math.min(...Y)-m, w=Math.max(...X)-x+m, h=Math.max(...Y)-y+m;
    return '<svg class="g" viewBox="'+[x,y,w,h].map(r1).join(" ")+'" role="img" aria-label="'+label+'" style="max-width:'+r1(w)+'px">'+body+"</svg>";
  }
  /* Abbildungen vom Raum auf das Blatt */
  const iso = s => p => [(p[0]-p[1])*.866*s, -(p[0]+p[1])*.5*s-p[2]*s];
  const schraeg = (s, winkel, v) => { const a=winkel*Math.PI/180; return p => [(p[0]+p[1]*v*Math.cos(a))*s, -(p[2]+p[1]*v*Math.sin(a))*s]; };
  const zentral = (s, F, c) => p => { const k=1/(1+p[1]*c); return [(F[0]+(p[0]-F[0])*k)*s, -(F[1]+(p[2]-F[1])*k)*s]; };

  /* Eckiger Körper ohne Einbuchtungen: verdeckte Kanten strichliert */
  function ecken(V, FL, proj, o) {
    o=o||{};
    const M=[0,1,2].map(i => V.reduce((a,v) => a+v[i],0)/V.length), Q=V.map(proj), kanten={};
    let fl="";
    FL.forEach(f => {
      const [a,b,c]=f.map(i => V[i]), u=[0,1,2].map(i => b[i]-a[i]), w=[0,1,2].map(i => c[i]-a[i]);
      const n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
      const g=[0,1,2].reduce((s,i) => s+n[i]*(a[i]-M[i]),0)<0 ? f.slice().reverse() : f;      /* von außen gesehen gegen den Uhrzeiger */
      let fla=0; g.forEach((i,k) => { const p=Q[i], q=Q[g[(k+1)%g.length]]; fla+=p[0]*q[1]-q[0]*p[1]; });
      const da=fla<-1e-6;
      if(da) fl+=weg(g.map(i => Q[i]), o.flaeche||"g-s");
      g.forEach((i,k) => { const j=g[(k+1)%g.length], key=Math.min(i,j)+"-"+Math.max(i,j); kanten[key]=kanten[key]||da; });
    });
    let vorn="", hint="";
    Object.keys(kanten).forEach(k => { const [i,j]=k.split("-").map(Number); if(kanten[k]) vorn+=weg([Q[i],Q[j]],"g-l g-w2",1); else hint+=weg([Q[i],Q[j]],"g-l g-thin g-d",1); });
    return {b:fl+hint+vorn, p:Q};
  }
  const quader = (a,b,c) => [[[0,0,0],[a,0,0],[a,b,0],[0,b,0],[0,0,c],[a,0,c],[a,b,c],[0,b,c]], [[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]];
  const ring = (n, r, z, d) => Array.from({length:n}, (_,i) => { const w=(d||0)+i*2*Math.PI/n; return [Math.cos(w)*r, Math.sin(w)*r, z]; });
  const prisma = (n, r, h, d) => [ring(n,r,0,d).concat(ring(n,r,h,d)), [ring(n,r,0).map((_,i) => i), ring(n,r,0).map((_,i) => n+i)].concat(ring(n,r,0).map((_,i) => [i,(i+1)%n,n+(i+1)%n,n+i]))];
  const pyramide = (n, r, h, d) => [ring(n,r,0,d).concat([[0,0,h]]), [ring(n,r,0).map((_,i) => i)].concat(ring(n,r,0).map((_,i) => [i,(i+1)%n,n]))];

  /* Körper mit Namen */
  const EL = (x,y,rx,ry,c) => '<ellipse class="'+c+'" cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"/>';
  const KOERPER = {
    "Würfel": () => ecken(...quader(1,1,1), schraeg(90,45,.5)),
    "Quader": () => ecken(...quader(1.6,1,.8), schraeg(85,45,.5)),
    "Prisma (dreiseitig)": () => ecken(...prisma(3,.75,1.2,.35), schraeg(85,60,.5)),
    "Prisma (sechsseitig)": () => ecken(...prisma(6,.75,1.1,.2), schraeg(85,60,.5)),
    "Pyramide (vierseitig)": () => ecken(...pyramide(4,.9,1.4,.35), schraeg(85,60,.5)),
    "Zylinder": () => ({b:'<path class="g-s" d="M-55,-100V0A55,18 0 0 0 55,0V-100Z"/>'+'<path class="g-l g-thin g-d" d="M-55,0A55,18 0 0 1 55,0"/><path class="g-l g-w2" d="M-55,-100V0A55,18 0 0 0 55,0V-100"/>'+EL(0,-100,55,18,"g-sf g-l g-w2"), p:[[-55,-118],[55,18]]}),
    "Kegel": () => ({b:'<path class="g-s" d="M0,-120L-55,0A55,18 0 0 0 55,0Z"/><path class="g-l g-thin g-d" d="M-55,0A55,18 0 0 1 55,0"/><path class="g-l g-w2" d="M0,-120L-55,0A55,18 0 0 0 55,0Z"/>', p:[[-55,-120],[55,18]]}),
    "Kugel": () => ({b:'<circle class="g-s" cx="0" cy="0" r="58"/><path class="g-l g-thin g-d" d="M-58,0A58,17 0 0 1 58,0"/><path class="g-l" d="M-58,0A58,17 0 0 0 58,0"/><circle class="g-l g-w2" cx="0" cy="0" r="58"/>', p:[[-58,-58],[58,58]]})
  };
  const koerper = n => { const k=KOERPER[n](); return bild(k.b, k.p, n); };

  /* Würfelbau räumlich; hl: 0 vorne, 1 oben, 2 links hervorgehoben */
  function bau(h, hl) {
    const s=30, q=iso(s), T=h.length, B=h[0].length, c=i => (hl===i ? "g-f2" : ["g-s","g-w","g-sf"][i])+" g-l"; let b="", P=[];
    for(let t=0;t<T;t++) for(let x=B-1;x>=0;x--) for(let z=0;z<h[t][x];z++){
      const y=T-1-t, p=(a,e,f) => { const w=q([x+a,y+e,z+f]); P.push(w); return w; };
      b+=weg([p(0,0,0),p(0,1,0),p(0,1,1),p(0,0,1)],c(2))+weg([p(0,0,0),p(1,0,0),p(1,0,1),p(0,0,1)],c(0))+weg([p(0,0,1),p(1,0,1),p(1,1,1),p(0,1,1)],c(1));
    }
    const v=q([B/2,0,0]), l=q([0,T/2,0]); P.push([v[0]+20,v[1]+28],[l[0]-20,l[1]+28],[v[0]+34,v[1]]);
    b+=text(v[0]+14,v[1]+22,"vorne",hl===0?"g-b":"g-m","start")+text(l[0]-14,l[1]+22,"links",hl===2?"g-b":"g-m","end");
    P.push([v[0]+60,v[1]],[l[0]-52,l[1]]);
    return bild(b,P,"Würfelbau, räumlich gezeichnet",4);
  }
  const auf = h => h[0].map((_,x) => Math.max(...h.map(r => r[x])));      /* von vorne: Höhen von links nach rechts */
  const kreuz = h => h.map(r => Math.max(...r));                            /* von links: Höhen von hinten nach vorne */
  function risse(h, hl) {
    const s=24, A=auf(h), K=kreuz(h), H=Math.max(...A,2), B=A.length, T=K.length, x2=B*s+34, y2=H*s+34; let b="";
    const kasten=(x,y,c) => '<rect class="'+c+' g-l" x="'+x+'" y="'+y+'" width="'+s+'" height="'+s+'"/>';
    A.forEach((n,x) => { for(let z=0;z<n;z++) b+=kasten(x*s,(H-1-z)*s,hl===0?"g-f2":"g-s"); });
    K.forEach((n,x) => { for(let z=0;z<n;z++) b+=kasten(x2+x*s,(H-1-z)*s,hl===2?"g-f2":"g-sf"); });
    h.forEach((r,t) => r.forEach((n,x) => { if(n) b+=kasten(x*s,y2+t*s,hl===1?"g-f2":"g-w"); }));
    b+='<path class="g-l g-thin g-d" d="M-8,'+(H*s+4)+"H"+(x2+T*s+8)+"M"+(x2-17)+",-6V"+(y2+T*s)+'"/>';
    b+=text(B*s/2,H*s+22,"Aufriss",hl===0?"g-b":"")+text(x2+T*s/2,H*s+22,"Kreuzriss",hl===2?"g-b":"")+text(B*s/2,y2+T*s+18,"Grundriss",hl===1?"g-b":"");
    return bild(b,[[-8,-6],[x2+T*s+12,y2+T*s+20]],"Aufriss, Kreuzriss und Grundriss",4);
  }

  /* Schnittfläche in einem Würfel */
  const SCHNITT = {
    "Dreieck": [[.6,0,1],[1,0,.35],[1,.7,1]], "Quadrat": [[0,0,.5],[1,0,.5],[1,1,.5],[0,1,.5]],
    "Rechteck": [[0,0,0],[1,0,0],[1,1,1],[0,1,1]], "Sechseck": [[.5,0,0],[1,.5,0],[1,1,.5],[.5,1,1],[0,.5,1],[0,0,.5]]
  };
  function schnitt(n) {
    const q=schraeg(120,40,.55), k=ecken(...quader(1,1,1), q, {flaeche:"g-w"}), f=SCHNITT[n].map(q);
    return bild(k.b+'<g style="opacity:.82">'+weg(f,"g-f2 g-l g-w2")+"</g>", k.p, "Würfel mit Schnittfläche "+n);
  }
  /* Zylinder mit Schnitt */
  function zylschnitt(n) {
    const k=KOERPER.Zylinder(), S={"Kreis":'<ellipse class="g-f2 g-l g-w2" cx="0" cy="-50" rx="55" ry="18"/>', "Ellipse":'<ellipse class="g-f2 g-l g-w2" cx="0" cy="-48" rx="64" ry="20" transform="rotate(-31 0 -48)"/>', "Rechteck":weg([[-40,-112],[26,-84],[26,16],[-40,-12]],"g-f2 g-l g-w2")};
    return bild(k.b+'<g style="opacity:.85">'+S[n]+"</g>", k.p, "Zylinder mit Schnittfläche "+n);
  }

  /* Quader im Schrägriss, Maße an den Kanten */
  function schraegriss(a, winkel, v) {
    const [x,y,z]=a, s=Math.min(30, 200/(x+y*v)), q=schraeg(s,winkel,v), k=ecken(...quader(x,y,z),q);
    const m1=q([x/2,0,0]), m2=q([x,y/2,0]), m3=q([0,0,z/2]);
    return bild(k.b+text(m1[0],m1[1]+19,x+" cm")+text(m2[0]+8,m2[1]+14,(String(Math.round(y*v*10)/10)).replace(".",",")+" cm","g-b","start")+text(m3[0]-8,m3[1]+5,z+" cm","","end"), k.p.concat([[m3[0]-48,0],[m2[0]+56,m1[1]+24]]), "Quader im Schrägriss", 4);
  }
  /* Quader im Zentralriss mit Fluchtpunkt */
  function zentralriss(fx, fy) {
    const F=[fx,fy], q=zentral(70,F,.42), k=ecken(...quader(1.5,1.6,1.1),q), f=[fx*70,-fy*70]; let s="";
    [[0,0,0],[1.5,0,0],[1.5,0,1.1],[0,0,1.1]].forEach(p => { s+=weg([q(p),f],"g-ray",1); });
    return bild('<path class="g-l g-thin" d="M-96,'+f[1]+'H170"/>'+text(-94,f[1]-6,"Horizont","g-m","start").replace("<text","<text style=\"font-size:14px\"")+s+k.b+'<circle class="g-dot2" cx="'+f[0]+'" cy="'+f[1]+'" r="5"/>'+text(f[0]+(fx>1.5?-10:10),f[1]-10,"F","g-b"), [[-96,Math.min(-90,f[1]-26)],[170,Math.max(8,f[1]+8)]], "Quader im Zentralriss mit Fluchtpunkt", 4);
  }
  /* Punkt im Raum: x nach vorne, y nach rechts, z nach oben (so ist es in Österreich üblich) */
  function punkt(x, y, z) {
    const s=30, q=p => [p[1]*s-p[0]*s*.42, -p[2]*s+p[0]*s*.42], O=[0,0], m=4.6; let b="";
    for(let i=1;i<=4;i++) b+=weg([q([i,0,0]),q([i,4,0])],"g-grid",1)+weg([q([0,i,0]),q([4,i,0])],"g-grid",1);
    b+=weg([O,q([m+.6,0,0])],"g-l",1)+weg([O,q([0,m,0])],"g-l",1)+weg([O,q([0,0,m])],"g-l",1);
    const e=[q([m+1.2,0,0]),q([0,m+.35,0]),q([0,0,m+.25])]; ["x","y","z"].forEach((t,i) => { b+=text(e[i][0],e[i][1]+(i===2?0:5),t,"g-b"); });
    b+=weg([O,q([x,0,0]),q([x,y,0])],"g-c g-w4",1)+weg([q([x,y,0]),q([x,y,z])],"g-c2 g-w4",1)+weg([q([0,y,0]),q([x,y,0])],"g-l g-thin g-d",1);
    const p=q([x,y,z]); b+='<circle class="g-dot2" cx="'+r1(p[0])+'" cy="'+r1(p[1])+'" r="6"/>'+text(p[0]+12,p[1]-8,"P","g-b");
    return bild(b,[e[0],[e[1][0]+8,0],[0,e[2][1]-12],[-80,80]],"Punkt P mit x = "+x+", y = "+y+", z = "+z,8);
  }
  /* Figur auf dem Raster: art 0 Schiebung, 1 Spiegelung, 2 Drehung, 3 Streckung; k = Größe */
  const FAHNE = [[0,0],[0,3],[2,2.5],[0,2]];
  function bewegung(art, k) {
    const s=20, B=14, H=10, o=[[2,3],[2,3],[6,5],[1,1]][art], z=p => [p[0]*s,(H-p[1])*s], u=FAHNE.map(p => [p[0]+o[0],p[1]+o[1]]);
    const f=[p => [p[0]+k,p[1]+1], p => [2*(k+3)-p[0],p[1]], p => { let a=p; for(let i=0;i<k;i++) a=[o[0]-(a[1]-o[1]), o[1]+(a[0]-o[0])]; return a; }, p => [1+(p[0]-1)*k, 1+(p[1]-1)*k]][art], n=u.map(f); let b="";
    for(let i=0;i<=B;i++) b+=weg([[i*s,0],[i*s,H*s]],"g-grid",1); for(let i=0;i<=H;i++) b+=weg([[0,i*s],[B*s,i*s]],"g-grid",1);
    if(art===1) b+=weg([[(k+3)*s,0],[(k+3)*s,H*s]],"g-c2 g-d",1);
    if(art===0) b+=weg([z(u[2]),z(n[2])],"g-ray",1); if(art===2) b+='<circle class="g-dot2" cx="'+z(o)[0]+'" cy="'+z(o)[1]+'" r="5"/>'; if(art===3) b+=[1,2].map(i => weg([z(o),z(n[i])],"g-ray",1)).join("")+'<circle class="g-dot2" cx="'+z(o)[0]+'" cy="'+z(o)[1]+'" r="5"/>';
    return bild(b+weg(u.map(z),"g-w g-l g-w2")+weg(n.map(z),"g-f g-l g-w2"),[[0,0],[B*s,H*s]],["Schiebung","Spiegelung","Drehung","Streckung"][art],3);
  }
  /* Vereinigung, Differenz, Durchschnitt von Platte und Zylinder (von oben gesehen) */
  let nr=0;
  function boole(art) {
    const id="gzb"+(nr++), A='<rect x="10" y="20" width="110" height="90"', K='<circle cx="122" cy="65" r="42"', c=' class="g-f"/>';
    const d='<defs><clipPath id="'+id+'">'+K+'/></clipPath><mask id="'+id+'m"><rect width="180" height="130" fill="#fff"/>'+K+' fill="#000"/></mask></defs>';
    const F=[A+c+K+c, '<g mask="url(#'+id+'m)">'+A+c+"</g>", '<g clip-path="url(#'+id+')">'+A+c+"</g>"][art];
    return bild(d+F+A+' class="g-l g-d"/>'+K+' class="g-l g-d"/>'+text(60,14,"A")+text(140,14,"B"),[[0,0],[175,118]],["Vereinigung","Differenz","Durchschnitt"][art],2);
  }
  /* Würfelnetz: Felder [Spalte, Zeile] */
  function netz(L) {
    const s=30; return bild(L.map(p => '<rect class="g-s g-l" x="'+p[0]*s+'" y="'+p[1]*s+'" width="'+s+'" height="'+s+'"/>').join(""),[[0,0]].concat(L.map(p => [(p[0]+1)*s,(p[1]+1)*s])),"Netz aus "+L.length+" Quadraten",4);
  }
  /* Streckensymmetrale und Winkelsymmetrale mit Zirkelbögen */
  function symmetrale(art) {
    if(!art) return bild('<path class="g-l g-w2" d="M20,80H200"/><path class="g-ray" d="M97.8,2.2A110,110 0 0 1 97.8,157.8M122.2,2.2A110,110 0 0 0 122.2,157.8"/><path class="g-c g-w3" d="M110,4V156"/><path class="g-l" d="M20,74V86M200,74V86"/>'+text(12,100,"A","g-b")+text(208,100,"B","g-b")+text(118,16,"s","g-b","start"),[[4,0],[216,160]],"Streckensymmetrale mit dem Zirkel",2);
    return bild('<path class="g-l g-w2" d="M20,130H210M20,130L150,10"/><path class="g-ray" d="M110,130A90,90 0 0 0 86,69"/><path class="g-ray" d="M167.3,89.8A70,70 0 0 0 141.8,67.6M151.8,92.9A70,70 0 0 0 155.5,60.5"/><path class="g-c g-w3" d="M20,130L200,59.6"/>'+text(12,146,"S","g-b")+text(204,55,"w","g-b"),[[4,4],[214,150]],"Winkelsymmetrale mit dem Zirkel",2);
  }
  if(window.LG) Object.assign(window.LG, {
    "gz-bau":a => bau(a.h), "gz-risse":a => risse(a.h), "gz-koerper":a => koerper(a.n), "gz-schnitt":a => schnitt(a.n), "gz-zyl":a => zylschnitt(a.n),
    "gz-schraeg":a => schraegriss(a.a,a.w,a.v), "gz-zentral":a => zentralriss(a.x,a.y), "gz-punkt":a => punkt(a.x,a.y,a.z), "gz-bewegung":a => bewegung(a.a,a.k), "gz-boole":a => boole(a.a), "gz-netz":a => netz(a.l), "gz-symm":a => symmetrale(a.a)
  });
  return {bau, risse, auf, kreuz, koerper, KOERPER, schraegriss, zentralriss, punkt, bewegung, boole, schnitt, zylschnitt};
})();
/* Abbildung im Lernstoff: Name, Angaben, Unterschrift */
const BILD = (n, a, t) => '<div class="fig" data-g="'+n+'" data-a=\''+JSON.stringify(a)+"'>"+(t||"")+"</div>";
