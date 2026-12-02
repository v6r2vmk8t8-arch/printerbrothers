"""Fotorealistisches Shop-Bild Noppen-Bautisch (Blender/Cycles, läuft mit dem pip-Paket `bpy`).

  python3 -m venv bpyenv && bpyenv/bin/pip install bpy
  python3 - (Export der Tisch-STLs, siehe export_stls() in diesem Skript – braucht manifold3d)
  bpyenv/bin/python 3d-druck/src/foto_bautisch_blender.py <arbeitsordner> illu    # Anleitungsbild
  python3 3d-druck/src/foto_bautisch_blender.py <arbeitsordner> seite             # Heftseite (PIL)
  bpyenv/bin/python 3d-druck/src/foto_bautisch_blender.py <arbeitsordner> foto [breite] [samples]

Gebaut wird ein Flugzeug aus generischen Klemmbausteinen (ohne Markenlogos).
"""
import json
import math
import random
import sys
from pathlib import Path

WORK = Path(sys.argv[1])
MODE = sys.argv[2]
MM = 0.001
P, PL = 8.0, 3.2                      # Noppenraster, Plattenhöhe

COLORS = {  # lineare Farbwerte (ungefähr)
    "rot": (0.50, 0.010, 0.010), "weiss": (0.80, 0.80, 0.78), "grau": (0.07, 0.075, 0.08),
    "hellgrau": (0.33, 0.35, 0.36), "schwarz": (0.012, 0.012, 0.013), "gelb": (0.90, 0.55, 0.0),
    "blau": (0.0, 0.10, 0.45), "gruen": (0.02, 0.25, 0.05), "orange": (0.85, 0.20, 0.0),
    "glas": (0.9, 0.95, 1.0), "silber": (0.5, 0.5, 0.52),
}

# Flugzeug: (i, j, k, li, lj, hoehe_in_platten, farbe, art[, extra])
# i = Länge (Nase bei +i), j = Spannweite, k = Höhe in Platten. Raster der Bauplatte.
PLANE = [
    (2, 7, 0, 14, 2, 1, "grau", "box"),
    # Rumpf unten (Farbband rot / weiß / rot), Nase grau
    (2, 7, 1, 4, 2, 3, "rot", "box"), (6, 7, 1, 4, 2, 3, "weiss", "box"), (10, 7, 1, 4, 2, 3, "rot", "box"),
    (14, 7, 1, 1, 2, 3, "rot", "box"), (15, 7, 1, 1, 2, 3, "grau", "box"),
    # Flügel (zwei Platten je Seite, Fugen sichtbar) + Fliesen + Vorderkante + rote Spitzen
    (8, 1, 1, 4, 3, 1, "weiss", "box"), (8, 4, 1, 4, 3, 1, "weiss", "box"),
    (8, 9, 1, 4, 3, 1, "weiss", "box"), (8, 12, 1, 4, 3, 1, "weiss", "box"),
    (9, 2, 2, 2, 4, 1, "weiss", "tile"), (9, 10, 2, 2, 4, 1, "weiss", "tile"),
    (11, 2, 2, 1, 4, 1, "weiss", "slope_x", 8), (11, 10, 2, 1, 4, 1, "weiss", "slope_x", 8),
    (8, 1, 2, 4, 1, 1, "rot", "box"), (8, 14, 2, 4, 1, 1, "rot", "box"),
    (11, 1, 3, 1, 1, 1, "rot", "round"), (11, 14, 3, 1, 1, 1, "gruen", "round"),
    # Rumpf oben, Cockpit, Scheibe, Nase
    (2, 7, 4, 4, 2, 3, "rot", "box"), (6, 7, 4, 3, 2, 3, "rot", "box"),
    (9, 7, 4, 1, 2, 2, "schwarz", "box"),                        # Sitz
    (11, 7, 4, 2, 2, 3, "glas", "slope_x", 8, "windscreen"),     # Windschutzscheibe
    (13, 7, 4, 2, 2, 1, "rot", "box"), (13, 7, 5, 2, 2, 2, "rot", "slope_x", 8),
    (15, 7, 4, 1, 2, 1, "grau", "box"),
    (6, 7, 7, 2, 2, 3, "rot", "slope_mx", 8), (8, 7, 7, 1, 2, 3, "rot", "box"),
    # Leitwerk
    (2, 5, 7, 2, 6, 1, "weiss", "box"), (2, 5, 8, 2, 1, 1, "rot", "tile"), (2, 10, 8, 2, 1, 1, "rot", "tile"),
    (2, 7.5, 8, 3, 1, 9, "weiss", "slope_x", 16), (2, 7.5, 17, 1, 1, 1, "rot", "tile"),
]

