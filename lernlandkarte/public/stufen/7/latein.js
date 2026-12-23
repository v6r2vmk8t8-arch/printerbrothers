/* Latein 7. Schulstufe (3. Klasse Gymnasium, 1. Lernjahr) – Quizfragen, Lernstoff und Übungen.
   Braucht ../ms-basis.js, daten.js, lernstoff.js und ../latein-basis.js */

/* ================= Wörter ================= */
const LV7_N = [["amicus","der Freund"],["amica","die Freundin"],["puella","das Mädchen"],["puer","der Bub"],["servus","der Sklave"],["dominus","der Herr"],["filia","die Tochter"],["filius","der Sohn"],["aqua","das Wasser"],["silva","der Wald"],["insula","die Insel"],["via","der Weg, die Straße"],["epistula","der Brief"],["templum","der Tempel"],["donum","das Geschenk"],["bellum","der Krieg"],["verbum","das Wort"],["hortus","der Garten"],["equus","das Pferd"],["magister","der Lehrer"],["porta","das Tor"],["villa","das Landhaus"]];
const LV7_K = [["rex","der König"],["mater","die Mutter"],["pater","der Vater"],["frater","der Bruder"],["soror","die Schwester"],["homo","der Mensch"],["miles","der Soldat"],["urbs","die Stadt"],["nomen","der Name"],["corpus","der Körper"],["tempus","die Zeit"],["mare","das Meer"],["navis","das Schiff"],["vox","die Stimme"],["uxor","die Ehefrau"],["flumen","der Fluss"]];
const LV7_V = [["amare","lieben"],["laudare","loben"],["vocare","rufen"],["portare","tragen"],["pugnare","kämpfen"],["laborare","arbeiten"],["videre","sehen"],["habere","haben"],["ridere","lachen"],["timere","fürchten"],["audire","hören"],["venire","kommen"],["dormire","schlafen"],["mittere","schicken"],["ducere","führen"],["scribere","schreiben"],["legere","lesen"],["dicere","sagen"],["currere","laufen"],["esse","sein"]];
const LV7_A = [["magnus","groß"],["parvus","klein"],["bonus","gut"],["malus","schlecht"],["novus","neu"],["pulcher","schön"],["multi","viele"],["longus","lang"],["altus","hoch, tief"],["laetus","fröhlich"],["miser","arm, unglücklich"],["clarus","hell, berühmt"]];
const LV7_K2 = [["et","und"],["sed","aber, sondern"],["non","nicht"],["semper","immer"],["saepe","oft"],["hodie","heute"],["nunc","jetzt"],["quod","weil"],["cur","warum"],["ubi","wo"],["quis","wer"],["quid","was"],["iam","schon"],["statim","sofort"],["etiam","auch, sogar"],["numquam","niemals"]];

