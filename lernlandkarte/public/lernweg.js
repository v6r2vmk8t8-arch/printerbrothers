/* Lernlandkarte – Lernweg: ein Thema in drei Stationen lernen.
     1. Verstehen     kleine Schritte mit Bild, Beispiel aus dem Alltag und einer Frage zum Mitdenken
     2. Ausprobieren  Aufgaben mit Tipps, ohne Punkte
     3. Zeigen        das Quiz (app.js); bei Fehlern gibt es die passende Erklärung aus Station 1
   Inhalte: stufen/<nr>/lernweg.js → window.LERN_WEG["<fach>.<thema>"] (Aufbau siehe dort).
   Themen ohne Lernweg bleiben wie bisher (Lernstoff und Quiz).
   Fortschritt: done["c.<fach>.<thema>.<nr>"] je gelesenem Schritt, "….u" = Ausprobieren fertig.
   Wird direkt nach app.js geladen; state, done, shuf, render … kommen von dort. */
window.WEG = (function () {
  'use strict';
  var ALLE = window.LERN_WEG || {};
  function hat(r, b) { return !!(r && b && ALLE[r.id + '.' + b.id]); }
  function weg(r, b) { return ALLE[r.id + '.' + b.id]; }
  function key(r, b, x) { return 'c.' + r.id + '.' + b.id + '.' + x; }

  /* Quizfragen mit dem passenden Schritt verknüpfen (zu: je Eintrag im Fragenpool die Nummer des Schritts) */
  DATA.concat(WAHL.filter(function (r) { return DATA.indexOf(r) < 0; })).forEach(function (r) {   // auch ausgeschaltete Wahlfächer
    r.tb.forEach(function (b) {
      var w = weg(r, b); if (!w) return;
      if (b.sets && w.sonst) b.sets = b.sets.map(function (t) {
        return Object.assign({}, t, { qs: t.qs.map(function (x) { return typeof x === 'function' ? function () { var q = x(); return Object.assign({}, q, { s: w.sonst(q) }); } : Object.assign({}, x, { s: w.sonst(x) }); }) });
      });
      if (!w.zu || !b.pool) return;
      b.pool = b.pool.map(function (x, i) {
        var s = w.zu[i]; if (s === undefined) s = w.sonst;
        if (s === undefined) return x;
        function mit(q) { return Object.assign({}, q, { s: typeof s === 'function' ? s(q) : s }); }
        return typeof x === 'function' ? function () { return mit(x()); } : mit(x);
      });
    });
  });

  /* ---------- Stand ---------- */
  function stand(r, b) {
    var w = weg(r, b), n = w.schritte.length, g = 0, erst = -1;
    for (var i = 0; i < n; i++) { if (done[key(r, b, i)]) g++; else if (erst < 0) erst = i; }
    return { n: n, g: g, erst: erst < 0 ? 0 : erst, v: g === n, u: !!done[key(r, b, 'u')], q: !!(done[qkey(r, b)] || {}).passed };
  }
  function merke(k) { if (!done[k]) { done[k] = 1; save(); } }

  /* ---------- Bausteine zum Anfassen ---------- */
  function bruch(z, n) { return '<span class="frac"><span>' + z + '</span><span>' + n + '</span></span>'; }
  function svg(w, h, body, label) { return '<svg class="g" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '" style="max-width:' + w + 'px">' + body + '</svg>'; }
  function regler(name, k, wert, min, max, text) {   // text: Anzeige statt der bloßen Zahl
    return '<div class="wreg"><span>' + name + '</span><button type="button" data-w="wid" data-k="' + k + '" data-v="' + (wert - 1) + '" aria-label="' + name + ' kleiner"' + (wert <= min ? ' disabled' : '') + '>−</button><b>' + (text === undefined ? wert : text) + '</b>' +
      '<button type="button" data-w="wid" data-k="' + k + '" data-v="' + (wert + 1) + '" aria-label="' + name + ' größer"' + (wert >= max ? ' disabled' : '') + '>+</button></div>';
  }
  function chips(k, werte, akt, text) {
    return '<div class="wchips">' + werte.map(function (v, i) { return '<button type="button" data-w="wid" data-k="' + k + '" data-v="' + i + '" aria-pressed="' + (i === akt) + '">' + text(v) + '</button>'; }).join('') + '</div>';
  }
  var BAUSTEIN = {
    /* Pizza: Nenner = in wie viele Teile, Zähler = wie viele davon */
    pizza: {
      start: { z: 3, n: 4 },
      html: function (s) {
        s.z = Math.min(s.z, s.n);
        var cx = 90, cy = 90, R = 80, body = '<circle cx="90" cy="90" r="86" class="wrand"/>';
        for (var k = 0; k < s.n; k++) {
          var a = -Math.PI / 2 + k * 2 * Math.PI / s.n, e = a + 2 * Math.PI / s.n, m = (a + e) / 2, f = function (w, r) { return (cx + Math.cos(w) * r).toFixed(1) + ',' + (cy + Math.sin(w) * r).toFixed(1); };
          body += '<path class="' + (k < s.z ? 'wkaese' : 'g-w') + ' g-l" d="M' + cx + ',' + cy + 'L' + f(a, R) + 'A' + R + ',' + R + ' 0 ' + (e - a > Math.PI ? 1 : 0) + ' 1 ' + f(e, R) + 'Z"/>';
          if (k < s.z) body += '<circle class="wbelag" r="5" cx="' + f(m, R * 0.62).replace(',', '" cy="') + '"/>';
        }
        return '<div class="wzwei">' + svg(180, 180, body, s.z + ' von ' + s.n + ' Teilen') + '<div><p class="wgross">' + bruch(s.z, s.n) + '</p>' +
          regler('Zähler', 'z', s.z, 1, s.n) + regler('Nenner', 'n', s.n, 2, 12) + '</div></div>' +
          '<p class="wsatz" role="status">' + (s.z === s.n ? 'Alle ' + s.n + ' Teile: Das ist <b>1 Ganzes</b>.' : 'Die Pizza hat <b>' + s.n + '</b> gleich große Teile. Du nimmst <b>' + s.z + '</b> davon.') + '</p>';
      }
    },
    /* Erweitern: jeder Teil wird noch einmal geteilt, die gefärbte Fläche bleibt gleich */
    erweitern: {
      start: { f: 1, b: 0 },
      html: function (s) {
        var B = [[1, 2], [2, 3], [3, 4]], q = B[s.b], z = q[0], n = q[1], F = [1, 2, 3, 4], f = F[s.f], W = 300;
        function balken(y, zz, nn) { var o = ''; for (var k = 0; k < nn; k++) o += '<rect class="' + (k < zz ? 'g-f' : 'g-w') + ' g-l" x="' + (4 + k * W / nn).toFixed(2) + '" y="' + y + '" width="' + (W / nn).toFixed(2) + '" height="40"/>'; return o; }
        var x = 4 + W * z / n;
        return '<p class="wklein">Bruch</p>' + chips('b', B, s.b, function (v) { return bruch(v[0], v[1]); }) +
          '<p class="wklein">Jeden Teil noch einmal teilen in</p>' + chips('f', F, s.f, function (v) { return v; }) +
          svg(308, 116, balken(4, z, n) + balken(70, z * f, n * f) + '<path class="g-c2 g-d" d="M' + x + ',0V114"/>', z + '/' + n + ' ist gleich groß wie ' + z * f + '/' + n * f) +
          '<p class="wgross">' + bruch(z, n) + ' = ' + (f > 1 ? bruch(z + ' · ' + f, n + ' · ' + f) + ' = ' : '') + bruch(z * f, n * f) + '</p>' +
          '<p class="wsatz" role="status">' + (f > 1 ? 'Es sind <b>mehr</b> Teile, aber sie sind <b>kleiner</b>. Die gefärbte Fläche bleibt gleich.' : 'Wähle 2, 3 oder 4 und schau, was mit dem unteren Balken passiert.') + '</p>';
      }
    },
    /* Hunderterfeld: Bruch, Dezimalzahl und Prozent sind drei Schreibweisen für dieselbe Menge */
    hundert: {
      start: { i: 1 },
      html: function (s) {
        var B = [[1, 2], [1, 4], [3, 4], [1, 5], [1, 10], [1, 100]], q = B[s.i], h = 100 / q[1] * q[0], body = '';
        for (var k = 0; k < 100; k++) body += '<rect class="' + (k < h ? 'g-f' : 'g-w') + '" x="' + (3 + (k % 10) * 18) + '" y="' + (3 + Math.floor(k / 10) * 18) + '" width="16" height="16" rx="3" style="stroke:var(--line)"/>';
        return chips('i', B, s.i, function (v) { return bruch(v[0], v[1]); }) +
          '<div class="wzwei">' + svg(186, 186, body, h + ' von 100 Kästchen') + '<div class="wdrei"><p><small>Bruch</small><b>' + bruch(q[0], q[1]) + (q[1] === 100 ? '' : ' = ' + bruch(h, 100)) + '</b></p><p><small>Dezimalzahl</small><b>' + String(h / 100).replace('.', ',') + '</b></p><p><small>Prozent</small><b>' + h + ' %</b></p></div></div>' +
          '<p class="wsatz" role="status"><b>' + h + '</b> von 100 Kästchen ' + (h === 1 ? 'ist' : 'sind') + ' gefärbt.</p>';
      }
    }
  };

  /* wid: "name" oder ["name", Inhalte] */
  function teil(s) { return BAUSTEIN[Array.isArray(s.wid) ? s.wid[0] : s.wid]; }
  function widHtml(s, W) { return teil(s).html(W.wid, s.wid[1]); }

  /* ---------- Fragen in Station 1 und 2 (ohne Punkte, beliebig viele Versuche) ---------- */
  function frisch(item) {
    var it = typeof item === 'function' ? item() : item, f = { it: it, zu: {}, sel: null, ok: false, tipps: 0, loes: false, wert: '', hin: '' };
    if (it.o) f.opts = shuf(it.o.map(function (t, i) { return { t: t, i: i }; }));
    return f;
  }
  function frageHtml(f, vor) {
    var it = f.it, fertig = f.ok || f.loes, h = '<p class="qtext">' + nb(esc(it.q)) + '</p>';
    if (it.bild) h += lernPrep(it.bild).html;
    if (f.opts) {
      h += '<div class="opts">' + f.opts.map(function (o, k) {
        var c = 'opt'; if (fertig && o.i === 0) c += ' right'; else if (f.zu[k]) c += ' wrong'; else if (k === f.sel) c += ' sel';
        return '<button type="button" class="' + c + '" data-w="opt" data-v="' + k + '"' + (fertig || f.zu[k] ? ' disabled' : ' aria-pressed="' + (k === f.sel) + '"') + '>' + nb(esc(o.t)) + '</button>';
      }).join('') + '</div>';
      if (!fertig) h += '<div class="nextrow pruefrow"><button type="button" class="go" data-w="pruef"' + (f.sel == null ? ' disabled' : '') + '>' + ic('check-circle') + 'Antwort prüfen</button>' + tippKnopf(f) + '</div>';
    } else {
      h += '<div class="numrow"><label class="sr" for="wans">Deine Antwort</label><input id="wans" type="text" inputmode="' + (it.minus || String(it.n).charAt(0) === '-' ? 'text' : it.dec ? 'decimal' : 'numeric') + '" autocomplete="off" placeholder="Antwort" value="' + esc(fertig && f.loes ? String(it.n) : f.wert) + '"' + (fertig ? ' disabled class="right"' : '') + '>' + (it.u ? '<span>' + esc(it.u) + '</span>' : '') +
        (fertig ? '' : '<button type="button" class="go" data-w="pruef">Prüfen</button>' + tippKnopf(f)) + '</div>';
    }
    h += '<div role="status">';
    if (!fertig && f.hin) h += '<div class="fb whin"><b>' + ic('retry') + 'Noch nicht ganz.</b><p>' + nb(esc(f.hin)) + '</p></div>';
    if (!fertig) (it.tipp || []).slice(0, f.tipps).forEach(function (t, i) { h += '<div class="wtipp"><b>' + ic('bulb') + 'Tipp ' + (i + 1) + '</b><p>' + nb(esc(t)) + '</p></div>'; });
    if (fertig) h += '<div class="fb ' + (f.ok ? 'ok' : 'whin') + '"><b' + (f.ok ? ' class="ok"' : '') + '>' + (f.ok ? ic('check-circle') + 'Genau!' : ic('bulb') + 'So geht es:') + '</b><p>' + nb(esc(it.e || '')) + '</p></div>';
    return h + '</div>';
  }
  function tippKnopf(f) {
    var t = f.it.tipp || []; if (!t.length) return '';
    return f.tipps < t.length ? '<button type="button" class="go ghost" data-w="tipp">' + ic('bulb') + (f.tipps ? 'Noch ein Tipp' : 'Tipp') + '</button>' : '<button type="button" class="go ghost" data-w="loes">Lösung zeigen</button>';
  }
  function pruefe(f) {
    var it = f.it, ok;
    if (f.opts) {
      if (f.sel == null) return;
      var o = f.opts[f.sel]; ok = o.i === 0;
      if (!ok) { f.zu[f.sel] = 1; f.hin = (it.f && it.f[o.i]) || 'Überleg noch einmal und probier eine andere Antwort.'; f.sel = null; }
    } else {
      var el = $('#wans'), roh = el ? el.value.trim() : ''; if (!roh) { if (el) el.focus(); return; }
      f.wert = roh;
      var x = parseFloat(roh.replace(/\s/g, '').replace(/[−–]/g, '-').replace(',', '.')), y = parseFloat(String(it.n).replace(',', '.'));
      ok = Math.abs(x - y) < 1e-9;
      if (!ok) { f.hin = (it.tipp || [])[f.tipps] ? 'Kein Problem, hier ist ein Tipp.' : 'Rechne noch einmal nach.'; if (f.tipps < (it.tipp || []).length) f.tipps++; }
    }
    f.ok = ok;
    if (window.LK_TON) LK_TON.signal(ok ? 'richtig' : 'falsch');
    return ok;
  }

  /* ---------- Ansicht ---------- */
  function akt() { var r = byId(state.region); return { r: r, b: r.tb.find(function (x) { return x.id === state.weg.tb; }) }; }
  function stationen(r, b, teil) {
    var s = stand(r, b), T = [['Verstehen', 'bulb', s.v, s.g + ' von ' + s.n], ['Ausprobieren', 'pencil', s.u, s.u ? 'gemacht' : 'mit Tipps'], ['Zeigen', 'star', s.q, s.q ? 'geschafft' : 'das Quiz']];
    return '<div class="wstat" role="group" aria-label="Lernweg">' + T.map(function (t, i) {
      return '<button type="button" data-w="teil" data-tb="' + b.id + '" data-v="' + i + '" class="' + (t[2] ? 'ok' : '') + (teil === i ? ' cur' : '') + '"' + (teil === i ? ' aria-current="step"' : '') + '><span class="wk">' + ic(t[2] ? 'check' : t[1]) + '</span><b>' + t[0] + '</b><small>' + t[3] + '</small></button>';
    }).join('') + '</div>';
  }
  /* Englische Sätze eines Themas zum Nachsprechen (sprechen.js) */
  function saetze(w) {
    var da = {};
    return [].concat.apply([], w.schritte.map(function (s) { return s.wid && s.wid[0] === 'karten' && s.wid[1].s === 'en-GB' ? s.wid[1].w : []; }))
      .filter(function (x) { return da[x[0]] ? false : (da[x[0]] = true); });
  }
  /* Karte im Fach */
  function karte(r, b) {
    var s = stand(r, b), n = !s.v ? 0 : !s.u ? 1 : 2, txt = n === 0 ? (s.g ? 'Weiter verstehen' : 'Los geht’s') : n === 1 ? 'Jetzt ausprobieren' : (done[qkey(r, b)] ? 'Quiz wiederholen' : 'Zeig, was du kannst');
    return stationen(r, b, -1) + '<div class="btnrow"><button class="go" type="button" data-w="teil" data-tb="' + b.id + '" data-v="' + n + '">' + ic(n === 2 ? 'star' : 'play') + txt + '</button>' + lernBtn(r, b).replace('Lernstoff', 'Zum Nachlesen') +
      (saetze(weg(r, b)).length ? '<button class="go ghost" type="button" data-sprechen="' + b.id + '">' + ic('mikro') + 'Sprechen üben</button>' : '') + '</div>';
  }
  /* Zahlen, Einheiten und „= Ergebnis“ am Zeilenende nicht auseinanderreißen (nur im Text, nicht in HTML-Klammern) */
  function fest(h) {
    return h.split(/(<[^>]*>)/).map(function (t, i) {
      if (i % 2) return t;
      t = t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00A0').replace(/(^| )([=·:+−<>]|&lt;|&gt;) (?=\d|$)/g, '$1$2\u00A0').replace(/\b1 :[ \u00A0](?=\d)/g, '1\u00A0:\u00A0');
      return window.nbUnits ? nbUnits(t) : t;
    }).join('');
  }
  function html() {
    var W = state.weg, x = akt(), r = x.r, b = x.b, w = weg(r, b), n = w.schritte.length;
    var h = '<button class="back" type="button" data-quit>' + ic('arrow-left') + 'Zurück zum Fach</button>' +
      '<header class="lhead"><span class="tile lg">' + ic(r.id) + '</span><div><p class="kick">' + esc(r.name) + '</p><h2>' + esc(b.title) + '</h2></div></header>' + stationen(r, b, W.teil);
    return h + fest(W.teil === 0 ? (W.i < n ? schrittHtml(W, w) : merkHtml(w)) : W.i < w.ueben.length ? uebHtml(W, w) : uebFertig());
  }
  function punkte(n, i, wort) { return '<div class="wpos"><span class="dots" aria-hidden="true">' + Array.apply(null, Array(n)).map(function (_, k) { return '<span class="dot' + (k < i ? ' ok' : k === i ? ' cur' : '') + '"></span>'; }).join('') + '</span><span class="muted small">' + wort + ' ' + (i + 1) + ' von ' + n + '</span></div>'; }
  function schrittHtml(W, w) {
    var s = w.schritte[W.i], h = punkte(w.schritte.length, W.i, 'Schritt') + '<h3 class="wh">' + esc(s.t) + '</h3><div class="lern wlern">' + lernPrep(s.html).html + '</div>';
    if (s.wid) h += '<section class="wwerk"><p class="wlab">' + ic('hand') + 'Probier es aus</p><div id="wid">' + widHtml(s, W) + '</div></section>';
    if (s.vor) h += '<section class="wvor"><p class="wlab">' + ic('pencil') + (/^(mathe|physik|chemie)/.test(state.region) ? 'Gemeinsam rechnen' : 'Schritt für Schritt') + '</p><p><b>' + nb(esc(s.vor.q)) + '</b></p><ol>' + s.vor.z.slice(0, W.vor).map(function (z) { return '<li>' + lernPrep(z).html + '</li>'; }).join('') + '</ol>' +
      (W.vor < s.vor.z.length ? '<button type="button" class="go ghost" data-w="vor">' + (W.vor ? 'Nächster Schritt' : 'Ersten Schritt zeigen') + ic('chevron-down') + '</button>' : '') + '</section>';
    if (s.merk) h += '<div class="lern wlern">' + lernPrep('<div class="merk">' + s.merk + '</div>').html + '</div>';
    h += '<section class="wfrage"><p class="wlab">' + ic('target') + 'Kurz nachgedacht</p>' + frageHtml(W.f) + '</section>';
    var fertig = W.f.ok || W.f.loes;
    h += '<div class="lernnav">' + (W.i ? '<button type="button" class="go ghost" data-w="zur">' + ic('arrow-left') + 'Zurück</button>' : '') + '<span class="sp"></span><button type="button" class="go' + (fertig ? '' : ' ghost') + '" data-w="weiter">' + (fertig ? 'Weiter' : 'Frage überspringen') + ic('arrow-right') + '</button></div>';
    return h;
  }
  function merkHtml(w) {
    return '<h3 class="wh">Das Wichtigste auf einen Blick</h3><ol class="wmerk">' + w.schritte.map(function (s, i) { return '<li><button type="button" data-w="schritt" data-v="' + i + '"><b>' + esc(s.t) + '</b><span>' + lernPrep(s.merk).html + '</span></button></li>'; }).join('') + '</ol>' +
      '<p class="muted small">Tippe auf einen Punkt, wenn du ihn noch einmal ansehen willst.</p><div class="lernnav"><button type="button" class="go" data-w="teil" data-v="1">' + ic('pencil') + 'Weiter zum Ausprobieren</button></div>';
  }
  function uebHtml(W, w) {
    var fertig = W.f.ok || W.f.loes, s = w.schritte[W.f.it.s];
    return punkte(w.ueben.length, W.i, 'Aufgabe') + '<p class="muted small">Hier gibt es keine Punkte. Probier so oft du willst und hol dir Tipps.</p>' + frageHtml(W.f) +
      '<div class="lernnav">' + (s ? '<details class="can whilf"><summary>Erklärung dazu</summary>' + kurz(s) + '</details>' : '') + '<span class="sp"></span><button type="button" class="go' + (fertig ? '' : ' ghost') + '" data-w="weiter">' + (fertig ? 'Weiter' : 'Überspringen') + ic('arrow-right') + '</button></div>';
  }
  function uebFertig() {
    return '<h3 class="wh">Gut geübt!</h3><p>Fühlst du dich sicher? Dann zeig im Quiz, was du kannst. Du kannst auch noch eine Runde üben, dann kommen andere Zahlen.</p>' +
      '<div class="nextrow"><button type="button" class="go" data-w="teil" data-v="2">' + ic('star') + 'Zum Quiz</button><button type="button" class="go ghost" data-w="nochmal">' + ic('retry') + 'Noch eine Runde üben</button></div>';
  }
  function kurz(s) { return fest('<div class="lern wlern">' + lernPrep('<p>' + s.kurz + '</p><div class="merk">' + s.merk + '</div>').html + '</div>'); }

  /* ---------- Quiz: passende Erklärung bei Fehlern ---------- */
  function hilfe(qz, q) {
    var r = byId(qz.rid), b = r && r.tb.find(function (x) { return x.id === qz.tid; });
    if (qz.fq || q.s === undefined || !hat(r, b)) return '';
    return '<details class="can whilf" open><summary>So geht’s: ' + esc(weg(r, b).schritte[q.s].t) + '</summary>' + kurz(weg(r, b).schritte[q.s]) + '</details>';
  }
  function nachQuiz(qz, r, b) {
    if (!hat(r, b)) return '';
    var S = {}; qz.res.forEach(function (x, i) { var s = qz.qs[i].s; if (!x.ok && s !== undefined) S[s] = 1; });
    var L = Object.keys(S); if (!L.length) return '';
    return '<h3>' + (L.length > 1 ? 'Diese Schritte helfen dir' : 'Dieser Schritt hilft dir') + '</h3><div class="btnrow">' + L.map(function (s) { return '<button type="button" class="go ghost" data-w="schritt" data-tb="' + b.id + '" data-v="' + s + '">' + ic('bulb') + esc(weg(r, b).schritte[s].t) + '</button>'; }).join('') + '</div>';
  }

  /* ---------- Bedienung ---------- */
  function oeffne(tb, teil, i) {
    if (teil === 2) { startQuiz(state.region, tb); return; }
    state.view = 'weg'; state.quiz = null; state.weg = { tb: tb, teil: teil };
    var x = akt(), s = stand(x.r, x.b);
    zeig(i !== undefined ? i : teil === 0 ? (s.v ? s.n : s.erst) : 0);
  }
  function zeig(i) {
    var W = state.weg, x = akt(), w = weg(x.r, x.b), s;
    W.i = i; W.vor = 0; W.f = null; W.wid = null;
    if (W.teil === 0) {
      s = w.schritte[i];
      if (s) { W.f = frisch(s.frage); if (s.wid) W.wid = Object.assign({}, teil(s).start); }
    } else if (w.ueben[i]) W.f = frisch(w.ueben[i]);
    render(); $('#panel').scrollIntoView({ block: 'start' });
  }
  function neu() { drawPanel(false); }
  $('#panel').addEventListener('click', function (e) {
    var t = e.target.closest('[data-w]'); if (!t) return;
    var a = t.dataset.w, v = Number(t.dataset.v), W = state.weg;
    if (a === 'teil') { oeffne(t.dataset.tb || W.tb, v); return; }
    if (a === 'schritt') { oeffne(t.dataset.tb || W.tb, 0, v); return; }
    if (!W) return;
    var x = akt();
    if (a === 'wid') {
      W.wid[t.dataset.k] = v; var alt = '[data-k="' + t.dataset.k + '"]' + (t.getAttribute('aria-label') ? '[aria-label="' + t.getAttribute('aria-label') + '"]' : '[data-v="' + v + '"]');
      $('#wid').innerHTML = fest(widHtml(weg(x.r, x.b).schritte[W.i], W));
      var el = $('#wid ' + alt); if (el) el.focus({ preventScroll: true });
    }
    else if (a === 'vor') { W.vor++; behalte(); neu(); var kn = $('#panel [data-w="vor"]'); if (kn) kn.focus({ preventScroll: true }); }
    else if (a === 'opt') { W.f.sel = v; W.f.hin = ''; neu(); }
    else if (a === 'pruef') machPruef();
    else if (a === 'tipp') { behalte(); W.f.tipps++; W.f.hin = ''; neu(); }
    else if (a === 'loes') { W.f.loes = true; neu(); }
    else if (a === 'zur') zeig(W.i - 1);
    else if (a === 'nochmal') zeig(0);
    else if (a === 'weiter') {
      if (W.teil === 0) merke(key(x.r, x.b, W.i));
      else if (W.i === weg(x.r, x.b).ueben.length - 1) { merke(key(x.r, x.b, 'u')); if (window.LK_TON) LK_TON.signal('fertig'); }
      zeig(W.i + 1);
    }
  });
  function behalte() { var el = $('#wans'); if (el && state.weg.f) state.weg.f.wert = el.value; }
  function machPruef() {
    var ok = pruefe(state.weg.f); if (ok === undefined) return;
    neu();
    if (ok) { sparkle($('#panel .opt.right') || $('#wans'), 14, false); var w = $('#panel [data-w="weiter"]'); if (w) w.focus({ preventScroll: true }); }
    else { var i = $('#wans'); if (i) { i.focus({ preventScroll: true }); i.select(); } }
  }
  $('#panel').addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'wans') { e.preventDefault(); machPruef(); } });

  /* ---------- Stil ---------- */
  (function () {
    var css = document.createElement('style');
    css.textContent = [
      '.wstat{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0 4px}',
      '.tbcard .wstat{margin:0}',
      '.wstat button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;padding:10px 2px 8px;border:1.5px solid var(--line);border-radius:14px;background:var(--surface);text-align:center}',
      '.wstat b{font-size:clamp(.68rem,3.4vw,.95rem);font-weight:700;color:var(--ink)}.wstat small{font-size:.78rem;color:var(--muted)}',
      '.wstat .wk{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;color:var(--c);background:color-mix(in oklab,var(--c) 14%,var(--surface))}',
      '.wstat .ok .wk{background:var(--c);color:var(--on-c)}.wstat .ok .wk .ic{stroke-width:2.6}',
      '.wstat .cur{border-color:var(--c);background:color-mix(in oklab,var(--c) 14%,var(--surface));box-shadow:0 0 0 1px var(--c)}',
      '.wstat button:hover{border-color:var(--c)}.wstat button:focus-visible,.wreg button:focus-visible,.wchips button:focus-visible,.wmerk button:focus-visible{outline:3px solid var(--c);outline-offset:2px}',
      '.wpos{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:18px}.wpos .dots{margin:0;flex:1 1 0;min-width:0;flex-wrap:nowrap}.wpos .dot{flex:0 1 26px;min-width:8px;width:auto}.wpos .small{flex:none}',
      '.panel h3.wh{font:700 1.35rem/1.25 var(--display);margin-top:12px}',
      '.wlern{font-size:1.08rem}.wlern .fig{margin:12px 0}',
      '.wwerk,.wvor,.wfrage{margin-top:18px;padding:16px;border:1px solid var(--line);border-radius:16px;background:var(--surface)}',
      '.wfrage{border-color:color-mix(in oklab,var(--c) 45%,var(--line));background:color-mix(in oklab,var(--c) 6%,var(--surface))}',
      '.panel p.wlab{display:flex;align-items:center;gap:.45em;margin:0 0 6px;font-size:.85rem;font-weight:700;color:var(--c)}',
      '.wfrage .qtext{margin-top:0}',
      '.wvor ol{margin:8px 0 12px;padding-left:1.4em;font-size:1.05rem}.wvor li{margin:8px 0;animation:enter .35s ease}.wvor li::marker{color:var(--c);font-weight:700}.wvor li:has(.frac){line-height:2.1}',
      '.wzwei{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px 28px;margin-top:8px}.wzwei svg{flex:0 1 180px;width:180px}',
      '#wid svg.g{display:block;width:100%;height:auto;margin:10px auto 0;overflow:visible}#wid .wzwei svg.g{width:180px;margin:0}',
      '.wrand{fill:color-mix(in oklab,#E8590C 45%,var(--surface));stroke:none}.wkaese{fill:color-mix(in oklab,#FCC419 72%,var(--surface))}.wbelag{fill:#E03131}',
      '.panel .wgross{font:700 1.7rem/1.9 var(--display);text-align:center;margin:0}',
      '.panel .wsatz{text-align:center;margin-top:12px;min-height:3em}.panel .wklein{font-size:.88rem;color:var(--muted);margin:12px 0 6px}',
      '.wreg{display:grid;grid-template-columns:4.4em 44px 2em 44px;align-items:center;gap:6px;margin-top:8px}.wreg b{text-align:center;font-size:1.15rem;font-variant-numeric:tabular-nums}',
      '.wreg button{font:700 1.4rem/1 var(--body);width:44px;height:44px;border-radius:12px;border:1.5px solid color-mix(in oklab,var(--c) 50%,var(--line));background:color-mix(in oklab,var(--c) 12%,var(--surface));color:var(--ink);cursor:pointer}.wreg button:disabled{opacity:.35;cursor:default}',
      '.wchips{display:flex;flex-wrap:wrap;gap:8px}.wchips button{font:700 1.05rem/1.2 var(--body);min-width:46px;min-height:46px;padding:4px 10px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer}',
      '.wchips button[aria-pressed=true]{border-color:var(--c);background:color-mix(in oklab,var(--c) 22%,var(--surface));box-shadow:0 0 0 1px var(--c)}',
      '.wchips .frac{margin:0}',
      '.wdrei p{display:flex;flex-direction:column;margin:0 0 6px}.wdrei small{color:var(--muted)}.wdrei b{font-size:1.25rem;line-height:1.5}',
      '.wtipp{margin-top:12px;padding:10px 14px;border-radius:12px;background:var(--surface-2);border:1px dashed color-mix(in oklab,var(--c) 45%,var(--line))}.wtipp b{display:flex;align-items:center;gap:.4em}.panel .wtipp p{margin:4px 0 0}.wtipp p:has(.frac){line-height:2}',
      '.fb.whin{border-color:var(--c)}.fb.whin>b{color:var(--ink)}',
      '.wmerk{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:10px}.wmerk button{all:unset;box-sizing:border-box;width:100%;cursor:pointer;display:block;padding:12px 14px;border:1px solid var(--line);border-left:4px solid var(--c);border-radius:12px;background:var(--surface)}.wmerk button:hover{border-color:var(--c)}.wmerk b{display:block;color:var(--c)}.wmerk span b,.wmerk .frac{color:var(--ink)}.wmerk span b{display:inline}.wmerk span:has(.frac){line-height:2}',
      '.whilf{margin-top:14px}.lernnav .whilf{margin:0;flex:1 1 100%}.whilf .wlern{margin-top:10px}',
      '.whilf summary{white-space:normal!important}',
      ':root[data-look="orbit"] :is(.wstat button,.wwerk,.wvor,.wfrage,.wreg button,.wchips button,.wtipp,.wmerk button){border-radius:2px}'
    ].join('\n');
    document.head.appendChild(css);
  })();

  if (state.view === 'region') setTimeout(function () { if (state.view === 'region') drawPanel(false); }, 0);   // direkt im Fach geöffnet
  return { teile: BAUSTEIN, h: { bruch: bruch, svg: svg, regler: regler, chips: chips, saetze: saetze }, hat: hat, karte: karte, html: html, hilfe: hilfe, nachQuiz: nachQuiz, key: function () { var W = state.weg; return state.view === 'weg' && W ? W.tb + W.teil + '.' + W.i : ''; } };
})();
