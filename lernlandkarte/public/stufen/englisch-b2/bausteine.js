/* Englisch B2 – eigene Bausteine (Station „Verstehen“, Grundlagen siehe ../../lernweg-text.js):
     tippen   { l: Überschrift, w: [[Satz mit ___, [gültige Lösungen], Hinweis, Erklärung], …] }   fehlende Wörter selbst schreiben
     hoer     { id: Hörtext aus hoertexte.js, l: Auftrag }                                          anhören, langsamer, Text einblenden
     schreib  { id, l: Aufgabe, von, bis: Wörter, min: Minuten, check: […], muster: HTML }          Text schreiben, Wörter zählen, selbst prüfen
   Geschriebene Texte liegen nur im Gerät (localStorage lernkarte:b2text:<id>), Aufnahmen: stimme/b2/<id>.mp3. */
(function () {
  'use strict';
  var T = WEG.teile;
  function klein(t) { return '<p class="wklein">' + t + '</p>'; }
  function knopf(attr, text, cls) { return '<button type="button" class="go ' + (cls === undefined ? 'ghost' : cls) + '" ' + attr + '>' + text + '</button>'; }

  /* ---------- Lücken tippen ---------- */
  function norm(t) { return t.toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').replace(/^[\s.,!?]+|[\s.,!?]+$/g, ''); }
  function lang(t) { return norm(t).replace(/\bcan't\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not'); }
  T.tippen = { start: { i: 0, z: 0 }, html: function (s, d) {
    var n = d.w.length, x;
    if (s.alt !== s.i) { s.alt = s.i; s.t = ''; s.ok = false; s.falsch = false; s.z = 0; if (s.i === 0) s.r = 0; }
    if (s.i >= n) return '<p class="wgross">' + s.r + ' von ' + n + '</p><p class="wsatz" role="status">' + (s.r === n ? 'Alles selbst gewusst!' : 'Geschafft! Die übrigen klappen beim nächsten Mal.') + '</p><div class="nextrow">' + knopf('data-w="wid" data-k="i" data-v="0"', ic('retry') + 'Noch einmal') + '</div>';
    x = d.w[s.i]; var fertig = s.ok || s.z, teile = x[0].split('___');
    return klein(d.l + ' <span class="wzahl">' + (s.i + 1) + ' von ' + n + '</span>') +
      '<p class="btsatz" lang="en-GB">' + teile[0] + (fertig ? '<b>' + x[1][0] + '</b>' : '<span class="btluecke">…</span>') + (teile[1] || '') + '</p>' +
      (fertig ? '' : '<form class="numrow btform"><label class="sr" for="btfeld">Fehlende Wörter</label><input id="btfeld" type="text" lang="en-GB" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="' + esc(x[2]) + '" value="' + esc(s.t) + '"><button type="submit" class="go">Prüfen</button></form>') +
      '<p class="wsatz" role="status">' + (s.ok ? '<b>Richtig!</b> ' + x[3] : s.z ? 'So heißt es. ' + x[3] : s.falsch ? 'Noch nicht. Schau auf den Hinweis im Feld: <b>' + esc(x[2]) + '</b>' : '') + '</p>' +
      '<div class="nextrow">' + (fertig ? knopf('data-w="wid" data-k="i" data-v="' + (s.i + 1) + '"', (s.i + 1 < n ? 'Nächster Satz' : 'Fertig') + ic('arrow-right')) : knopf('data-w="wid" data-k="z" data-v="1"', 'Lösung zeigen')) + '</div>';
  } };
  function neu() { var x = WEG_schritt(); if (x) document.getElementById('wid').innerHTML = T[x.wid[0]].html(state.weg.wid, x.wid[1]); }
  function WEG_schritt() { return state.view === 'weg' && state.weg.teil === 0 ? window.LERN_WEG[state.region + '.' + state.weg.tb].schritte[state.weg.i] : null; }
  document.addEventListener('submit', function (e) {
    if (!e.target.closest('.btform')) return;
    e.preventDefault();
    var s = state.weg.wid, x = WEG_schritt().wid[1].w[s.i], feld = document.getElementById('btfeld');
    s.t = feld.value; if (!norm(s.t)) { feld.focus(); return; }
    s.ok = x[1].some(function (l) { return lang(l) === lang(s.t); }); s.falsch = !s.ok; if (s.ok) s.r++;
    if (window.LK_TON) LK_TON.signal(s.ok ? 'richtig' : 'falsch');
    neu();
    var f = s.ok ? document.querySelector('#wid [data-k="i"]') : document.getElementById('btfeld'); if (f) { f.focus({ preventScroll: true }); if (f.select) f.select(); }
  });

  /* ---------- Hörtext ---------- */
  var ton = new Audio(), akt = '';
  ton.preload = 'none';
  function zeit(x) { x = Math.floor(x || 0); return Math.floor(x / 60) + ':' + ('0' + x % 60).slice(-2); }
  function spieler(id) {
    var an = akt === id;
    return '<div class="bhoer" data-bh="' + id + '"><p class="bht">' + ic('lautsprecher') + '<b lang="en-GB">' + B2_HOER[id].titel + '</b></p><div class="bhbar"><i></i></div><p class="bhz" aria-hidden="true"></p>' +
      '<div class="nextrow">' + knopf('data-bhk="play"', an && !ton.paused ? 'Pause' : 'Abspielen', '') + knopf('data-bhk="rueck"', '10 s zurück') + knopf('data-bhk="lang" aria-pressed="' + (ton.playbackRate < 1) + '"', 'Langsamer') + '</div><p class="bhf" role="status"></p></div>';
  }
  function text(id) { return B2_HOER[id].t.map(function (x) { return '<p lang="en-GB">' + (x[0] === 'Speaker' ? '' : '<b>' + x[0] + ':</b> ') + x[1] + '</p>'; }).join(''); }
  function male() {
    document.querySelectorAll('[data-bh]').forEach(function (b) {
      var an = b.dataset.bh === akt, d = an && ton.duration ? ton.duration : 0;
      b.querySelector('.bhbar i').style.width = d ? ton.currentTime / d * 100 + '%' : '0';
      b.querySelector('.bhz').textContent = d ? zeit(ton.currentTime) + ' von ' + zeit(d) : '';
      b.querySelector('[data-bhk="play"]').textContent = an && !ton.paused ? 'Pause' : 'Abspielen';
      b.querySelector('[data-bhk="lang"]').setAttribute('aria-pressed', ton.defaultPlaybackRate < 1);
    });
  }
  ['timeupdate', 'play', 'pause', 'ended', 'loadedmetadata'].forEach(function (x) { ton.addEventListener(x, male); });
  function musik(aus) { if (window.LK_TON && LK_TON.pause) LK_TON.pause(aus); }
  ton.addEventListener('play', function () { musik(true); });
  ton.addEventListener('pause', function () { musik(false); });
  document.addEventListener('click', function (e) {
    var k = e.target.closest('[data-bhk]'); if (!k) return;
    var b = k.closest('[data-bh]'), id = b.dataset.bh, was = k.dataset.bhk;
    if (was === 'lang') { ton.defaultPlaybackRate = ton.playbackRate = ton.defaultPlaybackRate < 1 ? 1 : 0.8; male(); return; }
    if (akt !== id) { ton.src = '/stimme/b2/' + id + '.mp3'; akt = id; }
    if (was === 'rueck') { ton.currentTime = Math.max(0, ton.currentTime - 10); return; }
    if (!ton.paused) { ton.pause(); return; }
    ton.play().catch(function (x) { if (x.name !== 'AbortError') { akt = ''; b.querySelector('.bhf').textContent = 'Der Ton lässt sich gerade nicht laden. Bist du mit dem Internet verbunden?'; } });
  });
  /* Beim Weiterblättern nicht weiterreden */
  new MutationObserver(function () { if (akt && !document.querySelector('[data-bh="' + akt + '"]')) { ton.pause(); ton.currentTime = 0; } else male(); }).observe(document.getElementById('panel'), { childList: true, subtree: false });
  /* Lesetext im Quiz: zugeklappt bleibt zugeklappt, auch bei der nächsten Frage; ein neues Quiz beginnt offen */
  var zu = null;
  document.addEventListener('toggle', function (e) { if (e.target.classList && e.target.classList.contains('btlese')) zu = e.target.open ? null : state.quiz; }, true);
  new MutationObserver(function () { var l = document.querySelector('.btlese'); if (l && zu && zu === state.quiz) l.open = false; }).observe(document.getElementById('panel'), { childList: true });
  window.B2_SPIELER = spieler;
  T.hoer = { start: { t: 0 }, html: function (s, d) {
    setTimeout(male, 0);
    return klein(d.l) + spieler(d.id) + '<div class="nextrow">' + knopf('data-w="wid" data-k="t" data-v="' + (s.t ? 0 : 1) + '" aria-expanded="' + !!s.t + '"', s.t ? 'Text ausblenden' : 'Text zum Mitlesen') + '</div>' + (s.t ? '<div class="btext">' + text(d.id) + '</div>' : '');
  } };

  /* ---------- Schreibaufgabe ---------- */
  var LS_T = 'lernkarte:b2text:';
  function lies(id) { try { return localStorage.getItem(LS_T + id) || ''; } catch (e) { return ''; } }
  function woerter(t) { return (t.match(/[A-Za-zÀ-ÿ0-9]+(?:[’'\-.,][A-Za-zÀ-ÿ0-9]+)*/g) || []).length; }
  function stand(d, n) { return '<b>' + n + '</b> Wörter · Ziel ' + d.von + ' bis ' + d.bis + (n === 0 ? '' : n < d.von ? ' · noch ' + (d.von - n) : n > d.bis ? ' · etwas zu lang' : ' · passt'); }
  function rest(s) { var r = Math.round((s.ende - Date.now()) / 1000); return r > 0 ? 'Noch ' + zeit(r) + ' Minuten' : 'Die Zeit ist um. Schreib deinen Satz fertig.'; }
  T.schreib = { start: { m: 0, u: 0 }, html: function (s, d) {
    var t = lies(d.id);
    if (s.u === 1 && !s.ende) s.ende = Date.now() + d.min * 60000;
    if (s.u === 0) s.ende = 0;
    setTimeout(function () { var f = document.getElementById('bstext'); if (f && f.dataset.bs === d.id) f.value = lies(d.id); }, 0);   // nicht ins HTML: Der Lernweg setzt dort geschützte Leerzeichen
    return '<p class="btauf">' + d.l + '</p><label class="wklein" for="bstext">Dein Text (bleibt nur auf diesem Gerät)</label>' +
      '<textarea id="bstext" lang="en-GB" rows="9" spellcheck="false" data-bs="' + d.id + '"></textarea>' +
      '<p class="bsz" id="bsz">' + stand(d, woerter(t)) + '</p>' +
      '<div class="nextrow">' + knopf('data-w="wid" data-k="u" data-v="' + (s.u ? 0 : 1) + '"', s.u ? 'Uhr stoppen' : 'Uhr starten (' + d.min + ' min)') + '<span class="muted small" id="bsuhr" role="timer">' + (s.u ? rest(s) : '') + '</span></div>' +
      '<details class="fold"><summary>Selbst prüfen</summary><ul class="pts">' + d.check.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul></details>' +
      '<div class="nextrow">' + knopf('data-w="wid" data-k="m" data-v="' + (s.m ? 0 : 1) + '" aria-expanded="' + !!s.m + '"', s.m ? 'Mustertext ausblenden' : 'Mustertext zeigen') + '</div>' +
      (s.m ? '<div class="btext" lang="en-GB">' + d.muster + '</div>' + klein('Ein möglicher Text, ' + woerter(d.muster.replace(/<[^>]+>/g, ' ')) + ' Wörter. Deiner darf anders aussehen.') : '');
  } };
  document.addEventListener('input', function (e) {
    var id = e.target.dataset && e.target.dataset.bs; if (!id) return;
    try { if (e.target.value) localStorage.setItem(LS_T + id, e.target.value); else localStorage.removeItem(LS_T + id); } catch (x) {}
    document.getElementById('bsz').innerHTML = stand(WEG_schritt().wid[1], woerter(e.target.value));
  });
  setInterval(function () { var u = document.getElementById('bsuhr'); if (u && state.weg && state.weg.wid && state.weg.wid.ende) u.textContent = rest(state.weg.wid); }, 1000);

  var css = document.createElement('style');
  css.textContent = [
    '.btlese summary{cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:10px}.btlese summary::after{content:"zuklappen";font-weight:400;font-size:.85rem;color:var(--muted);text-decoration:underline}.btlese:not([open]) summary::after{content:"Text zeigen"}',
    '.panel .btsatz{clear:both;font-size:1.15rem;line-height:1.7;margin:6px 0 10px}.btsatz b{color:var(--c)}.btluecke{display:inline-block;min-width:4.5em;text-align:center;border-bottom:2.5px solid var(--c);color:var(--muted);line-height:1.2}',
    '.btform{flex-wrap:wrap}.btform input{flex:1 1 200px;min-width:0;width:auto}',
    '.bhoer{margin:12px 0;padding:14px;border:1.5px solid color-mix(in oklab,var(--c) 45%,var(--line));border-radius:14px;background:var(--surface)}.panel .bht{display:flex;gap:.5em;align-items:center;margin:0 0 10px}.bht .ic{color:var(--c);flex:none}',
    '.bhbar{height:8px;border-radius:5px;background:var(--surface-2);border:1px solid var(--line);overflow:hidden}.bhbar i{display:block;height:100%;width:0;background:var(--c)}.panel .bhz{font-size:.85rem;color:var(--muted);margin:4px 0 0;min-height:1.4em}.panel .bhf{margin:6px 0 0}.panel .bhf:empty{margin:0}',
    '.bhoer .go[aria-pressed=true]{border-color:var(--c);background:color-mix(in oklab,var(--c) 22%,var(--surface))}',
    '.btext{margin-top:12px;padding:12px 16px;border:1px solid var(--line);border-left:4px solid var(--c);border-radius:12px;background:var(--surface-2);line-height:1.6}.panel .btext p{margin:0 0 10px}.panel .btext p:last-child{margin:0}',
    '.panel .btauf{margin:6px 0 10px}#bstext{box-sizing:border-box;width:100%;font:400 1.02rem/1.6 var(--body);color:var(--ink);background:var(--surface);border:1.5px solid var(--line);border-radius:12px;padding:12px 14px;resize:vertical}#bstext:focus-visible{outline:3px solid var(--c);outline-offset:1px}.panel .bsz{font-size:.92rem;margin:6px 0 0;font-variant-numeric:tabular-nums}',
    '.passage .bhoer{margin:0}.passage p{margin:0 0 10px}',
    ':root[data-look="orbit"] :is(.bhoer,.bhbar,.btext,#bstext){border-radius:2px}'
  ].join('\n');
  document.head.appendChild(css);
})();
