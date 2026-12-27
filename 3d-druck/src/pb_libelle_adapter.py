"""Adapter für bereits gedruckte Libelle-Rümpfe (alte Version mit großem Rauten-Loch für den Ständer).

Hülse: außen Raute (passt ins alte Loch, Halbdiagonale 4,4 mm), innen um 45° gedrehtes Vierkantloch
für den Ständer-Stab D3 (4 × 4 mm). Unten ein kleiner Kragen zum Greifen. Gedruckt stehend, Kragen unten.
Aufruf:  python3 3d-druck/src/pb_libelle_adapter.py
"""
import sys
from pathlib import Path

from manifold3d import Manifold

sys.path.insert(0, str(Path(__file__).parent))
import pb_formel_modellbausatz as K  # noqa: E402
from pb_formel_modellbausatz import poly, to_tm, check  # noqa: E402

OUT = K.ROOT / "3d-druck/libelle-bausatz"
R_OLD = 2 * 2.15 + 0.1        # Halbdiagonale des alten Rauten-Lochs
CL = 0.15


def rhomb(r, h, z0=0.0):
    return Manifold.extrude(poly([(r, 0), (0, r), (-r, 0), (0, -r)]), h).translate((0, 0, z0))


def adapter():
    collar = rhomb(R_OLD + 1.2, 1.0)
    sleeve = rhomb(R_OLD - CL, 6.0, 0.99)                    # steckt ~6 mm im Rumpf
    hole = rhomb((2.0 + CL) * 2 ** 0.5, 10, -1)              # Stab 4 × 4, um 45° gedreht
    return collar + sleeve - hole


def main():
    a = adapter()
    two = a + a.translate((14, 0, 0))                        # 2 Stück (eins als Ersatz)
    tm = to_tm(two)
    name = "pb-libelle_adapter-staender"
    check(tm, name, (180, 180, 180))
    tm.export(OUT / f"{name}.stl")
    wall = (R_OLD - CL - (2.0 + CL) * 2 ** 0.5) / 2 ** 0.5
    print(f"Wandstärke Hülse: {wall:.2f} mm")


if __name__ == "__main__":
    main()
