"""Realistische Shop-Bilder (Blender/Cycles) der Löffel-Klammer in der Küche.

  1  Klammer verschließt einen 1-kg-Kaffeebeutel, Löffel steht seitlich heraus
  2  Löffel-Klammer geschlossen auf dem Holztisch, Löffel mit gemahlenem Kaffee
  3  Klammer offen, gezahnte Backen und Verschluss
  4  Nahaufnahme Löffelschale mit Kaffee

Aufruf (bpy 5.x + manifold3d 3.x):  python shop_fotos_loeffelklammer.py [1 2 3 4]    Probe: PB_PREVIEW=1
Ausgabe: 3d-druck/loeffelklammer/pb-loeffelklammer-20ml_foto-<n>.jpg
"""
import math
import os
import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import pb_loeffelklammer as K  # noqa: E402
from shop_fotos import wood_material  # noqa: E402
from shop_fotos_seife import MM, aim, camera, hexlin, lathe, link, nodes_mat, plain, reset, tiles  # noqa: E402

OUT = K.ROOT / "3d-druck/loeffelklammer"
RNG = np.random.default_rng(7)


def noise_bump(nt, b, scale, strength, dist, detail=4):
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = scale; nz.inputs["Detail"].default_value = detail
    bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = strength; bp.inputs["Distance"].default_value = dist
    nt.links.new(tc.outputs["Object"], nz.inputs["Vector"]); nt.links.new(nz.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return nz


def filament(color):
    """PLA mit feinen 0,2-mm-Schichtlinien (Objekt-Z in m)."""
    m, nt, b = nodes_mat("PLA")
    b.inputs["Base Color"].default_value = hexlin(color)
    b.inputs["Roughness"].default_value = 0.42
    tc = nt.nodes.new("ShaderNodeTexCoord"); sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    mul = nt.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; mul.inputs[1].default_value = 2 * math.pi / 0.0002
    sn = nt.nodes.new("ShaderNodeMath"); sn.operation = "SINE"
    bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.25; bp.inputs["Distance"].default_value = 0.00003
    nt.links.new(tc.outputs["Object"], sep.inputs[0]); nt.links.new(sep.outputs["Z"], mul.inputs[0])
    nt.links.new(mul.outputs[0], sn.inputs[0]); nt.links.new(sn.outputs[0], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m


def mesh(name, v, f, mat, smooth_angle=30):
    me = bpy.data.meshes.new(name); me.from_pydata(np.asarray(v).tolist(), [], [tuple(int(i) for i in q) for q in f]); me.validate()
    me.materials.append(mat); me.shade_smooth()
    if smooth_angle:
        me.set_sharp_from_angle(angle=math.radians(smooth_angle))
    return link(bpy.data.objects.new(name, me))


def product(color, open_deg=0.0, loc=(0, 0, 0), rz=0.0):
    """Klammer mit eingestecktem Löffel; Ursprung = Mitte der Klemmstrecke."""
    A, B = K.build_clip(); S, depth = K.build_spoon()
    mat = filament(color)
    root = link(bpy.data.objects.new("Klammer", None))
    for n, m in (("A", A), ("B", B.rotate((0, 0, open_deg))), ("L", S)):
        t = K.to_tm(m.translate((-105, 0, 0)))
        mesh(n, t.vertices * MM, t.faces, mat).parent = root
    root.location = loc; root.rotation_euler = (0, 0, math.radians(rz))
    return root, depth


def coffee_mat(name="Kaffee", c1="#2A150A", c2="#4A2A17"):
    m, nt, b = nodes_mat(name)
    b.inputs["Roughness"].default_value = 0.9
    nz = noise_bump(nt, b, 900, 0.9, 0.0006)
    r = nt.nodes.new("ShaderNodeValToRGB")
    r.color_ramp.elements[0].position = .35; r.color_ramp.elements[0].color = hexlin(c1)
    r.color_ramp.elements[1].position = .7; r.color_ramp.elements[1].color = hexlin(c2)
    nt.links.new(nz.outputs["Fac"], r.inputs["Fac"]); nt.links.new(r.outputs["Color"], b.inputs["Base Color"])
    return m


def coffee_in_bowl(root, depth):
    """Leicht gehäufter gemahlener Kaffee, aus Oberfläche + losen Körnchen."""
    mat = coffee_mat()
    cx, cy, zr = K.X_BOWL - 105, K.Y_S, K.FLOOR + depth
    n, k = 160, 60
    v, f = [(cx, cy, zr + 3.4)], []
    for i in range(1, k + 1):
        r = (K.BOWL_RT - .15) * i / k
        for j in range(n):
            a = 2 * math.pi * j / n
            z = zr - 1.6 + 5.0 * (1 - (i / k) ** 2) + RNG.normal(0, .16) * (i < k)
            v.append((cx + r * math.cos(a), cy + r * math.sin(a), z))
    for j in range(n):
        f.append((0, 1 + j, 1 + (j + 1) % n))
        for i in range(k - 1):
            a, b = 1 + i * n, 1 + (i + 1) * n
            f.append((a + j, b + j, b + (j + 1) % n, a + (j + 1) % n))
    mesh("Kaffee", np.array(v) * MM, f, mat, None).parent = root
    grains([(cx + r * math.cos(a), cy + r * math.sin(a), zr - 1.5 + 5.0 * (1 - (r / K.BOWL_RT) ** 2))
            for r, a in zip(20.8 * np.sqrt(RNG.random(2500)), RNG.random(2500) * 2 * math.pi)], mat).parent = root


def grains(pts, mat, size=(.25, .6)):
    """Viele kleine unregelmäßige Körnchen in einem Mesh (mm)."""
    base = np.array([(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)], float)
    tri = np.array([(0, 2, 4), (2, 1, 4), (1, 3, 4), (3, 0, 4), (2, 0, 5), (1, 2, 5), (3, 1, 5), (0, 3, 5)])
    v, f = [], []
    for i, p in enumerate(pts):
        q, _ = np.linalg.qr(RNG.normal(size=(3, 3)))
        v.append((base * RNG.uniform(*size, 3)) @ q + p); f.append(tri + 6 * i)
    return mesh("Körnchen", np.vstack(v) * MM, np.vstack(f), mat, None)


def bean_mesh():
    mat, nt, b = nodes_mat("Bohne")
    b.inputs["Base Color"].default_value = hexlin("#3B1D0E"); b.inputs["Roughness"].default_value = 0.38
    noise_bump(nt, b, 700, .25, .0003)
    v, f, n, k = [], [], 40, 24
    for i in range(k + 1):
        t = math.pi * i / k
        for j in range(n):
            a = 2 * math.pi * j / n
            x, y, z = 5.6 * math.cos(t), 3.9 * math.sin(t) * math.cos(a), 3.3 * math.sin(t) * math.sin(a)
            if z < 0:
                z *= .55
                z += 1.3 * math.exp(-((y - .5 * math.sin(x * .55)) / .5) ** 2) * math.sin(t)     # Kerbe
            v.append((x, y, z))
    for i in range(k):
        for j in range(n):
            f.append((i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j))
    o = mesh("Bohne", np.array(v) * MM, f, mat, None); o.location = (0, 0, -5)
    return o.data


def beans(center, spread, count, keep_out=None):
    me = bean_mesh(); placed = []
    for _ in range(count * 40):
        if len(placed) == count:
            break
        p = np.array(center) + RNG.normal(0, 1, 2) * spread
        if any(np.hypot(*(p - q)) < .0105 for q in placed) or (keep_out and keep_out(*p)):
            continue
        placed.append(p)
        o = link(bpy.data.objects.new("Bohne", me))
        up = RNG.random() < .55                        # Kerbe nach oben oder unten
        o.rotation_euler = ((math.pi if up else 0) + RNG.normal(0, .12), RNG.normal(0, .08), RNG.random() * 6.28)
        o.location = (p[0], p[1], .0033 if up else .0020)


def bag(z_clip, w=.165, d=.094, top=.022):
    """Kraftpapierbeutel: unten rechteckig, oben flach in der Klemmlinie (y = 0)."""
    m, nt, b = nodes_mat("Kraft")
    b.inputs["Base Color"].default_value = hexlin("#B98A58"); b.inputs["Roughness"].default_value = .75
    noise_bump(nt, b, 60, .25, .002, 8)
    n, k = 240, 170
    H = z_clip + .014 + top
    v, f = [], []
    ph = RNG.random(12) * 6.28
    for i in range(k + 1):
        z = H * i / k
        s = min(1, max(0, (z - z_clip * .52) / (z_clip * .47)))
        s = s * s * (3 - 2 * s)                                    # 0 = Quader, 1 = flach
        ww = w / 2 * (1 + .03 * s); dd = d / 2 * (1 - s) + .00012
        e = .28 + .3 * s
        foot = 1 - .05 * max(0, 1 - z / .01)
        t = np.linspace(0, 2 * math.pi, 4001)                      # Umriss gleichmäßig abtasten
        cx = ww * foot * np.sign(np.cos(t)) * np.abs(np.cos(t)) ** e
        cy = dd * foot * np.sign(np.sin(t)) * np.abs(np.sin(t)) ** e
        ln = np.r_[0, np.cumsum(np.hypot(np.diff(cx), np.diff(cy)))]
        q = np.linspace(0, ln[-1], n, endpoint=False)
        for x, y in zip(np.interp(q, ln, cx), np.interp(q, ln, cy)):
            si = y / dd
            wr = sum(math.sin(x * fx + z * fz + p) for fx, fz, p in
                     ((55, 40, ph[0]), (-80, 65, ph[1]), (120, 30, ph[2]), (30, -150, ph[3]), (170, 110, ph[4])))
            amp = .0011 * math.sin(math.pi * min(1, z / z_clip)) ** .5 if z < z_clip else 0
            y += amp * wr * math.copysign(1, si) * min(1, abs(si) * 3)
            if z > z_clip + .014:
                y += .004 * ((z - z_clip - .014) / top) * math.sin(x * 60 + 1)
            v.append((x, y, z))
    for i in range(k):
        for j in range(n):
            f.append((i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j))
    f.append(tuple(range(n))[::-1])
    mesh("Beutel", v, f, m, None)
    # Etikett mit Schrift
    def surf_y(x, z):
        return min(p[1] for p in v if abs(p[0] - x) < .004 and abs(p[2] - z) < .003)
    y_lab = min(surf_y(x, z) for x in np.linspace(-.04, .04, 9) for z in np.linspace(.035, .097, 7)) - .0006
    lab = plain("Etikett", "#F3EEE4", .6)
    lv, lf, nx, nz = [], [], 24, 24
    for a in range(nz + 1):
        for c in range(nx + 1):
            x, z = -.04 + .08 * c / nx, .035 + .062 * a / nz
            lv.append((x, y_lab, z))
    for a in range(nz):
        for c in range(nx):
            q = a * (nx + 1) + c; lf.append((q, q + 1, q + nx + 2, q + nx + 1))
    lo = mesh("Etikett", lv, lf, lab, None)
    sm = lo.modifiers.new("glatt", "SMOOTH"); sm.iterations = 10
    ink = plain("Druckfarbe", "#2B1A10", .6)
    yf = min(p[1] for p in lv) - .0004
    for txt, size, z in (("KAFFEE", .0155, .068), ("ganze Bohne · 1 kg", .0065, .052)):
        cu = bpy.data.curves.new(txt, "FONT"); cu.body = txt; cu.size = size; cu.align_x = "CENTER"
        t = link(bpy.data.objects.new(txt, cu)); t.location = (0, yf, z); t.rotation_euler = (math.pi / 2, 0, 0)
        cu.materials.append(ink)


def kitchen():
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, .1, 0)); t = bpy.context.object
    t.scale = (2.4, 1.5, 1); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    t.data.materials.append(wood_material())
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, .62, .6), rotation=(math.pi / 2, 0, 0)); w = bpy.context.object
    w.scale = (3, 1.4, 1); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    m = tiles(); w.data.materials.append(m)
    for n in m.node_tree.nodes:
        if n.type == "TEX_BRICK":
            n.inputs["Color1"].default_value = hexlin("#E4E2DC"); n.inputs["Color2"].default_value = hexlin("#DAD8D1")
            n.inputs["Mortar"].default_value = hexlin("#BDBAB2")
    # unscharfer Hintergrund: Tasse
    cup = lathe("Tasse", [(0, .004), (.026, .004), (.03, 0), (.034, .004), (.041, .05), (.042, .085), (.0405, .0865),
                          (.039, .085), (.038, .05), (.03, .008), (0, .007)], plain("Porzellan", "#F2F0EA", .12, coat=.6))
    cup.location = (-.21, .27, 0)
    sc = bpy.context.scene
    wd = bpy.data.worlds.new("W"); sc.world = wd; wd.use_nodes = True
    bg = wd.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = hexlin("#EEF1F6"); bg.inputs["Strength"].default_value = .5
    for n, loc, size, e, col in (("Fenster", (-.9, -.25, .9), 1.0, 62, (1, .96, .9)), ("Fill", (.9, -.8, .6), 1.2, 16, (1, 1, 1)),
                                 ("Rim", (.5, .5, .5), .4, 14, (1, .97, .92))):
        L = bpy.data.lights.new(n, "AREA"); L.size = size; L.energy = e; L.color = col
        o = link(bpy.data.objects.new(n, L)); o.location = loc; aim(o, (0, .05, .05))