BRICK_KINDS = [(1, 1, 3), (1, 2, 3), (1, 4, 3), (2, 2, 3), (2, 3, 3), (2, 4, 3), (1, 2, 1), (2, 2, 1), (1, 4, 1), (2, 4, 1)]


# =============================================================== Heftseite (ohne Blender)
def make_page():
    from PIL import Image, ImageDraw, ImageFilter, ImageFont
    import numpy as np
    W, H = 1480, 2100
    bold = ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Bold.otf", 150)
    mid = ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Bold.otf", 46)
    small = ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Medium.otf", 40)
    # zarter Verlauf wie bei gedruckten Anleitungen
    y = np.linspace(0, 1, H)[:, None, None]
    bg = (np.array([214, 228, 240]) * (1 - y) + np.array([196, 214, 232]) * y) * np.ones((H, W, 3))
    page = Image.fromarray(bg.astype("uint8"))
    d = ImageDraw.Draw(page)
    # Teile-Box
    d.rounded_rectangle((70, 70, 760, 520), 28, fill=(236, 243, 249), outline=(70, 90, 110), width=5)
    illu = json.loads((WORK / "illu.json").read_text())
    for name, (bx, by, sz), lab in (("teil_scheibe", (100, 110, 330), "1x"), ("teil_sitz", (430, 140, 280), "1x")):
        im = Image.open(WORK / f"{name}.png").convert("RGBA")
        im.thumbnail((sz, sz))
        page.paste(im, (bx, by), im)
        d.text((bx + 30, 440), lab, font=mid, fill=(30, 35, 40))
    d.text((80, 560), "18", font=bold, fill=(25, 28, 32))
    # Hauptbild
    main = Image.open(WORK / "illu_flugzeug.png").convert("RGBA")
    sc = 1380 / main.width
    main = main.resize((1380, int(main.height * sc)), Image.LANCZOS)
    ox, oy = 50, 760
    page.paste(main, (ox, oy), main)
    # Pfeil: Scheibe -> Position
    (x0, y0), (x1, y1) = [(ox + px * sc, oy + py * sc) for px, py in illu["pfeil"]]
    d.line((x0, y0, x1, y1), fill=(220, 30, 30), width=12)
    ang = math.atan2(y1 - y0, x1 - x0)
    tip = [(x1, y1), (x1 - 50 * math.cos(ang - 0.45), y1 - 50 * math.sin(ang - 0.45)),
           (x1 - 50 * math.cos(ang + 0.45), y1 - 50 * math.sin(ang + 0.45))]
    d.polygon(tip, fill=(220, 30, 30))
    d.text((W - 150, H - 110), "23", font=small, fill=(40, 45, 50))
    # Papierkorn
    arr = np.asarray(page).astype(float)
    arr += np.random.default_rng(1).normal(0, 3.0, arr.shape[:2])[..., None]
    page = Image.fromarray(np.clip(arr, 0, 255).astype("uint8")).filter(ImageFilter.GaussianBlur(0.6))
    page.save(WORK / "heftseite.png")
    print("Seite:", WORK / "heftseite.png")


if MODE == "seite":
    make_page()
    sys.exit()

# =============================================================== Blender
import bpy  # noqa: E402
import bmesh  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

D = json.loads((WORK / "dims.json").read_text())
X0, Y0, ZB = 4.0, 3.5, D["BASE_H"]          # Raster-Ursprung (Zellkante) und Plattenoberkante


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


