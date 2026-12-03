"""PB Lesezeichen: flaches Buch-Lesezeichen 48 x 160 mm mit Printer-Brothers-Logo.

Aufbau (AMS, 3 Farben):
- Basis schwarz, 1,6 mm dünn, Ecken gerundet, Oberkante als Bogen mit Loch für eine Kordel/Quaste.
- Oberseite: PB-Logo (grün + weiß) als bündiges Inlay, darunter "PRINTER BROTHERS" längs
  (von unten nach oben lesbar), grüne Zierlinie rundum und kleine "Layer-Linien" am Fuß.
- Farbwechsel nur in den obersten 3 Schichten (0,6 mm) -> wenig Abfall, Unterseite glatt schwarz
  (Textured Plate -> matte Struktur auf der Rückseite).
- Einfarbig: Grafik 0,4 mm graviert.
- Seitenklemme (Prinzip Büroklammer): U-förmiger Schlitz bildet eine Zunge. Die Seite wird zwischen
  Zunge und Rahmen geschoben (Zunge hinter der Seite, Rahmen davor) bis an den Zungenansatz.
  Papierschonend: Schlitz 1,2 mm breit (klemmt nicht, reibt nur), Schlitzenden mit Rundung Ø 3 mm
  (keine Kerbe, an der die Seite einreißt), alle Schlitzkanten oben und unten 0,4 mm gefast,
  Zungenspitze rund und oben auf 0,8 mm abgeschrägt (gleitet unter die Seite statt zu schneiden).

Aufruf:  python3 3d-druck/src/pb_lesezeichen.py
"""
import sys
from pathlib import Path

import numpy as np
from manifold3d import CrossSection, JoinType, Manifold, OpType, set_circular_segments

sys.path.insert(0, str(Path(__file__).parent))
import pb_kaffeeklipp as KK  # noqa: E402  (Logo-Import, to_tm)
import pb_formel_modellbausatz as FM  # noqa: E402  (text_relief)

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import check, export_parts, preview  # noqa: E402

set_circular_segments(128)
OUT = ROOT / "3d-druck/lesezeichen"

W = 48.0          # Breite
L = 160.0         # Länge (Spitze des Bogens oben)
T = 1.6           # Dicke (8 Schichten à 0,2)
R_CORNER = 4.0    # Eckenradius unten
ARC_H = 10.0      # Höhe des Bogens oben
HOLE_D = 5.0      # Kordelloch
HOLE_Y = L - 9.0
INLAY = 0.6       # 3 Schichten
ENGRAVE = 0.4
LOGO_R = 19.0     # Radius des umschließenden Kreises (Logo inkl. Düse)
LOGO_Y = L - 31.0
TEXT_LINES = ("PRINTER", "BROTHERS")
TEXT_SIZE = 6.5
TEXT_Y = (55.0, 44.0)  # Mitte der beiden Zeilen
TONGUE_W = 14.0   # Breite der Klemmzunge
TONGUE_ROOT = 108.0  # Zungenansatz = Anschlag für die Seitenkante (darüber ragt das Logo aus dem Buch)
TONGUE_TIP = 68.0    # Unterkante der Zungenspitze
SLOT = 1.2        # Schlitzbreite
SLOT_END_D = 3.0  # Rundung am Schlitzende (Rissschutz)
EDGE_CH = 0.4     # Fase an den Schlitzkanten (oben + unten)
RAMP_L = 9.0      # Länge der Abschrägung an der Zungenspitze
RAMP_T = 0.8      # Restdicke an der Spitze
FRAME_IN = 2.6    # Abstand Zierlinie vom Rand
FRAME_W = 0.9     # Linienbreite (≥ 2 Extrusionsbreiten)


def outline(inset=0.0):
    """Umriss: unten gerundete Ecken, oben Kreisbogen. inset > 0 -> nach innen versetzt."""
    w2 = W / 2
    y_sh = L - ARC_H                              # Schulter (Beginn des Bogens)
    rc = (w2 ** 2 + ARC_H ** 2) / (2 * ARC_H)     # Radius des Bogens durch Schultern + Spitze
    cy = L - rc
    pts = []
    for k in range(9):                            # untere Ecken
        a = np.pi + np.pi / 2 * k / 8
        pts.append((-w2 + R_CORNER + R_CORNER * np.cos(a), R_CORNER + R_CORNER * np.sin(a)))
    for k in range(9):
        a = 1.5 * np.pi + np.pi / 2 * k / 8
        pts.append((w2 - R_CORNER + R_CORNER * np.cos(a), R_CORNER + R_CORNER * np.sin(a)))
    a0 = np.arctan2(y_sh - cy, w2)
    for a in np.linspace(a0, np.pi - a0, 60):     # Bogen oben
        pts.append((rc * np.cos(a), cy + rc * np.sin(a)))
    cs = CrossSection([pts])
    # Schulterknicke weich machen
    cs = cs.offset(-2.0, JoinType.Round).offset(2.0, JoinType.Round)
    if inset:
        cs = cs.offset(-inset, JoinType.Round)
    return cs


def hole():
    return CrossSection.circle(HOLE_D / 2).translate((0, HOLE_Y))


def tongue2d():
    r = TONGUE_W / 2
    body = CrossSection.square((TONGUE_W, TONGUE_ROOT - TONGUE_TIP - r + 5)).translate((-r, TONGUE_TIP + r))
    return body + CrossSection.circle(r).translate((0, TONGUE_TIP + r))


