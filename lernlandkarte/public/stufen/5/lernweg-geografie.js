/* Lernwege Geografie und wirtschaftliche Bildung, 5. Schulstufe (Aufbau siehe lernweg.js) */
window.LERN_WEG = Object.assign(window.LERN_WEG || {}, {

"geografie.erde": {
  schritte: [
    { t: "Eine Kugel voller Wasser",
      html: `<p>Aus dem Weltall schaut die Erde blau aus. Kein Wunder: Ungefähr <b>70 %</b> sind mit Wasser bedeckt. Das Land teilt sich auf <b>7 Kontinente</b> auf.</p>`,
      wid: ["wahl", { l: "Tippe auf einen Kontinent", w: [
        ["Asien", "<p>Der <b>größte</b> Kontinent. Hier leben auch die meisten Menschen, und hier steht der <b>Mount Everest</b>.</p>"],
        ["Afrika", "<p>Der <b>zweitgrößte</b>. Hier liegt die Sahara, und der <b>Nil</b> fließt durch mehrere Länder bis ans Mittelmeer.</p>"],
        ["Nordamerika", "<p>Kanada, die USA und Mexiko gehören dazu, auch <b>Grönland</b>, die größte Insel der Erde.</p>"],
        ["Südamerika", "<p>Hier wächst am <b>Amazonas</b> der größte Regenwald der Erde.</p>"],
        ["Antarktika", "<p>Rund um den <b>Südpol</b>, fast ganz mit Eis bedeckt. Dort leben nur Forscherinnen und Forscher für kurze Zeit.</p>"],
        ["Europa", "<p>Einer der kleinsten Kontinente. Hier liegt <b>Österreich</b>.</p>"],
        ["Australien", "<p>Der <b>kleinste</b> Kontinent. Zusammen mit vielen Inseln im Pazifik spricht man von Ozeanien.</p>"] ] }],
      merk: "7 Kontinente, der größte ist <b>Asien</b>. Der größte Ozean ist der <b>Pazifik</b>. Etwa <b>70 %</b> der Erde sind Wasser.",
      kurz: "7 Kontinente: Asien (größter), Afrika, Nordamerika, Südamerika, Antarktika, Europa, Australien. Größter Ozean: Pazifik.",
      frage: { q: "Welcher Kontinent liegt rund um den Südpol?",
        o: ["Antarktika", "Grönland", "Australien"],
        f: [, "Grönland ist eine Insel im hohen Norden und gehört zu Nordamerika.", "Australien liegt zwar auf der Südhalbkugel, aber dort ist es warm."],
        e: "Antarktika liegt am Südpol und ist fast ganz mit Eis bedeckt." } },

    { t: "Ein Netz um die Erde",
      html: `<p>Ein Schiff ist mitten auf dem Meer in Not. Weit und breit keine Straße, kein Haus. Wie sagt der Kapitän, wo er ist? Mit dem <b>Gradnetz</b>, einem Netz aus gedachten Linien.</p>
<div class="fig" data-g="gradnetz">Breitenkreise liegen wie Ringe um die Erde, Längenkreise laufen von Pol zu Pol.</div>`,
      wid: ["sortier", { l: "Breite oder Länge?", k: ["Breitenkreis", "Längenkreis"], w: [
        ["Äquator", 0, "Er ist der längste Breitenkreis und teilt die Erde in Nord- und Südhalbkugel."],
        ["Nullmeridian", 1, "Er läuft durch Greenwich in London von Pol zu Pol."],
        ["geht durch beide Pole", 1, "Alle Längenkreise treffen sich an den Polen."],
        ["liegt wie ein Ring um die Erde", 0, "Breitenkreise verlaufen gleichmäßig nebeneinander."] ] }],
      merk: "<b>Äquator:</b> teilt in Nord- und Südhalbkugel. <b>Nullmeridian:</b> geht durch Greenwich (London). Zusammen: <b>Gradnetz</b>.",
      kurz: "Breitenkreise liegen wie Ringe um die Erde, der längste ist der Äquator. Längenkreise laufen von Pol zu Pol, der Nullmeridian geht durch Greenwich.",
      frage: { q: "Österreich liegt nördlich des Äquators. Auf welcher Halbkugel?",
        o: ["auf der Nordhalbkugel", "auf der Südhalbkugel", "genau auf dem Äquator"],
        f: [, "Dort liegen zum Beispiel Australien und Südafrika.", "Am Äquator ist es das ganze Jahr heiß."],
        e: "Nördlich vom Äquator liegt die Nordhalbkugel." } },

    { t: "Tag und Nacht",
      html: `<p>Nimm eine Taschenlampe und einen Ball. Die Lampe ist die Sonne. Nur <b>eine Hälfte</b> des Balls ist hell. Drehst du den Ball, wandert das Licht weiter.</p>
<p>Genau so ist es mit der Erde. Sie <b>dreht sich</b> in <b>24 Stunden</b> einmal um sich selbst. Die Sonne bewegt sich also gar nicht um uns, es schaut nur so aus.</p>
<p>Die Erde dreht sich nach Osten. Darum taucht die Sonne für uns im <b>Osten</b> auf und verschwindet im <b>Westen</b>.</p>`,
      merk: "Eine Drehung um sich selbst = <b>1 Tag</b> (24 Stunden). So entstehen <b>Tag und Nacht</b>. Sonnenaufgang im <b>Osten</b>.",
      kurz: "Die Erde dreht sich in 24 Stunden einmal um sich selbst. Dadurch gibt es Tag und Nacht, und die Sonne geht im Osten auf.",
      frage: { q: "In Wien ist es Mittag. Wie ist es auf der anderen Seite der Erde, zum Beispiel in Neuseeland?",
        o: ["Nacht", "auch Mittag", "Es ist immer hell."],
        f: [, "Denk an den Ball: Kann die Lampe beide Seiten gleichzeitig beleuchten?", "Auch dort gibt es Tag und Nacht."],
        e: "Die Sonne beleuchtet immer nur eine Hälfte der Erde." } },

    { t: "Warum es Sommer und Winter gibt",
      html: `<p>In <b>einem Jahr</b> wandert die Erde einmal um die Sonne. Dabei steht ihre Achse <b>schräg</b>, wie bei einem Kreisel, der sich neigt.</p>
<div class="fig" data-g="jahreszeiten">Einmal ist die Nordhalbkugel der Sonne zugeneigt, ein halbes Jahr später die Südhalbkugel.</div>
<p>Ist unsere Hälfte der Sonne <b>zugeneigt</b>, treffen die Strahlen steiler auf und die Tage sind länger: Es ist <b>Sommer</b>.</p>
<div class="tipp">Viele glauben, im Sommer ist die Erde näher an der Sonne. Das stimmt nicht! Anfang Jänner ist sie ihr sogar am nächsten.</div>`,
      merk: "Eine Runde um die Sonne = <b>1 Jahr</b>. Jahreszeiten gibt es, weil die <b>Erdachse schräg</b> steht. Ist im Norden Sommer, ist im Süden Winter.",
      kurz: "Die Erde braucht ein Jahr für eine Runde um die Sonne. Weil ihre Achse schräg steht, bekommt einmal der Norden, einmal der Süden mehr Sonne.",
      frage: { q: "Welche Jahreszeit ist zu Weihnachten in Australien?",
        o: ["Sommer", "Winter", "Herbst"],
        f: [, "Winter ist es dann bei uns. Australien liegt auf der anderen Halbkugel.", "Im Dezember ist die Südhalbkugel der Sonne besonders stark zugeneigt."],
        e: "Auf der Südhalbkugel sind die Jahreszeiten umgekehrt." } }
  ],
  ueben: [
    aus(0, [
      ["Welcher Ozean liegt zwischen Europa und Amerika?", ["Atlantik","Pazifik","Indischer Ozean"], [,"Der Pazifik liegt zwischen Amerika und Asien.","Der Indische Ozean liegt südlich von Asien."], ["Kolumbus fuhr über diesen Ozean.","At…"], "Zwischen Europa und Amerika liegt der Atlantische Ozean."],
      ["Welcher Kontinent ist der zweitgrößte?", ["Afrika","Europa","Australien"], [,"Europa ist einer der kleinsten Kontinente.","Australien ist der kleinste."], ["Der größte ist Asien.","Auf diesem Kontinent liegt die Sahara."], "Asien ist der größte, danach kommt Afrika."] ]),
    { s:1, q:"Welche Linie überquerst du, wenn du von Österreich nach Südafrika fliegst?", o:["den Äquator","den Südpol","die Datumsgrenze"], f:[,"Südafrika liegt nördlich vom Südpol.","Sie liegt auf der anderen Seite der Erde, im Pazifik."], tipp:["Du fliegst von der Nord- auf die Südhalbkugel.","Welche Linie trennt die beiden?"], e:"Der Äquator trennt Nord- und Südhalbkugel." },
    { s:2, q:"Wie oft dreht sich die Erde in einer Woche um sich selbst?", n:7, tipp:["Eine Drehung dauert einen Tag.","Wie viele Tage hat eine Woche?"], e:"1 Drehung pro Tag, also 7 Drehungen." },
    { s:2, q:"In der Früh scheint dir die Sonne ins Gesicht. In welche Richtung schaust du?", o:["nach Osten","nach Westen","nach Norden"], f:[,"Im Westen geht sie unter.","Im Norden steht die Sonne bei uns nie."], tipp:["Wo geht die Sonne auf?","Im Osten geht die Sonne auf …"], e:"In der Früh steht die Sonne im Osten." },
    { s:3, q:"Warum ist es im Sommer wärmer als im Winter?", o:["Die Sonnenstrahlen treffen steiler auf und die Tage sind länger.","Die Erde ist näher an der Sonne.","Die Sonne scheint im Sommer stärker."], f:[,"Das glauben viele. Im Jänner ist sie der Sonne sogar am nächsten.","Die Sonne selbst scheint immer ungefähr gleich stark."], tipp:["Denk an die schräge Erdachse.","Unsere Hälfte ist im Sommer der Sonne zugeneigt."], e:"Wegen der schrägen Achse treffen die Strahlen im Sommer steiler auf und die Tage sind länger." },
    { s:3, q:"Du bist 11 Jahre alt. Wie oft ist die Erde seit deiner Geburt um die Sonne gewandert?", n:11, tipp:["Wie lange braucht sie für eine Runde?","Eine Runde = ein Jahr"], e:"Pro Jahr eine Runde, also 11 Runden." }
  ],
  zu: [],
  sonst: q => /Jahreszeiten|Sonne\?/.test(q.q) ? 3 : /Drehung|Sonne auf/.test(q.q) ? 2 : /Linie|Längenkreis|Gradnetz|Netz/.test(q.q) ? 1 : 0
},

"geografie.karten": {
  schritte: [
    { t: "Die Welt von oben",
      html: `<p>Stell dir vor, du bist ein Vogel und schaust gerade hinunter: Häuser sind Rechtecke, Straßen sind Linien. Eine <b>Karte</b> ist genau so eine Ansicht von oben, nur <b>verkleinert</b> und <b>vereinfacht</b>.</p>
<p>Damit jeder sie versteht, gibt es vier Hilfen.</p>`,
      wid: ["wahl", { l: "Das hilft dir beim Kartenlesen", w: [
        ["Legende", "<p>Sie erklärt die <b>Zeichen und Farben</b>. Ein kleines Kreuz kann eine Kirche sein, eine blaue Linie ein Bach.</p>"],
        ["Maßstab", "<p>Er sagt, <b>wie stark verkleinert</b> wurde.</p>"],
        ["Nordpfeil", "<p><b>Norden</b> ist auf Karten meistens <b>oben</b>. Dann ist rechts Osten, unten Süden und links Westen.</p>"],
        ["Register", "<p>Die Liste am Ende des Atlas. Hinter jedem Ort steht, auf welcher <b>Seite</b> und in welchem <b>Feld</b> du ihn findest.</p>"] ] }],
      merk: "<b>Legende</b> = Zeichen und Farben. <b>Norden</b> ist meistens oben. Im <b>Atlas</b> hilft das Register.",
      kurz: "Die Legende erklärt Zeichen und Farben. Norden ist auf Karten meistens oben, im Atlas sind viele Karten gesammelt.",
      frage: { q: "Du siehst auf einer Wanderkarte ein kleines Dreieck. Wo erfährst du, was es bedeutet?",
        o: ["in der Legende", "beim Maßstab", "am Nordpfeil"],
        f: [, "Der Maßstab sagt nur, wie stark verkleinert wurde.", "Der Nordpfeil zeigt dir die Himmelsrichtung."],
        e: "Die Legende erklärt alle Zeichen." } },

    { t: "Entfernungen messen",
      html: `<p>Auf der Karte sind es bis zur Hütte nur 4 cm. Wie weit musst du wirklich gehen? Das verrät dir der <b>Maßstab</b>.</p>
<p><b>1 : 50 000</b> heißt: 1 cm auf der Karte sind 50 000 cm in Wirklichkeit, also 500 m.</p>`,
      wid: "massstab",
      merk: "Von Zentimetern auf Meter: <b>zwei Nullen weg</b>. 1 : 100 000 → 1 cm = <b>1 000 m = 1 km</b>.",
      kurz: "Streiche beim Maßstab zwei Nullen, dann hast du die Meter für 1 cm: 1 : 25 000 → 1 cm = 250 m. Dann mal den Zentimetern auf der Karte.",
      frage: { q: "Maßstab 1 : 100 000. Bis zum See sind es auf der Karte 3 cm. Wie weit ist es wirklich?",
        o: ["3 km", "300 m", "30 km"],
        f: [, "1 cm ist hier 1 000 m, nicht 100 m.", "1 cm ist hier 1 km, nicht 10 km."],
        e: "1 cm = 1 km, also 3 cm = 3 km." } },

    { t: "Welche Karte brauche ich?",
      html: `<p>Es gibt nicht <b>die</b> Karte. Je nachdem, was du wissen willst, nimmst du eine andere.</p>`,
      wid: ["sortier", { l: "Welche Karte hilft?", k: ["physisch", "politisch", "thematisch"], w: [
        ["Wie hoch sind die Berge in Tirol?", 0, "Die physische Karte zeigt Berge, Täler und Flüsse."],
        ["Wie heißt die Hauptstadt von Slowenien?", 1, "Die politische Karte zeigt Staaten, Grenzen und Hauptstädte (hier: Ljubljana)."],
        ["Wo regnet es in Europa am meisten?", 2, "Eine thematische Karte zeigt ein bestimmtes Thema."],
        ["Durch welche Landschaft fließt die Donau?", 0, "Landschaft: physische Karte."] ] }],
      merk: "<b>Physisch:</b> Landschaft. <b>Politisch:</b> Staaten und Grenzen. <b>Thematisch:</b> ein bestimmtes Thema.",
      kurz: "Physische Karte: Berge, Flüsse, Höhen. Politische Karte: Staaten, Grenzen, Hauptstädte. Thematische Karte: ein Thema wie Klima.",
      frage: { q: "Du willst wissen, mit welchen Ländern Österreich eine Grenze hat. Welche Karte nimmst du?",
        o: ["eine politische Karte", "eine physische Karte", "eine Klimakarte"],
        f: [, "Sie zeigt vor allem die Landschaft.", "Sie zeigt, wie warm oder nass es ist."],
        e: "Staaten und Grenzen stehen auf der politischen Karte." } },

    { t: "Farben und Höhenlinien",
      html: `<p>Eine Karte ist flach. Wie zeigt sie dann einen Berg? Mit zwei Tricks:</p>
<ul><li><b>Farben:</b> Grün ist Tiefland, Gelb und Hellbraun sind Hügel, Dunkelbraun ist Gebirge, Blau ist Wasser.</li><li><b>Höhenlinien:</b> Jede Linie verbindet Punkte, die <b>gleich hoch</b> liegen. Liegen die Linien <b>eng</b> beieinander, ist es <b>steil</b>.</li></ul>`,
      wid: ["sortier", { l: "Steil oder flach?", k: ["steil", "flach"], w: [
        ["Die Höhenlinien liegen ganz eng.", 0, "Auf kurzer Strecke geht es weit hinauf."],
        ["Zwischen den Linien ist viel Platz.", 1, "Du gehst lange, bis es wieder ein Stück höher ist."],
        ["Die Karte ist hellgrün, ohne Linien.", 1, "Grün bedeutet Tiefland, zum Beispiel das Marchfeld."] ] }],
      merk: "<b>Grün</b> = Tiefland, <b>Braun</b> = Gebirge. Enge Höhenlinien = <b>steil</b>.",
      kurz: "Grün heißt tief gelegen, Braun heißt Gebirge. Höhenlinien verbinden Punkte gleicher Höhe, enge Linien bedeuten steiles Gelände.",
      frage: { q: "Grün auf einer physischen Karte bedeutet …",
        o: ["Tiefland", "Wald", "Wiesen"],
        f: [, "Das glauben viele. Die Farbe zeigt aber die Höhe, nicht die Pflanzen.", "Die Farbe zeigt die Höhe und nicht, was dort wächst."],
        e: "Grün zeigt tief gelegenes Land, egal ob dort ein Wald oder eine Stadt ist." } },

    { t: "Nord, Ost, Süd, West – und GPS",
      html: `<p>„Im <b>O</b>sten geht die Sonne auf, im <b>S</b>üden nimmt sie ihren Lauf, im <b>W</b>esten wird sie untergehn, im <b>N</b>orden ist sie nie zu sehn.“ Mit diesem Spruch findest du die Richtung auch ohne Handy.</p>
<div class="fig" data-g="kompass">Die Himmelsrichtungen auf dem Kompass.</div>
<p>Das Handy benutzt <b>GPS</b>: Satelliten im Weltall schicken Signale, und daraus wird dein Standort berechnet.</p>`,
      merk: "Im Uhrzeigersinn: <b>N</b>ie <b>O</b>hne <b>S</b>eife <b>W</b>aschen. Ohne Akku helfen <b>Karte und Kompass</b>.",
      kurz: "Norden oben, Osten rechts, Süden unten, Westen links. GPS bestimmt mit Satelliten deinen Standort. Ohne Handy helfen Karte und Kompass.",
      frage: { q: "Du schaust nach Norden und drehst dich eine Vierteldrehung nach rechts. Wohin schaust du jetzt?",
        o: ["nach Osten", "nach Westen", "nach Süden"],
        f: [, "Westen liegt links von Norden.", "Dafür müsstest du dich ganz umdrehen."],
        e: "Rechts von Norden liegt Osten." } }
  ],
  ueben: [
    { s:0, q:"Auf einem Stadtplan ist Norden oben. Der Bahnhof liegt links von der Schule. In welcher Richtung ist das?", o:["Westen","Osten","Süden"], f:[,"Osten ist rechts.","Süden ist unten."], tipp:["Oben ist Norden. Geh im Uhrzeigersinn weiter: N, O, S, W.","rechts = Osten, unten = Süden, links = …"], e:"Links ist Westen." },
    () => { const t=pick([[50000,500],[25000,250],[10000,100],[100000,1000]]), c=ri(2,8); return { s:1, q:"Maßstab 1 : "+fmt(t[0])+". Ein Bach ist auf der Karte "+c+" cm lang. Wie viele Meter sind das wirklich?", n:t[1]*c, u:"m", tipp:["Streiche beim Maßstab zwei Nullen: So viele Meter ist 1 cm.","1 cm = "+fmt(t[1])+" m. Jetzt mal "+c+"."], e:c+" · "+fmt(t[1])+" m = "+fmt(c*t[1])+" m." }; },
    () => { const c=ri(3,9); return { s:1, q:"Maßstab 1 : 100 000. Zwei Dörfer sind "+c+" km voneinander entfernt. Wie viele Zentimeter sind das auf der Karte?", n:c, u:"cm", tipp:["Wie viel ist 1 cm auf dieser Karte in Wirklichkeit?","1 cm = 1 km"], e:"1 km = 1 cm, also "+c+" cm." }; },
    { s:2, q:"Welche Karte zeigt, wo in Österreich Wein wächst?", o:["eine thematische Karte","eine politische Karte","ein Stadtplan"], f:[,"Sie zeigt Staaten und Grenzen.","Er zeigt nur eine einzige Stadt."], tipp:["Es geht um ein bestimmtes Thema: Weinbau.","them…"], e:"Ein bestimmtes Thema: thematische Karte." },
    { s:3, q:"Du planst eine gemütliche Wanderung ohne steile Stellen. Wie sollen die Höhenlinien auf deinem Weg liegen?", o:["weit auseinander","ganz eng","gekreuzt"], f:[,"Eng heißt steil.","Höhenlinien kreuzen sich nicht. Ein Punkt kann nicht zwei Höhen haben."], tipp:["Enge Linien bedeuten: Es geht schnell hinauf.","Du willst das Gegenteil."], e:"Weit auseinander heißt flach." },
    { s:4, q:"Es ist Mittag und die Sonne scheint. Wo ist bei uns die Sonne?", o:["im Süden","im Norden","im Osten"], f:[,"„Im Norden ist sie nie zu sehn.“","Dort steht sie in der Früh."], tipp:["Sag den Spruch auf.","„Im … nimmt sie ihren Lauf“"], e:"Zu Mittag steht die Sonne bei uns im Süden." }
  ],
  zu: [],
  sonst: q => /Maßstab/.test(q.q) ? 1 : /Farbe|Höhenlinien/.test(q.q) ? 3 : /physische|politische/.test(q.q) ? 2 : /GPS|ohne Handy|Satelliten/.test(q.q) ? 4 : 0
},

"geografie.zonen": {
  schritte: [
    { t: "Wetter ist heute, Klima ist immer",
      html: `<p>„Es hat 12 Grad und regnet.“ Das ist <b>Wetter</b>: Es kann in einer Stunde schon anders sein. „In der Wüste regnet es fast nie.“ Das ist <b>Klima</b>: So ist es dort Jahr für Jahr.</p>`,
      wid: ["sortier", { l: "Wetter oder Klima?", k: ["Wetter", "Klima"], w: [
        ["Morgen soll es schneien.", 0, "Es geht um einen einzelnen Tag."],
        ["In Österreich sind die Winter kälter als die Sommer.", 1, "Das ist jedes Jahr so."],
        ["Gestern gab es ein Gewitter.", 0, "Ein einzelnes Ereignis ist Wetter."],
        ["Am Äquator ist es das ganze Jahr heiß.", 1, "Das gilt dauerhaft."] ] }],
      merk: "<b>Wetter</b> = jetzt gerade. <b>Klima</b> = der Durchschnitt über mindestens <b>30 Jahre</b>.",
      kurz: "Wetter ist der Zustand jetzt oder morgen. Klima ist der Durchschnitt über viele Jahre.",
      frage: { q: "„Heuer war der Juli in Wien sehr nass.“ Worum geht es?",
        o: ["um das Wetter", "um das Klima"],
        f: [, "Ein einzelner Monat reicht nicht. Klima misst man über viele Jahre."],
        e: "Ein einzelner nasser Juli ist Wetter." } },

    { t: "Vom Äquator zu den Polen",
      html: `<p>Halte eine Taschenlampe gerade auf den Tisch: Der Lichtfleck ist klein und hell. Halte sie schräg: Der Fleck wird groß und schwach. So ist es auch mit der Sonne.</p>
<p>Am <b>Äquator</b> treffen die Strahlen steil auf, dort ist es heiß. An den <b>Polen</b> kommen sie ganz schräg an, dort ist es kalt.</p>
<div class="fig" data-g="klimazonen">Je weiter weg vom Äquator, desto kälter.</div>`,
      wid: ["ordne", { l: "Ordne von heiß nach kalt", w: ["Tropen", "Subtropen", "gemäßigte Zone", "kalte Zone", "Polarzone"], e: "Je weiter vom Äquator weg, desto kälter wird es." }],
      merk: "<b>Tropen – Subtropen – gemäßigte Zone – kalte Zone – Polarzone.</b> Österreich liegt in der <b>gemäßigten Zone</b> mit vier Jahreszeiten.",
      kurz: "Vom Äquator zu den Polen wird es kälter: Tropen, Subtropen, gemäßigte Zone (Österreich), kalte Zone, Polarzone.",
      frage: { q: "Warum ist es am Nordpol so kalt?",
        o: ["Die Sonnenstrahlen treffen sehr schräg auf.", "Dort weht immer Wind.", "Der Nordpol ist am weitesten vom Meer entfernt."],
        f: [, "Wind gibt es auch in heißen Gegenden.", "Der Nordpol liegt sogar mitten im Meer, auf einer Eisdecke."],
        e: "Schräge Strahlen verteilen sich auf eine größere Fläche und wärmen weniger." } },

    { t: "Heiß und nass, heiß und trocken",
      html: `<p>Regenwald, Savanne und Wüste sind alle heiß. Den Unterschied macht der <b>Regen</b>.</p>`,
      wid: ["wahl", { l: "Tippe auf eine Landschaft", w: [
        ["Regenwald", "<p>Es regnet <b>fast jeden Tag</b>. Pflanzen wachsen in Stockwerken dem Licht entgegen. Der größte liegt am <b>Amazonas</b>.</p><p>Er wird für Holz, Weiden und Plantagen gerodet. Dabei verlieren viele Tiere ihr Zuhause.</p>"],
        ["Savanne", "<p>Es gibt <b>Regenzeit und Trockenzeit</b>. Hohes Gras, einzelne Bäume, Zebras, Elefanten und Löwen.</p>"],
        ["Wüste", "<p>Es regnet <b>fast nie</b>. Am Tag ist es glühend heiß, in der Nacht oft sehr kalt. Die größte heiße Wüste ist die <b>Sahara</b>.</p><p>In einer <b>Oase</b> kommt Wasser an die Oberfläche, dort wachsen Dattelpalmen.</p>"] ] }],
      merk: "<b>Regenwald:</b> immer feucht. <b>Savanne:</b> Regenzeit und Trockenzeit. <b>Wüste:</b> fast kein Regen. <b>Oase:</b> Wasser in der Wüste.",
      kurz: "Regenwald: heiß und immer feucht (Amazonas). Savanne: Gras mit einzelnen Bäumen. Wüste: sehr wenig Regen (Sahara). Oase: Wasserstelle in der Wüste.",
      frage: { q: "Hohes Gras, einzelne Bäume, eine Elefantenherde. Wo bist du?",
        o: ["in der Savanne", "im Regenwald", "in der Tundra"],
        f: [, "Im Regenwald stehen die Bäume dicht an dicht.", "In der Tundra ist es kalt und es gibt keine Bäume."],
        e: "Gras mit einzelnen Bäumen ist typisch für die Savanne." } },

    { t: "Ganz im Norden",
      html: `<p>Je weiter du nach Norden reist, desto kürzer wird der Sommer. Zuerst fährst du tagelang durch Nadelwald, dann hören die Bäume plötzlich auf.</p>`,
      wid: ["wahl", { l: "Eine Reise nach Norden", w: [
        ["Taiga", "<p>Riesiger <b>Nadelwald</b> in Sibirien, Skandinavien und Kanada. Lange, kalte Winter.</p>"],
        ["Tundra", "<p>Eine <b>Kältesteppe ohne Bäume</b>. Der Boden ist in der Tiefe das ganze Jahr gefroren. Es wachsen Moose, Flechten und kleine Sträucher.</p>"],
        ["Eiswüste", "<p>Rund um die Pole: nur Eis und Schnee.</p><p>Im Norden leben die <b>Inuit</b>. Früher lebten sie von Jagd und Fischfang, heute wohnen die meisten in Häusern in Dörfern und Städten.</p>"] ] }],
      merk: "<b>Taiga</b> = Nadelwald. <b>Tundra</b> = Kältesteppe ohne Bäume. In der Arktis leben die <b>Inuit</b>.",
      kurz: "Taiga ist der nördliche Nadelwald, Tundra die baumlose Kältesteppe. In der Arktis leben die Inuit.",
      frage: { q: "Warum wachsen in der Tundra keine Bäume?",
        o: ["Der Boden ist in der Tiefe immer gefroren.", "Dort regnet es zu viel.", "Alle Bäume wurden gefällt."],
        f: [, "In der Tundra fällt sogar recht wenig Niederschlag.", "Dort konnten nie Bäume wachsen."],
        e: "Baumwurzeln kommen nicht in den gefrorenen Boden, und der Sommer ist zu kurz." } },

    { t: "Angepasst: Wer kann wo leben?",
      html: `<p>Ein Eisbär in der Sahara? Das ginge nicht lange gut. Tiere und Pflanzen sind an ihren Lebensraum <b>angepasst</b>.</p>`,
      wid: ["sortier", { l: "Wozu dient das?", k: ["gegen Hitze", "gegen Kälte"], w: [
        ["Der Fennek hat riesige Ohren.", 0, "Über die großen Ohren gibt der Wüstenfuchs Wärme ab."],
        ["Der Eisbär hat eine dicke Fettschicht.", 1, "Fett und dichtes Fell halten ihn warm."],
        ["Das Kamel kann seine Nasenlöcher schließen.", 0, "So kommt bei einem Sandsturm in der Wüste kein Sand hinein."],
        ["Pinguine stehen dicht aneinandergedrängt.", 1, "So wärmen sie sich gegenseitig."] ] }],
      merk: "Das <b>Kamel</b> speichert im Höcker <b>Fett</b>, nicht Wasser. Der <b>Fennek</b> kühlt sich mit den großen Ohren.",
      kurz: "Wüstentiere wie Kamel und Fennek sparen Wasser und geben Wärme ab. Tiere in der Kälte haben Fett und dichtes Fell.",
      frage: { q: "Was ist im Höcker des Kamels?",
        o: ["Fett", "Wasser", "Luft"],
        f: [, "Das glauben fast alle. Im Höcker ist aber der Vorrat an Energie.", "Mit Luft könnte es nicht lange hungern."],
        e: "Im Höcker ist Fett als Vorrat für schlechte Zeiten." } }
  ],
  ueben: [
    { s:0, q:"Welche Aussage beschreibt das Klima?", o:["In den Tropen ist es das ganze Jahr heiß.","Heute hat es 30 Grad.","Am Wochenende wird es windig."], f:[,"Heute ist nur ein einzelner Tag.","Ein Wochenende ist zu kurz für das Klima."], tipp:["Klima gilt für viele Jahre.","Such das Wort, das „immer“ bedeutet."], e:"Das ganze Jahr, jedes Jahr: Klima." },
    aus(1, [
      ["In welcher Zone gibt es Frühling, Sommer, Herbst und Winter deutlich?", ["gemäßigte Zone","Tropen","Polarzone"], [,"In den Tropen ist es immer heiß.","In der Polarzone ist es immer kalt."], ["Wie ist es bei uns?","Österreich liegt in der …"], "Vier Jahreszeiten gibt es in der gemäßigten Zone, also auch bei uns."],
      ["Du reist vom Äquator Richtung Nordpol. Was ändert sich?", ["Es wird immer kälter.","Es wird immer heißer.","Nichts, es bleibt gleich."], [,"Am heißesten ist es rund um den Äquator.","Denk an die schräge Taschenlampe."], ["Wie treffen die Sonnenstrahlen auf?","Je schräger, desto schwächer."], "Die Strahlen treffen immer schräger auf, es wird kälter."] ]),
    { s:2, q:"In der Savanne hat es monatelang nicht geregnet. Wie heißt diese Zeit?", o:["Trockenzeit","Regenzeit","Winterruhe"], f:[,"In der Regenzeit regnet es viel.","So nennt man es, wenn Tiere im Winter viel schlafen."], tipp:["Die Savanne hat zwei Jahreszeiten.","Regenzeit und …"], e:"Regenzeit und Trockenzeit wechseln sich ab." },
    { s:2, q:"Warum siedeln Menschen in der Wüste gern bei Oasen?", o:["Dort gibt es Wasser.","Dort liegt Schnee.","Dort ist der Sand weicher."], f:[,"In der Sahara schneit es fast nie.","Damit kann man nichts anbauen."], tipp:["Was fehlt in der Wüste?","Ohne … wächst nichts."], e:"In einer Oase kommt Wasser an die Oberfläche." },
    { s:3, q:"Nadelwald, so weit das Auge reicht, minus 30 Grad im Winter. Wo bist du?", o:["in der Taiga","in der Savanne","in der Tundra"], f:[,"Dort ist es warm und es gibt Gras.","In der Tundra gibt es keinen Wald."], tipp:["Wald oder kein Wald?","Taiga = nördlicher Nadelwald"], e:"Der nördliche Nadelwald heißt Taiga." },
    { s:4, q:"Ein Tier hat kleine Ohren, dichtes weißes Fell und viel Fett. Wo lebt es wahrscheinlich?", o:["in der Arktis","in der Wüste","im Regenwald"], f:[,"In der Hitze wären Fett und dichtes Fell schlecht.","Im heißen Regenwald würde es schwitzen, und Weiß fällt dort auf."], tipp:["Wozu ist weißes Fell gut?","Weiß tarnt im Schnee, Fett wärmt."], e:"Weißes Fell tarnt im Schnee, Fett und kleine Ohren schützen vor Kälte: Arktis." }
  ],
  zu: [],
  sonst: q => /Wetter/.test(q.q) ? 0 : /Klimazone/.test(q.q) ? 1 : /Kältesteppe|Arktis/.test(q.q) ? 3 : /angepasst/.test(q.q) ? 4 : 2
},

"geografie.versorgung": {
  schritte: [
    { t: "Brauchen oder wollen?",
      html: `<p>Du bist auf einer einsamen Insel gestrandet. Was brauchst du unbedingt zum Überleben? Das sind <b>Grundbedürfnisse</b>. Alles andere sind <b>Wünsche</b>. Sie machen das Leben schöner, aber es geht auch ohne.</p>`,
      wid: ["sortier", { l: "Grundbedürfnis oder Wunsch?", k: ["Grundbedürfnis", "Wunsch"], w: [
        ["Trinkwasser", 0, "Ohne Wasser überlebst du nur wenige Tage."],
        ["eine Spielkonsole", 1, "Sie macht Spaß, ist aber nicht lebenswichtig."],
        ["ein Dach über dem Kopf", 0, "Wohnen schützt vor Kälte und Regen."],
        ["Markenschuhe", 1, "Schuhe braucht man, die Marke ist ein Wunsch."],
        ["Hilfe, wenn man krank ist", 0, "Gesundheit gehört zu den Grundbedürfnissen."] ] }],
      merk: "Grundbedürfnisse: <b>Nahrung, Wasser, Kleidung, Wohnen, Sicherheit, Gesundheit</b>. Alles andere ist ein Wunsch.",
      kurz: "Ein Grundbedürfnis ist etwas, das man zum Leben braucht: Nahrung, Wasser, Kleidung, Wohnen. Handy und Urlaub sind Wünsche.",
      frage: { q: "Was ist ein Wunsch und kein Grundbedürfnis?",
        o: ["ein Urlaub am Meer", "warme Kleidung im Winter", "genug zu essen"],
        f: [, "Ohne warme Kleidung würde man krank werden.", "Ohne Essen kann niemand leben."],
        e: "Urlaub ist schön, aber nicht lebensnotwendig." } },

    { t: "Was bei uns wächst",
      html: `<p>Hast du heute Brot oder Butter gegessen? Beides kommt vielleicht aus Österreich. Was wo wächst, hängt von <b>Boden, Klima und Höhe</b> ab.</p>`,
      wid: ["wahl", { l: "Wo wird was gemacht?", w: [
        ["Im Flachland", "<p><b>Ackerbau:</b> Weizen, Mais, Kartoffeln, Zuckerrüben. Zum Beispiel im <b>Marchfeld</b> östlich von Wien.</p>"],
        ["In den Bergen", "<p><b>Viehwirtschaft:</b> Es ist steil und kühl, da wächst vor allem Gras. Im Sommer sind die Kühe auf der <b>Alm</b>.</p>"],
        ["Auf sonnigen Hügeln", "<p><b>Wein und Obst:</b> Niederösterreich, Burgenland, Steiermark und Wien. Die Steiermark ist bekannt für Äpfel und Kürbisse.</p>"],
        ["Gar nicht bei uns", "<p><b>Bananen, Kakao, Kaffee</b> brauchen ein tropisches Klima. Sie werden importiert, also aus anderen Ländern gebracht.</p>"] ] }],
      merk: "<b>Ackerbau</b> im Flachland, <b>Viehwirtschaft</b> in den Bergen, <b>Wein und Obst</b> auf sonnigen Hügeln. Bananen und Kakao kommen aus den Tropen.",
      kurz: "Bei uns wachsen Weizen, Mais, Kartoffeln, Wein und Obst. In den Bergen gibt es Viehwirtschaft. Bananen und Kakao kommen aus tropischen Ländern.",
      frage: { q: "Warum gibt es im Hochgebirge kaum Weizenfelder?",
        o: ["Es ist zu steil und zu kühl.", "Dort will niemand Brot essen.", "Weizen wächst nur in den Tropen."],
        f: [, "Es geht darum, was Pflanzen zum Wachsen brauchen.", "Weizen wächst zum Beispiel im Marchfeld sehr gut."],
        e: "Getreide braucht Wärme und flache Felder. In den Bergen wächst vor allem Gras, darum gibt es dort Kühe." } },

    { t: "Klug einkaufen",
      html: `<p>Im Dezember liegen Erdbeeren im Regal. Woher kommen die? Sicher nicht vom Bauernhof nebenan. Sie haben eine lange Reise hinter sich. Beim Einkaufen kannst du auf vier Dinge achten.</p>`,
      wid: ["wahl", { l: "Was bedeutet das?", w: [
        ["regional", "<p><b>Aus der Nähe.</b> Kurze Wege, weniger Abgase.</p>"],
        ["saisonal", "<p><b>Zur passenden Jahreszeit.</b> Erdbeeren im Juni, Kürbis im Herbst.</p>"],
        ["bio", "<p><b>Ohne chemisch-synthetische Spritzmittel</b>, Tiere haben mehr Platz und Auslauf. In der EU erkennst du es am grünen Blatt aus Sternen.</p>"],
        ["Fairtrade", "<p>Die Bäuerinnen und Bauern in ärmeren Ländern bekommen einen <b>gerechteren Preis</b>. Oft bei Schokolade, Kaffee und Bananen.</p>"] ] }],
      merk: "<b>Regional</b> = aus der Nähe. <b>Saisonal</b> = zur richtigen Jahreszeit. <b>Bio</b> = ohne chemische Spritzmittel. <b>Fairtrade</b> = gerechter Lohn.",
      kurz: "Regional heißt aus der Nähe, saisonal zur passenden Jahreszeit, bio ohne chemische Spritzmittel, Fairtrade mit gerechtem Lohn. Flugzeugtransport verursacht viel CO₂.",
      frage: { q: "Welcher Einkauf ist im Juni regional und saisonal?",
        o: ["Erdbeeren vom Bauern im Nachbardorf", "Bananen mit Fairtrade-Siegel", "Weintrauben aus Südafrika"],
        f: [, "Fairtrade ist gut, aber Bananen wachsen nicht in unserer Nähe.", "Sie haben einen sehr weiten Weg hinter sich."],
        e: "Sie wachsen in der Nähe und sind im Juni reif." } },

    { t: "Drei Bereiche der Wirtschaft",
      html: `<p>Denk an eine Semmel. Die Bäuerin erntet den Weizen, der Bäcker macht daraus die Semmel, die Verkäuferin gibt sie dir über den Ladentisch. Das sind schon alle drei Bereiche.</p>`,
      wid: ["sortier", { l: "Zu welchem Bereich gehört der Beruf?", k: ["Urproduktion", "Industrie und Gewerbe", "Dienstleistung"], w: [
        ["Förster", 0, "Er arbeitet im Wald, also direkt mit der Natur."],
        ["Tischlerin", 1, "Sie stellt aus Holz etwas her."],
        ["Lehrer", 2, "Er stellt nichts her, er arbeitet für andere Menschen."],
        ["Bergbauer", 0, "Landwirtschaft gehört zur Urproduktion."],
        ["Friseurin", 2, "Sie verkauft dir keine Ware, sondern eine Leistung."] ] }],
      merk: "<b>Urproduktion:</b> aus der Natur holen. <b>Industrie und Gewerbe:</b> herstellen. <b>Dienstleistung:</b> für andere arbeiten. Dort arbeiten bei uns die meisten.",
      kurz: "Frag dich: Holt der Beruf etwas aus der Natur (Urproduktion), stellt er etwas her (Industrie, Gewerbe) oder hilft er anderen (Dienstleistung)?",
      frage: { q: "In welchem Bereich arbeitet eine Busfahrerin?",
        o: ["Dienstleistung", "Industrie und Gewerbe", "Urproduktion"],
        f: [, "Baut sie den Bus oder fährt sie ihn?", "Sie holt nichts aus der Natur."],
        e: "Sie bringt Menschen von einem Ort zum anderen: eine Dienstleistung." } },

    { t: "Mein Geld einteilen",
      html: `<p>Am Ersten gibt es Taschengeld, am Fünften ist alles weg. Kommt dir das bekannt vor? Ein <b>Budget</b> ist ein Plan, der dir zeigt, wofür dein Geld reicht.</p>`,
      vor: { q: "Lena bekommt 20 € im Monat. Sie will auf Kopfhörer um 36 € sparen und braucht 11 € für anderes. Wie lange dauert das?",
        z: ["<b>Einnahmen:</b> 20 €", "<b>Ausgaben:</b> 11 €", "Übrig zum <b>Sparen</b>: 20 − 11 = <b>9 €</b> im Monat", "36 : 9 = <b>4 Monate</b>"] },
      merk: "<b>Einnahmen − Ausgaben = Rest zum Sparen.</b> Zuerst das Wichtige, dann die Wünsche.",
      kurz: "Ein Budget ist ein Plan für dein Geld: Was kommt herein, was geht hinaus, was bleibt zum Sparen?",
      frage: { q: "Was ist das Kluge an einem Budget?",
        o: ["Du weißt vorher, wie viel du ausgeben kannst.", "Du bekommst mehr Taschengeld.", "Du darfst nichts mehr kaufen."],
        f: [, "Mehr Geld bekommst du dadurch nicht. Du teilst es nur besser ein.", "Doch, aber geplant."],
        e: "Ein Budget ist ein Plan, bevor das Geld weg ist." } }
  ],
  ueben: [
    { s:0, q:"Welche Liste enthält nur Grundbedürfnisse?", o:["Wasser, Nahrung, Wohnung","Wasser, Handy, Nahrung","Urlaub, Kleidung, Konsole"], f:[,"Das Handy ist ein Wunsch, auch wenn es sich anders anfühlt.","Nur die Kleidung gehört dazu."], tipp:["Was brauchst du auf der einsamen Insel?","Streich alles, was nur Spaß macht."], e:"Wasser, Nahrung und Wohnung braucht jeder Mensch." },
    { s:1, q:"Aus welchem Bundesland kommen besonders viele österreichische Äpfel und Kürbiskerne?", o:["Steiermark","Tirol","Vorarlberg"], f:[,"Tirol ist bekannt für Berge und Almen.","Vorarlberg ist bekannt für Käse."], tipp:["Es liegt im Südosten.","Sein Kernöl ist berühmt."], e:"Die Steiermark ist bekannt für Äpfel und Kürbiskernöl." },
    { s:2, q:"„Diese Tomaten kommen vom Bauern im Nachbarort.“ Was sind sie?", o:["regional","importiert","Fairtrade"], f:[,"Importiert heißt: aus einem anderen Land gebracht.","Fairtrade gibt es für Waren aus ärmeren Ländern."], tipp:["Wie weit ist der Weg?","aus der Nähe = …"], e:"Aus der Nähe heißt regional." },
    aus(3, [
      ["Eine Fabrik baut Schi. Welcher Bereich ist das?", ["Industrie und Gewerbe","Urproduktion","Dienstleistung"], [,"Schi wachsen nicht in der Natur.","Hier entsteht eine Ware."], ["Wird etwas hergestellt?","Ja, eine Ware."], "Es wird eine Ware hergestellt: Industrie und Gewerbe."],
      ["Eine Kellnerin serviert Kakao. Welcher Bereich ist das?", ["Dienstleistung","Industrie und Gewerbe","Urproduktion"], [,"Sie stellt keine Ware her, sie bedient.","Den Kakao hat jemand anderer geerntet."], ["Holt sie etwas aus der Natur, stellt sie etwas her oder arbeitet sie für Gäste?","Sie bedient Gäste."], "Sie arbeitet für Gäste: Dienstleistung."] ]),
    () => { const e=pick([15,20,25,30]), a=ri(6,e-4), m=ri(3,6); return { s:4, q:"Du bekommst "+e+" € Taschengeld im Monat und gibst "+a+" € aus. Wie viel hast du nach "+m+" Monaten gespart?", n:(e-a)*m, u:"€", tipp:["Wie viel bleibt in einem Monat übrig?", e+" − "+a+" = "+(e-a)+" €. Jetzt mal "+m+"."], e:"("+e+" − "+a+") · "+m+" = "+((e-a)*m)+" €." }; },
    { s:2, q:"Welche Schokolade hilft den Kakaobauern am meisten?", o:["die mit Fairtrade-Siegel","die billigste","die mit der buntesten Verpackung"], f:[,"Wenn sie sehr billig ist, bleibt für die Bauern oft wenig.","Die Verpackung sagt nichts über den Lohn."], tipp:["Welches Siegel steht für gerechte Bezahlung?","Fair…"], e:"Fairtrade steht für einen gerechteren Preis." }
  ],
  zu: [],
  sonst: q => /Grundbed/.test(q.q) ? 0 : /regional|Bio|Fairtrade|CO₂/.test(q.q) ? 2 : /Dienstleistung|Primär/.test(q.q) ? 3 : /Budget/.test(q.q) ? 4 : /Milchk|Bananen|baut man/.test(q.q) ? 1 : undefined
}

});
