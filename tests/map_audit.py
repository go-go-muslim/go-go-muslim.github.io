"""Map audit: saves every map as a picture with its blocked tiles in red and its doors in yellow,
so invisible obstacles are easy to spot.  Usage: python tests/map_audit.py [map ...]
Needs the dev server (node tools/dev-server.js). Pictures go to tests/map-audit/ (not committed)."""
import base64,os,sys
from playwright.sync_api import sync_playwright
BASE=os.environ.get('BASE','http://localhost:8000')
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'map-audit');os.makedirs(OUT,exist_ok=True)
with sync_playwright() as p:
  b=p.chromium.launch(**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}))
  pg=b.new_page();pg.goto(BASE+'/debug.html');pg.wait_for_function('window.__READY',timeout=20000);pg.wait_for_timeout(800)
  for k,w,h,paint in pg.evaluate("()=>__maps()"):
    if len(sys.argv)>1 and k not in sys.argv[1:]:continue
    d=pg.evaluate(f"()=>__mapShot('{k}')")
    if d:open(os.path.join(OUT,k+'.png'),'wb').write(base64.b64decode(d.split(',')[1]));print('saved',k)
  b.close()
