"""Shop-Renderings des PB-Klemm-Lesezeichens -> public/images/lesezeichen-klemme-<n>.jpg

Aufruf:  python3 3d-druck/src/shop_renders_lesezeichen.py
"""
import sys
from pathlib import Path

from manifold3d import Manifold

sys.path.insert(0, str(Path(__file__).parent))
import pb_lesezeichen_klemme as B  # noqa: E402

_argv = sys.argv
sys.argv = [sys.argv[0]]
import shop_renders as S  # noqa: E402
sys.argv = _argv

OUT = B.ROOT / "public/images"
VARIANTS = [  # Platte, PB, Düse & Schrift
    ("#1C1D1F", "#39FF14", "#EDEDED"),
    ("#2A6FD6", "#F4F4F4", "#F2B705"),
    ("#E8452C", "#1C1D1F", "#F4F4F4"),
]


def parts_of(base, g, w, cols, dx=0.0, dy=0.0, rot=0.0):
    tm = lambda m: B.KK.to_tm(m.rotate((0, 0, rot)).translate((dx, dy, 0)))
    return [(tm(base), cols[0], 0.30), (tm(g), cols[1], 0.20), (tm(w), cols[2], 0.25)]


def main():
    base, g, w = B.build()

    # 1) Hauptbild schräg
    S.render(parts_of(base, g, w, VARIANTS[0], rot=-20), 42, -70, fill=0.86) \
        .save(OUT / "lesezeichen-klemme-1.jpg", quality=90)
    print("1 ok")

    # 2) An einer Seite festgeklemmt: Zunge liegt hinter der Seite, Bügel davor
    prism = Manifold.extrude(B.tongue2d(), B.T + 4).translate((0, 0, -2))
    tongue, rest = base ^ prism, base - prism
    page = Manifold.cube((120, 150, 0.15)).translate((-60, -150, -0.35))
    tongue = tongue.translate((0, 0, -0.6))
    tm = B.KK.to_tm
    parts = [(tm(rest), VARIANTS[0][0], 0.30), (tm(tongue), VARIANTS[0][0], 0.30),
             (tm(g), VARIANTS[0][1], 0.20), (tm(w), VARIANTS[0][2], 0.25),
             (tm(page), "#FBF8F1", 0.05)]
    S.render(parts, 55, -90, fill=0.92).save(OUT / "lesezeichen-klemme-2.jpg", quality=90)
    print("2 ok")

    # 3) Farbbeispiele nebeneinander, von oben
    parts = []
    for i, cols in enumerate(VARIANTS):
        parts += parts_of(base, g, w, cols, dx=(i - 1) * 64.0)
    S.render(parts, 72, -90, fill=0.90).save(OUT / "lesezeichen-klemme-3.jpg", quality=90)
    print("3 ok")


if __name__ == "__main__":
    main()
