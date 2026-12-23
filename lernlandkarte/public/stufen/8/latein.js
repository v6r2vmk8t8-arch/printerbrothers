/* Latein 8. Schulstufe (4. Klasse Gymnasium, 2. Lernjahr) – Quizfragen, Lernstoff und Übungen.
   Braucht ../ms-basis.js, daten.js, lernstoff.js und ../latein-basis.js */

/* ================= Wörter ================= */
const LV8_N = [["exercitus","das Heer"],["hostis","der Feind"],["dux","der Anführer"],["civis","der Bürger"],["civitas","die Gemeinde, der Staat"],["lex","das Gesetz"],["pax","der Friede"],["mors","der Tod"],["virtus","die Tapferkeit, die Tugend"],["libertas","die Freiheit"],["gens","der Stamm, das Volk"],["res publica","der Staat, die Republik"],["dies","der Tag"],["nox","die Nacht"],["caput","der Kopf, die Hauptstadt"],["vulnus","die Wunde"],["iter","der Weg, die Reise"],["manus","die Hand"],["domus","das Haus"],["spes","die Hoffnung"]];
const LV8_V = [["vincere","siegen, besiegen"],["capere","fangen, erobern"],["facere","machen, tun"],["petere","verlangen, angreifen"],["relinquere","verlassen, zurücklassen"],["credere","glauben"],["cognoscere","erkennen, erfahren"],["putare","meinen"],["iubere","befehlen"],["velle","wollen"],["posse","können"],["ire","gehen"],["ferre","tragen, bringen"],["dare","geben"],["stare","stehen"],["manere","bleiben"],["respondere","antworten"],["interficere","töten"],["fugere","fliehen"],["vivere","leben"]];
const LV8_K = [["autem","aber"],["enim","denn, nämlich"],["itaque","deshalb"],["tamen","dennoch"],["igitur","also"],["postquam","nachdem"],["dum","während"],["quamquam","obwohl"],["ut","damit, dass, wie"],["ne","damit nicht"],["tandem","endlich"],["mox","bald"],["aut","oder"],["neque","und nicht"],["tum","dann, damals"],["ita","so"]];

