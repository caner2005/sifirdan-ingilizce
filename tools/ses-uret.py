"""Doğal sesleri Kokoro-82M (Apache-2.0) ile üretir.
Kullanım: python tools/ses-uret.py liste.json us|gb parça parça_sayısı eski_klasör çıktı_klasörü"""
import json, os, random, re, shutil, subprocess, sys
import numpy as np

liste, aksan, parca, toplam, eski, cikti = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5], sys.argv[6]
isler = [x for i, x in enumerate(json.load(open(liste, encoding="utf-8"))) if i % toplam == parca]
hedef = os.path.join(cikti, aksan)
os.makedirs(hedef, exist_ok=True)
yol = lambda x: os.path.join(hedef, x["id"] + ".ogg")
for x in isler:
    e = os.path.join(eski, aksan, x["id"] + ".ogg")
    if os.path.exists(e):
        shutil.copy(e, yol(x))
eksik = [x for x in isler if not os.path.exists(yol(x))]
print(f"{len(isler)} metin, {len(eksik)} yeni kayıt", flush=True)

# Denetim modeli baştan yüklenir: sorun varsa üretimden önce görünsün
from faster_whisper import WhisperModel
m = WhisperModel("base.en", compute_type="int8")

if eksik:
    from kokoro import KPipeline
    p = KPipeline(lang_code="a" if aksan == "us" else "b", repo_id="hexgrad/Kokoro-82M")
    ses = "af_heart" if aksan == "us" else "bf_emma"
    for n, x in enumerate(eksik):
        t = x["t"] if re.search(r"[.?!]$", x["t"]) else x["t"] + "."
        # Tek kelimeler biraz yavaş söylenince daha anlaşılır oluyor
        y = np.concatenate([np.asarray(r.audio) for r in p(t, voice=ses, speed=0.85 if len(t.split()) < 3 else 0.95)])
        ham = (np.clip(y * 0.95 / max(0.3, float(np.abs(y).max())), -1, 1) * 32767).astype("<i2").tobytes()
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "-", "-c:a", "libopus", "-b:a", "24k", yol(x)], input=ham, check=True)
        if n == 0:
            print("İlk kayıt:", x["t"], "->", " ".join(g.text for g in m.transcribe(yol(x), language="en")[0]), flush=True)
        if n % 100 == 0:
            print(n, flush=True)

# Anlaşılırlık denetimi: rastgele kayıtları konuşma tanımaya dinlet
sade = lambda s: re.sub(r"[^a-z0-9 ]", "", s.lower().replace("-", " ")).split()
random.seed(1)
for ad, grup in (("cümle", [x for x in isler if len(x["t"].split()) > 3]), ("kelime", [x for x in isler if len(x["t"].split()) == 1])):
    dogru = top = 0
    kotu = []
    for x in random.sample(grup, min(40, len(grup))):
        duy = sade(" ".join(s.text for s in m.transcribe(yol(x), language="en")[0]))
        a = sade(x["t"])
        k = sum(w in duy for w in a)
        dogru += k
        top += len(a)
        if k < len(a):
            kotu.append(f"{x['t']} -> {' '.join(duy)}")
    print(f"DENETIM {aksan} {ad}: %{round(100 * dogru / max(1, top))} anlaşıldı. Farklar: {kotu[:8]}", flush=True)
