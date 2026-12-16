"""Original miniature for the 96-second reading sequence. No samples."""

import json
import pathlib
import wave

import numpy as np
from scipy import signal

sr = 48000
out = pathlib.Path("tmp/film")
out.mkdir(exist_ok=True, parents=True)
D = json.loads(pathlib.Path("film/sequence.json").read_text())["length"]
rng = np.random.default_rng(124)
pi = np.pi
stereo = np.zeros((sr * D, 2), np.float64)


def filt(x, hz, kind="low", order=2):
    return signal.sosfilt(signal.butter(order, hz, btype=kind, output="sos", fs=sr), x, axis=0)


def time(d):
    return np.arange(int(sr * d)) / sr


def pan(t, x, p=0):
    i = int(sr * t)
    end = min(i + len(x), len(stereo))
    theta = (p + 1) * np.pi / 4
    g = np.array([np.cos(theta), np.sin(theta)])
    stereo[i:end, :] += x[: end - i, None] * g[None, :]


def hz(n):
    return 440 * 2 ** ((n - 69) / 12.0)


def note(at, n, l=1, g=0.2, p=0, material="silk"):
    f = hz(n) * rng.uniform(0.9996, 1.0004)
    t = time(max(0.6, 4 * l))
    brass = material == "bronze"
    felt = material == "felt"
    a = 0.004 if felt else 0.0017 if brass else 0.0011
    env = (1 - np.exp(-t / a)) ** 2
    base = 2 * pi * f * t * (1 + 0.0009 * np.exp(-t / 0.16))
    L = l * (1.12 if f < 200 else 0.92 if f > 490 else 1.0)
    phase = rng.random() * pi
    sets = (
        [
            (1, 1, 0.86),
            (2.002, 0.43, 0.64),
            (3.005, 0.17, 0.52),
            (4.016, 0.08, 0.39),
            (5.03, 0.038, 0.24),
            (6.05, 0.019, 0.15),
        ]
        if felt
        else [
            (1, 1, 0.9),
            (2.012, 0.38, 0.66),
            (2.731, 0.15, 0.6),
            (4.099, 0.065, 0.42),
            (6.011, 0.03, 0.33),
            (7.671, 0.02, 0.2),
        ]
        if brass
        else [
            (1, 1, 0.75),
            (1.999, 0.4, 0.51),
            (3.001, 0.31, 0.24),
            (4.005, 0.185, 0.15),
            (5.012, 0.1, 0.095),
            (6.021, 0.055, 0.06),
            (7.034, 0.052, 0.04),
        ]
    )
    z = np.zeros_like(t)
    for k, amp, dec in sets:
        z += amp * np.sin(k * base + phase + 0.04 * k) * np.exp(-t / (L * dec))
    # second course and a soft percussive attack
    z += 0.32 * np.sin(base * 1.003 + phase + 0.3) * np.exp(-t / (L * 0.7))
    z += (
        filt(rng.standard_normal(len(t)), 2100 if felt else 4730)
        * (0.058 if felt else 0.10)
        * np.exp(-t / 0.032)
    )
    z *= np.minimum(1, (t[-1] - t) / 0.14)
    pan(at, z / 1.35 * g * env, p)


def breeze(at, n, d, g, p):
    t = time(d + 1.6)
    fa = hz(n)
    z = np.zeros_like(t)
    att = np.sin(np.clip((t + 0.001) / 1.8, 0, 1) * pi / 2) ** 1.67
    dec = np.cos(np.clip((t - d * 0.74) / (d * 0.26 + 1.56), 0, 1) * pi / 2) ** 2
    for i, f in enumerate([0.997, 1, 1.0035]):
        ph = (
            2 * pi * f * fa * t
            + rng.uniform(-pi, pi)
            + 0.24 * np.sin(2 * pi * t * (0.27 + i * 0.073) + rng.uniform(0, pi))
        )
        z += (
            np.sin(ph)
            + 0.24 * np.sin(2 * ph + 0.11)
            + 0.082 * np.sin(3 * ph + 0.3)
            + 0.023 * np.sin(4 * ph + 0.4)
        )
    z += filt(rng.standard_normal(len(t)), (fa * 1.4, fa * 2.22), "bandpass") * 0.081
    pan(at, z * att * dec * g / 3, p)


