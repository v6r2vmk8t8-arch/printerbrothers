// Lernlandkarte (eigene Netlify-Seite lernlandkarte-at.netlify.app): Profile (Kinder) und Fortschritt (Netlify Blobs, Speicher "lernen")
//
// Kinder (persönlicher Link /#t=<Schlüssel>, Header "x-lern-token"):
//   GET  /api/lernen/me              → { profil }
//   GET  /api/lernen/me/fortschritt  → { data, updatedAt, rangStand }   (rangStand siehe rangStand() unten)
//   PUT  /api/lernen/me/fortschritt  ← { ...Fortschritt }  Header x-lern-basis: Zeitpunkt des letzten Abgleichs („-“ = keiner);
//        412 + { data, updatedAt }, wenn inzwischen ein anderes Gerät gespeichert hat. ?stufe=<n> = Ablage einer früheren Schulstufe
//   PATCH /api/lernen/me             ← { stufe?, avatar? }  → { profil }  (Kind ändert Figur, Farbe, Schulstufe)
//
// Freundschaftsquiz (ebenfalls mit "x-lern-token"):
//   GET  /api/lernen/me/freunde                 → [ meine Freundschaftsquizze ]
//   POST /api/lernen/me/freunde                 ← { stufe, fach, thema?, titel, fragen:[…] } → { code }
//   GET  /api/lernen/me/freunde/<code>          → Quiz mit Fragen und Bestenliste
//   POST /api/lernen/me/freunde/<code>/ergebnis ← { richtig, ms }  (nur der erste Versuch zählt)
//   POST /api/lernen/me/freunde/<code>/einladen ← { an:[id,…] }  lädt andere Kinder direkt auf der Plattform ein
//   GET  /api/lernen/me/kinder                  → [ {id,name,stufe,avatar,rang} ] meine Freunde (nur sie kann man einladen), rang aus rg/<id>.json
//
// Freunde (wie bei Spielen: Anfrage schicken, das andere Kind nimmt an):
//   GET  /api/lernen/me/freundesliste           → { freunde:[…], anfragen:[…] (an mich), gesendet:[…], vorschlaege:[…] }
//                                                vorschlaege = Kinder, mit denen man schon ein Freundschaftsquiz gespielt hat.
//   POST /api/lernen/me/freundesliste           ← { aktion: "anfragen"|"annehmen"|"ablehnen"|"zurueckziehen"|"entfernen", id }
//   POST /api/lernen/me/online                  ← { seit? } → { freundeOnline:[id], einladung, quizze? }  App meldet sich alle 2 Minuten, solange
//                                                sie offen ist. einladung = Zeitpunkt der letzten Quiz-Einladung. Ist sie neuer als seit,
//                                                kommt die Quiz-Liste gleich mit (kein eigener Aufruf, spart Netlify-Credits).
//                                                Gespeichert wird nur „zuletzt aktiv“ (on/<id>.json), kein Verlauf.
//   POST /api/lernen/me/freundesliste           ← { aktion: "link", link, ansehen? }  Freundes-Link eines anderen Kindes:
//                                                ansehen → { von } (Name, Figur), sonst sofort befreundet (das Kind hat angenommen)
//   GET  /api/lernen/me/freundeslink            → { link }  eigener Freundes-Link (/#f=…), getrennt vom Anmelde-Link
//   POST /api/lernen/me/freundeslink            → { link }  neuer Freundes-Link, der alte gilt nicht mehr
//   GET  /api/lernen/me/freundeslink/qr         → QR-Code (SVG) mit dem Freundes-Link
//
// Admin (/admin/, Header "x-admin-password" = Netlify-Variable LERN_ADMIN_PASSWORT, mind. 8 Zeichen):
//   GET    /api/lernen/profile                  → [ profil + link + zusammenfassung ]
//   POST   /api/lernen/profile                  ← { name, stufe, avatar:{figur,farbe} }
//   GET    /api/lernen/profile/<id>             → profil
//   PATCH  /api/lernen/profile/<id>             ← { name?, stufe?, avatar?, aktiv?, neuerLink? }
//   DELETE /api/lernen/profile/<id>             (löscht auch den Fortschritt)
//   GET    /api/lernen/profile/<id>/fortschritt → { data, updatedAt }
//   PUT    /api/lernen/profile/<id>/fortschritt ← { ...Fortschritt }
//   GET    /api/lernen/profile/<id>/qr          → QR-Code (SVG) mit dem persönlichen Link
//   …      /api/lernen/profile/<id>/freunde…, /kinder → Freundschaftsquiz im Namen dieses Kindes (Admin lernt mit)
//   GET    /api/lernen/status                   → { profile, leer }  (Passwort-Prüfung beim Anmelden)
//   GET    /api/lernen/export                   → alle gespeicherten Einträge (Sicherung)
//
// Eltern (Familien-Konto, /eltern/, Header "x-eltern-token" nach der Anmeldung):
//   POST   /api/lernen/eltern/anmelden     ← { email, einwilligung:true }  schickt einen Anmelde-Link per Mail (SMTP, Netlify-Variablen MAIL_*)
//   POST   /api/lernen/eltern/bestaetigen  ← { token }  → { sitzung, email }  (legt das Konto beim ersten Mal an)
//   GET    /api/lernen/eltern/ich          → { email, kinder:[…] }      DELETE löscht Konto, Kinder und Fortschritt
//   POST   /api/lernen/eltern/abmelden,  GET /api/lernen/eltern/export  (alle Daten als Datei)
//   POST   /api/lernen/eltern/kinder ← { name, stufe, avatar }   PATCH/DELETE /api/lernen/eltern/kinder/<id>   GET …/<id>/qr
//   POST   /api/lernen/eltern/erwachsene ← { name, ab18:true }   PATCH ← { name } / DELETE /api/lernen/eltern/erwachsene/<id>
//   GET/PUT /api/lernen/eltern/erwachsene/<id>/kurs/<kurs>   Fortschritt in einem Kurs für Erwachsene (wie me/fortschritt, ohne Rang)
//   POST   /api/lernen/eltern/verbinden ← { code }  holt ein bestehendes Kind ins Konto (Code vom Admin)
// Admin dazu: GET /api/lernen/familien, PATCH (gesperrt) / DELETE /api/lernen/familien/<id>, POST /api/lernen/profile/<id>/verbinden → { code, bis }
//
// Ein Link kann gesperrt (aktiv: false) oder neu erzeugt werden; der alte Link funktioniert dann nicht mehr.
import { SCHRITTE } from "../verstehen-schritte.mjs";
import { randomBytes, timingSafeEqual, createHash } from "node:crypto";
import { getStore } from "@netlify/blobs";
import QRCode from "qrcode";

function json(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
}
async function checkAuth(req) {
  const pw = process.env.LERN_ADMIN_PASSWORT || "";
  if (pw.length < 8) return json({ error: "Am Server ist noch kein Admin-Passwort eingerichtet (Netlify-Variable LERN_ADMIN_PASSWORT, mind. 8 Zeichen)." }, 503);
  const given = req.headers.get("x-admin-password") || "";
  if (!timingSafeEqual(h(given), h(pw))) { await sleep(800); return json({ error: "Falsches Passwort." }, 401); }
  return null;
}

const MAX_BYTES = 200 * 1024;
const MAX_PROFILE = 5000;                                    // alle Kinder zusammen (Admin und Familien-Konten)
const KEY = /^[a-z]\.[A-Za-z0-9._-]{1,80}$/;
const ID = /^[a-z0-9-]{2,40}$/;
const STUFEN = [1, 2, 3, 4, 5, 6, 7, 8];                      // Schulstufen mit fertigen Inhalten (siehe public/lernen/stufen/stufen.js)
const RAENGE = ["funke", "flamme", "stern", "komet", "sonne", "galaxie"];
/* Rang seit 23.12.2026: zählt geschaffte Quizze (ab 80 %), alle Schulstufen zusammen. Wiederholen zählt auch, aber jedes Quiz nur einmal
   am Tag (g in den Quiz-Ergebnissen). Seit 1.1.2027 zählen auch Erklärung und Aufgaben bei „Verstehen“ je wie ein Quiz (g in v.…). Dazu richtig gelöste Aufgaben des Tages (r in t.tag) und geschaffte Freundschaftsquiz, höchstens FQ_PRO_TAG am Tag.
   Ein erreichter Rang bleibt für immer (rg/<id>.json). */
