"""Printer Brothers Kreisel mit Zugschnur-Werfer (Spiral-Kreisel).

Eigenentwurf nach dem klassischen Prinzip "Kreisel mit Abzugsschnur":
  - Die Achse des Kreisels hängt mit ihrer Kappe in der Gabel des Werfers.
  - Die Schnur wird durch das Führungsloch im Werfer gefädelt, ihr Ende ins
    Querloch der Achse gesteckt und um die Achse gewickelt.
  - Kräftig ziehen -> Kreisel dreht, Werfer nach hinten wegziehen -> Kreisel
    rutscht vorne aus der Gabel und tanzt am Boden.

Teile (alle ohne Stützen druckbar, Bambu Lab A1 mini):
  1. Kreisel-Körper Ø 60 mm, kopfüber gedruckt: die Oberseite liegt auf der
     strukturierten Platte, die Spirale ist ein bündiges Inlay (nur 3 Schichten
     Farbwechsel).
  2. Achse mit Kappe (Kappe nach unten gedruckt), D-Zapfen wird in den Körper
     gesteckt (+ Tropfen Sekundenkleber).
  3. Werfer-Griff mit Gabel und Schnurführung (kopfüber gedruckt).
  4. Zugring für das Schnurende.

Aufruf:  python3 3d-druck/src/pb_kreisel_werfer.py
"""
import math
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, FillRule, JoinType, Manifold, set_circular_segments

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
from stl_tools import export_parts, preview  # noqa: E402

set_circular_segments(128)
OUT = ROOT / "3d-druck/kreisel-werfer"

# ---------------------------------------------------------------- Parameter
# Kreisel-Körper (Koordinaten im Druck: Oberseite auf z=0, Spitze zeigt nach oben)
R_DISC = 30.0       # Ø 60 mm
RIM_H = 6.0         # senkrechter Rand (Schwungmasse außen)
R_CONE = 26.0       # Beginn Kegel
Z_CONE = 8.0
TIP_Z = 26.0        # Höhe Spitze (Gesamthöhe Körper)
INLAY = 0.6         # Spiral-Inlay = 3 Schichten à 0,2 mm
N_ARMS = 3          # Spiralarme
CURL = 1.15         # Umdrehungen pro Arm (Krümmung)

# Achse (Gebrauchslage: Körper-Oberseite z=0, Achse nach oben)
R_SHAFT = 4.5       # Ø 9 mm
SHAFT_L = 28.0
R_CAP = 8.0         # Kappe Ø 16 mm (liegt auf der Gabel)
CAP_H = 3.5
PEG_R = 3.0         # D-Zapfen Ø 6 mm
PEG_FLAT = 2.0      # Abflachung (Verdrehsicherung)
PEG_L = 6.5
FIT = 0.1           # Presssitz pro Seite
STRING_HOLE = 2.6   # Querloch für die Schnur (Ø)

# Werfer
PLATE_T = 6.0       # Gabelplatte (Kappe liegt darauf)
SLOT_CL = 0.4       # Spiel Achse in Gabel pro Seite
R_FORK = 14.0
GRIP_X0, GRIP_X1 = -38.0, -118.0
GRIP_W, GRIP_T = 26.0, 13.0
TAB_X = -22.0       # Schnurführung (Lasche unter der Platte)
TAB_DROP = 14.0
GUIDE_D = 5.0

Z_PLATE_TOP = SHAFT_L                 # Kappe sitzt auf Plattenoberseite
Z_PLATE_BOT = SHAFT_L - PLATE_T       # 22
Z_STRING = Z_PLATE_BOT - 8.0          # Höhe von Querloch und Führungsloch


def to_tm(m: Manifold) -> trimesh.Trimesh:
    mesh = m.to_mesh()
    return trimesh.Trimesh(np.asarray(mesh.vert_properties)[:, :3], np.asarray(mesh.tri_verts), process=False)


def rounded_rect(x0, x1, w, r):
    cs = CrossSection.square([abs(x1 - x0) - 2 * r, w - 2 * r]).translate([min(x0, x1) + r, -w / 2 + r])
    return cs.offset(r, JoinType.Round)


# ---------------------------------------------------------------- 1. Kreisel-Körper
prof = [(0, 0), (R_DISC - 0.5, 0), (R_DISC, 0.5), (R_DISC, RIM_H - 0.8), (R_DISC - 0.8, RIM_H),
        (R_CONE, Z_CONE)]
# Kegel bis zur abgerundeten Spitze
tip_r = 1.6
a0 = math.atan2(TIP_Z - Z_CONE, R_CONE)  # Winkel der Kegelflanke
prof += [(tip_r * math.cos(math.pi / 2 - (math.pi / 2 - a0) * (1 - i / 11) ),
          TIP_Z - tip_r + tip_r * math.sin(math.pi / 2 - (math.pi / 2 - a0) * (1 - i / 11))) for i in range(12)]
