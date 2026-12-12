/* Printer Brothers – Lernlandkarte: Lernstoff zum Nachlesen
   Inhalte kommen aus lernstoff-<name>.js (window.LERN, Schlüssel "<fach>.<thema>", Wert = HTML).
   Die Lernlandkarte ruft lernBtn(), lernHtml() und lernHit() auf. */
window.LERN = window.LERN || {};

(function () {
  var css = document.createElement('style');
  css.textContent = [
    '.btnrow{display:flex;flex-wrap:wrap;gap:8px}',
    '.lern{margin-top:14px;font-size:1.02rem}',
    '.lern h4{font-family:var(--display);font-size:1.12rem;margin:22px 0 6px;color:var(--ink)}',
    '.lern h4:first-child{margin-top:4px}',
    '.lern p{margin:6px 0}',
    '.lern ul,.lern ol{margin:6px 0;padding-left:1.4em}',
    '.lern li{margin:3px 0}',
    '.lern .merk{margin:12px 0;padding:10px 14px;border-radius:10px;background:var(--surface-2);border-left:4px solid var(--c,var(--accent))}',
    '.lern .merk::before{content:"Merke";display:block;font-weight:700;font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--c,var(--accent));margin-bottom:2px}',
    '.lern .bsp{margin:12px 0;padding:10px 14px;border-radius:10px;border:1px dashed var(--line)}',
    '.lern .bsp::before{content:"Beispiel";display:block;font-weight:700;font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:2px}',
    '.lern .tipp{margin:12px 0;padding:8px 12px;border-radius:10px;background:var(--surface-2);font-size:.95rem}',
    '.lern .tipp::before{content:"💡 ";}',
    '.lern table{border-collapse:collapse;margin:8px 0;font-size:.95rem;max-width:100%;display:block;overflow-x:auto}',
    '.lern th,.lern td{border:1px solid var(--line);padding:5px 9px;text-align:left;vertical-align:top}',
    '.lern th{background:var(--surface-2);font-weight:600}',
    '.lern pre.calc{font:600 1.05rem/1.35 ui-monospace,Menlo,Consolas,monospace;background:var(--surface-2);border-radius:8px;padding:8px 14px;display:inline-block;max-width:100%;overflow-x:auto;margin:6px 0;white-space:pre}',
    '.lern .ok{color:var(--ok);font-weight:600}.lern .bad{color:var(--bad);font-weight:600}',
    '.lern mark{background:color-mix(in srgb,var(--c,var(--accent)) 22%,transparent);color:inherit;border-radius:3px;padding:0 2px}',
    '.lernnav{margin-top:22px;display:flex;flex-wrap:wrap;gap:10px}',
    '.lernnav .sp{flex:1}'
  ].join('\n');
  document.head.appendChild(css);
})();

function lernKey(r, b) { return r.id + '.' + b.id; }

/* Knopf in der Themenkarte und auf der Ergebnisseite */
function lernBtn(r, b) {
  return LERN[lernKey(r, b)] ? '<button class="go ghost" type="button" data-lern="' + b.id + '">📖 Lernstoff</button>' : '';
}

/* Ansicht „Lernstoff“ */
function lernHtml(r, b) {
  var list = r.tb.filter(function (x) { return LERN[lernKey(r, x)]; });
  var i = list.indexOf(b), prev = list[i - 1], next = list[i + 1];
  var h = '<button class="back" type="button" data-quit>← Zurück zum Fach</button>';
  h += '<div class="head"><span class="swatch"></span><h2>' + esc(b.title) + '</h2></div>';
  h += '<p class="muted small" style="margin-top:4px">Lernstoff · ' + esc(r.name) + '</p>';
  h += '<div class="lern">' + (LERN[lernKey(r, b)] || '<p>Für dieses Thema gibt es noch keinen Lernstoff.</p>') + '</div>';
  h += '<div class="lernnav"><button class="go" type="button" data-start="' + b.id + '">Jetzt das Quiz machen</button>';
  h += '<span class="sp"></span>';
  if (prev) h += '<button class="go ghost" type="button" data-lern="' + prev.id + '">← ' + esc(prev.title) + '</button>';
  if (next) h += '<button class="go ghost" type="button" data-lern="' + next.id + '">' + esc(next.title) + ' →</button>';
  return h + '</div>';
}

/* Suche: findet auch Wörter im Lernstoff */
var lernPlain = {};
function lernHit(r, b, ql) {
  var k = lernKey(r, b);
  if (!LERN[k]) return false;
  if (lernPlain[k] === undefined) lernPlain[k] = LERN[k].replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').toLowerCase();
  return lernPlain[k].indexOf(ql) >= 0;
}
