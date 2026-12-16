"""Measure normalized ink bounds, design the white space between neighboring glyphs."""

import json
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont


def num(z):
    return f"{z:.1f}".rstrip("0").rstrip(".")


def form(text, path, weights, params, unit=1000):
    f = TTFont(path)
    m = unit / f["head"].unitsPerEm
    ink = []
    layers = []
    advance = 0
    depth = 0
    for i, (letter, weight) in enumerate(zip(text, weights)):
        gs = f.getGlyphSet(location={"wght": weight})
        g = gs[f.getBestCmap()[ord(letter)]]
        box = BoundsPen(gs)
        g.draw(TransformPen(box, (m, 0, 0, -m, 0, 0)))
        l, t, r, b = box.bounds
        top, gap, scaleX, scaleY = params[i]
        start = advance + gap
        end = start + (r - l) * scaleX
        hi = top + (b - t) * scaleY
        depth = max(depth, hi)
        coords = (m * scaleX, 0, 0, -m * scaleY, start - l * scaleX, top - t * scaleY)
        out = SVGPathPen(gs, ntos=num)
        g.draw(TransformPen(out, coords))
        ink.append(
            {
                "glyph": letter,
                "wght": weight,
                "optical": list(map(round, [start, top, end, hi])),
                "before": gap,
            }
        )
        layers.append('<path d="' + out.getCommands() + '"/>')
        advance = end
    f.close()
    return {"ink": ink, "w": round(advance), "h": round(depth), "outline": "".join(layers)}


def cut():
    spec = {
        "title": (
            "缘起经济学",
            [529, 515, 520, 516, 535],
            [
                (15, 0, 1, 1),
                (45, 86, 1, 0.986),
                (19, 80, 1.003, 1),
                (8, 95, 1, 0.998),
                (0, 91, 1.018, 1.01),
            ],
        ),
        "leaf": ("第页", [490, 504], [(18, 0, 1, 1), (27, 40, 1, 1)]),
    }
    items = {}
    for name, (text, w, t) in spec.items():
        data = form(text, "assets/font/NotoSerifSC.ttf", w, t)
        items[name] = data
        print(name, data["ink"])
    Path("src/atelier/letters.json").write_text(
        json.dumps(items, ensure_ascii=False, separators=(",", ":"))
    )


if __name__ == "__main__":
    cut()
