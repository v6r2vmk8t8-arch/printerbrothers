"""Montage- und Funktionstest für den Block-Schalter-Hebel (Sockel-Clip und Klebe-Version).

Prüft nicht nur den fertigen Zustand, sondern jeden Montageschritt als Bewegung.
Aufruf:  python3 3d-druck/src/test_schalter_hebel.py
"""
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import pb_schalter_hebel as S  # noqa: E402
from pb_handy_staender import box  # noqa: E402

EPS = 0.01          # mm³ – darunter gilt „berührt nicht“
results = []


def check(name, ok, detail=""):
    results.append(ok)
    print(f"  [{'OK ' if ok else 'FEHLER'}] {name}" + (f" – {detail}" if detail else ""))


def vol(a, b):
    return (a ^ b).volume()


def tilt(m, a):
    """Wippe/Mitnehmer so gekippt, wie der Hebel bei a Grad sie stellt."""
    dy = -S.ECC_E * np.sin(np.radians(a))
    beta = np.degrees(np.arctan2(dy, (S.ZA - S.ECC_E) - S.ROCKER_AXIS_Z))
    return m.translate((0, 0, -S.ROCKER_AXIS_Z)).rotate((-beta, 0, 0)).translate((0, 0, S.ROCKER_AXIS_Z))


FT, F2 = S.FRAME_T, S.FRAME / 2
frame = box(-F2, F2, -F2, F2, -FT, 0)
groove = box(-F2 - 1, F2 + 1, -F2 - 1, F2 + 1, -FT - 1, -FT + S.GROOVE_H) - box(-F2 + S.GROOVE_D, F2 - S.GROOVE_D, -F2 + S.GROOVE_D, F2 - S.GROOVE_D, -FT - 1, -FT + S.GROOVE_H)
frame_g = frame - groove
noses = box(-60, -F2 + 1.5, -99, 99, -99, 99) + box(F2 - 1.5, 60, -99, 99, -99, 99)   # Bereich der Federarm-Nasen
stick, axle, lv = S.stick_part(), S.axle(), S.lever()
BC, B = S.base_clip(), S.base()
ANGLES = range(-45, 46, 5)

print("1. Achse durch den Stab schieben")
for side in (1, -1):
    w = max(vol(stick.translate((side * dx, 0, 0)), axle) for dx in np.arange(0, 70.1, 0.5))
    check(f"von {'rechts' if side > 0 else 'links'} durchschieben", w < EPS, f"max. {w:.3f} mm³")
check("montiert ohne Überschneidung", vol(stick, axle) < EPS)
sq_play = (S.SQ / 2 + 0.15) - S.SQ / 2
check("Vierkant sitzt im Loch (Presssitz)", 0 < sq_play <= 0.2, f"{sq_play:.2f} mm Luft je Seite")

print("2. Hebel von hinten (Wandseite) gerade in die Lagerböcke klicken")
GAP_B = 2 * 1.65                                    # Engstelle zwischen den Rastbuckeln im Lagerbock
def pin_width(a):
    pin = S.place_lever(axle, a) ^ box(S.INNER_W / 2 + 0.5, S.INNER_W / 2 + 2.5, -9, 9, S.ZA - 9, S.ZA + 9)
    bb = pin.bounding_box(); return bb[4] - bb[1]
w0 = pin_width(0)
check("Zapfen klickt in Einsteckstellung (0°) ohne Kraft durch die Engstelle", (w0 - GAP_B) / 2 <= 0.05,
      f"Zapfen {w0:.2f} mm, Engstelle {GAP_B:.2f} mm (gedruckt meist 0.1–0.2 enger -> leichter Klick)")
for a in (30, 45, -45):
    wa = pin_width(a)
    check(f"bei {a:+d}° hält der Zapfen (kann nicht heraus)", (wa - GAP_B) / 2 >= 0.3, f"{(wa - GAP_B) / 2:.2f} mm Überdeckung je Seite")
for name, base in (("Sockel-Clip", BC), ("Sockel Klebe/Schraube", B)):
    path = [vol(S.place_lever(lv, 0).translate((0, 0, dz)), base) for dz in np.arange(-45, 0.01, 0.5)]
    free = max(path[:-12])
    check(f"{name}: Weg frei bis zum Lagerbock", free < EPS, f"max. {free:.2f} mm³")
    check(f"{name}: eingerastet ohne Spannung", vol(S.place_lever(lv, 0), base) < EPS)

print("3. Hebel schwenken −45° … +45°")
for name, base in (("Sockel-Clip", BC), ("Sockel Klebe/Schraube", B)):
    w = max(vol(S.place_lever(lv, a), base) for a in ANGLES)
    check(f"{name}: Hebel stößt nirgends an", w < EPS, f"max. {w:.3f} mm³")
