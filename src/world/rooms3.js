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
'#######.##....##....#',
'##....#.............#',
'##........#..#......#',
'##....#.............#',
'#######..........##.#',
'#######.............#',
'##########x##########',
'#####################'];
const R3_A=[
'#####################',
'#####################',
'#####################',
'#####################',
'##.#..###.####..#..##',
'##.....##....#......#',
'##.............###..#',
'##...........#.###..#',
'##...........#......#',
'##..................#',
'##########x##########',
'#####################'];
const R3_S=[
'#####################',
'#####################',
'#####################',
'#####################',
'##..............#####',
'##..............##..#',
'##.................##',
'##...............#..#',
'##..................#',
'##....#........#...##',
'##########x##########',
'#####################'];
const R3_D=[
'##################',
'##################',
'##################',
'##################',
'##################',
'######.#....#.####',
'#####.........####',
'###...##.......###',
'###..........#####',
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
{const m=room3('joseph',R3_J,"Mr. Joseph's house"); /* furniture: src/world/furniture-layout.js */
 warp(m,10,10,'village',1,12,'down')}
/* ---------- Adam's house ---------- */
{const m=room3('adam',R3_A,"Adam's house"); /* furniture: src/world/furniture-layout.js */
 warp(m,10,10,'quarter',11,7,'down')}
/* ---------- the house of Ammi Driss ---------- */
{const m=room3('driss',R3_D,'House of Ammi Driss'); /* furniture: src/world/furniture-layout.js */
 for(const x of [8,9])warp(m,x,12,'quarter',24,7,'down')}
/* ---------- the classroom ---------- */
{const m=room3('school',R3_S,'Nour School'); /* furniture: src/world/furniture-layout.js */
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
