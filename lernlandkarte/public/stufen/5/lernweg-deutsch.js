/* Lernwege Deutsch, 5. Schulstufe (Aufbau siehe lernweg.js) */
(function () {
/* Aufgabe aus einer Liste ziehen: [Frage, [richtig, falsch …], [ , Hinweis …], [Tipps], Lösung] */
const aus = (s, L) => () => { const a = pick(L); return { s:s, q:a[0], o:a[1], f:a[2], tipp:a[3], e:a[4] }; };

window.LERN_WEG = Object.assign(window.LERN_WEG || {}, {

"deutsch.lesen": {
  schritte: [
    { t: "Lesen in drei Runden",
      html: `<p>Du liest eine ganze Seite und weißt am Ende nicht mehr, was da stand? Das passiert allen. Es hilft, nicht einfach loszulesen, sondern in <b>drei Runden</b> zu arbeiten.</p>`,
      wid: ["wahl", { l: "Tippe auf eine Runde", w: [
        ["Vor dem Lesen", "<p>Schau dir <b>Überschrift, Bilder und Absätze</b> an. Frag dich: Worum wird es gehen? Was weiß ich schon darüber?</p><p>So sucht dein Kopf beim Lesen schon mit.</p>"],
        ["Beim Lesen", "<p>Mach nach <b>jedem Absatz</b> eine kurze Pause. Unterstreiche nur <b>wenige</b> Schlüsselwörter und schreib ein Stichwort an den Rand.</p><p>Ein unbekanntes Wort? Lies den Satz fertig, oft erklärt er es.</p>"],
        ["Nach dem Lesen", "<p>Leg den Text weg und erzähl in <b>drei Sätzen</b>, was drinsteht. Wo du stecken bleibst, liest du noch einmal nach.</p>"] ] }],
      merk: "<b>Vorher</b> vermuten, <b>dabei</b> markieren, <b>nachher</b> in eigenen Worten erzählen.",
      kurz: "Lies den Absatz noch einmal, in dem es um die Frage geht, und such die Schlüsselwörter.",
      frage: { q: "Wie viel sollst du in einem Text unterstreichen?",
        o: ["nur wenige wichtige Wörter", "jeden ganzen Satz", "nur Wörter, die du schon kennst"],
        f: [, "Wenn alles unterstrichen ist, sticht nichts mehr heraus.", "Bekannte Wörter helfen dir nicht, das Wichtige wiederzufinden."],
        e: "Wenige Schlüsselwörter reichen. Mit ihnen findest du die Stelle schnell wieder." } },

    { t: "Die Antwort im Text finden",
      html: `<p>Viele Fragen kannst du direkt aus dem Text beantworten. Das <b>Fragewort</b> verrät dir, wonach du suchst:</p>
<ul><li><b>Wer?</b> eine Person oder ein Tier</li><li><b>Wann?</b> eine Zeitangabe</li><li><b>Wo?</b> ein Ort</li><li><b>Warum?</b> ein Grund, oft mit „weil“ oder „denn“</li></ul>`,
      wid: ["markier", { l: "Welche Frage beantwortet die Stelle?", t: "[[Am Montagabend|Das beantwortet die Frage: Wann?]] entdeckte [[eine Nachbarin|Das beantwortet die Frage: Wer?]] [[im Stiegenhaus|Das beantwortet die Frage: Wo?]] einen jungen Igel. Sie rief den Tierschutz an, [[weil er ganz schwach wirkte|Das beantwortet die Frage: Warum?]]." }],
      merk: "Such zuerst das <b>Fragewort</b>, dann die passende <b>Stelle</b> im Text. Die Antwort muss dort wirklich stehen.",
      kurz: "Schau auf das Fragewort (wer, wann, wo, warum) und such genau diese Angabe im Text. Verlass dich nicht auf dein Gedächtnis.",
      frage: { q: "„Weil der Lift kaputt war, trugen die Brüder das Klavier in den vierten Stock.“ Warum trugen sie das Klavier?",
        o: ["Der Lift war kaputt.", "Sie wohnten im vierten Stock.", "Sie waren sehr stark."],
        f: [, "Das sagt, wohin sie es trugen. Gesucht ist der Grund.", "Das steht nicht im Satz. Such das Wort „weil“."],
        e: "Nach „weil“ steht der Grund: Der Lift war kaputt." } },

    { t: "Zwischen den Zeilen lesen",
      html: `<p>„Tom schlug die Tür zu und redete den ganzen Abend kein Wort.“ Im Text steht nicht, wie es Tom geht. Trotzdem weißt du es: Er ist <b>wütend</b>.</p>
<p>Das nennt man zwischen den Zeilen lesen. Du nimmst einen <b>Hinweis aus dem Text</b> und verbindest ihn mit dem, <b>was du schon weißt</b>.</p>`,
      wid: ["sortier", { l: "Wie fühlt sich die Person?", k: ["ängstlich", "froh", "müde"], w: [
        ["„Leas Knie zitterten, als das Licht ausging.“", 0, "Zitternde Knie im Dunkeln sind ein Hinweis auf Angst."],
        ["„Der Opa gähnte und rieb sich die Augen.“", 2, "Gähnen und Augenreiben zeigen Müdigkeit."],
        ["„Mit einem Luftsprung kam Ali aus der Klasse.“", 1, "Wer in die Luft springt, freut sich."],
        ["„Sie hielt den Atem an und schlich weiter.“", 0, "Sie will nicht gehört werden, sie hat Angst."] ] }],
      merk: "<b>Hinweis im Text</b> + <b>was ich weiß</b> = was gemeint ist. Du musst deine Antwort mit einer Textstelle begründen können.",
      kurz: "Die Antwort steht nicht wörtlich da. Such einen Hinweis (was tut oder sagt die Figur?) und überleg, was er bedeutet.",
      frage: { q: "„Die Straßen glänzten und überall klappten die Leute ihre Schirme zu.“ Was ist gerade passiert?",
        o: ["Es hat aufgehört zu regnen.", "Es beginnt zu regnen.", "Die Straße wurde neu gebaut."],
        f: [, "Schau genau: Werden die Schirme auf- oder zugeklappt?", "Es gibt einen zweiten Hinweis im Satz: die Schirme."],
        e: "Die Straßen sind nass und die Schirme werden zugeklappt: Der Regen ist gerade vorbei." } },

    { t: "Textsorten erkennen",
      html: `<p>Schon nach wenigen Sätzen kannst du oft sagen, was für ein Text vor dir liegt. Jede Textsorte hat ihre eigenen Zeichen.</p>`,
      wid: ["wahl", { l: "Woran erkenne ich …", w: [
        ["Märchen", "<p>„Es war einmal …“ Ort und Zeit bleiben <b>unbekannt</b>. Es gibt Zauberei, oft die Zahlen 3 oder 7, und das Gute siegt.</p>"],
        ["Sage", "<p>Sie spielt an einem <b>echten Ort</b> und hat oft einen wahren Kern, zum Beispiel der Basilisk in der Schönlaterngasse in Wien.</p>"],
        ["Fabel", "<p><b>Tiere</b> reden und handeln wie Menschen. Am Ende steht eine <b>Lehre</b>.</p>"],
        ["Gedicht", "<p>Es ist in <b>Verse</b> (Zeilen) und <b>Strophen</b> (Abschnitte) gegliedert. Oft reimt es sich: aabb heißt Paarreim, abab heißt Kreuzreim.</p>"],
        ["Sachtext", "<p>Er will <b>informieren</b>: Zahlen, Fachwörter, keine erfundenen Figuren.</p>"] ] }],
      merk: "<b>Sage:</b> echter Ort. <b>Märchen:</b> irgendwo, mit Zauberei. <b>Fabel:</b> Tiere und eine Lehre. <b>Sachtext:</b> Fakten.",
      kurz: "Frag dich: Gibt es einen echten Ort (Sage), sprechende Tiere mit einer Lehre (Fabel), Zauberei ohne Ortsangabe (Märchen) oder nur Fakten (Sachtext)?",
      frage: { q: "„Der Fuchs sah die Trauben hoch oben hängen. ‚Die sind mir ohnehin zu sauer‘, sagte er.“ Was für ein Text ist das?",
        o: ["Fabel", "Sage", "Sachtext", "Gedicht"],
        f: [, "In einer Sage wird meistens ein echter Ort genannt. Schau, wer hier spricht.", "In einem Sachtext würde der Fuchs nicht reden.", "Es gibt keine Verse und keine Strophen."],
        e: "Ein Tier spricht und denkt wie ein Mensch: Das ist eine Fabel." } },

    { t: "Was will der Text von mir?",
      html: `<p>Wer schreibt, hat eine <b>Absicht</b>. Wenn du sie kennst, kannst du einen Text besser einschätzen. Bei Werbung solltest du zum Beispiel vorsichtiger sein als bei einem Lexikon.</p>`,
      wid: ["sortier", { l: "Was will der Text?", k: ["informieren", "unterhalten", "überreden"], w: [
        ["„Der Großglockner ist 3 798 Meter hoch.“", 0, "Hier steht eine Tatsache."],
        ["„Nur heute! Greif zu, bevor alles weg ist!“", 2, "So klingt Werbung. Du sollst etwas kaufen."],
        ["„Da machte das Sofa einen Satz und lief davon.“", 1, "Das ist erfunden und soll Spaß machen."],
        ["„Die Bücherei hat am Freitag bis 18 Uhr offen.“", 0, "Du erfährst etwas, das du brauchst."] ] }],
      merk: "Texte wollen <b>informieren</b>, <b>unterhalten</b>, <b>überreden</b> oder zu etwas <b>aufrufen</b>. Bei einer Fabel ist die Absicht die <b>Lehre</b>.",
      kurz: "Schau besonders auf den Schluss: Dort steht oft, was du mitnehmen oder tun sollst.",
      frage: { q: "Ein Text erklärt, wie Bienen leben, und endet mit: „Pflanz auch du Blumen für sie!“ Was will er?",
        o: ["informieren und zum Mitmachen aufrufen", "nur unterhalten", "Honig verkaufen"],
        f: [, "Der Text ist nicht erfunden, er erklärt etwas.", "Vom Verkaufen steht nichts da. Lies den letzten Satz noch einmal."],
        e: "Er erklärt etwas (informieren) und bittet am Schluss um Hilfe (aufrufen)." } }
  ],
  ueben: [
    { s:0, q:"Du sollst einen Text über Vulkane lesen. Was machst du zuerst?", o:["Überschrift und Bilder anschauen","jedes Wort im Wörterbuch nachschlagen","gleich die letzte Zeile abschreiben"], f:[,"Das dauert lang und du verlierst den Zusammenhang.","Dann weißt du noch immer nicht, worum es geht."], tipp:["Welche Runde kommt vor dem Lesen?","Man vermutet zuerst, worum es geht."], e:"Überschrift und Bilder verraten, worum es geht." },
    aus(1, [
      ["„Seit 1897 dreht sich im Wiener Prater das Riesenrad.“ Welche Frage beantwortet „im Wiener Prater“?", ["Wo?","Wann?","Warum?"], [,"Wann? wäre „seit 1897“.","Es wird kein Grund genannt."], ["Ist es eine Zeit, ein Ort oder ein Grund?","Der Prater ist ein Ort."], "„Im Wiener Prater“ ist ein Ort: Wo?"],
      ["„Nach dem Training fuhr Mia mit dem Bus heim, denn es war schon finster.“ Warum fuhr sie mit dem Bus?", ["Es war schon finster.","Sie hatte Training.","Sie war zu spät dran."], [,"Das sagt, wann sie fuhr.","Das steht nicht im Satz."], ["Such ein Wort, das einen Grund ankündigt.","Nach „denn“ steht der Grund."], "„denn“ kündigt den Grund an: Es war schon finster."] ]),
    { s:2, q:"„Als der Lehrer die Hefte austeilte, schaute Jonas nur auf seine Schuhe.“ Wie geht es Jonas vermutlich?", o:["Er hat Angst vor seiner Note.","Er freut sich auf sein Heft.","Er hat neue Schuhe."], f:[,"Schaut jemand, der sich freut, zu Boden?","Das kann sein, aber der Satz erzählt vor allem vom Austeilen der Hefte."], tipp:["Was macht man, wenn man lieber nicht gesehen werden will?","Er schaut weg, während die Hefte kommen."], e:"Wer beim Austeilen wegschaut, rechnet mit etwas Unangenehmem." },
    aus(3, [
      ["„Am Untersberg bei Salzburg soll Kaiser Karl in einer Höhle schlafen.“ Welche Textsorte passt?", ["Sage","Fabel","Sachtext"], [,"Es kommen keine Tiere mit einer Lehre vor.","„Soll schlafen“ ist keine Tatsache."], ["Wird ein echter Ort genannt?","Echter Ort und etwas Wunderbares …"], "Der Untersberg ist ein echter Ort, die Geschichte ist überliefert: eine Sage."],
      ["„Hinter den sieben Bergen lebte ein Zauberer.“ Welche Textsorte passt?", ["Märchen","Sage","Bericht"], [,"In einer Sage würde ein Ort stehen, den es wirklich gibt.","Ein Bericht erzählt, was wirklich passiert ist."], ["Weiß man, wo diese Berge sind?","Unbekannter Ort, Zauberei und die Zahl 7 …"], "Kein echter Ort, Zauberei und die Zahl 7: ein Märchen."] ]),
    { s:3, q:"Die Zeilen eines Gedichts enden auf: Haus, Baum, Maus, Traum. Welcher Reim ist das?", o:["Kreuzreim (abab)","Paarreim (aabb)","gar kein Reim"], f:[,"Beim Paarreim reimen sich zwei Zeilen direkt hintereinander.","Sprich laut: Haus – Maus."], tipp:["Gib gleichen Klängen den gleichen Buchstaben: Haus = a, Baum = b, …","Maus klingt wie Haus, also wieder a."], e:"Haus (a), Baum (b), Maus (a), Traum (b): abab, also Kreuzreim." },
    { s:1, q:"In einer Tabelle steht: Montag 12 °C, Dienstag 15 °C, Mittwoch 9 °C. Um wie viel Grad war es am Dienstag wärmer als am Mittwoch?", n:6, u:"°C", tipp:["Such zuerst die zwei Werte in der Tabelle.","Dienstag 15, Mittwoch 9. Wie groß ist der Unterschied?"], e:"15 − 9 = 6 °C." },
    aus(4, [
      ["„Hochmut kommt vor dem Fall.“ In welchem Text steht so ein Satz oft am Schluss?", ["in einer Fabel","in einer Wegbeschreibung","in einem Rezept"], [,"Eine Wegbeschreibung sagt dir, wie du gehen musst.","Ein Rezept sagt dir, was du tun musst."], ["Der Satz ist eine Lehre.","Welche Textsorte endet mit einer Lehre?"], "Fabeln enden mit einer Lehre."],
      ["„Die beste Schokolade der Welt. Probier sie jetzt!“ Was will der Text?", ["zum Kaufen überreden","genau informieren","eine Lehre erteilen"], [,"Ist „die beste der Welt“ eine Tatsache, die man prüfen kann?","Es gibt keine Geschichte mit einer Lehre."], ["Wer schreibt so etwas?","Es ist Werbung."], "Werbung will dich zum Kaufen überreden."] ])
  ],
  sonst: q => /Textsorte|erkennt man eine Fabel/.test(q.q) ? 3 : /Absicht|Lehre/.test(q.q) ? 4 : /Warum lacht/.test(q.q) ? 2 : 1
},

"deutsch.schreiben": {
  schritte: [
    { t: "Erzählen: eine Kurve voller Spannung",
      html: `<p>Eine gute Geschichte ist wie eine Achterbahn: Zuerst geht es langsam hinauf, oben hältst du den Atem an, dann rollt sie aus.</p>`,
      wid: ["wahl", { l: "Tippe auf einen Teil", w: [
        ["Einleitung", "<p><b>Wer? Wo? Wann?</b> Kurz halten, zwei bis drei Sätze.</p><p><i>Am letzten Ferientag zelteten mein Bruder und ich im Garten.</i></p>"],
        ["Hauptteil", "<p>Schritt für Schritt wird es <b>spannender</b>. Verrate noch nicht alles.</p><p><i>Plötzlich raschelte etwas neben dem Zelt. Dann knackte ein Ast.</i></p>"],
        ["Höhepunkt", "<p>Die <b>spannendste Stelle</b>. Hier nimmst du dir Zeit: Was siehst, hörst, denkst du?</p><p><i>Der Reißverschluss bewegte sich. „Wer ist da?“, flüsterte ich.</i></p>"],
        ["Schluss", "<p>Die Spannung löst sich auf, in wenigen Sätzen.</p><p><i>Eine nasse Nase schob sich herein. Es war nur der Nachbarshund.</i></p>"] ] }],
      merk: "<b>Einleitung – Hauptteil – Höhepunkt – Schluss.</b> Erzählt wird im <b>Präteritum</b> (Mitvergangenheit): ich ging, ich sah.",
      kurz: "Eine Erzählung steht meist im Präteritum. Der Höhepunkt ist die spannendste Stelle, wörtliche Rede macht sie lebendig.",
      frage: { q: "Welcher Satz passt am besten an den Höhepunkt?",
        o: ["Mit klopfendem Herzen drückte ich die Klinke hinunter.", "Am Samstag fuhren wir zu meiner Tante.", "Am Abend gab es Suppe und wir gingen schlafen."],
        f: [, "Hier erfährt man, wann und wohin. Das gehört in die Einleitung.", "Da ist alles wieder ruhig. Das passt zum Schluss."],
        e: "Klopfendes Herz, eine Tür: Hier hält man beim Lesen den Atem an." } },

    { t: "Beschreiben: so genau, dass man es zeichnen könnte",
      html: `<p>Du hast deine Jacke verloren und beschreibst sie im Fundbüro. „Blau und schön“ hilft niemandem. „Dunkelblau, mit gelbem Reißverschluss und einem Loch in der linken Tasche“ schon.</p>
<p>Eine Beschreibung ist <b>sachlich</b> und steht im <b>Präsens</b> (Gegenwart). Geh der Reihe nach vor: vom <b>Ganzen zu den Einzelheiten</b>.</p>`,
      wid: ["sortier", { l: "Passt das in eine Personenbeschreibung?", k: ["ja", "nein"], w: [
        ["Er trägt eine runde Brille.", 0, "Man kann es sehen und es ist genau."],
        ["Er hat gestern Pizza gegessen.", 1, "Das ist eine Handlung und sagt nichts über sein Aussehen."],
        ["Sein Haar ist kurz und rotblond.", 0, "Genau und sachlich, im Präsens."],
        ["Er schaut urcool aus.", 1, "Das ist eine Meinung. Jeder stellt sich etwas anderes vor."] ] }],
      merk: "Beschreiben: <b>genau, sachlich, im Präsens</b>, vom Ganzen zu den Einzelheiten. Bei einem Vorgang zählt die <b>richtige Reihenfolge</b>.",
      kurz: "Beschreibungen stehen im Präsens. Schreib nur, was man sehen oder nachprüfen kann, ohne Meinung und ohne Handlung.",
      frage: { q: "Welcher Satz passt in die Beschreibung eines Fahrrads?",
        o: ["Der Rahmen ist grün und hat hinten einen Kratzer.", "Das Rad war mein schönstes Geschenk.", "Mit dem Rad fuhr ich letzte Woche zum See."],
        f: [, "Das ist ein Gefühl. Wer das Rad sucht, kann damit nichts anfangen.", "Das ist eine Erzählung, noch dazu in der Vergangenheit."],
        e: "Farbe und Kratzer kann man sehen, und der Satz steht im Präsens." } },

    { t: "Berichten: nur die Tatsachen",
      html: `<p>In der Pause ist jemand gestürzt. Die Direktorin braucht einen <b>Bericht</b>. Sie will keine Spannung, sondern wissen, was wirklich passiert ist.</p>
<p>Ein Bericht beantwortet die <b>W-Fragen</b>. Tippe auf die Stellen.</p>`,
      wid: ["markier", { l: "Ein kurzer Unfallbericht", t: "[[Am 12. März um 10:15 Uhr|Wann?]] stürzte [[ein Schüler der 1b|Wer?]] [[auf der Stiege im Erdgeschoß|Wo?]]. [[Er rutschte auf dem nassen Boden aus|Was ist passiert, und wie?]], [[weil kurz davor aufgewischt worden war|Warum?]]. [[Er verstauchte sich das Handgelenk|Welche Folgen?]]." }],
      merk: "<b>Wer? Was? Wann? Wo? Wie? Warum? Welche Folgen?</b> Kurz, sachlich, in der richtigen Reihenfolge, im <b>Präteritum</b>.",
      kurz: "In einen Bericht gehören nur Tatsachen zu den W-Fragen. Gefühle, Spannung und wörtliche Rede lässt du weg.",
      frage: { q: "Welcher Satz gehört nicht in einen Unfallbericht?",
        o: ["Mir blieb vor Schreck fast das Herz stehen!", "Der Radfahrer trug einen Helm.", "Der Unfall geschah um 16 Uhr."],
        f: [, "Das ist eine Tatsache und kann wichtig sein.", "Das beantwortet die Frage: Wann?"],
        e: "Das ist ein Gefühl. Es passt in eine Erzählung, aber nicht in einen Bericht." } },

    { t: "Briefe und E-Mails",
      html: `<p>An deine Oma schreibst du anders als an eine Direktorin. Es kommt darauf an, <b>wer</b> deine Nachricht bekommt.</p>`,
      wid: ["wahl", { l: "An wen schreibst du?", w: [
        ["An die Oma", "<p><b>Anrede:</b> Liebe Oma,<br><b>Im Text:</b> du<br><b>Gruß:</b> Viele liebe Grüße<br>dein Emil</p>"],
        ["An die Direktorin", "<p><b>Betreff:</b> Bitte um Freistellung am 5. Mai<br><b>Anrede:</b> Sehr geehrte Frau Direktorin Huber,<br><b>Im Text:</b> <b>Sie</b> und <b>Ihnen</b>, immer groß<br><b>Gruß:</b> Mit freundlichen Grüßen<br>Emil Berger</p>"] ] }],
      merk: "Formell: <b>Sehr geehrte …,</b> – <b>Sie</b> (groß) – <b>Mit freundlichen Grüßen</b>. Nach der Anrede mit Beistrich geht es <b>klein</b> weiter.",
      kurz: "An fremde Erwachsene schreibst du formell: „Sehr geehrte Frau …“, „Sie“ und „Mit freundlichen Grüßen“.",
      frage: { q: "Du schreibst an den Bürgermeister. Welcher Schluss passt?",
        o: ["Mit freundlichen Grüßen", "Bussi, bis bald!", "Tschüss und baba"],
        f: [, "So verabschiedest du dich von der Familie.", "Das ist sehr freundschaftlich. Kennst du den Bürgermeister so gut?"],
        e: "In einem formellen Brief schließt man mit „Mit freundlichen Grüßen“." } },

    { t: "Überarbeiten: Aus gut wird besser",
      html: `<p>Auch Schriftstellerinnen schreiben ihre Texte mehrmals um. Lies deinen Text <b>laut</b> vor. Wo du stolperst, stimmt etwas nicht.</p>
<p>Diese drei Fragen helfen fast immer:</p>
<ul><li>Beginnen viele Sätze gleich, zum Beispiel mit „Dann“?</li><li>Steht oft „sagen“, „gehen“ oder „machen“ da?</li><li>Bleibe ich in einer Zeitform?</li></ul>`,
      wid: ["wahl", { l: "Welches Wort passt genauer?", w: [
        ["sagen", "<p>flüstern, rufen, murmeln, antworten, schreien, jammern, erklären</p>"],
        ["gehen", "<p>schleichen, eilen, schlendern, stapfen, hinken, spazieren, trippeln</p>"],
        ["dann", "<p>plötzlich, kurz darauf, im nächsten Moment, inzwischen, schließlich, zuletzt</p>"],
        ["machen", "<p>basteln, bauen, kochen, erledigen, zubereiten, gestalten</p>"] ] }],
      merk: "Laut lesen. Prüfen: <b>Satzanfänge, treffende Verben, Zeitform, Rechtschreibung</b>.",
      kurz: "Lies den Text laut und verbessere Satzanfänge, Verben, Zeitform und Rechtschreibung nacheinander.",
      frage: { q: "„Dann ging ich leise zur Tür.“ Welche Überarbeitung ist am treffendsten?",
        o: ["Vorsichtig schlich ich zur Tür.", "Dann ging ich dann zur Tür.", "Ich gehe leise zur Tür."],
        f: [, "Jetzt steht „dann“ sogar zweimal da.", "Die Zeitform hat gewechselt: Der Text steht im Präteritum."],
        e: "Neuer Satzanfang und ein genaues Verb: schleichen heißt leise gehen." } }
  ],
  ueben: [
    aus(0, [
      ["„Letzten Sommer besuchte ich meinen Cousin in Tirol.“ In welchen Teil der Erzählung gehört das?", ["Einleitung","Höhepunkt","Schluss"], [,"Ist das schon die spannendste Stelle?","Hier fängt es gerade erst an."], ["Welche W-Fragen beantwortet der Satz?","Wer, wo und wann erfährt man am Anfang."], "Wer? Wo? Wann? Das gehört in die Einleitung."],
      ["„Erleichtert lachten wir und liefen nach Hause.“ In welchen Teil der Erzählung gehört das?", ["Schluss","Höhepunkt","Einleitung"], [,"Die Spannung ist hier schon vorbei.","„Erleichtert“ heißt: Davor ist etwas passiert."], ["Ist es noch spannend?","Erleichtert ist man, wenn alles vorbei ist."], "Die Spannung ist gelöst: Schluss."] ]),
    { s:0, q:"Welcher Satz steht in der richtigen Zeitform für eine Erzählung?", o:["Der Hund bellte laut.","Der Hund bellt laut.","Der Hund wird laut bellen."], f:[,"Das ist Präsens (Gegenwart).","Das ist Futur (Zukunft)."], tipp:["Erzählt wird im Präteritum (Mitvergangenheit).","er bellt – er bellte – er wird bellen"], e:"„bellte“ ist Präteritum." },
    { s:1, q:"Du beschreibst, wie man Palatschinken macht. Welcher Schritt kommt zuerst?", o:["Mehl, Milch und Eier verrühren","den Teig in die Pfanne gießen","mit Marmelade füllen"], f:[,"Welchen Teig? Der muss erst da sein.","Dafür müssen die Palatschinken schon fertig sein."], tipp:["Bei einem Vorgang zählt die richtige Reihenfolge.","Was brauchst du, bevor du die Pfanne nimmst?"], e:"Zuerst der Teig, dann backen, dann füllen." },
    aus(2, [
      ["„Der Dieb flüchtete Richtung Bahnhof.“ – „Es war so unheimlich!“ – „Die Polizei kam um 9 Uhr.“ Welcher Satz gehört nicht in den Bericht?", ["Es war so unheimlich!","Der Dieb flüchtete Richtung Bahnhof.","Die Polizei kam um 9 Uhr."], [,"Das ist eine Tatsache: Wohin?","Das ist eine Tatsache: Wann?"], ["Welcher Satz beantwortet keine W-Frage?","Einer beschreibt nur ein Gefühl."], "Gefühle gehören nicht in einen Bericht."],
      ["„Am Freitag brannte in Linz eine Gartenhütte. Niemand wurde verletzt.“ Welche W-Frage bleibt offen?", ["Warum?","Wo?","Wann?"], [,"Wo? steht da: in Linz.","Wann? steht da: am Freitag."], ["Hake ab, was schon im Text steht.","Wann: Freitag. Wo: Linz. Folgen: niemand verletzt."], "Die Ursache des Brandes fehlt: Warum?"] ]),
    { s:3, q:"Welcher Satz passt in eine E-Mail an deine Lehrerin?", o:["Könnten Sie mir bitte die Hausübung schicken?","Schick mir die Hausübung!","Könnten sie mir bitte die Hausübung schicken?"], f:[,"Das klingt wie ein Befehl, und das „Sie“ fehlt.","Schau genau auf das Wort „sie“. Wie schreibt man die höfliche Anrede?"], tipp:["Du brauchst die höfliche Anrede.","Die höfliche Anrede „Sie“ wird immer groß geschrieben."], e:"Höflich und mit großem „Sie“." },
    { s:4, q:"„Sie sagte ganz leise: ‚Komm her.‘“ Welches Verb ersetzt „sagte ganz leise“?", o:["flüsterte","brüllte","fragte"], f:[,"Brüllen ist das Gegenteil von leise.","„Komm her.“ ist keine Frage."], tipp:["Such ein Verb, in dem „leise“ schon drinsteckt.","fl…"], e:"Flüstern heißt ganz leise sprechen." },
    { s:4, q:"„Wir liefen zum See. Dort springt Papa ins Wasser.“ Was stimmt hier nicht?", o:["Die Zeitform wechselt.","Ein Beistrich fehlt.","Papa schreibt man klein."], f:[,"Es gibt weder eine Aufzählung noch einen Nebensatz.","Papa ist ein Nomen und wird großgeschrieben."], tipp:["Vergleiche die beiden Verben: liefen, springt.","Eines ist Präteritum, eines Präsens."], e:"„liefen“ ist Präteritum, „springt“ ist Präsens. Richtig: sprang." }
  ],
  zu: [],
  sonst: q => /Erzählung\?|Höhepunkt|wörtliche Rede/.test(q.q) ? 0 : /eschreibung/.test(q.q) ? 1 : /Bericht\?|Inhaltsangabe/.test(q.q) ? 2 : /Brief/.test(q.q) ? 3 : undefined
},

"deutsch.rechtschreibung": {
  schritte: [
    { t: "s, ss oder ß? Hör auf den Selbstlaut",
      html: `<p>Sprich laut: <b>Fluss</b> – <b>Fuß</b>. Beim ersten Wort ist das u ganz kurz, beim zweiten kannst du es in die Länge ziehen: Fuuuß. Genau darauf kommt es an.</p>
<ul><li><b>Kurzer</b> Selbstlaut: <b>ss</b> (Fluss, essen)</li><li><b>Langer</b> Selbstlaut oder au, äu, ei, eu: <b>ß</b> (Fuß, draußen, heiß)</li></ul>
<p>Und das einfache <b>s</b>? Verlängere das Wort. Summt es dann weich wie eine Biene, schreibst du s: Gras – Grä<b>s</b>er.</p>`,
      wid: ["sortier", { l: "Sprich das Wort laut. Was gehört in die Lücke?", k: ["ss", "ß", "s"], w: [
        ["Schlü__el", 0, "Das ü ist kurz: Schlüssel."],
        ["Stra__e", 1, "Das a ist lang: Straße."],
        ["flei__ig", 1, "Nach ei steht ß: fleißig."],
        ["Mau__", 2, "Verlängern: Mäuse, das s summt weich."],
        ["ein bi__chen", 0, "Das i ist kurz: bisschen."],
        ["Gru__", 1, "Das u ist lang, und bei „Grüße“ summt nichts: Gruß."] ] }],
      merk: "Kurz: <b>ss</b>. Lang oder au, äu, ei, eu: <b>ß</b>. Summt es beim Verlängern: <b>s</b>.",
      kurz: "Sprich das Wort laut: Nach kurzem Selbstlaut steht ss, nach langem oder au/ei/eu steht ß. Summt es beim Verlängern weich (Gras – Gräser), steht s.",
      frage: { q: "Welches Wort ist richtig geschrieben?",
        o: ["schließen", "Strasse", "Flußß", "Schloß"],
        f: [, "Das a ist lang. Was steht nach einem langen Selbstlaut?", "Das u ist kurz. Und ß gibt es nie doppelt.", "Das o ist kurz. Was steht nach einem kurzen Selbstlaut?"],
        e: "Das ie ist lang, also ß: schließen." } },

    { t: "das oder dass? Mach die Ersatzprobe",
      html: `<p>Einer der häufigsten Fehler überhaupt lässt sich mit einem einfachen Trick vermeiden. Setz statt „das“ ein anderes Wort ein:</p>
<ul><li>Passt <b>dieses</b>, <b>jenes</b> oder <b>welches</b>? Dann schreibst du <b>das</b>.</li><li>Passt nichts davon? Dann schreibst du <b>dass</b>.</li></ul>`,
      wid: ["sortier", { l: "Mach die Ersatzprobe", k: ["das", "dass"], w: [
        ["Ich hoffe, ___ du kommst.", 1, "„Ich hoffe, dieses du kommst“ geht nicht."],
        ["Das Buch, ___ hier liegt, gehört mir.", 0, "„Das Buch, welches hier liegt“ passt."],
        ["___ weiß ich nicht.", 0, "„Dieses weiß ich nicht“ passt."],
        ["Schön, ___ es dir besser geht!", 1, "„Schön, dieses es dir“ geht nicht."] ] }],
      merk: "<b>dieses, jenes, welches</b> passt: <b>das</b>. Passt nicht: <b>dass</b>.",
      kurz: "Setz „dieses“ oder „welches“ ein. Klingt der Satz richtig, schreibst du „das“, sonst „dass“.",
      frage: { q: "„Ich glaube, ___ das Spiel schon begonnen hat.“ Was gehört in die Lücke?",
        o: ["dass", "das"],
        f: [, "Mach die Probe: „Ich glaube, dieses das Spiel …“ Klingt das richtig?"],
        e: "„Dieses“ passt nicht, also „dass“." } },

    { t: "Wenn Verben und Adjektive groß werden",
      html: `<p>„schwimmen“ schreibt man klein, denn es ist ein Verb. Aber: „Beim <b>S</b>chwimmen bin ich schnell.“ Hier ist es zu einem Nomen geworden, zu einer Sache. Das nennt man <b>Nominalisierung</b>.</p>
<p>Davor steht meistens ein <b>Signalwort</b>:</p>
<ul><li>vor Verben: <b>das, beim, zum, vom, ein</b> (das Lachen, zum Essen)</li><li>vor Adjektiven: <b>etwas, nichts, viel, alles, wenig</b> (etwas Neues, alles Gute)</li></ul>`,
      wid: ["sortier", { l: "Groß oder klein?", k: ["groß", "klein"], w: [
        ["Zum (l)esen brauche ich Licht.", 0, "Signalwort „zum“: zum Lesen."],
        ["Wir (l)esen jeden Tag.", 1, "Wir tun etwas, es ist ein Verb."],
        ["Ich habe etwas (s)chönes gefunden.", 0, "Signalwort „etwas“: etwas Schönes."],
        ["Das ist ein (s)chönes Bild.", 1, "Das Adjektiv gehört zum Nomen „Bild“."],
        ["Das laute (l)achen störte uns.", 0, "Das Signalwort „Das“ steht weiter vorn: das laute Lachen."] ] }],
      merk: "Nach <b>das, beim, zum, vom</b> wird das Verb groß. Nach <b>etwas, nichts, viel, alles</b> wird das Adjektiv groß.",
      kurz: "Such ein Signalwort davor (das, beim, zum, etwas, nichts, alles). Gibt es eines und gehört das Wort zu keinem anderen Nomen, schreibst du groß.",
      frage: { q: "Welcher Satz ist richtig?",
        o: ["Vom Laufen bin ich müde.", "Vom laufen bin ich müde.", "Wir Laufen zum Bus."],
        f: [, "Vor dem Verb steht ein Signalwort: vom.", "Hier tut jemand etwas: Wir laufen. Das ist ein ganz normales Verb."],
        e: "Nach „vom“ wird das Verb zum Nomen: vom Laufen." } },

    { t: "Der Beistrich (das Komma)",
      html: `<p>„Komm wir essen Opa.“ Oje, der arme Opa! Mit einem Beistrich ist er gerettet: „Komm, wir essen, Opa.“</p>`,
      wid: ["wahl", { l: "Wann setzt man einen Beistrich?", w: [
        ["Aufzählung", "<p>Zwischen den Teilen einer Aufzählung, aber <b>nicht vor „und“ oder „oder“</b>.</p><p><i>Ich brauche Stifte<b>,</b> Papier und Kleber.</i></p>"],
        ["Nebensatz", "<p>Vor Bindewörtern wie <b>weil, dass, wenn, obwohl, als, damit</b>.</p><p><i>Ich bleibe daheim<b>,</b> weil ich krank bin.</i></p><p>Steht der Nebensatz vorn, kommt der Beistrich an seinem Ende: <i>Weil ich krank bin<b>,</b> bleibe ich daheim.</i></p>"],
        ["Einschub", "<p>Ein Relativsatz in der Mitte bekommt <b>zwei</b> Beistriche, einen vorn und einen hinten.</p><p><i>Der Bub<b>,</b> der dort steht<b>,</b> ist mein Cousin.</i></p>"],
        ["Anrede", "<p>Wer angesprochen wird, wird abgetrennt.</p><p><i>Lena<b>,</b> kommst du?</i></p>"] ] }],
      merk: "Beistrich bei <b>Aufzählung</b> (nicht vor „und“), vor <b>weil, dass, wenn, obwohl …</b>, rund um <b>Relativsätze</b> und bei der <b>Anrede</b>.",
      kurz: "Such das Bindewort (weil, dass, wenn, obwohl): Davor steht ein Beistrich. In Aufzählungen steht er zwischen den Teilen, aber nicht vor „und“.",
      frage: { q: "Wo ist der Beistrich richtig gesetzt?",
        o: ["Wenn es regnet, bleiben wir da.", "Wenn, es regnet bleiben wir da.", "Wenn es regnet bleiben, wir da."],
        f: [, "Der Nebensatz ist erst nach „regnet“ zu Ende.", "Such die zwei Verben, die aufeinandertreffen: regnet – bleiben. Dazwischen ist die Grenze."],
        e: "Der Nebensatz „Wenn es regnet“ ist zu Ende, dann kommt der Beistrich." } },

    { t: "Nachschlagen und merken",
      html: `<p>Manche Wörter kann man nicht mit einer Regel erklären. Die musst du dir merken oder im <b>Wörterbuch</b> nachschlagen.</p>
<ul><li>Such immer die <b>Grundform</b>: „lief“ steht bei <b>laufen</b>, „Häuser“ bei <b>Haus</b>.</li><li>Gleicher Anfangsbuchstabe? Dann vergleichst du den <b>zweiten</b>, dann den dritten.</li><li>ä, ö, ü sind eingereiht wie a, o, u.</li></ul>
<p>Eine <b>Fehlerkartei</b> hilft: Schreib jedes Wort, das du falsch geschrieben hast, richtig auf ein Kärtchen.</p>`,
      vor: { q: "Sind „nämlich“ und „ziemlich“ richtig geschrieben?",
        z: ["<b>nämlich</b> kommt von „Name“, darum mit ä und ohne h.", "<b>ziemlich</b> hat ein ie, wie „Ziel“.", "Eselsbrücke: Wer „nämlich“ mit h schreibt, ist dämlich."] },
      merk: "Merkwörter: <b>nämlich, ziemlich, Maschine, Rhythmus, Spaziergang</b>. Im Wörterbuch immer die <b>Grundform</b> suchen.",
      kurz: "Das ist ein Merkwort. Überleg, von welchem Wort es kommt (nämlich – Name), oder schau im Wörterbuch nach.",
      frage: { q: "Unter welchem Wort findest du „gegessen“ im Wörterbuch?",
        o: ["essen", "gegessen", "gessen", "aß"],
        f: [, "Im Wörterbuch steht die Grundform (Nennform).", "Dieses Wort gibt es nicht. Wie heißt die Nennform?", "Das ist auch schon eine abgewandelte Form."],
        e: "Die Grundform von „gegessen“ ist „essen“." } }
  ],
  ueben: [
    aus(0, [
      ["Was gehört in die Lücke? „Ich wei_ es nicht.“", ["ß","ss","s"], [,"ss steht nur nach einem kurzen Selbstlaut. Hier steht ei.","Sag „wissen, weißt“: Summt da etwas weich?"], ["Welcher Laut steht davor?","Nach ei steht ß."], "Nach ei steht ß: ich weiß."],
      ["Was gehört in die Lücke? „Der Ka_ten ist schwer.“", ["s","ss","ß"], [,"Nach dem s-Laut kommt gleich ein t. Da wird nicht verdoppelt.","Das a ist kurz, also sicher kein ß."], ["Nach dem s kommt ein t.","Vor t steht im Wortstamm meistens ein einfaches s."], "Vor t steht hier ein einfaches s: Kasten."],
      ["Was gehört in die Lücke? „Sie i_t einen Apfel.“ (essen)", ["ss","ß","s"], [,"Ist das i lang oder kurz?","Es kommt von „essen“. Wie schreibt man das?"], ["Von welchem Verb kommt es?","essen mit ss, das i ist kurz."], "Kurzes i, verwandt mit essen: Sie isst."] ]),
    aus(1, [
      ["„Das Kleid, ___ ich gekauft habe, ist rot.“", ["das","dass"], [,"Probier „welches“."], ["Mach die Ersatzprobe.","„Das Kleid, welches ich gekauft habe“ …"], "„Welches“ passt, also „das“."],
      ["„Er sagt, ___ er keinen Hunger hat.“", ["dass","das"], [,"Probier „dieses“: „Er sagt, dieses er keinen Hunger hat.“ Geht das?"], ["Mach die Ersatzprobe.","Weder „dieses“ noch „welches“ passt."], "Nichts passt, also „dass“."] ]),
    aus(2, [
      ["Wie schreibt man richtig?", ["Ich wünsche dir viel Gutes.","Ich wünsche dir viel gutes.","ich wünsche dir viel Gutes."], [,"„viel“ ist ein Signalwort.","Wie beginnt ein Satz?"], ["Such das Signalwort.","Nach „viel“ wird das Adjektiv großgeschrieben."], "Signalwort „viel“: viel Gutes."],
      ["Wie schreibt man richtig?", ["Beim Kochen hört Papa Radio.","Beim kochen hört Papa Radio.","Papa Kocht und hört Radio."], [,"„Beim“ ist ein Signalwort.","Hier tut Papa etwas, das ist ein normales Verb."], ["Such das Signalwort.","Nach „beim“ wird das Verb zum Nomen."], "Signalwort „beim“: beim Kochen."] ]),
    { s:3, q:"Wie viele Beistriche fehlen? „Ich packe Hose Socken Schuhe und ein Buch ein weil wir verreisen.“", n:3, tipp:["Zuerst die Aufzählung: Wo steht kein „und“ dazwischen?","Dazu kommt noch einer vor „weil“."], e:"Hose, Socken, Schuhe und ein Buch ein, weil …: 2 in der Aufzählung und 1 vor „weil“." },
    { s:3, q:"Welcher Satz ist richtig?", o:["Das Mädchen, das singt, heißt Eva.","Das Mädchen, das singt heißt Eva.","Das Mädchen das singt, heißt Eva."], f:[,"Der Einschub hat einen Anfang und ein Ende.","Der Einschub beginnt schon vor „das singt“."], tipp:["Welchen Teil kannst du weglassen?","„das singt“ steht in der Mitte und braucht zwei Beistriche."], e:"Der Relativsatz „das singt“ steht zwischen zwei Beistrichen." },
    { s:4, q:"Welches Wort steht im Wörterbuch zuerst?", o:["Schaf","Schal","Schiff"], f:[,"Vergleiche den fünften Buchstaben: f oder l?","Vergleiche den vierten Buchstaben: a oder i?"], tipp:["Alle beginnen mit Sch. Vergleiche die Buchstaben danach.","Bei Schaf und Schal entscheidet der letzte Buchstabe."], e:"Scha-f kommt vor Scha-l, und beide kommen vor Schi-ff." },
    { s:4, q:"Welches Wort ist richtig geschrieben?", o:["Spaziergang","Spatziergang","Spazirgang"], f:[,"Sprich das Wort in Silben: Spa-zier-gang. Ist das a kurz oder lang?","In -ieren und -ier- steckt fast immer ein ie."], tipp:["Es kommt von „spazieren“.","spazieren mit z und ie"], e:"Von spazieren: der Spaziergang." }
  ],
  zu: [],
  sonst: q => /ss oder ß/.test(q.q) ? 0 : /das oder dass/.test(q.q) ? 1 : /Groß oder klein/.test(q.q) ? 2 : /[Kk]omma/.test(q.q) ? 3 : 4
},

"deutsch.grammatik": {
  schritte: [
    { t: "Wortarten: Was macht das Wort?",
      html: `<p>Jedes Wort hat eine Aufgabe. Manche benennen Dinge, manche verbinden Sätze. Tippe auf die Wörter und schau, wer sie sind.</p>`,
      wid: ["markier", { l: "Ein Satz, viele Wortarten", t: "[[Gestern|Adverb (Umstandswort). Es sagt wann, wo oder wie und verändert sich nie.]] [[suchte|Verb (Zeitwort). Es sagt, was jemand tut: suchen, ich suche, ich suchte.]] [[meine|Pronomen (Fürwort). Es zeigt hier, wem die Schwester gehört.]] [[kleine|Adjektiv (Eigenschaftswort). Es sagt, wie etwas ist, und man kann es steigern: klein, kleiner.]] [[Schwester|Nomen (Namenwort). Es wird großgeschrieben und hat einen Artikel: die Schwester.]] [[unter|Präposition (Vorwort). Es steht vor einem Nomen und sagt oft, wo etwas ist.]] [[dem|Artikel (Begleiter). Er steht bei einem Nomen: dem Bett.]] Bett [[zwei|Numerale (Zahlwort). Es sagt, wie viele.]] Socken, [[weil|Konjunktion (Bindewort). Es verbindet zwei Sätze.]] sie fror." }],
      merk: "<b>Veränderbar:</b> Nomen, Artikel, Pronomen, Adjektiv, Verb. <b>Nie verändert:</b> Adverb (dort), Präposition (unter), Konjunktion (weil).",
      kurz: "Mach Proben: Passt „der, die, das“ davor? Nomen. Kann man es steigern? Adjektiv. Gibt es „ich …, du …“? Verb. Verbindet es Sätze? Konjunktion.",
      frage: { q: "Welche Wortart ist „obwohl“ in „Er lacht, obwohl er müde ist“?",
        o: ["Konjunktion (Bindewort)", "Präposition (Vorwort)", "Adverb (Umstandswort)", "Verb (Zeitwort)"],
        f: [, "Eine Präposition steht vor einem Nomen: unter dem Tisch.", "Ein Adverb sagt wann, wo oder wie. Was macht „obwohl“ mit den beiden Sätzen?", "Kannst du „ich obwohle“ sagen?"],
        e: "„Obwohl“ verbindet zwei Sätze, es ist eine Konjunktion." } },

    { t: "Die Zeitformen",
      html: `<p>Am Verb erkennst du, <b>wann</b> etwas passiert. Sechs Zeitformen gibt es. Wähle eine aus und schau, wie sie gebaut wird.</p>`,
      wid: ["wahl", { l: "Von früher bis später", w: [
        ["Plusquamperfekt", "<p>Vorvergangenheit: Es war schon vorbei, als etwas anderes passierte.</p><p><b>hatte</b> oder <b>war</b> + Partizip</p><p><i>Ich <b>hatte</b> schon <b>gegessen</b>, als du kamst. Ich <b>war gelaufen</b>.</i></p>"],
        ["Präteritum", "<p>Mitvergangenheit: Damit erzählt und schreibt man.</p><p><b>ein einziges</b> Wort</p><p><i>Ich <b>aß</b>. Ich <b>lief</b>.</i></p>"],
        ["Perfekt", "<p>Vergangenheit: So redet man in Österreich meistens über früher.</p><p><b>habe</b> oder <b>bin</b> + Partizip</p><p><i>Ich <b>habe gegessen</b>. Ich <b>bin gelaufen</b>.</i></p>"],
        ["Präsens", "<p>Gegenwart: jetzt oder immer.</p><p><i>Ich <b>esse</b>. Ich <b>laufe</b>.</i></p>"],
        ["Futur I", "<p>Zukunft: Es kommt erst.</p><p><b>werde</b> + Nennform</p><p><i>Ich <b>werde essen</b>. Ich <b>werde laufen</b>.</i></p>"],
        ["Futur II", "<p>Vollendete Zukunft: Es wird dann schon fertig sein. Sie kommt selten vor.</p><p><b>werde</b> + Partizip + <b>haben</b> oder <b>sein</b></p><p><i>Bis morgen <b>werde</b> ich das Buch <b>gelesen haben</b>.</i></p>"] ] }],
      merk: "<b>habe/bin</b> + Partizip: Perfekt. <b>hatte/war</b> + Partizip: Plusquamperfekt. <b>werde</b> + Nennform: Futur I. Ein Wort in der Vergangenheit: Präteritum.",
      kurz: "Schau auf das Hilfsverb: habe/bin = Perfekt, hatte/war = Plusquamperfekt, werde = Futur. Kein Hilfsverb: Präsens (ich laufe) oder Präteritum (ich lief).",
      frage: { q: "„Wir hatten das Zelt schon aufgebaut.“ Welche Zeitform ist das?",
        o: ["Plusquamperfekt", "Perfekt", "Präteritum", "Futur I"],
        f: [, "Beim Perfekt stünde „haben“. Hier steht „hatten“.", "Das Präteritum ist nur ein Wort: Wir bauten auf.", "Für das Futur brauchst du „werden“."],
        e: "„hatten“ + Partizip „aufgebaut“: Plusquamperfekt." } },

    { t: "Stammformen: drei, die alles können",
      html: `<p>Manche Verben ändern ihren Selbstlaut: s<b>i</b>ngen – s<b>a</b>ng – ges<b>u</b>ngen. Man nennt sie <b>starke Verben</b>. Wenn du die drei <b>Stammformen</b> kennst, kannst du jede Zeitform bilden.</p>
<table><tr><th>Nennform</th><th>Präteritum</th><th>Partizip II</th></tr><tr><td>lachen (schwach)</td><td>lach<b>te</b></td><td><b>ge</b>lach<b>t</b></td></tr><tr><td>singen (stark)</td><td>s<b>a</b>ng</td><td>ges<b>u</b>ng<b>en</b></td></tr><tr><td>bringen (gemischt)</td><td>br<b>ach</b>te</td><td>gebr<b>ach</b>t</td></tr></table>`,
      wid: ["wahl", { l: "Übe laut: heute – gestern – ich habe oder bin", w: [
        ["nehmen", "<p class='wwort'>nehmen – nahm – genommen</p>"], ["denken", "<p class='wwort'>denken – dachte – gedacht</p>"], ["sitzen", "<p class='wwort'>sitzen – saß – gesessen</p>"], ["wissen", "<p class='wwort'>wissen – wusste – gewusst</p>"], ["fliegen", "<p class='wwort'>fliegen – flog – geflogen</p>"], ["helfen", "<p class='wwort'>helfen – half – geholfen</p>"] ] }],
      merk: "Stammformen immer zu dritt lernen: <b>gehen – ging – gegangen</b>. Schwache Verben enden auf <b>-te</b> und <b>-t</b>, starke wechseln den Selbstlaut.",
      kurz: "Bilde zwei Sätze: „Gestern … er“ (Präteritum) und „Er hat oder ist …“ (Partizip II). Zum Beispiel: Gestern half er. Er hat geholfen.",
      frage: { q: "Wie heißen die Stammformen von „schreiben“?",
        o: ["schreiben – schrieb – geschrieben", "schreiben – schreibte – geschreibt", "schreiben – schrieb – geschreibt"],
        f: [, "„Schreiben“ ist ein starkes Verb, der Selbstlaut ändert sich.", "Das Präteritum stimmt. Aber sagst du: „Ich habe geschreibt“?"],
        e: "Gestern schrieb ich. Ich habe geschrieben." } },

    { t: "Satzglieder: Schieb sie herum",
      html: `<p>Ein Satz besteht aus Bausteinen, die man verschieben kann. Was beim Verschieben <b>zusammenbleibt</b>, ist ein <b>Satzglied</b>. Das ist die <b>Umstellprobe</b>. Das Verb bleibt dabei an der zweiten Stelle.</p>`,
      wid: ["wahl", { l: "Was soll am Anfang stehen?", w: [
        ["Die Oma", "<p><b>Die Oma</b> schenkt dem Kind am Abend ein Buch.</p><p>Wer oder was schenkt? <b>Die Oma</b>: das <b>Subjekt</b>.</p>"],
        ["dem Kind", "<p><b>Dem Kind</b> schenkt die Oma am Abend ein Buch.</p><p>Wem schenkt sie es? <b>Dem Kind</b>: das <b>Dativobjekt</b>.</p>"],
        ["ein Buch", "<p><b>Ein Buch</b> schenkt die Oma dem Kind am Abend.</p><p>Wen oder was schenkt sie? <b>Ein Buch</b>: das <b>Akkusativobjekt</b>.</p>"],
        ["am Abend", "<p><b>Am Abend</b> schenkt die Oma dem Kind ein Buch.</p><p>Wann schenkt sie es? <b>Am Abend</b>: das <b>Adverbiale der Zeit</b>.</p>"],
        ["schenkt", "<p><b>Schenkt</b> die Oma dem Kind am Abend ein Buch?</p><p>Steht das Verb vorn, wird eine Frage daraus. Was tut sie? <b>schenkt</b>: das <b>Prädikat</b>.</p>"] ] }],
      merk: "<b>Wer?</b> Subjekt. <b>Was tut?</b> Prädikat. <b>Wem?</b> Dativobjekt. <b>Wen oder was?</b> Akkusativobjekt. <b>Wann, wo, wie, warum?</b> Adverbiale.",
      kurz: "Stell die Frage zum Prädikat: Wer? = Subjekt, Wem? = Dativobjekt, Wen oder was? = Akkusativobjekt, Wann/Wo/Wie/Warum? = Adverbiale.",
      frage: { q: "„Der Lehrer hilft den Kindern.“ Was ist „den Kindern“?",
        o: ["Dativobjekt", "Akkusativobjekt", "Subjekt", "Adverbiale des Ortes"],
        f: [, "Fragst du „Wen hilft er?“ oder „Wem hilft er?“", "Wer hilft? Das ist der Lehrer.", "Frag mit „Wo?“: Passt „den Kindern“ als Antwort?"],
        e: "Wem hilft er? Den Kindern: Dativobjekt." } },

    { t: "Satzarten: Aussage, Frage, Aufforderung, Ausruf",
      html: `<p>„Du kommst mit.“ – „Kommst du mit?“ – „Komm mit!“ Dreimal fast dieselben Wörter, dreimal etwas ganz anderes. Achte darauf, <b>wo das Verb steht</b> und welches Zeichen am Ende steht.</p>`,
      wid: ["sortier", { l: "Welche Satzart ist das?", k: ["Aussage", "Frage", "Aufforderung", "Ausruf"], w: [
        ["Morgen haben wir frei.", 0, "Es wird etwas mitgeteilt."],
        ["Räum bitte dein Zimmer auf.", 2, "Jemand soll etwas tun. Auch mit Punkt ist es eine Aufforderung."],
        ["Wo ist mein Schuh?", 1, "Fragewort am Anfang und Fragezeichen."],
        ["Wie toll du das kannst!", 3, "Hier zeigt jemand Begeisterung. Niemand soll etwas tun."] ] }],
      merk: "Aussagesatz <b>.</b> – Fragesatz <b>?</b> – Aufforderungssatz <b>!</b> oder <b>.</b> – Ausrufesatz <b>!</b>",
      kurz: "Frag dich: Soll jemand etwas tun (Aufforderung)? Zeigt jemand ein Gefühl (Ausruf)? Will jemand etwas wissen (Frage)? Oder wird etwas mitgeteilt (Aussage)?",
      frage: { q: "„Hör sofort auf!“ Welche Satzart ist das?",
        o: ["Aufforderungssatz", "Ausrufesatz", "Aussagesatz"],
        f: [, "Beide haben ein Rufzeichen. Aber hier soll jemand etwas tun.", "Es wird nichts mitgeteilt, es wird etwas verlangt."],
        e: "Jemand soll etwas tun: Aufforderungssatz." } },

    { t: "Adjektive steigern",
      html: `<p>„Mein Turm ist hoch.“ – „Meiner ist <b>höher</b>!“ – „Meiner ist <b>am höchsten</b>!“ So vergleicht man mit Adjektiven. Die drei Stufen heißen Positiv (Grundstufe), <b>Komparativ</b> und <b>Superlativ</b>.</p>
<table><tr><th>Grundstufe</th><th>Komparativ</th><th>Superlativ</th></tr><tr><td>klug</td><td>klüg<b>er</b></td><td><b>am</b> klüg<b>sten</b></td></tr><tr><td>gut</td><td>besser</td><td>am besten</td></tr><tr><td>viel</td><td>mehr</td><td>am meisten</td></tr><tr><td>gern</td><td>lieber</td><td>am liebsten</td></tr></table>
<div class="tipp">Gleich groß: so groß <b>wie</b>. Nicht gleich: größer <b>als</b>. „Größer wie“ ist in der Schule falsch.</div>`,
      merk: "Komparativ: <b>…er</b>. Superlativ: <b>am …sten</b>. Merken: gut – besser – am besten, viel – mehr – am meisten, hoch – höher – am höchsten.",
      kurz: "Sag alle drei Stufen laut: klug – klüger – am klügsten. Unregelmäßig sind gut, viel, gern, hoch und nah.",
      frage: { q: "Welcher Satz ist richtig?",
        o: ["Mein Bruder ist älter als ich.", "Mein Bruder ist älter wie ich.", "Mein Bruder ist mehr alt als ich."],
        f: [, "Beim Komparativ brauchst du ein anderes Vergleichswort.", "Im Deutschen steigert man mit -er und nicht mit „mehr“."],
        e: "Komparativ + als: älter als ich." } }
  ],
  ueben: [
    aus(0, [
      ["„Der Hund schläft dort.“ Welche Wortart ist „dort“?", ["Adverb (Umstandswort)","Präposition (Vorwort)","Nomen (Namenwort)"], [,"Eine Präposition steht vor einem Nomen. Kommt hier noch eines?","Kannst du „der, die, das dort“ sagen?"], ["Welche Frage beantwortet es? Wo?","Es verändert sich nie und steht allein."], "Es sagt, wo, und steht allein: Adverb."],
      ["„Wir warten vor der Tür.“ Welche Wortart ist „vor“?", ["Präposition (Vorwort)","Adverb (Umstandswort)","Konjunktion (Bindewort)"], [,"Nach „vor“ kommt gleich „der Tür“. Das Wort steht nicht allein.","Werden hier zwei Sätze verbunden?"], ["Es steht vor einem Nomen.","vor der Tür, unter dem Tisch, auf dem Dach"], "Es steht vor „der Tür“: Präposition."] ]),
    aus(1, [
      ["Setz ins Perfekt: „Ich trinke Milch.“", ["Ich habe Milch getrunken.","Ich trank Milch.","Ich hatte Milch getrunken."], [,"Das ist Präteritum, nur ein Wort.","Mit „hatte“ ist es Plusquamperfekt."], ["Perfekt: habe oder bin + Partizip.","Das Partizip von „trinken“ ist „getrunken“."], "habe + getrunken = Perfekt."],
      ["Setz ins Präteritum: „Sie schläft lange.“", ["Sie schlief lange.","Sie hat lange geschlafen.","Sie schlafte lange."], [,"Das ist Perfekt: zwei Wörter.","„Schlafen“ ist ein starkes Verb, der Selbstlaut ändert sich."], ["Präteritum ist nur ein Wort.","Gestern … sie lange."], "schlafen – schlief – geschlafen."],
      ["Setz ins Futur I: „Wir spielen Schach.“", ["Wir werden Schach spielen.","Wir wurden Schach spielen.","Wir haben Schach gespielt."], [,"„wurden“ ist Vergangenheit.","Das ist Perfekt."], ["Futur I: werden + Nennform.","Wir werden …"], "werden + spielen = Futur I."] ]),
    { s:1, q:"„Nachdem wir ___, gingen wir spazieren.“ Was passt?", o:["gegessen hatten","essen","essen werden"], f:[,"Das Essen war schon vorbei, als sie gingen.","Das Essen war davor, nicht danach."], tipp:["Was passierte zuerst: essen oder gehen?","Was noch früher war als das Präteritum, steht im Plusquamperfekt."], e:"Das Essen war vorher: Plusquamperfekt „gegessen hatten“." },
    aus(2, [
      ["Gestern … er über den Zaun. (springen)", ["sprang","springte","gesprungen"], [,"„Springen“ ist ein starkes Verb.","Das ist das Partizip: Er ist gesprungen."], ["Der Selbstlaut ändert sich: i – a – u.","springen – spr…ng – gesprungen"], "springen – sprang – gesprungen."],
      ["Ich habe den Schlüssel … (verlieren)", ["verloren","verliert","verlierte"], [,"Das ist Präsens: er verliert.","„Verlieren“ ist ein starkes Verb."], ["Du brauchst das Partizip II.","verlieren – verlor – …"], "verlieren – verlor – verloren."] ]),
    { s:3, q:"Wie viele Satzglieder hat der Satz? „Mein großer Bruder repariert am Samstag das alte Rad.“", n:4, tipp:["Stell um: „Am Samstag repariert mein großer Bruder …“ Was bleibt zusammen?","Mein großer Bruder / repariert / am Samstag / das alte Rad"], e:"Mein großer Bruder – repariert – am Samstag – das alte Rad: 4 Satzglieder." },
    aus(3, [
      ["„Der Wind verweht die Blätter.“ Was ist „die Blätter“?", ["Akkusativobjekt","Subjekt","Dativobjekt"], [,"Wer verweht? Das ist der Wind.","Fragst du „Wem?“ oder „Wen oder was?“"], ["Stell die Frage mit dem Verb: … verweht der Wind?","Wen oder was verweht der Wind?"], "Wen oder was? Die Blätter: Akkusativobjekt."],
      ["„Aus Angst blieb er stehen.“ Was ist „Aus Angst“?", ["Adverbiale des Grundes","Adverbiale der Zeit","Subjekt"], [,"Fragst du „Wann?“ oder „Warum?“","Wer blieb stehen? Er."], ["Welche Frage passt: wann, wo, wie, warum?","Warum blieb er stehen?"], "Warum? Aus Angst: Adverbiale des Grundes."] ]),
    { s:4, q:"Mach aus „Du hilfst mir.“ eine Aufforderung.", o:["Hilf mir!","Hilfst du mir?","Du hilfst mir ja!"], f:[,"Das ist eine Frage.","Das ist ein Ausruf. Niemand wird aufgefordert."], tipp:["Bei einer Aufforderung steht das Verb am Anfang.","helfen: … mir!"], e:"Das Verb steht vorn und jemand soll etwas tun: Hilf mir!" },
    { s:5, q:"„Lea springt genauso weit ___ Tom.“", o:["wie","als"], f:[,"„als“ steht nach dem Komparativ: weiter als."], tipp:["Springen beide gleich weit oder verschieden?","Gleich: so … wie. Verschieden: -er als."], e:"Beide gleich: genauso weit wie." }
  ],
  zu: [0, 1, 2, 3, 4, 5]
}

});
})();
