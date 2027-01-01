/* Lernlandkarte – Fortschritt von zwei Geräten zusammenführen.
   LK_ABGLEICH(basis, hier, dort)
     basis = Stand beim letzten Abgleich (null = unbekannt), hier = Stand auf diesem Gerät, dort = Stand am Server.
   Regel: Was nur auf einer Seite geändert wurde, gilt. Wurde beides geändert, geht nichts Geschafftes verloren. */
(function () {
  'use strict';
  function gleich(a, b) {
    if (a === b) return true;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
    var k = {}, x; for (x in a) k[x] = 1; for (x in b) k[x] = 1;
    for (x in k) if (a[x] !== b[x]) return false;
    return true;
  }
  function z(v) { return Number(v) || 0; }
  /* Zähler: was seit der Basis auf beiden Seiten dazugekommen ist, zusammenzählen */
  function summe(b, h, d) { return b === undefined ? Math.max(z(h), z(d)) : Math.max(z(h), z(d), z(h) + z(d) - z(b)); }
  function tagNr(s) { return Math.round(Date.parse(s + 'T00:00:00Z') / 864e5); }

  function quiz(b, h, d) {
    var nh = h.n || 5, nd = d.n || 5, besser = z(h.best) / nh >= z(d.best) / nd ? h : d;
    var out = { best: z(besser.best), tries: summe(b ? b.tries : undefined, h.tries, d.tries), passed: !!(h.passed || d.passed) };
    if (besser.n) out.n = besser.n;
    mal(out, b, h, d);
    return out;
  }
  /* Wie oft geschafft (für den Rang), jeder Tag zählt nur einmal */
  function mal(out, b, h, d) {
    if (h.gd || d.gd) {
      var alt = function (v) { return Math.max(v && v.passed ? 1 : 0, z(v && v.g)); };
      var doppelt = b && h.gd && h.gd === d.gd && b.gd !== h.gd ? 1 : 0;
      out.g = Math.max(alt(h), alt(d), summe(b ? alt(b) : undefined, alt(h), alt(d)) - doppelt);
      out.gd = (h.gd || '') >= (d.gd || '') ? h.gd : d.gd;
    }
  }
  /* Erklärung oder Aufgaben bei „Verstehen“: gelöste Fragen derselben Runde zusammenlegen, sonst gilt die neuere Runde */
  function verstehen(b, h, d) {
    var out = { g: 0, gd: '', r: '' }, hg = h.gd || '', dg = d.gd || '';
    mal(out, b, h, d);
    out.r = hg > dg ? h.r || '' : dg > hg ? d.r || '' : ((h.r || '') + ' ' + (d.r || '')).split(' ').filter(function (x, i, l) { return x && l.indexOf(x) === i; }).join(' ');
    return out;
  }
  /* Erledigte Tage der Woche bis zum Tag e (Nummer), aus den gemerkten Tagen (l) und der Serie beider Seiten */
  function woche(e, h, d) {
    var out = [];
    for (var n = e - 6; n <= e; n++) {
      var t = new Date(n * 864e5).toISOString().slice(0, 10);
      if ([h, d].some(function (r) { var x = tagNr(r.d); return (n <= x && n > x - z(r.s)) || String(r.l || '').split(' ').indexOf(t) >= 0; })) out.push(t);
    }
    return out.join(' ');
  }
  function tag(b, h, d) {
    var spaet = h.d >= d.d ? h : d, frueh = spaet === h ? d : h;
    var sE = tagNr(spaet.d), sA = sE - z(spaet.s) + 1, fE = tagNr(frueh.d), fA = fE - z(frueh.s) + 1;
    var s = fE >= sA - 1 ? sE - Math.min(sA, fA) + 1 : z(spaet.s);   // Serien, die aneinander anschließen, zählen als eine
    var o = { d: spaet.d, ok: h.d === d.d ? !!(h.ok || d.ok) : !!spaet.ok, s: s, b: Math.max(z(h.b), z(d.b), s) };
    var doppelt = b && h.d === d.d && b.d !== h.d ? 1 : 0;            // derselbe Tag auf beiden Geräten zählt einmal
    o.n = Math.max(z(h.n), z(d.n), summe(b ? b.n : undefined, h.n, d.n) - doppelt);
    o.r = Math.min(o.n, Math.max(z(h.r), z(d.r), summe(b ? b.r : undefined, h.r, d.r) - (doppelt && h.ok && d.ok ? 1 : 0)));
    o.l = woche(sE, h, d);
    return o;
  }
  window.LK_ABGLEICH = function (basis, hier, dort) {
    var out = {}, keys = {}, k;
    for (k in hier) keys[k] = 1;
    for (k in dort) keys[k] = 1;
    for (k in keys) {
      var h = hier[k], d = dort[k], b = basis ? basis[k] : undefined, v;
      if (gleich(h, d)) v = h;
      else if (basis && gleich(h, b)) v = d;       // nur am Server geändert (auch gelöscht)
      else if (basis && gleich(d, b)) v = h;       // nur hier geändert (auch gelöscht)
      else if (h === undefined || d === undefined) v = h === undefined ? d : h;
      else if (k === 't.tag') v = tag(b, h, d);
      else if (k.charAt(0) === 'q') v = quiz(basis ? (b || { tries: 0 }) : null, h, d);
      else if (k.charAt(0) === 'v') v = verstehen(basis ? (b || {}) : null, h, d);
      else v = h;
      if (v !== undefined) out[k] = v;
    }
    return out;
  };
})();
