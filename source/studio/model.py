import json
from pathlib import Path
import os
import sys

import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1 :]
w = int(args[0]) if args else 600
samples = int(args[1]) if len(args) > 1 else 3
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
sc.cycles.samples = samples
sc.cycles.max_bounces = 3
sc.cycles.use_denoising = True
sc.render.resolution_x = w
sc.render.resolution_y = round(w * 0.8)
sc.render.resolution_percentage = 100
sc.render.image_settings.file_format = "PNG"
sc.view_settings.view_transform = "AgX"
sc.view_settings.look = "AgX - Medium High Contrast"
sc.world = bpy.data.worlds.new("Sky")
sc.world.use_nodes = True
sc.world.node_tree.nodes["Background"].inputs[0].default_value = (0.55, 0.57, 0.58, 1)


def material(name, rgb, rough=0.53, metal=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value = (*rgb, 1)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Metallic"].default_value = metal
    return m


mats = [
    material("Bistre", (0.81, 0.742, 0.57)),
    material("Ink", (0.013, 0.047, 0.051)),
    material("Cinnabar", (0.76, 0.038, 0.009)),
    material("Copper", (0.6, 0.325, 0.118), 0.28, 0.75),
]


def object_make(name, mesh, place=(0, 0, 0)):
    obj = bpy.data.objects.new(name, mesh)
    sc.collection.objects.link(obj)
    obj.location = place
    return obj


def face_cam(name, place, size, power, color):
    l = bpy.data.lights.new(name, "AREA")
    l.energy = power
    l.shape = "DISK"
    l.size = size
    l.color = color
    obj = object_make(name, l, place)
    obj.rotation_euler = (Vector((0, 0, 0)) - obj.location).to_track_quat("-Z", "Y").to_euler()
    return obj


def curve(coords, m, r):
    c = bpy.data.curves.new("Tie", "CURVE")
    c.dimensions = "3D"
    c.bevel_depth = r
    c.bevel_resolution = 3
    s = c.splines.new("POLY")
    s.points.add(len(coords) - 1)
    for v, co in zip(s.points, coords):
        v.co = (*co, 1)
    c.materials.append(m)
    return object_make("Tie", c)


face_cam("Key", (-4, 6, 7), 6, 1280, (1, 0.92, 0.85))
face_cam("Rim", (4, 4, -2), 3, 950, (1, 0.98, 0.95))
face_cam("Blue", (5, -2, 4), 4, 440, (0.8, 0.88, 1))
cam = bpy.data.cameras.new("Window")
sc.camera = object_make("Window", cam, (0, 0, 18))
cam.type = "ORTHO"
bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, -3.45))
bpy.context.object.data.materials.append(material("Desk", (0.81, 0.803, 0.726)))
data = json.loads(Path("tmp/log/geometry.json").read_text())
for i, d in enumerate(data):
    mi = [min(pt[k] for pt in d["verts"]) for k in range(3)]
    ma = [max(pt[k] for pt in d["verts"]) for k in range(3)]
    cam.ortho_scale = max(ma[0] - mi[0], (ma[1] - mi[1]) / 0.8) * 1.11
    sc.camera.location.x = (ma[0] + mi[0]) * 0.5
    sc.camera.location.y = (ma[1] + mi[1]) * 0.5
    mesh = bpy.data.meshes.new("Letters")
    mesh.from_pydata(d["verts"], [], d["faces"])
    mesh.update()
    for m in mats:
        mesh.materials.append(m)
    for p, j in zip(mesh.polygons, d["si"]):
        p.material_index = j
        p.use_smooth = True
    obj = object_make("Letters", mesh)
    sol = obj.modifiers.new("Cut edge", "SOLIDIFY")
    sol.thickness = 0.013
    sol.material_offset_rim = 3
    wires = (
        [curve(co, mats[2 + j], 0.018 - j * 0.011) for j, co in enumerate(d["wires"])]
        if not d["d"].get("off")
        else []
    )
    sc.render.filepath = os.path.abspath(
        "tmp/proof/" + (args[2] if len(args) > 2 else "fold") + str(i) + ".png"
    )
    bpy.ops.render.render(write_still=True)
    for o in [obj, *wires]:
        bpy.data.objects.remove(o, do_unlink=True)
