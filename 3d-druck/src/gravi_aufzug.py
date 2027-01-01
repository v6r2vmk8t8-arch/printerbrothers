"""Schrauben-Aufzug fuer GraviTrax-kompatible Bahnen: Kurbel drehen, Kugeln fahren 80 mm hoch.

Einlauf 180 Grad (Ebene +10 mm), Auslauf 0 Grad (Ebene +90 mm). Die Wendel hebt die Kugeln in einem senkrechten Schacht.
Oben endet die vordere Schachtkante: Die Kugel faehrt mit der Wendel eine halbe Runde mit und rollt vorne hinaus.
Im Uhrzeigersinn drehen (von oben gesehen).
"""

from gravi_vielfrass import *
from gravi_weiche import slab, groove, flat, path as rinne
OUT = str(ROOT / "3d-druck/gravi-aufzug/gravi-aufzug")
LIFT, P = 80, 20.0                     # Hub, Steigung
EIN = 10                               # Einlauf-Ebene
F0, F1, FT = FLOOR + EIN, FLOOR + EIN - 3.6, FLOOR + EIN + LIFT
RK, RS, RB = 7.0, 16.0, 13.5           # Kern, Wendel aussen, Kugelbahn
RI, RO = RS + .5, RS + 3.2                    # Turmrohr
S_IN, S_OUT = -.16, .14                # Wendelflaeche kippt unten nach innen (Kugel liegt sicher), ganz oben nach aussen
H0, H1 = .8, FT - F1 + 8.1                # Wendeloberseite ueber F1 (an der Kugel): Anfang, Ende
ZS = F1 + H1 + 24                      # Oberkante Schraube
def sector(a0, a1, r0, r1, z):
    t = np.radians(np.linspace(a0, a1, max(8, int(abs(a1 - a0) / 3)))); return CrossSection([[(r1 * np.cos(x), r1 * np.sin(x)) for x in t] + [(r0 * np.cos(x), r0 * np.sin(x)) for x in t[::-1]]]).extrude(z)
def screw():
    zb = F1 + .25; n = int(np.ceil((H1 - H0) / P * 72)); t = np.linspace(0, (H1 - H0) / P * 2 * np.pi, n + 1)
    V, F = [], []
    for a in t:
        h = F1 + H0 + P * a / 2 / np.pi; ri, ro = RK - .8, RS
        slope = np.interp(h - F1, (FT - F1 - 14, FT - F1 - 5), (S_IN, S_OUT)); top = lambda r: max(h - slope * (r - RB), zb + .6); e = top(ro) - 1.3
        prof = [(ri, top(ri)), (ro, top(ro)), (ro, max(e, zb)), (ri + max(0, zb - (e - (ro - ri))), max(e - (ro - ri), zb)) if e > zb else (ro - .01, zb), (ri, max(e - (ro - ri), zb))]
        V += [(r * np.cos(a), r * np.sin(a), z) for r, z in prof]
    k = 5
    for i in range(n):
        for j in range(k):
            a, b, c, d = i * k + j, i * k + (j + 1) % k, (i + 1) * k + j, (i + 1) * k + (j + 1) % k; F += [(a, c, b), (b, c, d)]
    for s, o in ((0, 1), (n * k, -1)): F += [(s, s + j, s + j + 1)[::o] for j in range(1, k - 1)]
    import trimesh; q = trimesh.Trimesh(np.array(V), np.array(F), process=False)
    if q.volume < 0: q.invert()
    from manifold3d import Mesh
    w = Manifold(Mesh(vert_properties=np.asarray(q.vertices, np.float32), tri_verts=np.asarray(q.faces, np.uint32)))
    m = w + Manifold.cylinder(ZS - 9 - zb, RK, RK, 96).translate((0, 0, zb)) + Manifold.cylinder(9, 5.2, 5.2, 6).translate((0, 0, ZS - 9))
    return m - cyl(2.9, 0, F1 + 14) - Manifold.cylinder(3, 2.9, 0, 48).translate((0, 0, F1 + 14 - .01))
def crank():
    """Kurbel, liegt flach; Griff steht nach oben"""
    a = CrossSection.batch_hull([CrossSection.circle(9.5, 96), CrossSection.circle(6, 64).translate((30, 0))]).extrude(7)
    g = Manifold.cylinder(16, 4.2, 4.2, 64).translate((30, 0, 6.9)) + Manifold.cylinder(5, 4.2, 5.6, 64).translate((30, 0, 22.8))
    return a + g - Manifold.cylinder(20, 5.4, 5.4, 6).translate((0, 0, -1))
def yz(poly, x0, x1):  # Profil (y, z) entlang x
    q = np.array(poly, float); s = q[:, 0] @ np.roll(q[:, 1], -1) - q[:, 1] @ np.roll(q[:, 0], -1); q = q if s > 0 else q[::-1]
    return CrossSection([[tuple(k) for k in q]]).extrude(x1 - x0).rotate((90, 0, 90)).translate((x0, 0, 0))
