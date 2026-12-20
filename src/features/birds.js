/* src/features/birds.js
   Birds that peck, fly off, and cross the sky.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- birds: small, pecking, they fly off when you come close ---------- */
const BIRDS={home:[13,14],area:[[12,13],[13,13],[14,13],[15,13],[12,14],[13,14],[14,14],[15,14],[16,14]],fly:null,b:[{dx:-3,dy:1,ph:0},{dx:2,dy:-1,ph:1.7},{dx:4,dy:3,ph:3.1}]};
function drawBird(x,y,ph,flap,dir){const peck=!flap&&Math.sin(clock/260+ph*3)>.6,hop=!flap&&Math.sin(clock/330+ph)>.92?-1.2:0;
 g.save();g.translate(x,y+hop);if(dir<0)g.scale(-1,1);
 if(!flap){g.fillStyle='rgba(30,20,10,.22)';g.beginPath();g.ellipse(0,2.2,2.2,.7,0,0,7);g.fill()}
 g.fillStyle='#7a5a3e';g.beginPath();g.ellipse(0,0,2.3,1.6,0,0,7);g.fill();
 g.fillStyle='#5a3e2a';g.beginPath();g.moveTo(-2,-.3);g.lineTo(-3.6,-.9+(flap?0:0));g.lineTo(-3.4,.5);g.fill();
 if(flap){const a=Math.sin(clock/40+ph)*2.4;g.fillStyle='#6b4e34';g.beginPath();g.moveTo(-1,-.4);g.lineTo(.2,-2.2-a);g.lineTo(1.4,-.4);g.fill()}
 else{g.fillStyle='#9a7650';g.beginPath();g.ellipse(-.3,-.2,1.3,.8,-.2,0,7);g.fill()}
 const hx=peck?2.3:1.9,hy=peck?.6:-1;g.fillStyle='#7a5a3e';g.beginPath();g.arc(hx,hy,1.05,0,7);g.fill();
 g.fillStyle='#e8b923';g.fillRect(hx+.9,hy-.1,.9,.45);g.fillStyle='#1d1620';g.fillRect(hx+.2,hy-.45,.45,.45);
 if(!flap){g.fillStyle='#c58a3a';g.fillRect(-.5,1.4,.3,.8);g.fillRect(.5,1.4,.3,.8)}g.restore()}
function birdsDraw(x,y){const n=npcs.find(q=>q.id==='birds');const F=BIRDS.fly;
 if(!F&&n&&Math.abs(G.x-n.x)+Math.abs(G.y-n.y)<=1&&G.map==='village'){
  const free=BIRDS.area.filter(([a,b])=>(Math.abs(a-G.x)+Math.abs(b-G.y))>2&&!(a===n.x&&b===n.y));if(free.length){const t=free[Math.floor(Math.random()*free.length)];BIRDS.fly={t0:clock,from:[n.x,n.y],to:t};sfx('step')}}
 if(BIRDS.fly){const f=BIRDS.fly,k=Math.min(1,(clock-f.t0)/1300),cx=G.x*16,cy=G.y*16;const sx=x-n.x*16,sy=y-n.y*16;
  if(k>=1){n.x=n.fx=f.to[0];n.y=n.fy=f.to[1];n.t=1;BIRDS.fly=null}
  else{const fx=(f.from[0]+(f.to[0]-f.from[0])*k)*16+sx,fy=(f.from[1]+(f.to[1]-f.from[1])*k)*16+sy-Math.sin(k*Math.PI)*22;
   for(const b of BIRDS.b)drawBird(fx+8+b.dx*1.4,fy+8+b.dy-Math.sin(k*Math.PI+b.ph)*3,b.ph,1,f.to[0]>=f.from[0]?1:-1);return}}
 for(const b of BIRDS.b){const wx=Math.sin(clock/1900+b.ph*2)*2.2;drawBird(x+8+b.dx+wx,y+10+b.dy,b.ph,0,Math.cos(clock/1900+b.ph*2)>0?1:-1)}}
{const d=NPCDEFS.find(n=>n.id==='birds');delete d.obj;d.draw=birdsDraw;d.pass=1}
isFree=function(x,y,forPlayer){const t=tileAt(x,y);if(!WALK.has(t))return false;const n=npcAt(x,y);if(n&&!n.def.pass)return false;if(!forPlayer&&x===G.x&&y===G.y)return false;return true};
/* birds crossing the sky on outdoor maps */
const SKYB={list:[],next:0};
function skyBirds(cx,cy){const m=MAPS[G.map];if(!m||!m.outdoor||G.f.forestDusk)return;
 if(clock>SKYB.next){SKYB.next=clock+6000+Math.random()*9000;const dir=Math.random()<.5?1:-1,n=2+Math.floor(Math.random()*3),y=cy+10+Math.random()*60;
  for(let i=0;i<n;i++)SKYB.list.push({x:(dir>0?cx-20:cx+180)-dir*i*7,y:y+(i%2)*5+i*2,dir,ph:Math.random()*6,v:.028+Math.random()*.008})}
 for(const b of SKYB.list){b.x+=b.dir*b.v*16;b.y+=Math.sin(clock/500+b.ph)*.05;const a=Math.sin(clock/70+b.ph);
  g.strokeStyle='rgba(40,30,40,.75)';g.lineWidth=.8;g.beginPath();g.moveTo(b.x-cx-2.6,b.y-cy-a*1.4);g.quadraticCurveTo(b.x-cx-1,b.y-cy-1.6-a,b.x-cx,b.y-cy);g.quadraticCurveTo(b.x-cx+1,b.y-cy-1.6-a,b.x-cx+2.6,b.y-cy-a*1.4);g.stroke()}
 SKYB.list=SKYB.list.filter(b=>b.x>cx-40&&b.x<cx+200)}
