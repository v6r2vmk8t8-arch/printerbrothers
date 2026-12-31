/* Lernlandkarte – Aufgabe des Tages mit Serie
   Jeden Tag eine Frage aus den Quizzen der eigenen Schulstufe. Wer sie macht (richtig oder falsch), verlängert
   seine Serie („5 Tage am Stück“). Wird ein Tag ausgelassen, beginnt die Serie von vorne.
   Die Frage hängt vom Datum und vom Kind ab: am selben Tag ist es auf jedem Gerät dieselbe Frage.
   Gespeichert wird nur in done["t.tag"] (wird wie der übrige Fortschritt synchronisiert):
     { d: letzter Tag "JJJJ-MM-TT", ok: an diesem Tag richtig?, s: Serie, b: längste Serie, n: Tage gesamt, r: davon richtig (zählt für den Rang),
       l: erledigte Tage der letzten Woche "JJJJ-MM-TT JJJJ-MM-TT …" (nur für die Wochenanzeige, damit sie nach einem ausgelassenen Tag sichtbar bleiben) }
   Der Fortschritt gehört zur Schulstufe, die Serie aber dem Kind: rangStand.tage (vom Server) enthält dieselben Einträge
   der anderen Schulstufen, rec() rechnet alle zusammen. So läuft die Serie beim Wechsel der Schulstufe weiter.
   Wird VOR app.js geladen; nutzt dessen done, state, render usw. erst beim Aufruf. */
