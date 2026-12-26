"""Bauanleitung PB Piratenschiff (A4 hoch, PDF + PNG je Seite) -> 3d-druck/piratenschiff-bausatz/
und public/anleitungen/pb-piratenschiff-bauanleitung.pdf

Seiten: Titel/Werkzeug, Teileübersicht A–H, 15 Bauschritte, Fertig. Seiten werden parallel gerendert.
Aufruf:  python3 3d-druck/src/bauanleitung_piratenschiff.py [--nur=1,10,17]
"""
import multiprocessing as mp
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).parent))
import bauanleitung_libelle as L  # noqa: E402  (Seitenaufbau)
import pb_piratenschiff_bausatz as D  # noqa: E402

S, W, H = L.S, L.W, L.H
SPRUE_COL = {"A": ("#7A4E2C", 0.3), "B": ("#D9B27C", 0.25), "C": ("#A8432F", 0.3), "D": ("#5A3A22", 0.3), "E": ("#F1EAD8", 0.2),
             "F": ("#2F3033", 0.35), "G": ("#C89B3C", 0.3), "H": ("#D9B27C", 0.25)}
KCOL = {"A": "#7A4E2C", "B": "#A67C3D", "C": "#A8432F", "D": "#5A3A22", "E": "#8C836E", "F": "#2F3033", "G": "#9A7420", "H": "#A67C3D"}
SPRUE_NAMES = {"A": "Rumpf", "B": "Decks & Treppen", "C": "Aufbauten", "D": "Masten & Rahen", "E": "Segel", "F": "Kanonen & Wanten",
               "G": "Crew & Ständer", "H": "Bordwände"}
PARTS = {
    "A1": ("Rumpf, Bughälfte", 1), "A2": ("Rumpf, Heckhälfte", 1), "A3": ("Vorsteven mit Drachenkopf", 1), "A4": ("Ruder", 1),
    "A5": (f"Passstift (am Kamm, {D.SPARE} Ersatz)", D.N_DOWEL),
    "B1": ("Hauptdeck", 1), "B2": ("Vordeck", 1), "B3": ("Achterdeck", 1), "B4": ("Kajütdeck", 1), "B5": ("Querreling", 3),
    "B6": ("Treppe achtern (5 Stufen)", 2), "B7": ("Treppe vorne (4 Stufen)", 2), "B8": ("Grätingluke", 1), "B9": ("Leiter", 1),
    "C1": ("Vorschiff", 1), "C2": ("Achterschiff", 1), "C3": ("Kajüte", 1), "C4": ("Heckspiegel", 1), "C5": ("Rüste Fockmast, li + re", 2),
    "C6": ("Rüste Großmast, li + re", 2), "C7": ("Rüste Besanmast, li + re", 2), "C8": ("Hecklaterne", 3),
    "D1": ("Untermast Fock", 1), "D2": ("Untermast Groß", 1), "D3": ("Untermast Besan (mit Nut)", 1), "D4": ("Obermast Fock", 1),
    "D5": ("Obermast Groß", 1), "D6": ("Obermast Besan", 1), "D7": ("Mastkorb", 3), "D8": ("Bugspriet", 1), "D9": ("Rah für E1", 1),
    "D10": ("Rah für E2", 1), "D11": ("Rah für E3", 1), "D12": ("Rah für E4", 1), "D13": ("Rah für E5", 1), "D14": ("Rah für E6", 1),
    "E1": ("Focksegel", 1), "E2": ("Vormarssegel", 1), "E3": ("Großsegel, Totenkopf", 1), "E4": ("Großmarssegel, Totenkopf", 1),
    "E5": ("Bramsegel", 1), "E6": ("Kreuzsegel", 1), "E7": ("Stagsegel mit Stag", 1), "E8": ("Besansegel", 1),
    "F1": ("Kanonenrohr", 18), "F2": ("Want Fockmast", 2), "F3": ("Want Großmast", 2), "F4": ("Want Besanmast", 2),
    "F5": ("Piratenflagge", 1), "F6": ("Wimpel", 2), "F7": ("Anker", 2),
    "G1": ("Kapitän", 1), "G2": ("Pirat", 4), "G3": ("Fass", 4), "G4": ("Schatztruhe", 1), "G5": ("Beiboot", 1), "G6": ("Ankerspill", 1),
    "G7": ("Steuerrad", 1), "G8": ("Riemen", 2), "G9": ("Kiste", 2), "G10": ("Ständer-Fuß", 1), "G11": ("Stütze vorne", 1),
    "G12": ("Stütze hinten", 1), "G13": ("Steuerstand", 1),
    "H1": ("Bordwand links", 1), "H2": ("Bordwand rechts", 1), "H3": ("Bugreling links", 1), "H4": ("Bugreling rechts", 1),
    "H5": ("Achterreling links", 1), "H6": ("Achterreling rechts", 1), "H7": ("Kajütreling links", 1), "H8": ("Kajütreling rechts", 1),
    "H9": ("Lafette", 8),
}
TOTAL = sum(c for _, c in PARTS.values())