const LQ7_START = [
 ["In welcher Region in Italien wurde Latein ursprünglich gesprochen?","Latium",["Sizilien","Toskana","Venetien"],"Latium ist die Gegend um Rom, davon kommt der Name Latein."],
 ["Welche Sprache stammt direkt vom Lateinischen ab?","Spanisch",["Ungarisch","Finnisch","Tschechisch"],"Spanisch ist eine romanische Sprache."],
 ["Wie heißt die Gruppe der Sprachen, die aus dem Lateinischen entstanden sind?","romanische Sprachen",["slawische Sprachen","germanische Sprachen","finnische Sprachen"],"Zum Beispiel Italienisch, Französisch, Spanisch, Portugiesisch und Rumänisch."],
 ["Welche dieser Sprachen ist keine romanische Sprache?","Deutsch",["Italienisch","Rumänisch","Portugiesisch"],"Deutsch ist eine germanische Sprache mit vielen Lehnwörtern aus dem Latein."],
 ["Wie sprach man das c zur Zeit Caesars aus?","immer wie k",["immer wie z","immer wie sch","wie s"],"Caesar klang also ungefähr wie „Kaisar“, davon kommt unser Wort Kaiser."],
 ["Von welchem lateinischen Wort kommt „Fenster“?","fenestra",["finis","femina","ferrum"],"fenestra = das Fenster."],
 ["Von welchem lateinischen Wort kommt „Mauer“?","murus",["mare","mater","manus"],"murus = die Mauer. Die Römer bauten mit Stein, das Wort kam mit."],
 ["Von welchem lateinischen Wort kommt „Straße“?","strata (via strata)",["stella","statua","studium"],"via strata = gepflasterter Weg."],
 ["Von welchem lateinischen Wort kommt „Schule“?","schola",["silva","scala","scutum"],"schola = Schule. Das Wort kam ursprünglich aus dem Griechischen."],
 ["Was steckt im Wort „Video“?","videre – ich sehe",["vivere – ich lebe","venire – ich komme","vocare – ich rufe"],"video heißt auf Latein „ich sehe“."],
 ["Was steckt im Wort „Audio“?","audire – ich höre",["amare – ich liebe","augere – ich vermehre","agere – ich handle"],"audio heißt auf Latein „ich höre“."],
 ["Was bedeutet die Abkürzung „a. m.“ bei englischen Uhrzeiten?","ante meridiem (vor Mittag)",["ad mortem (bis zum Tod)","amicus magnus (großer Freund)","anno mundi (im Jahr der Welt)"],"p. m. heißt post meridiem, nach Mittag."],
 ["Was bedeutet „etc.“ (et cetera)?","und das Übrige",["zum Beispiel","das heißt","siehe oben"],"et = und, cetera = das Übrige."],
 ["Welche Zahl ist XIV?","14",["16","9","24"],"X = 10, IV = 4."],
 ["Welche Zahl ist LX?","60",["40","110","15"],"L = 50, X = 10. Steht die kleinere Zahl rechts, wird addiert."],
 ["Wie schreibt man 9 mit römischen Zahlen?","IX",["XI","VIX","IIX"],"Eins vor zehn: IX."],
 ["Wie schreibt man 40 mit römischen Zahlen?","XL",["LX","XXL","VL"],"10 vor 50: XL."],
 ["Welche Zahl ist MMXX?","2020",["1520","2002","1120"],"M = 1000, X = 10."],
 ["Wie viele Artikel (der, die, das) hat Latein?","keine",["einen","zwei","drei"],"amicus kann „der Freund“, „ein Freund“ oder „Freund“ heißen."],
 ["Wo steht das Verb im lateinischen Satz meistens?","am Ende",["am Anfang","immer an zweiter Stelle","in der Überschrift"],"Marcus amicum vocat. = Marcus ruft den Freund."],
 ["Wo stehen heute noch viele lateinische Fachwörter?","in der Medizin und Biologie",["nur im Sport","nur in der Mode","nirgends mehr"],"Zum Beispiel haben Tiere und Pflanzen wissenschaftliche Namen auf Latein."],
 ["Wie grüßt man auf Latein eine einzelne Person?","Salve!",["Vale!","Gratias!","Quid?"],"Vale! sagt man zum Abschied. Zu mehreren sagt man Salvete!"],
 ["Was heißt „Gratias ago“?","Ich danke.",["Ich gehe.","Ich grüße dich.","Ich weiß es nicht."],"Gratias ago tibi = Ich danke dir."]
];
const LQ7_NOMEN = [
 ["Mit welcher Frage findest du den Nominativ?","Wer oder was?",["Wessen?","Wem?","Wen oder was?"],"Der Nominativ ist der Fall des Subjekts."],
 ["Mit welcher Frage findest du den Akkusativ?","Wen oder was?",["Wessen?","Wem?","Wer oder was?"],"Der Akkusativ ist der Fall des direkten Objekts."],
 ["Mit welcher Frage findest du den Genitiv?","Wessen?",["Wem?","Wen oder was?","Womit?"],"villa domini = das Landhaus des Herrn."],
 ["Welchen Fall gibt es im Latein, aber nicht im Deutschen?","Ablativ",["Dativ","Genitiv","Akkusativ"],"Der Ablativ antwortet oft auf womit, wodurch, wann oder wo."],
 ["Wofür wird der Vokativ verwendet?","um jemanden anzureden",["für das direkte Objekt","für den Besitzer","für die Zeit"],"Marce! = (Hallo) Marcus!"],
 ["Wie redest du Marcus auf Latein an?","Marce!",["Marcus!","Marci!","Marcum!"],"Wörter auf -us haben im Vokativ -e."],
 ["Welches Geschlecht haben Wörter auf -um wie templum?","Neutrum (sächlich)",["Maskulinum (männlich)","Femininum (weiblich)","alle drei"],"templum, donum, bellum sind Neutra."],
 ["Was ist bei allen Neutra gleich?","Nominativ und Akkusativ",["Genitiv und Dativ","Singular und Plural","Dativ und Akkusativ"],"templum – templum, templa – templa."],
 ["Welches Wort steht im Akkusativ Plural?","amicos",["amici","amico","amicorum"],"amici ist Nominativ Plural oder Genitiv Singular."],
 ["Übersetze: „Puella amicam vocat.“","Das Mädchen ruft die Freundin.",["Die Freundin ruft das Mädchen.","Die Freundinnen rufen das Mädchen.","Das Mädchen ruft die Freundinnen."],"puella = Subjekt (Nominativ), amicam = Objekt (Akkusativ)."],
 ["Übersetze: „Amicam puella vocat.“","Das Mädchen ruft die Freundin.",["Die Freundin ruft das Mädchen.","Die Mädchen rufen die Freundin.","Das Mädchen und die Freundin rufen."],"Nicht die Stellung zählt, sondern die Endung: amicam ist Akkusativ."],
 ["Übersetze: „Dominus servos laudat.“","Der Herr lobt die Sklaven.",["Die Sklaven loben den Herrn.","Der Herr lobt den Sklaven.","Die Herren loben die Sklaven."],"servos = Akkusativ Plural."],
 ["Übersetze: „Servus domino epistulam portat.“","Der Sklave trägt dem Herrn den Brief.",["Der Herr trägt dem Sklaven den Brief.","Der Sklave trägt den Brief des Herrn.","Die Sklaven tragen dem Herrn die Briefe."],"domino = Dativ (wem?), epistulam = Akkusativ (was?)."],
 ["Was heißt „villa amici“?","das Landhaus des Freundes",["der Freund im Landhaus","das Landhaus und der Freund","dem Freund das Landhaus"],"amici ist hier Genitiv Singular."],
 ["Was heißt „templa“?","die Tempel (Plural)",["der Tempel","dem Tempel","des Tempels"],"Neutra enden im Nominativ und Akkusativ Plural auf -a."]
];
const LQ7_VERB = [
 ["Was heißt „sum“?","ich bin",["du bist","sie sind","ich habe"],"sum, es, est, sumus, estis, sunt."],
 ["Was heißt „sunt“?","sie sind",["er ist","ihr seid","wir sind"],"sum, es, est, sumus, estis, sunt."],
 ["Was heißt „estis“?","ihr seid",["du bist","er ist","sie sind"],"sum, es, est, sumus, estis, sunt."],
 ["Was heißt „sumus“?","wir sind",["ich bin","sie sind","ihr seid"],"Die Endung -mus heißt immer „wir“."],
 ["Welche Endung bedeutet „wir“?","-mus",["-tis","-nt","-s"],"laudamus = wir loben."],
 ["Welche Endung bedeutet „ihr“?","-tis",["-mus","-t","-nt"],"laudatis = ihr lobt."],
 ["Welche Endung bedeutet „sie“ (Plural)?","-nt",["-t","-mus","-s"],"laudant = sie loben."],
 ["Warum braucht Latein meist kein Wort für „ich“ oder „du“?","Die Endung des Verbs zeigt die Person.",["Man zeigt mit dem Finger.","Das Wort steht am Satzende.","Es gibt keine Personen."],"lauda-s: Das -s heißt „du“."],
 ["Was ist der Infinitiv (Nennform) von laudo?","laudare",["laudas","laudat","lauda"],"Die Nennform endet auf -re."],
 ["Zu welcher Konjugation gehört videre (video)?","e-Konjugation",["a-Konjugation","i-Konjugation","zu keiner"],"Der Stamm endet auf -e: vide-o."],
 ["Zu welcher Konjugation gehört audire?","i-Konjugation",["a-Konjugation","e-Konjugation","konsonantische Konjugation"],"Der Stamm endet auf -i: audi-o."],
 ["Was heißt „Veni!“ (von venire)?","Komm!",["Er kommt.","Wir kommen.","Kommt!"],"Befehlsform (Imperativ) Singular. Zu mehreren: Venite!"],
 ["Was heißt „Laudate!“?","Lobt! (zu mehreren)",["Lobe! (zu einem)","Ihr lobt.","Sie loben."],"-te ist der Imperativ Plural."],
 ["Übersetze: „Ubi es?“","Wo bist du?",["Wer ist da?","Wo ist er?","Warum seid ihr da?"],"es = du bist."],
 ["Übersetze: „Pueri currunt.“","Die Buben laufen.",["Der Bub läuft.","Ihr lauft, Buben.","Die Buben lachen."],"currunt = 3. Person Plural."],
 ["Übersetze: „Non dormio.“","Ich schlafe nicht.",["Er schläft nicht.","Wir schlafen nicht.","Ich arbeite nicht."],"-o heißt „ich“, non = nicht."]
];
const LQ7_PRAEP = [
 ["Welcher Fall steht nach „ad“?","Akkusativ",["Ablativ","Dativ","Genitiv"],"ad portam = zum Tor."],
 ["Welcher Fall steht nach „cum“ (mit)?","Ablativ",["Akkusativ","Genitiv","Nominativ"],"cum amico = mit dem Freund."],
 ["Welcher Fall steht nach „in“, wenn man fragt: Wo?","Ablativ",["Akkusativ","Dativ","Genitiv"],"in silva = im Wald."],
 ["Welcher Fall steht nach „in“, wenn man fragt: Wohin?","Akkusativ",["Ablativ","Dativ","Genitiv"],"in silvam = in den Wald (hinein)."],
 ["Was heißt „in silvam“?","in den Wald",["im Wald","aus dem Wald","mit dem Wald"],"Akkusativ: wohin?"],
 ["Was heißt „in horto“?","im Garten",["in den Garten","aus dem Garten","vor dem Garten"],"Ablativ: wo?"],
 ["Was heißt „cum amicis“?","mit den Freunden",["mit dem Freund","ohne Freunde","zu den Freunden"],"amicis = Ablativ Plural."],
 ["Was heißt „ex templo“?","aus dem Tempel",["in den Tempel","beim Tempel","ohne Tempel"],"e/ex + Ablativ = aus."],
 ["Was heißt „sine aqua“?","ohne Wasser",["mit Wasser","neben dem Wasser","wegen des Wassers"],"sine + Ablativ = ohne."],
 ["Was heißt „post bellum“?","nach dem Krieg",["vor dem Krieg","im Krieg","ohne Krieg"],"post + Akkusativ = nach. Vor heißt ante."],
 ["Was heißt „ante portam“?","vor dem Tor",["hinter dem Tor","durch das Tor","ohne Tor"],"ante + Akkusativ = vor."],
 ["Was heißt „per silvam“?","durch den Wald",["neben dem Wald","aus dem Wald","ohne Wald"],"per + Akkusativ = durch."],
 ["Was heißt „de monte“?","vom Berg herab",["auf den Berg","ohne Berg","hinter dem Berg"],"de + Ablativ = von … herab, auch: über."],
 ["Was heißt „inter amicos“?","unter (zwischen) Freunden",["ohne Freunde","gegen Freunde","mit einem Freund"],"inter + Akkusativ = zwischen, unter."],
 ["Der Sklave öffnet die Tür mit dem Schlüssel. In welchem Fall steht „mit dem Schlüssel“ auf Latein?","Ablativ ohne Präposition",["Dativ","Akkusativ mit ad","Genitiv"],"Ablativ des Mittels: womit? wodurch?"],
 ["Übersetze: „Servus aquam in villam portat.“","Der Sklave trägt Wasser in das Landhaus.",["Der Sklave trägt Wasser im Landhaus herum.","Das Wasser ist im Landhaus.","Der Sklave trägt Wasser aus dem Landhaus."],"in + Akkusativ: wohin?"],
 ["Übersetze: „Puellae in horto sunt.“","Die Mädchen sind im Garten.",["Das Mädchen geht in den Garten.","Die Mädchen gehen in den Garten.","Der Garten gehört dem Mädchen."],"in + Ablativ: wo?"],
 ["Welche Wortgruppe ist richtig?","cum amica",["cum amicam","cum amicae","cum amicas"],"cum verlangt den Ablativ: amica (mit langem a)."],
 ["Welche Wortgruppe ist richtig?","ad templum",["ad templo","ad templi","ad templis"],"ad verlangt den Akkusativ."],
 ["Welche Wortgruppe ist richtig?","sine dono",["sine donum","sine doni","sine donorum"],"sine verlangt den Ablativ."],
 ["Was heißt „Cum gaudio“?","mit Freude",["ohne Freude","wegen des Lärms","in der Früh"],"gaudium = die Freude."],
 ["Was heißt „e villa in hortum“?","aus dem Landhaus in den Garten",["im Garten des Landhauses","vom Garten in das Landhaus","mit dem Landhaus und dem Garten"],"e + Ablativ, in + Akkusativ."]
];
const LQ7_DRITTE = [
 ["Wie heißt der Genitiv Singular von rex?","regis",["rexis","regi","regum"],"Am Genitiv erkennst du den Stamm: reg-."],
 ["Woran erkennst du den Stamm eines Wortes der 3. Deklination?","am Genitiv Singular ohne -is",["am Nominativ","am Vokativ","am Artikel"],"miles, militis: Der Stamm ist milit-."],
 ["Welches Geschlecht hat nomen (der Name)?","Neutrum",["Maskulinum","Femininum","keines"],"nomen, nominis n. Das lateinische Geschlecht ist oft anders als das deutsche."],
 ["Was heißt „magna urbs“?","eine große Stadt",["ein großer König","viele Städte","der Stadt"],"urbs ist weiblich, daher magna."],
 ["Welche Form passt: … rex (der gute König)?","bonus",["bona","bonum","boni"],"rex ist männlich, Nominativ Singular."],
 ["Welche Form passt: … nomen (ein schöner Name)?","pulchrum",["pulcher","pulchra","pulchros"],"nomen ist sächlich."],
 ["Welche Form passt: … matrem (die gute Mutter, Akkusativ)?","bonam",["bonem","bonum","bona"],"Fall, Zahl und Geschlecht stimmen überein, die Endung muss nicht gleich aussehen."],
 ["Worin stimmt das Adjektiv mit seinem Nomen überein?","Fall, Zahl und Geschlecht",["nur im Fall","nur im Geschlecht","in der Zahl der Buchstaben"],"Das nennt man KNG-Kongruenz: Kasus, Numerus, Genus."],
 ["Übersetze: „Rex milites laudat.“","Der König lobt die Soldaten.",["Die Soldaten loben den König.","Der König lobt den Soldaten.","Die Könige loben die Soldaten."],"laudat ist Singular, also ist rex das Subjekt."],
 ["Übersetze: „Milites regem vident.“","Die Soldaten sehen den König.",["Der König sieht die Soldaten.","Der Soldat sieht den König.","Die Soldaten sehen die Könige."],"regem = Akkusativ Singular."],
 ["Was heißt „vox patris“?","die Stimme des Vaters",["der Vater ruft","dem Vater die Stimme","die Stimmen der Väter"],"patris = Genitiv Singular."],
 ["Was heißt „nomina regum“?","die Namen der Könige",["der Name des Königs","die Könige mit Namen","den Namen des Königs"],"regum = Genitiv Plural."]
];
const LQ7_VERG = [
 ["Woran erkennst du das Imperfekt?","an -ba-",["an -v-","an -bi-","an -re"],"lauda-ba-m = ich lobte."],
 ["Was heißt „erat“?","er/sie/es war",["er/sie/es ist","sie waren","ich war"],"eram, eras, erat, eramus, eratis, erant."],
 ["Was heißt „fui“?","ich bin gewesen",["ich war einmal weg","du bist gewesen","ich werde sein"],"fui ist das Perfekt von esse."],
 ["Was heißt „erant“?","sie waren",["sie sind","er war","wir waren"],"-nt = sie (Plural)."],
 ["Welche Endung hat die 1. Person Singular im Perfekt?","-i",["-o","-m","-it"],"laudavi = ich habe gelobt."],
 ["Wie heißt das Perfekt von videre (ich habe gesehen)?","vidi",["videvi","vidui","visi"],"Viele wichtige Verben haben ein eigenes Perfekt, das man mitlernt."],
 ["Wie heißt das Perfekt von mittere (ich habe geschickt)?","misi",["mittivi","mitti","mittui"],"mittere, mitto, misi."],
 ["Wie heißt das Perfekt von scribere (ich habe geschrieben)?","scripsi",["scribivi","scribui","scribi"],"scribere, scribo, scripsi."],
 ["Was sagte Caesar der Überlieferung nach: „Veni, vidi, vici“?","Ich kam, ich sah, ich siegte.",["Komm, sieh und siege!","Ich komme, ich sehe, ich siege.","Er kam, er sah, er siegte."],"Dreimal die 1. Person Singular im Perfekt."],
 ["Welche Zeit erzählt, was einmal passiert und abgeschlossen ist?","Perfekt",["Imperfekt","Präsens","Futur"],"Das Imperfekt beschreibt Zustände, Gewohnheiten und den Hintergrund."],
 ["Welche Zeit beschreibt eine Gewohnheit in der Vergangenheit?","Imperfekt",["Perfekt","Präsens","Futur"],"Cottidie laborabat = Er arbeitete täglich."],
 ["Übersetze: „Servi in villa laborabant.“","Die Sklaven arbeiteten im Landhaus.",["Die Sklaven arbeiten im Landhaus.","Der Sklave arbeitete im Landhaus.","Die Sklaven werden im Landhaus arbeiten."],"-ba- = Imperfekt, -nt = Plural."],
 ["Übersetze: „Subito dominus servum vocavit.“","Plötzlich rief der Herr den Sklaven.",["Plötzlich rief der Sklave den Herrn.","Oft ruft der Herr den Sklaven.","Plötzlich riefen die Herren den Sklaven."],"subito = plötzlich, vocavit = Perfekt."]
];
const LQ7_WORT = [
 ["Welches lateinische Wort steckt in „Aquarium“?","aqua (Wasser)",["ara (Altar)","aquila (Adler)","arca (Kiste)"],"aqua = Wasser."],
 ["Welches lateinische Wort steckt in „Familie“?","familia",["fama","femina","fabula"],"familia war in Rom die ganze Hausgemeinschaft."],
 ["Welches lateinische Wort steckt in „Labor“?","laborare (arbeiten)",["laudare (loben)","lavare (waschen)","legere (lesen)"],"Im Labor wird gearbeitet."],
 ["Welches lateinische Wort steckt in „Pazifik“?","pax, pacis (Friede)",["pater (Vater)","piscis (Fisch)","portus (Hafen)"],"Pazifischer Ozean = friedlicher Ozean."],
 ["Welches lateinische Wort steckt im englischen „library“?","liber (Buch)",["libertas (Freiheit)","littera (Buchstabe)","lex (Gesetz)"],"liber, libri = das Buch."],
 ["Was heißt „carpe diem“?","Nutze (pflücke) den Tag!",["Guten Tag!","Der Tag ist lang.","Tag für Tag."],"Ein Vers des Dichters Horaz."]
];
const LQ7_ALLTAG = [
 ["Wie hieß das Kleidungsstück, das nur römische Bürger tragen durften?","Toga",["Tunika","Sandale","Stola"],"Darunter trug man eine Tunika. Die Stola trugen verheiratete Frauen."],
 ["Wie heißt der zentrale Raum eines römischen Stadthauses?","Atrium",["Forum","Circus","Taberna"],"In der Mitte war ein Becken für Regenwasser, das Impluvium."],
 ["Wie hieß das Speisezimmer?","Triclinium",["Culina","Cubiculum","Atrium"],"Benannt nach den drei Liegen (klinai), auf denen man beim Essen lag."],
 ["Was ist die Culina?","die Küche",["das Schlafzimmer","der Garten","das Bad"],"cubiculum ist das Schlafzimmer."],
 ["Wie wohnten die meisten Menschen in der Stadt Rom?","in mehrstöckigen Mietshäusern (insulae)",["in Villen mit Garten","in Zelten","in Burgen"],"insula heißt Insel und auch Mietshaus."],
 ["Wer hatte in der römischen familia die Macht?","der pater familias",["die älteste Tochter","der Lehrer","der Koch"],"Der pater familias entschied über alle im Haus."],
 ["Wer gehörte zur römischen „familia“?","Eltern, Kinder und auch die Sklaven des Hauses",["nur Eltern und Kinder","nur die Männer","nur die Großeltern"],"Das Wort meint die ganze Hausgemeinschaft."],
 ["Wie wurde man in Rom zum Sklaven?","zum Beispiel als Kriegsgefangener oder durch Geburt",["durch eine Prüfung","durch Wahl","wenn man Latein konnte"],"Sklaven waren rechtlich Eigentum. Manche wurden freigelassen."],
 ["Wie heißt ein freigelassener Sklave?","libertus",["liber","dominus","consul"],"Freigelassene konnten auch reich werden."],
 ["Was war das Forum Romanum?","der Platz für Politik, Gericht und Handel",["ein Badehaus","eine Rennbahn","ein Theaterstück"],"Dort standen Tempel, Gerichtshallen und die Rednertribüne."],
 ["Was machte man in den Thermen?","baden, Sport treiben, Freunde treffen",["Rennen fahren","Götter wählen","Getreide lagern"],"Es gab ein Kaltbad, ein lauwarmes und ein heißes Bad."],
 ["Wie hieß das heiße Bad in den Thermen?","Caldarium",["Frigidarium","Tepidarium","Atrium"],"frigidus = kalt, tepidus = lauwarm, calidus = heiß."],
 ["Womit wurden die Fußböden der Thermen geheizt?","mit heißer Luft unter dem Boden (Hypokaustum)",["mit Strom","mit Öfen im Zimmer","gar nicht"],"Die erste Fußbodenheizung."],
 ["Was fand im Circus Maximus statt?","Wagenrennen",["Gladiatorenkämpfe unter Wasser","Gerichtsverhandlungen","Schulunterricht"],"Er war die größte Rennbahn Roms."],
 ["Wo kämpften in Rom Gladiatoren vor bis zu 50.000 Menschen?","im Kolosseum",["im Pantheon","im Circus Maximus","in den Thermen"],"Es heißt eigentlich Amphitheatrum Flavium."],
 ["Womit brachten die Römer frisches Wasser in die Stadt?","mit Aquädukten",["mit Pumpen aus Strom","mit Windrädern","nur mit Schiffen"],"aqua = Wasser, ducere = führen."],
 ["Worauf schrieben römische Schulkinder?","auf Wachstafeln",["auf Papierhefte","auf Tablets","auf Seide"],"Geschrieben wurde mit dem stilus, einem spitzen Griffel."],
 ["Wer brachte oft die Kinder reicher Familien zur Schule?","ein Sklave, der paedagogus",["der Konsul","ein Gladiator","der Kaiser"],"Davon kommt unser Wort Pädagoge."],
 ["Was bekamen römische Buben als Schutz-Amulett?","die Bulla",["die Toga","den Stilus","das Zepter"],"Sie legten sie ab, wenn sie erwachsen wurden."],
 ["Welche Stadt wurde 79 n. Chr. vom Vesuv verschüttet?","Pompeji",["Rom","Karthago","Athen"],"Deshalb wissen wir so viel über den Alltag der Römer."],
 ["Was aßen einfache Leute in Rom oft?","Getreidebrei und Brot",["Erdäpfel und Paradeiser","Nudeln mit Mais","Schokolade"],"Erdäpfel, Paradeiser und Mais kamen erst nach 1492 nach Europa."],
 ["Was bedeutet „panem et circenses“?","Brot und Spiele",["Friede und Freude","Feuer und Wasser","Tag und Nacht"],"So beschrieb der Dichter Juvenal, was das Volk zufrieden hält."],
 ["Bei welchem Fest im Dezember bedienten die Herren ihre Sklaven?","Saturnalien",["Olympische Spiele","Iden des März","Lupercalia"],"An den Saturnalien schenkte man sich auch Kleinigkeiten."]
];
const LQ7_MYTHEN = [
 ["Wer war der höchste Gott der Römer?","Jupiter",["Mars","Merkur","Vulkan"],"Bei den Griechen heißt er Zeus."],
 ["Wie hieß die Frau Jupiters?","Juno",["Venus","Diana","Minerva"],"Griechisch: Hera. Sie schützte die Ehe."],
 ["Wer war der Gott des Krieges?","Mars",["Apollo","Neptun","Bacchus"],"Nach ihm ist der Monat März benannt."],
 ["Wer war die Göttin der Liebe?","Venus",["Juno","Vesta","Diana"],"Griechisch: Aphrodite."],
 ["Wer war der Gott des Meeres?","Neptun",["Pluto","Vulkan","Merkur"],"Griechisch: Poseidon. Sein Zeichen ist der Dreizack."],
 ["Wer war der Götterbote mit den Flügelschuhen?","Merkur",["Mars","Apollo","Jupiter"],"Er war auch Gott der Händler und Diebe."],
 ["Welche Göttin steht für Weisheit und Handwerk?","Minerva",["Venus","Vesta","Ceres"],"Griechisch: Athene."],
 ["Wie heißt der griechische Gott, der Jupiter entspricht?","Zeus",["Ares","Hermes","Hades"],"Die Römer setzten viele ihrer Götter mit griechischen gleich."],
 ["Wer herrscht in der Unterwelt?","Pluto",["Neptun","Apollo","Vulkan"],"Griechisch: Hades."],
 ["Wer war der Gott der Schmiede und des Feuers?","Vulkan",["Mars","Merkur","Bacchus"],"Nach ihm sind die Vulkane benannt."],
 ["Welche Göttin war für die Jagd zuständig?","Diana",["Juno","Ceres","Minerva"],"Griechisch: Artemis, die Schwester des Apollo."],
 ["Welches Tier säugte der Sage nach Romulus und Remus?","eine Wölfin",["eine Bärin","eine Ziege","eine Löwin"],"Die Wölfin ist bis heute das Zeichen Roms."],
 ["Wann wurde Rom der Sage nach gegründet?","753 v. Chr.",["333 v. Chr.","44 v. Chr.","476 n. Chr."],"Merkspruch: „Sieben-fünf-drei – Rom schlüpft aus dem Ei.“"],
 ["Wer war der Sage nach der erste König Roms?","Romulus",["Remus","Aeneas","Caesar"],"Romulus soll seinen Bruder Remus im Streit getötet haben."],
 ["Aus welcher Stadt floh Aeneas?","Troja",["Athen","Karthago","Sparta"],"Er trug seinen alten Vater Anchises auf den Schultern."],
 ["Wer dichtete die Geschichte des Aeneas (Aeneis)?","Vergil",["Homer","Caesar","Cicero"],"Homer dichtete die Ilias und die Odyssee."],
 ["Mit welcher List eroberten die Griechen Troja?","mit einem hölzernen Pferd",["mit einem Tunnel","mit einem falschen König","mit vergiftetem Wein"],"Die Idee hatte Odysseus (lateinisch Ulixes)."],
 ["Wegen welcher Frau begann der Sage nach der Trojanische Krieg?","Helena",["Penelope","Dido","Kassandra"],"Paris entführte sie nach Troja."],
 ["Welcher Königin von Karthago begegnet Aeneas?","Dido",["Helena","Kleopatra","Livia"],"Er verlässt sie, weil die Götter ihn nach Italien schicken."],
 ["Wer war der Held mit den zwölf schweren Aufgaben?","Herkules",["Odysseus","Achill","Paris"],"Griechisch: Herakles."],
 ["Was passierte Ikarus?","Er flog zu nah an die Sonne und stürzte ab.",["Er wurde zum Hirsch.","Er baute Rom.","Er besiegte den Minotaurus."],"Sein Vater Daedalus hatte Flügel aus Federn und Wachs gebaut."],
 ["Bei welchem König wurde alles zu Gold, was er berührte?","König Midas",["König Romulus","König Priamos","König Minos"],"Sogar sein Essen wurde zu Gold."],
 ["Welche Wochentage sind im Französischen nach römischen Göttern benannt?","mardi (Mars) und mercredi (Merkur)",["dimanche und samedi","nur dimanche","keine"],"mardi = Dienstag, mercredi = Mittwoch."]
];

