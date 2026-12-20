/* src/graphics/ants.js
   The anthill and the magnifier close-up.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- ANTS: anthill + live trail (world) and magnifier close-up ---------- */
function antPath(s,x,y){/* from crumb (s=0) to hole (s=1), logical px */const x0=x+25,y0=y+19,x1=x+8,y1=y+11.5,cxp=x+20,cyp=y+9;const u=1-s;return[u*u*x0+2*u*s*cxp+s*s*x1,u*u*y0+2*u*s*cyp+s*s*y1]}
function drawAnthill(x,y){
 /* bread crumb at the start of the trail */
 g.fillStyle='rgba(40,25,10,.25)';g.beginPath();g.ellipse(x+25.5,y+20.2,2.6,.9,0,0,7);g.fill();
 g.fillStyle='#e9c98c';g.fillRect(x+24,y+18,3,1.5);g.fillStyle='#c8964f';g.fillRect(x+24,y+19.5,3,.5);g.fillStyle='#fbe6b8';g.fillRect(x+24.5,y+18,1,.5);
 /* mound */
 g.fillStyle='rgba(40,25,10,.22)';g.beginPath();g.ellipse(x+8,y+13.6,6.5,2.2,0,0,7);g.fill();
 g.fillStyle='#8a5e36';g.beginPath();g.ellipse(x+8,y+12,6,3.2,0,0,7);g.fill();
 g.fillStyle='#a8774a';g.beginPath();g.ellipse(x+7.5,y+11.3,4.6,2.3,0,0,7);g.fill();
 g.fillStyle='#c29462';for(const [a,b] of [[4,11],[6,10],[10,10.5],[11,12],[5.5,12.5],[9,13]])g.fillRect(x+a,y+b,.5,.5);
 g.fillStyle='#2c190c';g.beginPath();g.ellipse(x+8,y+11.4,1.5,.8,0,0,7);g.fill();
 /* ants: 8 carrying crumbs to the hole, 5 going back */
 const T=clock;
 const ant=(px,py,ang,carry)=>{const c=Math.cos(ang),s=Math.sin(ang);g.fillStyle='#1c120b';
  for(const k of [-1,0,1])g.fillRect(Math.round((px+c*k*.6)*2)/2,Math.round((py+s*k*.6)*2)/2,.5,.5);
  if(carry){g.fillStyle='#f3dfae';g.fillRect(Math.round((px+c*1.2)*2)/2,Math.round((py+s*1.2)*2)/2,.5,.5)}};
 for(let i=0;i<8;i++){const s=((T/7000)+i/8)%1;const [a,b]=antPath(s,x,y),[a2,b2]=antPath(Math.min(1,s+.01),x,y);const w=Math.sin(T/90+i*2)*.25;ant(a+w,b-w,Math.atan2(b2-b,a2-a),i%3!==2)}
 for(let i=0;i<5;i++){const s=1-(((T/6000)+i/5+.1)%1);const [a,b]=antPath(s,x,y),[a2,b2]=antPath(Math.max(0,s-.01),x,y);ant(a+.8,b+.8,Math.atan2(b2-b,a2-a),false)}
}
/* magnifier close-up: 'day' then 'dark' (the shadow of the stone) */
const ANTGROUND=(()=>{const c=mkc(320,288),x=c.getContext('2d');const r=rnd(77);x.fillStyle='#c99f68';x.fillRect(0,0,320,288);
 for(let i=0;i<2600;i++){x.fillStyle=['#b98d58','#d9b27c','#a97f4d','#e2c08e','#9c744a'][Math.floor(r()*5)];const s=1+Math.floor(r()*3);x.fillRect(Math.floor(r()*320),Math.floor(r()*288),s,s)}
 for(let i=0;i<40;i++){const px=r()*320,py=r()*288,rr=3+r()*6;x.fillStyle=['#8d7a66','#a39380','#b8a894'][i%3];x.beginPath();x.ellipse(px,py,rr,rr*.7,r()*3,0,7);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.ellipse(px-rr*.3,py-rr*.3,rr*.35,rr*.2,0,0,7);x.fill()}
 /* blades of grass at edges */
 for(let i=0;i<70;i++){const px=r()*320,py=r()<.5?r()*40:248+r()*40;x.strokeStyle=['#6f8a33','#87983a','#a6b444'][i%3];x.lineWidth=2;x.beginPath();x.moveTo(px,py+14);x.quadraticCurveTo(px+4,py+6,px+2*(r()-.5)*6,py);x.stroke()}
 return c})();
