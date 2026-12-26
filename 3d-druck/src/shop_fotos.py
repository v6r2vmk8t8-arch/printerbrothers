"""Fotorealistische Shop-Bilder (Blender Cycles) für die Modellbausätze.

  python3 3d-druck/src/shop_fotos.py sternfalke|doppeldecker|me109|libelle [nur=1,2,3,4] [proben=128] [größe=1400] [datei=foto]

Braucht das Python-Modul bpy (pip install bpy). Szene: Holztisch, Fensterlicht, Tiefenschärfe,
PLA-Material mit feinen Druckschichten. Bilder -> <bausatz-ordner>/<name>_foto-<n>.jpg
  foto-1  fertiges Modell auf dem Ständer
  foto-2  die Gießäste auf dem Tisch
  foto-3  Nahaufnahme schräg vorne
  foto-4  Modell mit Bauanleitung und Gießast
"""
import math
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent))

MM = 0.001                       # Modell in mm -> Blender in m


# ---------------------------------------------------------------- Bausatz-Daten
def kit_data(kit):
    if kit in ("sternfalke", "me109", "libelle"):
        if kit == "sternfalke":
            import bauanleitung_sternfalke as B
            import pb_sternfalke_bausatz as D
        elif kit == "libelle":
            import bauanleitung_libelle as B
            import pb_libelle_bausatz as D
        else:
            import bauanleitung_me109 as B
            import pb_me109_bausatz as D
        P = D.assembled()
        PS = D.assembled(flug=True) if kit == "libelle" else P      # Libelle: auf dem Ständer in Flug-Stellung (X)
        ship, stand = D.tilted_on_stand(PS, 10.0 if kit == "sternfalke" else 8.0)
        sprue_col = {k: v[0] for k, v in B.SPRUE_COL.items()}
        kinds = "ABCD"
        tilt_parts = ship
        ground = {n: m for n, m in P.items()}
        if kit == "me109":                       # steht auf Rädern und Spornrad (Heck unten)
            ground = {n: m.rotate((0, 11.0, 0)) for n, m in P.items()}
        page = D.OUT / f"{D.NAME}_bauanleitung_seite1.png"
        page2 = D.OUT / f"{D.NAME}_bauanleitung_seite7.png"
        stand_col = "#2E2E2E"
    else:
        import bauanleitung_doppeldecker as B
        import pb_doppeldecker_bausatz as D
        P = D.assembled()
        tilt_parts, stand = D.tilted_on_stand(P, 12.0)
        sprue_col = {"A": B.RED, "B": "#E2D3AA", "C": "#3A3A3A"}
        kinds = "ABC"
        ground = P
        page = D.OUT / f"{D.NAME}_bauanleitung_seite1.png"
        page2 = D.OUT / f"{D.NAME}_bauanleitung_seite6.png"
        stand_col = "#2E2E2E"
    col = {n: B.color(n)[0] for n in P}
    if kit in ("sternfalke", "me109", "libelle"):
        # jedes Teil in der Farbe seines Gießasts (so wie es wirklich gedruckt wird), auch Kanzel und Ständer
        sprue_col = {k: {B.GREY: "#8F969D"}.get(c, c) for k, c in sprue_col.items()}
        col = {n: sprue_col[n[0]] for n in list(P) + list(stand)}
        stand_col = sprue_col["D"]
    return dict(D=D, B=B, P=P, tilt=tilt_parts, stand=stand, ground=ground, col=col, sprue_col=sprue_col,
                kinds=kinds, page=page, page2=page2, stand_col=stand_col)


# ---------------------------------------------------------------- Blender-Helfer
def hex_rgb(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1.0]


_MATS = {}


