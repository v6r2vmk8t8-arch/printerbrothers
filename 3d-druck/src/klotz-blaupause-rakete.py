"""Klötzchen-Blaupause „Projekt Rakete“ – Wandbild im Rahmen, Forschung in Arbeit.

Eigener Entwurf: Eine technische Zeichnung (weiß auf blau), auf der die Klötzchen-
Rakete gerade entsteht. Linke Hälfte schon aus Noppensteinen gebaut (3D, gestuft),
rechte Hälfte erst als Umriss gezeichnet – mit Maßen, Notizen, Fragezeichen, Bleistift,
Lupe und losen Steinen. Bis auf den rechten Flügel, der schon gebaut ist.

4 Farben (AMS lite): schwarz (Rahmen, Lupe, Mine), blau (Zeichenpapier), weiss (Linien,
Schrift, weiße Steine, Holz), rot (Steine, Bleistift).
Rückseite: 2 Schlüssellöcher.  Größe 170 × 170 mm (A1 mini).

Ausführen:  python3 3d-druck/src/klotz-blaupause-rakete.py
"""
import math
import sys
sys.path.insert(0, ".claude/skills/stl-designer/scripts")
import numpy as np
import trimesh
from manifold3d import Manifold, CrossSection, JoinType, OpType
from matplotlib.font_manager import FontProperties
from matplotlib.textpath import TextPath
from shapely import affinity
from shapely.geometry import LineString, Point, Polygon, box, MultiPolygon
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
from stl_tools import export_parts

# ---------------- Parameter ----------------
AUSSEN = 170.0        # Außenmaß Rahmen
RAHMEN_B = 9.0        # Rahmenbreite
RAHMEN_H = 21.0       # Rahmenhöhe (Tiefe des Bildes)
BASIS_H = 6.0         # Dicke Zeichenpapier (blau)
LINIE = 0.9           # Strichstärke der Zeichnung
LINIE_H = 0.6         # Relief der Zeichnung
P = 7.0               # Noppenraster der Rakete
NOPPE_D = 0.6 * P
NOPPE_H = 1.5
PLATTE = 0.4 * P      # Stufenhöhe
FASE = 0.45
RX, RY = -22.0, 64.0  # Mitte Spalte 10 / Zeile 1 der Rakete
FONT = FontProperties(fname="/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf")
# Schlüsselloch
SL_X, SL_Y = 50.0, 52.0
SL_KOPF_D, SL_SCHAFT_B, SL_LAENGE = 9.0, 4.6, 10.0
SL_SCHAFT_H, SL_KANAL_H = 2.5, 2.0

MOTIV = [  # Zeile 0 oben, wie beim Wandbild „Rakete“
    "....................",
    "..........r.........",
    ".........rrr........",
    "........rrrrr.......",
    "........wwwww.......",
    "........wwwww.......",
    ".......wwbbbww......",
    ".......wbbbbbw......",
    ".......wwbbbww......",
    ".......wwwwwww......",
    ".......wwrrrww......",
    "......rwwwwwwwr.....",
    ".....rrwwwwwwwrr....",
    "....rrrwwwwwwwrrr...",
    "....rr.yyyyyyy.rr...",
    ".......yyyyyyy......",
    "........yyyyy.......",
    ".........yyy........",
    "..........y.........",
]
FARBE = {"w": "weiss", "r": "rot", "b": "blau"}


def stufe(z, s, ch):
    if ch == "b":
        return 2
    if z >= 11 and ch == "r" and (s <= 6 or s >= 14):
        return 2 if s in (6, 14) else 1
    d = abs(s - 10)
    return 3 if d <= 1 else (2 if d <= 2 else 1)


def gebaut(z, s, ch):
    """Was ist schon gebaut? Linke Hälfte + rechter Flügel. Flamme noch offen."""
    if ch in ".y":
        return False
    return s <= 10 or (ch == "r" and z >= 11 and s >= 14)


def zelle(z, s):
    return RX + (s - 10) * P, RY - (z - 1) * P


