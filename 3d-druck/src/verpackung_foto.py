"""Fotorealistische Vorschau der gefalteten Verpackung (Blender Cycles).

  python3 3d-druck/src/verpackung_foto.py sternfalke|doppeldecker|me109|libelle|formel|alle [proben=96] [größe=1400]

Nutzt die Flächenbilder aus verpackung.py und die Szene aus shop_fotos.py.
alle -> zusätzlich ein Bild mit allen drei Schachteln gestapelt.
Ausgabe: <bausatz-ordner>/<name>_verpackung_foto.jpg  bzw. 3d-druck/pb-bausaetze_verpackungen.jpg
"""
import math
import sys
from pathlib import Path

import bpy

sys.path.insert(0, str(Path(__file__).parent))
import shop_fotos as F  # noqa: E402
import verpackung as V  # noqa: E402

MM = F.MM


def img_mat(path, name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(str(path))
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = 0.55          # mattes Papier mit leichtem Glanz
    bsdf.inputs["Specular IOR Level"].default_value = 0.35
    return m


def face(path, w, h, loc, rot, name):
    bpy.ops.mesh.primitive_plane_add(size=1.0, location=loc, rotation=rot)
    p = bpy.context.object
    p.name = name
    p.scale = (w, h, 1)
    if path is None:                                         # Deckelrand: schwarzes Papier
        p.data.materials.append(dark_paper())
    else:
        p.data.materials.append(img_mat(path, name))
    return p




def dark_paper():
    m = bpy.data.materials.get("Papier schwarz")      # nach jedem Szenen-Neustart neu anlegen
    if m is None:
        m = bpy.data.materials.new("Papier schwarz"); m.use_nodes = True
        b = m.node_tree.nodes["Principled BSDF"]
        b.inputs["Base Color"].default_value = F.hex_rgb(V.DARK); b.inputs["Roughness"].default_value = 0.6
    return m


def box(kit, cx, cy, z0, rotz):
    """Schachtel als Flächen; Rotation um z durch eine Elternleere."""
    fdir = V.build(kit)
    H = V.KITS[kit]["H"]
    b, h = (V.B + 0.6) * MM, (H + 0.6) * MM
    e = bpy.data.objects.new(f"Schachtel {kit}", None)
    bpy.context.collection.objects.link(e)
    parts = [
        face(fdir / "deckel.png", b, b, (0, 0, h), (0, 0, 0), "Deckel"),
        face(fdir / "boden.png", b, b, (0, 0, 0.0002), (math.pi, 0, 0), "Boden"),
        face(fdir / "vorne.png", b, h, (0, -b / 2, h / 2), (math.pi / 2, 0, 0), "Vorne"),
        face(fdir / "hinten.png", b, h, (0, b / 2, h / 2), (math.pi / 2, 0, math.pi), "Hinten"),
    ]
    cw, ch = b + 1.2 * MM, h + 0.8 * MM
    for sg in (1, -1):
        parts.append(face(fdir / "deckel_ende.png", cw, ch, (sg * (b / 2 + 0.4 * MM), 0, ch / 2),
                          (math.pi / 2, 0, sg * math.pi / 2), "Stirndeckel"))
    # Stülpdeckel-Ränder (Kanten 16 mm über den Mantel)
    for sg in (1, -1):
        for yy in (-1, 1):
            parts.append(face(None, V.CAP_F * MM, ch,
                              (sg * (b / 2 - V.CAP_F * MM / 2), yy * (b / 2 + 0.4 * MM), ch / 2),
                              (math.pi / 2, 0, 0 if yy < 0 else math.pi), "Deckelrand"))
        parts.append(face(None, V.CAP_F * MM, cw,
                          (sg * (b / 2 - V.CAP_F * MM / 2), 0, ch + 0.3 * MM), (0, 0, 0), "Deckelrand oben"))
    for p in parts:
        p.parent = e
    e.location = (cx * MM, cy * MM, z0 * MM)
    e.rotation_euler = (0, 0, math.radians(rotz))
    return H


def shot_kit(kit, size, samples):
    sc = F.setup_scene(size, samples)
    H = box(kit, -45, -25, 0, 14)
    K = None
    if kit in ("sternfalke", "doppeldecker", "me109", "libelle"):
        K = F.kit_data(kit)
        stood = dict(K["tilt"]); stood.update(K["stand"])
        F.place(stood, lambda n: K["col"].get(n, K["stand_col"]), 0.0, rotz=25 if kit == "doppeldecker" else -35, dx=105, dy=95)
    F.camera(sc, (0.0, 0.01, 0.03), 24, -72, 0.68, lens=55, fstop=8.0, focus=(-0.045, -0.07, H * MM))
    folder = V.ROOT / "3d-druck" / V.KITS[kit]["dir"]
    path = folder / f"{V.KITS[kit]['stem']}_verpackung_foto.jpg"
    sc.render.filepath = str(path)
    bpy.ops.render.render(write_still=True)
    print("  ->", path.relative_to(V.ROOT), flush=True)


def shot_stack(size, samples):
    sc = F.setup_scene(size, samples)
    z = 0.0
    for kit, rz in (("sternfalke", 4), ("doppeldecker", -7), ("formel", 9)):
        H = box(kit, 0, 0, z + 0.3, rz)
        z += H + 1.2
    F.camera(sc, (0, 0, z * MM / 2), 22, -65, 0.8, lens=60, fstop=9.0)
    path = V.ROOT / "3d-druck/pb-bausaetze_verpackungen.jpg"
    sc.render.filepath = str(path)
    bpy.ops.render.render(write_still=True)
    print("  ->", path.relative_to(V.ROOT), flush=True)


def main():
    arg = sys.argv[1] if len(sys.argv) > 1 else "sternfalke"
    opts = dict(a.split("=", 1) for a in sys.argv[2:])
    size, samples = int(opts.get("größe", 1400)), int(opts.get("proben", 96))
    skip = set(opts.get("ohne", "").split(","))
    for kit in (V.KITS if arg == "alle" else [arg]):
        if kit not in skip:
            shot_kit(kit, size, samples)
    if arg == "alle":
        shot_stack(size, samples)


if __name__ == "__main__":
    main()
