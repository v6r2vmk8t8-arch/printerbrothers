"""PB Noppen-Bautisch: modulares Bau-Tablett für Klemmbausteine mit klappbarem Anleitungs-Ständer.

Eigenentwurf (Funktionsprinzip: Bauplatte + Sortierfächer + Buchstütze), mehrteilig für den
Bambu Lab A1 mini (180 x 180 mm). Alle Teile ohne Stützen.

Aufbau (Gesamtmaß zusammengesteckt ca. 388 x 169 mm):
  [Fächer links: 2 Schalen] [Bauplatte 20x16 Noppen + Ständer] [Fächer rechts: 3 Schalen]
  - Die drei Grundmodule werden unten mit Schwalbenschwanz-Keilen (Druck 7) verbunden.
  - Der Ständer sitzt hinten auf zwei Steckstiften (Druck 7) in den Lagerböcken der Bauplatte.
    Geöffnet lehnt er 20° nach hinten an der Rückwand (Anschlag), die Anleitung steht unten in
    der Ablagerinne. Zugeklappt liegt er als Deckel über den Noppen.
  - Die Stiftköpfe werden von den Fächer-Modulen verdeckt, sobald alles zusammengesteckt ist.

Hinweis: „LEGO“ ist eine geschützte Marke – im Shop z. B. „Noppen-Bautisch“ nennen.

Aufruf:  python3 3d-druck/src/pb_noppen_bautisch.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, JoinType, Manifold, set_circular_segments

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import check, preview  # noqa: E402

set_circular_segments(64)
OUT = ROOT / "3d-druck/noppen-bautisch"
NAME = "pb-noppen-bautisch"

# ---------------------------------------------------------------- Maße
PITCH = 8.0
NX, NY = 20, 16            # Noppen (160 x 128 mm Baufläche)
STUD_D = 4.95              # nach Testdruck Noppen-Ring (stehend gedruckt)
STUD_H = 2.0
STUD_CH = 0.25

W = 168.0                  # Breite Bauplatte
BASE_H = 8.0               # Höhe Grundkörper (alle Module)
RIM = 3.0                  # Randbreite
RIM_TOP = 12.0             # Oberkante Rand = Auflage des zugeklappten Ständers
STUD_Y0 = RIM + 0.5        # Beginn Noppenfeld
LIP_T, LIP_TOP = 3.0, 11.0 # Kante vor der Anleitungs-Rinne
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

# Fächer-Module
SIDE_W = 110.0
POCKET = 3.0               # Tiefe der Schalen-Mulden
EDGE, DIV = 4.0, 3.0       # Rand / Steg zwischen den Mulden
BIN_CL = 0.4               # Spiel Schale <-> Mulde je Seite
BIN_H = 28.0
BIN_WALL, BIN_FLOOR = 1.6, 1.6
BIN_R = 6.0                # Eckradius Schale

# Verbinder
KEY_DEPTH, KEY_T, KEY_CL = 4.0, 3.8, 0.15
KEY_Y = (35.0, 125.0)

CORNER_R = 10.0            # Außenecken Gesamttisch

# abgeleitete Größen
Z_AXIS = RIM_TOP + BARREL_R                      # Plattenunterseite liegt auf dem Rand
Y_STUD_END = STUD_Y0 + NY * PITCH
Y_LIP0 = Y_STUD_END + 1.0
Y_AXIS = Y_LIP0 + LIP_T + TRAY + BARREL_R + 0.5
Y_WALL = Y_AXIS + BARREL_R + WALL_GAP
D = Y_WALL + WALL_T                              # Tiefe aller Module


def wall_height():
    """Höhe der Rückwand, an deren Oberkante die Platten-Rückseite bei OPEN_DEG anliegt."""
    t = np.radians(OPEN_DEG)
    u = np.array([np.cos(t), np.sin(t)])          # Plattenrichtung (y_rel nach vorn, z)
    n = np.array([-np.sin(t), np.cos(t)])         # Normale (zugeklappt = oben)
    back = -(BARREL_R - PANEL_T)                  # Rückseite der Platte bei n = -0.5
    yr = -(Y_WALL - Y_AXIS)
    s = (yr - back * n[0]) / u[0]
    return Z_AXIS + s * u[1] + back * n[1]


H_WALL = wall_height()


# ---------------------------------------------------------------- Helfer
def box(x0, x1, y0, y1, z0, z1):
    return Manifold.cube((x1 - x0, y1 - y0, z1 - z0)).translate((x0, y0, z0))


def cyl_x(x0, x1, y, z, r):
    return Manifold.cylinder(x1 - x0, r, r).rotate((0, 90, 0)).translate((x0, y, z))


def rrect(x0, x1, y0, y1, r):
    cs = CrossSection.square((x1 - x0, y1 - y0)).translate((x0, y0))
    return cs.offset(-r, JoinType.Round).offset(r, JoinType.Round) if r > 0 else cs


FOOT = rrect(-SIDE_W, W + SIDE_W, 0, D, CORNER_R)   # Gesamt-Grundriss (runde Außenecken)


def slab(x0, x1, h):
    return Manifold.extrude(FOOT ^ rrect(x0, x1, -1, D + 1, 0), h)


BOWTIE = [(-12, -7), (0, -4), (12, -7), (12, 7), (0, 4), (-12, 7)]


def key_pockets():
    cs = CrossSection([BOWTIE])
    out = []
    for xj in (0.0, W):
        for y in KEY_Y:
            out.append(Manifold.extrude(cs, KEY_DEPTH + 0.01).translate((xj, y, -0.01)))
    return Manifold.compose(out)


def key_part():
    cs = CrossSection([BOWTIE]).offset(-KEY_CL, JoinType.Miter)
    return Manifold.extrude(cs, KEY_T)


# ---------------------------------------------------------------- Bauplatte
def bauplatte():
    m = slab(0, W, BASE_H)
    # Rand vorne + seitlich bis zur Kante
    rim = box(0, W, 0, RIM, BASE_H - 0.01, RIM_TOP) + box(0, RIM, 0, Y_LIP0, BASE_H - 0.01, RIM_TOP) \
        + box(W - RIM, W, 0, Y_LIP0, BASE_H - 0.01, RIM_TOP)
    notch = Manifold.cylinder(RIM + 2, 25, 25).rotate((-90, 0, 0)).translate((W / 2, -1, BASE_H + 0.6 + 25))
    m = m + (rim - notch)
    # Noppen
    r = STUD_D / 2
    stud = Manifold.cylinder(STUD_H - STUD_CH + 0.01, r, r) + \
        Manifold.cylinder(STUD_CH, r, r - STUD_CH).translate((0, 0, STUD_H - STUD_CH))
    x0 = W / 2 - (NX - 1) / 2 * PITCH
    studs = [stud.translate((x0 + i * PITCH, STUD_Y0 + PITCH / 2 + j * PITCH, BASE_H - 0.01))
             for i in range(NX) for j in range(NY)]
    m = m + Manifold.compose(studs)
    # Kante vor der Ablagerinne
    m = m + box(RIM, W - RIM, Y_LIP0, Y_LIP0 + LIP_T, BASE_H - 0.01, LIP_TOP)
    # Lagerböcke mit Stiftloch + Senkung für den Kopf
    for xa, xb, xo, sgn in ((0, BLOCK_W, 0, 1), (W - BLOCK_W, W, W, -1)):
        blk = box(xa, xb, Y_AXIS - 7, D, BASE_H - 0.01, Z_AXIS + 7)
        blk = blk - cyl_x(xa - 1, xb + 1, Y_AXIS, Z_AXIS, HOLE_PRESS / 2)
        cb = cyl_x(-HEAD_T - 0.2, HEAD_T + 0.2, Y_AXIS, Z_AXIS, HEAD_D / 2 + 0.3)
        blk = blk - cb.translate((xo, 0, 0))
        m = m + blk
    # Rückwand = Anschlag (Oberkante vorne leicht gerundet)
    wall = box(0, W, Y_WALL, D, BASE_H - 0.01, H_WALL - 1.0) + \
        cyl_x(0, W, Y_WALL + 1.0, H_WALL - 1.0, 1.0) + box(0, W, Y_WALL + 1.0, D, H_WALL - 1.5, H_WALL)
    m = m + wall
    return m - key_pockets()


# ---------------------------------------------------------------- Ständer (zugeklappte Lage)
PX0, PX1 = BLOCK_W + SIDE_GAP, W - BLOCK_W - SIDE_GAP
LP = Y_AXIS + OVERHANG                           # Länge ab Drehachse bis Vorderkante


def staender():
    plate = Manifold.extrude(rrect(PX0, PX1, -OVERHANG, Y_AXIS + 20, 6), PANEL_T) \
        .translate((0, 0, Z_AXIS - BARREL_R)) ^ (box(PX0, PX1, -OVERHANG - 1, Y_AXIS, 0, 99))
    m = plate + cyl_x(PX0, PX1, Y_AXIS, Z_AXIS, BARREL_R)
    m = m - cyl_x(PX0 - 1, PX0 + PIN_IN + 0.5, Y_AXIS, Z_AXIS, HOLE_FREE / 2)
    m = m - cyl_x(PX1 - PIN_IN - 0.5, PX1 + 1, Y_AXIS, Z_AXIS, HOLE_FREE / 2)
    # Griffmulde vorne in der Oberseite (zum Aufklappen)
    m = m - Manifold.cylinder(40, 14, 14).rotate((0, 90, 0)).translate((W / 2 - 20, -OVERHANG - 6, Z_AXIS - BARREL_R + PANEL_T + 12.2))
    return m


def rot_panel(m, deg):
    return m.translate((0, -Y_AXIS, -Z_AXIS)).rotate((-deg, 0, 0)).translate((0, Y_AXIS, Z_AXIS))


# ---------------------------------------------------------------- Fächer-Module + Schalen
def pockets(x0, n):
    ys = (D - 2 * EDGE - (n - 1) * DIV) / n
    return [(x0 + EDGE, x0 + SIDE_W - EDGE, EDGE + k * (ys + DIV), EDGE + k * (ys + DIV) + ys) for k in range(n)]


def faecher(x0, n):
    m = slab(x0, x0 + SIDE_W, BASE_H)
    for (a, b, c, d) in pockets(x0, n):
        m = m - Manifold.extrude(rrect(a, b, c, d, BIN_R + BIN_CL), POCKET + 1).translate((0, 0, BASE_H - POCKET))
    return m - key_pockets()


def schale(a, b, c, d):
    a, b, c, d = a + BIN_CL, b - BIN_CL, c + BIN_CL, d - BIN_CL
    outer = Manifold.extrude(rrect(a, b, c, d, BIN_R), BIN_H)
    ch = Manifold.extrude(rrect(a + 0.4, b - 0.4, c + 0.4, d - 0.4, BIN_R - 0.4), 0.41)   # Fase unten
    outer = outer - Manifold.extrude(rrect(a - 5, b + 5, c - 5, d + 5, 0), 0.4) + ch
    inner = Manifold.extrude(rrect(a + BIN_WALL, b - BIN_WALL, c + BIN_WALL, d - BIN_WALL, BIN_R - BIN_WALL), BIN_H)
    return outer - inner.translate((0, 0, BIN_FLOOR))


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
    bins_pl = [b.translate((0, 0, BASE_H - POCKET)) for b in bins]

    # --- Kollisionsprüfung Ständer gegen Bauplatte über den Schwenkbereich
    worst = 0.0
    for a in np.arange(0.5, OPEN_DEG - 0.4, 1.0):
        v = (rot_panel(panel, a) ^ base).volume(); worst = max(worst, v)
    over = (rot_panel(panel, OPEN_DEG + 2) ^ base).volume()
    closed = (panel.translate((0, 0, -0.05)) ^ base).volume()
    print(f"Schwenk 0.5–{OPEN_DEG - 0.5:.0f}°: max. Überschneidung {worst:.3f} mm³ | "
          f"bei {OPEN_DEG + 2:.0f}° {over:.1f} mm³ (Anschlag) | zu, 0.05 tiefer: {closed:.1f} mm³ (liegt auf)")
    bin_hit = sum((b ^ (left + right)).volume() for b in bins_pl)
    print(f"Schalen in Mulden: Überschneidung {bin_hit:.3f} mm³")

    # --- Drucke
    pin = stift()
    plates = {
        "druck1_bauplatte": to_bed(base),
        "druck2_anleitungs-staender": to_bed(panel),   # Sichtseite (vorne) liegt unten
        "druck3_faecher-links": to_bed(left),
        "druck4_faecher-rechts": to_bed(right),
        "druck5_schalen-gross-2x": arrange(bins[:2]),
        "druck6_schalen-klein-3x": arrange(bins[2:]),
        "druck7_kleinteile_2-stifte_4-keile": arrange([pin, pin, key_part(), key_part(), key_part(), key_part()], 5, 1),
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
