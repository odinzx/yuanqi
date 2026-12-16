"""05:00. A desk instrument made from profiles, a pierced dial, and laid silk.
Run bellfont.py first. Blender --python studio/bell.py -- 900 8 prototype 0 [end]
At frame 0 the receiver rests. At 32 the listener has lifted it.
"""

import bisect
import math
import sys
from math import atan, cos, pi, radians, sin
from pathlib import Path

import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1 :]
w = int(args[0]) if args else 800
sampling = int(args[1]) if len(args) > 1 else 8
name = args[2] if len(args) > 2 else "still"
start = int(args[3]) if len(args) > 3 else 0
end = int(args[4]) if len(args) > 4 else start
tick = 2 * pi
V = Vector
path = Path("tmp/hotel")


def sat(v):
    return min(1, max(0, v))


def smooth(t):
    return t * t * (3 - 2 * t)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.samples = sampling
    sc.cycles.seed = 93
    sc.cycles.max_bounces = 6
    sc.cycles.glossy_bounces = 4
    sc.cycles.use_denoising = True
    sc.render.resolution_x = w
    sc.render.resolution_y = int(w * 0.92 + 0.5)
    sc.render.resolution_percentage = 100
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_mode = "RGB"
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Medium High Contrast"
    sc.world = bpy.data.worlds.new("Pre-dawn")
    sc.world.use_nodes = True
    sc.world.node_tree.nodes["Background"].inputs[0].default_value = (0.028, 0.048, 0.071, 1)
    return sc


sc = reset()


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
        b.inputs["Distance"].default_value = 0.00048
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


def finish(o, m, parent, b=0, sm=False):
    o.parent = parent
    if m:
        o.data.materials.append(m)
    if sm:
        for f in o.data.polygons:
            f.use_smooth = True
    if b:
        e = o.modifiers.new("Lapped edge", "BEVEL")
        e.width = b
        e.segments = 4
        e.limit_method = "ANGLE"
        e.harden_normals = True
        k = o.modifiers.new("Enamel highlights", "WEIGHTED_NORMAL")
        k.keep_sharp = True
    return o


def shell(label, vs, faces, m, parent=None, b=0, sm=False):
    mesh = bpy.data.meshes.new(label)
    mesh.from_pydata(vs, [], faces)
    mesh.update()
    return finish(obj(label, mesh), m, parent, b, sm)


def weave(name, rings, m, parent=None, b=0, sm=True, close=False):
    n = len(rings[0])
    faces = []
    for j in range(len(rings) if close else len(rings) - 1):
        a = j * n
        c = ((j + 1) % len(rings)) * n
        for i in range(n):
            k = (i + 1) % n
            faces.append((a + i, a + k, c + k, c + i))
    if not close:
        faces.append(tuple(reversed(range(n))))
        faces.append(tuple(range(c, c + n)))
    return shell(name, [p for r in rings for p in r], faces, m, parent, b, sm)


def lathe(name, profile, m, parent=None, n=112, b=0, closed=False):
    return weave(
        name,
        [[(r * cos(i * tick / n), r * sin(i * tick / n), z) for i in range(n)] for r, z in profile],
        m,
        parent,
        b,
        True,
        closed,
    )


def axle(parent, p=(0, 0, 0), angle=(0, 0, 0)):
    a = obj("Axis", None, p)
    a.rotation_euler = angle
    a.parent = parent
    return a


def ring(parent, r, z, h, t, m, b=0.003):
    return lathe(
        "Machined ring", [(r, z), (r, z + h), (r - t, z + h), (r - t, z)], m, parent, 150, b, True
    )


def disc(parent, r, z, h, m, b=0.002, x=0, y=0):
    o = lathe("Disc", [(r, z), (r, z + h)], m, parent, 128, b)
    o.location = (x, y, 0)
    return o


def pip(parent, x, y, z, r, m):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=28, ring_count=16, radius=r, location=(x, y, z))
    return finish(bpy.context.object, m, parent, 0, True)


