"""Optional. Make static print subsets with the same glyph set on all platforms."""

from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib.instancer import instantiateVariableFont
from pathlib import Path

folder = Path("assets/font")
text = "".join((Path("paper") / p).read_text(encoding="utf-8") for p in ["layout.html", "figures.js"])
text += "".join(map(chr, range(32, 127))) + "重复业务多为新业务中途改版→−"
for family, weight in [("Serif", 630), ("Sans", 412), ("Sans", 560)]:
    font = TTFont(folder / ("Noto" + family + "SC.ttf"))
    opts = subset.Options()
    opts.layout_features = ["kern", "liga", "locl", "ccmp"]
    sub = subset.Subsetter(options=opts)
    sub.populate(text=text)
    sub.subset(font)
    instantiateVariableFont(font, {"wght": weight}, inplace=True)
    file = folder / ("paper-" + family.lower() + "-" + str(weight) + ".woff2")
    font.flavor = "woff2"
    font.save(file)
    print(file, file.stat().st_size)
