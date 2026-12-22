"""PB Schalter-Hebel im Block-Stil: deckt den ganzen Lichtschalter ab, Hebel schaltet die Wippe.

Teile (Drucke ohne Stützen, für A1 mini):
  0. Montageplatte  flacher Rahmen um den Schalterrahmen, 2 Schrauben in die Wand (verdeckt)
  1. Sockel  99 × 132 × 49 mm (Proportionen 6 × 8 × 3 „Pixel“), Steinmuster vorne, hinten offen,
             wird über Schalter + Montageplatte gestülpt und rastet seitlich ein.
  2. Stab    Holzstab 21 × 21 × 100 mm (2 × 2 × 10 „Pixel“), steht 45° nach oben/unten
  3. Achse   mit Vierkant (wird durch den Stab gesteckt), Exzenter-Scheiben treiben den Mitnehmer
  4. Mitnehmer  kleine Gabel, wird mitten auf die Schalterwippe geklebt (3 Höhen zur Auswahl).
Funktion: Hebel kippen -> Zapfen schiebt die Gabel -> Wippe kippt. Der Schalter rastet selbst ein.

Koordinaten in Gebrauchslage: x waagrecht, y nach oben, z aus der Wand (z = 0 = Vorderseite Schalterrahmen,
Wand bei z = -FRAME_T).
Aufruf:  python3 3d-druck/src/pb_schalter_hebel.py
"""
import sys
from pathlib import Path

import numpy as np
from manifold3d import CrossSection, Manifold, OpType, set_circular_segments

sys.path.insert(0, str(Path(__file__).parent))
from pb_handy_staender import box, cyl_x, prism_x, teardrop_x, to_tm  # noqa: E402
from stl_tools import check, preview  # noqa: E402

set_circular_segments(64)
ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "3d-druck/schalter-hebel"

# ---------------------------------------------------------------- Maße
# Proportionen wie der Block-Hebel im Spiel (1 Pixel = PX mm): Sockel 6 × 8 × 3 Pixel, Stab 2 × 2 × 10 Pixel, 45° gekippt.
PX = 16.5                      # Sockel deckt den ganzen Efapel-Rahmen (85,6 × 85,6 mm) ab; Wippe 57 × 57 mm
FRAME = 85.6                   # Efapel Logus 90, Rahmen 90910 TBR: 85,6 × 85,6 mm (Maßblatt efapel.pt)
HOLE_CLEAR = 0.8               # Luft je Seite im Loch der Montageplatte (gedruckte Löcher werden ca. 0.2 mm kleiner)
FRAME_T = 10.4                 # Rahmen steht 10,4 mm von der Wand ab, Wippe bis 15,8 mm (Maßblatt) (Vorderseite Rahmen = z 0)
WALL = 2.4                     # Wandstärke Sockel
BASE_W, BASE_H = 6 * PX, 8 * PX                     # 99 × 132 mm
DEPTH = 3 * PX - FRAME_T                            # Vorderseite bei z = 39.5 (Gesamttiefe ab Wand 49.5 mm)
INNER_W, INNER_H = 60.5, 77.0  # Abstand der inneren Lagerböcke (Achsenlänge) / Freiraum Wippe
FRONT = 3.0                    # Stärke der Vorderwand
ZA = DEPTH - FRONT - 4.5 - 0.7  # Hebelachse knapp hinter der Vorderwand (Stab kommt aus der Mitte)
STICK = 22.0                   # Stab 22 × 22 mm (kräftig, aber nicht riesig)
STICK_L = 110.0                # Stab ab Achse
ROD_R = 4.5                    # Achse im Inneren
PIN_END_R = 2.2                # Lagerzapfen in den Seitenwänden (Schlitz r 2.25 -> kaum Spiel bei ±45°)
PIN_FLAT = 1.65                # Zapfen abgeflacht auf 2 × 1.65 = 3.3 mm = Engstelle der Rastbuckel (gedruckt etwas enger -> leichter Klick)
SLOT_R = 2.25                  # Lagerschlitz (offen nach hinten zur Wand)
ECC_R, ECC_E = 3.0, 3.6        # Exzenter: 3.6 mm außermittig -> ±2.55 mm Hub bei ±45° (Wippe ±5°); passt durch den Kanal im Stab
STICK_CH_E, STICK_CH_R = 3.1, 3.7   # Kanal im Stab (gedruckte Version vom 02.12. – nicht ändern, Stab bleibt gleich)
ECC_X = (STICK / 2 + 0.3, STICK / 2 + 6.5)
ROCKER_AXIS_Z = -2.0           # angenommene Drehachse der Wippe (hinter der Rahmenfläche)
GAP = 0.4
SWING = 45.0                   # Hebel steht wie im Spiel 45° nach oben oder unten
ROCKER_H = [3.0, 5.0, 7.0]     # Höhe der Wippe über dem Rahmen (Mitte) – Mitnehmer-Varianten


