import sys
sys.path.insert(0, "3d-druck/src")
import pb_taschen_disc_tpu as T
from shop_renders_taschen_disc_tpu import bent
D = T.D
out = sys.argv[1]
_, _, _, eng = D.build()
m = D.KK.to_tm(eng)          # Gebrauchslage, Oberseite oben, z 0..H
m.export(out + "/disc.stl")
bent(m, radius=55.0).export(out + "/disc_bent.stl")
print(m.bounds)
for f in ("disc.stl", "disc_bent.stl"):
    import trimesh
    t = trimesh.load(out + "/" + f); t.merge_vertices(); t.export(out + "/" + f)
