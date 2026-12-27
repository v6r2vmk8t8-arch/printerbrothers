// Sammelt alle fremdsprachigen Texte, die in der Karte einen „Anhören“-Knopf haben, und schreibt sie als JSON auf stdout:
//   { "3": [Texte der 3. Stufe], …, "uhr": [alle Uhrzeiten des Bausteins „uhr“] }
// dazu "fr-7", "it-7", "es-7", "fr-8", …: Karteikarten der Wahlfächer Französisch, Italienisch und Spanisch.
// und "englisch-b2": Karteikarten des Kurses „Englisch B2“.
// Gebraucht von aufnehmen.py. Gefunden werden Karteikarten mit s: 'en-GB' in stufen/<n>/lernweg-englisch.js.
import { existsSync, readFileSync } from "node:fs";

const pub = new URL("../public/", import.meta.url), aus = {};
for (let n = 1; n <= 8; n++) {
  const datei = new URL(`stufen/${n}/lernweg-englisch.js`, pub);
  if (!existsSync(datei)) continue;
  const src = readFileSync(datei, "utf8"), texte = new Set();
  let gefunden = 0;
  // Der Fachinhalt wird nur geladen, nicht ausgeführt: Für die Hilfsfunktionen der Stufe reichen Platzhalter.
  const window = {};
  const helfer = [...new Set(["aus", "uebG", ...(src.match(/\bgE\d\w+/g) || [])])];
  new Function("window", ...helfer, src)(window, ...helfer.map(() => () => () => ({})));
  for (const thema of Object.values(window.LERN_WEG || {})) for (const { wid } of thema.schritte) {
    if (wid && wid[0] === "karten" && wid[1].s === "en-GB") { gefunden++; wid[1].w.forEach((k) => texte.add(k[0])); }
  }
  const soll = (src.replace(/\/\*[\s\S]*?\*\//g, "").match(/\bs:\s*['"]en-GB/g) || []).length;
  if (gefunden !== soll) throw new Error(`Stufe ${n}: ${gefunden} von ${soll} Kartensätzen gelesen`);
  aus[n] = [...texte];
}

// Wahlfächer: Dateien ausführen und die Karteikarten aus den Schritten nehmen
const basis = readFileSync(new URL("stufen/wahl-basis.js", pub), "utf8");
for (const n of [7, 8]) for (const [kurz, fach] of [["fr", "franzoesisch"], ["it", "italienisch"], ["es", "spanisch"]]) {
  const datei = new URL(`stufen/${n}/${fach}.js`, pub);
  if (!existsSync(datei)) continue;
  const window = {};
  new Function("window", "LERN", "LERN_WEG", "DATA", "MC", basis + "\n" + readFileSync(datei, "utf8"))(window, window.LERN = {}, window.LERN_WEG = {}, [], () => ({}));
  const texte = new Set();
  for (const weg of Object.values(window.LERN_WEG)) for (const s of weg.schritte) if (s.wid && s.wid[0] === "karten" && s.wid[1].s) s.wid[1].w.forEach((k) => texte.add(k[0]));
  aus[`${kurz}-${n}`] = [...texte];
}

// Kurs „Englisch B2“ (Erwachsene): alle Karteikarten mit s: "en-GB"
{
  const ordner = new URL("stufen/englisch-b2/", pub), window = {}, texte = new Set();
  const inhalt = ["pruefung", "grammatik", "wortschatz", "lesen", "schreiben", "probe"].map((d) => readFileSync(new URL(`${d}.js`, ordner), "utf8")).join("\n");
  new Function("window", "LERN", "LERN_WEG", "DATA", "MC", basis + "\n" + inhalt)(window, window.LERN = {}, window.LERN_WEG = {}, [], () => ({}));
  for (const weg of Object.values(window.LERN_WEG)) for (const s of weg.schritte) if (s.wid && s.wid[0] === "karten" && s.wid[1].s === "en-GB") s.wid[1].w.forEach((k) => texte.add(k[0]));
  aus["englisch-b2"] = [...texte];
}

// Muss zu T.uhr in lernweg-text.js passen
const ZAHL = "one two three four five six seven eight nine ten eleven twelve".split(" ");
const MIN = ["five past", "ten past", "quarter past", "twenty past", "twenty-five past", "half past", "twenty-five to", "twenty to", "quarter to", "ten to", "five to"];
aus.uhr = ZAHL.flatMap((h) => [`It’s ${h} o’clock.`, ...MIN.map((m) => `It’s ${m} ${h}.`)]);
process.stdout.write(JSON.stringify(aus));