def stones(seed=7):
    """Eigenes Steinblock-Muster (keine Spieltextur): zufällige Blöcke auf einem Halbpixel-Raster."""
    rng = np.random.default_rng(seed)
    cell = PX / 2
    nx, ny = int(round(BASE_W / cell)), int(round(BASE_H / cell))
    taken = np.zeros((ny, nx), bool)
    rects = []
    for j in range(ny):
        for i in range(nx):
            if taken[j, i]:
                continue
            w, h = int(rng.integers(1, 4)), int(rng.integers(1, 3))
            w = min(w, nx - i); h = min(h, ny - j)
            while w > 1 and taken[j, i:i + w].any():
                w -= 1
            taken[j:j + h, i:i + w] = True
            rects.append((i * cell, j * cell, w * cell, h * cell))
    return rects


def base():
    hx, hy = BASE_W / 2, BASE_H / 2
    z0 = -FRAME_T
    ix, iy = hx - WALL, hy - WALL
    shell = box(-hx, hx, -hy, hy, z0, DEPTH) - box(-ix, ix, -iy, iy, z0 - 1, DEPTH - FRONT)
    groove = box(-hx - 1, hx + 1, -hy - 1, hy + 1, DEPTH - 0.8, DEPTH + 1)
    st = []
    for x, y, w, h in stones():
        cs = CrossSection.square((w - 1.0, h - 1.0)).translate((x - hx + 0.5, y - hy + 0.5))
        st.append(Manifold.extrude(cs.offset(-0.4, 1).offset(0.4, 1), 0.81).translate((0, 0, DEPTH - 0.8)))
    shell = shell - groove + (Manifold.batch_boolean(st, OpType.Add) ^ box(-hx, hx, -hy, hy, z0, DEPTH))
    # Öffnung für den Stab (±45°)
    t = np.tan(np.radians(SWING))
    reach = (DEPTH - ZA) * t + STICK / 2 / np.cos(np.radians(SWING)) + 1.5
    shell = shell - box(-STICK / 2 - 0.8, STICK / 2 + 0.8, -reach, reach, DEPTH - FRONT - 1, DEPTH + 1)
    # Lagerböcke innen (hängen an der Vorderwand), Schlitz offen nach hinten, Einraster vor dem Lager
    bx = INNER_W / 2
    for s in (-1, 1):
        x0, x1 = (bx, bx + 3.0) if s > 0 else (-bx - 3.0, -bx)
        rib = box(x0, x1, -9, 9, ZA - 9, DEPTH - FRONT + 0.01)
        slot = box(x0 - 1, x1 + 1, -SLOT_R, SLOT_R, ZA - 10, ZA) + cyl_x(SLOT_R, x0 - 1, x1 + 1, 0, ZA)
        bumps = box(x0, x1, -SLOT_R - 0.1, -1.65, ZA - 3.4, ZA - 2.4) + box(x0, x1, 1.65, SLOT_R + 0.1, ZA - 3.4, ZA - 2.4)
        shell = shell + (rib - slot + bumps)
    # Rastnut innen in den Seitenwänden (greift über die Leiste der Montageplatte)
    zr = z0 + SNAP_Z
    for s in (-1, 1):
        x0, x1 = (ix - 0.01, ix + 0.9) if s > 0 else (-ix - 0.9, -ix + 0.01)
        shell = shell - box(x0, x1, -RAIL_L / 2 - 1, RAIL_L / 2 + 1, zr - 0.2, zr + 1.7)
    return shell


