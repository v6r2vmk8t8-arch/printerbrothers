/* Lernlandkarte – Einstieg mit Ton-Wahl und Ladekreis.
   1. Beim ersten Mal: Ton an oder aus wählen (Standard: aus, Wahl bleibt im Gerät).
   2. Ladekreis mit Prozent, bis die Karte bereit ist (einmal pro Sitzung, antippen = überspringen).
   3. Ton-Schalter oben in der Kopfzeile. Ton = leise Weltraum-Musik (Klangteppich + zufällige Glockentöne)
      und Signaltöne (Klick, richtig, falsch, geschafft), alles ohne Audiodateien.
   Vorschau: ?ein=zeigen zeigt den Einstieg erneut (auch die Ton-Frage). */
(function () {
  'use strict';
  var root = document.documentElement;
  var TON = 'lernkarte-ton', SES = 'lernkarte-ein';
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} return null; }
  var zeigen = /[?&]ein=zeigen/.test(location.search);

  /* ---------- Ton (Web Audio, nur nach Antippen) ---------- */
  var ctx = null, master = null, an = false;
  function audio() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(master);
    [110, 164.8, 246.9, 329.6].forEach(function (f, i) {   // A2, E3, H3, E4: ruhiger Quint-Klang
      var o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain();
      o.type = i ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = (i % 2 ? 6 : -5);
      g.gain.value = 0.05 / (i + 1);
      l.frequency.value = 0.05 + i * 0.03; lg.gain.value = 0.03 / (i + 1); l.connect(lg); lg.connect(g.gain);
      o.connect(g); g.connect(lp); o.start(); l.start();
    });
    // Hall: zwei Echos für die Glockentöne
    hall = ctx.createGain(); hall.gain.value = 1; hall.connect(master);
    var dl = ctx.createDelay(1.5), fb = ctx.createGain(); dl.delayTime.value = 0.48; fb.gain.value = 0.38;
    hall.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(master);
    return ctx;
  }
  /* Musik: langsame, zufällige Glockentöne aus einer Pentatonik (klingt immer harmonisch, wiederholt sich nie gleich) */
  var hall = null, takt = null, SKALA = [329.6, 370, 440, 493.9, 554.4, 659.3, 740, 880, 987.8];
  function glocke(f, laut, t) {
    var o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = f; o2.type = 'sine'; o2.frequency.value = f * 2.01;
    var g2 = ctx.createGain(); g2.gain.value = 0.25; o2.connect(g2); g2.connect(g);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(laut, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
    o.connect(g); g.connect(hall); o.start(t); o2.start(t); o.stop(t + 3.3); o2.stop(t + 3.3);
  }
  function musik(v) {
    clearTimeout(takt); if (!v || !ctx) return;
    (function weiter() {
      if (!an) return;
      var t = ctx.currentTime + 0.05, n = Math.random() < 0.3 ? 2 : 1;
      for (var k = 0; k < n; k++) glocke(SKALA[Math.floor(Math.random() * SKALA.length)], 0.06 + Math.random() * 0.03, t + k * 0.42);
      takt = setTimeout(weiter, 1800 + Math.random() * 2600);
    })();
  }
  function setzeTon(v, merken) {
    an = v; if (merken) ls(TON, v ? 'an' : 'aus');
    // iPhone: Ohne das bleibt Web Audio stumm, solange der Lautlos-Schalter an ist. Wer hier „Ton an“ wählt, will ihn hören.
    if (v) { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {} }
    if (v && audio()) { ctx.resume(); master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0.5, ctx.currentTime, 1.2); }
    else if (ctx) master.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
    musik(v);
    var b = document.getElementById('tonBtn');
    if (b) { b.classList.toggle('an', v); b.querySelector('b').textContent = v ? 'an' : 'aus'; b.setAttribute('aria-pressed', v ? 'true' : 'false'); }
  }
  /* Solange das Kind sich selbst aufnimmt (sprechen.js): Musik und Klicks weg, die Einstellung bleibt.
     Am iPhone sperrt die Tonart „playback“ das Mikrofon, darum so lange „auto“. */
  var pausiert = false;
  function pause(v) {
    pausiert = v;
    try { if (navigator.audioSession) navigator.audioSession.type = !v && an ? 'playback' : 'auto'; } catch (e) {}
    if (!an || !ctx) return;
    master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(v ? 0 : 0.5, ctx.currentTime, v ? 0.05 : 1.2);
  }
  function klick(hoch) {
    if (!an || !ctx || pausiert) return;
    var o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.type = 'sine'; o.frequency.setValueAtTime(hoch ? 880 : 660, t); o.frequency.exponentialRampToValueAtTime(hoch ? 1320 : 520, t + 0.12);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.08, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.3);
  }
  /* Signaltöne: richtig (zwei Töne aufwärts), falsch (weich abwärts), geschafft (kleine Fanfare) */
  function ton(f, t, dauer, laut, typ) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = typ || 'triangle'; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(laut, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dauer + 0.05);
  }
  function signal(art) {
    if (!an || !ctx) return;
    var t = ctx.currentTime + 0.02;
    if (art === 'richtig') { ton(784, t, 0.25, 0.09); ton(1175, t + 0.1, 0.4, 0.09); }
    else if (art === 'falsch') { ton(330, t, 0.3, 0.07, 'sine'); ton(262, t + 0.14, 0.45, 0.07, 'sine'); }
    else if (art === 'geschafft') { [523, 659, 784, 1047].forEach(function (f, i) { ton(f, t + i * 0.11, 0.6, 0.08); }); ton(1568, t + 0.48, 0.9, 0.04, 'sine'); }
    else if (art === 'fertig') { ton(523, t, 0.3, 0.06); ton(659, t + 0.12, 0.45, 0.06); }
  }
  window.LK_TON = { klick: klick, signal: signal, pause: pause, an: function () { return an; } };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button,.node,a'); if (!b || b.id === 'tonBtn' || b.classList.contains('opt')) return;
    klick(b.classList && (b.classList.contains('go') || b.classList.contains('node')));
  }, true);

  /* ---------- Ton-Schalter in der Kopfzeile ---------- */
  function schalter() {
    var box = document.querySelector('.tbtns'); if (!box || document.getElementById('tonBtn')) return;
    var b = document.createElement('button');
    b.className = 'btn rund tonbtn'; b.id = 'tonBtn'; b.type = 'button'; b.title = 'Ton an / aus';
    b.innerHTML = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
      '<svg class="lsp" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path class="w" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/><path class="x" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>' +
      'Ton <b>aus</b>';
    b.addEventListener('click', function () { setzeTon(!an, true); });
    box.insertBefore(b, document.getElementById('themeBtn'));
    b.setAttribute('aria-pressed', 'false');
  }

  /* ---------- Überlagerung ---------- */
  var gewaehlt = ls(TON);
  if (ss(SES) && !zeigen) { document.addEventListener('DOMContentLoaded', schalter); return; }
  ss(SES, '1');

  var MARKE = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="5" fill="currentColor"/><ellipse cx="16" cy="16" rx="13" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.4" transform="rotate(-24 16 16)"/><circle cx="27.4" cy="10.9" r="2" fill="var(--accent)"/></svg>';
  var KH = '<svg class="kh" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M8 30v-4a16 16 0 0 1 32 0v4"/><rect x="6" y="28" width="8" height="12" rx="3" fill="currentColor"/><rect x="34" y="28" width="8" height="12" rx="3" fill="currentColor"/></svg>';
  var LS_AN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  var LS_AUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';

  var el = document.createElement('div');
  el.className = 'ein'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Lernlandkarte startet');
  el.innerHTML = '<canvas aria-hidden="true"></canvas><div class="eb"></div>';
  document.body.insertBefore(el, document.body.firstChild);
  var eb = el.querySelector('.eb');

  /* Hintergrund: Sterne ziehen langsam vorbei (wie ein Flug durchs All) */
  var cv = el.querySelector('canvas'), g2 = cv.getContext('2d'), sterne = [], lauf = true, tempo = 0.6;
  function groesse() { var d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; g2.setTransform(d, 0, 0, d, 0, 0); }
  groesse(); addEventListener('resize', groesse);
  for (var i = 0; i < 160; i++) sterne.push({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() });
  var farbe = getComputedStyle(root).getPropertyValue('--ink').trim() || '#fff';
  var akz = getComputedStyle(root).getPropertyValue('--accent').trim() || '#f60';
  /* Thema Unterwasser: statt der Sterne steigen Luftblasen auf */
  function blasen(w, h) {
    g2.strokeStyle = farbe;
    for (var i = 0; i < 70; i++) {
      var s = sterne[i], r = 2 + s.z * 9;
      s.y -= (0.0012 + s.z * 0.0028) * tempo * 1.6; if (s.y < -1.1) { s.y = 1.1; s.x = Math.random() * 2 - 1; }
      var x = w / 2 + s.x * w / 2 + Math.sin(s.y * 9 + i) * 8, y = h / 2 + s.y * h / 2;
      g2.globalAlpha = 0.2 + s.z * 0.35; g2.lineWidth = 1.2;
      g2.beginPath(); g2.arc(x, y, r, 0, 6.283); g2.stroke();
      g2.beginPath(); g2.arc(x, y, r * 0.62, 3.4, 4.4); g2.stroke();
    }
    g2.globalAlpha = 1;
  }
  function male() {
    if (!lauf) return;
    var w = innerWidth, h = innerHeight, cx = w / 2, cy = h / 2;
    g2.clearRect(0, 0, w, h);
    if (root.dataset.welt === 'wasser') { blasen(w, h); requestAnimationFrame(male); return; }
    for (var i = 0; i < sterne.length; i++) {
      var s = sterne[i], z0 = s.z;
      s.z -= 0.0025 * tempo; if (s.z <= 0.02) { s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; s.z = 1; continue; }
      var x = cx + s.x / s.z * w * 0.35, y = cy + s.y / s.z * h * 0.35, x0 = cx + s.x / z0 * w * 0.35, y0 = cy + s.y / z0 * h * 0.35;
      var a = Math.min(1, (1 - s.z) * 1.4);
      g2.strokeStyle = i % 23 === 0 ? akz : farbe; g2.globalAlpha = a * 0.7; g2.lineWidth = Math.max(0.6, (1 - s.z) * 2);
      g2.beginPath(); g2.moveTo(x0, y0); g2.lineTo(x + (x - x0) * 4 * tempo, y + (y - y0) * 4 * tempo); g2.stroke();
    }
    g2.globalAlpha = 1;
    requestAnimationFrame(male);
  }
  if (!still) requestAnimationFrame(male);

  function tonFrage(weiter) {
    eb.innerHTML = KH + '<p class="hint">Mit Kopfhörern am schönsten</p>' +
      '<div class="wahl"><button type="button" data-t="an">' + LS_AN + 'Ton an</button><span class="dot" aria-hidden="true"></span><button type="button" data-t="aus">' + LS_AUS + 'Ton aus</button></div>' +
      '<p class="klein">Du kannst den Ton jederzeit oben wieder ändern.</p>';
    eb.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { setzeTon(b.dataset.t === 'an', true); weiter(); });
    });
  }

  function laden() {
    var U = 2 * Math.PI * 49;
    eb.innerHTML = '<div class="ring"><svg class="kreis" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="einVerlauf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--accent-2,var(--accent))"/></linearGradient></defs>' +
      '<circle class="spur" cx="50" cy="50" r="49"/><circle class="lauf" cx="50" cy="50" r="49" stroke-dasharray="' + U + '" stroke-dashoffset="' + U + '"/><circle class="sat" cx="99" cy="50" r="1.6"/></svg>' +
      '<div class="marke">' + MARKE + 'Lernlandkarte</div></div>';
    var stand = document.createElement('div'); stand.className = 'stand'; stand.setAttribute('role', 'status');
    stand.innerHTML = '<span>[ Karte wird geladen ]</span><b>0%</b>';
    el.appendChild(stand);
    var skip = document.createElement('button'); skip.className = 'skip'; skip.type = 'button'; skip.textContent = 'Überspringen';
    el.appendChild(skip);
    var lauf2 = el.querySelector('.lauf'), sat = el.querySelector('.sat'), zahl = stand.querySelector('b');
    var p = 0, t0 = performance.now(), fertig = false;
    function bereit() { var pn = document.getElementById('panel'); return pn && pn.children.length > 0; }
    function schritt(t) {
      if (fertig) return;
      var ziel = bereit() ? 100 : Math.min(92, (t - t0) / 18);   // ohne fertige Karte höchstens 92 %
      p += (ziel - p) * (still ? 1 : 0.08); if (ziel - p < 0.4) p = ziel;
      if (t - t0 < 900 && p > (t - t0) / 9) p = (t - t0) / 9;        // mindestens ~1 Sekunde zum Ansehen
      lauf2.style.strokeDashoffset = U * (1 - p / 100);
      var w = (p / 100) * 2 * Math.PI; sat.setAttribute('cx', 50 + 49 * Math.cos(w)); sat.setAttribute('cy', 50 + 49 * Math.sin(w));
      zahl.textContent = Math.round(p) + '%';
      if (p >= 100) return ende();
      if (t - t0 > 8000) return ende();
      requestAnimationFrame(schritt);
    }
    function ende() {
      if (fertig) return; fertig = true; tempo = 3;
      setTimeout(function () { el.classList.add('weg'); }, still ? 0 : 250);
      setTimeout(function () { lauf = false; el.remove(); }, 1100);
    }
    skip.addEventListener('click', ende);
    el.addEventListener('click', function (e) { if (e.target === el || e.target === cv) ende(); });
    requestAnimationFrame(schritt);
  }

  if (!gewaehlt || zeigen) tonFrage(laden); else laden();
  document.addEventListener('DOMContentLoaded', function () { schalter(); if (gewaehlt === 'an') {
    // Browser erlauben Ton erst nach einer Berührung: beim ersten Antippen weich einblenden
    var einmal = function () { setzeTon(true, false); removeEventListener('pointerdown', einmal, true); };
    addEventListener('pointerdown', einmal, true); var b = document.getElementById('tonBtn'); if (b) { b.classList.add('an'); b.querySelector('b').textContent = 'an'; }
  } });
})();