const LQ8_DEKL = [
 ["Wie heißt der Superlativ von altus (hoch)?","altissimus",["altior","altimus","maxime altus"],"-issimus = der höchste, sehr hoch."],
 ["Wie heißt der Komparativ von longus (lang), männlich?","longior",["longissimus","longus","longius magis"],"longior = länger. Sächlich heißt es longius."],
 ["Was heißt „maior“?","größer",["groß","der größte","besser"],"magnus, maior, maximus."],
 ["Was heißt „optimus“?","der beste, sehr gut",["besser","gut","der größte"],"bonus, melior, optimus."],
 ["Was heißt „peior“?","schlechter",["besser","kleiner","älter"],"malus, peior, pessimus."],
 ["Was heißt „minor“?","kleiner",["größer","wenig","der kleinste"],"parvus, minor, minimus."],
 ["Übersetze: „Marcus altior est quam Gaius.“","Marcus ist größer (höher) als Gaius.",["Marcus ist so groß wie Gaius.","Marcus ist der Größte von allen.","Gaius ist größer als Marcus."],"quam = als. altus kann auch „groß gewachsen“ heißen."],
 ["Wie kann man „als Gaius“ ohne quam sagen?","mit dem Ablativ: Gaio",["mit dem Genitiv: Gai","mit dem Akkusativ: Gaium","gar nicht"],"Ablativ des Vergleichs: Marcus altior est Gaio."],
 ["Wie macht man aus longus ein Adverb (Wie?)?","longe",["longum est","longus","longi"],"Adjektive auf -us bilden das Adverb auf -e."],
 ["Welches Geschlecht hat manus (die Hand)?","weiblich",["männlich","sächlich","alle drei"],"Eine Ausnahme: Fast alle Wörter der u-Deklination auf -us sind männlich."],
 ["Was heißt „res publica“?","der Staat, die Republik",["die Zeitung","das Fest","die Straße"],"Wörtlich: die öffentliche Sache."],
 ["Was heißt „manus manum lavat“?","Eine Hand wäscht die andere.",["Die Hände sind sauber.","Wasch dir die Hände!","Viele Hände, schnelles Ende."],"manus = Nominativ, manum = Akkusativ."]
];
const LQ8_ZEITEN = [
 ["Was heißt „ero“?","ich werde sein",["ich war","ich bin gewesen","ich irre mich nicht"],"ero, eris, erit, erimus, eritis, erunt."],
 ["Was heißt „erunt“?","sie werden sein",["sie waren","sie sind","sie sind gewesen"],"erant (mit a) heißt „sie waren“."],
 ["Was heißt „fuerat“?","er/sie/es war gewesen",["er/sie/es war","er/sie/es wird sein","er/sie/es ist"],"fu-era-t: Plusquamperfekt von esse."],
 ["Was heißt „poterat“?","er/sie/es konnte",["er/sie/es kann","er/sie/es wird können","er/sie/es wollte"],"posse: potest = er kann, poterat = er konnte."],
 ["Was heißt „possumus“?","wir können",["wir wollen","wir sind","ihr könnt"],"posse = können, zusammengesetzt aus pot- und esse."],
 ["Woran erkennst du das Futur der a- und e-Konjugation?","an -bo, -bi-, -bu-",["an -ba-","an -era-","an -isse-"],"lauda-bi-t = er wird loben."],
 ["Woran erkennst du das Futur der konsonantischen Konjugation?","an -a- und -e- (ducam, duces, ducet)",["an -bo, -bis, -bit","an -ba-","an -v-"],"ducit = er führt, ducet = er wird führen."],
 ["Woran erkennst du das Plusquamperfekt?","am Perfektstamm mit -era-",["am Präsensstamm mit -ba-","an der Endung -re","am Wort iam"],"laudav-era-m = ich hatte gelobt."],
 ["Wann verwendet man das Plusquamperfekt?","für etwas, das vor einem anderen Ereignis der Vergangenheit war",["für die Zukunft","für Gewohnheiten","für Befehle"],"Vorvergangenheit: Er hatte schon gegessen, als …"],
 ["Was heißt „volo“?","ich will",["ich fliege nur","ich kann","ich gehe"],"velle = wollen: volo, vis, vult. (volare heißt fliegen.)"],
 ["Was heißt „eunt“?","sie gehen",["sie sind","sie werden sein","er geht"],"ire = gehen: eo, is, it, imus, itis, eunt."],
 ["Übersetze: „Cras amicos videbo.“","Morgen werde ich die Freunde sehen.",["Gestern sah ich die Freunde.","Morgen sieht mich der Freund.","Heute sehe ich die Freunde."],"cras = morgen, -bo = Futur."]
];
const LQ8_PASSIV = [
 ["Welche Endung hat die 3. Person Singular im Passiv?","-tur",["-t","-ntur","-mur"],"laudatur = er/sie/es wird gelobt."],
 ["Welche Endung hat die 3. Person Plural im Passiv?","-ntur",["-nt","-tur","-mini"],"laudantur = sie werden gelobt."],
 ["Welche Endung hat die 1. Person Plural im Passiv?","-mur",["-mus","-mini","-tur"],"laudamur = wir werden gelobt."],
 ["Wie drückt man „von dem Herrn“ beim Passiv aus?","a domino (a/ab + Ablativ)",["domini (Genitiv)","ad dominum","cum domino"],"Servus a domino vocatur = Der Sklave wird vom Herrn gerufen."],
 ["Was heißt „laudatus est“?","er ist gelobt worden",["er wird gelobt","er hat gelobt","er lobt"],"Perfekt Passiv: Partizip + esse."],
 ["Was heißt „missi sunt“?","sie sind geschickt worden",["sie haben geschickt","sie werden geschickt","er ist geschickt worden"],"Das Partizip richtet sich nach dem Subjekt: missi = männlich Plural."],
 ["Was heißt „vocata erat“?","sie war gerufen worden",["sie ist gerufen worden","sie wird gerufen","sie rief"],"Partizip + erat = Plusquamperfekt Passiv."],
 ["Welche Form passt: Epistula … est (ist geschrieben worden)?","scripta",["scriptus","scriptum","scripti"],"epistula ist weiblich, Singular."],
 ["Übersetze: „Puella a matre vocatur.“","Das Mädchen wird von der Mutter gerufen.",["Das Mädchen ruft die Mutter.","Die Mutter wird vom Mädchen gerufen.","Das Mädchen und die Mutter rufen."],"a matre = von der Mutter."],
 ["Mach passiv: „Dominus servum laudat.“","Servus a domino laudatur.",["Servum a domino laudat.","Dominus a servo laudatur.","Servus dominum laudat."],"Das Objekt wird zum Subjekt, das Subjekt zu a/ab + Ablativ."],
 ["Übersetze: „Troia capta est.“","Troja ist erobert worden.",["Troja hat erobert.","Troja wird erobert.","Troja eroberte."],"capere, capio, cepi, captum = fangen, erobern."],
 ["Übersetze: „Urbs muris defenditur.“","Die Stadt wird durch Mauern verteidigt.",["Die Mauern werden von der Stadt verteidigt.","Die Stadt verteidigt die Mauern.","Die Stadt baut Mauern."],"Bei Dingen steht der Ablativ allein (womit?)."]
];
const LQ8_PRON = [
 ["Was heißt „ego“?","ich",["du","er","wir"],"ego steht nur, wenn man „ich“ betonen will."],
 ["Was heißt „mihi“?","mir",["mich","dir","mein"],"mihi = Dativ, me = Akkusativ und Ablativ."],
 ["Was heißt „te“?","dich",["dir","mich","dein Buch"],"te ist Akkusativ (dich) oder Ablativ."],
 ["Was heißt „nobis“ im Dativ?","uns",["euch","ihnen","mir"],"nos = wir, uns. nobis = uns (Dativ, Ablativ)."],
 ["Was heißt „eius“?","dessen, deren (sein, ihr)",["diesem","er selbst","ihnen"],"villa eius = sein (oder ihr) Landhaus."],
 ["Was heißt „eum“?","ihn",["ihm","sie","sein"],"is, ea, id: eum = Akkusativ männlich."],
 ["Was heißt „eam“ (über eine Frau)?","sie (Akkusativ)",["ihr (Dativ)","ihn","ihnen"],"Eam video = Ich sehe sie."],
 ["Was heißt „hic, haec, hoc“?","dieser, diese, dieses",["jener, jene, jenes","wer, was","der, die, das (Frage)"],"hic zeigt auf etwas in der Nähe."],
 ["Was heißt „ille“?","jener",["dieser hier","niemand","selbst"],"ille zeigt auf etwas weiter weg. Daraus entstanden der italienische und der französische Artikel."],
 ["Was heißt „puella, quae cantat“?","das Mädchen, das singt",["das Mädchen, das ich höre","Welches Mädchen singt?","das Mädchen und der Gesang"],"quae = Relativpronomen weiblich, Nominativ."],
 ["Was heißt „amicus, quem video“?","der Freund, den ich sehe",["der Freund, der mich sieht","der Freund, dem ich helfe","wer den Freund sieht"],"quem = Akkusativ männlich."],
 ["Welches Relativpronomen passt: servus, … laborat (der arbeitet)?","qui",["quae","quod","quem"],"servus ist männlich, das Pronomen ist Subjekt."],
 ["Welches Relativpronomen passt: donum, … magnum est (das groß ist)?","quod",["qui","quae","quem"],"donum ist sächlich."],
 ["Woher bekommt das Relativpronomen seinen Fall?","von seiner Aufgabe im Relativsatz",["vom Wort davor","vom Hauptverb","es ist immer Nominativ"],"Geschlecht und Zahl kommen vom Bezugswort, der Fall vom Relativsatz."],
 ["Was heißt „cuius“?","dessen, deren / wessen",["dem","den","wohin"],"Genitiv von qui und quis."],
 ["Was heißt „Quem vides?“","Wen siehst du?",["Wer sieht dich?","Wem hilfst du?","Was siehst du?"],"quem = wen."],
 ["Was heißt „Cui donum das?“","Wem gibst du das Geschenk?",["Wer gibt dir das Geschenk?","Wessen Geschenk ist das?","Warum gibst du das Geschenk?"],"cui = wem."],
 ["Was heißt „ipse“?","selbst",["derselbe","jemand","dieser"],"Caesar ipse = Caesar selbst."],
 ["Was heißt „nemo“?","niemand",["jeder","jemand","alle"],"nemo = niemand, nihil = nichts."],
 ["Was heißt „nihil“?","nichts",["niemand","etwas","alles"],"nihil = nichts."],
 ["Was heißt „Se laudat.“?","Er lobt sich.",["Er lobt ihn.","Er wird gelobt.","Lobe dich!"],"se = sich. Er lobt ihn (einen anderen) heißt: Eum laudat."],
 ["Was heißt „meus amicus“?","mein Freund",["dein Freund","unser Freund","der beste Freund"],"meus, tuus, suus, noster, vester."],
 ["Was heißt „noster“?","unser",["euer","mein","sein eigener"],"vester = euer."]
];
const LQ8_ACI = [
 ["Wofür steht die Abkürzung AcI?","Akkusativ mit Infinitiv",["Ablativ mit Imperativ","Akkusativ mit Indikativ","Adjektiv mit Infinitiv"],"Lateinisch: accusativus cum infinitivo."],
 ["Mit welchem Wort beginnst du die Übersetzung eines AcI meistens?","dass",["weil","obwohl","damit"],"Video puerum currere = Ich sehe, dass der Bub läuft."],
 ["Was wird aus dem Akkusativ des AcI in der Übersetzung?","das Subjekt im dass-Satz",["das Objekt im dass-Satz","das Verb","ein Adjektiv"],"puerum currere → dass der Bub läuft."],
 ["Was wird aus dem Infinitiv des AcI in der Übersetzung?","das Verb (Prädikat) im dass-Satz",["das Subjekt","das Objekt","eine Präposition"],"currere → läuft."],
 ["Nach welchen Verben steht oft ein AcI?","sagen, glauben, sehen, hören, wissen",["laufen, springen, gehen","kaufen, geben, tragen","sein, werden, heißen"],"Man nennt sie Kopfverben: Mund, Augen, Ohren, Gehirn."],
 ["Übersetze: „Audio amicum venire.“","Ich höre, dass der Freund kommt.",["Ich höre den Freund und komme.","Der Freund hört, dass ich komme.","Ich höre, dass die Freunde kommen."],"amicum = Subjekt, venire = Prädikat des dass-Satzes."],
 ["Übersetze: „Marcus dicit servos laborare.“","Marcus sagt, dass die Sklaven arbeiten.",["Marcus sagt den Sklaven die Arbeit an.","Die Sklaven sagen, dass Marcus arbeitet.","Marcus sagt, dass der Sklave arbeitet."],"servos ist Plural."],
 ["Übersetze: „Puto te bonum amicum esse.“","Ich glaube, dass du ein guter Freund bist.",["Du glaubst, dass ich ein guter Freund bin.","Ich glaube einem guten Freund.","Ich glaube, dass er ein guter Freund ist."],"te = du (im dass-Satz)."],
 ["Übersetze: „Scio urbem magnam esse.“","Ich weiß, dass die Stadt groß ist.",["Ich kenne die große Stadt.","Die Stadt weiß, dass sie groß ist.","Ich weiß, dass die Stadt groß war."],"scire = wissen."],
 ["Was zeigt der Infinitiv Präsens im AcI an?","Es passiert gleichzeitig.",["Es passierte vorher.","Es passiert nie.","Es passiert später."],"Gleichzeitig mit dem Hauptverb."],
 ["Was zeigt der Infinitiv Perfekt (laudavisse) im AcI an?","Es passierte vorher.",["Es passiert gleichzeitig.","Es passiert später.","Es ist ein Befehl."],"Vorzeitig zum Hauptverb."],
 ["Wie heißt der Infinitiv Perfekt von laudare?","laudavisse",["laudabisse","laudatur","laudaverat"],"Perfektstamm + isse."],
 ["Was heißt „amicum venisse“ in „Audio amicum venisse“?","dass der Freund gekommen ist",["dass der Freund kommt","dass der Freund kommen wird","den Freund kommen lassen"],"venisse = Infinitiv Perfekt."],
 ["Wie heißt der Infinitiv Passiv von laudare?","laudari",["laudare","laudatur","laudavisse"],"laudari = gelobt werden."],
 ["Übersetze: „Dominus videt servum laudari.“","Der Herr sieht, dass der Sklave gelobt wird.",["Der Herr sieht den Sklaven und lobt ihn.","Der Herr sieht, dass der Sklave lobt.","Der Sklave sieht, dass der Herr gelobt wird."],"laudari = Infinitiv Passiv."],
 ["Marcus dicit se venire. Wer kommt?","Marcus selbst",["ein anderer","die Sklaven","niemand"],"se bezieht sich auf das Subjekt des Hauptsatzes."],
 ["Marcus dicit eum venire. Wer kommt?","ein anderer Mann",["Marcus selbst","ich","du"],"eum = ihn, also jemand anderer als Marcus."],
 ["In welchem Satz steckt ein AcI?","Video puellam ridere.",["Puella ridet.","Puella amicam videt.","Ride, puella!"],"Akkusativ (puellam) + Infinitiv (ridere) nach video."],
 ["Übersetze: „Constat Romam magnam esse.“","Es steht fest, dass Rom groß ist.",["Rom steht auf großen Hügeln.","Ich stehe im großen Rom.","Rom war einmal groß."],"constat = es steht fest, es ist bekannt."],
 ["Welche Übersetzung ist gutes Deutsch für „Video amicos ludere“?","Ich sehe, dass die Freunde spielen.",["Ich sehe die Freunde zu spielen.","Ich sehe, die Freunde spielen zu.","Ich sah die Freunde spielten."],"Auch möglich: Ich sehe die Freunde spielen."],
 ["Übersetze: „Pater iubet filium venire.“","Der Vater befiehlt, dass der Sohn kommt.",["Der Sohn befiehlt, dass der Vater kommt.","Der Vater kommt mit dem Sohn.","Der Vater freut sich über den Sohn."],"iubere steht mit AcI. Schöner: Der Vater befiehlt dem Sohn zu kommen."],
 ["Welche Frage hilft dir, einen AcI zu finden?","Steht nach dem Kopfverb ein Akkusativ und ein Infinitiv?",["Steht ein Fragezeichen am Ende?","Ist das erste Wort groß geschrieben?","Gibt es zwei Ablative?"],"Kopfverb + Akkusativ + Infinitiv."]
];
const LQ8_PART = [
 ["Was heißt „laudatus“ (Partizip Perfekt Passiv)?","gelobt",["lobend","loben","er lobt"],"PPP: jemand, der gelobt worden ist."],
 ["Was heißt „laudans“ (Partizip Präsens Aktiv)?","lobend",["gelobt","zu loben","er wurde gelobt"],"PPA: jemand, der gerade lobt."],
 ["Wie heißt der Genitiv von laudans?","laudantis",["laudani","laudansis","laudatus"],"Der Stamm endet auf -nt-: laudant-is."],
 ["Was drückt das PPP aus?","etwas ist vorher passiert (vorzeitig, passiv)",["etwas passiert gerade (aktiv)","etwas wird passieren","einen Befehl"],"vocatus = nachdem er gerufen worden war."],
 ["Was drückt das PPA aus?","etwas passiert gleichzeitig (aktiv)",["etwas ist vorher passiert","etwas wird später passieren","etwas wird mit jemandem gemacht"],"ridens = während er lacht."],
 ["Wie heißt das PPP von mittere?","missus",["mittus","mittens","misus"],"mittere, mitto, misi, missum."],
 ["Wie heißt das PPP von scribere?","scriptus",["scribitus","scribens","scripsus"],"scribere, scribo, scripsi, scriptum."],
 ["Wie heißt das PPP von videre?","visus",["vidus","videtus","videns"],"videre, video, vidi, visum."],
 ["Wie heißt das PPP von capere (fangen)?","captus",["capitus","cepitus","capiens"],"capere, capio, cepi, captum."],
 ["Was heißt „epistula scripta“?","der geschriebene Brief",["der schreibende Brief","Ich schreibe einen Brief.","die Schreibende"],"scripta passt in Fall, Zahl und Geschlecht zu epistula."],
 ["Was heißt „puella ridens“?","das lachende Mädchen",["das ausgelachte Mädchen","Lache, Mädchen!","Das Mädchen hat gelacht."],"ridens = PPA."],
 ["Übersetze: „Servus a domino vocatus venit.“","Nachdem der Sklave vom Herrn gerufen worden war, kam er.",["Der Sklave ruft den Herrn und kommt.","Der Herr kommt und ruft den Sklaven.","Der Sklave wird kommen und rufen."],"vocatus = PPP: vorzeitig und passiv."],
 ["Übersetze: „Milites pugnantes clamant.“","Die Soldaten schreien, während sie kämpfen.",["Die besiegten Soldaten schreien.","Nach dem Kampf schreien die Soldaten.","Der Soldat kämpft und schreit."],"pugnantes = PPA Plural: gleichzeitig."],
 ["Mit welchen Wörtern kann man ein Partizip auflösen?","während, nachdem, weil, obwohl, der/die/das",["nur mit dass","nur mit oder","nur mit zu"],"Der Zusammenhang zeigt, was am besten passt."],
 ["Welche drei Arten gibt es, ein Partizip zu übersetzen?","Nebensatz, Hauptsatz mit „und“, Hauptwort mit Präposition",["Frage, Ausruf, Befehl","Nur wörtlich","Futur, Perfekt, Präsens"],"z. B. nachdem er besiegt worden war / er wurde besiegt und … / nach der Niederlage."],
 ["Zu welchem Wort gehört captos in „Caesar hostes captos liberavit“?","hostes",["Caesar","liberavit","zu keinem"],"Beides Akkusativ Plural männlich: die gefangenen Feinde."],
 ["Übersetze: „Caesar hostes captos liberavit.“","Caesar ließ die gefangenen Feinde frei.",["Die Feinde fingen Caesar und ließen ihn frei.","Caesar fing die freien Feinde.","Caesar wurde von den Feinden befreit."],"captos = PPP zu hostes."],
 ["Welches Fremdwort kommt von einem PPP?","Skript (scriptum)",["Agent (agens)","Student (studens)","Präsident (praesidens)"],"Die anderen drei kommen vom PPA auf -ns, -ntis."],
 ["Was heißt „Student“ wörtlich (von studere)?","einer, der sich bemüht",["einer, der geprüft wurde","einer, der lehrt","einer, der schläft"],"studens, studentis = sich bemühend."],
 ["Was heißt „Roma capta“ als Ablativus absolutus?","nachdem Rom erobert worden war",["Rom erobert","mit einem Gefangenen aus Rom","damit Rom erobert wird"],"Nomen und Partizip im Ablativ bilden eine eigene kleine Gruppe."],
 ["Aus welchen zwei Teilen besteht ein Ablativus absolutus meistens?","Nomen und Partizip im Ablativ",["Verb und Adverb","zwei Akkusative","Nominativ und Infinitiv"],"Zum Beispiel: his rebus gestis = nachdem das geschehen war."],
 ["Welche Form ist ein PPA?","audiens",["auditus","audire","audivi"],"-ns im Nominativ, -ntis im Genitiv."]
];
const LQ8_KONJ = [
 ["Woran erkennst du den Konjunktiv Imperfekt?","am Infinitiv plus Personalendung (laudare-m)",["am -ba-","am -bo","am Perfektstamm"],"lauda&shy;rem, lauda&shy;res, lauda&shy;ret …"],
 ["Wie heißt der Konjunktiv Präsens von laudat (a-Konjugation)?","laudet",["laudat","laudabit","laudaret"],"a wird zu e: laudem, laudes, laudet."],
 ["Wie heißt der Konjunktiv Präsens von mittit?","mittat",["mittet","mitteret","mittebat"],"mittam, mittas, mittat. mittet wäre Futur."],
 ["Wie heißt der Konjunktiv Imperfekt von esse, 3. Person Singular?","esset",["erat","sit","erit"],"essem, esses, esset. Das ist „esse“ plus Endung."],
 ["Was ist „sit“?","Konjunktiv Präsens von esse",["Imperfekt von esse","Futur von esse","ein Imperativ"],"sim, sis, sit, simus, sitis, sint."],
 ["Was heißt „ut“ mit Konjunktiv bei einer Absicht?","damit",["weil","obwohl","sobald"],"Venio, ut te videam = Ich komme, damit ich dich sehe."],
 ["Was heißt „ne“ mit Konjunktiv bei einer Absicht?","damit nicht",["wenn","und nicht","ob"],"ne steht statt „ut non“."],
 ["Was heißt „cum“ mit Konjunktiv oft?","als, nachdem, weil, obwohl",["mit","niemals","gegen"],"cum mit Ablativ heißt „mit“, cum mit Konjunktiv leitet einen Nebensatz ein."],
 ["Übersetze: „Discit, ut magister eum laudet.“","Er lernt, damit ihn der Lehrer lobt.",["Er lernt, weil ihn der Lehrer lobte.","Er lobt den Lehrer, weil er lernt.","Der Lehrer lernt, damit er gelobt wird."],"ut + Konjunktiv = damit."],
 ["Übersetze: „Curro, ne sero veniam.“","Ich laufe, damit ich nicht zu spät komme.",["Ich laufe, weil ich zu spät komme.","Ich komme spät, weil ich laufe.","Laufe nicht zu spät!"],"sero = zu spät."],
 ["Übersetze: „Cum pater veniret, filius dormiebat.“","Als der Vater kam, schlief der Sohn.",["Mit dem Vater schlief der Sohn.","Der Vater kommt, damit der Sohn schläft.","Wenn der Sohn schläft, kommt der Vater."],"cum + Konjunktiv Imperfekt = als (gleichzeitig)."],
 ["Was drückt der Konjunktiv Imperfekt nach cum aus?","Gleichzeitigkeit",["Vorzeitigkeit","die Zukunft","einen Wunsch"],"cum veniret = als er kam."],
 ["Was drückt der Konjunktiv Plusquamperfekt nach cum aus?","Vorzeitigkeit",["Gleichzeitigkeit","die Zukunft","einen Befehl"],"cum venisset = nachdem er gekommen war."],
 ["Übersetze: „Cum hostes vicisset, Caesar Romam venit.“","Nachdem er die Feinde besiegt hatte, kam Caesar nach Rom.",["Damit er die Feinde besiegt, kommt Caesar nach Rom.","Mit den Feinden kam Caesar nach Rom.","Caesar kam nach Rom und wurde besiegt."],"vicisset = Konjunktiv Plusquamperfekt von vincere."],
 ["Was heißt „Eamus!“?","Gehen wir! (Lasst uns gehen!)",["Wir gehen gerade.","Wir gingen.","Geh!"],"Konjunktiv Präsens im Hauptsatz: Aufforderung an uns."],
 ["Was heißt „Gaudeamus!“?","Freuen wir uns!",["Wir freuen uns.","Freu dich!","Wir haben uns gefreut."],"Gaudeamus igitur ist ein bekanntes Studentenlied."],
 ["Was heißt „Si dives essem, navem emerem“?","Wenn ich reich wäre, würde ich ein Schiff kaufen.",["Weil ich reich bin, kaufe ich ein Schiff.","Als ich reich war, kaufte ich ein Schiff.","Wenn du reich bist, kauf ein Schiff!"],"Konjunktiv Imperfekt mit si: nicht wirklich (irreal)."],
 ["Was heißt „Rogo, quid facias“?","Ich frage, was du machst.",["Ich frage, was ich machen soll.","Du fragst, was ich mache.","Ich bitte dich, nichts zu machen."],"Indirekte Frage: Im Latein steht der Konjunktiv, im Deutschen die normale Form."],
 ["Wie übersetzt man den lateinischen Konjunktiv im Nebensatz meistens?","mit der normalen Form (Indikativ)",["immer mit „würde“","immer mit „möge“","gar nicht"],"cum veniret = als er kam, nicht „als er käme“."],
 ["Welche Form steht im Konjunktiv?","audiret",["audiebat","audivit","audit"],"audire + t = Konjunktiv Imperfekt."],
 ["Welche Form steht im Konjunktiv?","vocet",["vocat","vocabat","vocabit"],"a-Konjugation: a wird zu e."],
 ["Übersetze: „Tanta tempestas erat, ut naves non navigarent.“","Der Sturm war so groß, dass die Schiffe nicht fuhren.",["Der Sturm kam, damit die Schiffe nicht fahren.","Die Schiffe fuhren trotz des Sturms.","Der Sturm war groß, weil Schiffe fuhren."],"Nach „so groß“ (tantus) heißt ut „dass“ (Folge)."]
];
const LQ8_GESCH = [
 ["Wann wurde Rom der Überlieferung nach Republik?","509 v. Chr.",["753 v. Chr.","44 v. Chr.","476 n. Chr."],"Der letzte König, Tarquinius Superbus, wurde vertrieben."],
 ["Wie viele Konsuln regierten in der Republik gleichzeitig?","zwei",["einer","drei","zwölf"],"Sie waren nur ein Jahr im Amt und kontrollierten einander."],
 ["Was bedeutet SPQR?","Senat und Volk von Rom",["Soldaten Roms","Die sieben Hügel Roms","Kaiser und Volk"],"Senatus Populusque Romanus."],
 ["Wer waren die Plebejer?","das einfache Volk",["die adeligen Familien","die Sklaven","die Priester"],"Die adeligen Familien hießen Patrizier."],
 ["Wer vertrat die Rechte der Plebejer?","die Volkstribune",["die Konsuln","die Zensoren","die Vestalinnen"],"Sie konnten mit ihrem Veto („ich verbiete“) Beschlüsse stoppen."],
 ["Was heißt „veto“ wörtlich?","ich verbiete",["ich stimme zu","ich komme","ich weiß"],"Das Wort verwenden wir bis heute."],
 ["Gegen welche Stadt führte Rom die drei Punischen Kriege?","Karthago",["Athen","Troja","Alexandria"],"Karthago lag im heutigen Tunesien."],
 ["Welcher Feldherr zog mit Elefanten über die Alpen?","Hannibal",["Caesar","Spartacus","Alexander"],"218 v. Chr. im Zweiten Punischen Krieg."],
 ["Wer führte einen großen Sklavenaufstand an?","Spartacus",["Brutus","Cicero","Nero"],"73 bis 71 v. Chr."],
 ["Welches Land eroberte Caesar von 58 bis 50 v. Chr.?","Gallien",["Ägypten","Griechenland","Germanien"],"Darüber schrieb er selbst das Buch De bello Gallico."],
 ["Wann wurde Caesar ermordet?","am 15. März 44 v. Chr.",["am 1. Jänner 1 n. Chr.","am 24. August 79 n. Chr.","am 21. April 753 v. Chr."],"An den Iden des März."],
 ["Wer war der erste römische Kaiser?","Augustus",["Caesar","Nero","Romulus"],"Er hieß vorher Octavian. Den Titel Augustus bekam er 27 v. Chr."],
 ["Welcher Monat ist nach Caesar benannt?","Juli",["August","März","Oktober"],"Julius Caesar. Der August ist nach Augustus benannt."],
 ["Unter welchem Kaiser war das Reich am größten?","Trajan",["Augustus","Nero","Konstantin"],"117 n. Chr."],
 ["Welcher Kaiser sorgte 313 dafür, dass das Christentum erlaubt wurde?","Konstantin",["Nero","Trajan","Augustus"],"Mailänder Vereinbarung, gemeinsam mit Licinius."],
 ["Wann endete das Weströmische Reich?","476 n. Chr.",["44 v. Chr.","313 n. Chr.","1453 n. Chr."],"Das Oströmische Reich mit Konstantinopel bestand bis 1453."],
 ["Wie hieß Wien zur Römerzeit?","Vindobona",["Carnuntum","Iuvavum","Lentia"],"Vindobona war ein Legionslager."],
 ["Wie hieß Salzburg zur Römerzeit?","Iuvavum",["Vindobona","Brigantium","Ovilava"],"Die Stadt gehörte zur Provinz Noricum."],
 ["Welche große Römerstadt lag östlich von Wien an der Donau?","Carnuntum",["Aguntum","Pompeji","Virunum"],"Heute kann man sie in Petronell-Carnuntum besuchen."],
 ["Welche römische Provinz lag großteils im heutigen Österreich?","Noricum",["Gallia","Britannia","Aegyptus"],"Dazu gehörten Teile von Rätien im Westen und Pannonien im Osten."],
 ["Welcher Fluss war in Österreich die Grenze des Römischen Reichs?","die Donau",["die Mur","der Inn","die Drau"],"Die befestigte Grenze nennt man Limes."],
 ["Wie hieß Bregenz zur Römerzeit?","Brigantium",["Lentia","Iuvavum","Carnuntum"],"Lentia ist Linz."],
 ["Welcher Kaiser schrieb das Buch „Selbstbetrachtungen“ und kämpfte an der Donau?","Mark Aurel",["Nero","Caligula","Titus"],"Er starb 180 n. Chr., möglicherweise in Vindobona."]
];
const LQ8_WORT = [
 ["Was heißt „Alea iacta est“?","Der Würfel ist gefallen.",["Alles ist verloren.","Der Krieg ist aus.","Die Straße ist lang."],"Das soll Caesar am Fluss Rubikon gesagt haben."],
 ["Was heißt „Errare humanum est“?","Irren ist menschlich.",["Menschen reisen gern.","Der Mensch ist ein Wolf.","Übung macht den Meister."],"errare = irren."],
 ["Was heißt „In vino veritas“?","Im Wein liegt Wahrheit.",["Wein ist gesund.","Im Winter ist es kalt.","Das Leben ist kurz."],"veritas = die Wahrheit."],
 ["Was heißt „Cogito, ergo sum“?","Ich denke, also bin ich.",["Ich komme, also bleibe ich.","Ich weiß, dass ich nichts weiß.","Ich bin, was ich esse."],"Ein Satz des Philosophen Descartes."],
 ["Was heißt „pro und contra“?","für und gegen",["vor und zurück","mit und ohne","oben und unten"],"pro = für, contra = gegen."],
 ["Was heißt „Mens sana in corpore sano“?","ein gesunder Geist in einem gesunden Körper",["Männer sind gesund","Essen hält den Körper gesund","Viel Schlaf macht klug"],"Ein Vers des Dichters Juvenal."],
 ["Was heißt „ad hoc“?","für diesen Moment, spontan",["für immer","nach oben","aus dem Haus"],"Wörtlich: zu diesem."],
 ["Von welchem Wort kommt „Fazit“?","facit (es macht)",["facies (Gesicht)","fatum (Schicksal)","fuga (Flucht)"],"facere = machen: das, was herauskommt."]
];
/* Lesetexte: 5 Fragen je Text. Alle Texte sind selbst geschrieben. */
const LS8_TEXTE = [
 {txt:"Marcus in horto sedet et epistulam legit. Subito vocem patris audit: „Ubi es, Marce? Amici tui ad portam stant!“ Marcus gaudet et statim ad portam currit. Amici rident et clamant: „Veni nobiscum in forum!“\n\n(sedere = sitzen, gaudere = sich freuen, clamare = rufen, nobiscum = mit uns)",
  qs:[MC("Was macht Marcus am Anfang?","Er sitzt im Garten und liest einen Brief.",["Er läuft zum Forum.","Er schreibt einen Brief an seinen Vater.","Er schläft im Garten."],"epistulam legit = er liest einen Brief."),
   MC("Wessen Stimme hört er?","die Stimme des Vaters",["die Stimme der Mutter","die Stimme des Lehrers","die Stimmen der Sklaven"],"vocem patris: patris ist Genitiv."),
   MC("Wo sind die Freunde?","beim Tor",["im Garten","auf dem Forum","im Haus des Lehrers"],"ad portam stant = sie stehen beim Tor."),
   MC("Wie reagiert Marcus?","Er freut sich und läuft sofort hin.",["Er ärgert sich.","Er bleibt sitzen.","Er versteckt sich."],"gaudet et statim currit."),
   MC("In welchem Fall steht „Marce“?","Vokativ",["Ablativ","Genitiv","Dativ"],"So wird jemand auf -us angeredet.")]},
 {txt:"Romulus et Remus fratres erant. Lupa pueros in ripa Tiberis invenit et servavit. Postea fratres urbem novam aedificare voluerunt. Sed Remus muros parvos risit. Tum Romulus iratus fratrem necavit et primus rex Romanorum fuit.\n\n(lupa = Wölfin, ripa = Ufer, servare = retten, aedificare = bauen, voluerunt = sie wollten, iratus = zornig, necare = töten)",
  qs:[MC("Wer fand die Buben?","eine Wölfin",["ein Hirte","ihr Vater","ein König"],"Lupa pueros invenit."),
   MC("Wo wurden sie gefunden?","am Ufer des Tiber",["im Wald bei Troja","auf einem Berg","in einem Tempel"],"in ripa Tiberis."),
   MC("Was wollten die Brüder tun?","eine neue Stadt bauen",["eine Wölfin fangen","in den Krieg ziehen","nach Hause gehen"],"urbem novam aedificare."),
   MC("Warum wurde Romulus zornig?","Remus lachte über die kleinen Mauern.",["Remus hatte die Stadt verkauft.","Remus war König geworden.","Remus hatte die Wölfin getötet."],"muros parvos risit = er lachte über die kleinen Mauern."),
   MC("Was heißt „primus rex Romanorum fuit“?","Er war der erste König der Römer.",["Er war der letzte König der Römer.","Die Römer hatten viele Könige.","Er tötete den König der Römer."],"Romanorum = Genitiv Plural.")]},
 {txt:"Graeci decem annos Troiam oppugnabant, sed urbem capere non poterant. Tandem Ulixes dixit: „Equum ligneum aedificabimus. In equo milites nostri erunt.“ Troiani equum in urbem duxerunt, quod donum deorum esse putabant. Nocte Graeci ex equo venerunt et portas aperuerunt. Ita Troia capta est.\n\n(oppugnare = belagern, ligneus = aus Holz, deus = Gott, aperire, aperui = öffnen)",
  qs:[MC("Wie lange belagerten die Griechen Troja?","zehn Jahre",["zwei Jahre","zehn Tage","hundert Jahre"],"decem annos."),
   MC("Was will Ulixes bauen?","ein Pferd aus Holz",["ein neues Schiff","eine hohe Mauer","einen Tempel"],"equum ligneum."),
   MC("In welcher Zeit steht „aedificabimus“?","Futur I",["Imperfekt","Perfekt","Plusquamperfekt"],"-bi- im Futur: wir werden bauen."),
   MC("Warum brachten die Trojaner das Pferd in die Stadt?","Sie glaubten, dass es ein Geschenk der Götter sei.",["Sie brauchten Brennholz.","Der König befahl es ihnen.","Sie wollten es verkaufen."],"donum deorum esse putabant (AcI)."),
   MC("Was heißt „Troia capta est“?","Troja ist erobert worden.",["Troja hat gesiegt.","Troja wird erobert.","Troja wurde gebaut."],"Perfekt Passiv von capere.")]},
 {txt:"Daedalus cum filio Icaro in insula Creta vivebat. Fugere cupiebat, sed rex omnes naves custodiebat. Itaque Daedalus alas fecit et filio dixit: „Noli ad solem volare!“ Sed Icarus, qui laetus erat, verba patris non audivit. Sol ceram solvit, et puer in mare cecidit.\n\n(cupere = wünschen, custodire = bewachen, ala = Flügel, noli = tu nicht!, sol = Sonne, volare = fliegen, cera = Wachs, solvere = lösen, cecidit = er fiel)",
  qs:[MC("Warum konnten sie nicht mit dem Schiff fliehen?","Der König ließ alle Schiffe bewachen.",["Es gab einen Sturm.","Ikarus konnte nicht schwimmen.","Sie hatten kein Geld."],"rex omnes naves custodiebat."),
   MC("Was machte Daedalus?","Flügel",["ein Boot","ein Pferd","eine Karte"],"alas fecit."),
   MC("Wovor warnte er seinen Sohn?","zur Sonne zu fliegen",["ins Meer zu springen","mit dem König zu reden","nachts zu fliegen"],"Noli ad solem volare!"),
   MC("Wovon hängt „qui laetus erat“ ab?","von Icarus",["von Daedalus","von verba","von solem"],"qui = Relativpronomen zu Icarus."),
   MC("Was geschah am Ende?","Das Wachs schmolz und Ikarus fiel ins Meer.",["Beide kamen sicher an.","Der König fing sie.","Daedalus stürzte ab."],"in mare cecidit = er fiel ins Meer.")]}
];

