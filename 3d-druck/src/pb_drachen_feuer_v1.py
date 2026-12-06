"""Feuer + Printer-Brothers-Logo für einen feuerspeienden Drachen (z. B. „Mystic Dragon“ von DElex3D).

Der Drache selbst ist NICHT im Repo (fremde Lizenz, Repo ist öffentlich). Das Skript nimmt die
heruntergeladene 3MF des Drachens, skaliert ihn und baut davor:
  - einen Feuerstrahl aus dem Maul, der schräg nach unten in einen Flammenkranz fließt,
  - eine aufrechte Logo-Plakette (PB-Icon), umrahmt von Flammen, auf einer Glut-Fläche.

Ausgabe:
  3d-druck/drachen-feuer/pb-drachen-feuer_<H>mm_{feuer,schild,gruen,weiss}.stl   (eigene Teile, im Repo)
  <ausgabe>/pb-drachen-feuer_<H>mm.3mf  (Drache + alle Teile, ein Objekt mit 5 Teilen, Farben zugewiesen)
  <ausgabe>/pb-drachen-feuer_<H>mm_drache.stl / _einfarbig.stl / _vorschau.png

Erste Version (Strahl schräg nach unten, Logo-Plakette). Neuere Variante: pb_drachen_feuer.py
Aufruf:  python3 3d-druck/src/pb_drachen_feuer_v1.py <drache.3mf> <ausgabe-ordner>
"""
import re
import sys
import zipfile
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, JoinType, Manifold, OpType, set_circular_segments

ROOT = Path(__file__).resolve().parents[2]
OUT_REPO = ROOT / "3d-druck/drachen-feuer"

# ---------------------------------------------------------------- Parameter
HEIGHT = 120.0        # Höhe des Drachens (Original-Profil: 80 mm -> Logo wäre zu klein für 0,4-mm-Düse)
MOUTH_RAW = (-19.0, -39.5, 30.5)   # Maul im Original-Mesh (leicht im Maul, damit der Strahl überlappt)
PLATE = 50.0          # Kantenlänge Logo-Plakette (Streifen-Lücken im PB = 0,5 mm)
PLATE_T = 4.0         # Plattendicke
RELIEF = 0.8          # Logo-Relief vorne (4 Schichten bei Seitenansicht egal, hier Linienbreite)
PLATE_Z0 = 4.0        # Unterkante Plakette (steckt in der Glut-Fläche)
PLATE_GAP = 30.0      # Abstand Plakette vor der Drachen-Front
SEED = 4
set_circular_segments(20)
rng = np.random.default_rng(SEED)


# ---------------------------------------------------------------- Drache laden
def load_dragon(path):
    with zipfile.ZipFile(path) as z:
        name = next(n for n in z.namelist() if n.startswith("3D/Objects/") and n.endswith(".model"))
        txt = z.read(name).decode()
    v = np.array(re.findall(r'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"', txt), dtype=float)
    f = np.array(re.findall(r'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"', txt), dtype=np.int64)
    s = HEIGHT / (v[:, 2].max() - v[:, 2].min())
    zmin = v[:, 2].min()
    to_final = lambda p: np.array([p[0] * s, p[1] * s, (p[2] - zmin) * s])
    v2 = np.column_stack([v[:, 0] * s, v[:, 1] * s, (v[:, 2] - zmin) * s])
    return trimesh.Trimesh(v2, f, process=False), to_final


# ---------------------------------------------------------------- Flammen-Bausteine
def chain(points, radii):
    """Glatter Schlauch: Hülle je zweier aufeinanderfolgender Kugeln."""
    balls = [Manifold.sphere(r).translate(tuple(p)) for p, r in zip(points, radii)]
    parts = [Manifold.batch_hull([a, b]) for a, b in zip(balls[:-1], balls[1:])]
    return Manifold.batch_boolean(parts, OpType.Add)


