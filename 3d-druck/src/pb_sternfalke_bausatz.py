"""Printer Brothers „Sternfalke“ – Raumjäger-Modellbausatz (eigenes Design) zum Heraustrennen und Kleben.

Schwerer Raumjäger, ca. 16 cm lang, 18 cm Spannweite, 4 Spritzlinge, ~50 Teile ohne Fitzelteile:
  A Rumpf:        Rumpfhälften, Bodenplatte, Nase, Rückenfinne, Heckplatte, Canards, Passstifte
  B Flügel:       Flügel links/rechts, Waffenkapseln (geteilt, umschließen die Flügelspitze), Laserkanonen,
                  Raketenwerfer, Panzerplatten
  C Triebwerke:   Gondeln (geteilt, umschließen den Flügel), Ansaugringe, Lüfterräder, Düsen, Düsenkegel,
                  Kühlmanschetten, Triebwerksfinnen
  D Details:      Cockpit-Kanzel, Landebeine, Ständer mit Kugelgelenk
Aufruf:  python3 3d-druck/src/pb_sternfalke_bausatz.py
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
OUT = ROOT / "3d-druck/sternfalke-bausatz"
NAME = "pb-sternfalke-bausatz"

# ---------------------------------------------------------------- Hauptmaße (x Nase->Heck, y Spannweite, z hoch; Boden z=0 auf den Landebeinen)
FUS = [  # x, halbe Breite, z unten, z oben
    (12, 6.5, 17.0, 24.5), (22, 9.5, 15.0, 27.0), (34, 12.0, 14.0, 30.0), (50, 13.5, 14.0, 32.0),
    (66, 15.0, 14.0, 31.5), (85, 16.2, 14.0, 30.5), (110, 17.0, 14.0, 30.0), (130, 16.0, 14.0, 29.0),
    (148, 14.0, 14.5, 28.0)]
EXPO = 5.0
ZW = 20.0                       # Flügel-Mittelebene
WT = 3.0                        # Flügelstärke
WB, WTOP = ZW - WT / 2, ZW + WT / 2
CL = 0.15                       # Spiel Steckverbindungen
POCKET_XY, POCKET_Z = 0.2, 0.4  # Flügeltasche in Kapsel-/Gondel-Unterteil: Spiel seitlich / nach unten
BELLY = (20.0, 140.0, 1.6)      # Bodenplatte x0, x1, Stärke
Z_BELLY = 14.0 - BELLY[2]       # Unterkante Bodenplatte
NAC_Y, NAC_R, NAC_X = 36.0, 11.0, (72.0, 128.0)      # Triebwerksgondel
POD_Y, POD_R, POD_X = 83.0, 5.0, (90.0, 134.0)      # Waffenkapsel
CANOPY = (32.0, 62.0, 8.5, 28.8)                     # x0, x1, halbe Breite, Auflage-z (knapp unter dem Rücken)
FIN_T = 2.2
LEG_T = 2.4
STAND_X = 92.0


def interp(i, x):
    return float(np.interp(x, [s[0] for s in FUS], [s[i] for s in FUS]))


def z_top(x, y=0.0):
    hw, zb, zt = interp(1, x), interp(2, x), interp(3, x)
    hh, zc = (zt - zb) / 2, (zt + zb) / 2
    return zc + hh * (1 - min(abs(y) / hw, 1.0) ** EXPO) ** (1 / EXPO)


def plate_xz(pts, y0, t):
    return Manifold.extrude(poly(pts), t).rotate((90, 0, 0)).translate((0, y0 + t, 0))


def cyl_x(r, x0, x1, y, z, seg=64):
    return Manifold.cylinder(x1 - x0, r, r, seg).rotate((0, 90, 0)).translate((x0, y, z))


def revolve_x(prof, x0, y, z, seg=96):
    """Rotationskörper um eine Achse parallel x: prof = [(r, dx)], dx ab x0."""
    return Manifold.revolve(poly(prof), seg).rotate((0, 90, 0)).translate((x0, y, z))


_BODY = []


def body():
    if not _BODY:
        st = [(x, 0.0, interp(1, x), interp(2, x), interp(3, x)) for x in np.linspace(12, 148, 70)]
        _BODY.append(K.loft(st, n=64, expo=EXPO))
    return _BODY[0]


# ---------------------------------------------------------------- Flügel (rechts, links = gespiegelt)
WING_PTS = [(78, 7.8), (118, 7.8), (118, 15), (122, 15), (118, 80), (116, 80), (116, 87.6), (102, 87.6),
            (102, 80), (100, 80), (74, 15), (78, 15)]
WING_TAB = (78.0, 118.0, 7.8)     # Wurzel-Lasche x0, x1, y innen


def wing_plan(off=0.0):
    cs = poly(WING_PTS)
    return cs.offset(off, JoinType.Miter) if off else cs


def wing_right():
    w = Manifold.extrude(wing_plan(), WT).translate((0, 0, WB))
    tab = box(WING_TAB[0], WING_TAB[1], WING_TAB[2] - 1, 30, WB - 1, WTOP + 1)
    w = w - (body() - tab)                                   # schmiegt sich an den Rumpf, nur die Lasche steckt drin
    # Gravierte Plattenfugen oben (0.4 tief)
    skin = w - w.translate((0, 0, -0.4))
    lines = [box(60, 130, y - 0.3, y + 0.3, 0, 40) for y in (20.0, 50.0, 76.0)]
    lines.append(Manifold.extrude(poly([(80, 15), (106, 80), (106.6, 80), (80.6, 15)]), 40))
    w = w - (skin ^ Manifold.batch_boolean(lines, OpType.Add))
    # Aussparungen für Ansaugöffnung / Düse der Gondel
    w = w - cyl_x(8.7, NAC_X[0] - 1, NAC_X[0] + 3.3, NAC_Y, ZW) - cyl_x(7.7, NAC_X[1] - 5.3, NAC_X[1] + 1, NAC_Y, ZW)
    return w


def mirror_y(m):
    return m.mirror((0, 1, 0))


# ---------------------------------------------------------------- Rumpf
NOSE_X = 12.0
DOWELS = [(20, 21.5), (44, 20.0), (68, 22.0), (100, 26.5), (124, 21.5), (142, 21.5)]
LEGS = [(28.0, 0.0), (108.0, 10.0), (108.0, -10.0)]          # Landebeine (x, y)
CAN_TAB = (21.0, 31.0, 4.0)                                    # Canard-Lasche
FIN_SLOT = (88.0, 136.0)
NAC_FIN = (112.0, 126.0)


def diamond_z(x, y, r, z0, z1):
    """Senkrechtes Loch mit Rauten-Querschnitt (|dx| + |dy| <= r): liegt die Rumpfhälfte auf der Teilungsfläche,
    hat das Loch ein 45°-Dach statt einer flachen Decke -> keine Stützen."""
    return Manifold.extrude(poly([(x + r, y), (x, y + r), (x - r, y), (x, y - r)]), z1 - z0).translate((0, 0, z0))


def roof_socket(x, y, half, z0, z1):
    """Vierkantloch mit 45°-Dach auf der von der Teilungsfläche abgewandten Seite."""
    sg = 1 if y >= 0 else -1
    pts = [(x - half, y - sg * half), (x + half, y - sg * half), (x + half, y + sg * half), (x, y + sg * 2 * half), (x - half, y + sg * half)]
    if sg < 0:
        pts = pts[::-1]
    return Manifold.extrude(poly(pts), z1 - z0).translate((0, 0, z0))


FIN_PINS = (100.0, 124.0)       # Finne steckt mit 2 Vierkantzapfen im Rücken
FIN_PIN = 0.9


def leg_socket(x, y, z0, z1):
    return box(x - LEG_T / 2 - CL, x + LEG_T / 2 + CL, y - LEG_T / 2 - CL, y + LEG_T / 2 + CL, z0, z1)


def fuselage_full():
    b = body()
    cuts = []
    # Flügel- und Canard-Schlitze (Lasche + Spiel)
    for sg in (-1, 1):
        cuts.append(box(WING_TAB[0] - CL, WING_TAB[1] + CL, *sorted((sg * (WING_TAB[2] - CL), sg * 40)), WB - CL, WTOP + CL))
        cuts.append(box(CAN_TAB[0] - CL, CAN_TAB[1] + CL, *sorted((sg * (CAN_TAB[2] - CL), sg * 30)), ZW - 1 - CL, ZW + 1 + CL))
    # Bodenplatte: Rumpf unten eben bei z = 14 (ist er schon), Zapfenlöcher + Beine + Ständer
    for x in (40.0, 124.0):
        cuts.append(diamond_z(x, 0.0, 1.65, 13.9, 16.3))
    # Löcher, die die Teilungsfläche schneiden, als Raute bzw. mit 45°-Dach (Druck ohne Stützen);
    # die genaue Führung übernimmt die Bodenplatte A3 mit ihren Vierkantlöchern
    lh = LEG_T / 2 + CL
    for x, y in LEGS:
        cuts.append(diamond_z(x, y, 2 * lh, 13.0, 17.0) if y == 0 else roof_socket(x, y, lh, 13.0, 17.0))
    cuts.append(diamond_z(STAND_X, 0.0, 2 * 2.15 + 0.1, 13.0, 24.0))
    cuts.append(diamond_z(0.0, 0.0, 1.65, 0.0, 3.4).rotate((0, 90, 0)).translate((NOSE_X - 0.1, 0, 20.8)))   # Nasen-Passstift (Raute)
    # Kanzel-Auflage, Rückenfinne, Passstifte
    x0, x1, ch, zc = CANOPY
    # Kanzel-Auflage: Umriss folgt der Kanzel (spitz-oval), Wände 45° nach außen -> kein Überhang beim Liegend-Druck
    secs = []
    for x in np.linspace(x0, x1, 25):
        hb = canopy_half_width(x) + 0.25
        secs.append([(x, sg * w, z) for sg in (-1, 1) for w, z in ((hb, zc), (hb + 20, zc + 20))])
    ends = [secs[0] + [(x0 - 20, 0, zc + 20)], secs[-1] + [(x1 + 20, 0, zc + 20)]]     # Enden ebenfalls 45° auslaufen lassen
    cuts.append(Manifold.batch_boolean([Manifold.hull_points(a + b) for a, b in zip(secs, secs[1:])]
                                       + [Manifold.hull_points(e) for e in ends], OpType.Add))
    for x in FIN_PINS:
        cuts.append(diamond_z(x, 0.0, 2 * (FIN_PIN + CL), z_top(x) - 3.4, 60))
    for x, z in DOWELS:
        cuts.append(K.cyl_y(K.DOWEL_HOLE, 6.2, x, z))
    return b - Manifold.batch_boolean(cuts, OpType.Add)


def fuselage_halves():
    f = fuselage_full()
    return f ^ box(0, 160, -40, 0, -10, 70), f ^ box(0, 160, 0, 40, -10, 70)


def nose():
    st = []
    for x in np.linspace(0, NOSE_X - 0.03, 14):
        k = x / NOSE_X
        hw = 1.6 + (6.5 - 1.6) * k ** 0.7
        zb = 19.6 + (17.0 - 19.6) * k ** 0.8
        zt = 21.4 + (24.5 - 21.4) * k ** 0.7
        st.append((x, 0.0, hw, zb, zt))
    # Loch für einen Passstift A8 (statt angedrucktem Zapfen: Nase steht flach auf der Rückseite)
    return K.loft(st, n=56, expo=3.5) - Manifold.cylinder(3.4, K.DOWEL_HOLE, K.DOWEL_HOLE, 24).rotate((0, 90, 0)).translate((NOSE_X - 3.3, 0, 20.8))


def belly():
    xs = np.linspace(BELLY[0], BELLY[1], 30)
    pts = [(x, interp(1, x) - 2.2) for x in xs]
    pl = poly(pts + [(x, -y) for x, y in reversed(pts)]).offset(-1, JoinType.Round).offset(1, JoinType.Round)
    b = Manifold.extrude(pl, BELLY[2]).translate((0, 0, Z_BELLY))
    for x in (40.0, 124.0):
        b = b + Manifold.cylinder(2.2, 1.0, 1.0, 32).translate((x, 0, 14.0 - 0.01))
    for x, y in LEGS:
        b = b - leg_socket(x, y, Z_BELLY - 1, 15)
    b = b - box(STAND_X - 2.15, STAND_X + 2.15, -2.15, 2.15, Z_BELLY - 1, 15)
    # Plattenfugen unten
    for x in (50.0, 80.0, 115.0):
        b = b - box(x - 0.3, x + 0.3, -20, 20, Z_BELLY - 0.1, Z_BELLY + 0.4)
    return b


def fin():
    zb = 26.0
    pts = [(FIN_SLOT[0], zb), (FIN_SLOT[1], zb), (FIN_SLOT[1], z_top(FIN_SLOT[1]) - 0.3), (139.5, 31.0), (133.5, 46.5),
           (126.0, 47.0), (103.0, 31.6), (FIN_SLOT[0], z_top(FIN_SLOT[0]) + 0.6)]
    f = plate_xz(pts, -FIN_T / 2, FIN_T)
    for x in (112.0, 122.0):
        f = f - box(x - 0.3, x + 0.3, FIN_T / 2 - 0.4, 5, 32, 60)          # Fugen (eine Seite)
    f = f - box(0, 200, -5, 5, -10, 0) - body()                       # Unterkante folgt dem Rücken
    for x in FIN_PINS:
        f = f + box(x - FIN_PIN, x + FIN_PIN, -FIN_T / 2, FIN_T / 2, z_top(x) - 3.0, z_top(x) + 0.5)
    return f


def tail_plate():
    """Heckplatte mit 3 Düsenringen (klebt auf der Rumpf-Rückseite)."""
    hw, zb, zt = interp(1, 148), interp(2, 148), interp(3, 148)
    t = np.linspace(0, 2 * np.pi, 64, endpoint=False)
    c, s = np.cos(t), np.sin(t)
    ex = 2 / EXPO
    pts = [((hw - 1.0) * np.sign(a) * abs(a) ** ex, (zt + zb) / 2 + ((zt - zb) / 2 - 1.0) * np.sign(b) * abs(b) ** ex) for a, b in zip(c, s)]
    p = Manifold.extrude(poly(pts), 2.0)                                     # Profil (y, z), Stärke nach "x"
    for yy in (-7.0, 0.0, 7.0):
        ring = Manifold.cylinder(2.2, 3.0, 3.0, 48) - Manifold.cylinder(3, 1.9, 1.9, 48).translate((0, 0, -0.5))
        p = p + ring.translate((yy, (zt + zb) / 2, 1.99))
    return p     # flach: z = 0 Rückseite (an den Rumpf), Ringe oben


def _tail_placed():
    # flach: (u=y, v=z, w=Stärke) -> Montage: x = 148 + w, y = u, z = v
    return tail_plate().transform([[0, 0, 1, 148.0], [1, 0, 0, 0], [0, 1, 0, 0]])


def canard_right():
    pts = [(CAN_TAB[0], CAN_TAB[2]), (CAN_TAB[1], CAN_TAB[2]), (CAN_TAB[1], 9.5), (33.0, 9.5), (32.0, 23.0), (28.5, 24.0), (18.0, 9.5),
           (CAN_TAB[0], 9.5)]
    c = Manifold.extrude(poly(pts), 2.0).translate((0, 0, ZW - 1))
    tab = box(CAN_TAB[0], CAN_TAB[1], CAN_TAB[2] - 1, 30, 0, 40)
    return c - (body() - tab)


# ---------------------------------------------------------------- Waffenkapsel, Gondel (oben/unten geteilt, umschließen den Flügel)
SQ2 = 2 ** 0.5


def keel(b, x0, x1, y, R):
    """Rundkörper (Achse parallel x bei z = ZW) bekommt unten einen 45°-Kiel mit 2 mm flacher Kante:
    so liegt das Unterteil beim Druck auf dem Kiel und braucht keine Stützen."""
    zk = ZW - R * SQ2
    return Manifold.hull(b + box(x0, x1, y - 0.01, y + 0.01, zk, zk + 0.01)) ^ box(-100, 300, -200, 200, zk + 1.0, 100)


def teardrop_x(r, x0, x1, y, z):
    """Bohrung parallel x mit 45°-Spitze nach oben (Decke ohne Überhang)."""
    return Manifold.hull(cyl_x(r, x0, x1, y, z) + box(x0, x1, y - 0.01, y + 0.01, z + r * SQ2 - 0.01, z + r * SQ2))


def pod_body():
    prof = [(0, 0), (1.8, 0), (POD_R, 7.0), (POD_R, 37.0), (3.6, POD_X[1] - POD_X[0]), (0, POD_X[1] - POD_X[0])]
    b = keel(revolve_x(prof, POD_X[0], POD_Y, ZW), POD_X[0] + 0.5, POD_X[1] - 0.5, POD_Y, POD_R)
    b = b - teardrop_x(1.65 + 0.05, POD_X[0] - 1, POD_X[0] + 8, POD_Y, ZW)      # Laserkanone
    for x in (104.0, 118.0):
        b = b - (revolve_x([(POD_R - 0.4, 0), (POD_R + 1, 0), (POD_R + 1, 0.6), (POD_R - 0.4, 0.6)], x, POD_Y, ZW))
    return b


def split_shell(bodym, reg_y):
    """Ober-/Unterteil: Trennung an der Flügel-Oberseite; das Unterteil hat die Tasche für den Flügel (+Spiel)."""
    # Tasche 0.4 mm tiefer als der Flügel (gedruckte Flügel fallen eher dicker aus, Taschenboden eher flacher):
    # so liegt das Oberteil sicher direkt auf dem Unterteil auf – kein Spalt. Boden zeigt beim Druck nach oben -> keine Stützen.
    pocket = Manifold.extrude(wing_plan(POCKET_XY), WT + POCKET_Z + 1).translate((0, 0, WB - POCKET_Z)) ^ box(0, 200, reg_y[0], reg_y[1], -10, 60)
    top = bodym ^ box(0, 200, -100, 100, WTOP, 80)
    bot = (bodym ^ box(0, 200, -100, 100, -10, WTOP)) - pocket
    return top, bot


def pod_halves():
    return split_shell(pod_body(), (POD_Y - 10, POD_Y + 10))


def nacelle_body():
    L = NAC_X[1] - NAC_X[0]
    prof = [(0, 0), (NAC_R - 1.2, 0), (NAC_R, 1.2), (NAC_R, L - 1.2), (NAC_R - 1.2, L), (0, L)]
    b = keel(revolve_x(prof, NAC_X[0], NAC_Y, ZW), NAC_X[0] + 1.2, NAC_X[1] - 1.2, NAC_Y, NAC_R)
    b = b - teardrop_x(8.6, NAC_X[0] - 1, NAC_X[0] + 3.0, NAC_Y, ZW)          # Ansaugöffnung (Lüfterrad)
    b = b - teardrop_x(7.6, NAC_X[1] - 5.0, NAC_X[1] + 1, NAC_Y, ZW)          # Düsenbohrung
    for x in (86.0, 100.0):                                                  # Ringfugen
        b = b - revolve_x([(NAC_R - 0.4, 0), (NAC_R + 1, 0), (NAC_R + 1, 0.6), (NAC_R - 0.4, 0.6)], x, NAC_Y, ZW)
    b = b - box(NAC_FIN[0] - CL, NAC_FIN[1] + CL, NAC_Y - FIN_T / 2 - CL, NAC_Y + FIN_T / 2 + CL, ZW + NAC_R - 3.0, 60)   # Finnen-Schlitz
    return b


def nacelle_halves():
    return split_shell(nacelle_body(), (NAC_Y - 15, NAC_Y + 15))


def intake_ring():
    return revolve_x([(8.6, 0), (10.4, 0), (NAC_R, 4.2), (NAC_R, 5.0), (8.7, 5.0), (9.6, 2.4)], NAC_X[0] - 5.0, 0, 0)


def fan():
    d = Manifold.cylinder(1.4, 8.4, 8.4, 64)
    for k in range(12):
        d = d - box(1.2, 9, -0.35, 0.35, 0.9, 2).rotate((0, 0, 30 * k + 8)).rotate((0, 0, 0))
    d = d + Manifold.sphere(3.0, 48).scale((1, 1, 0.9)).translate((0, 0, 1.4)) ^ box(-5, 5, -5, 5, 1.39, 5)
    return d   # Rückseite z=0 (klebt am Grund der Ansaugöffnung)


def nozzle():
    # gedruckt kopfüber (Mündung unten): innen 45°-Übergang, Rillen als V -> keine Überhänge
    prof = [(7.45, 0), (7.45, 5.0), (NAC_R - 0.6, 5.0), (NAC_R - 0.6, 6.0), (9.6, 13.0), (8.4, 13.0), (7.0, 6.0), (6.3, 5.3), (6.3, 0)]
    n = Manifold.revolve(poly(prof), 96)
    for k in range(3):
        z = 7.5 + 1.6 * k
        rs = NAC_R - 0.6 - (z + 0.25 - 6) * (NAC_R - 0.6 - 9.6) / 7.0
        n = n - Manifold.revolve(poly([(rs - 0.4, z + 0.25), (14, z - 0.15 - (14 - rs)), (14, z + 0.65 + (14 - rs))]), 96)
    return n   # z = 0 steckt 5 mm in der Gondel


def nozzle_cone():
    return Manifold.revolve(poly([(0, 0), (5.2, 0), (5.2, 1.0), (1.6, 15.0), (0, 15.0)]), 64)


def keel_prism(r, h, z0=0.0):
    """Querschnitt der Gondel mit Kiel (lokal: Kiel zeigt nach +x, wird beim Einbau zu -z), Länge h in z."""
    m = Manifold.hull(Manifold.cylinder(h, r, r, 96) + box(r * SQ2 - 0.01, r * SQ2, -0.01, 0.01, 0, h))
    return (m ^ box(-50, r * SQ2 - 1.0 - (r - NAC_R), -50, 50, -1, h + 1)).translate((0, 0, z0))


def collar():
    # Ring mit Kiel-Ausbuchtung, passt über die Gondel mit Kiel
    c = keel_prism(NAC_R + 1.4, 4.0) - keel_prism(NAC_R + 0.12, 6.0, -1.0)
    for k in range(8):
        c = c - box(NAC_R + 0.9, 14, -0.4, 0.4, -1, 5).rotate((0, 0, 45 * k))
    return c


def nac_fin():
    zb = ZW + NAC_R - 3.0
    pts = [(NAC_FIN[0], zb), (NAC_FIN[1], zb), (NAC_FIN[1], ZW + NAC_R - 0.2), (131.0, ZW + NAC_R + 0.5), (128.0, 42.5),
           (123.0, 42.5), (114.0, ZW + NAC_R + 0.4), (NAC_FIN[0], ZW + NAC_R - 0.2)]
    f = plate_xz(pts, -FIN_T / 2, FIN_T)
    return f - collar().rotate((0, 90, 0)).translate((123.3, 0, ZW)) - Manifold.cylinder(4.2, NAC_R + 1.5, NAC_R + 1.5, 96).rotate((0, 90, 0)).translate((123.2, 0, ZW))


def missile_pod():
    m = box(0, 22, -5, 5, 0, 4.5)
    m = Manifold.batch_hull([m, box(-3, 0, -4, 4, 0.8, 3.7)])
    for y in (-2.4, 2.4):
        for z in (1.4, 3.1):
            m = m - cyl_x(0.75, -4, 6, y, z, 24)
    return m      # Oberseite z = 4.5 klebt unter dem Flügel


def armor():
    a = box(0, 18, 0, 20, 0, 1.2)
    for y in (4.0, 8.0, 12.0, 16.0):
        a = a + box(2, 16, y - 0.5, y + 0.5, 1.19, 1.8)
    return a


def laser():
    rod = Manifold.extrude(CrossSection.circle(1.5, 32) ^ CrossSection.square((4, 2.7)).translate((-2, -1.2)), 34.0)
    muz = Manifold.extrude(CrossSection.circle(2.2, 32) ^ CrossSection.square((5, 3.4)).translate((-2.5, -1.2)), 4.0)
    return rod + muz.translate((0, 0, 0)) + muz.translate((0, 0, 14))        # z = 0 Mündung, z = 34 steckt 8 mm in der Kapsel


# ---------------------------------------------------------------- Kanzel, Landebeine, Ständer
def canopy_half_width(x):
    """halbe Breite der Kanzel an der Auflage (Stelle x)."""
    x0, x1, ch, _ = CANOPY
    k = min(max((x - x0) / (x1 - x0), 0.0), 1.0)
    return (ch - 0.25) * min(1, (k / 0.35) ** 0.6, ((1 - k) / 0.2) ** 0.7) + 0.05


def canopy():
    x0, x1, ch, zc = CANOPY
    st = []
    for x in np.linspace(x0, x1, 24):
        k = (x - x0) / (x1 - x0)
        hw = canopy_half_width(x)
        h = 8.0 * min(1, (k / 0.45) ** 0.8, ((1 - k) / 0.35) ** 0.9) + 0.4
        st.append((x, 0.0, hw, zc - h, zc + h))
    c = K.loft(st, n=56, expo=2.6) ^ box(x0 - 1, x1 + 1, -20, 20, zc, 60)
    skin = c - c.translate((0, 0, -0.45))
    fr = [box(x - 0.35, x + 0.35, -20, 20, 0, 60) for x in (41.0, 50.0)] + [box(0, 100, -0.35, 0.35, 0, 60)]
    return c - (skin ^ Manifold.batch_boolean(fr, OpType.Add))


def leg(x, y):
    zt = Z_BELLY
    pins = box(x - LEG_T / 2, x + LEG_T / 2, y - LEG_T / 2, y + LEG_T / 2, zt - 0.05, 16.8)
    pts = [(x - 2.4, zt), (x + 2.4, zt), (x + 1.8, 3.0), (x + 6.0, 1.6), (x + 6.0, 0), (x - 6.0, 0), (x - 6.0, 1.6), (x - 1.8, 3.0)]
    return plate_xz(pts, y - LEG_T / 2, LEG_T) + pins


BALL_Z = DD.BALL_Z
STAND_Z0 = -44.0
STAND_LEN = 24.0 - 0.3 - (STAND_Z0 + BALL_Z + DD.POLE_IN)


def stand_base():
    base = Manifold.extrude(CrossSection.square((112, 64)).translate((-56, -32)).offset(-14, JoinType.Round).offset(14, JoinType.Round), 4.0)
    base = base - Manifold.extrude(CrossSection.square((104, 56)).translate((-52, -28)).offset(-11, JoinType.Round).offset(11, JoinType.Round), 2).translate((0, 0, 3.4))
    base = base + Manifold.cylinder(1.6, 7.0, 5.5, 64).translate((0, 0, 3.0))
    zc = BALL_Z - DD.BALL_R * np.sqrt(0.5)
    base = base + Manifold.cylinder(zc - 4.0 + 0.01, 2.6, 2.6, 48).translate((0, 0, 4.0))
    base = base + Manifold.cylinder(0.6, 2.6, 3.2, 48).translate((0, 0, zc - 0.6 + 0.01))
    base = base + Manifold.sphere(DD.BALL_R, 64).translate((0, 0, BALL_Z))
    base = base + K.text_relief("PRINTER BROTHERS", 5.2, 0, -20.0, 3.39) + K.text_relief("PB STERNFALKE", 5.0, 0, 19.5, 3.39)
    return base


def stand_pole():
    L = STAND_LEN
    return Manifold.batch_hull([box(-1.6, 1.6, -1.6, 1.6, 0, 0.4), box(-2, 2, -2, 2, 0.4, L - 0.4), box(-1.6, 1.6, -1.6, 1.6, L - 0.4, L)])


def on_stand():
    zb = STAND_Z0 + BALL_Z
    return [("D4 Ständer-Fuß", stand_base().translate((STAND_X, 0, STAND_Z0))),
            ("D5 Ständer-Stab", stand_pole().translate((STAND_X, 0, zb + DD.POLE_IN))),
            ("D6 Kugelpfanne", DD.ball_socket().translate((STAND_X, 0, zb))),
            ("D7 Klemmring", DD.clamp_ring().translate((STAND_X, 0, zb + DD.RING_Z)))]


def tilted_on_stand(P, tilt=10.0, roll=0.0):
    piv = (STAND_X, 0.0, STAND_Z0 + BALL_Z)
    rot = lambda m: m.translate((-piv[0], 0, -piv[2])).rotate((roll, tilt, 0)).translate(piv)
    st = dict(on_stand())
    return {n: rot(m) for n, m in P.items() if not n.startswith(("D2", "D3"))}, \
        {n: (m if n.startswith("D4") else rot(m)) for n, m in st.items()}


# ---------------------------------------------------------------- Zusammenbau
def assembled():
    P = {}
    L, R = fuselage_halves()
    P["A1 Rumpf links"], P["A2 Rumpf rechts"] = L, R
    P["A3 Bodenplatte"] = belly()
    P["A4 Nase"] = nose()
    P["A5 Rückenfinne"] = fin()
    P["A6 Heckplatte"] = _tail_placed()
    cr = canard_right()
    P["A7 Canard rechts"], P["A7 Canard links"] = cr, mirror_y(cr)
    wr = wing_right()
    P["B1 Flügel links"], P["B2 Flügel rechts"] = mirror_y(wr), wr
    pt, pb = pod_halves()
    nt, nb = nacelle_halves()
    for sg, nm in ((1, "rechts"), (-1, "links")):
        f = (lambda m: m) if sg > 0 else mirror_y
        P[f"B3 Kapsel oben {nm}"], P[f"B4 Kapsel unten {nm}"] = f(pt), f(pb)
        P[f"B5 Raketenwerfer {nm}"] = f(missile_pod().translate((95.0, 62.0, WB - 4.5)))
        P[f"B6 Laserkanone {nm}"] = f(laser().rotate((0, 90, 0)).translate((POD_X[0] - 26.0, POD_Y, ZW)))
        P[f"B7 Panzerplatte {nm}"] = f(armor().translate((98.0, 52.0, WTOP)))
        P[f"C1 Gondel oben {nm}"], P[f"C2 Gondel unten {nm}"] = f(nt), f(nb)
        P[f"C3 Ansaugring {nm}"] = f(intake_ring().translate((0, NAC_Y, ZW)))
        P[f"C4 Lüfterrad {nm}"] = f(fan().rotate((0, -90, 0)).translate((NAC_X[0] + 3.0, NAC_Y, ZW)))
        P[f"C5 Düse {nm}"] = f(nozzle().rotate((0, 90, 0)).translate((NAC_X[1] - 5.0, NAC_Y, ZW)))
        P[f"C6 Düsenkegel {nm}"] = f(nozzle_cone().rotate((0, 90, 0)).translate((NAC_X[1] - 5.0 + 0.01, NAC_Y, ZW)))
        P[f"C7 Kühlmanschette {nm}"] = f(collar().rotate((0, 90, 0)).translate((123.3, NAC_Y, ZW)))
        P[f"C8 Triebwerksfinne {nm}"] = f(nac_fin().translate((0, NAC_Y, 0)))
    P["D1 Kanzel"] = canopy()
    P["D2 Bugbein"] = leg(*LEGS[0])
    P["D3 Hauptbein rechts"] = leg(*LEGS[1])
    P["D3 Hauptbein links"] = leg(*LEGS[2])
    return P


# ---------------------------------------------------------------- Spritzlinge
FLAT_XZ = (-90, 0, 0)
T_LEFT, T_RIGHT = K.T_LEFT, K.T_RIGHT


def kit(kind):
    P = assembled()
    flipz = lambda m: m.rotate((180, 0, 0))
    if kind == "A":
        cr = canard_right()
        parts = [("A1", P["A1 Rumpf links"].transform(T_LEFT)), ("A2", P["A2 Rumpf rechts"].transform(T_RIGHT)),
                 ("A3", belly()), ("A4", nose().rotate((0, 90, 0))), ("A5", fin().rotate(FLAT_XZ)),
                 ("A6", tail_plate()), ("A7", cr), ("A7", mirror_y(cr))]
        parts += [("A8", K.dowel(6.0).rotate((90, 0, 0))) for _ in range(len(DOWELS) + 1)]
    elif kind == "B":
        wr = wing_right()
        pt, pb = pod_halves()
        parts = [("B1", mirror_y(wr)), ("B2", wr)]
        # linke Seite gespiegelt (nicht kopiert): die Flügeltasche folgt der Pfeilung
        parts += [("B3", pt), ("B3", mirror_y(pt)), ("B4", pb), ("B4", mirror_y(pb)),
                  ("B5", flipz(missile_pod())), ("B5", flipz(missile_pod())),
                  ("B6", laser().rotate((90, 0, 0))), ("B6", laser().rotate((90, 0, 0))), ("B7", armor()), ("B7", armor())]
    elif kind == "C":
        nt, nb = nacelle_halves()
        parts = [("C1", nt), ("C1", mirror_y(nt)), ("C2", nb), ("C2", mirror_y(nb))]   # Unterteil steht auf dem Kiel; links gespiegelt
        for nr, m in (("C3", intake_ring().rotate((0, 90, 0))), ("C4", fan()), ("C5", nozzle().rotate((180, 0, 0))), ("C6", nozzle_cone()),
                      ("C7", collar()), ("C8", nac_fin().rotate(FLAT_XZ))):
            parts += [(nr, m), (nr, m)]
    else:
        parts = [("D1", canopy()), ("D2", leg(*LEGS[0]).rotate(FLAT_XZ)), ("D3", leg(*LEGS[1]).rotate(FLAT_XZ)),
                 ("D3", leg(*LEGS[1]).rotate(FLAT_XZ)), ("D4", stand_base()), ("D5", stand_pole().rotate((0, 90, 0))),
                 ("D6", DD.ball_socket().rotate((180, 0, 0))), ("D7", DD.clamp_ring())]
    return parts


LABELS = {"A": "A  RUMPF", "B": "B  FLÜGEL", "C": "C  TRIEBWERKE", "D": "D  DETAILS"}
SPRUE_TAGS = {}


def build_sprue(kind):
    W = 170.0
    placed, runners, used_h = K.pack(kit(kind), W, 176.0, gap=4.0 if kind == "B" else 4.6)
    H = used_h + 3.0 + 12.0
    if runners:
        y_r = runners[0][0][1]
        row = sorted((m.bounding_box() for m, _ in placed if m.bounding_box()[4] < y_r), key=lambda bb: bb[0])
        for b0, b1 in zip(row, row[1:]):
            if b1[0] - b0[3] > 10.0:
                x = (b0[3] + b1[0]) / 2
                runners.append(((x, 1.5), (x, y_r)))
    # Teile, deren Standfläche (z. B. schmaler Kiel) zu weit von jedem Läufer weg ist: senkrechter Läufer daneben
    from shapely.geometry import LineString
    allfp = [K.footprint(m) for m, _ in placed]
    ys = sorted([1.5, H - 1.5] + [r[0][1] for r in runners if r[0][1] == r[1][1]])
    for (m, nr), fp in zip(placed, allfp):
        lines = [LineString(r) for r in runners] + [LineString([(1.5, 1.5), (W - 1.5, 1.5), (W - 1.5, H - 1.5), (1.5, H - 1.5), (1.5, 1.5)])]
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
    print("  zusammenhängend (Teile berühren sich):", len(allm.decompose()))
    st = dict(on_stand())
    print(f"  Ständer-Stab ∩ Modell: {(st['D5 Ständer-Stab'] ^ allm).volume():.2f} mm³, Stablänge {STAND_LEN:.1f}")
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
    for kind, nm in (("A", "rumpf"), ("B", "fluegel"), ("C", "triebwerke"), ("D", "details")):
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
