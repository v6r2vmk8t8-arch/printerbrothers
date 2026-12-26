"""Bauanleitung PB Libelle (A4 hoch, PDF + PNG je Seite) -> 3d-druck/libelle-bausatz/
und public/anleitungen/pb-libelle-bauanleitung.pdf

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
import pb_libelle_bausatz as D  # noqa: E402

S = BD.S
font, bubble, bullets, callouts, header = BD.font, BD.bubble, BD.bullets, BD.callouts, BD.header
W, H = BD.W, BD.H
RED, INK, MUTED, NEW = BD.RED, BD.INK, BD.MUTED, BD.NEW
GREY, DARK, SMOKE = "#8E99A3", "#3A3A3A", "#24384A"
KCOL = {"A": "#7C858D", "B": "#2E8B3A", "C": DARK, "D": "#2F5D8A"}
SPRUE_COL = {"A": ("#D5D9DC", 0.45), "B": ("#3FAE49", 0.4), "C": (DARK, 0.4), "D": ("#5B6B7A", 0.4)}
TITLE = "PB LIBELLE"

PARTS = {
    "A1": ("Rumpf, linke Hälfte", 1), "A2": ("Rumpf, rechte Hälfte", 1), "A3": ("Bugspitze", 1), "A4": ("Rückenkamm", 1),
    "A5": ("Sensorkuppel", 2), "A6": ("Bugzange, links + rechts", 2), "A7": ("Passstift", 8),
    "B1": ("Vorderflügel links", 1), "B2": ("Vorderflügel rechts", 1), "B3": ("Hinterflügel links", 1),
    "B4": ("Hinterflügel rechts", 1), "B5": ("Gelenkstift", 4), "B6": ("Flügelmal", 4),
    "C1": ("Triebwerk", 1), "C2": ("Düsenstern", 1), "C3": ("Düsenkegel", 1), "C4": ("Schwanzanhang, links + rechts", 2),
    "C5": ("Segmentring groß", 1), "C6": ("Segmentring mittel", 1), "C7": ("Segmentring klein", 1),
    "C8": ("Bugbein", 1), "C9": ("Hauptbein, links + rechts", 2),
    "D1": ("Kanzel", 1), "D2": ("Ständer-Fuß", 1), "D3": ("Ständer-Stab", 1), "D4": ("Kugelpfanne", 1), "D5": ("Klemmring", 1),
}
SPRUE_NAMES = {"A": "Rumpf & Kopf", "B": "Flügel & Gelenke", "C": "Heck & Beine", "D": "Kanzel & Ständer"}
nr_of, sel = BD.nr_of, BD.sel


def steps(P):
    return [
        ("Rumpf", sel(P, "A1", "A2"), [("A7", 6), ("A1", 1), ("A2", 1)],
         ["6 Passstifte A7 in die Löcher von A1 stecken, A2 trocken aufsetzen und ausrichten.",
          "Teilungsfläche dünn kleben, zusammendrücken. Die seitlichen Gelenkböcke bleiben frei von Kleber."]),
        ("Kopf", sel(P, "A3", "A5", "A6"), [("A3", 1), ("A7", 1), ("A5", 2), ("A6", 2)],
         ["Passstift A7 vorne in die Nase stecken, Bugspitze A3 aufstecken und kleben.",
          "Sensorkuppeln A5 auf die runden flachen Stellen links und rechts am Kopf kleben.",
          "Bugzangen A6 unten auf die flache Stelle unter dem Kopf kleben – die zwei A6 sind spiegelverkehrt."]),
        ("Rückenkamm & Segmentringe", sel(P, "A4", "C5", "C6", "C7"), [("A4", 1), ("C5", 1), ("C6", 1), ("C7", 1)],
         ["Rückenkamm A4 mit den zwei Zapfen oben in die Löcher zwischen den Gelenkböcken stecken und kleben.",
          "Segmentringe von hinten über den Schwanz schieben: zuerst C5 (groß), dann C6, dann C7 (klein).",
          "Jeder Ring rutscht bis zu seiner Stelle und klemmt dort – mit einem Tropfen Kleber sichern."]),
        ("Triebwerk", sel(P, "C1", "C2", "C3", "C4"), [("A7", 1), ("C1", 1), ("C2", 1), ("C3", 1), ("C4", 2)],
         ["Passstift A7 hinten in den Schwanz stecken, Triebwerk C1 aufstecken und kleben.",
          "Düsenstern C2 in die Düse kleben, Düsenkegel C3 mittig darauf.",
          "Schwanzanhänge C4 links und rechts auf die flachen Stellen am Triebwerk kleben, Spitzen zeigen nach hinten oben."]),
        ("Vorderflügel", sel(P, "B1", "B2") + [n for n in P if n.startswith("B5") and "vorne" in n], [("B1", 1), ("B2", 1), ("B5", 2)],
         ["Flügel B1/B2 mit dem Gelenkauge von außen zwischen die vorderen Wangen schieben – die kleine Nase am Auge zeigt nach vorne in die Nut.",
          "Gelenkstift B5 von vorne durch Wange, Auge und hintere Wange drücken (geht stramm).",
          "Nur den Stiftkopf mit einem Tropfen an die Wange kleben – NIE das Flügelauge, sonst klappt nichts mehr."]),
        ("Hinterflügel", sel(P, "B3", "B4") + [n for n in P if n.startswith("B5") and "hinten" in n], [("B3", 1), ("B4", 1), ("B5", 2)],
         ["Hinterflügel B3/B4 genauso in die hinteren Gelenkböcke setzen, Stift B5 von vorne durchdrücken, nur den Kopf kleben.",
          "Klapp-Test: Vorderflügel gehen nach oben, Hinterflügel nach unten – je 22° bis zum Anschlag (Flug-Stellung, X-Form). Flach = Parken."]),
        ("Flügelmale & Beine", sel(P, "B6", "C8", "C9"), [("B6", 4), ("C8", 1), ("C9", 2)],
         ["Flügelmale B6 in die Vertiefungen nahe den Flügelspitzen kleben (die längeren gehören auf die Vorderflügel).",
          "Bugbein C8 vorne unten, Hauptbeine C9 hinten unten in die Löcher stecken und kleben – die Füße zeigen nach außen."]),
        ("Kanzel", sel(P, "D1"), [("D1", 1)],
         ["Kanzel D1 in die passende Mulde oben auf dem Kopf kleben – die Mittelstrebe zeigt nach vorne.",
          "Zum Parken Flügel flach legen: dann steht die Libelle auf ihren Beinen."]),
    ]


def color(n):
    """jedes Teil in der Farbe seines Gießasts – so, wie es wirklich gedruckt wird."""
    return SPRUE_COL[nr_of(n)[0]]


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
    d.text((95, 205), "Vierflügel-Jäger mit Klappflügeln · 18 × 19 cm · 44 Teile · 4 Gießäste", font=font(40), fill=MUTED)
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
        "Die Nummer steht auf dem runden Schild am Gießast. Die Flügelgelenke müssen beweglich bleiben – dort nicht kleben. Bauzeit ca. 3–4 Stunden.",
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
    header(d, f"Teileübersicht Spritzling {kind}", f"{SPRUE_NAMES[kind]} – {getattr(D, "n_parts", len)(placed)} Teile")
    x0, y0 = (W - isz) // 2, 220
    pg.paste(im, (x0, y0))
    seen = {}
    for m, nr in placed:
        bb = m.bounding_box()
        seen[nr] = seen.get(nr, 0) + 1
        if seen[nr] > 2 and nr == "A7":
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


VIEWS = {"Rumpf": (24, -40), "Kopf": (-14, -55), "Rückenkamm & Segmentringe": (30, 45), "Triebwerk": (22, 140),
         "Vorderflügel": (28, -55), "Hinterflügel": (28, 55), "Flügelmale & Beine": (-24, -45), "Kanzel": (26, -40)}
STEP_ROT = {}


def step_block(pg, d, P, k, step, done, y0):
    title, new, need, text = step
    elev, azim = VIEWS.get(title, (26, -52))
    d.text((90, y0 if k < 10 else y0 + 24), str(k), font=font(120 if k < 10 else 90, True), fill=RED)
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
    ship, stand = D.tilted_on_stand(D.assembled(flug=True), 8.0)
    sc = scene(ship, [(D.to_tm(m),) + SPRUE_COL["D"] for m in stand.values()])
    im = S.render(sc, 18, -40, fill=0.92, bg=("#FFFFFF", "#F1F1F1")).resize((880, 880))
    pg.paste(im, (70, y0 + 175))
    rx = 990
    d.text((rx, y0 + 185), "Ständer D2–D5:", font=font(34, True), fill=INK)
    bullets(d, rx, y0 + 250, [
        "Stab D3 in die Kugelpfanne D4 kleben, Klemmring D5 lose über die Pfanne schieben.",
        "Pfanne auf die Kugel am Fuß D2 drücken (schnappt ein), Neigung einstellen, Ring nach unten drücken – hält.",
        "Flügel in Flug-Stellung klappen (X-Form), Libelle mit dem Loch unten zwischen den Flügelpaaren auf den Stab stecken – nicht kleben.",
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
    pub = D.ROOT / "public/anleitungen/pb-libelle-bauanleitung.pdf"
    pub.write_bytes(pdf.read_bytes())
    for k, p in enumerate(pages, 1):
        p.resize((827, 1170), Image.LANCZOS).save(D.OUT / f"{D.NAME}_bauanleitung_seite{k}.png")
    print("Bauanleitung:", len(pages), "Seiten")


if __name__ == "__main__":
    main()
