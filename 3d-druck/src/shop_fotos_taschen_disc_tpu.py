"""Realistische Shopfotos der TPU-Taschen-Disc (Blender/Cycles über das Python-Modul bpy).

Vorher die Meshes exportieren (disc.stl flach, disc_bent.stl gebogen, Gebrauchslage, mm):
    python3 3d-druck/src/shop_fotos_taschen_disc_tpu_export.py <ordner>
Aufruf:
    pip install bpy==5.1.2
    python3 3d-druck/src/shop_fotos_taschen_disc_tpu.py <ordner mit disc.stl/disc_bent.stl> [samples]
Ergebnis: 3d-druck/taschen-disc/pb-taschen-disc-tpu_foto-<n>.jpg
"""
import math
import sys
from pathlib import Path

import bpy
from mathutils import Vector

SRC = Path(sys.argv[1])
SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 160
OUT = Path(__file__).resolve().parents[2] / "3d-druck/taschen-disc"
SIZE = 1100
TPU_COLOR = (0.30, 0.62, 0.05)   # Grass-Grün, linear
LIGHT = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.samples = SAMPLES
    sc.cycles.use_denoising = True
    sc.render.resolution_x = sc.render.resolution_y = SIZE
    sc.render.image_settings.file_format = "JPEG"
    sc.render.image_settings.quality = 90
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Medium High Contrast"
    return sc


def node(nt, kind, loc=(0, 0), **inputs):
    n = nt.nodes.new(kind)
    n.location = loc
    for k, v in inputs.items():
        n.inputs[k].default_value = v
    return n


def tpu_material():
    m = bpy.data.materials.new("TPU")
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*TPU_COLOR, 1)
    bsdf.inputs["Roughness"].default_value = 0.42
    bsdf.inputs["Subsurface Weight"].default_value = 0.35
    bsdf.inputs["Subsurface Radius"].default_value = (1.2, 2.0, 0.6)
    bsdf.inputs["Subsurface Scale"].default_value = 1.5
    bsdf.inputs["Coat Weight"].default_value = 0.15
    bsdf.inputs["Coat Roughness"].default_value = 0.3
    L = nt.links
    tc = node(nt, "ShaderNodeTexCoord", (-1200, 0))
    sep = node(nt, "ShaderNodeSeparateXYZ", (-1000, 100))
    L.new(tc.outputs["Object"], sep.inputs[0])
    # Druckschichten 0.2 mm an den Seitenwänden
    mul = node(nt, "ShaderNodeMath", (-800, 100)); mul.operation = "MULTIPLY"; mul.inputs[1].default_value = 2 * math.pi / 0.2
    L.new(sep.outputs["Z"], mul.inputs[0])
    sin = node(nt, "ShaderNodeMath", (-600, 100)); sin.operation = "SINE"
    L.new(mul.outputs[0], sin.inputs[0])
    # Textured-PEI-Struktur auf der Oberseite (Bettseite)
    noise = node(nt, "ShaderNodeTexNoise", (-800, -150), Scale=1.6, Detail=6.0)
    L.new(tc.outputs["Object"], noise.inputs["Vector"])
    # Maske: |Normal.z| (1 = waagrechte Fläche)
    geo = node(nt, "ShaderNodeNewGeometry", (-1000, -400))
    sepn = node(nt, "ShaderNodeSeparateXYZ", (-800, -400))
    L.new(geo.outputs["Normal"], sepn.inputs[0])
    absn = node(nt, "ShaderNodeMath", (-600, -400)); absn.operation = "ABSOLUTE"
    L.new(sepn.outputs["Z"], absn.inputs[0])
    mix = node(nt, "ShaderNodeMix", (-400, 0)); mix.data_type = "FLOAT"
    L.new(absn.outputs[0], mix.inputs["Factor"])
    L.new(sin.outputs[0], mix.inputs["A"])
    L.new(noise.outputs["Fac"], mix.inputs["B"])
    bump = node(nt, "ShaderNodeBump", (-200, -100), Strength=0.25, Distance=0.04)
    L.new(mix.outputs["Result"], bump.inputs["Height"])
    L.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return m


