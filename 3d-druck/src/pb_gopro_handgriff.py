"""GoPro-Handgriff mit Stange – einteilig, liegend und ohne Stützen druckbar.

Achsen: X = Stangenrichtung (0 = Griffende), Y = Klemmschraube, Z = 0 Druckbett.
Oben sitzt die übliche 3-Finger-Aufnahme (Kamera hat 2 Finger), Klemmung mit
GoPro-Rändelschraube oder M5x20 und einer Sechskantmutter M5.
Aufruf aus dem Hauptordner: python3 3d-druck/src/pb_gopro_handgriff.py
"""
import sys
import numpy as np
import trimesh
from manifold3d import CrossSection, Manifold, Mesh
sys.path.insert(0, ".claude/skills/stl-designer/scripts")
from stl_tools import export_parts, _render

SEG = 96
OUT = "3d-druck/gopro-handgriff/pb-gopro-handgriff"

# --- Griff und Stange ---
GRIFF_L = 105          # Länge der Grifffläche
UEBERGANG = 18         # Übergang Griff -> Stange
STANGE_L = 50          # schlanker Teil bis zur Schraube
GRIFF_B, GRIFF_H = 26, 22
WELLE = 0.8            # Tiefe der Fingermulden (oben)
MULDE_X0, MULDE_T = 17, 21   # Beginn und Teilung der 4 Mulden
OESE_D, OESE_X = 6, 10       # Loch für Handschlaufe
# --- GoPro-Aufnahme ---
FINGER_R = 7.5
STEG_M = 2.9           # mittlerer Finger
SPALT = 3.3            # Platz für die 3-mm-Finger der Kamera
STEG_A = 2.9           # äußere Finger
SPALT_TIEFE = 9.5      # Schraubenmitte -> Grund
LOCH_D = 5.4
MUTTER_SW, MUTTER_T = 8.2, 4.8
MUTTER_BODEN = 1.6     # Material zwischen Spalt und Mutter
ACHSE_Z = 6.95         # unten leicht abgeflacht -> sauberer Druck

INNEN = STEG_M / 2 + SPALT
B = 2 * (INNEN + STEG_A)               # Breite Aufnahme = Stange
H = ACHSE_Z + FINGER_R
NABE_Y = INNEN + MUTTER_BODEN + MUTTER_T
X_S = GRIFF_L + UEBERGANG + STANGE_L   # Schraubenmitte


def glatt(t):
    t = np.clip(t, 0, 1)
    return t * t * (3 - 2 * t)


def ring(b, h, c, r, n=16):
    """Querschnitt: unten 45°-Fasen c, oben Radius r (immer gleich viele Punkte)."""
    p = [(-b/2 + c, 0), (b/2 - c, 0), (b/2, c)]
    p += [(b/2 - r + r*np.cos(a), h - r + r*np.sin(a)) for a in np.linspace(0, np.pi/2, n)]
    p += [(-b/2 + r + r*np.cos(a), h - r + r*np.sin(a)) for a in np.linspace(np.pi/2, np.pi, n)]
    p += [(-b/2, c)]
    return np.array(p)


def koerper():
    xs = np.unique(np.r_[np.linspace(0, 8, 24), np.arange(8, X_S - SPALT_TIEFE + 0.01, 0.6)])
    xs = np.r_[xs, X_S]
    ringe = []
    for x in xs:
        u = glatt((x - GRIFF_L) / UEBERGANG)
        b, h = GRIFF_B + (B - GRIFF_B)*u, GRIFF_H + (H - GRIFF_H)*u
        c, r = 6 + (2.0 - 6)*u, 10 + (4.5 - 10)*u
        if MULDE_X0 <= x <= MULDE_X0 + 4*MULDE_T:
            w = 0.5*(1 - np.cos(2*np.pi*(x - MULDE_X0)/MULDE_T))
            h -= WELLE*w; b -= WELLE*w
        if x < 8:                               # rundes Griffende
            e = 6*(1 - np.sqrt(1 - (1 - x/8)**2))
            b -= 2*e; h -= e; c = min(c, b/2 - 1); r -= 0.5*e
        yz = ring(b, h, c, r)
        ringe.append(np.c_[np.full(len(yz), x), yz])
    n = len(ringe[0]); V = np.vstack(ringe); F = []
    for i in range(len(ringe) - 1):
        for j in range(n):
            k = (j + 1) % n
            a, b_, c_, d = i*n + j, i*n + k, (i+1)*n + j, (i+1)*n + k
            F += [(a, c_, b_), (b_, c_, d)]
    e = (len(ringe) - 1)*n
    for j in range(1, n - 1):
        F += [(0, j, j + 1), (e, e + j + 1, e + j)]
    F = np.array(F)
    if trimesh.Trimesh(V, F, process=False).volume < 0:
        F = F[:, ::-1]
    return Manifold(Mesh(V.astype(np.float32), F.astype(np.uint32)))


