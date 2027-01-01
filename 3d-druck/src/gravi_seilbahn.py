"""Seilbahn fuer GraviTrax-kompatible Bahnen: eine Gondel traegt die Kugel an einer Schnur zur zweiten Station.

Start: Gondel steht in einer flachen Raste; die einrollende Kugel stoesst sie an. Ziel: ein fester Finger klappt den
Buegel vor der Kugel hoch, die Gondel stoesst an die Rinne, neigt sich nach vorn, die Kugel rollt hinaus.
Der Buegel dreht um die Kugelmitte: Die Kugel kann ihn nicht selbst aufdruecken. Zurueck schiebt man die Gondel von Hand.
Gondelsystem: Ursprung = Radachse, x = Fahrtrichtung. Schnur 1,5-1,7 mm (Maurerschnur), Achsen = 1,75er-Filament.
"""
from gravi_vielfrass import *
from gravi_weiche import slab, groove, flat, path as rinne
OUT = str(ROOT / "3d-druck/gravi-seilbahn/gravi-seilbahn")
ROPE, RW, RIM = 1.7, 8.0, 10.0          # Schnur, Laufradius auf der Schnur, Spurkranz
HANG = 40.0                             # Kugelmitte unter der Radachse
AX_A, XD = 64.9, 16.0                   # Start: Achshoehe, Raststelle
AX_B, XC = 68.0, -17.0                  # Ziel: Achshoehe an der Kuppe, Kuppe
X_END = 0.5                             # Ziel: hier bremst eine Rampe das Rad
XS = 0.0                                # Ziel: Anschlag (Beginn der Rinne)
RAMP = 3.0                              # Gondelboden hinten hoeher: haelt die zurueckprallende Kugel
F_IN, F_SA, F_SB, F_EX = FLOOR + 20, 21.9, 16.2, FLOOR + 10   # Rinnenhoehen
SEAT = .05                              # Neigung der Schnurauflage
W_IN, W_T = 7.2, 1.4                    # Gondel: halbe Innenbreite, Wand
XR, XF = -8.5, 7.8                      # Gondel hinten/vorn
STALK, OPEN = 12.0, 90
SH_R, SH_T, SH_A = 7.0, 3.0, (-6, 58)     # Buegel: Schale um die Kugelmitte (Radius, Dicke, Winkel)
FLX = (XR, -7.6, -1.5, 0., XF)
def fl(x): return -HANG - 6.35 + float(np.interp(x, FLX, (RAMP, RAMP, .25, 0, -.35)))   # Gondelboden: hinten Rampe, vorn leicht abfallend
def path_a(x):
    if x < XD: return .36 * (XD - x)
    if x < XD + 3.5: return .05 * (x - XD)
    return .175 - .06 * (x - XD - 3.5) if x < XD + 8 else -.095 - SEAT * (x - XD - 8)
def path_b(x): return -SEAT * (x - XC) if x < XC else -.17 * (x - XC) if x < X_END else -.17 * (X_END - XC) + 1.2 * (x - X_END)
def ycyl(r, y0, y1, x=0., z=0., n=64): return Manifold.cylinder(y1 - y0, r, r, n).rotate((-90, 0, 0)).translate((x, y0, z))
def ypris(poly, y0, y1):
    q = np.array(poly, float); a = q[:, 0] @ np.roll(q[:, 1], -1) - q[:, 1] @ np.roll(q[:, 0], -1)
    poly = [tuple(k) for k in (q if a > 0 else q[::-1])]
    return CrossSection([poly]).extrude(y1 - y0).rotate((90, 0, 0)).translate((0, y1, 0))   # Polygon (x, z)

def loch(d, y0, y1, x=0., z=0.):
    """waagrechtes Filamentloch, oben spitz: sackt beim Drucken nicht zu"""
    k = d / 2 * .7071; return ycyl(d / 2, y0, y1, x, z) + ypris([(x - k, z + k), (x + k, z + k), (x + .2, z + 2 * k - .2), (x - .2, z + 2 * k - .2)], y0, y1)

def bohr(r, h, f):
    """senkrechtes Durchgangsloch z 0..h mit Einfuehrtrichter f an beiden Enden"""
    return cyl(r, -1, h + 1) + Manifold.cylinder(f + .01, r + f, r, 48).translate((0, 0, -.01)) + Manifold.cylinder(f + .01, r, r + f, 48).translate((0, 0, h - f))

