/* src/graphics/painted-maps.js
   Painted maps (village, rooms) and their collision grids.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- PAINTED MAPS ---------- */
function gridMap(id,rows,o){const m=MAPS[id]||{};const t=rows.map(r=>r.split(''));Object.assign(m,{id,w:t[0].length,h:t.length,t,warps:[],signs:{},out:'0',outdoor:false},o||{});m.warps=[];m.signs=m.signs||{};MAPS[id]=m;return m}
{const m=gridMap('village',[
'########....##############',
'#######~~~...#############',
'########~~~.~~~~~~~#######',
'##########...#############',
'.##########..#############',
'...########.P.############',
'##.##D####...#############',
'##.##..........#####G#####',
'.####.....#....#......####',
'.#######....SS...###.#####',
'.#######....SS...###..##..',
'.D######..#...........UU..',
'#.........#b...b..###.UU.P',
'#####.....#.....#.###....#',
'#.###....................#',
'....####.##...#.##...P####',
'.##.####.###..#.###...####',
'###################..#####'],{name:'Nour Village',outdoor:true,out:'T',paint:{img:'village',sx:0,sy:0}});
 m.signs={'12,5':'NORTH → Lookout Hill, across the bridge. Best place to watch the sky.','25,12':'EAST → Fields Road: Yassine\'s flock and Ilyas\'s cornfield.','21,15':'SOUTH → the Quarter: Nour School, Adam\'s and Ammi Driss\'s houses, and the musalla.'};
 m.extra=[];
 for(const [x,y] of [[12,5],[25,12],[21,15]])m.extra.push({sp:'sign',x:x*16+8,y:y*16+15,w:13.5,h:16.5});
 warp(m,9,0,'hill',6,10,'up');warp(m,10,0,'hill',6,10,'up');warp(m,11,0,'hill',7,10,'up');
 warp(m,25,10,'fields',1,6,'right');warp(m,25,11,'fields',1,7,'right');
 warp(m,19,17,'quarter',19,1,'down');warp(m,20,17,'quarter',20,1,'down');
 warp(m,5,6,'home',4,7,'up');warp(m,1,11,'joseph',4,7,'up');warp(m,20,7,'mosque',6,8,'up');
}
function roomMap(id,cell,rows,exits,to,tx,ty,o){const [sx,sy]=ARTM.rooms[cell];const m=gridMap(id,rows,Object.assign({paint:{img:'rooms',sx,sy}},o||{}));for(const x of exits)warp(m,x,8,to,tx,ty,'down');return m}
roomMap('home','home',['###########','#nnnnD#####','#nnnn.#####','#.......###','##ttt#....#','##ttt#....#','#.........#','#.........#','####xx#####'],[4,5],'village',5,7,{name:"Hamza's home"});
warp(MAPS.home,5,1,'bedroom',4,7,'up');
roomMap('bedroom','bed',['###########','###########','#eee.##.###','#eee.##.###','#eee......#','#eee......#','#.........#','#.........#','####xx#####'],[4,5],'home',5,2,{name:"Hamza's room"});
roomMap('joseph','joseph',['###########','######LL###','#..###LL..#','#.........#','#...ttt...#','#.........#','#.........#','#.........#','####xx#####'],[4,5],'village',1,12,{name:"Mr. Joseph's house"});
const mir=rows=>rows.map(r=>r.split('').reverse().join(''));
roomMap('adam','adam',['###########','###########','#....###..#','#.........#','#...ttt...#','#.........#','#.........#','#.........#','#####xx####'],[5,6],'quarter',11,7,{name:"Adam's house"});
roomMap('driss','driss',['###########','#####LL####','#....LL...#','#.........#','##..ttt...#','##..ttt...#','##........#','#.........#','####xx#####'],[4,5],'quarter',24,7,{name:'House of Ammi Driss'});
roomMap('school','school',['###########','###########','###aaaaa###','#.......###','###....##.#','#.........#','###....##.#','#.........#','####xx#####'],[4,5],'quarter',4,7,{name:'Nour School'});
/* ---------- THE QUARTER (composed from your building pieces) ---------- */
{const m=mk('quarter',28,18,'.',{name:'Nour Quarter',enc:true,base:'.'});
 border(m,'T');rect(m,19,0,2,1,':');
 rect(m,19,0,2,10,':');rect(m,1,9,26,2,':');rect(m,4,7,1,2,':');rect(m,11,7,1,2,':');rect(m,24,7,1,2,':');
 rect(m,15,12,11,5,'z');rect(m,15,11,11,1,'H');set(m,20,11,'z');set(m,21,11,'z');
 rect(m,2,12,6,4,',');rect(m,9,13,4,3,',');
 for(const [x,y] of [[8,3],[16,2],[17,6],[26,12],[13,12],[1,12],[8,16]])set(m,x,y,'T');
 for(const [x,y] of [[9,7],[14,4],[6,11],[25,8],[16,7]])set(m,x,y,'F');
 set(m,7,8,'P');set(m,14,11,'P');set(m,21,8,'P');
 m.signs={'7,8':'NOUR SCHOOL — "Read! In the name of your Lord who created." (96:1)','14,11':'MUSALLA — open-air prayer ground for the two Eids.','21,8':'NORTH → back to the village centre.'};
 const bld=(name,hx,hy,cols,rows,dx)=>{const s=ARTM.atlas[name];m.extra=m.extra||[];m.extra.push({sp:name,x:hx*16+s[2]/4,y:hy*16+s[3]/2,w:s[2]/2,h:s[3]/2});rect(m,hx,hy,cols,rows,'H');set(m,hx+dx,hy+rows-1,'D')};
 bld('houseBlue',2,2,6,5,2);bld('houseGreen',10,2,5,5,1);bld('houseBrown',21,2,6,5,3);
 for(const [x,y] of [[18,7],[22,10],[5,11],[13,8]]){set(m,x,y,'H');(m.extra=m.extra||[]).push({sp:'lamp',x:x*16+8,y:y*16+15,w:7.5,h:24})}
 m.extra.push({sp:'garch',x:20.5*16,y:11*16+14,w:22,h:22});
 for(const [x,y] of [[17,6],[2,11],[7,16],[24,10],[12,16],[19,15]])m.extra.push({flat:1,sp:'flowers',x:x*16+8,y:y*16+12,w:23,h:8});
 for(let x=15;x<26;x++)if(x!==20&&x!==21)m.extra.push({sp:'slab1',x:x*16+8,y:11*16+15,w:16,h:10});
 for(const [x,y] of [[17,13],[23,13],[17,15],[23,15]])m.extra.push({flat:1,sp:'rugG2',x:x*16+8,y:y*16+12,w:20,h:12});
 warp(m,19,0,'village',19,16,'up');warp(m,20,0,'village',20,16,'up');
 set(m,4,6,'D');set(m,11,6,'D');set(m,24,6,'D');warp(m,4,6,'school',4,7,'up');warp(m,11,6,'adam',5,7,'up','adamDoor');warp(m,24,6,'driss',4,7,'up');
}
/* exits elsewhere now lead to the new village layout */
for(const w of MAPS.hill.warps)if(w.to==='village'){w.tx=w.x===6?10:11;w.ty=1}
for(const w of MAPS.fields.warps)if(w.to==='village'){w.tx=24;w.ty=w.y===6?10:11}
for(const w of MAPS.mosque.warps)if(w.to==='village'){w.tx=20;w.ty=8}
MAPS.mosque.base='w';MAPS.dream.base='z';MAPS.haram.base='y';MAPS.masa.base='y';MAPS.arafah.base='z';MAPS.mina.base='z';
/* sprite-objects named in m.extra resolve lazily */
const _bp=buildPre;
buildPre=function(m){_bp(m);m.objs=m.objs.map(o=>o.sp?Object.assign({},o,{c:SP[o.sp]}):o).filter(o=>o.c);m.flat=m.objs.filter(o=>o.flat);m.objs=m.objs.filter(o=>!o.flat);const x=m.pre.getContext('2d');for(const o of m.flat)x.drawImage(o.c,(o.x-o.w/2)*2,(o.y-o.h)*2,o.w*2,o.h*2)};
/* painted maps also get their extra objects */
function paintedObjs(m){if(m.objs)return;m.objs=(m.extra||[]).map(o=>o.sp?Object.assign({},o,{c:SP[o.sp]}):o).filter(o=>o.c)}
