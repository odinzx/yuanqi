"""An original twelve-way annunciator with pivoted enamel panels.
Blender -b -t 6 --python-exit-code 1 --python studio/cabinet.py -- 1200 16 cabinet 0 18
Camera faces -Z. Coordinates are in the same 10.24 by 7.68 register as the reader.
"""

from pathlib import Path
import sys
from math import sin, cos, pi
import bpy

sys.path.insert(0, str(Path("studio").resolve()))
import bell as b
from bell import axle, stock, obj, disc, box, light, lettering, line, weave

out = Path("tmp/rack")
out.mkdir(parents=True, exist_ok=True)
sc = b.sc


def metal():
    try:
        cy = bpy.context.preferences.addons["cycles"].preferences
        cy.compute_device_type = "METAL"
        devices = cy.get_devices_for_type("METAL")
        if not any(x.type == "METAL" for x in devices):
            return
        for d in devices:
            d.use = d.type == "METAL"
        sc.cycles.device = "GPU"
    except (KeyError, TypeError):
        pass


if b.name.startswith("gpu"):
    metal()
sc.render.resolution_y = round(0.75 * b.w)
sc.render.film_transparent = True
sc.render.image_settings.color_mode = "RGBA"
sc.render.use_persistent_data = True
sc.render.image_settings.compression = 30
sc.cycles.use_adaptive_sampling = False
sc.cycles.diffuse_bounces = 2
sc.cycles.glossy_bounces = 3
sc.cycles.max_bounces = 4
sc.world.node_tree.nodes["Background"].inputs[0].default_value = (0.145, 0.173, 0.196, 1)
cam = bpy.data.cameras.new("Fifth floor")
sc.camera = obj("Room rack", cam, (0, 0, 35))
cam.type = "ORTHO"
cam.ortho_scale = 10.24
ink = bpy.data.fonts.load(str((b.path / "ink.ttf").resolve()))
dial = bpy.data.fonts.load(str((b.path / "dial.ttf").resolve()))
gold = stock("Pressed brass", (0.78, 0.381, 0.107), 0.84, 0.241, 66, 0.16)
aged = stock("Satin brass", (0.42, 0.209, 0.072), 0.84, 0.32, 93, 0.14)
polish = stock("Rim", (0.92, 0.602, 0.204), 0.83, 0.196, 92, 0.13)
ivory = stock("Antique white enamel", (0.903, 0.803, 0.588), 0.033, 0.328, 58, 0.18)
jade = stock("Bottle green glaze", (0.005, 0.085, 0.096), 0.179, 0.26, 74, 0.31)
void = stock("Black silk", (0.005, 0.012, 0.014), 0.05, 0.68, 89, 0.04)
matte = stock("Number pigment", (0.004, 0.025, 0.023), 0.042, 0.41)
bright = stock("Light enamel", (0.98, 0.802, 0.46), 0.02, 0.286)
glass = stock("Bulb", (0.023, 0.038, 0.037), 0.408, 0.137, 25, 0.39)
base = stock("Crackle paint", (0.007, 0.044, 0.043), 0.16, 0.46, 87, 0.12)
rose = stock("Rosewood", (0.105, 0.025, 0.009), 0.035, 0.395, 64, 0.2)


def wood(m):
    n = m.node_tree.nodes
    l = m.node_tree.links

    def node(k):
        return n.new("ShaderNode" + k)

    grain = node("TexNoise")
    grain.inputs["Scale"].default_value = 1.3
    grain.inputs["Detail"].default_value = 6.3
    grain.inputs["Distortion"].default_value = 0.87
    mapv = node("VectorMath")
    mapv.operation = "MULTIPLY"
    mapv.inputs[1].default_value = (0.22, 11, 0.79)
    l.new(node("NewGeometry").outputs["Position"], mapv.inputs[0])
    l.new(mapv.outputs[0], grain.inputs["Vector"])
    c = node("ValToRGB")
    r = c.color_ramp
    r.elements[0].position = 0.25
    r.elements[0].color = (0.028, 0.0062, 0.004, 1)
    r.elements[1].position = 0.72
    r.elements[1].color = (0.28, 0.093, 0.033, 1)
    r.elements.new(0.53).color = (0.1, 0.025, 0.012, 1)
    l.new(grain.outputs[0], c.inputs[0])
    l.new(c.outputs[0], n["Principled BSDF"].inputs["Base Color"])


