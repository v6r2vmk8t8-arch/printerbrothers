// Admin: Fortschritt der Lernlandkarten (Netlify Blobs, Speicher "lernen")
//   GET  /api/lernen/<kind>  → { data, updatedAt }   (data = null, wenn noch nichts gespeichert)
//   PUT  /api/lernen/<kind>  ← { ...Fortschritt }
//   GET  /api/lernen/avatar/<kind> → Foto (WebP)
// Nur mit Admin-Login (Passwort oder API-Schlüssel).
import { getStore } from "@netlify/blobs";
import { checkAuth, json } from "../lib/shop.mjs";
import AVATARE from "../lib/avatare.mjs";

const KINDS = ["marlon", "nathanael"];
const MAX_BYTES = 200 * 1024;
const KEY = /^[a-z]\.[A-Za-z0-9._-]{1,80}$/;
const store = () => getStore({ name: "lernen", consistency: "strong" });

// Erlaubt sind nur die Einträge, die die Lernlandkarten selbst schreiben:
//   "c.<fach>.<thema>.<nr>": 1                         (abgehakte Punkte)
//   "q.<fach>.<thema>": { best, tries, passed }        (Quiz-Ergebnisse)
function sanitize(input) {
  const out = {};
  if (!input || typeof input !== "object" || Array.isArray(input)) return out;
  for (const [k, v] of Object.entries(input).slice(0, 2000)) {
    if (!KEY.test(k)) continue;
    if (k[0] === "c" && v) out[k] = 1;
    else if (k[0] === "q" && v && typeof v === "object") {
      const n = (x) => Math.max(0, Math.min(10000, Math.floor(Number(x) || 0)));
      out[k] = { best: n(v.best), tries: n(v.tries), passed: !!v.passed };
    }
  }
  return out;
}

export default async (req) => {
  const denied = await checkAuth(req);
  if (denied) return denied;
  const kind = new URL(req.url).pathname.replace(/^\/api\/lernen\/?/, "").replace(/\/$/, "");
  const av = kind.match(/^avatar\/([a-z]+)$/);
  if (av && req.method === "GET") {
    if (!KINDS.includes(av[1])) return json({ error: "Unbekannt." }, 404);
    return new Response(Buffer.from(AVATARE[av[1]], "base64"), {
      headers: { "content-type": "image/webp", "cache-control": "private, max-age=86400" },
    });
  }
  if (!KINDS.includes(kind)) return json({ error: "Unbekannte Lernlandkarte." }, 404);
  const key = "p/" + kind + ".json";

  try {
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
  } catch (e) {
    return json({ error: e?.message || "Fehler beim Speichern." }, 400);
  }
};

export const config = { path: "/api/lernen/*" };
