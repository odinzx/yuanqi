from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib.instancer import instantiateVariableFont
from pathlib import Path
from hashlib import sha256
import sys

font = Path("assets/font")
text = (
    "".join(
        i.read_text()
        for i in Path("src").rglob("*")
        if i.suffix in (".js", ".css", ".html", ".ts", ".json", ".txt")
    )
    + "缘起经济学 北大汇丰创新加速营 开始阅读 原稿 交互读本 檀林主讲 关系 生命 判断 闭环 主权 递归 估值 行动 笔记 目录 原页 原课件 一张工单关闭了。下一次，企业会比这一次更聪明吗？因缘果 一二三四五六七八九十零两百千万元秒日月年 （）—《》「」，。？！·、：；“”‘’"
)
chars = "".join(sorted({ch for ch in text if ord(ch) > 11903 or 8200 < ord(ch) < 8230}))
key = sha256(chars.encode()).hexdigest()
if (font / "font.hash").is_file() and (font / "font.hash").read_text() == key:
    sys.exit()
f = TTFont(font / "NotoSerifSC.ttf")
opts = subset.Options()
opts.layout_features = ["kern", "liga", "locl", "ccmp"]
s = subset.Subsetter(options=opts)
s.populate(text=chars)
s.subset(f)
instantiateVariableFont(f, {"wght": (350, 500, 850)}, inplace=True)
f.flavor = "woff2"
f.save(font / "reading.woff2")
(font / "font.hash").write_text(key)
print(len(chars), "chars,", int((font / "reading.woff2").stat().st_size / 1024), "kB")
