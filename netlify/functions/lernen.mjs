// Die Lernlandkarte ist auf eine eigene Netlify-Seite umgezogen (lernlandkarte-at.netlify.app, Ordner lernlandkarte/).
// Hier bleibt nur der Export der alten Daten (Speicher "lernen") für den Umzug und als Sicherung:
//   GET /api/lernen/export   (Admin-Passwort oder API-Schlüssel) → { stand, eintraege: { <schlüssel>: <inhalt> } }
// Die neue Seite holt sich damit alles einmalig (Admin → „Daten von Printer Brothers übernehmen“).
import { getStore } from "@netlify/blobs";
import { checkAuth, json } from "../lib/shop.mjs";

export default async (req) => {
  const path = new URL(req.url).pathname.replace(/^\/api\/lernen\/?/, "").replace(/\/$/, "");
  if (path !== "export" || req.method !== "GET") {
    return json({ error: "Die Lernlandkarte ist umgezogen: https://lernlandkarte-at.netlify.app" }, 410);
  }
  const denied = await checkAuth(req);
  if (denied) return denied;
  const s = getStore({ name: "lernen", consistency: "strong" }), { blobs } = await s.list();
  const eintraege = {};
  for (const b of blobs) eintraege[b.key] = await s.get(b.key, { type: "json" });
  return json({ stand: new Date().toISOString(), eintraege });
};

export const config = { path: "/api/lernen/*" };
