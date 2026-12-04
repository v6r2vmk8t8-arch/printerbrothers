"""Feuer + Printer-Brothers-Logo für einen feuerspeienden Drachen (z. B. „Mystic Dragon“ von DElex3D).

Der Drache selbst ist NICHT im Repo (fremde Lizenz, Repo ist öffentlich). Das Skript nimmt die
heruntergeladene 3MF des Drachens, skaliert ihn und baut wie im Plakat-Motiv eine Feuer-Platte:
  Feuerkegel aus dem Maul -> Feuerball mit lodernden Zungen, darin das komplette Logo
  (Icon + PRINTER + BROTHERS). Die Platte wird FLACH gedruckt (Logo oben, Farbwechsel nur in den
  obersten Schichten) und mit einer Steckzunge in einen Sockel gestellt; die Spitze berührt das Maul.

Ausgabe:
  3d-druck/drachen-feuer/pb-drachen-feuer_<H>mm_{feuer,schwarz,gruen,weiss,sockel}.stl  (eigene Teile, im Repo)
  <ausgabe>/pb-drachen-feuer_<H>mm_1-drache.3mf   Drache, einfarbig
  <ausgabe>/pb-drachen-feuer_<H>mm_2-feuer.3mf    Feuer (4 Farben, liegend) + Sockel
  <ausgabe>/montiert_*.stl                        aufgebaute Lage neben dem Drachen (Vorschau)

Aufruf:  python3 3d-druck/src/pb_drachen_feuer.py <drache.3mf> <ausgabe-ordner>
"""
import re
import sys
import zipfile
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, FillRule, JoinType, Manifold, OpType, set_circular_segments

ROOT = Path(__file__).resolve().parents[2]
OUT_REPO = ROOT / "3d-druck/drachen-feuer"

# ---------------------------------------------------------------- Parameter
HEIGHT = 100.0        # Höhe des Drachens
MOUTH_RAW = (-19.0, -39.5, 30.5)   # Maul im Original-Mesh (leicht im Maul, damit der Strahl überlappt)
BALL_U = 64.0         # Abstand Maul -> Feuerball-Mitte (waagrecht)
BALL_V = 50.0         # Höhe der Feuerball-Mitte = Logo-Mitte
BALL_RU = 40.0        # Feuerball-Radien
BALL_RV = 36.0
LOGO_W = 56.0         # Breite des Logos (527 x 425 Seitenverhältnis)
THICK = 8.0           # Dicke der Feuer-Platte (flach gedruckt)
RELIEF = 0.8          # Logo erhaben (4 Schichten)
STREAK = 1.0          # Flammen-Relief je Ebene
COL_OFF = -6.0        # Flammensäule relativ zur Feuerball-Mitte
COL_W = 26.0
BASE_H = 6.0          # Sockelhöhe = Unterkante Feuer
SLOT_FLOOR = 2.0      # Schlitzboden im Sockel
TAB_L = 24.0          # Steckzunge
SOCK_L, SOCK_W = 64.0, 30.0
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


# ---------------------------------------------------------------- Logo (Icon + PRINTER + BROTHERS)
def _flatten(d, tx=0.0, ty=0.0, qseg=6):
    """SVG-Pfad mit absoluten M/L/H/V/Q/Z -> Polygone."""
    toks = re.findall(r"[MLHVQZ]|-?\d+(?:\.\d+)?(?:e-?\d+)?", d)
    polys, cur, i, x, y, cmd = [], [], 0, 0.0, 0.0, None
    num = lambda k: float(toks[k])
    while i < len(toks):
        if toks[i].isalpha():
            cmd = toks[i]; i += 1
            if cmd == "Z":
                if len(cur) >= 3: polys.append(cur)
                cur = []
                continue
        if cmd == "M":
            if len(cur) >= 3: polys.append(cur)
            x, y = num(i), num(i + 1); i += 2; cur = [(x, y)]; cmd = "L"
        elif cmd == "L":
            x, y = num(i), num(i + 1); i += 2; cur.append((x, y))
        elif cmd == "H":
            x = num(i); i += 1; cur.append((x, y))
        elif cmd == "V":
            y = num(i); i += 1; cur.append((x, y))
        elif cmd == "Q":
            qx, qy, ex, ey = num(i), num(i + 1), num(i + 2), num(i + 3); i += 4
            for k in range(1, qseg + 1):
                t = k / qseg
                cur.append(((1-t)**2*x + 2*(1-t)*t*qx + t*t*ex, (1-t)**2*y + 2*(1-t)*t*qy + t*t*ey))
            x, y = ex, ey
        else:
            raise ValueError(cmd)
    if len(cur) >= 3: polys.append(cur)
    return [[(px + tx, py + ty) for px, py in poly] for poly in polys]


