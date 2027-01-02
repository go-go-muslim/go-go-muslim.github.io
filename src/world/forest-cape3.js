/* src/world/forest-cape3.js
   Cedar Forest and Cap Spartel in the creator's art (Jan 2, tools/cut-forest.py): the maps are only ground, paths,
   sea, cliff and low walls; every tree, rock, the fqih's hut, the lighthouse, the bench... is a piece of furniture
   (prefix fo_) in src/world/furniture-layout.js, so it can be moved in the map editor.
   - the story's places keep working: the picnic in the south-west clearing, the fqih's fire in the north clearing,
     the telescope on the viewpoint terrace; old squares are converted by REMAP;
   - the lighthouse shines at night: two beams turn round it like a real lighthouse, from wherever it stands.
   (All files share one scope and load in the order of src/manifest.json.) */
ARTP.then(()=>Promise.all([loadImg('forest3','art/forest3.png'),loadImg('spartel3','art/spartel3.png'),loadImg('forestObj','art/forest-objects.png')])).then(()=>{
 const im=IMG.forestObj;if(im)for(const [k,[x,y,w,h]] of Object.entries(FORESTDATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);SP['fo_'+k]=c}
 for(const id of ['forest','westcape'])if(MAPS[id]){MAPS[id].pre=null;MAPS[id].objs=null}});
{const old=MAPS.forest,m=gridMap('forest',[
'################################',
'#.............#................#',
'###..##.##.###.....######.....##',
'#..............##..####...###..#',
'#..............................#',
'#.....................####.....#',
'#..##......##..................#',
'#.....###.........##..##......##',
'#...................##...###...#',
'...............................#',
'#...............................',
'#..............................#',
'#...........##.................#',
'##...............##.###........#',
'#.........................###..#',
'#.....................##.......#',
'#...###..###...######..........#',
'################################'],{name:'Cedar Forest',outdoor:true,enc:false,out:'T',paint:{img:'forest3',sx:0,sy:0}});
 if(old)m.dim=old.dim;m.signs={};
 warp(m,0,9,'westcape',-22,-8,'left');warp(m,31,10,'hill',1,9,'right')}
{const m=gridMap('westcape',[
'##########....,,........',
'~~~~~~~##.....,,,...,,..',
'~~~~~~##...#........,,..',
'~~~~~~##,,,###..........',
'~~~~~~##.,,###..........',
'~~~~~~~##...............',
'~~~~~~~##...............',
'~~~~~~~#####........P...',
'~~~~~~##................',
'~~~~~~####..............',
'~~~~~#..............,,..',
'~~~~~#.............,,,..',
'~~~~~#######.......,,#..',
'~~~~~~~~~##.#...........',
'~~~~~~~~~####...........',
'~~~~~~~~~~....,,........',
'~~~~~~~~~...,,,,,...#...',
'########...,,,,.....##..'],{name:'Cap Spartel',outdoor:true,enc:false,out:'T',paint:{img:'spartel3',sx:0,sy:0}});
 m.signs={'20,7':'CAP SPARTEL — the Atlantic Ocean to the WEST. Watch the sunset here (Maghrib), then the red twilight disappear (Isha).'};
 warp(m,23,8,'forest',-1,-9,'right')}
MAPS.forest.outdoor=true;MAPS.westcape.outdoor=true;
/* the old maps' pictures (the darkened hut, the old signs and the old lighthouse) go: only the furniture of the layout stays */
for(const id of ['forest','westcape']){const m=MAPS[id];m.extra=(m.extra||[]).filter(o=>String(o.sp).startsWith('fo_'));m.objs=null;m.pre=null}
/* old squares (warps from the hill, the travel map, the story) */
{const FR={'22,8':[30,10],'23,8':[31,10],'21,8':[29,10],'1,8':[1,9],'0,8':[0,9]},CR={'14,7':[22,8],'15,7':[23,8],'13,7':[21,8]};
 REMAP.forest=(x,y)=>(FR[x+','+y]||[clamp(Math.round(x*31/23),1,30),clamp(Math.round(y*17/15),1,16)]).slice();
 REMAP.westcape=(x,y)=>(CR[x+','+y]||[clamp(Math.round(x*23/15),10,22),clamp(Math.round(y*17/11),1,16)]).slice()}
