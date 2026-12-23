"""Flügel zum Aufstecken auf den Hals von Klemmbaustein-Minifiguren (Engel, Drache, Sturmschwingen, Drachenschwingen).

Kopf abnehmen -> Kragen über den Halszapfen stecken -> Kopf wieder drauf.
Gedruckt wird flach: Flügelrückseite auf dem Bett, der Kragen steht senkrecht. Ohne Stützen.

Druck-Koordinaten: X = seitlich, Y = Höhe an der Figur (0 = Schulterfläche), Z = 0 Rückseite.
Hinweis: „LEGO“ ist eine geschützte Marke – im Shop z. B. „Figuren-Flügel“ nennen.

Aufruf:  python3 3d-druck/src/pb_figuren_fluegel.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, Manifold, OpType

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import _render, check  # noqa: E402

SEG = 96            # Segmente je Vollkreis
OUT = ROOT / "3d-druck/figuren-fluegel"

# ---------------------------------------------------------------- Figur (Nennmaße laut LDraw-Teilen 973, 3626b)
NECK_D = 4.8        # Halszapfen-Ø (Höhe ebenfalls 4.8)
TORSO_HALF = 4.0    # Halsmitte -> Rücken
HEAD_R = 5.2

# ---------------------------------------------------------------- Kragen
HOLES = {"eng": 4.99, "mittel": 5.09, "weit": 5.24}   # Loch-Ø je Passung (auf Wunsch je +0,09)
COLLAR_T = 1.2      # Dicke (hebt den Kopf um dieses Maß an)
COLLAR_R = 4.2
BACK_GAP = 0.3      # Luft zwischen Rücken und Flügel

# ---------------------------------------------------------------- Flügel
T = 2.2             # Dicke Rückenplatte / Deckfedern / Knochen
T_FEATHER = 1.8     # Dicke Schwungfedern
T_SKIN = 1.2        # Dicke Drachenhaut
GROOVE_W, GROOVE_D = 0.5, 0.4

NECK_Z = T + BACK_GAP + TORSO_HALF     # Halsmitte über dem Druckbett


def poly(pts):
    a = np.asarray(pts, float)
    x, y = a.T
    if (x * np.roll(y, -1) - np.roll(x, -1) * y).sum() < 0:      # immer gegen den Uhrzeigersinn
        a = a[::-1]
    return CrossSection([a])


def disc(p, r):
    return CrossSection.circle(r, SEG).translate(tuple(p))


def bone(p, q, r0, r1):
    return CrossSection.batch_hull([disc(p, r0), disc(q, r1)])


def feather(p, ang, length, w):
    """Feder: schmal am Ansatz, breit im letzten Drittel, runde Spitze."""
    a = np.radians(ang)
    d = np.array([np.cos(a), np.sin(a)])
    p = np.asarray(p, float)
    return CrossSection.batch_hull([disc(p, w * .32), disc(p + d * length * .62, w * .5),
                                    disc(p + d * (length - w * .28), w * .28)])


def grooves(feathers):
    """Sichtbare Umrisse übereinanderliegender Federn (spätere liegen oben)."""
    out = CrossSection()
    for i, f in enumerate(feathers):
        band = f.offset(GROOVE_W / 2) - f.offset(-GROOVE_W / 2)
        for g in feathers[i + 1:]:
            band = band - g
        out = out + band
    return out


def ext(cs, h, z=0.0):
    return Manifold.extrude(cs, h).translate((0, 0, z))


def along(pts, t):
    pts = np.asarray(pts, float)
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]
    return np.array([np.interp(t * s[-1], s, pts[:, k]) for k in (0, 1)])


def wing_engel():
    arm = [(2, -5), (8, 0.5), (13.5, 8), (17, 13)]
    n = 8
    prim = [feather(along(arm, .12 + .88 * t), -82 + 137 * t ** 1.15, 9.5 + 6 * np.sin(np.pi * (.15 + .6 * t)), 4.6)
            for t in np.linspace(0, 1, n)]
    cov = [feather(along(arm, .1 + .86 * t), -78 + 125 * t, 6.2, 3.8) for t in np.linspace(0, 1, 7)]
    top = CrossSection()
    for p, q, r0, r1 in zip(arm, arm[1:], (2.3, 2.1, 1.8), (2.1, 1.8, 1.5)):
        top = top + bone(p, q, r0, r1)
    P, C = CrossSection.batch_boolean(prim, OpType.Add), CrossSection.batch_boolean(cov, OpType.Add) + top
    m = ext(P, T_FEATHER) + ext(C, T)
    front = ext(grooves(prim) - C, 1, T_FEATHER - GROOVE_D) + ext(grooves(cov + [top]), 1, T - GROOVE_D)
    back = ext(grooves(prim), GROOVE_D + 1, -1)
    return m - front - back


def wing_drache():
    root, elbow, wrist = (2, -5), (9, 5), (15, 15)
    tips = [(25.5, 12.5), (24.5, 0.5), (16.5, -9.5), (7, -13)]
    skin = [root, elbow, wrist]
    ends = tips + [(2, -8)]
    for a, b in zip(ends, ends[1:]):          # nach innen gewölbter Saum
        a, b = np.array(a), np.array(b)
        mid = (a + b) / 2
        c = mid + (np.array([9, 2]) - mid) * .32
        skin += [tuple((1 - t) ** 2 * a + 2 * t * (1 - t) * c + t * t * b) for t in np.linspace(0, 1, 14)]
    bones = bone(root, elbow, 2.0, 1.6) + bone(elbow, wrist, 1.6, 1.3)
    for tip in tips:
        bones = bones + bone(wrist, tip, 1.1, 0.7)
    bones = bones + bone(wrist, (16.5, 19), 1.2, 0.6)      # Kralle
    return ext(poly(skin), T_SKIN) + ext(bones, T)


def blade(p, tip, bow, w):
    """Geschwungene Klinge: Bogen von p zur Spitze, Bauch nach oben. Liefert (Fläche, Grat)."""
    p, tip = np.array(p, float), np.array(tip, float)
    d = tip - p
    c = (p + tip) / 2 + np.array([-d[1], d[0]]) * bow
    t = np.linspace(0, 1, 25)[:, None]
    mid = (1 - t) ** 2 * p + 2 * t * (1 - t) * c + t * t * tip
    t = t[:, 0]
    r = w / 2 * (0.55 + 1.1 * t - 1.25 * t ** 2.2).clip(0.22)
    r = np.maximum(r, 0.6)
    skin = [bone(a, b, u, v) for a, b, u, v in zip(mid, mid[1:], r, r[1:])]
    ridge = [bone(a, b, .45, .45) for a, b in zip(mid[2:-3], mid[3:-3])]
    return CrossSection.batch_boolean(skin, OpType.Add), CrossSection.batch_boolean(ridge, OpType.Add)


def wing_sturm():
    """Eigener Entwurf: fünf sichelförmige Klingen je Seite, breit gespannt."""
    roots = [(3, -1.6), (3.2, -3.0), (3.2, -4.6), (3.0, -6.2), (2.4, -7.4)]
    tips = [(39.4, 12.5), (36.5, 3.2), (30.5, -4.6), (22.5, -10.4), (13.5, -13.6)]
    bows = [.20, .20, .20, .19, .16]
    widths = [6.0, 6.0, 5.8, 5.4, 4.8]
    m = Manifold()
    for i, (r, t, b, w) in enumerate(zip(roots, tips, bows, widths)):
        skin, ridge = blade(r, t, b, w)
        m = m + ext(skin, 1.8 if i % 2 == 0 else 1.4) + ext(ridge, T)
    return m


def arc(a, b, bow, n=22):
    """Quadratischer Bogen von a nach b, seitlich um bow*Länge ausgebaucht."""
    a, b = np.array(a, float), np.array(b, float)
    d = b - a
    c = (a + b) / 2 + np.array([-d[1], d[0]]) * bow
    t = np.linspace(0, 1, n)[:, None]
    return (1 - t) ** 2 * a + 2 * t * (1 - t) * c + t * t * b


def tube(pts, r0, r1):
    r = np.linspace(r0, r1, len(pts))
    return CrossSection.batch_boolean([bone(a, b, u, v) for a, b, u, v in zip(pts, pts[1:], r, r[1:])], OpType.Add)


def wing_schwinge():
    """Eigener Entwurf „Drachenschwingen“: kurze, hohe Flügel mit Armknochen, Ellbogen, Daumenkralle,
    vier gebogenen Fingern und tief gebogtem Saum."""
    root, elbow, wrist = (1.5, -2.5), (9.5, 4.0), (16.5, 14.5)
    tips = [(33.5, 9.0), (31.0, -4.5), (22.5, -13.5), (11.5, -16.5)]
    bows = [.20, .17, .10, -.02]
    end = (0, -9.5)
    upper, fore = arc(root, elbow, -.10), arc(elbow, wrist, .10)
    fingers = [arc(wrist, t, b) for t, b in zip(tips, bows)]
    edge = [upper, fore, fingers[0]]
    pts = tips + [end]
    for a, b, h in zip(pts, pts[1:], (-.24, -.24, -.24, -.20)):       # Bögen zwischen den Fingerspitzen
        edge.append(arc(a, b, h))
    outline = np.vstack(edge + [np.array([(0, -2.5)])])
    keep = np.r_[True, np.linalg.norm(np.diff(outline, axis=0), axis=1) > 1e-6]
    skin = poly(outline[keep])
    bones = tube(upper, 2.0, 1.6) + tube(fore, 1.7, 1.4) + disc(elbow, 1.9) + disc(wrist, 1.8)
    for f in fingers:
        bones = bones + tube(f, 1.15, 0.65)
    bones = bones + tube(arc(wrist, (14.2, 20.0), -.18), 1.3, 0.6)     # Daumenkralle
    return ext(skin, T_SKIN + .2) + ext(bones, T)


def collar(hole):
    """Rückenplatte + Kragen. Kragen liegt in der X-Z-Ebene (Dicke entlang Y)."""
    plate = CrossSection.square((7.0, 9.2)).translate((-3.5, -8.0)).offset(-1).offset(1)
    plate = plate ^ CrossSection.square((20, 30)).translate((-10, -30 + COLLAR_T))
    # 2D in (x, z)
    c = disc((0, NECK_Z), COLLAR_R) + CrossSection.square((2 * COLLAR_R, NECK_Z)).translate((-COLLAR_R, 0))
    c = c - disc((0, NECK_Z), hole / 2)
    # (x, z) + Extrusion nach -Y -> auf Y 0..COLLAR_T schieben
    k = Manifold.extrude(c, COLLAR_T).rotate((90, 0, 0)).translate((0, COLLAR_T, 0))
    return ext(plate, T) + k


WINGS = {"engel": wing_engel, "drache": wing_drache, "sturm": wing_sturm, "schwinge": wing_schwinge}


def build(kind, hole):
    w = WINGS[kind]()
    m = w + w.mirror((1, 0, 0)) + collar(hole)
    # Kopfbereich über dem Kragen freihalten (Haare/Helme)
    return m - Manifold.cube((13, 30, 30)).translate((-6.5, COLLAR_T, -1))


def figure():
    """Vereinfachte Figur zur Kollisionsprüfung/Ansicht, in Druck-Koordinaten."""
    def cyl(r, h, y):
        return Manifold.cylinder(h, r, r, SEG).rotate((-90, 0, 0)).translate((0, y, NECK_Z))
    d = TORSO_HALF
    torso = Manifold.extrude(poly([(-7.8, -12.8), (7.8, -12.8), (4.8, 0), (-4.8, 0)]), 2 * d).translate((0, 0, NECK_Z - d))
    arm = Manifold.batch_hull([Manifold.sphere(2.3, 48).translate((7.6, -2.8, NECK_Z)),
                               Manifold.sphere(2.0, 48).translate((9.6, -9.5, NECK_Z + 3))])
    legs = Manifold.cube((15.8, 12, 2 * d)).translate((-7.9, -24.9, NECK_Z - d))
    head = cyl(HEAD_R, 8.6, COLLAR_T) + cyl(2.4, 1.8, COLLAR_T + 8.5)
    return {"koerper": torso + arm + arm.mirror((1, 0, 0)), "beine": legs, "kopf": head, "hals": cyl(NECK_D / 2, 4, -.05)}


def mesh(m):
    g = m.to_mesh()
    return trimesh.Trimesh(g.vert_properties[:, :3], g.tri_verts, process=False)


def views(m, path):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    fig = {k: mesh(v) for k, v in figure().items()}
    scene = {"fluegel": mesh(m), **fig}
    R = trimesh.transformations.rotation_matrix(np.pi / 2, [1, 0, 0])   # Figur aufrecht, vorne = -Y
    for s in scene.values():
        s.apply_transform(R)
    col = {"fluegel": next(c for k, c in {"engel": "#f4f4f4", "drache": "#8a1f1f", "sturm": "#3f7fb5", "schwinge": "#1f8a5b"}.items() if k in Path(path).name), "koerper": "#2a6fd6", "beine": "#33415c",
           "kopf": "#f2c230", "hals": "#f2c230"}
    f, ax = plt.subplots(1, 4, figsize=(20, 5.4), facecolor="#b9c4cc")
    shots = [({"fluegel": mesh(m)}, 40, -60, "Druckausrichtung"), (scene, 12, -65, "vorne"),
             (scene, 12, 65, "hinten"), (scene, 5, 0, "Seite")]
    for a, (s, e, z, t) in zip(ax, shots):
        im = _render(s, col, 900, e, z)
        im[(im == 1).all(-1)] = (.725, .769, .8)
        a.imshow(im); a.set_title(t); a.axis("off")
    f.tight_layout(); f.savefig(path, dpi=90); plt.close(f)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    bad = []
    for kind in WINGS:
        for fit, hole in HOLES.items():
            m = build(kind, hole)
            assert len(m.decompose()) == 1, f"{kind}: nicht zusammenhängend"
            ms = mesh(m)
            name = f"figuren-fluegel_{kind}_{ms.extents[0]:.0f}mm_{fit}"
            bad += check(ms, name)
            ms.export(OUT / f"{name}.stl")
        for k, v in figure().items():
            print(f"   Kollision {k}: {(m ^ v).volume():.3f} mm³")
        views(m, OUT / f"figuren-fluegel_{kind}_vorschau.png")
    # Passungsproben: nur Rückenplatte + Kragen
    for i, (fit, hole) in enumerate(HOLES.items()):
        ms = mesh(collar(hole))
        bad += check(ms, f"probe {fit}")
        ms.export(OUT / f"figuren-fluegel_passprobe_{fit}.stl")
    if bad:
        sys.exit("PROBLEME: " + "; ".join(bad))


if __name__ == "__main__":
    main()
