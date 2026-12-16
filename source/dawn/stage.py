"""Desk and spine. All distances are in the telephone maker's units.
node dawn/bind.mjs, python studio/bellfont.py. Blender 5.2 -b --factory-startup
--python dawn/stage.py -- 760 10 tests 0 3
"""

import json
import sys
from math import cos, pi, sin, radians
from pathlib import Path
import bpy
from mathutils import Matrix, Vector as V, Euler

sys.path.insert(0, str(Path("studio").resolve()))
import bell as b

dest = Path("tmp/dawn")
dest.mkdir(exist_ok=True, parents=True)
g = json.loads((dest / "folio.json").read_text())
sc = b.sc


def tint(label, pigment, edge, plate):
    m = b.stock(label, pigment, 0.018, 0.526, 118, 0.06)
    nodes = m.node_tree.nodes
    links = m.node_tree.links
    face = nodes.get("Principled BSDF")
    tex = nodes.new("ShaderNodeTexImage")
    tex.image = plate
    mix = nodes.new("ShaderNodeMixRGB")
    mix.inputs[1].default_value = (*edge, 1.0)
    mix.inputs[2].default_value = (*pigment, 1.0)
    links.new(tex.outputs["Color"], mix.inputs[0])
    links.new(mix.outputs[0], face.inputs["Base Color"])
    return m


def bind(pos, mat, scale):
    plate = bpy.data.images.load(str(Path("assets/atelier/micro.webp").resolve()))
    plate.colorspace_settings.name = "Non-Color"
    materials = [
        tint("Cotton", (0.835, 0.806, 0.724), (0.395, 0.344, 0.285), plate),
        tint("Prussian", (0.012, 0.09, 0.108), (0.045, 0.148, 0.168), plate),
        b.stock("Seal", (0.985, 0.056, 0.008), 0.022, 0.36, 108),
        b.stock("Rolled foil", (0.79, 0.44, 0.165), 0.701, 0.317, 80),
        b.red,
        b.stock("Trim", (0.973, 0.883, 0.68), 0.04, 0.536, 79),
        b.ebony,
        b.gold,
        b.stock("Bookmark", (0.88, 0.027, 0.006), 0.05, 0.39, 190, 0.16),
    ]
    pts = list(zip(*[iter(g["xyz"])] * 3))
    mesh = b.shell("124, and a strip of red", pts, g["faces"], None, sm=True)
    mesh.location = pos
    mesh.scale = (scale,) * 3
    mesh.rotation_euler = mat.to_euler()
    for m in materials:
        mesh.data.materials.append(m)
    d = mesh.data
    u = d.uv_layers.new(name="Lecture")
    coords = [x for f in g["faces"] for i in f for x in g["uv"][i]]
    u.data.foreach_set("uv", coords)
    d.polygons.foreach_set("material_index", g["tints"])
    d.update()
    return mesh


def view(yaw=0, alt=45):
    th, a = radians(yaw), radians(alt)
    E = V((cos(th), sin(th), 0.0))
    U = V((-sin(th) * sin(a), cos(th) * sin(a), cos(a)))
    N = E.cross(U)
    return Matrix((E, U, N)).transposed()


def aim(o, target):
    o.rotation_euler = (V(target) - o.location).to_track_quat("-Z", "Y").to_euler()


def spot(name, p, target, w, h, power, rgb, roll=0):
    o = b.light(name, p, w, h, power, rgb)
    aim(o, target)
    o.rotation_euler.rotate_axis("Z", roll)
    return o


def cubic(a, b1, c, d, n=24):
    return [
        a * (1 - t) ** 3 + 3 * b1 * t * (1 - t) ** 2 + 3 * c * t**2 * (1 - t) + d * t**3
        for t in [i / n for i in range(n)]
    ]


def taper(line, weights):
    if weights:
        line.data.splines[0].points.foreach_set("radius", weights)


