"""„Vielfraß“ – eigenes Bahnelement für GraviTrax-kompatible Kugelbahnen (Kugel 12,7 mm).

Kugel prallt oben an die schräge Wand, fällt durch das Schluckrohr (bremst) in den Bauch (3 Plätze). Ist er voll, rollt jede weitere über die oberste
Kugel hinweg zum Überlauf. Schwanz (Riegel) herausziehen -> alle 3 rollen vorn aus dem Maul.
Seiten: Einlauf 180° (oben), Überlauf 120° (eine Stufe tiefer), Maul 0° (unten), Riegel zeigt nach -y.

Schnittstelle (Sechseck, Schienen-Anschluss, Fuß) aus pb_gravi_looping.py übernommen (dort vermessen).
"""
import sys
from pathlib import Path
import numpy as np, trimesh
from manifold3d import CrossSection, JoinType, Manifold, OpType
ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
import stl_tools as st
OUT = str(ROOT / "3d-druck/gravi-vielfrass/gravi-vielfrass")
# --- Schnittstelle
APO, TILE_H, TOP_CH, FLOOR = 30.0, 15.0, 1.5, 3.3
GROOVE = (15.55, 11.19, 2.3)
SLOT_W, SLOT_X0, POCKET_Y, POCKET_X, POCKET_Z, LIP = 6.75, 22.2, (3.15, 6.75), (23.0, 29.0), 1.0, 2.8
# --- Element
BALL, N = 12.7, 3
CH = 6.8                       # Rinnenradius
SHAFT = 7.0                    # Schachtradius
BOT = 7.5                      # Schachtboden
Z_IN, Z_OUT = 60.0, 30.0       # Anhebung Einlauf / Ueberlauf gegenueber einer Bodenkachel
ENTRY = -.8                    # Gefaelle zum Schluckrohr
RIM_OUT = 43.8                 # Rinnenboden am Schachtrand Richtung Ueberlauf
LEAN_Z, LEAN = 70.74, np.tan(np.radians(40))   # Prallwand kippt nach innen -> drueckt Kugel nach unten
BAR_X, BAR_Z, GAP = (7.4, 10.4), (6.8, 13.8), .3
FACE = 14.0                    # Gesichtsflaeche x

def cyl(r, z0, z1): return Manifold.cylinder(z1 - z0, r, r, 96).translate((0, 0, z0))
def box(x0, x1, y0, y1, z0, z1): return Manifold.cube((x1 - x0, y1 - y0, z1 - z0)).translate((x0, y0, z0))
def rot(m, a): return m.rotate((0, 0, a))
def hexagon(a, r=0.):
    cs = CrossSection.circle(a / np.cos(np.pi / 6), 6).rotate(30)
    return cs.offset(-r, JoinType.Miter).offset(r, JoinType.Round) if r else cs
def ch(pts, up=40.):
    """Rinne: Punkte (r, Bodenhoehe) in +x-Richtung, nach oben offen"""
    o = []
    for (a, za), (b, zb) in zip(pts[:-1], pts[1:]):
        o.append(Manifold.batch_hull([Manifold.sphere(CH, 64).translate((x, 0, z + CH + u)) for x, z in ((a, za), (b, zb)) for u in (0, up)]))
    return Manifold.batch_boolean(o, OpType.Add)
def socket(z, top):
    p = [box(SLOT_X0, APO + 1, -SLOT_W, SLOT_W, FLOOR + z, top)]
    for s in (-1, 1):
        y0, y1 = sorted((s * POCKET_Y[0], s * POCKET_Y[1]))
        p += [box(*POCKET_X, y0, y1, POCKET_Z + z, FLOOR + .01 + z), box(POCKET_X[1] - .01, APO + 1, y0, y1, LIP + z, FLOOR + .01 + z)]
    return Manifold.batch_boolean(p, OpType.Add)

