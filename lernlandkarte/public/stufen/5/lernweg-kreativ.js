/* Lernwege Kreativ und Praxis, 5. Schulstufe (Aufbau siehe lernweg.js) */
window.LERN_WEG = Object.assign(window.LERN_WEG || {}, {

"kreativ.musik": {
  schritte: [
    { t: "Lange und kurze Noten",
      html: `<p>Klopf mit dem Fuß gleichmäßig: 1 – 2 – 3 – 4. Das ist der <b>Grundschlag</b>. Eine <b>Viertelnote</b> dauert genau einen Schlag. Andere Noten sind länger oder kürzer.</p>`,
      wid: ["wahl", { l: "Wie lange dauert die Note?", w: [
        ["ganze", "<p><b>4 Schläge.</b> Eine leere Note ohne Hals. Sing „laaaa“ und zähl bis vier.</p>"], ["halbe", "<p><b>2 Schläge.</b> Eine leere Note mit Hals.</p>"], ["Viertel", "<p><b>1 Schlag.</b> Eine volle Note mit Hals.</p>"], ["Achtel", "<p><b>Ein halber Schlag.</b> Eine volle Note mit Hals und Fähnchen. Zwei davon passen auf einmal Klopfen: „ti-ti“.</p>"] ] }],
      merk: "1 ganze = <b>2 halbe</b> = <b>4 Viertel</b> = <b>8 Achtel</b>. Noten stehen auf <b>5 Linien</b>.",
      kurz: "Eine ganze Note ist so lang wie 2 halbe, 4 Viertel oder 8 Achtel. Ein Notensystem hat 5 Linien.",
      frage: { q: "Wie viele Achtelnoten sind so lang wie eine halbe Note?",
        o: ["4", "2", "8"], f: [, "2 Achtel sind erst eine Viertelnote.", "8 Achtel sind eine ganze Note."],
        e: "1 halbe = 2 Viertel = 4 Achtel." } },
    { t: "Der Takt: Marsch oder Walzer?",
      html: `<p>Beim Marschieren zählst du 1 – 2 – 3 – 4, beim Walzer <b>1</b> – 2 – 3, <b>1</b> – 2 – 3. Die <b>Taktangabe</b> am Anfang der Noten verrät es: {4/4} heißt 4 Viertelschläge pro Takt, {3/4} heißt 3 Viertelschläge.</p>`,
      wid: ["sortier", { l: "Füllen diese Noten einen 3/4-Takt genau?", k: ["ja", "nein"], w: [
        ["Viertel + Viertel + Viertel", 0, "1 + 1 + 1 = 3 Schläge."], ["halbe + Viertel", 0, "2 + 1 = 3 Schläge."], ["halbe + halbe", 1, "2 + 2 = 4 Schläge, das ist zu viel."], ["Viertel + Viertel + Achtel + Achtel", 0, "1 + 1 + 1 (zwei Achtel) = 3 Schläge."] ] }],
      merk: "Die obere Zahl sagt, <b>wie viele</b> Schläge ein Takt hat. {3/4}: <b>Walzer</b>. {4/4}: Marsch und die meiste Popmusik.",
      kurz: "Dreivierteltakt heißt drei Viertelschläge pro Takt, wie beim Walzer.",
      frage: { q: "Ein Takt im 4/4-Takt beginnt mit einer halben Note. Wie viele Viertelnoten fehlen noch?",
        o: ["2", "3", "1"], f: [, "Eine halbe Note dauert schon 2 Schläge.", "4 − 2 = ?"], e: "4 Schläge − 2 Schläge = 2 Viertelnoten." } },
    { t: "Leise und laut: Geheimzeichen aus Italien",
      html: `<p>Unter den Noten stehen kleine Buchstaben. Sie kommen aus dem Italienischen und sagen, <b>wie laut</b> gespielt wird.</p>`,
      wid: ["ordne", { l: "Von ganz leise bis ganz laut", w: ["pp – pianissimo", "p – piano", "mf – mezzoforte", "f – forte", "ff – fortissimo"], e: "p heißt leise, f heißt laut. Doppelt heißt: noch mehr." }],
      merk: "<b>p = piano = leise.</b> <b>f = forte = laut.</b> pp ist sehr leise, ff ist sehr laut.",
      kurz: "piano heißt leise, forte heißt laut. Eine Tonleiter ist eine Folge von Tönen, Schritt für Schritt hinauf oder hinunter.",
      frage: { q: "Beim Schlaflied steht „pp“. Wie singst du?",
        o: ["sehr leise", "sehr laut", "sehr schnell"], f: [, "Laut wäre f oder ff.", "p und f sagen etwas über die Lautstärke, nicht über das Tempo."], e: "pp = pianissimo = sehr leise." } },
    { t: "Wer sitzt im Orchester?",
      html: `<p>In einem großen Orchester spielen bis zu 100 Leute. Damit sie zusammenbleiben, gibt es einen <b>Dirigenten</b> oder eine <b>Dirigentin</b>. Die Instrumente sitzen in Gruppen beisammen.</p>`,
      wid: ["sortier", { l: "Zu welcher Gruppe gehört das Instrument?", k: ["Streicher", "Holzbläser", "Blechbläser", "Schlagwerk"], w: [
        ["Geige", 0, "Sie wird mit dem Bogen gestrichen."], ["Klarinette", 1, "Sie hat ein Mundstück mit einem Rohrblatt."], ["Trompete", 2, "Der Ton entsteht durch die Lippen am Mundstück."], ["Pauke", 3, "Sie wird mit Schlägeln geschlagen."], ["Kontrabass", 0, "Er ist das größte und tiefste Streichinstrument."], ["Querflöte", 1, "Sie ist heute aus Metall, gehört aber trotzdem zu den Holzbläsern."] ] }],
      merk: "<b>Streicher:</b> Geige, Bratsche, Cello, Kontrabass. <b>Holz:</b> Flöte, Oboe, Klarinette, Fagott. <b>Blech:</b> Trompete, Horn, Posaune, Tuba. <b>Schlagwerk.</b>",
      kurz: "Streicher (Geige bis Kontrabass), Holzbläser (Flöte, Klarinette …), Blechbläser (Trompete, Posaune …), Schlagwerk. Geleitet wird vom Dirigenten.",
      frage: { q: "Welches Instrument klingt am tiefsten?",
        o: ["Kontrabass", "Geige", "Cello"], f: [, "Die Geige ist klein. Je kleiner, desto höher klingt es.", "Es klingt tief, aber es gibt ein noch größeres."], e: "Je größer das Instrument, desto tiefer der Ton." } },
    { t: "Musikland Österreich",
      html: `<p>Kaum ein kleines Land hat so viele berühmte Komponisten. Vier solltest du kennen.</p>`,
      wid: ["wahl", { l: "Wer war das?", w: [
        ["Mozart", "<p><b>Wolfgang Amadeus Mozart</b>, 1756 in <b>Salzburg</b> geboren. Mit fünf Jahren komponierte er seine ersten Stücke. Oper: „Die Zauberflöte“.</p>"],
        ["Beethoven", "<p><b>Ludwig van Beethoven</b>, in Bonn geboren, lebte in <b>Wien</b>. Er wurde <b>taub</b> und komponierte trotzdem weiter. Sein bekanntestes Werk ist die 9. Sinfonie.</p>"],
        ["Haydn", "<p><b>Joseph Haydn</b> arbeitete lange in Eisenstadt am Hof der Fürsten Esterházy.</p>"],
        ["Strauss", "<p><b>Johann Strauss (Sohn)</b>, der „Walzerkönig“. Sein Donauwalzer erklingt jedes Jahr beim <b>Neujahrskonzert</b> der Wiener Philharmoniker.</p>"] ] }],
      merk: "<b>Mozart</b> – Salzburg. <b>Beethoven</b> – taub, in Wien. <b>Strauss</b> – Donauwalzer. <b>Wiener Philharmoniker</b> – Neujahrskonzert.",
      kurz: "Mozart wurde in Salzburg geboren, Beethoven wurde taub, Strauss war der Walzerkönig. Die Wiener Philharmoniker spielen das Neujahrskonzert.",
      frage: { q: "Zu welchem Tag passt der Donauwalzer in Österreich besonders?",
        o: ["zu Neujahr", "zum Nationalfeiertag", "zum Muttertag"], f: [, "Da hört man eher die Bundeshymne.", "Denk an das berühmte Konzert aus Wien, das im Fernsehen kommt."], e: "Beim Neujahrskonzert und um Mitternacht zu Silvester erklingt der Donauwalzer." } }
  ],
  ueben: [
    { s:0, q:"Wie viele Schläge dauern eine ganze Note und zwei Viertelnoten zusammen?", n:6, tipp:["Eine ganze Note dauert 4 Schläge.","4 + 1 + 1"], e:"4 + 1 + 1 = 6 Schläge." },
    () => { const t=ri(3,8); return { s:1, q:"Ein Walzer im 3/4-Takt hat "+t+" Takte. Wie viele Viertelschläge zählst du?", n:3*t, tipp:["Wie viele Schläge hat ein Takt?", t+" · 3"], e:t+" · 3 = "+(3*t)+" Schläge." }; },
    { s:2, q:"Zuerst steht p, dann f. Was hörst du?", o:["zuerst leise, dann laut","zuerst laut, dann leise","zuerst langsam, dann schnell"], f:[,"p heißt piano. Ist das laut oder leise?","Die Zeichen sagen nichts über das Tempo."], tipp:["p = piano, f = forte","piano = leise"], e:"piano = leise, forte = laut." },
    { s:3, q:"Welches Instrument passt nicht zu den anderen: Trompete, Posaune, Cello, Tuba?", o:["Cello","Tuba","Posaune"], f:[,"Die Tuba ist ein Blechblasinstrument wie die Trompete.","Die Posaune ist ein Blechblasinstrument wie die Trompete."], tipp:["Drei davon bläst man.","Eines wird gestrichen."], e:"Das Cello ist ein Streichinstrument, die anderen sind Blechbläser." },
    { s:4, q:"In welcher Stadt kannst du Mozarts Geburtshaus besuchen?", o:["Salzburg","Graz","Eisenstadt"], f:[,"Graz ist die Hauptstadt der Steiermark, aber Mozart kam woanders zur Welt.","Dort arbeitete Haydn."], tipp:["Nach ihm heißen dort auch süße Kugeln.","Salz…"], e:"Mozart wurde in der Getreidegasse in Salzburg geboren." }
  ],
  zu: [],
  sonst: q => /ganze Note|Linien/.test(q.q) ? 0 : /[Dd]reiviertel/.test(q.q) ? 1 : /piano|forte|Tonleiter/.test(q.q) ? 2 : /gehört|Streichinstrument|leitet/.test(q.q) ? 3 : 4
},

"kreativ.kunst": {
  schritte: [
    { t: "Farben mischen",
      html: `<p>Du hast nur drei Tuben: <b>Rot, Gelb und Blau</b>. Mehr brauchst du nicht! Daraus kannst du fast alle anderen Farben mischen. Darum heißen sie <b>Grundfarben</b>.</p>
<div class="fig" data-g="farbkreis">Im Farbkreis liegen die Mischfarben zwischen den Grundfarben.</div>`,
      wid: ["sortier", { l: "Welche Farbe entsteht?", k: ["Orange", "Grün", "Violett"], w: [
        ["Gelb + Blau", 1, "Gelb und Blau geben Grün."], ["Rot + Gelb", 0, "Rot und Gelb geben Orange."], ["Blau + Rot", 2, "Blau und Rot geben Violett."] ] }],
      merk: "Grundfarben: <b>Rot, Gelb, Blau</b>. Gelb + Blau = <b>Grün</b>, Rot + Gelb = <b>Orange</b>, Blau + Rot = <b>Violett</b>.",
      kurz: "Grundfarben sind Rot, Gelb und Blau. Daraus mischt man Orange, Grün und Violett.",
      frage: { q: "Dein Grün ist zu dunkel und zu bläulich. Welche Grundfarbe gibst du dazu?",
        o: ["Gelb", "Blau", "Rot"], f: [, "Dann wird es noch bläulicher.", "Rot und Grün zusammen werden braun."], e: "Mehr Gelb macht das Grün heller und wärmer." } },
    { t: "Farben wirken",
      html: `<p>Welche Farbe hätte ein Feuer, welche ein Eisberg? Farben haben eine <b>Temperatur</b>, zumindest im Kopf.</p>
<div class="fig" data-g="warm-kalt" data-a='{"t":1}'>Ein Lagerfeuer in warmen und das Eismeer in kalten Farben.</div>
<p>Farben, die sich im Farbkreis <b>gegenüberliegen</b>, heißen <b>Komplementärfarben</b>. Nebeneinander leuchten sie besonders stark. Darum ist die Schwimmweste am blauen Meer orange.</p>`,
      wid: ["sortier", { l: "Welche Farbe liegt gegenüber?", k: ["Orange", "Grün", "Violett"], w: [
        ["Blau", 0, "Blau und Orange, wie Meer und Schwimmweste."], ["Rot", 1, "Rot und Grün, wie eine reife Kirsche am Baum."], ["Gelb", 2, "Gelb und Violett, wie bei manchen Stiefmütterchen."] ] }],
      merk: "<b>Warm:</b> Rot, Orange, Gelb. <b>Kalt:</b> Blau, Türkis, Grün. <b>Komplementär:</b> Rot–Grün, Gelb–Violett, Blau–Orange.",
      kurz: "Warme Farben: Rot, Orange, Gelb. Kalte: Blau, Grün, Türkis. Komplementärfarben liegen im Farbkreis gegenüber: Rot–Grün, Gelb–Violett, Blau–Orange.",
      frage: { q: "Du malst eine Winternacht. Welche Farben passen am besten?",
        o: ["Blau, Türkis, Violett", "Orange, Rot, Gelb", "Rosa, Orange, Braun"], f: [, "Das schaut eher nach Lagerfeuer aus.", "Das wirkt warm, wie ein Sonnenuntergang."], e: "Kalte Farben lassen das Bild frostig wirken." } },
    { t: "Was ist auf dem Bild?",
      html: `<p>Im Museum hängen Tausende Bilder. Mit wenigen Wörtern kannst du sie einteilen.</p>
<div class="fig" data-g="bildgattungen" data-a='{"a":1}'>Die wichtigsten Bildgattungen.</div>`,
      wid: ["sortier", { l: "Welche Bildgattung ist das?", k: ["Porträt", "Landschaft", "Stillleben", "abstrakt"], w: [
        ["eine Schüssel mit Äpfeln", 2, "Ein Stillleben zeigt Dinge, die sich nicht bewegen."], ["ein alter Mann mit Hut", 0, "Ein Porträt zeigt einen Menschen."], ["Berge und ein See", 1, "Hier geht es um die Natur."], ["nur bunte Kreise und Linien", 3, "Man erkennt keine Dinge, nur Formen und Farben."] ] }],
      merk: "<b>Porträt</b> = Mensch. <b>Selbstporträt</b> = sich selbst. <b>Stillleben</b> = unbewegte Dinge. <b>Abstrakt</b> = nur Formen und Farben.",
      kurz: "Porträt: ein Mensch. Selbstporträt: der Künstler selbst. Stillleben: Gegenstände wie Obst oder Blumen. Landschaft: Natur.",
      frage: { q: "Du schaust in den Spiegel und zeichnest, was du siehst. Was entsteht?",
        o: ["ein Selbstporträt", "ein Stillleben", "eine Collage"], f: [, "Ein Stillleben zeigt Gegenstände.", "Eine Collage wird geklebt."], e: "Ein Bild von sich selbst ist ein Selbstporträt." } },
    { t: "Tricks: Tiefe und Technik",
      html: `<p>Ein Blatt Papier ist flach. Trotzdem kannst du eine Straße zeichnen, die bis zum Horizont läuft. Der Trick heißt <b>Perspektive</b>.</p>
<div class="fig" data-g="raumtiefe">So wirkt ein flaches Bild räumlich.</div>
<p>Es muss auch nicht immer der Pinsel sein: Bei einer <b>Collage</b> klebst du Papier, Stoff und Fotos zu einem neuen Bild zusammen.</p>`,
      merk: "<b>Weit weg:</b> kleiner, höher im Bild, blasser. <b>Nah:</b> größer, weiter unten, kräftiger. <b>Collage</b> = geklebtes Bild.",
      kurz: "Perspektive heißt räumlich darstellen: Was weit weg ist, wird kleiner gezeichnet. Eine Collage wird aus Materialien geklebt.",
      frage: { q: "Du zeichnest zwei gleich große Bäume. Einer soll weit hinten stehen. Wie zeichnest du ihn?",
        o: ["kleiner und blasser", "größer und kräftiger", "genau gleich groß"], f: [, "So wirkt er ganz nah.", "Dann stehen beide gleich weit weg."], e: "Was weit weg ist, sehen wir kleiner und blasser." } },
    { t: "Künstler, die du kennen solltest",
      html: `<p>In Wien kannst du viele berühmte Bilder und Häuser im Original sehen.</p>
<div class="fig" data-g="hundertwasser">So könnte ein Haus im Stil von Hundertwasser aussehen.</div>`,
      wid: ["wahl", { l: "Wer hat was gemacht?", w: [
        ["Klimt", "<p><b>Gustav Klimt</b> malte „Der Kuss“ mit echtem <b>Gold</b>. Das Bild hängt im <b>Belvedere</b> in Wien.</p>"],
        ["Schiele", "<p><b>Egon Schiele</b> zeichnete Menschen mit eckigen, ausdrucksstarken Linien. Viele Bilder sind im Leopold Museum.</p>"],
        ["Hundertwasser", "<p><b>Friedensreich Hundertwasser</b> mochte keine geraden Linien. Sein buntes Haus in Wien hat Bäume auf dem Dach.</p>"],
        ["Leonardo", "<p><b>Leonardo da Vinci</b> aus Italien malte die „<b>Mona Lisa</b>“. Sie hängt in Paris im Louvre.</p>"] ] }],
      merk: "<b>Klimt</b> – Der Kuss, Gold. <b>Schiele</b> – eckige Figuren. <b>Hundertwasser</b> – bunt, keine geraden Linien. <b>Leonardo</b> – Mona Lisa.",
      kurz: "Klimt malte „Der Kuss“, Hundertwasser gestaltete das bunte Haus in Wien, Leonardo da Vinci malte die „Mona Lisa“.",
      frage: { q: "Ein Haus mit bunten Fliesen, schiefen Linien und Bäumen auf dem Dach. Wer könnte es entworfen haben?",
        o: ["Hundertwasser", "Klimt", "Leonardo da Vinci"], f: [, "Klimt war Maler und ist für sein Gold bekannt.", "Er lebte vor 500 Jahren in Italien und Frankreich."], e: "Hundertwasser nannte die gerade Linie gottlos und liebte Pflanzen auf Häusern." } }
  ],
  ueben: [
    { s:0, q:"Welche zwei Farben brauchst du für Violett?", o:["Rot und Blau","Rot und Gelb","Gelb und Blau"], f:[,"Das gibt Orange.","Das gibt Grün."], tipp:["Violett liegt im Farbkreis zwischen zwei Grundfarben.","Denk an Brombeeren: rötlich und bläulich."], e:"Rot + Blau = Violett." },
    { s:1, q:"Ein Plakat soll auf grünem Hintergrund stark auffallen. Welche Schriftfarbe nimmst du?", o:["Rot","Türkis","Blau"], f:[,"Türkis ist mit Grün verwandt und fällt kaum auf.","Blau liegt im Farbkreis gleich neben Grün."], tipp:["Such die Farbe gegenüber.","Kirschen fallen im grünen Laub auf."], e:"Rot ist die Komplementärfarbe von Grün." },
    { s:2, q:"Auf einem Bild siehst du Blumen in einer Vase und ein Buch. Was ist das?", o:["ein Stillleben","ein Porträt","eine Landschaft"], f:[,"Es ist kein Mensch zu sehen.","Es ist keine Natur im Freien zu sehen."], tipp:["Bewegt sich etwas?","Alles steht still."], e:"Unbewegte Gegenstände: Stillleben." },
    { s:3, q:"Schienen laufen auf einem Bild hinten in einem Punkt zusammen. Was soll das zeigen?", o:["Tiefe","Bewegung","Kälte"], f:[,"Die Schienen bewegen sich nicht.","Kälte zeigt man mit Farben."], tipp:["Schau eine lange Straße entlang.","Weit weg wird alles schmäler."], e:"So entsteht räumliche Tiefe (Perspektive)." },
    { s:4, q:"Welches Bild ist berühmt für sein Gold?", o:["„Der Kuss“ von Klimt","„Mona Lisa“ von Leonardo","ein Hundertwasserhaus"], f:[,"Sie ist in dunklen, weichen Farben gemalt.","Das ist kein Bild, sondern ein Gebäude."], tipp:["Es hängt in Wien im Belvedere.","Kl…"], e:"Klimt verwendete für „Der Kuss“ echtes Blattgold." }
  ],
  zu: [],
  sonst: q => /Komplement|kalte/.test(q.q) ? 1 : /Grundfarben/.test(q.q) ? 0 : /Stillleben|Selbstport/.test(q.q) ? 2 : /Perspektive|Collage/.test(q.q) ? 3 : 4
},

"kreativ.technik": {
  schritte: [
    { t: "Sicher werken",
      html: `<p>Die besten Handwerkerinnen und Handwerker haben noch alle zehn Finger. Das ist kein Zufall. Bevor du anfängst, mach den <b>Sicherheits-Check</b>.</p>`,
      wid: ["sortier", { l: "Gute Idee oder gefährlich?", k: ["gut", "gefährlich"], w: [
        ["lange Haare zusammenbinden", 0, "Haare können sich in der Bohrmaschine verfangen."], ["das Werkstück beim Bohren in der Hand halten", 1, "Es kann sich losreißen und mitdrehen. Spann es ein."], ["Schutzbrille tragen", 0, "Späne fliegen schnell ins Auge."], ["die Schere offen weitergeben", 1, "Gib sie geschlossen und mit dem Griff voran weiter."] ] }],
      merk: "<b>Haare zusammenbinden, Schutzbrille, Werkstück einspannen, Platz aufräumen.</b> Maschinen nur mit einem Erwachsenen.",
      kurz: "Zur Sicherheit gehören Schutzbrille, zusammengebundene Haare, ein eingespanntes Werkstück und ein aufgeräumter Platz.",
      frage: { q: "Warum spannst du ein Holzstück vor dem Sägen ein?",
        o: ["Damit es nicht wegrutscht.", "Damit es härter wird.", "Damit es schöner ausschaut."], f: [, "Holz wird durch Einspannen nicht härter.", "Es geht um deine Finger, nicht um das Aussehen."], e: "Rutscht das Holz weg, rutscht auch die Säge ab." } },
    { t: "Das richtige Werkzeug",
      html: `<p>Mit dem Hammer schraubt man nicht. Für jede Arbeit gibt es das passende Werkzeug.</p>`,
      wid: ["sortier", { l: "Welches Werkzeug brauchst du?", k: ["Säge", "Feile", "Bohrer", "Hammer"], w: [
        ["ein Brett kürzer machen", 0, "Sägen trennen Holz."], ["eine scharfe Kante glätten", 1, "Danach kommt noch Schleifpapier."], ["ein rundes Loch machen", 2, "Die Dicke des Bohrers bestimmt das Loch."], ["einen Nagel einschlagen", 3, "Zuerst leicht antippen, dann fester."] ] }],
      merk: "<b>Säge</b> trennt, <b>Feile</b> glättet, <b>Bohrer</b> macht Löcher, <b>Hammer</b> schlägt Nägel ein. Mit <b>Nadel und Faden</b> näht man.",
      kurz: "Säge = trennen, Feile = Kanten glätten, Bohrer = Löcher, Nadel und Faden = nähen.",
      frage: { q: "Du willst einen Holzwürfel bauen. In welcher Reihenfolge arbeitest du?",
        o: ["messen, sägen, feilen, schleifen", "schleifen, sägen, messen, feilen", "sägen, messen, schleifen, feilen"], f: [, "Was willst du schleifen, wenn noch nichts gesägt ist?", "„Zweimal messen, einmal sägen“ heißt ein alter Spruch."], e: "Zuerst messen und anzeichnen, dann sägen, feilen und zuletzt fein schleifen." } },
    { t: "Woraus sind die Dinge gemacht?",
      html: `<p>Schau dich im Zimmer um: Glas, Papier, Plastik, Stoff. Alles war einmal ein <b>Rohstoff</b> aus der Natur.</p>`,
      wid: ["karten", { l: "Woraus wird das gemacht?", w: [["Papier", "aus Holz"], ["Glas", "aus Sand (mit Kalk und Soda)"], ["Kunststoff", "meistens aus Erdöl"], ["Baumwolle", "aus den Samenhaaren einer Pflanze"], ["Schafwolle", "vom Schaf"], ["Ziegel", "aus gebranntem Lehm und Ton"]] }],
      merk: "Papier ← <b>Holz</b>. Glas ← <b>Sand</b>. Kunststoff ← <b>Erdöl</b>. Baumwolle ← <b>Pflanze</b>. Wolle ← <b>Schaf</b>.",
      kurz: "Papier kommt aus Holz, Glas aus Sand, Kunststoff aus Erdöl, Baumwolle von einer Pflanze, Wolle vom Schaf.",
      frage: { q: "Welches Kleidungsstück ist aus Erdöl gemacht?",
        o: ["ein T-Shirt aus Polyester", "ein Pullover aus Schafwolle", "Socken aus Baumwolle"], f: [, "Schafwolle kommt vom Tier.", "Baumwolle kommt von einer Pflanze."], e: "Polyester ist ein Kunststoff, und der wird meistens aus Erdöl gemacht." } },
    { t: "Stabil bauen",
      html: `<p>Bau aus Trinkhalmen ein Viereck und drück an einer Ecke: Es kippt sofort um. Bau ein <b>Dreieck</b>: Es bleibt stehen. Darum bestehen Kräne, Brücken und Dachstühle aus lauter Dreiecken. Man nennt das <b>Fachwerk</b>.</p>
<p>Ein zweiter uralter Trick ist der <b>Hebel</b>: Mit einer langen Stange kannst du etwas heben, das für dich viel zu schwer ist. Auch Wippe, Schere und Flaschenöffner sind Hebel.</p>`,
      wid: ["sortier", { l: "Hebel oder Fachwerk?", k: ["Hebel", "Fachwerk"], w: [["Nussknacker", 0, "Lange Griffe, viel Kraft bei der Nuss."], ["Eiffelturm", 1, "Er besteht aus Tausenden Stäben mit vielen Dreiecken."], ["Schere", 0, "Zwei Hebel, die sich um eine Schraube drehen."], ["Strommast", 1, "Schau genau: lauter Dreiecke."]] }],
      merk: "<b>Dreiecke</b> sind stabil. Ein <b>Hebel</b> spart Kraft: Je länger die Stange, desto leichter geht es.",
      kurz: "Dreiecke machen Brücken und Kräne stabil. Ein Hebel ist eine Stange, mit der man mit wenig Kraft viel bewegt.",
      frage: { q: "Dein Regal wackelt hin und her. Was hilft am besten?",
        o: ["hinten eine schräge Leiste anbringen", "es bunt anmalen", "die Bretter dünner machen"], f: [, "Farbe macht es nicht stabiler.", "Dann biegen sie sich durch."], e: "Mit der schrägen Leiste entstehen Dreiecke, und die sind stabil." } },
    { t: "Aus Alt mach Neu",
      html: `<p>Bevor etwas im Müll landet, kannst du drei Fragen stellen: Kann ich es <b>reparieren</b>? Kann es <b>jemand anderer</b> brauchen? Kann ich <b>etwas Neues</b> daraus machen?</p>`,
      wid: ["sortier", { l: "Upcycling oder nicht?", k: ["Upcycling", "kein Upcycling"], w: [["aus einer Jeans eine Tasche nähen", 0, "Aus Altem wird etwas Neues und Wertvolles."], ["eine leere Dose wegwerfen", 1, "Das ist Müll. Im Gelben Sack wird sie wenigstens wiederverwertet."], ["aus Paletten ein Sofa bauen", 0, "Alte Paletten werden zu einem Möbelstück."]] }],
      merk: "<b>Nachhaltig</b> = haltbar, reparierbar, wiederverwertbar. <b>Upcycling</b> = aus Altem etwas Besseres machen.",
      kurz: "Nachhaltig heißt lange nutzbar, reparierbar und recycelbar. Beim Upcycling wird aus Altem etwas Neues, Wertvolles.",
      frage: { q: "Welcher Stuhl ist am nachhaltigsten?",
        o: ["einer, den man reparieren kann", "der billigste aus dünnem Plastik", "einer, der jedes Jahr neu in Mode ist"], f: [, "Er bricht schnell und landet im Müll.", "Mode heißt: Bald will man einen neuen."], e: "Was man reparieren kann, hält viele Jahre." } }
  ],
  ueben: [
    { s:0, q:"Wie gibst du eine Schere richtig weiter?", o:["geschlossen, mit dem Griff voran","offen, mit der Spitze voran","Du wirfst sie hinüber."], f:[,"Die Spitze könnte den anderen verletzen.","Das ist sehr gefährlich."], tipp:["Was soll der andere in die Hand bekommen?","den Griff"], e:"Geschlossen und mit dem Griff voran kann sich niemand verletzen." },
    { s:1, q:"Nach dem Sägen ist die Kante rau. Was nimmst du zuerst?", o:["die Feile","den Hammer","den Bohrer"], f:[,"Damit schlägst du Nägel ein.","Damit machst du Löcher."], tipp:["Du willst die Kante glätten.","Danach kommt Schleifpapier."], e:"Mit der Feile glättest du die Kante, danach mit Schleifpapier." },
    { s:2, q:"Was haben Papier und ein Holztisch gemeinsam?", o:["Beide kommen vom Baum.","Beide sind aus Erdöl.","Beide sind aus Sand."], f:[,"Aus Erdöl macht man Kunststoff.","Aus Sand macht man Glas."], tipp:["Woraus wird Papier gemacht?","aus Holz"], e:"Papier wird aus Holz gemacht." },
    { s:3, q:"Du willst einen schweren Stein mit einer Stange heben. Welche Stange nimmst du?", o:["eine lange","eine kurze","Das ist egal."], f:[,"Mit einer kurzen Stange brauchst du viel mehr Kraft.","Probier es mit einer Wippe: Ganz außen geht es leichter."], tipp:["Wo sitzt du auf der Wippe, wenn du einen Erwachsenen heben willst?","ganz außen, also weit weg von der Mitte"], e:"Je länger der Hebel, desto weniger Kraft brauchst du." },
    { s:4, q:"Bei deinem Rucksack ist der Zipp kaputt. Was ist am nachhaltigsten?", o:["den Zipp reparieren lassen","einen neuen Rucksack kaufen","ihn in den Kasten werfen und vergessen"], f:[,"Der Rest vom Rucksack ist ja noch gut.","Dann nützt er niemandem."], tipp:["Welche Lösung macht am wenigsten Müll?","reparieren vor neu kaufen"], e:"Reparieren spart Geld, Rohstoffe und Müll." }
  ],
  zu: [],
  sonst: q => /Sicherheit/.test(q.q) ? 0 : /Rohstoff/.test(q.q) ? 2 : /Hebel|Brücke/.test(q.q) ? 3 : /nachhaltig|Upcycling/.test(q.q) ? 4 : 1
},

"kreativ.sport": {
  schritte: [
    { t: "Aufwärmen, Training, Ausklingen",
      html: `<p>Ein kalter Kaugummi bricht, ein warmer lässt sich ziehen. Mit deinen Muskeln ist es ähnlich. Darum hat jedes Training <b>drei Teile</b>.</p>`,
      wid: ["ordne", { l: "Bau eine Turnstunde", w: ["locker einlaufen", "Gelenke kreisen und mobilisieren", "das Spiel oder die Übungen", "langsam auslaufen", "dehnen und trinken"], e: "Aufwärmen dauert etwa 5 bis 10 Minuten." }],
      merk: "<b>Aufwärmen</b> schützt vor Verletzungen. <b>Cool-down</b> bringt den Puls wieder herunter. Kinder sollen sich <b>mindestens 60 Minuten</b> am Tag bewegen.",
      kurz: "Aufwärmen bereitet Muskeln und Gelenke vor, Cool-down heißt auslaufen und dehnen. Empfohlen sind mindestens 60 Minuten Bewegung am Tag.",
      frage: { q: "Warum sprintest du nicht gleich am Anfang mit voller Kraft?",
        o: ["Kalte Muskeln verletzen sich leichter.", "Am Anfang ist man immer müde.", "Das ist gegen die Regeln."], f: [, "Es geht nicht um die Müdigkeit, sondern um deine Muskeln.", "Verboten ist es nicht, nur unklug."], e: "Aufgewärmte Muskeln sind elastischer und besser durchblutet." } },
    { t: "Hör auf dein Herz",
      html: `<p>Leg zwei Finger an den Hals, seitlich neben den Kehlkopf. Zähl 15 Sekunden lang mit und rechne <b>mal 4</b>. Das ist dein <b>Puls</b>: die Herzschläge in einer Minute.</p>
<p>In Ruhe haben Kinder ungefähr 70 bis 100 Schläge, beim Laufen können es leicht über 150 werden.</p>`,
      vor: { q: "Du zählst in 15 Sekunden 22 Schläge. Wie hoch ist dein Puls?",
        z: ["Eine Minute hat 60 Sekunden, das sind <b>4-mal</b> 15 Sekunden.", "22 · 4 = <b>88</b> Schläge pro Minute"] },
      merk: "<b>Puls</b> = Herzschläge pro Minute. 15 Sekunden zählen, dann <b>mal 4</b>.",
      kurz: "Der Puls sagt, wie oft das Herz pro Minute schlägt. Bei Anstrengung schlägt es schneller.",
      frage: { q: "Nach dem Rennen ist dein Puls 160. Was passiert, wenn du dich hinsetzt?",
        o: ["Er wird langsamer.", "Er wird noch schneller.", "Er bleibt den ganzen Tag gleich."], f: [, "Deine Muskeln brauchen jetzt weniger Sauerstoff.", "Das Herz passt sich ständig an."], e: "In Ruhe brauchen die Muskeln weniger Sauerstoff, also schlägt das Herz langsamer." } },
    { t: "Regeln und Fair Play",
      html: `<p>Ohne Regeln gibt es nach zwei Minuten Streit. <b>Fair Play</b> ist aber mehr als Regeln einhalten: Du gibst zu, wenn der Ball im Aus war, und du reichst am Ende die Hand, auch wenn du verloren hast.</p>`,
      wid: ["wahl", { l: "Wie viele stehen auf dem Feld?", w: [["Fußball", "<p><b>11</b> pro Mannschaft, mit Tormann oder Torfrau.</p>"], ["Volleyball", "<p><b>6</b> pro Mannschaft. Der Ball darf höchstens 3-mal berührt werden, bevor er über das Netz muss.</p>"], ["Basketball", "<p><b>5</b> pro Mannschaft.</p>"], ["Handball", "<p><b>7</b> pro Mannschaft, mit Tormann oder Torfrau.</p>"], ["Leichtathletik", "<p>Hier kämpft meist jeder für sich: <b>laufen, springen, werfen</b>.</p>"]] }],
      merk: "Fußball <b>11</b>, Handball <b>7</b>, Volleyball <b>6</b>, Basketball <b>5</b>. <b>Fair Play:</b> Regeln achten, Gegner respektieren.",
      kurz: "Fußball: 11 Spieler, Volleyball: 6. Leichtathletik ist Laufen, Springen und Werfen. Fair Play heißt Regeln achten und Gegner respektieren. In Österreich ist Skifahren sehr beliebt.",
      frage: { q: "Du hast den Ball mit der Hand berührt, aber niemand hat es gesehen. Was ist Fair Play?",
        o: ["Du sagst es selbst.", "Du spielst schnell weiter.", "Du sagst, es war ein anderer."], f: [, "Es ist trotzdem ein Regelverstoß.", "Das ist gelogen und unfair gegenüber dem anderen."], e: "Fair Play heißt ehrlich sein, auch wenn es niemand gesehen hat." } },
    { t: "Gesund essen",
      html: `<p>Stell dir eine Pyramide vor: <b>Unten</b> liegt, wovon du viel brauchst, <b>oben</b> das, wovon wenig reicht.</p>
<div class="fig" data-g="pyramide">Die Ernährungspyramide.</div>`,
      wid: ["sortier", { l: "Wie viel davon?", k: ["viel", "wenig"], w: [["Wasser", 0, "Es steht ganz unten in der Pyramide."], ["Gummibärchen", 1, "Süßes ist ganz oben, also nur ab und zu."], ["Gemüse", 0, "Am besten zu jeder Mahlzeit."], ["Chips", 1, "Sie haben viel Fett und Salz."], ["Vollkornbrot", 0, "Es hält lange satt."]] }],
      merk: "Unten in der Pyramide: <b>Wasser</b>, dann <b>Gemüse und Obst</b> (5 Portionen am Tag), dann <b>Vollkorn</b>. Ganz oben: Süßes und Fettes.",
      kurz: "Ganz unten in der Ernährungspyramide stehen Getränke wie Wasser, dann 5 Portionen Obst und Gemüse. Süßes und Fettes nur wenig.",
      frage: { q: "Welche Jause passt am besten für einen Wandertag?",
        o: ["Vollkornbrot mit Käse, Apfel, Wasser", "Chips und Cola", "drei Schokoriegel"], f: [, "Das macht durstig und nicht lange satt.", "Der Zucker gibt nur kurz Energie, dann bist du schnell müde."], e: "Vollkorn hält lange satt, Obst liefert Vitamine, Wasser löscht den Durst." } },
    { t: "Klug mit Lebensmitteln umgehen",
      html: `<p>Das Joghurt ist seit gestern „abgelaufen“. Wegwerfen? Halt! Das <b>Mindesthaltbarkeitsdatum</b> sagt nur: <b>Bis dahin</b> ist es ganz sicher gut. Danach heißt es: <b>schauen, riechen, kosten</b>.</p>
<div class="tipp">Anders ist es bei „<b>zu verbrauchen bis</b>“, zum Beispiel auf Faschiertem. Nach diesem Datum darfst du es nicht mehr essen.</div>`,
      wid: ["ordne", { l: "Bevor du kochst: Was kommt zuerst?", w: ["Hände waschen", "Gemüse waschen", "Gemüse schneiden", "kochen", "gemeinsam essen", "Küche aufräumen"], e: "Mit sauberen Händen kommen keine Keime ins Essen." }],
      merk: "<b>Mindestens haltbar bis:</b> danach schauen, riechen, kosten. <b>Zu verbrauchen bis:</b> danach nicht mehr essen. <b>Hände waschen!</b>",
      kurz: "Mindesthaltbar heißt: bis dahin sicher gut, oft auch danach. Saisonal heißt: essen, was gerade bei uns wächst. Gutes Essen wegwerfen ist Verschwendung.",
      frage: { q: "Eine Packung Nudeln ist seit einem Monat „mindestens haltbar“ gewesen. Sie schaut gut aus und riecht normal. Was machst du?",
        o: ["Du kannst sie noch essen.", "Du musst sie sofort wegwerfen.", "Du musst einen Arzt fragen."], f: [, "Das Datum sagt nur, bis wann sie sicher gut ist.", "Schauen, riechen und kosten reicht."], e: "Trockene Nudeln halten viel länger, als auf der Packung steht." } }
  ],
  ueben: [
    { s:0, q:"Welche Übung passt zum Aufwärmen?", o:["locker laufen und Arme kreisen","ein Sprint, so schnell du kannst","sich hinlegen und ausruhen"], f:[,"Dafür müssen die Muskeln schon warm sein.","Dabei werden die Muskeln nicht warm."], tipp:["Es soll langsam beginnen.","Der Körper soll warm werden."], e:"Lockeres Laufen und Armkreisen wärmt Muskeln und Gelenke." },
    () => { const n=ri(18,38); return { s:1, q:"Du zählst in 15 Sekunden "+n+" Herzschläge. Wie hoch ist dein Puls pro Minute?", n:4*n, tipp:["Wie oft passen 15 Sekunden in eine Minute?", n+" · 4"], e:n+" · 4 = "+(4*n)+"." }; },
    { s:2, q:"Zwei Volleyballmannschaften stehen auf dem Feld. Wie viele Personen sind das zusammen?", n:12, tipp:["Wie viele spielen in einer Volleyballmannschaft?","6 + 6"], e:"6 + 6 = 12." },
    { s:3, q:"Du hast heute einen Apfel, eine Karotte und eine Portion Salat gegessen. Wie viele Portionen Obst und Gemüse fehlen noch bis zur Empfehlung?", n:2, tipp:["Empfohlen sind 5 Portionen am Tag.","5 − 3"], e:"5 − 3 = 2 Portionen." },
    { s:4, q:"Was hilft gegen Lebensmittelverschwendung?", o:["aus altem Brot Knödel machen","immer die größte Packung kaufen","alles nach dem Datum wegwerfen"], f:[,"Dann bleibt oft etwas übrig und verdirbt.","Vieles ist nach dem Datum noch gut."], tipp:["Was kann man mit Resten machen?","Semmelknödel!"], e:"Reste verkochen: Aus altem Brot werden Knödel." }
  ],
  zu: [],
  sonst: q => /täglich bewegen|wärmt man|Cool-down/.test(q.q) ? 0 : /Puls/.test(q.q) ? 1 : /Spieler|Fair Play|Sportart|Disziplin/.test(q.q) ? 2 : /pyramide|Portionen|Sportjause/.test(q.q) ? 3 : 4
}

});
