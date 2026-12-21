/* src/lessons/wudu-scene.js
   The animated wudu lesson (chapter 2, with Uncle Bilal).
   A fixed front camera in the mosque's wudu corner: Hamza rolls up his sleeves and trousers,
   sits on a stool facing us, opens the tap, then performs each step of wudu. A wrong answer
   brings Uncle Bilal in ("No, no!"), he corrects, and Hamza practises the right move.
   Called from trainPurity() in prayer-training.js.
   (All files share one scope and load in the order of src/manifest.json.) */

/* ---------- colours (sampled from Hamza's sprite) ---------- */
const WC={skin:'#ecb894',skinD:'#cf9670',hair:'#8f5539',hairD:'#6e3f2a',shirt:'#6493bd',shirtD:'#46719a',pant:'#46536f',pantD:'#343f57',shoe:'#66402f',out:'#2e2230',water:'#8fd3f4',waterD:'#4fa9da'};
const WSP=()=>window.__TEST?0:1;            // tests skip the animations

/* ---------- animated state ---------- */
/* every number in W.v is tweened; the rest are plain flags */
const W0={sit:0,bend:0,sl0:0,sl1:0,tr0:0,tr1:0,water:0,hx:0,hy:0,
 rEx:68,rEy:47,rWx:67,rWy:57,lEx:92,lEy:47,lWx:93,lWy:57,rFx:75,rFy:94,lFx:85,lFy:94};
