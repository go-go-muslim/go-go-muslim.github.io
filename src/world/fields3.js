/* src/world/fields3.js
   The Fields Road from the creator's farmland painting (assets/art/fields3.png, 48×27 squares): the dirt road from
   the village (west) to the shrine of Sidi Lahcen (east), Yassine's sheep pen, the white farmhouse and the red barn,
   the cow pasture, the meadow with tall grass, Ilyas's irrigated cornfield with the well and the pump, the wheat,
   the vegetable plots and the orchard. From the creator's sheets (assets/art/farm.png, cut by tools/cut-farm.py):
   cows and a calf, goats, a donkey by its cart, hens, a stork on the barn, Yassine's sheepdog, his flock (a ram
   and four sheep), the thirsty dog by the well, the tractor, the hay trailer, the pickup and the tomato truck, the three boulders
   Hamza pushes off the road (with his own pushing poses), and the wolf and the scorpion of the danger battles.
   The village cat and the shrine's sheep and rooster use the same animal sheets.
   Old field squares go through FD3. (All files share one scope and load in the order of src/manifest.json.) */
const FA={};let WN=null,PUSH=null;
ARTP.then(()=>Promise.all([loadImg('fields3','art/fields3.png'),loadImg('farm','art/farm.png')])).then(()=>{const im=IMG.farm;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(FARMDATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);FA[k]=c;SP['fa_'+k]=c}
 for(const k of Object.keys(FARMDATA))if(/^(cow|calf|goat|donkey|ram|wolf|hen|stork|sdog|scorp|snake|cat|sheep|rooster|tdog)[2-7]$|^pushR|B$/.test(k))FA[k+'L']=mirror(FA[k]);
 const m=MAPS.fields;if(m){m.pre=null;m.objs=null}});
{const m=gridMap('fields',[
'################################################',
'##############.#################################',
'##############.#################################',
'####...........#####################,,####,,,###',
'#############..#####################,,####,#####',
'#########.###...##############..#######,,,,#####',
'#########.###...#########...##..#######,,,,#####',
'#########...#...#...........##....#####,,,,,,,##',
'####........#...#...........##....#####,,,######',
'#############....######..###########...,,,,,,,,#',
'#############....######..##############.........',
'######..........................................',
'................................................',
'.........................................#######',
'............P.......................############',
'###PUU###############.....#.........############',
'###.#################................###########',
'####CCCCCCCCCCCCCCCC....############.###########',
'####CCCCCCCCCCCCCCCC....############.###########',
'####CCCCCCCCCCCCCCCC....############.###########',
'####CCCCCCCCCCCCCCCC....############.###########',
'####CCCCCCCCCCCCCCCC....############.###########',
'####CCCCCCCCCCCCCCCC....#####.######.###########',
'####CCCCCCCCCCCCCCCC....#####.######.###########',
'#####################...#####.######.###########',
'#####################...#####.######.###########',
'################################################'],{name:'Fields Road',outdoor:true,enc:true,out:'T',paint:{img:'fields3',sx:0,sy:0}});
 const B=(x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)m.t[y][x]='#'};
 m.extra=[];const O=(k,x,y,o)=>m.extra.push(Object.assign({sp:'fa_'+k,x:x*16,y:y*16,w:FARMDATA[k][2]/2,h:FARMDATA[k][3]/2},o||{}));
 O('tractorS',26.5,8.95);B(25,7,27,8);         /* parked in front of the barn */
 O('cart',18.4,8.9);B(17,7,19,8);              /* the donkey's cart by the farmhouse */
 O('pickupF',14.5,6.95);B(13,5,15,6);          /* the pickup on the farm track */
 O('truckS',30.4,16.95);B(28,15,32,16);        /* the tomato truck by the wheat */
 O('trailer',38.7,9.95);B(37,9,40,9);          /* the hay trailer at the meadow's edge */
 O('stork5',27.3,1.55);                        /* a stork in its nest on the barn roof */
 for(const [k,x,y] of [['signR',3.5,16],['signL',12.5,15]])m.extra.push({sp:'hl_'+k,x:x*16,y:y*16,w:HILL3DATA[k][2]/2,h:HILL3DATA[k][3]/2});
 m.signs={'3,15':'FIELDS ROAD — watch out for tall grass: whispers hide there.','12,14':'ILYAS\'S CORNFIELD (south) · YASSINE\'S FLOCK (north)'};
 for(const y of [12,13,14])warp(m,0,y,'village',-34,-(y+1),'left');
 for(const y of [10,11,12])warp(m,47,y,'shrine',1,y<12?6:7,'right')}
