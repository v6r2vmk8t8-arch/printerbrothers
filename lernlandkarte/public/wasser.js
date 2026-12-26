/* Lernlandkarte – Thema „Unterwasser“ (<html data-welt="wasser">, Farben in look.css, Auswahl in themen.js).
   1. Szene hinter der Karte: Lichtstrahlen, Schildkröte, Meeresgrund und ab und zu ein Fischschwarm (Luftblasen = die Sterne aus start.js, per CSS umgeformt).
   2. LK_RIFF(…) zeichnet ein Fach als Korallenriff: jedes Thema ist eine Koralle. Offen = blasse Knospe, geschafft = blüht in voller Größe.
   Das Thema baut auf dem Stil „Bunt“ auf (kein data-look), darum gelten dessen Formen und Schriften weiter. */
(function () {
  'use strict';
  var root = document.documentElement;
  function an() { return root.dataset.welt === 'wasser'; }

  /* ---------- Szene ---------- */
  var FISCH = '<path d="M0 0C6-7 17-8 25 0 17 8 6 7 0 0Z"/><path d="M2 0L-8-6Q-5 0-8 6Z"/>';
  /* Fischschwarm: zieht ab und zu im Hintergrund vorbei (wie die Sternschnuppe im Weltall), jedes Mal anders:
     Höhe, Richtung, Größe, Farbe und Anzahl. Läuft nur im Thema Unterwasser und nicht bei „Bewegung reduzieren“. */
  var uhr = null, ARTEN = ['a1', 'a2', 'a3'];
  function zz(a, b) { return a + Math.random() * (b - a); }
  function schwarm() {
    var meer = document.getElementById('meer'); if (!meer || !meer.animate) return;
    var n = Math.round(zz(12, 22)), s = '', links = Math.random() < 0.5, gr = zz(0.8, 1.25) * (innerWidth < 640 ? 0.8 : 1), b = 300 * gr;
    for (var k = 0; k < n; k++) {
      // Tropfenform: vorne schmal, in der Mitte breit; leicht gestreut, damit es nicht wie ein Raster wirkt
      var t = (k + 0.5) / n, x = 255 - t * 245 + zz(-9, 9), y = 60 + (k % 2 ? 1 : -1) * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.08)) * zz(16, 48);
      s += '<g transform="translate(' + n1(x) + ' ' + n1(y) + ') scale(' + zz(0.62, 0.95).toFixed(2) + ')"><g class="fi" style="animation-delay:-' + n1(zz(0, 3)) + 's">' + FISCH + '</g></g>';
    }
    var el = document.createElement('div');
    el.className = 'schwarm ' + ARTEN[Math.floor(Math.random() * ARTEN.length)];
    el.style.cssText = 'top:' + n1(zz(12, 68)) + '%;width:' + Math.round(b) + 'px';
    el.innerHTML = '<svg viewBox="-12 0 310 120"' + (links ? ' style="transform:scaleX(-1)"' : '') + '>' + s + '</svg>';
    meer.appendChild(el);
    var weg = innerWidth + b, von = links ? innerWidth : -b, zu = von + (links ? -weg : weg), auf = zz(-50, 50);
    el.animate([{ transform: 'translate(' + von + 'px,0)' }, { transform: 'translate(' + (von + zu) / 2 + 'px,' + auf + 'px)' }, { transform: 'translate(' + zu + 'px,' + auf * 0.3 + 'px)' }],
      { duration: weg / zz(75, 115) * 1000, easing: 'linear' }).onfinish = function () { el.remove(); };
  }
  function schwaerme(erst) {
    clearTimeout(uhr);
    if (!an() || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    uhr = setTimeout(function () { if (!document.hidden) schwarm(); schwaerme(); }, erst ? 1500 : zz(9000, 18000));
  }
  window.LK_SCHWARM = schwarm;   // zum Ausprobieren

  /* Seetang: gewelltes, nach oben schmaler werdendes Blatt */
  function tang(x, h, b, s) {
    return '<path class="tang" style="animation-delay:-' + (x % 7) + 's" d="M' + (x - b) + ' 200C' + (x - b - s) + ' ' + (200 - h * 0.35) + ' ' + (x - b + s) + ' ' + (200 - h * 0.65) + ' ' + x + ' ' + (200 - h) +
      'C' + (x + b + s) + ' ' + (200 - h * 0.6) + ' ' + (x + b - s) + ' ' + (200 - h * 0.3) + ' ' + (x + b) + ' 200Z"/>';
  }
  function szene() {
    var el = document.getElementById('meer');
    if (!an()) { if (el) el.remove(); clearTimeout(uhr); return; }
    if (el) return;
    el = document.createElement('div'); el.id = 'meer'; el.className = 'meer'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<span class="strahl"></span><span class="strahl"></span><span class="strahl"></span><span class="strahl"></span>' +
      /* Meeresschildkröte, ganz ruhig im Hintergrund */
      '<svg class="zug z3" viewBox="0 0 120 80"><path d="M30 40C34 22 62 14 84 28 92 33 94 45 86 51 66 64 36 58 30 40Z"/><path d="M88 36C96 28 110 30 112 38 112 45 100 49 89 46Z"/><path d="M70 24C74 10 88 4 98 6 96 16 88 24 80 30Z"/><path d="M66 56C68 68 80 76 90 74 90 66 84 58 78 52Z"/><path d="M36 30C26 24 18 26 14 30 20 36 26 38 32 38ZM36 50C26 52 20 58 20 64 28 64 36 60 42 55Z"/></svg>' +
      '<svg class="grund" viewBox="0 0 1200 200" preserveAspectRatio="xMidYMax slice">' +
      '<path class="g1" d="M0 200V120C140 84 260 132 420 112 600 90 700 128 860 106 1000 88 1110 112 1200 96V200Z"/>' +
      '<g class="g2">' + tang(60, 150, 7, 14) + tang(88, 112, 6, 11) + tang(116, 170, 7, 15) + tang(150, 90, 6, 10) + tang(480, 80, 5, 9) + tang(506, 110, 6, 11) + tang(700, 96, 5, 10) + tang(1062, 100, 6, 11) + tang(1096, 160, 7, 15) + tang(1128, 128, 6, 12) + tang(1160, 178, 7, 15) + '</g>' +
      '<path class="g3" d="M0 200V160C180 132 330 172 520 154 720 136 860 172 1010 152 1090 142 1150 150 1200 146V200Z"/></svg>';
    var sky = document.getElementById('sky');
    if (sky) sky.parentNode.insertBefore(el, sky.nextSibling);
    schwaerme(true);
  }

  /* ---------- Riff (ein Fach auf der Karte) ---------- */
  function n1(v) { return v.toFixed(1); }
  function zufall(seed) { var t = seed * 9301 + 49297; return function () { t = (t * 9301 + 49297) % 233280; return t / 233280; }; }
  /* Alle Korallen wachsen von (0,0) nach oben, h = Höhe. Klassen: kf = Fläche, kl = Linie, kh = Glanz, kd = dunkle Öffnung */
  var KORALLEN = [
    function geweih(h, r) {   // verzweigte Geweihkoralle
      var d = '', sp = '';
      (function ast(x, y, a, l, tiefe) {
        var x2 = x + Math.sin(a) * l, y2 = y - Math.cos(a) * l;
        d += 'M' + n1(x) + ' ' + n1(y) + 'Q' + n1(x + Math.sin(a) * l * 0.3) + ' ' + n1(y - l * 0.62) + ' ' + n1(x2) + ' ' + n1(y2);
        if (!tiefe) { sp += '<circle class="kh" cx="' + n1(x2) + '" cy="' + n1(y2) + '" r="' + n1(h * 0.045) + '"/>'; return; }
        ast(x2, y2, a - 0.42 - r() * 0.2, l * 0.72, tiefe - 1); ast(x2, y2, a + 0.38 + r() * 0.22, l * 0.72, tiefe - 1);
      })(0, 0, 0, h * 0.44, 2);
      return '<path class="kl" style="stroke-width:' + n1(h * 0.115) + '" d="' + d + '"/>' + sp;
    },
    function roehren(h) {   // Röhrenschwamm
      return [[-0.24, 0.66, 0.15], [0.22, 0.78, 0.15], [0, 1, 0.17]].map(function (t) {
        var x = t[0] * h, y = -t[1] * h, b = t[2] * h;
        return '<path class="kf" d="M' + n1(x * 0.4 - b * 0.6) + ' 0L' + n1(x - b) + ' ' + n1(y) + 'H' + n1(x + b) + 'L' + n1(x * 0.4 + b * 0.6) + ' 0Z"/>' +
          '<ellipse class="kf rand" cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(b * 1.12) + '" ry="' + n1(b * 0.5) + '"/><ellipse class="kd" cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(b * 0.7) + '" ry="' + n1(b * 0.27) + '"/>';
      }).join('');
    },
    function faecher(h) {   // Fächerkoralle
      var rip = '', b = h * 0.56;
      for (var k = -3; k <= 3; k++) { var a = k * 0.3, l = h * (0.95 - Math.abs(k) * 0.055); rip += 'M0 0Q' + n1(Math.sin(a) * l * 0.35) + ' ' + n1(-l * 0.55) + ' ' + n1(Math.sin(a) * l * 0.86) + ' ' + n1(-Math.cos(a) * l); }
      return '<path class="kf" d="M0 0C' + n1(-b * 0.5) + ' ' + n1(-h * 0.2) + ' ' + n1(-b * 1.35) + ' ' + n1(-h * 0.5) + ' ' + n1(-b * 0.95) + ' ' + n1(-h * 0.8) + 'C' + n1(-b * 0.6) + ' ' + n1(-h * 1.08) + ' ' + n1(b * 0.6) + ' ' + n1(-h * 1.08) + ' ' + n1(b * 0.95) + ' ' + n1(-h * 0.8) + 'C' + n1(b * 1.35) + ' ' + n1(-h * 0.5) + ' ' + n1(b * 0.5) + ' ' + n1(-h * 0.2) + ' 0 0Z"/>' +
        '<path class="kl hell" style="stroke-width:' + n1(h * 0.035) + '" d="' + rip + '"/>';
    },
    function anemone(h, r) {   // Seeanemone
      var s = '';
      for (var k = -4; k <= 4; k++) {
        var a = k * 0.27, l = h * (0.72 + r() * 0.2), x = Math.sin(a) * l, y = -h * 0.2 - Math.cos(a) * l * 0.8, w = (k % 2 ? 1 : -1) * h * 0.09;
        s += '<path class="kl" style="stroke-width:' + n1(h * 0.085) + '" d="M' + n1(k * h * 0.045) + ' ' + n1(-h * 0.2) + 'Q' + n1(x * 0.5 + w) + ' ' + n1(y * 0.62) + ' ' + n1(x) + ' ' + n1(y) + '"/><circle class="kh" cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(h * 0.06) + '"/>';
      }
      return s + '<path class="kf" d="M' + n1(-h * 0.2) + ' 0L' + n1(-h * 0.27) + ' ' + n1(-h * 0.27) + 'Q0 ' + n1(-h * 0.38) + ' ' + n1(h * 0.27) + ' ' + n1(-h * 0.27) + 'L' + n1(h * 0.2) + ' 0Z"/>';
    },
    function kugeln(h) {   // Blasenkoralle
      return [[-0.3, 0.26, 0.24], [0.32, 0.25, 0.23], [-0.13, 0.56, 0.24], [0.2, 0.55, 0.2], [0.02, 0.8, 0.17], [0.02, 0.24, 0.25]].map(function (k) {
        var x = k[0] * h, y = -k[1] * h, q = k[2] * h;
        return '<circle class="kf rand" cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(q) + '"/><circle class="kh" cx="' + n1(x - q * 0.32) + '" cy="' + n1(y - q * 0.36) + '" r="' + n1(q * 0.24) + '"/>';
      }).join('');
    }
  ];
  /* r = Fach, c = {d, t} geschafft/gesamt, R = Größe, H = Helfer aus app.js {esc} */
  window.LK_RIFF = function (r, i, x, y, R, c, f, full, esc) {
    y -= R * 0.22;   // Riff samt Beschriftung sitzt mittig auf dem Platz der Galaxie
    var z = zufall(i + 11), n = Math.min(9, Math.max(1, c.t)), offen = c.d ? Math.max(1, Math.floor(f * n + 1e-6)) : 0;
    var top = y + R * 0.02, s = '', id = 'fels' + i, plaetze = [], k;
    for (k = 0; k < n; k++) plaetze.push({ t: n === 1 ? 0 : -1 + 2 * k / (n - 1), art: (i * 2 + k * 3) % KORALLEN.length, k: k });
    if (full) s += '<radialGradient id="aura' + i + '"><stop offset="0" style="stop-color:#fff;stop-opacity:.5"/><stop offset=".35" style="stop-color:var(--c);stop-opacity:.38"/><stop offset="1" style="stop-color:var(--c);stop-opacity:0"/></radialGradient>' +
      '<circle class="aura" cx="' + x + '" cy="' + n1(y - R * 0.2) + '" r="' + n1(R * 1.7) + '" fill="url(#aura' + i + ')"/>';
    s += '<circle class="glow" cx="' + x + '" cy="' + n1(y - R * 0.1) + '" r="' + n1(R * 1.1) + '"/>';
    s += '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="f0"/><stop offset=".5" class="f1"/><stop offset="1" class="f2"/></linearGradient>';
    // Seegras: immer da, damit auch ein neues Riff nicht leer wirkt
    var gras = '';
    for (k = 0; k < 9; k++) { var gx = x + (z() * 2 - 1) * R * 0.95, gh = R * (0.22 + z() * 0.24), gy = boden(gx) + 3; gras += 'M' + n1(gx) + ' ' + n1(gy) + 'q' + n1((z() - 0.5) * 10) + ' ' + n1(-gh * 0.6) + ' ' + n1((z() - 0.5) * 8) + ' ' + n1(-gh); }
    s += '<path class="gras" d="' + gras + '"/>';
    function boden(px) { var u = (px - x) / (R * 1.12); return top + R * 0.52 * u * u; }
    // zuerst die äußeren, dann die mittleren Korallen (stehen vorne)
    // Reihenfolge des Aufblühens ist fest: Koralle k blüht, sobald k+1 Themen geschafft sind, von der Mitte nach außen
    var rang = plaetze.slice().sort(function (a, b) { return Math.abs(a.t) - Math.abs(b.t) || a.k - b.k; });
    rang.forEach(function (p, q) { p.an = q < offen; });
    plaetze.sort(function (a, b) { return Math.abs(b.t) - Math.abs(a.t); }).forEach(function (p) {
      var px = x + p.t * R * 0.86, h = R * (n < 5 ? 0.96 : 0.84) * (1 - Math.abs(p.t) * 0.22) * (0.94 + z() * 0.14) * (p.an ? 1 : 0.56);
      s += '<g transform="translate(' + n1(px) + ' ' + n1(boden(px) + 4) + ') rotate(' + n1(p.t * 26) + ')"><g class="kor t' + (p.k % 3) + (p.an ? ' an' : '') + '" style="animation-delay:-' + n1(z() * 6) + 's">' + KORALLEN[p.art](h, z) + '</g></g>';
    });
    // Felsen, nach unten im Blau verschwindend
    s += '<path d="M' + n1(x - R * 1.16) + ' ' + n1(top + R * 0.62) + 'C' + n1(x - R * 0.95) + ' ' + n1(top + R * 0.2) + ' ' + n1(x - R * 0.5) + ' ' + n1(top - R * 0.02) + ' ' + x + ' ' + n1(top) +
      'S' + n1(x + R * 0.98) + ' ' + n1(top + R * 0.22) + ' ' + n1(x + R * 1.16) + ' ' + n1(top + R * 0.62) + 'C' + n1(x + R * 0.9) + ' ' + n1(top + R * 1.02) + ' ' + n1(x - R * 0.9) + ' ' + n1(top + R * 1.02) + ' ' + n1(x - R * 1.16) + ' ' + n1(top + R * 0.62) + 'Z" fill="url(#' + id + ')"/>';
    // Luftblase mit dem Fachsymbol
    var by = top + R * 0.28, br = R * 0.29, isz = br * 1.15;
    s += '<circle class="blase" cx="' + x + '" cy="' + n1(by) + '" r="' + n1(br) + '"/><path class="blaseg" d="M' + n1(x - br * 0.68) + ' ' + n1(by - br * 0.2) + 'A' + n1(br * 0.72) + ' ' + n1(br * 0.72) + ' 0 0 1 ' + n1(x - br * 0.1) + ' ' + n1(by - br * 0.7) + '"/>' +
      '<use class="nic" href="#i-' + r.id + '" x="' + n1(x - isz / 2) + '" y="' + n1(by - isz / 2) + '" width="' + n1(isz) + '" height="' + n1(isz) + '"/>';
    if (full) s += '<g class="kreisel" style="transform-origin:' + x + 'px ' + n1(y - R * 1.02) + 'px"><g class="hin">' +
      [[-0.42, 0.02, 0.6], [0.04, -0.2, 0.48], [0.1, 0.16, 0.5], [0.5, -0.04, 0.56]].map(function (p) { return '<g transform="translate(' + n1(x + p[0] * R) + ' ' + n1(y - R * 1.02 + p[1] * R) + ') scale(' + p[2] + ')">' + FISCH + '</g>'; }).join('') + '</g></g>';
    s += '<circle class="hit" cx="' + x + '" cy="' + y + '" r="' + n1(R * 1.3) + '"/>';
    var ly = top + R * 0.62 + 18, zl = r.short || [r.name];
    zl.forEach(function (ln, q) { s += '<text class="nm" x="' + x + '" y="' + n1(ly + q * 18) + '">' + esc(ln) + '</text>'; });
    return s + '<text class="ct" x="' + x + '" y="' + n1(ly + zl.length * 18) + '">' + (full ? '★ ' : '') + c.d + ' / ' + c.t + '</text>';
  };

  szene();
  document.addEventListener('lk-thema', szene);
})();