# Seitenaufbau der Libelle mit unseren Daten benutzen
L.D, L.PARTS, L.SPRUE_COL, L.KCOL, L.SPRUE_NAMES, L.TITLE = D, PARTS, SPRUE_COL, KCOL, SPRUE_NAMES, "PB PIRATENSCHIFF"
L.VIEWS = {"Rumpf": (32, -50), "Steven, Ruder & Ständer": (12, -140), "Aufbauten": (32, -45), "Heckspiegel & Decks": (36, -40),
           "Bordwände & Relinge": (36, -130), "Treppen, Luke & Leiter": (50, -70), "Rumpfkanonen": (16, -130), "Deckkanonen": (50, -120),
           "Rüsten, Anker & Laternen": (22, -135), "Crew & Ladung": (46, -60), "Masten": (18, -50), "Wanten": (18, -50),
           "Rahen & Rahsegel": (14, -145), "Bugspriet, Stag- & Besansegel": (12, -115), "Flaggen": (14, -140)}
nr_of = L.nr_of
FEW = {"Rumpfkanonen", "Deckkanonen", "Crew & Ladung", "Treppen, Luke & Leiter", "Rüsten, Anker & Laternen"}
L.STEP_ROT = {t: 1 for t in FEW}                 # je Nummer nur ein Hinweispfeil


