"""Printer Brothers „Libelle“ – Vierflügel-Jäger mit Klappflügeln (eigenes Design) zum Heraustrennen und Kleben.

Libellen-Motiv: große Kanzel mit zwei Sensorkuppeln, schlanker Schwanz mit Segmentringen, Hecktriebwerk,
zwei versetzte Flügelpaare. Jeder Flügel sitzt auf einem Gelenkstift im Rumpf und lässt sich zwischen
„Parken“ (flach) und „Flug“ (Vorderflügel 22° hoch, Hinterflügel 22° runter -> X-Stellung) klappen;
Anschläge im Gelenk begrenzen beide Stellungen, der stramme Stift hält den Flügel.
Ca. 16 cm lang, 19 cm Spannweite, 4 Spritzlinge:
  A Rumpf:      Rumpfhälften (mit Gelenkböcken), Bugspitze, Rückenkamm, Sensorkuppeln, Bugzangen, Passstifte
  B Flügel:     Vorder-/Hinterflügel links/rechts, Gelenkstifte, Flügelmale
  C Heck:       Triebwerk, Düsenstern, Düsenkegel, Schwanzanhänge, 3 Segmentringe, Landebeine
  D Kanzel:     Kanzel, Ständer mit Kugelgelenk
Aufruf:  python3 3d-druck/src/pb_libelle_bausatz.py
"""
import sys
from pathlib import Path

import numpy as np
from manifold3d import CrossSection, JoinType, Manifold, OpType
from shapely.geometry import LineString, Polygon
from shapely.ops import unary_union

sys.path.insert(0, str(Path(__file__).parent))
import pb_formel_modellbausatz as K  # noqa: E402
import pb_doppeldecker_bausatz as DD  # noqa: E402  (Kugelgelenk-Ständer, Nummernschilder)
from pb_formel_modellbausatz import box, poly, to_tm, check  # noqa: E402

ROOT = K.ROOT
OUT = ROOT / "3d-druck/libelle-bausatz"
NAME = "pb-libelle-bausatz"

# ---------------------------------------------------------------- Hauptmaße (x Nase->Heck, y Spannweite, z hoch; Boden z=0 auf den Beinen)
FUS = [  # x, halbe Breite, z unten, z oben
    (8, 7.0, 19.0, 29.5), (14, 9.8, 17.3, 31.6), (22, 12.2, 16.0, 33.5), (34, 13.0, 15.5, 34.0),
    (48, 11.5, 16.5, 32.5), (58, 8.2, 18.8, 30.5), (70, 7.4, 19.4, 29.8), (90, 6.8, 19.8, 29.3),
    (110, 6.0, 20.2, 28.8), (128, 5.4, 20.6, 28.4), (138, 5.0, 20.8, 28.2)]
EXPO = 2.6
X_END = 138.0
NOSE_X = 8.0
CL = 0.15                     # Spiel Steckverbindungen
SQ2 = 2 ** 0.5

# Klappgelenke
ZH, HY = 24.5, 12.0           # Gelenkachse: Höhe, Abstand von der Mitte
KR, SLOT_R = 3.4, 3.8         # Gelenkauge des Flügels, Freiraum im Bock
CHEEK_T, CHEEK_R = 3.0, 4.6   # Wangen des Gelenkbocks
KCL = 0.2                     # axiales Spiel Auge/Wange
PIN_R = 1.0
FLAP = 22.0                   # Flug-Stellung (Grad)
HINGES = {"vorne": (60.0, 76.0, +1), "hinten": (84.0, 100.0, -1)}   # KX0, KX1, Klapprichtung (+1 hoch, -1 runter)
TOOTH = dict(x=0.8, y0=1.6, y1=3.2, z0=-1.2, z1=1.0)                # Anschlagnase am Auge (vorne), lokal zur Achse
WT = 2.4                      # Flügelstärke

CANOPY = (14.0, 44.0, 7.5, 30.6)     # x0, x1, halbe Breite, Auflage-z
STAND_X = 80.0
LEG_T = 2.4
LEGS = [(26.0, 0.0), (92.0, 4.5), (92.0, -4.5)]
DOWELS = [(16, 21.0), (32, 19.0), (48, 20.5), (66, 23.0), (110, 24.5), (130, 24.5)]
CREST = (62.0, 104.0)
CREST_PINS = (70.0, 96.0)
CREST_PIN = 0.9
RINGS = {"C5": 108.0, "C6": 119.0, "C7": 129.0}
EYE = (16.0, 7.8, 24.4, 4.6)          # x, Auflage-y, z, Radius
PAD_Z = 17.2
PLUG_HOLE = 1.1                        # Passstift-Loch Bugspitze/Triebwerk (Stift Ø2.0 -> Loch Ø2.2)                           # flache Unterseite vorne (Bugzangen)


def interp(i, x):
    return float(np.interp(x, [s[0] for s in FUS], [s[i] for s in FUS]))


def z_top(x, y=0.0):
    hw, zb, zt = interp(1, x), interp(2, x), interp(3, x)
    hh, zc = (zt - zb) / 2, (zt + zb) / 2
    return zc + hh * (1 - min(abs(y) / hw, 1.0) ** EXPO) ** (1 / EXPO)


