"""PB Sternfalke – nur die korrigierten Einzelteile (ohne Spritzling), um ein Testmodell fertig zu bauen:
B4 Waffenkapsel unten links + rechts, C2 Triebwerksgondel unten links + rechts
(linke Seite gespiegelt, Flügeltasche 0.4 mm tiefer). Druckausrichtung wie im Spritzling, ohne Stützen.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import pb_sternfalke_bausatz as S  # noqa: E402
from manifold3d import Manifold, OpType  # noqa: E402

pt, pb = S.pod_halves()
nt, nb = S.nacelle_halves()
parts = [("B4 rechts", pb), ("B4 links", S.mirror_y(pb)), ("C2 rechts", nb), ("C2 links", S.mirror_y(nb))]

placed, y = [], 0.0
for name, m in parts:
    b = m.bounding_box()
    m = m.translate((-b[0], y - b[1], -b[2]))
    y += (b[4] - b[1]) + 6.0
    placed.append(m)
    print(f"{name}: {b[3] - b[0]:.1f} x {b[4] - b[1]:.1f} x {b[5] - b[2]:.1f} mm")
allm = Manifold.batch_boolean(placed, OpType.Add)
bb = allm.bounding_box()
allm = allm.translate((-(bb[0] + bb[3]) / 2 + 90, -(bb[1] + bb[4]) / 2 + 90, 0))
tm = S.to_tm(allm)
name = f"{S.NAME}_korrekturteile_B4-C2"
S.check(tm, name, (180, 180, 180))
tm.export(S.OUT / f"{name}.stl")
