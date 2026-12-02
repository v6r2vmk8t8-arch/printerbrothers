"""PB Taschen-Disc TPU: weiche, biegsame Variante der Taschen-Disc (Ø 100 mm) aus TPU 95A.

Gleiche Form wie pb_taschen_disc.py, aber für TPU angepasst:
- Dickerer Rand + Lippe: TPU ist weich, der Rand muss die Form alleine halten (Flugstabilität).
- Etwas dünnere Scheibe: lässt sich biegen/knautschen, passt besser in die Hosentasche, tut beim Fangen nicht weh.
- Nur einfarbig (AMS lite verarbeitet kein TPU) – Logo + Schrift 0.6 mm tief graviert,
  damit die Vertiefungen beim breitgedrückten TPU-Erstlayer nicht zulaufen.
- Gedruckt KOPFÜBER (Oberseite auf der texturierten Platte), ohne Stützen.

Aufruf:  python3 3d-druck/src/pb_taschen_disc_tpu.py
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import pb_taschen_disc as D  # noqa: E402
import pb_kaffeeklipp as KK  # noqa: E402
from stl_tools import check, preview  # noqa: E402  (Pfad wird von pb_taschen_disc gesetzt)

OUT = D.ROOT / "3d-druck/taschen-disc"
TPU_DICHTE = 1.21  # g/cm³ (TPU 95A)

# --- TPU-Parameter (überschreiben die PLA-Werte) ---
D.PLATE = 1.6     # Scheibe: 8 Lagen à 0.2 – biegsam, aber nicht labberig
D.RIM_IN = 3.2    # Rand oben (PLA: 2.6)
D.LIP = 4.6       # Lippe unten (PLA: 4.0)
D.ENGRAVE = 0.6   # Gravurtiefe (PLA: 0.4)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    _, _, _, engraved = D.build()
    assert len(engraved.decompose()) == 1
    eng = KK.to_tm(D.flip(engraved).translate((90, 90, 0)))
    check(eng, "TPU einfarbig (graviert)", (180, 180, 180))
    eng.export(OUT / "pb-taschen-disc-tpu_100mm_einfarbig.stl")
    print(f"Masse TPU ({TPU_DICHTE} g/cm³): {engraved.volume() / 1000 * TPU_DICHTE:.1f} g")
    preview({"disc": KK.to_tm(engraved)}, OUT / "pb-taschen-disc-tpu_vorschau.png",
            colors={"disc": "#2B8C5A"})


if __name__ == "__main__":
    main()