SNAP_Z = 6.0       # Höhe der Rastleiste über der Wand
RAIL_L = 70.0      # Länge der Rastleisten (senkrecht)


TAPE_T = 1.1      # Dicke Montageband (versenkt -> Platte liegt trotzdem plan an der Wand)


CLIP_HOLE = 0.4     # Clip-Version: Luft je Seite im Loch (nach Druckschwund ca. 0.25 mm)
GROOVE_H, GROOVE_D = 2.0, 1.0     # Nut am Rahmen an der Wand: 2 mm hoch, 1 mm tief (gemessen)
NOSE = 0.9          # Rastnase greift so tief in die Nut
FINGER_L, FINGER_W = 34.0, 2.6    # federnde Zungen links/rechts


def clip_plate():
    """Montageplatte ohne Kleben/Schrauben: federnde Zungen links/rechts rasten in die Nut am Schalterrahmen."""
    hx, hy = BASE_W / 2 - WALL - 0.25, BASE_H / 2 - WALL - 0.25
    z0, t = -FRAME_T, 3.0
    f = FRAME / 2 + CLIP_HOLE
    p = box(-hx, hx, -hy, hy, z0, z0 + t) - box(-f, f, -f, f, z0 - 1, z0 + t + 1)
    for s in (-1, 1):
        # Rastleiste außen für den Sockel (wie bei den anderen Platten)
        x0, x1 = (hx - 2.2, hx) if s > 0 else (-hx, -hx + 2.2)
        p = p + box(x0, x1, -RAIL_L / 2, RAIL_L / 2, z0, z0 + SNAP_Z + 3.0)
        nx0, nx1 = (hx - 0.01, hx + 0.7) if s > 0 else (-hx - 0.7, -hx + 0.01)
        p = p + box(nx0, nx1, -RAIL_L / 2 + 6, RAIL_L / 2 - 6, z0 + SNAP_Z, z0 + SNAP_Z + 1.4)
        # federnde Zunge: innerer Streifen, oben angebunden, unten frei (Schlitz außen + Schlitz am Ende)
        xi = s * f                                    # Innenkante (Loch)
        xs0, xs1 = sorted((xi + s * FINGER_W, xi + s * (FINGER_W + 0.8)))
        y_top, y_bot = FINGER_L / 2, -FINGER_L / 2
        p = p - box(xs0, xs1, y_bot - 0.8, y_top, z0 - 1, z0 + t + 1)                  # Längsschlitz
        ex0, ex1 = sorted((xi - s * 0.01, xi + s * (FINGER_W + 0.8)))
        p = p - box(ex0, ex1, y_bot - 0.8, y_bot, z0 - 1, z0 + t + 1)                   # Schlitz am freien Ende
        # Rastnase innen an der Zunge: unten flach (hakt in die Nut), zur Wand hin angeschrägt
        nose_in = xi - s * NOSE
        a, b = sorted((xi + s * 0.01, nose_in))
        yy0, yy1 = y_bot + 1.0, y_bot + 12.0           # nur am freien Ende – dort federt die Zunge
        xo = xi + s * 0.4                              # 0.4 mm in die Zunge hinein -> fest verbunden
        prof = [(z0, xo), (z0, xi), (z0 + 1.2, nose_in), (z0 + GROOVE_H - 0.25, nose_in), (z0 + GROOVE_H - 0.25, xo)]
        cs = CrossSection([[(xx, zz) for zz, xx in prof]])
        if cs.area() <= 0:
            cs = CrossSection([[(xx, zz) for zz, xx in prof][::-1]])
        nose = Manifold.extrude(cs, yy1 - yy0).rotate((90, 0, 0)).translate((0, yy1, 0))
        p = p + nose
    return p


