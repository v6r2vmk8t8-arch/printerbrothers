/* Kurs „Physiologie“: Fächerliste (wird von WAHLFACH gefüllt), Symbole und Farben. Übersicht und Quellen siehe kurs.js */
const DATA = [];
Object.assign(LK_ICONS, {
  "pzelle": '<ellipse cx="12" cy="12" rx="9" ry="7.5"/><circle cx="10" cy="12" r="3"/><circle cx="10" cy="12" r=".9"/><path d="M15.500 9.500c1.200 0 1.200 1.700 2.400 1.700M15 15c1.200 0 1.200-1.500 2.400-1.500"/>',
  "pbeweg": '<path d="M7.200 9.200a2.300 2.300 0 1 1-1.700-3.700 2.300 2.300 0 1 1 3.700 1.700l7.600 7.600a2.300 2.300 0 1 1 1.700 3.700 2.300 2.300 0 1 1-3.700-1.700z"/>',
  "pnerv": '<path d="M12 5.500a3 3 0 0 0-5.300 1.300A3.200 3.200 0 0 0 4.500 11a3.300 3.300 0 0 0 1.300 5A3 3 0 0 0 12 18zM12 5.500a3 3 0 0 1 5.300 1.300A3.200 3.200 0 0 1 19.500 11a3.300 3.300 0 0 1-1.300 5A3 3 0 0 1 12 18zM8.500 10.500c1 0 1.700.6 1.700 1.600M15.500 10.500c-1 0-1.700.6-1.700 1.600"/>',
  "pkreis": '<path d="M12 20S3.500 14.800 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 5.800-8.500 11-8.500 11zM6 12h3l1.500-2.500 2.500 4.500 1.500-2H18"/>',
  "pstoff": '<path d="M13 2.500L5.500 13.500H11l-1 8 8-11.500h-5.500z"/>',
  "pprobe": '<circle cx="12" cy="13" r="7.500"/><path d="M12 9v4l2.500 2M9.500 2.500h5M12 2.500v3M18 6l1.500 1.500"/>'
});
document.body.insertAdjacentHTML("afterbegin", '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0" aria-hidden="true">'+["pzelle","pbeweg","pnerv","pkreis","pstoff","pprobe"].map(k => '<symbol id="i-'+k+'" viewBox="0 0 24 24">'+LK_ICONS[k]+"</symbol>").join("")+"</svg>");
document.head.insertAdjacentHTML("beforeend", "<style>:root:root{--c-pzelle:var(--c-geografie);--c-pbeweg:var(--c-digital);--c-pnerv:var(--c-physik);--c-pkreis:var(--c-chemie);--c-pstoff:var(--c-geschichte);--c-pprobe:var(--c-englisch)}</style>");