def z_bot(x, y=0.0):
    hw, zb, zt = interp(1, x), interp(2, x), interp(3, x)
    hh, zc = (zt - zb) / 2, (zt + zb) / 2
    return zc - hh * (1 - min(abs(y) / hw, 1.0) ** EXPO) ** (1 / EXPO)


def section_pts(x, off=0.0, n=72):
    """Rumpfquerschnitt (y, z) an Stelle x, optional um off aufgeweitet."""
    hw, zb, zt = interp(1, x) + off, interp(2, x) - off, interp(3, x) + off
    t = np.linspace(0, 2 * np.pi, n, endpoint=False)
    ex = 2.0 / EXPO
    c, s = np.cos(t), np.sin(t)
    return [(hw * np.sign(a) * abs(a) ** ex, (zt + zb) / 2 + (zt - zb) / 2 * np.sign(b) * abs(b) ** ex) for a, b in zip(c, s)]


def plate_xz(pts, y0, t):
    return Manifold.extrude(poly(pts), t).rotate((90, 0, 0)).translate((0, y0 + t, 0))


def plate_yz(pts, x0, t):
    """Platte in der y-z-Ebene (pts = (y, z)), Stärke t in x ab x0."""
    return Manifold.extrude(poly(pts), t).transform([[0, 0, 1, x0], [1, 0, 0, 0], [0, 1, 0, 0]])


def cyl_x(r, x0, x1, y, z, seg=64):
    return Manifold.cylinder(x1 - x0, r, r, seg).rotate((0, 90, 0)).translate((x0, y, z))


def revolve_x(prof, x0, y, z, seg=96):
    return Manifold.revolve(poly(prof), seg).rotate((0, 90, 0)).translate((x0, y, z))


def teardrop_x(r, x0, x1, y, z, up=(0, 1)):
    """Bohrung parallel x mit 45°-Spitze in Richtung up=(dy, dz) (Decke ohne Überhang beim Druck)."""
    dy, dz = up
    tip = box(x0, x1, y + dy * r * SQ2 - 0.01, y + dy * r * SQ2 + 0.01, z + dz * r * SQ2 - 0.01, z + dz * r * SQ2 + 0.01)
    return Manifold.hull(cyl_x(r, x0, x1, y, z) + tip)


def diamond_z(x, y, r, z0, z1):
    return Manifold.extrude(poly([(x + r, y), (x, y + r), (x - r, y), (x, y - r)]), z1 - z0).translate((0, 0, z0))


def diamond_x(r, x0, x1, y, z):
    cs = poly([(r, 0), (0, r), (-r, 0), (0, -r)])
    return Manifold.extrude(cs, x1 - x0).rotate((0, 90, 0)).translate((x0, y, z))


def roof_socket(x, y, half, z0, z1):
    """Vierkantloch mit 45°-Dach auf der von der Teilungsfläche abgewandten Seite."""
    sg = 1 if y >= 0 else -1
    pts = [(x - half, y - sg * half), (x + half, y - sg * half), (x + half, y + sg * half), (x, y + sg * 2 * half), (x - half, y + sg * half)]
    if sg < 0:
        pts = pts[::-1]
    return Manifold.extrude(poly(pts), z1 - z0).translate((0, 0, z0))


def mirror_y(m):
    return m.mirror((0, 1, 0))


_BODY = []


def body():
    if not _BODY:
        st = [(x, 0.0, interp(1, x), interp(2, x), interp(3, x)) for x in np.linspace(NOSE_X, X_END, 66)]
        _BODY.append(K.loft(st, n=64, expo=EXPO))
    return _BODY[0]


# ---------------------------------------------------------------- Klappgelenk
def sector(a0, a1, r0=1.5, r1=15.0, n=24):
    """Kreissektor um (0,0) in (y, z), Winkel in Grad ab +y Richtung +z."""
    a = np.radians(np.linspace(a0, a1, n))
    pts = [(r0 * np.cos(t), r0 * np.sin(t)) for t in a] + [(r1 * np.cos(t), r1 * np.sin(t)) for t in a[::-1]]
    return pts


def groove_angles(dirn):
    """Winkelbereich der Anschlagnut: Nase (Ecken-Winkel) + Klappweg, ±0.5° Luft."""
    t = TOOTH
    angs = [np.degrees(np.arctan2(z, y)) for y in (t["y0"], t["y1"]) for z in (t["z0"], t["z1"])]
    lo, hi = min(angs), max(angs)
    return (lo - 0.5, hi + FLAP + 0.5) if dirn > 0 else (lo - FLAP - 0.5, hi + 0.5)


def hinge_block(kx0, kx1):
    """Gelenkbock rechts (y > 0): zwei Wangen mit Stiftloch, dazwischen Freiraum fürs Flügelauge."""
    x0, x1 = kx0 - CHEEK_T, kx1 + CHEEK_T
    return Manifold.hull(box(x0, x1, 0, HY, ZH - CHEEK_R, ZH + CHEEK_R) + cyl_x(CHEEK_R, x0, x1, HY, ZH))