def load_stacked(width):
    """Gestapeltes Logo (527 x 425) -> 2D-Flächen in mm, Mitte = (0,0), v nach oben."""
    s = (ROOT / "public/brand/pb-logo-stacked-dark-bg.svg").read_text()
    k = width / 527.0
    ic_s, ic_tx, ic_ty = 0.859375, 153.45, 14.0
    def to2d(polys):
        return CrossSection([[((px - 263.5) * k, (212.5 - py) * k) for px, py in pl] for pl in polys], FillRule.EvenOdd)
    icon = re.search(r'<g transform="translate\(153[^>]*>(.*?)</g>', s, re.S).group(1)
    grp = {}
    for fill, d in re.findall(r'<path fill="(#[0-9A-Fa-f]{6})" d="([^"]+)"', icon):
        grp[fill.upper()] = to2d([[(ic_tx + ic_s * px, ic_ty + ic_s * py) for px, py in pl] for pl in _flatten(d)])
    text = re.search(r'<g transform="translate\(14\.00,278\)">(.*?)</g>', s, re.S).group(1)
    tw = tg = None
    for fill, ty, d in re.findall(r'<path fill="(#[0-9A-Fa-f]{6})" transform="translate\(0,([\d.]+)\)" d="([^"]+)"', text):
        cs = to2d(_flatten(d, 14.0, 278.0 + float(ty)))
        if fill.upper() == "#FFFFFF": tw = cs
        else: tg = cs
    # PB-Streifen: Lücken (~0,25 mm) sind für die 0,4-mm-Düse zu schmal -> Buchstaben geschlossen
    pb = grp["#39FF14"].offset(0.22, JoinType.Miter).offset(-0.22, JoinType.Miter)
    nozzle = grp["#EDEDED"]
    side = 256 * ic_s * k
    c = ((ic_tx + 128 * ic_s - 263.5) * k, (212.5 - (ic_ty + 128 * ic_s)) * k)
    r = 58 * ic_s * k
    sq = CrossSection.square((side, side), center=True).offset(-r, JoinType.Miter).offset(r, JoinType.Round).translate(c)
    black = sq - pb - nozzle
    return {"schwarz": black, "gruen": pb + tg, "weiss": nozzle + tw}


def flame2d(base, direction, length, width, curve=0.0, n=14):
    """2D-Flammenzunge (Tropfenform mit gebogener Spitze)."""
    d = np.array(direction, float); d /= np.linalg.norm(d)
    nrm = np.array([-d[1], d[0]])
    s = np.linspace(0, 1, n)
    c = np.array(base)[None] + d[None] * length * s[:, None] + nrm[None] * (curve * length * s ** 2)[:, None]
    w = width * np.minimum(1, s * 3.5 + 0.25) * (1 - s) ** 0.85 + 0.35 * (s < 1)
    tang = np.gradient(c, axis=0); tang /= np.linalg.norm(tang, axis=1)[:, None]
    nn = np.column_stack([-tang[:, 1], tang[:, 0]])
    poly = np.vstack([c + nn * w[:, None], (c - nn * w[:, None])[::-1]])
    return CrossSection([poly.tolist()], FillRule.NonZero).offset(0.01, JoinType.Round)


def plate_up(cs, h, z0=0.0):
    """2D-Ansicht (u nach rechts, v nach oben) -> flach liegend, Ansichtsseite oben (Druckkoordinaten)."""
    return Manifold.extrude(cs.rotate(-90), h).translate((0, 0, z0))


