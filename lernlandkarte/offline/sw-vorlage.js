/* Lernlandkarte – Offline-Speicher (Service Worker).
   Vorlage: lernlandkarte/offline/sw-vorlage.js. public/sw.js wird beim Deploy daraus gebaut, nicht von Hand ändern.

   - Jede Version hat einen eigenen Speicher mit allen Dateien der Karte. Eine Seite bekommt immer alle Dateien
     aus derselben Version, nie eine Mischung aus alt und neu.
   - Neue Version: Der Browser holt sw.js bei jedem Öffnen frisch vom Server. Ist sie anders, werden nur die geänderten
     Dateien geladen. offline.js schaltet dann im passenden Moment um (nicht mitten im Quiz).
   - Nicht gespeichert werden Antworten von /api/ sowie Admin- und Eltern-Bereich. */
'use strict';
const VERSION = '__VERSION__';
const DATEIEN = {/*__DATEIEN__*/};
const NAME = 'lernlandkarte-', CACHE = NAME + VERSION, LISTE = '/__liste';

async function vorrat(name) {
  const c = await caches.open(name), r = await c.match(LISTE);
  return r ? { c, liste: await r.json() } : null;
}

async function einrichten() {
  const alt = (await Promise.all((await caches.keys()).filter((n) => n.startsWith(NAME) && n !== CACHE).map(vorrat))).filter(Boolean);
  const neu = await caches.open(CACHE), offen = Object.keys(DATEIEN);
  async function arbeiten() {
    for (let pfad; (pfad = offen.shift());) {
      let r = null;
      for (const v of alt) if (!r && v.liste[pfad] === DATEIEN[pfad]) r = await v.c.match(pfad);
      if (!r) {
        r = await fetch(pfad, { cache: 'no-cache' });
        if (!r.ok) throw new Error(pfad + ': ' + r.status);
        // Umgeleitete Antworten dürfen Browser nicht als Seite anzeigen, deshalb neu verpacken
        if (r.redirected) r = new Response(await r.blob(), { headers: r.headers });
      }
      await neu.put(pfad, r);
    }
  }
  await Promise.all(Array.from({ length: 6 }, arbeiten));
  await neu.put(LISTE, new Response(JSON.stringify(DATEIEN)));   // erst jetzt gilt der Speicher als vollständig
}
self.addEventListener('install', (e) => e.waitUntil(einrichten()));

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith(NAME) && n !== CACHE) await caches.delete(n);
  await self.clients.claim();
})()));

self.addEventListener('message', (e) => { if (e.data === 'weiter') self.skipWaiting(); });

const ausSpeicher = async (pfad) => (await caches.open(CACHE)).match(pfad, { ignoreVary: true });
const istKarte = (pfad) => pfad === '/' || pfad === '/index.html' || pfad === '/bau.html' || pfad === '/bau';

function keineVerbindung() {
  return new Response('<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Kein Internet – Lernlandkarte</title><style>:root{color-scheme:light dark}body{margin:0;min-height:100vh;min-height:100dvh;display:grid;place-items:center;padding:24px;box-sizing:border-box;' +
    'background:#0B0A22;color:#F1EEFB;font:400 1.05rem/1.5 system-ui,sans-serif;text-align:center}main{max-width:24rem}h1{font-size:1.6rem;line-height:1.2;margin:0 0 8px}p{margin:0 0 24px}' +
    'a{display:inline-block;background:#F6C744;color:#0B0A22;font-weight:700;text-decoration:none;border-radius:14px;padding:14px 22px}' +
    '.hell body{background:#F6F0E1;color:#2B2447}</style><script>try{if(localStorage.getItem("lernkarte-thema")==="light")document.documentElement.className="hell"}catch(e){}</script></head><body><main><h1>Gerade kein Internet</h1>' +
    '<p>Diese Seite braucht Internet. Lernen kannst du auf deiner Karte trotzdem.</p><a href="/?app=1">Zur Lernlandkarte</a></main></body></html>',
    { status: 503, headers: { 'content-type': 'text/html; charset=utf-8' } });
}

async function seite(req, pfad) {
  if (istKarte(pfad)) return (await ausSpeicher(pfad === '/index.html' ? '/' : pfad === '/bau' ? '/bau.html' : pfad)) || fetch(req);
  try { return await fetch(req); } catch (x) { return (await ausSpeicher(pfad)) || keineVerbindung(); }
}
async function datei(req, pfad, clientId) {
  const c = clientId ? await self.clients.get(clientId) : null;
  // Andere Seiten (Vorstellseite, Eltern, Admin) kommen frisch vom Server, also auch ihre Dateien
  if (c && !istKarte(new URL(c.url).pathname)) {
    try { return await fetch(req); } catch (x) { return (await ausSpeicher(pfad)) || Response.error(); }
  }
  const da = await ausSpeicher(pfad);
  if (da) return da;
  const r = await fetch(req);
  // Seltene Schrift-Teile (z. B. für „š“ in Namen) erst bei Bedarf dazulegen
  if (r.ok && pfad.startsWith('/fonts/')) (await caches.open(CACHE)).put(pfad, r.clone()).catch(() => {});
  return r;
}
self.addEventListener('fetch', (e) => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== self.location.origin || u.pathname.startsWith('/api/') || u.pathname === '/sw.js') return;
  e.respondWith(req.mode === 'navigate' ? seite(req, u.pathname) : datei(req, u.pathname, e.clientId));
});
