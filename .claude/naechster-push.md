# Sammel-Push (Netlify-Credits sparen)

Änderungen an der Website werden gesammelt und erst auf Zuruf gemeinsam
in main gemergt – **ein** Deploy statt vieler.

- Bis dahin nur auf dem Branch `claude/relaxed-pascal-c4j5kv` arbeiten, **keinen PR mergen**.
- Diese Notiz liegt in `.claude/` – Pushes, die nur `.claude/` ändern, lösen laut
  `netlify.toml` keinen Deploy aus.

## Wünsche für diesen Push

1. **Die Übungen sollen schwieriger werden** (Lernlandkarten Marlon und Nathanael,
   Dateien `public/admin/lernen/ueben-*.js`):
   - mehr mehrschrittige Aufgaben und Sachaufgaben statt reiner Abfrage
   - mehr Profi-Aufgaben (`<li class="plus">`), auch Begründen/Fehler finden/Transfer
   - größere Zahlen und schwierigere Brüche, Kombinationen aus mehreren Kapiteln
   - weiterhin altersgerecht: Marlon 3. Schulstufe VS, Nathanael 6. Schulstufe MS (Wien)
   - Kleinigkeit: am Handy bricht „7 cm“ um → geschützte Leerzeichen zwischen Zahl und Einheit

2. **App-Icon für die Lernlandkarten** – bestätigt: nur für die Lernkarten, nicht für den Shop (Shop und Admin haben schon eins unter `public/brand/`,
   die Lernseiten `public/admin/lernen/*.html` noch keins):
   - eigenes Icon im Lernkarten-Design (SVG + PNG 180/192/512, apple-touch-icon, Favicon)
   - Web-App-Manifest, damit „Zum Home-Bildschirm“ wie eine App im Vollbild öffnet
   - Vorschlag: ein gemeinsames Motiv, farblich je Kind unterschieden (Name als Kurzlabel)

3. **Magisches Design mit Animationen** für Fächer und Fortschritt:
   - Zauber-/Fantasy-Stil (Sternenhimmel, leuchtende Inseln, Zauberbuch, Funkeln),
     eigene Gestaltung – keine geschützten Namen, Wappen oder Figuren aus Harry Potter
   - Fortschritt grafisch (z. B. Sterne sammeln, Tränke füllen), Animationen bei Erfolgen,
     `prefers-reduced-motion` beachten

4. **Für weitere Kinder öffnen, nach Schulstufen statt nach Namen:**
   - Inhalte je Schulstufe (jetzt: 3. Schulstufe VS = bisher Marlon, 6. Schulstufe MS = bisher Nathanael),
     weitere Schulstufen folgen
   - Kinder-Profile mit Name, Avatar und Schulstufe, im Admin anlegbar; Freunde kommen dazu
   - bestehender Fortschritt von Marlon und Nathanael wird übernommen
   - **App-Icon (entschieden):** an den neuen magischen Stil anpassen, **ohne Anfangsbuchstaben**;
     ein gemeinsames Icon für alle Kinder (Entwurf in `.claude/icon-entwurf/` ist damit überholt)
   - **Entschieden – Zugang:** geheimer persönlicher Link je Kind (QR-Code), ohne Admin-Passwort;
     Link sieht/speichert nur die eigene Karte, im Admin sperr- und neu erzeugbar.
     Übergangslösung – später eigene Website, daher Inhalte und Profile so bauen, dass sie
     leicht umziehen können (kein festes Verdrahten mit dem Printer-Brothers-Admin).
   - **Entschieden – Avatare:** gezeichnete magische Figuren zum Auswählen (z. B. Eule, Drache,
     Fuchs, Zauberhut), Farben anpassbar, keine Fotos. Auch Marlon und Nathanael bekommen gezeichnete Figuren (Fotos entfallen).

## Stand auf dem Branch (noch nicht deployt)
- [x] 4. Profile nach Schulstufe: `/lernen/` (App), `stufen/3` + `stufen/6`, persönlicher Link + QR-Code,
      Admin-Tab Lernen neu, Fotos entfernt, alte Adressen leiten weiter, Fortschritt bleibt (p/marlon.json, p/nathanael.json)
- [x] Gezeichnete Avatare (8 Figuren × 8 Farben): Eule, Drache, Fuchs, Katze, Einhorn, Hase, Stern, Feuervogel
- [x] 3. Magisches Design: Nachthimmel mit funkelnden Sternen und Sternschnuppe, schwebende leuchtende Inseln,
      goldene Ringe, Krone + Funkeln bei voller Insel, Ränge (Funke → Universum), 0–3 Sterne pro Quiz, Funkenregen
- [x] 2. App-Icon (Stern über schwebender Insel, ohne Buchstaben), Manifest, apple-touch-icon – Vorschau in `.claude/icon-entwurf/vorschau.png`
- [x] 1. Schwierigere Aufgaben: `stufen/<nr>/profi.js` (+159 Profi-Übungen, schwerere Mathe-Quizfragen), geschützte Leerzeichen Zahl–Einheit
- Nach dem Deploy: in Netlify prüfen, dass die Funktion `lernen` mit dem neuen Paket `qrcode` baut;
  Links der Kinder im Admin unter Lernen → „Link & QR-Code“ holen.

- [x] Quizlänge: 10 Fragen in Mathe (Zufallsaufgaben, genug Abwechslung), geschafft ab 8 von 10;
      ✅ Fragenpools in ALLEN Fächern auf mind. 20 je Thema erweitert (stufen/3/fragen-mehr.js,
      stufen/6/fragen-mehr.js + fragen-mehr-2.js, ~650 neue Fragen) → überall 10 Fragen pro Quiz,
      nur Deutsch „Lesen“ (Lesetexte mit je 5 Fragen) bleibt bei 5.

