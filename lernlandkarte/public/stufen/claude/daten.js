/* Kurs „Claude verstehen“: Fächerliste (wird von WAHLFACH gefüllt), Farben und Symbole. Übersicht siehe kurs.js */
const DATA = [];
Object.assign(LK_ICONS, {
  "cober": '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M9 4.5v15M12.5 15.5h5M5.5 8.5h1M5.5 11.5h1"/>',
  "clogik": '<circle cx="6" cy="7" r="2"/><circle cx="6" cy="17" r="2"/><circle cx="18" cy="12" r="2.4"/><circle cx="12" cy="12" r="1.4"/><path d="M7.8 8l3 3.2M7.8 16l3-3.2M13.4 12h2.2"/>',
  "cfunk": '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM18.5 15.5v5M16 18h5M5.5 16v3M4 17.5h3"/>',
  "cprompt": '<path d="M4 5.5h16a1 1 0 0 1 1 1V16a1 1 0 0 1-1 1h-9l-4.500 3.500V17H4a1 1 0 0 1-1-1V6.500a1 1 0 0 1 1-1zM7 9.500l2.200 2L7 13.500M11.500 13.500h5"/>',
  "cprax": '<path d="M8 6.5V5a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 5v1.5M4.5 6.5h15A1.5 1.5 0 0 1 21 8v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V8a1.5 1.5 0 0 1 1.5-1.5zM3 12h18M12 11v2.5"/>'
});
document.body.insertAdjacentHTML("afterbegin", '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0" aria-hidden="true">'+["cober","clogik","cfunk","cprompt","cprax"].map(k => '<symbol id="i-'+k+'" viewBox="0 0 24 24">'+LK_ICONS[k]+"</symbol>").join("")+"</svg>");
document.head.insertAdjacentHTML("beforeend", "<style>:root:root{--c-cober:var(--c-englisch);--c-clogik:var(--c-physik);--c-cfunk:var(--c-digital);--c-cprompt:var(--c-deutsch);--c-cprax:var(--c-geografie)}</style>");
