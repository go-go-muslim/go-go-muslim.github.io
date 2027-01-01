/* src/world/village3.js
   The village from the creator's painted map (assets/art/village3.png, 1152×864 = 36×27 squares of
   32 px): Hamza's red house and Mr. Joseph's blue house at the bottom left, the mosque at the top
   right, the well and the fountain on the tiled plaza. The walk/block grid was drawn square by square
   over the painting. Exits: north to Lookout Hill, east to the Fields Road, south to the Quarter, west to the souk.
   A warp target with negative squares is already in the new squares (used between redrawn maps).
   Older code still speaks in the old village's squares, so every village position goes through VM():
   an explicit table for each known spot, otherwise the nearest landmark, then the nearest open square.
   (All files share one scope and load in the order of src/manifest.json.) */
ARTP.then(()=>loadImg('village3','art/village3.png')).then(()=>{const m=MAPS.village;if(m){m.pre=null;m.objs=null}});
{const m=gridMap('village',[
'#################...#####..#########',
'#######.......##......###..#####.###',
'#######.....###.P..........##.###.##',
'############.......############.#.##',
'########...........############.#.##',
'######.######......############..###',
'#####..######.......###########..###',
'####...######........#############.#',
'####...#########..###..###########.#',
'####...##D######...##..###G#######.#',
'#####..##.####.UU...#......#########',
'#####.......##.UU...#.....#..##..###',
'#########..###.UU#.........#.##...##',
'#####.###..###......................',
'#..................SSSS.............',
'#..................SSSS.............',
'####........###bb..............#####',
'#####.############........#..,,,,,,#',
'#####.#############.......#....###,#',
'##.#,.#############.....bb#....#####',
'#..#,.#############....##.....,#####',
'####,.##DD####D###..............####',
'####,.......#...##.............##.##',
'####,,..................#.#,...#####',
'######,,................####,...#.##',
'###################.....####....#.##',
'###################.....############'],{name:'Nour Village',outdoor:true,out:'T',paint:{img:'village3',sx:0,sy:0}});
 m.extra=[];m.signs={'16,2':'NORTH → Lookout Hill. Best place to watch the sky.','31,12':'EAST → Fields Road: Yassine\'s flock and Ilyas\'s cornfield.','23,24':'SOUTH → the Quarter: Nour School, Adam\'s and Ammi Driss\'s houses, the musalla and the souk.'};
 for(const [x,y] of [[16,2],[31,12],[23,24]])m.extra.push({sp:'sign',x:x*16+8,y:y*16+15,w:13.5,h:16.5});
 for(const x of [17,18,19])warp(m,x,0,'hill',x<19?6:7,10,'up');
 for(const x of [25,26])warp(m,x,0,'hill',7,10,'up');
 for(const y of [13,14,15])warp(m,35,y,'fields',1,y<15?6:7,'right');
 for(const x of [20,21,22])warp(m,x,26,'quarter',x<21?19:20,1,'down');
 m.t[14][0]='.';m.t[15][0]='.';warp(m,0,14,'souk',-10,-1,'down');warp(m,0,15,'souk',-11,-1,'down');
 warp(m,8,21,'home',4,7,'up');warp(m,9,21,'home',5,7,'up');warp(m,14,21,'joseph',4,7,'up');warp(m,26,9,'mosque',6,8,'up');
}
/* where Mr. Joseph's window is (logical pixels), for the ball and the broken glass */
const WIN_X=204,WIN_Y=331;
LEAVES.trees.village=[[300,345,55,95],[495,540,115,155],[500,550,285,325]];
/* ---------- old village squares → new ones ---------- */
const VM_TABLE={
 '5,7':[9,22],'5,8':[9,22],'4,7':[8,22],'2,12':[14,22],'1,12':[14,22],'20,8':[26,10],'20,6':[26,10],
 '10,1':[18,1],'11,1':[19,1],'13,1':[18,1],'14,1':[19,1],'24,10':[34,14],'24,11':[34,15],'26,14':[34,14],'26,15':[34,15],
 '19,16':[20,25],'20,16':[21,25],
 '14,10':[17,11],'8,7':[5,22],'8,14':[6,23],'11,15':[30,17],'13,14':[19,17],'8,12':[10,15],'21,12':[27,13],
 '6,13':[12,23],'1,11':[14,21],'15,12':[24,19],'15,13':[24,17],'14,13':[23,17],'14,14':[23,18],'16,14':[25,17],
 '15,14':[24,18],'17,13':[28,12],'14,9':[18,12],'9,7':[11,22],'7,7':[7,22],'11,12':[17,15],'14,11':[23,13],
 '9,8':[10,13],'16,8':[18,11],'16,14':[25,17],'9,14':[10,15],'5,14':[3,15],'12,15':[14,15],'20,14':[27,14]};
