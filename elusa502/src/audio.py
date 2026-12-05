# -*- coding: utf-8 -*-
"""elusa 502: Lo-Fi-Beat + Meme-SFX unter die eigene Stimme -> build/mix.wav
Beat: 88 BPM Boom-Bap, E-Piano (Dm7 – G7 – Cmaj7 – Am7), Vinyl-Knistern.
Bei „Bro.“ stoppt die Musik mit Plattenkratzer, beim Reveal kommt sie heller zurück; beim „Plot Twist“ kurzer Stopp."""
import json, os, subprocess
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); B = os.path.join(ROOT, "build"); SR = 48000
rng = np.random.default_rng(11); db = lambda x: 10 ** (x / 20)


def load(p):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).copy()


def env(n, a=.002, d=.1):
    t = np.arange(n) / SR; e = np.exp(-t / d); na = max(1, int(a * SR)); e[:na] *= np.linspace(0, 1, na); return e


def filt(x, lo=None, hi=None, o=2):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); H = np.ones_like(f)
    if hi: H /= np.sqrt(1 + (f / hi) ** (2 * o))
    if lo: H /= np.sqrt(1 + (lo / np.maximum(f, 1e-3)) ** (2 * o))
    return np.fft.irfft(X * H, len(x)).astype(np.float32)


sine = lambda f, n, p=0: np.sin(2 * np.pi * f * np.arange(n) / SR + p).astype(np.float32)
noise = lambda n: rng.standard_normal(n).astype(np.float32)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)


def reverb(x, dec=1.5, mix=.3):
    n = int(dec * SR); ir = noise(n) * np.exp(-np.arange(n) / SR / (dec / 5)); ir = filt(ir, hi=5000); ir /= np.sqrt((ir ** 2).sum()) * 4
    y = np.fft.irfft(np.fft.rfft(x, len(x) + n) * np.fft.rfft(ir, len(x) + n))[:len(x)]
    return (x * (1 - mix) + y.astype(np.float32) * mix * 2).astype(np.float32)


def sweep(n, f0, f1, tau=None):
    t = np.arange(n) / SR
    f = f1 + (f0 - f1) * np.exp(-t / tau) if tau else np.linspace(f0, f1, n)
    return np.sin(2 * np.pi * np.cumsum(f) / SR).astype(np.float32)


