/* Lernlandkarte – 3D-Vorturner für die Bewegungspausen (siehe bewegung.js)
   Eine Figur aus runden Formen macht jede Übung räumlich vor. Alles entsteht im Browser, ohne Modell- oder Videodateien.

   Aufbau: Jede Übung in UEB ist eine Funktion, die zu einer Zeit t (Sekunden) eine Haltung liefert: Lage von Becken,
   Brustkorb und Kopf, dazu wo Hände und Füße sein sollen. Knie und Ellbogen werden daraus berechnet (gelenk()).
   So bleiben Füße auf dem Boden und Hände an der Wand.
   Achsen: y = oben, z = Blickrichtung der Figur, x = ihre linke Seite. Maße in Metern (Figur etwa 1,55 m groß).

   FIGUR3D.zeige(behälter, art, { farbe: '#hex', akzent: '#hex', hell: bool, still: bool, text: fn }) → true, wenn 3D geht
   FIGUR3D.stopp()                 Animation anhalten
   FIGUR3D.bild(t)                 ein einzelnes Bild zur Zeit t zeichnen (zum Prüfen) */
(function () {
  'use strict';
  var T = window.LK3;
  if (!T) return;

  var PI = Math.PI, GRAD = PI / 180;
  var L = { ober: 0.37, unter: 0.36, arm: 0.25, vor: 0.235, huefteX: 0.075, huefteH: -0.04, taille: 0.1, schulterX: 0.158, schulterH: 0.285, hals: 0.32, kopf: 0.155, knoechel: 0.075 };
  var STAND = L.knoechel + L.ober + L.unter - L.huefteH - 0.0015;   // Höhe des Beckens im aufrechten Stand

  /* ---------- kleine Helfer ---------- */
  function V(x, y, z) { return new T.Vector3(x, y, z); }
  function mix(a, b, k) { return a + (b - a) * k; }
  function klemm(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function weich(x) { x = klemm(x, 0, 1); return x * x * (3 - 2 * x); }
  function welle(p) { return 0.5 - 0.5 * Math.cos(2 * PI * p); }          // 0 → 1 → 0
  function rest(t, d) { return ((t % d) + d) % d; }
  // Schlüsselwerte: [[Zeit, Wert], …], dazwischen weich
  function weg(t, ks) {
    if (t <= ks[0][0]) return ks[0][1];
    for (var i = 1; i < ks.length; i++) if (t <= ks[i][0]) return mix(ks[i - 1][1], ks[i][1], weich((t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0])));
    return ks[ks.length - 1][1];
  }
  function paar(f) { f(1, 'L'); f(-1, 'R'); }                             // links = +x, rechts = −x

  /* ---------- Haltungen ----------
     becken [x,y,z], bDreh/kDreh/kopfDreh [vor, drehen, seitlich] in Grad (Brustkorb zum Becken, Kopf zum Brustkorb)
     fL/fR { p:[x,y,z] Knöchel, spitze: Grad (Ferse hoch), aus: Grad nach außen, knie:[Richtung] }
     hL/hR { p:[…] Handgelenk ab Schulter (im Brustkorb), welt:[…] stattdessen im Raum, ell:[Richtung Ellbogen], finger, flaeche,
                 amKopf 0–1 mit kopfP:[…] = Handgelenk zu einem Punkt am Kopf ziehen } */
  function haltung() {
    var h = { becken: [0, STAND, 0], bDreh: [0, 0, 0], kDreh: [0, 0, 0], kopfDreh: [0, 0, 0], schulter: 0, bauch: 0, blinzel: 0, mund: 0, faust: 0 };
    paar(function (s, n) {
      h['f' + n] = { p: [s * 0.085, L.knoechel, 0], spitze: 0, aus: 8 };
      h['h' + n] = { p: [s * 0.07, -0.465, 0.03] };
    });
    return h;
  }
  function steh(h, tiefe) { h.becken[1] = STAND - (tiefe || 0); }

  function hampel(t, h) {
    var d = 1.15, p = rest(t, d) / d, auf = weg(p, [[0.06, 0], [0.44, 1], [0.56, 1], [0.94, 0]]);
    var q = rest(p * 2, 1), luft = q > 0.14 && q < 0.86 ? Math.sin(PI * (q - 0.14) / 0.72) * 0.085 : 0;
    var feder = q < 0.14 ? 1 - q / 0.14 : q > 0.86 ? (q - 0.86) / 0.14 : 0;
    var bx = mix(0.075, 0.3, auf);
    h.becken[1] = STAND - (1 - Math.cos(Math.asin((bx - L.huefteX) / 0.73))) * 0.73 - feder * 0.035 + luft;
    paar(function (s, n) {
      h['f' + n] = { p: [s * bx, L.knoechel + luft + (luft > 0 ? 0.02 : 0), 0], spitze: luft * 380, aus: mix(6, 20, auf), knie: [s * mix(0.1, 0.5, auf), 0, 1] };
      var a = mix(10, 166, auf) * GRAD;
      h['h' + n] = { p: [s * Math.sin(a) * 0.475, -Math.cos(a) * 0.475, 0.05], ell: [s * Math.cos(a) * 0.6, Math.sin(a) * 0.6, -0.5] };
    });
    h.mund = 1;
  }

  var UEB = {
    jack: { cam: { yaw: 18, hoehe: 0.92, sicht: 2.12 }, ruhe: 0.55, f: hampel },
    abc: { cam: { yaw: 18, hoehe: 0.92, sicht: 2.12 }, ruhe: 0.55, f: hampel, text: function (t) { return String.fromCharCode(65 + Math.floor((t + 0.55) / 1.15) % 26); } },

    storch: { cam: { yaw: 28, hoehe: 0.82, sicht: 1.86 }, ruhe: 2, text: function (t) { var q = rest(t, 10); return q > 4.1 && q < 5.4 || q > 9.1 ? 'Bein wechseln' : ''; }, f: function (t, h) {
      var q = rest(t, 10);
      var re = weg(q, [[0, 0], [0.8, 1], [4.2, 1], [4.9, 0], [10, 0]]), li = weg(q, [[5, 0], [5.8, 1], [9.2, 1], [9.9, 0]]);
      var wack = Math.sin(t * 2.1) * 0.6 + Math.sin(t * 3.7) * 0.4, seite = (re - li);              // rechtes Bein oben → Gewicht links
      h.becken[0] = seite * 0.075 + wack * 0.006; steh(h, 0.012);
      h.bDreh = [0, 0, seite * 2 + wack * 0.8]; h.kDreh = [2, 0, -seite * 2 - wack * 2]; h.kopfDreh = [0, 0, wack * 1.5];
      paar(function (s, n) {
        var k = s < 0 ? re : li;
        h['f' + n] = { p: [mix(s * 0.075, s * 0.03 + seite * 0.02, k), L.knoechel + k * 0.36, k * 0.05], spitze: k * 28, aus: mix(6, 2, k), knie: [s * 0.12, 0, 1] };
        var a = (84 + Math.sin(t * 2.4) * 9 + s * wack * 5) * GRAD * mix(0.86, 1, Math.max(re, li));
        h['h' + n] = { p: [s * Math.sin(a) * 0.475, -Math.cos(a) * 0.475, 0.02], ell: [0, -0.5, -0.6], flaeche: [0, -1, 0] };
      });
    } },

    beuge: { cam: { yaw: 58, hoehe: 0.78, sicht: 1.86 }, ruhe: 1.5, f: function (t, h) {
      var k = weg(rest(t, 3.4), [[0.2, 0], [1.4, 1], [1.8, 1], [2.9, 0], [3.4, 0]]);
      h.becken = [0, mix(STAND, 0.46, k), -0.2 * k];
      h.bDreh = [30 * k, 0, 0]; h.kDreh = [6 * k, 0, 0]; h.kopfDreh = [-28 * k, 0, 0];
      paar(function (s, n) {
        h['f' + n] = { p: [s * 0.13, L.knoechel, 0], aus: 16, knie: [s * 0.32, 0, 1] };
        var a = mix(6, 90 + 34, k) * GRAD;                          // waagrecht nach vorne, Vorneigung ausgeglichen
        h['h' + n] = { p: [s * mix(0.06, -0.02, k), -Math.cos(a) * 0.475, Math.sin(a) * 0.475], ell: [s * 0.6, -0.5, -0.3], flaeche: [0, -k, -0.2 + k * 0.1] };
      });
    } },

    kreuz: { cam: { yaw: 16, hoehe: 0.82, sicht: 1.82 }, ruhe: 0.65, f: function (t, h) {
      var q = rest(t, 2.6);
      var li = weg(q, [[0.05, 0], [0.55, 1], [0.8, 1], [1.25, 0]]), re = weg(q, [[1.35, 0], [1.85, 1], [2.1, 1], [2.55, 0]]);   // li: linkes Knie zum rechten Ellbogen
      var s0 = li - re, k = li + re;
      h.becken = [-s0 * 0.07, STAND - 0.015, -0.03 * k];
      h.bDreh = [-6 * k, -s0 * 4, 0]; h.kDreh = [34 * k, s0 * 42, s0 * -14]; h.kopfDreh = [-14 * k, -s0 * 14, 0];
      paar(function (s, n) {
        var b = s > 0 ? li : re, a = s > 0 ? re : li;               // b: dieses Bein oben, a: dieser Arm kommt herunter
        h['f' + n] = { p: [s * mix(0.08, 0.03, b), L.knoechel + b * 0.5, b * 0.16], spitze: b * 22, aus: 5, knie: [-s * 0.18 * b, 0.25 * b, 1] };
        h['h' + n] = { p: [mix(s * 0.03, -s * 0.015, a), mix(0.17, 0.12, a), mix(0.02, 0.1, a)], ell: [s * mix(1, 0.05, a), mix(-0.1, -0.75, a), mix(0.1, 1, a)], finger: [-s * 0.5, 0.8, -0.3], flaeche: [-s, 0, 0] };
      });
    } },

    laufen: { cam: { yaw: 42, hoehe: 0.8, sicht: 1.82 }, ruhe: 0.18, f: function (t, h) {
      var d = 0.74, p = rest(t, d) / d;
      h.becken[1] = STAND - 0.03 + 0.05 * Math.abs(Math.sin(2 * PI * p)); h.bDreh = [5, Math.sin(2 * PI * p) * 7, 0]; h.kDreh = [4, -Math.sin(2 * PI * p) * 16, 0]; h.kopfDreh = [-6, Math.sin(2 * PI * p) * 9, 0];
      paar(function (s, n) {
        var q = rest(p + (s > 0 ? 0 : 0.5), 1), hub = q < 0.56 ? Math.pow(Math.sin(PI * q / 0.56), 1.3) : 0, sw = Math.cos(2 * PI * (q - 0.28));
        h['f' + n] = { p: [s * 0.07, L.knoechel + hub * 0.4, 0.02 - hub * 0.02 - (q < 0.28 ? Math.sin(PI * q / 0.28) * 0.13 : 0)], spitze: hub * 30 + (q < 0.2 ? 14 : 0), aus: 3, knie: [s * 0.05, 0.1, 1] };
        h['h' + n] = { p: [s * mix(0.05, -0.02, (1 - sw) / 2), -0.2 - 0.02 * sw, -0.17 * sw + 0.17], ell: [s * 0.35, -0.5, -1], flaeche: [-s, 0, 0] };
      });
      h.faust = 1; h.mund = 1;
    } },

    baum: { cam: { yaw: 10, hoehe: 0.92, sicht: 2.1 }, ruhe: 1.25, f: function (t, h) {
      var w = Math.sin(t * 2 * PI / 5), w2 = Math.sin(t * 2 * PI / 5 - 0.45);
      h.becken = [w * 0.045, STAND - 0.02, 0];                      // Becken weicht zur Gegenseite aus
      h.bDreh = [0, 0, w * 4]; h.kDreh = [0, 0, w * 19]; h.kopfDreh = [0, 0, w2 * 9];
      paar(function (s, n) {
        h['f' + n] = { p: [s * 0.13, L.knoechel, 0], aus: 10, knie: [s * 0.2, 0, 1] };
        var a = (166 - s * w2 * 7) * GRAD;
        h['h' + n] = { p: [s * Math.sin(a) * 0.475, -Math.cos(a) * 0.475, 0.03], ell: [s, 0, -0.2], finger: [s * 0.25 - w2 * 0.35, 1, 0], flaeche: [-s, 0, 0.2] };
      });
    } },

    kreisen: { cam: { yaw: 52, hoehe: 0.92, sicht: 2.12 }, ruhe: 0.9, text: function (t) { var q = rest(t, 12.4); return q < 4.6 ? 'nach vorne' : q < 9.4 ? 'nach hinten' : 'Schultern hoch und fallen lassen'; }, f: function (t, h) {
      var q = rest(t, 12.4), u = 0;
      function runden(x) { x = klemm(x, 0, 1); var e = 0.14; return (x < e ? x * x / (2 * e) : x > 1 - e ? 1 - e - (1 - x) * (1 - x) / (2 * e) : x - e / 2) / (1 - e); }
      if (q < 4.6) u = -runden((q - 0.1) / 4.4) * 3; else if (q < 9.4) u = runden((q - 4.8) / 4.4) * 3;
      var a = u * 2 * PI, hoch = q > 9.4 ? weg(rest(q - 9.4, 1.5), [[0.1, 0], [0.75, 1], [0.95, 1], [1.12, 0]]) : 0;
      h.schulter = hoch * 0.06 + (1 - Math.cos(a)) * 0.012;
      h.kDreh = [-3 * Math.sin(-a), 0, 0];
      paar(function (s, n) {
        // a = 0: Arm hängt. Nach vorne kreisen: hinten hoch, oben, vorne herunter
        var hinten = Math.max(0, -Math.sin(a)), aussen = 0.13 + 0.42 * hinten + 0.12 * (1 - Math.cos(a)) / 2;
        var r = V(s * aussen, -Math.cos(a), Math.sin(a) * (1 - 0.25 * hinten)).normalize().multiplyScalar(0.475);
        h['h' + n] = { p: [r.x, r.y, r.z], ell: [s * 0.7, Math.sin(a) * 0.3, -Math.cos(a) * 0.6], flaeche: [-s, 0, 0] };
        h['f' + n] = { p: [s * 0.11, L.knoechel, 0], aus: 8 };
      });
    } },

    namen: { cam: { yaw: 24, hoehe: 0.86, sicht: 1.9 }, ruhe: 2.6, text: function (t) { var q = rest(t, 12); return q < 4.2 ? 'rechter Arm' : q < 8.4 ? 'linker Arm' : 'mit dem Knie'; }, f: function (t, h) {
      var q = rest(t, 12), teil = q < 4.2 ? 0 : q < 8.4 ? 1 : 2, b = q - teil * 4.2, dauer = teil === 2 ? 3.6 : 4.2;
      var an = weg(b, [[0, 0], [0.5, 1], [dauer - 0.45, 1], [dauer, 0]]), z = klemm((b - 0.5) / (dauer - 1), 0, 1);
      var schl = z * 2 * PI * 3, sx = teil === 1 ? 1 : -1;          // Schreibschrift-Schlingen
      h.becken[1] = STAND - 0.01;
      var kn = teil === 2 ? an : 0;
      if (teil < 2) {
        var x = mix(-0.2, 0.2, z) + Math.sin(schl) * 0.065, y = 0.1 - Math.cos(schl) * 0.12, n = sx > 0 ? 'L' : 'R';
        var g = h['h' + n].p;
        h['h' + n] = { p: [mix(g[0], sx * 0.03 - x, an), mix(g[1], y, an), mix(g[2], 0.36, an)], ell: [sx * 0.7, -0.8, -0.2], flaeche: [0, -1, 0] };
        h.kDreh = [2 * an, -x * 34 * an, 0]; h.kopfDreh = [-y * 26 * an, -x * 55 * an, 0];
        h.spur = { hand: n, an: b > 0.5 && b < dauer - 0.45, neu: teil };
      } else {
        h.becken[0] = 0.075 * kn;
        h.fR = { p: [mix(-0.085, -0.06 + Math.sin(schl) * 0.05, kn), L.knoechel + kn * (0.38 - Math.cos(schl) * 0.05), kn * 0.1], spitze: kn * 25, aus: 4, knie: [-0.15 + Math.sin(schl) * 0.3 * kn, 0, 1] };
        paar(function (s, m) { h['h' + m] = { p: [s * mix(0.07, 0.3, kn), mix(-0.465, -0.33, kn), 0.04], ell: [s * 0.4, -0.3, -0.8] }; });
        h.kopfDreh = [22 * kn, -6 * kn, 0];
        h.spur = { knie: 'R', an: b > 0.5 && b < dauer - 0.45, neu: 2 };
      }
    } },

    frosch: { cam: { yaw: 40, hoehe: 0.92, sicht: 2.2 }, ruhe: 0.2, f: function (t, h) {
      var d = 2, q = rest(t, d);
      var hock = weg(q, [[0, 1], [0.42, 1], [0.68, 0], [1.2, 0], [1.24, 0.12], [1.62, 1], [2, 1]]);
      var luft = q > 0.66 && q < 1.22 ? Math.sin(PI * (q - 0.66) / 0.56) * 0.24 : 0;
      var arm = weg(q, [[0, 0], [0.4, 0], [0.78, 1], [1.05, 1], [1.6, 0]]);
      h.becken = [0, mix(STAND, 0.33, hock) + luft, -0.1 * hock];
      h.bDreh = [28 * hock, 0, 0]; h.kDreh = [16 * hock, 0, 0]; h.kopfDreh = [-38 * hock - 8 * arm, 0, 0];
      paar(function (s, n) {
        h['f' + n] = { p: [s * 0.14, L.knoechel + luft * 1.02 + 0.035 * hock, 0.02 * hock], spitze: 26 * hock + klemm(luft * 260, 0, 42), aus: mix(10, 32, hock), knie: [s * mix(0.2, 0.95, hock), 0, 1] };
        h['h' + n] = { welt: [s * 0.075, 0.07, 0.24], p: [s * 0.11, 0.455, 0.06], mischen: 1 - arm, ell: [s, -0.2, -0.3], finger: [s * 0.15, mix(-0.3, 1, arm), 1 - arm], flaeche: [0, -1 + arm, arm] };
      });
      h.mund = arm > 0.5 ? 1 : 0;
    } },

    baer: { cam: { yaw: 50, hoehe: 0.42, sicht: 1.62 }, ruhe: 1.1, text: function (t) { return rest(t, 7) < 3.5 ? 'vorwärts' : 'rückwärts'; }, f: function (t, h) {
      var q = rest(t, 7), S = 0.24, zyk = 2.6;                       // zyk Schritte je Richtung, S = Schrittlänge
      var tau = (q < 3.5 ? weg(q, [[0.15, 0], [3.35, 1]]) : weg(q, [[3.65, 1], [6.85, 0]])) * zyk;
      var z0 = (tau - zyk / 2) * S * 0.62;
      function schritt(ph) {                                        // Bodenkontakt: Hand/Fuß bleibt liegen, dann ein Schritt
        var n = Math.floor(tau + ph), p = tau + ph - n, k = weich((p - 0.55) / 0.45);
        return { z: (n + k - ph - 0.27) * S * 0.62 - zyk / 2 * S * 0.62, y: Math.sin(PI * k) * 0.07 };
      }
      var w = Math.sin(tau * 2 * PI);
      h.becken = [w * 0.018, 0.71 + 0.012 * Math.cos(tau * 4 * PI), z0 - 0.24];
      h.bDreh = [110, 0, 0]; h.kDreh = [18, 0, w * 4]; h.kopfDreh = [-80, -w * 5, 0];
      paar(function (s, n) {
        var a = schritt(s > 0 ? 0 : 0.5), b = schritt(s > 0 ? 0.5 : 0);
        h['h' + n] = { welt: [s * 0.17, 0.055 + a.y, a.z + 0.24], mischen: 1, ell: [s * 0.8, 0, -0.7], finger: [0, -0.15 - a.y * 6, 1], flaeche: [0, -1, 0] };
        h['f' + n] = { p: [s * 0.1, L.knoechel + 0.045 + b.y, b.z - 0.42], spitze: 34 + b.y * 200, aus: 6, knie: [s * 0.25, 0, 1] };
      });
    } },

    boxen: { cam: { yaw: 40, hoehe: 0.82, sicht: 1.86 }, ruhe: 0.3, f: function (t, h) {
      var q = rest(t, 1.5), li = weg(q, [[0.05, 0], [0.26, 1], [0.34, 1], [0.62, 0]]), re = weg(q, [[0.78, 0], [1.0, 1], [1.08, 1], [1.4, 0]]);
      var fed = Math.abs(Math.sin(t * 2 * PI / 1.5));
      h.becken = [0, STAND - 0.075 + fed * 0.028, 0.02 + (li + re) * 0.025];
      h.bDreh = [3, -14 - li * 6 + re * 22, 0]; h.kDreh = [7, -12 - li * 16 + re * 34, 0]; h.kopfDreh = [3, 26 + li * 22 - re * 54, 0];
      h.fL = { p: [0.1, L.knoechel, 0.15], aus: 2, knie: [0.12, 0, 1] };
      h.fR = { p: [-0.11, L.knoechel + 0.03, -0.17], spitze: 22 + re * 14, aus: 28 - re * 18, knie: [-0.3, 0, 1] };
      paar(function (s, n) {
        var k = s > 0 ? li : re;
        // Deckung im Brustkorb, Schlag gerade nach vorne im Raum
        h['h' + n] = { p: [-s * 0.045, 0.03, 0.17], welt: [s * 0.03, 1.2, 0.64], mischen: k, ell: [s * mix(0.35, 0.7, k), -1, 0], flaeche: [-s * (1 - k), -k, 0] };
      });
      h.faust = 1;
    } },

    stuetz: { cam: { yaw: 112, hoehe: 0.8, sicht: 1.96, x: 0.27 }, ruhe: 0.1, wand: 0.7, f: function (t, h) {
      var k = weg(rest(t, 3), [[0.25, 0], [1.3, 1], [1.6, 1], [2.6, 0], [3, 0]]);
      var w = mix(11, 22.5, k) * GRAD, zf = -0.02, len = STAND - L.knoechel;   // der ganze Körper kippt als gerades Brett um die Zehen
      h.becken = [0, L.knoechel + 0.02 * k + Math.cos(w) * len, zf + Math.sin(w) * len];
      h.bDreh = [w / GRAD, 0, 0]; h.kDreh = [0, 0, 0]; h.kopfDreh = [-5 * k, 0, 0];
      paar(function (s, n) {
        h['f' + n] = { p: [s * 0.08, L.knoechel + 0.02 * k, zf], spitze: 5 + 9 * k, aus: 2 };
        h['h' + n] = { welt: [s * 0.2, 1.14, 0.7 - 0.028], mischen: 1, ell: [s * 0.75, -0.75, -0.3], finger: [0, 1, 0], flaeche: [0, 0, 1] };
      });
    } },

    ferne: { cam: { yaw: 26, hoehe: 0.98, sicht: 1.6 }, ruhe: 2, glas: true, text: function (t) { var q = rest(t, 13); return q < 5.2 ? 'in die Ferne schauen' : q < 8.2 ? '5-mal fest blinzeln' : 'Wasser trinken'; }, f: function (t, h) {
      var q = rest(t, 13), schau = weg(q, [[0.2, 0], [0.9, 1], [4.7, 1], [5.4, 0]]), trink = weg(q, [[8.4, 0], [9.4, 1], [11.6, 1], [12.5, 0]]);
      var kipp = weg(q, [[9.3, 0], [10.2, 1], [11.3, 1], [11.8, 0]]);
      if (q > 5.4 && q < 8.2) h.blinzel = welle(rest(q - 5.4, 0.56) / 0.56);
      h.kopfDreh = [-3 * schau - 13 * kipp, schau * Math.sin((q - 0.9) * 1.6) * 20, 0];
      h.kDreh = [-2 * schau - 3 * kipp, schau * Math.sin((q - 0.9) * 1.6) * 6, 0];
      // linke Hand als Schirm über den Augen, rechte Hand hält das Glas
      h.hL = { p: [mix(0.07, 0.02, schau), mix(-0.465, 0.19, schau), mix(0.03, 0.16, schau)], ell: [1, -0.25, 0.15 * schau - 0.2], amKopf: schau, kopfP: [0.082, 0.052, 0.135], finger: [-1, 0.12, 0.25], fingerK: schau, flaeche: [-1 + schau, -schau, 0] };
      h.hR = { p: [-0.04, -0.2, 0.22], amKopf: trink, kopfP: [-0.06, mix(-0.125, -0.095, kipp), 0.19], ell: [-0.6 - 0.4 * trink, -0.7, -0.3], finger: [0.75, 0.15, 0.65], flaeche: [0.6, 0, -0.6] };
      h.glasKipp = kipp * 62; h.mund = trink > 0.7 ? 0.7 : 0;
    } },

    atmen: { cam: { yaw: 48, hoehe: 0.94, sicht: 1.6 }, ruhe: 3.8, text: function (t) { return rest(t, 10) < 4 ? 'einatmen' : 'ausatmen'; }, f: function (t, h) {
      var q = rest(t, 10), k = q < 4 ? weich(q / 4) : 1 - weich((q - 4) / 6);
      h.bauch = k; h.schulter = k * 0.012; h.kDreh = [-3 * k, 0, 0]; h.kopfDreh = [2 - 4 * k, 0, 0];
      h.mund = q > 4.2 && q < 9.7 ? 0.45 : 0;
      paar(function (s, n) { h['h' + n] = s < 0 ? { p: [0.115, -0.2, 0.135 + k * 0.076], ell: [-1, -0.25, -0.25], finger: [1, -0.12, 0.02], flaeche: [0, 0, -1] } : { p: [0.07, -0.465, 0.03] }; });
    } }
  };

  /* ---------- Formen ---------- */
  // Kegel mit runden Enden, vom Ursprung entlang +y; passt genau an Kugeln mit denselben Radien
  function glied(r1, r2, l) {
    var pts = [], i, a0 = Math.asin((r1 - r2) / l);
    for (i = 0; i <= 8; i++) { var a = -PI / 2 + (PI / 2 + a0) * i / 8; pts.push(new T.Vector2(Math.max(0.0001, Math.cos(a) * r1), Math.sin(a) * r1)); }
    for (i = 0; i <= 8; i++) { var b = a0 + (PI / 2 - a0) * i / 8; pts.push(new T.Vector2(Math.max(0.0001, Math.cos(b) * r2), l + Math.sin(b) * r2)); }
    return new T.LatheGeometry(pts, 24);
  }
  // Ärmel und Hosenbein: unten offen mit Saum
  function stoff(r1, r2, l) {
    var pts = [], i;
    for (i = 0; i <= 8; i++) { var a = -PI / 2 + PI / 2 * i / 8; pts.push(new T.Vector2(Math.max(0.0001, Math.cos(a) * r1), Math.sin(a) * r1)); }
    pts.push(new T.Vector2(mix(r1, r2, 0.5), l * 0.5), new T.Vector2(r2, l - 0.006), new T.Vector2(r2 - 0.002, l), new T.Vector2(r2 - 0.008, l - 0.001), new T.Vector2(r2 - 0.012, l - 0.02));
    return new T.LatheGeometry(pts, 28);
  }
  function quader(b, h, t, r) {
    var s = new T.Shape(), x = b / 2, y = h / 2;
    s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
    s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
    var g = new T.ExtrudeGeometry(s, { depth: t - 0.02, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 3, curveSegments: 8 });
    g.translate(0, 0, 0.01); return g;
  }

  // Rumpf: Ringe, die der Biegung zwischen Becken und Brustkorb folgen. prof: [Höhe, halbe Breite, halbe Tiefe]
  function Rumpf(prof, mat) {
    var N = 32, M = prof.length, g = new T.BufferGeometry(), idx = [], i, j;
    this.prof = prof; this.N = N; this.pos = new Float32Array((M * N + 2) * 3);
    for (j = 0; j < M - 1; j++) for (i = 0; i < N; i++) { var a = j * N + i, b = j * N + (i + 1) % N, c = a + N, d = b + N; idx.push(a, c, b, b, c, d); }
    for (i = 0; i < N; i++) { idx.push(M * N, i, (i + 1) % N); idx.push(M * N + 1, (M - 1) * N + (i + 1) % N, (M - 1) * N + i); }
    g.setAttribute('position', new T.BufferAttribute(this.pos, 3).setUsage(T.DynamicDrawUsage)); g.setIndex(idx);
    this.netz = new T.Mesh(g, mat); this.netz.castShadow = this.netz.receiveShadow = true; this.netz.frustumCulled = false;
  }
  Rumpf.prototype.setze = function (k, bauch, heb) {
    var N = this.N, M = this.prof.length, P = this.pos, v = V(0, 0, 0), a = V(0, 0, 0), b = V(0, 0, 0);
    for (var j = -1; j <= M; j++) {
      var pr = this.prof[klemm(j, 0, M - 1)], h = pr[0], w = weich((h - 0.0) / 0.2);
      var bl = bauch * Math.exp(-Math.pow((h - 0.085) / 0.075, 2)), auf = heb * weich((h - 0.2) / 0.08) * (h < 0.31 ? 1 : 0.35);
      var innen = j < 0 || j === M;
      for (var i = 0; i < (innen ? 1 : N); i++) {
        var t = i / N * 2 * PI, cx = Math.cos(t), cz = Math.sin(t);
        var x = innen ? 0 : Math.sign(cx) * Math.pow(Math.abs(cx), 0.86) * pr[1] * (1 + bl * 0.12), z = innen ? 0 : Math.sign(cz) * Math.pow(Math.abs(cz), 0.86) * pr[2];
        if (z > 0) z += bl * 0.09 * cz * cz;
        a.set(x, h, z).applyQuaternion(k.bq).add(k.b);
        b.set(x, h - L.taille + auf, z).applyQuaternion(k.kq).add(k.t);
        v.lerpVectors(a, b, w);
        var o = (j < 0 ? M * N : j === M ? M * N + 1 : j * N + i) * 3; P[o] = v.x; P[o + 1] = v.y; P[o + 2] = v.z;
      }
    }
    var g = this.netz.geometry; g.attributes.position.needsUpdate = true; g.computeVertexNormals();
  };

  /* ---------- Bühne (wird einmal gebaut und wiederverwendet) ---------- */
  var B = null;
  function baue() {
    var ren = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    ren.setClearColor(0, 0); ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap;
    var sz = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, 0.5, 12);
    function mat(f, rau) { return new T.MeshStandardMaterial({ color: f, roughness: rau || 0.72 }); }
    var m = { haut: mat(0xE9B08A, 0.62), shirt: mat(0x7C5CFF, 0.85), hose: mat(0x2D3561, 0.85), haar: mat(0x4A2C1D, 0.6), schuh: mat(0xF7F5F2, 0.55), sohle: mat(0x74C0FC, 0.6), socke: mat(0xFFFFFF, 0.9),
      auge: mat(0x2A1B16, 0.25), glanz: new T.MeshBasicMaterial({ color: 0xFFFFFF }), mund: mat(0x9C3F3A, 0.6), backe: mat(0xF08F7E, 0.8), matte: mat(0x74C0FC, 0.95), rand: mat(0x74C0FC, 0.9),
      wand: mat(0xE7E3F4, 0.95), glas: new T.MeshStandardMaterial({ color: 0xDFF4FF, roughness: 0.08, transparent: true, opacity: 0.38, side: T.DoubleSide, depthWrite: false }), wasser: mat(0x4DB5F5, 0.15), spur: new T.MeshBasicMaterial({ color: 0xFFD43B }) };
    m.shirt.side = m.hose.side = T.DoubleSide;
    function netz(g, ma, eltern, x, y, z) { var n = new T.Mesh(g, ma); n.castShadow = n.receiveShadow = true; n.position.set(x || 0, y || 0, z || 0); (eltern || sz).add(n); return n; }
    function kugel(r, a, b) { return new T.SphereGeometry(r, a || 28, b || 20); }

    sz.add(new T.HemisphereLight(0xFFFFFF, 0x8A86B8, 1.75));
    var sonne = new T.DirectionalLight(0xFFF3E0, 2.5); sonne.castShadow = true; sonne.shadow.mapSize.set(1024, 1024); sonne.shadow.radius = 4; sonne.shadow.bias = -0.0006; sonne.shadow.normalBias = 0.012;
    var sc = sonne.shadow.camera; sc.left = sc.bottom = -1.3; sc.right = sc.top = 1.3; sc.near = 0.5; sc.far = 7; sz.add(sonne, sonne.target);
    var kante = new T.DirectionalLight(0xBFD8FF, 1.5); sz.add(kante, kante.target);

    // Matte: runde Scheibe mit hellerem Rand
    var scheibe = netz(new T.CylinderGeometry(0.76, 0.76, 0.03, 72), m.rand, sz, 0, -0.0165, 0); scheibe.castShadow = false;
    var matte = netz(new T.CylinderGeometry(0.7, 0.7, 0.03, 72), m.matte, sz, 0, -0.015, 0); matte.castShadow = false;
    var wand = new T.Group(); sz.add(wand);
    netz(quader(1.04, 1.66, 0.07, 0.05), m.wand, wand, 0, 0.83, 0);
    netz(quader(1.0, 0.09, 0.02, 0.02), m.rand, wand, 0, 0.06, -0.015);

    // Kopf
    var kopf = new T.Group(); sz.add(kopf);
    var kg = kugel(0.135, 40, 32), p = kg.attributes.position, i, d = V(0, 0, 0);
    for (i = 0; i < p.count; i++) { d.fromBufferAttribute(p, i); var u = d.y / 0.135; d.x *= 0.95 - (u < 0 ? u * u * 0.12 : 0); d.y *= 1.06; if (d.z > 0 && u < 0) d.z *= 1 - u * u * 0.05; p.setXYZ(i, d.x, d.y, d.z); }
    kg.computeVertexNormals(); netz(kg, m.haut, kopf);
    var hg = kugel(0.135, 72, 56); p = hg.attributes.position;
    for (i = 0; i < p.count; i++) {                                  // Haare: Kappe mit Stirnfransen, unter dem Haaransatz im Kopf versteckt
      d.fromBufferAttribute(p, i).normalize();
      var az = Math.atan2(d.x, d.z), vorn = weich((Math.cos(az) + 0.25) / 0.75);
      var linie = mix(-0.5, 0.46, vorn) + vorn * 0.07 * Math.sin(az * 9 + 0.8) - 0.1 * vorn * Math.sin(az * 1.5);
      var ueber = weich((d.y - linie) / 0.14), r = 0.135 * mix(0.9, 1.1 + 0.018 * Math.sin(az * 9 + d.y * 5) * (1 - d.y * d.y) + 0.03 * Math.max(0, d.y), ueber);
      p.setXYZ(i, d.x * r * 0.98, d.y * r * 1.05, d.z * r);
    }
    hg.computeVertexNormals(); netz(hg, m.haar, kopf);
    [[0.02, 0.152, 0.03, 0.5, 0.034], [-0.012, 0.153, 0.0, -0.3, 0.03]].forEach(function (q) { var s = netz(glied(0.016, 0.004, q[4]), m.haar, kopf, q[0], q[1], q[2]); s.rotation.set(-0.7, 0, -q[3]); });
    var augen = [];
    paar(function (s) {
      var a = new T.Group(); a.position.set(s * 0.047, 0.004, 0.1225); a.rotation.y = s * 0.33; kopf.add(a); augen.push(a);
      var k = netz(kugel(0.0165, 20, 16), m.auge, a); k.scale.set(0.86, 1.22, 0.42); k.castShadow = false;
      var g1 = netz(kugel(0.0048, 10, 8), m.glanz, a, 0.0045, 0.0085, 0.0062); g1.castShadow = false;
      var br = netz(new T.TorusGeometry(0.03, 0.0038, 8, 14, 1.15), m.haar, kopf, s * 0.049, 0.014, 0.1185); br.rotation.set(-0.16, s * 0.36, PI / 2 - 0.575); br.castShadow = false;
      var o = netz(kugel(0.029, 18, 14), m.haut, kopf, s * 0.128, -0.008, -0.004); o.scale.set(0.5, 1, 0.8);
      var b = netz(kugel(0.02, 16, 12), m.backe, kopf, s * 0.073, -0.036, 0.1005); b.scale.set(1, 0.7, 0.28); b.rotation.y = s * 0.62; b.castShadow = false;
    });
    netz(kugel(0.0135, 16, 12), m.haut, kopf, 0, -0.022, 0.1345).scale.set(1, 0.85, 0.8);
    var lach = netz(new T.TorusGeometry(0.03, 0.0042, 8, 22, 1.9), m.mund, kopf, 0, -0.033, 0.1255); lach.rotation.set(0.2, 0, -PI / 2 - 0.95); lach.castShadow = false;
    var offen = netz(kugel(0.02, 20, 14), m.mund, kopf, 0, -0.062, 0.1185); offen.castShadow = false;
    var hals = netz(glied(0.045, 0.042, 0.1), m.haut);

    // Rumpf, Arme, Beine
    var hemd = new Rumpf([[-0.066, 0.136, 0.1], [-0.062, 0.141, 0.105], [-0.02, 0.131, 0.102], [0.015, 0.12, 0.096], [0.05, 0.113, 0.09], [0.1, 0.112, 0.086], [0.15, 0.118, 0.087], [0.2, 0.128, 0.09], [0.24, 0.135, 0.089], [0.27, 0.134, 0.083], [0.295, 0.118, 0.074], [0.315, 0.083, 0.063], [0.327, 0.055, 0.054], [0.329, 0.049, 0.049]], m.shirt);
    var hose = new Rumpf([[-0.115, 0.045, 0.05], [-0.105, 0.08, 0.072], [-0.08, 0.104, 0.086], [-0.05, 0.113, 0.09], [-0.01, 0.112, 0.088], [0.02, 0.105, 0.08]], m.hose);
    sz.add(hemd.netz, hose.netz);
    var teile = {};
    paar(function (s, n) {
      var hand = new T.Group(), fuss = new T.Group(); sz.add(hand, fuss);
      // Hand: Handteller + Finger + Daumen (Finger entlang +y, Handfläche nach +z); Faust als zweite Form
      var flach = new T.Group(), faust = new T.Group(); hand.add(flach, faust);
      netz(kugel(0.034, 20, 16), m.haut, flach, 0, 0.03, 0).scale.set(0.95, 1.1, 0.5);
      for (var f = 0; f < 4; f++) { var fi = netz(glied(0.0105, 0.0085, [0.034, 0.041, 0.039, 0.028][f]), m.haut, flach, (f - 1.5) * 0.0165 * -s, 0.054 - Math.abs(f - 1.4) * 0.003, 0.002); fi.rotation.z = (f - 1.5) * 0.07 * s; fi.rotation.x = 0.12; }
      var da = netz(glied(0.0125, 0.0095, 0.036), m.haut, flach, s * 0.024, 0.02, 0.006); da.rotation.set(0.3, 0, -s * 0.8);
      netz(kugel(0.04, 22, 16), m.haut, faust, 0, 0.032, 0).scale.set(0.92, 0.95, 0.82);
      for (f = 0; f < 4; f++) netz(kugel(0.0125, 12, 10), m.haut, faust, (f - 1.5) * 0.0155, 0.062, 0.012);
      var fd = netz(glied(0.0125, 0.011, 0.03), m.haut, faust, s * 0.026, 0.036, 0.024); fd.rotation.z = s * 1.2;
      // Schuh: Zehen nach +z, Ursprung im Knöchel
      var form = [[0, -0.032, -0.022, 0.043, 0.95, 0.86, 1], [0, -0.034, 0.035, 0.041, 0.98, 0.78, 1.3], [0, -0.041, 0.088, 0.044, 1.02, 0.66, 1.08]];
      form.forEach(function (q) { netz(kugel(q[3], 24, 18), m.schuh, fuss, q[0], q[1], q[2]).scale.set(q[4], q[5], q[6]); });
      netz(new T.CylinderGeometry(0.036, 0.04, 0.04, 24), m.schuh, fuss, 0, -0.004, -0.012);
      netz(new T.TorusGeometry(0.034, 0.007, 10, 24), m.socke, fuss, 0, 0.018, -0.01).rotation.x = PI / 2;
      form.forEach(function (q) { var so = netz(new T.CylinderGeometry(q[3] * 1.06, q[3] * 1.04, 0.018, 28), m.sohle, fuss, q[0], -L.knoechel + 0.0095, q[2]); so.scale.set(q[4], 1, q[6]); });
      netz(kugel(0.012, 12, 10), m.sohle, fuss, 0, -0.008, 0.06).scale.set(2.1, 0.5, 0.7);
      teile[n] = { hand: hand, flach: flach, faust: faust, fuss: fuss,
        arm: netz(glied(0.043, 0.035, L.arm), m.haut), vor: netz(glied(0.035, 0.026, L.vor), m.haut), aermel: netz(stoff(0.055, 0.058, 0.135), m.shirt),
        ober: netz(glied(0.056, 0.047, L.ober), m.haut), unter: netz(glied(0.047, 0.034, L.unter), m.haut), bein: netz(stoff(0.058, 0.082, 0.2), m.hose) };
    });

    // Wasserglas und Leuchtspur
    var glas = new T.Group(); sz.add(glas);
    var gl = netz(new T.LatheGeometry([new T.Vector2(0.0001, 0), new T.Vector2(0.026, 0), new T.Vector2(0.033, 0.1)], 28), m.glas, glas); gl.castShadow = false;
    var wa = netz(new T.CylinderGeometry(0.0295, 0.0255, 0.065, 28), m.wasser, glas, 0, 0.0345, 0); wa.castShadow = false;
    var spur = new T.InstancedMesh(kugel(0.0115, 10, 8), m.spur, 150); spur.frustumCulled = false; sz.add(spur);

    ren.domElement.setAttribute('aria-hidden', 'true');
    B = { ren: ren, sz: sz, cam: cam, m: m, sonne: sonne, kante: kante, wand: wand, kopf: kopf, augen: augen, lach: lach, offen: offen, hals: hals, hemd: hemd, hose: hose, teile: teile, glas: glas, wa: wa, spur: spur, matte: matte };
  }

  /* ---------- Haltung → Figur ---------- */
  var OBEN = null, mt = null;
  function dreh(g) { return new T.Quaternion().setFromEuler(new T.Euler(g[0] * GRAD, g[1] * GRAD, -g[2] * GRAD, 'YXZ')); }
  // Mittelgelenk (Knie, Ellbogen) und erreichbares Ende
  function gelenk(a, ziel, l1, l2, pol) {
    var d = ziel.clone().sub(a), w = klemm(d.length(), 0.09, (l1 + l2) * 0.9995); d.normalize();
    var x = (l1 * l1 - l2 * l2 + w * w) / (2 * w), y = Math.sqrt(Math.max(0, l1 * l1 - x * x));
    var q = pol.clone().addScaledVector(d, -pol.dot(d)); if (q.lengthSq() < 1e-6) q.set(0, 0, 1); q.normalize();
    return { mitte: a.clone().addScaledVector(d, x).addScaledVector(q, y), ende: a.clone().addScaledVector(d, w) };
  }
  function lege(n, a, b) { n.position.copy(a); n.quaternion.setFromUnitVectors(OBEN, b.clone().sub(a).normalize()); }
  function richte(n, y, z) {                                         // y-Achse genau, z-Achse möglichst nah
    y = y.clone().normalize(); var x = y.clone().cross(z); if (x.lengthSq() < 1e-6) x.set(1, 0, 0).cross(y).cross(y); x.normalize();
    mt.makeBasis(x, y, x.clone().cross(y)); n.quaternion.setFromRotationMatrix(mt);
  }
  function v3(a) { return V(a[0], a[1], a[2]); }

  function stelle(h, u) {
    var k = {};
    k.b = v3(h.becken); k.bq = dreh(h.bDreh); k.t = V(0, L.taille, 0).applyQuaternion(k.bq).add(k.b);
    k.kq = k.bq.clone().multiply(dreh(h.kDreh)); k.hq = k.kq.clone().multiply(dreh(h.kopfDreh));
    k.hals = V(0, L.hals - L.taille - 0.02, 0).applyQuaternion(k.kq).add(k.t);
    B.hemd.setze(k, h.bauch, h.schulter); B.hose.setze(k, 0, 0);
    var hb = V(0, 0.03, 0).applyQuaternion(k.kq).add(k.hals);
    B.kopf.position.copy(V(0, L.kopf + 0.005, 0.012).applyQuaternion(k.hq).add(hb)); B.kopf.quaternion.copy(k.hq);
    lege(B.hals, k.hals, B.kopf.position);
    k.gel = {};
    paar(function (s, n) {
      var te = B.teile[n], f = h['f' + n], a = h['h' + n];
      // Bein
      var hu = V(s * L.huefteX, L.huefteH, 0).applyQuaternion(k.bq).add(k.b), aus = s * (f.aus || 0) * GRAD;
      var g = gelenk(hu, v3(f.p), L.ober, L.unter, f.knie ? v3(f.knie) : V(Math.sin(aus), 0, Math.cos(aus)));
      lege(te.ober, hu, g.mitte); lege(te.unter, g.mitte, g.ende); lege(te.bein, hu, g.mitte);
      te.fuss.position.copy(g.ende); te.fuss.quaternion.setFromEuler(new T.Euler((f.spitze || 0) * GRAD, aus, 0, 'YXZ'));
      // Arm
      var sch = V(s * L.schulterX, L.schulterH - L.taille + h.schulter, 0).applyQuaternion(k.kq).add(k.t), ziel = null;
      if (a.p) ziel = v3(a.p).applyQuaternion(k.kq).add(sch);
      if (a.welt) ziel = ziel ? ziel.lerp(v3(a.welt), a.mischen) : v3(a.welt);
      var imRaum = a.welt && a.mischen > 0.5;
      function r(x) { var v = v3(x); return imRaum ? v : v.applyQuaternion(k.kq); }
      if (a.amKopf) ziel.lerp(v3(a.kopfP).applyQuaternion(k.hq).add(B.kopf.position), a.amKopf);
      var e = gelenk(sch, ziel, L.arm, L.vor, a.ell ? r(a.ell) : V(s * 0.5, -0.2, -0.8).applyQuaternion(k.kq));
      lege(te.arm, sch, e.mitte); lege(te.vor, e.mitte, e.ende); lege(te.aermel, sch, e.mitte);
      var fin = e.ende.clone().sub(e.mitte).normalize(); if (a.finger) fin.lerp(r(a.finger).normalize(), a.fingerK != null ? a.fingerK : 1);
      te.hand.position.copy(e.ende); richte(te.hand, fin, a.flaeche ? r(a.flaeche) : V(-s, 0, 0.15).applyQuaternion(k.kq));
      te.faust.visible = !!h.faust; te.flach.visible = !h.faust;
      k.gel[n] = { knie: g.mitte, fuss: g.ende, ellbogen: e.mitte, hand: e.ende, ziel: ziel, fz: v3(f.p) };
    });
    // Gesicht
    var zu = Math.max(h.blinzel, h.lid || 0); B.augen.forEach(function (x) { x.scale.y = mix(1, 0.1, zu); });
    B.lach.visible = h.mund < 0.3; B.offen.visible = h.mund >= 0.3; B.offen.scale.set(h.mund > 0.8 ? 1.15 : 0.55, h.mund > 0.8 ? 0.78 : 0.62, 0.35);
    // Glas in der rechten Hand
    B.glas.visible = !!u.glas;
    if (u.glas) { var ha = B.teile.R.hand; B.glas.quaternion.setFromEuler(new T.Euler(-(h.glasKipp || 0) * GRAD, 0, 0)); B.glas.position.copy(V(0.0, 0.042, 0.04).applyQuaternion(ha.quaternion).add(ha.position)).add(V(0, -0.05, 0).applyQuaternion(B.glas.quaternion)); }
    k.kopf = B.kopf.position; return k;
  }

  /* ---------- Ablauf ---------- */
  var S = null, lauf = 0;
  function spur(u, t, h) {                                        // Leuchtpunkte entlang der letzten Bewegung
    var I = B.spur; I.visible = !!h.spur; if (!h.spur) return;
    var n = 0, m4 = new T.Matrix4(), dt = 0.02;
    for (var i = 0; i < 150; i++) {
      var ti = t - i * dt, hi = haltung(), x = null; if (ti < 0) break;
      u.f(ti, hi); if (hi.spur.neu !== h.spur.neu) break; if (!hi.spur.an) continue;
      var kq = dreh(hi.bDreh).multiply(dreh(hi.kDreh));
      if (hi.spur.hand) { var s = hi.spur.hand === 'L' ? 1 : -1, a = hi['h' + hi.spur.hand].p; x = V(s * L.schulterX + a[0], L.schulterH - L.taille + a[1], a[2] + 0.11).applyQuaternion(kq).add(V(0, L.taille, 0)).add(v3(hi.becken)); }
      else { var hu = V(-L.huefteX, L.huefteH, 0).add(v3(hi.becken)); x = gelenk(hu, v3(hi.fR.p), L.ober, L.unter, v3(hi.fR.knie)).mitte.add(V(0, 0.01, 0.07)); }
      var g = 1 - i / 150; m4.makeScale(g, g, g); m4.setPosition(x); I.setMatrixAt(n++, m4);
    }
    I.count = n; I.instanceMatrix.needsUpdate = true;
  }
  function zeichne(t) {
    var u = S.u, h = haltung(); u.f(t, h);
    if (!h.blinzel) { var l = rest(t, 3.7); h.lid = l > 3.52 ? welle((l - 3.52) / 0.18) : 0; }
    var k = stelle(h, u); spur(u, t, h);
    // Kamera schwenkt langsam hin und her, damit die Tiefe sichtbar wird; ziehen dreht selbst
    var c = u.cam, yaw = (c.yaw + (S.still ? 0 : Math.sin(t * 0.55) * 9) + S.dreh) * GRAD, nei = 9 * GRAD, w = c.sicht / 2 / Math.tan(13 * GRAD), z = c.x || 0;
    B.cam.position.set(Math.sin(yaw) * Math.cos(nei) * w, c.hoehe + Math.sin(nei) * w, Math.cos(yaw) * Math.cos(nei) * w + z); B.cam.lookAt(0, c.hoehe, z);
    // Licht kommt immer von links oben aus Sicht der Kamera
    var ly = (c.yaw - 38) * GRAD; B.sonne.position.set(Math.sin(ly) * 2.2, 3.1, Math.cos(ly) * 2.2 + z); B.sonne.target.position.set(0, 0.6, z);
    var ry = (c.yaw + 150) * GRAD; B.kante.position.set(Math.sin(ry) * 2, 1.8, Math.cos(ry) * 2); B.kante.target.position.set(0, 0.8, 0);
    B.ren.render(B.sz, B.cam);
    if (S.text) { var tx = u.text ? u.text(t) : ''; if (tx !== S.tx) { S.tx = tx; S.text(tx); } }
    S.k = k; return k;
  }
  function groesse() {
    var b = S.el.clientWidth || 200, p = Math.min(window.devicePixelRatio || 1, 2.5);
    if (S.b === b && S.p === p) return; S.b = b; S.p = p;
    B.ren.setPixelRatio(p); B.ren.setSize(b, b, false);
  }
  function takt(jetzt) {
    if (!S) return; lauf = requestAnimationFrame(takt);
    if (!S.el.isConnected) return stopp();
    if (S.start === null) S.start = jetzt;
    groesse(); zeichne((jetzt - S.start) / 1000);
  }
  function stopp() { cancelAnimationFrame(lauf); S = null; }

  function zeige(el, art, o) {
    stopp();
    var u = UEB[art] || UEB.jack;
    try { if (!B) { OBEN = V(0, 1, 0); mt = new T.Matrix4(); baue(); } } catch (e) { return false; }
    if (B.ren.getContext().isContextLost()) return false;
    S = { el: el, u: u, start: null, dreh: 0, still: o.still, text: o.text, tx: null };
    var ak = new T.Color(o.akzent || '#74C0FC'), weiss = new T.Color(0xFFFFFF), nacht = new T.Color(0x15143A);
    B.m.shirt.color.set(o.farbe || '#7C5CFF'); B.m.sohle.color.copy(ak);
    B.m.matte.color.copy(ak).lerp(o.hell ? weiss : nacht, o.hell ? 0.55 : 0.45); B.m.rand.color.copy(ak).lerp(weiss, o.hell ? 0.2 : 0.12);
    B.m.hose.color.set(o.hell ? 0x33406E : 0x46538F); B.m.wand.color.set(o.hell ? 0xFFF6E6 : 0xD9D6EE);
    B.m.spur.color.set(o.hell ? 0xE8830C : 0xFFD43B);
    B.wand.visible = !!u.wand; if (u.wand) B.wand.position.set(0, 0, u.wand);
    var c = B.ren.domElement; c.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab'; el.appendChild(c);
    var x0 = null, d0 = 0;
    c.onpointerdown = function (e) { x0 = e.clientX; d0 = S.dreh; try { c.setPointerCapture(e.pointerId); } catch (x) {} };
    c.onpointermove = function (e) { if (x0 !== null && S) { S.dreh = d0 - (e.clientX - x0) * 0.8; if (S.still) { groesse(); zeichne(u.ruhe); } } };
    c.onpointerup = c.onpointercancel = function () { x0 = null; };
    groesse();
    if (o.still) zeichne(u.ruhe); else { zeichne(0); lauf = requestAnimationFrame(takt); }
    return true;
  }
  window.FIGUR3D = { zeige: zeige, stopp: stopp, arten: Object.keys(UEB),
    bild: function (t) { cancelAnimationFrame(lauf); groesse(); return zeichne(t); } };
})();
