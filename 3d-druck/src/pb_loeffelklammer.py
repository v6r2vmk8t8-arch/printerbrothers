"""Printer Brothers Löffel-Klammer: Dosierlöffel (20 ml) und Tütenklammer in einem Teil.

Eigenentwurf, print-in-place (Gelenk + Schnappverschluss), keine Stützen, kein Zusammenbau.
Aufbau entlang X: Gelenk (x=0) – gezahnte Klemmbacken – Schnapper – Griff – Löffelschale.

Aufruf:  python3 3d-druck/src/pb_loeffelklammer.py   (braucht manifold3d 3.x, z. B. 3.5.5)
"""
import numpy as np
from manifold3d import CrossSection, JoinType, Manifold
from matplotlib.textpath import TextPath

from pb_kaffeeklipp import (CL, GZ, R_K, R_PIN, ROOT, Z_A1, Z_B2, circle, elephant_foot, ext, poly, rect,
                            revolve_profile, rounded, to_tm)
from stl_tools import check, export_parts, preview

# ---------------------------------------------------------------- Parameter
H = 14.0            # Höhe der Klammer (Druck-Z); Gelenkmaße stammen aus pb_kaffeeklipp
W = 9.0             # Breite eines Arms
G = 0.5             # Spalt zwischen den Backen (geschlossen)
XB = 110.0          # Spitze des beweglichen Arms
OPEN_DEG = 10.0     # Druckstellung (offen, damit nichts verklebt)
BED_DEG = 45.0      # diagonal aufs Bett

TOOTH_P = 5.0       # Zahnteilung
TOOTH_A = 1.1       # Zahnhöhe (+/- halbe)
TOOTH_X0, TOOTH_X1 = 14.0, 104.0

FINGER_T = 2.0      # Federfinger
BARB = 1.3          # Überdeckung der Fangnase
BARB_RAMP = 2.4
FINGER_ROOT = 3.0   # Fingerwurzel liegt so tief unter Arm A
FLEX = 2.6          # Freiraum hinter dem Finger
BULGE = 9.5         # Verstärkung unter dem Finger
BLOCK = 8.0
NECK = 14.0

VOL_ML = 20.0       # Inhalt gestrichen voll
BOWL_RB = 13.0      # Innenradius Boden
BOWL_RT = 21.5      # Innenradius Rand
WALL = 2.0
FLOOR = 1.8

Y_A, Y_B = -G / 2 - W, G / 2 + W
Y_ROOT, Y_OUT = Y_A - FINGER_ROOT, Y_A - BULGE
XF0 = XB + 0.6
XF1 = XF0 + FINGER_T
X_BLK = XF1 + FLEX
X_END = X_BLK + BLOCK
X_BOWL = X_END + NECK + BOWL_RT + WALL


def teeth(dy):
    """Zickzack-Trennlinie, um dy in Y verschoben."""
    pts = [(-60.0, dy), (TOOTH_X0, dy)]
    n = int((TOOTH_X1 - TOOTH_X0) / TOOTH_P)
    for i in range(n):
        x = TOOTH_X0 + i * TOOTH_P
        pts += [(x + TOOTH_P * .25, dy + TOOTH_A / 2), (x + TOOTH_P * .75, dy - TOOTH_A / 2)]
    return pts + [(TOOTH_X1, dy), (400.0, dy)]


def bowl_curve(depth, n=24):
    """Innenkontur (r, z ab Boden): unten 45°, nach oben immer steiler – stützfrei."""
    s = np.linspace(0, 1, n)
    dr = BOWL_RT - BOWL_RB
    # quadratische Bézierkurve: Start unter 45°, Ende senkrecht
    p1 = (BOWL_RT, dr)
    r = (1 - s) ** 2 * BOWL_RB + 2 * s * (1 - s) * p1[0] + s ** 2 * BOWL_RT
    z = 2 * s * (1 - s) * p1[1] + s ** 2 * depth
    return list(zip(r, z))


def cavity(depth, over=0.0):
    c = bowl_curve(depth)
    top = [(BOWL_RT, depth + over)] if over else []
    return revolve_profile([(0, 0)] + c + top + [(0, depth + over)])


def bowl_depth():
    lo, hi = 10.0, 40.0
    for _ in range(40):
        m = (lo + hi) / 2
        lo, hi = (m, hi) if cavity(m).volume() < VOL_ML * 1000 else (lo, m)
    return (lo + hi) / 2


def text_cs(txt, size):
    cs = CrossSection([p[:-1][::-1] for p in TextPath((0, 0), txt, size=size, prop={"family": "DejaVu Sans", "weight": "bold"})
                       .to_polygons()])
    x0, y0, x1, y1 = cs.bounds()
    return cs.translate((-(x0 + x1) / 2, -(y0 + y1) / 2))