def build_fire(M):
    """Feuer-Platte in Ansichts-Koordinaten u = -y (Strahlrichtung nach rechts), v = z; flach gedruckt."""
    u0, v0 = -(M[1] - 1.5), M[2]                     # Spitze am Maul
    uc, vc = u0 + BALL_U, BALL_V                      # Feuerball-Mitte = Logo-Mitte
    tip = CrossSection.circle(2.6).translate((u0, v0))
    ball = CrossSection.circle(1.0, 96).scale((BALL_RU, BALL_RV)).translate((uc, vc))
    cone = CrossSection.batch_hull([tip, ball])
    parts2d = [cone]
    # Flammenzungen rund um Kegel und Feuerball: lodern nach oben und wehen in Strahlrichtung
    for ang in np.linspace(-75, 200, 21):
        a = np.radians(ang)
        bx, by = uc + BALL_RU * 0.88 * np.cos(a), vc + BALL_RV * 0.88 * np.sin(a)
        dirv = np.array([np.cos(a), np.sin(a)]) * 0.7 + np.array([0.6, 0.55 if ang > -5 else 0.0])
        parts2d.append(flame2d((bx, by), dirv, rng.uniform(16, 30), rng.uniform(5, 8.5), curve=rng.uniform(-.45, .1)))
    for k in range(9):                                # obere Kante des Kegels
        f = (k + 0.5) / 9
        bx = u0 + f * (uc - u0)
        by = v0 + f * (vc + BALL_RV * 0.9 - v0) - 2
        parts2d.append(flame2d((bx, by), (0.9, 1), rng.uniform(9, 18) * (0.5 + f), rng.uniform(3, 6) * (0.5 + f),
                               curve=rng.uniform(-.4, .1)))
    for k in range(6):                                # untere Kante des Kegels (weht nach hinten-unten)
        f = (k + 0.5) / 6
        bx = u0 + f * (uc - BALL_RU * 0.5 - u0)
        by = v0 + f * (vc - BALL_RV * 0.75 - v0) + 2
        parts2d.append(flame2d((bx, by), (0.7, -0.9), rng.uniform(8, 15) * (0.5 + f), rng.uniform(2.5, 4.5) * (0.5 + f),
                               curve=rng.uniform(-.1, .4)))
    # Flammensäule vom Boden in den Feuerball (trägt das Ganze im Sockel)
    col_u = uc + COL_OFF
    for k in range(7):
        du = (k - 3) * COL_W / 7
        parts2d.append(flame2d((col_u + du, BASE_H - 1), (rng.uniform(-.25, .25), 1), vc - BASE_H + rng.uniform(-6, 10),
                               rng.uniform(4.5, 6.5), curve=rng.uniform(-.3, .3)))
    parts2d.append(CrossSection.square((COL_W + 6, 8)).translate((col_u - (COL_W + 6) / 2, BASE_H - 0.5)))
    outline = CrossSection.batch_boolean(parts2d, OpType.Add).offset(-0.6, JoinType.Round).offset(0.6, JoinType.Round)
    outline = outline - CrossSection.square((400, 400)).translate((-100, -400 + BASE_H))      # Boden glatt
    tab = CrossSection.square((TAB_L, BASE_H - SLOT_FLOOR + 0.01)).translate((col_u - TAB_L / 2, SLOT_FLOOR))

    logo = {k: v.translate((uc, vc)) for k, v in load_stacked(LOGO_W).items()}
    logo_all = logo["schwarz"] + logo["gruen"] + logo["weiss"]
    keep = logo_all.offset(2.5, JoinType.Round)

    # Körper mit abgerundeter Oberkante (Stufen), Unterseite flach auf der Platte
    body = plate_up(tab, THICK - 2.0, 1.0)
    for inset, h in [(0.0, THICK - 1.8), (0.9, THICK - 0.8), (1.8, THICK)]:
        body = body + plate_up(outline.offset(-inset, JoinType.Round), h)
    # Flammen-Relief oben (zwei Ebenen) – nicht auf dem Logo
    inner = outline.offset(-3.0, JoinType.Round)
    def layer(count, lmin, lmax, wmin, wmax):
        sts = []
        for _ in range(count):
            u = rng.uniform(u0 + 8, uc + BALL_RU * 1.1)
            v = rng.uniform(BASE_H + 6, vc + BALL_RV * 1.1)
            sts.append(flame2d((u, v), (1, rng.uniform(0.15, 0.9)), rng.uniform(lmin, lmax), rng.uniform(wmin, wmax),
                               curve=rng.uniform(-.45, .3), n=12))
        return (CrossSection.batch_boolean(sts, OpType.Add) ^ inner) - keep
    st1 = layer(46, 14, 30, 2.4, 4.4)
    st2 = layer(50, 7, 16, 1.1, 2.0) ^ st1.offset(-0.8, JoinType.Round)
    feuer = body + plate_up(st1, STREAK, THICK - 0.05) + plate_up(st2, STREAK, THICK + STREAK - 0.1)
    # Logo: schwarzes Icon-Feld + grün/weiß, erhaben auf der Oberseite
    parts = {"feuer": feuer}
    for col, cs in logo.items():
        parts[col] = plate_up(cs, RELIEF, THICK - 0.05)
    parts["feuer"] = parts["feuer"] - parts["schwarz"] - parts["gruen"] - parts["weiss"]
    # Sockel mit Schlitz
    sock_cs = CrossSection.circle(1.0, 64).scale((SOCK_L / 2, SOCK_W / 2))
    sockel = Manifold.extrude(sock_cs, BASE_H).translate((0, 0, 0))
    sockel = sockel - Manifold.cube((TAB_L + 0.5, THICK - 2.0 + 0.5, BASE_H)).translate(
        (-(TAB_L + 0.5) / 2, -(THICK - 2.0 + 0.5) / 2, SLOT_FLOOR))
    geo = {"u0": u0, "col_u": col_u}
    return parts, sockel, geo