const VM_LAND=[[[5,7],[9,22]],[[2,12],[14,22]],[[20,8],[26,10]],[[10,1],[18,1]],[[24,10],[34,14]],[[19,16],[21,25]],[[15,12],[24,18]],[[13,10],[18,14]]];
function vOpen(x,y){const m=MAPS.village,r=m.t[y];return !!r&&WALK.has(r[x])}
function VM(x,y){const k=x+','+y;if(VM_TABLE[k])return VM_TABLE[k].slice();
 let best=null,bd=1e9;for(const [o,n] of VM_LAND){const d=(o[0]-x)**2+(o[1]-y)**2;if(d<bd){bd=d;best=[o,n]}}
 let nx=Math.max(1,Math.min(34,best[1][0]+x-best[0][0])),ny=Math.max(1,Math.min(25,best[1][1]+y-best[0][1]));
 if(vOpen(nx,ny))return [nx,ny];
 for(let r=1;r<8;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))===r&&vOpen(nx+dx,ny+dy))return [nx+dx,ny+dy];
 return [nx,ny]}
/* loadMap: the old code's village squares are converted; a save made with this village is not */
let LM_RAW=0;
/* every redrawn map converts the old code's squares to its own */
const REMAP={village:VM};if(typeof MQ==='function')REMAP.mosque=MQ;if(typeof SK==='function')REMAP.souk=SK;if(typeof HM3==='function')REMAP.home=HM3;if(typeof HQ0==='function'){REMAP.hosp0=HQ0;REMAP.hosp1=HQ1}if(typeof HL3==='function')REMAP.hill=HL3;if(typeof FD3==='function')REMAP.fields=FD3;if(typeof SH3==='function')REMAP.shrine=SH3;if(typeof QT3==='function')REMAP.quarter=QT3;
/* the old bedroom and kitchen maps are rooms of the one house now */
const ALIAS=typeof BR3==='function'?{bedroom:['home',BR3],kitchen:['home',KT3]}:{};const HOMEIDS=new Set(['home','bedroom','kitchen']);
{const _lm=loadMap;loadMap=function(id,x,y,dir){let raw=LM_RAW;LM_RAW=0;if(raw&&HOMEIDS.has(id)&&!(G&&G.f&&G.f.v4))raw=0;
 if(x!=null&&x<0){x=-x;y=-y}else if(ALIAS[id]){const [to,f]=ALIAS[id];if(!raw&&x!=null)[x,y]=f(x,y);id=to}else if(REMAP[id]&&!raw&&x!=null){[x,y]=REMAP[id](x,y)}
 const r=_lm(id,x,y,dir);if(G&&G.f){G.f.v3=1;G.f.v4=1}return r}}
/* NPCs: positions on a redrawn map go through its converter, except those already written for this village (nv) */
for(const d of NPCDEFS){if(d.nv)continue;const at0=d.at;d.at=function(){const a=at0.apply(this,arguments);if(!a||d.nv)return a;if(ALIAS[a[0]]){const [to,f]=ALIAS[a[0]],[x,y]=f(a[1],a[2]);return [to,x,y,...a.slice(3)]}if(REMAP[a[0]]){const [x,y]=REMAP[a[0]](a[1],a[2]);return [a[0],x,y,...a.slice(3)]}return a}}
/* the two village walkers follow routes written in new squares */
for(const id of ['walkerA','walkerB']){const d=NPCDEFS.find(n=>n.id===id);if(!d)continue;for(let i=0;i<d.route.length;i++)d.route[i]=VM(d.route[i][0],d.route[i][1]);d.nv=1}
