/* src/graphics/renderer.js
   render(): draws the map, objects, characters, light and HUD.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- render ---------- */
function render(){
 g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.fillStyle='#000';g.fillRect(0,0,320,288);g.setTransform(2,0,0,2,0,0);
 if(battle){renderBattle();if(CUT&&CUT.overlay)CUT.draw(clock-CUT.t0);drawFlash();return}
 if(CUT&&!CUT.overlay){CUT.draw(clock-CUT.t0);drawFlash();return}
 const m=MAPS[G.map];if(!m)return;
 const [ppx,ppy]=mePix();
 /* the view setting: the world is drawn closer or farther (S.zoom), the HUD stays the same size */
 const Z=S.zoom||1,VW=160/Z,VH=144/Z;g.setTransform(2*Z,0,0,2*Z,0,0);ZFILL=Z!==1?[VW,VH]:null;
 const mw=m.w*16,mh=m.h*16;let cx=mw<=VW?(mw-VW)/2:clamp(ppx-(VW/2-8),0,mw-VW),cy=mh<=VH?(mh-VH)/2:clamp(ppy-(VH/2-8),0,mh-VH);
 if(clock<SHAKE.until){cx+=rint(-SHAKE.mag,SHAKE.mag);cy+=rint(-SHAKE.mag,SHAKE.mag)}
 cx=Math.round(cx*2)/2;cy=Math.round(cy*2)/2;
 const f=Math.floor(clock/550)%2;
 if(m.paint){if(m.skyDraw)m.skyDraw(cx,cy);if(IMG.atlas)paintedObjs(m);const im=IMG[m.paint.img];if(im)g.drawImage(im,m.paint.sx,m.paint.sy,m.w*32,m.h*32,-cx,-cy,mw,mh)}
 else{if(!m.pre&&IMG.atlas)buildPre(m);if(m.pre)g.drawImage(m.pre,-cx,-cy,mw,mh)}
 if(m.id==='village'&&G.f.window&&!has('sidq')&&SP.brokenWin)g.drawImage(SP.brokenWin,WIN_X-6.5-cx,WIN_Y-6-cy,13,12);
 fxBefore(cx,cy);
 const list=[];
 for(const o of (m.objs||[])){list.push({y:(o.z!=null?o.z:o.y)-cy,draw:()=>{if(o.crop)g.drawImage(o.c,0,0,Math.min(o.c.width,48),o.c.height,o.x-o.w/2-cx,o.y-o.h-cy,o.w,o.h);else g.drawImage(o.c,o.x-o.w/2-cx,o.y-o.h-cy,o.w,o.h)}})}
 for(const n of npcs){const x=(n.fx+(n.x-n.fx)*n.t)*16-cx,y=(n.fy+(n.y-n.fy)*n.t)*16-cy;list.push({y:y+15,draw:()=>drawNpc(n,x,y,f)})}
 if(G.map==='haram'){const kx=10*16+8,ky=8*16+8,ls=[LK.pilgrim,LK.pilgrim3,LK.pilgrim2];for(let i=0;i<14;i++){const r=i%2?42:54,a=-(clock/(i%2?2400:2900))-i*(Math.PI*2/14),x=kx+Math.cos(a)*r-8-cx,y=ky+Math.sin(a)*r*.82-8-cy,vx=Math.sin(a),vy=-Math.cos(a),dir=Math.abs(vx)>Math.abs(vy)?(vx>0?'right':'left'):(vy>0?'down':'up');list.push({y:y+15,draw:()=>{drawShadow(x,y);drawChar(ls[i%3],dir,true,(clock/560+i*.37)%2,x,y)}})}}
 if(P.bed)list.push({y:LYING_Y-cy,draw:()=>drawLying(cx,cy)});else if(!P.hide)
 list.push({y:ppy-cy+15,draw:()=>{const x=ppx-cx,y=ppy-cy;drawShadow(x,y);const head=drawChar(playerLook(),P.sit?P.sit:G.dir,P.moving,(P.par&1)+Math.min(P.t,.999),x,y,0,0,P.sit?1:0);if(!P.moving&&tileAt(G.x,G.y)===','&&m.pre)g.drawImage(m.pre,G.x*32,G.y*32+18,32,14,x,y+9,16,7);if(P.emote&&clock<P.emote.until)drawEmote(P.emote.k,x+3,head,clock-P.emote.t0)}});
 list.sort((a,b)=>a.y-b.y).forEach(o=>o.draw());fxAfter(cx,cy);
 if(G.map==='school'&&SCH.board){g.save();g.fillStyle='rgba(244,242,228,.92)';g.font='bold 5px sans-serif';g.textAlign='center';g.fillStyle='#1d4fa0';g.font='bold 6px sans-serif';const t=tr(SCH.board);g.fillText(t,(SCH.bx||5.5*16)-cx,(SCH.by||1*16+12)-cy,SCH.bw||56);g.restore()}
 for(const p of PARTS){const a=Math.min(1,p.life/p.max*1.6);g.globalAlpha=a;g.fillStyle=p.c;if(p.leaf){const k=1-p.life/p.max,x=p.x+Math.sin(k*9)*5-cx,y=p.y-cy;g.fillRect(x,y,2,1);g.fillRect(x+1,y+1,1,1)}else g.fillRect(p.x-cx,p.y-cy,p.s,p.s)}g.globalAlpha=1;
 for(const pr of PROJ){const k=Math.min(1,(clock-pr.t0)/pr.dur),x=pr.x0+(pr.x1-pr.x0)*k-cx,y=pr.y0+(pr.y1-pr.y0)*k-Math.sin(k*Math.PI)*pr.hgt-cy;
  g.fillStyle='rgba(0,0,0,.18)';g.fillRect(pr.x0+(pr.x1-pr.x0)*k-cx-2,pr.y0+(pr.y1-pr.y0)*k-cy+3,5,2);
  if(pr.kind==='ball'){const s=Math.floor(clock/70)%2;g.fillStyle='#2b2135';g.fillRect(x-3,y-2,7,5);g.fillRect(x-2,y-3,5,7);g.fillStyle='#fff';g.fillRect(x-2,y-2,5,5);g.fillStyle='#2b2135';g.fillRect(x-1+s,y-1+s,2,2)}
  else if(pr.kind==='pebble'){g.fillStyle='#6e6e7c';g.fillRect(x-1,y-1,3,3);g.fillStyle='#b4b4c2';g.fillRect(x-1,y-1,1,1)}
  else if(pr.kind==='water'){g.fillStyle='#5aa8e0';g.fillRect(x-1,y-1,2,3);g.fillStyle='#cfefff';g.fillRect(x-1,y-1,1,1)}}
 const hr=new Date().getHours();
 if(m.dim){const dv=m.dim();if(dv){g.fillStyle=`rgba(6,18,12,${dv})`;g.fillRect(0,0,160,144)}}
 if(m.night||m.dream){g.fillStyle=m.dream?'rgba(120,60,140,.18)':'rgba(10,16,58,.42)';g.fillRect(0,0,160,144);if(m.night){for(let i=0;i<10;i++){const sx=(i*37+11)%160,sy=(i*17)%30;if((i+Math.floor(clock/700))%4){g.fillStyle='#fff';g.fillRect(sx,sy,1,1)}}if(G.ch===3&&!G.f.sawm){g.fillStyle='#fff7d0';g.beginPath();g.arc(118,14,6,0,7);g.fill();g.fillStyle='#0f1a45';g.beginPath();g.arc(121,12,6,0,7);g.fill()}}}
 else if(S.tint)dayTint(m);
 g.setTransform(2,0,0,2,0,0);ZFILL=null;
 drawClockHud();
 if(G&&G.ch>=1&&G.ch<6&&!onTitle){const v=G.iman==null?50:G.iman,x0=111,y0=3;g.fillStyle='rgba(43,33,53,.82)';g.fillRect(x0,y0,46,10);
  g.fillStyle='#fff';g.font='bold 4px sans-serif';g.fillText(tr('Iman')+' · '+tr(imanLevel()),x0+2,y0+4.5);g.fillStyle='#555';g.fillRect(x0+2,y0+6,42,2.4);
  g.fillStyle=v<25?'#d04040':v<50?'#e0a030':v<75?'#7cc050':'#ffd84a';g.fillRect(x0+2,y0+6,42*v/100,2.4)}
 if(CUT&&CUT.overlay)CUT.draw(clock-CUT.t0);
 drawFlash()}