wood(rose)
light("Large window", (-5.8, 5.7, 10.33), 5.7, 4.7, 1106, (1, 0.819, 0.619), 0.34)
light("Sky", (4.3, 3.8, 10.8), 1.81, 5.7, 451, (0.59, 0.82, 1), -0.72)
light("Dawn", (5.6, -3.24, 5.2), 1.339, 5.6, 188, (1, 0.57, 0.317), 0.33)
light("Latch", (-6, -3.45, 3.2), 0.69, 3.7, 156, (0.88, 0.975, 1), -0.35)
light("White card", (-0.35, 1.44, 15), 2.3, 6, 186, (1, 0.909, 0.733), 0.36)
light("Header strip", (-1.06, 6.91, 1.24), 8, 0.68, 233, (1, 0.707, 0.438), 0.19)


def screw(parent, x, y, z, r=0.069, roll=0.43):
    disc(parent, r * 1.12, z, 0.038, void, 0.007, x, y)
    disc(parent, r, z + 0.028, 0.048, polish, 0.014, x, y)
    box(parent, (x, y, z + 0.076), (1.34 * r, 0.266 * r, 0.002), aged, 0.002, roll)


def panel(x, y, t, z, m, a):
    return box(None, (0, 0, z), (x, y, t), m, a)


panel(10.09, 7.55, 0.53, -0.15, rose, 0.185)
panel(9.889, 7.374, 0.13, 0.113, aged, 0.062)
panel(9.799, 7.284, 0.156, 0.149, rose, 0.068)
panel(9.53, 7.042, 0.164, 0.19, gold, 0.066)
panel(9.422, 6.94, 0.162, 0.24, void, 0.056)
panel(9.334, 6.86, 0.152, 0.271, base, 0.032)
# Narrow horizon, each panel pivots between two rails.
pitch, dy = 2.23, 2.088
for i in range(5):
    x = (i - 2) * pitch
    box(None, (x, -0.05, 0.396), (0.045 if i not in [0, 4] else 0.118, 6.38, 0.16), aged, 0.014)
for j in range(4):
    y = (j - 1.5) * dy - 0.05
    box(None, (0, y, 0.493), (9.201, 0.146, 0.27), aged, 0.04)
    box(None, (0, y - 0.023, 0.628), (9.08, 0.047, 0.043), polish, 0.018)
    for x in [-4.53, 4.53]:
        screw(None, x, y, 0.64, 0.051, 0.59 + x + j)
for x in [-4.915, 4.915]:
    for y in [-3.64, 3.64]:
        screw(None, x, y, 0.15, 0.082, x + y)


def emblem(parent, cy, z, w, m, d):
    line(
        "Binder",
        [(-w * cos(i * pi / 64), cy + w * 0.435 * sin(i * pi / 32), z) for i in range(128)],
        d,
        m,
        parent,
        True,
    )


# A nameplate inlaid in the upper rail.
box(None, (0, 3.424, 0.52), (3.753, 0.247, 0.116), gold, 0.041)
box(None, (0, 3.424, 0.581), (3.627, 0.187, 0.029), jade, 0.013)
lettering(None, "F I F T H     F L O O R", (0, 3.425, 0.603), 0.166, bright, ink, 0, 1.03)
for x in [-1.66, 1.66]:
    screw(None, x, 3.426, 0.601, 0.041, 1.23 - x)
for x in [-3.67, -2.47, 2.47, 3.67]:
    box(None, (x, 3.419, 0.378), (0.982, 0.019, 0.027), gold, 0.008)
for x in [-3.06, 3.06]:
    box(None, (x, 3.42, 0.392), (0.085, 0.085, 0.024), gold, 0.011, 0.7854)


