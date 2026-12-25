#!/usr/bin/env python3
"""Cut the creator's new character sheets into game sprites.

  python3 tools/cut-people2.py

Reads  assets/art/people2.png   (15 villagers x 5 poses: front, lying, cross-legged, chair, side-sitting)
       assets/art/strongman.png (Abololy: walking views, sleeping, sitting, cycling, flexing...)
Writes assets/art/people2-sprites.png, assets/art/abololy.png and src/graphics/people2-data.js
(rectangles + leg measurements used by graphics/walk-animation.js).

The sheets have a black background: every dark pixel connected to the edge of a figure's box
becomes transparent, so dark outlines inside the figure are kept.
Needs Pillow, numpy and scipy.
"""
import json, os
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ART = os.path.join(ROOT, 'assets', 'art')


def boxes_of(arr):
    mask = arr.max(axis=2) > 28
    mask = ndimage.binary_closing(mask, iterations=2)
    lab, _ = ndimage.label(mask)
    out = []
    for s in ndimage.find_objects(lab):
        y0, y1, x0, x1 = s[0].start, s[0].stop, s[1].start, s[1].stop
        if (x1 - x0) * (y1 - y0) >= 400:
            out.append((x0, y0, x1 - x0, y1 - y0))
    return out


def cut(arr, box, pad=2):
    """RGBA crop with the black background removed (flood fill from the border)."""
    x, y, w, h = box
    H, W = arr.shape[:2]
    x0, y0, x1, y1 = max(0, x - pad), max(0, y - pad), min(W, x + w + pad), min(H, y + h + pad)
    c = arr[y0:y1, x0:x1].astype(int)
    dark = c.max(axis=2) < 40
    lab, _ = ndimage.label(dark)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(edge))
    a = np.where(bg, 0, 255).astype(np.uint8)
    # soften: dark pixels touching the background become half transparent
    near = ndimage.binary_dilation(bg) & ~bg & (c.max(axis=2) < 80)
    a[near] = 140
    rgba = np.dstack([c.astype(np.uint8), a])
    return Image.fromarray(rgba, 'RGBA')


def scale(img, f):
    w, h = img.size
    out = img.resize((max(1, round(w * f)), max(1, round(h * f))), Image.LANCZOS)
    a = np.array(out)
    a[..., 3] = np.where(a[..., 3] < 60, 0, np.where(a[..., 3] > 200, 255, a[..., 3]))
    return Image.fromarray(a, 'RGBA')


def trim(img):
    bb = img.getbbox()
    return img.crop(bb) if bb else img


def hexc(rgb):
    return '#%02x%02x%02x' % tuple(int(v) for v in rgb[:3])


def median_color(a, rows, cols):
    px = [a[r, c, :3] for r in rows for c in cols if 0 <= r < a.shape[0] and 0 <= c < a.shape[1] and a[r, c, 3] > 200]
    if not px:
        return '#444444'
    return hexc(np.median(np.array(px), axis=0))