ARM_T, ARM_W = 2.8, 30.0         # Federarme im Sockel (Dicke in x, Breite in y) – kräftiger, Nase 26 mm breit
STOP_GAP = 0.2                 # Luft zwischen Anschlagrippen und Rahmenrand (oben/unten und links/rechts)
STOP_X = (16.0, 30.0)          # Lage der Anschlagrippen (links/rechts der Mitte, frei vom Abhebel-Schlitz)
FIN_T = 2.4                    # Rippenstärke
FORK_PLAY = 0.55               # Luft je Seite zwischen Exzenter-Scheibe und Gabel des Mitnehmers
LEHRE_CLEAR = 0.10             # Luft im Fenster der Klebelehre um die Mitnehmer-Platte
ARM_GAP = 0.4                     # Luft zwischen Arm und Rahmenkante
GRIP = 0.95                       # so tief greift die Nase in die Nut (Nut 1.0 tief, 0.05 Luft am Nutgrund)


def base_clip():
    """Sockel ohne Montageplatte: Federarme innen links/rechts rasten in die Nut am Schalterrahmen;
    unten in der Kante ein Schlitz zum Abhebeln mit dem Schraubenzieher."""
    b = base()
    z0, zf = -FRAME_T, DEPTH - FRONT
    xi = FRAME / 2 + ARM_GAP                    # Innenfläche des Arms
    tip = FRAME / 2 - GRIP                      # Nasenspitze (in der Nut)
    for s in (-1, 1):
        x0, x1 = sorted((s * xi, s * (xi + ARM_T)))
        arm = box(x0, x1, -ARM_W / 2, ARM_W / 2, z0, zf + 0.01)
        # Verbindung des Arms mit der Vorderwand etwas kräftiger (Fuß)
        foot = box(*sorted((s * xi, s * (xi + ARM_T + 1.5))), -ARM_W / 2, ARM_W / 2, zf - 3, zf + 0.01)
        # Nase: unten (Wandseite) Einlaufschräge, oben Halteschräge – in der 2-mm-Nut
        prof = [(z0, s * (xi + 0.5)), (z0, s * xi), (z0 + 0.95, s * tip), (z0 + 1.2, s * tip), (z0 + GROOVE_H - 0.1, s * xi), (z0 + GROOVE_H - 0.1, s * (xi + 0.5))]
        cs = CrossSection([[(xx, zz) for zz, xx in prof]])
        if cs.area() <= 0:
            cs = CrossSection([[(xx, zz) for zz, xx in prof][::-1]])
        nose = Manifold.extrude(cs, ARM_W - 4).rotate((90, 0, 0)).translate((0, ARM_W / 2 - 2, 0))
        b = b + arm + foot + nose
    # Anschläge oben/unten: Rippen innen liegen am oberen und unteren Rahmenrand an (sonst könnte der Sockel
    # in der Nut hoch/runter rutschen, statt dass der Hebel die Wippe umschaltet). Wandseitig 1 mm Einlaufschräge.
    hy = BASE_H / 2
    yi, yo = FRAME / 2 + STOP_GAP, hy - WALL + 0.01
    for sx in (-1, 1):
        for xc in (STOP_X[0], STOP_X[1]):
            xa, xb = sorted((sx * (xc - FIN_T / 2), sx * (xc + FIN_T / 2)))
            fin = Manifold.batch_hull([box(xa, xb, yi + 1.0, yo, z0 + 0.3, z0 + 1.3), box(xa, xb, yi, yo, z0 + 1.3, zf + 0.01)])
            b = b + fin + fin.mirror((0, 1, 0))
    # Anschläge links/rechts (zusätzlich zu den Federarmen): Sockel kann seitlich nur STOP_GAP wandern
    hx = BASE_W / 2
    xi2, xo2 = FRAME / 2 + STOP_GAP, hx - WALL + 0.01
    for yc in (26.0, 36.0):
        ya, yb = yc - FIN_T / 2, yc + FIN_T / 2
        fin = Manifold.batch_hull([box(xi2 + 1.0, xo2, ya, yb, z0 + 0.3, z0 + 1.3), box(xi2, xo2, ya, yb, z0 + 1.3, zf + 0.01)])
        for m in (fin, fin.mirror((1, 0, 0))):
            b = b + m + m.mirror((0, 1, 0))
    # Schlitz zum Abhebeln: unten mittig in der Hinterkante (zur Wand)
    b = b - box(-7, 7, -hy - 1, -hy + WALL + 0.5, z0 - 1, z0 + 2.5)
    return b


