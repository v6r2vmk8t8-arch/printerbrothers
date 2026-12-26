// Die Lernlandkarte ist auf eine eigene Netlify-Seite umgezogen (lernlandkarte-at.netlify.app, Ordner lernlandkarte/).
// VORÜBERGEHEND: Diese Datei gibt es nur noch, um die alten Daten (Speicher "lernen") hier zu löschen.
//   GET    /api/lernen/export  (Admin-Passwort oder API-Schlüssel) → Sicherung aller Einträge
//   DELETE /api/lernen/alles   (Admin-Passwort oder API-Schlüssel) → löscht alle Einträge im Speicher "lernen"
// Nach dem Löschen wird diese Datei entfernt. Die Weiterleitungen in netlify.toml bleiben.
import { getStore } from "@netlify/blobs";
import { checkAuth, json } from "../lib/shop.mjs";

export default async (req) => {
  const path = new URL(req.url).pathname.replace(/^\/api\/lernen\/?/, "").replace(/\/$/, "");
  const erlaubt = (path === "export" && req.method === "GET") || (path === "alles" && req.method === "DELETE");
  if (!erlaubt) {
    return json({ error: "Die Lernlandkarte ist umgezogen: https://lernlandkarte-at.netlify.app" }, 410);
  }
  const denied = await checkAuth(req);
  if (denied) return denied;
  const s = getStore({ name: "lernen", consistency: "strong" }), { blobs } = await s.list();
  if (path === "alles") {
    for (const b of blobs) await s.delete(b.key);
    const rest = (await s.list()).blobs.length;
    return json({ geloescht: blobs.length, uebrig: rest });
  }
  const eintraege = {};
  for (const b of blobs) eintraege[b.key] = await s.get(b.key, { type: "json" });
  return json({ stand: new Date().toISOString(), eintraege });
};

export const config = { path: "/api/lernen/*" };
