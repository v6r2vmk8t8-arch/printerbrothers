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

## Lernlandkarten (Marlon und Nathanael)
Im Admin auf den Tab **Lernen** tippen → Lernlandkarte öffnen. Unten links steht, ob der Fortschritt
gespeichert ist („Gespeichert“). Quiz-Ergebnisse und Häkchen liegen auf dem Server (Netlify Blobs,
Speicher `lernen`) – damit sieht man denselben Stand auf Handy, Tablet und Computer.
- Die Karte im selben Tab öffnen, in dem man im Admin angemeldet ist (sonst „Nicht angemeldet“).
- Ohne Internet wird im Gerät weitergespeichert und beim nächsten Öffnen nachgeschickt.
- Dateien: `public/admin/lernen/marlon.html`, `nathanael.html`, `sync.js`.
- **Lernstoff:** Bei jedem Thema gibt es neben „Quiz starten“ den Knopf „Lernstoff“ mit einer
  kompakten Erklärung (Merksätze, Schritt-für-Schritt, Beispiele). Die Suche findet auch Wörter im
  Lernstoff (z. B. „kgV“). Texte bearbeiten: `public/admin/lernen/lernstoff-marlon.js`,
  `lernstoff-nathanael.js` (Mathe, Deutsch, Englisch) und `lernstoff-nathanael-2.js` (übrige Fächer).
- **Design:** Icons, Schriften und Lernstoff-Layout stecken in `public/admin/lernen/lernkit.js`.
  Im Lernstoff-Text erzeugt `[[name]]` ein Icon aus dem Set (z. B. `[[sun]]`, `[[eye]]`),
  `[[ok]]` ein grünes Häkchen und `[[no]]` ein rotes Kreuz. Bausteine:
  `<div class="merk">`, `<div class="bsp">`, `<div class="tipp">`, `<pre class="calc">`.
- **Brüche und Grafiken:** `{3/4}` wird als gestapelter Bruch gesetzt, `{2 1/3}` als gemischte Zahl.
  Grafiken (in `public/admin/lernen/lerngrafik.js`) bindet man so ein:
  `<div class="fig" data-g="bruch-kreis" data-a='{"f":["3/4"]}'>Bildunterschrift</div>`.
  Vorhanden: bruch-kreis, bruch-balken, zahlenstrahl, sprung, band, hunderterfeld, punktefeld,
  teilerpaare, gruppen, stellenwert, winkel, rechteck, dreieck, symmetrie, uhr, lineal, koerper,
  saeulen, prozent, schatten, reflexion, brechung, teilchen, aggregat, welle, kompass,
  wasserkreislauf, magnet. Die erlaubten Angaben stehen jeweils als Kommentar über der Grafik.
- **Übungen:** Am Ende jedes Lernstoffs gibt es ein Kapitel „Übungen“ mit aufklappbaren Lösungen
  und dem Knopf „Alle Lösungen“. Dateien: `ueben-marlon.js`, `ueben-nathanael.js` (Mathe, Deutsch,
  Englisch), `ueben-nathanael-2.js` (übrige Fächer). Eine Aufgabe schreibt man so:
  `<li>Aufgabe || Lösung</li>`, eine schwierigere mit `<li class="plus">` (Abzeichen „Profi“).
  Teilaufgaben trennt man mit ` ;; ` – sie werden als a), b), c) angezeigt, in Aufgabe und Lösung gleich.
- **Achtung-Box:** `<div class="achtung">…</div>` zeigt einen typischen Fehler rot umrandet an.
