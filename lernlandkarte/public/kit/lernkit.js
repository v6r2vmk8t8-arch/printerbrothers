/* Printer Brothers – Lernlandkarte: Designsystem
   - Icon-Set (eigene SVG-Symbole, 24er-Raster, Strich 1.75, runde Enden) → ic("name")
   - Lernstoff-Ansicht (Kopf mit Fach-Icon, Inhaltsübersicht, nummerierte Abschnitte)
   - Gemeinsames CSS für Icons, Knöpfe, Lernstoff-Bausteine
   Wird VOR dem Hauptskript der Lernlandkarte geladen. Inhalte: lernstoff-<name>.js (window.LERN).
   In Lernstoff-Texten erzeugt [[name]] ein Icon, [[ok]] / [[no]] ein grünes Häkchen / rotes Kreuz. */
window.LERN = window.LERN || {};
window.LERN_UEB = window.LERN_UEB || {};   /* Übungen je Thema: <li>Aufgabe || Lösung</li>, <li class="plus"> = Profi-Aufgabe */

/* ---------- Icons ---------- */
var LK_ICONS = {
  /* Bedienung */
  "arrow-left": '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  "arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
  palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.3 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8h2.1a4.6 4.6 0 0 0 4.6-4.6C21.5 6.8 17.3 3.5 12 3.5z"/><circle cx="7.6" cy="11.6" r="1.3"/><circle cx="10.4" cy="7.6" r="1.3"/><circle cx="15.2" cy="7.9" r="1.3"/>',
  mikro: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.5 21h7"/>',
  lautsprecher: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  helldunkel: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  "book": '<path d="M12 6.6C10.4 5.2 8.2 4.5 5.5 4.5H3v14h2.5c2.7 0 4.9.7 6.5 2 1.6-1.3 3.8-2 6.5-2H21v-14h-2.5c-2.7 0-4.9.7-6.5 2.1zM12 6.6v13.9"/>',
  "play": '<circle cx="12" cy="12" r="9"/><path d="M10.2 8.6v6.8l5.6-3.4z"/>',
  "retry": '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4v4h4"/>',
  "check": '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  "cross": '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  "check-circle": '<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.8 2.8L16.2 9.6"/>',
  "cross-circle": '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  "search": '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.4-4.4"/>',
  "cloud-check": '<path d="M7 18.5h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 9.6 4.5 4.5 0 0 0 7 18.5z"/><path d="M9.6 13.8l1.9 1.9 3.4-3.4"/>',
  "cloud-off": '<path d="M9 5.3A6 6 0 0 1 17.6 10.55 4 4 0 0 1 19.8 17.4M16 18.5H7a4.5 4.5 0 0 1-.9-8.9c.1-.6.3-1.2.6-1.7M3 3l18 18"/>',
  "cloud-sync": '<path d="M7 18.5h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 9.6 4.5 4.5 0 0 0 7 18.5z"/><path d="M12 11v4.5M10 13.5l2 2 2-2"/>',
  "login": '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l4-4-4-4M14 12H4"/>',
  "clock": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  "list": '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.75" cy="6" r=".9"/><circle cx="4.75" cy="12" r=".9"/><circle cx="4.75" cy="18" r=".9"/>',
  "bookmark": '<path d="M6.5 3.5h11v17L12 16.5l-5.5 4z"/>',
  "pencil": '<path d="M4 20l1-4.5L15.4 5.1a2.1 2.1 0 0 1 3 3L8 18.5zM13.5 7l3 3"/>',
  "bulb": '<path d="M9.5 18h5M10.5 21h3M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
  "alert": '<path d="M12 4.2L2.8 19.5h18.4zM12 10v4.5M12 17.2v.1"/>',
  "star": '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
  "chevron-down": '<path d="M6 9.5l6 6 6-6"/>',
  "target": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  "flag": '<path d="M5 21V4M5 4.5h11l-2 3.5 2 3.5H5"/>',

  /* Fächer */
  "mathe": '<path d="M7 4v6M4 7h6M14 7h6M5 14.5l4 4M9 14.5l-4 4M14 16.5h6"/><circle cx="17" cy="13.6" r=".8"/><circle cx="17" cy="19.4" r=".8"/>',
  "deutsch": '<path d="M4.5 19.5l3.8-9.3L15 3.5l5.5 5.5-6.7 6.7zM4.5 19.5l5.6-5.6"/><circle cx="11.6" cy="12.4" r="1.4"/>',
  "englisch": '<path d="M4 4.5h11a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H9l-4 3v-3H4a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1z"/><path d="M16 8.5h4a1 1 0 0 1 1 1V16a1 1 0 0 1-1 1h-1v3l-4-3h-4a1 1 0 0 1-1-1v-1.5"/>',
  "geschichte": '<path d="M3 9l9-5 9 5zM5.5 9v8.5M9.8 9v8.5M14.2 9v8.5M18.5 9v8.5M4 17.5h16M3 20.5h18"/>',
  "geografie": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.4 2.6 3.7 5.6 3.7 9s-1.3 6.4-3.7 9c-2.4-2.6-3.7-5.6-3.7-9S9.6 5.6 12 3z"/>',
  "biologie": '<path d="M5 19C5 10.5 10 5 20 4c0 10-5.5 15-15 15zM5 19l8.5-8.5"/>',
  "physik": '<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="9.5" ry="3.7"/><ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(-60 12 12)"/>',
  "digital": '<path d="M8 7.5L3.5 12 8 16.5M16 7.5l4.5 4.5-4.5 4.5M13.6 4.5l-3.2 15"/>',
  "kreativ": '<path d="M12 3a9 9 0 0 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.7 1.7-1.7H16a5 5 0 0 0 5-5C21 6.2 17 3 12 3z"/><circle cx="7.4" cy="11.2" r="1"/><circle cx="9.8" cy="7.3" r="1"/><circle cx="14.4" cy="7.3" r="1"/>',
  "musik": '<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  "sachunterricht": '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8M10.5 14v-3.5M10.5 10.5c0-1.9 1.3-3.2 3.2-3.2 0 1.9-1.3 3.2-3.2 3.2zM10.5 11.6c0-1.5-1.1-2.6-2.6-2.6 0 1.5 1.1 2.6 2.6 2.6z"/>',
  "chemie": '<path d="M9.5 3.5h5M10.5 3.5v5.2L5 18.3a1.6 1.6 0 0 0 1.4 2.2h11.2a1.6 1.6 0 0 0 1.4-2.2l-5.5-9.6V3.5M7.6 14h8.8"/>',
  "latein": '<path d="M7.5 4h11a2 2 0 0 1 2 2v1.5h-4M7.5 4a2 2 0 0 0-2 2v11.5M16.5 7.5V18a2.5 2.5 0 0 1-2.5 2.5H5.5A2.5 2.5 0 0 1 3 18v-.5h8.5v.5a2.5 2.5 0 0 0 2.5 2.5M8.8 13.5l2.2-6 2.2 6M9.6 11.5h2.8"/>',
  "franzoesisch": '<path d="M12 2.5v3M10.5 5.5h3L13 10l1.6 5M10.5 5.5L11 10l-1.6 5M8 10.2h8M7 15h10M9.4 15c-.5 2.5-1.7 4.5-3.9 6h4M14.6 15c.5 2.5 1.7 4.5 3.9 6h-4M9.5 21c0-1.8 1-3 2.5-3s2.5 1.2 2.5 3"/>',
  "italienisch": '<path d="M3.5 7.5C9 4.5 15 4.5 20.5 7.5L12 21z"/><path d="M4.6 9.4c4.9-2.4 9.9-2.4 14.8 0"/><circle cx="9.6" cy="11.8" r="1.2"/><circle cx="14" cy="12.2" r="1.2"/><circle cx="11.9" cy="16" r="1.2"/>',
  "spanisch": '<path d="M12 20.5L3.2 11C5 6.2 8.2 4 12 4s7 2.2 8.8 7zM12 20.5L7.2 5.4M12 20.5V4M12 20.5l4.8-15.1M5.9 13.9c3.7-2.9 8.5-2.9 12.2 0"/>',
  "zeichnen": '<path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4zM4 7.4l8 4.6 8-4.6M12 12v9.2"/>',
  "haushalt": '<path d="M4.5 10.5h15v6a3.5 3.5 0 0 1-3.5 3.5H8a3.5 3.5 0 0 1-3.5-3.5zM2.5 12.5h2M19.5 12.5h2M3.5 10.5h17M9 7.5c-1-1.2 1-2.3 0-3.8M12.5 7.5c-1-1.2 1-2.3 0-3.8M16 7.5c-1-1.2 1-2.3 0-3.8"/>',
  "robotik": '<rect x="5" y="8" width="14" height="10.5" rx="3"/><path d="M12 8V4.5M2.8 12v3M21.2 12v3M9.5 15.5h5M8 21h8"/><circle cx="12" cy="3.5" r="1"/><circle cx="9.2" cy="12" r="1"/><circle cx="14.8" cy="12" r="1"/>',
  "lerntricks": '<path d="M9.5 18h5M10.5 21h3M12 6.5a4.8 4.8 0 0 0-2.9 8.6c.6.5.9 1.1.9 1.9h4c0-.8.3-1.4.9-1.9A4.8 4.8 0 0 0 12 6.5z"/><path d="M12 2v1.6M4.6 5.2l1.1 1.1M19.4 5.2l-1.1 1.1M2.5 11.5h1.6M19.9 11.5h1.6"/>',
  "bewegung": '<circle cx="13.5" cy="4.5" r="2"/><path d="M8 21l3-6 3 2v4M6.5 11l3.5-3.5h4l2.5 3.5 3 .5M10 7.5l1 7.5M14 7.5l-1 5"/>',
  "orga": '<path d="M9 3.5h6v3H9z"/><path d="M15 5h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h3"/><path d="M8.5 13.5l2.4 2.4 4.6-4.9"/>',

  /* Bildzeichen für Lernstoff-Texte */
  "eye": '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  "ear": '<path d="M7 9.5a5 5 0 0 1 10 0c0 2.8-2.3 3.8-3.4 5.8-.7 1.3-1.1 3.2-3.1 3.2a2.6 2.6 0 0 1-2.6-2.6"/><path d="M10 9.8a2 2 0 0 1 4 0c0 1.2-1.1 1.7-1.5 2.4"/>',
  "nose": '<path d="M12 3.5c0 4-1.8 7-3.7 9.8-1 1.5-.2 3.7 1.6 3.7.8 0 1.5-.4 2.1-1 .6.6 1.3 1 2.1 1 1.8 0 2.6-2.2 1.6-3.7C13.8 10.5 12 7.5 12 3.5z"/><path d="M10.3 14.8h.01M13.7 14.8h.01"/>',
  "mouth": '<path d="M3.5 10.5c2.6 2 5.4 3 8.5 3s5.9-1 8.5-3"/><path d="M8 12.8v1.7a4 4 0 0 0 8 0v-1.7M12 13.5v2.5"/>',
  "hand": '<path d="M8 13.5V5.8a1.4 1.4 0 0 1 2.8 0V11M10.8 10.5V4.6a1.4 1.4 0 0 1 2.8 0V11M13.6 10.6V6a1.4 1.4 0 0 1 2.8 0v8a7 7 0 0 1-7 7 6 6 0 0 1-5-2.7L3.6 15a1.4 1.4 0 0 1 2.3-1.6L8 16"/>',
  "smile": '<circle cx="12" cy="12" r="9"/><path d="M8.2 14c1 1.4 2.3 2.1 3.8 2.1s2.8-.7 3.8-2.1"/><circle cx="9" cy="9.8" r=".9"/><circle cx="15" cy="9.8" r=".9"/>',
  "frown": '<circle cx="12" cy="12" r="9"/><path d="M8.5 16.2c1-1 2.2-1.5 3.5-1.5s2.5.5 3.5 1.5"/><circle cx="9" cy="9.8" r=".9"/><circle cx="15" cy="9.8" r=".9"/>',
  "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  "rain": '<path d="M7 15h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 6.1 4.5 4.5 0 0 0 7 15z"/><path d="M8.5 18l-1 2.5M12.5 18l-1 2.5M16.5 18l-1 2.5"/>',
  "snow": '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.8 4.6L12 6.4l2.2-1.8M9.8 19.4l2.2-1.8 2.2 1.8"/>',
  "hot": '<path d="M14 14.6V5a2 2 0 0 0-4 0v9.6a4 4 0 1 0 4 0z"/><path d="M12 9.5v7.5"/>',
  "wind": '<path d="M3 9h11a2.5 2.5 0 1 0-2.5-2.5M3 13h15a2.5 2.5 0 1 1-2.5 2.5M3 17h6.5"/>',
  "cat": '<path d="M4.5 19.5V9.2L4 3.5l5 3.6h6l5-3.6-.5 5.7v10.3z"/><circle cx="9.2" cy="12.2" r=".9"/><circle cx="14.8" cy="12.2" r=".9"/><path d="M10.6 15.4l1.4.9 1.4-.9"/>',
  "ball": '<circle cx="12" cy="12" r="9"/><path d="M12 7.6l3.9 2.8-1.5 4.6H9.6l-1.5-4.6zM12 3v4.6M15.9 10.4L20.4 9M14.4 15l2.8 3.8M9.6 15l-2.8 3.8M8.1 10.4L3.6 9"/>',
  "bird": '<path d="M3.5 13c2.6 0 4-1.5 5-3.5C9.8 6.8 12 5 15 5c2 0 3.4 1.1 4 2.5l2 .6-2 1.4c0 5-4 9-9 9-3 0-5.5-1.6-6.5-4.5z"/><circle cx="15.6" cy="8" r=".8"/><path d="M9 13.2c1.6 1 3.4.9 5-.6"/>'
};
function ic(name, cls) {
  var p = LK_ICONS[name];
  if (!p) return '';
  return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + p + '</svg>';
}