def pla(hexcol, transparent=False):
    key = (hexcol, transparent)
    if key in _MATS:
        return _MATS[key]
    m = bpy.data.materials.new(f"PLA {hexcol}{' klar' if transparent else ''}")
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = hex_rgb(hexcol)
    bsdf.inputs["Roughness"].default_value = 0.42 if not transparent else 0.08
    bsdf.inputs["Specular IOR Level"].default_value = 0.45
    if transparent:
        bsdf.inputs["Transmission Weight"].default_value = 0.85
    else:
        bsdf.inputs["Subsurface Weight"].default_value = 0.08
        bsdf.inputs["Subsurface Radius"].default_value = (0.002, 0.002, 0.002)
    # feine Druckschichten (0,2 mm) als Bump in Objekt-z
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    mth = nt.nodes.new("ShaderNodeMath"); mth.operation = "MULTIPLY"; mth.inputs[1].default_value = 2 * math.pi / (0.2 * MM)
    sin = nt.nodes.new("ShaderNodeMath"); sin.operation = "SINE"
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.12; bump.inputs["Distance"].default_value = 0.00002
    nt.links.new(tc.outputs["Object"], sep.inputs[0])
    nt.links.new(sep.outputs["Z"], mth.inputs[0])
    nt.links.new(mth.outputs[0], sin.inputs[0])
    nt.links.new(sin.outputs[0], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    _MATS[key] = m
    return m


def add_mesh(name, man, hexcol, xf=None, transparent=False):
    """Manifold -> Blender-Objekt (in m). xf: 4x4 Matrix in mm (optional)."""
    mesh = man.to_mesh()
    v = np.asarray(mesh.vert_properties)[:, :3].astype(float)
    f = np.asarray(mesh.tri_verts).astype(int)
    if xf is not None:
        v = (np.c_[v, np.ones(len(v))] @ np.asarray(xf).T)[:, :3]
    me = bpy.data.meshes.new(name)
    me.from_pydata((v * MM).tolist(), [], f.tolist())
    me.update()
    me.validate()
    for p in me.polygons:
        p.use_smooth = True
    try:
        me.set_sharp_from_angle(angle=math.radians(32))
    except Exception:
        pass
    ob = bpy.data.objects.new(name, me)
    ob.data.materials.append(pla(hexcol, transparent))
    bpy.context.collection.objects.link(ob)
    return ob


def wood_material():
    m = bpy.data.materials.new("Eiche")
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (0.5, 22.0, 1.0)
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 1.4; nz.inputs["Detail"].default_value = 6.0
    wv = nt.nodes.new("ShaderNodeTexWave"); wv.wave_type = "BANDS"; wv.bands_direction = "Y"
    wv.inputs["Scale"].default_value = 1.2; wv.inputs["Distortion"].default_value = 14.0; wv.inputs["Detail"].default_value = 3.0
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.0; ramp.color_ramp.elements[0].color = hex_rgb("#97693F")
    ramp.color_ramp.elements[1].position = 1.0; ramp.color_ramp.elements[1].color = hex_rgb("#B0824F")
    fine = nt.nodes.new("ShaderNodeTexNoise"); fine.inputs["Scale"].default_value = 400.0
    mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = "RGBA"; mix.blend_type = "MULTIPLY"; mix.inputs["Factor"].default_value = 0.35
    rough = nt.nodes.new("ShaderNodeMapRange"); rough.inputs["To Min"].default_value = 0.45; rough.inputs["To Max"].default_value = 0.65
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.08
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], nz.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], wv.inputs["Vector"])
    nt.links.new(nz.outputs["Fac"], wv.inputs["Phase Offset"])
    nt.links.new(wv.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], mix.inputs[6])
    nt.links.new(fine.outputs["Color"], mix.inputs[7])
    big = nt.nodes.new("ShaderNodeTexNoise"); big.inputs["Scale"].default_value = 0.8
    mix2 = nt.nodes.new("ShaderNodeMix"); mix2.data_type = "RGBA"; mix2.blend_type = "OVERLAY"; mix2.inputs["Factor"].default_value = 0.35
    nt.links.new(tc.outputs["Object"], big.inputs["Vector"])
    nt.links.new(mix.outputs[2], mix2.inputs[6])
    nt.links.new(big.outputs["Color"], mix2.inputs[7])
    nt.links.new(mix2.outputs[2], bsdf.inputs["Base Color"])
    nt.links.new(wv.outputs["Fac"], rough.inputs["Value"])
    nt.links.new(rough.outputs["Result"], bsdf.inputs["Roughness"])
    nt.links.new(wv.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return m


def paper_material(img_path):
    m = bpy.data.materials.new("Papier")
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(str(img_path))
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = 0.85
    return m


def setup_scene(size, samples):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _MATS.clear()
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.samples = samples
    sc.cycles.use_denoising = True
    sc.render.resolution_x = sc.render.resolution_y = size
    sc.render.image_settings.file_format = "JPEG"
    sc.render.image_settings.quality = 90
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Punchy"
    sc.cycles.max_bounces = 6
    # Welt: weiches Himmelslicht
    w = bpy.data.worlds.new("Welt"); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = hex_rgb("#E4E1DC"); bg.inputs["Strength"].default_value = 0.22
    # Tisch
    bpy.ops.mesh.primitive_plane_add(size=3.0, location=(0, 0, 0))
    t = bpy.context.object; t.name = "Tisch"; t.data.materials.append(wood_material())
    t.rotation_euler = (0, 0, math.radians(8))
    # Wand weit hinten (unscharf)
    bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=1.3, depth=3.0, location=(0, 0, 1.4), end_fill_type="NOTHING")
    wall = bpy.context.object; wm = bpy.data.materials.new("Wand"); wm.use_nodes = True
    wm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = hex_rgb("#E9E4DC")
    wall.data.materials.append(wm)
    # Licht: großes Fenster-Softlicht links, Aufheller rechts, Kante von hinten
    for name, loc, size_, power, colr in (("Fenster", (-0.55, -0.35, 0.55), 0.9, 15, "#FFF4E6"),
                                          ("Aufheller", (0.6, -0.4, 0.3), 0.8, 5, "#E6EEFF"),
                                          ("Kante", (0.15, 0.6, 0.45), 0.5, 9, "#FFFFFF")):
        ld = bpy.data.lights.new(name, "AREA"); ld.size = size_; ld.energy = power; ld.color = hex_rgb(colr)[:3]
        lo = bpy.data.objects.new(name, ld); sc.collection.objects.link(lo); lo.location = loc
        d = Vector((0, 0, 0.04)) - Vector(loc)
        lo.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    return sc