def main(which):
    for n in which:
        sc = reset(); kitchen()
        if n == "1":
            zc = .222
            bag(zc)
            product("#1E1E1E", 0, (0, 0, zc))
            beans((-.035, -.105), (.05, .018), 34)
            beans((.115, -.03), (.022, .03), 14)
            camera((.25, -.6, .38), (.032, 0, .128), lens=57, fstop=7, focus=(.05, -.03, .2))
        elif n == "2":
            r, d = product("#1E1E1E", 0, (-.027, -.018, 0), 38)
            coffee_in_bowl(r, d)
            free = lambda x, y: abs((y + .018) * math.cos(.663) - (x + .027) * math.sin(.663)) < .034
            beans((-.06, .06), (.045, .03), 42, free)
            beans((.075, -.05), (.03, .025), 16, free)
            camera((.06, -.33, .33), (.0, .0, .0), lens=50, fstop=9, focus=(.02, .0, .01))
        elif n == "3":
            product("#1E1E1E", 26, (-.022, -.035, 0), 22)
            beans((.09, .085), (.022, .018), 22)
            camera((.05, -.31, .37), (.004, .008, .0), lens=50, fstop=9, focus=(.02, -.01, .01))
        elif n == "4":
            r, d = product("#1E1E1E", 0, (-.115, .03, 0), -14)
            coffee_in_bowl(r, d)
            beans((.085, .06), (.04, .03), 30, lambda x, y: math.hypot(x - .02, y + .005) < .05)
            camera((.13, -.17, .13), (.005, .0, .012), lens=55, fstop=7, focus=(.02, -.015, .018))
        sc.render.filepath = str(OUT / f"pb-loeffelklammer-20ml_foto-{n}.jpg")
        if os.environ.get("PB_OUT"):
            sc.render.filepath = f"{os.environ['PB_OUT']}/foto-{n}.jpg"
        bpy.ops.render.render(write_still=True)
        print("gerendert:", sc.render.filepath, flush=True)


if __name__ == "__main__":
    main([a for a in sys.argv[1:] if a in "1234"] or list("1234"))
