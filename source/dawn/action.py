"""Cameras for 清晨五点. 24fps, 1 Blender unit = 0.065m.
First run dawn/bind.mjs and studio/bellfont.py.
-- 720 5 scout 0 2 24      triple proof strip
-- 1920 16 plate 0 2       print the three shots
"""

import math
import sys
from pathlib import Path
from math import radians
from mathutils import Vector as V, Matrix
import bpy

sys.path.insert(0, str(Path("dawn").resolve()))
import stage as s
from stage import b

ratio = 16 / 9


def mix(a, c, x):
    return a * (1 - x) + c * x


def ease(t):
    t = b.sat(t)
    return t * t * t * (10 + t * (-15 + 6 * t))


def scene(sc):
    sc.cycles.seed = 508
    sc.cycles.max_bounces = 4
    sc.cycles.diffuse_bounces = 2
    sc.cycles.glossy_bounces = 3
    sc.cycles.adaptive_threshold = 0.025
    sc.cycles.use_adaptive_sampling = False
    sc.cycles.use_denoising = True
    sc.render.use_persistent_data = True
    sc.render.resolution_x = b.w
    sc.render.resolution_y = round(b.w / ratio)
    sc.render.image_settings.compression = 26
    sc.unit_settings.scale_length = 0.065
    return sc


def set_lens(sc, p, target, frame, dist, focus, f_stop):
    s.camera(p, target, frame, ratio, dist)
    cam = sc.camera.data
    cam.clip_start = 0.046
    cam.dof.use_dof = True
    cam.dof.focus_distance = (sc.camera.location - focus).dot(p @ V((0.0, 0.0, 1.0)))
    # Render units are 65mm: Blender's 1m units require adapting the physical stop
    cam.dof.aperture_fstop = f_stop * 0.065
    cam.dof.aperture_blades = 9
    cam.dof.aperture_rotation = radians(11)
    cam.dof.aperture_ratio = 1.0


def base(u=0, show_cord=False):
    sc = s.sc = b.sc = b.reset()
    b.stage()
    for o in sc.objects:
        if o.type == "LIGHT":
            o.location.z += max(0.0, (4.56 if o.name == "Horizon" else 2.71) - o.location.z)
            o.data.energy *= {
                "Warm ceiling": 0.38,
                "Lamp": 0.64,
                "Night window": 0.45,
                "Dawn": 0.741,
                "Near": 0.53,
            }.get(o.name, 1.0)
    b.night.node_tree.nodes.get("Principled BSDF").inputs["Base Color"].default_value = (
        0.0025,
        0.0112,
        0.019,
        1,
    )
    b.case(b.smooth(b.sat(4.7 * u)))
    wheel = b.dial()
    plug = b.handset(u)
    if show_cord:
        b.cord(plug, u)
    s.spot(
        "The blue hour",
        (4.15, -0.923, 4.09),
        (0.0, -0.2, 1.76),
        0.662,
        3.4,
        149,
        (0.158, 0.52, 1.0),
        0.71,
    )
    sc.view_settings.exposure = -0.31
    return scene(sc), wheel.location + wheel.rotation_euler.to_matrix() @ V((0, 0, 0.265))


def closeup(sc, origin, t):
    # An oblique move into the brass escutcheon. Focus passes from the
    # clamping screw to the room number. Keep the id readable on the hold.
    q = mix(t, ease(t), 0.47)
    p = s.view(mix(39, 14, q), mix(29, 51, q)) @ Matrix.Rotation(radians(mix(-13, -3, q)), 3, "Z")
    frame = mix(0.995, 2.085, q)
    aim = origin + p @ V((mix(0.337, -0.195, q), mix(-0.012, 0.018, q), 0))
    r = ease((t - 0.1) / 0.58)
    focus = origin + V((0.685 * (1 - r), -0.108 * (1 - r), 0.076 * (1 - r)))
    set_lens(sc, p, aim, frame, frame * 2.2, focus, mix(5, 5.68, q))
    sc.view_settings.exposure = mix(-0.68, -0.28, ease(t))
    return sc


