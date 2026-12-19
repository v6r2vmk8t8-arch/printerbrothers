"""Zigarettenetui „Gertraud“ mit Klappdeckel (print-in-place) und Feuerzeughalter außen.

Eigenentwurf:
  - längliche Ovalform (Stadion), 12 King-Size-Zigaretten (84 mm) in zwei Reihen
  - Klappdeckel mit mitgedrucktem Scharnier: Etui wird AUFGEKLAPPT in einem Stück gedruckt,
    Deckel und Korpus stehen nebeneinander, der Stift ist Teil des Korpus und läuft mit 0,45 mm
    Spiel im Deckel-Knöchel → nach dem Druck einmal vorsichtig bewegen, fertig. Kein Zusammenbau.
  - Deckel rastet vorne mit einer Leiste hörbar ein, Daumenlasche zum Öffnen
  - Feuerzeug steckt außen in einer Tasche an der Stirnseite, Kopf (Reibrad/Drücker) bleibt frei
    → anzünden, ohne es herauszunehmen
  - keine Stützen nötig

Aufruf: python3 3d-druck/src/pb_zigaretten_etui_klapp.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, FillRule, JoinType, Manifold, OpType, set_circular_segments

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import _render, export_parts  # noqa: E402

set_circular_segments(128)

# ---------------------------------------------------------------- Parameter
CIG_L = 84.0              # King Size
CIG_HOLE = 8.6
PITCH = 9.6
N_ROW = 6                 # Zigaretten pro Reihe (2 Reihen → 12)
FLOOR = 2.0
COLLAR_H = 8.0            # Kragen am Korpus, über den der Deckel greift
LID_WALL = 1.8
CL = 0.25                 # Spiel Kragen ↔ Deckel
TOP_CLEAR = 1.5
LID_TOP = 2.0
CH = 0.6

# Feuerzeugtasche (normales Einweg-Feuerzeug, z. B. BIC Maxi 80 x 25,5 x 14,5 mm)
LT_X, LT_Y, LT_R = 15.4, 26.0, 4.5     # Innenmaß Tasche (X = Dicke, Y = Breite)
LT_WALL = 1.6
LT_TOP = 56.0             # Oberkante Tasche → Feuerzeugkopf ragt ~25 mm heraus
LT_RIB = 0.45             # Klemmrippen

# Scharnier (print-in-place)
RK = 4.5                  # Knöchelradius
PIN_R = 1.75              # Stift Ø 3,5
PIN_CL = 0.45             # radiales Spiel Stift
AX_GAP = 0.5              # axiales Spiel zwischen Knöcheln
CUT_CL = 0.5              # Freischnitt um fremde Knöchel
KN_L = 7.5                # Deckelknöchel |x| < KN_L
KN_O = 22.0               # Korpusknöchel KN_L+AX_GAP < |x| < KN_O

# Rastung + Lasche vorne
SNAP_H, SNAP_LEN, SNAP_Z = 0.5, 30.0, 3.5

NAME = "Gertraud"
NAME_H = 12.0
NAME_DEPTH = 0.8
FONT = ROOT / "3d-druck/src/fonts/lobster-latin.ttf"

# ---------------------------------------------------------------- abgeleitete Maße
C = (N_ROW - 1) / 2 * PITCH            # Mittelpunkt der Stirn-Halbkreise
YROW = PITCH / 2
B_O = LT_Y / 2 + LT_WALL               # halbe Tiefe außen (= Feuerzeugtasche)
B_C = B_O - LID_WALL - CL              # Kragen
assert B_C >= YROW + CIG_HOLE / 2 + 1.5, "Kragenwand zu dünn"
CIG_POS = [(x, s * YROW) for s in (-1, 1) for x in (np.arange(N_ROW) - (N_ROW - 1) / 2) * PITCH]

LID_IN_TOP = FLOOR + CIG_L + TOP_CLEAR
H = LID_IN_TOP + LID_TOP               # Gesamthöhe geschlossen
ZS = H / 2                             # Trennebene in halber Höhe → aufgeklappt flach druckbar
COLLAR_TOP = ZS + COLLAR_H
YA = B_O + 1.5                         # Scharnierachse (parallel X) bei (YA, ZS)
X_END = C + B_O                        # Stirnseite Korpus/Deckel
XP = X_END + 0.6 + LT_WALL             # Innenkante Tasche (0,6 mm Luft zum Deckel)
EPS = 0.05


# ---------------------------------------------------------------- Helfer
def stadium(c, b):
    return CrossSection.square((2 * c, 2 * b), center=True) + \
        CrossSection.circle(b).translate((-c, 0)) + CrossSection.circle(b).translate((c, 0))


def prism(cs, h, z0=0.0):
    return Manifold.extrude(cs, h).translate((0, 0, z0))


def stadium_body(c, b, h, ch_bot=0.0, ch_top=0.0):
    """Stadion-Prisma mit 45°-Fasen unten/oben."""
    m = prism(stadium(c, b), h)
    if ch_bot:
        m = m - (prism(stadium(c, b + 3), ch_bot + EPS, -EPS) -
                 Manifold.batch_boolean([prism(stadium(c, b - ch_bot), EPS, -EPS),
                                         prism(stadium(c, b), EPS, ch_bot)], OpType.Add).hull())
    if ch_top:
        m = m - (prism(stadium(c, b + 3), ch_top + EPS, h - ch_top) -
                 Manifold.batch_boolean([prism(stadium(c, b), EPS, h - ch_top),
                                         prism(stadium(c, b - ch_top), EPS, h)], OpType.Add).hull())
    return m


def yz_x(cs, x0, x1):
    """CrossSection in (y,z) entlang X extrudieren."""
    return Manifold.extrude(cs, x1 - x0).transform([[0, 0, 1, x0], [1, 0, 0, 0], [0, 1, 0, 0]])


def xz_y(cs, y0, y1):
    """CrossSection in (x,z) entlang +Y extrudieren."""
    return Manifold.extrude(cs, y1 - y0).transform([[1, 0, 0, 0], [0, 0, -1, y1], [0, 1, 0, 0]])


def poly(pts):
    a = np.array(pts, float)
    if np.sum(a[:, 0] * np.roll(a[:, 1], -1) - np.roll(a[:, 0], -1) * a[:, 1]) < 0:
        a = a[::-1]
    return CrossSection([a.tolist()])


def hinge_rot(m, deg):
    """Deckel um die Scharnierachse drehen (positiv = öffnen)."""
    return m.translate((0, -YA, -ZS)).rotate((-deg, 0, 0)).translate((0, YA, ZS))


def rrect(w, d, r):
    return CrossSection.square((w - 2 * r, d - 2 * r), center=True).offset(r, JoinType.Round)


def to_tm(m):
    mesh = m.to_mesh()
    return trimesh.Trimesh(np.asarray(mesh.vert_properties)[:, :3], np.asarray(mesh.tri_verts),
                           process=False)


def text_cs(text, height):
    from matplotlib.font_manager import FontProperties
    from matplotlib.textpath import TextPath
    tp = TextPath((0, 0), text, size=10, prop=FontProperties(fname=str(FONT)))
    polys = [np.asarray(p) for p in tp.to_polygons() if len(p) > 2]
    allp = np.vstack(polys)
    lo, hi = allp.min(0), allp.max(0)
    k = height / (hi[1] - lo[1])
    print(f"Schrift '{text}': {(hi[0]-lo[0])*k:.1f} x {height:.1f} mm")
    return CrossSection([((p - (lo + hi) / 2) * k).tolist() for p in polys], FillRule.EvenOdd)


def snap_bar(y_face, depth, z0, h, length, outward):
    """Dreieck-Leiste an einer Fläche y = y_face, ragt um depth in Richtung outward (±1 in y)."""
    prof = poly([(y_face - outward * 0.3, z0), (y_face + outward * depth, z0 + h / 2), (y_face - outward * 0.3, z0 + h)])
    return yz_x(prof, -length / 2, length / 2)


# ---------------------------------------------------------------- Korpus
body = stadium_body(C, B_O, ZS, ch_bot=CH)
body = body + prism(stadium(C, B_C), COLLAR_H + EPS, ZS - EPS)
# Kragen oben außen anfasen
body = body - (prism(stadium(C, B_C + 2), 1.0 + EPS, COLLAR_TOP - 1.0) -
               Manifold.batch_boolean([prism(stadium(C, B_C), EPS, COLLAR_TOP - 1.0),
                                       prism(stadium(C, B_C - 1.0), EPS, COLLAR_TOP)], OpType.Add).hull())
for (x, y) in CIG_POS:
    body = body - Manifold.cylinder(COLLAR_TOP, CIG_HOLE / 2).translate((x, y, FLOOR))
    body = body - Manifold.cylinder(1.0 + EPS, CIG_HOLE / 2, CIG_HOLE / 2 + 1.0).translate((x, y, COLLAR_TOP - 1.0))
# Kragen auf Kreisbogen um die Scharnierachse begrenzen (Deckel-Innenwand schwenkt frei vorbei)
# (an den runden Enden scheibenweise, weil dort die Deckel-Innenwand näher an der Mitte liegt)
def collar_arc_cut(x0, x1, wl):
    r = YA + wl - 0.3
    return (Manifold.cube((x1 - x0, 200, COLLAR_H + 2)).translate((x0, -200 + YA, ZS + 0.01))
            - yz_x(CrossSection.circle(r, 512).translate((YA, ZS)), x0 - 1, x1 + 1))


R_IN = B_C + CL
cuts = [collar_arc_cut(-C, C, R_IN)]
STEP = 0.5
for i in range(int(np.ceil(R_IN / STEP))):
    u0, u1 = i * STEP, min((i + 1) * STEP, R_IN)
    wl = np.sqrt(max(R_IN ** 2 - u1 ** 2, 0.0))
    cuts += [collar_arc_cut(C + u0, C + u1 + 1e-3, wl), collar_arc_cut(-C - u1 - 1e-3, -C - u0, wl)]
body = body - Manifold.batch_boolean(cuts, OpType.Add)
# Rastleiste vorne am Kragen
body = body + snap_bar(-B_C, SNAP_H, ZS + SNAP_Z - 0.9, 1.8, SNAP_LEN, -1)
# Name vorne (flache Seite)
name = xz_y(text_cs(NAME, NAME_H).translate((0, ZS / 2)), -B_O - 1, -B_O + NAME_DEPTH)
body = body - name

# Feuerzeugtasche an der Stirnseite (+X)
pocket_cs = rrect(LT_X + 2 * LT_WALL, LT_Y + 2 * LT_WALL, LT_R + LT_WALL).translate((XP + LT_X / 2, 0))
pocket = prism(pocket_cs, LT_TOP)
bridge = prism(CrossSection.square((XP - C + 1, 2 * B_O), center=True).translate(((XP + C) / 2, 0)), ZS - CH, CH)
body = body + pocket + bridge
inner = rrect(LT_X, LT_Y, LT_R).translate((XP + LT_X / 2, 0))
body = body - prism(inner, LT_TOP, LT_WALL)
body = body - Manifold.cylinder(LT_WALL + 2 * EPS, 5.0).translate((XP + LT_X / 2, 0, -EPS))   # Ausdrückloch
# Fenster außen (Wände federn, Feuerzeug sichtbar)
body = body - prism(CrossSection.square((LT_WALL + 2, 8.0), center=True).translate((XP + LT_X + LT_WALL / 2, 0)),
                    LT_TOP, 10.0)
# Einführfase oben
body = body - Manifold.extrude(rrect(LT_X + 2, LT_Y + 2, LT_R + 1), 1.0 + EPS,
                               scale_top=(LT_X / (LT_X + 2), LT_Y / (LT_Y + 2))).rotate((180, 0, 0)).translate(
    (XP + LT_X / 2, 0, LT_TOP + EPS))
# Klemmrippen innen an der Korpusseite der Tasche
for yy in (-7.0, 7.0):
    rib = prism(poly([(XP - 0.3, yy - 0.8), (XP + LT_RIB, yy), (XP - 0.3, yy + 0.8)]), LT_TOP - 6, LT_WALL + 2)
    body = body + rib

# Korpus-Knöchel (außen) mit 45°-Anlauf nach unten, Stift durchgehend
CLIP = CrossSection.square((60, 80)).translate((YA + 1.0 - 60, ZS - 40))   # y <= YA + 1
kn_body = (CrossSection.batch_hull([CrossSection.circle(RK).translate((YA, ZS)),
                                    poly([(B_O - 2, ZS), (B_O - 2, ZS - 2 * RK - 4), (B_O - 1.9, ZS - 2 * RK - 4)])])
           ^ CLIP) + CrossSection.circle(RK).translate((YA, ZS))
for s in (-1, 1):
    a, b = sorted((s * (KN_L + AX_GAP), s * KN_O))
    body = body + yz_x(kn_body, a, b)
body = body - yz_x(CrossSection.circle(RK + CUT_CL).translate((YA, ZS)), -(KN_L + AX_GAP), KN_L + AX_GAP)
# Kragen hinter dem Deckelknöchel zurücknehmen
body = body - Manifold.cube((2 * (KN_L + AX_GAP), 10, COLLAR_H + 1)).translate((-(KN_L + AX_GAP), YA - RK - CUT_CL - 0.6, ZS))
body = body + yz_x(CrossSection.circle(PIN_R).translate((YA, ZS)), -(KN_L + AX_GAP + 0.5), KN_L + AX_GAP + 0.5)

# ---------------------------------------------------------------- Deckel
lid = stadium_body(C, B_O, H - ZS, ch_top=CH).translate((0, 0, ZS))
lid = lid - prism(stadium(C, B_C + CL), LID_IN_TOP - ZS + EPS, ZS - EPS)
# Rastnut vorne innen
lid = lid - snap_bar(-(B_C + CL) + 0.05, SNAP_H + 0.2, ZS + SNAP_Z - 1.2, 2.4, SNAP_LEN + 4, -1)
# Deckelknöchel (Mitte) mit 45°-Anlauf nach oben (im Druck: nach unten)
kn_lid = (CrossSection.batch_hull([CrossSection.circle(RK).translate((YA, ZS)),
                                   poly([(B_O - 1.0, ZS), (B_O - 1.0, ZS + 2 * RK + 4), (B_O - 1.1, ZS + 2 * RK + 4)])])
          ^ CLIP) + CrossSection.circle(RK).translate((YA, ZS))
lid = lid + yz_x(kn_lid, -KN_L, KN_L)
for s in (-1, 1):
    a, b = sorted((s * KN_L, s * (KN_O + 1.0)))
    lid = lid - yz_x(CrossSection.circle(RK + CUT_CL).translate((YA, ZS)), a, b)
# Bohrung als Tropfen (Spitze zeigt im Druck nach oben = hier nach unten)
r_h = PIN_R + PIN_CL
tear = CrossSection.batch_hull([CrossSection.circle(r_h), poly([(-0.3, -r_h * 1.414), (0.3, -r_h * 1.414), (0, -r_h)])])
lid = lid - yz_x(tear.translate((YA, ZS)), -KN_L - 1, KN_L + 1)
# Daumenlasche vorne (45° Unterseite für den Druck kopfüber)
tab = poly([(-B_O + 0.8, ZS), (-B_O - 2.5, ZS), (-B_O - 2.5, ZS + 1.2), (-B_O + 0.8, ZS + 4.5)])
lid = lid + yz_x(tab, -9, 9)

# ---------------------------------------------------------------- Prüfungen
print(f"Geschlossen: {2*X_END + 0.6 + LT_X + 2*LT_WALL:.1f} x {2*B_O:.1f} x {H:.1f} mm (L x T x H), "
      f"Korpus {ZS:.1f} + Kragen {COLLAR_H}, Deckel {H-ZS:.1f}")
print(f"{2*N_ROW} Zigaretten, ragen {FLOOR+CIG_L-COLLAR_TOP:.0f} mm aus dem Kragen; Feuerzeugkopf frei ab {LT_TOP:.0f} mm")
print("Körper Korpus/Deckel:", len(body.decompose()), len(lid.decompose()))
worst = 0.0
for deg in list(range(0, 181, 5)):
    v = (body ^ hinge_rot(lid, deg)).volume()
    if v > 0.01:
        print(f"  Kollision bei {deg}°: {v:.2f} mm³")
    worst = max(worst, v) if deg <= 150 else worst
    # (0–15°: Rastleiste greift absichtlich – Deckelwand federt darüber)
print(f"max. Überschneidung 0–150°: {worst:.3f} mm³")
open_lid = hinge_rot(lid, 180)
print("Druckstellung (180° offen) – min. Abstand Korpus↔Deckel:", round(body.min_gap(open_lid, 2.0), 3), "mm")
print("Druckstellung – Überschneidung:", round((body ^ open_lid).volume(), 4), "mm³")
zmin_lid = open_lid.bounding_box()[2]
print(f"Deckel liegt im Druck bei z = {zmin_lid:.3f} (soll 0)")

# ---------------------------------------------------------------- Export
out = ROOT / "3d-druck"
druck = Manifold.batch_boolean([body, open_lid], OpType.Add)
print("Teile im Druckstück (soll 2, ineinandergreifend):", len(druck.decompose()))
export_parts({"einfarbig": to_tm(druck)}, out / f"zigaretten-etui-klapp_druckfertig_{H:.0f}mm")

cigs = Manifold.batch_boolean([Manifold.cylinder(CIG_L - 22, 3.9).translate((x, y, FLOOR + 0.1)) for x, y in CIG_POS], OpType.Add)
filt = Manifold.batch_boolean([Manifold.cylinder(22, 3.95).translate((x, y, FLOOR + CIG_L - 22 + 0.1)) for x, y in CIG_POS], OpType.Add)
lighter = Manifold.extrude(rrect(14.5, 25.3, 6), 70).translate((XP + LT_X / 2, 0, LT_WALL + 0.1))
cap = Manifold.extrude(rrect(13, 22, 3), 10).translate((XP + LT_X / 2, 0, LT_WALL + 70.1))
cols = {"korpus": "#6b5bd6", "deckel": "#8f80f0", "zig": "#f2efe8", "filter": "#e0a458", "fz": "#d43a2f", "kappe": "#c9c9c9"}
import matplotlib  # noqa: E402
matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
views = [({"korpus": body, "deckel": hinge_rot(lid, 105), "zig": cigs, "filter": filt, "fz": lighter, "kappe": cap},
          24, -125, "offen"),
         ({"korpus": body, "deckel": lid, "fz": lighter, "kappe": cap}, 14, -70, "geschlossen"),
         ({"korpus": body, "deckel": open_lid}, 35, -40, "so wird gedruckt (ein Stück)")]
fig, axs = plt.subplots(1, 3, figsize=(18, 7), dpi=110)
for ax, (sc, el, az, t) in zip(axs, views):
    ax.imshow(_render({k: to_tm(v) for k, v in sc.items()}, cols, 800, el, az)); ax.set_title(t); ax.axis("off")
fig.savefig(out / "zigaretten-etui-klapp_ansicht.png", bbox_inches="tight", facecolor="white")
plt.close(fig)
print("Ansicht:", out / "zigaretten-etui-klapp_ansicht.png")