def box(parent, p, d, m, b=0.02, yaw=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=p)
    a = bpy.context.object
    a.dimensions = d
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    a.rotation_euler[2] = yaw
    return finish(a, m, parent, b, False)


def line(name, pts, r, m, parent=None, closed=False, bez=False, res=3):
    c = bpy.data.curves.new(name, "CURVE")
    c.dimensions = "3D"
    c.resolution_u = 16
    c.bevel_depth = r
    c.bevel_resolution = res
    c.use_fill_caps = True
    s = c.splines.new("BEZIER" if bez else "POLY")
    if bez:
        s.bezier_points.add(len(pts) - 1)
        for p, v in zip(s.bezier_points, pts):
            p.co = v
            p.handle_left_type = "AUTO"
            p.handle_right_type = "AUTO"
    else:
        s.points.add(len(pts) - 1)
        for p, v in zip(s.points, pts):
            p.co = (*v, 1)
    s.use_cyclic_u = closed
    o = obj(name, c)
    o.parent = parent
    c.materials.append(m)
    return o


def lettering(parent, word, p, size, m, font, rot=0, tracking=1):
    c = bpy.data.curves.new("Engraved", "FONT")
    c.body = word
    c.font = font
    c.align_x = "CENTER"
    c.align_y = "CENTER"
    c.size = size
    c.extrude = 0.00049
    c.bevel_depth = 0.00016
    c.bevel_resolution = 2
    c.space_character = tracking
    c.materials.append(m)
    o = obj(word, c, p)
    o.rotation_euler.z = rot
    o.parent = parent
    return o


def stage():
    global \
        ivory, \
        oldgold, \
        gold, \
        shadow, \
        ebony, \
        bronze, \
        vermilion, \
        red, \
        linen, \
        paper, \
        clockfont, \
        dialfont, \
        blue, \
        night, \
        coat, \
        flame
    ivory = stock("Glazed ivory", (0.87, 0.692, 0.424), 0.02, 0.232, 74, 0.38)
    linen = stock("Bone", (0.899, 0.791, 0.573), 0, 0.279, 113, 0.39)
    oldgold = stock("Old brass", (0.54, 0.314, 0.099), 0.881, 0.21, 72, 0.17)
    gold = stock("Guilloche brass", (0.85, 0.48, 0.143), 0.868, 0.231, 113, 0.22)
    bronze = stock("Antiqued", (0.19, 0.073, 0.027), 0.85, 0.26, 102, 0.16)
    ebony = stock("Black enamel", (0.011, 0.019, 0.018), 0.1, 0.265, 74, 0.44)
    shadow = stock("Felt black", (0.003, 0.006, 0.004), 0, 0.63, 95)
    paper = stock("Ticket", (0.773, 0.622, 0.403), 0, 0.55, 124)
    blue = stock("Petrol", (0.009, 0.042, 0.048), 0.1, 0.223, 42, 0.25)
    vermilion = stock("Cinnabar", (0.72, 0.044, 0.009), 0, 0.438, 97, 0.09)
    red = stock("Garnet", (0.26, 0.011, 0.004), 0, 0.385, 154, 0.09)
    flame = stock("Silk highlight", (0.842, 0.087, 0.008), 0, 0.36, 143, 0.17)
    night = stock("Table", (0.004, 0.018, 0.034), 0.007, 0.79, 42, 0.018)
    coat = stock("Graphite", (0.038, 0.055, 0.061), 0.53, 0.275, 146)
    clockfont = bpy.data.fonts.load(str((path / "ink.ttf").resolve()))
    dialfont = bpy.data.fonts.load(str((path / "dial.ttf").resolve()))
    cam = bpy.data.cameras.new("Portrait")
    sc.camera = obj("Portrait", cam, (3.06, -9.86, 9.115))
    cam.type = "ORTHO"
    cam.ortho_scale = 6.76
    sc.camera.rotation_euler = (
        (V((-0.253, -0.01, 1.297)) - sc.camera.location).to_track_quat("-Z", "Y").to_euler()
    )
    light("Night window", (1.22, 3.9, 4.8), 2.63, 2.54, 115, (0.23, 0.41, 1), 0.4)
    light("Lamp", (-4.88, -2.26, 4.3), 1.45, 2.34, 167, (1, 0.587, 0.27), 0.6)
    light("Scrawl", (-2.2, 2.81, 3.55), 0.35, 2.1, 106, (1, 0.635, 0.285), 0.3)
    light("Horizon", (5.1, 1.7, 1.75), 0.31, 5.08, 136, (0.33, 0.68, 1), 0.48)
    light("Near", (1.1, -5.15, 4.8), 3.5, 1.84, 42, (0.59, 0.72, 1), -0.32)
    light("Filament", (-5.12, 1.1, 1.30), 0.14, 3.75, 68, (1, 0.53, 0.18), -0.12)
    light("Dawn", (-5.9, -2.56, 3.3), 0.81, 2.09, 392, (1, 0.711, 0.33), 0.15)
    light("Warm ceiling", (-4.1, 5.8, 3.6), 1.08, 2.86, 169, (1, 0.802, 0.431), 0.12)
    light("Watchlight", (1.45, 1.95, 5.3), 0.41, 4.3, 120, (0.83, 0.938, 1), -0.45)
    box(None, (0, 0, -0.082), (50, 50, 0.16), night, 0.003)


