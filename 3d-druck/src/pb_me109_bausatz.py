"""Printer Brothers „Me 109“ – Modellbausatz des klassischen Jagdflugzeugs (ca. 1:60) zum Heraustrennen und Kleben.

Eigene Modellierung nach den Grundformen (Tiefdecker, Reihenmotor, Dreiblatt-Propeller, eckige Kanzel),
ohne Hoheitszeichen. Ca. 15 cm lang, 16 cm Spannweite, 4 Spritzlinge, 44 Teile:
  A Rumpf:              Rumpfhälften mit Seitenflosse, Seitenruder, Höhenleitwerk, Höhenruder, Ölkühler,
                        Lader-Lufteinlass, Auspuffreihen, Passstifte, Antennenmast
  B Flügel:             Flügel links/rechts (V-Stellung über die Lasche), Querruder, Landeklappen, Kühler
  C Propeller/Fahrwerk: Propeller mit Spinner (drehbar), Welle, Stellringe, Fahrwerksbeine, Klappen,
                        Räder (drehbar), Radachsen, Spornrad
  D Kanzel & Ständer:   Kanzel, Ständer mit Kugelgelenk
Alle Teile ohne Stützen druckbar. Linke Teile sind gespiegelt (nicht kopiert).
Aufruf:  python3 3d-druck/src/pb_me109_bausatz.py
"""
import sys
from pathlib import Path

import numpy as np
from manifold3d import CrossSection, JoinType, Manifold, OpType

sys.path.insert(0, str(Path(__file__).parent))
import pb_formel_modellbausatz as K  # noqa: E402
import pb_doppeldecker_bausatz as DD  # noqa: E402  (Kugelgelenk-Ständer, Nummernschilder)
from pb_formel_modellbausatz import box, poly, to_tm, check  # noqa: E402

ROOT = K.ROOT
OUT = ROOT / "3d-druck/me109-bausatz"
NAME = "pb-me109-bausatz"

# ---------------------------------------------------------------- Hauptmaße (x Nase->Heck, y Spannweite (rechts +), z hoch)
ZC = 30.0                      # Propellerachse
FUS = [  # x, halbe Breite, z unten, z oben
    (10, 7.0, 23.5, 36.5), (20, 8.0, 21.5, 38.0), (32, 8.3, 20.5, 39.0), (45, 8.5, 20.0, 39.5),
    (62, 8.2, 20.5, 39.5), (80, 7.0, 23.0, 38.5), (100, 5.4, 26.0, 37.0), (120, 3.6, 29.0, 35.5),
    (132, 2.6, 30.6, 35.0), (137, 2.2, 31.2, 34.8)]
X_END = 137.0
EXPO = 2.4
CL = 0.15                      # Spiel Steckverbindungen
SQ2 = 2 ** 0.5

# Flügel
DIH = 6.5                      # V-Stellung (Grad)
WB0 = 21.2                     # Flügelunterseite an der Wurzel (y = 0)
SPAN = 82.0                    # halbe Spannweite entlang des Flügels
V_TIP = 68.0                   # ab hier runde Flügelspitze
TE_MIN, SHELF = 1.2, 0.5       # Hinterkante min. Dicke, Auflage für Ruder/Klappen
HINGE = 0.74                   # Scharnierlinie in Profiltiefe
AIL_V, FLAP_V = (47.0, 74.0), (12.0, 46.5)
TAB = (44.5, 58.0, 1.2)        # Flügellasche: x0, x1, halbe Stärke (Unterseite bündig mit der Flügelunterseite)
LEG_X, LEG_Y, SPLAY, LEG_T = 46.0, 13.0, 16.0, 2.4
R_W, W_W = 5.6, 3.6            # Rad
STAND_X = 67.0
TAIL_X = 128.0                 # Spornrad

# Leitwerk
FIN_T = 3.0
STAB_Z, STAB_T = 32.0, 2.0
STAB_X0, STAB_HINGE, STAB_NOTCH = 120.0, 133.9, 3.0
RUD_T, RUD_PIN = 2.2, 0.9
RUD_PINS = (39.0, 46.0)

# Antrieb
PROP_X = 9.4                   # Rückseite Propeller
PROP_R = 25.0
NOSE_BORE = (9.9, 24.5)
COLLAR = (19.0, 21.5, 3.4)     # x0, x1, Radius Stellring
SHAFT = (PROP_X - 5.0, 23.5)
BORE = K.BORE

CANOPY = (38.0, 64.0, 6.0, 37.2)   # x0, x1, halbe Breite unten, Auflage-z
DOWELS = [(14, 34.9), (14, 24.8), (34, 34.0), (52, 31.5), (85, 30.5), (112, 32.0)]
EXH = (13.0, 30.0, 29.5, 33.5, 7.0)   # Auspuff-Auflage x0, x1, z0, z1, |y|
SC = (31.0, 38.5, 26.0, 30.5, 7.6)    # Lader-Lufteinlass (links)
OIL = (17.0, 31.0, 3.5, 22.4)          # Ölkühler x0, x1, halbe Breite, Auflage-z
ANT_X = 72.0


def interp(i, x):
    return float(np.interp(x, [s[0] for s in FUS], [s[i] for s in FUS]))


