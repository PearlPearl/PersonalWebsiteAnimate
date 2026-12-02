"""Bake a transparent field around the owner's existing silhouette, in portrait source pixels."""
from pathlib import Path
import math
import random

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

root = Path(__file__).resolve().parents[1]
source = Image.open(root / "public/art/sculpture.webp").getchannel("G")
# Suppress the original isolated flecks before locating the cheek, forehead and beard edges.
density = np.asarray(source.filter(ImageFilter.GaussianBlur(9)))
rng = random.Random(8735)
width, height = 1200, 1020
ox, oy = 300, 135
yy, xx = np.mgrid[:height, :width]
# A diagonal turbulent dust lane crossing behind the head. Fade every edge of the plate.
noise = np.zeros((height, width))
for size, weight in [(7, .45), (17, .28), (43, .17), (97, .10)]:
    knots = Image.frombytes("L", (size, size), rng.randbytes(size * size))
    noise += np.asarray(knots.resize((width, height), Image.Resampling.BICUBIC)) / 255 * weight
axis = yy - (765 - .47 * xx + 34 * np.sin(xx / 125))
lane = np.exp(-(axis / (48 + 100 * noise)) ** 2)
fade = np.sin(math.pi * xx / width)**1.2 * np.sin(math.pi * yy / height)**1.2
alpha = np.clip((noise - .26) * 160 * lane * fade, 0, 84).astype('uint8')
plate = Image.new("RGBA", (width, height), (43, 121, 143))
plate.putalpha(Image.fromarray(alpha))
points = Image.new("RGBA", plate.size)
draw = ImageDraw.Draw(points)
for _ in range(4400):
    row = rng.randrange(38, 697)
    edge = np.flatnonzero(density[row] > 34)
    if not edge.size:
        continue
    side = 1 if rng.random() < .68 else -1
    start = edge[-1] if side == 1 else edge[0]
    travel = rng.expovariate(1 / 95)
    x = ox + start + side * travel
    y = oy + row - side * travel * .42 + math.sin(row / 34 + travel / 66) * travel * .12
    if not (2 < x < width-2 and 2 < y < height-2):
        continue
    r = .35 + rng.random()**4 * 1.6
    intensity = rng.uniform(.3, 1) * math.exp(-travel / 290) * fade[int(y), int(x)]
    color = rng.choice([(110, 210, 213), (105, 158, 187), (178, 217, 223), (84, 152, 178)])
    draw.ellipse((x-r,y-r,x+r,y+r), fill=(*color, int(190 * intensity)))
# Asymmetric streams extend from the temple, jaw and beard into the dust lane.
# Vary the widths along each stream so the silhouette has gaps and quiet regions.
for row, side, length, rise in [(163, 1, 365, -160), (325, 1, 295, -126),
                                (587, -1, 275, 132), (663, 1, 216, 38)]:
    edge = np.flatnonzero(density[row] > 34)
    start = edge[-1] if side == 1 else edge[0]
    for _ in range(320):
        t = rng.random() ** 1.45
        x = ox + start + side * length * t + rng.gauss(0, 6 + 13*t)
        y = oy + row + rise*t + 18*math.sin(5*t) + rng.gauss(0, 4 + 23*t)
        if not (2 < x < width-2 and 2 < y < height-2):
            continue
        r = .55 + rng.random()**4 * 1.8
        a = int(rng.uniform(45, 190) * (1-t*.65) * fade[int(y), int(x)])
        draw.ellipse((x-r,y-r,x+r,y+r), fill=(126, 211, 222, a))
plate = Image.alpha_composite(plate, points)
# A common scattering tint gives the quiet gradients and fine grain one
# compact alpha channel. Normal compositing avoids a large screen-blend pass.
resized = plate.resize((800, 680), Image.Resampling.LANCZOS)
luminance = np.asarray(resized.getchannel("G"), dtype=float) / 213
coverage = np.asarray(resized.getchannel("A")) * luminance
tinted = Image.new("RGBA", resized.size, (103, 213, 224))
tinted.putalpha(Image.fromarray((np.rint(coverage / 3) * 3).clip(0,255).astype("uint8")))
tinted.save(root / "public/galaxy/origin-dust.webp", quality=60, method=6)
