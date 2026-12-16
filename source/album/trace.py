"""Export only the visible running lengths of the actual red line from camera 15.
Coordinates in the deployed artwork's 4480 x 2520 coordinate system.
"""

import sys, json
from pathlib import Path
from mathutils import Vector as V

sys.path.insert(0, str(Path("dawn").resolve()))
import stage
import bpy

P, look, ww, ratio, dist, pts, center, rot, scale = stage.setup(15)
look += P @ V((-5.268, 0.0, 0.0))
normal = P @ V((0, 0, 1))
t = P.transposed()
scene = stage.sc
bpy.context.view_layer.update()
dep = bpy.context.evaluated_depsgraph_get()
hits = []
s = 0.0
prev = None
for index, q in enumerate(pts):
    p = t @ (q - look)
    x, y = 2240 + 4480 * p.x / 22.728, 1260 - 4480 * p.y / 22.728
    if index:
        s += (q - pts[index - 1]).length
    hit, loc, n, tri, o, m = scene.ray_cast(dep, q + normal * 20, -normal, distance=20.17)
    shown = hit and ((o.name.startswith(("Core", "Four strands"))) or (loc - q).length < 0.056)
    hits.append([round(x, 2), round(y, 2), int(shown), round(s, 4)])
    if s > 17.54:
        break
print("Cord samples (total, visible)", len(hits), sum(row[2] for row in hits))
for row in hits[::112]:
    print(row)
Path("album/trace.json").write_text(json.dumps(hits, separators=(",", ":")))