/* ---------- old field squares → the new map ---------- */
const FD3_T={'0,6':[1,12],'1,6':[1,12],'0,7':[1,13],'1,7':[1,13],'2,6':[2,13],'34,6':[46,11],'35,6':[46,11],'34,7':[46,12],'35,7':[46,12],'19,8':[21,16],'20,8':[22,16],'27,7':[13,12],'5,6':[6,13]};
function FD3(x,y){const t=FD3_T[x+','+y];if(t)return t.slice();const m=MAPS.fields,open=(a,b)=>!!m.t[b]&&WALK.has(m.t[b][a])&&m.t[b][a]!==',';
 const nx=Math.max(1,Math.min(46,Math.round(x*47/35))),ny=Math.max(1,Math.min(25,Math.round(y*13/7)));
 if(open(nx,ny))return [nx,ny];for(let r=1;r<10;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))===r&&open(nx+dx,ny+dy))return [nx+dx,ny+dy];return [nx,ny]}

/* ---------- drawing the creator's animals and boulders ---------- */
{const _dn=drawNpc;drawNpc=function(n){WN=n;return _dn.apply(this,arguments)}}
/* walking: the side view steps through walk 1 / stand / walk 2 / stand; front and back views bob and sway.
   Standing still, an animal sometimes takes its special pose (grazing, lying, licking, pecking, crowing) */
function animalDraw(kind){return(x,y)=>{const n=WN,d=n&&n.def,dir=(n&&n.dir)||'down',mv=n&&n.moving,seed=n?n.x*977+n.y*131:0;
 let k,side=false,dy=0,rot=0;
 const sp=d&&!mv&&(d.special||(d.peck&&Math.floor((clock+seed)/1300)%2)||(d.idle&&Math.floor((clock+seed*7)/d.idle)%3===1));
 if(sp){k=kind+'5';side=true}
 else if(dir==='up'||dir==='down'){k=kind+(dir==='up'?'1':'0');if(mv){const ph=clock/115;dy=-Math.abs(Math.sin(ph))*1.3;rot=Math.sin(ph)*.07}}
 else{side=true;const f=Math.floor(clock/105)%4;k=kind+(mv?['3','2','4','2'][f]:'2');if(mv&&f%2)dy=-.6}
 animalBlit(FA[dir==='left'&&side?k+'L':k],x,y,dy,rot)}}
function animalBlit(c,x,y,dy=0,rot=0){if(!c)return;const w=c.width/2,h=c.height/2;
 g.fillStyle='rgba(40,30,20,.22)';g.beginPath();g.ellipse(x+8,y+15,Math.min(w*.42,11),1.8,0,0,7);g.fill();
 if(rot){g.save();g.translate(x+8,y+16);g.rotate(rot);g.drawImage(c,-w/2,-h+dy,w,h);g.restore()}else g.drawImage(c,Math.round(x+8-w/2),Math.round(y+16-h+dy),w,h)}
/* the thirsty dog by the well: lying exhausted, lapping the water Hamza brings, then happy and following him around */
let DOG_DRINK=0;
const tdogBase=animalDraw('tdog');
function tdogDraw(x,y){const n=WN,dir=(n&&n.dir)||'left',L=dir==='left'?'L':'';
 if(n&&n.anim&&n.anim.k==='wag'&&clock<n.anim.until)return animalBlit(FA['tdog7'+L],x,y,-Math.abs(Math.sin(clock/90)));
 if(!has('rahma'))return animalBlit(FA[(DOG_DRINK?'tdog6':'tdog5')+L],x,y);
 if(n&&!n.moving&&dir!=='up')return animalBlit(FA['tdog7'+(dir==='left'?'L':'')],x,y);
 return tdogBase(x,y)}
