"""Battle art (Dec 31), the creator's sheets in tools/src-art:
- battle-hamza1.jpg (4 x 3): 0 ready, 1 card raised, 2 card thrown, 3 du'a, 4 dates, 5 water (sitting), 6 bag,
  7 walking away, 8 hit, 9 tired, 10 victory, 11 pointing;
- battle-hamza2.jpg (4 x 3): 0 stone wind-up, 1 stone thrown, 2 staff raised, 3 staff swung, 4 shouting, 5 protecting,
  6 calling for help, 7 "stop!", 8 sandal, 9 pushing, 10 stick lowered (stopping himself), 11 staff ready;
- battle-ghosts.jpg (3 x 7) and battle-ghosts2-5.jpg (3 x 6, 6, 5, 5): one row per vice (GHOST_SHEETS below),
  0 idle, 1 attacking, 2 hit.
Glows and see-through parts painted over the magenta keep a soft transparency (the magenta is taken out of them).
-> assets/art/battle.png + src/graphics/battle-data.js ({key:[x,y,w,h,ax,ay]}, ax/ay = anchor: feet or tail)."""
import json, os
import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def soft(name):
    a = np.array(ImageOps.exif_transpose(Image.open(os.path.join(ROOT, 'tools/src-art', name))).convert('RGB')).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    p = np.minimum(r - g, b - g)
    pink = (p > 30) & (r > 150) & (b > 110)
    al = np.ones(r.shape); al[pink] = np.clip(1 - p[pink] / 255, 0, 1)
    al[al < .14] = 0
    out = a.copy()
    k = pink & (al > 0)
    for c, m in ((0, 255), (1, 0), (2, 255)):          # take the magenta out: F = (C - (1-a) M) / a
        out[..., c][k] = np.clip((a[..., c][k] - (1 - al[k]) * m) / al[k], 0, 255)
    return out, al

def cut(name, cols, rows, min_px=40):
    rgb, al = soft(name); H, W = al.shape
    mask = al > .25; lab, n = nd.label(mask)
    sizes = nd.sum(mask, lab, range(1, n + 1)); cms = nd.center_of_mass(mask, lab, range(1, n + 1))
    cells = {}
    for i in range(n):
        if sizes[i] < min_px: continue
        cy, cx = cms[i]; cc, rr = min(cols - 1, int(cx * cols / W)), min(rows - 1, int(cy * rows / H))
        cells.setdefault((rr, cc), []).append(i + 1)
    out = {}
    for (rr, cc), ids in cells.items():
        big = max(ids, key=lambda i: sizes[i - 1])
        keep = np.isin(lab, [i for i in ids if sizes[i - 1] > sizes[big - 1] * .004])
        keep = nd.binary_dilation(keep, iterations=2) & (al > 0)       # the soft glow around the shapes
        ys, xs = np.where(keep); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        o = np.zeros((y1 - y0, x1 - x0, 4), np.uint8)
        o[..., :3] = rgb[y0:y1, x0:x1].astype(np.uint8); o[..., 3] = (al[y0:y1, x0:x1] * keep[y0:y1, x0:x1] * 255).astype(np.uint8)
        solid = mask[y0:y1, x0:x1] & keep[y0:y1, x0:x1]
        sy, sx = np.where(solid); low = sy > sy.max() - (sy.max() - sy.min()) * .12
        out[(rr, cc)] = (Image.fromarray(o), float(sx[low].mean()), float(sy.max() + 1))
    return out

OUT = {}
def add(key, item, s):
    im, ax, ay = item
    im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
    OUT[key] = (im, round(ax * s, 1), round(ay * s, 1))

HAMZA_H = 112     # standing height in pixels = 56 game units on the 2x canvas
H1 = ['ready', 'cardUp', 'cardThrow', 'dua', 'dates', 'water', 'bag', 'away', 'hit', 'tired', 'win', 'point']
H2 = ['stone1', 'stone2', 'staff1', 'staff2', 'shout', 'protect', 'help', 'stop', 'sandal', 'push', 'stick', 'staffReady']
for name, keys, ref in (('battle-hamza1.jpg', H1, 0), ('battle-hamza2.jpg', H2, 7)):
    c = cut(name, 4, 3); r0 = c[divmod(ref, 4)]; s = HAMZA_H / r0[2]
    for i, k in enumerate(keys): add('h_' + k, c[divmod(i, 4)], s)
GHOST_H = 100     # idle height in pixels = 50 game units
GHOST_SHEETS = [('battle-ghosts.jpg', ['kasal', 'ghafla', 'ghadab', 'kadhib', 'bukhl', 'hasad', 'kibr']),
 ('battle-ghosts2.jpg', ['ghiba', 'namima', 'uff', 'wahn', 'dunya', 'istihza']),          # sheet A (prompts 19)
 ('battle-ghosts3.jpg', ['mansib', 'ihtikar', 'rishwa', 'sabb', 'muruah', 'jahl']),        # sheet B
 ('battle-ghosts4.jpg', ['zulm', 'shakwa', 'kufran', 'unsuriya', 'tasarru']),              # sheet C
 ('battle-ghosts5.jpg', ['zann', 'waqt', 'dhikr', 'suhba', 'bidaa'])]                      # sheet D
for sheet, GHOSTS in GHOST_SHEETS:
  c = cut(sheet, 3, len(GHOSTS))
  for rr, v in enumerate(GHOSTS):
      idle = c[(rr, 0)]; s = GHOST_H / idle[0].height
      for f in range(3):
          im, ax, ay = c[(rr, f)]
          if f == 1: ax = im.width - idle[0].width / 2          # attacking: the body is at the right, the breath goes left
          else: ax = im.width / 2
          add(f'g_{v}{f}', (im, ax, im.height), s)
W = 1400; x = y = rh = 0; rects = {}; pl = []
for k, (im, ax, ay) in OUT.items():
    if x + im.width > W: x = 0; y += rh + 2; rh = 0
    rects[k] = [x, y, im.width, im.height, ax, ay]; pl.append((im, x, y)); x += im.width + 2; rh = max(rh, im.height)
S = Image.new('RGBA', (W, y + rh), (0, 0, 0, 0))
for im, xx, yy in pl: S.paste(im, (xx, yy))
S.save(os.path.join(ROOT, 'assets/art/battle.png'))
open(os.path.join(ROOT, 'src/graphics/battle-data.js'), 'w').write(
    "/* src/graphics/battle-data.js — generated by tools/cut-battle.py. Do not edit by hand.\n"
    "   h_<pose> Hamza seen from behind, g_<vice><0 idle, 1 attacking, 2 hit> the vices as ghosts.\n"
    "   [x,y,w,h,ax,ay] in assets/art/battle.png, pixels at 2 per game unit; ax,ay = the feet / the tail.\n"
    "   (All files share one scope and load in the order of src/manifest.json.) */\n"
    "const BATTLEDATA=" + json.dumps(rects, separators=(',', ':')) + ";\n")
print(S.size, len(rects))