def z_top(x, y=0.0):
    hw, zb, zt = interp(1, x), interp(2, x), interp(3, x)
    hh, zc = (zt - zb) / 2, (zt + zb) / 2
    return zc + hh * (1 - min(abs(y) / hw, 1.0) ** EXPO) ** (1 / EXPO)


def z_bot(x, y=0.0):
    hw, zb, zt = interp(1, x), interp(2, x), interp(3, x)
    hh, zc = (zt - zb) / 2, (zt + zb) / 2
    return zc - hh * (1 - min(abs(y) / hw, 1.0) ** EXPO) ** (1 / EXPO)


def plate_xz(pts, y0, t):
    return Manifold.extrude(poly(pts), t).rotate((90, 0, 0)).translate((0, y0 + t, 0))


def mirror_y(m):
    return m.mirror((0, 1, 0))


def diamond_z(x, y, r, z0, z1):
    """Senkrechtes Loch mit Rauten-Querschnitt: über die Teilungsfläche gedruckt 45°-Dach statt Decke."""
    return Manifold.extrude(poly([(x + r, y), (x, y + r), (x - r, y), (x, y - r)]), z1 - z0).translate((0, 0, z0))


def diamond_x(r, x0, x1, y, z):
    """Loch entlang x mit Rauten-Querschnitt (y, z)."""
    cs = poly([(r, 0), (0, r), (-r, 0), (0, -r)])
    return Manifold.extrude(cs, x1 - x0).rotate((0, 90, 0)).translate((x0, y, z))


def trapezoid_hull(base, top):
    """Körper zwischen zwei Rechtecken (x0, x1, y0, y1, z): gedruckt auf der größeren Fläche, Seiten schräg."""
    return Manifold.batch_hull([box(base[0], base[1], base[2], base[3], base[4], base[4] + 0.01),
                                box(top[0], top[1], top[2], top[3], top[4], top[4] + 0.01)])


# ---------------------------------------------------------------- Rumpf
_BODY = []


def body():
    """Rumpf (Loft) mit den MG-Beulen auf der Motorhaube."""
    if not _BODY:
        st = [(x, 0.0, interp(1, x), interp(2, x), interp(3, x)) for x in np.linspace(10, X_END, 70)]
        b = K.loft(st, n=64, expo=EXPO)
        bumps = []
        for sg in (-1, 1):
            for x0, x1 in ((17.0, 31.0),):
                yc = sg * 4.2
                # flach geböscht (seitlich breiter als hoch): beim liegenden Druck kein Überhang
                zb_ = min(z_top(x0, yc), z_top(x1, yc)) - 0.3
                zt_ = max(z_top(x0 + 3, yc), z_top(x1 - 1.5, yc)) + 1.0
                bumps.append(Manifold.batch_hull([
                    box(x0, x1, *sorted((yc - sg * 3.6, yc + sg * 2.6)), zb_, zb_ + 0.01),
                    box(x0 + 3.0, x1 - 1.5, yc - 0.3, yc + 0.3, zt_, zt_ + 0.01)]))
        _BODY.append(b + Manifold.batch_boolean(bumps, OpType.Add))
    return _BODY[0]


def fin_plate():
    pts = [(121.0, 33.0), (X_END, 33.0), (X_END, 49.3), (135.0, 50.6), (131.0, 50.4), (127.5, 48.6), (124.0, 42.0),
           (121.5, z_top(121.5) + 0.4)]
    return plate_xz(pts, -FIN_T / 2, FIN_T)


def tab_frame(extra=0.0, v_out=7.0):
    """Flügellasche im Flügelsystem (u = x, v = entlang Spannweite, w = über der Flügelunterseite)."""
    wc = TAB[2]
    v_in = (1.0 + wc * np.sin(np.radians(DIH))) / np.cos(np.radians(DIH))
    return box(TAB[0] - extra, TAB[1] + extra, v_in - extra, v_out, wc - TAB[2] - extra, wc + TAB[2] + extra)


def to_asm(m, sg=1):
    """Flügelsystem -> Montage (rechts; links gespiegelt)."""
    m = m.rotate((DIH, 0, 0)).translate((0, 0, WB0))
    return m if sg > 0 else mirror_y(m)


def to_frame(m):
    return m.translate((0, 0, -WB0)).rotate((-DIH, 0, 0))