# --------------------------------------------------------------- Materialien
def node_mat(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    return m, nt, nt.nodes["Principled BSDF"]


def add_bevel_bump(nt, bsdf, radius, bump_node=None):
    bev = nt.nodes.new("ShaderNodeBevel")
    bev.inputs["Radius"].default_value = radius
    bev.samples = 6
    if bump_node is not None:
        nt.links.new(bev.outputs["Normal"], bump_node.inputs["Normal"])
        nt.links.new(bump_node.outputs["Normal"], bsdf.inputs["Normal"])
    else:
        nt.links.new(bev.outputs["Normal"], bsdf.inputs["Normal"])


_mats = {}


def abs_mat(col):
    if col in _mats:
        return _mats[col]
    m, nt, b = node_mat("abs_" + col)
    b.inputs["Base Color"].default_value = (*COLORS[col], 1)
    if col == "glas":
        b.inputs["Transmission Weight"].default_value = 1.0
        b.inputs["Roughness"].default_value = 0.03
        b.inputs["IOR"].default_value = 1.52
    elif col == "silber":
        b.inputs["Metallic"].default_value = 0.9
        b.inputs["Roughness"].default_value = 0.25
    else:
        b.inputs["Roughness"].default_value = 0.16
        b.inputs["Specular IOR Level"].default_value = 0.55
        if col == "weiss":
            b.inputs["Subsurface Weight"].default_value = 0.15
            b.inputs["Subsurface Radius"].default_value = (0.002, 0.002, 0.002)
    # sehr feine Unebenheit (Spritzguss)
    tex = nt.nodes.new("ShaderNodeTexNoise"); tex.inputs["Scale"].default_value = 900
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.03
    nt.links.new(tex.outputs["Fac"], bump.inputs["Height"])
    add_bevel_bump(nt, b, 0.00035, bump)
    _mats[col] = m
    return m


def pla_mat(name, rgb, rough=0.42, layers=True, sss=0.0):
    """Gedrucktes PLA: Schichtlinien (0,2 mm) als Bump + weiche Kanten."""
    m, nt, b = node_mat(name)
    b.inputs["Base Color"].default_value = (*rgb, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Specular IOR Level"].default_value = 0.45
    if sss:
        b.inputs["Subsurface Weight"].default_value = sss
        b.inputs["Subsurface Radius"].default_value = (0.003, 0.003, 0.003)
    coord = nt.nodes.new("ShaderNodeTexCoord")
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.22
    bump.inputs["Distance"].default_value = 0.00004
    if layers:
        sep = nt.nodes.new("ShaderNodeSeparateXYZ")
        nt.links.new(coord.outputs["Object"], sep.inputs[0])
        mul = nt.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; mul.inputs[1].default_value = 2 * math.pi / 0.0002
        nt.links.new(sep.outputs["Z"], mul.inputs[0])
        sn = nt.nodes.new("ShaderNodeMath"); sn.operation = "SINE"
        nt.links.new(mul.outputs[0], sn.inputs[0])
        nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 300
        add = nt.nodes.new("ShaderNodeMath"); add.operation = "MULTIPLY_ADD"
        nt.links.new(nz.outputs["Fac"], add.inputs[1]); add.inputs[2].default_value = 0.0
        nt.links.new(sn.outputs[0], add.inputs[0])
        nt.links.new(add.outputs[0], bump.inputs["Height"])
    else:  # strukturierte PEI-Oberfläche
        nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 2500
        nz.inputs["Detail"].default_value = 4
        nt.links.new(nz.outputs["Fac"], bump.inputs["Height"])
        bump.inputs["Strength"].default_value = 0.35
    add_bevel_bump(nt, b, 0.0005, bump)
    return m


# --------------------------------------------------------------- Bausteine
def add_studs(bm, cells, ztop, hollow=False):
    for (cx, cy) in cells:
        mat = Matrix.Translation((cx * MM, cy * MM, (ztop + 0.85) * MM))
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=28, radius1=2.4 * MM, radius2=2.4 * MM,
                              depth=1.75 * MM, matrix=mat)


def add_box(bm, x0, x1, y0, y1, z0, z1):
    c = ((x0 + x1) / 2 * MM, (y0 + y1) / 2 * MM, (z0 + z1) / 2 * MM)
    mat = Matrix.Translation(c) @ Matrix.Diagonal(((x1 - x0) * MM, (y1 - y0) * MM, (z1 - z0) * MM, 1))
    bmesh.ops.create_cube(bm, size=1.0, matrix=mat)


def add_prism(bm, prof, x0, x1):
    """Prisma entlang X aus Profil [(y,z),...] (mm)."""
    vs = [bm.verts.new((x * MM, y * MM, z * MM)) for x in (x0, x1) for (y, z) in prof]
    n = len(prof)
    bm.faces.new(vs[:n][::-1]); bm.faces.new(vs[n:])
    for k in range(n):
        a, b2 = k, (k + 1) % n
        bm.faces.new((vs[a], vs[b2], vs[n + b2], vs[n + a]))


def piece_mesh(li, lj, hp, kind, run=8.0):
    """Baustein in lokalen Koordinaten: x 0..li*P, y 0..lj*P, z 0..hp*PL (mm)."""
    bm = bmesh.new()
    g = 0.1
    Lx, Ly, H = li * P, lj * P, hp * PL
    if kind in ("box", "tile"):
        add_box(bm, g, Lx - g, g, Ly - g, 0, H)
        if kind == "box":
            add_studs(bm, [(P / 2 + a * P, P / 2 + b * P) for a in range(li) for b in range(lj)], H)
    elif kind == "round":
        bmesh.ops.create_cone(bm, cap_ends=True, segments=32, radius1=3.9 * MM, radius2=3.9 * MM, depth=H * MM,
                              matrix=Matrix.Translation((4 * MM, 4 * MM, H / 2 * MM)))
        add_studs(bm, [(4, 4)], H)
    elif kind in ("slope_x", "slope_mx"):
        lip = min(1.6, H)
        flat = max(Lx - run, 0)
        if kind == "slope_x":   # hoch hinten (x=0), fällt nach +x
            prof = [(g, 0), (Lx - g, 0), (Lx - g, lip), (max(flat, g), H), (g, H)]
            studs_x = [P / 2 + a * P for a in range(int((flat + 0.01) // P))]
        else:                   # hoch vorne (x=Lx), fällt nach -x
            prof = [(g, 0), (Lx - g, 0), (Lx - g, H), (min(Lx - flat, Lx - g), H), (g, lip)]
            studs_x = [Lx - P / 2 - a * P for a in range(int((flat + 0.01) // P))]
        if flat < g:
            prof = [q for k, q in enumerate(prof) if not (k == 4 and kind == "slope_x") and not (k == 3 and kind == "slope_mx")]
        vs = []
        for y in (g, Ly - g):
            vs.append([bm.verts.new((x * MM, y * MM, z * MM)) for (x, z) in prof])
        n = len(prof)
        bm.faces.new(vs[0][::-1]); bm.faces.new(vs[1])
        for k in range(n):
            a2, b2 = k, (k + 1) % n
            bm.faces.new((vs[0][a2], vs[0][b2], vs[1][b2], vs[1][a2]))
        add_studs(bm, [(x, P / 2 + b * P) for x in studs_x for b in range(lj)], H)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new("piece")
    bm.to_mesh(me); bm.free()
    for p in me.polygons:
        p.use_smooth = True
    return me


def place_piece(me, col, loc_mm, rot_z=0.0, tilt=(0, 0), name="stein"):
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    ob.data.materials.append(abs_mat(col))
    mod = ob.modifiers.new("bev", "BEVEL")
    mod.width = 0.28 * MM; mod.segments = 3; mod.limit_method = "ANGLE"; mod.angle_limit = math.radians(40)
    mod.harden_normals = True
    ob.rotation_euler = (tilt[0], tilt[1], rot_z)
    ob.location = Vector(loc_mm) * MM
    return ob


def build_plane(lift_windscreen=0.0, origin=(X0, Y0, ZB), only=None):
    obs = []
    for spec in PLANE:
        i, j, k, li, lj, hp, col, kind = spec[:8]
        run = spec[8] if len(spec) > 8 else 8.0
        tag = spec[9] if len(spec) > 9 else ""
        if only and tag not in only:
            continue
        me = piece_mesh(li, lj, hp, kind, run)
        z = origin[2] + k * PL + (lift_windscreen if tag == "windscreen" else 0)
        obs.append(place_piece(me, col, (origin[0] + i * P, origin[1] + j * P, z), name=tag or "flugzeug"))
    # Propeller
    hx, hy, hz = origin[0] + 16 * P, origin[1] + 8 * P, origin[2] + 2.5 * PL
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=3.2 * MM, depth=5 * MM, location=((hx + 2.5) * MM, hy * MM, hz * MM),
                                        rotation=(0, math.pi / 2, 0))
    hub = bpy.context.object; hub.data.materials.append(abs_mat("hellgrau")); obs.append(hub)
    bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=4.2 * MM, radius2=0.8 * MM, depth=7 * MM,
                                    location=((hx + 8.5) * MM, hy * MM, hz * MM), rotation=(0, math.pi / 2, 0))
    sp = bpy.context.object; sp.data.materials.append(abs_mat("rot")); obs.append(sp)
    for a in (0.35, 0.35 + 2 * math.pi / 3, 0.35 + 4 * math.pi / 3):
        bm = bmesh.new()
        add_box(bm, -0.8, 0.8, -3.2, 3.2, 3, 30)
        for v in bm.verts:  # Blattspitze schmaler
            if v.co.z > 20 * MM:
                v.co.y *= 0.7
        me = bpy.data.meshes.new("blatt"); bm.to_mesh(me); bm.free()
        for p in me.polygons:
            p.use_smooth = True
        ob = bpy.data.objects.new("blatt", me); bpy.context.collection.objects.link(ob)
        ob.data.materials.append(abs_mat("schwarz"))
        mod = ob.modifiers.new("bev", "BEVEL"); mod.width = 0.4 * MM; mod.segments = 3; mod.harden_normals = True
        ob.location = ((hx + 4) * MM, hy * MM, hz * MM)
        ob.rotation_euler = (a, 0.0, 0.0)
        ob.rotation_mode = "XYZ"
        ob.rotation_euler = (a, math.radians(18), 0)
        obs.append(ob)
    for ob in obs:
        if ob.type == "MESH" and not ob.modifiers:
            for p in ob.data.polygons:
                p.use_smooth = True
            mod = ob.modifiers.new("bev", "BEVEL"); mod.width = 0.3 * MM; mod.segments = 3
            mod.limit_method = "ANGLE"; mod.harden_normals = True
    return obs


# --------------------------------------------------------------- Szene
def import_stl(name, mat):
    bpy.ops.wm.stl_import(filepath=str(WORK / f"{name}.stl"), global_scale=MM)
    ob = bpy.context.selected_objects[0]
    ob.data.materials.clear(); ob.data.materials.append(mat)
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(30))
    return ob


def loose_bricks(rng, area, z0, colors, n, layers=2):
    x0, x1, y0, y1 = area
    placed = []
    for layer in range(layers):
        tries = 0
        cnt = 0
        while cnt < (n if layer == 0 else n // 2) and tries < 600:
            tries += 1
            li, lj, hp = rng.choice(BRICK_KINDS)
            r = 0.5 * math.hypot(li * P, lj * P) + 0.6
            cx, cy = rng.uniform(x0 + r, x1 - r), rng.uniform(y0 + r, y1 - r)
            if layer == 0 and any(math.hypot(cx - a, cy - b) < r + rr for a, b, rr in placed):
                continue
            rot = rng.uniform(0, 2 * math.pi)
            flip = layer == 0 and rng.random() < 0.18
            tilt = (rng.uniform(-0.25, 0.25), rng.uniform(-0.25, 0.25)) if layer else (0, 0)
            if flip:
                tilt = (math.pi, 0)
            me = piece_mesh(li, lj, hp, "box")
            ob = place_piece(me, rng.choice(colors), (0, 0, 0), name="lose")
            # um die Mitte drehen
            ob.data.transform(Matrix.Translation((-li * P / 2 * MM, -lj * P / 2 * MM, 0)))
            z = z0 + (hp * PL + 1.8 if flip else 0) + (9.0 if layer else 0)
            ob.location = (cx * MM, cy * MM, z * MM)
            ob.rotation_euler = (tilt[0], tilt[1], rot)
            if layer == 0:
                placed.append((cx, cy, r))
            cnt += 1


def booklet(page_img):
    th = math.radians(D["OPEN"])
    YA, ZA, R = D["Y_AXIS"], D["Z_AXIS"], D["BARREL_R"]
    u = (math.cos(th), math.sin(th)); nv = (-math.sin(th), math.cos(th))

    def P_(s, n, x):   # Panel-Koordinaten -> Welt (mm)
        yr, zr = s * u[0] + n * nv[0], s * u[1] + n * nv[1]
        return Vector((x * MM, (YA - yr) * MM, (ZA + zr) * MM))
    nb, T, Hh, Wd = -R, 4.0, 210.0, 148.0
    s0 = (ZB - ZA - nb * nv[1]) / u[1] + 0.3
    xa, xb = D["W"] / 2 - Wd / 2, D["W"] / 2 + Wd / 2
    # Block (Seitenschnitt weiß)
    bm = bmesh.new()
    vs = [bm.verts.new(P_(s0 + s, nb - n, x)) for x in (xa, xb) for s in (0, Hh) for n in (0.05, T - 0.15)]
    idx = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 2, 6, 4), (1, 5, 7, 3), (0, 4, 5, 1), (2, 3, 7, 6)]
    for f in idx:
        bm.faces.new([vs[k] for k in f])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new("heft"); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new("heft", me); bpy.context.collection.objects.link(ob)
    m, nt, b = node_mat("papierkante")
    b.inputs["Base Color"].default_value = (0.78, 0.78, 0.76, 1); b.inputs["Roughness"].default_value = 0.8
    wave = nt.nodes.new("ShaderNodeTexWave"); wave.inputs["Scale"].default_value = 400
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.2
    nt.links.new(wave.outputs["Fac"], bump.inputs["Height"]); nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    ob.data.materials.append(m)
    mod = ob.modifiers.new("bev", "BEVEL"); mod.width = 0.6 * MM; mod.segments = 2
    # Seite (leicht gewölbt)
    bm = bmesh.new()
    nx, ns = 24, 30
    grid = []
    for a in range(nx + 1):
        row = []
        for c in range(ns + 1):
            fx, fs = a / nx, c / ns
            bulge = 0.9 * math.sin(math.pi * fx) * (0.3 + 0.7 * fs)   # Seite wölbt sich leicht nach vorn
            row.append(bm.verts.new(P_(s0 + fs * Hh, nb - T - bulge, xa + fx * Wd)))
        grid.append(row)
    uv = bm.loops.layers.uv.new()
    for a in range(nx):
        for c in range(ns):
            f = bm.faces.new((grid[a][c], grid[a + 1][c], grid[a + 1][c + 1], grid[a][c + 1]))
            for lp, (da, dc) in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))):
                lp[uv].uv = ((a + da) / nx, (c + dc) / ns)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new("seite"); bm.to_mesh(me); bm.free()
    for p in me.polygons:
        p.use_smooth = True
    pg = bpy.data.objects.new("seite", me); bpy.context.collection.objects.link(pg)
    sol = pg.modifiers.new("dicke", "SOLIDIFY"); sol.thickness = 0.25 * MM
    m, nt, b = node_mat("papier")
    img = nt.nodes.new("ShaderNodeTexImage"); img.image = bpy.data.images.load(str(page_img))
    nt.links.new(img.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.42
    b.inputs["Specular IOR Level"].default_value = 0.35
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 1500
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.05
    nt.links.new(nz.outputs["Fac"], bump.inputs["Height"]); nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    pg.data.materials.append(m)


def wood_mat():
    m, nt, b = node_mat("holz")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (1.0, 14.0, 1.0)
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    wave = nt.nodes.new("ShaderNodeTexWave"); wave.wave_type = "RINGS"
    wave.inputs["Scale"].default_value = 3.0; wave.inputs["Distortion"].default_value = 6.0
    wave.inputs["Detail"].default_value = 6; wave.inputs["Detail Scale"].default_value = 1.5
    nt.links.new(mp.outputs["Vector"], wave.inputs["Vector"])
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 60; nz.inputs["Detail"].default_value = 8
    nt.links.new(mp.outputs["Vector"], nz.inputs["Vector"])
    mix = nt.nodes.new("ShaderNodeMath"); mix.operation = "MULTIPLY_ADD"; mix.inputs[1].default_value = 0.75
    nt.links.new(wave.outputs["Fac"], mix.inputs[0]); nt.links.new(nz.outputs["Fac"], mix.inputs[2])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.25; ramp.color_ramp.elements[0].color = (0.20, 0.10, 0.04, 1)
    ramp.color_ramp.elements[1].position = 1.0; ramp.color_ramp.elements[1].color = (0.46, 0.27, 0.13, 1)
    nt.links.new(mix.outputs[0], ramp.inputs[0]); nt.links.new(ramp.outputs[0], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.38
    b.inputs["Coat Weight"].default_value = 0.25; b.inputs["Coat Roughness"].default_value = 0.2
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.05
    nt.links.new(nz.outputs["Fac"], bump.inputs["Height"]); nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    return m


def plain_mat(name, rgb, rough=0.6):
    m, nt, b = node_mat(name)
    b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough
    return m


def mug(loc, col):
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.042, depth=0.095, location=(loc[0], loc[1], 0.0475))
    a = bpy.context.object
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.038, depth=0.095, location=(loc[0], loc[1], 0.0525))
    inner = bpy.context.object
    mod = a.modifiers.new("b", "BOOLEAN"); mod.object = inner; mod.operation = "DIFFERENCE"
    bpy.context.view_layer.objects.active = a; bpy.ops.object.modifier_apply(modifier="b")
    bpy.data.objects.remove(inner)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.026, minor_radius=0.0065, location=(loc[0] + 0.045, loc[1], 0.05), rotation=(math.pi / 2, 0, 0))
    h = bpy.context.object
    for o in (a, h):
        o.data.materials.append(plain_mat("tasse", col, 0.15))
        bpy.context.view_layer.objects.active = o; bpy.ops.object.shade_smooth()