def build():
    tile = Manifold.batch_hull([Manifold.extrude(hexagon(APO, 2), TILE_H - TOP_CH), Manifold.extrude(hexagon(APO - TOP_CH, .6), .01).translate((0, 0, TILE_H - .01))])
    hexcol = Manifold.extrude(hexagon(APO, 2), 95)
    def tower(cs, h): return Manifold.batch_hull([cs.extrude(h - 1.2), cs.offset(-1.2, JoinType.Round).extrude(.01).translate((0, 0, h - .01))])
    arm = CrossSection.square((33, 19)).translate((0, -9.5))
    head = CrossSection.circle(13, 96) + CrossSection.square((9, 25)).translate((FACE - 9, -12.5))
    head = head.offset(-3, JoinType.Round).offset(3, JoinType.Round).offset(0)
    hh = 79.0
    b = tile + tower(head, hh) + ((rot(tower(arm, Z_IN + TILE_H), 180) + rot(tower(arm, Z_OUT + TILE_H), 120)) ^ hexcol)
    for y in (-7.5, 7.5):       # Hoerner
        b += Manifold.batch_hull([Manifold.cylinder(1, 3.8, 3.8, 48).translate((9.2, y, hh - 1.2)), Manifold.sphere(1.3, 32).translate((9.2, y * 1.25, hh + 8))])
    # Hohlraeume oben, begrenzt durch die nach innen gekippte Prallwand
    up = cyl(SHAFT, BOT + CH, 95) + rot(ch([(3, FLOOR + Z_IN + ENTRY), (SLOT_X0, FLOOR + Z_IN), (31, FLOOR + Z_IN)]), 180)
    keep = CrossSection([[(-60, -60), (60, -60), (60, LEAN_Z), (SHAFT, LEAN_Z), (SHAFT - 30 * LEAN, LEAN_Z + 30), (-60, LEAN_Z + 30)]]).extrude(120).translate((0, 0, -60)).rotate((90, 0, 0))
    cut = up ^ keep
    cut += rot(socket(Z_IN, 90), 180) + rot(socket(Z_OUT, 90), 120)
    # Maul: Tunnel mit Giebeldach (stuetzfrei), vor dem Kopf nach oben offen
    prof = CrossSection.circle(CH, 96) + CrossSection([[(-CH * .7071, CH * .7071), (0, CH * 1.4142), (CH * .7071, CH * .7071)][::-1]])
    prof = prof ^ CrossSection.square((40, 40)).translate((-20, -33))     # Giebel gekappt, 5 mm Bruecke
    c = prof.extrude(.02).rotate((90, 0, 90))
    # Ueberlauf: Tunnel durch den Kopf, danach oben offen
    zc = lambda x: RIM_OUT + CH + (FLOOR + Z_OUT - RIM_OUT) * max(0, x - 5.5) / (SLOT_X0 - 5.5)
    t = [Manifold.batch_hull([c.translate((x, 0, zc(x) + u)) for x in ab for u in (0, 1.6 + .35 * x)]) for ab in ((1, 5.5), (5.5, SLOT_X0))]
    t.append(ch([(SLOT_X0, FLOOR + Z_OUT), (31, FLOOR + Z_OUT)]))
    cut += rot(t[0] + t[1] + t[2], 120)
    cut += Manifold.batch_hull([c.translate((0, 0, BOT + CH)), c.translate((14, 0, 4.1 + CH))]) + Manifold.batch_hull([c.translate((14, 0, 4.1 + CH)), c.translate((SLOT_X0, 0, FLOOR + CH))]) + Manifold.sphere(CH, 64).translate((0, 0, BOT + CH))
    cut += Manifold.batch_hull([c.translate((SLOT_X0, 0, FLOOR + CH)), c.translate((31, 0, FLOOR + CH))])
    cut += ch([(FACE + CH, FLOOR + .15), (31, FLOOR)]) ^ box(FACE, 40, -20, 20, 0, 90)
    cut += socket(0, 90)
    # Riegelschlitz
    cut += box(BAR_X[0] - GAP, BAR_X[1] + GAP, -45, 11, BAR_Z[0] - GAP, BAR_Z[1] + GAP)
    # Bauchfenster nach -y: zeigt, wie voll er ist
    win = CrossSection([[(-2.6, 23), (2.6, 23), (2.6, 39.5), (0, 42.1), (-2.6, 39.5)]]).extrude(20).rotate((90, 0, 0))
    cut += win
    cut += Manifold.extrude(hexagon(GROOVE[0], .6) - hexagon(GROOVE[1], .6), GROOVE[2]).translate((0, 0, -.01))
    b -= cut
    # Augen als Einlagen in der ebenen Gesichtsflaeche
    disc = lambda r, y, z, d: CrossSection.circle(r, 96).extrude(d).rotate((90, 0, 90)).translate((FACE - d, y, z))
    eyes = disc(4.5, -5, 60, 1.2) + disc(4.5, 5, 60, 1.2)
    pup = disc(2.2, -4, 59.2, 1.2) + disc(2.2, 4, 59.2, 1.2)
    eyes ^= b; pup ^= b
    return b - eyes, eyes - pup, pup

