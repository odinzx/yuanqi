"""Bake the two paper faces from the same mesh used in the browser."""

import json
from pathlib import Path
import os
import sys

import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1 :]
w = int(args[0]) if args else 960
samples = int(args[1]) if len(args) > 1 else 14
tag = args[2] if len(args) > 2 else "sample"
os.makedirs("tmp/proof", exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
sc.cycles.samples = samples
sc.cycles.max_bounces = 4
sc.cycles.diffuse_bounces = 3
sc.cycles.use_denoising = True
sc.render.resolution_x = w
sc.render.resolution_y = round(w * 0.8)
sc.render.resolution_percentage = 100
sc.render.image_settings.file_format = "PNG"
sc.view_settings.view_transform = "AgX"
sc.view_settings.look = "AgX - Medium High Contrast"
sc.world = bpy.data.worlds.new("Sky")
sc.world.use_nodes = True
sc.world.node_tree.nodes["Background"].inputs[0].default_value = (0.53, 0.55, 0.57, 1)


def material(name, rgb, rough=0.53, metal=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value = (*rgb, 1)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Metallic"].default_value = metal
    return m


mats = [
    material("Cotton", (0.818, 0.774, 0.651)),
    material("Ink", (0.008, 0.036, 0.041)),
    material("Cinnabar", (0.71, 0.035, 0.007)),
    material("Copper", (0.61, 0.337, 0.142), 0.33, 0.73),
    material("Twine", (0.68, 0.022, 0.009)),
    material("Edge", (0.923, 0.87, 0.73)),
    material("Spine", (0.10, 0.097, 0.077)),
    material("Pin", (0.8, 0.478, 0.187), 0.18, 0.8),
    material("Ribbon", (0.69, 0.026, 0.011), 0.37),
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


face_cam("Key", (-4, 6, 7), 5.7, 1370, (1, 0.945, 0.875))
face_cam("Rim", (4.6, 4, -1.6), 3, 970, (1, 0.98, 0.92))
face_cam("Blue", (5, -2, 4), 4.4, 406, (0.8, 0.88, 1))
cam = bpy.data.cameras.new("Window")
sc.camera = object_make("Window", cam, (0, 0, 18))
cam.type = "ORTHO"
cam.ortho_scale = 8.35
sc.camera.location.y = -0.20
bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, -3.85))
bpy.context.object.data.materials.append(material("Desk", (0.81, 0.803, 0.726)))
data = json.loads(Path("tmp/log/stack.json").read_text())
mesh = bpy.data.meshes.new("Letters")
group = lambda arr: list(zip(*(iter(arr),) * 3))
mesh.from_pydata(group(data["xyz"]), [], data["faces"])
mesh.update()
for m in mats:
    mesh.materials.append(m)
for p, j in zip(mesh.polygons, data["tints"]):
    p.material_index = j
    p.use_smooth = True
mesh.normals_split_custom_set_from_vertices(group(data["norm"]))
obj = object_make("Letters", mesh)
if "--only-bake" not in args:
    sc.render.filepath = os.path.abspath("tmp/proof/" + tag + ".png")
    bpy.ops.render.render(write_still=True)
if "--bake" in args or "--only-bake" in args:
    sc.cycles.samples = int(args[3])
    uv = mesh.uv_layers.new(name="Leaves")
    tx = data["tex"]
    for p in mesh.polygons:
        for li in p.loop_indices:
            k = 4 * mesh.loops[li].vertex_index + 2
            uv.data[li].uv = tx[k : k + 2] if p.material_index < 3 else (0, 0)
    book = data["printSize"]
    im = bpy.data.images.new(
        "Press proof",
        width=book["col"] * book["width"],
        height=book["row"] * book["height"],
        alpha=False,
        float_buffer=True,
    )
    for m in mats:
        node = m.node_tree.nodes.new(type="ShaderNodeTexImage")
        node.image = im
        m.node_tree.nodes.active = node
        node.select = True
    bpy.ops.object.select_all(action="DESELECT")
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    sc.render.bake.margin_type = "EXTEND"
    sc.render.bake.margin = 3
    bpy.ops.object.bake(
        type="COMBINED", pass_filter={"DIRECT", "INDIRECT", "DIFFUSE", "GLOSSY", "COLOR"}, margin=3
    )
    im.save_render(filepath=os.path.abspath("tmp/log/light.png"), scene=sc)
    print("OK written light")