prof.append((0, TIP_Z))
body = Manifold.revolve(CrossSection([prof]), 160)

# D-Loch für den Zapfen der Achse (von der Oberseite = Druckbett)
d_hole = (CrossSection.circle(PEG_R + FIT) ^ CrossSection.square([20, 20]).translate([-20 + PEG_FLAT + FIT, -10]))
body -= Manifold.extrude(d_hole, PEG_L + 0.5).translate([0, 0, -0.01])
# Fase am Lochrand gegen Elefantenfuß
body -= Manifold.cylinder(0.6, PEG_R + FIT + 0.6, PEG_R + FIT, 96).translate([0, 0, -0.01])


def spiral_arm(phase):
    outer, inner = [], []
    n = 90
    for i in range(n + 1):
        t = i / n
        r = 7.0 + (R_DISC - 2.6 - 7.0) * t
        th = phase + 2 * math.pi * CURL * t
        w = 1.6 + 5.4 * math.sin(math.pi * t / 1.25) if t < 0.88 else (1.6 + 5.4 * math.sin(math.pi * 0.88 / 1.25)) * (1 - t) / 0.12
        w = max(w, 1.2)
        d = w / 2 / r
        outer.append((r * math.cos(th + d), r * math.sin(th + d)))
        inner.append((r * math.cos(th - d), r * math.sin(th - d)))
    return CrossSection([outer + inner[::-1]], FillRule.NonZero)


spiral = CrossSection.circle(7.4) - CrossSection.circle(5.6)
for k in range(N_ARMS):
    spiral += spiral_arm(2 * math.pi * k / N_ARMS)
# äußerer Zierring
spiral += CrossSection.circle(R_DISC - 1.4) - CrossSection.circle(R_DISC - 2.8)
spiral = spiral.offset(0.0001, JoinType.Round)
inlay = Manifold.extrude(spiral, INLAY)
# Inlay darf nicht ins Zapfenloch ragen
inlay -= Manifold.cylinder(PEG_L + 1, PEG_R + FIT + 0.7, PEG_R + FIT + 0.7, 96).translate([0, 0, -0.5])
body -= inlay

# ---------------------------------------------------------------- 2. Achse (Gebrauchslage)
shaft = Manifold.cylinder(SHAFT_L + 0.05, R_SHAFT, R_SHAFT, 96)
cap = Manifold.cylinder(CAP_H - 0.6, R_CAP, R_CAP, 96).translate([0, 0, SHAFT_L]) + \
    Manifold.cylinder(0.6, R_CAP, R_CAP - 0.6, 96).translate([0, 0, SHAFT_L + CAP_H - 0.6])
peg_cs = CrossSection.circle(PEG_R) ^ CrossSection.square([20, 20]).translate([-20 + PEG_FLAT, -10])
peg = Manifold.extrude(peg_cs, PEG_L - 0.5).translate([0, 0, -PEG_L + 0.5 + 0.0]) + \
    Manifold.extrude(peg_cs.offset(-0.5, JoinType.Round), 0.5).translate([0, 0, -PEG_L])  # Einführfase
peg = peg.translate([0, 0, 0.05])
axle = shaft + cap + peg
# Querloch für das Schnurende (in Druckrichtung waagrecht)
axle -= Manifold.cylinder(30, STRING_HOLE / 2, STRING_HOLE / 2, 48).rotate([90, 0, 0]).translate([0, 15, Z_STRING])
# Kantenbruch unter der Kappe ist im Druck oben -> unkritisch
axle_print = axle.rotate([180, 0, 0])

# ---------------------------------------------------------------- 3. Werfer (Gebrauchslage)
slot_w = 2 * (R_SHAFT + SLOT_CL)
plate_cs = CrossSection.circle(R_FORK) + rounded_rect(-6, GRIP_X1, GRIP_W, 8)
slot = CrossSection.circle(slot_w / 2) + CrossSection.square([30, slot_w]).translate([0, -slot_w / 2])
# Einlauftrichter vorne an der Gabel
funnel = CrossSection([[(R_FORK - 3.5, -slot_w / 2), (R_FORK + 2, -slot_w / 2 - 3.5),
                        (R_FORK + 2, slot_w / 2 + 3.5), (R_FORK - 3.5, slot_w / 2)]])
