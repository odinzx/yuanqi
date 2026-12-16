"""Pack the eight real apertures of the reader, the paper sheet and the journal spread.
The linked files, PDF and MP4 are never fetched at startup. Exports are resized only.
"""

from pathlib import Path
from PIL import Image
import pymupdf as pdf
import sys

root = Path("album/art")
root.mkdir(exist_ok=True)


def pack(img, stem, x, quality=90):
    img.thumbnail((x, 2000), Image.Resampling.LANCZOS)
    img.convert("RGB").save(root / (stem + ".webp"), method=6, quality=quality)


if "--film" not in sys.argv:
    for k in range(10):
        pack(Image.open(f"tmp/proof/o{k}.png"), str(k), 1160, 89)
    for name, source, n, x in [
        ("paper", "assets/handover.pdf", 0, 700),
        ("mask", "assets/handover.pdf", 2, 650),
        ("c", "dist/装帧手记.pdf", 1, 960),
        ("t", "dist/装帧手记.pdf", 2, 960),
    ]:
        with pdf.open(source) as doc:
            page = doc[n]
            p = page.get_pixmap(matrix=pdf.Matrix(2, 2))
            pack(Image.frombytes("RGB", (p.width, p.height), p.samples), name, x)
else:
    import json
    import subprocess

    for i, file in enumerate(("dawn/reel.json", "film/sequence.json")):
        reel = json.loads(Path(file).read_text())
        path = Path("dist") / ("清晨五点.mp4" if i == 0 else "两封信.mp4")
        for j, (a, b, s) in enumerate(reel["subs"]):
            seconds = 0.325 * a + 0.675 * b
            if not i and j == 0:
                seconds = 3.59
            raw = subprocess.check_output(
                [
                    "ffmpeg",
                    "-nostats",
                    "-loglevel",
                    "error",
                    "-ss",
                    str(seconds),
                    "-i",
                    str(path),
                    "-frames:v",
                    "1",
                    "-vf",
                    "scale=1008:567:flags=lanczos,format=rgb24",
                    "-f",
                    "rawvideo",
                    "-",
                ]
            )
            pack(Image.frombytes("RGB", (1008, 567), raw), f"roll-{i}-{j}", 1008, 86)
