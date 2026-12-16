"""Gieß-Anleitung für die Seifen-Gussform (A4 hoch, PNG + PDF) -> 3d-druck/seifenform/

6 Schritte mit realistischen Bildern (Blender/Cycles, gleiche Bad-Szene wie die Shop-Fotos):
  1 Seife schmelzen   2 Form schließen   3 Eingießen   4 Fest werden lassen   5 Öffnen   6 Fertig

Zwei Stufen:
  1. python3 3d-druck/src/anleitung_seife.py
     -> rendert die Schrittbilder mit Blender-Python (Umgebungsvariable BPY_PYTHON, siehe shop_fotos_seife.py)
        und setzt danach die Seite mit Pillow zusammen
     python3 3d-druck/src/anleitung_seife.py --nur-seite   (vorhandene Schrittbilder wiederverwenden)
  2. (intern) BPY_PYTHON anleitung_seife.py --blender [1 2 …]

Ausgabe: 3d-druck/seifenform/seifenform_anleitung.png und .pdf
"""
import math
import os
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
DIR = ROOT / "3d-druck/seifenform"
STEPS = DIR / ".anleitung"                   # Zwischenbilder (nicht im Repo)


# =============================================================== Stufe 2 (Blender)
def blender(which):
    import bpy
    from mathutils import Vector
    sys.path.insert(0, str(HERE))
    import shop_fotos_seife as F

    MM = F.MM

    def glass():
        m, nt, b = F.nodes_mat("Glas")
        b.inputs["Base Color"].default_value = (1, 1, 1, 1)
        b.inputs["Roughness"].default_value = 0.02
        b.inputs["Transmission Weight"].default_value = 1.0
        b.inputs["IOR"].default_value = 1.47
        return m

    def amber():
        m = glass(); m.name = "Braunglas"
        m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = F.hexlin("#9A5410")
        return m

    def liquid():
        return F.soap(name="Seife flüssig")

    def steel():
        return F.plain("Edelstahl", "#D5D7DA", 0.22, metal=1.0)

    def bowl(loc, level=0.03):
        """Edelstahlschüssel ⌀ 150 mm mit geschmolzener Seife (Wasserbad)."""
        prof = [(0.0, 0.0), (0.035, 0.0), (0.058, 0.02), (0.072, 0.05), (0.075, 0.053)]
        me = bpy.data.meshes.new("Schüssel")
        me.from_pydata([(r, 0, z) for r, z in prof], [(k, k + 1) for k in range(len(prof) - 1)], [])
        b = F.link(bpy.data.objects.new("Schüssel", me)); b.location = (loc[0], loc[1], 0)
        sc_ = b.modifiers.new("drehen", "SCREW"); sc_.steps = sc_.render_steps = 128; sc_.use_merge_vertices = True
        sc_.use_smooth_shade = True
        so = b.modifiers.new("Wand", "SOLIDIFY"); so.thickness = 0.0012; so.offset = 1
        b.data.materials.append(steel())
        r_top = 0.035 + (0.058 - 0.035) * (level / 0.02) if level <= 0.02 else 0.058 + (0.072 - 0.058) * ((level - 0.02) / 0.03)
        bpy.ops.mesh.primitive_cone_add(radius1=0.034, radius2=r_top - 0.0015, depth=level - 0.0015, vertices=128,
                                        location=(loc[0], loc[1], 0.0015 + (level - 0.0015) / 2))
        lq = bpy.context.object; lq.data.materials.append(liquid()); lq.data.shade_smooth()
        return b

    def color_bottles(spots):
        """Fläschchen Seifenfarbe (klar, mit farbigem Inhalt, weißer Tropfverschluss)."""
        cap = F.plain("Verschluss", "#F4F4F2", 0.35)
        for x, y, col in spots:
            bpy.ops.mesh.primitive_cylinder_add(radius=0.011, depth=0.042, vertices=64, location=(x, y, 0.021))
            o = bpy.context.object; o.data.materials.append(F.soap(col, 140.0, "Farbe " + col)); o.data.shade_smooth()
            bv = o.modifiers.new("Fase", "BEVEL"); bv.width = 0.003; bv.segments = 4
            bpy.ops.mesh.primitive_cone_add(radius1=0.008, radius2=0.002, depth=0.022, vertices=48, location=(x, y, 0.053))
            c = bpy.context.object; c.data.materials.append(cap); c.data.shade_smooth()

    def rubber():
        return F.plain("Gummi", "#B8452E", 0.55)

    def jug(loc, tilt_deg=0.0, level=None):
        """Messglas ⌀ 80 mm, Henkel links (−x), Ausguss rechts (+x); level = Füllhöhe (Welt-z) oder None."""
        root = bpy.data.objects.new("Glas", None); F.link(root)
        g = glass()
        bpy.ops.mesh.primitive_cylinder_add(radius=0.04, depth=0.106, vertices=128, end_fill_type="NOTHING", location=(0, 0, 0.057))
        wall = bpy.context.object; wall.data.materials.append(g); wall.data.shade_smooth()
        so = wall.modifiers.new("Wand", "SOLIDIFY"); so.thickness = 0.0025; so.offset = -1; so.use_even_offset = True
        bpy.ops.mesh.primitive_cylinder_add(radius=0.04, depth=0.004, vertices=128, location=(0, 0, 0.002))
        bottom = bpy.context.object; bottom.data.materials.append(g); bottom.data.shade_smooth()
        h = F.tube("Henkel", [(-0.039, 0, 0.095), (-0.068, 0, 0.088), (-0.07, 0, 0.045), (-0.039, 0, 0.032)], 0.0045, g)
        parts = [wall, bottom, h]
        if level is not None:
            bpy.ops.mesh.primitive_cylinder_add(radius=0.0373, depth=0.104, vertices=128, location=(0, 0, 0.0565))
            liq = bpy.context.object; liq.data.materials.append(liquid()); liq.data.shade_smooth()
            parts.append(liq)
        for o in parts:
            o.parent = root
        root.location = loc
        root.rotation_euler = (0, math.radians(tilt_deg), 0)
        if level is not None:
            bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, level - 0.5))
            cut = bpy.context.object; cut.scale = (2, 2, 1); cut.hide_render = True; cut.display_type = "WIRE"
            md = liq.modifiers.new("Füllhöhe", "BOOLEAN"); md.operation = "INTERSECT"; md.object = cut
        bpy.context.scene.cycles.transmission_bounces = 16
        return root

    def soap_cubes(spots, mat):
        for (x, y, rz) in spots:
            bpy.ops.mesh.primitive_cube_add(size=0.018, location=(x, y, 0.009), rotation=(0, 0, math.radians(rz)))
            o = bpy.context.object; o.data.materials.append(mat)
            bv = o.modifiers.new("Fase", "BEVEL"); bv.width = 0.0015; bv.segments = 3
            o.data.shade_smooth()

    def dropper(loc):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.012, depth=0.045, vertices=64, location=(loc[0], loc[1], 0.0225))
        o = bpy.context.object; o.data.materials.append(amber()); o.data.shade_smooth()
        bv = o.modifiers.new("Fase", "BEVEL"); bv.width = 0.003; bv.segments = 4
        bpy.ops.mesh.primitive_cylinder_add(radius=0.0075, depth=0.02, vertices=48, location=(loc[0], loc[1], 0.055))
        c = bpy.context.object; c.data.materials.append(F.plain("Deckel", "#1E1E1E", 0.5)); c.data.shade_smooth()

    def band(loc, rz):
        """Gummiring in der Rille (Mitte der Seiten, z = 36 mm) um die geschlossene Form."""
        xr, yr, r = 35.6, 37.2, 3.0           # Rillengrund 34,5 mm + Ringdicke; Rückseiten bei ±36 mm
        pts = []
        for cx, cy, a0 in ((xr - r, yr - r, 0), (-(xr - r), yr - r, 90), (-(xr - r), -(yr - r), 180), (xr - r, -(yr - r), 270)):
            for k in range(7):
                a = math.radians(a0 + 15 * k)
                pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
        t = math.radians(rz)
        cu = bpy.data.curves.new("Gummiring", "CURVE"); cu.dimensions = "3D"
        cu.bevel_depth = 1.1 * MM; cu.bevel_resolution = 4
        sp = cu.splines.new("POLY"); sp.points.add(len(pts) - 1); sp.use_cyclic_u = True
        for p, (x, y) in zip(sp.points, pts):
            wx, wy = x * math.cos(t) - y * math.sin(t), x * math.sin(t) + y * math.cos(t)
            p.co = (loc[0] + wx * MM, loc[1] + wy * MM, 36 * MM, 1)
        o = F.link(bpy.data.objects.new("Gummiring", cu)); o.data.materials.append(rubber())
        return o

    def funnel_top(loc):
        return Vector((loc[0], loc[1], 72 * MM))

    def coin(loc):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.0116, depth=0.0023, vertices=96, location=(loc[0], loc[1], 0.00115))
        o = bpy.context.object; o.data.materials.append(F.plain("Münze", "#C9A44A", 0.25, metal=1.0)); o.data.shade_smooth()
        bv = o.modifiers.new("Fase", "BEVEL"); bv.width = 0.0004; bv.segments = 2

    def render(n):
        sc = bpy.context.scene
        sc.render.resolution_x = sc.render.resolution_y = 900
        if os.environ.get("PB_PREVIEW"):
            sc.render.resolution_x = sc.render.resolution_y = 450
        sc.render.filepath = str(STEPS / f"schritt-{n}.jpg")
        bpy.ops.render.render(write_still=True)
        print("gerendert:", sc.render.filepath, flush=True)

    for n in which:
        F.reset(); F.bathroom(); F.lights()
        P, S = F.petg(), F.soap()
        if n == "1":      # Seife schmelzen (Metallschüssel, Wasserbad), Seifenfarbe
            bowl((-0.02, 0.08))
            clear = F.soap("#EBD9A8", 14.0, "Glycerinseife klar")
            soap_cubes([(0.085, 0.02, 15), (0.11, 0.05, -20), (0.075, -0.012, 40)], clear)
            color_bottles([(0.075, 0.12, "#D3141E"), (0.1, 0.1, "#1E5BD6"), (0.122, 0.13, "#F2B705")])
            F.camera((0.06, -0.24, 0.2), (0.03, 0.07, 0.025), lens=50, fstop=5.0, focus=(0.0, 0.06, 0.03))
        elif n == "2":    # Form schließen + Gummiring
            loc = (0.0, 0.08)
            F.closed_mold(loc, 20, P); band(loc, 20)
            F.camera((0.11, -0.2, 0.15), (0.0, 0.08, 0.04), lens=55, fstop=5.0, focus=(0.0, 0.06, 0.04))
        elif n == "3":    # Eingießen (Form weiter rechts, damit das Glas nicht ins Waschbecken ragt)
            loc = (0.15, 0.08)
            F.closed_mold(loc, 20, P); band(loc, 20)
            top = funnel_top(loc)
            # Glas kippen (um y, Ausguss nach unten), Ausguss 45 mm über dem Trichter
            tilt = 62.0
            a = math.radians(tilt)
            spout_local = Vector((0.04, 0.0, 0.11))
            rot = Vector((spout_local.x * math.cos(a) + spout_local.z * math.sin(a), 0.0,
                          -spout_local.x * math.sin(a) + spout_local.z * math.cos(a)))
            spout = top + Vector((-0.006, 0, 0.045))
            jloc = spout - rot
            jug(tuple(jloc), tilt_deg=tilt, level=spout.z - 0.004)
            F.tube("Strahl", [tuple(spout + Vector((-0.002, 0, -0.001))), tuple(spout + Vector((0.0, 0, -0.02))),
                              tuple(top + Vector((0.0, 0, 0.001)))], 0.0022, liquid())
            F.camera((0.19, -0.38, 0.2), (0.115, 0.08, 0.1), lens=50, fstop=5.6, focus=(0.14, 0.07, 0.09))
        elif n == "4":    # Fest werden lassen: Trichter voll
            loc = (0.0, 0.08)
            F.closed_mold(loc, 20, P); band(loc, 20)
            bpy.ops.mesh.primitive_cylinder_add(radius=0.0072, depth=0.002, vertices=64, location=(loc[0], loc[1], 0.0712))
            d = bpy.context.object; d.data.materials.append(S); d.data.shade_smooth()
            F.camera((0.06, -0.13, 0.22), (0.0, 0.08, 0.05), lens=60, fstop=5.0, focus=(0.0, 0.08, 0.07))
        elif n == "5":    # Öffnen: Kugel mit Zapfen in einer Hälfte, Münze daneben
            a = F.part("Hälfte A", F.HALF, P, (0, 0, -30), (-0.045, 0.09))
            F.part("Hälfte B", F.HALF, P, (0, 0, 200), (0.05, 0.12))
            b = F.ball((-0.045, 0.09), S, z=36 * MM)
            # Zapfen vom Trichter (zeigt zur Trichterseite +y der Hälfte)
            t = math.radians(-30)
            d = Vector((-math.sin(t), math.cos(t), 0))
            bpy.ops.mesh.primitive_cone_add(radius1=0.004, radius2=0.0075, depth=0.01, vertices=48,
                                            location=tuple(Vector((-0.045, 0.09, 0.036)) + d * 0.033))
            c = bpy.context.object; c.rotation_euler = d.to_track_quat("Z", "Y").to_euler()
            c.data.materials.append(S); c.data.shade_smooth()
            coin((0.03, 0.03))
            F.camera((0.04, -0.2, 0.2), (0.0, 0.09, 0.03), lens=50, fstop=5.0, focus=(-0.03, 0.08, 0.04))
        elif n == "6":    # Fertig
            F.stand((0.0, 0.07), 15, P); F.ball_on_stand((0.0, 0.07), S)
            F.camera((0.07, -0.27, 0.1), (-0.02, 0.1, 0.075), lens=55, fstop=3.5, focus=(0.0, 0.05, 0.06))
        render(n)