LATEIN("4 Wochenstunden (Richtwert)", [
 LT("start","Salve! Latein entdecken",["Woher Latein kommt und wo es heute noch steckt","Aussprache und Begrüßung","Römische Zahlen","Wie ein lateinischer Satz gebaut ist"],"Einen Tag lang Wörter sammeln, die aus dem Latein kommen (z. B. Fenster, Familie, Video).",LQ7_START),
 LT("nomen","Nomen: a- und o-Deklination",["Die Fälle und ihre Fragen","Endungen der a-Deklination (puella)","Endungen der o-Deklination (amicus, templum)","Subjekt und Objekt an der Endung erkennen"],"Die Endungen laut aufsagen wie ein Gedicht: a, ae, ae, am, a …",LQ7_NOMEN,[gLatForm(LAT_A),gLatForm(LAT_O),gLatForm(LAT_O),gLatBest(LAT_A),gLatBest(LAT_O)]),
 LT("verb","Verben im Präsens",["Die Personalendungen -o, -s, -t, -mus, -tis, -nt","a-, e-, i- und konsonantische Konjugation","esse (sein)","Befehle geben (Imperativ)"],"Mit einem Würfel üben: 1 = ich, 2 = du … und die passende Form sagen.",LQ7_VERB,[gLatDe(["pr"]),gLatDe(["pr"]),gDeLat(["pr"]),gDeLat(["pr"]),gLatDe(["pr"])]),
 LT("praep","Präpositionen und Ablativ",["Präpositionen mit Akkusativ (ad, per, post …)","Präpositionen mit Ablativ (cum, ex, sine …)","in: wo oder wohin?","Ablativ des Mittels: womit?"],"Mit einem Kuscheltier und einer Schachtel nachspielen: in, ex, ante, post.",LQ7_PRAEP),
 LT("dritte","3. Deklination und Adjektive",["Stamm am Genitiv erkennen (rex, regis)","Endungen der 3. Deklination","Neutra wie nomen und corpus","Adjektive anpassen (Fall, Zahl, Geschlecht)"],"Wörter immer mit Genitiv und Geschlecht lernen: miles, militis, m.",LQ7_DRITTE,[gLatForm(LAT_K),gLatForm(LAT_K),gLatForm(LAT_K),gLatBest(LAT_K),gLatBest(LAT_K)]),
 LT("vergangen","Imperfekt und Perfekt",["Imperfekt mit -ba-","Perfekt und seine Endungen","eram und fui","Welche Zeit wofür?"],"Zu jedem neuen Verb gleich die Perfektform mitlernen (z. B. mittere, mitto, misi).",LQ7_VERG,[gLatDe(["pr","im"]),gLatDe(["pr","pf"]),gDeLat(["im"]),gDeLat(["pf"]),gLatZeit(["pr","im","pf"])]),
 LT("wortschatz","Wortschatz 1",["Die wichtigsten Nomen","Die wichtigsten Verben","Adjektive und kleine Wörter","Wörter in Fremdwörtern wiedererkennen"],"Jeden Tag 5 bis 8 Wörter mit Lernkärtchen, die alten immer mitwiederholen.",LQ7_WORT,[gVok(LV7_N),gVokL(LV7_N),gVok(LV7_K),gVokL(LV7_K),gVok(LV7_V),gVokL(LV7_V),gVok(LV7_A),gVok(LV7_K2),gVokL(LV7_K2)]),
 LT("alltag","Leben im alten Rom",["Familie und Sklaven","Wohnen: domus und insula","Forum, Thermen, Circus","Schule, Essen, Feste"],"Einen Tag eines römischen Kindes aufschreiben: aufstehen, Schule, Thermen, Abendessen.",LQ7_ALLTAG),
 LT("mythen","Götter und Sagen",["Die wichtigsten Götter und ihre griechischen Namen","Troja und Aeneas","Romulus und Remus","Herkules, Ikarus, Midas"],"Eine Sage als Bildgeschichte mit sechs Bildern zeichnen.",LQ7_MYTHEN)
]);

