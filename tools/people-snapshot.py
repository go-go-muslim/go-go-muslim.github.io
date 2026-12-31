"""Records every character's usual spots for the map editor's People tab.
Run with the dev server on (port 8000): python3 tools/people-snapshot.py  -> tools/people-snapshot.json
It asks the game where each character is in chapters 0-6, at 12 times of day, on a weekday and a Friday."""
import json, os, sys
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.goto('http://localhost:8000/debug.html'); pg.wait_for_timeout(5000)
    d = pg.evaluate('()=>__peopleSnap()')
    b.close()
json.dump(d, open(os.path.join(ROOT, 'tools/people-snapshot.json'), 'w'), separators=(',', ':'))
print(len(d['spots']), 'spots,', len(d['pics']), 'pictures')
