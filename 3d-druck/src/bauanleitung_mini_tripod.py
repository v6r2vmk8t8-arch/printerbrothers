"""Bauanleitung PB Mini-Tripod als Bild (A4 hoch, PNG + PDF) -> 3d-druck/mini-tripod/

Schritte: Teile, Beine, Neigegelenk, Schieber, Format wählen, Handy einsetzen, Neigen/Lösen.
Aufruf:  python3 3d-druck/src/bauanleitung_mini_tripod.py
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, str(Path(__file__).parent))
import pb_mini_tripod as T  # noqa: E402

FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FR = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
RED, BLUE, YEL, WHT, GRN = "#D8382B", "#2A6FD6", "#F2B705", "#EDEDED", "#2E9E4F"
INK, MUTED, GHOST = "#222222", "#555555", "#C9CED6"
W, H = 1654, 2339                                   # A4 hoch, 200 dpi
OUT = T.OUT


def font(sz, bold=False):
    return ImageFont.truetype(FB if bold else FR, sz)


# ------------------------------------------------------------------ Rendern mit Projektion (für Pfeile)
class View:
    def __init__(self, meshes, size, elev, azim, pad=0.86):
        e, a = np.radians(elev), np.radians(azim)
        view = np.array([np.cos(e) * np.cos(a), np.cos(e) * np.sin(a), np.sin(e)])
        right = np.cross([0, 0, 1], view); right /= np.linalg.norm(right)
        up = np.cross(view, right)
        self.R = np.stack([right, up, view])
        pts = np.vstack([m.vertices for m in meshes.values()]) @ self.R.T
        self.lo, hi = pts[:, :2].min(0), pts[:, :2].max(0)
        self.sc = size * pad / (hi - self.lo).max()
        self.off = (size - (hi - self.lo) * self.sc) / 2
        self.size, self.elev, self.azim, self.meshes = size, elev, azim, meshes

    def px(self, p):
        q = (np.asarray(p, float) @ self.R.T)[:2]
        xy = (q - self.lo) * self.sc + self.off
        return float(xy[0]), float(self.size - xy[1])

    def image(self, colors):
        # Rand um das Modell, damit _render dieselbe Skalierung nutzt: Hilfspunkte als winzige Dreiecke
        img = render_scaled(self, colors)
        return outline(img)


def render_scaled(v, colors):
    """_render-Variante mit vorgegebener Skalierung (gleiches Verfahren wie stl_tools._render)."""
    def rgb(h):
        h = h.lstrip("#"); return np.array([int(h[k:k + 2], 16) for k in (0, 2, 4)]) / 255
    size = v.size
    R = v.R
    light = 0.6 * R[2] + 0.5 * R[1] + 0.3 * R[0]; light /= np.linalg.norm(light)
    tris, cols = [], []
    for name, m in v.meshes.items():
        c = rgb(colors[name])
        shade = 0.45 + 0.55 * np.abs(m.face_normals @ light)
        tris.append(m.triangles); cols.append(c[None] * shade[:, None])
    Tt = np.vstack(tris) @ R.T; C = np.clip(np.vstack(cols), 0, 1)
    P = (Tt[..., :2] - v.lo) * v.sc + v.off; Z = Tt[..., 2]
    zbuf = np.full((size, size), -np.inf); img = np.ones((size, size, 3)); ids = np.full((size, size), -1)
    for k, ((p0, p1, p2), (z0, z1, z2), col) in enumerate(zip(P, Z, C)):
        x0, y0 = np.floor(np.minimum(np.minimum(p0, p1), p2)).astype(int)
        x1, y1 = np.ceil(np.maximum(np.maximum(p0, p1), p2)).astype(int)
        x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, size - 1), min(y1, size - 1)
        if x1 < x0 or y1 < y0:
            continue
        xs, ys = np.meshgrid(np.arange(x0, x1 + 1) + 0.5, np.arange(y0, y1 + 1) + 0.5)
        d = (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p2[0] - p0[0]) * (p1[1] - p0[1])
        if abs(d) < 1e-12:
            continue
        w1 = ((xs - p0[0]) * (p2[1] - p0[1]) - (p2[0] - p0[0]) * (ys - p0[1])) / d
        w2 = ((p1[0] - p0[0]) * (ys - p0[1]) - (xs - p0[0]) * (p1[1] - p0[1])) / d
        w0 = 1 - w1 - w2
        ins = (w0 >= -1e-6) & (w1 >= -1e-6) & (w2 >= -1e-6)
        if not ins.any():
            continue
        z = w0 * z0 + w1 * z1 + w2 * z2
        sub = zbuf[y0:y1 + 1, x0:x1 + 1]
        upd = ins & (z > sub)
        sub[upd] = z[upd]; img[y0:y1 + 1, x0:x1 + 1][upd] = col
    v.zbuf = zbuf[::-1]
    return img[::-1]


def outline(img):
    """Dunkle Konturlinien an Farb-/Helligkeitssprüngen (wirkt wie Strichzeichnung)."""
    lum = img @ np.array([0.3, 0.59, 0.11])
    gx = np.abs(np.diff(lum, axis=1, prepend=lum[:, :1]))
    gy = np.abs(np.diff(lum, axis=0, prepend=lum[:1]))
    e = np.maximum(gx, gy) > 0.10
    e = e | np.roll(e, 1, 0) | np.roll(e, 1, 1)
    out = img.copy()
    out[e] = out[e] * 0.35
    return Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))


# ------------------------------------------------------------------ Zeichen-Helfer
def arrow(d, a, b, col=GRN, w=9, head=26):
    a, b = np.array(a), np.array(b)
    v = b - a; L = np.linalg.norm(v)
    if L < 1:
        return
    u = v / L; n = np.array([-u[1], u[0]])
    tip = b; base = b - u * head
    d.line((*a, *base), fill=col, width=w)
    d.polygon([tuple(tip), tuple(base + n * head * 0.6), tuple(base - n * head * 0.6)], fill=col)


def curved_arrow(d, c, r, a0, a1, col=GRN, w=8):
    c = np.array(c)
    angs = np.radians(np.linspace(a0, a1, 30))
    pts = [tuple(c + r * np.array([np.cos(t), -np.sin(t)])) for t in angs]
    d.line(pts, fill=col, width=w, joint="curve")
    arrow(d, pts[-4], pts[-1], col, w, 24)


def wrap(d, text, f, maxw):
    lines, line = [], ""
    for w_ in text.split():
        if line and d.textlength(line + " " + w_, font=f) > maxw:
            lines.append(line); line = w_
        else:
            line = (line + " " + w_).strip()
    return lines + [line]


def text_block(d, x, y, items, maxw, f=None):
    f = f or font(27)
    for it in items:
        ls = wrap(d, it, f, maxw - 30)
        d.ellipse((x, y + 10, x + 10, y + 20), fill=RED)
        for k, l in enumerate(ls):
            d.text((x + 22, y + k * 31), l, font=f, fill=INK)
        y += len(ls) * 31 + 6
    return y


def label(d, xy, txt, col=INK, sz=24, anchor="mm", bg=True):
    f = font(sz, True)
    if bg:
        bb = d.textbbox(xy, txt, font=f, anchor=anchor)
        d.rounded_rectangle((bb[0] - 10, bb[1] - 6, bb[2] + 10, bb[3] + 6), 10, fill="white", outline=col, width=3)
    d.text(xy, txt, font=f, fill=col, anchor=anchor)


def step_head(d, x, y, n, title):
    d.ellipse((x, y, x + 54, y + 54), fill=RED)
    d.text((x + 27, y + 27), str(n), font=font(32, True), fill="white", anchor="mm")
    f = font(28, True)
    while d.textlength(title, font=f) > 430 and f.size > 20:
        f = font(f.size - 1, True)
    d.text((x + 68, y + 27), title, font=f, fill=INK, anchor="lm")


# ------------------------------------------------------------------ Geometrie-Helfer
def tm(m):
    return T.to_tm(m)


def build_parts():
    return {"kopf": T.build_hub(), "bein": T.build_leg(), "neiger": T.build_tilter(), "klemme": T.build_clamp(),
            "schieber": T.build_slider(), "schraube": T.build_screw(), "mutter": T.build_nut(), "stift": T.build_pin()}


# ------------------------------------------------------------------ Panels (je quadratisch)
def panel_parts(P, size):
    lay = T.print_layout(P)
    pl = T.plate(lay)
    names = ["bein1", "bein2", "bein3", "klemme", "schieber", "kopf", "neiger", "schraube", "mutter", "stift"]
    cols = [BLUE] * 3 + [RED, YEL, BLUE, RED, WHT, WHT, YEL]
    meshes = {n: tm(m) for n, m in zip(names, pl)}
    v = View(meshes, size, 58, -90)
    img = v.image(dict(zip(names, cols)))
    d = ImageDraw.Draw(img)
    labs = {"bein2": "3× Bein", "klemme": "Klemme", "schieber": "Schieber", "kopf": "Kopf",
            "neiger": "Neiger", "schraube": "Schraube", "mutter": "Mutter", "stift": "Stift"}
    for n, t in labs.items():
        pts = np.array([v.px(q) for q in meshes[n].vertices[::7]])
        x = (pts[:, 0].min() + pts[:, 0].max()) / 2
        y = pts[:, 1].max() + size * 0.045
        if n == "bein2":
            x, y = pts[:, 0].max() - size * 0.12, pts[:, 1].max() + size * 0.08
        label(d, (x, y), t, sz=int(size * 0.036))
    return img


def panel_legs(P, size):
    a = T.assembly(P, 90, 0, 75, 160, phone=False)
    hub = a["kopf"]
    legs_tm = tm(a["beine"]).split(only_watertight=False)
    zA = T.HUB_H + T.AXIS_DZ
    hz = hub.bounding_box()[2]
    meshes = {"kopf": tm(hub)}
    cols = {"kopf": BLUE}
    starts, ends = [], []
    for i, (lg, az) in enumerate(zip(sorted(legs_tm, key=lambda m: np.arctan2(m.centroid[1], m.centroid[0]) % (2 * np.pi)),
                                     sorted(T.LEG_AZ))):
        d3 = T.leg_dir(az)
        lg = lg.copy(); lg.apply_translation(d3 * 28)
        meshes[f"b{i}"] = lg; cols[f"b{i}"] = BLUE
        a0 = np.radians(az)
        p0 = np.array([T.SOCK_R0 * np.cos(a0), T.SOCK_R0 * np.sin(a0), hz])
        starts.append(p0 + d3 * 24); ends.append(p0 + d3 * 3)
    v = View(meshes, size, 16, -62)
    img = v.image(cols)
    d = ImageDraw.Draw(img)
    for s, e in zip(starts, ends):
        arrow(d, v.px(s), v.px(e), w=max(5, size // 90), head=size // 30)
    return img


def panel_tilt(P, size):
    hub, tilt, scr, nut = P["kopf"], P["neiger"], P["schraube"], P["mutter"]
    zA = T.HUB_H + T.AXIS_DZ
    xi = T.PEG / 2 + T.FORK_GAP + T.CHEEK_T
    tw = T.tf(tilt, T.rot_x(-10), (0, 0, 0)).translate((0, 0, zA + 0))
    tw_up = tw.translate((0, 0, 16))
    s = T.tf(scr, T.rot_y(-90), (xi + 6.0 + 26, 0, zA))
    n = T.tf(nut, T.rot_y(90), (-xi - 6.5 - 20, 0, zA))
    meshes = {"kopf": tm(hub.trim_by_plane((0, 0, 1), 4.0)), "neiger": tm(tw_up), "schraube": tm(s), "mutter": tm(n)}
    v = View(meshes, size, 18, -60)
    img = v.image({"kopf": BLUE, "neiger": RED, "schraube": WHT, "mutter": WHT})
    d = ImageDraw.Draw(img)
    w, hd = max(5, size // 90), size // 30
    arrow(d, v.px((0, 0, zA + 30)), v.px((0, 0, zA + 18)), w=w, head=hd)
    arrow(d, v.px((xi + 24, 0, zA)), v.px((xi + 6, 0, zA)), w=w, head=hd)
    arrow(d, v.px((-xi - 17, 0, zA)), v.px((-xi - 4, 0, zA)), w=w, head=hd)
    return img


def panel_slider(P, size):
    """Schieber von oben in die Tasche schieben, Stift seitlich durch Loch + Federauge stecken."""
    clamp, sl, pin = P["klemme"], P["schieber"], P["stift"]
    k = 2
    pv = T.PIN_V[k]
    J = pv + T.D_REST
    up = 34
    s = sl.translate((0, J + up, 0))
    pn = pin.translate((24, pv, T.PIN_Z - T.PIN_R))
    meshes = {"klemme": tm(clamp), "schieber": tm(s), "stift": tm(pn)}
    v = View(meshes, size, 40, -50, pad=0.82)
    img = v.image({"klemme": RED, "schieber": YEL, "stift": YEL})
    d = ImageDraw.Draw(img)
    w, hd = max(5, size // 90), size // 30
    zc = T.CT + 2
    arrow(d, v.px((0, J + up - 12, zc)), v.px((0, J - 8, zc)), w=w, head=hd)
    arrow(d, v.px((T.CW / 2 + 20, pv, T.PIN_Z)), v.px((T.CW / 2 + 3, pv, T.PIN_Z)), w=w, head=hd)
    x, y = v.px((T.CW / 2 + 26, pv, T.PIN_Z))
    label(d, (min(x + size * 0.02, size * 0.85), y + size * 0.09), "Stift", col=GRN, sz=int(size * 0.042))
    return img


def panel_formats(P, size):
    """Drei kleine Ansichten: Querformat, schräg, Hochformat (von vorne)."""
    out = Image.new("RGB", (size, size), "white")
    d = ImageDraw.Draw(out)
    sub = size // 2
    pos = [(0, 0), (sub, 0), (sub // 2, sub)]
    for (rot, txt), (ox, oy) in zip([(0, "Querformat 0°"), (45, "Schräg 45°"), (90, "Hochformat 90°")], pos):
        a = T.assembly(P, rot, 0, 72, 150)
        meshes = {k: tm(a[k]) for k in ["kopf", "neiger", "klemme", "schieber", "handy"]}
        meshes["kopf"] = tm(a["kopf"])
        v = View(meshes, sub, 4, -90, pad=0.8)
        img = v.image({"kopf": BLUE, "neiger": RED, "klemme": RED, "schieber": YEL, "handy": "#3A3A3A"})
        out.paste(img, (ox, oy))
        label(d, (ox + sub // 2, oy + sub - 22), txt, sz=int(size * 0.046))
    return out


def panel_peg(P, size):
    """Klemme vom Zapfen abziehen, drehen, aufstecken."""
    a = T.assembly(P, 45, 0, 75, 160, phone=False)
    off = np.array([0, -22, 0])
    meshes = {"kopf": tm(a["kopf"]), "neiger": tm(a["neiger"]),
              "klemme": tm(a["klemme"].translate(tuple(off))), "schieber": tm(a["schieber"].translate(tuple(off)))}
    for k in ["schraube", "mutter"]:
        meshes[k] = tm(a[k])
    v = View(meshes, size, 14, -35)
    img = v.image({"kopf": BLUE, "neiger": RED, "klemme": RED, "schieber": YEL, "schraube": WHT, "mutter": WHT})
    d = ImageDraw.Draw(img)
    R, t = T.clamp_to_world(45, 0)
    hz = a["kopf"].bounding_box()[2]
    zA = T.HUB_H + T.AXIS_DZ
    pc = np.array([0, T.FRONT_Y - 4, zA + T.ARM_H + hz])
    w, hd = max(5, size // 90), size // 30
    arrow(d, v.px(pc + off * 1.6 + np.array([0, 0, 0])), v.px(pc + off * 0.15), w=w, head=hd)
    cx, cy = v.px(pc + off * 1.0)
    curved_arrow(d, (cx, cy), size * 0.2, 120, 35, w=w)
    label(d, (cx - size * 0.05, cy - size * 0.27), "45° / 90° drehen", col=GRN, sz=int(size * 0.046))
    return img


def panel_phone(P, size):
    """Backe aufziehen, Handy einsetzen, loslassen – die Feder zieht die Backe zu."""
    a = T.assembly(P, 90, 10, 75, 160)
    keys = ["kopf", "beine", "neiger", "klemme", "schieber", "schraube", "mutter", "stift", "handy"]
    meshes = {k: tm(a[k]) for k in keys}
    v = View(meshes, size, 10, -125)
    img = v.image({"kopf": BLUE, "beine": BLUE, "neiger": RED, "klemme": RED, "schieber": YEL, "schraube": WHT,
                   "mutter": WHT, "stift": YEL, "handy": "#3A3A3A"})
    d = ImageDraw.Draw(img)
    R, t = T.clamp_to_world(90, 10)
    hz = a["kopf"].bounding_box()[2]
    zA = T.HUB_H + T.AXIS_DZ
    jaw = np.array([0, 75 + T.JAW_T + 1, T.CT + T.PHONE_T - 3])
    pw = R @ jaw + t + np.array([0, 0, zA + hz])
    dirv = R @ np.array([0, 1, 0])
    w, hd = max(5, size // 90), size // 30
    arrow(d, v.px(pw), v.px(pw + dirv * 22), w=w, head=hd)
    arrow(d, v.px(pw + dirv * 30 + [0, 0, -22]), v.px(pw + dirv * 6 + [0, 0, -22]), w=w, head=hd)
    x, y = v.px(pw + dirv * 18)
    label(d, (min(x, size * 0.78), y - size * 0.08), "aufziehen", col=GRN, sz=int(size * 0.042))
    x, y = v.px(pw + dirv * 18 + [0, 0, -22])
    label(d, (min(x, size * 0.78), y + size * 0.08), "loslassen", col=GRN, sz=int(size * 0.042))
    return img


def panel_tiltadj(P, size):
    a0 = T.assembly(P, 0, 0, 75, 160, phone=False)
    a1 = T.assembly(P, 0, 40, 75, 160, phone=False)
    meshes = {"kopf": tm(a1["kopf"]), "beine": tm(a1["beine"]), "neiger": tm(a1["neiger"]),
              "klemme": tm(a1["klemme"]), "schieber": tm(a1["schieber"]), "schraube": tm(a1["schraube"]),
              "mutter": tm(a1["mutter"]), "g1": tm(a0["klemme"]), "g2": tm(a0["schieber"])}
    v = View(meshes, size, 6, 0)
    # Geisterbild (Ausgangsstellung) zuerst hell
    img = v.image({"kopf": BLUE, "beine": BLUE, "neiger": RED, "klemme": RED, "schieber": YEL, "schraube": WHT,
                   "mutter": WHT, "g1": GHOST, "g2": GHOST})
    d = ImageDraw.Draw(img)
    hz = a1["kopf"].bounding_box()[2]
    zA = T.HUB_H + T.AXIS_DZ + hz
    cx, cy = v.px((0, 0, zA))
    curved_arrow(d, (cx, cy), size * 0.33, 95, 55, w=max(5, size // 90))
    label(d, (cx + size * 0.05, cy - size * 0.42), "neigen", col=GRN, sz=int(size * 0.04))
    sx, sy = v.px((T.PEG / 2 + T.FORK_GAP + T.CHEEK_T + 6, 0, zA))
    return img


# ------------------------------------------------------------------ Seite
def render_page(P, title, sub, steps, info, out_base, footer_txt):
    """Eine A4-Seite: Schritte im 3-Spalten-Raster, freie Zelle am Ende = „Gut zu wissen“."""
    pg = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(pg)
    d.rectangle((0, 0, W, 16), fill=RED)
    d.text((80, 50), title, font=font(78, True), fill=RED)
    d.text((84, 145), sub, font=font(32), fill=MUTED)
    M, G, NC = 56, 26, 3
    cw = (W - 2 * M - (NC - 1) * G) // NC
    ps = 350
    tf = font(23)
    cells = list(steps) + [None]
    rows = [cells[i:i + NC] for i in range(0, len(cells), NC)]
    y, k = 205, 0
    for row in rows:
        ths = [sum(len(wrap(d, it, tf, cw - 50)) * 31 + 6 for it in (c[2] if c else []))
               for c in row]
        box_h = 78 + ps + 10 + max(ths) + 14
        for c, cell in enumerate(row):
            x = M + c * (cw + G)
            if cell is None:
                d.rounded_rectangle((x, y, x + cw, y + box_h), 20, fill="#FBE9E7", outline="#F2C5BF", width=3)
                d.text((x + 22, y + 22), "Gut zu wissen", font=font(30, True), fill=RED)
                text_block(d, x + 22, y + 80, info, cw - 40, tf)
                continue
            ttl, fn, txt = cell
            d.rounded_rectangle((x, y, x + cw, y + box_h), 20, fill="white", outline="#D9DDE3", width=3)
            step_head(d, x + 14, y + 12, k + 1, ttl)
            pg.paste(fn(P, ps), (x + (cw - ps) // 2, y + 78))
            text_block(d, x + 18, y + 78 + ps + 6, txt, cw - 30, tf)
            print(f"Schritt {k + 1}: {ttl}")
            k += 1
        y += box_h + 22
    if y > H - 80:
        print(f"⚠ Seite zu voll: {y} > {H - 80}")
    d.text((W - 80, H - 55), footer_txt, font=font(24), fill=MUTED, anchor="ra")
    Path(out_base).parent.mkdir(parents=True, exist_ok=True)
    pg.save(f"{out_base}.png", optimize=True)
    pg.save(f"{out_base}.pdf", resolution=200)
    print(f"{out_base}.png")


def main():
    P = build_parts()
    steps = [
        ("Teile", panel_parts, [
            "Alle Teile ohne Stützen drucken (PLA, 0,2 mm, 3 Wände, 15–20 % Füllung).",
            "Klemme und Schieber mit 4 Wänden drucken.",
            "Die Beine 3× drucken."]),
        ("Beine einstecken", panel_legs, [
            "Die angefasten Enden der 3 Beine fest bis zum Anschlag in die schrägen Buchsen unten im Kopf drücken.",
            "Zu stramm? Steckende leicht anschleifen."]),
        ("Neigegelenk", panel_tilt, [
            "Neiger mit dem Auge zwischen die Gabel am Kopf setzen (Zapfen zeigt nach vorne).",
            "Schraube durchstecken, Mutter auf der anderen Seite handfest aufdrehen."]),
        ("Schieber + Stift", panel_slider, [
            "Schieber von oben in die Nuten der Klemme schieben.",
            "Handybreite mit Hülle messen. Loch 1 = 58–64 mm, jedes weitere Loch +6 mm (Kerben zählen).",
            "Federauge auf das Loch schieben, Stift durchstecken."]),
        ("Klemme aufstecken", panel_peg, [
            "Sternbuchse hinten an der Klemme auf den Vierkant-Zapfen stecken.",
            "Zum Wechseln abziehen, um 45° oder 90° drehen und wieder aufstecken."]),
        ("Die drei Formate", panel_formats, [
            "Klemme senkrecht = Handy quer, schräg = 45°, Klemme waagrecht = Handy hoch."]),
        ("Handy einsetzen", panel_phone, [
            "Obere Backe aufziehen, Handy auf die untere Backe stellen, loslassen – die Feder zieht die Backe zu.",
            "Zu locker? Stift ein Loch tiefer stecken. Geht nicht auf? Ein Loch höher."]),
        ("Neigung einstellen", panel_tiltadj, [
            "Schraube etwas lösen, Handy nach hinten neigen (bis ca. 75°), Schraube wieder festziehen.",
            ]),
    ]
    info = [
            "Passt für Handys 58–94 mm breit und bis ca. 12 mm dick – auch mit Hülle.",
            "Die Feder hält mit ca. 4–8 N. Für Dauereinsatz den Schieber gern aus PETG drucken.",
            "Die Klemme hält nur durch Klemmsitz auf dem Zapfen: beim Nach-hinten-Neigen drückt das Handy sie fest.",
            "Mit einem Handy um 200 g steht das Stativ in allen Stellungen sicher.",
            "Alle Teile passen zusammen auf eine A1-mini-Platte (ca. 35–40 g PLA).",
    ]
    render_page(P, "PB MINI-TRIPOD", "Bauanleitung · Handyhalter für Hochformat, 45° schräg und Querformat",
                steps, info, OUT / f"{T.NAME}_bauanleitung", "Printer Brothers · PB Mini-Tripod")


if __name__ == "__main__":
    main()
