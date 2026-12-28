/* src/lessons/wudu-art.js
   The wudu lesson drawn with the creator's art: the zellige wudu corner (assets/art/wudu-bg.png, brass tap
   coming from the left, drain under the spout, a small wooden stool), Hamza's twelve seated poses and Uncle
   Bilal's four waist-up poses (assets/art/wudu-people.png, cut by tools/cut-wudu.py; the stool drawn in the
   pose sheet was erased so Hamza sits on the bathroom's own stool). The quiz, the order, the corrections and
   the hadith texts stay those of wudu-scene.js; only the pictures and the moves change. The running water,
   the splashes and the drops are still drawn by the game.
   Poses: h0 rest · h1 hand on heart · h2 hands · h3 mouth · h4 nose · h5 face · h6 right arm · h7 left arm ·
   h8 head · h9 ears · h10 left foot · h11 right foot. Bilal: b0 explaining · b1 "No, no!" · b2 thumbs-up · b3 pointing.
   (All files share one scope and load in the order of src/manifest.json.) */
const WU={};
ARTP.then(()=>Promise.all([loadImg('wuduBg','art/wudu-bg.png'),loadImg('wuduPpl','art/wudu-people.png')])).then(()=>{const im=IMG.wuduPpl;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(WUDUDATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);WU[k]=c}});
/* the view: background region x 250..970, y 216..864 of the 1152×864 painting (768×576 file = ×2/3) */
const WB={sx:250*2/3,sy:216*2/3,sw:720*2/3,sh:648*2/3};
const WSPOUT=[40.2,69],WDRAIN=109.5;              /* spout mouth and drain, in screen pixels */
const WHX=78,WHY=121,WHS=.64;                      /* Hamza: bottom centre (on the floor in front of the stool), scale */
/* Hamza's animation frames (creator's sheets wudu2-a/b/c, keys f<sheet><row><col>; see tools/cut-wudu.py).
   Each wudu step plays as a short loop: he leans to the tap with cupped hands (the water really falls into them),
   brings the water back and washes. Frames are drawn with their feet on the floor in front of the stool. */
const WREST='fC41';
Object.assign(W0,{lean:0,jig:0,hop:0});
function wFr(k){W.fr=k}
async function wPlay(seq,ms=220,loops=1){for(let l=0;l<loops;l++)for(const k of seq){wFr(k);await wWait(ms)}}
function wfBox(k){const c=WU[k],d=WUDUDATA[k];if(!c||!d)return null;const w=c.width/2,h=c.height/2,sh=W.v?wv().lean*(W.reachShift||0):0;
 return {x:WHX-d[4]/2+sh,y:WHY-h,w,h,lx:WHX-d[4]/2+sh+d[5]/2,ly:WHY-h+d[6]/2}}
/* where the busy hands are, by step (fractions of the frame) */
const WHANDS={A2:[.5,.55],A3:[.45,.4],A4:[.5,.36],B1:[.5,.28],B2:[.45,.5],B3:[.55,.5],B4:[.5,.1],C1:[.5,.3],C2:[.15,.85],C3:[.85,.85],A1:[.5,.5]};
function wHand(){const k=W.fr||WREST,b=wfBox(k);if(!b)return [WHX,90];const f=WHANDS[k.slice(1,3)]||[.5,.55];return [b.x+b.w*f[0],b.y+b.h*f[1]]}
function wDrips(n=4,life=700){const [x,y]=wHand();for(let j=0;j<n;j++)wDrop(x+(R()-.5)*6,y+1,(R()-.5)*.02,.02+R()*.03,life)}
/* leaning to the tap: the hands go right under the spout, the water falls into them, he comes back with it */
async function wScoop(){wFr('fA11');await wWait(120);wFr('fA12');const b=wfBox('fA12');W.reachShift=b?Math.max(-16,Math.min(8,WSPOUT[0]-(b.lx-0)+3)):0;
 await tw({lean:1},260);W.catch=1;await wWait(window.__TEST?0:520);W.catch=0;wFr('fA13');await tw({lean:0},240);await wWait(140)}
function wHamzaArt(t){const k=W.fr||WREST,c=WU[k],b=wfBox(k);if(!c||!b)return;const v=wv();
 g.fillStyle='rgba(60,30,20,.18)';g.beginPath();g.ellipse(b.x+WUDUDATA[k][4]/2,WHY,b.w*.38,2.2,0,0,7);g.fill();
 g.drawImage(c,Math.round(b.x+v.jig*.6),Math.round(b.y-v.hop*1.2),b.w,b.h);
 if(W.sparkle&&R()<.25){const [x,y]=wHand();g.fillStyle='#fff';g.fillRect(x+(R()-.5)*8,y+(R()-.5)*6,1,1)}}
