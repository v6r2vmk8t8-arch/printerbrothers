/* Lernlandkarte – Hintergrundmusik: jedes Thema hat sein eigenes Stück, live im Browser erzeugt (keine Audiodateien).
   Jedes Stück: baue(ctx) → { aus: Ausgang, plane(bis): Töne bis zu diesem Zeitpunkt vormerken, ende(): aufräumen }.
   Abgespielt wird in einstieg.js; wechselt das Thema, wechselt die Musik von selbst mit.
   Neues Thema dazu: Eintrag in LK_MUSIK mit derselben id wie in themen.js. Fehlt er, spielt das erste Stück. */
(function () {
  'use strict';

  /* Rauschen in Stereo; Anfang und Ende überblendet, damit die Schleife nicht knackst. rosa = weicher, weniger Zischen */
  function rauschen(ctx, sek, rosa) {
    var r = ctx.sampleRate, n = Math.floor(sek * r), ue = Math.floor(r / 2), buf = ctx.createBuffer(2, n, r);
    for (var c = 0; c < 2; c++) {
      var x = new Float32Array(n + ue), d = buf.getChannelData(c), b0 = 0, b1 = 0, b2 = 0, i;
      for (i = 0; i < x.length; i++) {
        var w = Math.random() * 2 - 1;
        if (rosa) { b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0527; w = (b0 + b1 + b2 + w * 0.1848) * 0.2; }
        x[i] = w;
      }
      for (i = 0; i < n; i++) d[i] = i < ue ? x[i] * Math.sqrt(i / ue) + x[n + i] * Math.sqrt(1 - i / ue) : x[i];
    }
    return buf;
  }

  /* ---------- Weltall (Bunt): breite, warme Klangflächen mit viel Raum und eine leise, singende Stimme.
     Alles schwillt langsam an und ab, keine angeschlagenen Töne. ---------- */
  function weltall(ctx) {
    var aus = ctx.createGain(), misch = ctx.createGain(), AKK = 9.6, naechst = 0, nr = 0;
    // Hall: ausklingendes Rauschen, dumpfer werdend
    var hall = ctx.createConvolver(), n = Math.floor(3.6 * ctx.sampleRate), ir = ctx.createBuffer(2, n, ctx.sampleRate);
    for (var c = 0; c < 2; c++) for (var i = 0, d = ir.getChannelData(c), l = 0; i < n; i++) {
      var z = i / n; l += (Math.random() * 2 - 1 - l) * (0.5 - 0.42 * z); d[i] = l * Math.pow(1 - z, 2.4);
    }
    hall.buffer = ir;
    var nass = ctx.createGain(); nass.gain.value = 0.7; misch.connect(aus); misch.connect(hall); hall.connect(nass); nass.connect(aus);
    // Klangflächen laufen durch einen Filter, der sich ganz langsam öffnet und schließt
    var lp = ctx.createBiquadFilter(), lfo = ctx.createOscillator(), hub = ctx.createGain();
    lp.type = 'lowpass'; lp.frequency.value = 620; lp.Q.value = 0.4; lfo.frequency.value = 0.035; hub.gain.value = 240;
    lfo.connect(hub); hub.connect(lp.frequency); lfo.start(); lp.connect(misch);
    // D-Dur, acht Akkorde (MIDI): Bass, vier Töne Fläche, zwei Töne für die Stimme
    var FOLGE = [
      [38, 57, 62, 64, 66, 69, 66], [35, 54, 57, 62, 66, 66, 62], [43, 55, 59, 62, 66, 62, 64], [45, 55, 59, 62, 64, 64, 62],
      [38, 57, 61, 62, 66, 69, 71], [42, 57, 61, 64, 66, 69, 66], [43, 55, 59, 62, 69, 71, 69], [45, 57, 59, 62, 64, 64, 66]
    ];
    function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
    function schwell(f, t, lang, auf, laut, typ, ziel, versatz) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = typ; o.frequency.value = f; o.detune.value = versatz || 0;
      g.gain.value = 0; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut, t + auf);
      g.gain.setValueAtTime(laut, t + lang - auf); g.gain.linearRampToValueAtTime(0, t + lang);
      o.connect(g); g.connect(ziel); o.start(t); o.stop(t + lang + 0.1);
      return o;
    }
    function stimme(m, t, lang) {
      var o = schwell(hz(m), t, lang, 1.3, 0.035, 'sine', misch), v = ctx.createOscillator(), vg = ctx.createGain();
      v.frequency.value = 4.6; vg.gain.value = 5; v.connect(vg); vg.connect(o.detune); v.start(t); v.stop(t + lang + 0.1);
    }
    return {
      aus: aus,
      plane: function (bis) {
        if (naechst < ctx.currentTime) naechst = ctx.currentTime + 0.08;
        while (naechst < bis) {
          var a = FOLGE[nr % 8], t = naechst, k;
          for (k = 1; k < 5; k++) { schwell(hz(a[k]), t, AKK + 3.2, 3.2, 0.026, 'sawtooth', lp, -6); schwell(hz(a[k]), t, AKK + 3.2, 3.2, 0.026, 'sawtooth', lp, 6); }
          schwell(hz(a[0]), t, AKK + 2.4, 2.4, 0.042, 'triangle', lp);
          if (nr % 8 > 1 || nr > 7) {   // die Stimme kommt erst später dazu und macht immer wieder Pause
            if (Math.random() < 0.75) stimme(a[5], t + 1.8, 4.2);
            if (Math.random() < 0.6) stimme(a[6], t + 5.6, 4.6);
          }
          naechst += AKK; nr++;
        }
      },
      ende: function () { lfo.stop(); aus.disconnect(); }
    };
  }

  /* ---------- Meeresrauschen (Unterwasser): Wellen, die unregelmäßig heranrollen und auslaufen ---------- */
  function meer(ctx) {
    var aus = ctx.createGain(), naechst = 0, buf = rauschen(ctx, 7, true);
    // gleichmäßiges, tiefes Grundrauschen
    var tief = ctx.createBiquadFilter(); tief.type = 'highpass'; tief.frequency.value = 90; tief.connect(aus);   // ohne Brummen
    var grund = ctx.createBufferSource(), glp = ctx.createBiquadFilter(), gg = ctx.createGain();
    grund.buffer = buf; grund.loop = true; glp.type = 'lowpass'; glp.frequency.value = 420; gg.gain.value = 0.07;
    grund.connect(glp); glp.connect(gg); gg.connect(tief); grund.start();
    function zug(t, auf, ab, laut, art, f0, f1) {
      var q = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      q.buffer = buf; q.loop = true; f.type = art; f.Q.value = 0.3;
      f.frequency.value = f0; f.frequency.setValueAtTime(f0, t); f.frequency.linearRampToValueAtTime(f1, t + auf); f.frequency.setTargetAtTime(f0, t + auf, ab * 0.4);
      g.gain.value = 0; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut * 0.35, t + auf * 0.6); g.gain.linearRampToValueAtTime(laut, t + auf);
      g.gain.setTargetAtTime(0, t + auf, ab * 0.28);
      q.connect(f); f.connect(g); g.connect(tief); q.start(t, Math.random() * 6); q.stop(t + auf + ab * 1.8);
    }
    return {
      aus: aus,
      plane: function (bis) {
        if (naechst < ctx.currentTime) naechst = ctx.currentTime + 0.08;
        while (naechst < bis) {
          var auf = 2.6 + Math.random() * 1.4, ab = 4.5 + Math.random() * 2, laut = 0.7 + Math.random() * 0.3;
          zug(naechst, auf, ab, 0.4 * laut, 'lowpass', 380, 1500);                  // Welle
          zug(naechst + auf * 0.75, 1.1, ab * 1.1, 0.085 * laut, 'highpass', 1800, 2400);   // Gischt, die ausläuft
          naechst += auf + ab * (0.55 + Math.random() * 0.45);
        }
      },
      ende: function () { grund.stop(); aus.disconnect(); }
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

  window.LK_MUSIK = [   // thema = id in themen.js
    { thema: 'bunt', name: 'Weltall-Klänge', baue: weltall },
    { thema: 'profi', name: 'Ruhiger Beat', baue: beat },
    { thema: 'wasser', name: 'Meeresrauschen', baue: meer }
  ];
})();