def sfx(kind, dur=None):
    if kind == "boom":       # „Vine Boom“
        n = int(1.6 * SR); x = sweep(n, 120, 38, .08) * env(n, .001, .55)
        x = np.tanh(x * 3) + filt(noise(n), 40, 900) * env(n, .001, .04) * .6
        return reverb(x.astype(np.float32) * .9, 1.6, .3)
    if kind == "boomsoft": return sfx("boom") * .5
    if kind == "scratch":
        n = int(.5 * SR); t = np.arange(n) / SR
        f = 900 + 700 * np.sin(2 * np.pi * 9 * t) * np.exp(-t / .3)
        return (filt(noise(n), 400, 5000) * .5 + np.sin(2 * np.pi * np.cumsum(f) / SR) * .3) * env(n, .002, .18) * .8
    if kind == "hiss": n = int(.8 * SR); t = np.arange(n) / SR; return filt(noise(n), 2000, 9000) * np.minimum(1, t / .05) * np.exp(-t / .35) * .3
    if kind == "beep": n = int(.12 * SR); return sine(2400, n) * env(n, .001, .1) * .2
    if kind == "buzz":
        n = int(.7 * SR); t = np.arange(n) / SR
        return filt((np.sign(np.sin(2 * np.pi * 160 * t)) * .5).astype(np.float32), 60, 900) * (((t % .35) < .25)) * .35
    if kind == "ping": n = int(.6 * SR); return reverb(((sine(1568, n) + sine(2093, n) * .6) * env(n, .001, .12) * .25).astype(np.float32), .6, .25)
    if kind == "sniff":
        n = int(.5 * SR); t = np.arange(n) / SR
        return filt(noise(n), 1500, 7000) * (np.sin(np.pi * np.clip(t / .22, 0, 1)) + np.sin(np.pi * np.clip((t - .26) / .2, 0, 1)) * (t > .26)) * .2
    if kind == "pop": n = int(.12 * SR); return sweep(n, 1200, 400, .02) * env(n, .0005, .035) * .35
    if kind == "whoosh": n = int(.45 * SR); t = np.arange(n) / SR; return filt(noise(n), 300, 5000) * np.sin(np.pi * t / t[-1]) ** 2 * .35
    if kind == "cash":
        n = int(1.0 * SR); x = np.zeros(n, np.float32)
        for k, f in enumerate((1568, 2093, 2637)): i = int(k * .07 * SR); x[i:] += sine(f, n - i) * env(n - i, .001, .25) * .15
        return reverb(x, .8, .3)
    if kind == "stamp": n = int(.3 * SR); return (sweep(n, 180, 60, .02) * env(n, .001, .08) + filt(noise(n), 300, 3000) * env(n, .001, .02)) * .6
    if kind == "ding": n = int(1.2 * SR); return reverb(((sine(1174.7, n) + .5 * sine(1760, n)) * env(n, .001, .4) * .2).astype(np.float32), 1.2, .3)
    if kind == "tick": n = int(.03 * SR); return sine(3200, n) * env(n, .0003, .006) * .25
    if kind == "shimmer":
        d = dur or 1.5; n = int(d * SR); t = np.arange(n) / SR
        x = sum(sine(f, n, p) for f, p in ((1568, 0), (1975.5, 1), (2349.3, 2), (3136, .5)))
        return reverb((x * (.5 + .5 * np.sin(2 * np.pi * 7 * t)) * np.minimum(1, t / .2) * np.minimum(1, (d - t) / .5) * .035).astype(np.float32), 1.2, .4)
    if kind == "glitch":
        n = int(.6 * SR); t = np.arange(n) / SR
        return (np.sign(np.sin(2 * np.pi * 90 * t)) * .3 + filt(noise(n), 300, 8000) * .4) * ((np.sin(2 * np.pi * 26 * t) > 0)) * env(n, .001, .35)
    if kind == "truck": d = dur or 1.2; n = int(d * SR); t = np.arange(n) / SR; return (filt(noise(n), 50, 600) * .5 + sine(70, n) * .2) * np.sin(np.pi * t / d) * .5
    if kind == "siren": n = int(1.0 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(700 + 250 * np.sin(2 * np.pi * 3 * t)) / SR) * env(n, .01, .5) * .12
    return np.zeros(1, np.float32)


def epiano(f, dur, vel):
    n = int(dur * SR); t = np.arange(n) / SR
    x = (np.sin(2 * np.pi * f * t) + .25 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 3) + .12 * np.sin(2 * np.pi * f * 3.01 * t) * np.exp(-t * 6))
    x *= np.exp(-t * 1.3) * np.minimum(1, t / .006) * (1 + .15 * np.sin(2 * np.pi * 5 * t))
    return (x * vel * .22).astype(np.float32)


