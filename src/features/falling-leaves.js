/* src/features/falling-leaves.js
   Leaves falling from the trees.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- leaves falling from the big tree ---------- */
const LEAVES={list:[],next:0,trees:{village:[[146,180,244,262],[30,66,106,128]]}};
function leafShape(x,y,r,s,c1,c2){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.fillStyle=c1;g.beginPath();g.moveTo(-3,0);g.quadraticCurveTo(-1,-1.9,2.6,0);g.quadraticCurveTo(-1,1.9,-3,0);g.fill();
 g.strokeStyle=c2;g.lineWidth=.35;g.beginPath();g.moveTo(-3.6,.1);g.lineTo(2.2,0);g.stroke();g.beginPath();g.moveTo(-1,0);g.lineTo(-.2,-.9);g.moveTo(.4,0);g.lineTo(1.1,-.7);g.moveTo(-1,0);g.lineTo(-.2,.9);g.moveTo(.4,0);g.lineTo(1.1,.7);g.stroke();g.restore()}
function fallingLeaves(cx,cy){const T=LEAVES.trees[G.map];if(!T)return;
 if(clock>LEAVES.next&&LEAVES.list.length<14){LEAVES.next=clock+500+Math.random()*900;const t=T[Math.floor(Math.random()*T.length)];
  const x=t[0]+Math.random()*(t[1]-t[0]),y=t[2]+Math.random()*(t[3]-t[2]),warm=Math.random()<.45;
  LEAVES.list.push({x,y,y0:y,land:y+14+Math.random()*16,ph:Math.random()*6,r:Math.random()*6,t0:clock,c1:warm?['#d9a032','#c9782c','#b8a23a'][Math.floor(Math.random()*3)]:['#5f9a3a','#7aae42'][Math.floor(Math.random()*2)],c2:warm?'#7a4a1a':'#2f5a22'})}
 for(const l of LEAVES.list){if(l.y<l.land){l.y+=.11;l.x+=Math.sin(clock/380+l.ph)*.18+.04;l.r+=.03*Math.sin(clock/300+l.ph)}else if(!l.down)l.down=clock;
  const a=l.down?Math.max(0,1-(clock-l.down)/4000):1;if(a<=0){l.dead=1;continue}g.globalAlpha=a;leafShape(l.x-cx,l.y-cy,l.down?l.r:l.r+Math.sin(clock/200+l.ph)*.6,1,l.c1,l.c2);g.globalAlpha=1}
 LEAVES.list=LEAVES.list.filter(l=>!l.dead)}
{const d=NPCDEFS.find(n=>n.id==='leaf');delete d.obj;d.draw=(x,y)=>{g.fillStyle='rgba(30,20,10,.2)';g.beginPath();g.ellipse(x+8,y+12,4,1.2,0,0,7);g.fill();leafShape(x+8,y+10,-.5+Math.sin(clock/900)*.08,1.6,'#d39a2e','#7a4a1a')}}
fxAfter=(cx,cy)=>{fallingLeaves(cx,cy);skyBirds(cx,cy)};
