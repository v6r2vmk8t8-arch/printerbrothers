"""Faltschachtel aus 3 A4-Blättern für die Modellbausätze (Druck-PDF + Vorschau).

  python3 3d-druck/src/verpackung.py [sternfalke|doppeldecker|me109|libelle|formel|alle]

Aufbau (Innenmaß B x B x H, B = 184 mm; H je nach Bausatz):
  Blatt 1  Mantel oben:  Klebelasche | DECKEL | VORDERSEITE | Klebelasche
  Blatt 2  Mantel unten: BODEN | RÜCKSEITE   (+ Faltanleitung)
  Blatt 3  zwei Stülpdeckel für die offenen Enden (einer festkleben, einer zum Öffnen)
Mantel = Band rund um die Gießäste, die Enden werden mit den Stülpdeckeln verschlossen.
Ausgabe: <bausatz-ordner>/<name>_verpackung.pdf, _verpackung_blatt<n>.png, Flächen-PNGs für die 3D-Vorschau.
"""
import sys
from pathlib import Path

import qrcode
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[2]
DPI = 300
PX = DPI / 25.4                              # px pro mm
A4 = (210.0, 297.0)
B = 184.0                                    # Innenmaß Breite/Tiefe (Gießäste bis 178 mm + Anleitung A6)
TAB = 15.0                                   # Klebelasche
CAP_F = 16.0                                 # Laschenhöhe Stülpdeckel
SAFE = CAP_F + 4.0                           # links/rechts verdeckt der Stülpdeckel den Mantel: dort nichts Wichtiges
SITE = "https://printerbrothers.netlify.app"
SITE_TXT = "printerbrothers.netlify.app"
DARK, GREEN, WHITE, GREY = "#0B0B0C", "#39FF14", "#FFFFFF", "#9AA0A6"
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FR = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
FM = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"

KITS = {
    "sternfalke": dict(name="PB STERNFALKE", sub="Schwerer Raumjäger · Modellbausatz", teile=51, aeste="ABCD", H=60.0,
                       masse="Länge 15 cm · Spannweite 18 cm", dir="sternfalke-bausatz", stem="pb-sternfalke-bausatz",
                       pdf="/anleitungen/pb-sternfalke-bauanleitung.pdf", foto="schachtel-1", foto2="foto-2"),
    "doppeldecker": dict(name="PB DOPPELDECKER", sub="Flugzeug · Modellbausatz", teile=47, aeste="ABC", H=38.0,
                         masse="Länge 14 cm · Spannweite 15 cm", dir="doppeldecker-bausatz", stem="pb-doppeldecker-bausatz",
                         pdf="/anleitungen/pb-doppeldecker-bauanleitung.pdf", foto="schachtel-1", foto2="foto-2"),
    "me109": dict(name="PB ME 109", sub="Jagdflugzeug ca. 1:60 · Modellbausatz", teile=44, aeste="ABCD", H=45.0,
                  masse="Länge 15 cm · Spannweite 16 cm", dir="me109-bausatz", stem="pb-me109-bausatz",
                  pdf="/anleitungen/pb-me109-bauanleitung.pdf", foto="schachtel-1", foto2="foto-2"),
    "libelle": dict(name="PB LIBELLE", sub="Vierflügel-Jäger mit Klappflügeln · Modellbausatz", teile=44, aeste="ABCD", H=45.0,
                    masse="Länge 18 cm · Spannweite 19 cm", dir="libelle-bausatz", stem="pb-libelle-bausatz",
                    pdf="/anleitungen/pb-libelle-bauanleitung.pdf", foto="schachtel-1", foto2="foto-2"),
    "formel": dict(name="FORMEL PB", sub="Rennwagen · Modellbausatz", teile=43, aeste="AB", H=30.0,
                   masse="Länge 11 cm · Breite 6 cm", dir="formel-modellbausatz", stem="pb-formel-modellbausatz",
                   pdf="/anleitungen/formel-pb-bauanleitung.pdf", foto="shop-1", foto2="spritzlinge"),
}