def rasp(at, sec, g, fall=0):
    t = time(sec)
    ramp = np.sin(pi * t / sec) ** 3
    for side in [-1, 1]:
        noise = rng.standard_normal(len(t))
        x = filt(noise, (230, 1190), "bandpass") + 0.16 * filt(noise, (1420, 7250), "bandpass")
        pan(at, g * x * ramp * (1 + 0.27 * np.sin(2 * pi * t * 2.1)), 0.75 * side)


def chord(start, n, last, width=1):
    # resonance of the three pitches of the visual loop
    note(start + 0.035, n[0], 1.82, 0.207 * width, -0.16, "felt")
    note(start + 0.18, n[1], 1.3, 0.112 * width, 0.13, "felt")
    for j, v in enumerate(n[1:]):
        breeze(
            start + 0.15 * j, v, last, 0.068 * width if j < 2 else 0.049 * width, [-0.44, 0.33, 0.5][j]
        )


# 75 bpm. The second copy of the motif enters in the other hand.
# Each change of the reading has its own rest. No recordings, no sound library.
motif = [62, 69, 73, 76, 71]
shadow = [66, 73, 76, 78, 71]


def voice(at, tones, steps, level=0.8, p=-0.28, inst="felt"):
    for i, (n, d) in enumerate(zip(tones, steps)):
        if n is None:
            continue
        note(
            at + d,
            n,
            1.18 if i != len(tones) - 1 else 2.5,
            level * [0.144, 0.095, 0.102, 0.119, 0.098, 0.102, 0.078, 0.101][i % 8],
            p + (0.09 if i % 2 else -0.035),
            inst,
        )


def tap(at, p=0, f=920.0, vel=1.0):
    t = time(0.185)
    attack = (1 - np.exp(-t / 0.0005)) ** 1.7
    body = (np.sin(2 * pi * f * t) + 0.23 * np.sin(2 * pi * f * 1.753 * t)) * np.exp(-t / 0.021)
    click = filt(rng.standard_normal(len(t)), (1040, 5800), "bandpass") * np.exp(-t / 0.0063)
    pan(at, (0.04 * body + 0.07 * click) * attack * vel, p)


def ribbon(s, d, l):
    rasp(s, d, l)
    for i in range(11):
        t = time(0.073)
        env = (1 - np.exp(-t / 0.003)) * np.exp(-t / 0.011)
        bend = np.sin(2 * pi * (1060 * t + 4350 * t * t))
        pan(
            s + d * (i / 11),
            (0.105 * bend + 0.59 * rng.standard_normal(len(t))) * env * l * 0.69,
            -0.76 + i * 0.138,
        )


# Open strings. Chord voicings move in contrary motion across the middle fold.
for beat, group, hold, weight in [
    (0, [38, 45, 57, 64], 5.04, 0.87),
    (5, [42, 49, 57, 64], 4.1, 0.73),
    (9.75, [40, 47, 59, 66], 3.04, 0.52),
    (13.84, [35, 42, 57, 62], 4.45, 0.92),
    (18.8, [43, 50, 57, 66], 4.21, 0.9),
    (24.42, [40, 47, 55, 62], 3.85, 0.7),
    (29.58, [45, 52, 59, 62], 3.82, 0.74),
    (33.58, [38, 50, 57, 64], 4.7, 0.81),
    (39.6, [43, 50, 59, 66], 3.38, 0.85),
    (43.86, [42, 49, 57, 64], 3.32, 0.67),
    (47.96, [40, 47, 57, 62], 2.2, 0.79),
    (50.23, [45, 52, 59, 64], 4.2, 0.65),
    (55.62, [35, 42, 54, 62], 4.92, 0.87),
    (61.61, [43, 50, 57, 64], 4.35, 0.82),
    (66.75, [40, 47, 59, 66], 3.4, 0.69),
    (70.22, [42, 49, 57, 64], 3.8, 0.76),
    (74.95, [43, 50, 57, 66], 3.72, 0.83),
    (79.14, [40, 47, 55, 64], 4.96, 0.6),
    (84.54, [45, 52, 57, 64], 3.49, 0.68),
    (89.62, [38, 45, 57, 66], 4.52, 0.94),
]:
    chord(beat, group, hold, weight)
