"""A circular reckoning frame. All axial parts are turned from radial profiles.
The face and each bead tray share an orthographic camera and a studio light rig.
One physical channel per order and per condition. No downloaded models.
"""

import os
import sys
from math import cos, pi, sin

import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1 :]
w = int(args[0]) if args else 1080
samples = int(args[1]) if len(args) > 1 else 12
name = args[2] if len(args) > 2 else "dial"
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


metal = stock("Patinated gold", (0.527, 0.288, 0.112), 0.9, 0.27, 65)
sun = stock("Polished brass", (0.89, 0.57, 0.243), 0.93, 0.196, 172)
under = stock("Browned brass", (0.213, 0.094, 0.031), 0.86, 0.305, 3)
rim = stock("Bezel", (0.432, 0.262, 0.129), 0.83, 0.265, 165)
ebony = stock("Ebony", (0.007, 0.016, 0.016), 0.32, 0.38, 21, 0.16)
ocean = stock("Enamel", (0.0032, 0.013, 0.0135), 0.41, 0.43, 35, 0.024)
green = stock("Lacquer", (0.007, 0.024, 0.023), 0.28, 0.5, 65, 0.034)
ink = stock("Recess", (0.002, 0.007, 0.009), 0.29, 0.46, 12, 0.016)
steel = stock("Silvered brass", (0.387, 0.38, 0.327), 0.9, 0.233)
ruby = stock("Lac", (0.55, 0.014, 0.0016), 0.38, 0.211, 37, 0.43)
nacre = stock("Jade", (0.477, 0.715, 0.604), 0.17, 0.24, 67, 0.45)
amber = stock("Honey", (0.94, 0.566, 0.16), 0.13, 0.21, 40, 0.59)
bone = stock("Ivory", (0.914, 0.76, 0.485), 0.14, 0.24, 36, 0.4)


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
cam.ortho_scale = 2.18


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


def band(inner, outer, z, dep, m, b=0.001):
    return turner([(outer, z - dep), (outer, z), (inner, z), (inner, z - dep)], m, radius=b, smooth=False)


def ticks(count, r0, r1, hw, z0, z1, m, indices=None, offset=0, b=0):
    vs = []
    fs = []
    for i in range(count) if indices is None else indices:
        a = (i + offset) * turn / count
        start = len(vs)
        for z in [z0, z1]:
            for r, x in [(r0, -hw), (r0, hw), (r1, hw), (r1, -hw)]:
                vs.append((r * sin(a) + x * cos(a), r * cos(a) - x * sin(a), z))
        for face in [(0, 3, 2, 1), (4, 5, 6, 7), (1, 2, 6, 5), (0, 4, 7, 3), (2, 3, 7, 6), (0, 1, 5, 4)]:
            fs.append(tuple(start + i for i in face))
    return mesh("Ticks", vs, fs, m, False, b)


def stems(count, r0, r1, z, d, m):
    vs = []
    fs = []
    for i in range(count):
        a = i * turn / count
        start = len(vs)
        for r in [r0, r1]:
            for j in range(12):
                x = d * cos(turn * j / 12)
                vs.append((r * sin(a) + x * cos(a), r * cos(a) - x * sin(a), z + d * sin(turn * j / 12)))
        for j in range(12):
            fs.append(tuple(start + n for n in (j, 12 + j, 12 + (j + 1) % 12, (j + 1) % 12)))
    return mesh("Axes", vs, fs, m, True)


def head(r, a, z, d, m, slot=False):
    ctr = polar(a, r, z)
    turner(
        [(d, -0.007), (d, 0), (0.92 * d, 0.23 * d), (0.47 * d, 0.36 * d), (0.001 * d, 0.40 * d)],
        m,
        ctr,
        N=36,
    )
    if slot:
        ring(0.76 * d, 0.175 * d, 0.044 * d, under, N=28, center=ctr)
        t = ticks(1, -0.61 * d, 0.61 * d, 0.091 * d, 0.33 * d, 0.425 * d, ink)
        t.location = ctr
        t.rotation_euler.z = a * 1.31 + pi * 0.27


