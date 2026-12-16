"""Publish the original paper sculpture for a Y-up Quick Look stage.
The same 124 curled leaves, spine, stitches and ribbon used in the live book
are used here, without the WebGL stage or any reader's annotations.
"""

import json
import shutil
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageOps

PATH = Path("tmp/object")
PATH.mkdir(exist_ok=True, parents=True)
BASE = Path("assets/atelier")
ROOT = "/Bound"
SCALE = 0.050
names = ["Ivory", "Petrol", "Vermilion", "Gold", "Thread", "Cut", "Edge", "Stud", "Ribbon"]
base = [
    ((0.82, 0.79, 0.7), 0.69, 0),
    ((0.01, 0.04, 0.055), 0.61, 0),
    ((0.84, 0.04, 0.008), 0.56, 0),
    ((0.86, 0.51, 0.16), 0.315, 0.68),
    ((0.79, 0.035, 0.008), 0.54, 0),
    ((0.86, 0.813, 0.691), 0.63, 0),
    ((0.08, 0.044, 0.022), 0.54, 0),
    ((0.92, 0.59, 0.22), 0.24, 0.81),
    ((0.825, 0.035, 0.007), 0.34, 0.076),
]
mult = int(sys.argv[1]) if len(sys.argv) > 1 else 2
if mult not in (1, 2):
    raise ValueError("Use 1 for proof, 2 for production.")


def paper(g):
    ps = g["printSize"]
    W, H, G = [ps[k] * mult for k in ("width", "height", "gap")]
    iw, ih = W - 2 * G, H - 2 * G
    rng = np.random.default_rng(3281)
    atlas = Image.new("RGB", (W * 12, H * 21), (236, 227, 201))
    light = Image.open(BASE / "light.webp").convert("RGB").resize(atlas.size, Image.Resampling.BICUBIC)
    for page in range(124):
        if page < 123:
            im = (
                Image.open("assets/original/" + str(page + 1).zfill(3) + ".webp")
                .convert("L")
                .resize((iw, ih), Image.Resampling.LANCZOS)
            )
            if np.median(np.asarray(im)) < 120:
                im = ImageOps.invert(im)
            im = ImageOps.autocontrast(im, cutoff=(1, 0.2))
        else:
            im = Image.new("L", (iw, ih), 255)
            draw = ImageDraw.Draw(im)
            draw.line((iw * 0.21, ih * 0.51, iw * 0.79, ih * 0.51), fill=0, width=2 * mult)
        for side in range(2):
            idx = page * 2 + side
            u, v = idx % 12 * W, idx // 12 * H
            t = ImageOps.flip(im)
            if side:
                t = ImageOps.mirror(t)
            ink = np.zeros([H, W])
            ink[G : G + ih, G : G + iw] = 1 - np.asarray(t) / 255
            plate = np.asarray(light.crop((u, v, u + W, v + H)), float)
            if page < 58:
                color = plate * np.array([0.331, 0.42, 0.425]) + np.array([7, 36, 40])
                color += ink[:, :, None] * np.array([38, 32, 28])
                foil = (161, 138, 82)
            elif page == 123:
                color = plate * 0.28 + np.array([178, 39, 14])
                color += ink[:, :, None] * np.array([26, 114, 46])
                foil = (241, 173, 88)
            else:
                color = np.array([251, 246, 229]) + (0.48 * plate - [102, 99, 92])
                color -= ink[:, :, None] * np.array([102, 93, 77])
                foil = (188, 166, 119)
            color += rng.normal(0, 1.24, (H, W, 1))
            tile = Image.fromarray(np.uint8(np.clip(color, 0, 255)))
            for gap in (G + 3 * mult, G + 5 * mult):
                ImageDraw.Draw(tile).rectangle(
                    (gap, gap, W - gap - 1, H - gap - 1), outline=foil, width=1
                )
            atlas.paste(tile, (u, v))
    atlas.save(PATH / "plates.jpg", quality=94, subsampling=0, progressive=False, optimize=True)
    return atlas.size


def vector(x):
    return "(" + ", ".join(f"{v:.8g}" for v in x) + ")"


def vecs(xs):
    return "[" + ", ".join(map(vector, xs)) + "]"


def ints(xs):
    return "[" + ", ".join(map(str, xs)) + "]"