let fxAfter=()=>{},fxBefore=()=>{};const _LH={};
function lyingHead(){const L=playerLook(),k=L.f+L.side;if(_LH[k])return _LH[k];const c=charImg(L,'down',false,0);if(!c)return null;
 const o=document.createElement('canvas');o.width=c.width;o.height=21;const x=o.getContext('2d');x.drawImage(c,0,0);
 const d=x.getImageData(0,0,o.width,21),p=d.data,at=(X,Y)=>(Y*o.width+X)*4,sk=[...p.slice(at(10,16),at(10,16)+3)];
 for(let Y=12;Y<=14;Y++)for(let X=5;X<=16;X++){const i=at(X,Y);if(p[i+3]>128&&p[i]+p[i+1]+p[i+2]<330){p[i]=sk[0];p[i+1]=sk[1];p[i+2]=sk[2]}}
 for(const [X,Y] of [[6,13],[7,14],[8,14],[9,13],[12,13],[13,14],[14,14],[15,13]]){const i=at(X,Y);p[i]=74;p[i+1]=46;p[i+2]=34;p[i+3]=255}
 x.putImageData(d,0,0);return _LH[k]=o}
let LYING_Y=62;
function drawLying(cx,cy){const h=lyingHead();if(h)g.drawImage(h,31.25-cx,44.6-cy,h.width/2,10.5);
 g.fillStyle='#f6e2cc';g.fillRect(22.4-cx,54.4-cy,29,7.4);g.fillStyle='#c9a98e';g.fillRect(22.4-cx,54.2-cy,29,.6);g.fillStyle='#fffaf0';g.fillRect(23-cx,55.6-cy,28,.7);
 g.fillStyle='rgba(30,40,80,.22)';g.beginPath();g.ellipse(36.8-cx,66-cy,11,4,0,0,7);g.fill();
 if(P.emote&&clock<P.emote.until)drawEmote(P.emote.k,34-cx,42-cy,clock-P.emote.t0)}