def xz(poly, y0, y1):
    q = np.array(poly, float); s = q[:, 0] @ np.roll(q[:, 1], -1) - q[:, 1] @ np.roll(q[:, 0], -1); q = q if s > 0 else q[::-1]
    return CrossSection([[tuple(k) for k in q]]).extrude(y1 - y0).rotate((90, 0, 0)).translate((0, y1, 0))
def build():
    hexcol = Manifold.extrude(hexagon(APO, 1.8), 200); top = FT + 10; rw, ro = RB + 6.35 + .6, RB + 6.35 + 3.2; W = 6.35 + .45
    b = slab(TILE_H) + Manifold.cylinder(top, RO, RO, 128)
    z = FT - 2 - (ro - RO); b += Manifold.cylinder(ro - RO, RO, ro, 128).translate((0, 0, z)) + Manifold.cylinder(top - FT + 2, ro, ro, 128).translate((0, 0, FT - 2.01))    # Turmkrone
    b += box(-ro, -10, -W - 2.6, W + 2.6, 0, top)                                                     # Kugelschacht
    b += box(-33, -14, -9.6, 9.6, 0, F0 + 9)                                                          # Einlauf
    b += xz([(10, FT - 26), (17, FT - 26), (33, FT - 10), (33, FT + 9), (10, FT + 9)], -9.6, 9.6)     # Auslauf-Erker
    c = cyl(RI, F1 - .01, 200)                                                                             # Bohrung
    c += yz([(-W, F0 - 2), (W, F0 - 2), (W, 200), (-W, 200)], -rw, -8) - box(-40, 0, -20, 20, -5, F0 + 4)
    c += rinne([(-34, 0, F0), (-22.2, 0, F0), (-19, 0, F0 - .9), (-RB - 1, 0, F1), (-6, 0, F1)], 12) + rot(socket(EIN, F0 + 14.2), 180)
    c += yz([(-W, F0 + 2), (W, F0 + 2), (W, F0 + 14.7), (4.2, F0 + 14.7 + W - 4.2), (4.2, FT - 6), (0, FT - 1.8), (-4.2, FT - 6), (-4.2, F0 + 14.7 + W - 4.2), (-W, F0 + 14.7)], -40, -rw + .1)   # Sichtfenster
    ride = (cyl(rw, FT, 200) ^ box(-40, 40, -W, 40, 0, 300)) + (Manifold.cylinder(1.5, RI, RI + 1.5, 128).translate((0, 0, FT - 1.49)) ^ box(-40, 40, 0, 40, 0, 300))
    c += ride + rinne([(RB, 0, FT + .2), (22.2, 0, FT), (36, 0, FT)], 60) + socket(EIN + LIFT, 200)
    for a in (48, 90, 132, 228, 270, 312):                                                           # Burgfenster
        for z0, z1 in ((22, 47), (52, 77)): c += rot(yz([(-4, z0 + 1.5), (-2.5, z0), (2.5, z0), (4, z0 + 1.5), (4, z1 - 4), (0, z1), (-4, z1 - 4)], 10, 30), a)
    for a in range(15, 360, 30):                                                                     # Zinnen
        if 25 < a < 155 or 205 < a < 335: c += rot(box(10, 40, -2.6, 2.6, FT + 7, 200), a)
    b = (b ^ hexcol) - c + cyl(2.5, F1 - .5, F1 + 13)
    b -= groove()
    return max(b.decompose(), key=lambda k: k.volume())
body, scr, crk = build(), screw(), crank()
crk_m = crk.translate((0, 0, ZS - 8.5))
if __name__ == "__main__":
    Path(OUT).parent.mkdir(exist_ok=True)
    print("Teile", [len(x.decompose()) for x in (body, scr, crk)], "Koerper", np.round(body.bounding_box(), 1), "Schraube", np.round(scr.bounding_box(), 1))
    print("Kollision Schraube/Koerper", [round((body ^ rot(scr, a)).volume(), 2) for a in range(0, 360, 45)], "Kurbel", [round((body ^ rot(crk_m, a)).volume(), 2) for a in range(0, 360, 60)], "Kurbel/Schraube", round((scr ^ crk_m).volume(), 2))
    st.export_parts({"grau": tm(body)}, OUT + "_1-turm", write_preview=False)
    st.export_parts({"rot": tm(flat(scr, 0))}, OUT + "_2-schraube", write_preview=False)
    st.export_parts({"gelb": tm(flat(crk, 0) + foot().translate((0, 36, 0)))}, OUT + "_3-kurbel-fuss", write_preview=False)
    st.preview({"grau": tm(rot(body, 150)), "rot": tm(rot(scr, 150)), "gelb": tm(rot(crk_m, 60))}, OUT + "_montiert.png")
    st.preview({"grau": tm(rot(body, -30)), "rot": tm(rot(scr, -30)), "gelb": tm(rot(crk_m, -60))}, OUT + "_hinten.png")
