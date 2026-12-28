/* src/lessons/qibla-scene.js
   Facing the qibla (chapter 2, in the mosque, just after the wudu lesson), from the author's sketch:
   Hamza is seen from behind, squatting on the floor, turning his green prayer mat (sajjada) with
   his hands. A virtual compass floats over the mat: its needle and the four directions turn as he
   turns, and a golden Kaaba marks the true qibla of the player's city. The camera turns with him,
   so the mosque wall slides by, and the mihrab comes into view little by little as he gets close.
   Then Uncle Bilal brings a white qamis and a white cap (qalansuwa) that the mosque keeps for
   anyone who comes to pray.
   (All files share one scope and load in the order of src/manifest.json.) */
const QB={a:0,disp:0,q:90,ok:0,help:0,push:0};
const qWrap=d=>((d%360)+540)%360-180;
const Q_K=.8,Q_HOR=68;                         /* pixels per degree on the wall; the wall's foot */

/* ---------- the mosque: the wall slides as Hamza turns ---------- */
function qPanorama(t){const a=QB.disp,cx=80;
 g.fillStyle='#efe4cc';g.fillRect(0,0,160,Q_HOR);
 g.fillStyle='#e6efe8';g.fillRect(0,14,160,7);const off=((-a*Q_K)%8+8)%8;
 for(let x=-8+off;x<168;x+=8){g.fillStyle='#2f7f6a';g.beginPath();g.moveTo(x+4,14.5);g.lineTo(x+7.4,17.5);g.lineTo(x+4,20.5);g.lineTo(x+.6,17.5);g.fill();g.fillStyle='#e3b34a';g.fillRect(x+3.4,16.8,1.2,1.2)}
 g.fillStyle='#b98a4e';g.fillRect(0,13.5,160,1);g.fillRect(0,20.8,160,1);
 for(let b=0;b<360;b+=30){const x=cx+qWrap(b-a)*Q_K;if(x<-40||x>200)continue;
  g.strokeStyle='#d6c19a';g.lineWidth=2;g.beginPath();g.moveTo(x,34);g.quadraticCurveTo(x+12,22,x+24,34);g.stroke();
  g.fillStyle='#dccaa4';g.fillRect(x-2.2,32,4.4,Q_HOR-32);g.fillStyle='#c9b38a';g.fillRect(x-3.2,31,6.4,2);g.fillRect(x-3.2,Q_HOR-2.5,6.4,2.5)}
 /* the mihrab: faint and far to the side at first, clear and centred when the mat faces the qibla */
 const d=qWrap(QB.q-a),x=cx+d*Q_K,al=Math.max(0,1-Math.abs(d)/70);
 if(al>0&&x>-30&&x<190){g.save();g.globalAlpha=.12+.88*al;
  if(QB.ok){const p=.5+.5*Math.sin(t/180);g.fillStyle=`rgba(255,226,120,${.22+.2*p})`;g.beginPath();g.arc(x,44,22+3*p,0,7);g.fill()}
  g.fillStyle='#c9a24a';g.beginPath();g.moveTo(x-13,Q_HOR);g.lineTo(x-13,40);g.quadraticCurveTo(x,18,x+13,40);g.lineTo(x+13,Q_HOR);g.fill();
  g.fillStyle='#2f6e5a';g.beginPath();g.moveTo(x-10,Q_HOR);g.lineTo(x-10,42);g.quadraticCurveTo(x,24,x+10,42);g.lineTo(x+10,Q_HOR);g.fill();
  g.fillStyle='#e8c25a';g.fillRect(x-.5,29,1,5);g.beginPath();g.arc(x,36,2,0,7);g.fill();
  if(al>.6){g.font='bold 5px sans-serif';g.textAlign='center';g.fillText('القبلة',x,52);g.textAlign='left'}
  g.restore()}
 /* the prayer-hall carpet, with its rows */
 g.fillStyle='#a8433a';g.fillRect(0,Q_HOR,160,144-Q_HOR);
 for(let i=0;i<9;i++){const y=Q_HOR+2+i*i*1.05+i*2;g.fillStyle='#8f3530';g.fillRect(0,y,160,.6+i*.18)}}

