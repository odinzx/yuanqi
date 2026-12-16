"""Optional. Rebuild the small font used for the caption rail in the video."""

from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

folder = Path("assets/font")
font = TTFont(folder / "NotoSerifSC.ttf")
text = "".join((Path("film") / s).read_text(encoding="utf-8") for s in ("sequence.json", "window.html"))
text += "".join(chr(i) for i in range(32, 127))
opts = subset.Options()
opts.layout_features = ["kern", "liga", "locl", "ccmp"]
sub = subset.Subsetter(options=opts)
sub.populate(text=text)
sub.subset(font)
instantiateVariableFont(font, {"wght": (350, 500, 850)}, inplace=True)
font.flavor = "woff2"
font.save(folder / "rail.woff2")
