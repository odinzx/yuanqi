"""Film II. Two actual exports, folded stock, and an irregular wax intaglio."""

from pathlib import Path
import sys
from math import pi, cos, sin, radians, exp
import bpy
from mathutils import Vector as V

sys.path.insert(0, str(Path("studio").resolve()))
import bell as b

src = sorted(Path("dist/两封来信").glob("*.png"))
assert len(src) == 2
out = Path("tmp/dawn")
out.mkdir(exist_ok=True, parents=True)


def printed(i):
    image = bpy.data.images.load(str(src[i].resolve()))
    m = b.stock("Paste", (0.86, 0.81, 0.73), 0, 0.69, 137, 0.012)
    nodes = m.node_tree.nodes
    links = m.node_tree.links
    tex = nodes.new("ShaderNodeTexImage")
    tex.image = image
    links.new(tex.outputs["Color"], nodes.get("Principled BSDF").inputs["Base Color"])
    return m


def leaf(i, x, y, z, a, W):
    root = b.axle(None, (x, y, z), (0, 0, radians(a)))
    m = printed(i)
    # Lift two opposite edges of the pages slightly. The shallow crease goes
    # across the short side of the sheet, exactly where a real letter folds.
    points = []
    uv = []
    faces = []
    n = 64
    ny = 100
    for row in range(ny + 1):
        for col in range(n + 1):
            u = col / n
            v = row / ny
            p = u - 0.5
            q = v - 0.5
            arch = (0.51 if i else 0.39) * abs(p) ** 2.34 + 0.19 * (1.6 * q) ** 4
            ridge = 0.033 * abs(2.8 * q) + 0.029 * exp(-q * q / 0.000093)
            corner = (
                0.32 * max(0, 2 * p - 0.32) ** 3.4 * max(0, 2 * q) ** 3.6
                if i
                else 0.037 * (1.87 * p) ** 6
            )
            points.append((p * W, q * 1.4 * W, ridge + arch + corner + 0.025 * cos(p * 4.3 + q * 9)))
            uv.append((u, v))
            if row and col:
                k = row * (n + 1) + col
                faces.append((k - n - 2, k - n - 1, k, k - 1))
    o = b.shell("Letter", points, faces, m, root, sm=True)
    layer = o.data.uv_layers.new(name="Ink")
    layer.data.foreach_set("uv", [q for face in faces for k in face for q in uv[k]])
    o.data.materials.append(b.paper)
    mod = o.modifiers.new("Laid", "SOLIDIFY")
    mod.thickness = 0.015
    mod.material_offset_rim = 1
    mod.material_offset = 1
    return root


def wax(parent, size=1.0):
    red = b.stock("Venetian wax", (0.455, 0.011, 0.0013), 0.027, 0.341, 117, 0.13)
    high = b.stock("Highlight", (0.574, 0.019, 0.0028), 0.043, 0.355, 147, 0.12)
    p = b.axle(parent, (0.01, -0.227, 0.153), (0, 0, radians(-7)))
    p.scale = (size,) * 3
    profile = [
        (0.003, 0.017),
        (0.5, 0.018),
        (0.618, 0.032),
        (0.661, 0.066),
        (0.648, 0.145),
        (0.604, 0.178),
        (0.552, 0.224),
        (0.477, 0.219),
        (0.463, 0.189),
        (0.435, 0.148),
        (0.396, 0.141),
        (0.004, 0.141),
    ]
    rings = []
    for rad, height in profile:
        vertices = []
        for n in range(250):
            t = n * 2 * pi / 250
            fac = max(0, (rad - 0.427) / 0.24)
            r = rad + fac * (
                0.035 * sin(3 * t + 1.39)
                + 0.015 * sin(7 * t)
                + 0.028 * sin(9 * t + 1.53)
                + 0.018 * sin(12 * t)
                + 0.047 * sin(5 * t)
            )
            z = height + fac * 0.023 * cos(6 * t + 1.126) + fac * 0.017 * sin(9 * t)
            vertices.append((r * cos(t), r * sin(t), z))
        rings.append(vertices)
    b.weave("Seal", rings, red, p, b=0.008)
    b.ring(p, 0.43, 0.138, 0.027, 0.031, high, 0.009)
    for i in range(45):
        alpha = 2 * pi * i / 45
        b.pip(p, 0.372 * cos(alpha), 0.372 * sin(alpha), 0.15, 0.011, high)
    for j, k in enumerate([0.313, 0.228]):
        pts = [
            (k * cos(a), 0.158 * sin(2 * a) * k / 0.313, 0.149)
            for a in (2 * pi * n / 200 for n in range(200))
        ]
        if j == 0:
            b.line("Ink", pts, 0.031, high, p, True, res=5)
    b.line(
        "Crest",
        [(0.305 * cos(a), 0.151 * sin(2 * a), 0.174) for a in (2 * pi * n / 200 for n in range(200))],
        0.0058,
        b.gold,
        p,
        True,
        res=3,
    )
    for side in [-1, 1]:
        b.pip(p, 0, 0.297 * side, 0.144, 0.029, high)
        b.line(
            "Mark",
            [(0.158 * t / 20, side * (0.272 - 0.015 * cos(t * 0.2)), 0.146) for t in range(-20, 21)],
            0.008,
            red,
            p,
        )
    for r, x, y in [(0.034, 0.614, 0.55), (0.062, 0.775, 0.396), (0.035, -0.629, -0.497)]:
        o = b.pip(parent, x * size, y * size - 0.227, 0.166, r, red)
        o.scale.z = 0.64
    return p