def hinge_cuts(kx0, kx1, dirn):
    """Freiraum + Stiftloch + Anschlagnut (rechts)."""
    c = [cyl_x(SLOT_R, kx0, kx1, HY, ZH), box(kx0, kx1, HY, 40, ZH - 12, ZH + 12),
         teardrop_x(PIN_R + 0.12, kx0 - CHEEK_T - 1, kx1 + CHEEK_T + 1, HY, ZH, up=(1, 0))]
    a0, a1 = groove_angles(dirn)
    g = Manifold.extrude(poly([(HY + y, ZH + z) for y, z in sector(a0, a1)]), 1.0 + 0.01)
    c.append(g.transform([[0, 0, 1, kx0 - 1.0], [1, 0, 0, 0], [0, 1, 0, 0]]))
    return c


def pin():
    """Gelenkstift mit Kopf, D-Profil (liegend gedruckt). Lokal: Achse z, Kopf bei z = 0..1."""
    L = (HINGES["vorne"][1] - HINGES["vorne"][0]) + 2 * CHEEK_T
    cut = CrossSection.square((10, 10)).translate((-5, -0.85))
    shaft = Manifold.extrude(CrossSection.circle(PIN_R, 32) ^ cut, L - 0.3).translate((0, 0, 1.0))
    tip = Manifold.extrude(CrossSection.circle(PIN_R - 0.3, 32) ^ cut, 0.3).translate((0, 0, L + 0.7))
    head = Manifold.extrude(CrossSection.circle(2.2, 40) ^ CrossSection.square((10, 10)).translate((-5, -0.85 - 0.0)), 1.0)
    return head + Manifold.hull(shaft + tip)


def pin_placed(kx0):
    # lokal (y', z') = Querschnitt, D-Flachseite bei y' = -0.85 -> Montage: Flachseite nach unten, Kopf vor der vorderen Wange
    return pin().transform([[0, 0, 1, kx0 - CHEEK_T - 1.0], [1, 0, 0, HY], [0, 1, 0, ZH]]).rotate((0, 0, 0))


# ---------------------------------------------------------------- Flügel (rechts, Park-Stellung; links = gespiegelt)
WING_PLAN = {
    "vorne": [(60.2, 0.0), (75.8, 0.0), (75.8, 5.4), (79.8, 11.0), (79.8, 66.0), (78.6, 78.0), (75.5, 83.6), (70.5, 84.6),
              (65.5, 81.0), (61.2, 71.0), (57.6, 42.0), (56.6, 12.0), (60.2, 5.4)],
    "hinten": [(84.2, 0.0), (99.8, 0.0), (99.8, 5.4), (107.2, 14.0), (106.2, 50.0), (103.4, 68.0), (99.4, 75.6),
               (94.0, 77.6), (88.8, 74.0), (85.2, 64.0), (82.2, 40.0), (81.6, 10.0), (84.2, 5.4)],
}
MAL = {"vorne": (62.4, 66.4, 62.0, 72.0), "hinten": (86.6, 90.6, 54.0, 64.0)}   # Flügelmal x0, x1, y0, y1 (ab HY)


def wing_plan(which):
    pts = [(x, HY + y) for x, y in WING_PLAN[which]]
    return poly(pts).offset(-1.2, JoinType.Round).offset(1.2, JoinType.Round)


def wing_right(which):
    kx0, kx1, dirn = HINGES[which]
    zb = ZH - WT / 2
    w = Manifold.extrude(wing_plan(which), WT).translate((0, 0, zb))
    # Gelenkauge (unten flach = Flügelunterseite), Anschlagnase vorne
    eye = cyl_x(KR, kx0 + KCL, kx1 - KCL, HY, ZH) ^ box(0, 200, 0, 40, zb, 60)
    t = TOOTH
    tooth = box(kx0 + KCL - t["x"], kx0 + KCL + 0.01, HY + t["y0"], HY + t["y1"], ZH + t["z0"], ZH + t["z1"])
    w = w + eye + tooth
    w = w - teardrop_x(PIN_R + 0.02, kx0 - 5, kx1 + 5, HY, ZH, up=(0, 1))
    # Flügeladern (erhaben, oben) + Vertiefung fürs Flügelmal
    pl = Polygon([(x, HY + y) for x, y in WING_PLAN[which]]).buffer(-1.6)
    le = [(x, HY + y) for x, y in WING_PLAN[which][-3:] + WING_PLAN[which][:0]]
    xs = [p[0] for p in WING_PLAN[which]]
    veins = []
    # Längsadern: Linien parallel zur Flügelachse
    for f in (0.22, 0.5, 0.78):
        xa = min(xs) + f * (max(xs) - min(xs))
        veins.append(LineString([(xa - 3.0, HY + 6), (xa + (f - 0.5) * 6, HY + 90)]))
    for y in np.arange(16, 84, 9.0):
        veins.append(LineString([(min(xs) - 5, HY + y), (max(xs) + 5, HY + y + 2.5)]))
    m0, m1, n0, n1 = MAL[which]
    mal = Polygon([(m0, HY + n0), (m1, HY + n0), (m1, HY + n1), (m0, HY + n1)])
    vg = unary_union([v.buffer(0.4, cap_style=2) for v in veins]).intersection(pl).difference(mal.buffer(0.8))
    vg = vg.difference(Polygon([(0, 0), (200, 0), (200, HY + 7), (0, HY + 7)]))
    for g in getattr(vg, "geoms", [vg]):
        if g.area > 0.5:
            w = w + Manifold.extrude(poly([tuple(p) for p in list(g.exterior.coords)[:-1]]), 0.5).translate((0, 0, ZH + WT / 2 - 0.01))
    w = w - box(m0, m1, HY + n0, HY + n1, ZH + WT / 2 - 0.4, ZH + 5)
    return w


