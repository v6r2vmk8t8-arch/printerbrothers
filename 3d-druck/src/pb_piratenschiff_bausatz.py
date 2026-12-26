"""Printer Brothers „Piratenschiff“ – Dreimaster (eigenes Design) zum Heraustrennen und Kleben, 8 Gießäste.

Koordinaten: x Bug -> Heck, y quer (+ = Steuerbord/rechts), z hoch, Kiel z = 0.
Der Rumpf ist waagrecht in Schichten geteilt und wird kopfüber gedruckt (Deckfläche auf dem Bett) – kein Support.
  A Rumpf:       Bug- und Heckhälfte, Vorsteven mit Drachenkopf, Ruder, Passstifte
  B Decks:       4 Decks mit Planken, Querrelinge, Treppen, Grätingluke, Leiter
  C Aufbauten:   Vorschiff, Achterschiff, Kajüte, Heckspiegel, Rüsten, Laternen
  D Masten:      Unter-/Obermasten, Mastkörbe, Bugspriet, Rahen
  E Segel:       6 gewölbte Rahsegel (stehend gedruckt), Stagsegel, Besansegel
  F Kanonen:     18 Rohre, Wanten, Flaggen, Anker
  G Crew:        Kapitän, Piraten, Fässer, Truhe, Beiboot, Spill, Steuerrad, Ständer
  H Bordwände:   Bordwände mit Stückpforten, Relinge, 8 Lafetten
Aufruf:  python3 3d-druck/src/pb_piratenschiff_bausatz.py
"""
import sys
from pathlib import Path

import numpy as np
from manifold3d import CrossSection, JoinType, Manifold, OpType
from shapely.geometry import LineString, Polygon
from shapely.ops import unary_union

sys.path.insert(0, str(Path(__file__).parent))
import pb_formel_modellbausatz as K  # noqa: E402
import pb_libelle_bausatz as LB  # noqa: E402  (Platten-Helfer)
from pb_formel_modellbausatz import box, poly, to_tm, check  # noqa: E402

plate_xz, plate_yz, mirror_y = LB.plate_xz, LB.plate_yz, LB.mirror_y
ROOT = K.ROOT
OUT = ROOT / "3d-druck/piratenschiff-bausatz"
NAME = "pb-piratenschiff-bausatz"

# ---------------------------------------------------------------- Hauptmaße
XE, ZD, BMAX = 190.0, 30.0, 27.0     # Heck, Höhe Hauptdeck-Auflage, halbe Breite
BMIN = 2.6                           # kleinste halbe Breite (Kiel/Steven)
XJ = 100.0                           # Trennstelle Bug-/Heckhälfte
DT = 1.6                             # Deckstärke
WALL = 1.8                           # Bordwand
CL = 0.15
FC = (0.0, 48.0, 30.0, 42.0)         # Vorschiff x0, x1, z0, z1
QD = (125.0, XE, 30.0, 44.0)         # Achterschiff
PP = (152.0, XE, 44.0, 57.0)         # Kajüte
WAIST_TOP = 40.5
RAIL = {"vorn": (42.0, 46.5), "achter": (44.0, 49.0), "kajuete": (57.0, 62.5)}

# Masten: x, Fuß-z, Oberkante Untermast, Oberkante Obermast
MASTS = {"Fock": (32.0, 20.0, 100.0, 168.0), "Groß": (88.0, 16.0, 112.0, 210.0), "Besan": (140.0, 20.0, 100.0, 152.0)}
DL, DU, USH = 5.2, 4.0, 0.6          # Mastdicke unten/oben, Versatz Obermast (Rückseiten fluchten)
TENON = 3.2
NEST_H = 7.0
# Rahsegel: Mast, Rah-z, Segelbreite, Segelhöhe, Bauch, oben?
SAILS = {"E1": ("Fock", 94.0, 50.0, 41.0, 7.5, 0), "E2": ("Fock", 148.0, 40.0, 34.0, 6.0, 1),
         "E3": ("Groß", 106.0, 62.0, 47.0, 8.5, 0), "E4": ("Groß", 160.0, 50.0, 35.0, 6.5, 1),
         "E5": ("Groß", 190.0, 34.0, 25.0, 4.5, 1), "E6": ("Besan", 138.0, 34.0, 25.0, 4.5, 1)}
YARD_NR = {"E1": "D9", "E2": "D10", "E3": "D11", "E4": "D12", "E5": "D13", "E6": "D14"}
SAIL_T = 1.4
YS = 4.0                             # Rah-Querschnitt
NOTCH = (0.8, 0.5)                   # Kerbtiefe im Mast (unten, oben)
SPR = (4.0, 36.0, 25.0, 4.4)         # Bugspriet: Punkt x, z, Winkel, Dicke
SPR_L = (-6.0, 66.0)                 # Längsbereich entlang der Achse
GUNS_TOP = [66.0, 80.0, 94.0, 107.0]
GUNS_LOW = [56.0, 72.0, 88.0, 106.0, 122.0]
GUN_Z_LOW = 20.0
GUN_L = 13.0
STAIR_Y = (10.0, 18.0)
CRADLES = (46.0, 146.0)
BASE_Z = -16.0
JOINT_DOWELS = [(-14, 22), (14, 22), (0, 10)]
HOUSE_DOWELS = {"C1": [(23, 9), (23, -9)], "C2": [(150, 16), (150, -16), (182, 0)]}
POOP_DOWELS = [(160, 13), (160, -13)]
LANTERNS = [(186.0, -13.0), (186.0, 0.0), (186.0, 13.0)]
SHROUDS = {"Fock": dict(x=(32.0, 50.0), z=41.0, n=4), "Groß": dict(x=(88.5, 110.0), z=40.4, n=5), "Besan": dict(x=(140.0, 151.0), z=43.0, n=3)}
CH_W = 4.6                           # Breite der Rüsten


def U(ms):
    return Manifold.batch_boolean(list(ms), OpType.Add)


# ---------------------------------------------------------------- Rumpfform
def x_bow(z):
    return 26.0 * max(0.0, 1 - z / ZD) ** 1.6


def half(x, z):
    """halbe Rumpfbreite"""
    t = np.clip((x - x_bow(z)) / 70.0, 0, 1)
    a = np.clip((x - 110.0) / 80.0, 0, 1)
    b = BMAX * (1 - (1 - t) ** 2.4) ** 0.75 * (1 - 0.24 * a ** 1.5)
    if z < ZD:
        p = 0.32 + 0.5 * (1 - np.clip(x / 70.0, 0, 1)) ** 1.5 + 0.75 * a ** 1.5
        b = b * (max(z, 0) / ZD) ** p
    else:
        b = b * (1 - 0.05 * (z - ZD) / 30.0)
    return max(float(b), BMIN)


N_X = 70


def ring_xy(z, off=0.0):
    u = np.linspace(0, 1, N_X)
    x0 = x_bow(z)
    xs = x0 + (XE - x0) * (0.35 * u + 0.65 * u ** 2)
    h = np.array([half(x, z) for x in xs])
    return xs, np.where(h > BMIN + 1.0, h + off, h)


def outline(z, off=0.0):
    xs, h = ring_xy(z)
    cs = poly(list(zip(xs, h)) + list(zip(xs[::-1], -h[::-1])))
    return cs.offset(off, JoinType.Miter) if off else cs


WALE = (25.6, 28.4)


def levels(z0, z1, planks=True):
    """(z, Aufmaß): Plankenfugen als V-Rillen, Barkholz als Wulst"""
    lv = {round(z, 3): 0.0 for z in np.linspace(z0, z1, max(2, int((z1 - z0) / 1.5) + 1))}
    if z0 < 3:
        lv.update({z: 0.0 for z in (0.15, 0.4, 0.8, 1.4, 2.2)})
    if planks:
        for g in np.arange(4.0, 70, 3.0):
            if z0 + 0.6 < g < z1 - 0.6 and not WALE[0] - 1.2 < g < WALE[1] + 1.2:
                for k in [k for k in lv if abs(k - g) < 0.45]:
                    del lv[k]
                lv.update({g - 0.4: 0.0, g: -0.4, g + 0.4: 0.0})
        if z0 < WALE[0] and z1 > WALE[1]:
            for k in [k for k in lv if WALE[0] <= k <= WALE[1]]:
                del lv[k]
            lv.update({WALE[0]: 0.0, WALE[0] + 0.8: 0.8, WALE[1] - 0.8: 0.8, WALE[1]: 0.0})
    return sorted(lv.items())