LATEIN("3 Wochenstunden (Richtwert)", [
 LT("dekl","Neue Deklinationen und Steigerung",["u-Deklination (exercitus, manus)","e-Deklination (res, dies)","Steigern: altus, altior, altissimus","Unregelmäßig: bonus, melior, optimus"],"Die Steigerung mit drei Familienmitgliedern üben: groß, größer, am größten.",LQ8_DEKL,[gLatForm(LAT_UE),gLatForm(LAT_UE),gLatForm(LAT_UE),gLatForm(LAT_K),gLatBest(LAT_UE)]),
 LT("zeiten","Futur und Plusquamperfekt",["Futur mit -bo, -bis, -bit und mit -am, -es, -et","Plusquamperfekt mit -era-","esse, posse, velle, ire","Zeiten sicher unterscheiden"],"Eine Zeitleiste zeichnen und jede Zeit mit einem Beispiel eintragen.",LQ8_ZEITEN,[gLatDe(["pr","fu","im"]),gLatDe(["pf","pq","fu"]),gDeLat(["fu"]),gDeLat(["pq"]),gLatZeit(["pr","im","pf","pq","fu"])]),
 LT("passiv","Passiv",["Endungen -r, -ris, -tur, -mur, -mini, -ntur","Wer macht es? a/ab + Ablativ","Perfekt Passiv: laudatus est","Aktiv in Passiv umwandeln"],"Drei Sätze aus dem Alltag ins Passiv setzen: Der Hund wird gefüttert …",LQ8_PASSIV,[gLatDe(["prp","pr"]),gLatDe(["prp","imp"]),gDeLat(["prp"]),gLatDe(["prp","fup","imp"])]),
 LT("pronomen","Pronomen",["Persönliche Fürwörter: ego, tu, nos, vos","is, ea, id und sein Genitiv eius","Relativpronomen qui, quae, quod","hic, ille, ipse"],"Fürwörter mit Zeigen üben: hic = der da bei mir, ille = der dort drüben.",LQ8_PRON),
 LT("aci","Akkusativ mit Infinitiv (AcI)",["Einen AcI erkennen","Mit „dass“ übersetzen","Gleichzeitig und vorzeitig","se oder eum?"],"Das Kopfverb rot, den Akkusativ blau und den Infinitiv grün anmalen.",LQ8_ACI),
 LT("partizip","Partizipien",["PPP: laudatus (gelobt)","PPA: laudans (lobend)","Partizip mit Nebensatz übersetzen","Erster Blick auf den Ablativus absolutus"],"Zu jedem neuen Verb alle Stammformen lernen: mitto, misi, missum.",LQ8_PART),
 LT("konjunktiv","Konjunktiv und Nebensätze",["Konjunktiv Präsens und Imperfekt","ut und ne: damit, damit nicht","cum: als, nachdem, weil","Irreale Sätze mit si"],"Zu jedem Bindewort (ut, ne, cum) einen eigenen Merksatz aufschreiben.",LQ8_KONJ),
 {id:"texte", title:"Texte lesen und verstehen", items:["Einen Text in Schritten übersetzen","Wichtige Wörter zuerst finden","Fragen zum Inhalt beantworten"], tip:"Zuerst alle Verben unterstreichen, dann die Subjekte dazu suchen.", sets:LS8_TEXTE},
 LT("geschichte","Rom und die Römer in Österreich",["Königszeit, Republik, Kaiserzeit","Hannibal, Caesar, Augustus","Noricum und der Limes an der Donau","Vindobona, Carnuntum, Iuvavum"],"Einen Ausflug nach Carnuntum, ins Römermuseum Wien oder nach Aguntum planen.",LQ8_GESCH),
 LT("wortschatz","Wortschatz 2 und Sprichwörter",["Nomen für Staat und Krieg","Wichtige unregelmäßige Verben","Bindewörter","Lateinische Sprichwörter"],"Jede Woche ein Sprichwort auf einen Zettel schreiben und aufhängen.",LQ8_WORT,[gVok(LV8_N),gVokL(LV8_N),gVok(LV8_V),gVokL(LV8_V),gVok(LV8_K),gVokL(LV8_K)])
]);