def fuselage_full():
    b = body() + fin_plate()
    cuts = []
    # Flügellaschen-Schlitze (von außen offen; Boden zeigt beim Druck nach oben)
    for sg in (-1, 1):
        cuts.append(to_asm(tab_frame(CL, 30.0), sg))
    # Höhenleitwerk-Fenster quer durch das Heck
    cuts.append(box(STAB_X0 - 0.3, STAB_HINGE, -20, 20, STAB_Z - CL, STAB_Z + STAB_T + CL))
    # Seitenruder-Zapfenlöcher (Raute) in der Flossen-Hinterkante
    for z in RUD_PINS:
        cuts.append(diamond_x(RUD_PIN + 0.2, X_END - 3.6, X_END + 1, 0, z))
    # Propellerwelle + Stellring-Tasche (Raute -> keine Stützen)
    cuts.append(diamond_x(BORE * SQ2, NOSE_BORE[0], NOSE_BORE[1], 0, ZC))
    cuts.append(diamond_x((COLLAR[2] + 0.5) * SQ2, COLLAR[0] - 0.5, COLLAR[1] + 0.5, 0, ZC))
    # Ständer, Spornrad, Antenne (Rauten über die Teilungsfläche)
    cuts.append(diamond_z(STAND_X, 0.0, 2 * 2.15 + 0.1, 15.0, 27.0))
    cuts.append(diamond_z(TAIL_X, 0.0, 2 * (1.1 + CL), 20.0, z_bot(TAIL_X) + 1.8))
    cuts.append(diamond_z(ANT_X, 0.0, 2 * (0.7 + CL), z_top(ANT_X) - 2.6, 60))
    # Kanzel-Auflage: Umriss folgt der Kanzel (vorne schmaler), Wände 45° nach außen
    x0, x1, ch, zc = CANOPY
    secs = []
    for x in np.linspace(x0, x1, 14):
        hb = canopy_half_width(x)
        secs.append([(x, sg * w, z) for sg in (-1, 1) for w, z in ((hb, zc), (hb + 20, zc + 20))])
    cuts.append(Manifold.batch_boolean([Manifold.hull_points(a + b) for a, b in zip(secs, secs[1:])], OpType.Add))
    # flache Auflagen für Auspuff, Lader-Einlass (links), Ölkühler
    x0, x1, z0, z1, yy = EXH
    for sg in (-1, 1):
        cuts.append(box(x0, x1, *sorted((sg * yy, sg * 20)), z0, z1))
    x0, x1, z0, z1, yy = SC
    cuts.append(box(x0, x1, -20, -yy, z0, z1))
    x0, x1, hw, zo = OIL
    cuts.append(Manifold.batch_hull([box(x0, x1, -hw, hw, zo - 0.01, zo), box(x0, x1, -hw - 10, hw + 10, zo - 8.4, zo - 8.39)]))
    # Passstifte
    for x, z in DOWELS:
        cuts.append(K.cyl_y(K.DOWEL_HOLE, 6.2, x, z))
    return b - Manifold.batch_boolean(cuts, OpType.Add)


def fuselage_halves():
    f = fuselage_full()
    return f ^ box(0, 160, -40, 0, -10, 70), f ^ box(0, 160, 0, 40, -10, 70)


def rudder():
    pts = [(X_END + 0.15, 31.6), (X_END + 0.15, 49.2), (139.5, 50.2), (142.5, 49.4), (145.2, 46.0), (146.6, 40.0),
           (146.4, 35.0), (144.8, 31.6), (142.0, 30.6)]
    r = plate_xz(pts, -RUD_T / 2, RUD_T)
    for z in RUD_PINS:
        r = r + diamond_x(RUD_PIN, X_END - 3.3, X_END + 0.5, 0, z)
    return r


def stab_plan():
    pts = [(STAB_X0, 0.0), (121.0, 10.0), (123.5, 22.0), (126.5, 26.5), (131.0, 27.5), (135.5, 26.5), (139.0, 22.0),
           (139.8, 10.0), (139.8, 0.0)]
    cs = poly(pts + [(x, -y) for x, y in reversed(pts[1:-1])])
    return cs.offset(-1.5, JoinType.Round).offset(1.5, JoinType.Round)


def stabilizer():
    s = Manifold.extrude(stab_plan(), STAB_T).translate((0, 0, STAB_Z))
    s = s - box(STAB_HINGE - 0.35, 160, -STAB_NOTCH, STAB_NOTCH, 0, 60)
    zs = STAB_Z + SHELF + 0.1
    elev = s ^ box(STAB_HINGE, 160, STAB_NOTCH + 0.2, 40, zs, 60)            # rechts
    gap = box(STAB_HINGE - 0.15, 160, STAB_NOTCH + 0.05, 40, zs, 60)
    return s - gap - mirror_y(gap), elev


def exhaust():
    """Auspuffreihe rechts (6 Stutzen, 30° nach hinten), gedruckt auf der Grundplatte."""
    x0, x1, z0, z1, yy = EXH
    b = box(x0 + 0.4, x1 - 0.4, yy, yy + 0.8, z0 + 0.4, z1 - 0.4)
    stubs = []
    for k in range(6):
        x = x0 + 2.2 + k * 2.55
        s = Manifold.cylinder(2.2, 0.85, 0.75, 24).rotate((0, 30, 0)).rotate((-90, 0, 0))
        s = s.scale((1.0, 1.0, 1.25)).translate((x, yy + 0.6, (z0 + z1) / 2))
        stubs.append(s)
    e = b + Manifold.batch_boolean(stubs, OpType.Add)
    return e ^ box(-10, 200, yy, 30, -10, 80)


def supercharger():
    """Lader-Lufteinlass (linke Seite)."""
    x0, x1, z0, z1, yy = SC
    s = trapezoid_hull((x0 + 0.3, x1 - 0.3, z0 + 0.3, z1 - 0.3, 0.0), (x0 + 1.8, x1 - 2.4, z0 + 1.3, z1 - 1.3, 2.6))
    zm = (z0 + z1) / 2
    s = s - Manifold.batch_hull([box(x0 - 1, x0 + 3.0, zm - 0.65, zm + 0.65, 1.0, 1.01), box(x0 - 1, x0 + 3.0, zm - 0.01, zm + 0.01, 1.65, 1.66)])
    # lokal (x, z_rumpf, aus der Fläche) -> Montage: Fläche bei y = -yy, nach außen = -y
    return s.transform([[1, 0, 0, 0], [0, 0, -1, -yy], [0, 1, 0, 0]])