def mal_plate(which):
    m0, m1, n0, n1 = MAL[which]
    return box(0, m1 - m0 - 0.2, 0, n1 - n0 - 0.2, 0, 1.0)


def wing_pose(m, which, side, flug):
    """side +1 rechts / -1 links; flug: um die Gelenkachse klappen."""
    dirn = HINGES[which][2]
    if side < 0:
        m = mirror_y(m)
    if not flug:
        return m
    a = dirn * FLAP * side
    return m.translate((0, -side * HY, -ZH)).rotate((a, 0, 0)).translate((0, side * HY, ZH))


# ---------------------------------------------------------------- Rumpf
def fuselage_full():
    b = body()
    for kx0, kx1, _ in HINGES.values():
        blk = hinge_block(kx0, kx1)
        b = b + blk + mirror_y(blk)
    cuts = []
    for kx0, kx1, dirn in HINGES.values():
        for c in hinge_cuts(kx0, kx1, dirn):
            cuts += [c, mirror_y(c)]
    # flache Auflagen: Sensorkuppeln (seitlich), Bugzangen (unten)
    ex, ey, ez, er = EYE
    cuts.append(Manifold.cylinder(20, er + 0.05, er + 0.05, 64).rotate((-90, 0, 0)).translate((ex, ey, ez)))
    cuts.append(Manifold.cylinder(20, er + 0.05, er + 0.05, 64).rotate((90, 0, 0)).translate((ex, -ey, ez)))
    cuts.append(box(9.0, 22.0, -20, 20, 0, PAD_Z))
    # Kanzel-Auflage: Umriss folgt der Kanzel, Wände 45° nach außen
    x0, x1, ch, zc = CANOPY
    secs = []
    for x in np.linspace(x0, x1, 25):
        hb = canopy_half_width(x) + 0.25
        secs.append([(x, sg * w, z) for sg in (-1, 1) for w, z in ((hb, zc), (hb + 20, zc + 20))])
    ends = [secs[0] + [(x0 - 20, 0, zc + 20)], secs[-1] + [(x1 + 20, 0, zc + 20)]]
    cuts.append(Manifold.batch_boolean([Manifold.hull_points(a + c) for a, c in zip(secs, secs[1:])]
                                       + [Manifold.hull_points(e) for e in ends], OpType.Add))
    # Beine, Ständer, Rückenkamm, Bugspitze, Triebwerk
    lh = LEG_T / 2 + CL
    for x, y in LEGS:
        zb = z_bot(x, y)
        # mittige Löcher quadratisch wie Zapfen/Stab (die Brücke über der Teilungsfläche ist nur 2,7 bzw. 4,3 mm breit)
        cuts.append(box(x - lh, x + lh, -lh, lh, zb - 2, zb + 4.0) if y == 0 else roof_socket(x, y, lh, zb - 2, zb + 4.0))
    cuts.append(box(STAND_X - 2.0 - CL, STAND_X + 2.0 + CL, -2.0 - CL, 2.0 + CL, 15.0, 26.0))
    for x in CREST_PINS:
        cuts.append(diamond_z(x, 0.0, 2 * (CREST_PIN + CL), z_top(x) - 3.4, 60))
    cuts.append(cyl_x(PLUG_HOLE, NOSE_X - 0.1, NOSE_X + 3.4, 0, nose_z(), 32))      # rund statt Raute: Stift sitzt satt
    cuts.append(cyl_x(PLUG_HOLE, X_END - 3.4, X_END + 0.1, 0, ZH, 32))
    for x, z in DOWELS:
        cuts.append(K.cyl_y(K.DOWEL_HOLE, 6.2, x, z))
    return b - Manifold.batch_boolean(cuts, OpType.Add)


def fuselage_halves():
    f = fuselage_full()
    return f ^ box(-10, 160, -40, 0, -10, 70), f ^ box(-10, 160, 0, 40, -10, 70)


def nose_z():
    return (interp(2, NOSE_X) + interp(3, NOSE_X)) / 2


def nose():
    st = []
    for x in np.linspace(0, NOSE_X - 0.03, 12):
        k = x / NOSE_X
        st.append((x, 0.0, 2.2 + (7.0 - 2.2) * k ** 0.6, 22.6 + (19.0 - 22.6) * k ** 0.7, 26.0 + (29.5 - 26.0) * k ** 0.6))
    n = K.loft(st, n=56, expo=EXPO)
    return n - Manifold.cylinder(3.4, PLUG_HOLE, PLUG_HOLE, 32).rotate((0, 90, 0)).translate((NOSE_X - 3.3, 0, nose_z()))


