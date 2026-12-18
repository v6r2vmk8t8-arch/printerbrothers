"""Schach-König (Staunton-Stil) nach Foto – 20 mm breit (Fuß-Ø), 60 mm hoch inkl. Kreuz.

Aufrecht drucken, kein Support nötig: alle Unterseiten (Kragen, Kreuzarme) sind ≤ 45° geneigt.
Ausführen:  python3 3d-druck/src/schach-koenig.py
"""
import sys
import numpy as np
import trimesh
from manifold3d import CrossSection, JoinType, Manifold

sys.path.insert(0, ".claude/skills/stl-designer/scripts")
from stl_tools import export_parts

# ---------------- Parameter ----------------
HOEHE = 60.0          # Gesamthöhe inkl. Kreuz
BREITE = 20.0         # Fuß-Durchmesser
KREUZ_DICKE = 2.8     # Stärke des flachen Kreuzes
SEGMENTE = 128        # Rundheit

# Rotationsprofil (Radius r, Höhe z) – von unten nach oben, Maße für 20 x 60 mm
R = BREITE / 2
PROFIL = [
    (0.0, 0.0),
    (R - 0.5, 0.0),      # Fase gegen Elefantenfuß
    (R, 0.5),
    (R, 2.6),            # unterer Fußring
    (R - 0.6, 3.2),      # Kerbe
    (R - 0.6, 3.6),
    (R - 0.2, 4.2),      # zweiter Wulst
    (R - 0.4, 5.4),
    (R - 1.4, 6.4),
    (R - 2.6, 7.0),      # Hohlkehle
    (R - 2.8, 7.6),
    (R - 2.3, 8.2),      # kleiner Ring
    (R - 2.4, 8.9),
    (R - 4.2, 10.0),     # Übergang in den Schaft
    (3.9, 14.0),
    (3.4, 20.0),
    (3.15, 26.0),        # schlankster Schaft unter dem Kragen
    (3.3, 27.0),
    (8.2, 31.9),         # Kragen-Unterseite 45°
    (8.4, 32.3),
    (8.2, 32.8),
    (6.6, 33.4),         # Kragen-Oberseite
    (6.4, 33.9),
    (6.9, 34.5),         # Ring über dem Kragen
    (6.7, 35.2),
    (5.9, 35.6),         # Hals der Krone
    (5.9, 36.4),
    (6.4, 37.0),         # Perlring
    (6.0, 37.6),
    (5.7, 38.0),
    (8.6, 47.0),         # Krone weitet sich nach oben (Kelch)
    (9.0, 47.4),
    (9.0, 48.4),         # oberer Kronenrand
    (8.7, 48.8),
    (7.6, 49.1),
    (5.5, 49.6),         # leicht gewölbter Deckel
    (3.2, 50.0),
    (2.6, 50.4),         # Sockel fürs Kreuz
    (2.3, 51.4),
    (0.0, 51.4),
]

# Kreuz (Ansicht von vorne, x = Breite, z ab Kreuzfuß); Arme nach außen breiter wie im Foto
KREUZ_FUSS = 51.0
KREUZ = [
    (-1.4, 0.0), (1.4, 0.0),
    (1.4, 3.0),
    (3.6, 5.2),          # Arm-Unterseite 45°
    (4.6, 5.6), (4.6, 7.4),  # Arm-Ende (leicht ausgestellt)
    (1.6, 6.9),
    (2.0, HOEHE - KREUZ_FUSS),  # oberer Balken, nach oben breiter
    (-2.0, HOEHE - KREUZ_FUSS),
    (-1.6, 6.9),
    (-4.6, 7.4), (-4.6, 5.6),
    (-3.6, 5.2),
    (-1.4, 3.0),
]


def koerper():
    cs = CrossSection([PROFIL])
    return Manifold.revolve(cs, SEGMENTE)


def kreuz():
    cs = CrossSection([KREUZ]).offset(-0.2, JoinType.Round).offset(0.2, JoinType.Round)
    m = Manifold.extrude(cs, KREUZ_DICKE)                # Polygon in XY, Dicke in Z
    m = m.translate((0, 0, -KREUZ_DICKE / 2))
    m = m.rotate((90, 0, 0))                             # Y -> Z: Kreuz steht aufrecht
    return m.translate((0, 0, KREUZ_FUSS))


koenig = koerper() + kreuz()
assert len(koenig.decompose()) == 1, "Teile nicht verbunden"

mesh = koenig.to_mesh()
tm = trimesh.Trimesh(vertices=np.asarray(mesh.vert_properties)[:, :3],
                     faces=np.asarray(mesh.tri_verts), process=False)
print("Maße:", np.round(tm.extents, 2), "Volumen cm³:", round(tm.volume / 1000, 2))
export_parts({"schwarz": tm}, f"3d-druck/schach-koenig_{int(HOEHE)}mm")