/* ================= LERNSTOFF ================= */
Object.assign(window.LERN, {
"latein.dekl": `
<h4>u-Deklination: exercitus (das Heer)</h4>
<p>Diese Wörter enden auf -us wie amicus, haben aber andere Endungen. Du erkennst sie am Genitiv: exercitus, <b>exercitus</b>, m.</p>${latTab(LAT_UE[0])}
<div class="achtung">Fast alle sind männlich. <b>manus</b> (die Hand) und <b>domus</b> (das Haus) sind weiblich.</div>
<h4>e-Deklination: res (die Sache)</h4>${latTab(LAT_UE[4])}
<p>Es gibt nur wenige Wörter, aber wichtige: <b>res</b> (Sache), <b>dies</b> (Tag), <b>spes</b> (Hoffnung). Fast alle sind weiblich, dies ist meistens männlich.</p>
<h4>Adjektive steigern</h4>
<table><tr><th>Stufe</th><th>Endung</th><th>Beispiel</th></tr><tr><td>Grundstufe</td><td>-us, -a, -um</td><td>altus (hoch)</td></tr><tr><td>Komparativ</td><td>-ior, -ius</td><td>altior (höher)</td></tr><tr><td>Superlativ</td><td>-issimus, -a, -um</td><td>altissimus (der höchste, sehr hoch)</td></tr></table>
<p>„Als“ heißt <b>quam</b>: Marcus altior est quam Gaius. Oder man nimmt den Ablativ: Marcus altior est <b>Gaio</b>.</p>
<h4>Unregelmäßig, aber sehr häufig</h4>
<table><tr><th></th><th>Komparativ</th><th>Superlativ</th></tr><tr><td>bonus (gut)</td><td>melior</td><td>optimus</td></tr><tr><td>malus (schlecht)</td><td>peior</td><td>pessimus</td></tr><tr><td>magnus (groß)</td><td>maior</td><td>maximus</td></tr><tr><td>parvus (klein)</td><td>minor</td><td>minimus</td></tr></table>
<div class="tipp">Du kennst sie aus Fremdwörtern: <b>Opti</b>mist, <b>Pessi</b>mist, <b>Maxi</b>mum, <b>Mini</b>mum.</div>`,

"latein.zeiten": `
<h4>Futur I: Was wird sein?</h4>
<p>Es gibt zwei Arten. Die a- und e-Konjugation nehmen <b>-bo, -bis, -bit</b>. Die anderen nehmen <b>-am, -es, -et</b>.</p>
<table><tr><th>Person</th><th>loben</th><th>führen</th></tr>${[0,1,2,3,4,5].map(i => "<tr><td>"+LAT_PERS[i]+"</td><td>"+latVerb(latV("laudare"),"fu")[i]+"</td><td>"+latVerb(latV("ducere"),"fu")[i]+"</td></tr>").join("")}</table>
<div class="achtung">Ein Buchstabe macht den Unterschied: duc<b>i</b>t = er führt, duc<b>e</b>t = er wird führen.</div>
<h4>Plusquamperfekt: Was war vorher?</h4>
<p>Perfektstamm + <b>era</b> + Endung: laudav-<b>era</b>-m = ich hatte gelobt.</p>${latVTab(latV("mittere"),["pf","pq"])}
<h4>esse in allen Zeiten</h4>
<table><tr><th>Zeit</th><th>ich</th><th>er</th><th>sie (Pl.)</th></tr><tr><td>Präsens</td><td>sum</td><td>est</td><td>sunt</td></tr><tr><td>Imperfekt</td><td>eram</td><td>erat</td><td>erant</td></tr><tr><td>Futur I</td><td>ero</td><td>erit</td><td>erunt</td></tr><tr><td>Perfekt</td><td>fui</td><td>fuit</td><td>fuerunt</td></tr><tr><td>Plusqu.</td><td>fueram</td><td>fuerat</td><td>fuerant</td></tr></table>
<h4>Vier wichtige Sonderlinge</h4>
${[["posse (können)",["possum","potes","potest","possumus","potestis","possunt"],"velle (wollen)",["volo","vis","vult","volumus","vultis","volunt"]],["ire (gehen)",["eo","is","it","imus","itis","eunt"],"ferre (tragen)",["fero","fers","fert","ferimus","fertis","ferunt"]]].map(g => "<table><tr><th>Person</th><th>"+g[0]+"</th><th>"+g[2]+"</th></tr>"+LAT_PERS.map((p,i) => "<tr><td>"+p+"</td><td>"+g[1][i]+"</td><td>"+g[3][i]+"</td></tr>").join("")+"</table>").join("")}`,

"latein.passiv": `
<h4>Aktiv und Passiv</h4>
<p>Im <b>Aktiv</b> tut das Subjekt etwas. Im <b>Passiv</b> wird mit ihm etwas getan.</p>
<div class="bsp">Dominus servum voca<b>t</b>. = Der Herr ruft den Sklaven.<br>Servus a domino voca<b>tur</b>. = Der Sklave wird vom Herrn gerufen.</div>
<h4>Die Endungen</h4>
<table><tr><th></th><th>Aktiv</th><th>Passiv</th><th>Beispiel</th></tr>${[["-o, -m","-r"],["-s","-ris"],["-t","-tur"],["-mus","-mur"],["-tis","-mini"],["-nt","-ntur"]].map((x,i) => "<tr><td>"+LAT_PERS[i]+"</td><td>"+x[0]+"</td><td>"+x[1]+"</td><td>"+latVerb(latV("laudare"),"prp")[i]+"</td></tr>").join("")}</table>
<p>Mit denselben Endungen gehen auch Imperfekt (lauda<b>ba</b>tur = er wurde gelobt) und Futur (lauda<b>bi</b>tur = er wird gelobt werden).</p>
<h4>Von wem? Wodurch?</h4>
<ul><li>Person: <b>a/ab + Ablativ</b>: a matre vocatur = er wird von der Mutter gerufen.</li><li>Sache: nur <b>Ablativ</b>: muris defenditur = sie wird durch Mauern verteidigt.</li></ul>
<h4>Perfekt Passiv: zwei Wörter</h4>
<p>Partizip + Form von esse. Das Partizip richtet sich nach dem Subjekt.</p>
<table><tr><th>Latein</th><th>Deutsch</th></tr><tr><td>servus vocat<b>us</b> est</td><td>der Sklave ist gerufen worden</td></tr><tr><td>puella vocat<b>a</b> est</td><td>das Mädchen ist gerufen worden</td></tr><tr><td>milites miss<b>i</b> erant</td><td>die Soldaten waren geschickt worden</td></tr></table>
<div class="achtung">vocatus <b>est</b> heißt nicht „er wird gerufen“, sondern „er <b>ist</b> gerufen <b>worden</b>“.</div>`,

"latein.pronomen": `
<h4>Ich, du, wir, ihr</h4>
<table><tr><th>Fall</th><th>ich</th><th>du</th><th>wir</th><th>ihr</th></tr><tr><td>Nominativ</td><td>ego</td><td>tu</td><td>nos</td><td>vos</td></tr><tr><td>Dativ</td><td>mihi</td><td>tibi</td><td>nobis</td><td>vobis</td></tr><tr><td>Akkusativ</td><td>me</td><td>te</td><td>nos</td><td>vos</td></tr><tr><td>Ablativ</td><td>me</td><td>te</td><td>nobis</td><td>vobis</td></tr></table>
<p>„Mit mir“ heißt <b>mecum</b>, „mit dir“ <b>tecum</b>.</p>
<h4>is, ea, id: er, sie, es</h4>
<table><tr><th>Singular</th><th>der</th><th>die</th><th>das</th></tr><tr><td>Nominativ</td><td>is</td><td>ea</td><td>id</td></tr><tr><td>Genitiv</td><td>eius</td><td>eius</td><td>eius</td></tr><tr><td>Dativ</td><td>ei</td><td>ei</td><td>ei</td></tr><tr><td>Akkusativ</td><td>eum</td><td>eam</td><td>id</td></tr><tr><td>Ablativ</td><td>eo</td><td>ea</td><td>eo</td></tr></table>
<div class="achtung"><b>Suam</b> villam videt = Er sieht sein <b>eigenes</b> Landhaus. Villam <b>eius</b> videt = Er sieht das Landhaus eines <b>anderen</b>.</div>
<h4>Relativpronomen: der, die, das</h4>
<table><tr><th>Singular</th><th>der</th><th>die</th><th>das</th></tr><tr><td>Nominativ</td><td>qui</td><td>quae</td><td>quod</td></tr><tr><td>Genitiv</td><td>cuius</td><td>cuius</td><td>cuius</td></tr><tr><td>Dativ</td><td>cui</td><td>cui</td><td>cui</td></tr><tr><td>Akkusativ</td><td>quem</td><td>quam</td><td>quod</td></tr><tr><td>Ablativ</td><td>quo</td><td>qua</td><td>quo</td></tr></table>
<div class="merk">Geschlecht und Zahl kommen vom <b>Bezugswort</b>, der Fall kommt aus dem <b>Relativsatz</b>.</div>
<div class="bsp">amicus, <b>qui</b> venit = der Freund, <b>der</b> kommt<br>amicus, <b>quem</b> video = der Freund, <b>den</b> ich sehe</div>
<h4>Zeigen: hic und ille</h4>
<p><b>hic, haec, hoc</b> = dieser (nah). <b>ille, illa, illud</b> = jener (weiter weg). <b>ipse</b> = selbst.</p>`,

"latein.aci": `
<h4>Was ist ein AcI?</h4>
<p>AcI heißt <b>Akkusativ mit Infinitiv</b>. Im Deutschen gibt es das auch: Ich höre <b>den Vater kommen</b>. Im Latein ist es viel häufiger.</p>
<h4>So erkennst du ihn</h4>
<ol><li>Such ein <b>Kopfverb</b>: sagen, glauben, wissen, sehen, hören.</li><li>Such einen <b>Akkusativ</b>.</li><li>Such einen <b>Infinitiv</b>.</li></ol>
<h4>So übersetzt du ihn</h4>
<div class="merk">Kopfverb + „<b>dass</b>“. Der Akkusativ wird zum <b>Subjekt</b>, der Infinitiv zum <b>Verb</b>.</div>
<div class="bsp"><b>Marcus videt puellam ridere.</b><br>Marcus sieht, | dass | das Mädchen | lacht.</div>
<h4>Gleichzeitig oder vorher?</h4>
<table><tr><th>Infinitiv</th><th>Bedeutung</th><th>Beispiel</th></tr><tr><td>Präsens (venire)</td><td>gleichzeitig</td><td>Audio eum venire. = Ich höre, dass er kommt.</td></tr><tr><td>Perfekt (venisse)</td><td>vorher</td><td>Audio eum venisse. = Ich höre, dass er gekommen ist.</td></tr></table>
<p>Den Infinitiv Perfekt bildet man aus dem Perfektstamm + <b>-isse</b>: laudav<b>isse</b>, mis<b>isse</b>. Im Passiv endet der Infinitiv Präsens auf <b>-ri</b> oder <b>-i</b>: lauda<b>ri</b>, mitt<b>i</b>.</p>
<h4>se oder eum?</h4>
<div class="bsp">Marcus dicit <b>se</b> venire. = Marcus sagt, dass <b>er (selbst)</b> kommt.<br>Marcus dicit <b>eum</b> venire. = Marcus sagt, dass <b>er (ein anderer)</b> kommt.</div>`,

"latein.partizip": `
<h4>Zwei Partizipien</h4>
<p><b>PPA</b> heißt Partizip Präsens Aktiv, <b>PPP</b> heißt Partizip Perfekt Passiv.</p>
<table><tr><th></th><th>PPA</th><th>PPP</th></tr><tr><td>Form</td><td>laudans, laudantis</td><td>laudatus, -a, -um</td></tr><tr><td>wörtlich</td><td>lobend</td><td>gelobt</td></tr><tr><td>Zeit</td><td>gleichzeitig</td><td>vorher</td></tr></table>
<h4>Wichtige PPP zum Mitlernen</h4>
<table><tr><th>Nennform</th><th>PPP</th><th>Fremdwort</th></tr><tr><td>mittere</td><td>missus</td><td>Mission</td></tr><tr><td>scribere</td><td>scriptus</td><td>Skript</td></tr><tr><td>videre</td><td>visus</td><td>Vision</td></tr><tr><td>capere</td><td>captus</td><td>englisch: capture</td></tr><tr><td>facere</td><td>factus</td><td>Faktum</td></tr><tr><td>ducere</td><td>ductus</td><td>Aquädukt</td></tr></table>
<h4>Wie übersetzt man ein Partizip?</h4>
<p>Such zuerst das Wort, zu dem es passt (Fall, Zahl, Geschlecht). Dann wähle eine schöne Übersetzung:</p>
<div class="bsp"><b>Servus a domino vocatus venit.</b><br>Nebensatz: Nachdem der Sklave vom Herrn gerufen worden war, kam er.<br>Relativsatz: Der Sklave, der vom Herrn gerufen worden war, kam.<br>Zwei Hauptsätze: Der Sklave wurde vom Herrn gerufen und kam.</div>
<p>Passende Bindewörter: <b>während</b> (PPA), <b>nachdem</b> (PPP), <b>weil</b>, <b>obwohl</b>. Der Zusammenhang entscheidet.</p>
<h4>Ein erster Blick auf den Ablativus absolutus</h4>
<p>Manchmal stehen ein Nomen und ein Partizip gemeinsam im <b>Ablativ</b> und gehören zu keinem anderen Wort im Satz. Auch das löst man mit einem Nebensatz auf.</p>
<div class="bsp"><b>Troia capta</b> Graeci domum navigaverunt.<br><b>Nachdem Troja erobert worden war</b>, segelten die Griechen nach Hause.</div>
<div class="tipp">In manchen Schulbüchern kommt der Ablativus absolutus erst in der 5. Klasse. Frag nach, ob er zum Prüfungsstoff gehört.</div>`,

"latein.konjunktiv": `
<h4>Wie sieht der Konjunktiv aus?</h4>
<table><tr><th>Zeit</th><th>So geht es</th><th>Beispiel</th></tr><tr><td>Präsens, a-Konjugation</td><td>a wird zu e</td><td>laudem, laudes, laudet</td></tr><tr><td>Präsens, alle anderen</td><td>-a- einfügen</td><td>videam, audiam, mittam</td></tr><tr><td>Imperfekt</td><td>Infinitiv + Endung</td><td>lauda&shy;rem, lauda&shy;res, lauda&shy;ret</td></tr><tr><td>Plusquam&shy;perfekt</td><td>Inf. Perfekt + Endung</td><td>laudavis&shy;sem, laudavis&shy;ses</td></tr><tr><td>esse</td><td></td><td>sim (Präsens), essem (Imperfekt)</td></tr></table>
<h4>ut und ne: die Absicht</h4>
<div class="merk"><b>ut</b> + Konjunktiv = damit &nbsp; <b>ne</b> + Konjunktiv = damit nicht</div>
<div class="bsp">Curro, <b>ut</b> amicum videam. = Ich laufe, damit ich den Freund sehe.<br>Curro, <b>ne</b> sero veniam. = Ich laufe, damit ich nicht zu spät komme.</div>
<p>Steht im Hauptsatz „so“ (ita, tam, tantus), heißt ut <b>dass</b> (Folge): Tam laetus erat, ut rideret. = Er war so froh, dass er lachte.</p>
<h4>cum: als, nachdem, weil, obwohl</h4>
<table><tr><th>Form</th><th>Zeit</th><th>Beispiel</th></tr><tr><td>cum + Konj. Imperfekt</td><td>gleichzeitig</td><td>cum veniret = als er kam</td></tr><tr><td>cum + Konj. Plusqu.</td><td>vorher</td><td>cum venisset = nachdem er gekommen war</td></tr></table>
<div class="achtung">cum + <b>Ablativ</b> heißt „mit“: cum amico. Schau also immer, was danach kommt.</div>
<h4>Wünsche und „was wäre, wenn“</h4>
<ul><li>Im Hauptsatz: <b>Gaudeamus!</b> = Freuen wir uns!</li><li>Mit si: <b>Si dives essem</b>, navem emerem. = Wenn ich reich wäre, würde ich ein Schiff kaufen.</li></ul>
<div class="tipp">In Nebensätzen mit ut, ne und cum nimmst du im Deutschen meistens die ganz normale Form.</div>`,

"latein.texte": `
<h4>In fünf Schritten durch jeden Text</h4>
<ol><li><b>Überblick</b>: Überschrift, Namen und Wortangaben lesen. Worum könnte es gehen?</li><li><b>Verben</b> suchen und unterstreichen: Person? Zeit?</li><li><b>Subjekt</b> dazu suchen (Nominativ). Fehlt es, steckt es in der Verb-Endung.</li><li><b>Objekte und Umstände</b> dazugeben. AcI, Partizip oder Nebensatz?</li><li><b>Schönes Deutsch</b>: Lies deine Übersetzung laut. Klingt sie wie ein echter Satz?</li></ol>
<h4>Ein Beispiel</h4>
<div class="bsp"><b>Puella, quae in silva ambulabat, subito lupum vidit.</b><br>1. Verben: ambulabat (sie spazierte), vidit (sie sah)<br>2. Subjekt: puella (das Mädchen)<br>3. Relativsatz: quae in silva ambulabat = das im Wald spazierte<br>4. Objekt: lupum (den Wolf)<br>→ Das Mädchen, das im Wald spazierte, sah plötzlich einen Wolf.</div>
<h4>Kleine Wörter, große Hilfe</h4>
<p>Bindewörter zeigen dir, wie die Geschichte weitergeht: <b>sed</b> (aber), <b>itaque</b> (deshalb), <b>tum</b> (dann), <b>subito</b> (plötzlich), <b>postquam</b> (nachdem), <b>quod</b> (weil), <b>tandem</b> (endlich).</p>
<h4>Mit dem Wörterbuch arbeiten</h4>
<p>Im Wörterbuch stehen nur <b>Grundformen</b>. Führe das Wort zuerst zurück: <b>militibus</b> → Stamm milit- → <b>miles</b>. <b>miserunt</b> → Perfektstamm mis- → <b>mittere</b>.</p>
<div class="achtung">Nimm nie einfach die erste Bedeutung. Probier aus, welche zum Satz passt.</div>`,

"latein.geschichte": `
<h4>Rom im Überblick</h4>
<div class="fig" data-g="romzeit" data-a='{"l":[["753 v. Chr.","Gründung Roms (Sage)"],["509 v. Chr.","Beginn der Republik"],["218 v. Chr.","Hannibal über die Alpen"],["44 v. Chr.","Ermordung Caesars"],["27 v. Chr.","Augustus, erster Kaiser"],["117 n. Chr.","größtes Reich (Trajan)"],["313 n. Chr.","Christentum erlaubt"],["476 n. Chr.","Ende von Westrom"]]}'>Die wichtigsten Daten der römischen Geschichte.</div>
<h4>Königszeit und Republik</h4>
<p>Der Sage nach regierten sieben Könige. Danach wurde Rom eine <b>Republik</b> (res publica): Zwei <b>Konsuln</b> führten ein Jahr lang den Staat, der <b>Senat</b> beriet. Lange stritten die adeligen <b>Patrizier</b> mit dem Volk, den <b>Plebejern</b>. Die <b>Volkstribune</b> konnten mit „veto“ (ich verbiete) Beschlüsse stoppen.</p>
<h4>Hannibal, Caesar, Augustus</h4>
<ul><li><b>Hannibal</b> aus Karthago zog mit Kriegselefanten über die Alpen. Am Ende siegte trotzdem Rom.</li><li><b>Caesar</b> eroberte Gallien und wurde Diktator auf Lebenszeit. An den <b>Iden des März</b> (15. März) 44 v. Chr. ermordeten ihn Senatoren, darunter Brutus.</li><li><b>Augustus</b>, sein Adoptivsohn, wurde der erste Kaiser. Mit ihm begann eine lange Zeit des Friedens im Inneren, die <b>Pax Romana</b>.</li></ul>
<h4>Die Römer in Österreich</h4>
<p>Um 15 v. Chr. kam das Gebiet südlich der Donau unter römische Herrschaft. Der größte Teil gehörte zur Provinz <b>Noricum</b>, der Osten zu <b>Pannonien</b>, der Westen zu <b>Rätien</b>. Die Donau war die Grenze, der <b>Limes</b>.</p>
<table><tr><th>Römischer Name</th><th>Heute</th></tr><tr><td>Vindobona</td><td>Wien</td></tr><tr><td>Carnuntum</td><td>bei Petronell (Niederösterreich)</td></tr><tr><td>Iuvavum</td><td>Salzburg</td></tr><tr><td>Lentia</td><td>Linz</td></tr><tr><td>Brigantium</td><td>Bregenz</td></tr><tr><td>Aguntum</td><td>bei Lienz (Osttirol)</td></tr></table>
<h4>Was blieb?</h4>
<p>Straßen, Städte, der Kalender, viele Rechtsbegriffe und unser Alphabet. Seit 2021 gehört der westliche Donaulimes zum <b>UNESCO-Welterbe</b>.</p>`,

"latein.wortschatz": `
<h4>Nomen: Staat, Krieg, Leben</h4>${latVok(LV8_N)}
<h4>Verben</h4>${latVok(LV8_V)}
<h4>Bindewörter und kleine Wörter</h4>${latVok(LV8_K)}
<h4>Sprichwörter, die man kennt</h4>
<table><tr><th>Latein</th><th>Deutsch</th></tr><tr><td>Veni, vidi, vici.</td><td>Ich kam, ich sah, ich siegte.</td></tr><tr><td>Alea iacta est.</td><td>Der Würfel ist gefallen.</td></tr><tr><td>Errare humanum est.</td><td>Irren ist menschlich.</td></tr><tr><td>Carpe diem.</td><td>Nutze den Tag.</td></tr><tr><td>Cogito, ergo sum.</td><td>Ich denke, also bin ich.</td></tr><tr><td>In vino veritas.</td><td>Im Wein liegt Wahrheit.</td></tr></table>
<h4>Vorsilben verraten viel</h4>
<table><tr><th>Vorsilbe</th><th>Bedeutung</th><th>Beispiel</th></tr><tr><td>ad-</td><td>hin</td><td>ad&shy;venire = ankommen</td></tr><tr><td>ex-</td><td>hinaus</td><td>exire = hinaus&shy;gehen</td></tr><tr><td>re-</td><td>zurück</td><td>redire = zurück&shy;gehen</td></tr><tr><td>con-</td><td>zusammen</td><td>convenire = zusammen&shy;kommen</td></tr></table>
<div class="tipp">Lern Verben mit allen Stammformen: capere, capio, cepi, captum. Das spart dir später viel Suchen.</div>`
});

