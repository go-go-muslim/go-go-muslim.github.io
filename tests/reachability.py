"""Reachability audit: on every map, at several story moments, can every NPC, door and object be reached?
(The fenced sheep, cows and calf in the fields are unreachable on purpose.)"""
# Run with the dev server running (node tools/dev-server.js), then:
#   pip install playwright && python -m playwright install chromium
#   python tests/reachability.py 
# Set BASE (default http://localhost:8000) or CHROME (path to a Chrome executable) if needed.
import os
BASE=os.environ.get('BASE','http://localhost:8000').rstrip('/')
CHROME=os.environ.get('CHROME')
def launch(p):
    kw={'args':['--no-sandbox']}
    if CHROME:kw['executable_path']=CHROME
    return p.chromium.launch(**kw)
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await launch(p)
        pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(BASE+'/debug.html');await pg.wait_for_function('window.__READY',timeout=20000)
        for st in ["g.ch=1;g.f={introDone:1,stars:1,creator:1,dream:1};g.cards=['qasam']",
                   "g.ch=1;g.f={introDone:1,stars:1,creator:1,dream:1,t2s:1};g.cards=['qasam']",
                   "g.ch=1;g.f={introDone:1,stars:1,creator:1,dream:1,t3s:1,t4on:1};g.cards=['qasam','tamima']",
                   "g.ch=2;g.f={introDone:1};g.cards=['qasam','tamima','dua','nahr','nasiha','tawhid']"]:
            r=await pg.evaluate("()=>{const g=__S.G();"+st+";return JSON.stringify(__D.all())}")
            print(st[:60],r[:500])
        print(errs);await b.close()
asyncio.run(main())