def wheel():
    def cone(r0, r1, h, z): return Manifold.cylinder(h, r0, r1, 96).translate((0, 0, z))
    m = cone(RIM, RIM, 1.9, 0) + cone(RIM - .1, RW, 1.6, 1.9) + cone(RW, RW, 1.0, 3.5) + cone(RW, RIM - .1, 1.6, 4.5) + cone(RIM, RIM, 1.9, 6.1)
    m -= bohr(1.25, 8, .5)
    for k in range(5): m -= cyl(1.7, -1, 10).translate((4.6 * np.cos(k * 2 * np.pi / 5), 4.6 * np.sin(k * 2 * np.pi / 5), 0))
    return m                                             # Breite 8
def cabin(ball_t=0.):
    zb = -HANG
    hull = box(XR, XF, -W_IN - W_T - BAL, W_IN + W_T, zb - 8.1, zb + 3.2)
    d = lambda x, z, u: Manifold.cylinder(.01, W_IN, W_IN, 96).rotate((0, 90, 0)).translate((x, 0, z + W_IN + u))
    k = [(XR - 1, fl(XR)), *[(x, fl(x)) for x in FLX[1:-1]], (XF + 1, fl(XF))]
    m = hull - Manifold.batch_boolean([Manifold.batch_hull([d(*q, u) for q in (a, b) for u in (0, 30)]) for a, b in zip(k[:-1], k[1:])], OpType.Add)
    arm = ypris([(-8.5, zb - 3), (-3, zb - 3), (-3, zb + 11.5), (3.4, zb + 19.5), (3.6, 0), (2.5, 3), (-2.5, 3), (-3.6, 0), (-3.6, zb + 19.5), (-8.5, zb + 12.5)], W_IN, W_IN + W_T + .6)
    boss = Manifold.cylinder(W_IN - 4.6, 4.6, 2.75, 48).rotate((90, 0, 0)).translate((0, W_IN, 0))
    m += arm + boss
    m -= box(6.6, 20, -30, 30, zb - 1.5, zb + 20)               # Platz fuer den Buegel
    m -= box(2.8, 20, -30, 30, zb + 1.9, zb + 12)
    for y0, y1 in ((W_IN + W_T, W_IN + W_T + 2.4), (-W_IN - W_T - BAL - 1.9, -W_IN - W_T - BAL)):       # Auflage des Buegels
        o = y0 < 0; a, b = (y1, y0) if o else (y0, y1)
        m += Manifold.batch_hull([box(3, 6, min(a, b), max(a, b), zb - 3, zb - 1.95), box(3, 6, min(a, a + (.1 if not o else -.1)), max(a, a + (.1 if not o else -.1)), zb - 5.4, zb - 1.95)])
    m -= loch(2.4, 4, 20) + loch(2.5, -20, 20, 0, zb)          # Achse, Buegelgelenk
    return m
def arc(a0, a1, g=0.):
    w = np.radians(np.linspace(a0, a1, 25)); ro = SH_R + SH_T + g; ri = SH_R - g
    return [(ri * np.cos(a), -HANG + ri * np.sin(a)) for a in w] + [(ro * np.cos(a), -HANG + ro * np.sin(a)) for a in w[::-1]]
def visor_parts():
    """rechter Teil (Schale + Arm mit Hebel) und linker Arm; Gelenkstifte = Filament, in die Arme geklebt"""
    zb = -HANG; y0, y1 = W_IN + W_T + 1.1, W_IN + W_T + 2.5; l0, l1 = W_IN + W_T + BAL + .5, W_IN + W_T + BAL + 1.9
    a = [(-2.4, zb - 1.8), (7.6, zb - 1.8), (SH_R + SH_T - .1, zb - 1.0), (SH_R + SH_T - .2, zb + 2.0), (6, zb + 2.6), (-2.4, zb + 2.6)]
    right = ypris(a, y0, y1) + ypris(arc(SH_A[0], 12), -l1, y1)
    for k in range(29): right += ypris(arc(SH_A[0], 12 + (SH_A[1] - 12) * (k + 1) / 29), -W_IN + .4, W_IN - .4 - .2 * k)
    right += Manifold.batch_hull([ycyl(1.3, y0, y1, 0, zb), ycyl(1.2, y0, y1, STALK * np.sin(np.radians(40)), zb + STALK * np.cos(np.radians(40)))])
    left = ypris(a, -l1, -l0) + ypris([(5, zb - 1.8), (SH_R + SH_T + 1.4, zb - 1.8), (SH_R + SH_T + 1.4, zb + 3.4), (5, zb + 3.4)], -l1, -l0)
    right += ycyl(2.5, y0, y1, 0, zb); left += ycyl(2.5, -l1, -l0, 0, zb)          # Wand ums Loch
    loch_ = lambda a: bohr(1.25, 1.4, .3).rotate((-90, 0, 0)).translate((0, a, zb))
    pin = loch_(y0) + loch_(-l1)
    return right - pin, left - pin - ypris(arc(SH_A[0], 12, .12), -30, 0)
