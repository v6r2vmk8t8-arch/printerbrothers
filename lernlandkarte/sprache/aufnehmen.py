"""Nimmt die englischen Texte der Karte mit einer britischen Stimme auf: public/stimme/<Stufe>.json und uhr.json.

Nur nötig, wenn englische Karteikarten dazukommen oder sich ändern. Läuft am eigenen Rechner, nicht beim Deploy.
Stimme: Piper en_GB-cori-high (aus gemeinfreien LibriVox-Aufnahmen). Es wird nichts an einen Dienst geschickt.
Jede Aufnahme hört eine Spracherkennung (Whisper) nach. Klingt sie nicht wie der Text, wird sie neu gemacht;
was auch nach vielen Versuchen nicht erkannt wird, steht am Ende in der Liste und gehört von Hand angehört.

  pip install piper-tts sherpa-onnx numpy      (dazu ffmpeg und node)
  Beide Modelle von https://github.com/k2-fsa/sherpa-onnx/releases in einen Ordner entpacken:
    tts-models/vits-piper-en_GB-cori-high.tar.bz2, asr-models/sherpa-onnx-whisper-small.en.tar.bz2
  python3 sprache/aufnehmen.py <Ordner mit den Modellen> [3 5 6 uhr englisch-b2]

Schon vorhandene Aufnahmen bleiben, nur neue Texte werden aufgenommen. Alles neu: public/stimme/ vorher leeren.
"""
import base64
import json
import pathlib
import re
import subprocess
import sys

import numpy as np
import sherpa_onnx
from piper_tts import PiperVoice, SynthesisConfig

HIER = pathlib.Path(__file__).resolve().parent
ZIEL = HIER.parent / "public" / "stimme"
VERSUCHE = 14

# Was anders gesprochen werden soll, als es auf der Karte steht (ganze Sätze auch in public/sprechen.js bei SATZ eintragen)
SPRICH = {
    "is / are": "is, are.",
    "Yes, please. / No, thank you.": "Yes, please. No, thank you.",
    "PE": "P. E.",
    # allein gesprochen undeutlich
    "dog": "A dog.",
    "ear": "An ear.",
    "maths": "Maths?",
    "duck": "The duck can swim.",
    "baby": "This is a baby.",
    "rubber": "This is a rubber.",
    "bread": "I like bread.",
    "book": "This is a book.",
    "bird": "This is a bird.",
    "pig": "This is a pig.",
    "fish": "This is a fish.",
    "chair": "This is a chair.",
    "door": "This is a door.",
    "dress": "This is a dress.",
    "scarf": "This is a scarf.",
    "leg": "This is my leg.",
    "banana": "This is a banana.",
    "bedroom": "This is my bedroom.",
    "head": "My head.",
    "egg": "An egg.",
    "cap": "A cap.",
    "garden": "The garden.",
    "bed": "My bed.",
    "hair": "My hair.",
    "arm": "My arm.",
    "desk": "A desk.",
    "jump": "I jump.",
    "Jump!": "Jump, jump!",
    "the wrist": "This is my wrist.",
    "the rib": "This rib is broken.",
    "a tendon": "This is a tendon.",
    "bone marrow": "This is bone marrow.",
    "dizzy": "I feel dizzy.",
    # deutsches Wort im englischen Satz: Lautschrift, damit es deutsch klingt
    "What’s “Lineal” in English?": "What's [[lineˈɑːl]] in English?",
}

modelle = pathlib.Path(sys.argv[1])
stimme = PiperVoice.load(str(modelle / "vits-piper-en_GB-cori-high" / "en_GB-cori-high.onnx"))
RATE = stimme.config.sample_rate
w = str(modelle / "sherpa-onnx-whisper-small.en" / "small.en-")
ohr = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=w + "encoder.int8.onnx", decoder=w + "decoder.int8.onnx", tokens=w + "tokens.txt", num_threads=1)


def laute(text):
    """Lautfolge ohne Betonung: so zählen „two“ und „to“ oder „8“ und „eight“ als gleich."""
    text = re.sub(r"£(\d+)\.(\d+)", r"\1 pounds \2", text)
    return re.sub(r"[^a-zæðŋɐɑɒɔəɛɜɡɪɹʃʊʌʒθ]", "", "".join(x for satz in stimme.phonemize(text.replace("’", "'")) for x in satz))


def hoeren(ton):
    pause = np.zeros(int(RATE * 0.3), np.float32)
    s = ohr.create_stream()
    s.accept_waveform(RATE, np.concatenate([pause, ton, pause]))
    ohr.decode_stream(s)
    return s.result.text.strip()


def aufnehmen(text):
    sprich = SPRICH.get(text, text).replace("’", "'")
    offen = sprich[-1] not in ".?!"   # einzelne Wörter: einmal mit Rufzeichen, einmal mit Punkt, je nachdem was sauberer klingt
    soll = ".+".join(laute(x) for x in re.split(r"\[\[.*?\]\]", sprich))   # was in Lautschrift steht, kennt die Erkennung nicht
    gehoert = []
    for i in range(VERSUCHE):
        art = SynthesisConfig(noise_scale=(0.3, 0.5, 0.667)[i % 3], noise_w_scale=(0.3, 0.5, 0.8)[i % 3], length_scale=(1.15, 1.25, 1.05, 1.35)[i % 4])
        ton = putzen(np.concatenate([t.audio_float_array for t in stimme.synthesize(sprich + (("!", ".")[i // 2 % 2] if offen else ""), art)]))
        gehoert.append(hoeren(ton))
        if re.fullmatch(soll, laute(gehoert[-1])):
            return ton, None
        if i == 0:
            erste = ton
    return erste, gehoert


def putzen(ton):
    """Stille am Rand kürzen, alles gleich laut."""
    laut = np.nonzero(np.abs(ton) > 0.004)[0]
    ton = ton[max(0, laut[0] - int(RATE * 0.12)): laut[-1] + int(RATE * 0.12)]
    ton = ton * min(0.12 / float(np.sqrt(np.mean(ton[np.abs(ton) > 0.02] ** 2))), 0.95 / float(np.abs(ton).max()))
    return np.concatenate([np.zeros(int(RATE * 0.05)), ton, np.zeros(int(RATE * 0.12))]).astype(np.float32)


def mp3(ton):
    return subprocess.run(
        ["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-", "-b:a", "48k", "-map_metadata", "-1", "-f", "mp3", "-"],
        input=ton.tobytes(), stdout=subprocess.PIPE, check=True).stdout


texte = json.loads(subprocess.run(["node", str(HIER / "texte.mjs")], stdout=subprocess.PIPE, check=True).stdout)
ZIEL.mkdir(exist_ok=True)
for name in sys.argv[2:] or [n for n in texte if "-" not in n]:   # Wahlfächer: aufnehmen_wahlfach.py
    datei = ZIEL / f"{name}.json"
    alt = json.loads(datei.read_text("utf8")) if datei.exists() else {}
    neu = {}
    for text in texte[name]:
        if text not in alt:
            ton, unklar = aufnehmen(text)
            alt[text] = base64.b64encode(mp3(ton)).decode()
            if unklar:
                print(f"  {name}: bitte anhören „{text}“, verstanden wurde {unklar}", flush=True)
        neu[text] = alt[text]
        datei.write_text(json.dumps({**alt, **neu}, ensure_ascii=False, indent=0) + "\n", "utf8")   # Zwischenstand
    datei.write_text(json.dumps(neu, ensure_ascii=False, indent=0) + "\n", "utf8")
    print(f"{datei.name}: {len(neu)} Aufnahmen, {datei.stat().st_size // 1024} KB", flush=True)
