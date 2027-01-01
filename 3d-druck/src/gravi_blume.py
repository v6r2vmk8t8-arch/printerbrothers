"""Zauberblume fuer GraviTrax-kompatible Bahnen: reine Show.

Die Kugel rollt im Kreis unter den Bluetenblaettern durch. Jedes Blatt ist ein Hebel: Die Kugel drueckt die Ferse hoch,
das Blatt klappt nach aussen auf und faellt danach von selbst wieder zu - eine Welle laeuft rund um die Bluete.
Einlauf 180 Grad (20 mm hoeher), Auslauf 120 Grad. Blaetter werden nur eingehaengt (Achse angedruckt).
"""
import os
from gravi_vielfrass import *
from gravi_weiche import slab, groove, flat, path as rinne
OUT = str(ROOT / "3d-druck/gravi-blume/gravi-blume")
F_EX = FLOOR
RC, RH, BETA = 16.5, 23.2, 30.0             # Bahnradius, Scharnierradius, Ruheneigung nach innen
N, PITCH = 9, 244 / 9                       # bewegliche Blaetter auf 208..452 Grad
PHI = [208 + PITCH * (i + .5) for i in range(N)] + [150.0]
ZH, TIP, HZ, RK, STOP = float(os.environ.get('ZH', 17.0)), 9.0, 20, 3.4, 27.   # Scharnier ueber Rinnenboden, Fersenspitze, Hoehenstufe, Fersenrundung, Anschlagwinkel
F_IN = FLOOR + HZ
A0, A1, FA, FB = 215., 445., F_IN - 1.5, F_IN - .72 * HZ
RA, LB = 1.25, 34.0                         # Achsradius, Blattlaenge
TAN = np.tan(np.radians(PITCH / 2))
def fl(a): return FA + (a - A0) / (A1 - A0) * (FB - FA)
HF = [fl(a) for a in PHI[:N]] + [FA]
def uv(b): b = np.radians(b); return np.array([-np.sin(b), np.cos(b)]), np.array([-np.cos(b), -np.sin(b)])
def petal(heel_on=True):
    """Drucklage: x = Breite, y = Blattrichtung, z = nach innen; Achse in z = 0"""
    u = np.linspace(4.2, LB, 24); w = (RH - .5 * u) * TAN - .45; w *= np.where(u > LB - 5, np.sqrt(np.clip(1 - ((u - LB + 5) / 5.05) ** 2, 0, 1)), 1)
    o = [(-3.0, -1.2), (3.0, -1.2), (3.0, 3.2)] + [(a, b) for a, b in zip(w, u)] + [(-a, b) for a, b in zip(w[::-1], u[::-1])] + [(-3.0, 3.2)]
    m = CrossSection([o]).extrude(1.3).translate((0, 0, -1.1))
    m += Manifold.cylinder(10.7, RA, RA, 48).rotate((0, 90, 0)).translate((-5.35, 0, 0)) ^ box(-9, 9, -5, 5, -1.1, 5)
    vein = CrossSection([[(-.9, 3), (.9, 3), (.6, LB - 4), (-.6, LB - 4)]]).extrude(.6).translate((0, 0, .1)); m += vein
    t = np.linspace(-3.35, 3.35, 33)
    heel = CrossSection([[(a, RK - 1.5 - np.sqrt(RK ** 2 - a * a)) for a in t] + [(3.0, 2.6), (-3.0, 2.6)]]).extrude(12).translate((0, 0, 0))
    z = lambda s: (RH - .866 * s) * TAN - .4
    wedge = CrossSection([[(-2.95, 0), (2.95, 0), (2.95, 4.9), (3.4, 5.35), (z(9), 9), (z(12.5), 12.5), (-z(12.5), 12.5), (-z(9), 9), (-3.4, 5.35), (-2.95, 4.9)]]).extrude(20).rotate((90, 0, 0)).translate((0, 10, 0))
    spitze = CrossSection([[(-2, -1), (-2, TIP), (-2 + (12.5 - TIP), 12.5), (4, 12.5), (4, -1)][::-1]]).extrude(20).rotate((90, 0, 90)).translate((-10, 0, 0))
    return m + (heel ^ wedge ^ spitze) if heel_on else m
def place(i, th=0., p=None):
    a = np.radians(PHI[i]); u, n = uv(BETA - th); er, et = np.array([np.cos(a), np.sin(a), 0]), np.array([-np.sin(a), np.cos(a), 0]); k = np.array([0, 0, 1.])
    M = np.c_[-et, u[0] * er + u[1] * k, n[0] * er + n[1] * k, RH * er + (HF[i] + ZH) * k]
    return (p or (deadm if i == N else petalm)).transform(M)