/* ================= LERNSTOFF ================= */
Object.assign(window.LERN, {
"latein.start": `
<h4>Woher kommt Latein?</h4>
<p>Latein war die Sprache der Menschen in <b>Latium</b>, der Gegend um Rom. Mit dem Römischen Reich kam es in große Teile Europas. Aus dem gesprochenen Latein entstanden die <b>romanischen Sprachen</b>: Italienisch, Spanisch, Portugiesisch, Französisch und Rumänisch.</p>
<h4>Latein ist überall</h4>
<p>Die Römer brachten neue Dinge zu uns, und die Wörter dafür gleich mit.</p>
<table><tr><th>Latein</th><th>Deutsch</th><th>Englisch</th></tr>
<tr><td>fenestra</td><td>Fenster</td><td>–</td></tr><tr><td>murus</td><td>Mauer</td><td>–</td></tr>
<tr><td>strata (via)</td><td>Straße</td><td>street</td></tr><tr><td>familia</td><td>Familie</td><td>family</td></tr>
<tr><td>schola</td><td>Schule</td><td>school</td></tr></table>
<h4>Aussprache</h4>
<ul><li>Man spricht fast alles so, wie man es schreibt.</li>
<li>Das <b>c</b> sprach man zur Zeit Caesars wie <b>k</b>: Caesar klang wie „Kaisar“. In vielen Schulen spricht man c vor e und i auch wie z. Beides ist in Ordnung, frag nach, was bei euch gilt.</li>
<li>Vokale können lang oder kurz sein. In Büchern steht über langen Vokalen manchmal ein Strich: ā.</li></ul>
<h4>So ist ein Satz gebaut</h4>
<p>Latein hat <b>keine Artikel</b>, und das Verb steht meist <b>am Ende</b>.</p>
<div class="bsp"><b>Marcus amicum vocat.</b><br>Marcus – den Freund – ruft → Marcus ruft den Freund.</div>
<div class="merk">Nicht die Reihenfolge der Wörter sagt dir, wer was tut, sondern die <b>Endung</b>.</div>
<h4>Römische Zahlen</h4>
<table><tr><th>Zeichen</th><th>Wert</th></tr>${[["I",1],["V",5],["X",10],["L",50],["C",100],["D",500],["M",1000]].map(x => "<tr><td><b>"+x[0]+"</b></td><td>"+x[1]+"</td></tr>").join("")}</table>
<p>Kleinere Zahl <b>rechts</b>: dazuzählen (VI = 6). Kleinere Zahl <b>links</b>: abziehen (IV = 4).</p>
<h4>Erste Sätze zum Sprechen</h4>
<table><tr><th>Latein</th><th>Deutsch</th></tr><tr><td>Salve! / Salvete!</td><td>Hallo! (zu einem / zu mehreren)</td></tr>
<tr><td>Quis es?</td><td>Wer bist du?</td></tr><tr><td>Marcus sum.</td><td>Ich bin Marcus.</td></tr>
<tr><td>Gratias ago.</td><td>Danke.</td></tr><tr><td>Vale! / Valete!</td><td>Tschüss! (zu einem / zu mehreren)</td></tr></table>`,

"latein.nomen": `
<h4>Warum Fälle so wichtig sind</h4>
<p>Im Deutschen zeigt oft der Artikel den Fall: <b>der</b> Freund, <b>den</b> Freund. Latein hat keine Artikel. Dort zeigt es die <b>Endung</b>: amic<b>us</b>, amic<b>um</b>.</p>
<table><tr><th>Fall</th><th>Frage</th><th>Aufgabe im Satz</th></tr>
<tr><td>Nominativ</td><td>Wer oder was?</td><td>Subjekt</td></tr><tr><td>Genitiv</td><td>Wessen?</td><td>Besitzer</td></tr>
<tr><td>Dativ</td><td>Wem?</td><td>Empfänger</td></tr><tr><td>Akkusativ</td><td>Wen oder was?</td><td>direktes Objekt</td></tr>
<tr><td>Ablativ</td><td>Womit? Wo? Wann?</td><td>Umstände</td></tr></table>
<p>Den <b>Vokativ</b> braucht man beim Anreden. Er ist fast immer gleich wie der Nominativ, nur Wörter auf -us bekommen -e: Marcus → <b>Marce!</b></p>
<h4>a-Deklination: puella (das Mädchen)</h4>
<p>Wörter auf -a sind fast immer weiblich.</p>${latTab(LAT_A[0])}
<h4>o-Deklination: amicus (der Freund)</h4>
<p>Wörter auf -us (und einige auf -er wie puer, magister) sind fast immer männlich.</p>${latTab(LAT_O[0])}
<h4>o-Deklination Neutrum: templum (der Tempel)</h4>${latTab(LAT_O[7])}
<div class="merk">Bei allen Neutra sind Nominativ und Akkusativ gleich, im Plural enden beide auf <b>-a</b>.</div>
<h4>So übersetzt du Schritt für Schritt</h4>
<ol><li><b>Verb</b> suchen (meist am Ende): Wer tut etwas, einer oder mehrere?</li>
<li><b>Subjekt</b> suchen: Welches Wort steht im Nominativ?</li>
<li><b>Objekt</b> suchen: Welches Wort steht im Akkusativ?</li>
<li>Den Rest dazugeben.</li></ol>
<div class="bsp"><b>Amicum puella vocat.</b><br>1. vocat = ruft (einer) &nbsp; 2. puella = das Mädchen &nbsp; 3. amicum = den Freund<br>→ Das Mädchen ruft den Freund.</div>
<div class="achtung">Manche Endungen sind mehrdeutig: puellae kann „des Mädchens“, „dem Mädchen“ oder „die Mädchen“ heißen. Dann hilft das Verb: puellae voca<b>nt</b> = die Mädchen rufen.</div>`,

"latein.verb": `
<h4>Die Endung sagt, wer es tut</h4>
<p>Latein braucht kein Wort für „ich“ oder „du“. Die Person steckt in der Endung.</p>
<table><tr><th>Endung</th><th>Person</th><th>Beispiel</th></tr><tr><td>-o (-m)</td><td>ich</td><td>laudo</td></tr><tr><td>-s</td><td>du</td><td>laudas</td></tr>
<tr><td>-t</td><td>er/sie/es</td><td>laudat</td></tr><tr><td>-mus</td><td>wir</td><td>laudamus</td></tr><tr><td>-tis</td><td>ihr</td><td>laudatis</td></tr><tr><td>-nt</td><td>sie (Plural)</td><td>laudant</td></tr></table>
<h4>Vier Gruppen (Konjugationen)</h4>
<p>Der letzte Buchstabe des Stammes gibt der Gruppe ihren Namen.</p>
${[["a: loben","laudare","e: sehen","videre"],["i: hören","audire","k: schicken","mittere"]].map(g => "<table><tr><th>Person</th><th>"+g[0]+"</th><th>"+g[2]+"</th></tr>"+LAT_PERS.map((p,i) => "<tr><td>"+p+"</td><td>"+latVerb(latV(g[1]),"pr")[i]+"</td><td>"+latVerb(latV(g[3]),"pr")[i]+"</td></tr>").join("")+"</table>").join("")}
<div class="merk">Bei der konsonantischen Gruppe hilft ein <b>i</b> beim Sprechen: mitt-<b>i</b>-t. Bei „sie“ ist es ein <b>u</b>: mitt-<b>u</b>-nt.</div>
<h4>esse: sein</h4>
<table><tr><td>sum</td><td>ich bin</td><td>sumus</td><td>wir sind</td></tr><tr><td>es</td><td>du bist</td><td>estis</td><td>ihr seid</td></tr><tr><td>est</td><td>er/sie/es ist</td><td>sunt</td><td>sie sind</td></tr></table>
<h4>Befehle geben (Imperativ)</h4>
<table><tr><th>zu einem</th><th>zu mehreren</th><th>Deutsch</th></tr><tr><td>Lauda!</td><td>Laudate!</td><td>Lobe! / Lobt!</td></tr><tr><td>Vide!</td><td>Videte!</td><td>Sieh! / Seht!</td></tr><tr><td>Audi!</td><td>Audite!</td><td>Hör! / Hört!</td></tr><tr><td>Mitte!</td><td>Mittite!</td><td>Schick! / Schickt!</td></tr></table>
<div class="tipp">Kurze Ausnahmen zum Merken: <b>dic!</b> (sag!), <b>duc!</b> (führe!), <b>fac!</b> (mach!).</div>`,

"latein.praep": `
<h4>Präpositionen bestimmen den Fall</h4>
<p>Nach einer Präposition steht im Latein entweder der <b>Akkusativ</b> oder der <b>Ablativ</b>.</p>
<table><tr><th>mit Akkusativ</th><th>Deutsch</th></tr><tr><td>ad portam</td><td>zum Tor, beim Tor</td></tr><tr><td>ante portam</td><td>vor dem Tor</td></tr><tr><td>post bellum</td><td>nach dem Krieg</td></tr><tr><td>per silvam</td><td>durch den Wald</td></tr><tr><td>inter amicos</td><td>unter Freunden</td></tr></table>
<table><tr><th>mit Ablativ</th><th>Deutsch</th></tr><tr><td>cum amico</td><td>mit dem Freund</td></tr><tr><td>sine amico</td><td>ohne den Freund</td></tr><tr><td>e(x) villa</td><td>aus dem Landhaus</td></tr><tr><td>a(b) amico</td><td>vom Freund (her)</td></tr><tr><td>de monte</td><td>vom Berg herab</td></tr></table>
<h4>in: wo oder wohin?</h4>
<div class="merk"><b>Wo?</b> in + Ablativ: in silv<b>a</b> = im Wald<br><b>Wohin?</b> in + Akkusativ: in silv<b>am</b> = in den Wald</div>
<p>Im Deutschen ist es ähnlich: im Garten (Dativ) und in den Garten (Akkusativ).</p>
<h4>Der Ablativ ohne Präposition</h4>
<p>Der Ablativ kann allein stehen. Dann musst du im Deutschen ein passendes Wort ergänzen.</p>
<table><tr><th>Frage</th><th>Latein</th><th>Deutsch</th></tr><tr><td>Womit?</td><td>gladio pugnat</td><td>Er kämpft mit dem Schwert.</td></tr><tr><td>Wann?</td><td>prima hora</td><td>in der ersten Stunde</td></tr></table>
<div class="achtung">„Mit einem Freund“ heißt <b>cum</b> amico (Begleitung). „Mit dem Schwert“ heißt nur gladio (Werkzeug), ohne cum.</div>`,

"latein.dritte": `
<h4>Der Trick mit dem Genitiv</h4>
<p>In der 3. Deklination sieht der Nominativ oft anders aus als der Rest: <b>rex</b>, aber <b>reg</b>is, <b>reg</b>em. Darum lernt man immer den Genitiv mit. Streich das -is weg, und du hast den Stamm.</p>
<div class="bsp">miles, militis → Stamm <b>milit-</b><br>homo, hominis → Stamm <b>homin-</b></div>
<h4>rex, regis (der König)</h4>${latTab(LAT_K[0])}
<h4>Neutrum: nomen, nominis (der Name)</h4>${latTab(LAT_K[9])}
<p>Auch hier gilt: Bei Neutra sind Nominativ und Akkusativ gleich, im Plural auf -a.</p>
<div class="tipp">Einige Wörter wie <b>urbs</b> (Stadt) haben im Genitiv Plural -ium: urb<b>ium</b>.</div>
<h4>Adjektive passen sich an</h4>
<p>Ein Adjektiv richtet sich nach seinem Nomen in <b>Fall, Zahl und Geschlecht</b>. Adjektive wie bonus, bona, bonum haben die Endungen von amicus, puella und templum.</p>
<table><tr><th>männlich</th><th>weiblich</th><th>sächlich</th></tr><tr><td>rex bon<b>us</b></td><td>mater bon<b>a</b></td><td>nomen bon<b>um</b></td></tr><tr><td>regem bon<b>um</b></td><td>matrem bon<b>am</b></td><td>nomen bon<b>um</b></td></tr></table>
<div class="achtung">Die Endungen müssen <b>nicht gleich aussehen</b>: matrem bonam gehört zusammen, weil beides Akkusativ Singular weiblich ist.</div>`,

"latein.vergangen": `
<h4>Imperfekt: das -ba- macht die Vergangenheit</h4>
<p>Stamm + <b>ba</b> + Endung: lauda-<b>ba</b>-t = er lobte.</p>${latVTab(latV("laudare"),["im","pf"])}
<h4>Perfekt: eigene Endungen</h4>
<p>Das Perfekt hat einen eigenen Stamm und eigene Endungen: <b>-i, -isti, -it, -imus, -istis, -erunt</b>. Den Stamm muss man bei vielen Verben mitlernen.</p>
<table><tr><th>Nennform</th><th>Perfekt (ich …)</th><th>Deutsch</th></tr><tr><td>laudare</td><td>laudavi</td><td>gelobt</td></tr><tr><td>monere</td><td>monui</td><td>gemahnt</td></tr><tr><td>videre</td><td>vidi</td><td>gesehen</td></tr><tr><td>mittere</td><td>misi</td><td>geschickt</td></tr><tr><td>scribere</td><td>scripsi</td><td>geschrieben</td></tr><tr><td>dicere</td><td>dixi</td><td>gesagt</td></tr><tr><td>venire</td><td>veni</td><td>gekommen</td></tr></table>
<h4>esse in der Vergangenheit</h4>
<table><tr><th>Person</th><th>Imperfekt</th><th>Perfekt</th></tr><tr><td>ich</td><td>eram</td><td>fui</td></tr><tr><td>du</td><td>eras</td><td>fuisti</td></tr><tr><td>er/sie/es</td><td>erat</td><td>fuit</td></tr><tr><td>wir</td><td>eramus</td><td>fuimus</td></tr><tr><td>ihr</td><td>eratis</td><td>fuistis</td></tr><tr><td>sie (Plural)</td><td>erant</td><td>fuerunt</td></tr></table>
<h4>Welche Zeit wofür?</h4>
<div class="merk"><b>Imperfekt</b>: Hintergrund, Zustand, Gewohnheit (Was war gerade?)<br><b>Perfekt</b>: einzelne, abgeschlossene Handlung (Was passierte dann?)</div>
<div class="bsp"><b>Servi in horto laborabant. Subito dominus vocavit.</b><br>Die Sklaven arbeiteten im Garten (Hintergrund). Plötzlich rief der Herr (Ereignis).</div>
<p>Im Deutschen kannst du für beide die Mitvergangenheit nehmen, wenn du eine Geschichte erzählst.</p>`,

"latein.wortschatz": `
<h4>So lernst du Vokabeln am besten</h4>
<ul><li>Wenige auf einmal: 5 bis 8 am Tag.</li><li>Nomen mit Genitiv und Geschlecht: rex, regis, m.</li><li>Verben mit Perfekt: mittere, mitto, misi.</li><li>Such ein Fremdwort dazu: <b>port</b>are → trans<b>port</b>ieren.</li></ul>
<h4>Nomen der a- und o-Deklination</h4>${latVok(LV7_N)}
<h4>Nomen der 3. Deklination</h4>${latVok(LV7_K)}
<h4>Verben</h4>${latVok(LV7_V)}
<h4>Adjektive</h4>${latVok(LV7_A)}
<h4>Kleine Wörter</h4>${latVok(LV7_K2)}
<h4>Wörter wiedererkennen</h4>
<table><tr><th>Latein</th><th>steckt in</th></tr><tr><td>aqua (Wasser)</td><td>Aquarium, Aquädukt</td></tr><tr><td>laborare (arbeiten)</td><td>Labor</td></tr><tr><td>liber (Buch)</td><td>englisch: library</td></tr><tr><td>pax, pacis (Friede)</td><td>Pazifik, englisch: peace</td></tr><tr><td>navis (Schiff)</td><td>Navigation</td></tr></table>`,

"latein.alltag": `
<h4>Die familia</h4>
<p>Zur <b>familia</b> gehörten Eltern, Kinder und auch die <b>Sklaven</b> des Hauses. Der <b>pater familias</b> entschied über alle. Sklaven waren rechtlich Eigentum: Kriegsgefangene, Verschleppte oder Kinder von Sklavinnen. Manche wurden freigelassen und hießen dann <b>liberti</b>.</p>
<h4>Wohnen</h4>
<p>Reiche Familien hatten ein Stadthaus (<b>domus</b>) und oft ein Landhaus (<b>villa</b>). Die meisten Menschen in Rom wohnten aber eng in mehrstöckigen Mietshäusern, den <b>insulae</b>.</p>
<div class="fig" data-g="domus">So war ein Stadthaus oft aufgebaut (vereinfacht): vorne Läden (Taberna), in der Mitte das Atrium mit dem Regenwasser-Becken (Impluvium), hinten der Garten.</div>
<table><tr><th>Raum</th><th>Wofür?</th></tr><tr><td>Atrium</td><td>Empfangsraum</td></tr><tr><td>Tablinum</td><td>Arbeitszimmer des Hausherrn</td></tr><tr><td>Triclinium</td><td>Speisezimmer</td></tr><tr><td>Culina</td><td>Küche</td></tr><tr><td>Cubiculum</td><td>Schlafzimmer</td></tr></table>
<h4>In der Stadt unterwegs</h4>
<ul><li><b>Forum Romanum</b>: Politik, Gericht, Tempel, Handel.</li><li><b>Thermen</b>: baden, Sport, Freunde treffen. Kaltbad (Frigidarium), Warmbad (Tepidarium), Heißbad (Caldarium).</li><li><b>Circus Maximus</b>: Wagenrennen.</li><li><b>Kolosseum</b>: Gladiatorenkämpfe und Tierhetzen, oft tödlich.</li><li><b>Aquädukte</b> brachten frisches Wasser in die Stadt.</li></ul>
<h4>Schule und Kleidung</h4>
<p>Kinder schrieben mit dem <b>stilus</b> auf Wachstafeln. In reichen Familien begleitete sie ein Sklave, der <b>paedagogus</b>. Man trug eine <b>Tunika</b>, Bürger zu besonderen Anlässen darüber die <b>Toga</b>.</p>
<h4>Pompeji</h4>
<p>79 n. Chr. verschüttete der Vesuv die Stadt <b>Pompeji</b>. Häuser, Bilder und sogar Brote blieben unter der Asche erhalten. Darum wissen wir so viel über den Alltag.</p>`,

"latein.mythen": `
<h4>Die wichtigsten Götter</h4>
<p>Die Römer setzten viele ihrer Götter mit den griechischen gleich.</p>
<table><tr><th>Römisch</th><th>Griechisch</th><th>Zuständig für</th></tr><tr><td>Jupiter</td><td>Zeus</td><td>Himmel, Blitz, König der Götter</td></tr><tr><td>Juno</td><td>Hera</td><td>Ehe</td></tr><tr><td>Neptun</td><td>Poseidon</td><td>Meer</td></tr><tr><td>Pluto</td><td>Hades</td><td>Unterwelt</td></tr><tr><td>Minerva</td><td>Athene</td><td>Weisheit, Handwerk</td></tr><tr><td>Mars</td><td>Ares</td><td>Krieg</td></tr><tr><td>Venus</td><td>Aphrodite</td><td>Liebe</td></tr><tr><td>Merkur</td><td>Hermes</td><td>Götterbote, Handel</td></tr><tr><td>Diana</td><td>Artemis</td><td>Jagd</td></tr><tr><td>Apollo</td><td>Apollon</td><td>Musik, Licht, Weissagung</td></tr><tr><td>Vulkan</td><td>Hephaistos</td><td>Feuer, Schmiede</td></tr></table>
<h4>Der Kampf um Troja</h4>
<p>Der Prinz Paris entführt die schöne Helena nach Troja. Die Griechen belagern die Stadt zehn Jahre lang. Dann hat Odysseus eine Idee: ein riesiges <b>Holzpferd</b>, in dem sich Krieger verstecken. Die Trojaner ziehen es selbst in die Stadt.</p>
<h4>Aeneas</h4>
<p>Der Trojaner <b>Aeneas</b> flieht mit seinem Vater Anchises und seinem Sohn. Nach langer Irrfahrt und einer Zeit bei Königin <b>Dido</b> in Karthago kommt er nach Italien. Seine Nachkommen sollen Rom gegründet haben. Das erzählt der Dichter <b>Vergil</b> in der Aeneis.</p>
<h4>Romulus und Remus</h4>
<p>Die Zwillinge werden am Tiber ausgesetzt, und eine <b>Wölfin</b> säugt sie. Als Erwachsene gründen sie eine Stadt und streiten. Romulus tötet Remus und wird der erste König: <b>753 v. Chr.</b> („Sieben-fünf-drei – Rom schlüpft aus dem Ei“).</p>
<h4>Drei kurze Sagen</h4>
<ul><li><b>Daedalus und Ikarus</b>: Flucht mit Flügeln aus Wachs. Ikarus fliegt zu nah an die Sonne.</li><li><b>König Midas</b>: Alles, was er berührt, wird Gold, auch sein Essen.</li><li><b>Herkules</b>: Er muss zwölf fast unmögliche Aufgaben lösen.</li></ul>
<div class="tipp">Sagen sind keine Geschichtsschreibung. Aber sie zeigen, wie die Römer sich selbst sehen wollten.</div>`
});