function wStreamArt(t){const amt=wv().water;if(amt<=.02)return;const [x,y0]=WSPOUT,w=1.7*amt;
 let end=WDRAIN;if(W.catch){const b=wfBox(W.fr||WREST);if(b&&Math.abs(b.lx-x)<9)end=Math.max(y0+4,b.ly)}
 g.fillStyle='rgba(150,205,240,.9)';g.fillRect(x-w/2,y0,w,end-y0);g.fillStyle='#eaf8ff';for(let y=y0+((t/40)%5);y<end;y+=5)g.fillRect(x-.3,y,.6,2);
 if(R()<.6)wSplash(x,end,1)}
function wFxArt(t){const dt=Math.min(60,t-W.lastT);W.lastT=t;
 for(const p of W.fx){p.age+=dt;p.vy+=.0006*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.y>WHY+1){p.y=WHY+1;p.vy=0;p.vx=0}}
 W.fx=W.fx.filter(p=>p.age<p.life);for(const p of W.fx){g.fillStyle=p.col;g.fillRect(p.x-.5,p.y-.5,1.1,1.3)}}
/* Uncle Bilal comes in from the right, waist up */
function wBilalArt(t){const k=bilK();if(k<=.01)return;const pose=W.bilNo?1:(W.bilPose||0),c=WU['b'+pose];if(!c)return;
 const s=.54,w=c.width*s,h=c.height*s,x=160+4-(w*.72+4)*k,y=144-h+6+(W.bilNo?Math.sin(t/90)*.6:0);g.drawImage(c,x,y,w,h)}
function wBubbleArt(){const b=W.bub;if(!b)return;const o={...b};if(b.text===`No, no!`){o.x=122;o.y=34;o.tx=126}else{o.x=WHX+30;o.y=24;o.tx=WHX+12}
 const keep=W.bub;W.bub=o;wBubble();W.bub=keep}
wuduScene=function(){W.lastT=0;return t=>{const bg=IMG.wuduBg;g.fillStyle='#f3e3c0';g.fillRect(0,0,160,144);
 if(bg)g.drawImage(bg,WB.sx,WB.sy,WB.sw,WB.sh,0,0,160,144);
 wStreamArt(t);wHamzaArt(t);wFxArt(t);wBilalArt(t);wBubbleArt();wRibbon()}};

/* ---------- the moves, frame by frame ---------- */
mvPrep=async function(){wFr(WREST);
 await toast(`He sits down on the little stool, facing us.`,2200);await wWait(900);
 await toast(`He opens the tap gently.`,2000);
 wFr('fA12');W.reachShift=-8;await tw({lean:1},400);await tw({water:1},350);await tw({lean:0},350);wFr(WREST);await wWait(300)};
async function wNiyya(){wFr(WREST);await wWait(500);wSay(`Bismillah`,0,0,0,1600);await wWait(1700)}
async function wHands(){await wScoop();W.wet.hands=1;W.sparkle=1;
 await wCount(3,async()=>{await wPlay(['fA21','fA22','fA23','fA24'],170);wDrips(3)});wFr(WREST)}
async function wMouth(){await wCount(3,async()=>{await wScoop();wFr('fA31');await wWait(320);await wPlay(['fA32','fA33','fA32','fA33'],180);
  wFr('fA34');const b=wfBox('fA34');for(let k=0;k<7;k++)wDrop(b?b.x+b.w*.3:60,b?b.y+b.h*.35:70,-.035-R()*.03,.01+R()*.03,900);await wWait(380);wFr(WREST);await wWait(150)})}
async function wNose(){await wCount(3,async()=>{await wScoop();wFr('fA41');await wWait(380);wFr('fA42');await wWait(330);
  wFr('fA43');const b=wfBox('fA43');for(let k=0;k<6;k++)wDrop(b?b.x+b.w*.35:60,b?b.y+b.h*.33:70,-.03-R()*.03,.02+R()*.02,800);await wWait(380);wFr('fA44');await wWait(200)})}
