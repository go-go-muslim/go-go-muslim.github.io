#!/usr/bin/env python3
"""Give every old character a new figure from the creator's sheets.

  python3 tools/cut-cast.py          (after tools/cut-people2.py)

The game's characters are numbered looks ({f: n}, n = 0..44, see src/story/looks.js). This tool
cuts a new front view and back view for each number from
  assets/art/atlas2.png  (small figures, mostly in front/back pairs — numbered left to right, row by row)
  assets/art/people2.png (15 detailed villagers)
and Hamza's side-walking frames, and writes assets/art/cast.png + src/graphics/cast-data.js.
At start-up, features/cast.js puts them in place of the old pictures, so every scene that uses
look n — whatever file it is in — shows the new figure.
"""
import colorsys, json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib
cp = importlib.import_module('cut-people2')

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ART = os.path.join(ROOT, 'assets', 'art')

# old look number -> (front, back) from the small figures of atlas2 ('a', i, j or None),
# or a detailed villager of people2 ('p', n); optional 'hue' recolours the shirt.
# None as back = a back view made from the front.
CAST = {
    0: ('a', 72, 73),                 # Hamza (plus side frames 50-54)
    1: ('a', 60, 61),                 # (Adam has his own villager)
    2: ('a', 60, 61, {'hue': (0.6, 0.0)}),   # Karim: red shirt
    3: ('a', 64, 65),                 # (Anas has his own villager)
    4: ('a', 32, 33),                 # Adam's father
    5: ('a', 7, None, {'hair': 1}),                # Yassine the shepherd
    6: ('a', 8, None, {'hair': 1}),                # Dad
    7: ('a', 0, None, {'hair': 1}),
    8: ('a', 3, 4),                   # Hamza as an adult (white qamis)
    9: ('p', 14),                     # Hajj Mbarek the butcher
    10: ('p', 2),                     # the Hajj guide
    11: ('a', 5, 6),                  # Si Abdelkader, vegetables
    12: ('a', 0, None, {'hue': (0.66, 0.08), 'hair': 1}),  # Tariq, townsman, fruit seller, Karim grown up
    13: ('p', 3),                     # Ms. Salma
    14: ('a', 9, 10),
    15: ('p', 4),                     # Mom
    16: ('a', 11, None),
    17: ('a', 76, None),              # Mom at Hajj, pilgrims (white)
    18: ('a', 13, 14),                # Maryam grown up
    19: ('a', 23, 24),                # Adam's mother
    20: ('a', 25, 26),
    21: ('a', 27, 28),                # Lalla Rahma (bread), townswoman
    22: ('a', 20, 21),                # Mom later in life
    23: ('p', 13),                    # the nurse
    24: ('a', 46, 47),                # Maryam
    25: ('a', 48, 49),
    26: ('a', 42, None, {'hair': 2}),              # Ba Lahcen, spices
    27: ('a', 40, 41),                # Mr. Joseph
    28: ('a', 36, 37),                # Dad later in life
    29: ('a', 38, 39),
    30: ('a', 43, None, {'hair': 2}),
    31: ('a', 34, 35),
    32: ('a', 60, 61, {'hue': (0.6, 0.55)}),  # Zayd
    33: ('a', 62, 63),                # Omar
    34: ('a', 64, 65),                # Youssef
    35: ('a', 66, 67),                # Lina
    36: ('a', 64, 65),
    37: ('a', 68, 69),                # Sara (has her own villager)
    38: ('a', 70, 71),
    39: ('a', 2, None, {'hair': 1}),  # Ammi Hassan, the school caretaker
    40: ('p', 9),                     # Imam Yusuf
    41: ('p', 0),                     # Grandpa
    42: ('a', 34, 35),                # Ammi Driss
    43: ('p', 1),                     # Uncle Bilal
    44: ('a', 36, 37),                # Hajj Abdallah
}
HAMZA_SIDE = [50, 51, 52, 53, 54]