const RANG_AB = [0, 10, 50, 100, 250, 500];      // wie RAENGE in public/app.js
const FQ_PRO_TAG = 5;                            // wie in public/app.js
const quizZahl = (v) => Math.max(v?.passed ? 1 : 0, v?.g || 0);   // wie quizZahl() in public/app.js
const tagWien = (at) => new Date(at).toLocaleDateString("sv-SE", { timeZone: "Europe/Vienna" });
/* Stand für den Rang eines Kindes: { stufe, rest, min, rang, tage }
     rest = geschaffte Quizze und Aufgaben des Tages der anderen Schulstufen + Freundschaftsquiz + früher Gelerntes (verstehenAlt), min = höchster je erreichter Rang (Nummer).
     Die Quizze der aktuellen Stufe zählt die App selbst dazu, damit der Rang sofort steigt.
     tage = Aufgabe des Tages in den anderen Schulstufen: die Serie gehört dem Kind und läuft beim Stufenwechsel weiter (tagesaufgabe.js). */
/* Einmalige Neueinstufung (Wunsch vom 1.1.2027): was ein Kind bei „Verstehen“ schon vor der neuen Zählung durchgearbeitet hat,
   zählt je Teil (Erklärung, Aufgaben) einmal wie ein Quiz. Wird einmal gezählt und als alt in rg/<id>.json gemerkt. Damals wurde nicht
   gespeichert, ob eine Frage selbst gelöst war. Was schon neu gezählt ist (v.…), kommt nicht noch einmal dazu. */
function verstehenAlt(recs) {
  let z = 0;
  recs.forEach((rec, i) => {
    const d = rec?.data || {};
    for (const [thema, n] of Object.entries(SCHRITTE[STUFEN[i]] || {})) {
      const c = "c." + thema + ".", v = "v." + thema + ".";
      if (!d[v + "s"]?.g && Array.from({ length: n }, (_, k) => d[c + k]).every(Boolean)) z++;
      if (!d[v + "u"]?.g && d[c + "u"]) z++;
    }
  });
  return z;
}
async function rangStand(p) {
  const s = store(), lies = (k) => s.get(k, { type: "json" });
  const [rg, gut, ...recs] = await Promise.all([lies(rgKey(p.id)), fqGut(p.id),
    ...STUFEN.map((n) => lies("p/" + p.id + (n === p.stufe ? "" : ".s" + n) + ".json"))]);
  const alt = rg?.alt ?? verstehenAlt(recs);
  let rest = gut.n + alt, jetzt = 0, min = rg?.min ?? 0;
  const tage = [];
  recs.forEach((rec, i) => {
    let z = 0;
    for (const [k, v] of Object.entries(rec?.data || {})) { if (k.startsWith("q.") || k.startsWith("v.")) z += quizZahl(v); else if (k === "t.tag") z += v?.r || 0; }
    if (STUFEN[i] === p.stufe) { jetzt = z; return; }
    rest += z;
    if (rec?.data?.["t.tag"]) tage.push(rec.data["t.tag"]);
  });
  RANG_AB.forEach((ab, k) => { if (rest + jetzt >= ab) min = Math.max(min, k); });
  if (min !== rg?.min || alt !== rg?.alt) await s.setJSON(rgKey(p.id), { min, alt });
  return { stufe: p.stufe, rest, min, rang: RAENGE[min], tage };
}
const rgKey = (id) => "rg/" + id + ".json";
/* Der Rang ist nur Beiwerk: geht dabei etwas schief, muss das Speichern trotzdem klappen */
const rangSicher = (p) => rangStand(p).catch((e) => { console.error("Rang:", e); return null; });
const KURSE = ["claude", "englisch-b2", "physiologie"];        // Kurse für Erwachsene (siehe public/stufen/kurse.js)
const FIGUREN = ["eule", "drache", "fuchs", "katze", "einhorn", "hase", "stern", "feuervogel", "loewe", "pinguin"];
const FARBEN = ["violett", "blau", "tuerkis", "gruen", "gold", "orange", "rot", "rosa", "schwarz"];
const PROFILE_KEY = "profile.json";