def quer(cs, y0, y1, x=X_S, z=ACHSE_Z):
    """2D-Kontur (x, z) quer zur Stange von y0 bis y1 extrudieren."""
    return cs.extrude(y1 - y0).rotate((90, 0, 0)).translate((x, y1, z))


def kasten(x0, x1, y0, y1, z0, z1):
    return Manifold.cube((x1-x0, y1-y0, z1-z0)).translate((x0, y0, z0))


def finger_kontur():
    """Kreis, unten tangential in 45°-Flächen und flache Auflage übergehend (kein Überhang)."""
    a, t = ACHSE_Z, FINGER_R*np.sqrt(2) - ACHSE_Z
    q = FINGER_R/np.sqrt(2)
    return (CrossSection.circle(FINGER_R, SEG) ^ CrossSection.square((40, 40)).translate((-20, -q))) \
        + CrossSection([[(-t, -a), (t, -a), (q, -q), (q, 0), (-q, 0), (-q, -q)]])


def baue():
    k = koerper()
    k = k.trim_by_plane((-1, 0, 0), -X_S)
    # Stange endet auf Höhe der Schraube, davor runde Finger
    k = k - kasten(X_S - 4, X_S + 1, -50, 50, -1, 50)
    f = finger_kontur()
    steg = CrossSection.square((9, H)).translate((-9, -ACHSE_Z))   # Verbindung zur Stange
    k = k + quer(f, -B/2, NABE_Y) + quer(steg, -B/2, B/2)
    for s in (-1, 1):
        y = s*(STEG_M/2 + SPALT/2)
        k = k - kasten(X_S - SPALT_TIEFE, X_S + 20, y - SPALT/2, y + SPALT/2, -1, 40)
    k = k - quer(CrossSection.circle(LOCH_D/2, SEG), -30, 30)
    ru = MUTTER_SW/np.sqrt(3)
    sechs = CrossSection([[(ru*np.sin(i*np.pi/3), ru*np.cos(i*np.pi/3)) for i in range(6)][::-1]])
    k = k - quer(sechs, NABE_Y - MUTTER_T, NABE_Y + 5)
    k = k - quer(CrossSection.circle(OESE_D/2, SEG), -30, 30, x=OESE_X, z=11)
    return k


def kamera(winkel):
    """Grobe Kamera: 2 Finger + Gehäuse, um die Schraubenachse geschwenkt."""
    f = CrossSection.circle(7.5, SEG) + CrossSection.square((9.2, 15)).translate((0, -7.5))
    m = quer(f, 1.6, 4.6, 0, 0) + quer(f, -4.6, -1.6, 0, 0)
    m += kasten(9, 60, -36, 36, -17, 17)
    return m.rotate((0, winkel, 0)).translate((X_S, 0, ACHSE_Z))


def netz(m, dreh=0):
    me = m.rotate((0, 0, dreh)).to_mesh()
    return trimesh.Trimesh(me.vert_properties[:, :3], me.tri_verts, process=False)


if __name__ == "__main__":
    import matplotlib; matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    g = baue()
    assert len(g.decompose()) == 1
    for w in range(-90, 91, 15):
        v = (g ^ kamera(w)).volume()
        print(f"Kamera {w:+4d}°: Kollision {v:.2f} mm³")
    print(f"Klemmlänge bis Mutter {B/2 + NABE_Y - MUTTER_T:.1f} mm, bis Mutternaußenseite {B/2 + NABE_Y:.1f} mm")
    L = g.bounding_box()[3]
    export_parts({"einfarbig": netz(g, 45)}, f"{OUT}_{L:.0f}mm", write_preview=False)
    probe = g.trim_by_plane((1, 0, 0), X_S - 16).translate((-X_S, 0, 0))
    export_parts({"einfarbig": netz(probe)}, f"{OUT}_passprobe_{L - X_S + 16:.0f}mm", write_preview=False)

    fig, ax = plt.subplots(2, 2, figsize=(13, 13), dpi=110)
    t = {"schwarz": netz(g)}
    for a, (m, e, z, n) in zip(ax.flat, [
            (t, 30, -55, "Handgriff"), (t, 5, -90, "von der Seite"),
            ({"schwarz": netz(probe)}, 30, 50, "GoPro-Aufnahme mit Mutterntasche"),
            ({"schwarz": netz(g), "weiss": netz(kamera(0))}, 30, -55, "mit Kamera (vereinfacht)")]):
        a.imshow(_render(m, {"schwarz": "#4a4f55", "weiss": "#b9c4cf"}, 800, e, z)); a.set_title(n); a.axis("off")
    fig.tight_layout(); fig.savefig(f"{OUT}_vorschau.png", facecolor="white")