def to_assembled(m, M, x_front):
    """Druckkoordinaten -> aufgestellt neben dem Drachen. Druck (x_p, y_p, z_p) = (v, -u, Höhe über Rückseite)."""
    # u = -y_p, v = x_p ; Welt: y = -u = y_p, z = v = x_p, x = x_front + THICK - z_p  (Ansichtsseite zeigt nach -x)
    return m.transform([[0, 0, -1, x_front + THICK], [0, 1, 0, 0], [1, 0, 0, 0]])


# ---------------------------------------------------------------- Export
def mesh_of(m):
    g = m.to_mesh()
    return trimesh.Trimesh(np.asarray(g.vert_properties)[:, :3], np.asarray(g.tri_verts), process=False)


def write_3mf(path, objects, title):
    """objects: list of (objektname, [(teilname, mesh, extruder)], (x, y) Mitte auf der Platte)."""
    meshes, main_objs, cfg, items = [], [], [], []
    nid = 1
    for oname, parts, (px, py) in objects:
        allv = np.vstack([m.vertices for _, m, _ in parts])
        c = (allv.min(0) + allv.max(0)) / 2
        off = np.array([px - c[0], py - c[1], -allv[:, 2].min()])
        comp_ids = []
        for pname, m, ext in parts:
            meshes.append((nid, trimesh.Trimesh(m.vertices + off, m.faces, process=False), pname, ext))
            comp_ids.append(nid); nid += 1
        main_objs.append((nid, oname, comp_ids)); nid += 1
    out = ['<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="en-US" '
           'xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" '
           'xmlns:p="http://schemas.microsoft.com/3dmanufacturing/production/2015/06" requiredextensions="p" '
           'xmlns:BambuStudio="http://schemas.bambulab.com/package/2021">',
           ' <metadata name="Application">BambuStudio-02.07.01.62</metadata>',
           ' <metadata name="BambuStudio:3mfVersion">1</metadata>',
           f' <metadata name="Title">{title}</metadata>', ' <resources>']
    for oid, oname, comps in main_objs:
        out.append(f'  <object id="{oid}" type="model"><components>')
        out += [f'   <component p:path="/3D/Objects/object_1.model" objectid="{i}" transform="1 0 0 0 1 0 0 0 1 0 0 0"/>' for i in comps]
        out.append('  </components></object>')
    out += [' </resources>', ' <build>']
    out += [f'  <item objectid="{oid}" transform="1 0 0 0 1 0 0 0 1 0 0 0" printable="1"/>' for oid, _, _ in main_objs]
    out += [' </build>', '</model>']
    cfg = ['<?xml version="1.0" encoding="UTF-8"?>\n<config>']
    byid = {i: (pn, e) for i, _, pn, e in meshes}
    for oid, oname, comps in main_objs:
        cfg += [f'  <object id="{oid}">', f'    <metadata key="name" value="{oname}"/>',
                f'    <metadata key="extruder" value="{byid[comps[0]][1]}"/>']
        for i in comps:
            cfg += [f'    <part id="{i}" subtype="normal_part">', f'      <metadata key="name" value="{byid[i][0]}"/>',
                    '      <metadata key="matrix" value="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1"/>',
                    f'      <metadata key="extruder" value="{byid[i][1]}"/>', '    </part>']
        cfg.append('  </object>')
    cfg.append('</config>')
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
        z.writestr("3D/3dmodel.model", "\n".join(out))
        z.writestr("3D/_rels/3dmodel.model.rels", mrels)
        z.writestr("3D/Objects/object_1.model", model_xml([(i, m) for i, m, _, _ in meshes]) + "\n </resources>\n <build/>\n</model>")
        z.writestr("Metadata/model_settings.config", "\n".join(cfg))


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


