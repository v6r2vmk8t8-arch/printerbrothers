"""Realistische Shop-Bilder (Blender/Cycles) für Seifen-Gussform und Seifenständer – am Waschbecken im Bad.

  form-1      Gussform offen (eine Hälfte liegt, eine steht), fertige Seifenkugel daneben
  form-2      Gussform geschlossen, Eingießtrichter oben, Seifenkugel daneben
  staender-1  Ständer mit Seifenkugel neben dem Waschbecken
  staender-2  Ständer von oben ohne Kugel (Abflussloch), Kugel liegt daneben
  set         Gussform + Ständer mit Kugel

Aufruf (Blender als Python-Modul, bpy 5.x, Python 3.11):
  einmalig:  uv venv --python 3.11 bl && uv pip install --python bl/bin/python bpy
  dann:      bl/bin/python 3d-druck/src/shop_fotos_seife.py [form-1 staender-1 …]
  Probe:     PB_PREVIEW=1 bl/bin/python 3d-druck/src/shop_fotos_seife.py form-1

Ausgabe: 3d-druck/seifenform/seifenform_<bild>.jpg (1200 x 1200)
"""
import math
import os
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
DIR = ROOT / "3d-druck/seifenform"
MM = 0.001
R_BALL = 30.0                        # Seifenkugel ⌀ 60 mm
BILDER = ["form-1", "form-2", "staender-1", "staender-2", "set"]


