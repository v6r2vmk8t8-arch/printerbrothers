"""Zylindrische Distanzhülse / Beilagscheibe.

Außen-Ø 6 mm, Loch für 3 mm (M3), Länge 5 mm.
Erzeugt ein Einzelteil und eine Druckplatte mit mehreren Stück.
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, Manifold, set_circular_segments

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import export_parts  # noqa: E402

# ---- Parameter (mm) ----
AUSSEN_D = 6.0
LOCH_NENN = 3.0      # gewünschtes Loch
LOCH_ZUGABE = 0.2    # gedruckte Löcher werden kleiner → +0,2 mm, damit 3 mm sicher passen
LAENGE = 5.0
FASE = 0.3           # Fase an der Unterkante (außen + Loch) gegen Elefantenfuß
ANZAHL = 10          # Stück auf der Druckplatte
ABSTAND = 10.0       # Mittenabstand auf der Platte

set_circular_segments(96)


def huelse() -> Manifold:
    ra = AUSSEN_D / 2
    ri = (LOCH_NENN + LOCH_ZUGABE) / 2
    f = FASE
    # Halbprofil (r, z), um die Z-Achse gedreht
    profil = [
        (ri + f, 0), (ra - f, 0), (ra, f), (ra, LAENGE),
        (ri, LAENGE), (ri, f),
    ]
    return Manifold.revolve(CrossSection([profil]), 96)


def to_tm(m: Manifold) -> trimesh.Trimesh:
    mesh = m.to_mesh()
    return trimesh.Trimesh(np.asarray(mesh.vert_properties)[:, :3],
                           np.asarray(mesh.tri_verts), process=False)


if __name__ == "__main__":
    h = huelse()
    out = ROOT / "3d-druck"
    export_parts({"einfarbig": to_tm(h)}, str(out / "pb-distanzhuelse_6x3x5mm"))

    cols = 5
    platte = Manifold()
    for i in range(ANZAHL):
        platte += h.translate(((i % cols) * ABSTAND, (i // cols) * ABSTAND, 0))
    export_parts({"einfarbig": to_tm(platte)},
                 str(out / f"pb-distanzhuelse_6x3x5mm_{ANZAHL}stk"))