/* Sprite für <use> (z. B. in der SVG-Karte) */
(function () {
  var s = '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">';
  for (var k in LK_ICONS) s += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + LK_ICONS[k] + '</symbol>';
  document.body.insertAdjacentHTML('afterbegin', s + '</svg>');
})();

/* ---------- Gemeinsames CSS ---------- */
(function () {
  var css = document.createElement('style');
  css.textContent = [
    /* Icons */
    '.ic{width:1.2em;height:1.2em;flex:none;vertical-align:-.24em;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}',
    '.ic.ok{color:var(--ok)}.ic.no{color:var(--bad)}',
    '#map .nic{color:var(--c);fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}',
    '.tile{display:inline-grid;place-items:center;width:40px;height:40px;border-radius:12px;flex:none;color:var(--c);background:color-mix(in oklab,var(--c) 13%,var(--surface));box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--c) 30%,transparent)}',
    '.tile .ic{width:22px;height:22px}',
    '.tile.lg{width:52px;height:52px;border-radius:15px}.tile.lg .ic{width:28px;height:28px}',
    /* Knöpfe mit Icons */
    '.go,.back,.btn,.res b{display:inline-flex;align-items:center;gap:.45em}',
    '.go .ic{width:1.15em;height:1.15em}',
    '.back .ic{width:1.1em;height:1.1em}',
    '.badge{display:inline-flex;align-items:center;gap:.35em}.badge .ic{width:1em;height:1em;stroke-width:2.2}',
    '.fb b{display:inline-flex;align-items:center;gap:.4em}.fb b .ic{width:1.25em;height:1.25em;stroke-width:2}',
    '.btnrow{display:flex;flex-wrap:wrap;gap:8px}',
    '.panel .head{gap:14px}',
    '.panel .head h2{flex:1;min-width:0}',
    /* Lernstoff-Kopf */
    '.lhead{display:flex;gap:16px;align-items:center;margin-top:2px}',
    '.lhead .kick{margin:0;font-size:.78rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--c)}',
    '.lhead h2{margin-top:2px}',
    '.lmeta{display:flex;flex-wrap:wrap;gap:4px 16px;margin:10px 0 0!important;font-size:.88rem;color:var(--muted)}',
    '.lmeta span{display:inline-flex;align-items:center;gap:.4em}',
    '.toc{margin-top:18px;padding:12px 14px;border-radius:12px;background:var(--surface-2);border:1px solid var(--line)}',
    '.toc>b{display:flex;align-items:center;gap:.45em;font-size:.82rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}',
    '.toc ol{list-style:none;margin:8px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:2px 14px;counter-reset:t}',
    '.toc li{counter-increment:t}',
    '.toc button{all:unset;cursor:pointer;display:flex;gap:8px;align-items:baseline;padding:6px 0;font-size:.95rem;color:var(--ink);text-decoration:underline;text-decoration-color:color-mix(in oklab,var(--c) 45%,transparent);text-decoration-thickness:1.5px;text-underline-offset:4px}',
    '.toc button::before{content:counter(t,decimal-leading-zero);font:700 .78rem var(--mono);color:var(--c)}',
    '.toc button:hover{color:var(--c)}',
    '.toc button:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:4px}',
    /* Lernstoff-Text */
    '.lern{margin-top:6px;font-size:1.03rem;line-height:1.6;counter-reset:s;overflow-wrap:break-word;hyphens:auto}',
    '.lern h4{counter-increment:s;display:flex;align-items:baseline;gap:10px;font:700 1.2rem/1.25 var(--display);margin:30px 0 8px;padding-top:16px;border-top:1px solid var(--line);color:var(--ink);scroll-margin-top:16px}',
    '.lern h4::before{content:counter(s,decimal-leading-zero);font:700 .85rem var(--mono);color:var(--c);min-width:1.6em}',
    '.lern p{margin:8px 0}',
    '.lern ul,.lern ol{margin:8px 0;padding-left:1.35em}',
    '.lern li{margin:4px 0}.lern li::marker{color:var(--c);font-weight:700}',
    '.lern b{font-weight:700}',
    '.lern .box{margin:14px 0;padding:12px 16px 12px 14px;border-radius:12px}',
    '.lern .lbl{display:flex;align-items:center;gap:.45em;font:700 .76rem var(--body);letter-spacing:.08em;text-transform:uppercase;margin-bottom:4px}',
    '.lern .lbl .ic{width:1.35em;height:1.35em}',
    '.lern .merk{background:color-mix(in oklab,var(--c) 9%,var(--surface));border:1px solid color-mix(in oklab,var(--c) 30%,var(--line));border-left:4px solid var(--c)}',
    '.lern .merk .lbl{color:var(--c)}',
    '.lern .bsp{background:var(--surface);border:1px solid var(--line)}',
    '.lern .bsp .lbl{color:var(--muted)}',
    '.lern .tipp{background:var(--surface-2);border:1px solid transparent}',
    '.lern .tipp .lbl{color:var(--ink)}',
    '.lern table{border-collapse:separate;border-spacing:0;margin:12px 0;font-size:.95rem;width:fit-content;max-width:100%;display:block;overflow-x:auto;border:1px solid var(--line);border-radius:10px}',
    '.lern th,.lern td{padding:7px 11px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line)}',
    '.lern tr:last-child>*{border-bottom:0}',
    '.lern td+td,.lern th+th,.lern th+td,.lern td+th{border-left:1px solid var(--line)}',
    '.lern th{background:color-mix(in oklab,var(--c) 10%,var(--surface));font-weight:700}',
    /* Wortgleichung (z. B. Fotosynthese) und Ketten: bricht am Handy um, echter Pfeil mit Beschriftung */
    '.lern .wgl{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 12px;margin:10px 0;padding:12px 16px;border-radius:12px;background:var(--surface-2);border:1px solid var(--line);font-weight:700;text-align:center;line-height:1.3}',
    '.lern .wgl .pf{display:inline-flex;flex-direction:column;align-items:center;color:var(--c,var(--accent));line-height:1}',
    '.lern .wgl .pf small{font-size:.74rem;font-weight:600;color:var(--muted);max-width:14em;line-height:1.2}',
    '.lern .wgl .pf i{font-style:normal;font-size:1.9rem;line-height:.9}',
    '@media (max-width:520px){.lern .wgl:not(.kette){flex-direction:column}.lern .wgl:not(.kette) .pf{gap:2px;margin:2px 0}.lern .wgl:not(.kette) .pf i{transform:rotate(90deg);margin-top:6px}}',
    '.lern .wgl.kette i{font-style:normal;color:var(--c,var(--accent));font-size:1.2rem}',
    '.lern pre.calc{font:600 1.02rem/1.45 var(--mono);background:var(--surface-2);border:1px solid var(--line);border-radius:10px;padding:10px 16px;display:inline-block;max-width:100%;overflow-x:auto;margin:8px 0;white-space:pre}',
    '.lern mark{background:color-mix(in oklab,var(--c) 22%,transparent);color:inherit;border-radius:4px;padding:0 3px}',
    '.lern .ic{color:var(--c)}.lern .ic.ok{color:var(--ok)}.lern .ic.no{color:var(--bad)}',
    '.lern td .ic.pic{width:1.5em;height:1.5em;margin-right:.35em}',
    '.lern td:has(> .ic.pic:first-child){white-space:nowrap}',
    '.lern .ic.pic{width:1.45em;height:1.45em}',
    '.lernnav{margin-top:28px;padding-top:18px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;gap:10px}',
    '.lernnav .sp{flex:1}',
    ':root{--mono:"JetBrains Mono",ui-monospace,Menlo,Consolas,monospace;--g2:#D9480F}',
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--g2:#FFA94D}}',
    ':root[data-theme="dark"]{--g2:#FFA94D}',
    '#panel[style*="c-sachunterricht"],#panel[style*="c-digital"]{--g2:#1971C2}',
    '@media (prefers-color-scheme:dark){#panel[style*="c-sachunterricht"],#panel[style*="c-digital"]{--g2:#74C0FC}}',
    ':root[data-theme="dark"] #panel[style*="c-sachunterricht"],:root[data-theme="dark"] #panel[style*="c-digital"]{--g2:#74C0FC}',
    /* Übungen */
    '.lern .ueb{background:var(--surface);border:1px solid color-mix(in oklab,var(--c) 35%,var(--line));border-top:4px solid var(--c)}',
    '.lern .ueb .lbl{color:var(--c)}.lern .ueb .lbl .sp{flex:1}',
    '.lern .allsol{all:unset;cursor:pointer;font:600 .8rem var(--body);letter-spacing:0;text-transform:none;color:var(--c);padding:3px 10px;border:1px solid color-mix(in oklab,var(--c) 40%,var(--line));border-radius:999px}',
    '.lern .allsol:hover{background:color-mix(in oklab,var(--c) 10%,transparent)}.lern .allsol:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
    '.lern .subs{display:flex;flex-wrap:wrap;gap:4px 22px;margin-top:2px}',
    '.lern .sub{display:inline-block}.lern .sub>b:first-child{color:var(--c);font-weight:700;margin-right:.15em}',
    '.lern .uhint{margin:0 0 4px;font-size:.88rem;color:var(--muted)}',
    '.lern .ueb ol{list-style:none;padding:0;margin:0;counter-reset:u}',
    '.lern .ueb li{counter-increment:u;position:relative;padding:12px 0 12px 42px;margin:0;border-top:1px dashed var(--line)}',
    '.lern .ueb li::before{content:counter(u);position:absolute;left:0;top:11px;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font:700 .8rem var(--mono);color:var(--c);background:color-mix(in oklab,var(--c) 13%,var(--surface))}',
    '.lern .ueb li.plus::before{color:#fff;background:var(--c)}',
    '.lern .ueb .tag{display:inline-flex;align-items:center;gap:.3em;margin-right:.5em;padding:0 .5em;border-radius:999px;font:700 .72rem/1.7 var(--body);letter-spacing:.04em;text-transform:uppercase;color:var(--c);background:color-mix(in oklab,var(--c) 12%,transparent);vertical-align:.1em}',
    '.lern .ueb .tag .ic{width:1.1em;height:1.1em}',
    '.lern .ueb details{margin-top:6px}',
    '.lern .ueb summary{display:inline-flex;align-items:center;gap:.35em;cursor:pointer;list-style:none;font-size:.9rem;font-weight:700;color:var(--ink);white-space:nowrap;min-height:34px;padding:4px 12px 4px 8px;border-radius:99px;border:1.5px solid color-mix(in oklab,var(--c) 45%,var(--line));background:color-mix(in oklab,var(--c) 10%,var(--surface))}',
    '.lern .ueb summary .ic{color:var(--c)}',
    '.lern .ueb summary:hover{border-color:var(--c);background:color-mix(in oklab,var(--c) 20%,var(--surface))}',
    '.lern .ueb summary::-webkit-details-marker{display:none}',
    '.lern .ueb summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
    '.lern .ueb summary .ic{width:1.1em;height:1.1em;transition:transform .15s}',
    '.lern .ueb details[open] summary .ic{transform:rotate(180deg)}',
    '.lern .ueb .s2,.lern .ueb details[open] .s1{display:none}.lern .ueb details[open] .s2{display:inline}',
    '.lern .ueb .ua{margin-top:8px;padding:8px 12px;border-left:3px solid var(--ok);border-radius:0 8px 8px 0;background:color-mix(in oklab,var(--ok) 9%,var(--surface))}',
    '.lern .achtung{background:color-mix(in oklab,var(--bad) 7%,var(--surface));border:1px solid color-mix(in oklab,var(--bad) 28%,var(--line));border-left:4px solid var(--bad)}',
    '.lern .achtung .lbl{color:var(--bad)}.lern .achtung .lbl .ic{color:var(--bad)}',
    '@media print{.lern .ueb details>*{display:block}}',
    /* Brüche */
    '.lern :is(p,li,td,th,.box):has(.frac){line-height:2.15}',
    ':is(.qtext,.opt,.fb p,.fb b,.lkfrac):has(.frac){line-height:2}',
    '.opt .frac{font-size:1em}.qtext .frac{font-size:.9em}.fml{white-space:nowrap}',
    '.frac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.08;font-size:.84em;margin:-.3em .12em 0;font-variant-numeric:lining-nums tabular-nums}',
    '.frac>span:first-child{border-bottom:1.5px solid currentColor;padding:0 .18em .05em}',
    '.frac>span:last-child{padding-top:.08em}',
    /* Grafiken */
    '.fig{margin:16px 0;padding:18px 14px 12px;border:1px solid var(--line);border-radius:12px;background:var(--surface)}',
    '.fig svg.g{display:block;width:100%;height:auto;margin:0 auto;overflow:visible}',
    '.fig figcaption{margin-top:12px;font-size:.88rem;line-height:1.45;color:var(--muted);text-align:center}',
    '.g text{font-family:var(--body);font-size:14px;fill:var(--ink)}',
    '.g .g-b{font-weight:700}.g .g-m{fill:var(--muted)}.g .g-xc{fill:var(--c)}.g .g-xc2{fill:var(--g2)}.g .g-on{fill:#fff}',
    '.g .g-xl{font-size:17px}.g .g-s13{font-size:13px}.g .g-s12{font-size:12px}.g .g-s11{font-size:11px}.g .g-mono{font-family:var(--mono)}',
    '.g-l{fill:none;stroke:var(--ink);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}',
    '.g-c{fill:none;stroke:var(--c);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.g-c2{fill:none;stroke:var(--g2);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.g-ray{fill:none;stroke:var(--g2);stroke-width:1.5;stroke-dasharray:6 5}',
    '.g-ray2{fill:none;stroke:var(--g2);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}',
    '.g-thin{stroke:var(--muted);stroke-width:1}',
    '.g-grid{fill:none;stroke:var(--line);stroke-width:1}',
    '.g-d{stroke-dasharray:6 5}',
    '.g-w2{stroke-width:2}.g-w3{stroke-width:3}.g-w4{stroke-width:4}.g-w6{stroke-width:6}',
    '.g-f{fill:color-mix(in oklab,var(--c) 55%,var(--surface))}',
    '.g-f2{fill:color-mix(in oklab,var(--g2) 55%,var(--surface))}',
    '.g-f3{fill:color-mix(in oklab,var(--ok) 55%,var(--surface))}',
    '.g-s{fill:color-mix(in oklab,var(--c) 10%,var(--surface))}',
    '.g-sf{fill:color-mix(in oklab,var(--c) 32%,var(--surface))}',
    '.g-w{fill:var(--surface)}',
    '.g-dot{fill:var(--c);stroke:none}.g-dot2{fill:var(--g2);stroke:none}.g-ink{fill:var(--ink);stroke:none}',
    '.g-hl{fill:color-mix(in oklab,var(--g2) 15%,transparent);stroke:none}',
    '.g-shade{fill:color-mix(in oklab,var(--ink) 13%,transparent);stroke:none}',
    '.g-sun{fill:#FCC419;stroke:#E67700;stroke-width:1.5}.g-sunr{stroke:#F59F00;stroke-width:2;stroke-linecap:round}',
    '.g-water{fill:color-mix(in oklab,#1C7ED6 22%,var(--surface));stroke:none}',
    '.g-land{fill:color-mix(in oklab,#2F9E44 24%,var(--surface));stroke:color-mix(in oklab,#2F9E44 60%,var(--surface));stroke-width:1.5}',
    '.g-cloud{fill:var(--surface);stroke:var(--muted);stroke-width:1.5;stroke-linejoin:round}',
    '.g-mn{fill:#D6336C}.g-ms{fill:#2F9E44}'
  ].join('\n');
  document.head.appendChild(css);
})();

