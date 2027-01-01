# Printer Brothers – Website mit Shop-Verwaltung

## Aufbau
- `public/` – die Website (index.html, Bilder) und die Admin-Seite (`public/admin/`)
- `netlify/functions/` – kleine Server-Programme für Produkte, Fotos und Admin
- `netlify.toml` – Einstellungen für Netlify

## Produkte verwalten
1. https://printerbrothers.netlify.app/admin öffnen
2. Passwort eingeben
3. „+ Neues Produkt“: Foto aufnehmen/auswählen, Name, Beschreibung, Preis → Speichern
4. Auf ein Produkt tippen zum Bearbeiten, Ausblenden oder Löschen; ▲▼ ändert die Reihenfolge

Änderungen sind sofort im Shop sichtbar – kein neues Hochladen nötig.

## Mehrere Fotos pro Produkt
Im Produkt-Editor können bis zu 4 Fotos hinzugefügt werden (auch mehrere auf einmal).
Das erste Foto ist das Titelbild – mit ★ wird ein anderes Foto zum Titelbild, mit ✕ entfernt.
Im Shop kann man auf der Produktkarte durch die Fotos wischen (am Computer: Pfeile).

## Farben pro Produkt
Im Produkt-Editor bei „Wie viele Farben hat das Teil?“ 1–4 wählen.
Bei mehreren Farben können die Teile benannt werden (z. B. Körper, Augen) –
so steht es dann im Warenkorb.