const W={bilA:{a:0,b:0,t0:0},v:{...W0},from:null,to:null,t0:0,dur:1,face:'smile',behind:0,bub:null,bilNo:0,cnt:0,title:'',sub:'',wet:{},fx:[],lastT:0};
function wv(){if(!W.from)return W.v;const k=Math.min(1,(clock-W.t0)/W.dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,o={};for(const j in W.to)o[j]=W.from[j]+(W.to[j]-W.from[j])*e;if(k>=1){W.v=W.to;W.from=null}return o}
async function tw(target,ms=450){const now=wv();W.v=now;W.from={...now};W.to={...now,...target};W.t0=clock;W.dur=Math.max(1,ms*WSP());if(!WSP()){W.v=W.to;W.from=null;return}await sleep(ms+30);W.v=W.to;W.from=null}
function bilK(){const A=W.bilA,k=Math.min(1,(clock-A.t0)/(500*WSP()||1));return A.a+(A.b-A.a)*k}
function bilTo(b){W.bilA={a:bilK(),b,t0:clock}}
const wWait=ms=>WSP()?sleep(ms):Promise.resolve();
/* sitting rest pose, and the stream of water (falls at x=STX) */
const REST={rEx:67,rEy:58,rWx:71,rWy:69,lEx:93,lEy:58,lWx:89,lWy:69,rFx:71,rFy:94,lFx:89,lFy:94,hx:0,hy:0,bend:0};
const STX=58,STY=66;
const SCOOP={rEx:65,rEy:60,rWx:57,rWy:70,lEx:82,lEy:63,lWx:61,lWy:70};

/* ---------- small drawing helpers ---------- */
function wLimb(pts,w,col){limb(pts,w,col,WC.out)}
function wDot(x,y,r,col){g.fillStyle=WC.out;g.beginPath();g.arc(x,y,r+.7,0,7);g.fill();g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
/* part of a polyline: from its start, along `len` pixels */
function polyLen(p){let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L}
function polyCut(p,len){const out=[p[0]];for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(len>=d){out.push(p[i]);len-=d}else{const k=len/d;out.push([p[i-1][0]+(p[i][0]-p[i-1][0])*k,p[i-1][1]+(p[i][1]-p[i-1][1])*k]);break}}return out}
function wDrop(x,y,vx,vy,life=700,col=WC.water){W.fx.push({x,y,vx,vy,life,age:0,col})}
function wSplash(x,y,n=3){for(let i=0;i<n;i++)wDrop(x+(R()-.5)*3,y,(R()-.5)*.09,-.05-R()*.06,420)}

/* ---------- the body (front view) ---------- */
function wBody(v){const s=v.sit,b=v.bend;
 const hd=[80+v.hx,24+10*s+24*b+v.hy],shy=37+10*s+22*b,wy=57+10*s+2*b,hipy=59+9*s;
 const rS=[71,shy],lS=[89,shy];
 const kn=[[75-3*s,77-2*s],[85+3*s,77-2*s]];
 const ft=[[v.rFx,v.rFy],[v.lFx,v.lFy]];
 return {hd,shy,wy,hipy,rS,lS,kn,ft}}
function wLeg(hip,knee,foot,roll,side){const ank=[foot[0],foot[1]-3],p=[hip,knee,ank];
 const L=polyLen(p),up=Math.hypot(knee[0]-hip[0],knee[1]-hip[1]),cov=L+(up+.42*(L-up)-L)*roll;
 wLimb([knee,ank],4.2,WC.skin);                                         /* bare shin */
 g.fillStyle=WC.out;g.beginPath();g.ellipse(foot[0],foot[1],4.4,2.9,0,0,7);g.fill();g.fillStyle=WC.skin;g.beginPath();g.ellipse(foot[0],foot[1],3.7,2.2,0,0,7);g.fill();
 g.fillStyle=WC.skinD;for(let i=0;i<4;i++)g.fillRect(foot[0]-2.6+i*1.6+(side?.2:0),foot[1]+1,.9,.9); /* toes */
 const c=polyCut(p,cov);wLimb(c,7.2,WC.pant);
 if(roll>.05){const e=c[c.length-1];wDot(e[0],e[1],3.9,WC.pantD)}}
function wArm(S,E,Wr,roll){const p=[S,E,Wr],L=polyLen(p),up=Math.hypot(E[0]-S[0],E[1]-S[1]),cov=L+(up*.72-L)*roll;
 wLimb([S,E,Wr],3.8,WC.skin);const c=polyCut(p,cov);wLimb(c,5.4,WC.shirt);
 if(roll>.05){const e=c[c.length-1];wDot(e[0],e[1],3.2,WC.shirtD)}
 wDot(Wr[0],Wr[1],2.5,WC.skin)}
function wHead(h){const [x,y]=h;
 /* ears, face, hair */
 wDot(x-8.3,y+1,2,WC.skin);wDot(x+8.3,y+1,2,WC.skin);
 const puff=W.face==='puff'?1:0;
 g.fillStyle=WC.out;g.beginPath();g.ellipse(x,y+.5,8.7+puff*.8,9.5,0,0,7);g.fill();g.fillStyle=WC.skin;g.beginPath();g.ellipse(x,y+.5,8+puff*.8,8.8,0,0,7);g.fill();
 g.fillStyle=WC.hair;g.beginPath();g.ellipse(x,y-3.6,8.8,6.4,0,Math.PI,0);g.fill();
 g.beginPath();g.moveTo(x-8.6,y-3);for(let i=0;i<=6;i++)g.lineTo(x-8.6+i*2.87,y-3+(i%2?3.2:1.2));g.lineTo(x+8.6,y-3.6);g.fill();
 g.fillStyle=WC.hairD;g.fillRect(x-7,y-8,3,1);g.fillRect(x+2,y-9,4,1);
 /* face */
 const eyesShut=W.face==='shut'||W.face==='sniff'||W.face==='blow'||W.face==='puff';
 g.fillStyle=WC.out;
 if(eyesShut){g.fillRect(x-4.6,y+1,3,.8);g.fillRect(x+1.6,y+1,3,.8)}
 else{g.fillRect(x-4.2,y-.4,2.2,2.8);g.fillRect(x+2,y-.4,2.2,2.8);g.fillStyle='#fff';g.fillRect(x-3.6,y,.8,.8);g.fillRect(x+2.6,y,.8,.8)}
 g.fillStyle=WC.hairD;g.fillRect(x-4.6,y-2.4,3,.8);g.fillRect(x+1.6,y-2.4,3,.8);       /* brows */
 if(W.face==='oops'){g.fillRect(x-4.6,y-2.9,3,.8)}
 g.fillStyle=WC.skinD;g.fillRect(x-.5,y+2.4,1.2,1.4);                                   /* nose */
 g.fillStyle='#e89a8a';if(!puff){g.fillRect(x-5.6,y+3.6,1.8,1);g.fillRect(x+3.8,y+3.6,1.8,1)}
 g.fillStyle='#8a3b35';
 if(W.face==='puff'){g.fillStyle='#f3c6a4';g.beginPath();g.arc(x-4.6,y+4.6,2.3,0,7);g.arc(x+4.6,y+4.6,2.3,0,7);g.fill();g.fillStyle='#8a3b35';g.fillRect(x-1,y+5.4,2,1)}
 else if(W.face==='o'||W.face==='oops'){g.beginPath();g.ellipse(x,y+6,1.3,1.5,0,0,7);g.fill()}
 else if(W.face==='blow'){g.fillRect(x-1.4,y+5.8,2.8,.9)}
 else{g.fillRect(x-2,y+5.4,4,.9);g.fillRect(x-2.6,y+4.8,.8,.8);g.fillRect(x+1.8,y+4.8,.8,.8)}
 if(W.face==='oops'){g.fillStyle='#bfe6ff';g.beginPath();g.ellipse(x+9.5,y-4,1.3,2,0,0,7);g.fill()}
 if(W.wet.face){g.fillStyle='rgba(220,245,255,.85)';for(const [dx,dy] of [[-5,-1],[5,3],[-2,6],[3,-2]])g.fillRect(x+dx,y+dy,.9,.9)}}
function wHamza(v){const B=wBody(v),s=v.sit;
 /* legs */
 const hips=[[75,B.hipy],[85,B.hipy]];
 wLeg(hips[0],B.kn[0],B.ft[0],v.tr0,0);wLeg(hips[1],B.kn[1],B.ft[1],v.tr1,1);
 if(s>.5){g.fillStyle=WC.pantD;g.beginPath();g.ellipse(B.kn[0][0],B.kn[0][1]-1,4.6,3.6,0,0,7);g.ellipse(B.kn[1][0],B.kn[1][1]-1,4.6,3.6,0,0,7);g.fill()}
 /* torso */
 const rE=[v.rEx,v.rEy],rW=[v.rWx,v.rWy],lE=[v.lEx,v.lEy],lW=[v.lWx,v.lWy];
 const bot=Math.max(B.wy+3,B.hipy+2);
 g.fillStyle=WC.out;g.beginPath();g.moveTo(67.6,B.shy-1);g.lineTo(92.4,B.shy-1);g.lineTo(90.8,bot+.8);g.lineTo(69.2,bot+.8);g.closePath();g.fill();
 g.fillStyle=WC.shirt;g.beginPath();g.moveTo(68.6,B.shy);g.lineTo(91.4,B.shy);g.lineTo(90,bot);g.lineTo(70,bot);g.closePath();g.fill();
 g.fillStyle=WC.shirtD;g.fillRect(79.5,B.shy+1,1,9);for(let i=0;i<3;i++)g.fillRect(79.2,B.shy+2.5+i*3,1.6,1.4);
 g.fillStyle=WC.skin;g.beginPath();g.moveTo(76.5,B.shy);g.lineTo(83.5,B.shy);g.lineTo(80,B.shy+3.5);g.fill();
 /* hands behind the head (wiping the back of the head) */
 if(W.behind){wArm(B.rS,rE,rW,v.sl0);wArm(B.lS,lE,lW,v.sl1)}
 wHead(B.hd);
 if(!W.behind){wArm(B.rS,rE,rW,v.sl0);wArm(B.lS,lE,lW,v.sl1)}
 if(W.wet.hands||W.wet.arms){g.fillStyle='rgba(220,245,255,.9)';for(const p of [rW,lW])g.fillRect(p[0]-1,p[1]-1,.9,.9)}
 return {B,rE,rW,lE,lW}}

/* ---------- the place: a Moroccan wudu corner ---------- */
function wPlace(t){g.fillStyle='#f1e6cf';g.fillRect(0,0,160,98);
 /* arches */
 g.strokeStyle='#d9c39a';g.lineWidth=1.2;for(const x of [22,138]){g.beginPath();g.moveTo(x-12,62);g.lineTo(x-12,30);g.quadraticCurveTo(x,10,x+12,30);g.lineTo(x+12,62);g.stroke()}
 /* zellige dado */
 g.fillStyle='#e9f0ea';g.fillRect(0,64,160,32);
 for(let y=64;y<96;y+=4)for(let x=(y/4)%2?0:2;x<160;x+=4){g.fillStyle=((x+y)/4)%3<1?'#2f7f6a':((x+y)/4)%3<2?'#2b5d9a':'#e3b34a';g.beginPath();g.moveTo(x+2,y);g.lineTo(x+4,y+2);g.lineTo(x+2,y+4);g.lineTo(x,y+2);g.fill()}
 g.fillStyle='#b98a4e';g.fillRect(0,63,160,1.5);g.fillRect(0,95,160,1.5);
 /* floor and drain */
 g.fillStyle='#c27650';g.fillRect(0,96.5,160,60);g.fillStyle='#a9603f';for(let x=0;x<160;x+=10)g.fillRect(x,96.5,.6,48);for(let y=104;y<144;y+=8)g.fillRect(0,y,160,.6);
 g.fillStyle='#5d4a40';g.fillRect(46,97.6,22,3.2);g.fillStyle='#8c7a6e';for(let x=47;x<68;x+=2)g.fillRect(x,98,1,2.4);
 /* stool */
 g.fillStyle='#7a4a2a';g.fillRect(65,68,30,3.4);g.fillStyle='#5e3820';g.fillRect(66,71,2.6,25);g.fillRect(91.4,71,2.6,25)}
function wTap(){/* post + brass tap on Hamza's right (our left) */
 g.fillStyle='#ddd5c4';g.fillRect(41,60,10,37);g.fillStyle='#c4b9a3';g.fillRect(49,60,2,37);g.fillStyle='#ece6d8';g.fillRect(40,58,12,3);
 g.fillStyle='#b8862e';g.fillRect(50,62,7,2.6);g.fillRect(55.6,62,2.6,4.6);g.fillStyle='#e2b450';g.fillRect(50,62,7,1);
 g.fillStyle='#b8862e';g.fillRect(46.4,55.5,2,4);g.fillRect(44,55,7,1.6);g.fillStyle='#e2b450';g.fillRect(44,55,7,.6)}
/* the stream stops on whatever is under it (a hand, an arm, a foot) and splashes there */
function wStream(t,H){const amt=wv().water;if(amt<=.02)return;
 let stop=97;const segs=[[H.rE,H.rW],[H.lE,H.lW],[[wv().rFx,wv().rFy-4],[wv().rFx,wv().rFy+2]],[[wv().lFx,wv().lFy-4],[wv().lFx,wv().lFy+2]]];
 for(const [a2,b2] of segs)for(let k=0;k<=1;k+=.05){const x=a2[0]+(b2[0]-a2[0])*k,y=a2[1]+(b2[1]-a2[1])*k;if(Math.abs(x-STX)<2.6&&y>STY&&y<stop)stop=y-1.5}
 for(const p of [H.rW,H.lW])if(Math.abs(p[0]-STX)<3.2&&p[1]>STY&&p[1]-2.5<stop)stop=p[1]-2.5;
 const w=1.6*amt;g.fillStyle=WC.water;g.fillRect(STX-w/2,STY,w,stop-STY);g.fillStyle='#e6f7ff';for(let y=STY+((t/40)%5);y<stop;y+=5)g.fillRect(STX-.3,y,.6,2);
 if(R()<.5)wSplash(STX,stop,1)}
function wFx(t){const dt=Math.min(60,t-W.lastT);W.lastT=t;
 for(const p of W.fx){p.age+=dt;p.vy+=.0006*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.y>99.5){p.y=99.5;p.vy=0;p.vx=0}}
 W.fx=W.fx.filter(p=>p.age<p.life);for(const p of W.fx){g.fillStyle=p.col;g.fillRect(p.x-.5,p.y-.5,1.1,1.3)}}

