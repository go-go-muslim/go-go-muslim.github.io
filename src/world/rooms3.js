/* src/world/rooms3.js
   Four interiors redone with the creator's art (Dec 28): Mr. Joseph's house (blue-grey walls, wooden floor, the big
   window the football broke, a small kitchen), Adam's house (green walls, three rooms), Ammi Driss's house (white walls,
   zellige) and the classroom of Nour School. The rooms are the creator's empty paintings (assets/art/room-*.png);
   the furniture is the creator's sheet (assets/art/rooms3-furniture.png, cut by tools/cut-rooms.py), placed piece by
   piece so Hamza walks behind it. People sit on it with their sitting poses. Old room squares go through REMAP.
   (All files share one scope and load in the order of src/manifest.json.) */
const R3_J=[
'#####################',
'#####################',
'#####################',
'#####################',
'#######.............#',
'##....#.............#',
'##..................#',
'##....#.............#',
'#######.............#',
'#######.............#',
'##########x##########',
'#####################'];
const R3_A=[
'#####################',
'#####################',
'#####################',
'#####################',
'##.....##....#......#',
'##.....##....#......#',
'##..................#',
'##...........#......#',
'##...........#......#',
'##..................#',
'##########x##########',
'#####################'];
const R3_S=[
'#####################',
'#####################',
'#####################',
'#####################',
'##..................#',
'##..................#',
'##..................#',
'##..................#',
'##..................#',
'##..................#',
'##########x##########',
'#####################'];
const R3_D=[
'##################',
'##################',
'##################',
'##################',
'##################',
'####..........####',
'####..........####',
'###............###',
'###............###',
'###.............##',
'##..............##',
'##..............##',
'########xx########',
'##################'];
ARTP.then(()=>Promise.all(['joseph','adam','driss','school'].map(n=>loadImg('room3'+n,'art/room-'+n+'.png')).concat([loadImg('rooms3f','art/rooms3-furniture.png')]))).then(()=>{const im=IMG.rooms3f;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(ROOMS3DATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);SP['r3_'+k]=c}
 for(const n of ['joseph','adam','driss','school']){const m=MAPS[n];if(m){m.pre=null;m.objs=null}}});
function room3(id,rows,name){const m=gridMap(id,rows,{name,outdoor:false,out:'#',paint:{img:'room3'+id,sx:0,sy:0}});m.extra=[];m.signs={};
 m.F=(k,x,y,block,o)=>{m.extra.push(Object.assign({sp:'r3_'+k,x:x*16,y:y*16,w:ROOMS3DATA[k][2]/2,h:ROOMS3DATA[k][3]/2},o||{}));for(const [bx,by] of block||[])m.t[by][bx]='#'};return m}
const FLAT={z:-999};
/* ---------- Mr. Joseph's house ---------- */
{const m=room3('joseph',R3_J,"Mr. Joseph's house");
 m.F('painting',7.6,3.0,[],FLAT);m.F('piano',8.6,5.0,[[8,4],[9,4]]);m.F('bookshelf',14.6,5.0,[[14,4],[15,4]]);
 m.F('armF',12.5,7.0,[],{z:6*16+6});m.F('lamp',13.5,7.0,[[13,6]]);m.F('armR',10.5,7.0,[[10,6]]);m.F('desk',17.9,9.0,[[17,8],[18,8]]);
 warp(m,10,10,'village',1,12,'down')}
/* ---------- Adam's house ---------- */
{const m=room3('adam',R3_A,"Adam's house");
 m.F('rugB',4.6,7.6,[],FLAT);m.F('sofaT',4.6,5.0,[[3,4],[6,4]],{z:4*16+6});m.F('tv',10.8,5.0,[[10,4],[11,4]]);m.F('plantS',12.6,5.0,[[12,4]]);
 m.F('photos',16.5,5.0,[[16,4]]);m.F('plantB',19.2,5.0,[[19,4]]);m.F('dining',16.5,8.2,[[15,6],[16,6],[17,6],[15,7],[16,7],[17,7]]);
 warp(m,10,10,'quarter',11,7,'down')}
/* ---------- the house of Ammi Driss ---------- */
{const m=room3('driss',R3_D,'House of Ammi Driss');
 m.F('sheepskin',10,9.8,[],FLAT);m.F('sedari',5.9,7.2,[[4,5],[5,5],[7,5],[4,6]],{z:5*16+6});m.F('teaTable',6.6,8.4,[[6,7],[7,7]]);
 m.F('radio',12.5,6.0,[[12,5]]);m.F('chest',13.6,9.0,[[13,8],[14,8]]);
 for(const x of [8,9])warp(m,x,12,'quarter',24,7,'down')}
/* ---------- the classroom ---------- */
{const m=room3('school',R3_S,'Nour School');
 m.F('whiteboard',10.75,3.65,[],FLAT);m.F('mapPoster',15.2,3.3,[],FLAT);m.F('bags',2.2,6.4,[],FLAT);
 m.F('tdesk',16.8,5.9,[[16,4],[17,4],[16,5],[17,5]]);m.F('shelfS',18.9,5.0,[[18,4],[19,4]]);m.F('globe',19.5,7.0,[[19,6]]);m.F('bin',19.5,10.0,[[19,9]]);
 const TAKEN=new Set(['4,7','6,7','8,7','13,7','15,7','4,9','8,9','13,9','17,9']);   /* pupils' seats (features/school-day.js) */
 for(const y of [7,9])for(const x of [4,6,8,13,15,17])m.F('pdesk',x+.5,y+1,TAKEN.has(x+','+y)?[]:[[x,y]],{z:y*16+4});
 warp(m,10,10,'quarter',4,7,'down');
 SCH.bx=10.75*16;SCH.by=2.5*16;SCH.bw=56}
/* old room squares → the new rooms (people's places and the doorways) */
{const T={joseph:{'4,2':[12,6]},adam:{'5,6':[9,7],'6,2':[4,4],'8,5':[5,4]},driss:{'1,5':[6,5]},
  school:{'5,3':[11,5],'1,5':[4,7],'2,5':[6,7],'7,5':[13,7],'8,5':[15,7],'1,7':[8,7]}};
 const IN={joseph:[10,9],adam:[10,9],driss:[8,11],school:[10,9]};
 for(const id in T)REMAP[id]=(x,y)=>(T[id][x+','+y]||IN[id]).slice()}
/* they sit on the creator's furniture */
for(const [id,map] of [['joseph','joseph'],['adamDad','adam'],['adamMom','adam'],['fatima','driss']]){const d=NPCDEFS.find(n=>n.id===id);if(!d)continue;
 const s0=d.sit;d.sit=()=>G.map===map?'down':(typeof s0==='function'?s0():s0)}
