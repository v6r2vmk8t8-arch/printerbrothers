"""Wohnzimmer-Rendering des Bogenhalters (Blender: pip install bpy).

Aufruf:  python3 3d-druck/src/pb_bogenhalter_bild.py raum|detail [--entwurf]
"""
import sys
from math import cos, radians, sin
from pathlib import Path

import bpy
from mathutils import Matrix, Vector

OUT = Path(__file__).resolve().parents[1] / "bogenhalter"
WAS = sys.argv[1] if len(sys.argv) > 1 else "raum"
MOD, ABST = 0.170, 0.52     # Bogenabstand, Mittenabstand der Leisten (m)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene


def mat(name, col, rough=0.5, holz=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (*col, 1)
    b.inputs["Roughness"].default_value = rough
    if holz:
        co = nt.nodes.new("ShaderNodeTexCoord")
        mp = nt.nodes.new("ShaderNodeMapping")
        mp.inputs["Scale"].default_value = holz[1]
        no = nt.nodes.new("ShaderNodeTexNoise")
        no.inputs["Scale"].default_value = 6
        no.inputs["Detail"].default_value = 6
        r = nt.nodes.new("ShaderNodeValToRGB")
        r.color_ramp.elements[0].position = 0.35
        r.color_ramp.elements[1].position = 0.65
        r.color_ramp.elements[0].color = (*col, 1)
        r.color_ramp.elements[1].color = (*holz[0], 1)
        nt.links.new(co.outputs["Object"], mp.inputs["Vector"])
        nt.links.new(mp.outputs["Vector"], no.inputs["Vector"])
        nt.links.new(no.outputs["Fac"], r.inputs["Fac"])
        nt.links.new(r.outputs["Color"], b.inputs["Base Color"])
    return m


laengs = (0.6, 14, 14)
SCHWARZ = mat("schwarz", (0.018, 0.018, 0.02), 0.6)
NUSS = mat("nuss", (0.16, 0.07, 0.03), 0.5, ((0.27, 0.13, 0.06), (30, 200, 30)))
LEDER = mat("leder", (0.30, 0.13, 0.05), 0.65)
WAND = mat("wand", (0.74, 0.71, 0.66), 0.95)
BOEGEN = [
    (mat("b1", (0.33, 0.14, 0.05), 0.3, ((0.50, 0.25, 0.10), laengs)), 0.035),
    (mat("b2", (0.10, 0.04, 0.02), 0.3, ((0.22, 0.09, 0.04), laengs)), 0.055),
    (mat("b3", (0.50, 0.30, 0.13), 0.3, ((0.62, 0.40, 0.20), laengs)), 0.03),
    (mat("b4", (0.20, 0.08, 0.03), 0.3, ((0.40, 0.18, 0.07), laengs)), 0.06),
]
GRIFF = mat("griff", (0.02, 0.015, 0.012), 0.7)
ROT = mat("federn", (0.45, 0.03, 0.03), 0.8)
SEHNE = mat("sehne", (0.03, 0.03, 0.03), 0.8)


def netz(name, v, f, m, glatt=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata(v, [], f)
    o = bpy.data.objects.new(name, me)
    sc.collection.objects.link(o)
    me.materials.append(m)
    if glatt:
        me.shade_smooth()
    return o


def stl(datei, m):
    bpy.ops.wm.stl_import(filepath=str(OUT / datei), global_scale=0.001)
    o = bpy.context.selected_objects[0]
    o.data.transform(o.matrix_basis)      # Maßstab mm -> m ins Netz übernehmen
    o.data.materials.clear()
    o.data.materials.append(m)
    return o.data, o


def leder(x0, z0):
    """2,5-mm-Lederstreifen, folgt Neigung und Querwölbung."""
    v, f, n = [], [], 13
    for d in (0.0, 0.0025):
        for iy in (0.0704, 0.1176):
            for i in range(n):
                q = -0.013 + 0.026 * i / (n - 1)
                v.append((x0 + q, -iy, z0 + 0.0551 + (iy - 0.014) * 0.0699 - q * q / 0.09 + d))
    g = lambda d, y, i: d * 2 * n + y * n + i  # noqa: E731
    for i in range(n - 1):
        f += [(g(1, 0, i), g(1, 0, i + 1), g(1, 1, i + 1), g(1, 1, i)),
              (g(0, 0, i), g(0, 1, i), g(0, 1, i + 1), g(0, 0, i + 1)),
              (g(0, 1, i), g(1, 1, i), g(1, 1, i + 1), g(0, 1, i + 1))]
    for i in (0, n - 1):
        f.append((g(0, 0, i), g(1, 0, i), g(1, 1, i), g(0, 1, i)))
    netz("leder", v, f, LEDER, False)


def bogen(z0, m, recurve, k):
    """Entspannter Recurve/Langbogen; bei |x| = ABST/2 liegt die Unterseite auf z0."""
    L, N = 0.80 + 0.02 * k, 160
    glatt = lambda s: max(0, min(1, s)) ** 2 * (3 - 2 * max(0, min(1, s)))  # noqa: E731
    flex = lambda a: 0.10 * max(0, a - 0.22) ** 2  # noqa: E731
    yc = -0.070 - 0.0225
    ringe = []
    for i in range(N + 1):
        s = -1 + 2 * i / N
        a = abs(s) * L
        x = s * L
        z = flex(a) + recurve * 3.2 * max(0, (a - 0.55) / 0.25) ** 2.2
        mitte = 1 - glatt((a - 0.09) / 0.14)
        dick = 0.010 + 0.030 * mitte - 0.004 * a
        br = 0.044 - 0.026 * glatt((a - 0.30) / 0.5)
        z += 0.018 * mitte + (0.010 * sin(x * 28) * mitte if recurve > .04 else 0)
        ringe.append((x, z, dick, br))
    basis = min(r[1] - r[2] / 2 for r in ringe if abs(abs(r[0]) - ABST / 2) < 0.014)
    v, f, Q = [], [], 16
    for x, z, d, br in ringe:
        for q in range(Q):
            w = 2 * 3.14159265 * q / Q
            c, s_ = cos(w), sin(w)
            e = lambda u: (abs(u) ** 0.45) * (1 if u > 0 else -1)  # noqa: E731
            v.append((x, yc + br / 2 * e(c), z0 - basis + z + d / 2 * e(s_)))
    for i in range(N):
        for q in range(Q):
            f.append((i * Q + q, i * Q + (q + 1) % Q, (i + 1) * Q + (q + 1) % Q, (i + 1) * Q + q))
    f += [tuple(range(Q)), tuple(N * Q + q for q in range(Q))]
    o = netz("bogen", v, f, m)
    o.data.materials.append(GRIFF)
    for p in o.data.polygons:
        if abs(p.center.x) < 0.05:
            p.material_index = 1
    # lose durchhängende Sehne
    cu = bpy.data.curves.new("sehne", "CURVE")
    cu.dimensions, cu.bevel_depth = "3D", 0.0013
    sp = cu.splines.new("POLY")
    sp.points.add(60)
    ze = z0 - basis + ringe[8][1]
    xe = ringe[8][0]
    for i, pt in enumerate(sp.points):
        u = -1 + i / 30
        pt.co = (-xe * u, yc - 0.028 * (1 - u ** 6), ze - (0.05 + ze - z0) * (1 - u * u), 1)
    co = bpy.data.objects.new("sehne", cu)
    cu.materials.append(SEHNE)
    sc.collection.objects.link(co)

    koecher(z0, yc)


def zyl(p, q, r, m):
    p, q = Vector(p), Vector(q)
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=(q - p).length, location=(p + q) / 2, vertices=32)
    o = bpy.context.object
    o.rotation_euler = (q - p).to_track_quat("Z", "Y").to_euler()
    o.data.materials.append(m)


def koecher(z0, yc):
    """Bogenköcher: Haube im Raum, Stiel zeigt zur Wand (43 mm über die Wurfarmkante)."""
    for x, lang in ((-0.33, 0.10), (0.33, 0.03)):
        z = z0 + 0.018
        zyl((x, yc + 0.021 + 0.043, z), (x, yc - 0.045, z), 0.0065, GRIFF)
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, yc - 0.062, z + 0.012))
        o = bpy.context.object
        o.scale = (lang, 0.035, 0.075)
        bpy.ops.object.transform_apply(scale=True)
        o.data.materials.append(NUSS if lang > .05 else GRIFF)
        bv = o.modifiers.new("b", "BEVEL")
        bv.width, bv.segments = 0.008, 4
    for i in range(4):
        zz = z0 + 0.004 + i * 0.017
        zyl((-0.33, yc - 0.062, zz), (0.46, yc - 0.062, zz), 0.0032, GRIFF)
        zyl((0.39, yc - 0.062, zz), (0.45, yc - 0.062, zz), 0.008, ROT)


