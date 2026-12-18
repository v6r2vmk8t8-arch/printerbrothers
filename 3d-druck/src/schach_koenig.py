"""Schach-König (klassische Staunton-Form) – Ersatz für einen verlorenen König.

Maße aus Fotos (Lineal + Seitenansicht) abgeleitet: Gesamthöhe ~61 mm, Fuß-Ø ~22 mm.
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
    (0, 0), (10.9 - FASE, 0), (10.9, FASE),          # Fuß
    (10.9, 2.4), (9.9, 3.4), (9.9, 4.0),              # Rille
    (10.8, 5.4), (10.8, 6.6),                         # Fußwulst (glockenförmig)
    (10.2, 8.4), (9.3, 10.2), (8.6, 12.0),
    (8.0, 13.2), (6.8, 14.0), (5.9, 14.6),            # Schulter -> Schaft
    (5.4, 18.0), (4.7, 23.0), (4.25, 28.0), (4.2, 30.9),  # Schaft (verjüngt)
    (8.75, 35.4), (8.75, 36.0), (6.8, 36.4),          # Kragenscheibe (45° unten)
    (6.8, 37.2), (5.3, 37.8), (5.3, 39.6),            # Ring + Band
    (6.1, 40.2), (6.1, 40.8), (5.4, 41.2),            # oberer Ring
    (6.3, 45.0), (7.3, 49.6),                          # Krone (aufweitend)
    (7.6, 50.2), (7.6, 51.6), (7.1, 52.0),            # Kronenrand
    (3.5, 52.5), (0, 52.6),                            # Deckel leicht gewölbt
]

# Kreuz (in der XZ-Ebene, Dicke in Y)
KREUZ_HALS_R = 2.8
KREUZ_UNTEN = 52.2
KREUZ_OBEN = 61.0
KREUZ_SCHAFT_B = 4.4
KREUZ_ARM_B = 10.8
KREUZ_ARM_Z = (54.9, 58.1)
KREUZ_DICKE = 3.6


def koerper():
    pts = [(r, z) for r, z in PROFIL]
    return Manifold.revolve(CrossSection([pts]), 128)


def kreuz():
    hals = Manifold.cylinder(2.4, KREUZ_HALS_R, KREUZ_HALS_R, 64).translate((0, 0, KREUZ_UNTEN - 0.5))
    schaft = Manifold.cube((KREUZ_SCHAFT_B, KREUZ_DICKE, KREUZ_OBEN - KREUZ_UNTEN)).translate(
        (-KREUZ_SCHAFT_B / 2, -KREUZ_DICKE / 2, KREUZ_UNTEN))
    z0, z1 = KREUZ_ARM_Z
    # Arme mit 45°-Unterseite (kein Überhang)
    f = 1.5  # 45°-Fase unter den Armen
    arm_pts = [(-KREUZ_ARM_B / 2, z0 + 0.4), (-KREUZ_ARM_B / 2 + f, z0 - f + 0.4),
               (KREUZ_ARM_B / 2 - f, z0 - f + 0.4), (KREUZ_ARM_B / 2, z0 + 0.4),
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