def main():
    man = json.load(open(os.path.join(B, "manifest.json"))); sc = man["scenes"]
    T = sc[-1]["start"] + sc[-1]["duration"]; n = int(round(T * SR)); t = np.arange(n) / SR
    voice = np.zeros(n, np.float32); v = load(os.path.join(ROOT, "stimme.mp3")); voice[:min(n, len(v))] = v[:n]
    fx = np.zeros(n, np.float32); marks = {}
    for s in sc:
        for e in json.load(open(os.path.join(B, "scenes", s["id"] + ".sfx.json"))):
            if e["type"].startswith("mark_"): marks[e["type"]] = s["start"] + e["t"]; continue
            x = sfx(e["type"], e.get("dur")) * e.get("gain", 1); j = int(round((s["start"] + max(0, e["t"])) * SR))
            if j < n: m = min(len(x), n - j); fx[j:j + m] += x[:m]
    # Zeitpunkte: „Bro.“ (Musik-Stopp) aus den Wörtern, Reveal/Plot Twist aus den Markern
    e07 = next(s for s in sc if s["id"] == "e07"); BRO = e07["start"] + e07["words"][0]["start"] - .05
    REV, TWI = marks["mark_reveal"], marks["mark_twist"]
    # --- Lo-Fi-Beat ---
    bpm = 88; beat = 60 / bpm; swing = .06
    L = n + 4 * SR; mus = np.zeros(L, np.float32)
    def put(x, tt, g=1.0):
        i = int(tt * SR)
        if 0 <= i < L: m = min(len(x), L - i); mus[i:i + m] += x[:m] * g
    kn = int(.4 * SR); kick = (sweep(kn, 130, 45, .035) * env(kn, .001, .17)).astype(np.float32)
    sn = int(.3 * SR); snare = (filt(noise(sn), 900, 7000) * env(sn, .001, .09) * .8 + sine(190, sn) * env(sn, .001, .05) * .5).astype(np.float32)
    hn = int(.06 * SR); hat = filt(noise(hn), 7000, 14000) * env(hn, .0005, .014)
    chords = [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71], [57, 60, 64, 67]]  # Dm7 G7 Cmaj7 Am7
    bass = [38, 43, 36, 45]
    nbar = int(T / (beat * 4)) + 2
    for b in range(nbar):
        t0 = b * beat * 4; ch = chords[b % 4]
        for c in ch: put(epiano(NOTE(c), beat * 4, .7), t0 + .01 * rng.random())
        put(epiano(NOTE(ch[-1] + 12), beat * 1.5, .35), t0 + beat * 2.5 + swing)
        bn = int(beat * 3.5 * SR); bt = np.arange(bn) / SR
        put((np.sin(2 * np.pi * NOTE(bass[b % 4]) * bt) * np.exp(-bt * 1.2) * .55).astype(np.float32), t0)
        for k in range(4):
            tb = t0 + k * beat
            if k in (0, 2): put(kick, tb, .9)
            if k == 2 and b % 2: put(kick, tb + beat / 2 + swing, .6)
            if k in (1, 3): put(snare, tb, .55)
            put(hat, tb, .35); put(hat, tb + beat / 2 + swing, .22)
    mus = mus[:n]
    crackle = np.zeros(n, np.float32); idx = rng.integers(0, n, int(T * 25)); crackle[idx] = rng.uniform(-.5, .5, len(idx)).astype(np.float32)
    crackle = filt(crackle, 1500, 9000) * .6 + filt(noise(n), 200, 3000) * .01
    music = filt(mus, hi=7000) + crackle
    # vor dem Reveal leicht gefiltert (Lo-Fi), danach heller; Stopps bei „Bro.“ und „Plot Twist“
    pre = filt(music, hi=2200)
    music = np.where(t < REV, pre, music)
    gate = np.ones(n, np.float32)
    gate[(t >= BRO) & (t < REV)] = 0.0
    gate[(t >= TWI) & (t < TWI + .9)] = .15
    gate = np.convolve(gate, np.ones(480) / 480, "same")
    music *= gate * np.clip((T - t) / 1.0, 0, 1)
    sp = voice[np.abs(voice) > .01]; voice *= .25 / (np.sqrt(np.mean(sp ** 2)) + 1e-9)
    music *= (.25 * db(-17)) / (np.sqrt(np.mean(music[: int(15 * SR)] ** 2)) + 1e-9)
    mix = voice + music + fx * .9
    mix = np.tanh(mix * 1.05) / 1.05; mix /= np.abs(mix).max() / db(-1)
    x16 = (np.clip(mix, -1, 1) * 32767).astype("<i2")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
                    "-ar", str(SR), "-ac", "2", os.path.join(B, "mix.wav")], input=x16.tobytes(), check=True)
    print(f"mix.wav {T:.2f}s | Stopp bei Bro {BRO:.2f}s | Reveal {REV:.2f}s | Plot Twist {TWI:.2f}s")


if __name__ == "__main__":
    main()
