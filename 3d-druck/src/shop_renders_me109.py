"""Shop-Bilder PB Me 109 -> 3d-druck/me109-bausatz/pb-me109-bausatz_shop-<n>.jpg

  shop-1  fertiges Modell auf dem Ständer
  shop-2  die 4 Gießäste
  shop-3  Ansicht schräg vorne
  shop-4  Explosionszeichnung „So wird er gebaut“
Aufruf:  python3 3d-druck/src/shop_renders_me109.py
"""
import sys
from pathlib import Path

from PIL import ImageDraw, ImageFont

sys.path.insert(0, str(Path(__file__).parent))
import bauanleitung_me109 as B  # noqa: E402  (Farben, Szene)
import pb_me109_bausatz as D  # noqa: E402

S = B.S
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"


def label(im, t):
    d = ImageDraw.Draw(im); f = ImageFont.truetype(FONT, 34)
    d.text((40, 30), t, fill=(60, 55, 50), font=f)
    return im


# Explosion: Teile nach außen/oben/unten verschieben (y-Verschiebung je Seite gespiegelt)
EXPLODE = {"C1": (-20, 0, 0), "C2": (-12, 0, 0), "A3": (14, 0, 0), "A4": (0, 0, 12), "A5": (8, 6, 12), "A6": (0, 0, -10),
           "A7": (0, 8, 0), "A8": (0, 8, 0), "A10": (0, 0, 12), "D1": (0, 0, 14),
           "B1": (0, 16, 0), "B2": (0, 16, 0), "B3": (8, 22, 6), "B4": (8, 22, 6), "B5": (0, 16, -10),
           "C4": (0, 6, -14), "C5": (0, 10, -14), "C6": (0, 2, -22), "C7": (0, 8, -22), "C8": (0, 0, -12)}


def main():
    D.OUT.mkdir(parents=True, exist_ok=True)
    P = D.assembled()
    q = 90
    ship, stand = D.tilted_on_stand(P, 8.0)
    sc = B.scene(ship, [(D.to_tm(m),) + B.SPRUE_COL["D"] for m in stand.values()])
    S.render(sc, 20, -40, fill=0.9).save(D.OUT / f"{D.NAME}_shop-1.jpg", quality=q)

    S.render(B.scene(P), 14, -140, fill=0.88).save(D.OUT / f"{D.NAME}_shop-3.jpg", quality=q)

    exp = []
    for n, m in P.items():
        dx, dy, dz = EXPLODE.get(B.nr_of(n), (0, 0, 0))
        bb = m.bounding_box()
        if (bb[1] + bb[4]) / 2 < 0:
            dy = -dy
        if B.nr_of(n) == "C3" and "Rad" in n:
            dx, dy, dz = (0, 12 if dy > 0 else -12, -22)
        exp.append((D.to_tm(m.translate((dx, dy, dz))),) + B.color(n))
    label(S.render(exp, 26, -45, fill=0.9), "So wird sie gebaut – 44 Teile").save(D.OUT / f"{D.NAME}_shop-4.jpg", quality=q)

    parts = []
    for k, (dx, dy) in zip("ABCD", ((0, 0), (185, 0), (0, -190), (185, -190))):
        plate, *_ = D.build_sprue(k)
        col, g = B.SPRUE_COL[k]
        parts.append((D.to_tm(plate.translate((dx, dy, 0))), col, g))
    label(S.render(parts, 55, -82, fill=0.94), "4 Gießäste zum Heraustrennen").save(D.OUT / f"{D.NAME}_shop-2.jpg", quality=q)
    print("ok")


if __name__ == "__main__":
    main()