def paint(i, texture=False):
    name = names[i]
    p = ROOT + "/Swatches/" + name
    rgb, r, m = base[i]
    color = "color3f inputs:diffuseColor = " + vector(rgb)
    extras = ""
    if texture:
        color = "color3f inputs:diffuseColor.connect = <" + p + "/Stock.outputs:rgb>"
        extras = f"""
            def Shader "Coordinates" {{
                uniform token info:id = "UsdPrimvarReader_float2"
                string inputs:varname = "st"
                float2 outputs:result
            }}
            def Shader "Stock" {{
                uniform token info:id = "UsdUVTexture"
                asset inputs:file = @plates.jpg@
                token inputs:sourceColorSpace = "sRGB"
                token inputs:wrapS = "clamp"
                token inputs:wrapT = "clamp"
                float2 inputs:st.connect = <{p}/Coordinates.outputs:result>
                float3 outputs:rgb
            }}
"""
    return f"""
        def Material "{name}" {{
            token outputs:surface.connect = <{p}/Pigment.outputs:surface>
            def Shader "Pigment" {{
                uniform token info:id = "UsdPreviewSurface"
                {color}
                float inputs:roughness = {r}
                float inputs:metallic = {m}
                float inputs:ior = 1.42
                token outputs:surface
            }}
            {extras}
        }}
"""


def piece(i, pos, norm, uv, faces):
    name = names[i]
    ids, local = np.unique(faces, return_inverse=True)
    local = local.ravel()
    v = pos[ids]
    ext = vecs((v.min(0), v.max(0)))
    tex = (
        f"""texCoord2f[] primvars:st = {vecs(uv[ids, 2:])} (
            interpolation = "vertex"
        )"""
        if i < 3
        else ""
    )
    return f"""
    def Mesh "{name}" (
        prepend apiSchemas = ["MaterialBindingAPI"]
    ) {{
        rel material:binding = <{ROOT}/Swatches/{name}>
        uniform token subdivisionScheme = "none"
        uniform token orientation = "rightHanded"
        uniform bool doubleSided = true
        float3[] extent = {ext}
        int[] faceVertexCounts = {ints([4] * len(faces))}
        int[] faceVertexIndices = {ints(local)}
        point3f[] points = {vecs(v)}
        normal3f[] normals = {vecs(norm[ids])} (
            interpolation = "vertex"
        )
        {tex}
    }}
"""


def issue():
    subprocess.run(["node", "studio/press.mjs"], check=True)
    g = json.loads(Path("tmp/log/stack.json").read_text())
    dims = paper(g)
    pos = np.array(g["xyz"]).reshape(-1, 3)
    pos[:, 0] -= (pos[:, 0].min() + pos[:, 0].max()) / 2
    pos[:, 1] -= pos[:, 1].min()
    pos[:, 2] -= (pos[:, 2].min() + pos[:, 2].max()) / 2
    pos *= SCALE
    norm = np.array(g["norm"]).reshape(-1, 3)
    tex = np.array(g["tex"]).reshape(-1, 4)
    f = np.array(g["faces"])
    mat = np.array(g["tints"])
    assert len(pos) == len(norm) == len(tex) and mat.size == len(f)
    assert np.max(np.abs(np.sum(norm * norm, axis=1) - 1)) < 0.0001
    assert np.all(
        np.einsum(
            "ij,ij->i", np.cross(pos[f[:, 1]] - pos[f[:, 0]], pos[f[:, 2]] - pos[f[:, 0]]), norm[f[:, 0]]
        )
        > 0
    )
    assert len(f[mat < 3]) == 10 * 6 * 124 * 2
    print("Object dimensions in cm", np.round(100 * np.ptp(pos, axis=0), 1), dims, "px")
    mats = np.unique(mat)
    head = """#usda 1.0
(
    defaultPrim = "Bound"
    metersPerUnit = 1
    upAxis = "Y"
)
def Xform "Bound" (
    kind = "component"
) {
    def Scope "Swatches" {
"""
    txt = head + "".join(paint(i, i < 3) for i in mats) + "\n    }\n"
    txt += "".join(piece(i, pos, norm, tex, f[mat == i]) for i in mats) + "\n}\n"
    (PATH / "book.usda").write_text(txt)
    subprocess.run(["usdcat", "book.usda", "-o", "book.usdc"], cwd=PATH, check=True)
    subprocess.run(["usdzip", "book.usdz", "book.usdc", "plates.jpg"], cwd=PATH, check=True)
    subprocess.run(["usdchecker", "--arkit", "book.usdz"], cwd=PATH, check=True)
    Path("dist").mkdir(exist_ok=True)
    shutil.copyfile(PATH / "book.usdz", "dist/双环书.usdz")
    print("Ready")


if __name__ == "__main__":
    issue()