def oil_cooler():
    x0, x1, hw, zo = OIL
    o = trapezoid_hull((x0 + 0.3, x1 - 0.3, -hw + 0.2, hw - 0.2, zo), (x0 + 2.0, x1 - 1.0, -hw + 1.3, hw - 1.3, zo - 2.4))
    for k in range(4):
        x = x0 + 4.0 + 2.0 * k
        o = o - box(x - 0.3, x + 0.3, -hw, hw, zo - 3, zo - 1.9)
    return o


def antenna():
    zt = z_top(ANT_X)
    pts = [(ANT_X - 1.8, zt - 0.3), (ANT_X + 1.8, zt - 0.3), (ANT_X + 2.6, zt + 6.5), (ANT_X + 1.4, zt + 6.5)]
    a = plate_xz(pts, -0.7, 1.4) - body()
    return a + box(ANT_X - 0.7, ANT_X + 0.7, -0.7, 0.7, zt - 2.4, zt + 0.2)


# ---------------------------------------------------------------- Flügel (Flügelsystem, rechts)
def wing_le(v):
    return 40.0 + 0.16 * v


def wing_chord_lin(v):
    return (77.0 - 0.085 * v) - wing_le(v)


def wing_sec(v):
    """Vorderkante und Tiefe der Profilsehne an Spannweite v (runde Spitze ab V_TIP)."""
    le, c = wing_le(v), wing_chord_lin(v)
    if v > V_TIP:
        cv = wing_chord_lin(V_TIP)
        mid = wing_le(V_TIP) + cv / 2 + 0.05 * (v - V_TIP)
        c = max(cv * np.sqrt(max(1 - ((v - V_TIP) / (SPAN - V_TIP)) ** 2, 0.0)), 2.5)
        le = mid - c / 2
    return le, c


def wing_T(v):
    le, c = wing_sec(v)
    return max((0.14 - 0.035 * v / SPAN) * c, 1.0)


def thick(t, T):
    t = np.clip(t, 0, 1)
    yt = 5 * (0.2969 * np.sqrt(t) - 0.126 * t - 0.3516 * t ** 2 + 0.2843 * t ** 3 - 0.1036 * t ** 4)
    return np.maximum(T * 2 * yt, np.where(t > 0.5, min(TE_MIN, T), 0.6))


def section_pts(v):
    le, c = wing_sec(v)
    T = wing_T(v)
    ts = (1 - np.cos(np.linspace(0, np.pi, 26))) / 2
    pts = [(le, v, 0.0), (le + c, v, 0.0)]
    pts += [(le + c * t, v, float(thick(t, T))) for t in ts[1:]]
    return pts


def wing_raw():
    vs = list(np.linspace(0, V_TIP, 18)) + list(V_TIP + (SPAN - V_TIP) * np.sin(np.linspace(0, np.pi / 2, 10))[1:])
    hulls = [Manifold.hull_points(section_pts(a) + section_pts(b)) for a, b in zip(vs, vs[1:])]
    return Manifold.batch_boolean(hulls, OpType.Add)


def hinge_u(v):
    return wing_le(v) + HINGE * wing_chord_lin(v)


def surface_region(vr, gap=0.0):
    v0, v1 = vr[0] - gap, vr[1] + gap
    pts = [(hinge_u(v0) - gap, v0), (200, v0), (200, v1), (hinge_u(v1) - gap, v1)]
    return Manifold.extrude(poly(pts), 20).translate((0, 0, SHELF))


def leg_frame():
    """Bein-Achse und Lage (Montage, rechts)."""
    s = np.radians(SPLAY)
    d = np.array([0.0, np.sin(s), -np.cos(s)])          # nach unten außen
    n = np.array([0.0, np.cos(s), np.sin(s)])           # Plattennormale (außen/oben)
    a = np.radians(DIH)
    zt = WB0 + LEG_Y * np.tan(a)
    top = np.array([LEG_X, LEG_Y, zt])
    return top, d, n


def leg_socket_asm():
    top, d, n = leg_frame()
    ex = np.array([1.0, 0, 0])
    h = (LEG_T + 0.3) / 2
    pts = []
    for t in (-1.0, 3.2):
        c = top - d * t
        for sx in (-1, 1):
            for sn in (-1, 1):
                pts.append(tuple(c + ex * sx * h + n * sn * h))
    return Manifold.hull_points(pts)


def radiator_frame():
    """Kühler unter dem Flügel (Flügelsystem: Unterseite w = 0, hängt nach unten)."""
    r = trapezoid_hull((50.5, 63.5, 17.0, 31.0, -0.011), (52.5, 62.0, 18.2, 29.8, -2.8))
    for k in range(5):
        v = 19.5 + 2.2 * k
        r = r - box(50, 54, v - 0.3, v + 0.3, -3.5, -1.8)
    return r


def wing_parts():
    """Flügel rechts im Flügelsystem (flach, Unterseite w = 0) + Querruder + Landeklappe."""
    w = wing_raw()
    bf = to_frame(body())
    tab = tab_frame()
    w = (w - (bf - tab)) ^ to_frame(box(-10, 200, 0.0, 200, -10, 60))       # hinten unter dem Rumpf stoßen die Flügel mittig zusammen
    w = w - to_frame(box(STAND_X - 2.6, STAND_X + 2.6, -2.6, 2.6, 0, 40))     # Durchgang für den Ständer-Stab
    w = w - to_frame(leg_socket_asm())
    ail = w ^ surface_region(AIL_V)
    flap = w ^ surface_region(FLAP_V)
    w = w - surface_region(AIL_V, 0.15) - surface_region(FLAP_V, 0.15)
    return w, ail, flap


