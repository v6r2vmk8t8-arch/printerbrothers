"""Zigarettenetui „Gertraud“ – Anpassung des Modells „Cig Container v1“.

Vorlage: „Cigarette & Lighter Case - Bic and 8 Smokes locks“ von Jelly Panic
(Remix von pouyabedini, MakerWorld 890634), Lizenz CC BY-NC-SA 4.0 –
nur privat / nicht kommerziell, Namensnennung, Änderungen unter gleicher Lizenz.
Datei: 3d-druck/src/vorlagen/Cig_Container_v1.3mf

Änderungen (nur am vorhandenen Netz, Deckel und Scharnier unverändert):
  1. Zigarettenlöcher 2 mm tiefer (Etui unten um 2 mm gestreckt): Innenlänge
     Lochboden → Deckeldecke 84,5 → 86,5 mm. Vorher hatte eine normale King-Size-
     Zigarette (84 mm) nur 0,5 mm Luft, jetzt 2,5 mm; sie ragt noch 5,8 mm zum Greifen
     heraus. Lochdurchmesser 8,7 mm bleibt (Zigarette Ø 7,8–8,0 mm).
  2. Feuerzeugfach: hat schon BIC-Maxi-Maß (25,5 × 15,0 mm). Zwei flache Klemmrippen
     an den breiten Seiten (Spalt 14,2 mm statt 15,0 mm), damit es nicht herausrutscht
     und sich trotzdem herausziehen lässt.
  3. „Gertraud“ auf der Vorderseite eingraviert (Lobster, 0,6 mm tief).
  4. Fangnase innen an der Deckel-Stirnwand um 0,2 mm gekappt (0,96 → 0,76 mm), weil der
     Deckel zu streng auf- und zuging. Sie rastet weiter in die 1,1 mm tiefe Rille am Gehäuse.

Ausgabe getrennt: …_gehaeuse.stl und …_deckel.stl

Aufruf: python3 3d-druck/src/pb_zigaretten_etui_container.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, FillRule, Manifold, Mesh

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import export_parts  # noqa: E402

SRC = ROOT / "3d-druck/src/vorlagen/Cig_Container_v1.3mf"
FONT = ROOT / "3d-druck/src/fonts/lobster-latin.ttf"
NAME = "Gertraud"

NASE_KAPPE = 0.2    # so viel wird von der Fangnase des Deckels abgenommen
DZ = 2.0            # Streckung der Zigarettenlöcher
Z_CUT = -41.0       # Schnitt knapp über dem Lochboden (-42,37); darunter nur Boden + Löcher
RIB_GAP = 14.2      # lichte Weite zwischen den Klemmrippen (BIC Maxi ≈ 14,5 dick)
NAME_W = 40.0       # Schriftbreite
NAME_DEPTH = 0.6
NAME_X, NAME_Z = 3.0, -8.0   # Mitte der flachen Vorderseite (x -20…26, z -42…27)


def to_manifold(tm):
    return Manifold(Mesh(vert_properties=np.asarray(tm.vertices, np.float32),
                         tri_verts=np.asarray(tm.faces, np.uint32)))


def to_tm(m):
    mm = m.to_mesh()
    return trimesh.Trimesh(mm.vert_properties[:, :3], mm.tri_verts, process=False)


def box(x0, y0, z0, x1, y1, z1):
    return Manifold.cube((x1 - x0, y1 - y0, z1 - z0)).translate((x0, y0, z0))


# ---------------------------------------------------------------- Vorlage laden
scene = trimesh.load(SRC)
tm = scene.to_geometry() if hasattr(scene, "to_geometry") else scene
tm.merge_vertices()
tm.apply_translation(-tm.bounds.mean(0))     # wie in der Analyse: Mitte = 0
src = to_manifold(tm)
parts = sorted(src.decompose(), key=lambda p: p.volume())
lid, body = parts[0], parts[-1]
print(f"Vorlage: {len(parts)} Teile, Etui {body.volume():.0f} mm³, Deckel {lid.volume():.0f} mm³")

# ---------------------------------------------------------------- 0. Fangnase am Deckel kappen
# Gemessen (Druckstellung): Stirnwand innen x = -25,46, Nase linsenförmig bei y -19…-9,
# z -30,1…-28,3, Kuppe 0,96 mm nach innen (+x). Alles innerhalb der Nase über
# 0,96 − NASE_KAPPE wird flach abgenommen; Rest des Deckels bleibt unberührt.
NASE_X0 = -25.46
nase_cut = box(NASE_X0 + 0.96 - NASE_KAPPE, -19.5, -30.5, NASE_X0 + 2.0, -8.5, -27.9)
lid_vorher = lid
lid = lid - nase_cut
print(f"Fangnase: {(lid_vorher - lid).volume():.2f} mm³ abgenommen, steht jetzt "
      f"{0.96 - NASE_KAPPE:.2f} mm vor (vorher 0,96)")

# ---------------------------------------------------------------- 1. Löcher verlängern
# Ohne Naht: jeder Punkt unter dem Schnitt wandert 2 mm nach unten. Wände, Löcher und Fach
# sind dort senkrecht und bleiben exakt erhalten; nur die Rundung an der Unterkante der
# Feuerzeugseite wird im Übergang leicht gedehnt. Topologie bleibt gleich → sicher dicht.
def _stretch(v):
    v = np.array(v, copy=True)
    v[v[:, 2] < Z_CUT, 2] -= DZ
    return v


body = body.warp_batch(_stretch)
lid = lid.translate((0, 0, -DZ))             # Deckel steht weiter auf dem Bett

# ---------------------------------------------------------------- 2. Klemmrippen im Feuerzeugfach
# Fach (gemessen): x -31,35…-5,9, y 6,56…21,53, Boden z -36,0, offen nach oben
FX = (-31.35 + -5.9) / 2
FY0, FY1 = 6.56, 21.53
h = ((FY1 - FY0) - RIB_GAP) / 2              # Rippenhöhe je Seite
RZ0, RZ1, RAMP = -30.0, 30.0, 4.0            # Rippe mit Einführschrägen oben und unten


def rib(y_wall, sign):
    # Profil in (y, z): Fuß in der Wand, Kuppe um h ins Fach, Enden schräg
    pts = [(y_wall - sign * 0.5, RZ0), (y_wall + sign * h, RZ0 + RAMP),
           (y_wall + sign * h, RZ1 - RAMP), (y_wall - sign * 0.5, RZ1)]
    if sign < 0:
        pts = pts[::-1]
    cs = CrossSection([pts])
    # extrudieren entlang x (3 mm breit): (u,v,w)->(x=w, y=u, z=v)  (det +1)
    r = Manifold.extrude(cs, 3.0).transform([[0, 0, 1, 0], [1, 0, 0, 0], [0, 1, 0, 0]])
    return r.translate((FX - 1.5, 0, 0))


ribs = rib(FY0, +1) + rib(FY1, -1)
body = body + ribs
print(f"Klemmrippen: {h:.2f} mm hoch je Seite, lichte Weite {RIB_GAP} mm (vorher {FY1 - FY0:.2f})")

# ---------------------------------------------------------------- 3. Name eingravieren
from matplotlib.font_manager import FontProperties  # noqa: E402
from matplotlib.textpath import TextPath  # noqa: E402

tp = TextPath((0, 0), NAME, size=10, prop=FontProperties(fname=str(FONT)))
pl = [np.asarray(p) for p in tp.to_polygons() if len(p) > 2]
lo, hi = np.vstack(pl).min(0), np.vstack(pl).max(0)
k = NAME_W / (hi[0] - lo[0])
txt = CrossSection([((p - (lo + hi) / 2) * k).tolist() for p in pl], FillRule.NonZero)  # Schreibschrift: überlappende Buchstaben verschmelzen
txt = txt.translate((NAME_X, NAME_Z))
Y_FACE = body.bounding_box()[1]              # Vorderseite (y min, flach)
# (u,v,w) -> (x=u, y=-w, z=v), det +1; w 0…1.6 -> y von Y_FACE+0,6 nach außen
cut = Manifold.extrude(txt, 1.6).transform([[1, 0, 0, 0], [0, 0, -1, 0], [0, 1, 0, 0]]).translate((0, Y_FACE + NAME_DEPTH, 0))
body = body - cut
print(f"Schrift '{NAME}': {NAME_W:.0f} x {(hi[1] - lo[1]) * k:.1f} mm, {NAME_DEPTH} mm tief (Vorderseite)")

# ---------------------------------------------------------------- Prüfungen
print("Körper Etui/Deckel:", len(body.decompose()), len(lid.decompose()),
      " Überschneidung:", round((body ^ lid).volume(), 4))
floor_z = -42.37 - DZ
rim_z = 27.48                                # Schulter, auf der der Deckel aufsitzt
top_z = 33.83                                # Oberkante des Lochblocks (unter dem Deckel)
lid_in = 15.62 - 0.99                        # Deckelhöhe minus Deckelboden (gemessen)
ceil_z = rim_z + lid_in
print(f"Zigarettenraum: Lochboden → Deckeldecke = {ceil_z - floor_z:.1f} mm (vorher {ceil_z - floor_z - DZ:.1f}), "
      f"King Size 84 mm → {ceil_z - floor_z - 84:.1f} mm Luft")
# Probezigaretten Ø 8,0 / 84 mm in allen Löchern: dürfen das Etui nicht schneiden
cig = Manifold.cylinder(84, 4.0, 4.0, 64)
cx = [-0.4, 9.3, 18.95, 28.7]
cy = [9.2, 18.9]
hits = sum((body ^ cig.translate((x, y, floor_z + 0.01))).volume() for x in cx for y in cy)
print(f"8 Zigaretten Ø8 × 84 mm im Etui: Überschneidung {hits:.3f} mm³, ragen {floor_z + 84 - top_z:.1f} mm "
      f"zum Greifen aus dem Lochblock")
# Feuerzeug BIC Maxi (ovaler Körper 25,3 × 14,5): Klemmung – das Fach ist ebenfalls oval
lt = CrossSection.circle(1.0, 96).scale((25.3 / 2, 14.5 / 2))
lighter = Manifold.extrude(lt, 80.4).translate((FX, (FY0 + FY1) / 2, -36.0))
print(f"BIC Maxi im Fach: Überschneidung mit Rippen {(lighter ^ ribs).volume():.1f} mm³, "
      f"mit Etui ohne Rippen {((lighter ^ body).volume() - (lighter ^ ribs).volume()):.2f} mm³, "
      f"ragt {-36.0 + 80.4 - body.bounding_box()[5]:.1f} mm oben heraus")

# ---------------------------------------------------------------- Export (aufs Bett, Mitte)
druck = body + lid
bb = druck.bounding_box()
off = (-(bb[0] + bb[3]) / 2, -(bb[1] + bb[4]) / 2, -bb[2])
druck = druck.translate(off)
bb = druck.bounding_box()
print(f"Druckstück: {bb[3] - bb[0]:.1f} × {bb[4] - bb[1]:.1f} × {bb[5] - bb[2]:.1f} mm, "
      f"Teile {len(druck.decompose())}")
# getrennt: Gehäuse und Deckel je eine Datei (gleiche Lage wie zusammen)
export_parts({"gehaeuse": to_tm(body.translate(off)), "deckel": to_tm(lid.translate(off))},
             ROOT / f"3d-druck/zigaretten-etui-gertraud_container_{bb[5] - bb[2]:.0f}mm",
             write_combined=False)