def bar():
    """Riegel, liegend konstruiert in Einbaulage"""
    yk = -44.0
    m = box(*BAR_X, yk, 10.4, *BAR_Z)
    ring = (CrossSection.circle(9, 96) - CrossSection.circle(5.5, 96)).extrude(BAR_X[1] - BAR_X[0]).rotate((90, 0, 90)).translate((BAR_X[0], yk - 7, 9.5))
    return m + ring
def foot():
    m = Manifold.extrude(hexagon(15.15, .5) - hexagon(11.45, .5), 2)
    for k in range(6): m += rot(box(13, 15, -5.9, 5.9, 1.95, 5), 60 * k)
    return m
def tm(m):
    g = m.to_mesh(); return trimesh.Trimesh(np.asarray(g.vert_properties)[:, :3], np.asarray(g.tri_verts), process=False)
body, eyes, pup = build(); riegel = bar(); fuss = foot()

if __name__ == "__main__":
    for n, m in dict(koerper=body, augen=eyes, pupillen=pup, riegel=riegel, fuss=fuss).items():
        print(n, "Teile", len(m.decompose()), np.round(m.bounding_box(), 1), round(m.volume() / 1000, 1), "cm3")
    print("Riegel/Koerper Kollision", round((body ^ riegel).volume(), 3))
    fl = riegel.rotate((0, 90, 0)); bb = fl.bounding_box(); fl = fl.translate((45 - bb[0], -(bb[1] + bb[4]) / 2, -bb[2]))
    fu = fuss.translate((-52, 0, 0))
    mono = body + (eyes - pup.translate((0, 0, 0)))   # einfarbig: Pupillen vertieft
    st.export_parts({"gruen": tm(body), "weiss": tm(eyes), "schwarz": tm(pup + fl + fu)}, OUT, write_combined=False)
    e = tm(mono + fl + fu); st.check(e, "einfarbig"); e.export(OUT + "_einfarbig.stl")
    st.preview({"gruen": tm(body), "weiss": tm(eyes), "schwarz": tm(pup + riegel)}, OUT + "_montiert.png")
    # Schnittbild: Kugeln im Bauch, die vierte auf dem Weg zum Ueberlauf
    kug = [(.3, 0, BOT + 6.4), (-.4, 0, BOT + 19.1), (.3, 0, BOT + 31.8), (-1.5, 2.6, BOT + 44.2), (-24, 0, FLOOR + Z_IN + 6.4)]
    balls = Manifold.batch_boolean([Manifold.sphere(BALL / 2, 48).translate(k) for k in kug], OpType.Add)
    half = box(-60, 60, 0, 60, -5, 120)
    st.preview({"gruen": tm(body ^ half), "weiss": tm(balls), "schwarz": tm(riegel ^ box(-60, 60, -1, 60, 0, 90))}, OUT + "_schnitt.png")
