"""PB Noppen-Bautisch: modulares Bau-Tablett für Klemmbausteine mit klappbarem Anleitungs-Ständer.

Eigenentwurf (Funktionsprinzip: Bauplatte + Sortierfächer + Buchstütze), mehrteilig für den
Bambu Lab A1 mini (180 x 180 mm). Alle Teile ohne Stützen.

Aufbau (Gesamtmaß zusammengesteckt ca. 388 x 169 mm), alle Kanten gerundet:
  [Noppenplatte links 13x20] [Bauplatte 20x16 Noppen + Ständer] [Noppenplatte rechts 13x20]
  - Seitenplatten: abwechselnd eine Reihe Noppen, eine Reihe glatt (Schalen klemmen sanfter).
  - Die Schalen haben unten Noppenlöcher und werden wie Bausteine aufgesteckt – überall auf
    den Noppen (auch auf der Bauplatte). Schalen weg = mehr Baufläche.
  - Verbindung ohne Kleinteile: Die Noppenplatten haben unten an der Stoßkante eine Schwalbenschwanz-
    Leiste, die von vorne in die Nut der Bauplatte geschoben wird (hinten Anschlag). Hält seitlich
    und nach oben, löst sich nur durch Herausziehen nach vorne.
  - Der Ständer sitzt hinten auf zwei Steckstiften (Druck 7) in den Lagerböcken der Bauplatte.
    Geöffnet lehnt er 20° nach hinten an der Rückwand (Anschlag), die Anleitung steht unten in
    der Ablagerinne. Zugeklappt liegt er als Deckel über den Noppen.
  - Die Stiftköpfe werden von den Fächer-Modulen verdeckt, sobald alles zusammengesteckt ist.

Hinweis: „LEGO“ ist eine geschützte Marke – im Shop z. B. „Noppen-Bautisch“ nennen.

Erst den Testblock (Druck 0) drucken: 3 Größen, markiert mit 1/2/3 Punkten. Passende Größe in
STUD_D / HOLE_D eintragen und neu erzeugen.

Aufruf:  python3 3d-druck/src/pb_noppen_bautisch.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, JoinType, Manifold, Mesh, set_circular_segments

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import check, preview  # noqa: E402

set_circular_segments(64)
OUT = ROOT / "3d-druck/noppen-bautisch"
NAME = "pb-noppen-bautisch"

# ---------------------------------------------------------------- Maße
PITCH = 8.0
NX, NY = 20, 16            # Noppen (160 x 128 mm Baufläche)
STUD_D = 5.05              # Testblock Größe 3 (3 Punkte) passt am besten
STUD_H = 2.0
STUD_CH = 0.25
HOLE_D = 5.10              # Noppenloch Testblock (Größe 3 passt beim 2x2-Stein)
BIN_HOLE_D = 5.25          # Randlöcher der Schalen – per Schalen-Probe bestätigt (Größe 2 hält am besten)
BIN_HOLE_TEST = [5.20, 5.25, 5.30]   # Schalen-Probe (1/2/3 Punkte)
HOLE_LOOSE = 0.4           # innere Löcher etwas weiter -> Schale lässt sich gut abziehen
HOLE_DEPTH = STUD_H + 0.3
TEST_SIZES = [(4.85, 4.90), (4.95, 5.00), (5.05, 5.10)]   # Testblock: (Noppe, Loch), 1/2/3 Punkte

W = 168.0                  # Breite Bauplatte
BASE_H = 8.0               # Höhe Grundkörper (alle Module)
RIM = 3.0                  # Randbreite
RIM_TOP = 12.0             # Oberkante Rand = Auflage des zugeklappten Ständers
STUD_Y0 = RIM + 0.5        # Beginn Noppenfeld
LIP_T = 3.0                # Steg vor der Anleitungs-Rinne
TRAY = 16.0                # Tiefe der Ablagerinne für das Heft

# Scharnier / Ständer
PANEL_T = 5.0              # Dicke Ständerplatte
BARREL_R = 5.5             # Scharnierrolle
BLOCK_W = 8.0              # Lagerbock-Breite
SIDE_GAP = 0.4             # Spalt Rolle <-> Lagerbock
PIN_D = 5.0                # Steckstift
HOLE_PRESS = 5.2           # Loch im Lagerbock (Klemmsitz)
HOLE_FREE = 5.6            # Loch in der Rolle (dreht frei)
PIN_IN = 12.0              # Stift-Tiefe in der Rolle
HEAD_D, HEAD_T = 9.0, 1.6  # Stiftkopf (versenkt)
OPEN_DEG = 110.0           # Öffnungswinkel (20° nach hinten geneigt)
WALL_GAP = 1.0             # Spalt Rolle <-> Rückwand
WALL_T = 5.0
OVERHANG = 2.0             # Ständer steht vorne 2 mm über (zum Aufklappen greifen)

# Rundungen
R_OUT = 6.0                # senkrechte Außenecken der Module
R_TOP = 1.2                # obere Außenkanten
R_IN = 1.0                 # Innenkanten (Ränder der Mulden)
CHAMF = 0.5                # Fase unten (gegen Elefantenfuß)

# Seitenmodule (Noppenplatten) + Schalen zum Aufstecken
SIDE_W = 110.0
SNX, SNY = 13, 20          # Noppenraster je Seitenplatte
SIDE_ROW_STEP = 2          # nur jede 2. Reihe Noppen (dazwischen glatt) -> Schalen gehen leichter ab
BIN_H = 28.0
BIN_WALL = 1.6
BIN_FLOOR = HOLE_DEPTH + 1.4
BIN_R = 4.0                # Eckradius Schale
BIN_SCOOP = 6.0            # gerundeter Boden innen (Steine lassen sich herausschieben)
BINS_LEFT = [(0, 0, 13, 10), (0, 10, 13, 10)]                    # (Spalte, Reihe, Breite, Tiefe) in Noppen
BINS_RIGHT = [(0, 0, 13, 7), (0, 7, 13, 7), (0, 14, 13, 6)]

# Verbinder
RAIL_W = 4.0               # Leiste ragt 4 mm in die Bauplatte
RAIL_ROOT, RAIL_TIP = 2.0, 6.0   # Höhe der Leiste am Ansatz / an der Spitze (Oberseite 45°)
RAIL_CL = 0.25             # Spiel je Seite (Schiebesitz)
RAIL_Y0 = 8.0              # Leiste beginnt hinter der runden Ecke vorne
RAIL_STOP = 10.0           # Nut endet 10 mm vor der Hinterkante (Anschlag)

# abgeleitete Größen
Z_AXIS = RIM_TOP + BARREL_R                      # Plattenunterseite liegt auf dem Rand
Y_STUD_END = STUD_Y0 + NY * PITCH
Y_LIP0 = Y_STUD_END + 1.0
Y_AXIS = Y_LIP0 + LIP_T + TRAY + BARREL_R + 0.5
Y_WALL = Y_AXIS + BARREL_R + WALL_GAP
D = Y_WALL + WALL_T                              # Tiefe aller Module


WALL_R = WALL_T / 2 - 0.1   # Rückwand oben halbrund


def wall_height():
    """Höhe der Rückwand: die Platten-Rückseite liegt bei OPEN_DEG auf der runden Oberkante an."""
    t = np.radians(OPEN_DEG)
    n = np.array([-np.sin(t), np.cos(t)])         # Normale der Platte (zugeklappt = oben)
    back = -(BARREL_R - PANEL_T)                  # Rückseite der Platte bei n = -0.5
    yc = -(Y_WALL + WALL_R - Y_AXIS)              # Mittelpunkt der Rundung (relativ zur Achse)
    zc = (back + WALL_R - yc * n[0]) / n[1]
    return Z_AXIS + zc + WALL_R


H_WALL = wall_height()


# ---------------------------------------------------------------- Helfer
def box(x0, x1, y0, y1, z0, z1):
    return Manifold.cube((x1 - x0, y1 - y0, z1 - z0)).translate((x0, y0, z0))


def cyl_x(x0, x1, y, z, r):
    return Manifold.cylinder(x1 - x0, r, r).rotate((0, 90, 0)).translate((x0, y, z))


def rrect(x0, x1, y0, y1, r):
    cs = CrossSection.square((x1 - x0, y1 - y0)).translate((x0, y0))
    return cs.offset(-r, JoinType.Round).offset(r, JoinType.Round) if r > 0 else cs


def rbox(x0, x1, y0, y1, z0, z1, rv, rt=0.0, rb=0.0, cb=0.0, flare=0.0, nc=10, na=6):
    """Quader mit runden senkrechten Ecken (rv), runder Oberkante (rt), runder (rb) oder gefaster (cb)
    Unterkante. flare > 0 (für Ausschnitte): oben nach außen gerundet -> runde Kante an der Öffnung."""
    prof = []
    if rb > 0:
        prof += [(z0 + rb * (1 - np.cos(a)), rb * (1 - np.sin(a))) for a in np.linspace(0, np.pi / 2, na + 1)]
    elif cb > 0:
        prof += [(z0, cb), (z0 + cb, 0.0)]
    else:
        prof += [(z0, 0.0)]
    if rt > 0:
        prof += [(z1 - rt * (1 - np.cos(a)), rt * (1 - np.sin(a))) for a in np.linspace(np.pi / 2, 0, na + 1)]
    elif flare > 0:
        zs = z1 - 1.0
        prof += [(zs - flare + flare * np.sin(a), -flare + flare * np.cos(a)) for a in np.linspace(0, np.pi / 2, na + 1)]
        prof += [(z1, -flare)]
    else:
        prof += [(z1, 0.0)]
    rings = []
    for z, ins in prof:
        rc = max(rv - ins, 0.02)
        xa, xb, ya, yb = x0 + ins + rc, x1 - ins - rc, y0 + ins + rc, y1 - ins - rc
        pts = []
        for (cx, cy, a0) in ((xb, yb, 0), (xa, yb, 90), (xa, ya, 180), (xb, ya, 270)):
            for a in np.radians(np.linspace(a0, a0 + 90, nc + 1)):
                pts.append((cx + rc * np.cos(a), cy + rc * np.sin(a), z))
        rings.append(pts)
    N = len(rings[0])
    V = [p for r in rings for p in r] + [((x0 + x1) / 2, (y0 + y1) / 2, prof[0][0]), ((x0 + x1) / 2, (y0 + y1) / 2, prof[-1][0])]
    cb_, ct_ = len(V) - 2, len(V) - 1
    T = []
    for i in range(len(rings) - 1):
        for k in range(N):
            a_, b_ = i * N + k, i * N + (k + 1) % N
            c_, d_ = b_ + N, a_ + N
            T += [(a_, b_, c_), (a_, c_, d_)]
    top = (len(rings) - 1) * N
    for k in range(N):
        T.append((cb_, (k + 1) % N, k))
        T.append((ct_, top + k, top + (k + 1) % N))
    return Manifold(Mesh(vert_properties=np.array(V, np.float32), tri_verts=np.array(T, np.uint32)))


def studs(x_first, y_first, nx, ny, z, d=None, row_step=1):
    r = (d or STUD_D) / 2
    st = Manifold.cylinder(STUD_H - STUD_CH + 0.01, r, r) + \
        Manifold.cylinder(STUD_CH, r, r - STUD_CH).translate((0, 0, STUD_H - STUD_CH))
    return Manifold.compose([st.translate((x_first + i * PITCH, y_first + j * PITCH, z - 0.01))
                             for i in range(nx) for j in range(0, ny, row_step)])


def stud_holes(x_first, y_first, nx, ny, d=None, loose_inside=True, chamf=0.4):
    """Noppenlöcher von unten (mit Einführfase), am Rand klemmend, innen etwas weiter."""
    out = []
    for i in range(nx):
        for j in range(ny):
            edge = i in (0, nx - 1) or j in (0, ny - 1)
            r = ((d or HOLE_D) + (0 if edge or not loose_inside else HOLE_LOOSE)) / 2
            h = Manifold.cylinder(HOLE_DEPTH + 0.01, r, r).translate((0, 0, -0.01)) + \
                Manifold.cylinder(chamf + 0.01, r + chamf, r).translate((0, 0, -0.01))
            out.append(h.translate((x_first + i * PITCH, y_first + j * PITCH, 0)))
    return Manifold.compose(out)


def _rail_cs(cl=0.0):
    """Profil (u = Abstand von der Stoßkante in die Bauplatte, v = Höhe). Unten flach, oben 45°."""
    pts = [(-1.0, 0.0), (RAIL_W - 0.4, 0.0), (RAIL_W, 0.4), (RAIL_W, RAIL_TIP), (0.0, RAIL_ROOT), (-1.0, RAIL_ROOT)]
    cs = CrossSection([pts])
    if cl:
        cs = cs.offset(cl, JoinType.Miter) + CrossSection.square((RAIL_W + cl + 1.5, 1.0)).translate((-1.5, -1.0))
        cs = cs + CrossSection([[(RAIL_W + cl - 0.5, 0.0), (RAIL_W + cl + 0.4, 0.0), (RAIL_W + cl, 0.9)]])  # Einlauffase unten
    return cs


def _rail_solid(cs, y0, y1, joint_x, into_neg_x):
    m = Manifold.extrude(cs, y1 - y0).rotate((90, 0, 0))          # (u, v, w) -> (u, -w, v)
    m = m.translate((0, y1, 0))                                    # w: y0..y1
    if into_neg_x:
        m = m.mirror((1, 0, 0))
    return m.translate((joint_x, 0, 0))


def rail(joint_x, into_neg_x):
    """Leiste an einer Noppenplatte (ragt über joint_x hinaus in die Bauplatte)."""
    return _rail_solid(_rail_cs(), RAIL_Y0, D - RAIL_STOP - 0.3, joint_x, into_neg_x)


def rail_groove(joint_x, into_neg_x):
    """Nut in der Bauplatte: vorne offen, hinten geschlossen."""
    return _rail_solid(_rail_cs(RAIL_CL), -2.0, D - RAIL_STOP, joint_x, into_neg_x)


# ---------------------------------------------------------------- Bauplatte
def bauplatte():
    m = rbox(0, W, 0, D, 0, RIM_TOP, R_OUT, rt=R_TOP, cb=CHAMF)                        # Körper bis Randhöhe
    m = m + rbox(0, W, Y_AXIS - 7, D, 0, Z_AXIS + 7, R_OUT, rt=1.5, cb=CHAMF)         # Lagerböcke hinten
    # Mulden: Noppenfeld, Anleitungs-Rinne, Freiraum für die Scharnierrolle
    m = m - rbox(RIM, W - RIM, RIM, Y_LIP0, BASE_H, RIM_TOP + 1, 1.5, flare=R_IN)
    m = m - rbox(BLOCK_W, W - BLOCK_W, Y_LIP0 + LIP_T, Y_WALL + 3, BASE_H, RIM_TOP + 1, 1.5, flare=R_IN)
    slot = rbox(BLOCK_W, W - BLOCK_W, Y_AXIS - 9, Y_WALL, BASE_H, Z_AXIS + 8, 1.5, flare=R_IN)
    m = m - slot
    # Griffmulde vorne im Rand
    m = m - Manifold.sphere(25, 96).scale((1, 0.35, 1)).translate((W / 2, -4, BASE_H + 0.6 + 25))
    # Rückwand = Anschlag, oben halbrund
    m = m + rbox(4, W - 4, Y_WALL, D, Z_AXIS, H_WALL, WALL_R, rt=WALL_R)
    # Noppen
    x0 = W / 2 - (NX - 1) / 2 * PITCH
    m = m + studs(x0, STUD_Y0 + PITCH / 2, NX, NY, BASE_H)
    # Stiftlöcher + Senkung für den Kopf
    for xa, xb, xo in ((0, BLOCK_W, 0), (W - BLOCK_W, W, W)):
        m = m - cyl_x(xa - 1, xb + 1, Y_AXIS, Z_AXIS, HOLE_PRESS / 2)
        m = m - cyl_x(-HEAD_T - 0.2, HEAD_T + 0.2, Y_AXIS, Z_AXIS, HEAD_D / 2 + 0.3).translate((xo, 0, 0))
    return m - rail_groove(0.0, False) - rail_groove(W, True)


# ---------------------------------------------------------------- Ständer (zugeklappte Lage)
PX0, PX1 = BLOCK_W + SIDE_GAP, W - BLOCK_W - SIDE_GAP
LP = Y_AXIS + OVERHANG                           # Länge ab Drehachse bis Vorderkante


def staender():
    zb = Z_AXIS - BARREL_R
    plate = rbox(PX0, PX1, -OVERHANG, Y_AXIS + 14, zb, zb + PANEL_T, 6, rt=1.5, cb=0.4) ^ \
        box(PX0 - 1, PX1 + 1, -OVERHANG - 1, Y_AXIS, 0, 99)
    ch = 0.6
    barrel = cyl_x(PX0 + ch, PX1 - ch, Y_AXIS, Z_AXIS, BARREL_R)
    cone = Manifold.cylinder(ch + 0.01, BARREL_R - ch, BARREL_R).rotate((0, 90, 0))
    barrel = barrel + cone.translate((PX0, Y_AXIS, Z_AXIS)) + cone.rotate((0, 0, 180)).translate((PX1, Y_AXIS, Z_AXIS))
    m = plate + barrel
    m = m - cyl_x(PX0 - 1, PX0 + PIN_IN + 0.5, Y_AXIS, Z_AXIS, HOLE_FREE / 2)
    m = m - cyl_x(PX1 - PIN_IN - 0.5, PX1 + 1, Y_AXIS, Z_AXIS, HOLE_FREE / 2)
    # Griffmulde vorne in der Oberseite (zum Aufklappen), weich auslaufend
    m = m - Manifold.sphere(30, 96).scale((1, 0.5, 1)).translate((W / 2, -OVERHANG - 4, zb + PANEL_T + 28.4))
    return m


def rot_panel(m, deg):
    return m.translate((0, -Y_AXIS, -Z_AXIS)).rotate((-deg, 0, 0)).translate((0, Y_AXIS, Z_AXIS))


# ---------------------------------------------------------------- Seitenplatten + Schalen
def side_grid(x0):
    """Erste Noppenmitte einer Seitenplatte."""
    return x0 + (SIDE_W - SNX * PITCH) / 2 + PITCH / 2, STUD_Y0 + PITCH / 2


def faecher(x0, n=None):
    """Seitenplatte mit 13 x 20 Noppen."""
    m = rbox(x0, x0 + SIDE_W, 0, D, 0, BASE_H, R_OUT, rt=R_TOP, cb=CHAMF)
    sx, sy = side_grid(x0)
    m = m + studs(sx, sy, SNX, SNY, BASE_H, row_step=SIDE_ROW_STEP)
    # Leiste an der Stoßkante zur Bauplatte (links: x = 0 nach +x, rechts: x = W nach -x)
    return m + (rail(0.0, False) if x0 < 0 else rail(W, True))


def pockets(x0, n):
    """Lage der Schalen (Außenmaß) auf einer Seitenplatte: n=2 links, n=3 rechts."""
    sx, sy = side_grid(x0)
    lay = BINS_LEFT if n == 2 else BINS_RIGHT
    g = 0.1
    return [(sx - 4 + i * PITCH + g, sx - 4 + (i + ni) * PITCH - g, sy - 4 + j * PITCH + g, sy - 4 + (j + nj) * PITCH - g)
            for (i, j, ni, nj) in lay]


def schale(a, b, c, d, hole_d=None):
    """Steck-Schale (z = 0 .. BIN_H), unten Noppenlöcher im 8-mm-Raster."""
    m = rbox(a, b, c, d, 0, BIN_H, BIN_R, rt=BIN_WALL / 2, cb=0.4)
    w = BIN_WALL
    m = m - rbox(a + w, b - w, c + w, d - w, BIN_FLOOR, BIN_H + 1, BIN_R - w, rb=BIN_SCOOP, flare=0.6)
    nx, ny = round((b - a + 0.2) / PITCH), round((d - c + 0.2) / PITCH)
    return m - stud_holes(a - 0.1 + 4, c - 0.1 + 4, nx, ny, hole_d or BIN_HOLE_D, chamf=0.6)


def schalen_probe(hole_d, dots):
    """4x4-Bodenstück einer Schale (nur Boden + niedriger Rand) zum Testen, wie fest die Schale klemmt."""
    a, c = 0.1, 0.1
    b = d = 4 * PITCH - 0.1
    m = rbox(a, b, c, d, 0, BIN_FLOOR + 3, BIN_R, rt=0.8, cb=0.4)
    m = m - rbox(a + BIN_WALL, b - BIN_WALL, c + BIN_WALL, d - BIN_WALL, BIN_FLOOR, BIN_FLOOR + 4, BIN_R - BIN_WALL, flare=0.6)
    m = m - stud_holes(4, 4, 4, 4, hole_d, chamf=0.6)
    for k in range(dots):
        m = m - Manifold.sphere(0.9, 32).translate((16 + (k - (dots - 1) / 2) * 3.2, 0.1, 3.0))
    return m


def verbinder_probe():
    """30 mm langes Stück Leiste + Nut, um den Schiebesitz zu testen."""
    L = 30.0
    g = _rail_solid(_rail_cs(RAIL_CL), -2.0, L - 4, 0.0, True)
    a = box(-14, 0, 0, L, 0, BASE_H) - g                            # Bauplatten-Seite (Nut, hinten zu)
    b = box(0, 14, 0, L, 0, BASE_H) + _rail_solid(_rail_cs(), 2.0, L - 4.3, 0.0, True)
    return [a, b]


def testblock(stud_d, hole_d, dots):
    """2x2-Probestein: oben Noppen, unten Löcher; Punkte an der Seite = Größe 1/2/3."""
    m = rbox(0.1, 15.9, 0.1, 15.9, 0, 9.6, 0.8, rt=0.5, cb=0.3)
    m = m + studs(4, 4, 2, 2, 9.6, stud_d)
    m = m - stud_holes(4, 4, 2, 2, hole_d, loose_inside=False)
    for k in range(dots):
        m = m - Manifold.sphere(0.9, 32).translate((8 + (k - (dots - 1) / 2) * 3.2, 0.1, 5.5))
    return m


def stift():
    r = PIN_D / 2
    L = BLOCK_W + SIDE_GAP + PIN_IN - 0.5
    m = cyl_x(0, HEAD_T, 0, 0, HEAD_D / 2) + cyl_x(HEAD_T - 0.01, HEAD_T + L, 0, 0, r)
    m = m + Manifold.cylinder(0.6, r, r - 0.6).rotate((0, 90, 0)).translate((HEAD_T + L - 0.01, 0, 0))  # Einführfase
    flat = 0.5
    return (m - box(-1, 40, -10, 10, -10, -HEAD_D / 2 + flat)) ^ box(-1, 40, -10, 10, -r + flat, 10)


# ---------------------------------------------------------------- Ausgabe
def tm(m):
    me = m.to_mesh()
    return trimesh.Trimesh(np.asarray(me.vert_properties)[:, :3], np.asarray(me.tri_verts), process=False)


def to_bed(m):
    lo, hi = m.bounding_box()[:3], m.bounding_box()[3:]
    return m.translate((-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, -lo[2]))


def arrange(parts, gap=6.0, axis=1):
    out, pos = [], 0.0
    for p in parts:
        p = to_bed(p)
        bb = p.bounding_box()
        size = bb[3 + axis] - bb[axis]
        off = [0, 0, 0]; off[axis] = pos + size / 2
        out.append(p.translate(tuple(off)))
        pos += size + gap
    return to_bed(Manifold.compose(out))


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    print(f"Tiefe {D:.1f} mm, Achse y={Y_AXIS:.1f} z={Z_AXIS:.1f}, Rückwand {H_WALL:.1f} mm hoch")
    base = bauplatte()
    panel = staender()
    left, right = faecher(-SIDE_W, 2), faecher(W, 3)
    bins = [schale(*p) for p in pockets(-SIDE_W, 2)] + [schale(*p) for p in pockets(W, 3)]
    bins_pl = [b.translate((0, 0, BASE_H)) for b in bins]

    # --- Kollisionsprüfung Ständer gegen Bauplatte über den Schwenkbereich
    worst = 0.0
    for a in np.arange(0.5, OPEN_DEG - 0.4, 1.0):
        v = (rot_panel(panel, a) ^ base).volume(); worst = max(worst, v)
    over = (rot_panel(panel, OPEN_DEG + 2) ^ base).volume()
    closed = (panel.translate((0, 0, -0.05)) ^ base).volume()
    print(f"Schwenk 0.5–{OPEN_DEG - 0.5:.0f}°: max. Überschneidung {worst:.3f} mm³ | "
          f"bei {OPEN_DEG + 2:.0f}° {over:.1f} mm³ (Anschlag) | zu, 0.05 tiefer: {closed:.1f} mm³ (liegt auf)")
    bin_hit = sum((b ^ (left + right)).volume() for b in bins_pl)
    print(f"Schalen auf den Noppen: Überschneidung {bin_hit:.3f} mm³ (0 = Noppen passen in die Löcher)")
    rail_hit = ((left + right) ^ base).volume()
    print(f"Leisten in den Nuten: Überschneidung {rail_hit:.3f} mm³ (0 = Schiebesitz frei)")
    for nm, m in (("Bauplatte", base), ("Ständer", panel), ("Seite links", left), ("Seite rechts", right), ("Schale", bins[0])):
        print(f"  {nm}: {len(m.decompose())} Körper")

    # --- Drucke
    pin = stift()
    tests = [testblock(sd, hd, k + 1).translate((k * 22, 0, 0)) for k, (sd, hd) in enumerate(TEST_SIZES)]
    probes = [schalen_probe(hd, k + 1).translate((k * 38, 0, 0)) for k, hd in enumerate(BIN_HOLE_TEST)]
    plates = {
        "druck0_testblock-2x2_3-groessen": to_bed(Manifold.compose(tests)),
        "druck0b_schalen-probe_3-groessen": to_bed(Manifold.compose(probes)),
        "druck1_bauplatte": to_bed(base),
        "druck2_anleitungs-staender": to_bed(panel),   # Sichtseite (vorne) liegt unten
        "druck3_noppenplatte-links": to_bed(left),
        "druck4_noppenplatte-rechts": to_bed(right),
        "druck5_schalen-gross-2x": arrange(bins[:2]),
        "druck6_schalen-klein-3x": arrange(bins[2:], 4),
        "druck7_kleinteile_2-stifte": arrange([pin, pin], 5, 1),
        "druck0c_verbinder-probe": arrange(verbinder_probe(), 6, 1),
    }
    for name, m in plates.items():
        mesh = tm(m)
        check(mesh, name)
        p = OUT / f"{NAME}_{name}.stl"; mesh.export(p); print(f"  → {p.relative_to(ROOT)}")

    col = {"bauplatte": "#2b2b2b", "staender": "#3a3a3a", "module": "#2b2b2b", "schalen": "#efeae0"}
    sides = left + right
    preview({"bauplatte": tm(base), "staender": tm(rot_panel(panel, OPEN_DEG)), "module": tm(sides),
             "schalen": tm(Manifold.compose(bins_pl))}, OUT / f"{NAME}_vorschau-offen.png", col)
    preview({"bauplatte": tm(base), "staender": tm(panel), "module": tm(sides),
             "schalen": tm(Manifold.compose(bins_pl))}, OUT / f"{NAME}_vorschau-zu.png", col)


if __name__ == "__main__":
    main()
