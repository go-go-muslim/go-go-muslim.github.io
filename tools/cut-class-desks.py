"""The pupils at their desks, seen from behind (Dec 31): the creator's sheet tools/src-art/class-desks.jpg,
7 kids x 3 rows (row 1 sitting, row 2 raising the hand, row 3 writing), each drawn with their desk and chair.
Columns: 0 curly hair (light-blue shirt), 1 pigtails (yellow), 2 red cap (green hoodie), 3 teal hijab (lilac),
4 Anas (navy hoodie), 5 cream turban (olive), 6 spiky hair (orange).
Some pupils wear recoloured clothes outside (tools/cut-cast2.py VARIANTS); the same recolours are applied here,
only above the chair back so the desk and the chair keep their colours.
Every frame is cut in the same box, anchored at the bottom centre (the chair legs), so the frames line up.
-> assets/art/class-desks.png + src/graphics/class-desks-data.js"""
import json, os, colorsys
import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
a = np.array(ImageOps.exif_transpose(Image.open(os.path.join(ROOT, 'tools/src-art/class-desks.jpg'))).convert('RGB')).astype(int)
H, W = a.shape[:2]; COLS, ROWS = 7, 3
r, g, b = a[..., 0], a[..., 1], a[..., 2]
mag = (r > 140) & (b > 140) & (g < 130) & (r - g > 60) & (b - g > 60)
fg = nd.binary_opening(~mag, iterations=1)

def row_masks(rr):
    """the 7 kids of one row, found as clusters of shapes (the sheet is not on an even grid)"""
    y0, y1 = rr * H // ROWS, (rr + 1) * H // ROWS
    sub = fg[y0:y1]; lab, k = nd.label(sub)
    sz = nd.sum(sub, lab, range(1, k + 1)); objs = nd.find_objects(lab)
    big = [i for i in range(k) if sz[i] > 400]
    spans = sorted([(objs[i][1].start, objs[i][1].stop, i) for i in big])
    groups = []
    for x0, x1, i in spans:
        if groups and x0 < groups[-1][1] + 6: groups[-1][1] = max(groups[-1][1], x1); groups[-1][2].append(i)
        else: groups.append([x0, x1, [i]])
    groups = sorted(groups, key=lambda g_: -sum(sz[i] for i in g_[2]))[:COLS]
    groups.sort(key=lambda g_: g_[0])
    out = []
    for x0, x1, ids in groups:
        keep = np.isin(lab, [i + 1 for i in ids]); keep = nd.binary_fill_holes(keep) & ~mag[y0:y1]
        full = np.zeros((H, W), bool); full[y0:y1] = keep; out.append(full)
    assert len(out) == COLS, len(out)
    return out

M = {}
for rr in range(ROWS):
    for cc, m in enumerate(row_masks(rr)): M[(rr, cc)] = m
# anchor of every frame: bottom of the chair legs, centre of the lower part (desk and chair legs)
anc = {}
for k, m in M.items():
    ys, xs = np.where(m); yb = ys.max(); low = ys > yb - (yb - ys.min()) * .3
    anc[k] = (int(round(xs[low].mean())), int(yb))
L = max(anc[k][0] - np.where(m)[1].min() for k, m in M.items()) + 2
R = max(np.where(m)[1].max() - anc[k][0] for k, m in M.items()) + 2
T = max(anc[k][1] - np.where(m)[0].min() for k, m in M.items()) + 2
desk = float(np.median([np.ptp(np.where(M[(0, c)])[1]) for c in range(COLS)]))
# the top of the chair back, measured on the first kid (light shirt, easy to tell from the chair)
m0 = M[(0, 0)]; ax, ay = anc[(0, 0)]
hsv = np.array([[colorsys.rgb_to_hsv(*(px / 255)) for px in row] for row in a[ay - T:ay + 1, ax - L:ax + R + 1]])
chair = (hsv[..., 0] > .58) & (hsv[..., 0] < .66) & (hsv[..., 1] > .45) & (hsv[..., 2] > .35) & (hsv[..., 2] < .8)
rowsC = np.where(chair[:, L - 12:L + 12].sum(1) > 12)[0]
top = next(int(rowsC[i]) for i in range(len(rowsC) - 4) if rowsC[i + 4] - rowsC[i] == 4)   # first run of 5 rows (skips shirt shading)
CHAIR_TOP = T - top          # pixels above the anchor
print('box', L, R, T, 'desk', desk, 'chair top', CHAIR_TOP)