def legs_meta(img):
    """Measurements for walk-animation.js: trousers (legs:1) or a long robe (legs:0)."""
    a = np.array(img)
    op = a[..., 3] > 120
    h, w = op.shape
    rows = np.where(op.any(axis=1))[0]
    yb = int(rows[-1])

    def runs(r):
        out, cur = [], None
        for x in range(w):
            if op[r, x] and cur is None:
                cur = x
            if not op[r, x] and cur is not None:
                out.append([cur, x - 1]); cur = None
        if cur is not None:
            out.append([cur, w - 1])
        return [r2 for r2 in out if r2[1] - r2[0] >= 1]

    feet = runs(yb - 1)
    widths = op.sum(axis=1)
    body = widths[int(h * .45):int(h * .7)].max()
    hem = yb - 1
    while hem > h * .5 and widths[hem] < body * .62:
        hem -= 1
    if len(feet) >= 2:
        L, R = feet[0], feet[-1]
        crotch = yb - 1
        while crotch > h * .45 and not op[crotch, (L[1] + R[0]) // 2 + 0] and not op[crotch, min(w - 1, (L[1] + R[0] + 1) // 2)]:
            crotch -= 1
        if yb - crotch >= 6:
            return {'legs': 1, 'crotch': int(crotch), 'yb': yb, 'L': L, 'R': R,
                    'pc': median_color(a, range(crotch + 1, yb - 2), list(range(L[0], L[1] + 1)) + list(range(R[0], R[1] + 1))),
                    'sc': median_color(a, range(yb - 2, yb + 1), list(range(L[0], R[1] + 1)))}
    else:
        cx = (feet[0][0] + feet[0][1]) // 2 if feet else w // 2
        L, R = [cx - 5, cx - 1], [cx + 1, cx + 5]
    return {'legs': 0, 'hem': int(hem), 'yb': yb, 'L': L, 'R': R,
            'sc': median_color(a, range(yb - 2, yb + 1), list(range(L[0], R[1] + 1))),
            'rc': median_color(a, range(hem - 4, hem), range(w))}


def back_view(img, hair_rgb=None):
    """A back view made from the front: the face and neck become hair or head covering."""
    a = np.array(img).copy()
    h, w = a.shape[:2]
    r, g, b = a[..., 0].astype(int), a[..., 1].astype(int), a[..., 2].astype(int)
    skin = (r > 120) & (r > g + 12) & (g > b + 4) & (r - b > 35) & (a[..., 3] > 120)
    head = int(h * .36)
    top = a[:max(3, int(h * .12)), :, :]
    sel = top[..., 3] > 200
    tr, tg, tb = top[..., 0].astype(int), top[..., 1].astype(int), top[..., 2].astype(int)
    notskin = sel & ~((tr > 120) & (tr > tg + 12) & (tg > tb + 4) & (tr - tb > 35))
    hair = np.median(top[notskin][:, :3], axis=0) if notskin.any() else np.array([40, 30, 25])
    if hair_rgb is not None:
        hair = np.array(hair_rgb)
    m = skin.copy(); m[head:] = False
    # the whole face, eyes and mouth included (they are holes inside the skin area)
    m = ndimage.binary_fill_holes(ndimage.binary_closing(m, iterations=2)) & (a[..., 3] > 120)
    m[head:] = False
    a[m, 0], a[m, 1], a[m, 2] = hair[0], hair[1], hair[2]
    # a slightly darker band where the face was, so the head is not a flat blob
    return Image.fromarray(a[:, ::-1].copy(), 'RGBA')


def shrink_head(img, f=.84):
    """Chibi figures have very big heads: cut at the neck (the narrowest row between 28% and 50% of the
    height), shrink the head by f, put it back on the shoulders and rescale to the original height."""
    a = np.array(img)
    op = a[..., 3] > 100
    h, w = op.shape
    widths = op.sum(axis=1)
    lo, hi = int(h * .28), int(h * .5)
    r = lo + int(np.argmin(widths[lo:hi]))
    head = img.crop((0, 0, w, r))
    nh = head.resize((max(1, round(w * f)), max(1, round(r * f))), Image.LANCZOS)
    body = img.crop((0, r, w, h))
    out = Image.new('RGBA', (w, nh.size[1] + h - r), (0, 0, 0, 0))
    out.paste(body, (0, nh.size[1]))
    out.alpha_composite(nh, ((w - nh.size[0]) // 2, 1 if nh.size[1] > 1 else 0))
    out = trim(out)
    k = h / out.size[1]
    out = out.resize((max(1, round(out.size[0] * k)), h), Image.LANCZOS)
    b = np.array(out)
    b[..., 3] = np.where(b[..., 3] < 60, 0, np.where(b[..., 3] > 200, 255, b[..., 3]))
    return Image.fromarray(b, 'RGBA')


def add_beard(img, colour=(52, 38, 30), short=False):
    """A beard on the chin and jaw: the lower part of the face takes the beard colour with a little
    texture, darker at its edges; a small moustache and a mouth line are kept."""
    a = np.array(img).copy()
    h, w = a.shape[:2]
    r, g, b = a[..., 0].astype(int), a[..., 1].astype(int), a[..., 2].astype(int)
    skin = (r > 110) & (r > g + 10) & (g > b + 2) & (r - b > 30) & (a[..., 3] > 120)
    head = int(h * .45)
    rows = [y for y in range(head) if skin[y].sum() >= 2]
    if not rows:
        return img
    top, bot = rows[0], rows[-1]
    start = top + int((bot - top) * (.8 if short else .7))
    xs = np.where(skin[top:bot + 1].any(axis=0))[0]
    cx = (xs.min() + xs.max()) / 2
    M = np.zeros((h, w), bool)
    for y in range(start, min(h, bot + (1 if short else 3))):
        for x in range(xs.min(), xs.max() + 1):
            if a[y, x, 3] >= 120 and (skin[y, x] or (y > bot and abs(x - cx) < (xs.max() - xs.min()) * .3)):
                M[y, x] = True
    my = start - 1                      # the moustache, just above
    for x in range(int(cx) - 2, int(cx) + 3):
        if 0 <= my < h and 0 <= x < w and skin[my, x]:
            M[my, x] = True
    edge = M & ~ndimage.binary_erosion(M)
    rng = np.random.default_rng(7)
    col = np.array(colour)
    for y, x in zip(*np.where(M)):
        v = rng.integers(-12, 12)
        c = col * (.72 if edge[y, x] else 1) + v
        a[y, x, :3] = np.clip(c, 0, 255)
    mouth = start + (0 if short else 1)  # a small mouth line in the beard
    for x in (int(cx) - 1, int(cx), int(cx) + 1):
        if 0 <= mouth < h and M[mouth, x]:
            a[mouth, x, :3] = (96, 52, 48)
    return Image.fromarray(a, 'RGBA')


def pack(items, width=1024):
    """Shelf packing; returns the sheet and name -> [x, y, w, h]."""
    x = y = rowh = 0
    rects = {}
    for name, im in items:
        w, h = im.size
        if x + w > width:
            x, y, rowh = 0, y + rowh + 2, 0
        rects[name] = [x, y, w, h]
        x += w + 2
        rowh = max(rowh, h)
    sheet = Image.new('RGBA', (width, y + rowh + 2), (0, 0, 0, 0))
    for name, im in items:
        rx, ry, _, _ = rects[name]
        sheet.paste(im, (rx, ry), im)
    return sheet, rects


def main():
    data = {}
    # ---------- the 15 villagers ----------
    arr = np.array(Image.open(os.path.join(ART, 'people2.png')).convert('RGB'))
    bx = boxes_of(arr)
    rows = {}
    for b in bx:
        rows.setdefault(round((b[1] + b[3]) / 140), []).append(b)
    F = 47 / 125          # same height as the game's adult sprites (47 px for 125 px)
    # men with a small cap: the back of the head is dark hair, not the colour of the cap
    HAIR = {1: (43, 32, 26), 6: (52, 38, 28), 9: (43, 32, 26), 10: (43, 32, 26), 14: (52, 38, 28)}
    items, legs = [], {}
    n = 0
    for r in sorted(rows):
        bs = sorted(rows[r], key=lambda b: b[0])
        assert len(bs) == 15, (r, len(bs))
        for k in range(3):
            front, lying, cross, chair, side = bs[k * 5:(k + 1) * 5]
            cf = shrink_head(trim(scale(cut(arr, front), F)))
            items += [('pf%d' % n, cf), ('pb%d' % n, back_view(cf, HAIR.get(n))), ('pl%d' % n, trim(scale(cut(arr, lying), F)))]
            legs['pf%d' % n] = m = legs_meta(cf)
            w = cf.size[0]
            mb = dict(m); mb['L'] = [w - 1 - m['R'][1], w - 1 - m['R'][0]]; mb['R'] = [w - 1 - m['L'][1], w - 1 - m['L'][0]]
            legs['pb%d' % n] = mb
            n += 1
    sheet, rects = pack(items)
    sheet.save(os.path.join(ART, 'people2-sprites.png'))
    data['people'] = {'rects': rects, 'legs': legs, 'count': n}

    # ---------- Abololy the strongman ----------
    arr = np.array(Image.open(os.path.join(ART, 'strongman.png')).convert('RGB'))
    bx = sorted(boxes_of(arr), key=lambda b: (round((b[1] + b[3]) / 140), b[0]))
    rows = {}
    for b in bx:
        rows.setdefault(round((b[1] + b[3]) / 140), []).append(b)
    rk = sorted(rows)
    r1 = sorted(rows[rk[0]], key=lambda b: b[0])
    r2 = sorted(rows[rk[1]], key=lambda b: b[0])
    r3 = sorted(rows[rk[2]], key=lambda b: b[0])
    r4 = sorted(rows[rk[3]], key=lambda b: b[0])
    world = {'front': r1[0], 'frontWalk': r1[1], 'back': r1[2], 'backWalk': r1[3], 'side': r1[4], 'sideWalk': r1[5],
             'sideWalk2': r1[7], 'cross': r4[0], 'bench': r4[1], 'bike': r4[2], 'moto': r4[3], 'box': r4[4], 'flex': r4[5],
             'chairSide': r3[0]}
    dream = {'sleep': r2[0], 'sleep2': r2[1], 'wake': r2[2], 'wake2': r2[3], 'flex': r4[5], 'front': r1[0]}
    FW = 60 / 265          # standing: 60 px (30 game px), a little taller than the others
    FD = 0.42              # dream close-up
    items = [('w_' + k, trim(scale(cut(arr, b), FW))) for k, b in world.items()]
    items += [('d_' + k, trim(scale(cut(arr, b), FD))) for k, b in dream.items()]
    sheet, rects = pack(items)
    sheet.save(os.path.join(ART, 'abololy.png'))
    data['abololy'] = {'rects': rects}

    js = ('/* src/graphics/people2-data.js — generated by tools/cut-people2.py from the creator\'s sheets\n'
          '   (assets/art/people2.png, assets/art/strongman.png). Do not edit by hand: change the sheet and run the tool.\n'
          '   (All files share one scope and load in the order of src/manifest.json.) */\n'
          'const P2DATA=' + json.dumps(data, separators=(',', ':')) + ';\n')
    open(os.path.join(ROOT, 'src', 'graphics', 'people2-data.js'), 'w').write(js)
    print('villagers', n, 'abololy frames', len(items))


if __name__ == '__main__':
    main()