function drawNpc(n,x,y,f){const d=n.def;let ox=0,oy=0,rot=0;
 if(n.anim&&clock<n.anim.until){const a=n.anim,k=(clock-a.t0)/(a.until-a.t0);if(a.k==='shake')ox=Math.round(Math.sin(clock/22)*1.6);if(a.k==='bob')oy=-Math.abs(Math.round(Math.sin(clock/55)*2));if(a.k==='hop')oy=-Math.round(Math.abs(Math.sin(k*Math.PI*2))*5);if(a.k==='fall')rot=Math.min(1,k*k)*Math.PI/2;if(a.k==='wag')ox=Math.round(Math.sin(clock/45))}
 let head=y-17;const sitting=n.sit||(typeof d.sit==='function'?d.sit():d.sit);if(d.draw){const hh=d.draw(x,y);head=typeof hh==='number'?hh:y-4}else if(!sitting)drawShadow(x,y,d.obj?6:5.5);
 if(d.draw){}else if(d.obj){const kind=typeof d.obj==='function'?d.obj():d.obj;const img=objSpr(kind,(n.moving||(n.anim&&n.anim.k==='wag'&&clock<n.anim.until))?Math.floor(clock/120)%2:f,d.w||'');head=y-(d.big?21:11);
  if(rot){g.save();g.translate(x+8,y+15);g.rotate(rot);g.drawImage(img,-8,-15);if(d.big)g.drawImage(objSpr('idol',0),-8,-25);g.restore()}else{g.drawImage(img,x+ox,y+oy);if(d.big)g.drawImage(objSpr('idol',0),x+ox,y-10+oy)}}
 else{const L=typeof d.look==='function'?d.look():d.look;head=drawChar(L,sitting?(n.talkSit||(typeof sitting==='string'?sitting:'down')):n.dir,n.moving,((n.x+n.y)&1)+Math.min(n.t,.999),x,y,ox,oy,sitting?1:0)}
 if(n.emote&&clock<n.emote.until)drawEmote(n.emote.k,x+3+ox,head+oy,clock-n.emote.t0);
 else if(d.bang&&d.bang())drawEmote('!',x+3,head-(Math.floor(clock/420)%2),999);
 /* ✦ a Name of Allah can be discovered here: a small golden star with a soft glow, right on the
    thing itself (just above small objects, beside a person's head) */
 if(d.spark&&d.spark()){const small=d.draw||d.obj,sx=small?x+8:x+14,sy=small?y+8:head+11;nameSpark(sx,sy)}
}
function nameSpark(x,y){const p=.5+.5*Math.sin(clock/260),r=1.6+p*1.1;
 g.fillStyle=`rgba(255,215,90,${.18+.22*p})`;g.beginPath();g.arc(x,y,r+2.2,0,7);g.fill();
 g.fillStyle='#ffd54a';g.beginPath();g.moveTo(x,y-r*1.5);g.lineTo(x+r*.38,y-r*.38);g.lineTo(x+r*1.5,y);g.lineTo(x+r*.38,y+r*.38);g.lineTo(x,y+r*1.5);g.lineTo(x-r*.38,y+r*.38);g.lineTo(x-r*1.5,y);g.lineTo(x-r*.38,y-r*.38);g.closePath();g.fill();
 g.fillStyle='#fff8d8';g.fillRect(x-.4,y-.4,.8,.8)}