/* Listen, die im Bild zum Antippen (bausteine.js) und unter „Zum Nachlesen“ (vok) gleich vorkommen: [Name, Erklärung] */
const PHY = {
  lage: [
    ["kranial", "kopfwärts"], ["kaudal", "zum Steiß hin, fußwärts"], ["medial", "zur Körpermitte hin"], ["lateral", "von der Mitte weg, seitlich"],
    ["proximal", "näher am Rumpf (an Arm und Bein)"], ["distal", "weiter weg vom Rumpf (an Arm und Bein)"], ["ventral", "bauchwärts, vorne"], ["dorsal", "rückenwärts, hinten"]],
  zelle: [
    ["Zellmembran", "Doppelschicht aus Phospholipiden mit Proteinen. Sie grenzt ab und lässt nur Bestimmtes durch."],
    ["Zellkern", "Enthält die DNA und steuert die Zelle. Im Kernkörperchen entstehen Bausteine der Ribosomen."],
    ["Mitochondrium", "Gewinnt mit Sauerstoff Energie in Form von ATP. Hat eine eigene DNA."],
    ["Raues ER", "Mit Ribosomen besetzt. Hier entstehen Proteine für Membran und Export."],
    ["Glattes ER", "Ohne Ribosomen. Bildet Lipide, entgiftet und speichert Calcium."],
    ["Golgi-Apparat", "Verändert, sortiert und verpackt Proteine in Bläschen."],
    ["Lysosom", "Enthält Enzyme und baut Altes und Fremdes ab."],
    ["Ribosom", "Baut Proteine nach der Vorlage der mRNA."],
    ["Zentriolen", "Bilden bei der Zellteilung den Spindelapparat mit aus."]],
  gelenk: [
    ["Gelenkknorpel", "Hyaliner Knorpel überzieht die Knochenenden. Er hat keine Blutgefäße und wird über die Synovia ernährt."],
    ["Gelenkhöhle", "Schmaler Raum mit Gelenkschmiere (Synovia). Sie schmiert und ernährt den Knorpel."],
    ["Gelenkkapsel", "Innen die Membrana synovialis, die Synovia bildet. Außen die feste Membrana fibrosa."],
    ["Band", "Straffes Bindegewebe von Knochen zu Knochen. Es sichert und führt das Gelenk."],
    ["Knochen", "Meist bildet ein Ende den Gelenkkopf und das andere die Gelenkpfanne."]],
  knochen: [
    ["Schädel", "Cranium", "schaedel"], ["Schlüsselbein", "Clavicula", "clavicula"], ["Schulterblatt", "Scapula", "scapula"], ["Brustbein", "Sternum", "sternum"], ["Rippen", "Costae, 12 Paare", "rippen"],
    ["Wirbelsäule", "Columna vertebralis", "wirbel"], ["Oberarm", "Humerus", "humerus"], ["Elle", "Ulna, auf der Kleinfingerseite", "ulna"], ["Speiche", "Radius, auf der Daumenseite", "radius"],
    ["Becken", "Pelvis", "becken"], ["Oberschenkel", "Femur, der längste Knochen", "femur"], ["Kniescheibe", "Patella, ein Sesambein", "patella"], ["Schienbein", "Tibia, innen und kräftig", "tibia"], ["Wadenbein", "Fibula, außen und dünn", "fibula"]],
  neuron: [
    ["Dendriten", "Empfangen Signale von anderen Zellen."],
    ["Zellkörper", "Soma: mit Zellkern und Organellen. Hier laufen die Signale zusammen."],
    ["Axonhügel", "Hier entsteht das Aktionspotential, wenn der Schwellenwert erreicht ist."],
    ["Axon", "Leitet das Signal weg vom Zellkörper."],
    ["Myelinscheide", "Isoliert das Axon. Im ZNS bilden sie Oligodendrozyten, im PNS Schwann-Zellen."],
    ["Ranvier-Schnürring", "Lücke in der Myelinscheide. Das Signal springt von Ring zu Ring."],
    ["Endknöpfchen", "Gibt an der Synapse den Botenstoff ab."]],
  hirn: [
    ["Stirnlappen", "Lobus frontalis: Planung, Persönlichkeit, willkürliche Bewegung, meist links das Broca-Areal (Sprechen)."],
    ["Scheitellappen", "Lobus parietalis: Körpergefühl, also Berührung, Druck, Lage, und Orientierung im Raum."],
    ["Schläfenlappen", "Lobus temporalis: Hören, Gedächtnis, meist links das Wernicke-Areal (Sprache verstehen)."],
    ["Hinterhauptlappen", "Lobus occipitalis: Sehen."],
    ["Kleinhirn", "Cerebellum: Gleichgewicht, Koordination, Feinabstimmung der Bewegung."],
    ["Hirnstamm", "Mittelhirn, Brücke, verlängertes Mark: Atmung, Kreislauf, Schlucken, Husten."]],
  reflex: [
    ["1 Rezeptor", "Ein Schlag auf die Patellasehne dehnt kurz den Muskel. Die Muskelspindel meldet das."],
    ["2 Afferenz", "Die sensible Faser läuft über die Hinterwurzel ins Rückenmark."],
    ["3 Umschaltung", "Im Vorderhorn wird direkt auf das Motoneuron umgeschaltet: nur eine Synapse, also monosynaptisch."],
    ["4 Efferenz", "Die motorische Faser verlässt das Rückenmark über die Vorderwurzel."],
    ["5 Effektor", "Der Quadrizeps zieht sich zusammen, der Unterschenkel schnellt vor."]],
  herz: [
    ["Füllung", "Diastole: Die Segelklappen sind offen, die Taschenklappen zu. Blut fließt aus den Vorhöfen in die Kammern."],
    ["Anspannung", "Systole beginnt: Alle Klappen sind zu, der Druck steigt, das Volumen bleibt gleich. Man hört den 1. Herzton."],
    ["Austreibung", "Systole: Die Taschenklappen sind offen, das Blut strömt in Aorta und Lungenarterie."],
    ["Erschlaffung", "Diastole beginnt: Alle Klappen sind zu, der Druck sinkt. Beim Schluss der Taschenklappen entsteht der 2. Herzton."]],
  lunge: [
    ["Atemzug", "Atemzugvolumen: etwa 0,5 l pro ruhigem Atemzug."],
    ["IRV", "Inspiratorisches Reservevolumen: etwa 3 l, die man zusätzlich einatmen kann."],
    ["ERV", "Exspiratorisches Reservevolumen: etwa 1 bis 1,5 l, die man zusätzlich ausatmen kann."],
    ["RV", "Residualvolumen: etwa 1,2 l bleiben immer in der Lunge. Mit dem einfachen Spirometer nicht messbar."],
    ["Vitalkapazität", "Atemzug + IRV + ERV: etwa 4,5 bis 5 l."],
    ["Totalkapazität", "Vitalkapazität + Residualvolumen: etwa 6 l."]],
  nephron: [
    ["Nierenkörperchen", "Glomerulus mit Bowman-Kapsel: filtert das Blut. Es entstehen etwa 170 bis 180 l Primärharn am Tag."],
    ["Proximaler Tubulus", "Holt den größten Teil zurück: Wasser, Natrium und normalerweise die gesamte Glukose."],
    ["Henle-Schleife", "Baut im Nierenmark ein starkes Salzgefälle auf. Damit kann Wasser gespart werden."],
    ["Distaler Tubulus", "Feineinstellung: Hier wirkt Aldosteron und hält Natrium zurück."],
    ["Sammelrohr", "ADH baut Wasserkanäle ein. Übrig bleiben etwa 1,5 l Endharn am Tag."]],
  schaedel: [
    ["Stirnbein", "Os frontale: Stirn und Dach der Augenhöhle. Hirnschädel."],
    ["Scheitelbein", "Os parietale, paarig: oben und seitlich. Hirnschädel."],
    ["Schläfenbein", "Os temporale, paarig: enthält das Ohr und bildet das Kiefergelenk mit. Hirnschädel."],
    ["Hinterhauptbein", "Os occipitale: hinten unten, mit dem Foramen magnum. Hirnschädel."],
    ["Keilbein", "Os sphenoidale: mitten in der Schädelbasis, trägt im Türkensattel die Hypophyse. Hirnschädel."],
    ["Jochbein", "Os zygomaticum: bildet die Wange. Gesichtsschädel."],
    ["Nasenbein", "Os nasale: knöcherner Nasenrücken. Gesichtsschädel."],
    ["Oberkiefer", "Maxilla: trägt die oberen Zähne, enthält die Kieferhöhle. Gesichtsschädel."],
    ["Unterkiefer", "Mandibula: trägt die unteren Zähne, beweglich im Kiefergelenk. Gesichtsschädel."]],
  hand: [
    ["Kahnbein", "Os scaphoideum: körpernahe Reihe, Daumenseite"], ["Mondbein", "Os lunatum: körpernahe Reihe"], ["Dreiecksbein", "Os triquetrum: körpernahe Reihe"], ["Erbsenbein", "Os pisiforme: körpernahe Reihe, Kleinfingerseite, gut tastbar"],
    ["Großes Vieleckbein", "Os trapezium: körperferne Reihe, bildet das Daumensattelgelenk"], ["Kleines Vieleckbein", "Os trapezoideum: körperferne Reihe"], ["Kopfbein", "Os capitatum: körperferne Reihe, der größte Handwurzelknochen"], ["Hakenbein", "Os hamatum: körperferne Reihe, Kleinfingerseite"],
    ["Mittelhand", "Ossa metacarpalia: 5 Mittelhandknochen"], ["Finger", "Phalangen: 14 Fingerknochen, der Daumen hat nur zwei"]],
  fuss: [
    ["Sprungbein", "Talus: überträgt das Gewicht vom Unterschenkel auf den Fuß"], ["Fersenbein", "Calcaneus: größter Fußknochen, Ansatz der Achillessehne"], ["Kahnbein", "Os naviculare: innen vor dem Sprungbein"], ["Würfelbein", "Os cuboideum: außen vor dem Fersenbein"],
    ["Keilbeine", "Ossa cuneiformia: 3 Stück, innen, Mitte, außen"], ["Mittelfuß", "Ossa metatarsalia: 5 Mittelfußknochen"], ["Zehen", "Phalangen: 14 Zehenknochen, die große Zehe hat nur zwei"]]
};