async function exportAlles() {
  const s = store(), { blobs } = await s.list();
  const eintraege = {};
  for (const b of blobs) eintraege[b.key] = await s.get(b.key, { type: "json" });
  return { stand: new Date().toISOString(), eintraege };
}
const store = () => getStore({ name: "lernen", consistency: "strong" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const newToken = () => randomBytes(24).toString("base64url");
const h = (s) => createHash("sha256").update(String(s)).digest();

async function loadProfile() {
  const data = await store().get(PROFILE_KEY, { type: "json" });
  return Array.isArray(data?.list) ? data.list : [];
}
const saveProfile = (list) => store().setJSON(PROFILE_KEY, { list });

const pub = (p) => ({ id: p.id, name: p.name, stufe: p.stufe, avatar: p.avatar });
const linkFor = (req, p) => new URL(req.url).origin + "/#t=" + p.token;

// Erlaubt sind nur die Einträge, die die Lernlandkarte selbst schreibt:
//   "c.<fach>.<thema>.<nr>": 1                         (abgehakte Punkte)
//   "q.<fach>.<thema>": { best, tries, passed, n, g, gd }   (Quiz-Ergebnisse, n = Fragen pro Quiz, g = wie oft geschafft, höchstens 1 pro Tag, gd = zuletzt gezählter Tag)
//   "v.<fach>.<thema>.<s|u>": { g, gd, r }             (Verstehen, s = Erklärung, u = Aufgaben: g und gd wie oben, r = in dieser Runde gelöste Fragen "0 2 3")
//   "t.tag": { d, ok, s, b, n, r, l }                   (Aufgabe des Tages: letzter Tag, richtig?, Serie, längste Serie, Tage gesamt, davon richtig, erledigte Tage der letzten Woche)
function sanitize(input) {
  const out = {};
  if (!input || typeof input !== "object" || Array.isArray(input)) return out;
  for (const [k, v] of Object.entries(input).slice(0, 2000)) {
    if (!KEY.test(k)) continue;
    if (k[0] === "c" && v) out[k] = 1;
    else if (k[0] === "q" && v && typeof v === "object") {
      const n = (x) => Math.max(0, Math.min(10000, Math.floor(Number(x) || 0)));
      out[k] = { best: n(v.best), tries: n(v.tries), passed: !!v.passed };
      if (v.n) out[k].n = Math.max(1, Math.min(50, n(v.n)));   // Anzahl Fragen im Quiz (5 oder 10)
      if (v.g && /^\d{4}-\d{2}-\d{2}$/.test(v.gd)) { out[k].g = n(v.g); out[k].gd = v.gd; }   // für den Rang: wie oft geschafft, zuletzt gezählter Tag
    }
    else if (k[0] === "v" && v && typeof v === "object") {
      out[k] = { g: 0, gd: "", r: "" };
      if (/^\d{4}-\d{2}-\d{2}$/.test(v.gd)) { out[k].g = Math.max(0, Math.min(10000, Math.floor(Number(v.g) || 0))); out[k].gd = v.gd; }
      if (typeof v.r === "string" && /^\d{1,2}( \d{1,2}){0,29}$/.test(v.r)) out[k].r = v.r;
    }
    else if (k === "t.tag" && v && typeof v === "object" && /^\d{4}-\d{2}-\d{2}$/.test(v.d)) {
      const n = (x) => Math.max(0, Math.min(100000, Math.floor(Number(x) || 0)));
      out[k] = { d: v.d, ok: !!v.ok, s: n(v.s), b: n(v.b), n: n(v.n), r: n(v.r) };
      if (typeof v.l === "string" && /^\d{4}-\d{2}-\d{2}( \d{4}-\d{2}-\d{2}){0,6}$/.test(v.l)) out[k].l = v.l;
    }
  }
  return out;
}

function cleanName(v) {
  const s = String(v ?? "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 40);
  if (!s) throw new Error("Bitte einen Namen eingeben.");
  return s;
}
function cleanStufe(v) {
  const n = Number(v);
  if (!STUFEN.includes(n)) throw new Error("Für diese Schulstufe gibt es noch keine Inhalte.");
  return n;
}
function cleanAvatar(v) {
  return {
    figur: FIGUREN.includes(v?.figur) ? v.figur : FIGUREN[0],
    farbe: FARBEN.includes(v?.farbe) ? v.farbe : FARBEN[0],
  };
}
function makeId(name, list) {
  const base = name.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 24) || "kind";
  let id = base;
  while (id.length < 2 || list.some((p) => p.id === id)) id = base + "-" + randomBytes(2).toString("hex");
  return id;
}

async function progress(req, p) {
  // ?stufe=<n>: Fortschritt einer früheren Schulstufe (z. B. ohne Internet gelernt, dann wurde die Stufe gewechselt)
  const alte = Number(new URL(req.url).searchParams.get("stufe")) || p.stufe;
  if (!STUFEN.includes(alte)) return json({ error: "Diese Schulstufe gibt es nicht." }, 400);
  const key = "p/" + p.id + (alte === p.stufe ? "" : ".s" + alte) + ".json";
  // Eine noch offene Seite der vorigen Schulstufe darf den Fortschritt der neuen nicht überschreiben
  const st = req.headers.get("x-lern-stufe");
  if (req.method === "PUT" && st && Number(st) !== alte) return json({ error: "Die Schulstufe wurde geändert. Bitte die Seite neu laden.", stufe: p.stufe }, 409);
  return ablage(req, key, async () => ({ rangStand: await rangSicher(p) }));
}
/* Einen Fortschritt lesen (GET) oder speichern (PUT). dazu() = weitere Felder der Antwort */
async function ablage(req, key, dazu = async () => ({})) {
  if (req.method === "GET") {
    const rec = await store().get(key, { type: "json" });
    return json({ data: rec?.data ?? null, updatedAt: rec?.updatedAt ?? null, ...(await dazu()) });
  }
  if (req.method === "PUT") {
    const text = await req.text();
    if (text.length > MAX_BYTES) return json({ error: "Zu viele Daten." }, 413);
    const data = sanitize(JSON.parse(text));
    // „x-lern-basis“ = Zeitpunkt des Standes, auf dem die Änderungen aufbauen. Hat inzwischen ein anderes Gerät gespeichert,
    // kommt dessen Stand zurück, die App führt beides zusammen (abgleich.js) und schickt es noch einmal.
    const basis = req.headers.get("x-lern-basis"), alt = await store().get(key, { type: "json" });
    if (basis && basis !== (alt?.updatedAt ?? "-")) return json({ data: alt?.data ?? null, updatedAt: alt?.updatedAt ?? null }, 412);
    const updatedAt = new Date().toISOString();
    await store().setJSON(key, { data, updatedAt });
    return json({ ok: true, updatedAt, ...(await dazu()) });
  }
  return json({ error: "Unbekannte Aktion." }, 405);
}

// Fortschritt gehört zur Schulstufe: Beim Wechsel wird der bisherige unter p/<id>.s<alt>.json abgelegt
// und ein früher gespeicherter Fortschritt der neuen Stufe zurückgeholt. p/<id>.json ist immer die aktuelle Stufe.
async function wechsleStufe(p, neu) {
  if (p.stufe === neu) return;
  const s = store(), akt = "p/" + p.id + ".json";
  const jetzt = await s.get(akt, { type: "json" });
  if (jetzt) await s.setJSON("p/" + p.id + ".s" + p.stufe + ".json", jetzt);
  const frueher = await s.get("p/" + p.id + ".s" + neu + ".json", { type: "json" });
  if (frueher) await s.setJSON(akt, frueher); else await s.delete(akt);
  p.stufe = neu;
}

/* Kinder, die p schon kennt: alle, die mit p in einem Freundschaftsquiz waren (erstellt, mitgespielt oder eingeladen).
   Damit sehen Kinder bei offener Anmeldung keine fremden Kinder; neue Freunde kommen per Code oder Link dazu. */
async function bekannteIds(p) {
  const rec = (await store().get(fqListKey(p.id), { type: "json" })) || { codes: [] };
  const ids = new Set();
  const quizze = await Promise.all(rec.codes.map((c) => store().get(fqKey(c), { type: "json" }).catch(() => null)));
  // Nur Quizze, die p selbst erstellt oder wirklich gespielt hat, und daraus nur Kinder, die erstellt oder gespielt haben.
  // Nur eingeladene Kinder zählen nicht (früher konnte man alle Kinder einladen, dann sah jeder Eingeladene alle anderen).
  for (const q of quizze) {
    if (!q) continue;
    const dabei = q.von?.id === p.id || (q.erg || []).some((e) => e.id === p.id);
    if (!dabei) continue;
    if (q.von?.id) ids.add(q.von.id);
    for (const e of q.erg || []) ids.add(e.id);
  }
  ids.delete(p.id);
  return ids;
}

/* Andere aktive Kinder zum Einladen, mit ihrem aktuellen Rang (null = noch unbekannt).
   Kinder sehen nur ihre Freunde (nurIds), der Admin sieht alle. */
async function andereKinder(list, p, nurIds) {
  const andere = list.filter((x) => x.aktiv && x.id !== p.id && (!nurIds || nurIds.has(x.id))).sort((a, b) => a.name.localeCompare(b.name, "de"));
  return mitRang(andere);
}
/* Online: die App meldet sich alle 2 Minuten (nur solange sie sichtbar offen ist). Wer sich in den letzten 3 Minuten
   gemeldet hat, gilt als online. Gespeichert wird nur der letzte Zeitpunkt, kein Verlauf. */
const ONLINE_MS = 3 * 60e3;
const onKey = (id) => "on/" + id + ".json";
const zuletzt = (id) => store().get(onKey(id), { type: "json" }).then((r) => r?.t || null, () => null);
const istOnline = (t) => !!t && Date.now() - Date.parse(t) < ONLINE_MS;
// Rang: aus rg/<id>.json, beim ersten Mal ausgerechnet
async function mitRang(kinder) {
  const raenge = await Promise.all(kinder.map((x) => store().get(rgKey(x.id), { type: "json" })
    .then((r) => r?.alt !== undefined ? RAENGE[r.min] : rangStand(x).then((y) => y.rang)).catch(() => null)));
  const on = await Promise.all(kinder.map((x) => zuletzt(x.id)));
  return kinder.map((x, i) => ({ ...pub(x), rang: raenge[i], online: istOnline(on[i]) }));
}

/* ---------- Freunde ----------
   fr/<id>.json : { freunde:[id], an:[id] (Anfragen, die ich geschickt habe), von:[id] (Anfragen an mich) }
                  link: eigener Freundes-Link (Schlüssel), Verweis fl/<link>.json → { id }
   Finden (seit 22.12. ohne Namenssuche, Wunsch Matthias): Vorschläge = Kinder, mit denen man schon ein Freundschaftsquiz
   gespielt hat (Anfrage, das andere Kind nimmt an), oder der Freundes-Link / QR-Code eines Kindes. Wer den Link öffnet und
   „Annehmen“ tippt, ist sofort befreundet (das Kind, das den Link gezeigt hat, hat damit schon zugestimmt).
   Der Freundes-Link ist NICHT der Anmelde-Link: er gibt keinen Zugang zur Karte, nur Name und Figur zum Bestätigen. */
const FR_MAX = 200, FR_MAX_OFFEN = 30;
const frKey = (id) => "fr/" + id + ".json";
const flKey = (l) => "fl/" + l + ".json";
const FL = /^[A-Za-z0-9_-]{16,40}$/;
async function frLaden(id) {
  const r = (await store().get(frKey(id), { type: "json" })) || {};
  return { freunde: r.freunde || [], an: r.an || [], von: r.von || [], ...(r.link ? { link: r.link } : {}) };
}
async function freundesLink(p, neu) {
  const ich = await frLaden(p.id);
  if (ich.link && !neu) return ich.link;
  if (ich.link) await store().delete(flKey(ich.link));
  ich.link = randomBytes(15).toString("base64url");
  await store().setJSON(flKey(ich.link), { id: p.id });
  await frSpeichern(p.id, ich);
  return ich.link;
}
async function freundeslinkRoute(req, p, sub) {
  if (sub === "" && req.method === "GET") return json({ link: await freundesLink(p, false) });
  if (sub === "" && req.method === "POST") return json({ link: await freundesLink(p, true) });
  if (sub === "/qr" && req.method === "GET") {
    const url = new URL(req.url).origin + "/#f=" + (await freundesLink(p, false));
    const svg = await QRCode.toString(url, { type: "svg", errorCorrectionLevel: "M", margin: 2, color: { dark: "#1E1B3A", light: "#FFFFFF" } });
    return new Response(svg, { headers: { "content-type": "image/svg+xml", "cache-control": "no-store" } });
  }
  return json({ error: "Unbekannte Aktion." }, 405);
}
const frSpeichern = (id, r) => store().setJSON(frKey(id), r);
const ohne = (arr, id) => arr.filter((x) => x !== id);
const mit = (arr, id) => (arr.includes(id) ? arr : [...arr, id]);
async function freundIds(p) { return new Set((await frLaden(p.id)).freunde); }

async function freundesliste(req, p, list, admin) {
  const ich = await frLaden(p.id);
  const aktiv = (id) => list.find((x) => x.id === id && x.aktiv && x.id !== p.id);
  if (req.method === "GET") {
    const kennt = await bekannteIds(p);   // auch in der Admin-Ansicht nur echte Mitspieler, wie beim Kind
    const vergeben = new Set([...ich.freunde, ...ich.an, ...ich.von, p.id]);
    const nimm = (ids) => ids.map(aktiv).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name, "de"));
    return json({
      freunde: await mitRang(nimm(ich.freunde)),
      anfragen: nimm(ich.von).map(pub),
      gesendet: nimm(ich.an).map(pub),
      // Online-Status sehen nur Freunde
      vorschlaege: (await mitRang(nimm([...kennt].filter((id) => !vergeben.has(id))))).slice(0, 60).map(({ online, ...k }) => k),
    });
  }
  if (req.method !== "POST") return json({ error: "Unbekannte Aktion." }, 405);
  const b = await req.json();
  let id = String(b.id || "");
  if (b.aktion === "link") {
    const l = String(b.link || "");
    const ziel = FL.test(l) ? await store().get(flKey(l), { type: "json" }) : null;
    const k = ziel && list.find((x) => x.id === ziel.id && x.aktiv);
    if (!k) { await sleep(400); return json({ error: "Dieser Freundes-Link gilt nicht (mehr). Bitte um einen neuen." }, 404); }
    if (k.id === p.id) return json({ error: "Das ist dein eigener Freundes-Link. Zeig ihn einem anderen Kind." }, 400);
    if (b.ansehen) return json({ von: pub(k), schonFreunde: ich.freunde.includes(k.id) });
    id = k.id;
  }
  const k = list.find((x) => x.id === id && x.id !== p.id);
  if (!k) return json({ error: "Dieses Kind gibt es nicht." }, 404);
  const du = await frLaden(k.id);
  const freunde = () => {
    ich.freunde = mit(ich.freunde, k.id); du.freunde = mit(du.freunde, p.id);
    ich.an = ohne(ich.an, k.id); ich.von = ohne(ich.von, k.id); du.an = ohne(du.an, p.id); du.von = ohne(du.von, p.id);
  };
  switch (b.aktion) {
    case "link":
      if (ich.freunde.includes(k.id)) break;
      if (ich.freunde.length >= FR_MAX || du.freunde.length >= FR_MAX) return json({ error: "Einer von euch hat schon sehr viele Freunde." }, 400);
      freunde(); break;
    case "anfragen": {
      if (!admin && !ich.von.includes(k.id) && !(await bekannteIds(p)).has(k.id)) return json({ error: "Anfragen gehen nur an Kinder, mit denen du schon ein Freundschaftsquiz gespielt hast. Sonst zeig deinen Freundes-Link." }, 403);
      if (!k.aktiv) return json({ error: "Dieses Kind ist gerade nicht dabei." }, 400);
      if (ich.freunde.includes(k.id)) break;
      if (ich.von.includes(k.id)) { freunde(); break; }                 // hat mich schon angefragt → gleich Freunde
      if (ich.freunde.length >= FR_MAX) return json({ error: "Du hast schon sehr viele Freunde." }, 400);
      if (ich.an.length >= FR_MAX_OFFEN) return json({ error: "Du hast schon viele offene Anfragen. Warte, bis sie angenommen werden." }, 400);
      ich.an = mit(ich.an, k.id); du.von = mit(du.von, p.id);
      break;
    }
    case "annehmen":
      if (!ich.von.includes(k.id)) return json({ error: "Diese Anfrage gibt es nicht mehr." }, 400);
      if (ich.freunde.length >= FR_MAX) return json({ error: "Du hast schon sehr viele Freunde." }, 400);
      freunde(); break;
    case "ablehnen": ich.von = ohne(ich.von, k.id); du.an = ohne(du.an, p.id); break;
    case "zurueckziehen": ich.an = ohne(ich.an, k.id); du.von = ohne(du.von, p.id); break;
    case "entfernen": ich.freunde = ohne(ich.freunde, k.id); du.freunde = ohne(du.freunde, p.id); break;
    default: return json({ error: "Unbekannte Aktion." }, 400);
  }
  await frSpeichern(p.id, ich); await frSpeichern(k.id, du);
  return freundesliste(new Request(req.url), p, list, admin);
}
/* Beim Löschen eines Profils: aus allen Freundeslisten nehmen */
async function frAufraeumen(id) {
  const ich = await frLaden(id);
  for (const a of new Set([...ich.freunde, ...ich.an, ...ich.von])) {
    const r = await frLaden(a);
    r.freunde = ohne(r.freunde, id); r.an = ohne(r.an, id); r.von = ohne(r.von, id);
    await frSpeichern(a, r);
  }
  if (ich.link) await store().delete(flKey(ich.link));
  await store().delete(frKey(id));
}

