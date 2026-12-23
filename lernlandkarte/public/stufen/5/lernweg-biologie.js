/* Lernwege Biologie und Umweltbildung, 5. Schulstufe (Aufbau siehe lernweg.js) */
window.LERN_WEG = Object.assign(window.LERN_WEG || {}, {

"biologie.wirbeltiere": {
  schritte: [
    { t: "Mit oder ohne Wirbelsäule?",
      html: `<p>Fahr dir mit den Fingern über den Rücken. Die kleinen Höcker sind deine <b>Wirbel</b>. Alle Tiere, die auch so eine <b>Wirbelsäule</b> haben, heißen <b>Wirbeltiere</b>. Der Mensch gehört dazu.</p>
<p>Ein Regenwurm, eine Schnecke oder ein Käfer haben keine. Sie sind <b>wirbellose Tiere</b>.</p>`,
      wid: ["sortier", { l: "Hat das Tier eine Wirbelsäule?", k: ["ja", "nein"], w: [
        ["Forelle", 0, "Die Hauptgräte beim Fisch ist seine Wirbelsäule."],
        ["Marienkäfer", 1, "Insekten haben keine Knochen, sondern außen eine harte Hülle."],
        ["Schlange", 0, "Sie besteht fast nur aus Wirbelsäule und Rippen."],
        ["Schnecke", 1, "Sie hat ein Haus, aber keine Knochen."],
        ["Frosch", 0, "Auch Frösche haben ein Skelett aus Knochen."] ] }],
      merk: "Alle Wirbeltiere haben eine <b>Wirbelsäule</b>. Es gibt fünf Klassen: <b>Säugetiere, Vögel, Reptilien, Amphibien, Fische</b>.",
      kurz: "Wirbeltiere haben innen ein Skelett mit Wirbelsäule: Säugetiere, Vögel, Reptilien, Amphibien und Fische.",
      frage: { q: "Welches Tier ist kein Wirbeltier?",
        o: ["der Regenwurm", "die Eidechse", "das Huhn"],
        f: [, "Eidechsen haben eine lange Wirbelsäule bis in den Schwanz.", "Denk an die Knochen in einem Brathuhn."],
        e: "Der Regenwurm hat gar keine Knochen." } },

    { t: "Die fünf Klassen",
      html: `<p>Um ein Wirbeltier einzuordnen, brauchst du nur zwei Fragen: <b>Wie ist die Haut?</b> Und: <b>Wie kommen die Jungen zur Welt?</b></p>`,
      wid: ["wahl", { l: "Tippe auf eine Klasse", w: [
        ["Säugetiere", "<p><b>Haut:</b> Fell oder Haare<br><b>Junge:</b> meist lebend geboren, trinken <b>Milch</b><br><b>Beispiele:</b> Hund, Igel, Wal, Fledermaus</p>"],
        ["Vögel", "<p><b>Haut:</b> Federn<br><b>Junge:</b> Eier mit harter Kalkschale<br><b>Beispiele:</b> Amsel, Strauß, Pinguin</p>"],
        ["Reptilien", "<p><b>Haut:</b> trockene Hornschuppen<br><b>Junge:</b> meist Eier an Land<br><b>Beispiele:</b> Eidechse, Schlange, Schildkröte, Krokodil</p>"],
        ["Amphibien", "<p><b>Haut:</b> feucht und nackt<br><b>Junge:</b> Eier (Laich) im Wasser, daraus schlüpfen Larven<br><b>Beispiele:</b> Frosch, Kröte, Feuersalamander</p>"],
        ["Fische", "<p><b>Haut:</b> Schuppen und Schleim<br><b>Junge:</b> Laich im Wasser<br><b>Beispiele:</b> Forelle, Hai, Seepferdchen</p>"] ] }],
      merk: "<b>Fell</b> und Milch: Säugetier. <b>Federn:</b> Vogel. <b>Trockene</b> Hornschuppen: Reptil. <b>Feuchte</b> nackte Haut: Amphibie. Schuppen und <b>Kiemen:</b> Fisch.",
      kurz: "Schau auf die Haut: Fell = Säugetier, Federn = Vogel, trockene Hornschuppen = Reptil, feuchte nackte Haut = Amphibie, Schuppen und Kiemen = Fisch.",
      frage: { q: "Ein Tier hat trockene Hornschuppen und vergräbt seine Eier im Sand. Was ist es?",
        o: ["ein Reptil", "eine Amphibie", "ein Fisch", "ein Vogel"],
        f: [, "Amphibien haben eine feuchte Haut und laichen im Wasser.", "Fische legen ihre Eier nicht im Sand am Land ab.", "Vögel haben Federn."],
        e: "Trockene Hornschuppen und Eier an Land: ein Reptil, zum Beispiel eine Schildkröte." } },

    { t: "Lass dich nicht täuschen",
      html: `<p>Der Wal lebt im Wasser und schaut aus wie ein Fisch. Die Fledermaus fliegt wie ein Vogel. Trotzdem sind beide <b>Säugetiere</b>. Wo ein Tier lebt, sagt also nichts über seine Klasse.</p>`,
      wid: ["sortier", { l: "Zu welcher Klasse gehört das Tier?", k: ["Säugetier", "Vogel", "Reptil", "Amphibie", "Fisch"], w: [
        ["Delfin", 0, "Er atmet mit Lungen und säugt seine Jungen."],
        ["Pinguin", 1, "Er hat Federn und legt Eier, auch wenn er nicht fliegen kann."],
        ["Seepferdchen", 4, "Es atmet mit Kiemen, es ist ein Fisch."],
        ["Schildkröte", 2, "Der Panzer ist aus Knochen und Horn, die Eier legt sie an Land."],
        ["Fledermaus", 0, "Sie hat Fell und säugt ihre Jungen."],
        ["Feuersalamander", 3, "Seine Haut ist feucht, die Larven leben im Wasser."] ] }],
      merk: "<b>Wal, Delfin, Fledermaus</b> = Säugetiere. <b>Pinguin, Strauß</b> = Vögel. <b>Seepferdchen, Hai</b> = Fische.",
      kurz: "Nicht der Lebensraum entscheidet, sondern Haut, Atmung und wie die Jungen zur Welt kommen. Wal und Fledermaus säugen ihre Jungen, also Säugetiere.",
      frage: { q: "Warum ist der Wal kein Fisch?",
        o: ["Er atmet mit Lungen und säugt seine Jungen.", "Er ist zu groß.", "Er lebt nur in warmem Wasser."],
        f: [, "Auch Fische können riesig werden, der Walhai zum Beispiel über 10 Meter.", "Viele Wale leben in sehr kaltem Wasser."],
        e: "Lungen und Milch: Der Wal ist ein Säugetier und muss zum Atmen auftauchen." } },

    { t: "Warm oder kalt? Kiemen oder Lunge?",
      html: `<p>Warum sitzt eine Eidechse in der Früh auf einem Stein in der Sonne? Sie muss sich aufwärmen. Reptilien, Amphibien und Fische sind <b>wechselwarm</b>: Ihr Körper ist so warm wie die Umgebung.</p>
<p>Vögel und Säugetiere sind <b>gleichwarm</b>: Sie heizen von innen und bleiben auch im Schnee warm. Dafür müssen sie viel mehr fressen.</p>
<p>Ein Sonderfall ist der <b>Frosch</b>: Er beginnt sein Leben als <b>Kaulquappe</b> mit Kiemen im Wasser und bekommt erst später Beine und Lungen.</p>`,
      wid: ["ordne", { l: "Vom Ei zum Frosch: Bring es in die richtige Reihenfolge", w: ["Laich im Wasser", "Kaulquappe mit Kiemen", "Kaulquappe mit Hinterbeinen", "kleiner Frosch mit Schwanzrest", "erwachsener Frosch"], e: "Diese Verwandlung heißt Metamorphose." }],
      merk: "<b>Gleichwarm:</b> Säugetiere und Vögel. <b>Wechselwarm:</b> Reptilien, Amphibien, Fische. Fische atmen mit <b>Kiemen</b>.",
      kurz: "Säugetiere und Vögel sind gleichwarm, alle anderen wechselwarm. Fische und Kaulquappen atmen mit Kiemen.",
      frage: { q: "Welches Tier ist im Winter ganz starr, weil es so kalt ist wie seine Umgebung?",
        o: ["die Zauneidechse", "die Amsel", "der Hase"],
        f: [, "Vögel sind gleichwarm. Amseln hüpfen auch im Schnee herum.", "Säugetiere sind gleichwarm, und der Hase bekommt ein Winterfell."],
        e: "Reptilien sind wechselwarm und fallen im Winter in Kältestarre." } },

    { t: "Tiere und wir",
      html: `<p>Vor vielen Tausend Jahren kamen <b>Wölfe</b> immer näher an die Lager der Menschen. Aus den zahmsten wurde nach und nach der <b>Hund</b>.</p>
<p><b>Haustiere</b> leben mit uns. <b>Nutztiere</b> liefern uns etwas: Milch, Eier, Wolle, Fleisch. <b>Wildtiere</b> leben frei.</p>
<p>Am <b>Gebiss</b> erkennst du, was ein Tier frisst: Raubtiere wie die Katze haben spitze <b>Fangzähne</b>, Pflanzenfresser wie das Rind breite <b>Mahlzähne</b>.</p>`,
      wid: ["sortier", { l: "Was frisst das Tier?", k: ["Pflanzen", "Fleisch", "beides"], w: [
        ["Rind", 0, "Mit den breiten Mahlzähnen zerreibt es Gras."],
        ["Katze", 1, "Ihre Fangzähne halten die Beute fest."],
        ["Wildschwein", 2, "Es frisst Eicheln, Wurzeln, Würmer und Mäuse. Es ist ein Allesfresser."],
        ["Kaninchen", 0, "Es nagt an Gräsern und Kräutern."] ] }],
      merk: "Der Hund stammt vom <b>Wolf</b> ab. <b>Nutztiere</b> liefern Nahrung und Rohstoffe. <b>Zugvögel</b> fliegen weg, weil sie im Winter zu wenig Futter finden.",
      kurz: "Hund stammt vom Wolf ab, Nutztiere liefern Nahrung oder Rohstoffe. Fangzähne = Fleischfresser, Mahlzähne = Pflanzenfresser.",
      frage: { q: "Du findest einen Schädel mit langen, spitzen Eckzähnen. Von welchem Tier könnte er sein?",
        o: ["vom Fuchs", "vom Schaf", "vom Kaninchen"],
        f: [, "Schafe fressen Gras und brauchen Mahlzähne.", "Kaninchen haben lange Nagezähne ganz vorne, aber keine Fangzähne."],
        e: "Spitze Fangzähne haben Raubtiere wie der Fuchs." } }
  ],
  ueben: [
    { s:0, q:"Was haben Hai, Huhn und Hase gemeinsam?", o:["eine Wirbelsäule","ein Fell","Lungen"], f:[,"Das hat nur der Hase.","Der Hai atmet mit Kiemen."], tipp:["Es muss für alle drei stimmen.","Alle drei sind Wirbeltiere."], e:"Alle Wirbeltiere haben eine Wirbelsäule." },
    aus(1, [
      ["Feuchte, nackte Haut und Laich im Wasser. Zu welcher Klasse gehört das Tier?", ["Amphibien","Reptilien","Säugetiere"], [,"Reptilien haben trockene Hornschuppen.","Säugetiere haben Fell oder Haare."], ["Denk an Frosch und Kröte.","Amph…"], "Feuchte Haut und Laich im Wasser: Amphibien."],
      ["Federn und Eier mit harter Schale. Zu welcher Klasse gehört das Tier?", ["Vögel","Reptilien","Fische"], [,"Reptilien haben keine Federn.","Fische haben Schuppen."], ["Kein anderes Tier hat heute Federn.","Denk an die Amsel."], "Federn haben nur Vögel."] ]),
    aus(2, [
      ["Zu welcher Klasse gehört der Strauß?", ["Vögel","Säugetiere","Reptilien"], [,"Er säugt seine Jungen nicht, er legt riesige Eier.","Hat er Schuppen oder Federn?"], ["Er kann nicht fliegen. Zählt das?","Er hat Federn und legt Eier."], "Federn und Eier: Der Strauß ist ein Vogel, auch ohne zu fliegen."],
      ["Zu welcher Klasse gehört der Hai?", ["Fische","Säugetiere","Reptilien"], [,"Er säugt seine Jungen nicht und atmet mit Kiemen.","Reptilien atmen mit Lungen."], ["Wie atmet er?","Mit Kiemen."], "Kiemen: Der Hai ist ein Fisch."] ]),
    { s:3, q:"Warum muss eine Maus im Winter fressen, eine Schlange aber nicht?", o:["Die Maus muss ihren Körper von innen heizen.","Die Schlange ist größer.","Die Maus hat kleinere Zähne."], f:[,"Es kommt nicht auf die Größe an, sondern auf die Körperwärme.","Die Zähne spielen hier keine Rolle."], tipp:["Welches der beiden Tiere ist gleichwarm?","Heizen braucht Energie, und Energie kommt aus dem Futter."], e:"Die Maus ist gleichwarm und braucht Energie zum Heizen. Die Schlange ist wechselwarm und starr." },
    { s:3, q:"Womit atmet eine Kaulquappe?", o:["mit Kiemen","mit Lungen","mit der Nase"], f:[,"Lungen bekommt erst der Frosch.","Unter Wasser geht das nicht."], tipp:["Sie lebt im Wasser wie ein Fisch.","Fische atmen mit …"], e:"Kaulquappen atmen mit Kiemen." },
    { s:4, q:"Welches Tier ist ein Nutztier?", o:["das Schaf","das Reh","der Igel"], f:[,"Das Reh lebt frei im Wald.","Der Igel lebt frei und liefert uns nichts."], tipp:["Welches liefert uns etwas?","Wolle, Milch …"], e:"Schafe liefern Wolle, Milch und Fleisch." },
    { s:4, q:"Warum fliegt die Schwalbe im Herbst weg, die Kohlmeise aber nicht?", o:["Die Schwalbe frisst nur Insekten.","Die Schwalbe friert schneller.","Die Meise kann nicht fliegen."], f:[,"Vögel sind gleichwarm. Es geht um das Futter.","Meisen fliegen sehr gut."], tipp:["Was frisst eine Schwalbe? Gibt es das im Winter?","Insekten fliegen im Winter kaum."], e:"Im Winter gibt es kaum fliegende Insekten. Die Meise frisst auch Samen und Körner." }
  ],
  zu: [],
  sonst: q => /gehört:/.test(q.q) ? 2 : /Tiere haben:/.test(q.q) ? 1 : /alle Wirbeltiere/.test(q.q) ? 0 : /atmen|sind …|Larve|Körpertemperatur/.test(q.q) ? 3 : 4
},

"biologie.pflanzen": {
  schritte: [
    { t: "Jeder Teil hat eine Aufgabe",
      html: `<p>Eine Pflanze kann nicht weglaufen und nicht einkaufen gehen. Sie muss alles dort schaffen, wo sie steht. Dafür hat sie vier Teile.</p>
<div class="fig" data-g="pflanze">Die Teile einer Blütenpflanze.</div>`,
      wid: ["sortier", { l: "Wer macht das?", k: ["Wurzel", "Stängel", "Blatt", "Blüte"], w: [
        ["hält die Pflanze im Boden fest", 0, "Die Wurzel ist wie ein Anker."],
        ["leitet Wasser nach oben", 1, "Im Stängel laufen feine Röhren."],
        ["fängt das Sonnenlicht ein", 2, "Die Blätter machen Fotosynthese."],
        ["sorgt für neue Samen", 3, "In der Blüte entstehen Frucht und Samen."],
        ["nimmt Wasser und Mineralstoffe auf", 0, "Das machen die feinen Wurzelhaare."] ] }],
      merk: "<b>Wurzel:</b> Halt und Wasser. <b>Stängel:</b> Transport. <b>Blatt:</b> Fotosynthese. <b>Blüte:</b> Fortpflanzung.",
      kurz: "Die Wurzel nimmt Wasser auf und gibt Halt, der Stängel leitet es weiter, das Blatt stellt Nahrung her, die Blüte bildet Samen.",
      frage: { q: "Du stellst eine Karotte in den Boden zurück. Welchen Teil der Pflanze essen wir eigentlich?",
        o: ["die Wurzel", "die Blüte", "den Stängel"],
        f: [, "Die Blüte wäre oben und voller kleiner Blüten.", "Der Stängel wächst über der Erde."],
        e: "Die Karotte ist eine dicke Wurzel, in der die Pflanze Vorräte speichert." } },

    { t: "Fotosynthese: Kochen mit Licht",
      html: `<p>Pflanzen sind die einzigen Lebewesen in deinem Garten, die ihr Essen <b>selbst kochen</b>. Die Küche ist das Blatt, der Herd ist die Sonne.</p>
<div class="wgl"><span>Wasser + Kohlenstoffdioxid</span><span class="pf"><small>Licht, Blattgrün</small><i>⟶</i></span><span>Traubenzucker + Sauerstoff</span></div>
<p>Den Zucker braucht die Pflanze zum Wachsen. Den <b>Sauerstoff</b> gibt sie ab. Ohne ihn könnten wir nicht atmen.</p>`,
      wid: ["sortier", { l: "Geht es hinein oder kommt es heraus?", k: ["hinein", "heraus"], w: [
        ["Wasser", 0, "Es kommt über die Wurzel."],
        ["Sauerstoff", 1, "Ihn gibt das Blatt an die Luft ab."],
        ["Kohlenstoffdioxid", 0, "Das nimmt das Blatt aus der Luft auf."],
        ["Traubenzucker", 1, "Er ist die Nahrung der Pflanze."] ] }],
      merk: "Aus <b>Wasser</b> und <b>Kohlenstoffdioxid</b> werden mit <b>Licht</b> und <b>Blattgrün (Chlorophyll)</b>: <b>Traubenzucker</b> und <b>Sauerstoff</b>.",
      kurz: "Hinein: Wasser und Kohlenstoffdioxid, dazu Licht. Heraus: Traubenzucker und Sauerstoff. Der grüne Farbstoff heißt Chlorophyll.",
      frage: { q: "Eine Pflanze steht wochenlang in einem dunklen Kasten. Was passiert?",
        o: ["Sie kann keinen Zucker mehr herstellen und geht ein.", "Sie wächst schneller, weil sie Ruhe hat.", "Nichts, sie braucht nur Wasser."],
        f: [, "Ohne Licht gibt es keine Fotosynthese.", "Wasser allein reicht nicht. Was braucht das Blatt noch?"],
        e: "Ohne Licht keine Fotosynthese, ohne Fotosynthese keine Nahrung." } },

    { t: "Die Blüte von innen",
      html: `<p>Nimm eine Tulpe und zupf sie vorsichtig auseinander. Du findest immer dieselben Teile.</p>
<div class="fig" data-g="bluete">Eine Blüte im Längsschnitt.</div>`,
      wid: ["wahl", { l: "Was ist was?", w: [
        ["Kelchblätter", "<p>Meist grün. Sie <b>schützen</b> die Knospe.</p>"],
        ["Kronblätter", "<p>Oft bunt. Sie <b>locken Insekten</b> an.</p>"],
        ["Staubblätter", "<p>Der <b>männliche</b> Teil. Hier entsteht der Blütenstaub, der <b>Pollen</b>.</p>"],
        ["Stempel", "<p>Der <b>weibliche</b> Teil. Oben ist die klebrige <b>Narbe</b>, dann der Griffel, unten der <b>Fruchtknoten</b>.</p>"] ] }],
      merk: "<b>Staubblatt</b> = männlich, mit Pollen. <b>Stempel</b> = weiblich, mit Narbe, Griffel und Fruchtknoten.",
      kurz: "Männlich ist das Staubblatt mit dem Pollen. Weiblich ist der Stempel mit Narbe, Griffel und Fruchtknoten.",
      frage: { q: "Du berührst eine Lilie und hast gelben Staub am Finger. Woher kommt er?",
        o: ["von den Staubblättern", "von den Kelchblättern", "vom Fruchtknoten"],
        f: [, "Kelchblätter schützen nur die Knospe.", "Im Fruchtknoten entstehen später die Samen."],
        e: "Der gelbe Staub ist Pollen, er entsteht in den Staubblättern." } },

    { t: "Von der Blüte zur Frucht",
      html: `<p>Eine Biene sucht Nektar. Dabei bleibt Pollen an ihrem Pelz hängen. Bei der nächsten Blüte streift sie ihn an der Narbe ab. Das ist die <b>Bestäubung</b>. Auch der <b>Wind</b> kann das erledigen, zum Beispiel bei Haselnuss und Gräsern.</p>`,
      wid: ["ordne", { l: "Wie wird aus einer Blüte eine Kirsche?", w: ["Die Kirschblüte öffnet sich", "Pollen kommt auf die Narbe", "Der Pollen wächst zum Fruchtknoten und befruchtet die Eizelle", "Der Fruchtknoten wird dicker", "Die Kirsche ist reif, im Kern steckt der Samen"], e: "Ohne Bestäubung gäbe es keine Kirschen." }],
      merk: "<b>Bestäubung:</b> Pollen kommt auf die <b>Narbe</b>. Danach wird aus dem <b>Fruchtknoten</b> die Frucht mit den Samen.",
      kurz: "Bestäubung heißt: Blütenstaub (Pollen) kommt auf die Narbe, durch Insekten oder Wind.",
      frage: { q: "Im Frühling regnet es wochenlang und die Bienen bleiben im Stock. Was ist die Folge?",
        o: ["Es gibt weniger Kirschen und Äpfel.", "Die Früchte werden größer und süßer.", "Die Bäume verlieren ihre Wurzeln."],
        f: [, "Überleg: Was passiert mit einer Blüte, die nicht bestäubt wird?", "Mit den Wurzeln haben die Bienen nichts zu tun."],
        e: "Ohne Bestäubung entstehen kaum Früchte." } },

    { t: "Frühblüher und die Zelle",
      html: `<p>Schneeglöckchen blühen schon, wenn noch Schnee liegt. Woher nehmen sie die Kraft? Aus ihrer <b>Zwiebel</b>. Darin haben sie im Vorjahr Vorräte gespeichert.</p>
<p>Sie beeilen sich aus gutem Grund: Solange die Bäume <b>keine Blätter</b> haben, kommt noch viel <b>Licht</b> auf den Waldboden.</p>
<p>Schaust du ein Stück Zwiebelhaut unter dem Mikroskop an, siehst du lauter kleine Kammern. Das sind <b>Zellen</b>. Aus ihnen besteht jedes Lebewesen, auch du.</p>`,
      wid: ["sortier", { l: "Wo speichert die Pflanze ihre Vorräte?", k: ["Zwiebel", "Knolle"], w: [
        ["Schneeglöckchen", 0, "Es hat eine kleine Zwiebel in der Erde."],
        ["Krokus", 1, "Er hat eine Knolle, auch wenn man oft „Krokuszwiebel“ hört."],
        ["Tulpe", 0, "Im Herbst setzt man Tulpenzwiebeln."],
        ["Kartoffel", 1, "Was wir essen, ist die Knolle."] ] }],
      merk: "<b>Frühblüher</b> leben von Vorräten in Zwiebel oder Knolle und nutzen das Licht im Frühling. Die <b>Zelle</b> ist der kleinste Baustein aller Lebewesen.",
      kurz: "Frühblüher wie das Schneeglöckchen speichern Vorräte in Zwiebel oder Knolle. Die kleinste Einheit eines Lebewesens ist die Zelle.",
      frage: { q: "Warum blühen viele Waldblumen schon im März?",
        o: ["Die Bäume haben noch keine Blätter und es ist hell am Boden.", "Im März ist es am wärmsten.", "Im Sommer dürfen sie nicht blühen."],
        f: [, "Im März ist es oft noch kalt. Es geht um das Licht.", "Es verbietet ihnen niemand. Aber was fehlt im Sommer am Waldboden?"],
        e: "Im Sommer nehmen die Baumkronen ihnen das Licht weg." } }
  ],
  ueben: [
    { s:0, q:"Eine Blume wurde nicht gegossen und lässt den Kopf hängen. Welcher Teil muss jetzt das Wasser aufnehmen?", o:["die Wurzel","die Blüte","das Blatt"], f:[,"Die Blüte ist für die Samen da.","Blätter nehmen kaum Wasser auf, dort verdunstet es sogar."], tipp:["Wohin gießt man?","In die Erde, dort ist …"], e:"Die Wurzel nimmt das Wasser aus der Erde auf." },
    { s:1, q:"Was gibt eine Pflanze bei der Fotosynthese an die Luft ab?", o:["Sauerstoff","Kohlenstoffdioxid","Traubenzucker"], f:[,"Das nimmt sie aus der Luft auf.","Den behält sie als Nahrung."], tipp:["Wir brauchen es zum Atmen.","Sau…"], e:"Bei der Fotosynthese entsteht Sauerstoff." },
    { s:1, q:"Warum sind Blätter grün?", o:["wegen des Chlorophylls","wegen des Wassers","wegen der Erde"], f:[,"Wasser hat keine Farbe.","Erde ist braun, und sie bleibt an den Wurzeln."], tipp:["Es ist ein Farbstoff.","Man nennt ihn auch Blattgrün."], e:"Der grüne Farbstoff heißt Chlorophyll (Blattgrün)." },
    { s:2, q:"Welcher Teil gehört zum Stempel?", o:["die Narbe","der Pollen","das Kronblatt"], f:[,"Pollen entsteht in den Staubblättern.","Kronblätter locken Insekten an."], tipp:["Der Stempel hat drei Teile: Griffel, Fruchtknoten und …","Der oberste, klebrige Teil."], e:"Der Stempel besteht aus Narbe, Griffel und Fruchtknoten." },
    aus(3, [
      ["Haselsträucher haben unscheinbare Blüten ohne Duft. Wer bestäubt sie?", ["der Wind","die Bienen","die Vögel"], [,"Bienen werden von Farben, Duft und Nektar angelockt.","Vögel bestäuben bei uns keine Haselsträucher."], ["Müssen sie jemanden anlocken?","Der Pollen fliegt einfach durch die Luft."], "Ohne Farbe und Duft kommen keine Insekten. Der Wind trägt den Pollen."],
      ["Aus welchem Teil der Blüte wird die Frucht?", ["aus dem Fruchtknoten","aus den Kronblättern","aus den Staubblättern"], [,"Die Kronblätter fallen nach der Blüte ab.","Staubblätter machen nur den Pollen."], ["Der Name verrät es.","Frucht…"], "Aus dem Fruchtknoten wird die Frucht."] ]),
    { s:4, q:"Womit kann man Pflanzenzellen sehen?", o:["mit einem Mikroskop","mit einem Fernrohr","mit freiem Auge"], f:[,"Damit sieht man Dinge, die weit weg sind.","Dafür sind sie meistens zu klein."], tipp:["Zellen sind winzig.","Man braucht ein Gerät, das stark vergrößert."], e:"Ein Mikroskop vergrößert so stark, dass man Zellen sieht." }
  ],
  zu: [],
  sonst: q => /Fotosynthese|Blattfarbstoff/.test(q.q) ? 1 : /Teil der Blüte/.test(q.q) ? 2 : /Bestäubung/.test(q.q) ? 3 : /Frühblüher|kleinste/.test(q.q) ? 4 : /nimmt Wasser/.test(q.q) ? 0 : undefined
},

"biologie.mensch": {
  schritte: [
    { t: "Knochen, Gelenke, Muskeln",
      html: `<p>Ohne Knochen wärst du ein Haufen Pudding. Ein Erwachsener hat etwa <b>206 Knochen</b>, ein Baby sogar mehr, weil manche erst später zusammenwachsen.</p>
<p>Beug deinen Arm und greif auf den Oberarm: Vorne wird der Muskel dick, der <b>Beuger</b>. Streck den Arm: Jetzt arbeitet hinten der <b>Strecker</b>. Muskeln können nur <b>ziehen</b>, darum brauchen sie einen Partner.</p>`,
      wid: ["sortier", { l: "Wer macht das?", k: ["Knochen", "Gelenk", "Sehne", "Muskel"], w: [
        ["verbindet Muskel und Knochen", 2, "Sehnen sind wie feste Seile."],
        ["zieht sich zusammen", 3, "Dabei wird der Muskel kurz und dick."],
        ["macht das Knie beweglich", 1, "Im Gelenk treffen zwei Knochen aufeinander."],
        ["stützt den Körper", 0, "Alle Knochen zusammen sind das Skelett."] ] }],
      merk: "<b>Sehnen</b> verbinden Muskel und Knochen. <b>Gelenke</b> machen beweglich. <b>Beuger und Strecker</b> arbeiten als Gegenspieler.",
      kurz: "Etwa 206 Knochen stützen den Körper. Muskeln ziehen über Sehnen an den Knochen. Aufrecht sitzen und Bewegung tun der Wirbelsäule gut.",
      frage: { q: "Warum braucht der Arm zwei Muskeln, einen Beuger und einen Strecker?",
        o: ["Ein Muskel kann nur ziehen, nicht schieben.", "Einer ist als Ersatz da.", "Einer ist für die Finger da."],
        f: [, "Beide arbeiten jeden Tag, immer abwechselnd.", "Es geht um das Beugen und Strecken im Ellbogen."],
        e: "Der eine zieht den Unterarm hinauf, der andere zieht ihn wieder hinunter." } },

    { t: "Die Reise des Butterbrots",
      html: `<p>Dein Pausenbrot legt in deinem Körper mehrere Meter zurück und ist dabei oft länger als einen Tag unterwegs.</p>`,
      wid: ["ordne", { l: "Wo kommt das Brot der Reihe nach vorbei?", w: ["Mund: zerkauen", "Speiseröhre: hinunterschieben", "Magen: durchkneten mit Magensaft", "Dünndarm: Nährstoffe ins Blut", "Dickdarm: Wasser herausholen", "After: der Rest wird ausgeschieden"], e: "Am wichtigsten ist der Dünndarm. Dort kommen die Nährstoffe ins Blut." }],
      merk: "<b>Mund – Speiseröhre – Magen – Dünndarm – Dickdarm.</b> Im <b>Dünndarm</b> kommen die Nährstoffe ins Blut.",
      kurz: "Die Nahrung geht durch Mund, Speiseröhre, Magen, Dünndarm und Dickdarm. Im Dünndarm kommen die Nährstoffe ins Blut.",
      frage: { q: "Warum sollst du gut kauen?",
        o: ["Dann hat der Magen weniger Arbeit.", "Dann wird das Essen gesünder.", "Dann braucht man keinen Darm."],
        f: [, "Das Essen selbst bleibt gleich. Es geht um die Arbeit beim Verdauen.", "Ohne Darm kommen keine Nährstoffe ins Blut."],
        e: "Kleine, mit Speichel vermischte Stücke lassen sich leichter verdauen." } },

    { t: "Was dein Körper braucht",
      html: `<p>Dein Körper ist wie ein Auto: Er braucht <b>Treibstoff</b>, aber auch <b>Ersatzteile</b> und <b>Öl</b>. Jeder Nährstoff hat eine andere Aufgabe.</p>`,
      wid: ["wahl", { l: "Welcher Nährstoff tut was?", w: [
        ["Kohlenhydrate", "<p><b>Schnelle Energie.</b> In Brot, Nudeln, Reis und Kartoffeln.</p>"],
        ["Fette", "<p><b>Viel Energie</b> und Vorrat. In Butter, Öl und Nüssen.</p>"],
        ["Eiweiß", "<p><b>Baustoff</b> für Muskeln und Zellen. In Milch, Eiern, Fisch, Fleisch, Bohnen und Linsen.</p>"],
        ["Vitamine und Mineralstoffe", "<p><b>Halten gesund.</b> In Obst und Gemüse.</p>"],
        ["Wasser", "<p>Kinder brauchen etwa <b>1 bis 1,5 Liter</b> am Tag, beim Sport und bei Hitze mehr.</p>"] ] }],
      merk: "<b>Energie:</b> Kohlenhydrate und Fette. <b>Aufbau:</b> Eiweiß. <b>Schutz:</b> Vitamine und Mineralstoffe. Dazu genug <b>Wasser</b>.",
      kurz: "Kohlenhydrate und Fette liefern Energie, Eiweiß baut Muskeln und Zellen auf, Vitamine halten gesund. Trink etwa 1 bis 1,5 Liter am Tag.",
      frage: { q: "Du hast gleich ein Fußballspiel. Welche Jause gibt dir am besten Energie?",
        o: ["ein Vollkornbrot und eine Banane", "nur ein Glas Wasser", "ein Stück Gurke"],
        f: [, "Wasser ist wichtig, liefert aber keine Energie.", "Gurke ist gesund, aber sie besteht fast nur aus Wasser."],
        e: "Brot und Banane liefern Kohlenhydrate, also Energie." } },

    { t: "Herz und Blut",
      html: `<p>Leg zwei Finger an die Innenseite deines Handgelenks. Spürst du es klopfen? Das ist dein <b>Puls</b>. Dein <b>Herz</b> ist ungefähr so groß wie deine Faust und schlägt etwa 100 000-mal am Tag.</p>
<div class="fig" data-g="kreislauf">Das Herz pumpt das Blut zuerst durch die Lunge und dann durch den ganzen Körper.</div>
<p>Das Blut bringt <b>Sauerstoff und Nährstoffe</b> überallhin und nimmt Abfall mit. Die <b>Nieren</b> filtern das Blut und bilden daraus den Harn.</p>`,
      merk: "Das <b>Herz</b> pumpt. Das <b>Blut</b> bringt Sauerstoff und Nährstoffe. Die <b>Lunge</b> holt Sauerstoff. Die <b>Nieren</b> reinigen das Blut.",
      kurz: "Der Blutkreislauf bringt Sauerstoff und Nährstoffe zu allen Zellen. Die Nieren reinigen das Blut und bilden Harn.",
      frage: { q: "Warum schlägt dein Herz beim Laufen schneller?",
        o: ["Die Muskeln brauchen mehr Sauerstoff.", "Das Blut wird dünner.", "Die Beine drücken auf das Herz."],
        f: [, "Das Blut bleibt gleich. Was brauchen die Muskeln?", "Die Beine berühren das Herz nicht."],
        e: "Beim Laufen brauchen die Muskeln mehr Sauerstoff und Nährstoffe, also muss mehr Blut kommen." } },

    { t: "Pubertät: Alles wird anders",
      html: `<p>Irgendwann zwischen etwa 8 und 14 Jahren geht es los. <b>Hormone</b> sind Botenstoffe im Blut. Sie geben dem Körper das Zeichen: Jetzt wirst du erwachsen.</p>
<ul><li>Du wächst schnell, Haare wachsen an neuen Stellen, die Stimme kann tiefer werden.</li><li>Mädchen bekommen einen Busen und die Regelblutung, Buben den ersten Samenerguss.</li><li>Auch die Gefühle fahren manchmal Achterbahn.</li></ul>
<p>Bei jedem beginnt es zu einer <b>anderen Zeit</b>. Früh oder spät ist beides ganz <b>normal</b>.</p>
<div class="tipp">Fragen sind erlaubt! Red mit jemandem, dem du vertraust: Eltern, Lehrerin, Arzt. „Rat auf Draht“ erreichst du unter <b>147</b>, kostenlos und rund um die Uhr.</div>`,
      merk: "In der <b>Pubertät</b> wird aus dem Kind ein Erwachsener. <b>Hormone</b> steuern das. Jeder hat sein eigenes Tempo.",
      kurz: "In der Pubertät entwickelt sich der Körper vom Kind zum Erwachsenen. Hormone steuern das, bei jedem zu einer anderen Zeit.",
      frage: { q: "Emma ist die Größte in der Klasse, Noah noch der Kleinste. Was stimmt?",
        o: ["Beides ist normal, jeder hat sein eigenes Tempo.", "Noah ist krank.", "Emma wächst falsch."],
        f: [, "Wer später zu wachsen beginnt, ist deshalb nicht krank.", "Wer früher wächst, macht nichts falsch."],
        e: "Die Pubertät beginnt bei jedem zu einer anderen Zeit." } }
  ],
  ueben: [
    { s:0, q:"Du streckst dein Bein. Was macht der Beugemuskel dabei?", o:["Er entspannt sich und wird lang.","Er zieht sich zusammen.","Er schiebt das Bein."], f:[,"Das macht jetzt der Strecker.","Muskeln können nicht schieben."], tipp:["Beuger und Strecker wechseln sich ab.","Einer zieht, der andere lässt los."], e:"Der Strecker zieht, der Beuger entspannt sich." },
    { s:0, q:"Was ist gut für deinen Rücken?", o:["Schultasche auf beiden Schultern tragen","stundenlang gebückt am Handy sitzen","die Tasche immer auf einer Seite tragen"], f:[,"Dabei wird der Nacken stark belastet.","So wird der Rücken schief belastet."], tipp:["Beide Seiten sollen gleich viel tragen.","Wie viele Riemen hat eine Schultasche?"], e:"Auf beiden Schultern ist das Gewicht gleich verteilt." },
    { s:1, q:"In welchem Organ wird dem Essensrest vor allem Wasser entzogen?", o:["im Dickdarm","im Magen","im Mund"], f:[,"Im Magen kommt sogar Flüssigkeit dazu, der Magensaft.","Im Mund kommt Speichel dazu."], tipp:["Es ist die letzte Station vor dem Ausgang.","Nach dem Dünndarm kommt der …"], e:"Der Dickdarm holt das Wasser zurück in den Körper." },
    aus(2, [
      ["Welches Lebensmittel liefert viel Eiweiß?", ["Linsen","Gurke","Apfelsaft"], [,"Gurken bestehen fast nur aus Wasser.","Apfelsaft liefert vor allem Zucker."], ["Eiweiß steckt in Milch, Eiern, Fisch, Fleisch und Hülsenfrüchten.","Welches ist eine Hülsenfrucht?"], "Hülsenfrüchte wie Linsen und Bohnen haben viel Eiweiß."],
      ["Welcher Nährstoff ist in Nudeln, Reis und Brot?", ["Kohlenhydrate","Vitamine","Fett"], [,"Vitamine sind vor allem in Obst und Gemüse.","Fett ist in Butter, Öl und Nüssen."], ["Es ist ein Energielieferant.","Kohl…"], "Nudeln, Reis und Brot liefern Kohlenhydrate."] ]),
    () => { const p=pick([15,18,20]), t=pick([[15,4],[20,3],[30,2]]), n=pick([p, p+4]); return { s:3, q:"Du zählst in "+t[0]+" Sekunden "+(t[1]===2?2*n:n)+" Pulsschläge. Wie viele sind das in einer Minute?", n:(t[1]===2?2*n:n)*t[1], tipp:["Wie oft passen "+t[0]+" Sekunden in eine Minute?","60 : "+t[0]+" = "+t[1]+". Also mal "+t[1]+"."], e:(t[1]===2?2*n:n)+" · "+t[1]+" = "+((t[1]===2?2*n:n)*t[1])+" Schläge in der Minute." }; },
    { s:3, q:"Welches Organ bringt den Sauerstoff ins Blut?", o:["die Lunge","die Niere","der Magen"], f:[,"Die Nieren reinigen das Blut.","Der Magen verdaut das Essen."], tipp:["Woher kommt der Sauerstoff? Aus der Luft.","Womit atmest du?"], e:"In der Lunge kommt der Sauerstoff ins Blut." },
    { s:4, q:"Was löst die Veränderungen in der Pubertät aus?", o:["Hormone","Vitamine","zu wenig Schlaf"], f:[,"Vitamine halten gesund, lösen aber keine Pubertät aus.","Schlaf ist wichtig, aber nicht der Auslöser."], tipp:["Es sind Botenstoffe im Blut.","Hor…"], e:"Hormone sind Botenstoffe und steuern die Pubertät." }
  ],
  zu: [],
  sonst: q => /Nieren|reinigt|Blutkreislauf/.test(q.q) ? 3 : /Sehnen|Muskeln mit|Knochen|Wirbelsäule/.test(q.q) ? 0 : /ins Blut/.test(q.q) ? 1 : /Energie|trinken|Eiweiß/.test(q.q) ? 2 : /Pubertät/.test(q.q) ? 4 : undefined
},

"biologie.lebensraum": {
  schritte: [
    { t: "Der Wald hat Stockwerke",
      html: `<p>Ein Wald ist wie ein Hochhaus. In jedem Stockwerk ist es anders hell, und in jedem wohnen andere Mieter.</p>
<div class="fig" data-g="wald">Der Wald ist in Stockwerke gegliedert.</div>`,
      wid: ["wahl", { l: "Fahr mit dem Lift hinauf", w: [
        ["Boden", "<p>Im Dunkeln arbeiten <b>Regenwürmer, Asseln, Pilze und Bakterien</b>. Sie machen aus Laub neue Erde, den <b>Humus</b>.</p>"],
        ["Moosschicht", "<p><b>Moose und Pilze</b>, nur wenige Zentimeter hoch. Moos saugt Regenwasser auf wie ein Schwamm.</p>"],
        ["Krautschicht", "<p><b>Farne, Gräser, Heidelbeeren</b>. Hier findet das Reh Futter.</p>"],
        ["Strauchschicht", "<p><b>Haselnuss, Holunder, junge Bäume</b>. Vögel bauen hier gern ihre Nester.</p>"],
        ["Baumschicht", "<p><b>Buchen, Eichen, Fichten</b>. Die Kronen fangen das meiste Licht ein. Hier wohnen Eichhörnchen und Specht.</p>"] ] }],
      merk: "Von unten nach oben: <b>Moosschicht – Krautschicht – Strauchschicht – Baumschicht</b>.",
      kurz: "Von unten nach oben: Moos-, Kraut-, Strauch-, Baumschicht. Die Baumkronen fangen das Licht ab, am Boden ist es dunkel und kühl.",
      frage: { q: "Warum wachsen im dichten Fichtenwald unten kaum Blumen?",
        o: ["Es kommt zu wenig Licht auf den Boden.", "Fichten sind giftig für Blumen.", "Dort regnet es nie."],
        f: [, "Es ist kein Gift. Schau nach oben: Was machen die Kronen?", "Es regnet auch dort, nur etwas weniger kommt unten an."],
        e: "Fichten sind das ganze Jahr grün und lassen kaum Licht durch." } },

    { t: "Bäume erkennen",
      html: `<p>Du musst kein Förster sein, um Bäume zu unterscheiden. Es reicht, auf <b>Blätter, Nadeln und Früchte</b> zu schauen.</p>`,
      wid: ["wahl", { l: "Welcher Baum ist das?", w: [
        ["Fichte", "<p><b>Spitze Nadeln</b>, die stechen. Die Zapfen <b>hängen</b>. Der häufigste Baum in Österreich.</p>"],
        ["Tanne", "<p><b>Flache, weiche Nadeln</b>. Die Zapfen <b>stehen</b> aufrecht wie Kerzen.</p>"],
        ["Lärche", "<p>Weiche Nadeln in Büscheln. Sie werden im Herbst <b>goldgelb und fallen ab</b>.</p>"],
        ["Buche", "<p>Glatte, graue Rinde, eiförmige Blätter. Ihre Früchte heißen <b>Bucheckern</b>.</p>"],
        ["Eiche", "<p>Blätter mit <b>runden Buchten</b>. Ihre Früchte sind die <b>Eicheln</b>.</p>"] ] }],
      merk: "„Die <b>Fi</b>chte <b>sti</b>cht, die Tanne nicht.“ Fichtenzapfen hängen, Tannenzapfen stehen. Die <b>Lärche</b> verliert ihre Nadeln.",
      kurz: "Fichte: spitze Nadeln, hängende Zapfen. Tanne: weiche Nadeln, stehende Zapfen. Lärche: wirft im Herbst die Nadeln ab. Eiche: Eicheln.",
      frage: { q: "Du findest unter einem Baum einen ganzen Zapfen und die Nadeln am Ast stechen. Welcher Baum ist es?",
        o: ["eine Fichte", "eine Tanne", "eine Buche"],
        f: [, "„… die Tanne nicht.“ Außerdem zerfallen Tannenzapfen schon am Baum.", "Die Buche ist ein Laubbaum und hat keine Nadeln."],
        e: "Die Fichte sticht, und ihre Zapfen fallen als Ganzes herunter." } },

    { t: "Fressen und gefressen werden",
      html: `<p>Ein Blatt wird von einer Raupe gefressen, die Raupe von einer Meise, die Meise von einem Sperber. Das ist eine <b>Nahrungskette</b>. Der Pfeil heißt: <b>wird gefressen von</b>.</p>`,
      wid: ["ordne", { l: "Bau die Nahrungskette", w: ["Eichenblatt", "Raupe", "Meise", "Sperber"], e: "Am Anfang steht eine Pflanze, am Ende ein Raubtier." }],
      merk: "<b>Erzeuger</b> (Pflanzen) → <b>Verbraucher</b> (Tiere). <b>Zersetzer</b> (Pilze, Bakterien) machen aus allen Resten wieder Humus.",
      kurz: "Am Anfang steht eine Pflanze (Erzeuger), dann kommen Tiere (Verbraucher). Zersetzer machen aus Resten Humus. Fehlt ein Glied, ändert sich alles.",
      frage: { q: "Gras → Heuschrecke → Frosch → Storch. Was passiert, wenn alle Frösche verschwinden?",
        o: ["Es gibt mehr Heuschrecken und die Störche haben weniger Futter.", "Es gibt weniger Heuschrecken.", "Für die Störche ändert sich nichts."],
        f: [, "Wer frisst die Heuschrecken dann noch?", "Was frisst der Storch in dieser Kette?"],
        e: "Niemand frisst die Heuschrecken, und dem Storch fehlt die Nahrung." } },

    { t: "Wie Tiere den Winter überstehen",
      html: `<p>Kein Laub, keine Insekten, dafür Schnee und Kälte. Jedes Tier hat seine eigene Lösung.</p>`,
      wid: ["sortier", { l: "Was macht das Tier im Winter?", k: ["Winterschlaf", "Winterruhe", "Kältestarre", "wach"], w: [
        ["Igel", 0, "Er schläft monatelang. Sein Herz schlägt dann nur noch ein paar Mal in der Minute."],
        ["Eichhörnchen", 1, "Es schläft viel, wacht aber auf und holt sich versteckte Nüsse."],
        ["Frosch", 2, "Er ist wechselwarm und wird ganz starr."],
        ["Reh", 3, "Es bekommt ein dickes Winterfell und sucht weiter Futter."],
        ["Fledermaus", 0, "Sie hängt den ganzen Winter in einer Höhle."] ] }],
      merk: "<b>Winterschlaf:</b> Igel, Fledermaus. <b>Winterruhe:</b> Eichhörnchen, Dachs. <b>Kältestarre:</b> Frosch, Eidechse.",
      kurz: "Winterschlaf (Igel) heißt durchschlafen und Energie sparen. Winterruhe (Eichhörnchen) heißt viel schlafen, aber zwischendurch fressen.",
      frage: { q: "Warum darf man einen Igel im Winterschlaf nicht wecken?",
        o: ["Aufwachen kostet ihn viel Energie, die ihm dann fehlt.", "Er wird dann böse.", "Er vergisst sonst den Weg."],
        f: [, "Es geht um seinen Fettvorrat.", "Den Weg findet er. Aber reicht sein Vorrat bis zum Frühling?"],
        e: "Er lebt von seinem Fett. Jedes Aufwachen verbraucht einen großen Teil davon." } },

    { t: "Was der Wald für uns tut",
      html: `<p>Fast die <b>Hälfte</b> von Österreich ist mit Wald bedeckt. Zum Glück, denn er arbeitet Tag und Nacht für uns.</p>
<ul><li>Er macht <b>Sauerstoff</b> und reinigt die Luft.</li><li>Er speichert <b>Wasser</b> und bindet <b>CO₂</b>.</li><li>In den Bergen hält er <b>Lawinen</b> und Steine auf.</li><li>Er gibt uns <b>Holz</b> und Platz zum Erholen.</li></ul>`,
      wid: ["sortier", { l: "Ist das im Wald in Ordnung?", k: ["ja", "nein"], w: [
        ["ein Rehkitz streicheln", 1, "Es riecht dann nach Mensch und die Mutter nimmt es vielleicht nicht mehr an."],
        ["auf dem Weg bleiben", 0, "So haben die Tiere abseits ihre Ruhe."],
        ["den Müll wieder mitnehmen", 0, "Plastik bleibt sonst viele Jahre liegen."],
        ["im Sommer ein Lagerfeuer machen", 1, "Trockenes Laub brennt blitzschnell. Feuer im Wald ist verboten."] ] }],
      merk: "Der Wald gibt <b>Sauerstoff, Holz, Schutz und Erholung</b>. Auf den Wegen bleiben, Müll mitnehmen, kein Feuer.",
      kurz: "Der Wald reinigt die Luft, speichert Wasser und schützt vor Lawinen. Schutzgebiete: Biosphärenpark Wienerwald, Nationalpark Hohe Tauern.",
      frage: { q: "Warum darf man oberhalb eines Bergdorfs den Wald nicht einfach abholzen?",
        o: ["Er schützt das Dorf vor Lawinen.", "Dort wachsen die besten Pilze.", "Das Holz ist dort zu weich."],
        f: [, "Pilze sind nett, aber es gibt einen lebenswichtigen Grund.", "Mit dem Holz hat es nichts zu tun. Was kommt im Winter vom Berg?"],
        e: "Die Bäume halten den Schnee fest. So ein Wald heißt Schutzwald." } }
  ],
  ueben: [
    { s:0, q:"Zu welcher Schicht gehört ein Farn?", o:["Krautschicht","Moosschicht","Baumschicht"], f:[,"Moose sind nur wenige Zentimeter hoch, ein Farn reicht dir bis zum Knie.","So hoch wird ein Farn bei uns nicht."], tipp:["Wie hoch ist ein Farn?","ungefähr kniehoch"], e:"Farne, Gräser und Heidelbeeren wachsen in der Krautschicht." },
    aus(1, [
      ["Welcher Nadelbaum steht im Winter ohne Nadeln da?", ["die Lärche","die Fichte","die Tanne"], [,"Die Fichte ist immer grün.","Die Tanne ist immer grün, darum nimmt man sie zu Weihnachten."], ["Seine Nadeln werden im Herbst goldgelb.","Er beginnt mit L."], "Die Lärche wirft als einziger heimischer Nadelbaum die Nadeln ab."],
      ["Welcher Baum hat Blätter mit runden Buchten?", ["die Eiche","die Buche","die Lärche"], [,"Buchenblätter sind eiförmig.","Die Lärche hat Nadeln."], ["Seine Früchte sammeln Wildschweine und Eichhörnchen.","Eicheln wachsen auf der …"], "Eichenblätter haben runde Buchten."] ]),
    { s:2, q:"Welche Nahrungskette ist richtig?", o:["Haselnuss → Eichhörnchen → Marder","Marder → Eichhörnchen → Haselnuss","Eichhörnchen → Haselnuss → Marder"], f:[,"Der Pfeil heißt „wird gefressen von“. Frisst die Haselnuss das Eichhörnchen?","Am Anfang muss eine Pflanze stehen."], tipp:["Am Anfang steht eine Pflanze.","Der Pfeil heißt „wird gefressen von“."], e:"Die Haselnuss wird vom Eichhörnchen gefressen, das Eichhörnchen vom Marder." },
    { s:2, q:"Im Herbst fallen Tonnen von Laub auf den Waldboden. Warum versinkt der Wald nicht darin?", o:["Zersetzer machen daraus Humus.","Der Wind bläst alles fort.","Die Rehe fressen das Laub auf."], f:[,"Im Wald ist es meist windstill.","Rehe fressen lieber Knospen und Kräuter."], tipp:["Wer arbeitet im Waldboden?","Regenwürmer, Pilze, Bakterien"], e:"Würmer, Pilze und Bakterien zersetzen das Laub zu Humus." },
    { s:3, q:"Du siehst im Jänner ein Eichhörnchen Nüsse ausgraben. Was macht es?", o:["Winterruhe","Winterschlaf","Kältestarre"], f:[,"Beim Winterschlaf würde es durchschlafen.","In Kältestarre fallen nur wechselwarme Tiere."], tipp:["Es ist aufgewacht, um zu fressen.","Schlafen, aber zwischendurch aufwachen heißt …"], e:"Winterruhe: viel schlafen, zwischendurch fressen." },
    { s:4, q:"Ungefähr wie viel von Österreich ist Wald?", o:["fast die Hälfte","fast alles","ein Zehntel"], f:[,"Wir haben auch Felder, Städte und kahle Berge.","Es ist viel mehr."], tipp:["Denk an eine Fahrt durch Österreich.","Es ist weniger als 1/2, aber nicht viel."], e:"Fast die Hälfte (rund 48 %) der Fläche ist Wald." }
  ],
  zu: [],
  sonst: q => /Stockwerk|Waldboden/.test(q.q) ? 0 : /Fichte|Nadelbaum|Baum trägt/.test(q.q) ? 1 : /Nahrungskette|Raupe|Zersetzer|Füchse/.test(q.q) ? 2 : /Winter/.test(q.q) ? 3 : 4
}

});