latLernstoff();

/* ================= ÜBUNGEN ================= */
Object.assign(window.LERN_UEB, {
"latein.dekl": `
<li>Bilde den Akkusativ Singular: exercitus ;; dies ;; manus || exercitum ;; diem ;; manum</li>
<li>Steigere: longus ;; clarus || longus, longior, longissimus ;; clarus, clarior, clarissimus</li>
<li>Übersetze: maior ;; pessimus ;; melior || größer ;; der schlechteste, sehr schlecht ;; besser</li>
<li>Übersetze: Nihil est melius quam amicus bonus. || Nichts ist besser als ein guter Freund.</li>
<li class="plus">exercitus kann vier verschiedene Formen sein (mit kurzem oder langem u). Welche? || Nominativ und Genitiv Singular, Nominativ und Akkusativ Plural</li>`,
"latein.zeiten": `
<li>Übersetze: videbimus ;; audiet ;; mittent || wir werden sehen ;; er/sie/es wird hören ;; sie werden schicken</li>
<li>Übersetze: laudaveram ;; dixerat ;; miserant || ich hatte gelobt ;; er/sie/es hatte gesagt ;; sie hatten geschickt</li>
<li>Bestimme die Zeit: ducit ;; ducet ;; duxit || Präsens ;; Futur I ;; Perfekt</li>
<li>Übersetze: possum ;; volunt ;; imus || ich kann ;; sie wollen ;; wir gehen</li>
<li class="plus">Übersetze: Postquam amici venerunt, Marcus laetus erat. || Nachdem die Freunde gekommen waren, war Marcus froh. (Nach postquam steht im Latein das Perfekt.)</li>`,
"latein.passiv": `
<li>Übersetze: amantur ;; vocor ;; audimur || sie werden geliebt ;; ich werde gerufen ;; wir werden gehört</li>
<li>Setz ins Passiv: portat ;; vident ;; mittit || portatur ;; videntur ;; mittitur</li>
<li>Übersetze: Epistula a puella scripta est. || Der Brief ist vom Mädchen geschrieben worden.</li>
<li>Setz den Satz ins Passiv: Rex milites mittit. || Milites a rege mittuntur.</li>
<li class="plus">„videtur“ heißt „er wird gesehen“ und noch etwas anderes. Übersetze: Marcus laetus esse videtur. || Marcus scheint froh zu sein. (videri = scheinen)</li>`,
"latein.pronomen": `
<li>Übersetze: Tibi donum do. ;; Me vides. ;; Eum audio. || Ich gebe dir ein Geschenk. ;; Du siehst mich. ;; Ich höre ihn.</li>
<li>Setz das Relativpronomen ein: puella, … ridet ;; amicus, … voco || quae ;; quem</li>
<li>Übersetze: Servus, cui dominus libertatem dedit, laetus est. || Der Sklave, dem der Herr die Freiheit gab, ist froh.</li>
<li>Dieser oder jener? hic puer ;; illa urbs || dieser Bub ;; jene Stadt</li>
<li class="plus">Erkläre den Unterschied: Marcus amicum suum videt. – Marcus amicum eius videt. || suum: seinen eigenen Freund ;; eius: den Freund eines anderen</li>`,
"latein.aci": `
<li>Übersetze: Video servum laborare. || Ich sehe, dass der Sklave arbeitet.</li>
<li>Übersetze: Magister dicit pueros bonos esse. || Der Lehrer sagt, dass die Buben gut (brav) sind.</li>
<li>Übersetze: Audimus hostes fugisse. || Wir hören, dass die Feinde geflohen sind.</li>
<li>Verwandle in einen AcI nach „Scio“: Amicus venit. || Scio amicum venire.</li>
<li class="plus">Übersetze: Puella putat se a matre vocari. || Das Mädchen glaubt, dass es (selbst) von der Mutter gerufen wird.</li>`,
"latein.partizip": `
<li>PPA oder PPP? vocatus ;; vocans ;; missa || PPP ;; PPA ;; PPP</li>
<li>Übersetze: urbs capta ;; puer dormiens ;; verba dicta || die eroberte Stadt ;; der schlafende Bub ;; die gesagten Worte</li>
<li>Übersetze auf zwei Arten: Hostes victi fugerunt. || Nachdem die Feinde besiegt worden waren, flohen sie. / Die Feinde wurden besiegt und flohen.</li>
<li>Zu welchem Wort gehört das Partizip? Marcus epistulam ab amico missam legit. || missam gehört zu epistulam: den Brief, der vom Freund geschickt worden ist</li>
<li class="plus">Übersetze: Epistula lecta puella risit. (legere, lectum = lesen) || Nachdem der Brief gelesen worden war, lachte das Mädchen. Schöner: Nachdem das Mädchen den Brief gelesen hatte, lachte es.</li>`,
"latein.konjunktiv": `
<li>Indikativ oder Konjunktiv? laudat ;; laudet ;; audiret || Indikativ ;; Konjunktiv ;; Konjunktiv</li>
<li>Übersetze: Venio, ut tecum ludam. || Ich komme, damit ich mit dir spiele (um mit dir zu spielen).</li>
<li>Übersetze: Cum in foro essem, amicum vidi. || Als ich auf dem Forum war, sah ich einen Freund.</li>
<li>cum = mit oder als? cum matre ;; cum mater vocaret || mit (Ablativ) ;; als (Konjunktiv)</li>
<li class="plus">Übersetze: Si tempus haberem, librum legerem. || Wenn ich Zeit hätte, würde ich ein Buch lesen.</li>`,
"latein.texte": `
<li>Führe auf die Grundform zurück: regibus ;; viderunt ;; corpora || rex ;; videre ;; corpus</li>
<li>Übersetze: Nauta diu in mari erat. Tandem terram vidit et laetus clamavit. (nauta = Seemann, diu = lange, terra = Land) || Der Seemann war lange auf dem Meer. Endlich sah er Land und rief froh.</li>
<li>Übersetze: Rex, quem omnes timebant, filiam pulchram habebat. (omnes = alle) || Der König, den alle fürchteten, hatte eine schöne Tochter.</li>
<li class="plus">Schreib die Geschichte vom Holzpferd in drei einfachen lateinischen Sätzen. || z. B. Graeci equum magnum aedificant. Troiani equum in urbem ducunt. Nocte Graeci urbem capiunt.</li>`,
"latein.geschichte": `
<li>Ordne nach der Zeit: Augustus, Romulus, Hannibal, Caesar || Romulus, Hannibal, Caesar, Augustus</li>
<li>Wie heißen diese Orte heute? Vindobona ;; Iuvavum ;; Lentia || Wien ;; Salzburg ;; Linz</li>
<li>Warum gab es zwei Konsuln und nicht einen? || Damit keiner allein zu mächtig wird. Sie kontrollierten einander, und nach einem Jahr war Schluss.</li>
<li class="plus">Manche Senatoren hielten den Mord an Caesar für richtig, andere für ein Verbrechen. Finde für jede Seite ein Argument. || z. B. Dafür: Er wollte allein herrschen. Dagegen: Mord löst nichts, und danach kam ein neuer Bürgerkrieg.</li>`,
"latein.wortschatz": `
<li>Übersetze: itaque ;; tamen ;; postquam || deshalb ;; dennoch ;; nachdem</li>
<li>Was steckt drin? Manuskript ;; Exit ;; Republik || manus (Hand) + scriptum (geschrieben) ;; exit = er geht hinaus ;; res publica (öffentliche Sache)</li>
<li>Übersetze: Caesar hostes vicit et pacem fecit. || Caesar besiegte die Feinde und machte Frieden.</li>
<li>Wann könntest du „Errare humanum est“ sagen? || Wenn jemand einen Fehler gemacht hat und du ihn trösten willst.</li>
<li class="plus">Finde drei Fremdwörter mit der Vorsilbe re- (zurück, wieder). || z. B. reagieren, reparieren, recyceln, Reform, Rekord</li>`
});
