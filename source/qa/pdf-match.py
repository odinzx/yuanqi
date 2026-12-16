import base64, hashlib, json, re
from pathlib import Path
import numpy as np
from io import BytesIO
from PIL import Image
from fontTools.ttLib import TTFont
import pymupdf
import sys

source_path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("source.pdf")
doc = pymupdf.open(source_path)
html = Path("dist/缘起经济学.html").read_text()
embedded = [
    base64.b64decode(s)
    for s in re.findall('<script type="application/octet-stream" id="p[0-9]+">([^<]*)</script>', html)
]
assert len(doc) == len(embedded) == 123
deltas = []


def norm(im):
    return np.asarray(im.convert("RGB").resize((512, 288), Image.Resampling.LANCZOS), dtype=np.float64)


# Direct PDF render at 2x. Compare reduced images to suppress resampling-edge artifacts.
for i in range(1, 124):
    pix = doc[i - 1].get_pixmap(matrix=pymupdf.Matrix(2, 2), alpha=False)
    reference = norm(Image.frombytes("RGB", (pix.width, pix.height), pix.samples))
    assert embedded[i - 1] == Path(f"assets/original/{i:03}.webp").read_bytes()
    user = Image.open(BytesIO(embedded[i - 1]))
    assert user.width >= 1408 and user.width * 9 == user.height * 16
    img = norm(user)
    delta = np.abs(reference - img)
    psnr = 20 * np.log10(255.0 / max(1e-10, np.mean(delta**2) ** 0.5))
    deltas.append([i, float(psnr), float(delta.mean())])
assert min(v[1] for v in deltas) > 30
cmap = TTFont("assets/font/reading.woff2").getBestCmap()
text = "".join(
    f.read_text() for f in Path("src").rglob("*") if f.is_file() and f.suffix in (".js", ".css", ".json")
)
zh = {c for c in text if 0x4E00 <= ord(c) <= 0x9FFF}
miss = {c for c in zh if ord(c) not in cmap}
print(
    "Original pages",
    len(doc),
    "Mean PSNR",
    round(np.mean([z[1] for z in deltas]), 3),
    "Worst",
    min(deltas, key=lambda x: x[1]),
)
print("CJK characters", len(zh), len(miss), "missing", "".join(sorted(miss))[:80])
print("PDF", hashlib.sha256(source_path.read_bytes()).hexdigest(), "fonts", len(cmap))
assert not miss
Path("qa/output").mkdir(exist_ok=True, parents=True)
Path("qa/output/similarity.json").write_text(json.dumps(deltas, indent=1))
