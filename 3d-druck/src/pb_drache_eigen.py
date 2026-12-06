"""Eigener Printer-Brothers-Drache (frei verkäuflich, eigenes Design) – aufgerichtet, Flügel offen,
Maul offen nach vorne unten. Optional mit Feuerstrahl + PB-Logo-Plakette (wie pb_drachen_feuer_v1).

Bauweise: Signed-Distance-Feld aus weich verschmolzenen Grundformen (Röhren mit verlaufendem Radius,
Ellipsoide, dünne Dreiecks-Häute für die Flügel), Schuppen als leichte Oberflächenstruktur,
dann Marching Cubes -> geschlossenes Netz. Unterseite flach geschnitten (z = 0).

Ausgabe (3d-druck/drache-eigen/):
  pb-drache_<H>mm.stl                      – nur der Drache (einfarbig)
  pb-drache-feuer_<H>mm.3mf                – Drache + Feuer + Logo-Plakette, Farben zugewiesen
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
MOUTH = np.array([0.0, -38.5, 88.0])   # Mitte des offenen Mauls (für den Feuerstrahl)


def build_dragon():
    F = Field((-72, -50, -1.0), (72, 50, 122), VOX)
    B = 0.13   # Schuppen-Höhe

    # Rumpf + Hals + Kopfansatz als eine Röhre
    spine = np.array([[0, 16, 19], [0, 9, 27], [0, 3, 38], [0, -2, 50], [0, -5, 59], [0, -6, 68],
                      [0, -3, 77], [0, -4, 85], [0, -10, 92], [0, -17, 95.5]])
    srad = np.array([9.5, 12.0, 12.8, 11.0, 8.8, 7.0, 6.0, 5.5, 5.2, 5.4])
    tube(F, spine, srad, k=3.0, bumps=B)
    # Brust/Bauch-Platten: etwas vorgewölbt
    ellipsoid(F, (0, -3, 38), (9.5, 8, 14), k=3.0)
    ellipsoid(F, (0, 12, 24), (12, 11, 9), k=3.0, bumps=B)          # Becken

    # Schwanz – liegt am Boden und schwingt nach rechts vorne (Standfläche)
    tail = np.r_[bez((0, 18, 18), (0, 30, 8), (2, 34, 3), (14, 36, 2.8), 8),
                 bez((14, 36, 2.8), (30, 37, 2.6), (40, 24, 2.2), (38, 8, 1.9), 8)[1:]]
    trad = np.linspace(8.0, 1.6, len(tail)) ** 1.0
    trad[:4] = np.linspace(8.0, 4.6, 4)
    tail[:, 2] = np.maximum(tail[:, 2], trad - 0.4)                 # liegt auf (leicht abgeflacht)
    tube(F, tail, trad, k=2.5, bumps=B)
    # Schwanzspitze: flache Spaten-Klinge
    tip = tail[-1]
    for s in (-1, 1):
        a, b, c = tip + (0, 1.5, 0), tip + (s * 5.0, -4, 0.0), tip + (0, -10, 0.0)
        F.add(np.minimum(a, np.minimum(b, c)) - 2, np.maximum(a, np.maximum(b, c)) + 2,
              lambda X, Y, Z, a=a, b=b, c=c: tri_dist(X, Y, Z, a, b, c) - 0.9, 0.8)

    # Bauchplatten vorne an Hals und Brust
    from scipy.interpolate import interp1d
    sfun = interp1d(np.arange(len(spine)), spine, axis=0); rfun = interp1d(np.arange(len(spine)), srad)
    for t in np.arange(1.2, 8.6, 0.32):
        p, r = sfun(t), float(rfun(t))
        tang = sfun(min(t + 0.05, 9)) - sfun(max(t - 0.05, 0)); tang /= np.linalg.norm(tang)
        n = np.array([0, -1.0, 0]); n = n - (n @ tang) * tang; n /= np.linalg.norm(n)
        R = np.column_stack([[1.0, 0, 0], n, tang])
        ellipsoid(F, p + n * (r * 0.78), (r * 0.62, r * 0.32, 1.25), k=0.5, rot=R)

    # Hinterbeine
    for s in (-1, 1):
        hip, knee, ank = (s * 9, 11, 22), (s * 15, -1, 15), (s * 15.5, 9, 5.5)
        tube(F, [hip, knee], [8.5, 5.5], k=3.0, bumps=B)
        tube(F, [knee, ank], [5.0, 3.0], k=2.0, bumps=B)
        heel = (s * 15.5, 3, 2.2)
        tube(F, [ank, heel], [3.0, 2.8], k=1.5)
        for tx, ty in ((-4, -9), (0, -10.5), (4, -8.5)):
            toe = np.array((s * 15.5 + tx * s, ty, 1.8))
            tube(F, [heel, toe], [2.2, 1.5], k=1.0)
            cone(F, toe, toe + (tx * s * 0.15, -3.2, -1.6), 1.2, 0.2, k=0.4, n=4)
        tube(F, [heel, (s * 15.5, 10, 1.6)], [1.8, 1.0], k=1.0)       # Hinterzehe

    # Vorderbeine – angewinkelt, Krallen nach vorne
    for s in (-1, 1):
        sh, el, wr = (s * 8, -3, 53), (s * 13.5, -6, 42), (s * 11, -15, 45)
        tube(F, [sh, el], [5.0, 3.2], k=2.5, bumps=B)
        tube(F, [el, wr], [3.0, 2.2], k=1.5, bumps=B)
        for a in (-1, 0, 1):
            f1 = np.array(wr) + (s * a * 1.8, -4.5, -1.0 + 0.5 * a)
            tube(F, [wr, f1], [1.8, 1.2], k=0.8)
            cone(F, f1, f1 + (s * a * 0.6, -2.5, -2.6), 0.95, 0.15, k=0.3, n=4)

    # Kopf: Schädel, Oberkiefer, Unterkiefer (offen)
    ellipsoid(F, (0, -19, 96.5), (6.4, 7.5, 5.6), k=2.0, bumps=B)
    upper = bez((0, -20, 97.5), (0, -27, 96.5), (0, -33, 94.5), (0, -40.5, 92.0), 6)
    tube(F, upper, np.linspace(5.0, 2.6, 6), k=1.8, bumps=B * 0.7)
    # flacher machen: Oberkiefer breiter als hoch -> zwei Röhren nebeneinander
    for s in (-1, 1):
        tube(F, upper + (s * 1.8, 0, -0.6), np.linspace(3.8, 1.9, 6), k=1.5)
    lower = bez((0, -18, 91.5), (0, -25, 88.5), (0, -31, 84.5), (0, -37.5, 81.5), 6)
    for s in (-1, 1):
        tube(F, lower + (s * 2.0, 0, 0), np.linspace(2.6, 1.2, 6), k=1.2)
    tube(F, lower[:3], [3.2, 2.6, 2.0], k=1.5)
    # Maulhöhle frei halten
    tube_cut = bez((0, -22, 92.3), (0, -28, 90.6), (0, -33, 88.4), (0, -42, 86.5), 6)
    for p, r in zip(tube_cut, np.linspace(1.6, 3.2, 6)):
        sphere_sub(F, p, r, k=0.8)
    # Zähne
    for i, t in enumerate(np.linspace(0.3, 0.92, 6)):
        j = int(t * 5)
        for s in (-1, 1):
            pu = upper[j] + (upper[min(j + 1, 5)] - upper[j]) * (t * 5 - j)
            base = pu + (s * 2.1, 0, -2.2 + 0.9 * t)
            cone(F, base, base + (0, -0.3, -2.4), 0.6, 0.12, k=0.2, n=3)
            pl = lower[j] + (lower[min(j + 1, 5)] - lower[j]) * (t * 5 - j)
            base = pl + (s * 2.0, 0, 1.0)
            cone(F, base, base + (0, -0.2, 1.8), 0.5, 0.12, k=0.2, n=3)
    # Nasenlöcher, Augen, Brauen
    for s in (-1, 1):
        sphere_sub(F, (s * 1.6, -41.2, 93.3), 0.9, k=0.3)
        sphere_sub(F, (s * 5.2, -23.2, 98.6), 1.9, k=0.4)                 # Augenhöhle
        ellipsoid(F, (s * 4.85, -23.4, 98.4), (1.3, 1.5, 1.1), k=0.1)     # Auge
        tube(F, [(s * 3.2, -27.5, 99.0), (s * 5.4, -22.5, 101.0), (s * 5.6, -17.5, 101.5)], [1.0, 1.6, 1.5], k=1.2)
    # Hörner (zwei große nach hinten geschwungen, zwei kleine) + Wangenstacheln
    for s in (-1, 1):
        h = bez((s * 4, -16, 100.5), (s * 6, -10, 107), (s * 9, -1, 110), (s * 10, 7, 104), 9)
        tube(F, h, np.linspace(2.6, 0.25, 9), k=1.2)
        h2 = bez((s * 5.5, -14.5, 97), (s * 8, -10, 99), (s * 10.5, -5, 99), (s * 11.5, -1, 96.5), 6)
        tube(F, h2, np.linspace(1.4, 0.2, 6), k=0.8)
        for zz, ln in ((93.5, 6), (91, 4.5)):
            cone(F, (s * 5.2, -15.5, zz), (s * (5.2 + ln), -12 + ln * 0.5, zz - 1.5), 1.0, 0.15, k=0.6, n=4)

    # Rückenstacheln: Hals, Rücken, Schwanz
    sp = np.r_[spine[::-1][1:], tail[1:9]]
    srr = np.r_[srad[::-1][1:], trad[1:9]]
    for i in range(len(sp) - 1):
        for t in (0.0, 0.5):
            p = sp[i] + (sp[i + 1] - sp[i]) * t
            r = srr[i] + (srr[i + 1] - srr[i]) * t
            tang = sp[i + 1] - sp[i]; tang /= np.linalg.norm(tang)
            up = np.array([0, 1.0, 0.25]) if p[2] > 15 else np.array([0, 0, 1.0])
            if p[2] < 15:
                continue                                    # nicht auf dem Boden-Schwanz
            n = up - (up @ tang) * tang; n /= np.linalg.norm(n)
            size = np.clip(r * 0.55, 1.4, 4.8)
            base = p + n * (r - 0.6)
            cone(F, base, base + n * size + tang * size * 0.7, size * 0.32, 0.15, k=0.6, n=4)

    # Flügel: Knochen + Haut (separates Feld für die Bogen-Ausschnitte)
    W = Field(F.lo, F.lo + (F.n - 1) * F.vox, VOX)
    W.d = np.full(F.n, 50.0, np.float32)
    for s in (-1, 1):
        root, elbow, wrist = np.array((s * 7, 5, 60)), np.array((s * 24, 10, 74)), np.array((s * 35, 5, 92))
        tips = [np.array(t) for t in ((s * 40, 9, 115), (s * 57, 14, 102), (s * 64, 17, 81), (s * 54, 18, 61))]
        body = np.array((s * 7, 13, 40))
        tube(F, [root, elbow], [3.6, 2.6], k=2.5, bumps=B)
        tube(F, [elbow, wrist], [2.6, 2.0], k=1.5)
        cone(F, wrist, wrist + (s * 0.5, -3.5, 3.0), 1.1, 0.15, k=0.4, n=4)            # Daumenkralle
        for t in tips:
            tube(F, bez(wrist, wrist + (t - wrist) * 0.4 + (0, -1.5, 1.0), wrist + (t - wrist) * 0.75, t, 6),
                 np.linspace(1.6, 0.45, 6), k=1.0)
        # Haut zwischen den Fingern und zum Körper
        tris = [(wrist, tips[0], tips[1]), (wrist, tips[1], tips[2]), (wrist, tips[2], tips[3]),
                (wrist, tips[3], body), (elbow, wrist, body), (root, elbow, body)]
        for a, b, c in tris:
            pts = np.array([a, b, c]) + 0.0
            lo, hi = pts.min(0) - 2, pts.max(0) + 2
            W.add(lo, hi, lambda X, Y, Z, a=a, b=b, c=c: tri_dist(X, Y, Z, a, b, c) - 0.6, 0)
        # Bogen-Ausschnitte an der Hinterkante
        edge_pts = [tips[0], tips[1], tips[2], tips[3], body]
        for p, q in zip(edge_pts[:-1], edge_pts[1:]):
            mid = (p + q) / 2
            u = mid - wrist; u /= np.linalg.norm(u)
            hh = np.linalg.norm(q - p) / 2
            depth = 0.18 * hh * 2 if q is not body else 0.22 * hh * 2
            R = 0.92 * (hh ** 2 + depth ** 2) / (2 * depth)
            c = mid + u * (R - depth)
            W.sub(c - R - 1, c + R + 1, lambda X, Y, Z, c=c, R=R: np.sqrt((X - c[0]) ** 2 + (Y - c[1]) ** 2 + (Z - c[2]) ** 2) - R, 0.8)
        # Adern in der Haut (leicht erhaben)
        for t in tips[1:]:
            mid = (t + tips[0]) / 2
    F.d = smin(F.d, W.d, 0.8)
    del W

    # Boden flach (z >= 0)
    Zg = F.ax[2][None, None, :]
    F.d = np.maximum(F.d, -Zg)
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
    dragon.export(OUT / f"pb-drache_{name}.stl")
    print(f"Drache: {np.round(dragon.extents, 1)} mm, {dragon.volume / 1000:.1f} cm³, dicht={dragon.is_watertight}, "
          f"Dreiecke={len(dragon.faces)}")

    # Feuer + Logo-Plakette aus der ersten Feuer-Version
    import pb_drachen_feuer_v1 as v1
    from manifold3d import set_circular_segments
    set_circular_segments(40)                     # rundere Flammen als in v1
    v1.MOUTH_RAW = tuple(mouth)
    parts = v1.build(dragon, lambda p: np.asarray(p, float))
    meshes = {k: v1.mesh_of(v) for k, v in parts.items()}
    base = f"pb-drache-feuer_{name}"
    for k, m in meshes.items():
        m.export(OUT / f"{base}_{k}.stl")
        print(f"  {k:7s} {m.volume / 1000:6.1f} cm³ dicht={m.is_watertight}")
    v1.write_3mf(OUT / f"{base}.3mf",
                 [("Drache", dragon, 1), ("Feuer", meshes["feuer"], 2), ("Logo-Schild", meshes["schild"], 1),
                  ("Logo gruen", meshes["gruen"], 3), ("Logo weiss", meshes["weiss"], 4)],
                 "PB Drache mit Feuer")
    allm = [dragon] + list(meshes.values())
    lo = np.min([m.bounds[0] for m in allm], 0); hi = np.max([m.bounds[1] for m in allm], 0)
    print("Gesamtmaße mit Feuer (mm):", np.round(hi - lo, 1))


if __name__ == "__main__":
    main()
