/* Lernlandkarte – Einstieg für die Design-Entwürfe „Orbit“ und „Nebel“ (nur aktiv mit <html data-look>).
   1. Beim ersten Mal: Ton an oder aus wählen (Standard: aus, Wahl bleibt im Gerät).
   2. Ladekreis mit Prozent, bis die Karte bereit ist (einmal pro Sitzung, antippen = überspringen).
   3. Ton-Schalter oben in der Kopfzeile. Ton = leiser Weltraum-Klangteppich + sanfte Klicks, ohne Audiodateien.
   Vorschau: ?ein=zeigen zeigt den Einstieg erneut (auch die Ton-Frage). */
(function () {
  'use strict';
  var root = document.documentElement;
  if (!root.dataset.look) return;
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
    return ctx;
  }
  function setzeTon(v, merken) {
    an = v; if (merken) ls(TON, v ? 'an' : 'aus');
    if (v && audio()) { ctx.resume(); master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0.5, ctx.currentTime, 1.2); }
    else if (ctx) master.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
    var b = document.getElementById('tonBtn');
    if (b) { b.classList.toggle('an', v); b.querySelector('b').textContent = v ? 'an' : 'aus'; b.setAttribute('aria-pressed', v ? 'true' : 'false'); }
  }
  function klick(hoch) {
    if (!an || !ctx) return;
    var o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.type = 'sine'; o.frequency.setValueAtTime(hoch ? 880 : 660, t); o.frequency.exponentialRampToValueAtTime(hoch ? 1320 : 520, t + 0.12);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.08, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.3);
  }
  window.LK_TON = { klick: klick, an: function () { return an; } };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button,.node,a'); if (!b || b.id === 'tonBtn') return;
    klick(b.classList && (b.classList.contains('go') || b.classList.contains('node')));
  }, true);

  /* ---------- Ton-Schalter in der Kopfzeile ---------- */
  function schalter() {
    var box = document.querySelector('.tbtns'); if (!box || document.getElementById('tonBtn')) return;
    var b = document.createElement('button');
    b.className = 'btn rund tonbtn'; b.id = 'tonBtn'; b.type = 'button'; b.title = 'Ton an / aus';
    b.innerHTML = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>Ton <b>aus</b>';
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
  function male() {
    if (!lauf) return;
    var w = innerWidth, h = innerHeight, cx = w / 2, cy = h / 2;
    g2.clearRect(0, 0, w, h);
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