voice(0.17, motif, [0, 0.545, 1.174, 2.26, 3.63], 1.15, -0.28)
voice(1.4, [57, 64, 69], [0, 1.16, 1.91], 0.62, 0.19, "silk")
ribbon(0.08, 1.68, 0.053)
note(3.36, 81, 2.05, 0.049, 0.4, "bronze")
voice(5.23, shadow, [0, 0.34, 1.11, 1.66, 2.51], 0.84, 0.24, "silk")
for i in range(12):
    tap(5.04 + i * 0.211, i / 11 * 0.74 - 0.31, 610 + 16 * i, 0.35 * np.sin(0.11 + i / 11 * 2.8))
voice(8.26, [57, 64, 71], [0, 0.37, 0.92], 0.64, 0.28)
note(10, 76, 1.55, 0.056, 0.16, "bronze")
voice(10.27, [59, 66, 67, 66], [0, 0.6, 1.58, 1.96], 0.67, -0.12)
# A bead left behind.
voice(13.89, [59, 66, 73, 74, 69], [0, 0.396, 0.796, 1.25, 2.47], 1, -0.22)
voice(15.12, [78, 76, 71], [0.02, 0.72, 1.47], 0.69, 0.29, "silk")
note(17.3, 50, 1.66, 0.109, -0.31, "felt")
voice(18.82, [55, 62, 66, 69, 74], [0, 0.37, 0.88, 1.94, 2.45], 1.02, 0.09)
voice(20.8, [78, 76, 71], [0.04, 0.69, 1.5], 0.62, -0.4, "silk")
voice(24.43, [64, 67, 74, 71, 66], [0, 0.45, 0.92, 1.58, 2.57], 0.98, -0.23)
note(27.76, 76, 1.61, 0.042, 0.35, "bronze")
ribbon(29.21, 0.71, 0.038)
for i in range(15):
    # Inverse smoothstep mirrors the detents of the recurrence control.
    q = (i + 0.5) / 15
    lo, hi = 0.0, 1.0
    for _ in range(18):
        m = (lo + hi) * 0.5
        if m**3 * (10 - 15 * m + 6 * m * m) < q:
            lo = m
        else:
            hi = m
    tap(31.22 + 4.22 * m, -0.58 + i / 30, 705 + 19 * i, 0.41)
voice(29.8, [57, 64, 69, 71, 76, 78], [0, 0.57, 1.06, 1.97, 2.54, 3.28], 0.79, -0.36, "silk")
voice(33.67, [62, 69, 73, 76, 78, 81], [0, 0.4, 1.2, 1.64, 2.43, 3.55], 0.91, 0.19)
note(35.53, 85, 1.1, 0.037, 0.39, "bronze")
note(36.9, 57, 1.95, 0.114, -0.39, "felt")
ribbon(39.35, 0.91, 0.069)
voice(39.75, [55, 62, 69, 71, 74], [0, 0.52, 0.994, 1.71, 2.38], 0.94, -0.2)
voice(40.96, [66, 69, 71], [0, 0.55, 1.31], 0.51, 0.28, "silk")
voice(43.98, [61, 66, 73, 76, 69], [0, 0.69, 1.01, 1.72, 2.77], 0.74, 0.26)
note(45.1, 81, 1.06, 0.034, 0.39, "bronze")
note(48.11, 76, 1.35, 0.058, -0.4, "bronze")
voice(48.1, [59, 66, 69], [0, 0.58, 1.03], 0.87, -0.26)
# Second letter changes the color of the first interval.
ribbon(50.32, 1.88, 0.075)
voice(50.34, [57, 64, 71, 76, 81, 83], [0, 0.56, 1.14, 1.74, 2.33, 2.85], 0.8, 0.26)
voice(52.24, [64, 66, 69, 71], [0, 0.58, 1.2, 1.66], 0.69, -0.32, "silk")
voice(55.63, [59, 66, 69, 73, 74], [0, 0.7, 1.14, 1.88, 2.64], 1.04, -0.25)
voice(56.82, [54, 61, 66, 69], [0, 0.76, 1.63, 2.2], 0.84, 0.27, "silk")
note(59.89, 81, 1.9, 0.053, 0.25, "bronze")
ribbon(61.46, 0.56, 0.032)
voice(61.62, [55, 62, 69, 71, 78, 76], [0, 0.44, 1.09, 1.89, 2.4, 3.51], 0.95, -0.24)
voice(62.79, [62, 69, 71, 74, 78], [0.03, 0.59, 1.09, 1.75, 2.44], 0.56, 0.33, "silk")
voice(66.7, [64, 66, 71, 74], [0, 0.59, 1.14, 1.81], 0.83, 0.18)
for j, start in enumerate([68.65, 69.35]):
    tap(start, -0.4, 790 + j * 70, 0.94)
    note(start, 76 + j * 2, 0.89, 0.045, 0.28, "bronze")
