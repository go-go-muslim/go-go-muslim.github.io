"""Full playthrough of the story (chapters 1-5) in one language: checks that every chapter can be finished,
that every map region is reachable, and lists any text missing a translation (MISSING)."""
# Run with the dev server running (node tools/dev-server.js), then:
#   pip install playwright && python -m playwright install chromium
#   python tests/playthrough.py en|fr|ar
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
JS = r"""
async()=>{
 const T=window.__T, log=[]; const G=()=>T.G();
 const at=(m,x,y)=>{T.loadMap(m,x,y,'down')};
 const st=(l)=>{sw();const r=window.__D.all().filter(s=>!/^fields: (NPC (sheep|cow|calf)\d@[\d,]+( \| )?)+$/.test(s));return log.push(l+' | ch='+G().ch+' cards='+G().cards.length+' names='+G().names.length+' map='+G().map+(r.length?'\n   REACH: '+r.join(' ;; '):''))};
 T.setTitle(false);T.setLang(window.__LANG);const sw=()=>T.sweep();
 await T.intro(); T.loadMap('home',5,2,'up'); await T.momTalk(); st('intro'); log.push('REGION-ARRIVALS '+T.REGIONS.map(r=>{const [m,x,y]=r[2];const ok=window.__D?1:1;const M=T.MAPS[m];return m+':'+(M.t[y]&&'.,:FzfkygYc'.includes(M.t[y][x])?'ok':'BLOCKED '+M.t[y][x])}).join(' '));
 at('hill',6,4); await T.grandpaTalk(); await T.scopeTalk(); st('stars');
 at('village',6,10); await T.karimTalk(); st('creator');
 at('home',7,4); await T.bedTalk(); st('dream entered');
 await T.townTalk(); for(let i=0;i<4;i++) await T.idolTalk(i); st('dream done');
 at('village',7,7); await T.catTalk(); await T.maryamTalk(); await T.antsTalk(); await T.leafTalk(); await T.birdsTalk(); st('names');
 log.push('obj1: '+T.objectives().join(' / '));
 at('home',7,4); await T.momTalk(); at('village',12,8); await T.omarTalk(); await T.josephTalk(); await T.teacherTalk(); await T.drissTalk(); st('side1');
 at('mosque',6,4); await T.imamTalk(); st('tawhid->ch2');
 await T.bilalTalk(); await T.imamTalk(); await T.anasTalk(); st('khushu');
 await T.salatDone(); at('village',15,15); await T.drissCollapse(); await T.drissHelp(); at('hosp1',2,17); await T.drissVisit(); await T.drissVisit(); await T.drissDeath(); await T.janazaDay(); at('driss',1,6); await T.fatimaTalk(); st('janaza');
 at('fields',27,7); await T.ilyasTalk(); at('mosque',6,4); await T.imamTalk(); await T.istisqaMorning(); at('fields',27,7); await T.ilyasTalk(); st('istisqa');
 for(const k of Object.keys(T.SELLERS)) await T.sellerTalk(k); for(const p of T.PATIENTS) await T.visitSick(p[0],p[4]); for(const id of ['nurse','doctor','tv','stall0','buyer0']) await T.npcDef(id).talk(); await T.congregation('asr'); await T.bikeToSchool(); await T.teacherCalls(); await T.goToBed(); T.sweep2(); st('daily life');
 at('souk',23,5); await T.qasSweep(); for(let i=0;i<5;i++) await T.qasStep(); await T.qassimDream(); await T.qassimFajr(); await T.qasSweep(); st('strongman');
 at('home',6,4); await T.tvNews(); await T.kusufEvent(); st('kusuf->ch3');
 at('village',11,14); await T.adamTalk(); await T.COND.adamDoor(); await T.adamTalk(); st('adam');
 at('fields',27,7); await T.yassineTalk(); await T.ilyasTalk(); at('village',16,15); await T.bullyEvent(); at('fields',5,6); await T.dogTalk(); for(let i=0;i<3;i++) await T.rockTalk(i); st('fields side');
 at('hill',6,4); await T.grandpaTalk(); await T.scopeTalk(); st('hilal');
 at('home',6,4); await T.momTalk(); st('suhoor'); await T.grandpaTalk();
 at('village',10,18); await T.TILE_TALK.U(); await T.anasTalk(); await T.karimTalk(); st('ikhlas/forgot/sabr'); for(let i=0;i<9;i++){G().day=(G().day||1)+1;await T.teacherTalk()} log.push('LESSONS-TEST math='+G().f.mathN+' read='+G().f.readN+' sci='+G().f.sciN+' ilm='+G().cards.includes('ilm'));
 at('home',6,4); await T.momTalk(); await T.josephTalk(); await T.momTalk(); await T.dadTalk(); st('plate/jar/iftar/fitr');
 at('quarter',20,12); await T.imamTalk(); st('eid->ch4');
 at('home',3,4); await T.dadTalk(); at('fields',27,7); await T.yassineTalk(); await T.ilyasTalk(); at('mosque',6,4); await T.imamTalk(); await T.fatimaTalk(); st('zakat');
 at('home',3,4); await T.dadTalk(); st('->ch5');
 // tawaf: walk ring
 at('haram',12,9); const ring=[];
 for(let x=12;x>=8;x--) ring.push([x,10]); // bottom row going west? (CCW: east->north->west->south)
 const path=[[12,9],[12,8],[12,7],[12,6],[11,6],[10,6],[9,6],[8,6],[8,7],[8,8],[8,9],[8,10],[9,10],[10,10],[11,10],[12,10]];
 let steps=0; for(let lap=0;lap<8&&!G().f.tawaf;lap++){ for(const [x,y] of path){ G().x=x;G().y=y; T.MAPS.haram.onStep(x,y); steps++; await new Promise(r=>setTimeout(r,5)); if(G().f.tawaf)break; } }
 await new Promise(r=>setTimeout(r,300)); st('tawaf='+G().f.tawaf+' steps='+steps);
 at('masa',3,3);
 const legs=async()=>{ for(let i=0;i<8&&!G().f.sai;i++){ for(let y=(i%2?23:2);;){ G().y=y; T.MAPS.masa.onStep(3,y); await new Promise(r=>setTimeout(r,5)); break; } } };
 // walk Safa then alternate
 T.MAPS.masa.onStep(3,2); for(let i=0;i<7;i++){ T.MAPS.masa.onStep(3, i%2===0?23:2); await new Promise(r=>setTimeout(r,20)); }
 await new Promise(r=>setTimeout(r,500)); st('sai='+G().f.sai);
 at('arafah',9,9); await T.guideTalk(); st('arafah');
 await T.jamraTalk(0); await T.jamraTalk(2); st('end');
 T.render();
 log.push('obj6: '+T.objectives().join(' / '));
 log.push('missing: '+['tawhid','tafakkur','yaqin','birr','sidq','ilm','tabassum','adha','rahma','haya','khuluq','taharah','salat','khushu','janaza','ikhlas','sabr','afw','jar','shukr','sawm','tawba','zakat','sadaqa','tawakkul','hajj'].filter(c=>!G().cards.includes(c)).join(','));
 const pt=T.prayerTimes(new Date(2026,11,15)); log.push('PT casablanca 2026-12-15: '+Object.entries(pt).map(([k,v])=>k+' '+v.toTimeString().slice(0,5)).join(', '));
 log.push('MISSING '+[...T.MISS].filter(s=>!/[\u0600-\u06FF]/.test(s)&&/[A-Za-z]/.test(s)&&!/[àâçéèêëîïôûùüÿœ]/i.test(s)).length);log.push([...T.MISS].filter(s=>!/[\u0600-\u06FF]/.test(s)&&/[A-Za-z]/.test(s)&&!/[àâçéèêëîïôûùüÿœ]/i.test(s)).join('\n'));return log.join('\n');
}
"""
async def main():
    async with async_playwright() as p:
        b = await launch(p)
        ctx = await b.new_context(viewport={'width':520,'height':900}, timezone_id='Africa/Casablanca')
        pg = await ctx.new_page()
        errs=[]
        pg.on('pageerror', lambda e: errs.append('PAGEERR '+str(e)))
        pg.on('console', lambda m: errs.append('CONSOLE '+m.type+' '+m.text) if m.type=='error' and 'Failed to load' not in m.text else None)
        await pg.add_init_script('window.__LANG='+repr(__import__('sys').argv[1]));await pg.goto(BASE+'/test.html')
        await pg.wait_for_timeout(500)
        r = await pg.evaluate(JS)
        print(r)
        print('\n'.join(errs) or 'no errors')
        await b.close()
asyncio.run(main())