_LOFT = {}


def hull(z0, z1, planks=True, off=0.0):
    key = (z0, z1, planks, off)
    if key not in _LOFT:
        V, F, n = [], [], N_X
        lv = levels(z0, z1, planks)
        for z, o in lv:
            xs, h = ring_xy(z, o + off)
            V += [(x, y, z) for x, y in zip(xs, h)] + [(x, -y, z) for x, y in zip(xs[::-1], h[::-1])]
        m = 2 * n
        for i in range(len(lv) - 1):
            a, b = i * m, (i + 1) * m
            for k in range(m):
                k2 = (k + 1) % m
                F += [(a + k, a + k2, b + k2), (a + k, b + k2, b + k)]
        for base, flip in ((0, False), ((len(lv) - 1) * m, True)):
            for k in range(n - 1):
                q = (base + k, base + k + 1, base + m - 2 - k, base + m - 1 - k)
                t = [(q[0], q[1], q[2]), (q[0], q[2], q[3])]
                F += [f[::-1] for f in t] if flip else t
        _LOFT[key] = K.from_arrays(np.array(V, float), np.array(F))
    return _LOFT[key]


def octagon(D, grow=0.0, cx=0.0):
    r = D / 2 + grow
    c = r * 0.42
    return poly([(cx + r, -c), (cx + r, c), (cx + c, r), (cx - c, r), (cx - r, c), (cx - r, -c), (cx - c, -r), (cx + c, -r)])


def mast_hole(name, z0, z1):
    x, *_ = MASTS[name]
    return Manifold.extrude(octagon(DL, 0.15), z1 - z0).translate((x, 0, z0))


def spr_frame(m):
    """Bugspriet lokal: Länge +x' -> nach vorne oben"""
    x, z, a, _ = SPR
    a = np.radians(a)
    return m.transform([[-np.cos(a), 0, np.sin(a), x], [0, -1, 0, 0], [np.sin(a), 0, np.cos(a), z]])


def bar_x(cs, x0, x1):
    """Querschnitt (y, z) entlang x"""
    return Manifold.extrude(cs, x1 - x0).transform([[0, 0, 1, x0], [1, 0, 0, 0], [0, 1, 0, 0]])


def spr_hole():
    return spr_frame(bar_x(octagon(SPR[3], 0.15), SPR_L[0] - 0.3, 30))


# ---------------------------------------------------------------- A Rumpf, Steven, Ruder
STEM_T = 2.4


def stem():
    """Vorsteven mit Drachenkopf (Platte in der Mittelebene, sitzt 4 mm tief im Rumpfschlitz)"""
    zs = np.linspace(1.5, 29.8, 22)
    inner = [(x_bow(z) + 4.0, z) for z in zs]
    outer = [(x_bow(z) - 4.5, z) for z in zs]
    pts = Polygon(inner + [(-0.15, 29.8), (-0.15, 34.0)] + [(-7.0, 33.0)] + outer[::-1])
    neck = Polygon([(-0.15, 27), (-0.15, 34.6), (-6, 35.2), (-11.5, 38.2), (-13.5, 41.0), (-17, 41.6), (-21.0, 40.4), (-26.0, 39.0),
                    (-26.6, 37.4), (-21.5, 37.2), (-25.0, 35.0), (-24.4, 33.8), (-18.0, 34.2), (-12.5, 31.2), (-7.5, 25.0)])
    crest_ = [Polygon([(-9.0, 34), (-7.4, 37.8), (-5.0, 34)]), Polygon([(-5.4, 33), (-3.4, 36.0), (-1.6, 33)])]
    g = unary_union([pts.buffer(0), neck.buffer(0)] + crest_).buffer(-0.3).buffer(0.3)
    if g.geom_type != "Polygon":
        g = max(g.geoms, key=lambda q: q.area)
    m = plate_xz([tuple(p) for p in list(g.exterior.coords)[:-1]], -STEM_T / 2, STEM_T)
    m = m - K.cyl_y(0.8, 9, -17.6, 39.4)
    return m - plate_xz([(-6.5, 27.5), (-3.0, 30.0), (-3.0, 31.4), (-7.0, 30.0)], -9, 18)


def stem_slot():
    zs = np.linspace(-1.0, 31.0, 24)
    pts = [(x_bow(max(z, 0)) + 4.0 + CL, z) for z in zs] + [(-20, 31), (-20, -1)]
    return plate_xz(pts, -STEM_T / 2 - 0.1, STEM_T + 0.2)


RUD_TABS = [(6.0, 10.0), (17.0, 21.0)]


def rudder():
    r = plate_xz([(XE + 0.15, 1.0), (XE + 9.5, 1.0), (XE + 10.5, 6.0), (XE + 7.5, 23.0), (XE + 0.15, 24.0)], -1.0, 2.0)
    for a, b in RUD_TABS:
        r = r + box(XE - 3.0, XE + 1, -1.0, 1.0, a, b)
    for z in (8.0, 19.0):                          # Beschläge
        r = r - box(XE + 1, XE + 6, 0.7, 2, z - 0.4, z + 0.4)
    return r


def gun_low_y(x):
    return half(x, GUN_Z_LOW)


def hull_full():
    h = hull(0, ZD)
    cuts = [stem_slot(), mast_hole("Fock", MASTS["Fock"][1] - 0.3, 40), mast_hole("Groß", MASTS["Groß"][1] - 0.3, 40),
            mast_hole("Besan", MASTS["Besan"][1] - 0.3, 40)]
    for a, b in RUD_TABS:
        cuts.append(box(XE - 3.2, XE + 1, -1.1, 1.1, a - 0.15, b + 0.15))
    for x in GUNS_LOW:                             # Stückpforten mit Rohrloch
        y = gun_low_y(x)
        for sg in (1, -1):
            c = box(x - 2.8, x + 2.8, y - 1.6, y + 6, GUN_Z_LOW - 2.8, GUN_Z_LOW + 2.8) + K.cyl_y(2.1, 7.0, x, GUN_Z_LOW, y0=y - 6.9)
            cuts.append(c if sg > 0 else mirror_y(c))
    for y, z in JOINT_DOWELS:
        cuts.append(LB.diamond_x(1.5, XJ - 3.2, XJ + 3.2, y, z))
    for x, y in HOUSE_DOWELS["C1"] + HOUSE_DOWELS["C2"]:
        cuts.append(Manifold.cylinder(4, K.DOWEL_HOLE, K.DOWEL_HOLE, 32).translate((x, y, ZD - 3.2)))
    return h - U(cuts)


def hull_parts():
    h = hull_full()
    return h ^ box(-20, XJ, -60, 60, -5, 60), h ^ box(XJ, 260, -60, 60, -5, 60)


# ---------------------------------------------------------------- C Aufbauten
def house(x0, x1, z0, z1, solid_to=None, wins=(), front=None, dowels=()):
    """Aufbau: Wanne, kopfüber gedruckt. front: 'v' = Schott an x0, 'h' = Schott an x1 (Tür + Fenster)."""
    rng = box(x0, x1, -60, 60, z0 - 1, z1 + 1)
    h = hull(z0, z1) ^ rng
    cx0 = solid_to if solid_to else x0 + 2.4
    cav = Manifold.extrude(outline(z1, -2.6), z1 - 2.0 - z0 + 1).translate((0, 0, z0 - 1)) ^ box(cx0, x1 - 2.4, -60, 60, z0 - 2, z1)
    h = h - cav
    core = Manifold.extrude(outline(z1, -0.9), z1 - z0 + 4).translate((0, 0, z0 - 2))
    skin = hull(z0 - 0.0, z1, False, 1.0) - core
    for x, w, a, b in wins:                         # Fenster mit Sprossenkreuz, 0.9 mm vertieft
        win = box(x - w / 2, x + w / 2, -60, 60, a, b) - box(x - 0.4, x + 0.4, -60, 60, a, b) - box(x - w, x + w, -60, 60, (a + b) / 2 - 0.4, (a + b) / 2 + 0.4)
        h = h - (win ^ skin)
    if front:
        xf, d = (x0, 0.8) if front == "v" else (x1, -0.8)
        xa, xb = sorted((xf - np.sign(d), xf + d))
        dz0, dz1 = z0 + DT, z1 - 2.6
        door = box(xa, xb, -3.4, 3.4, dz0, dz1) - box(xa, xb, -2.4, 2.4, dz0, dz1 - 1.0)
        door = door + U([box(xa, xb, y - 0.25, y + 0.25, dz0, dz1 - 1.0) for y in (-0.8, 0.8)])
        h = h - door
    for x, y in dowels:
        h = h + (Manifold.cylinder(z1 - z0 - 0.5, 3.0, 3.0, 40).translate((x, y, z0)))
        h = h - Manifold.cylinder(4.2, K.DOWEL_HOLE, K.DOWEL_HOLE, 32).translate((x, y, z0 - 1))
    return h


