"""Schach-König (Staunton-Form) – Ersatz für einen verlorenen König.

Umriss des Körpers direkt aus einem Frontalfoto nachgezeichnet, Kreuz als 2-mm-Platte nach Nahfoto
(Silhouette → Radius je Bildzeile um die Mittelachse), skaliert auf 61 mm Gesamthöhe.
Zum Anpassen SKALA ändern (z. B. 1.05 = 5 % größer) oder in Bambu Studio skalieren.
Druck: stehend, Fuß nach unten; Baumstützen nur unter Kragenscheibe und Querleiste.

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

PROFIL = [  # nachgezeichnet aus Frontalfoto (r, z) in mm
    (0.00, 0.00), (10.04, 0.00), (10.76, 0.52), (10.81, 0.78),
    (10.83, 1.04), (10.83, 1.30), (10.78, 1.56), (10.73, 1.82),
    (10.65, 2.09), (10.54, 2.35), (10.45, 2.61), (10.44, 2.87),
    (10.47, 3.13), (10.47, 3.39), (10.44, 3.65), (10.47, 3.91),
    (10.58, 4.17), (10.69, 4.43), (10.75, 4.69), (10.76, 4.95),
    (10.76, 5.21), (10.75, 5.47), (10.72, 5.74), (10.66, 6.00),
    (10.56, 6.26), (10.44, 6.52), (10.31, 6.78), (10.15, 7.04),
    (9.97, 7.30), (9.77, 7.56), (9.58, 7.82), (9.40, 8.08),
    (9.22, 8.34), (9.07, 8.60), (8.96, 8.86), (8.85, 9.12),
    (8.74, 9.38), (8.66, 9.65), (8.59, 9.91), (8.54, 10.17),
    (8.47, 10.43), (8.36, 10.69), (8.27, 10.95), (8.14, 11.21),
    (7.94, 11.47), (7.72, 11.73), (7.46, 11.99), (7.16, 12.25),
    (6.88, 12.51), (6.60, 12.77), (6.41, 13.03), (6.33, 13.29),
    (6.27, 13.56), (6.19, 13.82), (6.10, 14.08), (6.04, 14.34),
    (5.99, 14.60), (5.92, 14.86), (5.85, 15.12), (5.80, 15.38),
    (5.74, 15.64), (5.70, 15.90), (5.64, 16.16), (5.60, 16.42),
    (5.55, 16.68), (5.50, 16.94), (5.44, 17.21), (5.37, 17.47),
    (5.35, 17.73), (5.29, 17.99), (5.22, 18.25), (5.16, 18.51),
    (5.11, 18.77), (5.08, 19.03), (5.02, 19.29), (4.98, 19.55),
    (4.97, 19.81), (4.95, 20.07), (4.90, 20.33), (4.86, 20.59),
    (4.82, 20.85), (4.76, 21.12), (4.72, 21.38), (4.67, 21.64),
    (4.62, 21.90), (4.56, 22.16), (4.52, 22.42), (4.49, 22.68),
    (4.47, 22.94), (4.43, 23.20), (4.42, 23.46), (4.40, 23.72),
    (4.36, 23.98), (4.34, 24.24), (4.34, 24.50), (4.32, 24.76),
    (4.28, 25.03), (4.22, 25.29), (4.20, 25.55), (4.18, 25.81),
    (4.16, 26.07), (4.12, 26.33), (4.09, 26.59), (4.09, 26.85),
    (4.08, 27.11), (4.05, 27.37), (4.03, 27.63), (4.02, 27.89),
    (4.03, 28.15), (4.06, 28.41), (4.06, 28.68), (4.04, 28.94),
    (4.03, 29.20), (4.02, 29.46), (3.98, 29.72), (3.93, 29.98),
    (3.92, 30.24), (3.93, 30.50), (3.94, 30.76), (3.95, 31.02),
    (3.95, 31.28), (3.91, 31.54), (3.98, 31.80), (5.40, 32.06),
    (8.26, 32.32), (8.49, 32.59), (8.54, 32.85), (8.51, 33.11),
    (8.39, 33.37), (8.04, 33.63), (7.21, 33.89), (6.45, 34.15),
    (6.58, 34.41), (6.68, 34.67), (6.64, 34.93), (6.55, 35.19),
    (6.35, 35.45), (6.01, 35.71), (5.67, 35.97), (5.48, 36.24),
    (5.42, 36.50), (5.41, 36.76), (5.40, 37.02), (5.41, 37.28),
    (5.40, 37.54), (5.40, 37.80), (5.39, 38.06), (5.40, 38.32),
    (5.50, 38.58), (5.70, 38.84), (5.85, 39.10), (5.86, 39.36),
    (5.73, 39.62), (5.61, 39.88), (5.66, 40.15), (5.78, 40.41),
    (5.89, 40.67), (6.00, 40.93), (6.08, 41.19), (6.16, 41.45),
    (6.27, 41.71), (6.39, 41.97), (6.49, 42.23), (6.60, 42.49),
    (6.68, 42.75), (6.79, 43.01), (6.89, 43.27), (7.00, 43.53),
    (7.12, 43.79), (7.23, 44.06), (7.35, 44.32), (7.48, 44.58),
    (7.59, 44.84), (7.69, 45.10), (7.78, 45.36), (7.87, 45.62),
    (8.00, 45.88), (8.12, 46.14), (8.21, 46.40), (8.30, 46.66),
    (8.38, 46.92), (8.50, 47.18), (8.63, 47.44), (8.70, 47.71),
    (8.75, 47.97), (8.79, 48.23), (8.81, 48.49), (8.41, 48.79),
    (7.51, 49.04), (3.50, 49.34), (0.00, 49.44),
]

# Kreuz: flache Platte (2 mm) in Sanduhr-Form mit Querleiste durch die Taille.
# Umriss aus Nahfoto nachgezeichnet; Perlen seitlich spitz, nur oben rund.
KRONE_OBEN = PROFIL[-1][1]
KREUZ_DICKE = 2.0
SCHEIBE = (3.27, 1.0)   # runde Scheibe unter dem Kreuz: Radius, Höhe
KREUZ_HALB = [  # rechte Hälfte (x, z über Krone) in mm; Perle liegt direkt auf der Scheibe, von unten nach oben
    # untere Perle = Spiegelbild der oberen (an der Leistenmitte z = 5.54)
    (1.20, 0.60), (1.20, 1.00), (1.79, 1.18), (2.35, 1.47),   # unten rund
    (2.84, 1.76), (3.18, 2.06),
    (3.25, 2.51),                                  # Spitze untere Perle
    (1.57, 3.80), (1.70, 4.13), (1.70, 6.95),      # Taille (unter der Leiste)
    (1.57, 7.28),
    (3.25, 8.57),                                  # Spitze obere Perle
    (3.18, 9.02), (2.84, 9.32), (2.35, 9.61),     # oben rund
    (1.79, 9.90), (1.20, 10.08), (0.00, 10.16),
]
LEISTE = (10.84, 2.61, 5.54)  # Breite, Höhe, Mitte über Krone


def koerper():
    return Manifold.revolve(CrossSection([PROFIL]), 160)


def kreuz():
    rechts = [(x, z + KRONE_OBEN) for x, z in KREUZ_HALB]
    links = [(-x, z) for x, z in reversed(rechts[:-1])]
    umriss = CrossSection([links + rechts])
    if umriss.area() < 0:
        umriss = CrossSection([(links + rechts)[::-1]])
    b, h, zm = LEISTE
    z = KRONE_OBEN + zm
    leiste = CrossSection([[(-b / 2, z - h / 2), (b / 2, z - h / 2), (b / 2, z + h / 2), (-b / 2, z + h / 2)]])
    platte = ((umriss + leiste).extrude(KREUZ_DICKE).rotate((90, 0, 0))
              .translate((0, KREUZ_DICKE / 2, 0)))
    scheibe = Manifold.cylinder(SCHEIBE[1] + 0.5, SCHEIBE[0], SCHEIBE[0], 96).translate(
        (0, 0, KRONE_OBEN - 0.5))
    return platte + scheibe


def main():
    m = (koerper() + kreuz()).scale((SKALA, SKALA, SKALA))
    assert len(m.decompose()) == 1
    mesh = m.to_mesh()
    tm = trimesh.Trimesh(np.array(mesh.vert_properties)[:, :3], np.array(mesh.tri_verts), process=False)
    h = round(tm.extents[2])
    export_parts({"weiss": tm}, str(ROOT / f"3d-druck/schach-koenig/schach-koenig_{h}mm"))


if __name__ == "__main__":
    main()
