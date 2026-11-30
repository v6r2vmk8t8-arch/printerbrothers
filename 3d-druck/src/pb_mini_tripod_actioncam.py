"""PB Mini-Tripod – Actioncam-Version für AKASO Brave 7 LE (GoPro-kompatibler 3-Finger-Anschluss).

Gleiches Stativ wie pb_mini_tripod.py (Kopf, 3 Beine, Neiger, Schraube, Mutter); statt der Handyklemme
kommt ein Adapter mit Sternbuchse auf den Vierkant-Zapfen. Oben sitzt ein 3-Finger-GoPro-Anschluss, in den
der 2-Finger-Fuß vom Rahmen/Gehäuse der Brave 7 LE passt (Original-Rändelschraube M5 aus dem Zubehör,
M5-Mutter im Sechskant-Sitz).

Umstecken wie bei der Handyklemme: 0° = normal (quer filmen), 90° = Kamera auf der Seite (Hochformat-Video),
45° schräg.

Aufruf:  python3 3d-druck/src/pb_mini_tripod_actioncam.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import Manifold, OpType

sys.path.insert(0, str(Path(__file__).parent))
import pb_mini_tripod as T  # noqa: E402
from stl_tools import check  # noqa: E402

OUT = T.ROOT / "3d-druck" / "mini-tripod-actioncam"
NAME = "pb-mini-tripod-actioncam"

# ---------------------------------------------------------------- GoPro-Anschluss (Normmaße, mit Spiel)
FIN_T = 3.0          # Fingerdicke
FIN_GAP = 3.3        # Spalt zwischen den Fingern (Kamera-Finger ca. 3,0)
FIN_R = 7.5          # Außenradius um die Bohrung
HOLE_R = 2.65        # M5 + Spiel
HINGE_DV = 9.0       # Bohrung über Adapter-Oberkante
HINGE_Z = 10.0       # Bohrung vor der Rückseite
NUT_AF, NUT_H = 8.2, 4.2   # M5-Mutter (SW 8) mit Spiel
BOSS_T = 4.5         # Verdickung am äußeren Finger für die Mutter
# Adapterblock
AW, AH, AT = 24.0, 24.0, 8.0
# Kamera (nur Illustration): AKASO Brave 7 LE ca. 61 x 42 x 31 mm im Rahmen
CAM = (61.0, 31.0, 42.0)      # Breite (x), Tiefe, Höhe


CAM_FIN_L = 8.5      # Kamera-Unterkante über der Bohrung
V_BOT = -40.0        # Unterkante Adapter (relativ zur Sternbuchse)


def hinge():
    """Bohrung so, dass die Kameramitte genau auf der Zapfenachse liegt (kein Kippen beim Umstecken)."""
    vh = -(CAM_FIN_L + CAM[2] / 2)
    zh = AT + 1.0 + CAM[1] / 2
    return vh, zh


def build_adapter():
    """Klemmen-Koordinaten (x quer, v hoch, z nach vorne), Sternbuchse bei v = V_C."""
    hw = AW / 2
    vh, zh = hinge()
    plate = T.ext(T.rounded(T.rect(-hw, V_BOT, hw, AH / 2), 3.0), AT)
    body = (T.rect(V_BOT, 0.0, vh, zh + FIN_R) + T.circle(FIN_R, vh, zh)).hull()
    hole = T.circle(HOLE_R, vh, zh)
    xs = [-(FIN_T + FIN_GAP), 0.0, FIN_T + FIN_GAP]
    fins = [T.ext_axis(body, x - FIN_T / 2, x + FIN_T / 2, "x") for x in xs]
    x_out = xs[0] - FIN_T / 2
    boss = T.ext_axis(body, x_out - BOSS_T, x_out + 0.05, "x")
    # Sockel unter den Fingern über die ganze Breite (Kamera-Finger brauchen nur oben Platz)
    base_cs = T.rect(V_BOT, 0.0, vh - FIN_R - 1.5, zh + FIN_R)
    base = T.ext_axis(base_cs, x_out - BOSS_T, xs[2] + FIN_T / 2, "x")
    a = Manifold.batch_boolean([plate, base, boss] + fins, OpType.Add)
    r_hex = NUT_AF / np.sqrt(3)
    hexa = T.poly([(vh + r_hex * np.cos(np.radians(60 * k)), zh + r_hex * np.sin(np.radians(60 * k)))
                   for k in range(6)])   # Spitze in z (Druck-oben) -> 60°-Dach, stützenfrei
    nut = T.ext_axis(hexa, x_out - BOSS_T - 1, x_out - BOSS_T + NUT_H, "x")
    bore = T.ext_axis(hole, xs[0] - 10, xs[2] + 5, "x")
    a = a - nut - bore
    a = a - T.ext(T.star_socket(), T.PEG_L + 1.3, -1)
    a = T.chamfer_bottom(a, 0.4)
    return a.translate((0, T.V_C, 0)), vh + T.V_C


def build_camera(vh):
    """Illustration: Kamera mit 2-Finger-Fuß, Fuß-Achse = Adapterbohrung (Klemmen-Koordinaten)."""
    cw, cd, ch = CAM
    _, zh = hinge()
    body = T.ext(T.rounded(T.rect(-cw / 2, 0, cw / 2, ch), 4.0), cd).translate((0, vh + CAM_FIN_L, zh - cd / 2))
    lens = Manifold.cylinder(4.0, 9.0, 9.0).translate((cw / 2 - 16, vh + CAM_FIN_L + ch / 2, zh + cd / 2 - 0.1))
    fins = []
    for x in [-(FIN_T + FIN_GAP) / 2, (FIN_T + FIN_GAP) / 2]:
        prof = (T.rect(vh, zh - 6.5, vh + CAM_FIN_L + 0.5, zh + 6.5) + T.circle(6.5, vh, zh)).hull()
        fins.append(T.ext_axis(prof - T.circle(HOLE_R, vh, zh), x - 1.45, x + 1.45, "x"))
    return body + lens + Manifold.batch_boolean(fins, OpType.Add)


def assembly(P, rot, tilt):
    a = T.assembly(P, rot, tilt, 75, 160, phone=False)
    R, t = T.clamp_to_world(rot, tilt)
    lift = np.array([0, 0, T.HUB_H + T.AXIS_DZ])
    hz = a["kopf"].bounding_box()[2] - 0.0
    out = {k: a[k] for k in ["kopf", "beine", "neiger", "schraube", "mutter"]}
    out["adapter"] = T.tf(P["adapter"], R, t).translate(tuple(lift + [0, 0, hz]))
    out["kamera"] = T.tf(P["kamera"], R, t).translate(tuple(lift + [0, 0, hz]))
    return out


COLORS = {"kopf": "#2a6fd6", "beine": "#2a6fd6", "neiger": "#d33333", "adapter": "#d33333",
          "schraube": "#f0f0f0", "mutter": "#f0f0f0", "kamera": "#333333"}


# ---------------------------------------------------------------- Bauanleitung
def bauanleitung(P):
    import bauanleitung_mini_tripod as B
    from PIL import Image, ImageDraw
    CC = {"kopf": B.BLUE, "beine": B.BLUE, "neiger": B.RED, "adapter": B.RED, "schraube": B.WHT,
          "mutter": B.WHT, "kamera": "#3A3A3A", "m5": "#9AA0A6"}

    def panel_parts(P, size):
        lay = T.print_layout(P)
        lay.pop("druck4_klemme"); lay.pop("druck5_schieber"); lay.pop("druck8_stift", None)
        ad = P["adapter"].translate((0, -T.V_C, 0))
        lay["druck4_gopro-adapter"] = ad.translate((0, 0, -ad.bounding_box()[2]))

        def at(m, x, y):
            m = m.translate((0, 0, -m.bounding_box()[2])); b = m.bounding_box()
            return m.translate((x - (b[0] + b[3]) / 2, y - (b[1] + b[4]) / 2, 0))
        items = {"bein1": at(lay["druck2_bein-3x"], 0, 50), "bein2": at(lay["druck2_bein-3x"], 0, 62),
                 "bein3": at(lay["druck2_bein-3x"], 0, 74), "adapter": at(lay["druck4_gopro-adapter"], -38, -5),
                 "kopf": at(lay["druck1_kopf"], 5, -5), "neiger": at(lay["druck3_neiger"], 10, 28),
                 "schraube": at(lay["druck6_schraube"], 42, -22), "mutter": at(lay["druck7_mutter"], 42, 8)}
        meshes = {k: T.to_tm(m) for k, m in items.items()}
        v = B.View(meshes, size, 58, -90)
        cols = {k: (B.BLUE if k.startswith("bein") or k == "kopf" else B.RED if k in ("adapter", "neiger") else B.WHT)
                for k in meshes}
        img = v.image(cols)
        d = ImageDraw.Draw(img)
        for n, t in {"bein2": "3× Bein", "adapter": "GoPro-Adapter", "kopf": "Kopf", "neiger": "Neiger",
                     "schraube": "Schraube", "mutter": "Mutter"}.items():
            pts = np.array([v.px(q) for q in meshes[n].vertices[::7]])
            x, y = (pts[:, 0].min() + pts[:, 0].max()) / 2, pts[:, 1].max() + size * 0.045
            if n == "bein2":
                x, y = pts[:, 0].max() - size * 0.12, pts[:, 1].max() + size * 0.08
            B.label(d, (x, y), t, sz=int(size * 0.036))
        return img

    def world_pt(rot, tilt, local, a):
        R, t = T.clamp_to_world(rot, tilt)
        hz = a["kopf"].bounding_box()[2]
        return R @ np.asarray(local, float) + t + np.array([0, 0, T.HUB_H + T.AXIS_DZ + hz])

    def panel_adapter(P, size):
        a = assembly(P, 0, 0)
        off = np.array([0, -22, 0])
        meshes = {k: T.to_tm(a[k]) for k in ["kopf", "neiger", "schraube", "mutter"]}
        meshes["adapter"] = T.to_tm(a["adapter"].translate(tuple(off)))
        v = B.View(meshes, size, 14, -35)
        img = v.image(CC)
        d = ImageDraw.Draw(img)
        pc = world_pt(0, 0, (0, T.V_C, 0), a)
        w, hd = max(5, size // 90), size // 30
        B.arrow(d, v.px(pc + off * 1.5), v.px(pc + off * 0.15), w=w, head=hd)
        cx, cy = v.px(pc + off)
        B.curved_arrow(d, (cx, cy), size * 0.2, 120, 35, w=w)
        B.label(d, (cx - size * 0.05, max(cy - size * 0.27, size * 0.06)), "0° / 45° / 90°", col=B.GRN, sz=int(size * 0.046))
        return img

    def panel_camera(P, size):
        a = assembly(P, 0, 0)
        lift = np.array([0, 0, 22.0])
        vh, zh = hinge()
        meshes = {k: T.to_tm(a[k]) for k in ["adapter", "neiger"]}
        meshes["kamera"] = T.to_tm(a["kamera"].translate(tuple(lift)))
        hw = FIN_T + FIN_GAP + FIN_T / 2
        p_h = world_pt(0, 0, (0, vh + T.V_C, zh), a)
        m5 = Manifold.cylinder(30.0, 2.4, 2.4, 24).transform([[0, 0, 1, 0], [0, 1, 0, 0], [-1, 0, 0, 0]])
        m5 = m5 + Manifold.cylinder(5.0, 7.0, 7.0, 24).transform([[0, 0, 1, 0], [0, 1, 0, 0], [-1, 0, 0, 0]]).translate((5, 0, 0))
        m5 = m5.translate((hw + 30, 0, 0)).translate(tuple(p_h))
        meshes["m5"] = T.to_tm(m5)
        v = B.View(meshes, size, 18, -55)
        img = v.image(CC)
        d = ImageDraw.Draw(img)
        w, hd = max(5, size // 90), size // 30
        B.arrow(d, v.px(p_h + lift + [0, 0, 8]), v.px(p_h + [0, 0, 9]), w=w, head=hd)
        B.arrow(d, v.px(p_h + [hw + 24, 0, 0]), v.px(p_h + [hw + 3, 0, 0]), w=w, head=hd)
        x, y = v.px(p_h + [hw + 34, 0, 0])
        B.label(d, (x, y + size * 0.08), "M5-Rändelschraube", col=B.GRN, sz=int(size * 0.042))
        return img

    def panel_formats(P, size):
        out = Image.new("RGB", (size, size), "white")
        d = ImageDraw.Draw(out)
        sub = size // 2
        for (rot, txt), (ox, oy) in zip([(0, "normal 0°"), (45, "schräg 45°"), (90, "Hochformat 90°")],
                                        [(0, 0), (sub, 0), (sub // 2, sub)]):
            a = assembly(P, rot, 0)
            meshes = {k: T.to_tm(a[k]) for k in ["kopf", "neiger", "adapter", "kamera"]}
            v = B.View(meshes, sub, 4, -90, pad=0.8)
            out.paste(v.image(CC), (ox, oy))
            B.label(d, (ox + sub // 2, oy + sub - 22), txt, sz=int(size * 0.046))
        return out

    def panel_tilt(P, size):
        a0, a1 = assembly(P, 0, 0), assembly(P, 0, 35)
        meshes = {k: T.to_tm(a1[k]) for k in ["kopf", "beine", "neiger", "adapter", "kamera", "schraube", "mutter"]}
        meshes["g1"], meshes["g2"] = T.to_tm(a0["adapter"]), T.to_tm(a0["kamera"])
        v = B.View(meshes, size, 6, 0)
        img = v.image(dict(CC, g1=B.GHOST, g2=B.GHOST))
        d = ImageDraw.Draw(img)
        cx, cy = v.px((0, 0, T.HUB_H + T.AXIS_DZ + a1["kopf"].bounding_box()[2]))
        B.curved_arrow(d, (cx, cy), size * 0.36, 95, 60, w=max(5, size // 90))
        B.label(d, (min(cx + size * 0.3, size * 0.8), max(cy - size * 0.3, size * 0.06)), "neigen", col=B.GRN, sz=int(size * 0.046))
        return img

    steps = [
        ("Teile", panel_parts, [
            "Alle Teile ohne Stützen drucken (PLA, 0,2 mm, 3 Wände, 15–20 % Füllung).",
            "GoPro-Adapter mit 4 Wänden drucken, Beine 3×.",
            "Dazu: M5-Rändelschraube aus dem AKASO-Zubehör und eine M5-Mutter."]),
        ("Beine einstecken", B.panel_legs, [
            "Die angefasten Enden der 3 Beine fest bis zum Anschlag in die schrägen Buchsen unten im Kopf drücken."]),
        ("Neigegelenk", B.panel_tilt, [
            "Neiger mit dem Auge zwischen die Gabel am Kopf setzen (Zapfen zeigt nach vorne).",
            "Schraube durchstecken, Mutter handfest aufdrehen."]),
        ("Adapter aufstecken", panel_adapter, [
            "Sternbuchse hinten am Adapter auf den Vierkant-Zapfen stecken – Finger zeigen nach oben.",
            "Zum Wechseln abziehen, drehen, wieder aufstecken."]),
        ("Kamera einhängen", panel_camera, [
            "M5-Mutter in den Sechskant am äußeren Finger drücken.",
            "Den 2-Finger-Fuß vom Kamerarahmen/Gehäuse zwischen die 3 Finger schieben, M5-Schraube durchstecken und festdrehen."]),
        ("Die drei Stellungen", panel_formats, [
            "0° = normal quer filmen, 45° schräg, 90° = Kamera liegt auf der Seite für Hochformat-Video."]),
        ("Neigung einstellen", panel_tilt, [
            "Stativschraube lösen, Kamera neigen, wieder festziehen.",
            "Feinneigung zusätzlich über die M5-Schraube am GoPro-Gelenk."]),
    ]
    info = [
        "Passt für die AKASO Brave 7 LE im Rahmen oder Unterwassergehäuse – und für alle Halter mit GoPro-2-Finger-Fuß.",
        "Gleiches Stativ wie die Handyversion: Handyklemme und GoPro-Adapter einfach auf dem Zapfen tauschen.",
        "Die Kamera sitzt genau auf der Drehachse – das Stativ steht in allen Stellungen sicher.",
        "Kein Klemmsitz fest genug? Adapter mit einem Streifen Klebeband auf dem Zapfen sichern.",
    ]
    B.render_page(P, "PB MINI-TRIPOD", "Bauanleitung · Actioncam-Version für AKASO Brave 7 LE (GoPro-Anschluss)",
                  steps, info, OUT / f"{NAME}_bauanleitung", "Printer Brothers · PB Mini-Tripod Actioncam")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    P = {"kopf": T.build_hub(), "bein": T.build_leg(), "neiger": T.build_tilter(), "klemme": T.build_clamp(),
         "schieber": T.build_slider(), "schraube": T.build_screw(), "mutter": T.build_nut()}
    P["adapter"], vh = build_adapter()
    P["kamera"] = build_camera(vh)
    ok = True
    print("Prüfungen:")
    for rot in [0, 45, 90]:
        R, t = T.clamp_to_world(rot, 0)
        ad = T.tf(P["adapter"], R, t)
        col = (ad ^ P["neiger"]).volume()
        camcol = (P["adapter"] ^ P["kamera"]).volume()
        print(f"  Adapter {rot:3d}° auf Zapfen: Überschneidung {col:.3f} mm³ | Kamera/Adapter {camcol:.3f} mm³")
        ok &= col < 0.05 and camcol < 0.05
    for rot, tilt in [(0, 0), (0, 30), (0, 60), (45, 20), (90, 0), (90, 40)]:
        a = assembly(P, rot, tilt)
        fixed = a["kopf"] + a["beine"] + a["neiger"] + a["schraube"] + a["mutter"]
        col = (fixed ^ a["kamera"]).volume()
        a2 = dict(a); a2["handy"] = a["kamera"]
        c = np.array(a["adapter"].bounding_box()).reshape(2, 3).mean(0)
        a2["klemme"], a2["schieber"] = a["adapter"], Manifold.cube((0.1, 0.1, 0.1)).translate(tuple(c))
        st = T.stability(a2, phone_g=95.0)
        print(f"  Drehung {rot:3d}° / Neigung {tilt:2d}°: Kollision Kamera {col:5.2f} mm³ | "
              f"Standsicherheit {st:5.1f} mm Reserve")
        ok &= col < 0.05 and st > 5
    # Exporte
    lay = T.print_layout(P)
    lay.pop("druck4_klemme"); lay.pop("druck5_schieber"); lay.pop("druck8_stift", None)
    lay["druck4_gopro-adapter"] = P["adapter"].translate((0, -T.V_C, 0))
    probs = []
    for name, m in lay.items():
        m = m.translate((0, 0, -m.bounding_box()[2]))
        if len(m.decompose()) != 1:
            probs.append(f"{name}: mehrere Körper")
        tm = T.to_tm(m)
        probs += check(tm, name)
        tm.export(OUT / f"{NAME}_{name}.stl")
    # Platte
    def at(m, x, y):
        m = m.translate((0, 0, -m.bounding_box()[2]))
        b = m.bounding_box()
        return m.translate((x - (b[0] + b[3]) / 2, y - (b[1] + b[4]) / 2, 0))
    pl = [at(lay["druck2_bein-3x"], 0, 60 + 12 * k) for k in range(3)]
    pl += [at(lay["druck4_gopro-adapter"], -55, -15), at(lay["druck1_kopf"], 0, -15),
           at(lay["druck3_neiger"], 0, 30), at(lay["druck6_schraube"], 50, -40), at(lay["druck7_mutter"], 50, -5)]
    allm = trimesh.util.concatenate([T.to_tm(m) for m in pl])
    print("Platte gesamt:", allm.extents.round(1))
    allm.export(OUT / f"{NAME}_alles-auf-einer-platte.stl")
    for k, (rot, tilt, txt) in enumerate([(0, 10, "normal"), (90, 10, "hochformat"), (0, 0, "ohne-kamera")]):
        a = assembly(P, rot, tilt)
        if txt == "ohne-kamera":
            a.pop("kamera")
        meshes = {n: T.to_tm(m) for n, m in a.items()}
        T.save_png(T._render(meshes, COLORS, size=1000, elev=16, azim=-62 if txt != "ohne-kamera" else -40),
                   OUT / f"{NAME}_bild-{k + 1}_{txt}.png")
    bauanleitung(P)
    print("OK" if ok and not probs else f"FEHLER {probs}")
    return P


if __name__ == "__main__":
    main()