def plant(loc):
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.06, depth=0.11, location=(loc[0], loc[1], 0.055))
    pot = bpy.context.object; pot.data.materials.append(plain_mat("topf", (0.55, 0.25, 0.14), 0.7))
    rng = random.Random(4)
    leaf = plain_mat("blatt", (0.03, 0.18, 0.04), 0.45)
    for k in range(26):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=8, radius=0.03,
                                             location=(loc[0] + rng.uniform(-0.06, 0.06), loc[1] + rng.uniform(-0.06, 0.06), 0.13 + rng.uniform(0, 0.17)))
        o = bpy.context.object; o.scale = (1.6, 0.5, 0.12); o.rotation_euler = (rng.uniform(-1, 1), rng.uniform(-1, 1), rng.uniform(0, 6))
        o.data.materials.append(leaf); bpy.ops.object.shade_smooth()


def look_at(ob, target):
    d = Vector(target) - ob.location
    ob.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()


def setup_render(w, h, samples, transparent=False):
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.samples = samples
    sc.cycles.use_denoising = True
    sc.cycles.max_bounces = 10
    sc.cycles.transmission_bounces = 10
    sc.render.resolution_x, sc.render.resolution_y = w, h
    sc.render.film_transparent = transparent
    sc.view_settings.view_transform = "AgX"
    try:
        sc.view_settings.look = "AgX - Medium High Contrast"
    except TypeError:
        pass
    sc.render.image_settings.file_format = "PNG"


