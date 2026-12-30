"""Wandhalter für Sportbögen (Recurve/Langbogen), modular: 1 Modul = 1 Auflage.

4 Bögen = 2 senkrechte Leisten aus je 4 Modulen (8 Stück). Module werden LIEGEND gedruckt,
damit die Schichten in Kraftrichtung laufen; Schrauben verschwinden hinter Stopfen in Holzoptik.

Koordinaten Profil: X = Abstand von der Wand, Y = Höhe, Extrusion Z = Leistenbreite.
Aufruf:  python3 3d-druck/src/pb_bogenhalter.py
"""
import sys
from math import cos, radians, sin
from pathlib import Path

import trimesh
from build123d import *

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import export_parts  # noqa: E402

OUT = ROOT / "3d-druck/bogenhalter"

# --- Parameter (mm) ---
HOEHE = 170.0          # Modulhöhe = Abstand von Bogen zu Bogen
BREITE = 26.0          # Leistenbreite (= Druckhöhe)
DICKE = 14.0           # Leistendicke
TIEFE = 66.0           # nutzbare Auflagetiefe zwischen Leiste und Nase
NEIGUNG = 3.0          # Auflage steigt nach vorne an, Bogen lehnt zur Wand
AUFLAGE_Y = 70.0       # Höhe der Auflage an der Leiste
NASE_H = 17.0          # Nasenhöhe über der Auflage (inkl. Leder)
NASE_D = 8.0
KEHLE = 26.0           # großer Radius unter dem Arm
WOELBUNG_R = 45.0      # Auflage quer gewölbt -> keine Kante drückt auf den Wurfarm
FASE = 1.2
SCHRAUBEN_Y = (16.0, 150.0)
LOCH_D = 6.5           # für 5-mm-Schraube, ±0,7 mm Luft zum Ausrichten
KOPF_D = 12.0          # Senkbohrung für Linsenkopf bis Ø 11
SITZ = 5.0             # Material unter dem Schraubenkopf
ZWISCHEN_H = 80.0      # optionales Zwischenstück (Abstand 250 statt 170)

t = radians(NEIGUNG)
A = (DICKE, AUFLAGE_Y)
B = (DICKE + TIEFE, AUFLAGE_Y + TIEFE * sin(t) / cos(t))
NASE_OBEN = B[1] + NASE_H
AUSLADUNG = B[0] + NASE_D + 3


def fasen(p):
    """Beide Seitenflächen rundum fasen, die Wandkante bleibt scharf."""
    e = [e for e in p.edges() if (abs(e.center().Z) < 1e-4 or abs(e.center().Z - BREITE) < 1e-4)
         and e.bounding_box().size.Z < 1e-4 and e.center().X > 0.01]
    return chamfer(e, FASE)


def schraubloch(p, y):
    ax = Plane(origin=(0, y, BREITE / 2), x_dir=(0, 1, 0), z_dir=(1, 0, 0))
    unten = (Align.CENTER, Align.CENTER, Align.MIN)
    p -= ax * Pos(0, 0, -1) * Cylinder(LOCH_D / 2, DICKE + 2, align=unten)
    p -= ax * Pos(0, 0, SITZ) * Cylinder(KOPF_D / 2, DICKE, align=unten)
    return p


def modul():
    with BuildSketch() as s:
        with BuildLine():
            Polyline((0, 0), (DICKE, 0), (DICKE, 53), (AUSLADUNG - 1, 60), (AUSLADUNG, NASE_OBEN),
                     (AUSLADUNG - NASE_D, NASE_OBEN), B, A, (DICKE, HOEHE), (0, HOEHE), close=True)
        make_face()

        def v(x, y):
            return s.vertices().sort_by_distance((x, y, 0))[0]
        fillet(v(DICKE, 53), KEHLE)
        fillet(v(AUSLADUNG - 1, 60), 15)
        fillet([v(AUSLADUNG, NASE_OBEN), v(AUSLADUNG - NASE_D, NASE_OBEN)], NASE_D / 2 - 0.3)
    p = fasen(extrude(s.sketch, BREITE))
    # quer gewölbte Auflage
    n = (-sin(t), cos(t))
    luft = Polygon(A, B, (B[0], B[1] - 4), (A[0], A[1] - 4), align=None)
    abtrag = extrude(luft, BREITE)
    mitte = Plane(origin=(A[0] - WOELBUNG_R * n[0], A[1] - WOELBUNG_R * n[1], BREITE / 2),
                  z_dir=(cos(t), sin(t), 0))
    abtrag -= mitte * Cylinder(WOELBUNG_R, 400)
    p -= abtrag
    for y in SCHRAUBEN_Y:
        p = schraubloch(p, y)
    return p


def zwischenstueck():
    p = extrude(Pos(DICKE / 2, ZWISCHEN_H / 2) * Rectangle(DICKE, ZWISCHEN_H), BREITE)
    return schraubloch(fasen(p), ZWISCHEN_H / 2)


def stopfen():
    """Zierkopf nach unten gedruckt; drei Quetschrippen halten im Loch."""
    u = (Align.CENTER, Align.CENTER, Align.MIN)
    kopf = Cylinder(7.5, 1.8, align=u)
    kopf = chamfer(kopf.edges().group_by(Axis.Z)[0], 0.6)
    schaft = Pos(0, 0, 1.6) * Cylinder(KOPF_D / 2 - 0.25, 4.2, align=u)
    schaft = chamfer(schaft.edges().group_by(Axis.Z)[-1], 0.6)
    p = kopf + schaft
    for k in range(3):
        rippe = Rot(0, 0, 120 * k) * Pos(KOPF_D / 2 - 0.45, 0, 1.6) * Cylinder(0.55, 3.4, align=u)
        p += rippe
    return p


def platte(m, gap=5.0):
    """Zwei Module ineinander verschachtelt."""
    a = m.copy()
    b = m.copy()
    b.apply_transform(trimesh.transformations.rotation_matrix(radians(180), (0, 0, 1)))
    b.apply_translation((AUSLADUNG + DICKE + gap, HOEHE, 0))
    return a, b


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    m, z, s = modul(), zwischenstueck(), stopfen()
    print("Körper:", len(m.solids()), len(z.solids()), len(s.solids()), "Volumen cm³", m.volume / 1000)
    M = export_parts({"einfarbig": m}, OUT / "pb-bogenhalter_modul_170mm")["einfarbig"]
    export_parts({"einfarbig": z}, OUT / "pb-bogenhalter_zwischenstueck_80mm", write_preview=False)
    S = export_parts({"einfarbig": s}, OUT / "pb-bogenhalter_stopfen_15mm", write_preview=False)["einfarbig"]
    a, b = platte(M)
    ueber = trimesh.boolean.intersection([a, b])
    assert ueber.is_empty or ueber.volume < 1e-6, "Module auf der Platte überschneiden sich"
    export_parts({"einfarbig": trimesh.util.concatenate([a, b])},
                 OUT / "pb-bogenhalter_druckplatte_2-module")
    st = []
    for k in range(18):                       # 16 + 2 Reserve
        c = S.copy()
        c.apply_translation((20 * (k % 6), 20 * (k // 6), 0))
        st.append(c)
    export_parts({"einfarbig": trimesh.util.concatenate(st)},
                 OUT / "pb-bogenhalter_druckplatte_18-stopfen")