def plate(klebe=False):
    """Montageplatte: Ring um den Schalterrahmen, seitliche Rastleisten.
    klebe=False: 2 Senkschrauben oben/unten. klebe=True: versenkte Taschen für Montageband oben/unten."""
    hx, hy = BASE_W / 2 - WALL - 0.25, BASE_H / 2 - WALL - 0.25     # passt mit 0.25 mm Spiel in den Sockel
    z0, t = -FRAME_T, 3.0
    f = FRAME / 2 + HOLE_CLEAR
    p = box(-hx, hx, -hy, hy, z0, z0 + t) - box(-f, f, -f, f, z0 - 1, z0 + t + 1)
    # Seitenleisten (stehen hoch, tragen die Rastnase außen)
    for s in (-1, 1):
        x0, x1 = (hx - 2.2, hx) if s > 0 else (-hx, -hx + 2.2)
        p = p + box(x0, x1, -RAIL_L / 2, RAIL_L / 2, z0, z0 + SNAP_Z + 3.0)
        nx0, nx1 = (hx - 0.01, hx + 0.7) if s > 0 else (-hx - 0.7, -hx + 0.01)
        p = p + box(nx0, nx1, -RAIL_L / 2 + 6, RAIL_L / 2 - 6, z0 + SNAP_Z, z0 + SNAP_Z + 1.4)
    if klebe:
        # Taschen für Montageband auf der Rückseite (TAPE_T tief): Band bündig, Rastleisten bleiben auf Höhe
        for sy in (-1, 1):
            y0, y1 = sorted((sy * (f + 1.0), sy * (hy - 0.8)))
            p = p - box(-hx + 4.0, hx - 4.0, y0, y1, z0 - 1, z0 + TAPE_T)
        return p
    # Senkschrauben oben und unten (Ø 4 mm, Kopf Ø 8)
    for sy in (-1, 1):
        y = sy * (f + (hy - f) / 2)
        hole = Manifold.cylinder(t + 2, 2.2, 2.2, 32).translate((0, y, z0 - 1))
        sink = Manifold.cylinder(2.2, 2.2, 4.3, 32).translate((0, y, z0 + t - 2.2 + 0.01))
        p = p - hole - sink
    return p


SQ = 9.0            # Vierkant der Achse im Stab
KEY = (2.4, 1.3)    # Nase hinten am Vierkant (Breite, Höhe) -> Achse passt nur richtig herum