def visor(): a, b = visor_parts(); return a + b
def turn_visor(m, deg): return m.translate((0, 0, HANG)).rotate((0, -deg, 0)).translate((0, 0, -HANG))
BAL = 0.                                                 # Zusatzdicke der Wand gegenueber dem Arm (Gleichgewicht)
for _ in range(12):
    c = cabin() + visor(); y = tm(c).center_mass[1]
    BAL = max(0., BAL + y * 1.0)

def bracket(ax, x0, x1, px0, px1, top):
    """Pfosten bei -y mit Ausleger (45 Grad) unter die Schnur; top(x) = Hoehe der Schnurauflage"""
    b = ax - 8.6
    prof = CrossSection([[(-25, 0), (-16.5, 0), (-16.5, b - 24.5), (4, b - 4), (4, b + 4), (-25, b + 4)]])      # (y, z)
    m = prof.extrude(px1 - px0).rotate((90, 0, 90)).translate((px0, 0, 0))
    ext = CrossSection([[(-16.5, b - 24.5), (4, b - 4), (4, b + 4), (-25, b + 4), (-25, b - 24.5)]]).extrude(x1 - x0).rotate((90, 0, 90)).translate((x0, 0, 0))
    ext -= ypris([(x0 - 1, b - 24.5), (px0, b - 24.5), (x0 - 1, b - 24.5 + (px0 - x0 + 1))], -40, 40) if x0 < px0 else Manifold()
    ext -= ypris([(px1, b - 24.5), (x1 + 1, b - 24.5), (x1 + 1, b - 24.5 + (x1 + 1 - px1))], -40, 40) if x1 > px1 else Manifold()
    m += ext
    return m
def seat_cut(xs, zs):
    """alles ueber der Schnurauflage weg: Steg 3 mm mit Rille, daneben 1,2 mm tiefer"""
    up = [(x, z + 40) for x, z in zip(xs[::-1], zs[::-1])]
    c = ypris(list(zip(xs, zs)) + up, -40, 40)
    c += ypris(list(zip(xs, [z - 1.3 for z in zs])) + up, 1.5, 40) + ypris(list(zip(xs, [z - 1.3 for z in zs])) + up, -5, -1.5)
    for (a, za), (b, zb) in zip(zip(xs[:-1], zs[:-1]), zip(xs[1:], zs[1:])):
        c += Manifold.batch_hull([Manifold.sphere(ROPE / 2 + .1, 24).translate((q, 0, z + ROPE / 2 - .4)) for q, z in ((a, za), (b, zb))])
    return c
