"""Shop-Renderings Noppen-Bautisch -> 3d-druck/noppen-bautisch/shop/pb-noppen-bautisch-<n>.jpg

Aufruf:  python3 3d-druck/src/shop_renders_bautisch.py
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import pb_noppen_bautisch as B  # noqa: E402

_argv = sys.argv
sys.argv = [sys.argv[0]]
import shop_renders as S  # noqa: E402
sys.argv = _argv

from manifold3d import Manifold  # noqa: E402

OUT = B.ROOT / "3d-druck/noppen-bautisch/shop"
BLACK, PANEL, WHITE = "#262626", "#303030", "#EFEAE0"
BRICKS = ["#D8382B", "#F2C230", "#2A6FD6", "#2E9E4F"]


def brick(nx, ny, h=9.6):
    """Einfacher Deko-Baustein (sitzt auf den Noppen)."""
    m = B.box(0.1, nx * 8 - 0.1, 0.1, ny * 8 - 0.1, 0, h)
    for i in range(nx):
        for j in range(ny):
            m = m + Manifold.cylinder(1.8, 2.4, 2.4).translate((4 + i * 8, 4 + j * 8, h - 0.01))
    return m


def scene(open_=True, deko=True):
    base, panel = B.bauplatte(), B.staender()
    sides = B.faecher(-B.SIDE_W, 2) + B.faecher(B.W, 3)
    bins = [B.schale(*p) for p in B.pockets(-B.SIDE_W, 2)] + [B.schale(*p) for p in B.pockets(B.W, 3)]
    bins = Manifold.compose([b.translate((0, 0, B.BASE_H)) for b in bins])
    pan = B.rot_panel(panel, B.OPEN_DEG) if open_ else panel
    out = [(B.tm(base), BLACK, 0.35), (B.tm(sides), BLACK, 0.35), (B.tm(pan), PANEL, 0.35), (B.tm(bins), WHITE, 0.3)]
    if deko:
        x0 = B.W / 2 - (B.NX - 1) / 2 * 8 - 4
        y0 = B.STUD_Y0
        z = B.BASE_H + 0.0
        for k, (i, j, nx, ny) in enumerate([(3, 4, 4, 2), (4, 4, 2, 2), (11, 2, 2, 4), (12, 9, 4, 2)]):
            if not open_ and k > -1:
                break
            m = brick(nx, ny).translate((x0 + i * 8, y0 + j * 8, z + (9.6 if k == 1 else 0)))
            out.append((B.tm(m), BRICKS[k], 0.55))
        if open_:
            # Anleitungsheft lehnt am Ständer, unten in der Rinne
            heft = B.box(B.PX0 + 6, B.PX1 - 6, -14, B.Y_AXIS - 9, B.Z_AXIS - B.BARREL_R - 2.5, B.Z_AXIS - B.BARREL_R - 0.2)
            cover = B.box(B.PX0 + 16, B.PX1 - 16, 10, 70, B.Z_AXIS - B.BARREL_R - 2.8, B.Z_AXIS - B.BARREL_R - 2.4)
            out.append((B.tm(B.rot_panel(heft, B.OPEN_DEG)), "#FAFAF7", 0.2))
            out.append((B.tm(B.rot_panel(cover, B.OPEN_DEG)), "#2A6FD6", 0.3))
        # Steine in den Schalen
        for k, (x, y) in enumerate([(-80, 30), (-60, 110), (B.W + 40, 20), (B.W + 60, 120)]):
            m = brick(2, 2 if k % 2 else 1).translate((x, y, B.BASE_H + B.BIN_FLOOR))
            out.append((B.tm(m), BRICKS[k], 0.55))
    return out


def scene_stecken():
    """Schalen sind aufgesteckt: eine angehoben, eine abgenommen -> darunter Noppen zum Weiterbauen."""
    base, panel = B.bauplatte(), B.rot_panel(B.staender(), B.OPEN_DEG)
    sides = B.faecher(-B.SIDE_W, 2) + B.faecher(B.W, 3)
    pl, pr = B.pockets(-B.SIDE_W, 2), B.pockets(B.W, 3)
    bins = [B.schale(*pl[0]).translate((0, 0, B.BASE_H)), B.schale(*pl[1]).translate((0, 0, B.BASE_H)),
            B.schale(*pr[2]).translate((0, 0, B.BASE_H)), B.schale(*pr[1]).translate((0, 0, B.BASE_H + 26))]
    out = [(B.tm(base), BLACK, 0.35), (B.tm(sides), BLACK, 0.35), (B.tm(panel), PANEL, 0.35),
           (B.tm(Manifold.compose(bins)), WHITE, 0.3)]
    sx, sy = B.side_grid(B.W)
    gx, gy = sx - 4, sy - 4                       # Zellkante der rechten Platte
    for k, (i, j, nx, ny, lvl) in enumerate([(1, 1, 4, 2, 0), (6, 1, 2, 4, 0), (2, 3, 2, 2, 0), (2, 3, 4, 2, 1), (9, 2, 2, 2, 0)]):
        m = brick(nx, ny).translate((gx + i * 8, gy + j * 8, B.BASE_H + lvl * 9.6))
        out.append((B.tm(m), BRICKS[k % 4], 0.55))
    return out


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    if "--nur5" in sys.argv:
        S.render(scene_stecken(), 30, -40, fill=0.90).save(OUT / "pb-noppen-bautisch-5.jpg", quality=90)
        return
    s_open = scene(True)
    S.render(s_open, 28, -62, fill=0.90).save(OUT / "pb-noppen-bautisch-1.jpg", quality=90)   # Titel
    S.render(s_open, 62, -90, fill=0.92).save(OUT / "pb-noppen-bautisch-2.jpg", quality=90)   # von vorne oben
    S.render(scene(False, False), 30, -55, fill=0.90).save(OUT / "pb-noppen-bautisch-3.jpg", quality=90)  # zugeklappt
    S.render(scene(True, False), 18, -150, fill=0.88).save(OUT / "pb-noppen-bautisch-4.jpg", quality=90)  # hinten: Scharnier
    S.render(scene_stecken(), 30, -40, fill=0.90).save(OUT / "pb-noppen-bautisch-5.jpg", quality=90)  # Schalen stecken
    print("ok")


if __name__ == "__main__":
    main()
