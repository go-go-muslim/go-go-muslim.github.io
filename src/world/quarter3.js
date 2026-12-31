/* src/world/quarter3.js
   Nour Quarter from the creator's painting (assets/art/quarter3.png, 37×21 squares): the cobbled street from the
   village centre (north), the main street with the road to the souk (west), Nour School with its walled courtyard
   and gate, Adam's green house, Ammi Driss's brown house, the walled musalla for the two Eids with its arched gate
   and its mihrab, the field of tall grass in the south-west, and the quiet corner by the musalla wall where Tariq
   bullies little Zayd. Old quarter squares go through QT3. (All files share one scope and load in the order of src/manifest.json.) */
ARTP.then(()=>loadImg('quarter3','art/quarter3.png')).then(()=>{const m=MAPS.quarter;if(m){m.pre=null;m.objs=null}});
{const m=gridMap('quarter',[
'#####################################',
'######################...############',
'######################...........####',
'######################...#######..###',
'######################...#######..###',
'#######################..#######..###',
'#######################..#######..###',
'#######..D..###########..############',
'#####.........####D####..###D########',
'########..#####......P........###...#',
'#.P#####..#####.....................#',
'....................................#',
'...##..............######P.##########',
'#..##............####............####',
'####.......##########............####',
'#######,,,,##########............####',
'#######,,,,,,,#######............####',
'#######,,,,,,,#######....###.....####',
'#######,,,,##########################',
'#####,,,,,,##########################',
'#####################################'],{name:'Nour Quarter',outdoor:true,enc:true,out:'T',paint:{img:'quarter3',sx:0,sy:0}});
 m.extra=[];for(const [k,x,y] of [['signR',2.5,11],['signL',21.5,10]])m.extra.push({sp:'hl_'+k,x:x*16,y:y*16,w:HILL3DATA[k][2]/2,h:HILL3DATA[k][3]/2});
 m.signs={'2,10':'NOUR SCHOOL — "Read! In the name of your Lord who created." (96:1)','25,12':'MUSALLA — open-air prayer ground for the two Eids.','21,9':'NORTH → back to the village centre.'};
 for(const x of [22,23,24])warp(m,x,1,'village',-(x-2),-25,'up');
 for(const y of [11,12])warp(m,0,y,'souk',-34,-(y+2),'left');
 warp(m,9,7,'school',4,7,'up');warp(m,18,8,'adam',5,7,'up','adamDoor');warp(m,28,8,'driss',4,7,'up')}
const QT3_T={'19,0':[23,2],'20,0':[24,2],'19,1':[23,2],'20,1':[24,2],'19,2':[23,3],'20,2':[24,3],'0,9':[1,11],'0,10':[1,12],'1,9':[1,11],'1,10':[1,12],
 '4,7':[9,8],'11,7':[18,9],'24,7':[28,9],'6,8':[7,11],'12,8':[17,9],'15,10':[15,12],'16,10':[16,12],'20,13':[26,16]};
function QT3(x,y){const t=QT3_T[x+','+y];if(t)return t.slice();const m=MAPS.quarter,open=(a,b)=>!!m.t[b]&&WALK.has(m.t[b][a])&&m.t[b][a]!==',';
 const nx=Math.max(1,Math.min(35,Math.round(x*36/27))),ny=Math.max(1,Math.min(19,Math.round(y*20/17)));
 if(open(nx,ny))return [nx,ny];for(let r=1;r<10;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))===r&&open(nx+dx,ny+dy))return [nx+dx,ny+dy];return [nx,ny]}