# =============================================================== Stufe 1 (Seite setzen)
SCHRITTE = [
    ("Seife schmelzen", "Glycerinseife würfeln und in einer Metallschüssel über einem Topf mit heißem Wasser "
                        "schmelzen. Nicht kochen! Ein paar Tropfen Seifenfarbe einrühren, nach Wunsch auch Duft."),
    ("Form schließen", "Beide Hälften zusammenstecken (Stift in Loch). Gummiring in die Rille legen. "
                       "Form mit dem Trichter nach oben hinstellen."),
    ("Eingießen", "Flüssige Seife in den Messbecher füllen und langsam durch den Trichter gießen, bis auch "
                  "der Trichter voll ist – beim Abkühlen sackt sie etwas ein."),
    ("Fest werden lassen", "Ca. 1 Stunde in den Kühlschrank stellen (oder 2–3 Stunden bei Zimmertemperatur). "
                           "Dabei nicht bewegen."),
    ("Öffnen", "Gummiring ab, Münze in den Schlitz an der Kante stecken und leicht drehen. "
               "Kugel herausnehmen, Zapfen vom Trichter mit dem Messer abschneiden."),
    ("Fertig!", "Kugel auf den Ständer am Waschbecken legen: Zum Händewaschen einfach die nassen Hände an der "
                "Kugel reiben. Das Wasser läuft unten ab."),
]
BRAUCHST = [
    ("ca. 130 g Glycerinseife", "transparent, „Melt & Pour“"),
    ("Seifenfarbe", "flüssig, ein paar Tropfen"),
    ("Metallschüssel + Topf", "für das Wasserbad"),
    ("Messbecher", "hitzefest, mit Ausguss"),
    ("1 Gummiring", "hält die Form zusammen"),
    ("Messer und Münze", "nach Wunsch: Duftöl"),
]
LILA, LILA_HELL, MINT = "#7E5BB5", "#F1EAFA", "#2E8F6A"
INK, MUTED = "#222222", "#555555"
W, H = 1654, 2339                    # A4 hoch, 200 dpi
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FR = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"