def tongue(base, height, lean=(0.0, 0.0), r0=3.0, sway=2.0, phase=0.0, n=10, r_tip=0.45, fork=True):
    t = np.linspace(0, 1, n)
    pts = np.column_stack([
        base[0] + lean[0] * t ** 1.6 + sway * np.sin(np.pi * 1.4 * t + phase) * t,
        base[1] + lean[1] * t ** 1.6 + 0.5 * sway * np.cos(np.pi * 1.2 * t + phase) * t,
        base[2] + height * t,
    ])
    radii = r0 * (1 + 0.45 * np.sin(np.pi * np.clip(t * 1.6, 0, 1))) * (1 - t) ** 1.25 + r_tip
    m = chain(pts, radii)
    if fork and height > 12:
        # Nebenzunge: zweigt bei ~45 % ab, kürzer, lehnt nach außen (max. ~35° -> stützenfrei)
        k = int(n * rng.uniform(.38, .55))
        side = 1 if rng.random() < .5 else -1
        m = m + tongue(tuple(pts[k] - [0, 0, radii[k] * 0.5]), height * rng.uniform(.35, .55),
                       lean=(side * height * 0.22, rng.uniform(-1, 1)), r0=radii[k] * 0.7,
                       sway=sway * 0.6, phase=phase + 2, n=max(6, n // 2), fork=False)
    return m


def bezier(p0, p1, p2, p3, n):
    t = np.linspace(0, 1, n)[:, None]
    return (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3 * p3


# ---------------------------------------------------------------- Logo-Plakette
def load_icon(size):
    s = (ROOT / "public/brand/pb-icon.svg").read_text()
    sc = size / 256.0
    groups = {}
    for fill, d in re.findall(r'<path fill="(#[0-9A-Fa-f]{6})" d="([^"]+)"', s):
        polys = []
        for sub in re.split(r"[Zz]", d):
            pts = re.findall(r"(-?[\d.]+),(-?[\d.]+)", sub)
            if len(pts) >= 3:
                polys.append([((float(x) - 128) * sc, (128 - float(y)) * sc) for x, y in pts])
        groups[fill.upper()] = CrossSection(polys)
    plate = CrossSection.square((size, size), center=True).offset(-58 * sc, JoinType.Miter).offset(58 * sc, JoinType.Round)
    return plate, groups["#39FF14"], groups["#EDEDED"]


def to_upright(m, cx, y_front, z0):
    """2D (u,v) -> Ebene x/z, Extrusion zeigt nach -y (Logo schaut nach vorne)."""
    return m.rotate((90, 0, 0)).translate((cx, y_front, z0))


def build(dragon, to_final):
    bmin, bmax = dragon.bounds
    M = to_final(MOUTH_RAW)
    cx = M[0]
    y_back = bmin[1] - PLATE_GAP + PLATE_T          # Rückseite Plakette
    y_front = y_back - PLATE_T
    zc = PLATE_Z0 + PLATE / 2

    # Plakette + Logo
    plate2d, green2d, white2d = load_icon(PLATE)
    v0 = PLATE / 2
    schild = to_upright(Manifold.extrude(plate2d.translate((0, v0)), PLATE_T + 0.05), cx, y_back, PLATE_Z0)
    gruen = to_upright(Manifold.extrude(green2d.translate((0, v0)), RELIEF).translate((0, 0, PLATE_T)), cx, y_back, PLATE_Z0)
    weiss = to_upright(Manifold.extrude(white2d.translate((0, v0)), RELIEF).translate((0, 0, PLATE_T)), cx, y_back, PLATE_Z0)

    fire = []
    # Glut-Fläche (flache Unterseite z=0)
    pool = CrossSection.circle(1.0).scale((PLATE * 0.78, 20.0)).translate((cx, y_back + 2))
    fire.append(Manifold.extrude(pool, 2.4))
    for _ in range(26):
        a = rng.uniform(0, 2 * np.pi)
        p = (cx + np.cos(a) * PLATE * 0.6 * rng.uniform(.5, 1), y_back + 2 + np.sin(a) * 15 * rng.uniform(.5, 1), 1.2)
        fire.append(Manifold.sphere(rng.uniform(3, 5.5)).scale((1.4, 1.0, 0.55)).translate(p))
    fire = [Manifold.batch_boolean(fire, OpType.Add)
            .__xor__(Manifold.cube((400, 400, 200)).translate((-200, -200, 0)))]

    # Feuerstrahl aus dem Maul -> hinter die Plakette (steil nach unten, druckbar mit Baumstützen)
    L = np.array([cx, y_back + 7.0, zc + PLATE * 0.28])
    path = bezier(M, M + np.array([0, -14, -3]), L + np.array([0, 6, 22]), L, 18)
    rad = np.linspace(2.4, 9.5, len(path)) + 0.8 * np.sin(np.linspace(0, 9, len(path)))
    fire.append(chain(path, rad))
    # Flammen, die vom Strahl nach oben/vorne züngeln
    for i in range(4, 17, 1):
        p = path[i]; r = rad[i]
        side = 1 if i % 2 else -1
        fire.append(tongue((p[0] + side * r * 0.5, p[1] - r * 0.2, p[2]), rng.uniform(6, 11) * (0.6 + i / 18),
                           lean=(side * rng.uniform(3, 6), -rng.uniform(1, 4)), r0=r * 0.5,
                           sway=rng.uniform(1, 2.2), phase=rng.uniform(0, 6), fork=False))

    # Flammenkranz hinter und neben der Plakette (Logo bleibt frei)
    hw = PLATE / 2
    for k in range(13):
        u = -1.15 + 2.3 * k / 12                       # -1.15 .. 1.15 über die Breite
        x = cx + u * hw
        edge = abs(u) > 0.85
        y = y_back + (rng.uniform(2.5, 6) if not edge else rng.uniform(-2, 3))
        top = PLATE_Z0 + PLATE + rng.uniform(4, 18) - (abs(u) ** 2) * 14
        if edge:
            top = PLATE_Z0 + PLATE * rng.uniform(.55, .95)
        lean_x = np.sign(u) * rng.uniform(2, 9) * abs(u)
        fire.append(tongue((x, y, 1.0), top, lean=(lean_x, rng.uniform(-2, 3)), r0=rng.uniform(4.5, 6.5),
                           sway=rng.uniform(2.0, 3.5), phase=rng.uniform(0, 6), n=14))
    # kleine Seitenflammen außen
    for side in (-1, 1):
        for j in range(3):
            x = cx + side * (hw + 3 + j * 4)
            fire.append(tongue((x, y_back + rng.uniform(-6, 3), 1.0), rng.uniform(14, 30) - j * 5,
                               lean=(side * rng.uniform(3, 7), 0), r0=rng.uniform(3.2, 4.5),
                               sway=rng.uniform(1, 2), phase=rng.uniform(0, 6)))
    # niedrige Flammen vor der Plakette (unter den Logo-Linien)
    logo_bottom = PLATE_Z0 + PLATE * 45 / 256 + 0.5
    for k in range(7):
        x = cx + (-0.9 + 1.8 * k / 6) * hw
        h = rng.uniform(5, logo_bottom - 1.5) if abs(k - 3) > 1 else rng.uniform(4, 6.5)
        fire.append(tongue((x, y_front - rng.uniform(1.5, 3.5), 1.0), h, lean=(rng.uniform(-2, 2), 1.0),
                           r0=rng.uniform(2.8, 3.6), sway=rng.uniform(.8, 1.5), phase=rng.uniform(0, 6), n=8, fork=False))

    feuer = Manifold.batch_boolean(fire, OpType.Add)
    # Feuer darf das Schild nicht überdecken (Teile dürfen sich in Bambu nicht überlappen)
    feuer = (feuer ^ Manifold.cube((400, 400, 300)).translate((-200, -200, 0))) - schild - gruen - weiss
    return {"feuer": feuer, "schild": schild, "gruen": gruen, "weiss": weiss}


# ---------------------------------------------------------------- Export
def mesh_of(m):
    g = m.to_mesh()
    return trimesh.Trimesh(np.asarray(g.vert_properties)[:, :3], np.asarray(g.tri_verts), process=False)


def model_xml(objs):
    out = ['<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="en-US" '
           'xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">\n <resources>']
    for oid, mesh in objs:
        out.append(f'  <object id="{oid}" type="model"><mesh><vertices>')
        out.append("\n".join(f'<vertex x="{x:.4f}" y="{y:.4f}" z="{z:.4f}"/>' for x, y, z in mesh.vertices))
        out.append('</vertices><triangles>')
        out.append("\n".join(f'<triangle v1="{a}" v2="{b}" v3="{c}"/>' for a, b, c in mesh.faces))
        out.append('</triangles></mesh></object>')
    return "\n".join(out)


def write_3mf(path, parts, name):
    """parts: list of (name, mesh, extruder). Ein Objekt mit mehreren Teilen (Bambu Studio)."""
    shift = np.array([90.0, 90.0, 0.0])
    allv = np.vstack([m.vertices for _, m, _ in parts])
    c = (allv.min(0) + allv.max(0)) / 2
    off = shift - np.array([c[0], c[1], 0])
    objs = [(i + 1, trimesh.Trimesh(m.vertices + off, m.faces, process=False)) for i, (_, m, _) in enumerate(parts)]
    oid = len(parts) + 1
    main = ['<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="en-US" '
            'xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" '
            'xmlns:p="http://schemas.microsoft.com/3dmanufacturing/production/2015/06" requiredextensions="p" '
            'xmlns:BambuStudio="http://schemas.bambulab.com/package/2021">',
            ' <metadata name="Application">BambuStudio-02.07.01.62</metadata>',
            ' <metadata name="BambuStudio:3mfVersion">1</metadata>',
            f' <metadata name="Title">{name}</metadata>', ' <resources>',
            f'  <object id="{oid}" type="model"><components>']
    for i, _ in objs:
        main.append(f'   <component p:path="/3D/Objects/object_1.model" objectid="{i}" transform="1 0 0 0 1 0 0 0 1 0 0 0"/>')
    main += ['  </components></object>', ' </resources>',
             f' <build><item objectid="{oid}" transform="1 0 0 0 1 0 0 0 1 0 0 0" printable="1"/></build>', '</model>']
    cfg = ['<?xml version="1.0" encoding="UTF-8"?>\n<config>', f'  <object id="{oid}">',
           f'    <metadata key="name" value="{name}"/>', '    <metadata key="extruder" value="1"/>']
    for (i, _), (pname, _, ext) in zip(objs, parts):
        cfg += [f'    <part id="{i}" subtype="normal_part">', f'      <metadata key="name" value="{pname}"/>',
                '      <metadata key="matrix" value="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1"/>',
                f'      <metadata key="extruder" value="{ext}"/>', '    </part>']
    cfg += ['  </object>', '</config>']
    ct = ('<?xml version="1.0" encoding="UTF-8"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
          '<Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>'
          '<Default Extension="png" ContentType="image/png"/></Types>')
    rels = ('<?xml version="1.0" encoding="UTF-8"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
            '<Relationship Target="/3D/3dmodel.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')
    mrels = ('<?xml version="1.0" encoding="UTF-8"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
             '<Relationship Target="/3D/Objects/object_1.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", ct)
        z.writestr("_rels/.rels", rels)
        z.writestr("3D/3dmodel.model", "\n".join(main))
        z.writestr("3D/_rels/3dmodel.model.rels", mrels)
        z.writestr("3D/Objects/object_1.model", model_xml(objs) + "\n </resources>\n <build/>\n</model>")
        z.writestr("Metadata/model_settings.config", "\n".join(cfg))


def main():
    src, outdir = Path(sys.argv[1]), Path(sys.argv[2])
    outdir.mkdir(parents=True, exist_ok=True)
    OUT_REPO.mkdir(parents=True, exist_ok=True)
    dragon, to_final = load_dragon(src)
    parts = build(dragon, to_final)
    base = f"pb-drachen-feuer_{HEIGHT:.0f}mm"
    meshes = {k: mesh_of(v) for k, v in parts.items()}
    for k, m in meshes.items():
        m.export(OUT_REPO / f"{base}_{k}.stl")
        print(f"{k:7s} vol={m.volume/1000:6.1f} cm³ dicht={m.is_watertight} bbox={np.round(m.bounds,1).tolist()}")
    dragon.export(outdir / f"{base}_drache.stl")
    trimesh.util.concatenate([dragon] + list(meshes.values())).export(outdir / f"{base}_einfarbig.stl")
    write_3mf(outdir / f"{base}.3mf",
              [("Drache", dragon, 1), ("Feuer", meshes["feuer"], 2), ("Logo-Schild", meshes["schild"], 1),
               ("Logo gruen", meshes["gruen"], 3), ("Logo weiss", meshes["weiss"], 4)],
              "PB Drache mit Feuer")
    allm = [dragon] + list(meshes.values())
    lo = np.min([m.bounds[0] for m in allm], 0); hi = np.max([m.bounds[1] for m in allm], 0)
    print("Gesamtmaße (mm):", np.round(hi - lo, 1))


if __name__ == "__main__":
    main()