# ---------------- 2D-Helfer ----------------
def strich(*pts, w=LINIE):
    return LineString(pts).buffer(w / 2, cap_style="flat", join_style="mitre")


def gestrichelt(a, b, d=4.0, l=2.5, w=LINIE, punkt=False):
    ls = LineString([a, b]); teile = []; t = 0
    while t < ls.length:
        teile.append(LineString([ls.interpolate(t), ls.interpolate(min(t + d, ls.length))]))
        t += d + l
        if punkt and t < ls.length:
            p = ls.interpolate(t + l / 2 - 0.5)
            teile.append(LineString([p, ls.interpolate(t + l / 2 + 0.5)]))
            t += l
    return unary_union([x.buffer(w / 2, cap_style="flat") for x in teile])


def pfeil(spitze, richtung, lang=3.2, breit=2.4):
    ux, uy = richtung; n = math.hypot(ux, uy); ux, uy = ux / n, uy / n
    bx, by = spitze[0] - ux * lang, spitze[1] - uy * lang
    return Polygon([spitze, (bx - uy * breit / 2, by + ux * breit / 2),
                    (bx + uy * breit / 2, by - ux * breit / 2)])


def bemassung(a, b, abst=0):
    """Maßlinie a→b mit Pfeilen an beiden Enden."""
    dx, dy = b[0] - a[0], b[1] - a[1]
    return unary_union([strich(a, b), pfeil(a, (-dx, -dy)), pfeil(b, (dx, dy))])


def ring(c, r, w=LINIE):
    return Point(c).buffer(r + w / 2, 48).difference(Point(c).buffer(r - w / 2, 48))


def text(s, x, y, h, winkel=0, anker="l"):
    tp = TextPath((0, 0), s, size=h, prop=FONT)
    geo = None
    for poly in tp.to_polygons(closed_only=True):
        if len(poly) < 3:
            continue
        p = Polygon(poly).buffer(0)
        geo = p if geo is None else geo.symmetric_difference(p)
    bx = geo.bounds
    w = bx[2] - bx[0]
    ox = {"l": 0, "m": -w / 2, "r": -w}[anker] - bx[0]
    geo = affinity.translate(geo, ox, -bx[1] if h else 0)
    geo = affinity.rotate(geo, winkel, origin=(0, 0))
    return affinity.translate(geo, x, y)


def zu_cs(geo):
    polys = [geo] if isinstance(geo, Polygon) else list(geo.geoms)
    konturen = []
    for p in polys:
        if p.is_empty or p.area < 0.05:
            continue
        p = orient(p, 1.0)
        konturen.append(list(p.exterior.coords)[:-1])
        konturen += [list(i.coords)[:-1] for i in p.interiors]
    return CrossSection(konturen)


def platte(geo, z0, h):
    return Manifold.extrude(zu_cs(geo), h).translate((0, 0, z0))


# ---------------- 3D-Helfer ----------------
def stein(x, y, z0, h, nx=1, ny=1, noppe=True):
    ax, ay, f = nx * P / 2, ny * P / 2, FASE
    pts = []
    for zz, d in ((z0, 0), (z0 + h - f, 0), (z0 + h, f)):
        pts += [(x + sx * (ax - d), y + sy * (ay - d), zz) for sx in (-1, 1) for sy in (-1, 1)]
    m = Manifold.hull_points(pts)
    if noppe:
        for i in range(nx):
            for j in range(ny):
                m += Manifold.cylinder(NOPPE_H + 0.05, NOPPE_D / 2, NOPPE_D / 2, 40).translate(
                    (x - ax + P / 2 + i * P, y - ay + P / 2 + j * P, z0 + h - 0.05))
    return m


teile = {"schwarz": [], "blau": [], "weiss": [], "rot": []}
belegt = []        # 2D-Flächen, unter denen keine Linien liegen sollen
innen = AUSSEN / 2 - RAHMEN_B

# ---------- Rahmen + Papier ----------
def rundrechteck(halb, r):
    return CrossSection.square((2 * (halb - r),) * 2, center=True).offset(r, JoinType.Round, circular_segments=24)

