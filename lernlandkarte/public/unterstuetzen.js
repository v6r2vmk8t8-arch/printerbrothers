/* Lernlandkarte – „Gefällt euch die Lernlandkarte?“ (freiwilliger Beitrag)
   ─────────────────────────────────────────────────────────────────────
   NUR HIER die Kontodaten eintragen. Solange Empfänger oder IBAN fehlen
   oder die IBAN ungültig ist, bleibt der Bereich überall unsichtbar.
   Erscheint: in der App unter „Für Eltern“ und auf /vorstellen/.
   Der QR-Code ist ein „Zahlen mit Code“-Code (EPC/GiroCode) für
   Banking-Apps; er wird im Browser erzeugt (kit/qrcode.min.js). */
window.LK_BEITRAG = {
  empfaenger: 'Matthias Habringer',   // so wie er beim Konto steht
  iban: 'AT63 1200 0009 4355 4220',  // Bank Austria
  bic: 'BKAUATWW',                   // optional
  zweck: 'Lernlandkarte',    // Zahlungszweck
  danke: 'Ein großes Danke auch von <b>Nathanael (12)</b> und <b>Marlon (8)</b> – den Köpfen hinter der Lernlandkarte, die sie mitentwickelt haben.'
};

(function () {
  'use strict';
  var B = window.LK_BEITRAG;
  var iban = String(B.iban || '').replace(/\s+/g, '').toUpperCase();

  function ibanOk(i) {
    if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(i)) return false;
    var r = (i.slice(4) + i.slice(0, 4)).replace(/[A-Z]/g, function (c) { return c.charCodeAt(0) - 55; }), m = 0;
    for (var k = 0; k < r.length; k++) m = (m * 10 + (+r[k])) % 97;
    return m === 1;
  }
  B.aktiv = !!(String(B.empfaenger || '').trim() && ibanOk(iban));
  if (!B.aktiv) { if (iban) console.warn('Lernlandkarte: IBAN in unterstuetzen.js ist ungültig – Bereich bleibt versteckt.'); return; }

  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ibanSchoen = iban.replace(/(.{4})/g, '$1 ').trim();
  var epc = ['BCD', '002', '1', 'SCT', String(B.bic || '').replace(/\s+/g, '').toUpperCase(), String(B.empfaenger).trim().slice(0, 70), iban, '', '', '', String(B.zweck || '').slice(0, 140)].join('\n');

  var css = document.createElement('style');
  css.textContent =
    '.lkb{--g:#5BD69A;--g-2:#A6F0C6;position:relative;margin:16px 0 6px;padding:20px;border-radius:20px;border:1px solid color-mix(in oklab,var(--g) 50%,transparent);background:linear-gradient(160deg,color-mix(in oklab,var(--g) 13%,transparent),transparent 70%);overflow:hidden}' +
    ':root[data-theme="light"] .lkb{--g:#1F9D5C;--g-2:#157A46}' +
    '.lkb::before{content:"";position:absolute;inset:0 0 auto;height:4px;background:linear-gradient(90deg,var(--g),var(--g-2))}' +
    '.lkb h3,.lkb .lkb-t{margin:0 0 6px;font:700 1.2rem/1.2 var(--display,system-ui);color:var(--g-2)}' +
    ':root[data-theme="light"] .lkb h3,:root[data-theme="light"] .lkb .lkb-t{color:var(--g-2)}' +
    '.lkb p{margin:0 0 10px;line-height:1.55}' +
    '.lkb-row{display:grid;grid-template-columns:150px 1fr;gap:18px;align-items:center;margin-top:12px}' +
    '.lkb-qr{width:150px;height:150px;padding:8px;border-radius:14px;background:#fff;display:grid;place-items:center}' +
    '.lkb-qr svg{width:100%;height:100%;display:block}' +
    '.lkb-qr small{color:#555;font-size:.75rem;text-align:center}' +
    '.lkb dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:.95rem}' +
    '.lkb dt{color:var(--muted,#999);font-weight:600}.lkb dd{margin:0;min-width:0;overflow-wrap:anywhere;font-weight:600}' +
    '.lkb .lkb-iban{font-family:"JetBrains Mono",ui-monospace,monospace;font-weight:700;letter-spacing:.02em}' +
    '.lkb-copy{margin-top:10px;display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border-radius:12px;border:1px solid color-mix(in oklab,var(--g) 55%,transparent);background:transparent;color:inherit;font:600 .92rem var(--body,system-ui);cursor:pointer}' +
    '.lkb-copy:hover{background:color-mix(in oklab,var(--g) 14%,transparent)}' +
    '.lkb-copy:focus-visible{outline:3px solid var(--g);outline-offset:2px}' +
    '.lkb .lkb-danke{margin:14px 0 0;padding:12px 14px;border-radius:14px;background:color-mix(in oklab,var(--g) 10%,transparent);font-size:.96rem}' +
    '.lkb .lkb-hint{font-size:.86rem;color:var(--muted,#999);margin:12px 0 0}' +
    '@media (max-width:460px){.lkb-row{grid-template-columns:1fr}.lkb-qr{margin:0 auto}}' +
    '@media print{.lkb{border-color:#9AD5B4;background:#F2FBF6 !important}.lkb h3,.lkb .lkb-t{color:#157A46 !important}.lkb-copy{display:none}}';
  document.head.appendChild(css);

  /* HTML des Bereichs; ueberschrift=false, wenn die Seite selbst eine Überschrift setzt */
  B.html = function (ueberschrift) {
    return '<div class="lkb">' +
      (ueberschrift === false ? '' : '<p class="lkb-t" role="heading" aria-level="3">Gefällt euch die Lernlandkarte?</p>') +
      '<p>Die Lernlandkarte ist kostenlos und bleibt es. Wenn sie euch geholfen hat oder die Prüfung gut gelaufen ist, freuen wir uns über einen <b>freiwilligen Beitrag</b> in beliebiger Höhe. Damit bezahlen wir die Website und neue Lerninhalte.</p>' +
      '<div class="lkb-row"><div class="lkb-qr" data-lkb-qr role="img" aria-label="QR-Code zum Bezahlen mit der Banking-App"><small>QR-Code wird geladen …</small></div>' +
      '<div><dl><dt>Empfänger</dt><dd>' + esc(B.empfaenger) + '</dd><dt>IBAN</dt><dd class="lkb-iban">' + esc(ibanSchoen) + '</dd>' +
      (B.bic ? '<dt>BIC</dt><dd>' + esc(String(B.bic).toUpperCase()) + '</dd>' : '') +
      (B.zweck ? '<dt>Zweck</dt><dd>' + esc(B.zweck) + '</dd>' : '') + '</dl>' +
      '<button class="lkb-copy" type="button" data-lkb-copy>IBAN kopieren</button></div></div>' +
      (B.danke ? '<p class="lkb-danke">💚 ' + B.danke + '</p>' : '') +
      '<p class="lkb-hint">QR-Code mit der Banking-App scannen („Zahlen mit Code“) – Empfänger und IBAN sind dann schon ausgefüllt, den Betrag wählt ihr selbst. Freiwillig: Der Zugang bleibt für alle gleich.</p>' +
      '</div>';
  };

  var qrLaden = null;
  function qrLib() {
    if (window.LKQR) return Promise.resolve(window.LKQR);
    return qrLaden || (qrLaden = new Promise(function (ok, fail) {
      var s = document.createElement('script'); s.src = '/kit/qrcode.min.js';
      s.onload = function () { ok(window.LKQR); }; s.onerror = fail; document.head.appendChild(s);
    }));
  }
  /* QR-Codes und Kopier-Knopf in root aktivieren */
  B.mount = function (root) {
    var boxes = (root || document).querySelectorAll('[data-lkb-qr]:not([data-fertig])');
    if (!boxes.length) return;
    qrLib().then(function (QR) {
      return QR.toString(epc, { type: 'svg', errorCorrectionLevel: 'M', margin: 1, color: { dark: '#111111', light: '#FFFFFF' } });
    }).then(function (svg) {
      boxes.forEach(function (b) { b.innerHTML = svg; b.setAttribute('data-fertig', ''); });
    }).catch(function () {
      boxes.forEach(function (b) { b.innerHTML = '<small>QR-Code nicht verfügbar – bitte die Kontodaten verwenden.</small>'; });
    });
  };

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-lkb-copy]');
    if (!btn) return;
    var fertig = function () { btn.textContent = 'IBAN kopiert ✓'; setTimeout(function () { btn.textContent = 'IBAN kopieren'; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(iban).then(fertig, function () { btn.textContent = iban; });
    else btn.textContent = iban;
  });
  // In der App: QR erst laden, wenn „Für Eltern“ aufgeklappt wird
  document.addEventListener('toggle', function (e) {
    if (e.target.open && e.target.querySelector && e.target.querySelector('[data-lkb-qr]')) B.mount(e.target);
  }, true);
})();