/* Übersicht für Admin und Eltern: geschaffte Quizze aller Schulstufen zusammen (jedes Quiz einmal),
   stufen = [{ stufe, geschafft }] für die aktuelle Stufe und jede andere, in der schon etwas geschafft ist */
async function summary(p) {
  const recs = await Promise.all(STUFEN.map((n) => store().get("p/" + p.id + (n === p.stufe ? "" : ".s" + n) + ".json", { type: "json" })));
  const stufen = [];
  let geschafft = 0, versucht = 0, updatedAt = null;
  recs.forEach((rec, i) => {
    let g = 0;
    for (const [k, v] of Object.entries(rec?.data || {})) if (k.startsWith("q.")) { versucht++; if (v?.passed) g++; }
    geschafft += g;
    if (g || STUFEN[i] === p.stufe) stufen.push({ stufe: STUFEN[i], geschafft: g });
    if (rec?.updatedAt && (!updatedAt || rec.updatedAt > updatedAt)) updatedAt = rec.updatedAt;
  });
  return { geschafft, versucht, stufen, updatedAt };
}

/* ---------- Kinder: Zugang mit persönlichem Schlüssel ---------- */
async function kid(req, rest) {
  const tok = (req.headers.get("x-lern-token") || "").trim();
  if (tok.length < 20 || tok.length > 64) { await sleep(400); return json({ error: "Dieser Link ist ungültig." }, 401); }
  const list = await loadProfile();
  if (!list.length) return json({ error: "Die Lernlandkarte zieht gerade auf ihre neue Adresse um. Bitte in ein paar Minuten noch einmal öffnen." }, 503);
  const th = h(tok);
  const p = list.find((x) => timingSafeEqual(h(x.token), th));
  if (!p) { await sleep(600); return json({ error: "Dieser Link ist ungültig oder wurde ersetzt." }, 401); }
  if (!p.aktiv) return json({ error: "Dieser Link ist gerade gesperrt." }, 403);
  if (rest === "" && req.method === "GET") return json({ profil: pub(p) });
  if (rest === "" && req.method === "PATCH") {
    const b = await req.json();
    if (b.avatar !== undefined) p.avatar = cleanAvatar(b.avatar);
    if (b.stufe !== undefined) await wechsleStufe(p, cleanStufe(b.stufe));
    await saveProfile(list);
    return json({ profil: pub(p) });
  }
  if (rest === "/fortschritt") return progress(req, p);
  if (rest === "/freunde" || rest.startsWith("/freunde/")) {
    // Einladen auf der Plattform nur an Freunde
    const fr = rest.endsWith("/einladen") ? await freundIds(p) : null;
    return freunde(req, p, rest.slice(8), fr ? list.filter((x) => fr.has(x.id)) : list);
  }
  if (rest === "/freundesliste") return freundesliste(req, p, list, false);
  if (rest === "/freundeslink" || rest === "/freundeslink/qr") return freundeslinkRoute(req, p, rest.slice(13));
  if (rest === "/online" && req.method === "POST") {
    await store().setJSON(onKey(p.id), { t: new Date().toISOString() });
    const fr = [...(await freundIds(p))];
    const [rec, ...on] = await Promise.all([store().get(fqListKey(p.id), { type: "json" }), ...fr.map(zuletzt)]);
    const { seit } = await req.json().catch(() => ({})), einl = rec?.einl || null;
    return json({ freundeOnline: fr.filter((id, i) => istOnline(on[i])), einladung: einl,
      ...(typeof seit === "string" && einl && einl > seit ? { quizze: await fqListe(p) } : {}) });
  }
  if (rest === "/kinder" && req.method === "GET") return json(await andereKinder(list, p, await freundIds(p)));
  return json({ error: "Unbekannt." }, 404);
}

