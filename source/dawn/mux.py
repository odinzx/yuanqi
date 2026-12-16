"""Bind the cue sheet, chapters, and perspective passes. Also checks playback."""

from itertools import pairwise
from pathlib import Path
import json, subprocess, re, sys
import numpy as np

here = Path("tmp/dawn")
out = Path("dist/清晨五点.mp4")
reel = json.loads(Path("dawn/reel.json").read_text())


def command(*cmd, stderr=False):
    process = subprocess.run(
        list(cmd), check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE if stderr else None
    )
    return process.stderr.decode() if stderr else process.stdout


def stamp(t):
    x = round(t * 1000)
    return f"00:{x // 60000:02d}:{x // 1000 % 60:02d},{x % 1000:03d}"


def bind():
    srt = ""
    last = 0
    for i, (a, b, caption) in enumerate(reel["subs"]):
        assert a >= last and b > a and b <= reel["length"]
        srt += f"{i + 1}\n{stamp(a)} --> {stamp(b)}\n{caption}\n\n"
        last = b
    (here / "track.srt").write_text(srt)
    index = ";FFMETADATA1\ntitle=清晨五点 · 缘起经济学第 124 页\ncomment=灵感来自檀林讲义第 64、120 页。旅店为虚构案例，画面与音乐为读本原创。\n"
    for (a, word, *_), (b, *_) in pairwise(reel["parts"] + [[reel["length"]]]):
        index += (
            f"[CHAPTER]\nTIMEBASE=1/1000\nSTART={round(a * 1000)}\nEND={round(b * 1000)}\ntitle={word}\n"
        )
    (here / "cards.ffmeta").write_text(index)
    command(
        "ffmpeg",
        "-v",
        "error",
        "-y",
        "-i",
        here / "silent.mp4",
        "-i",
        here / "score.wav",
        "-i",
        here / "track.srt",
        "-f",
        "ffmetadata",
        "-i",
        here / "cards.ffmeta",
        "-map",
        "0:v:0",
        "-map",
        "1:a:0",
        "-map",
        "2:s:0",
        "-map_metadata",
        "3",
        "-map_chapters",
        "3",
        "-c:v",
        "copy",
        "-c:a",
        "aac",
        "-b:a",
        "240k",
        "-c:s",
        "mov_text",
        "-disposition:s:0",
        "0",
        "-metadata:s:v:0",
        "handler_name=清晨五点",
        "-metadata:s:a:0",
        "handler_name=总机与纸钟 · 原创音乐",
        "-metadata:s:s:0",
        "language=zho",
        "-metadata:s:s:0",
        "handler_name=简体中文 · 画面说明",
        "-movie_timescale",
        "1000",
        "-video_track_timescale",
        "24000",
        "-t",
        "124",
        "-movflags",
        "+faststart",
        out,
    )


