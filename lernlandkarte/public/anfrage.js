/* Lernlandkarte – Anfrage „Noch keine Lernlandkarte?“ (Startseite und /vorstellen/)
   Wird über Netlify Forms verschickt (Formularname „mitmachen“); die E-Mail-Benachrichtigung stellt man in Netlify ein. */
window.LK_ANFRAGE = function (f) {
  'use strict';
  var msg = f.querySelector('.msg');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var fehl = function (t, el) { msg.className = 'msg err'; msg.textContent = t; if (el) el.focus(); };
    var vn = f.vorname.value.trim(), kt = f.kontakt.value.trim();
    if (!vn) return fehl('Bitte den Vornamen eintragen.', f.vorname);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kt) && (kt.replace(/\D/g, '').length < 6 || /[^\d\s+()\/-]/.test(kt)))
      return fehl('Bitte eine E-Mail-Adresse oder Telefonnummer eintragen.', f.kontakt);
    if (!f.einverstanden.checked) return fehl('Bitte das Einverständnis ankreuzen.', f.einverstanden);
    var btn = f.querySelector('.send'); btn.disabled = true; msg.className = 'msg'; msg.textContent = 'Wird geschickt …';
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(f)).toString() })
      .then(function (r) {
        if (!r.ok) throw r.status;
        var d = document.createElement('div'); d.className = 'anfrage-danke'; d.setAttribute('role', 'status'); d.tabIndex = -1;
        d.innerHTML = '<h3>Danke, die Anfrage ist da!</h3><p></p>';
        d.querySelector('p').textContent = 'Wir legen die Lernlandkarte für ' + vn + ' an und melden uns mit dem persönlichen Link. Das kann ein, zwei Tage dauern.';
        f.replaceWith(d); d.focus();
      })
      .catch(function () { btn.disabled = false; fehl('Das hat nicht geklappt. Bitte später noch einmal versuchen.'); });
  });
};