/* Sprung zu einem Abschnitt (Inhaltsübersicht) */
document.addEventListener('click', function (e) {
  var t = e.target.closest && e.target.closest('[data-allsol]');
  if (t) {
    var ds = t.closest('.ueb').querySelectorAll('details'), open = [].some.call(ds, function (d) { return !d.open; });
    [].forEach.call(ds, function (d) { d.open = open; });
    t.textContent = open ? 'Lösungen ausblenden' : 'Alle Lösungen';
    return;
  }
  var j = e.target.closest && e.target.closest('[data-jump]');
  if (!j) return;
  var el = document.getElementById(j.dataset.jump);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

/* ---------- Lernstoff ---------- */
function lernKey(r, b) { return r.id + '.' + b.id; }

function lernBtn(r, b) {
  return LERN[lernKey(r, b)] ? '<button class="go ghost" type="button" data-lern="' + b.id + '">' + ic('book') + 'Lernstoff</button>' : '';
}

/* Bausteine und Platzhalter im Lernstoff-HTML aufbereiten */
/* Teilaufgaben: „Rechne: 7 · 8 ;; 6 · 9“ → a) 7 · 8   b) 6 · 9  (in Aufgabe und Lösung gleich) */
/* Brüche automatisch stapeln: „3/4“ → gestapelter Bruch, „2 1/3“ → gemischte Zahl.
   Nur im Text (nie in HTML-Tags/Attributen), nicht in <pre>-Rechenblöcken und nicht in Grafiken (<svg>).
   Ausnahmen: Taktangaben (4/4-Takt), Jahreszahlen (1900/1920), Einheiten (km/h),
   Dezimalzahlen (0,5/2) und Ketten wie 1/2/3. Formeln mit Buchstaben gezielt mit {s/t} schreiben (geht auch in Quizfragen). */
var BR_EINZEL = /(^|[^\w\/.,\u00b7-]|·)(\d{1,3})\/(\d{1,3})(?![\w\/,.]\d|[\w\/]|-Takt| ?Takt)/g;
var BR_GEMISCHT = /(^|[^\w\/.,-])(\d{1,3})(?: |&nbsp;|\u00a0)(\d{1,3})\/(\d{1,3})(?![\w\/,.]\d|[\w\/]|-Takt| ?Takt)/g;
var BR_FORMEL = /\{([^{}\/<>"=\n]{1,50})\/([^{}\/<>"=\n]{1,50})\}/g;
var BR_BUCHST = /[A-Za-zÄÖÜäöüΔπρ+−·]/;
function bruchSpan(z, n) { return '<span class="frac" role="math" aria-label="' + z + ' durch ' + n + '"><span>' + z + '</span><span>' + n + '</span></span>'; }
function bruchAuto(html) {
  var teile = String(html).split(/(<pre[\s\S]*?<\/pre>|<svg[\s\S]*?<\/svg>|<[^>]*>)/i);   // Grafiken (SVG) nie anfassen
  for (var i = 0; i < teile.length; i += 2) {
    if (!teile[i] || teile[i].indexOf('/') < 0) continue;
    teile[i] = teile[i]
      .replace(BR_FORMEL, function (m, z, n) { return BR_BUCHST.test(z + n) ? bruchSpan(z.trim(), n.trim()) : m; })
      .replace(BR_GEMISCHT, function (m, v, g, z, n) { return v + g + '\u2009' + bruchSpan(z, n); })
      .replace(BR_EINZEL, function (m, v, z, n) { return v + bruchSpan(z, n); });
  }
  // „P = Bruch“ nicht umbrechen
  return teile.join('').replace(/([A-Za-zΔρ0-9²³)]) = (<span class="frac"[^>]*><span>[^<]*<\/span><span>[^<]*<\/span><\/span>)/g, '<span class="fml">$1 = $2</span>');
}
window.bruchAuto = bruchAuto;

function subs(t, isQ) {
  if (t.indexOf(';;') < 0) return t;
  var p = t.split(';;'), head = '', m = p[0].match(/^([\s\S]*?(?:[:?]|\.(?=\s)))\s+([\s\S]+)$/);
  if (isQ && m && /[A-Za-zÄÖÜäöüß]/.test(m[1]) && !/\d\s*:$/.test(m[1])) { head = m[1] + ' '; p[0] = m[2]; }
  return head + '<span class="subs">' + p.map(function (x, i) {
    return '<span class="sub"><b>' + String.fromCharCode(97 + i) + ')</b> ' + x.trim() + '</span>';
  }).join('') + '</span>';
}

/* Zahl und Einheit nicht trennen (z. B. „7 cm“ bricht am Handy sonst um) */
var LK_UNITS = /(\d)[ \u00A0](cm²|cm³|dm²|dm³|mm²|m²|m³|km²|km\/h|mm|cm|dm|km|kg|dag|mg|ml|dl|cl|hl|min|ha|°C|Uhr|MB|GB|kB|m|g|t|l|h|s|€|ct|%|°)(?![A-Za-zÄÖÜäöüß0-9])/g;
function nbUnits(t) { return String(t).replace(LK_UNITS, '$1\u00A0$2'); }

function lernPrep(html) {
  var n = 0, toc = [];
  html = nbUnits(html)
    .replace(/<div class="fig" data-g="([a-z-]+)"(?: data-a='([^']*)')?>([\s\S]*?)<\/div>/g, function (m, g, a, cap) {
      var args = {}; try { args = a ? JSON.parse(a) : {}; } catch (e) {}
      var body = window.LG && LG[g] ? LG[g](args) : '';
      return '<figure class="fig">' + body + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>';
    })
    .replace(/<div class="ueb">([\s\S]*?)<\/div>/g, function (m, body) {
      var items = [], re = /<li( class="plus")?>([\s\S]*?)<\/li>/g, x;
      while ((x = re.exec(body))) {
        var parts = x[2].split('||'), q = subs(parts[0].trim(), 1), a = subs((parts[1] || '').trim());
        items.push('<li' + (x[1] ? ' class="plus"' : '') + '><div class="uq">' + (x[1] ? '<span class="tag">' + ic('star') + 'Profi</span>' : '') + q + '</div>' +
          (a ? '<details><summary>' + ic('chevron-down') + '<span class="s1">Lösung zeigen</span><span class="s2">Lösung ausblenden</span></summary><div class="ua">' + a + '</div></details>' : '') + '</li>');
      }
      return '<div class="box ueb"><div class="lbl">' + ic('target') + 'Üben<span class="sp"></span><button type="button" class="allsol" data-allsol>Alle Lösungen</button></div>' +
        '<p class="uhint">Erst selbst rechnen oder überlegen, dann aufklappen und vergleichen.</p><ol>' + items.join('') + '</ol></div>';
    })
    .replace(/\{(\d+) (\d+)\/(\d+)\}/g, '$1<span class="frac"><span>$2</span><span>$3</span></span>')
    .replace(/\{(\d+)\/(\d+)\}/g, '<span class="frac"><span>$1</span><span>$2</span></span>')
    // Formeln mit Buchstaben: {s/t}, {W/t}, {Δs/Δt} → gestapelt
    .replace(BR_FORMEL, function (m, z, n) {
      return BR_BUCHST.test(z + n) ? bruchSpan(z.trim(), n.trim()) : m;
    })
    .replace(/\[\[ok\]\]/g, ic('check', 'ok'))
    .replace(/\[\[no\]\]/g, ic('cross', 'no'))
    .replace(/\[\[([a-z-]+)\]\]/g, function (m, k) { return ic(k, 'pic'); })
    .replace(/<div class="merk">/g, '<div class="box merk"><span class="lbl">' + ic('bookmark') + 'Merke</span>')
    .replace(/<div class="bsp">/g, '<div class="box bsp"><span class="lbl">' + ic('pencil') + 'Beispiel</span>')
    .replace(/<div class="achtung">/g, '<div class="box achtung"><span class="lbl">' + ic('alert') + 'Achtung, häufiger Fehler</span>')
    .replace(/<div class="tipp">/g, '<div class="box tipp"><span class="lbl">' + ic('bulb') + 'Tipp</span>')
    .replace(/<h4>([\s\S]*?)<\/h4>/g, function (m, t) {
      n++; toc.push(t.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&'));
      return '<h4 id="ls-' + n + '">' + t + '</h4>';
    });
  return { html: bruchAuto(html), toc: toc };
}