def build():
    hole = circle(R_K + CL)
    half_a = poly(teeth(-G / 2) + [(400, -100), (-60, -100)])
    half_b = poly(teeth(G / 2) + [(400, 100), (-60, 100)])
    depth = bowl_depth()

    # ---------------- Arm A mit Schnapper, Griff und Schale
    ease = lambda x0, x1, y0, y1: [(x0 + (x1 - x0) * t, y0 + (y1 - y0) * (1 - np.cos(np.pi * t)) / 2)
                                   for t in np.linspace(0, 1, 40)]
    low = [(0, Y_A)] + ease(XB - 45, XB - 4, Y_A, Y_OUT) + ease(X_BLK - 1, X_BOWL - BOWL_RT, Y_OUT, -7)
    base = rounded(poly(low + [(X_BOWL - BOWL_RT, 5), (0, 5)]), 2.0) ^ (half_a + rect(X_BLK, -50, 400, 50))
    top = ease(X_BLK + 2, X_BOWL - BOWL_RT, Y_B - 2.5, 7)
    base = base + rounded(poly([(X_BLK, Y_ROOT), (X_BLK, Y_B - 2.5)] + top + [(X_BOWL - BOWL_RT, -7)]), 2.0)
    base = base + rect(X_BLK - 1, Y_OUT + 3, X_BLK + 4, 0)
    # Tasche für den Finger (unten gerundet gegen Kerbwirkung)
    base = base - rect(XB, Y_ROOT, X_BLK, 100)
    y_c = Y_B + 0.15
    y_tip = y_c + BARB_RAMP + 3.0
    finger = rect(XF0, Y_ROOT - .1, XF1, y_tip)
    barb = poly([(XF0 + .01, y_c), (XB - BARB, y_c), (XB - BARB, y_c + .4), (XF0 + .01, y_c + BARB_RAMP)])
    knob = rounded(rect(XF0, y_tip - 3, XF1 + 1.6, y_tip), 0.7)
    root = poly([(XF1 - .01, Y_ROOT + 1.4), (XF1 - .01, Y_ROOT - .05), (XF1 + 1.4, Y_ROOT - .05)])
    a2 = base + finger + barb + knob + root

    a_hinge = revolve_profile([(0, 0), (R_K, 0), (R_K, Z_A1), (R_PIN, Z_A1 + R_K - R_PIN),
                               (R_PIN, Z_B2 + GZ - (R_K - R_PIN)), (R_K, Z_B2 + GZ), (R_K, H), (0, H)])
    a_band = (rect(0, Y_A, R_K + CL + 1, -G / 2) - circle(R_K - .05)) ^ circle(R_K + CL + 1)
    A = ext(a2 - hole, H) + a_hinge + ext(a_band, Z_A1) + ext(a_band, H - Z_B2 - GZ, Z_B2 + GZ)
    A = elephant_foot(A)

    outer = [(r + WALL, z + FLOOR) for r, z in bowl_curve(depth)]
    shell = revolve_profile([(0, 0), (outer[0][0] - .4, 0), (outer[0][0], .4)] + outer + [(0, depth + FLOOR)])
    A = A + shell.translate((X_BOWL, 0, 0))
    # Griff läuft in die Schale hinein, Innenraum bleibt frei
    A = A + ext(rect(X_BOWL - BOWL_RT - 3, -6.8, X_BOWL, 6.8), H - .4, .4)
    A = A - cavity(depth, over=5).translate((X_BOWL, 0, FLOOR))
    A = A - ext(text_cs("20 ml", 5.4), 2, H - .6).translate(((X_BLK + X_BOWL - BOWL_RT - WALL) / 2, 0, 0))

    # ---------------- Arm B
    zb1, rh = Z_A1 + GZ, R_PIN + CL
    b_hinge = revolve_profile([(rh, zb1 + R_K - rh), (R_K, zb1), (R_K, Z_B2), (rh, Z_B2 - (R_K - rh))])
    b2 = (rounded(rect(0, -5, XB, Y_B), 2.0) + rect(XB - 6, 2, XB, Y_B)) ^ half_b
    # flache Mulde vor der Spitze: Daumengriff zum Aufziehen
    b2 = b2 - circle(30, XB - 22, Y_B + 28)
    b_band = (b2 ^ circle(R_K + CL + .5)) - circle(R_K - .05)
    B = elephant_foot(ext(b2 - hole, H) + ext(b_band, Z_B2 - zb1, zb1) + b_hinge)
    return A, B, depth, y_c


def main():
    A, B, depth, y_c = build()
    for n, m in (("A", A), ("B", B)):
        if m.is_empty() or m.status().name != "NoError":
            raise SystemExit(f"Körper {n} ungültig: {m.status()}")
    rot = lambda d: B.rotate((0, 0, d))
    print(f"Inhalt {cavity(depth).volume()/1000:.2f} ml, Tiefe {depth:.1f} mm, Schale Ø {2*(BOWL_RT+WALL):.0f} mm")
    print("Körper A/B:", len(A.decompose()), len(B.decompose()))
    for d in (0, .5, 1, 2, 4, 6, 8, 10, 30, 60, 90, 120):
        print(f"  {d:5.1f}°  Kollision {(A ^ rot(d)).volume():7.3f} mm³  Abstand {A.min_gap(rot(d), 2.0):.2f} mm")
    L = y_c - Y_ROOT
    print(f"Schnapper: L={L:.1f} mm, Dehnung {150*FINGER_T*BARB/L**2:.2f} %")

    clip = (A + rot(OPEN_DEG)).rotate((0, 0, BED_DEG))
    x0, y0, z0, x1, y1, z1 = clip.bounding_box()
    clip = clip.translate((-(x0 + x1) / 2, -(y0 + y1) / 2, -z0))
    base = str(ROOT / "3d-druck/loeffelklammer/pb-loeffelklammer-20ml_193mm")
    export_parts({"einfarbig": to_tm(clip)}, base)
    preview({"gelb": to_tm(A), "orange": to_tm(B)}, f"{base}_geschlossen.png")


if __name__ == "__main__":
    main()
