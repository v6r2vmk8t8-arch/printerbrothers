"""Zigarettenetui mit Klappdeckel – 7 Zigaretten (King Size, 84 mm) + BIC-Mini-Feuerzeug.

Eigenentwurf nach dem Prinzip des hochgeladenen Rund-Etuis (7 Zigaretten im Kreis um ein
ovales Feuerzeugfach), aber statt Schraubdeckel mit Scharnier-Klappdeckel:
  - Korpus aufrecht gedruckt, oben ein Kragen, über den der Deckel greift
  - Deckel kopfüber gedruckt (Oberseite auf der Textured Plate)
  - Scharnier: 3 Knöchel, Achse = Stück 1,75-mm-Filament (Bohrung 1,9 mm)
  - Rastnase am Kragen + Nut im Deckel → hörbarer Klick, Daumenlasche vorne
  - Name „Gertraud“ vorne in den Korpus geprägt (Lobster, 12 mm hoch, 0,8 mm tief)
  - keine Stützen nötig (Knöchel mit 45°-Anlauf)

Aufruf: python3 3d-druck/src/pb_zigaretten_etui.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, Manifold, set_circular_segments

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import export_parts, preview  # noqa: E402

set_circular_segments(128)

# ---------------------------------------------------------------- Parameter
R = 22.0            # Außenradius Etui (Ø 44 wie Vorlage)
FLOOR = 2.0         # Boden unter den Zigaretten
CIG_L = 84.0        # Zigarettenlänge (King Size)
CIG_HOLE = 8.5      # Bohrung je Zigarette (Zigarette Ø ~7,8)
CIG_POS = [(0, 13.0), (-9.5, 9.2), (9.5, 9.2), (-13.5, -0.5), (13.5, -0.5),
           (-9.5, -10.0), (9.5, -10.0)]
LIGHTER_W, LIGHTER_D = 22.3, 11.8   # ovales Fach (BIC Mini ca. 21,5 x 11 mm)
LIGHTER_C = (0.0, -3.0)
LIGHTER_H = 63.0    # Höhe BIC Mini inkl. Kappe
ZS = 53.0           # Trennebene Korpus/Deckel
COLLAR_H = 5.0      # Kragen, über den der Deckel greift
LID_WALL = 1.6
CL = 0.25           # radiales Spiel Kragen ↔ Deckel
TOP_CLEAR = 2.0     # Luft über Zigaretten/Feuerzeug
LID_TOP = 2.0       # Deckelstärke oben
CH = 0.6            # Fase Unter-/Oberkante

# Scharnier (Achse parallel X, hinten bei +Y)
RK = 3.5            # Knöchelradius
YH = R + 1.0        # Achsposition Y
PIN_D = 1.9         # Bohrung für 1,75-mm-Filament
KN_GAP = 0.3        # axialer Spalt zwischen Knöcheln
KN_IN, KN_OUT = 4.0, 12.0   # Deckel-Knöchel |x|<KN_IN, Korpus-Knöchel KN_IN+GAP..KN_OUT
CUT_R = RK + 0.4    # Freischnitt um die Knöchel des Gegenstücks

# Name, vorne in den Korpus geprägt (Schreibschrift Lobster)
NAME = "Gertraud"
NAME_H = 12.0       # Schrifthöhe (Oberkante G bis Unterlänge g)
NAME_Z = 27.0       # Mitte der Schrift über dem Boden
NAME_DEPTH = 0.8    # Prägetiefe
FONT = ROOT / "3d-druck/src/fonts/lobster-latin.ttf"

# Rastung vorne (-Y)
SNAP_Z = ZS + 2.5
SNAP_H = 0.35       # Rastnase radial
SNAP_ANG = 50.0     # Bogenlänge in Grad

R_COLLAR = R - LID_WALL - CL
CIG_TOP = FLOOR + CIG_L
LIGHTER_FLOOR = CIG_TOP - LIGHTER_H + 1.0       # Feuerzeug 1 mm höher als Zigaretten möglich
LID_IN_TOP = max(CIG_TOP, LIGHTER_FLOOR + LIGHTER_H) + TOP_CLEAR
H_TOTAL = LID_IN_TOP + LID_TOP
EPS = 0.05


# ---------------------------------------------------------------- Helfer
def poly(pts):
    """Polygon als CrossSection, Umlaufsinn automatisch gegen den Uhrzeigersinn."""
    a = np.array(pts, float)
    if np.sum(a[:, 0] * np.roll(a[:, 1], -1) - np.roll(a[:, 0], -1) * a[:, 1]) < 0:
        a = a[::-1]
    return CrossSection([a.tolist()])


def cyl(r, h, z0=0.0, xy=(0, 0)):
    return Manifold.cylinder(h, r).translate((xy[0], xy[1], z0))


def chamfered_cyl(r, h, ch_bot=0.0, ch_top=0.0):
    """Zylinder mit Fasen unten/oben (gedreht aus Profil)."""
    pts = [(0, 0), (r - ch_bot, 0), (r, ch_bot), (r, h - ch_top), (r - ch_top, h), (0, h)]
    return Manifold.revolve(CrossSection([pts]), 0)


def yz_profile_x(cs, x0, x1):
    """CrossSection in (y,z) entlang X von x0 bis x1 extrudieren."""
    m = Manifold.extrude(cs, x1 - x0)          # (a,b,c) -> (x=c, y=a, z=b)
    return m.transform([[0, 0, 1, x0], [1, 0, 0, 0], [0, 1, 0, 0]])


def rot_about_hinge(m, deg):
    """Deckel öffnen: Drehung um die Scharnierachse (positiv = auf)."""
    return m.translate((0, -YH, -ZS)).rotate((-deg, 0, 0)).translate((0, YH, ZS))


def arc_ring(r0, r1, z0, h, ang, center_deg=-90.0, tri=False):
    """Ringsegment (optional dreieckiges Profil) um die Z-Achse."""
    if tri:
        prof = poly([(r0, z0), (r1, z0 + h / 2), (r0, z0 + h)])
    else:
        prof = poly([(r0, z0), (r1, z0), (r1, z0 + h), (r0, z0 + h)])
    m = Manifold.revolve(prof, 0, ang)
    return m.rotate((0, 0, center_deg - ang / 2))


def name_engraving(text, height, z_mid, depth):
    """Schrift als Schneidkörper, auf den Zylindermantel (Radius R) vorne (-Y) gewickelt."""
    from matplotlib.font_manager import FontProperties
    from matplotlib.textpath import TextPath
    from manifold3d import FillRule
    tp = TextPath((0, 0), text, size=10, prop=FontProperties(fname=str(FONT)))
    polys = [np.asarray(p) for p in tp.to_polygons() if len(p) > 2]
    allp = np.vstack(polys)
    lo, hi = allp.min(0), allp.max(0)
    k = height / (hi[1] - lo[1])
    polys = [((p - [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2]) * k).tolist() for p in polys]
    cs = CrossSection(polys, FillRule.EvenOdd)
    m = Manifold.extrude(cs, 2 * depth).refine_to_length(0.8)

    def wrap(v):                      # x: Bogen, y: Höhe, z: radial
        th = -np.pi / 2 + v[:, 0] / R
        r = R - depth + v[:, 2]   # z nach außen (Orientierung bleibt erhalten)
        return np.column_stack([r * np.cos(th), r * np.sin(th), z_mid + v[:, 1]])
    w = m.warp_batch(wrap)
    if w.volume() < 0 or w.is_empty():
        raise RuntimeError("Schrift-Wickelung fehlgeschlagen")
    print(f"Schrift '{text}': {(hi[0]-lo[0])*k:.1f} x {height:.1f} mm, Tiefe {depth} mm")
    return w


def to_tm(m):
    mesh = m.to_mesh()
    return trimesh.Trimesh(np.asarray(mesh.vert_properties)[:, :3], np.asarray(mesh.tri_verts),
                           process=False)


# ---------------------------------------------------------------- Korpus
body = chamfered_cyl(R, ZS, ch_bot=CH) + cyl(R_COLLAR, COLLAR_H + EPS, ZS - EPS)
top_coll = ZS + COLLAR_H
# Kragen-Außenkante anfasen (erleichtert das Schließen)
body = body - Manifold.revolve(poly([(R_COLLAR - 0.5, top_coll + EPS), (R_COLLAR + 1, top_coll + EPS),
                                               (R_COLLAR + 1, top_coll - 1.5)]), 0)
# Zigarettenbohrungen + Einführfase
for (x, y) in CIG_POS:
    body = body - cyl(CIG_HOLE / 2, top_coll, FLOOR, (x, y))
    body = body - Manifold.cylinder(1.0 + EPS, CIG_HOLE / 2, CIG_HOLE / 2 + 1.0).translate((x, y, top_coll - 1.0))
# Feuerzeugfach (oval)
ell = CrossSection.circle(1.0).scale((LIGHTER_D / 2, LIGHTER_W / 2))
body = body - Manifold.extrude(ell, top_coll).translate((LIGHTER_C[0], LIGHTER_C[1], LIGHTER_FLOOR))
body = body - Manifold.extrude(CrossSection.circle(1.0).scale((LIGHTER_D / 2 + 1, LIGHTER_W / 2 + 1)), 1.0,
                               scale_top=(LIGHTER_D / (LIGHTER_D + 2), LIGHTER_W / (LIGHTER_W + 2))
                               ).rotate((180, 0, 0)).translate((LIGHTER_C[0], LIGHTER_C[1], top_coll + EPS))
# Name einprägen
body = body - name_engraving(NAME, NAME_H, NAME_Z, NAME_DEPTH)
# Rastnase vorne
body = body + arc_ring(R_COLLAR - 0.3, R_COLLAR + SNAP_H, SNAP_Z - 0.8, 1.6, SNAP_ANG, tri=True)

# Korpus-Knöchel (2 außen): Kreis + 45°-Anlauf nach unten zur Wand
kn_body_prof = CrossSection.batch_hull([CrossSection.circle(RK).translate((YH, ZS)),
                                        poly([(R - 2.5, ZS), (R - 2.5, ZS - 2 * RK - 4),
                                                       (R - 2.4, ZS - 2 * RK - 4)])])
for sgn in (-1, 1):
    a, b = sorted((sgn * (KN_IN + KN_GAP), sgn * KN_OUT))
    body = body + yz_profile_x(kn_body_prof, a, b)
# Freischnitt für Deckel-Knöchel (Mitte)
body = body - yz_profile_x(CrossSection.circle(CUT_R).translate((YH, ZS)), -(KN_IN + KN_GAP), KN_IN + KN_GAP)
# Kragen hinter dem Deckel-Knöchel freistellen (Anlauf des Knöchels)
body = body - Manifold.cube((2 * (KN_IN + KN_GAP), 10, COLLAR_H + 1)).translate((-(KN_IN + KN_GAP), 19.0, ZS))
pin = yz_profile_x(CrossSection.circle(PIN_D / 2).translate((YH, ZS)), -KN_OUT - 1, KN_OUT + 1)
body = body - pin

# ---------------------------------------------------------------- Deckel
lid = chamfered_cyl(R, H_TOTAL - ZS, ch_top=CH).translate((0, 0, ZS))
lid = lid - cyl(R - LID_WALL, LID_IN_TOP - ZS + EPS, ZS - EPS)
# Rastnut innen vorne (etwas länger/tiefer als die Nase)
lid = lid - arc_ring(R - LID_WALL - 0.3, R - LID_WALL + SNAP_H + 0.15, SNAP_Z - 1.0, 2.0, SNAP_ANG + 10, tri=True)
# Deckel-Knöchel (Mitte): Kreis + 45°-Anlauf nach oben zur Wand
kn_lid_prof = CrossSection.batch_hull([CrossSection.circle(RK).translate((YH, ZS)),
                                       poly([(R - 1.0, ZS), (R - 1.0, ZS + 2 * RK + 4),
                                                      (R - 1.1, ZS + 2 * RK + 4)])])
lid = lid + yz_profile_x(kn_lid_prof, -KN_IN, KN_IN)
# Freischnitt für Korpus-Knöchel
for sgn in (-1, 1):
    a, b = sorted((sgn * KN_IN, sgn * (KN_OUT + 1.0)))
    lid = lid - yz_profile_x(CrossSection.circle(CUT_R).translate((YH, ZS)), a, b)
lid = lid - pin
# Daumenlasche vorne (unten am Deckel, 45° Unterseite für Druck kopfüber)
tab_prof = poly([(-R + 0.8, ZS), (-R - 2.2, ZS), (-R - 2.2, ZS + 1.2), (-R + 0.8, ZS + 4.2)])
lid = lid + yz_profile_x(tab_prof, -7, 7)

# ---------------------------------------------------------------- Prüfungen
print(f"Gesamthöhe geschlossen: {H_TOTAL:.1f} mm, Ø {2*R:.0f} mm (+{YH+RK-R:.1f} Scharnier, +2.2 Lasche)")
print(f"Zigaretten ragen {CIG_TOP-top_coll:.1f} mm aus dem Kragen, Feuerzeug {LIGHTER_FLOOR+LIGHTER_H-top_coll:.1f} mm")
print("Teile Korpus/Deckel:", len(body.decompose()), len(lid.decompose()))
worst = 0.0
for deg in range(0, 161, 5):   # ab ~165° schlägt der Deckel hinten an (Anschlag)
    v = (body ^ rot_about_hinge(lid, deg)).volume()
    worst = max(worst, v)
    if v > 0.01:
        print(f"  KOLLISION bei {deg}°: {v:.2f} mm³")
print(f"max. Überschneidung 0–160° (ohne Rastnase-Überdeckung bei 0°): {worst:.3f} mm³")
print("Abstand geschlossen (Deckelrand liegt auf Schulter auf = 0):",
      round((body - arc_ring(R_COLLAR - 0.3, R_COLLAR + SNAP_H, SNAP_Z - 0.8, 1.6, SNAP_ANG, tri=True)
             ).min_gap(lid, 2.0), 3))

# ---------------------------------------------------------------- Export
out = ROOT / "3d-druck"
body_tm = to_tm(body)
lid_print = to_tm(lid.rotate((180, 0, 0)))   # kopfüber: Oberseite aufs Bett
export_parts({"einfarbig": body_tm}, out / "zigaretten-etui_korpus_58mm", write_preview=True)
export_parts({"einfarbig": lid_print}, out / "zigaretten-etui_deckel_37mm", write_preview=True)
# zusammengebaute Ansichten (Vorschau)
cigs = Manifold()
for (x, y) in CIG_POS:
    cigs = cigs + cyl(3.9, CIG_L, FLOOR + 0.1, (x, y))
lighter = Manifold.extrude(CrossSection.circle(1.0).scale((5.5, 10.7)), LIGHTER_H).translate(
    (LIGHTER_C[0], LIGHTER_C[1], LIGHTER_FLOOR + 0.1))
preview({"korpus": to_tm(body), "deckel": to_tm(rot_about_hinge(lid, 110)),
         "zig": to_tm(cigs), "fz": to_tm(lighter)},
        str(out / "zigaretten-etui_offen.png"), colors={"korpus": "#6b5bd6", "deckel": "#8f80f0", "zig": "#e8b66b", "fz": "#d43a2f"})
preview({"korpus": to_tm(body), "deckel": to_tm(lid)},
        str(out / "zigaretten-etui_geschlossen.png"), colors={"korpus": "#6b5bd6", "deckel": "#8f80f0"})