def station_a():
    m = slab(TILE_H)
    e = np.array([-.5, np.sqrt(3) / 2]); q, q2 = e * SLOT_X0, e * 31
    pts = [(*q2, F_IN), (*q, F_IN), (-7, 9, F_IN - .5), (-1, 1.6, F_IN - .95), (XD + XR - .7, 0, F_SA)]
    hexcol = Manifold.extrude(hexagon(APO, 1.8), 95)
    blk = [Manifold.cylinder(z + 11.5, 9.4, 9.4, 64).translate((x, y, 0)) for x, y, z in pts]
    m += Manifold.batch_boolean([Manifold.batch_hull([a, b]) for a, b in zip(blk[:-1], blk[1:])], OpType.Add) ^ hexcol ^ box(-60, XD + XR - .7, -60, 60, 0, 90)
    b = bracket(AX_A, 1, 29, 8, 26, None)
    xs = [-2, 3, 27, 32]; base = lambda x: AX_A + path_a(XD + 8) - SEAT * (x - XD - 8) - RW - ROPE + .4
    zs = [base(3) - 2.5, base(3), base(27), base(27) - 2]
    rail = seat_cut(xs, zs)
    # Spurkranz-Schienen mit Raste: Radbahn aus dem Ausleger schneiden
    keep = (ypris([(XD - 7, 0), (XD + 9, 0), (XD + 9, 90), (XD - 7, 90)], 1.9, 3.9) + ypris([(XD - 7, 0), (XD + 9, 0), (XD + 9, 90), (XD - 7, 90)], -3.9, -1.9)) ^ box(-60, 60, -40, 40, 0, AX_A - 9)
    disc = Manifold.batch_boolean([ycyl(RIM, -4.6, 4.6, x, AX_A + path_a(x), 180) for x in np.arange(XD - 1.2, XD + 12, .25)], OpType.Add)
    b = (b - rail) + ((b ^ keep) - box(-60, 60, -1.8, 1.8, AX_A - 11, 90))
    b -= disc + ypris([(-60, AX_A - 7), (60, AX_A - 7), (60, 120), (-60, 120)], -40, 40)
    m += b ^ hexcol
    m -= rinne(pts) + rot(socket(F_IN - FLOOR, 90), 120) + groove()
    return max(m.decompose(), key=lambda k: k.volume())
def station_b():
    m = slab(TILE_H); hexcol = Manifold.extrude(hexagon(APO, 1.8), 95)
    e = np.array([.5, -np.sqrt(3) / 2]); q, q2 = e * SLOT_X0, e * 31
    pts = [(XS - 4, 0, F_SB + .3), (XS + 6, -.5, F_SB - .6), (XS + 10, -7, F_SB - 1.4), (*q, F_EX), (*q2, F_EX)]
    wall = [(XS + 6, 0, F_SB + 4.2), (XS + 6, -.5, F_SB + 4.2), (XS + 10, -7, F_EX + 11.5), (*q, F_EX + 11.5), (*q2, F_EX + 11.5)]
    blk = [Manifold.cylinder(h, 9.4, 9.4, 64).translate((x, y, 0)) for x, y, h in wall]
    m += Manifold.batch_boolean([Manifold.batch_hull([a, b]) for a, b in zip(blk[:-1], blk[1:])], OpType.Add) ^ hexcol ^ box(XS, 60, -60, 60, 0, 90)
    m += box(XS, XS + 6, -8.6, 8.6, 0, F_SB + 4.2)
    b = bracket(AX_B, -29, 5, -24, 0, None)
    zt = lambda x: AX_B + path_b(x) - RW - ROPE + .4
    ze = zt(X_END); xs = [-32, -28, XC, X_END, 5, 9]; zs = [zt(-28) - 2, zt(-28), zt(XC), ze, ze - 1.2, ze - 3]
    # Bremsrampe fuer die Spurkraenze
    disc = Manifold.batch_boolean([ycyl(RIM, -4.6, 4.6, x, AX_B + path_b(x), 180) for x in np.arange(-22, X_END + 2.5, .25)], OpType.Add)
    keep = (box(-10, 5, 1.9, 3.9, 0, AX_B - 4) + box(-10, 5, -3.9, -1.9, 0, AX_B - 4))
    b = (b - seat_cut(xs, zs)) + ((b ^ keep) - disc)
    m += b ^ hexcol
    # Finger, der den Buegel aufklappt
    h = AX_B + path_b(-6) - HANG
    fx = XS - XF - 8.2
    post = Manifold.batch_hull([box(fx - 3, fx + 3, 15.2, 21, 0, h + 14), box(fx - 1.2, fx + 1.2, 15.2, 21, 0, h + 14)])
    fin = CrossSection([[(10, h + 8), (15.2, h + 2.8), (15.2, h + 14), (10, h + 11)]]).extrude(2.4).rotate((90, 0, 90)).translate((fx - 1.2, 0, 0))
    m += (post + fin) ^ hexcol
    m -= rinne(pts) + rot(socket(F_EX - FLOOR, 90), -60) + groove()
    return max(m.decompose(), key=lambda k: k.volume())