def pickup(t):
    lift = b.sat((t - 0.204) / 0.52)
    sc, dial = base(lift, True)
    q = mix(t, ease(t), 0.57)
    p = s.view(mix(23.0, 14.5, q), mix(43, 34, q))
    frame = mix(11.91, 13.342, q)
    target = p @ V((1.462, mix(0.51, 1.044, q), 0.41))
    focus = dial.lerp(V((-0.33, 0.74, 2.22 + 1.4 * lift)), ease((t - 0.16) / 0.46))
    set_lens(sc, p, target, frame, frame * 1.77, focus, 8.9)
    return sc


def unspool(sc, parts, t):
    P, look, w, ry, dist, pts, center, rot, scale = parts

    def p(x, y, z):
        return P @ V((x, y, z))

    # Move against the wire. Finish on the exact composition of the folio.
    q = ease(t)
    h = ease((t - 0.06) / 0.56)
    r = ease((t - 0.423) / 0.577)
    ratio0 = ease((t - 0.199) / 0.801)
    # the first section is the jack and the soft lead-in to the gutter
    v = min(len(pts) - 2, (0.117 + 5.51 * h) / (pts[1] - pts[0]).length)
    origin = pts[int(v)].lerp(pts[int(v) + 1], v - int(v))
    axis = s.view(mix(-16, 11, q), mix(29, 42, q)) @ Matrix.Rotation(radians(7 * (1 - q)), 3, "Z")
    width = math.exp(mix(math.log(1.69), math.log(22.728), 0.37 * h + 0.63 * r))
    target = origin.lerp(look + p(-5.268, 0, 0), r)
    focus = origin.lerp(look, r)
    distance = width * mix(2.26, 5.51, ratio0)
    set_lens(sc, axis, target, width, distance, focus, mix(6, 14, q))
    return sc


def expose(sc, n, direct):
    # Physical 135-degree shutter. Blur belongs to the moving camera, not a
    # post-process over the 2D output. Focus and iris are set on each frame.
    for j in range(n):
        direct(j / (n - 1))
        for prop in ("location", "rotation_euler"):
            sc.camera.keyframe_insert(data_path=prop, frame=j + 1)
        sc.camera.data.keyframe_insert(data_path="lens", frame=j + 1)
    sc.render.use_motion_blur = True
    sc.render.motion_blur_shutter = 0.375
    sc.render.fps = 24
    sc.frame_start = 1
    sc.frame_end = n


def devices():
    options = bpy.context.preferences.addons["cycles"].preferences
    try:
        options.compute_device_type = "METAL"
    except TypeError:
        return False
    got = options.get_devices_for_type("METAL")
    print("Metal rendering available:", [device.type for device in got], flush=True)
    if any(d.type == "METAL" for d in got):
        for d in got:
            d.use = d.type == "METAL"
        return True
    return False


hardware = "gpu" in b.name and devices()
total = [102, 102, 168]
step = int(b.args[5]) if len(b.args) > 5 else 1
where = Path("tmp/rushes") / b.name
where.mkdir(exist_ok=True, parents=True)
for shot in range(b.start, b.end + 1):
    frames = list(range(0, total[shot], step))
    if frames[-1] != total[shot] - 1:
        frames.append(total[shot] - 1)
    if len(b.args) > 6:
        frames = [f for f in frames if int(b.args[6]) <= f <= int(b.args[7])]
    parts = None
    for i in frames:
        suffix = f"{shot}-{i:03d}.png"
        dest = where / suffix
        if dest.exists() and dest.stat().st_size > 12000:
            continue
        print("Camera", shot, i, flush=True)
        t = i / (total[shot] - 1)
        if shot == 0:
            if not parts:
                parts = base()
                expose(s.sc, total[shot], lambda u: closeup(*parts, u))
            s.sc.frame_set(i + 1)
            sc = closeup(*parts, t)
        if shot == 1:
            sc = pickup(t)
        if shot == 2:
            if not parts:
                parts = s.setup(15)
                scene(s.sc)
                expose(s.sc, total[shot], lambda u: unspool(s.sc, parts, u))
            s.sc.frame_set(i + 1)
            sc = unspool(s.sc, parts, t)
        if hardware:
            options = bpy.context.preferences.addons["cycles"].preferences
            options.compute_device_type = "METAL"
            for d in options.get_devices_for_type("METAL"):
                d.use = d.type == "METAL"
            sc.cycles.device = "GPU"
        sc.render.filepath = str((where / ("exposing-" + suffix)).resolve())
        bpy.ops.render.render(write_still=True)
        Path(sc.render.filepath).replace(dest)
