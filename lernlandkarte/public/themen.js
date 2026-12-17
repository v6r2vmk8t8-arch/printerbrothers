/* Lernlandkarte – Themen (Design) wählen.
   Knopf „Thema“ oben neben Ton und Hell/Dunkel öffnet ein Fenster mit allen Themen.
   Die Wahl bleibt im Gerät (localStorage „lernkarte-look“) und gilt für App und Admin.
   Neues Thema dazu: Eintrag in THEMEN ergänzen (look = Wert für <html data-look>, leer = Grundstil)
   und die Farben/Formen in look.css unter :root[data-look="…"] festlegen. */
(function () {
  'use strict';
  var LS = 'lernkarte-look', root = document.documentElement;
  var THEMEN = [
    { id: 'bunt', look: '', name: 'Bunt', text: 'Zauber-Universum mit leuchtenden Galaxien, warmen Farben und runden Tierfiguren.',
      bg: '#0B0A22', bgHell: '#F6F0E1', akzent: '#F6C744', schrift: "'Fraunces',Georgia,serif", ecke: '14px' },
    { id: 'profi', look: 'orbit', name: 'Professionell', text: 'Schlicht und klar: schwarz-weiß, eine Signalfarbe, kantige Figuren.',
      bg: '#07080B', bgHell: '#F3F3F0', akzent: '#FF5B37', schrift: "'Space Grotesk','Helvetica Neue',Arial,sans-serif", ecke: '3px' }
  ];
  var SCHRIFT_PROFI = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap';
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function thema(id) { for (var i = 0; i < THEMEN.length; i++) if (THEMEN[i].id === id) return THEMEN[i]; return THEMEN[0]; }
  function aktuell() { var l = root.dataset.look || ''; for (var i = 0; i < THEMEN.length; i++) if (THEMEN[i].look === l) return THEMEN[i]; return THEMEN[0]; }
  function schrift() {
    if (document.getElementById('schriftProfi')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = SCHRIFT_PROFI; l.id = 'schriftProfi';
    document.head.appendChild(l);
  }

  function setze(id) {
    var t = thema(id);
    if (t.look) { root.dataset.look = t.look; if (t.id === 'profi') schrift(); } else delete root.dataset.look;
    ls(LS, t.id);
    var meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.content = root.dataset.theme === 'light' ? t.bgHell : t.bg;
    if (typeof window.drawMap === 'function') window.drawMap();
    if (window.LERN_AVATARE_NEU) LERN_AVATARE_NEU();
    if (window.LK_TON) LK_TON.klick && LK_TON.klick(true);
    document.dispatchEvent(new CustomEvent('lk-thema', { detail: t.id }));
  }
  window.LK_THEMEN = { liste: THEMEN, setze: setze, aktuell: function () { return aktuell().id; } };

  /* ---------- Fenster ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.tdlg{border:1px solid var(--line);border-radius:20px;background:var(--surface);color:var(--ink);padding:0;width:min(560px,calc(100vw - 24px));max-height:calc(100dvh - 24px);box-shadow:0 20px 60px rgba(0,0,0,.5)}' +
    '.tdlg::backdrop{background:rgba(5,4,20,.6);backdrop-filter:blur(3px)}' +
    '.tdlg .tin{display:flex;flex-direction:column;gap:16px;padding:20px}' +
    '.tdlg h2{margin:0;font-family:var(--magic);font-size:1.35rem}' +
    '.tdlg .tsub{margin:-8px 0 0;color:var(--muted);font-size:.92rem}' +
    '.tdlg .tliste{display:grid;grid-template-columns:1fr 1fr;gap:12px}' +
    '.tdlg .tk{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;border:2px solid var(--line);border-radius:16px;overflow:hidden;background:var(--surface-2);transition:border-color .15s,transform .15s}' +
    '.tdlg .tk:hover{transform:translateY(-2px)}' +
    '.tdlg .tk:focus-visible{outline:3px solid var(--gold);outline-offset:2px}' +
    '.tdlg .tk[aria-checked="true"]{border-color:var(--gold)}' +
    '.tdlg .tbild{position:relative;height:118px;display:flex;align-items:center;justify-content:center;gap:10px;overflow:hidden}' +
    '.tdlg .tbild svg.lern-av{width:66px;height:66px;flex:none}' +
    '.tdlg .tbild .tgal{width:44px;height:44px;flex:none}' +
    '.tdlg .ttx{padding:10px 12px 12px;display:grid;gap:4px}' +
    '.tdlg .ttx b{font-size:1.05rem;display:flex;align-items:center;gap:6px}' +
    '.tdlg .ttx small{color:var(--muted);font-size:.8rem;line-height:1.35}' +
    '.tdlg .thak{display:none;width:18px;height:18px;color:var(--gold)}' +
    '.tdlg .tk[aria-checked="true"] .thak{display:inline-block}' +
    '.tdlg .tmehr{margin:0;font-size:.85rem;color:var(--muted)}' +
    '.tdlg .tknopf{display:flex;justify-content:flex-end}' +
    ':root[data-look="orbit"] .tdlg{border-radius:4px}' +
    ':root[data-look="orbit"] .tdlg .tk{border-radius:4px;border-width:1px}' +
    ':root[data-look="orbit"] .tdlg .tk[aria-checked="true"]{box-shadow:0 0 0 1px var(--gold)}' +
    ':root[data-look="orbit"] .tdlg h2{font-family:var(--display);font-weight:600;letter-spacing:-.02em}' +
    '@media (max-width:420px){.tdlg .tin{padding:16px;gap:14px}.tdlg .tliste{grid-template-columns:1fr;gap:10px}.tdlg .tk{flex-direction:row}.tdlg .tbild{width:96px;height:auto;min-height:96px;flex:none}.tdlg .tbild .tgal{display:none}.tdlg .tbild svg.lern-av{width:60px;height:60px}.tdlg .ttx{align-content:center}}';
  document.head.appendChild(css);

  var HAKEN = '<svg class="thak" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg>';
  /* kleine Galaxie je Thema als Vorschau */
  function galaxie(t) {
    if (t.id === 'profi') return '<svg class="tgal" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="17" fill="none" stroke="' + t.akzent + '" stroke-opacity=".35"/><path d="M22 5 A17 17 0 0 1 38.2 27" fill="none" stroke="' + t.akzent + '" stroke-width="2" stroke-linecap="round"/><circle cx="38.2" cy="27" r="2.6" fill="' + t.akzent + '"/><circle cx="22" cy="22" r="5" fill="none" stroke="#EEF0F4" stroke-width="1.2"/><circle cx="22" cy="22" r="1.8" fill="#EEF0F4"/></svg>';
    return '<svg class="tgal" viewBox="0 0 44 44" aria-hidden="true"><defs><radialGradient id="tgk"><stop offset="0" stop-color="#FFF6D6"/><stop offset=".35" stop-color="' + t.akzent + '" stop-opacity=".8"/><stop offset="1" stop-color="#8B5CF6" stop-opacity="0"/></radialGradient></defs><circle cx="22" cy="22" r="20" fill="url(#tgk)"/>' +
      '<path d="M22 22 C30 14 38 20 36 28 M22 22 C14 30 6 24 8 16 M22 22 C20 12 28 6 34 10" fill="none" stroke="#C4B5FD" stroke-width="1.6" stroke-linecap="round" opacity=".85"/><circle cx="22" cy="22" r="3" fill="#FFF6D6"/></svg>';
  }
  var dlg = null;
  function zeichne() {
    var a = (window.LERN_PROFIL && LERN_PROFIL.avatar) || {}, jetzt = aktuell().id;
    dlg.querySelector('.tliste').innerHTML = THEMEN.map(function (t) {
      var av = window.LERN_AVATAR ? LERN_AVATAR(a.figur, a.farbe, null, t.id) : '';
      return '<button type="button" class="tk" role="radio" aria-checked="' + (t.id === jetzt) + '" data-th="' + t.id + '" style="border-radius:' + t.ecke + '">' +
        '<span class="tbild" data-stil-fest style="background:' + (root.dataset.theme === 'light' ? t.bgHell : t.bg) + '">' + av + galaxie(t) + '</span>' +
        '<span class="ttx"><b style="font-family:' + t.schrift + '">' + t.name + HAKEN + '</b><small>' + t.text + '</small></span></button>';
    }).join('');
  }
  function oeffnen() {
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'tdlg'; dlg.setAttribute('aria-labelledby', 'tdlgT');
      dlg.innerHTML = '<div class="tin"><h2 id="tdlgT">Thema wählen</h2><p class="tsub">So sieht deine Lernlandkarte aus. Dein Fortschritt bleibt gleich.</p>' +
        '<div class="tliste" role="radiogroup" aria-labelledby="tdlgT"></div>' +
        '<p class="tmehr">Weitere Themen kommen später dazu.</p>' +
        '<div class="tknopf"><button type="button" class="btn go" data-zu>Fertig</button></div></div>';
      document.body.appendChild(dlg);
      dlg.addEventListener('click', function (e) {
        if (e.target === dlg || e.target.closest('[data-zu]')) return dlg.close();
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
    b.className = 'btn rund'; b.id = 'lookBtn'; b.type = 'button'; b.title = 'Thema wählen'; b.setAttribute('aria-label', 'Thema wählen');
    b.setAttribute('aria-haspopup', 'dialog');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.3 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8h2.1a4.6 4.6 0 0 0 4.6-4.6C21.5 6.8 17.3 3.5 12 3.5z"/><circle cx="7.6" cy="11.6" r="1.3"/><circle cx="10.4" cy="7.6" r="1.3"/><circle cx="15.2" cy="7.9" r="1.3"/></svg>';
    b.addEventListener('click', oeffnen);
    box.insertBefore(b, document.getElementById('themeBtn'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', knopf); else knopf();
})();