_WP = []


def wings():
    if not _WP:
        _WP.append(wing_parts())
    return _WP[0]


# ---------------------------------------------------------------- Fahrwerk
def leg_local():
    """Fahrwerksbein flach (lokal: x = Flugrichtung-x, y = entlang Bein nach unten, z = Plattenstärke 0..LEG_T)."""
    top, d, n = leg_frame()
    L = leg_length()
    cs = poly([(-1.3, -3.0), (1.3, -3.0), (1.3, L - 3.0), (-1.3, L - 3.0)])        # Zapfen + Federbein
    cs = cs + poly([(-1.6, 5.0), (1.6, 5.0), (1.6, L - 2.0), (-1.6, L - 2.0)])
    cs = cs + CrossSection.circle(3.6, 48).translate((0.0, L))
    cs = cs + poly([(-1.6, L - 4.0), (1.6, L - 4.0), (3.0, L), (-3.0, L)])
    cs = cs - CrossSection.circle(BORE, 48).translate((0.0, L))
    return Manifold.extrude(cs, LEG_T)


def leg_length():
    top, d, n = leg_frame()
    off = LEG_T / 2 + 0.6 + W_W / 2
    # Radmitte so hoch wie der Radius (Rad steht bei Fluglage auf z = 0)
    return (top[2] - n[2] * off - R_W * np.cos(np.radians(SPLAY))) / (-d[2])


def local_to_asm(m):
    """lokal (x, s entlang Bein, t Stärke) -> Montage rechts. t = 0 innen (Radseite)."""
    top, d, n = leg_frame()
    M = [[1, 0, 0, top[0]],
         [0, d[1], n[1], top[1] - n[1] * LEG_T / 2],
         [0, d[2], n[2], top[2] - n[2] * LEG_T / 2]]
    return m.transform(M)


def gear_leg():
    return local_to_asm(leg_local())


def gear_door():
    L = leg_length()
    cs = poly([(-3.4, 2.0), (3.0, 2.0), (2.6, L - 5.5), (-2.6, L - 5.0)]).offset(-0.8, JoinType.Round).offset(0.8, JoinType.Round)
    return local_to_asm(Manifold.extrude(cs, 0.8).translate((0, 0, LEG_T)))


def wheel_pos():
    top, d, n = leg_frame()
    L = leg_length()
    axle_c = top + d * L
    return axle_c, n


def wheel_placed(m_local, z_from_leg):
    """Rotationsteil (lokal Achse z) an die Radachse setzen: z_from_leg = Abstand der lokalen z=0-Fläche von der Bein-Innenseite (nach innen)."""
    c, n = wheel_pos()
    zax = -n                                            # nach innen
    xax = np.array([1.0, 0, 0])
    yax = np.cross(zax, xax)
    o = c - n * (LEG_T / 2) + zax * z_from_leg
    M = [[xax[0], yax[0], zax[0], o[0]], [xax[1], yax[1], zax[1], o[1]], [xax[2], yax[2], zax[2], o[2]]]
    return m_local.transform(M)


def collar():
    c = Manifold.cylinder(COLLAR[1] - COLLAR[0], COLLAR[2], COLLAR[2], 48)
    return c - Manifold.extrude(K.d_profile(K.WHEEL_PRESS), 5).translate((0, 0, -1))


AXLE_L = W_W + 0.6 + LEG_T + 0.3 + (COLLAR[1] - COLLAR[0])


def tailwheel():
    zb = z_bot(TAIL_X)
    zg = (TAIL_X - LEG_X) * np.tan(np.radians(11.0))      # Bodenlinie Rad -> Sporn (Heck unten)
    zw = zg + 3.0
    cs = poly([(TAIL_X - 1.1, zb + 1.6), (TAIL_X + 1.1, zb + 1.6), (TAIL_X + 1.1, zb - 0.3), (TAIL_X + 2.6, zb - 1.5),
               (TAIL_X + 2.6, zw), (TAIL_X - 1.0, zw), (TAIL_X - 1.6, zb - 2.5), (TAIL_X - 1.1, zb - 0.3)])
    cs = cs + CrossSection.circle(3.0, 48).translate((TAIL_X + 1.4, zw))
    cs = cs - CrossSection.circle(1.0, 32).translate((TAIL_X + 1.4, zw))
    return Manifold.extrude(cs, 2.2).rotate((90, 0, 0)).translate((0, 1.1, 0)) - (body() - box(TAIL_X - 1.1, TAIL_X + 1.1, -2, 2, 0, 60))