md, mo = stl("pb-bogenhalter_modul_170mm_einfarbig.stl", SCHWARZ)
sd, so = stl("pb-bogenhalter_stopfen_15mm_einfarbig.stl", NUSS)
bpy.data.objects.remove(mo)
bpy.data.objects.remove(so)
for x0 in (-ABST / 2, ABST / 2):
    for k in range(4):
        o = bpy.data.objects.new("modul", md)
        sc.collection.objects.link(o)
        # Profil-X -> von der Wand (-y), Profil-Y -> hoch (z), Extrusion -> x
        o.matrix_world = Matrix([[0, 0, -1, x0 + 0.013], [-1, 0, 0, 0], [0, 1, 0, k * MOD], [0, 0, 0, 1]])
        for y in (0.012, 0.150):
            c = bpy.data.objects.new("stopfen", sd)
            sc.collection.objects.link(c)
            # Zierkopf (z=0) zeigt in den Raum
            c.matrix_world = Matrix([[1, 0, 0, x0], [0, 0, 1, -0.0158], [0, -1, 0, k * MOD + y], [0, 0, 0, 1]])
        leder(x0, k * MOD)
for k, (m, r) in enumerate(BOEGEN):
    if WAS == "raum" or k != 2:
        bogen(k * MOD + 0.0640, m, r, k)