def square(rx, ry, curve, z, mid, k=0):
    pts = []
    for j in range(4):
        t = j * tick / 4
        xc = (rx - curve) * (1 if j in (3, 0) else -1)
        yc = (ry - curve) * (1 if j < 2 else -1) + mid
        for i in range(15):
            a = t + i * tick / 56
            x = xc + curve * cos(a)
            y = yc + curve * sin(a)
            pts.append((x, y, z + y * k))
    return pts


slope = 0.53


def case(lift):
    base = (1.49, 1.614, 0.427)
    for y in (-1.195, 1.242):
        for x in (-0.985, 0.985):
            disc(None, 0.24, 0.003, 0.095, shadow, 0.018, x, y)

    def lip(s):
        return [square(base[0] - d, base[1] - d, base[2] - d, z, 0) for d, z in s]

    weave(
        "Pedestal",
        lip([(0.086, 0.037), (0.024, 0.051), (0.002, 0.076), (0, 0.106), (0.018, 0.139)]),
        ebony,
    )
    weave("Bead", lip([(0.015, 0.134), (0.014, 0.149), (0.034, 0.157)]), gold)
    weave(
        "Skirt", lip([(0.051, 0.15), (0.029, 0.155), (0.009, 0.18), (0.012, 0.21), (0.04, 0.224)]), ivory
    )
    weave("Shadow line", lip([(0.069, 0.22), (0.069, 0.236), (0.128, 0.238)]), bronze)
    trays = lip([(0.064, 0.231), (0.03, 0.238), (0.024, 0.25), (0.028, 0.267), (0.041, 0.294)])
    for d, z, sh in [
        (0.061, 0.495, 0.11),
        (0.096, 0.775, 0.288),
        (0.131, 1.17, 0.5),
        (0.154, 1.234, slope),
        (0.175, 1.25, slope),
        (0.21, 1.268, slope),
        (0.266, 1.275, slope),
        (0.39, 1.277, slope),
    ]:
        trays.append(square(1.49 - d, 1.612 - d * 0.54, 0.399 - d * 0.58, z, 0, sh))
    weave("Ivory desk", trays, ivory)
    # A shallow step at the cradle.
    weave(
        "Rise",
        [
            square(1.147 - a, 0.523 - a, 0.255 - a, z, 0.902)
            for a, z in [(0, 1.405), (0.02, 1.77), (0.046, 1.895), (0.07, 1.929), (0.131, 1.941)]
        ],
        ivory,
    )
    for x in [-0.915, 0.915]:
        for y in [0.56, 1.11]:
            hand = axle(None, (x, y, 1.85))
            skew = 0.083 if y > 1 else -0.083
            weave(
                "Ear",
                [
                    square(w, h, min(w, h) * 0.91, z, dy)
                    for w, h, z, dy in [
                        (0.14, 0.105, 0.024, 0),
                        (0.142, 0.111, 0.118, 0),
                        (0.121, 0.107, 0.239, skew * 0.84),
                        (0.096, 0.093, 0.361, skew),
                        (0.085, 0.079, 0.384, skew),
                        (0.05, 0.045, 0.396, skew),
                    ]
                ],
                linen,
                hand,
            )
            disc(hand, 0.079, 0.338, 0.054, oldgold, 0.01, 0, skew)
        disc(None, 0.104, 1.919, 0.036, ebony, 0.005, x, 0.836)
        disc(None, 0.078, 1.936, 0.078 + lift * 0.083, oldgold, 0.005, x, 0.836)
    # The instrument's registration plate.
    face = axle(None, (0, -1.601, 0.319), (pi * 0.5, 0, 0))
    box(face, (0, 0, 0.003), (0.89, 0.137, 0.023), oldgold, 0.008)
    box(face, (0, 0, 0.018), (0.77, 0.107, 0.013), blue, 0.004)
    lettering(face, "NO.  0 5 0 8", (0, -0.003, 0.027), 0.088, linen, clockfont)
    for side in [-1, 1]:
        pip(face, 0.413 * side, 0, 0.015, 0.014, gold)


