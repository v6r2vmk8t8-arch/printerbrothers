/* Lernwege Digitale Grundbildung, 5. Schulstufe (Aufbau siehe lernweg.js) */
window.LERN_WEG = Object.assign(window.LERN_WEG || {}, {

"digital.geraete": {
  schritte: [
    { t: "Hardware und Software",
      html: `<p>Lass dein Handy (nur in Gedanken!) auf den Fuß fallen. Was wehtut, ist die <b>Hardware</b>. Die Apps darauf spürst du nicht, das ist die <b>Software</b>.</p>
<p>Die wichtigste Software ist das <b>Betriebssystem</b>, zum Beispiel Windows, macOS, Android oder iOS. Ohne es würde sich am Bildschirm nichts tun.</p>`,
      wid: ["sortier", { l: "Hardware oder Software?", k: ["Hardware", "Software"], w: [
        ["Tastatur", 0, "Du kannst sie angreifen."], ["Zeichenprogramm", 1, "Ein Programm kann man nicht angreifen."], ["Kamera", 0, "Sie ist ein Bauteil."], ["Android", 1, "Android ist ein Betriebssystem."], ["Speicherkarte", 0, "Die Karte ist Hardware. Die Bilder darauf sind Daten."] ] }],
      merk: "<b>Hardware</b> kann man angreifen. <b>Software</b> sind Programme und Apps. Das <b>Betriebssystem</b> steuert das Gerät.",
      kurz: "Hardware kann man angreifen (Tastatur, Bildschirm). Software sind Programme. Das Betriebssystem ist die Grundsoftware (Windows, iOS, Android).",
      frage: { q: "Du installierst ein neues Spiel. Was hat sich am Computer geändert?",
        o: ["die Software", "die Hardware", "das Betriebssystem"],
        f: [, "Hast du ein neues Teil eingebaut?", "Windows oder Android bleibt gleich. Das Spiel kommt nur dazu."],
        e: "Ein Spiel ist ein Programm, also Software." } },
    { t: "Hinein und heraus",
      html: `<p>Du sprichst ins Mikrofon, dein Freund hört dich aus dem Lautsprecher. <b>Eingabegeräte</b> bringen etwas in den Computer hinein, <b>Ausgabegeräte</b> bringen etwas heraus.</p>`,
      wid: ["sortier", { l: "Eingabe oder Ausgabe?", k: ["Eingabe", "Ausgabe", "beides"], w: [
        ["Maus", 0, "Deine Bewegungen gehen in den Computer hinein."], ["Drucker", 1, "Das Ergebnis kommt auf Papier heraus."], ["Touchscreen", 2, "Er zeigt etwas an und du kannst ihn antippen."], ["Lautsprecher", 1, "Der Ton kommt heraus."], ["Mikrofon", 0, "Deine Stimme geht hinein."] ] }],
      merk: "<b>Eingabe:</b> Tastatur, Maus, Mikrofon, Kamera. <b>Ausgabe:</b> Bildschirm, Drucker, Lautsprecher. Der <b>Touchscreen</b> kann beides.",
      kurz: "Eingabegeräte bringen Daten hinein (Tastatur, Maus), Ausgabegeräte bringen sie heraus (Bildschirm, Drucker).",
      frage: { q: "Welches Gerät brauchst du, um ein Foto auf Papier zu bekommen?",
        o: ["ein Ausgabegerät", "ein Eingabegerät"],
        f: [, "Das Foto ist schon im Computer. Soll es hinein oder heraus?"],
        e: "Der Drucker gibt das Bild aus." } },
    { t: "Dateien finden statt suchen",
      html: `<p>„Dokument1“, „Dokument1 neu“, „Dokument1 neu wirklich“ … Wer so speichert, findet nichts mehr. Gib jeder Datei einen <b>klaren Namen</b> und leg sie in einen <b>Ordner</b>.</p>
<p>Am Ende des Namens steht die <b>Dateiendung</b>. Sie verrät, was für eine Datei es ist.</p>`,
      wid: ["sortier", { l: "Was ist das für eine Datei?", k: ["Bild", "Text", "Musik"], w: [
        ["hund.jpg", 0, ".jpg ist ein Bild oder Foto."], ["referat.docx", 1, ".docx ist ein Textdokument."], ["lied.mp3", 2, ".mp3 ist Musik oder Ton."], ["logo.png", 0, ".png ist auch ein Bildformat."] ] }],
      merk: "<b>.jpg, .png</b> = Bild. <b>.docx, .pdf</b> = Text. <b>.mp3</b> = Ton. <b>Ordner</b> halten Ordnung.",
      kurz: "Die Endung verrät die Art: .jpg = Foto, .mp3 = Musik, .docx = Text. In Ordnern sortierst du Dateien.",
      frage: { q: "Welcher Dateiname hilft dir in einem Jahr am meisten?",
        o: ["Biologie-Referat-Igel.docx", "neu2.docx", "asdf.docx"],
        f: [, "Weißt du nächstes Jahr noch, was „neu2“ war?", "Schnell getippt, aber was ist drin?"],
        e: "Fach, Thema und Art stehen gleich im Namen." } },
    { t: "Wie groß ist das?",
      html: `<p>„Speicher voll!“ Jedes Foto braucht Platz. Gemessen wird er in <b>Byte</b>. Ungefähr mal 1 000 kommst du zur nächsten Einheit.</p>`,
      wid: ["ordne", { l: "Vom Kleinsten zum Größten", w: ["1 Byte: ein Buchstabe", "1 KB: eine halbe Seite Text", "1 MB: etwa eine Minute Musik", "1 GB: etwa eine Stunde Film", "1 TB: Hunderttausende Fotos"], e: "Byte, Kilobyte, Megabyte, Gigabyte, Terabyte. Die Beispiele sind ungefähre Werte." }],
      merk: "<b>KB &lt; MB &lt; GB &lt; TB.</b> Jeder Schritt ist rund 1 000-mal so groß.",
      kurz: "Von klein nach groß: KB, MB, GB, TB. 1 GB sind rund 1 000 MB.",
      frage: { q: "Auf deinem Handy ist noch 1 GB frei. Ein Video hat 400 MB. Wie viele solche Videos passen noch?",
        o: ["2", "4", "400", "keines"],
        f: [, "4 · 400 MB = 1 600 MB. Das ist mehr als 1 GB.", "400 ist die Größe eines Videos, nicht die Anzahl.", "1 GB sind rund 1 000 MB."],
        e: "1 GB ist rund 1 000 MB. 2 · 400 = 800 passt, 3 · 400 = 1 200 nicht mehr." } },
    { t: "Schneller mit Tastenkürzeln",
      html: `<p>Mit zwei Fingern bist du schneller als mit der Maus. Halte <b>Strg</b> gedrückt und tippe dazu den Buchstaben. Am Mac nimmst du die Taste <b>⌘ (cmd)</b>.</p>`,
      wid: ["karten", { l: "Was macht das Kürzel?", w: [["Strg + C", "kopieren (C wie copy)"], ["Strg + V", "einfügen"], ["Strg + X", "ausschneiden (X wie eine Schere)"], ["Strg + Z", "rückgängig: Der letzte Schritt ist weg"], ["Strg + S", "speichern"]] }],
      merk: "<b>C</b> kopieren, <b>X</b> ausschneiden, <b>V</b> einfügen, <b>Z</b> rückgängig, <b>S</b> speichern.",
      kurz: "Strg + C kopiert, Strg + V fügt ein, Strg + Z macht rückgängig, Strg + S speichert.",
      frage: { q: "Du hast aus Versehen deinen ganzen Text gelöscht. Was drückst du sofort?",
        o: ["Strg + Z", "Strg + S", "Strg + C"],
        f: [, "Halt! Damit speicherst du die leere Seite.", "Kopieren hilft nicht, es ist ja nichts mehr da."],
        e: "Strg + Z macht den letzten Schritt rückgängig." } }
  ],
  ueben: [
    { s:0, q:"Welche Liste enthält nur Hardware?", o:["Maus, Drucker, Bildschirm","Maus, Windows, Kamera","Browser, Tastatur, App"], f:[,"Windows ist ein Betriebssystem.","Browser und Apps sind Programme."], tipp:["Was kannst du angreifen?","Ein einziges Programm macht die Liste falsch."], e:"Maus, Drucker und Bildschirm kann man angreifen." },
    { s:1, q:"Du nimmst mit dem Handy ein Video auf. Welche zwei Eingabegeräte benutzt du dabei?", o:["Kamera und Mikrofon","Bildschirm und Lautsprecher","Kamera und Lautsprecher"], f:[,"Das sind Ausgabegeräte.","Aus dem Lautsprecher kommt der Ton heraus."], tipp:["Bild und Ton müssen hinein.","Womit nimmt das Handy den Ton auf?"], e:"Die Kamera nimmt das Bild auf, das Mikrofon den Ton." },
    { s:2, q:"Du bekommst eine Datei „urlaub.jpg“. Was ist wahrscheinlich drin?", o:["ein Foto","ein Lied","ein Aufsatz"], f:[,"Musik endet oft auf .mp3.","Texte enden oft auf .docx oder .pdf."], tipp:["Schau auf die Endung nach dem Punkt.",".jpg = …"], e:".jpg ist ein Foto." },
    () => { const m=pick([4,5]), g=ri(2,6); return { s:3, q:"Ein Foto braucht "+m+" MB. Wie viele Fotos passen auf "+g+" GB? Rechne mit 1 GB = 1 000 MB.", n:g*1000/m, tipp:["Rechne zuerst die GB in MB um.", fmt(g*1000)+" : "+m], e:fmt(g*1000)+" : "+m+" = "+fmt(g*1000/m)+" Fotos." }; },
    { s:3, q:"Was braucht am meisten Speicherplatz?", o:["ein Film","ein Foto","eine Seite Text"], f:[,"Ein Film besteht aus Tausenden Bildern.","Text ist winzig klein."], tipp:["Text: KB. Foto: MB.","Ein Film besteht aus sehr vielen Bildern."], e:"Text braucht KB, ein Foto MB, ein Film oft mehrere GB." },
    { s:4, q:"Du willst einen Satz an eine andere Stelle verschieben. Welche Kürzel brauchst du?", o:["Strg + X, dann Strg + V","Strg + C, dann Strg + Z","Strg + S, dann Strg + V"], f:[,"Strg + Z macht nur etwas rückgängig.","Strg + S speichert, schneidet aber nichts aus."], tipp:["Zuerst ausschneiden, dann einfügen.","X ist die Schere."], e:"Ausschneiden (X) und an der neuen Stelle einfügen (V)." }
  ],
  zu: [],
  sonst: q => /Software|Hardware|Betriebssystem/.test(q.q) ? 0 : /gerät/.test(q.q) ? 1 : /Datei|Ordner/.test(q.q) ? 2 : /MB/.test(q.q) ? 3 : 4
},

"digital.sicherheit": {
  schritte: [
    { t: "Ein Passwort, das hält",
      html: `<p>Ein Computer probiert Millionen Passwörter in der Sekunde aus. „12345678“ ist da sofort geknackt. Dein Schutz heißt vor allem <b>Länge</b>.</p>
<p>So baust du ein gutes Passwort, das du dir merken kannst: Denk dir einen <b>Satz</b> aus und nimm die Anfangsbuchstaben.</p>`,
      vor: { q: "Aus einem Satz wird ein Passwort",
        z: ["Satz: <b>M</b>eine <b>K</b>atze <b>S</b>issi <b>f</b>ängt <b>j</b>eden <b>T</b>ag <b>3</b> <b>M</b>äuse <b>u</b>nd <b>s</b>chläft <b>d</b>ann<b>!</b>", "Anfangsbuchstaben, Zahl und Zeichen: <b>MKSfjT3Musd!</b>", "Zählen: <b>12 Zeichen</b>, Groß- und Kleinbuchstaben, eine Zahl, ein Sonderzeichen.", "Nimm einen eigenen Satz, den sonst niemand kennt."] },
      merk: "Mindestens <b>12 Zeichen</b>, für jeden Dienst ein <b>eigenes</b> Passwort, <b>niemandem verraten</b>, auch nicht der besten Freundin.",
      kurz: "Ein gutes Passwort ist lang (mindestens 12 Zeichen) und gemischt. Es bleibt geheim und gilt nur für einen Dienst.",
      frage: { q: "Warum soll man nicht überall dasselbe Passwort nehmen?",
        o: ["Wird es einmal gestohlen, sind alle Konten offen.", "Das ist gesetzlich verboten.", "Der Computer wird sonst langsam."],
        f: [, "Verboten ist es nicht, nur gefährlich.", "Mit der Geschwindigkeit hat es nichts zu tun."],
        e: "Betrüger probieren ein gestohlenes Passwort sofort bei vielen anderen Seiten aus." } },
    { t: "Echt oder Falle?",
      html: `<p>„Ihr Paket konnte nicht zugestellt werden, klicken Sie hier!“ Hast du überhaupt etwas bestellt? Solche Nachrichten heißen <b>Phishing</b>. Betrüger angeln damit nach Passwörtern und Daten.</p>`,
      wid: ["sortier", { l: "Vertrauenswürdig oder verdächtig?", k: ["eher okay", "verdächtig"], w: [
        ["„Gratuliere! Du hast ein Handy gewonnen!“", 1, "Du hast bei keinem Gewinnspiel mitgemacht."],
        ["„Antworte in 10 Minuten, sonst wird dein Konto gelöscht!“", 1, "Druck und Drohungen sind ein typisches Zeichen."],
        ["Deine Lehrerin schickt den Turnplan über die Schul-App.", 0, "Absender und Weg sind bekannt."],
        ["„Schick uns dein Passwort zur Überprüfung.“", 1, "Kein echter Anbieter fragt nach deinem Passwort."] ] }],
      merk: "Warnzeichen: <b>Gewinn, Zeitdruck, Drohung, Frage nach dem Passwort</b>. Nicht klicken, nicht antworten, löschen.",
      kurz: "Phishing sind falsche Nachrichten, die deine Daten wollen. Nicht klicken, sondern löschen und einem Erwachsenen zeigen. https und Schloss heißt nur, dass die Verbindung verschlüsselt ist.",
      frage: { q: "Eine Seite hat ein Schloss-Symbol und https. Ist sie deshalb sicher ehrlich?",
        o: ["Nein, das Schloss zeigt nur, dass die Verbindung verschlüsselt ist.", "Ja, immer.", "Ja, aber nur am Handy."],
        f: [, "Auch Betrüger können ihre Seiten verschlüsseln.", "Das ist auf allen Geräten gleich."],
        e: "Verschlüsselt ist gut, aber schau auch auf die genaue Adresse und den Inhalt." } },
    { t: "Was gehört nur mir?",
      html: `<p>Würdest du einem Fremden auf der Straße sagen, wo du wohnst und wann niemand daheim ist? Im Internet passiert das schneller, als man denkt.</p>
<p>Auch <b>Fotos</b> gehören dazu. Bevor du ein Bild von jemandem verschickst oder hochlädst, musst du <b>fragen</b>. Das ist das <b>Recht am eigenen Bild</b>.</p>`,
      wid: ["sortier", { l: "Darf das öffentlich ins Netz?", k: ["ja", "lieber nicht"], w: [
        ["deine Adresse", 1, "Damit kann dich jeder finden."],
        ["ein Foto von deinem selbst gebackenen Kuchen", 0, "Darauf ist niemand zu erkennen."],
        ["„Wir sind zwei Wochen auf Urlaub!“", 1, "Einbrecher freuen sich über solche Nachrichten."],
        ["ein lustiges Foto von Ben, ohne ihn zu fragen", 1, "Ben muss zuerst zustimmen."] ] }],
      merk: "<b>Name, Adresse, Telefonnummer, Geburtstag, Fotos</b> sind persönliche Daten. Fotos von anderen nur mit <b>Erlaubnis</b>.",
      kurz: "Persönliche Daten (Name, Adresse, Geburtstag, Fotos) teilst du sparsam. Fotos von anderen nur mit Erlaubnis. In Österreich darfst du ab 14 selbst in die Datennutzung einwilligen.",
      frage: { q: "Du willst ein Gruppenfoto vom Geburtstag hochladen. Was machst du zuerst?",
        o: ["alle fragen, die darauf zu sehen sind", "nur das Geburtstagskind fragen", "gleich hochladen, es ist ja nett"],
        f: [, "Alle anderen haben auch ein Recht am eigenen Bild.", "Ob es nett ist, entscheiden die Leute auf dem Foto."],
        e: "Jede Person auf dem Bild muss einverstanden sein." } },
    { t: "Stimmt das überhaupt?",
      html: `<p>„Schokolade macht schlau!“ steht in einem Video mit einer Million Klicks. Stimmt es deshalb? <b>Fake News</b> sind falsche Nachrichten, die echt ausschauen. Mach den Drei-Fragen-Check.</p>`,
      wid: ["wahl", { l: "Der Drei-Fragen-Check", w: [
        ["Wer?", "<p><b>Wer</b> hat das geschrieben? Gibt es einen Namen, ein Impressum, eine bekannte Zeitung?</p>"],
        ["Woher?", "<p><b>Woher</b> wissen sie das? Wird eine Quelle genannt? Ist das Bild echt oder alt oder mit KI gemacht?</p>"],
        ["Wo noch?", "<p><b>Wo steht es noch?</b> Berichten andere seriöse Seiten dasselbe?</p>"] ] }],
      merk: "<b>Wer? Woher? Wo noch?</b> Viele Klicks sind kein Beweis. Unsicher? Dann <b>nicht weiterschicken</b>.",
      kurz: "Fake News sind falsche Nachrichten, die echt wirken. Prüfe: Wer schreibt es, woher wissen sie es, wo steht es noch?",
      frage: { q: "Ein Freund schickt dir eine schreckliche Nachricht mit „Unbedingt an alle weiterleiten!“. Was machst du?",
        o: ["zuerst prüfen, ob es stimmt", "sofort an alle schicken", "nur an die Familie schicken"],
        f: [, "Genau so verbreiten sich Falschmeldungen.", "Auch deine Familie soll keine Falschmeldungen bekommen."],
        e: "Kettenbriefe wollen dich zum schnellen Weiterschicken drängen. Zuerst prüfen!" } },
    { t: "Wenn jemand gemein ist oder dir Angst macht",
      html: `<p><b>Cybermobbing</b> heißt: Jemand wird im Netz immer wieder beleidigt, ausgelacht oder bloßgestellt. Das ist nicht lustig, und es ist in Österreich sogar <b>strafbar</b>.</p>`,
      wid: ["ordne", { l: "Was tun? Bring die Schritte in Ordnung", w: ["Nicht zurückschimpfen", "Screenshot als Beweis machen", "Person blockieren und melden", "Einem Erwachsenen davon erzählen"], e: "Den letzten Schritt darfst du auch als Erstes machen. Du bist nie schuld, wenn andere dich mobben." }],
      merk: "<b>Nicht antworten – Beweise sichern – blockieren und melden – Hilfe holen.</b> Rat auf Draht: <b>147</b>, kostenlos, Tag und Nacht.",
      kurz: "Bei Mobbing oder seltsamen Nachrichten von Fremden: nicht antworten, Screenshot machen, blockieren, einem Erwachsenen sagen. Triff nie allein jemanden aus dem Netz.",
      frage: { q: "„Lena, 12“ aus einem Spiel will dich heimlich treffen. Was machst du?",
        o: ["sofort einem Erwachsenen erzählen", "allein hingehen, sie ist ja auch erst 12", "ihr deine Adresse schicken"],
        f: [, "Du weißt nicht, wer wirklich hinter dem Namen steckt.", "Deine Adresse geht niemanden im Netz etwas an."],
        e: "Im Netz kann sich jeder als 12-Jährige ausgeben. „Heimlich“ ist ein Warnzeichen." } }
  ],
  ueben: [
    { s:0, q:"Welches Passwort ist am schwersten zu knacken?", o:["7Wale!tanzen_im_Regen","Bello2014","Passwort123"], f:[,"Name des Hundes und Jahreszahl kann man leicht erraten.","Das steht auf jeder Liste der schlechtesten Passwörter."], tipp:["Länge zählt am meisten.","Vermeide Namen, Geburtstage und bekannte Wörter allein."], e:"Es ist lang, gemischt und hat nichts mit dir zu tun." },
    { s:1, q:"„Ihre Bank: Geben Sie sofort Ihren PIN ein!“ Woran merkst du, dass das eine Falle ist?", o:["Eine Bank fragt nie nach dem PIN.","Die Nachricht ist zu kurz.","Banken schreiben nur am Montag."], f:[,"Die Länge sagt nichts aus.","Das stimmt nicht und hilft dir nicht weiter."], tipp:["Was will der Absender haben?","Geheimes bleibt geheim, auch gegenüber der Bank."], e:"Kein echter Anbieter fragt nach PIN oder Passwort." },
    { s:2, q:"Welche Angabe brauchst du in einem Spiel wirklich nicht?", o:["deine Schule","einen Spitznamen","eine Spielfigur"], f:[,"Einen Spitznamen statt des echten Namens zu nehmen ist klug.","Die Figur verrät nichts über dich."], tipp:["Womit könnte dich jemand finden?","Wo bist du jeden Vormittag?"], e:"Mit dem Namen deiner Schule kann dich jemand finden." },
    { s:2, q:"Ab welchem Alter darfst du in Österreich selbst zustimmen, dass ein soziales Netzwerk deine Daten nutzt?", n:14, u:"Jahre", tipp:["Davor müssen deine Eltern zustimmen.","Es ist mehr als 12 und weniger als 16."], e:"In Österreich ab 14 Jahren. Einzelne Dienste können ein höheres Alter verlangen." },
    { s:3, q:"Eine Nachricht steht nur auf einer einzigen, unbekannten Seite. Was heißt das?", o:["Vorsicht, sie könnte falsch sein.","Sie ist besonders geheim und wahr.","Sie ist sicher neu."], f:[,"„Das verschweigen alle!“ ist ein beliebter Trick.","Wichtige Neuigkeiten stehen schnell auf vielen Seiten."], tipp:["Stell die Frage: Wo noch?","Seriöse Medien berichten über wichtige Dinge."], e:"Wenn niemand sonst darüber berichtet, stimmt oft etwas nicht." },
    { s:4, q:"In der Klassengruppe wird ein Bub ausgelacht. Was hilft ihm am meisten?", o:["zu ihm halten und einem Erwachsenen Bescheid sagen","mitlachen","die Gruppe einfach stumm schalten"], f:[,"Dann wird es für ihn noch schlimmer.","Dann siehst du es nicht mehr, aber es geht weiter."], tipp:["Wie würdest du dich an seiner Stelle fühlen?","Allein ist es schwer, sich zu wehren."], e:"Wer hilft, macht das Mobbing schwächer. Hilfe holen ist kein Petzen." }
  ],
  zu: [],
  sonst: q => /[Pp]asswort/.test(q.q) ? 0 : /Phishing|gewonnen|Webseite/.test(q.q) ? 1 : /Foto von|persönliche|Jahren/.test(q.q) ? 2 : /Falschmeldung/.test(q.q) ? 3 : /mobbing|Fremder/.test(q.q) ? 4 : undefined
},

"digital.algorithmen": {
  schritte: [
    { t: "Ein Rezept für den Computer",
      html: `<p>Sag einem Roboter: „Mach mir ein Butterbrot!“ Er versteht gar nichts. Du musst ihm <b>jeden Schritt</b> einzeln und in der <b>richtigen Reihenfolge</b> sagen. So eine genaue Anleitung heißt <b>Algorithmus</b>.</p>`,
      wid: ["ordne", { l: "Schreib den Algorithmus „Zähne putzen“", w: ["Zahnbürste nehmen", "Zahnpasta daraufgeben", "2 Minuten lang putzen", "Mund ausspülen", "Zahnbürste auswaschen"], e: "Vertauschst du zwei Schritte, geht es schief. Genau das passiert auch im Programm." }],
      merk: "Ein <b>Algorithmus</b> ist eine genaue Anleitung: <b>eindeutig, Schritt für Schritt, mit einem Ende</b>.",
      kurz: "Ein Algorithmus ist eine eindeutige Schritt-für-Schritt-Anleitung, wie ein Kochrezept.",
      frage: { q: "Welcher Befehl ist für einen Roboter genau genug?",
        o: ["Geh 3 Schritte nach vorne.", "Geh ein Stück weiter.", "Geh ungefähr zur Tür."],
        f: [, "Wie lang ist „ein Stück“? Das weiß der Roboter nicht.", "„Ungefähr“ versteht ein Roboter nicht."],
        e: "Nur bei „3 Schritte nach vorne“ gibt es keinen Zweifel." } },
    { t: "Befehle hintereinander",
      html: `<p>Jetzt programmierst du selbst. Der Roboter kennt nur drei Befehle: <b>vor</b> (ein Feld), <b>links</b> und <b>rechts</b> (er dreht sich am Platz).</p>`,
      wid: "roboter",
      merk: "Befehle, die der Reihe nach ausgeführt werden, heißen <b>Sequenz</b>. „Links“ und „rechts“ gelten immer aus der <b>Sicht des Roboters</b>.",
      kurz: "Der Computer führt Befehle der Reihe nach aus. Versetz dich in den Roboter: Seine Blickrichtung zählt.",
      frage: { q: "Der Roboter schaut nach oben. Befehle: rechts, vor, vor. Wo ist er dann?",
        o: ["2 Felder weiter rechts", "2 Felder weiter oben", "3 Felder weiter rechts"],
        f: [, "Zuerst hat er sich gedreht. Wohin schaut er jetzt?", "„rechts“ dreht ihn nur, er bewegt sich dabei nicht."],
        e: "Er dreht sich nach rechts und geht dann zwei Felder." } },
    { t: "Schleifen: Der Computer langweilt sich nie",
      html: `<p>Du sollst 100-mal „Ich schwätze nicht“ schreiben. Schrecklich! Ein Computer macht das gern, und du brauchst nur zwei Zeilen: eine <b>Schleife</b>.</p>
<pre class="calc">wiederhole 4-mal:
  gehe 10 Schritte
  drehe 90° rechts</pre>
<p>Was zeichnet dieses Programm? Geh es im Zimmer nach: ein <b>Quadrat</b>.</p>`,
      vor: { q: "Wie viele Schritte geht der Roboter in diesem Programm?",
        z: ["In der Schleife steht: 10 Schritte.", "Sie wird 4-mal ausgeführt.", "4 · 10 = <b>40 Schritte</b>"] },
      merk: "Eine <b>Schleife</b> wiederholt Befehle. Alles, was eingerückt ist, gehört dazu.",
      kurz: "Eine Schleife wiederholt Anweisungen. Rechne: Schritte in der Schleife mal Anzahl der Wiederholungen.",
      frage: { q: "wiederhole 3-mal: klatsche, stampfe, stampfe. Wie oft stampfst du?",
        o: ["6-mal", "3-mal", "2-mal", "9-mal"],
        f: [, "So oft klatschst du. Wie oft steht „stampfe“ in der Schleife?", "2-mal nur in einer Runde. Es gibt 3 Runden.", "9 sind alle Bewegungen zusammen."],
        e: "2-mal pro Runde, 3 Runden: 2 · 3 = 6." } },
    { t: "Wenn … dann … sonst",
      html: `<p>„<b>Wenn</b> es regnet, <b>dann</b> nimm den Schirm, <b>sonst</b> nimm die Sonnenbrille.“ So eine Entscheidung heißt im Programm <b>Bedingung</b>. In Spielen steckt sie überall: Wenn die Figur den Stern berührt, dann bekommst du einen Punkt.</p>`,
      wid: ["sortier", { l: "Programm: wenn Punkte größer als 10, dann „Gewonnen“, sonst „Weiter“. Was erscheint?", k: ["Gewonnen", "Weiter"], w: [
        ["15 Punkte", 0, "15 ist größer als 10."], ["7 Punkte", 1, "7 ist nicht größer als 10."], ["10 Punkte", 1, "10 ist nicht größer als 10, sondern gleich groß. Computer sind da sehr genau!"], ["11 Punkte", 0, "11 ist größer als 10."] ] }],
      merk: "<b>Bedingung:</b> wenn … dann … sonst. Der Computer prüft ganz genau, ob etwas <b>wahr oder falsch</b> ist.",
      kurz: "Eine Bedingung (wenn – dann – sonst) führt einen Schritt nur aus, wenn etwas zutrifft.",
      frage: { q: "„Wenn die Ampel rot ist, bleib stehen, sonst geh.“ Die Ampel ist grün. Was passiert?",
        o: ["Du gehst.", "Du bleibst stehen.", "Gar nichts."],
        f: [, "Das gilt nur bei Rot.", "Für alle anderen Fälle steht „sonst“ da."],
        e: "Die Bedingung „rot“ stimmt nicht, also gilt „sonst“: gehen." } },
    { t: "Fehler, Bits und KI",
      html: `<p>Kein Programm klappt beim ersten Mal. Ein Fehler heißt <b>Bug</b> (englisch für Käfer), das Suchen und Ausbessern heißt <b>Debuggen</b>.</p>
<p>Ganz innen kennt der Computer nur zwei Zustände: <b>0 und 1</b>, also aus und an. Das ist ein <b>Bit</b>. <b>8 Bit</b> sind 1 Byte.</p>
<p><b>Künstliche Intelligenz (KI)</b> bekommt keine fertigen Regeln, sondern lernt aus sehr vielen Beispielen. Sie klingt oft sehr sicher und liegt trotzdem manchmal falsch.</p>`,
      wid: ["karten", { l: "Was heißt das?", w: [["Bug", "ein Fehler im Programm"], ["Debuggen", "Fehler suchen und beheben"], ["Bit", "0 oder 1, die kleinste Einheit"], ["Byte", "8 Bit"], ["Scratch", "eine Programmiersprache mit bunten Blöcken"], ["KI", "Programme, die aus vielen Daten lernen"]] }],
      merk: "<b>Bug</b> = Fehler. <b>Bit</b> = 0 oder 1. <b>8 Bit = 1 Byte.</b> Antworten einer KI immer <b>nachprüfen</b>.",
      kurz: "Bug = Fehler, Debuggen = Fehler beheben. Ein Bit ist 0 oder 1, 8 Bit sind ein Byte. KI lernt aus Daten und kann sich irren.",
      frage: { q: "Eine KI schreibt dir ein Referat über Igel. Was musst du noch tun?",
        o: ["nachprüfen, ob alles stimmt", "nichts, KI irrt sich nie", "nur die Schrift ändern"],
        f: [, "KI erfindet manchmal Dinge, die sehr echt klingen.", "Eine schöne Schrift macht falsche Sätze nicht richtig."],
        e: "KI macht Fehler. Prüfe mit einem Buch oder einer seriösen Seite, und sag dazu, dass du KI verwendet hast." } }
  ],
  ueben: [
    { s:0, q:"Was ist ein Algorithmus?", o:["ein Kochrezept mit genauen Schritten","ein Foto vom Essen","der Geschmack der Suppe"], f:[,"Ein Bild sagt nicht, was zu tun ist.","Der Geschmack ist das Ergebnis, keine Anleitung."], tipp:["Gesucht ist eine Anleitung.","Schritt für Schritt"], e:"Ein Rezept ist eine Schritt-für-Schritt-Anleitung." },
    { s:1, q:"Der Roboter schaut nach oben und bekommt 4-mal den Befehl „rechts“. Wohin schaut er?", o:["wieder nach oben","nach rechts","nach unten"], f:[,"So wäre es nach einem einzigen Befehl.","So wäre es nach zwei Befehlen."], tipp:["Dreh dich selbst viermal nach rechts.","4 Vierteldrehungen = eine ganze Drehung"], e:"Vier Vierteldrehungen sind eine ganze Drehung." },
    () => { const a=ri(3,8), b=ri(5,12); return { s:2, q:"wiederhole "+a+"-mal: gehe "+b+" Schritte, drehe dich. Wie viele Schritte geht der Roboter insgesamt?", n:a*b, tipp:["Wie viele Schritte sind es in einer Runde?", a+" Runden mal "+b+" Schritte"], e:a+" · "+b+" = "+(a*b)+" Schritte." }; },
    { s:2, q:"Ein Roboter soll ein gleichseitiges Dreieck gehen. Wie oft muss die Schleife „gehe 10 Schritte, drehe dich“ laufen?", n:3, tipp:["Beim Quadrat waren es 4 Runden.","So viele Runden wie Seiten."], e:"Ein Dreieck hat 3 Seiten, also 3 Runden." },
    () => { const p=pick([3,5,8,12,14]); return { s:3, q:"Programm: wenn Zahl kleiner als 8, dann + 10, sonst − 1. Du gibst "+p+" ein. Was kommt heraus?", n:p<8?p+10:p-1, tipp:["Ist "+p+" kleiner als 8?", p<8?"Ja, also + 10.":"Nein, also − 1."], e:p<8?p+" ist kleiner als 8: "+p+" + 10 = "+(p+10)+".":p+" ist nicht kleiner als 8: "+p+" − 1 = "+(p-1)+"." }; },
    { s:4, q:"Wie viele Bit sind 4 Byte?", n:32, tipp:["1 Byte sind 8 Bit.","4 · 8"], e:"4 · 8 = 32 Bit." },
    { s:4, q:"Dein Spiel stürzt immer ab, sobald du springst. Was machst du als Programmierer?", o:["debuggen","kopieren","ausdrucken"], f:[,"Dann hast du den Fehler zweimal.","Auf Papier läuft es auch nicht."], tipp:["Es gibt einen Bug.","Den Bug beheben heißt …"], e:"Fehler suchen und beheben heißt debuggen." }
  ],
  zu: [],
  sonst: q => /Algorithmus/.test(q.q) ? 0 : /Schleife|Quadrat/.test(q.q) ? 2 : /Bedingung/.test(q.q) ? 3 : /Suchmaschine/.test(q.q) ? undefined : 4
}

});
