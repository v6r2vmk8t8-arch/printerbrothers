"""Schach-König (klassische Staunton-Form) – Ersatz für einen verlorenen König.

Maße aus Fotos (Lineal + Seitenansicht) abgeleitet: Gesamthöhe ~61 mm, Fuß-Ø ~22 mm.
Zum Anpassen nur SKALA ändern (z. B. 1.05 = 5 % größer) oder in Bambu Studio skalieren.
Druck: stehend, Fuß nach unten; Baumstützen nur unter Kragenscheibe und Kreuzarmen.

Aufruf: python3 3d-druck/src/schach_koenig.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, JoinType, Manifold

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
    (5.4, 18.0), (4.7, 23.0), (4.25, 28.0), (4.1, 33.4),  # Schaft (verjüngt)
    (7.9, 33.6), (8.4, 33.8), (8.7, 34.2), (8.8, 34.7),   # Kragenscheibe: flache
    (8.7, 35.2), (8.4, 35.6), (7.9, 35.8),                # Unterseite, runder Rand
    (6.0, 35.8), (6.4, 36.0), (6.6, 36.4), (6.6, 36.8),   # runder Wulst
    (6.4, 37.2), (6.0, 37.4),
    (5.5, 37.4), (5.5, 40.0),                             # Band
    (5.9, 40.1), (5.9, 40.8), (5.5, 40.9),                # dünner Ring
    (5.5, 41.2),                                          # Kronenansatz
    (6.3, 45.0), (7.3, 49.6),                          # Krone (aufweitend)
    (7.6, 50.2), (7.6, 51.6), (7.1, 52.0),            # Kronenrand
    (3.5, 52.5), (0, 52.6),                            # Deckel leicht gewölbt
]

# Kreuz: flache Platte (XZ-Ebene, Dicke in Y) aus gerader Querleiste mit runden Ecken
# und zwei ovalen, rundlichen Teilen oben und unten – nach Nahaufnahme des Originals.
KREUZ_DICKE = 3.6
ARM_Z = (54.9, 58.2)        # Querleiste: Unter-/Oberkante
ARM_B = 10.7                # Spannweite
OVAL_OBEN = (6.0, 57.3, 61.0)   # Breite, Unterkante (in der Leiste), Oberkante
OVAL_UNTEN = (6.6, 51.7, 55.8)  # Breite, Unterkante (in der Krone), Oberkante
OVAL_N = 2.4                # Superellipse: 2 = Ellipse, größer = eckiger


def oval(breite, z_unten, z_oben, n=OVAL_N, k=96):
    a, b = breite / 2, (z_oben - z_unten) / 2
    zc = (z_unten + z_oben) / 2
    t = np.linspace(0, 2 * np.pi, k, endpoint=False)
    c, s_ = np.cos(t), np.sin(t)
    pts = [(a * np.sign(ci) * abs(ci) ** (2 / n), zc + b * np.sign(si) * abs(si) ** (2 / n))
           for ci, si in zip(c, s_)]
    return CrossSection([pts])


def koerper():
    return Manifold.revolve(CrossSection([PROFIL]), 128)


def kreuz():
    z0, z1 = ARM_Z
    leiste = CrossSection([[(-ARM_B / 2, z0), (ARM_B / 2, z0), (ARM_B / 2, z1), (-ARM_B / 2, z1)]])
    leiste = leiste.offset(-0.7, JoinType.Round).offset(0.7, JoinType.Round)
    form = leiste + oval(*OVAL_OBEN) + oval(*OVAL_UNTEN)
    return (form.extrude(KREUZ_DICKE).rotate((90, 0, 0))
            .translate((0, KREUZ_DICKE / 2, 0)))


def main():
    m = (koerper() + kreuz()).scale((SKALA, SKALA, SKALA))
    assert len(m.decompose()) == 1
    mesh = m.to_mesh()
    tm = trimesh.Trimesh(np.array(mesh.vert_properties)[:, :3], np.array(mesh.tri_verts), process=False)
    h = round(tm.extents[2])
    export_parts({"weiss": tm}, str(ROOT / f"3d-druck/schach-koenig/schach-koenig_{h}mm"))


if __name__ == "__main__":
    main()