## Filamente verwalten
1. Im Admin oben auf „Filamente“ tippen
2. „+ Neues Filament“: Name, Farbe (Farbwähler oder Code wie #FF7A2F), ggf. „Transluzent“
3. Ist eine Rolle leer: Filament antippen → „Vorrätig“ ausschalten. Dann ist die Farbe
   im Shop nicht mehr wählbar, bleibt aber gespeichert.
4. ▲▼ ändert die Reihenfolge im Warenkorb

## Passwort ändern
Netlify → Site configuration → Environment variables → `ADMIN_PASSWORD` bearbeiten
→ danach Deploys → „Trigger deploy“.

## Logo zum Drucken (3d-druck/)
Drei Modelle, jeweils als einzelne STL pro Farbe (schwarz = Platte, gruen = PB/BROTHERS,
weiss = Düse/PRINTER) und als `_einfarbig.stl`:
- `pb-icon_60mm` – PB-Plakette 60 × 60 mm
- `pb-anhaenger_45mm` – Schlüsselanhänger 45 × 45 mm mit Loch
- `pb-logo-schild_170mm` – Schild 170 × 46 mm (passt auf den A1 mini)

Mehrfarbig in Bambu Studio: alle drei Farb-STLs eines Modells gleichzeitig hineinziehen →
„Als ein Objekt mit mehreren Teilen laden?“ mit **Ja** bestätigen → jedem Teil ein Filament zuweisen.
In Tinkercad die Farb-STLs nacheinander importieren; sie liegen schon passend übereinander.

## Druckideen mit Fotos (Kontaktformular)
Das Formular „Habt ihr eine Druckidee?“ schickt Name, E-Mail, Text und bis zu 4 Fotos an
**Netlify Forms** (Fotos werden vorher im Browser verkleinert, max. 8 MB pro Anfrage).
Einmalig in Netlify einrichten:
1. Projekt öffnen → **Forms** → „Enable form detection“ einschalten → danach Deploys → „Trigger deploy“
2. **Site configuration → Notifications → Emails and webhooks → Form submission notifications**
   → „Add notification“ → „Email notification“ → Formular `druckidee`, Adresse eintragen
Alle Anfragen samt Fotos stehen dann unter **Forms → druckidee**. Antworten einfach an die
E-Mail-Adresse, die der Kunde angegeben hat.

## Lernlandkarte (eigene Netlify-Seite)
Die Lernlandkarte ist von Printer Brothers getrennt, damit sich Deploys nicht vermischen. Beide Seiten
kommen aus diesem Repo:

| Seite | Netlify-Name | Base directory | baut neu bei Änderungen in |
|---|---|---|---|
| Printer Brothers | printerbrothers | (leer) | `public/`, `netlify/`, `netlify.toml`, `package*.json` |
| Lernlandkarte | lernlandkarte-at | `lernlandkarte` | `lernlandkarte/` |

**Einmalig in Netlify einrichten:**
1. Netlify → *Add new project* → *Import an existing project* → GitHub → dieses Repo.
2. Branch `main`, **Base directory `lernlandkarte`** (Publish `public` und Functions kommen aus `lernlandkarte/netlify.toml`).
3. Projektname `lernlandkarte-at` → Adresse https://lernlandkarte-at.netlify.app.
4. *Environment variables* → `LERN_ADMIN_PASSWORT` = eigenes Admin-Passwort (mind. 8 Zeichen), dann neu deployen.

**Umzug der Daten:** am 15.12.2026 erledigt. Der Übernahme-Knopf im Lernlandkarte-Admin wurde am 21.12. entfernt,
damit niemand versehentlich die aktuellen Daten mit dem alten Stand überschreibt.
Alte Adressen `printerbrothers.netlify.app/lernen/…` leiten weiterhin auf die neue Seite weiter (inklusive Link-Code).

**Für neue Kinder:**
- Beim ersten Öffnen kommt zuerst die Ton-Frage, dann eine **Einführung mit 3 kurzen Seiten** (Datei `lernlandkarte/public/intro.js`).
  Sie wird im Gerät gemerkt; der Knopf **?** oben rechts zeigt sie wieder, dort mit 4 weiteren Seiten (Ränge, Pausen, Freunde, Aussehen).
- Die **Zurück-Geste am Handy** geht in der App einen Schritt zurück (Quiz → Fach → Karte). Ein angefangenes Quiz fragt vorher nach.
- Hinweise zu Lehrplan, Schulbüchern, Beitrag und Ideen stehen eingeklappt unter **„Für Eltern“**.
- Die Startseite zeigt **„Als Nächstes“** (am Handy über der Karte; angefangenes Fach zuerst, sonst das erste offene Thema), den Knopf **„Bewegungspause“** und „So funktioniert’s“.
- Das **Freundschaftsquiz** hat ein eigenes Farbschema (Rosa→Orange, Variablen `--fq`, `--fq-2`, `--fq-ink` in `index.html`),
  damit es sich von den normalen Quizzen abhebt.

**„Gefällt euch die Lernlandkarte?“ (freiwilliger Beitrag):** Kontodaten nur in `lernlandkarte/public/unterstuetzen.js`
eintragen (Empfänger, IBAN, optional BIC). Dann erscheint der Bereich in der App unter „Für Eltern“ und auf `/vorstellen/`,
mit QR-Code für Banking-Apps („Zahlen mit Code“, ohne Betrag) und Knopf „IBAN kopieren“. Ohne gültige IBAN bleibt er versteckt.

**Zum Vorstellen:**
- Seite für Freunde und Eltern: https://lernlandkarte-at.netlify.app/vorstellen/ – gleichzeitig die Startseite
  ohne persönlichen Link, mit Anfrageformular (Datei `lernlandkarte/public/vorstellen/index.html`).
- Instagram-Beitrag (5 Bilder 1080×1350 + Text): `lernlandkarte/marketing/instagram/`. Neu erzeugen:
  `beitrag.html` im Browser öffnen bzw. mit Playwright je `#s1`…`#s5` abfotografieren.

## Lernlandkarten (für alle Kinder, nach Schulstufe)
Die Lernlandkarte ist eine **eigene Netlify-Seite**: https://lernlandkarte-at.netlify.app (Ordner `lernlandkarte/` in diesem Repo). Jedes Kind hat ein **Profil** (Name, Schulstufe, gezeichneter
Avatar) und einen **persönlichen Link** mit QR-Code – ohne Admin-Passwort. Mit dem Link sieht und
speichert das Kind nur die eigene Karte. Fortschritt liegt auf dem Server (Netlify Blobs, Speicher
`lernen`: `profile.json` und `p/<id>.json`), also auf Handy, Tablet und Computer gleich.
- **Admin:** https://lernlandkarte-at.netlify.app/admin/ (eigenes Passwort, siehe unten). Kinder nach Schulstufe gruppiert. „+ Kind hinzufügen“ (Name, Schulstufe,
  Figur und Farbe), „Bearbeiten“ (auch Löschen), „Link & QR-Code“ (kopieren, teilen, sperren, neu
  erzeugen – der alte Link funktioniert dann nicht mehr), „Karte öffnen“ (Admin-Ansicht `/?p=<id>`).
  - **Am Handy als App:** Admin-Seite öffnen, dann „Zum Home-Bildschirm“ – das goldene Symbol „Lern-Admin“ (Zahnrad-Pin)
    erscheint. Das Passwort wird dabei nicht gespeichert, nach jedem Neustart der App einmal eingeben.
- **Am Gerät des Kindes:** QR-Code scannen, dann „Zum Home-Bildschirm“ – das App-Icon „Lernkarte“
  erscheint. Ohne Internet wird im Gerät weitergespeichert und später nachgeschickt.