/* ---------- Uncle Bilal (slides in from the right when he corrects) ---------- */
function wBilal(t){const k=bilK();if(k<=.01)return;const x=180-58*k,y=24,wag=W.bilNo?Math.sin(t/70)*3:0;
 g.fillStyle=WC.out;g.beginPath();g.moveTo(x-11,36);g.lineTo(x+11,36);g.lineTo(x+15,99);g.lineTo(x-15,99);g.closePath();g.fill();
 g.fillStyle='#3f8a5e';g.beginPath();g.moveTo(x-10,37);g.lineTo(x+10,37);g.lineTo(x+14,98);g.lineTo(x-14,98);g.closePath();g.fill();
 g.fillStyle='#347350';g.fillRect(x-.5,40,1,30);
 wDot(x-3,99,2.4,'#7a5a3a');wDot(x+3,99,2.4,'#7a5a3a');
 /* head: kufi, salt-and-pepper beard */
 wDot(x,y,7.8,'#d9a57e');g.fillStyle='#fff';g.beginPath();g.ellipse(x,y-4,7.6,4.6,0,Math.PI,0);g.fill();g.fillRect(x-7.6,y-4.4,15.2,2);
 g.fillStyle='#9a9a9a';g.beginPath();g.moveTo(x-7,y+1);g.quadraticCurveTo(x-6,y+12,x,y+13);g.quadraticCurveTo(x+6,y+12,x+7,y+1);g.lineTo(x+4,y+4);g.lineTo(x-4,y+4);g.fill();
 g.fillStyle='#5a5a5a';for(const [dx,dy] of [[-4,6],[2,8],[-1,10],[4,5]])g.fillRect(x+dx,y+dy,1,1);
 g.fillStyle='#d9a57e';g.fillRect(x-2,y+5,4,1.6);g.fillStyle='#7a3b35';g.fillRect(x-1.4,y+5.6,2.8,.8);
 g.fillStyle=WC.out;g.fillRect(x-3.6,y-.4,1.6,1.8);g.fillRect(x+2,y-.4,1.6,1.8);g.fillStyle='#777';g.fillRect(x-4,y-2.2,2.4,.8);g.fillRect(x+1.6,y-2.2,2.4,.8);
 /* raised hand, index finger wagging "no" */
 if(W.bilHold){/* holding out a folded white qamis with a white cap on top */
  wLimb([[x-9,40],[x-13,50],[x-18,54]],5,'#3f8a5e');wLimb([[x+9,40],[x+6,52],[x-6,55]],5,'#3f8a5e');
  g.fillStyle=WC.out;g.fillRect(x-27,49.4,20,7.2);g.fillStyle='#fbfbf6';g.fillRect(x-26.4,50,18.8,6);g.fillStyle='#dedbd0';g.fillRect(x-26.4,52.6,18.8,.7);g.fillRect(x-17.4,50,.7,6);
  g.fillStyle=WC.out;g.beginPath();g.ellipse(x-17,49.6,5.6,3.6,0,Math.PI,0);g.fill();g.fillStyle='#ffffff';g.beginPath();g.ellipse(x-17,49.6,5,3,0,Math.PI,0);g.fill();
  wDot(x-19,55,2.2,'#d9a57e');wDot(x-7,56,2.2,'#d9a57e');return}
 const hx=x-13+wag*.3,hy=35;wLimb([[x-9,40],[x-14,47],[hx,hy+1.5]],5,'#3f8a5e');
 pointHand(hx,hy,{a:-Math.PI/2+wag*.08,r:2.7,skin:'#d9a57e',out:WC.out})}
