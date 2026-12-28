"""PB Wurfstern (Ø 120 mm, 4 Zacken) mit graviertem Printer-Brothers-Logo.

- Flug: Nabe vertieft, Masse in den Zacken -> mehr Kreiselstabilität; Logo so platziert,
  dass der Schwerpunkt genau in der Drehachse liegt.
- Spitze Silhouette, aber bewusst entschärft: Spitzen mit TIP_R gerundet, Kanten mit Steg statt Schneide.
- Flach gedruckt, Logo oben, ohne Stützen.

Aufruf:  python3 3d-druck/src/pb_wurfstern.py
"""
import sys
from pathlib import Path

import numpy as np
from manifold3d import CrossSection, JoinType, Manifold, set_circular_segments

sys.path.insert(0, str(Path(__file__).parent))
import pb_kaffeeklipp as KK  # noqa: E402  (Logo-Import, stl_tools)
from stl_tools import export_parts, preview  # noqa: E402

set_circular_segments(128)
OUT = KK.ROOT / "3d-druck/wurfstern"

R = 60.0          # Mitte bis Spitze
N = 4             # Zacken
T = 5.0           # Dicke der Zacken
BASE_R, BASE_W = 21.0, 15.0   # breiteste Stelle der Zacke: Abstand zur Mitte, halbe Breite
HUB_R = 28.0      # Nabe
RECESS_R = 24.0   # Vertiefung in der Nabe
RECESS = 1.4      # Tiefe der Vertiefung
TIP_R = 1.5       # Rundung der Spitzen (Sicherheit, nicht verkleinern)
BEVEL = 1.4       # Fase oben (45°)
CHAMFER = 0.8     # Fase unten (45°)
ENGRAVE = 0.8     # Gravurtiefe
KK.LOGO_R = 22.0


def bevelled(cs):
    """Konvexe Kontur -> Körper mit Fasen oben und unten."""
    lvl = [(CHAMFER, 0.0), (0.0, CHAMFER), (0.0, T - BEVEL), (BEVEL, T)]
    pts = [(x, y, z) for d, z in lvl
           for p in cs.offset(-d, JoinType.Miter).to_polygons() for x, y in p]
    return Manifold.hull_points(pts)


def star():
    # Spitzenrundung: Kontur um TIP_R nach innen und rund wieder nach außen; Länge ausgleichen
    half = np.arctan2(BASE_W, R - BASE_R)
    tip = R + TIP_R * (1 / np.sin(half) - 1)
    kite = CrossSection([[(0, 0), (BASE_R, -BASE_W), (tip, 0), (BASE_R, BASE_W)]])
    kite = kite.offset(-TIP_R, JoinType.Miter).offset(TIP_R, JoinType.Round)
    m = bevelled(CrossSection.circle(HUB_R))
    for k in range(N):
        m += bevelled(kite).rotate((0, 0, 45 + 360 / N * k))
    m -= Manifold.cylinder(RECESS + 1, RECESS_R, RECESS_R + RECESS + 1).translate((0, 0, T - RECESS))
    g, w, _ = KK.load_logo()
    logo = g + w
    c = KK.to_tm(KK.ext(logo, 1)).center_mass  # Flächenschwerpunkt -> Drehachse (Wuchtung)
    logo = logo.translate((-c[0], -c[1]))
    r_max = max(np.hypot(*np.array(p).T).max() for p in logo.to_polygons())
    assert r_max < RECESS_R - 0.4, f"Logo ragt über die Vertiefung: {r_max:.1f}"
    z = T - RECESS - ENGRAVE
    return m - KK.ext(logo, 5, z), KK.ext(logo, 0.05, z)   # Körper, Gravurgrund (nur Vorschau)


if __name__ == "__main__":
    m, grund = star()
    assert len(m.decompose()) == 1
    tm = KK.to_tm(m)
    print("Schwerpunkt", tm.center_mass.round(3), "max. Radius", np.hypot(*tm.vertices[:, :2].T).max().round(2))
    export_parts({"einfarbig": tm}, OUT / "pb-wurfstern_120mm", write_preview=False)
    preview({"einfarbig": tm, "schwarz": KK.to_tm(grund)}, OUT / "pb-wurfstern_120mm_vorschau.png")