aussen = rundrechteck(AUSSEN / 2, 3.0)
loch = CrossSection.square((2 * innen,) * 2, center=True)
rahmen = Manifold.hull(Manifold.extrude(rundrechteck(AUSSEN / 2 - 0.5, 2.5), 0.5)
                       + Manifold.extrude(aussen, RAHMEN_H - 1.0).translate((0, 0, 0.5))
                       + Manifold.extrude(rundrechteck(AUSSEN / 2 - 0.8, 2.2), 0.01).translate((0, 0, RAHMEN_H - 0.01)))
rahmen -= Manifold.extrude(loch, RAHMEN_H + 2).translate((0, 0, -1))
# innere Fase oben am Rahmen
rahmen -= (Manifold.extrude(loch, 0.01).translate((0, 0, RAHMEN_H - 1.2)) +
                        Manifold.extrude(CrossSection.square((2 * innen + 2.4,) * 2, center=True), 0.01)
                        .translate((0, 0, RAHMEN_H + 0.01))).hull()
teile["schwarz"].append(rahmen)

papier = Manifold.extrude(loch, BASIS_H)
for sx in (-SL_X, SL_X):
    kopf = Manifold.cylinder(SL_SCHAFT_H + SL_KANAL_H, SL_KOPF_D / 2, SL_KOPF_D / 2, 40).translate((0, 0, -0.01))
    schlitz = Manifold.cube((SL_SCHAFT_B, SL_LAENGE, SL_SCHAFT_H + 0.01)).translate((-SL_SCHAFT_B / 2, 0, -0.01))
    kanal = Manifold.cube((SL_KOPF_D, SL_LAENGE, SL_KANAL_H)).translate((-SL_KOPF_D / 2, 0, SL_SCHAFT_H))
    e1 = Manifold.cylinder(SL_KANAL_H, SL_KOPF_D / 2, SL_KOPF_D / 2, 40).translate((0, SL_LAENGE, SL_SCHAFT_H))
    e2 = Manifold.cylinder(SL_SCHAFT_H + 0.01, SL_SCHAFT_B / 2, SL_SCHAFT_B / 2, 32).translate((0, SL_LAENGE, -0.01))
    papier -= (kopf + schlitz + kanal + e1 + e2).translate((sx, SL_Y - SL_LAENGE, 0))
teile["blau"].append(papier)

Z = BASIS_H
linien = []

# ---------- Rakete ----------
for z, zeile in enumerate(MOTIV):
    for s, ch in enumerate(zeile):
        if ch == ".":
            continue
        x, y = zelle(z, s)
        if gebaut(z, s, ch):
            teile[FARBE[ch]].append(stein(x, y, Z, stufe(z, s, ch) * PLATTE))
            belegt.append(box(x - P / 2, y - P / 2, x + P / 2, y + P / 2))
        elif ch == "y":   # Flamme: nur gestrichelt angedeutet
            linien.append(ring((x, y), NOPPE_D / 2))
        else:            # gezeichneter Umriss: Stein + Noppe
            q = box(x - P / 2 + 0.45, y - P / 2 + 0.45, x + P / 2 - 0.45, y + P / 2 - 0.45)
            linien.append(q.exterior.buffer(LINIE / 2, join_style="mitre"))
            linien.append(ring((x, y), NOPPE_D / 2))

# Flammen-Kontur gestrichelt
fl = [(-3.5, -1), (3.5, -1), (3.5, -2), (2.5, -3), (1.5, -4), (0.5, -5), (-0.5, -5), (-1.5, -4),
      (-2.5, -3), (-3.5, -2)]
fl = [(RX + a * P, RY - 13 * P - P / 2 + (b + 1) * P) for a, b in fl]
for a, b in zip(fl, fl[1:] + fl[:1]):
    linien.append(gestrichelt(a, b, 3.0, 2.0))

# Symmetrieachse (Strich-Punkt)
linien.append(gestrichelt((RX, innen - 2), (RX, RY - 18.5 * P - 1), 7, 3, punkt=True))