/* ---------- the green mat on the floor, in perspective ---------- */
const QR={zc:3.4,w:1.7,l:2.4,f:100,h:1.6};
function qProj(X,Z){return [80+X*QR.f/Z,52+QR.h*QR.f/Z]}
/* a point of the mat (u across, v along: -1..1) → screen, with the mat turned by phi on the floor */
function qMat(u,v,phi){const X=u*QR.w/2,dz=v*QR.l/2,c=Math.cos(phi),s=Math.sin(phi);return qProj(X*c+dz*s,QR.zc-X*s+dz*c)}
function qPoly(pts,fill,stroke,lw){g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||.6;g.stroke()}}
function qRug(t,phi){const M=(u,v)=>qMat(u,v,phi);
 qPoly([M(-1.04,-1.03),M(1.04,-1.03),M(1.04,1.03),M(-1.04,1.03)].map(p=>[p[0]+1.5,p[1]+1.2]),'rgba(40,20,20,.25)');
 qPoly([M(-1,-1),M(1,-1),M(1,1),M(-1,1)],'#1f5a3b','#163f2a',.8);
 qPoly([M(-.86,-.9),M(.86,-.9),M(.86,.9),M(-.86,.9)],'#2f7a4f','#e0b050',.6);
 /* the arch of the mat, pointing forward (v = +1 is the far end) */
 const arch=[];arch.push(M(-.62,-.78));for(let i=0;i<=20;i++){const k=i/20,ang=Math.PI*(1-k);arch.push(M(Math.cos(ang)*.62,.3+Math.sin(ang)*.42+(Math.abs(k-.5)<.06?.08:0)))}arch.push(M(.62,-.78));
 qPoly(arch,'#3f8f60','#e0b050',.5);
 g.fillStyle='#e0b050';for(let i=-6;i<=6;i++){const [x1,y1]=M(i/7,-1.02),[x2,y2]=M(i/7,-1.12);g.fillRect(x1-.3,y1,.6,Math.max(.8,y2-y1+2))}
 for(let i=-6;i<=6;i++){const p=M(i/7,1.04);g.fillRect(p[0]-.3,p[1]-1.4,.6,1.4)}}

