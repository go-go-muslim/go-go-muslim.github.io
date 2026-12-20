/* src/graphics/walk-animation.js
   Procedural walking legs, sitting pose, and drawing characters.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- procedural walking legs (8 frames per stride = 2 tiles) ---------- */
function dk(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g2=(n>>8)&255,b=n&255;r=Math.round(r*f);g2=Math.round(g2*f);b=Math.round(b*f);return`rgb(${Math.min(255,r)},${Math.min(255,g2)},${Math.min(255,b)})`}
function legFrame(key,c,kind,k,sit){let s=stepC.get(c);if(!s){s={};stepC.set(c,s)}const ck=kind+k+(sit?'s':'');if(s[ck])return s[ck];
 const M=ARTM.legs&&ARTM.legs[key];const w=c.width,h=c.height;if(!M)return c;
 if(sit){const back=key.startsWith('cb');
  if(M.legs){const cr=M.crotch,S=h>40?5:4;
   if(back){const H2=cr+3,o=mkc(w,H2),x=o.getContext('2d');x.drawImage(c,0,0,w,H2,0,0,w,H2);return s[ck]=o}
   const S2=h>40?4:3,yb=M.yb,H2=cr+4+S2+3,o=mkc(w,H2),x=o.getContext('2d');
   x.drawImage(c,0,yb-S2-2,w,S2+3,0,cr+4,w,S2+3);              /* lower legs + shoes from the sprite */
   x.drawImage(c,0,cr+1,w,4,-1,cr+1,w+2,4);                      /* lap, a little wider (knees apart) */
   x.fillStyle='rgba(30,15,10,.28)';x.fillRect(M.L[0],cr+4,M.R[1]-M.L[0]+1,1);
   x.fillStyle='rgba(255,255,255,.14)';for(const run of [M.L,M.R])x.fillRect(run[0]+1,cr+2,run[1]-run[0]-1,1);
   x.drawImage(c,0,0,w,cr+1,0,0,w,cr+1);
   return s[ck]=o}
  /* robe: keep the upper body, drape the lower robe over the knees, feet peeking out */
  const a=Math.round(h*.58),hem=M.hem,rh=Math.max(4,Math.round((hem-a)*.45)),fh=Math.max(2,M.yb-hem);
  if(back){const H2=a+3,o=mkc(w,H2),x=o.getContext('2d');x.drawImage(c,0,0,w,H2,0,0,w,H2);return s[ck]=o}
  const H2=a+rh+fh+1,o=mkc(w,H2),x=o.getContext('2d');x.drawImage(c,0,hem+1,w,fh,0,a+rh,w,fh);x.drawImage(c,0,0,w,a,0,0,w,a);x.drawImage(c,0,a,w,hem-a+1,-1,a,w+2,rh+1);
  x.fillStyle='rgba(30,15,10,.18)';x.fillRect(3,a+1,w-6,1);return s[ck]=o}
 const ph=k/8*Math.PI*2,o=mkc(w,h),x=o.getContext('2d');
 if(kind==='front'){
  const lift=i=>Math.max(0,Math.sin(ph+i*Math.PI)),bob=(lift(0)>.6||lift(1)>.6)?-1:0;
  if(M.legs){const top=M.crotch+1,yb=M.yb;
   for(const [i,run] of [[0,M.L],[1,M.R]]){const l=lift(i),up=Math.round(l*4.2),x0=run[0],ww=run[1]-run[0]+1,foot=yb-up;
    x.fillStyle=dk(M.pc,.55);x.fillRect(x0-.5,top+bob,ww+1,foot-2-(top+bob)+1);
    x.fillStyle=M.pc;x.fillRect(x0,top+bob,ww,foot-2-(top+bob));
    x.fillStyle=dk(M.pc,1.25);x.fillRect(x0+1,top+bob+1,1,foot-3-(top+bob)-1);
    if(l>.35){x.fillStyle=dk(M.pc,1.45);x.fillRect(x0+1,Math.round((top+foot)/2)-1+bob,ww-2,1)}
    x.fillStyle=dk(M.sc,.6);x.fillRect(x0-.5,foot-2,ww+1,3);x.fillStyle=M.sc;x.fillRect(x0,foot-2,ww,2);x.fillStyle=dk(M.sc,1.4);x.fillRect(x0+1,foot-2,ww-2,1)}
   x.drawImage(c,0,0,w,top+1,0,bob,w,top+1)}
  else{const hem=M.hem;
   for(const [i,run] of [[0,M.L],[1,M.R]]){const up=Math.round(lift(i)*3.2),x0=run[0]-1,ww=run[1]-run[0]+3;x.drawImage(c,x0,hem+1,ww,h-hem-1,x0,hem+1-up+bob,ww,h-hem-1)}
   const sw=Math.sin(ph)>.55?1:Math.sin(ph)<-.55?-1:0;x.drawImage(c,0,0,w,hem-5,0,bob,w,hem-5);x.drawImage(c,0,hem-5,w,6,sw,hem-5+bob,w,6)}
  /* arm swing */
  const at=Math.round(h*.42),ah=Math.round(h*.22),aw=Math.max(3,Math.round(w*.2)),d=Math.round(Math.sin(ph)*2);
  if(d){const t2=mkc(w,h),tx=t2.getContext('2d');tx.drawImage(o,0,0);
   x.clearRect(0,at-2,aw,ah+4);x.drawImage(t2,0,at,aw,ah,0,at+d,aw,ah);x.drawImage(t2,0,at-2,aw,2,0,at-2+Math.min(0,d),aw,2-Math.min(0,d));
   x.clearRect(w-aw,at-2,aw,ah+4);x.drawImage(t2,w-aw,at,aw,ah,w-aw,at-d,aw,ah);x.drawImage(t2,w-aw,at-2,aw,2,w-aw,at-2+Math.min(0,-d),aw,2-Math.min(0,-d))}
  return s[ck]=o}
 /* side view: thigh + shin + shoe drawn as jointed limbs */
 const hip=M.hip,yb=M.yb,hx=M.hx,total=yb-1-hip,T=total*.52,S=total*.48-1;const bob=-Math.round((1-Math.abs(Math.sin(ph)))*1);
 const limb=(i)=>{const p=ph+i*Math.PI,a=.56*Math.sin(p),bend=Math.max(0,Math.cos(p))*1.0;const kx=hx+T*Math.sin(a),ky=hip+bob+T*Math.cos(a);const sa=a-bend;const ax=kx+S*Math.sin(sa),ay=ky+S*Math.cos(sa);return{kx,ky,ax,ay,lifted:bend>.3}};
 const draw=(i,f)=>{const L=limb(i);x.lineCap='round';x.lineJoin='round';
  x.strokeStyle=dk(M.pc,.5*f);x.lineWidth=4.6;x.beginPath();x.moveTo(hx,hip+bob);x.lineTo(L.kx,L.ky);x.lineTo(L.ax,L.ay);x.stroke();
  x.strokeStyle=dk(M.pc,f);x.lineWidth=3.2;x.beginPath();x.moveTo(hx,hip+bob);x.lineTo(L.kx,L.ky);x.lineTo(L.ax,L.ay);x.stroke();
  x.fillStyle=dk(M.sc,.55*f);x.fillRect(Math.round(L.ax)-2.5,Math.round(L.ay)-1,6.5,3);x.fillStyle=dk(M.sc,f);x.fillRect(Math.round(L.ax)-2,Math.round(L.ay)-1,5.5,2);x.fillStyle=dk(M.sc,1.4*f);x.fillRect(Math.round(L.ax)-1,Math.round(L.ay)-1,3,1)};
 draw(1,.78);draw(0,1);
 const cut=M.hem?M.hem+1:hip+2;x.drawImage(c,0,0,w,cut,0,bob,w,cut);
 return s[ck]=o}