function wBubble(){const b=W.bub;if(!b)return;const txt=b.raw?b.text:tr(b.text);g.font='bold 6px sans-serif';const w=g.measureText(txt).width+8,x=Math.max(2,Math.min(158-w,b.x-w/2)),y=b.y;
 g.fillStyle='#fff';g.strokeStyle=WC.out;g.lineWidth=.8;g.beginPath();g.roundRect?g.roundRect(x,y,w,10,3):g.rect(x,y,w,10);g.fill();g.stroke();
 g.beginPath();g.moveTo(b.tx-2,y+10);g.lineTo(b.tx+2,y+10);g.lineTo(b.tx,y+14);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(b.tx-1.6,y+9,3.2,1.4);
 g.fillStyle=WC.out;g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(txt,x+w/2,y+7.4);g.direction='ltr';g.textAlign='left'}
function wRibbon(){if(!W.title)return;const sub=LANG==='ar'?'':W.sub;g.fillStyle='rgba(43,33,53,.9)';g.fillRect(0,0,160,sub?17:10);g.fillStyle='#ffd84a';g.font='bold 6px sans-serif';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(tr(W.title),80,7.5);g.direction='ltr';
 if(sub){g.fillStyle='#fff';g.font='6px sans-serif';g.fillText(W.sub,80,15)}g.textAlign='left';
 if(W.cnt){const x=148,y=27;g.fillStyle='#ffd84a';g.beginPath();g.arc(x,y,7,0,7);g.fill();g.strokeStyle=WC.out;g.lineWidth=1;g.stroke();g.fillStyle=WC.out;g.font='bold 9px sans-serif';g.textAlign='center';g.fillText(String(W.cnt),x,y+3.2);g.textAlign='left'}}