- **Ohne Internet:** Nach dem ersten Öffnen liegt die ganze Karte im Gerät (alle Schulstufen, Lernstoff, Quizze, Bilder, Schriften,
  rund 2 MB). Lernen, Quiz und Aufgabe des Tages gehen dann offline. Internet brauchen weiterhin Freundschaftsquiz, Freunde,
  Änderungen in „Mein Profil“, Eltern- und Admin-Bereich. **Wichtig am iPhone:** Die App am Home-Bildschirm hat einen eigenen Speicher,
  also dort einmal mit Internet öffnen.
  - Den Speicher baut Netlify bei jedem Deploy selbst (`lernlandkarte/offline/bauen.mjs` → `public/sw.js`, nicht im Repo).
    Neue Dateien in `public/` sind automatisch dabei. Lokal testen: `node lernlandkarte/offline/bauen.mjs`.
  - Neue Versionen lädt das Gerät im Hintergrund und schaltet auf der Startseite der Karte um, nie mitten im Quiz (`offline.js`).
  - Offline-Fortschritt wird später nachgeschickt. Hat inzwischen ein anderes Gerät gespeichert, führt `abgleich.js` beide Stände zusammen.
- **Dateien:** `lernlandkarte/public/index.html` (Aussehen), `start.js` (Anmeldung, lädt die Schulstufe),
  `app.js` (Karte, Quiz, Ränge), `sync.js` (Speichern), `avatare.js` (Figuren), Server:
  `lernlandkarte/netlify/functions/lernen.mjs`.
- **Schulstufen:** Inhalte liegen in `lernlandkarte/public/stufen/<nr>/` (`fragen.js`, `daten.js`,
  `lernstoff*.js`, `ueben*.js`, `profi.js`). Fertig sind die 1. bis 8. Schulstufe (5. = 1. Klasse AHS/Mittelschule, eigene Hilfsfunktionen in `stufen/5/daten.js`; 7. und 8. = 3./4. Klasse teilen sich `stufen/ms-basis.js` mit Hilfsfunktionen, Wissens-Themen `T(…)` und der Prüfungs-Checkliste `MS_ORGA`). Die 8. Schulstufe hat zusätzlich das Fach Chemie (Farbe `--c-chemie` in `index.html`, Symbol in `kit/lernkit.js`). Die Volksschul-Stufen
  1, 2 und 4 teilen sich `stufen/vs-basis.js` (Hilfsfunktionen, Wortlisten, Deutsch-/Englisch-Fragen, Musik/Kunst,
  Prüfungs-Checkliste) und haben je nur `daten.js` (Fächer + Quizfragen) und `lernstoff.js` (Lernstoff + Übungen). Eine neue Stufe:
  Ordner anlegen, in `stufen/stufen.js` eintragen (`bereit: true`) und in `lernlandkarte/netlify/functions/lernen.mjs` bei `STUFEN` ergänzen.
- **Wahlfächer (7. und 8. Schulstufe):** Latein, Französisch, Italienisch, Spanisch, Geometrisches Zeichnen, Ernährung und Haushalt,
  Informatik und Robotik. Auf der Startseite der Karte gibt es unter „Wahlfächer“ den Knopf „Hinzufügen“. Erst dann erscheint die Galaxie,
  „Ausblenden“ nimmt sie wieder weg (Fortschritt bleibt). Ausgeblendet erscheint ein Wahlfach nirgends, Geschafftes zählt aber weiter
  für den Rang. Der Schalter gilt je Schulstufe. Latein: `stufen/latein-basis.js` und `stufen/<nr>/latein.js`. Alle anderen:
  `stufen/wahl-basis.js` (Bauanleitung im Kopf der Datei), `stufen/zeichnen-basis.js` (Zeichnungen), `stufen/<nr>/<fach>.js` und
  `lernweg-wahl.js` (Bausteine zum Ausprobieren; für Mathematik, Physik und Chemie der Stufen 7 und 8: `lernweg-ms.js`, `lernweg-ms8.js`). Neues Wahlfach: Datei anlegen, in `stufen/stufen.js` bei `WAHLFAECHER` eintragen, Farbe
  `--c-<fach>` in `index.html` (hell und dunkel), Symbol in `kit/lernkit.js`.
