"""Realistische Shop-Bilder (Blender/Cycles) für den Kreisel mit Zugschnur-Werfer.

  shop-1  Kreisel dreht sich auf dem Holztisch, Werfer + Zugring daneben
  shop-2  Startbereit: Kreisel hängt im Werfer, Schnur aufgewickelt
  shop-3  Nahaufnahme: drehende Spirale von oben
  shop-4  Alles, was dabei ist (Kreisel liegt, Werfer, Zugring, Schnur)

Zwei Stufen:
  1. python3 3d-druck/src/shop_renders_kreisel.py
     -> erzeugt die Meshes (Gebrauchslage) und startet Stufe 2 mit Blender-Python
  2. Blender als Python-Modul (bpy 5.x, Python 3.11), Pfad über Umgebungsvariable BPY_PYTHON,
     einmalig einrichten:  uv venv --python 3.11 bl && uv pip install --python bl/bin/python bpy

Ausgabe: 3d-druck/kreisel-werfer/pb-kreisel_shop-<n>.jpg (1400 x 1400)
"""
import math
import os
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / "3d-druck/kreisel-werfer"
NPZ = OUT / ".render_meshes.npz"

try:
    import bpy  # noqa: F401
    IN_BLENDER = True
except ImportError:
    IN_BLENDER = False


# =============================================================== Stufe 1 (normales Python)
def stage1():
    import numpy as np
    sys.path.insert(0, str(HERE))
    import pb_kreisel_werfer as K

    def arr(m):
        t = K.to_tm(m)
        return np.asarray(t.vertices, dtype=np.float64), np.asarray(t.faces, dtype=np.int32)

    data = {}
    for name, m in (("body", K.body_use), ("inlay", K.inlay_use), ("axle", K.axle),
                    ("launcher", K.launcher), ("ring", K.ring)):
        v, f = arr(m)
        data[name + "_v"], data[name + "_f"] = v, f
    data["params"] = np.array([K.TIP_Z, K.Z_STRING, K.TAB_X, K.R_SHAFT + 0.95, K.R_SHAFT, K.GUIDE_D])
    np.savez(NPZ, **data)
    py = os.environ.get("BPY_PYTHON", "/tmp/claude-0/s/562765917598/scratchpad/bl/bin/python")
    only = sys.argv[1:]
    subprocess.run([py, __file__, *only], check=True)
    NPZ.unlink(missing_ok=True)