def world(col, strength):
    w = bpy.data.worlds.new("w"); bpy.context.scene.world = w
    w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (*col, 1); bg.inputs[1].default_value = strength


def area_light(loc, target, size, energy, color=(1, 1, 1)):
    bpy.ops.object.light_add(type="AREA", location=loc)
    l = bpy.context.object
    l.data.shape = "RECTANGLE"; l.data.size, l.data.size_y = size
    l.data.energy = energy; l.data.color = color
    look_at(l, target)
    return l


# --------------------------------------------------------------- Modi
def illu():
    """Bauschritt-Bild für die Heftseite (transparent) + zwei Teile-Bilder."""
    from bpy_extras.object_utils import world_to_camera_view
    reset()
    setup_render(1400, 1000, 64, transparent=True)
    world((1, 1, 1), 0.45)
    obs = build_plane(lift_windscreen=26.0, origin=(0, 0, 0))
    area_light((0.3, -0.5, 0.6), (0.07, 0.064, 0), (0.8, 0.8), 18)
    bpy.ops.object.camera_add(location=(0.07 + 0.36, 0.064 - 0.30, 0.34))
    cam = bpy.context.object; bpy.context.scene.camera = cam
    cam.data.type = "ORTHO"; cam.data.ortho_scale = 0.185
    look_at(cam, (0.07, 0.064, 0.012))
    sc = bpy.context.scene
    bpy.context.view_layer.update()
    ws = next(o for o in obs if o.name.startswith("windscreen"))
    a = ws.matrix_world @ Vector((8 * MM, 8 * MM, -3 * MM))
    b2 = ws.matrix_world @ Vector((8 * MM, 8 * MM, -21 * MM))
    pts = []
    for v in (a, b2):
        c = world_to_camera_view(sc, cam, v)
        pts.append((c.x * 1400, (1 - c.y) * 1000))
    (WORK / "illu.json").write_text(json.dumps({"pfeil": pts}))
    sc.render.filepath = str(WORK / "illu_flugzeug.png"); bpy.ops.render.render(write_still=True)
    # Einzelteile
    for tag, sel in (("teil_scheibe", "windscreen"), ("teil_sitz", None)):
        reset(); _mats.clear()
        setup_render(500, 500, 48, transparent=True); world((1, 1, 1), 0.45)
        if sel:
            build_plane(origin=(0, 0, 0), only={sel})
            tgt = (11 * P * MM + 0.008, 7 * P * MM + 0.008, 4 * PL * MM + 0.005)
        else:
            place_piece(piece_mesh(1, 2, 2, "box"), "schwarz", (0, 0, 0))
            tgt = (0.004, 0.008, 0.003)
        area_light((0.3, -0.5, 0.6), tgt, (0.8, 0.8), 18)
        bpy.ops.object.camera_add(location=(tgt[0] + 0.30, tgt[1] - 0.24, tgt[2] + 0.26))
        cam = bpy.context.object; sc = bpy.context.scene; sc.camera = cam
        cam.data.type = "ORTHO"; cam.data.ortho_scale = 0.034
        look_at(cam, tgt)
        sc.render.filepath = str(WORK / f"{tag}.png"); bpy.ops.render.render(write_still=True)


