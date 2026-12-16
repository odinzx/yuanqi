"""Local font masters for the dial furniture. All under OFL, supplied by npm."""

from pathlib import Path
from fontTools.ttLib import TTFont

base = Path("tmp/hotel")
base.mkdir(exist_ok=True, parents=True)
for family, style, dest in [
    ("ibm-plex-mono", "500-normal", "ink"),
    ("cormorant-garamond", "600-normal", "dial"),
]:
    f = TTFont(
        f"node_modules/@fontsource/{family}/files/{family}-latin-{style}.woff2", recalcTimestamp=False
    )
    f.flavor = None
    f.save(base / (dest + ".ttf"))
