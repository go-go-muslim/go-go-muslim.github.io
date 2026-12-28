"""The on-screen joystick on a phone, with real touches: 8 directions, sliding along walls, door, menus, release."""
# Run with the dev server running (node tools/dev-server.js), like tests/playthrough.py. SHOTS=folder saves pictures.
import os, math, asyncio
from playwright.async_api import async_playwright
BASE=os.environ.get('BASE','http://localhost:8000').rstrip('/'); CHROME=os.environ.get('CHROME'); SHOTS=os.environ.get('SHOTS')
bad=[]
def ok(name,c,info=''):
    print(('ok   ' if c else 'FAIL ')+name,info)
    if not c: bad.append(name)
async def main():
    async with async_playwright() as p:
        kw={'args':['--no-sandbox']}
        if CHROME: kw['executable_path']=CHROME
        b=await p.chromium.launch(**kw)
        ctx=await b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True,device_scale_factor=2)
        pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(BASE+'/index.html'); await pg.wait_for_timeout(1500)
        cdp=await ctx.new_cdp_session(pg)
        async def box():
            return await pg.evaluate("(()=>{const r=document.querySelector('#joy').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width/2]})()")
        async def touch(t,deg=0,f=.6):
            x,y,r=await box(); a=math.radians(deg)
            await cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if t=='touchEnd' else [{'x':x+math.cos(a)*r*f,'y':y+math.sin(a)*r*f}]})
        async def J(code,arg=None):   # runs inside the game's own scope
            if not code.lstrip().startswith(('s=>','(()=>')): code='()=>('+code+')'
            elif code.lstrip().startswith('(()=>'): code='()=>'+code
            return await pg.evaluate('([c,a])=>window.__D.ev(c,a)',[code,arg])
        async def push(deg,ms,f=.6):
            await touch('touchStart',0,0); await touch('touchMove',deg,f); await pg.wait_for_timeout(ms); await touch('touchEnd'); await pg.wait_for_timeout(500)
        # title screen: the joystick moves the choice
        s0=await pg.evaluate("document.querySelector('#topts .on')?.dataset.i"); await push(90,150); s1=await pg.evaluate("document.querySelector('#topts .on')?.dataset.i")
        ok('title screen moves',s0!=s1,(s0,s1))
        if SHOTS: await pg.screenshot(path=SHOTS+'/title.png')
        await pg.goto(BASE+'/debug.html'); await pg.wait_for_timeout(1500)
        await J("(()=>{onTitle=false;document.querySelector('#title').hidden=true;keyWait=null;busy=0;G.ch=1;G.f.introDone=1;G.f.wake=1;Math.random=()=>.99})()")
        # 8 directions on open ground (a 5x5 clear area is searched on the village and other maps)
        spot=await J("""(()=>{for(const id of ['village','souk','fields','quarter','hill','haram','arafah','mina']){loadMap(id,1,1,'down');const m=MAPS[id];for(let y=3;y<m.h-3;y++)for(let x=3;x<m.w-3;x++){let f=1;for(let j=-2;j<=2&&f;j++)for(let i=-2;i<=2;i++)if(!isFree(x+i,y+j,true)||m.warps.some(w=>w.x===x+i&&w.y===y+j)){f=0;break}if(f)return[id,x,y]}}return null})()""")
        print('open area',spot)
        for deg,(ex,ey) in {0:(1,0),45:(1,1),90:(0,1),135:(-1,1),180:(-1,0),225:(-1,-1),270:(0,-1),315:(1,-1),20:(1,0),30:(1,1)}.items():
            await J("s=>{npcs.length=0;loadMap(s[0],1,1,'down');G.x=s[1];G.y=s[2];P.moving=false;npcs.length=0;busy=0}",spot)
            await touch('touchStart',0,0); await touch('touchMove',deg); await pg.wait_for_timeout(450)
            if SHOTS and deg==315: await pg.screenshot(path=SHOTS+'/walk.png')
            await touch('touchEnd'); await pg.wait_for_timeout(500)
            g=await J("[G.x,G.y,G.dir]"); dx,dy=g[0]-spot[1],g[1]-spot[2]; n=max(abs(dx),abs(dy))
            ok(f'{deg} degrees',n>0 and dx==ex*n and dy==ey*n,(dx,dy,g[2]))
        g=await J("[G.x,G.y]"); await pg.wait_for_timeout(500); ok('stops on release',g==await J("[G.x,G.y]"))
        await push(0,400,.1); ok('small touch does nothing',g==await J("[G.x,G.y]"))
        # wall sliding: blocked above, free to the right
        w=await J("""(()=>{for(const id of ['village','souk','quarter']){loadMap(id,1,1,'down');npcs.length=0;const m=MAPS[id];for(let y=2;y<m.h-2;y++)for(let x=2;x<m.w-6;x++){let f=1;for(let i=0;i<5;i++)if(!isFree(x+i,y,true)||isFree(x+i,y-1,true)||DOORS.has(tileAt(x+i,y-1)))f=0;if(f){G.x=x;G.y=y;return[id,x,y]}}}return null})()""")
        await push(-50,900); g=await J("[G.x,G.y]"); ok('slides along a wall',g[0]>w[1] and g[1]==w[2],(w,g))
        # a door is entered by pushing towards it
        d=await J("""(()=>{loadMap('village',1,1,'down');npcs.length=0;const m=MAPS.village;const w=m.warps.find(w=>DOORS.has(tileAt(w.x,w.y))&&!w.cond&&WALK.has(tileAt(w.x,w.y+1)));if(!w)return null;G.x=w.x;G.y=w.y+1;G.dir='up';busy=0;return w.to})()""")
        await push(-90,300); await pg.wait_for_timeout(1500); ok('enters a door',d and await J("G.map")!='village',(d,await J("G.map")))
        # START menu: one press per push, repeats when held, a walking push does not move it
        await J("s=>{loadMap(s[0],1,1,'down');G.x=s[1];G.y=s[2];P.moving=false;npcs.length=0;busy=0;menuOpen=false}",spot)
        await touch('touchStart',0,0); await touch('touchMove',90); await pg.wait_for_timeout(250); await J("void openMenu()"); await pg.wait_for_timeout(700)
        sel="+document.querySelector('#menu .on').dataset.i"; ok('walking push leaves the menu alone',await J(sel)==0,await J(sel)); await touch('touchEnd'); await pg.wait_for_timeout(100)
        await push(90,120); ok('menu: one push = one line',await J(sel)==1,await J(sel))
        await push(90,1000); ok('menu: repeats when held',await J(sel)>=4,await J(sel))
        if SHOTS: await pg.screenshot(path=SHOTS+'/menu.png')
        await J("press('b')")
        if SHOTS:
            await pg.set_viewport_size({'width':780,'height':360}); await pg.wait_for_timeout(300); await touch('touchStart',0,0); await touch('touchMove',200); await pg.wait_for_timeout(200)
            await pg.screenshot(path=SHOTS+'/side.png'); await touch('touchEnd')
        ok('no errors',not errs,errs[:3]); await b.close()
    raise SystemExit(1 if bad else 0)
asyncio.run(main())
