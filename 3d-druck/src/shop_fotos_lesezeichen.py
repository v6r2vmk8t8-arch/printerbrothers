"""Fotorealistische Shop-Bilder (Blender/Cycles) des PB-Klemm-Lesezeichens
-> public/images/lesezeichen-klemme-foto-<n>.jpg

Benötigt:  pip install bpy==5.3.0
Aufruf:    python3 3d-druck/src/shop_fotos_lesezeichen.py [szene ...]   (Szenen: buch, nah, farben)
"""
import math
import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
_argv = sys.argv
sys.argv = [sys.argv[0]]
import pb_lesezeichen_klemme as B  # noqa: E402
sys.argv = _argv

OUT = B.ROOT / "public/images"
RES = int(__import__("os").environ.get("PB_RES", 1100))
SAMPLES = int(__import__("os").environ.get("PB_SAMPLES", 160))
MM = 0.001

VARIANTS = [  # Platte, PB, Düse & Schrift
    ("#1C1D1F", "#39FF14", "#EDEDED"),
    ("#2A6FD6", "#F4F4F4", "#F2B705"),
    ("#E8452C", "#1C1D1F", "#F4F4F4"),
]


def lin(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c) + (1.0,)


# ---------------------------------------------------------------- Szene / Materialien
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.samples = SAMPLES
    sc.cycles.use_denoising = True
    sc.render.resolution_x = sc.render.resolution_y = RES
    sc.render.image_settings.file_format = "JPEG"
    sc.render.image_settings.quality = 90
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Punchy"
    w = bpy.data.worlds.new("w")
    sc.world = w
    w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (0.92, 0.88, 0.82, 1)
    bg.inputs[1].default_value = 0.12
    return sc


def nodes(mat):
    mat.use_nodes = True
    nt = mat.node_tree
    return nt, nt.nodes, nt.links, nt.nodes["Principled BSDF"]


def pla(name, hexcol, rough=0.38):
    """PLA mit feinen Schichtlinien (0,2 mm) an den Seitenflächen."""
    m = bpy.data.materials.new(name)
    nt, n, l, p = nodes(m)
    p.inputs["Base Color"].default_value = lin(hexcol)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Specular IOR Level"].default_value = 0.45
    p.inputs["Subsurface Weight"].default_value = 0.04
    tc = n.new("ShaderNodeTexCoord")
    sep = n.new("ShaderNodeSeparateXYZ")
    l.new(tc.outputs["Object"], sep.inputs[0])
    mul = n.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; mul.inputs[1].default_value = 2 * math.pi / 0.2
    l.new(sep.outputs["Z"], mul.inputs[0])
    sin = n.new("ShaderNodeMath"); sin.operation = "SINE"
    l.new(mul.outputs[0], sin.inputs[0])
    noise = n.new("ShaderNodeTexNoise"); noise.inputs["Scale"].default_value = 3.0
    l.new(tc.outputs["Object"], noise.inputs["Vector"])
    add = n.new("ShaderNodeMath"); add.operation = "MULTIPLY_ADD"
    add.inputs[1].default_value = 0.15
    l.new(noise.outputs["Fac"], add.inputs[0]); l.new(sin.outputs[0], add.inputs[2])
    bump = n.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.25
    bump.inputs["Distance"].default_value = 0.02
    l.new(add.outputs[0], bump.inputs["Height"])
    l.new(bump.outputs["Normal"], p.inputs["Normal"])
    return m


def wood():
    m = bpy.data.materials.new("Holz")
    nt, n, l, p = nodes(m)
    tc = n.new("ShaderNodeTexCoord")
    mp = n.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (2.0, 28.0, 2.0)
    l.new(tc.outputs["Object"], mp.inputs["Vector"])
    nz = n.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 6.0
    nz.inputs["Detail"].default_value = 12.0; nz.inputs["Distortion"].default_value = 1.2
    l.new(mp.outputs[0], nz.inputs["Vector"])
    wv = n.new("ShaderNodeTexWave"); wv.inputs["Scale"].default_value = 9.0
    wv.inputs["Distortion"].default_value = 7.0; wv.inputs["Detail"].default_value = 6.0
    wv.bands_direction = "Y"
    l.new(mp.outputs[0], wv.inputs["Vector"])
    mix = n.new("ShaderNodeMath"); mix.operation = "MULTIPLY_ADD"; mix.inputs[1].default_value = 0.55
    l.new(nz.outputs["Fac"], mix.inputs[0]); l.new(wv.outputs["Fac"], mix.inputs[2])
    ramp = n.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = lin("#6B4528"); ramp.color_ramp.elements[0].position = 0.35
    ramp.color_ramp.elements[1].color = lin("#B98552"); ramp.color_ramp.elements[1].position = 0.95
    l.new(mix.outputs[0], ramp.inputs["Fac"])
    l.new(ramp.outputs["Color"], p.inputs["Base Color"])
    p.inputs["Roughness"].default_value = 0.55
    bump = n.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.15
    l.new(mix.outputs[0], bump.inputs["Height"]); l.new(bump.outputs["Normal"], p.inputs["Normal"])
    return m


