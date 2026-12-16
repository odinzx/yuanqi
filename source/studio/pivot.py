"""Combine two stills and seventeen positions of the 12 individually pivoted plaques.
Run studio/cabinet.py with kind 0 as described in the build notes first.
"""

from pathlib import Path
import numpy as np
from PIL import Image

source = Path("tmp/rack")
out = Path("assets/rack")
out.mkdir(parents=True, exist_ok=True)


def tag(photo, n, unit):
    width, height = round(2.16 * unit), round(1.68 * unit)
    u = photo.width / 10.24
    cx, cy = (5.12 + (n % 4 - 1.5) * 2.23) * u, (3.89 + (n // 4 - 1) * 2.088) * u
    dx, dy = 1.08 * u, 0.84 * u
    tile = photo.resize((width, height), Image.Resampling.LANCZOS, (cx - dx, cy - dy, cx + dx, cy + dy))
    # Soft edges stop before the rail, bearing and pilot light.
    y, x = np.mgrid[:height, :width]
    X, Y = (x + 0.5) / unit - 1.08, (y + 0.5) / unit - 0.84
    a = np.minimum((1.08 - abs(X)) / 0.105, (0.84 - abs(Y)) / 0.114)
    a = np.minimum(a, (np.hypot(X + 0.822, Y + 0.785) - 0.156) / 0.056)
    tile.putalpha(Image.fromarray((255 * np.clip(a, 0, 1)).astype("uint8")))
    return tile


def save(img, name, q):
    dest = out / f"{name}.webp"
    img.save(dest, quality=q, method=6)
    print(name, img.size, dest.stat().st_size)


front = Image.open(source / "gpustill-00.png").convert("RGBA")
save(front, "front", 93)
back = Image.open(source / "gpustill-18.png").convert("RGB")
stable = Image.new("RGBA", (4 * 432, 3 * 336))
for i in range(12):
    stable.paste(tag(back, i, 200), (i % 4 * 432, i // 4 * 336))
save(stable, "rear", 92)
strip = Image.new("RGBA", (12 * 216, 17 * 168))
for k in range(1, 18):
    frame = Image.open(source / f"gpuflip-{k:02}.png").convert("RGB")
    for i in range(12):
        strip.paste(tag(frame, i, 100), (i * 216, (k - 1) * 168))
save(strip, "hinge", 79)