async function wFace(){await wCount(3,async()=>{await wScoop();W.wet.face=1;await wPlay(['fB11','fB12','fB13'],300);wDrips(5,800);wFr('fB14');await wWait(280)})}
async function wArms(){await wCount(3,async()=>{await wScoop();W.wet.arms=1;await wPlay(['fB21','fB22','fB23'],210,2);wFr('fB24');wDrips(3);await wWait(260)});await wWait(200);
 await wCount(3,async()=>{await wScoop();await wPlay(['fB31','fB32','fB33'],210,2);wFr('fB34');wDrips(3);await wWait(260)});wFr(WREST)}
async function wHead(){await wScoop();await wPlay(['fB41','fB42','fB43','fB42','fB41'],300);wFr(WREST);
 await toast(`…then the ears, with fresh water.`,1800);await wScoop();await wPlay(['fC11','fC12','fC13'],260,2);wFr('fC14');await wWait(250);wFr(WREST)}
async function wFeet(){await wCount(3,async()=>{await wScoop();await wPlay(['fC22','fC24'],230,2);wDrips(5,600)});await wWait(250);
 await wCount(3,async()=>{await wScoop();await wPlay(['fC31','fC33'],230,2);wDrips(5,600)});wFr(WREST)}
WMOVES.splice(0,WMOVES.length,wNiyya,wHands,wMouth,wNose,wFace,wArms,wHead,wFeet);
const WFR_OF=[WREST,'fA21','fA31','fA41','fB11','fB21','fB42','fC22'];
WSTART.splice(0,WSTART.length,...WFR_OF.map((f,i)=>async()=>{if(i)await wScoop();wFr(f);await wWait(500)}));
startShampoo=async function(){for(let k=0;k<4;k++){wFr(k%2?'fB41':'fB42');await wWait(260);for(let j=0;j<3;j++){const [x,y]=wHand();wDrop(x+(R()-.5)*10,y,(R()-.5)*.03,-.02,900,'#ffffff')}}};
startDrink=async function(){await wScoop();wFr('fA31');wSay(`Glug glug…`,0,0,0,900);await wWait(900)};
/* after the wudu: the shahada with the finger raised, then the du'a (Muslim 234) */
async function wAfter(){wFr('fC42');await say(`After wudu, raise your finger and say: "Ash-hadu an la ilaha illa Allah wahdahu la sharika lah, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh." The gates of Paradise open for whoever says it (Muslim 234).`,BIL);
 hideDlg();wFr('fC43');await wWait(1300);wFr(WREST)}

wuduLesson=async function(){
 Object.assign(W,{bilA:{a:0,b:0,t0:0},v:{...W0},from:null,face:'smile',behind:0,bub:null,bilNo:0,bilPose:0,fr:WREST,catch:0,reachShift:0,sparkle:0,cnt:0,title:`Wudu (ablution)`,sub:'',wet:{},fx:[]});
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
   W.bilNo=1;bilTo(1);wSay(`No, no!`,0,0,0,1500);await wWait(700);
   wFr(WREST);await tw({jig:0,hop:0,lean:0},300);W.fx=W.fx.filter(p=>p.col!=='#ffffff');
   await say(W_NOTE[pickTxt]||W_ORDER,BIL);W.bilNo=0;W.bilPose=3;
   await say(RAW(tr(W_FIX[i])+' '+tr(`Watch, and do it with me.`)),BIL);W.bilPose=0;
   await toast('A mistake — and a lesson learned');hideDlg();
   await WMOVES[i]();W.bilPose=2;await wWait(800);bilTo(0);await wWait(500);W.bilPose=0}
  await toast(RAW('✓ '+tr(W_STEPS[i])),1300)}
 W.title=`Wudu (ablution)`;W.sub='';bilTo(1);
 await say(`The Prophet ﷺ washed each part three times and wiped his head once (al-Bukhari 159). Washing each part properly once is enough; three times is the Sunnah.`,BIL);
 W.bilPose=3;await say(`Use water carefully: the Prophet ﷺ made wudu with just one mudd — about two handfuls (al-Bukhari 201). Close the tap, Hamza.`,BIL);hideDlg();
 wFr('fA12');W.reachShift=-8;await tw({lean:1},400);await tw({water:0},350);await tw({lean:0},350);wFr(WREST);W.sparkle=0;await wAfter();W.bilPose=2;await wWait(900);
 bilTo(0);await wWait(400);W.bilPose=0;
 W.title='';await fadeOut();setCut(prScene());await fadeIn()};