def simple(name, hexcol, rough=0.8, bump_scale=0.0, bands=None):
    m = bpy.data.materials.new(name)
    nt, n, l, p = nodes(m)
    p.inputs["Base Color"].default_value = lin(hexcol)
    p.inputs["Roughness"].default_value = rough
    if bump_scale or bands:
        tc = n.new("ShaderNodeTexCoord")
        if bands:   # Seitenschnitt eines Buchblocks: feine Blattlinien quer zur Dicke
            wv = n.new("ShaderNodeTexWave"); wv.bands_direction = "Z"
            wv.inputs["Scale"].default_value = bands; wv.inputs["Distortion"].default_value = 0.6
            l.new(tc.outputs["Object"], wv.inputs["Vector"])
            src = wv.outputs["Fac"]
            ramp = n.new("ShaderNodeValToRGB")
            ramp.color_ramp.elements[0].color = lin("#D9D2C2")
            ramp.color_ramp.elements[1].color = lin(hexcol)
            l.new(src, ramp.inputs["Fac"]); l.new(ramp.outputs["Color"], p.inputs["Base Color"])
        else:
            nz = n.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = bump_scale
            nz.inputs["Detail"].default_value = 8
            l.new(tc.outputs["Object"], nz.inputs["Vector"])
            src = nz.outputs["Fac"]
        bump = n.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.2
        l.new(src, bump.inputs["Height"]); l.new(bump.outputs["Normal"], p.inputs["Normal"])
    return m


