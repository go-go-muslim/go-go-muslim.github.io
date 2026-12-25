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
for(const [id,H] of Object.entries(HOSP)){const m=mk(id,H.w,H.h,'#',{name:H.name,enc:false,outdoor:false});
 m.t=gridFrom(H.w,H.h,H.open,H.block);m.paint={img:H.img,sx:0,sy:0};m.signs={};
 for(const wp of H.warps){const [to,tx,ty,dir]=wp.slice(-4);for(const p of wp.slice(0,-4)){m.t[p[1]][p[0]]='.';warp(m,p[0],p[1],to,tx,ty,dir)}}}
delete MAPS.hosp2;
MAPS.souk.warps=MAPS.souk.warps.filter(w=>w.to!=='hosp0');warp(MAPS.souk,7,5,'hosp0',41,21,'up');
{const r=REGIONS.find(x=>x[0]==='Souk & Hospital');if(r)r[1]=['souk','hosp0','hosp1']}
/* the painted floors, enlarged once with smoothing */
ARTP.then(()=>Promise.all(Object.values(HOSP).map(H=>loadImg(H.img+'_src',H.src).then(()=>{const s=IMG[H.img+'_src'];if(!s)return;
 const c=mkc(H.w*32,H.h*32),x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(s,0,0,H.w*32,H.h*32);IMG[H.img]=c}))));

/* ---------- the staff and patients' pictures (looks 200–211, side frames, special poses) ---------- */
ARTP.then(()=>loadImg('staff','art/staff.png')).then(()=>{const im=IMG.staff;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(STAFFDATA.rects)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);SP[k]=c}
 for(const [k,m] of Object.entries(STAFFDATA.legs))ARTM.legs[k]=m});
const STL=f=>({f,sf:(STAFFDATA.side[f]||[])});
/* a special sprite standing on its tile (feet at the bottom of the tile), optionally scaled */
function spDraw(key,s=1,ox=0,oy=0,flip){return (x,y)=>{const c=SP[key];if(!c)return;const w=c.width/2*s,h=c.height/2*s;
 g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(x+8+ox,y+15+oy,w*.4,2,0,0,7);g.fill();
 if(flip){g.save();g.translate(x+8+ox,0);g.scale(-1,1);g.drawImage(c,-w/2,y+15.5-h+oy,w,h);g.restore()}else g.drawImage(c,x+8+ox-w/2,y+15.5-h+oy,w,h)}}
/* a patient lying in a ward bed (head on the pillow at the top): the picture turned upright */
function bedDraw(key,s=1.6,ox=0,oy=0){return (x,y)=>{const c=SP[key];if(!c)return;const w=c.width/2*s,h=c.height/2*s;
 g.save();g.translate(x+8+ox,y+oy);g.rotate(Math.PI/2);g.drawImage(c,0,-h/2,w,h);g.restore()}}

/* ---------- the story's people, moved into the new floors ---------- */
{const def=id=>NPCDEFS.find(n=>n.id===id);
 const d=def('doctor');if(d){d.look=STL(201);d.at=()=>G.f.docHere?['village',16,14,'left']:['hosp0',10,14,'down']}
 const n=def('nurse');if(n)n.at=()=>['hosp0',29,9,'left'];
 /* the four patients in the ground-floor wards (talk from the tile at the foot of the bed) */
 const BEDS={patient1:[52,7,'lieMan',-16,-58],patient2:[58,7,'lieMan2',2,-58],patient3:[58,17,'lieWoman',2,13],patient4:[52,17,'lieKid',-14,13]};
 for(const [id,[x,y,key,ox,oy]] of Object.entries(BEDS)){const p=def(id);if(p){p.at=()=>['hosp0',x,y,'down'];p.draw=bedDraw(key,1.6,ox,oy)}}
 const de=def('drissER');if(de){de.at=()=>G.f.drissInER?['hosp0',6,15,'down']:null;de.draw=(x,y)=>{const c=SP.lieDriss;if(!c)return;const w=c.width/2*1.25,h=c.height/2*1.25;g.drawImage(c,x-10,y+2,w,h)}}
 const fe=def('fatimaER');if(fe)fe.at=()=>G.f.drissInER?['hosp0',9,16,'left']:null}
/* paramedics with their stretcher, in the village while Ammi Driss is helped */
N('paramedics',{still:1,draw:spDraw('stretcher',1,8),at:()=>G.f.docHere?['village',18,14,'left']:null,talk:async()=>say(`Careful — one, two, three... lift!`,`Paramedic`)});