/* ---------- Freundschaftsquiz ----------
   fq/<CODE>.json : { code, titel, stufe, fach, thema, von:{id,name,avatar}, createdAt, fragen:[…], erg:[{id,name,avatar,richtig,n,ms,at}],
                      eingeladen:[{id,von,at}] (direkt auf der Plattform eingeladene Kinder, von = Name) }
   fq-p/<id>.json : { codes:[…], gut:{ n, tag, h }, einl }  (einl = Zeitpunkt der letzten Einladung, für den Hinweis in der App;
                    codes = die Quizze, die ein Kind erstellt oder mitgespielt hat;
                    gut = geschaffte Freundschaftsquiz für den Rang: n gesamt, h davon am letzten Tag) */
const FQ_ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const FQ_CODE = /^[A-Z0-9]{6}$/;
const FQ_TAGE = 60;
const txt = (v, max) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);
const fqKey = (c) => "fq/" + c + ".json";
const fqListKey = (id) => "fq-p/" + id + ".json";

function cleanFragen(list) {
  if (!Array.isArray(list) || list.length < 3 || list.length > 20) throw new Error("Ein Freundschaftsquiz braucht 3 bis 20 Fragen.");
  return list.map((f) => {
    const q = { q: txt(f?.q, 500) };
    if (!q.q) throw new Error("Eine Frage ist leer.");
    if (f.e) q.e = txt(f.e, 600);
    if (Array.isArray(f.opts)) {
      const opts = f.opts.slice(0, 6).map((o) => ({ t: txt(o?.t, 200), ok: !!o?.ok }));
      if (opts.length < 2 || opts.filter((o) => o.ok).length !== 1) throw new Error("Eine Frage hat keine eindeutige Lösung.");
      q.opts = opts;
    } else {
      q.n = txt(f?.n, 30);
      if (!q.n) throw new Error("Eine Frage hat keine Lösung.");
      if (f.dec) q.dec = true;
      if (f.u) q.u = txt(f.u, 20);
    }
    return q;
  });
}
async function fqMerk(id, code, einl) {
  const rec = (await store().get(fqListKey(id), { type: "json" })) || { codes: [] };
  rec.codes = [code, ...rec.codes.filter((c) => c !== code)].slice(0, 30);
  if (einl) rec.einl = einl;
  await store().setJSON(fqListKey(id), rec);
}
const fqGeschafft = (e) => e.richtig >= Math.ceil(e.n * 0.8);   // wie passFor() in der App
/* Geschaffte Freundschaftsquiz für den Rang. Beim ersten Mal aus den gespeicherten Quizzen gezählt. */
function fqPlus(gut, at) {
  const tag = tagWien(at), h = gut.tag === tag ? gut.h : 0;
  return h >= FQ_PRO_TAG ? gut : { n: gut.n + 1, tag, h: h + 1 };
}
async function fqGut(id) {
  const rec = await store().get(fqListKey(id), { type: "json" });
  let gut = rec?.gut || { n: 0 };
  if (!rec || rec.gut) return gut;
  const quizze = await Promise.all(rec.codes.map((c) => store().get(fqKey(c), { type: "json" })));
  quizze.map((q) => q?.erg?.find((e) => e.id === id && fqGeschafft(e))?.at).filter(Boolean).sort().forEach((at) => { gut = fqPlus(gut, at); });
  await store().setJSON(fqListKey(id), { ...rec, gut });
  return gut;
}
function fqAbgelaufen(q) { return Date.now() - Date.parse(q.createdAt) > FQ_TAGE * 864e5; }
/* Reihenfolge: mehr richtig, dann schneller (auf ganze Sekunden, wie angezeigt). Gleich viele richtig und gleiche Zeit = gleicher Platz. */
const fqSek = (e) => Math.round(e.ms / 1000);
function fqRangliste(q) {
  return [...q.erg].sort((a, b) => b.richtig - a.richtig || fqSek(a) - fqSek(b) || a.at.localeCompare(b.at));
}
function fqPlatz(q, e) { return 1 + q.erg.filter((x) => x.richtig > e.richtig || (x.richtig === e.richtig && fqSek(x) < fqSek(e))).length; }
function fqKurz(q, p) {
  const r = fqRangliste(q), mein = q.erg.find((e) => e.id === p.id), ein = !mein && (q.eingeladen || []).find((e) => e.id === p.id);
  return { code: q.code, titel: q.titel, stufe: q.stufe, fach: q.fach, n: q.fragen.length, von: q.von, createdAt: q.createdAt,
    mitspieler: q.erg.length, gespielt: !!mein, platz: mein ? fqPlatz(q, mein) : null, fuehrend: r[0] ? { name: r[0].name, richtig: r[0].richtig } : null,
    eingeladenVon: (ein && ein.von) || null, eingeladenAm: (ein && ein.at) || null };
}

async function fqListe(p) {
  const rec = (await store().get(fqListKey(p.id), { type: "json" })) || { codes: [] };
  const out = [];
  for (const c of rec.codes) {
    const q = await store().get(fqKey(c), { type: "json" });
    if (q && !fqAbgelaufen(q)) out.push(fqKurz(q, p));
  }
  return out;
}

async function freunde(req, p, rest, alle) {
  if (rest === "") {
    if (req.method === "GET") return json(await fqListe(p));
    if (req.method === "POST") {
      const text = await req.text();
      if (text.length > MAX_BYTES) return json({ error: "Zu viele Daten." }, 413);
      const b = JSON.parse(text);
      const stufe = Number(b.stufe);
      if (!STUFEN.includes(stufe)) throw new Error("Diese Schulstufe gibt es noch nicht.");
      let code = "";
      for (let i = 0; i < 6; i++) {
        code = Array.from(randomBytes(6), (x) => FQ_ABC[x % FQ_ABC.length]).join("");
        if (!(await store().get(fqKey(code)))) break;
      }
      const q = { code, titel: txt(b.titel, 120) || "Freundschaftsquiz", stufe, fach: txt(b.fach, 40), thema: txt(b.thema, 40),
        von: pub(p), createdAt: new Date().toISOString(), fragen: cleanFragen(b.fragen), erg: [] };
      await store().setJSON(fqKey(code), q);
      await fqMerk(p.id, code);
      return json({ code }, 201);
    }
    return json({ error: "Unbekannte Aktion." }, 405);
  }
  const m = rest.match(/^\/([A-Za-z0-9]{6})(\/ergebnis|\/einladen)?$/);
  if (!m) return json({ error: "Unbekannt." }, 404);
  const code = m[1].toUpperCase();
  if (!FQ_CODE.test(code)) return json({ error: "Unbekannt." }, 404);
  const q = await store().get(fqKey(code), { type: "json" });
  if (!q || fqAbgelaufen(q)) { await sleep(300); return json({ error: "Dieses Freundschaftsquiz gibt es nicht (mehr). Prüfe den Code." }, 404); }
  const antwort = () => ({ ...fqKurz(q, p), thema: q.thema, fragen: q.fragen, ich: p.id,
    eingeladen: (q.eingeladen || []).map((e) => e.id), mitgespielt: q.erg.map((e) => e.id),
    rangliste: fqRangliste(q).map((e) => ({ name: e.name, avatar: e.avatar, richtig: e.richtig, n: e.n, ms: e.ms, ich: e.id === p.id })) });
  if (!m[2] && req.method === "GET") return json(antwort());
  if (m[2] === "/einladen" && req.method === "POST") {
    const b = await req.json();
    const ids = [...new Set(Array.isArray(b.an) ? b.an.map(String) : [])].slice(0, 50);
    const ziel = ids.map((id) => alle.find((x) => x.id === id && x.aktiv && x.id !== p.id)).filter(Boolean);
    if (!ziel.length) return json({ error: "Bitte mindestens ein Kind auswählen." }, 400);
    q.eingeladen = q.eingeladen || [];
    const neu = [], at = new Date().toISOString();
    for (const k of ziel) {
      if (q.eingeladen.some((e) => e.id === k.id) || q.erg.some((e) => e.id === k.id)) continue;
      if (q.eingeladen.length >= 200) break;
      q.eingeladen.push({ id: k.id, von: p.name, at });
      neu.push(k.id);
    }
    // Erst das Quiz speichern, dann den Kindern melden: sonst holt eine offene App die Einladung zu früh ab
    await store().setJSON(fqKey(code), q);
    for (const id of neu) await fqMerk(id, code, at);
    await fqMerk(p.id, code);
    return json({ ...antwort(), neu: neu.length });
  }
  if (m[2] === "/ergebnis" && req.method === "POST") {
    const b = await req.json();
    const n = q.fragen.length;
    const richtig = Math.max(0, Math.min(n, Math.floor(Number(b.richtig) || 0)));
    const ms = Math.max(0, Math.min(24 * 3600e3, Math.floor(Number(b.ms) || 0)));
    let gezaehlt = false;   // zählt dieses Ergebnis für den Rang?
    if (!q.erg.some((e) => e.id === p.id)) {
      if (q.erg.length >= 100) return json({ error: "Bei diesem Quiz machen schon sehr viele mit." }, 400);
      const gut = await fqGut(p.id);   // vor dem Eintragen, sonst zählt dieses Quiz beim ersten Mal doppelt
      const e = { id: p.id, name: p.name, avatar: p.avatar, richtig, n, ms, at: new Date().toISOString() };
      q.erg.push(e);
      await store().setJSON(fqKey(code), q);
      if (fqGeschafft(e)) {
        gezaehlt = fqPlus(gut, e.at) !== gut;
        const rec = (await store().get(fqListKey(p.id), { type: "json" })) || { codes: [] };
        await store().setJSON(fqListKey(p.id), { ...rec, gut: fqPlus(gut, e.at) });
      }
    }
    await fqMerk(p.id, code);
    return json({ ...antwort(), gezaehlt, rangStand: await rangSicher(p) });
  }
  return json({ error: "Unbekannte Aktion." }, 405);
}