def axle():
    """Achse mit Vierkant (im Stab), Exzenter-Scheiben links/rechts und Lagerzapfen an den Enden."""
    hx, ix = BASE_W / 2, INNER_W / 2
    # runde Achse nur außerhalb der Exzenter (dort laufen die Zinken des Mitnehmers)
    rod = cyl_x(ROD_R, -(ix - GAP), -ECC_X[1] + 0.01, 0, ZA) + cyl_x(ROD_R, ECC_X[1] - 0.01, ix - GAP, 0, ZA)
    sq = box(-ECC_X[0] - 0.01, ECC_X[0] + 0.01, -SQ / 2, SQ / 2, ZA - SQ / 2, ZA + SQ / 2)
    key = box(-STICK / 2 - 0.01, STICK / 2 + 0.01, -KEY[0] / 2, KEY[0] / 2, ZA - SQ / 2 - KEY[1], ZA - SQ / 2 + 0.01)
    # Lagerzapfen mit 2 Abflachungen: in Einsteckstellung (Stab gerade, 0°) nur 2 × PIN_FLAT breit -> klickt sanft
    # über die Rastbuckel; ab ca. ±30° wieder volle 4 mm -> fällt im Betrieb (±45°) nicht heraus.
    # Kleiner Konus am Zapfenansatz gegen Abbrechen.
    flat = box(-BASE_W, BASE_W, -PIN_FLAT, PIN_FLAT, ZA - 5, ZA + 5)
    ends = Manifold.batch_boolean([
        cyl_x(PIN_END_R, -(ix + 2.6), -(ix - GAP) + 0.01, 0, ZA) ^ flat,
        cyl_x(PIN_END_R, ix - GAP - 0.01, ix + 2.6, 0, ZA) ^ flat], OpType.Add)
    cone = Manifold.cylinder(GAP, PIN_END_R + 0.6, PIN_END_R + 0.05, 48).rotate((0, 90, 0)).translate((ix - GAP - 0.01 - 0.0, 0, ZA))
    cone = cone ^ box(-BASE_W, BASE_W, -PIN_FLAT - 0.4, PIN_FLAT + 0.4, ZA - 5, ZA + 5)
    ends = ends + cone + cone.mirror((1, 0, 0))
    ecc = cyl_x(ECC_R, -ECC_X[1], -ECC_X[0], 0, ZA - ECC_E) + cyl_x(ECC_R, ECC_X[0], ECC_X[1], 0, ZA - ECC_E)
    return rod + sq + key + ends + ecc


def stick_part():
    """Holzstab 2 × 2 × 10 Pixel; Vierkantloch für die Achse. Unten am Loch ein runder Kanal, durch den
    die Exzenter-Scheibe beim Durchstecken passt (zeigt zugleich die Richtung: Nase/Exzenter zur Wand)."""
    root_back = ZA - STICK_CH_E - STICK_CH_R - 1.8
    st = box(-STICK / 2, STICK / 2, -STICK / 2, STICK / 2, root_back, ZA + STICK_L)
    st = st ^ Manifold.batch_hull([box(-STICK / 2, STICK / 2, -STICK / 2, STICK / 2, root_back, ZA + STICK_L - 1.0),
                                   box(-STICK / 2 + 1.0, STICK / 2 - 1.0, -STICK / 2 + 1.0, STICK / 2 - 1.0, root_back, ZA + STICK_L)])
    c = 0.15        # Presssitz: Loch 0.15 mm größer als der Vierkant
    hole = box(-STICK, STICK, -SQ / 2 - c, SQ / 2 + c, ZA - SQ / 2 - c, ZA + SQ / 2 + c)
    notch = box(-STICK, STICK, -KEY[0] / 2 - c, KEY[0] / 2 + c, ZA - SQ / 2 - KEY[1] - c, ZA - SQ / 2)
    passage = cyl_x(STICK_CH_R, -STICK, STICK, 0, ZA - STICK_CH_E)
    return st - hole - notch - passage


def lever():
    return stick_part() + axle()


def follower(h):
    """Gabel auf der Wippe: zwei Zinkenpaare umfassen die Exzenter-Scheiben links und rechts vom Stab.
    FORK_PLAY Luft je Seite + Einführschrägen oben, damit kleine Klebe-Ungenauigkeiten nichts ausmachen."""
    t = 1.8
    w = ECC_X[1] + 2.5
    plate = box(-w, w, -11, 11, h, h + t)
    top = ZA - ECC_E + 0.6
    y0, y1 = ECC_R + FORK_PLAY, ECC_R + FORK_PLAY + 3.0
    tines = []
    for s in (-1, 1):
        x0, x1 = (ECC_X[0] + 0.8, ECC_X[1] - 0.7) if s > 0 else (-ECC_X[1] + 0.7, -ECC_X[0] - 0.8)
        for sy in (-1, 1):
            t_ = Manifold.batch_hull([box(x0, x1, y0, y1, h + t - 0.01, top - 1.2), box(x0, x1, y0 + 1.0, y1, h + t - 0.01, top)])
            tines.append(t_ if sy > 0 else t_.mirror((0, 1, 0)))
        # Steg zwischen den Zinken unten (steifer)
        tines.append(box(x0, x1, -y1, y1, h + t - 0.01, h + t + 3.0))
    return plate + Manifold.batch_boolean(tines, OpType.Add)


