"""A paper recorder with two drums. 0 wide, 1 portable, 2 movable thumbpiece.
Use the same machinist's tools as the hotel telephone. Blender 5.2.
"""

import sys
from math import cos, sin, pi
from pathlib import Path

sys.path.insert(0, str(Path("studio").resolve()))
import bell as shop
from bell import (
    axle,
    disc,
    lathe,
    ring,
    light,
    lettering,
    obj,
    box,
    weave,
    stock,
    line,
    square,
    pip,
    shell,
)
import bpy

sc = shop.sc
out = Path("tmp/fork")
out.mkdir(exist_ok=True, parents=True)
k = shop.start
W = [14, 9.2, 1.06][k]
H = 7.5 if k < 2 else W
sc.render.resolution_y = round(shop.w * H / W)
sc.render.image_settings.color_mode = "RGBA"
sc.render.film_transparent = True
sc.world.node_tree.nodes["Background"].inputs[0].default_value = (0.12, 0.17, 0.235, 1)
brass = stock("Buffed brass", (0.78, 0.445, 0.143), 0.88, 0.224, 53, 0.17)
coat = stock("French polish", (0.0034, 0.036, 0.039), 0.083, 0.288, 85, 0.35)
casing = stock("Enamel", (0.0115, 0.097, 0.103), 0.29, 0.274, 65, 0.42)
plate = stock("Bronze", (0.37, 0.141, 0.052), 0.793, 0.303, 57)
steel = stock("Brushed silver", (0.498, 0.488, 0.499), 0.988, 0.283, 86)
black = stock("Bakelite", (0.001, 0.005, 0.008), 0.03, 0.312, 42, 0.17)
dark = stock("Cavity", (0.00043, 0.00024, 0.00022), 0.05, 0.82, 43)
red = stock("Hard lacquer", (0.738, 0.0352, 0.006), 0.008, 0.227, 107, 0.62)
warm = stock("Amber", (0.78, 0.31, 0.03), 0.16, 0.31, 62, 0.12)
ivory = stock("Cotton paper", (0.87, 0.815, 0.64), 0, 0.57, 145, 0.018)
ash = stock("Boxwood", (0.525, 0.342, 0.161), 0.03, 0.341, 53, 0.19)
pale = stock("Hard ivory", (0.918, 0.785, 0.55), 0.04, 0.25, 121, 0.19)
ink = stock("Ink", (0.037, 0.041, 0.028), 0.05, 0.63, 23, 0.025)
jade = stock("Inlay", (0.03, 0.234, 0.208), 0.016, 0.282, 92, 0.35)
font = bpy.data.fonts.load(str((shop.path / "ink.ttf").resolve()))
roman = bpy.data.fonts.load(str((shop.path / "dial.ttf").resolve()))

cam = bpy.data.cameras.new("Tabletop")
sc.camera = obj("Tabletop", cam, (0, 0, 12))
cam.type = "ORTHO"
cam.ortho_scale = W
light("Blind", (-5.08, 6.59, 8.75), 6.6, 4.42, 1297, (1, 0.859, 0.67), 0.03)
light("South pane", (7.05, -5.45, 6.53), 4.52, 2.3, 482, (0.84, 0.949, 1), -0.28)
light("Rim", (-1.44, -4.11, 3.78), 4.1, 0.41, 120, (1, 0.632, 0.299), 0.124)
light("Stripe", (-8.34, -2.06, 4.08), 0.52, 2.4, 198, (0.719, 0.878, 1), 0.13)
light("Edge", (8.26, 2, 2.78), 0.54, 2.21, 206, (1, 0.781, 0.477), -0.47)
light("Veil", (2.1, 7.43, 2.98), 1.98, 5.4, 233, (1, 0.928, 0.753), 0.79)
light("Reflected", (0.1, 0.4, 12), 0.68, 4.6, 83, (1, 0.95, 0.9), -0.73)


def rim(parent, m, r, z=0):
    ring(parent, r, z, 0.024, 0.019, m, 0.009)


def screw(a, x, y, z, sz, phi):
    center = axle(a, (x, y, z))
    disc(center, sz, 0, 0.051, plate, 0.012)
    disc(center, sz * 0.848, 0.043, 0.035, brass, 0.013)
    ring(center, sz * 0.87, 0.062, 0.008, 0.01, steel, 0.0021)
    box(center, (0, 0, 0.079), (sz * 1.29, sz * 0.175, 0.005), dark, 0.002, phi)


