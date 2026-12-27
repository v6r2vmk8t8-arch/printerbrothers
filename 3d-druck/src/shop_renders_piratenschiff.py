"""Shop-Bilder PB Piratenschiff -> 3d-druck/piratenschiff-bausatz/pb-piratenschiff-bausatz_shop-<n>.jpg

  shop-1  fertiges Modell, Bug voraus     shop-2  die 8 Gießäste
  shop-3  Ansicht von achtern             shop-4  Explosionszeichnung
  shop-5  Blick aufs Deck (ohne Masten)
Aufruf:  python3 3d-druck/src/shop_renders_piratenschiff.py
"""
import multiprocessing as mp
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import ImageDraw, ImageFont

sys.path.insert(0, str(Path(__file__).parent))
import bauanleitung_piratenschiff as B  # noqa: E402

D, S, L = B.D, B.S, B.L

# Im Shop sind 4 Farben wählbar -> Bilder zeigen genau diese 4 Farbgruppen (wie die Farbfelder beim Produkt)
SHOP_COL = {"Rumpf & Aufbauten": ("AC", ("#8A4B2A", 0.3)), "Decks, Crew & Ständer": ("BGH", ("#D9B27C", 0.25)),
            "Masten & Kanonen": ("DF", ("#2F3033", 0.35)), "Segel": ("E", ("#F1EAD8", 0.2))}
B.SPRUE_COL.update({k: col for ks, col in SHOP_COL.values() for k in ks})


def label(im, t):
    ImageDraw.Draw(im).text((40, 30), t, fill=(60, 55, 50), font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 34))
    return im


def shift(n):
    """Explosion: Verschiebung (x, y nach außen, z)"""
    nr, k, i = L.nr_of(n), n[0], int(L.nr_of(n)[1:])
    if k == "A":
        return {1: (-12, 0, 0), 2: (12, 0, 0), 3: (-32, 0, 0), 4: (30, 0, 0)}[i]
    if k == "C":
        return {1: (-12, 0, 24), 2: (12, 0, 24), 3: (12, 0, 42), 4: (40, 0, 32), 8: (12, 0, 84)}.get(i, (0, 26, 34))
    if k == "B":
        return {1: (0, 0, 22), 2: (-12, 0, 38), 3: (12, 0, 38), 4: (12, 0, 58), 9: (4, 0, 50)}.get(i, (0, 0, 46))
    if k == "H":
        return {3: (-12, 16, 46), 4: (-12, 16, 46), 5: (12, 16, 46), 6: (12, 16, 46), 7: (12, 16, 66), 8: (12, 16, 66)}.get(i, (0, 24, 32) if i < 9 else (0, 0, 46))
    if k == "G":
        return (0, 0, -22) if nr == "G10" else (0, 0, -12) if nr in ("G11", "G12") else (0, 0, 74)
    if nr == "F1":
        return (0, 16, 0) if "Rumpf" in n else (0, 0, 52)
    if k in "DEF":
        if nr in ("F2", "F3", "F4"):
            return (0, 34, 80)
        if nr == "F7":
            return (-10, 18, 0)
        up = 90 + (12 if nr == "D7" else 24 if nr in ("D4", "D5", "D6", "F5", "F6") else 0)
        if nr in B.D.SAILS or (k == "D" and i >= 9):
            return (-26, 0, 100)
        return (-34, 0, 60) if nr in ("D8", "E7") else (14, 0, 90) if nr == "E8" else (0, 0, up)


def picture(k):
    P = D.assembled()
    out = D.OUT / f"{D.NAME}_shop-{k}.jpg"
    if k == 1:
        im = S.render(L.scene(P), 16, -140, fill=0.95)
    elif k == 3:
        im = S.render(L.scene(P), 16, -42, fill=0.95)
    elif k == 5:
        im = S.render(L.scene({n: m for n, m in P.items() if n[0] not in "DE" and L.nr_of(n) not in ("F2", "F3", "F4", "F5", "F6")}), 40, -56, fill=0.95)
    elif k == 4:
        exp = []
        for n, m in P.items():
            dx, dy, dz = shift(n)
            bb = m.bounding_box()
            exp.append((D.to_tm(m.translate((dx, dy * (1 if bb[1] + bb[4] > 0 else -1), dz))),) + L.color(n))
        im = label(S.render(exp, 18, -130, fill=0.95), f"So wird es\ngebaut –\n{B.TOTAL} Teile")
    else:
        parts = []
        for i, kd in enumerate(D.KINDS):
            plate, *_ = D.build_sprue(kd)
            parts.append((D.to_tm(plate.translate(((i % 3) * 186, -(i // 3) * 178, 0))),) + B.SPRUE_COL[kd])
        im = label(S.render(parts, 62, -86, fill=0.96), f"{len(D.KINDS)} Gießäste zum Heraustrennen")
    im.save(out, quality=90)


if __name__ == "__main__":
    with ProcessPoolExecutor(4, mp_context=mp.get_context("spawn")) as ex:
        list(ex.map(picture, [1, 2, 3, 4, 5]))
    print("ok")