def thread(points, tight=False):
    pts, ds = b.sample(points, 0.019 if b.w < 1150 else 0.012)
    axes = list(b.axes(pts, (0, 1, 0)))
    radius = (
        [
            1.0 - 0.534 * b.smooth(b.sat((min(i * ds - 3.38, (len(pts) - i) * ds - 13.822)) / 1.5))
            for i in range(len(pts))
        ]
        if tight
        else [1.0] * len(pts)
    )
    pts = [V((p.x, p.y, max(p.z, 0.044))) for p in pts]
    taper(b.line("Core", pts, 0.024, b.red, res=1), radius)
    for j, m in enumerate([b.vermilion, b.flame, b.vermilion, b.red]):
        trace = []
        for i, (a, c) in enumerate(axes):
            theta = 2 * pi * (i * ds / 0.181 + j * 0.25)
            trace.append(tuple(pts[i] + radius[i] * 0.022 * (a * cos(theta) + c * sin(theta))))
        taper(b.line("Four strands", trace, 0.021, m, res=2), radius)
    return pts


def position(P, angles=(0, 0, 0)):
    return P @ Euler(tuple(map(radians, angles)), "YXZ").to_matrix()


def camera(mat, look, wide, ratio, dist=0):
    cam = sc.camera
    cam.data.type = "PERSP" if dist else "ORTHO"
    cam.data.ortho_scale = wide
    cam.data.lens = 36 * (dist or 30) / wide
    cam.location = look + mat @ V((0, 0, dist or 30))
    cam.rotation_euler = mat.to_euler()
    sc.render.resolution_y = round(b.w / ratio)


# azimuth, elevation, book centre in projected space, size, roll and tilt,
# look, field, aspect, lens distance
studies = [
    (13, 40, (0.10, 5.73, 0.41), 0.881, (0, 0, -5), (-0.14, 3.13, 0), 11.47, 0.83, 0),
    (14, 40, (-0.80, 5.26, 0.14), 0.846, (4, 2, -13), (-1.0, 2.94, 0), 10.85, 0.85, 0),
    (16, 37, (0.57, 5.55, 0.68), 0.916, (0, 0, -12), (0.09, 2.95, 0), 11.84, 0.88, 26),
    (14, 39, (1.35, 5.31, 0.37), 0.93, (1, -3, -21), (0.51, 3.15, 0), 11.17, 1.0, 0),
    (13, 38, (-1.44, 5.15, 0.34), 0.903, (4, -2, -17), (-1.04, 3.09, 0), 11.15, 1.0, 0),
    (4, 44, (-0.28, 5.54, 0.59), 0.92, (-4, 2, -6), (-0.48, 3.08, 0), 11.21, 0.86, 0),
    (13, 39, (5.78, 2.38, 0.91), 0.94, (0, 0, -3), (2.89, 2.15, 0), 14.18, 1.688, 0),
    (18, 38, (5.26, 2.56, 0.61), 0.99, (0, 0, -20), (2.68, 2.12, 0), 13.85, 1.675, 0),
    (-18, 38, (-5.79, 3.19, 0.89), 1.01, (0, 0, -17), (-3.51, 1.92, 0), 13.43, 1.644, 0),
    (14, 40, (-0.17, 5.548, 0.52), 0.875, (0, 0, -6), (-0.53, 3.115, 0), 11.31, 0.842, 0),
    (16, 37, (0.24, 5.58, 0.54), 0.88, (0, 0, -10), (-0.28, 3.0, 0), 11.742, 0.86, 31),
    (19, 40, (-0.42, 5.55, 0.24), 0.918, (1, -2, -14), (-0.61, 3.02, 0), 11.474, 0.883, 38),
    (9, 42, (0.06, 5.696, 0.42), 0.911, (1, -1, -6), (-0.39, 3.182, 0), 11.417, 0.868, 0),
    (16, 40, (0.0, 5.572, 0.87), 0.951, (-1, 1, -9), (-0.32, 3.047, 0), 11.79, 0.876, 0),
    (14, 39, (-0.162, 5.609, 0.68), 0.876, (2, -2, -7), (-0.455, 2.816, 0), 11.574, 0.858, 0),
    (11, 42, (-0.116, 5.606, 0.539), 0.891, (1, -1, -6), (-0.437, 2.807, 0), 11.78, 0.865, 0),
    (16, 38, (0.071, 5.623, 0.533), 0.922, (0, 1, -10), (-0.28, 2.796, 0), 12.061, 0.873, 32),
    (13, 40, (-0.05, 5.648, 0.555), 0.888, (-4, 4, -5), (-0.42, 2.764, 0), 11.497, 0.847, 0),
]


