/* src/world/hill3.js
   Lookout Hill from the creator's painting (assets/art/hill3.png, 30×22 squares): the stone half-circle
   viewpoint against the cliff edge, the Strait and the far coast of Spain on the horizon. The sky was
   left empty (magenta, now transparent) and the game paints the live sky behind the picture: blue by
   day, orange and purple at sunrise and sunset, stars at night. The creator's objects
   (hill3-objects.png): the north telescope in the viewpoint, the shadow stick on its stone circle,
   two signposts, a stone bench and Grandpa's blanket. The east and west cape telescopes use the same
   new sprites. Exits: south to the village, east to Cape Malabata, west to the Cedar Forest.
   Old hill squares go through HL3. (All files share one scope and load in the order of src/manifest.json.) */
const HL={};
ARTP.then(()=>Promise.all([loadImg('hill3','art/hill3.png'),loadImg('hill3obj','art/hill3-objects.png')])).then(()=>{const im=IMG.hill3obj;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(HILL3DATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);HL[k]=c;SP['hl_'+k]=c}
 const m=MAPS.hill;if(m){m.pre=null;m.objs=null}});
{const m=gridMap('hill',[
'##############################',
'##############################',
'##############################',
'##############################',
'#############......###########',
'#####......#.......##,,,,....#',
'###.....##...........,,,,.##.#',
'###.....###......##...,,,.##.#',
'####......###.......#...#..###',
'##.###....#........##...#.####',
'#######............###....P..#',
'#.P......#....#######,,.......',
'.........#....#..,,,##........',
'.......##,,......,##......####',
'####....###,......#..........#',
'####....##,,,,,....###....##.#',
'###.....########...,,.....####',
'###.......##.##....,,......###',
'####......................##.#',
'####.................###..####',
'#####................###..####',
'###############.....##########'],{name:'Lookout Hill',outdoor:true,night:false,enc:true,out:'T',paint:{img:'hill3',sx:0,sy:0}});
 m.extra=[];const O=(k,x,y,o)=>m.extra.push(Object.assign({sp:'hl_'+k,x:x*16,y:y*16,w:HILL3DATA[k][2]/2,h:HILL3DATA[k][3]/2},o||{}));
 O('signR',26.5,11.0);O('signL',2.5,12.0);O('bench',18.0,7.95);O('blanket',14.5,7.2,{z:-999});
 m.signs={'26,10':'EAST → Cape Malabata: the dawn telescope (false dawn, true dawn, sunrise).','2,11':'WEST → the Cedar Forest, then Cap Spartel: the sunset telescope (Maghrib, Isha).'};
 for(const x of [15,16,17,18,19])warp(m,x,21,'village',-(x<17?18:19),-1,'down');
 warp(m,29,11,'eastcape',1,6,'right');warp(m,29,12,'eastcape',1,6,'right');
 warp(m,0,12,'forest',22,8,'left');warp(m,0,13,'forest',22,8,'left');
 /* the live sky behind the picture (the top 3.4 squares are transparent) */
 m.skyDraw=(cx,cy)=>{const H=58-cy;if(H<=0)return;const a=G.gm!=null?sunAt(G.gm).alt:40;
  const [top,bot]=skyCols(a,G.gm!=null&&G.gm>GPT().zawal);const gr=g.createLinearGradient(0,-cy,0,H);gr.addColorStop(0,rgb(top));gr.addColorStop(1,rgb(bot));g.fillStyle=gr;g.fillRect(0,0,160,H);
  if(a<-3){g.globalAlpha=Math.min(1,(-a-3)/8);g.fillStyle='#fff';for(const [x,y,s] of STARS){const X=x*3.2-cx,Y=y*.8-cy;if(X>-2&&X<162&&Y<H-2)g.fillRect(X,Y,s,s)}g.globalAlpha=1}
  if(a>2){g.fillStyle='rgba(255,255,255,.7)';for(const [x,y,w] of [[40,10,16],[150,16,20],[260,8,14],[380,14,18]]){const X=((x-cx*.6+clock/900)%520+520)%520-40;g.beginPath();g.ellipse(X,y-cy,w/2,3,0,0,7);g.fill()}}}}
/* the old sky strip of the hill is replaced by the live sky above */
{const _fb=fxBefore;fxBefore=function(cx,cy){if(G.map==='hill'&&MAPS.hill.paint)return;return _fb(cx,cy)}}
/* ---------- old hill squares → the new hill ---------- */
const HL3_T={'6,10':[16,20],'7,10':[17,20],'6,11':[16,20],'7,11':[17,20],'12,9':[28,11],'13,9':[28,11],'1,9':[1,12],'0,9':[1,12],'5,3':[14,6],'7,2':[15,5],'10,4':[23,6]};
function HL3(x,y){const t=HL3_T[x+','+y];if(t)return t.slice();const m=MAPS.hill,open=(a,b)=>!!m.t[b]&&WALK.has(m.t[b][a]);let nx=Math.round(x*28/13),ny=Math.round(y*20/11);
 if(open(nx,ny))return [nx,ny];for(let r=1;r<8;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))===r&&open(nx+dx,ny+dy))return [nx+dx,ny+dy];return [nx,ny]}
/* ---------- the creator's telescopes and shadow stick ---------- */
function drawSprite(k){return(x,y)=>{const c=HL[k];if(!c)return;const w=c.width/2,h=c.height/2;g.fillStyle='rgba(40,30,20,.22)';g.beginPath();g.ellipse(x+8,y+15,w*.35,1.6,0,0,7);g.fill();g.drawImage(c,x+8-w/2,y+16-h,w,h)}}
for(const [id,k] of [['telescope','telN'],['scopeE','telE'],['scopeW','telW']]){const d=NPCDEFS.find(n=>n.id===id);if(d){delete d.obj;d.draw=drawSprite(k)}}
{const d=NPCDEFS.find(n=>n.id==='gnomon');if(d)d.draw=(x,y)=>{const c=HL.sundial,bx=x+8,by=y+12;
  if(G.gm!=null){const v=shadowVec(G.gm,7);if(v){g.strokeStyle='rgba(30,24,40,.45)';g.lineWidth=1.3;g.beginPath();g.moveTo(bx,by);g.lineTo(bx+v[0],by+v[1]*.6);g.stroke()}}
  if(c){const w=c.width/2,h=c.height/2;g.drawImage(c,bx-w/2,by-h*.68,w,h)}}}
/* Grandpa sits on his blanket at the viewpoint, looking at the sky */
{const d=NPCDEFS.find(n=>n.id==='grandpa');if(d){const s0=d.sit;d.sit=()=>G.map==='hill'?'up':(typeof s0==='function'?s0():s0)}}