# ---------- Bemaßung ----------
oben, unten = RY + P / 2, RY - 13 * P - P / 2           # Nase bis Flügelunterkante
xr = RX + 6.5 * P
xm = 33.0
linien += [strich((RX + P, oben), (xm + 2, oben)), strich((xr + 1, unten), (xm + 2, unten)),
           bemassung((xm, oben - 0.2), (xm, unten + 0.2)),
           text("98", xm - 1.5, (oben + unten) / 2, 5, winkel=90, anker="m")]
# Raster-Maß über zwei gezeichneten Steinen (Zeile 5)
x1, y1 = zelle(5, 11); x2, _ = zelle(5, 12)
ym = y1 + P / 2 + 3.5
linien += [strich((x1 - P / 2, y1 + P / 2 + 0.6), (x1 - P / 2, ym + 1.5)),
           strich((x2 + P / 2, y1 + P / 2 + 0.6), (x2 + P / 2, ym + 1.5)),
           bemassung((x1 - P / 2 + 0.2, ym), (x2 + P / 2 - 0.2, ym)),
           text("14", x1 + P / 2, ym + 1.3, 4.5, anker="m")]
# Noppen-Hinweis mit Führungslinie
nx_, ny_ = zelle(3, 12)
linien += [strich((nx_ + 1.5, ny_ + 1.5), (nx_ + 12, ny_ + 9), (xm + 6, ny_ + 9)),
           Point(nx_, ny_).buffer(1.0),
           text("Ø4.2", xm + 7, ny_ + 7.2, 4.5)]

# ---------- Notizen ----------
linien += [text("F = m·a", 40, 40, 5), text("v = ???", 40, 32, 5),
           strich((40, 29.5), (66, 29.5))]
# Schub-Frage an der Flamme
fx, fy = zelle(16, 13)
linien += [strich((fx - 2, fy), (6, -43), (14, -43)), pfeil((fx - 3.5, fy + 0.5), (-1, 0.3)),
           text("SCHUB?", 15, -45, 5)]
# Hinweis bei der Spitze
sx_, sy_ = zelle(2, 9)
linien += [text("?", sx_ - 18, sy_ - 2, 7), strich((sx_ - 12, sy_ + 1), (sx_ - 5, sy_ + 1)),
           pfeil((sx_ - 4.2, sy_ + 1), (1, 0))]
# Häkchen beim gebauten Flügel
hx, hy = zelle(14, 4)
linien.append(strich((hx - 2, hy - 7), (hx, hy - 9.5), (hx + 5, hy - 4)))

# ---------- Schriftfeld ----------
sf = box(30, -innen + 3, innen - 3, -innen + 31)
linien += [sf.exterior.buffer(LINIE / 2, join_style="mitre"),
           strich((30, -innen + 21), (innen - 3, -innen + 21)),
           strich((30, -innen + 12), (innen - 3, -innen + 12)),
           text("RAKETE", 51.5, -innen + 23.5, 5.5, anker="m"),
           text("PROTO 0.3", 51.5, -innen + 14.3, 4.5, anker="m"),
           text("IN ARBEIT", 51.5, -innen + 5.4, 4.5, anker="m")]
# Rahmenlinie + Eckmarken
rl = innen - 3.5
linien.append(box(-rl, -rl, rl, rl).exterior.buffer(LINIE / 2, join_style="mitre"))

# ---------- Lupe (schwarz) ----------
lc, lr = (-2.0, 26.0), 12.5
lupe_ring = Point(lc).buffer(lr + 2.2, 64).difference(Point(lc).buffer(lr, 64))
gw = math.radians(-50)
g0 = (lc[0] + (lr + 1.5) * math.cos(gw), lc[1] + (lr + 1.5) * math.sin(gw))
g1 = (lc[0] + (lr + 22) * math.cos(gw), lc[1] + (lr + 22) * math.sin(gw))
griff = LineString([g0, g1]).buffer(3.0, cap_style="round")
teile["schwarz"] += [platte(lupe_ring, Z, 4.0), platte(griff, Z, 3.4)]
belegt += [lupe_ring.buffer(0.3), griff.buffer(0.3)]

