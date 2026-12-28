"""Flugsimulation für Dreiflügler-Bumerangs (Blattelemente + Kreisel, viele Würfe gleichzeitig).

x = Wurfrichtung, y = links, z = oben; Rechtshänder. Näherung: Profilwerte sind angenommen
(cl0, cd0), kein gemessenes Profil.
Abwind: Glauert-Rotortheorie mit Längsgradient nach Drees (vorne schwächer als hinten -> Bumerang legt sich flach). Dient zum Vergleichen und Absichern, ersetzt keinen Testwurf.
"""
import numpy as np


def simuliere(mass, I, R, chord, v0, rev, neigung, hoch, cl0=0.3, cd0=0.05, wind=0.0, h0=1.7,
              dt=1e-3, tmax=8.0, n_blades=3, ne=8):
    """R, chord in m; Wurfparameter als gleich lange Arrays. Liefert Bahnen (Schritte, M, 3), NaN nach Landung."""
    v0, rev, neigung, hoch = (np.asarray(a, float) for a in np.broadcast_arrays(v0, rev, neigung, hoch))
    M, rho = len(v0), 1.2
    th, up, z = np.radians(neigung), np.radians(hoch), np.zeros(len(v0))
    f = np.stack([np.cos(up), z, np.sin(up)], 1)
    n = np.stack([-np.sin(th) * np.sin(up), np.cos(th), np.sin(th) * np.cos(up)], 1)
    ex, ey = f.copy(), np.cross(n, f)
    p = np.tile([0, 0, h0], (M, 1)).astype(float)
    v = v0[:, None] * f
    L = (I[2] * 2 * np.pi * rev)[:, None] * n
    rs = (np.arange(ne) + 0.5) / ne * R
    dA = chord * R / ne
    phi = np.repeat(2 * np.pi * np.arange(n_blades) / n_blades, ne)
    rr = np.tile(rs, n_blades)
    slope = 5.5                     # 2D-Profil bei kleiner Re-Zahl; Randeffekte stecken im Abwind
    A = np.pi * R * R
    vi = np.zeros(M)
    W = np.array([-wind, 0, 0])
    It = (I[0] + I[1]) / 2
    alive = np.ones(M, bool)
    out = []
    for _ in range(int(tmax / dt)):
        out.append(np.where(alive[:, None], p, np.nan))
        if not alive.any():
            break
        Ln = (L * n).sum(1, keepdims=True) * n
        om = Ln / I[2] + (L - Ln) / It                       # rotationssymmetrischer Kreisel
        er = np.cos(phi)[None, :, None] * ex[:, None] + np.sin(phi)[None, :, None] * ey[:, None]
        e = np.cross(n[:, None], er)
        r = er * rr[None, :, None]
        V = (v - W)[:, None] + np.cross(om[:, None], r)
        u, w = (V * e).sum(2), (V * n[:, None]).sum(2)
        va = v - W
        vn = (va * n).sum(1)
        vt = va - vn[:, None] * n
        mu = np.linalg.norm(vt, axis=1)
        chi = np.arctan2(mu, np.abs(vi - vn) + 1e-6)          # Strahlneigung
        kx = 4 / 3 * (1 - np.cos(chi)) / (np.sin(chi) + 1e-6)
        vorn = (er * (vt / (mu[:, None] + 1e-9))[:, None]).sum(2) * rr / R
        # Abwind strömt gegen den Schub -> Blatt steigt relativ zur Luft
        w = w + vi[:, None] * (1 - kx[:, None] * vorn)
        s = np.sqrt(u * u + w * w) + 1e-9
        al = np.arctan2(-w, np.abs(u))
        cl = np.clip(cl0 + slope * al, -0.8, 1.0) * np.where(u > 0, 1, 0.5)
        cd = cd0 + 0.08 * cl ** 2 + 1.2 * np.sin(al) ** 2
        d = (u[..., None] * e + w[..., None] * n[:, None]) / s[..., None]
        sg = np.where(u > 0, 1.0, -1.0)
        lift = (np.abs(u)[..., None] * n[:, None] - (sg * w)[..., None] * e) / s[..., None]
        F = 0.5 * rho * dA * (s * s)[..., None] * (cl[..., None] * lift - cd[..., None] * d)
        Tn = (F.sum(1) * n).sum(1)
        ziel = Tn / (2 * rho * A * np.sqrt(mu ** 2 + (vi - vn) ** 2) + 1e-6)
        vi = vi + dt / 0.02 * (ziel - vi)                     # Nachlauf baut sich in ~20 ms auf
        v = v + dt * (F.sum(1) / mass - np.array([0, 0, 9.81]))
        p = p + dt * v
        L = L + dt * np.cross(r, F).sum(1)
        a = np.linalg.norm(om, axis=1, keepdims=True) + 1e-12
        k, a = om / a, a * dt
        def dreh(q):
            return q * np.cos(a) + np.cross(k, q) * np.sin(a) + k * (k * q).sum(1, keepdims=True) * (1 - np.cos(a))
        n = dreh(n); n /= np.linalg.norm(n, axis=1, keepdims=True)
        ex = dreh(ex); ex -= (ex * n).sum(1, keepdims=True) * n; ex /= np.linalg.norm(ex, axis=1, keepdims=True)
        ey = np.cross(n, ex)
        alive &= p[:, 2] > 0
    return np.array(out)


def auswerten(P, greif=0.5):
    """Weite, kleinster Abstand zum Werfer auf dem Rückweg (über Greifhöhe), Höhe, Dauer je Wurf."""
    D = np.where(np.isnan(P[..., 0]), -1, np.hypot(P[..., 0], P[..., 1]))
    i = D.argmax(0)
    rueck = (np.arange(len(P))[:, None] >= i[None]) & (np.nan_to_num(P[..., 2], nan=-1) > greif)
    nah = np.where(rueck, D, np.inf).min(0)
    return D.max(0), nah, np.nanmax(P[..., 2], 0), (D >= 0).sum(0)


def wurfraster():
    g = np.meshgrid([10, 12.5, 15, 17.5, 20], [8, 11, 14], [0, 10, 20, 30], [0, 8, 16, 24], indexing="ij")
    return [a.ravel() for a in g]
