/* src/features/class-desks.js
   The pupils at their desks, from the creator's sheet (Dec 31, tools/cut-class-desks.py):
   - a pupil sitting at a desk of the classroom is drawn with that desk (the empty desk under them is hidden);
   - while they sit, they write: short bursts between the sitting and the writing pictures, each at their own pace;
   - a pupil who speaks in the lesson (classSay) raises a hand while talking;
   - Anas is in Hamza's class, at the desk right behind him (Hamza's desk stays free for him).
   (All files share one scope and load in the order of src/manifest.json.) */
const DESK={};
ARTP.then(()=>loadImg('classDesks','art/class-desks.png')).then(()=>{const im=IMG.classDesks;if(!im)return;
 for(const k in DESKDATA){const [x,y,w,h]=DESKDATA[k];const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);DESK[k]=c}});
const DESK_KID={stuA:'lina',stuB:'sara',stuC:'youssef',stuE:'ayoub',stuF:'nora',stuG:'rayan',stuH:'hiba',karim:'karim',anas:'anas'};
const ANAS_SEAT=[6,9];
/* the desks of the classroom, by square ("x,y" of the pupil sitting at it) */
function deskTiles(){const m=MAPS.school,s=new Set();for(const o of (m&&m.objs)||[])if(o.sp==='r3_pdesk')s.add(Math.floor(o.x/16)+','+(Math.round(o.y/16)-1));return s}
function atDesk(n){return G.map==='school'&&n&&DESK_KID[n.id]&&DESK[DESK_KID[n.id]+'0']&&!n.moving&&n.x===n.hx&&n.y===n.hy&&deskTiles().has(n.x+','+n.y)}
function deskFrame(n){if(n.hand)return 1;if(n._dph==null)n._dph=R()*7000;const ph=(clock+n._dph)%7000;
 return ph<2800&&Math.floor(ph/360)%2===0?2:0}
for(const id in DESK_KID){const d=NPCDEFS.find(n=>n.id===id);if(!d)continue;
 const own=Object.getOwnPropertyDescriptor(d,'draw'),d0=own&&('value' in own)?own.value:undefined;
 const fn=function(x,y){const n=npcs.find(o=>o.def===d),c=DESK[DESK_KID[id]+deskFrame(n)];if(!c)return;const u=DESKMETA.unit,w=c.width/u,h=c.height/u;
  g.imageSmoothingEnabled=true;g.drawImage(c,x+8-DESKMETA.ax/u,y+16-h,w,h);g.imageSmoothingEnabled=false;return y+16-h-8};
 Object.defineProperty(d,'draw',{get:()=>atDesk(npcs.find(o=>o.def===d))?fn:d0,set:v=>{},configurable:true})}
/* hide the empty desk under a pupil drawn with their own desk */
{const BLANK=mkc(1,1),_po=paintedObjs;paintedObjs=function(m){const r=_po(m);
  if(m&&m.id==='school'&&m.objs){const taken=new Set(npcs.filter(atDesk).map(n=>n.x+','+n.y));
   for(const o of m.objs)if(o.sp==='r3_pdesk'){if(!o._c)o._c=o.c;o.c=taken.has(Math.floor(o.x/16)+','+(Math.round(o.y/16)-1))?BLANK:o._c}}
  return r}}
/* a pupil who speaks raises a hand */
classSay=async function(id,name,t){const n=npcs.find(n=>n.id===id);
 if(n){emote(id,'!',1200);if(atDesk(n)){n.hand=1;await sleep(350)}else anim(id,'hop',500)}
 try{await say(t,name)}finally{if(n)n.hand=0}};
/* Anas sits in Hamza's class */
{const d=NPCDEFS.find(n=>n.id==='anas');if(d){const a0=d.at,s0=d.sit;
 d.at=function(){if(schoolDayOn()&&classNow())return['school',ANAS_SEAT[0],ANAS_SEAT[1],'up'];return a0.apply(this,arguments)};
 d.sit=function(){if(G.map==='school')return 'up';return typeof s0==='function'?s0.apply(this,arguments):s0}}}