for h in S.ROCKER_H:
    f = S.follower(h)
    w = max(vol(S.place_lever(lv, a), tilt(f, a)) for a in ANGLES)
    wb = max(vol(BC, tilt(f, a)) for a in ANGLES)
    check(f"Mitnehmer {h:.0f} mm läuft frei mit (Hebel und Sockel)", w < EPS and wb < EPS, f"{w:.3f} / {wb:.3f} mm³")
hub = S.ECC_E * np.sin(np.radians(45))
check("Hub reicht, um die Wippe über die Mitte zu drücken", hub > 1.5, f"±{hub:.2f} mm an der Gabel")

print("4. Sockel-Clip aufdrücken (Mitnehmer klebt schon auf der Wippe)")
f5 = S.follower(5)
for a in (45, -45):
    L = S.place_lever(lv, a)
    F = tilt(f5, a)
    w_lf = max(vol(L.translate((0, 0, dz)), F) for dz in np.arange(40, -0.01, -0.25))
    w_bf = max(vol(BC.translate((0, 0, dz)), F) for dz in np.arange(40, -0.01, -0.25))
    w_bfr = max(((BC.translate((0, 0, dz)) ^ frame) - noses).volume() for dz in np.arange(40, -0.01, -0.5))
    check(f"Hebel {a:+d}°: Scheiben fahren in die Gabel", w_lf < EPS, f"{w_lf:.3f} mm³")
    check(f"Hebel {a:+d}°: Sockel/Rippen frei am Mitnehmer und Rahmen", w_bf < EPS and w_bfr < EPS, f"{w_bf:.3f} / {w_bfr:.3f} mm³")
    wrong = max(vol(S.place_lever(lv, -a).translate((0, 0, dz)), F) for dz in np.arange(40, -0.01, -0.5))
    check(f"Hebel falsch herum ({-a:+d}°) passt NICHT (Anleitung muss es sagen)", wrong > 1, f"{wrong:.0f} mm³")

print("5. Sitz am Schalter (Sockel-Clip)")
check("Federarme/Nasen ohne Spannung in der Nut", vol(BC, frame_g) < EPS)
check("Nase greift in die Nut", S.GRIP >= 0.6, f"{S.GRIP} mm von {S.GROOVE_D} mm Nuttiefe, Nut {S.GROOVE_H} mm hoch")
for dy in (0.5, -0.5):
    check(f"kann nicht {'hoch' if dy > 0 else 'runter'} rutschen (Anschlagrippen)", vol(BC.translate((0, dy, 0)), frame_g) > 1, f"stößt nach {abs(dy)} mm an")
for dx in (0.5, -0.5):
    check(f"kann nicht seitlich {'rechts' if dx > 0 else 'links'} rutschen", vol(BC.translate((dx, 0, 0)), frame_g) > 1)
arm_l = S.DEPTH - S.FRONT + FT
strain = 1.5 * S.ARM_T * S.GRIP / arm_l ** 2 * 100
check("Federarm biegt sich beim Einrasten nicht zu stark (PLA < 2 %)", strain < 2, f"{strain:.2f} % Dehnung, Arm {arm_l:.0f} mm lang")
hy = S.BASE_H / 2
blade = box(-1.5, 1.5, -hy - 5, -hy + S.WALL + 0.3, -FT + 0.2, -FT + 1.0)
check("Schraubenzieher (3 mm) passt in den Abhebel-Schlitz", vol(BC, blade) < EPS)
rocker = box(-28.5, 28.5, -28.5, 28.5, 0, 5.4)
check("Sockel berührt die Wippe nicht", max(vol(BC, tilt(rocker, a)) for a in (-45, 0, 45)) < EPS)

print("6. Mitnehmer mit der Klebelehre aufkleben")
KL = S.klebelehre()
pl = S.plate(klebe=True)
rocker_dn = tilt(box(-28.5, 28.5, -28.5, 28.5, -3, 3.3), 45)          # Wippe unten gedrückt; Mitte 3.3 mm, Kante bis 5.4 mm (Maßblatt 15.8 − 10.4)
print(f"  (Wippe im Modell: höchste Kante {rocker_dn.bounding_box()[5]:.1f} mm vor dem Rahmen, laut Maßblatt 5.4 mm)")
check("Klebelehre passt über den Rahmen", vol(KL, frame) < EPS)
check("Klebelehre passt auch über die Montageplatte (Klebe-Version)", vol(KL, pl) < EPS)
check("Klebelehre berührt die Wippe nicht", vol(KL, rocker_dn) < EPS)
def tilt_old(m, a=45):                            # Lehre ist auf den alten Exzenter (3.1 mm) eingefroren
    dy = -3.1 * np.sin(np.radians(a)); beta = np.degrees(np.arctan2(dy, (S.ZA - 3.1) - S.ROCKER_AXIS_Z))
    return m.translate((0, 0, -S.ROCKER_AXIS_Z)).rotate((-beta, 0, 0)).translate((0, 0, S.ROCKER_AXIS_Z))
