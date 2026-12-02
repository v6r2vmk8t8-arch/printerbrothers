"""Shop-Renderings der TPU-Taschen-Disc -> 3d-druck/taschen-disc/pb-taschen-disc-tpu_shop-<n>.jpg

Aufruf:  python3 3d-druck/src/shop_renders_taschen_disc_tpu.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh

sys.path.insert(0, str(Path(__file__).parent))
import pb_taschen_disc_tpu as T  # noqa: E402  (setzt die TPU-Parameter)

D = T.D
_argv = sys.argv
sys.argv = [sys.argv[0]]
import shop_renders as S  # noqa: E402
sys.argv = _argv

OUT = D.ROOT / "3d-druck/taschen-disc"
COL = "#8FD62A"      # Grass-Grün (TPU)
COL_GRAV = "#4E8A12"  # Gravur etwas dunkler (Schatten in der Vertiefung)


def split_engraving(m):
    """Flächen in der Gravur (Boden + Wände) als eigenes Teil -> dunkler einfärben."""
    c = m.triangles_center
    r = np.hypot(c[:, 0], c[:, 1])
    grav = (c[:, 2] < D.H - 0.02) & (c[:, 2] > D.H - D.ENGRAVE - 0.05) & (r < D.R - 3.0)
    a = m.submesh([np.where(~grav)[0]], append=True)
    b = m.submesh([np.where(grav)[0]], append=True)
    return a, b


def bent(m, radius=70.0):
    """Disc um die Y-Achse biegen (zeigt: TPU ist biegsam)."""
    m = m.copy()
    m = m.subdivide_to_size(max_edge=2.0, max_iter=12)
    v = m.vertices.copy()
    x, z = v[:, 0], v[:, 2] - D.H          # Oberseite als neutrale Faser
    th = x / radius
    rr = radius - z                         # Oberseite außen -> Disc biegt sich nach unten
    v[:, 0] = rr * np.sin(th)
    v[:, 2] = radius - rr * np.cos(th)
    m.vertices = v
    m.apply_translation((0, 0, -m.bounds[0][2]))
    return m


def parts(m, g=0.35):
    a, b = split_engraving(m)
    return [(a, COL, g), (b, COL_GRAV, g * 0.5)]


def main():
    _, _, _, eng = D.build()
    disc = D.KK.to_tm(eng)
    disc.apply_transform(trimesh.transformations.rotation_matrix(np.radians(-20), (0, 0, 1)))
    S.render(parts(disc), 32, -62, fill=0.86).save(OUT / "pb-taschen-disc-tpu_shop-1.jpg", quality=90)
    S.render(parts(disc), 80, -90, fill=0.86).save(OUT / "pb-taschen-disc-tpu_shop-2.jpg", quality=90)
    a, b = split_engraving(disc)
    pb = [(bent(a), COL, 0.35), (bent(b), COL_GRAV, 0.18)]
    S.render(pb, 18, -75, fill=0.86).save(OUT / "pb-taschen-disc-tpu_shop-3.jpg", quality=90)
    print("Shopbilder:", *sorted(OUT.glob("pb-taschen-disc-tpu_shop-*.jpg")), sep="\n  ")


if __name__ == "__main__":
    main()
