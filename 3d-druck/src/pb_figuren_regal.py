"""Figuren-Regal: stapelbare Vitrine für Minifiguren im Klemmbaustein-Look (3 Figuren je Etage,
mit Platz seitlich und hinten für Flügel, Umhänge, Schwänze und Waffen).

Teile (alle ohne Stützen druckbar, Lage wie exportiert):
  sockel        unten Buchsen für die großen Noppen, oben 3 Plattenplätze
                (mit losen Druckhilfe-Gittern in den Buchsen, nach dem Druck herausnehmen)
  rahmen        Rückwand + Seiten + Trennwände einer Etage (1x je Etage, transparent)
  zwischenboden 3 Plattenplätze, trennt zwei Etagen
  deckel        große Noppen zum Stapeln
  tuer          Fronttür (1x je Etage, transparent), einhängen: hoch, rein, runter;
                wird stehend gedruckt, Stützrippen hinten abbrechen
Rundum geschlossen: Tür läuft oben/unten in Nuten und liegt seitlich in einem Falz des Rahmens (Staubschutz).
  klartest      kleiner Winkel (ca. 5 g): Durchsicht liegend (Tür) und stehend (Rahmen), je zwei Dicken
  staendertest  kleine Probe: eine Vertiefung zum Prüfen, ob der Ständer passt

Plattenplatz: glatte Vertiefung für den mitgelieferten Ständer 3x4 (Teil 88646/17836, 31.8 x 23.8 x 3.2 mm),
genau so tief wie der Ständer -> eingelegt ist er bündig mit dem Boden.
Hinweis: „LEGO“ ist eine geschützte Marke – im Shop z. B. „Figuren-Regal“ nennen.

Benötigt manifold3d 3.x (wie die übrigen Skripte): pip install "manifold3d<4"
Aufruf:  python3 3d-druck/src/pb_figuren_regal.py
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, JoinType, Manifold, OpType, set_circular_segments

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/stl-designer/scripts"))
sys.path.insert(0, str(ROOT / "3d-druck/src"))
from stl_tools import check  # noqa: E402

OUT = ROOT / "3d-druck/figuren-regal"
set_circular_segments(96)

# ------------------------------------------------ großes Raster (Regal = Baustein 3x1)
N = 3                   # Fächer nebeneinander
U = 56.0                # Raster der großen Noppen = Fachbreite = Tiefe
GAP = 0.2               # Spiel je Seite zwischen Nachbar-Regalen
W, D = N * U - 2 * GAP, U - 2 * GAP
BIG_D, BIG_H = 28.0, 5.0      # große Noppe
BIG_PLAY = 0.2                # Spiel je Seite in der Buchse
BIG_DEPTH = BIG_H + 0.6       # Buchsentiefe
HELP_T, HELP_GAP = 0.84, 0.2   # Druckhilfe in der Buchse: Wandstärke, Luft zur Decke (1 Schicht)
HELP_X = 4.7                  # Gitterlinien bei +-HELP_X -> Brücken unter 10 mm

# ------------------------------------------------ Höhen
BASE_H, SHELF_H, TOP_H = 10.4, 7.0, 6.0
CLEAR_H = 58.0                # lichte Höhe je Etage

# ------------------------------------------------ Wände und Nuten
WALL = 1.2                    # Klartest: dünn ist deutlich klarer (vorher 2.0)
INSET = 1.2                   # Wand steht so weit hinter der Außenkante
WALL_PLAY = 0.12              # Spiel je Seite in der Nut
GROOVE = 2.4                  # Nuttiefe der Wände
SEAT = 0.2                    # Luft am Nutgrund
PANE_T, PANE_PLAY = 1.0, 0.25 # Tür (Klartest: vorher 1.6)
PANE_LIP = 1.6                # Steg vor der Scheibe
PANE_LOW, PANE_UP = 1.4, 3.6  # Nut unten / oben (oben tiefer -> Aushängen durch Anheben)
CHEEK = 1.2                   # Seitenwange neben der Tür
PANE_END = INSET + CHEEK      # Türnut beginnt an der Wange
PANE_SIDE = 0.3               # Spiel Tür zur Wange
FLANGE, FLANGE_T = 5.0, 1.2   # Anschlagleiste hinter den Türenden (Falz gegen Staub)

# ------------------------------------------------ Plattenplatz
PLATE = (31.8, 23.8)
PLATE_H = 3.2                 # Ständerhöhe ohne Noppen
PLATE_PLAY = 0.4              # je Seite; Testdruck: 0.25 passte, Ständer ging aber zu schwer heraus
PLATE_FRONT = 5.0             # Platte sitzt vorne, der restliche Platz bleibt hinter der Figur
POCKET = PLATE_H              # Tiefe der Vertiefung = Ständerhöhe (bündig)

RIB_T, RIB_D, RIB_H, RIB_GAP = 0.84, 18.0, 57.0, 0.3     # Stützrippen der stehend gedruckten Tür

X0, Y0 = -W / 2, -D / 2       # Front bei Y0
WALL_X = [X0 + INSET + WALL / 2] + [(i - N / 2) * U for i in range(1, N)] + [-X0 - INSET - WALL / 2]
PANE_Y0 = Y0 + PANE_LIP                               # Vorderkante Scheibennut
PANE_Y1 = PANE_Y0 + PANE_T + 2 * PANE_PLAY
WALL_Y0 = PANE_Y1 + 1.0                               # Wände beginnen hinter der Scheibe
WALL_Y1 = -Y0 - INSET
SLOT_X = [(a + b) / 2 for a, b in zip(WALL_X, WALL_X[1:])]
SLOT_Y = WALL_Y0 + PLATE_FRONT + PLATE[1] / 2 + 0.25
FRAME_H = CLEAR_H + 2 * (GROOVE - SEAT)
PANE_W = W - 2 * PANE_END - 2 * PANE_SIDE
RIB_X = [-(PANE_W / 2 - 1.5)] + WALL_X[1:-1] + [PANE_W / 2 - 1.5]     # verdeckt hinter Falz und Trennwänden
PANE_H = CLEAR_H + PANE_LOW + PANE_UP - 1.4 - 0.4     # sitzt oben noch gut 1.5 mm in der Nut


def box(x0, x1, y0, y1, z0, z1):
    return Manifold.cube((x1 - x0, y1 - y0, z1 - z0)).translate((x0, y0, z0))


def rrect(w, d, r):
    return CrossSection.square((w - 2 * r, d - 2 * r), True).offset(r, JoinType.Round)


def slab(h, w=W, d=D, r=1.0, c=0.5):
    """Platte mit runden Ecken und Fase oben und unten."""
    a, b = rrect(w, d, r), rrect(w - 2 * c, d - 2 * c, r - c / 2)
    e = 0.001
    return Manifold.batch_hull([b.extrude(e), a.extrude(e).translate((0, 0, c)),
                                a.extrude(e).translate((0, 0, h - c - e)), b.extrude(e).translate((0, 0, h - e))])


def cyl_ch(d, h, c, z=0.0):
    """Zylinder mit Fase oben, 0.1 mm in den Grund versenkt (sicher verschmolzen)."""
    return (Manifold.cylinder(h - c + 0.1, d / 2).translate((0, 0, z - 0.1))
            + Manifold.cylinder(c, d / 2, d / 2 - c).translate((0, 0, z + h - c)))


def wall_section(grow=0.0):
    """Kamm-Grundriss: Rückwand, Seiten, Trennwände."""
    g = grow
    s = CrossSection.square((WALL_X[-1] - WALL_X[0] + WALL + 2 * g, WALL + 2 * g)).translate(
        (WALL_X[0] - WALL / 2 - g, WALL_Y1 - WALL - g))
    for x in WALL_X:
        s += CrossSection.square((WALL + 2 * g, WALL_Y1 - WALL_Y0 + 2 * g)).translate((x - WALL / 2 - g, WALL_Y0 - g))
    for sx in (-1, 1):     # Wange neben und Anschlag hinter der Tür
        xa = -sx * (X0 + INSET)
        for w, y0, y1 in ((CHEEK, PANE_Y0, WALL_Y0 + 0.5), (FLANGE, PANE_Y1, PANE_Y1 + FLANGE_T)):
            a, b = sorted((xa, xa - sx * w))
            s += CrossSection.square((b - a + 2 * g, y1 - y0 + 2 * g)).translate((a - g, y0 - g))
    return s


def wall_groove():
    return wall_section(WALL_PLAY).extrude(GROOVE + 1)


def pane_groove(depth):
    return box(X0 + PANE_END, -X0 - PANE_END, PANE_Y0, PANE_Y1, 0, depth + 1)


def upper_side(m, h):
    """Oberseite: Wandnut, Scheibennut, Vertiefungen für die Ständer."""
    m -= wall_groove().translate((0, 0, h - GROOVE))
    m -= pane_groove(PANE_LOW).translate((0, 0, h - PANE_LOW))
    for x in SLOT_X:
        m -= vertiefung().translate((x, SLOT_Y, h - POCKET))
    return m


def vertiefung():
    return rrect(PLATE[0] + 2 * PLATE_PLAY, PLATE[1] + 2 * PLATE_PLAY, 0.4).extrude(POCKET + 1)


def lower_side(m):
    """Unterseite: Wandnut und tiefe Scheibennut."""
    return m - wall_groove().translate((0, 0, -1)) - pane_groove(PANE_UP).translate((0, 0, -1))


def big_x():
    return [(i - (N - 1) / 2) * U for i in range(N)]


def sockel(hilfe=False):
    """hilfe=True: mit losen Gittern in den Buchsen, die die Decke beim Drucken tragen (danach herausnehmen)."""
    m = upper_side(slab(BASE_H), BASE_H)
    r = BIG_D / 2 + BIG_PLAY
    for x in big_x():
        s = (Manifold.cylinder(BIG_DEPTH + 1, r).translate((0, 0, -1))
             + Manifold.cylinder(1.0, r + 0.8, r - 0.2).translate((0, 0, -0.2)))   # Einführfase
        m -= s.translate((x, 0, 0))
        if hilfe:
            m += druckhilfe().translate((x, 0, 0))
    return m


def druckhilfe():
    g = CrossSection()
    for v in (-HELP_X, HELP_X):
        g += CrossSection.square((60, HELP_T), True).translate((0, v)) + CrossSection.square((HELP_T, 60), True).translate((v, 0))
    return (g ^ CrossSection.circle(BIG_D / 2 + BIG_PLAY - 0.5)).extrude(BIG_DEPTH - HELP_GAP)


def zwischenboden():
    return lower_side(upper_side(slab(SHELF_H), SHELF_H))


def deckel():
    m = lower_side(slab(TOP_H))
    for x in big_x():
        m += cyl_ch(BIG_D, BIG_H, 0.8, TOP_H).translate((x, 0, 0))
    return m


def rahmen():
    return wall_section().extrude(FRAME_H)


def tuer():
    """Liegende Grundform, Griffleisten oben (gedruckt wird tuer_druck)."""
    m = rrect(PANE_W, PANE_H, 0.8).extrude(PANE_T)
    # Griffleisten unten 45° angeschrägt, damit sie stehend ohne Stützen drucken
    griff = CrossSection([[(-0.1, -2.9), (1.6, -1.2), (1.6, 1.2), (-0.1, 1.2)]]).extrude(24)
    griff = griff.transform([[0, 0, 1, 0], [0, 1, 0, 0], [-1, 0, 0, 0]]).mirror((0, 0, 1))    # Länge X, Höhe Y, Dicke Z
    for s in (-1, 1):
        m += griff_lage(griff).translate((s * PANE_W / 4, 0, PANE_T))
    return m


def griff_lage(g):
    """Leiste mittig auf X, Anschluss (-0.1) bei Z, Schräge nach -Y."""
    b = g.bounding_box()
    return g.translate((-(b[0] + b[3]) / 2, 0, 0))


def tuer_druck():
    """Tür aufrecht (klar auch auf strukturierter Platte) mit abbrechbaren Stützrippen an der Rückseite."""
    m = tuer().rotate((90, 0, 0)).translate((0, PANE_T, PANE_H / 2))
    for x in RIB_X:
        m += CrossSection([[(0, 0), (RIB_D, 0), (2, RIB_H), (0, RIB_H)]]).extrude(RIB_T).rotate((90, 0, 90)).translate(
            (x - RIB_T / 2, PANE_T + RIB_GAP, 0))
        for i in range(7):       # kleine Stege als Sollbruchstelle
            z = 6 + i * 8
            m += box(x - 0.4, x + 0.4, PANE_T - 0.05, PANE_T + RIB_GAP + 0.05, z, z + 0.6)
    return m


def staendertest():
    """Eine Vertiefung mit schmalem Rand."""
    h = POCKET + 1.0
    return slab(h, PLATE[0] + 5, PLATE[1] + 5, 1.0, 0.4) - vertiefung().translate((0, 0, h - POCKET))


def klartest():
    """Winkel: liegend 1.6 | 1.0 mm, stehend 2.0 | 1.2 mm (links dick, rechts dünn)."""
    b, t, h, w = 44.0, 30.0, 30.0, 2.0
    m = box(0, b / 2 + 0.05, 0, t, 0, 1.6) + box(b / 2, b, 0, t, 0, 1.0)
    return m + box(0, b / 2 + 0.05, t - w, t, 0, h) + box(b / 2, b, t - w, t - w + 1.2, 0, h) \
        + box(b / 2, b, t - w, t, 0, 1.0)


def to_tm(m):
    g = m.to_mesh()
    return trimesh.Trimesh(np.asarray(g.vert_properties)[:, :3], np.asarray(g.tri_verts), process=False)


def pane_mounted(z_floor, lift=0.0, push=0.0, tilt=0.0):
    """Scheibe senkrecht vor eine Etage stellen; tilt = unten nach vorne schwenken (Grad)."""
    p = tuer().rotate((90, 0, 0)).translate((0, PANE_T, PANE_H / 2))       # Griffe zeigen nach vorne
    p = p.translate((0, 0, -PANE_H)).rotate((-tilt, 0, 0)).translate((0, 0, PANE_H))
    return p.translate((0, PANE_Y0 + PANE_PLAY - push, z_floor - PANE_LOW + 0.1 + lift))


def montage(etagen=2, tueren=False):
    """[(teil, manifold)] eines fertigen Regals."""
    out, z = [("sockel", sockel())], BASE_H
    for e in range(etagen):
        out.append(("rahmen", rahmen().translate((0, 0, z - GROOVE + SEAT))))
        if tueren:
            out.append(("tuer", pane_mounted(z)))
        z += CLEAR_H
        if e < etagen - 1:
            out.append(("boden", zwischenboden().translate((0, 0, z))))
            z += SHELF_H
    out.append(("deckel", deckel().translate((0, 0, z))))
    return out, z + TOP_H


def dicht(a):
    """Schnitte durch das geschlossene Regal: Spalte bis 0.6 mm zudrücken, dann muss innen von außen getrennt sein."""
    m = Manifold.batch_boolean([t for _, t in a], OpType.Add)
    z = BASE_H + CLEAR_H / 2
    waag = m.slice(z)
    senk = m.rotate((0, 90, 0)).slice(-SLOT_X[0])          # Schnitt quer durch ein Fach
    for name, cs, innen in (("waagrecht", waag, 1), ("senkrecht", senk, 2)):
        for spalt in (0.0, 0.6):
            q = cs.offset(spalt / 2, JoinType.Round)
            loecher = [abs(c) for c in map(flaeche, q.to_polygons()) if c < -500]
            print(f"  Schnitt {name}, Spalte bis {spalt} mm geschlossen: {len(loecher)} abgeschlossene Räume")
        assert len(loecher) >= innen, name


def flaeche(p):
    p = np.asarray(p)
    x, y = p[:, 0], p[:, 1]
    return 0.5 * float(np.sum(x * np.roll(y, -1) - np.roll(x, -1) * y))


def pruefen():
    """Kollisionen: Montage, gestapelte/versetzte Regale, Platte im Fach, Scheibe einhängen."""
    a, h = montage(2, True)
    for i in range(len(a)):
        for j in range(i):
            v = (a[i][1] ^ a[j][1]).volume()
            assert v < 0.01, (a[i][0], a[j][0], v)
    dicht(a)
    s, d = sockel(), a[-1][1]
    for dx in (0, U, 2 * U):
        assert (s.translate((dx, 0, h)) ^ d).volume() < 0.01, "Stapeln"
    assert (s.translate((3.0, 0, h)) ^ d).volume() > 1, "Noppen greifen nicht"
    assert s.translate((N * U, 0, 0)).min_gap(s, 2) > 0.35
    teile = {"sockel": sockel(), "zwischenboden": zwischenboden(), "deckel": deckel(), "rahmen": rahmen(),
             "tuer": tuer(), "staendertest": staendertest(), "klartest": klartest()}
    for n, m in teile.items():
        assert len(m.decompose()) == 1, n
    assert len(sockel(True).decompose()) == 1 + N, "Druckhilfen müssen lose sein"
    # Ständer in jeder Vertiefung: kollisionsfrei, liegt auf und schließt bündig ab
    pl = box(-PLATE[0] / 2, PLATE[0] / 2, -PLATE[1] / 2, PLATE[1] / 2, 0, PLATE_H)
    for teil, h0 in ((sockel(), BASE_H), (zwischenboden(), SHELF_H)):
        for x in SLOT_X:
            p = pl.translate((x, SLOT_Y, h0 - PLATE_H))
            assert (p ^ teil).volume() < 0.01 and (p.translate((0, 0, -0.1)) ^ teil).volume() > 50
            assert abs(p.bounding_box()[5] - teil.bounding_box()[5]) < 1e-6, "nicht bündig"
    print(f"Boden unter dem Ständer: Sockel {BASE_H - POCKET - BIG_DEPTH:.1f} mm, "
          f"Zwischenboden {SHELF_H - POCKET:.1f} mm")
    # Einhängeweg der Scheibe: schräg von vorne in die obere Nut, unten einschwenken, absenken
    zf = BASE_H
    rest = [m for n, m in a if n != "tuer"]
    lift = PANE_LOW + 0.2
    for t in np.linspace(0, 6, 13):
        frei = min(sum((pane_mounted(zf, lift, dy, t) ^ m).volume() for m in rest) for dy in np.linspace(-.25, .25, 11))
        assert frei < 0.01, t
        print(f"  Tür {t:.1f}° geschwenkt, angehoben: Kollision {frei:.2f} mm³")
    print(f"Montagehöhe 2 Etagen: {h:.1f} mm + {BIG_H:.0f} mm Noppen; Fach innen {U-WALL:.0f} x {WALL_Y1-WALL-WALL_Y0:.1f} x {CLEAR_H:.0f}")
    hinten = WALL_Y1 - WALL - (SLOT_Y + PLATE[1] / 2)
    print(f"Platz neben der Platte: {(U - WALL - PLATE[0]) / 2:.1f} mm je Seite, dahinter {hinten:.1f} mm")
    # Platzhalter Flügel 50 mm breit, 16 mm hinter der Figur, 45 mm hoch in jedem Fach
    for x in SLOT_X:
        fl = box(x - 25, x + 25, SLOT_Y + 4, SLOT_Y + 28, BASE_H + 3, BASE_H + 48)
        assert sum((fl ^ m).volume() for _, m in a) < 0.01, "Flügel"
    teile["sockel"] = sockel(hilfe=True)
    teile["tuer"] = tuer_druck()
    assert len(teile["tuer"].decompose()) == 1
    return teile


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    teile = pruefen()
    namen = {"sockel": "druck1_sockel", "rahmen": "druck2_rahmen", "zwischenboden": "druck3_zwischenboden",
             "deckel": "druck4_deckel", "tuer": "druck5_tuer", "staendertest": "druck0_staendertest",
             "klartest": "druck0_klartest-transparent"}
    for n, f in namen.items():
        t = to_tm(teile[n])
        assert not check(t, n), n
        t.export(OUT / f"pb-figuren-regal_{f}.stl")


if __name__ == "__main__":
    main()
