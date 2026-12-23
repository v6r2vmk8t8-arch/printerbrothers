"""Shop-Renderings der Figuren-Flügel „Drachenschwingen“ -> public/images/figuren-fluegel-schwinge-<n>.jpg

Bewusst ohne Minifigur im Bild (deren Form ist als Marke geschützt).
Aufruf:  python3 3d-druck/src/shop_renders_fluegel.py
"""
import sys
from pathlib import Path

import manifold3d

if not hasattr(manifold3d, "set_circular_segments"):     # fehlt in neueren manifold3d-Versionen
    manifold3d.set_circular_segments = lambda n: None

sys.path.insert(0, str(Path(__file__).parent))
import pb_figuren_fluegel as F  # noqa: E402
import shop_renders as S  # noqa: E402

OUT = F.ROOT / "public/images"


def main():
    m = F.build("schwinge", F.HOLES["mittel"])
    lie = F.mesh(m)
    up = F.mesh(m.rotate((90, 0, 0)))
    up.apply_translation([0, 0, -up.bounds[0][2]])
    S.render([(up, "#2E9E4F", .3)], 14, -68, fill=.9).save(OUT / "figuren-fluegel-schwinge-1.jpg", quality=90)
    S.render([(lie, "#2E9E4F", .3)], 42, -62, fill=.9).save(OUT / "figuren-fluegel-schwinge-2.jpg", quality=90)
    row = []
    for i, c in enumerate(["#D8382B", "#F2B705", "#2A6FD6"]):
        t = lie.copy()
        t.apply_translation([0, -44 * i, 0])
        row.append((t, c, .3))
    S.render(row, 55, -75, fill=.88).save(OUT / "figuren-fluegel-schwinge-3.jpg", quality=90)


if __name__ == "__main__":
    main()