def crest():
    """Rückenkamm mit Segmentzacken (2 Vierkantzapfen)."""
    pts = [(CREST[0], 26.0), (CREST[1], 26.0)]
    top = []
    for k, x in enumerate(np.linspace(CREST[1], CREST[0], 8)):
        top += [(x, z_top(x) + (3.6 if k % 2 == 0 else 2.0))]
    pts += [(CREST[1], z_top(CREST[1]) + 0.6)] + top[1:-1] + [(CREST[0], z_top(CREST[0]) + 0.6)]
    f = plate_xz(pts, -1.0, 2.0)
    f = f - box(0, 200, -5, 5, -10, 0) - body()
    for x in CREST_PINS:
        f = f + box(x - CREST_PIN, x + CREST_PIN, -1.0, 1.0, z_top(x) - 3.0, z_top(x) + 0.5)
    return f


def eye():
    ex, ey, ez, er = EYE
    d = Manifold.sphere(er, 72).scale((1, 0.72, 1)) ^ box(-10, 10, 0, 10, -10, 10)
    for k in range(6):                                   # Facetten-Rillen
        groove = box(-0.2, 0.2, -10, 10, -10, 10).rotate((0, 0, 0)).rotate((0, 30 * k, 0))   # Ebene durch die Kuppelachse
        d = d - (groove ^ (Manifold.sphere(er + 1, 72).scale((1, 0.72, 1)) - Manifold.sphere(er - 0.35, 72).scale((1, 0.72, 1))))
    return d   # Basis y = 0, Kuppel nach +y


def eye_placed(side):
    ex, ey, ez, er = EYE
    e = eye().translate((ex, ey, ez))
    return e if side > 0 else mirror_y(e)


MAND = [(21, 2.0), (21, 6.6), (12, 7.4), (4, 7.6), (-2, 6.2), (-6.5, 3.4), (-5.6, 2.2), (-1.5, 3.6), (4, 4.6), (10, 4.2), (12, 2.0)]


def mandible_right():
    return Manifold.extrude(poly(MAND), 1.6).translate((0, 0, PAD_Z - 1.6))


# ---------------------------------------------------------------- Heck: Triebwerk, Schwanzanhänge, Segmentringe
ENG = (X_END, 22.0)      # x0, Länge
CERC_Y = 7.6


def engine():
    L = ENG[1]
    prof = [(0, 0), (4.6, 0), (6.5, 3.0), (8.0, 8.0), (8.0, 18.0), (7.4, L), (6.2, L), (6.2, 14.0), (0, 14.0)]
    e = Manifold.revolve(poly(prof), 96)
    for z in (9.5, 12.0):                               # Ringfugen (V)
        e = e - Manifold.revolve(poly([(7.6, z), (9, z - 1.4), (9, z + 1.4)]), 96)
    for sg in (-1, 1):                                  # flache Auflagen für die Schwanzanhänge
        e = e - box(-3.2, 3.2, *sorted((sg * CERC_Y, sg * 20)), 10.0, L + 1)
    e = e - Manifold.cylinder(3.4, PLUG_HOLE, PLUG_HOLE, 32).translate((0, 0, -0.1))
    return e     # lokal: Achse z, Vorderseite z = 0 (gedruckt stehend)


def engine_placed():
    return engine().rotate((0, 90, 0)).translate((ENG[0], 0, ZH))


def nozzle_star():
    d = Manifold.cylinder(1.4, 6.0, 6.0, 64)
    for k in range(10):
        d = d - box(1.4, 7, -0.4, 0.4, 0.8, 2).rotate((0, 0, 36 * k + 6))
    return d


def nozzle_cone():
    return Manifold.revolve(poly([(0, 0), (3.2, 0), (3.2, 0.8), (0.9, 9.0), (0, 9.0)]), 64)


CERC = [(148.5, -2.6), (157.0, -2.6), (163, -1.6), (171, 1.0), (175.5, 3.6), (174.6, 5.0), (168.5, 3.0), (160, 2.4), (148.5, 2.6)]


def cercus_right():
    return plate_xz([(x, ZH + z) for x, z in CERC], CERC_Y, 1.6)


def ring(x):
    inner = poly(section_pts(x))
    outer = inner.offset(1.2, JoinType.Round)
    r = Manifold.extrude(outer - inner, 2.5)
    for k in range(4):
        pass
    return r      # lokal: (y, z) Querschnitt, Länge in z'


def ring_placed(x):
    return ring(x).transform([[0, 0, 1, x], [1, 0, 0, 0], [0, 1, 0, 0]])


def ring_flat(x):
    r = ring(x)
    bb = r.bounding_box()
    return r.translate((-(bb[0] + bb[3]) / 2, -(bb[1] + bb[4]) / 2, 0))