def klebelehre():
    """Klebehilfe: Kappe, die über den Schalterrahmen gesteckt wird. Durch das Fenster (mit Führungskragen bis kurz
    vor die Wippe) wird der Mitnehmer genau an der richtigen Stelle auf die Wippe geklebt.
    Dabei ist die Wippe UNTEN eingedrückt (= Hebel oben)."""
    c, wt = 0.15, 1.6
    zb, zt, zk = -6.5, 6.0, 5.0                # Wand ab 6.5 mm vor der Wand, Deckel ab 6 mm, Kragen bis 5 mm vor dem Rahmen
    o = FRAME / 2 + c + wt
    cap = box(-o, o, -o, o, zb, zt + 2.0) - box(-o + wt, o - wt, -o + wt, o - wt, zb - 1, zt)
    # Fenster = Umriss der Mitnehmer-Platte in der Stellung „Wippe unten gedrückt“ (+ Luft)
    e = 3.1                                    # Fenster eingefroren auf die gedruckte Lehre (Exzenter damals 3.1 mm)
    dy = -e * np.sin(np.radians(SWING))
    beta = np.degrees(np.arctan2(dy, (ZA - e) - ROCKER_AXIS_Z))
    fp = box(-ECC_X[1] - 2.5, ECC_X[1] + 2.5, -11, 11, 4.3, 6.1)
    fp = fp.translate((0, 0, -ROCKER_AXIS_Z)).rotate((-beta, 0, 0)).translate((0, 0, ROCKER_AXIS_Z))
    bb = fp.bounding_box()
    wx0, wx1, wy0, wy1 = bb[0] - LEHRE_CLEAR, bb[3] + LEHRE_CLEAR, bb[1] - LEHRE_CLEAR, bb[4] + LEHRE_CLEAR
    collar = box(wx0 - 1.2, wx1 + 1.2, wy0 - 1.2, wy1 + 1.2, zk, zt + 0.01)
    cap = cap + collar - box(wx0, wx1, wy0, wy1, zk - 1, zt + 3)
    # Markierung „oben“: kleine Kerbe in der oberen Kante
    cap = cap - box(-3, 3, o - wt - 0.5, o + 1, zt + 1.2, zt + 3)
    return cap


