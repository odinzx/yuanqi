"""Read back two distribution copies, without rendering or overwriting them."""

import json
from pathlib import Path
from importlib.util import module_from_spec, spec_from_file_location
import sys, subprocess


def module(name, path):
    spec = spec_from_file_location(name, path)
    m = module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def check(root):
    a = module("morning", "dawn/mux.py")
    b = module("letters", "film/splice.py")
    b.folder.mkdir(parents=True, exist_ok=True)
    a.check(root / "清晨五点.mp4")
    movie = root / "两封信.mp4"
    b.inspect(movie)
    actual = subprocess.check_output(
        ["ffmpeg", "-v", "error", "-xerror", "-i", movie, "-map", "0:s:0", "-f", "srt", "-"]
    ).decode()
    entries = json.loads(Path("film/sequence.json").read_text())["subs"]
    for t, end, line in entries:
        assert line in actual and b.stamp(t) in actual and b.stamp(end) in actual, (line, t, end)
    print(
        "All",
        len(entries) + len(a.reel["subs"]),
        "captions, chapter structure, frames and audio streams passed.",
    )


if __name__ == "__main__":
    check(Path(sys.argv[1]) if len(sys.argv) > 1 else Path("dist"))
