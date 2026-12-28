/* src/world/shrine3.js
   The shrine of Sidi Lahcen from the creator's painting (assets/art/shrine3.png, 37×21 squares): the path from the
   Fields Road (the only exit, to the west), the whitewashed darih with its green roof and the old fig tree, the
   walled courtyard in front of its door, the simple graves of the cemetery, the visitors' bench and tap.
   The creator's shrine objects (assets/art/shrine-obj.png, cut by tools/cut-shrine.py): Ssi Kharkhouri's money jar,
   Lalla Shama's candle stall, the tray of candles, the incense burner and the green flag stand in the courtyard
   only while Ssi Kharkhouri keeps the shrine; once he is gone the courtyard is quiet and clean, and visitors simply make
   du'a at the graves. The debate and the Tawhid battle use the creator's backdrop of the darih (darih-bg.png).
   Old shrine squares go through SH3. (All files share one scope and load in the order of src/manifest.json.) */
const SHO={};
ARTP.then(()=>Promise.all([loadImg('shrine3','art/shrine3.png'),loadImg('shrineObj','art/shrine-obj.png'),loadImg('darihBg','art/darih-bg.png')])).then(()=>{const im=IMG.shrineObj;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(SHRINEDATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);SHO[k]=c;SP['sh_'+k]=c}
 const m=MAPS.shrine;if(m){m.pre=null;m.objs=null}});
{const m=gridMap('shrine',[
'#####################################',
'###############HHHHHHH###############',
'###############HHHHHHH###############',
'#######.####...HHHHHHH..###.#########',
'#######.####...HHHHH#######...#######',
'#######........HHHHH######....#######',
'#######.....###HHHHH######........###',
'#######.....#..HHHHH######HHHHHHHH###',
'###.........###HHHHHH####.HHHHHHHH###',
'............###HHHHHH####.........###',
'............#........####.HHHHHHHH###',
'######....................HHHHHHHH###',
'######......#...........#.HHHHHHHH###',
'######......#...........#.........###',
'######.###..#############.HHHHHHHH###',
'######.###..#############.HHHHHHHH###',
'##########................HHHHHHHH###',
'#######...........#####.#####.....###',
'##########...########################',
'##########...########################',
'#####################################'],{name:'Shrine of Sidi Lahcen',outdoor:true,enc:false,out:'T',paint:{img:'shrine3',sx:0,sy:0}});
 m.extra=[];m.signs={};
 for(const y of [9,10])warp(m,0,y,'fields',-46,-(y+2),'left')}
const SH3_T={'0,6':[1,9],'1,6':[1,9],'0,7':[1,10],'1,7':[1,10],'2,6':[2,9],'10,6':[17,12]};
function SH3(x,y){const t=SH3_T[x+','+y];if(t)return t.slice();const m=MAPS.shrine,open=(a,b)=>!!m.t[b]&&WALK.has(m.t[b][a]);
 const nx=Math.max(1,Math.min(35,Math.round(x*36/25))),ny=Math.max(1,Math.min(19,Math.round(y*20/15)));
 if(open(nx,ny))return [nx,ny];for(let r=1;r<10;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))===r&&open(nx+dx,ny+dy))return [nx+dx,ny+dy];return [nx,ny]}
/* ---------- the people of the shrine, in the courtyard ---------- */
{const pos={zohra:[17,10,'up'],shama:[13,10,'right'],hmad:[21,11,'left'],boxjar:[20,10,'down'],grandpaS:[16,12,'right'],kaddour:[19,12,'left'],
  sheepS:[20,12,'left'],fatna:[18,13,'up'],rooster:[22,13,'left'],vis1:[28,9,'up'],vis2:[31,13,'up']};
 for(const [id,[x,y,d]] of Object.entries(pos)){const def=NPCDEFS.find(n=>n.id===id);if(!def)continue;const at0=def.at;def.nv=1;def.at=()=>{const a=at0();return a&&a[0]==='shrine'?['shrine',x,y,d]:a}}}
function shDraw(k,dx=0,fx){return(x,y)=>{const c=SHO[k];if(!c)return;const w=c.width/2,h=c.height/2;
 g.fillStyle='rgba(40,30,20,.2)';g.beginPath();g.ellipse(x+8+dx,y+15,Math.min(w*.4,12),1.8,0,0,7);g.fill();g.drawImage(c,Math.round(x+8+dx-w/2),Math.round(y+16-h),w,h);if(fx)fx(x+8+dx,y+16-h)}}
{const d=NPCDEFS.find(n=>n.id==='boxjar');if(d)d.draw=shDraw('jar')}
const SHOP=()=>G.ch>=1&&G.ch<5&&!has('nasiha');
N('shStall',{nv:1,draw:shDraw('stall',8),at:()=>SHOP()?['shrine',14,10,'down']:null,talk:()=>NPCDEFS.find(n=>n.id==='shama').talk()});
N('shStall2',{nv:1,draw:()=>{},at:()=>SHOP()?['shrine',15,10,'down']:null,talk:()=>NPCDEFS.find(n=>n.id==='shama').talk()});
N('shTray',{nv:1,draw:shDraw('tray',0,(x,y)=>{if(R()<.3){g.fillStyle='#ffd27a';g.fillRect(x-6+R()*12,y+1+R()*3,1,1)}}),at:()=>SHOP()?['shrine',19,10,'down']:null,talk:async()=>{}});
N('shBurner',{nv:1,draw:shDraw('burner',0,(x,y)=>{g.fillStyle='rgba(235,230,225,.45)';for(let i=0;i<5;i++){const k=((clock/1400)+i/5)%1;g.beginPath();g.arc(x+Math.sin(k*6+i)*2.5,y-k*16,1+k*2.4,0,7);g.fill()}}),at:()=>SHOP()?['shrine',16,10,'down']:null,talk:async()=>{}});
N('shFlag',{nv:1,draw:shDraw('flag'),at:()=>SHOP()?['shrine',13,12,'down']:null,talk:async()=>{}});