def anchor():
    """Bodenplatte zum Beschweren (Buecher) mit Oese"""
    m = Manifold.extrude(CrossSection.square((100, 80), True).offset(-4).offset(4, JoinType.Round), 2.4)
    lug = ypris([(-50, 0), (-26, 0), (-38, 13), (-46, 13), (-50, 9)], -4, 4)
    return m + lug - ycyl(1.8, -9, 9, -43, 7.5)
def runner(): # Schnurspanner
    m = Manifold.batch_hull([cyl(5, 0, 4).translate((x, 0, 0)) for x in (-13, 13)])
    for x in (-12, 0, 12): m -= cyl(1.25, -1, 9).translate((x, 0, 0))
    return m
def cap(): return cyl(3.2, 0, 3) - bohr(1.25, 3, .5)
sa, sb, gon, vis, rad = station_a(), station_b(), cabin(), visor(), wheel()
def gondel(x, z, pitch=0., open_=0.):
    """x, z Achse; pitch Grad (Nase hoch positiv)"""
    f = lambda m: m.rotate((0, -pitch, 0)).translate((x, 0, z))
    return f(gon), f(turn_visor(vis, open_)), f(rad.translate((0, 0, -4)).rotate((90, 0, 0)))

if __name__ == "__main__":
    Path(OUT).parent.mkdir(exist_ok=True)
    print("Teile", [len(k.decompose()) for k in (sa, sb, gon, vis, rad)], "Gegengewicht", round(BAL, 2), "Gondel g", round((gon + vis).volume() * 1.24e-3, 1), "Rad g", round(rad.volume() * 1.24e-3, 1), "Schwerpunkt", tm(gon + vis).center_mass.round(2))
    ga = gondel(XD, AX_A)
    print("Kollision Start", [round((sa ^ g).volume(), 2) for g in ga], "Gondel/Buegel", [round((gon ^ turn_visor(vis, a)).volume(), 2) for a in (0, 40, OPEN)])
    st.preview({"gruen": tm(sa), "schwarz": tm(ga[0] + ga[2]), "gelb": tm(ga[1]), "weiss": tm(Manifold.sphere(BALL / 2, 48).translate((XD, 0, AX_A - HANG)))}, OUT + "_start.png")
    gb = gondel(-6, AX_B + path_b(-6), -12, OPEN)
    print("Kollision Ziel", [round((sb ^ g).volume(), 2) for g in gb])
    st.preview({"gruen": tm(sb), "schwarz": tm(gb[0] + gb[2]), "gelb": tm(gb[1])}, OUT + "_ziel.png")
    vr, vl = visor_parts()
    klein = {"schwarz": tm(flat(gon, -30) + flat(rad, 0) + flat(rad, 24)),                      # ein Rad als Reserve
             "gelb": tm(flat(vr.rotate((-90, 0, 0)), -2).translate((0, 28, 0)) + flat(vl.rotate((90, 0, 0)), 24).translate((0, 28, 0))
                        + flat(cap(), 40) + flat(cap(), 48) + flat(runner(), 50).translate((0, 14, 0)) + flat(runner(), 50).translate((0, 28, 0)))}
    st.export_parts({"gruen": tm(sa)}, OUT + "_1-start", write_preview=False)
    st.export_parts({"gruen": tm(sb)}, OUT + "_2-ziel", write_preview=False)
    st.export_parts(klein, OUT + "_3-kleinteile", write_preview=False)
    st.export_parts({"schwarz": tm(flat(gon, 0))}, OUT + "_6-nur-gondel", write_preview=False)
    nach = {"gelb": tm(flat(rad, -24) + flat(vr.rotate((-90, 0, 0)), 0) + flat(vl.rotate((90, 0, 0)), 18) + flat(cap(), 30) + flat(cap(), 40))}
    st.export_parts(nach, OUT + "_7-rad-buegel-kappe", write_preview=False); st.preview(nach, OUT + "_7-rad-buegel-kappe.png")
    st.export_parts({"schwarz": tm(foot().translate((-26, 0, 0)) + foot().translate((26, 0, 0)))}, OUT + "_4-fussringe", write_preview=False)
    st.export_parts({"gruen": tm(anchor().translate((0, -43, 0)) + anchor().translate((0, 43, 0)))}, OUT + "_5-anker", write_preview=False)
    st.preview(klein, OUT + "_kleinteile.png")
