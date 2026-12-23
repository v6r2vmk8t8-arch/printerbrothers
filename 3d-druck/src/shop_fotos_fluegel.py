"""Fotorealistische Shop-Bilder der „Drachenschwingen“ (Blender/Cycles) mit eigener, gedrechselter Holzfigur.

Bewusst keine Minifigur: deren Form ist geschützt. Braucht `pip install bpy` (eigene Umgebung empfohlen).
1. python3 3d-druck/src/shop_fotos_fluegel.py --netz /pfad/fluegel.stl     (mit manifold3d)
2. <venv>/bin/python 3d-druck/src/shop_fotos_fluegel.py /pfad/fluegel.stl <Ausgabeordner> [Samples] [Bildnr ...]
"""
import math
import sys
from pathlib import Path

NECK_Z = 6.5      # Halsmitte vor der Flügelrückseite (siehe pb_figuren_fluegel.py)
GROUND = -25.0    # Standfläche der Holzfigur unter der Schulter
S = 0.1           # 1 Blender-Einheit = 1 cm


def netz(path):
    sys.path.insert(0, str(Path(__file__).parent))
    import pb_figuren_fluegel as F
    assert abs(F.NECK_Z - NECK_Z) < 1e-6
    m = F.build("schwinge", F.HOLES["mittel"]).rotate((90, 0, 0)).translate((0, NECK_Z, 0))
    F.mesh(m).export(path)


if sys.argv[1] == "--netz":
    netz(sys.argv[2])
    sys.exit()

import bpy  # noqa: E402
from mathutils import Vector  # noqa: E402

STL, OUT = sys.argv[1], Path(sys.argv[2])
SAMPLES = int(sys.argv[3]) if len(sys.argv) > 3 else 64
ONLY = [int(a) for a in sys.argv[4:]]


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]


def material(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n = m.node_tree.nodes
    return m, n, m.node_tree.links, n["Principled BSDF"]


def plastic(name, col, axis):
    """Matter PLA-Kunststoff mit feinen Druckschichten (axis = Bau-Richtung im Objekt)."""
    m, n, l, b = material(name)
    b.inputs["Base Color"].default_value = lin(col)
    b.inputs["Roughness"].default_value = .38
    b.inputs["Subsurface Weight"].default_value = .06
    b.inputs["Subsurface Radius"].default_value = (.08, .06, .05)
    tc, w, bump = n.new("ShaderNodeTexCoord"), n.new("ShaderNodeTexWave"), n.new("ShaderNodeBump")
    w.bands_direction = axis
    w.inputs["Scale"].default_value = 2 * math.pi / .16 / 20      # Schichthöhe 0,16 mm (Objekt in mm)
    bump.inputs["Strength"].default_value = .22
    bump.inputs["Distance"].default_value = .004
    l.new(tc.outputs["Object"], w.inputs["Vector"])
    l.new(w.outputs["Fac"], bump.inputs["Height"])
    l.new(bump.outputs["Normal"], b.inputs["Normal"])
    return m


def wood(name, dark, light, stretch, rough):
    m, n, l, b = material(name)
    tc, mp, no, ra, bu = (n.new("ShaderNode" + t) for t in ("TexCoord", "Mapping", "TexNoise", "ValToRGB", "Bump"))
    mp.inputs["Scale"].default_value = stretch
    no.inputs["Scale"].default_value = 1
    no.inputs["Detail"].default_value = 8
    no.inputs["Distortion"].default_value = .6
    ra.color_ramp.elements[0].position, ra.color_ramp.elements[1].position = .3, .72
    ra.color_ramp.elements[0].color, ra.color_ramp.elements[1].color = lin(dark), lin(light)
    bu.inputs["Strength"].default_value = .12
    bu.inputs["Distance"].default_value = .02
    l.new(tc.outputs["Object"], mp.inputs["Vector"])
    l.new(mp.outputs["Vector"], no.inputs["Vector"])
    l.new(no.outputs["Fac"], ra.inputs["Fac"])
    l.new(ra.outputs["Color"], b.inputs["Base Color"])
    l.new(no.outputs["Fac"], bu.inputs["Height"])
    l.new(bu.outputs["Normal"], b.inputs["Normal"])
    b.inputs["Roughness"].default_value = rough
    return m


def lathe(name, prof, mat, seg=128):
    """Drehkörper aus (Radius, Höhe)."""
    v, f = [], []
    for r, z in prof:
        v += [(r * math.cos(2 * math.pi * k / seg), r * math.sin(2 * math.pi * k / seg), z) for k in range(seg)]
    for i in range(len(prof) - 1):
        f += [(i * seg + k, i * seg + (k + 1) % seg, (i + 1) * seg + (k + 1) % seg, (i + 1) * seg + k) for k in range(seg)]
    f += [tuple(range(seg))[::-1], tuple((len(prof) - 1) * seg + k for k in range(seg))]
    me = bpy.data.meshes.new(name)
    me.from_pydata(v, [], f)
    for p in me.polygons:
        p.use_smooth = len(p.vertices) == 4
    me.materials.append(mat)
    return me


def build():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    body_w = wood("Buche", "#B98552", "#DDB383", (.35, .35, .05), .45)
    head_w = wood("Ahorn", "#D9B78A", "#EED6B0", (.3, .3, .06), .42)
    table = wood("Tisch", "#B08A60", "#D9BC94", (.2, 2.2, 2.2), .5)

    def arc(cx, cz, r, a0, a1, n=10):
        return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cz + r * math.sin(math.radians(a0 + (a1 - a0) * i / n)))
                for i in range(n + 1)]
    body = arc(5.4, GROUND + .8, .8, -90, 0, 6) + [(6.1, -21), (5.6, -17), (4.8, -13), (4.2, -10), (4.0, -6)] \
        + arc(3.0, -1.0, 1.0, 0, 90) + [(2.35, 0), (2.35, 3.0)]
    head = [(max(.01, 5.7 * math.cos(math.radians(a))), 1.2 + 5.2 + 5.4 * math.sin(math.radians(a))) for a in range(-74, 91, 4)]
    me_b, me_h = lathe("Koerper", body, body_w), lathe("Kopf", head, head_w)
    bpy.ops.wm.stl_import(filepath=STL)
    src = bpy.context.object
    me_w = src.data
    bpy.data.objects.remove(src)

    def add(me, loc, rot, mat=None):
        o = bpy.data.objects.new(me.name, me.copy() if mat else me)
        if mat:
            o.data.materials.clear()
            o.data.materials.append(mat)
            b = o.modifiers.new("Kante", "BEVEL")
            b.width, b.segments, b.limit_method, b.angle_limit = .12, 2, "ANGLE", math.radians(50)
        o.scale = (S, S, S)
        o.location = [x * S for x in loc]
        o.rotation_euler = [math.radians(a) for a in rot]
        sc.collection.objects.link(o)
        return o

    def figure(x, y, rot, col):
        p, r = (x, y, -GROUND), (0, 0, rot)
        add(me_b, p, r)
        add(me_h, p, r)
        add(me_w, p, r, plastic("PLA" + col, col, "Y"))

    def lying(x, y, rot, col):
        # Rückseite (y = +NECK_Z) nach unten
        o = add(me_w, (0, 0, 0), (0, 0, 0), plastic("PLA" + col, col, "Y"))
        o.rotation_euler = (math.radians(-90), 0, math.radians(rot))
        o.location = (x * S, y * S, NECK_Z * S)

    bpy.ops.mesh.primitive_plane_add(size=120)
    pl = bpy.context.object
    pl.data.materials.append(table)
    # Hintergrundwand, weich verlaufend
    wall, n, l, b = material("Wand")
    b.inputs["Base Color"].default_value = lin("#E3ECEA")
    b.inputs["Roughness"].default_value = .9
    bpy.ops.mesh.primitive_plane_add(size=160, location=(0, 34, 0), rotation=(math.radians(90), 0, 0))
    bpy.context.object.data.materials.append(wall)

    def light(loc, target, size, power, col):
        d = bpy.data.lights.new("L", "AREA")
        d.size, d.energy, d.color = size, power, col
        o = bpy.data.objects.new("L", d)
        o.location = loc
        o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        sc.collection.objects.link(o)
    light((-11, -11, 15), (0, 0, 2), 7, 1500, (1, .95, .88))
    light((13, -9, 8), (0, 0, 2), 9, 420, (.88, .94, 1))
    light((-6, 12, 13), (0, 0, 3), 5, 650, (1, .97, .92))
    w = bpy.data.worlds.new("W")
    sc.world = w
    w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (.8, .85, .9, 1)
    w.node_tree.nodes["Background"].inputs[1].default_value = .55
    return sc, figure, lying


