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
/* where the busy hand(s) are in each pose, as fractions of the sprite (for the drops) */
const WHAND={2:[[.5,.66]],3:[[.42,.43]],4:[[.5,.4]],5:[[.36,.4],[.64,.4]],6:[[.42,.66]],7:[[.58,.66]],8:[[.3,.12],[.7,.12]],9:[[.2,.42],[.8,.42]],10:[[.8,.82]],11:[[.2,.82]]};
Object.assign(W0,{lean:0,jig:0,hop:0});
function wPose(i){W.pose=i}
function whBox(i){const c=WU['h'+i];if(!c)return null;const w=c.width*WHS,h=c.height*WHS;return {x:WHX-w/2,y:WHY-h,w,h}}
function whHand(i,k=0){const b=whBox(i),L=WHAND[i]||[[.5,.6]],f=L[k]||L[0];return b?[b.x+b.w*f[0],b.y+b.h*f[1]]:[WHX,90]}
function wDripFrom(i,n=4,life=700){for(const k of [0,1]){if(!(WHAND[i]||[])[k])continue;const [x,y]=whHand(i,k);for(let j=0;j<n;j++)wDrop(x+(R()-.5)*4,y+1,(R()-.5)*.02,.02+R()*.03,life)}}
/* Hamza leans to the tap and comes back with water in his cupped hands */
async function wScoop(){wPose(0);await tw({lean:1},300);wSplash(WSPOUT[0]+2,WHY-26,3);
 for(let j=0;j<5;j++)wDrop(WSPOUT[0]+4,WHY-28-R()*4,.05+R()*.03,-.04-R()*.03,520);await tw({lean:0},280)}
async function wRub(n=4,ms=150){for(let k=0;k<n;k++){await tw({jig:1},ms);await tw({jig:-1},ms)}await tw({jig:0},ms/2)}
function wHamzaArt(t){const v=wv(),i=W.pose||0,c=WU['h'+i];if(!c)return;const w=c.width*WHS,h=c.height*WHS;
 g.save();g.translate(WHX,WHY-h*.22);g.rotate(-v.lean*.16);g.translate(-v.lean*5+v.jig*.6,-v.hop*1.5);
 g.fillStyle='rgba(60,30,20,.18)';g.beginPath();g.ellipse(0,h*.22,w*.42,2.4,0,0,7);g.fill();
 g.drawImage(c,-w/2,-h*.78,w,h);g.restore();
 /* wet parts glisten */
 if(W.sparkle&&R()<.25){const [x,y]=whHand(i,R()<.5?0:1);g.fillStyle='#fff';g.fillRect(x+(R()-.5)*8,y+(R()-.5)*6,1,1)}}
function wStreamArt(t){const amt=wv().water;if(amt<=.02)return;const [x,y0]=WSPOUT,w=1.7*amt;
 g.fillStyle='rgba(150,205,240,.9)';g.fillRect(x-w/2,y0,w,WDRAIN-y0);g.fillStyle='#eaf8ff';for(let y=y0+((t/40)%5);y<WDRAIN;y+=5)g.fillRect(x-.3,y,.6,2);
 if(R()<.6)wSplash(x,WDRAIN,1)}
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

/* ---------- the moves, with the poses ---------- */
mvPrep=async function(){wPose(0);
 await toast(`He sits down on the little stool, facing us.`,2200);await wWait(900);
 await toast(`He opens the tap gently.`,2000);
 await tw({lean:1},450);await tw({water:1},350);await tw({lean:0},400);await wWait(300)};
async function wNiyya(){wPose(1);await wWait(700);wSay(`Bismillah`,0,0,0,1600);await wWait(1700);wPose(0);await wWait(200)}
async function wHands(){await wScoop();wPose(2);W.wet.hands=1;W.sparkle=1;
 await wCount(3,async()=>{await wRub(2,170);wDripFrom(2,3)});wPose(0)}
async function wMouth(){await wCount(3,async()=>{await wScoop();wPose(3);await wRub(3,110);await wWait(250);
  wPose(0);const [x,y]=whHand(3);for(let k=0;k<7;k++)wDrop(x,y,-.03-R()*.03,.02+R()*.03,900);await wWait(350)})}
