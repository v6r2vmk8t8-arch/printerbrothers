"""PB Bumerang „Indoor“: ultraleichter Dreiflügler (Radius 98 mm, ca. 6 g) mit graviertem Logo.

Leicht ist Pflicht: In der Simulation (bumerang_flug.py) kommt er bis ca. 0,45 mm mittlerer Dicke zurück,
ab ca. 0,6 mm sinkt er zu Boden, bevor der Kreis fertig ist. Deshalb 2 Schichten Haut + schmale Rippe.
- Die Rippe sitzt an der Vorderkante. Wölbung bekommt der Flügel nach dem Druck von Hand.
- Rechtshänder: dreht von der Logo-Seite gesehen gegen den Uhrzeigersinn. Linkshänder = gespiegelt.
- Alle Höhen sind Vielfache von 0,2 mm (Schichthöhe). Flach, Logo oben, ohne Stützen.

Aufruf:  python3 3d-druck/src/pb_bumerang.py   (manifold3d < 4)
"""
import sys
from pathlib import Path

import numpy as np
from manifold3d import CrossSection, set_circular_segments

sys.path.insert(0, str(Path(__file__).parent))
import bumerang_flug as BF  # noqa: E402
import pb_kaffeeklipp as KK  # noqa: E402  (Logo-Import, stl_tools)
from stl_tools import export_parts, preview  # noqa: E402

set_circular_segments(128)
OUT = KK.ROOT / "3d-druck/bumerang"

R = 98.0          # Mitte bis Flügelspitze
N = 3
CHORD = 30.0      # Flügelbreite
SKIN = 0.4        # Flügelhaut (2 Schichten)
SPAR_W = 2.0      # Rippe
SPAR = ((92.0, 0.6), (78.0, 0.8), (58.0, 1.0))   # (Länge ab Mitte, Gesamthöhe): außen niedriger
SPAR_Y = 9.0      # Abstand der Rippe von der Flügelmitte Richtung Vorderkante
HUB_R, HUB_T = 21.5, 0.8
ENGRAVE = 0.4
KK.LOGO_R = 19.0


def balken(x0, x1, y, b):
    """Leiste mit runden Enden."""
    return CrossSection.batch_hull([CrossSection.circle(b / 2).translate((x, y)) for x in (x0 + b / 2, x1 - b / 2)])


def bumerang(links=False):
    haut = CrossSection.circle(HUB_R)
    for k in range(N):
        haut += balken(-CHORD / 2, R, 0, CHORD).rotate(90 + 120 * k)
    haut = haut.offset(6, KK.JoinType.Round).offset(-6, KK.JoinType.Round)      # Innenecken ausrunden
    m = KK.ext(haut, SKIN) + KK.ext(CrossSection.circle(HUB_R), HUB_T)
    for k in range(N):
        for x1, h in SPAR:
            m += KK.ext(balken(17, x1, SPAR_Y, SPAR_W), h).rotate((0, 0, 90 + 120 * k))
    if links:
        m = m.mirror((1, 0, 0))
    m -= KK.ext(CrossSection.circle(HUB_R - 1.2), 5, HUB_T)      # Rippen nicht übers Logo
    g, w, _ = KK.load_logo()
    logo = g + w
    cm = KK.to_tm(KK.ext(logo, 1)).center_mass                    # Wuchtung
    logo = logo.translate((-cm[0], -cm[1]))
    z = HUB_T - ENGRAVE
    return m - KK.ext(logo, 5, z), KK.ext(logo, 0.05, z)


def flugtest(tm, dichte):
    tm = tm.copy()
    tm.apply_translation(-tm.center_mass)
    m = tm.volume * dichte * 1e-6
    I = np.diag(tm.moment_inertia) * dichte * 1e-12
    G = [a.ravel() for a in np.meshgrid([7, 9, 11, 13], [8, 11, 14], [0, 10, 20, 30, 40], [0, 10, 20], indexing="ij")]
    print(f"Masse {m*1000:.1f} g, I/(mR²) = {I[2]/(m*(R/1000)**2):.2f}")
    for cl0 in (0.3, 0.45, 0.6):         # flach / leicht gewölbt / gut gewölbt
        w, n, h, t = BF.auswerten(BF.simuliere(m, I, R / 1000, CHORD / 1000, *G, cl0=cl0, tmax=5))
        gut = (n < 1.5) & (w > 2)
        j = np.where(w > 2, n, 99).argmin()
        print(f"  Auftrieb cl0={cl0}: {gut.sum()}/{len(n)} Würfe zurück auf < 1,5 m | bester: {n[j]:.1f} m nah, "
              f"{w[j]:.1f} m weit, {h[j]:.1f} m hoch, {t[j]*1e-3:.1f} s | v {G[0][j]} m/s, {G[1][j]} U/s, "
              f"Kippung {G[2][j]}°, aufwärts {G[3][j]}°")
        if gut.any():
            print("     gute Würfe im Mittel: " + ", ".join(f"{b} {a[gut].mean():.0f}" for a, b in
                  zip(G, ("v", "U/s", "Kippung", "aufwärts"))), f"| Weite {w[gut].mean():.1f} m")


if __name__ == "__main__":
    for links in (False, True):
        m, grund = bumerang(links)
        assert len(m.decompose()) == 1
        tm = KK.to_tm(m)
        name = "linkshaender" if links else "rechtshaender"
        print(name, "Schwerpunkt", tm.center_mass.round(3))
        base = OUT / f"pb-bumerang-indoor_170mm_{name}"
        export_parts({"einfarbig": tm}, base, write_preview=False)
        preview({"einfarbig": tm, "schwarz": KK.to_tm(grund)}, f"{base}_vorschau.png")
        if not links:
            flugtest(tm, 1.24)
