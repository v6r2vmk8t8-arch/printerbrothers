"""Vorschaubilder des Figuren-Regals -> 3d-druck/figuren-regal/pb-figuren-regal_bild-<n>.jpg"""
import sys
from multiprocessing import Pool
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import pb_figuren_regal as F  # noqa: E402
from manifold3d import Manifold  # noqa: E402
from PIL import Image  # noqa: E402

_argv, sys.argv = sys.argv, [sys.argv[0]]
import shop_renders as S  # noqa: E402
sys.argv = _argv

SCHWARZ, GRAU, HELL = "#2B2D30", "#9AA0A6", "#D5DDE3"
FARBE = {"sockel": SCHWARZ, "deckel": SCHWARZ, "boden": GRAU, "rahmen": HELL, "tuer": "#BFE3F2"}
BUNT = ["#D8382B", "#2A6FD6", "#F2B705", "#2E9E4F"]


def platte(x, z, farbe):
    m = F.box(-15.9, 15.9, -11.9, 11.9, 1.8, 3.2)
    for i in range(4):
        m += F.cyl_ch(4.8, 1.7, 0.2, 3.2).translate(((i - 1.5) * 8, 0, 0))
    m += F.box(-15.9, 15.9, -11.9, 11.9, 0, 1.9) - F.box(-14.4, 14.4, -10.4, 10.4, -1, 1.8)
    return (F.to_tm(m.translate((x, F.SLOT_Y, z - F.POCKET))), farbe, 0.2)


def szene(parts, dx=0.0, dz=0.0):
    return [(F.to_tm(m.translate((dx, 0, dz))), FARBE[n], 0.15) for n, m in parts]


def figur(x, z, farbe, fluegel=False):
    """Neutrale Platzhalterfigur (ca. 40 mm) nur zum Größenvergleich."""
    m = F.box(-7.8, 7.8, -3.9, 3.9, 0, 15) + F.box(-7, 7, -3.9, 3.9, 14.9, 28) + F.box(-11.5, 11.5, -2.5, 2.5, 17, 27)
    k = F.cyl_ch(10, 10.5, 1.2, 28)
    v = (x, F.SLOT_Y, z - F.POCKET + 3.2)
    if fluegel:
        f = Manifold.hull_points([(sx, y, h) for y in (5, 7) for sx, h in ((1, 24), (1, 14), (24, 42), (24, 20), (14, 8))])
        m += f + f.mirror((1, 0, 0)) + F.box(-2, 2, 3, 6, 15, 24)
    return [(F.to_tm(m.translate(v)), farbe, 0.2), (F.to_tm(k.translate(v)), "#F2C94C", 0.2)]


def glas(fest, klar, e, az, a=0.30):
    """Transparente Teile durch Überblenden zweier gleich ausgerichteter Bilder."""
    return Image.blend(S.render(fest, e, az, fill=0.86), S.render(fest + klar, e, az, fill=0.86), a)


def teile(parts, klar, dx=0.0, dz=0.0):
    return [t for (n, _), t in zip(parts, szene(parts, dx, dz)) if (n in ("rahmen", "tuer")) == klar]


def main(nr):
    a, h = F.montage(2, True)
    z2 = F.BASE_H + F.CLEAR_H + F.SHELF_H
    inhalt = []
    for k, z in enumerate((F.BASE_H, z2)):
        for i, x in enumerate(F.SLOT_X):
            inhalt.append(platte(x, z, BUNT[(i + k) % 4]))
            inhalt += figur(x, z, BUNT[(i + k + 2) % 4], (i + k) % 2 == 0)
    b, h1 = F.montage(1, True)
    orte = [(0, 0), (F.N * F.U, 0), (2 * F.U, h1)]
    # Tür der oberen Etage abgenommen und schräg davor
    offen = [t for t in a if t[0] != "tuer"] + [[t for t in a if t[0] == "tuer"][0]]
    weg = ("tuer", F.pane_mounted(z2, 1.6, 30, 0))
    if nr == 1:
        im = glas(teile(a, False) + inhalt, teile(a, True), 16, -112)
    elif nr == 2:
        im = glas([t for o in orte for t in teile(b, False, *o)], [t for o in orte for t in teile(b, True, *o)], 18, -115)
    elif nr == 3:
        im = S.render(teile(offen, False) + inhalt + teile(offen, True) + szene([weg]), 24, -118, fill=0.86)
    else:   # Zwischenboden: links leere Vertiefung, daneben Ständer bündig eingelegt
        im = S.render([(F.to_tm(F.zwischenboden()), GRAU, 0.15)]
                      + [platte(x, F.SHELF_H, c) for x, c in zip(F.SLOT_X[1:], BUNT)], 40, -112, fill=0.86)
    im.save(F.OUT / f"pb-figuren-regal_bild-{nr}.jpg", quality=88)


if __name__ == "__main__":
    with Pool(4) as pool:
        pool.map(main, [1, 2, 3, 4])
