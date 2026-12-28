"""PB Wurfstern „Sichel“ (Ø 130 mm): 4 geschwungene Klingen mit Mittelgrat + 4 Zwischendornen, Logo graviert.

- Schlanke, spitz zulaufende Silhouette, bewusst entschärft: Spitzen mit TIP_R gerundet,
  Kanten mit senkrechtem Steg (EDGE) statt Schneide.
- Schwerpunkt in der Drehachse. Flach gedruckt, Logo oben, ohne Stützen.

Aufruf:  python3 3d-druck/src/pb_wurfstern_sichel.py   (manifold3d < 4)
"""
import sys
from pathlib import Path

import numpy as np
from manifold3d import CrossSection, Manifold, set_circular_segments

sys.path.insert(0, str(Path(__file__).parent))
import pb_kaffeeklipp as KK  # noqa: E402  (Logo-Import, stl_tools)
from stl_tools import export_parts, preview  # noqa: E402

set_circular_segments(128)
OUT = KK.ROOT / "3d-druck/wurfstern"

R = 65.0          # Mitte bis Klingenspitze
R_DORN = 42.0     # Mitte bis Spitze der Zwischendornen
N = 4
T = 5.4           # Höhe am Grat (Klingenwurzel)
T_TIP = 3.0       # Höhe an der Spitze
EDGE = 1.6        # Höhe des senkrechten Kantenstegs
CHAMFER = 0.6     # Fase unten
TIP_R = 1.5       # Rundung der Spitzen (Sicherheit, nicht verkleinern)
HUB_R, HUB_T = 27.5, 5.0
RECESS_R, RECESS = 23.5, 1.4
ENGRAVE = 0.8
KK.LOGO_R = 22.0


def spine(r, r0, r1, sweep):
    a = np.radians(sweep) * np.clip((r - r0) / (r1 - r0), 0, 1) ** 1.4
    return np.array([r * np.cos(a), r * np.sin(a)])


def station(c, w, h):
    """Pyramidenförmiger Querschnitt um Punkt c: Kreis Radius w, Grat bei Höhe h."""
    a = np.linspace(0, 2 * np.pi, 48, endpoint=False)
    ring = np.stack([np.cos(a), np.sin(a)], 1)
    ch = min(CHAMFER, w * 0.4)
    top = min(0.8, w * 0.5)
    return [(*(c + ring_p * rr), z) for rr, z in
            ((w - ch, 0), (w, ch), (w, ch + EDGE), (top, h)) for ring_p in ring]


def blade(r1, w0, sweep, power, h0, r0=20.0, n=36):
    end = r1 - TIP_R
    st = []
    for t in np.linspace(0, 1, n):
        w = TIP_R + (w0 - TIP_R) * (1 - t) ** power
        st.append(station(spine(r0 + (end - r0) * t, r0, end, sweep), w, h0 + (T_TIP - h0) * t))
    m = Manifold()
    for a, b in zip(st, st[1:]):
        m += Manifold.hull_points(a + b)
    return m


def slot(sweep):
    """Durchbruch entlang der Klinge, läuft nach außen schmal zu."""
    cs = CrossSection()
    rs = np.linspace(32, 45, 14)
    ds = [CrossSection.circle(2.3 - 1.4 * t).translate(tuple(spine(r, 20, R - TIP_R, sweep)))
          for r, t in zip(rs, np.linspace(0, 1, 14))]
    for a, b in zip(ds, ds[1:]):
        cs += CrossSection.batch_hull([a, b])
    return KK.ext(cs, 20, -5)


def star():
    c = 0.8
    m = KK.revolve_profile([(0, 0), (HUB_R - c, 0), (HUB_R, c), (HUB_R, HUB_T - 1.2),
                            (HUB_R - 1.2, HUB_T), (0, HUB_T)])
    for k in range(N):
        a = 360 / N * k
        m += (blade(R, 14.0, 34, 1.15, T) - slot(34)).rotate((0, 0, a + 30))
        m += blade(R_DORN, 7.5, 16, 1.0, 4.4).rotate((0, 0, a + 30 + 45 + 8))
    m -= Manifold.cylinder(6, RECESS_R, RECESS_R + 6).translate((0, 0, HUB_T - RECESS))
    g, w, _ = KK.load_logo()
    logo = g + w
    cm = KK.to_tm(KK.ext(logo, 1)).center_mass   # Flächenschwerpunkt -> Drehachse (Wuchtung)
    logo = logo.translate((-cm[0], -cm[1]))
    z = HUB_T - RECESS - ENGRAVE
    return m - KK.ext(logo, 5, z), KK.ext(logo, 0.05, z)


if __name__ == "__main__":
    m, grund = star()
    assert len(m.decompose()) == 1
    tm = KK.to_tm(m)
    print("Schwerpunkt", tm.center_mass.round(3), "max. Radius", np.hypot(*tm.vertices[:, :2].T).max().round(2))
    export_parts({"einfarbig": tm}, OUT / "pb-wurfstern-sichel_130mm", write_preview=False)
    preview({"einfarbig": tm, "schwarz": KK.to_tm(grund)}, OUT / "pb-wurfstern-sichel_130mm_vorschau.png")