def mm(v):
    return int(round(v * PX))


def font(path, size_mm):
    return ImageFont.truetype(path, max(6, mm(size_mm)))


# ---------------------------------------------------------------- Bausteine
_LOGO = {}


def logo(kind, width_mm):
    """Logo-SVG aus public/brand über Chromium rastern (transparent)."""
    key = (kind, width_mm)
    if key not in _LOGO:
        import re
        import subprocess
        svg = ROOT / "public/brand" / f"{kind}.svg"
        vb = [float(x) for x in re.search(r'viewBox="([^"]+)"', svg.read_text()).group(1).split()]
        w = mm(width_mm); h = int(round(w * vb[3] / vb[2]))
        out = Path("/tmp") / f"pb-logo-{kind}-{w}.png"
        page = out.with_suffix(".html")
        page.write_text(f"<html><body style='margin:0;background:transparent'><img src='file://{svg}' "
                        f"style='width:{w}px;height:{h}px;display:block'></body></html>")
        js = ("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();"
              f"const p=await b.newPage({{viewport:{{width:{w},height:{h}}}}});"
              f"await p.goto('file://{page}');await p.waitForTimeout(200);"
              f"await p.screenshot({{path:'{out}',omitBackground:true}});await b.close();}})();")
        subprocess.run(["node", "-e", js], check=True, cwd="/tmp")
        _LOGO[key] = Image.open(out).convert("RGBA")
    return _LOGO[key]


def qr(url, size_mm, dark=DARK, light=WHITE):
    q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=2, box_size=10)
    q.add_data(url); q.make(fit=True)
    im = q.make_image(fill_color=dark, back_color=light).convert("RGB")
    return im.resize((mm(size_mm), mm(size_mm)), Image.NEAREST)


def cover(img, w, h):
    return ImageOps.fit(img.convert("RGB"), (w, h), Image.LANCZOS, centering=(0.5, 0.45))


def text(d, xy, s, f, fill, anchor="la"):
    d.text(xy, s, font=f, fill=fill, anchor=anchor)


