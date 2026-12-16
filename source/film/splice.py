"""Master a shareable copy and check the entire result, including its subtitle rail."""

import json
import subprocess
from itertools import pairwise
from pathlib import Path

import numpy as np

folder = Path("tmp/film")
destination = Path("dist/两封信.mp4")
seq = json.loads(Path("film/sequence.json").read_text())
duration = seq["length"]


def stamp(t):
    msec = round(1000 * t)
    minute, sec = divmod(msec, 60000)
    return f"00:{minute:02d}:{sec // 1000:02d},{sec % 1000:03d}"


def run(args, pipe=False):
    proc = subprocess.run(args, check=True, stdout=subprocess.PIPE if pipe else None)
    return proc.stdout


def mux(extra):
    run(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-i",
            "tmp/film/silent.mp4",
            "-i",
            "tmp/film/score.wav",
            "-i",
            "tmp/film/subs.srt",
            "-f",
            "ffmetadata",
            "-i",
            "tmp/film/chapters.ffmeta",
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
            *extra,
            "-c:a",
            "aac",
            "-b:a",
            "224k",
            "-af",
            "volume=-.65dB",
            "-c:s",
            "mov_text",
            "-metadata:s:s:0",
            "language=zho",
            "-metadata:s:s:0",
            "handler_name=简体中文 · 实操解说",
            "-disposition:s:0",
            "0",
            "-metadata:s:a:0",
            "handler_name=两封信 · 原创配乐",
            "-movie_timescale",
            "1000",
            "-video_track_timescale",
            "24000",
            "-t",
            str(duration),
            "-movflags",
            "+faststart",
            str(destination),
        ]
    )


def inspect(path):
    info = json.loads(
        run(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_format",
                "-show_chapters",
                "-show_streams",
                "-of",
                "json",
                str(path),
            ],
            True,
        )
    )
    (folder / "probe.json").write_text(json.dumps(info, ensure_ascii=False, indent=2))
    assert len(info["chapters"]) == len(seq["parts"])
    assert abs(float(info["format"]["duration"]) - duration) < 0.04
    tracks = {t["codec_type"]: t for t in info["streams"]}
    v = tracks["video"]
    count = int(v["nb_frames"])
    assert v["width"] == 1920 and v["height"] == 1080 and count == duration * 24
    assert tracks["audio"]["sample_rate"] == "48000" and tracks["audio"]["channels"] == 2
    assert tracks["subtitle"]["codec_name"] == "mov_text"
    print(
        "Tracks OK",
        count,
        "frames",
        len(info["chapters"]),
        "chapters",
        round(path.stat().st_size / 1e6, 2),
        "MB",
    )
    y = run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-xerror",
            "-i",
            str(path),
            "-vf",
            "scale=128:72:flags=area,format=gray",
            "-an",
            "-f",
            "rawvideo",
            "-",
        ],
        True,
    )
    frames = np.frombuffer(y, np.uint8).reshape(-1, 72, 128)
    assert len(frames) == count
    # No black or blank frames during the reading.
    contrast = frames[: int((duration - 0.82) * 24), :62, :].std((1, 2))
    # An off-white chart can fill the image. Verify the ink against the paper
    # as well as the mean deviation, so unused space is not mistaken for a cut.
    spread = np.ptp(frames[: int((duration - 0.82) * 24), :62, :], axis=(1, 2))
    assert contrast.min() > 6 and spread.min() > 65, (float(contrast.min()), int(spread.min()))
    # Detect a missing title at the midpoint of every cue. The timelapse edge and
    # the part number sit outside the test area.
    for t0, t1, text in seq["subs"]:
        i = int(12 * (t0 + t1))
        delta = frames[i, 65:69, 24:104]
        assert int(delta.max()) - int(delta.min()) > 38, (text, int(delta.max()))
    raw = run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-xerror",
            "-i",
            str(path),
            "-map",
            "0:a:0",
            "-ac",
            "2",
            "-ar",
            "48000",
            "-f",
            "f32le",
            "-",
        ],
        True,
    )
    audio = np.frombuffer(raw, "<f4").reshape(-1, 2)
    assert len(audio) >= duration * 48000 - 1 and np.isfinite(audio).all()
    energy = np.sqrt(np.mean(audio[: (duration - 1) * 48000].reshape(-1, 48000, 2) ** 2, axis=1))
    assert np.all(energy > 0.0001) and np.max(abs(audio)) < 0.985
    print(
        "Full decode OK",
        "lowest frame contrast",
        round(float(contrast.min()), 2),
        "sample peak",
        round(float(np.abs(audio).max()), 4),
        "minimum 1 s RMS",
        round(float(energy.min()), 4),
    )


def main():
    subtitles = ""
    for idx, (t0, t1, txt) in enumerate(seq["subs"]):
        subtitles += f"{idx + 1}\n{stamp(t0)} --> {stamp(t1)}\n{txt}\n\n"
    (folder / "subs.srt").write_text(subtitles)
    chapters = ";FFMETADATA1\ntitle=两封信 · 缘起经济学第 124 页\ncomment=本地读本实操与原创音乐。据檀林老师课程独立改编。订单及两封信为教学演算。\n"
    pairs = seq["parts"] + [[duration, ""]]
    for (start, word), (stop, _) in pairwise(pairs):
        chapters += f"[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(start * 1000)}\nEND={int(stop * 1000)}\ntitle={word}\n"
    (folder / "chapters.ffmeta").write_text(chapters)
    mux(
        [
            "-c:v",
            "libx264",
            "-threads",
            "6",
            "-preset",
            "slow",
            "-crf",
            "18",
            "-profile:v",
            "high",
            "-pix_fmt",
            "yuv420p",
            "-colorspace",
            "bt709",
            "-color_trc",
            "bt709",
            "-color_primaries",
            "bt709",
        ]
    )
    inspect(destination)


if __name__ == "__main__":
    main()