/* ---------- Eltern: Familien-Konto ----------
   Eltern melden sich mit ihrer E-Mail an (Anmelde-Link per Mail, kein Passwort) und verwalten ihre Kinder.
   e/<fid>.json   : { id, email, createdAt, lastLogin, einwilligung:{at,version}, gesperrt, sitzungen:[hash…] }   fid = Hash der E-Mail
   l/<hash>.json  : { email, exp }            Anmelde-Link (30 Minuten, nur einmal gültig)
   s/<hash>.json  : { fid, exp }              Sitzung im Browser der Eltern (180 Tage), Header "x-eltern-token"
   v/<CODE>.json  : { id, exp }               Verbindungs-Code vom Admin, um ein bestehendes Kind ins Familien-Konto zu holen (7 Tage)
   rl/…           : Zähler gegen zu viele Mails
   Kinder einer Familie: Einträge in profile.json mit familie = fid.
   Erwachsene, die selbst lernen: e/<fid>.json → erwachsene:[{ id, name, createdAt, ab18 }] (ab18 = Zeitpunkt der Bestätigung „mindestens 18“).
   Sie haben keinen persönlichen Link, der Zugang ist die Anmeldung im Familien-Konto. Kinder sehen sie nirgends.
   k/<id>.<kurs>.json : Fortschritt eines Erwachsenen in einem Kurs */
const EINWILLIGUNG = "2026-12-27";   // Fassung des Textes beim Häkchen in /eltern/
const MAX_KINDER = 5, MAX_ERWACHSENE = 4;
const LINK_MIN = 30, SITZUNG_TAGE = 180, CODE_TAGE = 7;
const hex = (s) => h(s).toString("hex");
const fidVon = (email) => hex("eltern:" + email).slice(0, 32);
const FID = /^[a-f0-9]{32}$/;
const famKey = (fid) => "e/" + fid + ".json";

