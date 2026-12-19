// Lernlandkarte (eigene Netlify-Seite lernlandkarte-at.netlify.app): Profile (Kinder) und Fortschritt (Netlify Blobs, Speicher "lernen")
//
// Kinder (persönlicher Link /#t=<Schlüssel>, Header "x-lern-token"):
//   GET  /api/lernen/me              → { profil }
//   GET  /api/lernen/me/fortschritt  → { data, updatedAt }
//   PUT  /api/lernen/me/fortschritt  ← { ...Fortschritt }
//   PATCH /api/lernen/me             ← { stufe?, avatar? }  → { profil }  (Kind ändert Figur, Farbe, Schulstufe)
//
// Freundschaftsquiz (ebenfalls mit "x-lern-token"):
//   GET  /api/lernen/me/freunde                 → [ meine Freundschaftsquizze ]
//   POST /api/lernen/me/freunde                 ← { stufe, fach, thema?, titel, fragen:[…] } → { code }
//   GET  /api/lernen/me/freunde/<code>          → Quiz mit Fragen und Bestenliste
//   POST /api/lernen/me/freunde/<code>/ergebnis ← { richtig, ms }  (nur der erste Versuch zählt)
//   POST /api/lernen/me/freunde/<code>/einladen ← { an:[id,…] }  lädt andere Kinder direkt auf der Plattform ein
//   GET  /api/lernen/me/kinder                  → [ {id,name,stufe,avatar,rang} ] meine Freunde (nur sie kann man einladen), rang aus p/<id>.json
//
// Freunde (wie bei Spielen: Anfrage schicken, das andere Kind nimmt an):
//   GET  /api/lernen/me/freundesliste           → { freunde:[…], anfragen:[…] (an mich), gesendet:[…], vorschlaege:[…] }
//                                                vorschlaege = Kinder, mit denen man schon ein Freundschaftsquiz gespielt hat.
//   POST /api/lernen/me/freundesliste           ← { aktion: "anfragen"|"annehmen"|"ablehnen"|"zurueckziehen"|"entfernen", id }
//   POST /api/lernen/me/online                  → { freundeOnline:[id] }  App meldet sich alle 2 Minuten, solange sie offen ist.
//                                                Gespeichert wird nur „zuletzt aktiv“ (on/<id>.json), kein Verlauf.
//   POST /api/lernen/me/freundesliste           ← { aktion: "suchen", name } → { treffer:[…] }  nur genauer ganzer Name, höchstens 20 Suchen am Tag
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
//   GET    /api/lernen/status                   → { profile, leer }  (für den Umzug)
//   POST   /api/lernen/import                   ← { pbPasswort, ersetzen? }  holt alle Daten von printerbrothers.netlify.app
//   GET    /api/lernen/export                   → alle gespeicherten Einträge (Sicherung)
//
// Ein Link kann gesperrt (aktiv: false) oder neu erzeugt werden; der alte Link funktioniert dann nicht mehr.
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
const MAX_PROFILE = 200;
const KEY = /^[a-z]\.[A-Za-z0-9._-]{1,80}$/;
const ID = /^[a-z0-9-]{2,40}$/;
const STUFEN = [1, 2, 3, 4, 5, 6, 7, 8];                      // Schulstufen mit fertigen Inhalten (siehe public/lernen/stufen/stufen.js)
const RAENGE = ["funke", "flamme", "stern", "komet", "sonne", "galaxie"];
const RANG_AB = [0, 0.15, 0.35, 0.6, 0.85, 1];   // wie RAENGE in public/app.js
/* Anzahl der Quizze je Schulstufe (wie quizTotals() in der App, Stand 17.12.2026).
   Nur für Kinder, deren App den Rang noch nicht mitgeschickt hat. Bei neuen Themen/Quizzen hier nachziehen. */
