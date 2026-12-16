"""Contact print for the entrance and the poster. Render from the 4480 px negative."""

from pathlib import Path
from PIL import Image

root = Path("dawn/art")
root.mkdir(exist_ok=True)
negative = Image.open("tmp/dawn/album-15.png").convert("RGB")
assert negative.size == (4480, 2520)
negative.save(root / "desk.webp", quality=94, method=6)
negative.resize((1120, 630), Image.Resampling.LANCZOS).save("tmp/dawn/edition.jpg", quality=95)
for x, y in ((2870, 720), (2830, 1280), (3335, 1735), (3686, 909)):
    negative.crop((x - 240, y - 180, x + 240, y + 180)).save(f"tmp/dawn/close-{x}.png")
print("Full-bleed art:", (root / "desk.webp").stat().st_size, "bytes")
packet = Path("tmp/dawn/packet-07.png")
if packet.exists():
    Image.open(packet).convert("RGB").save(root / "packet.webp", quality=94, method=6)
    print("Envelope", (root / "packet.webp").stat().st_size, "bytes")
