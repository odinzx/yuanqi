"""The two ties on the paper tickets. Four strands follow a transported frame.
One orthographic plate for each cord, including the turned eyelet and crimp.
Everything below is drawn procedurally in a blank Blender scene.
"""

import os
import sys
from math import cos, pi, sin

import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1 :]
w = int(args[0]) if args else 1080
samples = int(args[1]) if len(args) > 1 else 12
name = args[2] if len(args) > 2 else "cord"
os.makedirs("tmp/proof", exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
sc.render.resolution_x = w
sc.render.resolution_y = w
sc.render.resolution_percentage = 100
sc.cycles.samples = samples
sc.cycles.max_bounces = 5
sc.cycles.glossy_bounces = 4
sc.cycles.use_denoising = True
sc.render.film_transparent = True
sc.render.image_settings.file_format = "PNG"
sc.view_settings.view_transform = "AgX"
sc.view_settings.look = "AgX - Medium High Contrast"
sc.world = bpy.data.worlds.new("Warm studio")
sc.world.use_nodes = True
sc.world.node_tree.nodes["Background"].inputs[0].default_value = (0.06, 0.068, 0.073, 1)


def stock(n, rgb, metal=0.0, rough=0.45, detail=0, coat=0.07):
    m = bpy.data.materials.new(n)
    m.use_nodes = True
    p = m.node_tree.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value = (*rgb, 1)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Metallic"].default_value = metal
    p.inputs["Coat Weight"].default_value = coat
    p.inputs["Coat Roughness"].default_value = 0.23
    if detail:

        def node(n):
            return m.node_tree.nodes.new("ShaderNode" + n)

        geo = node("NewGeometry")
        n = node("TexNoise")
        n.inputs["Scale"].default_value = detail
        n.inputs["Detail"].default_value = 3.6
        m.node_tree.links.new(geo.outputs["Position"], n.inputs["Vector"])
        vals = node("MapRange")
        vals.inputs["To Min"].default_value = rough * 0.55
        vals.inputs["To Max"].default_value = rough * 1.7
        m.node_tree.links.new(n.outputs["Fac"], vals.inputs[0])
        m.node_tree.links.new(vals.outputs[0], p.inputs["Roughness"])
        b = node("Bump")
        b.inputs["Distance"].default_value = 0.00094
        b.inputs["Strength"].default_value = 0.3
        m.node_tree.links.new(n.outputs["Fac"], b.inputs["Height"])
        m.node_tree.links.new(b.outputs[0], p.inputs["Normal"])
    return m


def obj(name, data, p=(0, 0, 0)):
    o = bpy.data.objects.new(name, data)
    sc.collection.objects.link(o)
    o.location = p
    return o


def light(name, p, w, h, power, color, angle=0):
    l = bpy.data.lights.new(name, "AREA")
    l.energy = power
    l.shape = "RECTANGLE"
    l.size = w
    l.size_y = h
    l.color = color
    o = obj(name, l, p)
    o.rotation_euler = (Vector((0, 0, 0)) - o.location).to_track_quat("-Z", "Y").to_euler()
    o.rotation_euler.rotate_axis("Z", angle)
    return o


light("Tall window", (-1.44, 1.6, 2.3), 1.0, 2.28, 143, (1, 0.91, 0.763), 0.28)
light("Face", (0.44, 0.76, 2.6), 2.3, 0.38, 30, (0.84, 0.975, 1), -0.3)
light("Knife", (-2.3, 0.0, 0.14), 0.32, 2, 34, (0.83, 0.96, 1))
light("Rim", (1.65, -1.1, 1.5), 0.39, 1.21, 50, (1, 0.66, 0.354), 0.48)
light("Reflected green", (1.6, 1, 1.2), 0.53, 2.1, 30, (0.49, 0.84, 0.935), 0.28)
light("Below", (0.26, -1.43, 2.68), 0.98, 0.69, 12, (0.89, 0.78, 0.534), -0.42)
cam = bpy.data.cameras.new("Lens")
sc.camera = obj("Lens", cam, (0, 0, 5))
cam.type = "ORTHO"
cam.ortho_scale = 1.4
sc.camera.location.y = 0.525


def mesh(name, vs, fs, m, smooth=False, b=0):
    me = bpy.data.meshes.new(name)
    me.from_pydata(vs, [], fs)
    me.update()
    me.materials.append(m)
    if smooth:
        for p in me.polygons:
            p.use_smooth = True
    o = obj(name, me)
    if b:
        be = o.modifiers.new("Radiused edge", "BEVEL")
        be.width = b
        be.segments = 3
        o.modifiers.new("Machined normals", "WEIGHTED_NORMAL")
    return o


def polar(a, r, z):
    return (r * sin(a), r * cos(a), z)


turn = 2 * pi


def turner(profile, m, center=(0, 0, 0), radius=0, smooth=True, N=400, crimp=0):
    vs = []
    fs = []
    n = len(profile)
    for i in range(N):
        a = turn * i / N
        k = 1 + crimp * cos(a * 240)
        for j, (r, z) in enumerate(profile):
            vs.append((center[0] + cos(a) * r * k, center[1] + sin(a) * r * k, center[2] + z))
            u = n * i + j
            v = n * ((i + 1) % N) + j
            if j < n - 1:
                fs.append((u, v, v + 1, u + 1))
    return mesh("Turning", vs, fs, m, smooth, radius)


def ring(r, y, d, m, s=10, N=416, center=(0, 0, 0)):
    return turner(
        [(r + d * cos(turn * i / s), y + d * sin(turn * i / s)) for i in range(s + 1)],
        m,
        center,
        0,
        True,
        N,
    )


import random
import bisect
from pathlib import Path

rng = random.Random(27)

rim = stock("Burnished brass", (0.644, 0.361, 0.101), 0.865, 0.245, 128, 0.16)
rim_edge = stock("Dark brass", (0.208, 0.092, 0.029), 0.815, 0.392, 52)
hole = stock("Hole", (0.0084, 0.0062, 0.0044), 0.08, 0.81)
high = stock("Edge burnish", (0.912, 0.552, 0.235), 0.88, 0.186, 170)
pad = stock("Backing washer", (0.172, 0.082, 0.023), 0.42, 0.515, 310)
turner(
    [
        (0.098, -0.001),
        (0.098, 0),
        (0.096, 0.002),
        (0.06, 0.002),
        (0.046, -0.01),
        (0.046, -0.047),
        (0.052, -0.05),
    ],
    pad,
)
turner(
    [
        (0.0465, -0.024),
        (0.0465, 0.004),
        (0.047, 0.009),
        (0.049, 0.014),
        (0.053, 0.017),
        (0.060, 0.019),
        (0.070, 0.017),
        (0.075, 0.014),
        (0.079, 0.008),
        (0.080, 0.005),
        (0.079, 0),
    ],
    rim,
)
turner(
    [
        (0.043, -0.01),
        (0.044, 0.002),
        (0.048, 0.006),
        (0.05, 0.011),
        (0.0505, 0.014),
        (0.052, 0.017),
        (0.054, 0.018),
    ],
    rim_edge,
)
ring(0.081, 0.0035, 0.002, rim_edge, s=16)
ring(0.055, 0.0177, 0.00105, high, s=16)
ring(0.0738, 0.0151, 0.00097, high, s=14)
ring(0.083, 0, 0.0035, rim, s=12)
ring(0.094, 0.001, 0.0013, high)
ring(0.089, 0.002, 0.00057, rim_edge)
turner([(0.045, -0.047), (0.045, -0.01), (0.046, 0.002)], rim_edge)
turner([(0.0, -0.052), (0.048, -0.052)], hole)
turner(
    [(0.11, -0.035), (0.108, -0.004), (0.107, -0.0008), (0.1, 0), (0.07, -0.02)],
    stock("Kraft", (0.27, 0.124, 0.051), 0.05, 0.76, 202),
)

silks = [
    stock("Coral", (0.732, 0.04, 0.003), 0.01, 0.42, 480),
    stock("Rust", (0.545, 0.021, 0.0024), 0.002, 0.44, 470),
    stock("Scarlet", (0.79, 0.045, 0.0052), 0.013, 0.39, 560),
    stock("Warm red", (0.595, 0.02, 0.0032), 0.03, 0.421, 640),
    stock("Worn orange", (0.91, 0.168, 0.025), 0.003, 0.4, 420),
    stock("Shadow thread", (0.233, 0.006, 0.001), 0, 0.54, 527),
]
for m in silks:
    n = m.node_tree.nodes["Principled BSDF"]
    n.inputs["Sheen Weight"].default_value = 0.137
    n.inputs["Sheen Tint"].default_value = (0.88, 0.305, 0.102, 1)


def sample(pp, ds=0.0018):
    # Densify a Catmull–Rom path, then walk it by arc length.
    controls = [Vector(t) for t in pp]
    seq = [controls[0]] + controls + [controls[-1]]
    ss = []
    lengths = []
    for j in range(len(controls) - 1):
        a, b, c, d = seq[j : j + 4]
        for i in range(40):
            t = i / 40
            p = 0.5 * (
                2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t**3
            )
            lengths.append(lengths[-1] + (p - ss[-1]).length if ss else 0)
            ss.append(p)
    out = []
    N = round(lengths[-1] / ds)
    for i in range(N + 1):
        loc = lengths[-1] * i / N
        n = max(1, bisect.bisect_left(lengths, loc))
        out.append(ss[n - 1].lerp(ss[n], (loc - lengths[n - 1]) / (lengths[n] - lengths[n - 1])))
    return out, lengths[-1] / N


def axes(pts, axis=(1, 0, 0)):
    prev = Vector(axis)
    for i, p in enumerate(pts):
        unit = (pts[min(len(pts) - 1, i + 1)] - pts[max(0, i - 1)]).normalized()
        if abs(prev.dot(unit)) > 0.99:
            prev = Vector((0, 1, 0))
        first = (prev - prev.dot(unit) * unit).normalized()
        second = unit.cross(first).normalized()
        yield first, second
        prev = first


def silk(pts, r, m, sides=7):
    vs = []
    fs = []
    for i, (a, b) in enumerate(axes(pts)):
        p = pts[i]
        for j in range(sides):
            alpha = turn * j / sides
            vs.append(tuple(p + r * (a * cos(alpha) + b * sin(alpha))))
            if i:
                h = i * sides
                l = h + j
                u = h + (j + 1) % sides
                fs.append((l - sides, u - sides, u, l))
    mesh("Thread", vs, fs, m, True)


def braid(points, r=0.0187, fibers=6):
    chain, ds = sample(points)
    ns = list(axes(chain))
    silk(chain, r * 0.45, silks[1], 8)
    for j in range(4):
        trace = []
        for i, (a, b) in enumerate(ns):
            t = i * ds
            angle = -turn * t / (r * 4.55) + turn * j * 0.25
            trace.append(
                chain[i]
                + r * (0.548 + 0.026 * sin(t * 128 + j * 0.12)) * (a * cos(angle) + b * sin(angle))
            )
        silk(trace, r * 0.469, silks[j], 11)
        # visible fibers around each strand
        axes2 = list(axes(trace))
        for k in range(fibers):
            layer = []
            ph = rng.random()
            for i, (a, b) in enumerate(axes2):
                t = i * ds
                theta = turn * k / fibers + t * turn / (r * 2.57) + ph
                layer.append(
                    trace[i] + r * (0.459 + 0.018 * cos(theta * 4)) * (a * cos(theta) + b * sin(theta))
                )
            silk(layer, r * 0.062, silks[rng.choice([0, 1, 2, 3, 4, 5])], 5)
    for _ in range(35):
        length = rng.randint(12, min(len(chain) - 1, 46))
        start = rng.randint(0, len(chain) - length - 1)
        theta = rng.random() * turn
        k = rng.uniform(0.3, 0.7)
        line = []
        for n, (a, b) in enumerate(ns[start : start + length]):
            dep = 0.7 + sin(pi * n / length) * k
            line.append(chain[start + n] + r * dep * (a * cos(theta) + b * sin(theta)))
        silk(line, 0.00023, silks[rng.choice([0, 2, 4])], 4)


before = set(sc.objects)
for copy in [0, 1]:
    arch = [
        (-0.026, 0.021, -0.039),
        (-0.02, 0.105, -0.028),
        (-0.026, 0.163, -0.022),
        (-0.039, 0.218, 0.009),
        (-0.027, 0.25, 0.025),
        (-0.005, 0.267, 0.028),
        (0.024, 0.319, 0.037),
        (0.046, 0.415, 0.024),
    ]
    # long ends are tied back on themselves, in a standing loop
    if copy == 0:
        arch += [
            (0.050, 0.493, 0.016),
            (0.027, 0.565, 0.024),
            (-0.003, 0.589, 0.041),
            (-0.045, 0.582, 0.061),
            (-0.072, 0.541, 0.085),
            (-0.066, 0.477, 0.085),
        ]
    else:
        arch += [
            (0.063, 0.537, 0.043),
            (0.073, 0.639, 0.048),
            (0.052, 0.719, 0.034),
            (0.008, 0.758, 0.036),
            (-0.044, 0.767, 0.054),
            (-0.091, 0.718, 0.062),
            (-0.093, 0.659, 0.086),
            (-0.045, 0.556, 0.098),
        ]
    arch += [
        (-0.041, 0.435, 0.043),
        (-0.023, 0.35, 0.055),
        (-0.003, 0.294, 0.056),
        (0.017, 0.262, 0.043),
        (0.035, 0.225, 0.035),
        (0.038, 0.177, 0.033),
        (0.028, 0.089, 0.041),
        (0.005, 0.02, 0.038),
        (-0.003, 0.002, -0.011),
        (-0.01, 0.033, -0.035),
    ]
    braid(arch, 0.0186)
    # stopper knot
    braid(
        [
            (-0.015, 0.281, 0.067),
            (-0.048, 0.275, 0.042),
            (-0.054, 0.25, 0.022),
            (-0.034, 0.229, 0.004),
            (0.012, 0.221, 0.005),
            (0.047, 0.23, 0.026),
            (0.054, 0.255, 0.049),
            (0.034, 0.277, 0.078),
            (-0.004, 0.265, 0.089),
            (-0.044, 0.244, 0.086),
            (-0.061, 0.222, 0.064),
            (-0.044, 0.205, 0.038),
            (-0.011, 0.21, 0.02),
            (0.025, 0.247, 0.021),
            (0.036, 0.301, 0.032),
        ],
        0.0197,
    )
    braid(
        [
            (-0.005, 0.279, 0.031),
            (-0.05, 0.295, 0.041),
            (-0.061, 0.282, 0.062),
            (-0.049, 0.268, 0.09),
            (-0.009, 0.24, 0.102),
            (0.036, 0.219, 0.093),
            (0.057, 0.206, 0.056),
            (0.045, 0.195, 0.02),
            (0.008, 0.202, 0.004),
            (-0.04, 0.252, 0.009),
        ],
        0.0188,
    )
    sc.render.filepath = str(Path("tmp/proof", f"{name}-{copy}.png").resolve())
    bpy.ops.render.render(write_still=True)
    for part in set(sc.objects) - before:
        bpy.data.objects.remove(part, do_unlink=True)
