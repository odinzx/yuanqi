"""Prepare a contact print of each of the 123 sources for the microprinting layer."""

from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps

dest = Path("assets/atelier")
dest.mkdir(exist_ok=True, parents=True)
x = 192
y = 108
book = Image.new("L", (x * 12, y * 11), 255)
for i in range(123):
    im = (
        Image.open(f"assets/original/{i + 1:03d}.webp")
        .convert("L")
        .resize((x, y), Image.Resampling.LANCZOS)
    )
    if np.median(np.asarray(im)) < 120:
        im = ImageOps.invert(im)
    im = ImageOps.autocontrast(im, cutoff=(1, 0.2))
    book.paste(im, ((i % 12) * x, (i // 12) * y))
book.convert("RGB").save(dest / "micro.webp", quality=82, method=6)
p = Path("tmp/log/light.png")
if p.exists():
    im = Image.open(p).convert("RGB")
    ar = np.asarray(im).astype(float)
    # Preserve the page edges and average the Monte Carlo noise on the inside of each chart.
    b = np.asarray(im.filter(ImageFilter.GaussianBlur(0.9))).astype(float)
    a = np.uint8(np.clip(0.18 * ar + 0.82 * b, 0, 255))
    fixed = Image.fromarray(a)
    fixed.save(dest / "light.webp", quality=96, method=6)
    fixed.thumbnail((360, 360))
    fixed.save("tmp/proof/map.png")
