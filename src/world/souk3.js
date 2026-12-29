/* src/world/souk3.js
   The souk from the creator's painting (assets/art/souk3.png, 36×27 squares): three stalls on the
   north side of the lane (spices, the butcher, carpets), five stalls and the msemen cart on the south
   side, Abololy's street gym behind its low walls, the ambulance and the hospital with its glass door.
   Exits: the north path to the village's west road, the east road to the Quarter.
   The painted stalls replace the old stall pictures: the stall objects stay as talk spots.
   Old souk squares (30×16) go through SK(). (All files share one scope and load in the order of src/manifest.json.) */
ARTP.then(()=>loadImg('souk3','art/souk3.png')).then(()=>{const m=MAPS.souk;if(m){m.pre=null;m.objs=null}});
{const m=gridMap('souk',[
'##########..########################',
'#######.......##......####.#####.###',
'#######.....###................##.##',
'#########...##.....############.#.##',
'#######............####.......#.#.##',
'######.............####.......#..###',
'#####...............######.##.#..###',
'####................##..##.##.####.#',
'####.........####.###...##.##.####.#',
'####.........#................####.#',
'#####........#............##########',
'######......P#............##########',
'######.....#############..##########',
'#####......#############..#########.',
'#............###########..#####D###.',
'#..........................P........',
'####.....................##....#####',
'##############.##.##...####........#',
'##############.##.##...####....###.#',
'##.#.#########.##.##...####....#####',
'#..#.###.......##..............#####',
'####.####.#######..............#####',
'####.#####......................#.##',
'####...........................#####',
'######..........#.......####....#.##',
'###################.....####....#.##',
'####################################'],{name:'Souk & Hospital',outdoor:true,out:'T',paint:{img:'souk3',sx:0,sy:0}});
 m.extra=[];m.signs={'12,11':`SOUK AL-HAD — the weekly market, every Sunday: vegetables, fruit, meat, poultry, spices and bread.`,'27,15':`HOSPITAL — Emergency open day and night. Visiting the sick: every afternoon.`};
 for(const [x,y] of [[12,11],[27,15]])m.extra.push({sp:'sign',x:x*16+8,y:y*16+15,w:13.5,h:16.5});
 warp(m,10,0,'village',-1,-14,'right');warp(m,11,0,'village',-1,-15,'right');
 for(const y of [13,14,15])warp(m,35,y,'quarter',1,y<15?9:10,'right');
 warp(m,31,14,'hosp0',31,15,'up');
 /* the courtyard behind the south stalls is open (Dec 29): the gaps between the stalls, the open ground in front of
    the baskets and the two gaps in the low wall at the bottom */
 for(const [x,y] of [[9,17],[9,18],[9,19],[14,17],[14,18],[14,19],[8,19],[6,20],[7,20],[8,20],[9,20],[10,20],[12,20],[13,20],[14,20],[15,20],[16,20],[14,21],[9,22]])m.t[y][x]='.';
 /* the awnings of the south stalls are drawn in front of anyone standing just north of them (row 16), who is
    behind the stall: before, people there looked as if they stood on the roof */
 m.awn=[[6.3,8.75],[9.55,11.7],[11.75,13.95],[14.55,16.8],[17.75,19.7]]}
ARTP.then(()=>IMG.souk3?0:loadImg('souk3','art/souk3.png')).then(()=>{const im=IMG.souk3,m=MAPS.souk;if(!im||!m)return;
 const y0=16.3,y1=17.45;
 m.awn.forEach(([a,b],i)=>{const c=mkc(Math.round((b-a)*32),Math.round((y1-y0)*32));c.getContext('2d').drawImage(im,a*32,y0*32,c.width,c.height,0,0,c.width,c.height);SP['soukAwn'+i]=c;
  m.extra.push({sp:'soukAwn'+i,x:(a+b)/2*16,y:y1*16,w:c.width/2,h:c.height/2})});m.objs=null});
const SK_TABLE={'28,7':[34,15],'28,8':[33,15],'27,7':[33,15],'7,6':[31,15],'7,5':[31,15],'23,3':[26,7],'21,4':[24,9],'20,2':[26,6],'11,8':[10,20]};   /* 11,8: Dad buying fruit */
function SK(x,y){const k=x+','+y;if(SK_TABLE[k])return SK_TABLE[k].slice();
 const ny=y<=5?8+y:y<=8?[15,15,16][y-6]:Math.min(21,16+(y-8));let nx=Math.max(4,Math.min(33,x+4));
 const open=(a,b)=>{const r=MAPS.souk.t[b];return !!r&&WALK.has(r[a])};
 if(open(nx,ny))return [nx,ny];
 for(let r=1;r<8;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))===r&&open(nx+dx,ny+dy))return [nx+dx,ny+dy];
 return [nx,ny]}
/* stall talk spots (invisible: the stalls are painted) and the sellers in front of their stalls */
{const SPOT={veg:[[7,17,'up'],[7,19,'down']],fruit:[[10,17,'up'],[10,19,'down']],bread:[[18,17,'up'],[19,19,'down']],
  spice:[[13,14,'down'],[15,14,'down']],meat:[[17,14,'down'],[19,14,'down']],poultry:[[12,17,'up'],[13,19,'down']],veg2:[[15,17,'up'],[15,20,'left']]};
 SOUK.stalls.forEach((s,i)=>{const sp=SPOT[s.who];if(!sp)return;const st=NPCDEFS.find(n=>n.id==='stall'+i),se=NPCDEFS.find(n=>n.id==='seller_'+s.who);
  if(st){st.at=()=>['souk',...sp[0]];st.draw=()=>{};st.nv=1}
  if(se){se.at=()=>stallIsOpen(s)?['souk',...sp[1]]:null;se.nv=1}});
 const set1=(id,at,hide)=>{const d=NPCDEFS.find(n=>n.id===id);if(!d)return;d.at=at;if(hide)d.draw=()=>{};d.nv=1};
 set1('stall_rugs',()=>['souk',21,14,'down'],1);set1('seller_rugs',()=>['souk',22,14,'down']);
 set1('stall_cart',()=>['souk',23,18,'right'],1);set1('seller_cart',()=>['souk',24,19,'down']);
 set1('gymrack',()=>['souk',27,6,'down'],1);
 set1('qassim',()=>{if(G.ch<2)return null;if(G.f.qasFajr&&G.map==='mosque'&&mosqueTime()==='fajr')return['mosque',9,8,'up'];return['souk',26,7,'down']})}
