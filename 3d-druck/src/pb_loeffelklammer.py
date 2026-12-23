"""Printer Brothers Löffel-Klammer: Tütenklammer in der Größe des Kaffeeklipps + Dosierlöffel 20 ml.

Eigenentwurf. Die Klammer hat exakt die Maße von pb_kaffeeklipp v3 (Armlänge, Armbreite, Höhe, Gelenk, Schnapper),
Gelenk und Schnapper sind print-in-place, keine Stützen. Der Löffel ist ein eigenes Teil (alles zusammen ist
länger als die Bettdiagonale des A1 mini) und wird von oben auf den Schwalbenschwanz an der Endwand geschoben und rastet ein.

Aufruf:  python3 3d-druck/src/pb_loeffelklammer.py   (braucht manifold3d 3.x, z. B. 3.5.5)
"""
import numpy as np
from manifold3d import CrossSection, JoinType, Manifold
from matplotlib.textpath import TextPath

from pb_kaffeeklipp import (BARB, BARB_RAMP, BARB_TIP, BULGE, CL, END_L, FINGER_DEEP, FINGER_T, G, GZ, H, HOOK_DEG, R_K,
                            R_PIN, ROOT, W, XB, Z_A1, Z_B2, circle, elephant_foot, ext, poly, rect,
                            revolve_profile, rounded, to_tm)
from stl_tools import export_parts, preview

# ---------------------------------------------------------------- Parameter
OPEN_DEG = 5.0      # Druckstellung (offen, damit nichts verklebt)
BED_DEG = 45.0      # diagonal aufs Bett

TOOTH_P = 5.0       # Zahnteilung
TOOTH_A = 1.1       # Zahnhöhe (Spitze zu Tal)
TOOTH_X0, TOOTH_X1 = 14.0, 194.0

VOL_ML = 20.0       # Inhalt gestrichen voll
BOWL_RB = 13.0      # Innenradius Boden
BOWL_RT = 21.5      # Innenradius Rand
WALL = 2.0
FLOOR = 1.8

Y_A, Y_B = -G / 2 - W, G / 2 + W
Y_OUT = Y_A - BULGE
XF0 = XB + 0.6
XF1 = XF0 + FINGER_T
X_BLK = XF1 + BARB + 0.6
X_END = X_BLK + END_L

# Steckverbindung Löffel
Y_S = -3.0          # Mittelachse Löffel
DT_D = 5.5          # Tiefe
DT_W0, DT_W1 = 8.0, 12.0   # Breite vorne / hinten
DT_CL = 0.1         # Spiel pro Seite (stramm)
RIDGE = 0.35        # Rastrippe
RIDGE_Z0 = 4.0
DT_TOP = 12.0       # Oberkante Zapfen an der Endwand
NECK = 24.0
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


def ease(x0, x1, y0, y1):
    return [(x0 + (x1 - x0) * t, y0 + (y1 - y0) * (1 - np.cos(np.pi * t)) / 2) for t in np.linspace(0, 1, 40)]


def side_prism(xz, width, yc=Y_S):
    """Profil in der x-z-Ebene, in y um yc mit Breite width extrudiert."""
    m = Manifold.extrude(poly(xz), width)
    return m.transform([[1, 0, 0, 0], [0, 0, -1, yc + width / 2], [0, 1, 0, 0]])


def dovetail(cl=0.0):
    """Zapfen an der Endwand der Klammer; Oberseite 45° schräg, damit die Tasche im Löffel stützfrei druckt.
    cl = Aufmaß für die Tasche."""
    x0, x1 = X_END - .3, X_END + DT_D + cl
    k = (DT_W1 - DT_W0) / 2 / DT_D
    w = lambda x: DT_W0 / 2 + k * (x - X_END) + cl
    lo = -1.0 if cl else 0.0
    m = ext(poly([(x0, Y_S - w(x0)), (x1, Y_S - w(x1)), (x1, Y_S + w(x1)), (x0, Y_S + w(x0))]), H - lo, lo)
    top = lambda x: DT_TOP - (x - X_END) + 1.5 * cl
    m = m - side_prism([(x0 - 1, top(x0 - 1)), (x1 + 1, top(x1 + 1)), (x1 + 1, 40), (x0 - 1, 40)], 60)
    # Rastrippe hinten
    return m + side_prism([(x1 - .3, RIDGE_Z0 - RIDGE - .3), (x1 + RIDGE, RIDGE_Z0), (x1 - .3, RIDGE_Z0 + RIDGE + .3)], 7)