/* character sprite: L={f:index, side:'k'|'w'|'p'} ; phase = parity(0|1) + progress within the tile (0..1) */
const SIDE={k:{stand:'sk5'},w:{stand:'sw0'},p:{stand:'sp0'}};
function frameOf(moving,phase){if(!moving)return 0;const f=Math.floor(((phase||0)%2)/2*8);return(f%8+8)%8}
function charImg(L,dir,moving,phase,sit){if(!L||L.f==null)return null;const k=frameOf(moving,phase);
 if(!sit&&(dir==='left'||dir==='right')&&L.side&&SIDE[L.side]){const key=SIDE[L.side].stand,base=SP[key];if(!base)return null;const c=legFrame(key,base,'side',k);return dir==='left'?mirror(c):c}
 const key=(dir==='up'?'cb':'cf')+L.f,base=SP[key];if(!base)return null;
 if(sit)return legFrame(key,base,'front',0,1);
 if(!moving)return base;return legFrame(key,base,'front',k)}
function drawShadow(px,py,w){g.fillStyle='rgba(30,20,10,.22)';g.beginPath();g.ellipse(px+8,py+14.5,w||5.5,2.2,0,0,7);g.fill()}
/* draw a character whose tile top-left is (px,py) in logical px; returns head y */
function drawChar(L,dir,moving,phase,px,py,ox=0,oy=0,sit){const c=charImg(L,dir,moving,phase,sit);if(!c)return py-16;const w=c.width/2,h=c.height/2;const sy=sit?-1:0;g.drawImage(c,px+8-w/2+ox,py+15-h+oy+sy,w,h);return py+15-h-11+oy+sy}