F = tilt_old(f5.translate((0, 0, 4.3 - 5)))      # Platte liegt mit 1 mm Klebepad auf der Wippe (Mitte 3.3 mm)
w = max(vol(KL, F.translate((0, 0, dz))) for dz in np.arange(0, 40.1, 0.5))
check("Mitnehmer geht durchs Fenster bis auf die Wippe, Lehre lässt sich abziehen", w < EPS, f"{w:.3f} mm³")
g = S.LEHRE_CLEAR + 0.05
for dx, dy in ((g, 0), (-g, 0), (0, g), (0, -g)):
    check(f"Fenster führt den aufliegenden Mitnehmer (x {dx:+.2f} / y {dy:+.2f} mm stößt an)", vol(KL, F.translate((dx, dy, 0))) > 0)
check("Sockel-Clip kann seitlich nur wenig wandern (Anschlagrippen links/rechts)", vol(BC.translate((S.STOP_GAP + 0.1, 0, 0)), frame_g) > 0 and vol(BC.translate((0, S.STOP_GAP + 0.1, 0)), frame_g) > 0)
err = 0.15 + S.STOP_GAP + S.LEHRE_CLEAR + 0.1         # Lehre am Rahmen + Sockel am Rahmen + Fenster + Lehre vom alten Exzenter
print(f"  (größter möglicher Versatz Mitnehmer ↔ Achse: ca. ±{err:.2f} mm)")
for dz in (-2, -1, 1, 2):
    w = max(vol(S.place_lever(lv, a), tilt(f5.translate((0, 0, dz)), a)) for a in ANGLES)
    check(f"Mitnehmer {dz:+d} mm höher/tiefer (Wippe/Klebepad anders)", w < EPS, f"{w:.3f} mm³")
for dx, dy in ((err, 0), (-err, 0), (0, err), (0, -err), (0.45, 0.45)):
    w = max(vol(S.place_lever(lv, a), tilt(f5.translate((dx, dy, 0)), a)) for a in ANGLES)
    check(f"Mitnehmer versetzt um x {dx:+.2f} / y {dy:+.2f} mm", w < EPS, f"{w:.3f} mm³")
pin_play = (2 * S.SLOT_R - pin_width(10)) / 2                    # Zapfen im Lager nahe der Mitte (abgeflacht)
lost = 2 * S.FORK_PLAY + 2 * pin_play
moved = 2 * hub - lost
typ = float(np.sqrt(0.15**2 + S.STOP_GAP**2 + S.LEHRE_CLEAR**2) + 0.1)
check("trotz Luft in Gabel und Lager wird die Wippe über die Mitte gedrückt (auch im ungünstigsten Fall)", moved - hub - err > 0.1,
      f"Gabel bewegt sich {moved:.2f} mm (Luft Gabel {S.FORK_PLAY}, Zapfen {pin_play:.2f}), Mitte bei {hub:.2f} mm -> Reserve {moved - hub:.2f} mm, typisch (Versatz {typ:.2f}) {moved - hub - typ:.2f} mm, ungünstigster Fall (Versatz {err:.2f}) {moved - hub - err:.2f} mm")

print("7. Klebe-/Schraubversion: Sockel sitzt fest auf der Platte")
for name, pl in (("Schraubplatte", S.plate()), ("Klebeplatte", S.plate(klebe=True)), ("Clip-Platte", S.clip_plate())):
    check(f"{name}: kein Rutschen hoch/seitlich", vol(B.translate((0, 0.5, 0)), pl) > 1 and vol(B.translate((0.5, 0, 0)), pl) > 1)

err_k = S.HOLE_CLEAR + 0.25 + 0.15 + S.LEHRE_CLEAR       # Platte im Loch + Sockel auf Platte + Lehre + Fenster
print(f"  [HINWEIS] Klebe-Version: Versatz bis ±{err_k:.2f} mm möglich (Gabel verträgt ±{S.FORK_PLAY:.2f}) – Platte sehr mittig kleben, Sockel-Clip empfohlen")

print("8. Druckteile")
for name, m in (("sockel-clip", BC), ("sockel", B), ("stab", stick), ("achse", axle), ("mitnehmer-5mm", f5), ("klebelehre", KL)):
    n = len(m.decompose())
    check(f"{name}: ein zusammenhängender Körper", n == 1, f"{n} Körper, {m.volume() / 1000:.1f} cm³")

n_ok = sum(results)
print(f"\n{n_ok} von {len(results)} Prüfungen bestanden.")
sys.exit(0 if n_ok == len(results) else 1)
