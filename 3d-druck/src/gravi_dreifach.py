"""Dreifach-Schuss fuer GraviTrax-kompatible Bahnen: eine Kugel schickt drei weitere in drei Richtungen.

Drei Kugeln liegen in flachen Mulden rund um ein Loch. Die ankommende Kugel prallt oben an die schraege Wand,
faellt durch das Rohr genau zwischen die drei und drueckt sie auseinander (0, 120, 240 Grad). Sie selbst faellt
durch das Loch und rollt unten bei 60 Grad hinaus. Keine beweglichen Teile. Nachladen: Kugeln in die Mulden legen.
Hilfsfunktionen aus gravi_vielfrass.py / gravi_weiche.py.
"""
from gravi_vielfrass import *
from gravi_weiche import slab, groove, flat
OUT = str(ROOT / "3d-druck/gravi-dreifach/gravi-dreifach")
Z_IN, Z_OUT = 40.0, 10.0          # Anhebung Einlauf / Ausgaenge der drei Kugeln
SEAT_R, SEAT_Z, DIP, DIP_R = 9.2, 20.6, .35, 8.0      # Mulde: Abstand, Hoehe, Tiefe, Radius
BOT, TUBE, HOLE = 6.6, 7.0, 6.8
LEAN_Z, LEAN = 50.74, np.tan(np.radians(40))
HH = 58.0
SIDES, LOW = (0, 120, 240), 60
def build3():
    hexcol = Manifold.extrude(hexagon(APO, 1.8), 95)
    def tower(cs, h): return Manifold.batch_hull([cs.extrude(h - 1.2), cs.offset(-1.2, JoinType.Round).extrude(.01).translate((0, 0, h - .01))])
    arm = CrossSection.square((33, 19)).translate((0, -9.5))
    b = slab(TILE_H) + tower(CrossSection.circle(14.5, 96), HH) + (rot(tower(arm, Z_IN + TILE_H), 180) ^ hexcol)
    for a in SIDES: b += rot(tower(arm, Z_OUT + TILE_H), a) ^ hexcol
    prof = (CrossSection.circle(CH, 96) + CrossSection([[(CH * .7071, CH * .7071), (0, CH * 1.4142), (-CH * .7071, CH * .7071)]])) ^ CrossSection.square((40, 40)).translate((-20, -33))
    d = prof.extrude(.02).rotate((90, 0, 90)); tun = lambda r, z, u=0.: d.translate((r, 0, z + CH + u))
    crest = SEAT_R + np.sqrt(2 * DIP_R * DIP)
    # oben: Einlauf + Rohr, begrenzt durch schraege Prallwand
    up = cyl(TUBE, SEAT_Z + CH, 95) + rot(ch([(3, FLOOR + Z_IN - .8), (SLOT_X0, FLOOR + Z_IN), (31, FLOOR + Z_IN)]), 180)
    keep = CrossSection([[(-60, -60), (60, -60), (60, LEAN_Z), (SHAFT, LEAN_Z), (SHAFT - 30 * LEAN, LEAN_Z + 30), (-60, LEAN_Z + 30)]]).extrude(120).translate((0, 0, -60)).rotate((90, 0, 0))
    c = (up ^ keep) + rot(socket(Z_IN, 90), 180) + cyl(HOLE, BOT + CH, SEAT_Z + CH + 1)
    # drei Bahnen: Mulde -> Kante -> Gefaelle -> Schiene
    lane = Manifold.batch_hull([tun(0, SEAT_Z), tun(crest, SEAT_Z), tun(0, SEAT_Z, .6), tun(crest, SEAT_Z, .6)]) + Manifold.batch_hull([tun(crest, SEAT_Z), tun(crest, SEAT_Z, .6), tun(SLOT_X0, FLOOR + Z_OUT), tun(SLOT_X0, FLOOR + Z_OUT, 7)])
    lane += ch([(SLOT_X0, FLOOR + Z_OUT), (31, FLOOR + Z_OUT)]) + (ch([(crest, SEAT_Z), (SLOT_X0, FLOOR + Z_OUT)]) ^ (box(0, 60, -20, 20, 0, 95) - cyl(14.5, 0, 95)))
    lane += Manifold.sphere(DIP_R, 128).translate((SEAT_R, 0, SEAT_Z - DIP + DIP_R)) ^ box(0, 30, -5, 5, 0, SEAT_Z + 3)
    for a in SIDES: c += rot(lane + socket(Z_OUT, 90), a)
    # unten: Ablauf der ausloesenden Kugel
    CW = 7.7; wide = prof.scale((CW / CH, CW / CH)).extrude(.02).rotate((90, 0, 90)); wt = lambda r, z: wide.translate((r, 0, z + CW))
    low = Manifold.sphere(CH, 64).translate((0, 0, BOT + CH)) + Manifold.batch_hull([wt(0, BOT), wt(14, 4.2)]) + Manifold.batch_hull([wt(14, 4.2), tun(SLOT_X0, FLOOR)])
    low += ch([(14.5 + CH, FLOOR + .1), (31, FLOOR)]) + socket(0, 90)
    c += rot(low, LOW)
    m = b - c - groove()
    return max(m.decompose(), key=lambda k: k.volume())
dbody = build3()
if __name__ == "__main__":
    Path(OUT).parent.mkdir(exist_ok=True)
    print("Teile", len(dbody.decompose()), round(dbody.volume() / 1000, 1), "cm3")
    st.export_parts({"gruen": tm(dbody), "schwarz": tm(foot().translate((-52, 0, 0)))}, OUT, write_preview=False)
    kug = [(SEAT_R * np.cos(np.radians(a)), SEAT_R * np.sin(np.radians(a)), SEAT_Z - DIP + BALL / 2) for a in SIDES]
    balls = Manifold.batch_boolean([Manifold.sphere(BALL / 2, 48).translate(k) for k in kug + [(-24, 0, FLOOR + Z_IN + BALL / 2)]], OpType.Add)
    st.preview({"gruen": tm(dbody), "weiss": tm(balls)}, OUT + "_montiert.png")
