"""清晨五点. An original stereo étude for two bells and a paper clock.
Run node dawn/take.mjs first. All pitched tones, paper, wind and metal
are synthesized, including the relay taps scheduled by the night model.
"""

from pathlib import Path
from math import pi
import subprocess, re, json, wave
import numpy as np
from scipy import signal
from scipy.ndimage import uniform_filter1d, maximum_filter1d

src = Path("tmp/dawn")
claps = json.loads((src / "claps.json").read_text())
D = json.loads(Path("dawn/reel.json").read_text())["length"]
sr = 48000
n = sr * D
program = np.zeros((n, 2), np.float64)
rng = np.random.default_rng(508)
tw = 2 * pi


def axis(d):
    return np.arange(round(d * sr)) / sr


def noise(d):
    return rng.standard_normal(round(sr * d))


def filt(x, hz, kind="low", order=2):
    return signal.sosfilt(signal.butter(order, hz, kind, fs=sr, output="sos"), x, axis=0)


def tone(t, hz, phase=0):
    return np.sin(tw * t * hz + phase)


def window(t, up=0.006, re=0.054):
    return (
        np.sin(np.minimum(1, t / up) * pi / 2) ** 2
        * np.sin(np.minimum(1, (t[-1] - t) / re) * pi / 2) ** 2
    )


def send(at, x, vol=0.1, pan=0):
    start = max(0, int(sr * at))
    if start >= n:
        return
    end = min(n, start + len(x))
    p = (pan + 1) * pi / 4
    levels = np.array([np.cos(p), np.sin(p)])
    program[start:end, :] += vol * x[: end - start, None] * levels[None, :]


def hz(note):
    return 440 * 2 ** ((note - 69) / 12)


def rustle(at, d=0.43, loud=0.12, pan=0, length=1.0):
    x = axis(d)
    a = filt(noise(d), [420 / length, 3520 / length], "band")
    g = filt(noise(d), [3650 / length, 11000 / length], "band")
    envelope = window(x, 0.26 * d, 0.72 * d) ** 0.56 * (0.64 + 0.26 * np.sin(6 * pi * x / d + 0.33))
    r = a * 0.9 + g * 0.21
    for j in range(8):
        z = rng.uniform(0.035 * d, 0.71 * d)
        r += np.sin(tw * (350 + 420 * j) * x) * np.exp(-np.abs(x - z) * 240) * 0.14
    send(at, r * envelope, loud * (0.57 + 0.107 * np.sin(3.17 * at)), pan)


def contact(at, low=736, vol=0.092, pan=0, roll=1):
    t = axis(0.19 * roll)
    hit = window(t, 0.00091, 0.095 * roll)
    body = 0.5 * tone(t, low) + 0.29 * tone(t, low * 1.422) + 0.077 * tone(t, low * 3.22)
    x = body * np.exp(-92 * t / roll) + 0.47 * filt(noise(t.size / sr), [392, 9340], "band") * np.exp(
        -488 * t / roll
    )
    send(at, x * hit, vol, pan)


def thump(at, vol=0.27, pan=0, weight=1):
    t = axis(0.39)
    x = tone(t, 106 / weight + 45 * np.exp(-35 * t)) + 0.32 * tone(t, 288) + 0.13 * tone(t, 473)
    r = filt(noise(len(t) / sr), 1200)
    send(at, (x * np.exp(-24 * t) + r * np.exp(-29 * t)) * window(t, 0.00131, 0.178), vol, pan)
    contact(at + 0.005, 518 / weight, vol * 1.26, pan, 0.82)
    contact(at + 0.036, 715 / weight, vol * 0.44, pan, 0.53)


def chime(at, f, v=0.082, pan=0, decay=1.0, hard=1):
    t = axis(1.58 * decay)
    x = np.zeros_like(t)
    for jf, (r, a, rt) in enumerate(
        (
            (1, 0.75, 4.4),
            (1.005, 0.35, 5.6),
            (1.592, 0.236, 5.9),
            (2.117, 0.288, 8.6),
            (2.657, 0.142, 5.1),
            (3.2, 0.134, 8.3),
            (4.406, 0.07, 12.7),
        )
    ):
        x += a * (hard if jf > 1 else 1) * tone(t, f * r, 0.21 * jf) * np.exp(-rt * t / decay)
    x += filt(noise(t.size / sr), 7403) * np.exp(-385 * t) * 0.22
    send(at, x * window(t, 0.00073, 0.218 * decay), v, pan)


