"""Encode the original Blender frames and switch parts, with deterministic names."""

from pathlib import Path
import sys
from PIL import Image

root = Path("tmp/hotel")
out = Path("assets/bell")
out.mkdir(exist_ok=True, parents=True)
test = "--draft" in sys.argv
if (root / "felt-00.png").exists():
    with Image.open(root / "felt-00.png") as plate:
        plate.save(out / "felt.webp", quality=84, method=6)
for i in range(5):
    with Image.open(root / f"switch-{i}.png") as layer:
        layer.save(out / f"metal-{i}.webp", quality=95, method=6, exact=True)
for i in range(33):
    name = root / f"portrait-{i:02d}.png"
    if test and not name.exists():
        name = root / ("b4-00.png" if i < 15 else "b3-32.png")
    high = root / f"cover-{i:02d}.png"
    if i in [0, 32] and high.exists():
        name = high
    with Image.open(name) as canvas:
        width = min(canvas.width, 1728 if i in [0, 32] else 838)
        h = round(width * 0.92)
        canvas.resize((width, h), Image.Resampling.LANCZOS).save(
            out / f"lift-{i:02d}.webp", quality=94 if i in (0, 32) else 86, method=5
        )
lines = ["// Local Blender render, 33 poses plus the five parts of the exchange."]
for key, n, prefix in [("f", 33, "lift"), ("p", 5, "metal")]:
    for i in range(n):
        suffix = f"{i:02d}" if prefix == "lift" else str(i)
        lines.append(f"import {key}{i} from '../../assets/bell/{prefix}-{suffix}.webp'")
    lines.extend([f"export const {prefix} = [", ",\n".join([f"  {key}{i}" for i in range(n)]), "]"])
Path("src/bell/stills.js").write_text("\n".join(lines) + "\n")
print("Telephone and exchange", round(sum(p.stat().st_size for p in out.glob("*.webp")) / 1024), "KiB")
