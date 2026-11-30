"""Shop-Erklärbild: GoPro-Kopf montieren (Mutter, Kamera-Fuß, M5-Schraube) -> 3d-druck/mini-tripod-actioncam/shop/

Aufruf:  python3 3d-druck/src/shop_infobild_gopro.py
"""
import sys
from pathlib import Path

import numpy as np
from manifold3d import Manifold, OpType
from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).parent))
import bauanleitung_mini_tripod as B  # noqa: E402
import pb_mini_tripod as T  # noqa: E402
import pb_mini_tripod_actioncam as A  # noqa: E402

OUT = A.OUT / "shop"
S = 1100
BG = "#F3EEE7"
GREY, DARK = "#A9AEB4", "#3A3A3A"


def along_x(m):
    """Körper mit Achse z -> Achse x."""
    return m.transform([[0, 0, 1, 0], [0, 1, 0, 0], [-1, 0, 0, 0]])


def nut_m5():
    r = 8.0 / np.sqrt(3)
    hexa = T.poly([(r * np.cos(np.radians(30 + 60 * k)), r * np.sin(np.radians(30 + 60 * k))) for k in range(6)])
    n = T.ext(hexa - T.circle(2.5), 4.0)
    return along_x(n)                      # x 0..4 -> nach transform x = z


def thumbscrew():
    shaft = Manifold.cylinder(24.0, 2.45, 2.45, 32)
    head = T.ext(T.rounded(T.rect(-9.0, -7.5, 9.0, 7.5), 4.0), 5.0, -5.0)
    collar = Manifold.cylinder(1.5, 4.0, 4.0, 32).translate((0, 0, -0.01))
    return along_x(shaft + head + collar)   # Kopf bei x < 0, Schaft nach +x


def parts():
    P = {"adapter": A.build_adapter()[0]}
    vh = A.build_adapter()[1]
    P["kamera"] = A.build_camera(vh)
    R, t = T.clamp_to_world(0, 0)
    vh_l, zh = A.hinge()
    hinge = R @ np.array([0, vh_l + T.V_C, zh]) + t
    ad = T.tf(P["adapter"], R, t)
    cam = T.tf(P["kamera"], R, t)
    x_out = -(A.FIN_T + A.FIN_GAP) - A.FIN_T / 2
    nut_x = x_out - A.BOSS_T                 # Außenseite Sechskant-Sitz
    x_in = A.FIN_T + A.FIN_GAP + A.FIN_T / 2  # Außenseite Gegenfinger (+x)
    return ad, cam, hinge, nut_x, x_in


def scene(ad, cam, hinge, nut_x, x_in, explode=1.0):
    e = explode
    nut = nut_m5().translate((nut_x - 26 * e, 0, 0)).translate(tuple(hinge * [0, 1, 1]))
    # Mutter liegt im Sitz von nut_x .. nut_x + 4 (im Explosionsbild 26 mm weiter außen)
    scr = thumbscrew()
    # Schraube kommt von +x: spiegeln, Kopf außen bei +x
    scr = scr.mirror((1, 0, 0)).translate((x_in + 1.5 + 30 * e, 0, 0)).translate(tuple(hinge * [0, 1, 1]))
    cam = cam.translate((0, 0, 30 * e))
    return {"adapter": ad, "kamera": cam, "mutter": nut, "schraube": scr}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    ad, cam, hinge, nut_x, x_in = parts()
    cols = {"adapter": B.RED, "kamera": DARK, "mutter": GREY, "schraube": GREY}

    img = Image.new("RGB", (S, S), BG)
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, S, 12), fill=B.RED)
    d.text((S // 2, 66), "GoPro-Kopf montieren", font=B.font(54, True), fill=B.RED, anchor="mm")
    d.text((S // 2, 124), "AKASO Brave 7 LE · M5-Rändelschraube + M5-Mutter", font=B.font(28), fill=B.MUTED,
           anchor="mm")

    # Explosionsbild
    m = scene(ad, cam, hinge, nut_x, x_in, 1.0)
    ps = 720
    v = B.View({k: T.to_tm(x) for k, x in m.items()}, ps, 16, -118, pad=0.9)
    pic = np.asarray(v.image(cols)).copy()
    pic[(pic == 255).all(-1)] = [0xF3, 0xEE, 0xE7]
    pim = Image.fromarray(pic)
    pd = ImageDraw.Draw(pim)
    w, hd = 8, 26
    hy, hz = hinge[1], hinge[2]
    # 1 Mutter rein
    B.arrow(pd, v.px((nut_x - 20, hy, hz)), v.px((nut_x - 3, hy, hz)), w=w, head=hd)
    # 2 Kamera-Fuß runter
    B.arrow(pd, v.px((0, hy, hz + 24)), v.px((0, hy, hz + 9)), w=w, head=hd)
    # 3 Schraube rein
    B.arrow(pd, v.px((x_in + 26, hy, hz + 10)), v.px((x_in + 4, hy, hz + 10)), w=w, head=hd)

    def badge(dr, xy, n):
        x, y = xy
        dr.ellipse((x - 24, y - 24, x + 24, y + 24), fill=B.RED)
        dr.text((x, y), str(n), font=B.font(28, True), fill="white", anchor="mm")
    x, y = v.px((nut_x - 30, hy, hz)); badge(pd, (x - 10, y - 50), 1)
    x, y = v.px((0, hy, hz + 32)); badge(pd, (x - 90, y), 2)
    x, y = v.px((x_in + 38, hy, hz)); badge(pd, (x + 20, y - 60), 3)
    img.paste(pim, (10, 150))

    # Fertig-Ansicht klein
    m2 = scene(ad, cam, hinge, nut_x, x_in, 0.0)
    v2 = B.View({k: T.to_tm(x) for k, x in m2.items()}, 340, 14, -60, pad=0.86)
    p2 = np.asarray(v2.image(cols)).copy()
    p2[(p2 == 255).all(-1)] = [0xFF, 0xFF, 0xFF]
    fx, fy = 740, 210
    d.rounded_rectangle((fx - 6, fy - 6, fx + 346, fy + 390), 18, fill="white", outline="#D9D1C6", width=3)
    img.paste(Image.fromarray(p2), (fx, fy))
    d.text((fx + 170, fy + 360), "fertig", font=B.font(30, True), fill=B.GRN, anchor="mm")

    # Schritte
    B.text_block(d, 70, 880, [
        "1  M5-Mutter in den Sechskant am äußeren Finger drücken (sitzt fest, dreht nicht mit).",
        "2  Den 2-Finger-Fuß vom Kamerarahmen zwischen die 3 Finger des Adapters schieben.",
        "3  M5-Rändelschraube von der anderen Seite durchstecken, in die Mutter drehen und festziehen.",
    ], S - 140, B.font(27))
    img.save(OUT / "info-gopro-montieren.jpg", quality=90)
    print(OUT / "info-gopro-montieren.jpg")


if __name__ == "__main__":
    main()