# ---------------------------------------------------------------- Kanzel, Beine, Ständer
def canopy_half_width(x):
    x0, x1, ch, _ = CANOPY
    k = min(max((x - x0) / (x1 - x0), 0.0), 1.0)
    return (ch - 0.25) * min(1, (k / 0.3) ** 0.55, ((1 - k) / 0.3) ** 0.7) + 0.05


def canopy():
    x0, x1, ch, zc = CANOPY
    st = []
    for x in np.linspace(x0, x1, 26):
        k = (x - x0) / (x1 - x0)
        h = 8.2 * min(1, (k / 0.4) ** 0.7, ((1 - k) / 0.45) ** 0.85) + 0.4
        st.append((x, 0.0, canopy_half_width(x), zc - h, zc + h))
    c = K.loft(st, n=56, expo=2.4) ^ box(x0 - 1, x1 + 1, -20, 20, zc, 60)
    skin = c - c.translate((0, 0, -0.45))
    fr = [box(x - 0.35, x + 0.35, -20, 20, 0, 60) for x in (24.0, 34.0)] + [box(0, 100, -0.35, 0.35, 0, 60)]
    return c - (skin ^ Manifold.batch_boolean(fr, OpType.Add))


def leg_nose():
    x, y = LEGS[0]
    zb = z_bot(x, 0)
    pts = [(x - 2.6, zb + 2), (x + 2.6, zb + 2), (x + 1.8, 3.0), (x + 6.0, 1.6), (x + 6.0, 0), (x - 6.0, 0), (x - 6.0, 1.6), (x - 1.8, 3.0)]
    lg = plate_xz(pts, -LEG_T / 2, LEG_T) - body()
    return lg + box(x - LEG_T / 2, x + LEG_T / 2, -LEG_T / 2, LEG_T / 2, zb - 0.3, zb + 3.6)


def leg_main_right():
    x, y = LEGS[1]
    zb = z_bot(x, y)
    pts = [(y - 1.6, zb + 2), (y + 1.6, zb + 2), (17.0, 1.8), (19.5, 1.8), (19.5, 0), (13.5, 0), (13.5, 1.0), (y - 1.6, zb - 4.5)]
    lg = plate_yz(pts, x - LEG_T / 2, LEG_T) - body() - box(0, 200, -20, 20, ZH - CHEEK_R - 0.3, 60)
    z0 = min(zb, ZH - CHEEK_R) - 0.4                  # Zapfen schließt lückenlos an die Platte an
    return lg + box(x - LEG_T / 2, x + LEG_T / 2, y - LEG_T / 2, y + LEG_T / 2, z0, zb + 3.6)


BALL_Z = DD.BALL_Z
STAND_Z0 = -44.0
STAND_LEN = 26.0 - 0.3 - (STAND_Z0 + BALL_Z + DD.POLE_IN)


def stand_base():
    base = Manifold.extrude(CrossSection.square((112, 64)).translate((-56, -32)).offset(-14, JoinType.Round).offset(14, JoinType.Round), 4.0)
    base = base - Manifold.extrude(CrossSection.square((104, 56)).translate((-52, -28)).offset(-11, JoinType.Round).offset(11, JoinType.Round), 2).translate((0, 0, 3.4))
    base = base + Manifold.cylinder(1.6, 7.0, 5.5, 64).translate((0, 0, 3.0))
    zc = BALL_Z - DD.BALL_R * np.sqrt(0.5)
    base = base + Manifold.cylinder(zc - 4.0 + 0.01, 2.6, 2.6, 48).translate((0, 0, 4.0))
    base = base + Manifold.cylinder(0.6, 2.6, 3.2, 48).translate((0, 0, zc - 0.6 + 0.01))
    base = base + Manifold.sphere(DD.BALL_R, 64).translate((0, 0, BALL_Z))
    base = base + K.text_relief("PRINTER BROTHERS", 5.2, 0, -20.0, 3.39) + K.text_relief("PB LIBELLE", 5.0, 0, 19.5, 3.39)
    return base


def stand_pole():
    L = STAND_LEN
    return Manifold.batch_hull([box(-1.6, 1.6, -1.6, 1.6, 0, 0.4), box(-2, 2, -2, 2, 0.4, L - 0.4), box(-1.6, 1.6, -1.6, 1.6, L - 0.4, L)])


def on_stand():
    zb = STAND_Z0 + BALL_Z
    return [("D2 Ständer-Fuß", stand_base().translate((STAND_X, 0, STAND_Z0))),
            ("D3 Ständer-Stab", stand_pole().translate((STAND_X, 0, zb + DD.POLE_IN))),
            ("D4 Kugelpfanne", DD.ball_socket().translate((STAND_X, 0, zb))),
            ("D5 Klemmring", DD.clamp_ring().translate((STAND_X, 0, zb + DD.RING_Z)))]


def tilted_on_stand(P, tilt=8.0, roll=0.0):
    piv = (STAND_X, 0.0, STAND_Z0 + BALL_Z)
    rot = lambda m: m.translate((-piv[0], 0, -piv[2])).rotate((roll, tilt, 0)).translate(piv)
    st = dict(on_stand())
    return {n: rot(m) for n, m in P.items() if not n.startswith(("C8", "C9"))}, \
        {n: (m if n.startswith("D2") else rot(m)) for n, m in st.items()}