def dial():
    d = axle(None, (0, -0.54, 1.277 - 0.54 * slope), (atan(slope), 0, 0))
    disc(d, 1.023, -0.136, 0.156, bronze, 0.013)
    lathe(
        "Slope",
        [(1.052, 0.018), (1.041, 0.04), (1.009, 0.066), (0.974, 0.078), (0.95, 0.082)],
        ivory,
        d,
        b=0.005,
    )
    ring(d, 1.004, 0.064, 0.018, 0.023, gold, 0.004)
    disc(d, 0.971, 0.079, 0.04, ebony, 0.009)
    disc(d, 0.943, 0.112, 0.017, paper)
    ring(d, 0.945, 0.126, 0.006, 0.008, oldgold)
    disc(d, 0.789, 0.127, 0.013, ebony)
    ring(d, 0.97, 0.11, 0.08, 0.181, blue, 0.006)
    ring(d, 0.953, 0.189, 0.015, 0.153, paper, 0.0025)
    ring(d, 0.961, 0.198, 0.011, 0.011, gold, 0.002)
    ring(d, 0.802, 0.198, 0.009, 0.008, oldgold, 0.002)
    angles = [radians(40 + 29.5 * i) for i in range(10)]
    for i, a in enumerate(angles):
        x = cos(a)
        y = sin(a)
        lettering(
            d,
            str((i + 1) % 10),
            (0.874 * x, 0.874 * y + (0.016 if i in (2, 3, 4, 6, 8) else -0.005), 0.205),
            0.188,
            ebony if i < 9 else vermilion,
            dialfont,
        )
        disc(d, 0.123, 0.139, 0.009, ivory, 0.004, 0.582 * x, 0.582 * y)
        ring(axle(d, (0.582 * x, 0.582 * y, 0.149)), 0.092, 0, 0.003, 0.006, oldgold, 0.0005)
        pip(d, 0.743 * x, 0.743 * y, 0.143, 0.008, oldgold)
    disc(d, 0.48, 0.125, 0.069, ebony, 0.01)
    ring(d, 0.798, 0.142, 0.051, 0.066, oldgold, 0.006)
    # Cut ten finger holes into a solid brass plate.
    bpy.ops.mesh.primitive_cylinder_add(vertices=192, radius=0.763, depth=0.056, location=(0, 0, 0.204))
    work = bpy.context.object
    work.parent = d
    work.name = "Finger wheel"
    work.data.materials.append(gold)
    for a in angles:
        bpy.ops.mesh.primitive_cylinder_add(
            vertices=52, radius=0.127, depth=0.32, location=(0.582 * cos(a), 0.582 * sin(a), 0.203)
        )
        cutter = bpy.context.object
        cutter.parent = d
        mod = work.modifiers.new("Finger hole", "BOOLEAN")
        mod.operation = "DIFFERENCE"
        mod.solver = "EXACT"
        mod.object = cutter
        bpy.context.view_layer.objects.active = work
        bpy.ops.object.modifier_apply(modifier=mod.name)
        bpy.data.objects.remove(cutter, do_unlink=True)
    finish(work, None, d, 0.009, True)
    for a in angles:
        x = cos(a)
        y = sin(a)
        well = axle(d, (0.582 * x, 0.582 * y, 0))
        ring(well, 0.137, 0.231, 0.0018, 0.0038, bronze, 0.00021)
    for r in (0.726, 0.732, 0.435, 0.429):
        ring(d, r, 0.231, 0.002, 0.0023, bronze, 0.00021)
    ring(d, 0.406, 0.228, 0.026, 0.017, bronze)
    ring(d, 0.397, 0.25, 0.013, 0.03, gold, 0.003)
    disc(d, 0.376, 0.243, 0.018, blue, 0.005)
    ring(d, 0.333, 0.259, 0.006, 0.0037, oldgold, 0.00052)
    lettering(d, "508", (0, -0.003, 0.262), 0.263, linen, dialfont, tracking=1.055)
    lettering(d, "HOTEL", (0, -0.174, 0.263), 0.058, linen, clockfont, tracking=1.36)
    line(
        "Imprint",
        [
            (0.096 * sin(a * tick / 120), 0.173 + 0.043 * sin(2 * a * tick / 120), 0.265)
            for a in range(120)
        ],
        0.0064,
        gold,
        d,
        True,
    )
    for side in [-1, 1]:
        for z in [0.11, -0.118]:
            line("Stroke", [(side * x, z, 0.264) for x in [0.107, 0.257]], 0.002, gold, d)
    # The finger stop in the gap between 0 and 1, with a fluted retaining screw.
    clamp = axle(d, (0, 0, 0), (0, 0, -0.155))
    box(clamp, (0.936, 0, 0.187), (0.196, 0.167, 0.25), oldgold, 0.035)
    box(clamp, (0.785, 0, 0.303), (0.423, 0.124, 0.051), gold, 0.019)
    disc(clamp, 0.051, 0.312, 0.033, ebony, 0.007, 0.921, 0)
    disc(clamp, 0.041, 0.343, 0.013, oldgold, 0.006, 0.921, 0)
    box(clamp, (0.921, 0, 0.356), (0.08, 0.009, 0.004), bronze, 0.001, 0.47)
    for i in range(4):
        box(clamp, (0.634 + 0.029 * i, 0, 0.332), (0.009, 0.094, 0.004), bronze, 0.002)
    return d


