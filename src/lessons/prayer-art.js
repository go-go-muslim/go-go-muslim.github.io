/* src/lessons/prayer-art.js
   The prayer lessons drawn with the creator's art (tools/cut-prayer.py → assets/art/prayer.png, pray-bg.png,
   pray-pano.png): Hamza in his everyday clothes or in the white qamis, side view of the mosque with the mihrab on
   the right, the mosque panorama for the qibla, the green mat, Uncle Bilal bringing the qamis, and Hamza seen from
   behind in the congregation rows. Everything falls back to the older drawings while the images are missing.
   (All files share one scope and load in the order of src/manifest.json.) */
const PA={};
ARTP.then(()=>Promise.all([loadImg('prayArt','art/prayer.png'),loadImg('prayBg','art/pray-bg.png'),loadImg('prayPano','art/pray-pano.png')])).then(()=>{const im=IMG.prayArt;if(!im)return;
 for(const k in PRAYDATA){const [x,y,w,h]=PRAYDATA[k];const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);PA[k]=c}});

/* ---------- one frame, standing on (X,Y) ---------- */
const PA_MID={k21:1};                          /* drawn centred */
const PA_LEFT={m23:-14,m24:-16};               /* going down / prostrating: the toes stay where the feet were, the head goes forward */
/* a key ending in '!' is drawn mirrored */
function paPlace(k,X,Y,s,mid){k=k.replace('!','');const c=PA[k],d=PRAYDATA[k];if(!c)return null;const w=c.width*s,h=c.height*s;
 if(!mid&&PA_LEFT[k]!=null)return {x:X+PA_LEFT[k],y:Y-h,w,h};const ax=(mid||PA_MID[k]||d[4]==null?c.width/2:d[4])*s;return {x:X-ax,y:Y-h,w,h}}
function paDraw(k,X,Y,s,o={}){if(k.endsWith('!')){o=Object.assign({},o,{flip:1});k=k.slice(0,-1)}const r=paPlace(k,X,Y,s,o.mid);if(!r)return null;
 if(o.flip){g.save();g.translate(r.x+r.w/2,0);g.scale(-1,1);g.drawImage(PA[k],-r.w/2,r.y,r.w,r.h);g.restore()}else g.drawImage(PA[k],r.x,r.y,r.w,r.h);return r}

/* which frame shows which position */
function paFrame(pose){const casual=PR.dress==='casual',o=PR.opt||{},talk=Math.floor(clock/420)%2;
 if(casual)return /^6 ·/.test(PR.title)?'c13':'c11';
 if(pose==='qiyam')return PR.title===`Al-Fatiha`&&talk?'m14':'m13';
 /* the salam: Hamza faces us, so turning to HIS right is turning to OUR left (the sheet's frame turns to his left: mirrored) */
 if(o.turn)return o.turn===2?'m33':'m33!';
 if(pose==='tash'||pose==='taslim')return o.finger?(PR.sub===`At-taḥiyyātu lillāh`&&talk?'r23':'r22'):'r21';
 if(pose==='jalsa')return 'r24';
 if(pose==='ruku')return PR.sub===`Subḥāna Rabbiya l-ʿAẓīm`&&talk?'r12':'r11';
 return {stand:'m11',itidal:'r14',takbir:'m12',sujud:'m24',rukuHigh:'m41',rukuRound:'m42'}[pose]||'m11'}
const PA_X=60,PA_Y=128,PA_S=.56;               /* where Hamza stands in the side view, and his size */
function paNow(){const to=paFrame(PR.pose);if(!PR.from||!PR.fromName)return to;const k=Math.min(1,(clock-PR.t0)/PR.dur),from=paFrame(PR.fromName);
 const low=p=>p==='sujud',up=p=>['stand','itidal','qiyam','takbir'].includes(p);
 if(low(PR.pose)!==low(PR.fromName))return k<.34?from:k<.68?'m23':to;
 if((PR.pose==='ruku'&&up(PR.fromName))||(PR.fromName==='ruku'&&up(PR.pose)))return k<.34?from:k<.68?'r13':to;   /* half-way up (or down) */
 return k<.5?from:to}
const _toPose=toPose;
toPose=async function(p,ms=700){PR.fromName=PR.pose;return _toPose(p,ms)};