def clapper(at, d, pan=-0.27, gain=0.9):
    # An alternating pair of small gongs. Motor and inertia heard between hits.
    t = axis(d + 0.29)
    metal = 0.18 * (tone(t, 94) + 0.24 * tone(t, 187) + 0.22 * tone(t, 369))
    shell = filt(noise(len(t) / sr), 1321)
    send(at, (shell * 0.19 + metal) * window(t, 0.016, 0.409), gain * 0.21, pan)
    for j in range(int(d * 17.8)):
        pos = at + j / 17.8 + rng.uniform(-0.0012, 0.0012)
        f = 879 if j % 2 else 762
        kick = (0.96 + rng.random() * 0.082) * (1 if j % 2 else 0.875)
        chime(
            pos, f * (1 + rng.normal(0, 0.0024)), gain * 0.063 * kick, pan + (-1) ** j * 0.06, 0.699, 0.73
        )
        contact(pos - 0.0014, 321, 0.089 * gain, pan, 0.67)
    contact(at + d, 408, 0.17 * gain, pan)


def stroke(at, d=0.425, pan=0.12):
    t = axis(d)
    e = np.minimum(t / 0.027, 1) * window(t, 0.064, 0.078)
    x = filt(noise(d), [973, 5630], "band") * e
    x *= 0.4 + 0.39 * np.sin(2 * pi * t / d * 3.17) ** 2
    send(at, x, 0.041, pan)
    contact(at + 0.022, 1334, 0.064, pan, 0.33)


def pin(at, f, amp=0.14, pan=0.0, d=2.9, muted=False):
    # Partial dispersion, two close strings and a struck wooden body.
    t = axis(d)
    freq = hz(f)
    left, drift = rng.uniform(-0.16, 0.16), rng.uniform(0.00084, 0.00188)
    x = np.zeros_like(t)
    for i, a in enumerate((1, 0.44, 0.215, 0.116, 0.082, 0.034, 0.022, 0.011), 1):
        h = freq * i * np.sqrt(1 + 0.000148 * i * i)
        if h > 12200:
            continue
        phase = left + 0.25 * (i - 1)
        det = 0.57 * tone(t, h, phase) + 0.43 * tone(t, h * (1 + drift), phase + 0.18)
        x += a * det * np.exp(-t * (1.97 + i**1.34 * 0.91) / d) * (1 if not muted else i ** (-0.43))
    attack = filt(noise(d), [135, 2588], "band") * np.exp(-64 * t) * 0.22
    send(at, (x + attack) * window(t, 0.0036, 0.31 * d), amp, pan)


def rub(at, notes, d=4.7, gain=0.045, space=0.5):
    for i, key in enumerate(notes):
        t = axis(d)
        ff = hz(key)
        phase = rng.random() * 6.28
        bow = t + 0.000149 * np.sin(6.28 * 4.75 * t + phase) + 0.00029 * np.sin(6.28 * 1.571 * t)
        x = tone(bow, ff) + 0.27 * tone(bow, ff * 1.9988) + 0.095 * tone(bow, ff * 3.011)
        env = window(t, 0.39 * d, 0.49 * d) ** 0.811 * (0.92 + 0.095 * np.sin(2 * pi * t * 0.86 + phase))
        send(at + i * 0.071, env * x, gain, mixpan(i, len(notes), space))


def mixpan(i, n, spread):
    return (2 * i / max(1, n - 1) - 1) * spread


def figure(at, base=50, level=0.117, vel=1, flip=False):
    # The unanswered interval precedes the return of the octave.
    for t, i, s in [(0, 0, 1), (0.39, 7, 0.76), (1.22, 12, 0.713), (1.97, 16, 0.761), (2.45, 14, 0.596)]:
        start = (2.45 - t if flip else t) * vel
        pin(at + start, base + i, s * level, min(0.52, i / 18 - 0.42), 3.56 * vel, i in (7, 14))