- **Kurs „Claude verstehen“ (nur Admin):** `/admin/kurs/claude/`, Knopf unten im Admin-Bereich unter „Für Erwachsene“. Dieselbe Seite wie die Karte
  (Weiterleitung in `lernlandkarte/netlify.toml`), `start.js` prüft das Admin-Passwort. Inhalte: `stufen/claude/` (Übersicht, Stand und Quellen in `kurs.js`, Prompt-Vorlagen in `prompten.js`).
  Der Fortschritt bleibt nur im Gerät. Auf den Karten der Kinder und im Offline-Speicher kommt der Kurs nicht vor.
- **Bereich für Erwachsene (eine App, zwei Eingänge):** Startseite `/vorstellen/` mit „Schule“ und „Erwachsene“, Kursübersicht `/erwachsene/`, Kurse unter `/kurs/<id>/`.
  Erwachsene legen im Familien-Konto (`/eltern/`) mit „+ Ich möchte selbst lernen“ ein eigenes Profil an (ab 18, höchstens 4 pro Konto). Der Fortschritt liegt am Server
  (`k/<id>.<kurs>.json`), einen persönlichen Link gibt es nicht. Kinder sehen den Bereich auf ihrer Karte nicht. Das Thema (Standard „Professionell“) ist getrennt von dem der Kinder gemerkt.
  - **Kurs freigeben:** in `lernlandkarte/public/stufen/kurse.js` beim Kurs `offen: true` setzen und deployen. Solange kein Kurs offen ist, ist der ganze Bereich verborgen;
    nur wer im selben Browser-Tab im Admin angemeldet ist, sieht ihn als Vorschau. Die Lerndateien selbst sind nicht geheim, nur nicht verlinkt.
  - **Neuer Kurs:** Ordner `stufen/<id>/` mit `kurs.js`, eintragen in `stufen/kurse.js`, `start.js` (KURSE) und `netlify/functions/lernen.mjs` (KURSE).
    „Zurück“ und der Hinweis zum Speichern kommen aus `LK_KURS` (`start.js`).
  - **Vor der Freigabe von „Claude verstehen“:** Der Bereich „Praxis“ und einzelne Beispiele handeln von unserem eigenen Projekt und müssen vorher allgemein geschrieben werden.
- **Kurs „Englisch B2“ (nur Admin):** `/admin/kurs/englisch-b2/`, Vorbereitung auf den Englisch-Nachweis fürs Physiotherapie-Studium. Inhalte: `stufen/englisch-b2/` (Übersicht, Stand und Quellen in `kurs.js`),
  Aufnahmen: `stimme/englisch-b2.json` (Karteikarten, `sprache/aufnehmen.py`) und `stimme/b2/` (Hörtexte, `sprache/aufnehmen_b2.py`). Fristen und anerkannte Nachweise der FHs jährlich prüfen.
- **Kurs „Physiologie“ (nur Admin):** `/admin/kurs/physiologie/`, Vorbereitung auf die Aufnahmeprüfung Physiotherapie. 34 Themen und 2 Probetests in `stufen/physiologie/`:
  `zelle.js`, `bewegung.js`, `nerven.js` decken die Prüfungskapitel ab (bei jedem Thema steht das Buchkapitel), `kreislauf.js` und `stoffwechsel.js` sind Ergänzung.
  Zeichnungen in `bausteine.js`, Probetests in `fertig.js`, Aufnahmeverfahren mit Stand und Quellen in `kurs.js` (jedes Jahr prüfen).
- **Mein Profil:** Ein Klick auf den Avatar oben links (Stift-Symbol) oder auf „8. Schulstufe · ändern“ daneben öffnet ein Fenster, in dem das Kind selbst
  Figur, Farbe und Schulstufe ändert (Datei `lernlandkarte/public/profil.js`, Schnittstelle `PATCH /api/lernen/me`). Den Namen
  ändert nur der Admin. Der Fortschritt gehört zur Schulstufe: Beim Wechsel (auch im Admin) wird der bisherige als
  `p/<id>.s<alte Stufe>.json` abgelegt und beim Zurückwechseln wiederhergestellt. Im Gerät liegt er je Stufe unter
  `lernkarte:<id>:s<stufe>`. Admin- und Eltern-Bereich zählen die geschafften Quizze aller Schulstufen zusammen
  (jedes Quiz einmal, anders als beim Rang) und zeigen darunter die Zahl je Schulstufe.
