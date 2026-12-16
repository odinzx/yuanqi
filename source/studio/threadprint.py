"""Crop transparent side margins only. Position of the eyelet is exactly (50%, 87.5%)."""
import sys
from pathlib import Path
from PIL import Image

name=sys.argv[1] if len(sys.argv)>1 else "retail"
for i in range(2):
    with Image.open(f"tmp/proof/{name}-{i}.png") as src:
        w=src.width
        assert w==src.height and w%8==0
        x0,_,x1,_=src.getbbox()
        assert x0>w//4 and x1<3*w//4
        crop=src.crop((w//4,0,3*w//4,w))
        crop.save(Path(f"assets/atelier/knot{i}.webp"),quality=94,method=6,exact=True)

