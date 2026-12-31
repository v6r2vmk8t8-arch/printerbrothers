"""Übergroße Pins zum Befestigen von Papier-Zielscheiben auf Hartschaum (4 Stück).

Liegend gedruckt: unten abgeflacht, Schichten laufen längs durch den Stift.
X = Stiftachse (Kopf bei x<0, Spitze bei +x), Z = oben beim Druck.
Aufruf:  python3 3d-druck/src/pb_zielscheiben_pin.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, Manifold

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import export_parts  # noqa: E402

OUT = ROOT / "3d-druck/zielscheiben-pin"

# --- Parameter (mm) ---
STIFT_D = 6.0
STIFT_L = 50.0        # Länge im Schaumstoff
SPITZE_L = 13.0
TELLER_D = 30.0       # drückt das Papier flächig an
TELLER_H = 3.0
GRIFF_D = 13.0
GRIFF_L = 11.0
KNAUF_D = 20.0
KNAUF_H = 4.0
RILLE_H = 0.7         # Widerhaken: flach, damit sich der Pin wieder ziehen lässt
RILLEN = 5
FLACH = 2.1           # Abflachung unter der Achse = Auflagefläche am Druckbett
N = 96


def dreh(profil):
    """Profil [(x, r)] um die X-Achse drehen."""
    cs = CrossSection([[(r, x) for x, r in profil]])
    if cs.area() <= 0:
        cs = CrossSection([[(r, x) for x, r in reversed(profil)]])
    return Manifold.revolve(cs, N).rotate((0, 90, 0))


def pin():
    r, R = STIFT_D / 2, TELLER_D / 2
    g, k = GRIFF_D / 2, KNAUF_D / 2
    x1 = -TELLER_H
    x2 = x1 - GRIFF_L
    x3 = x2 - KNAUF_H
    f = 0.8
    kopf = dreh([(1, 0), (1, r), (0, r + 1), (0, R - 0.4), (-0.4, R), (x1 + f, R), (x1, R - f), (x1, g + 2),
                 (x1 - 2, g), (x2 + 3, g), (x2, k - 0.6), (x2 - 0.6, k), (x3 + f, k), (x3, k - f), (x3, 0)])
    gerade = STIFT_L - SPITZE_L
    stift = dreh([(-1, 0), (-1, r), (gerade, r), (gerade, 0)])
    # Spitze läuft schräg zum Druckbett hin zu -> kein Überhang
    ende = Manifold.sphere(0.8, 32).translate((STIFT_L - 0.8, 0, -FLACH + 0.4))
    stift += Manifold.batch_hull([dreh([(gerade - 0.5, 0), (gerade - 0.5, r), (gerade, r), (gerade, 0)]), ende])
    for i in range(RILLEN):          # Sägezahn: flache Flanke zur Spitze, steile zum Kopf
        x = gerade - 2 - i * 5.5
        stift += dreh([(x - 3.2, 0), (x - 3.2, r), (x - 2.6, r + RILLE_H), (x, r - 0.1), (x, 0)])
    p = kopf + stift
    p = p.trim_by_plane((0, 0, 1), -FLACH).translate((0, 0, FLACH))
    assert len(p.decompose()) == 1
    return p


def tm(m):
    g = m.to_mesh()
    return trimesh.Trimesh(np.asarray(g.vert_properties)[:, :3], np.asarray(g.tri_verts), process=False)


if __name__ == "__main__":
    p = pin()
    export_parts({"einfarbig": tm(p)}, OUT / "pb-zielscheiben-pin_68mm")
    vier = [p.translate((0, i * 36, 0)) for i in range(4)]
    export_parts({"einfarbig": trimesh.util.concatenate([tm(q) for q in vier])},
                 OUT / "pb-zielscheiben-pin_druckplatte_4-stueck")
