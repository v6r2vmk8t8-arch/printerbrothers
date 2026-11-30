"""Shop-Erklärbilder Mini-Tripod: „Format umstellen“ und „Kopf wechseln“ -> 3d-druck/mini-tripod/shop/

Aufruf:  python3 3d-druck/src/shop_infobilder_tripod.py
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).parent))
import bauanleitung_mini_tripod as B  # noqa: E402
import pb_mini_tripod as T  # noqa: E402
import pb_mini_tripod_actioncam as A  # noqa: E402

OUT = T.OUT / "shop"
S = 1100
BG = "#F3EEE7"
COL = {"stift": B.YEL, "kopf": B.BLUE, "beine": B.BLUE, "neiger": B.RED, "klemme": B.RED, "schieber": B.YEL, "schraube": B.WHT,
       "mutter": B.WHT, "handy": "#3A3A3A", "adapter": B.RED, "kamera": "#3A3A3A", "geist": B.GHOST, "geist2": B.GHOST}


def peg_world(a, rot, tilt):
    R, t = T.clamp_to_world(rot, tilt)
    hz = a["kopf"].bounding_box()[2]
    return R @ np.array([0, T.V_C, 0.0]) + t + np.array([0, 0, T.HUB_H + T.AXIS_DZ + hz]), R


def scene(P, rot, tilt, off=0.0, phone=False, head="klemme", ghost_rot=None):
    a = T.assembly(P, rot, tilt, 72, 150, phone=phone)
    pc, R = peg_world(a, rot, tilt)
    fwd = R @ np.array([0, 0, 1.0])           # Zapfenachse nach vorne (vom Neiger weg, Richtung Handy)
    m = {k: a[k] for k in ["kopf", "beine", "neiger", "schraube", "mutter"]}
    if head == "klemme":
        m["klemme"] = a["klemme"].translate(tuple(fwd * off))
        m["schieber"] = a["schieber"].translate(tuple(fwd * off))
        m["stift"] = a["stift"].translate(tuple(fwd * off))
        if phone:
            m["handy"] = a["handy"].translate(tuple(fwd * off))
    else:
        ac = A.assembly(P, rot, tilt)
        m["adapter"] = ac["adapter"].translate(tuple(fwd * off))
        if phone:
            m["kamera"] = ac["kamera"].translate(tuple(fwd * off))
    if ghost_rot is not None:
        g = T.assembly(P, ghost_rot, tilt, 72, 150, phone=False)
        m["geist"] = g["klemme"].translate(tuple(fwd * off))
        m["geist2"] = g["schieber"].translate(tuple(fwd * off))
    return m, pc, fwd


def panel(meshes, size, elev=10, azim=-70, pad=0.86, bg=BG):
    v = B.View({k: T.to_tm(x) for k, x in meshes.items()}, size, elev, azim, pad)
    img = v.image(COL)
    arr = np.asarray(img).copy()
    white = (arr == 255).all(-1)
    arr[white] = np.array([int(bg[i:i + 2], 16) for i in (1, 3, 5)])
    return Image.fromarray(arr), v


def head(d, title, sub):
    d.rectangle((0, 0, S, 12), fill=B.RED)
    d.text((S // 2, 70), title, font=B.font(56, True), fill=B.RED, anchor="mm")
    d.text((S // 2, 130), sub, font=B.font(28), fill=B.MUTED, anchor="mm")


def num(d, x, y, n):
    d.ellipse((x - 26, y - 26, x + 26, y + 26), fill=B.RED)
    d.text((x, y), str(n), font=B.font(30, True), fill="white", anchor="mm")


def bild_format(P):
    img = Image.new("RGB", (S, S), BG); d = ImageDraw.Draw(img)
    head(d, "Format umstellen", "Hochformat · schräg · Querformat – ohne Werkzeug")
    ps = 350
    xs = [10, 375, 740]
    y0 = 175
    w, hd = 7, 22
    # 1 abziehen (seitlich)
    m, pc, fwd = scene(P, 90, 0, off=34)
    p1, v = panel(m, ps, elev=14, azim=-35, pad=0.78)
    dd = ImageDraw.Draw(p1)
    B.arrow(dd, v.px(pc + fwd * 2 + [0, 0, 30]), v.px(pc + fwd * 30 + [0, 0, 30]), w=w, head=hd)
    # 2 drehen (von vorne, Geist = vorherige Stellung)
    m, pc, fwd = scene(P, 45, 0, off=34, ghost_rot=90)
    m.pop("beine")
    p2, v = panel(m, ps, elev=6, azim=-90, pad=0.8)
    dd = ImageDraw.Draw(p2)
    cx, cy = v.px(pc + fwd * 34)
    B.curved_arrow(dd, (cx, cy), ps * 0.36, 175, 128, w=w)
    B.curved_arrow(dd, (cx, cy), ps * 0.36, 355, 308, w=w)
    # 3 aufstecken (seitlich)
    m, pc, fwd = scene(P, 45, 0, off=34)
    p3, v = panel(m, ps, elev=14, azim=-35, pad=0.78)
    dd = ImageDraw.Draw(p3)
    B.arrow(dd, v.px(pc + fwd * 30 + [0, 0, 30]), v.px(pc + fwd * 2 + [0, 0, 30]), w=w, head=hd)
    labels = ["Klemme abziehen", "um 45° / 90° drehen", "aufstecken – rastet"]
    for k, (p, x) in enumerate(zip([p1, p2, p3], xs)):
        img.paste(p, (x, y0))
        num(d, x + 40, y0 + 30, k + 1)
        d.text((x + ps // 2, y0 + ps + 22), labels[k], font=B.font(28, True), fill=B.INK, anchor="mm")
    # Ergebnis: drei Formate mit Handy
    y1 = 625
    d.line((60, y1 - 25, S - 60, y1 - 25), fill="#D9D1C6", width=3)
    for (rot, txt), x in zip([(90, "Hochformat"), (45, "Schräg 45°"), (0, "Querformat")], xs):
        m, _, _ = scene(P, rot, 8, phone=True)
        m.pop("beine")
        p, _ = panel(m, ps, elev=4, azim=-90, pad=0.8)
        img.paste(p, (x, y1))
        d.text((x + ps // 2, y1 + ps + 30), txt, font=B.font(32, True), fill=B.RED, anchor="mm")
    return img


def bild_kopf(P):
    img = Image.new("RGB", (S, S), BG); d = ImageDraw.Draw(img)
    head(d, "Kopf wechseln", "Handyklemme abziehen, GoPro-Kopf aufstecken – gleiches Stativ")
    ps = 520
    y0 = 190
    w, hd = 8, 26
    m, pc, fwd = scene(P, 90, 10, off=40, phone=True)
    p1, v = panel(m, ps, elev=12, azim=-20)
    dd = ImageDraw.Draw(p1)
    up = np.array([0, 0, 1.0])
    B.arrow(dd, v.px(pc + fwd * 4 + up * 85), v.px(pc + fwd * 42 + up * 85), w=w, head=hd)
    m, pc, fwd = scene(P, 0, 10, off=40, phone=True, head="gopro")
    p2, v = panel(m, ps, elev=12, azim=-20)
    dd = ImageDraw.Draw(p2)
    B.arrow(dd, v.px(pc + fwd * 46 + up * 27), v.px(pc + fwd * 10 + up * 27), w=w, head=hd)
    img.paste(p1, (20, y0)); img.paste(p2, (S - 20 - ps, y0))
    num(d, 70, y0 + 40, 1); num(d, S - ps + 30, y0 + 40, 2)
    d.text((20 + ps // 2, y0 + ps + 30), "Handyklemme abziehen", font=B.font(30, True), fill=B.INK, anchor="mm")
    d.text((S - 20 - ps // 2, y0 + ps + 30), "GoPro-Kopf aufstecken", font=B.font(30, True), fill=B.INK, anchor="mm")
    # Doppelpfeil Mitte
    B.arrow(d, (S // 2 - 40, y0 + ps // 2), (S // 2 + 40, y0 + ps // 2), w=10, head=30)
    y = y0 + ps + 90
    B.text_block(d, 90, y, [
        "Beide Köpfe stecken auf demselben Vierkant-Zapfen und rasten in 0°, 45° und 90°.",
        "GoPro-Kopf passt für die AKASO Brave 7 LE und alle Halter mit GoPro-2-Finger-Fuß "
        "(M5-Schraube aus dem Kamera-Zubehör).",
        "GoPro-Kopf gibt es extra zum Wechseln.",
    ], S - 180, B.font(28))
    return img


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    P = {"kopf": T.build_hub(), "bein": T.build_leg(), "neiger": T.build_tilter(), "klemme": T.build_clamp(),
         "schieber": T.build_slider(), "schraube": T.build_screw(), "mutter": T.build_nut(), "stift": T.build_pin()}
    P["adapter"], vh = A.build_adapter()
    P["kamera"] = A.build_camera(vh)
    bild_format(P).save(OUT / "info-format-umstellen.jpg", quality=90)
    bild_kopf(P).save(OUT / "info-kopf-wechseln.jpg", quality=90)
    print("fertig")


if __name__ == "__main__":
    main()