/* ---------- the floating compass ---------- */
function qCompass(t,phi){const c0=qMat(0,.15,phi),cx=c0[0],cy=c0[1]-15,rx=21,ry=9.6,H=QB.disp,bob=Math.sin(t/500)*.8;
 const P=(rel,k)=>{const r=rel*Math.PI/180;return [cx+Math.sin(r)*rx*k,cy+bob-Math.cos(r)*ry*k]};
 /* its soft shadow on the mat */
 g.fillStyle='rgba(10,40,25,.35)';g.beginPath();g.ellipse(c0[0],c0[1],rx*.8,ry*.6,0,0,7);g.fill();
 g.save();g.globalAlpha=.92;
 g.fillStyle='rgba(120,200,255,.25)';g.beginPath();g.ellipse(cx,cy+bob,rx+3,ry+2,0,0,7);g.fill();
 g.fillStyle='#f6f1e4';g.strokeStyle='#5aa9d6';g.lineWidth=1;g.beginPath();g.ellipse(cx,cy+bob,rx,ry,0,0,7);g.fill();g.stroke();
 for(let k=0;k<360;k+=15){const [x1,y1]=P(k-H,.88),[x2,y2]=P(k-H,1);g.strokeStyle='#8a6a4a';g.lineWidth=k%90?.4:.9;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
 g.textAlign='center';g.font='bold 4.2px sans-serif';
 for(const [l,k] of [['N',0],['E',90],['S',180],['W',270]]){const [x,y]=P(k-H,.68);g.fillStyle=k===90?'#b0284a':'#2b2135';g.fillText(tr(l),x,y+1.5)}
 /* the needle points to the north, so it turns as Hamza turns */
 {const [nx,ny]=P(-H,.55),[sx,sy]=P(180-H,.4),px=(ny-(cy+bob))*.18,py=-(nx-cx)*.18*.5;
  g.fillStyle='#c0303a';g.beginPath();g.moveTo(nx,ny);g.lineTo(cx+px,cy+bob+py);g.lineTo(cx-px,cy+bob-py);g.fill();
  g.fillStyle='#2b3550';g.beginPath();g.moveTo(sx,sy);g.lineTo(cx+px,cy+bob+py);g.lineTo(cx-px,cy+bob-py);g.fill();
  g.fillStyle='#e0b050';g.beginPath();g.ellipse(cx,cy+bob,1.4,.9,0,0,7);g.fill()}
 /* the Kaaba, at the true qibla bearing */
 {const [kx,ky]=P(QB.q-H,1.22);if(QB.ok){g.fillStyle=`rgba(255,226,120,${.5+.4*Math.sin(t/150)})`;g.beginPath();g.arc(kx,ky,4.2,0,7);g.fill()}
  g.fillStyle='#1a1a1a';g.fillRect(kx-2.4,ky-2.4,4.8,4.8);g.fillStyle='#e0b050';g.fillRect(kx-2.4,ky-1.3,4.8,.8)}
 /* the gold arrow: straight ahead, the way the mat faces */
 g.fillStyle=QB.ok?'#ffd84a':'#e0b050';g.beginPath();g.moveTo(cx,cy+bob-ry-5.6);g.lineTo(cx-2.6,cy+bob-ry-1.8);g.lineTo(cx+2.6,cy+bob-ry-1.8);g.fill();
 g.restore();
 /* the numbers */
 g.fillStyle='rgba(43,33,53,.8)';const txt=fmt('Mat {a}° · Qibla {q}°',{a:Math.round(((QB.a%360)+360)%360),q:Math.round(QB.q)});g.font='4.6px sans-serif';
 const w=g.measureText(txt).width+6,ty=cy-ry-15;g.fillRect(cx-w/2,ty,w,7);g.fillStyle='#fff';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(txt,cx,ty+5.1);g.direction='ltr';g.textAlign='left'}

/* ---------- Hamza from behind, squatting, hands on the mat ---------- */
function qHamza(t,phi){const DY=19;g.save();g.translate(0,DY);const lean=QB.push*.25,bx=80+lean,O='#2e2230',SH='#6493bd',SHD='#46719a',PA='#46536f',SK='#ecb894',HA='#8f5539';
 const ell=(x,y,rx,ry,col)=>{g.fillStyle=O;g.beginPath();g.ellipse(x,y,rx+.7,ry+.7,0,0,7);g.fill();g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
 /* bare heels under him */
 ell(bx-8,139.5,3.2,2.2,SK);ell(bx+8,139.5,3.2,2.2,SK);
 /* squatting legs: knees out to the sides, haunches low */
 ell(bx-15,123,5.4,4.6,PA);ell(bx+15,123,5.4,4.6,PA);ell(bx,131,14.5,8.5,PA);g.fillStyle='#343f57';g.fillRect(bx-.4,124,.8,13);
 /* hands on the near corners of the mat (they follow it as it turns) */
 const hl=qMat(-.82,-.92,phi),hr=qMat(.82,-.92,phi);hl[1]-=DY;hr[1]-=DY;
 /* back, leaning forward */
 g.fillStyle=O;g.beginPath();g.moveTo(bx-13.6,105);g.lineTo(bx+13.6,105);g.lineTo(bx+12.2,129);g.lineTo(bx-12.2,129);g.closePath();g.fill();
 g.fillStyle=SH;g.beginPath();g.moveTo(bx-12.8,105.8);g.lineTo(bx+12.8,105.8);g.lineTo(bx+11.4,128.2);g.lineTo(bx-11.4,128.2);g.closePath();g.fill();
 g.fillStyle=SHD;g.fillRect(bx-.4,107,.8,20);g.fillRect(bx-11,126,22,2.2);
 /* arms reaching forward to the mat */
 limb([[bx-11.5,108],[bx-20,109],hl],4.2,SH,O);limb([[bx+11.5,108],[bx+20,109],hr],4.2,SH,O);
 ell(hl[0],hl[1],2.5,1.8,SK);ell(hr[0],hr[1],2.5,1.8,SK);
 /* the back of his head: brown hair, ears, a bit of neck */
 g.fillStyle=SK;g.fillRect(bx-2.5,102,5,4);
 ell(bx-8.6,97.5,1.8,2.4,SK);ell(bx+8.6,97.5,1.8,2.4,SK);ell(bx,96,8.6,9,HA);
 g.fillStyle='#6e3f2a';for(const [dx,dy] of [[-4,-4],[1,-6],[4,-1],[-2,2],[3,4]])g.fillRect(bx+dx,96+dy,2,.8);g.restore()}

function qiblaScene(){return t=>{QB.disp+=qWrap(QB.a-QB.disp)*.18;QB.push*=.88;const phi=QB.push*Math.PI/180;
 qPanorama(t);qRug(t,phi);qCompass(t,phi);qHamza(t,phi);wBilal(t);
 if(QB.ok)for(let i=0;i<4;i++){const k=(t/900+i/4)%1;g.fillStyle=`rgba(255,226,120,${1-k})`;g.fillRect(80+Math.sin(i*2.1+t/300)*24,70-k*24,1.4,1.4)}
 if(QB.help){g.fillStyle='rgba(43,33,53,.85)';g.fillRect(108,24,50,18);g.fillStyle='#fff';g.font='4.6px sans-serif';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';
  g.fillText(tr('◀ ▶ turn the mat'),133,31);g.fillText(tr('A: pray this way'),133,38.5);g.direction='ltr';g.textAlign='left'}}}

async function qiblaLesson(){Object.assign(QB,{a:0,disp:0,q:qiblaBearing(),ok:0,help:0,push:0});
 Object.assign(W,{bilA:{a:0,b:0,t0:0},bilNo:0,bilHold:0});
 PR.title=`5 · Facing the qibla`;PR.sub='';PR.view='qibla';PR.extra=qiblaScene();PR.hl=[];
 await say(`We face the Kaaba in Makkah. From where you live (your city in Settings), Makkah lies towards the east — a little to the south. Turn the prayer mat to face it!`,BIL);
 await say(`A compass floats over your mat: "E" is the east, and the little golden Kaaba shows the qibla. Turn the mat until the Kaaba reaches the gold arrow in front — and watch the wall of the mosque!`,BIL);
 if(window.__TEST){QB.a=QB.disp=QB.q;QB.ok=1}
 else{hideDlg();QB.help=1;let tries=0;
  for(;;){const k=await waitKey();
   if(k==='left'||k==='up'){QB.a-=6;QB.push=-9}else if(k==='right'||k==='down'){QB.a+=6;QB.push=9}
   const d=Math.abs(qWrap(QB.a-QB.q));
   if(d<=3){QB.ok=1;sfx('ok');break}
   if(k==='a'||k==='start'){if(d<=15){QB.ok=1;sfx('ok');break}
    sfx('no');G.mistakes++;QB.help=0;tries++;
    await say(tries>1?fmt(`Hint: the qibla is at about {q}°. East is 90°.`,{q:Math.round(QB.q)}):`Not quite — Makkah is towards the east, slightly south. Keep turning!`,BIL);hideDlg();QB.help=1}
   else sfx('blip')}
  QB.help=0;await sleep(1000)}
 await say(fmt(`Well done! The qibla from here is about {q}°. A small difference doesn't matter — what counts is facing the direction of the Kaaba (2:144).`,{q:Math.round(QB.q)}),BIL);
 /* Uncle Bilal brings a white qamis and a cap from the mosque's cupboard */
 W.bilHold=1;bilTo(1);await sleep(700);
 await say(`One more thing before you pray. Allah says: "O children of Adam, take your adornment at every place of prayer." (7:31)`,BIL);
 W.bilHold=2;await say(`The mosque keeps clean white qamis and caps for anyone who comes to pray. Here — put on this qamis and this qalansuwa. You can give them back after the prayer.`,BIL);
 await say(`It isn't an obligation, but it is a more beautiful and complete way to stand before Allah. The Prophet ﷺ said: "Wear white clothes, for they are among the best of your clothes." (Abu Dawud 3878)`,BIL);
 await fadeOut();W.bilHold=0;W.bilA={a:0,b:0,t0:0};PR.dress='qamis';G.f.qamis=1;PR.view='fig';PR.pose='stand';PR.from=null;PR.opt={};PR.title=`Dressed for the prayer`;await fadeIn();sfx('lvl');
 await toast(`Hamza puts on the white qamis and the qalansuwa.`,2200)}
