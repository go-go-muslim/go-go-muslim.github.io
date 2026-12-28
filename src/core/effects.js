/* src/core/effects.js
   Visual effects: emotes, particles, shake, fades, cut scenes (setCut).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- FX ---------- */
let PARTS=[],PROJ=[],SHAKE={until:0,mag:0},CUT=null,FLASH={until:0,c:'#fff',a:1};
function shake(ms,mag=2){SHAKE={until:clock+ms,mag}}
function puff(x,y,n,cols,spd=.04,gr=0,life=500,size=1){for(let i=0;i<n;i++){const a=R()*Math.PI*2,v=spd*(.4+R());PARTS.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(gr?spd*1.4:0),g:gr,life,max:life,c:pick(cols),s:size})}}
function leafFall(x,y,dist){PARTS.push({leaf:1,x,y,y0:y,vx:0,vy:dist/2600,g:0,life:2600,max:2600,c:'#7ac04a',s:2})}
function emote(id,k,ms=1400){const n=id==='me'?P:npcs.find(n=>n.id===id);if(n)n.emote={k,until:clock+ms,t0:clock}}
function anim(id,k,ms=600){const n=npcs.find(n=>n.id===id);if(n)n.anim={k,t0:clock,until:clock+ms}}
function throwArc(kind,from,to,dur,hgt){return new Promise(res=>PROJ.push({kind,x0:from[0],y0:from[1],x1:to[0],y1:to[1],dur,hgt,t0:clock,res}))}
function setCut(draw,overlay){CUT=draw?{draw,t0:clock,overlay}:null}
function flash(c='#fff',ms=120){FLASH={until:clock+ms,c,ms}}
const hashId=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const blinkOf=id=>(clock+hashId(id)*37)%4300<140;
function mePix(){let x=G.x*16,y=G.y*16;if(P.moving){x=(P.fx+(G.x-P.fx)*P.t)*16;y=(P.fy+(G.y-P.fy)*P.t)*16}return[x,y]}
function npcPix(id){const n=npcs.find(n=>n.id===id);if(!n)return[0,0];return[(n.fx+(n.x-n.fx)*n.t)*16,(n.fy+(n.y-n.fy)*n.t)*16]}
function update(dt){
 if(P.moving){P.t+=dt/((held.b?150:290)*(P.len||1));if(held.b&&R()<.2){const [x,y]=mePix();puff(x+8,y+14,1,['#d9c9a0','#efe4c8','#ffffff'],.02,0,320)}if(P.t>=1){P.t=1;P.moving=false;P.lastEnd=clock;onStep()}}
 if(!P.moving&&!busy&&!menuOpen&&!onTitle&&!CUT){const d=dirOrder[dirOrder.length-1];
  if(d&&held[d]){if(d!==G.dir&&clock-(P.lastEnd||0)>140&&!P.turning){G.dir=d;P.turning=clock}else if(!P.turning||clock-P.turning>110){P.turning=0;tryStep(d)}}else if(stick.on)stickStep();else P.turning=0}
 stickMenus();
 for(const n of npcs){if(n.moving){n.t+=dt/(n.spd||320);if(n.t>=1){n.t=1;n.moving=false}continue}
  if(busy||menuOpen)continue;
  if(n.def.route&&!n.moving){routeStep(n,dt);continue}
  const sitN=n.def.sit&&(typeof n.def.sit==='function'?n.def.sit():n.def.sit);const wr=n.def.wander!=null?n.def.wander:((n.def.obj||n.def.draw||n.def.still||sitN||G.ch>=5)?0:2);
  if(wr&&!busy&&!n.moving){n.wt=(n.wt==null?1+R()*2.5:n.wt)-dt/1000;if(n.wt<=0){n.wt=1.1+R()*2.6;const d=pick(['up','down','left','right']);n.dir=d;const [dx,dy]=DIRS[d],nx=n.x+dx,ny=n.y+dy;if(Math.abs(nx-n.hx)<=wr&&Math.abs(ny-n.hy)<=wr&&isFree(nx,ny)&&!noWander(nx,ny)){n.fx=n.x;n.fy=n.y;n.x=nx;n.y=ny;n.t=0;n.moving=true}}}
  else if(n.def.look){n.wt-=dt/1000;if(n.wt<=0){n.wt=2.5+R()*4;const dx=G.x-n.x,dy=G.y-n.y;if(Math.abs(dx)+Math.abs(dy)<=3)n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');else n.dir=R()<.7?n.hd:pick(['left','right','down'])}}}
 for(const p of PARTS){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.life-=dt}PARTS=PARTS.filter(p=>p.life>0);
 for(const pr of PROJ){if(clock-pr.t0>=pr.dur){pr.done=1;pr.res()}}PROJ=PROJ.filter(p=>!p.done);
 if(pendingAdhan&&!busy&&!menuOpen&&!onTitle&&!P.moving){const k=pendingAdhan;pendingAdhan=null;run(()=>adhanPause(k))}
}
let battle=null;
function drawFlash(){if(clock<FLASH.until){g.globalAlpha=(FLASH.until-clock)/FLASH.ms;g.fillStyle=FLASH.c;g.fillRect(0,0,160,144);g.globalAlpha=1}}
function drawEmote(k,x,y,age){y-=age<160?Math.round((1-age/160)*4):0;
 if(k==='sweat'){g.fillStyle='#2b2135';g.fillRect(x+8,y+5,4,5);g.fillStyle='#8fd0ff';g.fillRect(x+9,y+6,2,3);g.fillRect(x+9,y+5,1,1);g.fillStyle='#fff';g.fillRect(x+9,y+7,1,1);return}
 g.fillStyle='#2b2135';g.fillRect(x-1,y,12,9);g.fillRect(x,y-1,10,11);g.fillRect(x+3,y+10,3,2);g.fillStyle='#fff';g.fillRect(x,y,10,9);g.fillRect(x+4,y+9,1,2);
 const P2=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
 if(k==='!'){P2(4,1,2,5,'#e04848');P2(4,7,2,1,'#e04848')}
 else if(k==='?'){P2(3,1,4,1,'#3f78d6');P2(6,2,1,2,'#3f78d6');P2(4,4,2,1,'#3f78d6');P2(4,5,1,1,'#3f78d6');P2(4,7,1,1,'#3f78d6')}
 else if(k==='anger'){const c=Math.floor(clock/160)%2?'#e02828':'#ff6a5a';P2(2,1,2,1,c);P2(1,2,1,2,c);P2(6,1,2,1,c);P2(8,2,1,2,c);P2(1,5,1,2,c);P2(2,7,2,1,c);P2(8,5,1,2,c);P2(6,7,2,1,c)}
 else if(k==='heart'){const c='#e0406a';P2(2,2,2,1,c);P2(6,2,2,1,c);P2(1,3,8,2,c);P2(2,5,6,1,c);P2(3,6,4,1,c);P2(4,7,2,1,c);P2(2,3,1,1,'#ff9ab4')}
 else if(k==='...'){const n=1+Math.floor(age/280)%3;for(let i=0;i<n;i++)P2(1+i*3,4,2,2,'#2b2135')}
 else if(k==='note'){P2(6,1,1,6,'#2e9e7a');P2(6,1,3,1,'#2e9e7a');P2(8,2,1,1,'#2e9e7a');P2(3,5,3,3,'#2e9e7a')}
 else if(k==='zzz'){P2(2,1,4,1,'#3f78d6');P2(4,2,1,1,'#3f78d6');P2(3,3,1,1,'#3f78d6');P2(2,4,4,1,'#3f78d6');P2(6,5,3,1,'#6a9ae6');P2(7,6,1,1,'#6a9ae6');P2(6,7,3,1,'#6a9ae6')}
 else if(k==='star'){P2(4,1,2,7,'#e8b923');P2(1,4,8,1,'#e8b923');P2(3,3,4,3,'#f8e27a')}
}
