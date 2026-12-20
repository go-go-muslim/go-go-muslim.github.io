"""The Guarding-Tawhid arc and the Imam's lessons, step by step."""
# Run with the dev server running (node tools/dev-server.js), then:
#   pip install playwright && python -m playwright install chromium
#   python tests/tawhid_arc.py en|fr|ar
# Set BASE (default http://localhost:8000) or CHROME (path to a Chrome executable) if needed.
import os
BASE=os.environ.get('BASE','http://localhost:8000').rstrip('/')
CHROME=os.environ.get('CHROME')
def launch(p):
    kw={'args':['--no-sandbox']}
    if CHROME:kw['executable_path']=CHROME
    return p.chromium.launch(**kw)
import asyncio,json,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await launch(p)
        pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(BASE+'/test.html');await pg.wait_for_timeout(800)
        r=await pg.evaluate("""async()=>{const T=window.__T,G=()=>T.G();T.setTitle(false);T.setLang('"""+sys.argv[1]+"""');T.MISS.clear();const log=[];
          const g=G();g.ch=1;g.f.introDone=1;g.f.stars=1;g.f.creator=1;g.f.dream=1;g.day=3;g.names=g.names||[];
          T.loadMap('village',16,13,'right');await T.brahimTalk();log.push('t1 '+g.cards.includes('qasam'));
          T.refreshNpcs(true);T.loadMap('home',7,6,'right');await T.mehdiTalk();T.loadMap('forest',6,9,'left');log.push('forest npcs '+T.npcs().map(n=>n.id).join(','));await T.mehdiTalk();log.push('t2 '+g.cards.includes('tamima'));
          T.loadMap('home',6,6,'up');await T.grandpaInvite();log.push('invite-sameday t3s='+(g.f.t3s||0));g.f.t3s=0;
          g.day++;await T.grandpaInvite();T.loadMap('shrine',10,6,'right');await T.grandpaShrineTalk();log.push('t3 '+g.cards.includes('dua')+' t4on='+g.f.t4on);
          await T.roosterTalk();log.push('t4+5 nahr='+g.cards.includes('nahr')+' nasiha='+g.cards.includes('nasiha'));
          T.refreshNpcs(true);T.loadMap('shrine',10,6,'right');log.push('shrine npcs after '+T.npcs().map(n=>n.id).join(','));
          log.push('ch1Ready before names '+T.ch1Ready());for(const n of T.CH1N){if(!T.knows(n))g.names.push(n)}log.push('ch1Ready '+T.ch1Ready());
          T.loadMap('mosque',4,6,'up');await T.imamShahada();log.push('shahada ch='+g.ch+' tawhid='+g.cards.includes('tawhid'));
          g.cards.push('taharah','salat');window.__NOW=new Date(2026,11,16,10,30);let n=0;
          for(let d=0;d<10;d++){g.day++;const ok=await T.darsTalk();if(ok)n++}log.push('dars done '+n+' of '+T.DARS.length+' darsN='+g.f.darsN);
          g.ch=3;T.loadMap('forest',18,6,'up');await T.sahirTalk();log.push('t6 '+g.cards.includes('ruqya'));
          log.push('iman '+g.iman+' mistakes '+g.mistakes);
          return {log,miss:[...T.MISS]}}""")
        print('\n'.join(r['log']));json.dump(r['miss'],open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'missing-'+sys.argv[1]+'.json'),'w'),ensure_ascii=False)
        print('miss',len(r['miss']),errs[:3]);await b.close()
asyncio.run(main())
