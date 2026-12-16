"""The two phrases are separate optical settings of the same Noto Serif SC.
Run after drafting the plates. The source edition includes the resulting files.
python dawn/ink.py
"""

from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
import json
import sys

sys.path.insert(0, str(Path("studio").resolve()))
from letter import form

root = Path("assets/font")
base = Path("dawn")
album = Path("album")
where = base / "type"
where.mkdir(exist_ok=True)
sheets = {
    "morning": form(
        "清晨五点",
        root / "NotoSerifSC.ttf",
        [524, 516, 526, 497],
        [(5, 0, 1, 1.014), (4, 98, 1, 1), (88, 103, 1.009, 1.018), (0, 118, 0.99, 1)],
    ),
    "twice": form(
        "两封信",
        root / "NotoSerifSC.ttf",
        [524, 521, 536],
        [(60, 0, 1.005, 1.01), (0, 92, 1, 1), (13, 99, 1, 1.004)],
    ),
}
(where / "masters.json").write_text(json.dumps(sheets, ensure_ascii=False, separators=(",", ":")))
for item in sheets.values():
    print(item["ink"])
txt = "".join(
    p.read_text()
    for part in (base, album)
    for p in part.glob("*")
    if p.suffix in {".html", ".mjs", ".js", ".json", ".css"}
)
txt += "\n".join(
    Path("src", p).read_text()
    for p in (
        "stories.js",
        "bell/night.js",
        "time/record.js",
        "leaf/counter.js",
        "../film/sequence.json",
        "reprise/conditions.js",
        "reprise/register.js",
    )
)
txt += "甦清晨五点两封信号第页缘起经济学手记回单灯响查零复核预留响全对单试查装帧当日再次通过初估值转交借阅册段第场互演怀疑句号"
txt += (
    "".join(map(chr, range(32, 127)))
    + "／·—−–×・・・，。？！「」《》〉〈“” 〔〕（）：‘’′″↑→←、…〇○0123456789"
)
for fam, axes, out in [("NotoSerifSC", (300, 500, 800), "book"), ("NotoSansSC", (350, 400, 700), "job")]:
    f = TTFont(root / (fam + ".ttf"), recalcTimestamp=False)
    opts = subset.Options()
    opts.layout_features = ["locl", "kern", "ccmp", "liga", "palt", "vert", "vkrn"]
    c = subset.Subsetter(options=opts)
    c.populate(text="".join(sorted(set(txt))))
    c.subset(f)
    instantiateVariableFont(f, {"wght": axes}, inplace=True)
    f.flavor = "woff2"
    f.save(where / (out + ".woff2"))
    print(
        out,
        len(f.getBestCmap()),
        "Missing han:",
        "".join(
            sorted(c for c in set(txt) if 0x3400 <= ord(c) <= 0x9FFF and ord(c) not in f.getBestCmap())
        ),
    )