def build_clip():
    hole = circle(R_K + CL)
    half_a = poly(teeth(-G / 2) + [(400, -100), (-60, -100)])
    half_b = poly(teeth(G / 2) + [(400, 100), (-60, 100)])

    # ---------------- Arm A mit Schnapper und Endblock
    base = rect(0, Y_A, X_END, 5) + poly([(XB - 16, Y_A), (XB - 4, Y_OUT), (X_END, Y_OUT), (X_END, Y_A)])
    base = base + rect(X_BLK, Y_OUT, X_END, Y_B - 2.0)
    base = base.offset(3.0, JoinType.Round).offset(-3.0, JoinType.Round)
    base = rounded(base, 1.5) ^ (half_a + rect(X_BLK - 1, -100, 400, 100))
    # Verschluss wie Kaffeeklipp v3: tief versenkter Finger, Fangnase mit Hinterschnitt
    y_root = Y_A - FINGER_DEEP
    base = base - (rect(XB, y_root, X_BLK, 100) + circle((X_BLK - XF1) / 2, (XF1 + X_BLK) / 2, y_root)
                   + circle(0.9, XF0 - 0.9, y_root))
    tn = np.tan(np.radians(HOOK_DEG))
    yc = Y_B + 0.15
    x_t = XB - BARB
    y_t = yc - (XF0 - x_t) * tn
    y_r = y_t + BARB_TIP + BARB_RAMP
    y_tip = y_r + 3.0
    a2 = (base + rect(XF0, y_root - 0.05, XF1, y_tip)
          + poly([(XF0 + 0.01, yc), (x_t, y_t), (x_t, y_t + BARB_TIP), (XF0 + 0.01, y_r)])
          + rounded(rect(XF0, y_tip - 3.0, XF1 + 1.2, y_tip), 0.5))

    a_hinge = revolve_profile([(0, 0), (R_K, 0), (R_K, Z_A1), (R_PIN, Z_A1 + R_K - R_PIN),
                               (R_PIN, Z_B2 + GZ - (R_K - R_PIN)), (R_K, Z_B2 + GZ), (R_K, H), (0, H)])
    a_band = (rect(0, Y_A, R_K + CL + 1, -G / 2) - circle(R_K - .05)) ^ circle(R_K + CL + 1)
    A = ext(a2 - hole, H) + a_hinge + ext(a_band, Z_A1) + ext(a_band, H - Z_B2 - GZ, Z_B2 + GZ)
    A = elephant_foot(A + dovetail())

    # ---------------- Arm B
    zb1, rh = Z_A1 + GZ, R_PIN + CL
    b_hinge = revolve_profile([(rh, zb1 + R_K - rh), (R_K, zb1), (R_K, Z_B2), (rh, Z_B2 - (R_K - rh))])
    b2 = (rounded(rect(0, -5, XB, Y_B), 1.5) + rect(XB - 6, 2, XB, Y_B - .3)) ^ half_b
    b2 = b2 + (rect(XB - 6, 2, XB, Y_B) - poly([(XB - .3, Y_B + 1), (XB + 1, Y_B + 1), (XB + 1, Y_B - 1.6), (XB, Y_B - .3)]))
    x_n = XB - BARB - 0.6                                # Hakensitz (Kerbe passend zum Hinterschnitt)
    b2 = b2 - poly([(x_n, Y_B - (XB + 0.6 - x_n) * tn), (XB + 1, Y_B + 0.4 * tn), (XB + 1, Y_B + 1),
                    (x_n - 1.5, Y_B + 1), (x_n - 0.3, Y_B)])
    b_band = (b2 ^ circle(R_K + CL + .5)) - circle(R_K - .05)
    B = elephant_foot(ext(b2 - hole, H) + ext(b_band, Z_B2 - zb1, zb1) + b_hinge)
    return A, B