def crown(c, r, h, m=brass, count=52):
    def row(radius, z):
        return [
            (
                (radius + 0.006 * (-1) ** i) * cos(i * pi / count),
                (radius + 0.006 * (-1) ** i) * sin(i * pi / count),
                z,
            )
            for i in range(2 * count)
        ]

    weave("Fluting", [row(r, 0), row(r, h)], m, c, 0.001, False)


def terminal(p, angle, w):
    a = axle(None, p, (0, 0, angle))
    disc(a, 0.18, 0, 0.098, plate, 0.015)
    crown(axle(a, (0, 0, 0.083)), 0.147, 0.081, brass, 32)
    disc(a, 0.129, 0.154, 0.036, brass, 0.011)
    disc(a, 0.094, 0.187, 0.032, w, 0.018)
    rim(a, brass, 0.13, 0.158)
    return a


def body():
    L = W * 0.5
    R = L - 1.33
    outer = L - 0.22

    def edge(sizes, m):
        weave(
            "Framed",
            [square(outer - d, 3.493 - d, 0.391 - 0.43 * d, z, 0) for z, d in sizes],
            m,
            None,
            0.0032,
            True,
        )

    edge([(0, 0.17), (0.05, 0.102), (0.14, 0.01), (0.35, 0.01), (0.447, 0.052), (0.46, 0.118)], coat)
    edge([(0.148, 0.013), (0.175, 0), (0.2, 0.019)], brass)
    edge([(0.45, 0.163), (0.477, 0.148), (0.521, 0.172), (0.55, 0.19)], casing)
    edge([(0.548, 0.211), (0.558, 0.224), (0.58, 0.239)], black)
    for dd, z, r in [
        (0.071, 0.455, 0.0142),
        (0.154, 0.48, 0.0095),
        (0.201, 0.555, 0.0096),
        (0.226, 0.578, 0.006),
    ]:
        line("Stringing", square(outer - dd, 3.493 - dd, 0.39 - 0.43 * dd, z, 0), r, brass, None, True)
    for sign in [-1, 1]:
        for s in [-1, 1]:
            screw(None, s * (outer - 0.427), sign * 2.97, 0.6, 0.126, 0.46 + sign * 0.951)
            for g in range(5):
                box(
                    None,
                    (s * (outer - 0.437), sign * (2.66 - 0.062 * g), 0.591),
                    (0.165 + 0.028 * (3 - abs(2 - g)), 0.019, 0.016),
                    brass,
                    0.007,
                )
    for s in [-1, 1]:
        # A real roll with a swept paper surface. The spool axis points towards +Y.
        z0 = 0.766
        X = R * s
        root = axle(None, (X, 0, z0), (-pi / 2, 0, 0))
        disc(root, 0.196, -3.04, 6.08, plate, 0.023)
        disc(root, 0.31, -2.79, 5.58, ash, 0.024)
        for sign in [-1, 1]:
            for i, (r, z, delta, m) in enumerate(
                [
                    (0.358, 2.77, 0.029, plate),
                    (0.37, 2.808, 0.066, brass),
                    (0.326, 2.866, 0.025, steel),
                    (0.24, 2.886, 0.116, black),
                    (0.187, 3, 0.106, brass),
                    (0.142, 3.105, 0.037, plate),
                ]
            ):
                disc(root, r, sign * z - (delta if sign < 0 else 0), delta, m, 0.008)
            box(None, (X, sign * 3.045, 0.668), (0.83, 0.263, 0.221), casing, 0.04)
            for j in [-1, 1]:
                screw(None, X + 0.325 * j, sign * 3.048, 0.781, 0.059, j * 0.77)
        rail = axle(None, (X + s * 0.651, 0, 0.583))
        box(rail, (0, 0, 0.007), (0.358, 4.581, 0.017), casing, 0.008)
        for i in range(43):
            t = (i - 21) * 0.0982
            box(rail, (0.018 * s, t, 0.036), (0.174 if i % 5 == 1 else 0.077, 0.011, 0.006), brass, 0.002)
        for i in range(3):
            y = (i - 1) * 1.527
            disc(rail, 0.216, 0.047, 0.041, black, 0.012, 0, y)
            disc(rail, 0.2, 0.082, 0.021, brass, 0.009, 0, y)
            a = axle(rail, (0, y, 0.105))
            ring(a, 0.147, 0.015, 0.003, 0.009, brass)
            disc(a, 0.165, 0, 0.015, coat)
            if s < 0:
                crown(axle(a, (0, 0, 0.017)), 0.106, 0.073)
                disc(a, 0.1, 0.09, 0.03, [red, pale, jade][i], 0.013)
                ring(a, 0.122, 0.087, 0.012, 0.017, brass)
                pip(a, 0, 0, 0.121, 0.033, brass)
            else:
                vals = ["III", "II", "I"]
                lettering(a, vals[i], (0, 0, 0.021), 0.166, pale, roman)

    # paper from the left spool, across the chart bed and onto the right spool
    def paper(x, z):
        return [(x, y, z) for y in [-2.779, 2.779]]

    ribs = []
    for i in range(29):
        a = (28 - i) * pi / 41
        ribs.append(paper(-R - 0.348 * sin(a), 0.766 + 0.348 * cos(a)))
    for i in range(29):
        a = i * pi / 41
        ribs.append(paper(R + 0.348 * sin(a), 0.766 + 0.348 * cos(a)))
    shell(
        "Thermal paper",
        [p for row in ribs for p in row],
        [(i * 2, i * 2 + 2, i * 2 + 3, i * 2 + 1) for i in range(len(ribs) - 1)],
        ivory,
    )
    for s in [-1, 1]:
        # Crosspiece shadows on the two outer curls of paper.
        x = (R + 0.376) * s
        a = axle(None, (x, 0, 1.158), (-pi / 2, 0, 0))
        disc(a, 0.042, -2.81, 5.62, brass, 0.003)
        for t in [-1, 1]:
            disc(a, 0.059, 2.61 * t, 0.102, plate, 0.003)
            box(None, (x - 0.112 * s, 2.726 * t, 1.142), (0.255, 0.084, 0.055), brass, 0.009)
    # Lower and upper measuring rules. Leave the scale and data to the live graph.
    for s in [-1, 1]:
        y = s * 2.986
        e = R - 0.635
        box(None, (0, y, 0.622), (e * 2, 0.209, 0.09), coat, 0.024)
        for i in range(81):
            x = (i - 40) * e * 0.024
            if abs(x) < 0.38:
                continue
            box(None, (x, y, 0.671), (0.014, 0.156 if i % 5 == 0 else 0.065, 0.012), brass, 0.004)
        hinge = terminal((0, y, 0.678), 0, red)
        screw(hinge, 0, 0, 0.209, 0.064, 0.645)
    for sk in [-1, 1]:
        line(
            "Guide",
            [
                (sk * 0.048, -2.89, 0.854),
                (sk * 0.048, -2.718, 1.158),
                (sk * 0.048, 2.718, 1.158),
                (sk * 0.048, 2.89, 0.854),
            ],
            0.0118,
            brass,
        )


