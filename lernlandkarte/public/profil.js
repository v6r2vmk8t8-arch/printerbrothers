/* Lernlandkarte – „Mein Profil“: Klick auf den Avatar oben links oder auf „8. Schulstufe · ändern“ daneben.
   Das Kind wählt Figur, Farbe und Schulstufe (PATCH /api/lernen/me). Der Name bleibt (nur im Admin änderbar).
   In der Admin-Ansicht (/?p=<id>) geht dasselbe über PATCH /api/lernen/profile/<id>.
   Fortschritt gehört zur Schulstufe: Beim Wechsel legt der Server den bisherigen beiseite und holt ihn beim
   Zurückwechseln wieder. Nicht in der Admin-Ansicht (dort ändert man das Profil im Admin-Bereich).
   „Meine Freunde“ öffnet die Freundesliste aus freunde.js (Anfragen annehmen, Freunde verwalten). */
(function () {
  'use strict';
  if (!window.LERN_ZUGANG || !window.LERN_AVATAR) return;
  var ADMIN = !!LERN_ZUGANG.admin;   // Admin-Ansicht (/?p=<id>): speichert über die Admin-Schnittstelle

  var css = document.createElement('style');
  css.textContent =
    '#av{cursor:pointer}#av:focus-visible{outline:3px solid var(--gold);outline-offset:6px}' +
    '#av .avedit{position:absolute;right:-2px;bottom:-2px;z-index:2;width:28%;height:28%;min-width:22px;min-height:22px;border-radius:50%;display:grid;place-items:center;' +
    'background:var(--gold);color:var(--on-c);box-shadow:0 0 0 3px var(--bg)}' +
    '#av .avedit svg{width:60%;height:60%;box-shadow:none;border-radius:0}' +
    '.eyebrow.mitknopf{opacity:1;margin:0 0 4px}.eyebrow.mitknopf::before,.eyebrow.mitknopf::after{content:none!important}' +
    '.stufbtn{font-family:inherit;font-size:.9rem;font-weight:700;line-height:1.2;letter-spacing:0;text-transform:none;text-shadow:none;display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:6px 14px;' +
    'border:1px solid var(--line);border-radius:999px;background:var(--surface);color:var(--ink);cursor:pointer;white-space:nowrap}' +
    '.stufbtn:hover{border-color:var(--gold)}.stufbtn:focus-visible{outline:3px solid var(--gold);outline-offset:2px}' +
    '.stufbtn .aend{text-decoration:underline;text-underline-offset:3px}.stufbtn svg{width:15px;height:15px;flex:none}' +
    '@media (max-width:360px){.stufbtn{font-size:.8rem;padding:6px 11px;gap:5px}}' +
    '.pdlg{border:1px solid var(--line);border-radius:20px;background:var(--surface);color:var(--ink);padding:0;width:min(560px,calc(100vw - 24px));max-height:calc(100dvh - 24px);box-shadow:0 20px 60px rgba(0,0,0,.5)}' +
    '.pdlg::backdrop{background:rgba(5,4,20,.6);backdrop-filter:blur(3px)}' +
    '.pdlg form{display:flex;flex-direction:column;gap:16px;padding:20px}' +
    '.pdlg h2{margin:0;font-family:var(--magic);font-size:1.35rem}' +
    '.pdlg .phead{display:flex;align-items:center;gap:14px}' +
    '.pdlg .pvor{width:72px;height:72px;flex:none}.pdlg .pvor svg{width:100%;height:100%;border-radius:50%}' +
    '.pdlg fieldset{border:0;margin:0;padding:0}' +
    '.pdlg legend{font-weight:700;margin-bottom:8px}' +
    '.pdlg .pfig{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}' +
    '.pdlg .pfarb{display:flex;flex-wrap:wrap;gap:8px}' +
    '.pdlg label.pw{position:relative;cursor:pointer;display:block}' +
    '.pdlg label.pw input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}' +
    '.pdlg .pfig .k{display:block;border:2px solid var(--line);border-radius:14px;padding:4px;text-align:center;font-size:.78rem;color:var(--muted)}' +
    '.pdlg .pfig .k svg{display:block;width:100%;height:auto;aspect-ratio:1;border-radius:50%}' +
    '.pdlg .pfarb .k{display:block;width:32px;height:32px;border-radius:50%;border:3px solid var(--surface);box-shadow:0 0 0 2px var(--line)}' +
    '.pdlg input:checked+.k{border-color:var(--gold);color:var(--ink)}' +
    '.pdlg .pfarb input:checked+.k{box-shadow:0 0 0 3px var(--gold)}' +
    '.pdlg input:focus-visible+.k{outline:3px solid var(--gold);outline-offset:2px}' +
    '.pdlg select{font:inherit;width:100%;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink)}' +
    '.pdlg .hinweis{margin:6px 0 0;font-size:.88rem;color:var(--muted)}' +
    '.pdlg .perr{margin:0;color:var(--bad);font-weight:600}' +
    '.pdlg .pknopf{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end}' +
    '@media (max-width:420px){.pdlg form{padding:16px;gap:14px}.pdlg .pfig{gap:6px}.pdlg .pfig .k{font-size:.7rem;padding:3px}}';
  document.head.appendChild(css);

  var av = document.getElementById('av');
  var EDIT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>';
  function zeichneKopf() {
    var a = PROFIL.avatar || {};
    av.innerHTML = LERN_AVATAR(a.figur, a.farbe) + '<span class="avedit">' + EDIT + '</span>';
  }
  av.setAttribute('role', 'button');
  av.setAttribute('tabindex', '0');
  av.setAttribute('aria-label', 'Mein Profil: Figur, Farbe und Schulstufe ändern');
  av.title = 'Figur, Farbe und Schulstufe ändern';
  zeichneKopf();

  /* Zeile über dem Titel: „8. Schulstufe · ändern“ öffnet dasselbe Fenster, gleich bei der Schulstufe */
  var zeile = document.getElementById('eyebrow'), stufBtn = document.createElement('button');
  stufBtn.type = 'button';
  stufBtn.className = 'stufbtn';
  stufBtn.innerHTML = '<span>' + LERN_STUFE.titel + ' · <span class="aend">ändern</span></span>' + EDIT;
  zeile.textContent = '';
  zeile.classList.add('mitknopf');
  zeile.appendChild(stufBtn);

  function e(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var stufen = Object.keys(LERN_STUFEN).map(Number).filter(function (n) { return LERN_STUFEN[n].bereit; }).sort(function (a, b) { return a - b; });

  var dlg = document.createElement('dialog');
  dlg.className = 'pdlg';
  dlg.setAttribute('aria-labelledby', 'pdlgT');
  document.body.appendChild(dlg);
  var wahl = null, busy = false, ausloeser = av;

  function baue() {
    var h = '<form method="dialog"><div class="phead"><div class="pvor" id="pvor"></div><div><h2 id="pdlgT">Mein Profil</h2><p class="hinweis" style="margin:2px 0 0">' + e(PROFIL.name) + '</p></div></div>';
    h += '<fieldset><legend>Figur</legend><div class="pfig">' + LERN_FIGUREN.map(function (f) {
      return '<label class="pw"><input type="radio" name="figur" value="' + f.id + '"' + (f.id === wahl.figur ? ' checked' : '') + '><span class="k">' + LERN_AVATAR(f.id, wahl.farbe) + e(f.name) + '</span></label>';
    }).join('') + '</div></fieldset>';
    h += '<fieldset><legend>Farbe</legend><div class="pfarb">' + LERN_FARBEN.map(function (f) {
      return '<label class="pw" title="' + e(f.name) + '"><input type="radio" name="farbe" value="' + f.id + '" aria-label="' + e(f.name) + '"' + (f.id === wahl.farbe ? ' checked' : '') + '><span class="k" style="background:' + f.hex + '"></span></label>';
    }).join('') + '</div></fieldset>';
    h += '<fieldset><legend><label for="pstufe">Schulstufe</label></legend><select id="pstufe">' + stufen.map(function (n) {
      var s = LERN_STUFEN[n];
      return '<option value="' + n + '"' + (n === wahl.stufe ? ' selected' : '') + '>' + e(s.titel + ' (' + s.klasse.split(' ').slice(0, 2).join(' ') + ' ' + (n <= 4 ? 'VS' : 'MS/AHS') + ')') + '</option>';
    }).join('') + '</select><p class="hinweis" id="phin"></p></fieldset>';
    if (window.FQ && FQ.freunde) {
      var n = FQ.anfragen ? FQ.anfragen() : 0;
      h += '<fieldset><legend>Freunde</legend><p class="hinweis" style="margin:0 0 8px">' + (n ? (n === 1 ? 'Ein Kind möchte' : n + ' Kinder möchten') + ' mit dir befreundet sein.' : 'Deine Freunde kannst du ins Freundschaftsquiz einladen.') + '</p>' +
        '<button class="go ghost" type="button" data-p="freunde">Meine Freunde' + (n ? ' <span class="frzahl">' + n + '</span>' : '') + '</button></fieldset>';
    }
    h += '<p class="perr" id="perr" role="alert" hidden></p>';
    h += '<div class="pknopf"><button class="go ghost" type="button" data-p="abbrechen">Abbrechen</button><button class="go" type="button" data-p="speichern">Speichern</button></div></form>';
    dlg.innerHTML = h;
    vorschau();
  }
  function vorschau() {
    dlg.querySelector('#pvor').innerHTML = LERN_AVATAR(wahl.figur, wahl.farbe);
    dlg.querySelectorAll('.pfig label.pw').forEach(function (l) {
      var f = l.querySelector('input').value;
      l.querySelector('.k svg').outerHTML = LERN_AVATAR(f, wahl.farbe);
    });
    dlg.querySelector('#phin').textContent = wahl.stufe !== PROFIL.stufe
      ? 'Die Lernlandkarte wechselt zur ' + LERN_STUFEN[wahl.stufe].titel + '. Dein bisheriger Fortschritt bleibt gespeichert und ist wieder da, wenn du zurückwechselst. Dein Rang und deine Serie laufen weiter.'
      : '';
  }
  function oeffne(von) {
    ausloeser = von;
    var a = PROFIL.avatar || {};
    wahl = { figur: a.figur || LERN_FIGUREN[0].id, farbe: a.farbe || LERN_FARBEN[0].id, stufe: PROFIL.stufe };
    busy = false;
    baue();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    if (von === stufBtn) {
      var feld = dlg.querySelector('#pstufe');
      feld.focus({ preventScroll: true });
      feld.closest('fieldset').scrollIntoView({ block: 'center' });
    }
  }
  function schliesse() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); ausloeser.focus(); }
  function fehler(t) { busy = false; var p = dlg.querySelector('#perr'); p.textContent = t; p.hidden = false; knopf(false); }
  function knopf(b) { var k = dlg.querySelector('[data-p=speichern]'); k.disabled = b; k.textContent = b ? 'Speichert …' : 'Speichern'; }

  function req(url, method, body, extra) {
    var h = Object.assign({ 'content-type': 'application/json' }, LERN_ZUGANG.headers, extra || {});
    return fetch(url, { method: method, headers: h, body: JSON.stringify(body) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || 'Das hat nicht geklappt.'); return j; });
    }, function () { throw new Error('Keine Internetverbindung. Bitte später noch einmal versuchen.'); });
  }

  function speichern() {
    if (busy) return;
    var a = PROFIL.avatar || {}, neueStufe = wahl.stufe !== PROFIL.stufe;
    if (!neueStufe && wahl.figur === a.figur && wahl.farbe === a.farbe) return schliesse();
    busy = true; knopf(true); dlg.querySelector('#perr').hidden = true;
    // Vor einem Stufenwechsel den aktuellen Fortschritt sicher hochladen, damit er bei der alten Stufe bleibt
    var vorher = neueStufe ? pbLernSync.jetzt() : Promise.resolve();
    vorher.then(function () {
      return req(ADMIN ? '/api/lernen/profile/' + encodeURIComponent(PROFIL.id) : '/api/lernen/me', 'PATCH', { avatar: { figur: wahl.figur, farbe: wahl.farbe }, stufe: wahl.stufe });
    }).then(function (j) {
      j = { profil: j.profil || j };
      if (!ADMIN) { try { localStorage.setItem('lernkarte-profil', JSON.stringify(j.profil)); } catch (x) {} if (window.LK_MERKE) LK_MERKE(j.profil); }
      if (neueStufe) {
        try { localStorage.removeItem(LS + ':unsynced'); } catch (x) {}
        location.reload();
        return;
      }
      PROFIL.avatar = j.profil.avatar;
      zeichneKopf();
      schliesse();
    }).catch(function (x) { fehler(x.message || String(x)); });
  }

  av.addEventListener('click', function () { oeffne(av); });
  stufBtn.addEventListener('click', function () { oeffne(stufBtn); });
  av.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); oeffne(av); } });
  dlg.addEventListener('change', function (ev) {
    var t = ev.target;
    if (t.name === 'figur') wahl.figur = t.value;
    else if (t.name === 'farbe') wahl.farbe = t.value;
    else if (t.id === 'pstufe') wahl.stufe = Number(t.value);
    vorschau();
  });
  dlg.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-p]');
    if (b) { if (b.dataset.p === 'speichern') speichern(); else if (b.dataset.p === 'freunde') { schliesse(); FQ.freunde(); } else schliesse(); return; }
    if (ev.target === dlg) schliesse();   // Klick neben das Fenster
  });
})();