# ---------- Bleistift (rot, Spitze weiß, Mine schwarz) ----------
b0, b1 = np.array([66.0, 18.0]), np.array([40.0, -18.0])   # Ende -> Spitze
u = (b1 - b0) / np.linalg.norm(b1 - b0)
nrm = np.array([-u[1], u[0]])
SW, LS = 7.0, 13.0     # Schlüsselweite, Spitzenlänge
hz = SW / 2 / math.cos(math.radians(30))   # Umkreisradius
ecken = [(math.cos(math.radians(a)) * hz, math.sin(math.radians(a)) * hz) for a in range(0, 360, 60)]
# liegt auf einer Sechskantfläche: Querschnitt (quer, z)
ecken = [(q, z + SW / 2) for q, z in [(e[0], e[1]) for e in
         [(math.cos(math.radians(a)) * hz, math.sin(math.radians(a)) * hz) for a in range(0, 360, 60)]]]

def querschnitt(punkt, skala=1.0, zbasis=0.0):
    return [(*(punkt + nrm * q * skala), Z + zbasis + (zz - SW / 2) * skala + SW / 2 * skala) for q, zz in ecken]

schaft_ende = b1 - u * LS
koerper = Manifold.hull_points(querschnitt(b0) + querschnitt(schaft_ende))
spitze_pt = (*b1, Z + 0.0)
holz = Manifold.hull_points(querschnitt(schaft_ende) + [spitze_pt])
def scheibe(p, q):
    """Raumbereich zwischen den Ebenen bei p und q (quer zur Bleistiftachse)."""
    return Manifold.hull_points([(*(pt + nrm * k), zz) for pt in (p, q) for k in (-20, 20)
                                 for zz in (Z - 1, Z + 20)])

mine = holz ^ scheibe(b1 - u * 4.0, b1 + u * 2)
holz -= mine
radier_l, ring_l = 6.0, 3.0
radier = koerper ^ scheibe(b0 - u * 1, b0 + u * radier_l)
zwinge = koerper ^ scheibe(b0 + u * radier_l, b0 + u * (radier_l + ring_l))
koerper = koerper - radier - zwinge
teile["rot"].append(koerper); teile["weiss"] += [holz, radier]; teile["schwarz"] += [mine, zwinge]
blei2d = LineString([b0, b1]).buffer(SW * 0.6, cap_style="flat")
belegt.append(blei2d)

# ---------- lose Steine ----------
for (x, y, nx, ny, f, h) in [(45.0, -27.0, 2, 1, "rot", 1), (61.5, -20.0, 2, 2, "weiss", 1),
                              (-61.0, -46.0, 1, 1, "rot", 1), (-62.0, 61.0, 2, 1, "weiss", 1)]:
    teile[f].append(stein(x, y, Z, h * PLATTE, nx, ny))
    belegt.append(box(x - nx * P / 2, y - ny * P / 2, x + nx * P / 2, y + ny * P / 2))

# ---------- Linien zusammenführen ----------
zeichnung = unary_union(linien).difference(unary_union(belegt).buffer(0.2))
zeichnung = zeichnung.intersection(box(-innen + 0.6, -innen + 0.6, innen - 0.6, innen - 0.6))
teile["weiss"].append(platte(zeichnung, Z, LINIE_H).translate((0, 0, 0)))


def to_tm(m):
    mesh = m.to_mesh()
    return trimesh.Trimesh(np.array(mesh.vert_properties)[:, :3], np.array(mesh.tri_verts), process=False)


out = {}
for farbe, liste in teile.items():
    out[farbe] = to_tm(Manifold.batch_boolean(liste, OpType.Add))

# Überlappungen zwischen Farben prüfen
for a in out:
    for b in out:
        if a < b:
            v = (Manifold.batch_boolean(teile[a], OpType.Add) ^ Manifold.batch_boolean(teile[b], OpType.Add)).volume()
            if v > 0.5:
                print(f"  ⚠ Überlappung {a}/{b}: {v:.1f} mm³")

export_parts(out, "3d-druck/klotz-blaupause-rakete_170mm")
