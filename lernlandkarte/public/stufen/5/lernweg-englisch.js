/* Lernwege Englisch, 5. Schulstufe (Aufbau siehe lernweg.js) */
window.LERN_WEG = Object.assign(window.LERN_WEG || {}, {

"englisch.hoeren": {
  schritte: [
    { t: "Hello! Stell dich vor",
      html: `<p>Mit ein paar Sätzen kannst du dich überall auf der Welt vorstellen. Hör dir jeden Satz an, <b>sprich ihn laut nach</b> und dreh dann die Karte um.</p>`,
      wid: ["karten", { l: "Anhören, nachsprechen, umdrehen", s: 'en-GB', w: [
        ["Hi, I’m Emma.", "Hallo, ich bin Emma."], ["I’m eleven years old.", "Ich bin elf Jahre alt."], ["I’m from Austria.", "Ich komme aus Österreich."], ["I’ve got a brother and a cat.", "Ich habe einen Bruder und eine Katze."], ["I like swimming.", "Ich schwimme gern."], ["Nice to meet you!", "Schön, dich kennenzulernen!"] ] }],
      merk: "Im Englischen <b>bist</b> du dein Alter: I <b>am</b> eleven. „I have eleven years“ ist falsch.",
      kurz: "Übersetze nicht Wort für Wort, sondern merk dir ganze Sätze: I’m eleven. I’m from Austria. How are you?",
      frage: { q: "Wie sagst du, dass du zwölf Jahre alt bist?",
        o: ["I'm twelve.", "I have twelve years.", "I've got twelve."],
        f: [, "So sagt man es in anderen Sprachen. Im Englischen BIST du dein Alter.", "Das heißt: Ich habe zwölf (Stück)."],
        e: "I'm twelve. oder I'm twelve years old." } },

    { t: "Fragen verstehen: Achte auf das erste Wort",
      html: `<p>Wenn jemand schnell redet, musst du nicht jedes Wort verstehen. Das <b>Fragewort</b> am Anfang verrät schon viel.</p>
<table><tr><th>Fragewort</th><th>Bedeutung</th></tr><tr><td><b>What</b></td><td>was, welche</td></tr><tr><td><b>Where</b></td><td>wo, woher</td></tr><tr><td><b>Who</b></td><td>wer</td></tr><tr><td><b>How</b></td><td>wie</td></tr><tr><td><b>How much</b></td><td>wie viel</td></tr></table>
<div class="tipp">Vorsicht, Falle: <b>who</b> heißt „wer“ und <b>where</b> heißt „wo“.</div>`,
      wid: ["karten", { l: "Was wollen die Leute wissen?", s: 'en-GB', w: [
        ["Where are you from?", "Woher kommst du?"], ["How are you?", "Wie geht es dir?"], ["What’s your favourite animal?", "Was ist dein Lieblingstier?"], ["What’s the weather like?", "Wie ist das Wetter?"], ["Who is your best friend?", "Wer ist dein bester Freund oder deine beste Freundin?"] ] }],
      merk: "<b>What</b> was – <b>Where</b> wo – <b>Who</b> wer – <b>When</b> wann – <b>Why</b> warum – <b>How</b> wie",
      kurz: "Schau zuerst auf das Fragewort: What = was, Where = wo, Who = wer, How = wie. „How are you?“ fragt, wie es dir geht, „How old“ nach dem Alter.",
      frage: { q: "„Where is your school?“ Welche Antwort passt?",
        o: ["It's in Garden Street.", "It's Mrs Brown.", "It's very good."],
        f: [, "Das wäre eine Antwort auf „Who?“ (Wer?).", "Das wäre eine Antwort auf „How?“ (Wie?)."],
        e: "Where fragt nach dem Ort." } },

    { t: "What time is it? Die Uhrzeit",
      html: `<p>Auf Englisch sagt man zuerst die Minuten und dann die Stunde.</p>
<ul><li><b>past</b> heißt „nach“: ten <b>past</b> two = zehn nach zwei</li><li><b>to</b> heißt „vor“: ten <b>to</b> three = zehn vor drei</li></ul>
<div class="tipp">Die größte Falle ist <b>half past two</b>. Es heißt „eine halbe Stunde <b>nach</b> zwei“, also <b>halb drei</b>!</div>`,
      wid: "uhr",
      merk: "Bis zur halben Stunde <b>past</b>, danach <b>to</b> und die nächste Stunde. <b>half past two = halb drei</b> (2:30).",
      kurz: "past = nach, to = vor, quarter = Viertel. half past seven ist 7:30, also halb acht.",
      frage: { q: "„The film starts at half past six.“ Wann beginnt der Film?",
        o: ["um 6:30 Uhr", "um 5:30 Uhr", "um 6:15 Uhr", "um 7:30 Uhr"],
        f: [, "Das wäre auf Deutsch „halb sechs“. Aber „past“ heißt nach.", "6:15 wäre „quarter past six“.", "Eine halbe Stunde nach sechs, nicht nach sieben."],
        e: "half past six = eine halbe Stunde nach 6, also 6:30 (halb sieben)." } },

    { t: "Einkaufen und nach dem Weg fragen",
      html: `<p>Im Urlaub in London brauchst du diese Sätze ganz bestimmt. Mit <b>please</b> und <b>thank you</b> klingst du gleich viel freundlicher.</p>`,
      wid: ["karten", { l: "Unterwegs", s: 'en-GB', w: [
        ["How much is it?", "Wie viel kostet das?"], ["Can I have an ice cream, please?", "Kann ich bitte ein Eis haben?"], ["Here you are.", "Bitte sehr. (wenn man jemandem etwas gibt)"], ["Excuse me, where is the station?", "Entschuldigung, wo ist der Bahnhof?"], ["Go straight on and turn left.", "Geh geradeaus und bieg links ab."] ] }],
      merk: "<b>Excuse me</b> sagst du, bevor du jemanden ansprichst. <b>Sorry</b> sagst du, wenn dir etwas leidtut.",
      kurz: "How much is it? fragt nach dem Preis. Excuse me, where is …? fragt nach dem Weg.",
      frage: { q: "Du willst jemanden auf der Straße etwas fragen. Wie beginnst du?",
        o: ["Excuse me, …", "Here you are, …", "Goodbye, …"],
        f: [, "Das sagst du, wenn du jemandem etwas gibst.", "Das heißt „Auf Wiedersehen“."],
        e: "Excuse me heißt „Entschuldigung“, wenn man jemanden anspricht." } },

    { t: "Im Klassenzimmer",
      html: `<p>Was machst du, wenn du etwas nicht verstanden hast? Nicht auf Deutsch wechseln! Mit diesen Sätzen bleibst du auch dann im Englischen.</p>`,
      wid: ["karten", { l: "Classroom phrases", s: 'en-GB', w: [
        ["I’m sorry, I don’t understand.", "Entschuldigung, ich verstehe das nicht."], ["Can you help me, please?", "Kannst du mir bitte helfen?"], ["Can you say that again, please?", "Kannst du das bitte noch einmal sagen?"], ["What’s “Lineal” in English?", "Was heißt „Lineal“ auf Englisch?"], ["Can I go to the toilet, please?", "Darf ich bitte auf die Toilette gehen?"] ] }],
      merk: "<b>Can I …, please?</b> Darf ich bitte …? – <b>Can you …, please?</b> Kannst du bitte …?",
      kurz: "Can I …? = Darf ich …? Can you …? = Kannst du …? „I don’t understand“ heißt „Ich verstehe das nicht“.",
      frage: { q: "Du möchtest das Fenster öffnen. Was sagst du?",
        o: ["Can I open the window, please?", "Can you open the window, please?", "I don't understand the window."],
        f: [, "Damit bittest du jemand anderen, es zu öffnen.", "Das heißt: Ich verstehe das Fenster nicht."],
        e: "Can I …? = Darf ich …?" } }
  ],
  ueben: [
    { s:0, q:"„Where are you from?“ Was antwortest du?", o:["I'm from Austria.","I'm fine, thank you.","I'm eleven."], f:[,"Das passt zu „How are you?“","Das passt zu „How old are you?“"], tipp:["„Where“ heißt wo oder woher.","Gefragt ist nach dem Land oder der Stadt."], e:"Where are you from? = Woher kommst du?" },
    aus(1, [
      ["Welches Fragewort passt? „___ is that girl?“ – „That's my sister.“", ["Who","Where","When"], [,"Where fragt nach einem Ort.","When fragt nach einer Zeit."], ["Lies die Antwort: Geht es um eine Person, einen Ort oder eine Zeit?","„wer“ heißt auf Englisch …"], "Gefragt ist nach einer Person: Who = wer."],
      ["Welches Fragewort passt? „___ is your birthday?“ – „In May.“", ["When","Where","Who"], [,"Where fragt nach einem Ort.","Who fragt nach einer Person."], ["Lies die Antwort: Im Mai.","„wann“ heißt auf Englisch …"], "Gefragt ist nach der Zeit: When = wann."] ]),
    () => { const h=ri(1,11), z="one two three four five six seven eight nine ten eleven twelve".split(" "), k=pick([[15,"quarter past ",0],[30,"half past ",0],[45,"quarter to ",1],[50,"ten to ",1],[20,"twenty past ",0]]); return { s:2, q:"„It's "+k[1]+z[h-1+k[2]]+".“ Wie viele Minuten sind seit "+h+":00 Uhr vergangen?", n:k[0], u:"min", tipp:["past = nach, to = vor. quarter = 15, half = 30.", k[2]?"Von 60 Minuten abziehen: „to“ heißt, es fehlt noch etwas auf die volle Stunde.":"Es sind Minuten nach der vollen Stunde."], e:"Es ist "+h+":"+k[0]+" Uhr, also sind "+k[0]+" Minuten vergangen." }; },
    aus(2, [
      ["Es ist 9:30 Uhr. Was sagst du?", ["It's half past nine.","It's half past ten.","It's half to ten."], [,"Auf Deutsch sagt man „halb zehn“, aber auf Englisch denkt man an die Stunde davor.","„half to“ gibt es nicht."], ["Eine halbe Stunde NACH neun …","half past …"], "Eine halbe Stunde nach neun: half past nine."],
      ["Es ist 4:45 Uhr. Was sagst du?", ["It's quarter to five.","It's quarter past five.","It's quarter to four."], [,"past heißt nach. Das wäre 5:15.","Das wäre 3:45."], ["Wie viel fehlt noch auf 5 Uhr?","Eine Viertelstunde vor fünf …"], "Eine Viertelstunde vor fünf: quarter to five."] ]),
    { s:3, q:"„That's four pounds fifty, please.“ Wo hörst du das?", o:["im Geschäft","am Bahnhof, wenn du nach dem Weg fragst","beim Vorstellen"], f:[,"Pounds sind keine Richtungen. Was sind Pounds?","Niemand sagt beim Vorstellen Pounds."], tipp:["Pounds sind englisches Geld.","Es ist ein Preis: 4 Pfund 50."], e:"Pounds (Pfund) sind die Währung in Großbritannien. Hier nennt jemand den Preis." },
    { s:3, q:"„Turn left.“ Was sollst du tun?", o:["links abbiegen","rechts abbiegen","geradeaus gehen"], f:[,"rechts heißt right.","geradeaus heißt straight on."], tipp:["left oder right?","left = links"], e:"Turn left = Bieg links ab." },
    { s:4, q:"Du hast eine Frage nicht verstanden. Was sagst du?", o:["Can you say that again, please?","Here you are.","I'm fine."], f:[,"Das sagst du, wenn du etwas überreichst.","Das heißt: Mir geht es gut."], tipp:["Du willst es noch einmal hören.","again = noch einmal"], e:"Say that again = Sag das noch einmal." }
  ],
  zu: [],
  sonst: q => /kostet|How much/.test(q.q + q.e) ? 3 : /spät|Viertel|time/.test(q.q) ? 2 : /Toilette|toilet|verstehe|understand|helfen|help/.test(q.q) ? 4 : /Woher|Wetter|Lieblingstier|Wie geht|Where|weather|animal|How are/.test(q.q) ? 1 : undefined
},

"englisch.grammatik-e": {
  schritte: [
    { t: "be, have got und can",
      html: `<p>Drei kleine Wörter, die du in fast jedem Gespräch brauchst: <b>be</b> (sein), <b>have got</b> (haben) und <b>can</b> (können). Wähle eine Person.</p>`,
      wid: ["wahl", { l: "Wer?", w: [
        ["I", "<p>I <b>am</b> happy. (I’m)</p><p>I <b>have got</b> a dog. (I’ve got)</p><p>I <b>can</b> swim.</p>"],
        ["you", "<p>You <b>are</b> happy. (You’re)</p><p>You <b>have got</b> a dog. (You’ve got)</p><p>You <b>can</b> swim.</p>"],
        ["he, she, it", "<p>She <b>is</b> happy. (She’s)</p><p>She <b>has got</b> a dog. (She’s got)</p><p>She <b>can</b> swim.</p>"],
        ["we, they", "<p>They <b>are</b> happy. (They’re)</p><p>They <b>have got</b> a dog. (They’ve got)</p><p>They <b>can</b> swim.</p>"] ] }],
      merk: "I <b>am</b> – he, she, it <b>is</b> – alle anderen <b>are</b>. He, she, it <b>has</b> got. <b>can</b> bleibt immer gleich, danach steht die Grundform.",
      kurz: "be: I am, he/she/it is, sonst are. have got: he/she/it has got, sonst have got. can + Grundform: He can run.",
      frage: { q: "My sister ___ got a new phone.",
        o: ["has", "have", "is"],
        f: [, "„My sister“ ist „she“. Was steht bei he, she, it?", "She is got … gibt es nicht. Du brauchst „haben“."],
        e: "My sister = she, also: has got." } },

    { t: "Present simple: das s muss mit",
      html: `<p>Was du <b>immer, oft oder jeden Tag</b> machst, steht im <b>present simple</b>. Das ist einfach das Verb, mit einer einzigen Besonderheit:</p>
<p>Bei <b>he, she, it</b> kommt ein <b>s</b> dazu. I play. She play<b>s</b>.</p>
<ul><li>go – he go<b>es</b>, watch – she watch<b>es</b></li><li>study – he stud<b>ies</b></li><li>have – she <b>has</b></li></ul>`,
      wid: ["sortier", { l: "Braucht das Verb ein s?", k: ["mit s", "ohne s"], w: [
        ["My dad ___ (work) in Linz.", 0, "My dad = he: works."],
        ["We ___ (live) in Graz.", 1, "we: live, ohne s."],
        ["The cat ___ (sleep) a lot.", 0, "the cat = it: sleeps."],
        ["Tom and Lea ___ (like) pizza.", 1, "Zwei Personen = they: like."],
        ["I ___ (get) up at seven.", 1, "I: get, ohne s."] ] }],
      merk: "<b>He, she, it</b> – das <b>s</b> muss mit! Signalwörter: <b>every day, always, often, never, on Sundays</b>.",
      kurz: "Ersetze die Person durch he, she, it oder they. Bei he, she, it bekommt das Verb ein s: She goes to school every day.",
      frage: { q: "Ben ___ his homework after lunch.",
        o: ["does", "do", "doing"],
        f: [, "Ben = he. Was muss da mit?", "Nach einer Person allein kann nicht nur die ing-Form stehen."],
        e: "Ben = he, also: does." } },

    { t: "Fragen und Nein sagen: do und does",
      html: `<p>Im Deutschen drehst du einfach um: „Magst du Pizza?“ Im Englischen brauchst du einen <b>Helfer</b>: <b>Do</b> you like pizza?</p>
<table><tr><th></th><th>I, you, we, they</th><th>he, she, it</th></tr><tr><td>Frage</td><td><b>Do</b> you like …?</td><td><b>Does</b> she like …?</td></tr><tr><td>Nein</td><td>I <b>don’t</b> like …</td><td>She <b>doesn’t</b> like …</td></tr></table>
<p>Das s steckt jetzt schon in do<b>es</b>. Darum bleibt das Verb danach <b>ohne s</b>.</p>`,
      vor: { q: "Mach eine Frage: She plays the piano.",
        z: ["She → der Helfer heißt <b>Does</b>.", "Does she …", "Das s ist schon in „does“, also <b>play</b> ohne s.", "<b>Does she play the piano?</b>"] },
      merk: "<b>Do</b> / <b>Does</b> … + Grundform? Verneint: <b>don’t</b> / <b>doesn’t</b> + Grundform. Nur ein s pro Satz!",
      kurz: "he, she, it: does und doesn’t. Alle anderen: do und don’t. Danach steht das Verb immer ohne s.",
      frage: { q: "Welcher Satz ist richtig?",
        o: ["He doesn't like fish.", "He doesn't likes fish.", "He don't like fish.", "He likes not fish."],
        f: [, "Das s steckt schon in „doesn't“. Eines genügt.", "He, she, it: Welcher Helfer passt?", "So sagt man es auf Deutsch. Im Englischen brauchst du einen Helfer."],
        e: "doesn't + Grundform: He doesn't like fish." } },

    { t: "Present progressive: genau jetzt",
      html: `<p>Das Telefon läutet: „Was machst du gerade?“ – „I’m <b>eating</b>.“ Für alles, was <b>in diesem Moment</b> passiert, gibt es eine eigene Form:</p>
<p><b>am / is / are</b> + Verb mit <b>-ing</b></p>`,
      wid: ["sortier", { l: "Immer wieder oder genau jetzt?", k: ["immer wieder", "genau jetzt"], w: [
        ["Look! The dog is running.", 1, "„Look!“ heißt: Es passiert jetzt."],
        ["She plays tennis every Friday.", 0, "every Friday: jede Woche wieder."],
        ["Be quiet! The baby is sleeping.", 1, "Es schläft in diesem Moment."],
        ["We often go to the cinema.", 0, "often = oft, eine Gewohnheit."] ] }],
      merk: "<b>am/is/are + -ing</b> für jetzt. Signalwörter: <b>now, at the moment, Look!, Listen!</b>",
      kurz: "Passiert es gerade (Look!, now)? Dann am/is/are + -ing: The baby is sleeping. Passiert es immer wieder? Dann present simple.",
      frage: { q: "Listen! Someone ___ the guitar.",
        o: ["is playing", "plays", "play", "playing"],
        f: [, "„Listen!“ heißt: Es passiert gerade jetzt.", "Schau auf das Signalwort „Listen!“.", "Da fehlt noch etwas: am, is oder are."],
        e: "Listen! = genau jetzt: is playing." } },

    { t: "Einzahl, Mehrzahl, a und an",
      html: `<p>Meistens hängst du für die Mehrzahl nur ein <b>s</b> an. Ein paar Wörter machen, was sie wollen. Die musst du auswendig lernen.</p>`,
      wid: ["karten", { l: "Wie heißt die Mehrzahl?", w: [
        ["one box", "two box<b>es</b> (nach x, s, ch, sh: es)"], ["one baby", "two bab<b>ies</b> (y wird zu ies)"], ["one child", "two <b>children</b>"], ["one mouse", "two <b>mice</b>"], ["one foot", "two <b>feet</b>"], ["one man", "two <b>men</b>"], ["one sheep", "two <b>sheep</b> (bleibt gleich)"] ] }],
      merk: "<b>There is</b> one, <b>there are</b> many. Vor a, e, i, o, u (gesprochen) steht <b>an</b>: an apple, an egg, aber <b>a</b> dog.",
      kurz: "Einzahl: there is, a oder an. Mehrzahl: there are. Unregelmäßig: child – children, mouse – mice, foot – feet, man – men.",
      frage: { q: "There ___ two ___ in the kitchen.",
        o: ["are … mice", "is … mice", "are … mouses", "is … mouse"],
        f: [, "Es sind zwei. Einzahl oder Mehrzahl?", "„Maus“ hat eine besondere Mehrzahl.", "Es sind zwei Mäuse, nicht eine."],
        e: "Mehrzahl: there are two mice." } },

    { t: "Fragewörter und mein, dein, sein",
      html: `<p>Mit den Fragewörtern bekommst du heraus, was du wissen willst. Mit <b>my, your, his, her</b> sagst du, wem etwas gehört.</p>
<table><tr><th>Person</th><th>wem gehört es?</th></tr><tr><td>I</td><td><b>my</b> book (mein)</td></tr><tr><td>you</td><td><b>your</b> book (dein, euer)</td></tr><tr><td>he</td><td><b>his</b> book (sein)</td></tr><tr><td>she</td><td><b>her</b> book (ihr)</td></tr><tr><td>we</td><td><b>our</b> book (unser)</td></tr><tr><td>they</td><td><b>their</b> book (ihr)</td></tr></table>`,
      wid: ["sortier", { l: "Was passt in die Lücke?", k: ["his", "her", "their"], w: [
        ["Anna and ___ dog", 1, "Anna = she: her dog."], ["Paul and ___ bike", 0, "Paul = he: his bike."], ["The children and ___ toys", 2, "the children = they: their toys."], ["My uncle and ___ car", 0, "my uncle = he: his car."] ] }],
      merk: "I – <b>my</b>, you – <b>your</b>, he – <b>his</b>, she – <b>her</b>, we – <b>our</b>, they – <b>their</b>",
      kurz: "What = was, Where = wo, Who = wer, When = wann, Why = warum. my = mein, your = dein, his = sein, her = ihr.",
      frage: { q: "„___ is he sad?“ – „Because his team lost.“",
        o: ["Why", "Who", "Where", "What"],
        f: [, "Who fragt nach einer Person.", "Where fragt nach einem Ort.", "In der Antwort steht „because“ (weil). Welches Fragewort passt dazu?"],
        e: "Because = weil. Also fragt man: Why? (Warum?)" } }
  ],
  ueben: [
    aus(0, [
      ["My parents ___ at home.", ["are","is","am"], [,"Parents sind zwei Personen.","„am“ steht nur bei I."], ["Ersetze „my parents“ durch he, she, it oder they.","they …"], "my parents = they: are."],
      ["Our cat ___ got green eyes.", ["has","have","is"], [,"Eine Katze ist „it“.","„is got“ gibt es nicht."], ["Ersetze „our cat“ durch he, she, it oder they.","it … got"], "our cat = it: has got."],
      ["Lisa can ___ English.", ["speak","speaks","to speak"], [,"Nach can steht nie ein s.","Nach can steht kein „to“."], ["Was steht nach can?","Die Grundform, ohne s und ohne to."], "can + Grundform: speak."] ]),
    aus(1, [
      ["My brother ___ TV every evening.", ["watches","watch","is watching"], [,"My brother = he. Was muss mit?","„every evening“ heißt immer wieder, nicht gerade jetzt."], ["Signalwort: every evening. Also present simple.","he: Verb mit s. Nach ch wird es -es."], "he + every evening: watches."],
      ["They ___ to school by bus.", ["go","goes","going"], [,"they ist nicht he, she, it.","Allein kann die ing-Form nicht stehen."], ["Wer? they.","Ohne s."], "they: go, ohne s."] ]),
    aus(2, [
      ["___ your mum speak English?", ["Does","Do","Is"], [,"your mum = she.","Mit „speak“ brauchst du do oder does."], ["Ersetze „your mum“ durch she.","he, she, it: …"], "your mum = she: Does."],
      ["I ___ like spinach.", ["don't","doesn't","am not"], [,"doesn't steht bei he, she, it.","„I am not like“ heißt: Ich bin nicht wie …"], ["Wer? I.","I, you, we, they: …"], "I don't like …"] ]),
    { s:2, q:"Mach eine Frage: „They live in Vienna.“", o:["Do they live in Vienna?","Live they in Vienna?","Does they live in Vienna?"], f:[,"So geht es auf Deutsch. Im Englischen brauchst du einen Helfer.","does steht nur bei he, she, it."], tipp:["Du brauchst do oder does.","they → do"], e:"Do + they + Grundform." },
    aus(3, [
      ["Sorry, I can't talk now. I ___ dinner.", ["am having","have","has"], [,"„now“ heißt: genau jetzt.","has steht bei he, she, it, und „now“ heißt genau jetzt."], ["Signalwort: now.","am + having"], "now: am having."],
      ["It ___ often in November.", ["rains","is raining","rain"], [,"„often“ heißt oft, nicht gerade jetzt.","it: das s muss mit."], ["Signalwort: often.","present simple mit s"], "often: present simple, it rains."] ]),
    aus(4, [
      ["Welche Mehrzahl ist richtig?", ["three ladies","three ladys","three ladyes"], [,"Vor dem y steht ein Mitlaut. Dann ändert sich das y.","y verschwindet und wird zu ies."], ["Denk an baby – babies.","lady – lad…"], "lady – ladies."],
      ["I eat ___ orange every day.", ["an","a","two"], [,"Sprich „orange“ laut: Es beginnt mit einem Selbstlaut.","orange ist Einzahl."], ["a oder an? Hör auf den ersten Laut.","Selbstlaut: an"], "Vor o steht an: an orange."] ]),
    { s:5, q:"„This is Mr Miller and ___ wife.“", o:["his","her","he"], f:[,"her heißt ihr. Mr Miller ist ein Mann.","he heißt er. Gesucht ist „seine“."], tipp:["Mr Miller = he.","he – his"], e:"he – his: his wife = seine Frau." }
  ],
  zu: [],
  sonst: q => /tall/.test(q.q) ? undefined : /Mehrzahl|There ___|It's ___/.test(q.q) ? 4 : /(Where|What)\b/.test(q.o ? q.o[0] : '') || /do you live|your name|gehört mir/.test(q.q) ? 5 : /Look!/.test(q.q) ? 3 : /he have|you like|doesn't/.test(q.q) ? 2 : /football|to school/.test(q.q) ? 1 : 0
},

"englisch.wortschatz": {
  schritte: [
    { t: "So bleiben Vokabeln im Kopf",
      html: `<p>30 Wörter am Abend vor dem Test? Am nächsten Tag ist die Hälfte weg. Besser sind <b>7 Wörter am Tag</b>, dafür mehrmals.</p>
<ol><li><b>Hören und laut sagen.</b></li><li><b>Zudecken und schreiben.</b> Danach vergleichen.</li><li><b>Einen eigenen Satz</b> damit bilden: My rabbit eats homework.</li><li><b>Wiederholen:</b> morgen, in drei Tagen, in einer Woche.</li></ol>
<p>Lerne Wörter in <b>Gruppen</b> (Küche, Schule, Tiere). So hängt eines am anderen.</p>`,
      merk: "Wenige Wörter, dafür oft: <b>hören, sagen, schreiben, wiederholen</b>.",
      kurz: "Sag das Wort laut, schreib es auf und bilde einen kurzen Satz damit.",
      frage: { q: "Was hilft am besten, damit du ein Wort nicht vergisst?",
        o: ["es nach ein paar Tagen noch einmal üben", "es einmal ganz lang anschauen", "nur die deutsche Bedeutung lesen"],
        f: [, "Anschauen reicht nicht. Du musst es selbst sagen und schreiben.", "Dann erkennst du das englische Wort später nicht."],
        e: "Wiederholen mit Abstand bringt am meisten." } },

    { t: "Family and home",
      html: `<p>Beginnen wir bei dir zu Hause. Hör dir jedes Wort an und sprich es nach. Achte bei <b>brother</b> und <b>mother</b> auf das <b>th</b>: Die Zunge berührt dabei die Zähne.</p>`,
      wid: ["karten", { l: "Familie und Zuhause", s: 'en-GB', w: [ ["brother", "Bruder"], ["grandmother", "Großmutter"], ["aunt", "Tante"], ["uncle", "Onkel"], ["kitchen", "Küche"], ["bedroom", "Schlafzimmer (bed = Bett)"], ["living room", "Wohnzimmer"], ["pet", "Haustier"], ["rabbit", "Kaninchen"] ] }],
      merk: "Zusammengesetzte Wörter helfen: <b>bed + room</b> = Schlafzimmer, <b>bath + room</b> = Badezimmer, <b>grand + mother</b> = Großmutter.",
      kurz: "Zerlege das Wort: bedroom = bed (Bett) + room (Zimmer). grandmother = grand + mother.",
      frage: { q: "„We cook in the ___.“",
        o: ["kitchen", "chicken", "bedroom"],
        f: [, "chicken heißt Huhn. Die Wörter schauen ähnlich aus.", "Dort schläft man."],
        e: "kitchen = Küche. Nicht mit chicken (Huhn) verwechseln!" } },

    { t: "At school",
      html: `<p>In der Schule und in der Stadt gibt es einige Wörter, die dich hereinlegen wollen. Sie klingen wie deutsche Wörter, heißen aber etwas anderes.</p>
<div class="tipp">Vorsicht, falsche Freunde! <b>gym</b> ist der Turnsaal, nicht das Gymnasium. <b>rubber</b> ist der Radiergummi. <b>library</b> ist die Bücherei, nicht die Buchhandlung.</div>`,
      wid: ["karten", { l: "Schule und Stadt", s: 'en-GB', w: [ ["homework", "Hausübung (home + work)"], ["favourite subject", "Lieblingsfach"], ["maths", "Mathematik"], ["ruler", "Lineal"], ["rubber", "Radiergummi"], ["library", "Bücherei"], ["station", "Bahnhof"], ["hospital", "Krankenhaus"] ] }],
      merk: "Falsche Freunde: <b>gym</b> = Turnsaal, <b>library</b> = Bücherei, <b>fast</b> = schnell, <b>become</b> = werden.",
      kurz: "Pass auf falsche Freunde auf: library = Bücherei, rubber = Radiergummi, ruler = Lineal. homework = home + work.",
      frage: { q: "„I borrow books from the ___.“",
        o: ["library", "station", "ruler"],
        f: [, "Dort fahren Züge ab.", "Damit zieht man gerade Linien."],
        e: "library = Bücherei, dort borgt man sich Bücher aus." } },

    { t: "Food, clothes and weather",
      html: `<p>Essen, Kleidung und Wetter kommen in jedem Gespräch vor, vom Frühstück bis zum Regenschirm.</p>`,
      wid: ["karten", { l: "Essen, Kleidung, Wetter, Körper", s: 'en-GB', w: [ ["breakfast", "Frühstück"], ["lunch", "Mittagessen"], ["vegetables", "Gemüse"], ["trainers", "Turnschuhe"], ["watch", "Armbanduhr"], ["umbrella", "Regenschirm"], ["cloud", "Wolke"], ["shoulder", "Schulter"], ["ear", "Ohr"], ["butterfly", "Schmetterling"] ] }],
      merk: "<b>breakfast – lunch – dinner</b>: morgens, mittags, abends. <b>It’s cloudy</b>: Es ist bewölkt.",
      kurz: "Stell dir das Ding vor und sag das Wort laut dazu. breakfast = morgens, lunch = mittags, dinner = abends.",
      frage: { q: "„It's raining. Take your ___!“",
        o: ["umbrella", "breakfast", "butterfly"],
        f: [, "Frühstück hilft nicht gegen Regen.", "Ein Schmetterling hält dich nicht trocken."],
        e: "umbrella = Regenschirm." } },

    { t: "Days, months and numbers",
      html: `<p>Wochentage, Monate und Sprachen schreibt man im Englischen <b>immer groß</b>: Monday, March, English.</p>
<p>Zwei Wochentage werden gern verwechselt: <b>Tuesday</b> (Dienstag) und <b>Thursday</b> (Donnerstag). Merkhilfe: <b>Thursday</b> ist der Tag des Donnergottes <b>Thor</b>, also der <b>Donner</b>stag.</p>
<p>Beim Datum brauchst du eigene Zahlen: <b>first</b> (1st), <b>second</b> (2nd), <b>third</b> (3rd), dann meistens <b>th</b>: fourth, fifth …</p>`,
      wid: ["karten", { l: "Tage, Monate, Zahlen", s: 'en-GB', w: [ ["Tuesday", "Dienstag"], ["Wednesday", "Mittwoch (das erste d hört man nicht)"], ["Thursday", "Donnerstag"], ["February", "Februar"], ["birthday", "Geburtstag"], ["thirteen", "13"], ["thirty", "30"], ["the third of May", "der dritte Mai"] ] }],
      merk: "Tage und Monate <b>groß</b>. <b>-teen</b> ist 13 bis 19, <b>-ty</b> sind die Zehner: fif<b>teen</b> 15, fif<b>ty</b> 50.",
      kurz: "Tuesday = Dienstag, Wednesday = Mittwoch, Thursday = Donnerstag. Tage und Monate schreibt man groß.",
      frage: { q: "Welche Zahl ist „forty“?",
        o: ["40", "14", "4"],
        f: [, "14 ist fourteen. Hör auf das Ende: -ty oder -teen?", "4 ist four."],
        e: "-ty sind die Zehner: forty = 40." } }
  ],
  ueben: [
    aus(1, [
      ["„My mother's brother is my ___.“", ["uncle","aunt","cousin"], [,"aunt ist die Tante.","Der Cousin ist das Kind von Onkel und Tante."], ["Der Bruder meiner Mutter ist mein …","Onkel"], "Der Bruder der Mutter ist der Onkel: uncle."],
      ["„I sleep in my ___.“", ["bedroom","bathroom","kitchen"], [,"bath heißt Bad.","Dort wird gekocht."], ["sleep = schlafen","bed = Bett"], "bed + room = Schlafzimmer."] ]),
    aus(2, [
      ["„I can't draw a straight line. Give me your ___.“", ["ruler","rubber","library"], [,"Damit radierst du.","Das ist die Bücherei."], ["straight line = gerade Linie","Womit zeichnet man eine gerade Linie?"], "ruler = Lineal."],
      ["„The train leaves from the ___.“", ["station","hospital","kitchen"], [,"Dort sind Kranke.","Dort wird gekocht."], ["train = Zug","Wo fahren Züge ab?"], "station = Bahnhof."] ]),
    aus(3, [
      ["Was isst man in der Früh?", ["breakfast","lunch","dinner"], [,"lunch gibt es zu Mittag.","dinner gibt es am Abend."], ["Früh, mittags, abends: breakfast, …","Es beginnt mit b."], "breakfast = Frühstück."],
      ["Carrots, tomatoes and potatoes are ___.", ["vegetables","clothes","pets"], [,"clothes sind Kleidung.","pets sind Haustiere."], ["carrots = Karotten","Gemüse heißt …"], "vegetables = Gemüse."] ]),
    { s:4, q:"Welcher Tag kommt nach Wednesday?", o:["Thursday","Tuesday","Friday"], f:[,"Tuesday ist Dienstag, der kommt davor.","Friday kommt erst einen Tag später."], tipp:["Wednesday ist Mittwoch.","Donnerstag heißt …"], e:"Wednesday (Mittwoch), dann Thursday (Donnerstag)." },
    () => { const t=pick([["fifteen",15],["fifty",50],["eighteen",18],["eighty",80],["thirteen",13],["thirty",30],["sixty-four",64],["ninety-two",92],["a hundred and seven",107]]); return { s:4, q:"Schreib als Zahl: „"+t[0]+"“", n:t[1], tipp:["-teen sind die Zahlen von 13 bis 19, -ty sind die Zehner.","three – thirteen – thirty: 3 – 13 – 30"], e:t[0]+" = "+t[1] }; },
    { s:4, q:"Was ist richtig geschrieben?", o:["My birthday is in July.","My birthday is in july.","my Birthday is in July."], f:[,"Monate schreibt man im Englischen immer groß.","Der Satzanfang wird groß geschrieben, birthday klein."], tipp:["Welche Wörter schreibt man im Englischen groß?","Satzanfang, Namen, Tage, Monate"], e:"Monate schreibt man groß: July." },
    { s:2, q:"„gym“ heißt auf Deutsch …", o:["Turnsaal","Gymnasium","Turnschuhe"], f:[,"Das ist ein falscher Freund! Gymnasium wäre „secondary school“ oder „grammar school“.","Turnschuhe heißen trainers."], tipp:["Es ist ein falscher Freund.","Dort macht man Sport."], e:"gym = Turnsaal oder Fitnessstudio." }
  ],
  zu: [],
  sonst: q => { const t = q.q; return /Bruder|brother|Groß|grand|Küche|kitchen|Schlafz|bedroom|Haustier|pet|Kaninchen|rabbit|Pferd|horse/.test(t) ? 1 : /Hausüb|homework|fach|subject|athe|maths|Lineal|ruler|Radier|rubber|Bücherei|library|Bahnhof|station|Kranken|hospital|schnell|„fast/.test(t) ? 2 : /Donnerstag|Thursday|Mittwoch|Wednesday|Februar|February|Geburtstag|birthday/.test(t) ? 4 : /^Was heißt/.test(t) ? 3 : undefined; }
}

});
