"""Wechsel-Weiche fuer GraviTrax-kompatible Bahnen: abwechselnd geradeaus und 60 Grad zur Seite.

Wippe mit Finne (Achse in Fahrtrichtung): Die Kugel faellt von oben auf die Wippe. Die Finne neigt sich zur
tiefen Seite und lenkt die Kugel auf die hohe Seite. Dort drueckt das Kugelgewicht die Wippe um, die Kugel rollt ab, und die Finne steht fuer die
naechste Kugel auf der anderen Seite. Keine Feder, kein Magnet. Fallrohr = Einsatz,
wird nach der Wippe von oben eingesteckt.
Einlauf 180 Grad (LEVEL mm hoeher), Ausgaenge 0 und 60 Grad (links); rechts = gespiegelt.
Schnittstelle/Hilfsfunktionen aus gravi_vielfrass.py.
"""
from gravi_vielfrass import *
OUT = str(ROOT / "3d-druck/gravi-weiche/gravi-weiche")
LEVEL = 30.0                      # Anhebung Einlauf
H = LEVEL + 18.0            # Turmhoehe
TILT = 14.0                       # Kippwinkel +-
GAM = 7.0                         # Gefaelle der Achse
AX, AZ = -6.0, 5.4                # Punkt auf der Achse (x, z)
LEN, HALF, DEPTH, THICK = 17.0, 13.0, 5.5, 1.8   # Wippe: Laenge, halbe Breite, Flaeche ueber Achse, Dicke
FIN_H, FIN_T = 10.0, 2.4
PIN_R, PIN_L, PIN_GAP = .875, 3.0, .3    # Achse = 22,5 mm langes Stueck 1,75er-Filament
BORE = 1.05
WALL_Y = 16.8                     # freie halbe Breite ueber der Wippe
Y_OUT, F_OUT = 9.8, 6.8           # Uebergabe an die Rinnen
CW = 7.7                          # weitere Rinne im Tunnel, damit nichts klemmt
ZL = 31.0                         # Unterkante Fallrohr-Einsatz
PX0, PX1, PY = -15.3, 6.3, 18.2   # Tasche fuer den Einsatz
TUBE_X, TUBE_R = -5.5, 7.0        # Fallrohr
FIN_CUT = 3.0                     # Finne vorne kuerzer, damit die Kugel sie beim Hinausrollen nicht zurueckdrueckt
WALL_X = 8.0                      # Dicke der Prallwand

def slab(h, r=1.8):
    def lay(o, z): return Manifold.extrude(hexagon(APO - o, r), .01).translate((0, 0, z))
    return Manifold.batch_hull([lay(0, 0), lay(0, h - TOP_CH), lay(TOP_CH, h - .01)])
def groove(): return Manifold.extrude(hexagon(GROOVE[0], .6) - hexagon(GROOVE[1], .6), GROOVE[2]).translate((0, 0, -.01))
def path(pts, up=40., r=CH):
    """Rinne durch beliebige Punkte (x, y, Bodenhoehe)"""
    s = [Manifold.sphere(r, 64).translate((x, y, z + r)) for x, y, z in pts]
    return Manifold.batch_boolean([Manifold.batch_hull([a, b, a.translate((0, 0, up)), b.translate((0, 0, up))]) for a, b in zip(s[:-1], s[1:])], OpType.Add)
def section():
    """Querschnitt (y, n), Achse = Ursprung"""
    plate = CrossSection.square((2 * HALF, THICK)).translate((-HALF, DEPTH - THICK))
    web = CrossSection.batch_hull([CrossSection.circle(2.2, 48), CrossSection.square((6, .1)).translate((-3, DEPTH - THICK))])
    t = DEPTH + FIN_H       # oben spitz, damit keine Kugel darauf liegen bleibt
    fin = CrossSection([[(-FIN_T / 2, DEPTH - .5), (FIN_T / 2, DEPTH - .5), (FIN_T / 2, t - 1), (.2, t), (-.2, t), (-FIN_T / 2, t - 1)]])
    return plate, web, fin