def camera(sc, target, elev, azim, dist, lens=85, fstop=5.6, focus=None):
    cd = bpy.data.cameras.new("Kamera"); cd.lens = lens
    cd.dof.use_dof = True; cd.dof.aperture_fstop = fstop
    co = bpy.data.objects.new("Kamera", cd); sc.collection.objects.link(co)
    e, a = math.radians(elev), math.radians(azim)
    tgt = Vector(target)
    co.location = tgt + dist * Vector((math.cos(e) * math.cos(a), math.cos(e) * math.sin(a), math.sin(e)))
    co.rotation_euler = (tgt - co.location).to_track_quat("-Z", "Y").to_euler()
    cd.dof.focus_distance = ((Vector(focus) if focus is not None else tgt) - co.location).length
    sc.camera = co
    return co


def place(parts, col_of, dz, rotz=0.0, dx=0.0, dy=0.0, transparent=()):
    """Teile-Dict (mm) so setzen, dass die Unterkante auf dem Tisch liegt."""
    from manifold3d import Manifold, OpType
    allm = Manifold.batch_boolean(list(parts.values()), OpType.Add)
    bb = allm.bounding_box()
    cx, cy = (bb[0] + bb[3]) / 2, (bb[1] + bb[4]) / 2
    c, s = math.cos(math.radians(rotz)), math.sin(math.radians(rotz))
    xf = np.array([[c, -s, 0, dx - (c * cx - s * cy)], [s, c, 0, dy - (s * cx + c * cy)], [0, 0, 1, dz - bb[2]], [0, 0, 0, 1]])
    for n, m in parts.items():
        add_mesh(n, m, col_of(n), xf, transparent=n in transparent)
    h = bb[5] - bb[2]
    return np.array([dx, dy, dz + h / 2]) * MM, h