- **Ränge:** Der Rang zählt geschaffte Quizze, alle Schulstufen zusammen: Flamme ab 10, Stern ab 50, Komet ab 100, Sonne ab 250,
  Universum ab 500. Wiederholen zählt auch, aber jedes Quiz nur einmal am Tag. Bei „Verstehen“ zählen Erklärung und Aufgaben je wie ein Quiz, sobald 80 % der Fragen selbst gelöst sind
  (mehrere Versuche und Tipps erlaubt, Überspringen und „Lösung zeigen“ zählen nicht; je Teil einmal am Tag, gespeichert als `v.<fach>.<thema>.<s|u>`). Was vor dem 1.1.2027 bei „Verstehen“
  durchgearbeitet war, wurde einmalig angerechnet (`alt` in `rg/<id>.json`). Jede richtig gelöste Aufgabe des Tages zählt als ein Quiz. Freundschaftsquiz zählen ab 80 % beim ersten Versuch,
  höchstens 5 am Tag. Ein erreichter Rang bleibt für immer. Die Zahlen stehen in `public/app.js`
  (`RAENGE`, `FQ_PRO_TAG`) und gleich in `netlify/functions/lernen.mjs` (`RANG_AB`, `FQ_PRO_TAG`).
- **Aufgabe des Tages:** Die Serie gehört dem Kind, nicht der Schulstufe, und läuft beim Stufenwechsel weiter (eine Aufgabe pro Tag, egal in
  welcher Stufe). Gespeichert wird bei der Stufe, in der sie gemacht wurde (`t.tag`), `tagesaufgabe.js` rechnet alle Stufen zusammen.
  Ein ausgelassener Tag beendet die Serie, die erledigten Tage der letzten Woche bleiben in der Anzeige aber sichtbar.
- **Handy-Ansicht:** Die Kopfzeile stapelt sich unter 640 px Breite (Rang, Fortschritt, Knöpfe und Suche linksbündig über die volle Breite, Titel passt sich der Breite an). Die Regeln stehen in `index.html` im Block `@media (max-width:640px)`.
- **Profi-Aufgaben:** `stufen/<nr>/profi.js` hängt schwierigere Übungen an jedes Thema an und mischt
  schwerere Mathe-Quizfragen in die Quizze.
- **Quiz-Antworten:** Antippen wählt eine Antwort nur aus (man kann noch wechseln), erst der Knopf „Antwort prüfen“ wertet sie – gegen versehentliches Tippen.
- **Lernweg:** Jedes Thema hat drei Punkte. **Lernen** (Lernstoff und Übungen in aufklappbaren Abschnitten, jede Überschrift `<h4>` beginnt einen neuen),
  **Verstehen** (Erklärschritte, dann Aufgaben mit Tipps; der Stand wird nach jedem Schritt gespeichert) und **Zeigen** (Quiz). Alles dazu steht in `lernweg.js`.
- **Lernstoff:** Kompakte Erklärung (Merksätze, Schritt-für-Schritt, Beispiele) unter „Lernen“. Die Suche findet auch Wörter im
  Lernstoff (z. B. „kgV“). Texte bearbeiten: `lernlandkarte/public/stufen/<nr>/lernstoff*.js`.
- **Design:** Icons, Schriften und Lernstoff-Layout stecken in `lernlandkarte/public/kit/lernkit.js`.
  Im Lernstoff-Text erzeugt `[[name]]` ein Icon aus dem Set (z. B. `[[sun]]`, `[[eye]]`),
  `[[ok]]` ein grünes Häkchen und `[[no]]` ein rotes Kreuz. Bausteine:
  `<div class="merk">`, `<div class="bsp">`, `<div class="tipp">`, `<pre class="calc">`.
- **Brüche und Grafiken:** `{3/4}` wird als gestapelter Bruch gesetzt, `{2 1/3}` als gemischte Zahl.
  Auch ohne Klammern werden `3/4` und `2 1/3` im Lernstoff und in Quizfragen, Antworten und Erklärungen automatisch gestapelt
  (Funktion `bruchAuto` in `kit/lernkit.js`; ausgenommen Taktangaben wie 4/4-Takt, Jahreszahlen, Einheiten wie km/h und `<pre>`-Rechenblöcke).
  Formeln mit Buchstaben gezielt so schreiben: `v = {s/t}`, `p = {F/A}`, `a = {Δv/Δt}`.
  Grafiken (in `lernlandkarte/public/kit/lerngrafik.js`) bindet man so ein:
  `<div class="fig" data-g="bruch-kreis" data-a='{"f":["3/4"]}'>Bildunterschrift</div>`.
  Vorhanden: bruch-kreis, bruch-balken, zahlenstrahl, sprung, band, hunderterfeld, punktefeld,
  teilerpaare, gruppen, stellenwert, winkel, rechteck, dreieck, symmetrie, uhr, lineal, koerper,
  saeulen, prozent, schatten, reflexion, brechung, teilchen, aggregat, welle, kompass,
  wasserkreislauf, magnet. Die erlaubten Angaben stehen jeweils als Kommentar über der Grafik.
