"""Bauanleitung PB Sternfalke (A4 hoch, PDF + PNG je Seite) -> 3d-druck/sternfalke-bausatz/
und public/anleitungen/pb-sternfalke-bauanleitung.pdf

Seiten: Titel/Werkzeug, Teileübersicht A, B, C, D, 7 Bauschritte, Fertig (Ständer).
Nutzt die Zeichen-Helfer der Doppeldecker-Anleitung.
Aufruf:  python3 3d-druck/src/bauanleitung_sternfalke.py
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).parent))
import bauanleitung_doppeldecker as BD  # noqa: E402  (Zeichen-Helfer)
import pb_sternfalke_bausatz as D  # noqa: E402

S = BD.S
font, bubble, bullets, callouts, header = BD.font, BD.bubble, BD.bullets, BD.callouts, BD.header
W, H = BD.W, BD.H
RED, INK, MUTED, NEW = BD.RED, BD.INK, BD.MUTED, BD.NEW
GREY, DARK, SMOKE = "#A9AFB5", "#3A3A3A", "#24384A"
KCOL = {"A": RED, "B": "#6F777E", "C": DARK, "D": "#2F5D8A"}
SPRUE_COL = {"A": (RED, 0.45), "B": (GREY, 0.4), "C": (DARK, 0.4), "D": ("#5B6B7A", 0.4)}

PARTS = {
    "A1": ("Rumpf, linke Hälfte", 1), "A2": ("Rumpf, rechte Hälfte", 1), "A3": ("Bodenplatte", 1),
    "A4": ("Nase", 1), "A5": ("Rückenfinne", 1), "A6": ("Heckplatte", 1), "A7": ("Canard (Vorflügel)", 2),
    "A8": ("Passstift", 7),
    "B1": ("Flügel links", 1), "B2": ("Flügel rechts", 1), "B3": ("Waffenkapsel oben", 2), "B4": ("Waffenkapsel unten, links + rechts", 2),
    "B5": ("Raketenwerfer", 2), "B6": ("Laserkanone", 2), "B7": ("Panzerplatte", 2),
    "C1": ("Triebwerksgondel oben", 2), "C2": ("Triebwerksgondel unten, links + rechts", 2), "C3": ("Ansaugring", 2),
    "C4": ("Lüfterrad", 2), "C5": ("Schubdüse", 2), "C6": ("Düsenkegel", 2), "C7": ("Kühlmanschette", 2),
    "C8": ("Triebwerksfinne", 2),
    "D1": ("Cockpit-Kanzel", 1), "D2": ("Bugbein", 1), "D3": ("Hauptbein", 2), "D4": ("Ständer-Fuß", 1),
    "D5": ("Ständer-Stab", 1), "D6": ("Kugelpfanne", 1), "D7": ("Klemmring", 1),
}
SPRUE_NAMES = {"A": "Rumpf", "B": "Flügel & Waffen", "C": "Triebwerke", "D": "Kanzel, Fahrwerk & Ständer"}
nr_of, sel = BD.nr_of, BD.sel


def steps(P):
    return [
        ("Rumpf schließen", sel(P, "A1", "A2", "A4"), [("A1", 1), ("A2", 1), ("A8", 7), ("A4", 1)],
         ["6 Passstifte A8 in die Löcher von A1 stecken, A2 trocken aufsetzen – die Hälften müssen spaltfrei schließen.",
          "Teilungsfläche dünn kleben und zusammendrücken. Die seitlichen Schlitze für Flügel und Canards frei halten!",
          "7. Passstift A8 in das Loch vorne am Rumpf, Nase A4 aufstecken und kleben."]),
        ("Heck, Finne & Kanzel", sel(P, "A6", "A5", "A7", "D1"), [("A6", 1), ("A5", 1), ("A7", 2), ("D1", 1)],
         ["Heckplatte A6 mit den drei Düsenringen nach hinten auf das Rumpfende kleben.",
          "Rückenfinne A5 von oben in den Schlitz am Rücken kleben, senkrecht ausrichten.",
          "Canards A7 seitlich vorne in die Schlitze schieben und kleben. Kanzel D1 auf die Auflage über dem Cockpit kleben."]),
        ("Bodenplatte & Fahrwerk", sel(P, "A3", "D2", "D3"), [("A3", 1), ("D2", 1), ("D3", 2)],
         ["Bodenplatte A3 mit den zwei Zapfen in die Löcher unten am Rumpf setzen und kleben.",
          "Das viereckige Loch in der Mitte bleibt frei – dort kommt später der Ständer hinein.",
          "Bugbein D2 vorne, Hauptbeine D3 hinten einstecken. Nur stecken, wenn er meistens am Ständer steht – dann kannst du sie abnehmen."]),
        ("Flügel", sel(P, "B1", "B2", "B7", "B5"), [("B1", 1), ("B2", 1), ("B7", 2), ("B5", 2)],
         ["Flügel B1 (links) und B2 (rechts) mit der Lasche seitlich in die großen Schlitze schieben, bis sie am Rumpf anliegen.",
          "Von vorne prüfen: beide Flügel gerade und auf gleicher Höhe? Dann Lasche verkleben.",
          "Panzerplatten B7 oben auf die Flügel kleben, Raketenwerfer B5 unten mittig unter die Flügel."]),
        ("Waffenkapseln", sel(P, "B4", "B3", "B6"), [("B4", 2), ("B3", 2), ("B6", 2)],
         ["Die zwei Unterteile B4 sind spiegelverkehrt (links/rechts): vorher anhalten – die schräge Tasche muss genau zur Flügelspitze passen.",
          "Unterteil B4 von unten an die Flügelspitze setzen – der Flügel liegt in der Tasche.",
          "Oberteil B3 von oben aufsetzen und beide Hälften verkleben (sie umschließen den Flügel).",
          "Laserkanonen B6 vorne in die Bohrung der Kapseln stecken und kleben."]),
        ("Triebwerksgondeln", sel(P, "C2", "C1", "C8"), [("C2", 2), ("C1", 2), ("C8", 2)],
         ["Auch die zwei C2 sind spiegelverkehrt (links/rechts): die Tasche folgt der Flügelschräge – erst ohne Kleber anhalten.",
          "Gondel-Unterteil C2 von unten an den Flügel setzen – die Tasche umschließt den Flügel, vorne und hinten sitzen die runden Öffnungen über den Aussparungen.",
          "Oberteil C1 von oben aufsetzen, Hälften verkleben.",
          "Triebwerksfinnen C8 oben in die Schlitze der Gondeln kleben."]),
        ("Ansaugung & Düsen", sel(P, "C4", "C3", "C5", "C6", "C7"), [("C4", 2), ("C3", 2), ("C5", 2), ("C6", 2), ("C7", 2)],
         ["Lüfterrad C4 vorne ganz in die Ansaugöffnung schieben und am Grund kleben, Ansaugring C3 vorne auf die Gondel.",
          "Schubdüse C5 hinten in die Bohrung stecken, Düsenkegel C6 in die Düse kleben.",
          "Kühlmanschette C7 hinten über die Gondel schieben, bis sie an der Finne anliegt."]),
    ]


def color(n):
    k = nr_of(n)
    if k == "D1":
        return SMOKE, 0.25
    if k in ("A5", "A7", "B7", "C8"):
        return RED, 0.5
    if k[0] == "A":
        return GREY, 0.45
    if k[0] == "B":
        return "#C9CDD1", 0.4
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
    d.text((W - 90, H - 70), f"PB STERNFALKE · Seite {k}", font=font(26), fill=MUTED, anchor="ra")


def page_title(P):
    pg = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(pg)
    d.rectangle((0, 0, W, 16), fill=RED)
    d.text((90, 70), "PB STERNFALKE", font=font(104, True), fill=RED)
    d.text((95, 205), "Schwerer Raumjäger · 15 × 18 cm · 51 Teile · 4 Gießäste", font=font(40), fill=MUTED)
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
        "Jedes Teil zuerst trocken anpassen, dann kleben. Ober- und Unterteile von Gondeln und Kapseln umschließen den Flügel.",
        "Die Nummer steht auf dem runden Schild am Gießast. Bauzeit: ca. 3–4 Stunden.",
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
        if seen[nr] > 2 and nr == "A8":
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


VIEWS = {"Rumpf schließen": (22, -35), "Heck, Finne & Kanzel": (24, 35), "Bodenplatte & Fahrwerk": (-28, -40),
         "Flügel": (30, -30), "Waffenkapseln": (26, -35), "Triebwerksgondeln": (26, 30), "Ansaugung & Düsen": (16, -125)}
# die zweite Hälfte der Ansaug-/Düsenteile liegt auf der abgewandten Seite – Hinweis-Blasen nur für eine Seite
STEP_ROT = {"Ansaugung & Düsen": True}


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
    ship, stand = D.tilted_on_stand(P, 10.0)
    sc = scene(ship, [(D.to_tm(m), DARK, 0.35) for m in stand.values()])
    im = S.render(sc, 18, -40, fill=0.92, bg=("#FFFFFF", "#F1F1F1")).resize((880, 880))
    pg.paste(im, (70, y0 + 175))
    rx = 990
    d.text((rx, y0 + 185), "Ständer D4–D7:", font=font(34, True), fill=INK)
    bullets(d, rx, y0 + 250, [
        "Stab D5 in die Kugelpfanne D6 kleben, Klemmring D7 lose über die Pfanne schieben.",
        "Pfanne auf die Kugel am Fuß D4 drücken (schnappt ein), Neigung einstellen, Ring nach unten drücken – hält.",
        "Landebeine abziehen und den Sternfalken mit dem viereckigen Loch in der Bodenplatte auf den Stab stecken (nicht kleben).",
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
    pub = D.ROOT / "public/anleitungen/pb-sternfalke-bauanleitung.pdf"
    pub.write_bytes(pdf.read_bytes())
    for k, p in enumerate(pages, 1):
        p.resize((827, 1170), Image.LANCZOS).save(D.OUT / f"{D.NAME}_bauanleitung_seite{k}.png")
    print("Bauanleitung:", len(pages), "Seiten")


if __name__ == "__main__":
    main()