def page():
    from PIL import Image, ImageDraw, ImageFont

    def font(sz, bold=False):
        return ImageFont.truetype(FB if bold else FR, sz)

    def wrap(d, text, f, width):
        lines, cur = [], ""
        for w in text.split():
            t = (cur + " " + w).strip()
            if d.textlength(t, font=f) <= width:
                cur = t
            else:
                lines.append(cur); cur = w
        return lines + [cur] if cur else lines

    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    M = 90
    d.rectangle((0, 0, W, 18), fill=LILA)
    d.text((M, 70), "Seifenkugel gießen", font=font(86, True), fill=INK)
    d.text((M + 2, 182), "Anleitung für die Seifen-Gussform · Kugel ⌀ 6 cm · Printer Brothers", font=font(36), fill=MUTED)

    # Das brauchst du
    y0, bh = 262, 250
    d.rounded_rectangle((M, y0, W - M, y0 + bh), 22, fill=LILA_HELL)
    d.text((M + 36, y0 + 26), "Das brauchst du", font=font(42, True), fill=LILA)
    colw = (W - 2 * M - 72) / 3
    for k, (a, b) in enumerate(BRAUCHST):
        cx = M + 36 + (k % 3) * colw
        cy = y0 + 98 + (k // 3) * 72
        d.ellipse((cx, cy + 9, cx + 14, cy + 23), fill=LILA)
        d.text((cx + 28, cy), a, font=font(30, True), fill=INK)
        if b:
            d.text((cx + 28, cy + 36), b, font=font(24), fill=MUTED)

    # Schritte: 3 Spalten × 2 Reihen
    gap, top = 46, y0 + bh + 54
    pw = int((W - 2 * M - 2 * gap) / 3)
    row_h = pw + 330
    for i, (title, text) in enumerate(SCHRITTE):
        x = M + (i % 3) * (pw + gap)
        y = top + (i // 3) * row_h
        pic = Image.open(STEPS / f"schritt-{i + 1}.jpg").convert("RGB").resize((pw, pw), Image.LANCZOS)
        mask = Image.new("L", (pw, pw), 0)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, pw - 1, pw - 1), 20, fill=255)
        im.paste(pic, (x, y), mask)
        r = 34
        d.ellipse((x + 18, y + 18, x + 18 + 2 * r, y + 18 + 2 * r), fill=LILA if i < 5 else MINT, outline="white", width=4)
        n = str(i + 1)
        d.text((x + 18 + r, y + 18 + r), n, font=font(40, True), fill="white", anchor="mm")
        d.text((x, y + pw + 24), title, font=font(38, True), fill=INK)
        ty = y + pw + 80
        for line in wrap(d, text, font(27), pw):
            d.text((x, ty), line, font=font(27), fill=MUTED)
            ty += 38

    # Hinweise
    fy = top + 2 * row_h + 4
    d.rounded_rectangle((M, fy, W - M, fy + 190), 22, outline="#E3D9F2", width=3)
    tips = [("Tipp:", "Bläschen an der Oberfläche verschwinden, wenn du sie mit etwas Alkohol aus der Sprühflasche besprühst."),
            ("Achtung:", "Geschmolzene Seife ist heiß – Kinder nur mit Erwachsenen gießen lassen. Seife nicht über 70 °C "
                         "erhitzen, damit die Form ihre Form behält.")]
    ty = fy + 28
    for label, text in tips:
        lw = d.textlength(label + " ", font=font(27, True))
        d.text((M + 34, ty), label, font=font(27, True), fill=LILA if label == "Tipp:" else "#B8452E")
        lines = wrap(d, text, font(27), W - 2 * M - 68 - lw)
        for k, line in enumerate(lines):
            d.text((M + 34 + lw, ty + 38 * k), line, font=font(27), fill=MUTED)
        ty += 38 * len(lines) + 16
    d.text((W - M, H - 60), "SEIFEN-GUSSFORM · Printer Brothers", font=font(26), fill=MUTED, anchor="rs")

    out = DIR / "seifenform_anleitung.png"
    im.save(out, optimize=True)
    im.save(DIR / "seifenform_anleitung.pdf", resolution=200.0)
    print("gespeichert:", out, "und .pdf", flush=True)


if __name__ == "__main__":
    if "--blender" in sys.argv:
        blender([a for a in sys.argv[sys.argv.index("--blender") + 1:]] or [str(k) for k in range(1, 7)])
    else:
        STEPS.mkdir(exist_ok=True)
        if "--nur-seite" not in sys.argv:
            py = os.environ.get("BPY_PYTHON", "bl/bin/python")
            subprocess.run([py, __file__, "--blender"], check=True)
        page()