# ---------------------------------------------------------------- Flächen (Kunst je Fläche, in px, ohne Beschnitt)
def panel_top(k, folder):
    W = mm(B)
    im = Image.new("RGB", (W, W), DARK)
    foto = folder / f"{k['stem']}_{k['foto']}.jpg"
    if not foto.exists():
        foto = folder / f"{k['stem']}_foto-1.jpg"
    if foto.exists():
        im.paste(cover(Image.open(foto), W, W), (0, 0))
    ov = Image.new("RGBA", (W, W), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    d.rectangle((0, 0, W, mm(24)), fill=(11, 11, 12, 225))
    d.rectangle((0, W - mm(46), W, W), fill=(11, 11, 12, 235))
    d.rectangle((0, W - mm(46), W, W - mm(45)), fill=GREEN)
    im.paste(ov, (0, 0), ov)
    lg = logo("pb-logo-horizontal-dark-bg", 62)
    im.paste(lg, (mm(SAFE), (mm(24) - lg.height) // 2), lg)
    d = ImageDraw.Draw(im)
    text(d, (W - mm(SAFE), mm(9)), "MODELLBAUSATZ", font(FM, 4.2), GREEN, "ra")
    text(d, (W - mm(SAFE), mm(15.5)), f"{k['teile']} TEILE · {len(k['aeste'])} GIESSÄSTE", font(FM, 3.4), WHITE, "ra")
    fs = 15.0
    while font(FB, fs).getlength(k["name"]) > mm(B - 2 * SAFE):
        fs -= 0.5
    text(d, (mm(SAFE), W - mm(39)), k["name"], font(FB, fs), WHITE)
    text(d, (mm(SAFE), W - mm(17)), k["sub"], font(FR, 5.0), GREEN)
    text(d, (mm(SAFE), W - mm(9)), k["masse"] + " · mit Ständer", font(FR, 3.6), GREY)
    return im


def panel_front(k, H):
    W, h = mm(B), mm(H)
    im = Image.new("RGB", (W, h), DARK); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, W, mm(1.0)), fill=GREEN)
    qs = min(H - 9, 34)
    q = qr(SITE, qs)
    qx = W - mm(SAFE) - q.width
    im.paste(q, (qx, (h - q.height) // 2 - mm(1)))
    lw = min(64, (H - 8) * 3.7)
    lg = logo("pb-logo-horizontal-dark-bg", lw)
    if H >= 40:
        im.paste(lg, (mm(SAFE), mm(6)), lg)
        text(d, (mm(SAFE), h - mm(14)), k["name"], font(FB, 5.5), WHITE)
        text(d, (mm(SAFE), h - mm(7)), "Scannen: alle Bausätze & Anleitungen →", font(FR, 3.0), GREEN)
    else:
        im.paste(lg, (mm(SAFE), (h - lg.height) // 2), lg)
        text(d, (qx - mm(3), h // 2), "alle Bausätze →", font(FR, 3.0), GREEN, "rm")
    text(d, (qx + q.width // 2, h - mm(1.4)), SITE_TXT, font(FR, 1.9), GREY, "ms")
    return im


def panel_back(k, H):
    W, h = mm(B), mm(H)
    im = Image.new("RGB", (W, h), DARK); d = ImageDraw.Draw(im)
    d.rectangle((0, h - mm(1.0), W, h), fill=GREEN)
    ic = logo("pb-icon", min(H - 10, 26))
    im.paste(ic, (mm(SAFE), (h - ic.height) // 2), ic)
    x = mm(SAFE + 3) + ic.width
    lines = [("INHALT", font(FM, 3.2), GREEN),
             (f"{len(k['aeste'])} Gießäste ({', '.join(k['aeste'])}) · {k['teile']} nummerierte Teile", font(FR, 3.2), WHITE),
             ("Bauanleitung · Ständer", font(FR, 3.2), WHITE),
             ("Du brauchst: Seitenschneider, Feile, Kleber", font(FR, 2.9), GREY)]
    if H < 40:
        lines = lines[1:3]
    lh = mm(5.2)
    y = (h - lh * len(lines)) // 2 + mm(1)
    for s, f, c in lines:
        text(d, (x, y), s, f, c); y += lh
    return im.rotate(180)                     # Rückseite liegt im Band „kopfüber“


def panel_bottom(k, folder):
    W = mm(B)
    im = Image.new("RGB", (W, W), WHITE); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, W, mm(1.0)), fill=DARK)
    lg = logo("pb-logo-horizontal-light-bg", 62)
    im.paste(lg, (mm(SAFE), mm(9)), lg)
    # zwei QR-Codes
    for i, (url, t1, t2) in enumerate(((SITE, "Website & Shop", SITE_TXT), (SITE + k["pdf"], "Bauanleitung (PDF)", "zum Nachschlagen"))):
        x0 = mm(SAFE + 2 + i * 52)
        q = qr(url, 32)
        im.paste(q, (x0, mm(30)))
        text(d, (x0 + q.width // 2, mm(68)), t1, font(FB, 3.6), DARK, "ma")
        text(d, (x0 + q.width // 2, mm(73.5)), t2, font(FR, 2.8), "#555555", "ma")
    for i, (t, c) in enumerate((("Mehr", DARK), ("Bausätze", DARK), ("& Anleitungen", "#178A08"))):
        text(d, (mm(128), mm(38 + 7 * i)), t, font(FB, 4.4), c)
    # Gießäste-Foto
    f2 = folder / f"{k['stem']}_{k['foto2']}.jpg"
    if f2.exists():
        ph = cover(Image.open(f2), mm(B - 2 * SAFE), mm(70))
        im.paste(ph, (mm(SAFE), mm(88)))
        text(d, (mm(SAFE + 2), mm(155)), f"{k['teile']} Teile zum Heraustrennen und Kleben", font(FR, 2.8), WHITE, "ls")
    text(d, (mm(SAFE), mm(164)), "⚠ Achtung: Nicht für Kinder unter 3 Jahren geeignet.", font(FB, 2.7), DARK)
    text(d, (mm(SAFE), mm(168.5)), "Enthält Kleinteile – Erstickungsgefahr. Aus PLA 3D-gedruckt.", font(FR, 2.6), "#555555")
    text(d, (mm(SAFE), mm(174)), f"Printer Brothers · {SITE_TXT}", font(FB, 2.7), DARK)
    return im


def panel_cap(k, H):
    W, h = mm(B + 1.5), mm(H + 1.0)
    im = Image.new("RGB", (W, h), DARK); d = ImageDraw.Draw(im)
    ic = logo("pb-icon", min(H - 10, 22))
    f1, f2 = font(FB, min(6.0, H / 6)), font(FR, min(3.4, H / 10))
    tw = max(f1.getlength(k["name"]), f2.getlength("Modellbausatz · Printer Brothers"))
    x0 = int((W - (ic.width + mm(5) + tw)) / 2)
    im.paste(ic, (x0, (h - ic.height) // 2), ic)
    x = x0 + ic.width + mm(5)
    text(d, (x, h // 2 - mm(1)), k["name"], f1, WHITE, "ls")
    text(d, (x, h // 2 + mm(1.5)), "Modellbausatz · Printer Brothers", f2, GREEN, "lt")
    return im


# ---------------------------------------------------------------- Bogen zeichnen
class Sheet:
    def __init__(self, title):
        self.im = Image.new("RGB", (mm(A4[0]), mm(A4[1])), WHITE)
        self.d = ImageDraw.Draw(self.im)
        self.title = title
        self.cuts, self.folds = [], []

    def art(self, img, x, y, rot=0):
        if rot:
            img = img.rotate(rot, expand=True)
        self.im.paste(img, (mm(x), mm(y)))

    def rect_art(self, x, y, w, h, col):
        self.d.rectangle((mm(x), mm(y), mm(x + w), mm(y + h)), fill=col)

    def tab(self, pts, label="KLEBEN"):
        P = [(mm(a), mm(b)) for a, b in pts]
        xs = [p[0] for p in P]; ys = [p[1] for p in P]
        layer = Image.new("RGB", self.im.size, "#EFEFEF"); ld = ImageDraw.Draw(layer)
        for k in range(min(xs) - (max(ys) - min(ys)), max(xs), mm(3)):        # Schraffur
            ld.line((k, max(ys), k + (max(ys) - min(ys)), min(ys)), fill="#D6D6D6", width=2)
        mask = Image.new("L", self.im.size, 0); ImageDraw.Draw(mask).polygon(P, fill=255)
        self.im.paste(layer, (0, 0), mask)
        self.cuts.append(pts + [pts[0]])
        cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
        f = font(FB, 2.6)
        if max(xs) - min(xs) >= max(ys) - min(ys):
            self.d.text((cx, cy), label, font=f, fill="#9A9A9A", anchor="mm")
        else:
            t = Image.new("RGBA", (mm(20), mm(4)), (0, 0, 0, 0))
            ImageDraw.Draw(t).text((mm(10), mm(2)), label, font=f, fill="#9A9A9A", anchor="mm")
            t = t.rotate(90, expand=True)
            self.im.paste(t, (int(cx - t.width / 2), int(cy - t.height / 2)), t)

    def cut(self, *pts):
        self.cuts.append(list(pts))

    def fold(self, a, b):
        self.folds.append((a, b))

    def finish(self, note):
        d = self.d
        for (x0, y0), (x1, y1) in self.folds:
            L = ((x1 - x0) ** 2 + (y1 - y0) ** 2) ** 0.5
            n = int(L / 3)
            for i in range(n):
                if i % 2 == 0:
                    t0, t1 = i / n, min(1, (i + 1) / n)
                    d.line((mm(x0 + (x1 - x0) * t0), mm(y0 + (y1 - y0) * t0), mm(x0 + (x1 - x0) * t1), mm(y0 + (y1 - y0) * t1)),
                           fill=GREEN, width=mm(0.35))
        for pts in self.cuts:
            d.line([(mm(a), mm(b)) for a, b in pts], fill="#000000", width=mm(0.25))
        text(d, (mm(8), mm(5.5)), self.title, font(FB, 3.0), DARK)
        self.note = note
        text(d, (mm(105), mm(289)), note, font(FR, 2.4), "#333333", "ms")
        text(d, (mm(105), mm(293.5)), "—— schneiden      - - - falten (grün, vorher mit Lineal vorritzen)      ▨ kleben",
             font(FR, 2.4), "#666666", "ms")
        return self.im


def outline_rect(s, x, y, w, h, top=True, bottom=True, left=True, right=True):
    if top: s.cut((x, y), (x + w, y))
    if bottom: s.cut((x, y + h), (x + w, y + h))
    if left: s.cut((x, y), (x, y + h))
    if right: s.cut((x + w, y), (x + w, y + h))


def sheets(kit):
    k = KITS[kit]; H = k["H"]
    folder = ROOT / "3d-druck" / k["dir"]
    x0 = (A4[0] - B) / 2
    out, faces = [], {}

    # Blatt 1: Lasche | Deckel | Vorderseite | Lasche
    s = Sheet(f"{k['name']} · Verpackung · Blatt 1 von 3: Mantel oben")
    y = (A4[1] - (2 * TAB + B + H)) / 2
    top, front = panel_top(k, folder), panel_front(k, H)
    faces["deckel"], faces["vorne"] = top, front
    s.tab([(x0 + 4, y), (x0 + B - 4, y), (x0 + B, y + TAB), (x0, y + TAB)])
    s.art(top, x0, y + TAB); s.art(front, x0, y + TAB + B)
    s.tab([(x0, y + TAB + B + H), (x0 + B, y + TAB + B + H), (x0 + B - 4, y + 2 * TAB + B + H), (x0 + 4, y + 2 * TAB + B + H)])
    outline_rect(s, x0, y + TAB, B, B + H, top=False, bottom=False)
    for yy in (y + TAB, y + TAB + B, y + TAB + B + H):
        s.fold((x0, yy), (x0 + B, yy))
    out.append(s.finish("Laschen nach innen, oben auf Blatt 2 Rückseite, unten unter Blatt 2 Boden kleben"))

    # Blatt 2: Boden | Rückseite + Faltanleitung
    s = Sheet(f"{k['name']} · Verpackung · Blatt 2 von 3: Mantel unten")
    y = 9.0
    bot, back = panel_bottom(k, folder), panel_back(k, H)
    faces["boden"], faces["hinten"] = bot, back
    s.art(bot, x0, y); s.art(back, x0, y + B)
    outline_rect(s, x0, y, B, B + H)
    s.fold((x0, y + B), (x0 + B, y + B))
    yy = y + B + H + 6
    d = s.d
    text(d, (mm(x0), mm(yy)), f"So wird die Schachtel gebaut  (fertig ca. {B + 1:.0f} × {B + 1:.0f} × {H + 1:.0f} mm)", font(FB, 3.3), DARK)
    steps = [
        "1  Alle 3 Blätter auf dickes Papier drucken (200–250 g/m², 100 % / „Tatsächliche Größe“, nicht „An Seite anpassen“).",
        "2  An den schwarzen Linien ausschneiden. Grüne Linien mit Lineal und stumpfem Messerrücken vorritzen, dann falten.",
        "3  Mantel: Blatt 1 und 2 zu einem Band kleben – Deckel, Vorderseite, Boden, Rückseite rundherum (Laschen innen).",
        "4  Stülpdeckel (Blatt 3): Laschen hochfalten, Ecklaschen innen ankleben. Einen Deckel auf ein Ende des Bandes kleben.",
        "5  Gießäste und Bauanleitung (2× gefaltet auf A6) einlegen, zweiten Deckel aufstecken – fertig.",
    ]
    yy += 5.5
    for t in steps:
        text(d, (mm(x0), mm(yy)), t, font(FR, 2.3), "#333333"); yy += 3.9
    out.append(s.finish("Rückseite wird beim Zusammenbau „kopfüber“ – deshalb steht der Text hier auf dem Kopf"))

    # Blatt 3: 2 Stülpdeckel (gedreht: Fläche (H+1) breit x (B+1.5) hoch)
    s = Sheet(f"{k['name']} · Verpackung · Blatt 3 von 3: Stülpdeckel (2×)")
    fw, fh = H + 1.0, B + 1.5
    F = CAP_F
    cw, ch = fw + 2 * F, fh + 2 * F
    gap = (A4[0] - 2 * cw) / 3
    cap = panel_cap(k, H)
    faces["deckel_ende"] = cap
    for i in range(2):
        cx = gap + i * (cw + gap)
        cy = (A4[1] - ch) / 2 + 2
        fx, fy = cx + F, cy + F
        s.art(cap, fx, fy, rot=90)
        for (ax, ay, aw, ah) in ((fx, cy, fw, F), (fx, fy + fh, fw, F), (cx, fy, F, fh), (fx + fw, fy, F, fh)):
            s.rect_art(ax, ay, aw, ah, DARK)
        # Ecklaschen an den langen (seitlichen) Laschen
        for (lx, sgx) in ((cx, 1), (fx + fw, 1)):
            for (ty, sgy) in ((fy, -1), (fy + fh, 1)):
                s.tab([(lx + 1.5, ty), (lx + F - 1.5, ty), (lx + F - 3, ty + sgy * (F - 2)), (lx + 3, ty + sgy * (F - 2))], "")
        # Schnittkontur
        s.cut((fx, cy), (fx + fw, cy), (fx + fw, fy))
        s.cut((fx + fw, fy + fh), (fx + fw, fy + fh + F), (fx, fy + fh + F), (fx, fy + fh))
        s.cut((cx, fy), (cx, fy + fh)); s.cut((fx + fw + F, fy), (fx + fw + F, fy + fh))
        s.cut((fx, cy), (fx, fy))
        for (a, b) in (((fx, fy), (fx + fw, fy)), ((fx, fy + fh), (fx + fw, fy + fh)),
                       ((fx, fy), (fx, fy + fh)), ((fx + fw, fy), (fx + fw, fy + fh))):
            s.fold(a, b)
        s.fold((cx, fy), (fx, fy)); s.fold((cx, fy + fh), (fx, fy + fh))
        s.fold((fx + fw, fy), (fx + fw + F, fy)); s.fold((fx + fw, fy + fh), (fx + fw + F, fy + fh))
        text(s.d, (mm(cx + cw / 2), mm(cy - 3)), "Deckel " + ("1 – festkleben" if i == 0 else "2 – zum Öffnen"), font(FB, 2.6), DARK, "ms")
    out.append(s.finish("Seitenlaschen hochfalten, graue Ecklaschen innen an die Stirnlaschen kleben"))
    return out, faces, folder, k


def build(kit):
    pages, faces, folder, k = sheets(kit)
    pdf = folder / f"{k['stem']}_verpackung.pdf"
    pages[0].save(pdf, save_all=True, append_images=pages[1:], resolution=DPI)
    for i, p in enumerate(pages, 1):
        p.resize((p.width // 3, p.height // 3), Image.LANCZOS).save(folder / f"{k['stem']}_verpackung_blatt{i}.png")
    fdir = Path("/tmp") / f"verpackung-{kit}"
    fdir.mkdir(exist_ok=True)
    for n, im in faces.items():
        im.save(fdir / f"{n}.png")
    print(kit, "->", pdf.relative_to(ROOT), f"(H = {k['H']:.0f} mm)")
    return fdir


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else "alle"
    for kit in (KITS if arg == "alle" else [arg]):
        build(kit)
