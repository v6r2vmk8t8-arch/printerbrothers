"""Shop-Bilder PB Sternfalke -> 3d-druck/sternfalke-bausatz/pb-sternfalke-bausatz_shop-<n>.jpg

  shop-1  fertiges Modell auf dem Ständer
  shop-2  die 4 Gießäste
  shop-3  Ansicht schräg vorne
  shop-4  Explosionszeichnung „So wird er gebaut“
Aufruf:  python3 3d-druck/src/shop_renders_sternfalke.py
"""
import sys
from pathlib import Path

from PIL import ImageDraw, ImageFont

sys.path.insert(0, str(Path(__file__).parent))
import bauanleitung_sternfalke as B  # noqa: E402  (Farben, Szene)
import pb_sternfalke_bausatz as D  # noqa: E402

S = B.S
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"


def label(im, t):
    d = ImageDraw.Draw(im); f = ImageFont.truetype(FONT, 34)
    d.text((40, 30), t, fill=(60, 55, 50), font=f)
    return im


# Explosion: Teile nach außen/oben/unten verschieben (y-Verschiebung je Seite gespiegelt)
EXPLODE = {"A4": (-16, 0, 0), "A6": (14, 0, 0), "A5": (0, 0, 14), "A7": (0, 10, 0), "D1": (0, 0, 14),
           "A3": (0, 0, -12), "D2": (0, 0, -22), "D3": (0, 0, -22),
           "B1": (0, 14, 0), "B2": (0, 14, 0), "B7": (0, 14, 8), "B5": (0, 14, -10),
           "B3": (0, 26, 10), "B4": (0, 26, -10), "B6": (-18, 26, 0),
           "C1": (0, 14, 12), "C2": (0, 14, -10), "C8": (0, 14, 22), "C3": (-16, 14, 0), "C4": (-10, 14, 0),
           "C5": (16, 14, 0), "C6": (24, 14, 0), "C7": (8, 14, 0)}


def main():
    D.OUT.mkdir(parents=True, exist_ok=True)
    P = D.assembled()
    q = 90
    ship, stand = D.tilted_on_stand(P, 10.0)
    sc = B.scene(ship, [(D.to_tm(m),) + B.SPRUE_COL["D"] for m in stand.values()])
    S.render(sc, 20, -40, fill=0.9).save(D.OUT / f"{D.NAME}_shop-1.jpg", quality=q)

    S.render(B.scene(P), 14, -140, fill=0.88).save(D.OUT / f"{D.NAME}_shop-3.jpg", quality=q)

    exp = []
    for n, m in P.items():
        dx, dy, dz = EXPLODE.get(B.nr_of(n), (0, 0, 0))
        bb = m.bounding_box()
        if (bb[1] + bb[4]) / 2 < 0:
            dy = -dy
        exp.append((D.to_tm(m.translate((dx, dy, dz))),) + B.color(n))
    label(S.render(exp, 26, -45, fill=0.9), "So wird er gebaut – 51 Teile").save(D.OUT / f"{D.NAME}_shop-4.jpg", quality=q)

    parts = []
    for k, (dx, dy) in zip("ABCD", ((0, 0), (185, 0), (0, -190), (185, -190))):
        plate, *_ = D.build_sprue(k)
        col, g = B.SPRUE_COL[k]
        parts.append((D.to_tm(plate.translate((dx, dy, 0))), col, g))
    label(S.render(parts, 55, -82, fill=0.94), "4 Gießäste zum Heraustrennen").save(D.OUT / f"{D.NAME}_shop-2.jpg", quality=q)
    print("ok")


if __name__ == "__main__":
    main()