netz("wand", [(-4, 0, -3), (4, 0, -3), (4, 0, 3), (-4, 0, 3)], [(0, 1, 2, 3)], WAND, False)
if WAS == "raum":       # Sideboard
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, -0.2, -0.62))
    o = bpy.context.object
    o.scale = (2.0, 0.40, 0.42)
    bpy.ops.object.transform_apply(scale=True)
    o.data.materials.append(mat("eiche", (0.36, 0.21, 0.10), 0.45, ((0.46, 0.29, 0.15), (0.5, 10, 10))))
    bv = o.modifiers.new("b", "BEVEL")
    bv.width = 0.004
    for x in (-0.333, 0.333):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, -0.4, -0.62))
        bpy.context.object.scale = (0.004, 0.006, 0.40)
        bpy.context.object.data.materials.append(SCHWARZ)


def licht(ort, ziel, gr, watt, farbe):
    l = bpy.data.lights.new("l", "AREA")
    l.size, l.energy, l.color = gr, watt, farbe
    o = bpy.data.objects.new("l", l)
    o.location = ort
    o.rotation_euler = (Vector(ziel) - Vector(ort)).to_track_quat("-Z", "Y").to_euler()
    sc.collection.objects.link(o)


licht((-2.6, -2.0, 1.9), (0, 0, 0.3), 1.0, 110, (1, 0.93, 0.84))
licht((2.5, -3.0, 1.2), (0, 0, 0.3), 2.5, 25, (0.86, 0.92, 1))
w = bpy.data.worlds.new("w")
sc.world = w
w.use_nodes = True
next(n for n in w.node_tree.nodes if n.type == "BACKGROUND").inputs[0].default_value = (0.35, 0.35, 0.36, 1)

cam = bpy.data.cameras.new("c")
co = bpy.data.objects.new("c", cam)
sc.collection.objects.link(co)
sc.camera = co
ort, ziel, cam.lens = (((-0.75, -3.0, 0.60), (0, 0, 0.24), 46) if WAS == "raum"
                       else ((-0.95, -0.55, 0.68), (-0.27, -0.06, 0.39), 50))
co.location = ort
co.rotation_euler = (Vector(ziel) - Vector(ort)).to_track_quat("-Z", "Y").to_euler()

sc.render.engine = "CYCLES"
ENTWURF = "--entwurf" in sys.argv
sc.cycles.samples = 12 if ENTWURF else 16
sc.cycles.max_bounces = 4
sc.cycles.use_denoising = True
sc.view_settings.view_transform = "AgX"
sc.view_settings.exposure = 0.5
sc.render.resolution_x, sc.render.resolution_y = 1350, 900
sc.render.resolution_percentage = 45 if ENTWURF else 100
sc.render.image_settings.file_format = "JPEG"
sc.render.image_settings.quality = 90
sc.render.filepath = str(OUT / f"pb-bogenhalter_bild-{WAS}.jpg")
bpy.ops.render.render(write_still=True)