/* ---------- the side view of the mosque ---------- */
const _prBackdrop=prBackdrop;
prBackdrop=function(){const bg=IMG.prayBg;if(!bg||!PA.rugSide)return _prBackdrop();
 g.drawImage(bg,-32,0,192,144);
 g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(PA_X+16,PA_Y+1,36,4,0,0,7);g.fill();
 /* the mat lies towards the qibla (the mihrab, on the right): its arch end on the right, where the forehead goes */
 const r=PA.rugSide,w=76,h=r.height*w/r.width,cx=PA_X+16;g.save();g.translate(cx,0);g.scale(-1,1);g.drawImage(r,-w/2,PA_Y-h+5,w,h);g.restore()};
const _prScene=prScene;
prScene=function(){const old=_prScene();return t=>{if(!PA.m11||!IMG.prayBg)return old(t);prBackdrop();
 if(PR.view==='fig')paDraw(paNow(),PA_X,PA_Y,PA_S);else if(PR.extra)PR.extra(t);
 prHighlights();prRibbon()}};

/* the yellow circles: placed on the frame they point at (fx, fy = fractions of it; lx, ly = where the label goes) */
const PA_HL={
 'Hands up to the shoulders or ears':['m12',.84,.3,6],
 'Right hand over the left':['m13',.5,.55,6,6,72],'Eyes on the place of sujud':['m13',.5,.2,5,96,72],
 'Back straight and level':['r11',.36,.2,6,92,72],'Hands on the knees':['r11',.26,.62,5,8,96],
 'Stand up straight and still':['r14',.5,.5,12,92,72],
 'Forehead and nose':['m24',.9,.82,5,100,84],'Both hands':['m24',.68,.9,4,104,92],'Both knees':['m24',.34,.9,4.5,36,84],'Toes of both feet':['m24',.06,.9,4.5,4,92],
 'Sit calmly':['r24',.5,.55,14,92,72],
 'Right index finger pointing':['r22',.47,.6,5,4,76],'Hands on the thighs':['r22',.7,.78,4,96,96],
 'Turn the head to the right':['m33',.5,.2,9,92,72],
 'Heart':['c13',.42,.43,5]};
const _hl=hl;
hl=function(list){if(!PA.m11)return _hl(list);
 PR.hl=list.map(h=>{const m=PA_HL[h.label];if(!m){const [x,y]=FS(h.p);return Object.assign({x,y,r:h.r||5},h)}
  const r=paPlace(m[0],PA_X,PA_Y,PA_S);if(!r){const [x,y]=FS(h.p);return Object.assign({x,y,r:h.r||5},h)}const o=Object.assign({},h,{x:r.x+r.w*m[1],y:r.y+r.h*m[2],r:m[3]});
  if(m[4]!=null){o.lx=m[4];o.ly=m[5]}else{delete o.lx;delete o.ly}return o})};

/* the A / B / C pictures of the quizzes */
function paCard(k,x,bot,bw=40,bh=48,flip){const c=PA[k];if(!c)return null;const s=Math.min(bw/c.width,bh/c.height),w=c.width*s,h=c.height*s,r={x:x-w/2,y:bot-h,w,h};
 if(flip){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(c,-w/2,r.y,w,h);g.restore()}else g.drawImage(c,r.x,r.y,w,h);return r}
const _miniFig=miniFig;
miniFig=function(pose,x,y,s,o){const q={rukuHigh:'q31',ruku:'q32',rukuRound:'q33'}[pose];if(q&&PA[q])return paCard(q,x,82);
 const k={stand:'m11',ruku:'r11',sujud:'m24',jalsa:'r24',takbir:'m12',qiyam:'m13'}[pose];
 if(!k||!PA[k])return _miniFig(pose,x,y,s,o);paDraw(k,x,y,s*.72,{mid:1})};
/* hands on the chest: his RIGHT arm is on our LEFT — small R / L tags say which is which */
const _chestHands=chestHands;
/* B is A mirrored: then it is truly the LEFT hand on top (the sheet's two pictures looked the same) */
chestHands=function(x,y,v){const k=v===1?'q11':'q1'+(v+1),r=PA[k]&&paCard(k,x,82,40,48,v===1);if(!r)return _chestHands(x,y,v);
 g.font='bold 5px sans-serif';g.textAlign='center';const ty=r.y+r.h*.86;
 for(const [t,tx,col] of [[tr('R'),r.x+2.5,'#b03030'],[tr('L'),r.x+r.w-2.5,'#3050b0']]){g.fillStyle=col;g.beginPath();g.arc(tx,ty-1.8,3.2,0,7);g.fill();g.fillStyle='#fff';g.fillText(t,tx,ty)}g.textAlign='left'};
const _kneeHand=kneeHand;
kneeHand=function(x,y,v){if(!PA['q2'+(v+1)])return _kneeHand(x,y,v);paCard('q2'+(v+1),x,78,40,40)};