def rz(poly, w0, w1, a):
    """Profil in (r, z), Breite w0..w1 tangential, um a gedreht"""
    q = np.array(poly, float); s = q[:, 0] @ np.roll(q[:, 1], -1) - q[:, 1] @ np.roll(q[:, 0], -1); q = q if s > 0 else q[::-1]
    return rot(CrossSection([[tuple(k) for k in q]]).extrude(w1 - w0).rotate((90, 0, 0)).translate((0, w1, 0)), a)
def sector(a0, a1, r0, r1, z):
    t = np.radians(np.linspace(a0, a1, 24)); return CrossSection([[(r1 * np.cos(x), r1 * np.sin(x)) for x in t] + [(r0 * np.cos(x), r0 * np.sin(x)) for x in t[::-1]]]).extrude(z)
def bez(a, b, c, n=12): return [tuple((1 - s) ** 2 * np.array(a, float) + 2 * s * (1 - s) * np.array(b, float) + s * s * np.array(c, float)) for s in np.linspace(0, 1, n)]
def track():
    P = lambda a, z: (RC * np.cos(np.radians(a)), RC * np.sin(np.radians(a)), z)
    e0 = np.array(P(A0, FA)); k = -e0[1] / np.sin(np.radians(55)); c = e0[0] - k * np.cos(np.radians(55))
    ent = [(-36, 0, F_IN)] + bez((-29, 0, F_IN), (c, 0, F_IN - .7), e0)
    mir = [(-x, y, 0) for x, y, _ in ent[::-1]]     # Auslauf: gespiegelte Einlaufkurve, nach 120 Grad gedreht
    arc = [P(a, fl(a)) for a in np.linspace(A0, A1, 47)]
    ca, sa = np.cos(np.radians(120)), np.sin(np.radians(120)); ex = []
    zz = np.r_[np.linspace(FB, F_EX + .25, len(mir) - 2), F_EX, F_EX]
    for (x, y, _), z in zip(mir, zz): ex.append((ca * x - sa * y, sa * x + ca * y, z))
    return ent + arc[1:-1] + ex
def kragen(zc, dz=0., da=0., dr=0., flach=False):
    """begrenzt das Aufklappen (Fersenspitze stoesst von unten an); 45 Grad, je Blatt auf eigener Hoehe"""
    us, ns = uv(BETA - STOP); k = us * 2.4 + ns * 12; kr = RH + k[0]; m = Manifold()
    for a, d, f in [(a, PITCH / 2 + .05, f) for a, f in zip(PHI[:N], HF)] + [(168., 40.5, HF[0]), (110., 20., HF[-1])]:
        kz = f + ZH + k[1] - kr - dz
        m += CrossSection([[(0, kz + 3.9), (3.9, kz + 3.9), (12.6 + dr, kz + 12.6 + dr), (12.6 + dr, zc), (0, zc)]]).revolve(128) ^ sector(a - d - da, a + d + da, 0, 20, 99)
        if flach: m += sector(a - d - da, a + d + da, 0, 13, 99).translate((0, 0, kz + 8.0))       # Nabe endet flach statt als Schneide
    return m
def build():
    hexcol = Manifold.extrude(hexagon(APO, 1.8), 90)
    b = slab(TILE_H) + Manifold.cylinder(F_IN + 9, 9.6, 9.6, 96)
    for a, f in zip(PHI[:N], HF): b += sector(a - PITCH / 2 - .02, a + PITCH / 2 + .02, 8, 26.6, f + 11)
    b += sector(160, 209, 8, 26.6, F_IN + 9) + box(-33, -18, -9.6, 9.6, 0, F_IN + 9) + sector(136, 164, 8, 26.6, F_IN + 9)
    c = rinne(track()) + rot(socket(F_IN - FLOOR, 60), 180) + rot(socket(F_EX - FLOOR, 60), 120)
    b = b - c; frei = rinne(track(), 2)
    for i, (a, f) in enumerate(zip(PHI, HF)):
        z = f + ZH; s1 = RH * TAN
        prof = [(26.6, 4), (26.6, z + .6), (25.2, z + 2.9), (20.0, z + 2.9), (20.0, z - 1.9), (23.7, z - 5.6), (23.7, 4)]
        for s in (1, -1):
            w = (3.4, 7.2) if s > 0 else (-7.2, -3.4)
            p = rz(prof, *w, a); q = [(23.2 + 1.4 * np.cos(x), z + 1.4 * np.sin(x)) for x in np.radians(np.linspace(135, 315, 20))]
            d = np.array([7., 7.]); q += [tuple(np.array(q[-1]) + d), tuple(np.array(q[0]) + d)]
            p -= rz(q, -9, 9, a) + rz([(25.1, z + .1), (40, z + .1), (40, z + 20), (25.1, z + 20)], -9, 9, a)     # keine duennen Spitzen
            e0, e1 = (20 if i in (0, N) and s < 0 else 0), (20 if i in (N - 1, N) and s > 0 else 0)      # Endpfosten volle Breite
            b += (p - frei) ^ sector(a - PITCH / 2 - .02 - e0, a + PITCH / 2 + .02 + e1, 5, 40, 90)
    b = (b ^ hexcol) - rot(socket(F_IN - FLOOR, 60), 180) - rot(socket(F_EX - FLOOR, 60), 120)
    b -= cyl(4.15, 8, 60) - box(2.95, 9, -9, 9, 0, 60)
    b -= groove() + kragen(60, .3, 2., .3, True)
    return max(b.decompose(), key=lambda k: k.volume())