def key():
    a = axle(None, (0, 0, 0))
    lathe(
        "Bridge",
        [(0.22, 0), (0.335, 0.024), (0.37, 0.042), (0.377, 0.083), (0.358, 0.119), (0.34, 0.121)],
        plate,
        a,
    )
    crown(axle(a, (0, 0, 0.078)), 0.372, 0.069)
    ring(a, 0.356, 0.136, 0.046, 0.057, brass, 0.012)
    disc(a, 0.312, 0.141, 0.046, black, 0.008)
    lathe(
        "Enamel",
        [
            (0.273, 0.16),
            (0.284, 0.21),
            (0.271, 0.243),
            (0.241, 0.27),
            (0.202, 0.277),
            (0.136, 0.298),
            (0.004, 0.31),
        ],
        red,
        a,
    )
    ring(a, 0.254, 0.256, 0.007, 0.007, brass)
    ring(a, 0.188, 0.287, 0.006, 0.005, brass)
    for s in [-1, 1]:
        line(
            "Chevron",
            [(-0.082, 0.047 * s, 0.308), (0, 0.111 * s, 0.309), (0.082, 0.047 * s, 0.308)],
            0.021,
            pale,
        )
    for i in [0, 1]:
        screw(a, (i - 0.5) * 0.651, 0, 0.181, 0.021, 0.29)


body() if k < 2 else key()
sc.render.filepath = str((out / f"{shop.name}-{k}.png").resolve())
bpy.ops.render.render(write_still=True)
