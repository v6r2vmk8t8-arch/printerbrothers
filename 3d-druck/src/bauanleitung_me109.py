"""Bauanleitung PB Me 109 (A4 hoch, PDF + PNG je Seite) -> 3d-druck/me109-bausatz/
und public/anleitungen/pb-me109-bauanleitung.pdf

Seiten: Titel/Werkzeug, Teileübersicht A, B, C, D, 8 Bauschritte, Fertig (Ständer).
Nutzt die Zeichen-Helfer der Doppeldecker-Anleitung.
Aufruf:  python3 3d-druck/src/bauanleitung_me109.py
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).parent))
import bauanleitung_doppeldecker as BD  # noqa: E402  (Zeichen-Helfer)
import pb_me109_bausatz as D  # noqa: E402

S = BD.S
font, bubble, bullets, callouts, header = BD.font, BD.bubble, BD.bullets, BD.callouts, BD.header
W, H = BD.W, BD.H
RED, INK, MUTED, NEW = BD.RED, BD.INK, BD.MUTED, BD.NEW
GREY, DARK, SMOKE = "#8E99A3", "#3A3A3A", "#24384A"
KCOL = {"A": RED, "B": "#6F777E", "C": DARK, "D": "#2F5D8A"}
SPRUE_COL = {"A": (GREY, 0.45), "B": (GREY, 0.4), "C": (DARK, 0.4), "D": ("#5B6B7A", 0.4)}
TITLE = "PB ME 109"

PARTS = {
    "A1": ("Rumpf, linke Hälfte", 1), "A2": ("Rumpf, rechte Hälfte", 1), "A3": ("Seitenruder", 1),
    "A4": ("Höhenleitwerk", 1), "A5": ("Höhenruder, links + rechts", 2), "A6": ("Ölkühler", 1),
    "A7": ("Lader-Lufteinlass (links)", 1), "A8": ("Auspuff, links + rechts", 2), "A9": ("Passstift", 6),
    "A10": ("Antennenmast", 1),
    "B1": ("Flügel links", 1), "B2": ("Flügel rechts", 1), "B3": ("Querruder, links + rechts", 2),
    "B4": ("Landeklappe, links + rechts", 2), "B5": ("Kühler, links + rechts", 2),
    "C1": ("Propeller mit Spinner", 1), "C2": ("Propellerwelle", 1), "C3": ("Stellring", 3),
    "C4": ("Fahrwerksbein, links + rechts", 2), "C5": ("Fahrwerksklappe, links + rechts", 2), "C6": ("Rad", 2),
    "C7": ("Radachse", 2), "C8": ("Spornrad", 1),
    "D1": ("Kanzel", 1), "D2": ("Ständer-Fuß", 1), "D3": ("Ständer-Stab", 1), "D4": ("Kugelpfanne", 1), "D5": ("Klemmring", 1),
}
SPRUE_NAMES = {"A": "Rumpf & Leitwerk", "B": "Flügel", "C": "Propeller & Fahrwerk", "D": "Kanzel & Ständer"}
nr_of, sel = BD.nr_of, BD.sel


def steps(P):
    return [
        ("Propellerwelle & Rumpf", sel(P, "C2", "C3", "A1", "A2"), [("C2", 1), ("C3", 1), ("A9", 6), ("A1", 1), ("A2", 1)],
         ["Welle C2 von vorne durch die Bohrung der Nase von A1 stecken, Stellring C3 in der Tasche auf das Wellenende drücken (nicht kleben!).",
          "6 Passstifte A9 in A1 stecken, A2 trocken aufsetzen – die Welle muss sich leicht drehen.",
          "Teilungsfläche dünn kleben, zusammendrücken. Kein Kleber an Welle und Stellring."]),
        ("Leitwerk", sel(P, "A4", "A5", "A3"), [("A4", 1), ("A5", 2), ("A3", 1)],
         ["Höhenleitwerk A4 seitlich durch das Fenster im Heck schieben, mittig ausrichten, kleben.",
          "Höhenruder A5 hinten auf die schmale Auflage kleben – die zwei A5 sind spiegelverkehrt (links/rechts).",
          "Seitenruder A3 mit den zwei Zapfen hinten in die Flosse stecken und kleben."]),
        ("Motor-Details", sel(P, "A6", "A7", "A8"), [("A6", 1), ("A7", 1), ("A8", 2)],
         ["Ölkühler A6 unten auf die flache Stelle unter der Nase kleben.",
          "Lader-Lufteinlass A7 auf die flache Stelle an der LINKEN Rumpfseite, Öffnung nach vorne.",
          "Auspuffreihen A8 links und rechts auf die flachen Stellen hinter dem Propeller – Stutzen zeigen nach hinten."]),
        ("Flügel", sel(P, "B1", "B2", "B5"), [("B1", 1), ("B2", 1), ("B5", 2)],
         ["Flügel B1 (links) und B2 (rechts) mit der Lasche seitlich in die Schlitze unten am Rumpf schieben.",
          "Von vorne prüfen: beide Flügel steigen nach außen gleich an (V-Form). Hinten unter dem Rumpf stoßen sie zusammen – dort mitkleben.",
          "Kühler B5 unten auf die Flügel kleben, Lamellen vorne. Die zwei B5 sind spiegelverkehrt."]),
        ("Querruder & Landeklappen", sel(P, "B3", "B4"), [("B3", 2), ("B4", 2)],
         ["Querruder B3 außen, Landeklappen B4 innen auf die Auflagen an der Flügelhinterkante kleben.",
          "B3 und B4 gibt es jeweils links und rechts (spiegelverkehrt): erst trocken anhalten – die Schräge muss zur Flügelkante passen."]),
        ("Fahrwerk", sel(P, "C4", "C5", "C8"), [("C4", 2), ("C5", 2), ("C8", 1)],
         ["Fahrwerksbeine C4 mit dem Zapfen in die Löcher unter den Flügeln stecken: das Rad-Ende zeigt schräg nach außen.",
          "Fahrwerksklappen C5 außen auf die Beine kleben.",
          "Spornrad C8 hinten unten in das Loch am Rumpf stecken und kleben."]),
        ("Räder", sel(P, "C7", "C6") + [n for n in P if n.startswith("C3 Stellring Rad")], [("C7", 2), ("C6", 2), ("C3", 2)],
         ["Radachse C7 von außen durch das Loch im Bein schieben, Rad C6 innen fest aufdrücken (Abflachung beachten).",
          "Stellring C3 außen auf das Achsende drücken – das Rad muss sich frei drehen. Nicht kleben!"]),
        ("Kanzel & Propeller", sel(P, "D1", "A10", "C1"), [("D1", 1), ("A10", 1), ("C1", 1)],
         ["Kanzel D1 auf die flache Auflage über dem Cockpit kleben.",
          "Antennenmast A10 hinter der Kanzel in das Loch stecken und kleben.",
          "Propeller C1 vorne auf die Welle drücken (Abflachung beachten), nicht kleben – anblasen, er dreht sich!"]),
    ]


def color(n):
    k = nr_of(n)
    if k == "D1":
        return SMOKE, 0.25
    if k in ("A3", "C1"):
        return RED, 0.5
    if k[0] in "AB":
        return GREY, 0.45
    return DARK, 0.4


def scene(P, extra=()):
    return [(D.to_tm(m),) + color(n) for n, m in P.items()] + list(extra)


def chip(d, x, y, nr, cnt):
    txt = f"{cnt}× {nr}" if cnt > 1 else nr
    f = font(32, True)
    w = d.textlength(txt, font=f) + 34
    d.rounded_rectangle((x, y, x + w, y + 52), 26, fill=KCOL[nr[0]])
    d.text((x + w / 2, y + 26), txt, font=f, fill="white", anchor="mm")
    return x + w + 12


def footer(d, k):
    d.text((W - 90, H - 70), f"{TITLE} · Seite {k}", font=font(26), fill=MUTED, anchor="ra")


def page_title(P):
    pg = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(pg)
    d.rectangle((0, 0, W, 16), fill=RED)
    d.text((90, 70), TITLE, font=font(104, True), fill=RED)
    d.text((95, 205), "Klassisches Jagdflugzeug · ca. 1:60 · 15 × 16 cm · 44 Teile · 4 Gießäste", font=font(40), fill=MUTED)
    hero = S.render(scene(P), 24, -40, fill=0.9).resize((1300, 1300))
    pg.paste(hero, (177, 265))
    y = 1580
    d.text((90, y), "Im Bausatz", font=font(44, True), fill=INK)
    counts = {}
    for k in "ABCD":
        counts[k] = sum(c for nr, (_, c) in PARTS.items() if nr[0] == k)
    for i, k in enumerate("ABCD"):
        x = 90 + i * 372
        d.rounded_rectangle((x, y + 70, x + 352, y + 170), 18, fill="#F1F1F1")
        d.text((x + 22, y + 102), f"Spritzling {k}", font=font(30, True), fill=KCOL[k], anchor="lm")
        d.text((x + 22, y + 142), f"{SPRUE_NAMES[k].split(',')[0].split(' &')[0]} · {counts[k]} Teile", font=font(26), fill=MUTED, anchor="lm")
    d.text((90, y + 210), "Werkzeug & Tipps", font=font(44, True), fill=INK)
    bullets(d, 95, y + 280, [
        "Seitenschneider, feine Feile oder Schleifpapier (240er), Sekundenkleber (Gel), evtl. Pinzette.",
        "Teile ein Stück vom Teil entfernt abtrennen, Rest bündig nachschneiden – nicht abbrechen.",
        "Jedes Teil zuerst trocken anpassen, dann kleben. Teile mit „links + rechts“ sind spiegelverkehrt – nicht vertauschen.",
        "Die Nummer steht auf dem runden Schild am Gießast. Propeller und Räder drehen sich – dort nicht kleben. Bauzeit ca. 3 Stunden.",
    ], W - 190, font(31), gap=10)
    return pg


def page_sprue(kind):
    plate, placed, _, Wf, Hf = D.build_sprue(kind)
    col, g = SPRUE_COL[kind]
    items = [(k, v) for k, v in PARTS.items() if k.startswith(kind)]
    ncol = 2
    rows = (len(items) + ncol - 1) // ncol
    isz = min(1480, H - 220 - 140 - 110 - rows * 62 - 40)
    old = S.SIZE; S.SIZE = isz
    im = S.render([(D.to_tm(plate), col, g)], 89.5, -90, fill=0.98, bg=("#FFFFFF", "#F1F1F1"))
    proj = S.render.project
    S.SIZE = old
    pg = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(pg)
    header(d, f"Teileübersicht Spritzling {kind}", f"{SPRUE_NAMES[kind]} – {len(placed)} Teile")
    x0, y0 = (W - isz) // 2, 220
    pg.paste(im, (x0, y0))
    seen = {}
    for m, nr in placed:
        bb = m.bounding_box()
        seen[nr] = seen.get(nr, 0) + 1
        if seen[nr] > 2 and nr == "A9":
            continue
        (px, py), = proj([((bb[0] + bb[3]) / 2, (bb[1] + bb[4]) / 2, bb[5])])
        small = min(bb[3] - bb[0], bb[4] - bb[1]) < 6
        bubble(d, x0 + px, y0 + py, nr, 18 if small else 24, KCOL[kind])
    y = y0 + isz + 30
    d.text((90, y), "Teileliste", font=font(42, True), fill=INK)
    y += 70
    cw = (W - 180) // ncol
    for i, (nr, (name, cnt)) in enumerate(items):
        cx = 90 + (i // rows) * cw
        cy = y + (i % rows) * 62
        bubble(d, cx + 28, cy + 26, nr, 25, KCOL[kind])
        d.text((cx + 70, cy + 26), name, font=font(29), fill=INK, anchor="lm")
        d.text((cx + cw - 24, cy + 26), f"{cnt}×", font=font(29, True), fill=MUTED, anchor="rm")
    return pg


VIEWS = {"Propellerwelle & Rumpf": (22, -35), "Leitwerk": (26, 40), "Motor-Details": (-12, -70),
         "Flügel": (-28, -40), "Querruder & Landeklappen": (40, 30), "Fahrwerk": (-22, -50), "Räder": (-10, -60),
         "Kanzel & Propeller": (22, -40)}
STEP_ROT = {}


def step_block(pg, d, P, k, step, done, y0):
    title, new, need, text = step
    elev, azim = VIEWS.get(title, (26, -52))
    d.text((90, y0), str(k), font=font(120, True), fill=RED)
    d.text((240, y0 + 30), title, font=font(60, True), fill=INK)
    d.line((90, y0 + 150, W - 90, y0 + 150), fill="#E2E2E2", width=3)
    size = 880
    parts = [(D.to_tm(P[n]),) + color(n) for n in done] + [(D.to_tm(P[n]), NEW, 0.5) for n in new]
    old = S.SIZE; S.SIZE = size
    im = S.render(parts, elev, azim, fill=0.86, bg=("#FFFFFF", "#F2F2F2"))
    proj = S.render.project
    S.SIZE = old
    ix, iy = 70, y0 + 175
    pg.paste(im, (ix, iy))
    pts, cnt = [], {}
    for n in new:
        nr = nr_of(n)
        cnt[nr] = cnt.get(nr, 0) + 1
        if cnt[nr] > (1 if title in STEP_ROT else 2):
            continue
        b = P[n].bounding_box()
        c = np.array([[(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2]])
        pts.append((tuple(proj(c)[0]), nr))
    callouts(d, (ix, iy), size, pts, 25)
    rx = 990
    d.text((rx, iy + 10), "Du brauchst:", font=font(34, True), fill=INK)
    x, yy = rx, iy + 70
    for nr, c in need:
        w = d.textlength(f"{c}× {nr}" if c > 1 else nr, font=font(32, True)) + 46
        if x + w > W - 70:
            x, yy = rx, yy + 66
        x = chip(d, x, yy, nr, c)
    yy = bullets(d, rx, yy + 90, text, W - 70 - rx, font(28), gap=12, lh=40)
    d.text((rx, min(yy + 10, iy + size - 40)), "grün = neue Teile in diesem Schritt", font=font(26), fill=NEW)
    return new


def finish_block(pg, d, P, y0):
    d.text((90, y0), "✓", font=font(110, True), fill=NEW)
    d.text((240, y0 + 30), "Fertig!", font=font(60, True), fill=INK)
    d.line((90, y0 + 150, W - 90, y0 + 150), fill="#E2E2E2", width=3)
    ship, stand = D.tilted_on_stand(P, 8.0)
    sc = scene(ship, [(D.to_tm(m), DARK, 0.35) for m in stand.values()])
    im = S.render(sc, 18, -40, fill=0.92, bg=("#FFFFFF", "#F1F1F1")).resize((880, 880))
    pg.paste(im, (70, y0 + 175))
    rx = 990
    d.text((rx, y0 + 185), "Ständer D2–D5:", font=font(34, True), fill=INK)
    bullets(d, rx, y0 + 250, [
        "Stab D3 in die Kugelpfanne D4 kleben, Klemmring D5 lose über die Pfanne schieben.",
        "Pfanne auf die Kugel am Fuß D2 drücken (schnappt ein), Neigung einstellen, Ring nach unten drücken – hält.",
        "Die Me 109 mit dem Loch unten am Rumpf (hinter den Flügeln) auf den Stab stecken – nicht kleben. Sie steht auch auf dem eigenen Fahrwerk.",
    ], W - 70 - rx, font(28), gap=12, lh=40)


def build_pages():
    P = D.assembled()
    pages = [page_title(P)] + [page_sprue(k) for k in "ABCD"]
    done = []
    st = steps(P)
    for i in range(0, len(st), 2):
        pg = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(pg)
        d.rectangle((0, 0, W, 16), fill=RED)
        for j, s in enumerate(st[i:i + 2]):
            done += step_block(pg, d, P, i + j + 1, s, list(done), 70 + j * 1120)
        if len(st[i:i + 2]) == 1:
            finish_block(pg, d, P, 70 + 1120)
        pages.append(pg)
    if len(st) % 2 == 0:
        pg = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(pg)
        d.rectangle((0, 0, W, 16), fill=RED)
        finish_block(pg, d, P, 70)
        pages.append(pg)
    for k, pg in enumerate(pages, 1):
        footer(ImageDraw.Draw(pg), k)
    return pages


def main():
    D.OUT.mkdir(parents=True, exist_ok=True)
    pages = build_pages()
    for old in D.OUT.glob(f"{D.NAME}_bauanleitung_seite*.png"):
        old.unlink()
    pdf = D.OUT / f"{D.NAME}_bauanleitung.pdf"
    pages[0].save(pdf, save_all=True, append_images=pages[1:], resolution=200)
    pub = D.ROOT / "public/anleitungen/pb-me109-bauanleitung.pdf"
    pub.write_bytes(pdf.read_bytes())
    for k, p in enumerate(pages, 1):
        p.resize((827, 1170), Image.LANCZOS).save(D.OUT / f"{D.NAME}_bauanleitung_seite{k}.png")
    print("Bauanleitung:", len(pages), "Seiten")


if __name__ == "__main__":
    main()
