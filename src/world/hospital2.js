/* src/world/hospital2.js
   The hospital, painted by the creator (assets/art/hosp-g.jpg = ground floor, hosp-2.jpg = level 2,
   cut from hospital-plan.png by tools/cut-hospital.py). Each plan is shown at twice its size, so one
   tile = 16 plan pixels: a bed is about 2 x 3 tiles and Hamza fits the corridors and doorways.
   Walkable areas and furniture are written below as rectangles [x0, y0, x1, y1] (tiles, inclusive).
   Ground floor: emergency (with the ambulance door), reception, waiting room, toilets, the main
   entrance (bottom, to the souk), two wards with six beds, the nurses' station and the stairs.
   Level 2: intensive care, X-ray, MRI, laboratory, pharmacy, offices, lockers and the stairs.
   The staff and patients come from assets/art/staff.png (looks 200–211).
   (All files share one scope and load in the order of src/manifest.json.) */
function gridFrom(w,h,open,block){const t=[];for(let y=0;y<h;y++){t.push([]);for(let x=0;x<w;x++)t[y].push('#')}
 const fill=(r,c)=>{for(let y=Math.max(0,r[1]);y<=Math.min(h-1,r[3]);y++)for(let x=Math.max(0,r[0]);x<=Math.min(w-1,r[2]);x++)t[y][x]=c};
 open.forEach(r=>fill(r,'.'));block.forEach(r=>fill(r,'#'));return t}
const HOSP={
 hosp0:{w:83,h:23,img:'hospG',src:'art/hosp-g.jpg',name:'Hospital — ground floor',
  open:[[4,6,17,12],[4,13,10,20],[17,11,46,12],[28,8,35,10],[23,13,35,20],[37,6,44,22],[44,10,69,14],[48,3,68,9],[48,14,68,20],[69,10,69,14],[70,4,81,20]],
  block:[/* emergency */[7,6,9,9],[11,6,13,9],[14,7,17,10],[16,6,16,6],[5,15,8,17],[4,14,4,20],[8,18,10,20],
   /* waiting room */[26,13,33,14],[26,16,33,17],[26,19,33,20],[23,14,24,17],[34,15,35,17],[23,18,24,20],[34,18,35,20],[25,19,25,20],
   /* reception */[28,8,28,9],
   /* entrance hall: palms, pillars, the information desk */[37,6,38,7],[37,15,39,22],[44,15,44,22],[44,7,47,10],
   /* top ward */[48,3,49,5],[50,3,52,7],[53,3,53,5],[55,3,55,7],[57,3,59,7],[60,3,61,5],[62,3,62,7],[63,3,63,5],[64,3,66,7],[67,3,68,5],[48,6,48,7],[67,6,68,7],[48,7,51,9],[65,7,68,9],
   /* nurses' station */[54,9,62,13],
   /* bottom ward */[48,14,51,16],[65,14,68,16],[55,15,55,20],[62,15,62,20],[50,17,52,20],[57,17,59,20],[64,17,66,20],[48,19,49,20],[53,19,54,20],[56,17,56,19],[60,19,61,20],[67,19,68,20],[63,19,63,20],
   /* stairs */[73,5,80,16],[70,17,71,20],[80,17,81,20],[78,4,79,6]],
  warps:[[[40,22],[41,22],[42,22],[43,22],'souk',7,6,'down'],[[77,16],[78,16],[79,16],'hosp1',77,17,'up']]},
 hosp1:{w:82,h:22,img:'hosp2',src:'art/hosp-2.jpg',name:'Hospital — level 2',
  open:[[4,6,21,14],[5,14,7,18],[22,11,70,12],[27,8,29,10],[24,7,33,7],[37,7,39,10],[55,8,56,10],[62,8,63,10],[53,6,57,7],[61,4,63,7],
   [41,13,42,20],[42,19,49,20],[56,13,57,15],[63,13,64,15],[55,16,56,20],[62,16,64,20],[69,10,69,13],[70,4,81,20]],
  block:[/* intensive care */[3,6,5,7],[10,6,12,7],[17,6,19,7],[8,6,9,8],[15,6,16,8],[7,6,7,8],[4,10,5,13],[4,17,5,19],[9,10,17,12],
   /* stairs */[72,5,79,16],[70,4,70,6],[79,4,80,6],[70,17,70,20],[80,17,81,20]],
  warps:[[[77,16],[78,16],'hosp0',78,17,'up']]}};
