/* src/features/school-day.js
   A school day in Nour Quarter (Dec 29, the creator's request), while Hamza is a child (chapters 1-3):
   - the school is open only from 9:30 to 11:30 (not on Friday); the door stays shut at other times;
   - the pupils (the creator's kid sheet, recoloured) play in the street outside the school the rest of the day;
   - at 9:20 they run to the school and go in; from 9:30 they sit at their desks; at 11:30 Ms. Salma ends the class
     and they pour out to play again (Hamza too, if he is inside).
   (All files share one scope and load in the order of src/manifest.json.) */
const SCHOOL_RUN=560,SCHOOL_OPEN=570,SCHOOL_CLOSE=690;
const schoolDayOn=()=>G&&kid()&&G.ch>=1&&G.ch<=3;
const classNow=()=>weekday()!==5&&G.gm>=SCHOOL_OPEN&&G.gm<SCHOOL_CLOSE;
const rushNow=()=>weekday()!==5&&G.gm>=SCHOOL_RUN&&G.gm<SCHOOL_OPEN;
const kidsOut=()=>{const p=GPT();return G.gm>=p.sunrise+30&&G.gm<p.maghrib};
const SCHOOL_DOOR=[9,7];

/* the pupils: [id, name, look, seat in the classroom, home spot in the quarter where they play] */
Object.assign(C2LOOK,{34:'kidTurban',35:'kidPigtails',37:'kidHijab2',161:'kidCurly2',162:'kidPigtails2',163:'kidSpiky2',164:'kidHijab3'});
const PUPILS=[['stuA',`Lina`,35,[4,7],[6,8]],['stuB',`Sara`,37,[13,7],[12,8]],['stuC',`Youssef`,34,[15,7],[13,10]],
 ['stuE',`Ayoub`,161,[4,9],[4,11]],['stuF',`Nora`,162,[8,9],[8,11]],['stuG',`Rayan`,163,[13,9],[16,10]],['stuH',`Hiba`,164,[17,9],[19,11]]];
const PUPIL_TALK={
 stuE:[`I'm Ayoub. After class we play football in the street!`,`Ms. Salma says reading every day makes us smarter.`],
 stuF:[`I'm Nora. I drew a picture of the mosque for Ms. Salma.`,`Shh! The lesson is starting.`],
 stuG:[`I'm Rayan. I ran all the way here so I wouldn't be late!`,`Race you to the end of the street after class?`],
 stuH:[`I'm Hiba. My big sister taught me to write my name in Arabic.`,`Do you know the answer, Hamza?`]};
for(const [id,name,f,seat,home] of PUPILS){let d=NPCDEFS.find(n=>n.id===id);
 if(!d){d={id,talk:async()=>say(pick(PUPIL_TALK[id]),name)};NPCDEFS.push(d)}
 Object.defineProperty(d,'look',{get:()=>({f}),set:()=>{},configurable:true});d.nv=1;
 d.at=()=>{if(!schoolDayOn())return null;
  if(classNow())return['school',seat[0],seat[1],'up'];
  if(rushNow()&&G.f.pupilIn&&G.f.pupilIn[id]===G.day)return null;
  return kidsOut()?['quarter',home[0],home[1],'down']:null};
 d.sit=()=>G.map==='school'?'up':0;
 Object.defineProperty(d,'wander',{get:()=>G.map==='quarter'&&!d._rush?2:0,configurable:true})}
/* Karim is in the same class */
{const d=NPCDEFS.find(n=>n.id==='karim');if(d){const a0=d.at;d.at=()=>{const a=a0();if(a&&a[0]==='school'&&schoolDayOn()&&!classNow())return kidsOut()&&!(rushNow()&&G.f.pupilIn&&G.f.pupilIn.karim===G.day)?['quarter',10,11,'down']:null;return a}}}
const PUPIL_IDS=[...PUPILS.map(p=>p[0]),'karim'];