def forecastle():
    h = house(*FC, solid_to=14.0, front="h", dowels=HOUSE_DOWELS["C1"], wins=[(40, 4.4, 34, 38.4)])
    return h - mast_hole("Fock", 20, 60) - spr_hole()


def quarterhouse():
    h = house(*QD, front="v", dowels=HOUSE_DOWELS["C2"], wins=[(x, 5.0, 34, 40) for x in (131, 157, 167, 177)])
    for x, y in POOP_DOWELS:
        h = h + (Manifold.cylinder(6, 3.0, 3.0, 40).translate((x, y, QD[3] - 6.5)))
        h = h - Manifold.cylinder(4, K.DOWEL_HOLE, K.DOWEL_HOLE, 32).translate((x, y, QD[3] - 3.2))
    return h - mast_hole("Besan", 20, 60)


def poop():
    h = house(*PP, front="v", dowels=POOP_DOWELS, wins=[(x, 4.6, 47.4, 53) for x in (161, 171, 181)])
    for x, y in LANTERNS:
        h = h - Manifold.cylinder(6, 1.2, 1.2, 32).translate((x, y, 54.0))
    return h


def skull(h):
    """Totenkopf mit gekreuzten Knochen als 2D-Form, Gesamthöhe ~h, Mitte (0, 0)"""
    s = h / 24.0
    c = lambda r, x, y, k=40: CrossSection.circle(r, k).translate((x, y))
    bones = CrossSection()
    for a in (32, -32):
        b = CrossSection.square((25, 2.6), True) + c(2.0, 12.5, 1.5) + c(2.0, 12.5, -1.5) + c(2.0, -12.5, 1.5) + c(2.0, -12.5, -1.5)
        bones = bones + b.rotate(a).translate((0, -4.0))
    head = c(7.6, 0, 4.4, 64) + CrossSection.square((9.0, 7.0), True).translate((0, -3.4))
    bones = bones - head.offset(1.3, JoinType.Round)
    head = head - c(2.3, -3.1, 3.6) - c(2.3, 3.1, 3.6) - poly([(-1.3, -1.0), (1.3, -1.0), (0, 1.4)])
    for x in (-2.0, 0, 2.0):
        head = head - CrossSection.square((0.9, 3.4), True).translate((x, -5.4))
    return (bones + head).scale((s, s))


def transom():
    """Heckspiegel, flach gedruckt (Außenseite oben); lokal wie eingebaut"""
    zs = np.linspace(25.0, PP[3], 24)
    r = [(half(XE - 0.01, z), z) for z in zs]
    top = [(19.4, 60.0), (20.2, 63.0), (16.0, 64.0), (13.0, 67.0), (8.0, 68.0), (5.0, 71.5), (0, 73.0)]
    pts = r + top + [(-y, z) for y, z in (r + top[:-1])[::-1]]
    t = plate_yz(pts, XE + 0.05, 2.0)
    xo = XE + 2.05
    for z0, z1, ys in ((47.5, 54.5, (-13.5, -6.75, 0, 6.75, 13.5)), (33.5, 40.5, (-11.5, -4, 4, 11.5))):
        for y in ys:
            w = box(xo - 0.8, xo + 1, y - 2.4, y + 2.4, z0, z1)
            t = t - (w - box(xo - 1, xo + 1, y - 0.4, y + 0.4, z0, z1) - box(xo - 1, xo + 1, y - 3, y + 3, (z0 + z1) / 2 - 0.4, (z0 + z1) / 2 + 0.4))
    for z in (30.0, 44.0, 57.4):                   # Zierleisten
        hw = half(XE - 0.01, z)
        t = t + box(xo - 0.1, xo + 0.8, -hw, hw, z - 0.8, z + 0.8)
    sk = Manifold.extrude(skull(11.0), 0.9).transform([[0, 0, 1, xo - 0.1], [1, 0, 0, 0], [0, 1, 0, 64.6]])
    return t + sk


def channel(name):
    """Rüste (rechts): Leiste außen an der Bordwand, trägt die Wanten"""
    s = SHROUDS[name]
    x0, x1 = s["x"]
    z1 = s["z"]
    b = max(half(x, z1) for x in (x0, x1))
    pl = [(x0 - 1.5, 5)] + [(x, half(x, z1 - 1) + CH_W) for x in np.linspace(x0 - 1.5, x1 + 1.5, 9)] + [(x1 + 1.5, 5)]
    c = Manifold.extrude(poly(pl), 2.0).translate((0, 0, z1 - 2.0))
    c = c - Manifold.extrude(outline(z1 - 1, 0.1), 6).translate((0, 0, z1 - 4)) - Manifold.extrude(outline(z1 - 2, 0.1), 6).translate((0, 0, z1 - 4))
    # Nut für die Wanten-Unterkante
    (ax, ay), (bx, by) = shroud_base(name)
    n = LineString([(ax - 0.3, ay), (bx + 0.3, by)]).buffer(1.0, cap_style=2)
    return c - Manifold.extrude(poly([tuple(p) for p in list(n.exterior.coords)[:-1]]), 2).translate((0, 0, z1 - 0.6))


def shroud_base(name):
    s = SHROUDS[name]
    x0, x1 = s["x"]
    off = 3.0
    return (x0, half(x0, s["z"]) + off), (x1, half(x1, s["z"]) + off)


def shroud(name):
    """Want lokal flach: u entlang Unterkante, v nach oben; dazu Einbau-Matrix"""
    s = SHROUDS[name]
    mx, _, zt, _ = MASTS[name]
    A = np.array([*shroud_base(name)[0], s["z"] - 0.5])
    B = np.array([*shroud_base(name)[1], s["z"] - 0.5])
    top = np.array([mx + 0.2, DL / 2 + 0.15, zt - 4.0])           # Innenseite liegt am Mast an
    eu = (B - A) / np.linalg.norm(B - A)
    ev = (top - A) - eu * np.dot(top - A, eu)
    H = np.linalg.norm(ev); ev /= H
    ew = np.cross(eu, ev)
    if ew[1] < 0:
        ew = -ew
    L = np.linalg.norm(B - A)
    ut = np.dot(top - A, eu)
    g = []
    n = s["n"]
    for k in range(n):
        f = k / (n - 1)
        g.append(LineString([(f * L, 0), (ut - 1.2 + 2.6 * f, H)]).buffer(0.6, cap_style=2))
    hullp = Polygon([(-0.6, 0), (L + 0.6, 0), (ut + 1.8, H), (ut - 1.8, H)])
    for v in np.arange(5.5, H - 6, 5.0):
        g.append(LineString([(-30, v), (L + 30, v)]).buffer(0.5, cap_style=2).intersection(hullp))
    g.append(Polygon([(-0.6, 0), (L + 0.6, 0), (L + 0.6, 1.8), (-0.6, 1.8)]))
    g.append(Polygon([(ut - 1.8, H - 5), (ut + 1.8, H - 5), (ut + 1.8, H + 1), (ut - 1.8, H + 1)]))
    m = shp(unary_union(g), 1.2)
    M = np.column_stack([eu, ev, ew, A])
    return m, M