/* The plans are shown at 1.5x (one tile = 21.3 plan pixels). The walls above are written on a finer
   reference grid (16 plan pixels = 2x); each game tile takes the value of the reference tile under its
   centre. hp() turns a reference position into a game position. */
const HSC=1.5,hp=(x,y)=>[Math.floor((x+.5)*.75),Math.floor((y+.5)*.75)];
for(const [id,H] of Object.entries(HOSP)){const ref=gridFrom(H.w,H.h,H.open,H.block),W=Math.floor(H.w*.75),Hh=Math.floor(H.h*.75);
 const m=mk(id,W,Hh,'#',{name:H.name,enc:false,outdoor:false});
 /* a game tile is walkable when at least 45% of the reference area it covers is walkable */
 const K=1/.75;m.t=Array.from({length:Hh},(_,ty)=>Array.from({length:W},(_,tx)=>{let on=0;const x0=tx*K,x1=x0+K,y0=ty*K,y1=y0+K;
  for(let ry=Math.floor(y0);ry<Math.ceil(y1);ry++)for(let rx=Math.floor(x0);rx<Math.ceil(x1);rx++){const ov=(Math.min(x1,rx+1)-Math.max(x0,rx))*(Math.min(y1,ry+1)-Math.max(y0,ry));if(ref[ry]&&ref[ry][rx]==='.')on+=ov}
  return on/(K*K)>=.45?'.':'#'}));
 m.paint={img:H.img,sx:0,sy:0};m.signs={};H.W=W;H.H=Hh;
 for(const wp of H.warps){const [to,tx,ty,dir]=wp.slice(-4),[ax,ay]=hp(tx,ty);const seen=new Set();
  for(const p of wp.slice(0,-4)){const [x,y]=hp(p[0],p[1]);if(seen.has(x+','+y))continue;seen.add(x+','+y);m.t[y][x]='.';warp(m,x,y,to,to==='souk'?tx:ax,to==='souk'?ty:ay-1,dir)}}}
delete MAPS.hosp2;
MAPS.souk.warps=MAPS.souk.warps.filter(w=>w.to!=='hosp0');{const [x,y]=hp(41,21);warp(MAPS.souk,7,5,'hosp0',x,y-1,'up')}
{const r=REGIONS.find(x=>x[0]==='Souk & Hospital');if(r)r[1]=['souk','hosp0','hosp1']}
/* the painted floors, enlarged once with smoothing */
/* replaced by hosp3.js: the old painted plan is no longer loaded */
if(0)ARTP.then(()=>Promise.all(Object.values(HOSP).map(H=>loadImg(H.img+'_src',H.src).then(()=>{const s=IMG[H.img+'_src'];if(!s)return;
 const c=mkc(H.W*32,H.H*32),x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(s,0,0,s.width*HSC,s.height*HSC);IMG[H.img]=c}))));

/* ---------- patients in bed: a head on the pillow, under the bed's own blanket ---------- */
function headOnPillow(hair,cx,py,skin){return (x,y)=>{const hx=x+cx,hy=y+py;g.fillStyle='#2b2135';g.beginPath();g.arc(hx,hy,3.6,0,7);g.fill();
 g.fillStyle=skin||'#d9a57e';g.beginPath();g.arc(hx,hy,3,0,7);g.fill();g.fillStyle=hair;g.beginPath();g.arc(hx,hy-.9,3.1,Math.PI,0);g.fill();
 g.fillStyle='#2b2135';g.fillRect(hx-1.6,hy+.3,1.1,.5);g.fillRect(hx+.5,hy+.3,1.1,.5)}}
/* a bed: centre x and pillow y on the reference grid -> the NPC tile at the foot and the head's offset */
function bedSpot(cx,pillowY,footY,dx=0){let [tx,ty]=hp(Math.floor(cx),footY);tx+=dx;return {tx,ty,ox:(cx*.75-tx)*16,oy:(pillowY*.75-ty)*16}}

