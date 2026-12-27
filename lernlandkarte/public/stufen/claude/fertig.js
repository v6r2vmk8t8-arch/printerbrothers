/* Alle fünf Bereiche sind Pflicht, nicht zum Dazuschalten wie die Wahlfächer */
DATA.forEach(r => { delete r.wahl; });