def shp(g, h):
    """shapely-Fläche (mit Löchern) -> Körper"""
    polys = [g] if g.geom_type == "Polygon" else [q for q in g.geoms if q.geom_type == "Polygon"]
    cs = CrossSection()
    for q in polys:
        c = poly([tuple(p)[:2] for p in list(q.exterior.coords)[:-1]])
        for i in q.interiors:
            c = c - poly([tuple(p)[:2] for p in list(i.coords)[:-1]])
        cs = cs + c
    return Manifold.extrude(cs, h)


def placed_shroud(name, side):
    m, M = shroud(name)
    m = m.transform(M.tolist())
    return m if side > 0 else mirror_y(m)


def flat_cut(m, r):
    """liegend gedruckter Drehkörper (Achse x): unten bei z = -r abflachen"""
    return m ^ box(-200, 200, -50, 50, -r, 50)


def rev_x(prof):
    """Profil (r, Länge) -> Drehkörper um x"""
    return Manifold.revolve(poly(prof), 40).rotate((0, 90, 0))


def lantern():
    """Hecklaterne, Achse x (Zapfen bei x = 0..3), liegend gedruckt"""
    p = [(0, 0), (1.0, 0), (1.0, 5), (1.3, 6.5), (1.3, 7.5), (3.0, 9.2), (2.6, 9.6), (2.6, 13.4), (3.2, 13.8), (1.0, 16.2), (1.0, 17.5), (0, 17.5)]
    l = rev_x(p) - U([box(9.9, 13.1, -0.6, 0.6, 2.1, 9).rotate((a, 0, 0)) for a in (-60, 0, 60)])
    return flat_cut(l, 0.75) + (flat_cut(rev_x([(0, 7), (1.2, 7), (3.0, 9.2), (2.6, 13.6), (1.0, 16.2), (0, 16.2)]), 0.75))


# ---------------------------------------------------------------- B Decks, Bordwände, Treppen
def deck(x0, x1, z, holes=()):
    d = Manifold.extrude(inner_line(z).offset(-CL, JoinType.Miter), DT).translate((0, 0, z)) ^ box(x0, x1, -60, 60, z - 1, z + 9)
    for y in np.arange(-26, 26.1, 2.6):            # Plankenfugen
        d = d - box(x0 - 1, x1 + 1, y - 0.22, y + 0.22, z + DT - 0.4, z + DT + 1)
    k = 0
    for i, y in enumerate(np.arange(-26, 26.1, 2.6)):
        for x in np.arange(x0 + 7 + 9 * (i % 3), x1 - 3, 27):
            d = d - box(x - 0.2, x + 0.2, y, y + 2.6, z + DT - 0.4, z + DT + 1)
    for h in holes:
        d = d - h
    return d


def inner_line(z):
    """Innenkante der Bordwand, die auf Höhe z beginnt"""
    zt = {30.0: WAIST_TOP, 42.0: RAIL["vorn"][1], 44.0: RAIL["achter"][1], 57.0: RAIL["kajuete"][1]}[z]
    return outline(zt, -WALL)


