"""Makes the looping landing-page video from the still hero photo.

    python3 scripts/hero-video.py          (needs numpy, scipy, Pillow, ffmpeg)
    python3 scripts/hero-video.py masks    out.png  (only a preview of what moves)

Clouds drift across the sky and the trees sway. Everything else, the person
included, is the untouched photo in every frame. The polygons below are traced
on hero-color-1086.jpg, so a new photo needs new polygons.
"""
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

IMG = Path(__file__).resolve().parent.parent / 'public/assets/img'
W, H = 1086, 1448
FPS, SECONDS = 24, 12
DRIFT = 220          # px the clouds travel per loop
SWAY = 3.2           # px the tree tops move

photo = np.asarray(Image.open(IMG / 'hero-color-1086.jpg').convert('RGB')).astype(np.float32)
r, g, b = photo[..., 0], photo[..., 1], photo[..., 2]
lum = photo @ np.float32([0.299, 0.587, 0.114])
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)


def polygon(points):
    im = Image.new('L', (W, H))
    ImageDraw.Draw(im).polygon(points, fill=255)
    return np.asarray(im) > 0


# Generous outline of the person: never moves
person = polygon([(415, 520), (440, 465), (500, 430), (570, 425), (640, 450), (690, 500), (702, 580), (668, 650),
                  (650, 720), (760, 780), (770, 1000), (740, 1448), (200, 1448), (225, 1000), (290, 790), (350, 715), (470, 690), (455, 600)])
mountain = polygon([(630, 625), (655, 588), (700, 572), (745, 576), (795, 563), (845, 572), (905, 603), (1005, 668), (1005, 720), (630, 720)])

# Sky: blue or cloud-coloured pixels connected to the top of the photo
key = (lum > 100) & (b > r * 0.86) & (yy < 672) & ~mountain
labels, _ = nd.label(key)
sky = labels == labels[5, W // 2]
sky = nd.binary_dilation(nd.binary_erosion(sky, border_value=1))
around = nd.binary_dilation(person, iterations=25)      # loose hair strands stay part of the photo
sky |= nd.binary_fill_holes(sky) & ~around & (yy < 560) & (xx > 150)      # warm cloud highlights
sky_soft = nd.gaussian_filter(nd.binary_erosion(sky, iterations=2, border_value=1).astype(np.float32), 1.6)

# Trees: dark or green pixels in the band behind the wall
trees = (g > b * 1.08) & (lum < 150) & (yy > 615) & (yy < 800) & ~person & ~mountain
trees = nd.binary_opening(nd.binary_closing(trees, iterations=4), iterations=4)
tree_soft = nd.gaussian_filter(trees.astype(np.float32), 7) * ~nd.binary_dilation(person, iterations=4)
tree_soft *= np.clip((790 - yy) / 90, 0, 1)      # still at the wall, free at the top

if len(sys.argv) > 2 and sys.argv[1] == 'masks':
    view = photo.copy()
    view[..., 0] += 150 * sky_soft
    view[..., 1] += 150 * tree_soft
    Image.fromarray(view.clip(0, 255).astype(np.uint8)).save(sys.argv[2])
    sys.exit()

# Sky without anything in front of it: fill the holes from the surrounding sky
solid = nd.binary_erosion(sky, iterations=8, border_value=1)
solid[around] = False
solid[365:, :150] = False      # phone tower and building
solid[590:, 960:] = False      # lamp posts
near = nd.distance_transform_edt(~solid, return_distances=False, return_indices=True)
filled = photo[near[0], near[1]]
blur = np.stack([nd.gaussian_filter(filled[..., c], 14) for c in range(3)], -1)
hole = nd.gaussian_filter((~solid).astype(np.float32), 5)[..., None]
plate = (filled * (1 - hole) + blur * hole)[:700]


def shifted(dx):
    """The sky moved right by dx (sub-pixel), edges mirrored"""
    x = np.abs(np.arange(W) - dx)
    x = np.where(x > W - 1, 2 * (W - 1) - x, x)
    i = np.minimum(x.astype(int), W - 2)
    f = (x - i).astype(np.float32)[None, :, None]
    return plate[:, i] * (1 - f) + plate[:, i + 1] * f


def frame(n):
    t = n / (FPS * SECONDS)
    out = photo.copy()
    # Two copies of the drifting sky, half a loop apart, fade into each other:
    # each one jumps back to its start only while it is invisible
    p, q = t % 1, (t + 0.5) % 1
    w = np.sin(np.pi * p) ** 2
    drift = shifted((p - 0.5) * DRIFT) * w + shifted((q - 0.5) * DRIFT) * (1 - w)
    a = sky_soft[:700, :, None]
    out[:700] = out[:700] * (1 - a) + drift * a
    # Trees: a wave whose terms all repeat a whole number of times per loop
    c = 2 * np.pi * t
    band = slice(590, 810)
    wx = SWAY * (np.sin(3 * c + xx[band] / 38) + 0.5 * np.sin(5 * c + xx[band] / 17 + yy[band] / 23))
    wy = 0.35 * SWAY * np.sin(4 * c + xx[band] / 29)
    m = tree_soft[band]
    at = [yy[band] - band.start + wy * m, xx[band] + wx * m]
    src = out[band].copy()
    moved = np.stack([nd.map_coordinates(src[..., k], at, order=1, mode='nearest') for k in range(3)], -1)
    on = (m > 0.01)[..., None]
    out[band] = np.where(on, moved, src)
    return out.clip(0, 255).astype(np.uint8).tobytes()


def encoder(width, crf):
    return subprocess.Popen([
        'ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
        '-vf', f'scale={width}:-2:out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf),
        '-threads', '3', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
        '-movflags', '+faststart', '-an', str(IMG / f'hero-loop-{width}.mp4')], stdin=subprocess.PIPE)


outs = [encoder(1086, 24), encoder(720, 25)]
total = FPS * SECONDS
with ThreadPoolExecutor(5) as pool:
    for start in range(0, total, 20):            # small batches keep memory low
        for data in pool.map(frame, range(start, min(total, start + 20))):
            for o in outs:
                o.stdin.write(data)
for o in outs:
    o.stdin.close()
    if o.wait():
        sys.exit('ffmpeg failed')
