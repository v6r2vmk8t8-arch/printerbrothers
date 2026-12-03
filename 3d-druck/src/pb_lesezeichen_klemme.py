"""PB Klemm-Lesezeichen (T-Form): Kopf mit erhabenem 3D-PB-Logo, Schaft als Büroklammer-Klemme.

- Kopf: schwarze Kontur, die dem Logo + Schriftzug folgt (Silhouette mit 3,5 mm Rand).
  Darauf erhaben (+1,2 mm): PB-Buchstaben grün, Düse weiß, "PRINTER BROTHERS" weiß.
- Schaft: U-Schlitz bildet eine Zunge (am Kopf befestigt, freie Spitze unten). Die Seite wird
  zwischen Zunge und Außenbügel geschoben, bis die Seitenkante am Kopf anliegt; der Kopf schaut
  oben aus dem Buch.
- Papierschonend: Schlitz 1,4 mm (klemmt nicht), Schlitzenden am Kopf mit Rundung Ø 3 mm
  (keine Kerbe), alle Schlitzkanten oben/unten 0,4 mm gefast, Zungenspitze rund und oben auf
  0,8 mm abgeschrägt (gleitet unter die Seite).
- Druck: flach, ohne Stützen. Farbwechsel nur in den erhabenen Schichten über 1,6 mm.

Aufruf:  python3 3d-druck/src/pb_lesezeichen_klemme.py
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

T = 1.6            # Plattendicke (Kopf + Schaft)
RELIEF = 1.2       # Höhe des 3D-Logos über der Platte
LOGO_W = 46.0      # Breite des Logos (PB + Düse)
TEXT = "PRINTER BROTHERS"
TEXT_SIZE = 5.0
TEXT_GAP = 3.0     # Abstand Logo -> Schriftzug
HEAD_RIM = 3.5     # Rand der Kopf-Silhouette um Logo/Schrift
# Schaft (Büroklammer)
STEM_W = 24.0
STEM_L = 88.0      # ab Kopf-Unterkante
WALL = 3.4         # Außenbügel
SLOT = 1.4
SLOT_END_D = 3.0
EDGE_CH = 0.4
RAMP_L = 9.0
RAMP_T = 0.8
TONGUE_W = STEM_W - 2 * WALL - 2 * SLOT
TONGUE_GAP_END = 3.6   # Abstand Zungenspitze -> Bügelende (Schlitz unten breiter, leichter Einfädeln)


def logo2d():
    KK.LOGO_R = 20.0
    green, white, _ = KK.load_logo()
    b = (green + white).bounds()
    sc = LOGO_W / (b[2] - b[0])
    green = green.translate((-(b[0] + b[2]) / 2, -b[1])).scale((sc, sc))
    white = white.translate((-(b[0] + b[2]) / 2, -b[1])).scale((sc, sc))
    return green, white


def text3d(y, z, h):
    return FM.text_relief(TEXT, TEXT_SIZE, 0, y, z, h, bold=True)


def layout():
    """Kopf-Elemente in 2D/3D. Kopf-Unterkante (Schaftansatz) liegt bei y = 0."""
    green, white = logo2d()
    t_y = HEAD_RIM + TEXT_SIZE / 2                 # Schrift unten im Kopf
    lg_y = HEAD_RIM + TEXT_SIZE + TEXT_GAP         # Logo darüber
    green, white = green.translate((0, lg_y)), white.translate((0, lg_y))
    txt = text3d(t_y, 0, 1.0)
    # 2D-Fußabdruck der Schrift (Projektion) für die Silhouette
    txt2d = CrossSection.square((1, 1))
    tb = txt.bounding_box()
    txt2d = CrossSection.square((tb[3] - tb[0], tb[4] - tb[1])).translate((tb[0], tb[1]))
    return green, white, t_y, txt2d


def head2d(green, white, txt2d):
    s = green + white + txt2d
    s = s.offset(7.0, JoinType.Round).offset(-7.0 + HEAD_RIM, JoinType.Round)   # schließen + Rand
    return s


def stem2d():
    r = STEM_W / 2
    body = CrossSection.square((STEM_W, STEM_L - r + 2)).translate((-r, -STEM_L + r))
    return body + CrossSection.circle(r).translate((0, -STEM_L + r))


def tongue2d():
    r = TONGUE_W / 2
    tip = -STEM_L + WALL + TONGUE_GAP_END
    body = CrossSection.square((TONGUE_W, -tip - r + 4)).translate((-r, tip + r))
    return body + CrossSection.circle(r).translate((0, tip + r))


def slot2d(extra=0.0):
    t = tongue2d()
    u = t.offset(SLOT + extra, JoinType.Round) - t.offset(-extra, JoinType.Round)
    # unten breiterer Einlauf: Bereich zwischen Zungenspitze und Bügel freistellen
    u += (stem2d().offset(-WALL + extra, JoinType.Round) - t.offset(-extra, JoinType.Round))
    u = u ^ CrossSection.square((STEM_W + 10, STEM_L + 10)).translate((-STEM_W / 2 - 5, -STEM_L - 10))
    xc = TONGUE_W / 2 + SLOT / 2
    for sx in (-1, 1):
        u += CrossSection.circle(SLOT_END_D / 2 + extra).translate((sx * xc, 0))
    return u


def slot_cutter():
    parts = [Manifold.extrude(slot2d(), T + 0.2).translate((0, 0, -0.1))]
    n = 4
    for i in range(n):
        c = EDGE_CH * (n - i) / n
        h = EDGE_CH / n
        sl = Manifold.extrude(slot2d(c), h + 0.01)
        parts.append(sl.translate((0, 0, i * h - 0.01)))
        parts.append(sl.translate((0, 0, T - (i + 1) * h)))
    return Manifold.batch_boolean(parts, OpType.Add)


def tip_ramp():
    tip = -STEM_L + WALL + TONGUE_GAP_END
    y0, y1 = tip - 1, tip + RAMP_L
    pts = [(y0, RAMP_T), (y1, T), (y1, T + 1), (y0, T + 1)]
    cs = CrossSection([[(z, y) for y, z in pts]])
    if cs.area() <= 0:
        cs = CrossSection([[(z, y) for y, z in pts[::-1]]])
    m = Manifold.extrude(cs, TONGUE_W + 2).translate((0, 0, -(TONGUE_W + 2) / 2)).rotate((0, -90, 0))
    return m ^ Manifold.extrude(tongue2d(), T + 2).translate((0, 0, -0.5))


def clean(m, vmin=0.5):
    return Manifold.batch_boolean([k for k in m.decompose() if k.volume() > vmin], OpType.Add)


def chamfer_bottom(cs, h=T, ch=0.4):
    """Platte mit 0,4-mm-Fase an der Unterkante (gegen Elefantenfuß)."""
    n = 4
    parts = [Manifold.extrude(cs, h - ch + 0.01).translate((0, 0, ch))]
    for i in range(n):
        parts.append(Manifold.extrude(cs.offset(-ch * (n - i) / n, JoinType.Round), ch / n + 0.01)
                     .translate((0, 0, i * ch / n)))
    return Manifold.batch_boolean(parts, OpType.Add)


def build():
    green, white, t_y, txt2d = layout()
    outline = head2d(green, white, txt2d) + stem2d()
    outline = outline.offset(-1.5, JoinType.Round).offset(1.5, JoinType.Round) \
                     .offset(1.5, JoinType.Round).offset(-1.5, JoinType.Round)   # Kehlen am Übergang
    plate = clean(chamfer_bottom(outline) - slot_cutter() - tip_ramp())
    z0 = T - 0.05                                                # 0,05 mm eingebettet -> verschmilzt
    g = Manifold.extrude(green.offset(-0.05, JoinType.Miter), RELIEF + 0.05).translate((0, 0, z0))
    w = Manifold.extrude(white.offset(-0.05, JoinType.Miter), RELIEF + 0.05).translate((0, 0, z0))
    w += text3d(t_y, z0, RELIEF + 0.05)
    base = plate - g - w
    return base, g, w


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    base, g, w = build()
    bb = (base + g + w).bounding_box()
    dx, dy = 90 - (bb[0] + bb[3]) / 2, 90 - (bb[1] + bb[4]) / 2
    pos = lambda m: KK.to_tm(m.translate((dx, dy, 0)))
    parts = {"schwarz": pos(base), "gruen": pos(g), "weiss": pos(w)}
    name = f"pb-lesezeichen-klemme_{round(bb[4] - bb[1])}mm"
    export_parts(parts, OUT / name, write_combined=True, write_preview=False)
    print(f"Masse PLA (1.24 g/cm³): {(base + g + w).volume() / 1000 * 1.24:.1f} g, "
          f"Maße {bb[3]-bb[0]:.1f} x {bb[4]-bb[1]:.1f} x {bb[5]-bb[2]:.1f} mm")
    preview(parts, OUT / "pb-lesezeichen-klemme_vorschau.png",
            colors={"schwarz": "#141416", "gruen": "#39FF14", "weiss": "#EDEDED"})


if __name__ == "__main__":
    main()