/* the camera: a 1.3× close-up on Hamza (scene y 98 = the floor line, near the bottom of the screen) */
function wuduScene(){W.lastT=0;return t=>{const v=wv();g.fillStyle='#f1e6cf';g.fillRect(0,0,160,144);
 g.save();g.translate(80,134);g.scale(1.3,1.3);g.translate(-80,-98);
 wPlace(t);wTap();const H=wHamza(v);wStream(t,H);wFx(t);wBilal(t);wBubble();g.restore();wRibbon()}}

/* ---------- the moves ---------- */
const wRest=(ms=450)=>tw(REST,ms);
async function wCount(n,fn){for(let i=1;i<=n;i++){W.cnt=i;await fn(i)}await wWait(250);W.cnt=0}
function wSay(text,x,y,tx,ms=1400,raw){W.bub={text,x,y,tx,raw};setTimeout(()=>{if(W.bub&&W.bub.text===text)W.bub=null},ms*WSP()+1)}
async function mvPrep(){
 await toast(`Hamza rolls up his sleeves above the elbows…`,2600);
 await tw({rEx:68,rEy:49,rWx:79,rWy:51},450);await tw({lEx:88,lEy:52,lWx:79,lWy:50},400);
 await tw({lEx:84,lEy:55,lWx:70,lWy:47,sl0:1},800);
 await tw({lEx:92,lEy:47,lWx:93,lWy:57,rEx:72,rEy:52,rWx:81,rWy:51},450);await tw({lEx:92,lEy:49,lWx:81,lWy:51},350);
 await tw({rEx:76,rEy:55,rWx:90,rWy:47,sl1:1},800);
 await tw({rEx:68,rEy:47,rWx:67,rWy:57,lEx:92,lEy:47,lWx:93,lWy:57},450);
 await toast(`…and his trousers above the ankles.`,2400);
 await tw({bend:1,rEx:68,rEy:71,rWx:74,rWy:88,lEx:92,lEy:71,lWx:86,lWy:88},600);
 await tw({tr0:1,tr1:1,rWy:83,lWy:83},800);
 await tw({bend:0,rEx:68,rEy:47,rWx:67,rWy:57,lEx:92,lEy:47,lWx:93,lWy:57},500);
 await toast(`He sits down on the little stool, facing us.`,2200);
 await tw({...REST,sit:1},700);
 await toast(`He opens the tap gently.`,2000);
 await tw({rEx:61,rEy:56,rWx:48,rWy:57},500);
 await tw({water:1,rWx:49,rWy:56},450);await wRest(400)}
