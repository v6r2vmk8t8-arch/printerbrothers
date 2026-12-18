"""Schach-König (klassische Staunton-Form) – Ersatz für einen verlorenen König.

Maße aus Fotos mit Lineal abgeleitet (Gesamthöhe ~60 mm, Fuß-Ø ~22 mm).
Zum Anpassen nur SKALA ändern (z. B. 1.05 = 5 % größer) oder in Bambu Studio skalieren.
Druck: stehend, Fuß nach unten, ohne Stützen.

Aufruf: python3 3d-druck/src/schach_koenig.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, Manifold

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import export_parts  # noqa: E402


SKALA = 1.0          # Gesamtskalierung
FASE = 0.5           # Fase an der Unterkante (gegen Elefantenfuß)

# Rotationsprofil (Radius r, Höhe z) in mm, von unten nach oben
PROFIL = [
    (0, 0), (11.0 - FASE, 0), (11.0, FASE),          # Fuß
    (11.0, 2.2), (10.3, 3.0), (10.3, 3.4),            # Rille
    (11.0, 4.2), (11.0, 6.0),                         # Fußwulst
    (10.4, 7.8), (9.2, 9.6), (7.6, 11.2), (6.4, 12.6),  # Kuppel
    (5.9, 14.0),                                       # Beginn Schaft
    (5.0, 22.0), (4.5, 28.0), (4.3, 32.5),            # Schaft (verjüngt)
    (8.6, 36.8), (8.6, 37.8), (7.4, 38.4),            # Kragen unten (45° unten)
    (5.6, 38.8), (7.4, 40.6), (7.4, 41.4), (5.4, 41.9),  # Kragen oben
    (5.4, 42.6),                                       # Hals
    (7.0, 47.0), (8.3, 50.8),                          # Krone (aufweitend)
    (8.6, 51.6), (8.6, 52.6), (8.0, 53.2),            # Kronenrand
    (4.0, 53.9), (0, 54.1),                            # Deckel leicht gewölbt
]

# Kreuz (in der XZ-Ebene, Dicke in Y)
KREUZ_HALS_R = 2.4
KREUZ_UNTEN = 53.6
KREUZ_OBEN = 61.0
KREUZ_SCHAFT_B = 3.4
KREUZ_ARM_B = 9.6
KREUZ_ARM_Z = (55.6, 58.0)
KREUZ_DICKE = 3.4


def koerper():
    pts = [(r, z) for r, z in PROFIL]
    return Manifold.revolve(CrossSection([pts]), 128)


def kreuz():
    hals = Manifold.cylinder(1.6, KREUZ_HALS_R, KREUZ_HALS_R, 64).translate((0, 0, KREUZ_UNTEN - 0.5))
    schaft = Manifold.cube((KREUZ_SCHAFT_B, KREUZ_DICKE, KREUZ_OBEN - KREUZ_UNTEN)).translate(
        (-KREUZ_SCHAFT_B / 2, -KREUZ_DICKE / 2, KREUZ_UNTEN))
    z0, z1 = KREUZ_ARM_Z
    # Arme mit 45°-Unterseite (kein Überhang)
    arm_pts = [(-KREUZ_ARM_B / 2, z0 + 1.0), (-KREUZ_SCHAFT_B / 2, z0 - 1.0),
               (KREUZ_SCHAFT_B / 2, z0 - 1.0), (KREUZ_ARM_B / 2, z0 + 1.0),
               (KREUZ_ARM_B / 2, z1), (-KREUZ_ARM_B / 2, z1)]
    arm = (CrossSection([arm_pts]).extrude(KREUZ_DICKE)
           .rotate((90, 0, 0)).translate((0, KREUZ_DICKE / 2, 0)))
    # Kanten oben leicht abrunden: Kreuzspitze mit kleiner Fase
    return hals + schaft + arm


def main():
    m = (koerper() + kreuz()).scale((SKALA, SKALA, SKALA))
    assert len(m.decompose()) == 1
    mesh = m.to_mesh()
    tm = trimesh.Trimesh(np.array(mesh.vert_properties)[:, :3], np.array(mesh.tri_verts), process=False)
    h = round(tm.extents[2])
    export_parts({"weiss": tm}, str(ROOT / f"3d-druck/schach-koenig/schach-koenig_{h}mm"))


if __name__ == "__main__":
    main()