voice(70.39, [57, 61, 66, 73, 69], [0, 0.74, 1.23, 1.88, 2.7], 0.83, -0.24)
voice(71.59, [69, 73, 76], [0, 1.2, 1.79], 0.55, 0.21, "silk")
voice(75.29, [62, 66, 69, 74, 78], [0, 0.35, 1.11, 1.64, 2.39], 0.71, 0.21)
ribbon(79.03, 0.87, 0.04)
voice(79.39, [59, 66, 71, 76], [0, 0.76, 1.47, 2.89], 0.66, -0.22)
for s0, total, count in [(80.38, 1.04, 5), (81.89, 3.18, 22)]:
    for i in range(count):
        tap(s0 + (i + 1) * total / count + rng.uniform(-0.018, 0.018), 0.28, rng.uniform(640, 810), 0.22)
voice(84.61, [57, 64, 69, 71, 76], [0, 0.48, 1.13, 1.84, 2.4], 0.82, 0.17, "silk")
note(86.97, 81, 1.72, 0.055, -0.12, "bronze")
ribbon(89.47, 1.68, 0.057)
voice(89.68, motif, [0, 0.545, 1.174, 2.26, 3.63], 1.03, -0.31)
voice(90.89, [57, 64, 69], [0, 1.16, 1.91], 0.58, 0.25, "silk")
note(92.28, 74, 2.73, 0.101, 0.2, "felt")
note(93.28, 86, 2.1, 0.037, 0.28, "bronze")
timeline = json.loads((out / "cues.json").read_text())
for i, (at, _selector, kind, point) in enumerate(timeline):
    if kind not in ("tap", "order", "drop"):
        continue
    tap(
        at + 0.017, np.clip((point["x"] / 720 - 1) * 0.61, -0.65, 0.65), [770, 693, 920, 825][i % 4], 0.70
    )

# Stereo late reflections and early taps. Remove subsonics, leave headroom for AAC.
for i in range(2):
    t = time(3.6)
    impulse = rng.standard_normal(len(t)) * np.exp(-t / 0.56) * (1 - np.exp(-t / 0.04))
    impulse[t < 0.021] = 0
    impulse = filt(impulse, 4150)
    impulse = filt(impulse, 105, "high")
    impulse /= np.linalg.norm(impulse)
    for j, k in enumerate([0.039, 0.08, 0.123, 0.171, 0.244, 0.436]):
        impulse[int(sr * (k + 0.006 * i))] += 0.22 * 0.87**j
    x = stereo[:, i] * 0.75 + 0.25 * stereo[:, 1 - i]
    stereo[:, i] += 0.124 * signal.oaconvolve(x, impulse)[: len(x)]
stereo = filt(stereo, 38, "high")
master = time(D)
stereo *= (
    np.sin(np.clip(master / 0.05, 0, 1) * np.pi / 2) ** 2
    * np.cos(np.clip((master - 93.37) / 2.6, 0, 1) * np.pi / 2) ** 2
)[:, None]
stereo = np.tanh(stereo * 1.2)
stereo *= 0.77 / np.abs(stereo).max()
print("RMS", np.mean(stereo**2) ** 0.5, "Peak", abs(stereo).max(), "Seconds", len(stereo) / sr)
with wave.open("tmp/film/score.wav", "w") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(sr)
    w.writeframes((stereo * 32760).astype("<i2").tobytes())