async function mvNiyya(){await tw({rEx:71,rEy:62,rWx:84,rWy:56},450);W.face='shut';await wWait(600);W.face='smile';
 wSay(`Bismillah`,104,20,90,1600);await wWait(1700);await wRest(400)}
async function mvHands(){await tw({rEx:64,rEy:61,rWx:57,rWy:69,lEx:84,lEy:63,lWx:60,lWy:69},500);W.wet.hands=1;
 await wCount(3,async()=>{for(let k=0;k<2;k++){await tw({rWy:67,lWy:71,rWx:58,lWx:59},170);await tw({rWy:71,lWy:67,rWx:56,lWx:61},170)}});await wRest()}
async function mvMouth(){await wCount(3,async()=>{await tw(SCOOP,380);await tw({...REST,rEx:72,rEy:58,rWx:80,rWy:40},400);W.face='puff';
  for(let k=0;k<3;k++){await tw({hx:-.7},120);await tw({hx:.7},120)}
  await tw({rEx:67,rEy:58,rWx:72,rWy:62,hx:-1.4,hy:1.2},260);W.face='o';for(let k=0;k<7;k++)wDrop(79,40,-.03-R()*.03,.02+R()*.03,900);await wWait(380);W.face='smile';await tw({hx:0,hy:0},200)});await wRest()}
async function mvNose(){await wCount(3,async()=>{await tw(SCOOP,380);await tw({...REST,rEx:72,rEy:58,rWx:80,rWy:37},400);W.face='sniff';wSay(`↑`,96,24,86,500,1);await wWait(550);
  await tw({rEx:67,rEy:58,rWx:71,rWy:69,lEx:88,lEy:56,lWx:81,lWy:38},380);W.face='blow';for(let k=0;k<6;k++)wDrop(80,37,(R()-.5)*.04,.03+R()*.03,800);await wWait(450);W.face='smile';await wRest(320)});await wRest()}
async function mvFace(){await wCount(3,async()=>{await tw({...SCOOP,lEx:84,lEy:62,lWx:60,lWy:69},380);await tw({rEx:70,rEy:52,rWx:77,rWy:30,lEx:90,lEy:52,lWx:83,lWy:30},420);W.face='shut';W.wet.face=1;
  await tw({rWy:41,lWy:41},420);for(let k=0;k<6;k++)wDrop(76+R()*8,43,(R()-.5)*.02,.03,800);await wWait(200);W.face='smile';await wRest(300)});await wRest()}
async function mvArms(){/* right arm under the water, the left hand rubs from the wrist up to (and over) the elbow */
 await tw({rEx:67,rEy:61,rWx:57,rWy:70,lEx:84,lEy:66,lWx:58,lWy:69},500);W.wet.arms=1;
 await wCount(3,async()=>{await tw({lWx:67,lWy:61},380);await tw({lWx:58,lWy:69},300)});
 await wRest(400);
 await tw({lEx:76,lEy:64,lWx:57,lWy:70,rEx:64,rEy:62,rWx:58,rWy:69},500);
 await wCount(3,async()=>{await tw({rWx:75,rWy:64},380);await tw({rWx:58,rWy:69},300)});await wRest()}
async function mvHead(){await tw(SCOOP,400);
 await tw({rEx:70,rEy:42,rWx:76,rWy:27,lEx:90,lEy:42,lWx:84,lWy:27},420);
 await tw({rEx:67,rEy:36,rWx:77,rWy:19,lEx:93,lEy:36,lWx:83,lWy:19},380);W.behind=1;
 await tw({rWx:75,rWy:33,lWx:85,lWy:33},380);await tw({rWx:77,rWy:19,lWx:83,lWy:19},380);W.behind=0;
 await tw({rEx:70,rEy:42,rWx:76,rWy:27,lEx:90,lEy:42,lWx:84,lWy:27},300);
 await toast(`…then the ears, with fresh water.`,1800);await tw(SCOOP,380);
 await tw({rEx:66,rEy:44,rWx:71,rWy:35,lEx:94,lEy:44,lWx:89,lWy:35},420);
 for(let k=0;k<2;k++){await tw({rWy:33,lWy:33},160);await tw({rWy:37,lWy:37},160)}await wRest()}
