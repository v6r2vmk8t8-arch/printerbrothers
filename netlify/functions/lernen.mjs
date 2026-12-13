// Lernlandkarte: Profile (Kinder) und Fortschritt (Netlify Blobs, Speicher "lernen")
//
// Kinder (persönlicher Link /lernen/#t=<Schlüssel>, Header "x-lern-token"):
//   GET  /api/lernen/me              → { profil }
//   GET  /api/lernen/me/fortschritt  → { data, updatedAt }
//   PUT  /api/lernen/me/fortschritt  ← { ...Fortschritt }
//
// Admin (Passwort oder API-Schlüssel):
//   GET    /api/lernen/profile                  → [ profil + link + zusammenfassung ]
//   POST   /api/lernen/profile                  ← { name, stufe, avatar:{figur,farbe} }
//   GET    /api/lernen/profile/<id>             → profil
//   PATCH  /api/lernen/profile/<id>             ← { name?, stufe?, avatar?, aktiv?, neuerLink? }
//   DELETE /api/lernen/profile/<id>             (löscht auch den Fortschritt)
//   GET    /api/lernen/profile/<id>/fortschritt → { data, updatedAt }
//   PUT    /api/lernen/profile/<id>/fortschritt ← { ...Fortschritt }
//   GET    /api/lernen/profile/<id>/qr          → QR-Code (SVG) mit dem persönlichen Link
//
// Ein Link kann gesperrt (aktiv: false) oder neu erzeugt werden; der alte Link funktioniert dann nicht mehr.
import { randomBytes, timingSafeEqual, createHash } from "node:crypto";
import { getStore } from "@netlify/blobs";
import QRCode from "qrcode";
import { checkAuth, json } from "../lib/shop.mjs";

const MAX_BYTES = 200 * 1024;
const MAX_PROFILE = 200;
const KEY = /^[a-z]\.[A-Za-z0-9._-]{1,80}$/;
const ID = /^[a-z0-9-]{2,40}$/;
const STUFEN = [3, 6];                      // Schulstufen mit fertigen Inhalten (siehe public/lernen/stufen/stufen.js)
const FIGUREN = ["eule", "drache", "fuchs", "katze", "einhorn", "hase", "stern", "feuervogel"];
const FARBEN = ["violett", "blau", "tuerkis", "gruen", "gold", "orange", "rot", "rosa"];
const PROFILE_KEY = "profile.json";
const store = () => getStore({ name: "lernen", consistency: "strong" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const newToken = () => randomBytes(24).toString("base64url");
const h = (s) => createHash("sha256").update(String(s)).digest();

// Die ersten beiden Kinder (ihr bisheriger Fortschritt liegt schon unter p/marlon.json und p/nathanael.json)
const SEED = () => [
  { id: "marlon", name: "Marlon", stufe: 3, avatar: { figur: "drache", farbe: "gruen" } },
  { id: "nathanael", name: "Nathanael", stufe: 6, avatar: { figur: "eule", farbe: "blau" } },
].map((p) => ({ ...p, token: newToken(), aktiv: true, createdAt: new Date().toISOString() }));

async function loadProfile() {
  const data = await store().get(PROFILE_KEY, { type: "json" });
  if (Array.isArray(data?.list)) return data.list;
  const list = SEED();
  await saveProfile(list);
  return list;
}
const saveProfile = (list) => store().setJSON(PROFILE_KEY, { list });

const pub = (p) => ({ id: p.id, name: p.name, stufe: p.stufe, avatar: p.avatar });
const linkFor = (req, p) => new URL(req.url).origin + "/lernen/#t=" + p.token;

// Erlaubt sind nur die Einträge, die die Lernlandkarte selbst schreibt:
//   "c.<fach>.<thema>.<nr>": 1                         (abgehakte Punkte)
//   "q.<fach>.<thema>": { best, tries, passed, n }     (Quiz-Ergebnisse, n = Fragen pro Quiz)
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

async function progress(req, id) {
  const key = "p/" + id + ".json";
  if (req.method === "GET") {
    const rec = await store().get(key, { type: "json" });
    return json({ data: rec?.data ?? null, updatedAt: rec?.updatedAt ?? null });
  }
  if (req.method === "PUT") {
    const text = await req.text();
    if (text.length > MAX_BYTES) return json({ error: "Zu viele Daten." }, 413);
    const data = sanitize(JSON.parse(text));
    const updatedAt = new Date().toISOString();
    await store().setJSON(key, { data, updatedAt });
    return json({ ok: true, updatedAt });
  }
  return json({ error: "Unbekannte Aktion." }, 405);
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
  const th = h(tok);
  const p = list.find((x) => timingSafeEqual(h(x.token), th));
  if (!p) { await sleep(600); return json({ error: "Dieser Link ist ungültig oder wurde ersetzt." }, 401); }
  if (!p.aktiv) return json({ error: "Dieser Link ist gerade gesperrt." }, 403);
  if (rest === "" && req.method === "GET") return json({ profil: pub(p) });
  if (rest === "/fortschritt") return progress(req, p.id);
  return json({ error: "Unbekannt." }, 404);
}

/* ---------- Admin ---------- */
async function admin(req, path) {
  const denied = await checkAuth(req);
  if (denied) return denied;
  const list = await loadProfile();

  if (path === "profile") {
    if (req.method === "GET") {
      const out = await Promise.all(list.map(async (p) => ({ ...pub(p), aktiv: p.aktiv, createdAt: p.createdAt, link: linkFor(req, p), ...(await summary(p.id)) })));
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

  const m = path.match(/^profile\/([^/]+)(\/fortschritt|\/qr)?$/);
  if (!m || !ID.test(m[1])) return json({ error: "Unbekannt." }, 404);
  const p = list.find((x) => x.id === m[1]);
  if (!p) return json({ error: "Profil nicht gefunden." }, 404);

  if (m[2] === "/fortschritt") return progress(req, p.id);
  if (m[2] === "/qr") {
    const svg = await QRCode.toString(linkFor(req, p), { type: "svg", errorCorrectionLevel: "M", margin: 2, color: { dark: "#1E1B3A", light: "#FFFFFF" } });
    return new Response(svg, { headers: { "content-type": "image/svg+xml", "cache-control": "no-store" } });
  }
  if (req.method === "GET") return json({ ...pub(p), aktiv: p.aktiv });
  if (req.method === "PATCH") {
    const b = await req.json();
    if (b.name !== undefined) p.name = cleanName(b.name);
    if (b.stufe !== undefined) p.stufe = cleanStufe(b.stufe);
    if (b.avatar !== undefined) p.avatar = cleanAvatar(b.avatar);
    if (b.aktiv !== undefined) p.aktiv = !!b.aktiv;
    if (b.neuerLink) p.token = newToken();
    await saveProfile(list);
    return json({ ...pub(p), aktiv: p.aktiv, link: linkFor(req, p) });
  }
  if (req.method === "DELETE") {
    await saveProfile(list.filter((x) => x !== p));
    await store().delete("p/" + p.id + ".json");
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