- **Übungen:** Am Ende jedes Lernstoffs gibt es ein Kapitel „Übungen“ mit aufklappbaren Lösungen
  und dem Knopf „Alle Lösungen“. Dateien: `stufen/<nr>/ueben*.js` und `profi.js`. Eine Aufgabe schreibt man so:
  `<li>Aufgabe || Lösung</li>`, eine schwierigere mit `<li class="plus">` (Abzeichen „Profi“).
  Teilaufgaben trennt man mit ` ;; ` – sie werden als a), b), c) angezeigt, in Aufgabe und Lösung gleich.
- **Achtung-Box:** `<div class="achtung">…</div>` zeigt einen typischen Fehler rot umrandet an.

**Freunde (wie bei Stumble Guys):** Auf der Karte kann ein Kind nur seine **Freunde** ins Freundschaftsquiz einladen.
Freund wird man mit einer **Freundesanfrage**, die das andere Kind annimmt („Meine Freunde“ im Freundschaftsquiz,
auf der Startseite und unter „Mein Profil“). **Keine Namenssuche** (seit 22.12. entfernt, Wunsch Matthias). Andere Kinder
findet man auf zwei Wegen: als Vorschlag, wenn man schon in einem Freundschaftsquiz zusammen war (Funktion `bekannteIds` in
`lernen.mjs`: nur Quizze, die das Kind erstellt oder gespielt hat, und daraus nur Ersteller und Mitspieler, nicht bloß
Eingeladene; gilt auch in der Admin-Ansicht; dann Anfrage + Annehmen), oder mit dem **Freundes-Link / QR-Code** (`/#f=<schlüssel>`): Wer ihn öffnet,
sieht Name und Figur und tippt „Annehmen“, dann sind beide sofort Freunde. Der Freundes-Link ist ein eigener Schlüssel
(`fl/<schlüssel>.json` → id), **nicht** der Anmelde-Link: er öffnet keine Karte. Das Kind kann ihn unter „Meine Freunde“
neu machen, dann gilt der alte nicht mehr. Höchstens 30 offene Anfragen, 200 Freunde. Gespeichert in `fr/<id>.json`
(`freunde`, `an` = geschickte, `von` = erhaltene Anfragen, `link`), Schnittstellen `/api/lernen/me/freundesliste`
und `/api/lernen/me/freundeslink` (+ `/qr`).
Wer den Freundes-Link (oder eine Quiz-Einladung `/#q=…`) auf einem Gerät ohne eigene Karte öffnet, sieht drei Schritte und kommt zur
Eltern-Seite. Dort steht oben ein Hinweis, und beim Kind gibt es den Knopf **„Lernlandkarte öffnen“**. Danach erscheint die Anfrage von
selbst (gemerkt im Browser unter `lernkarte-freund` / `lernkarte-einladung`, also nur im selben Browser).
Beim Löschen eines Profils verschwindet es aus allen Freundeslisten. In der Admin-Ansicht sieht man weiterhin alle
Kinder und kann im Namen des Kindes jedes Kind anfragen.

**Wer ist online:** Solange die Lernlandkarte sichtbar offen ist, meldet sich die App alle 2 Minuten
(`POST /api/lernen/me/online`, nicht in der Admin-Ansicht). Gespeichert wird
nur der letzte Zeitpunkt in `on/<id>.json`, kein Verlauf. Online heißt: in den letzten 3 Minuten gemeldet. Kinder sehen
„online“ (grüner Punkt) oder „offline“ (grauer Ring) nur bei ihren Freunden, unter „Meine Freunde“ und beim Einladen ins
Freundschaftsquiz. Der Admin sieht oben „Gerade online“ und bei jedem Kind „online“ oder „zuletzt aktiv“ (aktualisiert sich jede Minute).

**Hinweis bei einer Einladung:** Wird ein Kind eingeladen, während seine Lernlandkarte offen ist, erscheint unten eine Nachricht
„… lädt dich ein!“ mit dem Knopf „Zum Quiz“ (nach höchstens 2 Minuten). Die Einladung kommt mit der Online-Meldung mit, es gibt dafür keine eigenen Server-Aufrufe (Netlify-Credits). Mitten in einem Quiz oder im Lernweg wartet sie,
bis das Kind fertig ist. Nach 25 Sekunden geht sie weg, die Einladung bleibt auf der Startseite. Zeitpunkt der letzten Einladung: `einl` in `fq-p/<id>.json`.