/* the story's people and things, in the new places */
{const POS={mehdi:['forest',7,13,'right'],anasF:['forest',10,13,'left'],yousF:['forest',7,14,'right'],picnic:['forest',8,13,'down'],
  sahir:['forest',19,4,'down'],client:['forest',19,5,'up'],fireF:['forest',17,4,'down'],scopeW:['westcape',7,10,'down']};
 for(const [id,p] of Object.entries(POS)){const d=NPCDEFS.find(n=>n.id===id);if(!d)continue;const a0=d.at;
  d.at=function(){const a=a0.apply(this,arguments);return a&&(a[0]==='forest'||a[0]==='westcape')?p.slice():a}}
 const sc=NPCDEFS.find(n=>n.id==='scopeW');if(sc){const fn=(x,y)=>{const c=SP.fo_telescope;if(!c)return;const w=c.width/2,h=c.height/2;g.drawImage(c,x+8-w/2,y+16-h,w,h);return y+16-h-4};
  Object.defineProperty(sc,'draw',{get:()=>SP.fo_telescope?fn:undefined,set:v=>{},configurable:true})}
 const bm=NPCDEFS.find(n=>n.id==='beam');if(bm)bm.at=()=>null}
/* the lighthouse light: at night, two beams turn round the lamp (about 8 seconds a turn), the lamp flashes when a beam
   points towards us; drawn over the night shade, from the lighthouse piece wherever it has been placed */
function lighthouseBeam(){if(G.map!=='westcape'||battle)return;const a=skyLight();if(a==null||a>-2)return;
 const m=MAPS.westcape,L=(m.extra||[]).find(o=>o.sp==='fo_lighthouse');if(!L)return;
 const [ppx,ppy]=mePix(),Z=S.zoom||1,VW=160/Z,VH=144/Z,mw=m.w*16,mh=m.h*16;
 const cx=mw<=VW?(mw-VW)/2:clamp(ppx-(VW/2-8),0,mw-VW),cy=mh<=VH?(mh-VH)/2:clamp(ppy-(VH/2-8),0,mh-VH);
 const lx=L.x-L.w/2+L.w*.23-cx,ly=L.y-L.h+L.h*.15-cy,k=Math.min(1,(-a-2)/8),an=clock/1300;
 g.save();g.setTransform(2*Z,0,0,2*Z,0,0);g.globalCompositeOperation='lighter';
 for(const off of [0,Math.PI]){const b=an+off,gr=g.createRadialGradient(lx,ly,2,lx,ly,230);gr.addColorStop(0,`rgba(255,244,190,${.55*k})`);gr.addColorStop(.5,`rgba(255,236,160,${.22*k})`);gr.addColorStop(1,'rgba(255,236,160,0)');
  g.fillStyle=gr;g.beginPath();g.moveTo(lx,ly);g.arc(lx,ly,230,b-.07,b+.07);g.closePath();g.fill()}
 const flash=Math.max(0,Math.cos(an-Math.PI/2))**24+Math.max(0,Math.cos(an+Math.PI/2))**24,r=5+flash*9;
 const hg=g.createRadialGradient(lx,ly,0,lx,ly,r);hg.addColorStop(0,`rgba(255,250,220,${Math.min(1,.7*k+flash*.5)})`);hg.addColorStop(1,'rgba(255,240,180,0)');
 g.fillStyle=hg;g.beginPath();g.arc(lx,ly,r,0,7);g.fill();g.restore()}
{const _hud=drawClockHud;drawClockHud=function(){try{lighthouseBeam()}catch(e){}return _hud.apply(this,arguments)}}