def main():
    src, outdir = Path(sys.argv[1]), Path(sys.argv[2])
    outdir.mkdir(parents=True, exist_ok=True)
    OUT_REPO.mkdir(parents=True, exist_ok=True)
    dragon, to_final = load_dragon(src)
    M = to_final(MOUTH_RAW)
    parts, sockel, geo = build_fire(M)
    base = f"pb-drachen-feuer_{HEIGHT:.0f}mm"
    meshes = {k: mesh_of(v) for k, v in parts.items()}
    meshes["sockel"] = mesh_of(sockel)
    for k, m in meshes.items():
        m.export(OUT_REPO / f"{base}_{k}.stl")
        print(f"{k:8s} vol={m.volume/1000:6.1f} cm³ dicht={m.is_watertight} maße={np.round(m.extents,1).tolist()}")
    dragon.export(outdir / f"{base}_drache.stl")
    write_3mf(outdir / f"{base}_1-drache.3mf", [("Drache", [("Drache", dragon, 1)], (90, 90))], "PB Drache")
    write_3mf(outdir / f"{base}_2-feuer.3mf",
              [("Feuer mit Logo", [("Feuer", meshes["feuer"], 2), ("Logo schwarz", meshes["schwarz"], 1),
                                   ("Logo gruen", meshes["gruen"], 3), ("Logo weiss", meshes["weiss"], 4)], (90, 74)),
               ("Sockel", [("Sockel", meshes["sockel"], 1)], (90, 162))],
              "PB Feuer mit Logo + Sockel")
    # aufgebaut (nur zur Kontrolle/Vorschau)
    x_front = M[0] - THICK / 2
    asm = {k: mesh_of(to_assembled(v, M, x_front)) for k, v in parts.items()}
    asm["sockel"] = mesh_of(sockel.translate((x_front + THICK / 2 - 0.0, 0, 0)))
    # Sockel unter die Säule: Säule liegt bei y = -col_u
    asm["sockel"] = mesh_of(sockel.rotate((0, 0, 90)).translate((x_front + 1.0 + (THICK - 2.0) / 2, -geo["col_u"], 0)))
    for k, m in asm.items():
        m.export(outdir / f"montiert_{k}.stl")
    print("Feuer flach (Druck):", np.round(meshes["feuer"].extents, 1).tolist(),
          " Spitze am Maul y =", round(float(asm["feuer"].bounds[1][1]), 1), " Maul y =", round(float(M[1]), 1))


if __name__ == "__main__":
    main()
