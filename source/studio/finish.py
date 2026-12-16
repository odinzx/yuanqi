"""Pack only the render passes used by the offline instrument."""

import sys
from pathlib import Path

from PIL import Image

name = sys.argv[1] if len(sys.argv) > 1 else "counter"
dest = Path("assets/atelier")
for suffix, out in [("", "dial"), ("-beads", "beads")]:
    image = Image.open(f"tmp/proof/{name}{suffix}.png").convert("RGBA")
    if suffix:
        image = image.resize((720, 288), Image.Resampling.LANCZOS)
    image.save(dest / (out + ".webp"), lossless=False, quality=94, method=6, exact=True)
