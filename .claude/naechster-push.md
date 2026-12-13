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

## Weitere Wünsche
- (hier ergänzen)