def recolour(img, rules, above):
    """img: HxWx4 uint8; rules: [(dh, predicate(h,s,v)[, value factor])], applied in order, only to rows above `above`."""
    o = img.copy(); f = o[..., :3].astype(float) / 255
    for rule in rules:
        dh, pred = rule[0], rule[1]; vm = rule[2] if len(rule) > 2 else 1
        for y in range(min(above, o.shape[0])):
            for x in range(o.shape[1]):
                if o[y, x, 3] == 0: continue
                h, s, v = colorsys.rgb_to_hsv(*f[y, x])
                if pred(h, s, v):
                    rr_, gg, bb = colorsys.hsv_to_rgb((h + dh) % 1, s, min(1, v * vm)); f[y, x] = (rr_, gg, bb)
    o[..., :3] = np.clip(f * 255, 0, 255).astype(np.uint8); return o

def frame(rr, cc):
    m = M[(rr, cc)]; x, y = anc[(rr, cc)]
    box = np.zeros((T + 1, L + R + 1, 4), np.uint8)
    ys0, xs0 = y - T, x - L
    sl = (slice(max(0, ys0), y + 1), slice(max(0, xs0), x + R + 1))
    part = a[sl]; mm = m[sl]
    oy, ox = sl[0].start - ys0, sl[1].start - xs0
    box[oy:oy + part.shape[0], ox:ox + part.shape[1], :3] = part
    box[oy:oy + part.shape[0], ox:ox + part.shape[1], 3] = mm * 255
    e = (box[..., 3] > 0) & ~nd.binary_erosion(box[..., 3] > 0, iterations=2); px = box[e].astype(int)
    px[:, 0] = np.minimum(px[:, 0], px[:, 1] + 60); px[:, 2] = np.minimum(px[:, 2], px[:, 1] + 60); box[e] = px.astype(np.uint8)
    return box

# who sits at which desk: [key, column, recolour rules]
KIDS = [
 ('lina', 1, []),
 ('nora', 1, [(.8, lambda h, s, v: .1 < h < .2 and s > .45)]),                              # yellow dress -> pink
 ('sara', 3, [(.5, lambda h, s, v: .4 < h < .56 and s > .25)]),                              # teal hijab -> rose
 ('hiba', 3, [(.14, lambda h, s, v: .4 < h < .56 and s > .25), (.32, lambda h, s, v: .68 < h < .84 and s > .12)]),
 ('ayoub', 0, [(-.25, lambda h, s, v: .5 < h < .6 and s > .18 and v > .78)]),               # light-blue shirt -> green
 ('rayan', 6, [(.55, lambda h, s, v: .02 < h < .11 and s > .7 and v > .86)]),               # orange t-shirt -> blue
 ('youssef', 5, []),
 ('anas', 4, []),
 ('karim', 4, [(-.53, lambda h, s, v: .55 < h < .72 and s > .3 and v < .75, 1.75)]),         # navy hoodie -> ochre, like his shirt
]
SCALE = 3 * 20 / desk          # 3 px for each game unit; a desk is 20 units wide
OUT = {}
for key, col, rules in KIDS:
    for rr in range(ROWS):
        fr = frame(rr, col)
        if rules: fr = recolour(fr, rules, T - CHAIR_TOP)
        im = Image.fromarray(fr); im = im.resize((round(im.width * SCALE), round(im.height * SCALE)), Image.LANCZOS)
        al = np.array(im); al[..., 3] = np.where(al[..., 3] > 110, 255, 0); OUT[f'{key}{rr}'] = Image.fromarray(al)
fw, fh = next(iter(OUT.values())).size
per = 6; S = Image.new('RGBA', (per * (fw + 2), ((len(OUT) + per - 1) // per) * (fh + 2)), (0, 0, 0, 0)); rects = {}
for i, (k, im) in enumerate(OUT.items()):
    x, y = (i % per) * (fw + 2), (i // per) * (fh + 2); S.paste(im, (x, y)); rects[k] = [x, y, fw, fh]
S.save(os.path.join(ROOT, 'assets/art/class-desks.png'))
meta = {'ax': round(L * SCALE), 'unit': 3}
open(os.path.join(ROOT, 'src/graphics/class-desks-data.js'), 'w').write(
    "/* src/graphics/class-desks-data.js — generated by tools/cut-class-desks.py. Do not edit by hand.\n"
    "   {kid}{0 sitting, 1 hand raised, 2 writing}: [x,y,w,h] in assets/art/class-desks.png; ax = anchor x (chair legs),\n"
    "   the anchor is the bottom of the frame; unit = pixels per game unit.\n"
    "   (All files share one scope and load in the order of src/manifest.json.) */\n"
    "const DESKDATA=" + json.dumps(rects, separators=(',', ':')) + ";\nconst DESKMETA=" + json.dumps(meta) + ";\n")
print(S.size, len(rects), 'frame', fw, fh)
