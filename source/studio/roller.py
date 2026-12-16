"""Develop three mechanical parts. Keep their alpha channels for the silk background."""
from pathlib import Path
from PIL import Image
import sys

stem=sys.argv[1] if len(sys.argv)>1 else "smith"
for i,code in enumerate(["broad","pocket","bridge"]):
    path=Path("assets/atelier")/f"{code}.webp"
    with Image.open(f"tmp/fork/{stem}-{i}.png") as part:
        part.save(path, quality=(94,94,95)[i], exact=True, method=6)
    print(path, path.stat().st_size//1024, "KiB")