# Carpeted hallway. Never a recording of an actual room.
for a, d, pan in [
    (0, 15.83, -0.21),
    (14.67, 25.5, 0.32),
    (38.0, 28.52, -0.32),
    (65.5, 29.52, 0.17),
    (95.0, 28.0, -0.18),
]:
    t = axis(d)
    air = filt(noise(d), [44, 496], "band")
    send(a, (0.49 + 0.34 * tone(t, 0.151)) * air * window(t, 0.7, 1.33), 0.031, pan)
rub(0.04, [38, 45, 52], 8.3, 0.023)
clapper(0.33, 0.951, -0.394, 0.84)
clapper(2.159, 0.974, -0.394, 0.77)
clapper(4.351, 0.789, -0.393, 0.685)
thump(5.211, 0.16, -0.28, 0.857)
contact(5.29, 1068, 0.189, -0.217)
rustle(5.56, 0.56, 0.076, -0.333, 1.21)
pin(5.833, 50, 0.12, -0.35, 3.17)
pin(6.41, 57, 0.073, -0.293, 4.08)
pin(7.023, 62, 0.121, 0.22, 3.82, True)
rub(7.4, [38, 45, 50, 64], 6.4, 0.032)
rustle(9.801, 0.55, 0.157, 0.3)
for i in range(7):
    # 23:00 to 05:00, seven hour marks.
    mark = 10.36 + i * 0.529
    contact(mark, 1162 if i < 6 else 461, 0.141, -0.55 + i * 0.17, 0.64)
    if i % 3 == 0:
        pin(mark, [50, 55, 57][i // 3], 0.113, -0.55 + i * 0.17, 2.36)
stroke(10.7, 0.66, -0.27)
stroke(12.77, 0.65, 0.493)
rustle(14.74, 0.588, 0.129, 0.45)
thump(15.746, 0.134, 0.528)
figure(15.37, 47, 0.105, 1.26)
pin(17.16, 40, 0.078, -0.21, 4.0)
rub(17.33, [35, 50, 54, 61], 4.911, 0.024)
rustle(19.44, 0.531, 0.118, 0.48)
thump(20.146, 0.215, 0.472)
chime(20.239, hz(78), 0.069, 0.486, 1.53, 0.43)
pin(22.16, 57, 0.094, -0.36, 2.61)
pin(22.901, 62, 0.069, 0.165, 2.14)
stroke(24.213, 0.424, 0.51)
# The same eight notes on both passes. A second, discordant bell
# sounds in four places only after the intervention is withdrawn.
for n0, batch in enumerate(claps["takes"]):
    for event in batch:
        j = event["room"] - 501
        pan = -0.56 + j * 0.112
        if event["next"]:  # rings in both
            contact(event["time"], 597 + 32 * j, 0.108, pan, 0.81)
            chime(event["time"], hz([64, 66, 69, 74, 76, 78][j % 6]), 0.041, pan, 0.67, 0.41)
        if event["next"] != event["old"]:
            chime(event["time"], 878, 0.068, pan, 0.912, 1.04)
            contact(event["time"], 304, 0.165, pan)
            contact(event["time"] + 0.019, 244, 0.118, pan)
thump(25.666, 0.167, -0.16)
for j in range(4):
    stroke(26.281 + j * 0.146, 0.13, -0.344 + j * 0.203)
contact(27.228, 313, 0.23, 0.12)
rub(28.74, [40, 47, 59], 4.941, 0.037)
pin(29.09, 59, 0.099, -0.21)
pin(29.584, 64, 0.086, 0.144)
pin(30.866, 71, 0.067, 0.355)
contact(33.721, 351, 0.187, -0.32)
contact(33.79, 661, 0.138, 0.122)
thump(34.08, 0.119, 0.128, 0.78)
for event in claps["takes"][1]:
    if event["old"] != event["next"]:
        contact(event["time"] + 0.244, 1007, 0.078, -0.55 + (event["room"] - 501) * 0.112, 0.54)
rub(35.03, [38, 45, 57, 62], 5.67, 0.033)
figure(36.152, 50, 0.113, 0.841)
rustle(39.799, 0.68, 0.135, -0.29)
for j, (start, count) in enumerate(zip((40.16, 44.53, 48.005, 51.103), claps["counts"])):
    for i in range(count):
        contact(start + 0.073 * i, 1127 - 19 * i, 0.059, -0.38 + 0.83 * i / count, 0.365)
    pin(start, [45, 52, 57, 64][j], 0.139, j * 0.16 - 0.25, 3.38)
    if j:
        stroke(start + 0.24, 0.275, 0.145)
    rub(start, [38, 50, 57] if j < 2 else [40, 52, 59], 4.18, 0.026)
pin(52.7, 69, 0.054, 0.35, 3.07)
pin(53.2, 66, 0.068, -0.21, 2.65)
rustle(55.165, 0.831, 0.173, 0.055)
thump(55.922, 0.196, -0.147)
for j in range(3):
    for i in range(5 - j):
        contact(56.352 + j * 0.615 + 0.067 * i, 721 + i * 43, 0.143, -0.03 + 0.15 * j, 0.64)
thump(58.835, 0.31, 0.012, 1.273)
pin(58.946, 50, 0.14, -0.36, 3.46)
rustle(59.59, 0.78, 0.09, -0.24)
contact(61.057, 354, 0.162, 0.5)
chime(62.205, 878, 0.105, 0.424, 1.03, 0.97)
chime(62.28, 763, 0.082, 0.424, 0.931, 1)
rub(62.07, [35, 47, 60, 66], 4.4, 0.034)
thump(63.113, 0.165, -0.44)
pin(63.921, 59, 0.083, 0.15, 1.836)
rustle(66.39, 0.35, 0.096, 0.46)
for j in range(4):
    contact(67.342 + 0.07 * j, 536, 0.112, 0.325 + 0.077 * j, 0.52)
figure(66.57, 50, 0.122, 1.0)
rub(67.07, [38, 45, 54], 5.1, 0.039)
thump(68.72, 0.134, -0.27)
chime(68.771, 587, 0.055, -0.16, 1.69, 0.56)
for j, a in enumerate([71.0, 75.73]):
    pan = (j - 0.5) * 0.91
    rustle(a, 0.734, 0.152, pan)
    contact(a + 0.53, 312, 0.123, pan)
    figure(a + 0.258, 52 - 2 * j, 0.102, 1.022)
    rub(a, [40 - 2 * j, 47 - 2 * j, 57], 5.2, 0.029)
    stroke(a + 1.234, 0.469, pan)
    stroke(a + 1.976, 0.393, pan)
    thump(a + 2.867, 0.206, pan)
for i in range(5):
    contact(80.23 + i * 0.949, 1266, 0.126, 0.22, 0.63)
    contact(80.43 + i * 0.949, 1125, 0.073, 0.36, 0.41)
rub(79.604, [35, 50, 59, 62], 5.424, 0.034)
pin(80.097, 47, 0.152, -0.33, 4.09)
pin(81.563, 54, 0.099, 0.02, 3.074)
rustle(84.918, 0.732, 0.156, 0.47)
pin(85.126, 59, 0.14, 0.231, 3.86)
pin(85.631, 62, 0.084, 0.139, 2.943)
thump(86.401, 0.247, 0.427)
rub(85.76, [38, 45, 52, 57], 4.621, 0.031)
stroke(87.626, 0.441, 0.378)
pin(88.071, 64, 0.087, 0.25, 2.97)
pin(88.684, 66, 0.069, 0.1, 2.24)
figure(90.167, 50, 0.123, 0.924)
chime(91.294, 662, 0.078, -0.61, 1.21, 0.57)
chime(93.022, 882, 0.074, 0.589, 1.01, 0.57)
rub(90.331, [38, 45, 54], 5.725, 0.039)
rustle(95.747, 0.407, 0.17, 0.26)
for i, key in enumerate([50, 57, 62, 64, 66, 69, 74]):
    p = -0.55 + i * 0.175
    contact(96.09 + i * 0.083, 542 + i * 67, 0.151, p, 0.56)
    pin(96.13 + i * 0.097, key, 0.084, p, 2.511, True)
# Reverse the last two steps. The rest of that rising figure is withheld.
for j, index in enumerate(claps["back"]):
    at = 99.855 + j * 0.948
    pin(at, [74, 69][j], 0.108, 0.51 - j * 0.211, 2.387)
    contact(at, 498, 0.15, 0.49, 0.86)
stroke(101.53, 0.337, 0.311)
contact(102.122, 262, 0.122, 0.253, 0.945)
# Intentional breathing room before the unfinanced rehearsal.
rub(104.94, [35, 50, 57], 4.422, 0.029)
pin(105.47, 59, 0.09, -0.153, 3.363)
contact(108.776, 612, 0.13, 0.15)
pin(108.823, 54, 0.096, -0.416, 3.41)
pin(109.297, 57, 0.096, 0.413, 3.03)
rub(109.02, [38, 45, 50, 62], 5.2, 0.035)
contact(113.015, 409, 0.129, -0.277)
figure(113.127, 50, 0.126, 0.99, True)
rub(113.01, [40, 50, 57, 64], 5.32, 0.039)
for i in range(19):
    contact(115.08 + 1.519 * (i / 18) ** 1.35, 1342 + 35 * i, 0.041, -0.48 + 0.043 * i, 0.366)
rustle(115.16, 1.534, 0.054, -0.12, 1.45)
rustle(117.73, 1.163, 0.069, 0.311, 1.612)
figure(117.76, 50, 0.114, 1.09)
rub(117.61, [38, 45, 54, 62], 5.782, 0.038)
pin(120.783, 69, 0.091, 0.29, 3.119)
pin(121.408, 62, 0.093, -0.328, 2.55)
chime(121.551, 587, 0.051, 0.265, 1.63, 0.29)
# Slightly different early reflections on each side and a soft, short return.
dry = program.copy()
for d, v, pan, hz0 in [
    (0.014, 0.13, 0.22, 5700),
    (0.023, 0.119, -0.42, 4700),
    (0.047, 0.092, 0.31, 3810),
    (0.083, 0.059, -0.21, 3345),
]:
    k = round(d * sr)
    program[k:] += v * np.array([1 + pan, 1 - pan]) * filt(dry[:-k, ::-1], hz0)
room = axis(1.083)
for ch in range(2):
    impulse = noise(len(room) / sr) * np.exp(-room * 6.9) * np.minimum(1, room / 0.061)
    impulse = filt(impulse, 4317)
    impulse /= np.sqrt((impulse**2).sum())
    program[:, ch] += 0.138 * signal.oaconvolve(0.83 * dry[:, ch] + 0.17 * dry[:, 1 - ch], impulse)[:n]
program = filt(program, 41, "high")
pre = np.max(np.abs(program), axis=1)
hold = uniform_filter1d(maximum_filter1d(pre, size=3501), size=2451)
program /= np.maximum(1.0, hold[:, None] / 0.238) ** 0.595
program[-sr:] *= np.cos(np.linspace(0, pi / 2, sr)[:, None]) ** 2


def pcm(filename, x):
    assert abs(x).max() < 1.0
    with wave.open(str(filename), "wb") as out:
        out.setnchannels(2)
        out.setsampwidth(2)
        out.setframerate(sr)
        out.writeframes(np.round(32766 * x).astype("<i2").tobytes())


def readback(file):
    probe = subprocess.run(
        [
            "ffmpeg",
            "-v",
            "info",
            "-nostats",
            "-i",
            str(file),
            "-af",
            "ebur128=peak=true",
            "-f",
            "null",
            "-",
        ],
        stderr=subprocess.PIPE,
        check=True,
        text=True,
    )
    txt = probe.stderr.split("Summary:")[-1]
    return [float(re.search(p + r"\s+(-?[\d.]+)", txt).group(1)) for p in ("I:", "LRA:", "Peak:")]


scratch = src / "guide.wav"
pcm(scratch, program)
level = readback(scratch)
gain = 10 ** ((-17.45 - level[0]) / 20)
print("Before gain", level, "factor", gain)
program *= gain
# Local peak control; preserve stereo location.
for i in range(2):
    peak = np.max(abs(program), axis=1)
    hold = uniform_filter1d(maximum_filter1d(peak, size=1201), size=984)
    program /= np.maximum(1, hold[:, None] / 0.671)
dest = src / "score.wav"
pcm(dest, program)
print("Master I LRA TP", readback(dest))
print("Crest", abs(program).max(), "Correlation", np.corrcoef(program.T)[0, 1])