# ---------------------------------------------------------------- Zusammenbau
def assembled(flug=False):
    P = {}
    L, R = fuselage_halves()
    P["A1 Rumpf links"], P["A2 Rumpf rechts"] = L, R
    P["A3 Bugspitze"] = nose()
    P["A4 Rückenkamm"] = crest()
    P["A5 Sensorkuppel rechts"], P["A5 Sensorkuppel links"] = eye_placed(1), eye_placed(-1)
    mr = mandible_right()
    P["A6 Bugzange rechts"], P["A6 Bugzange links"] = mr, mirror_y(mr)
    for which, (nl, nr) in (("vorne", ("B1", "B2")), ("hinten", ("B3", "B4"))):
        w = wing_right(which)
        lab = "Vorderflügel" if which == "vorne" else "Hinterflügel"
        P[f"{nl} {lab} links"] = wing_pose(w, which, -1, flug)
        P[f"{nr} {lab} rechts"] = wing_pose(w, which, 1, flug)
        kx0 = HINGES[which][0]
        for side, nm in ((1, "rechts"), (-1, "links")):
            p = pin_placed(kx0)
            P[f"B5 Gelenkstift {which} {nm}"] = p if side > 0 else mirror_y(p)
            m0, m1, n0, n1 = MAL[which]
            mp = mal_plate(which).translate((m0 + 0.1, HY + n0 + 0.1, ZH + WT / 2 - 0.4))
            P[f"B6 Flügelmal {which} {nm}"] = wing_pose(mp, which, side, flug)
    P["C1 Triebwerk"] = engine_placed()
    P["C2 Düsenstern"] = nozzle_star().rotate((0, 90, 0)).translate((ENG[0] + 14.0, 0, ZH))
    P["C3 Düsenkegel"] = nozzle_cone().rotate((0, 90, 0)).translate((ENG[0] + 15.4 - 0.01, 0, ZH))
    cr = cercus_right()
    P["C4 Schwanzanhang rechts"], P["C4 Schwanzanhang links"] = cr, mirror_y(cr)
    for nr, x in RINGS.items():
        P[f"{nr} Segmentring"] = ring_placed(x)
    P["C8 Bugbein"] = leg_nose()
    lm = leg_main_right()
    P["C9 Hauptbein rechts"], P["C9 Hauptbein links"] = lm, mirror_y(lm)
    P["D1 Kanzel"] = canopy()
    return P


# ---------------------------------------------------------------- Spritzlinge
FLAT_XZ = (-90, 0, 0)
T_LEFT, T_RIGHT = K.T_LEFT, K.T_RIGHT


def kit(kind):
    P = assembled()
    if kind == "A":
        mr = mandible_right()
        parts = [("A1", P["A1 Rumpf links"].transform(T_LEFT)), ("A2", P["A2 Rumpf rechts"].transform(T_RIGHT)),
                 ("A3", nose().rotate((0, 90, 0))), ("A4", crest().rotate(FLAT_XZ)),
                 ("A5", eye().rotate((90, 0, 0))), ("A5", eye().rotate((90, 0, 0))),
                 ("A6", mr), ("A6", mirror_y(mr))]
        parts += [("A7", K.dowel(6.0).rotate((90, 0, 0))) for _ in range(len(DOWELS) + 2)]
    elif kind == "B":
        parts = []
        for which, (nl, nr) in (("vorne", ("B1", "B2")), ("hinten", ("B3", "B4"))):
            w = wing_right(which)
            parts += [(nl, mirror_y(w)), (nr, w)]
        parts += [("B5", pin().rotate((90, 0, 0))) for _ in range(4)]
        parts += [("B6", mal_plate("vorne")), ("B6", mal_plate("vorne")), ("B6", mal_plate("hinten")), ("B6", mal_plate("hinten"))]
    elif kind == "C":
        cr = cercus_right()
        lm = leg_main_right()
        parts = [("C1", engine()), ("C2", nozzle_star()), ("C3", nozzle_cone()),
                 ("C4", cr.rotate(FLAT_XZ)), ("C4", mirror_y(cr).rotate((90, 0, 0)))]
        parts += [(nr, ring_flat(x)) for nr, x in RINGS.items()]
        parts += [("C8", leg_nose().rotate(FLAT_XZ)), ("C9", lm.rotate((0, 90, 0))), ("C9", mirror_y(lm).rotate((0, -90, 0)))]
    else:
        parts = [("D1", canopy()), ("D2", stand_base()), ("D3", stand_pole().rotate((0, 90, 0))),
                 ("D4", DD.ball_socket().rotate((180, 0, 0))), ("D5", DD.clamp_ring())]
    return parts


LABELS = {"A": "A  RUMPF", "B": "B  FLÜGEL", "C": "C  HECK", "D": "D  KANZEL"}
SPRUE_TAGS = {}
STYLE = dict(BAR=2.0, BH=1.6, RUN_R=1.0, TAG_R=4.0, TAG_TXT=3.6, TAG_TXT3=3.0, TAG_H=0.6, LABEL=(40.0, 7.5, 3.8),
             TXT_BOLD=True, TXT_GROW=0.2)