def bevelShape(parent, rx, ry, z, th, m, kind, bevel=0.018):
    def points(k):
        a = []
        for i in range(104):
            ang = 2 * pi * i / 104
            u, v = cos(ang), sin(ang)
            power = [0.78, 1.0, 0.48][kind]
            x = rx * (1 if u > 0 else -1) * abs(u) ** power
            y = ry * (1 if v > 0 else -1) * abs(v) ** power
            a.append((x, y, k))
        return a

    return weave("Bevelled tag", [points(z - th), points(z)], m, parent, bevel, True)


# Characters are sunk with bevelled light-catching collars. Their opposite
# faces are set independently so that the reverse always reads upright.
def badge(parent, reverse, number, kind):
    side = axle(parent, (0, 0, 0), (0, pi * reverse, 0))
    text = bright if reverse else matte
    color = jade if reverse else ivory
    rx, ry = [(0.955, 0.71), (0.96, 0.73), (0.918, 0.708)][kind]
    bevelShape(side, rx, ry, 0.078, 0.079, aged, kind, 0.026)
    bevelShape(side, rx - 0.045, ry - 0.046, 0.095, 0.062, polish, kind, 0.026)
    bevelShape(side, rx - 0.106, ry - 0.107, 0.111, 0.045, color, kind, 0.015)
    bevelShape(side, rx - 0.148, ry - 0.149, 0.119, 0.019, gold, kind, 0.008)
    bevelShape(side, rx - 0.162, ry - 0.163, 0.125, 0.018, color, kind, 0.008)
    lettering(side, str(number), (0, 0.055, 0.13), 0.760, text, dial, 0, 1.014)
    if not reverse:
        emblem(side, 0.405, 0.137, 0.144, aged, 0.0117)
    else:
        line(
            "Tally",
            [(-0.073, 0.410, 0.132), (-0.021, 0.353, 0.132), (0.088, 0.458, 0.132)],
            0.021,
            bright,
            side,
        )
    if not reverse:
        for x in [-0.105, 0.105]:
            disc(side, 0.025, 0.13, 0.006, aged, 0.002, x, -0.414)
        box(side, (0, -0.414, 0.14), (0.074, 0.074, 0.009), aged, 0.004, pi / 4)


def lug(x, y):
    # The bearings sit forward of the panels; the rear plane is deep enough for a free half turn.
    box(None, (x, y, 0.822), (0.214, 0.11, 0.927), aged, 0.036)
    disc(None, 0.094, 1.219, 0.13, gold, 0.031, x, y)
    disc(None, 0.056, 1.347, 0.04, polish, 0.017, x, y)


def journal(x, y):
    r = axle(None, (x, y, 1.334), (pi * 0.5, 0, 0))
    disc(r, 0.059, -0.994, 1.986, aged, 0.016)
    for sgn in [-1, 1]:
        for n in range(3):
            disc(r, 0.114, sgn * (0.747 + n * 0.049) - 0.018, 0.041, gold if n != 1 else void, 0.009)


def socket(x, y):
    r = axle(None, (x, y, 1.423))
    disc(r, 0.156, -0.346, 0.28, aged, 0.042)
    disc(r, 0.139, -0.11, 0.092, polish, 0.021)
    disc(r, 0.106, -0.044, 0.05, void, 0.016)
    pip = b.pip(r, 0, 0, 0.002, 0.094, glass)
    pip.scale.z = 0.62


frames = []
kind = int(b.args[5]) if len(b.args) > 5 else 0
for n in range(12):
    x = (n % 4 - 1.5) * pitch
    y = (1 - n // 4) * dy - 0.05
    journal(x, y)
    lug(x, y + 0.955)
    lug(x, y - 0.945)
    # An independent indicator mounted on the rail.
    socket(x - 0.822, y + 0.785)
    fob = axle(None, (x, y, 1.334))
    badge(fob, False, 501 + n, kind)
    badge(fob, True, 501 + n, kind)
    frames.append(fob)
for i in range(b.start, b.end + 1):
    for n, o in enumerate(frames):
        t = (i / 18) if i <= 18 else int(n in [1, 4, 7, 10])
        o.rotation_euler = (0, t * pi, 0)
    sc.render.filepath = str((out / f"{b.name}-{i:02d}.png").resolve())
    bpy.ops.render.render(write_still=True)
