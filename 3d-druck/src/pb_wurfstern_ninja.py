"""PB Wurfstern „Ninja“ (Ø 150 mm): 5 Zacken, breite Fasen, Rauten-Durchbrüche, runde Kerben, Logo graviert.

- Spitze Optik über schlanke Zacken und zulaufende Fasenlinien, bewusst entschärft:
  Spitzen mit TIP_R gerundet, Kanten mit senkrechtem Steg statt Schneide.
- Schwerpunkt in der Drehachse. Flach gedruckt, Logo oben, ohne Stützen.

Aufruf:  python3 3d-druck/src/pb_wurfstern_ninja.py   (manifold3d < 4)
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

R = 75.0          # Mitte bis Spitze
N = 5
T = 5.0           # Dicke
BEVEL = 2.8       # Fase oben (45°)
CHAMFER = 0.6     # Fase unten
RHO = 32.0        # Radius der Innenecken
NOTCH_R = 5.0     # runde Kerben in den Innenecken
TIP_R = 1.5       # Rundung der Spitzen (Sicherheit, nicht verkleinern)
CUT = (34.0, 42.0, 60.0, 5.0)  # Raute: innen, breiteste Stelle, außen, halbe Breite
CUT_BEVEL = 1.6
ENGRAVE = 0.8
KK.LOGO_R = 22.0


def hull_levels(cs, levels):
    """Konvexe Kontur, je Höhe z um d versetzt (d>0 = größer) -> Körper."""
    return Manifold.hull_points([(x, y, z) for d, z in levels
                                 for p in cs.offset(d, JoinType.Miter).to_polygons() for x, y in p])


def star():
    bx, bw = RHO * np.cos(np.pi / N), RHO * np.sin(np.pi / N)
    half = np.arctan2(bw, R - bx)
    tip = R + TIP_R * (1 / np.sin(half) - 1)
    kite = CrossSection([[(0, 0), (bx, -bw), (tip, 0), (bx, bw)]])
    # nur die Spitze runden, Innenecken unverändert
    kite = kite.offset(-TIP_R, JoinType.Miter).offset(TIP_R, JoinType.Round) + \
        (kite ^ CrossSection.square((2 * (bx + 10), 4 * R), True))
    r0, rm, r1, w = CUT
    raute = CrossSection([[(r0, 0), (rm, -w), (r1, 0), (rm, w)]])
    arm = hull_levels(kite, [(-CHAMFER, 0), (0, CHAMFER), (0, T - BEVEL), (-BEVEL, T)])
    arm -= KK.ext(raute, T + 2, -1)
    arm -= hull_levels(raute, [(0, T - CUT_BEVEL), (CUT_BEVEL + 1, T + 1)])
    notch = KK.revolve_profile([(0, -1), (NOTCH_R + CHAMFER + 1, -1), (NOTCH_R, CHAMFER), (NOTCH_R, T - 1.5),
                                (NOTCH_R + 2.5, T + 1), (0, T + 1)]).translate((RHO, 0, 0))
    # Kern füllt die Fasenrillen zwischen den Zacken
    m = KK.revolve_profile([(0, 0), (26, 0), (26.6, CHAMFER), (26.6, T - 1), (25.6, T), (0, T)])
    for k in range(N):
        m += arm.rotate((0, 0, 90 + 360 / N * k))
    for k in range(N):
        m -= notch.rotate((0, 0, 90 + 360 / N * (k + 0.5)))
    g, wh, _ = KK.load_logo()
    logo = g + wh
    cm = KK.to_tm(KK.ext(logo, 1)).center_mass   # Flächenschwerpunkt -> Drehachse (Wuchtung)
    logo = logo.translate((-cm[0], -cm[1]))
    return m - KK.ext(logo, 5, T - ENGRAVE), KK.ext(logo, 0.05, T - ENGRAVE)


if __name__ == "__main__":
    m, grund = star()
    assert len(m.decompose()) == 1
    tm = KK.to_tm(m)
    print("Schwerpunkt", tm.center_mass.round(3), "max. Radius", np.hypot(*tm.vertices[:, :2].T).max().round(2))
    export_parts({"einfarbig": tm}, OUT / "pb-wurfstern-ninja_150mm", write_preview=False)
    preview({"einfarbig": tm, "gruen": KK.to_tm(grund)}, OUT / "pb-wurfstern-ninja_150mm_vorschau.png",
            {"einfarbig": "#55585c", "gruen": "#39ff14"})
