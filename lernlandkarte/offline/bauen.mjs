// Baut public/sw.js (Offline-Speicher der Lernlandkarte) aus sw-vorlage.js.
// Läuft bei jedem Netlify-Deploy (netlify.toml → command). Lokal zum Testen: node offline/bauen.mjs
//
// Jede Datei bekommt einen Fingerabdruck. Ändert sich irgendeine Datei, ändert sich auch sw.js, und die Geräte
// holen beim nächsten Öffnen genau die geänderten Dateien. Neue Dateien in public/ kommen automatisch dazu.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const hier = dirname(fileURLToPath(import.meta.url));
const pub = join(hier, "..", "public");

// Nicht offline: braucht ohnehin Internet oder gehört nicht zur Karte
const OHNE = [/^admin\//, /^eltern\//, /^erwachsene\//, /^stufen\/kurse\.js$/, /^vorstellen\//, /^werbung\//, /^stufen\/[a-z][^/]*\//, /^stimme\/(englisch-b2\.json$|b2\/)/, /^sw\.js$/, /^icon-512\.png$/, /latin-ext\.woff2$/, /\.txt$/, /(^|\/)\./];

const finger = (buf) => createHash("sha256").update(buf).digest("hex").slice(0, 16);
const liste = {};
for (const e of readdirSync(pub, { recursive: true, withFileTypes: true })) {
  if (!e.isFile()) continue;
  const voll = join(e.parentPath ?? e.path, e.name);
  const rel = voll.slice(pub.length + 1).replaceAll("\\", "/");
  if (OHNE.some((r) => r.test(rel))) continue;
  liste["/" + rel.replace(/(^|\/)index\.html$/, "$1")] = finger(readFileSync(voll));
}
const sortiert = Object.fromEntries(Object.entries(liste).sort(([a], [b]) => (a < b ? -1 : 1)));
for (const muss of ["/", "/app.js", "/start.js", "/sync.js"]) if (!sortiert[muss]) throw new Error("Fehlt: " + muss);

const vorlage = readFileSync(join(hier, "sw-vorlage.js"), "utf8");
const version = finger(vorlage + JSON.stringify(sortiert));
const aus = vorlage.replace("'__VERSION__'", () => JSON.stringify(version)).replace("{/*__DATEIEN__*/}", () => JSON.stringify(sortiert, null, 1));
if (aus.includes("__VERSION__") || aus.includes("__DATEIEN__")) throw new Error("sw-vorlage.js: Platzhalter nicht ersetzt");
writeFileSync(join(pub, "sw.js"), aus);
console.log(`Offline-Speicher: ${Object.keys(sortiert).length} Dateien, Version ${version}`);
