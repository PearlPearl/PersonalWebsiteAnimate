"""Bake 64 evenly spaced longitudes using the focused sphere's actual material and illumination."""
import runpy
from pathlib import Path
import numpy as np
from PIL import Image
model = runpy.run_path(str(Path(__file__).with_name("make-planets.py")))
out = model["OUTPUT"]
for key, _, *material in model["MATERIALS"]:
    source = np.asarray(Image.open(out / (key + "-surface.webp")).convert("RGB"))
    sheet = Image.new("RGBA", (1536,1536))
    for index in range(64):
        texture = np.roll(source, index * 16, axis=1)
        image = model["sprite"](texture, *material, size=192)
        sheet.paste(image, (index % 8 * 192, index // 8 * 192))
    sheet.save(out / (key + "-spin.webp"), quality=73, method=4)
