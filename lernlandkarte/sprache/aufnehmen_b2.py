"""Nimmt die Hörtexte des Kurses „Englisch B2“ auf: public/stimme/b2/<id>.mp3 (Texte: public/stufen/englisch-b2/hoertexte.js).

Nur nötig, wenn sich ein Hörtext ändert. Läuft am eigenen Rechner, nicht beim Deploy. Es wird nichts an einen Dienst geschickt.
Stimmen: Kokoro 82M (Apache-2.0), britisch, eine Frau und ein Mann. Die Karteikarten des Kurses nimmt aufnehmen.py auf (Name „englisch-b2“).
Eine Spracherkennung (Whisper) hört jeden Absatz nach; was stark abweicht, steht am Ende in der Liste und gehört von Hand angehört.

  pip install sherpa-onnx numpy      (dazu ffmpeg und node)
  Modelle von https://github.com/k2-fsa/sherpa-onnx/releases in einen Ordner entpacken:
    tts-models/kokoro-multi-lang-v1_0.tar.bz2, asr-models/sherpa-onnx-whisper-small.en.tar.bz2
  python3 sprache/aufnehmen_b2.py <Ordner mit den Modellen> [knie …]
"""
import difflib
import json
import pathlib
import re
import subprocess
import sys
import tempfile

import numpy as np
import sherpa_onnx

HIER = pathlib.Path(__file__).resolve().parent
PUB = HIER.parent / "public"
ZIEL = PUB / "stimme" / "b2"
FRAU, MANN = 21, 26   # bf_emma, bm_george
STIMME = {"Physio": FRAU, "Patient": MANN, "Host": MANN, "Laura": FRAU}
VORTRAG = {"ruecken": MANN, "balance": FRAU}

# Wörter, die im Wörterbuch der Stimme fehlen. Ohne Eintrag lässt sie das Wort einfach aus!
AUSSPRACHE = {
    "gets": "ɡ ɛ t s", "that's": "ð ˈ a t s", "placements": "p l ˈ A s m ə n t s", "patients": "p ˈ A ʃ ᵊ n t s",
    "activities": "a k t ˈ ɪ v ɪ t i z", "exceptions": "ɪ k s ˈ ɛ p ʃ ᵊ n z", "exercises": "ˈ ɛ k s ə s I z ɪ z",
}

modelle = pathlib.Path(sys.argv[1])
k = modelle / "kokoro-multi-lang-v1_0"
woerterbuch = (k / "lexicon-gb-en.txt").read_text("utf8").rstrip("\n") + "\n" + "".join(f"{x} {y}\n" for x, y in AUSSPRACHE.items())
lexikon = pathlib.Path(tempfile.mkdtemp()) / "lexikon.txt"
lexikon.write_text(woerterbuch, "utf8")
bekannt = {z.split(" ")[0] for z in woerterbuch.split("\n")}
tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
    kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=str(k / "model.onnx"), voices=str(k / "voices.bin"), tokens=str(k / "tokens.txt"),
                                                   data_dir=str(k / "espeak-ng-data"), lexicon=str(lexikon)), num_threads=3)))
w = str(modelle / "sherpa-onnx-whisper-small.en" / "small.en-")
ohr = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=w + "encoder.int8.onnx", decoder=w + "decoder.int8.onnx", tokens=w + "tokens.txt", num_threads=3)


def worte(t):
    return re.sub(r"[^a-z ]", "", t.lower().replace("-", " ")).split()


def hoeren(ton, rate):
    s = ohr.create_stream()
    s.accept_waveform(rate, ton)
    ohr.decode_stream(s)
    return s.result.text


quelle = (PUB / "stufen/englisch-b2/hoertexte.js").read_text("utf8")
texte = json.loads(subprocess.run(["node", "-e", quelle + "\nprocess.stdout.write(JSON.stringify(B2_HOER))"], stdout=subprocess.PIPE, check=True).stdout)
fehlt = {w for x in texte.values() for _, t in x["t"] for w in re.split(r"[^a-z']+", t.lower().replace("’", "'")) if w and w not in bekannt}
if fehlt:
    sys.exit(f"Bitte bei AUSSPRACHE eintragen: {', '.join(sorted(fehlt))}")
ZIEL.mkdir(parents=True, exist_ok=True)
for name in sys.argv[2:] or texte:
    teile, rate = [], 24000
    for wer, text in texte[name]["t"]:
        for satz in re.split(r"(?<=[.?!]) ", text):   # Satz für Satz, dazwischen eine natürliche Pause
            soll, beste = worte(satz.replace("’", "'")), (-1, None, "")
            for tempo in (0.95, 1.0, 0.9, 0.97, 0.87):   # nicht verstanden: noch einmal in anderem Tempo, die beste Fassung zählt
                a = tts.generate(satz.replace("’", "'"), sid=STIMME.get(wer) or VORTRAG[name], speed=tempo)
                rate, ton = a.sample_rate, np.array(a.samples, np.float32)
                gehoert = hoeren(ton, rate)
                beste = max(beste, (difflib.SequenceMatcher(None, soll, worte(gehoert)).ratio(), ton, gehoert), key=lambda x: x[0])
                if beste[0] >= 0.95:
                    break
            guete, ton, gehoert = beste
            if guete < 0.95:
                print(f"  {name}: bitte anhören „{satz}“, verstanden wurde „{gehoert.strip()}“", flush=True)
            teile += [ton, np.zeros(int(rate * 0.3), np.float32)]
        teile.append(np.zeros(int(rate * 0.35), np.float32))
    ziel = ZIEL / f"{name}.mp3"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-18:TP=-2", "-ar", "24000", "-b:a", "48k", "-map_metadata", "-1", str(ziel)],
                   input=np.concatenate(teile).astype(np.float32).tobytes(), check=True)
    print(f"{ziel.name}: {sum(map(len, teile)) / rate:.0f} s, {ziel.stat().st_size // 1024} KB", flush=True)