def handset(u):
    a = V((0, 0.834, 2.168))
    travel = smooth(u)
    rise = 1 - (1 - travel) ** 1.64
    root = axle(
        None,
        a + V((-0.095 * travel, -0.089 * travel, 1.426 * rise)),
        (-1.104 * travel, 0.255 * smooth(travel), 0.523 * smooth(travel)),
    )
    rings = []
    for j in range(73):
        t = j / 36 - 1
        y = 0.194 + 0.071 * abs(t) ** 1.8
        z = 0.152 + 0.081 * abs(t) ** 3.15
        mid = 0.067 - 0.193 * t * t

        def sign(q):
            return math.copysign(abs(q) ** 0.75, q)

        rings.append(
            [
                (t * 1.553, y * sign(cos(i * tick / 56)), z * sign(sin(i * tick / 56)) + mid)
                for i in range(56)
            ]
        )
    weave("Bridge", rings, linen, root)
    for n in (-1, 1):
        for j in [0, 0.041]:
            p = n * (1.085 + j)
            t = p / 1.553
            pts = [
                (
                    p,
                    0.002 + (0.197 + 0.071 * abs(t) ** 1.8) * sign(cos(i * tick / 68)),
                    0.067 - 0.193 * t * t + (0.156 + 0.081 * abs(t) ** 3.15) * sign(sin(i * tick / 68)),
                )
                for i in range(68)
            ]
            line("Binding", pts, 0.011 if j else 0.0064, gold, root, True)

    # twin sound boxes. Bottom openings face inwards a little.
    for s in [-1, 1]:
        t = axle(root, (s * 1.613, 0, -0.048), (0, s * 0.26, 0))
        rad = 1.018 if s == -1 else 1

        def spun(n, K, m, b=0, rad=rad, t=t):
            return lathe(n, [(r * rad, z) for r, z in K], m, t, n=150, b=b)

        spun(
            "Receiver",
            [
                (0.064, -0.407),
                (0.332, -0.389),
                (0.45, -0.341),
                (0.505, -0.239),
                (0.51, -0.207),
                (0.505, -0.171),
                (0.48, -0.131),
                (0.456, -0.052),
                (0.427, 0.043),
                (0.397, 0.11),
                (0.366, 0.148),
                (0.327, 0.174),
                (0.272, 0.198),
                (0.189, 0.228),
                (0.078, 0.246),
                (0.012, 0.251),
            ],
            linen,
        )
        spun("Thread", [(0.487, -0.31), (0.527, -0.305), (0.526, -0.264), (0.51, -0.25)], bronze, 0.006)
        spun("Ferrule", [(0.518, -0.309), (0.539, -0.294), (0.54, -0.267), (0.514, -0.248)], gold, 0.006)
        spun(
            "Crown",
            [
                (0.325, -0.531),
                (0.399, -0.514),
                (0.46, -0.49),
                (0.514, -0.439),
                (0.549, -0.39),
                (0.558, -0.33),
                (0.551, -0.314),
                (0.511, -0.304),
            ],
            ivory,
        )
        for z, r in [(-0.364, 0.557), (-0.385, 0.551), (-0.337, 0.56)]:
            ring(t, r, z, 0.007, 0.011, oldgold, 0.002)
        disc(t, 0.323, -0.539, 0.02, shadow, 0.003)
        for index, r in enumerate([0.07, 0.13, 0.19, 0.25, 0.306]):
            ring(t, r, -0.546, 0.012, 0.012, oldgold, 0.001)
        for j in range(8):
            box(t, (0, 0, -0.545), (0.01, 0.65, 0.013), oldgold, 0.003, j * pi / 8)
    jack = axle(root, (-1.96, 0, -0.14), (0, -pi / 2, 0))
    lathe(
        "Tail",
        [(0.098, 0), (0.126, 0.075), (0.116, 0.178), (0.089, 0.226), (0.091, 0.264)],
        oldgold,
        jack,
        b=0.009,
    )
    for j in range(4):
        ring(jack, 0.088 - j * 0.006, 0.24 + 0.028 * j, 0.021, 0.022, blue, 0.002)
    p = V((-2.29, 0, -0.14))
    p.rotate(root.rotation_euler)
    tangent = V((-0.346, 0, 0))
    tangent.rotate(root.rotation_euler)
    return p + root.location, tangent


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
        loc = lengths[-1] * (i / N)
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


