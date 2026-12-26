/* 6. Schulstufe – zusätzliche Quizfragen Deutsch und Englisch (mind. 20 je Thema → Quiz mit 10 Fragen).
   Format wie in daten.js: MC(frage, richtig, [falsch, …], erklärung) */
(function () {
  'use strict';
  if (typeof DATA === 'undefined') return;
  function more(rid, tid, list) {
    var r = DATA.find(function (x) { return x.id === rid; }); var b = r && r.tb.find(function (x) { return x.id === tid; });
    if (b && b.pool) list.forEach(function (q) { b.pool.push(q); });
  }

  /* ---------- Deutsch ---------- */
  more('deutsch', 'sprechen', [
    MC('Was sind Stichwortkarten?', 'Karten mit den wichtigsten Wörtern, damit man frei sprechen kann', ['Karten mit dem ganzen Text zum Vorlesen', 'Spielkarten', 'Eintrittskarten'], ''),
    MC('Wie lange sollte ein Referat in der 2. Klasse ungefähr dauern?', 'Etwa 5 bis 10 Minuten', ['Eine ganze Stunde', '30 Sekunden', 'Einen ganzen Vormittag'], ''),
    MC('Was macht ein Referat anschaulich?', 'Bilder, Gegenstände oder ein Plakat', ['Möglichst viele Fremdwörter', 'Sehr schnelles Sprechen', 'Den Text vom Blatt ablesen'], ''),
    MC('Wie endet ein Referat gut?', 'Mit einer kurzen Zusammenfassung und der Frage nach Fragen', ['Mit „Das war’s“ und Weggehen', 'Mitten im Satz', 'Mit einer Entschuldigung'], ''),
    MC('Welcher Satz ist ein Argument mit Begründung?', 'Wir sollten mehr Rad fahren, weil das die Umwelt schont.', ['Radfahren ist halt so.', 'Ich will das so.', 'Weil.'], 'Behauptung + Begründung (+ Beispiel).'),
    MC('Was gehört zu einem vollständigen Argument?', 'Behauptung, Begründung und Beispiel', ['Nur die Behauptung', 'Nur ein Beispiel', 'Eine Beleidigung'], ''),
    MC('Was heißt „zusammenfassen“?', 'Das Wichtigste kurz mit eigenen Worten wiedergeben', ['Alles wörtlich wiederholen', 'Etwas Neues erfinden', 'Nur das Ende erzählen'], ''),
    MC('In einer Diskussion sagt jemand etwas Falsches. Wie reagierst du fair?', 'Ich widerspreche sachlich und begründe.', ['Ich lache ihn aus.', 'Ich unterbreche laut.', 'Ich beleidige ihn.'], ''),
    MC('Was ist beim Telefonieren mit einer Firma höflich?', 'Mich mit Namen melden und mein Anliegen kurz sagen', ['Gleich losreden ohne Gruß', 'Einfach auflegen', 'Schreien'], ''),
    MC('Was bedeutet „aktiv zuhören“?', 'Zuhören, nachfragen und das Gehörte mit eigenen Worten wiederholen', ['Laut Musik hören', 'Nebenbei etwas anderes tun', 'Möglichst viel selbst reden'], ''),
    MC('Welcher Einstieg macht ein Referat über Bienen spannend?', 'Wusstet ihr, dass Bienen für ein Glas Honig zusammen so weit fliegen wie mehrmals um die Erde?', ['Ich rede jetzt über Bienen.', 'Ähm, also …', 'Bienen sind Tiere.'], 'Eine überraschende Frage oder Zahl weckt Interesse.'),
    MC('Was ist ein Gegenargument?', 'Ein Grund, der gegen eine Meinung spricht', ['Ein Argument für dieselbe Meinung', 'Ein Streit', 'Eine Zusammenfassung'], ''),
    MC('Was hilft gegen Lampenfieber beim Vortrag?', 'Gut vorbereiten und vorher laut üben', ['Gar nicht üben', 'Schneller sprechen', 'Auf den Boden schauen'], ''),
    MC('Was ist beim Erzählen eines Erlebnisses wichtig?', 'Die richtige Reihenfolge und anschauliche Einzelheiten', ['Möglichst viele „und dann“', 'Den Schluss zuerst', 'Nur Stichwörter'], '')
  ]);
  more('deutsch', 'schreiben', [
    MC('Welcher Satz passt in einen sachlichen Bericht?', 'Um 15 Uhr stieß ein Radfahrer mit einem Auto zusammen.', ['Boah, das war echt der Wahnsinn!', 'Ich hatte voll Angst!', 'Es krachte furchtbar laut, mein Herz raste!'], 'Berichte sind sachlich, ohne Gefühle.'),
    MC('Welche Zeitform verwendet man in einem Bericht?', 'Präteritum', ['Futur', 'Präsens', 'Plusquamperfekt allein'], ''),
    MC('Wie schreibt man eine Vorgangsbeschreibung (z. B. Rezept)?', 'Schritt für Schritt in der richtigen Reihenfolge, im Präsens', ['Durcheinander, in der Vergangenheit', 'Als spannende Geschichte', 'Nur mit Bildern'], ''),
    MC('Was ist der Höhepunkt einer Erzählung?', 'Die spannendste Stelle im Hauptteil', ['Der erste Satz', 'Die Überschrift', 'Das letzte Wort'], ''),
    MC('Wie machst du eine Erzählung lebendig?', 'Mit wörtlicher Rede, Gefühlen und treffenden Verben', ['Mit lauter „und dann“', 'Mit möglichst kurzen Sätzen ohne Adjektive', 'Ohne Einleitung'], ''),
    MC('Welche Anrede passt in einem Brief an eine fremde Firma?', 'Sehr geehrte Damen und Herren,', ['Hi Leute,', 'Hallo du,', 'Servus!'], ''),
    MC('Welcher Gruß passt zu einem offiziellen Brief?', 'Mit freundlichen Grüßen', ['Bussi', 'Hab dich lieb', 'Bis dann'], ''),
    MC('Was steht im Betreff einer E-Mail?', 'Worum es in der E-Mail kurz geht', ['Der ganze Text', 'Die Adresse', 'Ein Witz'], ''),
    MC('Was ist eine Personenbeschreibung?', 'Eine genaue Beschreibung von Aussehen und Merkmalen einer Person', ['Ein Lebenslauf', 'Eine Geschichte über einen Streit', 'Ein Gedicht'], ''),
    MC('Welches Wort ersetzt „machen“ in „Ich mache ein Bild“ treffender?', 'zeichne', ['tue', 'habe', 'bin'], ''),
    MC('Was ist eine Inhaltsangabe?', 'Eine kurze, sachliche Wiedergabe des Inhalts im Präsens', ['Eine spannende Nacherzählung mit vielen Gefühlen', 'Ein Inhaltsverzeichnis', 'Eine Buchkritik'], ''),
    MC('Was gehört in einen Steckbrief über ein Tier?', 'Aussehen, Lebensraum, Nahrung, Besonderheiten', ['Eine erfundene Geschichte', 'Eine Einladung', 'Ein Rezept'], ''),
    MC('Wie verbindest du zwei Sätze zu einem Grund?', 'Mit „weil“', ['Mit „und und“', 'Mit „trotzdem nicht“', 'Gar nicht'], '')
  ]);
  more('deutsch', 'rechtschreibung', [
    MC('Welcher Satz ist richtig?', 'Ich hoffe, dass das Wetter schön wird.', ['Ich hoffe, das das Wetter schön wird.', 'Ich hoffe, dass dass Wetter schön wird.', 'Ich hoffe das, dass Wetter schön wird.'], '„das“ kann man durch „dieses“ ersetzen.'),
    MC('Welches Wort ist richtig geschrieben?', 'groß', ['gross', 'gros', 'grohs'], 'Nach langem Selbstlaut: ß.'),
    MC('Welches Wort ist richtig geschrieben?', 'Schloss', ['Schloß', 'Schlos', 'Schlohs'], 'Nach kurzem Selbstlaut: ss.'),
    MC('Welches Wort ist richtig geschrieben?', 'Gras', ['Grass', 'Graß', 'Grahs'], 'Verlängern: die Gräser – mit s.'),
    MC('Welcher Satz ist richtig?', 'Beim Lesen vergesse ich die Zeit.', ['Beim lesen vergesse ich die Zeit.', 'beim Lesen vergesse ich die zeit.', 'Beim Lesen Vergesse ich die Zeit.'], '„beim“ macht das Verb zum Nomen.'),
    MC('Welcher Satz ist richtig?', 'Wir treffen uns heute Abend.', ['Wir treffen uns heute abend.', 'Wir treffen uns Heute Abend.', 'Wir treffen uns heute-abend.'], ''),
    MC('Welcher Satz ist richtig?', 'Ich wünsche dir alles Gute.', ['Ich wünsche dir alles gute.', 'Ich wünsche Dir Alles gute.', 'ich wünsche dir alles Gute.'], '„alles“ macht das Adjektiv zum Nomen.'),
    MC('Welches Wort ist richtig geschrieben?', 'Maschine', ['Maschiene', 'Mashine', 'Machine'], 'Fremdwort mit langem i ohne e.'),
    MC('Welches Wort ist richtig geschrieben?', 'wahr (= richtig)', ['war (= richtig)', 'waar (= richtig)', 'wahar'], '„wahr“ = stimmt, „war“ = von sein.'),
    MC('Welches Wort ist richtig geschrieben?', 'endlich', ['entlich', 'endtlich', 'enlich'], 'Von „Ende“.'),
    MC('Wo fehlt ein Beistrich? „Ich glaube dass er recht hat.“', 'Vor „dass“', ['Nach „er“', 'Nach „Ich“', 'Nirgends'], 'Vor „dass“ steht immer ein Beistrich.')
  ]);
  more('deutsch', 'grammatik', [
    MC('Welche Wortart ist „unter“?', 'Präposition', ['Adjektiv', 'Verb', 'Nomen'], ''),
    MC('Welche Wortart ist „sie“ in „Sie spielt“?', 'Pronomen', ['Artikel', 'Nomen', 'Adverb'], ''),
    MC('In welchem Fall steht „dem Kind“ in: Ich helfe dem Kind.?', 'Wem-Fall (Dativ)', ['Wen-Fall (Akkusativ)', 'Wer-Fall (Nominativ)', 'Wessen-Fall (Genitiv)'], ''),
    MC('In welchem Fall steht „des Lehrers“ in: Das Auto des Lehrers ist rot.?', 'Wessen-Fall (Genitiv)', ['Wem-Fall (Dativ)', 'Wen-Fall (Akkusativ)', 'Wer-Fall (Nominativ)'], ''),
    MC('Wie heißt das Partizip II von „schwimmen“?', 'geschwommen', ['geschwimmt', 'schwammen', 'geschwammen'], ''),
    MC('Welcher Satz steht im Plusquamperfekt?', 'Ich hatte gegessen.', ['Ich habe gegessen.', 'Ich aß.', 'Ich werde essen.'], ''),
    MC('Welcher Satz steht im Passiv?', 'Das Haus wird gebaut.', ['Die Arbeiter bauen das Haus.', 'Das Haus ist schön.', 'Wir bauen ein Haus.'], ''),
    MC('Welches Satzglied fragt man mit „Wann?“', 'Zeitangabe (Adverbiale der Zeit)', ['Subjekt', 'Akkusativobjekt', 'Prädikat'], ''),
    MC('Was ist ein Nebensatz?', 'Ein Satz, der nicht allein stehen kann, z. B. „weil es regnet“', ['Jeder kurze Satz', 'Ein Fragesatz', 'Ein Satz ohne Verb'], 'Im Nebensatz steht das Verb meist am Ende.'),
    MC('Wie heißt die 2. Person Mehrzahl von „sein“ im Präsens?', 'ihr seid', ['ihr seit', 'ihr sind', 'ihr seiet'], '„seid“ von sein, „seit“ = Zeitangabe.')
  ]);

  /* ---------- Englisch ---------- */
  more('englisch', 'hoeren', [
    MC('Was bedeutet „Go straight on and turn left.“?', 'Geh geradeaus und dann links.', ['Geh zurück und dann rechts.', 'Bleib stehen.', 'Geh rechts und dann geradeaus.'], ''),
    MC('Was antwortest du auf „How much is the T-shirt?“', "It\'s twelve pounds.", ["It\'s blue.", "It\'s mine.", "It\'s Monday."], ''),
    MC('Was bedeutet „Can you help me, please?“', 'Kannst du mir bitte helfen?', ['Kann ich dir helfen?', 'Hilf mir sofort!', 'Brauchst du Hilfe?'], ''),
    MC('Was antwortest du auf „Thank you very much!“', "You\'re welcome.", ['Yes, please.', 'Goodbye.', 'Me too.'], ''),
    MC('Was bedeutet „What\'s the matter?“', 'Was ist los?', ['Wie spät ist es?', 'Was kostet das?', 'Wo bist du?'], ''),
    MC('Wie bestellst du höflich im Café?', "I\'d like a hot chocolate, please.", ['Give me chocolate!', 'Chocolate now.', 'I want chocolate you.'], ''),
    MC('Was bedeutet „It\'s quarter past seven.“', '7:15', ['6:45', '7:45', '7:30'], ''),
    MC('Was bedeutet „It\'s half past six.“', '6:30', ['5:30', '6:15', '6:45'], 'half past six = halb sieben.'),
    MC('Was bedeutet „Where do you live?“', 'Wo wohnst du?', ['Wo arbeitest du?', 'Wann lebst du?', 'Wie heißt du?'], ''),
    MC('Was antwortest du auf „Have you got any brothers or sisters?“', "Yes, I\'ve got one sister.", ["Yes, I\'m twelve.", 'No, I like pizza.', 'Yes, at school.'], ''),
    MC('Was bedeutet „I\'m looking forward to it.“', 'Ich freue mich darauf.', ['Ich schaue nach vorne.', 'Ich suche es.', 'Ich habe Angst davor.'], ''),
    MC('Was bedeutet „Could you speak more slowly, please?“', 'Könnten Sie bitte langsamer sprechen?', ['Könnten Sie bitte lauter sprechen?', 'Sprechen Sie Deutsch?', 'Könnten Sie aufhören?'], ''),
    MC('Was antwortest du auf „Would you like some cake?“', 'Yes, please.', ['Yes, I would like.', 'Yes, I like.', 'Please yes cake.'], ''),
    MC('Was bedeutet „What\'s your favourite subject?“', 'Was ist dein Lieblingsfach?', ['Was ist dein Lieblingsessen?', 'Welches Thema hast du?', 'Was ist dein Hobby?'], '')
  ]);
  more('englisch', 'lesen-schreiben', [
    MC('Lies: „Ben gets up at seven. He has breakfast and walks to school.“ Wie kommt Ben zur Schule?', 'Zu Fuß', ['Mit dem Bus', 'Mit dem Rad', 'Mit dem Auto'], 'walks = geht zu Fuß.'),
    MC('Lies: „It was cold, so Lisa put on her jacket.“ Warum zog Lisa die Jacke an?', 'Weil es kalt war', ['Weil es regnete', 'Weil sie rausging', 'Weil die Jacke neu war'], ''),
    MC('Lies: „Sam likes football, but he doesn\'t like tennis.“ Was mag Sam nicht?', 'Tennis', ['Fußball', 'Beides', 'Schwimmen'], ''),
    MC('Wie beginnt eine Postkarte aus dem Urlaub?', 'Dear Grandma,', ['Sehr geehrte Oma,', 'To whom it may concern,', 'Yours sincerely,'], ''),
    MC('Was schreibst du auf eine Urlaubspostkarte?', 'Where you are, the weather and what you do', ['Your password', 'A shopping list', 'Your homework'], ''),
    MC('Welches Wort ist richtig geschrieben?', 'Wednesday', ['Wensday', 'Wednsday', 'Wedensday'], ''),
    MC('Welches Wort ist richtig geschrieben?', 'because', ['becos', 'becouse', 'beacause'], ''),
    MC('Welcher Satz beschreibt ein Zimmer?', 'There is a bed next to the window.', ['I went to bed.', 'Bed is good.', 'The bed went home.'], ''),
    MC('Welches Wort verbindet zwei Sätze mit einem Gegensatz?', 'but', ['and', 'so', 'because'], ''),
    MC('Welches Wort leitet einen Grund ein?', 'because', ['but', 'or', 'then'], ''),
    MC('Was bedeutet „Write back soon!“', 'Schreib bald zurück!', ['Schreib nie wieder!', 'Lies das bald!', 'Komm bald zurück!'], ''),
    MC('Welcher Satz ist richtig?', 'My town has got a big park.', ['My town have got a big park.', 'My town is got a big park.', 'My town has get a big park.'], ''),
    MC('Lies: „The museum opens at 10 and closes at 5.“ Wie lange ist es offen?', '7 Stunden', ['5 Stunden', '10 Stunden', '15 Stunden'], ''),
    MC('Was ist „a pen friend“?', 'Brieffreund oder Brieffreundin', ['ein Kugelschreiber', 'ein Schulfreund', 'ein Haustier'], '')
  ]);
  more('englisch', 'grammatik-e', [
    MC('Ergänze: He ___ football every Saturday.', 'plays', ['play', 'is play', 'playing'], 'he/she/it → -s.'),
    MC('Ergänze: I ___ TV at the moment.', 'am watching', ['watch', 'watches', 'watched'], ''),
    MC('Past simple von „see“?', 'saw', ['seed', 'seen', 'sawed'], ''),
    MC('Past simple von „buy“?', 'bought', ['buyed', 'brought', 'buied'], ''),
    MC('Ergänze: ___ you go to the party yesterday?', 'Did', ['Do', 'Does', 'Were'], ''),
    MC('Ergänze: She ___ like spiders.', "doesn\'t", ["don\'t", "isn\'t", "not"], ''),
    MC('Steigerung von „beautiful“?', 'more beautiful', ['beautifuller', 'most beautifuller', 'beautifulest'], 'Lange Adjektive: more / most.'),
    MC('Ergänze: My bag is ___ than yours.', 'heavier', ['heavyer', 'more heavy', 'heaviest'], ''),
    MC('Ergänze: You ___ run in the corridor. It\'s dangerous.', "mustn\'t", ['must', 'can', 'have'], ''),
    MC('Ergänze: There ___ a cat in the garden.', 'is', ['are', 'be', 'am'], '')
  ]);
  more('englisch', 'wortschatz', [
    MC('Was bedeutet „aunt“?', 'Tante', ['Onkel', 'Cousine', 'Oma'], ''),
    MC('Wie heißt „Geschichte“ als Schulfach auf Englisch?', 'history', ['story', 'geography', 'art'], ''),
    MC('Was bedeutet „PE“ im Stundenplan?', 'Turnen (Sport)', ['Physik', 'Englisch', 'Musik'], 'PE = Physical Education.'),
    MC('Wie heißt „Gemüse“ auf Englisch?', 'vegetables', ['fruit', 'meat', 'vegetarian'], ''),
    MC('Was bedeutet „crossroads“?', 'Kreuzung', ['Brücke', 'Ampel', 'Umweg'], ''),
    MC('Was bedeutet „opposite“ bei einer Wegbeschreibung?', 'gegenüber', ['neben', 'hinter', 'unter'], ''),
    MC('Wie heißt „Jacke“ auf Englisch?', 'jacket', ['jumper', 'trousers', 'shirt'], ''),
    MC('Was bedeutet „foggy“?', 'neblig', ['windig', 'stürmisch', 'sonnig'], ''),
    MC('Welche Jahreszeit ist „spring“?', 'Frühling', ['Sommer', 'Herbst', 'Winter'], ''),
    MC('Was bedeutet „to go swimming“?', 'schwimmen gehen', ['Schwimmbad bauen', 'tauchen lernen', 'Boot fahren'], ''),
    MC('Wie heißt „Bäckerei“ auf Englisch?', 'baker\'s', ['butcher\'s', 'chemist\'s', 'library'], ''),
    MC('Was bedeutet „library“?', 'Bücherei', ['Buchhandlung', 'Labor', 'Lieferung'], 'Achtung, falscher Freund: library ist keine Buchhandlung.')
  ]);
})();
