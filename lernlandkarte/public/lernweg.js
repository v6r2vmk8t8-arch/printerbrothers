/* Lernlandkarte – Lernweg: ein Thema in drei Stationen lernen.
     1. Lernen     der Lernstoff (stufen/<nr>/lernstoff*.js, ueben*.js) in aufklappbaren Abschnitten
     2. Verstehen  zuerst kleine Erklärschritte mit Bild, Beispiel und Frage, dann Aufgaben mit Tipps;
                   beide Teile zählen für den Rang je wie ein Quiz
     3. Zeigen     das Quiz (app.js); bei Fehlern gibt es die passende Erklärung aus Station 2
   Inhalte zu 2: stufen/<nr>/lernweg.js → window.LERN_WEG["<fach>.<thema>"] (Aufbau siehe dort).
   Themen ohne Lernweg bleiben wie bisher (Lernstoff und Quiz).
   Fortschritt, immer done["c.<fach>.<thema>.<x>"] = 1 mit x =
     l<nr>  Abschnitt gelesen   l  alle Abschnitte gelesen (die einzelnen l<nr> werden dann gelöscht)
     <nr>   Erklärschritt gemacht
     u<nr>  Aufgabe gemacht     u  alle Aufgaben gemacht (die einzelnen u<nr> werden dann gelöscht)
   Für den Rang: done["v.<fach>.<thema>.<s|u>"] = { g, gd, r } (s = Erklärung, u = Aufgaben)
     g = wie oft geschafft (höchstens 1 pro Tag), gd = zuletzt gezählter Tag, r = in dieser Runde selbst gelöste Fragen ("0 2 3")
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

  /* ---------- Lernstoff in Abschnitte teilen (jede Überschrift <h4> beginnt einen neuen) ---------- */
  var ABS = {};
  function abschnitte(r, b) {
    var k = r.id + '.' + b.id;
    if (ABS[k]) return ABS[k];
    var roh = LERN[k] || '', ueb = LERN_UEB[k], m = roh.match(/^\s*<div class="lat">([\s\S]*)<\/div>\s*$/);
    var T = (m ? m[1] : roh).split(/<h4>([\s\S]*?)<\/h4>/), L = [];
    for (var i = 1; i < T.length; i += 2) L.push({ t: T[i], html: m ? '<div class="lat">' + T[i + 1] + '</div>' : T[i + 1] });
    if (ueb) L.push({ t: 'Übungen mit Lösungen', html: '<div class="ueb">' + ueb + '</div>' });
    var woerter = roh.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    return (ABS[k] = { vor: T[0].trim(), L: L, min: Math.max(1, Math.round(woerter / 150)) });
  }

  /* ---------- Stand ---------- */
  function stand(r, b) {
    var w = weg(r, b), n = w.schritte.length, m = w.ueben.length, g = 0, erst = -1, i;
    for (i = 0; i < n; i++) { if (done[key(r, b, i)]) g++; else if (erst < 0) erst = i; }
    var u = !!done[key(r, b, 'u')], a = 0, aErst = -1;
    for (i = 0; i < m; i++) { if (u || done[key(r, b, 'u' + i)]) a++; else if (aErst < 0) aErst = i; }
    var ln = abschnitte(r, b).L.length, l = !!done[key(r, b, 'l')], lg = 0;
    for (i = 0; i < ln; i++) if (l || done[key(r, b, 'l' + i)]) lg++;
    return { n: n, g: g, erst: erst < 0 ? 0 : erst, v: g === n, m: m, a: a, aErst: aErst < 0 ? 0 : aErst, u: u, ln: ln, lg: lg, l: l, q: !!(done[qkey(r, b)] || {}).passed };
  }
  function merke(k) { if (!done[k]) { done[k] = 1; save(); } }
  /* Teil x<nr> merken; sind alle n da, bleibt nur noch der gemeinsame Eintrag x */
  function merkeTeil(r, b, x, i, n) {
    if (done[key(r, b, x)]) return;
    done[key(r, b, x + i)] = 1;
    for (var k = 0; k < n; k++) if (!done[key(r, b, x + k)]) { save(); return; }
    for (k = 0; k < n; k++) delete done[key(r, b, x + k)];
    done[key(r, b, x)] = 1; save();
  }

  /* ---------- Rang: ab 80 % selbst gelösten Fragen zählt ein Teil wie ein Quiz, jeder Teil einmal am Tag.
     Mehrere Versuche und Tipps sind erlaubt, Überspringen und „Lösung zeigen“ zählen nicht. ---------- */
  function rangTeil(W, w) {   // in welchem Teil sind wir, und welche Frage ist offen?
    var n = w.schritte.length, u = W.i > n;
    return { x: u ? 'u' : 's', nr: u ? W.i - n - 1 : W.i, n: u ? w.ueben.length : n };
  }
  function geloest(v) { return v && v.r ? v.r.split(' ') : []; }
  function zaehle(W, r, b) {
    if (STUFE.kurs) return;
    var t = rangTeil(W, weg(r, b)), k = 'v.' + r.id + '.' + b.id + '.' + t.x, v = Object.assign({ g: 0, gd: '', r: '' }, done[k]), heute = heuteTag();
    if (v.gd === heute) return;
    var L = geloest(v), vorher = rang().i;
    if (L.indexOf(String(t.nr)) < 0) L.push(String(t.nr));
    v.r = L.join(' ');
    if (L.length >= passFor(t.n)) { v.g++; v.gd = heute; v.r = ''; W.f.plus = true; }
    done[k] = v; save();
    if (!W.f.plus) return;
    updateTop();
    if (rang().i > vorher) W.f.neuerRang = rang().r;
  }
  function rangZeile(W, r, b) {
    if (STUFE.kurs) return '';
    var t = rangTeil(W, weg(r, b)), v = done['v.' + r.id + '.' + b.id + '.' + t.x], fehlt = Math.max(1, passFor(t.n) - geloest(v).length);
    return '<p class="wrang' + (v && v.gd === heuteTag() ? ' ok' : '') + '">' + ic('trophy') + '<span>' + (v && v.gd === heuteTag() ? 'Heute für deinen Rang gezählt. Morgen zählt es wieder.' :
      'Noch <b>' + fehlt + ' ' + (t.x === 'u' ? 'Aufgabe' : 'Frage') + (fehlt === 1 ? '' : 'n') + '</b> selbst lösen, dann zählt es für deinen Rang.') + '</span></p>';
  }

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

  /* ---------- Fragen in Station 2 (beliebig viele Versuche) ---------- */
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
    if (fertig) h += '<div class="fb ' + (f.ok ? 'ok' : 'whin') + '"><b' + (f.ok ? ' class="ok"' : '') + '>' + (f.ok ? ic('check-circle') + 'Genau!' : ic('bulb') + 'So geht es:') + '</b><p>' + nb(esc(it.e || '')) + '</p>' +
      (f.plus ? '<p><b>+1 Quiz für deinen Rang.</b></p>' : '') + (f.neuerRang ? '<p><b>Neuer Rang: ' + esc(f.neuerRang.n) + '!</b></p>' : '') + '</div>';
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
    var s = stand(r, b), lok = s.l || (s.v && s.u), vok = s.v && s.u, T = [
      ['Lernen', 'book', lok, lok ? 'gelesen' : s.lg ? s.lg + ' von ' + s.ln : s.ln + (s.ln === 1 ? ' Abschnitt' : ' Abschnitte')],
      ['Verstehen', 'bulb', vok, vok ? 'gemacht' : s.g + s.a ? (s.g + s.a) + ' von ' + (s.n + s.m) : 'mit Aufgaben'],
      ['Zeigen', 'star', s.q, s.q ? 'geschafft' : 'das Quiz']];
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
    // Wer mit dem Verstehen schon begonnen hat, macht dort weiter und muss nicht zurück zum Lernen
    var s = stand(r, b), n = s.v && s.u ? 2 : s.l || s.g || s.a ? 1 : 0;
    var txt = n === 0 ? (s.lg ? 'Weiterlesen' : 'Los geht’s') : n === 2 ? (done[qkey(r, b)] ? 'Quiz wiederholen' : 'Zeig, was du kannst') :
      !s.v ? (s.g ? 'Weiter bei Schritt ' + (s.erst + 1) : 'Jetzt verstehen') : s.a ? 'Weiter bei Aufgabe ' + (s.aErst + 1) : 'Weiter mit den Aufgaben';
    return stationen(r, b, -1) + '<div class="btnrow"><button class="go" type="button" data-w="teil" data-tb="' + b.id + '" data-v="' + n + '">' + ic(n === 2 ? 'star' : 'play') + txt + '</button>' +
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
    if (W.teil === 0) return h + lernenHtml(W, r, b);
    return h + teile(W, r, b) + rangZeile(W, r, b) + fest(W.i < n ? schrittHtml(W, w) : W.i === n ? merkHtml(w, stand(r, b)) : W.i <= n + w.ueben.length ? uebHtml(W, w) : uebFertig());
  }

  /* Station 1: Lernstoff, ein Abschnitt nach dem anderen */
  function lernenHtml(W, r, b) {
    var A = abschnitte(r, b), s = stand(r, b);
    return '<p class="lmeta"><span>' + ic('clock') + 'ca. ' + A.min + ' Min. Lesezeit</span></p>' +
      (A.vor ? '<div class="lern">' + lernPrep(A.vor).html + '</div>' : '') +
      '<div class="wsek">' + A.L.map(function (x, i) {
        var ok = s.l || done[key(r, b, 'l' + i)], letzt = i === A.L.length - 1;
        return '<details data-sek="' + i + '" class="' + (ok ? 'ok' : '') + '"' + (i === W.auf ? ' open' : '') + '><summary><span class="wnr">' + (ok ? ic('check') : i + 1) + '</span><b>' + bruchAuto(x.t) + '</b>' + ic('chevron-down') + '</summary>' +
          '<div class="wsin"><div class="lern">' + lernPrep(x.html).html + '</div><button type="button" class="go ghost" data-w="sek" data-v="' + i + '">' + (letzt ? ic('check') + 'Fertig gelesen' : 'Nächster Abschnitt' + ic('chevron-down')) + '</button></div></details>';
      }).join('') + '</div>' +
      '<div class="lernnav"><button type="button" class="go' + (s.l ? '' : ' ghost') + '" data-w="teil" data-v="1">' + ic('bulb') + 'Weiter zum Verstehen</button></div>';
  }
  /* Gelesen ist ein Abschnitt, sobald man ihn zuklappt oder weitergeht. Nur die Anzeige anpassen, damit nichts springt. */
  function gelesen(i) {
    var x = akt(), n = abschnitte(x.r, x.b).L.length;
    merkeTeil(x.r, x.b, 'l', i, n);
    var d = $('#panel [data-sek="' + i + '"]'), st = $('#panel .wstat');
    if (d && !d.classList.contains('ok')) { d.classList.add('ok'); d.querySelector('.wnr').innerHTML = ic('check'); }
    if (st) st.outerHTML = stationen(x.r, x.b, 0);
    if (stand(x.r, x.b).l) { var k = $('#panel .lernnav [data-w="teil"]'); if (k) k.classList.remove('ghost'); }
  }
  $('#panel').addEventListener('toggle', function (e) {
    var d = e.target;
    if (d.dataset && d.dataset.sek !== undefined && !d.open && d.isConnected && !d.classList.contains('ok') && state.view === 'weg') gelesen(Number(d.dataset.sek));
  }, true);

  /* Station 2: oben immer beide Teile mit dem Stand (antippen = hinspringen) */
  function teile(W, r, b) {
    var s = stand(r, b), T = [['Erklärung', 'Schritt', s.n, s.g, W.i, s.v ? s.n : s.erst, function (k) { return done[key(r, b, k)]; }],
      ['Aufgaben', 'Aufgabe', s.m, s.a, W.i - s.n - 1, s.n + 1 + s.aErst, function (k) { return s.u || done[key(r, b, 'u' + k)]; }]];
    return '<div class="wteile" role="group" aria-label="Teile von Verstehen">' + T.map(function (t) {
      var hier = t[4] >= 0 && t[4] < t[2], p = '';
      for (var k = 0; k < t[2]; k++) p += '<span class="dot' + (hier && k === t[4] ? ' cur' : t[6](k) ? ' ok' : '') + '"></span>';
      return '<button type="button" data-w="geh" data-v="' + t[5] + '" class="' + (hier ? 'cur' : '') + '"' + (hier ? ' aria-current="step"' : '') + '><b>' + t[0] + '</b><small>' + (hier ? t[1] + ' ' + (t[4] + 1) + ' von ' + t[2] : t[3] + ' von ' + t[2] + ' gemacht') + '</small><span class="dots" aria-hidden="true">' + p + '</span></button>';
    }).join('') + '</div>';
  }
  function schrittHtml(W, w) {
    var s = w.schritte[W.i], h = '<h3 class="wh">' + esc(s.t) + '</h3><div class="lern wlern">' + lernPrep(s.html).html + '</div>';
    if (s.wid) h += '<section class="wwerk"><p class="wlab">' + ic('hand') + 'Probier es aus</p><div id="wid">' + widHtml(s, W) + '</div></section>';
    if (s.vor) h += '<section class="wvor"><p class="wlab">' + ic('pencil') + (/^(mathe|physik|chemie)/.test(state.region) ? 'Gemeinsam rechnen' : 'Schritt für Schritt') + '</p><p><b>' + nb(esc(s.vor.q)) + '</b></p><ol>' + s.vor.z.slice(0, W.vor).map(function (z) { return '<li>' + lernPrep(z).html + '</li>'; }).join('') + '</ol>' +
      (W.vor < s.vor.z.length ? '<button type="button" class="go ghost" data-w="vor">' + (W.vor ? 'Nächster Schritt' : 'Ersten Schritt zeigen') + ic('chevron-down') + '</button>' : '') + '</section>';
    if (s.merk) h += '<div class="lern wlern">' + lernPrep('<div class="merk">' + s.merk + '</div>').html + '</div>';
    h += '<section class="wfrage"><p class="wlab">' + ic('target') + 'Kurz nachgedacht</p>' + frageHtml(W.f) + '</section>';
    var fertig = W.f.ok || W.f.loes;
    h += '<div class="lernnav">' + (W.i ? '<button type="button" class="go ghost" data-w="zur">' + ic('arrow-left') + 'Zurück</button>' : '') + '<span class="sp"></span><button type="button" class="go' + (fertig ? '' : ' ghost') + '" data-w="weiter">' + (fertig ? 'Weiter' : 'Frage überspringen') + ic('arrow-right') + '</button></div>';
    return h;
  }
  function merkHtml(w, s) {
    return '<h3 class="wh">Das Wichtigste auf einen Blick</h3><ol class="wmerk">' + w.schritte.map(function (s, i) { return '<li><button type="button" data-w="schritt" data-v="' + i + '"><b>' + esc(s.t) + '</b><span>' + lernPrep(s.merk).html + '</span></button></li>'; }).join('') + '</ol>' +
      '<p class="muted small">Tippe auf einen Punkt, wenn du ihn noch einmal ansehen willst.</p><div class="lernnav"><button type="button" class="go" data-w="geh" data-v="' + (s.n + 1 + s.aErst) + '">' + ic('pencil') + (s.u ? 'Aufgaben noch einmal üben' : s.a ? 'Weiter bei Aufgabe ' + (s.aErst + 1) : 'Weiter zu den Aufgaben') + '</button>' + (s.u ? '<button type="button" class="go ghost" data-w="teil" data-v="2">' + ic('star') + 'Zum Quiz</button>' : '') + '</div>';
  }
  function uebHtml(W, w) {
    var fertig = W.f.ok || W.f.loes, s = w.schritte[W.f.it.s];
    return '<p class="muted small whinw">Probier so oft du willst und hol dir Tipps. Du kannst jederzeit aufhören und später hier weitermachen.</p>' + frageHtml(W.f) +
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
    zeig(i !== undefined ? i : teil === 1 ? (!s.v ? s.erst : s.u || !s.a ? s.n : s.n + 1 + s.aErst) : 0);
  }
  /* Aus der Suche: gleich den Abschnitt öffnen, in dem das Wort steht */
  function lies(tb, wort) {
    oeffne(tb, 0);
    var x = akt(), q = String(wort || '').toLowerCase(), i = -1;
    if (q) abschnitte(x.r, x.b).L.some(function (a, k) { if ((a.t + ' ' + a.html).replace(/<[^>]+>/g, ' ').toLowerCase().indexOf(q) < 0) return false; i = k; return true; });
    if (i < 0) return;
    state.weg.auf = i; neu(); $('#panel [data-sek="' + i + '"]').scrollIntoView({ block: 'start' });
  }
  function ersterOffen(r, b) {
    var s = stand(r, b); if (s.l) return -1;
    for (var i = 0; i < s.ln; i++) if (!done[key(r, b, 'l' + i)]) return i;
    return -1;
  }
  function zeig(i) {
    var W = state.weg, x = akt(), w = weg(x.r, x.b), s;
    W.i = i; W.vor = 0; W.f = null; W.wid = null;
    if (W.teil === 0) W.auf = ersterOffen(x.r, x.b);
    else if ((s = w.schritte[i])) { W.f = frisch(s.frage); if (s.wid) W.wid = Object.assign({}, teil(s).start); }
    else if (w.ueben[i - w.schritte.length - 1]) W.f = frisch(w.ueben[i - w.schritte.length - 1]);
    render(); $('#panel').scrollIntoView({ block: 'start' });
  }
  function neu() { drawPanel(false); }
  $('#panel').addEventListener('click', function (e) {
    var t = e.target.closest('[data-w]'); if (!t) return;
    var a = t.dataset.w, v = Number(t.dataset.v), W = state.weg;
    if (a === 'teil') { oeffne(t.dataset.tb || W.tb, v); return; }
    if (a === 'schritt') { oeffne(t.dataset.tb || W.tb, 1, v); return; }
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
    else if (a === 'geh') zeig(v);
    else if (a === 'nochmal') zeig(weg(x.r, x.b).schritte.length + 1);
    else if (a === 'sek') {
      var d = t.closest('details'), n = d.nextElementSibling;
      gelesen(v); d.open = false;
      if (n) { n.open = true; n.querySelector('summary').focus({ preventScroll: true }); n.scrollIntoView({ block: 'start' }); }
      else { var zv = $('#panel .lernnav [data-w="teil"]'); zv.focus({ preventScroll: true }); zv.scrollIntoView({ block: 'center' }); }
    }
    else if (a === 'weiter') {
      var w = weg(x.r, x.b), ns = w.schritte.length, nr = W.i - ns - 1;
      if (W.i < ns) merke(key(x.r, x.b, W.i));
      else { merkeTeil(x.r, x.b, 'u', nr, w.ueben.length); if (nr === w.ueben.length - 1 && window.LK_TON) LK_TON.signal('fertig'); }
      zeig(W.i + 1);
    }
  });
  function behalte() { var el = $('#wans'); if (el && state.weg.f) state.weg.f.wert = el.value; }
  function machPruef() {
    var ok = pruefe(state.weg.f); if (ok === undefined) return;
    if (ok) { var x = akt(); zaehle(state.weg, x.r, x.b); }
    neu();
    if (ok) { if (state.weg.f.plus) sparkle(null, state.weg.f.neuerRang ? 90 : 46, true); else sparkle($('#panel .opt.right') || $('#wans'), 14, false); var w = $('#panel [data-w="weiter"]'); if (w) w.focus({ preventScroll: true }); }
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
      '.wsek{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;margin-top:14px}.wsek details{border:1.5px solid var(--line);border-radius:14px;background:var(--surface);scroll-margin-top:12px}.wsek details[open]{border-color:color-mix(in oklab,var(--c) 55%,var(--line))}',
      '.wsek summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;min-height:52px;padding:8px 14px;border-radius:14px}.wsek summary::-webkit-details-marker{display:none}.wsek summary:hover b{color:var(--c)}.wsek summary:focus-visible{outline:3px solid var(--c);outline-offset:2px}',
      '.wsek summary b{flex:1;min-width:0;font:700 1.08rem/1.3 var(--display)}.wsek summary>.ic{color:var(--c);transition:transform .15s}.wsek details[open]>summary>.ic{transform:rotate(180deg)}',
      '.wnr{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;font:700 .9rem var(--body);color:var(--c);background:color-mix(in oklab,var(--c) 14%,var(--surface))}.wsek .ok .wnr{background:var(--c);color:var(--on-c)}.wnr .ic{stroke-width:2.6}',
      '.wsin{padding:0 14px 14px}.wsin .lern{margin-top:0}.wsin>.go{margin-top:12px}',
      '.wteile{display:grid;grid-template-columns:1fr 1fr;gap:8px 18px;margin-top:14px}.wteile button{all:unset;box-sizing:border-box;cursor:pointer;min-width:0;padding:6px 0 8px;opacity:.8}.wteile .cur{opacity:1}.wteile b,.wteile small{display:block}.wteile b{font-size:.95rem}.wteile .cur b{color:var(--c)}.wteile small{font-size:.82rem;color:var(--muted)}',
      '.wteile .dots{gap:4px;margin-top:6px}.wteile .dot{flex:1 1 0;min-width:5px;width:auto}.wteile .dot.ok{background:var(--c);box-shadow:none}.wteile .dot.cur{background:var(--ink);box-shadow:none}.wteile button:focus-visible{outline:3px solid var(--c);outline-offset:4px;border-radius:6px}',
      '.wrang{display:flex;align-items:center;gap:8px;margin:10px 0 0;font-size:.9rem;color:var(--muted)}.wrang .ic{flex:none;width:18px;height:18px}.wrang b{color:var(--ink)}.wrang.ok .ic{color:var(--ok)}',
      '.panel .whinw{margin-top:14px}',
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
      ':root[data-look="orbit"] :is(.wstat button,.wwerk,.wvor,.wfrage,.wreg button,.wchips button,.wtipp,.wmerk button,.wsek details,.wsek summary){border-radius:2px}'
    ].join('\n');
    document.head.appendChild(css);
  })();

  if (state.view === 'region') setTimeout(function () { if (state.view === 'region') drawPanel(false); }, 0);   // direkt im Fach geöffnet
  return { teile: BAUSTEIN, h: { bruch: bruch, svg: svg, regler: regler, chips: chips, saetze: saetze }, hat: hat, karte: karte, lies: lies, html: html, hilfe: hilfe, nachQuiz: nachQuiz, key: function () { var W = state.weg; return state.view === 'weg' && W ? W.tb + W.teil + '.' + W.i : ''; } };
})();