def foto(width, samples):
    reset()
    setup_render(width, width, samples)
    world((0.55, 0.62, 0.75), 0.12)
    black = pla_mat("pla_schwarz", (0.018, 0.018, 0.02), 0.48)
    import_stl("base", black)
    import_stl("sides", black)
    import_stl("panel", pla_mat("pla_schwarz_pei", (0.02, 0.02, 0.022), 0.55, layers=False))
    white = pla_mat("pla_weiss", (0.78, 0.76, 0.72), 0.45, sss=0.08)
    for k in range(5):
        import_stl(f"bin{k}", white)
    build_plane()
    booklet(WORK / "heftseite.png")
    # lose Steine in den Schalen (vorsortiert nach Farben)
    rng = random.Random(7)
    floor = D["BASE_H"] - D["POCKET"] + D["BIN_FLOOR"]
    sets = [["rot", "rot", "orange"], ["weiss", "weiss", "hellgrau"], ["blau", "blau", "gelb"],
            ["gelb", "gelb", "gruen"], ["grau", "schwarz", "hellgrau"]]
    for k, (a, b2, c, d) in enumerate(D["bins"]):
        loose_bricks(rng, (a + 1.8, b2 - 1.8, c + 1.8, d - 1.8), floor, sets[k], 22 if k < 2 else 14)
    # ein paar Steine auf der Platte
    for (li, lj, hp, col, x, y, r) in [(2, 4, 3, "rot", 25, 22, 0), (1, 2, 1, "weiss", 30, 70, 0), (2, 2, 3, "gelb", 60, 15, 0)]:
        place_piece(piece_mesh(li, lj, hp, "box"), col, (X0 + x - 4 + 4, Y0 + y - 3.5 + 0.5, ZB))
    # Umgebung
    bpy.ops.mesh.primitive_plane_add(size=3, location=(0.1, 0.4, 0))
    bpy.context.object.data.materials.append(wood_mat())
    bpy.ops.mesh.primitive_plane_add(size=4, location=(0.1, 0.95, 1.0), rotation=(math.pi / 2, 0, 0))
    bpy.context.object.data.materials.append(plain_mat("wand", (0.62, 0.60, 0.56), 0.9))
    mug((-0.28, 0.42), (0.85, 0.83, 0.80))
    plant((0.55, 0.55))
    # Licht: großes Fenster links, Aufheller rechts, Kante von hinten
    area_light((-1.3, -0.2, 1.1), (0.08, 0.1, 0.05), (1.4, 1.0), 160, (1.0, 0.95, 0.88))
    area_light((1.2, -0.9, 0.6), (0.08, 0.1, 0.05), (1.0, 1.0), 18, (0.9, 0.95, 1.0))
    area_light((0.3, 1.2, 0.8), (0.08, 0.1, 0.05), (0.8, 0.5), 35, (1.0, 0.97, 0.93))
    # Kamera
    bpy.ops.object.camera_add(location=(0.31, -0.31, 0.23))
    cam = bpy.context.object; bpy.context.scene.camera = cam
    cam.data.lens = 40
    target = (0.08, 0.08, 0.045)
    look_at(cam, target)
    cam.data.dof.use_dof = True
    cam.data.dof.focus_distance = (Vector((0.10, 0.07, 0.02)) - cam.location).length
    cam.data.dof.aperture_fstop = 3.2
    sc = bpy.context.scene
    sc.view_settings.exposure = -0.35
    sc.render.filepath = str(WORK / f"foto_{width}.png")
    bpy.ops.render.render(write_still=True)
    print("Foto:", sc.render.filepath)


if MODE == "illu":
    illu()
elif MODE == "foto":
    foto(int(sys.argv[3]) if len(sys.argv) > 3 else 1400, int(sys.argv[4]) if len(sys.argv) > 4 else 256)