def hexlin(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (1.0,)


def read_stl(path):
    """Binäre STL -> (Punkte, Dreiecke) mit zusammengeführten Ecken."""
    b = path.read_bytes()
    n = int(np.frombuffer(b, np.uint32, 1, 80)[0])
    rec = np.frombuffer(b, np.dtype([("n", "<f4", 3), ("v", "<f4", (3, 3)), ("a", "<u2")]), n, 84)
    pts = rec["v"].reshape(-1, 3).astype(np.float64)
    uniq, inv = np.unique(np.round(pts, 4), axis=0, return_inverse=True)
    return uniq, inv.reshape(-1, 3)


HALF = read_stl(DIR / "Seifenform_Haelfte_2x_drucken.stl")   # Trennfläche bei z = 36
STAND = read_stl(DIR / "Sockel_hohl.stl")                    # Trichterplatte bei z = 0, offen bei z = 60


# ------------------------------------------------------------------ Szene
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.samples = 96
    sc.cycles.adaptive_threshold = 0.015
    sc.cycles.use_denoising = True
    sc.cycles.max_bounces = 16
    sc.cycles.transmission_bounces = 16
    sc.cycles.volume_bounces = 4
    sc.render.resolution_x = sc.render.resolution_y = 1200
    sc.render.image_settings.file_format = "JPEG"
    sc.render.image_settings.quality = 92
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Medium High Contrast"
    sc.view_settings.exposure = -1.2
    if os.environ.get("PB_PREVIEW"):
        sc.render.resolution_x = sc.render.resolution_y = 500
        sc.cycles.samples = 32
    return sc


def nodes_mat(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    return m, nt, nt.nodes["Principled BSDF"]


def petg():
    """Weißes PETG: leicht glänzend, Schichtlinien 0,2 mm entlang der Druckrichtung (Objekt-Z in mm)."""
    m, nt, b = nodes_mat("PETG weiß")
    b.inputs["Base Color"].default_value = hexlin("#F4F3EF")
    b.inputs["Roughness"].default_value = 0.28
    b.inputs["Specular IOR Level"].default_value = 0.55
    b.inputs["Subsurface Weight"].default_value = 0.12
    b.inputs["Subsurface Radius"].default_value = (0.002, 0.002, 0.0018)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    mul = nt.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; mul.inputs[1].default_value = 2 * math.pi / 0.2
    sn = nt.nodes.new("ShaderNodeMath"); sn.operation = "SINE"
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.15
    bump.inputs["Distance"].default_value = 0.00004
    nt.links.new(tc.outputs["Object"], sep.inputs[0])
    nt.links.new(sep.outputs["Z"], mul.inputs[0])
    nt.links.new(mul.outputs[0], sn.inputs[0])
    nt.links.new(sn.outputs[0], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    return m


def soap(color="#D3141E", density=40.0, name="Seife"):
    """Transparente Glycerinseife („Melt & Pour“), gefärbt: glänzende Oberfläche, Farbe wird mit der Dicke kräftiger."""
    m, nt, b = nodes_mat(name)
    c = hexlin(color)
    b.inputs["Base Color"].default_value = tuple(0.3 + 0.7 * x for x in c[:3]) + (1.0,)
    b.inputs["Roughness"].default_value = 0.06
    b.inputs["Transmission Weight"].default_value = 1.0
    b.inputs["IOR"].default_value = 1.46
    vol = nt.nodes.new("ShaderNodeVolumeAbsorption")
    vol.inputs["Color"].default_value = c
    vol.inputs["Density"].default_value = density
    nt.links.new(vol.outputs["Volume"], nt.nodes["Material Output"].inputs["Volume"])
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 25; nz.inputs["Detail"].default_value = 4
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.03
    nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
    nt.links.new(nz.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    return m


def plain(name, color, rough=0.5, metal=0.0, coat=0.0):
    m, nt, b = nodes_mat(name)
    b.inputs["Base Color"].default_value = hexlin(color)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat
    return m


def stone():
    """Dunkler Waschtisch aus Granit mit feiner Körnung."""
    m, nt, b = nodes_mat("Stein")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 900; nz.inputs["Detail"].default_value = 2
    nz.inputs["Distortion"].default_value = 0.0
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.42; ramp.color_ramp.elements[0].color = hexlin("#3A3D40")
    ramp.color_ramp.elements[1].position = 0.62; ramp.color_ramp.elements[1].color = hexlin("#5A5E61")
    nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
    nt.links.new(nz.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.22
    return m


def tiles():
    """Wandfliesen 10 × 20 cm (Metro), salbeigrün, helle Fuge."""
    m, nt, b = nodes_mat("Fliesen")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")   # Objekt-Koordinaten in Metern (Wand mit angewandter Skalierung)
    br = nt.nodes.new("ShaderNodeTexBrick")
    br.offset = 0.5
    br.inputs["Scale"].default_value = 2.0     # Fliese 20 × 10 cm
    br.inputs["Brick Width"].default_value = 0.4
    br.inputs["Row Height"].default_value = 0.2
    br.inputs["Mortar Size"].default_value = 0.004
    br.inputs["Mortar Smooth"].default_value = 0.6
    br.inputs["Color1"].default_value = hexlin("#B9CBBE")
    br.inputs["Color2"].default_value = hexlin("#C2D3C6")
    br.inputs["Mortar"].default_value = hexlin("#ECEAE4")
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], br.inputs["Vector"])
    nt.links.new(br.outputs["Color"], b.inputs["Base Color"])
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.5; bump.invert = True
    bump.inputs["Distance"].default_value = 0.002
    nt.links.new(br.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    b.inputs["Roughness"].default_value = 0.12
    b.inputs["Coat Weight"].default_value = 0.4
    return m


def towel_mat():
    m, nt, b = nodes_mat("Handtuch")
    b.inputs["Base Color"].default_value = hexlin("#E9E4DA")
    b.inputs["Roughness"].default_value = 1.0
    b.inputs["Sheen Weight"].default_value = 0.8
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 400; nz.inputs["Detail"].default_value = 4
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.6
    nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
    nt.links.new(nz.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    return m


def link(ob):
    bpy.context.collection.objects.link(ob)
    return ob


def lathe(name, prof, mat, steps=128):
    """Drehkörper aus Profil [(r, z), …] in Metern."""
    me = bpy.data.meshes.new(name)
    me.from_pydata([(r, 0, z) for r, z in prof], [(i, i + 1) for i in range(len(prof) - 1)], [])
    ob = link(bpy.data.objects.new(name, me))
    md = ob.modifiers.new("drehen", "SCREW"); md.steps = md.render_steps = steps; md.use_merge_vertices = True
    md.use_smooth_shade = True
    ob.data.materials.append(mat)
    return ob


def tube(name, pts, r, mat):
    cu = bpy.data.curves.new(name, "CURVE"); cu.dimensions = "3D"
    cu.bevel_depth = r; cu.bevel_resolution = 6; cu.use_fill_caps = True
    sp = cu.splines.new("BEZIER"); sp.bezier_points.add(len(pts) - 1)
    for p, q in zip(sp.bezier_points, pts):
        p.co = q; p.handle_left_type = p.handle_right_type = "AUTO"
    ob = link(bpy.data.objects.new(name, cu)); ob.data.materials.append(mat)
    return ob


def bathroom(sink_at=(-0.3, 0.13)):
    """Waschtisch (Oberkante z = 0), Aufsatzbecken mit Armatur, Fliesenwand, Handtuch."""
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0.05, -0.02)); top = bpy.context.object
    top.scale = (1.6, 0.6, 0.04); top.data.materials.append(stone())
    bev = top.modifiers.new("Fase", "BEVEL"); bev.width = 0.004; bev.segments = 3
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0.35, 0.6), rotation=(math.radians(90), 0, 0))
    wall = bpy.context.object; wall.scale = (1.6, 1.3, 1)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    wall.data.materials.append(tiles())
    # Aufsatzwaschbecken (Keramik), Außen- und Innenprofil
    ceramic = plain("Keramik", "#F7F6F3", 0.08, coat=0.8)
    sx, sy = sink_at
    prof = [(0.0, 0.0), (0.075, 0.0), (0.08, 0.004), (0.15, 0.05), (0.195, 0.11), (0.2, 0.125), (0.196, 0.13),
            (0.188, 0.128), (0.183, 0.12), (0.14, 0.06), (0.06, 0.016), (0.0, 0.014)]
    s = lathe("Becken", prof, ceramic); s.location = (sx, sy, 0)
    chrome = plain("Chrom", "#E8E8EA", 0.06, metal=1.0)
    d = lathe("Ablauf", [(0.0, 0.0155), (0.022, 0.0155), (0.024, 0.0145)], chrome); d.location = (sx, sy, 0)
    # Standarmatur hinter dem Becken, Auslauf über die Beckenmitte
    fx, fy = sx, sy + 0.24
    lathe("Armatur-Fuß", [(0.0, 0.0), (0.028, 0.0), (0.028, 0.012), (0.018, 0.02), (0.0, 0.02)], chrome).location = (fx, fy, 0)
    tube("Armatur", [(fx, fy, 0.01), (fx, fy, 0.24), (fx, fy - 0.07, 0.31), (fx, fy - 0.17, 0.27), (fx, fy - 0.2, 0.235)],
         0.014, chrome)
    tube("Hebel", [(fx, fy + 0.005, 0.2), (fx, fy + 0.07, 0.235)], 0.006, chrome)
    # Handtuch, gerollt, hinten rechts
    tw = towel_mat()
    for k, (x, y) in enumerate([(0.3, 0.25), (0.39, 0.28)]):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.045, depth=0.22, vertices=64, location=(x, y, 0.045),
                                            rotation=(0, math.radians(90), math.radians(70 + 8 * k)))
        o = bpy.context.object; o.data.materials.append(tw); o.data.shade_smooth()
        b2 = o.modifiers.new("Fase", "BEVEL"); b2.width = 0.012; b2.segments = 4


