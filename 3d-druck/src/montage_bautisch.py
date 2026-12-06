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
    return [(tm(Manifold.compose([pin, pin.translate((0, 14, 0))])), NEW, 0.5)]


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
    """Noppenplatten von vorne in die Nuten der Bauplatte schieben."""
    base, panel = B.bauplatte(), B.rot_panel(B.staender(), B.OPEN_DEG)
    left, right = B.faecher(-B.SIDE_W, 2), B.faecher(B.W, 3)
    sh = 70.0
    out = [(tm(base), BLACK, 0.35), (tm(panel), PANEL, 0.35),
           (tm(left.translate((0, -sh, 0)) + right.translate((0, -sh, 0))), "#3c3c3c", 0.35)]
    for xc in (-B.SIDE_W / 2, B.W + B.SIDE_W / 2):
        out.append((arrow((xc, -sh - 20, 30), (xc, -sh + 60, 30), 4.0), ARROW, 0.3))
    # Nahansicht: rechte Stoßkante von vorne, Platte halb eingeschoben
    crop = B.box(B.W - 16, B.W + 16, 0, 40, -1, 30)
    pl = right.translate((0, -34, 0)) ^ B.box(B.W - 16, B.W + 16, -34, 6, -1, 30)
    zoom = [(tm(base ^ crop), BLACK, 0.35), (tm(pl), "#8a8a8a", 0.35),
            (arrow((B.W + 2, -44, 3), (B.W + 2, -24, 3), 1.2), ARROW, 0.3)]
    return out, zoom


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


def profil_skizze(size=400):
    """Querschnitt von vorne: Bauplatte (links) mit Nut, Noppenplatte (rechts) mit Leiste."""
    sc, ox, oy = 21.0, size / 2, size * 0.68
    P = lambda u, v: (ox - u * sc, oy - v * sc)          # u > 0 = in die Bauplatte (nach links)
    im = Image.new("RGB", (size, size), (243, 239, 233))
    d = ImageDraw.Draw(im)
    d.rectangle((*P(9, 8), *P(0, 0)), fill=(40, 40, 42))                      # Bauplatte
    g = B._rail_cs(B.RAIL_CL) ^ B.CrossSection.square((B.RAIL_W + 2, 9)).translate((0, 0))
    for poly in g.to_polygons():
        d.polygon([P(u, v) for u, v in poly], fill=(243, 239, 233))
    d.rectangle((*P(0, 8), *P(-8, 0)), fill=(150, 150, 152))                  # Noppenplatte
    r = B._rail_cs()
    for poly in r.to_polygons():
        d.polygon([P(u, v) for u, v in poly], fill=(150, 150, 152))
    d.line((*P(10, 0), *P(-9, 0)), fill=(120, 110, 100), width=2)
    f = ImageFont.truetype(FB, 26)
    d.text((14, 16), "Bauplatte", font=f, fill=(25, 25, 28))
    d.text((size - 175, 16), "Noppenplatte", font=ImageFont.truetype(FB, 23), fill=(25, 25, 28))
    d.text((14, oy + 18), "Leiste in der Nut (von vorne)", font=ImageFont.truetype(FM, 22), fill=(60, 60, 64))
    return im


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
    p0 = panel_img(S.render(parts_view(), 45, -60, fill=0.55), 0, "Kleinteile (Druck 7)",
                   ["2 × Steckstift fürs Scharnier – das sind alle Kleinteile.",
                    "Keine Schrauben, kein Kleber nötig: Die Platten werden",
                    "über angedruckte Leisten zusammengeschoben.",
                    "Stifte liegend drucken (flache Seite nach unten)."])
    d = ImageDraw.Draw(p0)
    d.text((380, 170), "2 × Stift", font=ImageFont.truetype(FB, 44), fill=(25, 25, 28))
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
    s2, z2 = step2()
    i2 = S.render(s2, 32, -62, fill=0.9).resize((1000, 1000), Image.LANCZOS)
    zi = profil_skizze(400)
    ImageDraw.Draw(i2).rectangle((586, 26, 994, 434), outline=(216, 35, 31), width=5)
    i2.paste(zi, (590, 30))
    p2 = panel_img(i2, 2, "Noppenplatten einschieben",
                   ["Die Leiste unten an der Noppenplatte vorne in die Nut der",
                    "Bauplatte setzen und nach hinten schieben bis zum Anschlag.",
                    "Hält seitlich und nach oben – lösen nur nach vorne.",
                    "Die Stiftköpfe sind jetzt verdeckt. Kasten: Querschnitt."])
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
