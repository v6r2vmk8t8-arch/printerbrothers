"""Nimmt die Karteikarten von Französisch, Italienisch und Spanisch auf: public/stimme/<fr|it|es>-<Stufe>.json.

Nur nötig, wenn dort Karteikarten dazukommen oder sich ändern. Läuft am eigenen Rechner, nicht beim Deploy.
Stimmen: Kokoro 82M (Apache-2.0), die französische beruht auf dem SIWIS-Datensatz (CC BY 4.0). Es wird nichts an einen Dienst geschickt.
Wie bei aufnehmen.py hört eine Spracherkennung (Whisper) jede Aufnahme nach. Was sie nicht
erkennt (meist sehr kurze Wörter), wird nicht gespeichert: Dort liest das Gerät vor, wenn es eine Stimme für die Sprache hat.

  pip install piper-tts sherpa-onnx onnxruntime numpy      (dazu ffmpeg und node; piper nur für die Lautschrift)
  Beide Modelle von https://github.com/k2-fsa/sherpa-onnx/releases in einen Ordner entpacken:
    tts-models/kokoro-multi-lang-v1_0.tar.bz2, asr-models/sherpa-onnx-whisper-small.tar.bz2
  python3 sprache/aufnehmen_wahlfach.py <Ordner mit den Modellen> [fr-7 it-7 …]

Schon vorhandene Aufnahmen bleiben, nur neue Texte werden aufgenommen.
"""
import base64
import difflib
import json
import pathlib
import re
import subprocess
import sys
import unicodedata

import numpy as np
import onnxruntime
import sherpa_onnx
from piper_tts.phonemize_espeak import EspeakPhonemizer

HIER = pathlib.Path(__file__).resolve().parent
ZIEL = HIER.parent / "public" / "stimme"
STIMMEN = {"fr": 30, "it": 35, "es": 28}   # ff_siwis, if_sara, ef_dora
# Versuche: Tempo, Satzzeichen für einzelne Wörter, Schlusszeichen. Langsamer gesprochen wird erst danach (LANGSAM),
# weil die Stimme bei niedrigem Tempo vor kurzen Wörtern einen Laut dazuerfindet („e sabato“).
VERSUCHE = ((1.0, ".", True), (1.0, ".", False), (1.05, "?", True), (0.95, "!", True), (1.1, ".", True), (0.95, "", False))
LANGSAM = 0.86


modelle = pathlib.Path(sys.argv[1])
lautschrift = EspeakPhonemizer()


class Sprecher:
    """Kokoro direkt über onnxruntime: Die Lautschrift kommt von espeak, damit wirklich Französisch, Italienisch oder Spanisch gesprochen wird."""
    RATE = 24000
    LAUTE = {"tʃ": "ʧ", "dʒ": "ʤ", "ts": "ʦ", "dz": "ʣ", "aɪ": "I", "aʊ": "W", "eɪ": "A", "oʊ": "O", "ɔɪ": "Y"}

    def __init__(self, sprache):
        m = modelle / "kokoro-multi-lang-v1_0"
        opt = onnxruntime.SessionOptions()
        opt.intra_op_num_threads = 2
        self.sprache, self.netz = sprache, onnxruntime.InferenceSession(str(m / "model.onnx"), opt)
        zeilen = (m / "tokens.txt").read_text("utf8").split("\n")
        self.zeichen = {z[: z.rindex(" ")]: int(z[z.rindex(" ") + 1:]) for z in zeilen if z}
        self.stil = np.fromfile(m / "voices.bin", np.float32).reshape(-1, 510, 1, 256)[STIMMEN[sprache]]

    def sprich(self, text, tempo, schluss):
        laut = unicodedata.normalize("NFD", espeak(text, self.sprache)).replace("c\u0327", "ç").replace("-", "").replace("iʲ", "i")
        for a, b in self.LAUTE.items():
            laut = laut.replace(a, b)
        fehlt = set(laut) - set(self.zeichen)
        if fehlt:
            print(f"  „{text}“: Laute ohne Zeichen {fehlt}", flush=True)
        t = [self.zeichen[x] for x in laut if x in self.zeichen]
        ein = dict(zip([e.name for e in self.netz.get_inputs()], (np.array([[0, *t, 0] if schluss else [0, *t]], np.int64), self.stil[len(t)], np.array([tempo], np.float32))))
        return self.netz.run(None, ein)[0].reshape(-1)