def steps(P):
    s = lambda *n: L.sel(P, *n)
    f1 = lambda w: [n for n in P if n.startswith("F1") and w in n]
    return [
        ("Rumpf", s("A1", "A2"), [("A5", 3), ("A1", 1), ("A2", 1)],
         ["Passstifte A5 vom Kamm abknipsen (zwei sind Ersatz).",
          "3 Stifte in die Stirnfläche von A1 stecken, A2 trocken ansetzen und prüfen.",
          "Kleben und kopfüber auf eine ebene Fläche legen, bis der Kleber hält – so wird das Deck gerade."]),
        ("Steven, Ruder & Ständer", s("A3", "A4", "G10", "G11", "G12"), [("A3", 1), ("A4", 1), ("G10", 1), ("G11", 1), ("G12", 1)],
         ["Vorsteven A3 von vorne in den Schlitz am Bug schieben und kleben, der Drachenkopf schaut nach vorne.",
          "Ruder A4 mit den zwei Zapfen hinten in den Rumpf kleben.",
          "Stützen G11 (vorne) und G12 (hinten) in den Fuß G10 kleben. Rumpf nur auflegen, nicht kleben – er bleibt abnehmbar."]),
        ("Aufbauten", s("C1", "C2", "C3"), [("A5", 7), ("C1", 1), ("C2", 1), ("C3", 1)],
         ["5 Stifte oben in den Rumpf stecken (2 vorne, 3 hinten), Vorschiff C1 und Achterschiff C2 aufsetzen und kleben.",
          "2 Stifte in C2, dann Kajüte C3 darauf. Alle Türen zeigen zur Schiffsmitte.",
          "Wichtig: Die achteckigen Mastlöcher müssen frei von Kleber bleiben."]),
        ("Heckspiegel & Decks", s("C4", "B1", "B2", "B3", "B4"), [("C4", 1), ("B1", 1), ("B2", 1), ("B3", 1), ("B4", 1)],
         ["Decks mit den Plankenrillen nach oben mittig aufkleben – rundherum bleibt ein schmaler Rand für die Bordwände.",
          "Mastlöcher ausrichten: einen Mast zur Probe durchstecken.",
          "Heckspiegel C4 hinten bündig ankleben, der Totenkopf ist oben."]),
        ("Bordwände & Relinge", s(*[f"H{i}" for i in range(1, 9)]), [(f"H{i}", 1) for i in range(1, 9)],
         ["Bordwände H1 (links) und H2 (rechts) auf den Rand stellen und außen am Deck ankleben, Stückpforten näher am Deck.",
          "Bugreling H3/H4, Achterreling H5/H6 und Kajütreling H7/H8 genauso aufsetzen.",
          "Links = Backbord, rechts = Steuerbord – immer mit Blick zum Bug."]),
        ("Treppen, Luke & Leiter", s("B5", "B6", "B7", "B8", "B9"), [("B5", 3), ("B6", 2), ("B7", 2), ("B8", 1), ("B9", 1)],
         ["Treppen B6 (5 Stufen) nach hinten, B7 (4 Stufen) nach vorne – links und rechts neben die Türen.",
          "Querrelinge B5 an die Kanten von Vordeck, Achterdeck und Kajütdeck kleben, jeweils in die Mitte.",
          "Luke B8 vor das Mastloch, Leiter B9 an die Kajütwand."]),
        ("Rumpfkanonen", f1("Rumpf"), [("F1", 10)],
         ["10 Rohre F1 mit dem dicken Ende voran in die Löcher der unteren Stückpforten stecken, 5 je Seite.",
          "Mit einem Tropfen Kleber sichern, alle gleich weit herausstehen lassen."]),
        ("Deckkanonen", f1("Deck") + s("H9"), [("F1", 8), ("H9", 8)],
         ["8 Rohre F1 mit der flachen Seite in die Lafetten H9 kleben – die Mündung ragt über das Ende ohne Stufe hinaus.",
          "Fertige Kanonen von innen in die Pforten der Bordwände schieben und auf das Deck kleben."]),
        ("Rüsten, Anker & Laternen", s("C5", "C6", "C7", "C8", "F7"), [("C5", 2), ("C6", 2), ("C7", 2), ("C8", 3), ("F7", 2)],
         ["Rüsten C5–C7 außen neben den Mastlöchern ankleben, Nut nach oben: C5 am Vorschiff, C6 über den mittleren Pforten, C7 am Achterschiff.",
          "Laternen C8 in die drei Löcher am Heck stecken.",
          "Anker F7 links und rechts am Bug ankleben."]),
        ("Crew & Ladung", s("G1", "G2", "G3", "G4", "G5", "G6", "G7", "G8", "G9", "G13"),
         [("G1", 1), ("G2", 4), ("G3", 4), ("G4", 1), ("G5", 1), ("G6", 1), ("G7", 1), ("G8", 2), ("G9", 2), ("G13", 1)],
         ["Steuerrad G7 an den Steuerstand G13 kleben, vor den Besanmast stellen.",
          "Riemen G8 ins Beiboot G5 legen, Boot hinter den Großmast.",
          "Kapitän G1 (Dreispitz) und Schatztruhe G4 auf das Kajütdeck. Crew, Fässer und Kisten nach Lust und Laune verteilen.",
          "Die drei Mastlöcher frei lassen!"]),
        ("Masten", s(*[f"D{i}" for i in range(1, 8)]), [(f"D{i}", 1) for i in range(1, 7)] + [("D7", 3)],
         ["Mastkorb D7 auf jeden Untermast stecken, Obermast oben hinein: D1+D4 vorne, D2+D5 Mitte, D3+D6 hinten.",
          "Schnurgerade zusammenkleben – die Kerben für die Rahen zeigen an beiden Masthälften in dieselbe Richtung (nach vorne).",
          "Masten bis zum Anschlag in den Rumpf stecken, senkrecht ausrichten und kleben."]),
        ("Wanten", s("F2", "F3", "F4"), [("F2", 2), ("F3", 2), ("F4", 2)],
         ["Wanten unten in die Nut der Rüsten stellen, oben seitlich an den Mast kleben: F2 vorne, F3 Mitte, F4 hinten.",
          "Zuerst unten kleben, dann den Mast ausrichten und oben kleben."]),
        ("Rahen & Rahsegel", s(*[f"D{i}" for i in range(9, 15)], *D.SAILS), [(f"D{i}", 1) for i in range(9, 15)] + [(e, 1) for e in D.SAILS],
         ["Segel mit der geraden Oberkante in die Nut der Rah kleben: D9+E1, D10+E2, D11+E3, D12+E4, D13+E5, D14+E6.",
          "Der Bauch zeigt weg von der breiten flachen Seite der Rah.",
          "Rahen mit der flachen Seite in die Kerben kleben: E1/E2 vorne, E3/E4/E5 Mitte, E6 hinten."]),
        ("Bugspriet, Stag- & Besansegel", s("D8", "E7", "E8"), [("D8", 1), ("E7", 1), ("E8", 1)],
         ["Bugspriet D8 mit der Nut nach oben in das Loch am Bug stecken und kleben.",
          "Stagsegel E7 in die Nut stellen, das Stag oben über der Rah an den Fockmast kleben.",
          "Besansegel E8 hinten in die Nut des Besanmasts kleben."]),
        ("Flaggen", s("F5", "F6"), [("F5", 1), ("F6", 2)],
         ["Piratenflagge F5 oben in den Schlitz des Großmasts kleben, Wimpel F6 auf die beiden anderen Masten.",
          "Vor dem Wind segeln: Alle Flaggen wehen nach vorne."]),
    ]