**Datenschutz und Impressum:** Seite `lernlandkarte/public/datenschutz/index.html` (https://lernlandkarte-at.netlify.app/datenschutz/),
verlinkt in der Fußzeile der Vorstellseite, bei den Anfrage-Formularen und in der App unter „Für Eltern“.
Wenn neue Daten gespeichert werden, die Tabelle dort mitändern.

**Eltern-Konten (Familien-Konto):** Eltern melden sich auf https://lernlandkarte-at.netlify.app/eltern/ selbst mit ihrer E-Mail an
(Anmelde-Link per Mail, 30 Minuten gültig, kein Passwort) und legen bis zu 5 Kinder an. Für jedes Kind gibt es wie gewohnt Link und QR-Code.
Im Eltern-Bereich: Kind anlegen/bearbeiten/löschen, Link sperren oder neu machen, „Meine Daten herunterladen“, Abmelden, „Konto löschen“
(löscht Konto, Kinder und Fortschritt). Gegen Spam: höchstens 3 Mails pro Adresse und Stunde, 200 pro Stunde insgesamt; das Konto entsteht erst
beim Klick auf den Link. Dateien: `lernlandkarte/public/eltern/index.html`, Server-Teil „Eltern“ in `lernen.mjs`.
- **Im Admin:** Kinder aus Familien-Konten haben das Schild „Familien-Konto“. Unten steht die Liste „Familien-Konten“ (Sperren, Löschen).
  Sperren heißt: Eltern können sich nicht anmelden und die Links ihrer Kinder sind gesperrt.
- **Bestehende Kinder ins Familien-Konto holen:** Im Admin beim Kind „Verbindungs-Code“ → Text an die Eltern schicken (Code gilt 7 Tage).
  Die Eltern geben ihn unter „Euer Kind hat schon eine Lernlandkarte, fehlt hier aber?“ ein; Link und Fortschritt bleiben gleich.
- Die Vorstellseite und die Startseite ohne Link zeigen statt des Anfrage-Formulars den Weg zur Eltern-Seite. Absender ist das Postfach
`lernlandkarte@beimir.at` (bei world4you). Die Server-Funktion verschickt die Anmelde-Mails direkt über dieses Postfach (SMTP),
ein eigener Mail-Dienst ist für den Anfang nicht nötig. Einmalig in Netlify (Seite lernlandkarte-at) unter
*Environment variables* eintragen, danach neu deployen:
- `MAIL_SMTP_HOST` = Postausgangsserver laut world4you-Kundenbereich (E-Mail → Einstellungen), `MAIL_SMTP_PORT` = meist `587`
- `MAIL_SMTP_USER` = `lernlandkarte@beimir.at`, `MAIL_SMTP_PASS` = Passwort des Postfachs (nur in Netlify, nirgends sonst)
- `MAIL_ABSENDER` = `Lernlandkarte <lernlandkarte@beimir.at>`
Werden es später sehr viele Mails, kann man auf einen Mail-Dienst wie Brevo wechseln (dafür DNS-Einträge bei world4you nötig).

**Freundschaftsquiz:** Über den Knopf „Freundschaftsquiz“ wählt ein Kind Schulstufe, Fach (optional Thema) und
10 oder 20 Fragen. Es bekommt einen 6-stelligen Code und einen Link (`/#q=CODE`) zum Teilen. Mitspielen kann
jedes Kind mit eigenem Profil; alle bekommen dieselben Fragen, danach gibt es eine Bestenliste (meiste richtige
Antworten, bei Gleichstand die schnellere Zeit). Nur der erste Versuch zählt, ein Quiz bleibt 60 Tage offen.
In der Admin-Ansicht (`/?p=<id>`, „Karte öffnen“) gibt es das Freundschaftsquiz auch – es läuft dann im Namen
des geöffneten Kindes (Schnittstelle `/api/lernen/profile/<id>/freunde…` mit Admin-Passwort).

**Galaxie „Lerntricks“:** Eine Spezialgalaxie in jeder Schulstufe (Datei `lernlandkarte/public/stufen/lerntricks.js`)
mit Lernmethoden, die gut erforscht sind: So lernt dein Gehirn, Abfragen statt anschauen, Lernkartei, Merktricks und
Eselsbrücken, Gedächtnispalast, Vokabeln, Rechentricks, Konzentration (Lerntomate), Schlau lesen, Mindmap, Vor der Prüfung,
Bewegung beim Lernen. Kein Quiz: Jedes Thema hat Lernstoff zum Lesen (teils mit Übungen) und Punkte zum Abhaken.
Welche Themen erscheinen, steht bei `ab:` (ab welcher Schulstufe); Texte für Volksschule und Mittelschule wählt `w(vs, ms)`.
Farbe `--c-lerntricks` in `index.html`, Symbol in `kit/lernkit.js`. Sie zählt nicht zu den Quizzen und Rängen.

**Englisch sprechen üben:** Datei `lernlandkarte/public/sprechen.js`. Bei jedem Englisch-Thema mit Anhör-Karten gibt es „Sprechen üben“
(8 zufällige Sätze), auf jeder Karte „Nachsprechen“. Das Kind hört den Satz, nimmt sich auf (höchstens 10 Sekunden) und hört dann
Original und eigene Aufnahme nacheinander. Keine automatische Bewertung. Die Aufnahme bleibt im Arbeitsspeicher des Geräts und ist beim
nächsten Satz oder beim Schließen weg. Der Browser fragt beim ersten Mal nach dem Mikrofon; ohne Erlaubnis bleibt Anhören und laut Nachsprechen.

**Bewegungspausen:** Datei `lernlandkarte/public/bewegung.js`. Nach 15 Minuten aktiver Lernzeit (Volksschule) bzw. 20 Minuten
(ab der 5. Schulstufe) erscheint eine kurze Bewegungsaufgabe mit Countdown und dem Avatar des Kindes. Gezählt wird nur,
wenn die Seite sichtbar ist und jemand etwas tut; nie mitten im Quiz oder beim Tippen. Knöpfe: „Los geht’s“, „Andere Übung“,
„In 5 Minuten“. Auf der Startseite startet der Knopf „Bewegungspause“ jederzeit eine Pause. Unter „Für Eltern“ lässt sich der
Abstand (10–45 Minuten) einstellen oder abschalten – gespeichert im Gerät (`lernkarte-bewegung:<id>`). Übungen stehen in der
Liste `UEBUNGEN` am Anfang der Datei.
Vorgemacht wird jede Übung in 3D vom Avatar des Kindes im Sportgewand (`public/figur3d.js`): Bewegungen in `UEB`, Tierfiguren in
`verkleide()`, Zuordnung `ART` in `bewegung.js`. Farbe wie im Profil, im Thema Unterwasser mit Taucherhelm (außer beim Trinken und bei
„Überkreuz-Knie“). Ziehen dreht die Figur. Neuer Avatar in `avatare.js`: dort auch `KOPF` und `MUND` ergänzen, sonst erscheint die Eule.
Die 3D-Teile werden erst bei der ersten Pause gestartet und liegen
im Offline-Speicher. Geräte ohne 3D zeigen den großen Avatar, bei „Bewegung reduzieren“ steht die Figur still.
`public/kit/three-klein.min.js` ist ein Auszug aus three.js (MIT-Lizenz), neu bauen siehe `figur3d/three-klein.js`.

**Hell/Dunkel:** Der Knopf mit Sonne/Mond oben rechts schaltet zwischen Nacht- und Tag-Schema um (wird im Gerät gemerkt).

**Hintergrundmusik:** Jedes Thema hat seine eigene Musik, sie wechselt mit dem Thema mit: „Bunt“ spielt „Weltall-Klänge“ (weite, warme Klangflächen), „Professionell“ den „Ruhigen Beat“, „Unterwasser“ ein Meeresrauschen mit fernen Möwen und ab und zu einem Wal. Das Themen-Fenster nennt die Musik bei jedem Thema und bietet „Ton einschalten“ an, wenn der Ton aus ist. Eine eigene Musikauswahl gibt es nicht. Alle Stücke entstehen live im Browser, ohne Audiodateien. Neues Stück: Eintrag in `public/musik.js` (LK_MUSIK) mit der id des Themas.

**Thema:** Der Knopf mit der Farbpalette (neben Ton und Hell/Dunkel) öffnet ein Fenster mit allen Themen: „Bunt“ (Zauber-Stil), „Professionell“ (schlicht, schwarz-weiß mit Orange) und „Unterwasser“ (jedes Fach ein Korallenriff, jedes geschaffte Thema eine aufgeblühte Koralle, Figuren mit Taucherhelm; gezeichnet in `public/wasser.js`). Die Wahl wird im Gerät gemerkt und gilt auch im Admin. Die Figuren haben in jedem Thema einen eigenen Zeichenstil, die gewählte Figur und Farbe bleiben gleich. Neues Thema: Eintrag in `public/themen.js` (THEMEN) und Regeln in `public/look.css`.