/* ---------- the story's people, moved into the new floors ---------- */
{const def=id=>NPCDEFS.find(n=>n.id===id),H0=(x,y)=>['hosp0',...hp(x,y)];
 const d=def('doctor');if(d){d.look={f:55};d.at=()=>G.f.docHere?['village',16,14,'left']:[...H0(10,14),'down']}
 const n=def('nurse');if(n)n.at=()=>[...H0(29,9),'left'];
 const BEDS={patient1:[51.5,3.6,7,'#9a9a9a',1],patient2:[58.6,3.6,7,'#3a2a20'],patient3:[58.6,17.9,17,'#8a5a3a'],patient4:[51.6,17.9,17,'#2b1d14',1]};
 for(const [id,[cx,py,fy,hair,dx]] of Object.entries(BEDS)){const p=def(id);if(!p)continue;const b=bedSpot(cx,py,fy,dx||0);p.at=()=>['hosp0',b.tx,b.ty,'down'];p.draw=headOnPillow(hair,b.ox,b.oy)}
 const de=def('drissER');if(de){de.at=()=>G.f.drissInER?[...H0(6,15),'down']:null;de.draw=(x,y)=>{const c=charImg({f:42},'down',false,0);if(!c)return;g.save();g.translate(x+8,y+9);g.rotate(-Math.PI/2);g.drawImage(c,-c.width/4,-c.height/4,c.width/2,c.height/2);g.restore()}}
 const fe=def('fatimaER');if(fe)fe.at=()=>G.f.drissInER?[...H0(9,16),'left']:null}

/* ---------- people at work in the hospital (the same small figures as everyone else) ---------- */
const STAFF=[
 ['st_nurseT',{f:56},'hosp0',50,12,`Nurse Asmae`,[`The visiting hours are in the afternoon. Speak softly, please!`,`"Allah has not sent down a disease without sending down a cure for it." (al-Bukhari 5678)`]],
 ['st_mnurse',{f:57},'hosp0',20,12,`Nurse Yahya`,[`I carry the patients from the ambulance to the emergency room. Make way!`,`Nursing is hard work, but helping people is the best reward.`]],
 ['st_doc2',{f:46},'hosp0',66,12,`Dr. Karimi`,[`I'm on my round: I see every patient in this ward each morning.`,`Sleep, water and walking — the best medicines are free!`]],
 ['st_docF',{f:17},'hosp1',45,11,`Dr. Nadia`,[`Upstairs we have the scanner, the X-rays, the laboratory and intensive care.`,`In intensive care, visits are short and quiet. The patients need rest.`]],
 ['st_para',{f:57},'hosp0',6,8,`Paramedic`,[`The ambulance is ready day and night. Number 15 in Morocco!`,`In an emergency: stay calm, call for help, and don't move an injured person.`]],
 ['pat_gown',{f:58},'hosp1',30,12,`Si Abdellah`,[`I'm walking a little every day — the doctor says it helps me heal.`,`Alhamdulillah, I'm going home on Friday!`]],
 ['pat_woman',{f:59},'hosp0',53,13,`Lalla Rkia`,[`Make du'a for me, my child. Your du'a means so much to me.`]],
 ['pat_boy',{f:36},'hosp0',30,15,`Little Bilal`,[`I broke my arm falling from a tree... I won't climb so high again!`,`The nurse gave me a sticker for being brave.`]]];
for(const [id,look,map,x,y,name,lines] of STAFF){const [tx,ty]=hp(x,y);N(id,{look,wander:1,at:()=>[map,tx,ty,'down'],talk:async()=>say(pick(lines),name)})}
/* intensive care: three sleeping patients */
for(const [id,cx,hair] of [['pr_icu1',4.3,'#9a9a9a'],['pr_icu2',11.5,'#2b1d14'],['pr_icu3',18.7,'#5a3a2a']]){const b=bedSpot(cx,3.6,7);
 N(id,{still:1,draw:headOnPillow(hair,b.ox,b.oy),at:()=>['hosp1',b.tx,b.ty,'down'],talk:async()=>say(`(The patient is asleep. Intensive care visits are short and quiet.)`,`(Patient)`)})}
