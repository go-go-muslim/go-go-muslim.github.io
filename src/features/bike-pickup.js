/* src/features/bike-pickup.js
   Late for school, the new way (Dec 28): at 10:30, if Hamza is not in class, Ammi Hassan the school caretaker comes
   for him on his red tandem bicycle (the creator's art, assets/art/bike.png, cut by tools/cut-bike.py), right where
   Hamza is. Hamza freezes with a "?", the bicycle rides in from the nearest exit of the map along the paths, rings
   its bell; Hamza climbs onto the back seat and they race off to school. Indoors, Hamza first steps out of the
   building. If no path can be found, the old street scene of daily-life.js plays.
   (All files share one scope and load in the order of src/manifest.json.) */
const BK={};let BIKE=null;
const BIKE_MAPS=new Set(['village','fields','quarter','souk','hill','shrine','forest','eastcape','westcape']);
ARTP.then(()=>loadImg('bike','art/bike.png')).then(()=>{const im=IMG.bike;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(BIKEDATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);BK[k]=c}
 BK.hassanSitL=mirror(BK.hassanSitR);
 /* seen from the front he sits on the saddle: keep him above the chair of the pose sheet */
 {const s=BK.hassanSitF,h=Math.round(s.height*.74),c=mkc(s.width,h);c.getContext('2d').drawImage(s,0,0,s.width,h,0,0,s.width,h);BK.hassanRideF=c}});
/* the bicycle is an NPC while it is on the map, so it moves smoothly and is drawn in depth order */
N('bikeH',{nv:1,at:()=>BIKE?[G.map,BIKE.x,BIKE.y,BIKE.dir]:null,draw:bikeDraw,talk:async()=>{}});
function bkBlit(c,x,y,flip){if(!c)return;g.drawImage(c,Math.round(x),Math.round(y),c.width/2,c.height/2)}
function bikeDraw(x,y){const n=WN;let d=(n&&n.dir)||'left';if(!BIKE)return;
 if(d==='left'||d==='right')BIKE.h=d;if(d==='up')d=BIKE.h||'left';
 const ride=BIKE.hamza,mv=n&&n.moving,bob=mv?-Math.abs(Math.sin(clock/55))*.6:0,cx=x+8,base=y+16;
 g.fillStyle='rgba(30,20,10,.25)';g.beginPath();g.ellipse(cx,base-1,d==='down'?6:20,2,0,0,7);g.fill();
 if(d==='down'){const b=BK.redF,r=BK.hassanRideF,hz=S2.hamza0;
  if(ride&&hz){const hh=Math.round(hz.height*.7),w=hz.width/2;g.drawImage(hz,0,0,hz.width,hh,cx-w/2,base-20-hh/2+bob,w,hh/2)}
  if(b)bkBlit(b,cx-b.width/4,base-b.height/2+bob);
  if(r)bkBlit(r,cx-r.width/4,base-12-r.height/2+bob);return}
 const R=d==='right',b=BK[R?'redR':'redL'],bw=b?b.width/2:36,bh=b?b.height/2:19,x0=cx-bw/2,y0=base-bh;
 /* saddles: front at 53% and back at 26% of the frame, seen facing right (mirrored facing left) */
 const fx=x0+bw*(R?.55:.45),rx=x0+bw*(R?.27:.73),sy=y0+bh*.3;
 if(ride){const hz=S2[R?'hamza2':'hamza2L'];if(hz){const w=hz.width/2,h=hz.height/2;bkBlit(hz,rx-w*(R?.42:.58),sy-h*.66+bob)}}
 if(b)bkBlit(b,x0,y0+bob);
 const r=BK[R?'hassanSitR':'hassanSitL'];if(r){const w=r.width/2,h=r.height/2;bkBlit(r,fx-w*(R?.42:.58),sy-h*.64+bob)}}