async function mvFeet(){/* right foot under the stream, the left hand rubs toes → heel → ankle */
 await tw({bend:.7,rFx:58,rFy:95,lEx:74,lEy:80,lWx:60,lWy:93,rEx:66,rEy:72,rWx:70,rWy:82},600);
 await wCount(3,async()=>{await tw({lWx:56,lWy:95},220);await tw({lWx:61,lWy:90},300);await tw({lWx:58,lWy:93},200)});
 await tw({rFx:71,rFy:94},400);
 /* left foot forward; the right hand brings water, the left hand rubs */
 await tw({lFx:92,lFy:97,bend:.4},420);
 await wCount(3,async()=>{await tw({...SCOOP,lEx:93,lEy:62,lWx:92,lWy:70,bend:.4},360);await tw({rEx:80,rEy:70,rWx:90,rWy:86},420);for(let k=0;k<6;k++)wDrop(90+R()*2,88,(R()-.5)*.02,.04,600);
  await tw({lEx:95,lEy:72,lWx:94,lWy:96},260);await tw({lWx:90,lWy:92},260)});
 await tw({lFx:89,lFy:94},350);await wRest()}
const WMOVES=[mvNiyya,mvHands,mvMouth,mvNose,mvFace,mvArms,mvHead,mvFeet];
/* when Hamza picks a wrong step he starts to do it — then Bilal stops him */
const WSTART=[
 ()=>tw({rEx:71,rEy:62,rWx:84,rWy:56},450),
 ()=>tw({rEx:64,rEy:61,rWx:57,rWy:69,lEx:84,lEy:63,lWx:60,lWy:69},500),
 ()=>tw({...REST,rEx:72,rEy:58,rWx:80,rWy:40},450),
 ()=>tw({...REST,rEx:72,rEy:58,rWx:80,rWy:37},450),
 ()=>tw({rEx:70,rEy:52,rWx:77,rWy:30,lEx:90,lEy:52,lWx:83,lWy:30},450),
 ()=>tw({rEx:67,rEy:61,rWx:57,rWy:70,lEx:84,lEy:66,lWx:58,lWy:69},450),
 ()=>tw({rEx:67,rEy:36,rWx:77,rWy:19,lEx:93,lEy:36,lWx:83,lWy:19},450),
 ()=>tw({bend:.7,rFx:58,rFy:95,lEx:74,lEy:80,lWx:60,lWy:93,rEx:66,rEy:72,rWx:70,rWy:82},500)];
async function startShampoo(){await tw({rEx:67,rEy:36,rWx:76,rWy:20,lEx:93,lEy:36,lWx:84,lWy:20},450);
 for(let k=0;k<4;k++){await tw({rWx:78,lWx:82,rWy:18,lWy:22},130);await tw({rWx:75,lWx:85,rWy:22,lWy:18},130);for(let j=0;j<3;j++)wDrop(72+R()*16,16+R()*4,(R()-.5)*.03,-.02,900,'#ffffff')}}
async function startDrink(){await tw(SCOOP,380);await tw({...REST,rEx:72,rEy:58,rWx:80,rWy:40},400);W.face='shut';wSay(`Glug glug…`,104,20,90,900);await wWait(900);W.face='smile'}

/* ---------- the lesson ---------- */
const W_STEPS=[`Intention in the heart, and say "Bismillah"`,`Wash the hands, three times`,`Rinse the mouth, three times`,`Rinse the nose, three times`,`Wash the face, three times`,`Wash the arms up to the elbows, right first`,`Wipe the head with wet hands, then the ears`,`Wash the feet up to the ankles, right first`];
const W_EXTRA=[`Wash your hair with shampoo`,`Start with the feet`,`Drink a glass of water`];
const W_TITLE=[`The intention · Bismillah`,`Washing the hands ×3`,`Rinsing the mouth ×3`,`The nose: in and out ×3`,`Washing the face ×3`,`The arms to the elbows ×3`,`Wiping the head and the ears`,`The feet to the ankles ×3`];
const W_AR=['النية · بسم الله','غسل الكفين','المضمضة','الاستنشاق والاستنثار','غسل الوجه','غسل اليدين إلى المرفقين','مسح الرأس والأذنين','غسل الرجلين إلى الكعبين'];
const W_FIX=[
 `Wudu starts with the intention, in the heart: you know you are purifying yourself for Allah. Then say "Bismillah".`,
 `First we wash the hands, up to the wrists, three times — rub them together and between the fingers.`,
 `Now the mouth (al-madmada): take water with the right hand, swirl it around the mouth and spit it out. Three times.`,
 `Now the nose: with the right hand, breathe water in gently (al-istinshaq), then blow it out with the left hand (al-istinthar). Three times. (Muslim 237)`,
 `Now the face: from the hairline to the chin, and from one ear to the other. Three times.`,
 `Now the arms, up to AND including the elbows — the right arm first. Three times each. (Muslim 246)`,
 `Now wipe the head with wet hands: from the front to the back of the head, and back again (al-Bukhari 185). Then the ears, with fresh water.`,
 `Last come the feet, up to and including the ankles — the right foot first. Rub between the toes, and don't forget the heels! (Muslim 241)`];
