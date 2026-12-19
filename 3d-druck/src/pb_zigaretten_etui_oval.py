"""Ovales Zigarettenetui „Gertraud“ – 10 King-Size-Zigaretten + normales Einweg-Feuerzeug.

Eigenentwurf, bewusst ohne Scharnier und ohne Montage:
  - Korpus (aufrecht gedruckt): 10 Bohrungen um ein Feuerzeugfach, oben ein ovaler Kragen
  - Stülpdeckel (kopfüber gedruckt) wird über den Kragen geschoben und rastet mit
    zwei Rastnasen an den langen Seiten hörbar ein; durch die Ovalform verdreht er sich nicht
  - keine Stützen, keine Kleinteile, kein Kleber

Aufruf: python3 3d-druck/src/pb_zigaretten_etui_oval.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, FillRule, JoinType, Manifold, OpType, set_circular_segments
from shapely.geometry import Point, Polygon

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import _render, export_parts, preview  # noqa: E402

set_circular_segments(128)

# ---------------------------------------------------------------- Parameter
# Zigaretten: King Size (in Österreich Standard) 84 mm, Ø ca. 7,8–8,0 mm
CIG_L = 84.0
CIG_HOLE = 8.6            # Bohrung (lose, auch für dickere Sorten)
CIG_PITCH = 9.6           # Mittenabstand (1 mm Steg)
# Feuerzeug: normales Einweg-Feuerzeug (BIC Maxi J26: 80 x 25 x 14,6 mm; Clipper, Tokai … kleiner)
LIGHTER_W, LIGHTER_D, LIGHTER_R = 26.5, 16.0, 4.0
LIGHTER_H = 82.0
FLOOR = 2.0               # Boden unter den Zigaretten
STICK_OUT = 25.0          # so weit schauen die Zigaretten aus dem Korpus (zum Greifen)
COLLAR_H = 9.0            # Kragen, über den der Deckel geschoben wird
COLLAR_WALL = 1.5         # min. Wand zwischen Bohrung und Kragen-Außenseite
LID_WALL = 1.8
CL = 0.25                 # Spiel Kragen ↔ Deckel (pro Seite)
TOP_CLEAR = 1.5
LID_TOP = 2.0
CH = 0.6                  # Fasen Unter-/Oberkante
SNAP_H = 0.45             # Rastnase (radial)
SNAP_LEN = 30.0           # Länge der Rastnase entlang der langen Seite
SNAP_Z = 4.0              # Höhe der Nase über Kragenunterkante

NAME = "Gertraud"
NAME_H = 16.0
NAME_DEPTH = 0.8
FONT = ROOT / "3d-druck/src/fonts/lobster-latin.ttf"

# Anordnung (länglich): Feuerzeug quer in der Mitte, links und rechts je 5 Zigaretten
# in zwei versetzten Reihen (2 + 2 + 1 an der Spitze)
DY = CIG_PITCH / 2
DX = np.sqrt(CIG_PITCH ** 2 - DY ** 2)
X1 = LIGHTER_W / 2 + 1.0 + CIG_HOLE / 2
CIG_POS = []
for sx in (-1, 1):
    CIG_POS += [(sx * X1, -DY), (sx * X1, DY), (sx * (X1 + CIG_PITCH), -DY), (sx * (X1 + CIG_PITCH), DY),
                (sx * (X1 + CIG_PITCH + DX), 0.0)]

COLLAR_TOP = FLOOR + CIG_L - STICK_OUT
ZS = COLLAR_TOP - COLLAR_H                   # Trennebene Korpus/Deckel
LIGHTER_TOP = FLOOR + CIG_L + 1.0
LIGHTER_FLOOR = LIGHTER_TOP - LIGHTER_H
LID_IN_TOP = max(FLOOR + CIG_L, LIGHTER_TOP) + TOP_CLEAR
H_TOTAL = LID_IN_TOP + LID_TOP
EPS = 0.05


# ---------------------------------------------------------------- Ellipsen-Größe bestimmen
def ellipse_poly(a, b, n=360):
    t = np.linspace(0, 2 * np.pi, n, endpoint=False)
    return np.column_stack([a * np.cos(t), b * np.sin(t)])


need = [Point(x, y).buffer(CIG_HOLE / 2 + COLLAR_WALL) for x, y in CIG_POS] + \
       [Point(0, 0).buffer(1).union(Polygon([(-LIGHTER_W / 2 - 1.5, -LIGHTER_D / 2 - 1.5),
                                             (LIGHTER_W / 2 + 1.5, -LIGHTER_D / 2 - 1.5),
                                             (LIGHTER_W / 2 + 1.5, LIGHTER_D / 2 + 1.5),
                                             (-LIGHTER_W / 2 - 1.5, LIGHTER_D / 2 + 1.5)]))]
best = None
for a in np.arange(max(x for x, _ in CIG_POS) + 5.9, 60, 0.25):    # kleinste Ellipsenfläche suchen
    for b in np.arange(LIGHTER_D / 2 + 1.5, 40, 0.1):
        if all(Polygon(ellipse_poly(a, b)).contains(c) for c in need):
            if best is None or a * b < best[0]:
                best = (a * b, a, b)
            break
_, A_C, B_C = best
A_O, B_O = A_C + CL + LID_WALL, B_C + CL + LID_WALL      # Außenmaß (Korpus = Deckel)


# ---------------------------------------------------------------- Helfer
def ell_cs(a, b):
    return CrossSection([ellipse_poly(a, b, 256).tolist()])


def prism(a, b, h, z0=0.0):
    return Manifold.extrude(ell_cs(a, b), h).translate((0, 0, z0))


def chamfered_oval(a, b, h, ch_bot=0.0, ch_top=0.0):
    m = prism(a, b, h)
    if ch_bot:
        m = m - (prism(a + 2, b + 2, ch_bot + EPS, -EPS) - Manifold.extrude(
            ell_cs(a - ch_bot, b - ch_bot), ch_bot + EPS, scale_top=((a + EPS) / (a - ch_bot),
                                                                     (b + EPS) / (b - ch_bot))).translate((0, 0, -EPS)))
    if ch_top:
        m = m - (prism(a + 2, b + 2, ch_top + EPS, h - ch_top) - Manifold.extrude(
            ell_cs(a + EPS, b + EPS), ch_top + EPS, scale_top=((a - ch_top) / (a + EPS),
                                                               (b - ch_top) / (b + EPS))).translate((0, 0, h - ch_top)))
    return m


def rrect(w, d, r):
    return CrossSection.square((w - 2 * r, d - 2 * r), center=True).offset(r, join_type=JoinType.Round)


def on_oval_warp(a, b, depth, z_mid):
    """Liefert warp-Funktion: (Bogen, Höhe, radial) → Punkt auf Ellipse vorne (-Y)."""
    t = np.linspace(-np.pi, 0, 4001)
    pts = np.column_stack([a * np.cos(t), b * np.sin(t)])
    s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))])
    s -= np.interp(-np.pi / 2, t, s)
    nrm = np.column_stack([b * np.cos(t), a * np.sin(t)])
    nrm /= np.linalg.norm(nrm, axis=1)[:, None]

    def f(v):
        tt = np.interp(v[:, 0], s, t)
        p = np.column_stack([a * np.cos(tt), b * np.sin(tt)])
        n = np.column_stack([b * np.cos(tt), a * np.sin(tt)])
        n /= np.linalg.norm(n, axis=1)[:, None]
        r = v[:, 2] - depth
        return np.column_stack([p[:, 0] + n[:, 0] * r, p[:, 1] + n[:, 1] * r, z_mid + v[:, 1]])
    return f


def name_cutter(text, height, z_mid, depth):
    from matplotlib.font_manager import FontProperties
    from matplotlib.textpath import TextPath
    tp = TextPath((0, 0), text, size=10, prop=FontProperties(fname=str(FONT)))
    polys = [np.asarray(p) for p in tp.to_polygons() if len(p) > 2]
    allp = np.vstack(polys)
    lo, hi = allp.min(0), allp.max(0)
    k = height / (hi[1] - lo[1])
    polys = [((p - (lo + hi) / 2) * k).tolist() for p in polys]
    m = Manifold.extrude(CrossSection(polys, FillRule.EvenOdd), 2 * depth).refine_to_length(0.8)
    w = m.warp_batch(on_oval_warp(A_O, B_O, depth, z_mid))
    assert not w.is_empty() and w.volume() > 0, "Schrift-Wickelung fehlgeschlagen"
    print(f"Schrift '{text}': {(hi[0]-lo[0])*k:.1f} x {height:.1f} mm, {depth} mm tief")
    return w


def ridge(a, b, z0, h, depth, length, sign):
    """Rastleiste: Ellipse a,b um 'depth' nach außen, dreieckiges Profil, auf |x|<length/2 begrenzt."""
    lower = Manifold.extrude(ell_cs(a, b), h / 2, scale_top=((a + depth) / a, (b + depth) / b))
    upper = Manifold.extrude(ell_cs(a + depth, b + depth), h / 2, scale_top=(a / (a + depth), b / (b + depth)))
    m = (lower + upper.translate((0, 0, h / 2))).translate((0, 0, z0))
    box = Manifold.cube((length, 50, h + 1)).translate((-length / 2, 0 if sign > 0 else -50, z0 - 0.5))
    return (m - prism(a - 0.3, b - 0.3, h + 1, z0 - 0.5)) ^ box


def to_tm(m):
    mesh = m.to_mesh()
    return trimesh.Trimesh(np.asarray(mesh.vert_properties)[:, :3], np.asarray(mesh.tri_verts),
                           process=False)


# ---------------------------------------------------------------- Korpus
body = chamfered_oval(A_O, B_O, ZS, ch_bot=CH) + prism(A_C, B_C, COLLAR_H + EPS, ZS - EPS)
# Kragen-Oberkante außen anfasen (Deckel findet leichter drauf)
body = body - (prism(A_C + 2, B_C + 2, 1.0 + EPS, COLLAR_TOP - 1.0) - Manifold.extrude(
    ell_cs(A_C + EPS, B_C + EPS), 1.0 + EPS, scale_top=((A_C - 1) / A_C, (B_C - 1) / B_C)).translate(
    (0, 0, COLLAR_TOP - 1.0)))
for (x, y) in CIG_POS:
    body = body - Manifold.cylinder(COLLAR_TOP, CIG_HOLE / 2).translate((x, y, FLOOR))
    body = body - Manifold.cylinder(1.0 + EPS, CIG_HOLE / 2, CIG_HOLE / 2 + 1.0).translate((x, y, COLLAR_TOP - 1.0))
body = body - Manifold.extrude(rrect(LIGHTER_W, LIGHTER_D, LIGHTER_R), COLLAR_TOP).translate((0, 0, LIGHTER_FLOOR))
body = body - Manifold.extrude(rrect(LIGHTER_W + 2, LIGHTER_D + 2, LIGHTER_R + 1), 1.0 + EPS,
                               scale_top=(LIGHTER_W / (LIGHTER_W + 2), LIGHTER_D / (LIGHTER_D + 2))
                               ).rotate((180, 0, 0)).translate((0, 0, COLLAR_TOP + EPS))
# Rastleisten an beiden langen Seiten
SNAP_Z0 = ZS + SNAP_Z - 0.9
for sg in (-1, 1):
    body = body + ridge(A_C, B_C, SNAP_Z0, 1.8, SNAP_H, SNAP_LEN, sg)
body = body - name_cutter(NAME, NAME_H, ZS / 2 + 1.0, NAME_DEPTH)

# ---------------------------------------------------------------- Deckel
A_I, B_I = A_C + CL, B_C + CL
lid = chamfered_oval(A_O, B_O, H_TOTAL - ZS, ch_top=CH).translate((0, 0, ZS))
lid = lid - prism(A_I, B_I, LID_IN_TOP - ZS + EPS, ZS - EPS)
# Einführfase innen unten
lid = lid - Manifold.extrude(ell_cs(A_I + 0.6, B_I + 0.6), 0.6 + EPS,
                             scale_top=(A_I / (A_I + 0.6), B_I / (B_I + 0.6))).translate((0, 0, ZS - EPS))
# Rastnuten (etwas größer als die Leisten)
for sg in (-1, 1):
    lid = lid - ridge(A_I - 0.05, B_I - 0.05, SNAP_Z0 - 0.3, 2.4, SNAP_H + 0.2, SNAP_LEN + 4, sg)

# ---------------------------------------------------------------- Prüfungen
print(f"Außenmaß: {2*A_O:.1f} x {2*B_O:.1f} mm, Höhe geschlossen {H_TOTAL:.1f} mm "
      f"(Korpus {COLLAR_TOP:.1f}, Deckel {H_TOTAL-ZS:.1f})")
print(f"10 Zigaretten ragen {STICK_OUT:.0f} mm heraus, Feuerzeug {LIGHTER_TOP-COLLAR_TOP:.0f} mm")
print("Teile Korpus/Deckel:", len(body.decompose()), len(lid.decompose()))
print("Überschneidung geschlossen:", round((body ^ lid).volume(), 3), "mm³")
for dz in (2.0, 4.0, 6.0):
    print(f"  Deckel {dz} mm angehoben – Überdeckung Rastnase:", round((body ^ lid.translate((0, 0, dz))).volume(), 2), "mm³")
rad_gap = (body - Manifold.batch_boolean([ridge(A_C, B_C, SNAP_Z0, 1.8, SNAP_H, SNAP_LEN, s) for s in (-1, 1)],
                                         OpType.Add)).min_gap(lid, 1.0)
print("min. Abstand ohne Rastleisten:", round(rad_gap, 3), "(0 = Deckel liegt auf der Schulter auf)")

# ---------------------------------------------------------------- Export
out = ROOT / "3d-druck"
export_parts({"einfarbig": to_tm(body)}, out / f"zigaretten-etui-oval_korpus_{COLLAR_TOP:.0f}mm")
export_parts({"einfarbig": to_tm(lid.rotate((180, 0, 0)))}, out / f"zigaretten-etui-oval_deckel_{H_TOTAL-ZS:.0f}mm")

cigs = Manifold.batch_boolean([Manifold.cylinder(CIG_L, 3.9).translate((x, y, FLOOR + 0.1)) for x, y in CIG_POS],
                              OpType.Add)
filt = Manifold.batch_boolean([Manifold.cylinder(25, 3.95).translate((x, y, FLOOR + CIG_L - 25 + 0.1))
                               for x, y in CIG_POS], OpType.Add)
lighter = Manifold.extrude(rrect(25, 14.6, 3.5), LIGHTER_H - 1).translate((0, 0, LIGHTER_FLOOR + 0.1))
scene = {"korpus": to_tm(body), "zig": to_tm(cigs - filt), "filter": to_tm(filt), "fz": to_tm(lighter),
         "deckel": to_tm(lid.translate((A_O * 2 + 12, 0, -ZS)))}
cols = {"korpus": "#6b5bd6", "deckel": "#8f80f0", "zig": "#f2efe8", "filter": "#e0a458", "fz": "#d43a2f"}
import matplotlib  # noqa: E402
matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
fig, axs = plt.subplots(1, 2, figsize=(13, 7), dpi=110)
axs[0].imshow(_render(scene, cols, 800, 22, -60)); axs[0].set_title("offen"); axs[0].axis("off")
axs[1].imshow(_render({"korpus": to_tm(body), "deckel": to_tm(lid)}, cols, 800, 12, -90))
axs[1].set_title("geschlossen (vorne)"); axs[1].axis("off")
fig.savefig(out / "zigaretten-etui-oval_ansicht.png", bbox_inches="tight", facecolor="white")
plt.close(fig)
print("Ansicht:", out / "zigaretten-etui-oval_ansicht.png")
