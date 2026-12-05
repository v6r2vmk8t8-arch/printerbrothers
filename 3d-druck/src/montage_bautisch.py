"""Montage-Anleitung Noppen-Bautisch als Bild -> 3d-druck/noppen-bautisch/pb-noppen-bautisch_montage.jpg

Aufruf:  python3 3d-druck/src/montage_bautisch.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, str(Path(__file__).parent))
import pb_noppen_bautisch as B  # noqa: E402

_argv = sys.argv
sys.argv = [sys.argv[0]]
import shop_renders as S  # noqa: E402
sys.argv = _argv

from manifold3d import Manifold  # noqa: E402

OUT = B.ROOT / "3d-druck/noppen-bautisch/pb-noppen-bautisch_montage.jpg"
BLACK, PANEL, WHITE, NEW, ARROW = "#2b2b2b", "#3a3a3a", "#EFEAE0", "#F2A900", "#D8231F"
FB = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"
FM = "/usr/share/fonts/opentype/inter/Inter-Medium.otf"


def arrow(p0, p1, r=1.6):
    """Roter 3D-Pfeil von p0 nach p1 (mm)."""
    p0, p1 = np.array(p0, float), np.array(p1, float)
    v = p1 - p0
    L = np.linalg.norm(v)
    head = min(4.5 * r, L * 0.45)
    shaft = trimesh.creation.cylinder(r, L - head, sections=24)
    shaft.apply_translation((0, 0, (L - head) / 2))
    cone = trimesh.creation.cone(2.4 * r, head, sections=24)
    cone.apply_translation((0, 0, L - head))
    m = trimesh.util.concatenate([shaft, cone])
    m.apply_transform(trimesh.geometry.align_vectors((0, 0, 1), v / L))
    m.apply_translation(p0)
    return m


def tm(m):
    return B.tm(m)


def flip(m):
    """Auf den Kopf drehen (für die Ansicht von unten)."""
    return m.rotate((180, 0, 0))


def parts_view():
    pin = B.stift()
    items = [pin.translate((0, 0, 0)), pin.translate((0, 14, 0))]
    keys = [B.key_part().translate((45 + (k % 2) * 30, (k // 2) * 20 - 4, 0)) for k in range(4)]
    return [(tm(Manifold.compose(items)), NEW, 0.5), (tm(Manifold.compose(keys)), NEW, 0.5)]


def step1():
    """Ständer zwischen die Lagerböcke legen, Stifte von außen einschieben."""
    base = B.bauplatte()
    panel = B.rot_panel(B.staender(), 60)
    pin = B.stift()
    gap = 38.0
    pl = pin.translate((0.1 - gap, B.Y_AXIS, B.Z_AXIS))
    pr = pin.rotate((0, 0, 180)).translate((B.W - 0.1 + gap, B.Y_AXIS, B.Z_AXIS))
    a1 = arrow((-gap + 2, B.Y_AXIS, B.Z_AXIS + 10), (-3, B.Y_AXIS, B.Z_AXIS + 10), 1.6)
    a2 = arrow((B.W + gap - 2, B.Y_AXIS, B.Z_AXIS + 10), (B.W + 3, B.Y_AXIS, B.Z_AXIS + 10), 1.6)
    out = [(tm(base), BLACK, 0.35), (tm(panel), PANEL, 0.35), (tm(pl + pr), NEW, 0.55),
           (a1, ARROW, 0.3), (a2, ARROW, 0.3)]
    # Nahansicht der linken Ecke
    crop = B.box(-1, 45, B.Y_AXIS - 30, B.D + 1, -1, 80)
    zoom = [(tm(base ^ crop), BLACK, 0.35), (tm(panel ^ crop), PANEL, 0.35),
            (tm(pl), NEW, 0.55), (a1, ARROW, 0.3)]
    return out, zoom


def step2():
    """Platten umdrehen, nebeneinander legen, Keile in die Schwalbenschwanz-Taschen drücken."""
    base, left, right = B.bauplatte(), B.faecher(-B.SIDE_W, 2), B.faecher(B.W, 3)
    lift = 45.0
    keys, arrows = [], []
    for xj in (0.0, B.W):
        for y in B.KEY_Y:
            keys.append(B.key_part().translate((xj, y, -lift)))
            arrows.append((xj, y))
    out = [(tm(flip(base)), BLACK, 0.35), (tm(flip(left + right)), "#333333", 0.35),
           (tm(flip(Manifold.compose(keys))), NEW, 0.55)]
    for xj, y in arrows:   # nach dem Umdrehen: y -> -y, z -> -z
        out.append((arrow((xj, -y, lift + 30), (xj, -y, lift + 6), 2.6), ARROW, 0.3))
        out.append((arrow((xj, -y, lift - 6), (xj, -y, 8), 2.6), ARROW, 0.3))
    return out


def step3():
    """Schalen auf die Noppen stecken."""
    base, panel = B.bauplatte(), B.rot_panel(B.staender(), B.OPEN_DEG)
    sides = B.faecher(-B.SIDE_W, 2) + B.faecher(B.W, 3)
    lift = 34.0
    bins, arrows = [], []
    for p in B.pockets(-B.SIDE_W, 2) + B.pockets(B.W, 3):
        bins.append(B.schale(*p).translate((0, 0, B.BASE_H + lift)))
        cx, cy = (p[0] + p[1]) / 2, (p[2] + p[3]) / 2
        top = B.BASE_H + lift + B.BIN_H
        arrows.append(arrow((cx, cy, top + 42), (cx, cy, top + 6), 2.8))
    out = [(tm(base), BLACK, 0.35), (tm(sides), BLACK, 0.35), (tm(panel), PANEL, 0.35),
           (tm(Manifold.compose(bins)), WHITE, 0.3)]
    out += [(a, ARROW, 0.3) for a in arrows]
    return out


def panel_img(img, num, title, text, size=1000, cap=250):
    im = img.convert("RGB").resize((size, size), Image.LANCZOS)
    c = Image.new("RGB", (size, size + cap), "white")
    c.paste(im, (0, 0))
    d = ImageDraw.Draw(c)
    if num:
        d.ellipse((28, 28, 128, 128), fill=(216, 35, 31))
        f = ImageFont.truetype(FB, 64)
        w = d.textlength(str(num), font=f)
        d.text((78 - w / 2, 36), str(num), font=f, fill="white")
    d.text((36, size + 18), title, font=ImageFont.truetype(FB, 44), fill=(25, 25, 28))
    y = size + 78
    for line in text:
        d.text((36, y), line, font=ImageFont.truetype(FM, 31), fill=(60, 62, 66))
        y += 40
    return c


def main():
    print("Teile …")
    p0 = panel_img(S.render(parts_view(), 45, -60, fill=0.75), 0, "Kleinteile (Druck 7)",
                   ["2 × Steckstift fürs Scharnier, 4 × Keil zum Verbinden.",
                    "Keine Schrauben, kein Kleber nötig.",
                    "Stifte liegend drucken (flache Seite nach unten)."])
    d = ImageDraw.Draw(p0)
    d.text((140, 200), "2 × Stift", font=ImageFont.truetype(FB, 40), fill=(25, 25, 28))
    d.text((600, 200), "4 × Keil", font=ImageFont.truetype(FB, 40), fill=(25, 25, 28))
    print("Schritt 1 …")
    s1, zoom = step1()
    i1 = S.render(s1, 30, 150, fill=0.88)
    z1 = S.render(zoom, 22, 165, fill=0.85).resize((430, 430), Image.LANCZOS)
    i1 = i1.resize((1000, 1000), Image.LANCZOS)
    ImageDraw.Draw(i1).rectangle((556, 556, 994, 994), outline=(216, 35, 31), width=5)
    i1.paste(z1, (560, 560))
    p1 = panel_img(i1, 1, "Ständer einsetzen",
                   ["Ständer mit der Rolle zwischen die beiden Lagerböcke",
                    "hinten legen. Auf beiden Seiten einen Stift von außen bis",
                    "zum Anschlag eindrücken – der Kopf verschwindet in der",
                    "Senkung. Kasten: Nahansicht linke Seite."])
    print("Schritt 2 …")
    p2 = panel_img(S.render(step2(), 40, -60, fill=0.9), 2, "Platten verbinden (von unten)",
                   ["Bauplatte und beide Noppenplatten umdrehen und dicht",
                    "nebeneinanderlegen. Die 4 Keile in die Taschen an den",
                    "Stoßkanten drücken. Wieder umdrehen – die Stiftköpfe",
                    "sind jetzt von den Noppenplatten verdeckt."])
    print("Schritt 3 …")
    p3 = panel_img(S.render(step3(), 30, -58, fill=0.9), 3, "Schalen aufstecken",
                   ["Schalen wie Bausteine auf die Noppenplatten drücken – sie",
                    "passen überall im Raster, auch auf die Bauplatte. Abnehmen:",
                    "am Rand anheben. Ständer aufklappen, Anleitung in die",
                    "Rinne stellen – fertig!"])
    W, cap, head = 1000, 250, 170
    sheet = Image.new("RGB", (2 * W + 60, head + 2 * (W + cap) + 60), "white")
    d = ImageDraw.Draw(sheet)
    d.text((40, 36), "Noppen-Bautisch · Zusammenbau", font=ImageFont.truetype(FB, 66), fill=(20, 20, 22))
    d.text((42, 116), "Printer Brothers", font=ImageFont.truetype(FM, 32), fill=(110, 112, 118))
    for k, p in enumerate((p0, p1, p2, p3)):
        x, y = 20 + (k % 2) * (W + 20), head + (k // 2) * (W + cap + 20)
        sheet.paste(p, (x, y))
        d.rectangle((x, y, x + W - 1, y + W + cap - 1), outline=(220, 220, 224), width=2)
    sheet.save(OUT, quality=90)
    print("→", OUT)


if __name__ == "__main__":
    main()
