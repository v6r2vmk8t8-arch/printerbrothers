"""Klötzchen-Wandbild „Rakete“ – 3D-Pixelbild im Klemmbaustein-Stil.

20 × 20 Noppen auf einer Grundplatte (160 × 160 mm), Motiv als gestufte Steine
(bis zu 3 Plattenhöhen) für echten 3D-Effekt. 4 Farben (AMS lite):
blau (Weltraum/Grundplatte), weiss, rot, gelb.
Rückseite: 2 Schlüssellöcher für Schrauben (Kopf ≤ 8,5 mm, Schaft ≤ 4 mm).

Ausführen:  python3 3d-druck/src/klotz-wandbild-rakete.py
"""
import sys
sys.path.insert(0, ".claude/skills/stl-designer/scripts")
import numpy as np
import trimesh
from manifold3d import Manifold, CrossSection, JoinType, OpType
from stl_tools import export_parts

# ---------------- Parameter ----------------
RASTER = 8.0          # Noppenabstand (mm)
NOPPE_D = 4.8         # Noppendurchmesser
NOPPE_H = 1.7         # Noppenhöhe
PLATTE = 3.2          # Höhe einer Plattenstufe
BASIS_H = 6.0         # Dicke Grundplatte
FASE = 0.5            # Fase an Stein-Oberkanten (sichtbare Fugen)
ECK_R = 2.0           # Eckenradius Grundplatte
# Schlüsselloch (von der Rückseite)
SL_ABSTAND = 100.0    # Abstand der beiden Schlüssellöcher
SL_Y = 45.0           # Abstand von der Plattenmitte nach oben
SL_KOPF_D = 9.0
SL_SCHAFT_B = 4.6
SL_LAENGE = 10.0
SL_SCHAFT_H = 2.5     # z 0..2,5 schmaler Schlitz
SL_KANAL_H = 2.0      # darüber Kanal für den Schraubenkopf

# Motiv: Zeile 0 = oben.  . = Hintergrund  w = weiss  r = rot  b = blau (Fenster)
# y = gelb (Flamme)  s = weisser Stern (glatte Fliese, ohne Noppe)
MOTIV = [
    "....................",
    "..s.......r......s..",
    ".........rrr........",
    "........rrrrr.......",
    "...s....wwwww.......",
    "........wwwww.......",
    ".......wwbbbww...s..",
    ".......wbbbbbw......",
    ".s.....wwbbbww......",
    ".......wwwwwww......",
    ".......wwrrrww......",
    "......rwwwwwwwr..s..",
    ".....rrwwwwwwwrr....",
    "....rrrwwwwwwwrrr...",
    "....rr.yyyyyyy.rr...",
    ".......yyyyyyy......",
    "...s....yyyyy.......",
    ".........yyy.....s..",
    "..........y.........",
    "....................",
]
FARBE = {"w": "weiss", "r": "rot", "b": "blau", "y": "gelb", "s": "weiss"}


def stufe(z, s, ch):
    """Höhe (in Plattenstufen) eines Pixels -> Rundung/3D-Effekt."""
    if ch == "s":
        return 1
    if ch == "y":                       # Flamme: Kern höher
        return 2 if 9 <= s <= 11 and z <= 16 else 1
    if ch == "b":                       # Fenster liegt vertieft im Rumpf
        return 2
    if z >= 11 and ch == "r" and (s <= 6 or s >= 14):
        return 2 if s in (6, 14) else 1  # Flügel nach außen abfallend
    # Rumpf + Spitze: Mitte am höchsten
    d = abs(s - 10)
    return 3 if d <= 1 else (2 if d <= 2 else 1)


assert len(MOTIV) == 20 and all(len(r) == 20 for r in MOTIV)
N = 20
GROESSE = N * RASTER


def pos(z, s):
    """Pixelmitte (x, y); Zeile 0 oben = großes y."""
    return (s + 0.5) * RASTER - GROESSE / 2, (N - 0.5 - z) * RASTER - GROESSE / 2


def stein(x, y, z0, h, noppe=True):
    a, f = RASTER / 2, FASE
    pts = []
    for zz, r in ((z0, a), (z0 + h - f, a), (z0 + h, a - f)):
        pts += [(x + sx * r, y + sy * r, zz) for sx in (-1, 1) for sy in (-1, 1)]
    m = Manifold.hull_points(pts)
    if noppe:
        m += Manifold.cylinder(NOPPE_H + 0.05, NOPPE_D / 2, NOPPE_D / 2, 48).translate(
            (x, y, z0 + h - 0.05))
    return m


teile = {"blau": [], "weiss": [], "rot": [], "gelb": []}

# Grundplatte mit gerundeten Ecken und Fase unten
q = CrossSection.square((GROESSE - 2 * ECK_R, GROESSE - 2 * ECK_R), center=True).offset(
    ECK_R, JoinType.Round, circular_segments=32)
basis = (Manifold.extrude(q.offset(-0.5, JoinType.Round), 0.5)
         + Manifold.extrude(q, BASIS_H - 0.5).translate((0, 0, 0.5)))
basis = Manifold.hull(basis)

# Schlüssellöcher
for sx in (-SL_ABSTAND / 2, SL_ABSTAND / 2):
    y0 = SL_Y
    kopf = Manifold.cylinder(SL_SCHAFT_H + SL_KANAL_H, SL_KOPF_D / 2, SL_KOPF_D / 2, 48)
    schlitz = Manifold.cube((SL_SCHAFT_B, SL_LAENGE, SL_SCHAFT_H + 0.01)).translate(
        (-SL_SCHAFT_B / 2, 0, -0.01))
    kanal = Manifold.cube((SL_KOPF_D, SL_LAENGE, SL_KANAL_H)).translate(
        (-SL_KOPF_D / 2, 0, SL_SCHAFT_H))
    kanal_ende = Manifold.cylinder(SL_KANAL_H, SL_KOPF_D / 2, SL_KOPF_D / 2, 48).translate(
        (0, SL_LAENGE, SL_SCHAFT_H))
    schaft_ende = Manifold.cylinder(SL_SCHAFT_H + 0.01, SL_SCHAFT_B / 2, SL_SCHAFT_B / 2, 32).translate(
        (0, SL_LAENGE, -0.01))
    loch = (kopf.translate((0, 0, -0.01)) + schlitz + kanal + kanal_ende + schaft_ende)
    # Schraube hängt oben im Schlitz -> Schlitz zeigt nach oben (+y)
    basis -= loch.translate((sx, y0 - SL_LAENGE, 0))

teile["blau"].append(basis)

for z, zeile in enumerate(MOTIV):
    for s, ch in enumerate(zeile):
        x, y = pos(z, s)
        if ch == ".":
            teile["blau"].append(
                Manifold.cylinder(NOPPE_H + 0.05, NOPPE_D / 2, NOPPE_D / 2, 48).translate(
                    (x, y, BASIS_H - 0.05)))
        else:
            h = stufe(z, s, ch) * PLATTE
            teile[FARBE[ch]].append(stein(x, y, BASIS_H, h, noppe=(ch != "s")))


def to_tm(m):
    mesh = m.to_mesh()
    return trimesh.Trimesh(np.array(mesh.vert_properties)[:, :3], np.array(mesh.tri_verts),
                           process=False)


out = {}
for farbe, liste in teile.items():
    m = Manifold.batch_boolean(liste, OpType.Add) if hasattr(Manifold, "batch_boolean") \
        else sum(liste[1:], liste[0])
    out[farbe] = to_tm(m)

export_parts(out, "3d-druck/klotz-wandbild-rakete_160mm")
