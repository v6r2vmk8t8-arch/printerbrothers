"""PB Lesezeichen: flaches Buch-Lesezeichen 48 x 160 mm mit Printer-Brothers-Logo.

Aufbau (AMS, 3 Farben):
- Basis schwarz, 1,6 mm dünn, Ecken gerundet, Oberkante als Bogen mit Loch für eine Kordel/Quaste.
- Oberseite: PB-Logo (grün + weiß) als bündiges Inlay, darunter "PRINTER BROTHERS" längs
  (von unten nach oben lesbar), grüne Zierlinie rundum und kleine "Layer-Linien" am Fuß.
- Farbwechsel nur in den obersten 3 Schichten (0,6 mm) -> wenig Abfall, Unterseite glatt schwarz
  (Textured Plate -> matte Struktur auf der Rückseite).
- Einfarbig: Grafik 0,4 mm graviert.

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
TEXT = "PRINTER BROTHERS"
TEXT_SIZE = 7.5
TEXT_Y = 67.0     # Mitte der Schrift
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
    # "Layer-Linien" am Fuß: 5 Streifen, nach unten hin breiter (wie ein Druck, der wächst)
    stripes = CrossSection()
    y = 9.0
    for i in range(5):
        wid = 24.0 - i * 4.0                       # unten breit, nach oben schmaler
        stripes += CrossSection.square((wid, 1.0), center=True).translate((0, y + i * 2.2 + 0.5))
    return green + frame + stripes, white


def text_3d(z, h):
    m = FM.text_relief(TEXT, TEXT_SIZE, 0, 0, 0, h, bold=True)
    return m.rotate((0, 0, 90)).translate((0, TEXT_Y, z))   # liest von unten nach oben


def build():
    plate2d = outline() - hole()
    plate = Manifold.extrude(plate2d, T)
    g2d, w2d = graphics()

    def layer(depth):
        z0 = T - depth
        g = Manifold.extrude(g2d, depth).translate((0, 0, z0)) + text_3d(z0, depth)
        w = Manifold.extrude(w2d, depth).translate((0, 0, z0))
        g = g ^ plate                              # sicher innerhalb der Platte
        w = (w ^ plate) - g
        return g, w

    g, w = layer(INLAY)
    base = plate - g - w
    eg, ew = layer(ENGRAVE)
    engraved = plate - eg - ew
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
