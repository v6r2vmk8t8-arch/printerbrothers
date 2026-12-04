"""Großer Looping (~10 cm hoch, 72 mm breit) für GraviTrax-kompatible Kugelbahnen.

Steht auf einem Sechseck-Platz; die Looping-Seiten ragen ab 18 mm Höhe über die beiden
Nachbarfelder (Ein-/Auslauf), dort passen Schienen darunter durch. Im Schienen-Schlitz läuft
die Rinne gerade, damit die Kugel ohne Kante aus der Schiene rollt.

Schnittstellen nach einem bewährten kompatiblen Teil vermessen („Flat High Speed Curve“ v2.1):
  - Sechseck 60 mm Schlüsselweite, 15 mm hoch; Unterseite mit Sechseck-Nut für den separaten Fuß
  - Fuß (eigenes Teil): Ring in die Nut kleben, 6 Rastnasen (3 mm) greifen auf die Bodenplatte
  - Schienen-Anschluss an zwei gegenüberliegenden Seiten: 13,5 mm Schlitz + 2 Taschen mit Lippe,
    Rinnenboden 3,3 mm über Kachel-Unterseite

Bahn: Einlauf (Seite -x) -> sanfter S-Bogen -> fast runder Looping (Helix, seitlicher Versatz
über die Spitze) -> S-Bogen -> Auslauf (Seite +x). Engster Radius ~27 mm. In beide Richtungen befahrbar. Rinne zu ~75 % geschlossen
(Öffnung 10,8 mm < Kugel), Öffnung zeigt im Looping zur Mitte.

Druck: stehend, Looping nach oben; Baumstützen nur innen unter der Looping-Spitze.
Aufruf:  python3 3d-druck/src/pb_gravi_looping.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from scipy.interpolate import CubicSpline
from manifold3d import CrossSection, JoinType, Manifold, OpType, set_circular_segments

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import check  # noqa: E402

OUT = ROOT / "3d-druck/gravi-looping"
set_circular_segments(28)

# ---------------------------------------------------------------- Schnittstelle (vermessen)
APOTHEM = 30.0        # halbe Schlüsselweite der Kachel
TILE_H = 15.0
TOP_CHAMFER = 1.5
FLOOR = 3.3           # Rinnenboden am Anschluss über Unterseite
GROOVE_OUT, GROOVE_IN, GROOVE_D = 15.55, 11.19, 2.3     # Nut für den Fuß (Apotheme, Tiefe)
SLOT_W, SLOT_X0 = 6.75, 22.2                           # Schienen-Schlitz: |y| <= 6.75, ab x = 22,2
POCKET_Y, POCKET_X, POCKET_Z = (3.15, 6.75), (23.0, 29.0), 1.0
LIP_TOP = 2.8         # Lippe an der Außenkante (x 29..30)
# Fuß
FOOT_RING_OUT, FOOT_RING_IN, FOOT_RING_T = 15.15, 11.45, 2.0
TAB_IN, TAB_OUT, TAB_LEN, TAB_H = 13.0, 15.0, 11.8, 3.0

# ---------------------------------------------------------------- Bahn
BALL_R = 6.8          # Rinnen-Innenradius (Kugel 12,7 mm + Spiel)
WALL = 1.8
OPEN_W = 10.8         # Öffnung (kleiner als die Kugel)
Z0 = FLOOR + BALL_R   # Kugelmitte am Anschluss
LOOP_A, LOOP_B = 36.0, 40.0   # Halbachsen (Kugelmitte): 72 breit, 80 hoch – ragt seitlich über die Nachbarfelder
S1 = SLOT_X0          # Bogen beginnt erst am Schlitzende – gerade aus der Schiene, keine Kante
# Seitlicher Versatz y(d) über den Weg d ab Schlitzende (Looping-Fuß bei d = 22,2), optimiert auf:
# Rinnen-Abstand >= 14,9 mm, engster Radius möglichst groß (26,6 mm), Looping-Rohr berührt weder
# die schrägen Nachbarkacheln noch den Schienenbereich (Schlitz + Schiene bis 15 mm Höhe).
LAT_D = (0.0, 7.0, 14.0, 22.2, 32.0, 45.0, 68.17)
LAT_Y = (0.0, 0.93, 3.83, 8.98, 12.91, 14.11, 10.98)
DRIFT = (0.3, 0.7)    # Wechsel der Seite passiert über die Spitze


def ease(t):
    return (1 - np.cos(np.pi * np.clip(t, 0, 1))) / 2


_LAT = CubicSpline(LAT_D, LAT_Y, bc_type="clamped")


def lane_y(d):
    """Seitlicher Versatz nach Weg d ab Schlitzende (davor gerade, danach konstant)."""
    d = np.asarray(d, float)
    return np.where(d <= 0, 0.0, np.where(d >= LAT_D[-1], LAT_Y[-1], _LAT(np.clip(d, 0, LAT_D[-1]))))


def track():
    """Punkte, Tangenten, Öffnungsrichtung, ist_looping."""
    pts = []
    c = Z0 + LOOP_B
    for x in np.linspace(-APOTHEM - 1, 0, 80, endpoint=False):
        pts.append(((x, -lane_y(x + S1), Z0), (0, 0, 1), False))
    t = np.linspace(0, 2 * np.pi, 900, endpoint=False)
    E = np.c_[LOOP_A * np.sin(t), c - LOOP_B * np.cos(t)]
    sl = np.r_[0, np.cumsum(np.linalg.norm(np.diff(E, axis=0), axis=1))]
    per = sl[-1] + np.linalg.norm(E[0] - E[-1])
    for (x, z), sk in zip(E, sl):
        u = sk / per
        drift = ease((u - DRIFT[0]) / (DRIFT[1] - DRIFT[0]))
        y_in, y_out = -lane_y(S1 + sk), lane_y(S1 + per - sk)
        y = y_in * (1 - drift) + y_out * drift
        o = np.array([-x / LOOP_A ** 2, 0, (c - z) / LOOP_B ** 2])   # zur Mitte (Ellipsen-Normale)
        pts.append(((x, y, z), tuple(o / np.linalg.norm(o)), True))
    for x in np.linspace(0, APOTHEM + 1, 80):
        pts.append(((x, lane_y(S1 - x), Z0), (0, 0, 1), False))
    P = np.array([p for p, _, _ in pts]); O = np.array([o for _, o, _ in pts]); L = np.array([l for _, _, l in pts])
    T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]
    O = O - (O * T).sum(1)[:, None] * T; O /= np.linalg.norm(O, axis=1)[:, None]
    return P, T, O, L


def sweep_spheres(P, r, idx=None):
    idx = range(len(P)) if idx is None else idx
    idx = list(idx)
    balls = {i: Manifold.sphere(r).translate(tuple(P[i])) for i in idx}
    hulls = [Manifold.batch_hull([balls[a], balls[b]]) for a, b in zip(idx[:-1], idx[1:])]
    return Manifold.batch_boolean(hulls, OpType.Add)


def sweep_slot(P, T, O, width, lengths):
    boxes = []
    for p, t, o, length in zip(P, T, O, lengths):
        b = np.cross(t, o)
        m = Manifold.cube((0.6, width, length)).translate((-0.3, -width / 2, 0))
        mat = [[t[0], b[0], o[0], p[0]], [t[1], b[1], o[1], p[1]], [t[2], b[2], o[2], p[2]]]
        boxes.append(m.transform(mat))
    hulls = [Manifold.batch_hull([a, b]) for a, b in zip(boxes[:-1], boxes[1:])]
    return Manifold.batch_boolean(hulls, OpType.Add)


def hexagon(apothem, round_r=0.0):
    cs = CrossSection.circle(apothem / np.cos(np.pi / 6), 6).rotate(30)   # Flächen senkrecht zu x
    if round_r:
        cs = cs.offset(-round_r, JoinType.Miter).offset(round_r, JoinType.Round)
    return cs


def tile_body():
    lower = Manifold.extrude(hexagon(APOTHEM, 2.0), TILE_H - TOP_CHAMFER)
    upper = Manifold.extrude(hexagon(APOTHEM - TOP_CHAMFER, 0.6), 0.01).translate((0, 0, TILE_H - 0.01))
    return Manifold.batch_hull([lower, upper])


def rail_socket(sign):
    """Schienen-Anschluss an der Seite x = sign*30."""
    box = lambda x0, x1, y0, y1, z0, z1: Manifold.cube((x1 - x0, y1 - y0, z1 - z0)).translate((x0, y0, z0))
    parts = [box(SLOT_X0, APOTHEM + 1, -SLOT_W, SLOT_W, FLOOR, TILE_H + 0.5)]   # nur durch die Kachel
    for s in (-1, 1):
        y0, y1 = sorted((s * POCKET_Y[0], s * POCKET_Y[1]))
        parts.append(box(POCKET_X[0], POCKET_X[1], y0, y1, POCKET_Z, FLOOR + 0.01))
        parts.append(box(POCKET_X[1] - 0.01, APOTHEM + 1, y0, y1, LIP_TOP, FLOOR + 0.01))
    m = Manifold.batch_boolean(parts, OpType.Add)
    return m if sign > 0 else m.rotate((0, 0, 180))


def build_looping():
    P, T, O, L = track()
    loop_idx = np.where(L)[0]
    outer = sweep_spheres(P, BALL_R + WALL, range(loop_idx[0] - 3, loop_idx[-1] + 4))
    inner = sweep_spheres(P, BALL_R)
    # Öffnung: im Looping durch die ganze Wand; auf den Fahrspuren nur bis knapp über die Kachel,
    # damit sie nicht in die benachbarte Looping-Wand schneidet (sanfter Übergang am Looping-Fuß)
    full, lane = BALL_R + WALL + 1.5, TILE_H + 1.0 - Z0
    lengths = np.where(L, full, lane + (full - lane) * np.clip(1 - np.abs(P[:, 0]) / 6.0, 0, 1))
    slot = sweep_slot(P, T, O, OPEN_W, lengths)
    body = tile_body() + outer
    groove = Manifold.extrude(hexagon(GROOVE_OUT, 0.6) - hexagon(GROOVE_IN, 0.6), GROOVE_D).translate((0, 0, -0.01))
    m = body - inner - slot - rail_socket(1) - rail_socket(-1) - groove
    m = m ^ Manifold.cube((200, 200, 200)).translate((-100, -100, 0))
    return max(m.decompose(), key=lambda k: k.volume()), P   # lose Splitter am Looping-Fuß verwerfen


def build_foot():
    ring = Manifold.extrude(hexagon(FOOT_RING_OUT, 0.5) - hexagon(FOOT_RING_IN, 0.5), FOOT_RING_T)
    tabs = []
    for k in range(6):
        tab = Manifold.cube((TAB_OUT - TAB_IN, TAB_LEN, TAB_H + 0.05)).translate((TAB_IN, -TAB_LEN / 2, FOOT_RING_T - 0.05))
        tabs.append(tab.rotate((0, 0, 60 * k)))
    return ring + Manifold.batch_boolean(tabs, OpType.Add)   # gedruckt: Ring unten, Nasen oben


def mesh_of(m):
    g = m.to_mesh()
    return trimesh.Trimesh(np.asarray(g.vert_properties)[:, :3], np.asarray(g.tri_verts), process=False)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    loop, P = build_looping()
    foot = build_foot()
    name = f"pb-gravi-looping_{loop.bounding_box()[5]:.0f}mm"
    ml, mf = mesh_of(loop), mesh_of(foot)
    ml.export(OUT / f"{name}_looping.stl")
    mf.export(OUT / f"{name}_fuss.stl")
    check(ml, "Looping"); check(mf, "Fuß")
    print("Teile:", len(loop.decompose()), "| Looping-Spitze Kugelmitte z =", round(P[:, 2].max(), 1),
          "| Gesamthöhe mit Fuß =", round(ml.bounds[1][2] + TAB_H, 1), "mm")


if __name__ == "__main__":
    main()