const QUIZ_ANZAHL = { 1: 18, 2: 19, 3: 21, 4: 19, 5: 29, 6: 42, 7: 36, 8: 40 };
function rangAusDaten(data, stufe) {
  const t = QUIZ_ANZAHL[stufe]; if (!t) return null;
  let d = 0;
  for (const [k, v] of Object.entries(data || {})) if (k.startsWith("q.") && v?.passed) d++;
  d = Math.min(d, t);
  let i = 0; RANG_AB.forEach((min, k) => { if (d / t >= min && (min < 1 || d === t)) i = k; });
  return RAENGE[i];
}
const FIGUREN = ["eule", "drache", "fuchs", "katze", "einhorn", "hase", "stern", "feuervogel", "loewe", "pinguin"];
const FARBEN = ["violett", "blau", "tuerkis", "gruen", "gold", "orange", "rot", "rosa", "schwarz"];
const PROFILE_KEY = "profile.json";
const ALTE_SEITE = "https://printerbrothers.netlify.app";      // bisherige Adresse (Umzug der Daten)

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
//   "q.<fach>.<thema>": { best, tries, passed, n }     (Quiz-Ergebnisse, n = Fragen pro Quiz)
//   "t.tag": { d, ok, s, b, n, r }                      (Aufgabe des Tages: letzter Tag, richtig?, Serie, längste Serie, Tage gesamt, davon richtig)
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
    }
    else if (k === "t.tag" && v && typeof v === "object" && /^\d{4}-\d{2}-\d{2}$/.test(v.d)) {
      const n = (x) => Math.max(0, Math.min(100000, Math.floor(Number(x) || 0)));
      out[k] = { d: v.d, ok: !!v.ok, s: n(v.s), b: n(v.b), n: n(v.n), r: n(v.r) };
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
  const key = "p/" + p.id + ".json";
  if (req.method === "GET") {
    const rec = await store().get(key, { type: "json" });
    return json({ data: rec?.data ?? null, updatedAt: rec?.updatedAt ?? null, rang: rec?.rang ?? null });
  }
  if (req.method === "PUT") {
    // Eine noch offene Seite der vorigen Schulstufe darf den Fortschritt der neuen nicht überschreiben
    const st = req.headers.get("x-lern-stufe");
    if (st && Number(st) !== p.stufe) return json({ error: "Die Schulstufe wurde geändert. Bitte die Seite neu laden.", stufe: p.stufe }, 409);
    const text = await req.text();
    if (text.length > MAX_BYTES) return json({ error: "Zu viele Daten." }, 413);
    const data = sanitize(JSON.parse(text));
    const updatedAt = new Date().toISOString();
    // Rang (rechnet die App aus, weil nur sie die Zahl der Quizze kennt) – für die Einladeliste im Freundschaftsquiz
    const rang = RAENGE.includes(req.headers.get("x-lern-rang")) ? req.headers.get("x-lern-rang") : undefined;
    await store().setJSON(key, rang ? { data, updatedAt, rang } : { data, updatedAt });
    return json({ ok: true, updatedAt });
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
  for (const q of quizze) {
    if (!q) continue;
    if (q.von?.id) ids.add(q.von.id);
    for (const e of q.erg || []) ids.add(e.id);
    for (const e of q.eingeladen || []) ids.add(e.id);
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
// Rang: wie ihn die App zuletzt geschickt hat; sonst aus dem gespeicherten Fortschritt geschätzt; ohne Fortschritt „Funke“
async function mitRang(kinder) {
  const raenge = await Promise.all(kinder.map((x) => store().get("p/" + x.id + ".json", { type: "json" })
    .then((r) => r ? (r.rang || rangAusDaten(r.data, x.stufe)) : "funke", () => null)));
  const on = await Promise.all(kinder.map((x) => zuletzt(x.id)));
  return kinder.map((x, i) => ({ ...pub(x), rang: raenge[i], online: istOnline(on[i]) }));
}

/* ---------- Freunde ----------
   fr/<id>.json : { freunde:[id], an:[id] (Anfragen, die ich geschickt habe), von:[id] (Anfragen an mich) }
   Finden: Kinder, mit denen man schon ein Freundschaftsquiz gespielt hat (Vorschläge), oder Namenssuche (Wunsch Matthias
   19.12.): nur der ganze Name genau richtig (Groß/Klein egal), keine Teil-Treffer, höchstens 20 Suchen am Tag, damit man
   nicht einfach Namen durchprobieren kann. Erst nach dem Annehmen sind beide Freunde. */
const FR_MAX = 200, FR_MAX_OFFEN = 30, FR_SUCHEN_TAG = 20;
const nameNorm = (v) => String(v ?? "").normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim();
const frKey = (id) => "fr/" + id + ".json";
async function frLaden(id) {
  const r = (await store().get(frKey(id), { type: "json" })) || {};
  return { freunde: r.freunde || [], an: r.an || [], von: r.von || [], ...(r.suche ? { suche: r.suche } : {}) };
}
const frSpeichern = (id, r) => store().setJSON(frKey(id), r);
const ohne = (arr, id) => arr.filter((x) => x !== id);
const mit = (arr, id) => (arr.includes(id) ? arr : [...arr, id]);
async function freundIds(p) { return new Set((await frLaden(p.id)).freunde); }

async function freundesliste(req, p, list, admin) {
  const ich = await frLaden(p.id);
  const aktiv = (id) => list.find((x) => x.id === id && x.aktiv && x.id !== p.id);
  if (req.method === "GET") {
    const kennt = admin ? new Set(list.map((x) => x.id)) : await bekannteIds(p);
    const vergeben = new Set([...ich.freunde, ...ich.an, ...ich.von, p.id]);
    const nimm = (ids) => ids.map(aktiv).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name, "de"));
    return json({
      freunde: await mitRang(nimm(ich.freunde)),
      anfragen: nimm(ich.von).map(pub),
      gesendet: nimm(ich.an).map(pub),
      vorschlaege: (await mitRang(nimm([...kennt].filter((id) => !vergeben.has(id))))).slice(0, 60),
    });
  }
  if (req.method !== "POST") return json({ error: "Unbekannte Aktion." }, 405);
  const b = await req.json();
  if (b.aktion === "suchen") {
    const name = nameNorm(b.name);
    if (name.length < 2) return json({ error: "Bitte den ganzen Namen eingeben." }, 400);
    const tag = new Date().toISOString().slice(0, 10);
    if (!admin) {
      const su = ich.suche?.tag === tag ? ich.suche : { tag, n: 0 };
      if (su.n >= FR_SUCHEN_TAG) return json({ error: "Für heute hast du genug gesucht. Morgen geht es wieder." }, 429);
      ich.suche = { tag, n: su.n + 1 };
      await frSpeichern(p.id, ich);
    }
    const treffer = list.filter((x) => x.aktiv && x.id !== p.id && nameNorm(x.name) === name).slice(0, 5).map((x) => ({
      ...pub(x), status: ich.freunde.includes(x.id) ? "freund" : ich.an.includes(x.id) ? "gesendet" : ich.von.includes(x.id) ? "anfrage" : "" }));
    return json({ treffer });
  }
  const id = String(b.id || "");
  const k = list.find((x) => x.id === id && x.id !== p.id);
  if (!k) return json({ error: "Dieses Kind gibt es nicht." }, 404);
  const du = await frLaden(k.id);
  const freunde = () => {
    ich.freunde = mit(ich.freunde, k.id); du.freunde = mit(du.freunde, p.id);
    ich.an = ohne(ich.an, k.id); ich.von = ohne(ich.von, k.id); du.an = ohne(du.an, p.id); du.von = ohne(du.von, p.id);
  };
  switch (b.aktion) {
    case "anfragen": {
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
  await store().delete(frKey(id));
}

async function summary(id) {
  const rec = await store().get("p/" + id + ".json", { type: "json" });
  const d = rec?.data || {};
  let geschafft = 0, versucht = 0;
  for (const [k, v] of Object.entries(d)) if (k[0] === "q") { versucht++; if (v?.passed) geschafft++; }
  return { geschafft, versucht, updatedAt: rec?.updatedAt ?? null };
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
  if (rest === "/online" && req.method === "POST") {
    await store().setJSON(onKey(p.id), { t: new Date().toISOString() });
    const fr = [...(await freundIds(p))];
    const on = await Promise.all(fr.map(zuletzt));
    return json({ freundeOnline: fr.filter((id, i) => istOnline(on[i])) });
  }
  if (rest === "/kinder" && req.method === "GET") return json(await andereKinder(list, p, await freundIds(p)));
  return json({ error: "Unbekannt." }, 404);
}

/* ---------- Freundschaftsquiz ----------
   fq/<CODE>.json : { code, titel, stufe, fach, thema, von:{id,name,avatar}, createdAt, fragen:[…], erg:[{id,name,avatar,richtig,n,ms,at}],
                      eingeladen:[{id,von,at}] (direkt auf der Plattform eingeladene Kinder, von = Name) }
   fq-p/<id>.json : { codes:[…] }  (die Quizze, die ein Kind erstellt oder mitgespielt hat) */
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
async function fqMerk(id, code) {
  const rec = (await store().get(fqListKey(id), { type: "json" })) || { codes: [] };
  rec.codes = [code, ...rec.codes.filter((c) => c !== code)].slice(0, 30);
  await store().setJSON(fqListKey(id), rec);
}
function fqAbgelaufen(q) { return Date.now() - Date.parse(q.createdAt) > FQ_TAGE * 864e5; }
/* Reihenfolge: mehr richtig, dann schneller (auf ganze Sekunden, wie angezeigt). Gleich viele richtig und gleiche Zeit = gleicher Platz. */
const fqSek = (e) => Math.round(e.ms / 1000);
function fqRangliste(q) {
  return [...q.erg].sort((a, b) => b.richtig - a.richtig || fqSek(a) - fqSek(b) || a.at.localeCompare(b.at));
}
function fqPlatz(q, e) { return 1 + q.erg.filter((x) => x.richtig > e.richtig || (x.richtig === e.richtig && fqSek(x) < fqSek(e))).length; }
function fqKurz(q, p) {
  const r = fqRangliste(q), mein = q.erg.find((e) => e.id === p.id);
  return { code: q.code, titel: q.titel, stufe: q.stufe, fach: q.fach, n: q.fragen.length, von: q.von, createdAt: q.createdAt,
    mitspieler: q.erg.length, gespielt: !!mein, platz: mein ? fqPlatz(q, mein) : null, fuehrend: r[0] ? { name: r[0].name, richtig: r[0].richtig } : null,
    eingeladenVon: (!mein && (q.eingeladen || []).find((e) => e.id === p.id)?.von) || null };
}

async function freunde(req, p, rest, alle) {
  if (rest === "") {
    if (req.method === "GET") {
      const rec = (await store().get(fqListKey(p.id), { type: "json" })) || { codes: [] };
      const out = [];
      for (const c of rec.codes) {
        const q = await store().get(fqKey(c), { type: "json" });
        if (q && !fqAbgelaufen(q)) out.push(fqKurz(q, p));
      }
      return json(out);
    }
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
    let neu = 0;
    for (const k of ziel) {
      if (q.eingeladen.some((e) => e.id === k.id) || q.erg.some((e) => e.id === k.id)) continue;
      if (q.eingeladen.length >= 200) break;
      q.eingeladen.push({ id: k.id, von: p.name, at: new Date().toISOString() });
      await fqMerk(k.id, code);
      neu++;
    }
    await store().setJSON(fqKey(code), q);
    await fqMerk(p.id, code);
    return json({ ...antwort(), neu });
  }
  if (m[2] === "/ergebnis" && req.method === "POST") {
    const b = await req.json();
    const n = q.fragen.length;
    const richtig = Math.max(0, Math.min(n, Math.floor(Number(b.richtig) || 0)));
    const ms = Math.max(0, Math.min(24 * 3600e3, Math.floor(Number(b.ms) || 0)));
    if (!q.erg.some((e) => e.id === p.id)) {
      if (q.erg.length >= 100) return json({ error: "Bei diesem Quiz machen schon sehr viele mit." }, 400);
      q.erg.push({ id: p.id, name: p.name, avatar: p.avatar, richtig, n, ms, at: new Date().toISOString() });
      await store().setJSON(fqKey(code), q);
    }
    await fqMerk(p.id, code);
    return json(antwort());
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
  if (path === "import" && req.method === "POST") {
    const b = await req.json();
    if (list.length && !b.ersetzen) return json({ error: "Hier sind schon Profile gespeichert. Zum Überschreiben „ersetzen“ wählen." }, 409);
    const r = await fetch(ALTE_SEITE + "/api/lernen/export", { headers: { "x-admin-password": String(b.pbPasswort || "") } });
    const alt = await r.json().catch(() => ({}));
    if (!r.ok) return json({ error: "Printer Brothers: " + (alt.error || "Fehler " + r.status) }, 400);
    if (!alt.eintraege || !alt.eintraege[PROFILE_KEY]) return json({ error: "Bei Printer Brothers wurden keine Profile gefunden." }, 400);
    const s = store();
    let n = 0;
    for (const [k, v] of Object.entries(alt.eintraege)) { if (/^[A-Za-z0-9._\/-]{1,120}$/.test(k)) { await s.setJSON(k, v); n++; } }
    const neu = await loadProfile();
    return json({ ok: true, eintraege: n, profile: neu.length });
  }

  if (path === "profile") {
    if (req.method === "GET") {
      const out = await Promise.all(list.map(async (p) => {
        const t = await zuletzt(p.id);
        return { ...pub(p), aktiv: p.aktiv, createdAt: p.createdAt, link: linkFor(req, p), ...(await summary(p.id)), online: istOnline(t), zuletztOnline: t };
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

  const m = path.match(/^profile\/([^/]+)(\/fortschritt|\/qr|\/kinder|\/freundesliste|\/freunde(?:\/.*)?)?$/);
  if (!m || !ID.test(m[1])) return json({ error: "Unbekannt." }, 404);
  const p = list.find((x) => x.id === m[1]);
  if (!p) return json({ error: "Profil nicht gefunden." }, 404);

  if (m[2] === "/fortschritt") return progress(req, p);
  if (m[2] === "/freundesliste") return freundesliste(req, p, list, true);
  if (m[2] && m[2].startsWith("/freunde")) return freunde(req, p, m[2].slice(8), list);
  if (m[2] === "/kinder" && req.method === "GET") return json(await andereKinder(list, p));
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
  if (req.method === "DELETE") {
    await saveProfile(list.filter((x) => x !== p));
    await store().delete("p/" + p.id + ".json");
    await frAufraeumen(p.id);
    await store().delete(onKey(p.id));
    for (const n of STUFEN) await store().delete("p/" + p.id + ".s" + n + ".json");
    return json({ ok: true });
  }
  return json({ error: "Unbekannte Aktion." }, 405);
}

export default async (req) => {
  const path = new URL(req.url).pathname.replace(/^\/api\/lernen\/?/, "").replace(/\/$/, "");
  try {
    if (path === "me" || path.startsWith("me/")) return await kid(req, path.slice(2));
    return await admin(req, path);
  } catch (e) {
    return json({ error: e?.message || "Fehler." }, 400);
  }
};

export const config = { path: "/api/lernen/*" };