def setup(k):
    global sc
    sc = b.sc = b.reset()
    b.stage()
    for o in sc.objects:
        if o.type == "LIGHT":
            o.data.energy *= {
                "Filament": 0,
                "Horizon": 0.35,
                "Dawn": 0.705,
                "Watchlight": 0.63,
                "Warm ceiling": 0.48,
                "Lamp": 0.41,
            }.get(o.name, 0.83)
            if o.name == "Horizon":
                o.location.z += 2.061
    b.night.node_tree.nodes.get("Principled BSDF").inputs["Base Color"].default_value = (
        0.0026,
        0.014,
        0.024,
        1,
    )
    b.vermilion = b.stock("Old silk", (0.56, 0.019, 0.002), 0.03, 0.53, 125, 0.0)
    b.red = b.stock("Dye", (0.168, 0.0035, 0.001), 0.03, 0.448, 132, 0.0)
    b.flame = b.stock("New silk", (0.705, 0.031, 0.003), 0.03, 0.423, 143, 0.0)
    b.case(0)
    b.dial()
    B, T = b.handset(0)
    yaw, alt, xyz, scale, r, axis, w, ratio, dist = studies[k]
    P = view(yaw, alt)

    def point(*p):
        return P @ V(p)

    def above(x, y, z):
        return P @ V((x, y, z))

    center = point(*xyz)
    rot = position(P, r)
    bind(center, rot, scale)

    def seam(i):
        return center + rot @ (V(g["stitch"][i % 496]) * scale)

    x, y, z = xyz

    def inbook(p, q, h):
        return center + rot @ (V((p, q, h)) * scale)

    first = 38
    last = 31
    arc = [seam(i) for i in range(4 * first, 4 * (last + 124), 2)]
    J, H, R = P.transposed() @ B
    start = [
        B,
        B + T,
        above(J - 0.97, H - 0.143, R + 0.028),
        above(J - 1.334, H + 0.18, R + 0.25),
        above(J - 1.26, H + 0.65, R + 0.62),
        inbook(-2.65, -1.66, 1.86),
        inbook(-2.658, -0.91, 1.04),
        inbook(-2.759, -0.36, 0.43),
    ]
    stop = [
        inbook(-2.72, -1.358, 0.176),
        inbook(-3.53, -2.04, -0.285),
        above(min(-3.7, x - 3.8 * scale), 2.84, -0.19),
        above(min(-3.78, x - 3.82 * scale), 1.65, -0.22),
        V((-3.488, -0.516, 0.147)),
        V((-3.139, -1.242, 0.046)),
        V((-2.268, -1.938, 0.045)),
        V((-1.107, -2.12, 0.045)),
        V((0.35, -2.196, 0.045)),
        V((1.197, -2.53, 0.045)),
        V((0.952, -2.927, 0.045)),
        V((0.029, -2.926, 0.045)),
        V((-1.38, -2.465, 0.048)),
        V((-2.23, -1.935, 0.231)),
        V((-2.372, -1.218, 0.052)),
        V((-1.97, -0.375, 0.049)),
        V((-1.25, 0.391, 0.048)),
    ]
    if k in (6, 7):
        start = [
            B,
            B + T,
            above(-2.94, 2.398, 0.39),
            above(-3.231, 3.057, 0.68),
            above(-2.848, 3.757, 1.135),
            above(-1.846, 4.065, 1.397),
            above(-0.2, 4.155, 1.46),
            above(1.238, 3.717, 1.76),
            inbook(-3.536, 1.105, 1.387),
            inbook(-2.991, 0.33, 0.851),
        ]
        stop = [
            inbook(-2.35, -1.16, 0.858),
            inbook(-1.98, -2.193, 2.33),
            inbook(-2.132, -2.851, 2.635),
            V((3.19, -2.506, 0.332)),
            V((2.676, -3.117, 0.047)),
            V((1.31, -3.156, 0.046)),
            V((-0.752, -2.68, 0.045)),
            V((-1.817, -2.156, 0.045)),
            *stop[-4:],
        ]
    if k == 8:
        start = [
            B,
            B + T,
            above(-3.424, H + 0.062, R + 0.22),
            above(-4.137, H - 0.25, R + 0.59),
            above(-5.53, H - 0.904, R + 0.71),
            inbook(-0.646, -2.463, 2.86),
            inbook(-1.83, -2.12, 2.47),
            *start[-3:],
        ]
        stop = [
            inbook(-2.95, -1.58, 0.052),
            inbook(-3.05, -2.899, 0.994),
            V((-6.86, -3.827, 0.244)),
            V((-5.91, -3.915, 0.046)),
            V((-4.11, -2.738, 0.045)),
            *stop[-4:],
        ]
    if k >= 9:

        def floor(x, y, z=0.044):
            return above(x, y, (z - y * cos(radians(alt))) / sin(radians(alt)))

        side = {9: 0.0, 10: 0.0, 11: -0.3, 12: 0.01, 13: 0.061}.get(k, 0.0)
        first = 38
        Q = inbook(-2.57, -1.48, 1.77)
        Q2 = above(-3.232 + side, H + 0.147, R + 0.47)
        if k == 12:
            Q2 = above(-3.254, H + 0.16, R + 0.72)
        start = (
            cubic(B, B + T * 2.22, Q2 + above(0.01, -0.581, 0), Q2)
            + cubic(Q2, Q2 + above(-0.02, 0.654, 0), Q + above(-0.348, -0.29, 0.235), Q)
            + cubic(
                Q,
                Q + above(0.414, 0.345, -0.279),
                seam(4 * first) + above(0.057, -0.42, 0.497),
                seam(4 * first),
            )
        )
        if k >= 14:
            Q2 = above(-3.27, H + 0.42, R + 0.61)
            Q = inbook(-2.645, -1.536, 1.61)
            start = (
                cubic(B, B + T * 2.56, Q2 + above(0.03, -0.392, -0.215), Q2)
                + cubic(Q2, Q2 + above(-0.034, 0.446, 0.249), Q + above(-0.333, -0.332, 0.225), Q)
                + cubic(
                    Q,
                    Q + above(0.419, 0.419, -0.284),
                    seam(4 * first) + above(0.085, -0.483, 0.594),
                    seam(4 * first),
                )
            )
        F = seam(4 * (last + 124) - 2)
        ds = above(-4.061 + side, 0.806, -0.5)
        ds2 = floor(-2.485, -1.562)
        ds3 = floor(1.061, -1.937)
        ds4 = floor(-2.05, -1.598, 0.181)
        stop = (
            cubic(F, F + inbook(-0.413, -0.091, -0.18) - center, ds + above(0, 2.92, 0.305), ds, 42)[1:]
            + cubic(ds, ds + above(0, -1.16, -0.122), floor(-3.39, -1.23), ds2)
            + cubic(ds2, floor(-1.254, -2.039), floor(1.006, -1.276), ds3)
            + cubic(ds3, floor(1.104, -2.53), floor(-1.239, -2.41), ds4)
            + cubic(
                ds4, ds4 + above(-0.68, 0.681, -0.27), V((-2.0, -0.072, 0.048)), V((-1.217, 0.334, 0.044))
            )
        )
    pts = thread(start + arc + stop, k >= 9)
    spot("Early", center + point(-4.4, 3.633, 4.77), center, 3.5, 2.1, 484, (1, 0.836, 0.63), 0.65)
    spot("Cold", center + point(4.1, 3.4, 1.7), center, 2.3, 5.2, 428, (0.73, 0.848, 1), -0.31)
    spot("Gilding", center + point(-3.82, 1.18, -2.9), center, 2.65, 2.08, 299, (1, 0.794, 0.544))
    spot("Frost", center + point(-0.29, -0.38, 5.18), center, 3.66, 3.29, 69, (0.65, 0.848, 1))
    if k >= 9:
        b.night.node_tree.nodes.get("Principled BSDF").inputs["Base Color"].default_value = (
            0.0017,
            0.0107,
            0.0116,
            1,
        )
        spot("Edge", center + point(0.35, -2.1, -2.34), center, 1.2, 2.2, 188, (1, 0.54, 0.26), -1.23)
        spot("Reach", center + point(-4.5, 1.12, 1.8), center, 1.22, 3.824, 204, (0.51, 0.66, 1.0), 0.52)
    if k >= 14:
        retro = b.night.node_tree.nodes.get("Principled BSDF")
        retro.inputs["Base Color"].default_value = (0.0027, 0.015, 0.02154, 1)
        for shade, strength in zip([b.vermilion, b.flame, b.red], [0.18, 0.24, 0.053]):
            p = shade.node_tree.nodes.get("Principled BSDF")
            p.inputs["Emission Color"].default_value = (0.61, 0.032, 0.008, 1)
            p.inputs["Emission Strength"].default_value = strength
        spot(
            "Balcony",
            point(4.43, 2.83, -3.58),
            point(0.0, 0.0, 0.0),
            0.72,
            3.4,
            274,
            (0.148, 0.538, 1),
            -0.66,
        )
        spot(
            "Light of the hour",
            point(-4.012, 2.132, -1.479),
            point(0.0, 1.518, 0.19),
            0.64,
            3.24,
            129,
            (1, 0.515, 0.208),
            0.57,
        )
        spot(
            "Nacre",
            point(-0.553, 1.524, 4.938),
            point(0, 4.0, 0.34),
            2.84,
            1.138,
            84,
            (1, 0.91, 0.812),
            0.152,
        )
        sc.world.node_tree.nodes["Background"].inputs[0].default_value = (0.086, 0.118, 0.173, 1)
        for o in sc.objects:
            if o.type == "LIGHT":
                if o.name in ("Light of the hour", "Balcony", "Gilding", "Edge"):
                    o.location.z += max(0.0, 2.26 - o.location.z)
                    aim(o, center if o.name in ("Gilding", "Edge") else (0, 0, 1.26))
                    if o.name in ("Light of the hour", "Balcony"):
                        o.data.energy *= 0.72
                zmin = min(
                    (
                        o.location
                        + o.rotation_euler.to_matrix()
                        @ V((u * o.data.size * 0.5, v * o.data.size_y * 0.5, 0))
                    ).z
                    for u in [-1, 1]
                    for v in [-1, 1]
                )
                if zmin < 0.4:
                    o.location.z += 0.4 - zmin
    sc.view_settings.exposure = -0.49 if k >= 9 else -0.27
    camera(P, point(*axis), w, ratio, dist)
    return P, point(*axis), w, ratio, dist, pts, center, rot, scale


def save(name):
    sc.render.filepath = str((dest / (name + ".png")).resolve())
    bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    for k in range(b.start, b.end + 1):
        P, look, ww, ratio, dist, pts, center, rot, s = setup(k)
        if b.name in ("stage", "album", "wide"):
            camera(P, look + P @ V((-5.268, 0, 0)), 22.728, 16 / 9)
        save(f"{b.name}-{k:02d}")
