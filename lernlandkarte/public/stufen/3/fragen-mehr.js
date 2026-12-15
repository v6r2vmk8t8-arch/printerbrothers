/* 3. Schulstufe – zusätzliche Quizfragen, damit jedes Thema mindestens 20 Fragen hat
   (dann hat das Quiz 10 Fragen und bei jedem Versuch kommen andere). Format wie in daten.js:
   MC(frage, richtig, [falsch, …], erklärung) · NUM(frage, zahl, erklärung, einheit) */
(function () {
  'use strict';
  if (typeof DATA === 'undefined') return;
  function more(rid, tid, list) {
    var r = DATA.find(function (x) { return x.id === rid; }); var b = r && r.tb.find(function (x) { return x.id === tid; });
    if (b && b.pool) list.forEach(function (q) { b.pool.push(q); });
  }

  /* ---------- Deutsch ---------- */
  more('deutsch', 'sprechen', [
    MC('Welches Wort passt gut, um beim Erzählen etwas Neues anzukündigen?', 'Plötzlich', ['Und', 'Dann dann', 'Äh'], 'Mit „plötzlich“ wird es spannend.'),
    MC('In welcher Reihenfolge erzählst du ein Erlebnis?', 'So, wie es passiert ist', ['Vom Ende zum Anfang', 'Ganz durcheinander', 'Nur das Ende'], 'Der Reihe nach, sonst kommt der Zuhörer nicht mit.'),
    MC('Woran merkt man, dass jemand gut zuhört?', 'Er schaut den Sprecher an und unterbricht nicht.', ['Er spielt mit dem Handy.', 'Er redet dazwischen.', 'Er schaut aus dem Fenster.'], ''),
    MC('Was hilft dir, ein Gedicht auswendig zu lernen?', 'Strophe für Strophe laut üben und jeden Tag wiederholen', ['Einmal still lesen', 'Nur die erste Zeile lernen', 'Das Gedicht abschreiben und weglegen'], ''),
    MC('Wie zeigst du in der Klasse, dass du etwas sagen möchtest?', 'Ich zeige auf und warte.', ['Ich rufe laut hinein.', 'Ich stehe auf und gehe nach vorne.', 'Ich klopfe auf den Tisch.'], ''),
    MC('Welche Frage passt, wenn ein Kind von seinem Urlaub erzählt?', 'Was hat dir am besten gefallen?', ['Warum redest du so lang?', 'Bin ich jetzt dran?', 'Hast du Hunger?'], 'Eine passende Frage zeigt, dass du zugehört hast.'),
    MC('Jemand ist anderer Meinung als du. Was ist fair?', 'Ich höre zu und sage dann ruhig meine Meinung.', ['Ich schreie lauter.', 'Ich lache ihn aus.', 'Ich gehe einfach weg.'], ''),
    MC('Welcher Satz ist eine Ich-Botschaft?', 'Ich ärgere mich, wenn du mich unterbrichst.', ['Du bist immer so gemein!', 'Du nervst!', 'Hör auf!'], 'Eine Ich-Botschaft sagt, wie es dir geht.'),
    MC('Was solltest du beim Vortragen vor der Klasse tun?', 'Ins Publikum schauen', ['Auf den Boden schauen', 'Ganz leise flüstern', 'Möglichst schnell sprechen'], ''),
    MC('Welches Wort passt ans Ende einer Erzählung?', 'Zum Schluss', ['Zuerst', 'Es war einmal', 'Am Anfang'], ''),
    MC('Wie bedankst du dich höflich für ein Geschenk?', 'Vielen Dank, darüber freue ich mich sehr!', ['Gib her!', 'Ist das alles?', 'Okay.'], ''),
    MC('Wie fragst du höflich nach dem Weg?', 'Entschuldigung, wie komme ich bitte zum Bahnhof?', ['Wo ist der Bahnhof?!', 'Bahnhof!', 'Sag mir den Weg!'], ''),
    MC('Was ist eine Gesprächsregel?', 'Andere ausreden lassen', ['Immer als Erster reden', 'Möglichst laut sein', 'Anderen ins Wort fallen'], ''),
    MC('Ein Kind erzählt, dass sein Hase gestorben ist. Wie reagierst du?', 'Das tut mir leid. Wie hieß er denn?', ['Na und?', 'Ich habe einen Hund.', 'Das ist lustig.'], 'Mitgefühl zeigen und zuhören.')
  ]);
  more('deutsch', 'schreiben', [
    MC('Welcher Satz ist ein spannender Anfang?', 'Plötzlich hörte ich ein lautes Krachen.', ['Ich bin aufgestanden.', 'Es war ein Tag.', 'Dann war es so.'], ''),
    MC('In welcher Zeit schreibst du meistens eine Erlebniserzählung?', 'In der Vergangenheit', ['In der Zukunft', 'In der Gegenwart', 'Ohne Zeitwörter'], 'Erzählungen stehen meist in der Vergangenheit: ich ging, ich sah.'),
    MC('In welcher Zeit schreibst du eine Tierbeschreibung?', 'In der Gegenwart', ['In der Vergangenheit', 'In der Zukunft', 'Das ist egal'], 'Eine Beschreibung sagt, wie etwas ist: Der Igel hat Stacheln.'),
    MC('Welches Wort passt statt „sagen“, wenn jemand sehr leise spricht?', 'flüstern', ['schreien', 'rufen', 'brüllen'], ''),
    MC('Welches Wort passt statt „sagen“, wenn jemand etwas wissen will?', 'fragen', ['antworten', 'lachen', 'schweigen'], ''),
    MC('Welcher Satzanfang macht eine Geschichte abwechslungsreich?', 'Danach', ['Und dann und dann', 'Dann dann', 'Und'], 'Verschiedene Satzanfänge: danach, später, plötzlich, zum Schluss.'),
    MC('Was steht in einer Einladung auf jeden Fall?', 'Was, wann und wo', ['Nur der Name', 'Das Wetter', 'Die Lieblingsfarbe'], ''),
    MC('Wie endet ein Brief an einen Freund?', 'Liebe Grüße, dein …', ['Sehr geehrte Damen und Herren', 'Hochachtungsvoll', 'Ende.'], ''),
    MC('Welcher Teil der Geschichte erzählt, wie alles ausgeht?', 'Der Schluss', ['Die Einleitung', 'Die Überschrift', 'Der Hauptteil'], ''),
    MC('Welche Überschrift passt zu einer Geschichte über einen verlorenen Hund?', 'Wo ist Bello?', ['Mein Frühstück', 'Der Winter', 'Die Schultasche'], 'Die Überschrift macht neugierig und passt zum Inhalt.'),
    MC('Was beschreibst du bei einer Person?', 'Aussehen, Kleidung und besondere Merkmale', ['Was sie gestern gegessen hat', 'Ihre Telefonnummer', 'Ihr Passwort'], ''),
    MC('Welches Wiewort beschreibt eine Katze genau?', 'getigert', ['gut', 'schön', 'toll'], 'Genaue Wiewörter helfen beim Beschreiben.'),
    MC('Welches Satzzeichen setzt du am Ende eines Ausrufs?', 'Ein Rufzeichen (!)', ['Einen Beistrich (,)', 'Einen Doppelpunkt (:)', 'Gar keines'], ''),
    MC('Du hast eine Geschichte fertig geschrieben. Was machst du als Nächstes?', 'Ich lese sie noch einmal durch und verbessere sie.', ['Ich werfe sie weg.', 'Ich schreibe gleich die nächste.', 'Nichts mehr.'], '')
  ]);
  more('deutsch', 'rechtschreibung', [
    MC('Welches Wort ist richtig geschrieben?', 'Sonne', ['Sone', 'Sonnne', 'sonne'], 'Nomen groß, kurzer Selbstlaut → doppeltes n.'),
    MC('Welches Wort ist richtig geschrieben?', 'Fahrrad', ['Fahrad', 'Farrad', 'Fahrat'], 'fahr + Rad.'),
    MC('Welches Wort ist richtig geschrieben?', 'Uhr', ['Ur', 'Uhrr', 'Hur'], 'Uhr mit Dehnungs-h.'),
    MC('Welches Wort ist richtig geschrieben?', 'Kiefer', ['Kifer', 'Kiehfer', 'Kieffer'], ''),
    MC('Welches Wort ist richtig geschrieben?', 'Mäuse', ['Meuse', 'Mäuße', 'Meuße'], 'Von „Maus“ → äu.'),
    MC('Welches Wort ist richtig geschrieben?', 'Hände', ['Hende', 'Händde', 'Hennde'], 'Von „Hand“ → ä.'),
    MC('d oder t? Wie schreibt man „Wal_“ (viele Bäume)?', 'Wald, weil es „Wälder“ heißt', ['Walt, weil man t hört', 'Walld', 'Walth'], 'Verlängern hilft.'),
    MC('b oder p? Wie schreibt man „Kor_“?', 'Korb, weil es „Körbe“ heißt', ['Korp', 'Korpp', 'Korbb'], 'Verlängern hilft.'),
    MC('Welches Wort schreibt man groß?', 'Freude', ['freuen', 'fröhlich', 'freundlich'], 'Nomen schreibt man groß: die Freude.'),
    MC('Welcher Satz ist richtig geschrieben?', 'Am Montag gehen wir ins Kino.', ['am Montag gehen wir ins kino.', 'Am montag gehen wir ins Kino.', 'Am Montag Gehen wir ins Kino.'], 'Satzanfang und Nomen groß.'),
    MC('Welches Wort ist richtig geschrieben?', 'Schiff', ['Schif', 'Schief', 'Schiv'], ''),
    MC('Welches Wort steht im Wörterbuch zuerst?', 'Baum', ['Birne', 'Brot', 'Buch'], 'Nach dem ABC: Ba vor Bi, Br, Bu.'),
    MC('Welches Wort ist richtig geschrieben?', 'Straße', ['Strasse', 'Strase', 'Straaße'], 'Nach langem a steht ß.'),
    MC('Welches Wort reimt sich und schreibt sich auch mit „ie“ wie „Spiel“?', 'Ziel', ['Zil', 'Zihl', 'Ziehl'], '')
  ]);
  more('deutsch', 'sprachbetrachtung', [
    MC('Welches Wort ist ein Adjektiv (Wiewort)?', 'leise', ['Lampe', 'laufen', 'unter'], 'Adjektive sagen, wie etwas ist.'),
    MC('Wie heißt die Mehrzahl von „Maus“?', 'Mäuse', ['Mause', 'Mäuser', 'Mausen'], ''),
    MC('Wie heißt die Mehrzahl von „Kind“?', 'Kinder', ['Kinds', 'Kinde', 'Kindern'], ''),
    MC('Welcher Artikel passt: „___ Sonne“?', 'die', ['der', 'das', 'den'], ''),
    MC('Welcher Artikel passt: „___ Baum“?', 'der', ['die', 'das', 'dem'], ''),
    MC('Wie heißt „laufen“ in der Mitvergangenheit: „Gestern ___ ich.“?', 'lief', ['laufte', 'läufte', 'gelauft'], ''),
    MC('Wie heißt „essen“ in der Vergangenheit: „Ich habe ___.“?', 'gegessen', ['geesst', 'geessen', 'gessen'], ''),
    MC('Ergänze: gut – besser – am …', 'besten', ['gutesten', 'bessersten', 'gutsten'], 'Eine Ausnahme beim Steigern.'),
    MC('Welcher Satz ist ein Aufforderungssatz?', 'Mach bitte das Fenster zu!', ['Das Fenster ist offen.', 'Ist das Fenster offen?', 'Gestern war das Fenster offen.'], ''),
    MC('Welches Wort ist ein Verb (Zeitwort)?', 'schwimmen', ['Schwimmbad', 'nass', 'neben'], ''),
    MC('Welches zusammengesetzte Nomen entsteht aus „Haus“ und „Tür“?', 'die Haustür', ['der Haustür', 'das Haustür', 'die Türhaus'], 'Der Artikel richtet sich nach dem letzten Wort.'),
    MC('Welches Wort gehört zur Wortfamilie „fahren“?', 'Fahrrad', ['Farbe', 'Fahne', 'Ferien'], ''),
    MC('Welches Wort ist das Gegenteil von „hell“?', 'dunkel', ['groß', 'laut', 'schön'], ''),
    MC('Wie viele Silben hat „Schmetterling“?', '3', ['2', '4', '5'], 'Schmet-ter-ling.')
  ]);

  /* ---------- Sachunterricht ---------- */
  more('sachunterricht', 'natur', [
    MC('Welches Tier ist ein Insekt?', 'Biene', ['Spinne', 'Regenwurm', 'Schnecke'], 'Insekten haben 6 Beine.'),
    MC('Wie viele Beine hat ein Insekt?', '6', ['4', '8', '10'], ''),
    MC('Welches Tier ist ein Säugetier?', 'Maus', ['Frosch', 'Amsel', 'Forelle'], 'Säugetiere trinken als Junge Milch.'),
    MC('Welcher Baum ist ein Laubbaum?', 'Buche', ['Fichte', 'Tanne', 'Kiefer'], ''),
    MC('Welcher Teil der Pflanze lockt Bienen an?', 'Die Blüte', ['Die Wurzel', 'Der Stängel', 'Die Rinde'], ''),
    MC('Was macht die Biene beim Blütenbesuch nebenbei?', 'Sie bestäubt die Blüten.', ['Sie gießt die Blüten.', 'Sie schneidet Blätter ab.', 'Sie gräbt Löcher.'], ''),
    MC('Was frisst ein Eichhörnchen gern?', 'Nüsse und Samen', ['Fische', 'Mäuse', 'Gras'], ''),
    MC('Wie nennt man ein junges Pferd?', 'Fohlen', ['Kalb', 'Lamm', 'Ferkel'], ''),
    MC('Was wird aus einer Kaulquappe?', 'Ein Frosch', ['Ein Fisch', 'Eine Schnecke', 'Ein Käfer'], ''),
    MC('Was wird aus einer Raupe?', 'Ein Schmetterling', ['Eine Biene', 'Ein Käfer', 'Eine Spinne'], ''),
    MC('Welches Tier lebt unter der Erde und ist gut für den Boden?', 'Regenwurm', ['Storch', 'Hase', 'Biene'], 'Er lockert den Boden und macht Humus.'),
    MC('Ordne: Gras → Hase → …', 'Fuchs', ['Löwenzahn', 'Regenwurm', 'Blatt'], 'Der Fuchs frisst den Hasen.'),
    MC('In welcher Jahreszeit blühen Schneeglöckchen?', 'Im Spätwinter und Frühling', ['Im Hochsommer', 'Im Herbst', 'Nie'], ''),
    MC('Woran erkennst du das Alter eines gefällten Baumes?', 'An den Jahresringen', ['An den Blättern', 'An der Wurzel', 'An der Farbe'], 'Jedes Jahr kommt ein Ring dazu.')
  ]);
  more('sachunterricht', 'mensch', [
    MC('Womit hören wir?', 'Mit den Ohren', ['Mit der Nase', 'Mit der Zunge', 'Mit der Haut'], ''),
    MC('Mit welchem Sinnesorgan spürst du, ob etwas warm ist?', 'Mit der Haut', ['Mit den Augen', 'Mit den Ohren', 'Mit der Nase'], ''),
    MC('Wie viele Sinne hat der Mensch (die bekannten)?', '5', ['3', '4', '7'], 'Sehen, hören, riechen, schmecken, tasten.'),
    MC('Welche Nummer ist der Polizei-Notruf in Österreich?', '133', ['144', '122', '112'], '112 ist der europäische Notruf.'),
    MC('Welcher europäische Notruf funktioniert in ganz Europa?', '112', ['133', '144', '122'], ''),
    MC('Was gehört zu einem gesunden Frühstück?', 'Vollkornbrot und Obst', ['Chips und Cola', 'Schokolade', 'Nur Kaffee'], ''),
    MC('Wie viel Schlaf brauchen Kinder in deinem Alter ungefähr?', 'Etwa 10 Stunden', ['Etwa 4 Stunden', 'Etwa 6 Stunden', 'Etwa 15 Stunden'], ''),
    MC('Was tust du zuerst bei einem kleinen Schnitt in den Finger?', 'Wunde sauber machen und ein Pflaster draufgeben', ['Nichts tun', 'Salz drauf streuen', 'Daran lecken'], ''),
    MC('Welche Knochen schützen dein Gehirn?', 'Der Schädel', ['Die Rippen', 'Das Becken', 'Die Wirbelsäule'], ''),
    MC('Was schützen die Rippen?', 'Herz und Lunge', ['Den Magen allein', 'Die Füße', 'Die Augen'], ''),
    MC('Wohin gelangt die Luft, die du einatmest?', 'In die Lunge', ['In den Magen', 'Ins Herz', 'In die Leber'], ''),
    MC('Warum soll man sich vor dem Essen die Hände waschen?', 'Damit keine Krankheitskeime ins Essen kommen', ['Damit das Essen besser schmeckt', 'Weil es so üblich ist', 'Damit die Hände warm werden'], ''),
    MC('Was macht dein Herz, wenn du schnell läufst?', 'Es schlägt schneller.', ['Es bleibt stehen.', 'Es schlägt langsamer.', 'Nichts.'], ''),
    MC('Welches Lebensmittel enthält viel Kalzium für starke Knochen?', 'Milch', ['Zucker', 'Limonade', 'Gummibärchen'], '')
  ]);
  more('sachunterricht', 'technik', [
    MC('Was wird von einem Magneten NICHT angezogen?', 'Ein Holzlöffel', ['Eine Büroklammer aus Eisen', 'Ein Eisennagel', 'Eine Stecknadel'], 'Magnete ziehen Eisen an.'),
    MC('Wie nennt man die Enden eines Magneten?', 'Nordpol und Südpol', ['Anfang und Ende', 'Oben und Unten', 'Plus und Minus'], ''),
    MC('Zwei Nordpole werden aneinandergehalten. Was passiert?', 'Sie stoßen sich ab.', ['Sie ziehen sich an.', 'Nichts.', 'Sie werden heiß.'], 'Gleiche Pole stoßen sich ab.'),
    MC('Was sinkt im Wasser?', 'Ein Stein', ['Ein Korken', 'Ein Stück Holz', 'Ein Tischtennisball'], ''),
    MC('Was passiert mit Wasser im Gefrierfach?', 'Es wird zu Eis.', ['Es verdampft.', 'Es wird warm.', 'Es verschwindet.'], ''),
    MC('Wie nennt man es, wenn Wasser in einer Pfütze langsam verschwindet?', 'Verdunsten', ['Gefrieren', 'Schmelzen', 'Versickern lassen'], ''),
    MC('Woraus besteht eine Wolke?', 'Aus winzigen Wassertröpfchen', ['Aus Watte', 'Aus Rauch', 'Aus Staub allein'], ''),
    MC('Was braucht ein Feuer zum Brennen?', 'Brennstoff, Luft und Hitze', ['Nur Wasser', 'Nur Holz', 'Nur Licht'], ''),
    MC('Was macht man, wenn ein Experiment fertig ist?', 'Das Ergebnis aufschreiben und mit der Vermutung vergleichen', ['Alles vergessen', 'Sofort ein neues machen', 'Die Vermutung ändern'], ''),
    MC('Ein Glas wird über eine brennende Kerze gestülpt. Was passiert?', 'Die Flamme geht aus.', ['Sie brennt heller.', 'Nichts.', 'Das Glas schmilzt.'], 'Ohne Luft (Sauerstoff) kein Feuer.'),
    MC('Welches Material leitet Strom?', 'Kupfer', ['Holz', 'Plastik', 'Gummi'], ''),
    MC('Warum hat ein Kabel eine Plastikhülle?', 'Damit man keinen Stromschlag bekommt', ['Damit es schöner aussieht', 'Damit es schwerer ist', 'Damit es Strom macht'], ''),
    MC('Womit misst man die Temperatur?', 'Mit dem Thermometer', ['Mit dem Lineal', 'Mit der Waage', 'Mit der Uhr'], ''),
    MC('Warum schwimmt ein großes Schiff aus Stahl?', 'Weil es innen hohl ist und viel Wasser verdrängt', ['Weil Stahl leichter als Wasser ist', 'Weil es einen Motor hat', 'Weil es angebunden ist'], '')
  ]);
  more('sachunterricht', 'raum', [
    MC('In welcher Himmelsrichtung geht die Sonne unter?', 'Westen', ['Osten', 'Norden', 'Süden'], ''),
    MC('Wo steht die Sonne zu Mittag bei uns?', 'Im Süden', ['Im Norden', 'Im Osten', 'Im Westen'], ''),
    MC('Welches Gerät zeigt immer nach Norden?', 'Der Kompass', ['Die Uhr', 'Das Thermometer', 'Die Waage'], ''),
    MC('Wie heißt die Hauptstadt von Salzburg?', 'Salzburg', ['Linz', 'Graz', 'Bregenz'], ''),
    MC('Wie heißt die Hauptstadt der Steiermark?', 'Graz', ['Klagenfurt', 'Linz', 'Eisenstadt'], ''),
    MC('Wie heißt die Hauptstadt von Niederösterreich?', 'St. Pölten', ['Wien', 'Krems', 'Wiener Neustadt'], ''),
    MC('Das große Riesenrad in Wien steht im …', 'Prater', ['Schönbrunn', 'Stephansdom', 'Rathaus'], ''),
    MC('In welchem Schloss in Wien gibt es einen Tiergarten?', 'Schönbrunn', ['Belvedere', 'Hofburg', 'Rathaus'], ''),
    MC('Welche Farbe hat die Ampel, wenn du gehen darfst?', 'Grün', ['Rot', 'Gelb', 'Blau'], ''),
    MC('Was bedeutet ein rundes Verkehrsschild mit rotem Rand?', 'Ein Verbot', ['Eine Gefahr', 'Einen Hinweis', 'Eine Einladung'], ''),
    MC('Was bedeutet ein dreieckiges Verkehrsschild mit rotem Rand?', 'Achtung, Gefahr', ['Ein Verbot', 'Parkplatz', 'Spielplatz'], ''),
    MC('Wie viele Bezirke hat Wien?', '23', ['9', '12', '30'], ''),
    MC('Was zeigt ein Plan oder eine Karte?', 'Eine Gegend von oben verkleinert', ['Ein Foto von der Seite', 'Nur Straßennamen', 'Das Wetter'], ''),
    MC('An welches Land grenzt Österreich im Norden?', 'Deutschland und Tschechien', ['Italien', 'Slowenien', 'Spanien'], '')
  ]);
  more('sachunterricht', 'zeit', [
    MC('Wie viele Monate hat ein Jahr?', '12', ['10', '11', '13'], ''),
    MC('Wie viele Tage hat eine Woche?', '7', ['5', '6', '8'], ''),
    MC('Welcher Monat kommt nach dem Juni?', 'Juli', ['Mai', 'August', 'Jänner'], ''),
    MC('Wie viele Jahre sind ein Jahrhundert?', '100', ['10', '50', '1000'], ''),
    MC('Wie haben Kinder früher ohne Strom am Abend gelesen?', 'Bei Kerzen- oder Petroleumlicht', ['Mit der Taschenlampe vom Handy', 'Beim Fernseher', 'Gar nicht'], ''),
    MC('Wie wusch man früher die Wäsche?', 'Mit der Hand am Waschbrett', ['In der Waschmaschine', 'Im Geschirrspüler', 'Gar nicht'], ''),
    MC('Welches ist ein Kinderrecht?', 'Das Recht auf Bildung', ['Das Recht auf ein eigenes Auto', 'Das Recht, nie Zähne zu putzen', 'Das Recht auf Süßigkeiten'], ''),
    MC('Wohin gehört eine leere Glasflasche?', 'In den Altglascontainer', ['In den Biomüll', 'In den Restmüll', 'Ins Altpapier'], ''),
    MC('Wie kannst du Müll vermeiden?', 'Eine Jausenbox statt Alufolie verwenden', ['Alles in Plastik einpacken', 'Mehr kaufen', 'Müll in den Wald werfen'], ''),
    MC('Wie lange solltest du am Tag höchstens am Bildschirm spielen (Empfehlung für dein Alter)?', 'Etwa eine Stunde', ['Den ganzen Tag', 'Fünf Stunden', 'Die ganze Nacht'], ''),
    MC('Was machst du, wenn dir im Internet jemand Fremdes schreibt?', 'Nicht antworten und einem Erwachsenen Bescheid sagen', ['Sofort meine Adresse schicken', 'Mich treffen', 'Ein Foto schicken'], ''),
    MC('Was zeigt eine Zeitleiste?', 'Ereignisse in der richtigen Reihenfolge', ['Das Wetter', 'Einen Stadtplan', 'Ein Rezept'], ''),
    MC('Wie nennt man die Eltern deiner Eltern?', 'Großeltern', ['Geschwister', 'Cousins', 'Enkel'], ''),
    MC('Wer war zuerst auf der Welt: deine Oma oder deine Mutter?', 'Die Oma', ['Die Mutter', 'Beide gleichzeitig', 'Das weiß man nie'], '')
  ]);

  /* ---------- Englisch ---------- */
  more('englisch', 'hoeren', [
    MC('Was bedeutet „Sit down, please“?', 'Setz dich bitte.', ['Steh bitte auf.', 'Komm bitte her.', 'Sei bitte leise.'], ''),
    MC('Was bedeutet „Stand up“?', 'Steh auf.', ['Setz dich.', 'Lauf weg.', 'Hör zu.'], ''),
    MC('Was bedeutet „Listen“?', 'Hör zu.', ['Lies.', 'Schreib.', 'Sing.'], ''),
    MC('Was bedeutet „Good night“?', 'Gute Nacht', ['Guten Morgen', 'Guten Tag', 'Auf Wiedersehen'], ''),
    MC('Was antwortest du auf „Where are you from?“', "I'm from Austria.", ["I'm nine.", "I'm fine.", 'My name is Tom.'], ''),
    MC('Was bedeutet „What colour is it?“', 'Welche Farbe hat es?', ['Wie alt ist es?', 'Wo ist es?', 'Wie heißt es?'], ''),
    MC('Wie sagst du „Ich mag Äpfel“?', 'I like apples.', ['I have apples.', 'I am apples.', 'I like apple is.'], ''),
    MC('Was bedeutet „Close the door, please“?', 'Mach bitte die Tür zu.', ['Mach bitte das Fenster auf.', 'Geh bitte hinaus.', 'Schließ bitte das Buch.'], ''),
    MC('Was bedeutet „Happy birthday!“?', 'Alles Gute zum Geburtstag!', ['Frohe Weihnachten!', 'Gute Besserung!', 'Viel Glück!'], ''),
    MC('Was sagst du, wenn du etwas nicht verstanden hast?', 'Sorry, can you say that again?', ['Goodbye!', 'Thank you!', 'Yes, please.'], ''),
    MC('Was bedeutet „Can I have a pencil, please?“', 'Kann ich bitte einen Bleistift haben?', ['Hast du einen Bleistift?', 'Das ist mein Bleistift.', 'Wo ist der Bleistift?'], ''),
    MC('Was bedeutet „It\'s raining“?', 'Es regnet.', ['Es schneit.', 'Die Sonne scheint.', 'Es ist windig.'], ''),
    MC('Wie fragst du, wie spät es ist?', 'What time is it?', ['How old are you?', 'Where is it?', 'What is it?'], ''),
    MC('Was bedeutet „See you tomorrow!“', 'Bis morgen!', ['Bis gleich!', 'Schau mal!', 'Bis gestern!'], '')
  ]);
  more('englisch', 'wortschatz', [
    MC('Was bedeutet „blue“?', 'blau', ['braun', 'grün', 'gelb'], ''),
    MC('Wie heißt „Katze“ auf Englisch?', 'cat', ['dog', 'cow', 'mouse'], ''),
    MC('Wie heißt „Vater“ auf Englisch?', 'father', ['brother', 'mother', 'sister'], ''),
    MC('Welche Zahl ist „fifteen“?', '15', ['50', '5', '16'], ''),
    MC('Welche Zahl ist „twenty“?', '20', ['12', '2', '22'], ''),
    MC('Was bedeutet „cold“?', 'kalt', ['warm', 'nass', 'windig'], ''),
    MC('Wie heißt „Hand“ auf Englisch?', 'hand', ['foot', 'arm', 'leg'], ''),
    MC('Was ist „a T-shirt“?', 'ein Leiberl (T-Shirt)', ['eine Hose', 'ein Schuh', 'eine Mütze'], ''),
    MC('Wie heißt „Brot“ auf Englisch?', 'bread', ['butter', 'cheese', 'egg'], ''),
    MC('Was ist „a rubber“ im Klassenzimmer?', 'ein Radiergummi', ['ein Lineal', 'ein Bleistift', 'eine Schere'], ''),
    MC('Wie heißt „Schwester“ auf Englisch?', 'sister', ['brother', 'cousin', 'aunt'], ''),
    MC('Welches Wort ist ein Tier?', 'horse', ['house', 'hose', 'hand'], 'horse = Pferd.'),
    MC('Was bedeutet „Monday“?', 'Montag', ['Sonntag', 'Mittwoch', 'Monat'], ''),
    MC('Wie heißt „grün“ auf Englisch?', 'green', ['grey', 'red', 'brown'], '')
  ]);
  more('englisch', 'lesen-schreiben', [
    MC('Wie schreibt man „Schule“ auf Englisch?', 'school', ['scool', 'skool', 'schule'], ''),
    MC('Ergänze: I ___ nine years old.', 'am', ['is', 'are', 'have'], 'I am.'),
    MC('Ergänze: We ___ friends.', 'are', ['am', 'is', 'be'], ''),
    MC('Ergänze: He ___ a dog.', 'has', ['have', 'is', 'am'], ''),
    MC('Was bedeutet „My favourite colour is red.“?', 'Meine Lieblingsfarbe ist Rot.', ['Ich mag Rot nicht.', 'Mein Auto ist rot.', 'Rot ist hässlich.'], ''),
    MC('Welches Wort ist richtig geschrieben?', 'yellow', ['yelow', 'jellow', 'yello'], ''),
    MC('Welches Wort ist richtig geschrieben?', 'house', ['haus', 'hous', 'howse'], ''),
    MC('Wie heißt die Mehrzahl von „dog“?', 'dogs', ['doges', 'dog', 'doggs'], ''),
    MC('Was bedeutet „The cat is under the table.“?', 'Die Katze ist unter dem Tisch.', ['Die Katze ist auf dem Tisch.', 'Die Katze ist neben dem Tisch.', 'Die Katze ist im Tisch.'], ''),
    MC('Welcher Satz ist richtig?', 'I like ice cream.', ['I likes ice cream.', 'Me like ice cream.', 'I like ice cream is.'], ''),
    MC('Welcher Satz ist eine Frage?', 'Do you like cats?', ['I like cats.', 'Cats are nice.', 'You like cats.'], ''),
    MC('Ergänze: This ___ my sister.', 'is', ['are', 'am', 'be'], ''),
    MC('Was bedeutet „I can swim.“?', 'Ich kann schwimmen.', ['Ich will schwimmen.', 'Ich schwimme nicht.', 'Ich muss schwimmen.'], ''),
    MC('Welches Wort schreibt man im Englischen immer groß?', 'I (ich)', ['you', 'my', 'and'], '')
  ]);

  /* ---------- Musik und Kunst ---------- */
  more('musik', 'musik-t', [
    MC('Wie viele Viertelschläge dauert eine Viertelnote?', '1', ['2', '3', '4'], ''),
    MC('Wie viele Achtelnoten dauern so lang wie eine Viertelnote?', '2', ['1', '4', '8'], ''),
    MC('Was bedeutet „forte“?', 'laut', ['leise', 'schnell', 'langsam'], ''),
    MC('Zu welcher Gruppe gehört die Flöte?', 'Blasinstrumente', ['Streichinstrumente', 'Schlaginstrumente', 'Tasteninstrumente'], ''),
    MC('Zu welcher Gruppe gehört das Xylophon?', 'Schlaginstrumente', ['Blasinstrumente', 'Streichinstrumente', 'Zupfinstrumente'], ''),
    MC('Welches Instrument hat sechs Saiten und wird gezupft?', 'Gitarre', ['Geige', 'Trompete', 'Trommel'], ''),
    MC('Welches Instrument ist das größte Streichinstrument?', 'Kontrabass', ['Geige', 'Bratsche', 'Gitarre'], ''),
    MC('Wie heißt das Zeichen am Anfang der Notenlinien?', 'Notenschlüssel (Violinschlüssel)', ['Notenkopf', 'Taktstrich', 'Pausenzeichen'], ''),
    MC('Was trennt in den Noten die Takte voneinander?', 'Der Taktstrich', ['Der Notenschlüssel', 'Die Pause', 'Der Punkt'], ''),
    MC('Wie wirkt schnelle, laute Musik meistens?', 'Lustig und aufregend', ['Traurig und müde', 'Langweilig', 'Schläfrig'], ''),
    MC('Welche Musik hört man oft zum Einschlafen?', 'Ein Wiegenlied', ['Ein Marsch', 'Ein Rocklied', 'Eine Fanfare'], ''),
    MC('Welcher berühmte Komponist wurde in Salzburg geboren?', 'Wolfgang Amadeus Mozart', ['Ludwig van Beethoven', 'Johann Sebastian Bach', 'Antonio Vivaldi'], ''),
    MC('In welchem Takt wird ein Walzer gespielt?', 'Im 3/4-Takt', ['Im 4/4-Takt', 'Im 2/4-Takt', 'Ohne Takt'], ''),
    MC('Was ist eine Pause in der Musik?', 'Eine Stelle, an der man nicht spielt oder singt', ['Ein besonders lauter Ton', 'Ein Instrument', 'Das Ende des Liedes'], '')
  ]);
  more('musik', 'kunst-t', [
    MC('Wie macht man eine Farbe dunkler?', 'Man mischt etwas Schwarz dazu.', ['Man mischt Weiß dazu.', 'Man gibt Wasser dazu.', 'Gar nicht.'], ''),
    MC('Welche Farbe wirkt kalt?', 'Blau', ['Rot', 'Orange', 'Gelb'], ''),
    MC('Wie nennt man ein Bild von einer Landschaft?', 'Landschaftsbild', ['Porträt', 'Stillleben', 'Collage'], ''),
    MC('Wie nennt man ein Bild von Obst, Blumen oder Gegenständen auf einem Tisch?', 'Stillleben', ['Porträt', 'Landschaft', 'Comic'], ''),
    MC('Womit malt man mit Wasserfarben?', 'Mit einem Pinsel', ['Mit einem Lineal', 'Mit einer Schere', 'Mit Kleber'], ''),
    MC('Was ist eine Mischfarbe?', 'Grün', ['Rot', 'Gelb', 'Blau'], 'Grün entsteht aus Blau und Gelb.'),
    MC('Was ergibt Schwarz und Weiß gemischt?', 'Grau', ['Braun', 'Rosa', 'Violett'], ''),
    MC('Was ergibt Rot und Weiß gemischt?', 'Rosa', ['Orange', 'Braun', 'Violett'], ''),
    MC('Was bedeutet „Vordergrund“ in einem Bild?', 'Was ganz vorne und groß zu sehen ist', ['Was ganz hinten ist', 'Der Rahmen', 'Die Unterschrift'], ''),
    MC('Wie zeichnet man Dinge, die weit weg sind?', 'Kleiner', ['Größer', 'Bunter', 'Dicker'], ''),
    MC('Was ist eine Skulptur?', 'Ein Kunstwerk zum Rundherum-Anschauen (z. B. aus Ton oder Stein)', ['Ein Bild an der Wand', 'Ein Lied', 'Ein Gedicht'], ''),
    MC('Welcher berühmte Maler aus Wien malte „Der Kuss“?', 'Gustav Klimt', ['Pablo Picasso', 'Vincent van Gogh', 'Leonardo da Vinci'], ''),
    MC('Was macht man beim Drucken mit einem Kartoffelstempel?', 'Farbe auftragen und aufs Papier drücken', ['Die Kartoffel essen', 'Die Kartoffel bemalen und aufhängen', 'Mit der Kartoffel radieren'], ''),
    MC('Welches Material verwendet man für eine Collage?', 'Papierstücke und Kleber', ['Nur Bleistift', 'Nur Wasserfarben', 'Ton'], '')
  ]);
})();
