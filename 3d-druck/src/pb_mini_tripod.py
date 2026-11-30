"""PB Mini-Tripod mit Handyklemme – Hochformat, 45° schräg oder Querformat zum Umstecken, Neigung stufenlos.

Eigenentwurf (Funktionsprinzip wie die Vorlage: Kopf + Klemme + Knebelschraube + 3 Steckbeine).
Optimiert für Bambu Lab A1 mini, PLA, 0,4-mm-Düse, alles ohne Stützen.

Teile (je eine eigene STL, liegen schon in Druckausrichtung):
  1. kopf         – Nabe mit 3 schrägen Beinbuchsen und Gabel fürs Neigegelenk
  2. bein (3x)    – Steckbeine, flach gedruckt
  3. neiger       – Gelenkstück: Auge fürs Neigegelenk + Vierkantzapfen für die Klemme
  4. klemme       – Grundkörper mit fester unterer Backe, Tasche mit Seitennuten, 6 Stiftlöchern und Sternbuchse hinten
  5. schieber     – obere Backe mit Rahmen und Mäanderfeder (Federklemme), läuft in den Seitennuten
  8. stift        – Steckstift: hängt das Federauge in eines der 6 Löcher (= Handygröße)
  6. schraube + mutter – Knebelschraube M8 (Steigung 1,5) fürs Neigegelenk

Wechseln: Klemme vom Vierkantzapfen abziehen, um 45° / 90° drehen, wieder aufstecken
(Sternbuchse = zwei um 45° versetzte Quadrate -> rastet in 0°, 45°, 90°, 135°).
Handy einsetzen: obere Backe aufziehen, Handy auf die untere Backe stellen, loslassen – die Feder zieht zu
(ca. 4–8 N). Größe einmalig über den Stift wählen: Loch 1 = 58–64 mm, jedes weitere Loch +6 mm (bis 94 mm).

Aufruf:  python3 3d-druck/src/pb_mini_tripod.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, JoinType, Manifold, Mesh, OpType, set_circular_segments

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import _render, check  # noqa: E402

set_circular_segments(72)
OUT = ROOT / "3d-druck" / "mini-tripod"
NAME = "pb-mini-tripod"

# ---------------------------------------------------------------- Parameter
# Klemme (lokale Koordinaten: v = Öffnungsrichtung, x = quer, z = von Rückseite (0) nach vorne)
CW = 26.0            # Breite der Klemme
CT = 16.0            # Dicke Grundkörper (Rückseite bis Auflagefläche Handy)
PHONE_T = 13.5       # Backenhöhe über Auflage (Handy bis ca. 12 mm dick inkl. Hülle)
LIP = 2.6            # Überstand der Backenlippen
JAW_T = 3.2          # Backenwand
V_C = 37.0           # Drehmitte (Sternbuchse) ab Innenseite untere Backe
LB = 56.0            # Ende Grundkörper; Schieberbacke liegt immer dahinter (Anschlag bei LB + 0,5)
# Federklemme: Schieberahmen läuft in Seitennuten einer Tasche, Mäanderfeder in der Mitte,
# Federende wird mit einem Steckstift in eines von 6 Löchern eingehängt (= Handygröße)
FLOOR = 6.5          # Taschenboden (1,7 mm Decke über der Sternbuchse)
PW = 10.4            # halbe Taschenbreite (Seitenwände 2,6 mm)
POCKET_V0 = 2.0
SZ0 = FLOOR + 0.3    # Unterkante Schieber
SZT = CT - 0.4       # Oberkante Schieber (Handy liegt auf den Seitenwänden)
FR_BAR = 2.0         # Rahmenholme
FR_GAP = 0.3         # Spiel Holm/Wand
FR_L = 54.0          # Rahmenlänge (ab Backe nach unten)
RAIL_Z = (11.4, 14.2)   # Führungsleiste am Holm (45°-Flanken), läuft in der Nut der Taschenwand
RAIL_D = 1.0
RAIL_CL = 0.25
SP_T, SP_G, SP_N = 1.0, 0.7, 14   # Feder: Steg 1,0 mm, Spalt 0,7 mm, 14 Glieder (~0,65 N/mm, 1,5 % bei 14 mm)
SP_HX = PW - FR_GAP - FR_BAR - 0.5   # halbe Federbreite
PIN_R = 1.5          # Stift Ø 3,0
PIN_Z = 8.6
PIN_HOLE = 1.68      # Loch Einsteckseite (+x)
PIN_HOLE_TIGHT = 1.55    # Gegenseite: leichter Klemmsitz
PRE = 6.0            # Federweg am schmalsten Handy einer Stufe
STEP = 6.0           # Größenstufen
SIZES = [58.0, 64.0, 70.0, 76.0, 82.0, 88.0]   # Untergrenze Handybreite je Loch (Stufe bis +6 mm)
W_MIN, W_MAX = SIZES[0], SIZES[-1] + STEP
INSERT = 3.0         # zum Einsetzen weiter aufziehen
# Sternbuchse / Zapfen
PEG = 8.0            # Vierkant 8 x 8
PEG_L = 4.5
PEG_CL = 0.12        # Spiel je Seite (leichter Klemmsitz)
# Neiger
EYE_R = 7.5
HOLE_R = 4.25        # M8 + Spiel
ARM_H = 36.0         # Zapfenmitte über Neigeachse
FRONT_Y = -11.0      # Rückseite der Klemme (y) relativ zur Neigeachse
# Kopf
HUB_R, HUB_H = 18.0, 18.0
AXIS_DZ = 10.5       # Neigeachse über Kopfoberseite
FORK_GAP = 0.3
CHEEK_T = 4.2
# Beine
LEG_W, LEG_T, LEG_L = 8.0, 6.0, 96.0
SOCK_CL = 0.12
SOCK_DEPTH = 13.0
SPLAY = 30.0         # Grad gegen die Senkrechte
SOCK_R0 = 11.5       # Buchsenmitte am Kopfboden (Radius)
LEG_AZ = [90.0, 232.0, 308.0]   # ein Bein nach hinten, zwei schräg nach vorne (+y = hinten)
# Schraube
TH_P, TH_D = 1.5, 0.8
SCR_R = 4.0          # Außenradius Schraube (M8)
TH_CL = 0.25         # radiales Spiel Mutter


# ---------------------------------------------------------------- Helfer
def poly(pts):
    cs = CrossSection([pts])
    if cs.area() < 0 or cs.area() == 0:
        cs = CrossSection([pts[::-1]])
    return cs


def rect(x0, y0, x1, y1):
    return CrossSection([[(x0, y0), (x1, y0), (x1, y1), (x0, y1)]])


def circle(r, cx=0.0, cy=0.0, n=72):
    return CrossSection.circle(r, n).translate((cx, cy))


def rounded(cs, r):
    return cs.offset(-r, JoinType.Round).offset(r, JoinType.Round)


def ext(cs, h, z0=0.0):
    return Manifold.extrude(cs, h).translate((0, 0, z0))


def ext_axis(cs, a0, a1, axis):
    """2D-Kontur extrudieren entlang 'x' (Kontur in (y,z)) oder 'y' (Kontur in (x,z)) oder 'v'."""
    m = Manifold.extrude(cs, a1 - a0)
    if axis == "x":      # (y,z,x)
        M = [[0, 0, 1, a0], [1, 0, 0, 0], [0, 1, 0, 0]]
    elif axis == "y":    # (x,z,y) -> y entlang
        M = [[1, 0, 0, 0], [0, 0, 1, a0], [0, 1, 0, 0]]
    return m.transform(M)


def to_tm(m):
    mesh = m.to_mesh()
    return trimesh.Trimesh(np.asarray(mesh.vert_properties)[:, :3], np.asarray(mesh.tri_verts), process=False)


def from_tm(tm):
    return Manifold(Mesh(vert_properties=np.asarray(tm.vertices, np.float32),
                         tri_verts=np.asarray(tm.faces, np.uint32)))


def chamfer_bottom(m, c=0.5):
    """Unterkante 0,5 mm einrücken (gegen Elefantenfuß)."""
    sec = m.slice(0.05)
    bottom = ext(sec.offset(-c, JoinType.Miter), c + 0.02)
    return m.trim_by_plane((0, 0, 1), c) + bottom


def threaded_rod(r_major, z0, z1, pitch=TH_P, depth=TH_D, n_th=96):
    """Gewindestange als ein geschlossenes Mesh: r(θ,z) aus 60°-Trapezprofil."""
    nz = int((z1 - z0) / (pitch / 12)) + 1
    zs = np.linspace(z0, z1, nz)
    th = np.linspace(0, 2 * np.pi, n_th, endpoint=False)
    T, Z = np.meshgrid(th, zs)
    u = ((Z - pitch * T / (2 * np.pi)) / pitch) % 1.0
    tri = 1 - np.abs(2 * u - 1)                      # 0..1..0
    prof = np.clip((tri - 0.12) / 0.62, 0, 1)        # flache Spitze und Grund
    R = r_major - depth + depth * prof
    # Fasen an den Enden
    R = np.minimum(R, r_major - depth + (Z - z0) + 0.2)
    R = np.minimum(R, r_major - depth + (z1 - Z) + 0.2)
    V = np.stack([R * np.cos(T), R * np.sin(T), Z], -1).reshape(-1, 3)
    F = []
    for j in range(nz - 1):
        for i in range(n_th):
            a = j * n_th + i
            b = j * n_th + (i + 1) % n_th
            F += [(a, b, b + n_th), (a, b + n_th, a + n_th)]
    c0, c1 = len(V), len(V) + 1
    V = np.vstack([V, [[0, 0, z0], [0, 0, z1]]])
    top = (nz - 1) * n_th
    for i in range(n_th):
        F.append((c0, (i + 1) % n_th, i))
        F.append((c1, top + i, top + (i + 1) % n_th))
    tm = trimesh.Trimesh(V, np.array(F), process=False)
    if tm.volume < 0:
        tm.invert()
    return from_tm(tm)


def knurl_disc(r, h, n=18, bump=1.2):
    pts = []
    for k in range(n * 2):
        a = np.pi * k / n
        rr = r if k % 2 == 0 else r - bump
        pts.append((rr * np.cos(a), rr * np.sin(a)))
    cs = rounded(poly(pts), 0.6)
    m = ext(cs, h)
    # obere Kante fasen
    top = ext(cs.offset(-0.8, JoinType.Round), 0.85, h - 0.85)
    return chamfer_bottom(m.trim_by_plane((0, 0, -1), -(h - 0.8)) + top)


# ---------------------------------------------------------------- Klemme (Grundkörper)
def star_socket():
    a = PEG / 2 + PEG_CL
    sq = rect(-a, -a, a, a)
    st = sq + sq.rotate(45)
    return rounded(st, 0.0)


def spring_layout(ext=0.0):
    """Federglieder von oben (Querholm bei v = -3) nach unten, relativ zur Backe (v = 0).
    ext = Dehnung gesamt (mm), gleichmäßig auf die Spalte verteilt. Liefert (Konturen, v Augenmitte)."""
    t, g = SP_T, SP_G + ext / SP_N
    hx = SP_HX
    cs = []
    v = -3.0                      # Unterkante oberer Querholm
    # Anbindung oben an einer Seite
    for k in range(SP_N):
        top = v - g
        bot = top - t
        cs.append(rect(-hx, bot, hx, top))
        xe = -hx if k % 2 == 0 else hx - t
        cs.append(rect(xe, bot + 0.01, xe + t, v + 0.01))      # Verbinder zum Glied darüber (bzw. Querholm)
        v = bot
    # Auge unten mittig
    eye_c = v - 0.6 - 3.0
    cs.append(rect(-1.6, eye_c, 1.6, v + 0.01))
    cs.append(rounded(rect(-3.6, eye_c - 3.0, 3.6, eye_c + 3.0), 1.2))
    return CrossSection.batch_boolean(cs, OpType.Add), eye_c


EYE_V = spring_layout()[1]              # Augenmitte relativ zur Backe (in Ruhe, negativ)
D_REST = -EYE_V                         # Backe – Stift in Ruhe
PIN_V = [w - PRE - D_REST for w in SIZES]   # Lochpositionen im Grundkörper


def size_index(w):
    """Passendes Loch für eine Handybreite."""
    k = int(np.clip((w - SIZES[0]) // STEP, 0, len(SIZES) - 1))
    return k


def jaw_pos(w):
    """Backenstellung (Innenseite) und Federdehnung für eine Handybreite."""
    k = size_index(w)
    return w, w - PIN_V[k] - D_REST


def rail_profile(off=0.0):
    """Führungsleiste am Holm (x > 0), Profil in (x, z), 45°-Flanken (stützenfrei, beide Teile)."""
    x0 = PW - FR_GAP - 0.1
    z0, z1 = RAIL_Z
    cs = poly([(x0, z0), (x0 + 0.1 + FR_GAP + RAIL_D, z0 + RAIL_D + 0.4), (x0 + 0.1 + FR_GAP + RAIL_D, z1 - RAIL_D - 0.4),
               (x0, z1)])
    return cs.offset(off, JoinType.Miter) if off else cs


def teardrop(r, cy, cz):
    """Kreis + 45°-Spitze nach oben (in (v, z)) für waagrechte Bohrungen."""
    return circle(r, cy, cz) + poly([(cy - r * 0.707, cz + r * 0.707), (cy + r * 0.707, cz + r * 0.707),
                                     (cy, cz + r * 1.414)])


def build_clamp():
    hx = CW / 2
    jaw_top = CT + PHONE_T
    plate = ext(rounded(rect(-hx, -JAW_T, hx, LB), 2.0), CT)
    jaw = ext_axis(poly([(-JAW_T, 0), (0, 0), (0, jaw_top - 1.4 - LIP), (LIP, jaw_top - 1.4),
                         (LIP, jaw_top), (-JAW_T + 1.0, jaw_top), (-JAW_T, jaw_top - 1.0)]), -hx, hx, "x")
    body = plate + jaw
    # Tasche (vorne und oben offen)
    body = body - ext(rect(-PW, POCKET_V0, PW, LB + 5), CT, FLOOR)
    # Seitennuten für die Führungsleisten (oben offen)
    gr = rail_profile(RAIL_CL)
    for sgn in (1, -1):
        g = ext_axis(gr, POCKET_V0 + 1.0, LB + 5, "y")
        if sgn < 0:
            g = g.mirror((1, 0, 0))
        body = body - g
    # Stiftlöcher quer durch beide Seitenwände
    holes = []
    for v in PIN_V:
        holes.append(ext_axis(teardrop(PIN_HOLE, v, PIN_Z), 0.0, hx + 1, "x"))
        holes.append(ext_axis(teardrop(PIN_HOLE_TIGHT, v, PIN_Z), -hx - 1, 0.0, "x"))
    body = body - Manifold.batch_boolean(holes, OpType.Add)
    # Stufenmarken außen an der +x-Seite (kleine Kerben über den Löchern, 1..6 = 1..6 Kerben)
    marks = []
    for k, v in enumerate(PIN_V):
        for j in range(k + 1):
            marks.append(Manifold.cube((0.6, 0.7, 0.8)).translate((hx - 0.6, v - (k * 1.2) / 2 + j * 1.2 - 0.35,
                                                                     PIN_Z + 3.0)))
    body = body - Manifold.batch_boolean(marks, OpType.Add)
    # Sternbuchse hinten
    body = body - ext(star_socket(), PEG_L + 1.3, -1).translate((0, V_C, 0))
    return chamfer_bottom(body, 0.4)


# ---------------------------------------------------------------- Schieber (obere Backe mit Feder)
def build_slider(ext_mm=0.0):
    """In Klemmen-Koordinaten bei Backenstellung J (Innenseite Backenwand) = 0 gebaut.
    ext_mm = Federdehnung (nur für Montagebilder/Prüfung; gedruckt wird ext_mm = 0)."""
    hx = CW / 2
    jaw_top = CT + PHONE_T
    z0, zt = SZ0, SZT
    xo = PW - FR_GAP
    xi = xo - FR_BAR
    # Rahmen: Holme, oberer und unterer Querholm
    fr = [rect(xi, -FR_L, xo, 0.5), rect(-xo, -FR_L, -xi, 0.5), rect(-xo, -3.0, xo, 0.5),
          rect(-xo, -FR_L, xo, -FR_L + 3.0)]
    frame = ext(CrossSection.batch_boolean(fr, OpType.Add), zt - z0, z0)
    # Langlöcher in den Holmen für den Stift (Stift relativ zur Backe: -D_REST-17 .. -D_REST+1)
    sl0, sl1 = -D_REST - 18.5, -D_REST + 1.5
    slot = rounded(rect(sl0, PIN_Z - PIN_R - 0.25, sl1, PIN_Z + PIN_R + 0.25), PIN_R + 0.2)
    slot = slot + poly([(sl0 + 1.75, PIN_Z + 1.75), (sl1 - 1.75, PIN_Z + 1.75), (sl1 - 1.75 - 1.0, PIN_Z + 2.75),
                        (sl0 + 1.75 + 1.0, PIN_Z + 2.75)])
    frame = frame - ext_axis(slot, -xo - 1, xo + 1, "x")
    # Führungsleisten
    rails = [ext_axis(rail_profile(), -FR_L + 3.0, 0.5, "y")]
    rails.append(rails[0].mirror((1, 0, 0)))
    # Feder mit Auge
    sp_cs, eye_c = spring_layout(ext_mm)
    spring = ext(sp_cs, zt - z0, z0)
    spring = spring - ext_axis(teardrop(PIN_R + 0.2, eye_c, PIN_Z), -5, 5, "x")
    # Backe
    jaw = ext_axis(poly([(0, z0), (JAW_T, z0), (JAW_T, jaw_top - 1.0), (JAW_T - 1.0, jaw_top),
                         (-LIP, jaw_top), (-LIP, jaw_top - 1.4), (0, jaw_top - 1.4 - LIP)]), -hx, hx, "x")
    # Griffmulde oben auf der Backe (Rillen zum Aufziehen)
    grip = [Manifold.cube((CW - 6, 0.8, 0.6)).translate((-hx + 3, 0.6 + 1.0 * k, jaw_top - 0.59)) for k in range(2)]
    return Manifold.batch_boolean([frame, spring, jaw] + rails, OpType.Add) - Manifold.batch_boolean(grip, OpType.Add)


def build_pin():
    """Steckstift Ø 3, liegend gedruckt (Unterseite abgeflacht), mit Grifflasche. Achse = x, Kopf bei +x."""
    L = CW + 0.5
    rod = Manifold.cylinder(L, PIN_R, PIN_R, 32).transform([[0, 0, -1, 0], [0, 1, 0, 0], [1, 0, 0, 0]])
    rod = rod.translate((CW / 2 + 0.3, 0, PIN_R))             # von x = CW/2+0.3 bis -CW/2+...
    rod = rod.trim_by_plane((0, 0, 1), 0.25)                  # flache Unterseite
    tip = Manifold.cube((1.0, 4.0, 4.0), center=True)         # Spitze leicht anfasen: über Kegel
    cone = Manifold.cylinder(1.2, PIN_R, PIN_R - 0.6, 32).transform([[0, 0, -1, 0], [0, 1, 0, 0], [1, 0, 0, 0]])
    rod = rod.trim_by_plane((1, 0, 0), -(CW / 2 - 0.2 - 1.2)) + cone.translate((-(CW / 2 - 0.2 - 1.2), 0, PIN_R)).trim_by_plane((0, 0, 1), 0.25)
    head = Manifold.cube((2.4, 8.0, 3.6)).translate((CW / 2 + 0.3, -4.0, 0))
    del tip
    return rod + head


# ---------------------------------------------------------------- Neiger
def build_tilter():
    """Gelenkstück in Welt-Koordinaten (Neigeachse = X-Achse durch 0, Handy vorne = -y)."""
    hw = PEG / 2
    zc = ARM_H
    y_back = FRONT_Y - 0.2                      # Rückseite Klemme liegt hier an
    eye = circle(EYE_R)
    blk = rounded(rect(y_back, zc - 7, y_back + 8.0, zc + 7), 1.5)
    arm = (eye + blk).hull()
    hole = circle(HOLE_R)
    prof = arm - hole
    body = ext_axis(prof, -hw, hw, "x")
    # Vierkantzapfen nach vorne (-y)
    peg_cs = rounded(rect(y_back - PEG_L, zc - hw, y_back + 0.5, zc + hw), 0.0)
    peg = ext_axis(peg_cs, -hw, hw, "x")
    # Zapfen vorne anfasen (Einführhilfe)
    ch = ext_axis(poly([(y_back - PEG_L - 1, zc - hw - 1), (y_back - PEG_L + 0.6, zc - hw - 1),
                        (y_back - PEG_L - 1, zc - hw + 0.6)]), -hw - 1, hw + 1, "x")
    ch2 = ext_axis(poly([(y_back - PEG_L - 1, zc + hw + 1), (y_back - PEG_L + 0.6, zc + hw + 1),
                         (y_back - PEG_L - 1, zc + hw - 0.6)]), -hw - 1, hw + 1, "x")
    t = body + peg - ch - ch2
    return t


# ---------------------------------------------------------------- Kopf
def leg_dir(az):
    a, s = np.radians(az), np.radians(SPLAY)
    return np.array([np.sin(s) * np.cos(a), np.sin(s) * np.sin(a), -np.cos(s)])


def leg_frame(az):
    """Rotationsmatrix: lokale z = Beinachse (nach unten-außen), lokale x = tangential."""
    d = leg_dir(az)
    a = np.radians(az)
    t = np.array([-np.sin(a), np.cos(a), 0.0])
    zl = -d                          # lokale +z zeigt ins Kopfinnere (nach oben)
    yl = np.cross(zl, t)
    return np.stack([t, yl, zl], 1)  # Spalten


def build_hub():
    z_top = HUB_H
    # Grundkörper: Zylinder mit gefaster Ober- und Unterkante
    body = Manifold.revolve(poly([(0, 0), (HUB_R - 1.5, 0), (HUB_R, 1.5), (HUB_R, z_top - 3),
                                  (HUB_R - 3, z_top), (0, z_top)]), 96)
    # Gabel
    zA = z_top + AXIS_DZ
    cheek = (circle(8.0, 0, zA) + rect(-8.0, z_top - 2, 8.0, zA)).hull()
    # Teardrop-Loch (Spitze nach oben, 45°)
    hr = HOLE_R
    td = circle(hr, 0, zA) + poly([(-hr * 0.707, zA + hr * 0.707), (hr * 0.707, zA + hr * 0.707), (0, zA + hr * 1.414)])
    ch = cheek - td
    xi = PEG / 2 + FORK_GAP
    c1 = ext_axis(ch, xi, xi + CHEEK_T, "x")
    c2 = ext_axis(ch, -xi - CHEEK_T, -xi, "x")
    body = body + c1 + c2
    # Beinbuchsen
    socks = []
    for az in LEG_AZ:
        R = leg_frame(az)
        a = np.radians(az)
        p0 = np.array([SOCK_R0 * np.cos(a), SOCK_R0 * np.sin(a), 0.0])
        w, t = LEG_W / 2 + SOCK_CL, LEG_T / 2 + SOCK_CL
        # Quader von -5 (unter dem Boden) bis SOCK_DEPTH entlang Achse, Ende spitz (Dach 45°)
        box = Manifold.cube((2 * w, 2 * t, SOCK_DEPTH + 8), center=False).translate((-w, -t, -8))
        roof = ext_axis(poly([(-w, 0), (w, 0), (0, w)]), -t, t, "y").translate((0, 0, SOCK_DEPTH))
        s = box + roof
        M = np.hstack([R, p0[:, None]])
        socks.append(s.transform(M.tolist()))
    body = body - Manifold.batch_boolean(socks, OpType.Add)
    body = body.trim_by_plane((0, 0, 1), 0.0)
    return chamfer_bottom(body, 0.4)


# ---------------------------------------------------------------- Bein
def build_leg():
    """Flach liegend: Länge entlang x, Breite y (LEG_W), Höhe z (LEG_T)."""
    L = LEG_L
    cs = poly([(0, -LEG_W / 2 + 0.6), (0.6, -LEG_W / 2), (L - 6, -LEG_W / 2), (L, -LEG_W / 2 + 1.5),
               (L, LEG_W / 2 - 1.5), (L - 6, LEG_W / 2), (0.6, LEG_W / 2), (0, LEG_W / 2 - 0.6)])
    leg = ext(cs, LEG_T)
    # Steckende anfasen (oben) -> leichtes Einführen
    ch = ext_axis(poly([(-1, LEG_T + 1), (-1, LEG_T - 0.8), (0.8, LEG_T + 1)]), -10, 10, "x")
    ch = ch.transform([[0, 1, 0, 0], [1, 0, 0, 0], [0, 0, 1, 0]])
    leg = leg - ch
    # Griffrillen
    grooves = [Manifold.cube((1.0, LEG_W + 2, 0.6)).translate((x, -LEG_W / 2 - 1, LEG_T - 0.6))
               for x in np.arange(30, 70, 3.0)]
    leg = leg - Manifold.batch_boolean(grooves, OpType.Add)
    # Fuß: Unterseite schräg (liegt bei Spreizung flach auf)
    return chamfer_bottom(leg, 0.4)


# ---------------------------------------------------------------- Schraube & Mutter
GRIP_L = 2 * CHEEK_T + PEG + 2 * FORK_GAP


def build_screw():
    head = knurl_disc(10.0, 6.0)
    shank = threaded_rod(SCR_R, 5.9, 6.0 + GRIP_L + 7.0)
    return head + shank


def build_nut():
    n = knurl_disc(9.0, 6.5)
    hole = threaded_rod(SCR_R + TH_CL, -1.0, 7.5)
    # Mutterloch: Gewinde mit Spiel vom Körper abziehen (Gewinde des Lochs = Gegenstück)
    return n - hole


# ---------------------------------------------------------------- Montage
def rot_x(deg):
    a = np.radians(deg)
    return np.array([[1, 0, 0], [0, np.cos(a), -np.sin(a)], [0, np.sin(a), np.cos(a)]])


def rot_y(deg):
    a = np.radians(deg)
    return np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]])


def tf(m, R, t):
    return m.transform(np.hstack([R, np.array(t, float)[:, None]]).tolist())


def clamp_to_world(rot_deg, tilt_deg):
    """Klemmen-Koordinaten (x quer, v=y Öffnung, z nach vorne) -> Welt (Achse durch 0, Handy vorne -y).
    rot_deg: 0 = Klemme senkrecht (Handy quer), 90 = waagrecht (Handy hoch), 45 = schräg."""
    # Klemme: z (nach vorne) -> -y Welt; v -> +z Welt; Drehpunkt bei v=V_C, z=0
    base = np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0]], float)   # Spalten: x->x, v->z, z->-y
    Rr = np.array([[np.cos(np.radians(rot_deg)), 0, -np.sin(np.radians(rot_deg))],
                   [0, 1, 0],
                   [np.sin(np.radians(rot_deg)), 0, np.cos(np.radians(rot_deg))]])  # Drehung um y (Zapfenachse)
    R = rot_x(-tilt_deg) @ Rr @ base
    piv = np.array([0, FRONT_Y - 0.2 + 0.0, ARM_H])
    t = rot_x(-tilt_deg) @ piv - R @ np.array([0, V_C, 0])
    return R, t


def assembly(parts, rot_deg=90, tilt_deg=15, phone_w=72.0, phone_h=150.0, phone=True):
    hub, leg, tilter, clamp, slider, screw, nut = (parts[k] for k in
                                                     ["kopf", "bein", "neiger", "klemme", "schieber", "schraube", "mutter"])
    zA = HUB_H + AXIS_DZ
    # Höhe: Bein ragt SOCK_DEPTH in die Buchse; Fuß auf z=0
    hz = 0.0
    out = {}
    out["kopf"] = hub.translate((0, 0, hz))
    legs = []
    for az in LEG_AZ:
        R = leg_frame(az)
        a = np.radians(az)
        p0 = np.array([SOCK_R0 * np.cos(a), SOCK_R0 * np.sin(a), hz])
        # Bein lokal: Länge x, Breite y, Dicke z -> Achse: lokale z der Buchse
        lg = leg.translate((0, 0, -LEG_T / 2))
        # Bein-x (Länge, 0 = Steckende) -> lokal -z (aus der Buchse heraus), Bein-y -> lokal x, Bein-z -> lokal y
        Lm = np.array([[0, 1, 0], [0, 0, 1], [-1, 0, 0]], float)
        lg = tf(lg, Lm, (0, 0, SOCK_DEPTH))
        legs.append(tf(lg, R, p0))
    out["beine"] = Manifold.batch_boolean(legs, OpType.Add)
    Rt = rot_x(-tilt_deg)
    tw = tf(tilter, Rt, (0, 0, 0)).translate((0, 0, hz + zA))
    out["neiger"] = tw
    R, t = clamp_to_world(rot_deg, tilt_deg)
    out["klemme"] = tf(clamp, R, t).translate((0, 0, hz + zA))
    J, ext_mm = jaw_pos(phone_w)
    sl = build_slider(max(ext_mm, 0.0)) if abs(ext_mm) > 1e-6 else slider
    out["schieber"] = tf(sl.translate((0, J, 0)), R, t).translate((0, 0, hz + zA))
    pin = parts.get("stift")
    if pin is not None:
        pv = PIN_V[size_index(phone_w)]
        out["stift"] = tf(pin.translate((0, pv, PIN_Z - PIN_R)), R, t).translate((0, 0, hz + zA))
    # Schraube: Achse x, Kopf an +x
    xi = PEG / 2 + FORK_GAP + CHEEK_T
    Rs = rot_y(-90)
    out["schraube"] = tf(screw, Rs, (xi + 6.0, 0, 0)).translate((0, 0, hz + zA))
    out["mutter"] = tf(nut, rot_y(90), (-xi - 6.5, 0, 0)).translate((0, 0, hz + zA))
    if phone:
        # Handy im Klemmen-System: x quer (Länge), v 0..phone_w, z CT..CT+8.5
        ph = rounded_box_phone(phone_h, phone_w)
        out["handy"] = tf(ph, R, t).translate((0, 0, hz + zA))
    dz = -out["beine"].bounding_box()[2]
    return {k: m.translate((0, 0, dz)) for k, m in out.items()}


def rounded_box_phone(ph_h, ph_w):
    cs = rounded(rect(-ph_h / 2, 0.0, ph_h / 2, ph_w), 8.0)
    return ext(cs, 8.5, CT + 0.05)


# ---------------------------------------------------------------- Prüfungen
def checks(parts):
    clamp, slider = parts["klemme"], parts["schieber"]
    print("\nPrüfungen:")
    ok = True
    pin = parts["stift"]
    for w in [58, 63.9, 64, 70, 75, 81, 82, 88, 93.9]:
        J, e = jaw_pos(w)
        k = size_index(w)
        for extra, txt in [(0.0, "Handy drin"), (INSERT, "aufgezogen")]:
            s = build_slider(e + extra).translate((0, J + extra, 0))
            pn = pin.translate((0, PIN_V[k], PIN_Z - PIN_R))
            col = (clamp ^ s).volume() + (pn ^ s).volume() + (pn ^ clamp).volume()
            ov = (FR_L - (J + extra - LB))
            F = 0.66 * (e + extra)
            strain = 3 * SP_T * ((e + extra) / SP_N) / (2 * SP_HX - SP_T) ** 2 * 100
            print(f"  Handy {w:5.1f} mm Loch {k + 1} {txt:10s}: Kollision {col:.3f} mm³ | Feder {e + extra:4.1f} mm"
                  f" ≈ {F:4.1f} N, Dehnung {strain:.2f} % | Führung {ov:4.1f} mm")
            ok &= col < 0.05 and e >= 0 and strain < 1.8 and ov > 10
    # Zapfen in Buchse (bei 0°, 45°, 90°)
    tilt = parts["neiger"]
    for rot in [0, 45, 90]:
        R, t = clamp_to_world(rot, 0)
        c = tf(clamp, R, t)
        col = (c ^ tilt).volume()
        print(f"  Klemme {rot:3d}° auf Zapfen: Überschneidung {col:.3f} mm³, Spalt {c.min_gap(tilt, 1.0):.2f} mm")
        ok &= col < 0.05
    # Neiger zwischen Gabel in mehreren Winkeln
    hub = parts["kopf"].translate((0, 0, -(HUB_H + AXIS_DZ)))
    for tl in [-10, 0, 20, 40, 60, 75]:
        tw = tf(tilt, rot_x(-tl), (0, 0, 0))
        col = (hub ^ tw).volume()
        print(f"  Neigung {tl:3d}°: Kollision Kopf/Neiger {col:.3f} mm³")
        ok &= col < 0.05
    return ok


def stability(a, phone_g=200.0):
    """Abstand (mm) des Gesamtschwerpunkts zum Rand des Standdreiecks (positiv = steht)."""
    def cm(m):
        return T_(m).center_mass, m.volume()
    cp, _ = cm(a["handy"])
    rest = [cm(a[k]) for k in ["kopf", "beine", "neiger", "klemme", "schieber"]]
    w = [v * 1.24e-3 * 0.35 for _, v in rest]
    c = (cp * phone_g + sum(ci * wi for (ci, _), wi in zip(rest, w))) / (phone_g + sum(w))
    v = T_(a["beine"]).vertices
    sel = v[v[:, 2] < 1.0]
    feet = [sel[np.argmax(sel[:, :2] @ np.array([np.cos(np.radians(az)), np.sin(np.radians(az))])), :2] for az in LEG_AZ]
    F, marg = np.array(feet), []
    for i in range(3):
        p1, p2, o = F[i], F[(i + 1) % 3], F[(i + 2) % 3]
        e = p2 - p1
        n = np.array([e[1], -e[0]]) / np.linalg.norm(e)
        if (o - p1) @ n < 0:
            n = -n
        marg.append((c[:2] - p1) @ n)
    return min(marg)


T_ = to_tm
COLORS = {"stift": "#f2c230", "kopf": "#2a6fd6", "beine": "#2a6fd6", "neiger": "#d33333", "klemme": "#d33333", "schieber": "#f2c230",
          "schraube": "#f0f0f0", "mutter": "#f0f0f0", "handy": "#333333"}


def print_layout(P):
    """Teile in Druckausrichtung, auf Z=0."""
    def bed(m):
        return m.translate((0, 0, -m.bounding_box()[2]))
    return {
        "druck1_kopf": bed(P["kopf"]),
        "druck2_bein-3x": bed(P["bein"]),
        "druck3_neiger": bed(tf(P["neiger"], rot_y(-90), (0, 0, 0))),
        "druck4_klemme": bed(P["klemme"]),
        "druck5_schieber": bed(P["schieber"]),
        "druck6_schraube": bed(P["schraube"]),
        "druck7_mutter": bed(P["mutter"]),
        **({"druck8_stift": bed(P["stift"])} if "stift" in P else {}),
    }


def plate(lay):
    """Alles auf eine 180er-Platte legen (3 Beine)."""
    def at(m, x, y, rz=0):
        a = np.radians(rz)
        R = np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]])
        m = tf(m, R, (0, 0, 0))
        b = m.bounding_box()
        return m.translate((x - (b[0] + b[3]) / 2, y - (b[1] + b[4]) / 2, 0))
    items = [at(lay["druck2_bein-3x"], 0, 60 + 12 * k) for k in range(3)]
    items += [at(lay["druck4_klemme"], -60, -20, 0), at(lay["druck5_schieber"], -20, -15, 0),
              at(lay["druck1_kopf"], 32, -10), at(lay["druck3_neiger"], 30, 28, 0),
              at(lay["druck6_schraube"], 68, -45), at(lay["druck7_mutter"], 68, -15),
              at(lay["druck8_stift"], -60, 32, 0)]
    return items


def save_png(arr, path):
    from PIL import Image
    Image.fromarray((np.clip(arr, 0, 1) * 255).astype(np.uint8)).save(path)


def render_assembly(P, rot, tilt, path, azim=-62, elev=14):
    a = assembly(P, rot, tilt, 75, 160)
    meshes = {k: to_tm(m) for k, m in a.items()}
    save_png(_render(meshes, COLORS, size=1100, elev=elev, azim=azim), path)


def collide_assembly(rot, tilt, pw, phh):
    a = assembly(PARTS, rot, tilt, pw, phh)
    fixed = a["kopf"] + a["beine"]
    mov = a["klemme"] + a["schieber"] + a["handy"]
    col = (fixed ^ mov).volume()
    zmin = a["handy"].bounding_box()[2]
    return col, zmin


def main():
    global PARTS
    OUT.mkdir(parents=True, exist_ok=True)
    PARTS = {"kopf": build_hub(), "bein": build_leg(), "neiger": build_tilter(), "klemme": build_clamp(),
             "schieber": build_slider(), "schraube": build_screw(), "mutter": build_nut(), "stift": build_pin()}
    ok = checks(PARTS)
    for rot, tilt, txt in [(90, 0, "Hochformat"), (90, 30, "Hochformat geneigt"), (45, 0, "schräg 45°"),
                           (45, 30, "schräg 45° geneigt"), (0, 0, "Querformat"), (0, 45, "Querformat geneigt")]:
        a = assembly(PARTS, rot, tilt, 78, 165)
        col = ((a["kopf"] + a["beine"]) ^ (a["klemme"] + a["schieber"] + a["handy"] + a["stift"])).volume()
        st = stability(a)
        print(f"  {txt:22s}: Kollision {col:5.2f} mm³ | Handy-Unterkante {a['handy'].bounding_box()[2]:5.1f} mm"
              f" | Standsicherheit {st:5.1f} mm Reserve")
        ok &= col < 0.05 and st > 5
    print()
    lay = print_layout(PARTS)
    probs = []
    for name, m in lay.items():
        tm = to_tm(m)
        n = len(m.decompose())
        if n != 1:
            probs.append(f"{name}: {n} Körper")
        probs += check(tm, name)
        tm.export(OUT / f"{NAME}_{name}.stl")
    pl = plate(lay)
    all_tm = trimesh.util.concatenate([to_tm(m) for m in pl])
    print("Platte gesamt:", all_tm.extents.round(1))
    all_tm.export(OUT / f"{NAME}_alles-auf-einer-platte.stl")
    render_assembly(PARTS, 90, 10, OUT / f"{NAME}_bild-1_hochformat.png")
    render_assembly(PARTS, 45, 10, OUT / f"{NAME}_bild-2_schraeg.png")
    render_assembly(PARTS, 0, 20, OUT / f"{NAME}_bild-3_querformat.png")
    a = assembly(PARTS, 90, 10, 75, 160, phone=False)
    save_png(_render({k: to_tm(m) for k, m in a.items()}, COLORS, size=1100, elev=20, azim=-150),
             OUT / f"{NAME}_bild-4_ohne-handy.png")
    cols = ["#2a6fd6"] * 3 + ["#d33333", "#f2c230", "#2a6fd6", "#d33333", "#f0f0f0", "#f0f0f0", "#f2c230"]
    save_png(_render({f"t{i}": to_tm(m) for i, m in enumerate(pl)}, {f"t{i}": c for i, c in enumerate(cols)},
                     size=1100, elev=55, azim=-90), OUT / f"{NAME}_bild-5_druckplatte.png")
    print("OK" if ok and not probs else f"FEHLER {probs}")
    return PARTS


if __name__ == "__main__":
    main()