latLernstoff();

/* ================= ÜBUNGEN ================= */
Object.assign(window.LERN_UEB, {
"latein.start": `
<li>Welche Zahl ist das? XXIII ;; XLIX ;; MCMXC || 23 ;; 49 ;; 1990</li>
<li>Schreib mit römischen Zahlen: 19 ;; 66 ;; 2026 || XIX ;; LXVI ;; MMXXVI</li>
<li>Finde zu jedem lateinischen Wort ein deutsches: schola ;; nasus ;; vinum || Schule ;; Nase ;; Wein</li>
<li>Stell dich auf Latein vor und verabschiede dich. || Salve! … sum. Vale!</li>
<li class="plus">Warum heißt der Oktober „der Achte“ (octo = acht), obwohl er der zehnte Monat ist? || Das alte römische Jahr begann im März. Von dort gezählt ist der Oktober der achte Monat.</li>`,
"latein.nomen": `
<li>Bilde den Akkusativ Singular: puella ;; servus ;; donum || puellam ;; servum ;; donum</li>
<li>Bilde den Nominativ Plural: insula ;; amicus ;; verbum || insulae ;; amici ;; verba</li>
<li>Übersetze: Servus portam videt. || Der Sklave sieht das Tor.</li>
<li>Übersetze: Amici puellis dona portant. || Die Freunde bringen (tragen) den Mädchen Geschenke.</li>
<li>Übersetze ins Lateinische: Der Herr ruft die Freunde. || Dominus amicos vocat.</li>
<li class="plus">Finde den Fehler: „Puella amicus vocat“ soll heißen „Das Mädchen ruft den Freund“. || amicus ist Nominativ. Richtig: Puella amic<b>um</b> vocat.</li>
<li class="plus">Welche Fälle können es sein? amicis ;; puellae || Dativ oder Ablativ Plural ;; Genitiv oder Dativ Singular, Nominativ Plural (und Vokativ Plural)</li>`,
"latein.verb": `
<li>Bestimme und übersetze: audimus ;; habes ;; mittunt || wir hören ;; du hast ;; sie schicken</li>
<li>Bilde: ich trage (portare) ;; ihr seht (videre) ;; er sagt (dicere) || porto ;; videtis ;; dicit</li>
<li>Setz in den Plural: laudat ;; sum ;; audio || laudant ;; sumus ;; audimus</li>
<li>Sag zu mehreren: Kommt! ;; Seht! || Venite! ;; Videte!</li>
<li class="plus">Übersetze: Cur rides, Marce? Magister non ridet! || Warum lachst du, Marcus? Der Lehrer lacht nicht!</li>`,
"latein.praep": `
<li>Übersetze: ad templum ;; ex silva ;; cum servis || zum Tempel ;; aus dem Wald ;; mit den Sklaven</li>
<li>Wo oder wohin? in insula ;; in insulam || wo (auf der Insel) ;; wohin (auf die Insel)</li>
<li>Setz richtig ein: sine (amicus) ;; per (porta) ;; ante (villa) || sine amico ;; per portam ;; ante villam</li>
<li>Übersetze: Puer cum amica in hortum currit. || Der Bub läuft mit der Freundin in den Garten.</li>
<li class="plus">Warum steht einmal cum und einmal nicht? Cum amico pugnat. – Gladio pugnat. || Der Freund ist Begleitung (cum), das Schwert ist Werkzeug (Ablativ allein).</li>`,
"latein.dritte": `
<li>Nenne den Stamm: vox, vocis ;; tempus, temporis ;; pater, patris || voc- ;; tempor- ;; patr-</li>
<li>Bilde den Akkusativ Singular: miles ;; mater ;; corpus || militem ;; matrem ;; corpus</li>
<li>Übersetze: Pater filio nomen dat. (dare = geben) || Der Vater gibt dem Sohn einen Namen.</li>
<li>Setz magnus in der richtigen Form ein: … regem ;; … urbem ;; … flumen || magnum ;; magnam ;; magnum</li>
<li class="plus">Warum gehören „regis boni“ zusammen, obwohl die Endungen verschieden sind? || Beide sind Genitiv Singular männlich. Das Adjektiv folgt der o-Deklination, rex der 3. Deklination.</li>`,
"latein.vergangen": `
<li>Übersetze: vocabam ;; videbatis ;; audiebant || ich rief ;; ihr saht ;; sie hörten</li>
<li>Übersetze: laudavisti ;; misimus ;; dixerunt || du hast gelobt ;; wir haben geschickt ;; sie haben gesagt</li>
<li>Setz ins Imperfekt: portat ;; est ;; mittunt || portabat ;; erat ;; mittebant</li>
<li>Setz ins Perfekt: vocat ;; videt ;; scribunt || vocavit ;; vidit ;; scripserunt</li>
<li class="plus">Übersetze und erkläre die Zeiten: Puella dormiebat. Subito vocem audivit. || Das Mädchen schlief. Plötzlich hörte es eine Stimme. Imperfekt = Hintergrund, Perfekt = neues Ereignis.</li>`,
"latein.wortschatz": `
<li>Übersetze: semper ;; saepe ;; numquam || immer ;; oft ;; niemals</li>
<li>Was ist das Gegenteil? magnus ;; bonus ;; amicus || parvus ;; malus ;; inimicus (Feind)</li>
<li>Erkläre mit Latein: Transport ;; Audienz ;; Mission || portare = tragen ;; audire = hören ;; mittere = schicken</li>
<li>Bilde einen lateinischen Satz mit: puer, epistula, scribere. || Puer epistulam scribit.</li>
<li class="plus">„Video“, „visuell“ und „Vision“ kommen von videre. Finde zwei Wörter, die von scribere kommen. || z. B. Skript, Manuskript, schreiben, englisch: describe</li>`,
"latein.alltag": `
<li>Erkläre: Atrium ;; Triclinium ;; insula || Empfangsraum ;; Speisezimmer ;; Mietshaus (und Insel)</li>
<li>Nenne die drei Badebecken-Räume der Thermen von kalt nach heiß. || Frigidarium, Tepidarium, Caldarium</li>
<li>Was wissen wir durch Pompeji? || Wie Häuser, Läden, Bilder und Essen im Alltag wirklich ausgesehen haben.</li>
<li class="plus">Vergleiche die römische familia mit einer Familie heute. Nenne drei Unterschiede. || z. B. Macht des pater familias, Sklaven im Haus, kaum Rechte für Frauen und Kinder</li>`,
"latein.mythen": `
<li>Wie heißen sie bei den Griechen? Jupiter ;; Venus ;; Neptun || Zeus ;; Aphrodite ;; Poseidon</li>
<li>Bring in die richtige Reihenfolge: Romulus wird König – Troja fällt – Aeneas kommt nach Italien || Troja fällt – Aeneas kommt nach Italien – Romulus wird König</li>
<li>Was lehrt die Sage von Ikarus? || Übermut ist gefährlich, und guter Rat hilft nur, wenn man auf ihn hört.</li>
<li class="plus">Warum wollten die Römer von Aeneas abstammen? || Er war Sohn der Venus und ein berühmter Held. Das machte Rom alt, vornehm und von Göttern gewollt.</li>`
});