/* the path: from Hamza, over walkable ground, to an exit at the edge of the map, 7-30 squares away if possible */
function bikePath(){const m=MAPS[G.map];if(!m)return null;const W=m.w,H=m.h,ok=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&WALK.has(m.t[y][x]);
 const prev=new Map(),dist=new Map(),q=[[G.x,G.y]],key=(x,y)=>x+','+y;dist.set(key(G.x,G.y),0);let ends=[];
 while(q.length){const [x,y]=q.shift(),d=dist.get(key(x,y));if((x===0||y===0||x===W-1||y===H-1)&&d>0)ends.push([x,y,d]);
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=key(nx,ny);if(!ok(nx,ny)||dist.has(k))continue;dist.set(k,d+1);prev.set(k,[x,y]);q.push([nx,ny])}}
 if(!ends.length)return null;const good=ends.filter(e=>e[2]>=7&&e[2]<=30);const e=good.length?good.reduce((a,b)=>a[2]<=b[2]?a:b):ends.reduce((a,b)=>a[2]>=b[2]?a:b);
 const path=[];let c=[e[0],e[1]];while(c&&!(c[0]===G.x&&c[1]===G.y)){path.push(c);c=prev.get(key(c[0],c[1]))}
 if(path.length<2)return null;
 /* the bicycle stops two squares before Hamza, so it doesn't run into him */
 if(path.length>=3)path.pop();
 return path}   /* from the edge to the square next to Hamza (or one before) */
const bkDirs=p=>{let s='';for(let i=1;i<p.length;i++){const dx=p[i][0]-p[i-1][0],dy=p[i][1]-p[i-1][1];s+=dx>0?'r':dx<0?'l':dy>0?'d':'u'}return s};
const bkBack=s=>s.split('').reverse().map(c=>({r:'l',l:'r',u:'d',d:'u'})[c]).join('');
{const _oldBike=bikeToSchool;
 bikeToSchool=async function(){
  /* indoors: Hamza first steps outside */
  for(let k=0;k<3&&!BIKE_MAPS.has(G.map);k++){const m=MAPS[G.map],w=(m.warps||[]).find(w=>BIKE_MAPS.has(w.to))||(m.warps||[])[0];if(!w)break;
   await fadeOut();loadMap(w.to,w.tx,w.ty,w.dir);refreshNpcs(true);await fadeIn()}
  const path=BIKE_MAPS.has(G.map)?bikePath():null;if(!path)return _oldBike();
  await say(`10:30 already... and Hamza is not at school!`);hideDlg();
  const go=bkDirs(path),last=path[path.length-1];
  BIKE={x:path[0][0],y:path[0][1],dir:{r:'right',l:'left',u:'up',d:'down'}[go[0]],h:'left',hamza:0};refreshNpcs(true);
  P.moving=false;emote('me','?',2600+go.length*110);bikeBell();
  await walkNpc('bikeH',go,window.__TEST?1:110);
  const n=npcs.find(n=>n.id==='bikeH');BIKE.x=last[0];BIKE.y=last[1];
  G.dir=last[0]<G.x?'left':last[0]>G.x?'right':last[1]<G.y?'up':'down';bikeBell();
  await say(`School! School!`,HASSAN);
  await say(`Hamza! Ms. Salma sent me — the lesson started an hour ago. Hop on!`,HASSAN);hideDlg();
  /* Hamza climbs onto the back seat */
  sfx('bump');puff(G.x*16+8,G.y*16+14,6,['#e8dcc0','#c9b48a'],.03,.0002,500,2);P.hide=1;BIKE.hamza=1;await wt(350);bikeBell();
  await walkNpc('bikeH',bkBack(go),window.__TEST?1:90);
  await fadeOut();BIKE=null;P.hide=0;loadMap('school',2,6,'up');refreshNpcs(true);schoolBell();await fadeIn();
  await say(`Ah, there you are! Ammi Hassan found you. Don't be late tomorrow, Hamza.`,`Ms. Salma`);
  await teacherTalk()}}
