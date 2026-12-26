/* src/world/mosque3.js
   The mosque prayer hall from the creator's painting (assets/art/mosque3.png, 16×12 squares):
   the mihrab and minbar on the qibla wall, two rows of pillars, the bookshelf and Qur'an stand on the
   left, the wudu taps behind the low wall at the bottom left, the door and shoe rack at the bottom.
   Old mosque squares (14×10) are converted by MQ(): one column to the right, two rows down, and the
   prayer rows skip the pillar columns. (All files share one scope and load in the order of src/manifest.json.) */
ARTP.then(()=>loadImg('mosque3','art/mosque3.png')).then(()=>{const m=MAPS.mosque;if(m){m.pre=null;m.objs=null}});
{const m=gridMap('mosque',[
'################',
'################',
'################',
'#######hh#######',
'#LLM#....jj#...#',
'#...#......#...#',
'#...#......#...#',
'#..............#',
'#uuu...........#',
'####...xx......#',
'####...####....#',
'################'],{name:'Masjid an-Nour',outdoor:false,out:'w',base:'w',paint:{img:'mosque3',sx:0,sy:0}});
 m.extra=[];warp(m,7,9,'village',20,8,'down');warp(m,8,9,'village',20,8,'down')}
const MQ_TABLE={'6,8':[7,8],'7,8':[8,8],'2,7':[4,8],'12,7':[13,9],'7,7':[9,8],'3,4':[1,5],'2,3':[2,5],'6,9':[7,8],'7,9':[8,8]};
const MQ_X=[1,1,2,3,5,6,7,8,9,10,12,13,14,14];
function MQ(x,y){const k=x+','+y;if(MQ_TABLE[k])return MQ_TABLE[k].slice();
 const ny=Math.max(4,Math.min(9,y+2));let nx=ny===8?Math.max(4,x+1):MQ_X[Math.max(0,Math.min(13,x))];
 const open=(a,b)=>{const r=MAPS.mosque.t[b];return !!r&&WALK.has(r[a])};
 if(open(nx,ny))return [nx,ny];
 for(let r=1;r<5;r++)for(const [dx,dy] of [[r,0],[-r,0],[0,r],[0,-r],[r,r],[-r,r],[r,-r],[-r,-r]])if(open(nx+dx,ny+dy))return [nx+dx,ny+dy];
 return [nx,ny]}
