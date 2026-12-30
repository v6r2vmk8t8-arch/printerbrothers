"""Vorschaubilder des Figuren-Regals -> 3d-druck/figuren-regal/pb-figuren-regal_bild-<n>.jpg"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import pb_figuren_regal as F  # noqa: E402

_argv, sys.argv = sys.argv, [sys.argv[0]]
import shop_renders as S  # noqa: E402
sys.argv = _argv

SCHWARZ, GRAU, HELL = "#2B2D30", "#9AA0A6", "#D5DDE3"
FARBE = {"sockel": SCHWARZ, "deckel": SCHWARZ, "boden": GRAU, "rahmen": HELL, "scheibe": "#BFE3F2"}
BUNT = ["#D8382B", "#2A6FD6", "#F2B705", "#2E9E4F"]


def platte(x, z, farbe):
    m = F.box(-15.9, 15.9, -11.9, 11.9, 1.8, 3.2)
    for i in range(4):
        m += F.cyl_ch(4.8, 1.7, 0.2, 3.2).translate(((i - 1.5) * 8, 0, 0))
    m += F.box(-15.9, 15.9, -11.9, 11.9, 0, 1.9) - F.box(-14.4, 14.4, -10.4, 10.4, -1, 1.8)
    return (F.to_tm(m.translate((x, F.SLOT_Y, z - F.POCKET))), farbe, 0.2)


def szene(parts, dx=0.0, dz=0.0):
    return [(F.to_tm(m.translate((dx, 0, dz))), FARBE[n], 0.15) for n, m in parts]


def main():
    a, h = F.montage(2)
    z2 = F.BASE_H + F.CLEAR_H + F.SHELF_H
    platten = [platte(x, z, BUNT[(i + k) % 4]) for k, z in enumerate((F.BASE_H, z2)) for i, x in enumerate(F.SLOT_X) if (i, k) != (3, 0)]
    b, h1 = F.montage(1)
    explo = [(n, m.translate((0, 0, i * 32))) for i, (n, m) in enumerate(a)]
    bilder = [
        (szene(a) + platten, 16, -112),
        (szene(b) + szene(b, 4 * F.U) + szene(b, 2 * F.U, h1), 18, -115),
        (szene(explo), 22, -118),
        ([(F.to_tm(F.sockel().rotate((180, 0, 0)).translate((0, 0, F.BASE_H))), SCHWARZ, 0.15),
          (F.to_tm(F.zwischenboden().translate((0, -65, 0))), GRAU, 0.15),
          (F.to_tm(F.noppentest().translate((0, -115, 0))), "#2E9E4F", 0.15)], 48, -112),
    ]
    for i, (p, e, az) in enumerate(bilder, 1):
        S.render(p, e, az, fill=0.86).save(F.OUT / f"pb-figuren-regal_bild-{i}.jpg", quality=88)


if __name__ == "__main__":
    main()