def slot2d(extra=0.0):
    """U-Schlitz um die Zunge, Enden am Ansatz mit großen Rundungen. extra: nach außen erweitern."""
    t = tongue2d()
    u = t.offset(SLOT + extra, JoinType.Round) - t.offset(-extra, JoinType.Round)
    u = u ^ CrossSection.square((W, TONGUE_ROOT)).translate((-W / 2, 0))
    xc = TONGUE_W / 2 + SLOT / 2
    for sx in (-1, 1):
        u += CrossSection.circle(SLOT_END_D / 2 + extra).translate((sx * xc, TONGUE_ROOT))
    return u


def slot_cutter():
    """Schlitz mit Fasen oben und unten (gestuft in 0,1-mm-Scheiben ≈ Schichthöhe)."""
    parts = [Manifold.extrude(slot2d(), T + 0.2).translate((0, 0, -0.1))]
    n = 4
    for i in range(n):
        c = EDGE_CH * (n - i) / n
        h = EDGE_CH / n
        sl = Manifold.extrude(slot2d(c), h + 0.01)
        parts.append(sl.translate((0, 0, i * h - 0.01)))            # unten
        parts.append(sl.translate((0, 0, T - (i + 1) * h)))         # oben
    return Manifold.batch_boolean(parts, OpType.Add)


def tip_ramp():
    """Keil, der die Zungenspitze oben abschrägt (druckbar: steigt nur an, kein Überhang)."""
    y0, y1 = TONGUE_TIP - 1, TONGUE_TIP + RAMP_L
    pts = [(y0, RAMP_T), (y1, T), (y1, T + 1), (y0, T + 1)]
    cs = CrossSection([[(z, y) for y, z in pts]])                    # in (z, y)-Ebene
    if cs.area() <= 0:
        cs = CrossSection([[(z, y) for y, z in pts[::-1]]])
    m = Manifold.extrude(cs, TONGUE_W + 2).translate((0, 0, -(TONGUE_W + 2) / 2))
    # Achsen umordnen: (z, y, x) -> (x, y, z)
    m = m.rotate((0, -90, 0))
    return m ^ Manifold.extrude(tongue2d(), T + 2).translate((0, 0, -0.5))


def graphics():
    """Grüne und weiße 2D-Flächen der Oberseite."""
    KK.LOGO_R = LOGO_R
    green, white, _ = KK.load_logo()
    b = (green + white).bounds()                  # Logo nach Bounding-Box mittig setzen
    dx, dy = -(b[0] + b[2]) / 2, LOGO_Y - (b[1] + b[3]) / 2
    green = green.offset(-0.06, JoinType.Miter).translate((dx, dy))
    white = white.offset(-0.06, JoinType.Miter).translate((dx, dy))
    frame = outline(FRAME_IN) - outline(FRAME_IN + FRAME_W)
    # Zierlinie oben um das Kordelloch herum aussparen (Ring um das Loch)
    ring = CrossSection.circle(HOLE_D / 2 + 2.4) - CrossSection.circle(HOLE_D / 2 + 1.5)
    ring = ring.translate((0, HOLE_Y))
    frame = frame - CrossSection.circle(HOLE_D / 2 + 3.2).translate((0, HOLE_Y)) + ring
    # grüne Kontur um den Klemmschlitz
    frame += slot2d(1.4 + FRAME_W) - slot2d(1.4)
    # "Layer-Linien" am Fuß: 5 Streifen, nach unten hin breiter (wie ein Druck, der wächst)
    stripes = CrossSection()
    y = 9.0
    for i in range(5):
        wid = 24.0 - i * 4.0                       # unten breit, nach oben schmaler
        stripes += CrossSection.square((wid, 1.0), center=True).translate((0, y + i * 2.2 + 0.5))
    return green + frame + stripes, white


def text_3d(z, h):
    return Manifold.batch_boolean([FM.text_relief(t, TEXT_SIZE, 0, y, z, h, bold=True)
                                   for t, y in zip(TEXT_LINES, TEXT_Y)], OpType.Add)


def clean(m, vmin=0.5):
    """Entfernt Null-Volumen-Splitter, die bei Booleans an schrägen Flächen entstehen."""
    keep = [k for k in m.decompose() if k.volume() > vmin]
    return Manifold.batch_boolean(keep, OpType.Add)


def build():
    plate2d = outline() - hole()
    plate = clean(Manifold.extrude(plate2d, T) - slot_cutter() - tip_ramp())
    g2d, w2d = graphics()

    def layer(depth):
        z0 = T - depth
        g = Manifold.extrude(g2d, depth).translate((0, 0, z0)) + text_3d(z0, depth)
        w = Manifold.extrude(w2d, depth).translate((0, 0, z0))
        g = g ^ plate                              # sicher innerhalb der Platte
        w = (w ^ plate) - g
        return g, w

    g, w = layer(INLAY)
    base = clean(plate - g - w)
    eg, ew = layer(ENGRAVE)
    engraved = clean(plate - eg - ew)
    return base, g, w, engraved


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    base, g, w, engraved = build()
    # aufs Bett legen: diagonal ist nicht nötig, 160 mm passen auf die A1 mini (180 mm)
    pos = lambda m: KK.to_tm(m.translate((90, 90 - L / 2, 0)))
    parts = {"schwarz": pos(base), "gruen": pos(g), "weiss": pos(w)}
    export_parts(parts, OUT / "pb-lesezeichen_160mm", write_combined=False, write_preview=False)
    eng = pos(engraved)
    check(eng, "einfarbig (graviert)", (180, 180, 180))
    eng.export(OUT / "pb-lesezeichen_160mm_einfarbig.stl")
    print(f"Masse PLA (1.24 g/cm³): {engraved.volume() / 1000 * 1.24:.1f} g")
    preview(parts, OUT / "pb-lesezeichen_vorschau.png",
            colors={"schwarz": "#141416", "gruen": "#39FF14", "weiss": "#EDEDED"})


if __name__ == "__main__":
    main()
