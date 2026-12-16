"""Audit the issued PDF independently of the JS model, using the actual print geometry."""

from pathlib import Path
import sys
from itertools import product
import pymupdf as pdf

MM = 72 / 25.4
target = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("assets/handover.pdf")
doc = pdf.open(target)
assert len(doc) == 4
front, cut, rows, key = doc
for p in doc:
    assert abs(p.rect.width / MM - 210) < 0.4 and abs(p.rect.height / MM - 297) < 0.4
    assert not p.get_links()
    text = p.get_text()
    assert "缘起经济学" in text and "编者演算" in text and "\ufffd" not in text
    for x, y, x1, y1, *_ in p.get_text("words"):
        assert 11 < x / MM < x1 / MM < 199 and 7 < y / MM < y1 / MM < 290, (
            p.number,
            x / MM,
            x1 / MM,
            y / MM,
            y1 / MM,
        )


def geom(r):
    return pdf.Rect(*[x / MM for x in r])


def shapes(p):
    return [geom(a["rect"]) for a in p.get_drawings()]


def words(p):
    return [(geom(w[:4]), w[4]) for w in p.get_text("words")]


def center(r):
    return (r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2


tags = front.get_image_info(hashes=True)
assert len(tags) == 4 and tags[0]["digest"] == tags[2]["digest"]
assert len({t["digest"] for t in tags}) == 3
for t in tags:
    r = geom(t["bbox"])
    assert (
        abs(r.width - 44) < 0.28
        and abs(r.height - 71.28) < 0.28
        and t["width"] >= 530
        and t["height"] >= 900
    )
strips = [r for r in shapes(cut) if 43 < r.width < 44.5 and 205 < r.height < 207]
folds = [r for r in shapes(cut) if r.width < 1 and 205 < r.height < 207]
anchors = [r for r in shapes(rows) if 46 < r.y0 < 47 and 2.2 < r.width < 3 and r.height > 1.8]
assert len(strips) == len(folds) == len(anchors) == 3
columns = ["栏目", "去向", "班次"]
faces = []
for i, (s, f, a) in enumerate(zip(strips, folds, anchors)):
    line = center(f)[0]
    box = pdf.Rect(s.x0, s.y0, line, s.y1)
    assert abs(line - center(s)[0]) < 0.33
    assert abs(center(a)[0] - (58.5 + 23 * i)) < 0.25
    inside = [v for r, v in words(cut) if r in box]
    assert columns[i] in inside and "124" in inside
    assert abs(box.width - 21.8) < 0.54
    x = center(a)[0]
    y = a.y1
    slot = pdf.Rect(x - box.width / 2, y, x + box.width / 2, y + box.height)
    faces.append((box, slot))

table = []
for n, y in enumerate([52, 157]):
    band = []
    for i in range(13):
        cy = y + (8 + i * 7.5 - 3.75 if i else 4)
        places = [[] for _ in range(7)]
        for r, v in words(rows):
            x, h = center(r)
            if abs(h - cy) > 2:
                continue
            col = sum(x > e for e in [26, 47, 70, 93, 116, 154])
            places[col].append((r.x0, v))
            # At every corner of a 3 mm mounting tolerance square,
            # each mask must hide its column but touch no other text.
            for j, (_, slot) in enumerate(faces):
                for dx, dy in product([-1.5, 1.5], repeat=2):
                    cover = slot + (dx, dy, dx, dy)
                    assert r in cover if j + 2 == col else not cover.intersects(r), (i, v, cover, r)
        data = ["".join(v for x, v in sorted(f)) for f in places]
        if i == 0:
            assert data[2:5] == columns
        else:
            assert all(data[:5])
            assert (data[5:] == ["", ""]) == bool(n)
            band.append(data)
    table.append(band)
first, second = table
assert [r[0] for r in first] == [f"{i + 1:02d}" for i in range(12)]
assert [r[0] for r in second] == list("ABCDEFGHIJKL")
assert (
    {tuple(r[1:4]) for r in first}
    == {tuple(r[1:4]) for r in second}
    == set(product(["007", "012", "021"], ["货号", "件数"], ["台账", "吊牌"]))
)
assert all(r[1:4] != s[1:4] for r, s in zip(first, second))


def correct(r):
    return "数" if r[2:4] == ["件数", "台账"] else "文"


for i, t in enumerate(table):
    for r in t:
        assert (r[4] == "晚班") == bool(r[3] == "台账" and r[2] == ("件数", "货号")[i])
        if not i:
            assert r[6] == correct(r)
            assert r[5] == ("数字" + str(int(r[1])) if r[6] == "数" else "文本" + r[1])
rules = [
    "只看原值",
    "加栏目",
    "加去向",
    "加班次",
    "加栏目与去向",
    "加栏目与班次",
    "加去向与班次",
    "三栏全加",
]
under = [r for r in shapes(key) if 0.1 < r.height < 0.5 and 2.6 < r.width < 5.5]
wrong_count = 0
for row, name in enumerate(["原值以外", "应写", *rules]):
    line = sorted(
        [
            (center(r)[0], center(r)[1], v)
            for r, v in words(key)
            if abs(center(r)[1] - (57.85 + 8.03 * row)) < 1.25
        ]
    )
    w = [v for x, y, v in line]
    assert len(w) == 16 and w[0] == name, (name, w)
    if row == 0:
        assert w[1:] == list("ABCDEFGHIJKL对错审")
        continue
    if row == 1:
        assert w[1:13] == list(map(correct, second))
        continue
    fields = [1, *[j + 2 for j, s in enumerate(columns) if s in name or name == "三栏全加"]]
    right = wrong = wait = 0
    for i, target_row in enumerate(second):
        hits = {r[6] for r in first if all(r[c] == target_row[c] for c in fields)}
        value = "空" if not hits else ("歧" if len(hits) > 1 else hits.pop())
        x, y, v = line[1 + i]
        assert v == value, (name, i, v, value)
        mark = any(abs(center(b)[0] - x) < 0.36 and 1 < center(b)[1] - y < 3.5 for b in under)
        assert mark == (v in "文数" and v != correct(target_row))
        if v in "空歧":
            wait += 1
        elif mark:
            wrong += 1
        else:
            right += 1
    wrong_count += wrong
    assert list(map(int, w[13:])) == [right, wrong, wait]
assert wrong_count == len(under) == 15
print(
    "4 A4 sheets, two label pairs, 3 folds, ±1.5 mm mounting tolerance. All 24 rows, 96 decisions, 24 totals and 15 underlines match."
)
if "--proof" in sys.argv:
    base = Path("tmp/fold")
    base.mkdir(parents=True, exist_ok=True)
    out = pdf.open()
    for mask in [4, 7, 3, 0, 1, 2, 5, 6]:
        view = out.new_page(width=rows.rect.width, height=rows.rect.height)
        view.show_pdf_page(view.rect, doc, 2)
        for j, (box, dest) in enumerate(faces):
            if mask & (1 << j):
                continue
            view.show_pdf_page(dest * MM, doc, 1, clip=box * MM)
    out.save(base / "mounted.pdf", garbage=3, deflate=True)
    out[0].get_pixmap(matrix=pdf.Matrix(1.4, 1.4)).save(base / "mounted.png")