def place_lever(lv, alpha):
    """Hebel um alpha (Grad, + = Stab nach oben) um die Achse drehen."""
    return lv.translate((0, 0, -ZA)).rotate((-alpha, 0, 0)).translate((0, 0, ZA))


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    b, lv = base(), lever()
    print("== Prüfung ==")
    for a in (-SWING, -20, 0, 20, SWING):
        L = place_lever(lv, a)
        print(f"  Hebel {a:+5.0f}°: Hebel∩Sockel {(L ^ b).volume():.2f} mm³")
    for h in ROCKER_H:
        f = follower(h)
        worst = 0.0
        for a in range(-45, 46, 5):
            L = place_lever(lv, a)
            # Wippe kippt so weit, wie der Exzenter die Gabel seitlich verschiebt
            dy = -ECC_E * np.sin(np.radians(a))      # Scheibe sitzt hinter der Achse -> bewegt sich gegenläufig zum Stab
            beta = np.degrees(np.arctan2(dy, (ZA - ECC_E) - ROCKER_AXIS_Z))
            F = f.translate((0, 0, -ROCKER_AXIS_Z)).rotate((-beta, 0, 0)).translate((0, 0, ROCKER_AXIS_Z))
            worst = max(worst, (L ^ F).volume())
        print(f"  Mitnehmer h={h:.0f} mm: max. Überschneidung über ±45° {worst:.2f} mm³ | Wippe kippt bis ±{abs(beta):.1f}°")
    print(f"  Hub an der Gabel bei ±45°: ±{ECC_E * np.sin(np.radians(45)):.2f} mm")
    print(f"  Stab ∩ Achse (montiert): {(stick_part() ^ axle()).volume():.3f} mm³")
    ins = max((stick_part().translate((dx, 0, 0)) ^ axle()).volume() for dx in np.arange(-70, 70.1, 1.0))
    print(f"  Achse durch den Stab schieben (−70…70 mm): max. Überschneidung {ins:.3f} mm³")
    P = plate()
    frame = box(-FRAME / 2, FRAME / 2, -FRAME / 2, FRAME / 2, -FRAME_T, 0)
    print(f"  Montageplatte ∩ Schalterrahmen: {(P ^ frame).volume():.2f} mm³ | Sockel ∩ Rahmen: {(b ^ frame).volume():.2f} mm³")
    print(f"  Sockel ∩ Montageplatte (Rastnase greift ein, gewollt klein): {(b ^ P).volume():.2f} mm³")
    C = clip_plate()
    fr = box(-FRAME / 2, FRAME / 2, -FRAME / 2, FRAME / 2, -FRAME_T, 0) - (box(-FRAME / 2 - 1, FRAME / 2 + 1, -FRAME / 2 - 1, FRAME / 2 + 1, -FRAME_T - 1, -FRAME_T + GROOVE_H)
          - box(-FRAME / 2 + GROOVE_D, FRAME / 2 - GROOVE_D, -FRAME / 2 + GROOVE_D, FRAME / 2 - GROOVE_D, -FRAME_T - 1, -FRAME_T + GROOVE_H))
    BC = base_clip()
    hits = [(a, (place_lever(lever(), a) ^ BC).volume()) for a in (-45, 0, 45)]
    print(f"  Sockel-Clip ∩ Rahmen (mit Nut): {(BC ^ fr).volume():.3f} mm³ | Nase greift {GRIP} mm in die Nut | Hebel ∩ Sockel-Clip: {hits}")
    slide = [(dy, round((BC.translate((0, dy, 0)) ^ fr).volume(), 1)) for dy in (0.3, 0.5, 1.0)]
    print(f"  Sockel-Clip nach oben verschoben (dy, mm³ am Rahmen) – muss anstoßen: {slide}")
    print(f"  Clip-Platte ∩ Rahmen (mit Nut): {(C ^ fr).volume():.3f} mm³ | Nase in der Nut: {NOSE} von {GROOVE_D} mm | Sockel ∩ Clip-Platte: {(b ^ C).volume():.2f} mm³")
    # Drucklagen – nur noch die Clip-Version wird exportiert (Montageplatten/Klebe-Sockel bleiben als Code für Tests)
    sp = stick_part().rotate((0, 90, 0)); sp = sp.translate((0, 0, -sp.bounding_box()[2]))  # Stab liegt auf der Seite, Loch senkrecht
    ap = axle().translate((0, 0, -ZA)).rotate((180, 0, 0)); ap = ap.translate((0, 0, -ap.bounding_box()[2]))  # Exzenter nach oben
    bc = base_clip().rotate((180, 0, 0)); bc = bc.translate((0, 0, -bc.bounding_box()[2]))   # Vorderseite aufs Bett
    kl = klebelehre().rotate((180, 0, 0)); kl = kl.translate((0, 0, -kl.bounding_box()[2]))  # Fensterseite aufs Bett
    parts = {"sockel-clip": bc, "stab": sp, "achse": ap}
    for h in ROCKER_H:
        parts[f"mitnehmer-{h:.0f}mm"] = follower(h).translate((0, 0, -h))
    parts["lehre-zum-mitnehmer-kleben"] = kl
    for k, m in parts.items():
        tm = to_tm(m)
        check(tm, k, (180, 180, 180))
        print("   Körper:", len(m.decompose()))
        tm.export(OUT / f"pb-schalter-hebel_{k}.stl")
    return b, lv


if __name__ == "__main__":
    main()