/* ---------- facing the qibla: the mosque all around, the mat, Hamza from behind ---------- */
const PANO_W=336,PANO_MIH=204,PANO_K=PANO_W/360;   /* the panorama is 360°; its mihrab is at x 204 (of 336) */
const _qPanorama=qPanorama;
qPanorama=function(t){const im=IMG.prayPano;if(!im)return _qPanorama(t);const a=QB.disp,cx=80,x0=cx+qWrap(QB.q-a)*PANO_K-PANO_MIH;
 g.fillStyle='#62804b';g.fillRect(0,0,160,144);
 for(const dx of [-PANO_W,0,PANO_W]){const x=x0+dx;if(x<160&&x+PANO_W>0)g.drawImage(im,x,0,PANO_W,84)}
 const mx=x0+PANO_MIH+(x0+PANO_MIH<-60?PANO_W:x0+PANO_MIH>220?-PANO_W:0);
 if(QB.ok){const p=.5+.5*Math.sin(t/180);g.fillStyle=`rgba(255,226,120,${.18+.16*p})`;g.beginPath();g.ellipse(mx,46,24+3*p,30+3*p,0,0,7);g.fill()}
 /* the carpet comes nearer: rows of the prayer lines */
 const fl=g.createLinearGradient(0,78,0,144);fl.addColorStop(0,'#6a8a50');fl.addColorStop(1,'#4f6e3c');g.fillStyle=fl;g.fillRect(0,78,160,66);
 for(let i=0;i<6;i++){const y=80+i*i*1.9+i*3;g.fillStyle='rgba(214,190,120,.55)';g.fillRect(0,y,160,.6+i*.25)}};
const _qRug=qRug;
qRug=function(t,phi){const r=PA.rugTop;if(!r)return _qRug(t,phi);const [cx,cy]=qMat(0,0,phi),w=54,h=r.height*w/r.width;
 g.save();g.translate(cx,cy);g.scale(1,.42);g.rotate(phi);
 g.fillStyle='rgba(20,30,10,.35)';g.fillRect(-w/2+2,-h/2+3,w,h);g.drawImage(r,-w/2,-h/2,w,h);g.restore()};
const _qHamza=qHamza;
qHamza=function(t,phi){const k=QB.push>2.5?'c23':QB.push<-2.5?'c22':'c21';if(!PA[k])return _qHamza(t,phi);
 paDraw(k,80+QB.push*.25,152,.6,{mid:1})};

/* Uncle Bilal with the white qamis and cap (W.bilHold: 1 holding it, 2 holding it out to Hamza) */
const _wBilal=wBilal;
wBilal=function(t){const c=W.bilHold&&PA[W.bilHold===2?'bq1':'bq0'];if(!c)return _wBilal(t);const k=bilK();if(k<=.01)return;
 const s=.5,w=c.width*s,h=c.height*s;g.drawImage(c,160+4-(w*.85)*k,144-h+2,w,h)};

/* ---------- the congregation from behind: Hamza in his white qamis ---------- */
const _backPerson=backPerson;
backPerson=function(x,y,s,P,c,o={}){if(!o.me||!PA.k11)return _backPerson(x,y,s,P,c,o);
 const pick=p=>({takbir:'k12',dua:'k12',dua2:'k12',ruku:'k14',sujud:'k21',sit:'k22',salamR:'k24',salamL:'k24'}[p]||'k11'),p=P.k<.5?P.from:P.p,k=pick(p),sc=36*s/104;
 /* from behind his right is our right; the sheet's salam frame turns to his left, so it is mirrored for salamR */
 const r=paDraw(k,x,y+1*s,sc,{mid:1,flip:p==='salamR'});
 if(r){g.fillStyle='#ffd84a';g.beginPath();g.moveTo(x,r.y-3);g.lineTo(x-2.4,r.y-7);g.lineTo(x+2.4,r.y-7);g.closePath();g.fill()}};

/* while Hamza shows a position, the dialogue box goes to the top so it never hides his body (#scr.dtop, game.css) */
const PA_SCR=document.getElementById('scr');
const _setCutPA=setCut;
setCut=function(d,o){PA_SCR&&PA_SCR.classList.remove('dtop');return _setCutPA(d,o)};
const _prSceneTop=prScene;
prScene=function(){const f=_prSceneTop();return t=>{PA_SCR&&PA_SCR.classList.toggle('dtop',PR.view==='fig'||(PR.view==='qibla'&&!!W.bilHold));f(t)}};