def lights():
    w = bpy.data.worlds.new("W"); bpy.context.scene.world = w
    w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = hexlin("#EAF0F6"); bg.inputs["Strength"].default_value = 0.45
    L = bpy.data.lights.new("Fenster", "AREA"); L.shape = "RECTANGLE"; L.size, L.size_y = 1.4, 1.0
    L.energy = 75; L.color = (1.0, 0.97, 0.93)
    o = link(bpy.data.objects.new("Fenster", L)); o.location = (-0.9, -0.3, 0.9); aim(o, (0, 0.05, 0))
    F = bpy.data.lights.new("Fill", "AREA"); F.size = 1.2; F.energy = 14
    f = link(bpy.data.objects.new("Fill", F)); f.location = (0.8, -0.8, 0.5); aim(f, (0, 0, 0))
    R = bpy.data.lights.new("Rim", "AREA"); R.size = 0.4; R.energy = 22
    r = link(bpy.data.objects.new("Rim", R)); r.location = (0.4, 0.3, 0.4); aim(r, (0, 0, 0.03))


def aim(ob, target):
    ob.rotation_euler = (Vector(target) - Vector(ob.location)).to_track_quat("-Z", "Y").to_euler()


def camera(loc, target, lens=70, fstop=4.0, focus=None):
    c = bpy.data.cameras.new("Cam"); c.lens = lens
    c.dof.use_dof = True; c.dof.aperture_fstop = fstop
    c.dof.focus_distance = (Vector(focus or target) - Vector(loc)).length
    o = link(bpy.data.objects.new("Cam", c)); o.location = loc; aim(o, target)
    bpy.context.scene.camera = o