def along(cs, l, s0=0.): # Profil (y, n) entlang der Achse extrudieren, mittig um s0
    return cs.extrude(l).rotate((90, 0, 90)).translate((s0 - l / 2, 0, 0))
def rocker(axle=True):
    plate, web, fin = section()
    m = along(plate + web, LEN) + along(fin, LEN - FIN_CUT, -FIN_CUT / 2)
    return m + along(CrossSection.circle(PIN_R, 48), LEN + 2 * PIN_L - .5) if axle else m - along(CrossSection.circle(BORE, 48), 60)
def place(m, t): return m.rotate((t, 0, 0)).rotate((0, GAM, 0)).translate((AX, 0, AZ))
def roofed(pts, r=CH):
    """Tunnel mit 45-Grad-Dach (druckbar ohne Stuetzen)"""
    k = [Manifold.sphere(r, 64).translate((x, y, z + r)) + Manifold.sphere(r, 64).translate((x, y, z + r + 3.5)) + Manifold.sphere(.3, 12).translate((x, y, z + r * 2.4 + 3.5)) for x, y, z in pts]
    return Manifold.batch_boolean([Manifold.batch_hull([a, b]) for a, b in zip(k[:-1], k[1:])], OpType.Add)
def build():
    x0, x1 = AX - LEN / 2 - .6, AX + LEN / 2 + .6
    xw = x1 + WALL_X
    hexcol = Manifold.extrude(hexagon(APO, 1.8), 95)
    def block(a, b, y, h): return Manifold.batch_hull([box(a, b, -y, y, 0, h - 1.2), box(a + 1.2, b - 1.2, -y + 1.2, y - 1.2, 0, h)])
    b = slab(TILE_H) + (block(x0 - 4, xw, PY + 2, H) ^ hexcol) + (block(-33, x0, 9.5, LEVEL + TILE_H) ^ hexcol)
    c = ch([(-31, FLOOR + LEVEL), (-SLOT_X0, FLOOR + LEVEL), (x0 + 1, FLOOR + LEVEL - .8)]) + rot(socket(LEVEL, 60), 180)
    c += socket(0, 60) + rot(socket(0, 60), 60)
    e = np.array([.5, np.sqrt(3) / 2]); q = e * SLOT_X0; q2 = e * 31
    e = np.array([.5, np.sqrt(3) / 2]); q3 = e * (SLOT_X0 - 4)
    for pts, end in (([(x1 - 3, -Y_OUT, F_OUT + .4), (x1 + 5, -Y_OUT, F_OUT - .4), (SLOT_X0 - 4, -.8, 4.1)], [(SLOT_X0 - 4, -.8, 4.1), (SLOT_X0, 0, FLOOR), (31, 0, FLOOR)]),
                     ([(x1 - 3, Y_OUT, F_OUT + .4), (x1 + 5, Y_OUT, F_OUT - .4), (*q3, 4.1)], [(*q3, 4.1), (*q, FLOOR), (*q2, FLOOR)])):
        c += roofed(pts, CW) + (path(pts, r=CW) + path(end) - block(-40, xw, 40, 90))
    # Raum fuer die Wippe: ueberstrichener Querschnitt + Luft; die Kanten bilden die Anschlaege
    plate, web, fin = section(); sw = CrossSection()
    for t in np.linspace(-TILT - .7, TILT + .7, 29): sw += (plate + web + fin).rotate(t)
    room = sw.offset(.35, JoinType.Round) + CrossSection.square((2 * WALL_Y, 60)).translate((-WALL_Y, DEPTH - .2))
    tr = lambda m: m.rotate((0, GAM, 0)).translate((AX, 0, AZ))
    c += tr(along(room, LEN + 1.2)) ^ box(-60, 60, -60, 60, 1.2, 90)
    pin = CrossSection.circle(PIN_R + PIN_GAP, 48) + CrossSection.square((2 * (PIN_R + PIN_GAP), 60)).translate((-(PIN_R + PIN_GAP), 0))
    c += tr(along(pin, LEN + 2 * PIN_L + 1.2))
    c += cyl(TUBE_R + .5, 12, ZL + 1).translate((TUBE_X, 0, 0))
    # weicher Uebergang weite Rinne -> Schienenrinne
    for a, z in (((SLOT_X0 - 4, -.8), (SLOT_X0, 0)), (tuple(q3), tuple(q))):
        k = [Manifold.sphere(CW, 64).translate((*a, 4.1 + CW + u)) for u in (0, 40)] + [Manifold.sphere(CH, 64).translate((*z, FLOOR + CH + u)) for u in (0, 40)]
        c += Manifold.batch_hull(k) - block(-40, xw, 40, 90)
        k = [Manifold.sphere(r, 64).translate((*o, f + r + u)) for o, f, r in ((a, 4.1, CW), (z, FLOOR, CH)) for u in (0, 3.5)]
        c += Manifold.batch_hull(k + [Manifold.sphere(.3, 12).translate((*o, f + r * 2.4 + 3.5)) for o, f, r in ((a, 4.1, CW), (z, FLOOR, CH))])
    c += box(PX0, PX1, -PY, PY, ZL, 95)
    m = b - c - groove()
    return max(m.decompose(), key=lambda k: k.volume())