# ---------------------------------------------------------------- Propeller
def prop():
    """Dreiblatt-Propeller mit Spinner in einem Stück. Lokal: z = 0 Rückseite (Druckbett), z nach vorne.
    Blätter mit Anstellwinkel (Rückseite flach) – Luftzug von vorne dreht ihn."""
    hub = Manifold.cylinder(2.0, 6.6, 6.6, 64)
    sp = Manifold.revolve(poly([(0, 0), (6.6, 0), (6.6, 1.0), (6.3, 3.5), (5.3, 6.0), (3.6, 8.3), (1.6, 9.9), (0, 10.4)]), 64)
    rs = np.linspace(5.0, PROP_R, 22)

    def sec(r):
        c = float(np.interp(r, [5, 8, 14, 21, 23.8, PROP_R], [5.0, 5.6, 6.0, 5.0, 3.6, 1.8]))
        th = min(np.radians(40), np.arctan(7.0 / r))
        le = min(4.2, 0.5 + c * np.tan(th))
        return [(-c / 2, r, 0), (c / 2, r, 0), (c / 2, r, 0.5), (-c / 2, r, le)]
    blade = Manifold.batch_boolean([Manifold.hull_points(sec(a) + sec(b)) for a, b in zip(rs, rs[1:])], OpType.Add)
    p = hub + sp + blade + blade.rotate((0, 0, 120)) + blade.rotate((0, 0, 240))
    hole = Manifold.extrude(K.d_profile(K.WHEEL_PRESS), 6).translate((0, 0, -1))
    cone = Manifold.cylinder(2.2, K.R_AX + 0.1, 0.0, 32).translate((0, 0, 4.99))
    return p - hole - cone


def prop_placed():
    return prop().rotate((0, -90, 0)).translate((PROP_X, 0, ZC))


def shaft():
    return K.axle(SHAFT[1] - SHAFT[0])


# ---------------------------------------------------------------- Kanzel, Ständer
def canopy_half_width(x):
    """halbe Breite der Kanzel-Auflage an Stelle x (vorne verjüngt, wie die Kanzel)."""
    x0, x1, ch, _ = CANOPY
    k = (x - x0) / (x1 - x0)
    return ch * float(np.interp(k, [0, 0.15, 1.0], [0.82, 1.0, 1.0]))


def canopy():
    x0, x1, ch, zc = CANOPY
    xs = np.linspace(x0, x1, 27)
    secs = []
    for x in xs:
        k = (x - x0) / (x1 - x0)
        # vorne und hinten so hoch wie die Rumpfoberkante -> keine Stufe zur Auflage
        h = float(np.interp(k, [0, 0.16, 0.25, 0.7, 1.0], [2.2, 6.6, 7.4, 7.2, 2.3]))
        hb = canopy_half_width(x) - 0.1
        ht = min(hb - 1.0, max(hb - 2.6, 0.5))
        secs.append([(x, -hb, zc), (x, hb, zc), (x, ht, zc + h), (x, -ht, zc + h)])
    c = Manifold.batch_boolean([Manifold.hull_points(a + b) for a, b in zip(secs, secs[1:])], OpType.Add)
    skin = c - c.translate((0, 0, -0.45))
    fr = [box(x - 0.35, x + 0.35, -20, 20, 0, 60) for x in (41.5, 48.5, 55.0, 59.5)]
    return c - (skin ^ Manifold.batch_boolean(fr, OpType.Add))


BALL_Z = DD.BALL_Z
STAND_Z0 = -40.0
STAND_LEN = 27.0 - 0.3 - (STAND_Z0 + BALL_Z + DD.POLE_IN)


def stand_base():
    base = Manifold.extrude(CrossSection.square((112, 64)).translate((-56, -32)).offset(-14, JoinType.Round).offset(14, JoinType.Round), 4.0)
    base = base - Manifold.extrude(CrossSection.square((104, 56)).translate((-52, -28)).offset(-11, JoinType.Round).offset(11, JoinType.Round), 2).translate((0, 0, 3.4))
    base = base + Manifold.cylinder(1.6, 7.0, 5.5, 64).translate((0, 0, 3.0))
    zc = BALL_Z - DD.BALL_R * np.sqrt(0.5)
    base = base + Manifold.cylinder(zc - 4.0 + 0.01, 2.6, 2.6, 48).translate((0, 0, 4.0))
    base = base + Manifold.cylinder(0.6, 2.6, 3.2, 48).translate((0, 0, zc - 0.6 + 0.01))
    base = base + Manifold.sphere(DD.BALL_R, 64).translate((0, 0, BALL_Z))
    base = base + K.text_relief("PRINTER BROTHERS", 5.2, 0, -20.0, 3.39) + K.text_relief("PB ME 109", 5.0, 0, 19.5, 3.39)
    return base


def stand_pole():
    L = STAND_LEN
    return Manifold.batch_hull([box(-1.6, 1.6, -1.6, 1.6, 0, 0.4), box(-2, 2, -2, 2, 0.4, L - 0.4), box(-1.6, 1.6, -1.6, 1.6, L - 0.4, L)])


def on_stand():
    zb = STAND_Z0 + BALL_Z
    return [("D2 Ständer-Fuß", stand_base().translate((STAND_X, 0, STAND_Z0))),
            ("D3 Ständer-Stab", stand_pole().translate((STAND_X, 0, zb + DD.POLE_IN))),
            ("D4 Kugelpfanne", DD.ball_socket().translate((STAND_X, 0, zb))),
            ("D5 Klemmring", DD.clamp_ring().translate((STAND_X, 0, zb + DD.RING_Z)))]


