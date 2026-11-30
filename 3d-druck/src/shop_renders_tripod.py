"""Shopfotos Mini-Tripod Actioncam + GoPro-Kopf einzeln -> 3d-druck/mini-tripod-actioncam/shop/

Aufruf:  python3 3d-druck/src/shop_renders_tripod.py
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
_a = sys.argv; sys.argv = [sys.argv[0]]
import shop_renders as S  # noqa: E402
sys.argv = _a
import pb_mini_tripod as T  # noqa: E402
import pb_mini_tripod_actioncam as A  # noqa: E402

OUT = A.OUT / "shop"
BLUE, RED, WHT, CAM = "#2A6FD6", "#D33A2C", "#EDEDED", "#2E2E2E"
COL = {"stift": "#F2B705", "klemme": RED, "schieber": "#F2B705", "handy": CAM, "kopf": BLUE, "beine": BLUE, "neiger": RED, "adapter": RED, "schraube": WHT, "mutter": WHT, "kamera": CAM}


def parts(a):
    return [(T.to_tm(m), COL[k], 0.35 if k != "kamera" else 0.15) for k, m in a.items()]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    P = {"kopf": T.build_hub(), "bein": T.build_leg(), "neiger": T.build_tilter(), "klemme": T.build_clamp(),
         "schieber": T.build_slider(), "schraube": T.build_screw(), "mutter": T.build_nut(), "stift": T.build_pin()}
    P["adapter"], vh = A.build_adapter()
    P["kamera"] = A.build_camera(vh)
    shots = {
        "tripod-1": (A.assembly(P, 0, 8), 14, -58),
        "tripod-2": (A.assembly(P, 90, 15), 18, -32),
        "tripod-3": ({k: v for k, v in A.assembly(P, 0, 0).items() if k != "kamera"}, 22, -130),
    }
    for name, (a, el, az) in shots.items():
        S.render(parts(a), el, az, fill=0.84).convert("RGB").save(OUT / f"{name}.jpg", quality=88)
        print(name)
    R, t = T.clamp_to_world(0, 0)          # aufrecht wie im Gebrauch
    ad = T.tf(P["adapter"], R, t)
    cam = T.tf(P["kamera"], R, t)
    S.render([(T.to_tm(ad), RED, 0.35)], 22, -60, fill=0.7).convert("RGB").save(OUT / "kopf-1.jpg", quality=88)
    S.render([(T.to_tm(ad), RED, 0.35)], 22, 125, fill=0.7).convert("RGB").save(OUT / "kopf-2.jpg", quality=88)
    S.render([(T.to_tm(ad), RED, 0.35), (T.to_tm(cam), CAM, 0.15)], 18, -60, fill=0.8).convert("RGB").save(
        OUT / "kopf-3.jpg", quality=88)
    print("kopf")
    # Handy-Version (Original)
    out = T.OUT / "shop"
    out.mkdir(parents=True, exist_ok=True)
    for name, (rot, tilt, el, az, ph) in {"handy-1": (90, 10, 14, -58, True), "handy-2": (45, 10, 14, -50, True),
                                          "handy-3": (0, 20, 16, -62, True),
                                          "handy-4": (90, 0, 22, -130, False)}.items():
        a = T.assembly(P, rot, tilt, 72, 150, phone=ph)
        S.render(parts(a), el, az, fill=0.84).convert("RGB").save(out / f"{name}.jpg", quality=88)
        print(name)


if __name__ == "__main__":
    main()