# ------------------------------------------------------------------ Teile
def part(name, data, mat, rot=(0, 0, 0), loc=(0, 0)):
    """Teil aus mm-Daten, gedreht (Grad, XYZ) und auf den Waschtisch gestellt (loc in m)."""
    v, f = data
    me = bpy.data.meshes.new(name); me.from_pydata(v.tolist(), [], f.tolist()); me.validate()
    me.materials.append(mat)
    me.set_sharp_from_angle(angle=math.radians(30)); me.shade_smooth()
    ob = link(bpy.data.objects.new(name, me))
    ob.scale = (MM, MM, MM); ob.rotation_euler = tuple(math.radians(a) for a in rot)
    bpy.context.view_layer.update()
    zmin = min((ob.matrix_world @ p.co).z for p in me.vertices)
    ob.location = (loc[0], loc[1], -zmin)
    return ob


def ball(loc, mat, z=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=R_BALL * MM, segments=96, ring_count=48,
                                         location=(loc[0], loc[1], R_BALL * MM if z is None else z))
    o = bpy.context.object; o.data.materials.append(mat); o.data.shade_smooth()
    return o


def stand(loc, rz, mat):
    """Ständer in Gebrauchslage: Trichterplatte oben (Höhe 60 mm)."""
    return part("Ständer", STAND, mat, (180, 0, rz), loc)


def ball_on_stand(loc, mat):
    # Kugel liegt auf dem Trichterrand (r = 18 mm): Mitte sqrt(30² − 18²) = 24 mm über der Oberkante
    return ball(loc, mat, z=(60 + 24) * MM)


def closed_mold(loc, rz, mat):
    """Beide Hälften zusammengesteckt, Eingießtrichter oben."""
    a = part("Hälfte A", HALF, mat, (90, 0, rz), loc)
    b = part("Hälfte B", HALF, mat, (90, 0, rz + 180), loc)
    # Nach dem Kippen liegt die Trennfläche von A bei y = −36 mm, von B bei +36 mm (vor der Drehung um Z):
    # A um +36 mm, B um −36 mm in dieser Richtung schieben, dann treffen sie sich in der Mitte.
    t = math.radians(rz)
    off = Vector((-math.sin(t), math.cos(t), 0)) * 36 * MM
    a.location += off
    b.location -= off
    return a, b


def render(name):
    sc = bpy.context.scene
    sc.render.filepath = str(DIR / f"seifenform_{name}.jpg")
    bpy.ops.render.render(write_still=True)
    print("gerendert:", sc.render.filepath, flush=True)


# ------------------------------------------------------------------ Bilder
def main(which):
    for name in which:
        reset(); bathroom(); lights()
        P, S = petg(), soap()
        if name == "form-1":
            part("Hälfte liegt", HALF, P, (0, 0, 20), (0.005, 0.03))
            part("Hälfte steht", HALF, P, (90, 0, 8), (-0.05, 0.12))
            ball((0.085, 0.06), S)
            camera((0.1, -0.3, 0.12), (0.0, 0.08, 0.05), lens=55, fstop=4.0, focus=(0.0, 0.03, 0.03))
        elif name == "form-2":
            closed_mold((0.0, 0.08), 15, P)
            ball((0.09, 0.02), S)
            camera((0.09, -0.26, 0.17), (0.015, 0.09, 0.05), lens=55, fstop=4.0, focus=(0.0, 0.07, 0.06))
        elif name == "staender-1":
            stand((0.0, 0.07), 15, P)
            ball_on_stand((0.0, 0.07), S)
            camera((0.07, -0.27, 0.1), (-0.02, 0.1, 0.075), lens=55, fstop=3.5, focus=(0.0, 0.05, 0.06))
        elif name == "staender-2":
            stand((0.0, 0.07), 15, P)
            ball((0.07, 0.0), S)
            camera((0.06, -0.17, 0.25), (0.02, 0.08, 0.04), lens=60, fstop=5.0, focus=(0.0, 0.07, 0.06))
        elif name == "set":
            closed_mold((-0.05, 0.1), 20, P)
            stand((0.06, 0.06), 10, P)
            ball_on_stand((0.06, 0.06), S)
            ball((-0.02, -0.005), S)
            camera((0.1, -0.36, 0.13), (0.0, 0.1, 0.07), lens=55, fstop=4.5, focus=(0.02, 0.05, 0.05))
        render(name)


if __name__ == "__main__":
    main([a for a in sys.argv[1:] if a in BILDER] or BILDER)
