/* Kurs „Englisch B2“: Fächerliste (wird von WAHLFACH gefüllt), Farben und Symbole. Übersicht siehe kurs.js */
const DATA = [];
const B2_FARBEN = {bpruef:"geografie", bgram:"mathe", bwort:"englisch", blesen:"digital", bschr:"deutsch", btest:"physik"};
Object.assign(LK_ICONS, {
  bpruef:'<path d="M7 3.500h10a1.500 1.500 0 0 1 1.500 1.500v14a1.500 1.500 0 0 1-1.500 1.500H7A1.500 1.500 0 0 1 5.500 19V5A1.500 1.500 0 0 1 7 3.500zM8.500 8.500l1.200 1.200 2-2.200M8.500 14.500l1.200 1.200 2-2.200M14 9h1.500M14 15h1.500"/>',
  bgram:'<path d="M4 7h6M4 12h4M4 17h6M14 17l3-10 3 10M15 14h4"/>',
  bwort:'<path d="M12 6.500C10 5 7 4.500 3.500 5v13c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500V19.500"/>',
  blesen:'<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5.500A1.500 1.500 0 0 1 4 18.500zM20 14h-3v6h1.500a1.500 1.500 0 0 0 1.500-1.500z"/>',
  bschr:'<path d="M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19zM13.500 7l3.500 3.500"/>',
  btest:'<circle cx="12" cy="13.500" r="7"/><path d="M12 9.500v4l2.500 1.500M9.500 3h5M12 3v3.500"/>'
});
document.body.insertAdjacentHTML("afterbegin", '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0" aria-hidden="true">'+Object.keys(B2_FARBEN).map(k => '<symbol id="i-'+k+'" viewBox="0 0 24 24">'+LK_ICONS[k]+"</symbol>").join("")+"</svg>");
document.head.insertAdjacentHTML("beforeend", "<style>:root:root{"+Object.keys(B2_FARBEN).map(k => "--c-"+k+":var(--c-"+B2_FARBEN[k]+")").join(";")+"}</style>");