def envelope(x, y, z, a, W):
    p = b.axle(None, (x, y, z), (0, 0, radians(a)))
    dark = b.stock("Lined paper", (0.001, 0.021, 0.027), 0, 0.624, 192, 0.029)
    teal = b.stock("Envelope", (0.008, 0.079, 0.088), 0, 0.563, 122, 0.031)
    sky = b.stock("Fold", (0.006, 0.049, 0.063), 0, 0.551, 171, 0.029)
    metal = b.stock("Print", (0.69, 0.383, 0.111), 0.774, 0.46, 120, 0.02)
    A = W / 2
    B = W * 0.289
    b.box(p, (0, 0, -0.006), (W, 2 * B, 0.096), dark, 0.015)

    def edge(vs, m, z):
        path = [(x, y, z) for x, y in vs]
        o = b.shell("Fold", path, [tuple(range(len(vs)))], m, p)
        mod = o.modifiers.new("Rag", "SOLIDIFY")
        mod.thickness = 0.031
        q = o.modifiers.new("Edge", "BEVEL")
        q.width = 0.007
        q.segments = 3

    edge([(-A, B), (-A, -B), (-0.036, 0)], sky, 0.076)
    edge([(A, -B), (A, B), (0.036, 0)], sky, 0.076)
    edge([(-A, -B), (A, -B), (0.318, 0.183), (-0.318, 0.183)], teal, 0.123)
    edge([(-A, B), (-0.154, -0.358), (0.154, -0.358), (A, B)], teal, 0.162)
    for side in [-1, 1]:
        b.line(
            "Gold",
            [(side * (A - 0.133), B - 0.016, 0.165), (side * 0.142, -0.254, 0.165)],
            0.0073,
            metal,
            p,
        )
        b.line(
            "Gold",
            [(side * (A - 0.244), B - 0.016, 0.165), (side * 0.142, -0.189, 0.165)],
            0.0024,
            metal,
            p,
        )
        b.line(
            "Hem",
            [
                (side * (A - 0.22), -B + 0.103, 0.127),
                (side * (A - 0.103), -B + 0.107, 0.127),
                (side * 0.241, 0.184, 0.127),
            ],
            0.0061,
            metal,
            p,
        )
    b.line("Hem", [(A - 0.154, -B + 0.106, 0.127), (-A + 0.146, -B + 0.106, 0.127)], 0.0061, metal, p)
    for x0 in [-1, 1]:
        for j in range(3):
            curve = []
            for k in range(61):
                u = k / 60
                curve.append(
                    (
                        x0 * (0.82 + u * (A - 1.41)),
                        -B + 0.389 + 0.081 * j + 0.055 * sin(u * 1.96 * pi),
                        0.133,
                    )
                )
            b.line("Post", curve, 0.0042, metal, p)
    b.lettering(p, "1 2 4", (0, -B + 0.425, 0.13), 0.338, metal, b.dialfont, tracking=1.19)
    wax(p, W / 6.375)
    return p