# =============================================================== Stufe 2 (Blender)
def stage2(which):
    import bpy
    import numpy as np
    from mathutils import Euler, Matrix, Vector

    D = np.load(NPZ)
    TIP_Z, Z_STRING, TAB_X, R_WIND, R_SHAFT, GUIDE_D = D["params"]
    MM = 0.001

    def hexlin(h):
        h = h.lstrip("#")
        c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
        return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (1.0,)

    # ------------------------------------------------ Szene leeren / Renderer
    def reset():
        bpy.ops.wm.read_factory_settings(use_empty=True)
        sc = bpy.context.scene
        sc.render.engine = "CYCLES"
        sc.cycles.device = "CPU"
        sc.cycles.samples = 160
        sc.cycles.adaptive_threshold = 0.015
        sc.cycles.use_denoising = True
        sc.cycles.max_bounces = 8
        sc.render.resolution_x = sc.render.resolution_y = 1400
        sc.render.image_settings.file_format = "JPEG"
        sc.render.image_settings.quality = 92
        sc.view_settings.view_transform = "AgX"
        sc.view_settings.look = "AgX - Punchy"
        sc.render.fps = 24
        if os.environ.get("PB_PREVIEW"):   # schnelle Probe
            sc.render.resolution_x = sc.render.resolution_y = 560
            sc.cycles.samples = 40
        sc.frame_start, sc.frame_end = 0, 4
        return sc

    # ------------------------------------------------ Materialien
    def nodes_mat(name):
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        nt = m.node_tree
        bsdf = nt.nodes["Principled BSDF"]
        return m, nt, bsdf

    def pla(name, color, rough=0.4, textured=False):
        """PLA mit Schichtlinien (0,2 mm, entlang Z im Teil-Koordinatensystem in mm)."""
        m, nt, b = nodes_mat(name)
        b.inputs["Base Color"].default_value = hexlin(color)
        b.inputs["Roughness"].default_value = rough
        b.inputs["Specular IOR Level"].default_value = 0.45
        tc = nt.nodes.new("ShaderNodeTexCoord")
        bump = nt.nodes.new("ShaderNodeBump")
        if textured:   # strukturierte PEI-Platte
            nz = nt.nodes.new("ShaderNodeTexNoise")
            nz.inputs["Scale"].default_value = 3.0
            nz.inputs["Detail"].default_value = 4
            nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
            nt.links.new(nz.outputs["Fac"], bump.inputs["Height"])
            bump.inputs["Strength"].default_value = 0.35
            b.inputs["Roughness"].default_value = rough + 0.2
        else:
            sep = nt.nodes.new("ShaderNodeSeparateXYZ")
            mul = nt.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"
            mul.inputs[1].default_value = 2 * math.pi / 0.2
            sn = nt.nodes.new("ShaderNodeMath"); sn.operation = "SINE"
            nt.links.new(tc.outputs["Object"], sep.inputs[0])
            nt.links.new(sep.outputs["Z"], mul.inputs[0])
            nt.links.new(mul.outputs[0], sn.inputs[0])
            nt.links.new(sn.outputs[0], bump.inputs["Height"])
            bump.inputs["Strength"].default_value = 0.12
        bump.inputs["Distance"].default_value = 0.00004
        nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
        return m

    def wood():
        m, nt, b = nodes_mat("Holz")
        tc = nt.nodes.new("ShaderNodeTexCoord")
        mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (0.5, 4.0, 1.0)
        wv = nt.nodes.new("ShaderNodeTexWave")
        wv.wave_type = "BANDS"; wv.bands_direction = "Y"
        wv.inputs["Scale"].default_value = 4.0
        wv.inputs["Distortion"].default_value = 9.0
        wv.inputs["Detail"].default_value = 6.0
        wv.inputs["Detail Scale"].default_value = 0.8
        nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 40; nz.inputs["Detail"].default_value = 8
        mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = "FLOAT"; mix.inputs["Factor"].default_value = 0.25
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].position = 0.25
        ramp.color_ramp.elements[0].color = hexlin("#D2A77E")
        ramp.color_ramp.elements[1].position = 0.85
        ramp.color_ramp.elements[1].color = hexlin("#E6C6A1")
        nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
        nt.links.new(mp.outputs["Vector"], wv.inputs["Vector"])
        nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
        nt.links.new(wv.outputs["Fac"], mix.inputs["A"])
        nt.links.new(nz.outputs["Fac"], mix.inputs["B"])
        nt.links.new(mix.outputs["Result"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
        b.inputs["Roughness"].default_value = 0.55
        bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.006
        nt.links.new(wv.outputs["Fac"], bump.inputs["Height"])
        nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
        return m

    def plain(name, color, rough=0.8, coat=0.0):
        m, nt, b = nodes_mat(name)
        b.inputs["Base Color"].default_value = hexlin(color)
        b.inputs["Roughness"].default_value = rough
        b.inputs["Coat Weight"].default_value = coat
        return m

    def cord_mat():
        m, nt, b = nodes_mat("Schnur")
        b.inputs["Base Color"].default_value = hexlin("#E9E1D2")
        b.inputs["Roughness"].default_value = 0.95
        b.inputs["Sheen Weight"].default_value = 0.5
        tc = nt.nodes.new("ShaderNodeTexCoord")
        nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 900
        bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.4
        bump.inputs["Distance"].default_value = 0.0002
        nt.links.new(tc.outputs["Generated"], nz.inputs["Vector"])
        nt.links.new(nz.outputs["Fac"], bump.inputs["Height"])
        nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
        return m

    # ------------------------------------------------ Objekte
    def mesh_obj(name, key, mats, top_textured=False, shift_z=0.0):
        v = D[key + "_v"].copy(); f = D[key + "_f"]
        v[:, 2] += shift_z
        me = bpy.data.meshes.new(name)
        me.from_pydata(v.tolist(), [], f.tolist())
        me.validate()
        for m in mats:
            me.materials.append(m)
        if top_textured:   # Gebrauchs-Oberseite lag auf der Druckplatte
            nrm = np.zeros(len(me.polygons) * 3); me.polygons.foreach_get("normal", nrm); nrm = nrm.reshape(-1, 3)
            cen = np.zeros(len(me.polygons) * 3); me.polygons.foreach_get("center", cen); cen = cen.reshape(-1, 3)
            topz = v[:, 2].max()
            idx = ((nrm[:, 2] > 0.99) & (np.abs(cen[:, 2] - topz) < 0.05)).astype(np.int32)
            me.polygons.foreach_set("material_index", idx)
        me.set_sharp_from_angle(angle=math.radians(32))
        me.shade_smooth()
        ob = bpy.data.objects.new(name, me)
        ob.scale = (MM, MM, MM)
        bpy.context.collection.objects.link(ob)
        return ob

    def empty(name, loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
        e = bpy.data.objects.new(name, None)
        e.location, e.rotation_euler = loc, rot
        if parent:
            e.parent = parent
        bpy.context.collection.objects.link(e)
        return e

    def cord(name, pts, mat, r=0.85):
        cu = bpy.data.curves.new(name, "CURVE"); cu.dimensions = "3D"
        cu.bevel_depth = r * MM; cu.bevel_resolution = 3; cu.use_fill_caps = True
        sp = cu.splines.new("NURBS"); sp.points.add(len(pts) - 1)
        for p, q in zip(sp.points, pts):
            p.co = (q[0], q[1], q[2], 1.0)
        sp.order_u = 4; sp.use_endpoint_u = True; sp.resolution_u = 24
        ob = bpy.data.objects.new(name, cu); ob.data.materials.append(mat)
        bpy.context.collection.objects.link(ob)
        return ob

    def world_pt(ob, p_mm):
        bpy.context.view_layer.update()
        return ob.matrix_world @ Vector(p_mm)

    def drop(ob):
        bpy.context.view_layer.update()
        mw = ob.matrix_world
        zs = [(mw @ v.co).z for v in ob.data.vertices]
        ob.location.z -= min(zs)

    # ------------------------------------------------ Umgebung
    def table_scene(wall=True, mug=None):
        bpy.ops.mesh.primitive_plane_add(size=3, location=(0, 0.4, 0))
        bpy.context.object.data.materials.append(wood())
        if wall:
            bpy.ops.mesh.primitive_plane_add(size=3, location=(0, 0.75, 1.0), rotation=(math.radians(90), 0, 0))
            bpy.context.object.data.materials.append(plain("Wand", "#EDE8E1", 0.9))
        if mug:
            cer = plain("Tasse", "#F4F2EE", 0.12, coat=0.6)
            bpy.ops.mesh.primitive_cylinder_add(radius=0.042, depth=0.095, location=(mug[0], mug[1], 0.0475), vertices=96)
            outer = bpy.context.object
            bpy.ops.mesh.primitive_cylinder_add(radius=0.037, depth=0.095, location=(mug[0], mug[1], 0.0475 + 0.006), vertices=96)
            inner = bpy.context.object
            md = outer.modifiers.new("hohl", "BOOLEAN"); md.object = inner; md.operation = "DIFFERENCE"
            bpy.context.view_layer.objects.active = outer
            bpy.ops.object.modifier_apply(modifier="hohl"); bpy.data.objects.remove(inner)
            bpy.ops.mesh.primitive_torus_add(major_radius=0.026, minor_radius=0.006, location=(mug[0] + 0.045, mug[1], 0.05),
                                             rotation=(math.radians(90), 0, 0))
            for o in (outer, bpy.context.object):
                o.data.materials.append(cer)
                o.data.shade_smooth()

    def lights(world=0.35, key=900, rim=True):
        key = key * 0.075
        w = bpy.data.worlds.new("W"); bpy.context.scene.world = w
        w.use_nodes = True
        bg = w.node_tree.nodes["Background"]
        bg.inputs["Color"].default_value = hexlin("#E9EEF4"); bg.inputs["Strength"].default_value = world
        # großes Fensterlicht von links hinten
        L = bpy.data.lights.new("Fenster", "AREA"); L.shape = "RECTANGLE"; L.size, L.size_y = 1.4, 1.0
        L.energy = key; L.color = (1.0, 0.97, 0.92)
        o = bpy.data.objects.new("Fenster", L); bpy.context.collection.objects.link(o)
        o.location = (-0.9, 0.5, 0.9); o.rotation_euler = Euler((math.radians(45), math.radians(-35), math.radians(-30)))
        aim(o, (0, 0, 0))
        # weiche Aufhellung von rechts vorne
        F = bpy.data.lights.new("Fill", "AREA"); F.size = 1.2; F.energy = key * 0.18
        f = bpy.data.objects.new("Fill", F); bpy.context.collection.objects.link(f)
        f.location = (0.8, -0.7, 0.5); aim(f, (0, 0, 0))
        if rim:
            R = bpy.data.lights.new("Rim", "AREA"); R.size = 0.4; R.energy = key * 0.35
            r = bpy.data.objects.new("Rim", R); bpy.context.collection.objects.link(r)
            r.location = (0.35, 0.7, 0.35); aim(r, (0, 0, 0.02))

    def aim(ob, target):
        d = Vector(target) - Vector(ob.location)
        ob.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()

    def fit_camera(objs, view_dir, lens=60, fill=0.78, fstop=5.6, shift=(0, 0, 0)):
        """Kamera aus Richtung view_dir so weit weg, dass alle objs ins Bild passen."""
        bpy.context.view_layer.update()
        pts = []
        for o in objs:
            pts += [o.matrix_world @ Vector(c) for c in o.bound_box]
        c = sum(pts, Vector()) / len(pts) + Vector(shift)
        d = Vector(view_dir).normalized()
        rad = max((p - c - d * (p - c).dot(d)).length for p in pts)
        dist = rad / (math.tan(math.atan(18 / lens)) * fill)
        return camera(tuple(c + d * dist), tuple(c), lens=lens, fstop=fstop)

    def camera(loc, target, lens=70, fstop=4.0, focus=None):
        c = bpy.data.cameras.new("Cam"); c.lens = lens
        c.dof.use_dof = True; c.dof.aperture_fstop = fstop
        c.dof.focus_distance = (Vector(focus or target) - Vector(loc)).length
        o = bpy.data.objects.new("Cam", c); bpy.context.collection.objects.link(o)
        o.location = loc; aim(o, target)
        bpy.context.scene.camera = o
        return o

    # ------------------------------------------------ Bauteile
    black = lambda: pla("PLA schwarz", "#1B1B1D", 0.42)
    black_tex = lambda: pla("PLA schwarz matt", "#1B1B1D", 0.42, textured=True)
    red = lambda: pla("PLA rot", "#E0262B", 0.38)
    red_tex = lambda: pla("PLA rot matt", "#E0262B", 0.38, textured=True)

    def top(parent):
        """Kreisel in Gebrauchslage, Spitze im Ursprung von parent."""
        b = mesh_obj("Kreisel", "body", [black(), black_tex()], top_textured=True, shift_z=TIP_Z)
        i = mesh_obj("Spirale", "inlay", [red(), red_tex()], top_textured=True, shift_z=TIP_Z)
        a = mesh_obj("Achse", "axle", [red()], shift_z=TIP_Z)
        for o in (b, i, a):
            o.parent = parent
        return b, i, a

    def spin(e, deg_per_frame):
        bpy.context.preferences.edit.keyframe_new_interpolation_type = "LINEAR"
        for fr in (0, 2):
            e.rotation_euler.z = math.radians(deg_per_frame * fr)
            e.keyframe_insert("rotation_euler", index=2, frame=fr)
        bpy.context.scene.render.use_motion_blur = True
        bpy.context.scene.render.motion_blur_shutter = 1.0
        for o in e.children:
            o.cycles.motion_steps = 6

    def render(n):
        sc = bpy.context.scene
        if os.environ.get("PB_CHECK"):
            return
        sc.frame_set(1)
        sc.render.filepath = str(OUT / f"pb-kreisel_shop-{n}.jpg")
        bpy.ops.render.render(write_still=True)
        print("gerendert:", sc.render.filepath, flush=True)

    def launcher_flat(loc, rz):
        """Werfer liegt umgedreht (wie gedruckt) auf dem Tisch."""
        L = mesh_obj("Werfer", "launcher", [black()])
        L.rotation_euler = (math.pi, 0, rz); L.location = loc
        drop(L)
        return L

    def ring_flat(loc, rz):
        R = mesh_obj("Zugring", "ring", [red()])
        R.rotation_euler = (0, 0, rz); R.location = loc
        drop(R)
        return R

    def lp(ob, pts_mm):
        """Punkte im Teil-Koordinatensystem (mm) -> Weltkoordinaten."""
        return [tuple(world_pt(ob, p)) for p in pts_mm]

    # Schnur durch das Führungsloch des liegenden Werfers (lokale mm-Koordinaten):
    # kurzes Ende Richtung Gabel auf der Platte, langes Ende über die Plattenkante auf den Tisch.
    # Werfer liegt umgedreht: Plattenoberseite bei z = 22, Tisch bei z = 35 (lokal).
    def through_guide(L, side):
        g = Z_STRING
        tail = [(TAB_X + 24, 7, 21.0), (TAB_X + 13, 6, 21.1), (TAB_X + 7, 5.5, 17.5), (TAB_X + 3.5, 5.3, g)]
        long = [(TAB_X - 3.5, 5.3, g), (TAB_X - 8, 5.3 + 4 * side, 17.0), (TAB_X - 11, 9 * side, 21.0),
                (TAB_X - 12.5, 12.5 * side, 20.8), (TAB_X - 13.5, 14.3 * side, 21.6), (TAB_X - 14.2, 15.2 * side, 23.5), (TAB_X - 15, 16.5 * side, 28.5), (TAB_X - 17, 19.5 * side, 34.0)]
        return lp(L, tail + long)

    # Schnur am liegenden Zugring: kommt von außen, läuft über das Laschenende und ins Loch
    # (der Knoten sitzt unten im Loch). Ring liegt mit z = 0 auf dem Tisch, Oberseite z = 7.4.
    def into_ring_flat(R):
        return lp(R, [(46, -5, 0.95), (38, -1, 1.0), (34, 0, 5.0), (31.5, 0, 9.0), (28, 0, 9.1), (25.3, 0, 7.5), (25, 0, 1.0)])

    def cord_check(cord_ob, solids):
        """Meldet Stellen, an denen die Schnurmitte in einem Teil steckt."""
        from mathutils.bvhtree import BVHTree
        dg = bpy.context.evaluated_depsgraph_get()
        bev = cord_ob.data.bevel_depth; cord_ob.data.bevel_depth = 0; bpy.context.view_layer.update()
        ev = cord_ob.evaluated_get(dg); me = ev.to_mesh()
        pts = [cord_ob.matrix_world @ v.co for v in me.vertices]
        ev.to_mesh_clear(); cord_ob.data.bevel_depth = bev
        bad = 0
        for o in solids:
            mw = o.matrix_world
            verts = [mw @ v.co for v in o.data.vertices]
            tree = BVHTree.FromPolygons(verts, [tuple(p.vertices) for p in o.data.polygons])
            for p in pts:
                loc, nrm, _, dist = tree.find_nearest(p)
                if loc is None:
                    continue
                inside = False
                if (p - loc).dot(nrm) < 0 or dist < 0.002:   # genauer prüfen: Strahl-Parität
                    hits, q, dvec = 0, p.copy(), Vector((0.31, 0.27, 0.91)).normalized()
                    for _ in range(50):
                        h = tree.ray_cast(q, dvec)
                        if h[0] is None:
                            break
                        hits += 1; q = h[0] + dvec * 1e-7
                    inside = hits % 2 == 1
                if inside or dist < 0.00065:
                    bad += 1
                    if bad <= 12:
                        q = (o.parent.matrix_world.inverted() @ p) if o.parent else p
                        print("    lokal", tuple(round(x * 1000, 1) for x in q), "abstand", round(dist * 1000, 2))
                        print(f"  ! Schnur {'in' if inside else 'streift'} {o.name}: {tuple(round(x * 1000, 1) for x in p)} mm", flush=True)
        print(f"Schnur-Kontrolle: {len(pts)} Punkte, {bad} Probleme", flush=True)
        return bad

    # ================================================ Bild 1: Kreisel dreht sich
    if "1" in which:
        reset(); table_scene(mug=(-0.16, 0.30)); lights()
        tilt = empty("Neigung", (0, 0, 0), (math.radians(3), math.radians(-2), 0))
        s = empty("Dreh", parent=tilt); parts = top(s); spin(s, 22)
        L = launcher_flat((0.075, 0.07, 0), math.radians(-28))
        R = ring_flat((-0.07, -0.045, 0), math.radians(-15))
        h = 0.00095
        pts = through_guide(L, +1)
        pts += [(0.058, 0.035, h), (0.066, 0.0, h), (0.055, -0.035, h), (0.03, -0.062, h), (0.0, -0.07, h),
                (-0.018, -0.066, h)]
        pts += into_ring_flat(R)
        C = cord("Schnur", pts, cord_mat())
        cord_check(C, [L, R, *parts])
        camera((-0.022, -0.27, 0.125), (-0.008, 0.012, 0.02), lens=60, fstop=3.5, focus=(0, 0, 0.03))
        render(1)

    # ================================================ Bild 2: startbereit (Studio)
    if "2" in which:
        reset(); lights(world=0.5, key=700)
        # Hohlkehle als Studiohintergrund (Boden geht weich in die Wand über)
        prof = [(y, -0.08) for y in np.linspace(-3, 0.3, 12)]
        prof += [(0.3 + 0.5 * math.sin(a), -0.08 + 0.5 * (1 - math.cos(a))) for a in np.linspace(0.05, math.pi / 2, 24)]
        prof += [(0.8, 0.42 + 2.0)]
        vs, fs = [], []
        for x in (-3, 3):
            vs += [(x, y, z) for y, z in prof]
        n = len(prof)
        fs = [(k, k + 1, n + k + 1, n + k) for k in range(n - 1)]
        me = bpy.data.meshes.new("Studio"); me.from_pydata(vs, [], fs); me.shade_smooth()
        ob = bpy.data.objects.new("Studio", me); bpy.context.collection.objects.link(ob)
        me.materials.append(plain("Studio", "#ECE6DE", 0.9))
        rig = empty("Werfer-Rig", (0.02, 0, 0.05), (math.radians(-4), 0, math.radians(-20)))
        L = mesh_obj("Werfer", "launcher", [black()], shift_z=TIP_Z); L.parent = rig
        tilt = empty("T", parent=rig)
        parts = top(tilt)
        # Schnur auf der Achse (gegen den Uhrzeigersinn), endet tangential Richtung Führung
        pts, turns, z0, z1 = [], 6.2, 4.5, Z_STRING
        nseg = int(turns * 16)
        for k in range(nseg + 1):
            t = k / nseg
            a = math.pi / 2 - 2 * math.pi * turns * (1 - t)
            pts.append((R_WIND * math.cos(a), R_WIND * math.sin(a), z0 + (z1 - z0) * t + TIP_Z))
        gy, gz = R_WIND, Z_STRING + TIP_Z
        pts += [(-8, gy, gz), (TAB_X + 4, gy, gz), (TAB_X - 4, gy, gz), (TAB_X - 14, gy + 0.5, gz - 1.5),
                (TAB_X - 24, gy + 1.5, gz - 9), (TAB_X - 28, gy + 2, gz - 22), (TAB_X - 29, gy + 2, gz - 36)]
        wp = [tuple(world_pt(rig, tuple(c * MM for c in p))) for p in pts]
        # Zugring hängt am Schnurende: Lasche nach oben, Lochachse waagrecht Richtung Kamera
        R = mesh_obj("Zugring", "ring", [red()])
        up = Vector((0, 0, 1)); fwd = Vector((-0.25, 1.0, 0)).normalized()   # lokale z-Achse zeigt von der Kamera weg
        side = fwd.cross(up)
        R.matrix_world = Matrix((
            (up.x, side.x, fwd.x, 0), (up.y, side.y, fwd.y, 0), (up.z, side.z, fwd.z, 0), (0, 0, 0, 1)))
        R.scale = (MM, MM, MM)
        bpy.context.view_layer.update()
        hang = R.matrix_world @ Vector((36, 0, 3.7))
        R.location += Vector(wp[-1]) - hang
        # über das Laschenende nach vorne, durchs Loch nach hinten, Knoten hinten
        wp += lp(R, [(32.5, 0, -1.3), (28, 0, -1.4), (25, 0, -0.6), (25, 0, 3.7), (25, 0, 8.0)])
        C = cord("Schnur", wp, cord_mat())
        knot = world_pt(R, (25, 0, 8.6))
        bpy.ops.mesh.primitive_uv_sphere_add(radius=1.7 * MM, location=knot)
        bpy.context.object.data.materials.append(C.data.materials[0]); bpy.context.object.data.shade_smooth()
        cord_check(C, [L, R, *parts])
        fit_camera([bpy.data.objects[n] for n in ("Werfer", "Kreisel", "Zugring")],
                   (0.25, -1.0, 0.32), lens=70, fill=0.9, fstop=8.0)
        render(2)

    # ================================================ Bild 3: Nahaufnahme Spirale
    if "3" in which:
        reset(); table_scene(); lights(key=800)
        tilt = empty("Neigung", (0, 0, 0), (math.radians(2), 0, 0))
        s = empty("Dreh", parent=tilt); top(s); spin(s, 18)
        L = launcher_flat((0.06, 0.13, 0), math.radians(-60))
        camera((0.0, -0.13, 0.16), (0.0, 0.0, 0.026), lens=85, fstop=4.0, focus=(0, -0.01, 0.028))
        render(3)

    # ================================================ Bild 4: Lieferumfang
    if "4" in which:
        reset(); table_scene(wall=False); lights(key=850)
        rest = empty("liegt", (-0.012, 0.06, 0), (0, math.radians(34.4), math.radians(-150)))
        parts = top(rest)
        b = parts[0]
        bpy.context.view_layer.update()
        zmin = min((b.matrix_world @ v.co).z for v in b.data.vertices)
        rest.location.z -= zmin
        L = launcher_flat((0.01, -0.035, 0), math.radians(8))
        R = ring_flat((0.105, -0.02, 0), math.radians(200))
        h = 0.00095
        pts = through_guide(L, -1)
        pts += [(0.035, -0.004, h), (0.06, 0.025, h), (0.082, 0.065, h), (0.112, 0.074, h), (0.13, 0.048, h),
                (0.118, 0.018, h), (0.092, 0.004, h), (0.072, -0.016, h)]
        pts += into_ring_flat(R)
        C = cord("Schnur", pts, cord_mat())
        cord_check(C, [L, R, *parts])
        fit_camera([b, L, R], (0.05, -0.75, 1.0), lens=60, fill=0.95, fstop=8.0)
        render(4)


if __name__ == "__main__":
    if IN_BLENDER:
        stage2(sys.argv[1:] or ["1", "2", "3", "4"])
    else:
        stage1()