def tilted_on_stand(P, tilt=8.0, roll=0.0):
    piv = (STAND_X, 0.0, STAND_Z0 + BALL_Z)
    rot = lambda m: m.translate((-piv[0], 0, -piv[2])).rotate((roll, tilt, 0)).translate(piv)
    st = dict(on_stand())
    skip = ("C4", "C5", "C6", "C7", "C8")
    return {n: rot(m) for n, m in P.items() if not n.startswith(skip) and not n.startswith("C3 Stellring Rad")}, \
        {n: (m if n.startswith("D2") else rot(m)) for n, m in st.items()}


# ---------------------------------------------------------------- Zusammenbau
def assembled():
    P = {}
    L, R = fuselage_halves()
    P["A1 Rumpf links"], P["A2 Rumpf rechts"] = L, R
    P["A3 Seitenruder"] = rudder()
    s, el = stabilizer()
    P["A4 Höhenleitwerk"] = s
    P["A5 Höhenruder rechts"], P["A5 Höhenruder links"] = el, mirror_y(el)
    P["A6 Ölkühler"] = oil_cooler()
    P["A7 Lader-Lufteinlass"] = supercharger()
    ex = exhaust()
    P["A8 Auspuff rechts"], P["A8 Auspuff links"] = ex, mirror_y(ex)
    P["A10 Antennenmast"] = antenna()
    w, ail, flap = wings()
    rad = radiator_frame()
    for sg, nm in ((1, "rechts"), (-1, "links")):
        P[f"{'B2' if sg > 0 else 'B1'} Flügel {nm}"] = to_asm(w, sg)
        P[f"B3 Querruder {nm}"] = to_asm(ail, sg)
        P[f"B4 Landeklappe {nm}"] = to_asm(flap, sg)
        P[f"B5 Kühler {nm}"] = to_asm(rad, sg)
        f = (lambda m: m) if sg > 0 else mirror_y
        P[f"C4 Fahrwerksbein {nm}"] = f(gear_leg())
        P[f"C5 Fahrwerksklappe {nm}"] = f(gear_door())
        P[f"C6 Rad {nm}"] = f(wheel_placed(K.wheel(R_W, W_W), 0.6))
        P[f"C7 Radachse {nm}"] = f(wheel_placed(K.axle(AXLE_L), -(LEG_T + 0.3 + COLLAR[1] - COLLAR[0]) + 0.0))
        P[f"C3 Stellring Rad {nm}"] = f(wheel_placed(collar(), -(LEG_T + 0.3 + COLLAR[1] - COLLAR[0])))
    P["C1 Propeller"] = prop_placed()
    P["C2 Propellerwelle"] = shaft().rotate((0, 90, 0)).translate((SHAFT[0], 0, ZC))
    P["C3 Stellring Welle"] = collar().rotate((0, 90, 0)).translate((COLLAR[0], 0, ZC))
    P["C8 Spornrad"] = tailwheel()
    P["D1 Kanzel"] = canopy()
    return P


# ---------------------------------------------------------------- Spritzlinge
FLAT_XZ = (-90, 0, 0)
T_LEFT, T_RIGHT = K.T_LEFT, K.T_RIGHT


def kit(kind):
    P = assembled()
    flipz = lambda m: m.rotate((180, 0, 0))
    if kind == "A":
        s, el = stabilizer()
        el_f = el.translate((0, 0, -(STAB_Z + SHELF + 0.1)))
        ex_l = exhaust().rotate((90, 0, 0))                     # Grundplatte (y = yy) nach unten
        parts = [("A1", P["A1 Rumpf links"].transform(T_LEFT)), ("A2", P["A2 Rumpf rechts"].transform(T_RIGHT)),
                 ("A3", rudder().rotate(FLAT_XZ)), ("A4", s), ("A5", el_f), ("A5", mirror_y(el_f)),
                 ("A6", flipz(oil_cooler())), ("A7", supercharger().rotate((-90, 0, 0))),
                 ("A8", ex_l), ("A8", mirror_y(ex_l)), ("A10", antenna().rotate(FLAT_XZ))]
        parts += [("A9", K.dowel(6.0).rotate((90, 0, 0))) for _ in range(len(DOWELS))]
    elif kind == "B":
        w, ail, flap = wings()
        rad = flipz(radiator_frame())
        parts = [("B1", mirror_y(w)), ("B2", w), ("B3", ail), ("B3", mirror_y(ail)), ("B4", flap), ("B4", mirror_y(flap)),
                 ("B5", rad), ("B5", mirror_y(rad))]
    elif kind == "C":
        lg = leg_local()
        door = Manifold.extrude(poly([(-3.4, 2.0), (3.0, 2.0), (2.6, leg_length() - 5.5), (-2.6, leg_length() - 5.0)])
                                .offset(-0.8, JoinType.Round).offset(0.8, JoinType.Round), 0.8)
        parts = [("C1", prop()), ("C2", shaft().rotate((0, 90, 0)).rotate((90, 0, 0)))]
        parts += [("C3", collar()) for _ in range(3)]
        parts += [("C4", lg), ("C4", mirror_y(lg)), ("C5", door), ("C5", mirror_y(door)),
                  ("C6", K.wheel(R_W, W_W)), ("C6", K.wheel(R_W, W_W)),
                  ("C7", K.axle(AXLE_L).rotate((0, 90, 0)).rotate((90, 0, 0))), ("C7", K.axle(AXLE_L).rotate((0, 90, 0)).rotate((90, 0, 0))),
                  ("C8", tailwheel().rotate(FLAT_XZ))]
    else:
        parts = [("D1", canopy()), ("D2", stand_base()), ("D3", stand_pole().rotate((0, 90, 0))),
                 ("D4", DD.ball_socket().rotate((180, 0, 0))), ("D5", DD.clamp_ring())]
    return parts