- [x] Freundschaftsquiz: Schulstufe + Fach (+ optional Thema), 10 oder 20 Fragen → Code/Link (#q=CODE) an beliebig
      viele Freunde; alle spielen dieselben Fragen, Bestenliste (richtig, dann Zeit), erster Versuch zählt, 60 Tage offen.
      Dateien: public/lernen/freunde.js, bau.html (Fragen-Werkstatt im iframe), API /api/lernen/me/freunde…, Blobs fq/ und fq-p/
- [x] Hell/Dunkel-Umschalter oben rechts (Tag = Pergament/Gold, Nacht = Sternenhimmel), gespeichert im Gerät;
      zusätzlich Knopf „Freundschaftsquiz“ in der Kopfzeile

- [x] Karte ohne „START“ und ohne Pfad: jedes Fach ist eine eigene Galaxie (Spiralarme drehen sich langsam,
      frei verteilt, keine Reihenfolge); höchster Rang heißt jetzt „Universum“. sync.js robuster bei leerer Antwort.

## Weitere Wünsche

- [x] (live mit PR #20, 16.12.) Chemie 8. Schulstufe „Atombau und Periodensystem“ ausgebaut: neues kit/chemie.js
      (in start.js geladen) mit interaktivem Periodensystem (118 Elemente, Familienfarben, Antippen → Steckbrief mit
      kreisendem Schalenmodell, Protonen/Neutronen/Elektronen, Fakten) und Grafik „atom“ (beschriftet oder mehrere nebeneinander).
      Lernstoff chemie.pse neu (Atombau, Isotope, Schalen, Familien, Ionen) + 3 neue Übungen.

- [x] (live mit PR #20, 16.12.) ~40 neue Lerngrafiken in kit/bilder.js (in start.js geladen), 62× eingebaut im Lernstoff
      der Stufen 5–8: Biologie (Pflanze, Blüte, Fotosynthese, Nahrungskette, Wald, Wirbeltiere, Frosch, Kreislauf, Verdauung,
      Nervenzelle, Bedürfnispyramide, DNA, Mendel, Erdzeitalter, Ökopyramide), Geometrie (Vierecke, Koordinaten,
      Flächenformeln, Winkelsumme, Pythagoras, Kreis), Physik (Hebel, Energiekette, Stromkreis, Halbwertszeit, Diagramme),
      Geografie (Gradnetz, Jahreszeiten, Klimazonen, Maßstab, Wirtschaftssektoren, Klimadiagramm Wien, Treibhaus),
      Chemie (Stofftrennung, Molekülmodelle, Verbrennungsdreieck, pH-Skala, GHS-Zeichen, Luft-Zusammensetzung).
- [x] (live mit PR #20, 16.12.) Screenshots auf /vorstellen/ erneuert (Spiralgalaxien, aktuelle Texte).

- [x] (live mit PR #19, 15.12.) „Gefällt euch die Lernlandkarte?“ sichtbar auf der Startseite der App (nicht mehr unter „Für Eltern“ eingeklappt)
      und unten in „Prüfung & Organisation“; darunter neue Zeile für Ideen/Verbesserungsvorschläge (+ freiwillige E-Mail),
      verschickt über Netlify Forms, Formular „ideen“ (mit Absender Name + Schulstufe). Nach dem Deploy in Netlify prüfen,
      dass die E-Mail-Benachrichtigung auch für „ideen“ gilt (Forms → Form notifications).

- [x] (live mit PR #18, 15.12.) Fortschritt ohne goldenen Ring: Galaxie leuchtet Schritt für Schritt vom Kern nach außen auf
      (Arme und Sterne erhellen sich je geschafftem Quiz), volle Galaxie mit pulsierender Aura in eigener Farbe; Krone entfernt.
      Texte in Startseite, Einführung und Instagram-Vorlage angepasst („Galaxie leuchtet auf“ statt „goldener Ring“).

- [x] (live mit PR #17, 15.12.) Universum: Galaxien sehen jetzt wie Spiralgalaxien aus (heller Kern, drei Sternenarme aus vielen kleinen Sternen),
      volle Galaxien leuchten mit pulsierender goldener Aura; Sternschweif hinter dem Mauszeiger über der Karte
      (Canvas, nur bei Bewegung aktiv, aus bei „weniger Bewegung“). Dateien: lernlandkarte/public/app.js, index.html

## Nächster Sammel-Push (nach PR #7)

- **Neue Schulstufen 1, 2 und 4 (Volksschule)** – je Fächer Deutsch, Mathematik, Sachunterricht,
  Englisch, Musik & Kunst plus Prüfungs-Checkliste; Quizfragen (10 pro Runde, zufällig), Lernstoff und Übungen
  mit Profi-Aufgaben. Gemeinsame Bausteine in `public/lernen/stufen/vs-basis.js`.
  Eingetragen in `stufen/stufen.js` und `STUFEN` in `netlify/functions/lernen.mjs` (jetzt [1, 2, 3, 4, 5, 6]).
- **Neue 5. Schulstufe (1. Klasse AHS / Mittelschule, Lehrplan 2023)**: Mathe, Deutsch, Englisch, Geografie, Biologie, Digitale Grundbildung, Kreativ & Praxis, Prüfung. Dateien `stufen/5/daten.js` und `lernstoff.js`.

## Sammel-Push PR #9 – live seit 13.12.2026

- **Neue 7. und 8. Schulstufe (3./4. Klasse Mittelschule / AHS)**, je mit Lernstoff, Übungen (mit Profi-Aufgaben) und 10 zufälligen Quizfragen pro Thema:
  - 7.: Mathe, Deutsch, Englisch, Geschichte, Geografie, Biologie, Physik, Digitale Grundbildung, Kreativ & Praxis, Prüfung.
  - 8.: dieselben Fächer plus **Chemie** (neue Farbe und neues Symbol).
  - Dateien: `stufen/ms-basis.js`, `stufen/7/` und `stufen/8/` (`daten.js` und `lernstoff.js`).
  - Eingetragen in `stufen.js` und `STUFEN` (jetzt 1–8).
- **Handy-Ansicht der Kopfzeile korrigiert:** Rang, Fortschritt und Suche sind nicht mehr nach rechts versetzt, und der Titel läuft auf schmalen Handys (320 px) nicht mehr über den Rand.
- **Kleine Korrekturen:**
  - Bei Übungen in den Stufen 2, 4, 5 und 7 stimmt die Zahl der Teilaufgaben jetzt mit den Lösungen überein.
  - Bei Dezimal-Antworten werden Leerzeichen als Tausendertrenner akzeptiert (z. B. „1 526,04“).
- **Mein Profil:** Ein Klick auf den Avatar oben links öffnet ein Fenster, in dem das Kind Figur, Farbe und Schulstufe selbst ändert.
  - Der Fortschritt wird je Schulstufe getrennt gespeichert und kommt beim Zurückwechseln wieder.
  - Eine noch offene Seite der alten Stufe kann die neue Stufe nicht überschreiben.
  - Wenn der Admin die Schulstufe ändert, wird der Fortschritt genauso je Stufe getrennt.
- Name bleibt „Lernlandkarte“.

## Sammel-Push PR #10 – live seit 15.12.2026 (lernlandkarte-at.netlify.app, Daten übernommen)
- [x] **Überschriften am Handy:** „Freundschaftsquiz“ ragte über den Rand der Karte. Lange Titel werden jetzt am Handy etwas kleiner und bei Bedarf getrennt („Freund-schaftsquiz“). Gilt für alle Überschriften im Fachbereich. Geprüft auf iPhone 13 und SE, hell und dunkel.
- [x] **Eigene Netlify-Seite** https://lernlandkarte-at.netlify.app (Ordner `lernlandkarte/`, Base directory `lernlandkarte`).
      Printer Brothers leitet `/lernen/…` dorthin weiter und baut bei Änderungen in `lernlandkarte/` nicht mehr neu.
      Eigener Admin unter `/admin/` (Variable `LERN_ADMIN_PASSWORT`), Daten-Umzug per Knopf „Daten von Printer Brothers übernehmen“.
- [x] **Einführung für neue Kinder** (5 Schritte, Knopf „?“ zum erneuten Ansehen), Startseite mit „Als Nächstes“ und „So funktioniert’s“.
- [x] **Freundschaftsquiz farblich abgehoben** (Rosa→Orange, eigener Balken im Quiz).
- [x] **Vorstellen-Seite** `/vorstellen/` (druckbar) und **Instagram-Beitrag** in `lernlandkarte/marketing/instagram/`.
- [x] **„Gefällt euch die Lernlandkarte?“** – freiwilliger Beitrag mit QR-Code und Kontodaten (App unter „Für Eltern“ + /vorstellen/).
      Kontodaten eingetragen (Bank Austria), mit Danke von Nathanael und Marlon.
- **Reihenfolge beim Live-Stellen:** 1. Netlify-Seite `lernlandkarte-at` anlegen + `LERN_ADMIN_PASSWORT` setzen
  → 2. mergen (beide Seiten deployen) → 3. sofort im neuen Admin die Daten übernehmen.

## Sammel-Push PR #11 – live seit 15.12.2026
- [x] `lernlandkarte/netlify.toml`: ersten Build nie überspringen (beim Merge von PR #10 wurde der Build abgebrochen, manuell neu gestartet)
- [x] **Brüche wie Formeln:** `3/4` und `2 1/3` werden in Quizfragen, Antworten, Erklärungen und im Lernstoff automatisch gestapelt dargestellt (alle Stufen geprüft, Ausnahmen: Takt, Jahreszahlen, Einheiten). Neu: Buchstaben-Brüche `{s/t}` im Lernstoff.
- [x] **Admin-Ansicht:** Klick auf den Avatar ändert jetzt auch dort Figur, Farbe und Schulstufe (über die Admin-Schnittstelle, Fortschritt bleibt je Stufe).
- [x] Mehr Platz unten (App, Vorstellen-Seite, Admin), damit Netlifys „Powered by Netlify“-Hinweis (Gratis-Tarif, nicht abschaltbar) nichts verdeckt.
- [x] **Physik-Formeln als Bruch** (7./8. Schulstufe: v = s/t, t = s/v, p = F/A, P = W/t, I = U/R, R = U/I) im Lernstoff, in Quiz-Erklärungen, Antworten und „Das solltest du können“; Formel bricht nicht mehr um. Mathe behält den Doppelpunkt.

## PR #12 (live): Mathe-Brüche, Anfrage-Formular
- Mathe-Formeln als Brüche (Stufe 6–8): Flächen (Dreieck, Trapez, Raute), Prozent/Zinsen, Formeln umformen (Quiz-Antworten), {x/4}-Gleichungen, Körper (Pyramide/Kegel), Steigung k, Wahrscheinlichkeit; Physik I = P/U. Reine Zahlenrechnungen (24 : 8) bleiben mit „:“. Formel-Markup {Z/N} erlaubt jetzt Klammern, +, −, π, Wörter.
- Startbildschirm ohne Link: Formular „Noch keine Lernlandkarte?“ (Vorname, Schulstufe, E-Mail/Telefon, Nachricht, Einverständnis) über Netlify Forms, Formularname „mitmachen“. NACH dem Deploy in Netlify (lernlandkarte-at): Forms → Formularerkennung aktivieren (falls aus, dann neu deployen) → Form notifications → E-Mail an Nathanaels Adresse.

## PR #13 (live): Antwort an die Eltern
- Admin: unter „Link & QR-Code“ → „Antwort an die Eltern schicken“: Kontakt einfügen (wird nicht gespeichert), fertiger Text mit Link, Buttons E-Mail öffnen (mailto), WhatsApp, SMS, Text kopieren.

## PR #14 (live): Startseite mit Anfrage, Einladungen, Schriften
- Startseite ohne Link → /vorstellen/ (Vorschau + Anfrageformular „Lernlandkarte anfragen“, Hinweis „Schon eine Lernlandkarte?“). Formular-Logik in anfrage.js (auch Einladungs-Gate). Vorschaubilder neu.
- Freundschaftsquiz: Kinder direkt auf der Plattform einladen (alle aktiven Kinder sichtbar: Vorname, Avatar, Stufe – so gewünscht). Neue API GET /me/kinder, POST /me/freunde/<code>/einladen. Einladung erscheint oben auf der Startseite + Zahl am Freundschaftsquiz-Knopf.
- Schrift: Fraunces (weich) für Überschriften, Nunito Sans für Text, statt Cinzel/Bricolage/Source Sans (App, Vorstellen, Admin).

## PR #15 (live): Lerntricks-Galaxie, Bewegungspausen, Freundschaftsquiz im Admin
- Vorstellseite: Knopf „Als PDF speichern“ entfernt.
- Spezialgalaxie „Lerntricks“ (stufen/lerntricks.js): Lernmethoden für alle Stufen (Gehirn, Abfragen, Lernkartei, Merktricks, Gedächtnispalast, Vokabeln, Rechentricks, Konzentration, Lesen, Mindmap, Prüfung, Bewegung) – ohne Quiz, mit Lesen + Abhaken
- Bewegungspausen (bewegung.js): nach 15 (VS) / 20 (MS) Min aktiver Lernzeit, nie mitten im Quiz; Countdown mit Avatar, „Andere Übung“, „In 5 Minuten“; Chip auf der Startseite; Einstellung unter „Für Eltern“
- Admin-Ansicht (/?p=<id>): Freundschaftsquiz und Bewegungspausen jetzt auch dort, im Namen des geöffneten Kindes (neue Admin-Routen /profile/<id>/freunde… und /kinder)

## PR #16 (live): Vorstellseite, Einführung und Anleitung – Lerntricks und Bewegungspausen
- Vorstellseite: „Was steckt drin?“ mit Lerntricks und Bewegungspausen (6 Kacheln), neuer Abschnitt „Lernen lernen – und zwischendurch bewegen“ mit 2 Bildern, neue Vorschaubilder (desktop, karte), Eltern-Hinweis
- App: Einführung jetzt 6 Schritte (neu: Lerntricks und Bewegungspausen), „So funktioniert’s“ mit 4. Punkt
- ANLEITUNG.md: Lerntricks, Bewegungspausen, Freundschaftsquiz im Admin

## Nächster Sammel-Push
- [x] (live mit PR #22, 16.12.) **Galaxien:** Fortschritt als leuchtender Kreisbogen um die Galaxie (statt schräger Ellipse, die bei Chemie
      quer heraus wirkte), Satellit mit Leuchten, Fach-Symbole wieder als Linien (Safari zeigte sie schwarz gefüllt), Beschriftung etwas tiefer.
- [x] (live mit PR #22, 16.12.) **Fachfarbe im Fach:** Knöpfe, Rahmen, Links und Markierungen im Fach/Quiz in der Fachfarbe statt Orange.
- [x] (live mit PR #22, 16.12.) **Avatare neu im Orbit-Stil:** flache, kantige Figuren (gleiche 8 Figuren/Farben, Daten bleiben), deutlicher verschieden.
- [x] (live mit PR #22, 16.12.) **Bewegungspausen:** Vorturner-Figur macht jede Übung als Animation vor (bewegung.js, `mensch()`, CSS-Animationen
      je Übung; aus bei „weniger Bewegung“), eigener Avatar klein daneben.
- [x] (live mit PR #22, 16.12.) **Admin-Bereich und Vorstellseite im Orbit-Stil**, alle 8 Vorstell-Screenshots neu (vorstellen/img/*.webp).
- [x] (live mit PR #22, 16.12.) **Echte GHS-Piktogramme** (alle 9, kit/ghs/ghs01–09.svg aus npm @ghs-hazard-pictograms/assets, MIT,
      Vorlagen der UNECE gemeinfrei) statt selbst gezeichneter Symbole; Text Chemie 8. Stufe angepasst.
- [x] **Neues Design „Orbit“ als Standard** (16.12., Wahl von Matthias): `public/look.css` + `public/einstieg.js`, `<html data-look="orbit">`.
  Schriften Space Grotesk / Inter / JetBrains Mono, schwarz-weiß mit Signal-Orange, eckige Knöpfe, ruhigere Etiketten.
  Galaxien neu (app.js `orbitKnoten`): feine Sternenarme, Umlaufbahn als Fortschritt mit Satellit, Beschriftung darunter (Nr. · Name · Stand).
  Einstieg: Ton-Wahl beim ersten Öffnen (Standard aus, Klang per Web Audio, keine Dateien), Ladekreis mit Prozent (1× pro Sitzung),
  Ton-Schalter oben. Vorschau des Einstiegs: `?ein=zeigen`. Entwurf „Nebel“ verworfen. Vorstellseite und Admin noch im alten Stil.

- [x] Abkürzungen im Lernstoff ausgeschrieben (Stufen 4–8), z. B. BIP (Bruttoinlandsprodukt), DNS (Domain Name System),
      DNA (Desoxyribonukleinsäure), HDI, IP, HTTPS, NATO, UNO/UN, SDGs, DSGVO, AMS, AHS/BHS/BMS/HTL/HAK/HLW/BAfEP/ORG, CPU, SSD, USB,
      GPS, KB/MB/GB/TB, CO₂, UV, LED, AED, FI, EDV, CV, PLA, STL, Länderkennzeichen der Nachbarländer, Stellenwert-Kürzel (HT, ZT …).
      Dazu 4 Quizfragen (AMS, BMI, DSGVO, DNS). Nicht bei Fragen, die nach der Bedeutung fragen (z. B. „Wofür steht HTL?“).

- [ ] **Startseite zeigt immer die Vorstellung** (16.12.): `/` leitet ohne persönlichen Link auf `/vorstellen/`, auch wenn ein Schlüssel
      im Browser gespeichert ist. Dort dann Kasten „Auf diesem Gerät angemeldet“ mit Avatar, „Weiter zu <Name>s Karte“ (→ `/?app=1`)
      und „Abmelden“ (löscht `lernkarte-schluessel` + `lernkarte-profil`). Direkt zur Karte: `#t=…`, `#q=…`, `?app=1` oder als
      Home-Bildschirm-App (standalone). Manifest: `start_url: /?app=1`, Farben #07080B.

- [ ] **Zurück zum bunten Zauber-Design** (16.12., Wunsch Matthias): `<html>` ohne `data-look` → alter Stil; Orbit-Regeln in look.css bleiben
      inaktiv. Behalten: Ton-Wahl + Ladekreis (einstieg.js, jetzt immer aktiv, im Zauber-Stil), Startseite mit Weiter/Abmelden,
      echte GHS-Piktogramme, Vorturner-Figur, ausgeschriebene Abkürzungen.
      Neu: leise Hintergrundmusik (Klangteppich + zufällige Glockentöne, Pentatonik) und Signaltöne bei richtig/falsch/Quiz geschafft
      (`LK_TON.signal`), Ton standardmäßig aus. Überschriften Fraunces feiner (Gewicht 500, ohne „SOFT“).
      Avatare: alte Tiere detaillierter (Iris, Glanz, Fell/Federn) + **Löwe** und **Pinguin** (auch in netlify/functions/lernen.mjs FIGUREN).
      Am Handy Ton-Schalter als runder Lautsprecher-Knopf. Admin + Vorstellseite wieder im alten Stil, 8 Screenshots neu.

- [ ] **Fix Home-Bildschirm-App (iPhone)** (16.12.): `start_url` aus dem Manifest entfernt. Mit `start_url: /?app=1` öffnete die
      App am iPhone ohne den persönlichen Link (#t=…), und weil die App einen eigenen Speicher hat, landete man auf der Vorstellseite.
      Jetzt merkt sich die App wieder die Adresse mit dem Link. Schon installierte Apps einmal neu zum Home-Bildschirm hinzufügen.

- [ ] **Fix Bruch-Grafiken** (16.12.): Die automatische Bruch-Darstellung (bruchAuto in kit/lernkit.js) hat auch Text in Grafiken (<svg>)
      umgebaut. Dadurch zerbrachen 3 Grafiken in Mathe 6. Stufe „Brüche“ (Balken fehlten, „1012“ statt Bruch). Jetzt bleiben SVGs unberührt;
      alle Grafiken der Stufen 1–8 geprüft, keine weiteren betroffen.

- [ ] **Fotosynthese-Formel lesbar** (16.12.): Biologie 5. Stufe, statt Code-Kasten „--(Licht, Chlorophyll)-->“ jetzt Wortgleichung mit echtem
      Pfeil und Beschriftung „Licht, Blattgrün (Chlorophyll)“ (neue Klasse `.wgl` in kit/lernkit.js, am Handy untereinander mit Pfeil nach unten).
      Nahrungskette „Pflanze → Raupe → Meise → Habicht“ ebenfalls umbrechend. Sonst keine ASCII-Pfeile im Lernstoff gefunden.

- [ ] **Ton am iPhone trotz Lautlos-Schalter** (16.12.): einstieg.js setzt beim Einschalten `navigator.audioSession.type = 'playback'`
      (Safari 16.4+), sonst bleibt Web Audio bei lautlos gestelltem iPhone stumm.

- [ ] **Keine doppelten Quizfragen** (16.12.): app.js `ziehe()` zieht n Fragen ohne Wiederholung (gleich = gleicher Text + gleiche
      Antworten), Zufallsaufgaben werden neu erzeugt, bis eine neue Frage kommt. `qnFor` gibt nur dann 10 Fragen, wenn es mindestens
      10 verschiedene gibt (sonst 5). Geprüft: 4 320 Probe-Quizze aller Stufen, keine Wiederholung. Viele Sachfach-Themen haben nur
      10–12 Fragen → Quizze ähneln sich; mehr Fragen wären gut (offen).

- [ ] **Themen-Wahl** (17.12., Wunsch Matthias): Knopf mit Farbpalette neben Ton und Hell/Dunkel öffnet „Thema wählen“ mit
      „Bunt“ (Standard) und „Professionell“ (das Orbit-Design von PR #21/#22, war noch komplett in look.css). Neue Datei
      `public/themen.js` (Liste erweiterbar), Wahl in `lernkarte-look`, gilt live ohne Neuladen und auch im Admin.
      Schriften fürs Profi-Thema werden nur geladen, wenn es gewählt ist.
      **Figuren überarbeitet:** jedes Thema eigener Zeichenstil (avatare.js). Bunt: Sticker-Rand, Drache, Einhorn, Löwe und
      Pinguin (mit Mütze) neu gezeichnet. Profi: alle kantig, Katze/Hase/Stern/Feuervogel neu, Löwe und Pinguin neu dazu,
      Umlaufbahn mit Satellit am Rand. Vorschau: /mnt/project-files/vorschau/themen/. Vorstellseite bleibt bunt.
- [ ] **Ergänzungen 17.12.:**
      - Freundschaftsquiz „Kinder einladen“: bei jedem Kind der aktuelle Rang (Funke … Universum). Die App schickt den Rang
        beim Speichern mit (Kopfzeile `x-lern-rang`), der Server merkt ihn in p/<id>.json, `/me/kinder` liefert `rang`.
        Kinder, die die App seit dem Deploy noch nicht geöffnet haben, zeigen erst danach einen Rang (ohne Fortschritt: Funke).
      - Themen-Fenster zeigt Vorschaubilder der Startseite mit Galaxien statt Avatar (`public/themen/<thema>-hell|dunkel.webp`).
      - Farbleiste oben an der Karte (v. a. Freundschaftsquiz) steht an den runden Ecken nicht mehr über.
      - Handy (Bunt): Freundschaftsquiz-Knopf eigene Zeile, damit die 4 runden Knöpfe nicht über den Rand laufen.

## Nächster Sammel-Push (nach PR #29, live 17.12.)
- [ ] **Avatar-Farbe Schwarz** (Wunsch Matthias 17.12.): 9. Farbe „Schwarz“ (dunkles Anthrazit #33313F, damit die Figur
      sich vom Hintergrund abhebt) in avatare.js und FARBEN in netlify/functions/lernen.mjs; im Profi-Thema Ring/Satellit hell.
- [ ] **Profi-Thema: schräge Umlaufbahnen wie im 1. Orbit-Entwurf** (Wahl Matthias 17.12.): Fortschritt wieder als geneigte,
      gestrichelte Ellipse um die Galaxie mit leuchtendem Bogen und Satellit (statt Kreis), app.js orbitKnoten, look.css.
- [ ] **Rang beim Einladen bei allen Kindern** (17.12., Matthias: „Warum steht nicht bei allen der Rang da?“): Kinder, die die App seit
      PR #29 noch nicht geöffnet haben, hatten keinen Rang. Jetzt schätzt der Server ihn aus dem gespeicherten Fortschritt
      (geschaffte Quizze / QUIZ_ANZAHL je Stufe in lernen.mjs). „Funke“ bei den anderen war richtig (noch kein Fortschritt gespeichert).
      Bei neuen Quizzen QUIZ_ANZAHL nachziehen (Zahlen = quizTotals() der App je Stufe).
- [ ] **Bestenliste Freundschaftsquiz: Zeit auch am Handy** (17.12., Matthias): Bei Gleichstand entscheidet die Zeit; die Zeit war am Handy
      (unter 420 px) ausgeblendet. Jetzt unter dem Namen, dazu Hinweis „Gleich viele richtig? Dann ist vorne, wer schneller war.“
- [ ] **Gleicher Platz bei Gleichstand** (17.12., Matthias): gleich viele richtig UND gleiche Zeit (ganze Sekunden, wie angezeigt) = gleicher Platz
      (z. B. zweimal 1., danach 3.). Server fqPlatz() für „Du bist auf Platz …“, App rangHtml() für die Bestenliste.
- [ ] **Anleitung: Thema wechseln** (17.12., Matthias): Einführung (intro.js) mit neuem Schritt 6 „Dein Thema, Ton und Licht“
      (Lautsprecher, Farbpalette = Thema, Sonne/Mond), „So funktioniert’s“ mit Punkt „Thema wählen“, ANLEITUNG.md angepasst.
      Neue Icons palette/lautsprecher/helldunkel in kit/lernkit.js. Am kleinen Handy Punkte der Einführung in eigener Zeile.
- [ ] **Antwort erst bestätigen** (17.12., Matthias): In allen Quizzen (Lern- und Freundschaftsquiz) wählt ein Tipp auf eine Antwort
      sie nur aus (umrandet, wechselbar), erst „Antwort prüfen“ wertet. app.js waehle(), qz.sel, data-pruef; Stil .opt.sel in index.html.
      Zahl-Fragen hatten schon den Knopf „Prüfen“.

## Nächster Sammel-Push (nach PR #30, live 17.12.)
- [x] **Vorstellseite: Bild vom Thema „Professionell“** (17.12., Matthias): Eltern sollen sehen, dass es beide Themen gibt
      (Bunt und Professionell). Screenshot(s) in /vorstellen/ ergänzen, hell und dunkel prüfen.
- [x] **Admin: Knöpfe für Thema und Hell/Dunkel** (17.12., Matthias): Im Admin-Bereich einen Wechselknopf für das Thema (Bunt/Professionell)
      und für Hell/Dunkel, gleich wie in der App (localStorage lernkarte-look / lernkarte-thema). Admin folgt bisher nur dem Thema der App.
      Erledigt: Admin oben rechts „Thema: Bunt/Professionell“ + Hell/Dunkel (Admin jetzt auch hell); Vorstellseite Abschnitt „Bunt oder professionell“ mit img/profi.webp.

## Nächster Sammel-Push (Branch claude/project-thread-9oa3de)
- [x] **Kunst und Gestaltung: schönere Bilder in allen Stufen** (18.12., Matthias): neue Datei `kit/kunst.js` mit 17 eigenen
      Grafiken (Farbmischen, Hell/Dunkel, Warm/Kalt, Farbkreis, Kontraste, Bildgattungen, Raumtiefe, Fluchtpunkt,
      Licht und Schatten, Maltechniken, Hochdruck, Kunstrichtungen, Hundertwasser-Haus, Architektur, Typografie,
      Drittel-Regel, Storyboard), geladen in start.js, eingebaut in den Kunst-Lernstoff der Stufen 1–8.
      Mehrteilige Bilder rutschen am Handy untereinander (Schrift bleibt lesbar). Beispiele „im Stil von“ sind eigene
      Zeichnungen, keine echten Kunstwerke. Stufe 7/8: kurze Texte zu Zentralperspektive, Typografie, Drittel-Regel, Storyboard ergänzt.

## 18.12.2026 Stufe 1 Eltern-Konten (schon live mit PR #35)
- Freundschaftsquiz: Kinder sehen zum Einladen nur noch Kinder, mit denen sie schon gespielt haben (Admin sieht alle).
- Neue Seite `/datenschutz/` mit Impressum (Matthias Habringer, beimir.at), verlinkt in Vorstellseite, Formularen und „Für Eltern“.
- ANLEITUNG: Einrichtung Mail-Dienst für spätere Eltern-Anmeldung.

## Vorgemerkt 21.12.2026: Stufe 2 Eltern-Konten
- Neue Eltern-Seite `/eltern/`: Anmeldung per Mail-Link (SMTP über lernlandkarte@beimir.at, Netlify-Variablen MAIL_* sind gesetzt), Kinder verwalten, Daten-Download, Konto löschen.
- Admin: Liste der Familien-Konten (sperren, löschen), „Verbindungs-Code“ für bestehende Kinder.
- Vorstellseite und Startseite ohne Link: „Kostenlos anmelden“ statt Anfrage-Formular.
- Nach dem Deploy: einmal echte Anmeldung mit eigener Mail-Adresse testen (SMTP von world4you konnte vorher nicht getestet werden).
## Vorgemerkt 19.12.2026 (Branch `claude/project-thread-761kgr`, enthält auch `claude/project-thread-q05oh9`): Freundesliste
- Freundesanfragen wie bei Stumble Guys: Anfrage schicken, das andere Kind nimmt an, dann stehen beide in „Meine Freunde“
  (im Freundschaftsquiz, auf der Startseite bei neuen Anfragen und unter „Mein Profil“).
- Ins Freundschaftsquiz einladen (auf der Karte) nur noch Freunde. Code und Link bleiben für Kinder, die noch keine Freunde sind.
- Finden (Wahl Matthias „Beides“): Vorschläge = Kinder aus gemeinsamen Freundschaftsquizzen, dazu Namenssuche nur mit ganzem, genauem Namen (20 Suchen/Tag). Kein Freundescode.
- Freunde auch in der Einführung (Schritt 5), in „So funktioniert’s“ und auf der Vorstellseite erklärt.
- Nach dem Deploy: Bestehende Kinder (z. B. Marlon und Nathanael) müssen sich einmal gegenseitig anfragen, sie stehen unter „Freunde finden“.
- Online-Anzeige (Wunsch Matthias 19.12.): grüner Punkt bei Freunden, im Admin „Gerade online“ und „zuletzt aktiv“. Nur letzter Zeitpunkt gespeichert.

## Vorgemerkt 19.12.2026 abends (Branch `claude/project-thread-761kgr`, neu von main nach PR #34)
- Freundschaftsquiz-Liste mit zwei Reitern (Wunsch Matthias 20.12.): „Einladungen“ (neue Einladungen, Code, eigene noch offene Quizze) und „Schon gespielt“.

## Vorgemerkt 22.12.2026 (Branch `claude/project-thread-jprtui`): Ohne Internet nutzbar
- Ganze Karte offline (Service Worker, wird beim Deploy gebaut), neue Versionen automatisch, Fortschritt mehrerer Geräte wird zusammengeführt.
- Schriften liegen jetzt auf der eigenen Seite statt bei Google, Datenschutz-Seite angepasst.
- Nach dem Deploy prüfen: `/sw.js` ist da (Netlify hat gebaut), Karte einmal öffnen, Flugmodus an, neu öffnen. Am echten iPhone testen.

## Vorgemerkt 22.12.2026 (Branch `claude/project-thread-761kgr`, neu von main nach PR #41)
- Namenssuche für Freunde entfernt (App und Server). Neu: Freundes-Link mit QR-Code unter „Meine Freunde“ (/#f=…, eigener Schlüssel,
  nicht der Anmelde-Link). Öffnen → „Freunde werden?“ → Annehmen = sofort befreundet. Vorschläge aus gemeinsamen Quizzen bleiben.
- Texte angepasst: Einführung, So funktioniert's, Vorstellseite, Datenschutz, ANLEITUNG.


## Lernweg und Inhaltscheck (23.12., Branch `claude/project-thread-nvbonu`)

- Neuer Aufbau je Thema: **Verstehen** (kleine Schritte mit etwas zum Ausprobieren), **Ausprobieren** (mit Tipps,
  ohne Punkte), **Zeigen** (das Quiz wie bisher). Entscheidung von Matthias: „Ja, Fach für Fach“.
  Technik: `lernweg.js`, `lernweg-mathe.js`, Inhalte in `stufen/<n>/lernweg*.js`. Themen ohne Lernweg bleiben unverändert.
- Fertig: 3. Schulstufe (21 Themen), 5. Schulstufe (29) und 6. Schulstufe (alle Fächer). Bausteine für Mathe in der Volksschule (Uhr,
  Geld, Zahlenstrahl, schriftlich rechnen, Einmaleins, Teilen mit Rest) in `lernweg-mathe.js`. Danach dran: 7, 8, 1, 2, 4. Bausteine für Text- und Sachfächer in `lernweg-text.js`.
- Ernährungspyramide (Stufen 5 und 7) mit größerer Schrift fürs Handy; Lebensraum Wald mit 16 eigenen Quizfragen.
- Inhalte der Stufen 1–8 gelesen, rund 80 Fehler und Unklarheiten ausgebessert.
- Zum Gegenprüfen: Alter beim Radfahrausweis, Dauer der BMS und der Polizei-Grundausbildung, Englisch bei der Externistenprüfung.

## Vorgemerkt 23.12.2026 (Branch `claude/project-thread-cpysyk`, von main nach PR #42): Latein
- Neues Wahlfach Latein für Stufe 7 (9 Themen) und Stufe 8 (10 Themen) mit Lernstoff, Übungen und Quiz. Einschalten auf der Startseite unter „Wahlfach“.
- Offen: Text des Lehrplans konnte nicht gelesen werden (RIS-Dokument zu lang). Aufbau folgt den üblichen Schulbüchern, bitte gegenprüfen (lassen).


## Vorgemerkt 23.12.2026 (Branch `claude/project-thread-u96b7c`): Wahlfächer
- Sechs neue Wahlfächer für Stufe 7 und 8, gleich im Lernweg-Aufbau: Französisch, Italienisch, Spanisch (je 5 Themen pro Stufe),
  Geometrisches Zeichnen, Ernährung und Haushalt, Informatik und Robotik (je 4 Themen pro Stufe). Zusammen 54 Themen.
- Startseite: Bereich „Wahlfächer“, neue Fächer unter „Wahlfach hinzufügen“. Ausgeschaltete Fächer zählen nirgends.
- Technik: `stufen/wahl-basis.js`, `stufen/zeichnen-basis.js`, `lernweg-wahl.js` (geladen über `bausteine` in `stufen/stufen.js`).
- Zum Gegenprüfen: Sprachinhalte (nicht von Muttersprachlern gelesen), Zahlen zum virtuellen Wasser, Rechtsthemen im Haushalt.
- Anhören: feste Aufnahmen `public/stimme/<fr|it|es>-<7|8>.json`, Werkzeug `sprache/aufnehmen_wahlfach.py`. Einzelne sehr kurze Wörter haben keine
  (dort liest das Gerät, falls es eine passende Stimme hat). Nach dem Deploy am echten iPhone anhören.

## Vorgemerkt 23.12.2026 (Branch `claude/project-thread-cpysyk`, von main nach PR #43)
- Lernstoff-Tabellen (alle Stufen): Der Rahmen ist jetzt so breit wie die Tabelle, rechts bleibt keine leere Fläche mehr (`kit/lernkit.js`).

## Vorgemerkt 23.12.2026 (Branch `claude/project-thread-nvbonu`, nach PR #43): Englisch anhören
- Englische Wörter, Sätze und Uhrzeiten (Stufen 3, 5, 6) kommen jetzt als feste Aufnahmen mit britischer Stimme (`public/stimme/`),
  statt von der Stimme des Geräts, die ohne englische Sprachausgabe mit fremdem Akzent liest. Neue Karteikarten: `sprache/aufnehmen.py`.

## Vorgemerkt 23.12.2026 (Branch `claude/project-thread-761kgr`, von main nach PR #44)
- Fehler behoben: Unter „Freunde finden“ standen Kinder, mit denen man nie gespielt hat (bloße Einladungen zählten, Admin-Ansicht zeigte alle). Jetzt nur echte Mitspieler, auch im Admin.

## Vorgemerkt 23.12.2026 (Branch `claude/project-thread-nvbonu`): Lernweg für alle Schulstufen
- Alle 297 Themen der Stufen 1 bis 8 (samt Latein und Wahlfächern) haben jetzt „Verstehen, Ausprobieren, Zeigen“. Neu: Stufen 1, 2, 4, 7, 8.
- Neue Bausteine: `lernweg-ms.js` (Stufen 7 und 8) und `lernweg-ms8.js` (Stufe 8: Gerade, Binom, Kreis, Zinsen, Ohm, Schaltung, Halbwertszeit, Atomhülle, pH …).
- Feste englische Aufnahmen für alle Stufen. „Speaking and Writing“ in Stufe 7 und 8 hat eigene Quizfragen statt Grammatikfragen.
- Zum Gegenprüfen: Alter beim Radfahrausweis, Dauer der BMS und der Polizei-Grundausbildung, Englisch an der Prüfungsschule, Reihenfolge der Latein-Grammatik.

## Vorgemerkt 23.12.2026 (Branch `claude/project-thread-t0fsif`): Freundschaft einfacher annehmen
- Eltern-Seite: Knopf „Lernlandkarte öffnen“ bei jedem Kind, Hinweis oben, wenn eine Freundschafts-Anfrage oder Quiz-Einladung wartet.
- Seite „Ein Kind möchte mit dir befreundet sein!“ (und Quiz-Einladung) erklärt den Weg in drei Schritten.
- Einführung legt sich beim ersten Öffnen nicht mehr über die Anfrage, sie kommt beim nächsten Öffnen.
- Verbindungs-Code: klarer, dass er nur nötig ist, wenn das Kind nicht in der Liste steht.

## Vorgemerkt 23.12.2026 (Branch `claude/project-thread-j9ammd`, enthält auch `t0fsif`): Rang über alle Schulstufen
- Der Rang bleibt beim Wechsel der Schulstufe und zählt geschaffte Quizze: Flamme 10, Stern 50, Komet 100, Sonne 250, Universum 500.
- Wiederholen zählt mit (jedes Quiz einmal am Tag), jede richtig gelöste Aufgabe des Tages, Freundschaftsquiz ab 80 % beim ersten Versuch (bis zu 5 am Tag).
- Alle Kinder werden nach den neuen Regeln neu eingestuft (Entscheidung Matthias). Ab dann verliert niemand mehr einen Rang (`rg/<id>.json`).

## Vorgemerkt 23.12.2026 (Branch `claude/project-thread-8w8r2g`, enthält j9ammd, t0fsif und voypw6): Englisch sprechen üben
- Neu: „Sprechen üben“ bei den Englisch-Themen und „Nachsprechen“ auf den Karten (`sprechen.js`): hören, aufnehmen, beides vergleichen.
  Die Aufnahme wird nie gespeichert oder verschickt. Datenschutz-Seite ergänzt. Deutsch (Diktat, Einscannen) bewusst weggelassen.
- Nach dem Deploy am echten iPhone prüfen: Mikrofon-Frage, Aufnahme, Lautstärke danach, auch mit „Ton an“ und als Home-Bildschirm-App.

## Vorgemerkt 24.12.2026 (Branch `claude/project-thread-j9ammd`, von main nach PR #48): Rang und Schulstufen-Fortschritt getrennt
- Kopfzeile: Der Rang steht in einem eigenen Kästchen („noch 42 Quizze bis Komet“), darunter mit Abstand „1. Schulstufe: 0 von 18 Themen geschafft“ mit Balken.

## Vorgemerkt 24.12.2026 (Branch `claude/project-thread-awdsi1`, enthält auch `j9ammd`): Online/Offline und Einladungs-Hinweis
- Beim Einladen ins Freundschaftsquiz und unter „Meine Freunde“ steht bei jedem Freund „online“ oder „offline“. Punkt sitzt jetzt an der Figur.
- Wer eingeladen wird, während die Lernlandkarte offen ist, sieht unten „… lädt dich ein!“ mit „Zum Quiz“. Im Quiz und Lernweg wartet der Hinweis.
- Der Hinweis kommt nach höchstens 2 Minuten, mit der Online-Meldung, die es schon gab: keine zusätzlichen Server-Aufrufe (Wunsch Matthias).
- Vorschläge (noch keine Freunde) zeigen keinen Online-Status mehr.
- Nach dem Deploy mit zwei echten Geräten prüfen.

## Vorgemerkt 24.12.2026 (Branch `claude/project-thread-4cn3bb`, von main nach PR #49): Serie bleibt beim Wechsel der Schulstufe
- Die Serie der Aufgabe des Tages sprang beim Stufenwechsel auf 0, weil jede Schulstufe eine eigene hatte. Jetzt zählen alle Stufen zusammen.
- Gespeicherte Daten werden nicht geändert, die alten Einträge werden nur gemeinsam gerechnet.
- Nach dem Deploy: Matthias fragen, ob seine Serie wieder stimmt.

## Vorgemerkt 24.12.2026 (Branch `claude/project-thread-swt4cg`, enthält auch `4cn3bb`): App-Symbol für den Admin-Bereich
- Eigenes Symbol „Lern-Admin“: Galaxie-Pin mit Zahnrad auf goldenem Grund, eigenes Manifest (`public/admin/admin.webmanifest`).
  Die App vom Home-Bildschirm öffnet direkt `/admin/`. `scope` ist absichtlich `/`, damit „Karte öffnen“ in derselben App bleibt.
- Nach dem Deploy am echten iPhone prüfen: Symbol, Name, Anmelden, „Karte öffnen“ und zurück. Schon abgelegte Admin-Symbole neu hinzufügen.

## Vorgemerkt 31.12.2026 (Branch `claude/project-thread-4cn3bb`, von main nach PR #61): Wochenanzeige der Aufgabe des Tages
- Nach einem ausgelassenen Tag waren alle Flammen weg. Jetzt bleiben die erledigten Tage der letzten Woche sichtbar, nur der ausgelassene ist leer.
- Dazu merkt sich der Eintrag `t.tag` die erledigten Tage der letzten 7 Tage (`l`). Die Serie selbst beginnt weiterhin neu.