const W_NOTE={
 [W_EXTRA[0]]:`(laughing) No shampoo, Hamza! Wudu is not a shower.`,
 [W_EXTRA[1]]:`No, no! The feet come LAST, Hamza.`,
 [W_EXTRA[2]]:`Drinking water is fine — but it is not a step of wudu!`};
const W_ORDER=`No, no, Hamza! Not yet — we follow the order Allah gives in Surah al-Ma'idah (5:6).`;
const W_TEXTS=[...W_TITLE,...W_FIX,...Object.values(W_NOTE),W_ORDER,`No, no!`,`Bismillah`,`Glug glug…`,`Watch, and do it with me.`,
 `Hamza rolls up his sleeves above the elbows…`,`…and his trousers above the ankles.`,`He sits down on the little stool, facing us.`,`He opens the tap gently.`,`…then the ears, with fresh water.`,
 `Wudu (ablution)`,`Use water carefully: the Prophet ﷺ made wudu with just one mudd — about two handfuls (al-Bukhari 201). Close the tap, Hamza.`,
 `The Prophet ﷺ washed each part three times and wiped his head once (al-Bukhari 159). Washing each part properly once is enough; three times is the Sunnah.`];
async function wuduLesson(){
 Object.assign(W,{bilA:{a:0,b:0,t0:0},v:{...W0},from:null,face:'smile',behind:0,bub:null,bilNo:0,cnt:0,title:`Wudu (ablution)`,sub:'',wet:{},fx:[]});
 if(window.__TEST)W_TEXTS.forEach(tr);
 await fadeOut();setCut(wuduScene());await fadeIn();
 await mvPrep();
 for(let i=0;i<W_STEPS.length;i++){
  let opts=[W_STEPS[i],pick(W_STEPS.slice(i+1).concat(W_EXTRA)),pick(W_EXTRA)];opts=[...new Set(opts)];if(opts.length<3)opts.push(W_EXTRA.find(e=>!opts.includes(e)));opts.sort(()=>R()-.5);
  W.title=`Wudu (ablution)`;W.sub='';
  const k=await ask(fmt(i?'Step {a} of {b}: what comes next?':'Step {a} of {b}: what comes first?',{a:i+1,b:W_STEPS.length}),opts,BIL);
  const pickTxt=opts[k];W.title=W_TITLE[i];W.sub=W_AR[i];hideDlg();
  if(pickTxt===W_STEPS[i]){sfx('ok');await WMOVES[i]()}
  else{sfx('no');G.mistakes++;
   /* Hamza starts the wrong move… Bilal comes in: "No, no!" */
   const j=W_STEPS.indexOf(pickTxt);
   if(j>=0)await WSTART[j]();else if(pickTxt===W_EXTRA[0])await startShampoo();else if(pickTxt===W_EXTRA[2])await startDrink();else await WSTART[7]();
   W.bilNo=1;bilTo(1);wSay(`No, no!`,100,21,113,1500);W.face='oops';await wWait(700);
   await wRest(400);W.face='smile';W.fx=W.fx.filter(p=>p.col!=='#ffffff');
   await say(W_NOTE[pickTxt]||W_ORDER,BIL);W.bilNo=0;
   await say(RAW(tr(W_FIX[i])+' '+tr(`Watch, and do it with me.`)),BIL);
   await toast('A mistake — and a lesson learned');hideDlg();
   await WMOVES[i]();bilTo(0);await wWait(500)}
  await toast(RAW('✓ '+tr(W_STEPS[i])),1300)}
 W.title=`Wudu (ablution)`;W.sub='';
 await say(`The Prophet ﷺ washed each part three times and wiped his head once (al-Bukhari 159). Washing each part properly once is enough; three times is the Sunnah.`,BIL);
 await say(`Use water carefully: the Prophet ﷺ made wudu with just one mudd — about two handfuls (al-Bukhari 201). Close the tap, Hamza.`,BIL);hideDlg();
 await tw({rEx:61,rEy:56,rWx:49,rWy:56},450);await tw({water:0},350);await wRest(400);await wWait(400);
 W.title='';await fadeOut();setCut(prScene());await fadeIn()}