/* ---------- people at work in the hospital ---------- */
const STAFF=[
 ['st_nurseT',STL(200),'hosp0',50,12,`Nurse Asmae`,[`The visiting hours are in the afternoon. Speak softly, please!`,`"Allah has not sent down a disease without sending down a cure for it." (al-Bukhari 5678)`]],
 ['st_nurseB',STL(202),'hosp0',63,8,`Nurse Hind`,[`I check the patients' medicine every four hours, day and night.`,`Wash your hands before and after a visit — it protects everyone.`]],
 ['st_mnurse',STL(204),'hosp0',20,12,`Nurse Yahya`,[`I carry the patients from the ambulance to the emergency room. Make way!`,`Nursing is hard work, but helping people is the best reward.`]],
 ['st_doc2',STL(203),'hosp0',66,12,`Dr. Karimi`,[`I'm on my round: I see every patient in this ward each morning.`,`Sleep, water and walking — the best medicines are free!`]],
 ['st_docF',STL(205),'hosp1',45,11,`Dr. Nadia`,[`Upstairs we have the scanner, the X-rays, the laboratory and intensive care.`,`In intensive care, visits are short and quiet. The patients need rest.`]],
 ['st_para',STL(209),'hosp0',6,8,`Paramedic`,[`The ambulance is ready day and night. Number 15 in Morocco!`,`In an emergency: stay calm, call for help, and don't move an injured person.`]],
 ['pat_gown',STL(208),'hosp1',30,12,`Si Abdellah`,[`I'm walking a little every day — the doctor says it helps me heal.`,`Alhamdulillah, I'm going home on Friday!`]],
 ['pat_boy',STL(211),'hosp0',30,15,`Little Bilal`,[`I broke my arm falling from a tree... I won't climb so high again!`,`The nurse gave me a sticker for being brave.`]]];
for(const [id,look,map,x,y,name,lines] of STAFF)N(id,{look,wander:1,at:()=>[map,x,y,'down'],talk:async()=>say(pick(lines),name)});
const PROPS=[
 ['pr_ivMan','hosp0',53,13,spDraw('ivMan'),`Si Moussa`,`I walk with my drip — it goes everywhere with me!`],
 ['pr_wheel','hosp0',34,13,spDraw('wheelWoman',1,0,0,true),`Lalla Khadouj`,`My grandson pushes my wheelchair when he visits. May Allah bless him.`],
 ['pr_ivWoman','hosp0',53,16,spDraw('ivWoman'),`Lalla Rkia`,`Make du'a for me, my child. Your du'a means so much to me.`],
 ['pr_push','hosp1',24,12,spDraw('pushBed',1,6),`Nurse Yassir`,`Taking this stretcher to the X-ray room. Excuse me!`],
 ['pr_clip','hosp1',13,14,spDraw('clipDoc'),`Dr. Mansour`,`Intensive care: we watch every heartbeat on these screens.`],
 ['pr_desk','hosp1',62,5,spDraw('deskDoc',1,8),`Dr. Leila`,`Come in! I'm writing the reports for today's patients.`],
 ['pr_icu1','hosp1',4,7,bedDraw('lieMan2',1.6,-3,-58),`(Patient)`,`(The patient is asleep. Intensive care visits are short and quiet.)`],
 ['pr_icu2','hosp1',11,7,bedDraw('lieWoman',1.6,0,-58),`(Patient)`,`(The patient is asleep. Intensive care visits are short and quiet.)`],
 ['pr_icu3','hosp1',18,7,bedDraw('lieMan',1.6,3,-58),`(Patient)`,`(The patient is asleep. Intensive care visits are short and quiet.)`]];
for(const [id,map,x,y,draw,name,line] of PROPS)N(id,{still:1,draw,at:()=>[map,x,y,'down'],talk:async()=>say(line,name)});

/* side-walking frames for any look that has them (L.sf: sprite keys facing right) */
{const _ci=charImg;charImg=function(L,dir,moving,phase,sit){
 if(L&&L.sf&&L.sf.length&&!sit&&(dir==='left'||dir==='right')&&SP[L.sf[0]]){const k=moving?Math.floor(frameOf(moving,phase)*L.sf.length/8)%L.sf.length:0,c=SP[L.sf[k]];return dir==='left'?mirror(c):c}
 return _ci(L,dir,moving,phase,sit)}}