def cord(origin, u):
    B, T = origin
    t = smooth(u)
    paths = [
        B,
        B + T,
        V((-2.815, -0.015 - 0.86 * t, 1.76 + 0.98 * t)),
        V((-2.849, -1.182 - 0.19 * t, 0.49 + 0.31 * t)),
        V((-2.463, -1.843, 0.103 + 0.069 * t)),
        V((-1.858, -2.118, 0.064)),
        V((-0.502, -2.422, 0.064)),
        V((0.52, -2.714, 0.064)),
        V((1.291, -2.691, 0.064)),
        V((1.607, -2.464, 0.064)),
        V((1.28, -2.155, 0.064)),
        V((0.387, -2.06, 0.064)),
        V((-1.015, -2.043, 0.071)),
        V((-1.694, -2.175, 0.239)),
        V((-2.106, -1.422, 0.062)),
        V((-2.123, -0.696, 0.062)),
        V((-1.351, 0.242, 0.069)),
    ]

    # Conserve the cord length. The bight nearest to the camera slides on the table.
    def adjust(k):
        part = list(paths)
        for j, a in [(6, 0.12), (7, 0.72), (8, 0.92), (9, 1), (10, 0.91), (11, 0.61), (12, 0.035)]:
            part[j] = part[j] - V((a * k, 0, 0))
        return part

    pts, ds = sample(paths, 0.05)
    total = ds * (len(pts) - 1)
    lo, hi = -0.5, 1.7
    for _ in range(14):
        k = (lo + hi) / 2
        pts, ds = sample(adjust(k), 0.046)
        if (len(pts) - 1) * ds > 14.85:
            lo = k
        else:
            hi = k
    pts, ds = sample(adjust(k), 0.014)
    for p in pts:
        p.z = max(0.061, p.z)
    gap = min((pts[i] - pts[j]).length for i in range(0, len(pts), 3) for j in range(i + 18, len(pts), 3))
    print("CORDFIT", round(u, 4), total, (len(pts) - 1) * ds, k, round(gap, 5))
    if w < 64:
        return
    assert gap > 0.118
    axes2 = list(axes(pts, (0, 1, 0)))
    line("Core", pts, 0.034, red, res=1)
    for j, m in enumerate([vermilion, flame, vermilion, red]):
        strand = []
        for i, (a, b) in enumerate(axes2):
            theta = tick * (i * ds / 0.246 + j * 0.25)
            strand.append(tuple(pts[i] + 0.031 * (a * cos(theta) + b * sin(theta))))
        line("Wrap", strand, 0.029, m, res=2)