# ---------------------------------------------------------------- Aufnahmen
def shots(kit, only, size, samples):
    K = kit_data(kit)
    D = K["D"]
    out = []
    canopy = set() if kit != "doppeldecker" else {n for n in K["P"] if n.startswith("B7")}
    colf = lambda n: K["col"].get(n, K["stand_col"])
    stood = dict(K["tilt"]); stood.update(K["stand"])

    if 1 in only:
        sc = setup_scene(size, samples)
        c, h = place(stood, colf, 0.0, rotz=-25)
        camera(sc, c, 16, -152 if kit == "doppeldecker" else -70, {"doppeldecker": 0.56, "libelle": 0.64}.get(kit, 0.5), lens=85, fstop=7.1)
        out.append((1, sc))
        render(sc, D, 1)
    if 2 in only:
        sc = setup_scene(size, samples)
        offs = {"A": (-92, 72, -6), "B": (86, 78, 9), "C": (-84, -92, 4), "D": (88, -96, -12)}
        if kit == "me109":
            offs = {"A": (-96, 66, -4), "B": (97, 74, 5), "C": (-93, -80, 3), "D": (96, -90, -5)}
        if len(K["kinds"]) == 3:
            offs = {"A": (-90, 55, -6), "B": (90, 60, 8), "C": (0, -105, 3)}
        for k in K["kinds"]:
            plate, *_ = D.build_sprue(k)
            ox, oy, r = offs[k]
            place({f"Gießast {k}": plate}, lambda n, k=k: K["sprue_col"][k], 0.0, rotz=r, dx=ox, dy=oy)
        camera(sc, (0, -0.005, 0), 62, -90, 0.68, lens=50, fstop=11)
        render(sc, D, 2)
    if 3 in only:
        sc = setup_scene(size, samples)
        c, h = place(K["ground"], colf, 0.0, rotz=0)
        az = -140 if kit == "me109" else -150
        camera(sc, c, 14 if kit == "libelle" else 10, az, 0.52 if kit == "libelle" else 0.4, lens=70, fstop=6.3)
        render(sc, D, 3)
    if 4 in only:
        sc = setup_scene(size, samples)
        c, h = place(stood, colf, 0.0, rotz=-30, dx=35, dy=20)
        # Bauanleitung (A4) und ein Gießast daneben
        for pg, loc, rz in ((K["page"], (-0.115, -0.035, 0.0004), 12), (K["page2"], (-0.06, 0.12, 0.0002), -6)):
            bpy.ops.mesh.primitive_plane_add(size=1.0, location=loc, rotation=(0, 0, math.radians(rz)))
            p = bpy.context.object; p.scale = (0.21, 0.297, 1); p.data.materials.append(paper_material(pg))
        plate, *_ = D.build_sprue(K["kinds"][-1])
        place({"Gießast": plate}, lambda n: K["sprue_col"][K["kinds"][-1]], 0.0, rotz=20, dx=150, dy=-90)
        camera(sc, (0.0, -0.01, 0.03), 34, -80, 0.72, lens=60, fstop=6.3, focus=c)
        render(sc, D, 4)
    return out


DATEI = "foto"          # Dateiname-Teil, z. B. "schachtel" für die Verpackungs-Bilder


def render(sc, D, n):
    path = D.OUT / f"{D.NAME}_{DATEI}-{n}.jpg"
    sc.render.filepath = str(path)
    bpy.ops.render.render(write_still=True)
    print("  ->", path.name, flush=True)


def main():
    kit = sys.argv[1] if len(sys.argv) > 1 else "sternfalke"
    opts = dict(a.split("=", 1) for a in sys.argv[2:])
    only = {int(x) for x in opts.get("nur", "1,2,3,4").split(",")}
    global DATEI
    DATEI = opts.get("datei", DATEI)
    shots(kit, only, int(opts.get("größe", 1400)), int(opts.get("proben", 128)))


if __name__ == "__main__":
    main()