def face():
    turner(
        [
            (1, -0.078),
            (1.006, -0.027),
            (1.005, 0.018),
            (0.988, 0.035),
            (0.97, 0.038),
            (0.94, 0.017),
            (0.92, -0.046),
        ],
        under,
        N=1680,
        crimp=0.0013,
    )
    band(0.919, 0.998, 0.030, 0.026, metal, 0.0031)
    ring(0.984, 0.034, 0.0143, metal, 14)
    ring(0.972, 0.046, 0.0034, sun)
    ring(0.913, 0.034, 0.0074, under)
    ring(0.925, 0.043, 0.009, sun, 15)
    band(0.94, 0.968, 0.042, 0.026, ebony, 0.0022)
    ticks(240, 0.941, 0.967, 0.0024, 0.039, 0.047, rim, b=0.0007)
    ticks(24, 0.940, 0.968, 0.0044, 0.04, 0.051, sun, b=0.0011)
    band(0.827, 0.922, 0.025, 0.056, ocean, 0.003)
    for r in (0.836, 0.902):
        ring(r, 0.026, 0.0018, metal)
    ticks(24 * 6, 0.904, 0.917, 0.00128, 0.025, 0.028, metal)
    ticks(24, 0.901, 0.921, 0.00265, 0.024, 0.031, sun)
    # Flush mount over two enamel channels.
    band(0.62, 0.836, -0.006, 0.065, ink)
    band(0.412, 0.63, -0.006, 0.068, green)
    for r in (0.418, 0.624, 0.838):
        ring(r, 0.024, 0.007, metal)
        ring(r - 0.008, 0.017, 0.0017, sun)
        ring(r + 0.008, 0.017, 0.0019, under)
        band(r - 0.012, r + 0.012, 0.019, 0.063, under)
    for r in [0.49, 0.511, 0.536, 0.55, 0.692, 0.715, 0.74, 0.768]:
        ring(r, -0.005, 0.00053, under, 6)
    for r in [0.621, 0.633]:
        ring(r, 0.033, 0.0018, sun, 8)
    for r in [0.403, 0.415]:
        ring(r, 0.018, 0.004, metal)
    ticks(24, 0.431, 0.822, 0.00145, -0.009, -0.003, under, offset=0.5)
    for r in (0.423, 0.623, 0.831):
        for i in range(24):
            head(r, i * turn / 24, 0.029, 0.0061, sun)
    for i in range(8):
        a = (i + 0.5) * turn / 8
        head(0.952, a, 0.052, 0.0102, steel, True)
    stems(24, 0.426, 0.826, 0.017, 0.0030, sun)
    for lo, hi in [(0.43, 0.441), (0.603, 0.616), (0.636, 0.648), (0.816, 0.831)]:
        stems(24, lo, hi, 0.017, 0.0052, metal)
    for r in [0.461, 0.58, 0.672, 0.793]:
        ticks(24, r - 0.003, r + 0.003, 0.0086, -0.009, -0.001, metal, b=0.0009)
    band(0.002, 0.411, 0.012, 0.058, ocean, 0.0017)
    ring(0.391, 0.015, 0.0026, sun, 8)
    ring(0.378, 0.015, 0.001, under, 8)
    ticks(144, 0.383, 0.39, 0.001, 0.011, 0.017, metal)
    ticks(24, 0.376, 0.39, 0.002, 0.012, 0.021, sun)
    for i in range(8):
        a = (i + 0.5) * turn / 8
        head(0.402, a, 0.03, 0.0074, steel, True)
    sc.render.filepath = os.path.abspath("tmp/proof/" + name + ".png")
    bpy.ops.render.render(write_still=True)


def tray():
    for ob in list(sc.objects):
        if ob.type == "MESH":
            bpy.data.objects.remove(ob, do_unlink=True)
    cam.ortho_scale = 4.2
    sc.render.resolution_x = 1620
    sc.render.resolution_y = 648
    sc.cycles.samples = max(9, samples // 2)
    for i, material in enumerate([ruby, nacre, bone, amber, ink]):
        x = (i - 2) * 0.84
        for j in range(2):
            ctr = (x, 0.42 - j * 0.84, 0)
            S = 0.94 if j else 1
            turner(
                [
                    (0.32 * S, -0.07),
                    (0.34 * S, 0.013),
                    (0.306 * S, 0.081),
                    (0.235 * S, 0.158),
                    (0.15 * S, 0.182),
                    (0.094 * S, 0.19),
                    (0.006, 0.19),
                ],
                material,
                ctr,
                N=96,
            )
            ring(0.309 * S, 0.044, 0.024, metal, center=ctr, N=112)
            ring(0.327 * S, -0.009, 0.025, sun, center=ctr, N=112)
            ring(0.192 * S, 0.169, 0.008, sun, center=ctr, N=96)
            if j:
                ring(0.105 * S, 0.183, 0.013, ebony, center=ctr, N=96)
            turner(
                [(0.082 * S, 0.166), (0.074 * S, 0.206), (0.052 * S, 0.223), (0.003, 0.236)],
                sun,
                ctr,
                N=48,
            )
    sc.render.filepath = os.path.abspath("tmp/proof/" + name + "-beads.png")
    bpy.ops.render.render(write_still=True)


face()
tray()