LABELS = {"A": "A  RUMPF", "B": "B  FLÜGEL", "C": "C  PROPELLER", "D": "D  KANZEL"}
SPRUE_TAGS = {}


# schlanker Spritzling: dünnerer Rahmen/Läufer, kleinere Nummernschilder -> weniger Material, kürzere Druckzeit
STYLE = dict(BAR=2.0, BH=1.6, RUN_R=1.0, TAG_R=4.0, TAG_TXT=3.6, TAG_TXT3=3.0, TAG_H=0.6, LABEL=(40.0, 7.5, 3.8),
             TXT_BOLD=True, TXT_GROW=0.2)   # Schriftstriche ca. 0,9 mm = 2 Düsenbahnen, sonst verschluckt der Slicer sie


def build_sprue(kind):
    with K.sprue_style(**STYLE):
        return _build_sprue(kind)


def _build_sprue(kind):
    W = 170.0
    b = K.BAR / 2
    placed, runners, used_h = K.pack(kit(kind), W, 176.0, gap=4.0, bar=K.BAR)
    H = used_h + K.BAR + K.LABEL[1] + 3.0
    if runners:
        y_r = runners[0][0][1]
        row = sorted((m.bounding_box() for m, _ in placed if m.bounding_box()[4] < y_r), key=lambda bb: bb[0])
        for b0, b1 in zip(row, row[1:]):
            if b1[0] - b0[3] > 10.0:
                x = (b0[3] + b1[0]) / 2
                runners.append(((x, b), (x, y_r)))
    from shapely.geometry import LineString
    allfp = [K.footprint(m) for m, _ in placed]
    ys = sorted([b, H - b] + [r[0][1] for r in runners if r[0][1] == r[1][1]])
    for (m, nr), fp in zip(placed, allfp):
        lines = [LineString(r) for r in runners] + [LineString([(b, b), (W - b, b), (W - b, H - b), (b, H - b), (b, b)])]
        if min(fp.distance(ln) for ln in lines) <= 24:
            continue
        bb = m.bounding_box()
        y0 = max(y for y in ys if y < bb[1]); y1 = min(y for y in ys if y > bb[4])
        for x in (bb[0] - 2.0, bb[3] + 2.0):
            ln = LineString([(x, y0), (x, y1)])
            if all(o.distance(ln) > 1.5 for o in allfp):
                runners.append(((x, y0), (x, y1))); break
    grid, gates, tags = K.sprue(placed, W, H, runners, LABELS[kind])
    grid = grid + DD.extra_tags(placed, W, H, runners, tags)
    SPRUE_TAGS[kind] = tags
    allp = Manifold.batch_boolean([m for m, _ in placed], OpType.Add)
    touch = (allp ^ grid).volume()
    plate = Manifold.batch_boolean([allp, grid, gates], OpType.Add)
    comps = [c for c in plate.decompose() if c.volume() > 0.01]
    return Manifold.batch_boolean(comps, OpType.Add), placed, touch, W, H


def assembly_check(P):
    names = list(P)
    worst = []
    for i, a in enumerate(names):
        for b in names[i + 1:]:
            v = (P[a] ^ P[b]).volume()
            if v > 0.5:
                worst.append((v, a, b))
    for v, a, b in sorted(worst, reverse=True)[:15]:
        print(f"  !! {a} ∩ {b}: {v:.1f} mm³")
    if not worst:
        print("  keine Überschneidungen (> 0.5 mm³)")
    allm = Manifold.batch_boolean(list(P.values()), OpType.Add)
    print("  Bauteile-Gruppen (berühren sich):", len(allm.decompose()))
    st = dict(on_stand())
    print(f"  Ständer-Stab ∩ Modell: {(st['D3 Ständer-Stab'] ^ allm).volume():.2f} mm³, Stablänge {STAND_LEN:.1f}")
    return not worst


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    print("== Zusammenbau ==")
    P = assembled()
    assembly_check(P)
    allm = Manifold.batch_boolean(list(P.values()), OpType.Add)
    bb = allm.bounding_box()
    print(f"  Maße: Länge {bb[3] - bb[0]:.1f}, Spannweite {bb[4] - bb[1]:.1f}, Höhe {bb[5] - bb[2]:.1f} mm")
    total = 0
    for kind, nm in (("A", "rumpf"), ("B", "fluegel"), ("C", "propeller-fahrwerk"), ("D", "kanzel-staender")):
        plate, placed, touch, W, H = build_sprue(kind)
        total += len(placed)
        tm = to_tm(plate)
        name = f"{NAME}_spritzling-{kind}_{nm}"
        print(f"== Spritzling {kind}: {len(placed)} Teile, Rahmen {W:.0f} x {H:.0f} mm ==")
        print(f"  Teile berühren Rahmen/Schilder: {touch:.3f} mm³ | ein zusammenhängender Druck: {len(plate.decompose()) == 1}")
        check(tm, name, (180, 180, 180))
        tm.export(OUT / f"{name}.stl")
    print("Teile gesamt:", total)


if __name__ == "__main__":
    main()