(function () {
  'use strict';
  var K = 't.tag';
  var MEILEN = [3, 5, 7, 10, 14, 21, 30, 50, 75, 100, 150, 200, 365];

  function tagStr(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function heute() { return tagStr(new Date()); }
  function vor(n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return tagStr(d); }
  function tagNr(s) { return Math.round(Date.parse(s + 'T00:00:00Z') / 864e5); }
  function gut(r) { return !!(r && typeof r === 'object' && r.d); }
  /* Erledigte Tage der letzten 7 Tage aus allen Schulstufen: die gemerkten Tage (l) und die Tage der jeweils letzten Serie (d, s) */
  function erledigteTage() {
    var l = [done[K]].concat(rangStand.tage || []).filter(gut), out = [];
    for (var k = 6; k >= 0; k--) {
      var t = vor(k), nr = tagNr(t);
      if (l.some(function (r) { var e = tagNr(r.d); return (nr <= e && nr > e - (r.s || 0)) || String(r.l || '').split(' ').indexOf(t) >= 0; })) out.push(t);
    }
    return out;
  }
  /* Alle Schulstufen zusammen: Serien, die aneinander anschließen oder sich überschneiden, zählen als eine */
  function rec() {
    var l = [done[K]].concat(rangStand.tage || []).filter(gut).sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : 0; });
    if (!l.length) return null;
    var o = { d: l[0].d, ok: false, b: 0, n: 0 }, ende = tagNr(o.d), anf = ende - (l[0].s || 0) + 1;
    l.forEach(function (r) {
      var e = tagNr(r.d);
      if (e >= anf - 1) anf = Math.min(anf, e - (r.s || 0) + 1);
      if (r.d === o.d && r.ok) o.ok = true;
      o.b = Math.max(o.b, r.b || 0); o.n += r.n || 0;
    });
    o.s = ende - anf + 1; o.b = Math.max(o.b, o.s);
    return o;
  }
  function erledigt() { var r = rec(); return !!(r && r.d === heute()); }
  /* Serie, die gerade noch gilt: heute gemacht oder gestern gemacht (heute geht noch) */
  function serie() { var r = rec(); if (!r) return 0; return (r.d === heute() || r.d === vor(1)) ? (r.s || 0) : 0; }

  /* ---------- Frage des Tages (fester Zufall aus Datum + Kind) ---------- */
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function zufall(seed) { var a = seed || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function themen() {
    var out = [];
    DATA.forEach(function (r) {
      if (r.orga || r.id === 'lerntricks') return;
      r.tb.forEach(function (b) { if ((b.pool && b.pool.length) || (b.sets && b.sets.length)) out.push({ r: r, b: b }); });
    });
    return out;
  }
  function frage() {
    var alle = themen(); if (!alle.length) return null;
    var tag = heute(), seed = hash(PROFIL.id + '|' + STUFE.nr + '|' + tag), echt = Math.random;
    Math.random = zufall(seed);   // Generatoren und Mischen nutzen Math.random: so kommt den ganzen Tag dieselbe Frage
    try {
      // Jeden zweiten Tag eine Wiederholung aus einem schon geschafften Thema (falls es welche gibt)
      var geschafft = alle.filter(function (x) { return (done[qkey(x.r, x.b)] || {}).passed; });
      var liste = (geschafft.length && seed % 2) ? geschafft : alle;
      var x = liste[Math.floor(Math.random() * liste.length)], txt = '', q;
      if (x.b.sets) { var s = x.b.sets[Math.floor(Math.random() * x.b.sets.length)]; txt = s.txt; q = mat(s.qs[Math.floor(Math.random() * s.qs.length)]); }
      else q = mat(x.b.pool[Math.floor(Math.random() * x.b.pool.length)]);
      return { r: x.r, b: x.b, txt: txt, q: q, wdh: liste === geschafft };
    } finally { Math.random = echt; }
  }

  function start() {
    if (erledigt()) return;
    var f = frage(); if (!f) return;
    state.quiz = { tag: true, wdh: f.wdh, rid: f.r.id, tid: f.b.id, txt: f.txt, qs: [f.q], i: 0, score: 0, res: [], phase: 'ask', given: null, ok: null, sel: null };
    state.view = 'quiz'; state.region = f.r.id;
    render(); document.getElementById('panel').scrollIntoView({ block: 'start' });
  }

  /* Gleich beim Beantworten speichern (nicht erst beim Ergebnis), damit nichts verloren geht */
  function beantwortet(qz, ok) {
    if (erledigt()) return;
    // Gespeichert wird bei der aktuellen Schulstufe: Serie und Rekord über alle Stufen, n und r nur von dieser Stufe
    var r = Object.assign({ n: 0, r: 0 }, done[K]), vorher = serie(), rekord = (rec() || {}).b || 0, rangVorher = rang().i, woche = erledigteTage();
    r.s = vorher + 1; r.b = Math.max(rekord, r.s); r.n = (r.n || 0) + 1; if (ok) r.r = (r.r || 0) + 1;
    r.d = heute(); r.ok = !!ok; r.l = woche.concat(r.d).join(' ');
    done[K] = r; save(); updateTop();
    if (rang().i > rangVorher) qz.newRank = rang().r;
    qz.serie = r.s; qz.meilen = MEILEN.indexOf(r.s) >= 0;
  }

  /* ---------- Anzeige ---------- */
  var FLAMME = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2.2 1-3.6 2.2-4.8.2 1.6 1 2.6 2 3C10.6 8.6 11 5 12 2z"/></svg>';
  var WT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  /* Die letzten 7 Tage: Flamme an jedem erledigten Tag, auch wenn die Serie dazwischen gerissen ist */
  function woche() {
    var da = erledigteTage(), h = '<ol class="tagwoche" aria-label="Die letzten 7 Tage">';
    for (var k = 6; k >= 0; k--) {
      var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - k);
      var an = da.indexOf(tagStr(d)) >= 0;
      h += '<li class="' + (an ? 'an' : '') + (k === 0 ? ' heute' : '') + '"><span>' + FLAMME + '</span><small>' + (k === 0 ? 'Heute' : WT[d.getDay()]) + '</small></li>';
    }
    return h + '</ol>';
  }
  function tage(n) { return n === 1 ? '1 Tag' : n + ' Tage'; }
  function box() {
    var s = serie(), r = rec(), fertig = erledigt();
    var sub = fertig
      ? (r.ok ? 'Richtig beantwortet! Morgen wartet eine neue Frage.' : 'Erledigt. Morgen wartet eine neue Frage.')
      : (s ? 'Mach sie heute, dann wächst deine Serie auf ' + tage(s + 1) + '.' : (r && r.s ? 'Starte heute eine neue Serie.' : 'Wie viele Tage schaffst du am Stück?'));
    var kopf = '<span class="tile tagflamme' + (s ? ' an' : '') + '">' + FLAMME + '</span>' +
      '<span class="wtxt"><small>Aufgabe des Tages</small><b>' + (s ? 'Serie: ' + tage(s) + ' am Stück' : (fertig ? 'Geschafft für heute' : 'Deine Frage für heute')) + '</b><span>' + sub + '</span></span>';
    var h = '<div class="tagbox' + (fertig ? ' fertig' : '') + '">';
    h += fertig ? '<div class="tagkopf">' + kopf + ic('check-circle') + '</div>'
                : '<button class="tagkopf" type="button" data-tag>' + kopf + ic('arrow-right') + '</button>';
    h += woche();
    if (r && r.b > 1) h += '<p class="tagrekord">' + ic('star') + 'Längste Serie: ' + tage(r.b) + ' · ' + r.n + ' Aufgaben gemacht</p>';
    return h + '</div>';
  }
  function ergebnis(qz) {
    var q = qz.res[0] || {}, s = qz.serie || serie(), r = rec() || {};
    var h = '<span class="tagband">' + FLAMME + 'Aufgabe des Tages</span>';
    h += '<h2>' + (q.ok ? 'Richtig!' : 'Gut, dass du es probiert hast!') + '</h2>';
    h += '<p class="score tagzahl">' + FLAMME + s + '</p>';
    h += '<p class="tagserie"><b>' + tage(s) + ' am Stück</b>' + (s === 1 ? ' – der Anfang ist gemacht!' : '') + '</p>';
    h += woche();
    var lob = qz.meilen ? 'Wow, ' + tage(s) + ' am Stück! Das ist eine echte Serie.' : '';
    h += '<div class="fb ' + (q.ok ? 'ok' : 'bad') + '" role="status"><b class="' + (q.ok ? 'ok' : 'bad') + '">' + (q.ok ? ic('check-circle') + 'Richtig beantwortet' : ic('retry') + 'Diesmal nicht ganz') + '</b>' +
      (q.ok ? '' : '<p>Richtig ist: <b>' + nb(esc(q.right)) + '</b></p>') + (q.e && gleich(q.e) !== gleich(q.right) ? '<p>' + nb(esc(q.e)) + '</p>' : '') +
      (q.ok ? '<p>+1 Quiz für deinen Rang.</p>' : '') + (qz.newRank ? '<p><b>Neuer Rang: ' + esc(qz.newRank.n) + '!</b></p>' : '') + '</div>';
    if (lob) h += '<p class="tagmeilen">' + ic('star') + esc(lob) + '</p>';
    h += '<p class="small muted">Deine Serie zählt jeden Tag, an dem du die Aufgabe machst, auch wenn die Antwort einmal falsch ist. Morgen gibt es eine neue Frage.</p>';
    var reg = byId(qz.rid);
    h += '<div class="nextrow"><button type="button" class="go" data-back data-focus>' + ic('arrow-left') + 'Zur Karte</button>' +
      (reg ? '<button type="button" class="go ghost" data-go="' + reg.id + '" data-tb="' + qz.tid + '">Mehr zu diesem Thema</button>' : '') + '</div>';
    if (r.b > 1) h += '<p class="small muted">Deine längste Serie: ' + tage(r.b) + '.</p>';
    return h;
  }
  function gleich(t) { return String(t).toLowerCase().replace(/[\s.!]+/g, ''); }
  function fertig(qz) {
    var gross = qz.meilen || qz.newRank;
    setTimeout(function () { sparkle(null, gross ? 90 : 40, true); }, 120);
    if (window.LK_TON) LK_TON.signal(gross || (qz.res[0] && qz.res[0].ok) ? 'geschafft' : 'fertig');
  }

  var css = document.createElement('style');
  css.textContent = [
    '.tagbox{margin:14px 0 6px;padding:4px 16px 14px;border-radius:18px;border:1.5px solid color-mix(in oklab,var(--tg) 60%,transparent);background:linear-gradient(135deg,color-mix(in oklab,var(--tg) 18%,transparent),transparent 70%)}',
    '.tagbox,.panel.tagmode{--tg:#FF8A3D;--tg-2:#FFC94A}',
    ':root[data-theme="light"] .tagbox,:root[data-theme="light"] .panel.tagmode{--tg:#D9480F;--tg-2:#E8890C}',
    '.tagkopf{display:flex;align-items:center;gap:14px;width:100%;padding:12px 0 8px;text-align:left;font:inherit;color:var(--ink);background:none;border:0}',
    'button.tagkopf{cursor:pointer}',
    'button.tagkopf:hover b{text-decoration:underline;text-decoration-color:var(--tg)}',
    '.tagkopf .wtxt{display:grid;gap:2px;min-width:0;flex:1}',
    '.tagkopf small{font-size:.75rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--tg)}',
    '.tagkopf b{font-size:1.05rem;line-height:1.25}',
    '.tagkopf .wtxt>span{font-size:.9rem;color:var(--muted)}',
    '.tagkopf>.ic{width:22px;height:22px;flex:none;color:var(--tg)}',
    '.tagbox.fertig .tagkopf>.ic{color:var(--ok)}',
    '.tagflamme{--c:var(--tg)}',
    '.tagflamme svg,.tagwoche svg,.tagband svg,.tagzahl svg{fill:currentColor}',
    '.tagflamme svg{width:24px;height:24px;opacity:.45}',
    '.tagflamme.an svg{opacity:1;filter:drop-shadow(0 0 6px var(--tg));animation:flackern 2.4s ease-in-out infinite;transform-origin:50% 90%}',
    '@keyframes flackern{0%,100%{transform:scale(1) rotate(0)}30%{transform:scale(1.06,1.1) rotate(-3deg)}60%{transform:scale(.97,1.04) rotate(2deg)}}',
    '.tagwoche{list-style:none;margin:6px 0 0;padding:0;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;text-align:center}',
    '.tagwoche li{display:grid;justify-items:center;gap:2px;min-width:0}',
    '.tagwoche span{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:rgb(var(--hi) / .06);color:rgb(var(--hi) / .22)}',
    '.tagwoche svg{width:18px;height:18px}',
    '.tagwoche li.an span{background:linear-gradient(160deg,var(--tg-2),var(--tg));color:#fff;box-shadow:0 0 12px color-mix(in oklab,var(--tg) 55%,transparent)}',
    '.tagwoche li.heute span{outline:2px dashed color-mix(in oklab,var(--tg) 70%,transparent);outline-offset:2px}',
    '.tagwoche li.heute.an span{outline-style:solid}',
    '.tagwoche small{font-size:.72rem;color:var(--muted);font-weight:600}',
    '.tagrekord{display:flex;align-items:center;gap:6px;margin:10px 0 0!important;font-size:.85rem;color:var(--muted)}',
    '.tagrekord .ic{color:var(--gold)}',
    '.tagband{display:inline-flex;align-items:center;gap:6px;font-size:.8rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#fff;background:linear-gradient(120deg,var(--tg),var(--tg-2));border-radius:99px;padding:4px 12px 4px 8px;margin-bottom:10px}',
    ':root[data-theme="light"] .tagband{color:#fff}',
    '.tagband svg{width:16px;height:16px}',
    '.panel.tagmode{border-color:color-mix(in oklab,var(--tg) 50%,transparent)}',
    '.panel.tagmode::before{opacity:1;background:linear-gradient(90deg,var(--tg),var(--tg-2),var(--tg)) top/100% 5px no-repeat}',
    '.panel.tagmode .back{color:var(--tg)}',
    '.tagzahl{display:flex;align-items:center;gap:8px;color:var(--tg)!important;text-shadow:none!important}',
    '.tagzahl svg{width:.9em;height:.9em;filter:drop-shadow(0 0 10px color-mix(in oklab,var(--tg) 70%,transparent))}',
    '.tagserie{font-size:1.05rem}',
    '.tagmeilen{display:flex;align-items:center;gap:8px;margin-top:14px!important;padding:12px 14px;border-radius:12px;font-weight:700;color:var(--ink);background:linear-gradient(120deg,color-mix(in oklab,var(--tg) 22%,transparent),color-mix(in oklab,var(--tg-2) 16%,transparent));border:1px solid color-mix(in oklab,var(--tg) 55%,transparent)}',
    '.tagmeilen .ic{color:var(--tg);width:22px;height:22px}',
    '.panel.tagmode .go:not(.ghost){color:#fff}',
    ':root[data-look="orbit"] .tagbox{border-radius:2px;background:transparent}',
    ':root[data-look="orbit"] .tagwoche span{border-radius:2px}',
    ':root[data-look] .tagkopf small{font:500 .7rem var(--mono);letter-spacing:.14em}',
    '@media (max-width:420px){.tagkopf>.ic{display:none}.tagkopf{gap:12px}}',
    '@media (max-width:380px){.tagwoche span{width:28px;height:28px}.tagwoche svg{width:15px;height:15px}.tagbox{padding-inline:12px}}'
  ].join('\n');
  document.head.appendChild(css);

  window.TAG = { flamme: FLAMME, box: box, start: start, beantwortet: beantwortet, ergebnis: ergebnis, fertig: fertig, serie: serie };
})();
