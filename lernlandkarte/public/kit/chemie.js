/* Lernlandkarte – Chemie-Grafiken: aufklappbares Periodensystem und Atommodelle (Schalenmodell nach Bohr).
   Im Lernstoff:
     <div class="fig" data-g="pse"></div>                         interaktives Periodensystem (Element antippen → Steckbrief mit Atommodell)
     <div class="fig" data-g="atom" data-a='{"z":3,"info":1}'>…</div>   beschriftetes Atommodell
     <div class="fig" data-g="atom" data-a='{"z":[1,6,11]}'>…</div>     mehrere Atome nebeneinander
   Wird nach lerngrafik.js geladen und hängt sich an window.LG. */
(function () {
  'use strict';
  if (!window.LG) return;
  var LG = window.LG;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var f1 = function (v) { return Math.round(v * 10) / 10; };

  /* ---------- Elemente: Symbol, Name, Atommasse (in eckigen Klammern: künstlich/radioaktiv, Massenzahl des stabilsten Isotops) ---------- */
  var ROH = 'H,Wasserstoff,1.008|He,Helium,4.003|Li,Lithium,6.94|Be,Beryllium,9.012|B,Bor,10.81|C,Kohlenstoff,12.011|N,Stickstoff,14.007|O,Sauerstoff,15.999|F,Fluor,18.998|Ne,Neon,20.180|' +
    'Na,Natrium,22.990|Mg,Magnesium,24.305|Al,Aluminium,26.982|Si,Silicium,28.085|P,Phosphor,30.974|S,Schwefel,32.06|Cl,Chlor,35.45|Ar,Argon,39.95|K,Kalium,39.098|Ca,Calcium,40.078|' +
    'Sc,Scandium,44.956|Ti,Titan,47.867|V,Vanadium,50.942|Cr,Chrom,51.996|Mn,Mangan,54.938|Fe,Eisen,55.845|Co,Cobalt,58.933|Ni,Nickel,58.693|Cu,Kupfer,63.546|Zn,Zink,65.38|' +
    'Ga,Gallium,69.723|Ge,Germanium,72.630|As,Arsen,74.922|Se,Selen,78.971|Br,Brom,79.904|Kr,Krypton,83.798|Rb,Rubidium,85.468|Sr,Strontium,87.62|Y,Yttrium,88.906|Zr,Zirconium,91.224|' +
    'Nb,Niob,92.906|Mo,Molybdän,95.95|Tc,Technetium,[98]|Ru,Ruthenium,101.07|Rh,Rhodium,102.91|Pd,Palladium,106.42|Ag,Silber,107.87|Cd,Cadmium,112.41|In,Indium,114.82|Sn,Zinn,118.71|' +
    'Sb,Antimon,121.76|Te,Tellur,127.60|I,Iod,126.90|Xe,Xenon,131.29|Cs,Caesium,132.91|Ba,Barium,137.33|La,Lanthan,138.91|Ce,Cer,140.12|Pr,Praseodym,140.91|Nd,Neodym,144.24|' +
    'Pm,Promethium,[145]|Sm,Samarium,150.36|Eu,Europium,151.96|Gd,Gadolinium,157.25|Tb,Terbium,158.93|Dy,Dysprosium,162.50|Ho,Holmium,164.93|Er,Erbium,167.26|Tm,Thulium,168.93|Yb,Ytterbium,173.05|' +
    'Lu,Lutetium,174.97|Hf,Hafnium,178.49|Ta,Tantal,180.95|W,Wolfram,183.84|Re,Rhenium,186.21|Os,Osmium,190.23|Ir,Iridium,192.22|Pt,Platin,195.08|Au,Gold,196.97|Hg,Quecksilber,200.59|' +
    'Tl,Thallium,204.38|Pb,Blei,207.2|Bi,Bismut,208.98|Po,Polonium,[209]|At,Astat,[210]|Rn,Radon,[222]|Fr,Francium,[223]|Ra,Radium,[226]|Ac,Actinium,[227]|Th,Thorium,232.04|' +
    'Pa,Protactinium,231.04|U,Uran,238.03|Np,Neptunium,[237]|Pu,Plutonium,[244]|Am,Americium,[243]|Cm,Curium,[247]|Bk,Berkelium,[247]|Cf,Californium,[251]|Es,Einsteinium,[252]|Fm,Fermium,[257]|' +
    'Md,Mendelevium,[258]|No,Nobelium,[259]|Lr,Lawrencium,[266]|Rf,Rutherfordium,[267]|Db,Dubnium,[268]|Sg,Seaborgium,[269]|Bh,Bohrium,[270]|Hs,Hassium,[269]|Mt,Meitnerium,[278]|Ds,Darmstadtium,[281]|' +
    'Rg,Roentgenium,[282]|Cn,Copernicium,[285]|Nh,Nihonium,[286]|Fl,Flerovium,[289]|Mc,Moscovium,[290]|Lv,Livermorium,[293]|Ts,Tenness,[294]|Og,Oganesson,[294]';

  var KAT = {
    alkali: { n: 'Alkalimetalle', f: '#FF6B6B' },
    erdalkali: { n: 'Erdalkalimetalle', f: '#FF922B' },
    uebergang: { n: 'Übergangsmetalle', f: '#FCC419' },
    metall: { n: 'Weitere Metalle', f: '#94D82D' },
    halbmetall: { n: 'Halbmetalle', f: '#20C997' },
    nichtmetall: { n: 'Nichtmetalle', f: '#339AF0' },
    halogen: { n: 'Halogene', f: '#845EF7' },
    edelgas: { n: 'Edelgase', f: '#CC5DE8' },
    lanthanoid: { n: 'Lanthanoide', f: '#F06595' },
    actinoid: { n: 'Actinoide', f: '#C08457' }
  };
  function inL(z, l) { return l.indexOf(z) >= 0; }
  function kat(z) {
    if (inL(z, [3, 11, 19, 37, 55, 87])) return 'alkali';
    if (inL(z, [4, 12, 20, 38, 56, 88])) return 'erdalkali';
    if (z >= 57 && z <= 71) return 'lanthanoid';
    if (z >= 89 && z <= 103) return 'actinoid';
    if ((z >= 21 && z <= 30) || (z >= 39 && z <= 48) || (z >= 72 && z <= 80) || (z >= 104 && z <= 112)) return 'uebergang';
    if (inL(z, [9, 17, 35, 53, 85, 117])) return 'halogen';
    if (inL(z, [2, 10, 18, 36, 54, 86, 118])) return 'edelgas';
    if (inL(z, [1, 6, 7, 8, 15, 16, 34])) return 'nichtmetall';
    if (inL(z, [5, 14, 32, 33, 51, 52])) return 'halbmetall';
    return 'metall';
  }
  /* Platz im Periodensystem: Periode (Zeile) und Gruppe (Spalte 1–18); Lanthanoide/Actinoide in eigenen Zeilen */
  function platz(z) {
    var p, g, f = 0;
    if (z <= 2) { p = 1; g = z === 1 ? 1 : 18; }
    else if (z <= 18) { p = z <= 10 ? 2 : 3; var s = p === 2 ? 3 : 11, k = z - s; g = k < 2 ? k + 1 : k + 11; }
    else if (z <= 54) { p = z <= 36 ? 4 : 5; g = z - (p === 4 ? 18 : 36); }
    else if (z <= 86) { p = 6; if (z <= 56) g = z - 54; else if (z <= 71) { g = 3; f = 1; } else g = z - 68; }
    else { p = 7; if (z <= 88) g = z - 86; else if (z <= 103) { g = 3; f = 2; } else g = z - 100; }
    return { p: p, g: g, f: f };
  }
  /* Elektronen je Schale (K, L, M …) nach der Aufbau-Regel, mit den bekannten Ausnahmen */
  var ORB = [[1, 0], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [3, 2], [4, 1], [5, 0], [4, 2], [5, 1], [6, 0], [4, 3], [5, 2], [6, 1], [7, 0], [5, 3], [6, 2], [7, 1]];
  var AUSN = { 24: [[4, 0, -1], [3, 2, 1]], 29: [[4, 0, -1], [3, 2, 1]], 41: [[5, 0, -1], [4, 2, 1]], 42: [[5, 0, -1], [4, 2, 1]], 44: [[5, 0, -1], [4, 2, 1]], 45: [[5, 0, -1], [4, 2, 1]],
    46: [[5, 0, -2], [4, 2, 2]], 47: [[5, 0, -1], [4, 2, 1]], 57: [[4, 3, -1], [5, 2, 1]], 58: [[4, 3, -1], [5, 2, 1]], 64: [[4, 3, -1], [5, 2, 1]], 78: [[6, 0, -1], [5, 2, 1]], 79: [[6, 0, -1], [5, 2, 1]],
    89: [[5, 3, -1], [6, 2, 1]], 90: [[5, 3, -2], [6, 2, 2]], 91: [[5, 3, -1], [6, 2, 1]], 92: [[5, 3, -1], [6, 2, 1]], 93: [[5, 3, -1], [6, 2, 1]], 96: [[5, 3, -1], [6, 2, 1]], 103: [[6, 2, -1], [7, 1, 1]] };
  function schalen(z) {
    var sh = [0, 0, 0, 0, 0, 0, 0], rest = z;
    ORB.forEach(function (o) { var k = Math.min(rest, 2 * (2 * o[1] + 1)); sh[o[0] - 1] += k; rest -= k; });
    (AUSN[z] || []).forEach(function (a) { sh[a[0] - 1] += a[2]; });
    while (sh.length && !sh[sh.length - 1]) sh.pop();
    return sh;
  }
  var GAS = [1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86], FLUESSIG = [35, 80];

  var FAKT = {
    1: 'Leichtestes und häufigstes Element im Universum. In der Sonne verschmelzen Wasserstoffkerne zu Helium – so entsteht Sonnenenergie.',
    2: 'Edelgas, leichter als Luft – darum steigen Heliumballons. Es reagiert praktisch mit nichts.',
    3: 'Leichtestes Metall. Steckt in den Akkus von Handys und E-Autos.',
    6: 'Grundbaustein aller Lebewesen. Diamant und Grafit (Bleistiftmine) sind beide reiner Kohlenstoff.',
    7: 'Macht 78 % der Luft aus. Wichtig für Eiweiße in unserem Körper und für Dünger.',
    8: 'Macht 21 % der Luft aus. Wir brauchen ihn zum Atmen, und Feuer braucht ihn zum Brennen.',
    9: 'Das reaktionsfreudigste Element. Fluorid in der Zahnpasta härtet den Zahnschmelz.',
    10: 'Edelgas, das in Leuchtreklamen rot-orange leuchtet.',
    11: 'Weiches Metall, das man mit dem Messer schneiden kann und das heftig mit Wasser reagiert. Mit Chlor bildet es Kochsalz (NaCl).',
    12: 'Leichtmetall, das mit grellweißem Licht verbrennt (Feuerwerk, Wunderkerzen). Wichtig für Muskeln.',
    13: 'Häufigstes Metall der Erdkruste. Alufolie, Getränkedosen, Fahrräder und Flugzeuge.',
    14: 'Halbmetall und Hauptbestandteil von Sand. Computerchips und Solarzellen bestehen aus Silicium.',
    15: 'Steckt in Knochen, Zähnen und in der Erbsubstanz (DNA). Roter Phosphor ist auf der Reibfläche von Zündholzschachteln.',
    16: 'Gelber Feststoff. Viele Schwefelverbindungen riechen nach faulen Eiern.',
    17: 'Giftiges, gelbgrünes Gas. Desinfiziert Schwimmbadwasser – im Kochsalz ist es harmlos gebunden.',
    18: 'Edelgas, knapp 1 % der Luft. Schutzgas beim Schweißen.',
    19: 'Reagiert noch heftiger mit Wasser als Natrium. Wichtig für Nerven und Muskeln – Bananen enthalten viel Kalium.',
    20: 'Baustoff für Knochen und Zähne. Kalk, Kreide und Marmor bestehen aus Calciumcarbonat.',
    22: 'Leicht und sehr fest. Hüftprothesen, Fahrradrahmen und Brillengestelle.',
    24: 'Glänzende Chromschichten schützen vor Rost. Edelstahl enthält Chrom.',
    26: 'Das wichtigste Gebrauchsmetall (Stahl). Im Blut transportiert Eisen den Sauerstoff.',
    28: 'Steckt in Euromünzen und in Edelstahl. Manche Menschen haben eine Nickelallergie.',
    29: 'Leitet Strom sehr gut – darum sind Kabel aus Kupfer. An der Luft wird es grün (Patina).',
    30: 'Schützt Eisen vor Rost (verzinkte Zäune). Mit Kupfer bildet es Messing.',
    35: 'Eines von nur zwei Elementen, die bei Zimmertemperatur flüssig sind – das andere ist Quecksilber.',
    47: 'Leitet Strom und Wärme besser als jedes andere Metall. Schmuck, Münzen und Besteck.',
    50: 'Zinnfiguren, Lötzinn und Konservendosen (Weißblech). Mit Kupfer bildet es Bronze.',
    53: 'Steckt im Speisesalz (jodiertes Salz), weil die Schilddrüse es braucht.',
    54: 'Edelgas für besonders helle Autoscheinwerfer (Xenonlicht).',
    55: 'Mit Caesium-Atomuhren ist festgelegt, wie lang eine Sekunde dauert.',
    74: 'Höchster Schmelzpunkt aller Metalle (über 3400 °C) – darum der Glühdraht in alten Glühbirnen.',
    78: 'Edelmetall, steckt im Katalysator von Autos.',
    79: 'Edelmetall, das nie rostet. Sehr dehnbar: Aus 1 g Gold lässt sich ein Draht von über 2 km Länge ziehen.',
    80: 'Das einzige Metall, das bei Zimmertemperatur flüssig ist. Giftig – früher in Fieberthermometern.',
    82: 'Schweres, giftiges Metall. Schirmt Röntgenstrahlen ab (Bleischürze beim Zahnarzt).',
    86: 'Radioaktives Edelgas, das in manchen Gegenden aus dem Boden in Keller dringt.',
    92: 'Radioaktiv, Brennstoff in Atomkraftwerken. Österreich nutzt keine Atomkraft (Zwentendorf 1978).',
    94: 'Radioaktiv, kommt in der Natur fast nicht vor.'
  };

  var EL = [null];
  ROH.split('|').forEach(function (t, i) {
    var a = t.split(','), z = i + 1, kuenstlich = a[2].charAt(0) === '[', m = parseFloat(a[2].replace(/[\[\]]/g, ''));
    EL.push({ z: z, s: a[0], n: a[1], m: m, mt: kuenstlich ? '[' + m + ']' : String(a[2]).replace('.', ','), radio: kuenstlich, k: kat(z), pl: platz(z), sh: schalen(z) });
  });
  window.LK_ELEMENTE = EL;

  /* ---------- Atommodell (Schalenmodell): Kern aus Protonen und Neutronen, Elektronen kreisen auf Schalen ---------- */
  function kern(cx, cy, p, n) {
    var tot = p + n, max = 60, zeig = Math.min(tot, max), rp = zeig > 30 ? 3.6 : 4.6, c = rp * 0.98, s = '';
    var pz = Math.round(zeig * p / tot), out = [];
    for (var i = 0; i < zeig; i++) out.push(i);
    // Protonen gleichmäßig unter die Neutronen mischen
    var ist = 0;
    for (var j = 0; j < zeig; j++) {
      var soll = Math.round((j + 1) * pz / zeig), isP = soll > ist; if (isP) ist++;
      var r = c * Math.sqrt(j + 0.5), a = j * 2.39996;
      s += '<circle class="' + (isP ? 'ch-p' : 'ch-n') + '" cx="' + f1(cx + Math.cos(a) * r) + '" cy="' + f1(cy + Math.sin(a) * r) + '" r="' + rp + '"/>';
    }
    return { s: s, r: c * Math.sqrt(zeig) + rp };
  }
  function neutronen(e) { return Math.round(e.m) - e.z; }
  function atomSvg(z, opt) {
    opt = opt || {};
    var e = EL[z], W = opt.w || 300, cx = W / 2, cy = opt.h ? opt.h / 2 : W / 2, R = Math.min(cx, cy) - 12;
    var k = kern(cx, cy, z, neutronen(e)), s = '', sh = e.sh, S = sh.length;
    var eAus = null, r0 = k.r + 14, step = S > 1 ? (R - r0) / (S - 1) : 0;
    if (S === 1) r0 = Math.min(R, k.r + 34);
    s += '<circle class="ch-glow" cx="' + cx + '" cy="' + cy + '" r="' + f1(k.r + 10) + '"/>';
    sh.forEach(function (cnt, i) {
      var r = r0 + i * step, er = cnt > 18 ? 2.6 : cnt > 8 ? 3.3 : 4.2;
      s += '<circle class="ch-bahn" cx="' + cx + '" cy="' + cy + '" r="' + f1(r) + '"/>';
      s += '<g class="' + (opt.still ? 'ch-st' : 'ch-sh') + '" style="transform-origin:' + cx + 'px ' + cy + 'px;animation-duration:' + (8 + i * 5) + 's' + (i % 2 ? ';animation-direction:reverse' : '') + '">';
      for (var j = 0; j < cnt; j++) {
        var a = -Math.PI / 2 + j * 2 * Math.PI / cnt + i * 0.4;
        if (i === S - 1 && j === 0) eAus = [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
        s += '<circle class="ch-e" cx="' + f1(cx + Math.cos(a) * r) + '" cy="' + f1(cy + Math.sin(a) * r) + '" r="' + er + '"/>';
      }
      s += '</g>';
      if (opt.schalen && S <= 4) s += '<text class="ch-sl" x="' + f1(cx + r * 0.71 + 4) + '" y="' + f1(cy - r * 0.71 - 4) + '">' + 'KLMNOPQ'.charAt(i) + '</text>';
    });
    s += k.s;
    return { s: s, kr: k.r, r0: r0, rmax: r0 + (S - 1) * step, e: eAus };
  }

  /* Beschriftetes Atommodell oder mehrere Atome nebeneinander */
  LG.atom = function (a) {
    var zs = [].concat(a.z || 3);
    if (zs.length > 1) {
      var w = 190, s = '';
      zs.forEach(function (z, i) {
        var e = EL[z], A = atomSvg(z, { w: w, h: w });
        s += '<g transform="translate(' + (i * w) + ',0)">' + A.s + '</g>' +
          '<text class="g-x g-b" x="' + (i * w + w / 2) + '" y="' + (w + 18) + '" text-anchor="middle">' + esc(e.n) + ' (' + e.s + ')</text>' +
          '<text class="g-x g-m g-s12" x="' + (i * w + w / 2) + '" y="' + (w + 36) + '" text-anchor="middle">Schalen: ' + e.sh.join(' · ') + '</text>';
      });
      return '<svg class="g ch" viewBox="0 0 ' + (zs.length * w) + ' ' + (w + 44) + '" role="img" aria-label="Atommodelle" style="max-width:' + (zs.length * w) + 'px">' + s + '</svg>' + legende();
    }
    var z = zs[0], e = EL[z], W = 480, H = 300, A = atomSvg(z, { w: 300, h: 300, schalen: 1, still: !!a.info }), s2 = '<g transform="translate(90,0)">' + A.s + '</g>';
    if (a.info) {
      var cx = 240, cy = 150, lab = function (x1, y1, x2, y2, t, anc) {
        return '<line class="ch-pfeil" x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '"/><circle class="ch-pp" cx="' + f1(x2) + '" cy="' + f1(y2) + '" r="2.2"/>' +
          '<text class="g-x g-b g-s13" x="' + f1(x1 + (anc === 'end' ? -4 : 4)) + '" y="' + f1(y1 + 4) + '" text-anchor="' + anc + '">' + t + '</text>';
      };
      s2 += lab(70, 40, cx - 6, cy - A.kr + 6, 'Atomkern', 'end');
      s2 += lab(70, 268, cx - A.rmax * 0.7, cy + A.rmax * 0.7, 'Atomhülle', 'end');
      s2 += lab(410, 268, cx + A.r0 * 0.7, cy + A.r0 * 0.7, 'Schale ' + (e.sh.length > 1 ? 'K' : ''), 'start');
      s2 += lab(410, 40, A.e[0] + 90 + 4, A.e[1] - 3, 'Elektron', 'start');
    }
    return '<svg class="g ch" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Atommodell von ' + esc(e.n) + '" style="max-width:' + W + 'px">' + s2 + '</svg>' +
      '<p class="ch-sum"><b>' + esc(e.n) + ' (' + e.s + ')</b> · Ordnungszahl ' + z + ' · ' + z + ' Protonen, ' + neutronen(e) + ' Neutronen, ' + z + ' Elektronen · Schalen ' + e.sh.join(' · ') + '</p>' + legende();
  };
  function legende() {
    return '<p class="ch-leg"><span><i class="ch-p"></i>Proton (+)</span><span><i class="ch-n"></i>Neutron (neutral)</span><span><i class="ch-e"></i>Elektron (−)</span></p>';
  }

  /* ---------- Periodensystem ---------- */
  var ROEM = { 1: 'I', 2: 'II', 13: 'III', 14: 'IV', 15: 'V', 16: 'VI', 17: 'VII', 18: 'VIII' };
  LG.pse = function () {
    var cells = '';
    for (var g = 1; g <= 18; g++) cells += '<span class="pse-gn" style="grid-column:' + (g + 1) + ';grid-row:1">' + (ROEM[g] ? '<b>' + ROEM[g] + '</b>' : '') + '<small>' + g + '</small></span>';
    for (var p = 1; p <= 7; p++) cells += '<span class="pse-pn" style="grid-row:' + (p + 1) + '">' + p + '</span>';
    for (var z = 1; z <= 118; z++) {
      var e = EL[z], row = e.pl.f ? e.pl.f + 9 : e.pl.p + 1, col = e.pl.f ? (z - (e.pl.f === 1 ? 57 : 89) + 4) : e.pl.g + 1;
      cells += '<button type="button" class="pse-el" data-z="' + z + '" data-k="' + e.k + '" style="grid-row:' + row + ';grid-column:' + col + ';--k:' + KAT[e.k].f + '" aria-label="' + esc(e.n) + ', Ordnungszahl ' + z + '">' +
        '<small>' + z + '</small><b>' + e.s + '</b><span>' + esc(e.n) + '</span></button>';
    }
    cells += '<span class="pse-fh" style="grid-row:7;grid-column:4;--k:' + KAT.lanthanoid.f + '">57–71</span><span class="pse-fh" style="grid-row:8;grid-column:4;--k:' + KAT.actinoid.f + '">89–103</span>';
    cells += '<span class="pse-gap" style="grid-row:9;grid-column:1/-1"></span>';
    var leg = Object.keys(KAT).map(function (k) { return '<button type="button" class="pse-kat" data-kat="' + k + '" style="--k:' + KAT[k].f + '"><i></i>' + KAT[k].n + '</button>'; }).join('');
    return '<div class="pse" data-pse>' +
      '<p class="pse-tip">Tippe auf ein Element – dann klappt sein Steckbrief mit Atommodell auf. Die Farben zeigen die Elementfamilien, ein Tipp auf eine Familie hebt sie hervor. Am Handy die Tabelle seitlich wischen.</p>' +
      '<div class="pse-scroll"><div class="pse-grid">' + cells + '</div></div>' +
      '<div class="pse-legende">' + leg + '</div>' +
      '<div class="pse-info" data-pse-info hidden></div></div>';
  };

  function steckbrief(z) {
    var e = EL[z], hg = ROEM[e.pl.g] && !e.pl.f, ve = hg ? (z === 2 ? 2 : (e.pl.g <= 2 ? e.pl.g : e.pl.g - 10)) : null;
    var zust = inL(z, GAS) ? 'gasförmig' : inL(z, FLUESSIG) ? 'flüssig' : 'fest';
    var A = atomSvg(z, { w: 260, h: 260, schalen: 1 });
    var gruppe = e.pl.f ? (e.pl.f === 1 ? 'Lanthanoide' : 'Actinoide') + ' (Periode ' + e.pl.p + ')' : (hg ? ROEM[e.pl.g] + '. Hauptgruppe' : 'Nebengruppe') + ' · Gruppe ' + e.pl.g + ' · Periode ' + e.pl.p;
    return '<div class="pse-card" style="--k:' + KAT[e.k].f + '">' +
      '<button type="button" class="pse-x" data-pse-zu aria-label="Steckbrief schließen">×</button>' +
      '<div class="pse-kopf"><span class="pse-big"><small>' + z + '</small><b>' + e.s + '</b><span>' + e.mt + '</span></span>' +
      '<div><p class="pse-name">' + esc(e.n) + '</p><p class="pse-kat1"><i></i>' + KAT[e.k].n + '</p><p class="pse-pos">' + gruppe + '</p></div></div>' +
      '<div class="pse-body"><svg class="g ch" viewBox="0 0 260 260" role="img" aria-label="Atommodell von ' + esc(e.n) + '">' + A.s + '</svg>' +
      '<dl><dt>Protonen</dt><dd>' + z + '</dd>' +
      '<dt>Elektronen</dt><dd>' + z + '</dd>' +
      '<dt>Neutronen</dt><dd>' + (z > 20 || e.radio ? 'ca. ' : '') + neutronen(e) + '</dd>' +
      '<dt>Schalen</dt><dd>' + e.sh.length + ' (' + e.sh.join(' · ') + ')</dd>' +
      (ve ? '<dt>Außenelektronen</dt><dd>' + ve + '</dd>' : '') +
      '<dt>Atommasse</dt><dd>' + e.mt + ' u</dd>' +
      '<dt>Bei 20 °C</dt><dd>' + zust + (e.radio || z >= 84 ? ', radioaktiv' : '') + '</dd></dl></div>' +
      (FAKT[z] ? '<p class="pse-fakt">' + FAKT[z] + '</p>' : '') +
      '<p class="pse-merk">Ordnungszahl ' + z + ' = ' + z + ' Protonen im Kern. Im neutralen Atom gibt es genauso viele Elektronen. ' +
      (hg ? 'Die ' + ROEM[e.pl.g] + '. Hauptgruppe bedeutet ' + ve + ' Außenelektron' + (ve > 1 ? 'en' : '') + ', Periode ' + e.pl.p + ' bedeutet ' + e.pl.p + ' Schale' + (e.pl.p > 1 ? 'n' : '') + '.' : 'Bei den Nebengruppen füllen sich auch innere Schalen auf.') + '</p>' +
      legende() + '</div>';
  }

  document.addEventListener('click', function (ev) {
    var t = ev.target.closest && ev.target.closest('.pse-el,[data-pse-zu],.pse-kat');
    if (!t) return;
    var root = t.closest('[data-pse]'); if (!root) return;
    var info = root.querySelector('[data-pse-info]');
    if (t.hasAttribute('data-pse-zu')) { info.hidden = true; info.innerHTML = ''; root.querySelectorAll('.pse-el.on').forEach(function (b) { b.classList.remove('on'); }); return; }
    if (t.classList.contains('pse-kat')) {
      var k = t.dataset.kat, an = root.dataset.kat === k ? '' : k;
      root.dataset.kat = an;
      root.querySelectorAll('.pse-kat').forEach(function (b) { b.classList.toggle('on', b.dataset.kat === an); });
      return;
    }
    var z = +t.dataset.z;
    root.querySelectorAll('.pse-el.on').forEach(function (b) { b.classList.remove('on'); });
    t.classList.add('on');
    info.innerHTML = steckbrief(z); info.hidden = false;
    info.classList.remove('neu'); void info.offsetWidth; info.classList.add('neu');
    if (info.scrollIntoView && innerWidth < 900) info.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  /* ---------- Aussehen ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '.ch .ch-p{fill:#FF6B6B;stroke:#C92A2A;stroke-width:.8}',
    '.ch .ch-n{fill:#ADB5BD;stroke:#6C757D;stroke-width:.8}',
    '.ch .ch-e{fill:#4DABF7;stroke:#1864AB;stroke-width:.8}',
    '.ch .ch-glow{fill:color-mix(in oklab,#FF6B6B 18%,transparent)}',
    '.ch .ch-bahn{fill:none;stroke:color-mix(in oklab,var(--ink) 30%,transparent);stroke-width:1.2;stroke-dasharray:3 4}',
    '.ch .ch-sl{fill:var(--muted);font:700 11px var(--body,system-ui)}',
    '.ch .ch-pfeil{stroke:var(--muted);stroke-width:1.2}.ch .ch-pp{fill:var(--ink)}',
    '.ch-sh{animation:ch-dreh 10s linear infinite;transform-box:view-box}',
    '@keyframes ch-dreh{to{transform:rotate(1turn)}}',
    '.ch-sum{margin:10px 0 0;text-align:center;font-size:.92rem}',
    '.ch-leg{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 16px;margin:8px 0 0;font-size:.85rem;color:var(--muted)}',
    '.ch-leg span{display:inline-flex;align-items:center;gap:6px}.ch-leg i{width:11px;height:11px;border-radius:50%;display:inline-block}',
    '.ch-leg i.ch-p{background:#FF6B6B}.ch-leg i.ch-n{background:#ADB5BD}.ch-leg i.ch-e{background:#4DABF7}',
    '.pse-tip{margin:0 0 10px;font-size:.9rem;color:var(--muted)}',
    '.pse-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;padding:6px 6px 8px;container-type:inline-size}',
    '.pse-grid{display:grid;grid-template-columns:14px repeat(18,minmax(21px,1fr));grid-template-rows:auto repeat(7,minmax(34px,auto)) 10px repeat(2,minmax(34px,auto));gap:2px;min-width:420px}',
    '.pse-gn{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;font-size:.62rem;color:var(--muted);line-height:1.1;padding-bottom:2px}.pse-gn b{color:var(--ink);font-size:.7rem}',
    '.pse-pn{grid-column:1;display:flex;align-items:center;justify-content:center;font-size:.7rem;color:var(--muted);font-weight:700}',
    '.pse-gap{height:10px}',
    '.pse-el,.pse-fh{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2px 1px;border-radius:6px;border:1px solid color-mix(in oklab,var(--k) 70%,transparent);background:color-mix(in oklab,var(--k) 20%,var(--surface));color:var(--ink);font:inherit;cursor:pointer;line-height:1;min-width:0;transition:transform .12s,background .15s,opacity .2s}',
    '.pse-fh{cursor:default;font-size:.6rem;font-weight:700;color:var(--muted);border-style:dashed}',
    '.pse-el small{font-size:.55rem;opacity:.8}',
    '.pse-el b{font-size:.92rem;margin:2px 0 1px}',
    '.pse-el span{font-size:.46rem;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:.85}',
    '.pse-el:hover{transform:scale(1.18);z-index:2;background:color-mix(in oklab,var(--k) 45%,var(--surface));box-shadow:0 4px 14px rgba(0,0,0,.35)}',
    '.pse-el:focus-visible{outline:2px solid var(--gold,#F6C744);outline-offset:1px;z-index:2}',
    '.pse-el.on{background:var(--k);color:#111;transform:scale(1.12);z-index:3;box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--k),0 0 18px var(--k)}',
    '.pse[data-kat]:not([data-kat=""]) .pse-el{opacity:.18}',
    '.pse .pse-el.on{opacity:1!important}',
    '.pse[data-kat="alkali"] .pse-el[data-k="alkali"],.pse[data-kat="erdalkali"] .pse-el[data-k="erdalkali"],.pse[data-kat="uebergang"] .pse-el[data-k="uebergang"],.pse[data-kat="metall"] .pse-el[data-k="metall"],.pse[data-kat="halbmetall"] .pse-el[data-k="halbmetall"],.pse[data-kat="nichtmetall"] .pse-el[data-k="nichtmetall"],.pse[data-kat="halogen"] .pse-el[data-k="halogen"],.pse[data-kat="edelgas"] .pse-el[data-k="edelgas"],.pse[data-kat="lanthanoid"] .pse-el[data-k="lanthanoid"],.pse[data-kat="actinoid"] .pse-el[data-k="actinoid"]{opacity:1}',
    '.pse-legende{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}',
    '.pse-kat{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;border:1px solid color-mix(in oklab,var(--k) 55%,transparent);background:transparent;color:var(--ink);font:600 .78rem var(--body,system-ui);cursor:pointer}',
    '.pse-kat i{width:10px;height:10px;border-radius:3px;background:var(--k)}',
    '.pse-kat.on{background:color-mix(in oklab,var(--k) 30%,transparent)}',
    '.pse-info{margin-top:14px}',
    '.pse-info.neu .pse-card{animation:pse-auf .35s cubic-bezier(.2,.9,.3,1.2)}',
    '@keyframes pse-auf{from{opacity:0;transform:translateY(-8px) scale(.97)}}',
    '.pse-card{position:relative;padding:16px;border-radius:16px;border:1px solid color-mix(in oklab,var(--k) 60%,transparent);background:linear-gradient(160deg,color-mix(in oklab,var(--k) 16%,var(--surface)),var(--surface) 70%);text-align:left}',
    '.pse-x{position:absolute;top:8px;right:10px;width:36px;height:36px;border-radius:50%;border:0;background:transparent;color:var(--muted);font-size:1.5rem;cursor:pointer}',
    '.pse-x:hover{background:rgb(var(--hi,255 255 255) / .08);color:var(--ink)}',
    '.pse-kopf{display:flex;gap:14px;align-items:center}',
    '.pse-big{flex:0 0 auto;width:76px;height:84px;border-radius:12px;background:var(--k);color:#111;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;box-shadow:0 0 22px color-mix(in oklab,var(--k) 55%,transparent)}',
    '.pse-big small{font-size:.75rem;font-weight:700}.pse-big b{font:800 2rem var(--display,serif);margin:3px 0}.pse-big span{font-size:.66rem;font-weight:600}',
    '.pse-kopf .pse-name{margin:0;font:700 1.4rem var(--display,serif)}',
    '.pse-kat1{margin:4px 0 0;display:flex;align-items:center;gap:6px;font-weight:700;font-size:.9rem}.pse-kat1 i{width:10px;height:10px;border-radius:3px;background:var(--k)}',
    '.pse-pos{margin:2px 0 0;font-size:.86rem;color:var(--muted)}',
    '.pse-body{display:grid;grid-template-columns:minmax(0,220px) 1fr;gap:16px;align-items:center;margin-top:12px}',
    '.pse-body svg{width:100%;height:auto;display:block}',
    '.pse-body dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:6px 14px;font-size:.95rem}',
    '.pse-body dt{color:var(--muted);font-weight:600}.pse-body dd{margin:0;font-weight:700}',
    '.pse-fakt{margin:12px 0 0;padding:10px 12px;border-radius:12px;background:color-mix(in oklab,var(--k) 12%,transparent)}',
    '.pse-merk{margin:10px 0 0;font-size:.9rem;color:var(--muted)}',
    '@container (max-width:720px){.pse-el span{display:none}.pse-el b{font-size:.85rem}}',
    '@media (max-width:560px){.pse-body{grid-template-columns:1fr}.pse-body svg{max-width:240px;margin:0 auto}}'
  ].join('\n');
  document.head.appendChild(css);
})();
