"""Eigener Printer-Brothers-Drache (frei verkäuflich, eigenes Design) – geduckt auf allen vieren, Flügel hoch offen,
Maul offen nach vorne unten. Optional mit Feuerstrahl + PB-Logo-Plakette (wie pb_drachen_feuer_v1).

Bauweise: Signed-Distance-Feld aus weich verschmolzenen Grundformen (Röhren mit verlaufendem Radius,
Ellipsoide, dünne Dreiecks-Häute für die Flügel), Schuppen als leichte Oberflächenstruktur,
dann Marching Cubes -> geschlossenes Netz. Unterseite flach geschnitten (z = 0).

Ausgabe (3d-druck/drache-eigen/):
  pb-drache_<H>mm.stl                      – nur der Drache (einfarbig)
  pb-drache-feuer_<H>mm.3mf                – Feuer + Logo-Plakette (separat drucken, Zapfen ins Maul stecken)
  pb-drache-feuer_<H>mm_{feuer,schild,gruen,weiss}.stl   (Drache = pb-drache_<H>mm.stl)

Aufruf:  python3 3d-druck/src/pb_drache_eigen.py [--fein]
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from skimage.measure import marching_cubes

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(Path(__file__).resolve().parent))
OUT = ROOT / "3d-druck/drache-eigen"
VOX = 0.26 if "--fein" in sys.argv else 0.33
HEIGHT = 120.0


# ---------------------------------------------------------------- Feld
class Field:
    def __init__(self, lo, hi, vox):
        self.lo = np.array(lo, float)
        self.n = np.ceil((np.array(hi) - self.lo) / vox).astype(int) + 1
        self.vox = vox
        self.ax = [self.lo[i] + np.arange(self.n[i], dtype=np.float32) * vox for i in range(3)]
        self.d = np.full(self.n, 50.0, np.float32)

    def box(self, lo, hi):
        i0 = np.clip(np.floor((np.array(lo) - self.lo) / self.vox).astype(int), 0, self.n - 1)
        i1 = np.clip(np.ceil((np.array(hi) - self.lo) / self.vox).astype(int) + 1, 1, self.n)
        sl = tuple(slice(a, b) for a, b in zip(i0, i1))
        X = self.ax[0][sl[0]][:, None, None]
        Y = self.ax[1][sl[1]][None, :, None]
        Z = self.ax[2][sl[2]][None, None, :]
        return sl, X, Y, Z

    def add(self, lo, hi, fn, k):
        sl, X, Y, Z = self.box(lo, hi)
        d = fn(X, Y, Z)
        self.d[sl] = smin(self.d[sl], d, k)

    def sub(self, lo, hi, fn, k):
        sl, X, Y, Z = self.box(lo, hi)
        d = fn(X, Y, Z)
        self.d[sl] = -smin(-self.d[sl], d, k)


def smin(a, b, k):
    if k <= 0:
        return np.minimum(a, b)
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b * (1 - h) + a * h - k * h * (1 - h)


def tube(F, pts, radii, k=2.0, bumps=0.0):
    """Röhre durch Punkte, Radius verläuft linear je Abschnitt (abgerundete Kegel)."""
    pts = np.asarray(pts, float); radii = np.asarray(radii, float)
    lo = (pts - radii[:, None]).min(0) - k - 1; hi = (pts + radii[:, None]).max(0) + k + 1

    def fn(X, Y, Z):
        best = None
        for a, b, ra, rb in zip(pts[:-1], pts[1:], radii[:-1], radii[1:]):
            ba = b - a; L2 = ba @ ba
            px, py, pz = X - a[0], Y - a[1], Z - a[2]
            h = np.clip((px * ba[0] + py * ba[1] + pz * ba[2]) / L2, 0, 1)
            dx, dy, dz = px - ba[0] * h, py - ba[1] * h, pz - ba[2] * h
            d = np.sqrt(dx * dx + dy * dy + dz * dz) - (ra + (rb - ra) * h)
            best = d if best is None else np.minimum(best, d)
        if bumps:
            best = best - bumps * scales(X, Y, Z)
        return best
    F.add(lo, hi, fn, k)


def ellipsoid(F, c, r, k=2.0, rot=None, bumps=0.0):
    c = np.asarray(c, float); r = np.asarray(r, float)
    R = np.eye(3) if rot is None else rot
    ext = r.max() + k + 1

    def fn(X, Y, Z):
        px, py, pz = X - c[0], Y - c[1], Z - c[2]
        u = (R[0, 0] * px + R[1, 0] * py + R[2, 0] * pz) / r[0]
        v = (R[0, 1] * px + R[1, 1] * py + R[2, 1] * pz) / r[1]
        w = (R[0, 2] * px + R[1, 2] * py + R[2, 2] * pz) / r[2]
        d = (np.sqrt(u * u + v * v + w * w) - 1) * r.min()
        return d - bumps * scales(X, Y, Z) if bumps else d
    F.add(c - ext, c + ext, fn, k)


def sphere_sub(F, c, r, k=0.6):
    c = np.asarray(c, float)
    F.sub(c - r - k - 1, c + r + k + 1, lambda X, Y, Z: np.sqrt((X - c[0]) ** 2 + (Y - c[1]) ** 2 + (Z - c[2]) ** 2) - r, k)


def tri_dist(X, Y, Z, a, b, c):
    """Abstand zu einem Dreieck (Inigo Quilez), vektorisiert."""
    a, b, c = (np.asarray(v, np.float32) for v in (a, b, c))
    ba, cb, ac = b - a, c - b, a - c
    nor = np.cross(ba, ac)
    P = [(X - v[0], Y - v[1], Z - v[2]) for v in (a, b, c)]
    dot = lambda u, p: u[0] * p[0] + u[1] * p[1] + u[2] * p[2]
    s = (np.sign(dot(np.cross(ba, nor), P[0])) + np.sign(dot(np.cross(cb, nor), P[1]))
         + np.sign(dot(np.cross(ac, nor), P[2])))

    def edge(e, p):
        h = np.clip(dot(e, p) / (e @ e), 0, 1)
        return (e[0] * h - p[0]) ** 2 + (e[1] * h - p[1]) ** 2 + (e[2] * h - p[2]) ** 2
    out = np.minimum(np.minimum(edge(ba, P[0]), edge(cb, P[1])), edge(ac, P[2]))
    inside = dot(nor, P[0]) ** 2 / (nor @ nor)
    return np.sqrt(np.where(s < 2, out, inside))


def scales(X, Y, Z):
    """Schuppen-Struktur: versetzte Höcker, ~2,2 mm."""
    f = 2 * np.pi / 2.2
    return 0.5 * (np.sin(f * X + 0.6 * np.sin(f * 0.5 * Z)) * np.sin(f * Y) * np.sin(f * Z + 0.5 * np.sin(f * 0.5 * X)) + 1) ** 2 - 0.25


def bez(p0, p1, p2, p3, n):
    t = np.linspace(0, 1, n)[:, None]
    p0, p1, p2, p3 = map(np.asarray, (p0, p1, p2, p3))
    return (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3 * p3


def cone(F, base, tip, r0, r1=0.25, k=0.8, n=6, bend=(0, 0, 0)):
    base, tip, bend = map(np.asarray, (base, tip, bend))
    mid = (base + tip) / 2 + bend
    pts = bez(base, base + (mid - base) * 0.66, tip + (mid - tip) * 0.66, tip, n)
    tube(F, pts, np.linspace(r0, r1, n), k=k)


# ---------------------------------------------------------------- Drache
MOUTH = np.array([0.0, -50.5, 73.5])   # Mitte des offenen Mauls (für den Feuerstrahl)
THROAT = np.array([0.0, -29.0, 82.2])  # Ende des Steckloches im Rachen
HOLE_R, PEG_R = 2.55, 2.15             # Steckloch (Entwurfsmaß) / Zapfen am Feuer (mm) -> ~0,3 mm Spiel


def seg_dist(X, Y, Z, a, b):
    ba = b - a
    h = np.clip(((X - a[0]) * ba[0] + (Y - a[1]) * ba[1] + (Z - a[2]) * ba[2]) / (ba @ ba), 0, 1)
    return np.sqrt((X - a[0] - ba[0] * h) ** 2 + (Y - a[1] - ba[1] * h) ** 2 + (Z - a[2] - ba[2] * h) ** 2)


def frame(tang, up=(0, 0, 1.0)):
    """Rotationsmatrix: Spalten = (seitlich, oben, längs)."""
    t = np.asarray(tang, float); t /= np.linalg.norm(t)
    u = np.asarray(up, float); u = u - (u @ t) * t; u /= np.linalg.norm(u)
    return np.column_stack([np.cross(u, t), u, t])


def jaw(F, path, widths, heights, k=1.4, bumps=0.0):
    """Ein durchgehender, flacher Kiefer aus überlappenden Ellipsoiden (keine Mittelspalte)."""
    path = np.asarray(path, float)
    for i, (p, w, h) in enumerate(zip(path, widths, heights)):
        tang = path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)]
        step = np.linalg.norm(path[1] - path[0])
        ellipsoid(F, p, (w, h, step * 1.1 + h * 0.6), k=k, rot=frame(tang), bumps=bumps)


def spine_spikes(F, pts, radii, zmin=12.0, every=(0.0, 0.5), scale=0.55, smax=5.5):
    for i in range(len(pts) - 1):
        for t in every:
            p = pts[i] + (pts[i + 1] - pts[i]) * t
            r = radii[i] + (radii[i + 1] - radii[i]) * t
            if p[2] < zmin:
                continue
            tang = pts[i + 1] - pts[i]; tang /= np.linalg.norm(tang)
            n = np.array([0, 0.35, 1.0]); n = n - (n @ tang) * tang; n /= np.linalg.norm(n)
            size = np.clip(r * scale, 1.4, smax)
            base = p + n * (r - 0.8)
            cone(F, base, base + n * size + tang * size * 0.75, size * 0.34, 0.15, k=0.7, n=4)


def build_dragon():
    F = Field((-80, -62, -1.0), (80, 66, 126), VOX)
    B = 0.16   # Schuppen-Höhe
    from scipy.interpolate import interp1d

    # Rumpf (geduckt, Brust erhoben) + S-Hals bis zum Kopf
    spine = np.array([[0, 32, 21], [0, 20, 28], [0, 8, 33], [0, -4, 37], [0, -12, 44], [0, -15, 54],
                      [0, -12, 64], [0, -14, 73], [0, -21, 80], [0, -29, 83]])
    srad = np.array([10.5, 14.0, 15.0, 15.0, 12.8, 10.0, 8.6, 7.8, 7.2, 7.0])
    tube(F, spine, srad, k=3.5, bumps=B)
    ellipsoid(F, (0, 19, 25), (14.5, 15, 13), k=4.0, bumps=B)          # Becken
    ellipsoid(F, (0, -6, 33), (14, 13, 15), k=4.0, bumps=B)             # Brustkorb
    # Bauchplatten an Brust und Hals
    sfun = interp1d(np.arange(len(spine)), spine, axis=0); rfun = interp1d(np.arange(len(spine)), srad)
    for t in np.arange(2.3, 8.7, 0.3):
        p, r = sfun(t), float(rfun(t))
        tang = sfun(min(t + 0.05, 9)) - sfun(max(t - 0.05, 0))
        R = frame(tang, up=(0, -1.0, -0.2))
        ellipsoid(F, p + R[:, 1] * (r * 0.8), (r * 0.62, r * 0.32, 1.35), k=0.5, rot=R)

    # Schwanz – schwingt hinten herum und liegt am Boden
    tail = np.r_[bez((0, 32, 21), (0, 44, 12), (2, 52, 5), (14, 56, 3.6), 8),
                 bez((14, 56, 3.6), (30, 58, 3.0), (44, 46, 2.6), (44, 28, 2.2), 9)[1:]]
    trad = np.r_[np.linspace(10.5, 5.0, 6), np.linspace(4.6, 1.8, len(tail) - 6)]
    tail[:, 2] = np.maximum(tail[:, 2], trad - 0.6)
    tube(F, tail, trad, k=3.0, bumps=B)
    tip = tail[-1]
    for s in (-1, 1):
        a, b, c = tip + (0, 1.5, 0.3), tip + (s * 5.5, -5, 0.3), tip + (0, -11, 0.3)
        F.add(np.minimum(a, np.minimum(b, c)) - 2, np.maximum(a, np.maximum(b, c)) + 2,
              lambda X, Y, Z, a=a, b=b, c=c: tri_dist(X, Y, Z, a, b, c) - 1.0, 0.8)

    # Hinterbeine: kräftige Oberschenkel, gehockt
    for s in (-1, 1):
        hip, knee, ank, heel = (s * 12, 20, 27), (s * 20, 6, 16), (s * 19, 22, 6), (s * 19, 15, 2.6)
        ellipsoid(F, (s * 15, 14, 22), (8.5, 12, 10), k=3.0, rot=frame((0, -1, -0.6), up=(s * 1.0, 0, 0.3)), bumps=B)
        tube(F, [hip, knee], [9.0, 6.2], k=3.0, bumps=B)
        tube(F, [knee, ank], [5.8, 3.8], k=2.0, bumps=B)
        tube(F, [ank, heel], [3.8, 3.4], k=1.5, bumps=B)
        for tx, ty in ((-4.5, -9), (0, -11), (4.5, -9)):
            toe = np.array((s * 19 + tx * s, 15 + ty, 2.0))
            tube(F, [heel, toe], [2.8, 1.8], k=1.2)
            cone(F, toe, toe + (tx * s * 0.15, -4.0, -1.8), 1.5, 0.22, k=0.4, n=4)
        tube(F, [heel, (s * 19, 26, 1.8)], [2.2, 1.2], k=1.0)

    # Vorderbeine: stehen am Boden, Ellbogen nach außen
    for s in (-1, 1):
        sh, el, wr, hand = (s * 11, -9, 41), (s * 19, -11, 24), (s * 15, -21, 7), (s * 15, -25, 2.6)
        ellipsoid(F, (s * 11, -9, 40), (7, 9, 8), k=3.0, bumps=B)          # Schultermuskel
        tube(F, [sh, el], [7.0, 5.0], k=2.5, bumps=B)
        tube(F, [el, wr], [4.8, 3.2], k=2.0, bumps=B)
        tube(F, [wr, hand], [3.2, 3.0], k=1.5)
        for a in (-1.5, -0.5, 0.5, 1.5):
            f1 = np.array(hand) + (s * a * 2.4, -5.5, -0.4)
            tube(F, [hand, f1], [2.0, 1.4], k=0.8)
            cone(F, f1, f1 + (s * a * 0.5, -3.2, -1.9), 1.2, 0.2, k=0.3, n=4)
        cone(F, el, np.array(el) + (s * 3, 4, -1), 1.6, 0.2, k=0.6, n=4)         # Ellbogen-Sporn

    # Kopf: Schädel + durchgehender Ober- und Unterkiefer (offen)
    ellipsoid(F, (0, -31, 84), (7.6, 9.0, 6.8), k=2.0, bumps=B)
    upper = bez((0, -34, 84.5), (0, -40, 83.0), (0, -46, 80.0), (0, -53, 76.5), 9)
    jaw(F, upper, np.linspace(6.2, 2.1, 9) ** 1.0, np.linspace(5.0, 2.3, 9), k=1.4, bumps=B * 0.6)
    tube(F, upper[:7] + (0, 0, 2.6), np.linspace(2.4, 1.2, 7), k=1.6)                      # Nasenrücken
    cone(F, upper[7] + (0, 0, 1.8), upper[7] + (0, 2.0, 5.0), 1.3, 0.2, k=0.6, n=4)        # Nasenhorn
    lower = bez((0, -30, 78), (0, -36, 74.5), (0, -42, 70.5), (0, -49, 67.5), 8)
    jaw(F, lower, np.linspace(5.0, 1.8, 8), np.linspace(2.8, 1.4, 8), k=1.2)
    # Maulhöhle zwischen den Kiefern
    cav = bez((0, -34, 79.8), (0, -40, 77.5), (0, -46, 74.0), (0, -56, 71.5), 9)
    for p, r in zip(cav, np.linspace(2.0, 3.6, 9)):
        F.sub(p - 6, p + 6, lambda X, Y, Z, p=p, r=r: np.sqrt(((X - p[0]) / 1.7) ** 2 + (Y - p[1]) ** 2 + (Z - p[2]) ** 2) - r, 0.9)
    # Steckloch im Rachen für den Feuer-Zapfen
    a, b = THROAT, cav[2]
    F.sub(np.minimum(a, b) - 4, np.maximum(a, b) + 4, lambda X, Y, Z, a=a, b=b: seg_dist(X, Y, Z, a, b) - HOLE_R, 0.3)
    # Zähne an beiden Kiefern
    for t in np.linspace(0.25, 0.92, 6):
        for s in (-1, 1):
            pu = upper[int(round(t * 8))]
            w = np.interp(t, [0, 1], [5.6, 2.4])
            base = pu + (s * w * 0.8, 0, -np.interp(t, [0, 1], [4.0, 1.6]))
            cone(F, base, base + (0, -0.4, -2.8), 0.75, 0.13, k=0.2, n=3)
            pl = lower[int(round(t * 7))]
            w = np.interp(t, [0, 1], [4.6, 2.0])
            base = pl + (s * w * 0.8, 0, np.interp(t, [0, 1], [2.2, 1.0]))
            cone(F, base, base + (0, -0.3, 2.2), 0.6, 0.13, k=0.2, n=3)
    # Nasenlöcher, Augen, Brauenwülste, Kinn-/Wangenstacheln
    for s in (-1, 1):
        sphere_sub(F, (s * 1.9, -54.3, 78.6), 1.0, k=0.3)
        sphere_sub(F, (s * 6.4, -36.5, 87.0), 2.2, k=0.4)
        ellipsoid(F, (s * 6.0, -36.7, 86.8), (1.5, 1.8, 1.3), k=0.1)
        tube(F, [(s * 3.8, -42, 87.8), (s * 6.6, -36, 90.0), (s * 7.2, -30, 90.5)], [1.2, 2.0, 1.8], k=1.3)
        for zz, ln, yy in ((80, 7, -27), (77, 5.5, -29), (74, 4, -33)):
            cone(F, (s * 6.5, yy, zz), (s * (6.5 + ln), yy + ln * 0.8, zz - 1.0), 1.3, 0.15, k=0.6, n=4)
    # Hörner: zwei große, weit nach hinten geschwungen, dahinter je zwei kleinere
    for s in (-1, 1):
        h = bez((s * 4.8, -29, 89.5), (s * 8, -21, 98), (s * 13, -9, 101), (s * 15, 2, 94), 10)
        tube(F, h, np.linspace(3.2, 0.3, 10), k=1.3)
        for dz, dy, ln in ((-2.5, 2, 0.75), (-5.5, 3, 0.55)):
            h2 = bez((s * 6.2, -27 + dy, 87 + dz), (s * 9, -21 + dy, 91 + dz), (s * 12, -14 + dy, 92 + dz),
                     (s * 13.5, -9 + dy, 89 + dz), 6)
            tube(F, h2, np.linspace(1.8, 0.2, 6) * (ln + 0.3), k=0.8)

    # Rückenstacheln: Kopf -> Hals -> Rücken -> Schwanz
    sp = np.r_[spine[::-1][1:], tail[1:10]]
    srr = np.r_[srad[::-1][1:], trad[1:10]]
    spine_spikes(F, sp, srr)

    # Flügel: hoch und weit geöffnet
    W = Field(F.lo, F.lo + (F.n - 1) * F.vox, VOX)
    for s in (-1, 1):
        root, elbow, wrist = np.array((s * 9, 4, 50)), np.array((s * 28, 9, 70)), np.array((s * 38, 4, 97))
        tips = [np.array(t) for t in ((s * 42, 10, 122), (s * 62, 17, 108), (s * 72, 22, 86), (s * 63, 24, 62))]
        body = np.array((s * 9, 22, 34))
        tube(F, [root, elbow], [4.6, 3.4], k=3.0, bumps=B)
        tube(F, [elbow, wrist], [3.4, 2.6], k=1.8, bumps=B)
        cone(F, elbow, elbow + (s * 2.5, 5, -3), 1.8, 0.2, k=0.6, n=4)
        cone(F, wrist, wrist + (s * 0.6, -4.5, 3.5), 1.4, 0.18, k=0.4, n=4)
        for t in tips:
            tube(F, bez(wrist, wrist + (t - wrist) * 0.4 + (0, -1.5, 1.0), wrist + (t - wrist) * 0.75, t, 6),
                 np.linspace(2.0, 0.55, 6), k=1.0)
        tris = [(wrist, tips[0], tips[1]), (wrist, tips[1], tips[2]), (wrist, tips[2], tips[3]),
                (wrist, tips[3], body), (elbow, wrist, body), (root, elbow, body)]
        for a, b, c in tris:
            pts = np.array([a, b, c])
            W.add(pts.min(0) - 2, pts.max(0) + 2, lambda X, Y, Z, a=a, b=b, c=c: tri_dist(X, Y, Z, a, b, c) - 0.7, 0)
        edge_pts = [tips[0], tips[1], tips[2], tips[3], body]
        for p, q in zip(edge_pts[:-1], edge_pts[1:]):
            mid = (p + q) / 2
            u = mid - wrist; u /= np.linalg.norm(u)
            hh = np.linalg.norm(q - p) / 2
            depth = 0.36 * hh if q is not body else 0.44 * hh
            R = 0.92 * (hh ** 2 + depth ** 2) / (2 * depth)
            c = mid + u * (R - depth)
            W.sub(c - R - 1, c + R + 1, lambda X, Y, Z, c=c, R=R: np.sqrt((X - c[0]) ** 2 + (Y - c[1]) ** 2 + (Z - c[2]) ** 2) - R, 0.8)
    F.d = smin(F.d, W.d, 0.9)
    del W

    F.d = np.maximum(F.d, -F.ax[2][None, None, :])      # Boden flach (z >= 0)
    return F


def to_mesh(F, target_faces=350_000):
    d = np.pad(F.d, 1, constant_values=50.0)
    v, f, _, _ = marching_cubes(d, 0.0, spacing=(F.vox,) * 3)
    v = v - F.vox + F.lo
    m = trimesh.Trimesh(v, f[:, ::-1], process=True)
    if len(m.faces) > target_faces:
        import fast_simplification
        vs, fs = fast_simplification.simplify(m.vertices.astype(np.float32), m.faces.astype(np.int32),
                                              1 - target_faces / len(m.faces))
        m = trimesh.Trimesh(vs, fs, process=True)
    parts = m.split(only_watertight=False)
    m = max(parts, key=lambda p: len(p.faces))
    if m.volume < 0:
        m.invert()
    return m


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    F = build_dragon()
    dragon = to_mesh(F)
    s = HEIGHT / dragon.bounds[1][2]
    dragon.apply_scale(s)
    mouth = MOUTH * s
    name = f"{HEIGHT:.0f}mm"

    # Feuer + Logo-Plakette aus der ersten Feuer-Version
    import manifold3d as m3
    import pb_drachen_feuer_v1 as v1
    m3.set_circular_segments(40)                  # rundere Flammen als in v1
    v1.MOUTH_RAW = tuple(mouth)
    parts = v1.build(dragon, lambda p: np.asarray(p, float))
    # Zapfen: Flammenzunge aus dem Rachen bis ins Maul – wird ins Steckloch gesteckt
    thr = THROAT * s
    d = mouth - thr; d /= np.linalg.norm(d)
    peg = v1.chain([thr + d * 0.6, thr + d * 8, mouth], [PEG_R, PEG_R, 2.6])
    parts["feuer"] = parts["feuer"] + peg

    # Maul entlang der Steckbahn freischneiden (Feuer im Kopfbereich, um den Steckweg verschoben, +0,3 mm Spiel)
    to_m = lambda g: m3.Manifold(mesh=m3.Mesh(np.asarray(g.vertices, np.float32), np.asarray(g.faces, np.uint32)))
    head_box = m3.Manifold.cube((40, 40, 40)).translate(tuple(mouth - (20, 25, 20)))
    piece = parts["feuer"] ^ head_box
    sweep = m3.Manifold.batch_boolean([piece.translate(tuple(d * t)) for t in np.arange(0, 7.01, 0.7)], m3.OpType.Add)
    off = [(0, 0, 0)] + [tuple(v * 0.3) for v in np.r_[np.eye(3), -np.eye(3)]] + \
          [tuple(np.array(v) * 0.3 / np.sqrt(3)) for v in np.array(np.meshgrid([-1, 1], [-1, 1], [-1, 1])).T.reshape(-1, 3)]
    cut = m3.Manifold.batch_boolean([sweep.translate(o) for o in off], m3.OpType.Add)
    dm = to_m(dragon) - cut
    dm = max(dm.decompose(), key=lambda k: k.volume())
    g = dm.to_mesh()
    dragon = trimesh.Trimesh(np.asarray(g.vert_properties)[:, :3], np.asarray(g.tri_verts), process=True)
    print(f"Überschneidung Drache/Feuer: {(to_m(dragon) ^ parts['feuer']).volume():.2f} mm³ (soll 0)")
    dragon.export(OUT / f"pb-drache_{name}.stl")
    print(f"Drache: {np.round(dragon.extents, 1)} mm, {dragon.volume / 1000:.1f} cm³, dicht={dragon.is_watertight}, "
          f"Dreiecke={len(dragon.faces)}")
    meshes = {k: v1.mesh_of(v) for k, v in parts.items()}
    base = f"pb-drache-feuer_{name}"
    for k, m in meshes.items():
        m.export(OUT / f"{base}_{k}.stl")
        print(f"  {k:7s} {m.volume / 1000:6.1f} cm³ dicht={m.is_watertight}")
    v1.write_3mf(OUT / f"{base}.3mf",
                 [("Feuer", meshes["feuer"], 2), ("Logo-Schild", meshes["schild"], 1),
                  ("Logo gruen", meshes["gruen"], 3), ("Logo weiss", meshes["weiss"], 4)],
                 "PB Feuer mit Logo (in den Drachen stecken)")
    allm = [dragon] + list(meshes.values())
    lo = np.min([m.bounds[0] for m in allm], 0); hi = np.max([m.bounds[1] for m in allm], 0)
    print("Gesamtmaße mit Feuer (mm):", np.round(hi - lo, 1))


if __name__ == "__main__":
    main()
