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

## Lernlandkarten (für alle Kinder, nach Schulstufe)
Die Lernlandkarte liegt unter `/lernen/`. Jedes Kind hat ein **Profil** (Name, Schulstufe, gezeichneter
Avatar) und einen **persönlichen Link** mit QR-Code – ohne Admin-Passwort. Mit dem Link sieht und
speichert das Kind nur die eigene Karte. Fortschritt liegt auf dem Server (Netlify Blobs, Speicher
`lernen`: `profile.json` und `p/<id>.json`), also auf Handy, Tablet und Computer gleich.
- **Admin → Tab Lernen:** Kinder nach Schulstufe gruppiert. „+ Kind hinzufügen“ (Name, Schulstufe,
  Figur und Farbe), „Bearbeiten“ (auch Löschen), „Link & QR-Code“ (kopieren, teilen, sperren, neu
  erzeugen – der alte Link funktioniert dann nicht mehr), „Karte öffnen“ (Admin-Ansicht `/lernen/?p=<id>`).
- **Am Gerät des Kindes:** QR-Code scannen, dann „Zum Home-Bildschirm“ – das App-Icon „Lernkarte“
  erscheint. Ohne Internet wird im Gerät weitergespeichert und später nachgeschickt.
- **Dateien:** `public/lernen/index.html` (Aussehen), `start.js` (Anmeldung, lädt die Schulstufe),
  `app.js` (Karte, Quiz, Ränge), `sync.js` (Speichern), `avatare.js` (Figuren), Server:
  `netlify/functions/lernen.mjs`.
- **Schulstufen:** Inhalte liegen in `public/lernen/stufen/<nr>/` (`fragen.js`, `daten.js`,
  `lernstoff*.js`, `ueben*.js`, `profi.js`). Fertig sind die 1. bis 8. Schulstufe (5. = 1. Klasse AHS/Mittelschule, eigene Hilfsfunktionen in `stufen/5/daten.js`; 7. und 8. = 3./4. Klasse teilen sich `stufen/ms-basis.js` mit Hilfsfunktionen, Wissens-Themen `T(…)` und der Prüfungs-Checkliste `MS_ORGA`). Die 8. Schulstufe hat zusätzlich das Fach Chemie (Farbe `--c-chemie` in `index.html`, Symbol in `kit/lernkit.js`). Die Volksschul-Stufen
  1, 2 und 4 teilen sich `stufen/vs-basis.js` (Hilfsfunktionen, Wortlisten, Deutsch-/Englisch-Fragen, Musik/Kunst,
  Prüfungs-Checkliste) und haben je nur `daten.js` (Fächer + Quizfragen) und `lernstoff.js` (Lernstoff + Übungen). Eine neue Stufe:
  Ordner anlegen, in `stufen/stufen.js` eintragen (`bereit: true`) und in `lernen.mjs` bei `STUFEN` ergänzen.
- **Mein Profil:** Ein Klick auf den Avatar oben links (Stift-Symbol) öffnet ein Fenster, in dem das Kind selbst
  Figur, Farbe und Schulstufe ändert (Datei `public/lernen/profil.js`, Schnittstelle `PATCH /api/lernen/me`). Den Namen
  ändert nur der Admin. Der Fortschritt gehört zur Schulstufe: Beim Wechsel (auch im Admin) wird der bisherige als
  `p/<id>.s<alte Stufe>.json` abgelegt und beim Zurückwechseln wiederhergestellt. Im Gerät liegt er je Stufe unter
  `lernkarte:<id>:s<stufe>`.
- **Handy-Ansicht:** Die Kopfzeile stapelt sich unter 640 px Breite (Rang, Fortschritt, Knöpfe und Suche linksbündig über die volle Breite, Titel passt sich der Breite an). Die Regeln stehen in `index.html` im Block `@media (max-width:640px)`.
- **Profi-Aufgaben:** `stufen/<nr>/profi.js` hängt schwierigere Übungen an jedes Thema an und mischt
  schwerere Mathe-Quizfragen in die Quizze.
- **Lernstoff:** Bei jedem Thema gibt es neben „Quiz starten“ den Knopf „Lernstoff“ mit einer
  kompakten Erklärung (Merksätze, Schritt-für-Schritt, Beispiele). Die Suche findet auch Wörter im
  Lernstoff (z. B. „kgV“). Texte bearbeiten: `public/lernen/stufen/<nr>/lernstoff*.js`.
- **Design:** Icons, Schriften und Lernstoff-Layout stecken in `public/lernen/kit/lernkit.js`.
  Im Lernstoff-Text erzeugt `[[name]]` ein Icon aus dem Set (z. B. `[[sun]]`, `[[eye]]`),
  `[[ok]]` ein grünes Häkchen und `[[no]]` ein rotes Kreuz. Bausteine:
  `<div class="merk">`, `<div class="bsp">`, `<div class="tipp">`, `<pre class="calc">`.
- **Brüche und Grafiken:** `{3/4}` wird als gestapelter Bruch gesetzt, `{2 1/3}` als gemischte Zahl.
  Grafiken (in `public/lernen/kit/lerngrafik.js`) bindet man so ein:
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

**Freundschaftsquiz:** Über den Knopf „Freundschaftsquiz“ wählt ein Kind Schulstufe, Fach (optional Thema) und
10 oder 20 Fragen. Es bekommt einen 6-stelligen Code und einen Link (`/lernen/#q=CODE`) zum Teilen. Mitspielen kann
jedes Kind mit eigenem Profil; alle bekommen dieselben Fragen, danach gibt es eine Bestenliste (meiste richtige
Antworten, bei Gleichstand die schnellere Zeit). Nur der erste Versuch zählt, ein Quiz bleibt 60 Tage offen.

**Hell/Dunkel:** Der Knopf mit Sonne/Mond oben rechts schaltet zwischen Nacht- und Tag-Schema um (wird im Gerät gemerkt).