plate_cs = plate_cs - slot - funnel
launcher = Manifold.extrude(plate_cs, PLATE_T).translate([0, 0, Z_PLATE_BOT])
# dickerer Griff (nach oben, in Gebrauchslage) mit Übergang
grip_cs = rounded_rect(GRIP_X0, GRIP_X1, GRIP_W, 8).offset(-1.0, JoinType.Round)
grip = Manifold.extrude(grip_cs, GRIP_T - PLATE_T - 1.0).translate([0, 0, Z_PLATE_TOP - 0.05])
grip += Manifold.extrude(grip_cs.offset(-1.0, JoinType.Round), 1.05).translate([0, 0, Z_PLATE_TOP + GRIP_T - PLATE_T - 1.05])
# Griffmulden (3 flache Rillen oben)
for gx in (-58, -78, -98):
    grip -= Manifold.cylinder(40, 7, 7, 64).rotate([90, 0, 0]).translate([gx, 20, Z_PLATE_BOT + GRIP_T + 5.4])
launcher += grip
# Aufhängeloch am Griffende
launcher -= Manifold.cylinder(40, 3, 3, 48).translate([GRIP_X1 + 9, 0, 0])
# Schnurführung: Lasche unter der Platte mit Loch quer zur Zugrichtung (-x)
tab = Manifold.extrude(rounded_rect(TAB_X - 2.5, TAB_X + 2.5, 24, 2.4), TAB_DROP + 0.05).translate(
    [0, 0, Z_PLATE_BOT - TAB_DROP])
# Kehlen zwischen Lasche und Platte (Stabilität)
fillet = Manifold.extrude(CrossSection([[(TAB_X - 2.5, -4), (TAB_X + 2.5, -4), (TAB_X + 2.5 + 4, 0), (TAB_X - 2.5 - 4, 0)]]), 24)
fillet = fillet.rotate([90, 0, 0]).translate([0, 12, Z_PLATE_BOT + 0.05])
assert fillet.volume() > 0 and tab.volume() > 0
tab += fillet
guide_y = R_SHAFT + 0.8   # Schnur verlässt die Achse tangential
guide = Manifold.cylinder(30, GUIDE_D / 2, GUIDE_D / 2, 48).rotate([0, 90, 0]).translate([TAB_X - 15, guide_y, Z_STRING])
tab -= guide
launcher += tab
assert launcher.volume() > 0
launcher_print = launcher.rotate([180, 0, 0])

# ---------------------------------------------------------------- 4. Zugring
ring_cs = CrossSection.circle(19) - CrossSection.circle(12.5)
ring_cs += rounded_rect(14, 30, 12, 5)
ring_cs -= CrossSection.circle(1.8).translate([25, 0])
ring = Manifold.extrude(ring_cs.offset(-0.5, JoinType.Round), 0.5) + \
    Manifold.extrude(ring_cs, 6.5).translate([0, 0, 0.45])
ring += Manifold.extrude(ring_cs.offset(-0.5, JoinType.Round), 0.55).translate([0, 0, 6.9])
ring -= Manifold.cylinder(20, 1.8, 1.8, 32).translate([25, 0, -5])

# ---------------------------------------------------------------- Prüfungen
for n, m in (("Körper", body), ("Inlay", inlay), ("Achse", axle), ("Werfer", launcher), ("Zugring", ring)):
    parts = len(m.decompose())
    print(f"{n}: {parts} Körper")
    assert parts == 1 or n == "Inlay", n

# Montage (Gebrauchslage: Körper umgedreht, Oberseite nach oben)
body_use = body.mirror([0, 0, 1])
inlay_use = inlay.mirror([0, 0, 1])
assert (axle ^ body_use).volume() < 1e-3 and (axle ^ inlay_use).volume() < 1e-3, "Achse kollidiert"
print("Spiel Achse–Werfer:", round(axle.min_gap(launcher, 3.0), 2), "mm")
assert (axle ^ launcher).volume() < 1e-6
print("Abstand Lasche–Kreisel:", round(launcher.min_gap(body_use + inlay_use, 10.0), 2), "mm")

# ---------------------------------------------------------------- Export
if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    export_parts({"schwarz": to_tm(body), "orange": to_tm(inlay)}, str(OUT / "pb-kreisel_60mm_koerper"))
    export_parts({"orange": to_tm(axle_print)}, str(OUT / "pb-kreisel_60mm_achse"))
    export_parts({"schwarz": to_tm(launcher_print)}, str(OUT / "pb-kreisel_werfer"))
    export_parts({"orange": to_tm(ring)}, str(OUT / "pb-kreisel_zugring"))

    # Montagevorschau
    mont = {"schwarz": to_tm(body_use + launcher.translate([0, 0, 0])), "orange": to_tm(inlay_use + axle)}
    preview(mont, str(OUT / "pb-kreisel_montiert.png"))