def check(file):
    p = json.loads(
        command(
            "ffprobe",
            "-v",
            "error",
            "-of",
            "json",
            "-show_streams",
            "-show_chapters",
            "-show_format",
            file,
        )
    )
    assert abs(float(p["format"]["duration"]) - 124) < 0.022
    assert len(p["chapters"]) == len(reel["parts"])
    for ch, (t, title, *_) in zip(p["chapters"], reel["parts"]):
        assert abs(float(ch["start_time"]) - t) < 0.0011
        assert ch["tags"]["title"] == title
    v, a, s = [
        next(stream for stream in p["streams"] if stream["codec_type"] == kind)
        for kind in ("video", "audio", "subtitle")
    ]
    assert (v["width"], v["height"], v["r_frame_rate"], v["codec_name"], v["nb_frames"]) == (
        1920,
        1080,
        "24/1",
        "h264",
        "2976",
    )
    assert a["sample_rate"] == "48000" and a["channels"] == 2 and a["codec_name"] == "aac"
    assert s["codec_name"] == "mov_text" and s["tags"]["language"] == "zho"
    subs = command(
        "ffmpeg", "-v", "error", "-xerror", "-i", file, "-map", "0:s:0", "-f", "srt", "-"
    ).decode()
    for a0, b0, caption in reel["subs"]:
        assert caption in subs and stamp(a0) in subs and stamp(b0) in subs, (caption, subs[:180])
    print(
        "Duration, chapters and captions:", p["format"]["duration"], len(p["chapters"]), len(reel["subs"])
    )
    raw = command(
        "ffmpeg",
        "-v",
        "error",
        "-xerror",
        "-i",
        file,
        "-map",
        "0:v",
        "-vf",
        "scale=240:135:flags=area,format=gray",
        "-an",
        "-f",
        "rawvideo",
        "-",
    )
    gray = np.frombuffer(raw, np.uint8).reshape(-1, 135, 240)
    assert len(gray) == 2976
    center = (np.arange(len(gray)) + 0.5) / 24
    contrast = gray.std(axis=(1, 2))
    quiet = np.where(contrast < 8)[0]
    print("Very low contrast (<8/255, seconds)", np.round(quiet / 24, 3))
    for i in quiet:
        assert any(abs(i / 24 - a) < 0.395 for a in (0, 10, 15, 40, 55, 61, 71, 80, 90, 96, 113, 124)), i
    # No accidental loss of the moving camera.
    for a0, b0 in ((0.6, 4.08), (4.33, 8.31), (113.32, 119.80)):
        frames = gray[(center > a0) & (center < b0)].astype("i2")
        delta = np.abs(np.diff(frames, axis=0)).mean(axis=(1, 2))
        print(
            "Motion",
            a0,
            len(delta),
            tuple(round(float(x), 2) for x in np.percentile(delta, [0, 50, 100])),
        )
        assert np.median(delta) > 0.081
    # Read the 24 physical bulbs back from encoded luma.
    for t, old, new in [(30, 8, 8), (38, 12, 8)]:
        im = gray[24 * t]
        for y, num in [(274, old), (422, new)]:
            row = []
            for j in range(12):
                cx = round((131 + 329 + 109.32 * j) / 8)
                cy = round((290 + y) / 8)
                row.append(im[cy - 2 : cy + 2, cx - 2 : cx + 2].mean() > 161)
            assert sum(row) == num and (
                num == 12 or [i + 501 for i, r in enumerate(row) if not r] == [502, 505, 508, 511]
            ), (t, y, row)
    print("Lit bulbs", "8 / 8", "12 / 8")
    raw = command(
        "ffmpeg",
        "-v",
        "error",
        "-xerror",
        "-i",
        file,
        "-map",
        "0:a:0",
        "-ac",
        "2",
        "-ar",
        "48000",
        "-f",
        "f32le",
        "-",
    )
    stereo = np.frombuffer(raw, "<f4").reshape(-1, 2)
    assert np.isfinite(stereo).all() and stereo.shape[0] >= 124 * 48000
    energy = np.sqrt(np.mean(stereo[: 123 * 48000].reshape(-1, 48000, 2) ** 2, axis=1))
    assert np.max(abs(stereo)) < 0.95 and energy.min() > 0.000023
    levels = command(
        "ffmpeg",
        "-v",
        "info",
        "-nostats",
        "-i",
        file,
        "-map",
        "0:a:0",
        "-af",
        "ebur128=peak=true",
        "-f",
        "null",
        "-",
        stderr=True,
    ).split("Summary:")[-1]
    I, LRA, TP = [
        float(re.search(pattern + r"\s+(-?[\d.]+)", levels).group(1))
        for pattern in ("I:", "LRA:", "Peak:")
    ]
    print("Audio decoded", stereo.shape, "LUFS", I, "LRA", LRA, "peak", TP)
    assert -18.6 < I < -16.4 and TP < -1.6
    print("Screening copy passed:", file.stat().st_size)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        bind()
    check(Path(sys.argv[1]) if len(sys.argv) > 1 else out)