/* ---------- the school door ---------- */
COND.schoolDoor=async()=>{if(!schoolDayOn())return true;
 if(weekday()===5){await say(`No school today: it's Friday, the day of Jumu'ah.`);return false}
 if(!classNow()){await say(`The school is closed. Classes are from 9:30 to 11:30.`);return false}
 return true};
for(const id of ['quarter','village'])for(const w of (MAPS[id]&&MAPS[id].warps)||[])if(w.to==='school')w.cond='schoolDoor';

/* ---------- running in at 9:20, pouring out at 11:30 ---------- */
function bfsPath(m,from,to){const key=(x,y)=>x+','+y,prev=new Map([[key(...from),null]]),q=[from];
 while(q.length){const [x,y]=q.shift();if(x===to[0]&&y===to[1])break;
  for(const [c,dx,dy] of [['u',0,-1],['d',0,1],['l',-1,0],['r',1,0]]){const nx=x+dx,ny=y+dy,k=key(nx,ny);
   if(prev.has(k)||nx<0||ny<0||nx>=m.w||ny>=m.h)continue;if(!WALK.has(m.t[ny][nx])&&!(nx===to[0]&&ny===to[1]))continue;prev.set(k,[x,y,c]);q.push([nx,ny])}}
 if(!prev.has(key(...to)))return null;let s='',cur=to;while(true){const p=prev.get(key(...cur));if(!p)break;s=p[2]+s;cur=[p[0],p[1]]}return s}
async function pupilRun(n,to,thenHide){if(n._rush)return;n._rush=1;n.def._rush=1;n.wt=999;
 await sleep(R()*1500);const path=bfsPath(MAPS.quarter,[n.x,n.y],to);
 if(path){for(const c of path){if(G.map!=='quarter'||!npcs.includes(n))break;await walkNpc(n.id,c,150)}}
 n._rush=0;n.def._rush=0;n.wt=1;
 if(thenHide&&G.map==='quarter'&&npcs.includes(n)){sfx('door');G.f.pupilIn=G.f.pupilIn||{};G.f.pupilIn[n.id]=G.day;npcs=npcs.filter(o=>o!==n)}}
function pupilsRunIn(){for(const n of npcs)if(PUPIL_IDS.includes(n.id)&&!n._rush)pupilRun(n,SCHOOL_DOOR,1)}
function pupilsPourOut(){for(const n of npcs)if(PUPIL_IDS.includes(n.id)){const home=[n.hx,n.hy];n.x=n.fx=SCHOOL_DOOR[0];n.y=n.fy=SCHOOL_DOOR[1]+1;n.t=1;n.moving=false;pupilRun(n,home,0)}}
async function schoolOver(){await say(`That's all for today! See you tomorrow, in sha Allah.`,`Ms. Salma`);schoolBell();
 await fadeOut();P.sit=0;loadMap('quarter',4,7,'down');refreshNpcs(true);await fadeIn();
 pupilsPourOut();await say(`The pupils run out of school to play in the street.`)}
{let lastClass=null,lastKey='';
 setInterval(()=>{if(!G||onTitle||G.gm==null)return;const on=schoolDayOn(),cl=on&&classNow(),rush=on&&rushNow(),out=on&&kidsOut();
  if(on&&G.map==='quarter'&&rush&&!busy&&!CUT)pupilsRunIn();
  if(on&&cl===false&&lastClass===true){if(G.map==='school'&&dailyFree())run(schoolOver);else if(G.map==='quarter'&&!busy){refreshNpcs(true);pupilsPourOut()}}
  if(on&&G.map==='school'&&!cl&&dailyFree()&&lastClass!==true&&!window.__TEST)run(schoolOver);
  lastClass=cl;
  const key=[cl,rush,out,G.map].join();if(key!==lastKey&&!busy&&!CUT){lastKey=key;refreshNpcs(true)}},500)}