function rockDraw(x,y){const n=WN,c=FA[n&&n.moving?'boulderD':'boulder'];if(!c)return;const w=c.width/2,h=c.height/2;
 g.fillStyle='rgba(40,30,20,.25)';g.beginPath();g.ellipse(x+8,y+14.5,7,2,0,0,7);g.fill();g.drawImage(c,Math.round(x+8-7.5),Math.round(y+16-h),w,h)}
/* Hamza's pushing poses replace his walking frames while he pushes */
{const _ci=charImg;charImg=function(L,dir,moving,phase,sit){if(PUSH&&clock<PUSH.until&&L&&L.f===0&&!sit){const k=Math.floor(clock/200)%3,
  c=FA[{up:'pushU',down:'pushD',right:'pushR',left:'pushR'}[dir]+k+(dir==='left'?'L':'')];if(c)return c}return _ci.apply(this,arguments)}}
/* the danger battles show the creator's wolf and scorpion, facing Hamza */
{const _dd=drawDanger;drawDanger=function(id,x,y,t,hit){const c=id==='wolf'?FA.wolfBL:id==='scorpion'?FA.scorpBL:null;if(!c)return _dd.apply(this,arguments);
 if(hit&&Math.floor(t/60)%2)return;const bob=Math.round(Math.sin(t/250)*1.5),w=c.width/2,h=c.height/2;
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x+24,y+46,22,4,0,0,7);g.fill();g.drawImage(c,Math.round(x+24-w/2),Math.round(y+47-h+bob),w,h)}}

/* ---------- people and animals of the fields ---------- */
const NV=(id,at)=>{const d=NPCDEFS.find(n=>n.id===id);if(d){d.nv=1;d.at=at}return d};
NV('yassine',()=>['fields',9,11,'up']);NV('ilyas',()=>['fields',8,14,'down']);NV('dog',()=>['fields',6,14,'left']);
[[9,7],[10,8],[5,8],[7,8],[11,8]].forEach(([x,y],i)=>{const d=NV('sheep'+i,()=>['fields',x,y]);if(d){delete d.obj;d.draw=animalDraw(i?'sheep':'ram');d.idle=i?3400:2800}});
{const d=NPCDEFS.find(n=>n.id==='dog');if(d){delete d.obj;d.draw=tdogDraw;Object.defineProperty(d,'wander',{get:()=>has('rahma')?1:0,configurable:true})}}
/* the village cat, and the sheep and the runaway rooster at the shrine */
{const d=NPCDEFS.find(n=>n.id==='cat');if(d){delete d.obj;d.draw=animalDraw('cat');d.idle=2600;d.wander=1}}
{const d=NPCDEFS.find(n=>n.id==='sheepS');if(d){d.draw=animalDraw('sheep');d.idle=3600}}
{const d=NPCDEFS.find(n=>n.id==='rooster');if(d){d.draw=animalDraw('rooster');d.idle=3200}}
ROCKS.splice(0,ROCKS.length,[6,12,'u'],[27,14,'d'],[34,14,'d']);
ROCKS.forEach(([x,y,dd],i)=>{const d=NV('rock'+i,()=>G.f['rock'+i]?['fields',x,y+(dd==='u'?-1:1)]:['fields',x,y]);if(d){delete d.obj;d.draw=rockDraw}});
const ANI_TALK={cow:[`Mooo!`,`The cow chews slowly and looks at you.`],calf:[`The calf hides behind its mother.`],goat:[`Meeeh!`,`The goat nibbles at the leaves.`],
 donkey:[`Hee-haw!`,`The donkey waits patiently by the cart.`],hen:[`Cluck cluck!`,`The hen pecks at the grain.`],sdog:[`Woof! The sheepdog watches over Yassine's flock.`]};
