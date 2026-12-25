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
BR, GR, WH = (92, 66, 48), (128, 122, 116), (196, 192, 184)   # beard colours: dark, grey, white
CAST = {
    # Hamza (0) keeps his original sprite and walking animation
    1: ('a', 62, 63),                 # Adam: orange shirt (not like Hamza)
    2: ('a', 60, 61, {'hue': (0.6, 0.0)}),   # Karim: red shirt
    3: ('a', 64, 65),                 # (Anas has his own villager)
    4: ('a', 32, 33),                 # Adam's father (no beard)
    5: ('a', 7, None, {'hair': 1}),   # Yassine the young shepherd
    6: ('a', 8, None, {'hair': 1}),   # Dad (bearded)
    7: ('a', 1, None, {'hair': 1, 'beard': BR}),            # Ammi Bouchaib, townsman
    8: ('a', 3, 4, {'beard': BR, 'short': 1}),              # Hamza as an adult: a short beard
    9: ('a', 2, None, {'hair': 1, 'hue': (0.66, 0.07)}),   # Hajj Mbarek the butcher
    10: ('a', 1, None, {'hair': 1, 'beard': BR, 'hue': (0.66, 0.52)}),   # the Hajj guide
    11: ('a', 5, 6, {'hue': (0.3, 0.15)}),   # Si Abdelkader, vegetables (bearded)
    12: ('a', 0, None, {'hue': (0.66, 0.08), 'hair': 1, 'beard': BR}),  # Tariq, townsman, fruit seller
    13: ('a', 9, 10),                 # Ms. Salma, navy hijab
    14: ('a', 9, 10, {'hue': (0.62, 0.78)}),   # woman, purple hijab
    15: ('a', 9, 10, {'hue': (0.62, 0.93)}),   # Mom, pink hijab
    16: ('a', 11, None),
    17: ('a', 76, None),              # Mom at Hajj, pilgrims (white)
    18: ('a', 13, 14),                # Maryam grown up
    19: ('a', 23, 24),                # Adam's mother (no hijab)
    20: ('a', 25, 26),
    21: ('a', 27, 28),                # Lalla Rahma (bread), townswoman (no hijab)
    22: ('a', 20, 21),                # Mom later in life
    23: ('a', 75, None),              # Nurse Khadija (white)
    24: ('a', 46, 47),                # Maryam
    25: ('a', 48, 49),
    26: ('a', 43, None, {'hair': 2, 'beard': GR}),          # Ba Lahcen, spices
    27: ('a', 42, None, {'hair': 2}),                       # Mr. Joseph: yellow sweater, no beard
    28: ('a', 40, 41, {'beard': GR, 'hue': (0.07, 0.33)}),  # Dad later in life
    29: ('a', 38, 39),
    30: ('a', 42, None, {'hair': 2, 'beard': WH, 'hue': (0.13, 0.55)}),   # an old man in blue
    31: ('a', 32, 33, {'beard': GR, 'hue': (0.08, 0.95)}),  # an old man in burgundy
    32: ('a', 60, 61, {'hue': (0.6, 0.55)}),  # Zayd
    33: ('a', 62, 63, {'hue': (0.11, 0.5)}),   # Omar
    34: ('a', 64, 65),                # Youssef
    35: ('a', 66, 67),                # Lina
    36: ('a', 64, 65, {'hue': (0.3, 0.75)}),   # a boy in purple
    37: ('a', 68, 69),                # Sara (has her own villager)
    38: ('a', 70, 71),
    39: ('a', 2, None, {'hair': 1}),  # Ammi Hassan, the school caretaker
    40: ('a', 3, 4, {'beard': WH}),   # Imam Yusuf: white qamis, white beard
    41: ('a', 36, 37, {'beard': WH}), # Grandpa: beige, white beard
    42: ('a', 40, 41, {'beard': WH}), # Ammi Driss: white beard, grey robe
    43: ('a', 5, 6),                  # Uncle Bilal: green qamis
    44: ('a', 34, 35, {'beard': WH}),                       # Hajj Abdallah
    # everyday villagers (crowds, shoppers, walkers)
    45: ('a', 1, None, {'hair': 1, 'beard': BR, 'hue': (0.66, 0.38)}),     # man, green robe
    46: ('a', 3, 4, {'beard': BR}),                         # man, white qamis
    47: ('a', 5, 6, {'hue': (0.3, 0.08)}),                  # bearded man, brown robe
    48: ('a', 8, None, {'hair': 1, 'hue': (0.66, 0.0)}),    # bearded man, grey-red robe
    49: ('a', 2, None, {'hair': 1, 'hue': (0.66, 0.12)}),   # bearded man, beige robe
    50: ('a', 7, None, {'hair': 1, 'hue': (0.66, 0.45)}),   # young man, no beard
    51: ('a', 9, 10, {'hue': (0.62, 0.07)}),                # woman, brown hijab
    52: ('a', 13, 14, {'hue': (0.42, 0.58)}),               # woman, blue hijab
    53: ('a', 27, 28, {'hue': (0.0, 0.33)}),                # young woman, green dress (no hijab)
    54: ('a', 20, 21, {'hue': (0.95, 0.45)}),               # elderly woman, teal
    # hospital people, in the same style as everyone else
    55: ('a', 3, 4, {'beard': BR}),   # Dr. Mansour (white)
    56: ('a', 76, None),              # a nurse in white
    57: ('a', 85, 86),                # a paramedic (navy uniform)
    58: ('a', 7, None, {'hair': 1, 'hue': (0.66, 0.55)}),   # a patient in a light robe
    59: ('a', 29, 30),                # a patient, blue hijab
}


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
    """Shift the colour of the clothes and the hijab; skin is left alone."""
    a = np.array(img).astype(float) / 255
    out = a.copy()
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    skin = (r > .43) & (r > g + .04) & (g > b) & (r - b > .12)
    for y in range(a.shape[0]):
        for x in range(a.shape[1]):
            if a[y, x, 3] < .4 or skin[y, x]:
                continue
            h, s, v = colorsys.rgb_to_hsv(*a[y, x, :3])
            d = min(abs(h - h_from), 1 - abs(h - h_from))
            if d < width and s > .12:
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
            front = cp.shrink_head(cp.trim(cp.scale(cp.cut(p2, p2front[spec[1]]), 47 / 125)))
            back = cp.back_view(front, (43, 32, 26) if spec[1] in (1, 9, 10, 14) else None)
        if opt.get('hue'):
            front, back = recolour(front, *opt['hue']), recolour(back, *opt['hue'])
        if opt.get('beard'):
            front = cp.add_beard(front, opt['beard'], bool(opt.get('short')))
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