def shoot(sc, name, cam, target, lens=70, fstop=5.6):
    c = bpy.data.cameras.new("K")
    o = bpy.data.objects.new("K", c)
    o.location = cam
    o.rotation_euler = (Vector(target) - Vector(cam)).to_track_quat("-Z", "Y").to_euler()
    c.lens = lens
    c.dof.use_dof = True
    c.dof.focus_distance = (Vector(target) - Vector(cam)).length
    c.dof.aperture_fstop = fstop / 10          # Einheiten in cm statt m -> Unschärfe wie bei Makrofotos
    sc.collection.objects.link(o)
    sc.camera = o
    sc.render.engine = "CYCLES"
    sc.cycles.samples = SAMPLES
    sc.cycles.use_denoising = True
    sc.render.resolution_x = sc.render.resolution_y = 1200
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Medium High Contrast"
    sc.view_settings.exposure = .75
    sc.render.image_settings.file_format = "JPEG"
    sc.render.image_settings.quality = 90
    sc.render.filepath = str(OUT / name)
    bpy.ops.render.render(write_still=True)


GREEN, RED, BLUE, YELLOW = "#1F8A45", "#C22A22", "#1F5FB8", "#E8AE12"


def b1():
    sc, fig, _ = build()
    fig(0, 0, -20, GREEN)
    shoot(sc, "figuren-fluegel-schwinge-1.jpg", (0, -21, 6.5), (0, 0, 2.3), 100)


def b2():
    sc, fig, _ = build()
    fig(0, 0, 152, RED)
    shoot(sc, "figuren-fluegel-schwinge-2.jpg", (0, -21, 7), (0, 0, 2.3), 100)


def b3():
    sc, fig, _ = build()
    fig(-55, 12, 12, BLUE)
    fig(2, -14, -8, RED)
    fig(60, 14, -20, YELLOW)
    shoot(sc, "figuren-fluegel-schwinge-3.jpg", (0, -34, 11), (0.25, 0, 1.7), 66, 8)


def b4():
    sc, _, lie = build()
    lie(0, 0, -14, GREEN)
    shoot(sc, "figuren-fluegel-schwinge-4.jpg", (2, -13, 13), (0.1, -.1, .2), 88, 9)


for i, f in enumerate((b1, b2, b3, b4), 1):
    if not ONLY or i in ONLY:
        f()