def build_sprue(kind):
    with K.sprue_style(**STYLE):
        return _build_sprue(kind)


def _build_sprue(kind):
    W = 170.0
    b = K.BAR / 2
    placed, runners, used_h = K.pack(kit(kind), W, 176.0, gap=4.0, bar=K.BAR)
    H = used_h + K.BAR + K.LABEL[1] + 3.0
    if runners:
        y_r = runners[0][0][1]
        row = sorted((m.bounding_box() for m, _ in placed if m.bounding_box()[4] < y_r), key=lambda bb: bb[0])
        for b0, b1 in zip(row, row[1:]):
            if b1[0] - b0[3] > 10.0:
                x = (b0[3] + b1[0]) / 2
                runners.append(((x, b), (x, y_r)))
    allfp = [K.footprint(m) for m, _ in placed]
    ys = sorted([b, H - b] + [r[0][1] for r in runners if r[0][1] == r[1][1]])
    for (m, nr), fp in zip(placed, allfp):
        lines = [LineString(r) for r in runners] + [LineString([(b, b), (W - b, b), (W - b, H - b), (b, H - b), (b, b)])]
        if min(fp.distance(ln) for ln in lines) <= 24:
            continue
        bb = m.bounding_box()
        y0 = max(y for y in ys if y < bb[1]); y1 = min(y for y in ys if y > bb[4])
        for x in (bb[0] - 2.0, bb[3] + 2.0):
            ln = LineString([(x, y0), (x, y1)])
            if all(o.distance(ln) > 1.5 for o in allfp):
                runners.append(((x, y0), (x, y1))); break
    grid, gates, tags = K.sprue(placed, W, H, runners, LABELS[kind])
    grid = grid + DD.extra_tags(placed, W, H, runners, tags)
    SPRUE_TAGS[kind] = tags
    allp = Manifold.batch_boolean([m for m, _ in placed], OpType.Add)
    touch = (allp ^ grid).volume()
    plate = Manifold.batch_boolean([allp, grid, gates], OpType.Add)
    comps = [c for c in plate.decompose() if c.volume() > 0.01]
    return Manifold.batch_boolean(comps, OpType.Add), placed, touch, W, H


def assembly_check(P, label=""):
    names = list(P)
    worst = []
    for i, a in enumerate(names):
        for c in names[i + 1:]:
            v = (P[a] ^ P[c]).volume()
            if v > 0.5:
                worst.append((v, a, c))
    for v, a, c in sorted(worst, reverse=True)[:15]:
        print(f"  !! {label}{a} ∩ {c}: {v:.1f} mm³")
    if not worst:
        print(f"  {label}keine Überschneidungen (> 0.5 mm³)")
    return not worst


def overhangs(m, name):
    tm = to_tm(m)
    tm.apply_translation((0, 0, -tm.bounds[0][2]))
    n, c, a = tm.face_normals, tm.triangles_center, tm.area_faces
    bad = (n[:, 2] < -0.71) & (c[:, 2] > 0.25)
    return a[bad].sum()


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    print("== Zusammenbau ==")
    P = assembled()
    assembly_check(P, "Parken: ")
    Pf = assembled(flug=True)
    assembly_check({n: m for n, m in Pf.items() if n[:2] in ("A1", "A2", "B1", "B2", "B3", "B4", "B5")}, "Flug: ")
    allm = Manifold.batch_boolean(list(P.values()), OpType.Add)
    st = dict(on_stand())
    print(f"  Ständer-Stab ∩ Modell: {(st['D3 Ständer-Stab'] ^ allm).volume():.2f} mm³, Stablänge {STAND_LEN:.1f}")
    bb = Manifold.batch_boolean(list(Pf.values()), OpType.Add).bounding_box()
    bp = allm.bounding_box()
    print(f"  Maße: Länge {bp[3] - bp[0]:.1f}, Spannweite {bp[4] - bp[1]:.1f}, Höhe (Flug) {bb[5] - bb[2]:.1f} mm")
    total = 0
    for kind, nm in (("A", "rumpf"), ("B", "fluegel"), ("C", "heck"), ("D", "kanzel-staender")):
        for nr, m in kit(kind):
            oh = overhangs(m, nr)
            if oh > 3:
                print(f"  Überhang {nr}: {oh:.0f} mm²")
        plate, placed, touch, W, H = build_sprue(kind)
        total += len(placed)
        tm = to_tm(plate)
        name = f"{NAME}_spritzling-{kind}_{nm}"
        print(f"== Spritzling {kind}: {len(placed)} Teile, Rahmen {W:.0f} x {H:.0f} mm ==")
        print(f"  Teile berühren Rahmen/Schilder: {touch:.3f} mm³ | ein zusammenhängender Druck: {len(plate.decompose()) == 1}")
        check(tm, name, (180, 180, 180))
        tm.export(OUT / f"{name}.stl")
    print("Teile gesamt:", total)


if __name__ == "__main__":
    main()