# ---------------------------------------------------------------- Objekte
def mesh_obj(name, tm, mat, loc=(0, 0, 0), rot=(0, 0, 0), smooth_angle=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata((np.asarray(tm.vertices) * MM).tolist(), [], np.asarray(tm.faces).tolist())
    me.validate()
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    ob.data.materials.append(mat)
    ob.location = loc
    ob.rotation_euler = rot
    return ob


def box(name, size, loc, mat, bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    ob = bpy.context.object
    ob.name = name
    ob.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        md = ob.modifiers.new("bev", "BEVEL"); md.width = bevel; md.segments = 3
    ob.data.materials.append(mat)
    return ob


def table(size=1.2):
    bpy.ops.mesh.primitive_plane_add(size=size, location=(0, 0, 0))
    ob = bpy.context.object
    ob.data.materials.append(wood())
    return ob


def area_light(loc, target, power, size, color=(1, 0.96, 0.9)):
    ld = bpy.data.lights.new("L", "AREA"); ld.energy = power; ld.size = size; ld.color = color
    ob = bpy.data.objects.new("L", ld); bpy.context.collection.objects.link(ob)
    ob.location = loc
    look_at(ob, target)
    return ob


def look_at(ob, target):
    from mathutils import Vector
    d = Vector(target) - Vector(ob.location)
    ob.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()


def camera(loc, target, lens=70, fstop=None, focus=None, focus_obj=None):
    cd = bpy.data.cameras.new("C"); cd.lens = lens
    ob = bpy.data.objects.new("C", cd); bpy.context.collection.objects.link(ob)
    ob.location = loc
    look_at(ob, target)
    if fstop:
        cd.dof.use_dof = True; cd.dof.aperture_fstop = fstop
        from mathutils import Vector
        cd.dof.focus_distance = (Vector(focus or target) - Vector(loc)).length
        if focus_obj is not None:            # Abstand entlang der Blickachse zum Fokuspunkt
            bpy.context.view_layer.update()
            fw = focus_obj.matrix_world.translation
            axis = ob.matrix_world.to_quaternion() @ Vector((0, 0, -1))
            cd.dof.focus_distance = (fw - ob.matrix_world.translation).dot(axis)
    bpy.context.scene.camera = ob
    return ob


_PARTS = None


def bookmark_parts():
    global _PARTS
    if _PARTS is None:
        base, g, w = B.build()
        _PARTS = [B.KK.to_tm(m) for m in (base, g, w)]
    return _PARTS


def focus_empty(parent, local=(0, 0.026, 0.002)):
    """Fokuspunkt in der Kopfmitte (Kopf liegt lokal bei y = 0 … 55 mm)."""
    e = bpy.data.objects.new("fokus", None); bpy.context.collection.objects.link(e)
    e.parent = parent; e.location = local
    return e


def bookmark(cols, loc=(0, 0, 0), rot=(0, 0, 0), tag=""):
    obs = []
    for tm, c, nm in zip(bookmark_parts(), cols, ("platte", "pb", "duese")):
        obs.append(mesh_obj(f"lz{tag}-{nm}", tm, pla(f"pla-{nm}{tag}", c), loc, rot))
    return obs


def lights():
    area_light((-0.35, -0.25, 0.55), (0, 0, 0), 22, 0.6)               # Fenster-Hauptlicht
    area_light((0.45, 0.2, 0.35), (0, 0, 0), 5, 0.8, (0.85, 0.9, 1))   # Aufhellung


# ---------------------------------------------------------------- Szenen
def szene_buch():
    """Geschlossenes Buch auf dem Tisch, Lesezeichen an einer Seite geklemmt, Kopf schaut oben heraus."""
    sc = reset(); table(); lights()
    BW, BL, BT, CV = 0.150, 0.215, 0.028, 0.0025
    cover = simple("Einband", "#24405E", 0.75, bump_scale=900)
    paper = simple("Buchblock", "#F3EDE0", 0.85, bands=2600)
    # Einband unten/oben + Rücken, Buchblock dazwischen (rundum 3 mm zurückgesetzt)
    box("Einband-u", (BW + 0.003, BL + 0.006, CV), (0, 0, CV / 2), cover, bevel=0.0008)
    box("Einband-o", (BW + 0.003, BL + 0.006, CV), (0, 0, BT - CV / 2), cover, bevel=0.0008)
    box("Ruecken", (0.004, BL + 0.006, BT), (-BW / 2 - 0.0005, 0, BT / 2), cover, bevel=0.0015)
    zmid = BT * 0.55
    # Buchblock in zwei Hälften mit hauchdünnem Spalt, in dem das Lesezeichen liegt
    box("Block-u", (BW - 0.003, BL, zmid - CV), (-0.0015, 0, CV + (zmid - CV) / 2), paper)
    box("Block-o", (BW - 0.003, BL, BT - CV - zmid - 0.0016), (-0.0015, 0, zmid + 0.0016 + (BT - CV - zmid - 0.0016) / 2), paper)
    # Lesezeichen: Schaft-Ansatz (y = 0) an der oberen Seitenkante, leicht schräg eingesteckt
    obs = bookmark(VARIANTS[0], loc=(0.018, BL / 2 - 0.001, zmid), rot=(0, 0, math.radians(-4)))
    camera((0.13, -0.13, 0.25), (0.008, 0.095, 0.012), lens=55, fstop=5.6, focus_obj=focus_empty(obs[0]))
    bpy.context.scene.render.filepath = str(OUT / "lesezeichen-klemme-foto-1.jpg")
    bpy.ops.render.render(write_still=True)


def szene_nah():
    """Nahaufnahme des 3D-Logos, Lesezeichen liegt schräg auf dem Tisch, geringe Schärfentiefe."""
    sc = reset(); table(); lights()
    obs = bookmark(VARIANTS[0], loc=(0, 0.02, 0), rot=(0, 0, math.radians(28)))
    camera((0.07, -0.11, 0.12), (-0.0127, 0.040, 0.0), lens=85, fstop=16, focus_obj=focus_empty(obs[0], (0, 0.020, 0.002)))
    bpy.context.scene.render.filepath = str(OUT / "lesezeichen-klemme-foto-2.jpg")
    bpy.ops.render.render(write_still=True)


def szene_farben():
    """Drei Farbvarianten nebeneinander auf dem Holztisch."""
    sc = reset(); table(); lights()
    for i, cols in enumerate(VARIANTS):
        bookmark(cols, loc=((i - 1) * 0.066, 0.0 + (i - 1) * 0.012, 0), rot=(0, 0, math.radians(-8 + i * 6)), tag=str(i))
    camera((0.03, -0.25, 0.30), (0, -0.003, 0), lens=62, fstop=6.3)
    bpy.context.scene.render.filepath = str(OUT / "lesezeichen-klemme-foto-3.jpg")
    bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    want = sys.argv[1:] or ["buch", "nah", "farben"]
    for s in want:
        globals()["szene_" + s]()
        print(s, "ok")