def insert():
    """Fallrohr mit 40 Grad geneigter Prallwand: bremst die Kugel und laesst sie mittig auf die Finne fallen"""
    g = .2
    m = Manifold.batch_hull([box(PX0 + g, PX1 - g, -PY + g, PY - g, ZL, H - 1.2), box(PX0 + 1.4, PX1 - 1.4, -PY + 1.4, PY - 1.4, ZL, H)])
    lz, k, xf = FLOOR + LEVEL + 7.4, np.tan(np.radians(40)), TUBE_X + TUBE_R
    up = cyl(TUBE_R, 0, 95).translate((TUBE_X, 0, 0)) + ch([(-31, FLOOR + LEVEL - .2), (TUBE_X, FLOOR + LEVEL - 1)])
    keep = CrossSection([[(-60, 0), (60, 0), (60, lz), (xf, lz), (xf - 30 * k, lz + 30), (-60, lz + 30)]]).extrude(120).translate((0, 0, -60)).rotate((90, 0, 0))
    return m - (up ^ keep)
wbody, wlever, wtop = build(), rocker(), insert()
def flat(m, dx): bb = m.bounding_box(); return m.translate((dx - (bb[0] + bb[3]) / 2, -(bb[1] + bb[4]) / 2, -bb[2]))

if __name__ == "__main__":
    Path(OUT).parent.mkdir(exist_ok=True)
    print("Teile", len(wbody.decompose()), len(wlever.decompose()), len(wtop.decompose()), "Einsatz/Koerper", round((wbody ^ wtop).volume(), 3), "Einsatz/Wippe", [round((wtop ^ place(wlever, t)).volume(), 3) for t in (-14, 0, 14)], "Kollision", [round((wbody ^ place(wlever, t)).volume(), 3) for t in (-14.5, -14, -6, 0, 6, 14, 14.5)])
    small = flat(rocker(False).rotate((0, -90, 0)), 52) + foot().translate((-52, 0, 0))      # Wippe hochkant
    small += flat(wtop, 0).translate((0, 60, 0))
    for n, mir in (("links", False), ("rechts", True)):
        f = (lambda m: m.mirror((0, 1, 0))) if mir else (lambda m: m)
        st.export_parts({"gruen": tm(f(wbody)), "schwarz": tm(f(small))}, f"{OUT}-{n}", write_preview=False)
        st.preview({"gruen": tm(f(wbody)), "schwarz": tm(f(place(wlever, 13))), "gelb": tm(f(wtop))}, f"{OUT}-{n}_montiert.png")