def side_wall(x0, x1, z0, z1, side, posts=True, ports=()):
    w = hull(z0, z1, planks=not posts) - Manifold.extrude(inner_line(z0), 40).translate((0, 0, z0 - 10))
    w = w ^ box(x0, x1, *((BMIN + 0.6, 60) if side > 0 else (-60, -BMIN - 0.6)), z0 - 1, z1 + 1)
    if posts:                                       # Reling: Durchbrüche zwischen Pfosten
        n = int((x1 - x0) // 4.4)
        if x0 < 5:                                  # Bug: Durchbrüche erst ab x = 10 (davor läuft die Wand quer)
            xs = np.arange(10.0, x1 - 2.6, 4.4)
        else:
            xs = x0 + (x1 - x0) * (np.arange(n) + 0.5) / n
        for x in xs[xs < XE - 4]:                   # Heckwand der Kajütreling bleibt geschlossen (keine lange Brücke)
            w = w - box(x - 1.4, x + 1.4, -60, 60, z0 + DT + 0.4, z1 - 1.2)
    for x in ports:
        w = w - box(x - 2.6, x + 2.6, -60, 60, z0 + 2.9, z0 + 8.0)
    return w


def balustrade():
    """Querreling 19 mm (liegend gedruckt), lokal: y quer, z hoch"""
    b = plate_yz([(-9.5, 0), (9.5, 0), (9.5, 5.0), (-9.5, 5.0)], 0, 1.6)
    for y in np.linspace(-7.6, 7.6, 5):
        b = b - box(-1, 3, y - 1.3, y + 1.3, 1.1, 3.8)
    return b


def stair(rise, n):
    """Treppe: steigt in +x, Breite 8 (y 0..8)"""
    run = 2.5
    s = U([box(k * run, n * run, 0, 7.8, 0, rise * (k + 1) / (n + 1)) for k in range(n)])
    return s


def grating():
    g = box(-7, 7, -7, 7, 0, 2.0)
    for x in np.arange(-4.8, 4.9, 2.4):
        for y in np.arange(-4.8, 4.9, 2.4):
            g = g - box(x - 0.7, x + 0.7, y - 0.7, y + 0.7, 0.8, 3)
    return g


def ladder():
    l = box(0, 1.4, -3.2, -2.0, 0, 13) + box(0, 1.4, 2.0, 3.2, 0, 13)
    return l + U([box(0, 1.2, -2.2, 2.2, z, z + 1.0) for z in (1.6, 4.2, 6.8, 9.4, 11.6)])


# ---------------------------------------------------------------- D Masten, Rahen, Bugspriet
def yard_pos(nr):
    """x-Mitte der Rah"""
    mast, z, w, h, sag, up = SAILS[nr]
    mx = MASTS[mast][0]
    back = mx + USH - DU / 2 + NOTCH[1] if up else mx - DL / 2 + NOTCH[0]
    return back - YS / 2, z


def mast_cuts(name, up):
    return [yard_pos(nr) for nr, s in SAILS.items() if s[0] == name and s[5] == up]


def tenon(x, z0, z1):
    return box(x - 1.2, x + DL / 2, -1.5, 1.5, z0, z1)


def mast_low(name):
    x, z0, zt, _ = MASTS[name]
    m = Manifold.extrude(octagon(DL), zt - z0).translate((x, 0, z0)) + tenon(x, zt - 0.01, zt + TENON)
    for xc, z in mast_cuts(name, 0):
        m = m - box(x - 9, xc + YS / 2, -9, 9, z - YS / 2 - 0.1, z + YS / 2 + 0.1)
    if name == "Besan":
        m = m - box(x + DL / 2 - 1.2, x + 9, -0.8, 0.8, BESAN_Z[0] - 0.2, zt + 9)
    return m


def mast_up(name):
    x, _, zt, z1 = MASTS[name]
    zs = zt + NEST_H
    m = Manifold.extrude(octagon(DU), z1 - zs).translate((x + USH, 0, zs)) + tenon(x, zs - TENON, zs + 0.01)
    for xc, z in mast_cuts(name, 1):
        m = m - box(x - 9, xc + YS / 2, -9, 9, z - YS / 2 - 0.1, z + YS / 2 + 0.1)
    return m - box(x - 9, x + 9, -0.68, 0.68, z1 - FLAG_IN, z1 + 1)


def nest():
    p = [(0, 0), (4.6, 0), (4.6, 2.2), (8.8, 6.4), (8.8, 11.0), (7.4, 11.0), (7.4, NEST_H), (0, NEST_H)]
    n = Manifold.revolve(poly(p), 64) - box(-1.35, DL / 2 + 0.15, -1.65, 1.65, -1, NEST_H + 1)
    for a in range(0, 180, 30):
        n = n - box(-1.0, 1.0, -12, 12, 9.0, 12).rotate((0, 0, a + 15))
    return n


def yard(w):
    """Rah lokal: Länge y, Rückseite bei x = +2, Nut für das Segel unten"""
    L = w / 2 + 4.0
    r, c = YS / 2, 1.1
    y = plate_xz([(r, -r + 0.6), (r, r - 0.6), (r - 0.6, r), (-r + c, r), (-r, r - c), (-r, -r + c), (-r + c, -r), (r - 0.6, -r)], -L, 2 * L)
    tap = Manifold.extrude(poly([(r + 1, -L), (r + 1, L), (0.2, L), (-r, L - 12), (-r, -L + 12), (0.2, -L)]), 20).translate((0, 0, -10))
    y = y ^ tap
    return y - box(-SAIL_T / 2 - 0.1, SAIL_T / 2 + 0.1, -w / 2 - 0.2, w / 2 + 0.2, -9, -r + 1.4)


def bowsprit():
    b = bar_x(octagon(SPR[3]), *SPR_L)
    b = b - box(18.0, 90, -0.8, 0.8, SPR[3] / 2 - 1.2, 9)      # Nut fürs Stagsegel
    return b


# ---------------------------------------------------------------- E Segel, Flaggen
def sail(nr):
    """Rahsegel lokal: Oberkante z = 0 (Rah-Mitte unten), Bauch nach -x"""
    _, _, w, h, sag, _ = SAILS[nr]
    R = (h * h / 4 + sag * sag) / (2 * sag)
    a0 = np.arcsin(h / 2 / R)
    arc = [(R - sag - R * np.cos(a) - 0.0, -h / 2 - R * np.sin(a)) for a in np.linspace(-a0, a0, 28)]
    ln = [(0, 1.2), (0, 0.1)] + [(x, z - 0.3) for x, z in arc]
    prof = lambda t: [tuple(p) for p in list(LineString(ln).buffer(t / 2, cap_style=2, join_style=1).exterior.coords)[:-1]]
    s = plate_xz(prof(SAIL_T), -w / 2, w)
    front = plate_xz(prof(SAIL_T), -w / 2, w).translate((-0.5, 0, 0)) ^ box(-50, 50, -60, 60, -h - 5, -1.0)
    rel = [box(-50, 50, y - 0.45, y + 0.45, -h - 5, 0) for y in np.linspace(-w / 2, w / 2, int(round(w / 9)) + 1)[1:-1]]     # Nähte
    if nr in ("E3", "E4"):
        sz = 31.0 if nr == "E3" else 23.0
        sk = lambda o: Manifold.extrude(skull(sz).offset(o, JoinType.Round) if o else skull(sz), 40).transform([[0, 0, 1, -30], [1, 0, 0, 0], [0, 1, 0, -h * 0.45]])
        hullc = Manifold.extrude(skull(sz).hull(), 40).transform([[0, 0, 1, -30], [1, 0, 0, 0], [0, 1, 0, -h * 0.45]])
        rel = [U(rel) - hullc, sk(0)]
    s = s + (front ^ U(rel))
    foot = Manifold.cylinder(80, 1, 1, 64).rotate((0, 90, 0)).scale((1, w * 0.42, 4.0)).translate((-40, 0, -h - 0.6))
    return s - foot


def sail_placed(nr):
    x, z = yard_pos(nr)
    return sail(nr).translate((x, 0, z - YS / 2))


BESAN_Z = (72.0, 98.0)


def spanker():
    """Besansegel (Platte x-z) mit angeformter Gaffel und Baum"""
    x = MASTS["Besan"][0] + DL / 2 - 1.0
    z0, z1 = BESAN_Z
    pts = [(x, z0), (x, z1), (x + 34, z1 + 14), (x + 44, z0 + 4)]
    s = plate_xz(pts, -0.7, 1.4)
    lx = lambda p, q, w, t: shp(LineString([p, q]).buffer(w / 2, cap_style=1), t).rotate((90, 0, 0)).translate((0, 0.7, 0))
    # Spieren: 2.6 mm stark, Unterseite bündig mit dem Segel (liegt flach auf dem Bett)
    for p, q in (((x + 2.4, z0 + 0.6), (x + 46, z0 + 4.4)), ((x + 2.4, z1 - 0.2), (x + 36, z1 + 13.8))):
        s = s + lx(p, q, 2.6, 2.6)
    for f in (0.25, 0.5, 0.75):
        s = s + (lx((x + 44 * f, z0 - 5), (x + 34 * f, z1 + 14), 0.9, 1.9) ^ plate_xz(pts, -5, 10))
    return s


def spr_pt(l, dz):
    x, z, a, d = SPR
    a = np.radians(a)
    return (x - np.cos(a) * l + np.sin(a) * dz, z + np.sin(a) * l + np.cos(a) * dz)


def jib():
    """Stagsegel mit angeformtem Vorstag: unten in der Nut des Bugspriets, oben am Fockmast"""
    g0 = SPR[3] / 2 - 1.0
    p1, p2 = spr_pt(63.0, g0), spr_pt(30.0, g0)
    mx, _, _, _ = MASTS["Fock"]
    pm = (mx + USH - DU / 2 - 0.1, 154.0)
    d = np.array(pm) - np.array(p1); f = (12.0 - p1[0]) / d[0]
    p4 = tuple(np.array(p1) + f * d)
    sailp = Polygon([p1, p2, (9.0, 86.0), p4])
    n = np.array([-d[1], d[0]]) / np.linalg.norm(d)
    stay = LineString([p1, pm]).buffer(1.1, cap_style=2)
    stay = stay.intersection(Polygon([(-100, 0), (pm[0], 0), (pm[0], 300), (-100, 300)]))
    clipb = Polygon([p1, p2, spr_pt(30, 200), spr_pt(63, 200)])
    m = shp(unary_union([sailp, stay]).buffer(0).intersection(Polygon([p1, spr_pt(-40, g0), spr_pt(-40, 200), spr_pt(80, 200), spr_pt(80, g0)])), 1.4)
    ribs = []
    for k in (0.25, 0.5, 0.75):
        a = np.array(p1) * (1 - k) + np.array(p4) * k
        b = np.array(p2) * (1 - k) + np.array((9.0, 86.0)) * k
        ribs.append(LineString([a, b]).buffer(0.45, cap_style=2))
    ribs.append(stay.intersection(LineString([spr_pt(63, 3.4), spr_pt(-40, 3.4)]).buffer(200, single_sided=True)))
    rb = unary_union(ribs).intersection(unary_union([sailp, stay]))
    m = m + shp(rb, 1.9)
    return m.rotate((90, 0, 0)).translate((0, 0.7, 0))


FLAG_IN = 9.0


def flag(name, big):
    x, _, _, z1 = MASTS[name]
    xm = x + USH
    zc = z1 - FLAG_IN / 2
    tab = Polygon([(xm - DU / 2 - 0.5, zc - 4.4), (xm + DU / 2 - 0.3, zc - 4.4), (xm + DU / 2 - 0.3, zc + 4.4), (xm - DU / 2 - 0.5, zc + 4.4)])
    xf = xm - DU / 2 - 0.2
    if big:
        t = np.linspace(0, 1, 30)
        up = [(xf - 30 * k, zc + 9.0 + 1.4 * np.sin(6.3 * k)) for k in t]
        lo = [(xf - 30 * k, zc - 9.0 + 1.4 * np.sin(6.3 * k)) for k in t]
        body_ = Polygon(up + lo[::-1])
    else:
        body_ = Polygon([(xf, zc + 5.0), (xf - 26, zc + 2.6), (xf - 19, zc), (xf - 26, zc - 2.6), (xf, zc - 5.0)])
    f = shp(unary_union([tab, body_]), 1.2)
    if big:
        f = f + Manifold.extrude(skull(14.0), 0.7).translate((xf - 15, zc + 0.0, 1.19))
    return f.rotate((90, 0, 0)).translate((0, 0.6, 0))


# ---------------------------------------------------------------- F Kanonen, Anker
def gun():
    """Kanonenrohr, Achse x: Traube bei 0, Mündung bei GUN_L; unten flach"""
    p = [(0, 0), (1.0, 0), (1.0, 0.8), (1.9, 1.3), (1.9, 4.2), (1.65, 4.5), (1.65, 8.0), (1.4, 8.3), (1.3, 11.4), (1.7, 11.9), (1.7, GUN_L), (0, GUN_L)]
    g = rev_x(p) - rev_x([(0, GUN_L - 1.5), (0.8, GUN_L - 1.5), (0.8, GUN_L + 1), (0, GUN_L + 1)])
    return flat_cut(g, 1.15)


GUN_AX = 4.2          # Rohrachse über Deck


def carriage():
    """Lafette: Länge x (0..8), Breite y ±2.6"""
    c = box(0, 8, -2.0, 2.0, 0, 3.8) - box(-1, 2.6, -3, 3, 3.0, 5)
    for x in (1.7, 6.3):
        w = Manifold.cylinder(5.6, 1.5, 1.5, 32).rotate((90, 0, 0)).translate((x, 2.8, 1.2)) ^ box(-5, 20, -9, 9, 0, 9)
        c = c + w
    # Rohrbett: Trapez, passend zum abgeflachten Rohr
    bed = Manifold.extrude(poly([(-1.3, GUN_AX - 1.2), (1.3, GUN_AX - 1.2), (2.05, GUN_AX), (2.05, 9), (-2.05, 9), (-2.05, GUN_AX)]), 20).transform([[0, 0, 1, -5], [1, 0, 0, 0], [0, 1, 0, 0]])
    return c - bed


def gun_top_set(x, side):
    """(Rohr, Lafette) an der Bordwand, Mündung nach außen (+y)"""
    zd = ZD + DT
    y0 = half(x, 35) + 3.2 - GUN_L
    R = [[0, -1, 0, x], [1, 0, 0, y0], [0, 0, 1, zd + GUN_AX]]
    g = gun().transform(R)
    c = carriage().transform([[0, -1, 0, x], [1, 0, 0, y0 - 0.5], [0, 0, 1, zd]])
    return (g, c) if side > 0 else (mirror_y(g), mirror_y(c))


def gun_low(x, side):
    y = gun_low_y(x)
    g = gun().transform([[0, -1, 0, x], [1, 0, 0, y - 6.8], [0, 0, 1, GUN_Z_LOW]])
    return g if side > 0 else mirror_y(g)


def anchor():
    g = [LineString([(0, 0), (0, 13)]).buffer(0.8), LineString([(-3.2, 10.8), (3.2, 10.8)]).buffer(0.7),
         LineString([(6 * np.cos(a), 6 + 6 * np.sin(a)) for a in np.radians(np.linspace(200, 340, 20))]).buffer(0.9),
         Polygon([(-7.8, 3.2), (-5.6, 7.0), (-3.8, 3.4)]), Polygon([(7.8, 3.2), (5.6, 7.0), (3.8, 3.4)]),
         LineString([(1.7 * np.cos(a), 14.6 + 1.7 * np.sin(a)) for a in np.linspace(0, 6.2832, 24)]).buffer(0.6)]
    return shp(unary_union(g), 1.8)


def anchor_placed(side):
    x, z = 19.0, 27.6
    y = half(x, 36)
    s = (half(x + 3, 36) - half(x - 3, 36)) / 6
    a = np.arctan(s)
    eu = np.array([np.cos(a), np.sin(a), 0]); ew = np.array([-np.sin(a), np.cos(a), 0])
    o = np.array([x, y, z]) + ew * 0.2
    m = anchor().transform(np.column_stack([eu, [0, 0, 1], ew, o]).tolist())
    return m if side > 0 else mirror_y(m)


# ---------------------------------------------------------------- G Crew, Ladung, Ständer
def pirate(captain=False):
    """stehende Figur ca. 12 mm, Blick nach -x"""
    b = Manifold.cylinder(0.8, 2.6, 2.6, 40)                                                   # Standscheibe
    legs = box(-0.9, 0.9, -1.6, -0.3, 0.5, 4.2) + box(-0.9, 0.9, 0.3, 1.6, 0.5, 4.2) + box(-0.9, 0.9, -0.4, 0.4, 2.8, 4.2)
    torso = Manifold.hull(box(-1.1, 1.1, -1.7, 1.7, 4.0, 4.5) + box(-1.2, 1.2, -2.1, 2.1, 7.0, 8.0))
    arms = Manifold.hull(box(-0.8, 0.8, -2.6, -1.5, 7.2, 8.0) + box(-1.0, 0.6, -2.9, -1.7, 4.4, 4.6)) \
        + Manifold.hull(box(-0.8, 0.8, 1.5, 2.6, 7.2, 8.0) + box(-1.0, 0.6, 1.7, 2.9, 4.4, 4.6))
    head = Manifold.sphere(1.6, 40).translate((0, 0, 9.4)) + Manifold.cylinder(1.5, 1.1, 1.1, 24).translate((0, 0, 7.6))
    m = b + legs + torso + arms + head
    if captain:                                                                                # Dreispitz + Mantel
        hat = Manifold.hull(Manifold.cylinder(0.3, 1.4, 1.4, 24).translate((0, 0, 9.6)) + box(-1.7, 1.7, -2.9, 2.9, 10.9, 11.1)) \
            + Manifold.hull(box(-1.2, 1.2, -2.9, 2.9, 11.0, 11.2) + box(-0.6, 0.6, -1.0, 1.0, 12.6, 12.8))
        coat = Manifold.hull(box(-1.0, 1.5, -2.2, 2.2, 1.6, 1.8) + box(-1.0, 1.2, -1.7, 1.7, 5.0, 5.2)) + box(-0.9, 1.4, -2.0, 2.0, 0.5, 1.8)
        return m + hat + coat
    return m + (Manifold.sphere(1.75, 40).translate((0, 0, 9.5)) ^ box(-5, 5, -5, 5, 9.7, 20)) \
        + Manifold.hull(box(0.9, 1.6, -0.5, 0.5, 9.7, 10.6) + box(0.8, 2.3, -0.5, 0.5, 10.2, 10.6))   # Kopftuch mit Knoten


def barrel():
    b = Manifold.revolve(poly([(0, 0), (2.1, 0), (2.7, 2.6), (2.7, 3.4), (2.1, 6.0), (1.7, 6.0), (1.7, 5.5), (0, 5.5)]), 48)
    for z in (1.4, 4.6):
        b = b + Manifold.revolve(poly([(1.5, z - 0.6), (2.45, z - 0.5), (2.85, z), (2.45, z + 0.5), (1.5, z + 0.6)]), 48)
    return b


def chest():
    c = box(-2.8, 2.8, -4.2, 4.2, 0, 3.4)
    lid = K.cyl_y(2.8, 8.4, 0, 3.4) ^ box(-9, 9, -9, 9, 3.6, 9)
    c = c + box(-2.4, 2.4, -3.8, 3.8, 3.3, 3.7) + lid
    for y in (-2.6, 2.6):
        c = c + (K.cyl_y(3.2, 1.0, 0, 3.4).translate((0, y, 0)) ^ box(-9, 9, -9, 9, 3.6, 9)) + box(-3.2, 3.2, y - 0.5, y + 0.5, 0, 3.3)
    return c + box(-3.4, -2, -0.8, 0.8, 1.8, 3.4)


def boat():
    def ol(s, z):
        u = np.linspace(0, 1, 30)
        y = 5.2 * np.minimum(1, (1 - (1 - np.clip(u / 0.55, 0, 1)) ** 2.2)) * (1 - 0.35 * np.clip((u - 0.6) / 0.4, 0, 1) ** 2)
        x = -12 + 24 * u
        return poly([(a, b) for a, b in zip(x, np.maximum(y, 0.4))] + [(a, -b) for a, b in zip(x[::-1], np.maximum(y, 0.4)[::-1])]).offset(s, JoinType.Round)
    lay = [Manifold.extrude(ol(-2.4 + 2.4 * np.sqrt(k / 9), 0), 0.61).translate((0, 0, 0.6 * k)) for k in range(10)]
    b = U(lay) - U([Manifold.extrude(ol(-3.7 + 2.4 * np.sqrt(k / 9), 0), 0.62).translate((0, 0, 0.6 * k)) for k in range(2, 11)])
    return b + ((box(-3.6, -1.8, -6, 6, 3.6, 4.8) + box(4.0, 5.8, -6, 6, 3.6, 4.8)) ^ Manifold.extrude(ol(-0.4, 0), 9))


def oar():
    return shp(unary_union([LineString([(0, 0), (11, 0)]).buffer(0.6), Polygon([(10, -0.6), (11.5, -1.2), (14.5, -1.2), (14.5, 1.2), (11.5, 1.2), (10, 0.6)])]), 1.2)


def capstan():
    c = Manifold.revolve(poly([(0, 0), (3.4, 0), (3.4, 0.8), (2.3, 1.8), (2.0, 4.0), (3.4, 5.4), (3.4, 7.0), (0, 7.0)]), 48)
    for a in range(0, 180, 45):
        c = c - box(-0.5, 0.5, -9, 9, 6.2, 9).rotate((0, 0, a))
    return c


def wheel():
    """Steuerrad flach (Achse z)"""
    w = Manifold.cylinder(1.4, 4.2, 4.2, 64) - Manifold.cylinder(4, 3.1, 3.1, 64).translate((0, 0, -1)) + Manifold.cylinder(1.4, 1.2, 1.2, 32)
    return w + U([box(-0.45, 0.45, 0, 5.8, 0, 1.4).rotate((0, 0, a)) for a in range(0, 360, 45)])


def wheel_stand():
    return box(0, 3.0, -2.6, 2.6, 0, 1.2) + box(0.3, 2.7, -1.6, 1.6, 1.0, 7.6)


def crate():
    c = box(-2.8, 2.8, -2.8, 2.8, 0, 5.2)
    for y in (-1.0, 1.0):
        c = c - box(-2.2, 2.2, y - 0.2, y + 0.2, 4.8, 6) - box(-9, 9, y - 0.2, y + 0.2, 0.9, 4.3).__xor__(box(-9, 9, -9, 9, 0, 9) - box(-2.4, 2.4, -9, 9, 0, 9))
    return c


def cradle(x):
    """Stützplatte (y-z) mit Rumpf-Ausschnitt und 2 Zapfen in den Fuß"""
    ztop = 11.0
    hw = half(x, ztop) + 5.0
    c = plate_yz([(-20, BASE_Z + 4.0), (20, BASE_Z + 4.0), (hw, ztop), (-hw, ztop)], x - 1.5, 3.0)
    c = c - hull(0, ZD, False, 0.2) - box(x - 3, x + 3, -3.0, 3.0, -0.25, 2)
    for y in (-12.0, 12.0):
        c = c + box(x - 1.5, x + 1.5, y - 4, y + 4, BASE_Z + 1.0, BASE_Z + 4.1)
    return c


def base():
    cx = sum(CRADLES) / 2
    rr = lambda w, h, r: CrossSection.square((w, h), True).offset(-r, JoinType.Round).offset(r, JoinType.Round)
    b = Manifold.extrude(rr(142, 56, 10), 4.0) - Manifold.extrude(rr(135, 49, 7), 2).translate((0, 0, 3.4))
    b = b + Manifold.extrude(rr(135.2, 49.2, 7), 3.4)
    b = b + K.text_relief("PRINTER BROTHERS", 6.4, 0, -10.0, 3.39, bold=True) + K.text_relief("PIRATENSCHIFF", 6.4, 0, 10.0, 3.39, bold=True)
    b = b.translate((cx, 0, BASE_Z))
    for x in CRADLES:
        for y in (-12.0, 12.0):
            b = b - box(x - 1.65, x + 1.65, y - 4.15, y + 4.15, BASE_Z + 0.8, 0)
        b = b + (box(x - 3, x + 3, -20, 20, BASE_Z + 3.3, BASE_Z + 4.0) - box(x - 1.65, x + 1.65, -4000, 4000, BASE_Z + 3.0, 0)
                 + box(x - 1.7, x + 1.7, -20, 20, BASE_Z + 3.3, BASE_Z + 4.0) - U([box(x - 1.65, x + 1.65, y - 4.15, y + 4.15, -99, 0) for y in (-12, 12)]))
    return b


# ---------------------------------------------------------------- Zusammenbau
def assembled(stand=True):
    P = {}
    P["A1 Rumpf Bug"], P["A2 Rumpf Heck"] = hull_parts()
    P["A3 Vorsteven"], P["A4 Ruder"] = stem(), rudder()
    P["C1 Vorschiff"], P["C2 Achterschiff"], P["C3 Kajüte"], P["C4 Heckspiegel"] = forecastle(), quarterhouse(), poop(), transom()
    P["B1 Hauptdeck"] = deck(FC[1] + 0.1, QD[0] - 0.1, ZD, [mast_hole("Groß", 0, 60)])
    P["B2 Vordeck"] = deck(-1, FC[1], FC[3], [mast_hole("Fock", 0, 60), spr_hole()])
    P["B3 Achterdeck"] = deck(QD[0], PP[0] - 0.1, QD[3], [mast_hole("Besan", 0, 60)])
    P["B4 Kajütdeck"] = deck(PP[0], XE, PP[3], [Manifold.cylinder(6, 1.2, 1.2, 32).translate((x, y, 55)) for x, y in LANTERNS])
    for sg, nm in ((-1, "links"), (1, "rechts")):
        o = 0 if sg < 0 else 1
        P[f"H{1 + o} Bordwand {nm}"] = side_wall(FC[1] + 0.1, QD[0] - 0.1, ZD, WAIST_TOP, sg, False, GUNS_TOP)
        P[f"H{3 + o} Bugreling {nm}"] = side_wall(-1, FC[1], *RAIL["vorn"], sg)
        P[f"H{5 + o} Achterreling {nm}"] = side_wall(QD[0], PP[0] - 0.1, *RAIL["achter"], sg)
        P[f"H{7 + o} Kajütreling {nm}"] = side_wall(PP[0], XE, *RAIL["kajuete"], sg)
        s1, s2 = stair(QD[3] - ZD, 5), stair(FC[3] - ZD, 4)
        y0 = STAIR_Y[0] if sg > 0 else -STAIR_Y[0] - 7.8
        P[f"B6 Treppe achtern {nm}"] = s1.translate((QD[0] - 12.5 - 0.1, y0, ZD + DT))
        P[f"B7 Treppe vorne {nm}"] = s2.rotate((0, 0, 180)).translate((FC[1] + 10.1, y0 + 7.8, ZD + DT))
        for i, m in enumerate(MASTS):
            c = channel(m)
            P[f"C{5 + i} Rüste {m} {nm}"] = c if sg > 0 else mirror_y(c)
            P[f"F{2 + i} Want {m} {nm}"] = placed_shroud(m, sg)
        for x in GUNS_TOP:
            g, c = gun_top_set(x, sg)
            P[f"F1 Rohr Deck {x:.0f} {nm}"], P[f"H9 Lafette {x:.0f} {nm}"] = g, c
        for x in GUNS_LOW:
            P[f"F1 Rohr Rumpf {x:.0f} {nm}"] = gun_low(x, sg)
        P[f"F7 Anker {nm}"] = anchor_placed(sg)
    P["B5 Querreling Vordeck"] = balustrade().translate((FC[1] - 2.0, 0, FC[3] + DT))
    P["B5 Querreling Achterdeck"] = balustrade().translate((QD[0] + 0.4, 0, QD[3] + DT))
    P["B5 Querreling Kajüte"] = balustrade().translate((PP[0] + 0.4, 0, PP[3] + DT))
    P["B8 Grätingluke"] = grating().translate((66.0, 0, ZD + DT))
    P["B9 Leiter"] = ladder().translate((PP[0] - 1.55, -9.5, QD[3] + DT))
    for i, (x, y) in enumerate(LANTERNS):
        P[f"C8 Laterne {i + 1}"] = lantern().rotate((0, -90, 0)).translate((x, y, PP[3] + DT - 4.4))
    P["G13 Steuerstand"] = wheel_stand().translate((130.2, 0, QD[3] + DT))
    for i, m in enumerate(MASTS):
        P[f"D{1 + i} Untermast {m}"], P[f"D{4 + i} Obermast {m}"] = mast_low(m), mast_up(m)
        P[f"D7 Mastkorb {m}"] = nest().translate((MASTS[m][0], 0, MASTS[m][2]))
    P["D8 Bugspriet"] = spr_frame(bowsprit())
    for nr in SAILS:
        x, z = yard_pos(nr)
        P[f"{YARD_NR[nr]} Rah"] = yard(SAILS[nr][2]).translate((x, 0, z))
        P[f"{nr} Segel"] = sail_placed(nr)
    P["E7 Stagsegel"], P["E8 Besansegel"] = jib(), spanker()
    P["F5 Piratenflagge"] = flag("Groß", True)
    P["F6 Wimpel vorne"], P["F6 Wimpel achtern"] = flag("Fock", False), flag("Besan", False)
    zd, zq, zp, zf = ZD + DT, QD[3] + DT, PP[3] + DT, FC[3] + DT
    P["G1 Kapitän"] = pirate(True).translate((158.5, 5.5, zp))
    for i, (x, y, z, r) in enumerate([(134.6, 9.0, zq, 180), (76.0, 9.5, zd, 60), (39.0, -13.0, zf, 0), (121.0, 4.0, zd, 200)]):
        P[f"G2 Pirat {i + 1}"] = pirate().rotate((0, 0, r)).translate((x, y, z))
    for i, (x, y) in enumerate([(116.0, 21.4), (116.0, -21.4), (54.0, 20.9), (54.0, -20.9)]):
        P[f"G3 Fass {i + 1}"] = barrel().translate((x, y, zd))
    P["G4 Schatztruhe"] = chest().translate((172.0, 0, zp))
    P["G5 Beiboot"] = boat().translate((104.2, 0, zd))
    P["G6 Ankerspill"] = capstan().translate((78.2, 0, zd))
    P["G7 Steuerrad"] = wheel().rotate((0, 90, 0)).translate((133.0 + 0.25 - 0.3, 0, zq + 6.0))
    P["G8 Riemen 1"] = oar().translate((97.0, 1.5, zd + 4.85))
    P["G8 Riemen 2"] = oar().translate((97.0, -1.5, zd + 4.85))
    P["G9 Kiste 1"], P["G9 Kiste 2"] = crate().translate((179.0, 11.0, zp)), crate().translate((24.0, 9.5, zf))
    if stand:
        P["G10 Ständer-Fuß"] = base()
        P["G11 Stütze vorne"], P["G12 Stütze hinten"] = cradle(CRADLES[0]), cradle(CRADLES[1])
    return P


# ---------------------------------------------------------------- Gießäste
UP = (180, 0, 0)
T_XZ_L = (90, 0, 0)       # Platte x-z: Rückseite (y max) nach unten
SPARE = 2                 # Ersatz-Passstifte
N_DOWEL = SPARE + len(JOINT_DOWELS) + sum(map(len, HOUSE_DOWELS.values())) + len(POOP_DOWELS)
KINDS = {"A": "rumpf", "B": "decks", "C": "aufbauten", "D": "masten", "E": "segel", "F": "kanonen", "G": "crew-staender", "H": "bordwaende"}
_ASM = {}


def dowel_comb():
    """Passstifte nebeneinander an einer dünnen Leiste (einzeln abknipsen) – so geht keiner verloren"""
    d = U([K.dowel(6.0).rotate((90, 0, 0)).translate((5.0 * k, 0, 0.85)) for k in range(N_DOWEL)])
    y0 = d.bounding_box()[4]
    return d + box(-1.5, 5.0 * (N_DOWEL - 1) + 1.5, y0 + 0.5, y0 + 2.1, 0, 1.4) \
        + U([box(5.0 * k - 0.4, 5.0 * k + 0.4, y0 - 0.3, y0 + 0.7, 0, 0.9) for k in range(N_DOWEL)])


def n_parts(placed):
    return len(placed) + (N_DOWEL - 1 if any(nr == "A5" for _, nr in placed) else 0)


def kit(kind):
    if not _ASM:
        _ASM.update(assembled())
    P = _ASM
    by = lambda nr: [m for n, m in P.items() if n.split()[0] == nr]
    lay = {  # Drehung in Drucklage
        "A1": UP, "A2": UP, "A3": T_XZ_L, "A4": (90, 0, 0), "C1": UP, "C2": UP, "C3": UP, "C4": (0, -90, 0), "C8": (0, 90, 0),
        "B5": (0, 90, 0), "B9": (0, 90, 0), "E7": (-90, 0, 0), "E8": (-90, 0, 0), "F5": (-90, 0, 0), "F6": (-90, 0, 0),
        "G11": (0, 90, 0), "G12": (0, 90, 0), "G7": (0, -90, 0)}
    parts = []
    nums = sorted({n.split()[0] for n in P if n[0] == kind}, key=lambda s: int(s[1:]))
    for nr in nums:
        for m in by(nr):
            if nr in ("D1", "D2", "D3", "D4", "D5", "D6"):
                m = m.rotate((0, 90, 0))                      # Rückseite (+x) nach unten
            elif nr == "D8":
                m = bowsprit()
            elif nr[0] == "D" and int(nr[1:]) >= 9:
                m = m.rotate((0, 90, 0))
            elif nr in SAILS:
                m = m.rotate((90, 0, 0))                      # steht auf der Seitenkante
            elif nr in ("F2", "F3", "F4"):
                m = shroud(list(MASTS)[int(nr[1]) - 2])[0]
            elif nr == "F1":
                m = gun()
            elif nr == "H9":
                m = carriage()
            elif nr == "F7":
                m = anchor()
            elif nr == "C8":
                m = lantern()
            elif nr in lay:
                m = m.rotate(lay[nr])
            parts.append((nr, m))
    if kind == "A":
        parts.append(("A5", dowel_comb()))
    return parts


LABELS = {"A": "A  RUMPF", "B": "B  DECKS", "C": "C  AUFBAU", "D": "D  MASTEN", "E": "E  SEGEL", "F": "F  KANONEN", "G": "G  CREW", "H": "H  BORDWAND"}
SPRUE_TAGS = {}
_PLATES = {}


def build_sprue(kind):
    if kind not in _PLATES:
        LB.kit, LB.LABELS = kit, LABELS                     # gleicher Rahmenbau wie bei der Libelle
        _PLATES[kind] = LB.build_sprue(kind)
        SPRUE_TAGS[kind] = LB.SPRUE_TAGS[kind]
    return _PLATES[kind]


def loose_parts(P):
    """Teile, die nirgends anliegen (Abstand > 0.35 mm zu allen anderen)"""
    names = list(P)
    for n in names:
        g = min(P[n].min_gap(P[o], 3.0) for o in names if o != n)
        if g > 0.35:
            print(f"  !! {n}: schwebt, Abstand {g:.2f} mm")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    print("== Zusammenbau ==")
    P = assembled()
    _ASM.update(P)
    for n, m in P.items():
        k = len([c for c in m.decompose() if c.volume() > 0.01])
        if k != 1:
            print(f"  !! {n}: {k} Körper")
    LB.assembly_check(P)
    loose_parts(P)
    bb = U(P.values()).bounding_box()
    print(f"  Maße: {bb[3] - bb[0]:.0f} lang, {bb[4] - bb[1]:.0f} breit, {bb[5] - bb[2]:.0f} mm hoch")
    if "--nur-modell" in sys.argv:
        return
    total = vol = 0
    for kind, nm in KINDS.items():
        seen = set()
        for nr, m in kit(kind):
            oh = LB.overhangs(m, nr)
            if oh > 5 and nr not in seen:
                print(f"  Überhang {nr}: {oh:.0f} mm²")
            seen.add(nr)
        plate, placed, touch, W, H = build_sprue(kind)
        total += n_parts(placed); vol += plate.volume()
        tm = to_tm(plate)
        name = f"{NAME}_spritzling-{kind}_{nm}"
        print(f"== Spritzling {kind}: {n_parts(placed)} Teile, Rahmen {W:.0f} x {H:.0f} mm ==")
        print(f"  Teile berühren Rahmen/Schilder: {touch:.3f} mm³ | ein zusammenhängender Druck: {len(plate.decompose()) == 1}")
        check(tm, name, (180, 180, 180))
        tm.export(OUT / f"{name}.stl")
    print(f"Teile gesamt: {total}, Volumen {vol / 1000:.0f} cm³")


if __name__ == "__main__":
    main()