def erkennung(sprache):
    w = str(modelle / "sherpa-onnx-whisper-small" / "small-")
    return sherpa_onnx.OfflineRecognizer.from_whisper(encoder=w + "encoder.int8.onnx", decoder=w + "decoder.int8.onnx", tokens=w + "tokens.txt",
                                                      language=sprache, num_threads=2)


def espeak(text, sprache):
    roh = "".join(x for satz in lautschrift.phonemize(sprache, text.replace("’", "'")) for x in satz)
    return re.sub(r"\([a-z-]+\)", "", roh)   # Sprachwechsel-Marken wie (en)


def laute(text, sprache):
    """Lautfolge ohne Betonung und Satzzeichen: so zählen „où“ und „ou“ oder „12“ und „douze“ als gleich."""
    return "".join(x for x in unicodedata.normalize("NFC", espeak(text, sprache)) if x.isalpha() and x not in "ˈˌː")


def putzen(ton, rate):
    """Stille am Rand kürzen, alles gleich laut."""
    laut = np.nonzero(np.abs(ton) > 0.004)[0]
    ton = ton[max(0, laut[0] - int(rate * 0.12)): laut[-1] + int(rate * 0.12)]
    ton = ton * min(0.12 / float(np.sqrt(np.mean(ton[np.abs(ton) > 0.02] ** 2))), 0.95 / float(np.abs(ton).max()))
    return np.concatenate([np.zeros(int(rate * 0.05)), ton, np.zeros(int(rate * 0.12))]).astype(np.float32)


def mp3(ton, rate):
    return subprocess.run(
        ["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "-", "-af", f"atempo={LANGSAM}", "-b:a", "48k", "-map_metadata", "-1", "-f", "mp3", "-"],
        input=ton.tobytes(), stdout=subprocess.PIPE, check=True).stdout


def aufnehmen(text, sprache, tts, ohr):
    # „faire – fait“ mit Pause dazwischen, „…“ wird nicht gesprochen
    sprich = re.sub(r"\s+", " ", text.replace("’", "'").replace(" – ", ", ").replace("…", " ")).strip()
    offen = sprich[-1] not in ".?!"
    soll, gehoert = laute(sprich, sprache), []
    for tempo, ende, schluss in VERSUCHE:
        ton = putzen(tts.sprich(sprich + (ende if offen else ""), tempo, schluss), tts.RATE)
        pause = np.zeros(int(tts.RATE * 0.3), np.float32)
        s = ohr.create_stream()
        s.accept_waveform(tts.RATE, np.concatenate([pause, ton, pause]))
        ohr.decode_stream(s)
        gehoert.append(s.result.text.strip())
        ist = laute(gehoert[-1], sprache)
        # Bei ganzen Sätzen genügt fast gleich („dov’è“ und „dove è“), einzelne Wörter müssen stimmen
        if ist == soll or len(soll) > 12 and difflib.SequenceMatcher(None, ist, soll).ratio() >= 0.9:
            return mp3(ton, tts.RATE), None
    return None, gehoert


texte = json.loads(subprocess.run(["node", str(HIER / "texte.mjs")], stdout=subprocess.PIPE, check=True).stdout)
for name in sys.argv[2:] or [n for n in texte if "-" in n]:
    sprache = name[:2]
    tts, ohr = Sprecher(sprache), erkennung(sprache)
    datei = ZIEL / f"{name}.json"
    alt = json.loads(datei.read_text("utf8")) if datei.exists() else {}
    neu = {}
    for text in texte[name]:
        if text in alt:
            neu[text] = alt[text]
            continue
        ton, unklar = aufnehmen(text, sprache, tts, ohr)
        if ton:
            neu[text] = base64.b64encode(ton).decode()
        else:
            print(f"  {name}: ohne Aufnahme „{text}“, verstanden wurde {unklar}", flush=True)
        datei.write_text(json.dumps({**alt, **neu}, ensure_ascii=False, indent=0) + "\n", "utf8")   # Zwischenstand
    datei.write_text(json.dumps(neu, ensure_ascii=False, indent=0) + "\n", "utf8")
    print(f"{datei.name}: {len(neu)} Aufnahmen, {datei.stat().st_size // 1024} KB", flush=True)