function antLensPath(s){/* crumbs (right) -> nest hole (left), passing under the stone's shadow */const P0=[96,114],P1=[138,96],P2=[78,52],P3=[34,64];const u=1-s;return[u*u*u*P0[0]+3*u*u*s*P1[0]+3*u*s*s*P2[0]+s*s*s*P3[0],u*u*u*P0[1]+3*u*u*s*P1[1]+3*u*s*s*P2[1]+s*s*s*P3[1]]}
function bigAnt(x,y,ang,t,carry,a){g.save();g.translate(x,y);g.rotate(ang);g.scale(.85,.85);g.globalAlpha=a;const lg=Math.sin(t/55);
 g.strokeStyle='#1a100a';g.lineWidth=.6;
 for(const [lx,sgn] of [[-1.2,1],[0,-1],[1.2,1]]){for(const side of [-1,1]){const sw=lg*sgn*side*.9;g.beginPath();g.moveTo(lx,0);g.lineTo(lx+sw+(lx<0?-1:lx>0?1:0)*.6,side*2.2);g.lineTo(lx+sw*1.4+(lx<0?-1.6:lx>0?1.6:0),side*3.4);g.stroke()}}
 g.fillStyle='#24160d';g.beginPath();g.ellipse(-3,0,2.4,1.7,0,0,7);g.fill();
 g.beginPath();g.ellipse(0,0,1.4,.9,0,0,7);g.fill();g.beginPath();g.ellipse(2.4,0,1.3,1.2,0,0,7);g.fill();
 g.fillStyle='rgba(255,230,200,.35)';g.fillRect(-3.8,-1.1,1.4,.6);
 g.beginPath();g.moveTo(3.2,-.5);g.lineTo(4.6,-1.8);g.lineTo(5.6,-1.4);g.moveTo(3.2,.5);g.lineTo(4.6,1.8);g.lineTo(5.6,1.5);g.stroke();
 if(carry){g.fillStyle='#f1dba4';g.beginPath();g.ellipse(4.6,0,1.7,1.3,.4,0,7);g.fill();g.fillStyle='#c9964e';g.fillRect(4.2,.4,1.4,.5)}
 g.restore();g.globalAlpha=1}
function antScene(mode){return t=>{
 const dk=mode==='dark'?Math.min(1,t/2500):0;
 g.drawImage(ANTGROUND,0,0,160,144);
 /* crumbs of bread */
 for(const [x,y,w,h] of [[90,112,9,6],[101,118,5,4],[84,119,4,3],[104,110,3,3]]){g.fillStyle='#d6a85e';g.fillRect(x,y,w,h);g.fillStyle='#f3dba6';g.fillRect(x+1,y,w-2,h-2);g.fillStyle='#b07a3c';g.fillRect(x,y+h-1,w,1)}
 /* nest hole */
 g.fillStyle='#8a5e36';g.beginPath();g.ellipse(32,64,17,10,0,0,7);g.fill();g.fillStyle='#a8774a';g.beginPath();g.ellipse(31,62,13,7,0,0,7);g.fill();g.fillStyle='#1d0f06';g.beginPath();g.ellipse(32,63,5,3,0,0,7);g.fill();
 /* ants */
 const N=9;for(let i=0;i<N;i++){const s=((t/9000)+i/N)%1;const [x,y]=antLensPath(s),[x2,y2]=antLensPath(Math.min(1,s+.004));const w=Math.sin(t/120+i*1.3)*.8;
  let a=1;if(s>.82)a=Math.max(0,1-(s-.82)/.18*1.1);bigAnt(x+w,y,Math.atan2(y2-y,x2-x),t+i*40,i%4!==3,a)}
 for(let i=0;i<4;i++){const s=1-((t/8000)+i/4+.05)%1;const [x,y]=antLensPath(s),[x2,y2]=antLensPath(Math.max(0,s-.004));bigAnt(x+5,y+5,Math.atan2(y2-y,x2-x),t+i*70,false,s>.85?(1-s)/.15:1)}
 /* the stone and its shadow */
 g.fillStyle='rgba(30,18,8,.45)';g.beginPath();g.ellipse(104,86,30,13,-.15,0,7);g.fill();
 g.fillStyle='#8c8477';g.beginPath();g.ellipse(112,66,24,16,-.2,0,7);g.fill();g.fillStyle='#a69e90';g.beginPath();g.ellipse(108,61,18,10,-.25,0,7);g.fill();g.fillStyle='#c4bcae';g.beginPath();g.ellipse(103,57,8,4,-.3,0,7);g.fill();
 /* darkness: night falls under the stone */
 if(dk>0){g.fillStyle=`rgba(6,8,24,${.86*dk})`;g.fillRect(0,0,160,144);for(let i=0;i<N;i++){const s=((t/9000)+i/N)%1;const [x,y]=antLensPath(s);g.fillStyle=`rgba(120,130,170,${.10*dk})`;g.fillRect(x-1,y-.5,2,1)}}
 /* lens */
 g.fillStyle='#000';g.beginPath();g.rect(0,0,160,144);g.arc(80,66,58,0,Math.PI*2);g.fill('evenodd');
 g.strokeStyle='#7a5a2c';g.lineWidth=7;g.beginPath();g.moveTo(122,108);g.lineTo(150,138);g.stroke();g.strokeStyle='#9c7642';g.lineWidth=3;g.beginPath();g.moveTo(123,107);g.lineTo(150,135);g.stroke();
 g.strokeStyle='#c9a24a';g.lineWidth=3.5;g.beginPath();g.arc(80,66,58,0,7);g.stroke();g.strokeStyle='#6a4a18';g.lineWidth=1;g.beginPath();g.arc(80,66,55.5,0,7);g.stroke();
 g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=2;g.beginPath();g.arc(80,66,50,3.7,4.5);g.stroke()}}
