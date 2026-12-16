"""Pack the actual proof photos and the independent text faces used in the notebook."""

from pathlib import Path
import gzip
import hashlib
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image

base = Path("design")
root = Path("assets/font")
faces = base / "font"
plates = base / "plates"
faces.mkdir(exist_ok=True)
plates.mkdir(exist_ok=True)
if "--proofs" in sys.argv:
    trials = [
        p for k in ["fold", "bind", "ink", "sea"] for p in sorted(Path("tmp/proof").glob(k + "[0-9].png"))
    ]
    assert len(trials) == 35
    for i, p in enumerate(trials):
        img = Image.open(p)
        assert abs(img.width * 4 - img.height * 5) <= 2
        img.convert("RGB").save(plates / f"{i + 1:02d}.webp", quality=87, method=6)
if "--type" in sys.argv:
    binary = (root / "NotoSerifSC.ttf").read_bytes()
    assert (
        hashlib.sha256(binary).hexdigest()
        == "050080d9255a86808f2945bffac582b31ef32bc36411ce29563b4961670c66f9"
    )
    (faces / "serif.ttf.gz").write_bytes(gzip.compress(binary, compresslevel=7, mtime=0))
if "--text" in sys.argv:
    txt = "".join(p.read_text() for p in base.glob("*") if p.suffix in {".html", ".js", ".css", ".mjs"})
    txt += "".join(
        Path("src/leaf", name + ".js").read_text() for name in ("chronos", "swatches", "counter")
    )
    txt += Path("src/replay-math.js").read_text()
    txt += "尺规零一二三四五六七八九十〇繁簡來源☐×—−·，。；：「」“” （）→←↑↓¥、"
    txt += "".join(map(chr, range(32, 127)))
    chars = "".join(sorted(set(txt)))
    for family, axes, out in [
        ("NotoSerifSC", (300, 500, 800), "serif"),
        ("NotoSansSC", (350, 400, 700), "text"),
    ]:
        f = TTFont(root / (family + ".ttf"), recalcTimestamp=False)
        opts = subset.Options()
        opts.layout_features = ["locl", "kern", "ccmp", "liga", "palt", "vert"]
        s = subset.Subsetter(opts)
        s.populate(text=chars)
        s.subset(f)
        instantiateVariableFont(f, {"wght": axes}, inplace=True)
        f.flavor = "woff2"
        f.save(faces / (out + ".woff2"))
        print(family, len(f.getBestCmap()))
