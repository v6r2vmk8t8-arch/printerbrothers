// Sammelt alle englischen Texte, die in der Karte einen „Anhören“-Knopf haben, und schreibt sie als JSON auf stdout:
//   { "3": [Texte der 3. Stufe], …, "uhr": [alle Uhrzeiten des Bausteins „uhr“] }
// Gebraucht von aufnehmen.py. Gefunden werden Karteikarten mit s: 'en-GB' in stufen/<n>/lernweg-englisch.js.
import { existsSync, readFileSync } from "node:fs";

const pub = new URL("../public/", import.meta.url), aus = {};
for (let n = 1; n <= 8; n++) {
  const datei = new URL(`stufen/${n}/lernweg-englisch.js`, pub);
  if (!existsSync(datei)) continue;
  const src = readFileSync(datei, "utf8"), texte = new Set();
  let gefunden = 0;
  // Der Fachinhalt wird nur geladen, nicht ausgeführt: „aus“ (Hilfsfunktion der Stufe) reicht als Platzhalter.
  const window = {};
  new Function("window", "aus", src)(window, () => () => ({}));
  for (const thema of Object.values(window.LERN_WEG)) for (const { wid } of thema.schritte) {
    if (wid && wid[0] === "karten" && wid[1].s === "en-GB") { gefunden++; wid[1].w.forEach((k) => texte.add(k[0])); }
  }
  const soll = (src.replace(/\/\*[\s\S]*?\*\//g, "").match(/\bs:\s*['"]en-GB/g) || []).length;
  if (gefunden !== soll) throw new Error(`Stufe ${n}: ${gefunden} von ${soll} Kartensätzen gelesen`);
  aus[n] = [...texte];
}

// Muss zu T.uhr in lernweg-text.js passen
const ZAHL = "one two three four five six seven eight nine ten eleven twelve".split(" ");
const MIN = ["five past", "ten past", "quarter past", "twenty past", "twenty-five past", "half past", "twenty-five to", "twenty to", "quarter to", "ten to", "five to"];
aus.uhr = ZAHL.flatMap((h) => [`It’s ${h} o’clock.`, ...MIN.map((m) => `It’s ${m} ${h}.`)]);
process.stdout.write(JSON.stringify(aus));
