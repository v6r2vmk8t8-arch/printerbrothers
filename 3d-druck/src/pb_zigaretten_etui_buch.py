"""Zigarettenetui „Gertraud“ – klassisch zum Aufklappen wie ein Buch, mit Feuerzeughalter außen.

Eigenentwurf:
  - zwei gleich hohe Hälften, in jeder liegen 6 King-Size-Zigaretten (84 mm) flach in Rinnen
    → 12 Zigaretten; die Hälften treffen sich an einer ebenen Kante, nichts ragt über die
    Trennfläche → der Deckel schwenkt nie durch die Zigaretten
  - Scharnier wird mitgedruckt (print-in-place): aufgeklappt flach auf dem Druckbett,
    Stift gehört zur unteren Hälfte, 0,45 mm Spiel → nach dem Druck einmal durchbewegen
  - „Wippe“: Zigarette am Spitzenende antippen → Filterende hebt sich zum Greifen
  - Rastung an der Öffnungskante, Daumenlasche oben
  - Feuerzeug (Einweg, BIC-Maxi-Größe) wird außen in eine formschlüssige Schiene geschoben;
    zum Anzünden herausnehmen (Flamme nicht am PLA!): unten mit dem Daumen ausdrücken
  - keine Stützen

Aufruf: python3 3d-druck/src/pb_zigaretten_etui_buch.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, FillRule, JoinType, Manifold, OpType, set_circular_segments

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import _render, export_parts  # noqa: E402

set_circular_segments(96)

# ---------------------------------------------------------------- Parameter
N = 6                     # Zigaretten je Hälfte
CH_W = 8.2                # Rinnenbreite (Zigarette Ø 7,8–8,0)
WEB = 1.0                 # Steg zwischen Rinnen
CH_D = 8.2                # Rinnentiefe über dem Rinnenboden
FLOOR = 1.6               # Bodenstärke außen
FLOOR_UP = 1.4            # Rinnenboden höher (Platz für die Wippen-Mulde)
WIPPE_Y = (2.0, 14.0)     # Mulde am Spitzenende, Kante bei y=14 ist der Drehpunkt
WALL = 1.8                # Wand allgemein
WALL_OPEN = 4.5           # Wand an der Öffnungskante (mit Rastlippe)
SPINE = 2.6               # Rückenwand am Scharnier (Knöchel dürfen nicht in die letzte Rinne ragen)
END = 2.0                 # Stirnwände
L_IN = 86.0               # Innenlänge (84 mm + 2 mm Luft)
R_CORNER = 6.0
CH = 0.6                  # Fase auf dem Bett
LIP_H = 3.0               # Rastlippe über der Trennfläche
LIP_T = 2.0               # steif: die Deckelwand federt, nicht die Lippe
SNAP_H = 0.7              # Rasthaken (radial), Überdeckung mit der Deckelwand = SNAP_H - CL
SNAP_Y = (12.0, 78.0)     # Länge des Rasthakens
CL = 0.25

# Scharnier (Achse parallel Y)
RK = 4.0
PIN_R = 1.75
PIN_CL = 0.45
G = 2.6                   # halber Abstand der Hälften im Druck = Achse außerhalb der Rückenwand
AX_GAP = 0.5
CUT_CL = 0.5
KN_A = [(6.0, 24.0), (36.0, 54.0), (66.0, 84.0)]          # Knöchel unten (mit Stift)
KN_B = [(24.5, 35.5), (54.5, 65.5)]                        # Knöchel Deckel

# Feuerzeugschiene (Einweg-Feuerzeug, z. B. BIC Maxi 80 x 25,5 x 14,5 mm), liegt längs
# Querschnitt BIC Maxi: ovales „Stadion“ ca. 25,3 x 14,5 mm → Schiene formschlüssig und leicht
# enger (klemmt), umgreift die runden Seiten bis über die Oberseite
LT_W, LT_T = 25.2, 14.2   # Innenbreite (X) / Innendicke (Z) – 0,3 mm Klemmung in der Dicke
LT_SLOT = 16.5            # offener Schlitz oben (Halteleisten greifen über die Rundungen)
LT_WALL = 1.6
LT_LIP = 1.4              # Stärke der Halteleisten oben
LT_HEAD = 26.0            # Kopfbereich oben offen (Reibrad frei)

NAME = "Gertraud"
NAME_W = 50.0
NAME_DEPTH = 0.6
FONT = ROOT / "3d-druck/src/fonts/lobster-latin.ttf"

# ---------------------------------------------------------------- abgeleitet
H = FLOOR + FLOOR_UP + CH_D            # Höhe einer Hälfte
W = WALL_OPEN + N * CH_W + (N - 1) * WEB + SPINE
L = L_IN + 2 * END
XA = W + G                             # Achse bei (XA, H)
CH_X = [WALL_OPEN + i * (CH_W + WEB) for i in range(N)]
EPS = 0.05


# ---------------------------------------------------------------- Helfer
def rrect(x0, y0, x1, y1, r):
    return CrossSection.square((x1 - x0 - 2 * r, y1 - y0 - 2 * r)).translate((x0 + r, y0 + r)).offset(r, JoinType.Round)


def prism(cs, z0, z1):
    return Manifold.extrude(cs, z1 - z0).translate((0, 0, z0))


def box(x0, y0, z0, x1, y1, z1):
    return Manifold.cube((x1 - x0, y1 - y0, z1 - z0)).translate((x0, y0, z0))


def poly(pts):
    a = np.array(pts, float)
    if np.sum(a[:, 0] * np.roll(a[:, 1], -1) - np.roll(a[:, 0], -1) * a[:, 1]) < 0:
        a = a[::-1]
    return CrossSection([a.tolist()])


def xz_y(cs, y0, y1):
    """CrossSection in (x,z) entlang Y von y0 bis y1."""
    return Manifold.extrude(cs, y1 - y0).transform([[1, 0, 0, 0], [0, 0, -1, y1], [0, 1, 0, 0]])  # det +1


def mirror_x(m, x0):
    return m.mirror((1, 0, 0)).translate((2 * x0, 0, 0))


def close_rot(m, phi):
    """Deckel aus der Druckstellung um die Achse schwenken (phi=180° → geschlossen)."""
    return m.translate((-XA, 0, -H)).rotate((0, -phi, 0)).translate((XA, 0, H))


def chamfer_bottom(m, cs_outline, ch):
    cut = prism(rrect(-200, -200, 400, 400, 0), -1, ch) - Manifold.batch_boolean(
        [prism(cs_outline.offset(-ch, JoinType.Round), -1, 0), prism(cs_outline, ch, ch + EPS)], OpType.Add).hull()
    return m - cut


def to_tm(m):
    mesh = m.to_mesh()
    return trimesh.Trimesh(np.asarray(mesh.vert_properties)[:, :3], np.asarray(mesh.tri_verts), process=False)


# ---------------------------------------------------------------- Halbschale (Druckstellung, Öffnung oben)
def half_shell():
    outline = rrect(0, 0, W, L, R_CORNER)
    m = prism(outline, 0, H)
    m = chamfer_bottom(m, outline, CH)
    zf = FLOOR + FLOOR_UP
    for x in CH_X:
        m = m - box(x, END, zf, x + CH_W, END + L_IN, H + 1)                      # Rinne
        m = m - box(x, END, FLOOR, x + CH_W, WIPPE_Y[1], zf + EPS)               # Wippen-Mulde
    # Fingermulde an der Spitzenseite (über alle Rinnen), damit man die Spitze antippen kann
    m = m - box(WALL_OPEN, END, zf, CH_X[-1] + CH_W, WIPPE_Y[1] - 2, H + 1)
    # Klemmnoppen an den Rinnenrändern (halten die Zigaretten, wenn offen)
    for x in CH_X:
        for side, xe in ((1, x), (-1, x + CH_W)):
            nub = poly([(xe - side * 0.3, H - 3.0), (xe + side * 0.3, H - 1.6), (xe - side * 0.3, H - 0.3)])
            m = m + xz_y(nub, 24.0, 52.0)
    return m


def hinge_profile(own_wall_x, sign):
    """Knöchel (Kreis) + 45°-Anlauf nach unten zur eigenen Rückwand. sign=+1 für Hälfte A."""
    circ = CrossSection.circle(RK).translate((XA, H))
    wedge = CrossSection.batch_hull([circ, poly([(own_wall_x, H), (own_wall_x, H - 2 * RK - 3),
                                                 (own_wall_x - sign * 0.1, H - 2 * RK - 3)])])
    clip = CrossSection.square((40, 40)).translate((XA + sign * (G - 0.6) - (40 if sign > 0 else 0), H - 40))  # z <= H
    return (wedge ^ clip) + circ


# ---------------------------------------------------------------- Hälfte A (unten, mit Feuerzeugschiene)
A = half_shell()
# Rastlippe innen an der Öffnungskante + Rasthaken außen an der Lippe
lip_x0 = WALL + CL
A = A + box(lip_x0, END + 4, H - EPS, lip_x0 + LIP_T, L - END - 4, H + LIP_H)
# Lippe auf Kreisbogen um die Achse begrenzen (Deckelwand schwenkt frei), Haken bleibt (federnd)
R_ARC = XA - WALL - 0.3
arc_keep = xz_y(CrossSection.circle(R_ARC, 512).translate((XA, H)), -1, L + 1)
lip_zone = box(-1, -1, H + 0.01, WALL_OPEN + 0.5, L + 1, H + LIP_H + 1)
A = A - (lip_zone - arc_keep)
# Haken asymmetrisch: oben flache Auflaufschräge (zum Zuklappen), unten steile Haltekante
# (hält beim Schütteln; ~33° zur Waagrechten, druckt noch ohne Stütze)
hook = poly([(lip_x0 + 0.3, H + 0.45), (lip_x0 - SNAP_H, H + 1.1), (lip_x0 - SNAP_H, H + 1.3),
             (lip_x0 + 0.3, H + 2.9)])
A = A + xz_y(hook, *SNAP_Y)
# Knöchel A + Stift
kA = hinge_profile(W - SPINE + 0.4, +1)
for y0, y1 in KN_A:
    A = A + xz_y(kA, y0, y1)
for y0, y1 in KN_B:
    A = A - xz_y(CrossSection.circle(RK + CUT_CL).translate((XA, H)), y0 - AX_GAP, y1 + AX_GAP)
A = A + xz_y(CrossSection.circle(PIN_R).translate((XA, H)), KN_A[0][0] + 1, KN_A[-1][1] - 1)

# Feuerzeugschiene an der Öffnungskante (x < 0), liegt längs, Kopf zeigt nach +Y
PX1 = -0.4                             # 0,4 mm Luft zum geschlossenen Deckel
PX0 = PX1 - LT_W - 2 * LT_WALL
PZ = FLOOR + LT_T + LT_LIP
CX = (PX0 + PX1) / 2
ix0, ix1 = PX0 + LT_WALL, PX1 - LT_WALL
rail_cs = rrect(PX0, 0, PX1, L, 3.0)
rail = chamfer_bottom(prism(rail_cs, 0, PZ), rail_cs, CH)
rail = rail + box(PX1 - 0.5, 3.0, CH, 1.0, L - 3.0, H - 0.6)          # Verbindung zur Hälfte (unter der Trennfläche)


def lighter_cavity(w, t, slot, z0):
    """Stadion-Querschnitt (Mitte x=0), obere Rundungen als 45°-Schrägen (druckbar ohne Stütze), Schlitz oben."""
    r = t / 2
    xe = w / 2 - r
    zc = z0 + r
    cs = CrossSection.square((2 * xe, t)).translate((-xe, z0)) + \
        CrossSection.circle(r, 64).translate((-xe, zc)) + CrossSection.circle(r, 64).translate((xe, zc))
    for sg in (-1, 1):            # 45°-Schräge oberhalb der Rundung bis zum Schlitz
        px = sg * (xe + r * 0.7071)
        pz = zc + r * 0.7071
        cs = cs + poly([(px, pz), (sg * (xe + r * 0.7071 - 20), pz + 20), (0, pz + 20), (0, pz)])
    cs = cs ^ CrossSection.square((w + 2, t + 40)).translate((-(w + 2) / 2, z0 - 1))
    cs = cs - CrossSection.square((w + 4, 40)).translate((-(w + 4) / 2, z0 + t + 0.01 + 0.0)) \
        + CrossSection.square((slot, 40)).translate((-slot / 2, z0 + r))
    return cs


cav = lighter_cavity(LT_W, LT_T, LT_SLOT, FLOOR)
rail = rail - xz_y(cav.translate((CX, 0)), END, L + 1)
# Einführschräge am Beginn der Leisten (Feuerzeug wird mit dem Boden voran vom Kopfende her eingeschoben)
lead = lighter_cavity(LT_W + 1.6, LT_T + 1.2, LT_SLOT + 2.0, FLOOR - 0.6).translate((CX, 0))
y_lead = L - LT_HEAD
rail = rail - Manifold.batch_boolean([xz_y(cav.translate((CX, 0)), y_lead - 3.0, y_lead - 2.9),
                                      xz_y(lead, y_lead, y_lead + 0.1)], OpType.Add).hull()
# Ausdrück-Öffnung am Boden-Ende: Stirnwand und Boden mittig offen → mit dem Daumen gegen den
# Feuerzeugboden drücken, es rutscht am Kopfende heraus (zum Anzünden immer herausnehmen!)
rail = rail - box(CX - 6.5, -1, -1, CX + 6.5, END + 0.01, PZ + 1)
rail = rail - box(CX - 6.5, -1, -1, CX + 6.5, 14.0, FLOOR + 0.01)
# Kopfbereich frei: Außenwand und Leisten weg, Boden + Innenwand bleiben
rail = rail - box(PX0 - 1, L - LT_HEAD, FLOOR + 2.5, ix1, L + 1, PZ + 1)
rail = rail - box(PX0 - 1, L - LT_HEAD + 6, -1, ix1 - 6, L + 1, PZ + 1)   # Daumenzugang unten
A = A + rail

# ---------------------------------------------------------------- Hälfte B (Deckel, im Druck gespiegelt)
B = mirror_x(half_shell(), XA)
# Falz für die Rastlippe (innen) + Rastnut
bx = 2 * XA                            # Spiegel: x -> 2XA - x
B = B - box(bx - (WALL_OPEN + 0.3), END + 3.5, H - LIP_H - 0.4, bx - (WALL), L - END - 3.5, H + 1)
# Rastnut = Haken + 0,15 mm Luft, auf den Deckel (Druckstellung) übertragen: x -> 2XA - x, z -> 2H - z
groove = hook.offset(0.15, JoinType.Miter).mirror((1, 0)).mirror((0, 1)).translate((bx, 2 * H))
B = B - xz_y(groove, SNAP_Y[0] - 1.0, SNAP_Y[1] + 1.0)
kB = hinge_profile(XA + G + SPINE - 0.4, -1)
for y0, y1 in KN_B:
    B = B + xz_y(kB, y0, y1)
for y0, y1 in KN_A:
    B = B - xz_y(CrossSection.circle(RK + CUT_CL).translate((XA, H)), y0 - AX_GAP, y1 + AX_GAP)
r_h = PIN_R + PIN_CL
tear = CrossSection.batch_hull([CrossSection.circle(r_h), poly([(-0.3, r_h * 1.414), (0.3, r_h * 1.414), (0, r_h)])])
B = B - xz_y(tear.translate((XA, H)), KN_B[0][0] - 1, KN_B[-1][1] + 1)
# Daumenlasche an der oberen Stirnseite, Öffnungsecke (im Druck oben, 45° Unterseite)
tab = Manifold.extrude(poly([(L - 1.0, H), (L + 2.5, H), (L + 2.5, H - 1.0), (L - 1.0, H - 4.5)]), 16).transform(
    [[0, 0, 1, 0], [1, 0, 0, 0], [0, 1, 0, 0]])
B = B + tab.translate((bx - 4.0 - 16, 0, 0))
# Name auf der Deckel-Oberseite (im Druck = Bettseite, deshalb gespiegelt eingeprägt)
from matplotlib.font_manager import FontProperties  # noqa: E402
from matplotlib.textpath import TextPath  # noqa: E402
tp = TextPath((0, 0), NAME, size=10, prop=FontProperties(fname=str(FONT)))
pl = [np.asarray(p) for p in tp.to_polygons() if len(p) > 2]
lo, hi = np.vstack(pl).min(0), np.vstack(pl).max(0)
k = NAME_W / (hi[0] - lo[0])
# geschlossen von oben betrachtet: Text liest in +X; im Druck ist x gespiegelt → Text spiegeln
txt = CrossSection([((p - (lo + hi) / 2) * k * [-1, 1]).tolist() for p in pl], FillRule.EvenOdd)
txt = txt.translate((bx - W / 2, L / 2 + 8))
B = B - prism(txt, -1, NAME_DEPTH)
print(f"Schrift '{NAME}': {NAME_W:.0f} x {(hi[1]-lo[1])*k:.1f} mm, {NAME_DEPTH} mm tief (Deckel außen)")

# ---------------------------------------------------------------- Prüfungen
print(f"Geschlossen: {W + (PX1 - PX0):.1f} x {L:.1f} x {2*H:.1f} mm (B x H x Dicke), 12 Zigaretten")
print("Körper A/B:", len(A.decompose()), len(B.decompose()))
print("Druckstellung – Überschneidung:", round((A ^ B).volume(), 4), "mm³,  min. Abstand:", round(A.min_gap(B, 2.0), 3), "mm")
cig_cs = CrossSection.circle(3.95)
cigs = Manifold.batch_boolean([xz_y(cig_cs.translate((x + CH_W / 2, FLOOR + FLOOR_UP + 3.95 + 0.05)), END + 1, END + 85)
                               for x in CH_X], OpType.Add)
cigsB = mirror_x(cigs, XA)
worst = 0.0
for phi in range(0, 181, 5):
    Bp = close_rot(B, phi)
    v = (A ^ Bp).volume()
    vc = (cigs ^ Bp).volume() + (close_rot(cigsB, phi) ^ A).volume() + (close_rot(cigsB, phi) ^ cigs).volume()
    if v > 0.01 or vc > 0.01:
        print(f"  {phi:3d}°: Etui {v:.2f} mm³, Zigaretten {vc:.2f} mm³")
    if phi < 175:
        worst = max(worst, v + vc)
print(f"max. Überschneidung beim Klappen (0–170°): {worst:.3f} mm³  (bei 180° greift die Rastnase absichtlich)")

# ---------------------------------------------------------------- Export
out = ROOT / "3d-druck"
druck = Manifold.batch_boolean([A, B], OpType.Add)
print("Teile im Druckstück:", len(druck.decompose()))
export_parts({"einfarbig": to_tm(druck)}, out / f"zigaretten-etui-buch_druckfertig_{L:.0f}mm")

lighter = xz_y((CrossSection.square((25.3 - 14.5, 14.5)).translate((-(25.3 - 14.5) / 2, 0)) +
                CrossSection.circle(7.25).translate((-(25.3 - 14.5) / 2, 7.25)) +
                CrossSection.circle(7.25).translate(((25.3 - 14.5) / 2, 7.25))).translate((CX, FLOOR - 0.15)), END + 0.2, END + 64)
headm = xz_y(CrossSection.square((20, 11)).translate((CX - 10, FLOOR + 1.5)), END + 64, END + 78)
cols = {"a": "#6b5bd6", "b": "#8f80f0", "zig": "#f2efe8", "fz": "#d43a2f", "kopf": "#c9c9c9", "zigb": "#f2efe8"}
import matplotlib  # noqa: E402
matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
filt = Manifold.batch_boolean([box(x, 60, 0, x + CH_W, 90, 40) for x in CH_X], OpType.Add)
scn_open = {"a": A, "b": close_rot(B, 70), "zig": cigs, "zigb": close_rot(cigsB, 70), "fz": lighter, "kopf": headm}
scn_closed = {"a": A, "b": close_rot(B, 180), "fz": lighter, "kopf": headm}
fig, axs = plt.subplots(1, 3, figsize=(18, 7), dpi=110)
for ax, (sc, el, az, t) in zip(axs, [(scn_open, 35, -110, "offen"), (scn_closed, 30, -120, "geschlossen"),
                                     ({"a": A, "b": B}, 50, -90, "so wird gedruckt (ein Stück)")]):
    ax.imshow(_render({kk: to_tm(v) for kk, v in sc.items()}, cols, 800, el, az)); ax.set_title(t); ax.axis("off")
fig.savefig(out / "zigaretten-etui-buch_ansicht.png", bbox_inches="tight", facecolor="white")
plt.close(fig)
print("Ansicht:", out / "zigaretten-etui-buch_ansicht.png")
