"""Independent inspection of the eight notebook plates and exported samples."""

import hashlib
import json
import sys
from pathlib import Path
from xml.etree import ElementTree

import numpy as np
import pymupdf as pdf
from fontTools.ttLib import TTFont
from PIL import Image

root = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("dist")
with pdf.open(root / "装帧手记.pdf") as doc:
    assert len(doc) == 8
    heads = "装帧 透光 笔画 静止 客户 用例 反例 交付".split()
    for page, word in zip(doc, heads, strict=True):
        words = "".join(page.get_text().split())
        assert word in words or page.number == 4 and "204" in words and "240" in words, (
            page.number,
            words[:160],
        )
        raster = page.get_pixmap(matrix=pdf.Matrix(1.25, 1.25))
        pixels = np.frombuffer(raster.samples, np.uint8)
        assert pixels.std() > 12
        print(page.number + 1, len(words), round(pixels.std(), 1), len(page.get_images()))
    assert len(doc.get_toc()) >= 8
    print(
        "Outline",
        len(doc.get_toc()),
        "external links",
        sum(1 for link in doc[-1].get_links() if link.get("uri")),
    )
p = root / "字样与校对单"
rgba = Image.open(p / "缘起经济学.png")
a = np.asarray(rgba)
assert rgba.mode == "RGBA" and rgba.width == 5600
assert not any(a[0, :, 3]) and not any(a[-1, :, 3]) and not any(a[:, 0, 3]) and not any(a[:, -1, 3])
assert a[:, :, 3].max() == 255
print("Transparent title", rgba.size, rgba.getbbox())
vector = ElementTree.parse(p / "缘起经济学.svg").getroot()
assert [node.tag.split("}")[-1] for node in vector] == ["title", "desc"] + ["path"] * 5
data = json.loads((p / "缘起经济学.json").read_bytes())
assert data["text"] == "缘起经济学"
assert [row["wght"] for row in data["edits"]] == [529, 515, 520, 516, 535]
assert [row["gap"] for row in data["edits"]] == [0, 86, 80, 95, 91]
assert (p / "交稿前六问.md").read_text().count("- [ ]") == 6
assert (
    len({hashlib.sha256(f.read_bytes()).hexdigest() for f in Path("design/plates").glob("*.webp")}) == 35
)
for fn in ("serif", "text"):
    with TTFont("design/font/" + fn + ".woff2") as font:
        print(fn, len(font.getBestCmap()))
print("Press proofs passed.")