Z0 = F_IN + 9
def pistil():
    """goldener Bluetenkern; seine Facetten halten die Blaetter in Ruhelage"""
    zc = max(HF) + ZH + 24; m = Manifold.cylinder(Z0 - 9, 4, 4, 64).translate((0, 0, 9)) - box(2.8, 9, -9, 9, 0, Z0)
    m += Manifold.cylinder(6, 4, 9.5, 64).translate((0, 0, Z0)) + Manifold.cylinder(zc - Z0 - 5, 9.5, 9.5, 64).translate((0, 0, Z0 + 6 - .01)) + Manifold.sphere(9.5, 64).translate((0, 0, zc + .9))
    m += kragen(zc)
    u, n = uv(BETA); o = 0.72
    for a, f in zip(PHI, HF):
        h = np.array([RH, f + ZH]); p0 = h + n * o                   # Ebene der Blattinnenseite
        e = lambda s, d: tuple(p0 + u * s - n * d)
        m -= rz([e(-40, 0), e(60, 0), e(60, 60), e(-40, 60)], -40, 40, a)
    return m - box(-20, 20, -20, 20, 67.4, 99)      # Spitze abgeflacht
ZT = 42.3                                   # Teilung des Kerns: beide Haelften liegen flach auf dem Druckbett
def keil(o, h): return CrossSection([[(4.5, 0), (-3, 3.6), (-3, -3.6)]]).offset(o, JoinType.Miter).extrude(h)      # passt nur in einer Richtung
def kern_teile(p):
    loch = keil(.15, 8.6).translate((0, 0, ZT - 4.3))
    u = (p ^ box(-20, 20, -20, 20, 0, ZT)) - loch; o = (p ^ box(-20, 20, -20, 20, ZT, 99)) - loch
    return u.rotate((180, 0, 0)).translate((0, 0, ZT)), o.translate((0, 0, -ZT)), keil(0, 8)
petalm, deadm, body, pist = petal(), petal(False), build(), pistil()
if __name__ == "__main__":
    Path(OUT).parent.mkdir(exist_ok=True)
    P = [place(i, 0, deadm if i == N else None) for i in range(N + 1)]
    print("Teile", [len(x.decompose()) for x in (body, petalm, pist)], "Blatt g", round(petalm.volume() * 1.24e-3, 2), "Koerper", np.round(body.bounding_box(), 1), "Kern", np.round(pist.bounding_box(), 1))
    print("Koerper/Kern", round((body ^ pist).volume(), 2))
    for th in (0, 8, 16, 22, 26, 29): print("Winkel", th, "Blatt/Koerper", [round((body ^ place(i, th)).volume(), 2) for i in range(N + 1)], "Blatt/Kern", [round((pist ^ place(i, th)).volume(), 2) for i in range(N + 1)])
    print("Blatt/Blatt", [round((place(i, x) ^ place(i + 1, y)).volume(), 2) for i in range(N - 1) for x, y in ((0, 0), (12, 0), (24, 0), (0, 12), (0, 24), (24, 24))])
    pet = Manifold.batch_boolean([flat(petalm if i < N else deadm, 0).translate((13 * (i % 5), 40 * (i // 5), 0)) for i in range(N + 1)], OpType.Add)
    st.export_parts({"gruen": tm(body)}, OUT + "_1-koerper", write_preview=False)
    st.export_parts({"pink": tm(pet)}, OUT + "_2-blaetter", write_preview=False)
    st.export_parts({"gelb": tm(Manifold.batch_boolean([flat(k, x) for k, x in zip(kern_teile(pist), (0, 30, 50))], OpType.Add))}, OUT + "_3-kern", write_preview=False)
    st.export_parts({"schwarz": tm(foot())}, OUT + "_4-fussring", write_preview=False)
    st.preview({"gruen": tm(body), "rot": tm(Manifold.batch_boolean([place(i, t) for i, t in enumerate((0, 0, 5, 18, 22, 10, 0, 0, 0, 0))], OpType.Add)), "gelb": tm(pist)}, OUT + "_montiert.png")
    st.preview({"gruen": tm(body)}, OUT + "_koerper.png")