def page_title(P):
    pg = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(pg)
    d.rectangle((0, 0, W, 16), fill=L.RED)
    d.text((90, 70), "PB PIRATENSCHIFF", font=L.font(104, True), fill=L.RED)
    d.text((95, 205), f"Dreimaster · 26 cm lang · 23 cm hoch · {TOTAL} Teile · {len(D.KINDS)} Gießäste", font=L.font(40), fill=L.MUTED)
    pg.paste(S.render(L.scene(P), 16, -140, fill=0.95).resize((1260, 1260)), (197, 275))
    y = 1560
    d.text((90, y), "Im Bausatz", font=L.font(44, True), fill=L.INK)
    for i, k in enumerate(D.KINDS):
        x, yy = 90 + (i % 4) * 372, y + 70 + (i // 4) * 112
        n = sum(c for nr, (_, c) in PARTS.items() if nr[0] == k)
        d.rounded_rectangle((x, yy, x + 352, yy + 98), 18, fill="#F1F1F1")
        d.text((x + 22, yy + 31), f"Spritzling {k} · {n} Teile", font=L.font(26, True), fill=KCOL[k], anchor="lm")
        d.text((x + 22, yy + 70), SPRUE_NAMES[k], font=L.font(26), fill=L.MUTED, anchor="lm")
    d.text((90, y + 312), "Werkzeug & Tipps", font=L.font(44, True), fill=L.INK)
    L.bullets(d, 95, y + 380, [
        "Seitenschneider, feine Feile oder Schleifpapier (240er), Sekundenkleber (Gel), Pinzette.",
        "Immer nur die Teile für den aktuellen Schritt abtrennen. Jedes Teil zuerst trocken anpassen, dann kleben.",
        "Rahen, Masten und Wanten sind dünn: an den Angüssen schneiden, nicht biegen. Bauzeit ca. 6–8 Stunden.",
    ], W - 190, L.font(31), gap=10)
    return pg


def finish_block(pg, d, P, y0):
    d.text((90, y0), "✓", font=L.font(110, True), fill=L.NEW)
    d.text((240, y0 + 30), "Fertig – Schiff ahoi!", font=L.font(60, True), fill=L.INK)
    d.line((90, y0 + 150, W - 90, y0 + 150), fill="#E2E2E2", width=3)
    pg.paste(S.render(L.scene(P), 14, -42, fill=0.95, bg=("#FFFFFF", "#F1F1F1")).resize((880, 880)), (70, y0 + 175))
    d.text((990, y0 + 185), "Zum Schluss:", font=L.font(34, True), fill=L.INK)
    L.bullets(d, 990, y0 + 250, [
        "Schiff auf den Ständer setzen und alle Masten noch einmal ausrichten.",
        "Zum Hochheben immer am Rumpf anfassen, nie an Masten oder Segeln.",
        "Lust auf mehr? Holzteile dunkel lasieren oder Kanten mit einem trockenen Pinsel heller betonen.",
    ], W - 70 - 990, L.font(28), gap=12, lh=40)


def make_page(k):
    """Seite k (ab 1)"""
    P = D.assembled()
    kinds = list(D.KINDS)
    if k == 1:
        pg = page_title(P)
    elif k <= 1 + len(kinds):
        pg = L.page_sprue(kinds[k - 2])
    else:
        st = steps(P)
        i = (k - 2 - len(kinds)) * 2
        done = [n for s in st[:i] for n in s[1]]
        pg = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(pg)
        d.rectangle((0, 0, W, 16), fill=L.RED)
        for j, s in enumerate(st[i:i + 2]):
            done += L.step_block(pg, d, P, i + j + 1, s, list(done), 70 + j * 1120)
        if i + 1 >= len(st):
            finish_block(pg, d, P, 70 + 1120)
    L.footer(ImageDraw.Draw(pg), k)
    return pg


def selfcheck(P):
    st = steps(P)
    used = [n for s in st for n in s[1]]
    assert sorted(used) == sorted(P), set(P) ^ set(used)
    cnt = {}
    for _, new, need, _ in st:
        for nr, c in need:
            cnt[nr] = cnt.get(nr, 0) + c
        for nr in {nr_of(n) for n in new}:
            assert dict(need)[nr] == sum(nr_of(n) == nr for n in new), nr
    for nr, (_, c) in PARTS.items():
        assert cnt.get(nr) == c - (D.SPARE if nr == "A5" else 0), (nr, cnt.get(nr), c)
    return len(st)


def main():
    n = 1 + len(D.KINDS) + (selfcheck(D.assembled()) + 1) // 2
    only = [a[6:] for a in sys.argv if a.startswith("--nur=")]
    ks = [int(x) for x in only[0].split(",")] if only else list(range(1, n + 1))
    with ProcessPoolExecutor(4, mp_context=mp.get_context("spawn")) as ex:
        pages = list(ex.map(make_page, ks))
    D.OUT.mkdir(parents=True, exist_ok=True)
    for k, p in zip(ks, pages):
        p.resize((827, 1170), Image.LANCZOS).save(D.OUT / f"{D.NAME}_bauanleitung_seite{k}.png")
    if not only:
        pdf = D.OUT / f"{D.NAME}_bauanleitung.pdf"
        pages[0].save(pdf, save_all=True, append_images=pages[1:], resolution=200)
        (D.ROOT / "public/anleitungen/pb-piratenschiff-bauanleitung.pdf").write_bytes(pdf.read_bytes())
    print("Bauanleitung:", len(pages), "Seiten,", TOTAL, "Teile")


if __name__ == "__main__":
    main()
