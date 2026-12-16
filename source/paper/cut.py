"""Font subsets for the paper handover, independent of the screen edition."""

from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

records = [
    "paper/pass.html",
    "paper/roster.js",
    "paper/pass.css",
    "src/leaf/ticket.js",
    "src/leaf/shift-table.js",
]
text = "".join(Path(p).read_text() for p in records)
text += "".join(map(chr, range(32, 127))) + "〇一二三四五六七八九十□＋□ ×÷＝—「」"
for family in ("Serif", "Sans"):
    f = TTFont("assets/font/Noto" + family + "SC.ttf", recalcTimestamp=False)
    opts = subset.Options()
    opts.layout_features = ["locl", "kern", "ccmp", "vert", "liga", "palt"]
    item = subset.Subsetter(options=opts)
    item.populate(text=text)
    item.subset(f)
    instantiateVariableFont(f, {"wght": (400, 500, 720)}, inplace=True)
    f.flavor = "woff2"
    f.save("assets/font/pass-" + family.lower() + ".woff2")
    print(family, len(f.getBestCmap()))
