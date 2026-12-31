/* src/world/dream3.js
   Hamza's dream of long ago, in the creator's art (Dec 31, tools/cut-dream.py):
   - the square of an ancient Mesopotamian town before its ziggurat (assets/art/dream3.png, 36 × 27 squares);
   - the people of the town (a townsman and a townswoman of Babylon, long ago) instead of present-day villagers:
     while Hamza has not refused, they bow and prostrate before the idols; angry and pointing when they come back;
   - the idols: four stone heads with offerings, broken when Hamza topples them, and the biggest one he leaves standing.
   The story is in story/chapter1-tawhid.js (Ibrahim and the idols of his people, 21:51–70).
   (All files share one scope and load in the order of src/manifest.json.) */
const DRM={};
ARTP.then(()=>Promise.all([loadImg('dream3','art/dream3.png'),loadImg('dreamObj','art/dream-obj.png')])).then(()=>{const im=IMG.dreamObj;
 if(im)for(const [k,[x,y,w,h]] of Object.entries(DREAMDATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);DRM[k]=c}
 for(const n of ['townMan','townWoman'])if(DRM[n+'0']){for(let i=0;i<9;i++)C2[n+i]=DRM[n+i];for(const i of [6,7,8])C2[n+'L'+i]=mirror(DRM[n+i])}
 const m=MAPS.dream;if(m){m.pre=null;m.objs=null}});
Object.assign(C2LOOK,{200:'townMan',201:'townWoman'});
{const old=MAPS.dream,m=gridMap('dream',[
'####################################',
'####################################',
'####################################',
'####################################',
'####################################',
'####################################',
'####################################',
'####################################',
'########################.###########',
'############.............###########',
'############.............###########',
'############.............###########',
'###..............#.#..............##',
'#..................................#',
'#..................................#',
'#..................................#',
'############.............###########',
'############.............###########',
'############.............###########',
'############.............###########',
'############.............###########',
'########....................########',
'###############......###############',
'###############......###############',
'########.....................#######',
'########.....................#######',
'####################################'],{name:'A dream of long ago',outdoor:false,dream:true,paint:{img:'dream3',sx:0,sy:0}});
 if(old){m.onEnter=old.onEnter;m.out=old.out}}
/* the old dream squares: Hamza arrives at the bottom of the square */
REMAP.dream=(x,y)=>(({'7,9':[18,16]})[x+','+y]||[Math.min(34,x+11),Math.min(25,y+10)]).slice();
/* the people of the town */
const DREAM_POSES={};   // id -> pose shown now ('Angry', 'Point'), set during the climax
function drawTownPose(d,man,flip){return function(x,y){const n=npcs.find(o=>o.def===d);let k=DREAM_POSES[d.id];
  if(!k){const ph=(clock+(man?0:1700))%5200;k=ph<2600?'Bow':'Kneel'}
  const c=DRM[(man?'townMan':'townWoman')+k];if(!c)return;const w=c.width/2,h=c.height/2;g.imageSmoothingEnabled=true;
  if(flip){g.save();g.translate(x+8,0);g.scale(-1,1);g.drawImage(c,-w/2,y+16-h,w,h);g.restore()}else g.drawImage(c,x+8-w/2,y+16-h,w,h);
  g.imageSmoothingEnabled=false;return y+16-h-8}}
for(const [id,f,x,dir,man] of [['townA',200,15,'right',1],['townB',201,21,'left',0]]){const d=NPCDEFS.find(n=>n.id===id);if(!d)continue;
 d.nv=1;d.look={f};d.at=()=>!G.f.dreamLeft||G.f.dreamBack?['dream',x,14,dir]:null;
 const t0=d.talk;d.talk=async function(){d._talking=1;try{return await t0.apply(this,arguments)}finally{d._talking=0}};
 const fn=drawTownPose(d,man,dir==='left');
 Object.defineProperty(d,'draw',{get:()=>G.map==='dream'&&DRM.townManBow&&(DREAM_POSES[id]||(!G.f.dreamRefused&&!d._talking))?fn:undefined,set:v=>{},configurable:true})}
{const _dc=dreamClimax;dreamClimax=async function(){DREAM_POSES.townA='Angry';DREAM_POSES.townB='Point';
  try{return await _dc.apply(this,arguments)}finally{delete DREAM_POSES.townA;delete DREAM_POSES.townB}}}
/* the idols: a stone head with offerings, broken once toppled (it falls over first) */
function drawIdol(k,d){return function(x,y){const n=npcs.find(o=>o.def===d),key=typeof k==='function'?k():k,c=DRM[key];if(!c)return;
  const w=c.width/2,h=c.height/2;let rot=0;if(n&&n.anim&&n.anim.k==='fall'&&clock<n.anim.until)rot=Math.min(1,((clock-n.anim.t0)/(n.anim.until-n.anim.t0))**2)*Math.PI/2;
  g.imageSmoothingEnabled=true;g.save();g.translate(x+8,y+16);g.rotate(rot);g.drawImage(c,-w/2,-h,w,h);g.restore();g.imageSmoothingEnabled=false;return y+16-h-6}}
[[14,13],[16,13],[20,13],[22,13]].forEach(([x,y],i)=>{const d=NPCDEFS.find(n=>n.id==='idol'+i);if(!d)return;d.nv=1;d.at=()=>['dream',x,y];
 const fn=drawIdol(()=>G.f['idol'+i]?'rubble'+i:'idol'+i,d);Object.defineProperty(d,'draw',{get:()=>G.map==='dream'&&DRM.idol0?fn:undefined,set:v=>{},configurable:true})});
{const d=NPCDEFS.find(n=>n.id==='bigidol');if(d){d.nv=1;d.at=()=>['dream',18,12];
 const fn=drawIdol('bigIdol',d);Object.defineProperty(d,'draw',{get:()=>G.map==='dream'&&DRM.bigIdol?fn:undefined,set:v=>{},configurable:true})}}
