/* Lernlandkarte – Themen (Design) wählen.
   Knopf „Thema“ oben neben Ton und Hell/Dunkel öffnet ein Fenster mit allen Themen.
   Jedes Thema zeigt ein Vorschaubild der Startseite: /themen/<id>-hell.webp und -dunkel.webp (Handy-Ansicht, 480 px breit).
   Die Wahl bleibt im Gerät (localStorage „lernkarte-look“) und gilt für App und Admin.
   Darunter: Auswahl der Hintergrundmusik (Stücke in musik.js), nur in der App, nicht im Admin.
   Neues Thema dazu: Eintrag in THEMEN ergänzen und die Farben/Formen in look.css festlegen.
     look = Wert für <html data-look>: schlichte Themen mit eigener Schrift und eigenen Formen (Professionell)
     welt = Wert für <html data-welt>: baut auf „Bunt“ auf und tauscht Farben und Bilder (Unterwasser, siehe wasser.js)
   Damit das Thema schon vor dem ersten Bild da ist, auch die kleinen Skripte oben in index.html und admin/index.html ergänzen. */
(function () {
  'use strict';
  /* Kurse für Erwachsene (/kurs/…, /erwachsene/) merken sich ihr Thema getrennt, damit sie auf einem gemeinsamen Gerät die Karte der Kinder nicht umstellen */
  var LS = /^\/(kurs|erwachsene)\//.test(location.pathname) ? 'lernkarte-look-erw' : 'lernkarte-look', root = document.documentElement;
  var THEMEN = [
    { id: 'bunt', look: '', name: 'Bunt', text: 'Zauber-Universum, warme Farben, runde Tierfiguren.',
      bg: '#0B0A22', bgHell: '#F6F0E1', akzent: '#F6C744', schrift: "'Fraunces',Georgia,serif", ecke: '14px' },
    { id: 'profi', look: 'orbit', name: 'Professionell', text: 'Schlicht und klar, schwarz-weiß, kantige Figuren.',
      bg: '#07080B', bgHell: '#F3F3F0', akzent: '#FF5B37', schrift: "'Space Grotesk','Helvetica Neue',Arial,sans-serif", ecke: '3px' },
    { id: 'wasser', look: '', welt: 'wasser', name: 'Unterwasser', text: 'Korallenriffe, Fische und Tiere mit Taucherhelm.',
      bg: '#031A2B', bgHell: '#D7F1F4', akzent: '#5FE0D3', schrift: "'Fraunces',Georgia,serif", ecke: '14px' }
  ];
  var SCHRIFT_PROFI = '/fonts/profi.css';
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function thema(id) { for (var i = 0; i < THEMEN.length; i++) if (THEMEN[i].id === id) return THEMEN[i]; return THEMEN[0]; }
  function aktuell() { var l = root.dataset.look || '', w = root.dataset.welt || ''; for (var i = 0; i < THEMEN.length; i++) if (THEMEN[i].look === l && (THEMEN[i].welt || '') === w) return THEMEN[i]; return THEMEN[0]; }
  function schrift() {
    if (document.getElementById('schriftProfi')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = SCHRIFT_PROFI; l.id = 'schriftProfi';
    document.head.appendChild(l);
  }

  function leiste() {   // Farbe der Browser-Leiste am Handy
    var t = aktuell(), meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.content = root.dataset.theme === 'light' ? t.bgHell : t.bg;
  }
  function setze(id) {
    var t = thema(id);
    if (t.look) { root.dataset.look = t.look; if (t.id === 'profi') schrift(); } else delete root.dataset.look;
    if (t.welt) root.dataset.welt = t.welt; else delete root.dataset.welt;
    ls(LS, t.id);
    leiste();
    if (typeof window.drawMap === 'function') window.drawMap();
    if (window.LERN_AVATARE_NEU) LERN_AVATARE_NEU();
    if (window.LK_TON) LK_TON.klick && LK_TON.klick(true);
    document.dispatchEvent(new CustomEvent('lk-thema', { detail: t.id }));
  }
  window.LK_THEMEN = { liste: THEMEN, setze: setze, leiste: leiste, aktuell: function () { return aktuell().id; } };

  /* ---------- Fenster ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.tdlg{border:1px solid var(--line);border-radius:20px;background:var(--surface);color:var(--ink);padding:0;width:min(680px,calc(100vw - 24px));max-height:calc(100dvh - 24px);box-shadow:0 20px 60px rgba(0,0,0,.5)}' +
    '.tdlg::backdrop{background:rgba(5,4,20,.6);backdrop-filter:blur(3px)}' +
    '.tdlg .tin{display:flex;flex-direction:column;gap:16px;padding:20px}' +
    '.tdlg h2{margin:0;font-family:var(--magic);font-size:1.35rem}' +
    '.tdlg .tsub{margin:-8px 0 0;color:var(--muted);font-size:.92rem}' +
    '.tdlg .tliste{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}' +
    '.tdlg .tk{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;border:2px solid var(--line);border-radius:16px;overflow:hidden;background:var(--surface-2);transition:border-color .15s,transform .15s}' +
    '.tdlg .tk:hover{transform:translateY(-2px)}' +
    '.tdlg .tk:focus-visible{outline:3px solid var(--gold);outline-offset:2px}' +
    '.tdlg .tk[aria-checked="true"]{border-color:var(--gold)}' +
    '.tdlg .tbild{display:block;aspect-ratio:4/5;overflow:hidden;border-bottom:1px solid var(--line)}' +
    '.tdlg .tbild img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}' +
    '.tdlg .tk{min-width:0}.tdlg .ttx{padding:10px 12px 12px;display:grid;gap:4px;min-width:0;overflow-wrap:break-word}' +
    '.tdlg .ttx b{font-size:1.05rem;display:flex;align-items:center;gap:6px;hyphens:none;overflow-wrap:normal}' +
    '.tdlg .ttx small{color:var(--muted);font-size:.8rem;line-height:1.35}' +
    '.tdlg .tk{position:relative}.tdlg .thak{display:none;position:absolute;top:8px;right:8px;width:24px;height:24px;padding:4px;border-radius:50%;background:var(--gold);color:var(--on-c,#1E1B3A);box-shadow:0 2px 8px rgba(0,0,0,.3)}' +
    '.tdlg .tk[aria-checked="true"] .thak{display:block}' +
    '.tdlg .tmus{display:grid;gap:10px}.tdlg .tmus .tliste{grid-template-columns:1fr 1fr}.tdlg h3{margin:0;font-family:var(--magic);font-size:1.1rem}' +
    '.tdlg .tmus .tk{border-radius:14px;flex-direction:row;align-items:center}.tdlg .tmus .ttx{padding-right:38px}' +
    '.tdlg .ttonaus{margin:0;display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:.9rem;color:var(--muted)}.tdlg .ttonaus[hidden]{display:none}' +
    ':root[data-look="orbit"] .tdlg h3{font-family:var(--display);font-weight:600}' +
    '.tdlg .tmehr{margin:0;font-size:.85rem;color:var(--muted)}' +
    '.tdlg .tknopf{display:flex;justify-content:flex-end}' +
    ':root[data-look="orbit"] .tdlg{border-radius:4px}' +
    ':root[data-look="orbit"] .tdlg .tk{border-radius:4px;border-width:1px}' +
    ':root[data-look="orbit"] .tdlg .tk[aria-checked="true"]{box-shadow:0 0 0 1px var(--gold)}' +
    ':root[data-look="orbit"] .tdlg h2{font-family:var(--display);font-weight:600;letter-spacing:-.02em}' +
    /* Handy: Themen untereinander, Bild links */
    '@media (max-width:560px){.tdlg .tin{padding:14px;gap:12px}.tdlg .tliste{grid-template-columns:1fr;gap:8px}.tdlg .tk{flex-direction:row;align-items:center}.tdlg .tbild{flex:none;width:104px;aspect-ratio:1;border-bottom:0;border-right:1px solid var(--line)}.tdlg .ttx{padding:8px 38px 8px 12px}}' +
    '@media (max-width:560px) and (max-height:760px){.tdlg .tbild{width:76px}.tdlg .ttx{padding-block:6px}}' +
    '@media (max-height:900px){.tdlg .tmehr{display:none}}@media (min-width:561px) and (max-height:820px){.tdlg .tbild{aspect-ratio:3/2}}';
  document.head.appendChild(css);

  var HAKEN = '<svg class="thak" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg>';
  var dlg = null;
  function zeichne() {
    var jetzt = aktuell().id, hell = root.dataset.theme === 'light';
    dlg.querySelector('.tliste').innerHTML = THEMEN.map(function (t) {
      /* Vorschaubild der Startseite (Karte mit Galaxien) im passenden Hell/Dunkel, Dateien in /themen/ */
      return '<button type="button" class="tk" role="radio" aria-checked="' + (t.id === jetzt) + '" data-th="' + t.id + '" style="border-radius:' + t.ecke + '">' +
        '<span class="tbild" style="background:' + (hell ? t.bgHell : t.bg) + '"><img src="/themen/' + t.id + '-' + (hell ? 'hell' : 'dunkel') + '.webp" alt="Vorschau: Startseite im Thema ' + t.name + '" loading="lazy" width="480" height="600"></span>' +
        HAKEN + '<span class="ttx"><b style="font-family:' + t.schrift + '">' + t.name + '</b><small>' + t.text + '</small></span></button>';
    }).join('');
    var mus = dlg.querySelector('.tmus'); if (!mus) return;
    mus.querySelector('.tliste').innerHTML = LK_MUSIK.map(function (m) {
      return '<button type="button" class="tk" role="radio" aria-checked="' + (m.id === LK_TON.musik()) + '" data-mu="' + m.id + '">' +
        HAKEN + '<span class="ttx"><b>' + m.name + '</b><small>' + m.text + '</small></span></button>';
    }).join('');
    mus.querySelector('.ttonaus').hidden = LK_TON.an();
  }
  function oeffnen() {
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'tdlg'; dlg.setAttribute('aria-labelledby', 'tdlgT');
      dlg.innerHTML = '<div class="tin"><h2 id="tdlgT">' + (window.LK_TON ? 'Thema und Musik wählen' : 'Thema wählen') + '</h2><p class="tsub">So sieht deine Lernlandkarte aus. Dein Fortschritt bleibt gleich.</p>' +
        '<div class="tliste" role="radiogroup" aria-labelledby="tdlgT"></div>' +
        (window.LK_TON && window.LK_MUSIK ? '<div class="tmus"><h3 id="tdlgM">Hintergrundmusik</h3><div class="tliste" role="radiogroup" aria-labelledby="tdlgM"></div>' +
          '<p class="ttonaus"><span>Der Ton ist gerade aus.</span><button type="button" class="btn" data-tonan>Ton einschalten</button></p></div>' : '') +
        '<p class="tmehr">Weitere Themen kommen später dazu.</p>' +
        '<div class="tknopf"><button type="button" class="btn go" data-zu>Fertig</button></div></div>';
      document.body.appendChild(dlg);
      dlg.addEventListener('click', function (e) {
        if (e.target === dlg || e.target.closest('[data-zu]')) return dlg.close();
        if (e.target.closest('[data-tonan]')) { LK_TON.schalte(true); zeichne(); return dlg.querySelector('[data-mu][aria-checked="true"]').focus(); }
        var mu = e.target.closest('[data-mu]');
        if (mu) { LK_TON.setzeMusik(mu.dataset.mu); zeichne(); return dlg.querySelector('[data-mu="' + mu.dataset.mu + '"]').focus(); }
        var k = e.target.closest('[data-th]'); if (!k) return;
        setze(k.dataset.th); zeichne();
        var neu = dlg.querySelector('[data-th="' + k.dataset.th + '"]'); if (neu) neu.focus();
      });
    }
    schrift();   // für die Vorschau-Schrift im Fenster
    zeichne();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    var an = dlg.querySelector('[aria-checked="true"]'); if (an) an.focus();
  }

  /* ---------- Knopf in der Kopfzeile ---------- */
  function knopf() {
    var box = document.querySelector('.tbtns'); if (!box || document.getElementById('lookBtn')) return;
    var b = document.createElement('button');
    b.className = 'btn rund'; b.id = 'lookBtn'; b.type = 'button'; var titel = window.LK_TON ? 'Thema und Musik wählen' : 'Thema wählen'; b.title = titel; b.setAttribute('aria-label', titel);
    b.setAttribute('aria-haspopup', 'dialog');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.3 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8h2.1a4.6 4.6 0 0 0 4.6-4.6C21.5 6.8 17.3 3.5 12 3.5z"/><circle cx="7.6" cy="11.6" r="1.3"/><circle cx="10.4" cy="7.6" r="1.3"/><circle cx="15.2" cy="7.9" r="1.3"/></svg>';
    b.addEventListener('click', oeffnen);
    box.insertBefore(b, document.getElementById('themeBtn'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', knopf); else knopf();
})();