async function wNose(){await wCount(3,async()=>{await wScoop();wPose(4);wSay(`↑`,0,0,0,500,1);await wWait(600);
  await tw({hop:1},120);await tw({hop:0},160);wDripFrom(4,5,800);await wWait(300);wPose(0);await wWait(200)})}
async function wFace(){await wCount(3,async()=>{await wScoop();wPose(5);W.wet.face=1;await tw({hop:-1},380);await tw({hop:0},380);
  wDripFrom(5,4,800);await wWait(200);wPose(0);await wWait(150)})}
async function wArms(){await wCount(3,async()=>{await wScoop();wPose(6);W.wet.arms=1;await wRub(2,190);wDripFrom(6,3)});await wWait(250);
 await wCount(3,async()=>{await wScoop();wPose(7);await wRub(2,190);wDripFrom(7,3)});wPose(0)}
async function wHead(){await wScoop();wPose(8);for(let k=0;k<2;k++){await tw({hop:1},300);await tw({hop:-1},300)}await tw({hop:0},150);
 await toast(`…then the ears, with fresh water.`,1800);await wScoop();wPose(9);await wRub(3,150);wPose(0)}
async function wFeet(){await wCount(3,async()=>{await wScoop();wPose(11);await wRub(2,180);wDripFrom(11,5,600)});await wWait(250);
 await wCount(3,async()=>{await wScoop();wPose(10);await wRub(2,180);wDripFrom(10,5,600)});wPose(0)}
WMOVES.splice(0,WMOVES.length,wNiyya,wHands,wMouth,wNose,wFace,wArms,wHead,wFeet);
const WPOSE_OF=[1,2,3,4,5,6,8,11];
WSTART.splice(0,WSTART.length,...WPOSE_OF.map(p=>async()=>{if(p>1)await wScoop();wPose(p);await wWait(500)}));
startShampoo=async function(){wPose(8);for(let k=0;k<4;k++){await tw({jig:1},130);await tw({jig:-1},130);for(let j=0;j<3;j++){const [x,y]=whHand(8,j%2);wDrop(x+(R()-.5)*6,y,(R()-.5)*.03,-.02,900,'#ffffff')}}};
startDrink=async function(){await wScoop();wPose(3);wSay(`Glug glug…`,0,0,0,900);await wWait(900)};

wuduLesson=async function(){
 Object.assign(W,{bilA:{a:0,b:0,t0:0},v:{...W0},from:null,face:'smile',behind:0,bub:null,bilNo:0,bilPose:0,pose:0,sparkle:0,cnt:0,title:`Wudu (ablution)`,sub:'',wet:{},fx:[]});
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
   wPose(0);await tw({jig:0,hop:0,lean:0},300);W.fx=W.fx.filter(p=>p.col!=='#ffffff');
   await say(W_NOTE[pickTxt]||W_ORDER,BIL);W.bilNo=0;W.bilPose=3;
   await say(RAW(tr(W_FIX[i])+' '+tr(`Watch, and do it with me.`)),BIL);W.bilPose=0;
   await toast('A mistake — and a lesson learned');hideDlg();
   await WMOVES[i]();W.bilPose=2;await wWait(800);bilTo(0);await wWait(500);W.bilPose=0}
  await toast(RAW('✓ '+tr(W_STEPS[i])),1300)}
 W.title=`Wudu (ablution)`;W.sub='';bilTo(1);
 await say(`The Prophet ﷺ washed each part three times and wiped his head once (al-Bukhari 159). Washing each part properly once is enough; three times is the Sunnah.`,BIL);
 W.bilPose=3;await say(`Use water carefully: the Prophet ﷺ made wudu with just one mudd — about two handfuls (al-Bukhari 201). Close the tap, Hamza.`,BIL);hideDlg();
 await tw({lean:1},450);await tw({water:0},350);await tw({lean:0},400);W.bilPose=2;W.sparkle=0;await wWait(900);
 bilTo(0);await wWait(400);W.bilPose=0;
 W.title='';await fadeOut();setCut(prScene());await fadeIn()};