function cleanEmail(v) {
  const s = String(v ?? "").trim().toLowerCase();
  if (s.length > 120 || !/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/.test(s)) throw new Error("Bitte eine gültige E-Mail-Adresse eingeben.");
  return s;
}
function mailBereit() {
  return !!(process.env.MAIL_SMTP_HOST && process.env.MAIL_SMTP_USER && process.env.MAIL_SMTP_PASS);
}
async function sendeMail(an, betreff, text, html) {
  const { default: nodemailer } = await import("nodemailer");
  const port = Number(process.env.MAIL_SMTP_PORT) || 587;
  const t = nodemailer.createTransport({
    host: process.env.MAIL_SMTP_HOST, port, secure: port === 465,
    auth: { user: process.env.MAIL_SMTP_USER, pass: process.env.MAIL_SMTP_PASS },
  });
  // Absender-Adresse ist immer das Postfach (MAIL_SMTP_USER); MAIL_ABSENDER liefert nur den angezeigten Namen,
  // z. B. „Lernlandkarte <lernlandkarte@beimir.at>“ oder einfach „Lernlandkarte“.
  const adresse = String(process.env.MAIL_SMTP_USER).trim();
  const name = String(process.env.MAIL_ABSENDER || "").replace(/<[^>]*>/g, "").replace(/["“”„]/g, "").trim();
  await t.sendMail({ from: { name: name && !name.includes("@") ? name : "Lernlandkarte", address: adresse }, envelope: { from: adresse, to: an }, to: an, subject: betreff, text, html });
}
/* Höchstens 3 Mails pro Adresse und Stunde, 200 Mails insgesamt pro Stunde */
async function mailErlaubt(email) {
  const s = store(), jetzt = Date.now(), stunde = Math.floor(jetzt / 3600e3);
  const gk = "rl/alle-" + stunde + ".json", g = (await s.get(gk, { type: "json" })) || { n: 0 };
  if (g.n >= 200) return false;
  const ek = "rl/" + fidVon(email) + ".json", e = (await s.get(ek, { type: "json" })) || { t: [] };
  e.t = e.t.filter((x) => jetzt - x < 3600e3);
  if (e.t.length >= 3) return false;
  e.t.push(jetzt); g.n++;
  await s.setJSON(ek, e); await s.setJSON(gk, g);
  return true;
}
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");

async function loescheKind(list, p) {
  const rest = list.filter((x) => x !== p);
  await saveProfile(rest);
  const s = store();
  await s.delete("p/" + p.id + ".json");
  for (const n of STUFEN) await s.delete("p/" + p.id + ".s" + n + ".json");
  await s.delete(fqListKey(p.id));
  await s.delete(rgKey(p.id));
  await frAufraeumen(p.id);
  await s.delete(onKey(p.id));
  return rest;
}
async function loescheFamilie(fam) {
  let list = await loadProfile();
  for (const p of list.filter((x) => x.familie === fam.id)) list = await loescheKind(list, p);
  const s = store();
  for (const e of fam.erwachsene || []) await loescheKurse(e.id);
  for (const sh of fam.sitzungen || []) await s.delete("s/" + sh + ".json");
  await s.delete("rl/" + fam.id + ".json");
  await s.delete(famKey(fam.id));
}
const kindFuerEltern = async (req, p) => ({ ...pub(p), aktiv: p.aktiv, createdAt: p.createdAt, link: linkFor(req, p), ...(await summary(p)) });

/* ---------- Erwachsene im Familien-Konto ---------- */
const kursKey = (id, kurs) => "k/" + id + "." + kurs + ".json";
const loescheKurse = (id) => Promise.all(KURSE.map((k) => store().delete(kursKey(id, k))));
/* { id, name, kurse: { <kurs>: { geschafft, updatedAt } } }, nur begonnene Kurse */
async function erwachsenerMitKursen(e) {
  const recs = await Promise.all(KURSE.map((k) => store().get(kursKey(e.id, k), { type: "json" })));
  const kurse = {};
  recs.forEach((r, i) => {
    if (r) kurse[KURSE[i]] = { geschafft: Object.entries(r.data || {}).filter(([k, v]) => k.startsWith("q.") && v?.passed).length, updatedAt: r.updatedAt };
  });
  return { id: e.id, name: e.name, kurse };
}
async function erwachsene(req, fam, rest) {
  const s = store(), liste = fam.erwachsene || [];
  if (rest === "" && req.method === "POST") {
    if (liste.length >= MAX_ERWACHSENE) return json({ error: "Pro Konto gehen höchstens " + MAX_ERWACHSENE + " Erwachsene." }, 400);
    const b = await req.json(), name = cleanName(b.name);
    if (b.ab18 !== true) throw new Error("Bitte bestätigen, dass du mindestens 18 Jahre alt bist.");
    const jetzt = new Date().toISOString();
    const e = { id: "e-" + randomBytes(8).toString("hex"), name, createdAt: jetzt, ab18: jetzt };
    fam.erwachsene = [...liste, e];
    await s.setJSON(famKey(fam.id), fam);
    return json(await erwachsenerMitKursen(e), 201);
  }
  const m = rest.match(/^\/(e-[a-f0-9]{16})(?:\/kurs\/([a-z0-9-]{2,40}))?$/);
  const e = m && liste.find((x) => x.id === m[1]);
  if (!e || (m[2] && !KURSE.includes(m[2]))) return json({ error: "Nicht gefunden." }, 404);
  if (m[2]) return ablage(req, kursKey(e.id, m[2]));
  if (req.method === "PATCH") {
    e.name = cleanName((await req.json()).name);
    await s.setJSON(famKey(fam.id), fam);
    return json(await erwachsenerMitKursen(e));
  }
  if (req.method === "DELETE") {
    fam.erwachsene = liste.filter((x) => x !== e);
    await s.setJSON(famKey(fam.id), fam);
    await loescheKurse(e.id);
    return json({ ok: true });
  }
  return json({ error: "Unbekannte Aktion." }, 405);
}

async function eltern(req, rest) {
  const s = store();
  // Anmelde-Link anfordern (neues oder bestehendes Konto). Antwort ist immer gleich, damit niemand herausfinden kann, wer ein Konto hat.
  if (rest === "/anmelden" && req.method === "POST") {
    const b = await req.json();
    const email = cleanEmail(b.email);
    if (!b.einwilligung) throw new Error("Bitte bestätigen, dass du mindestens 18 Jahre alt bist, und den Datenschutz-Hinweisen zustimmen.");
    if (!mailBereit()) return json({ error: "Die Anmeldung ist noch nicht eingerichtet. Bitte später noch einmal versuchen." }, 503);
    const fam = await s.get(famKey(fidVon(email)), { type: "json" });
    if (fam?.gesperrt || !(await mailErlaubt(email))) { await sleep(300); return json({ ok: true }); }
    const tok = newToken();
    await s.setJSON("l/" + hex(tok) + ".json", { email, exp: Date.now() + LINK_MIN * 60e3 });
    const link = new URL(req.url).origin + "/eltern/#l=" + tok;
    const text = "Hallo!\n\nMit diesem Link meldest du dich bei der Lernlandkarte an" + (fam ? "" : " und legst dein Familien-Konto an") + ":\n\n" + link +
      "\n\nDer Link gilt " + LINK_MIN + " Minuten und funktioniert nur einmal.\nWenn du das nicht angefordert hast, kannst du diese Mail einfach löschen.\n\nLiebe Grüße\nDie Lernlandkarte";
    const html = '<div style="font-family:system-ui,sans-serif;font-size:16px;line-height:1.5;color:#1E1B3A"><p>Hallo!</p><p>Mit diesem Knopf meldest du dich bei der Lernlandkarte an' + (fam ? "" : " und legst dein Familien-Konto an") + ':</p>' +
      '<p><a href="' + esc(link) + '" style="display:inline-block;background:#F6C744;color:#1E1B3A;font-weight:700;padding:12px 20px;border-radius:10px;text-decoration:none">Bei der Lernlandkarte anmelden</a></p>' +
      '<p style="color:#5C5878;font-size:14px">Der Link gilt ' + LINK_MIN + ' Minuten und funktioniert nur einmal. Wenn du das nicht angefordert hast, kannst du diese Mail einfach löschen.</p><p>Liebe Grüße<br>Die Lernlandkarte</p></div>';
    try { await sendeMail(email, "Dein Anmelde-Link für die Lernlandkarte", text, html); }
    catch (e) { console.error("Mail", e?.message); return json({ error: "Die Mail konnte gerade nicht verschickt werden. Bitte später noch einmal versuchen." }, 502); }
    return json({ ok: true });
  }
  // Klick auf den Link in der Mail: Konto anlegen (falls neu) und Sitzung starten
  if (rest === "/bestaetigen" && req.method === "POST") {
    const b = await req.json();
    const tok = String(b.token || "");
    const lk = "l/" + hex(tok) + ".json", l = tok.length >= 20 && tok.length <= 64 ? await s.get(lk, { type: "json" }) : null;
    if (!l || l.exp < Date.now()) { if (l) await s.delete(lk); await sleep(400); return json({ error: "Dieser Anmelde-Link ist abgelaufen oder wurde schon benutzt. Bitte einen neuen anfordern." }, 401); }
    await s.delete(lk);
    const fid = fidVon(l.email), jetzt = new Date().toISOString();
    const fam = (await s.get(famKey(fid), { type: "json" })) || { id: fid, email: l.email, createdAt: jetzt, einwilligung: { at: jetzt, version: EINWILLIGUNG }, gesperrt: false, sitzungen: [] };
    if (fam.gesperrt) return json({ error: "Dieses Konto ist gesperrt." }, 403);
    const st = newToken(), sh = hex(st);
    await s.setJSON("s/" + sh + ".json", { fid, exp: Date.now() + SITZUNG_TAGE * 864e5 });
    const alt = (fam.sitzungen || []).slice(-9);
    for (const x of (fam.sitzungen || []).slice(0, -9)) await s.delete("s/" + x + ".json");
    fam.sitzungen = [...alt, sh]; fam.lastLogin = jetzt;
    await s.setJSON(famKey(fid), fam);
    return json({ sitzung: st, email: fam.email });
  }
  // Ab hier nur mit Sitzung
  const st = (req.headers.get("x-eltern-token") || "").trim();
  const sk = "s/" + hex(st) + ".json", sitz = st.length >= 20 && st.length <= 64 ? await s.get(sk, { type: "json" }) : null;
  if (!sitz || sitz.exp < Date.now()) { if (sitz) await s.delete(sk); return json({ error: "Bitte neu anmelden." }, 401); }
  const fam = await s.get(famKey(sitz.fid), { type: "json" });
  if (!fam || fam.gesperrt) { await s.delete(sk); return json({ error: fam ? "Dieses Konto ist gesperrt." : "Bitte neu anmelden." }, 401); }
  const list = await loadProfile();
  const meine = list.filter((x) => x.familie === fam.id).sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));

  if (rest === "/ich" && req.method === "GET") {
    return json({ email: fam.email, createdAt: fam.createdAt, maxKinder: MAX_KINDER, kinder: await Promise.all(meine.map((p) => kindFuerEltern(req, p))),
      maxErwachsene: MAX_ERWACHSENE, erwachsene: await Promise.all((fam.erwachsene || []).map(erwachsenerMitKursen)) });
  }
  if (rest === "/erwachsene" || rest.startsWith("/erwachsene/")) return erwachsene(req, fam, rest.slice(11));
  if (rest === "/abmelden" && req.method === "POST") {
    await s.delete(sk);
    fam.sitzungen = (fam.sitzungen || []).filter((x) => x !== hex(st));
    await s.setJSON(famKey(fam.id), fam);
    return json({ ok: true });
  }
  if (rest === "/ich" && req.method === "DELETE") {
    await loescheFamilie(fam);
    return json({ ok: true });
  }
  if (rest === "/export" && req.method === "GET") {
    const kinder = [];
    for (const p of meine) {
      const fortschritt = {};
      for (const n of STUFEN) { const r = await s.get("p/" + p.id + ".s" + n + ".json", { type: "json" }); if (r) fortschritt["stufe" + n] = r; }
      fortschritt.aktuell = await s.get("p/" + p.id + ".json", { type: "json" });
      fortschritt.rang = (await rangSicher(p))?.rang;
      kinder.push({ profil: { ...pub(p), aktiv: p.aktiv, createdAt: p.createdAt }, fortschritt });
    }
    const erw = await Promise.all((fam.erwachsene || []).map(async (e) => ({ profil: e,
      kurse: Object.fromEntries((await Promise.all(KURSE.map(async (k) => [k, await s.get(kursKey(e.id, k), { type: "json" })]))).filter(([, r]) => r)) })));
    return json({ erstellt: new Date().toISOString(), konto: { email: fam.email, createdAt: fam.createdAt, lastLogin: fam.lastLogin, einwilligung: fam.einwilligung }, kinder, erwachsene: erw },
      200, { "content-disposition": 'attachment; filename="lernlandkarte-daten.json"' });
  }
  if (rest === "/kinder" && req.method === "POST") {
    if (meine.length >= MAX_KINDER) return json({ error: "Pro Familie gehen höchstens " + MAX_KINDER + " Kinder." }, 400);
    if (list.length >= MAX_PROFILE) return json({ error: "Gerade können keine neuen Kinder angelegt werden. Bitte später noch einmal versuchen." }, 503);
    const b = await req.json();
    const name = cleanName(b.name);
    const p = { id: makeId(name, list), name, stufe: cleanStufe(b.stufe), avatar: cleanAvatar(b.avatar), token: newToken(), aktiv: true, familie: fam.id, createdAt: new Date().toISOString() };
    list.push(p);
    await saveProfile(list);
    return json(await kindFuerEltern(req, p), 201);
  }
  if (rest === "/verbinden" && req.method === "POST") {
    const b = await req.json();
    const code = String(b.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    const vk = "v/" + code + ".json", v = /^[A-Z0-9]{8}$/.test(code) ? await s.get(vk, { type: "json" }) : null;
    if (!v || v.exp < Date.now()) { await sleep(500); return json({ error: "Dieser Code stimmt nicht oder ist abgelaufen." }, 400); }
    const p = list.find((x) => x.id === v.id);
    if (!p) return json({ error: "Dieses Kind gibt es nicht mehr." }, 404);
    if (p.familie && p.familie !== fam.id) return json({ error: "Dieses Kind gehört schon zu einem anderen Familien-Konto." }, 409);
    if (!p.familie && meine.length >= MAX_KINDER) return json({ error: "Pro Familie gehen höchstens " + MAX_KINDER + " Kinder." }, 400);
    p.familie = fam.id;
    await saveProfile(list);
    await s.delete(vk);
    return json(await kindFuerEltern(req, p));
  }
  const m = rest.match(/^\/kinder\/([^/]+)(\/qr)?$/);
  if (m) {
    const p = meine.find((x) => x.id === m[1]);
    if (!p) return json({ error: "Kind nicht gefunden." }, 404);
    if (m[2] && req.method === "GET") {
      const svg = await QRCode.toString(linkFor(req, p), { type: "svg", errorCorrectionLevel: "M", margin: 2, color: { dark: "#1E1B3A", light: "#FFFFFF" } });
      return new Response(svg, { headers: { "content-type": "image/svg+xml", "cache-control": "no-store" } });
    }
    if (!m[2] && req.method === "PATCH") {
      const b = await req.json();
      if (b.name !== undefined) p.name = cleanName(b.name);
      if (b.stufe !== undefined) await wechsleStufe(p, cleanStufe(b.stufe));
      if (b.avatar !== undefined) p.avatar = cleanAvatar(b.avatar);
      if (b.aktiv !== undefined) p.aktiv = !!b.aktiv;
      if (b.neuerLink) p.token = newToken();
      await saveProfile(list);
      return json(await kindFuerEltern(req, p));
    }
    if (!m[2] && req.method === "DELETE") { await loescheKind(list, p); return json({ ok: true }); }
  }
  return json({ error: "Unbekannte Aktion." }, 405);
}

/* ---------- Admin ---------- */
async function admin(req, path) {
  const denied = await checkAuth(req);
  if (denied) return denied;
  const list = await loadProfile();

  if (path === "status" && req.method === "GET") return json({ profile: list.length, leer: !list.length });
  if (path === "export" && req.method === "GET") return json(await exportAlles());

  if (path === "profile") {
    if (req.method === "GET") {
      const out = await Promise.all(list.map(async (p) => {
        const t = await zuletzt(p.id);
        return { ...pub(p), aktiv: p.aktiv, createdAt: p.createdAt, familie: !!p.familie, link: linkFor(req, p), ...(await summary(p)), online: istOnline(t), zuletztOnline: t };
      }));
      return json(out);
    }
    if (req.method === "POST") {
      if (list.length >= MAX_PROFILE) return json({ error: "Zu viele Profile." }, 400);
      const b = await req.json();
      const name = cleanName(b.name);
      const p = { id: makeId(name, list), name, stufe: cleanStufe(b.stufe), avatar: cleanAvatar(b.avatar), token: newToken(), aktiv: true, createdAt: new Date().toISOString() };
      list.push(p);
      await saveProfile(list);
      return json({ ...pub(p), aktiv: true, link: linkFor(req, p) }, 201);
    }
    return json({ error: "Unbekannte Aktion." }, 405);
  }

  if (path === "familien" && req.method === "GET") {
    const { blobs } = await store().list({ prefix: "e/" });
    const fams = (await Promise.all(blobs.map((b) => store().get(b.key, { type: "json" })))).filter(Boolean);
    return json(fams.map((f) => ({ id: f.id, email: f.email, createdAt: f.createdAt, lastLogin: f.lastLogin || null, gesperrt: !!f.gesperrt,
      kinder: list.filter((p) => p.familie === f.id).map((p) => p.name), erwachsene: (f.erwachsene || []).length })).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))));
  }
  const fm = path.match(/^familien\/([a-f0-9]{32})$/);
  if (fm) {
    const f = await store().get(famKey(fm[1]), { type: "json" });
    if (!f) return json({ error: "Familie nicht gefunden." }, 404);
    if (req.method === "PATCH") {
      const b = await req.json();
      f.gesperrt = !!b.gesperrt;
      // Gesperrte Familie: Eltern können sich nicht mehr anmelden, die Links der Kinder sind gesperrt
      for (const p of list) if (p.familie === f.id) p.aktiv = !f.gesperrt;
      if (f.gesperrt) { for (const sh of f.sitzungen || []) await store().delete("s/" + sh + ".json"); f.sitzungen = []; }
      await saveProfile(list);
      await store().setJSON(famKey(f.id), f);
      return json({ ok: true, gesperrt: f.gesperrt });
    }
    if (req.method === "DELETE") { await loescheFamilie(f); return json({ ok: true }); }
    return json({ error: "Unbekannte Aktion." }, 405);
  }

  const m = path.match(/^profile\/([^/]+)(\/fortschritt|\/qr|\/kinder|\/verbinden|\/freundesliste|\/freunde(?:\/.*)?)?$/);
  if (!m || !ID.test(m[1])) return json({ error: "Unbekannt." }, 404);
  const p = list.find((x) => x.id === m[1]);
  if (!p) return json({ error: "Profil nicht gefunden." }, 404);

  if (m[2] === "/fortschritt") return progress(req, p);
  if (m[2] === "/freundesliste") return freundesliste(req, p, list, true);
  if (m[2] && m[2].startsWith("/freunde")) return freunde(req, p, m[2].slice(8), list);
  if (m[2] === "/kinder" && req.method === "GET") return json(await andereKinder(list, p));
  // Verbindungs-Code: damit Eltern ein bestehendes Kind in ihr Familien-Konto holen
  if (m[2] === "/verbinden" && req.method === "POST") {
    if (p.familie) return json({ error: "Dieses Kind gehört schon zu einem Familien-Konto." }, 409);
    const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const code = Array.from(randomBytes(8), (x) => abc[x % abc.length]).join("");
    const exp = Date.now() + CODE_TAGE * 864e5;
    await store().setJSON("v/" + code + ".json", { id: p.id, exp });
    return json({ code, bis: new Date(exp).toISOString() });
  }
  if (m[2] === "/qr") {
    const svg = await QRCode.toString(linkFor(req, p), { type: "svg", errorCorrectionLevel: "M", margin: 2, color: { dark: "#1E1B3A", light: "#FFFFFF" } });
    return new Response(svg, { headers: { "content-type": "image/svg+xml", "cache-control": "no-store" } });
  }
  if (req.method === "GET") return json({ ...pub(p), aktiv: p.aktiv });
  if (req.method === "PATCH") {
    const b = await req.json();
    if (b.name !== undefined) p.name = cleanName(b.name);
    if (b.stufe !== undefined) await wechsleStufe(p, cleanStufe(b.stufe));
    if (b.avatar !== undefined) p.avatar = cleanAvatar(b.avatar);
    if (b.aktiv !== undefined) p.aktiv = !!b.aktiv;
    if (b.neuerLink) p.token = newToken();
    await saveProfile(list);
    return json({ ...pub(p), aktiv: p.aktiv, link: linkFor(req, p) });
  }
  if (req.method === "DELETE") { await loescheKind(list, p); return json({ ok: true }); }
  return json({ error: "Unbekannte Aktion." }, 405);
}

export default async (req) => {
  const path = new URL(req.url).pathname.replace(/^\/api\/lernen\/?/, "").replace(/\/$/, "");
  try {
    if (path === "me" || path.startsWith("me/")) return await kid(req, path.slice(2));
    if (path === "eltern" || path.startsWith("eltern/")) return await eltern(req, path.slice(6));
    return await admin(req, path);
  } catch (e) {
    return json({ error: e?.message || "Fehler." }, 400);
  }
};

export const config = { path: "/api/lernen/*" };
