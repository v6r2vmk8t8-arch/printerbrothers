/* Lernlandkarte – Hintergrundmusik zur Auswahl, live im Browser erzeugt (keine Audiodateien).
   Jedes Stück: baue(ctx) → { aus: Ausgang, plane(bis): Töne bis zu diesem Zeitpunkt vormerken, ende(): aufräumen }.
   Abgespielt wird in einstieg.js, gewählt im Themen-Fenster (themen.js).
   Neues Stück dazu: Eintrag in LK_MUSIK ergänzen, das Fenster zeigt ihn von selbst. */
(function () {
  'use strict';

  /* ---------- Sternenklang: Klangteppich und zufällige Glockentöne ---------- */
  function sterne(ctx) {
    var aus = ctx.createGain(), dauer = [], naechst = 0;
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(aus);
    [110, 164.8, 246.9, 329.6].forEach(function (f, i) {   // A2, E3, H3, E4: ruhiger Quint-Klang
      var o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain();
      o.type = i ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = (i % 2 ? 6 : -5);
      g.gain.value = 0.05 / (i + 1);
      l.frequency.value = 0.05 + i * 0.03; lg.gain.value = 0.03 / (i + 1); l.connect(lg); lg.connect(g.gain);
      o.connect(g); g.connect(lp); o.start(); l.start(); dauer.push(o, l);
    });
    // Hall: zwei Echos für die Glockentöne
    var hall = ctx.createGain(), dl = ctx.createDelay(1.5), fb = ctx.createGain();
    hall.connect(aus); dl.delayTime.value = 0.48; fb.gain.value = 0.38;
    hall.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(aus);
    // Pentatonik: klingt immer harmonisch, wiederholt sich nie gleich
    var SKALA = [329.6, 370, 440, 493.9, 554.4, 659.3, 740, 880, 987.8];
    function glocke(f, laut, t) {
      var o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f; o2.type = 'sine'; o2.frequency.value = f * 2.01;
      var g2 = ctx.createGain(); g2.gain.value = 0.25; o2.connect(g2); g2.connect(g);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(laut, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
      o.connect(g); g.connect(hall); o.start(t); o2.start(t); o.stop(t + 3.3); o2.stop(t + 3.3);
    }
    return {
      aus: aus,
      plane: function (bis) {
        naechst = Math.max(naechst, ctx.currentTime + 0.05);
        while (naechst < bis) {
          var n = Math.random() < 0.3 ? 2 : 1;
          for (var k = 0; k < n; k++) glocke(SKALA[Math.floor(Math.random() * SKALA.length)], 0.06 + Math.random() * 0.03, naechst + k * 0.42);
          naechst += 1.8 + Math.random() * 2.6;
        }
      },
      ende: function () { dauer.forEach(function (o) { o.stop(); }); aus.disconnect(); }
    };
  }

  /* Lautstärke immer zuerst auf 0 stellen: sonst knackst der erste Ton-Punkt hörbar. */
  /* ---------- Ruhiger Beat: warme Akkorde, weicher Bass, leises Schlagzeug (70 Schläge/Minute), keine hellen Töne ---------- */
  function beat(ctx) {
    var S = 60 / 70, TAKT = 4 * S, aus = ctx.createGain(), naechst = 0, nr = 0, zart = false;
    var warm = ctx.createBiquadFilter(); warm.type = 'lowpass'; warm.frequency.value = 1100; warm.Q.value = 0.3; warm.connect(aus);
    // Rauschen für Besen und Snare, einmal erzeugt
    var buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // Akkordfolge über 8 Takte (MIDI-Noten): Bass + vier Töne in mittlerer Lage
    var FOLGE = [
      [41, 57, 60, 64, 67], [40, 55, 59, 62, 67], [38, 57, 60, 62, 65], [43, 55, 59, 62, 64],
      [41, 57, 60, 64, 67], [43, 55, 59, 62, 65], [36, 55, 59, 62, 64], [45, 55, 57, 60, 64]
    ];
    function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
    function note(f, t, lang, laut, typ, an) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = typ; o.frequency.value = f; o.detune.value = Math.random() * 8 - 4;
      g.gain.value = 0; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut, t + an);
      g.gain.setTargetAtTime(laut * 0.45, t + an, lang * 0.3); g.gain.setTargetAtTime(0, t + lang, 0.18);
      o.connect(g); g.connect(warm); o.start(t); o.stop(t + lang + 1.2);
    }
    function rausch(t, art, freq, lang, laut) {
      var q = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      q.buffer = buf; f.type = art; f.frequency.value = freq;
      g.gain.value = 0; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut, t + 0.006); g.gain.setTargetAtTime(0, t + 0.006, lang / 3);
      q.connect(f); f.connect(g); g.connect(aus); q.start(t, Math.random() * 0.4, lang + 0.2);
    }
    function bumm(t, laut) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.12);
      g.gain.value = 0; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut, t + 0.008); g.gain.setTargetAtTime(0, t + 0.03, 0.09);
      o.connect(g); g.connect(aus); o.start(t); o.stop(t + 0.7);
    }
    function akkord(a, t, lang, laut) {
      a.slice(1).forEach(function (m, k) { note(hz(m), t + k * 0.018, lang, laut, 'triangle', 0.05); });
    }
    function takt(t) {
      var a = FOLGE[nr % 8], swing = 0.09 * S;
      if (nr % 8 === 0) zart = nr > 0 && Math.random() < 0.3;   // manchmal acht Takte fast ohne Schlagzeug
      akkord(a, t, 2.3 * S, 0.05);
      if (Math.random() < 0.6) akkord(a, t + 2.5 * S + swing, 1.1 * S, 0.034);
      note(hz(a[0]), t, 1.6 * S, 0.13, 'triangle', 0.03);
      note(hz(a[0] + (Math.random() < 0.4 ? 7 : 0)), t + 2.5 * S + swing, 1.0 * S, 0.1, 'triangle', 0.03);
      if (!zart) {
        bumm(t, 0.2); bumm(t + 2.5 * S + swing, 0.13);
        rausch(t + S, 'bandpass', 1500, 0.16, 0.055); rausch(t + 3 * S, 'bandpass', 1500, 0.16, 0.055);
      }
      for (var k = 0; k < 8; k++) rausch(t + k * S / 2 + (k % 2 ? swing : 0), 'highpass', 6000, 0.05, (k % 2 ? 0.007 : 0.012) * (zart ? 0.6 : 1));
      nr++;
    }
    return {
      aus: aus,
      plane: function (bis) {
        if (naechst < ctx.currentTime) naechst = ctx.currentTime + 0.08;
        while (naechst < bis) { takt(naechst); naechst += TAKT; }
      },
      ende: function () { aus.disconnect(); }
    };
  }

  window.LK_MUSIK = [
    { id: 'sterne', name: 'Sternenklang', text: 'Schwebend, mit Glockentönen', baue: sterne },
    { id: 'beat', name: 'Ruhiger Beat', text: 'Warm und sanft, ohne Glockentöne', baue: beat }
  ];
})();