function lernHtml(r, b) {
  var list = r.tb.filter(function (x) { return LERN[lernKey(r, x)]; });
  var i = list.indexOf(b), prev = list[i - 1], next = list[i + 1];
  var raw = LERN[lernKey(r, b)] || '<p>Für dieses Thema gibt es noch keinen Lernstoff.</p>';
  var ueb = LERN_UEB[lernKey(r, b)], nU = ueb ? (ueb.match(/<li[ >]/g) || []).length : 0;
  var L = lernPrep(raw + (ueb ? '<h4>Übungen</h4><div class="ueb">' + ueb + '</div>' : ''));
  var words = raw.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  var mins = Math.max(1, Math.round(words / 150));
  var h = '<button class="back" type="button" data-quit>' + ic('arrow-left') + 'Zurück zum Fach</button>';
  h += '<header class="lhead"><span class="tile lg">' + ic(r.id) + '</span><div><p class="kick">Lernstoff · ' + esc(r.name) + '</p><h2>' + esc(b.title) + '</h2></div></header>';
  h += '<p class="lmeta"><span>' + ic('clock') + 'ca. ' + mins + ' Min. Lesezeit</span><span>' + ic('list') + L.toc.length + ' Abschnitte</span>' + (nU ? '<span>' + ic('target') + nU + ' Übungen</span>' : '') + '</p>';
  if (L.toc.length > 2) {
    h += '<nav class="toc" aria-label="Inhalt"><b>' + ic('list') + 'In diesem Kapitel</b><ol>' +
      L.toc.map(function (t, k) { return '<li><button type="button" data-jump="ls-' + (k + 1) + '">' + esc(t) + '</button></li>'; }).join('') + '</ol></nav>';
  }
  h += '<div class="lern">' + L.html + '</div>';
  h += '<div class="lernnav">' + (r.orga ? '<button class="go" type="button" data-quit>' + ic('check') + 'Ausprobieren und abhaken</button>' : '<button class="go" type="button" data-start="' + b.id + '">' + ic('play') + 'Jetzt das Quiz machen</button>');
  h += '<span class="sp"></span>';
  if (prev) h += '<button class="go ghost" type="button" data-lern="' + prev.id + '">' + ic('arrow-left') + esc(prev.title) + '</button>';
  if (next) h += '<button class="go ghost" type="button" data-lern="' + next.id + '">' + esc(next.title) + ic('arrow-right') + '</button>';
  return h + '</div>';
}

/* Suche: findet auch Wörter im Lernstoff */
var lernPlain = {};
function lernHit(r, b, ql) {
  var k = lernKey(r, b);
  if (!LERN[k]) return false;
  if (lernPlain[k] === undefined) lernPlain[k] = LERN[k].replace(/\[\[[a-z-]+\]\]/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').toLowerCase();
  return lernPlain[k].indexOf(ql) >= 0;
}