def build_spoon():
    """Löffel in Einbaulage."""
    depth = bowl_depth()
    outer = [(r + WALL, z + FLOOR) for r, z in bowl_curve(depth)]
    shell = revolve_profile([(0, 0), (outer[0][0] - .4, 0), (outer[0][0], .4)] + outer + [(0, depth + FLOOR)])
    x0, x1 = X_END + .1, X_BOWL - BOWL_RT
    up = ease(x0, x1, 9.5, 7.0)
    neck = poly([(x, Y_S + y) for x, y in up] + [(x, Y_S - y) for x, y in up[::-1]])
    neck = elephant_foot(ext(rounded(neck, 1.0) + rect(x1 - 3, Y_S - 6.8, X_BOWL, Y_S + 6.8), H))
    m = neck + shell.translate((X_BOWL, Y_S, 0)) - cavity(depth, over=5).translate((X_BOWL, Y_S, FLOOR))
    m = m - dovetail(DT_CL)
    m = m - ext(text_cs("20 ml", 5.0), 2, H - .6).translate((X_END + NECK / 2 + .4, Y_S, 0))
    return m, depth


def valid(**parts):
    for n, m in parts.items():
        if m.is_empty() or m.status().name != "NoError" or len(m.decompose()) != 1:
            raise SystemExit(f"Körper {n} ungültig: {m.status()}, {len(m.decompose())} Teile")


def place_spoon(clip, spoon):
    """Freie Stelle auf dem Bett (Rand 3 mm, Abstand 4 mm) suchen."""
    for a in range(0, 360, 15):
        s = spoon.translate((-X_BOWL, -Y_S, 0)).rotate((0, 0, a))
        x0, y0, _, x1, y1, _ = s.bounding_box()
        foot = s.project().offset(4.0, JoinType.Round)
        for x in np.arange(-87 - x0, 87 - x1, 4):
            for y in np.arange(-87 - y0, 87 - y1, 4):
                if (foot.translate((x, y)) ^ clip.project()).area() < 1e-6:
                    return s.translate((x, y, 0))
    raise SystemExit("Löffel passt nicht mit auf die Platte")


def main():
    A, B = build_clip()
    S, depth = build_spoon()
    valid(A=A, B=B, S=S)
    rot = lambda d: B.rotate((0, 0, d))
    print(f"Inhalt {cavity(depth).volume()/1000:.2f} ml, Tiefe {depth:.1f} mm, Schale Ø {2*(BOWL_RT+WALL):.0f} mm")
    for d in (0, .5, 1, 2, 3, 4, 5, 10, 60, 120):
        c = A ^ rot(d)
        only_barb = c.is_empty() or (c.bounding_box()[0] > XB - BARB - .1 and c.bounding_box()[1] > Y_B - 1.5)
        print(f"  {d:5.1f}°  Kollision {c.volume():6.2f} mm³{'' if only_barb else ' NICHT NUR FANGNASE'}"
              f"  Abstand {A.min_gap(rot(d), 2.0):.2f} mm")
    for dz in (0, .3, 1, 4, 10):
        print(f"  Löffel {dz:4.1f} mm angehoben: Überschneidung {(A ^ S.translate((0, 0, dz))).volume():.2f} mm³")
    print(f"Klammer {X_END + R_K:.1f} mm (+ Zapfen), gesamt {S.bounding_box()[3] + R_K:.1f} mm")

    clip = (A + rot(OPEN_DEG)).rotate((0, 0, BED_DEG))
    b = clip.bounding_box()
    clip = clip.translate((-(b[0] + b[3]) / 2, -(b[1] + b[4]) / 2, -b[2]))
    spoon = place_spoon(clip, S)
    out = ROOT / "3d-druck/loeffelklammer/pb-loeffelklammer-20ml"
    export_parts({"einfarbig": to_tm(clip)}, f"{out}_klammer_wie-kaffeeklipp", write_preview=False)
    export_parts({"einfarbig": to_tm(spoon)}, f"{out}_loeffel_47mm", write_preview=False)
    export_parts({"einfarbig": to_tm(clip + spoon)}, f"{out}_druckplatte-komplett", write_preview=False)
    preview({"gelb": to_tm(clip), "orange": to_tm(spoon)}, f"{out}_vorschau.png")
    preview({"gelb": to_tm(A), "orange": to_tm(B), "blau": to_tm(S)}, f"{out}_montiert.png")


if __name__ == "__main__":
    main()