def wood_material():
    m = bpy.data.materials.new("Holz")
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    L = nt.links
    tc = node(nt, "ShaderNodeTexCoord", (-1400, 0))
    mp = node(nt, "ShaderNodeMapping", (-1200, 0))
    mp.inputs["Scale"].default_value = (0.006, 0.05, 0.05)  # Maserung entlang X
    L.new(tc.outputs["Object"], mp.inputs["Vector"])
    nz = node(nt, "ShaderNodeTexNoise", (-1000, 200), Scale=0.8, Detail=3.0)
    L.new(mp.outputs[0], nz.inputs["Vector"])
    wave = node(nt, "ShaderNodeTexWave", (-800, 0), Scale=1.2, Distortion=14.0, Detail=4.0)
    wave.inputs["Detail Scale"].default_value = 1.5
    wave.inputs["Detail Roughness"].default_value = 0.6
    wave.bands_direction = "Y"
    L.new(mp.outputs[0], wave.inputs["Vector"])
    fine = node(nt, "ShaderNodeTexNoise", (-800, -300), Scale=900.0, Detail=2.0)
    fine.inputs["Roughness"].default_value = 0.4
    ramp = node(nt, "ShaderNodeValToRGB", (-500, 0))
    ramp.color_ramp.elements[0].color = (0.30, 0.17, 0.08, 1)
    ramp.color_ramp.elements[1].color = (0.55, 0.36, 0.19, 1)
    add = node(nt, "ShaderNodeMath", (-650, 0)); add.operation = "ADD"
    L.new(wave.outputs["Fac"], add.inputs[0])
    sc = node(nt, "ShaderNodeMath", (-650, 200)); sc.operation = "MULTIPLY"; sc.inputs[1].default_value = 0.6
    L.new(nz.outputs["Fac"], sc.inputs[0])
    L.new(sc.outputs[0], add.inputs[1])
    L.new(add.outputs[0], ramp.inputs["Fac"])
    L.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = 0.55
    bsdf.inputs["Coat Weight"].default_value = 0.2
    bsdf.inputs["Coat Roughness"].default_value = 0.25
    bump = node(nt, "ShaderNodeBump", (-200, -300), Strength=0.08)
    L.new(wave.outputs["Fac"], bump.inputs["Height"])
    L.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return m


def scene_base(sc):
    w = bpy.data.worlds.new("W")
    w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (0.85, 0.82, 0.78, 1)
    bg.inputs["Strength"].default_value = 0.08
    sc.world = w
    bpy.ops.mesh.primitive_plane_add(size=1500, location=(0, 0, 0))
    bpy.context.object.data.materials.append(wood_material())
    for name, loc, energy, size, color in [
        ("Key", (-260, -180, 380), 1.6e6 * LIGHT, 260, (1.0, 0.95, 0.88)),
        ("Fill", (320, -120, 200), 3.0e5 * LIGHT, 300, (0.9, 0.95, 1.0)),
        ("Rim", (60, 320, 160), 6.0e5 * LIGHT, 160, (1.0, 1.0, 1.0)),
    ]:
        ld = bpy.data.lights.new(name, "AREA")
        ld.energy, ld.size, ld.color = energy, size, color
        ob = bpy.data.objects.new(name, ld)
        ob.location = loc
        sc.collection.objects.link(ob)
        aim(ob, (0, 0, 0))


def aim(ob, target):
    d = Vector(target) - ob.location
    ob.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()


def load(name, mat, loc=(0, 0, 0), rot=(0, 0, 0)):
    bpy.ops.wm.stl_import(filepath=str(SRC / name))
    ob = bpy.context.selected_objects[0]
    ob.data.materials.append(mat)
    # Mesh aufräumen: Nadel-Dreiecke aus dem STL verursachen sonst Schattierungsstreifen
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.remove_doubles(threshold=0.001)
    bpy.ops.mesh.dissolve_degenerate(threshold=0.01)
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    bpy.ops.object.shade_auto_smooth(angle=math.radians(30))
    ob.rotation_euler = [math.radians(a) for a in rot]
    ob.location = loc
    return ob


def camera(sc, loc, target, lens=85, fstop=4.0):
    cd = bpy.data.cameras.new("Cam")
    cd.lens = lens
    cd.dof.use_dof = True
    cd.dof.aperture_fstop = fstop
    cd.dof.focus_distance = (Vector(loc) - Vector(target)).length
    cd.clip_start, cd.clip_end = 5, 20000
    ob = bpy.data.objects.new("Cam", cd)
    ob.location = loc
    sc.collection.objects.link(ob)
    aim(ob, target)
    sc.camera = ob


def shot(fn, build):
    sc = reset()
    scene_base(sc)
    build(sc, tpu_material())
    sc.render.filepath = str(OUT / fn)
    bpy.ops.render.render(write_still=True)
    print("✓", OUT / fn, flush=True)


def s1(sc, mat):   # Hauptbild: flach auf dem Tisch, Logo zur Kamera
    load("disc.stl", mat, rot=(0, 0, -25))
    camera(sc, (0, -235, 165), (0, 2, 3), lens=70, fstop=2.8)


def s2(sc, mat):   # Unterseite: Rand und Lippe, dahinter zweite Disc mit Logo
    load("disc.stl", mat, loc=(-28, -8, 11), rot=(180, 0, 10))
    load("disc.stl", mat, loc=(70, 95, 0), rot=(0, 0, -40))
    camera(sc, (-10, -250, 215), (15, 25, 4), lens=55, fstop=3.2)


def s3(sc, mat):   # gebogen: zeigt, dass TPU weich ist
    load("disc_bent.stl", mat, rot=(0, 0, 15))
    camera(sc, (40, -230, 105), (0, 0, 16), lens=70, fstop=3.2)


if __name__ == "__main__":
    which = sys.argv[3] if len(sys.argv) > 3 else "123"
    for k, f in zip("123", (s1, s2, s3)):
        if k in which:
            shot(f"pb-taschen-disc-tpu_foto-{k}.jpg", f)