const ANI=(id,kind,x,y,dir,o)=>N(id,Object.assign({nv:1,at:()=>['fields',x,y,dir],draw:animalDraw(kind),wander:0,talk:async()=>{await say(pick(ANI_TALK[kind]))}},o||{}));
ANI('cow0','cow',31,7,'right',{wander:1,idle:4200});ANI('cow1','cow',33,8,'left',{special:1});ANI('calf0','calf',30,8,'right',{wander:1,idle:3600});
ANI('goat0','goat',39,7,'right',{special:1});ANI('goat1','goat',42,9,'left',{wander:1,idle:3000});
ANI('donkey0','donkey',20,8,'left');ANI('hen0','hen',22,7,'left',{wander:1,peck:1});ANI('hen1','hen',24,8,'right',{wander:1,peck:1});
ANI('sdog','sdog',10,11,'down',{special:1});

/* ---------- pushing the boulders off the road ---------- */
rockTalk=async function(i){if(G.f['rock'+i]){await say(`Hamza moved this rock off the path. Now nobody will trip.`);return}
 const a=await ask(`A heavy rock with thorny branches lies on the path. Someone could trip.`,[`Move it out of the way`,`Walk around it`]);
 if(a===1){await say(`Hamza steps around it. Others might trip on it, though...`);return}
 hideDlg();const ch=ROCKS[i][2],dn={u:'up',d:'down',l:'left',r:'right'}[ch],[dx,dy]=DIRS[dn],n=npcs.find(n=>n.id==='rock'+i);
 if(n&&G.map==='fields'){const bx=n.x-dx,by=n.y-dy,m=MAPS.fields;if((G.x!==bx||G.y!==by)&&m.t[by]&&WALK.has(m.t[by][bx])&&!npcAt(bx,by)){G.x=bx;G.y=by;P.fx=bx;P.fy=by;P.t=1;P.moving=false}G.dir=dn}
 PUSH={until:clock+1700};sfx('bump');await sleep(500);
 {const [x,y]=npcPix('rock'+i);puff(x+8,y+13,10,['#d9c9a0','#a5835f','#efe4c8'],.04,.0002,600,2)}shake(250,1);await walkNpc('rock'+i,ch,800);await sleep(200);PUSH=null;
 G.f['rock'+i]=1;refreshNpcs(true);const k=[0,1,2].filter(k=>G.f['rock'+k]).length;await say(`Hamza pushes the rock aside. (${k}/3 obstacles cleared)`);
 if(k===3&&!has('adha')){await say(`The Prophet ﷺ said a man moved a thorny branch out of people's way, and Allah thanked him and forgave him. (Bukhari 652)`);await giveCard('adha')}};
/* the thirsty dog: the water now comes from the well by the cornfield */
dogTalk=async function(){if(!has('rahma')){await say(`A dog pants by the dry trough, licking the mud because of thirst.`);
  await quiz(`What do you do?`,[`Throw a stone to chase it away.`,`Ignore it.`,`Pull water from the well and give it a drink.`],2,null,[`No! Cruelty to animals is a sin. A woman was punished for locking up a cat without food. (Bukhari 3318)`,`Its tired eyes follow you... you can help.`,``]);
  hideDlg();const [tx,ty]=npcPix('dog');DOG_DRINK=1;for(let i=0;i<4;i++){throwArc('water',[5*16,15*16+2],[tx+5,ty+11],360,10);await sleep(170)}await sleep(900);DOG_DRINK=0;anim('dog','wag',3000);emote('dog','heart',3000);await say(`The dog drinks and drinks, then wags its tail at you.`);
  await say(`The Prophet ﷺ told of a man who gave water to a thirsty dog; Allah thanked him and forgave him. "There is a reward for kindness to every living being." (Bukhari 2363)`);
  await giveCard('rahma');return}
 await say(`Woof! The dog follows you a few steps, wagging its tail.`)};
