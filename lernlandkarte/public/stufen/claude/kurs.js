/* Kurs „Claude verstehen“ – über den Admin-Bereich: /admin/kurs/claude/ (netlify.toml zeigt dort die normale Karte,
   start.js prüft das Admin-Passwort und lädt diese Datei). Kinder sehen den Kurs nirgends, er steht nicht in stufen.js.
   Für Erwachsene mit Familien-Konto: /kurs/claude/, sobald er in ../kurse.js auf offen: true steht. LK_KURS kommt aus start.js.
   Inhalte: oberflaeche.js, logik.js, funktionen.js, prompten.js, praxis.js (Aufbau siehe ../wahl-basis.js), eigene Bausteine: bausteine.js.
   Im Admin-Bereich bleibt der Fortschritt nur in diesem Gerät. Claude ändert sich oft: Beim Überarbeiten STAND anpassen und die Quellen neu lesen. */
(function () {
  'use strict';
  var STAND = 'Dezember 2026';
  var QUELLEN = [
    ['Erste Schritte mit Claude', 'https://support.claude.com/en/articles/8114491-get-started-with-claude'],
    ['Das neue Design', 'https://support.claude.com/de/articles/18694317-get-started-with-the-new-look-in-claude'],
    ['Modell, Aufwand und Denken', 'https://support.claude.com/de/articles/8664678-change-the-model-effort-and-thinking-settings'],
    ['Modelle im Überblick', 'https://platform.claude.com/docs/en/about-claude/models/overview'],
    ['Wie Claude „denkt“ (Forschung)', 'https://www.anthropic.com/research/tracing-thoughts-language-model'],
    ['Kontextfenster', 'https://platform.claude.com/docs/en/build-with-claude/context-windows'],
    ['Falsche Antworten', 'https://support.claude.com/en/articles/8525154-claude-is-providing-incorrect-or-misleading-responses-what-s-going-on'],
    ['Dateien hochladen', 'https://support.claude.com/en/articles/8241126-upload-files-to-claude'],
    ['Artefakte', 'https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them'],
    ['Gedächtnis und Chat-Suche', 'https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context'],
    ['Inkognito-Chats', 'https://support.claude.com/de/articles/12260368-using-incognito-chats'],
    ['Connectors, Skills, Plugins', 'https://claude.com/docs/extend/overview'],
    ['Längere Aufgaben', 'https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude'],
    ['Projekte mit Koordinator', 'https://code.claude.com/docs/en/claude-projects'],
    ['Gut fragen', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Gut fragen (Kurzfassung)', 'https://claude.com/resources/articles/best-practices-for-prompt-engineering'],
    ['Erfundenes verringern', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations'],
    ['Sicher arbeiten', 'https://support.claude.com/en/articles/13364135-use-claude-cowork-safely'],
    ['Speicherdauer', 'https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data'],
    ['Daten und Training', 'https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training'],
    ['Nutzungsbedingungen', 'https://www.anthropic.com/legal/consumer-terms']
  ];
  window.LERN_STUFEN.claude = {
    nr: 'claude', titel: 'Claude verstehen', schule: 'Nur im Admin-Bereich', klasse: '', bereit: true, kurs: true,
    zeile: 'Wie die App aufgebaut ist, wie Claude arbeitet und was du damit machen kannst. Mit eigenem Bereich für gute Prompts.',
    suche: 'Thema suchen, z. B. Projekt',
    dateien: ['../ms-basis.js', 'daten.js', '../wahl-basis.js', 'oberflaeche.js', 'logik.js', 'funktionen.js', 'prompten.js', 'praxis.js', 'fertig.js'],
    bausteine: ['stufen/claude/bausteine.js'],
    /* Startseite des Kurses, w = nächstes offenes Thema (app.js) */
    home: function (w) {
      return '<h2>Claude verstehen</h2><p>Fünf Bereiche, 18 Themen. Jedes Thema dauert etwa 5 bis 10 Minuten: erst lernen, dann mit Aufgaben verstehen, dann das Quiz.</p>' +
        (w ? '<button class="weiter" type="button" data-weiter="' + w.r.id + '" data-tb="' + w.b.id + '" style="--c:var(--c-' + w.r.id + ')"><span class="tile">' + ic(w.r.id) + '</span><span class="wtxt"><small>Als Nächstes</small><b>' + esc(w.r.name) + ' · ' + esc(w.b.title) + '</b></span>' + ic('arrow-right') + '</button>'
          : '<div class="weiter fertig"><span class="tile">' + ic('star') + '</span><span class="wtxt"><b>Alle Themen geschafft!</b><span>Wiederholen hält das Wissen frisch.</span></span></div>') +
        '<h3>Gut zu wissen</h3><ul class="pts"><li>Stand: <b>' + STAND + '</b>. Claude ändert sich oft. Knöpfe können bei dir anders heißen oder woanders sitzen.</li>' +
        '<li>Claude ist laut Anbieter erst <b>ab 18 Jahren</b> erlaubt. Kinder sollen kein eigenes Konto benutzen.</li>' +
        '<li>' + LK_KURS.speicher + '</li></ul>' +
        '<details class="fold"><summary>Quellen</summary><ul class="links">' + QUELLEN.map(function (q) { return '<li><a href="' + q[1] + '" target="_blank" rel="noopener">' + q[0] + '</a></li>'; }).join('') + '</ul></details>' +
        '<p style="margin-top:18px"><a class="go ghost" href="' + LK_KURS.zurueck + '" style="text-decoration:none">' + ic('arrow-left') + LK_KURS.zurueckText + '</a></p>';
    }
  };
})();