def still(frame):
    u = frame / 32
    stage()
    if w >= 64:
        case(smooth(sat(u * 4.7)))
        dial()
    cord(handset(u), u)
    if name == "felt":
        # Extend the real desk under responsive text. Projection at the centre
        # agrees exactly with the smaller plates, including phone shadows.
        cam = sc.camera
        cam.location += cam.rotation_euler.to_matrix() @ V((-0.65 * cam.data.ortho_scale, 0, 0))
        cam.data.ortho_scale *= 3.6
        sc.render.resolution_x = round(w * 3.6)
        sc.render.resolution_y = round(w * 0.92 * 3.40)

    sc.render.filepath = str((path / f"{name}-{frame:02d}.png").resolve())
    if w >= 64:
        bpy.ops.render.render(write_still=True)


def parts(frame):
    stage()
    for o in list(sc.objects):
        if o.type == "MESH":
            bpy.data.objects.remove(o, do_unlink=True)
    sc.render.film_transparent = True
    sc.render.image_settings.color_mode = "RGBA"
    sc.render.resolution_y = w
    cam = sc.camera
    cam.location = (0, 0, 5)
    cam.rotation_euler = (0, 0, 0)
    cam.data.ortho_scale = 2.14
    light("Reflection", (-0.742, 0.86, 2.5), 1.8, 0.303, 71, (0.76, 0.85, 1), 0.61)
    light("Glimmer", (0.81, -0.78, 2.05), 0.41, 0.19, 34, (1, 0.731, 0.42), 0.49)
    if frame < 2:
        disc(None, 1, 0, 0.077, shadow, 0.024)
        ring(None, 0.943, 0.057, 0.109, 0.246, bronze, 0.025)
        ring(None, 0.892, 0.114, 0.13, 0.162, gold, 0.029)
        ring(None, 0.852, 0.239, 0.03, 0.023, oldgold, 0.006)
        ring(None, 0.786, 0.239, 0.036, 0.073, bronze, 0.009)
        ring(None, 0.704, 0.188, 0.103, 0.1, gold, 0.008)
        disc(None, 0.7, 0.162, 0.115, ebony, 0.016)
        jewel = stock(
            "Bell glass",
            (0.976, 0.387, 0.058) if frame else (0.008, 0.024, 0.027),
            0.025,
            0.162,
            41,
            0.42,
        )
        p = jewel.node_tree.nodes.get("Principled BSDF")
        p.inputs["Transmission Weight"].default_value = 0.41 if frame else 0.033
        p.inputs["Emission Color"].default_value = (1, 0.282, 0.021, 1)
        p.inputs["Emission Strength"].default_value = 1.21 if frame else 0
        lathe(
            "Dome",
            [
                (0.628, 0.262),
                (0.592, 0.399),
                (0.505, 0.47),
                (0.376, 0.538),
                (0.232, 0.577),
                (0.017, 0.595),
            ],
            jewel,
        )
        for i in range(44):
            a = tick * i / 44
            pip(None, 0.799 * cos(a), 0.799 * sin(a), 0.244, 0.02, bronze)
        if frame:
            hot = stock("Hot glass", (1, 0.751, 0.34))
            p = hot.node_tree.nodes.get("Principled BSDF")
            p.inputs["Emission Color"].default_value = (1, 0.436, 0.158, 1)
            p.inputs["Emission Strength"].default_value = 16
            bulb = pip(None, 0, 0, 0.421, 0.366, hot)
            bulb.scale = (1, 1, 0.4)
    elif frame in (2, 3):
        cam.data.ortho_scale = 3.41
        disc(None, 0.935, 0, 0.109, ebony, 0.062)
        for i in range(3):
            ring(None, 0.871 - 0.046 * i, 0.117 + i * 0.029, 0.067, 0.069, oldgold, 0.011)
        bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=0.755, depth=0.325, location=(0, 0, 0.25))
        finish(bpy.context.object, gold, None, 0.05)
        ring(None, 0.585, 0.407, 0.055, 0.179, bronze, 0.011)
        ring(None, 0.56, 0.448, 0.068, 0.15, oldgold, 0.015)
        ring(None, 0.53, 0.483, 0.045, 0.074, gold, 0.009)
        disc(None, 0.449, 0.414, 0.066, shadow)
        pip(None, 0, 0, 0.368, 0.373, coat)
        shaft = axle(None, (0, 0, 0.405), (0, radians(47 * (1 if frame == 3 else -1)), 0))
        lathe(
            "Bat", [(0.215, 0.09), (0.155, 0.31), (0.151, 1.06), (0.202, 1.19)], oldgold, shaft, b=0.012
        )
        lathe(
            "Toggle",
            [
                (0.173, 0.852),
                (0.229, 0.877),
                (0.269, 0.945),
                (0.293, 1.291),
                (0.296, 1.539),
                (0.251, 1.655),
                (0.155, 1.711),
                (0.016, 1.737),
            ],
            linen,
            shaft,
            b=0.018,
        )
        for z in [0.958, 1.014]:
            ring(shaft, 0.282, z, 0.028, 0.053, gold, 0.007)
    elif frame == 4:
        disc(None, 0.992, 0, 0.12, shadow, 0.062)
        disc(None, 0.893, 0.1, 0.158, oldgold, 0.08)
        disc(None, 0.784, 0.213, 0.172, gold, 0.092)
        box(None, (0, 0, 0.383), (1.49, 0.151, 0.1), bronze, 0.025, 0.58)
        box(None, (0, 0, 0.44), (1.39, 0.096, 0.005), shadow, 0.002, 0.58)
    sc.render.filepath = str((path / f"switch-{frame}.png").resolve())
    bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    for frame in range(start, end + 1):
        if frame != start:
            sc = reset()
        if name == "switch":
            parts(frame)
        else:
            still(frame)