sc = b.sc
studies = [
    [(-1.357, 0.82, 15, 4.789), (1.38, 1.046, -12, 4.46), (0.12, -2.0, -5, 6.115), 0, 76],
    [(-1.617, 1.46, 18, 4.39), (1.36, 1.11, -4, 4.315), (-0.09, -1.945, -13, 6.21), 3, 74],
    [(-1.51, 0.528, 8, 4.45), (1.52, 1.202, -17, 4.437), (0.063, -2.3, 4, 6.181), -1, 79],
    [(-1.69, 0.97, 17, 4.32), (1.321, 1.32, -10.4, 4.75), (0.391, -2.36, 6, 6.54), -1, 76.5],
    [(-1.69, 0.989, 17, 4.32), (1.387, 1.42, -10.8, 4.678), (0.274, -2.24, 8.5, 6.491), -0.9, 72.3],
    [(-1.537, 1.294, 12, 4.558), (1.527, 0.978, -16.36, 4.402), (-0.154, -2.113, -7.8, 6.497), 0, 72],
    [(-1.597, 1.038, 17, 4.498), (1.277, 1.171, -11.625, 4.642), (0.27, -2.124, 6.889, 6.892), 0, 75],
    [(-1.748, 0.807, 12, 4.71), (1.322, 1.429, -13, 4.563), (0.24, -2.446, 5.3, 6.15), 0, 74],
]


def show(k):
    global sc
    sc = b.sc = b.reset()
    b.stage()
    for o in list(sc.objects):
        if o.type == "LIGHT":
            bpy.data.objects.remove(o, do_unlink=True)
    b.night.node_tree.nodes.get("Principled BSDF").inputs["Base Color"].default_value = (
        0.007,
        0.0085,
        0.0091,
        1,
    )
    left, right, env, yaw, angle = studies[k]
    for i, (x, y, a, W) in enumerate([left, right]):
        leaf(i, x, y, 0.053 + (0.353 if k >= 4 else 0.253) * i, a, W)
    x, y, a, W = env
    envelope(x, y, 0.811 if k >= 4 else 0.641, a, W)
    b.light("Room", (-4.88, 6.81, 8.412), 4.47, 5.13, 1424, (1.0, 0.852, 0.673), 0.225)
    b.light("Distant", (6.811, 2.46, 4.334), 1.089, 4.72, 649, (0.519, 0.733, 1), 0.684)
    b.light("Wax", (-2.15, -2.43, 6.821), 4.425, 3.37, 399, (1.0, 0.71, 0.421), -0.92)
    b.light("Counter", (1.0, 6.243, 2.8), 2.254, 2.204, 298, (0.57, 0.735, 0.985))
    b.light("Silhouette", (-5.97, 0.955, 2.165), 0.722, 1.7, 272, (1.0, 0.599, 0.306))
    b.light("Specular", (4.13, -5.047, 5.384), 0.257, 2.35, 194, (1.0, 0.821, 0.598), 0.59)
    if k >= 4:
        b.night.node_tree.nodes.get("Principled BSDF").inputs["Base Color"].default_value = (
            0.0023,
            0.0113,
            0.0168,
            1,
        )
        for o in sc.objects:
            if o.type == "LIGHT":
                o.data.energy *= {
                    "Distant": 0.675,
                    "Wax": 0.61,
                    "Counter": 0.531,
                    "Silhouette": 0.59,
                    "Room": 0.482,
                }.get(o.name, 1.0)
        b.light("Letter box", (-5.3, -3.64, 4.073), 2.68, 0.93, 548, (1, 0.657, 0.326), -0.38)
        b.light("Reflector", (6.61, 1.012, 5.631), 1.124, 4.285, 369, (0.14, 0.46, 1.0), 0.38)
        for m in bpy.data.materials:
            if m.name in ("Envelope", "Fold", "Lined paper", "Venetian wax", "Highlight"):
                node = m.node_tree.nodes.get("Principled BSDF")
                cur = node.inputs["Base Color"].default_value
                node.inputs["Base Color"].default_value = (*[z * 0.71 for z in cur[:3]], 1.0)
                node.inputs["Coat Weight"].default_value = 0.04
        for o in sc.objects:
            if o.name.startswith("Letter") and o.type == "MESH":
                p = o.data.materials[0].node_tree.nodes.get("Principled BSDF")
                p.inputs["Specular IOR Level"].default_value = 0.17
    # Match the optical centre of the desk composition.
    normal = V((0, -cos(radians(angle)), sin(radians(angle))))
    offset = V((-5.268, 0.309, 0.518))
    sc.camera.location = offset + normal * 26
    sc.camera.rotation_euler = (-normal).to_track_quat("-Z", "Y").to_euler()
    sc.camera.rotation_euler.rotate_axis("Z", radians(yaw))
    sc.camera.data.ortho_scale = 22.728
    sc.render.resolution_y = round(b.w * 9 / 16)
    sc.view_settings.exposure = -0.406 if k >= 4 else -0.116
    sc.render.filepath = str((out / f"{b.name}-{k:02d}.png").resolve())
    bpy.ops.render.render(write_still=True)


for k in range(b.start, b.end + 1):
    show(k)