def a2_boxes(arr):
    mask = arr.max(axis=2) > 28
    mask = ndimage.binary_closing(mask, iterations=1)
    lab, _ = ndimage.label(mask)
    bx = []
    for s in ndimage.find_objects(lab):
        y0, y1, x0, x1 = s[0].start, s[0].stop, s[1].start, s[1].stop
        w, h = x1 - x0, y1 - y0
        if y0 < 515 or h < 30 or w > 60 or w < 12:
            continue
        bx.append((x0, y0, w, h))
    bx.sort(key=lambda b: (round((b[1] + b[3]) / 62), b[0]))
    return bx


def recolour(img, h_from, h_to, width=.07):
    a = np.array(img).astype(float) / 255
    out = a.copy()
    for y in range(a.shape[0]):
        for x in range(a.shape[1]):
            if a[y, x, 3] < .4:
                continue
            h, s, v = colorsys.rgb_to_hsv(*a[y, x, :3])
            d = min(abs(h - h_from), 1 - abs(h - h_from))
            if d < width and s > .25:
                out[y, x, :3] = colorsys.hsv_to_rgb((h_to + (h - h_from)) % 1, s, v)
    return Image.fromarray((out * 255).round().astype(np.uint8), 'RGBA')


def main():
    a2 = np.array(Image.open(os.path.join(ART, 'atlas2.png')).convert('RGB'))
    p2 = np.array(Image.open(os.path.join(ART, 'people2.png')).convert('RGB'))
    abox = a2_boxes(a2)
    rows = {}
    for b in cp.boxes_of(p2):
        rows.setdefault(round((b[1] + b[3]) / 140), []).append(b)
    p2front = []
    for r in sorted(rows):
        bs = sorted(rows[r], key=lambda b: b[0])
        p2front += [bs[k * 5] for k in range(3)]

    def a2cut(i):
        return cp.trim(cp.cut(a2, abox[i], pad=1))

    items, legs = [], {}
    for n, spec in CAST.items():
        opt = spec[3] if len(spec) > 3 and isinstance(spec[3], dict) else (spec[2] if spec[0] == 'p' and len(spec) > 2 else {})
        if spec[0] == 'a':
            front = a2cut(spec[1])
            hair = {1: (43, 32, 26), 2: (170, 170, 170)}.get(opt.get('hair'))
            back = a2cut(spec[2]) if spec[2] is not None else cp.back_view(front, hair)
        else:
            front = cp.trim(cp.scale(cp.cut(p2, p2front[spec[1]]), 47 / 125))
            back = cp.back_view(front, (43, 32, 26) if spec[1] in (1, 9, 10, 14) else None)
        if opt.get('hue'):
            front, back = recolour(front, *opt['hue']), recolour(back, *opt['hue'])
        if back.size != front.size:
            b2 = Image.new('RGBA', front.size, (0, 0, 0, 0))
            bb = back.resize((front.size[0], front.size[1]), Image.NEAREST) if abs(back.size[1] - front.size[1]) > 3 else back
            b2.paste(bb, ((front.size[0] - bb.size[0]) // 2, front.size[1] - bb.size[1]), bb)
            back = b2
        items += [('cf%d' % n, front), ('cb%d' % n, back)]
        m = cp.legs_meta(front)
        legs['cf%d' % n] = m
        w = back.size[0]
        mb = cp.legs_meta(back)
        legs['cb%d' % n] = mb
    for k, i in enumerate(HAMZA_SIDE):
        items.append(('hs%d' % k, a2cut(i)))
    sheet, rects = cp.pack(items)
    sheet.save(os.path.join(ART, 'cast.png'))
    js = ('/* src/graphics/cast-data.js — generated by tools/cut-cast.py (new figures for every look number).\n'
          '   Do not edit by hand: change tools/cut-cast.py or the sheets and run the tool.\n'
          '   (All files share one scope and load in the order of src/manifest.json.) */\n'
          'const CASTDATA=' + json.dumps({'rects': rects, 'legs': legs}, separators=(',', ':')) + ';\n')
    open(os.path.join(ROOT, 'src', 'graphics', 'cast-data.js'), 'w').write(js)
    print('looks', len(CAST), 'sheet', sheet.size)


if __name__ == '__main__':
    main()
